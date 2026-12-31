import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {timeline,locate} from '../assets/podcast/player.mjs';
import {peak,periodic,total,transient} from '../assets/podcast/instant08.mjs';

const {topics,examLessons}=JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
const {lessons}=topics.find(c=>c.id==='power-systems');
const at=(track,t)=>track.cues[locate(track.cues,t)];

test('the new cuts have independent bookmarks and valid equations, with shared revisions for practice audio',async()=>{
  for (const n of [1,4,6,7,8]) {
    const {audio,illustrations}=lessons.find(l=>l.n===n);
    assert.equal(audio[0].revision,2);
    for (const part of audio.slice(1)) {
      assert.ok(part.question && !part.stops);
      if (['2025-spring-a-5','2026-spring-b-6','2026-summer-a-1','2026-summer-b-7'].includes(part.question)) {
        assert.equal(part.revision, 2);
        assert.equal(part.revision, examLessons.find(q => q.id === part.question).revision);
      } else assert.ok(!part.revision);
    }
    const track=await timeline(illustrations[0]);
    for(const [, , , , ,tex] of track.cues) {
      if(tex)katex.renderToString(tex,{throwOnError:true,displayMode:true});
    }
  }
});

test('the derivation keeps both power inputs and returns to the individual branch after cancellation',async()=>{
  const track=await timeline('theory04');
  assert.match(at(track,690)[3],/ענפים/);
  assert.match(at(track,745)[5],/P_\{max\}.*cos.*S_\{max\}/);
  assert.match(at(track,920)[5],/sqrt.*sqrt.*U_\{ph\}.*cos/);
  assert.match(at(track,959)[5],/P_\{ph\}.*cos.*I_\{ph\}/);
  assert.equal(at(track,977)[6].page,3);
  assert.match(at(track,1009)[3],/מוליך/);
});

test('one motor is followed through each earthing system before the PEN failure and residual current',async()=>{
  const track=await timeline('theory06');
  for(const [t,pattern] of [[823,/TT/],[871,/TN-S/],[945,/TN-C-S/],[1000,/המוליך המשולב נקרע/],[1154,/IT/],[1210,/פחת/]])
    assert.match(at(track,t)[3],pattern);
});

test('both theory episodes in 7 start on seekable cues inside part one',async()=>{
  const track=await timeline('theory07');
  assert.deepEqual(track.sections.map(([s])=>s),[0,1061.33]);
  const b=track.sections[1][0];
  assert.equal(at(track,b)[0],b);
  assert.equal(locate(track.sections,b-.001),0);
  assert.equal(locate(track.sections,b),1);
  assert.match(track.sections[1][1],/נתק באפס/);
  assert.ok(track.cues.at(-1)[0]>1920);
});

test('the RL example reads both signed components at one instant and identifies the peak of the sum',async()=>{
  const track=await timeline('theory08');
  const formula=at(track,638);
  assert.equal(formula[6].page,11);
  assert.match(formula[5],/360.*2\\pi.*-\\sqrt\{2\}.*e\^.*tau/);
  assert.ok(periodic(0)<0 && transient(0)>0);
  assert.equal(total(0),0);
  assert.ok(peak>.45 && peak<.46);
  for(let i=0;i<=1000;i++)assert.ok(total(i/1000)<=total(peak));
  assert.match(at(track,842)[3],/שיא/);
});
