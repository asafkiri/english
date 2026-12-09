import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {thirdLesson} from '../assets/apartment-sim/third-lesson.mjs';
import {recording} from '../assets/apartment-sim/commands.mjs';
import {frames,chapters} from '../assets/apartment-sim/timeline.mjs';
import {shape} from '../assets/apartment-sim/geometry.mjs';
import {openings,plan} from '../tools/lesson-three-plan.mjs';

const read=file=>readFileSync(new URL('../content/'+file,import.meta.url),'utf8');
const html=read('technical-drawing/lesson-03.html');
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
const links=[...html.matchAll(/href="assets\/apartment-sim\/index.html([^"]*)"/g)].map(m=>new URL('https://example.org/'+m[1]));
const exercises=['align-window','fit-door','car-long','room-text'];
test('All twelve opening numbers and cutting links follow the current final apartment drawing',()=>{
  assert.ok(html.includes('<!-- plan:start -->\n'+plan()+'\n<!-- plan:end -->'));
  assert.equal(openings.length,12);
  assert.equal(openings.filter(o=>o[3].startsWith('door-')).length,5);
  const marks=frames.map(f=>f.landmark).filter(Boolean);
  assert.equal(marks.length,new Set(marks).size);
  for(const [,,cut,place] of openings){
    const start=frames.find(f=>f.landmark==='cut-'+cut);
    assert.equal(start.tool,'Line',cut);
    const i=frames.findIndex(f=>f.landmark===place);
    // The first example of each door size starts with a five-step measurement.
    assert.ok(i>=0&&frames.slice(i,i+6).some(f=>f.tool==='Insert'),place);
    assert.equal(plan().split('#'+place+'"').length,3,place);
  }
});
test('Every exercise, command, chapter and named apartment link has a destination',()=>{
  const known=new Set([...chapters.map(c=>c.id),...frames.flatMap(f=>[f.landmark,f.bookmark]),
    'junction-cuts','transfer','windows','doors','fonts','text','properties','library','units','car','new-block','examples']);
  assert.deepEqual(new Set(links.map(l=>l.searchParams.get('exercise')).filter(Boolean)),new Set(exercises));
  for(const link of links){
    const id=link.searchParams.get('exercise'),cmd=link.searchParams.get('command'),key=link.hash.slice(1);
    if(id)assert.ok(thirdLesson(id)?.chapters.some(c=>c.id===(key||'start')),link.href);
    else if(cmd){
      const clip=recording(cmd);
      assert.ok(clip?.frames.length,cmd);
      if(key)assert.ok(clip.frames[Number(key.slice(5))-1],link.href);
    }else if(key.startsWith('tool-'))assert.ok(frames.some(f=>f.tool===key.slice(5)&&f.target==='tool'),key);
    else if(key)assert.ok(known.has(key),key);
  }
});
test('Lesson navigation, quiz explanations, visual timestamps and catalog agree',()=>{
  assert.equal(new Set(ids).size,ids.length);
  for(const [,ref] of html.matchAll(/href="#([^"/]+)"/g))assert.ok(ids.includes(ref),ref);
  const quiz=JSON.parse(html.match(/id="quiz-data">([\s\S]*?)<\/script>/)[1]);
  assert.equal(quiz.length,24);
  for(const q of quiz)assert.ok(ids.includes(q.ref)&&q.explain&&typeof q.a==='boolean',q.q);
  const times=[...html.matchAll(/<bdi>(\d\d:\d\d:\d\d)<\/bdi>/g)].map(m=>m[1]);
  assert.equal(times.length,14);assert.deepEqual(times,[...new Set(times)].sort());
  const catalog=read('catalog.json');
  assert.match(catalog,/"date": "2026-11-24",\s*"topicsLine":[^}]*"file": "content\/technical-drawing\/lesson-03.html"/);
  for(const [,ref] of catalog.matchAll(/"technical-drawing\/3\/([^"]+)"/g))assert.ok(ids.includes(ref),ref);
});
test('Every new action has a camera, instructions and renderable geometry, with a separate confirmation after numeric entry',()=>{
  assert.equal(thirdLesson('unknown'),null);
  for(const name of exercises){
    const {frames,chapters,info}=thirdLesson(name);
    assert.ok(ids.includes(info.lesson),name);
    assert.equal(chapters.at(-1).at,frames.length-1);
    for(const [i,f] of frames.entries()){
      assert.ok(f.title&&f.detail&&f.camera.every(Number.isFinite)&&f.camera[2]>0&&f.camera[3]>0,name+' '+i);
      for(const g of [...f.scene,...(f.preview||[])])assert.doesNotMatch(shape(g,'black',1),/NaN|undefined|Infinity/);
      if(f.typed)assert.equal(frames[i+1].keys,'Enter');
    }
  }
});
test('ALIGN maps the horizontal bottom edge onto the right jamb only after the two pairs and the scale choice',()=>{
  const {frames,info}=thirdLesson('align-window');
  const pairs=frames.find(f=>f.prompt.startsWith('Specify third source'));
  assert.deepEqual(pairs.pins,[[-206,70],[20,0],[-56,70],[20,150]]);
  const i=frames.findIndex(f=>f.option==='No');
  assert.equal(frames[i-2].keys,'Enter');assert.match(frames[i-1].prompt,/Scale objects/);
  assert.ok(frames.slice(0,i).every(f=>f.scene.at(-1).a[0]===-206));
  assert.equal(frames[i].motion.angle,90);
  const parts=info.goal.at(-1).parts;
  assert.deepEqual([parts[0].a,parts[0].b,parts[3].a],[[20,0],[20,150],[0,0]]);
});
test('The jamb is the placement point and the hinge is five units inside the opening',()=>{
  const door=thirdLesson('fit-door').info.goal.at(-1);
  assert.deepEqual(door.a,[0,0]);
  const arc=door.parts.at(-1);
  assert.deepEqual([arc.c,arc.a,arc.b],[[5,0],[85,0],[5,80]]);
});
test('Crossing selections lengthen the car without scaling the wheels and a new insertion uses the tyre base',()=>{
  const {frames,info}=thirdLesson('car-long');
  const wheels=g=>g.parts.filter(p=>p.type==='circle'&&p.r===34).map(p=>p.c);
  assert.deepEqual(wheels(frames[0].scene[0]),[[75,34],[327,34]]);
  assert.deepEqual(frames.filter(f=>f.crossing&&!f.mouse).map(f=>f.crossing[0][0]>f.crossing[1][0]),[true,true,false]);
  assert.deepEqual(info.goal.map(g=>g.a),[[25,0],[25,-205]]);
  assert.deepEqual(info.goal.map(wheels),[[[25,34],[377,34]],[[25,-171],[377,-171]]]);
});
test('Only the second text changes, with separate height and angle updates',()=>{
  const {frames}=thirdLesson('room-text');
  const states=frames.filter(f=>f.scene.length===2).map(f=>f.scene.map(g=>g.size+'@'+g.angle).join(' '));
  assert.deepEqual([...new Set(states)],['30@0 50@90','30@0 100@90','30@0 100@45']);
});
