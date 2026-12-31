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
 assert.doesNotMatch(show(458),/20\.95|31\.83|מדיח/);
 assert.match(show(482),/11 × 0\.2/);
 assert.match(show(491),/בתי תקע/);
 assert.doesNotMatch(show(491),/10 × 0\.2 × 1/);
 assert.match(show(498),/10 × 0\.2 × 1/);
 assert.match(show(508),/20\.95/);
 assert.doesNotMatch(show(527),/31\.83/);
 assert.match(show(535),/31\.83/);
 assert.match(show(597),/× 10/);
 assert.doesNotMatch(show(604),/1\.15|2\.30/);
 assert.match(show(610),/≈ 200 A/);
 assert.match(show(640),/1\.15/);
});
test('Reform 2025 B · segment direction, delayed drop calculation and the corrected D limit',async()=>{
 const show=await at(2);
 for(const time of [452,495,510,516,521])assert.doesNotMatch(show(time),/4\.60143|44\.72/);
 assert.match(show(454),/1000 Pᵢ R .*1000 Qᵢ X/);
 assert.match(show(519),/−20\.451/);
 assert.match(show(523),/4\.60143/);
 assert.match(show(421),/−130\.797.*−33\.583.*\+130\.797.*\+33\.583/);
 const d=70*130.797/(58*(4.8-.007*33.583));
 assert.ok(show(549).includes(d.toFixed(2)));
 assert.doesNotMatch(show(549),/תיקון לקריינות|17\.5/);
 assert.match(show(565),/50 ממ״ר/);
 assert.doesNotMatch(show(580),/4\.60143|10\.786/);
 assert.match(show(584),/10\.786/);
 assert.match(show(588),/10\.79 V/);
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
 assert.doesNotMatch(nine(612),/1097\.30/);
 assert.match(nine(680),/200 kvar/);
 assert.doesNotMatch(nine(680),/0\.92035/);
 assert.doesNotMatch(nine(720),/200 kvar|57\.74/);
 assert.match(nine(903),/0\.92035/);
});
