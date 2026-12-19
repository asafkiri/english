import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
const file=p=>new URL('../'+p,import.meta.url);
const bank=JSON.parse(readFileSync(file('content/exams/2026/spring-a.json')));
const catalog=JSON.parse(readFileSync(file('content/catalog.json')));
for(const [n,name,end] of [[1,'road-a',1629.275],[2,'energy-a',1054.06]]){
 test('Spring A 2026 · '+name,async()=>{
 const {rows,sections,marks,sizes,draw,quizzes,notes}=await import('../assets/podcast/s26/'+name+'.mjs');
 assert.equal(catalog.examLessons.filter(x=>x.id==='2026-spring-a-'+n).length,1);
 assert.ok(existsSync(file('audio/exams/2026-spring-a-'+n+'.m4a')));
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
 for(const t of [0,1.1,60]){const frame=()=>draw(id,t,sizes.map(()=> 'paper.webp'));const content=frame();assert.ok(content,id);assert.doesNotMatch(content,/NaN|undefined|Infinity/,id);assert.equal(content,frame(),id);}
 }
 });
}
test('independent optical and electrical calculations',()=>{
 const d=Math.sqrt(15**2+5**2),gamma=Math.atan(d/6),g3=Math.atan(5/6);
 const E=3840*Math.cos(g3)**3/36+2*5100*Math.cos(gamma)**3/36;
 assert.equal(Math.round(E),61);
 assert.equal((315000/(58*400*8)).toFixed(2),'1.70');
 assert.ok(315000/(58*400*2.5)/400*100<2);
 const P=250.5,Q=115.5*Math.tan(Math.acos(.85))+90*Math.tan(Math.acos(.82))+45*Math.tan(Math.acos(.8));
 assert.equal((Math.hypot(P,Q)*1000/Math.sqrt(3)/400).toFixed(2),'435.47');
 assert.equal((4*219*.91*1.05*.60).toFixed(2),'502.21');
 assert.equal(Math.ceil((Q-P*Math.tan(Math.acos(.92)))/20),4);
 const C=20000/(3*2*Math.PI*50*400**2);
 assert.equal((C*1e6).toFixed(2),'132.63');
 assert.ok(Math.sqrt(2)*400*Math.exp(-60/(180000*C))<50);
});
