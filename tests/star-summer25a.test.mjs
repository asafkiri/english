import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';
import {rows,originalLines} from '../assets/podcast/s25a/star.mjs';

const id='2025-summer-a-2';
const [,question]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)));
const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>({
 textContent:m[1].replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'),
 closest:()=>null,querySelector:()=>null
}));

test('Unbalanced star · the printed formulas above the substitution match the shared solution',()=>{
 // The narrow lesson panel wraps the power sum at the second plus sign.
 const normalize=t=>t.replace(/\\(?:begin|end)\{gathered\}|\\\\\{\}|\\!/g,'');
 const used=new Set();
 const covered=new Set();
 for(const [,key,,,range,page] of rows){
  const src=bookletStep(id,key);
  if(typeof page==='string')assert.equal(src?.page,Number(page),key);
  const start=Number(range?.split(':')[0]);
  if(range){
   const end=Number(range.split(':')[1]??start);
   for(let i=start;i<=end;i++)covered.add(i);
  }
  // A second or third branch starts at its substitution, with the
  // corresponding equation already pinned in the source panel.
  if(!originalLines.has(start)){
   if(src&&originalLines.has(start-1)&&normalize(src.tex)===normalize(lines[start-1].textContent)){
    used.add(start-1);
    covered.add(start-1);
   }
   continue;
  }
  assert.equal(normalize(src.tex),normalize(lines[start].textContent),key);
  used.add(start);
 }
 assert.deepEqual(covered,new Set(lines.keys()));
 assert.deepEqual(used,originalLines);
 for(const [key,page] of Object.entries({phase:3,i1:3,i2:3,i3:3,neutral:3,conjugate:4,onePower:6,pf:6,millman:4,shift:4,load:4,final:4}))
  assert.equal(bookletStep(id,key).page,page,key);
});

test('Unbalanced star · answers follow the edited speech on playback, pause and rewind',async()=>{
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,2,'a','summer',2025,id);
 function frame(second){
  const [t,kind,key,h,c,f,ref]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,key,second-t).replace(/<[^>]*>/g,' ');
  return [h,c,track.lessonFormula(f),svg,bookletStep(id,key)?.tex,ref?.detail].join(' ');
 }
 const gates=[
  [132.10,/230\.94/],[175.954,/22\.530/],[179.054,/27\.320/],[181.684,/45\.856/],
  [190.654,/50\.646/],[201.96,/69\.00/],[208.22,/137\.22/],[337.64,/0\.99947/],
  [410.63,/זינה צפה/],[414.19,/הפרד מגן/],[416.10,/מתח נמוך מאוד/],
  [492.70,/A ↔ C/],[522.78,/בידוד כחול/],[527.46,/צהוב־ירוק/],
  [596.79,/0\.36756/],[620.81,/133\.503/],[647.45,/364\.443/],[655.69,/387\.56/],[659.66,/19\.89/]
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
  assert.match(frame(477),/תלוי בגודל/);
  assert.match(frame(605),/דרך הנתק עצמו אין זרם/);
  assert.match(frame(665),/עלול להזיק/);
  assert.match(frame(725),/העכבות שונות/);
 }
});

test('Unbalanced star · the displaced neutral satisfies KCL, using unrounded phasors',()=>{
 const U=400/Math.sqrt(3);
 const div=([a,b],[c,d])=>[(a*c+b*d)/(c*c+d*d),(b*c-a*d)/(c*c+d*d)];
 const add=([a,b],[c,d])=>[a+c,b+d];
 const phasor=([x,y])=>[Math.hypot(x,y),Math.atan2(y,x)*180/Math.PI];
 const Z=[[4,5],[6,2],[3,-4]];
 const E=[[U,0],[-U/2,-200],[-U/2,200]];
 const I=E.map((u,i)=>div(u,Z[i]));
 const N=I.reduce(add);
 const Y=Z.map(z=>div([1,0],z)).reduce(add);
 const un=div(N,Y);
 const loads=E.map(([a,b])=>[a-un[0],b-un[1]]);
 const unbalanced=loads.map((u,i)=>div(u,Z[i])).reduce(add);
 assert.ok(Math.hypot(...unbalanced)<1e-10);
 const power=E.map(([x,y],i)=>{
  const [a,b]=I[i];
  return [(x*a+y*b)/1000,(y*a-x*b)/1000];
 }).reduce(add);
 function check(idx,nums,n){
  for(const v of nums)assert.ok(lines[idx].textContent.includes(v.toFixed(n)),idx+' '+v);
 }
 check(15,phasor(N),2);
 check(30,power,5);
 check(33,[power[0]/Math.hypot(...power)],5);
 check(39,un,3);
 check(43,loads[0],3);
 check(44,phasor(loads[0]),2);
});
