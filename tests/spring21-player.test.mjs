import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {scenes,locate,total} from '../assets/spring21-player.mjs';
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
  for(const [k,v] of [[23,'1173.35'],[26,'1490.36'],[38,'0.97172'],[39,'1.94344'],[41,'0.3868'],[49,'832.54'],[52,'2005.89'],[55,'3.72']]){
    assert.ok(keys.has(k) && math[k].includes(v));
  }
  // Changing or reordering formulas requires checking narration against the updated bank.
  assert.equal(createHash('sha256').update(math.join('\n')).digest('hex'),'bb5343f07a710dbd9a6a328107bb62c1168df1a91bfb96bc35604977e6c98153');
});
test('all timed boards support backward seeks, chapter jumps and end holds',()=>{
  assert.equal(read('audio/exams/2021-spring-b-4.m4a').subarray(4,8).toString(),'ftyp');
  assert.deepEqual([...new Set(scenes.map(s=>s[1]))],['א','ב','ג']);
  for(let i=scenes.length-1;i>=0;i--){
    const [t,,,pic,,, ...steps]=scenes[i],end=scenes[i+1]?.[0]??total;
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

test('the motor contribution appears only in the peak calculation',()=>{
  for (const [,part,,pic,,source,...steps] of scenes) {
    assert.ok(source);
    if(part==='ג') continue;
    assert.doesNotMatch(diagram(pic),/data-runner="up"|832\.54|2005\.89/);
    assert.ok(steps.every(([,key])=>typeof key!=='number'||key<40));
  }
  assert.match(diagram('sum'),/2005\.89/);
});

test('the entire feeder stays visible through the calculation, rule and selection',()=>{
  for(const [,part,,mode] of scenes){
    const svg=diagram(mode,part);
    const map=svg.slice(0,svg.indexOf('</svg>'));
    for(const name of ['A','B','C','D','E','TR1','TR2','L1','L2','SW1','M'])assert.ok(map.includes('>'+name+'<'));
    assert.match(map,/qnetwork/);
    assert.equal(svg.match(/id="q-blue"/g).length,1);
  }
  const a=scenes.filter(row=>row[1]==='א');
  assert.deepEqual(a.slice(-4).map(row=>row[3]),['breaker','rule','rule','choice']);
  for(const row of a.slice(-3))assert.match(row[5],/375.*9\(ב\)/);
  assert.equal(a.at(-1).at(-1)[1],27);
});
