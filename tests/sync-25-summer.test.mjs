import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';
import * as barn from '../assets/podcast/s25b/barn.mjs';
import * as neutral from '../assets/podcast/s25b/neutral.mjs';
import * as generator from '../assets/podcast/s25b/generator.mjs';
import * as coil from '../assets/podcast/s25b/coil.mjs';

const at=(track,seconds)=>track.rows[locate(track.rows,seconds)];

// Seconds sampled on either side of the spoken transitions in the original audio.
// These are independent of the player clock and include a seek back from the summary.
for (const [n,track,points] of [
 [1,barn,[[30,'prepare'],[31,'a'],[132.4,'ibResult'],[196,'factor'],[207,'note'],[211,'combined'],[265,'reject'],
          [297,'capacity'],[312,'checkI2'],[327,'answerA'],[334,'mainLine'],[334.5,'b'],[341,'date'],[369,'board'],
          [376,'socket32'],[381,'socketOver'],[395,'bond'],[402,'exampleB'],[403,'c'],[437,'case1'],[440,'case2'],
          [447,'case3'],[458,'case4'],[462,'case5'],[489,'steps'],[490,'d'],[629,'total'],[631,'e'],[650,'loop'],
          [666,'meter'],[690.6,'rect'],[722.8,'trip'],[745,'missing'],[789,'compare'],[806,'summary'],[820,'recapLoop']]],
 [2,neutral,[[99.5,'split'],[100,'a'],[235.3,'firstLoad'],[260.8,'secondLoad'],[292.7,'total'],[350,'phaseU'],
             [354.5,'nominal'],[400,'current'],[406,'ia'],[411.8,'b'],[483,'assumption'],[529,'vectors'],[536,'result'],
             [564.4,'angleKey'],[568,'sum'],[574,'setting'],[591.6,'percent'],[595,'same'],[600,'over'],[630,'c'],
             [648,'cut'],[711.3,'minus'],[714.4,'potential'],[732,'touch'],[757,'disconnected'],[774,'d'],[780,'measure'],
             [855,'five'],[865,'electrode'],[889,'argument'],[896.4,'faultKeys'],[897,'fault'],[941,'permission'],
             [954,'case2'],[960,'case3'],[1006,'tenth'],[1012,'limit'],[1021,'residential'],[1027,'convert'],
             [1050,'e'],[1070,'independent'],[1100,'crossDanger'],[1114,'mistake'],[1134,'summary'],[1192,'recapFault'],
             [1202,'recapE'],[1229,'end']]],
 [4,generator,[[84,'modes'],[124,'inductive'],[127,'a'],[440,'qf'],[553,'denominator'],[555,'ib'],
               [635,'sevenI'],[638,'startI'],[765,'seventh'],[769,'addition'],[771,'peak'],[809,'seventhPeak'],
               [838,'genKeys'],[840,'gen'],[986,'altDivide'],[988,'altGen'],[1006,'return'],[1014,'b'],
               [1035,'tnBond'],[1085,'tnSplit'],[1110,'c'],[1132,'roomWidth'],[1154,'roomSmall'],[1163,'roomLimit'],
               [1169,'d'],[1187,'pipeExcept'],[1229,'pipeCold'],[1231,'pipeHeat'],[1242,'e'],[1272,'fireOnly'],
               [1289,'fireMark'],[1310,'fireTime'],[1389,'allUnits'],[1401,'summary'],[1492,'finalChart']]],
 [7,coil,[[120,'diagram'],[122,'a'],[165,'advantages'],[258,'load'],[281,'currents'],
          [561,'minusL'],[563,'d'],[614,'own'],[655,'meter'],[683,'e']]]
]){
 test('Summer 2025 B Q'+n+' · spoken transitions follow the same cues on playback and seek',()=>{
  for(const [seconds,id] of points.concat([...points].reverse())){
   const row=at(track,seconds);
   assert.equal(row[1],id,seconds+'s');
   if(/^[a-e]$/.test(id))assert.equal(row[7],n===7&&id==='a'?'coil':n===7&&id==='d'?'ct':id);
  }
 });
}

test('Summer 2025 B Q7 · both coil currents precede the two inductance substitutions',()=>{
 for(const [seconds,id,formula] of [
  [519,'plus','29'],[526,'minus','29:30'],[533,'inductance','29:31'],
  [540,'plusL','31:32'],[546,'minusL','31:33']
 ]){
  const row=at(coil,seconds);
  assert.equal(row[1],id);
  assert.equal(row[4],formula);
  if(seconds<536)assert.doesNotMatch(row[3]+coil.draw(id,60,[]),/0\.566|0\.658/);
 }
});
