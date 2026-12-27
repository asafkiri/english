import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {timeline,locate,frame} from '../assets/podcast/player.mjs';
const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=file=>readFileSync(new URL('../'+file,import.meta.url));
const lesson=JSON.parse(read('content/catalog.json')).topics.find(t=>t.id==='power-systems').lessons.find(l=>l.n===10);
const track=await timeline(lesson.illustrations[0]);

test('instantaneous current · introduction and both bank recordings stay separate',()=>{
  assert.deepEqual(lesson.illustrations,['theory10','s26/lesson','s26/lesson']);
  assert.deepEqual(lesson.audio.map(p=>p.question),[undefined,'2024-spring-b-8','2024-spring-a-8']);
  assert.deepEqual(lesson.audio.map(p=>p.file),['audio/power-systems/lesson-10-theory.m4a','audio/exams/2024-spring-b-8.m4a','audio/exams/2024-spring-a-8.m4a']);
  const html=read(lesson.file).toString();
  for(const [n,part] of lesson.audio.entries()){
    if(part.question)assert.ok(html.includes('data-exam-question="'+part.question+'"'));
    assert.ok(read('power-systems/10/index.html').toString().includes('#/power-systems/10/podcast-'+(n+1)));
  }
  assert.deepEqual(track.sections.map(r=>r[0]),[0,60.83,98.02,148.2,196.63]);
});

test('every theory diagram and formula is seekable through the end of the edited AAC',()=>{
  const data=read(lesson.audio[0].file);
  const p=data.indexOf('mvhd');
  assert.ok(p>0 && p<data.indexOf('mdat'));
  const duration=data.readUInt32BE(p+20)/data.readUInt32BE(p+16);
  assert.ok(Math.abs(duration-track.duration)<.025 && duration<212);
  assert.equal(track.cues.length,33);
  assert.equal(track.chapters.length,track.cues.length);
  for(const [i,[t,kind,phase,title,note,tex,ref]] of track.cues.entries()){
    assert.deepEqual(track.chapters[i],[t,title]);
    assert.ok(title && note && [3,11].includes(ref.page));
    assert.equal(locate(track.cues,t),i);
    if(i)assert.equal(locate(track.cues,t-.001),i-1);
    if(tex)katex.renderToString(tex,{throwOnError:true,strict:'ignore'});
    const span=(track.cues[i+1]?.[0]??duration)-t;
    assert.ok(span>1 && span<14);
    for(const fraction of [0,.2,.5,.93,1]){
      const markup=frame(track,kind,phase,span*fraction);
      assert.match(markup,/<(path|circle|rect)\b/);
      assert.doesNotMatch(markup,/NaN|undefined|Infinity|<script|foreignObject|<animate|<image/i);
    }
    assert.equal(frame(track,kind,phase,span+.01),frame(track,kind,phase,60));
  }
});

test('illustrations preserve the reference phase, current sign and one time constant',()=>{
  const still=t=>{
    const [start,kind,phase]=track.cues[locate(track.cues,t)];
    return frame(track,kind,phase,t-start);
  };
  assert.match(still(146),/36\.8%/);
  assert.match(still(165),/15°/);
  assert.match(still(178.6),/−105°/);
  assert.match(still(183),/135°/);
  for(const t of [191.5,194,196.6])assert.match(still(t),/61\.07°/);
  assert.match(still(209.8),/−0\.79.*>0\.79</);
});
