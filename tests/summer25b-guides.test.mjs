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
const durations=[825.223,1229.920,1451.967,1493.284,952.838,1275.035,870.842,952.924];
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
 assert.match(row(coil,'other')[3],/35\.17 או 25\.17/);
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

test('Summer B Q5 · the four contacts open together before selecting the generator, PE bypasses them',async()=>{
 const {transfer,transferStages}=await import('../assets/podcast/s25b/tap-transfer.mjs');
 const {rows,draw}=await import('../assets/podcast/s25b/tap.mjs');
 const shown=new Set();
 for(const [,,,,,,view] of rows)if(view.startsWith('t.'))shown.add(view.slice(2));
 assert.deepEqual(shown,new Set(transferStages));
 assert.equal(draw('transfer',3,[]),transfer(3,'breaking'));
 assert.equal(draw('reviewN',3,[]),transfer(3,'change'));
 for(const [cue,time,dx,y] of [['breaking',0,-42,162],['breaking',3,0,148],
   ['change',0,-42,162],['change',1,0,148],['change',3,42,162],['change',1,0,148]]){
  const frame=transfer(time,cue);
  for(const x of [85,237,389,541])assert.ok(frame.includes('M'+x+' 218L'+(x+dx)+' '+y));
  assert.match(frame,/>L1<.*>L2<.*>L3<.*>N<.*M655 119L655 263.*>PE</);
 }
 for(const t of [0,1,3]){
  const earth=transfer(t,'pe');
  assert.match(earth,/M603 197V218H530V307/); // Generator star to local bar.
  assert.match(earth,/M676 231L676 307/); // Housing to local bar.
  assert.match(earth,/פה״פ ראשי.*פה״פ בחדר.*M196 307L524 307/);
 }
 const blade=svg=>svg.match(/d="(M360 142L[^"]+)"/)[1];
 assert.equal(blade(transfer(3,'neutralOpen')),blade(transfer(0,'neutralGen')));
 assert.equal(blade(transfer(2,'neutralGen')),'M360 142L416 197');
});

test('Summer B Q5 · each cue uses the matching bank and formula help, including the maximum fault current',async()=>{
 const {rows,originalLines}=await import('../assets/podcast/s25b/tap.mjs');
 const {bookletKeys,bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {formulaHelp}=await import('../assets/formula-sources.mjs');
 const id='2025-summer-b-5',map=new Map(rows.map(r=>[r[1],r]));
 const lines=[...bank[4].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,''));
 assert.equal(catalog.examLessons.find(l=>l.id===id).revision,2);
 assert.equal(lines.length,96);
 for(const key of bookletKeys())if(key.startsWith(id+'/'))assert.ok(map.has(key.slice(id.length+1)),key);
 const pages=new Map([[0,6],[26,12],[27,12],[29,12],[31,12],[36,21],[39,3],[41,21],[43,21],[55,16],[62,16],[68,6],[81,12],[83,12],[90,11],[91,11]]);
 for(const [i,page] of pages)assert.ok(formulaHelp(lines[i],id).includes('פברואר 2026, עמ׳ '+page),i);
 for(const [,key,,,range,ref] of rows){
  const step=bookletStep(id,key);
  if(typeof ref==='string'){
   assert.equal(step?.page,Number(ref),key);
   assert.equal(pages.get(lines.indexOf(step.tex)),Number(ref),key);
  }else assert.ok(!step,key);
  const i=Number(range?.split(':')[0]);
  if(originalLines.has(i))assert.equal(step?.tex,lines[i],key);
 }
 for(const [key,i] of [['book',0],['rt',27],['z',29],['x',31],['dropResult',36],['ua',39],['primary',43],['tap5',43],
   ['cap',55],['rated',62],['sNew',68],['network',81],['magnitude',90],['factor',91],['ik',91]])
  assert.equal(bookletStep(id,key)?.tex,lines[i],key);
 for(const [key,page] of Object.entries({backup:301,partial:301,neutralOpen:306,neutralGen:307,genBond:119,bars:121,figure:317,pe:317}))
  assert.ok(map.get(key)[5].detail.includes(String(page)),key);
});

test('Q5 draws valid frames and distinguishes target loading from the 250 kvar example',async()=>{
 const {rows,draw}=await import('../assets/podcast/s25b/tap.mjs');
 const {capStages}=await import('../assets/podcast/s25b/tap-cap.mjs');
 assert.deepEqual(new Set(rows.filter(r=>r[6].startsWith('k.')).map(r=>r[6].slice(2))),new Set(capStages));
 for(const [,key] of rows){
  for(const t of [0,.5,2,60]){
   const svg=draw(key,t,['scan.webp']);
   assert.doesNotMatch(svg,/undefined|NaN|Infinity/,key);
   for(const [,width,height] of svg.matchAll(/<rect [^>]*?width="([^"]+)" height="([^"]+)"/g)){
    assert.ok(+width>=0&&+height>=0,key+' '+width+' × '+height);
   }
  }
 }
 const target=797.8/.92/1600;
 const rated=Math.hypot(797.8,545.762911-250*(400/440)**2)/1600;
 for(const [key,loading] of [['betaAnswer',target],['recapBeta',rated]]){
   assert.ok(draw(key,60,[]).includes((loading*100).toFixed(2)+'%'),key);
 }
});

test('Summer B Q7 · the coil and CT use the shared bank and the printed formula for each cue',async()=>{
 const {rows,originalLines}=await import('../assets/podcast/s25b/coil.mjs');
 const {bookletKeys,bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {formulaHelp}=await import('../assets/formula-sources.mjs');
 const id='2025-summer-b-7',map=new Map(rows.map(r=>[r[1],r]));
 const lines=[...bank[6].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
 assert.equal(catalog.examLessons.find(l=>l.id===id).revision,2);
 assert.equal(lines.length,111);
 const originals=new Map([[0,22],[1,22],[3,6],[12,20],[17,23],[18,9],[19,13],[27,23],[28,13],
   [33,22],[40,16],[41,3],[59,3],[61,22],[62,22],[66,23],[69,22],[77,22],[78,22],[83,23],[87,22],[94,6],[95,6],[104,3]]);
 for(const [i,page] of originals)assert.ok(formulaHelp(lines[i],id).includes('פברואר 2026, עמ׳ '+page+' ·'),i);
 for(const key of bookletKeys())if(key.startsWith(id+'/'))assert.ok(map.has(key.slice(id.length+1)),key);
 for(const [,key,,,range,page] of rows){
   const step=bookletStep(id,key);
   if(page){
    assert.equal(step?.page,Number(page),key);
    assert.equal(originals.get(lines.indexOf(step.tex)),Number(page),key);
   }else assert.ok(!step,key);
   const first=Number(range?.split(':')[0]);
   if(originalLines.has(first))assert.equal(step?.tex,lines[first],key);
 }
 for(const [cue,i] of [['bookA',0],['opposed',1],['loads',3],['line',12],['first',12],['lossP',17],
   ['lossQ',27],['lossC',40],['chargeValue',61],['faultCharge',69],['inductance',77],['plusL',78],
   ['minusL',78],['ownKeys',83],['ownValue',87],['ctPlus',87],['other',87],['triangle',94],
   ['tangent',95],['current',95],['resistance',104],['mega',104]])
  assert.equal(bookletStep(id,cue)?.tex,lines[i],cue);
});

test('Summer B Q7 · both compensation settings use one network and different primary CT readings',async()=>{
 const {rows,draw}=await import('../assets/podcast/s25b/coil.mjs');
 const {gridStages}=await import('../assets/podcast/s25b/coil-grid.mjs');
 const {powerStages}=await import('../assets/podcast/s25b/coil-power.mjs');
 const {faultStages}=await import('../assets/podcast/s25b/coil-fault.mjs');
 const {leakStages}=await import('../assets/podcast/s25b/coil-leak.mjs');
 for(const [prefix,stages] of [['g.',gridStages],['p.',powerStages],['f.',faultStages],['e.',leakStages]]){
  const used=rows.filter(r=>r[6].startsWith(prefix)).map(r=>r[6].slice(2));
  assert.deepEqual(new Set(used),new Set(stages),prefix);
 }
 const phase=22000/Math.sqrt(3),omega=2*Math.PI*50,perPhase=phase*omega*5.55e-6;
 const local=3*phase*omega*14*.18e-6,healthy=3*perPhase-local;
 const visual=key=>draw(key,60,['scan.webp']).replace(/<[^>]*>/g,' ');
 const readings=[];
 for(const [sign,current,inductance,reading] of [[1,'plus','plusL','ctPlus'],[-1,'minus','minusL','other']]){
  const coilI=3*perPhase+sign*5;
  const L=phase/(omega*coilI);
  const primary=Math.abs(coilI-healthy);
  readings.push(primary);
  assert.ok(visual(current).includes(coilI.toFixed(4)+' A'));
  assert.ok(visual(inductance).includes(L.toFixed(3)+' H'));
  assert.ok(visual(reading).includes(primary.toFixed(2)+' A'));
 }
 assert.equal((readings[0]-readings[1]).toFixed(2),'10.00');
 const leakage=(local/3)/Math.tan(Math.acos(.02)),oneKm=phase/(leakage/14);
 assert.ok(visual('current').includes(leakage.toFixed(7)+' A'));
 assert.ok(visual('oneKm').includes((leakage/14).toFixed(8)+' A'));
 assert.ok(visual('mega').includes((oneKm/1e6).toFixed(3)+' MΩ'));
 assert.ok(visual('checkE').includes((oneKm/14e6).toFixed(5)+' MΩ'));
 for(const [,key] of rows){
  for(const elapsed of [0,.5,2,60]){
   const svg=draw(key,elapsed,['scan.webp']);
   for(const [,width,height] of svg.matchAll(/<rect [^>]*?width="([^"]+)" height="([^"]+)"/g))
    assert.ok(+width>=0 && +height>=0,key+' '+width+' × '+height);
  }
 }
});
