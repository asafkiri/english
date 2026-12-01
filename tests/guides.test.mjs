import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chapters, guidePage, searchGuides } from '../assets/guides.mjs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
globalThis.fetch = async path => ({ ok: true, text: () => read(path) });

test('the index lists chapters once and bookmarked topics land in their complete chapter', async () => {
  const index = await guidePage([]);
  const indexIds = [...index.html.matchAll(/href="#\/guides\/([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(indexIds, chapters.map(chapter => chapter.id));
  const ids = chapters.flatMap(chapter => chapter.topics.map(([id]) => id));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(readdirSync(new URL('content/guides/', root)).sort(), ids.map(id => id + '.html').sort());
  for (const chapter of chapters) {
    const page = await guidePage([chapter.id]);
    assert.equal(page.back.href, '#/guides');
    assert.equal(page.target, null);
    for (const [id] of chapter.topics) {
      const direct = await guidePage([id]);
      assert.equal(direct.html, page.html);
      if (id !== chapter.id) {
        assert.equal(direct.target, 'study-' + id);
        assert.ok(page.html.includes('id="' + direct.target + '"'));
      }
    }
  }
  for (const place of ['room', 'yard']) {
    const page = await guidePage(['lighting', place]);
    assert.ok(page.html.includes('id="' + page.target + '"'));
  }
  for (const route of [['missing'], ['fault','extra'], ['lighting','extra'], ['lighting','room','extra']]) {
    assert.equal(await guidePage(route), null);
  }
  assert.ok(searchGuides(s => s, 'מפל מתח').some(([id]) => id === 'voltage'));
  assert.ok(searchGuides(s => s, 'בחירת כבלים').some(([id]) => id === 'feeders'));
});

test('each passage keeps its drawing, worked material, independent practice and real exam links', async () => {
  const catalog = JSON.parse(read('content/exams/catalog.json'));
  for (const chapter of chapters) {
    const page = await guidePage([chapter.id]);
    assert.doesNotMatch(page.html, /\p{Cf}|<script\b|javascript:|<!-- exam-practice -->/iu);
    for (const [id] of chapter.topics) {
      const source = read('content/guides/' + id + '.html');
      const [visible, depth] = source.split('<details class="study-depth">');
      assert.ok(visible.includes('<h2') && visible.includes('<p>'), id);
      assert.ok(visible.includes('assets/guide-figures/' + id + '.svg'), id);
      assert.match(depth, /<details><summary>רמז קטן<\/summary>/, id);
      assert.match(depth, /<details><summary>בדיקת התשובה<\/summary>/, id);
      // Exam links follow the teaching material and remain accessible with every answer folded.
      const [beforeExam, afterExam] = depth.split('<!-- exam-practice -->');
      assert.equal((beforeExam.match(/<details\b/g) || []).length, (beforeExam.match(/<\/details>/g) || []).length, id);
      assert.match(afterExam, /^\s*<\/details>/, id);
    }
    for (const [, file, alt] of page.html.matchAll(/<img src="([^"]+)"[^>]+alt="([^"]+)"/g)) {
      assert.ok(alt.length > 5, file);
      assert.match(read(file), /<desc[^>]*>[^<]+<\/desc>/, file);
    }
    for (const [, formula] of page.html.matchAll(/class="tex(?:-block)?"[^>]*>([^<]*)</g)) {
      katex.renderToString(formula.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>'), {throwOnError:true});
    }
    assert.equal((page.html.match(/class="guide-exam"/g) || []).length, chapter.topics.length);
    for (const [, route] of page.html.matchAll(/href="#\/exams\/([^"]+)"/g)) {
      const [year, form, n] = route.split('/');
      if (year === 'topic') { assert.ok(Object.hasOwn(catalog.topics, form), route); continue; }
      assert.ok(catalog.papers.some(p => p.year === Number(year) && p.id === form), route);
      assert.ok(JSON.parse(read(`content/exams/${year}/${form}.json`)).some(q => q.number === Number(n)), route);
    }
  }
});
