import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { guide } from '../assets/podcast/s26/lesson.mjs';
import { locate } from '../assets/podcast/player.mjs';

const exam=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a-reform.json',import.meta.url)));

// Exercise the same formula lookup and paused final frame used by the player.
async function lesson(n){
 const lines=[...exam[n-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1],closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,n,'a','spring',2025,'2025-spring-a-reform-'+n);
 return (second,paused)=>{
  audio.paused=paused;
  const [start,kind,id,title,caption,formula]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,id,second-start);
  const labels=svg.replace(/<[^>]*>/g,' ');
  return [title,caption,track.lessonFormula(formula),labels].join(' ');
 };
}

// Seek to an answer, then rewind and check for leaked results in *all* surfaces.
function reveal(view,early,at,pattern){
 for(const paused of [false,true]){
  assert.match(view(at,paused),pattern,'answer at '+at);
  for(const second of [...early,at-.01]){
   assert.doesNotMatch(view(second,paused),pattern,'early at '+second);
  }
 }
}

test('97162 spring A Q1 · the magnetic limit and payback follow the calculator input',async()=>{
 const view=await lesson(1);
 reveal(view,[576,591,602],603.8,/200/);
 reveal(view,[852,861,866],871.2,/9\.74/);
 assert.match(view(866,true),/7[ ,]?632/);
});

test('97162 spring A Q2 · isolate, substitute, then show the required impedance',async()=>{
 const view=await lesson(2);
 reveal(view,[653,665,675],677.8,/16\.935/);
 assert.match(view(666,true),/400/);
});

test('97162 spring A Q4 · group, calculator, power triangle and starting sequence',async()=>{
 const view=await lesson(4);
 reveal(view,[0,480,497,557,568,577],583.8,/633\.13/);
 reveal(view,[61,290,304],315.5,/225/);
 reveal(view,[183,201,252,273,328,341],349,/425\.18/);
 reveal(view,[752,766,796,804,815,828,837,847],851,/552\.5/);
 assert.doesNotMatch(view(480,true),/240/);
 assert.doesNotMatch(view(61,true),/300/);
 assert.doesNotMatch(view(183,true),/352\.5|237\.75/);
 assert.match(view(752,true),/מתניע/);
});

test('97162 spring A Q5 · complex keys and the separate power contributions',async()=>{
 const view=await lesson(5);
 reveal(view,[353,382,394],399,/130\.217/);
 reveal(view,[522,532,539,545],549,/40\.6/);
 assert.match(view(522,true),/Q₃ = -4\.80/);
 assert.doesNotMatch(view(522,true),/24\.21|32\.61/);
});

test('97162 spring A Q6 · the second transformer follows the three boards',async()=>{
 const view=await lesson(6);
 for(const paused of [false,true]){
  for(const second of [207,228,250,266,275])assert.doesNotMatch(view(second,paused),/652\.43|415\.16|773\.32/);
  assert.match(view(360,paused),/652\.43.*415\.16/);
  assert.doesNotMatch(view(360,paused),/773\.32/);
  assert.match(view(362,paused),/השנאי השני.*0\.6.*0\.9/);
  assert.match(view(525,paused),/773\.32/);
 }
});

test('97162 spring A Q7 · keep the final meter reading for the self-check',async()=>{
 const view=await lesson(7);
 reveal(view,[319,382],396,/11\.55/);
 reveal(view,[888,898],909,/110/);
 reveal(view,[888,898,909,913,955],974,/V3\s+0 V/);
});

test('97162 spring A Q9 · symbolic triangle, solar generation and the utility power factor',async()=>{
 const view=await lesson(9);
 reveal(view,[185,210,231,284],289,/250/);
 reveal(view,[0,864,884,894],904,/120/);
 reveal(view,[0,864,884,894,906],913,/97\.98/);
 reveal(view,[894,906,918,937,952],963,/0\.77(?:46|5)/);
});
