import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep,bookletKeys} from '../assets/podcast/booklet-steps.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/summer-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=['workshop','star','charging','transformers'];
const durations=[1016.477,882.614,820.965,1128.002];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-summer-a-'+n;
 const track=await import('../assets/podcast/s25a/'+name+'.mjs');
 test('Summer 2025 A · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/summer-a/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי קיץ 2025 מועד א שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/summer-a/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=['a','b','c','d','e'];
  assert.equal(new Set(ids).size,rows.length);
  assert.deepEqual(sections.map(s=>s[0]),['intro',...partIds,'summary']);
  assert.equal(notes.length,partIds.length);
  assert.ok(sections.every(([key],j)=>ids.includes(key)&&(!j||ids.indexOf(key)>ids.indexOf(sections[j-1][0]))));
  assert.ok(Object.keys(quizzes).length>=4);
  for(const [key,q] of Object.entries(quizzes)){
   assert.ok(ids.includes(key)&&q.length>=4&&q[1]!==q[2]&&[0,1].includes(q[4]??0));
  }
  for(const k of bookletKeys())if(k.startsWith(id+'/'))assert.ok(ids.includes(k.slice(id.length+1)),k);
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>'));
  for(const [j,[at,key,title,caption,formula,,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   if(formula){
    let math=formula;
    if(/^\d+(:\d+)?$/.test(formula)){
     const [lo,hi=lo]=formula.split(':').map(Number);
     assert.ok(lo<=hi&&hi<lines.length,key);
     math=workedStep(lines,lo,hi,track.layoutLine);
    }
    katex.renderToString(math,{displayMode:true,throwOnError:true,strict:'ignore'});
   }
   assert.match(marks(key)[0][1],/<rect/);
   for(const t of [0,.7,60]){
    const frame=()=>draw(key,t,['scan.webp']);
    assert.doesNotMatch(frame(),/undefined|NaN|Infinity/,key);
    assert.equal(frame(),frame(),key);
   }
  }
 });
}

test('Summer A · printed equations precede the substitutions',()=>{
 const ref=(n,key)=>bookletStep('2025-summer-a-'+n,key);
 assert.match(ref(1,'delta').tex,/360.*2\\pi.*alpha.*varphi_K/);
 assert.match(ref(1,'delta').tex,/i_a=-\\sqrt2.*e\^\{-t\/\\tau\}/);
 assert.equal(ref(1,'tau').tex,String.raw`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`);
 assert.equal(ref(2,'conjugate').page,4);
 assert.equal(ref(2,'conjugate').tex.split('^{*}').length-1,3);
 assert.equal(ref(4,'six').page,14);
 assert.match(ref(4,'six').tex,/sqrt.*I_K\^2.*k\^2/);
 assert.match(ref(4,'loss3').tex,/Fe.*beta\^2.*CU/);
});
test('Summer A · follow-up cues retain the same circuit state when seeking',async()=>{
 const star=await import('../assets/podcast/s25a/star.mjs');
 const ev=await import('../assets/podcast/s25a/charging.mjs');
 const frame=(lesson,id)=>lesson.draw(id,10,['scan.webp']);
 for(const [lesson,from,to] of [[star,'float','final'],[star,'float','shift'],[ev,'fault','potential'],[ev,'insulated','reason']])
  assert.equal(frame(lesson,from),frame(lesson,to));
 assert.notEqual(frame(star,'phase'),frame(star,'final'));
 assert.notEqual(frame(ev,'location'),frame(ev,'potential'));
 assert.notEqual(frame(ev,'potential'),frame(ev,'reason'));
});
test('Summer A · recalculate from raw data before rounding',async()=>{
 const [w,s,e,t]=await Promise.all(modules.map(name=>import('../assets/podcast/s25a/'+name+'.mjs')));
 const root=Math.sqrt(3),u=400/root;
 assert.ok(w.notes[0].includes((135000/(400*root)).toFixed(2)));
 const tau=Math.tan(77*Math.PI/180)/(100*Math.PI);
 const instant=Math.sqrt(2)*(1.1*u/.19)*(1+Math.exp(-.01/tau));
 assert.ok(w.draw('compare',60,[]).includes(instant.toFixed(2)));
 let re=0,im=0,g=0,b=0;
 for(const [r,x,angle] of [[4,5,0],[6,2,-120],[3,-4,120]]){
  const d=r*r+x*x, a=angle*Math.PI/180;
  re+=u*(r*Math.cos(a)+x*Math.sin(a))/d;
  im+=u*(r*Math.sin(a)-x*Math.cos(a))/d;
  g+=r/d;b-=x/d;
 }
 assert.ok(s.notes[0].includes(Math.hypot(re,im).toFixed(2)));
 assert.ok(s.notes[1].includes((g/Math.hypot(g,b)).toFixed(5)));
 const v1=Math.hypot(u-(re*g+im*b)/(g*g+b*b),(im*g-re*b)/(g*g+b*b));
 assert.ok(s.notes[4].includes(v1.toFixed(2)));
 assert.ok(e.notes[0].includes((87*.91*.85).toFixed(2)));
 assert.ok(e.notes[2].includes((50/(10*25)).toFixed(2)));
 const loads=[[250,.85],[160,.9],[120,.83],[135,.8]];
 const p=loads.reduce((sum,[kva,pf])=>sum+kva*pf,0);
 const q=loads.reduce((sum,[kva,pf])=>sum+kva*Math.sqrt(1-pf**2),0);
 assert.ok(t.notes[0].includes(((q-p*Math.tan(Math.acos(.94)))*(480/400)**2).toFixed(2)));
 const z=400**2/1250*.07,r=20*400**2/1250**2,x=Math.sqrt(z*z-r*r);
 for(const count of [1,2]){
  const ik=1.1*400/(root*Math.hypot(r/count,x/count+400**2/125000));
  assert.ok(t.notes[2].includes(ik.toFixed(2)));
 }
});
