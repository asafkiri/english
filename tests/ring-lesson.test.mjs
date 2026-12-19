import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {chapters,exercises,lessonRows} from '../assets/ring-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=ring3';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-3';
const route='#/exams/2026/summer-b/3';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
const scenes={
  א:{
    loads:'scanRing scanSource scanB powerB scanC scanD phasors',open:'scanLoop bank00 bank01 ends',
    opposite:'twoWays bank02 oppC oppD',feed:'weights weighted stack',nodes:'nodeB nodeC nodeD bank20',
    cable:'scanCable resistance reactance impedance sine',drop:'scanRoute dropAB dropBC bank10 percent bank11'
  },
  ב:{heat:'scanHeat three heatAB heatBC',total:'heatAD heatDC bank12 watts'},
  ג:{
    thicker:'scanOptions copper factor moment factor35 factor50',link:'scanLink residual substitute split bcPrime',
    equal:'direct detour same expand',solve:'numbers unknowns bank30 bank31 remaining',
    reverse:'newAB newBC bank32 newDC bank21 toggle',compare:'toB toC toD bank22 choice'
  }
};

test('Summer B Q3 links to the written solution and recorded private player',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:4,width:1039,height:1227}]);
  assert.equal(question.topic,'networks');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for(const q of ['רשת טבעתית','אורך נגדי','תרגיל 3 קייץ מועד ב 2026','שאלה 3 קיץ 2026 ב']){
    assert.equal(find(q)[0],route);
  }
  assert.equal(find('שיעור פרטי 3')[0],'#/power-systems/3/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 3').includes(route));
  assert.ok(read('exams/2026/summer-b/3/index.html').includes(route+'"'));
  for(const other of [1,2,4])assert.ok(!read('exams/2026/summer-b/'+other+'/index.html').includes(route));
});

test('all ring chapters use the shared answer, all concept states and the original toggle',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const figures=summerB26.get(id);
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!items.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    for(const {view,label,note,math,source} of items){
      assert.ok(label && note && source && view);
      for(const expression of math){
        assert.doesNotMatch(expression,/undefined|NaN|textcolor/);
        katex.renderToString(expression,{throwOnError:true,displayMode:true});
      }
    }
    return items;
  });
  assert.equal(steps.length,72);
  figures.forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  assert.match(question.solution,/data-study-view="v0"/);
  assert.match(question.solution,/data-view="v1"/);
  assert.doesNotMatch(figures[3].intro,/הזרם הפעיל/);
  const updated=structuredClone(parts);
  updated.ג.lines=updated.ג.lines.map(line=>line.replace('5.64','5.641'));
  assert.ok(lessonRows(chapters.at(-1),updated).rows.at(-1).math[0].includes('5.641'));
});

test('opposite lengths, two equal drops and four separate losses use unrounded currents',()=>{
  const root=Math.sqrt(3),pf=.85,b=40000/(root*400*pf),c=100,d=30000/(root*400);
  const ab=(170*b+120*c+85*d)/255,bc=ab-b,dc=c-bc,ad=d+dc;
  const moment=ab*85+bc*50;
  assert.ok(Math.abs(moment-(ad*85+dc*35))<1e-10);
  assert.ok(Math.abs(ab+ad-b-c-d)<1e-12);
  const g=f=>root*(pf/(58*f)+.3/1000*Math.sqrt(1-pf**2));
  const loss=[[ab,85],[bc,50],[ad,85],[dc,35]].map(([i,l])=>3*i*i*l/(58*35));
  const total=loss.reduce((a,b)=>a+b);
  assert.deepEqual(loss.map(Math.round),[1432,112,1370,193]);
  const math=chapters.flatMap(rows).flatMap(s=>s.math).join(' ');
  for(const [v,n] of [[b,3],[d,3],[ab,3],[bc,3],[dc,3],[ad,3],[moment,2],[moment*g(35),2],
    [100*moment*g(35)/400,2],[total,2],[total/1000,3],[g(35),8],[g(50),8],[moment*g(50),2]]){
    assert.ok(math.includes(v.toFixed(n)),String(v));
  }
  assert.ok(math.includes(String.raw`\frac{\Delta U}{U}\cdot100`));

  const x=moment/(65+135*120/255);
  const newAB=ab-120*x/255,newBC=newAB-b,newDC=c-x-newBC,newAD=d+newDC;
  const drops=[85*newAB,65*x,85*newAD].map(z=>z*g(35));
  assert.ok(Math.abs(drops[0]+newBC*50*g(35)-drops[1])<1e-12);
  assert.ok(Math.abs(drops[2]+newDC*35*g(35)-drops[1])<1e-12);
  assert.ok(Math.abs(newAB+newAD+x-b-c-d)<1e-12);
  assert.ok(newBC<0 && drops[0]===Math.max(...drops) && drops[0]<moment*g(50));
  const comparison=chapters.flatMap(rows).find(s=>s.comparison).comparison;
  assert.deepEqual(comparison,{before:bc.toFixed(3),zero:(bc*255/120).toFixed(2),x:x.toFixed(3),after:newBC.toFixed(3)});
  for(const i of [x,newAB,newBC,newDC,newAD])assert.ok(math.includes(i.toFixed(3)));
  for(const v of drops)assert.ok(math.includes(v.toFixed(2)));
  assert.ok(summerB26.get(id)[2].states[1].art.includes(newAD.toFixed(2)));
});
