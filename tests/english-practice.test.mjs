import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const units = JSON.parse(readFileSync(new URL('../content/english/units.json', import.meta.url), 'utf8'));
const moduleUrl = new URL('../assets/english.mjs', import.meta.url);
const STORE = 'studySite.v1.english';
let instance = 0;

async function environment(t, saved = null, { blocked = false } = {}) {
  const oldFetch = globalThis.fetch, oldStorage = globalThis.localStorage;
  const data = new Map(saved === null ? [] : [[STORE, typeof saved === 'string' ? saved : JSON.stringify(saved)]]);
  globalThis.fetch = async path => {
    assert.equal(path, 'content/english/units.json');
    return { ok: true, json: async () => units };
  };
  globalThis.localStorage = {
    getItem(key) { if (blocked) throw new Error('Blocked'); return data.get(key) ?? null; },
    setItem(key, value) { if (blocked) throw new Error('Blocked'); data.set(key, value); }
  };
  t.after(() => {
    globalThis.fetch = oldFetch;
    if (oldStorage === undefined) delete globalThis.localStorage; else globalThis.localStorage = oldStorage;
  });
  const api = await import(`${moduleUrl.href}?test=${++instance}`);
  return { api, data };
}

function prior(nextReview = '2020-01-02') {
  return { practiced: true, step: 0, lastPracticed: '2020-01-01', nextReview };
}

const primaryLink = html => html.match(/class="english-button english-primary" href="([^"]+)"/)?.[1];

// A small fixture for event handlers only; layout and real speech remain browser QA.
function unitRoot() {
  const nodes = new Map([
    ['[data-english-stage]', { innerHTML: '', querySelector: () => null }],
    ['[data-english-speech-note]', { textContent: '' }],
    ['[data-english-save-note]', { textContent: '' }],
    ['#english-answer', { hidden: true }],
    ['[data-english-answer-focus]', { focus() {} }]
  ]);
  let listener;
  return {
    nodes,
    querySelector: selector => nodes.get(selector) ?? null,
    contains: () => true,
    addEventListener(type, handler) { if (type === 'click') listener = handler; },
    removeEventListener(type, handler) { if (type === 'click' && listener === handler) listener = null; },
    click(dataset) {
      const button = { dataset, setAttribute() {}, hidden: false };
      listener?.({ target: { closest: () => button } });
    }
  };
}

test('new units stay small and English/Hebrew content is complete and free of hidden direction controls', () => {
  assert.ok(units.length >= 20);
  assert.equal(new Set(units.map(unit => unit.id)).size, units.length);
  for (const unit of units) {
    assert.ok(unit.words.length >= 1 && unit.words.length <= 2, unit.id);
    for (const word of unit.words) assert.ok(word.en.trim() && word.he.trim(), unit.id);
    assert.ok(unit.sentence.en.trim() && unit.sentence.he.trim(), unit.id);
    assert.ok(unit.recall.prompt.trim() && unit.recall.answer.trim(), unit.id);
    assert.equal(/\p{Cf}/u.test(JSON.stringify(unit)), false, unit.id);
  }
});

test('review intervals advance across days, not repeated clicks, and forgotten items return tomorrow', async t => {
  const { api } = await environment(t);
  const first = api.nextEnglishReview(null, true, new Date(2026, 11, 5, 23, 30));
  assert.deepEqual(first, { practiced: true, step: 0, lastPracticed: '2026-12-05', nextReview: '2026-12-06' });
  const againToday = api.nextEnglishReview(first, true, new Date(2026, 11, 5, 23, 45));
  assert.deepEqual(againToday, first);
  const tomorrow = api.nextEnglishReview(againToday, true, new Date(2026, 11, 6, 9));
  assert.equal(tomorrow.step, 1);
  assert.equal(tomorrow.nextReview, '2026-12-09');
  const forgot = api.nextEnglishReview(tomorrow, false, new Date(2026, 11, 6, 10));
  assert.equal(forgot.practiced, true);
  assert.equal(forgot.step, 0);
  assert.equal(forgot.nextReview, '2026-12-07');
  const yearEnd = api.nextEnglishReview(null, true, new Date(2026, 11, 31, 23, 59));
  assert.equal(yearEnd.nextReview, '2027-01-01');
});

test('resume finds the first missing unit, ignores stale IDs and offers at most two due reviews', async t => {
  const { api } = await environment(t, { version: 1, units: {
    'english-01': prior('2020-01-04'), 'english-03': prior('2020-01-02'),
    'english-04': prior('2020-01-03'), 'english-99': prior()
  } });
  const page = await api.englishPage();
  assert.equal(primaryLink(page.html), '#/english/english-02');
  assert.match(page.html, /תרגלת 3 מתוך 24 יחידות/);
  const reviews = [...page.html.matchAll(/class="english-review-link" href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(reviews, ['#/english/english-03', '#/english/english-04']);
  assert.equal(await api.englishPage(['unknown']), null);
  assert.equal(await api.englishPage(['english-01', 'extra']), null);
});

test('all completed units remain available without a fabricated next lesson', async t => {
  const { api } = await environment(t, { version: 1, units: Object.fromEntries(units.map(unit => [unit.id, prior('2099-01-01')])) });
  const page = await api.englishPage();
  assert.equal(primaryLink(page.html), '#/daily');
  assert.match(page.html, /כל היחידות כבר תורגלו/);
  assert.match(page.html, /תרגלת 24 מתוך 24 יחידות/);
  for (const unit of units) assert.ok(page.html.includes(`href="#/english/${unit.id}"`), unit.id);
});

test('an open overview updates at local midnight and releases its timer when leaving', async t => {
  const { api } = await environment(t, { version: 1, units: {
    'english-01': { practiced: true, step: 0, lastPracticed: '2026-12-05', nextReview: '2026-12-06' }
  } });
  const RealDate = globalThis.Date, realSetTimeout = globalThis.setTimeout, realClearTimeout = globalThis.clearTimeout;
  let now = new RealDate(2026, 11, 5, 23, 59, 59).getTime();
  const timers = new Map();
  let timerId = 0;
  globalThis.Date = class extends RealDate {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
  };
  globalThis.setTimeout = (callback, delay) => { const id = ++timerId; timers.set(id, { callback, delay }); return id; };
  globalThis.clearTimeout = id => timers.delete(id);
  t.after(() => { globalThis.Date = RealDate; globalThis.setTimeout = realSetTimeout; globalThis.clearTimeout = realClearTimeout; });

  let content = '', details = { open: true };
  const region = {
    get innerHTML() { return content; },
    set innerHTML(value) { content = value; details = { open: false }; },
    querySelector: () => details
  };
  const doc = new EventTarget();
  doc.hidden = false;
  doc.defaultView = new EventTarget();
  const root = { querySelector: () => region, ownerDocument: doc };
  const cleanup = (await api.englishPage()).setup(root);
  assert.match(content, /כבר תרגלת אנגלית היום/);
  assert.equal(details.open, true);
  assert.equal(timers.size, 1);
  const [scheduled] = timers.values();
  assert.ok(scheduled.delay > 0 && scheduled.delay <= 2000);

  now = new RealDate(2026, 11, 6, 0, 0, 1).getTime();
  scheduled.callback();
  assert.equal(content.includes('כבר תרגלת אנגלית היום'), false);
  assert.match(content, /class="english-review-link"/);
  assert.equal(details.open, true);
  assert.equal(timers.size, 1);
  cleanup();
  assert.equal(timers.size, 0);
});

test('corrupt progress starts safely and stored practice opens recall with its answer hidden', async t => {
  const { api, data } = await environment(t, '{broken');
  assert.equal(primaryLink((await api.englishPage()).html), '#/english/english-01');
  const newUnit = await api.englishPage(['english-05']);
  assert.match(newUnit.html, /class="english-card english-study"/);
  data.set(STORE, JSON.stringify({ version: 1, units: { 'english-05': prior() } }));
  const review = await api.englishPage(['english-05']);
  assert.match(review.html, /class="english-card english-recall"/);
  assert.match(review.html, /id="english-answer" hidden/);
  assert.equal(review.html.includes('class="english-card english-study"'), false);
  assert.equal(review.html.includes('The drawing is in this file.'), false);
});

test('recall completion survives blocked storage for the session and removes study material before answering', async t => {
  const { api } = await environment(t, null, { blocked: true });
  const page = await api.englishPage(['english-01']);
  const root = unitRoot();
  const cleanup = page.setup(root);
  root.click({ englishAction: 'recall' });
  assert.match(root.nodes.get('[data-english-stage]').innerHTML, /id="english-answer" hidden/);
  assert.equal(root.nodes.get('[data-english-stage]').innerHTML.includes('class="english-words"'), false);
  root.click({ englishAction: 'reveal' });
  assert.equal(root.nodes.get('#english-answer').hidden, false);
  root.click({ englishAction: 'again' });
  const overview = await api.englishPage();
  assert.equal(primaryLink(overview.html), '#/english/english-02');
  assert.match(overview.html, /תרגלת 1 מתוך 24 יחידות/);
  assert.match(overview.html, /רק עד רענון הדף/);
  assert.match(root.nodes.get('[data-english-stage]').innerHTML, /זה מספיק להיום/);
  cleanup();
});

test('speech starts only on a click, uses an English voice and stops on route cleanup', async t => {
  const { api } = await environment(t);
  const oldSynth = globalThis.speechSynthesis, oldUtterance = globalThis.SpeechSynthesisUtterance;
  t.after(() => {
    if (oldSynth === undefined) delete globalThis.speechSynthesis; else globalThis.speechSynthesis = oldSynth;
    if (oldUtterance === undefined) delete globalThis.SpeechSynthesisUtterance; else globalThis.SpeechSynthesisUtterance = oldUtterance;
  });
  let spoken, cancelled = 0;
  globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  globalThis.speechSynthesis = { getVoices: () => [{ lang: 'he-IL' }, { lang: 'en' }], speak: value => { spoken = value; }, cancel: () => { cancelled++; } };
  const root = unitRoot();
  const cleanup = (await api.englishPage(['english-01'])).setup(root);
  assert.equal(spoken, undefined);
  root.click({ englishSpeak: 'help' });
  assert.equal(spoken.text, 'help');
  assert.equal(spoken.voice.lang, 'en');
  assert.equal(spoken.lang, 'en-US');
  assert.equal(spoken.rate, 0.85);
  cleanup();
  assert.equal(cancelled, 1);
  assert.equal(spoken.onend, null);
});

test('English and Hebrew search results point to existing, usable units', async t => {
  const { api } = await environment(t);
  const norm = text => text.trim().toLowerCase();
  for (const query of ['CURRENT', 'זרם', 'please', 'שרטוט']) {
    const found = await api.searchEnglish(norm, query);
    assert.ok(found.length, query);
    for (const [id] of found) assert.ok(await api.englishPage([id]), id);
  }
  assert.deepEqual(await api.searchEnglish(norm, '   '), []);
  assert.deepEqual(await api.searchEnglish(norm, 'nonexistentword'), []);
});
