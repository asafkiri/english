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
test('97162 אביב ב׳ • העמדה, הדוגמה האומית וההמרה במחשבון',async()=>{
 const {at,frame}=await lesson(1);
 for(const [second,phase] of [[169,'power'],[187,'va'],[237,'cosZero'],[265,'route'],[283,'heat'],[377,'polar'],[380,'xy'],[385,'sumXY'],[403,'menu'],[405,'convert'],[417,'convert'],[432,'b']]){
  assert.equal(at(second)[1],phase,'time '+second);
 }
 assert.match(at(237)[4],/cos.*0.*=1/);
 assert.match(frame(406),/r ∠ θ/);
 assert.match(frame(406),/CMPLX/);
 assert.equal(bookletStep('2025-spring-b-reform-1','xy').page,6);
});
test('97162 אביב ב׳ • משולש ההספק נבנה לפני חשיפת התוצאה',async()=>{
 const ring=await lesson(2), tap=await lesson(3);
 for(const frame of [ring.frame(187),tap.frame(212)]){
  assert.match(frame,/P · kW/);
  assert.match(frame,/Q · kvar/);
  assert.match(frame,/S · kVA/);
  assert.doesNotMatch(frame,/350 m|1017\.88/);
 }
 assert.equal(tap.at(355)[4],'8');
 assert.doesNotMatch(tap.frame(355),/1017\.88/);
 assert.match(tap.frame(360),/1017\.88/);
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
