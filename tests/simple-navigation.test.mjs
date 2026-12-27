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
  assert.deepEqual(find('תאורה'), ['#/power-systems/1', '#/power-systems/2', '#/power-systems/4', '#/exams/topic/lighting']);
  assert.equal(find('תאורת פנים')[0], '#/power-systems/2');
  assert.equal(find('מבחנים')[0], '#/exams');
  assert.equal(find('שאלות מה"ט בתאורה')[0], '#/exams/topic/lighting');
  assert.deepEqual(find('שיעור 1'), ['#/power-systems/1', '#/technical-drawing/1']);
  assert.deepEqual(find('אוטוקאד שיעור 1'), ['#/technical-drawing/1']);
  assert.deepEqual(find('שיעור 17'), []);
  assert.equal(find('שיעור 10')[0], '#/power-systems/10');
  assert.equal(find('שיעור פרטי 10')[0], '#/power-systems/10/first-steps');
  assert.equal(find('זרם קצר רגעי')[0], '#/power-systems/10');
  assert.deepEqual(find('פודקאסט'), [1,2,3,4,5,6,7,8,9,10].map(n => '#/power-systems/' + n + '/podcast'));
  assert.equal(find('שיעור פרטי פסי צבירה')[0], '#/power-systems/9/first-steps');
  assert.equal(find('שיעור פרטי 9')[0], '#/power-systems/9/first-steps');
  assert.equal(find('פודקאסט עם המחשות 9')[0], '#/power-systems/9/illustrations');
  assert.equal(find('תהודה')[0], '#/power-systems/9');
  assert.equal(find('שיעור 8')[0], '#/power-systems/8');
  for (const query of ['האזנה זרמי קצר', 'פודקאסט 8']) {
    assert.equal(find(query)[0], '#/power-systems/8/podcast');
  }
  assert.ok(!find('הסבר קולי שיעור 8').includes('#/power-systems/8/podcast'));
  assert.equal(find('90624')[0], '#/exams/search/90624');
  assert.equal(searchCommands(norm, 'איך חותכים קו?')[0][0], 'trim');
  assert.equal(searchCommands(norm, 'איך מעתיקים ציור')[0][0], 'copy');
});

test('the AutoCAD guide has separate preview and download links in both folders and is searchable', async () => {
  const drawing = courses.find(c => c.id === 'technical-drawing');
  const guide = drawing.examGuide;
  const {html} = await commandPage([], norm, drawing);
  const reading = readFileSync(new URL('../autocad/index.html', import.meta.url), 'utf8');
  assert.match(guide.file, /^assets\/autocad\/[a-z0-9-]+\.pdf$/);
  const pdf = readFileSync(new URL('../' + guide.file, import.meta.url));
  assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
  for (const [source, prefix] of [[html, ''], [reading, '../']]) {
    const links = [...source.matchAll(/<a\b[^>]+>/g)].map(m => m[0])
      .filter(a => a.includes(`href="${prefix}${guide.file}"`));
    assert.equal(links.length, 2);
    assert.equal(links.filter(a => !a.includes('download')).length, 1);
    assert.match(guide.downloadName, /^[a-z0-9-]+\.pdf$/i);
    assert.equal(links.filter(a => a.includes(`download="${guide.downloadName}"`)).length, 1);
    assert.ok(source.includes(guide.title));
  }
  for (const query of ['חוברת עזר למבחן', 'דף עזר באוטוקאד', 'מבחן AutoCAD', 'פקודות להדפסה', 'קיצורים באוטוקד', 'הדפסה מהירה', 'הדפסה מהירה באוטוקאד', 'מדריך מצולם לאוטוקאד', 'צילומי מסך AutoCAD', 'הגדרות התחלה באוטוקאד', 'הגדרות הצמדה למבחן', 'מיקום הכפתורים באוטוקאד', 'שרטוט מטרי חדש למבחן', 'פתיחת טמפלט באוטוקאד', 'חוברת Metric', 'כונן פרטי באוטוקאד', 'חוברת This PC', 'טמפלט חשמל למבחן', 'חוברת Private', 'חוברת בלוקים מוכנים', 'חוברת BLOCKS', 'קובץ דוגמאות לבלוקים חשמל למבחן', 'הורדת חוברת אוטוקאד', 'חוברת להורדה']) {
    assert.equal(find(query)[0], guide.file, query);
  }
  for (const query of ['מבחנים לפי נושאים', 'פקודות אוטוקאד', 'תרגול שרטוט']) {
    assert.ok(!find(query).includes(guide.file), query);
  }
  assert.equal(find('אוטוקאד')[0], '#/technical-drawing');
  for (const query of ['חוברת', 'מבחן', 'דף עזר', 'הדפסה מהירה']) {
    assert.ok(globalThis.studySearch.matchesExamGuide(query, drawing), query);
  }
  assert.ok(!globalThis.studySearch.matchesExamGuide('TRIM', drawing));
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

test('short topic lines stay searchable and the full lesson descriptions remain available', () => {
  for (const course of courses.filter(c => ['power-systems','technical-drawing'].includes(c.id))) {
    for (const lesson of course.lessons) {
      assert.ok(lesson.topicsLine && lesson.topicsLine.length < lesson.summary.length, lesson.title);
    }
  }
  assert.ok(find('נתיכים').includes('#/power-systems/3'));
});

test('every power lesson links to the same valid practice topics in the reading copy', () => {
  for (const lesson of courses.find(c => c.id === 'power-systems').lessons) {
    const topics = globalThis.studySearch.lessonExamTopics[lesson.n];
    assert.ok(topics?.length, lesson.title);
    const html = readFileSync(new URL('../power-systems/' + lesson.n + '/index.html', import.meta.url), 'utf8');
    const nav = html.match(/<nav class="lesson-exam-links"[^>]*>(.*?)<\/nav>/s)[1];
    for (const [id] of topics) {
      assert.ok(bank.topics[id], id);
      assert.ok(nav.includes('#/exams/topic/' + id + '"'), id);
    }
  }
});

test('sharing preserves the question and topic, drops the search hint and keeps the answer closed', async () => {
  for (const prefix of [[], ['topic', 'lighting']]) {
    const path = [...prefix, '2026', 'summer-b', '2'];
    const page = await examPage([...path.slice(0,-1), '2?search=90624']);
    assert.equal(page.share.href, '#/exams/' + path.join('/'));
    assert.match(page.share.title, /שאלה 2/);
    const opened = await examPage(page.share.href.split('/').slice(2));
    assert.equal(opened.title, page.title);
    const answer = opened.html.match(/<details[^>]*class="[^"]*bank-answer[^"]*"[^>]*>/)?.[0];
    assert.ok(answer);
    assert.doesNotMatch(answer, /\bopen\b/);
  }
});
