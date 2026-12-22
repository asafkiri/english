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
const questions=JSON.parse(read('content/exams/2023/summer-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const bank=JSON.parse(read('content/exams/catalog.json'));
const app=String(read('assets/app.js'));
const durations=[1533.23, 1095.494, 852.126, 898.055, 1624.719, 1021.005, 1130.984, 864.2];
const tex=value=>katex.renderToString(value,{throwOnError:true,displayMode:true,strict:'ignore'});

async function lesson(n){
 const q=questions[n-1],id='2023-summer-b-'+n;
 const lines=[...q.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1].replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&'),closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?q.original.map((p,i)=>({src:'scan'+i+'.webp'})):lines
 };
 const track=await guide(card,n,'b','summer',2023,id);
 const module=await import('../assets/podcast/sb23/q'+n+'.mjs');
 return {q,id,track,module,audio,count:lines.length};
}

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2023-summer-b-'+n;
 test('Summer B 2023 90624 · Q'+n+' · one searchable lesson and the right audio',()=>{
  const href='#/exams/2023/summer-b/'+n+'?lesson=1';
  const items=catalog.examLessons.filter(x=>x.id===id);
  assert.equal(items.length,1);
  assert.ok(items[0].title.includes(questions[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2023/summer-b/'+n+'/index.html').includes(href));
  for(const term of ['קיץ 2023 מועד ב','קיץ 2023 מועד ב רגיל 90624']){
   const found=studySearch.destinations('שיעור פרטי '+term+' שאלה '+n,catalog.topics,bank,catalog.examLessons,catalog.examResources);
   assert.equal(found[0]?.href,href);
  }
  const file=read('audio/exams/'+id+'.m4a'),header=file.indexOf('mvhd');
  assert.ok(header>0&&header<file.indexOf('mdat'),'fast start');
  assert.equal(file[header+4],0);
  assert.ok(Math.abs(file.readUInt32BE(header+20)/file.readUInt32BE(header+16)-duration)<.05);
 });
 test('Summer B 2023 90624 · Q'+n+' · actual player, bank math, highlights and sections',async()=>{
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
 [[151, "יתירות"], [205, "לוח 4"], [315, "הכוכבית"], [399, "הרכיב הפעיל"], [457, "הספק מדומה שקול"], [499, "56.85"], [620, "מקדם ההעמסה"], [694, "58.74"], [805, "גודל העכבה הכוללת"], [876.3, "55.17"], [909.3, "50"], [943.3, "59.27"], [959.3, "65"], [1040.3, "בפועל"], [1138.3, "ערך הלוחית"], [1272.3, "תכלית ההגנה"], [1398.3, "מגשר"], [1481.3, "אינו מייתר"]],
 [[101, "22 קילוואט"], [113, "מהירות"], [208, "התלכדות"], [285, "32.86"], [297, "משאבות"], [318, "11.36848"], [366, "576"], [382, "הטעינה"], [411, "681.29"], [459, "ניצול"], [479, "בו־זמניות"], [501, "15,487.68"], [524, "15,302.4"], [590, "מקדם הגידול"], [613, "1,055.47"], [653, "1,523.44"], [677, "0.4"], [731, "40 אגורות"], [776, "141,000"], [803, "111,707.52"], [818, "17.33"], [872, "אפס"], [920, "0.434"], [971, "תיקון לקריינות"], [1008, "אופיין"]],
 [[70, "58"], [287, "654.71"], [396, "4.90"], [533, "99"], [550, "74.22"], [569, "103.25"], [577, "83.58"], [684, "31.35"], [728, "126.29"], [748, "3.83"], [821, "3173.71"]],
 [[116, "25"], [122, "16"], [299, "5"], [398, "230.94"], [450, "81.65"], [460, "152.29"], [468, "158.53"], [507, "68.98"], [615, "0.752"], [701, "230.94"], [745, "0.453"], [749, "0.655"], [754, "0.808"]],
 [[150, "161"], [229, "100"], [311, "פוטנציאל"], [598, "86.60254"], [612, "4.330127"], [675, "43.3"], [694, "375"], [913, "15"], [1032, "769.80036"], [1051, "384.90018"], [1140, "22.5"], [1238, "0.00225"], [1246, "2.25"], [1275, "38,490"], [1460, "1.732"], [1594, "38.49"]],
 [[251, "27.2"], [287, "488.2"], [320, "276"], [399, "18.194"], [460, "209.5846"], [477, "531.29"], [560, "766.85"], [586, "800"], [668, "4.3"], [688, "מסלול האדמה"], [712, "0.0535"], [826, "253"], [836, "0.91"], [864, "690.69"], [901, "0.60"], [912, "828.83"], [937, "1040"], [948, "1201.80"], [969, "1280"], [984, "966.97"]],
 [[24, "1350"], [110, "הבהרת"], [308, "3.388"], [350, "3.988"], [392, "30.492"], [458, "86.19649"], [506, "5.926"], [529, "0.0478795"], [554, "15.15"], [619, "708.96"], [689, "1.71"], [780, "1.263"], [854, "0.0344682"], [906, "59.74553"], [970, "0.392649"], [994, "0.464471"], [1021, "1.35265"], [1034, "1.35"]],
 [[112, "20"], [239, "30"], [294, "9000"], [355, "cos"], [375, "חזקה רביעית"], [460, "3L"], [515, "20.19501975"], [521, "0.8691"], [527, "20.20"], [547, "45.9"], [615, "7.5"], [675, "36.864"], [681, "42.52"], [783, "150"], [799, "42.52"]]
];
for(const [i,checks] of spoken.entries()){
 test('Summer B 2023 90624 · Q'+(i+1)+' · answer timing when playing, pausing and seeking',async()=>{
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

test('Summer B 2023 Q7 · switches agree with the official clarification at every network frame',async()=>{
 const {module:{draw,rows}}=await lesson(7);
 let q1=false,q2=false;
 for(const [,key,,,,,view] of rows){
  if(key==='a')q2=true;
  if(key==='b')q2=false;
  if(key==='parallel')q1=true;
  if(key==='d')q2=true;
  if(key==='summary')q1=false;
  if(key==='recapB')q1=true;
  if(view!=='grid')continue;
  const art=draw(key,1,[]);
  assert.ok(art.includes(q1?'M274 350L337 350':'M274 350L337 316'),key+' Q1');
  assert.ok(art.includes(q2?'M626 220L626 163':'M626 220L591 163'),key+' Q2');
 }
});
