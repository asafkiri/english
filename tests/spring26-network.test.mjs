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
