import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/summer-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=['barn','neutral','ring','generator','tap','short','coil','lighting'];
const durations=[825.223,1229.920,1451.967,1493.284,985.199,1275.035,921.043,952.924];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-summer-b-'+n;
 const track=await import('../assets/podcast/s25b/'+name+'.mjs');
 test('Summer 2025 B · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/summer-b/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי קיץ 2025 מועד ב שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/summer-b/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=n===3?['a','b','c','d']:['a','b','c','d','e'];
  assert.equal(new Set(ids).size,rows.length);
  assert.deepEqual(sections.map(s=>s[0]),['intro',...partIds,'summary']);
  assert.equal(notes.length,partIds.length);
  assert.ok(sections.every(([key],j)=>ids.includes(key)&&(!j||ids.indexOf(key)>ids.indexOf(sections[j-1][0]))));
  for(const key of Object.keys(quizzes))assert.ok(ids.includes(key));
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>'));
  for(const [j,[at,key,title,caption,formula,,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   if(formula){const [lo,hi=lo]=formula.split(':').map(Number);assert.ok(lo<=hi&&hi<lines.length,key);
    const math='\\begin{gathered}'+lines.slice(lo,hi+1).map((l,k)=>track.layoutLine?.(l,lo+k)??l).join('\\\\')+'\\end{gathered}';
    katex.renderToString(math,{throwOnError:true,strict:'ignore'});}
   assert.match(marks(key)[0][1],/<rect/);
   for(const t of [0,.7,60]){
    const frame=()=>draw(key,t,['scan.webp']);
    assert.doesNotMatch(frame(),/undefined|NaN|Infinity/,key);
    assert.equal(frame(),frame(),key);
   }
  }
 });
}
test('the conditions of the common solutions survive the synchronized narration',async()=>{
 const [barn,neutral,ring,generator,tap,short,coil,light]=await Promise.all(modules.map(p=>import('../assets/podcast/s25b/'+p+'.mjs')));
 const row=(t,id)=>t.rows.find(r=>r[1]===id);
 assert.match(row(barn,'alternate')[3],/מודל נוסף/);
 assert.match(row(neutral,'assumption')[3],/נניח/);
 assert.match(row(ring,'equal')[3],/יחיד/);
 assert.match(row(generator,'gen')[3],/אומדן/);
 assert.match(row(tap,'transfer')[3],/מנותק/);
 assert.match(row(short,'stress')[3],/2,500/);
 assert.match(row(coil,'other')[3],/35.17 או 25.17/);
 assert.match(row(light,'curve')[3],/רק אם/);
});

test('Summer B Q1 · both feeders use the same complete printed formula, and each fault model has its own source',async()=>{
 const {rows,draw}=await import('../assets/podcast/s25b/barn.mjs');
 const {bookletKeys,bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2025-summer-b-1', map=new Map(rows.map(r=>[r[1],r]));
 const lines=[...bank[0].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,''));
 assert.equal(catalog.examLessons.find(l=>l.id===id).revision,2);
 for(const key of bookletKeys())if(key.startsWith(id+'/')){
  const cue=key.slice(id.length+1);
  assert.equal(Number(map.get(cue)[5]),bookletStep(id,cue).page,cue);
 }
 for(const [cue,law,sub,page] of [
  ['ib',0,2,20],['barnI',25,27,20],['rKeys',30,31,8],['drop',33,34,6],['pctKeys',37,38,6],
  ['phaseKeys',41,42,3],['pair',44,44,13],['faultKeys',40,50,11],['maxSub',52,56,11]
 ]){
  assert.equal(bookletStep(id,cue).tex,lines[law],cue);
  assert.equal(bookletStep(id,cue).page,page,cue);
  assert.equal(Number(map.get(cue)[4].split(':')[0]),sub,cue);
 }
 assert.match(map.get('factor')[5].detail,/טבלה 2.*381/);
 assert.match(map.get('combined')[5].detail,/הערה 4.*400/);
 assert.match(map.get('capacity')[5].detail,/90\.6.*394/);
 assert.match(map.get('answerA')[2],/4×70/);
 assert.match(map.get('answer3')[2],/מותנית/);
 assert.match(map.get('missing')[3],/עכבת מקור/);
 assert.doesNotMatch(draw('faultCurrent',3,[]),/−11\.23/);
 assert.match(draw('lag',3,[]),/−11\.23/);
});

test('Summer B Q4 · use the correct formula and source at each point in the edited recording',async()=>{
 const {rows,draw,originalLines}=await import('../assets/podcast/s25b/generator.mjs');
 const {bookletKeys,bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const id='2025-summer-b-4', map=new Map(rows.map(r=>[r[1],r]));
 const lines=[...bank[3].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,''));
 assert.equal(catalog.examLessons.find(l=>l.id===id).revision,2);
 assert.equal(lines.length,76);
 for(const key of bookletKeys())if(key.startsWith(id+'/'))assert.ok(map.has(key.slice(id.length+1)),key);
 for(const [,key,,,range,source] of rows){
  const step=bookletStep(id,key);
  if(typeof source==='string'){
   assert.equal(step.page,Number(source),key);
   assert.equal(step.tex,lines[step.page===6?6:21],key);
  }else assert.ok(!step,key);
  const first=Number(range?.split(':')[0]);
  if(originalLines.has(first))assert.equal(step.tex,lines[first],key);
 }
 for(const [key,page] of Object.entries({tnBond:121,tnSplit:135,roomLimit:311,pipeRule:491,pipeExcept:493,pipeCold:313,fireOnly:495,fireTime:495}))
  assert.ok(map.get(key)[5].detail.includes(String(page)),key);
 const cue=s=>rows.findLast(([start])=>start<=s)[1];
 for(const [time,key] of [[422,'qd'],[555,'ib'],[638,'startI'],[771,'peak'],[809,'seventhPeak'],[840,'gen'],[988,'altGen'],[1005,'return'],[1492,'finalChart']])
  assert.equal(cue(time),key);
 assert.doesNotMatch(draw('addition',60,[]),/230 kW/);
 assert.match(draw('peak',60,[]),/230 kW/);
 assert.match(draw('steady',60,[]),/140 kW/);
 assert.doesNotMatch(draw('genKeys',60,[]),/287\.5/);
 assert.match(draw('gen',60,[]),/287\.5/);
 assert.match(draw('altGen',60,[]),/314\.58/);
 assert.doesNotMatch(draw('summaryA',60,[]),/314\.58/);
 assert.match(draw('unitResult',60,[]),/6 \+ 7 = 13/);
 assert.match(draw('allUnits',60,[]),/7 × 7 = 49/);
 assert.notEqual(draw('seventh',0,[]),draw('seventh',.85,[]));
});
