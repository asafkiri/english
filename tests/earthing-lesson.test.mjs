import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {resistanceCases,diagram,crops} from '../assets/earthing-visuals.mjs';
import {chapters,exercises,lessonRows,checks,earthingData} from '../assets/earthing-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=ring3';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [,,,,,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-7';
const route='#/exams/2026/summer-b/7';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
for(const [i,tbody] of [...question.solution.matchAll(/<tbody>(.*?)<\/tbody>/g)].entries()){
  const data=[...tbody[1].matchAll(/<tr><td>(.*?)<\/td><\/tr>/g)].map(m=>m[1].split('</td><td>').map(v=>v.replace(/<[^>]+>/g,'')));
  parts['אב'[i]].node={querySelector:()=>({rows:data.map(row=>({cells:row.map(textContent=>({textContent}))}))})};
}

const scenes={
  א:{
    star:'scanSupply scanStar scanPhase bank00',
    system:'scanBody scanMetal bank01 scanSplit bank02'
  },
  ב:{
    loads:'scanLoads part1 part2 part3 part4',
    earth:'scanPE part5 part6 part7 part8 part9',
    legend:'scanA bank10 explore'
  },
  ג:{
    paths:'scanGiven bank20 loop0 statute loop1',
    loop:'scanLoop series current touch substitute',
    intuition:'examples bank21 bank22',
    solve:'less multiply expand subtract collect divide',
    limit:'endpoint tryResistance conclusion'
  },
  ד:{
    open:'scanOpen bank11 bank12 tryBreak',
    fault:'bank30 bank31 faultR faultI bank32',
    restore:'time stop restoreBond checkTime',
    tt:'blind ttPath ttLimit ttLoop',
    rcd:'balanced leak bank40 bank41 review'
  }
};
test('Summer B Q7 links to the written solution and recorded player',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:8,width:1080,height:1021}]);
  assert.equal(question.topic,'earthing');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for(const q of ['תרגיל 7 קייץ מועד ב 2026','שאלה 7 קיץ 2026 ב','איפוס ומתח מגע','נתק בחיבור האיפוס']){
    assert.ok([route,route+'?lesson=1'].includes(find(q)[0]),q);
  }
  assert.equal(find('שיעור פרטי 7')[0],'#/power-systems/7/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 7').includes(route));
  assert.ok(read('exams/2026/summer-b/7/index.html').includes(route+'"'));
  for(const n of [1,2,3,4,5,6,8])assert.ok(!read('exams/2026/summer-b/'+n+'/index.html').includes(route));
});
test('the four answers have original illustrations, manual comprehension checks and a complete visual sequence',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.ok([0,1].includes(checks[ch.key][3])&&checks[ch.key][4]);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!items.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    return items;
  });
  assert.equal(steps.length,67);
  for(const {label,note,math,source,view,data} of steps){
    assert.ok(label && note && source && view);
    for(const s of math){
      assert.doesNotMatch(s,/undefined|NaN|textcolor/);
      katex.renderToString(s,{throwOnError:true,displayMode:true});
    }
    if(!crops[view]&&!/^(bank|part|loop|try|explore|blind)/.test(view)){
      const art=diagram(view,label,data);
      assert.match(art,/role="img"/);
      assert.doesNotMatch(art,/undefined|NaN|Infinity/);
    }
  }
  for(const [view,[[x,y,w,h],...marks]] of Object.entries(crops)){
    assert.ok(x>=0 && y>=0 && x+w<=1080 && y+h<=1021);
    for(const [a,b,c,d] of marks)assert.ok(a>=x&&b>=y&&a+c<=x+w&&b+d<=y+h,view);
  }
  summerB26.get(id).forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  assert.ok(summerB26.get(id)[0].check.art.includes('<svg'));
  assert.ok(question.solution.includes('data-view="v1"'));
  const allMath=steps.flatMap(row=>row.math);
  for(const p of [parts.ג,parts.ד])for(const line of p.lines)assert.ok(allMath.includes(line),line);
});
test('the legend follows both tables and draws the incoming bond below the neutral take-off',()=>{
  const {numbers,letters}=earthingData(parts);
  assert.deepEqual(Object.keys(letters),['T','N','C','S']);
  assert.equal(Object.keys(numbers).length,9);
  for(const [n,word] of ['ליפופי','מונה','חד־מופעי','תלת־מופעי','PE','השוואת','מתקן','שיטה','PEN'].entries()){
    assert.ok(numbers[n+1].includes(word),word);
    const step=chapters.flatMap(rows).find(s=>s.view==='part'+(n+1));
    assert.ok(step.label.includes(numbers[n+1].replace(/\.$/,'')));
  }
  const changed={...parts,ב:{node:{querySelector:()=>{
    const table=parts.ב.node.querySelector('table tbody');
    table.rows[8].cells[1].textContent='תיקון במאגר';
    return table;
  }}}};
  assert.match(lessonRows(chapters.find(c=>c.key==='earth'),changed).rows.at(-1).label,/תיקון במאגר/);
  const [crop,cut]=crops.scanA;
  assert.ok(crop[1]<447 && cut[1]>447 && cut[1]<=580 && cut[1]+cut[3]>=580);
});
test('earth-only loop retains an open 50 V boundary and separates fault current from the RCD example',()=>{
  const d=earthingData(parts);
  assert.deepEqual([d.u,d.r0,d.ceiling,d.same],[231,5,50,5]);
  assert.equal(d.limit,250/181);
  const cases=resistanceCases(d);
  assert.deepEqual(cases.map(x=>x.less),[true,true,false,false,false]);
  assert.deepEqual(cases.map(x=>Number(x.v.toFixed(3))),[38.5,49.966,50,50.249,66]);
  assert.ok(cases[2].at && cases[2].name==='250/181');
  for(const [index,s] of cases.entries()){
    assert.ok(Math.abs(s.i*5+s.v-231)<1e-10);
    if(index>0)assert.ok(s.i<cases[index-1].i && s.v>cases[index-1].v);
  }
  const {rows:paths}=lessonRows(chapters.find(c=>c.key==='paths'),parts);
  assert.match(paths.at(-1).result,/דרך הקרקע בלבד/);
  assert.match(d.bound,/\\lt/);
  assert.equal(+d.faultA,231/(5+5));
  assert.equal(+d.faultV,Number(d.faultA)*5);
  assert.equal(+d.product,Number(d.sample)*5);
  assert.ok(Number(d.product)<50 && Number(d.faultV)>50);
});
