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
const questions=JSON.parse(read('content/exams/2023/spring-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[967.041451,1643.438730,1015.849796,946.770431,924.618594,854.331791,1206.323084,1064.124082];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2023-spring-b-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'b','spring',2023,id);
 const module=await import('../assets/podcast/b23/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2023-spring-b-'+n;
 test('Spring B 2023 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2023/spring-b/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2023/spring-b/'+n+'/index.html').includes(href));
  for(const term of ['אביב 2023 מועד ב','אביב 2023 מועד ב רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Spring B 2023 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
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
 [[294,/444\.99/],[336,/308\.30/],[468,/400/],[488,/277\.13/],[636,/0\.725/],[684,/0\.497/],[862,/386\.295/]],
 [[412,/32\.279/],[456,/113\.495/],[471,/230\.329/],[498,/332\.45/],[578,/400/],[740,/56/],[876,/8\.871/],[961,/87\.30/],[1193,/12\.546/],[1337,/95/],[1503,/40\.75/],[1527,/29\.36/],[1534,/40\.75/]],
 [[227,/21\.997/],[346,/3025/],[374,/0\.00526/],[395,/1\.92/],[403,/7\.68/],[452,/0\.29240/],[509,/30\.31/],[585,/13\.79/],[664,/1\.05406/],[695,/20\.56/],[742,/157\.89/],[806,/409\.2/],[879,/399\.22/],[890,/419\.69/]],
 [[329,/230\.94/],[401,/135\.068/],[491,/0\.977/],[548,/95\.263/],[628,/1\.406/],[678,/94\.40/],[804,/תיקון לקריינות/],[836,/63\.43/]],
 [[180,/נגד כיוון השעון/],[282,/348\.75/],[462,/314\.64/],[611,/2\.941/],[650,/3\.9977/],[722,/197\.9829/],[738,/6402\.11/],[778,/54\.319/],[419,/660/],[437,/1111\.36/],[606,/0\.0586175/],[690,/197\.891/],[701,/0\.10835/],[768,/620\.952/],[812,/13\.54/],[892,/6402\.11/]],
 [[255,/856\.40646/],[325,/395\.897327/],[361,/16\.46/],[384,/63/],[468,/395\.90/],[526,/131\.246522/],[553,/417\.09/],[592,/125\.66/],[647,/110\.265779/],[651,/110\.27/],[697,/20\.98/],[722,/0\.3361/]],
 [[635,/91\.35/],[805,/0\.58064/],[852,/397\.73/],[1031,/1000/],[1142,/0\.27/]],
 [[288,/24.?450/],[527,/67\.856/],[602,/23\.55/],[756,/91\.42/],[906,/318\.38/],[417,/7\.748127/],[485,/19\.039/],[505,/7\.748127/]]
];
for(const [i,checks] of spoken.entries()){
 test('Spring B 2023 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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
