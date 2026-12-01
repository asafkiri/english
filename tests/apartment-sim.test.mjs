import test from 'node:test';
import assert from 'node:assert/strict';
import {frames,chapters,openings} from '../assets/apartment-sim/timeline.mjs';

test('typed coordinates remain previews until Enter, and all earlier snapshots remain retrievable',()=>{
  const typed=frames.findIndex(f=>f.typed==='@700,600');
  assert.ok(typed>0);
  assert.equal(frames[typed].scene.length,0);
  assert.equal(frames[typed+1].keys,'Enter');
  assert.deepEqual(frames[typed+1].scene[0].b,[700,600]);
  assert.equal(frames[0].scene.length,0);
  assert.deepEqual(chapters.map(c=>frames[c.at].section),chapters.map(c=>c.name));
  const at=new Set(chapters.map(c=>c.at));
  for(let i=1;i<frames.length;i++)if(frames[i].section!==frames[i-1].section)assert.ok(at.has(i));
  for(const frame of frames){
    assert.ok(frame.title&&frame.detail);
    const ids=new Set(frame.scene.map(s=>s.id));
    for(const id of [...frame.recent||[],...frame.selected||[]])assert.ok(ids.has(id),id);
  }
});

test('the final apartment has the seven window spans and five correctly handed and sized doors of page 19',()=>{
  const {scene}=frames.at(-1);
  const windows=scene.filter(s=>s.color==='window');
  assert.equal(windows.length,28);
  for(const [,side,start,end] of openings.slice(1)){
    const horizontal=side==='top';
    const rails=windows.filter(s=>horizontal?s.a[1]===s.b[1]&&s.a[0]===start&&s.b[0]===end:
      s.a[0]===s.b[0]&&(side==='left'?s.a[0]<=20:s.a[0]>=680)&&s.a[1]===start&&s.b[1]===end);
    assert.equal(rails.length,4);
  }
  const actual=scene.filter(s=>s.type==='arc').map(s=>[s.c,s.a,s.b,s.cw]);
  assert.deepEqual(actual,[
    [[265,20],[345,20],[265,100],false],
    [[190,35],[190,105],[120,35],false],
    [[190,265],[190,195],[120,265],true],
    [[410,195],[410,265],[480,195],true],
    [[410,155],[410,85],[480,155],false]
  ]);
  assert.equal(scene.filter(s=>s.color==='door').length,20);
  assert.ok(scene.every(s=>s.a[0]<=750&&s.b[0]<=750),'temporary door prototypes were removed');
  for(const [at,total] of [[650,700],[-50,700],[750,600]]){
    const isRight=at===750;
    const dims=scene.filter(s=>s.type==='dim'&&s.at===at&&s.orientation===(isRight?'v':'h'));
    const axis=isRight?1:0;
    assert.equal(dims.reduce((sum,s)=>sum+Math.abs(s.b[axis]-s.a[axis]),0),total);
  }
});
