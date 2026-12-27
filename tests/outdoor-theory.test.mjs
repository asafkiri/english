import {test} from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import {timeline,locate,frame} from '../assets/podcast/player.mjs';

const track=await timeline('theory01');
const at=time=>track.cues[locate(track.cues,time)];

test('outdoor chapter links and recap follow the edited recording',()=>{
  assert.deepEqual(track.sections.map(c=>c[0]),[0,290.7,493,727.305,785.975,953.152]);
  for(const [start] of track.sections)assert.equal(at(start)[0],start);
  assert.match(at(725)[3],/פגיעה מכנית/);
  assert.match(at(733)[3],/גלגל/);
  assert.match(at(954)[4],/סדק/);
  assert.match(at(1028)[4],/מיגון/);
  assert.equal(track.cues.at(-1)[0],1026.222);
});
test('the solution is a direct chapter and returns before the end',()=>{
  assert.equal(track.sections[4][1],'הפתרון');
  for(const time of [786,995])assert.match(at(time)[4],/דרייבר.*תנודות/);
  for(const time of [796,1001])assert.match(at(time)[4],/עמע/);
  for(const time of [868,1010])assert.match(at(time)[4],/אנרגי/);
  const compare=at(810), svg=frame(track,compare[1],compare[2],.7);
  assert.match(svg,/אור פועם/);
  assert.match(svg,/אור יציב/);
  assert.match(svg,/אותו ממוצע/);
});
test('outdoor cues animate by elapsed audio time and remain deterministic after seeking',()=>{
  for(const [i,[start,kind,phase,heading,,formula]] of track.cues.entries()){
    const span=(track.cues[i+1]?.[0]??1031.49)-start;
    assert.ok(span>1 && span<15,heading);
    const draw=s=>frame(track,kind,phase,s);
    const frames=[0,.32,.71,.97].map(f=>draw(f*span));
    assert.ok(new Set(frames).size>1,heading);
    assert.equal(draw(0),frames[0],heading);
    assert.doesNotMatch(frames.join('')+draw(60),/NaN|undefined|Infinity|<animate|<script|<image/i);
    if(formula)katex.renderToString(formula,{throwOnError:true,displayMode:true});
  }
});
test('area mean, efficacy, angular distribution and point illuminance have distinct units and derivations',()=>{
  const formula=String.raw;
  for (const [t,tex] of [[217,formula`E_A=\frac{\phi}{A}`],[267,formula`\eta_E=\frac{\phi}{P}`],
    [513,formula`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`],[695,formula`\frac{\phi}{\omega}`]]){
    assert.ok(at(t)[5].includes(tex),at(t)[3]);
    assert.equal(at(t)[6].page,19);
  }
  assert.match(at(488)[5],/1000/);
  assert.match(at(491)[5],/klm/);
  assert.match(at(564)[5],/r\^2/);
  assert.match(at(554)[5],/frac\{h\}/);
  assert.match(at(665)[5],/sqrt\[3\]/);
  assert.match(at(675)[5],/2\\sqrt.*b\/2/);
  assert.match(at(903)[5],/I_0/);
  assert.match(at(915)[5],/sqrt/);
});
