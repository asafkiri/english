import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep,bookletKeys} from '../assets/podcast/booklet-steps.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/spring-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=Array.from({length:9},(_,i)=>"q"+(i+1));
const durations=[823.985,949.208,1448.972,915.701,838.301,960.737,1176.653,1079.171,881.801];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-spring-b-'+n;
 const track=await import('../assets/podcast/b25/'+name+'.mjs');
 test('Spring 2025 B regular · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/spring-b/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי אביב 2025 מועד ב שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/spring-b/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=n===2?['a','b','c','d']:['a','b','c','d','e'];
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
  for(const [j,[at,key,title,caption,formula,ref,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   if(typeof ref==='string')assert.match(ref,/^§?\d+$/,key);
   const printed=bookletStep(id,key);
   if(typeof ref==="string"&&!ref.startsWith("§"))assert.ok(printed,key);
   if(printed){
    assert.equal(printed.page,Number(ref),key);
    katex.renderToString(printed.tex,{displayMode:true,throwOnError:true,strict:'ignore'});
   }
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

test('Regular B4 · the 80 m feeder uses full line current with the equivalent R and X',async()=>{
 const track=await import('../assets/podcast/b25/q4.mjs');
 const id='2025-spring-b-4';
 assert.equal(catalog.examLessons.find(q=>q.id===id).revision,2);
 const at=t=>track.rows.findLast(([start])=>start<=t);
 const image=t=>track.draw(at(t)[1],t-at(t)[0],['question.webp']);
 for(const [t,key] of [[81.2,'a'],[570.7,'b'],[598.5,'c'],[627.3,'d'],[711.1,'e'],[807,'summary']])
  assert.equal(at(t)[1],key);
 assert.match(image(97),/שמונה מכשירים/);
 assert.match(image(123),/4 × 8 × 0\.85 = 27\.2/);
 assert.match(image(209),/SHIFT/);
 assert.equal(bookletStep(id,'ib').page,20);
 assert.doesNotMatch(image(271),/438\.41/);
 assert.match(image(283),/438\.41 A/);
 assert.match(image(345),/0\.65/);
 assert.match(image(373),/202\.43 A/);
 assert.match(image(376),/224 A/);
 assert.match(image(395),/553\.28 A/);
 assert.equal(image(471).match(/109\.60 A/g).length,4);
 const full=String.raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
 for(const t of [407,445,455,459,462,489,515,522,554,842,882]){
  const step=bookletStep(id,at(t)[1]);
  assert.equal(step.page,6,at(t)[1]);
  assert.equal(step.tex,full);
 }
 assert.match(image(515),/438\.41.*0\.00463158.*0\.001600/);
 assert.doesNotMatch(image(515),/3\.704 V|0\.926%/);
 assert.match(image(523),/3\.704 V/);
 assert.match(image(536),/0\.926%/);
 assert.match(at(560)[3],/1\.01244/);
 assert.match(image(882),/438\.41.*0\.00463158.*0\.001600/);
 const pf=[.95,.95,1,.87,.9,.85,.95],p=[8*3*.5,10*5,5,80,2*33,4*8*.85,100*3.6*.1];
 const P=p.reduce((a,b)=>a+b,0),Q=p.reduce((s,x,i)=>s+x*Math.tan(Math.acos(pf[i])),0);
 const S=Math.hypot(P,Q),I=S*1000/(Math.sqrt(3)*400);
 assert.equal(I.toFixed(2),'438.41');
 for(const [count,size,expected] of [[4,95,'3.703591'],[3,120,'4.049759']]){
  const r=.022*80/size,x=.08*.080;
  const drop=Math.sqrt(3)*I*(r/count*P/S+x/count*Q/S);
  assert.equal(drop.toFixed(6),expected);
  assert.equal(drop<4,count===4);
  assert.ok(Math.abs(drop-Math.sqrt(3)*(I/count)*(r*P/S+x*Q/S))<1e-9);
 }
});
test('Regular B4 · two alternative feeds, PE continuity and three distinct delays',async()=>{
 const {draw}=await import('../assets/podcast/b25/q4.mjs');
 for(const key of ['blackout','open','switch','back']){
  for(let i=0;i<=40;i++){
   const frame=draw(key,i/10,[]);
   assert.ok((frame.match(/>סגור</g)??[]).length<=1);
   assert.match(frame,/מוליך הגנה רציף/);
  }
 }
 assert.match(draw('brief',2,[]),/0\.6 s/);
 assert.match(draw('wait',2,[]),/0\.2 – 1 s/);
 assert.match(draw('backTime',2,[]),/120 – 240 s/);
});
test('Regular B5 · edited recording, original formula pages and full precision results',async()=>{
 const {rows}=await import('../assets/podcast/b25/q5.mjs');
 const {number,solution}=bank[4],id='2025-spring-b-'+number;
 assert.equal(catalog.examLessons.find(item=>item.id===id).revision,2);
 for(const [t,key] of [[115,'a'],[410,'b'],[480,'c'],[604,'d'],[694,'e'],[789,'summary'],[837,'answerValue']])
  assert.equal(rows.findLast(([start])=>start<=t)[1],key);
 for(const [key,page] of Object.entries({xl:22,fractions:5,components:6,phaseLaw:3,current:20,loss:10,heat:9}))
  assert.equal(bookletStep(id,key).page,page,key);
 assert.match(bookletStep(id,'xl').tex,/U_\{ph\}.*I_L.*omega.*2\\pi/);
 assert.match(bookletStep(id,'fractions').tex,/I_\{AB\}.*30.*I_\{CA\}.*150/);
 assert.match(bookletStep(id,'current').tex,/P_\{\\max\}.*cos.*S_\{\\max\}/);
 assert.match(bookletStep(id,'loss').tex,/3.*rho.*sum.*I_i\^2.*l_i.*A_i/);
 const U=400,R=4.6,L=.020,phase=U/Math.sqrt(3);
 for(const [f,amps,pf] of [[50,'88.97','0.5907'],[60,'78.44','0.5208']]){
  const Z=Math.hypot(R,2*Math.PI*f*L);
  assert.equal((Math.sqrt(3)*U/Z).toFixed(2),amps);
  assert.equal((R/Z).toFixed(4),pf);
  for(const value of [amps,pf])assert.ok(solution.includes(value),value);
 }
 const VB=phase*(Math.cos(2*Math.PI/3)+Math.cos(-2*Math.PI/3))/2;
 assert.equal((0-VB).toFixed(2),'115.47');
 assert.match(solution,/U_\{OB\}.*V_O-V_B.*115\.47/);
});
test('Regular B7 · full booklet formulas, with a separate source for CT ratios',async()=>{
 const id='2025-spring-b-7';
 const {rows}=await import('../assets/podcast/b25/q7.mjs');
 assert.equal(catalog.examLessons.find(item=>item.id===id).revision,2);
 for(const [key,page] of Object.entries({fault:22,coilL:22,formula:20,phase:3,grid:12,transformer:12,r:22,verify:11}))
  assert.equal(bookletStep(id,key).page,page,key);
 assert.match(bookletStep(id,'formula').tex,/P_\{\\max\}.*cos.*S_\{\\max\}/);
 assert.match(bookletStep(id,'coilL').tex,/U_\{ph\}.*I_L.*omega.*2\\pi.*C_0/);
 assert.match(bookletStep(id,'transformer').tex,/U_\{k\\%\}.*U_n\^2.*100.*S_n/);
 assert.match(bookletStep(id,'r').tex,/sqrt.*U_\{ph\}.*I_k.*\^2-X\^2/);
 assert.match(bookletStep(id,'verify').tex,/L-GND.*U_\{ph\}.*Z_L\+Z_E/);
 for(const key of ['ratio','secondaryLaw','ratioE','actual','bound']){
  const ref=rows.find(row=>row[1]===key)[5];
  assert.match(ref.topic,/Schneider Electric/);
  assert.match(ref.detail,/111/);
 }
});
