import test from 'node:test';
import assert from 'node:assert/strict';

// Sample both sides of the spoken transitions in the existing M4A files.
// In particular, a final answer or disclaimer is still part of the previous cue.
const checkpoints = {
 'neutral-summer-a': [[60,'plan'],[76,'tools'],[79,'direction'],[84,'star-node'],[89,'plan2'],[94,'calculator'],[108,'imaginary'],[117,'polar-keys']],
 'breakers-summer-a': [
  [103.782,'ask-a'],[226.47,'phase'],[252.47,'rect'],[258.47,'rect-x'],[266.47,'ab'],[281.47,'ab-r'],[291.47,'ab-x'],[295.47,'ab-one'],[298.47,'ab-pair'],
  [307.47,'ab-parallel'],[311.47,'ab-half'],[313.47,'ab-half'],[315.47,'ab-equiv'],[319.51,'zb'],[329.51,'zb-value'],
  [340.51,'bc-data'],[367.502,'bc-why'],[387.502,'zc-value'],[394.607,'zc-mag'],[398.718,'zc-angle'],[407.718,'nominal-c'],[415.718,'nominal-value'],
  [418.718,'max-c'],[427.718,'max-result'],[438.894,'bc-current'],[449.105,'per-cable'],[457.105,'recap-current'],
  [466.429,'split'],[471.429,'ask-b'],[508.429,'compare'],[541.703,'a-check'],[563.505,'b-check'],[579.505,'b-result'],
  [596.505,'c-result'],[653.505,'ask-c'],[675.505,'limit'],[775.232,'endpoints'],[779.232,'fraction'],[781.032,'coefficient'],[784.098,'round-up'],
  [789.241,'rounded'],[795.241,'peak-sub'],[829.241,'supports'],[849.014,'denominator'],[872.111,'lying'],
  [878.111,'edge'],[908.117,'w-sub'],[923.117,'stress-sub'],[968.091,'summary']
 ],
 'line-t-summer-a': [[296,'resistance'],[306,'reactance'],[323,'capacitance'],[350,'halves'],[372,'admittance'],[387,'admittance-result'],[400,'check-t'],[415,'check-t'],[418,'ask-b'],[456,'load-voltage'],[465,'load-current']],
 'transformer-summer-a': [[547.1,'reserve'],[554.1,'ask-b'],[618.1,'current-keys'],[627.1,'current-result'],[636.1,'feed'],[646.1,'feed'],[649.1,'installation'],[655.1,'method'],[665.1,'base'],[672.1,'spacing'],[685.1,'temperature'],[698.1,'nominal-pair'],[704.1,'temp'],[711.1,'two-heat'],[721.1,'two'],[730.1,'try-three'],[743.1,'three-factor'],[752.1,'one-cable'],[758.1,'three'],[858.1,'reject'],[864.1,'ask-d']],
 'cables-summer-a': [
  [52,'perPhase'],[88.2,'ask-a'],[128,'rating'],[235,'fourFactor'],[255,'keys'],[316,'split'],
  [340,'equivalent'],[380,'rKeys'],[398,'xEq'],[427,'hotKeys'],[437,'r90'],[455,'readI'],
  [490,'knappKeys'],[500,'drop'],[533,'pct'],[540,'ans-a'],[543,'ask-b'],[550,'joule'],
  [600,'coldKeys'],[604,'cold'],[610,'hot'],[650,'common'],[657,'common'],[658,'ask-c'],[680,'lengthBuy'],
  [685,'purchase'],[706,'fixed'],[731,'tmax'],[747,'original'],[749,'energyLink'],[760,'units'],
  [781,'annual'],[789,'annualHot'],[794,'summary'],[804,'examTrap'],[830,'think'],[860,'answerL'],
  [890,'recallHeat'],[904,'finish']
 ],
 'road-summer-a': [[734.805, 'e2'], [745.905, 'total'], [752.705, 'ask-c'], [926.513, 'f-drop'], [928.513, 'u-result'], [943.513, 'f-loss'], [946.513, 'p-result'], [972.513, 'verified']],
 'regulations-summer-a': [[78,'references'],[82,'ask-a']],
 'ring-summer-b': [
  [52,'tourA'],[54,'tourB'],[55.6,'tourC'],[57,'tour'],[59,'loads'],[97,'pf'],[108,'lengths'],[110,'spanBC'],[114,'spanCD'],[118,'spanDA'],[132,'section'],[151,'a'],
  [200,'ibKeys'],[205,'ib'],[217,'dData'],[231,'idKeys'],[235,'id'],
  [286,'unroll'],[293,'zero'],[298,'opposite'],[341,'weightB'],[343,'weightC'],[345,'weightD'],
  [353,'iab'],[377,'bc'],[397,'dc'],[415,'iad'],[461,'rAB'],[465,'rValue'],[484,'xValueAB'],
  [510,'knapp'],[528,'readK'],[555,'subAB'],[562,'dropAB'],[572,'dropBC'],[586,'drop'],
  [590,'checkPath'],[593,'match'],[595,'sameC'],[601,'percent'],[603,'b'],[662,'lossAB'],[665,'lossBC'],[670,'lossDC'],
  [675,'resultb'],[684,'c'],[744,'option1'],[761,'reset'],[764,'new'],[820,'both'],
  [842,'reduce'],[857,'solve'],[861,'xValue'],[891,'negative'],[897,'flipped'],[904,'neg'],
  [925,'toD'],[932,'toC'],[938,'toB'],[943,'summary'],[971,'trap'],[1001,'lower']
 ],
 'short-summer-b': [
  [19.1,'trace'],[27,'paths'],[54,'exam'],[64.3,'gen'],[95,'t3'],[113,'line'],
  [160,'s'],[166,'ssub'],[168,'sresult'],[178.2,'a'],[190,'diagram'],[193,'off'],[204,'feed'],
  [210,'direct'],[220,'via'],[230,'via'],[231,'parallel'],
  [238,'fault-side'],[245,'xg'],[251,'xgsub'],[253,'xgresult'],[257,'reflect'],[261,'reflectsub'],
  [270,'reflectresult'],[273,'xt1'],[277,'xt1result'],[283,'pure'],[285,'source'],
  [298,'factor'],[300,'length'],[305,'parallelZ'],[307,'zeq'],[313,'zk'],[314,'modulus'],
  [318,'max'],[325,'iksub'],[326,'ik'],[340,'decay'],[373,'table'],[373.2,'k'],[381,'k'],[386,'bounds'],[390,'interp'],
  [392,'kresult'],[395,'peak'],[402,'peaksub'],[403,'shock'],[412,'shock'],[413,'b'],
  [430,'freeze'],[435,'freeze'],[435.3,'time'],[447,'phi'],[464,'phisub'],[466,'phiresult'],[467.5,'delta'],
  [469,'full'],[474,'periodic'],[476,'omega'],[478,'expand'],[479,'turn'],
  [482,'periodiccalculate'],[483,'periodicresult'],[487,'aperiodic'],[488,'tau'],[490,'tausub'],
  [494,'decaycalc'],[496,'aperiodicresult'],[499,'add'],[501,'instant'],[506,'expression'],
  [513,'zero'],[517,'atzero'],[525,'cancel'],[528.95,'answer-b'],[528.97,'c'],[534.7,'c'],
  [535,'k2'],[538,'compare'],[548,'compare'],[550,'expected'],[553,'capacity'],[560,'xt3'],[562.5,'xt3sub'],[564,'xt3result'],
  [565,'zd'],[568,'hv'],[571,'hvresult'],[584,'low'],[590,'ratio'],[594,'ratioresult'],
  [595,'convert'],[596,'convert2'],[597.5,'id'],[598,'idresult'],[604,'select'],[615,'law'],
  [624,'breaker'],[630,'d'],[638,'switchon'],[645,'symmetric'],[651,'link'],[653,'zeroab'],
  [678,'branch'],[683,'branchsum'],[689,'parallel2'],[691,'halve'],[693.7,'eqresult'],
  [694.5,'maxclosed'],[696,'ikclosed'],[701,'summary'],[707,'sumB'],[714,'sumC'],[717,'sumC'],[720,'sumD'],
  [726,'extension'],[734,'recall-open'],[742,'extz'],[747,'extreflect'],[750,'extcurrent'],[753,'extresult'],[756,'rules']
 ],
 'mixed-summer-b': [[69,'overview'],[75,'a'],[85,'a'],[89,'half'],[95,'options'],[108,'axis']]
};
const track = name => import('../assets/podcast/s26/'+name+'.mjs');
const active = (lesson,time) => lesson.rows.findLast(row => row[0]<=time);
for(const [name,samples] of Object.entries(checkpoints)){
 test('Spoken transitions · '+name,async()=>{
  const lesson=await track(name);
  for(const [time,id] of samples)assert.equal(active(lesson,time)[1],id,name+' @ '+time+'s');
 });
}
async function frame(name,time){
 const lesson=await track(name),[start,id]=active(lesson,time);
 return lesson.draw(id,time-start,[],{});
}
test('Summer A · the T model and cable sketch only reveal the narrated stage',async()=>{
 const line='line-t-summer-a',transformer='transformer-summer-a';
 assert.doesNotMatch(await frame(line,200),/3\.75/);
 assert.doesNotMatch(await frame(line,379),/0\.001178/);
 const summary=await frame(line,414);
 assert.equal(summary.match(/0\.919 \+ j2\.625 Ω/g).length,2);
 for(const item of ['3.75 μF','Iₛ','Iᵣ','I꜀'])assert.ok(summary.includes(item));
 assert.doesNotMatch(await frame(transformer,618.1),/909\.33|784\.78/);
 const phases=await frame(transformer,644.1);
 for(const item of ['שנאי','לוח','L1','L2','L3','909.33 A'])assert.ok(phases.includes(item));
 assert.doesNotMatch(phases,/784\.78|1096\.91|ט״ו/);
 assert.doesNotMatch(await frame(transformer,705.1),/784\.78/);
});
test('Summer B · lengths, cross-sections and signed current stay distinct',async()=>{
 const units=await frame('ring-summer-b',130);
 assert.match(units,/>35 m</);
 assert.match(units,/>35 mm²</);
 assert.match(await frame('short-summer-b',504),/−972\.9 A/);
 assert.match(await frame('mixed-summer-b',68),/בחירה עצמית/);
});
test('Summer A Q3 · pauses and seeks never reveal the next calculation',async()=>{
 const lesson=await track('breakers-summer-a');
 for(const paused of [false,true]){
  const labels=time=>{
   const [start,id]=active(lesson,time);
   return lesson.draw(id,paused?60:time-start,[],{}).replace(/<[^>]+>/g,' ');
  };
  const pair=labels(298.47);
  assert.equal(pair.match(/70 m/g)?.length,2);
  assert.match(pair,/Z₁ = Z₂/);
  assert.doesNotMatch(pair,/5\.029|2\.800|ZC|ZAB/);
  assert.match(labels(311.47),/Z₁ \/ 2/);
  assert.doesNotMatch(labels(311.47),/5\.029/);
  assert.match(labels(315.47),/5\.029/);
  assert.match(labels(329.51),/5\.766/);
  assert.doesNotMatch(labels(329.51),/ZC|16\.111/);
  assert.match(labels(415.718),/10\.94/);
  assert.doesNotMatch(labels(415.718),/12\.04/);
  assert.match(labels(427.718),/12\.04/);
  assert.match(labels(551.703),/30\.03/);
  assert.doesNotMatch(labels(551.703),/20\.13|12\.04/);
  assert.match(labels(581.505),/20\.13/);
  assert.doesNotMatch(labels(581.505),/12\.04/);
  assert.match(labels(595.505),/12\.04/);
  assert.match(labels(849.014),/100 × 10 = 1,000/);
 }
});
