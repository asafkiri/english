import test from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,checks,exercises,lessonRows} from '../assets/dual-feed-intro.mjs';
import {visualMarkup} from '../assets/dual-feed-visuals.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs?v=review26';
import {read,id,question,parts,route} from './fixtures/dual-feed.mjs';

const scenes={
  א:{
    start:'scanOpen scanUnits scanLimit scanOpen',
    loads:'scanB phasor scanC phasor scanD phasor scanE phasor',
    currents:'bank00 bank01 sum path sum bank02 sum',
    reactive:'scanLimit segment scanOpen scanUnits bank10 budget',
    density:'bank02 segment scanOpen scanUnits',
    areas:'section section section section'
  },
  ב:{
    standard:'section section section section',
    verify:'segment segment segment segment scanOpen bank11',
    heat:'scanRoute scanRoute segment segment scanRoute'
  },
  ג:{
    ends:'scanClosed scanClosed bank20 bank20 scanClosed',
    right:'scanClosed bank20 segment segment segment segment bank20',
    correct:'subtract split subtract split subtract split subtract split bank21'
  },
  ד:{minimum:'toggleOpen bank11 bank21 drop drop drop drop bank30 bank31 toggleClosed'}
};

const byKey=Object.fromEntries(chapters.map(ch=>[ch.key,lessonRows(ch,parts).rows]));
const all=Object.values(byKey).flat();
test('Summer A Q2 is reachable from the paper, reading and search alongside class 2 and summer B',()=>{
  const {topics,examLessons}=JSON.parse(read('content/catalog.json'));
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.deepEqual(question.original,[{page:3,width:1734,height:1674}]);
  assert.equal(question.topic,'networks');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons)[0]?.href;
  for(const q of ['קייץ מועד א 2026 שאלה 2','שיעור פרטי שאלה 2 קיץ 2026 א','צפיפות זרם אחידה','הפסדי הספק בקטע AC','CB1'])
    assert.equal(find(q),route,q);
  assert.equal(find('שיעור פרטי 2'),'#/power-systems/2/first-steps');
  assert.equal(find('קיץ 2026 מועד ב שאלה 2'),'#/exams/2026/summer-b/2?lesson=1');
  assert.match(read('assets/app.js'),/'2026-summer-a-2':.*openDualFeedLesson/);
  assert.ok(read('exams/2026/summer-a/2/index.html').includes(route+'"'));
});

test('the 4 exam parts are taught in order and only their final chapters expose the shared answers',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  assert.equal(all.length,79);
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

test('original scan crops, all nine shared diagrams and both states of the open/closed chart are reachable',()=>{
  const image={getAttribute:key=>({src:'q2-p3.webp',...question.original[0]})[key]};
  assert.equal(question.solution.match(/<figure[^>]*data-study-view=/g).length,1);
  for(const row of all){
    if(row.view.startsWith('toggle'))continue;
    const markup=visualMarkup(row,image,exercises[0]);
    assert.match(markup,/<svg/);
    assert.doesNotMatch(markup,/NaN|undefined|Infinity/);
    if(row.view.startsWith('scan'))assert.match(markup,/q2-p3\.webp/);
  }
  summerA26.get(id).forEach((concept,i)=>concept.states.forEach((state,j)=>{
    const source=all.find(row=>row.view==='bank'+i+j);
    assert.equal(visualMarkup(source,image,exercises[0]),state.art);
  }));
  assert.deepEqual(byKey.minimum.filter(r=>r.view==='drop').map(r=>r.data.index),[1,2,3,4]);
  assert.deepEqual(byKey.correct.filter(r=>r.view==='split').map(r=>Math.sign(r.data.re)),[1,1,-1,-1]);
});

test('the lesson preserves the formula sheet percent and length factors and uses the bank throughout',()=>{
  const math=key=>byKey[key].flatMap(r=>r.math).join(' ');
  assert.ok(math('reactive').includes(String.raw`\frac{\sqrt3\cdot X_0}{1000}`));
  assert.ok(math('density').includes(String.raw`\sqrt3\cdot100\cdot\rho`));
  assert.ok(math('density').includes(String.raw`\frac{2.8285\cdot 400}`));
  assert.ok(math('heat').includes('911.55+218.60'));
  assert.ok(math('right').includes('6.0848-j1.9473'));
  assert.match(math('minimum'),/398\.45/);
  assert.ok(byKey.minimum.some(r=>r.note.includes('ללא היגב')));
  const changed={...parts,ג:{...parts.ג,lines:parts.ג.lines.map(s=>s.replace('74.86','74.11'))}};
  const rows=lessonRows(chapters.find(c=>c.key==='correct'),changed).rows;
  assert.ok(rows[0].math.some(eq=>eq.includes('74.11')));
  assert.equal(rows[0].data.h[0],74.11);
});
