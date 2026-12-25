import {test} from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import {frame,locate,timeline} from '../assets/podcast/player.mjs';
import {rows} from '../assets/podcast/sel03/cues.mjs';
import {pages} from '../assets/podcast/sel03/atlas.mjs';

const track=await timeline('theory03');
test('loads and protection: every frame follows the audio clock and its own full-page diagram',()=>{
  assert.equal(pages.length,23);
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
    const span=(rows[i+1]?.start??952.105)-t;
    assert.ok(span>0 && span<12);
    const sample=s=>frame(track,kind,phase,s);
    const initial=sample(0);
    const frames=[initial,...[.25,.6,.95].map(r=>sample(span*r))];
    assert.ok(new Set(frames).size>1,rows[i].scene);
    assert.doesNotMatch(frames.join(''),/NaN|undefined|Infinity|<animate|<script/i);
    assert.equal(sample(0),initial);
    if(rows[i].formula)assert.ok(tex,rows[i].formula);
    if(tex)katex.renderToString(tex,{throwOnError:true,displayMode:true});
  }
});
test('loads: anchors refer to the edited recording and distinguish the printed book from the formula sheet',()=>{
  const at = t=>track.cues[locate(track.cues,t)];
  assert.match(at(2)[3],/מטבח/);
  assert.match(at(415)[5],/Z_\{ph\}/);
  assert.equal(at(415)[6].page,3);
  assert.match(at(467)[5],/S_\{max\}/);
  assert.equal(at(467)[6].page,20);
  assert.match(at(610)[5],/W_\{day\}.*24/);
  assert.match(at(647)[5],/I\^\*/);
  assert.match(at(685)[3],/שיטה ל״א/);
  assert.match(at(755)[5],/1\.45/);
  assert.match(at(805)[6].detail,/374–375/);
  assert.match(at(825)[5],/\\max/);
  assert.match(at(825)[5],/C_T/);
  assert.match(at(930)[6].detail,/373/);
  assert.equal(rows[locate(track.cues,948)].scene,'hum');
  const table = track.cues[rows.findIndex(r=>r.scene==='table')];
  assert.equal(table[6].printed,true);
  assert.match(table[6].detail,/42.*137–138/);
  assert.match(table[4],/745/);
  const loop = track.cues[rows.findIndex(r=>r.scene==='impedance')];
  assert.equal(loop[6].page,11);
  assert.match(loop[5],/Z_L\+Z_E/);
});
