import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletKeys,bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const questions=JSON.parse(read('content/exams/2022/summer-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[897.126,872.095,877.482,699.687,1065.935,983.179,836.7,850.64];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2022-summer-a-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'a','summer',2022,id);
 const module=await import('../assets/podcast/sa22/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2022-summer-a-'+n;
 test('Summer A 2022 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2022/summer-a/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2022/summer-a/'+n+'/index.html').includes(href));
  for(const term of ['קיץ 2022 מועד א','קיץ 2022 מועד א רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Summer A 2022 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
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
  const order=parts.map((_,k)=>k);
  assert.deepEqual(sections.slice(1,-1).map(s=>s[1]),order.map(k=>parts[k]));
  assert.deepEqual(sections.map(s=>s[0]),['intro',...order.map(k=>'abcdef'[k]),'summary']);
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
  assert.ok((n===4 ? printed>=6&&count===0 : printed>=10&&fromBank>0)&&animated>35,[printed,fromBank,animated].join(', '));
  assert.equal(locate(track.cues,duration-.01),rows.length-1);
 });
}

// Probe the recorded result, including the first frame after a backwards seek.
const spoken=[
 [[313, '21'], [385, '250'], [393, '5250'], [468, '7.47'], [610, '65.18'], [637, '550'], [645, '310'], [749, '85.9'], [799, '376']],
 [[330, '0.20588'], [374, '8.90'], [541, '123.53'], [563, '127.94'], [603, '114.63'], [644, '136.84'], [713, '384.26'], [719, '384.25'], [766, '404']],
 [[266, '1.44'], [325, '3.84'], [407, '3.664'], [484, '0.52893'], [537, '5.85290'], [546, '18.73'], [594, '23.89'], [664, '1.20'], [734, '1.22166'], [738, '32.358'], [750, '130.12'], [771, '21.75'], [825, '127.17'], [836, '436.36']],
 [[195, 'צומת'], [225, 'כפול'], [344, 'בידוד'], [415, '6'], [455, 'צדדי'], [485, 'מקשר'], [585, 'אידאלי'], [627, 'ממסר'], [653.5, 'אפשרי']],
 [[337, '13,856.4'], [391, '1,263.134'], [418, '10.97'], [481, '19.00'], [554, '32.91'], [570, '164.55'], [616, '174.55'], [636, '79.38'], [645, '0.253'], [661, '0.268'], [944, 'עשרה אמפר'], [1029, '22.91']],
 [[0, 'קבלים']],
 [[95, '6%'], [232, '1154.70'], [285, '383'], [310, '0.75'], [343, '1120.66'], [357, '1364.44'], [398, '1250'], [410, '1625'], [442, '12'], [467, '0.936'], [475, '12.994'], [498, '19.55'], [512, '25'], [572, '14.80'], [592, '0.3'], [619, '2960'], [630, '52.5'], [672, '2000'], [676, '1978.43'], [728, '750'], [782, '150']],
 [[133, 'מופע'], [227, 'TT'], [349, '230.94'], [370, 'Z_E'], [408, '180.94'], [426, '36.188'], [463, '1.38167266'], [517, '38.49'], [535, '65.98'], [555, '137'], [615, '141'], [669, '151'], [740, '135'], [771, '20'], [788, 'מאופס'], [799, '5'], [838, 'PEN']]
];
for(const [i,checks] of spoken.entries()){
 test('Summer A 2022 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
  const {id,track,audio}=await lesson(i+1);
  for(const paused of [false,true]){
   audio.paused=paused;
   function visible(second){
    const [start,kind,key,title,caption,f,ref]=track.cues[locate(track.cues,second)];
    const svg=track.commonScene(kind,key,second-start);
    return [title,caption,track.lessonFormula(f),bookletStep(id,key)?.detail,ref?.detail,svg.replace(/<[^>]*>/g,' ')].join(' ').replaceAll('{,}',',');
   }
   for(const [at,answer] of checks){
    assert.ok(visible(at).includes(answer),'expected '+answer+' at '+at);
    const step=track.cues[locate(track.cues,at)][0];
    visible(Math.min(durations[i]-.01,at+10));
    assert.ok(visible(step).includes(answer),'back to the start of the step at '+step);
   }
  }
 });
}
