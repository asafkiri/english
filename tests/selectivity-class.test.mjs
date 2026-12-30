import {test} from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import {frame,locate,timeline} from '../assets/podcast/player.mjs';
import {rows} from '../assets/podcast/sel04/cues.mjs';
import {pages} from '../assets/podcast/sel04/atlas.mjs';
import {rows as coldStore} from '../assets/podcast/s26/transformer-summer-a.mjs';
import lighting from '../assets/podcast/s26/times6.mjs';

const track=await timeline('theory04');
test('selectivity: every frame follows the audio clock and its own full-page diagram',()=>{
  assert.equal(pages.length,19);
  assert.deepEqual([...new Set(rows.map(r=>r.page))].sort((a,b)=>a-b),pages.map((_,i)=>i+1));
  assert.equal(track.cues.length,rows.length);
  for(const page of pages){
    assert.ok(page.title && page.source);
    assert.match(page.art,/^<svg /);
    assert.doesNotMatch(page.art,/<(?:script|image|foreignObject)\b/i);
  }
  for(const [i,[t,kind,phase,,,tex]] of track.cues.entries()){
    assert.equal(phase,i);
    assert.equal(t,rows[i].start);
    const span=(rows[i+1]?.start??1061.594)-t;
    assert.ok(span>0 && span<12);
    const sample=s=>frame(track,kind,phase,s);
    const initial=sample(0);
    const frames=[initial,...[.25,.6,.95].map(r=>sample(span*r))];
    assert.ok(new Set(frames).size>1,rows[i].scene);
    assert.doesNotMatch(frames.join(''),/NaN|undefined|Infinity|<animate|<script/i);
    assert.equal(sample(0),initial);
    if(tex)katex.renderToString(tex,{throwOnError:true,displayMode:true});
  }
});
test('selectivity: the full active-power formula retains power factor throughout the balanced-load derivation',()=>{
  const ref=scene=>track.cues[rows.findIndex(r=>r.scene===scene)];
  const regulation=track.cues[rows.findIndex(r=>r.source==='room')][6];
  assert.equal(regulation.printed,true);
  assert.match(regulation.detail,/13.*182/);
  assert.match(ref('divisor')[4],/מקדם ההספק/);
  for(const step of ['current','total','denominator','voltage','roots','combined','cancel']){
    const cue=track.cues[rows.findIndex(r=>r.formula===step)];
    assert.match(cue[5],/\\cos\\varphi/);
    assert.equal(cue[6].page,20);
  }
  assert.match(ref('divisor')[5],/S_\{max\}/);
});
test('class exercises: the narration points to the right load row and the height and interpolation clarifications',()=>{
  const at=(list,t)=>list[locate(list,t)];
  assert.equal(at(coldStore,131)[7],'r2');
  assert.equal(at(coldStore,160)[7],'r3');
  assert.match(at(coldStore,962.16)[3],/6\.67.*3\.83/);
  assert.match(at(lighting,378)[3],/התלייה.*השולחן/);
  assert.match(at(lighting,452)[3],/אינטרפולציה/);
});
