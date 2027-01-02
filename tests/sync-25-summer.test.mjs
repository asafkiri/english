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
 [2,neutral,[[133,'a'],[443,'ia'],[446,'b'],[645,'sum'],[651,'setting'],[675,'same'],
             [962,'electrode'],[967,'fault'],[1122,'residential'],[1125,'e'],[1177,'crossDanger'],[1230,'summary']]],
 [4,generator,[[99,'modes'],[101,'a'],[413,'b'],[417,'system'],[514,'c'],[535,'room'],
               [560,'room'],[562,'d'],[586,'insulation'],[645,'e']]],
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
