import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {cashExample,extraDiagram} from '../assets/payback-visuals.mjs';
import {chapters,exercises,lessonRows,fixedSteps,checks,yearData} from '../assets/payback-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=ring3';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons}=JSON.parse(read('content/catalog.json'));
const [,,,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-5';
const route='#/exams/2026/summer-b/5?lesson=1';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
const table=[...question.solution.matchAll(/<tr><td>(.*?)<\/td><\/tr>/g)].map(m=>m[1].split('</td><td>').map(v=>v.replace(/<[^>]+>/g,'')));
parts.א.node={querySelector:()=>({rows:table.map(row=>({cells:row.map(textContent=>({textContent}))}))})};

const scenes={
  א:{
    graph:'scanGraph scanHeight scanWidth bank00',widths:'scanThird scanFirst thirdWidth bank01 periods',
    hours:'scanPF area sameRatio ratios bank10 sumLoad',squared:'oneHour square bank11 secondLoss sumLoss',
    compare:'toggle0 toggle1 pair'
  },
  ב:{wire:'scanCable resistivity wireR three',heat:'peakHeat convert lossHours annualHeat',
    energy:'scanSupply flow unknown volts peakLoad loadEnergy bank12'},
  ג:{cost:'scanMoney expenses costTotal balance',saving:'scanRate bank20 savingFlow bank21',
    current:'scanCap scaled equation multiply divide root',check:'bank22 tryCurrent net'},
  ד:{active:'supply active bank30 cancel',factor:'limit isolate bank31',modes:'fixed profiles bank32'}
};
test('capacitor payback lookup opens the original question 5 and leaves class 5 and other sittings independent',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:6,width:1071,height:1279}]);
  assert.equal(question.topic,'economics');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons).map(r=>r.href);
  for(const q of ['החזר השקעה בקבלים','זמן הפסדים מקסימלי','תרגיל 5 קייץ מועד ב 2026','שיעור פרטי שאלה 5 קיץ 2026 ב']){
    assert.equal(find(q)[0],route,q);
  }
  assert.equal(find('שיעור פרטי 5')[0],'#/power-systems/5/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 5').includes(route));
  assert.ok(read('exams/2026/summer-b/5/index.html').includes(route));
  for(const n of [1,2,3,4,6])assert.ok(!read('exams/2026/summer-b/'+n+'/index.html').includes(route));
});
test('all four worked answers use their own chapter, shared diagrams, manual checks and a collapsed fixed-bank alternative',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.ok([0,1].includes(checks[ch.key][3])&&checks[ch.key][4]);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!items.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    return items;
  });
  assert.equal(steps.length,65);
  const extra=fixedSteps(parts.ד);
  assert.equal(extra.length,4);
  for(const row of extra)assert.match(extraDiagram(row.view),/role="img"/);
  const last=lessonRows(chapters.at(-1),parts,f=>katex.renderToString(f)).rows.at(-1);
  assert.equal(last.more.match(/<details class="nt-supplement">/g).length,5);
  assert.doesNotMatch(last.more,/<details[^>]* open/);
  for(const {label,note,math,source,view} of [...steps,...extra]){
    assert.ok(label && note && source && view);
    for(const s of math){
      assert.doesNotMatch(s,/undefined|NaN|textcolor/);
      katex.renderToString(s,{throwOnError:true,displayMode:true});
    }
  }
  summerB26.get(id).forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  assert.match(question.solution,/data-study-view="v0"/);
  assert.match(question.solution,/data-view="v1"/);
  const changed={...parts,ד:{lines:parts.ד.lines.map(l=>l.replace('0.936','0.93599'))}};
  assert.ok(lessonRows(chapters.at(-2),changed).rows.at(-1).math[0].includes('0.93599'));
});
test('annual widths, both equivalent times, consumption, full precision payback and the two switching assumptions',()=>{
  const year=yearData(table);
  assert.deepEqual(year.map(p=>p.duration),[2000,1000,2500,3260]);
  assert.deepEqual(year.map(p=>p.current),[200,170,140,100]);
  const sum=f=>year.reduce((n,p)=>n+f(p)*p.duration,0);
  const tv=sum(p=>p.current/200),tm=sum(p=>(p.current/200)**2);
  assert.deepEqual([sum(()=>1),tv,tm],[8760,6230,4762.5]);
  const r=200/(34*70),loss=sum(p=>3*r*p.current**2/1000);
  const load=sum(p=>Math.sqrt(3)*.4*p.current*.8);
  const saving=10000*(1+10/100)/.85,after=loss-saving;
  const peak=Math.sqrt(after*1000/(3*r*tm));
  const cash=cashExample(year,parts);
  assert.deepEqual(cash.options.map(p=>Math.round(p.net-cash.price)),[2037,0,-3244]);
  assert.ok(Math.abs(cash.options[1].current-peak)<1e-9);
  const A=sum(()=>1),B=-1.2*sum(p=>p.current),C=saving*1000/(3*r);
  const [low,high]=[-1,1].map(s=>(-B+s*Math.sqrt(B**2-4*A*C))/(2*A));
  assert.ok(low<60 && high>120);
  const fixed=i=>Math.hypot(.8*i,.6*i-low);
  assert.ok(Math.abs(loss-sum(p=>3*r*fixed(p.current)**2/1000)-saving)<1e-8);
  const steps=chapters.flatMap(rows);
  const math=[...steps,...fixedSteps(parts.ד)].flatMap(s=>s.math).join(' ');
  for(const [v,digits] of [[tv,0],[tm,1],[r,7],[load,1],[loss,2],[loss+load,1],[saving,2],
    [after,2],[peak,2],[160/peak,3],[C,2],[low,3],[high,2],[fixed(200),2],[160/fixed(200),3]]){
    assert.ok(math.includes(v.toFixed(digits)),String(v));
  }
  assert.ok(math.includes(String.raw`T_V=\frac{W_{ya}}{P_{\max}}`));
  assert.ok(math.includes(String.raw`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}`));
  assert.ok(math.includes(String.raw`\frac{10}{100}`));
  assert.match(steps.find(s=>s.view==='unknown').note,/המתח חסר/);
  assert.ok(steps.findIndex(s=>s.view==='volts')>steps.findIndex(s=>s.view==='unknown'));
  assert.match(steps.find(s=>s.view==='scanCap').note,/מניחים קיזוז מדורג/);
});
