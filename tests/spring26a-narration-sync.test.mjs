import test from 'node:test';
import assert from 'node:assert/strict';
import * as net from '../assets/podcast/s26/network-a.mjs';
import * as coil from '../assets/podcast/s26/earth-coil-a.mjs';
import * as taps from '../assets/podcast/s26/transformers-a.mjs';
import * as cable from '../assets/podcast/s26/short-a.mjs';
import * as costs from '../assets/podcast/s26/kelvin-a.mjs';
import * as law from '../assets/podcast/s26/regulations-a.mjs';

// Verify the board as well as its caption. A jump to a later state of the
// current drawing must never reveal the following cue's result.
function at(track, seconds) {
  const [start,id,title,caption,formula] = track.rows.filter(row=>row[0]<=seconds).at(-1);
  const images=track.sizes.map(()=> 'source.webp');
  return {id, title, caption, formula,
    frame:track.draw(id,seconds-start,images), paused:track.draw(id,60,images)};
}

test('Spring A Q3: original equation first, then the three opposite distances in spoken order',()=>{
  assert.match(at(net,305).formula,/l_\{CU2\}/);
  assert.doesNotMatch(at(net,343).paused,/>95 m</);
  assert.match(at(net,356).frame,/>125 m</);
  assert.match(at(net,360).frame,/>95 m</);
  assert.match(at(net,362).frame,/>75 m</);
  assert.equal(at(net,364).formula,'6');
  assert.match(at(net,365).frame,/>190 m</);
});

test('Spring A Q4: capacitance, healthy voltages, current magnitude and direction',()=>{
  assert.match(at(coil,80).caption,/100 פעמים/);
  assert.equal(at(coil,281.5).id,'current-size');
  assert.match(at(coil,285).frame,/36,000 V/);
  assert.doesNotMatch(at(coil,285).paused,/108.57/);
  assert.match(at(coil,290).frame,/108\.57 A/);
  assert.equal(at(coil,290).formula,'16');
  assert.equal(at(coil,307).id,'current1');
  assert.equal(at(coil,310).id,'current3');
  assert.match(at(coil,319).caption,/CMPLX.*DEG/);
  assert.match(at(coil,419).frame,/150°.*−30°/);
  assert.match(at(coil,606).formula,/2\\pi f/);
});

test('Spring A Q5: avoid treating the approximation as a known property',()=>{
  assert.equal(at(taps,790).id,'short-voltage');
  assert.match(at(taps,803).frame,/R = \?/);
  assert.doesNotMatch(at(taps,813).paused,/R ≈ 0/);
  assert.match(at(taps,827).frame,/R ≈ 0/);
  assert.doesNotMatch(at(taps,889).paused,/0\.377/);
  assert.match(at(taps,921).frame,/0\.377/);
});

test('Spring A Q6: current per phase, then tray, then each correction and cable selection',()=>{
  assert.match(at(cable,307).frame,/230\.94 A/);
  assert.equal(at(cable,320).id,'method');
  assert.doesNotMatch(at(cable,346).paused,/0\.85/);
  assert.match(at(cable,351).frame,/0\.85/);
  assert.doesNotMatch(at(cable,356).paused,/0\.73/);
  assert.match(at(cable,362).frame,/0\.73/);
  assert.doesNotMatch(at(cable,399).paused,/372\.18/);
  assert.match(at(cable,410).frame,/372\.18/);
  assert.doesNotMatch(at(cable,420).paused,/150 mm/);
  assert.match(at(cable,425).frame,/150 mm/);
});

test('Spring A Q7: audible MVA loads, accumulation and separation of consumption from peak losses',()=>{
  for(const [time,power] of [[367,'3'],[381,'10'],[394,'1.5'],[409,'0.5']]){
    const view=at(costs,time);
    assert.ok(view.frame.includes('>'+power+' MVA<'));
    assert.ok(view.title.includes(power+' MVA'));
  }
  assert.doesNotMatch(at(costs,855).paused,/269\.9/);
  assert.match(at(costs,986).caption,/כושר העמסה/);
  assert.doesNotMatch(at(costs,1103).paused,/624 MWh|38,532/);
  assert.match(at(costs,1134).frame,/624 MWh/);
  assert.equal(at(costs,1138).id,'energy-total');
  assert.doesNotMatch(at(costs,1138).paused,/38,532/);
  assert.match(at(costs,1148).frame,/38,532 MWh/);
});

test('Spring A Q8: move to protective separation after eliminating options 3 and 4',()=>{
  assert.equal(at(law,174).id,'a-check34');
  assert.match(at(law,180).frame,/משני מבודד/);
  assert.equal(at(law,203).id,'dc-question');
  assert.equal(at(law,216).id,'dc-rule');
  assert.equal(at(law,234).id,'dc-corrosion');
});
