import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { groups, guidePage, searchGuides } from '../assets/guides.mjs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
globalThis.fetch = async path => ({ ok:true, text:() => read(path) });

test('published topics teach independently and point to real exercises', async () => {
  const catalog = JSON.parse(read('content/exams/catalog.json'));
  const ids = groups.flatMap(([, entries]) => entries.map(entry => entry[0]));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(readdirSync(new URL('content/guides/', root)).sort(), ids.map(id => id + '.html').sort());
  const index = await guidePage([]);
  for (const id of ids) {
    assert.ok(index.html.includes(`href="#/guides/${id}"`));
    const page = await guidePage([id]);
    assert.equal(page.back.href, '#/guides');
    assert.ok(page.html.includes('<h2>'), id);
    assert.doesNotMatch(page.html, /\p{Cf}|<script\b|javascript:/iu, id);
    for (const [, formula] of page.html.matchAll(/class="tex(?:-block)?"[^>]*>([^<]*)</g)) {
      katex.renderToString(formula.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>'), {throwOnError:true});
    }
    const intro = page.html.match(/<section class="guide-intro">([\s\S]*?)<\/section>/)?.[1];
    assert.ok(intro, id);
    const question = intro.match(/<h2>(.*?)<\/h2>/)[1];
    assert.ok(index.html.includes(question), id);
    const image = intro.match(/<img src="([^"]+)"[^>]+alt="([^"]+)"/);
    assert.equal(image?.[1], `assets/guide-figures/${id}.svg`, id);
    assert.match(read(image[1]), /<desc[^>]*>[^<]+<\/desc>/, id);
    assert.equal((intro.match(/<li>/g) || []).length, 3, id);
    const exercise = page.html.match(/<section class="guide-try">([\s\S]*?)<\/section>/)?.[1];
    assert.match(exercise, /<details><summary>רמז קטן<\/summary>/, id);
    assert.match(exercise, /<details><summary>בדיקת התשובה<\/summary>/, id);
    assert.ok(page.html.includes('class="guide-exam"'), id);
    assert.ok(!page.html.includes('<!-- exam-practice -->'), id);
    const links = [...page.html.matchAll(/href="#\/exams\/([^"]+)"/g)];
    assert.ok(links.length || page.html.includes('<details'), id);
    for (const [, route] of links) {
      const [year, form, n] = route.split('/');
      if (year === 'topic') { assert.ok(Object.hasOwn(catalog.topics, form), route); continue; }
      assert.ok(catalog.papers.some(p => p.year === Number(year) && p.id === form), route);
      assert.ok(JSON.parse(read(`content/exams/${year}/${form}.json`)).some(q => q.number === Number(n)), route);
    }
  }
  assert.equal(await guidePage(['missing']), null);
  assert.equal(await guidePage(['fault','extra']), null);
  assert.ok(searchGuides(s => s, 'מפל מתח').some(([id]) => id === 'voltage'));
});
