import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scenes,locate} from '../assets/spring21-player.mjs';
import {diagram} from '../assets/spring21-figures.mjs';
import katex from '../assets/katex/katex.min.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url));
const q=JSON.parse(read('content/exams/2021/spring-b.json')).find(q=>q.number===4);
const math=Array.from(q.solution.matchAll(/<div class="tex-block">(.*?)<\/div>/g),m=>m[1]);
test('spring 2021 B 4 narration uses the bank formulas that match the recorded substitutions',()=>{
  const keys=new Set(scenes.flatMap(s=>s.slice(6).map(([,key])=>key)));
  for(const key of keys) {
    const formula=typeof key==='number'?math[key]?.replaceAll('&gt;','>'):key;
    assert.ok(formula);
    katex.renderToString(formula,{throwOnError:true});
  }
  for(const [k,v] of [[23,'1173.35'],[37,'721.00'],[40,'1894.35'],[46,'1490.36'],[61,'0.97172'],[62,'1.94344'],[65,'0.3868'],[70,'3.51']]){
    assert.ok(keys.has(k) && math[k].includes(v));
  }
  // Changing or reordering formulas requires checking narration against the updated bank.
  assert.equal(createHash('sha256').update(math.join('\n')).digest('hex'),'db6da3ffc0784bd12fb39bd728dc79b9aa2e792e38783c33ac42d8a2c9767b00');
});
test('all timed boards support backward seeks, chapter jumps and end holds',()=>{
  assert.equal(read('audio/exams/2021-spring-b-4.m4a').subarray(4,8).toString(),'ftyp');
  assert.deepEqual([...new Set(scenes.map(s=>s[1]))],['א','ב','ג']);
  for(let i=scenes.length-1;i>=0;i--){
    const [t,,,pic,,, ...steps]=scenes[i],end=scenes[i+1]?.[0]??419.08;
    assert.equal(locate(t),i);
    assert.equal(locate(end-.025),i);
    assert.ok(steps.every(([dt])=>dt>=0 && t+dt+.42<end));
    assert.doesNotMatch(diagram(pic),/undefined|NaN/);
  }
  assert.match(diagram('graph'),/q4-p4.webp/);
  assert.match(diagram('normal'),/data-runner="down"/);
  assert.match(diagram('feed'),/data-runner="up"/);
  assert.doesNotMatch(diagram('open'),/data-runner/);
});
