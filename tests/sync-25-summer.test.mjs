import test from 'node:test';
import assert from 'node:assert/strict';
import {locate} from '../assets/podcast/player.mjs';
import * as barn from '../assets/podcast/s25b/barn.mjs';
import * as neutral from '../assets/podcast/s25b/neutral.mjs';
import * as generator from '../assets/podcast/s25b/generator.mjs';
import * as coil from '../assets/podcast/s25b/coil.mjs';

const at=(track,seconds)=>track.rows[locate(track.rows,seconds)];

// Seconds sampled on either side of the spoken transitions in each published recording.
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
 [7,coil,[[75.5,'ignore'],[77.9,'rBoth'],[99,'point'],[109,'bolt'],[118.73,'later'],[120.73,'a'],
          [133,'bookA'],[143,'opposed'],[149.27,'advantages'],[153,'arc'],[165,'heating'],[173,'supply'],
          [179,'protection'],[194.8,'locate'],[199.1,'b'],[240.15,'loads'],[250,'total'],[263.15,'line'],
          [275.6,'keys1'],[276,'first'],[281.1,'second'],[285.4,'third'],[292,'losses'],[319.4,'mw'],
          [325,'lossP'],[335,'overhead'],[343,'no2'],[351,'lossQ'],[364,'capacitance'],[374.4,'lossC'],
          [391.2,'pa'],[395,'qa'],[400,'magnitude'],[401,'result'],[403,'degrees'],
          [421.2,'c'],[435,'charge'],[439.2,'chargeValue'],[444,'earth'],[451,'faultCharge'],
          [455.1,'residual'],[473.2,'absolute'],[477,'branches'],[514,'compare'],[525.04,'values'],
          [526.4,'values'],[527.04,'d'],[532,'short2'],[537,'ct'],[553,'balanced'],[561,'cross'],
          [565,'ground'],[568,'back'],[570,'cancel'],[578.04,'own'],[579.6,'ownTriple'],[581.4,'ownValue'],
          [587,'healthy'],[593.2,'healthyValue'],[598.2,'difference'],[605.3,'overCT'],[605.9,'ctPlus'],
          [609,'underCT'],[610.1,'other'],[615.59,'meter'],[619,'twice'],[624,'primary'],[639,'summaryCT'],
          [643.59,'e'],[651,'pf'],[657,'open'],[666.5,'chargeE'],[670,'single'],[678,'triangle'],
          [680.2,'tangent'],[687.4,'acosKey'],[690.6,'pfKey'],[695.6,'leakKeys'],[701.6,'current'],
          [710,'holes'],[719,'parallelPaths'],[726.1,'segment'],[759.4,'checkE'],[759.6,'summary'],
          [781,'recapS'],[785.5,'recapRating'],[791,'overL'],[795,'underL'],[806,'plusA'],[810,'minusA'],
          [821,'recapR'],[837,'grow'],[848,'tune'],[859,'insight'],[870.7,'end']]]
]){
 test('Summer 2025 B Q'+n+' · spoken transitions follow the same cues on playback and seek',()=>{
  for(const [seconds,id] of points.concat([...points].reverse())){
   const row=at(track,seconds);
   assert.equal(row[1],id,seconds+'s');
   if(/^[a-e]$/.test(id))assert.equal(row[7],id);
  }
 });
}

test('Summer 2025 B Q7 · both coil currents precede the two inductance substitutions',()=>{
 for(const [seconds,id,formula] of [
  [483.04,'over','73'],[484.6,'plus','74'],[490.04,'under','75'],[492.7,'minus','76'],
  [497.04,'inductance','77'],[498.4,'lp','78'],[500.2,'overKeys','79'],[504.04,'plusL','79:80'],
  [507,'underKeys','81'],[510.04,'minusL','81:82']
 ]){
  const row=at(coil,seconds);
  assert.equal(row[1],id);
  assert.equal(row[4],formula);
  if(seconds<503.44)assert.doesNotMatch(row[3]+coil.draw(id,60,[]),/0\.56(?:594|6)/);
  if(seconds<509.52)assert.doesNotMatch(row[3]+coil.draw(id,60,[]),/0\.658/);
 }
});
