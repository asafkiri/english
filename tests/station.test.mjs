import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline,frame} from '../assets/podcast/player.mjs';
const bank=JSON.parse(readFileSync(new URL('../content/exams/2023/spring-a.json',import.meta.url)))[2];
const equations=Array.from(bank.solution.matchAll(/class="tex-block">([^<]+)/g),m=>m[1]);
for(const [track,duration] of [['stationA',1195.21],['stationB',1132.74]])test(track+' has ordered edited cues and shared equations',async()=>{
  const t=await timeline(track);
  for(const rows of [t.cues,t.chapters]){
    assert.equal(rows[0][0],0);
    assert.ok(rows.every(([s],i)=>s<duration&&(!i||s>rows[i-1][0])));
  }
  for(const [s,kind,p,,,source] of t.cues){
    if(source?.startsWith('bank:'))assert.ok(equations[+source.slice(5)]);
    assert.doesNotMatch(frame(t,kind,p,s),/NaN|undefined/);
  }
  assert.match(equations[32],/23.120284/);
  assert.match(equations[56],/76.04406/);
  assert.match(equations[64],/48.48/);
});
