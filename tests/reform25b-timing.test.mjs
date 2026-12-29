import test from 'node:test';
import assert from 'node:assert/strict';
import * as q4 from '../assets/podcast/r25b/q4.mjs';
import * as q5 from '../assets/podcast/r25b/q5.mjs';
import * as q7 from '../assets/podcast/r25b/q7.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';

// Follow audio.currentTime through the same cue boundaries used by the player.
// Check captions and formulas as well as the illustration for early answers.
function at(track,time){
 const [start,id,title,caption,math]=track.rows.findLast(r=>r[0]<=time);
 const image=track.draw(id,time-start,['paper.webp']);
 return {id,image,content:[title,caption,math,image].join(' ')};
}
test('Reform 2025 B Q4 · the new track follows two alternative supplies and the revised load table',()=>{
 const id='2025-spring-b-reform-4';
 const current=at(q4,274);
 assert.match(at(q4,3).image,/מכונת הנשמה/);
 assert.match(at(q4,15).image,/חוסר מתח/);
 assert.match(at(q4,75).image,/438\.50 A/);
 assert.equal(at(q4,111).id,'demand');
 assert.equal(at(q4,112).id,'a');
 assert.match(at(q4,194).image,/DEG/);
 assert.match(at(q4,206).image,/SHIFT/);
 assert.equal(current.id,'ib');
 assert.match(bookletStep(id,'ib').tex,/P_\{\\max\}.*cos.*S_\{\\max\}/);
 assert.equal(bookletStep(id,'ib').page,20);
 assert.doesNotMatch(current.image,/438\.5/);
 assert.match(at(q4,285).image,/438\.50 A/);
 assert.equal(at(q4,360).id,'twoKeys');
 assert.match(at(q4,366).image,/390\.64/);
 assert.match(at(q4,386).image,/146\.17/);
 assert.match(at(q4,429).image,/224 A/);
 assert.match(at(q4,452).image,/3 × 224 × 0\.95 × 0\.70/);
 assert.doesNotMatch(at(q4,452).image,/446\.88/);
 assert.match(at(q4,456).image,/446\.88/);
 for(const name of ['method','limits','three']){
  const row=q4.rows.find(r=>r[1]===name);
  assert.equal(row[4],name==='three'?'23':null);
  assert.match(row[5].detail,name==='three'?/תקנה 8/:/90\.4.*392/);
 }
});
test('Reform 2025 B Q4 · full line current and equivalent impedances remain paired throughout Knapp',()=>{
 const id='2025-spring-b-reform-4';
 const seen=[555.2,563,568,572,591,598,606,610,624,839,868];
 const full=String.raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
 for(const t of seen){
  const {id:key,content}=at(q4,t);
  const step=bookletStep(id,key);
  assert.equal(step?.page,6,key);
  assert.equal(step.tex,full,key);
  assert.doesNotMatch(content,/P R \/ U|Q X \/ U|PR\s*\+\s*QX/);
 }
 assert.match(at(q4,598).image,/438\.50/);
 assert.match(at(q4,606).image,/0\.00463158/);
 assert.doesNotMatch(at(q4,606).content,/3\.71 V|0\.93%/);
 assert.match(at(q4,610).image,/3\.71 V/);
 assert.match(at(q4,616).content,/0\.93%/);
 const pf=[.95,.95,1,.87,.90,.85,.95],p=[12,50,7,75,66,30.6,36];
 const P=p.reduce((s,x)=>s+x,0),Q=p.reduce((s,x,i)=>s+x*Math.tan(Math.acos(pf[i])),0);
 const S=Math.hypot(P,Q),I=S*1000/(400*Math.sqrt(3));
 assert.equal(I.toFixed(2),'438.50');
 for(const [size,result] of [[95,'0.93'],[120,'0.76']]){
  const r=.022*60/size,x=.08*.060;
  const drop=Math.sqrt(3)*I*(r/3*P/S+x/3*Q/S);
  assert.equal((drop/4).toFixed(2),result);
  assert.ok(Math.abs(drop-Math.sqrt(3)*(I/3)*(r*P/S+x*Q/S))<1e-9);
 }
});
test('Reform 2025 B Q4 · switching order, alarms and delays follow the spoken sections',()=>{
 assert.deepEqual(q4.sections.map(([key])=>q4.rows.find(r=>r[1]===key)[0]),
  [0,111.834,632.675,657.785,707.325,761.153,820.353]);
 assert.match(at(q4,665).image,/438\.50 A/);
 assert.match(at(q4,675).image,/500 A/);
 assert.match(at(q4,675).image,/440 A/);
 assert.match(at(q4,741).image,/63 A/);
 assert.match(at(q4,752).image,/משגוח/);
 assert.match(at(q4,756).image,/שני המוליכים הפעילים מוגנים/);
 assert.match(at(q4,759).image,/שניהם מתנתקים יחד · ההארקה רציפה/);
 assert.match(at(q4,780).image,/שולב מכני/);
 assert.match(at(q4,784).image,/שני המגענים פתוחים/);
 for(const phase of ['switch','back','blackout']){
  for(let i=0;i<=70;i++){
   const svg=q4.draw(phase,i/10,[]);
   assert.ok((svg.match(/>סגור</g)||[]).length<=1);
  }
 }
 for(const [t,phase] of [[793,'brief'],[803,'wait'],[810,'backTime'],[817,'notify'],[904,'end']]){
  assert.equal(at(q4,t).id,phase);
 }
});
test('Spring B reform 5 · separate symbolic compensation and the two frequency results',()=>{
 for(const time of [832,852,865,871,890,898]){
  assert.doesNotMatch(at(q5,time).content,/31\.61|28\.83/);
 }
 assert.match(at(q5,832).image,/פיצוי מקומי/);
 assert.match(at(q5,900).image,/31\.61 kvar/);
 assert.doesNotMatch(at(q5,911).content,/28\.83|31\.61/);
 assert.match(at(q5,918).image,/28\.83 kvar/);
 assert.match(at(q5,929).image,/\( tan φ₁ − tan φ₂ \)/);
});
test('Spring B reform 7 · CT locations, rated ratio, theoretical limit and rounded resistor',()=>{
 for(const time of [41,65,141,879,902,911]){
  assert.doesNotMatch(at(q7,time).content,/4(?:\.00)? A|3\.99 A|400 × 5/);
 }
 assert.match(at(q7,68).image,/זרם מופע/);
 assert.match(at(q7,71).image,/זרם בנגד ההארקה/);
 assert.doesNotMatch(at(q7,419).image,/262\.43|801\.88/);
 assert.doesNotMatch(at(q7,480).image,/801\.88/);
 assert.match(at(q7,904).image,/500 ÷ 5 = 100/);
 assert.match(at(q7,916).image,/4\.00 A/);
 assert.doesNotMatch(at(q7,923).image,/4\.00 A/);
 assert.match(at(q7,926).image,/3\.99 A/);
});
