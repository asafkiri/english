import {test} from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import {timeline,locate,frame} from '../assets/podcast/player.mjs';
import {readFileSync} from 'node:fs';

const track=await timeline('theory01');
const at=time=>track.cues[locate(track.cues,time)];
const {topics}=JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
const [lesson]=topics.find(c=>c.id==='power-systems').lessons;

test('outdoor chapter links, pauses and recap follow the edited recording',()=>{
  assert.deepEqual(track.sections.map(c=>c[0]),[0,296.99,558.41,805.15]);
  for (const [start] of track.sections)assert.equal(at(start)[0],start);
  for(const stop of lesson.audio[0].stops)assert.ok(stop-at(stop)[0]>2,stop);
  assert.match(at(933)[3],/פגיעה מכנית/);
  assert.match(at(935)[3],/גלגל/);
  assert.match(at(1042)[3],/סדק/);
  assert.match(at(1086)[3],/אל העין/);
  assert.ok(track.cues.at(-1)[0]>1090);
});
test('outdoor cues animate by elapsed audio time and remain deterministic after seeking',()=>{
  for(const [i,[start,kind,phase,heading,,formula]] of track.cues.entries()){
    const span=(track.cues[i+1]?.[0]??1095.4)-start;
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
    [575,formula`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`],[827,formula`\frac{\phi}{\omega}`]]){
    assert.ok(at(t)[5].includes(tex),at(t)[3]);
    assert.equal(at(t)[6].page,19);
  }
  assert.match(at(541)[5],/1000/);
  assert.match(at(551)[5],/klm/);
  assert.match(at(608)[5],/r\^2/);
  assert.match(at(626)[5],/frac\{h\}/);
  assert.match(at(766)[5],/sqrt\[3\]/);
  assert.match(at(1013)[5],/sqrt/);
});
