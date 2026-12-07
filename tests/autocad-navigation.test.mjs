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

test('first visit introduces the screen with one line and no size entry', async () => {
  assert.equal(commands[0].id,'first-line');
  assert.equal(commands[0].group,'foundations');
  assert.equal(searchCommands(norm,'Line')[0][0],'line');
  assert.equal(searchCommands(norm,'מושגי יסוד')[0][0],'first-line');
  const folder=await commandPage([]);
  assert.match(folder.html,/cmd-resume" href="#\/autocad\/first-line"/);
  const {html}=await commandPage(['first-line']);
  assert.match(html,/כאן בוחרים כלי/);
  assert.match(html,/href="#\/autocad\/new"/);
  assert.doesNotMatch(html,/Scale X|win 100/);
  const {recording}=await import('../assets/apartment-sim/commands.mjs');
  const {frames}=recording('first-line');
  assert.ok(frames.some(f=>f.target==='prompt' && f.prompt.includes('first point')));
  assert.deepEqual(frames.filter(f=>f.mouse==='left' && f.point).map(f=>f.point),
    [frames.at(-1).scene[0].a,frames.at(-1).scene[0].b]);
  assert.equal(frames.at(-1).scene.length,1);
  assert.equal(frames.at(-1).keys,'Enter');
  assert.ok(!frames.some(f=>f.typed));
});

test('window resizing follows block insertion and keeps optional details folded', async () => {
  const i=commands.findIndex(c=>c.id==='axes');
  assert.equal(commands[i].group,'blocks');
  assert.equal(commands[i-1].id,'insert-scale');
  assert.equal(searchCommands(norm, 'ציר Z')[0][0], 'axes');
  const {html} = await commandPage(['axes']);
  assert.match(html, /class="card axes-lab"/);
  assert.match(html, /<details class="ax-more">/);
  assert.match(html, /<details class="ax-placement">/);
  assert.match(html, /אחרי ההארכה/);
  assert.match(html, /data-tilt="1"/);
  assert.match(html, /data-turn="1"/);
  assert.match(html, /data-answer="X"/);
  assert.match(html, /technical-drawing\/3\/use-scale-insert/);
  assert.match((await commandPage(['insert-scale'])).html, /href="#\/autocad\/axes"/);
});

test('win 100 keeps its original depth only when Y stays at 1, including after rotation', async () => {
  const {dimensions} = await import('../assets/axes-lab.mjs');
  const {recording} = await import('../assets/apartment-sim/commands.mjs');
  assert.deepEqual(dimensions({x:1.6,y:1.6}),[160,32]);
  assert.deepEqual(dimensions({x:1.6,y:1}),[160,20]);
  const {frames}=recording('axes');
  assert.deepEqual(frames.filter(f=>f.typed).map(f=>f.typed),['1.6','1','-90']);
  assert.match(frames.find(f=>f.typed==='1').prompt,/use X scale factor/);
  const parts=frames.at(-1).scene.find(s=>s.type==='block').parts;
  const points=parts.flatMap(s=>[s.a,s.b]);
  for(const [i,min,max] of [[0,0,20],[1,-160,0]]){
    assert.equal(Math.min(...points.map(p=>p[i])),min);
    assert.equal(Math.max(...points.map(p=>p[i])),max);
  }
});
