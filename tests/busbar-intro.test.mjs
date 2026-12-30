import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {chapters,exercises,checks,lessonRows} from '../assets/busbar-intro.mjs';
import {art,scan,cue} from '../assets/busbar-visuals.mjs';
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

test('summer Q3 in class 9 follows the shared full formulas and their intermediate values',()=>{
  const {parts}=documents[1];
  for(const chapter of chapters.filter(c=>c.number===2)){
    const {rows}=lessonRows(chapter,parts);
    const math=rows.flatMap(r=>r.math);
    for(const expression of parts[chapter.letter].lines)
      assert.ok(math.includes(expression),chapter.key+' '+expression);
    if(chapter.letter==='א'){
      const resistance=rows.filter(r=>r.math.includes(String.raw`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`));
      assert.equal(resistance.length,2);
      assert.ok(resistance.every(r=>r.source.includes('פברואר 2026 · עמ׳ 8')));
      assert.ok(rows.filter(r=>r.math.includes(String.raw`X_l=x_0\cdot l`)).every(r=>r.source.includes('עמ׳ 13')));
      assert.ok(math.includes(String.raw`Z_{AB}\approx\frac{10.057471+j5.600}{2}`));
    }
    if(chapter.letter==='ב')assert.doesNotMatch(math.join(' '),/1\.1\\cdot\s*27\.3/);
    if(chapter.letter==='ג')assert.doesNotMatch(math.join(' '),/1\.1\\cdot/);
  }
  const changed={...parts,ג:{lines:parts.ג.lines.map(s=>s.replace('28.123090','29.010203'))}};
  const {rows}=lessonRows(chapters.at(-1),changed);
  assert.equal(rows.flatMap(r=>r.math).filter(s=>s.includes('29.010203')).length,2);
});

test('lesson 9 part 3 keeps the full formulas at the spoken steps and delays results',()=>{
  const fromBank=Object.values(documents[1].parts).flatMap(p=>p.lines);
  for(const [at,page,first] of [
    [244,11,0],[359.9,8,11],[365.5,8,13],[384.3,13,16],
    [397.3,8,35],[431.9,13,40],[438.2,8,27],[495.6,11,60],
    [596.6,11,69],[625.1,11,73],[757.2,13,85],[762.1,13,87],
    [798.7,14,89],[805.6,14,92],[836.4,14,95],[844.2,14,100],[850.1,14,101]
  ]){
    const [,kind,phase,title,note,formula,source]=cue(2,at);
    assert.equal(source.page,page,title);
    assert.ok(formula.includes(fromBank[first]),at+' '+formula);
  }
  assert.match(cue(2,374.8)[4],/נמוך מעט/);
  assert.match(cue(2,762.1)[4],/עיגול כלפי מעלה/);
  for(const [at,answer] of [[503.3,'12.04'],[596.6,'30.03'],[762.1,'17.88'],[805.6,'28.12'],[850.1,'117.18']])
    assert.ok(![...cue(2,at).slice(3,6),art(2,at,8)].join(' ').includes(answer),String(at));
});
