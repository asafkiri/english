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
    eq.replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  const tables=[...section.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([,body])=>({
    closest:()=>null,querySelectorAll:()=>[...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([,tr])=>({
      cells:[...tr.matchAll(/<td>(.*?)<\/td>/gs)].map(([,td])=>({textContent:td.replace(/<[^>]*>/g,'')}))
    }))
  }));
  return [section.match(/<summary>(.)/)[1],{lines,node:{
    querySelectorAll:s=>s==='table'?tables:[]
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
  assert.equal(rows.length,64);
  assert.equal(Object.keys(byView).length,rows.length);
  assert.deepEqual(groups.map(r=>r.length),[5,4,5,5,4,9,8,3,3,5,4,7,2]);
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
  assert.deepEqual(byView.toggle20.math,byView.bank30.math);
  assert.deepEqual(byView.toggle90.math,byView.bank31.math);
  assert.match(byView.toggle20.math.join(' '),/54000\+18442\.11 =72442\.11/);
  assert.match(byView.toggle90.math.join(' '),/54000\+23515\.53 =77515\.53/);
  for(const [letter,part] of Object.entries(parts)){
    const rowsInPart=groups.filter((g,i)=>chapters[i].letter===letter).flatMap(g=>g.flatMap(row=>row.math));
    for(const formula of part.lines)assert.ok(rowsInPart.includes(formula),formula);
  }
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
  for(const [key,value] of Object.entries({soilTemp:'0.96',soilK:'1.00',grouping2:'0.75',grouping3:'0.65',grouping4:'0.60'}))
    assert.ok(art(key).includes('class="en-hit">'+value+'</td>'));
  assert.equal((art('singleR').match(/M20 \d+H340/g)||[]).length,4);
});

test('values passed to graphics and formulas stay paired with the worked solution',()=>{
  const d=byView.phases.data;
  const expected={amps:800,count:4,each:200,length:150,km:.15,metres:600,thermal:2.5,soil:35,insulation:90,
    area:300,base:368,low:326,capSmall:751.104,cap3:688.896,cap4:847.872,kg2:.75,kg3:.65,kg4:.60,target:347.22,
    pf:.92,x:.08,conductivity:57,volts:400,limit:20,drop:5.193832,percent:1.29846,coldDrop:4.424765,coldPercent:1.10619,
    alpha:.00393,kR:1.2751,single:.00877193,R20:.00219298246,R90:.00279627193,singleX:.012,X:.003,
    p20:4.210526,p90:5.368842,pSingle:1052.6316,price:900,fixed:54000,rate:10,hours:8760,tariff:.5,
    e20:36884.210526,e90:47031.056842,bill20:18442.11,bill90:23515.53,total20:72442.11,total90:77515.53};
  for(const [key,value] of Object.entries(expected))assert.equal(d[key],value,key);
  assert.equal(d.real.toFixed(8),'0.00257257');
  assert.equal(d.reactive.toFixed(8),'0.00117576');
  assert.match(byView.energyCheck.math.join(' '),/4\.2105263.*5\.3688421/);
  // A corrected bank value must reach the lesson, rather than a second copy.
  const revised={...parts,ב:{...parts.ב,lines:parts.ב.lines.map(eq=>eq.replace('4.210526','4.210527'))}};
  const changed=lessonRows(chapters.find(ch=>ch.key==='loss'),revised).rows[0];
  assert.equal(changed.data.p20,4.210527);
  assert.match(changed.math.join(' '),/4\.210527/);
});

test('Q6 pairs 800 A with the equivalent R and X in both complete Knapp substitutions',()=>{
  const d=byView.phases.data;
  const formula=String.raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  for(const [view,R,answer] of [['bank12',d.R90,d.drop],['bank13',d.R20,d.coldDrop]]){
    const [knapp,substitution]=byView[view].math;
    assert.equal(knapp,formula);
    assert.ok(substitution.includes(String.raw`\sqrt3\cdot800`));
    assert.ok(substitution.includes(R.toFixed(9)));
    assert.ok(substitution.includes(String.raw`0.003\cdot0.39191836`));
    assert.ok(Math.abs(Math.sqrt(3)*d.amps*(R*d.pf+d.X*Math.sqrt(1-d.pf**2))-answer)<0.000001);
  }
  assert.equal(byView.year.math[0],String.raw`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`);
  for(const temp of [20,90]){
    assert.equal(byView['energy'+temp].math[0],String.raw`\Delta W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}`);
    const R=d.length*(temp===20?1:d.kR)/(d.conductivity*d.count*d.area);
    const energy=3*d.amps**2*R*d.hours/1000;
    assert.equal(+energy.toFixed(6),d['e'+temp]);
    assert.equal(+(d.fixed+energy*d.tariff).toFixed(2),d['total'+temp]);
  }
  assert.doesNotMatch(rows.map(r=>[r.note,...r.math,r.view.startsWith('toggle')?'':art(r.view)].join(' ')).join(' '),
    /1\/58|58 ×|0\.002155|4\.138\s*kW|5\.276\s*kW|72,124|77,110/);
});
