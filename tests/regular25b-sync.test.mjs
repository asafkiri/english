import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';

// Timestamps are relative to the published 90624 Spring B recordings. Inspect the
// settled illustration too: pause, seek and reduced motion may bypass animation.
const tracks=new Map();
for(const n of [1,2,3,4,5,6,7,9]){
 const {rows,draw}=await import('../assets/podcast/b25/q'+n+'.mjs');
 const at=t=>rows[locate(rows,t)];
 const diagram=(t,settled=false)=>draw(at(t)[1],settled?60:t-at(t)[0],['scan.webp']);
 const before=(second,re)=>{
  for(const [s,key,title,caption,formula] of rows){
   if(s>=second)break;
   const frame=diagram(s,true).replace(/<[^>]*>/g,' ');
   assert.doesNotMatch([frame,title,caption,formula].join(' '),re,'Q'+n+' '+key+' at '+s+' s');
  }
 };
 tracks.set(n,{at,diagram,before});
}
test('90624 B1 · breaker choice precedes comparison of corrected cable ratings',()=>{
 const {before,diagram}=tracks.get(1);
 before(58.9,/4\.4(?!\d)/);
 before(203.7,/33\.43/);
 before(294.1,/43\.96/);
 before(445.8,/23\.15/);
 before(469.75,/35\.17/);
 before(511,/40\.75/);
 before(580.1,/200\s*A/);
 before(613.15,/1\.15/);
 before(326.95,/39\.13/);
 before(344.1,/51\.87/);
 before(518.78,/61\.91/);
 assert.doesNotMatch(diagram(202,true),/51\.87/);
 assert.match(diagram(211),/32 A/);
 assert.match(diagram(215),/40 A/);
 assert.match(diagram(328),/39\.13 A/);
 assert.match(diagram(345),/51\.87 A/);
});
test('90624 B2 · convert reactance units, then add drops before the voltage at C',()=>{
 const {before,diagram}=tracks.get(2);
 before(735.366,/387\.68/);
 assert.match(diagram(637),/0\.1 Ω\/km/);
 assert.match(diagram(642),/0\.0001 Ω\/m/);
 assert.match(diagram(729),/12\.321 V/);
 assert.match(diagram(738),/387\.68/);
});
test('90624 B2 · signs and results stay with the relevant part of the recording',()=>{
 const {at,diagram,before}=tracks.get(2);
 before(255.73,/31\.788/);
 assert.match(diagram(259,true),/−31\.788°/);
 assert.match(at(259)[4],/-\\cos/);
 assert.match(diagram(284,true),/−40\.56/);
 before(543.7,/37\.04/);
 assert.doesNotMatch(diagram(532,true),/37\.04/);
 assert.match(diagram(550,true),/Q = \+37\.04 kvar/);
 before(677.15,/53\.85/);
 assert.equal(at(664)[4],'34');
 assert.match(diagram(664,true),/58 × 400 × 15\.9432/);
 assert.match(diagram(680,true),/53\.85 mm²/);
 assert.match(diagram(692,true),/70 mm²/);
 before(878.64,/65\.19/);
 assert.match(diagram(870,true),/0\.00389685/);
 before(893.25,/5\.80/);
 assert.equal(at(890)[1],"compare");
 assert.match(at(895)[4],/5\.80/);
 assert.match(diagram(882,true),/65\.19 kA/);
});
test('90624 B3 · impedance reflection precedes the six parallel conductors',()=>{
 const {diagram,before}=tracks.get(3);
 before(823.4,/0\.32588/);
 for(const second of [790,804,817,822,830,836]){
  const svg=diagram(second,true);
  assert.match(svg,/400 \/ 33 000/);
  assert.doesNotMatch(svg,/240 mm|שישה מוליכים/);
 }
 assert.match(diagram(821),/1000.*mΩ/);
 assert.match(diagram(828),/0\.32588 mΩ/);
 assert.match(diagram(858),/שישה מוליכים/);
});
test('90624 B4 · audible and visual alarm with supply maintained',()=>{
 const {before,diagram}=tracks.get(4);
 before(394,/553\.28/);
 assert.match(diagram(697.7),/משגוח בידוד/);
 assert.doesNotMatch(diagram(697.7,true),/התרעה באור ובקול/);
 for(const t of [699,701,704.8]){
  const svg=diagram(t);
  assert.match(svg,/משגוח בידוד/);
  assert.match(svg,/התרעה באור ובקול/);
  assert.match(svg,/בפעולה/);
 }
});
test('90624 B5 · impedance triangle at 50 Hz before the current vectors',()=>{
 const {before,diagram}=tracks.get(5);
 before(231.65,/7\.78707/);
 for(const t of [216,225,233]){
  const svg=diagram(t,true);
  assert.match(svg,/R = 4\.6/);
  assert.match(svg,/6\.28319/);
  assert.match(svg,/\|Z\|/);
  assert.doesNotMatch(svg,/120°|7\.53982/);
 }
 assert.match(diagram(233),/7\.78707/);
 assert.match(diagram(251),/53\.7917°/);
 assert.match(diagram(640),/7\.53982/);
});
test('90624 B5 · the disconnected line and the direction of OB survive seeking',()=>{
 const {before,diagram,at}=tracks.get(5);
 before(551.2,/115\.47|תיקון לקריינות|120 וולט/);
 assert.match(diagram(22,true),/מתח מסוכן/);
 assert.match(diagram(500,true),/I₁ = 0/);
 assert.match(diagram(563,true),/VB = −115\.47 V/);
 assert.match(at(574)[4],/U_\{OB\}=V_O-V_B/);
 before(586.15,/\+115\.47/);
 assert.match(diagram(587,true),/UOB = \+115\.47 V/);
 assert.doesNotMatch(diagram(584,true),/\+115\.47/);
 assert.match(diagram(836,true),/UOB = \+115\.47 V/);
 before(646.85,/0\.5208/);
 before(690.05,/78\.44/);
});
test('90624 B6 · direct and star starting line currents are distinct from winding current',()=>{
 const {diagram,before}=tracks.get(6);
 before(194.1,/230\.94/);
 before(486.45,/586\.71/);
 before(500.95,/195\.57/);
 before(544.7,/0\.91/);
 before(558.1,/0\.77/);
 before(565.89,/0\.7007/);
 before(593.75,/142\.71/);
 before(617.1,/98\.1/);
 before(636.4,/126\.13/);
 before(738.76,/59\.65/);
 before(762.43,/40\.35/);
 assert.match(diagram(412),/52\.11 A/);
 assert.match(diagram(497),/586\.71 A ÷ 3/);
 assert.match(diagram(502),/195\.57 A/);
 for(const t of [479,490,493,497,502,515])assert.doesNotMatch(diagram(t,true),/52\.11/);
});
test('90624 B6 · keep K1 closed during the gap, trace the two ranges on the actual scan',()=>{
 const {at,diagram}=tracks.get(6);
 for(const [sec,y,d] of [[158,'סגור','פתוח'],[210,'פתוח','פתוח'],[234,'פתוח','סגור']]){
  const txt=[...diagram(sec,true).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m=>m[1]);
  assert.deepEqual(txt.slice(0,6),['K1','סגור','KY',y,'KΔ',d]);
 }
 assert.match(diagram(210),/ייתכן מתח/);
 assert.match(diagram(825),/href="scan.webp"/);
 assert.notEqual(diagram(822.9),diagram(825,true));
 assert.match(diagram(830,true),/2 kA/);
 assert.doesNotMatch(diagram(830,true),/>18<|>12<|>10<|>5</);
 assert.match(diagram(846,true),/>5<.*>10<.*>12<.*>18</);
 assert.match(at(850)[4],/12.*18/);
 assert.match(at(869)[2],/אי אפשר להבטיח/);
 assert.match(at(942)[3],/כושר ההפסקה/);
});
test('90624 B7 · results follow the edited narration, including after a seek',()=>{
 const {at,before,diagram}=tracks.get(7);
 for(const [t,pattern] of [
  [512.65,/157\.46/],[531.35,/721\.69/],[595.6,/3\.94/],[604.95,/4\.81/],
  [776.08,/4156\.92/],[857.42,/0\.576/],[966.07,/41\.56/],[972.26,/42\s*Ω/],
  [980.75,/98\.97/],[1082.55,/3\.30/],[1092.73,/3\.33/]
 ])before(t,pattern);
 assert.match(diagram(577),/200 \/ 5 A/);
 assert.match(diagram(577),/750 \/ 5 A/);
 assert.equal(at(706)[1],'risk');
 assert.equal(at(709)[1],'damage');
 for(const t of [858,865,875])assert.match(diagram(t,true),/0\.576 Ω/);
 for(const t of [982,1010,1020]){
  const svg=diagram(t,true);
  assert.match(svg,/R = 42 Ω/);
  assert.match(svg,/98\.97 A/);
 }
 assert.match(diagram(1010),/קיבול הכבלים/);
 assert.match(diagram(1056),/רק זרם ענף הנגד/);
 assert.match(diagram(1084),/3\.30 A/);
 assert.match(diagram(1095),/3\.33 A/);
 assert.equal(at(1176)[1],'review');
});
test('90624 B9 · stay on panel 1 through reactive power, then compare the other panels',()=>{
 const {at,diagram,before}=tracks.get(9);
 before(514,/95\.896|66\.932/);
 assert.match(diagram(505),/306 kW/);
 assert.doesNotMatch(diagram(505,true),/189\.642/);
 for(const t of [509,511,513.8]){
  assert.equal(at(t)[7],'one');
  assert.match(diagram(t),/189\.642/);
  assert.match(diagram(t),/kvar/);
 }
 assert.equal(at(514.2)[7],'loads');
 assert.match(diagram(515),/95\.896/);
 assert.match(diagram(520),/592\.469/);
 before(660,/392\.47/);
});
