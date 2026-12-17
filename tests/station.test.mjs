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

test('every narrated station and lesson 8 equation travels with its reference',async()=>{
  const validPages = [3,6,11,12,13,14,21];
  const lesson=readFileSync(new URL('../content/power-systems/lesson-08.html',import.meta.url),'utf8');
  for(const name of ['stationA','stationB','origin','design','physics']){
    const {cues,chapters}=await timeline(name);
    assert.ok(chapters.every(row=>row.length===2));
    for (const [time,,,heading,,formula,ref] of cues) {
      const where=name+' '+time+' '+heading;
      if(formula) assert.ok(ref,where);
      if(!ref) continue;
      assert.ok(ref.topic && ref.detail,where);
      if(ref.page!=null) assert.ok(validPages.includes(ref.page),where);
      if(ref.paper) assert.ok(lesson.includes('data-exam-question="'+ref.paper.id+'"'),where);
    }
  }
});

test('the diagram, prior calculations and February booklet have distinct roles',async()=>{
  const a=await timeline('stationA'), b=await timeline('stationB'), p=await timeline('physics');
  const byLine=(track,n)=>track.cues.find(c=>c[5]==='bank:'+n)[6];
  const byTime=t=>p.cues.find(c=>c[0]===t)[6];
  const generator=byLine(a,18);
  assert.equal(generator.paper.id,'2023-spring-a-3');
  assert.match(generator.detail,/8%.*15.*100.*80.*0\.8/);
  for(const [line,page,prefix] of [
    [0,6,'S_G'],[8,3,'U_{ph}'],[17,12,'X_G'],[18,12,'X_{G}'],[21,12,'X_{T1}'],[23,12,'X_{T2}'],
    [25,11,'I_{kmax}'],[26,11,'I_{2A}'],[31,11,'I_{1A}'],[38,13,'X_B'],[40,13,'X_{T1,B}'],
    [50,11,'I_{1B}'],[51,11,'I_{2B}'],[56,13,'i_'],[58,21,'S_1']
  ]){
    assert.ok(equations[line].startsWith(prefix),equations[line]);
    assert.equal(byLine(line<38?a:b,line).page,page);
  }
  assert.equal(byTime(995),byLine(a,26));
  assert.equal(byTime(1006),byLine(a,31));
  assert.equal(byTime(1025),byLine(b,56));
  assert.match(byTime(1025).detail,/סעיף א׳.*גרף.*הזנחנו התנגדות/);
  assert.equal(byTime(1085),byLine(b,58));
  assert.equal(byTime(496).page,null);
  assert.equal(byTime(496).paper.id,'2018-summer-a-1');
  assert.equal(byTime(711).paper.id,'2023-summer-a-1');
  assert.equal(byTime(711).page,12);
});

test('search opens the narrated question separately from the podcast and the step player',async()=>{
  await import('../assets/search.js');
  const {topics}=JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
  const first=q=>globalThis.studySearch.destinations(q,topics)[0]?.href;
  for(const q of ['שיעור פרטי עם קריינות אביב 2023 מועד א שאלה 3','מקורות הנוסחאות','נוסחאון זרם הלם','קריינות שיעור 8']){
    assert.equal(first(q),'#/power-systems/8/station-audio',q);
  }
  assert.equal(first('שיעור פרטי 8'),'#/power-systems/8/first-steps');
  assert.equal(first('המחשות 8'),'#/power-systems/8/illustrations');
  assert.notEqual(first('אביב 2023 מועד א שאלה 4'),'#/power-systems/8/station-audio');
});
