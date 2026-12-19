import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {chapters,exercises,lessonRows} from '../assets/pi-line-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=review26';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-1';
const route='#/exams/2026/summer-b/1';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  const calc=[...part.matchAll(/<span class="calc-conversion"[^>]*><bdi>(.*?)<\/bdi><kbd>.*?<\/kbd><bdi>(.*?)<\/bdi>/g)]
    .map(m=>m.slice(1).map(s=>s.replace(/<[^>]*>/g,'')));
  return [letter,{lines,calc}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
const scenes={
  א:{line:'scanLoad ends scanLine resistance reactance',model:'scanCap bank00 bank01 units admittance branchY'},
  ב:{load:'scanVoltage phase loadSize sign lag',right:'rightNode rightCap bank10 endRight',
    drop:'series dropVector bank11 sentVoltage',left:'leftNode leftCap bank12 endLeft',factor:'bank20 bank21'},
  ג:{volts:'v0-1 v0-2 v0-3',amps:'v1-1 v1-2 v1-3 v2-2 v2-3 vectors review'},
  ד:{ratio:'scanRatio supply bank30',check:'heat loss bank31 compare route'}
};

test('Summer B Q1 links both the recording and written solution',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:2,width:911,height:589}]);
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for (const text of ['מעגל π','מודל פאי','תרגיל 1 קייץ מועד ב 2026','שאלה 1 קיץ 2026 ב']) {
    assert.equal(find(text)[0],route);
  }
  assert.equal(find('קריינות קיץ 2026 מועד ב שאלה 1')[0],route+'?lesson=1');
  assert.equal(find('שיעור פרטי 1')[0],'#/power-systems/1/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 1').includes(route));
  assert.ok(read('exams/2026/summer-b/1/index.html').includes(route+'"'));
  assert.ok(!read('exams/2026/summer-b/2/index.html').includes(route));
});

test('every part has progressive illustrations, shared values and complete equations',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const views=chapters.flatMap(ch=>{
    const steps=rows(ch);
    assert.equal(steps.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    for(const {label,note,math,view,source} of steps){
      assert.ok(label && note && view && source);
      for (const eq of math) {
        assert.doesNotMatch(eq,/undefined|NaN|textcolor/);
        katex.renderToString(eq,{throwOnError:true,displayMode:true});
      }
    }
    return steps.map(s=>s.view);
  });
  assert.equal(views.length,48);
  summerB26.get(id).slice(0,4).forEach((section,i)=>section.states.forEach((_,j)=>assert.ok(views.includes('bank'+i+j))));
  for (const v of ['v0','v1','v2']) {
    const g=question.solution.split('data-layer="'+v+'"')[1].split('</g>')[0];
    assert.equal(g.match(/<path /g).length,3);
  }
  const change=structuredClone(parts);
  change.ב.lines=change.ב.lines.map(s=>s.replace('7107.70','7107.71'));
  const updated=lessonRows(chapters.find(c=>c.key==='drop'),change).rows;
  assert.ok(updated.flatMap(s=>s.math).join(' ').includes('7107.71'));
});

test('line, local shunts, complex drop and sending quantities agree before rounding',()=>{
  const r=75*.234,x=75*.4,y=2*Math.PI*50*.008e-6*75/2;
  const vr=155000/Math.sqrt(3),ir=65e6/(3*vr),phi=Math.acos(.86);
  const a=ir*Math.cos(phi),b=-ir*Math.sin(phi)+y*vr;
  const dv=[r*a-x*b,x*a+r*b],v=[vr+dv[0],dv[1]],i=[a-y*v[1],b+y*v[0]];
  const u=Math.sqrt(3)*Math.hypot(...v),current=Math.hypot(...i);
  const angle=([re,im])=>Math.atan2(im,re);
  const pf=Math.cos(angle(v)-angle(i)),s=Math.sqrt(3)*u*current/1e6;
  const p=65*.86,loss=3*(a*a+b*b)*r/1e6;
  assert.ok(Math.abs(s*pf-(p+loss))<1e-10);
  const math=chapters.flatMap(rows).flatMap(s=>s.math).join(' ');
  for(const [value,digits] of [[r,2],[1/y,0],[y*vr,3],[Math.hypot(a,b),2],[dv[0],2],[dv[1],2],
    [v[0],2],[v[1],2],[i[0],3],[-i[1],3],[u/1000,3],[current,2],[pf,4],[s,3],
    [6500/s,2],[loss,2],[100*p/(p+loss),2]])assert.ok(math.includes(value.toFixed(digits)),String(value));
  const answer=rows(chapters.find(c=>c.key==='ratio')).at(-1).math.join('');
  assert.match(answer,/100\\frac\{65\}\{67\.672\}=96\.05\\%/);
  assert.doesNotMatch(answer,/94\.94/);
});
