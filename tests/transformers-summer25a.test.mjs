import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';
import {rows,originalLines} from '../assets/podcast/s25a/transformers.mjs';

const id='2025-summer-a-4';
const [,,,question]=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)));
const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>({
 textContent:m[1].replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'),
 closest:()=>null,querySelector:()=>null
}));

test('Transformers · the printed formulas above the substitution match the shared solution',()=>{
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
 for(const [key,page] of Object.entries({first:6,goal:16,pairs:16,ratedI:20,r:12,rval:12,ik1:11,ik2:11,loop:11,thermal:14,loss3:24}))
  assert.equal(bookletStep(id,key).page,page,key);
 assert.match(bookletStep(id,'ratedI').tex,/P_\{\\max\}.*cos.*S_\{\\max\}/);
 assert.match(bookletStep(id,'rval').tex,/Delta P.*U_n\^2.*S_n\^2/);
 // The additional rejected cable example stays in the full solution only.
 const covered=new Set(rows.map(r=>Number(r[4])).filter(Number.isInteger));
 assert.deepEqual([...lines.keys()].filter(i=>!covered.has(i)),[27]);
});

test('Transformers · answers follow the edited speech on playback, pause and rewind',async()=>{
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,4,'a','summer',2025,id);
 function frame(second){
  const [t,kind,key,h,c,f,ref]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,key,second-t).replace(/<[^>]*>/g,' ');
  return [h,c,track.lessonFormula(f),svg,bookletStep(id,key)?.tex,ref?.detail].join(' ');
 }
 const gates=[
  [219.76,/212\.5/],[223.52,/131\.696/],[232.41,/69\.742/],[236.99,/66\.932/],
  [241.86,/108\+j81/],[249.55,/564\.1/],[253.18,/349\.37/],[275.5,/204\.74/],
  [286.48,/144\.6/],[327.34,/100\.44/],[352.38,/208\.27/],[376.26,/600\.106/],
  [382.28,/0\.4801/],[440.52,/208\.75/],[447.48,/250\.50/],[461.14,/298\.52/],
  [463.54,/315 אמפר/],[504.45,/358\.22/],[509.81,/400 אמפר/],[518.29,/150 ממ״ר/],
  [520.67,/\b356\b/],[530.7,/185 ממ״ר/],[533.21,/\b407\b/],[551.9,/95 ממ״ר/],
  [600.35,/1\.28/],[614.7,/1,?804\.22/],[624.09,/8\.96/],[641.89,/2\.048/],
  [647.49,/8\.7228/],[662.93,/10\.2103/],[674.62,/24\.88/],[687.74,/5\.7336/],
  [690.94,/44\.31/],[764.68,/4,?146\.69/],[776.5,/\b115\b/],[785.51,/25\.50/],
  [809.26,/35 ממ״ר/],[816.68,/7,?384\.39/],[818.6,/45\.40/],[823.97,/152\.98/],
  [830.97,/272\.43/],[859.81,/1,?200\.213/],[884.44,/20\.98/],[897.16,/32\.01/],
  [907.94,/23\.79/],[924.83,/2\.81/],[953.97,/26\.86/],[963.71,/3\.07/]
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
  assert.match(frame(479),/193/);
  assert.match(frame(515),/393/);
  assert.match(frame(542),/46\(א\)–\(ב\)/);
  assert.match(frame(742),/אומדן/);
  assert.match(frame(757),/הנחת החישוב/);
  assert.match(frame(1016),/סיום/);
 }
});

test('Transformers · use nameplate current, keep common grid and count the energized cores',()=>{
 const p=564.1,q=349.36966189075486;
 const bank=(q-p*Math.tan(Math.acos(.94)))*(480/400)**2;
 const current=bank/(Math.sqrt(3)*.48);
 const z=.07*400**2/1250000,r=20000*400**2/1250000**2,x=Math.sqrt(z*z-r*r);
 const ik=n=>1.1*400/(Math.sqrt(3)*Math.hypot(r/n,x/n+400**2/125000000));
 const loss=n=>n*(5.88+20*(2*p/.94/n/1250)**2);
 for(const [i,v] of [[20,bank],[25,current],[29,current*1.43],[36,1250000/Math.sqrt(3)/400],
   [49,ik(1)/1000],[53,ik(2)/1000],[57,ik(1)/6*Math.SQRT1_2/115],[60,ik(2)/6*Math.SQRT1_2/115],
   [61,ik(1)*Math.SQRT1_2/115],[62,ik(2)*Math.SQRT1_2/115],[68,loss(2)],[71,loss(3)],
   [72,loss(3)-loss(2)],[74,loss(2)+5.88],[75,loss(2)+5.88-loss(3)]])
  assert.ok(lines[i].textContent.includes(v.toFixed(2)),lines[i].textContent);
});
