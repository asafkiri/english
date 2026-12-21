import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const source=read('assets/podcast/spring26-network.mjs');
const {starts,script,diagram}=runInNewContext(source.slice(source.indexOf('const sections='),source.indexOf('function mark('))+';({starts,script,diagram})');
test('Narrated exam has ordered cues and deterministic SVG at each seek',()=>{
 assert.equal(starts.length,script.length);
 assert.equal(starts[0],0);
 for(const [i,[phase]] of script.entries()){
  assert.ok(!i||starts[i]>starts[i-1]);
  assert.ok(starts[i]<971);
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

test('All recorded exam lessons use continuous playback with three navigation controls',()=>{
 const app=read('assets/app.js');
 const loaders=[...app.matchAll(/'([\d-]+(?:spring|summer)-[ab]-(?:reform-)?\d+)': async \(\) => narratedNetwork/g)].map(m=>m[1]);
 const audioFiles=JSON.parse(read('content/catalog.json')).examLessons.filter(l=>/^(?:2026-(?:spring|summer)-[ab]|2024-summer-(?:[ab]|b-reform)|2025-summer-[ab]|2025-spring-[ab](?:-reform)?)-\d+$/.test(l.id)).map(l=>l.id);
 assert.deepEqual(loaders.sort(),audioFiles.sort());
 const listeners={};
 const node=()=>({children:[],style:{},append(...children){this.children.push(...children)},setAttribute(){}});
 const parent=node();
 const audio={currentTime:0,paused:false,parentElement:parent,pause(){this.paused=true},addEventListener(type,fn){(listeners[type]??=[]).push(fn)}};
 const cues=[[0,'exam26','first'],[10,'exam26','second'],[20,'exam26','third']];
 let markArgs,reviewed=false;
 const viewer={};
 const controls=runInNewContext(source.slice(source.indexOf('export function controls')).replace('export function','function')+';controls',{
  document:{createElement:node},
  locate:(rows,time)=>rows.reduce((last,r,i)=>r[0]<=time?i:last,0),
  openQuestion:()=>viewer
 });
 const track={cues,markPaper:(v,id)=>markArgs=[v,id],review:()=>{reviewed=true}};
 controls({querySelector:()=>audio},{},track);
 assert.equal(reviewed,true);
 const buttons=parent.children[0].children;
 assert.deepEqual(buttons.map(b=>b.textContent),['חזרה','המשך','השאלה המלאה']);
 // Continuous across both cue boundaries, regardless of speed.
 for(const time of [9.99,10.01,19.99,20.01,23]){
  audio.currentTime=time;
  for(const handler of listeners.timeupdate??[])handler();
  assert.equal(audio.paused,false);
  assert.equal(audio.currentTime,time);
 }
 audio.currentTime=1;
 buttons[1].onclick();
 assert.equal(audio.currentTime,10);
 assert.equal(audio.paused,false);
 buttons[0].onclick();
 assert.equal(audio.currentTime,0);
 assert.equal(audio.paused,false);
 audio.paused=true;
 buttons[1].onclick();
 assert.equal(audio.currentTime,10);
 assert.equal(audio.paused,true);
 audio.paused=false;
 buttons[2].onclick();
 assert.equal(audio.paused,true);
 assert.deepEqual(markArgs,[viewer,'second']);
});
