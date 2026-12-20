// The recording order differs from the order in the upload. Check every file,
// including its media clock, against the corresponding regular (90624) scan.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletKeys,bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';
import {locate} from '../assets/podcast/player.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const questions=JSON.parse(read('content/exams/2024/summer-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[677.373,1032.731,865.245,820.338,1324.699,1069.488,1468.244,1249.117,1109.844];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2024-summer-b-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,n,'b','summer',2024,id);
 const module=await import('../assets/podcast/s24b/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2024-summer-b-'+n;
 test('Summer B 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2024/summer-b/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2024/summer-b/'+n+'/index.html').includes(href));
  for(const term of ['קיץ 2024 מועד ב','קייץ 2024 מועד ב 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Summer B 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
  const {q,track,module,count}=await lesson(n);
  const {rows,sizes,notes,sections,marks,quizzes}=module;
  const ids=rows.map(r=>r[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert.deepEqual(sizes,q.original.map(p=>[p.width,p.height]));
  const parts=[...q.solution.matchAll(/<details class="worked-part"><summary>([אבגדה])׳/g)].map(m=>m[1]+'׳');
  assert.deepEqual(sections.slice(1,-1).map(s=>s[1]),parts);
  assert.deepEqual(sections.map(s=>s[0]),['intro',...'abcde'.slice(0,parts.length),'summary']);
  assert.equal(notes.length,parts.length);
  assert.ok(notes.every(x=>x.trim()));
  assert.ok(track.sections.every(([s],i)=>i===0?s===0:s>track.sections[i-1][0]));
  assert.ok(Object.keys(quizzes).length>=4);
  for(const [key,quiz] of Object.entries(quizzes))
   assert.ok(ids.includes(key)&&quiz[0]&&quiz[1]!==quiz[2]&&quiz[3]&&[0,1].includes(quiz[4]??0),key);
  for(const key of bookletKeys())if(key.startsWith(id+'/'))assert.ok(ids.includes(key.slice(id.length+1)),key);
  let animated=0,fromBank=0,printed=0;
  for(const [j,[at,kind,key,title,caption,f,ref]] of track.cues.entries()){
   assert.equal(key,ids[j]);
   assert.ok(title&&caption&&at<duration&&(j?at>rows[j-1][0]:at===0),key);
   assert.equal(locate(track.cues,at),j,key);
   if(j)assert.equal(locate(track.cues,at-.001),j-1,key);
   const original=bookletStep(id,key);
   if(ref?.page)assert.equal(original?.page,ref.page,key+' formula source');
   if(original){
    assert.ok(original.detail&&original.tex&&original.page>0&&original.page<=24,key);
    tex(original.tex);printed++;
   }
   if(f){
    if(/^\d+(:\d+)?$/.test(f)){
     const [first,last=first]=f.split(':').map(Number);
     assert.ok(first<=last&&last<count,key+' bank range '+f);
     fromBank++;
    }
    const math=track.lessonFormula(f);
    assert.ok(math?.trim(),key);
    tex(math);
   }
   const [[p,mark]]=marks(key);
   const [x,y,w,h]=mark.match(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/).slice(1).map(Number);
   assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=sizes[p][0]+1&&y+h<=sizes[p][1]+1,key+' outside scan');
   const draw=s=>track.commonScene(kind,key,s);
   const before=draw(0),after=draw(60);
   assert.doesNotMatch(before+draw(.55)+after,/NaN|Infinity|undefined/,key);
   assert.equal(draw(0),before,key+' rewind');
   if(rows[j][6]==='scan')assert.match(after,/<image .*href="scan\.webp"/);
   if(before!==after&&/<(?:path|circle|rect|polygon|line)\b/.test(after))animated++;
  }
  assert.ok(printed&&fromBank&&animated>3,[printed,fromBank,animated].join(', '));
  assert.equal(locate(track.cues,duration-.01),rows.length-1);
 });
}

// Boundaries heard on the supplied tracks. Rewind from the end: neither the
// completed artwork nor a source line should give away a later answer.
const spoken=[
 [[103,/151\.05/],[211.89,/169\.26/],[253.78,/1087\.57/],[360,/72\.38/],[383.72,/45\.72/]],
 [[474,/656\.13/],[507.4,/937\.34/],[581.2,/127\.02/],[931.1,/0\.7268/]],
 [[310.8,/236\.17/],[455.6,/15\.919/],[547.5,/235\.04/],[672,/0\.07112/]],
 [[275.05,/4\.483/],[378.05,/41\.31/],[454.4,/75\.26/],[530.5,/35\.36/],[581.7,/91\.66/],[607.9,/60\.44/]],
 [[395.45,/2,?500/],[512.27,/34,?340/],[790.46,/281\.22/],[933.82,/2,?379\.33/],[1065.82,/187\.67/],[1148.17,/4,?579\.13/],[1213.17,/228\.7/]],
 [[316.8,/44\.87/],[470.8,/1198\.78/],[475.8,/835\.28/],[669.5,/245\.8/],[795.4,/291\.7/],[814.8,/45\.87/],[874.6,/55\.51/]],
 [[350.2,/110\.4/],[409.9,/0\.054054/],[532,/0\.108028/],[680.1,/494\.08/],[721.8,/266\.67/],[746.95,/561\.45/],[1056.3,/283\.03/],[1074.8,/445\.55/],[1283.95,/381\.53/],[1300.55,/875\.61/]],
 [[514.6,/14\.614/],[555.7,/243\.58/],[776,/151\.515/],[781,/151\.52/],[1015.3,/262\.43/],[1069,/301\.80/],[1125,/0\.201/],[1165.6,/32\.88/],[1169.8,/548\.05/],[1178.9,/227\.27/],[1185.6,/89\.31/]],
 [[427.1,/32\.35/],[436.8,/129\.38/],[689.84,/71\.565/],[751.18,/55\.47/],[815.24,/30\s*(?:W|ואט|\\[^0-9]*W)/],[954.15,/7\.5\s*(?:Ah|אמפר|\\[^0-9]*Ah)/],[979.25,/15\s*(?:Ah|אמפר|\\[^0-9]*Ah)/]],
];
for(const [i,checks] of spoken.entries()){
 test('Summer B 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
  const {id,track,audio}=await lesson(i+1);
  for(const paused of [false,true]){
   audio.paused=paused;
   function visible(second){
    const [start,kind,key,title,caption,f,ref]=track.cues[locate(track.cues,second)];
    const svg=track.commonScene(kind,key,second-start);
    return [title,caption,track.lessonFormula(f),bookletStep(id,key)?.detail,ref?.detail,svg.replace(/<[^>]*>/g,' ')].join(' ').replaceAll('{,}',',');
   }
   for(const [at,answer] of checks){
    assert.match(visible(at),answer,'expected '+answer+' at '+at);
    assert.doesNotMatch(visible(at-.02),answer,'seek to just before '+at);
   }
   for(const [second] of [...track.cues].reverse()){
    const text=visible(second);
    for(const [at,answer] of checks)if(second<at)assert.doesNotMatch(text,answer,answer+' too early at '+second);
   }
  }
 });
}

// A learner opening the derivation from the player or the worked solution
// should see the printed coefficients and units before the reduced expression.
test('Summer B 90624 · complete voltage drop, capacitive current and lighting derivations',()=>{
 const r=String.raw;
 for(const [n,index,parts] of [
  [7,8,[r`\Delta U=\Delta U_a+\Delta U_r`,r`\frac{\rho}{A\cdot U_n}`,r`\frac{X_0}{1000\cdot U_n}`,r`U_A=110.4`]],
  [8,0,[r`3\cdot U_{ph}^{2}\cdot\omega\cdot C`,r`3\cdot2\pi\cdot f\cdot U_{ph}^{2}`]],
  [8,5,[r`\frac{U_{ph}}{X_C}`,r`\sqrt3\cdot I_C`,r`14.614779\cdot10^{-6}\cdot33000`]],
  [9,0,[r`\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`,r`\frac{80\cdot3\cdot20\cdot100}{1\cdot53}`,r`\phi_T=n\cdot\phi_0`]]
 ]){
  const line=[...questions[n-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)][index][1];
  const proof=formulaHelp(line,'2024-summer-b-'+n);
  let prev=-1;
  for(const term of parts){
   const at=proof.indexOf(term,prev+1);
   assert.ok(at>prev,'Q'+n+' expected step '+term);
   prev=at;
  }
 }
});

// Keep the paper's exceptions visible at the time a learner has to choose.
test('Summer B 90624 · spoken units, conflicting transformer data and separate battery ratings',async()=>{
 const cueAt=async n=>{
  const {track}=await lesson(n);
  return second=>{
   const [, , ,title,caption,f]=track.cues[locate(track.cues,second)];
   return [title,caption,track.lessonFormula(f)].join(' ');
  };
 };
 const q7=await cueAt(7);
 assert.match(q7(383),/37/);
 assert.match(q7(383),/34/);
 assert.match(q7(728),/266\.67.*מגה/);
 assert.match(q7(728),/קילו/);
 const q8=await cueAt(8);
 assert.match(q8(149),/אין נקודת כוכב/);
 assert.match(q8(208),/33/);
 assert.match(q8(218),/22/);
 assert.match(q8(218),/חלופה/);
 const q9=await cueAt(9);
 assert.match(q9(878),/הפסדי המרה/);
 assert.match(q9(955),/7\.5.*נפרדות/);
 assert.match(q9(980),/משותפת.*15/);
});
