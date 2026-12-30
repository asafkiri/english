import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import * as pi from '../assets/podcast/s26/pi-summer-b.mjs';
import * as hall from '../assets/podcast/s26/hall-summer-b.mjs';
import * as ring from '../assets/podcast/s26/ring-summer-b.mjs';
import * as short from '../assets/podcast/s26/short-summer-b.mjs';
import * as payback from '../assets/podcast/s26/payback-summer-b.mjs';
import * as feeders from '../assets/podcast/s26/feeders-summer-b.mjs';

import * as earthing from '../assets/podcast/s26/earthing-summer-b.mjs';
import * as mixed from '../assets/podcast/s26/mixed-summer-b.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const bank=JSON.parse(read('content/exams/2026/summer-b.json'));
const lessons=JSON.parse(read('content/catalog.json')).examLessons;
for(const [n,track,duration] of [[1,pi,977.815],[2,hall,1341.616],[3,ring,1016.920],[4,short,816.019],[5,payback,974.964],[6,feeders,707.975],[7,earthing,1099.766],[8,mixed,924.247]]){
 test('Summer B 2026 · recorded walkthrough '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[n-1];
  const id='2026-summer-b-'+n;
  assert.equal(lessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.equal(notes.length,n===3?3:n===8?5:4);
  const ids=rows.map(r=>r[1]);
  assert.equal(new Set(ids).size,rows.length);
  assert.deepEqual(sections.map(s=>s[0]),n===3?['intro','a','b','c','summary']:n===8?['intro','a','b','c','d','e','summary']:['intro','a','b','c','d','summary']);
  const starts=sections.map(([id])=>ids.indexOf(id));
  assert.ok(starts.every((k,i)=>k>=0&&(!i||k>starts[i-1])));
  for(const key of Object.keys(quizzes))assert.ok(ids.includes(key));
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&').replace(/\\textcolor\{#\w+\}/g,''));
  const clean=s=>s.replace(/<[^>]*>/g,'');
  const parts=Object.fromEntries(solution.split('class="worked-part">').slice(1).map(s=>[
   s.match(/<summary>(.)/)[1],{calc:[...s.matchAll(/<span class="calc-conversion"[^>]*><bdi>(.*?)<\/bdi><kbd>.*?<\/kbd><bdi>(.*?)<\/bdi>/g)].map(m=>m.slice(1).map(clean))}]));
  for(const [i,[at,key,title,caption,f,,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!i||at>rows[i-1][0]),key);
   if(f){
    let math=f;
    if(/^\d+(:\d+)?$/.test(f)){
     const [lo,hi=lo]=f.split(':').map(Number);
     assert.ok(lo<=hi&&hi<lines.length,key);
     math='\\begin{gathered}'+lines.slice(lo,hi+1).map((line,i)=>track.layoutLine?.(line,lo+i)??line).join('\\\\')+'\\end{gathered}';
    }
    katex.renderToString(math,{throwOnError:true,strict:'ignore'});
   }
   assert.ok(marks(key)[0][1].includes('<rect'));
   if(/^v\d-\d$/.test(view)){
    const layer=solution.split('<g data-layer="'+view.slice(0,2)+'"')[1].split('</g>')[0];
    assert.ok(layer.match(/<path /g).length>=Number(view[3]));
   }else for(const t of [0,.7,60]){
    const frame=()=>draw(key,t,original.map(()=> 'scan.webp'),{parts});
    assert.doesNotMatch(frame(),/undefined|NaN|Infinity/,key);
    assert.equal(frame(),frame(),key);
   }
  }
 });
}
test('Summer B narration keeps the positive shunt and distinguishes the two polar scales',()=>{
 const at=(track,t)=>track.rows.findLast(row=>row[0]<=t);
 assert.equal(at(pi,451.6)[1],'icr');
 assert.ok(bank[0].solution.includes('=j8.434'));
 assert.equal(at(hall,784)[6],'bank52');
 assert.equal(at(hall,845)[4],'33');
 assert.equal(at(hall,930)[4],'44:45');
 assert.equal(at(hall,1133)[6],'command');
});

test('ring reversal and signed instantaneous current remain synced with their narration',()=>{
 const at=(track,t)=>track.rows.findLast(row=>row[0]<=t);
 assert.equal(at(ring,904)[1],'neg');
 assert.match(ring.draw('neg',60,[],{}),/1.491 A/);
 assert.match(ring.draw('neg',60,[],{}),/85.727 A/);
 assert.equal(at(short,530)[1],'instant');
 assert.match(short.draw('instant',60,[],{}),/−972.9 A/);
 assert.equal(at(short,790)[1],'extresult');
 assert.match(short.draw('extresult',60,[],{}),/26.3 kA/);
});

test('Summer B Q5–6 maintain the distinctions emphasized by the recording',()=>{
 const at=(track,t)=>track.rows.findLast(row=>row[0]<=t);
 assert.equal(at(payback,149)[1],'subtract');
 assert.equal(at(payback,151)[1],'secondResult');
 assert.equal(at(payback,283.8)[4],'9');
 assert.equal(at(payback,284)[4],'10');
 assert.equal(at(payback,348.2)[4],'13');
 assert.equal(at(payback,348.5)[4],'14');
 assert.match(payback.draw('lowShare',60,[],{}),/815/);
 assert.equal(at(payback,393)[1],'quarter');
 assert.match(payback.draw('quarter',60,[],{}),/25%/);
 assert.equal(at(payback,692.3)[4],'60');
 assert.equal(at(payback,692.6)[4],'61');
 assert.equal(at(payback,736.4)[4],'68');
 assert.equal(at(payback,888.3)[4],'89:90');
 assert.equal(at(payback,890.7)[1],'summary');
 assert.match(feeders.draw('three',60,[],{}),/0.79/);
 assert.match(feeders.draw('regroup',60,[],{}),/0.75/);
 assert.equal(at(feeders,467)[1],'voltage');
 assert.match(feeders.draw('voltage',60,[],{}),/396.60 V/);
 assert.match(feeders.draw('verify',60,[],{}),/0.9361/);
 assert.equal(at(feeders,588)[1],'wireRule');
});

test('Last Summer B recordings preserve the earthing and capacitor qualifications',()=>{
  const at=(track,t)=>track.rows.findLast(row=>row[0]<=t);
  assert.equal(at(earthing,794.1)[4],'8');
  assert.equal(at(earthing,819.1)[4],'9');
  assert.match(earthing.rows.find(r=>r[1]==='bound')[3],/השוויון/);
  assert.match(earthing.rows.find(r=>r[1]==='open')[3],/האפס/);
  assert.match(mixed.rows.find(r=>r[1]==='rounding')[3],/50.09 V/);
  assert.match(mixed.rows.find(r=>r[1]==='distance')[3],/אין נתון/);
  assert.deepEqual(mixed.marks('answerE').map(([p])=>p),[2]);
  assert.deepEqual(mixed.marks('answerD').map(([p])=>p),[1]);
});

test('Short-circuit angle shows the origin and inverse tangent throughout the spoken explanation',()=>{
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 assert.match(lines[13],/2\.1\+j8\.3075/);
 assert.match(lines[22],/tan\^\{-1\}\(X\/R\)=.*8\.3075\/2\.1/);
 assert.equal((Math.atan2(8.3075,2.1)*180/Math.PI).toFixed(2),'75.81');
 const at=t=>short.rows.findLast(row=>row[0]<=t);
 for(const t of [434.5,450,462.8,480,492]){
  const row=at(t);
  assert.equal(row[6],'angle');
  for(const elapsed of [0,1,60]){
   const frame=short.draw(row[1],elapsed,[],{});
   for(const v of ['R = 2.1 Ω','X = 8.3075 Ω','tan φ = X / R','φ = tan⁻¹(8.3075 / 2.1)','φ ≈ 75.81°','SHIFT → TAN · DEG']) assert.ok(frame.includes(v),v);
  }
 }
 assert.equal(at(434.5)[4],'22:23');
 for(const t of [462.8,475.1,480,483.5]){
  assert.equal(at(t)[4],'22:23');
  assert.ok(short.draw(at(t)[1],60,[],{}).includes('tan φ ≈ 3.956'));
 }
 assert.equal(at(483.6)[4],'24:25');
 assert.equal(at(483.6)[5],'11');
 assert.equal(at(492.1)[6],'periodic');
});

test('Summer B Q4 uses the page 11 periodic current before simplification and keeps later cues aligned',()=>{
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const shown=t=>{
  const [, , , ,range,page]=short.rows.findLast(row=>row[0]<=t);
  const [lo,hi=lo]=range.split(':').map(Number);
  return {math:lines.slice(lo,hi+1).join('\n'),page};
 };
 const {math,page}=shown(501);
 assert.equal(page,'11');
 assert.ok(math.startsWith(String.raw`i_p=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`));
 assert.ok(math.includes(String.raw`2\pi ft\cdot\frac{360}{2\pi}=360^\circ ft`));
 assert.match(math,/50.*0\.015.*270.*\n.*45.*75\.81.*30\.81.*\n.*978\.33.*270.*30\.81.*\n.*-1188\.3/);
 assert.doesNotMatch(math,/\\theta|\\delta|i_a/);
 assert.match(shown(507.4).math,/^i_a=.*\n.*\n.*215\.3/);
 assert.match(shown(520.5).math,/^i=i_p\+i_a.*-972\.9/);
 assert.match(shown(573.2).math,/X_\{?T3/);
 assert.match(shown(737).math,/1657\.93/);
});

test('Summer B Q6 uses each board current once with the matching equivalent line impedance',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2026-summer-b-6';
 const lines=[...bank[5].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const at=t=>feeders.rows.findLast(row=>row[0]<=t);
 assert.equal(lessons.find(l=>l.id===id).revision,2);
 assert.equal(at(377)[4],'25');
 for(const [name,sec,p,cos,length,area,n] of [
  ['A',398,105,.82,40,95,1],['B',407,128,.8,60,150,1],['C',455,280,.85,30,150,2]
 ]){
  const current=p*1000/(Math.sqrt(3)*400*cos);
  const r=length/(57*area*n), x=.08*length/(1000*n);
  const drop=Math.sqrt(3)*current*(r*cos+x*Math.sqrt(1-cos*cos));
  const [,key,,,line,ref]=at(sec);
  assert.equal(key,'drop'+name);
  assert.equal(ref.page,6);
  assert.equal(bookletStep(id,key).tex,lines[25]);
  assert.ok(lines[line].includes(current.toFixed(6)));
  assert.ok(lines[line].includes(r.toFixed(9))&&lines[line].includes(x.toFixed(4)));
  assert.ok(lines[+line+1].includes(drop.toFixed(5)));
  assert.ok(lines[+line+2].includes((400-drop).toFixed(2)));
 }
 assert.equal(bookletStep(id,'target').tex,lines[63]);
 assert.equal(at(685)[1],'quiz');
 assert.equal(at(685)[4],'25');
 assert.equal(at(690)[4],at(407)[4]);
});

test('Summer B Q3 · narrated substitutions stay tied to the booklet and the corresponding branch',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2026-summer-b-3';
 assert.equal(lessons.find(l=>l.id===id).revision,2);
 const lines=[...bank[2].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const at=t=>ring.rows.findLast(row=>row[0]<=t);
 assert.equal(lines[at(510)[4]],String.raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`);
 for(const [t,segment,current] of [[555,'AB','106.774954'],[566,'BC','38.851393'],[590,'AD','104.449877'],[593,'DC','61.148607'],[925,'D','59.064995'],[932,'C','85.726999'],[938,'B','66.432837']]){
  const [,key,,,range]=at(t);
  const reference=bookletStep(id,key);
  assert.equal(reference.page,6);
  assert.equal(reference.tex,lines[at(510)[4]]);
  const line=lines[range.split(':')[0]];
  assert.ok(line.includes('U_{'+segment+'}')&&line.includes(current),key);
 }
 assert.doesNotMatch(ring.draw(at(114)[1],60,[],{}),/stroke-dashoffset/);
 assert.doesNotMatch(ring.draw(at(891)[1],60,[],{}),/rotate\(180\)/);
 assert.match(ring.draw(at(898)[1],60,[],{}),/rotate\(180\)/);
});

test('Summer B Q5 · full February 2026 formulas precede the direct substitutions in both views',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2026-summer-b-5';
 const lines=[...bank[4].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
 const printed=new Set();
 for(const [,phase,,,formula,page] of payback.rows){
  if(!formula)continue;
  const reference=bookletStep(id,phase);
  assert.equal(reference.page,Number(page),phase);
  const start=Number(formula.split(':')[0]);
  const original=lines.indexOf(reference.tex);
  assert.ok(payback.originalLines.has(original),phase);
  if(payback.originalLines.has(start))assert.equal(start,original,phase);
  printed.add(original);
 }
 assert.deepEqual(printed,payback.originalLines);
 assert.equal(lines[0],String.raw`W_{ya}=\sum P_i\cdot t_i`);
 assert.equal(lines[6],String.raw`T_V=\frac{W_{ya}}{P_{\max}}`);
 assert.equal(lines[11],String.raw`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`);
 for(const [i,pow] of [[9,''],[12,'^2']]){
  for(const [current,hours] of [[200,2000],[170,1000],[140,2500],[100,3260]]){
   assert.ok(lines[i].includes(current+pow+'\\cdot'+hours));
  }
  assert.ok(lines[i].endsWith('{200'+pow+'}'));
 }
 assert.match(lines[19],/0\.200\}\{70/);
 assert.ok(lines[42].includes(String.raw`\frac{10}{100}\cdot1`));
 assert.match(lines[60],/sqrt/);
 assert.match(lines[68],/0\.936/);
 assert.match(lines[90],/0\.911/);
 assert.match(bank[4].solution,/המתח השלוב חסר/);
 assert.match(bank[4].solution,/אופן המיתוג לא צוין/);
});

test('Summer B Q2 · original lighting and phase equations stay above the substitutions after audio edits',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2026-summer-b-2';
 const lines=[...bank[1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const printed=new Map([[0,19],[4,18],[7,18],[10,18],[15,19],[34,19],[49,3]]);
 assert.deepEqual(hall.originalLines,new Set(printed.keys()));
 const covered=new Set();
 for(const [,phase,,,range,page] of hall.rows){
  if(!range)continue;
  assert.match(range,/^\d+(:\d+)?$/);
  const start=Number(range.split(':')[0]);
  const reference=bookletStep(id,phase);
  if(!reference){
   assert.ok(!hall.originalLines.has(start)&&!page,phase);
   continue;
  }
  const origin=lines.indexOf(reference.tex);
  assert.equal(printed.get(origin),reference.page,phase);
  assert.equal(reference.page,Number(page),phase);
  if(hall.originalLines.has(start))assert.equal(origin,start,phase);
  covered.add(origin);
 }
 assert.deepEqual(covered,hall.originalLines);
 const at=time=>hall.rows.findLast(r=>r[0]<=time);
 for(const [t,original,range] of [[244,0,'2'],[381,4,'5'],[422,7,'8'],[428,10,'11:12'],
  [438,7,'9'],[443,10,'13:14'],[864,34,'35'],[931,34,'44:45'],[1176,49,'52:53'],[1184,49,'50:51']]){
  const [,phase,,,formula]=at(t);
  assert.equal(bookletStep(id,phase).tex,lines[original],phase);
  assert.equal(formula,range,phase);
 }
 assert.equal(lines[5],String.raw`n=\frac{600\cdot24\cdot48\cdot100}{0.85\cdot66\cdot25000}`);
 assert.equal(lines[49],String.raw`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`);
 assert.equal(lessons.find(l=>l.id===id).revision,2);
});
