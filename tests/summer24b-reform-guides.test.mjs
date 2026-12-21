// The recording order differs from the order in the upload. Check every file,
// including its media clock, against the corresponding reform (97162) scan.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {guide} from '../assets/podcast/s26/lesson.mjs';
import {bookletKeys,bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const questions=JSON.parse(read('content/exams/2024/summer-b-reform.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[968.690,1315.248,1230.797,910.129,964.487,1028.807,962.560,802.760,1476.255];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2024-summer-b-reform-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,n,'b','summer',2024,id);
 const module=await import('../assets/podcast/r24b/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2024-summer-b-reform-'+n;
 test('Reform summer B 97162 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2024/summer-b-reform/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2024/summer-b-reform/'+n+'/index.html').includes(href));
  for(const term of ['קיץ 2024 מועד ב רפורמה','קייץ 2024 מועד ב רפורמה 97162']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Reform summer B 97162 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
  const {q,track,module,count}=await lesson(n);
  const {rows,sizes,notes,sections,marks,quizzes}=module;
  const ids=rows.map(r=>r[1]);
  assert.ok(rows.length>=60 && rows[0][0]===0);
  assert.ok(rows.every(([t],j)=>(rows[j+1]?.[0]??duration)-t<32),'gap > 32 seconds');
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
  assert.ok(printed>=10&&fromBank&&animated>20,[printed,fromBank,animated].join(', '));
  assert.equal(locate(track.cues,duration-.01),rows.length-1);
 });
}

// Probe the recorded result, including the first frame after a backwards seek.
const spoken=[
 [[352.1,/R_A\\le5\\,\\Omega/],[462.9,/230\.94/],[617.8,/41\.85/],[795,/0\.549/],[946.3,/338\.61/]],
 [[536.3,/180\.049/],[550.5,/656\.38/],[792.7,/63\.51/],[1011.6,/73\.26/],[1131.4,/1\.05537/],[1155.3,/0\.67544/]],
 [[629.1,/219\.17/],[816.2,/14\.00/],[904.4,/206\.65/],[1035.7,/0\.89404/],[1202.2,/7\.883/]],
 [[416.65,/2\.65/],[530.45,/40\.87/],[650.86,/12\.49/],[773.91,/5\.20/]],
 [[484.2,/352\.76684/],[560.3,/14465\.992/],[715.6,/193\.79/],[802.5,/1581\.72/]],
 [[405.7,/0\.36927/],[440.4,/461\.59/],[674.1,/242\.984/],[721.3,/350\.7172/]],
 [[301.6,/108\.142/],[495.4,/101\.395/],[731.6,/44\.0698/],[759.2,/7\.2237/],[865.7,/4020\.15/]],
 [[355.5,/197\.30/],[400.3,/78\.73/],[422.5,/136\.36/],[433.6,/236\.19/],[606.6,/259\.81/],[682,/23\.62/]],
 [[473.65,/33\.33/],[846.7,/11\.37/],[933.1,/27\.07/],[1298.6,/4\.17/]],
];
for(const [i,checks] of spoken.entries()){
 test('Reform summer B 97162 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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
