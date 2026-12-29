import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';

async function at(n) {
 const {rows,draw}=await import('../assets/podcast/r25b/q'+n+'.mjs');
 return time=>{
  const [start,id,title,caption,math]=rows[locate(rows,time)];
  const frame=t=>draw(id,t,['paper.webp']);
  return [id,title,caption,math,frame(time-start),frame(60)].join(' ');
 };
}
test('Reform 2025 B · demand follows the table and the graph follows the change of scale',async()=>{
 const show=await at(1);
 assert.doesNotMatch(show(814),/20\.95|31\.83/);
 assert.match(show(838),/בתי תקע/);
 assert.match(show(862),/מדיח/);
 assert.match(show(871),/0\.2/);
 assert.match(show(879),/25 אמפר/);
 assert.match(show(905),/8\.29/);
 assert.match(show(921),/20\.95/);
 assert.match(show(1200),/× 10/);
 assert.doesNotMatch(show(1236),/1\.15|2\.30/);
 assert.match(show(1257),/1\.15/);
});
test('Reform 2025 B · segment direction, delayed drop calculation and the corrected D limit',async()=>{
 const show=await at(2);
 for(const time of [488,518,539,547])assert.doesNotMatch(show(time),/4\.60143|44\.72/);
 assert.match(show(488),/1000 Pᵢ R .*1000 Qᵢ X/);
 assert.match(show(547),/−20\.451/);
 assert.match(show(555),/4\.60143/);
 const d=70*130.797/(58*(4.8-.007*33.583));
 assert.ok(show(586).includes(d.toFixed(2)));
 assert.match(show(586),/תיקון לקריינות/);
 assert.match(show(594),/50 ממ״ר/);
});
test('Reform 2025 B · voltage drop, density and capacitor branches stay on the current step',async()=>{
 const four=await at(4),six=await at(6),nine=await at(9);
 assert.match(four(169),/Q הוא ההספק ההיגבי/);
 for(const t of [555.5,566,572,606,610]){
  assert.doesNotMatch(four(t),/P R \/ U|Q X \/ U|446\.88/);
 }
 assert.match(four(606),/438\.50/);
 assert.match(four(617),/0\.93%/);
 for (const t of [341,370])assert.doesNotMatch(six(t),/45\.06|33\.36|21\.82/);
 assert.match(six(397),/45\.06/);
 assert.doesNotMatch(nine(654),/1097\.30/);
 assert.match(nine(720),/200 kvar/);
 assert.doesNotMatch(nine(720),/0\.92035/);
 assert.match(nine(965),/0\.92035/);
});
