import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline,frame,locate} from '../assets/podcast/player.mjs';
import {paperFocus,stationArt} from '../assets/podcast/station-art.mjs';
const bank=JSON.parse(readFileSync(new URL('../content/exams/2023/spring-a.json',import.meta.url)))[2];
const equations=Array.from(bank.solution.matchAll(/class="tex-block">([^<]+)/g),m=>m[1]);
test('one recording follows the four clauses and uses the shared solution',async()=>{
  const track='station',duration=1037.66;
  const {topics}=JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
  const guide=topics.find(x=>x.id==='power-systems').lessons.find(x=>x.n===8).narrated;
  assert.deepEqual(guide.illustrations,[track]);
  assert.equal(guide.audio.length,1);
  const file=readFileSync(new URL('../'+guide.audio[0].file,import.meta.url));
  const header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'));
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
  const t=await timeline(track);
  for(const rows of [t.cues,t.chapters,t.sections]){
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

test('the animated calculations and final recap read the exam answers',async()=>{
  const artwork=stationArt();
  const answers=Array.from(bank.solution.matchAll(/class="worked-answer-text">([\s\S]*?)<\/span>/g),
    m=>({textContent:m[1].replace(/<[^>]+>/g,'')}));
  artwork.bind({querySelector:()=>null,querySelectorAll:s=>s.includes('.worked-answer-text')?answers:[]},equations);
  const track=await timeline('station');
  for(const [,,phase] of track.cues){
    for(const time of [0,1.2,8])assert.doesNotMatch(artwork.render(phase,time),/NaN|undefined/,phase);
  }
  assert.match(artwork.render('addB1',8),/208/);
  assert.match(artwork.render('addB2',8),/213/);
  const recap=artwork.render('recap',8);
  for(const n of ['76.04','2.414','215.1','51.52%','48.48%'])assert.ok(recap.includes(n),n);
});

test('chapter seeks use the edited audio clock, including reading pauses',async()=>{
  const t=await timeline('station');
  const at=sec=>t.cues[locate(t.cues,sec)][2];
  for(const [sec,name] of [[27,'askA'],[63,'open'],[99,'direct'],[121,'rise'],[127,'bus'],[132,'return'],
    [486,'askB'],[508,'B1'],[516,'B2'],[634,'high2'],[665,'addB1'],[671,'denB1'],[680,'addB2'],
    [722,'askC'],[755,'bb2'],[813,'peakDone'],[839,'askD'],[845,'close'],[954,'split'],[1036,'recap']]){
    assert.equal(at(sec),name,'cue at '+sec);
  }
  for(const [s] of [...t.sections,...t.chapters])assert.equal(t.cues[locate(t.cues,s)][0],s);
  for(const name of ['shortA','shortB','linked'])assert.ok(bank.solution.includes('data-layer="'+name+'"'));
  assert.deepEqual(bank.original,[{page:4,width:1702,height:1842}]);
});

test('the branches feeding B use the reflected values, with full precision until the sum',()=>{
  const scale=(400/15)**2;
  const g=.18*scale, t1=.1125*scale, t2=.11953125*scale;
  assert.deepEqual([g,t1,t2].map(Math.round),[128,80,85]);
  assert.ok(equations[50].includes('128+80')&&equations[51].includes('128+85'));
  const current=x=>1.1*400/(Math.sqrt(3)*x);
  const i=current(g+t1),j=current(g+t2);
  assert.ok(equations[52].includes(i.toFixed(6)+'+'+j.toFixed(6)));
  assert.equal((i+j).toFixed(3),'2.414');
});

test('every narrated station and lesson 8 equation travels with its reference',async()=>{
  const validPages = [3,6,11,12,13,14,21];
  const lesson=readFileSync(new URL('../content/power-systems/lesson-08.html',import.meta.url),'utf8');
  for(const name of ['station','origin','design','physics']){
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
  const a=await timeline('station'), p=await timeline('physics');
  const byLine=(track,n)=>track.cues.find(c=>c[5]==='bank:'+n)[6];
  const byTime=t=>p.cues.find(c=>c[0]===t)[6];
  const generator=byLine(a,18);
  assert.equal(generator.paper.id,'2023-spring-a-3');
  assert.match(generator.detail,/8%.*15.*100.*80.*0\.8/);
  for(const [line,page,prefix] of [
    [0,6,'S_G'],[17,12,'X_G'],[18,12,'X_{G}'],[21,12,'X_{T1}'],[23,12,'X_{T2}'],
    [25,11,'I_{kmax}'],[26,11,'I_{2A}'],[31,11,'I_{1A}'],[38,13,'X_B'],[40,13,'X_{T1,B}'],
    [50,11,'I_{1B}'],[51,11,'I_{2B}'],[56,13,'i_'],[58,21,'S_1']
  ]){
    assert.ok(equations[line].startsWith(prefix),equations[line]);
    assert.equal(byLine(a,line).page,page);
  }
  assert.equal(byTime(995),byLine(a,26));
  assert.equal(byTime(1006),byLine(a,31));
  assert.equal(byTime(1025),byLine(a,56));
  assert.match(byTime(1025).detail,/סעיף א׳.*גרף.*הזנחנו התנגדות/);
  assert.equal(byTime(1085),byLine(a,58));
  assert.equal(byTime(496).page,null);
  assert.equal(byTime(496).paper.id,'2018-summer-a-1');
  assert.equal(byTime(711).paper.id,'2023-summer-a-1');
  assert.equal(byTime(711).page,12);
});

test('search opens the narrated question separately from the podcast and the step player',async()=>{
  await import('../assets/search.js');
  const {topics}=JSON.parse(readFileSync(new URL('../content/catalog.json',import.meta.url)));
  const first=q=>globalThis.studySearch.destinations(q,topics)[0]?.href;
  for(const q of ['שיעור פרטי עם קריינות אביב 2023 מועד א שאלה 3','פודקאסט אביב 2023 מועד א שאלה 3','מקורות הנוסחאות','נוסחאון זרם הלם','קריינות שיעור 8']){
    assert.equal(first(q),'#/power-systems/8/station-audio',q);
  }
  assert.equal(first('שיעור פרטי 8'),'#/power-systems/8/first-steps');
  assert.equal(first('המחשות 8'),'#/power-systems/8/illustrations');
  assert.notEqual(first('אביב 2023 מועד א שאלה 4'),'#/power-systems/8/station-audio');
});

test('paper overlays follow the recorded question and the selected branch at the edited time',async()=>{
  const track=await timeline('station');
  const overlay=sec=>paperFocus(locate(track.sections,sec),track.cues[locate(track.cues,sec)][2]);
  assert.equal(overlay(0),'');
  assert.match(overlay(99),/M734 615H825/);
  assert.doesNotMatch(overlay(99),/M734 1117/);
  assert.match(overlay(132),/M734 1117H1166V615H829/);
  assert.doesNotMatch(overlay(132),/M734 615/);
  assert.match(overlay(508),/M734 1117H1166"/);
  assert.match(overlay(516),/M734 615H1166V1117/);
  for (const [time,y] of [[27,1582],[495,1641],[755,1700],[843,1758]]) {
    assert.ok(overlay(time).includes('y="'+y+'"'),time);
  }
  assert.equal(overlay(1036),'');
});
