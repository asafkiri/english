import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {playbackControls} from '../assets/podcast/playback.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const source=read('assets/podcast/spring26-network.mjs');
const {starts,script,diagram}=runInNewContext(source.slice(source.indexOf('const sections='),source.indexOf('function mark('))+';({starts,script,diagram})');
test('Narrated exam has ordered cues and deterministic SVG at each seek',()=>{
 assert.equal(starts.length,script.length);
 assert.equal(starts[0],0);
 for(const [i,[phase]] of script.entries()){
  assert.ok(!i||starts[i]>starts[i-1]);
  assert.ok(starts[i]<943.701);
  const frame=t=>diagram(phase,t,['A'],{A:402,B:398,C:396,D:395,E:400,G:394,H:391},[68,97,165],'scan.webp');
  for(const t of [0,1.4,6,60]){
   assert.doesNotMatch(frame(t),/NaN|undefined/);
   assert.equal(frame(t),frame(t));
  }
 }
});
test('Current cancellation, branch losses and larger cross section',()=>{
 const sq=19.82**2+(10*Math.sqrt(1-.707**2)-15*Math.sqrt(1-.85**2))**2;
 assert.equal((3*(20*sq+50*225)/(58*6)).toFixed(2),'164.83');
 assert.equal((396.457-(1.973+3.173)*6/16).toFixed(2),'394.53');
 assert.equal(JSON.parse(read('content/catalog.json')).examLessons.filter(l=>l.id==='2026-spring-b-1').length,1);
});

test('All recorded exam lessons use the shared playback controls',()=>{
 const app=read('assets/app.js');
 const loaders=[...app.matchAll(/'([\d-]+(?:spring|summer)-[ab]-(?:reform-)?\d+)': async \(\) => narratedNetwork/g)].map(m=>m[1]);
 const audioFiles=JSON.parse(read('content/catalog.json')).examLessons.filter(l=>/^(?:2022-(?:spring|summer)-[ab]|2026-(?:spring|summer)-[ab]|2023-(?:spring|summer)-[ab]|2024-spring-[ab]|2024-summer-[ab](?:-reform)?|2025-summer-[ab]|2025-spring-[ab](?:-reform)?)-\d+$/.test(l.id)).map(l=>l.id);
 assert.deepEqual(loaders.sort(),audioFiles.sort());
 assert.equal(JSON.parse(read('content/catalog.json')).site.playback.skipSeconds,10);
});

function playerFixture(){
 const node=()=>({children:[],style:{setProperty(k,v){this[k]=v}},append(...children){this.children.push(...children)},setAttribute(k,v){this[k]=v}});
 const parent=node();
 const audio=Object.assign(new EventTarget(),{
  controls:true,currentTime:0,duration:NaN,paused:true,ended:false,playbackRate:2,parentElement:parent,ownerDocument:{createElement:node},
  pause(){this.paused=true;this.dispatchEvent(new Event('pause'))},
  async play(){this.paused=false;this.ended=false;this.dispatchEvent(new Event('play'))}
 });
 return {audio,parent};
}

test('Lesson controls follow the active recording and discard an unfinished drag between parts',()=>{
 const {audio,parent}=playerFixture();
 const {playback}=JSON.parse(read('content/catalog.json')).site;
 audio.duration=1139;
 audio.currentTime=209;
 playbackControls(audio,playback);
 const [bar,row]=parent.children;
 const [elapsed,slider,total]=bar.children;
 assert.equal(audio.controls,false);
 assert.equal(row.children.length,3);
 const [back,toggle,forward]=row.children;
 assert.deepEqual(row.children.map(b=>b.textContent),['אחורה 10 שניות','המשך','קדימה 10 שניות']);
 assert.equal(elapsed.textContent,'3:29');
 assert.equal(total.textContent,'18:59');
 slider.value='550';
 slider.oninput();
 audio.duration=NaN;
 audio.currentTime=0;
 audio.dispatchEvent(new Event('emptied'));
 assert.ok(slider.disabled && back.disabled && forward.disabled);
 assert.equal(total.textContent,'--:--');
 audio.duration=91.5;
 audio.currentTime=16;
 audio.dispatchEvent(new Event('loadedmetadata'));
 slider.ontouchend();
 assert.equal(audio.currentTime,16);
 assert.equal(slider.value,'16');
 assert.equal(total.textContent,'1:31');
 assert.equal(elapsed.textContent,'0:16');
 assert.ok(!slider.disabled && !back.disabled && !forward.disabled);
 forward.onclick();
 assert.equal(audio.currentTime,26);
 assert.equal(audio.playbackRate,2);
 assert.equal(toggle.textContent,'המשך');
 assert.equal(parent.children.length,2);
});

test('Exam controls skip media seconds, follow native playback and keep the question in sync',async()=>{
 const {audio,parent}=playerFixture();
 const cues=[[0,'exam26','first'],[10,'exam26','second'],[20,'exam26','third']];
 let markArgs,reviewed=false;
 const viewer={};
 const controls=runInNewContext(source.slice(source.indexOf('export function controls')).replace('export function','function')+';controls',{
  playbackControls,
  locate:(rows,time)=>rows.reduce((last,r,i)=>r[0]<=time?i:last,0),
  openQuestion:()=>viewer
 });
 const track={cues,markPaper:(v,id)=>markArgs=[v,id],review:()=>{reviewed=true}};
 const site=JSON.parse(read('content/catalog.json')).site;
 controls({querySelector:()=>audio},{},track,site);
 assert.equal(reviewed,true);
 const [bar,row]=parent.children;
 const [elapsed,slider,total]=bar.children;
 assert.equal(audio.controls,false);
 assert.equal(bar.dir,'ltr');
 assert.equal(slider.type,'range');
 assert.equal(slider['aria-label'],site.playback.seekLabel);
 assert.ok(slider.disabled);
 assert.equal(total.textContent,'--:--');
 const buttons=row.children;
 const [back,toggle,forward,paper]=buttons;
 assert.deepEqual(buttons.map(b=>b.textContent),['אחורה 10 שניות','הפעל','קדימה 10 שניות','השאלה המלאה']);
 assert.ok(back.disabled && forward.disabled);
 audio.duration=32.5;
 audio.dispatchEvent(new Event('loadedmetadata'));
 assert.ok(!back.disabled && !forward.disabled && !slider.disabled);
 assert.equal(total.textContent,'0:32');
 assert.equal(slider.max,'33');
 slider.value='12';
 slider.oninput();
 slider.onchange();
 assert.equal(audio.currentTime,12);
 assert.equal(audio.paused,true);
 assert.equal(elapsed.textContent,'0:12');
 assert.equal(slider['aria-valuetext'],'0:12 מתוך 0:32');
 await toggle.onclick();
 assert.equal(audio.paused,false);
 assert.equal(toggle.textContent,'עצור');
 for(const time of [9.99,10.01,19.99,20.01,23]){
  audio.currentTime=time;
  audio.dispatchEvent(new Event('timeupdate'));
  assert.equal(audio.paused,false);
  assert.equal(audio.currentTime,time);
 }
 // Time updates must not pull the thumb away during a drag or seek on every frame.
 slider.value='5';
 slider.oninput();
 audio.dispatchEvent(new Event('timeupdate'));
 assert.equal(audio.currentTime,23);
 assert.equal(slider.value,'5');
 assert.equal(elapsed.textContent,'0:05');
 slider.onpointercancel();
 assert.equal(slider.value,'23');
 slider.value='9';
 slider.oninput();
 slider.onpointerup(); // A tap may not produce change in mobile WebKit.
 assert.equal(audio.currentTime,9);
 audio.currentTime=9.3;
 slider.ontouchend();
 slider.onchange();
 assert.equal(audio.currentTime,9.3);
 assert.equal(audio.paused,false);
 assert.equal(audio.playbackRate,2);
 audio.currentTime=23;
 audio.dispatchEvent(new Event('seeking'));
 assert.equal(slider.value,'23');
 back.onclick();
 assert.equal(audio.currentTime,13);
 audio.dispatchEvent(new Event('seeked'));
 assert.equal(elapsed.textContent,'0:13');
 assert.equal(audio.paused,false);
 toggle.onclick();
 assert.equal(audio.paused,true);
 assert.equal(toggle.textContent,'המשך');
 forward.onclick();
 assert.equal(audio.currentTime,23);
 forward.onclick();
 assert.equal(audio.currentTime,32.5);
 assert.equal(audio.paused,true);
 for(let i=0;i<4;i++)back.onclick();
 assert.equal(audio.currentTime,0);
 assert.equal(audio.paused,true);
 audio.currentTime=1.25;
 await toggle.onclick();
 assert.equal(audio.currentTime,1.25);
 forward.onclick();
 assert.equal(audio.currentTime,11.25);
 assert.equal(audio.paused,false);
 assert.equal(audio.playbackRate,2);
 paper.onclick();
 assert.equal(audio.paused,true);
 assert.equal(toggle.textContent,'המשך');
 assert.deepEqual(markArgs,[viewer,'second']);
 await audio.play();
 assert.equal(toggle.textContent,'עצור');
 audio.currentTime=audio.duration;
 audio.paused=audio.ended=true;
 audio.dispatchEvent(new Event('ended'));
 assert.equal(slider.style['--done'],'100%');
 assert.equal(toggle.textContent,'הפעל');
 await toggle.onclick();
 assert.equal(audio.currentTime,0);
 assert.equal(audio.paused,false);
 audio.pause();
 slider.value=slider.max;
 slider.oninput();
 slider.onchange();
 assert.equal(audio.currentTime,audio.duration);
 audio.currentTime=0;
 audio.duration=Infinity;
 audio.dispatchEvent(new Event('durationchange'));
 assert.ok(slider.disabled);
 audio.duration=665.5;
 audio.dispatchEvent(new Event('durationchange'));
 assert.equal(total.textContent,'11:05');
 assert.ok(!slider.disabled);
 audio.error={code:2};
 audio.dispatchEvent(new Event('error'));
 assert.ok(slider.disabled && back.disabled && forward.disabled);
 audio.error=null;
 audio.duration=NaN;
 audio.dispatchEvent(new Event('emptied'));
 assert.equal(total.textContent,'--:--');
 audio.play=()=>Promise.reject(new Error('Playback blocked'));
 await toggle.onclick();
 assert.equal(toggle.textContent,'הפעל');
});

test('Spring B Q1 uses the original equations and the displayed bank lines after a seek',async()=>{
 const {bookletStep,bookletKeys}=await import('../assets/podcast/booklet-steps.mjs');
 const {workedStep}=await import('../assets/podcast/worked-step.mjs');
 const {formulaHelp}=await import('../assets/formula-sources.mjs');
 const id='2026-spring-b-1';
 const {solution}=JSON.parse(read('content/exams/2026/spring-b.json'))[0];
 const lines=[...solution.matchAll(/<div class="tex-block">(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&').replaceAll('&lt;','<'));
 const ids=new Set(script.map(r=>String(r[0])));
 for(const key of bookletKeys())if(key.startsWith(id+'/'))assert.ok(ids.has(key.split('/')[1]),key);
 assert.equal(JSON.parse(read('content/catalog.json')).examLessons.find(l=>l.id===id).revision,2);
 assert.equal(starts.length,95);
 assert.equal(starts[script.findIndex(r=>r[0]===590)],577.96);
 assert.equal(starts[script.findIndex(r=>r[0]===764)],743.65);
 assert.equal(starts.at(-1),936.45);
 const sub=phase=>{
  const [,name,,range,page]=script.find(row=>row[0]===phase);
  const source=bookletStep(id,phase);
  assert.equal(source?.page,page,name);
  if(!range)return '';
  assert.match(range,/^\d+(:\d+)?$/);
  const [a,b=a]=range.split(':').map(Number);
  assert.ok(a<=b&&b<lines.length&&source,name);
  for(const line of lines.slice(a,b+1))assert.ok(formulaHelp(line,id),name);
  return workedStep(lines,a,b);
 };
 for(const [phase] of script)sub(phase);
 const printed=k=>bookletStep(id,k).tex;
 for(const [key,line] of [[202,2],[251,4],[303,4],[437,41],[481,41],[497,57],[514,57],[604,79],[615,82],[620,83],[785,114],[864,123],[933,123],[949,82]]){
  assert.equal(printed(key),lines[line],String(key));
 }
 assert.match(printed(437),/l_\{U1A\}.*\\pm I_0/);
 assert.match(sub(481),/140.*115.*80.*170.*\+I_0/);
 assert.match(sub(514),/402-400.*170.*6\.30331/);
 assert.match(sub(688),/31\.79539.*395\.252480/);
 assert.match(sub(731),/391\.31.*395\.25/);
 assert.match(sub(864),/393\.52064.*20.*15\^2.*50.*164\.83/);
 assert.match(sub(873),/67\.85\+96\.98=164\.83/);
 assert.match(sub(949),/16.*394\.53/);
});
test('Spring B Q1 source balance, both routes to D and the branch minimum with unrounded currents',()=>{
 const root=Math.sqrt(3),u=400;
 const b=20000/(root*u),c=10*.707+15*.85,d=40000*.87/(root*u);
 const r=170/(58*16), i0=(402-400)/(root*r);
 const ab=(140*b+115*c+80*d)/170+i0, bc=ab-b, cd=bc-c, ed=d-cd;
 assert.deepEqual([i0,ab,bc,cd,-ed].map(x=>x.toFixed(2)),['6.30','67.12','38.25','18.43','-31.80']);
 const uc=402-root/(58*16)*(ab*30+bc*25),ud=uc-root/(58*16)*cd*35;
 assert.ok(Math.abs(ud-(400-root/(58*16)*ed*80))<1e-10);
 assert.equal(ud.toFixed(3),'395.252');
 const uh=uc-root/(58*6)*(20*c+50*15*.85);
 assert.equal(uh.toFixed(2),'391.31');
 assert.ok(uh<ud);
});
