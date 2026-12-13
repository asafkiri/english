import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lessonQuestion, examPage } from '../assets/exams.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
globalThis.fetch = async path => ({ ok: true, json: () => JSON.parse(read(path)) });
const raw = read('content/power-systems/lesson-08.html');
const reading = read('power-systems/8/index.html');
const slots = html => [...html.matchAll(/data-exam-question="([^"]+)"/g)].map(m => m[1]);
const ids = ['2018-summer-a-1', '2023-summer-a-1', '2023-spring-a-3'];

test('power lesson 8 keeps the class order and refers to the bank without a second solution', () => {
  assert.deepEqual(slots(raw), ids);
  assert.deepEqual(slots(reading), ids);
  assert.doesNotMatch(raw, /bank-answer|worked-example|\/originals\//);
  assert.equal(reading.match(/<summary>הצג פתרון<\/summary>/g)?.length, ids.length);
});

test('a lesson uses the same scans, source and worked answer as the standalone question', async () => {
  const viewers = new Set();
  for (const id of [...ids, '2018-summer-a-3']) {
    const [,year,paper,n] = id.match(/^(\d+)-(.+)-(\d+)$/);
    const direct = await examPage([year,paper,n]);
    const embedded = await lessonQuestion(id);
    const body = direct.html.match(/<section class="card bank-original"[\s\S]*?<\/div><\/details>\s*(?=<div class="study-question-flags")/)[0].trim();
    assert.ok(embedded.includes(body), id);
    assert.ok(embedded.includes('href="#/exams/' + [year,paper,n].join('/') + '"'));
    const label = embedded.match(/<dialog class="bank-viewer" aria-labelledby="([^"]+)"/)[1];
    assert.ok(!viewers.has(label) && embedded.includes('id="' + label + '"'));
    viewers.add(label);
    const pages = [...embedded.matchAll(/<img src="(content\/exams\/[^"]+\.webp)"/g)].map(m => m[1]);
    assert.equal(pages.length, id === '2018-summer-a-3' ? 2 : 1);
    if (ids.includes(id)) {
      for (const page of pages) assert.ok(reading.includes(page));
      assert.ok(reading.includes('exams/' + [year,paper,n].join('/') + '/'));
    }
  }
  await assert.rejects(lessonQuestion('2023-spring-a-99'), /Unknown exam question/);
});
