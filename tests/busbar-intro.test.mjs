import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {chapters,exercises,checks,lessonRows} from '../assets/busbar-intro.mjs';
import {art,scan} from '../assets/busbar-visuals.mjs';
const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const documents=exercises.map(({id})=>{
  const [year,term,round,num]=id.split('-');
  const q=JSON.parse(read('content/exams/'+year+'/'+term+'-'+round+'.json')).find(q=>q.number===Number(num));
  const image={src:id,getAttribute:key=>q.original[0][key]};
  const parts=Object.fromEntries(q.solution.split('class="worked-part"').slice(1).map(s=>{
    const letter=s.match(/<summary>(.)/)[1];
    const lines=[...s.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&lt;','<').replaceAll('&amp;','&').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
    return [letter,{lines}];
  }));
  return {parts,image};
});
test('two class exercises in order, every section of both originals and an optional check',()=>{
  const lesson=read('content/power-systems/lesson-09.html');
  assert.deepEqual(exercises.map(e=>e.id),['2023-spring-b-2','2026-summer-a-3']);
  assert.match(lesson,/data-busbar-intro/);
  assert.match(read('assets/app.js'),/openBusbarIntro/);
  assert.deepEqual([...lesson.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),exercises.map(e=>e.id));
  for(const {id,number} of exercises){
    assert.deepEqual(chapters.filter(c=>c.id===id).map(c=>c.letter),Object.keys(documents[number-1].parts));
  }
});
for(const c of chapters)test('shared diagram, original scan and formulas for '+c.key,()=>{
  const {parts,image}=documents[c.number-1];
  const {rows}=lessonRows(c,parts);
  assert.ok(checks[c.key]?.length===5);
  assert.ok(rows.some(r=>r.focus));
  assert.ok(rows.length>=4);
  let moving=0;
  for(const row of rows){
    assert.ok(row.note&&row.source&&row.label);
    assert.doesNotMatch(row.label+row.note,/לשמע|בשמע|undefined/);
    for(const f of row.math)katex.renderToString(f,{throwOnError:true,strict:'ignore'});
    const still=art(c.number,row.at,4);
    assert.match(still,/<(?:path|rect|circle)/);
    assert.doesNotMatch(still,/NaN|undefined|Infinity/);
    if(art(c.number,row.at,0)!==still)moving++;
    if(row.focus)assert.match(scan(image,row.focus,row.label),/<rect /);
  }
  assert.ok(moving>0||new Set(rows.map(r=>r.view)).size>=4);
});
test('class results keep peak demand, per-phase sharing and a single voltage factor',()=>{
  const P=[13*10.5*.85,8*8*.85,30],sum=a=>a.reduce((s,v)=>s+v,0);
  const Q=P.map((p,i)=>p*Math.tan(Math.acos([.88,.86,.85][i])));
  const load=1e3*Math.hypot(sum(P),sum(Q))/(Math.sqrt(3)*400);
  assert.equal(load.toFixed(2),'332.45');
  const k=1.1*400/Math.sqrt(3);
  assert.equal((1000*k/Math.hypot(28,6)*Math.sqrt(3)/176).toFixed(2),'87.30');
  const Z=400/Math.sqrt(3)/27.3,phi=85*Math.PI/180;
  const R=Z*Math.cos(phi)+70000/(58*2*120)+30000/(58*50);
  const X=Z*Math.sin(phi)+.08*(70/2+30);
  const current=k/Math.hypot(R,X);
  assert.equal(current.toFixed(2),'12.04');
  assert.equal((current/2).toFixed(2),'6.02');
  const force=1.76*(Math.sqrt(2)*current*1.05)**2*50/(10*100);
  assert.equal((force*50/(12*(1**2*6/6))).toFixed(2),'117.18');
});
