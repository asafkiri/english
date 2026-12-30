import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';

async function lesson(n){
 const {rows,draw}=await import('../assets/podcast/r25b/q'+n+'.mjs');
 const at=t=>rows[locate(rows,t)];
 // The paused player requests the last animation frame of the current cue.
 const frame=t=>draw(at(t)[1],60,['original.webp']);
 return {rows,at,frame};
}
test('97162 אביב ב׳ • שאלה 1 לפי הקלטה שנייה והנוסחאון המלא',async()=>{
 const {rows,at,frame}=await lesson(1);
 for(const [second,id] of [[2,'intro'],[104,'a'],[127,'power'],[145,'va'],[182,'keystrokes'],[187,'actual'],[211,'breaker'],[230,'temp'],[249.6,'choose'],[309,'size'],[319,'b'],[331,'neutral'],[345,'copper'],[355,'c'],[381,'phase'],[444,'d'],[533,'house'],[576,'e'],[690,'summary'],[727,'end']]){
  assert.equal(at(second)[1],id,'time '+second);
 }
 assert.doesNotMatch(rows.flat().join(' '),/תיקון לקריינות|מדיח|CMPLX/);
 assert.doesNotMatch(frame(182),/16\.71/);
 assert.match(frame(187),/16\.71 A/);
 assert.match(frame(249.6),/90\.6/);
 assert.match(frame(309),/>PE</);
 assert.match(frame(533),/31\.83 A/);
 assert.equal(rows.filter(([,id,,,,,view])=>/^sum[1-7]$/.test(view)&&id!=='total'&&id!=='count'&&id!=='sumW').length,7);
 for(const [phase,page] of [['power',20],['calc',20],['phase',3],['formula',11],['limit',11]]){
  assert.equal(bookletStep('2025-spring-b-reform-1',phase).page,page);
 }
});
test('97162 אביב ב׳ • שבע השורות נצברות באותו סדר גם בדילוג לאחור',async()=>{
 const {at,frame}=await lesson(1);
 for(const [time,id,sum] of [[498,'lights',20.95],[460,'water',3],[465,'oven',6],[469,'wash',8],[473,'ac',13],[482,'actualEV',15.2],[491,'outlets',18.95],[498,'lights',20.95]]){
  assert.equal(at(time)[1],id);
  assert.ok(frame(time).includes('>'+sum+' kW<'));
 }
 assert.doesNotMatch(frame(473),/11 × 0\.2/);
 assert.match(frame(482),/1 × 11 × 0\.2/);
 assert.match(frame(491),/15 × 2\.5 × 0\.1/);
 assert.doesNotMatch(frame(491),/10 × 0\.2 × 1/);
 assert.match(frame(498),/10 × 0\.2 × 1/);
});
test('97162 אביב ב׳ • עקומות ושתי עכבות בנתיב התקלה',async()=>{
 const {at,frame}=await lesson(1);
 assert.equal(at(604)[1],'trace');
 assert.doesNotMatch(frame(604),/≈ 200 A/);
 assert.match(frame(609),/original\.webp.*≈ 200 A/);
 assert.match(frame(626),/>עומס</);
 assert.match(bookletStep('2025-spring-b-reform-1','formula').tex,/Z_L\+Z_E/);
 assert.equal(at(640)[4],'21');
 assert.match(at(665)[3],/מלמטה/);
 assert.match(at(670)[3],/המזערי/);
});
test('97162 אביב ב׳ • משולש ההספק נבנה לפני חשיפת התוצאה',async()=>{
 const ring=await lesson(2), tap=await lesson(3);
 for(const frame of [ring.frame(171),tap.frame(210)]){
  assert.match(frame,/P · kW/);
  assert.match(frame,/Q · kvar/);
  assert.match(frame,/S · kVA/);
  assert.doesNotMatch(frame,/350 m|1017\.88/);
 }
 assert.equal(tap.at(316)[4],'8');
 assert.doesNotMatch(tap.frame(316),/1017\.88/);
 assert.match(tap.frame(323),/1017\.88/);
});
test('97162 אביב ב׳ • מפרידים את הפיצוי הנדרש מהדירוג הנקוב',async()=>{
 const {frame,at}=await lesson(6);
 for(const s of [595,604,611,623,629])assert.doesNotMatch(frame(s),/480 V|1\.44/);
 assert.match(frame(595),/27\.71688 kvar/);
 assert.match(frame(629),/8\.80 kvar/);
 assert.match(frame(695),/8\.80 kvar/);
 assert.match(at(695)[3],/8\.80 קילו־ואר/);
 assert.doesNotMatch(frame(695),/12\.67/);
 assert.match(frame(709),/12\.67/);
});
test('97162 אביב ב׳ • מרחקי הבריכה והזוויות לפי סדר הקריינות',async()=>{
 const {rows,at,frame}=await lesson(8);
 for(const [s] of rows){
  if(s<319.6)assert.doesNotMatch(frame(s),/9\.22|9\.219/);
  if(s<387)assert.doesNotMatch(frame(s),/56\.94/);
 }
 assert.match(frame(191),/h = 6 m/);
 assert.match(frame(242),/ellipse/);
 assert.equal(at(315)[4],'4');
 assert.match(frame(321),/9\.22/);
 assert.match(frame(373),/45°/);
 assert.equal(at(383)[4],'6');
 assert.match(frame(388),/56\.94/);
});

test('97162 אביב ב׳ • החתכים בטבעת נחשפים עם הקריינות ומתאפסים בחזרה לאחור',async()=>{
 const {rows,at,frame}=await lesson(2);
 assert.doesNotMatch(rows.map(row=>row.slice(1).join(' ')).join(' '),/17\.5\b|תיקון לקריינות/);
 const values=['32.41','44.04','44.72','34.58'];
 for(const [time,id,shown] of [[536,'cutA',1],[540,'cutB',2],[545,'cutC',3],[549,'sizeD',4],[536,'cutA',1],[565,'select',4]]){
  assert.equal(at(time)[1],id);
  const svg=frame(time);
  values.forEach((n,i)=>assert.equal(svg.includes(n+' mm²'),i<shown,id+' '+n));
 }
 assert.equal(bookletStep('2025-spring-b-reform-2','sizeD').page,7);
 assert.match(at(549)[4],/34\.58/);
 assert.match(frame(565),/50 mm²/);
 for(const [time,id] of [[584,'sub'],[587,'minimum'],[708,'steady'],[721,'max'],[750,'amps']]){
  assert.equal(at(time)[1],id);
 }
 assert.doesNotMatch(bookletStep('2025-spring-b-reform-2','steady').tex,/1\.1/);
 assert.match(bookletStep('2025-spring-b-reform-2','max').tex,/1\.1/);
});

test('97162 אביב ב׳ • דרגות השנאי לפי סדר ההקלטה הערוכה',async()=>{
 const {rows,at,frame}=await lesson(3);
 assert.doesNotMatch(rows.map(r=>r.slice(1).join(' ')).join(' '),/411\.35|תיקון לקריינות/);
 for(const [second,id] of [[349,'r'],[403,'zt'],[429,'xResult'],[484,'dropTotal'],[571,'oneIdle'],[573,'one'],[582,'twoIdle'],[590,'nameplate'],[597,'two'],[571,'oneIdle']]){
  assert.equal(at(second)[1],id);
 }
 assert.match(frame(571),/410\.26 V/);
 assert.doesNotMatch(frame(571),/392\.96 V|403\.75 V/);
 assert.match(frame(573),/392\.96 V/);
 assert.match(frame(590),/20\.9 kV/);
 assert.doesNotMatch(frame(590),/403\.75 V/);
 assert.match(frame(597),/403\.75 V/);
 assert.equal(bookletStep('2025-spring-b-reform-3','oneIdle').page,21);
});
test('97162 אביב ב׳ • מתמיד במתח נקוב, מתמיד מרבי ומעבר ללוח 1',async()=>{
 const {at,frame}=await lesson(3);
 const book=id=>bookletStep('2025-spring-b-reform-3',id);
 assert.equal(at(612)[1],'b');
 assert.match(at(612)[2],/מתמיד/);
 assert.doesNotMatch(frame(777),/18\.56 kA/);
 assert.match(frame(784),/18\.56 kA/);
 assert.doesNotMatch(frame(784),/16\.88 kA/);
 assert.match(frame(794),/18\.56 kA.*16\.88 kA/);
 assert.equal(book('nominal').page,11);
 assert.doesNotMatch(book('nominal').tex,/1\.1/);
 assert.match(book('max').tex,/1\.1/);
 assert.match(book('result').tex,/1\.1/);
 assert.doesNotMatch(frame(868),/11\.50 kA/);
 assert.match(frame(873),/11\.50 kA/);
 assert.match(frame(794),/16\.88 kA/);
});
test('97162 אביב ב׳ • המרווח מקצה המגירה ורציפות המוליכים בהחלפה',async()=>{
 const {at,frame}=await lesson(3);
 assert.match(frame(925),/0\.80 m.*1\.00 m/);
 assert.doesNotMatch(frame(939),/0\.60 m/);
 assert.match(frame(947),/0\.60 m/);
 assert.match(frame(987),/PEN.*TN-C-S/);
 assert.match(frame(1012),/TN-S/);
 for(const t of [1029,1038,1044]){
  assert.match(frame(t),/>N<.*>PE</);
 }
 assert.equal(at(1038)[1],'move');
 assert.match(frame(1044),/3 קטבים/);
});
