import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {chapters,exercises,lessonRows} from '../assets/hall-lighting-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=review26';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-2';
const route='#/exams/2026/summer-b/2';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
const scenes={
  א:{flux:'scanPower lamp scanFactors reaching bank00',count:'scanArea surface fraction partial',verify:'total below bank01'},
  ב:{grid:'ratio tiles bank10 bank11',edge:'half bank12 dimensions'},
  ג:{distance:'scanPair bank20 height',angle:'triangle bank22 bank21',curve:'bank50 bank51 bank52 readCurve',
    scale:'scanScale thousands relative absolute',point:'ray single twin bothRays bank31 maintained bank53'},
  ד:{circuits:'scanPanel loads bank40 bank41',switching:'branch paired field',current:'phase nine eighteen rating'}
};

test('Summer B Q2 links both the recording and written solution',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:3,width:1093,height:1546}]);
  assert.equal(question.topic,'lighting');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for(const q of ['אולם ספורט','עקומת האור','תרגיל 2 קייץ מועד ב 2026','שאלה 2 קיץ 2026 ב']){
    assert.equal(find(q)[0],route);
  }
  assert.equal(find('קריינות קיץ 2026 מועד ב שאלה 2')[0],route+'?lesson=1');
  assert.equal(find('שיעור פרטי 2')[0],'#/power-systems/2/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 2').includes(route));
  assert.ok(read('exams/2026/summer-b/2/index.html').includes(route+'"'));
  for(const other of [1,3]) assert.ok(!read('exams/2026/summer-b/'+other+'/index.html').includes(route));
});

test('lighting chapter map covers the four parts, including all three switchable bank figures',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const illustrations=summerB26.get(id);
  assert.equal(question.solution.match(/<figure[^>]+data-study-view=/g).length,3);
  for(const ch of chapters){
    const steps=rows(ch);
    assert.equal(steps.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!steps.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    for(const {view,label,note,math,source} of steps){
      assert.ok(label && note && source);
      if(view.startsWith('bank')){
        const art=illustrations[view[4]].states[view[5]].art;
        assert.match(art,/<svg/);
        if(/^bank5[012]/.test(view))assert.ok(art.includes('summer-b/q2-p3.webp'));
      }
      for(const equation of math){
        assert.doesNotMatch(equation,/undefined|NaN|textcolor|\\etak/);
        katex.renderToString(equation,{throwOnError:true,displayMode:true});
      }
    }
  }
  assert.equal(chapters.flatMap(rows).length,51);
  const updated=structuredClone(parts);
  updated.ד.lines=updated.ד.lines.map(s=>s.replace('7.83','7.826'));
  assert.ok(lessonRows(chapters.at(-1),updated).rows[1].math.join('').includes('7.826'));
});

test('percent convention, layout, both polar scales and phase currents agree before rounding',()=>{
  const math=chapters.flatMap(rows).flatMap(s=>s.math).join(' ');
  assert.ok(math.includes(String.raw`\frac{600\cdot24\cdot48\cdot100}{0.85\cdot66\cdot25000}`));
  const area=24*48,flux=125*200,use=flux*.66*.85,n=600*area/use,required=Math.ceil(n);
  assert.equal(required,50);
  assert.ok((required-1)*use/area<600 && required*use/area>=600);
  const gap=48/10;
  assert.equal(gap,24/5);
  for(const [num,length] of [[10,48],[5,24]])assert.ok(Math.abs((num-1)*gap+2*gap/2-length)<1e-10);
  const h=7-1.5,alpha=Math.atan((7/2)/h),absolute=315*Math.cos(alpha)**3/h**2;
  const relative=absolute*flux/1000;
  for(const [v,places] of [[n,2],[49*use/area,2],[50*use/area,2],[gap,1],[gap/2,1],[alpha*180/Math.PI,2],
    [absolute,2],[absolute*2,1],[relative,1],[relative*2,1],[relative*2*.85,0],[9*200/230,2],[18*200/230,2]]){
    assert.ok(math.includes(v.toFixed(places)),String(v));
  }
  const phases=[9+8,8+8+1,9+8+1];
  assert.deepEqual(phases,[17,17,18]);
  assert.equal(phases.reduce((a,b)=>a+b),required+2);
  assert.ok(math.includes(String.raw`P_\Sigma=52\cdot200=10400`));
});
