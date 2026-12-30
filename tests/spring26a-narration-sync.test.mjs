import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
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
  const id='2026-spring-a-3';
  const solution=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url)))[2].solution;
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1].replaceAll('&amp;','&'));
  const shown=new Set();
  for(const [,key,,,range,page] of net.rows){
    if(!range)continue;
    assert.match(range,/^\d+(:\d+)?$/,key);
    const [start,end=start]=range.split(':').map(Number);
    assert.ok(start<=end&&end<lines.length,key);
    const ref=bookletStep(id,key);
    assert.equal(ref?.page,Number(page),key);
    if(net.originalLines.has(start)){
      assert.equal(ref.tex,lines[start],key);
      shown.add(start);
    }
  }
  assert.deepEqual(shown,net.originalLines);
  assert.match(lines[at(net,297).formula],/l_\{CU2\}/);
  assert.doesNotMatch(at(net,335).paused,/>95 m</);
  assert.match(at(net,348).frame,/>125 m</);
  assert.match(at(net,352).frame,/>95 m</);
  assert.match(at(net,354).frame,/>75 m</);
  assert.match(lines[at(net,356).formula],/45\.955-j45\.969/);
  assert.match(at(net,357).frame,/>190 m</);
  assert.match(lines[at(net,445).formula],/405-400=5/);
  assert.match(at(net,455).frame,/I₀ ≈ 43\.30 A/);
  assert.match(at(net,470).frame,/−I₀ ≈ −43\.30 A/);
  assert.match(lines[at(net,641).formula],/I_\{ai\}/);
  assert.match(lines[at(net,816).formula],/I_i\^2/);
  assert.match(at(net,824).frame,/1,675\.85 W/);
});

test('Spring A Q4: capacitance, healthy voltages, current magnitude and direction',()=>{
  assert.match(at(coil,80).caption,/100 פעמים/);
  assert.equal(at(coil,273.505).id,'current-size');
  assert.equal(at(coil,273.505).formula,'37:38');
  assert.equal(at(coil,277.005).id,'current-volts');
  assert.equal(at(coil,277.005).formula,'40:41');
  assert.match(at(coil,277.005).frame,/36,000 V/);
  assert.doesNotMatch(at(coil,277.005).paused,/108\.57/);
  assert.equal(at(coil,282.005).id,'current-value');
  assert.match(at(coil,282.005).frame,/108\.57 A/);
  assert.equal(at(coil,282.005).formula,'41:42');
  assert.equal(at(coil,299.005).id,'current1');
  assert.equal(at(coil,302.005).id,'current3');
  assert.match(at(coil,311.005).caption,/CMPLX.*DEG/);
  assert.match(at(coil,406.373).frame,/150°.*−30°/);
  assert.equal(at(coil,560.586).id,'inductance-law');
  assert.equal(at(coil,560.586).formula,'69');
  assert.equal(at(coil,576.406).formula,'70');
  assert.equal(at(coil,581.906).formula,'70:71');
  assert.match(at(coil,597).frame,/10 A ∠150°/);
});

test('Spring A Q5: the line uses the full current and the three-phase law from §2.1',()=>{
  assert.equal(at(taps,232).formula,'9');
  assert.equal(at(taps,235).formula,'9:10');
  assert.match(at(taps,235).frame,/273\.987 A/);
  assert.equal(at(taps,299).formula,'14');
  assert.equal(at(taps,319).formula,'15');
  assert.equal(at(taps,340).formula,'16:17');
  assert.equal(at(taps,345).id,'ask-b');
  for(const [,,title,,f,ref] of taps.rows){
    if(['14','15','16','16:17','17'].includes(f)){
      assert.equal(ref.page,6,title);
      assert.match(ref.detail,/2\.1/);
    }
    assert.notEqual(ref?.page,7);
  }
});

test('Spring A Q5: the approximation follows the missing resistance, then the transformer voltage drop',()=>{
  assert.equal(at(taps,421).id,'magnitude');
  assert.match(at(taps,428).frame,/R = \?/);
  assert.doesNotMatch(at(taps,433).paused,/R ≈ 0/);
  assert.match(at(taps,438).frame,/R ≈ 0/);
  assert.equal(at(taps,459).formula,'29');
  assert.doesNotMatch(at(taps,489).paused,/0\.377/);
  assert.match(at(taps,491).frame,/0\.377/);
  assert.equal(at(taps,539).id,'ask-c');
  assert.equal(at(taps,662).formula,'39');
  assert.equal(at(taps,796).formula,'52');
  assert.equal(at(taps,814).formula,'56');
  assert.equal(at(taps,843).formula,null);
  assert.equal(at(taps,854).formula,'57');
});

test('Spring A Q6: current per phase, then tray, then each correction and cable selection',()=>{
  assert.match(at(cable,297.218).frame,/230\.94 A/);
  assert.equal(at(cable,310.218).id,'method');
  assert.doesNotMatch(at(cable,336.218).paused,/0\.85/);
  assert.match(at(cable,337.828).frame,/0\.85/);
  assert.doesNotMatch(at(cable,342.828).paused,/0\.73/);
  assert.match(at(cable,348.828).frame,/0\.73/);
  assert.doesNotMatch(at(cable,385.828).paused,/372\.18/);
  assert.match(at(cable,396.828).frame,/372\.18/);
  assert.doesNotMatch(at(cable,406.828).paused,/150 mm/);
  assert.match(at(cable,411.828).frame,/150 mm/);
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

test('Spring A Q8 uses the booklet for the thermal relationship and regulation 10 for insulated cable',()=>{
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url)))[7];
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
  const original=bookletStep('2026-spring-a-8','thermal');
  assert.equal(original.page,14);
  assert.equal(lines[at(law,763).formula],original.tex);
  assert.match(solution,/עמ׳ 14.*פסי צבירה.*תקנה 10\(א\).*375–376/);
  assert.match(lines[2],/I_\{k,\\min\}/);
  assert.equal(at(law,770).formula,'2:3');
  assert.match(lines[at(law,797).formula],/5000.*76/);
  for(const [time,value] of [[839,/2\.09/],[860,/3\.33/],[1034,/max\(25,70,35,25\)/]]){
    assert.match(lines[at(law,time).formula],value);
  }
  assert.match(at(law,844).caption,/תיקון|דיוק/);
  assert.doesNotMatch(at(law,990).paused,/N = 70|max\(/);
});
