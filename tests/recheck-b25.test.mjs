import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';

// Compare the recorded passage with both playback and settled, paused frames.
async function lesson(n){
 const {rows,draw}=await import('../assets/podcast/b25/q'+n+'.mjs');
 const at=t=>rows[locate(rows,t)];
 const frame=(t,paused)=>{
  const [s,id]=at(t);
  return draw(id,paused?60:t-s,['scan.webp']).replace(/<[^>]*>/g,' ');
 };
 function expect(t,visible,absent){
  for(const paused of [true,false]){
   const msg=at(t)[1]+' at '+t+(paused?' paused':' playing');
   for(const re of visible)assert.match(frame(t,paused),re,msg);
   if(absent)assert.doesNotMatch(frame(t,paused),absent,msg);
  }
 }
 return {at,expect};
}

test('90624 B1 · keep the cross section in square millimetres during heating',async()=>{
 const {at,expect}=await lesson(1);
 expect(471,[/10 mm²/,/מילימטרים רבועים/]);
 assert.match(at(471)[2],/תיקון לקריינות/);
 assert.match(at(461)[4],/I_K\^2/);
});

test('90624 B2 · full length and opposite length belong to different calculations',async()=>{
 const {at,expect}=await lesson(2);
 expect(112,[/300 m/,/30 m/],/645|660/);
 expect(117,[/660 m/],/645/);
 assert.match(at(117)[4],/=660/);
 expect(445,[/645 m/]);
 expect(685,[/O → A → B → C/],/645/);
});

test('90624 B3 · finish typing the voltage drop before showing the result',async()=>{
 const {at,expect}=await lesson(3);
 for(const t of [495,507,517.2]){
  expect(t,[/ΔU = \?/],/15\.39/);
  assert.equal(at(t)[4],'13');
  assert.doesNotMatch(at(t)[3],/15\.39/);
 }
 expect(518.5,[/15\.3912 V/]);
 assert.equal(at(518.5)[4],'13:14');
 expect(526,[/415\.3912 V/]);
});

test('90624 B4 · the primary protection and continuous PE are visible when described',async()=>{
 const {expect}=await lesson(4);
 expect(642,[/5 kVA/,/הגנת קצר בלבד/,/צד הזינה/],/340 A/);
 expect(658,[/5 kVA/,/22\.5 A/],/340 A/);
 expect(663,[/340 A/,/22\.5 A/]);
 expect(679,[/340 A/,/gL 50 A/]);
 expect(683,[/התרעה/,/עומס יתר/,/התחממות יתר/]);
 expect(744,[/PE/,/מוליך הגנה רציף/,/K1/,/K2/],/438\.41/);
});

test('90624 B5 · reference, branch angle and line losses have distinct drawings',async()=>{
 const {expect}=await lesson(5);
 expect(110,[/U₁O ∠ 0°/],/UOB/);
 expect(462,[/משולש ההספקים/,/φ/],/120°/);
 expect(492,[/U₁₂ ∠ 30°/,/I₁₂ ∠ −23\.7917°/,/53\.7917°/],/120°/);
 for(const t of [764,779,785])expect(t,[/משולש/,/כוכב/],/1 ×|יחס הפסדים/);
 expect(788,[/1 ×/,/יחס הפסדים/]);
});

test('90624 B6 · separate the line and winding values from protection and starting',async()=>{
 const {at,expect}=await lesson(6);
 expect(1,[/משולש/],/90\.26|52\.11/);
 expect(4,[/90\.26 A/],/52\.11/);
 expect(9,[/90\.26 A/,/52\.11 A/]);
 expect(290,[/ניתוק משותף/,/הגנת מנוע/],/52\.11/);
 expect(380,[/חיבור משולש/,/זרם הקו/],/קצוות פתוחים/);
 expect(549,[/התנעה ישירה במשולש/,/6\.5 × Iₙ/],/קצוות פתוחים/);
 expect(563,[/עכבת הליפוף נשארת קבועה/]);
 assert.match(at(563)[2],/תיקון לקריינות/);
});

test('90624 B7 · distinguish charging from the return path through a fault',async()=>{
 const {expect}=await lesson(7);
 for(const t of [205,245])expect(t,[/קיבול הכבלים/,/שלושה זרמי טעינה/],/תקלה/);
 for(const t of [227,421,430])expect(t,[/קצר בין מופע לאדמה/,/זרם חוזר דרך נקודת התקלה/]);
});

test('90624 B9 · compensation, remaining reactive power, then apparent power',async()=>{
 const {at,expect}=await lesson(9);
 expect(662,[/Q₂ = \?/,/S₂ = \?/],/392\.47|1003\.53/);
 for(const t of [669,673]){
  expect(t,[/392\.47/,/S₂ = \?/],/1003\.53/);
  assert.doesNotMatch(at(t)[4],/1003\.53/);
 }
 expect(675,[/1003\.53 kVA/]);
});
