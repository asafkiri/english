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
const questions=JSON.parse(read('content/exams/2022/summer-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[819.247,1038.988,1066.400,1003.404,1120.781,1722.735,1071.230,1207.484];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2022-summer-b-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'b','summer',2022,id);
 const module=await import('../assets/podcast/sb22/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2022-summer-b-'+n;
 test('Summer B 2022 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2022/summer-b/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2022/summer-b/'+n+'/index.html').includes(href));
  for(const term of ['קיץ 2022 מועד ב','קיץ 2022 מועד ב רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Summer B 2022 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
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
  assert.ok(printed>=10&&fromBank&&animated>35,[printed,fromBank,animated].join(', '));
  assert.equal(locate(track.cues,duration-.01),rows.length-1);
 });
}

// Probe the recorded result, including the first frame after a backwards seek.
const spoken=[
 [[354,'99.47'],[366,'57.74'],[437,'0.7958'],[631,'327.67'],[745,'383.26'],[749,'0.844']],
 [[682,'104.36'],[690,'57.74'],[813,'63.04'],[900,'117.92'],[975,'סכום אפס'],[1011,'117.92']],
 [[500,'4.69616'],[540,'54.09'],[601,'194.71'],[654,'55.35'],[739,'47.431'],[756,'527'],[820,'304.3'],[900,'162.5'],[932,'4–5'],[974,'2683']],
 [[245,'400'],[289,'49.505'],[365,'245'],[401,'124.19'],[441,'16'],[556,'17.59'],[573,'17.56'],[588.5,'11.33'],[706,'3.725'],[793,'272.695'],[825,'0.979'],[908,'0.979134'],[936,'25']],
 [[216,'6'],[362,'63'],[489,'249.58'],[606,'2,105'],[766,'17.65'],[994,'16.1']],
 [[405,'0.01015873'],[555,'721.69'],[638,'8.87'],[753,'406.72'],[938,'927.34'],[1053,'390.66'],[1083,'400.40'],[1395,'508.18'],[1530,'152.45']],
 [[312,'57.89'],[546,'86.12'],[588,'70.224'],[706,'173.09'],[755,'174.8'],[840,'203.78'],[869,'68.4'],[907,'0.003'],[937,'8.18']],
 [[416,'25'],[427,'30'],[536,'10'],[631,'230.94'],[700,'0.25556'],[713,'255.56'],[729,'8.5'],[766,'256'],[850,'אפס'],[928,'C16'],[1036,'5'],[1089,'האיפוס']]
];
for(const [i,checks] of spoken.entries()){
 test('Summer B 2022 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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
