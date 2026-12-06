import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import '../assets/search.js';
import { commandPage, groups, searchCommands } from '../assets/autocad.mjs';
import { examPage } from '../assets/exams.mjs';

const read = file => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const bank = read('content/exams/catalog.json');
const courses = read('content/catalog.json').topics;
const { destinations, norm } = globalThis.studySearch;
const find = text => destinations(text, courses, bank).map(row => row.href);
globalThis.fetch = async path => ({ok: true, json: () => read(path)});

test('common Hebrew queries lead straight to the lesson, audio or exam topic', () => {
  assert.deepEqual(find('תאורה'), ['#/power-systems/1', '#/power-systems/2', '#/exams/topic/lighting']);
  assert.equal(find('תאורת פנים')[0], '#/power-systems/2');
  assert.equal(find('מבחנים')[0], '#/exams');
  assert.equal(find('שאלות מה"ט בתאורה')[0], '#/exams/topic/lighting');
  assert.deepEqual(find('שיעור 1'), ['#/power-systems/1', '#/technical-drawing/1']);
  assert.deepEqual(find('אוטוקאד שיעור 1'), ['#/technical-drawing/1']);
  assert.deepEqual(find('שיעור 17'), []);
  assert.deepEqual(find('פודקאסט'), [2,3,5,7].map(n => '#/power-systems/' + n + '/podcast'));
  assert.equal(find('90624')[0], '#/exams/search/90624');
  assert.equal(searchCommands(norm, 'איך חותכים קו?')[0][0], 'trim');
  assert.equal(searchCommands(norm, 'איך מעתיקים ציור')[0][0], 'copy');
});

test('all AutoCAD groups start closed, with explicit open and close labels', async () => {
  const {html} = await commandPage([]);
  const rows = [...html.matchAll(/<details class="cmd-group"([^>]*)>\s*<summary>(.*?)<\/summary>/gs)];
  assert.equal(rows.length, groups.length);
  for (const [, attrs, title] of rows) {
    assert.doesNotMatch(attrs, /\bopen\b/);
    assert.match(title, /פתיחה.*סגירה.*<svg/s);
  }
});

test('each topic follows its displayed order in both directions, including related parts and boundaries', async () => {
  for (const id of Object.keys(bank.topics)) {
    const list = await examPage(['topic', id]);
    const paths = [...list.html.matchAll(/href="(#\/exams\/topic\/[^"]+)"/g)].map(m => m[1]);
    assert.ok(paths.length, id);
    for (const [i, path] of paths.entries()) {
      const page = await examPage(path.split('/').slice(2));
      const nav = page.html.match(/<nav class="bank-nearby"[^>]*>(.*?)<\/nav>/s)[1];
      const links = [...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
      assert.deepEqual(links, [paths[i-1], paths[i+1] || '#/exams/topic/' + id].filter(Boolean), path);
      assert.equal(page.back.href, '#/exams/topic/' + id);
    }
  }
});

test('entering the same question from a sitting keeps the original exam sequence', async () => {
  const page = await examPage(['2026', 'summer-b', '2']);
  assert.match(page.html, /href="#\/exams\/2026\/summer-b\/3">השאלה הבאה במבחן/);
  assert.doesNotMatch(page.html, /השאלה הבאה בנושא/);
});
