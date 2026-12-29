import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {readNetwork} from '../assets/dual-feed-intro.mjs';
import {parts as dualParts} from './fixtures/dual-feed.mjs';
import {modelForParts} from '../assets/podcast/s26/neutral-summer-a.mjs';
const file=p=>new URL('../'+p,import.meta.url);
const bank=JSON.parse(readFileSync(file('content/exams/2026/summer-a.json')));
const catalog=JSON.parse(readFileSync(file('content/catalog.json')));
const clean=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<');
const neutralParts={};
for(const piece of bank[0].solution.split('<details class="worked-part">').slice(1)){
 const letter=piece.match(/<summary>(.)׳/)[1];
 neutralParts[letter]={
 lines:[...piece.matchAll(/<div class="tex-block">(.+?)<\/div>/gs)].map(m=>clean(m[1]).replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1')),
 calc:piece.split('<span class="calc-conversion"').slice(1).map(block=>[...block.split('</div>')[0].matchAll(/<bdi>(.*?)<\/bdi>/gs)].map(m=>clean(m[1])).slice(0,2)),
 ref:piece.match(/<p class="worked-ref">(.+?)<\/p>/s)?.[1]
 };
}
const models=[modelForParts(neutralParts),readNetwork(dualParts)];
for(const [n,name,end] of [[1,'neutral-summer-a',890.972],[2,'dual-feed-summer-a',1679.499],[3,'breakers-summer-a',1134.457],[4,'line-t-summer-a',1212.894],[5,'transformer-summer-a',1088.644],[6,'cables-summer-a',905.826],[7,'road-summer-a',1052.769],[8,'regulations-summer-a',1414.722]]){
 test('Summer A 2026 narration · '+name,async()=>{
 const {rows,sections,marks,sizes,draw,quizzes,notes}=await import('../assets/podcast/s26/'+name+'.mjs');
 assert.equal(catalog.examLessons.filter(x=>x.id==='2026-summer-a-'+n).length,1);
 assert.ok(existsSync(file('audio/exams/2026-summer-a-'+n+'.m4a')));
 const formulas=[...bank[n-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>'));
 assert.equal(rows[0][0],0);
 assert.equal(notes.length,sections.length-2);
 assert.equal(new Set(rows.map(r=>r[1])).size,rows.length);
 for(const [id] of sections)assert.ok(rows.some(r=>r[1]===id));
 for(const id of Object.keys(quizzes))assert.ok(rows.some(r=>r[1]===id));
 for(const [i,[at,id,title,desc,f]] of rows.entries()){
 assert.ok(title&&desc&&at<end&&(!i||at>rows[i-1][0]),id);
 if(f){let latex=f;if(/^\d+(:\d+)?$/.test(f)){const [a,b=a]=f.split(':').map(Number);assert.ok(b<formulas.length);const selected=formulas.slice(a,b+1);latex=selected.length>1?'\\begin{gathered}'+selected.join('\\\\')+'\\end{gathered}':selected[0];}assert.doesNotThrow(()=>katex.renderToString(latex,{throwOnError:true,strict:'ignore'}),id);}
 for(const [page,svg] of marks(id))assert.ok(sizes[page]&&svg,id);
 for(const t of [0,1.1,60]){const frame=()=>draw(id,t,sizes.map(()=> 'paper.webp'),models[n-1]);const content=frame();assert.ok(content,id);assert.doesNotMatch(content,/NaN|undefined|Infinity/,id);assert.equal(content,frame(),id);}
 }
 });
}
test('original-bank checkpoints for neutral displacement and double-ended feed',()=>{
 const [neutral,network]=models;
 assert.equal(neutral.currents.total.r.toFixed(2),'175.83');
 assert.equal(neutral.phases.neutral.r.toFixed(2),'55.25');
 assert.ok(Math.abs(neutral.cap.qDelta-3*neutral.cap.qStar)<.02);
 assert.equal(network.j,'2.443');
 assert.deepEqual(network.wires.map(w=>Number(w.standard)),[50,35,35,25]);
 assert.deepEqual(network.wires.map(w=>Math.sign(w.closed[0])),[1,1,-1,-1]);
 assert.equal(network.values.indexOf(Math.max(...network.values)),2);
 assert.equal((400-network.values[2]).toFixed(2),'398.45');
});

test('Summer A 2026 · cable lesson uses the same line current, copper value and time base in both views',async()=>{
 const id='2026-summer-a-6';
 const {rows,originalLines}=await import('../assets/podcast/s26/cables-summer-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 assert.equal(catalog.examLessons.find(e=>e.id===id).revision,2);
 const lines=[...bank[5].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>clean(m[1]));
 const at=key=>rows.find(r=>r[1]===key);
 const selection=key=>{
  const [first,last=first]=at(key)[4].split(':').map(Number);
  return lines.slice(first,last+1).join(' ');
 };
 for(const [,key,,,f,page] of rows){
  const start=Number(f?.split(':')[0]);
  if(originalLines.has(start))assert.equal(bookletStep(id,key)?.tex,lines[start],key);
  if(typeof page==='string')assert.equal(bookletStep(id,key)?.page,Number(page),key);
 }
 for(const [phase,index,page] of [['rho',24,6],['r20',26,8],['xEq',31,8],['knappKeys',42,6],['pct',50,6],['lossRead',61,9],['tmax',79,20],['original',84,20],['price',95,20]]){
  assert.equal(bookletStep(id,phase).page,page);
  assert.equal(bookletStep(id,phase).tex,lines[index]);
 }
 assert.match(selection('r20'),/57.*300.*4.*0\.00219298246/);
 assert.match(selection('knappKeys'),/800.*0\.002796272.*0\.92.*0\.003.*0\.39191836/);
 assert.match(selection('drop'),/5\.193832/);
 assert.match(selection('coldKeys'),/800\^2.*150.*1200/);
 assert.match(selection('single'),/200\^2.*150.*300/);
 assert.match(selection('purchase'),/600/);
 assert.match(selection('kwh'),/0\.150.*1200.*8760.*36884/);
 assert.match(selection('annual'),/72442/);
 assert.match(selection('annualHot'),/77516/);
 assert.ok(at('original')[0]<at('energyLink')[0]);
 assert.doesNotMatch(JSON.stringify(rows),/1\/58|72,124|77,110|5\.20 V/);
});
