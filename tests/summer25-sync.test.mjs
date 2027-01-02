import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';
import * as core from '../assets/podcast/s25a/core.mjs';
import * as barn from '../assets/podcast/s25b/barn.mjs';
import * as neutral from '../assets/podcast/s25b/neutral.mjs';
import * as ring from '../assets/podcast/s25b/ring.mjs';
import * as generator from '../assets/podcast/s25b/generator.mjs';
import * as tap from '../assets/podcast/s25b/tap.mjs';
import * as short from '../assets/podcast/s25b/short.mjs';
import * as coil from '../assets/podcast/s25b/coil.mjs';
import * as lighting from '../assets/podcast/s25b/lighting.mjs';

const at=(track,t)=>track.rows[locate(track.rows,t)];
const frame=(track,t,elapsed=60)=>track.draw(at(track,t)[1],elapsed,['scan.webp']);

// Times independently sampled from the published AAC files, in seconds.
test('Summer 2025 · the spoken exercise continues until the next topic begins',()=>{
 for(const [track,points] of [
  [core,[[110,'first'],[113,'second'],[124,'third'],[410,'resultA'],[411,'b'],
   [605,'iraSub'],[617,'hypAlt'],[619,'altDone'],[622,'options'],[628,'back'],[629,'c'],[637,'ring'],
   [654,'green'],[663,'orange'],[673,'measured'],[714,'d'],[727,'ct2'],[748,'zero'],[810,'recapAlt'],[833,'end']]],
  [barn,[[515,'ratingBarn'],[533,'barnI'],[537.2,'barnResult'],[557,'resistance'],[566,'balanced'],[578,'drop'],
   [590.2,'dropWait'],[590.8,'volts'],[598,'dropPct'],[675.3,'addL'],[680,'addPE'],[693,'polar'],[713.5,'waitFault'],
   [714.3,'faultCurrent'],[718,'lag'],[738,'alternate'],[758,'assume'],[783.5,'maxKeys'],[784,'answer3'],[824,'end']]],
  [neutral,[[745,'noAppliance'],[755.6,'disconnected'],[759.9,'disconnected'],[761,'answerC'],[773.4,'d'],[798.6,'tt']]],
  [ring,[[146,'setup'],[160,'a'],[195,'loads'],[209,'complex'],[218,'givenA'],[226,'aLoad'],[242,'ampsA'],[653,'b'],[931,'c'],[1181,'ub'],[1195,'d'],[1361,'summary'],[1430,'answerU'],[1450,'end']]],
  [generator,[[459.5,'qSum'],[585.9,'step'],[586.1,'connection'],[1228,'pipeCold'],[1231,'pipeHeat'],[1242,'e'],[1274,'fireOnly'],[1310,'fireTime']]],
  [tap,[[749,'breaker'],[749.2,'d'],[756,'def'],[765,'outage'],[769,'backup'],[775,'supply'],
   [781,'partial'],[788,'critical'],[792.8,'e'],[806,'neutralGrid'],[826.1,'transfer'],[829.2,'neutralOpen'],
   [832.3,'neutralGen'],[835.7,'genBond'],[841,'bars'],[854.3,'figure'],[858.1,'pe'],[865,'answerE'],
   [869.1,'summary'],[878,'recapDrop'],[896,'recapPower'],[911,'recapCurrent'],[929,'recapPE'],[952,'finish']]],
  [short,[[103,'open'],[106,'a'],[375,'amps'],[514,'resultA'],[555,'b'],[659,'nominal2'],
   [679,'c'],[809,'tauOpen'],[873,'coefficient'],[884,'peakResult'],[896,'d'],[989,'closed'],[996,'e'],
   [1039,'tauClosed'],[1045,'reapply'],[1050,'peak2'],[1079,'closedInput'],[1089,'closedShock'],
   [1169,'square'],[1178,'force'],[1189,'stress'],[1199,'approx'],[1237,'natural'],[1243,'excitation'],
   [1249,'bands'],[1254,'firstBand'],[1261,'secondBand'],[1265,'summary'],[1274,'summary']]],
  [coil,[[406.89,'rating'],[417.5,'rating'],[418.59,'check'],[421.59,'c'],
   [434.8,'charge'],[437.1,'chargeKeys'],[439.1,'chargeValue'],[441,'phase'],[447.2,'triple'],
   [449,'tripleKeys'],[450.6,'faultCharge'],[731.97,'splitE'],[734.7,'parallelLeak'],[737.5,'oneKm'],
   [744,'resistance'],[747.27,'ohmKeys'],[748.5,'ohm'],[751.9,'mega'],[755.4,'checkE'],[760.97,'summary']]],
  [lighting,[[143.2,'assume'],[151,'three'],[157,'degrees'],[165,'a'],[185,'formula'],[207,'alignment'],[226,'legs'],[239,'angle'],[248,'keys'],[258,'mid'],[305,'side'],[335,'alpha'],[352,'sideAngle'],[363,'groundDistance'],[385,'r'],[409,'span'],[420,'b'],[521,'far'],[527,'farE'],[562,'c'],[622,'hemisphere'],[684,'d'],[723,'e'],[853,'conclusion'],[858,'summary']]]
 ]){
  for(const [sec,expected] of points)assert.equal(at(track,sec)[1],expected,`${sec}s: ${expected}`);
 }
});

test('Summer 2025 B · no side lamp distance or final span in the first geometry steps',()=>{
 for(const elapsed of [0,.7,60]){
  for(const [time] of lighting.rows){
   const svg=frame(lighting,time,elapsed);
   if(time<354.2)assert.doesNotMatch(svg,/20\.82/);
   if(time<396.1)assert.doesNotMatch(svg,/19\.94/);
  }
 }
 assert.match(frame(lighting,157),/DEG/);
 assert.match(frame(lighting,226),/h = 6 m/);
 assert.match(frame(lighting,239),/45°/);
 assert.match(frame(lighting,385),/20\.82/);
 assert.match(frame(lighting,409),/19\.94/);
 assert.match(frame(coil,410.59),/27\.08 MVA.*35 MVA/);
 assert.match(frame(short,1261),/45–55.*90–110.*177\.5 Hz/);
 assert.match(frame(ring,146),/CMPLX.*DEG/);
});
