import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/summer-b.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=['barn','neutral','ring','generator','tap','short','coil','lighting'];
const durations=[1084.534,1353.398,1636.775,847.807,985.199,1136.292,921.043,952.924];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-summer-b-'+n;
 const track=await import('../assets/podcast/s25b/'+name+'.mjs');
 test('Summer 2025 B · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/summer-b/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי קיץ 2025 מועד ב שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/summer-b/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=n===3?['a','b','c','d']:['a','b','c','d','e'];
  assert.equal(new Set(ids).size,rows.length);
  assert.deepEqual(sections.map(s=>s[0]),['intro',...partIds,'summary']);
  assert.equal(notes.length,partIds.length);
  assert.ok(sections.every(([key],j)=>ids.includes(key)&&(!j||ids.indexOf(key)>ids.indexOf(sections[j-1][0]))));
  for(const key of Object.keys(quizzes))assert.ok(ids.includes(key));
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>'));
  for(const [j,[at,key,title,caption,formula,,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   if(formula){const [lo,hi=lo]=formula.split(':').map(Number);assert.ok(lo<=hi&&hi<lines.length,key);
    const math='\\begin{gathered}'+lines.slice(lo,hi+1).map((l,k)=>track.layoutLine?.(l,lo+k)??l).join('\\\\')+'\\end{gathered}';
    katex.renderToString(math,{throwOnError:true,strict:'ignore'});}
   assert.match(marks(key)[0][1],/<rect/);
   for(const t of [0,.7,60]){
    const frame=()=>draw(key,t,['scan.webp']);
    assert.doesNotMatch(frame(),/undefined|NaN|Infinity/,key);
    assert.equal(frame(),frame(),key);
   }
  }
 });
}
test('the conditions of the common solutions survive the synchronized narration',async()=>{
 const [barn,neutral,ring,generator,tap,short,coil,light]=await Promise.all(modules.map(p=>import('../assets/podcast/s25b/'+p+'.mjs')));
 const row=(t,id)=>t.rows.find(r=>r[1]===id);
 assert.match(row(barn,'alternate')[3],/מודל נוסף/);
 assert.match(row(neutral,'assumption')[3],/נניח/);
 assert.match(row(ring,'equal')[3],/יחיד/);
 assert.match(row(generator,'gen')[3],/אומדן/);
 assert.match(row(tap,'transfer')[3],/מנותק/);
 assert.match(row(short,'stress')[3],/2,500/);
 assert.match(row(coil,'other')[3],/35.17 או 25.17/);
 assert.match(row(light,'curve')[3],/רק אם/);
});
