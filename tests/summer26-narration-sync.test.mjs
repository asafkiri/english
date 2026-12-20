import test from 'node:test';
import assert from 'node:assert/strict';

// Sample both sides of the spoken transitions in the existing M4A files.
// In particular, a final answer or disclaimer is still part of the previous cue.
const checkpoints = {
 'neutral-summer-a': [[89,'plan'],[94,'calculator'],[108,'imaginary'],[117,'polar-keys']],
 'breakers-summer-a': [[528,'split'],[533,'ask-b']],
 'line-t-summer-a': [[296,'resistance'],[306,'reactance'],[323,'capacitance'],[350,'halves'],[372,'admittance'],[387,'admittance-result'],[400,'check-t'],[415,'check-t'],[418,'ask-b'],[456,'load-voltage'],[465,'load-current']],
 'transformer-summer-a': [[557,'reserve'],[564,'ask-b'],[628,'current-keys'],[637,'current-result'],[646,'feed'],[656,'feed'],[659,'installation'],[665,'method'],[675,'base'],[682,'spacing'],[695,'temperature'],[708,'nominal-pair'],[714,'temp'],[721,'two-heat'],[731,'two'],[740,'try-three'],[753,'three-factor'],[762,'one-cable'],[768,'three'],[868,'reject'],[874,'ask-d']],
 'cables-summer-a': [[1034,'ans-a'],[1040,'ask-b'],[1446,'energy'],[1452,'hours'],[1472,'price']],
 'road-summer-a': [[748,'e2'],[754.8,'ask-c']],
 'regulations-summer-a': [[78,'references'],[82,'ask-a']],
 'ring-summer-b': [[106,'loads'],[114,'units'],[191,'pf'],[196,'a']],
 'short-summer-b': [[243,'fault-side'],[250,'xg'],[549,'zero'],[553,'answer-b'],[556,'c']],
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
 assert.doesNotMatch(await frame(transformer,628),/909\.33|784\.78/);
 const phases=await frame(transformer,654);
 for(const item of ['שנאי','לוח','L1','L2','L3','909.33 A'])assert.ok(phases.includes(item));
 assert.doesNotMatch(phases,/784\.78|1096\.91|ט״ו/);
 assert.doesNotMatch(await frame(transformer,715),/784\.78/);
});
test('Summer B · lengths, cross-sections and signed current stay distinct',async()=>{
 const units=await frame('ring-summer-b',119);
 assert.match(units,/>35 m</);
 assert.match(units,/>35 mm²</);
 assert.match(await frame('short-summer-b',553),/−972\.9 A/);
 assert.match(await frame('mixed-summer-b',68),/בחירה עצמית/);
});
