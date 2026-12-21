// The recording order differs from the order in the upload. Check every file,
// including its media clock, against the corresponding regular (90624) scan.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletKeys,bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const questions=JSON.parse(read('content/exams/2024/spring-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[1212.778,937.599,1035.331,892.924,977.839,1635.776,1483.198,1564.445,1505.364];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2024-spring-b-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,n,'b','spring',2024,id);
 const module=await import('../assets/podcast/b24/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2024-spring-b-'+n;
 test('Spring B 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2024/spring-b/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2024/spring-b/'+n+'/index.html').includes(href));
  for(const term of ['אביב 2024 מועד ב','אביב 2024 מועד ב רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Spring B 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
  const {q,track,module,count}=await lesson(n);
  const {rows,sizes,notes,sections,marks,quizzes}=module;
  const ids=rows.map(r=>r[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(rows.length>=75&&rows[0][0]===0);
  for(const [j,[t,k]] of rows.entries())assert.ok((rows[j+1]?.[0]??duration)-t<30,k+' gap at '+t);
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
  assert.ok(printed>=10&&fromBank&&animated>35,[printed,fromBank,animated].join(', '));
  assert.equal(locate(track.cues,duration-.01),rows.length-1);
 });
}

// Probe the recorded result, including the first frame after a backwards seek.
const spoken=[
 [[445.6,/58\.59/],[461.8,/29\.00/],[667.4,/27\.52/],[723.8,/13\.76/],[882.9,/156\.72/],[987.5,/154\.08/],[1045.8,/49\.92/]],
 [[298,/543\.205/],[314,/630/],[480,/332\.225/],[505,/300/],[641,/2\.68/],[725,/199\.660/],[824,/6659/],[867,/100/]],
 [[300,/99\.0803/],[341,/130\.5314/],[372,/89-j52/],[428,/77\.7747/],[501,/67\.5297/],[518,/31\.5505/],[544,/120\.5505/],[552,/251\.0819/],[781,/687\.4224/],[922,/4073\.77/],[927,/4\.074/]],
 [[517,/6\.85045/],[594,/307\.03/],[644,/226\.44/],[687,/2\.904384/],[733,/174\.76/],[746,/180\.29/],[813,/183\.34/],[837,/177\.71/]],
 [[405,/0\.86423/],[433,/25\.58/],[525,/135\.93/],[662,/38\.24/],[671,/76\.61/],[684,/103\.39/],[815,/242\.66/],[820,/260\.06/],[827,/194\.60/],[910,/400/]],
 [[435,/400\.9377/],[446,/200\.4688/],[527,/4156\.92/],[593,/0\.57024/],[794,/19\.510894/],[966,/200\.4688/],[1003,/3911\.33/],[1068,/178\.16/],[1177,/6\.923/],[1289,/200\.47/]],
 [[268.4,/494\.6/],[412,/61\.313/],[480.5,/498\.385/],[521.9,/719\.35/],[552,/800/],[702.8,/852/],[859.5,/322\.46474/],[938,/99\.01475/],[1175.2,/1\.45/],[1185,/176/],[1217,/25\.268/],[1271.8,/115\.53/],[1319.8,/27\.18/],[1376.5,/3\.64/]],
 [[710,/2\.724/],[947,/6\.273/],[1133,/10\.65/],[1292,/5\.76009/],[1385.8,/7\.054/],[1398,/2\.3474/],[1491,/בלוח הראשי/]],
 [[588,/0\.89957/],[619,/5\.40/],[786,/86\.60/],[852,/25\.47/],[1049,/TT/],[1200,/TN-C-S/],[1352,/TT/]]
];
for(const [i,checks] of spoken.entries()){
 test('Spring B 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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
    const step=track.cues[locate(track.cues,at)][0];
    visible(Math.min(durations[i]-.01,at+10));
    assert.match(visible(step),answer,'back to the start of the step at '+step);
   }
  }
 });
}
