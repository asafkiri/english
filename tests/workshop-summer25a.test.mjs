import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';
import {rows,originalLines} from '../assets/podcast/s25a/workshop.mjs';

const id='2025-summer-a-1';
const [question]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)));
const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>({
 textContent:m[1].replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'),
 closest:()=>null,querySelector:()=>null
}));

test('Workshop · the printed formulas above the substitution match the shared solution',()=>{
 const used=new Set();
 for(const [,key,,,range,page] of rows){
  const src=bookletStep(id,key);
  if(typeof page==='string')assert.equal(src?.page,Number(page),key);
  const start=Number(range?.split(':')[0]);
  if(!originalLines.has(start))continue;
  assert.equal(src.tex,lines[start].textContent,key);
  used.add(start);
 }
 assert.deepEqual(used,originalLines);
 for(const [key,page] of Object.entries({pf:6,ib:20,amps:20,phase:3,components:11,loop:11,tau:11,min:11}))
  assert.equal(bookletStep(id,key).page,page,key);
});

test('Workshop · answers follow the edited speech on playback, pause and rewind',async()=>{
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,1,'a','summer',2025,id);
 function frame(second){
  const [t,kind,key,h,c,f,ref]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,key,second-t).replace(/<[^>]*>/g,' ');
  return [h,c,track.lessonFormula(f),svg,bookletStep(id,key)?.tex,ref?.detail].join(' ');
 }
 const gates=[
  [185.55,/194\.86/],[198.6,/\b200\b/],[231.95,/0\.82/],[246.14,/1\.10/],
  [255.15,/0\.902/],[273.35,/221\.73/],[296.8,/\b196\b/],[301.05,/\b120\b/],
  [303.2,/\b223\b/],[318.5,/201\.14|201\.15/],[364.93,/PEN/],[407.85,/TN-C-S/],
  [476.25,/\b180\b/],[495.48,/[-−]13\b/],[522.35,/1337\.02/],[543.52,/0\.01378/],
  [578.8,/2806/],[591.65,/2\.806/],[653.15,/בידוד כחול/],[656.12,/צהוב־ירוק/],
  [704.55,/\b144\b/],[723.55,/\b225\b/],[738.65,/\b1125\b/],[743.55,/\b1800\b/],
  [747.6,/1215\.47/],[778.15,/1093\.93/],[846.75,/\b150\b/],[856.1,/227\.30/]
 ];
 for(const paused of [false,true]){
  audio.paused=paused;
  const history=track.cues.map(([t])=>[t,frame(t)]);
  for(const [t,pattern] of gates){
   assert.match(frame(t),pattern,'missing at '+t);
   assert.doesNotMatch(frame(t-.01),pattern,'rewind before '+t);
   for(const [start,text] of history){
    if(start>=t)break;
    assert.doesNotMatch(text,pattern,'early at '+start+' before '+t);
   }
  }
  assert.match(frame(784),/אינה מובטחת/);
  assert.match(frame(800),/האופיין אינו מצורף/);
  assert.match(frame(922),/אופיין/);
 }
});
