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
const questions=JSON.parse(read('content/exams/2024/spring-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[1271.455,1015.641,1300.921,1772.251,872.722,1656.094,1135.038,1148.088,1143.722];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2024-spring-a-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'a','spring',2024,id);
 const module=await import('../assets/podcast/a24/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2024-spring-a-'+n;
 test('Spring A 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2024/spring-a/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2024/spring-a/'+n+'/index.html').includes(href));
  for(const term of ['אביב 2024 מועד א','אביב 2024 מועד א רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Spring A 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
  const {q,track,module,count}=await lesson(n);
  const {rows,sizes,notes,sections,marks,quizzes}=module;
  const usedPages=new Set(rows.map(r=>marks(r[1])[0][0]));
  assert.deepEqual([...usedPages].sort(),q.original.map((p,j)=>j));
  const ids=rows.map(r=>r[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(rows.length>=75&&rows[0][0]===0);
  for(const [j,[t,k]] of rows.entries())assert.ok((rows[j+1]?.[0]??duration)-t<30,k+' gap at '+t);
  assert.deepEqual(sizes,q.original.map(p=>[p.width,p.height]));
  const parts=[...q.solution.matchAll(/<details class="worked-part"><summary>([אבגדהו])׳/g)].map(m=>m[1]+'׳');
  assert.deepEqual(sections.slice(1,-1).map(s=>s[1]),parts);
  assert.deepEqual(sections.map(s=>s[0]),['intro',...'abcdef'.slice(0,parts.length),'summary']);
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
   if(rows[j][6]==='scan')assert.ok(after.includes('href="scan'+p+'.webp"'),key+' wrong scan');
   if(before!==after&&/<(?:path|circle|rect|polygon|line)\b/.test(after))animated++;
  }
  assert.ok(printed>=10&&fromBank&&animated>35,[printed,fromBank,animated].join(', '));
  assert.equal(locate(track.cues,duration-.01),rows.length-1);
 });
}

// Probe the recorded result, including the first frame after a backwards seek.
const spoken=[
 [[283,/0\.320/],[361,/2\.400/],[411,/0\.1728/],[435,/2\.393771/],[481,/2\.719267/],[542,/93\.42007/],[706,/549\.22/],[774,/475\.95875/],[848,/685\.38/]],
 [[287,/43\.74/],[301,/10\.539/],[470,/55\.11/],[485,/95\.45/],[519,/200/],[593,/7\.852/],[634,/5\.44/],[716,/280\.54/],[728,/100\.54/],[804,/270/],[818,/7\.42/],[887,/הפרד מגן/]],
 [[430,/924\.981/],[529,/120\.062/],[582,/1905\.234/],[754,/131\.21/],[782,/272\.34/],[797,/300/],[806,/171\.72/],[892,/2\.58/],[985,/106\.846/],[993,/106\.010/],[1005,/370/],[1081,/0\.84/],[1149,/75/],[1212,/80\.13/]],
 [[717,/0\.491494/],[789,/1\.698842/],[977,/2448\.62/],[1104,/394\.63/],[1401,/68\.331/],[1496,/69\.72/],[1509,/0\.988/]],
 [[242,/230\.940/],[321,/30\.53/],[333,/152\.86/],[342,/92\.87/],[443,/159\.09/],[514,/13\.315505/],[537,/0\.845/],[586,/6\.413138/],[710,/18\.77/],[754,/0\.919/],[776,/0\.908/],[815,/0\.936/],[833,/0\.919/]],
 [[312,/19052\.558/],[390,/7\.98/],[464,/47\.76459/],[496,/0\.298529/],[602,/82\.73070/],[706,/143\.293/],[759,/121\.292/],[812,/22\.001/],[921,/26944\.387/],[1082,/400/],[1192,/787\.295/],[1206,/393\.647/],[1246,/2\.904/],[1319,/48\.3128/],[1422,/14\.58/],[1447,/261\.807/],[1552,/293\.965/],[1567,/64\.812/],[1576,/64\.9/]],
 [[553,/669\.44/],[623,/966\.26|966\.256/],[628,/1000/],[774,/264\.55/],[808,/1081\.08/],[822,/1\.3/],[967,/0\.361/],[976,/1\.4464/],[1033,/740\.948/],[1065,/1153\.37/]],
 [[351,/2\.42/],[423,/3\.074824/],[531,/10\.947228/],[551,/1\.914/],[757,/6218\.99/],[761,/6\.219/],[852,/1\.2/],[890,/10\.55/],[1042,/0\.325/],[1075,/8\.148/]],
 [[322,/9\.18764292/],[373,/1\.14340721/],[426,/22\.95/],[509,/47123\.8898/],[546,/314\.1593/],[843,/0\.257675/],[895,/1\.758/],[962,/0\.25/],[1003,/0\.508/],[1054,/1\.25/]]
];
for(const [i,checks] of spoken.entries()){
 test('Spring A 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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
