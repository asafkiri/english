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
for(const [n,track,duration] of [[1,pi,977.815],[2,hall,1440.217],[3,ring,879.641],[4,short,816.019],[5,payback,1255.178],[6,feeders,904.254],[7,earthing,1099.766],[8,mixed,924.247]]){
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
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,''));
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
 assert.equal(at(hall,843)[6],'bank52');
 assert.equal(at(hall,908)[4],'14');
 assert.equal(at(hall,999)[4],'18');
 assert.equal(at(hall,1227)[6],'command');
});

test('ring reversal and signed instantaneous current remain synced with their narration',()=>{
 const at=(track,t)=>track.rows.findLast(row=>row[0]<=t);
 assert.equal(at(ring,747)[1],'neg');
 assert.match(ring.draw('neg',60,[],{}),/1.491 A/);
 assert.match(ring.draw('neg',60,[],{}),/85.727 A/);
 assert.equal(at(short,530)[1],'instant');
 assert.match(short.draw('instant',60,[],{}),/−972.9 A/);
 assert.equal(at(short,790)[1],'extresult');
 assert.match(short.draw('extresult',60,[],{}),/26.3 kA/);
});

test('Summer B Q5–6 maintain the distinctions emphasized by the recording',()=>{
 const at=(track,t)=>track.rows.findLast(row=>row[0]<=t);
 assert.equal(at(payback,313)[1],'tvcalc');
 assert.equal(at(payback,409)[1],'lossTotal');
 assert.match(payback.draw('lossTotal',60,[],{}),/25%/);
 assert.equal(at(payback,877)[4],'27');
 assert.equal(at(payback,1150)[4],'37:39');
 assert.match(feeders.draw('three',60,[],{}),/0.79/);
 assert.match(feeders.draw('regroup',60,[],{}),/0.75/);
 assert.equal(at(feeders,606)[1],'voltage');
 assert.match(feeders.draw('voltage',60,[],{}),/396.60 V/);
 assert.match(feeders.draw('verify',60,[],{}),/0.9361/);
 assert.equal(at(feeders,807)[1],'wireRule');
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
