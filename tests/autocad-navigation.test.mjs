import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commands, commandPage, searchCommands } from '../assets/autocad.mjs';

// Rendering must also work when the lesson icon files are unavailable.
globalThis.fetch = async () => ({ok: false, text: async () => ''});
const norm = text => text.trim().toLowerCase();

test('AutoCAD pages keep their existing addresses and lead back through the drawing course', async () => {
  const folder = await commandPage([]);
  assert.equal(folder.back.href, '#/technical-drawing');
  assert.match(folder.html, /href="#\/technical-drawing"/);
  for (const c of commands) {
    assert.ok(folder.html.includes(`data-command="${c.id}" href="#/autocad/${c.id}"`), c.id);
    const page = await commandPage([c.id]);
    assert.equal(page.back.href, '#/autocad', c.id);
    assert.ok(page.html.includes(`?command=${c.id}`), c.id);
    assert.ok(page.html.includes(`data-learned="${c.id}"`), c.id);
    const controls = page.html.match(/<p class="cmd-where">([\s\S]*?)<\/p>/)[1];
    assert.equal(controls.includes('ואז <kbd>Enter</kbd>'), !c.direct, c.id);
  }
  assert.equal(await commandPage(['missing']), null);
});

test('practice resumes at the first unmarked action and ignores stale browser marks', async () => {
  let marks = [];
  globalThis.localStorage = { getItem: key => key === 'autocad-learned' ? JSON.stringify(marks) : null };
  try {
    const resume = async () => (await commandPage([])).html.match(/class="btn cmd-resume" href="#\/autocad\/([^"]+)"/)?.[1];
    assert.equal(await resume(), commands[0].id);
    marks = [commands[0].id, commands[2].id, 'stale'];
    assert.equal(await resume(), commands[1].id);
    assert.ok((await commandPage([])).html.includes(`תרגלתי 2 מתוך ${commands.length}`));
    marks = commands.map(c => c.id);
    assert.equal(await resume(), undefined);
  } finally {
    delete globalThis.localStorage;
  }
});

test('commands are searchable by both names, shortcuts and supplied aliases', () => {
  for (const c of commands) {
    for (const query of [c.name, c.he, c.keys, ...(c.aliases || [])]) {
      assert.ok(searchCommands(norm, query).some(([id]) => id === c.id), c.id + ' / ' + query);
    }
  }
  assert.equal(searchCommands(norm, '  TRIM  ')[0][0], 'trim');
  assert.deepEqual(searchCommands(norm, '   '), []);
});

test('both save guides offer the two recordings side by side with independent progress', async () => {
  const index=commands.findIndex(c=>c.id==='save');
  assert.equal(commands[index+1].id,'save-as');
  for(const id of ['save','save-as']){
    const {html}=await commandPage([id]);
    assert.match(html,/class="save-pair"/);
    assert.deepEqual([...html.matchAll(/\?command=([\w-]+)/g)].map(m=>m[1]),['save','save-as']);
    assert.ok(html.includes('data-learned="'+id+'"'));
    assert.ok(html.includes('href="#/autocad/'+(id==='save'?'save-as':'save')+'"'));
  }
  assert.equal(searchCommands(norm,'דיסקט עם עיפרון')[0][0],'save-as');
});
