import test from 'node:test';
import {createHash} from 'node:crypto';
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
for(const [n,track,duration] of [[1,pi,977.815],[2,hall,1341.616],[3,ring,1016.920],[4,short,771.638],[5,payback,974.964],[6,feeders,707.975],[7,earthing,1099.766],[8,mixed,924.247]]){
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
 assert.equal(at(short,503)[1],'instant');
 assert.match(short.draw('instant',60,[],{}),/−972\.9 A/);
 assert.equal(at(short,753)[1],'extresult');
 assert.match(short.draw('extresult',60,[],{}),/26\.3 kA/);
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

test('Summer B Q4 · calculate generator and transformer impedances with the complete printed equations',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2026-summer-b-4';
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&'));
 assert.equal(lessons.find(l=>l.id===id).revision,2);
 const printed=new Map([
  [0,6],[3,12],[6,13],[9,12],[11,12],[15,13],[16,13],[17,13],[38,11],[45,13],[48,11],
  [54,11],[58,11],[63,11],[79,12],[81,12],[86,11],[89,21],[91,20],[104,11],[109,13],[112,11],[115,11]
 ]);
 for(const [,key,,,range,source] of short.rows){
  const reference=bookletStep(id,key);
  const page=Number(source?.page??source);
  const start=Number(range?.split(':')[0]);
  if(reference){
   assert.equal(page,reference.page,key);
   assert.ok([...printed].some(([i,p])=>p===page&&lines[i]===reference.tex),key);
  }
  if(short.originalLines.has(start)){
   assert.equal(reference?.tex,lines[start],key);
   assert.equal(printed.get(start),page,key);
  }
 }
 for(const [index,tex] of [
  [3,String.raw`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`],
  [6,String.raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`],
  [9,String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`],
  [38,String.raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`],
  [45,String.raw`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`],
  [54,String.raw`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`],
  [58,String.raw`i_p=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`],
  [63,String.raw`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`],
  [89,String.raw`K=\frac{U_1}{U_2}`]
 ])assert.equal(lines[index],tex);
 assert.equal(lines[79],lines[9]);
 assert.equal(lines[11],lines[81]);
 assert.match(lines[4],/12.*6000\^2.*100.*12\.5.*10\^6/);
 assert.match(lines[10],/10.*13200\^2.*100.*5.*10\^6.*3\.4848/);
 assert.match(lines[80],/8.*13200\^2.*100.*2\.5.*10\^6.*5\.57568/);
 assert.doesNotMatch(lines.join(' '),/U_\{k\d?,ph\}/);
 assert.match(lines[96],/19702\.37.*19\.70/);
 assert.match(lines[106],/1657\.93.*1\.658/);
 assert.match(lines[114],/26317.*26\.3/);
 assert.match(lines[117],/1507\.21.*1\.507/);
});

test('Summer B Q4 · both signed terms stay intact before substitution at 15 ms',()=>{
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&'));
 assert.equal(lines[48].match(/\\sin/g).length,2);
 assert.ok(lines[48].includes(lines[58].slice(4))&&lines[48].includes(lines[63].slice(4)));
 assert.ok(lines[61].includes(String.raw`2\pi ft\cdot\frac{360}{2\pi}=360^\circ ft`));
 assert.match(lines[60],/100\\pi t.*360.*45.*75\.813753/);
 assert.match(lines[69],/50.*0\.015.*270/);
 assert.match(lines[70],/270.*45.*75\.813753.*239\.186247/);
 assert.doesNotMatch(lines.slice(58,63).join(' '),/\\theta|\\delta|i_a/);
 assert.match(lines[71],/978\.32945.*239\.186247/);
 assert.match(lines[73]+lines[74],/-\\sqrt2.*978\.32945.*-30\.813753.*-0\.015\/0\.012592194/);
 assert.match(lines[76],/i_p\(0\.015\)\+i_a\(0\.015\)/);
 const angle=45*Math.PI/180-Math.atan2(8.307504,2.1);
 const peak=1.1*13200*Math.sqrt(2/3)/Math.hypot(8.307504,2.1);
 const tau=8.307504/(2*Math.PI*50*2.1);
 const periodic=peak*Math.sin(2*Math.PI*50*.015+angle);
 const transient=-peak*Math.sin(angle)*Math.exp(-.015/tau);
 assert.ok(lines[72].includes(periodic.toFixed(4)));
 assert.ok(lines[75].includes('+'+transient.toFixed(4)));
 assert.ok(lines[78].includes((periodic+transient).toFixed(3)));
});

test('Summer B Q4 · impedance triangle reveals the inverse tangent before the angle',()=>{
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const angle=Math.atan2(8.307504,2.1)*180/Math.PI;
 assert.match(lines[35],/2\.1\+j8\.307504/);
 assert.ok(lines[49].includes(String.raw`\frac{X_K}{R_K}=\frac{8.307504}{2.1}`));
 assert.ok(lines[50].includes(String.raw`\tan^{-1}\!\left(\frac{8.307504}{2.1}\right)`));
 assert.ok(lines[51].includes(angle.toFixed(6)));
 const at=t=>short.rows.findLast(row=>row[0]<=t);
 for(const [t,range,substituted,solved] of [
  [435.2,null,false,false],[447,null,false,false],[460.4,null,false,false],
  [460.5,'49:50',true,false],[465.2,'49:50',true,false],
  [465.4,'50:51',true,true],[467.2,'52:53',true,true]
 ]){
  const [,key,,,formula,,view]=at(t);
  assert.equal(view,'angle');
  assert.equal(formula,range,key);
  for(const elapsed of [0,1,60]){
   const frame=short.draw(key,elapsed,[],{});
   for(const v of ['R = 2.1 Ω','X = 8.307504 Ω','tan φ = X / R','φ = tan⁻¹(X / R)','SHIFT → TAN · DEG']){
    assert.ok(frame.includes(v),key+' '+v);
   }
   assert.equal(frame.includes('tan φ ≈ 3.956'),substituted,key);
   assert.equal(frame.includes('φ = tan⁻¹(8.307504 / 2.1)'),substituted,key);
   assert.equal(frame.includes('φ ≈ '+angle.toFixed(3)+'°'),solved,key);
   // The SVG arrow rotates by this angle before its numeric label is revealed.
   if(!solved)assert.doesNotMatch(frame.replace(/<[^>]*>/g,''),/75\.81/);
  }
 }
});

test('Summer B Q4 · seeking keeps the printed formula above the current calculation',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&'));
 for(const [time,original,range] of [
  [163,0,'1'],[168,0,'1:2'],[245,3,'3'],[248,3,'4'],[253,3,'4:5'],
  [257,6,'6'],[262,6,'7'],[270,6,'8'],[272,9,'9'],[276,9,'10'],[283,11,'11:12'],
  [289,15,'15'],[291,16,'16'],[293,17,'17'],[301,17,'18:20'],[303,17,'22:24'],
  [316,38,'38'],[320,38,'39'],[326,38,'39:40'],[395,45,'45'],[399,45,'46'],[404,45,'46:47'],
  [469,48,'48'],[474,58,'58'],[476,58,'55'],[478,58,'59:61'],[479,58,'69:70'],
  [482,58,'71'],[483,58,'71:72'],[487,63,'63'],[489,54,'54'],[490,54,'55:57'],
  [493,63,'73:74'],[495,63,'73:75'],[498,48,'76:77'],[501,48,'77:78'],[506,48,'67:68'],
  [514,48,'48'],[527,48,'48'],[560,9,'79'],[562.5,9,'80'],[564,11,'81:82'],
  [568,38,'86:87'],[571,38,'87:88'],[590,89,'89'],[594,89,'90'],[595,91,'91:92'],
  [596,91,'93:94'],[597.5,91,'95'],[598,91,'95:96'],[694.5,38,'104:105'],[696,38,'105:106'],
  [718,38,'106'],[747,6,'109:111'],[750,38,'112:113'],[753,38,'113:114']
 ]){
  const [,key,,,f]=short.rows.findLast(row=>row[0]<=time);
  assert.equal(bookletStep('2026-summer-b-4',key)?.tex,lines[original],key);
  assert.equal(f,range,key);
 }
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

test('Summer B Q4 · an old audio map cannot pair the previous recording with the new cues',async()=>{
 const id='2026-summer-b-4';
 const {guide}=await import('../assets/podcast/s26/lesson.mjs');
 const {locate}=await import('../assets/podcast/player.mjs');
 const card={querySelector(){return this},querySelectorAll(){return []}};
 const track=await guide(card,4,'b','summer',2026,id);
 const hash=createHash('sha256').update(read('audio/exams/'+id+'.m4a')).digest('hex');
 const old='f62e6fb5a44864528d55c8925273842fbb02c2fa8130e57ceeb766610ca486bf';
 const url='https://audio.example.com/audio/exams/'+id+'.'+hash+'.m4a?v=2';
 for(const paused of [true,false]){
  let plays=0,writes=0,current=url.replace(hash,old);
  const audio={paused,get src(){return current},set src(value){current=value;writes++},async play(){plays++}};
  track.tools(null,audio);
  assert.equal(current,url);
  assert.equal(plays,paused?0:1);
  for(current of [url,url.replace('.'+hash,''),url.replace(id,'2026-summer-b-3').replace(hash,old)]){
   track.tools(null,audio);
   assert.equal(writes,1,'leave current, local and other recordings alone');
  }
 }
 for(const time of [528.963,528.962,530,523,538,528.963]){
  const c=time>=528.963;
  assert.equal(track.sections[locate(track.sections,time)][1],c?'ג׳':'ב׳');
  assert.equal(track.chapters[locate(track.chapters,time)][1],track.cues[locate(track.cues,time)][3]);
 }
});

test('Summer B Q4 · partial paths and the original part C prompt survive a paused seek',()=>{
 for(const t of [1.8,60]){
  const arrows=key=>short.draw(key,t,['q4-p5.webp'],{}).match(/rotate\(/g)?.length??0;
  assert.equal(arrows('feed'),1);
  assert.equal(arrows('direct'),1);
  assert.equal(arrows('via'),3);
  const prompt=short.draw('c',t,['q4-p5.webp'],{});
  for(const label of ['q4-p5.webp','SW','T3','k2','400 V'])assert.ok(prompt.includes(label),label);
  assert.doesNotMatch(prompt,/k1|33:1|19\.70|25 kA/);
 }
 const formula=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)][10][1];
 const substitution=short.layoutLine(formula,10);
 assert.match(substitution,/13200/);
 assert.doesNotMatch(substitution,/3\.4848/);
});
