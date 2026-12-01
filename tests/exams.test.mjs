import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { examPage } from '../assets/exams.mjs';

const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const catalog = read('content/exams/catalog.json');
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
globalThis.fetch = async path => ({ok: true, json: () => read(path)});

test('2026 inventory matches the four published papers, including both periods', () => {
  const sessions = catalog.papers.filter(p => p.year === 2026);
  assert.deepEqual(sessions.map(p => p.id).sort(), ['spring-a', 'spring-b', 'summer-a', 'summer-b']);
  assert.equal(new Set(sessions.map(p => p.source)).size, sessions.length);
  for (const p of sessions) {
    const url = new URL(p.source);
    assert.equal(url.hostname, 'data.labor.gov.il');
    const questions = read(`content/exams/${p.year}/${p.id}.json`);
    assert.deepEqual(questions.map(q => q.number), [1,2,3,4,5,6,7,8]);
  }
});

test('all questions are reachable by exam, primary topic and secondary subpart', async () => {
  const home = await examPage([]);
  const years = await examPage(['papers']);
  for (const p of catalog.papers) {
    const path = [String(p.year), p.id];
    const questions = read(`content/exams/${p.year}/${p.id}.json`);
    const listing = await examPage(path);
    assert.ok(years.html.includes('#/exams/' + path.join('/')));
    for (const q of questions) {
      const label = path.join('/') + '/' + q.number;
      assert.ok(q.title && q.prompt && q.solution, label);
      assert.ok(Number.isInteger(q.page) && q.page >= 2, label);
      assert.ok(q.also.every(extra => typeof extra.parts === 'string' && extra.parts.trim()), label);
      const topics = [q.topic, ...q.also.map(extra => extra.topic)];
      assert.equal(new Set(topics).size, topics.length, label);
      assert.ok(listing.html.includes(`href="#/exams/${label}"`));
      const direct = await examPage([...path, String(q.number)]);
      assert.ok(direct.html.includes(`#page=${q.page}`), label);
      assert.match(direct.html, /<details class="card bank-answer">/);
      if (p.year === 2026) {
        const beforeAnswer = direct.html.split('<details class="card bank-answer">')[0];
        assert.ok(!beforeAnswer.includes(q.prompt) && !beforeAnswer.includes(q.solution), label);
        assert.ok(direct.html.includes(q.prompt), label);
        assert.deepEqual(q.original.map(scan => scan.page), [q.page, ...(p.continuations?.[q.number] || [])], label);
        const renderedSources = Array.from(beforeAnswer.matchAll(/<img src="([^"]+)"/g), match => match[1]);
        const expected = q.original.map(scan => `content/exams/${p.year}/originals/${p.id}/q${q.number}-p${scan.page}.webp`);
        assert.deepEqual(renderedSources, expected, label);
        for (const [i, path] of expected.entries()) {
          const bytes = readFileSync(new URL(path, root));
          assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path);
          assert.equal(bytes.toString('ascii', 12, 16), 'VP8L', path);
          const dimensions = bytes.readUInt32LE(21);
          assert.equal((dimensions & 0x3fff) + 1, q.original[i].width, path);
          assert.equal(((dimensions >>> 14) & 0x3fff) + 1, q.original[i].height, path);
        }
      } else if (!q.original) {
        assert.ok(direct.html.indexOf(q.prompt) < direct.html.indexOf('<details'), label);
      }
      assert.ok(direct.html.indexOf(q.solution) > direct.html.indexOf('<details'), label);
      for (const topic of topics) {
        assert.ok(catalog.topics[topic], label + ': ' + topic);
        assert.ok(home.html.includes(`href="#/exams/topic/${topic}"`), topic);
        const topicPage = await examPage(['topic',topic]);
        const url = `#/exams/topic/${topic}/${label}`;
        assert.ok(topicPage.html.includes(`href="${url}"`), url);
        const page = await examPage(url.slice('#/exams/'.length).split('/'));
        assert.equal(page.back.href, '#/exams/topic/' + topic);
      }
      for (const html of [q.prompt, q.solution]) {
        assert.doesNotMatch(html, /<script\b|\son\w+=|javascript:|\p{Cf}/iu, label);
        for (const m of html.matchAll(/<(span|div)\b[^>]*class="tex(?:-block)?"[^>]*>([\s\S]*?)<\/\1>/g)) {
          const formula = m[2].replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
          assert.doesNotThrow(() => katex.renderToString(formula, {throwOnError:true,strict:false}), label + ': ' + formula);
        }
      }
    }
  }
  for (const invalid of [['topic','missing'], ['2026','missing'], ['2026','spring-a','0'], ['topic','toString']]) {
    assert.equal(await examPage(invalid), null);
  }
});
