import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep,bookletKeys} from '../assets/podcast/booklet-steps.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/spring-b-reform.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=Array.from({length:9},(_,i)=>"q"+(i+1));
const durations=[728.396,827.293,1092.958,906.684,878.532,758.178,863.002,877.598,1170.504];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-spring-b-reform-'+n;
 const track=await import('../assets/podcast/r25b/'+name+'.mjs');
 test('Spring 2025 B reform · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/spring-b-reform/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי אביב 2025 מועד ב רפורמה שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/spring-b-reform/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=n===2?['a','b','c','d']:['a','b','c','d','e'];
  assert.equal(new Set(ids).size,rows.length);
  assert.deepEqual(sections.map(s=>s[0]),['intro',...partIds,'summary']);
  assert.equal(notes.length,partIds.length);
  assert.ok(sections.every(([key],j)=>ids.includes(key)&&(!j||ids.indexOf(key)>ids.indexOf(sections[j-1][0]))));
  assert.ok(Object.keys(quizzes).length>=4);
  for(const [key,q] of Object.entries(quizzes)){
   assert.ok(ids.includes(key)&&q.length>=4&&q[1]!==q[2]&&[0,1].includes(q[4]??0));
  }
  for(const k of bookletKeys())if(k.startsWith(id+'/'))assert.ok(ids.includes(k.slice(id.length+1)),k);
  const lines=[...solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/\\textcolor\{#\w+\}/g,'').replaceAll('&lt;','<').replaceAll('&gt;','>'));
  for(const [j,[at,key,title,caption,formula,ref,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   if(typeof ref==='string')assert.match(ref,/^§?\d+$/,key);
   const printed=bookletStep(id,key);
   if(printed){
    assert.equal(printed.page,Number(ref),key);
    katex.renderToString(printed.tex,{displayMode:true,throwOnError:true,strict:'ignore'});
   }
   if(formula){
    let math=formula;
    if(/^\d+(:\d+)?$/.test(formula)){
     const [lo,hi=lo]=formula.split(':').map(Number);
     assert.ok(lo<=hi&&hi<lines.length,key);
     math=workedStep(lines,lo,hi,track.layoutLine);
    }
    katex.renderToString(math,{displayMode:true,throwOnError:true,strict:'ignore'});
   }
   assert.match(marks(key)[0][1],/<rect/);
   for(const t of [0,.7,60]){
    const frame=()=>draw(key,t,['scan.webp']);
    assert.doesNotMatch(frame(),/undefined|NaN|Infinity/,key);
    assert.equal(frame(),frame(),key);
   }
  }
 });
}

test('Spring 2025 B reform · Q9 checks both grid references and the total load before sharing',async()=>{
 const track=await import('../assets/podcast/r25b/q9.mjs');
 const cue=id=>track.rows.find(row=>row[1]===id);
 const expected=(id,num,digits=2)=>assert.ok(
  [...cue(id).slice(2,5),track.draw(id,60,['scan.webp'])].join(' ').includes(num.toFixed(digits)),
  id+' should show '+num.toFixed(digits)
 );
 const rt=14000*400**2/(1600000**2)*1000,zt=6*400**2/(100*1600000)*1000;
 const xt=Math.sqrt(zt**2-rt**2);
 for(const [ratio,id] of [[400/22000,'highResult'],[1,'lowResult']]){
  const z=Math.hypot(rt+.05*ratio**2,xt+.6*ratio**2);
  expected(id,1.1*400/(Math.sqrt(3)*z));
  if(ratio===1)expected('correctResult',z,5);
 }
 const at=t=>track.rows.filter(([s])=>s<=t).at(-1)[1];
 for(const [t,key] of [[258.9,'rtResult'],[332,'root'],[335,'rootResult'],[421,'highResult'],[448.5,'correctResult'],[456,'lowResult'],[674,'count'],[729,'current'],[734,'switching'],[740,'fuse'],[758,'conductor'],[782,'six'],[786,'ten'],[893,'beta'],[902,'pf'],[1017,'limit'],[1036,'split']])assert.equal(at(t),key);
 for(const [key,answer] of [['highI','42.34'],['lowI','38.48'],['correct','6.60099'],['root','5.93586'],['example','923.6'],['sumP','592.47'],['rated','382.47']]){
  assert.ok(![...cue(key).slice(2,5),track.draw(key,60,[])].join(' ').includes(answer),key);
 }
 assert.doesNotMatch(JSON.stringify(track.rows),/תיקון לקריינות|דיוק בקריינות/);
 assert.match(cue('switching')[5].detail,/44.*193/);
 assert.match(cue('fuse')[5].detail,/46\(א\).*193/);
 assert.match(cue('breaking')[5].detail,/9\(ב\).*375/);
 const loads=[[360,.85],[220,.90],[120,.83],[400,.8]];
 const p=loads.reduce((sum,[s,pf])=>sum+s*pf,0);
 const q=loads.reduce((sum,[s,pf])=>sum+s*Math.sin(Math.acos(pf)),0);
 const need=q-p*Math.tan(Math.acos(.92)),units=Math.ceil(need/40);
 expected('sumP',p,1);
 expected('sumQ',q);
 expected('count',need/40,5);
 assert.equal(units,5);
 const ic=40e3/(Math.sqrt(3)*400);
 expected('current',ic);
 expected('switching',1.43*ic);
 expected('fuse',1.43*ic);
 assert.ok(46<ic&&ic<63);
 assert.match(cue('conductor')[5].detail,/46\(ב\)/);
 assert.match(cue('ten')[5].detail,/90\.3.*392/);
 const after=Math.hypot(p,q-units*40);
 expected('snew',after);
 expected('pf',p/after,5);
 expected('beta',100*after/1600);
 assert.match(track.draw('newQ',60,[]),/392\.47/);
 const threshold=800*Math.sqrt(1*2*800/7000);
 expected('limit',threshold);
 expected('split',threshold/2);
 const loss=(s,n)=>n*(.8+7*(s/(800*n))**2);
 assert.ok(Math.abs(loss(threshold,1)-loss(threshold,2))<1e-10);
 assert.ok(loss(200,1)<loss(200,2)&&loss(600,1)>loss(600,2));
 for(const [_,id,,,,ref] of track.rows){
  if(typeof ref==='string')assert.equal(bookletStep('2025-spring-b-reform-9',id)?.page,+ref,id);
 }
});
