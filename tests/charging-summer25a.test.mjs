import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';
import {rows,originalLines} from '../assets/podcast/s25a/charging.mjs';

const id='2025-summer-a-3';
const [,,question]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)));
const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>({
 textContent:m[1].replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'),
 closest:()=>null,querySelector:()=>null
}));

test('EV feeder · the printed formulas above the substitution match the shared solution',()=>{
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
 for(const key of ['loop','unknown'])assert.equal(bookletStep(id,key).page,11,key);
 const shown=new Set();
 for(const [,,,,range] of rows){
  if(!/^\d+(?::\d+)?$/.test(range))continue;
  const [start,end=start]=range.split(':').map(Number);
  for(let n=start;n<=end;n++)shown.add(n);
 }
 assert.deepEqual(shown,new Set(lines.keys()));
});

test('EV feeder · answers follow the edited speech on playback, pause and rewind',async()=>{
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,3,'a','summer',2025,id);
 function frame(second){
  const [t,kind,key,h,c,f,ref]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,key,second-t).replace(/<[^>]*>/g,' ');
  return [h,c,track.lessonFormula(f),svg,bookletStep(id,key)?.tex,ref?.detail].join(' ');
 }
 const gates=[
  [155.51,/0\.91/],[183.39,/0\.85/],[204.88,/0\.7735/],[208.69,/81\.45/],
  [231.76,/73 אמפר/],[235.12,/35 ממ״ר/],[237.28,/87 אמפר/],[240.49,/56\.47/],
  [250.10,/67\.29/],[254.13,/91\.35/],[292.32,/16 ממ״ר/],[325.81,/0\.34/],
  [384.39,/50 V|50 וולט/],[394.32,/\b250\b/],[406.21,/0\.20/],[425.06,/85 V|85 וולט/],
  [465.64,/הגישור הנוסף אסור/],[533.84,/בוחרים מעטפת מבודדת/]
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
  assert.match(frame(292.32),/25\(ד\).*130–131/);
  assert.match(frame(330),/582/);
  assert.match(frame(391.74),/תחום ההגנה המגנטית/);
  assert.match(frame(425.06),/לא נמדד/);
  assert.match(frame(428),/אינו סף כללי/);
  assert.match(frame(432),/42\(א\)/);
  assert.match(frame(465.64),/40\(ג\)/);
  assert.match(frame(600),/בנפרד/);
  assert.match(frame(603),/סיום/);
 }
});

test('EV feeder · retain unrounded correction factors and distinguish the two protection checks',()=>{
 const c=.91*1*.85, current=25*10;
 for(const [i,value] of [[2,c],[4,63/c],[5,73*c],[6,87*c],[8,1.45*63],[9,1.45*87*c],
   [12,current],[16,50/current],[18,current*.34]]){
  const digits=[2,5,6].includes(i)?4:[12,18].includes(i)?0:2;
  assert.ok(lines[i].textContent.includes(value.toFixed(digits)),lines[i].textContent);
 }
 assert.ok(73*c<63 && 87*c>63 && .34>50/current);
});
