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
 for(const t of [389.5,400,408])expect(t,[/10 mm²/,/מילימטרים רבועים/]);
 assert.equal(at(389.5)[4],'9');
 assert.match(at(384)[5].detail,/25\(ד\).*130/);
 assert.equal(at(408)[5],'14');
 assert.match(at(408)[3],/זמן הניתוק/);
});

test('90624 B1 · limit on current, separate disconnection check and complete fault loops',async()=>{
 const {at,expect}=await lesson(1);
 const {draw,rows}=await import('../assets/podcast/b25/q1.mjs');
 assert.doesNotMatch(JSON.stringify(rows),/תיקון לקריינות|סנטימטר/);
 for(const [t,id] of [[185.8,'calc'],[264.9,'temp'],[272,'soil'],[356,'trip'],[365,'verify'],[426,'other'],[437,'ev'],[552,'curves'],[559,'fuse'],[568,'trace'],[581,'limit'],[600,'inverse'],[614,'value'],[653,'fix'],[658,'separate'],[664,'e'],[693,'pen'],[702,'return'],[730,'tt'],[739,'soilReturn'],[748,'safe']]){
  assert.equal(at(t)[1],id,t+' s');
 }
 assert.match(draw('limit',60,['scan.webp']),/href="scan\.webp"/);
 assert.equal(at(614)[4],'15');
 assert.match(at(653)[4],/lesssim200.*gtrsim1\.15/);
 assert.match(at(658)[5].detail,/42.*137/);
 expect(710,[/TN-C-S/,/PEN/,/איפוס/,/מכונת כביסה/]);
 expect(740,[/TT/,/אלקטרודות/,/אין גישור|קרקע/],/PEN/);
 assert.match(draw('return',60,[]),/M73 229V217[^"]+H550H608[^"]+H554H350V229H73"/);
 assert.match(draw('soilReturn',60,[]),/M73 229V217[^"]+H550H608[^"]+H554H350V337Q211 376 73 337V229"/);
 expect(748,[/לא פותחים לוח/,/TT/,/TN-C-S/]);
});

test('90624 B2 · full length and opposite length belong to different calculations',async()=>{
 const {at,expect}=await lesson(2);
 expect(77,[/300 m/,/30 m/],/645|660/);
 expect(83,[/660 m/],/645/);
 assert.match(at(83)[4],/=660/);
 expect(381,[/645 m/]);
 expect(617,[/O → A → B → C/],/645/);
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
 expect(91,[/U₁O ∠ 0°/],/UOB/);
 expect(425,[/משולש ההספקים/,/φ/],/120°/);
 expect(456,[/U₁₂ ∠ 30°/,/I₁₂ ∠ −23\.7917°/,/53\.7917°/],/120°/);
 for(const t of [719.5,728,736])expect(t,[/משולש/,/כוכב/],/1 ×|יחס הפסדים/);
 expect(742,[/1 ×/,/יחס הפסדים/]);
});

test('90624 B6 · separate the line and winding values from protection and starting',async()=>{
 const {at,expect}=await lesson(6);
 expect(1,[/משולש/],/90\.26|52\.11/);
 expect(4,[/90\.26 A/],/52\.11/);
 expect(9,[/90\.26 A/,/52\.11 A/]);
 expect(255,[/ניתוק משותף/,/הגנת מנוע/],/52\.11/);
 expect(380,[/חיבור משולש/,/זרם הקו/],/קצוות פתוחים/);
 expect(482,[/התנעה ישירה במשולש/,/6\.5 × Iₙ/],/קצוות פתוחים/);
 expect(493,[/עכבת הליפוף נשארת קבועה/]);
 assert.match(at(493)[5].detail,/2\.7.*28/);
 assert.equal(at(493)[4],String.raw`I_{st\,Y}=\frac{I_{st\,\Delta}}{3}`);
 assert.match(at(407)[5].detail,/37.*191/);
 assert.equal(at(628)[1],'seventy');
 assert.equal(at(645)[4],'16');
 assert.equal(at(674)[5],'9');
 assert.equal(at(825)[1],'cut');
 expect(846,[/2 kA/,/12/,/18/],/10 עד 18/);
 assert.equal(at(957)[1],'review');
});

test('90624 B7 · distinguish charging from the return path through a fault',async()=>{
 const {expect}=await lesson(7);
 for(const t of [132,146,170])expect(t,[/קיבול הכבלים/,/שלושה זרמי טעינה/],/תקלה/);
 for(const t of [152,330,344])expect(t,[/קצר בין מופע לאדמה/,/זרם חוזר דרך נקודת התקלה/]);
});

test('90624 B7 · distinguish the rating from saturation and the open CT hazard',async()=>{
 const {expect}=await lesson(7);
 expect(555,[/חריגה מהדירוג לבדה אינה מוכיחה רוויה/]);
 expect(650,[/משני סגור/,/כמעט מאזנות/]);
 expect(670,[/משני פתוח/,/הזרם בראשוני ממשיך/]);
 expect(710,[/זרם משני נקוב/,/5 A/,/אינו מגביל את מתח ההדקים/]);
 expect(721,[/אסור לפתוח את המשני/]);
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
