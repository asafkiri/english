import test from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,checks,exercises,lessonRows} from '../assets/fault-chain-intro.mjs';
import {visualMarkup} from '../assets/fault-chain-visuals.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs?v=review26';
import {read,id,question,parts,route} from './fixtures/fault-chain.mjs';

// One visual for each stop, in the order in which the student encounters it.
const scenes={
  א:{
    start:'scanFault scanSource bank00 bank01',
    source:'phasor scanSource phasor phasor phasor',
    ab:'scanAB scanMetal scanAB bank00 scanMetal bank01 parallel parallel',
    bc:'add scanBC scanBC scanBC add',
    current:'scanFault scanSource add phasor split'
  },
  ב:{
    rule:'scanLimit bank10 scanLimit bank11',
    boardA:'toggleA compare scanA',
    boardB:'toggleB add compare scanB',
    boardC:'toggleC compare scanC bank11'
  },
  ג:{
    ratio:'add ratio ratio ratio',
    peak:'scanBars phasor peak',
    force:'bank30 bank31 toggleLength force',
    section:'scanBars toggleCross bank21 bank20',
    stress:'scanStress force bank32 stress'
  }
};
const byKey=Object.fromEntries(chapters.map(ch=>[ch.key,lessonRows(ch,parts).rows]));
const all=Object.values(byKey).flat();
test('Summer A Q3 links to the written solution and the narrated player',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.ok(globalThis.studySearch.destinations('קריינות קיץ 2026 מועד א שאלה '+id.split('-').at(-1),topics,null,examLessons,examResources).some(x=>x.href===route+'?lesson=1'));
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.deepEqual(question.original,[{page:4,width:1738,height:1740}]);
  assert.equal(question.topic,'fault');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources)[0]?.href;
  for(const q of ['קייץ מועד א 2026 שאלה 3','שאלה 3 קיץ 2026 א','קצר בפסי C','מאמץ כפיפה','תקנה 9(ב) קיץ 2026'])
    assert.equal(find(q),route,q);
  const shared=globalThis.studySearch.destinations('תקנה 9(ב)',topics,null,examLessons,examResources).map(r=>r.href);
  assert.ok(shared.includes(route) && shared.includes('#/exams/2021/spring-b/4'));
  assert.equal(find('שיעור פרטי 3'),'#/power-systems/3/first-steps');
  assert.equal(find('קיץ 2026 מועד ב שאלה 3'),'#/exams/2026/summer-b/3');
  assert.ok(read('exams/2026/summer-a/3/index.html').includes(route+'"'));
});
test('the 3 exam parts are taught in order and only their final chapters expose the shared answers',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  assert.equal(all.length,61);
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

test('original scan crops, all nine shared diagrams and active views of both shared figures are reachable',()=>{
  const image={getAttribute:key=>({src:'q3-p4.webp',...question.original[0]})[key]};
  assert.equal(question.solution.match(/<figure[^>]*data-study-view=/g).length,2);
  for(const row of all){
    if(row.view.startsWith('toggle'))continue;
    const markup=visualMarkup(row,image,exercises[0]);
    assert.match(markup,/<svg/);
    assert.doesNotMatch(markup,/NaN|undefined|Infinity/);
    if(row.view.startsWith('scan'))assert.match(markup,/q3-p4\.webp/);
  }
  summerA26.get(id).forEach((concept,i)=>concept.states.forEach((state,j)=>{
    const source=all.find(row=>row.view==='bank'+i+j);
    assert.equal(visualMarkup(source,image,exercises[0]),state.art);
  }));
  assert.deepEqual(all.filter(r=>r.view.startsWith('toggle')).map(r=>r.view),
    ['toggleA','toggleB','toggleC','toggleLength','toggleCross']);
});

test('Q3 distinguishes phase and cable currents, local breaker duties, RMS and peak values',()=>{
  const math=key=>byKey[key].flatMap(r=>r.math).join(' ');
  assert.ok(math('source').includes('0^\\circ-(-85^\\circ)'));
  assert.deepEqual(byKey.ab.filter(r=>r.view==='parallel').map(r=>r.data.pair),[5.029,2.8]);
  assert.ok(math('source').includes('27.3\\angle -85'));
  assert.ok(math('current').includes('1.1\\cdot400'));
  assert.ok(math('boardB').includes('1.1\\cdot400'));
  assert.doesNotMatch(math('boardC')+math('peak')+math('force')+math('stress'),/1\.1\\cdot|1\.1\^2/);
  assert.deepEqual(byKey.current.at(-1).data,{total:12.04,each:6.02});
  const boards=all.filter(r=>r.view==='compare').map(row=>row.data);
  assert.deepEqual(boards.map(b=>[b.name,b.maximum,b.limit]),
    [['A',30.03,25],['B',20.13,25],['C',12.04,25]]);
  for(const b of boards) for(const label of b.places)
    assert.ok(all.find(r=>r.view==='scan'+b.name).note.includes(label.split(',').at(-1).trim()));
  assert.equal(byKey.ratio.at(-1).data.k,1.042);
  assert.equal(byKey.peak[2].data.k,1.05);
  assert.deepEqual(byKey.peak.at(-1).data,{rms:12.038874,k:1.05,peak:17.876816});
  assert.ok(math('force').includes(String.raw`\frac{1.76\cdot17.876816^2\cdot50}{10\cdot100}`));
  assert.ok(math('section').includes('1^2\\cdot6'));
  assert.ok(math('stress').includes('28.123090\\cdot50'));
  assert.deepEqual(byKey.stress.at(-1).data,{actual:117.18,limit:1250});
});

test('Q3 carries every bank step into the guide with original expressions and citations',()=>{
  const math=all.flatMap(r=>r.math);
  for(const part of Object.values(parts)) for(const expression of part.lines)
    assert.ok(math.includes(expression),expression);
  for(const [key,expression,page] of [
    ['ab',String.raw`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`,8],
    ['bc',String.raw`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`,8],
    ['ab',String.raw`X_l=x_0\cdot l`,13],
    ['bc',String.raw`Z_l=R_l+jX_l`,13],
    ['boardA',String.raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,11],
    ['peak',String.raw`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,13],
    ['force',String.raw`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,14]
  ]){
    const step=byKey[key].find(r=>r.math.includes(expression));
    assert.ok(step?.source.includes('פברואר 2026 · עמ׳ '+page),key+' '+expression);
  }
});

test('changes to the shared calculation propagate to instruction and visuals',()=>{
  const changed={...parts,ג:{...parts.ג,lines:parts.ג.lines.map(s=>s.replace('117.18','119.26'))}};
  const final=lessonRows(chapters.at(-1),changed).rows.at(-1);
  assert.equal(final.data.actual,119.26);
  assert.ok(final.math[0].includes('119.26'));
});
