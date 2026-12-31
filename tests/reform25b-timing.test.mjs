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
test('Spring B reform 5 · branch and line currents are not interchangeable',()=>{
 assert.equal(bookletStep('2025-spring-b-reform-5','branch').page,5);
 assert.match(bookletStep('2025-spring-b-reform-5','branch').tex,/Z_\{ph\}/);
 for(const time of [223,246,258,269,277,289,301])assert.doesNotMatch(at(q5,time).content,/60\.19/);
 assert.match(at(q5,307).image,/60\.19/);
 assert.equal(at(q5,318).id,'quick');
});
test('Spring B reform 5 · break A, earth E and direction of EB',()=>{
 assert.doesNotMatch(at(q5,432).image,/I₁ = 0/);
 assert.match(at(q5,440).image,/I₁ = 0/);
 assert.match(at(q5,449).image,/E = 0 V/);
 assert.match(at(q5,460).image,/Z₃₁/);
 for(const t of [440,450,460,471,578])assert.match(at(q5,t).image,/I₁ = 0/);
 assert.match(at(q5,511).content,/V_B-V_2.*V_B-V_3/);
 assert.match(at(q5,542).image,/−115.47 V/);
 assert.doesNotMatch(at(q5,552).image,/\+115.47 V/);
 assert.match(at(q5,563).image,/\+115.47 V/);
 assert.doesNotMatch(at(q5,596).image,/I₁ = 0/);
});
test('Spring B reform 5 · fixed input power and fixed impedance parameters',()=>{
 const paper='2025-spring-b-reform-5';
 assert.equal(bookletStep(paper,'compare').page,20);
 assert.doesNotMatch(bookletStep(paper,'compare').tex,/eta|sigma/i);
 assert.equal(bookletStep(paper,'loss').page,9);
 assert.match(at(q5,645).image,/0\.3729/);
 assert.equal(at(q5,673).id,'constant');
 assert.equal(at(q5,685).id,'actual');
 assert.match(at(q5,694).image,/51\.67/);
});
test('Spring B reform 5 · separate symbolic compensation and the two frequency results',()=>{
 for(const time of [725,745,751,756,761,771,785]){
  assert.doesNotMatch(at(q5,time).content,/31\.61|28\.83/);
 }
 assert.match(at(q5,725).image,/פיצוי מקומי/);
 assert.match(at(q5,788).image,/31\.61 kvar/);
 assert.doesNotMatch(at(q5,798).content,/28\.83|31\.61/);
 assert.match(at(q5,806).image,/28\.83 kvar/);
 assert.match(at(q5,814).image,/\( tan φ₁ − tan φ₂ \)/);
 assert.match(at(q5,834).image,/209\.61 μF/);
 assert.match(at(q5,839).image,/159\.32 μF/);
});
test('Spring B reform 7 · locate the CTs and reveal each rated current only with its explanation',()=>{
 for(const time of [17,38,98,766,789,799]){
  assert.doesNotMatch(at(q7,time).content,/4(?:\.00)? A|3\.99 A|400 × 5/);
 }
 assert.match(at(q7,38).image,/זרם מופע/);
 assert.match(at(q7,38).image,/זרם בנגד ההארקה/);
 assert.doesNotMatch(at(q7,402.4).image,/262\.43|801\.88/);
 assert.doesNotMatch(at(q7,413).image,/801\.88/);
 assert.match(at(q7,423).image,/801\.88/);
 assert.match(at(q7,452).image,/300 \/ 5 A/);
 assert.match(at(q7,471).image,/1000 \/ 5 A/);
});
test('Spring B reform 7 · keep primary current while showing a break on the secondary',()=>{
 assert.match(at(q7,516).image,/משני סגור/);
 assert.doesNotMatch(at(q7,525).image,/Iₛ = 0/);
 assert.match(at(q7,531).image,/Iₛ = 0/);
 assert.match(at(q7,531).image,/הזרם בראשוני ממשיך/);
 assert.match(at(q7,542).image,/נזק לבידוד/);
 assert.match(at(q7,556).image,/5 A/);
});
test('Spring B reform 7 · keep transformer impedance, model limits and two ammeter readings distinct',()=>{
 const id='2025-spring-b-reform-7';
 for(const [cue,page] of [['phase',3],['sub',12],['setLow',20],['root',22],['verify',22]])assert.equal(bookletStep(id,cue).page,page);
 for(const time of [664.7,719])assert.match(at(q7,time).image,/0\.5184/);
 assert.doesNotMatch(at(q7,719).content,/10\.37937/);
 assert.match(at(q7,728).image,/10\.37937 Ω/);
 assert.match(at(q7,733).image,/10\.4 Ω/);
 assert.doesNotMatch(at(q7,733).content,/399\.21/);
 assert.match(at(q7,741).image,/399\.21 A/);
 assert.match(at(q7,754).image,/קיבולי הכבלים ועכבת סדר אפס/);
 assert.match(at(q7,792).image,/500 ÷ 5 = 100/);
 assert.match(at(q7,803.5).image,/4\.00 A/);
 assert.doesNotMatch(at(q7,807).image,/4\.00 A/);
 assert.match(at(q7,813).image,/3\.99 A/);
});
