import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { compactContent, readSource, embed } from '../tools/embed-content.mjs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const inline = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!inline) throw new Error('inline app script not found');

/* The app renders HTML strings into #app and wires buttons to global
   functions, so a page can be driven here with no browser: a fake document
   that owns one element, a Map behind localStorage, and the inline script
   evaluated in its own context. */
function runtime(seed = new Map(), options = {}) {
  const app = { innerHTML: '' };
  const created = [];
  const windowListeners = new Map();
  const localStorage = {
    getItem: key => seed.has(key) ? seed.get(key) : null,
    setItem: (key, value) => {
      if (options.failSetItem?.(key, value)) throw new Error(`injected setItem failure for ${key}`);
      seed.set(key, String(value));
    },
    removeItem: key => seed.delete(key),
  };
  const sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  const document = {
    hidden: false,
    getElementById: id => id === 'app' ? app : null,
    addEventListener() {},
    createElement: () => {
      const el = { className: '', textContent: '', innerHTML: '', style: {}, setAttribute() {}, appendChild() {}, remove() {} };
      created.push(el);
      return el;
    },
    body: { appendChild() {} },
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  const window = {
    scrollTo() {},
    addEventListener(type, listener) {
      if (!windowListeners.has(type)) windowListeners.set(type, []);
      windowListeners.get(type).push(listener);
    },
  };
  if (options.speechSynthesis) window.speechSynthesis = options.speechSynthesis;
  const context = vm.createContext({
    console, document, window, localStorage, sessionStorage,
    navigator: options.navigator || {}, location: { reload() {} },
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: fn => setTimeout(fn, 0),
    cancelAnimationFrame: id => clearTimeout(id),
    Date: options.Date || Date, Math: options.Math || Math, JSON, Map, Set, String, Number, Array, Object, Promise,
    ...(options.speechSynthesis ? { SpeechSynthesisUtterance: options.SpeechSynthesisUtterance } : {}),
  });
  const expose = `
    ;globalThis.__test = {
      CONTENT, TERMS, CATEGORIES, EXERCISES, SOURCES, STORE_KEY, LEGACY_KEYS, INTERVALS_DAYS, MASTERED_BOX,
      REVIEW_CAP, LESSON_SIZE, MAX_NEW_PER_DAY, SMALL_REVIEW, MAX_REQUEUES, REQUEUE_GAP, INITIAL_LESSON_IDS, RECOMMENDED_ORDER,
      EXERCISE_REQUIRES, NEAR_SYNONYMS, KINDS, STATE_LABELS, DAY,
      defaults, load, save, normalizeState, wipeLegacy, term, category, exercise, termsInCategory,
      rec, isSeen, introduce, recordAnswer, flagConcept, termState, seenIds, dueIds, masteredIds, conceptIds,
      topicProgress, unseenIds, nextDue, dueLabel, dayKey, introducedToday, lessonCount, lessonIds, lessonOf,
      currentLessonIndex, todaysNewIds, reviewPool, openLessons, startLessonRepeat,
      blankSentence, termVariants, optionClash, buildOptions, kindsFor, makeQuestion, reviewKind, reviewKinds, nextKind,
      CHOICE_KINDS, isChoice, pickKind, explanationNamesTerm, listenOn, typingOn,
      buildTiles, builtText, termPieces, judgeTyped, sameTerm, editDistance, isAbbreviation, tightKey,
      makeMatch, matchBoards, MATCH_PAIRS, MATCH_MIN, EXTRA_CAP, mixed, recapRound,
      buildSession, startSession, currentStep, next, requeue, answer, conceptAndNext, answerExercise, exitSession, goHome,
      buildPlace, buildRemove, buildCheck, typeAnswer, typeHint, giveUp, skipListening, matchPick,
      startExtra, startExtraToday, sessionWords, meetingsAhead, renderMatch, setListen, setTyping,
      speechAvailable, loadVoices, pickVoice, liveVoice, speak, speakTerm, speakExample, readCard, cancelSpeech, runSoundCheck,
      esc, h, toast, resolveDialog, askConfirm, specValue, unitToken, termCardHtml,
      renderHome, setNewPerDay, openTopic, openDue, openConcepts, openTerm,
      openWords, filterWords, openAudio, renderAudio, audioPlay, audioPause, audioNext, audioPrev, audioStop, audioIds, AUDIO_GAPS,
      hebrewVoiceAvailable, voicesFor, getAudio: () => A,
      openSettings, setSlow, setAutoRead, resetProgress, openSources,
      renderStep, renderQuestion, renderExercise, renderDone, feedbackHtml, questionLabel, phaseLabel,
      setSentences, toggleExample, sentencesOn, exampleShown,
      getState: () => state, setState: v => { state = v; }, getSession: () => S, setSession: v => { S = v; },
    };
  `;
  vm.runInContext(inline + expose, context, { filename: 'index-inline.js' });
  return {
    api: context.__test, seed, app, context, created,
    dispatchWindow(type) { for (const listener of windowListeners.get(type) || []) listener(); },
  };
}

/* the same runtime with a clock that only moves when a test says so */
function memoryRuntime(seed = new Map(), at = Date.parse('2026-11-07T09:00:00Z'), options = {}) {
  class MemoryDate extends Date {
    constructor(...args) { super(...(args.length ? args : [at])); }
    static now() { return at; }
  }
  return {
    ...runtime(seed, { ...options, Date: MemoryDate }),
    advance(ms) { at += ms; }, now: () => at,
  };
}

function fakeSpeech(initialVoices = [{ name: 'Samantha', lang: 'en-US' }]) {
  const calls = [];
  let list = initialVoices;
  class Utterance { constructor(text) { this.text = text; this.volume = 1; } }
  const speechSynthesis = {
    speaking: false, pending: false, cancels: 0,
    getVoices: () => list,
    resume() {},
    cancel() { this.cancels++; },
    speak(u) { calls.push(u); u.onstart?.(); u.onend?.(); },
  };
  return { speechSynthesis, SpeechSynthesisUtterance: Utterance, calls, setVoices(v) { list = v; } };
}

/* the tiles of a building question, taken in the order that spells the term */
function tilesInOrder(q) {
  const used = new Set();
  return q.build.answer.map(piece => {
    const i = q.build.tiles.findIndex((x, k) => x === piece && !used.has(k));
    used.add(i);
    return i;
  });
}
/* answers the question on screen the way its shape asks: a pick out of four,
   the tiles one by one, or the term written out */
function answerStep(api, st, right = true) {
  if (st.kind === 'build') {
    const order = tilesInOrder(st);
    if (!right) order[0] = st.build.tiles.findIndex((x, k) => !order.includes(k) && x !== st.build.answer[0]);
    for (const i of order) api.buildPlace(i);
    api.buildCheck();
  } else if (st.kind === 'type') {
    api.typeAnswer(right ? api.term(st.id).en : 'zzz');
  } else {
    api.answer(right ? st.correct : (st.correct + 1) % st.options.length);
  }
}
/* finds every pair on a pairing board, after one wrong try when asked to slip */
function pairUp(api, st, right = true) {
  if (!right) { api.matchPick('en', st.ids[0]); api.matchPick('he', st.ids[1]); }
  for (const id of st.ids) { api.matchPick('en', id); api.matchPick('he', id); }
}
/* plays the current session through: every question answered as asked
   (right by default), checking on the way that nothing is asked unseen */
function playSession(api, { answerWith = () => 'right' } = {}) {
  let guard = 0;
  const asked = [];
  while (api.currentStep() && api.currentStep().type !== 'done' && guard++ < 900) {
    const st = api.currentStep();
    if (st.type === 'card') {
      api.next();
    } else if (st.type === 'q') {
      assert.ok(api.isSeen(st.id), `${st.id} was asked before its card`);
      asked.push(st);
      answerStep(api, st, answerWith(st, asked.length) === 'right');
      assert.ok(api.getSession().answered, `the ${st.kind} answer was taken`);
      api.next();
    } else if (st.type === 'match') {
      for (const id of st.ids) assert.ok(api.isSeen(id), `${id} was on a board before its card`);
      asked.push(st);
      pairUp(api, st, answerWith(st, asked.length) === 'right');
      assert.ok(api.getSession().match.done, 'the board was finished');
      api.next();
    } else if (st.type === 'ex') {
      const ex = api.exercise(st.id);
      api.answerExercise(answerWith(st, asked.length) === 'right' ? ex.correct : (ex.correct + 1) % ex.answers.length);
      api.next();
    } else {
      throw new Error(`unexpected step ${st.type}`);
    }
  }
  assert.equal(api.currentStep().type, 'done');
  return asked;
}

const english = (api, ids) => ids.map(id => api.term(id).en);
const count = (markup, needle) => markup.split(needle).length - 1;
/* values born inside the vm context have another realm's prototypes, which
   strict deep equality rejects; compare their plain shape instead */
const plain = value => JSON.parse(JSON.stringify(value));
const same = (actual, expected, message) => assert.deepEqual(plain(actual), plain(expected), message);

/* ===================== content ===================== */

test('content: the 173 terms of the brief, in its nine topics, without duplicates', () => {
  const { api } = runtime();
  assert.equal(api.TERMS.length, 173);
  assert.equal(api.CATEGORIES.length, 9);
  const expected = { spec: 25, power: 23, installation: 28, lighting: 17, hvac: 15, sources: 14, equipment: 12, cad: 25, instructions: 14 };
  for (const [cat, n] of Object.entries(expected)) assert.equal(api.termsInCategory(cat).length, n, cat);
  const ids = api.TERMS.map(t => t.id);
  assert.equal(new Set(ids).size, ids.length, 'ids are unique');
  assert.equal(new Set(api.TERMS.map(t => t.en.toLowerCase())).size, ids.length, 'English is unique');
  assert.equal(new Set(api.TERMS.map(t => t.he)).size, ids.length, 'Hebrew is unique');
  for (const t of api.TERMS) {
    for (const field of ['en', 'he', 'exp', 'ex', 'exHe']) assert.ok(String(t[field]).trim(), `${t.id} has ${field}`);
    assert.ok(api.category(t.cat), `${t.id} has a real topic`);
    for (const c of t.conf || []) assert.ok(api.term(c), `${t.id} confusable ${c} exists`);
    for (const r of t.refs || []) assert.ok(api.SOURCES[r], `${t.id} reference ${r} exists`);
  }
  assert.equal(Object.keys(api.SOURCES).length, 21);
  assert.equal(api.EXERCISES.length, 5);
});

test('content: the embedded block is exactly what the JSON file says', () => {
  const { api } = runtime();
  const source = readSource();
  same(api.CONTENT, compactContent(source));
  assert.equal(embed(html, compactContent(source)), html, 'index.html is up to date with content/');
  assert.equal(source.term_count, 173);
});

test('content: nothing of the conversation course is left in the page', () => {
  for (const ghost of ['LESSONS', 'PRACTICE_STORIES', 'BRANCH_DIALOGUES', 'Nice to meet you', 'How are you?', 'מדברים אנגלית', 'להגיד שלום']) {
    assert.ok(!inline.includes(ghost), `inline script still mentions ${ghost}`);
  }
  // the old storage key is named exactly once: on the list of keys to delete
  assert.equal(count(inline, "'speakEnglishV1'"), 1);
  assert.ok(!html.includes('index.old.html'));
});

/* ===================== a clean start ===================== */

test('start: the previous app\'s data is deleted and never loaded', () => {
  const seed = new Map([
    ['speakEnglishV1', JSON.stringify({ onboarded: true, completed: 27, name: 'אסף', streak: 40, practice: { 'phrase-3': 5 } })],
    ['speakEnglishPracticeCycleV1', JSON.stringify({ cycles: [1, 2] })],
    ['english.samRun', 'abc'],
    ['someOtherApp', 'keep me'],
  ]);
  const { api, app } = runtime(seed);
  for (const key of api.LEGACY_KEYS) assert.ok(!seed.has(key), `${key} was removed`);
  assert.equal(seed.get('someOtherApp'), 'keep me', 'only this app\'s keys are touched');
  assert.equal(api.seenIds().length, 0);
  assert.equal(api.dueIds().length, 0);
  assert.equal(api.getState().sessions.length, 0);
  assert.ok(app.innerHTML.includes('מתחילים מאפס'));
  assert.ok(app.innerHTML.includes('<b dir="ltr">0<small> / 173</small></b>'));
  assert.ok(!app.innerHTML.includes('אסף'));
  // and the wipe is not a one-off: a key that reappears is removed on the next start
  seed.set('speakEnglishV1', '{"completed":30}');
  runtime(seed);
  assert.ok(!seed.has('speakEnglishV1'));
});

test('start: the first lesson is the first four words of the brief\'s order, each met eight times, with no reviews', () => {
  const { api } = runtime();
  const s = api.buildSession();
  assert.equal(s.reviewIds.length, 0);
  assert.equal(s.lesson, 0);
  assert.ok(s.steps.every(st => !st.review));
  same(english(api, s.newIds), ['Manufacturer', 'Model', 'Datasheet', 'Input power']);
  same(s.newIds, api.lessonIds(0));
  assert.equal(api.lessonCount(), 44);
  const at = st => s.steps.indexOf(st);
  // each card is followed by one quick check of that same word, and then by the word before it, asked the other way round
  const cards = s.steps.filter(st => st.type === 'card');
  assert.equal(cards.length, 4);
  cards.forEach((card, k) => {
    const quick = s.steps[at(card) + 1];
    assert.equal(quick.type, 'q');
    assert.equal(quick.id, card.id);
    assert.equal(quick.kind, 'meaning');
    assert.ok(quick.quick);
    if (k === 0) return;
    const back = s.steps[at(card) + 2];
    assert.equal(back.id, cards[k - 1].id, 'the word before comes back while this one is fresh');
    assert.equal(back.kind, 'reverse');
  });
  // one pairing board with the four words, once every card was shown, and then the last word the other way round
  const boards = s.steps.filter(st => st.type === 'match');
  assert.equal(boards.length, 1);
  same([...boards[0].ids].sort(), [...s.newIds].sort());
  assert.ok(at(boards[0]) > at(cards[3]) + 2);
  const afterBoard = s.steps[at(boards[0]) + 1];
  assert.equal(afterBoard.id, s.newIds[3]);
  assert.equal(afterBoard.kind, 'reverse');
  // every new word: seven questions and the board, each asking for another kind of effort, the easy ones first
  const asked = s.steps.filter(st => st.type === 'q');
  assert.equal(asked.length, 28);
  s.newIds.forEach((id, k) => {
    const mine = asked.filter(q => q.id === id);
    assert.equal(mine.length, 7);
    // this runtime has no voice, so the round by ear shows the word instead of playing it
    same(mine.map(q => q.kind), ['meaning', 'reverse', 'meaning', 'build', api.pickKind(id, ['distinguish', 'sentence', 'spec']), 'type', k % 2 ? 'reverse' : 'meaning']);
    assert.ok(mine[0].quick && mine[6].recap);
    assert.equal(mine.filter(q => q.quick).length, 1);
    assert.equal(mine.filter(q => q.recap).length, 1);
    assert.ok(mine.slice(2, 6).every(q => at(q) > at(boards[0])), 'the rounds come after the board');
  });
  assert.equal(api.pickKind('ee-en-manufacturer', ['distinguish', 'sentence', 'spec']), 'spec');
  assert.equal(api.pickKind('ee-en-input-power', ['distinguish', 'sentence', 'spec']), 'distinguish');
  // the rounds go one shape at a time: all four words by ear, then all four built, and so on
  const rounds = asked.slice(8, 24).map(q => q.kind);
  same(rounds.slice(0, 4), Array(4).fill('meaning'));
  same(rounds.slice(4, 8), Array(4).fill('build'));
  assert.ok(rounds.slice(8, 12).every(k => k === 'spec' || k === 'distinguish'));
  same(rounds.slice(12, 16), Array(4).fill('type'));
  const recaps = s.steps.filter(st => st.recap);
  same(recaps.map(q => q.id), s.newIds, 'the recap goes over the words in order');
  assert.ok(at(recaps[0]) > at(asked[23]), 'the recap comes after every round');
  assert.equal(s.steps.filter(st => st.type === 'ex').length, 0, 'no comprehension exercise before its terms');
  assert.equal(s.steps.at(-1).type, 'done');
  assert.equal(s.steps.length, 34);
});

test('start: no word is asked twice running, whatever order the rounds fall in', () => {
  const { api } = runtime();
  for (let run = 0; run < 60; run++) {
    const s = api.buildSession();
    for (let i = 1; i < s.steps.length; i++) {
      const a = s.steps[i - 1], b = s.steps[i];
      if (a.type === 'q' && b.type === 'q') assert.notEqual(a.id, b.id, `run ${run}: ${a.kind} then ${b.kind} about ${a.id}`);
    }
  }
  // the helper itself: never opens with the word asked before, never closes with the word asked after
  const qs = ['a', 'b', 'c', 'd'].map(id => ({ id }));
  for (let run = 0; run < 200; run++) {
    const order = api.mixed(qs, 'a', 'b');
    assert.notEqual(order[0].id, 'a');
    assert.notEqual(order[3].id, 'b');
    same(order.map(q => q.id).sort(), ['a', 'b', 'c', 'd']);
  }
});

test('start: a new word is told apart from the words learned beside it, not from words never seen', () => {
  const { api } = runtime();
  for (let run = 0; run < 20; run++) {
    const s = api.buildSession();
    const [first, second] = s.newIds;
    const afterCards = s.steps.slice(s.steps.findIndex(st => st.type === 'match'));
    // a word with no confusable terms of its own: every choice is between the four words of the lesson
    for (const id of s.newIds.slice(0, 3)) {
      for (const q of afterCards.filter(st => st.type === 'q' && st.id === id && api.isChoice(st.kind))) {
        same([...q.options].sort(), [...s.newIds].sort(), `${q.kind} about ${id}`);
      }
    }
    // while the cards are still coming, only the words already shown are brought in
    const early = s.steps.find(st => st.type === 'q' && st.id === first && st.kind === 'reverse');
    assert.ok(early.options.includes(second));
    // the confusable terms still come first where a word has them
    const power = afterCards.find(st => st.type === 'q' && st.id === 'ee-en-input-power' && st.kind === 'distinguish');
    for (const id of ['ee-en-output-power', 'ee-en-cooling-capacity', 'ee-en-motor-output-power']) assert.ok(power.options.includes(id));
  }
});

test('start: one lesson a day, and every lesson opens with a review of what was learned so far', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  assert.ok(api.startSession());
  playSession(api);
  assert.ok(app.innerHTML.includes('סיימת את השיעור'));
  assert.ok(app.innerHTML.includes('שיעור 1 מתוך 44'));
  assert.ok(app.innerHTML.includes('השיעור הבא ייפתח מחר'));
  assert.equal(api.seenIds().length, 4);
  // the same day: no new words, so a session is a review of the four, twice each with a pairing board in between
  let s = api.buildSession();
  assert.equal(s.newIds.length, 0);
  same(english(api, s.reviewIds).sort(), ['Datasheet', 'Input power', 'Manufacturer', 'Model']);
  const again = s.steps.filter(st => st.type === 'q');
  assert.equal(again.length, 8);
  assert.ok(again.every(q => q.review));
  assert.ok(again.slice(0, 4).every(q => api.isChoice(q.kind)), 'first a pick out of four');
  assert.ok(again.slice(4).every(q => q.kind === 'build'), 'then each word put together');
  assert.equal(new Set(again.slice(0, 4).map(q => q.kind)).size > 1, true, 'neighbours in a review take different shapes');
  assert.equal(s.steps.filter(st => st.type === 'match').length, 1);
  assert.equal(s.steps[4].type, 'match');
  api.goHome();
  assert.ok(app.innerHTML.includes('השיעור של היום הושלם'));
  assert.ok(app.innerHTML.includes('לחזור על מה שלמדתי'));
  assert.ok(app.innerHTML.includes('onclick="startExtraToday()"') && app.innerHTML.includes('עוד תרגול על המילים של היום'));
  assert.ok(api.startSession());
  playSession(api);
  assert.ok(app.innerHTML.includes('סיימת את החזרה'));
  // tomorrow: lesson two, after a review of yesterday's four
  rt.advance(api.DAY + 60_000);
  s = api.buildSession();
  assert.equal(s.lesson, 1);
  same(english(api, s.newIds), ['Voltage', 'Current', 'Frequency', 'Single-phase']);
  same(english(api, s.reviewIds).sort(), ['Datasheet', 'Input power', 'Manufacturer', 'Model']);
  const lastReview = Math.max(...s.steps.map((st, i) => st.review ? i : -1));
  const firstCard = s.steps.findIndex(st => st.type === 'card');
  assert.ok(lastReview < firstCard, 'the review comes before the new words');
  api.goHome();
  assert.ok(app.innerHTML.includes('שיעור 2: 4 מילים חדשות'));
  assert.ok(app.innerHTML.includes('לפני כן חזרה על 4 מילים שכבר למדת'));
  assert.ok(api.startSession());
  playSession(api);
  // the day after: lesson three, and the review covers all eight words learned so far
  rt.advance(api.DAY + 60_000);
  s = api.buildSession();
  assert.equal(s.lesson, 2);
  same(english(api, s.newIds), ['Three-phase', 'Energy consumption', 'Rated input power', 'Maximum']);
  assert.equal(s.reviewIds.length, 8);
  assert.ok(s.reviewIds.slice(0, 4).every(id => api.rec(id).due <= rt.now()), 'the due words come first');
});

test('start: the recommended order is the three opening sessions, then the basics, level by level', () => {
  const { api } = runtime();
  assert.equal(new Set(api.RECOMMENDED_ORDER).size, 173);
  same(api.RECOMMENDED_ORDER.slice(0, 15), api.INITIAL_LESSON_IDS);
  const rest = api.RECOMMENDED_ORDER.slice(15).map(id => api.term(id));
  for (let i = 1; i < rest.length; i++) assert.ok(rest[i].level >= rest[i - 1].level, `${rest[i].en} comes after easier terms`);
  assert.equal(rest[0].cat, 'spec', 'the spec-reading topic is finished first');
  assert.equal(rest.at(-1).cat, 'sources');
});

test('plan: fewer new words a day can be chosen, never more than four', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  api.setNewPerDay(2);
  assert.equal(api.buildSession().newIds.length, 2);
  api.openSettings();
  assert.ok(app.innerHTML.includes('<output>2</output>'));
  api.setNewPerDay(9);
  assert.equal(api.getState().settings.newPerDay, 4);
  api.setNewPerDay(-2);
  assert.equal(api.getState().settings.newPerDay, 0);
  assert.equal(api.buildSession().newIds.length, 0);
  // nothing to review and nothing new: no session starts
  assert.equal(api.startSession(), false);
  assert.equal(api.getSession(), null);
  api.goHome();
  assert.ok(app.innerHTML.includes('disabled'), 'the start button is disabled');
  assert.ok(app.innerHTML.includes('נבחרו אפס מילים חדשות ביום'));
  // two a day: the lesson of four takes two days
  api.setNewPerDay(2);
  api.startSession(); playSession(api);
  same(english(api, api.seenIds()), ['Manufacturer', 'Model']);
  assert.equal(api.buildSession().newIds.length, 0, 'the day\'s two are done');
  rt.advance(api.DAY);
  same(english(api, api.buildSession().newIds), ['Datasheet', 'Input power']);
  assert.equal(api.buildSession().lesson, 0, 'still lesson one');
});

test('plan: one fixed order, the important words first, and nothing to choose on the home screen', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  assert.ok(!app.innerHTML.includes('<select'), 'no topic to pick');
  assert.ok(!app.innerHTML.includes('class="stepper"'), 'no count to fiddle with on the home screen');
  assert.ok(app.innerHTML.includes('המילים החדשות מתוך: קריאת מפרטים ולוחיות נתונים'));
  // whatever was learned, the next words are the next unlearned ones of the current lesson
  const yesterday = rt.now() - api.DAY;
  for (const id of api.RECOMMENDED_ORDER.slice(0, 41)) api.introduce(id, yesterday);
  assert.equal(api.currentLessonIndex(), 10);
  same(api.todaysNewIds(), api.RECOMMENDED_ORDER.slice(41, 44), 'the rest of lesson eleven, and no more');
  api.introduce(api.RECOMMENDED_ORDER[43], yesterday);
  same(api.todaysNewIds(), api.RECOMMENDED_ORDER.slice(41, 43));
  assert.equal(api.term(api.RECOMMENDED_ORDER[41]).cat, 'power');
  api.renderHome();
  assert.ok(app.innerHTML.includes('המילים החדשות מתוך: יסודות חשמל, הספקים ויחידות'));
  assert.ok(app.innerHTML.includes('שיעור 11 מתוך 44'));
  // the topic screen reports progress and says the rest will come in turn
  api.openTopic('power');
  assert.ok(app.innerHTML.includes('יגיעו בתורם'));
  api.openTopic('spec');
  assert.ok(app.innerHTML.includes('כל המונחים בנושא זה כבר הוצגו'));
});

/* ===================== questions ===================== */

test('questions: four options, exactly one right, and no two that mean the same', () => {
  const { api } = runtime();
  for (const t of api.TERMS) api.introduce(t.id);
  for (let i = 0; i < 400; i++) {
    const t = api.TERMS[i % api.TERMS.length];
    const kinds = api.kindsFor(t.id).filter(api.isChoice);
    const q = api.makeQuestion(t.id, kinds[i % kinds.length]);
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.equal(q.options[q.correct], t.id);
    assert.equal(q.options.filter(id => id === t.id).length, 1);
    const terms = q.options.map(api.term);
    assert.equal(new Set(terms.map(x => x.he)).size, 4, 'Hebrew answers differ');
    assert.equal(new Set(terms.map(x => x.en.toLowerCase())).size, 4, 'English answers differ');
    const spelled = terms.flatMap(x => [x.en, ...(x.aliases || [])].map(s => s.toLowerCase()));
    assert.equal(new Set(spelled).size, spelled.length, 'no option is an alias of another');
    for (const [a, b] of api.NEAR_SYNONYMS) assert.ok(!(q.options.includes(a) && q.options.includes(b)), 'near-synonyms are not offered together');
  }
});

test('questions: the confusable terms are the first distractors', () => {
  const { api } = runtime();
  const q = api.makeQuestion('ee-en-input-power', 'meaning');
  for (const id of ['ee-en-output-power', 'ee-en-cooling-capacity', 'ee-en-motor-output-power']) assert.ok(q.options.includes(id));
  const q2 = api.makeQuestion('ee-en-power-factor', 'distinguish');
  assert.ok(q2.options.includes('ee-en-efficiency'));
});

test('questions: the sentence shape blanks the term itself and is skipped where the sentence paraphrases it', () => {
  const { api } = runtime();
  // "only the words" is the default: no term is asked about its sentence
  assert.ok(api.TERMS.every(t => !api.kindsFor(t.id).includes('sentence')));
  api.setSentences(true);
  let withBlank = 0;
  for (const t of api.TERMS) {
    const b = api.blankSentence(t);
    if (!b) continue;
    withBlank++;
    assert.equal(b.before + b.hidden + b.after, t.ex);
    const hidden = b.hidden.toLowerCase().replace(/e?s$/, '');
    assert.ok(api.termVariants(t).some(v => hidden === v || hidden + 'e' === v || v.startsWith(hidden)), `${t.en}: blanked "${b.hidden}"`);
    assert.ok(api.kindsFor(t.id).includes('sentence'));
  }
  assert.equal(withBlank, 170);
  for (const en of ['Apparent power', 'Neutral conductor', 'Storage water heater']) {
    const t = api.TERMS.find(x => x.en === en);
    assert.equal(api.blankSentence(t), null);
    assert.ok(!api.kindsFor(t.id).includes('sentence'));
  }
  const noConf = api.TERMS.find(t => !(t.conf || []).length);
  assert.ok(!api.kindsFor(noConf.id).includes('distinguish'));
  same(api.kindsFor('ee-en-input-power'), ['meaning', 'reverse', 'sentence', 'spec', 'distinguish', 'build', 'type']);
  same(api.CHOICE_KINDS, ['meaning', 'reverse', 'sentence', 'spec', 'distinguish', 'listen']);
});

test('questions: an explanation that names its own term is never the cue for that term', () => {
  const { api } = runtime();
  const current = api.term('ee-en-current');
  assert.ok(current.conf.length > 0 && current.exp.includes('current'));
  assert.ok(api.explanationNamesTerm(current));
  assert.ok(!api.kindsFor('ee-en-current').includes('distinguish'));
  assert.ok(!api.kindsFor('ee-en-energy-consumption').includes('distinguish'));
  // every term that is asked by its explanation keeps its own name out of it
  let offered = 0;
  for (const t of api.TERMS) {
    if (!api.kindsFor(t.id).includes('distinguish')) continue;
    offered++;
    assert.ok(!t.exp.toLowerCase().includes(t.en.toLowerCase()), `${t.en}: ${t.exp}`);
  }
  assert.equal(offered, 36);
  assert.ok(!api.explanationNamesTerm(api.term('ee-en-power-factor')));
});

test('questions: reviews rotate through the shapes a term supports', () => {
  const { api } = runtime();
  api.introduce('ee-en-input-power');
  const r = api.rec('ee-en-input-power');
  const seen = new Set();
  for (let i = 0; i < 5; i++) { r.right = i; seen.add(api.reviewKind('ee-en-input-power')); }
  assert.equal(seen.size, 4, 'four shapes while sentences are off');
  api.setSentences(true);
  seen.clear();
  for (let i = 0; i < 5; i++) { r.right = i; seen.add(api.reviewKind('ee-en-input-power')); }
  assert.equal(seen.size, 5);
  assert.equal(api.nextKind('ee-en-input-power', 'distinguish'), 'meaning');
  assert.equal(api.nextKind('ee-en-input-power', 'meaning'), 'reverse');
  assert.notEqual(api.reviewKind('ee-en-input-power', 0), api.reviewKind('ee-en-input-power', 1), 'neighbours in a review are shifted apart');
});

test('questions: a review asks for the word itself only once it has held for a few days', () => {
  const { api } = runtime();
  const id = 'ee-en-voltage';
  api.introduce(id);
  const r = api.rec(id);
  const shapes = box => { r.box = box; return api.reviewKinds(id); };
  same(shapes(0), ['meaning', 'reverse', 'spec']);
  same(shapes(1), ['meaning', 'reverse', 'spec'], 'the day after the lesson: still a pick out of four');
  same(shapes(2), ['meaning', 'reverse', 'spec', 'build'], 'after one spaced success it may have to be put together');
  same(shapes(3), ['meaning', 'reverse', 'spec', 'build'], 'a word that never came out right is not asked to be written cold');
  same(shapes(5), ['meaning', 'reverse', 'spec', 'build']);
  // building or writing it right once is what opens the way to writing it in a review
  r.box = 2;
  const built = api.makeQuestion(id, 'build');
  api.setSession({ ...api.buildSession(), steps: [built, { type: 'done' }], i: 0, answered: null });
  api.renderStep();
  answerStep(api, built);
  assert.equal(api.rec(id).made, 1);
  r.due = 0;
  same(shapes(2), ['meaning', 'reverse', 'spec', 'build']);
  same(shapes(3), ['meaning', 'reverse', 'spec', 'build', 'type'], 'after two spaced successes, written');
  same(shapes(5), ['meaning', 'reverse', 'spec', 'build', 'type']);
  // whatever the count of answers, a young word is never asked to be built or written in a review
  r.box = 1;
  for (let n = 0; n < 12; n++) { r.right = n; assert.ok(api.isChoice(api.reviewKind(id, n))); }
  r.box = 3;
  const seen = new Set();
  for (let n = 0; n < 12; n++) { r.right = n; seen.add(api.reviewKind(id)); }
  assert.ok(seen.has('build') && seen.has('type'));
});

test('questions: Hebrew reads right to left, English left to right, and the mock spec invents no numbers', () => {
  const { api, app } = runtime();
  assert.ok(html.includes('<html lang="he" dir="rtl">'));
  api.setSentences(true);
  api.startSession({ newCount: 1 });
  api.next();
  const quick = api.currentStep();
  assert.equal(quick.kind, 'meaning');
  assert.ok(app.innerHTML.includes('class="cue-en en" dir="ltr" lang="en"'));
  assert.equal(count(app.innerHTML, 'onclick="answer('), 4);
  assert.ok(!/class="opt[^"]*"[^>]*dir="ltr"/.test(app.innerHTML), 'Hebrew answers carry no ltr direction');
  for (const kind of ['reverse', 'sentence', 'distinguish']) {
    api.setSession({ ...api.getSession(), steps: [api.makeQuestion('ee-en-input-power', kind), { type: 'done' }], i: 0, answered: null });
    api.renderStep();
    assert.equal(count(app.innerHTML, 'class="opt en'), 4, `${kind}: English answers`);
    assert.equal(count(app.innerHTML, 'dir="ltr" lang="en"  onclick="answer('), 4, `${kind}: English answers read left to right`);
  }
  assert.ok(app.innerHTML.includes('class="blank"') === false, 'the distinguish shape shows the explanation, not a blank');
  api.setSession({ ...api.getSession(), steps: [api.makeQuestion('ee-en-input-power', 'sentence'), { type: 'done' }], i: 0, answered: null });
  api.renderStep();
  assert.ok(app.innerHTML.includes('class="blank"'));
  assert.ok(app.innerHTML.includes('מצא את הספק הכניסה החשמלי.'), 'the Hebrew meaning of the sentence is shown');
  assert.ok(!app.innerHTML.includes('Find the electrical input power.'), 'the whole sentence is not given away');
  api.setSession({ ...api.getSession(), steps: [api.makeQuestion('ee-en-input-power', 'spec'), { type: 'done' }], i: 0, answered: null });
  api.renderStep();
  assert.ok(app.innerHTML.includes('תבנית מפרט לתרגול שפה בלבד'));
  const values = [...app.innerHTML.matchAll(/<span class="val">([^<]*)<\/span>/g)].map(m => m[1]);
  assert.equal(values.length, 4);
  assert.ok(values.every(v => !/\d/.test(v)), `no invented numbers: ${values.join(' | ')}`);
  assert.ok(values.includes('… kW') || values.includes('… W'));
  assert.equal(api.specValue(api.term('ee-en-manufacturer')), '—');
  assert.equal(api.unitToken(api.term('ee-en-apparent-power')), 'kVA');
  assert.equal(api.unitToken(api.term('ee-en-connected-load')), 'W');
  assert.equal(api.unitToken(api.term('ee-en-efficiency')), '');
});

/* ===================== building, writing, listening, pairing ===================== */

/* a session made of exactly these steps, with the first one on screen */
function showSteps(api, steps) {
  api.setSession({ ...api.buildSession(), steps: [...steps, { type: 'done' }], i: 0, answered: null });
  api.renderStep();
}

test('build: a single word is put together from its letters, a longer term from its words', () => {
  const { api, app } = runtime();
  // letters: every letter of the word and two that do not belong
  const voltage = api.makeQuestion('ee-en-voltage', 'build');
  assert.equal(voltage.build.mode, 'letters');
  same(voltage.build.answer, [...'voltage']);
  assert.equal(voltage.build.tiles.length, 9);
  const strays = [...voltage.build.tiles];
  for (const c of 'voltage') strays.splice(strays.indexOf(c), 1);
  assert.equal(strays.length, 2);
  assert.ok(strays.every(c => !'voltage'.includes(c)), 'the extra letters are not in the word');
  assert.equal(voltage.options, undefined, 'nothing to pick from');
  assert.equal(api.makeQuestion('ee-en-ohm', 'build').build.tiles.length, 6, 'a short word gets three extra letters');
  // words: lower case so that no capital marks the first tile, and the hyphen kept in its place
  const rated = api.makeQuestion('ee-en-rated-input-power', 'build');
  assert.equal(rated.build.mode, 'words');
  same(rated.build.answer, ['rated', 'input', 'power']);
  assert.equal(rated.build.tiles.length, 5);
  assert.equal(new Set(rated.build.tiles.map(w => w.toLowerCase())).size, 5, 'no word twice');
  assert.equal(api.builtText(rated.build, tilesInOrder(rated)), 'rated input power');
  const single = api.makeQuestion('ee-en-single-phase', 'build');
  same(single.build.answer, ['single', 'phase']);
  same(single.build.seps, ['-']);
  assert.equal(api.builtText(single.build, tilesInOrder(single)), 'single-phase');
  same(api.makeQuestion('ee-en-ev-charging-station', 'build').build.answer, ['EV', 'charging', 'station'], 'an abbreviation keeps its capitals');
  // the confusable terms lend their words first, so the telling apart happens here too
  assert.ok(api.makeQuestion('ee-en-input-power', 'build').build.tiles.includes('output'));
  for (let i = 0; i < 200; i++) {
    assert.notEqual(api.makeQuestion('ee-en-ohm', 'build').build.tiles.slice(0, 3).join(''), 'ohm', 'never laid out already in order');
  }
  // every term can be built, and its own tiles spell it
  for (const t of api.TERMS) {
    const q = api.makeQuestion(t.id, 'build');
    assert.ok(api.sameTerm(t, api.builtText(q.build, tilesInOrder(q))), t.en);
    assert.ok(q.build.tiles.length > q.build.answer.length, `${t.en} has tiles to spare`);
  }

  // on screen: the Hebrew, the empty places and the tiles; the term itself is nowhere
  showSteps(api, [voltage]);
  assert.ok(app.innerHTML.includes('data-kind="build"'));
  assert.ok(app.innerHTML.includes('הרכב את המילה באנגלית'));
  assert.ok(app.innerHTML.includes('<div class="cue-he">מתח</div>'));
  assert.ok(!/voltage/i.test(app.innerHTML), 'the answer is not on the page');
  assert.equal(count(app.innerHTML, 'class="tile"'), 9);
  assert.equal(count(app.innerHTML, '<span class="slot"'), 7);
  assert.ok(app.innerHTML.includes('onclick="buildCheck()" disabled'), 'nothing to check yet');
  const order = tilesInOrder(voltage);
  api.buildPlace(order[0]);
  assert.equal(count(app.innerHTML, '<button type="button" class="slot"'), 1);
  assert.equal(count(app.innerHTML, 'class="tile" disabled'), 1);
  api.buildPlace(order[0]);
  assert.equal(api.getSession().built.length, 1, 'a placed tile cannot be taken twice');
  api.buildPlace(order[2]);
  api.buildRemove(0);                      // a tap on a placed tile sends it back
  same(api.getSession().built, [order[2]]);
  api.buildRemove();                       // the backspace takes the last one
  same(api.getSession().built, []);
  api.buildCheck();
  assert.equal(api.getSession().answered, null, 'an unfinished word is not judged');
  for (const i of order) api.buildPlace(i);
  assert.ok(app.innerHTML.includes('onclick="buildCheck()" >'), 'the full word can be checked');
  api.buildPlace(voltage.build.tiles.findIndex((x, k) => !order.includes(k)));
  assert.equal(api.getSession().built.length, 7, 'no room for an eighth tile');
  api.buildCheck();
  assert.equal(api.getSession().answered.correct, true);
  assert.ok(app.innerHTML.includes('נכון') && app.innerHTML.includes('class="built right en"') && app.innerHTML.includes('>Voltage<'));
  assert.ok(!app.innerHTML.includes('class="tile"'), 'the tiles are put away');
  assert.equal(api.rec('ee-en-voltage').right, 1);

  // a wrong word: shown as it was built, the right one beside it, and the same task comes back
  showSteps(api, [single, api.makeQuestion('ee-en-model', 'meaning'), api.makeQuestion('ee-en-datasheet', 'meaning')]);
  assert.ok(app.innerHTML.includes('הרכב את המונח באנגלית'));
  assert.ok(app.innerHTML.includes('<span class="sep" aria-hidden="true">-</span>'), 'the hyphen is already in place');
  answerStep(api, single, false);
  assert.equal(api.getSession().answered.correct, false);
  assert.ok(app.innerHTML.includes('לא מדויק') && app.innerHTML.includes('הרכבת:') && app.innerHTML.includes('class="built wrong en"'));
  assert.ok(app.innerHTML.includes('התשובה:') && app.innerHTML.includes('>Single-phase<'));
  assert.ok(app.innerHTML.includes('המונח יחזור לתרגול נוסף'));
  assert.ok(!app.innerHTML.includes('conceptAndNext'), 'a slip of spelling is not a concept to clear up');
  const back = api.getSession().steps[3];
  assert.equal(back.id, single.id);
  assert.equal(back.kind, 'build', 'a word that would not come out is asked for in the same way again');
  assert.ok(back.requeued);
  assert.equal(api.rec(single.id).wrong, 1);

  // "I do not remember": the answer is shown and counted as a miss
  showSteps(api, [api.makeQuestion('ee-en-model', 'build')]);
  assert.ok(app.innerHTML.includes('onclick="giveUp()"'));
  api.answer(0);
  assert.equal(api.getSession().answered, null, 'a pick out of four is no answer here');
  api.giveUp();
  assert.equal(api.getSession().answered.correct, false);
  assert.ok(app.innerHTML.includes('זו התשובה') && app.innerHTML.includes('>Model<') && !app.innerHTML.includes('הרכבת:'));
  assert.equal(api.rec('ee-en-model').wrong, 1);
});

test('type: a written answer is judged on the word, not on capitals, hyphens or one slipped letter', () => {
  const { api, app } = runtime();
  const verdict = (id, text) => api.judgeTyped(api.term(id), text).verdict;
  assert.equal(verdict('ee-en-manufacturer', 'Manufacturer'), 'exact');
  assert.equal(verdict('ee-en-manufacturer', '  MANUFACTURER '), 'exact');
  assert.equal(verdict('ee-en-single-phase', 'single phase'), 'exact');
  assert.equal(verdict('ee-en-single-phase', 'Singlephase'), 'exact');
  assert.equal(verdict('ee-en-datasheet', 'data sheet'), 'exact');
  assert.equal(verdict('ee-en-datasheet', 'technical data sheet'), 'alias');
  assert.equal(verdict('ee-en-earthing', 'Grounding'), 'alias');
  assert.equal(verdict('ee-en-ampere', 'amps'), 'alias');
  // an abbreviation is not the term: it is handed back, like an empty field or Hebrew letters
  assert.equal(verdict('ee-en-power-factor', 'pf'), 'abbrev');
  assert.equal(verdict('ee-en-miniature-circuit-breaker', 'MCB'), 'abbrev');
  assert.equal(verdict('ee-en-efficiency', 'η'), 'abbrev');
  assert.equal(verdict('ee-en-manufacturer', '   '), 'empty');
  assert.equal(verdict('ee-en-manufacturer', 'יצרן'), 'hebrew');
  // one slipped letter in a long word, two in a very long one, a plural: a slip, not a word forgotten
  assert.equal(verdict('ee-en-voltage', 'voltege'), 'typo');
  assert.equal(verdict('ee-en-voltage', 'votlage'), 'typo', 'two neighbours swapped are one slip');
  assert.equal(verdict('ee-en-manufacturer', 'manufacturor'), 'typo');
  assert.equal(verdict('ee-en-manufacturer', 'manifacturor'), 'typo');
  assert.equal(verdict('ee-en-watt', 'watts'), 'typo');
  assert.equal(verdict('ee-en-voltage', 'voltige s'), 'wrong', 'two slips are too many for seven letters');
  assert.equal(verdict('ee-en-watt', 'wott'), 'wrong', 'a short word has no letters to spare');
  assert.equal(verdict('ee-en-manufacturer', 'factory'), 'wrong');
  // another term of the vocabulary is never a slip of this one
  assert.equal(verdict('ee-en-maximum', 'minimum'), 'other');
  assert.equal(verdict('ee-en-voltage', 'volt'), 'other');
  assert.equal(verdict('ee-en-single-phase', 'three phase'), 'other');
  assert.equal(api.judgeTyped(api.term('ee-en-maximum'), 'Minimum').other, 'ee-en-minimum');
  assert.equal(api.editDistance('kitten', 'sitting'), 3);
  assert.equal(api.editDistance('ab', 'ba'), 1);
  assert.equal(api.editDistance('', 'abc'), 3);
  assert.equal(api.editDistance('abc', 'abc'), 0);
  for (const t of api.TERMS) assert.equal(verdict(t.id, t.en), 'exact', t.en);

  // on screen: the Hebrew and a field that the keyboard may not complete; the term itself is nowhere
  const q = api.makeQuestion('ee-en-manufacturer', 'type');
  assert.equal(q.options, undefined);
  showSteps(api, [q, api.makeQuestion('ee-en-model', 'meaning'), api.makeQuestion('ee-en-datasheet', 'meaning')]);
  assert.ok(app.innerHTML.includes('data-kind="type"') && app.innerHTML.includes('כתוב את המונח באנגלית'));
  assert.ok(app.innerHTML.includes('<div class="cue-he">יצרן</div>'));
  for (const attr of ['id="typeInput"', 'dir="ltr"', 'autocomplete="off"', 'autocorrect="off"', 'autocapitalize="none"', 'spellcheck="false"']) assert.ok(app.innerHTML.includes(attr), attr);
  assert.ok(!/manufacturer/i.test(app.innerHTML), 'the answer is not on the page');
  // nothing, or Hebrew letters: handed back with a note, not marked wrong
  assert.equal(api.typeAnswer(''), 'empty');
  assert.equal(api.typeAnswer('יצרן'), 'hebrew');
  assert.ok(api.getSession().note.includes('המקלדת על עברית'));
  assert.equal(api.getSession().answered, null);
  assert.equal(api.rec('ee-en-manufacturer'), null);
  api.typeHint();
  assert.ok(api.getSession().note.includes('12 אותיות') && api.getSession().note.includes('M'));
  // a slip is accepted, and the right spelling is put beside it
  assert.equal(api.typeAnswer('manufacturor'), 'typo');
  assert.equal(api.getSession().answered.correct, true);
  assert.ok(app.innerHTML.includes('כמעט מדויק') && app.innerHTML.includes('שים לב לכתיב'));
  assert.ok(app.innerHTML.includes('>manufacturor<') && app.innerHTML.includes('>Manufacturer<'));
  assert.ok(!app.innerHTML.includes('id="typeInput"'), 'the field is put away');
  assert.equal(api.rec('ee-en-manufacturer').right, 1);
  assert.equal(api.typeAnswer('Manufacturer'), '', 'a second answer is ignored');
  assert.equal(api.rec('ee-en-manufacturer').right, 1);

  // another full way of writing the term is right, and the form taught here is named
  showSteps(api, [api.makeQuestion('ee-en-earthing', 'type')]);
  assert.equal(api.typeAnswer('grounding'), 'alias');
  assert.ok(api.getSession().answered.correct);
  assert.ok(app.innerHTML.includes('>Grounding<') && app.innerHTML.includes('המונח שנלמד כאן') && app.innerHTML.includes('>Earthing<'));
  // the abbreviation is handed back: the full term is what is being learned
  showSteps(api, [api.makeQuestion('ee-en-power-factor', 'type')]);
  assert.equal(api.typeAnswer('PF'), 'abbrev');
  assert.equal(api.getSession().answered, null);
  assert.ok(api.getSession().note.includes('הקיצור'));
  assert.equal(api.typeAnswer('power factor'), 'exact');

  // another term of the vocabulary: wrong, named with its meaning, and the writing comes back
  const max = api.makeQuestion('ee-en-maximum', 'type');
  showSteps(api, [max, api.makeQuestion('ee-en-model', 'meaning'), api.makeQuestion('ee-en-datasheet', 'meaning')]);
  assert.equal(api.typeAnswer('minimum'), 'other');
  assert.equal(api.getSession().answered.correct, false);
  assert.ok(app.innerHTML.includes('כתבת:') && app.innerHTML.includes('>Minimum<') && app.innerHTML.includes('מזערי') && app.innerHTML.includes('>Maximum<'));
  assert.ok(!app.innerHTML.includes('conceptAndNext'));
  const back = api.getSession().steps[3];
  assert.equal(back.id, 'ee-en-maximum');
  assert.equal(back.kind, 'type');
  assert.ok(back.requeued);
  // the abbreviation of another term is that other term, and the feedback says which
  showSteps(api, [api.makeQuestion('ee-en-earthing', 'type')]);
  assert.equal(api.typeAnswer('pe'), 'other');
  assert.ok(app.innerHTML.includes('>pe</span>, כלומר ') && app.innerHTML.includes('>Protective conductor<'));
  showSteps(api, [api.makeQuestion('ee-en-model', 'type')]);
  api.giveUp();
  assert.ok(app.innerHTML.includes('זו התשובה') && app.innerHTML.includes('>Model<') && !app.innerHTML.includes('כתבת:'));

  // writing can be switched off: each word is put together a second time instead, and the lesson is as long
  const off = runtime();
  off.api.setTyping(false);
  assert.ok(!off.api.kindsFor('ee-en-model').includes('type'));
  const s = off.api.buildSession();
  assert.ok(s.steps.every(st => st.kind !== 'type'));
  for (const id of s.newIds) assert.equal(s.steps.filter(st => st.type === 'q' && st.id === id && st.kind === 'build').length, 2);
  assert.equal(s.steps.filter(st => st.type === 'q').length, 28);
  off.api.startSession();
  playSession(off.api);
  assert.equal(JSON.parse(off.seed.get(off.api.STORE_KEY)).settings.typing, false);
  off.api.goHome();
  off.api.openSettings();
  assert.ok(off.app.innerHTML.includes('כתיבה במקלדת') && off.app.innerHTML.includes('setTyping(true)'));
});

test('listen: with a voice the term is heard, and shown only once the answer is in', () => {
  const fake = fakeSpeech();
  const { api, app } = runtime(new Map(), fake);
  assert.ok(api.listenOn());
  assert.ok(api.kindsFor('ee-en-manufacturer').includes('listen'));
  // the round by ear now plays the word: one listening question about every new word, before it is built
  const s = api.buildSession();
  for (const id of s.newIds) {
    same(s.steps.filter(st => st.type === 'q' && st.id === id).map(q => q.kind).slice(0, 4), ['meaning', 'reverse', 'listen', 'build']);
  }
  const q = api.makeQuestion('ee-en-manufacturer', 'listen');
  assert.equal(q.options.length, 4);
  showSteps(api, [q, api.makeQuestion('ee-en-model', 'listen'), api.makeQuestion('ee-en-datasheet', 'listen')]);
  assert.equal(fake.calls.at(-1).text, 'Manufacturer', 'played as the question opens');
  assert.ok(app.innerHTML.includes('data-kind="listen"') && app.innerHTML.includes('האזן ובחר את הפירוש'));
  assert.ok(!app.innerHTML.includes('>Manufacturer<'), 'the term is not on the page');
  assert.equal(count(app.innerHTML, 'onclick="answer('), 4);
  assert.ok(!app.innerHTML.includes('class="opt en'), 'the answers are in Hebrew');
  assert.ok(app.innerHTML.includes(`onclick="speakTerm('ee-en-manufacturer')"`), 'it can be played again');
  api.answer(q.correct);
  assert.ok(app.innerHTML.includes('המונח שנשמע') && app.innerHTML.includes('<span>Manufacturer</span>'));
  // "no sound right now": this question and the ones still to come show the word instead
  api.next();
  assert.equal(api.currentStep().kind, 'listen');
  assert.ok(app.innerHTML.includes('onclick="skipListening()"'));
  api.skipListening();
  assert.equal(api.currentStep().kind, 'meaning');
  assert.ok(app.innerHTML.includes('<span>Model</span>'));
  assert.equal(api.getSession().steps[0].kind, 'listen', 'what was already heard stays as it was');
  assert.ok(api.getSession().steps.slice(1).every(st => st.kind !== 'listen'));
  assert.ok(!api.kindsFor('ee-en-model').includes('listen'), 'and a missed word is not brought back by ear');
  api.goHome();
  assert.ok(api.kindsFor('ee-en-model').includes('listen'), 'the next session listens again');
  // a word just put together or written is heard as its spelling is shown
  const built = api.makeQuestion('ee-en-voltage', 'build');
  showSteps(api, [built]);
  let said = fake.calls.length;
  answerStep(api, built);
  assert.equal(fake.calls.length, said + 1);
  assert.equal(fake.calls.at(-1).text, 'Voltage');
  // with auto-reading off nothing is said unasked: the word waits for a tap
  api.setAutoRead(false);
  said = fake.calls.length;
  showSteps(api, [api.makeQuestion('ee-en-current', 'listen')]);
  assert.equal(fake.calls.length, said);
  assert.ok(app.innerHTML.includes(`onclick="speakTerm('ee-en-current')"`));
  const quiet = api.makeQuestion('ee-en-frequency', 'build');
  showSteps(api, [quiet]);
  answerStep(api, quiet);
  assert.equal(fake.calls.length, said);
  api.goHome();
  // switched off in settings: no listening question anywhere, and the round by ear shows the word
  api.setListen(false);
  assert.ok(!api.kindsFor('ee-en-model').includes('listen'));
  assert.equal(api.pickKind('ee-en-model', ['listen', 'meaning']), 'meaning');
  api.openSettings();
  assert.ok(app.innerHTML.includes('שאלות האזנה') && app.innerHTML.includes('setListen(true)'));
  // and without a voice the setting is not even offered
  const silent = runtime();
  assert.equal(silent.api.listenOn(), false);
  silent.api.openSettings();
  assert.ok(!silent.app.innerHTML.includes('שאלות האזנה'));
});

test('match: the words of the lesson are paired on one board, and a wrong pair brings both words back', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  api.startSession();
  assert.ok(app.innerHTML.includes('היא תחזור בשיעור הזה עוד 8 פעמים'), 'the first card says what is ahead');
  while (api.currentStep().type !== 'match') {
    const st = api.currentStep();
    if (st.type === 'q') answerStep(api, st);
    api.next();
  }
  const board = api.currentStep();
  const [a, b, c, d] = board.ids;
  assert.ok(board.ids.every(api.isSeen), 'every word on the board had its card');
  assert.ok(app.innerHTML.includes('data-view="match"') && app.innerHTML.includes('התאם כל מונח לפירוש שלו'));
  assert.equal(count(app.innerHTML, 'class="pair en"'), 4);
  assert.equal(count(app.innerHTML, 'class="pair he"'), 4);
  assert.ok(!board.left.every((id, i) => id === board.right[i]), 'the two columns are not lined up');
  const before = plain(api.getState().terms);
  // a tap picks, a second tap on the same tile lets go, a tap further down the column moves the pick
  api.matchPick('en', a);
  assert.equal(count(app.innerHTML, 'class="pair en sel"'), 1);
  api.matchPick('en', a);
  assert.equal(count(app.innerHTML, ' sel"'), 0);
  api.matchPick('en', b);
  api.matchPick('en', a);
  assert.equal(count(app.innerHTML, ' sel"'), 1);
  // its Hebrew: the pair is done and counted, and the schedule stays where it was
  api.matchPick('he', a);
  assert.equal(count(app.innerHTML, 'class="pair en right"'), 1);
  assert.equal(count(app.innerHTML, 'class="pair he right"'), 1);
  assert.equal(api.rec(a).right, before[a].right + 1);
  assert.equal(api.rec(a).box, before[a].box);
  assert.equal(api.rec(a).due, before[a].due);
  api.matchPick('en', a);
  assert.equal(api.getSession().match.pick, null, 'a finished pair is not picked again');
  // a wrong pair, Hebrew tapped first: both shake, and both are remembered as missed
  api.matchPick('he', c);
  api.matchPick('en', b);
  assert.equal(count(app.innerHTML, ' wrong"'), 2);
  same(api.getSession().match.missed, [b, c]);
  assert.equal(api.rec(b).wrong, before[b].wrong, 'nothing is recorded until the pair is found');
  for (const id of [b, c, d]) { api.matchPick('en', id); api.matchPick('he', id); }
  assert.ok(api.getSession().match.done);
  assert.ok(app.innerHTML.includes('כל הזוגות הותאמו') && app.innerHTML.includes('התבלבלו בדרך'));
  assert.ok(app.innerHTML.includes(`>${api.term(b).en}</span> — ${api.esc(api.term(b).he)}`));
  assert.equal(api.rec(b).wrong, before[b].wrong + 1);
  assert.equal(api.rec(c).wrong, before[c].wrong + 1);
  assert.equal(api.rec(d).right, before[d].right + 1);
  // both come back a little later, each on its own, asked the other way round
  const back = api.getSession().steps.filter(st => st.requeued);
  same(back.map(st => st.id).sort(), [b, c].sort());
  assert.ok(back.every(st => st.kind === 'reverse' && !st.review));
  assert.ok(app.innerHTML.includes('הם יחזרו לתרגול נוסף'));
  assert.equal(count(app.innerHTML, 'onclick="next()"'), 1);
  playSession(api);
  assert.ok(app.innerHTML.includes('חזרו לתרגול אחרי טעות: 2'));
  assert.equal(count(app.innerHTML, 'class="word-done shaky"'), 2);

  // the next day, in a repeat of the lesson, the words are due: a pair found on the board is not remembering them
  rt.advance(api.DAY + 60_000);
  assert.ok(api.startLessonRepeat(0));
  while (api.currentStep().type !== 'match') api.next();
  const again = api.currentStep();
  const due = plain(api.getState().terms);
  assert.ok(again.ids.every(id => due[id].due <= rt.now()));
  pairUp(api, again);
  assert.ok(app.innerHTML.includes('כל הזוגות נכונים') && !app.innerHTML.includes('התבלבלו בדרך'));
  for (const id of again.ids) {
    assert.equal(api.rec(id).box, due[id].box, 'the board does not move the schedule');
    assert.equal(api.rec(id).due, due[id].due);
  }
  api.next();
  const first = api.currentStep();
  answerStep(api, first);
  assert.equal(api.rec(first.id).box, due[first.id].box + 1, 'a question answered does');
});

test('match: a lesson of fewer words borrows the latest learned ones for its board, and too few make no board', () => {
  const rt = memoryRuntime();
  const { api } = rt;
  api.setNewPerDay(2);
  assert.equal(api.buildSession().steps.filter(st => st.type === 'match').length, 0, 'two words and nothing learned: no board');
  api.startSession();
  playSession(api);
  rt.advance(api.DAY + 60_000);
  const s = api.buildSession();                // two new words beside the two of yesterday
  const board = s.steps.find(st => st.type === 'match');
  same(board.ids.slice(0, 2), s.newIds);
  same([...board.ids.slice(2)].sort(), [...api.lessonIds(0).slice(0, 2)].sort());
  api.startSession();
  playSession(api, { answerWith: st => (st.type === 'match' ? 'wrong' : 'right') });
  const stats = api.getSession().stats;
  assert.equal(stats.reviewAsked, 4, 'two reviews to open the lesson, and the two borrowed words on the board');
  assert.equal(stats.reviewRight, 4);
  assert.equal(stats.newAsked, 18, 'seven questions and the board for each new word, and one more after the slip');
  assert.equal(stats.newRight, 16);
  // boards hold four pairs; a leftover of one or two joins the board before it
  const ids = api.TERMS.slice(0, 12).map(t => t.id);
  for (const id of ids) api.introduce(id);
  const sizes = n => api.matchBoards(ids.slice(0, n), true).map(b => b.ids.length);
  same(sizes(2), [4]);
  same(sizes(4), [4]);
  same(sizes(5), [5]);
  same(sizes(6), [6]);
  same(sizes(7), [4, 3]);
  same(sizes(9), [4, 5]);
  same(sizes(10), [4, 6]);
  same(sizes(12), [4, 4, 4]);
  assert.equal(api.MATCH_MIN, 3);
});

test('extra: one more round over the words of the lesson, from its summary or from the home screen', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  assert.equal(api.startExtra(), false, 'nothing to go over before anything was learned');
  assert.equal(api.startExtraToday(), false);
  api.startSession();
  playSession(api);
  // the summary shows every word with its score, and offers the round
  assert.ok(app.innerHTML.includes('4 מונחים חדשים'));
  assert.equal(count(app.innerHTML, 'class="word-done"'), 4);
  assert.equal(count(app.innerHTML, '<span class="score" dir="ltr">8 / 8</span>'), 4);
  assert.ok(app.innerHTML.includes('onclick="startExtra()"') && app.innerHTML.includes('עוד סבב תרגול על המילים האלה'));
  assert.ok(!app.innerHTML.includes('הייתה טעות בדרך'), 'nothing slipped');
  assert.ok(app.innerHTML.includes('class="btn" onclick="goHome()"'), 'home is the main way on');
  const before = plain(api.getState().terms);
  assert.ok(api.startExtra());
  const s = api.getSession();
  assert.ok(s.extra && s.repeat);
  same([...s.group].sort(), [...api.lessonIds(0)].sort());
  assert.equal(s.steps.filter(st => st.type === 'card').length, 0, 'no cards');
  assert.equal(s.steps[0].type, 'match');
  const qs = s.steps.filter(st => st.type === 'q');
  same(qs.map(q => q.kind), [...Array(4).fill('build'), ...Array(4).fill('meaning'), ...Array(4).fill('type')]);
  assert.ok(qs.every(q => q.review));
  assert.ok(app.innerHTML.includes('סבב נוסף'));
  playSession(api);
  assert.ok(app.innerHTML.includes('סיימת סבב תרגול נוסף') && app.innerHTML.includes('המילים שתרגלת'));
  assert.ok(app.innerHTML.includes('onclick="startExtra()"'), 'and another one after it');
  for (const id of api.lessonIds(0)) {
    assert.equal(api.rec(id).box, before[id].box, 'the round does not push the schedule');
    assert.equal(api.rec(id).due, before[id].due);
    assert.equal(api.rec(id).right, before[id].right + 4);
  }
  assert.equal(api.getState().sessions.length, 2);
  assert.equal(api.getState().sessions.at(-1).repeat, true);
  same(api.getState().sessions.at(-1).learned, []);
  assert.equal(api.seenIds().length, 4, 'nothing new was shown');
  // from the home screen: the words of today
  api.goHome();
  assert.ok(app.innerHTML.includes('onclick="startExtraToday()"'));
  assert.ok(api.startExtraToday());
  same([...api.getSession().group].sort(), [...api.lessonIds(0)].sort());
  api.goHome();

  // a lesson with slips: the summary says how many words do not sit yet and puts the extra round first
  rt.advance(api.DAY + 60_000);
  api.startSession();
  playSession(api, { answerWith: st => (st.kind === 'type' && !st.review ? 'wrong' : 'right') });
  assert.ok(app.innerHTML.includes('סיימת את השיעור'));
  assert.ok(app.innerHTML.includes('ב־4 מילים הייתה טעות בדרך'));
  assert.equal(count(app.innerHTML, 'class="word-done shaky"'), 4);
  assert.ok(app.innerHTML.includes('class="btn" onclick="startExtra()"') && app.innerHTML.includes('class="btn secondary" onclick="goHome()"'));
  assert.ok(app.innerHTML.indexOf('startExtra()') < app.innerHTML.indexOf('goHome()'));
  same([...api.sessionWords()].sort(), [...api.lessonIds(1)].sort());

  // after a plain review the round is over the words that were missed; with none missed it is not offered
  api.goHome();
  api.startSession();
  assert.equal(api.getSession().newIds.length, 0);
  let n = 0;
  playSession(api, { answerWith: () => (++n === 1 ? 'wrong' : 'right') });
  assert.ok(app.innerHTML.includes('סיימת את החזרה'));
  const missed = Object.keys(api.getSession().requeues);
  assert.equal(missed.length, 1);
  assert.ok(app.innerHTML.includes('onclick="startExtra()"'));
  assert.ok(api.startExtra());
  same(api.getSession().group, missed);
  assert.equal(api.getSession().steps[0].ids.length, 4, 'one word is not a board: three learned ones stand beside it');
  playSession(api);
  api.goHome();
  api.startSession();
  playSession(api);
  assert.ok(!app.innerHTML.includes('startExtra()'), 'a clean review offers no extra round');
});

/* ===================== answering and the schedule ===================== */

test('answers: a right answer on a fresh term schedules it for tomorrow, and the same session cannot push it further', () => {
  const rt = memoryRuntime();
  const { api } = rt;
  api.startSession({ newCount: 1 });
  const card = api.currentStep();
  assert.equal(card.type, 'card');
  assert.equal(api.termState(card.id), 'due', 'a shown term waits for its first check');
  api.next();
  const q = api.currentStep();
  api.answer(q.correct);
  let r = api.rec(card.id);
  assert.equal(r.box, 1);
  assert.equal(r.due, rt.now() + api.DAY);
  assert.equal(api.termState(card.id), 'learning');
  api.next();
  const again = api.currentStep();
  assert.equal(again.id, card.id);
  api.answer(again.correct);
  r = api.rec(card.id);
  assert.equal(r.box, 1, 'practice inside the session is not evidence of remembering');
  assert.equal(r.due, rt.now() + api.DAY);
  assert.equal(r.right, 2);
  assert.equal(api.getState().totals.asked, 2);
});

test('answers: a mistake is explained in Hebrew, brings the term back in another shape, and keeps it for tomorrow', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  api.startSession({ newCount: 2 });
  api.next();
  const q = api.currentStep();
  const wrong = (q.correct + 1) % 4;
  const chosen = api.term(q.options[wrong]);
  const right = api.term(q.id);
  const before = api.getSession().steps.length;
  api.answer(wrong);
  const markup = app.innerHTML;
  assert.ok(markup.includes('לא מדויק'));
  assert.ok(markup.includes('בחרת:') && markup.includes(api.esc(chosen.he)) && markup.includes(api.esc(chosen.exp)));
  assert.ok(markup.includes('התשובה:') && markup.includes(api.esc(right.exp)));
  assert.ok(!markup.includes('דוגמה:'), 'no sentence to learn while sentences are off');
  api.setSentences(true);
  api.renderQuestion(q, false);
  const withSentence = app.innerHTML;
  assert.ok(withSentence.includes('דוגמה:') && withSentence.includes(api.esc(right.ex)) && withSentence.includes(api.esc(right.exHe)));
  api.setSentences(false);
  assert.ok(markup.includes('הבנתי את האנגלית, לא את המושג בחשמל'));
  assert.ok(markup.includes('המונח יחזור לתרגול נוסף'));
  assert.ok(markup.includes('class="opt wrong"') || markup.includes(' wrong"'));
  assert.equal(count(markup, 'disabled'), 4, 'answered options are locked');
  const s = api.getSession();
  assert.equal(s.steps.length, before + 1);
  const requeued = s.steps[s.i + 1 + api.REQUEUE_GAP];
  assert.equal(requeued.id, q.id);
  assert.ok(requeued.requeued);
  assert.notEqual(requeued.kind, q.kind);
  const r = api.rec(q.id);
  assert.equal(r.wrong, 1);
  assert.equal(r.box, 0);
  assert.equal(r.due, rt.now() + api.DAY);
  // the second answer on the same question is ignored
  api.answer(q.correct);
  assert.equal(api.rec(q.id).right, 0);
  // a requeue is capped, so a session cannot loop forever on one term
  playSession(api, { answerWith: () => 'wrong' });
  assert.ok(Object.values(api.getSession().requeues).every(n => n <= api.MAX_REQUEUES));
});

test('answers: "I understood the English, not the concept" is recorded apart from the language record', () => {
  const { api, app } = runtime();
  api.startSession({ newCount: 1 });
  api.next();
  const q = api.currentStep();
  api.answer((q.correct + 1) % 4);
  api.conceptAndNext();
  const r = api.rec(q.id);
  assert.equal(r.concept, 1);
  assert.equal(r.wrong, 1);
  assert.equal(r.right, 0);
  same(api.conceptIds(), [q.id]);
  api.goHome();
  assert.ok(app.innerHTML.includes('<span class="count pink">1</span>'));
  api.openConcepts();
  assert.ok(app.innerHTML.includes(api.esc(api.term(q.id).en)));
  assert.ok(app.innerHTML.includes('מושג לבירור'));
  api.openTerm(q.id);
  assert.ok(app.innerHTML.includes('סומן כמושג לבירור'));
});

test('schedule: the four states, and mastery only after several spaced successes', () => {
  const rt = memoryRuntime();
  const { api } = rt;
  const id = 'ee-en-voltage';
  same(Object.values(api.STATE_LABELS), ['חדש', 'בתרגול', 'לחזרה', 'שליטה מבוססת']);
  same(api.INTERVALS_DAYS, [1, 3, 7, 14, 30]);
  assert.equal(api.termState(id), 'new');
  api.introduce(id);
  assert.equal(api.termState(id), 'due');
  api.recordAnswer(id, true);
  assert.equal(api.termState(id), 'learning');
  const expectBox = (box, days) => {
    assert.equal(api.rec(id).box, box);
    assert.equal(api.rec(id).due, rt.now() + days * api.DAY);
  };
  expectBox(1, 1);
  rt.advance(api.DAY);
  assert.equal(api.termState(id), 'due');
  api.recordAnswer(id, true); expectBox(2, 3);
  assert.equal(api.termState(id), 'learning', 'two right answers are not mastery');
  rt.advance(3 * api.DAY);
  api.recordAnswer(id, true); expectBox(3, 7);
  assert.equal(api.termState(id), 'learning');
  rt.advance(7 * api.DAY);
  api.recordAnswer(id, true); expectBox(4, 14);
  assert.equal(api.termState(id), 'mastered');
  same(api.masteredIds(), [id]);
  rt.advance(14 * api.DAY);
  assert.equal(api.termState(id), 'due', 'a mastered term still comes back for review');
  api.recordAnswer(id, true); expectBox(5, 30);
  rt.advance(30 * api.DAY);
  api.recordAnswer(id, true); expectBox(5, 30);
  // a lapse drops one box and brings the term back tomorrow
  rt.advance(30 * api.DAY);
  api.recordAnswer(id, false); expectBox(4, 1);
  api.recordAnswer(id, false); expectBox(3, 1);
  assert.equal(api.termState(id), 'learning');
  assert.equal(api.dueLabel(api.rec(id).due), 'מחר');
  assert.equal(api.dueLabel(rt.now() + 5 * api.DAY), 'בעוד 5 ימים');
  assert.equal(api.dueLabel(rt.now() - 1), 'עכשיו');
});

test('schedule: a review takes the due words first, most overdue at the front, then the longest unpractised, twelve at a time', () => {
  const rt = memoryRuntime();
  const { api } = rt;
  const ids = api.TERMS.slice(0, 20).map(t => t.id);
  const yesterday = rt.now() - api.DAY;
  ids.forEach((id, i) => {
    api.introduce(id, yesterday);
    api.rec(id).box = 1;
    api.rec(id).due = rt.now() - (i < 16 ? (i + 1) * api.DAY : -(i + 1) * api.DAY);
    api.rec(id).lastAt = yesterday - i * 60_000;
  });
  const s = api.buildSession({ newCount: 0 });
  assert.equal(api.dueIds().length, 16);
  assert.equal(s.reviewIds.length, api.REVIEW_CAP);
  same(s.reviewIds, ids.slice(4, 16).reverse(), 'the twelve most overdue, the most overdue first');
  assert.ok(s.steps.filter(st => st.type === 'q').every(st => st.review));
  api.startSession({ newCount: 0 });
  playSession(api);
  assert.equal(api.getState().sessions.length, 1);
  assert.equal(api.getState().sessions[0].reviewed, api.REVIEW_CAP);
  assert.equal(api.dueIds().length, 4, 'the rest wait for the next review');
  // the next review: the four still due, then the words practised longest ago
  const next = api.buildSession({ newCount: 0 });
  same(next.reviewIds.slice(0, 4), ids.slice(0, 4).reverse());
  const rest = next.reviewIds.slice(4);
  assert.equal(rest.length, 8);
  for (let i = 1; i < rest.length; i++) assert.ok(api.rec(rest[i - 1]).lastAt <= api.rec(rest[i]).lastAt, 'longest unpractised first');
  assert.ok(rest.every(id => api.rec(id).due > rt.now()));
});

test('schedule: a word shown but not yet practised counts for today and comes back first tomorrow', () => {
  const rt = memoryRuntime();
  const { api } = rt;
  api.startSession({ newCount: 2 });
  api.next(); // the first card was seen, its check never answered
  api.goHome();
  assert.equal(api.seenIds().length, 1);
  let s = api.buildSession({ newCount: 1 });
  assert.equal(s.reviewIds.length, 1);
  assert.equal(s.newIds.length, 0, 'the word already shown is today\'s one');
  rt.advance(api.DAY);
  s = api.buildSession({ newCount: 1 });
  same(english(api, s.reviewIds), ['Manufacturer']);
  assert.equal(api.term(s.newIds[0]).en, 'Model');
});

/* ===================== persistence ===================== */

test('persistence: progress survives closing and reopening the app', () => {
  const seed = new Map();
  const first = memoryRuntime(seed);
  first.api.startSession();
  playSession(first.api, { answerWith: (st, n) => (n % 4 === 0 ? 'wrong' : 'right') });
  const saved = JSON.parse(seed.get(first.api.STORE_KEY));
  assert.equal(Object.keys(saved.terms).length, 4);
  const second = memoryRuntime(seed, first.now());
  same(second.api.getState().terms, first.api.getState().terms);
  same(second.api.getState().sessions, first.api.getState().sessions);
  assert.equal(second.api.getState().sessions.length, 1);
  assert.equal(second.api.seenIds().length, 4);
  assert.ok(!second.app.innerHTML.includes('מתחילים מאפס'));
  assert.ok(second.app.innerHTML.includes('<b dir="ltr">4<small> / 173</small></b>'));
  assert.ok(second.app.innerHTML.includes('נלמדו 4 מתוך 25'));
});

test('persistence: a storage failure never breaks the session', () => {
  const { api, app } = runtime(new Map(), { failSetItem: key => key === 'electricalEnglishV1' });
  api.startSession({ newCount: 1 });
  api.next();
  const q = api.currentStep();
  api.answer(q.correct);
  assert.ok(app.innerHTML.includes('נכון'));
  assert.equal(api.rec(q.id).right, 1);
  api.next();
  playSession(api);
  assert.equal(api.currentStep().type, 'done');
});

test('persistence: the saved state is validated on load', () => {
  const junk = {
    createdAt: 'yesterday',
    terms: { 'phrase-old-7': { seen: 1, box: 3 }, 'ee-en-voltage': { seen: 1, box: 99, due: 'soon', right: -3, concept: 2, made: 'often' }, 'ee-en-model': { seen: 0 } },
    exercises: { nope: { passed: true }, 'ee-read-per-unit': { passed: true, tries: 'x' } },
    sessions: 'none',
    settings: { newCount: 50, topic: 'bogus', slow: 'yes', autoRead: 0, sentences: 'yes', listen: 0, typing: '' },
  };
  const { api } = runtime(new Map([['electricalEnglishV1', JSON.stringify(junk)]]));
  const s = api.getState();
  same(Object.keys(s.terms), ['ee-en-voltage']);
  assert.equal(s.terms['ee-en-voltage'].box, 5);
  assert.equal(s.terms['ee-en-voltage'].due, 0);
  assert.equal(s.terms['ee-en-voltage'].right, 0);
  assert.equal(s.terms['ee-en-voltage'].concept, 2);
  assert.equal(s.terms['ee-en-voltage'].made, 0);
  same(Object.keys(s.exercises), ['ee-read-per-unit']);
  assert.equal(s.exercises['ee-read-per-unit'].tries, 0);
  same(s.sessions, []);
  assert.equal(s.settings.newPerDay, 4, 'the old per-session count is clamped to the daily four');
  assert.equal(runtime(new Map([['electricalEnglishV1', JSON.stringify({ settings: { newPerDay: 2 } })]])).api.getState().settings.newPerDay, 2);
  assert.equal(s.settings.topic, undefined, 'no topic is kept any more');
  assert.equal(s.settings.slow, true);
  assert.equal(s.settings.autoRead, false);
  assert.equal(s.settings.sentences, true);
  assert.equal(runtime().api.getState().settings.sentences, false, 'sentences are off until switched on');
  assert.equal(s.settings.listen, false);
  assert.equal(s.settings.typing, false);
  // a state saved before listening and writing existed gets both, and its words start with nothing built or written
  const older = runtime(new Map([['electricalEnglishV1', JSON.stringify({ terms: { 'ee-en-model': { seen: 1, box: 3, due: 5, right: 6 } }, settings: { newPerDay: 4 } })]])).api;
  assert.equal(older.getState().settings.listen, true);
  assert.equal(older.getState().settings.typing, true);
  assert.equal(older.rec('ee-en-model').made, 0);
  assert.ok(!older.reviewKinds('ee-en-model').includes('type'), 'a word only ever picked is not asked to be written in a review');
  assert.ok(older.reviewKinds('ee-en-model').includes('build'));
  assert.ok(Number.isFinite(s.createdAt) && s.createdAt > 0);
  const broken = runtime(new Map([['electricalEnglishV1', '{not json']]));
  assert.equal(broken.api.seenIds().length, 0);
});

test('persistence: a reset wipes this track only, after the sheet is confirmed', async () => {
  const seed = new Map([['someOtherApp', 'keep me']]);
  const { api } = runtime(seed);
  api.startSession({ newCount: 1 });
  playSession(api);
  assert.equal(api.seenIds().length, 1);
  api.resetProgress();
  api.resolveDialog(false);
  await new Promise(r => setTimeout(r, 0));
  assert.equal(api.seenIds().length, 1, 'cancelling keeps everything');
  api.resetProgress();
  api.resolveDialog(true);
  await new Promise(r => setTimeout(r, 0));
  assert.equal(api.seenIds().length, 0);
  assert.equal(api.getState().sessions.length, 0);
  assert.equal(JSON.parse(seed.get(api.STORE_KEY)).sessions.length, 0);
  assert.equal(seed.get('someOtherApp'), 'keep me');
});

/* ===================== speech ===================== */

test('speech: without an engine there is no speaker button anywhere', () => {
  const { api, app } = runtime();
  assert.equal(api.speechAvailable(), false);
  assert.ok(!api.termCardHtml(api.term('ee-en-voltage')).includes('class="play"'));
  api.startSession({ newCount: 1 });
  assert.ok(!app.innerHTML.includes('🔊'));
  assert.equal(api.readCard('ee-en-manufacturer'), false);
  api.next();
  assert.ok(!app.innerHTML.includes('🔊'));
  api.goHome();
  api.openSettings();
  assert.ok(app.innerHTML.includes('לא מציע קול באנגלית'));
  assert.ok(!app.innerHTML.includes('runSoundCheck'));
  assert.equal(api.speak('Voltage'), false);
});

test('speech: with an engine the new card reads the term, reads its sentence only when sentences are on, and buttons appear', async () => {
  const fake = fakeSpeech();
  const { api, app } = runtime(new Map(), fake);
  assert.equal(api.speechAvailable(), true);
  api.startSession({ newCount: 1 });
  assert.ok(app.innerHTML.includes(`speakTerm('ee-en-manufacturer')`));
  assert.ok(!app.innerHTML.includes(`speakExample('ee-en-manufacturer')`), 'the hidden sentence has no speaker yet');
  assert.equal(fake.calls.length, 1);
  assert.equal(fake.calls[0].text, 'Manufacturer');
  assert.equal(fake.calls[0].lang, 'en-US');
  assert.equal(fake.calls[0].voice, fake.speechSynthesis.getVoices()[0]);
  await new Promise(r => setTimeout(r, 650));
  assert.equal(fake.calls.length, 1, 'the sentence is not read while sentences are off');
  api.toggleExample('ee-en-manufacturer');
  assert.ok(app.innerHTML.includes(`speakExample('ee-en-manufacturer')`), 'revealing the sentence brings its speaker');
  assert.ok(app.innerHTML.includes('Find the manufacturer on the nameplate.'));
  assert.equal(fake.calls.length, 1, 'revealing it does not read it unasked');
  // with sentences on, the card reads the term and then the sentence
  const loud = fakeSpeech();
  const on = runtime(new Map(), loud);
  on.api.setSentences(true);
  on.api.startSession({ newCount: 1 });
  assert.equal(loud.calls[0].text, 'Manufacturer');
  await new Promise(r => setTimeout(r, 650));
  assert.equal(loud.calls.length, 2);
  assert.equal(loud.calls[1].text, 'Find the manufacturer on the nameplate.');
  api.next();
  assert.ok(app.innerHTML.includes('class="play"'), 'the quick check can replay the term');
  api.goHome();
  api.openSettings();
  assert.ok(app.innerHTML.includes('runSoundCheck'));
  api.setAutoRead(false);
  const before = fake.calls.length;
  api.startSession({ newCount: 1 });
  await new Promise(r => setTimeout(r, 0));
  assert.equal(fake.calls.length, before, 'auto-reading can be switched off');
  api.speakTerm('ee-en-voltage');
  assert.equal(fake.calls.at(-1).text, 'Voltage');
  api.setSlow(true);
  api.speakTerm('ee-en-voltage');
  assert.equal(fake.calls.at(-1).rate, 0.8);
});

test('speech: a voice the engine no longer lists is re-picked from the live list', () => {
  const fake = fakeSpeech([{ name: 'Samantha', lang: 'en-US' }, { name: 'Carmit', lang: 'he-IL' }]);
  const { api } = runtime(new Map(), { ...fake, speechSynthesis: fake.speechSynthesis });
  api.setAutoRead(false);
  const stale = api.pickVoice();
  assert.equal(stale.name, 'Samantha');
  const fresh = [{ name: 'Samantha', lang: 'en-US' }, { name: 'Daniel', lang: 'en-GB' }];
  fake.setVoices(fresh);
  api.speakTerm('ee-en-voltage');
  assert.equal(fake.calls.at(-1).voice, fresh[0], 'the dead handle was not handed over');
  fake.setVoices([{ name: 'Carmit', lang: 'he-IL' }]);
  api.speakTerm('ee-en-voltage');
  assert.equal(fake.calls.at(-1).voice.name, 'Carmit', 'with no English voice the engine\'s own choice is used');
});

/* ===================== comprehension exercises ===================== */

test('exercises: every authored exercise names real terms it waits for, and one right answer', () => {
  const { api } = runtime();
  for (const ex of api.EXERCISES) {
    const needs = api.EXERCISE_REQUIRES[ex.id];
    assert.ok(Array.isArray(needs) && needs.length, `${ex.id} has prerequisites`);
    for (const id of needs) assert.ok(api.term(id), `${ex.id} needs real term ${id}`);
    assert.ok(ex.correct >= 0 && ex.correct < ex.answers.length);
    assert.equal(new Set(ex.answers).size, ex.answers.length);
    assert.ok(ex.explanation && ex.question);
  }
});

test('exercises: offered only once their terms were met, kept until passed, and marked real or mock', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  api.startSession(); playSession(api);                 // lesson one
  rt.advance(api.DAY + 1);
  assert.equal(api.buildSession().steps.filter(st => st.type === 'ex').length, 0, 'current and energy consumption are not met yet');
  api.startSession(); playSession(api);                 // lesson two: voltage, current, frequency, single-phase
  rt.advance(api.DAY + 1);
  let s = api.buildSession();                           // lesson three brings energy consumption
  same(s.steps.filter(st => st.type === 'ex').map(st => st.id), ['ee-read-tefcold-input']);
  api.startSession();
  // answer the exercise wrongly this time
  playSession(api, { answerWith: st => (st.type === 'ex' ? 'wrong' : 'right') });
  assert.equal(api.getState().exercises['ee-read-tefcold-input'].passed, false);
  assert.equal(api.getState().exercises['ee-read-tefcold-input'].tries, 1);
  rt.advance(api.DAY + 1);
  s = api.buildSession();
  assert.ok(s.steps.some(st => st.type === 'ex' && st.id === 'ee-read-tefcold-input'), 'a failed exercise is offered again');
  api.startSession();
  const exStep = () => api.getSession().steps.find(st => st.type === 'ex');
  api.setSession({ ...api.getSession(), steps: [exStep(), { type: 'done' }], i: 0, answered: null });
  api.renderStep();
  assert.ok(app.innerHTML.includes('מתוך דף נתונים'));
  assert.ok(app.innerHTML.includes('TEFCOLD'));
  assert.ok(app.innerHTML.includes('Input Power') && app.innerHTML.includes('125 W'));
  assert.ok(!app.innerHTML.includes('בוחרים Input Power'), 'the explanation waits for the answer');
  const ex = api.exercise('ee-read-tefcold-input');
  api.answerExercise(ex.correct);
  assert.ok(app.innerHTML.includes(api.esc(ex.explanation)));
  assert.equal(api.getState().exercises['ee-read-tefcold-input'].passed, true);
  api.next();
  rt.advance(api.DAY + 1);
  assert.ok(!api.buildSession().steps.some(st => st.type === 'ex'), 'a passed exercise is not offered again');
  // a mock spec is said to be one
  api.setSession({ ...api.buildSession(), steps: [{ type: 'ex', id: 'ee-read-cooling' }, { type: 'done' }], i: 0, answered: null });
  api.renderStep();
  assert.ok(app.innerHTML.includes('תרגול מדומה'));
  assert.ok(app.innerHTML.includes('מפרט מדומה'));
});

/* ===================== screens ===================== */

test('screens: topics show progress without listing the terms that were not taught yet', () => {
  const { api, app } = runtime();
  api.startSession(); playSession(api);
  api.goHome();
  assert.ok(app.innerHTML.includes('נלמדו 4 מתוך 25'));
  assert.ok(app.innerHTML.includes('נלמדו 0 מתוך 23'));
  api.openTopic('spec');
  assert.ok(app.innerHTML.includes('data-view="topic"'));
  for (const en of ['Manufacturer', 'Model', 'Datasheet', 'Input power']) assert.ok(app.innerHTML.includes(`>${en}<`));
  for (const en of ['Voltage', 'Nameplate', 'Rated current', 'Operating conditions']) assert.ok(!app.innerHTML.includes(`>${en}<`), `${en} is not shown before it is taught`);
  assert.ok(app.innerHTML.includes('עוד 21 מונחים בנושא זה יגיעו בתורם'));
  assert.equal(count(app.innerHTML, 'class="term-row"'), 4);
  api.openTopic('power');
  assert.ok(app.innerHTML.includes('עדיין לא נלמדו מונחים בנושא זה'));
  assert.equal(count(app.innerHTML, 'class="term-row"'), 0);
});

test('screens: the review list, the term page and the session summary', () => {
  const rt = memoryRuntime();
  const { api, app } = rt;
  api.startSession(); playSession(api);
  assert.ok(app.innerHTML.includes('סיימת את השיעור'));
  assert.ok(app.innerHTML.includes('4 מונחים חדשים'));
  assert.ok(app.innerHTML.includes('החזרה הבאה: מחר'));
  api.goHome();
  api.openDue();
  assert.ok(app.innerHTML.includes('אין כרגע מילים לחזרה'));
  rt.advance(api.DAY + 1);
  api.openDue();
  assert.equal(count(app.innerHTML, 'class="term-row"'), 4);
  assert.ok(app.innerHTML.includes('חזרה בלבד'));
  assert.equal(count(app.innerHTML, 'class="state due"'), 4);
  api.openTerm('ee-en-model');
  assert.ok(app.innerHTML.includes('data-view="term"'));
  assert.ok(app.innerHTML.includes('class="state due">לחזרה<'));
  assert.ok(app.innerHTML.includes('דגם'));
  assert.ok(app.innerHTML.includes('משפט לדוגמה') && !app.innerHTML.includes('Check the model before copying the data.'), 'the sentence waits behind a tap');
  api.goHome();
  assert.ok(app.innerHTML.includes('שיעור 2: 4 מילים חדשות'));
  assert.ok(app.innerHTML.includes('לפני כן חזרה על 4 מילים שכבר למדת'));
});

test('screens: the term card shows unit, aliases, confusable terms and its references', () => {
  const { api } = runtime();
  const card = api.termCardHtml(api.term('ee-en-input-power'));
  assert.ok(card.includes('<span>Input power</span>'));
  assert.ok(card.includes('הספק כניסה'));
  assert.ok(card.includes('W; kW'));
  assert.ok(card.includes('Electrical input power'));
  assert.ok(card.includes('לא לבלבל עם') && card.includes('Output power') && card.includes('הספק יציאה'));
  assert.ok(card.includes('Power input — יש לבדוק'));
  assert.ok(!card.includes('Find the electrical input power.'), 'the sentence waits behind a tap');
  assert.ok(card.includes('משפט לדוגמה') && card.includes(`toggleExample('ee-en-input-power')`));
  api.toggleExample('ee-en-input-power');
  const opened = api.termCardHtml(api.term('ee-en-input-power'));
  assert.ok(opened.includes('Find the electrical input power.') && opened.includes('מצא את הספק הכניסה החשמלי.'));
  assert.ok(opened.includes('להסתיר את המשפט'));
  api.toggleExample('ee-en-input-power');
  api.setSentences(true);
  const always = api.termCardHtml(api.term('ee-en-input-power'));
  assert.ok(always.includes('Find the electrical input power.') && !always.includes('toggleExample'));
  api.setSentences(false);
  assert.ok(card.includes('KSB — Efficiency class'));
  assert.ok(card.includes('target="_blank" rel="noopener"'));
  const plain = api.termCardHtml(api.term('ee-en-current'));
  assert.ok(plain.includes('לא מצורף מקור חיצוני'));
  assert.ok(!plain.includes('גם נכתב'));
});

test('screens: settings and sources', () => {
  const { api, app } = runtime();
  api.openSettings();
  assert.ok(app.innerHTML.includes('data-view="settings"'));
  assert.ok(app.innerHTML.includes('<output>4</output>'));
  assert.ok(app.innerHTML.includes('מילים חדשות ביום'));
  assert.ok(app.innerHTML.includes('אנגלית טכנית להנדסאי חשמל'));
  assert.ok(app.innerHTML.includes('2026-11-07'));
  api.setNewPerDay(2);
  assert.ok(app.innerHTML.includes('data-view="settings"'), 'the settings screen stays open');
  assert.ok(app.innerHTML.includes('<output>2</output>'));
  api.openSources();
  assert.ok(app.innerHTML.includes('data-view="sources"'));
  assert.equal(count(app.innerHTML, 'class="source"'), 21);
  assert.ok(app.innerHTML.includes('https://www.electrical-installation.org/enwiki/Definition_of_Power_Factor'));
  assert.ok(app.innerHTML.includes('לא אומתו מחדש'));
});

test('screens: leaving a session asks first and keeps what was answered', async () => {
  const { api, app } = runtime();
  api.startSession({ newCount: 2 });
  api.next();
  api.answer(api.currentStep().correct);
  api.exitSession();
  api.resolveDialog(false);
  await new Promise(r => setTimeout(r, 0));
  assert.ok(api.getSession(), 'cancelling stays in the session');
  api.exitSession();
  api.resolveDialog(true);
  await new Promise(r => setTimeout(r, 0));
  assert.equal(api.getSession(), null);
  assert.ok(app.innerHTML.includes('data-view="home"'));
  assert.equal(api.seenIds().length, 1);
  assert.equal(api.rec('ee-en-manufacturer').right, 1);
});

/* ===================== the learned words: search and listening ===================== */

test('words: the learned words can be searched in English or Hebrew, and unlearned ones stay out', () => {
  const { api, app } = runtime();
  api.openWords();
  assert.ok(app.innerHTML.includes('data-view="words"'));
  assert.ok(app.innerHTML.includes('עדיין לא נלמדו מילים'));
  assert.ok(!app.innerHTML.includes('class="search"'), 'no search box before there is anything to search');
  api.startSession(); playSession(api);
  api.openWords();
  assert.ok(app.innerHTML.includes('class="search"'));
  assert.equal(count(app.innerHTML, 'class="term-row"'), 4);
  const order = [...app.innerHTML.matchAll(/openTerm\('([^']+)'\)/g)].map(m => m[1]);
  same(english(api, order), ['Datasheet', 'Input power', 'Manufacturer', 'Model']);
  api.filterWords('input');
  assert.equal(count(app.innerHTML, 'class="term-row"'), 1);
  assert.ok(app.innerHTML.includes('>Input power<'));
  api.filterWords('דגם');
  assert.equal(count(app.innerHTML, 'class="term-row"'), 1);
  assert.ok(app.innerHTML.includes('>Model<'));
  api.filterWords('Data sheet');
  assert.ok(app.innerHTML.includes('>Datasheet<'), 'an alias finds its term');
  api.filterWords('Voltage');
  assert.equal(count(app.innerHTML, 'class="term-row"'), 0, 'a real term that was not learned is not offered');
  assert.ok(app.innerHTML.includes('מילים שעדיין לא נלמדו לא מופיעות'));
  api.filterWords('');
  assert.equal(count(app.innerHTML, 'class="term-row"'), 4);
  api.openTerm('ee-en-model');
  assert.ok(app.innerHTML.includes('onclick="openWords()"'), 'the term page goes back to the search');
  api.goHome();
  assert.ok(app.innerHTML.includes('4 מילים להאזנה'));
  assert.ok(app.innerHTML.includes('חיפוש וחזרה'));
});

test('lessons: the list shows what was opened so far, and a lesson can be repeated without touching the schedule', () => {
  const { api, app } = runtime();
  api.openLessons();
  assert.ok(app.innerHTML.includes('data-view="lessons"'));
  assert.ok(app.innerHTML.includes('עדיין לא נפתח שיעור'));
  assert.equal(api.startLessonRepeat(0), false);
  api.goHome();
  api.startSession(); playSession(api);
  api.goHome();
  assert.ok(app.innerHTML.includes('onclick="openLessons()"'));
  api.openLessons();
  assert.equal(count(app.innerHTML, 'class="lesson"'), 1);
  assert.ok(app.innerHTML.includes('שיעור 1') && app.innerHTML.includes('Manufacturer · Model · Datasheet · Input power'));
  assert.ok(app.innerHTML.includes('>היום<'));
  assert.ok(app.innerHTML.includes('עוד 43 שיעורים ייפתחו בתורם'));
  assert.ok(!app.innerHTML.includes('Voltage'), 'tomorrow\'s words are not shown');
  const before = JSON.parse(JSON.stringify(api.getState().terms));
  assert.ok(api.startLessonRepeat(0));
  const s = api.getSession();
  assert.ok(s.repeat);
  assert.equal(s.lesson, 0);
  const cards = s.steps.filter(st => st.type === 'card');
  assert.equal(cards.length, 4);
  assert.ok(cards.every(c => c.repeat));
  same(s.steps.slice(0, 4).map(st => st.type), Array(4).fill('card'), 'the cards come first');
  assert.equal(s.steps[4].type, 'match', 'then the pairing board');
  const again = s.steps.filter(st => st.type === 'q');
  assert.equal(again.length, 24, 'six questions about each word');
  assert.ok(again.every(q => q.review));
  for (const id of api.lessonIds(0)) {
    same(again.filter(q => q.id === id).map(q => q.kind).slice(0, 5), ['reverse', 'meaning', 'build', api.pickKind(id, ['distinguish', 'sentence', 'spec']), 'type']);
    assert.equal(again.filter(q => q.id === id && q.recap).length, 1);
  }
  assert.ok(app.innerHTML.includes('חזרה על שיעור 1 · מילה 1 מתוך 4'));
  assert.ok(!app.innerHTML.includes('היא תחזור בשיעור הזה'), 'a card seen again makes no promise about the lesson');
  playSession(api);
  assert.ok(app.innerHTML.includes('סיימת את החזרה על השיעור'));
  assert.equal(api.getSession().learned.length, 0);
  for (const id of api.lessonIds(0)) {
    assert.equal(api.rec(id).box, before[id].box, 'a repeat the same day does not push the schedule');
    assert.equal(api.rec(id).due, before[id].due);
  }
  assert.equal(api.getState().sessions.at(-1).repeat, true);
});

test('audio: the listening lesson reads each learned word in English, Hebrew and English again, then moves on by itself', async () => {
  const fake = fakeSpeech([{ name: 'Samantha', lang: 'en-US' }, { name: 'Carmit', lang: 'he-IL' }]);
  const { api, app } = runtime(new Map(), fake);
  api.openAudio();
  assert.ok(app.innerHTML.includes('עדיין אין מילים להאזנה'));
  assert.equal(api.audioPlay(), false);
  api.goHome();
  api.setAutoRead(false);
  api.startSession({ newCount: 2 }); playSession(api);
  api.goHome();
  Object.assign(api.AUDIO_GAPS, { afterTerm: 5, afterMeaning: 5, afterRepeat: 5 });
  api.openAudio();
  assert.ok(app.innerHTML.includes('data-view="audio"'));
  assert.ok(app.innerHTML.includes('מילה 1 מתוך 2'));
  assert.ok(app.innerHTML.includes('audioPlay()'));
  same(english(api, api.audioIds()), ['Manufacturer', 'Model']);
  // browsing without sound
  api.audioNext();
  assert.ok(app.innerHTML.includes('מילה 2 מתוך 2') && app.innerHTML.includes('>Model<'));
  api.audioNext();
  assert.ok(app.innerHTML.includes('מילה 1 מתוך 2'), 'the list wraps around');
  api.audioPrev();
  assert.ok(app.innerHTML.includes('מילה 2 מתוך 2'));
  api.audioPrev();
  // playing: English, Hebrew in the Hebrew voice, English again, then the next word on its own
  const before = fake.calls.length;
  assert.equal(api.audioPlay(), true);
  assert.ok(app.innerHTML.includes('audioPause()'), 'the button turns into pause');
  await new Promise(r => setTimeout(r, 150));
  api.audioPause();
  const said = fake.calls.slice(before);
  const heard = said.map(u => `${u.lang}:${u.text}`);
  assert.ok(heard.length >= 6, `played through more than one word: ${heard.join(' | ')}`);
  same(heard.slice(0, 6), ['en-US:Manufacturer', 'he-IL:יצרן', 'en-US:Manufacturer', 'en-US:Model', 'he-IL:דגם', 'en-US:Model']);
  assert.equal(said[1].voice.name, 'Carmit');
  assert.equal(said[0].voice.name, 'Samantha');
  assert.ok(app.innerHTML.includes('audioPlay()'), 'paused: the button offers play again');
  const stopped = fake.calls.length;
  await new Promise(r => setTimeout(r, 60));
  assert.equal(fake.calls.length, stopped, 'nothing more is said after pause');
  assert.equal(api.getState().terms['ee-en-manufacturer'].right, 7, 'listening changes no record: still the seven answers of the lesson');
  // leaving the screen stops the lesson
  api.audioPlay();
  api.goHome();
  assert.equal(api.getAudio(), null);
  const left = fake.calls.length;
  await new Promise(r => setTimeout(r, 60));
  assert.equal(fake.calls.length, left);
});

test('audio: without a Hebrew voice only the English is spoken and the screen says so', async () => {
  const fake = fakeSpeech([{ name: 'Samantha', lang: 'en-US' }]);
  const { api, app } = runtime(new Map(), fake);
  api.setAutoRead(false);
  api.startSession({ newCount: 1 }); playSession(api);
  api.goHome();
  Object.assign(api.AUDIO_GAPS, { afterTerm: 5, afterMeaning: 5, afterRepeat: 5 });
  api.openAudio();
  assert.equal(api.hebrewVoiceAvailable(), false);
  assert.ok(app.innerHTML.includes('אין קול עברי'));
  const before = fake.calls.length;
  api.audioPlay();
  await new Promise(r => setTimeout(r, 60));
  api.audioPause();
  const heard = fake.calls.slice(before).map(u => `${u.lang}:${u.text}`);
  assert.ok(heard.length >= 2);
  assert.ok(heard.every(x => x.startsWith('en-US:Manufacturer')), heard.join(' | '));
  // with no voice list at all the device may still have Hebrew: it is tried
  const mute = fakeSpeech([]);
  const unknown = runtime(new Map(), mute);
  assert.equal(unknown.api.hebrewVoiceAvailable(), true);
  // and with no speech engine the screen is a word browser, with no play button
  const silent = runtime();
  silent.api.startSession({ newCount: 1 }); playSession(silent.api);
  silent.api.goHome();
  silent.api.openAudio();
  assert.ok(!silent.app.innerHTML.includes('audioPlay()'));
  assert.ok(silent.app.innerHTML.includes('audioNext()'));
  assert.ok(silent.app.innerHTML.includes('לא מציע הקראה'));
});

/* ===================== the long run ===================== */

test('long run: weeks of lessons, reviews, repeats and extra rounds, with every setting and plenty of mistakes', () => {
  for (const withVoice of [false, true]) {
    // one stream of numbers for the page's shuffles and for the learner's luck, so a failure can be replayed
    let seed = withVoice ? 20261117 : 7;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
    const seeded = Object.create(Math);
    seeded.random = random;
    const rt = memoryRuntime(new Map(), Date.parse('2026-11-07T09:00:00Z'), { Math: seeded, ...(withVoice ? fakeSpeech() : {}) });
    const { api, app } = rt;
    const luck = () => (random() < 0.72 ? 'right' : 'wrong');
    const play = label => {
      const steps = api.getSession().steps.length;
      playSession(api, { answerWith: luck });
      assert.ok(app.innerHTML.includes('data-view="done"'), `${label} reached its summary`);
      assert.ok(api.getSession().steps.length <= steps + 2 * api.MAX_REQUEUES * 20, `${label} did not grow without end`);
      for (const [id, n] of Object.entries(api.getSession().requeues)) assert.ok(n <= api.MAX_REQUEUES, `${label}: ${id} came back ${n} times`);
    };
    let sessions = 0;
    for (let day = 0; day < 48; day++) {
      if (day % 7 === 3) api.setTyping(false);
      if (day % 7 === 5) api.setTyping(true);
      if (day % 9 === 4) api.setSentences(true);
      if (day % 9 === 6) api.setSentences(false);
      if (day % 11 === 8) api.setListen(false);
      if (day % 11 === 9) api.setListen(true);
      if (day % 5 === 2) api.setNewPerDay(1 + (day % 4));
      if (api.startSession()) {
        if (withVoice && random() < 0.2) {
          // somewhere in the session the sound is gone
          for (let i = 0; i < 6 && api.currentStep().type !== 'done'; i++) {
            const st = api.currentStep();
            if (st.type === 'q' && st.kind === 'listen') { api.skipListening(); break; }
            if (st.type === 'q') { answerStep(api, st); api.next(); } else if (st.type === 'match') { pairUp(api, st); api.next(); } else api.next();
          }
        }
        play(`day ${day} lesson`); sessions++;
        if (random() < 0.5 && api.sessionWords().length) { assert.ok(api.startExtra()); play(`day ${day} extra round`); sessions++; }
      }
      api.goHome();
      assert.ok(app.innerHTML.includes('data-view="home"'));
      if (random() < 0.3 && api.currentLessonIndex() > 0) {
        if (api.startLessonRepeat(Math.floor(random() * api.currentLessonIndex()))) { play(`day ${day} repeat`); sessions++; }
        api.goHome();
      }
      if (random() < 0.4 && api.startSession()) { play(`day ${day} second sitting`); sessions++; api.goHome(); }
      if (random() < 0.2 && api.startExtraToday()) { play(`day ${day} round over today`); sessions++; api.goHome(); }
      rt.advance(api.DAY + 3_600_000);
    }
    assert.ok(sessions > 60, `${sessions} sessions were played`);
    assert.ok(api.seenIds().length > 100, `${api.seenIds().length} words were met`);
    for (const id of api.seenIds()) {
      const r = api.rec(id);
      assert.ok(r.box >= 0 && r.box <= api.INTERVALS_DAYS.length && Number.isFinite(r.due) && r.made >= 0 && r.made <= r.right, `${id}: ${JSON.stringify(r)}`);
    }
    // and everything that was saved loads again as it was
    const again = memoryRuntime(rt.seed, rt.now());
    same(again.api.getState().terms, api.getState().terms);
    same(again.api.getState().settings, api.getState().settings);
  }
});

/* ===================== the shell ===================== */

test('shell: manifest and service worker belong to the new app and clear the old caches', () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('../manifest.webmanifest', import.meta.url), 'utf8'));
  assert.ok(manifest.name.includes('חשמל'));
  assert.equal(manifest.lang, 'he');
  assert.equal(manifest.dir, 'rtl');
  assert.equal(manifest.icons.length, 2);
  const sw = fs.readFileSync(new URL('../service-worker.js', import.meta.url), 'utf8');
  assert.ok(/CACHE_NAME = 'electrical-english-v\d+'/.test(sw));
  assert.ok(sw.includes("'speak-english-'"), 'the previous app\'s caches are named for removal');
  assert.ok(sw.includes("'./index.html'") && sw.includes("'./manifest.webmanifest'"));
  assert.ok(html.includes('<title>אנגלית טכנית לחשמל</title>'));
  assert.ok(html.includes("register('./service-worker.js'"));
  assert.ok(fs.existsSync(new URL('../icon-192.png', import.meta.url)) && fs.existsSync(new URL('../icon-512.png', import.meta.url)));
});
