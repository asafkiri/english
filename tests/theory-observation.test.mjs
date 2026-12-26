import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline, locate} from '../assets/podcast/player.mjs';
import {spatial} from '../assets/podcast/busbars/spatial.mjs';
import {rows} from '../assets/podcast/busbars/cues.mjs';
import {observation} from '../assets/podcast/observation.mjs';

const {topics} = JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
const {lessons} = topics.find(t => t.id === 'power-systems');

test('observation times refer to an existing diagram on the theory clock only',async()=>{
  const selected = [];
  for (const {n,audio,illustrations} of lessons) {
    if (!Array.isArray(audio)) continue;
    assert.equal(audio.slice(1).some(part => part.stops), false);
    const {stops,question} = audio[0];
    if (!stops) continue;
    selected.push(n);
    assert.ok(!question);
    const {cues} = await timeline(illustrations[0]);
    let last=0;
    for(const when of stops) {
      assert.ok(Number.isFinite(when) && when>last+3);
      assert.ok(when<cues.at(-1)[0] && locate(cues,when)>=0);
      last=when;
    }
  }
  assert.deepEqual(selected,[1,2,3,4,5,6,7,8,9]);
});

test('different busbar dimensions are shown in their own projections',()=>{
  const scene=name=>rows.find(row=>row.page===5&&row.scene===name);
  assert.match(spatial(scene('front'),0),/>d<\/text>/);
  assert.match(spatial(scene('side'),7),/>ℓ<\/text>/);
  assert.match(spatial(scene('shift'),7),/>ℓ₂<\/text>/);
  for(const row of rows)for(const t of [0,1.6,4,7,60]){
    const svg=spatial(row,t);
    if(svg) assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
  }
});

test('seeking, holding, opting out and changing part cancel an observation',()=>{
  const el=()=>new EventTarget();
  const doc=el(), stage=el(), panel={ownerDocument:doc,parentElement:stage,querySelector:()=>({after(){}})};
  const toggle=el(), button=el(), status={}, bar=el(), audio=el();
  let removed=false;
  Object.assign(bar,{querySelector:s=>({input:toggle,button,span:status})[s],classList:{add(){},remove(){}},remove(){removed=true;}});
  Object.assign(audio,{readyState:4,currentTime:0,duration:100,pause(){this.paused=true;}});
  doc.createElement=()=>bar;
  const life=new AbortController();
  const draw=observation(panel,audio,[5,10],life.signal);
  toggle.checked=true;
  function cross(){
    audio.paused=false;
    audio.currentTime=4.95;
    audio.dispatchEvent(new Event('seeking'));
    draw(5.01,3);
  }
  cross();
  assert.ok(audio.paused && status.textContent);
  button.dispatchEvent(new Event('click'));
  assert.ok(audio.paused && !status.textContent);
  button.dispatchEvent(new Event('click'));
  assert.equal(audio.currentTime,3);
  cross();
  audio.dispatchEvent(new Event('seeking'));
  assert.equal(status.textContent,'');
  toggle.checked=false;
  cross();
  assert.equal(audio.paused,false);
  toggle.checked=true;
  cross();
  life.abort();
  assert.ok(removed && !status.textContent);
});
