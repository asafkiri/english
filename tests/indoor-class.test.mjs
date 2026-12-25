import {test} from 'node:test';
import assert from 'node:assert/strict';
import katex from '../assets/katex/katex.min.js';
import {frame,locate,timeline} from '../assets/podcast/player.mjs';
import {rows} from '../assets/podcast/lux02/cues.mjs';
import {pages} from '../assets/podcast/lux02/atlas.mjs';

const track=await timeline('theory02');
test('indoor lighting: every frame follows the audio clock and its own full-page diagram',()=>{
  assert.equal(pages.length,20);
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
    const span=(rows[i+1]?.start??1506.42)-t;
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

test('lighting uses the complete printed expressions and keeps the distinction between mean and point values',()=>{
  const at = t=>track.cues[locate(track.cues,t)];
  const f = String.raw;
  const expect=(t,page,expression)=>{
    assert.equal(at(t)[6].page,page);
    assert.ok(at(t)[5].includes(expression),at(t)[5]);
  };
  expect(397,18,f`R_K=\frac{2a+b}{6h'}`);
  expect(409,18,f`R_K=\frac{2a+b}{4h}`);
  expect(682,18,f`\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`);
  expect(757,18,f`n=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}\cdot\phi_0}`);
  expect(918,18,f`E=\frac{k\cdot\eta_{\%}\cdot\phi_T}{100\cdot a\cdot b}`);
  expect(1100,19,f`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`);
  expect(1374,19,f`\cos\alpha=\sqrt[3]{\frac{\Delta E\cdot h^2}{I_\alpha}}`);
  assert.match(at(988)[4],/מעטפת/);
  assert.match(at(1293)[4],/שוויון התרומות/);
  assert.match(at(1505)[3],/שולחן/);
});
