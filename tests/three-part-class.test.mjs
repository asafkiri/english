import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {frame,locate,timeline} from '../assets/podcast/player.mjs';
import '../assets/search.js';
const read = file => readFileSync(new URL('../'+file,import.meta.url));
const catalog = JSON.parse(read('content/catalog.json'));
const course = catalog.topics.find(t=>t.id==='power-systems');
const used = new Set();
for (const [n,second,third] of [
  [1,'2023-spring-a-8','2023-summer-a-8'],
  [2,'2022-summer-b-5','2024-summer-a-9'],
  [3,'2024-summer-a-1','2023-summer-a-6'],
  [4,'2026-summer-a-5','2026-spring-b-6'],
  [6,'2026-spring-a-2','2026-summer-b-7'],
  [7,'2025-spring-a-5','2026-summer-a-1'],
  [8,'2023-summer-a-1','2023-spring-a-3']
]) {
 const lesson = course.lessons.find(l=>l.n===n);
 test('class '+n+': bank audio, original, solution and entry points agree',()=>{
   const html = read(lesson.file).toString();
   const page = read('power-systems/'+n+'/index.html').toString();
   assert.equal(lesson.audio.length,3);
   assert.deepEqual(lesson.illustrations,['theory0'+n,'s26/lesson','s26/lesson']);
   assert.equal(lesson.audio[0].file,'audio/power-systems/lesson-0'+n+'-theory.m4a');
   assert.equal(lesson.audio[0].question,undefined);
   for (const [i,id] of [second,third].entries()){
     const item = lesson.audio[i+1];
     assert.equal(item.file,'audio/exams/'+id+'.m4a');
     assert.equal(item.question,id);
     assert.ok(!used.has(id)); used.add(id);
     assert.equal(catalog.examLessons.filter(e=>e.id===id).length,1);
     assert.equal(html.split('data-exam-question="'+id+'"').length,2);
     const [year,term,date,num]=id.split('-');
     const paper=JSON.parse(read('content/exams/'+year+'/'+term+'-'+date+'.json'));
     const q=paper.find(q=>Number(q.number)===Number(num));
     assert.ok(q.original && q.solution && q.solution.includes('worked-example'));
   }
   for (const i of [1,2,3]) assert.ok(page.includes('#/power-systems/'+n+'/podcast-'+i));
   assert.equal(globalThis.studySearch.destinations('המחשות שיעור '+n,catalog.topics)[0].href,'#/power-systems/'+n+'/illustrations');
 });
 test('class '+n+': every cue is seekable within the edited recording',async()=>{
   const data=read(lesson.audio[0].file);
   const p=data.indexOf('mvhd');
   assert.ok(p>0 && p<data.indexOf('mdat'));
   const duration=data.readUInt32BE(p+20)/data.readUInt32BE(p+16);
   const track=await timeline(lesson.illustrations[0]);
   assert.equal(track.chapters.length,track.cues.length);
   assert.equal(track.cues[0][0],0);
   assert.equal(typeof (n<=4 ? track.commonScene : track.paint),'function');
   assert.ok(track.cues.length>=90);
   for (const [i,[t,kind,phase,title,description]] of track.cues.entries()){
     assert.deepEqual(track.chapters[i],[t,title]);
     assert.ok(title && description);
     assert.equal(locate(track.cues,t),i);
     if (i) assert.equal(locate(track.cues,t-.001),i-1);
     assert.ok(t<duration && (track.cues[i+1]?.[0]??duration)-t<40);
     const art=frame(track,kind,phase,0);
     assert.match(art,/<(path|rect|circle)\b/);
     assert.doesNotMatch(art,/NaN|undefined|Infinity|<script|foreignObject|<animate|<image/i);
     const ids=[...art.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
     assert.equal(new Set(ids).size,ids.length);
     for(const [,id] of art.matchAll(/(?:url\(#|href="#)([\w-]+)/g)) assert.ok(ids.includes(id),id);
   }
 });
}
