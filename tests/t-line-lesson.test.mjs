import test from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,checks,exercises,lessonRows} from '../assets/t-line-intro.mjs';
import {visualMarkup} from '../assets/t-line-visuals.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs?v=tline1';
import {read,id,question,parts,route} from './fixtures/t-line.mjs';

// One visual for each stop, in the order in which the student encounters it.
const scenes={
  א:{
    start:'scanDemand scanOrigin scanTask bank00 bank01',
    series:'scanLength scanMaterial series scanX series series',
    center:'scanC series series bank11 series toggleRight'
  },
  ב:{
    load:'scanExact scanDemand phasor scanDemand phasor phasor',
    right:'bank10 add add add phasor',
    cap:'toggleCap series phasor phasor',
    junction:'bank11 add add add phasor',
    left:'toggleLeft add add add phasor turn',
    factor:'bank20 bank21 phasor compare'
  },
  ג:{
    origin:'scanOrigin turn turn turn',
    drawing:'diagram diagram diagram diagram toggleZoom diagram toggleWhole'
  },
  ד:{
    power:'scanPower bank12 phasor triangle',
    balance:'triangle triangle triangle loss loss'
  }
};
const byKey=Object.fromEntries(chapters.map(ch=>[ch.key,lessonRows(ch,parts).rows]));
const all=Object.values(byKey).flat();
test('Summer A Q4 links to the written solution and the narrated player',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.ok(globalThis.studySearch.destinations('קריינות קיץ 2026 מועד א שאלה '+id.split('-').at(-1),topics,null,examLessons,examResources).some(x=>x.href===route+'?lesson=1'));
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.deepEqual(question.original,[{page:5,width:1770,height:1015}]);
  assert.equal(question.topic,'networks');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources)[0]?.href;
  for(const q of ['קייץ מועד א 2026 שאלה 4','שאלה 4 קיץ 2026 א','מודל T','דיאגרמת מתחים','מתח האמצע','הספק מדומה במקור'])
    assert.equal(find(q),route,q);
  assert.equal(find('שיעור פרטי 4'),'#/power-systems/4/first-steps');
  assert.equal(find('קיץ 2026 מועד ב שאלה 4'),'#/exams/2026/summer-b/4');
  assert.ok(read('exams/2026/summer-a/4/index.html').includes(route+'"'));
});
test('the 4 exam parts are taught in order and only their final chapters expose the shared answers',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  assert.equal(all.length,67);
  for(const {key,letter} of chapters){
    const rows=byKey[key];
    assert.equal(rows.map(row=>row.view).join(' '),scenes[letter][key]);
    assert.equal(!rows.at(-1).result,Object.keys(scenes[letter]).at(-1)===key);
    assert.ok(checks[key]?.length===5 && [0,1].includes(checks[key][3]));
    for(const {label,note,math,source} of rows){
      assert.ok(label&&note&&source);
      for(const eq of math){
        assert.doesNotMatch(eq,/NaN|undefined|Infinity|textcolor/);
        katex.renderToString(eq,{throwOnError:true,displayMode:true});
      }
    }
  }
});

test('original scan crops, all seven shared diagrams and active views of both shared figures are reachable',()=>{
  const image={getAttribute:key=>({src:'q4-p5.webp',...question.original[0]})[key]};
  assert.equal(question.solution.match(/<figure[^>]*data-study-view=/g).length,2);
  for(const row of all){
    if(row.view.startsWith('toggle'))continue;
    const markup=visualMarkup(row,image,exercises[0]);
    assert.match(markup,/<svg/);
    assert.doesNotMatch(markup,/NaN|undefined|Infinity/);
    if(row.view.startsWith('scan'))assert.match(markup,/q4-p5\.webp/);
  }
  summerA26.get(id).forEach((concept,i)=>concept.states.forEach((state,j)=>{
    const source=all.find(row=>row.view==='bank'+i+j);
    assert.equal(visualMarkup(source,image,exercises[0]),state.art);
  }));
  assert.deepEqual(all.filter(r=>r.view.startsWith('toggle')).map(r=>r.view),
    ['toggleRight','toggleCap','toggleLeft','toggleZoom','toggleWhole']);
});

test('T model keeps two different currents, accurate vector sums and a shared line-voltage reference',()=>{
  const math=key=>byKey[key].flatMap(r=>r.math).join(' ');
  const stages=(key,view)=>byKey[key].filter(r=>r.view===view).map(r=>r.data.stage);
  assert.deepEqual(stages('series','series'),['r','x','split']);
  assert.ok(math('series').includes(String.raw`\frac{R}{2}+j\frac{X}{2}`));
  assert.ok(math('center').includes(String.raw`3.75\cdot10^{-6}`));
  assert.equal(byKey.cap[2].data.deg-byKey.cap[2].data.refDeg,90);
  assert.ok(math('right').includes('V_m=V_r+Z_h I_r'));
  assert.ok(math('left').includes('V_s=V_m+Z_h I_s'));
  const fromPolar=([x,y])=>Math.hypot(x,y);
  for(const key of ['right','junction','left']){
    assert.deepEqual(stages(key,'add'),['base','offset','sum']);
    const {start,extra}=byKey[key].find(r=>r.data?.stage==='sum').data;
    const sum=start.map((v,i)=>v+extra[i]);
    const target=byKey[key].find(r=>r.view==='phasor').data.mag;
    assert.ok(Math.abs(fromPolar(sum)-target)<0.00002);
  }
  assert.equal(byKey.factor[2].data.ref,'Vs');
  assert.equal((byKey.factor[2].data.refDeg-byKey.factor[2].data.deg).toFixed(4),'35.8549');
  assert.deepEqual(stages('origin','turn'),['phase','line','reset']);
  assert.deepEqual(stages('drawing','diagram'),['r','right','right','left','sum']);
  const {right,left,r}=byKey.drawing.at(-2).data;
  assert.equal((r+right[0]+left[0]).toFixed(3),'24.366');
  assert.equal((right[1]+left[1]).toFixed(3),'1.847');
  assert.equal(byKey.factor.at(-1).data.lead,21.37);
  assert.match(byKey.factor.at(-1).more,/323\.80 A/);
  assert.deepEqual(stages('balance','triangle'),['p','q','s']);
  assert.match(byKey.balance[2].more,/261\.81\+160\.56i/);
  assert.deepEqual(byKey.balance.at(-1).data,{source:10.536,load:10,loss:0.536});
});

test('a bank correction overrides extra digits in both a worked step and its drawing',()=>{
  const changed={...parts,ב:{...parts.ב,lines:parts.ב.lines.map(eq=>eq.replace('704.14','704.32'))}};
  const rows=lessonRows(chapters.find(c=>c.key==='right'),changed).rows;
  assert.equal(rows[3].data.extra[0],704.32);
  assert.ok(rows[3].math.some(eq=>eq.includes('704.32')));
});
