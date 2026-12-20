import test from 'node:test';
import assert from 'node:assert/strict';
import {rows,sections,draw} from '../assets/podcast/b25/q8.mjs';
import {locate} from '../assets/podcast/player.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';

const at=t=>rows[locate(rows,t)];
const frame=t=>draw(at(t)[1],t-at(t)[0],['scan.webp']);
const start=id=>rows.find(row=>row[1]===id)[0];
test('90624 Spring B 2025 Q8 · section jumps follow spoken introductions',()=>{
 assert.deepEqual(sections.map(([key])=>start(key)),[0,179.3,551.7,656.38,809.8,892.1,1007.38]);
 for(const [key] of sections.slice(1)){
  assert.notEqual(at(start(key)-.1)[1],key);
  assert.equal(at(start(key))[1],key);
 }
});
test('Pool · listening checkpoints on the original 1079.171 s recording',()=>{
 // Independent samples within speech, including times where the former plan was out of order.
 for(const [second,id] of [
  [3,'intro'],[91,'degrees'],[99,'read'],[110,'basin'],[115,'heightOnly'],[130,'columns'],
  [139,'pointA'],[142,'pointB'],[146,'pointC'],[166,'hemi'],[183,'a'],
  [212,'wallX'],[217,'lampX'],[222,'xSetup'],[230,'x'],[232,'length'],[239,'lampY'],
  [243,'ySetup'],[247,'y'],[256,'sketch'],[265,'two'],[279,'height'],[281,'tan'],
  [289,'tanKeys'],[297,'alpha1'],[303,'four'],[315,'diagonal'],[328,'distance'],
  [339,'farKeys'],[351,'alpha2'],[373,'cosine'],[394,'all'],[408,'factor'],
  [449,'powerKey'],[455,'denominator'],[471,'calc'],[491,'flux'],[504,'solid'],[533,'answer'],
  [553,'b'],[573,'lm'],[591,'eta'],[619,'watt'],[628,'extra'],[670,'moveB'],[685,'pair'],
  [716,'offset'],[733,'db'],[750,'ab'],[779,'cosB'],[792,'lux'],[822,'givenC'],
  [848,'zero'],[875,'heightC'],[880,'resultC'],[898,'e'],[950,'volts'],[971,'leak'],
  [982,'emptyPool'],[998,'supply'],[1026,'allB'],[1039,'recap'],[1078,'end']
 ])assert.equal(at(second)[1],id,'at '+second+'s');
 assert.match(frame(243),/17 m/);
 assert.match(frame(243),/>A</);
 assert.match(frame(267),/3, 4/);
 assert.match(frame(298),/45°/);
 assert.match(frame(303),/1, 2, 5, 6/);
 for(const [s] of rows){
  if(s<295.96)assert.doesNotMatch(draw(at(s)[1],60,['scan.webp']),/45°|9\.21954|56\.94/);
  if(s<348.2)assert.doesNotMatch(draw(at(s)[1],60,['scan.webp']),/56\.94/);
 }
});
test('Pool · full light equation, shared calculations and unrounded results',()=>{
 for(const id of ['formula','all','calcB','numeric']){
  const ref=bookletStep('2025-spring-b-8',id);
  assert.equal(ref.page,19);
  assert.equal(ref.tex,String.raw`E_P=\frac{I_{\alpha}\,(\cos\alpha)^3}{h^2}`);
 }
 const coefficient=d=>Math.cos(Math.atan(d/6))**3;
 const I=200*6**2/(2*coefficient(6)+4*coefficient(Math.hypot(6,7)));
 assert.equal(I.toFixed(2),'5308.78');
 assert.equal((2*Math.PI*I).toFixed(0),'33356');
 assert.equal((2*Math.PI*I/100).toFixed(2),'333.56');
 assert.equal((2*I*coefficient(Math.hypot(6,1.5))/36).toFixed(2),'99.57');
 assert.equal(at(297)[4],'4');
 assert.equal(at(533)[4],'17');
 assert.equal(at(617)[4],'21');
 assert.equal(at(792)[4],'28');
});
