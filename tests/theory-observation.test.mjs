import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline, mount} from '../assets/podcast/player.mjs';
import {spatial} from '../assets/podcast/busbars/spatial.mjs';
import {rows} from '../assets/podcast/busbars/cues.mjs';

const {topics} = JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
const {lessons} = topics.find(t => t.id === 'power-systems');

test('theory tracks keep manual replay without scheduled pauses',async()=>{
  const selected = [];
  for (const {n,audio,illustrations} of lessons) {
    if (!Array.isArray(audio)) continue;
    assert.ok(audio.every(part => !('stops' in part)));
    if (!illustrations?.[0]?.startsWith('theory')) continue;
    selected.push(n);
    assert.equal((await timeline(illustrations[0])).isTheory, true);
  }
  assert.deepEqual(selected,[1,2,3,4,5,6,7,8,9,10]);
  assert.ok(!(await timeline('office09')).isTheory);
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

test('lesson 7 crosses a former pause and replays the current scene only on request',async t=>{
  const node = () => Object.assign(new EventTarget(), {
    classList:{toggle(){},contains(){return false;}}, closest(){return null;},
    add(){}, setAttribute(){}, replaceChildren(){}
  });
  const observer = class {observe(){} disconnect(){}};
  const env = {
    document:node(), window:node(), Option:class {}, matchMedia:node,
    IntersectionObserver:observer, ResizeObserver:observer,
    requestAnimationFrame(){}, cancelAnimationFrame(){}
  };
  for (const [key,value] of Object.entries(env)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis,key);
    t.after(()=>previous ? Object.defineProperty(globalThis,key,previous) : delete globalThis[key]);
    globalThis[key]=value;
  }
  const elements = new Map();
  const panel = Object.assign(node(), {parentElement:node(), querySelector(selector){
    if (!elements.has(selector)) elements.set(selector,node());
    return elements.get(selector);
  }});
  const audio=Object.assign(node(), {
    readyState:4,currentTime:147.8,duration:1947,paused:false,
    pause(){this.paused=true;}, play(){this.paused=false;}
  });
  const track = await timeline('theory07');
  // Keep the real scene times and skip the SVG and sheet viewer in this DOM fixture.
  const player = mount(panel,audio,{...track,sections:null,tools:null,paint(){}},'שיעור 7');
  assert.doesNotMatch(panel.innerHTML,/checkbox|זמן להתבונן/);
  assert.match(panel.innerHTML,/חזרה לשלב/);
  const replay=panel.querySelector('.pod-replay');
  for (const time of [147.85,152.2,162.2,168]) {
    audio.currentTime=time;
    audio.dispatchEvent(new Event('timeupdate'));
    assert.equal(audio.currentTime,time);
    assert.equal(audio.paused,false);
  }
  replay.dispatchEvent(new Event('click'));
  assert.equal(audio.currentTime,162.19);
  assert.equal(audio.paused,false);
  audio.pause();
  audio.currentTime=158;
  audio.dispatchEvent(new Event('seeked'));
  replay.dispatchEvent(new Event('click'));
  assert.equal(audio.currentTime,152.19);
  assert.equal(audio.paused,true);
  player.dispose();
  audio.currentTime=0;
  replay.dispatchEvent(new Event('click'));
  assert.equal(audio.currentTime,0);
});
