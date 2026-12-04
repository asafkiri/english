import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const moduleUrl = new URL('../assets/daily.mjs', import.meta.url);
const STATE = 'studySite.v1.daily';
const NOTE = 'studySite.v1.daily.machineNote';
let instance = 0;
const fresh = () => import(`${moduleUrl.href}?test=${++instance}`);

function storage(entries = {}) {
  const data = new Map(Object.entries(entries));
  return {
    data,
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value)
  };
}

test('daily dates follow the learner’s local day on either side of UTC midnight', () => {
  for (const [zone, instant, expected] of [
    ['Asia/Jerusalem', '2026-12-04T22:30:00Z', '2026-12-05'],
    ['America/Los_Angeles', '2026-12-05T03:30:00Z', '2026-12-04']
  ]) {
    const script = `import {localDay} from ${JSON.stringify(moduleUrl.href)}; process.stdout.write(localDay(new Date(${JSON.stringify(instant)})));`;
    const actual = execFileSync(process.execPath, ['--input-type=module', '-e', script], {
      env: { ...process.env, TZ: zone }, encoding: 'utf8'
    });
    assert.equal(actual, expected, zone);
  }
});

test('marks can be undone, reset at a new local day, and never accumulate overdue tasks', async t => {
  const previous = globalThis.localStorage;
  t.after(() => { if (previous === undefined) delete globalThis.localStorage; else globalThis.localStorage = previous; });
  globalThis.localStorage = storage();
  const { markDailyTask, getDailyProgress } = await fresh();
  const evening = new Date(2026, 11, 4, 23, 59);
  const nextMorning = new Date(2026, 11, 5, 0, 1);
  assert.equal(markDailyTask('autocad', true, evening), true);
  assert.equal(markDailyTask('english', true, evening), true);
  assert.equal(getDailyProgress(evening).count, 2);
  markDailyTask('autocad', false, evening);
  assert.deepEqual(getDailyProgress(evening).tasks, { autocad: false, english: true, machines: false });
  assert.equal(markDailyTask('unknown', true, evening), false);
  assert.equal(getDailyProgress(evening).count, 1);
  assert.equal(getDailyProgress(nextMorning).count, 0);
  markDailyTask('machines', true, nextMorning);
  assert.deepEqual(getDailyProgress(nextMorning).tasks, { autocad: false, english: false, machines: true });
  assert.equal(JSON.parse(globalThis.localStorage.getItem(STATE)).date, '2026-12-05');
});

test('malformed storage and non-boolean marks do not claim completed practice', async t => {
  const previous = globalThis.localStorage;
  t.after(() => { if (previous === undefined) delete globalThis.localStorage; else globalThis.localStorage = previous; });
  const store = storage({ [STATE]: '{broken json' });
  globalThis.localStorage = store;
  const { getDailyProgress, normalizeDailyState } = await fresh();
  const date = new Date(2026, 11, 5, 12);
  assert.equal(getDailyProgress(date).count, 0);
  assert.deepEqual(normalizeDailyState({ date: '2026-12-05', tasks: { autocad: 'true', english: 1, machines: true } }, date).tasks,
    { autocad: false, english: false, machines: true });
  store.data.set(STATE, 'null');
  assert.equal(getDailyProgress(date).count, 0);
});

test('failed writes keep current practice usable without reading stale saved marks', async t => {
  const previous = globalThis.localStorage;
  t.after(() => { if (previous === undefined) delete globalThis.localStorage; else globalThis.localStorage = previous; });
  const date = new Date(2026, 11, 5, 12);
  globalThis.localStorage = {
    getItem: key => key === STATE ? JSON.stringify({ date: '2026-12-05', tasks: {} }) : null,
    setItem() { throw new Error('Quota exceeded'); }
  };
  const { markDailyTask, getDailyProgress } = await fresh();
  markDailyTask('english', true, date);
  assert.equal(getDailyProgress(date).tasks.english, true);
  markDailyTask('machines', true, date);
  assert.equal(getDailyProgress(date).count, 2);
  markDailyTask('english', false, date);
  assert.deepEqual(getDailyProgress(date).tasks, { autocad: false, english: false, machines: true });
});

test('blocked storage works for the current page and exercise notes render as text', async t => {
  const previous = globalThis.localStorage;
  t.after(() => { if (previous === undefined) delete globalThis.localStorage; else globalThis.localStorage = previous; });
  globalThis.localStorage = { getItem() { throw new Error('Blocked'); }, setItem() { throw new Error('Blocked'); } };
  const first = await fresh();
  first.markDailyTask('english');
  assert.equal(first.getDailyProgress().tasks.english, true);
  assert.match(first.dailyPage().html, /השמירה בדפדפן אינה זמינה/);

  globalThis.localStorage = storage({ [NOTE]: JSON.stringify('<img src=x onerror="alert(1)"> & "note"') });
  const second = await fresh();
  const page = second.dailyPage();
  assert.equal(page.html.includes('<img src=x'), false);
  assert.ok(page.html.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; &quot;note&quot;'));
});
