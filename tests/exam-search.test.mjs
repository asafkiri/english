import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { examPage, searchPapers } from '../assets/exams.mjs';

const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const catalog = read('content/exams/catalog.json');
globalThis.fetch = async path => ({ ok: true, json: () => read(path) });
const ids = papers => papers.map(p => `${p.year}/${p.id}`);
const paperLinks = html => [...html.matchAll(/href="(#\/exams\/\d{4}\/[^"/]+)"/g)].map(match => match[1]);

test('questionnaire lookup preserves all sittings, shared codes and separate reform papers', () => {
  const standard = searchPapers(catalog, '90624');
  assert.equal(standard.length, 23);
  assert.equal(new Set(ids(standard)).size, 23);
  assert.deepEqual(ids(standard.filter(p=>p.scanOnly)), ['2019/summer-a']);
  assert.deepEqual(ids(searchPapers(catalog, '90624312018')), ['2018/summer-a']);
  assert.deepEqual(ids(searchPapers(catalog, '90624912021')), ['2021/spring-b']);
  assert.deepEqual(ids(standard).filter(id => id.startsWith('2026/')).sort(), [
    '2026/spring-a', '2026/spring-b', '2026/summer-a', '2026/summer-b',
  ]);

  const reform = searchPapers(catalog, '97162');
  assert.deepEqual(ids(reform).sort(), [
    '2024/summer-a-reform', '2024/summer-b-reform',
    '2025/spring-a-reform', '2025/spring-b-reform',
    '2025/summer-a', '2025/summer-b',
  ]);
  for (const id of ['2025/summer-a', '2025/summer-b']) {
    assert.ok(ids(standard).includes(id));
    assert.equal(ids(reform).filter(found => found === id).length, 1);
  }
});

test('partial numbers and pasted spaces or hyphens find the same papers', () => {
  const standard = ids(searchPapers(catalog, '90624'));
  for (const query of ['9062', ' 90624 ', '90 624', '906-24']) {
    assert.deepEqual(ids(searchPapers(catalog, query)), standard, query);
  }
  const reform = ids(searchPapers(catalog, '97162'));
  for (const query of ['9716', ' 971-62 ', '97 162']) {
    assert.deepEqual(ids(searchPapers(catalog, query)), reform, query);
  }
});

test('the full official identifier selects one paper instead of every sitting of its code', () => {
  for (const query of ['90624312026', '90624-3-1-2026', ' 90624 3 1 2026 ']) {
    assert.deepEqual(ids(searchPapers(catalog, query)), ['2026/summer-a'], query);
  }
  assert.deepEqual(ids(searchPapers(catalog, '97162912025')), ['2025/spring-b-reform']);
});

test('blank, unknown and nonnumeric queries do not select an arbitrary paper', () => {
  for (const query of ['', '   ', '---', '00000', 'not-a-code', '"><img src=x onerror=alert(90624)>']) {
    assert.deepEqual(searchPapers(catalog, query), [], query);
  }
});

test('search results link to existing complete papers with the normalized query retained', async () => {
  const empty = await examPage(['search']);
  assert.ok(empty);
  assert.match(empty.html, /<form\b/);
  assert.match(empty.html, /<input\b/);
  assert.match(empty.html, /מספר שאלון/);
  assert.deepEqual(paperLinks(empty.html), []);

  const unique = await examPage(['search', ' 90624-3-1-2026 ']);
  assert.ok(unique);
  assert.deepEqual(paperLinks(unique.html), ['#/exams/2026/summer-a?search=90624312026']);

  const shared = await examPage(['search', '97162']);
  assert.deepEqual(paperLinks(shared.html).sort(), [
    '#/exams/2024/summer-a-reform?search=97162',
    '#/exams/2024/summer-b-reform?search=97162',
    '#/exams/2025/spring-a-reform?search=97162',
    '#/exams/2025/spring-b-reform?search=97162',
    '#/exams/2025/summer-a?search=97162',
    '#/exams/2025/summer-b?search=97162',
  ]);
});

test('opening a paper and its questions retains the search and the original question order', async () => {
  const paper = await examPage(['2026', 'summer-a?search=90624']);
  assert.ok(paper);
  assert.equal(paper.back.href, '#/exams/search/90624');
  const links = [...paper.html.matchAll(/href="(#\/exams\/2026\/summer-a\/\d+\?search=90624)"/g)]
    .map(match => match[1]);
  assert.deepEqual(links, Array.from({ length: 8 }, (_, i) => `#/exams/2026/summer-a/${i + 1}?search=90624`));

  const question = await examPage(['2026', 'summer-a', '1?search=90624']);
  assert.ok(question);
  assert.equal(question.back.href, '#/exams/2026/summer-a?search=90624');
  assert.ok(question.html.includes('href="#/exams/2026/summer-a/2?search=90624"'));
  assert.match(question.html, /<details class="card bank-answer">/);

  const ordinaryPaper = await examPage(['2026', 'summer-a']);
  assert.equal(ordinaryPaper.back.href, '#/exams/papers');
  const ordinaryQuestion = await examPage(['2026', 'summer-a', '1']);
  assert.equal(ordinaryQuestion.back.href, '#/exams/2026/summer-a');
});

test('unknown and hostile search text renders safely without matching exams', async () => {
  for (const query of ['00000', '"><img src=x onerror=alert(90624)>', '<script>alert(90624)</script>', '" onfocus="alert(90624)" autofocus="']) {
    const page = await examPage(['search', query]);
    assert.ok(page);
    assert.deepEqual(paperLinks(page.html), []);
    assert.doesNotMatch(page.html, /<\s*(?:img|script)\b/i);
    for (const tag of page.html.match(/<[^>]+>/g)) {
      const outsideAttributeValues = tag.replace(/"[^"]*"|'[^']*'/g, '""');
      assert.doesNotMatch(outsideAttributeValues, /\son(?:error|focus|load)\s*=/i);
    }
  }
});

test('the bank opens by year with two primary choices and smaller personal shortcuts', async () => {
  const home = await examPage([]);
  assert.equal(home.html, (await examPage(['papers'])).html);
  assert.deepEqual(paperLinks(home.html).sort(), ids(catalog.papers).map(id => '#/exams/' + id).sort());
  assert.doesNotMatch(home.html, /מספר שאלון|90624|97162/);
  assert.match(home.html, /רפורמה/);
  const years = [...home.html.matchAll(/<h2 class="list-title">(\d{4})<\/h2>/g)].map(m => m[1]);
  assert.deepEqual(years, [...new Set(catalog.papers.map(p => String(p.year)))].sort().reverse());

  for (const [path, active] of [[[], ''], [['topics'], '/topics'], [['recommended'], '/recommended'], [['personal'], '/personal']]) {
    const { html } = await examPage(path);
    const nav = html.match(/<nav class="bank-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
    const links = [...nav.matchAll(/<a href="([^"]+)"([^>]*)>/g)];
    assert.deepEqual(links.map(m => m[1]), ['#/exams/recommended', '#/exams/personal', '#/exams', '#/exams/topics']);
    assert.deepEqual(links.filter(m => m[2].includes('aria-current="page"')).map(m => m[1]), ['#/exams' + active]);
    assert.match(nav, /bank-shortcuts[^]*מומלצות[^]*השאלות שלי[^]*bank-tabs[^]*לפי שנה ומועד[^]*לפי נושא/);
  }
});

test('book organization is a dedicated resource in both bank indexes', async () => {
  for (const parts of [[], ['topics']]) {
    const page = await examPage(parts);
    assert.match(page.html, /href="#\/exams\/book-organization"/);
  }
  const page = await examPage(['book-organization']);
  assert.match(page.title, /ספר תקנות החשמל/);
  assert.match(page.html, /book-layout\.png/);
  assert.doesNotMatch(page.html, /bookmarks-a4\.pdf|הדפסה|הדפסת|להדפסה|לגזירה/);
  assert.match(page.html, /סימניות דביקות מוכנות/);
  assert.equal(await examPage(['book-organization', 'invalid']), null);
  const layout = read('content/exams/book-organization/layout.json');
  // Use the opening page of each chapter or appendix in the printed edition.
  assert.deepEqual(layout.top.map(row => row[0]), [174, 199, 214, 112, 128, 154]);
  assert.deepEqual(layout.top.map(row => row[3]), ['blue', 'blue', 'blue', 'green', 'green', 'green']);
  assert.deepEqual(layout.side.map(row => row[3]), ['pink', 'pink', 'yellow', 'yellow', 'yellow']);
  assert.deepEqual(layout.side[2], [380, 'מקדמי', 'תיקון', 'yellow']);
  assert.deepEqual(layout.side[3], [384, 'טבלאות', 'העמסה Iz', 'yellow']);
  assert.deepEqual(layout.side.map(row => row[0]), [372, 375, 380, 384, 397]);
  assert.deepEqual(layout.cover.map(card => card.rows.map(row => row[0])), [[135], [300, 319], [241, 271], [401, 410], [471, 484]]);
  assert.deepEqual(layout.cover.map(card => card.position), ['top-left', 'below-title', 'below-title-left', 'right', 'right']);
  assert.deepEqual(layout.cover.map(card => card.color), ['green', 'blue', 'pink', 'blue', 'blue']);
  assert.match(page.html, /6 סימניות למעלה ו־5 משמאל/);
  assert.match(page.html, /הגנה בפני חישמול · 135[^]*לולאת תקלה/);
  assert.deepEqual(layout.shortcut, {position: 'left', color: 'pink', row: [138, 'גדלי מפסקים']});
  assert.match(page.html, /למעלה משמאל[^]*הגנה בפני חישמול״ \(135\) ומתחתיו[^]*גדלי מפסקים״ \(138\)/);
  assert.match(page.html, /גנרטורים \(300\) ואתר בנייה \(319\)\. משמאלו[^]*התקנת מוליכים \(241\) וכבלים במתח נמוך \(271\)[^]*אופיין L בלבד/);
  assert.match(page.html, /מעגלים סופיים · 174[^]*מנועים וקבלים/);
  assert.match(page.html, /טבלאות העמסה[^]*384[^]*70°C[^]*90°C/);
  assert.doesNotMatch(page.html, /(?:^|\D)(?:137|180|193|204|230|248|267|278|306|382|390|394)\b|90\.6|70\.6/);
  const pages = [...layout.top, ...layout.side, ...layout.cover.flatMap(card => card.rows), layout.shortcut.row].map(row => row[0]);
  assert.equal(pages.length, 21);
  assert.equal(new Set(pages).size, pages.length);
  await import('../assets/search.js');
  const metadata = read('content/catalog.json');
  for (const query of ['סימניות', 'סידור ספר תקנות החשמל', 'סימניות דביקות', 'סימניית מקדמי תיקון', 'סימניית טבלאות העמסה', 'סימניית שיטות התקנה', 'סימניית לולאת תקלה', 'סימניית הגנה בפני חשמול', 'סימניית גדלי מבטחים', 'סימניית גדלי מפסקים', 'סימניית התקנת מוליכים', 'סימניית כבלים במתח נמוך', 'סימניית מעגלים סופיים', 'סימניית גנרטורים', 'סידור סימניות לפי צבעים']) {
    assert.equal(globalThis.studySearch.destinations(query, metadata.topics, catalog, metadata.examLessons, metadata.examResources)[0]?.href, '#/exams/book-organization');
  }
});

test('2026 exam pages and search only offer private players on recorded questions', async () => {
  await import('../assets/search.js');
  const { topics, examLessons, examResources } = read('content/catalog.json');
  const app = readFileSync(new URL('assets/app.js', root), 'utf8');
  for (const term of ['spring', 'summer']) for (const sitting of ['a', 'b']) {
    const paper = term + '-' + sitting;
    const label = (term === 'spring' ? 'אביב' : 'קיץ') + ' 2026 מועד ' + (sitting === 'a' ? 'א' : 'ב');
    for (const { number } of read('content/exams/2026/' + paper + '.json')) {
      const id = '2026-' + paper + '-' + number;
      const route = 'exams/2026/' + paper + '/' + number;
      const href = '#/' + route + '?lesson=1';
      const recorded = existsSync(new URL('audio/exams/' + id + '.m4a', root));
      const html = readFileSync(new URL(route + '/index.html', root), 'utf8');
      assert.ok(html.includes('bank-original') && html.includes('bank-answer'), id);
      assert.equal(html.includes('class="fault-launch"'), recorded, id);
      assert.equal(html.includes(href), recorded, id);
      assert.equal(app.includes("'" + id + "': async () => narratedNetwork"), recorded, id);
      assert.equal(examLessons.some(lesson => lesson.id === id), recorded, id);
      const query = 'שיעור פרטי ' + label + ' שאלה ' + number;
      const results = globalThis.studySearch.destinations(query, topics, catalog, examLessons, examResources);
      assert.equal(results.some(link => link.href === href), recorded, query);
    }
  }
});
