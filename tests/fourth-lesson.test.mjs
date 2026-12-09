import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recording} from '../assets/apartment-sim/commands.mjs';
import {boardPractice} from '../assets/command-practice.mjs';
import {commands} from '../assets/autocad.mjs';
const lesson=readFileSync('content/technical-drawing/lesson-04.html','utf8');
const frames=id=>recording(id).frames;
test('Polygon repeats the full 3, 6, 3 construction and keeps earlier outlines',()=>{
  const f=frames('polygon');
  for(const [j,n] of [3,6,3].entries()){
    const i=2+6*j;
    if(j)assert.equal(f[i-1].keys,'Enter');
    assert.equal(f[i].keys,String(n));assert.equal(f[i+1].keys,'Enter');
    assert.match(f[i+2].prompt,/center/);assert.match(f[i+3].workshop.body,/Inscribed/);
    assert.match(f[i+4].prompt,/radius/);
    const outlines=k=>[...f[k].workshop.body.matchAll(/<path d="(M[^"]+Z)"[^>]*stroke-width="3"/g)];
    assert.equal(outlines(i+3).length,j);
    assert.deepEqual(outlines(i+4).map(m=>m[1].split('L').length),[3,6,3].slice(0,j+1));
  }
});
test('Block Editor reopens the updated definition, confirms deletion and restores both instances',()=>{
  const f=frames('block-editor');
  assert.deepEqual(f.filter(x=>x.mouse==='double-left').map(x=>x.workshop.index),[0,11]);
  assert.equal(f[13].tool,'Erase');assert.equal(f[15].keys,'Enter');
  assert.equal(f.filter(x=>x.tool==='Close Block Editor').length,2);
  assert.match(f[12].workshop.overlay.body,/cy="196"/);
  const circles=i=>(f[i].workshop.body.match(/r="22"/g)||[]).length;
  assert.deepEqual([circles(0),circles(10),circles(18)],[2,4,2]);
});
test('Object selection includes the inner circle. The separate spacing exercise keeps a triangle',()=>{
  const f=frames('hatch-objects');
  for(const x of f)assert.match(x.workshop.body,/cx="380" cy="203" r="67"/);
  assert.match(f[3].workshop.body,/data-ws-target="" cx="160"/);
  assert.match(f[4].workshop.body,/data-ws-target="" cx="447"/);
  assert.equal(f[5].keys,'Enter');assert.equal(f[6].tool,'Close Hatch Creation');
  const g=frames('hatch-spacing');
  for(const x of g)assert.match(x.workshop.body,/M380 63L600 327H160Z/);
  assert.equal(g[4].keys,'Enter');assert.doesNotMatch(g.at(-1).detail,/עיגול/);
});
test('Plot opens each list before selection. PDF review precedes the optional physical printer',()=>{
  const f=frames('plot-model'),s=frames('plot-save');
  for(const [i,item] of [[3,/ISO full bleed A3/],[6,/Extents/],[12,/Grayscale.ctb/]]){
    assert.doesNotMatch(f[i].workshop.overlay.body,item);
    assert.match(f[i+1].workshop.overlay.body,item);
    assert.equal(f[i].mouse,'left');assert.equal(f[i+1].mouse,'left');
  }
  assert.equal(f.at(-1).mouse,'');assert.equal(s[0].mouse,'left');
  assert.equal(s[6].mouse,'');assert.equal(s[7].mouse,'left');
});
test('All board chapters and all lesson shortcuts lead to the intended step',()=>{
  for(const kind of ['class','home']){
    const id='board-'+kind;
    for(const c of recording(id).chapters)assert.ok(lesson.includes('?command='+id+'&amp;v=class4#'+c.id+'"'));
  }
  for(const {id,kind,part} of boardPractice){
    assert.ok(commands.some(c=>c.id===id));
    assert.ok(recording('board-'+kind).chapters.some(c=>c.id==='part-'+part));
  }
  const steps=[...lesson.matchAll(/\?command=([\w-]+)&amp;v=class4#step-(\d+)/g)];
  assert.ok(steps.length>=9);
  for(const [,id,n] of steps)assert.ok(frames(id)[Number(n)-1],id+' '+n);
  assert.equal(frames('block-editor')[11].mouse,'double-left');
  assert.equal(frames('plot-model')[15].title,'פותחים תצוגה מקדימה');
});
