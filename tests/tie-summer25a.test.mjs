import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';
import {rows,originalLines} from '../assets/podcast/s25a/tie.mjs';

const id='2025-summer-a-5';
const [,,,,question]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)));
const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>({
 textContent:m[1].replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'),
 closest:()=>null,querySelector:()=>null
}));

test('Tie switch · the printed formulas above the substitution match the shared solution',()=>{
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
 for(const [key,page] of Object.entries({one:6,two:20,loadC:20,drop:6,newDrop:6,resistance:8,
  formula:9,weights:8,calcNum:8,equal:8,loss:9,combine:8,density:10,direct:10}))
  assert.equal(bookletStep(id,key).page,page,key);
 assert.match(bookletStep(id,'two').tex,/P_\{\\max\}.*cos.*S_\{\\max\}/);
 assert.equal(bookletStep(id,'loadC').tex,bookletStep(id,'two').tex);
 assert.equal(bookletStep(id,'three').tex,bookletStep(id,'formula').tex);
 assert.match(bookletStep(id,'weights').tex,/I_A.*I_B.*I_C.*l_\{U1A\}.*I_0/);
 const covered=new Set(rows.flatMap(r=>{
  if(!r[4]||!/^\d+(:\d+)?$/.test(r[4]))return [];
  const [i,j=i]=r[4].split(':').map(Number);
  return Array.from({length:j-i+1},(_,n)=>n+i);
 }));
 assert.deepEqual([...lines.keys()].filter(i=>!covered.has(i)),[]);
});

test('Tie switch · answers follow the edited speech on playback, pause and rewind',async()=>{
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,5,'a','summer',2025,id);
 function frame(second){
  const [t,kind,key,h,c,f,ref]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,key,second-t).replace(/<[^>]*>/g,' ');
  return [h,c,track.lessonFormula(f),svg,bookletStep(id,key)?.tex,ref?.detail].join(' ');
 }
 const gates=[
  [53.77,/55 m/],[65.33,/60 m/],[137.16,/25\.84/],[138.67,/43\.58/],
  [145.21,/133\.90/],[146.5,/[-−]33\.90/],[147.72,/74\.68/],[153.7,/201\.14/],
  [156.51,/118\.27/],[195.76,/0\.0079/],[201.38,/2\.753/],[211.59,/397\.25/],
  [236.01,/233\.33/],[250.24,/173\.20/],[251.52,/19\.94/],[253.28,/162\.81/],
  [274.88,/1290\.754/],[279.77,/775\.862/],[285.55,/2,?066\.616/],[291.64,/2\.067/],
  [330.62,/\b182\b/],[349.44,/\b127\b/],[377.73,/194\.03/],[388.99,/2\.655/],
  [392.45,/397\.34/],[395.36,/0\.097/],[416.69,/16\.26/],[428.28,/169\.92/],
  [458.98,/219\.21/],[461.26,/17\.74/],[463.33,/185\.88/],[472.46,/1139\.22/],
  [475.13,/9\.096/],[478.38,/893\.58/],[483.11,/2,?041\.90/],[494.81,/24\.71/],
  [534.14,/363\.95/],[537.39,/404\.87/],[548.43,/3\.37/],[563.41,/\b264\b/],
  [591.98,/151\.53/],[597.59,/117\.72/],[630.08,/184\.03/]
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
  assert.match(frame(417),/16\.26/);
  assert.match(frame(451),/162\.81278.*59\.09315/);
  assert.doesNotMatch(history.map(([,s])=>s).join(' '),/\b129\b|תיקון לקריינות/);
  assert.match(frame(637.5),/סיום/);
 }
});
