import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,exercises,checks,lessonRows} from '../assets/cold-store-intro.mjs';
import {chapters as classChapters,lessonRows as classRows} from '../assets/load-intro.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs?v=review26';
import {scan} from '../assets/load-visuals.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const id='2026-summer-a-5', route='#/exams/2026/summer-a/5';
const q=JSON.parse(read('content/exams/2026/summer-a.json')).find(q=>q.number===5);
const equations=[...q.solution.matchAll(/<div data-load-eq="(\w+)">((?:<div class="tex-block">[^<]+<\/div>)+)<\/div>/g)]
  .map(([,loadEq,html])=>({
    dataset:{loadEq},querySelectorAll:()=>[...html.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,line])=>({
      closest:()=>null,querySelector:()=>null,textContent:line.replaceAll('&lt;','<')
    }))
  }));
const host={querySelectorAll:selector=>selector==='[data-load-eq]'?equations:[]};
const sections={א:'start groups total choose',ב:'rating tables pair trio',ג:'contractor',ד:'loops paths verify'};
const guides=chapters.map(chapter=>lessonRows(chapter,null,host).rows);
const rows=guides.flat(), byView=Object.fromEntries(rows.map(r=>[r.view,r]));

test('Summer A Q5 links to the written solution and the narrated player',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  assert.deepEqual(exercises.map(x=>x.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.ok(globalThis.studySearch.destinations('קריינות קיץ 2026 מועד א שאלה '+id.split('-').at(-1),topics,null,examLessons,examResources).some(x=>x.href===route+'?lesson=1'));
  assert.ok(read('exams/2026/summer-a/5/index.html').includes(route+'"'));
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources)[0]?.href;
  for(const term of ['קייץ מועד א 2026 שאלה 5','שאלה 5 קיץ 2026 א','מחסן קירור','הצעת הקבלן','שיטה ט״ו'])
    assert.equal(find(term),route,term);
  assert.equal(find('קיץ 2026 מועד ב שאלה 5'),'#/exams/2026/summer-b/5');
  assert.equal(find('שיעור פרטי 5'),'#/power-systems/5/first-steps');
});

test('all four parts keep the class visuals and equations in order, with exactly one shared answer per part',()=>{
  assert.equal(rows.length,47);
  assert.equal(Object.keys(byView).length,rows.length);
  for(const [letter,keys] of Object.entries(sections)){
    const base=classChapters.find(c=>c.id===id&&c.letter===letter&&!c.theory);
    const samePart=chapters.filter(c=>c.letter===letter);
    assert.equal(samePart.map(c=>c.key).join(' '),keys);
    const original=classRows(base,null,host).rows;
    const actual=samePart.flatMap(c=>guides[chapters.indexOf(c)]).filter(row=>!row.drawing);
    assert.deepEqual(actual.map(r=>r.view),original.map(r=>r.view));
    original.forEach((row,i)=>assert.ok(row.math.every(eq=>actual[i].math.includes(eq)),row.view));
    assert.deepEqual(samePart.filter(c=>!guides[chapters.indexOf(c)].at(-1).result),[samePart.at(-1)]);
  }
  for(const {key} of chapters){
    const [prompt,a,b,index,feedback]=checks[key];
    assert.ok(prompt&&a&&b&&a!==b&&[0,1].includes(index)&&feedback,key);
  }
  for(const row of rows){
    assert.ok(row.source&&row.label&&row.note,row.view);
    assert.doesNotMatch(row.math.join(' ')+row.note+(row.drawing||''),/NaN|undefined|Infinity/);
    for(const expr of row.math)katex.renderToString(expr,{throwOnError:true,strict:'ignore'});
  }
});

test('the lesson reuses the full bank sequence, both grouping factors, and the original measurement crops',()=>{
  const bank=summerA26.get(id);
  for(const [group,concept] of bank.entries())for(const [state,s] of concept.states.entries())
    assert.equal(byView['bank'+group+state].drawing,s.art);
  assert.match(byView.lookup2.drawing,/<u>0\.88<\/u>/);
  assert.match(byView.lookup3.drawing,/<u>0\.82<\/u>/);
  assert.match(byView.bank10.math[0],/891\.8.*909\.33/);
  assert.match(byView.bank12.math[0],/768.*909\.33/);
  assert.match(byView.lineUnits.note,/הלולאה השלמה/);
  assert.match(byView.bank31.note,/בעיגול/);
  assert.deepEqual(q.original,[{page:6,width:1773,height:1929}]);
  const image={src:'q5-p6.webp',getAttribute:key=>q.original[0][key]};
  for(const name of ['loads','pump','fan','light','measure','neutral','earth','lineUnits']){
    const markup=scan(image,chapters.find(c=>c.views.includes(name)),name);
    assert.ok(markup.includes('q5-p6.webp')&&markup.includes('<rect'),name);
    assert.ok(markup.split('<image ').length>=3,name);
    assert.doesNotMatch(markup,/undefined|NaN/);
  }
});
