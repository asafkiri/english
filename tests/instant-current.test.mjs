import test from 'node:test';
import assert from 'node:assert/strict';
import { mountWave, tauInCycles, waveAt } from '../assets/instant-current.mjs';

test('normalized RL short circuit starts at zero and retains 1/e of the offset at τ', () => {
  const [p, a, k] = waveAt(0);
  assert.equal(k, 0);
  assert.ok(p < 0 && a > 0);
  assert.ok(Math.abs(a - Math.sin(75 * Math.PI / 180)) < 1e-12);
  assert.ok(Math.abs(tauInCycles - .593974334) < 1e-8);
  assert.ok(Math.abs(waveAt(tauInCycles)[1] / a - 1 / Math.E) < 1e-12);
  for (let j = 0; j <= 300; j++) {
    const [ip, ia, ik] = waveAt(j / 100);
    assert.equal(ip + ia, ik);
    assert.ok(Math.abs(ip - waveAt(j / 100 + 1)[0]) < 1e-12);
    assert.ok(ia > waveAt(j / 100 + 1)[1]);
    assert.ok(154 - 21 * ik >= 105 && 154 - 21 * ik <= 178);
  }
});

test('all three traces share the cursor and the controls pause, seek and reset', () => {
  const node = () => ({
    textContent: '', setAttribute(k,v) { this[k] = v; },
    addEventListener(k,cb) { this[k] = cb; },
    querySelector() { return this; }, querySelectorAll() { return this.items ??= [node(), node(), node()]; }
  });
  const nodes = {};
  const get = key => nodes[key] ??= node();
  const figure = {isConnected:true, querySelector:get, querySelectorAll:key=>get(key).querySelectorAll()};
  const values = () => get('[data-iw-value]').items.map(el=>el.textContent);
  let next;
  globalThis.requestAnimationFrame = cb => { next = cb; return 1; };
  globalThis.cancelAnimationFrame = () => { next = null; };
  try {
    mountWave(figure);
    assert.deepEqual(values(), ['−0.966', '+0.966', '0.000']);
    get('[data-iw-play]').click();
    next(0); next(80);
    assert.ok(Number(get('input').value) > 0);
    get('[data-iw-play]').click();
    assert.equal(next, null);
    get('[data-iw-jump]').click();
    assert.equal(get('[data-iw-time]').textContent, 't = τ');
    assert.equal(values()[1], '+0.355');
    assert.equal(get('[data-iw-equal]').textContent, '≈');
    get('input').value = '1.5'; get('input').input();
    assert.equal(get('[data-iw-cursor]').transform, 'translate(188 0)');
    const svg = get('svg');
    svg.getBoundingClientRect = () => ({left:0,width:180});
    svg.setPointerCapture = () => {};
    svg.pointerdown({button:0, isPrimary:true, clientX:68});
    assert.equal(get('input').value, '1');
    get('[data-iw-reset]').click();
    assert.deepEqual(values(), ['−0.966', '+0.966', '0.000']);
  } finally {
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  }
});

import {readFileSync} from 'node:fs';
test('class 10 uses the two existing questions in class and practice order', () => {
  const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  const catalog = JSON.parse(read('content/catalog.json'));
  const lesson = catalog.topics.find(t => t.id === 'power-systems').lessons.find(l => l.n === 10);
  const html = read(lesson.file);
  const ids = ['2024-spring-b-8', '2024-spring-a-8'];
  assert.deepEqual(lesson.audio.map(a => a.question).filter(Boolean), ids);
  assert.deepEqual([...html.matchAll(/data-exam-question="([^"]+)"/g)].map(m => m[1]), ids);
  if (lesson.podcastBefore) assert.ok(html.includes('id="' + lesson.podcastBefore + '"'));
  for (const id of ids) {
    const index = lesson.audio.findIndex(a => a.question === id);
    assert.equal(lesson.audio[index].file, 'audio/exams/' + id + '.m4a');
    assert.equal(lesson.illustrations[index], 's26/lesson');
    assert.equal(catalog.examLessons.filter(e => e.id === id).length, 1);
  }
});
