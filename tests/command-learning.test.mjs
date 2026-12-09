import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../assets/search.js';
import {commands,searchCommands} from '../assets/autocad.mjs';
import {practice,examples,learning,lessonNumbers} from '../assets/command-learning.mjs';
import {recording} from '../assets/apartment-sim/commands.mjs';
import {firstLesson} from '../assets/apartment-sim/first-lesson.mjs';
import {secondLesson} from '../assets/apartment-sim/second-lesson.mjs';
import {thirdLesson} from '../assets/apartment-sim/third-lesson.mjs';
import {frames,chapters,firstJunctionCut} from '../assets/apartment-sim/timeline.mjs';
import {fontChapter} from '../assets/apartment-sim/font-steps.mjs';

const lessons=[null,...[1,2,3].map(n=>readFileSync('content/technical-drawing/lesson-0'+n+'.html','utf8'))];
const ids=commands.map(c=>c.id);
test('Every action has an individual check and jump links for the actual recording',()=>{
  assert.deepEqual([...practice.keys()].sort(),[...ids].sort());
  assert.equal(new Set([...practice.values()].map(p=>p.question)).size,commands.length);
  for(const c of commands){
    const {question,answer,terms}=practice.get(c.id);
    assert.ok(question&&answer&&terms.length&&terms.every(Boolean),c.id);
    const clip=recording(c.id),page=learning(c,commands,clip);
    const expected=clip.chapters.length>1?clip.chapters.map(x=>x.at+1):clip.frames.map((_,i)=>i+1);
    assert.deepEqual([...page.jump.matchAll(/#step-(\d+)/g)].map(m=>+m[1]),expected,c.id);
    if(c.supplement)assert.match(page.note,/משלים/);
    assert.ok(lessonNumbers(c).length,c.id);
  }
});
test('Natural Hebrew requests rank the relevant action first',()=>{
  for(const [q,id] of Object.entries({'איך מאריכים חלון':'stretch','איך מסובבים דלת':'rotate',
    'איך אני מיישר את החלון?':'align','איך מוציאים פריט מהבחירה':'remove-selection',
    'כורסה':'fillet','מכונית':'stretch','זיגזג':'line-relative','Repeat Placement':'repeat-insert'})){
    assert.equal(searchCommands(globalThis.studySearch.norm,q)[0]?.[0],id,q);
  }
});
test('Every linked class exercise and chapter exists, and every exercise has a way in from the folder',()=>{
  const seen=new Set();
  for(const [id,cases] of examples){
    assert.ok(ids.includes(id),id);
    for(const {n,stage} of cases){
      const [exercise,key]=stage.split('#');
      if(exercise){
        const clip=[null,firstLesson,secondLesson,thirdLesson][n](exercise);
        assert.ok(clip&&(!key||clip.chapters.some(c=>c.id===key)),stage);
        assert.ok(lessons[n].includes('?exercise='+exercise),stage);
        seen.add(exercise);
      }else{
        assert.equal(n,'3');
        const ok=frames.some(f=>f.landmark===key||f.bookmark===key||
          (f.target==='tool'&&'tool-'+f.tool===key))||chapters.some(c=>c.id===key)||
          (key==='junction-cuts'&&frames[firstJunctionCut])||
          (key==='fonts'&&chapters.some(c=>c.name===fontChapter))||
          (key==='transfer'&&chapters.some(c=>c.name==='העברת הקירות לטמפלט חשמל'))||
          (key==='examples'&&lessons[3].includes('id="examples"'));
        assert.ok(ok,stage);
      }
    }
  }
  for(const html of lessons.slice(1)){
    for(const [,exercise] of html.matchAll(/\?exercise=([\w-]+)/g))assert.ok(seen.has(exercise),exercise);
    for(const [,id] of html.matchAll(/href="#\/autocad\/([\w-]+)"/g))assert.ok(ids.includes(id),id);
  }
});
test('Typed array and text values are confirmed separately and change the drawing only after Enter',()=>{
  for(const id of ['array','array-polar','properties']){
    const {frames:f}=recording(id);
    const inputs=f.flatMap((step,i)=>/^(?:\d+|A2)$/.test(step.keys)?[i]:[]);
    assert.ok(inputs.length>=2);
    for(const i of inputs){
      assert.equal(f[i+1].keys,'Enter',id);
      assert.deepEqual(f[i].scene,f[i-1].scene,id);
    }
  }
  assert.equal(recording('array').frames.at(-1).scene.length,6);
  const f=recording('properties').frames;
  assert.equal(f.find(x=>x.keys==='A2').scene[0].text,'A1');
  assert.equal(f.at(-1).scene[0].text,'A2');
  assert.equal(f.at(-1).scene[0].size,100);
});
test('Geometric snaps, Undo, repeated blocks and ribbon alignment preserve the intended construction',()=>{
  const end=id=>recording(id).frames.at(-1).scene;
  const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
  const [edge,,normal]=end('perpendicular');
  assert.equal(dot(sub(edge.b,edge.a),sub(normal.b,normal.a)),0);
  const [circle,,tan]=end('tangent'),radius=sub(tan.b,circle.c);
  assert.equal(dot(radius,radius),circle.r**2);
  assert.equal(dot(radius,sub(tan.b,tan.a)),0);
  const line=recording('line-undo').frames;
  assert.ok(line.some((f,i)=>i&&f.scene.length<line[i-1].scene.length));
  assert.deepEqual(line.at(-1).scene.at(-1).b,line.at(-1).scene[0].a);
  const repeat=recording('repeat-insert').frames;
  assert.equal(repeat.at(-1).scene.length,repeat[0].scene.length+2);
  assert.equal(repeat.at(-1).keys,'Esc');
  assert.ok(recording('align').frames.some(f=>f.tool==='Align'&&f.target==='tool'));
  assert.deepEqual(end('align'),thirdLesson('align-window').frames.at(-1).scene);
});
