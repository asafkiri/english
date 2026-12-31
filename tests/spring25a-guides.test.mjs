import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep,bookletKeys} from '../assets/podcast/booklet-steps.mjs';
import {locate} from '../assets/podcast/player.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const paper=JSON.parse(read('content/exams/2025/spring-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const app=read('assets/app.js').toString();
// ffprobe format.duration, in seconds, for the nine 90624 M4A files.
// Read the media header in the test so a checkout needs only Node.
const durations=[1284.521,1086.768,837.233,1703.440,1163.854,898.729,1043.737,1107.360,979.975];
const render=tex=>katex.renderToString(tex,{displayMode:true,throwOnError:true,strict:'ignore'});

for(const [i,duration] of durations.entries()){
 const n=i+1,id='2025-spring-a-'+n,href='#/exams/2025/spring-a/'+n+'?lesson=1';
 test('90624 Spring A 2025 · recording and search for question '+n,()=>{
  const matches=catalog.examLessons.filter(l=>l.id===id);
  assert.equal(matches.length,1);
  assert.ok(matches[0].title.includes(paper[i].title));
  assert.ok(app.includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/spring-a/'+n+'/index.html').includes(href));
  const search=variant=>globalThis.studySearch.destinations(
   'שיעור פרטי אביב 2025 מועד א '+variant+'שאלה '+n,
   catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.equal(search('')[0]?.href,href);
  assert.equal(search('90624 ')[0]?.href,href);
  assert.equal(search('רפורמה ')[0]?.href,href.replace('/spring-a/','/spring-a-reform/'));
  const mp4=read('audio/exams/'+id+'.m4a'),mvhd=mp4.indexOf('mvhd');
  assert.ok(mvhd>0&&mvhd<mp4.indexOf('mdat'),'fast-start audio');
  assert.equal(mp4[mvhd+4],0,'expected version 0 movie header');
  const seconds=mp4.readUInt32BE(mvhd+20)/mp4.readUInt32BE(mvhd+16);
  assert.ok(Math.abs(seconds-duration)<.08,id+' duration '+seconds);
 });

 test('90624 Spring A 2025 · sections, cues, formulas and SVG for question '+n,async()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=await import('../assets/podcast/a25/q'+n+'.mjs');
  const {original,solution,number}=paper[i];
  assert.equal(number,n);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  const parts=[...solution.matchAll(/<details class="worked-part"><summary>([אבגדה])׳/g)].map(m=>m[1]);
  assert.equal(parts.join(''),n===4||n===6?'אבגד':'אבגדה');
  assert.deepEqual(sections.map(s=>s[0]),['intro',...'abcde'.slice(0,parts.length),'summary']);
  assert.deepEqual(sections.slice(1,-1).map(s=>s[1]),parts.map(letter=>letter+'׳'));
  assert.equal(notes.length,parts.length);
  assert.ok(notes.every(note=>note.trim()));
  assert.equal(rows[0][0],0);
  assert.equal(rows[0][1],'intro');
  const ids=rows.map(r=>r[1]);
  assert.equal(new Set(ids).size,rows.length);
  assert.ok(sections.every(([key],j)=>ids.includes(key)&&(!j||ids.indexOf(key)>ids.indexOf(sections[j-1][0]))));
  assert.ok(Object.keys(quizzes).length>=4);
  for(const [key,q] of Object.entries(quizzes)){
   assert.ok(ids.includes(key)&&q.length>=4&&q[1]!==q[2]&&q[3]&&[0,1].includes(q[4]??0),key);
  }
  for(const k of bookletKeys())if(k.startsWith(id+'/'))assert.ok(ids.includes(k.slice(id.length+1)),k);
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]
    .replace(/\\textcolor\{#\w+\}/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  let animated=false,booklet=false;
  for(const [j,[at,key,title,caption,formula,ref,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   assert.equal(locate(rows,at),j,key);
   if(j)assert.equal(locate(rows,at-.001),j-1,key);
   const printed=bookletStep(id,key);
   if(typeof ref==='string'){
    assert.match(ref,/^§?\d+$/,key);
    if(!ref.startsWith('§'))assert.ok(printed,key+' missing booklet formula');
   }
   if(printed){
    assert.equal(printed.page,Number(ref),key);
    assert.ok(printed.tex&&printed.detail,key);
    render(printed.tex);
    booklet=true;
   }
   if(formula){
    let math=formula;
    if(/^\d+(:\d+)?$/.test(formula)){
     const [lo,hi=lo]=formula.split(':').map(Number);
     assert.ok(lo<=hi&&hi<lines.length,key+' line '+formula);
     math=workedStep(lines,lo,hi,layoutLine);
    }
    assert.ok(math.trim(),key);
    render(math);
   }
   const [[page,mark]]=marks(key);
   const rect=mark.match(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/);
   assert.ok(rect,key);
   const [x,y,w,h]=rect.slice(1).map(Number);
   assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=sizes[page][0]+1&&y+h<=sizes[page][1]+1,key+' outside question scan');
   const frame=t=>draw(key,t,['scan.webp']);
   const start=frame(0);
   for(const t of [0,.7,60]){
    const svg=frame(t);
    assert.doesNotMatch(svg,/undefined|NaN|Infinity/,key);
    if(view==='scan')assert.match(svg,/<image .*href="scan\.webp"/,key);
    if(svg!==start&&/<(?:path|circle|line|rect|polygon)\b/.test(svg))animated=true;
    assert.equal(svg,frame(t),key);
   }
  }
  assert.ok(animated&&booklet,id);
  assert.equal(locate(rows,duration-.001),rows.length-1);
 });
}

test('90624 A3 · a seek must not reveal the capacitor or generator result early',async()=>{
 const {rows,draw}=await import('../assets/podcast/a25/q3.mjs');
 const at=seconds=>{
  const [,key,title,caption,formula]=rows[locate(rows,seconds)];
  return [title,caption,formula,draw(key,60,['scan.webp']).replace(/<[^>]*>/g,' ')].join(' ');
 };
 assert.doesNotMatch(at(519),/46\.31|32\.08/);
 assert.match(at(522),/46\.3164/);
 assert.doesNotMatch(at(535),/32\.08/);
 assert.match(at(539),/32\.089/);
 assert.doesNotMatch(at(724),/416\.53/);
 assert.match(at(727),/416\.53/);
 assert.match(at(760),/לאחר ביצוע שינויים/);
 assert.doesNotMatch(JSON.stringify(rows),/יסודיים|דיוק בקריינות|תיקון לקריינות/);
});
