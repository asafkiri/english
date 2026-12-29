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
const questions=JSON.parse(read('content/exams/2023/summer-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[1099.814,1049.798,1219.561,1028.412,953.690,1007.932,1641.163,1537.533];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2023-summer-a-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'a','summer',2023,id);
 const module=await import('../assets/podcast/sa23/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2023-summer-a-'+n;
 test('Summer A 2023 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2023/summer-a/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2023/summer-a/'+n+'/index.html').includes(href));
  for(const term of ['קיץ 2023 מועד א','קיץ 2023 מועד א רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Summer A 2023 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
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
  // Q1 discusses thermal withstand (ד) immediately after the fault (א).
  const order=n===1?[0,3,1,2,4,5]:parts.map((_,k)=>k);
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
 [[238,'27.585'],[259,'36'],[416,'27.585'],[457,'564.10'],[463,'349.37'],[599,'144.63'],[624,'208.27'],[737,'48.01'],[795,'95.25'],[935,'4.7%']],
 [[207,'180'],[281,'0.15'],[336,'1446'],[375,'160'],[498,'14,400'],[504,'1920'],[518,'3.84'],[561,'7.68'],[628,'30,720'],[654,'11,200'],[674,'41.92'],[823,'24.43015'],[841,'7817.648'],[890,'10.564'],[901,'0.983']],
 [[220,'6.90'],[380,'34.9152'],[408,'20.6051'],[431,'49.46'],[552,'100.48'],[646,'7.026'],[751,'2.51'],[818,'2.37%'],[899,'321.12'],[949,'227.27'],[1006,'0.1104064'],[1053,'2.056'],[1108,'0.519'],[1145,'2.91']],
 [[303,'230.940108'],[381,'26.6667'],[397,'44.4444'],[543,'71.73'],[571,'6.81'],[581,'6.73'],[590,'7.75'],[747,'4907'],[853,'125.83'],[907,'1']],
 [[278,'7.32'],[311,'19,052.56'],[359,'43.81'],[494,'60'],[515,'131.44'],[543,'121.29'],[562,'10.15'],[608,'13.32'],[672,'0.25356'],[744,'0.5144'],[760,'239.18'],[814,'33']],
 [[218,'12'],[224,'50'],[284,'27.2'],[310,'276.2'],[318,'126.37'],[336,'303.74'],[427,'438.41'],[441,'500'],[509,'650'],[554,'0.95'],[573,'488.3'],[605,'0.70'],[616,'0.665'],[638,'446.88'],[651,'512.72'],[674,'0.79'],[679,'504.336'],[814,'50'],[917,'0.2']],
 [[166.8,'7.8'],[326,'2.25866667'],[438,'1.1'],[495,'5.26'],[601,'0.42314'],[660,'1.977'],[712,'14.69'],[845,'48.56'],[936,'68.19'],[955,'7.12'],[1052,'6.8'],[1165,'1,500'],[1209,'1,395'],[1270,'551.34'],[1297,'551,339.28'],[1382,'0.004992'],[1402,'0.004352'],[1496,'6.88'],[1520,'6.00'],[1566,'0.88'],[1587,'0.88']],
 [[489,'58.27'],[600,'25.88'],[700,'13.54'],[780,'22.61'],[830,'39.02'],[839,'0.6962'],[846,'23.31'],[851,'23.33'],[1017,'26.21'],[1033,'22.71'],[1199,'230.4'],[1476,'0.70']]
];
for(const [i,checks] of spoken.entries()){
 test('Summer A 2023 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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

test('Summer A 2023 · fault current follows only the energized route',async()=>{
 const {module:{draw,rows}}=await lesson(7);
 for(const [,key,,,,,view] of rows){
  if(!['network','faultA','faultB'].includes(view))continue;
  const svg=draw(key,1,[]);
  assert.ok(svg.includes('M608 248L574 187'),key+' open Q1');
  const running=d=>svg.includes('d="'+d+'" fill="none" stroke="white"');
  assert.equal(running('M284 212V92H375'),view==='network',key+' T1');
  assert.equal(running('M284 212V323H375'),view!=='faultA',key+' T2');
 }
});

test('Summer A 2023 · medical PE remains connected before and after alarm',async()=>{
 const {module:{draw}}=await lesson(6);
 for(const key of ['intro','fault','alert','connection','outlet','case','must']){
  const svg=draw(key,2,[]);
  assert.ok(svg.includes('M585 275V316H91V351'),key);
  assert.ok(svg.includes('משגוח'),key);
  assert.equal(svg.includes('תקלה ראשונה'),key==='fault'||key==='alert',key);
 }
});

test('Summer A 2023 · Q7(e) follows the revised recording and the P,Q bank solution',async()=>{
 const {module:{rows},track,id}=await lesson(7);
 const start=rows.findIndex(r=>r[1]==='e'),end=rows.findIndex(r=>r[1]==='summary');
 const part=rows.slice(start,end);
 assert.equal(catalog.examLessons.find(q=>q.id===id).revision,2);
 assert.deepEqual([part[0][0],rows[end][0]],[959.38,1575.73]);
 const keyAt=t=>track.cues[locate(track.cues,t)][2];
 for(const [t,key] of [[959.1,'alternative'],[959.4,'e'],[1095,'drop'],[1104,'ampsForm'],
  [1255,'nested'],[1262,'closeQ'],[1417,'clarifyX'],[1496,'firstDrop'],[1520,'secondDrop'],
  [1575.5,'answerE'],[1576,'summary'],[1591,'sharedLine']])assert.equal(keyAt(t),key);
 for(const [k,page] of [['drop',21],['polarS',6],['qValue',6],['pureX',12],['x1',12],['x2',12],['firstDrop',21],['secondDrop',21]]){
  assert.equal(bookletStep(id,k).page,page);
 }
 const formulaFor=k=>track.lessonFormula(part.find(r=>r[1]===k)[4]);
 assert.match(formulaFor('firstDrop'),/0\.004992/);
 assert.match(formulaFor('secondDrop'),/0\.004352/);
 assert.match(formulaFor('answerE'),/0\.882143/);
 assert.doesNotMatch(JSON.stringify(part),/1\.39\b|poleResult|2,165/);
});
