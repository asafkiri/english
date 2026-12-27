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
const questions=JSON.parse(read('content/exams/2023/spring-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[841.591, 976.098, 946.185, 811.628, 1844.199, 816.205, 757.073, 1017.29];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2023-spring-a-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'a','spring',2023,id);
 const module=await import('../assets/podcast/a23/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2023-spring-a-'+n;
 test('Spring A 2023 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2023/spring-a/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2023/spring-a/'+n+'/index.html').includes(href));
  for(const term of ['אביב 2023 מועד א','אביב 2023 מועד א רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Spring A 2023 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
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
 [[430,'181'],[464,'0.809'],[535,'307.69'],[643,'108'],[720,'444.12'],[736,'390.38'],[747,'400']],
 [[383,'218.36'],[396,'250'],[517,'1205.54'],[537,'0.924'],[638,'6.32'],[700,'127.02'],[763,'0.84'],[792,'141.12'],[811,'162.96'],[833,'208'],[838,'236.29'],[853,'120']],
 [[252.3,'100'],[344.3,'0.18'],[402.3,'52.923775'],[457.3,'76.04'],[603.3,'208'],[620.3,'2.414'],[734.3,'215.1'],[822.3,'48.48']],
 [[354,'230.94'],[411,'24.48'],[494,'0.943'],[553,'6.683277'],[624,'246.4'],[660,'241.37'],[787,'246.4']],
 [[475,'39.89'],[679,'91.3'],[767,'344'],[1136,'1000'],[1155,'58'],[1286,'1.927551'],[1410,'70.4'],[1432,'25'],[1647,'680.89839'],[1756,'1.32']],
 [[377,'36.04382'],[464,'108.13'],[542,'62.43'],[636,'62.43'],[732,'0.408'],[737,'408']],
 [[256,'5–10'],[262,'30'],[312,'1.5'],[414,'30'],[480,'115'],[501,'0.02975625'],[513,'29.76'],[624,'430']],
 [[413.5,'250'],[525,'6.94'],[621.2,'58.181'],[647,'4914'],[700,'59.86'],[792,'39.27'],[839,'17.44'],[851.5,'56.71734'],[869,'55.23'],[896,'55.26']]
];
for(const [i,checks] of spoken.entries()){
 test('Spring A 2023 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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

// Independently sampled speech positions in the uncut 16:57.29 recording.
// The class and exam reuse this track. A paused frame uses the final SVG
// state of the current cue and must still withhold the next spoken answer.
test('Spring A 2023 · Q8 · narration, keystrokes and results stay together on rewind',async()=>{
 const {track,audio}=await lesson(8);
 const anchors=[
  [53,'title'],[54,'page'],[87,'preface'],[88,'led'],[128,'one'],[131,'two'],
  [133.5,'three'],[135,'four'],[141,'markA'],[144.5,'markB'],
  [196,'spray'],[207.2,'a'],[214.5,'anchor'],[362.2,'lumens'],
  [409,'zero','275'],[413.5,'read'],[423,'cd','5197.5'],[428,'i0'],
  [498,'root','6.94'],[511,'calculator','5197.5 ÷ 108'],[518,'enterH','6.937'],
  [523,'equalsH','6.937'],[525,'valueH'],[531,'saveH'],
  [567.8,'b'],[572,'triangles','11.18'],[583,'half','11.18'],[590,'diagonal'],
  [600,'sideA','58.18'],[606,'keyA','58.18'],[610,'radicand','÷ X'],
  [618.5,'divideH','58.18'],[621.2,'angleA'],[643,'scaleA','4914'],
  [652,'single','14.965'],[656,'singleResult'],[683,'keyEA','59.86'],
  [688,'cosine','³'],[692,'cube','÷ X²'],[696,'denominator','59.86'],[700,'answerA'],
  [714,'c'],[724,'near'],[730,'far'],[740,'pairs'],[761,'angleN','55.25'],
  [766.3,'valueN'],[769,'curveN','270'],[771.5,'readN'],[790,'luxN','39.27'],
  [792,'storeN'],[812,'angleF','63.87'],[816,'valueF'],[819,'curveF','260'],
  [823,'readF'],[836,'luxF','17.44'],[839,'farResult'],[848,'sub','56.72'],
  [852,'answerB'],[869,'classValue','55.26'],[893,'subClass','55.26'],
  [896,'totalClass'],[922,'summary'],[932,'recap'],[967,'maintenance'],[1015,'end']
 ];
 // Results keep the completed diagram instead of drawing it from scratch.
 for(const key of ['angleA','valueN','valueF','answerA','answerB','totalClass']){
  const [,kind]=track.cues.find(c=>c[2]===key);
  assert.equal(track.commonScene(kind,key,0),track.commonScene(kind,key,60),key);
 }
 for(const paused of [false,true]){
  audio.paused=paused;
  for(const [at,expected,hidden] of paused?[...anchors].reverse():anchors){
   const [start,kind,key,title,caption,f]=track.cues[locate(track.cues,at)];
   assert.equal(key,expected,'speech at '+at);
   const svg=track.commonScene(kind,key,at-start).replace(/<[^>]*>/g,' ');
   const visible=[title,caption,track.lessonFormula(f),svg].join(' ');
   if(hidden)assert.ok(!visible.includes(hidden),hidden+' shown too early at '+at);
  }
 }
});
