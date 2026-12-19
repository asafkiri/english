import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,exercises,checks,lessonRows} from '../assets/buried-cable-intro.mjs';
import {visualMarkup} from '../assets/buried-cable-visuals.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const id='2026-summer-a-6',route='#/exams/2026/summer-a/6';
const q=JSON.parse(read('content/exams/2026/summer-a.json')).find(q=>q.number===6);
const image={getAttribute:()=> 'content/exams/2026/originals/summer-a/q6-p7.webp'};

// Adapt the published solution to the parts read by the existing guided player.
const parts=Object.fromEntries(q.solution.split('<details class="worked-part">').slice(1).map(section=>{
  const lines=[...section.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,eq])=>
    eq.replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1').replaceAll('&lt;','<'));
  const tables=[...section.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([,body])=>({
    closest:()=>null,querySelectorAll:()=>[...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([,tr])=>({
      cells:[...tr.matchAll(/<td>(.*?)<\/td>/gs)].map(([,td])=>({textContent:td.replace(/<[^>]*>/g,'')}))
    }))
  }));
  const note=section.match(/<details [^>]*data-copper-reference[^>]*>.*?<\/details>/s)?.[0];
  return [section.match(/<summary>(.)/)[1],{lines,node:{
    querySelectorAll:s=>s==='table'?tables:[],
    querySelector:s=>s==='[data-copper-reference]'&&note?{outerHTML:note}:null
  }}];
}));
const groups=chapters.map(ch=>lessonRows(ch,parts).rows);
const rows=groups.flat(),byView=Object.fromEntries(rows.map(step=>[step.view,step]));
const art=view=>visualMarkup(byView[view],image,chapters[0]);

test('Summer A Q6 links to the written solution and the narrated player',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  assert.deepEqual(exercises.map(x=>x.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.ok(globalThis.studySearch.destinations('קריינות קיץ 2026 מועד א שאלה '+id.split('-').at(-1),topics,null,examLessons,examResources).some(x=>x.href===route+'?lesson=1'));
  assert.ok(read('exams/2026/summer-a/6/index.html').includes(route+'"'));
  const find=s=>globalThis.studySearch.destinations(s,topics,null,examLessons,examResources)[0]?.href;
  for(const term of ['קייץ מועד א 2026 שאלה 6','קיץ 2026 א שאלה 6','כבלים טמונים באדמה','טבלה 90.6','שיטה ל״א','ריבית ופחת'])
    assert.equal(find(term),route,term);
  assert.equal(find('טבלה 90.5'),'#/exams/2026/summer-b/6');
  assert.equal(find('קיץ 2026 מועד ב שאלה 6'),'#/exams/2026/summer-b/6');
  assert.equal(find('שיעור פרטי 6'),'#/power-systems/6/first-steps');
});

test('Q6 has a check in every chapter, with shared results only at the three section boundaries',()=>{
  assert.equal(rows.length,57);
  assert.equal(Object.keys(byView).length,rows.length);
  assert.deepEqual(groups.map(r=>r.length),[5,4,4,5,4,4,7,4,3,5,4,6,2]);
  for(const [letter,ids] of Object.entries({א:'start method three choose limit hot drop',ב:'resistance loss',ג:'purchase time energy compare'})){
    const part=chapters.filter(c=>c.letter===letter);
    assert.equal(part.map(c=>c.key).join(' '),ids);
    assert.deepEqual(part.filter(c=>!groups[chapters.indexOf(c)].at(-1).result),[part.at(-1)]);
  }
  for(const {key} of chapters){
    const [question,a,b,correct,feedback]=checks[key];
    assert.ok(question&&a&&b&&a!==b&&[0,1].includes(correct)&&feedback,key);
  }
  for(const row of rows){
    assert.ok(row.source&&row.label&&row.note,row.view);
    assert.doesNotMatch(row.note+row.math.join(' '),/NaN|undefined|Infinity/);
    for(const expr of row.math)katex.renderToString(expr,{throwOnError:true,strict:'ignore'});
    if(!row.view.startsWith('toggle')){
      const drawing=art(row.view);
      assert.match(drawing,/<svg /);
      assert.doesNotMatch(drawing,/NaN|undefined|Infinity/);
    }
  }
  assert.ok(q.solution.includes(byView.toggle90.more));
  assert.match(byView.toggle90.more,/1\/57/);
  assert.match(byView.toggle20.math[0],/C_\{20\}=54000\+18124=72124/);
  assert.match(byView.toggle90.math[0],/C_\{90\}=54000\+23110=77110/);
});

test('original scan, exact bank states and adjacent correction cells remain visible in the right steps',()=>{
  for(const [group,concept] of summerA26.get(id).entries())for(const [state,s] of concept.states.entries())
    assert.equal(art('bank'+group+state),s.art);
  const scans=rows.filter(r=>r.view.startsWith('scan'));
  assert.equal(scans.length,13);
  for(const {view} of scans){
    const html=art(view);
    assert.ok(html.includes(image.getAttribute('src')));
    assert.match(html,/<rect /);
    for(const [,x,y,w,h] of html.matchAll(/viewBox="(\d+) (\d+) (\d+) (\d+)"/g)){
      assert.ok(+x + +w <= q.original[0].width && +y + +h <= q.original[0].height);
    }
  }
  for(const [key,value] of Object.entries({soilTemp:'0.96',soilK:'1.00',grouping3:'0.65',grouping4:'0.60'}))
    assert.ok(art(key).includes('class="en-hit">'+value+'</td>'));
  assert.equal((art('singleR').match(/M20 \d+H340/g)||[]).length,4);
});

test('values passed to graphics and formulas stay paired with the worked solution',()=>{
  const d=byView.phases.data;
  const expected={amps:800,count:4,each:200,length:150,km:.15,metres:600,thermal:2.5,soil:35,insulation:90,
    area:300,base:368,low:326,capSmall:751.1,cap3:688.9,cap4:847.87,kg3:.65,kg4:.60,target:347.22,
    pf:.92,x:.08,conductivity:58,volts:400,limit:20,drop:5.13,percent:1.28,alpha:.00393,kR:1.2751,
    single:.008621,R20:.00215517,R90:.00274806,p20:4.138,p90:5.276,pSingle:1034.5,
    price:900,fixed:54000,rate:10,hours:8760,tariff:.5,e20:36248,e90:46220,bill20:18124,bill90:23110};
  for(const [key,value] of Object.entries(expected))assert.equal(d[key],value,key);
  assert.equal(d.real.toFixed(5),'0.06742');
  assert.equal(d.reactive.toFixed(5),'0.03135');
  assert.match(byView.year.math.join(' '),/T_V=.*T_\{\\max\}=.*8760/);
  assert.match(byView.energy20.math.join(' '),/4\.137931/);
  assert.match(byView.energy90.math.join(' '),/5\.276276/);
  // A corrected bank value must reach the lesson, rather than a second copy.
  const revised={...parts,ב:{...parts.ב,lines:parts.ב.lines.map(eq=>eq.replace('4.138','4.139'))}};
  const changed=lessonRows(chapters.find(ch=>ch.key==='loss'),revised).rows[0];
  assert.equal(changed.data.p20,4.139);
  assert.match(changed.math.join(' '),/4\.139/);
});
