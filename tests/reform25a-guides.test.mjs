import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep,bookletKeys} from '../assets/podcast/booklet-steps.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/spring-a-reform.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=Array.from({length:9},(_,i)=>"q"+(i+1));
const durations=[897.135,1047.675,849.642,865.788,853.137,1022.848,907.157,1002.071,1043.103];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-spring-a-reform-'+n;
 const track=await import('../assets/podcast/r25a/'+name+'.mjs');
 test('Spring 2025 A reform · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/spring-a-reform/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי אביב 2025 מועד א רפורמה שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/spring-a-reform/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=(n===4||n===6)?['a','b','c','d']:['a','b','c','d','e'];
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
  if(n===4){
   const equation=lines[10].replaceAll('\\sqrt{3}','\\sqrt3');
   assert.match(equation,/^I_\{max\}=\\frac\{P_\{max\}\}.*\\cos\\varphi\}=\\frac\{S_\{max\}\}/);
   for(const key of ['current','activePower','apparentPower','ibKeys','ib','startLaw','ratedSub','startVA']){
    const {page,tex}=bookletStep(id,key);
    assert.equal(page,20,key);
    assert.equal(tex,equation,key);
   }
  }
  if(n===5){
   const source=bookletStep(id,'powerlaw');
   assert.equal(source.page,3);
   assert.match(source.tex,/I_\{phA\}\^\*.*I_\{phB\}\^\*.*I_\{phC\}\^\*/);
   for(const k of ['sumPower','pa','pb','cap','totals','reactiveTotal'])
    assert.deepEqual(bookletStep(id,k),source);
   assert.equal(bookletStep(id,'conjugate').page,6);
   assert.match(bookletStep(id,'conjugate').tex,/S=U\\cdot I\^\*/);
   assert.equal(bookletStep(id,'millman').page,4);
   assert.equal(bookletStep(id,'v3').page,4);
  }
  if(n===6){
   assert.ok(rows.length>=180);
   const source=key=>bookletStep(id,key);
   for(const [key,page] of Object.entries({qLaw:6,conj:6,earth:11,max:11,ik:12,given:12,
      ua:12,percent:12,root:14,current:20,hv:20,lv:20,l1:23,l2:23,beta:24,qc:16,result:16,approx:16}))
    assert.equal(source(key).page,page,key);
   assert.match(source('current').tex,/P_\{max\}.*cos\\varphi.*S_\{max\}/);
   assert.match(source('l1').tex,/3\\times I\^2\\times x_0\\times L/);
   assert.match(source('beta').tex,/Delta P_\{fe\}.*beta\^2/);
   assert.match(source('result').tex,/tan.*קיים.*tan.*רצוי/);
   assert.equal(source('qc').tex,lines[26]);
   assert.equal(source('ik').tex,lines[18]);
  }
  if(n===7){
   assert.equal(catalog.examLessons.find(x=>x.id===id).revision,2);
   assert.equal(lines.length,40);
   assert.ok(rows.length>=180);
   const source=key=>bookletStep(id,key);
   for(const [key,index,page] of [['B',7,22],['normal',6,22],['alt',14,23],['healthy',17,22],
    ['faultLaw',21,22],['definition',32,21]]){
    assert.equal(source(key).page,page,key);
    assert.equal(source(key).tex.replace('\\frac1','\\frac{1}'),lines[index],key);
   }
   assert.match(source('line').tex,/U_\{CA\}.*150/);
   assert.match(source('difference').tex,/U_\{BC\}.*-90/);
   assert.equal(source('line').page,3);
   assert.equal(source('difference').page,3);
   for(const key of ['middle','cross','primary','reading','ask','answer'])
    assert.equal(rows.find(r=>r[1]===key)[6],'vt');
  }
  if(n===8){
   assert.equal(catalog.examLessons.find(x=>x.id===id).revision,2);
   assert.equal(lines.length,56);
   assert.ok(rows.length>=250);
   const source=key=>bookletStep(id,key);
   for(const [key,index,page] of [['intensity',0,19],['ep',5,19],['epB',16,19],['effEq',21,19],
      ['pct',26,6],['terms',28,7],['reactEq',29,7],['areaEq',32,7],['current',43,3],
      ['totalDrop',49,7],['again',50,7]]){
    assert.equal(source(key).page,page,key);
    assert.equal(source(key).tex,lines[index],key);
   }
   assert.match(source('ep').tex,/\(\\cos\\alpha\)\^3\}\{h\^2\}/);
   assert.match(source('current').tex,/P_\{ph\}.*cos\\varphi.*S_\{ph\}.*Z_\{ph\}/);
   assert.match(source('areaEq').tex,/200\\cdot\\rho.*U_n\^2.*\\sum.*P_i\\cdot l_i/);
   assert.match(lines[34],/1\/58/);
   assert.match(lines[45],/I_n\\le10/);
   for(const [key,page] of [['min',180],['capOnly',374],['method',400],['base',387],
      ['tempValue',381],['thermal',381],['road',231],['depth',230]])
    assert.ok(rows.find(r=>r[1]===key)[5].detail.includes('עמ׳ '+page),key);
   const diagonal=t=>draw('equal',t,['scan.webp']);
   assert.match(diagonal(0),/חצאי אלכסונים/);
   assert.notEqual(diagonal(0),diagonal(2));
   for(const key of ['point','equal','average','summary'])
    assert.doesNotMatch(draw(key,60,['scan.webp']),/רדיוס/);
  }
  if(n===9){
   assert.equal(catalog.examLessons.find(x=>x.id===id).revision,2);
   assert.equal(lines.length,50);
   assert.ok(rows.length>=250);
   for(const [key,index,page] of [['book',0,6],['energy',9,20],['ratio',13,20],
     ['derive',14,6],['firstRule',22,20],['lawRatio',26,20],['avgLaw',30,20],
     ['lawCap',32,16],['solarLaw',43,6],['newS',43,6]]){
    const source=bookletStep(id,key);
    assert.equal(source.page,page,key);
    assert.equal(source.tex,lines[index],key);
   }
   assert.match(lines[38],/2322\.935797-1865\.872187.*457\.063610/);
   assert.match(lines[46],/120\^2\+97\.979590\^2/);
   const shift=t=>draw('shift',t,['scan.webp']);
   assert.notEqual(shift(0),shift(3));
   assert.match(shift(60),/120 kW.*97\.98 kvar/);
   assert.doesNotMatch(shift(60),/154\.92|0\.7746/);
   for(const [i,w] of ['565.38','979.80','297.13','480.63'].entries()){
    for(let j=1;j<=4;j++)assert.equal(draw('contrib'+j,60,[]).includes(w),j>i);
   }
  }
  for(const [j,[at,key,title,caption,formula,ref,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
   if(typeof ref==='string')assert.match(ref,/^§?\d+$/,key);
   const printed=bookletStep(id,key);
   if(typeof ref==='string')assert.ok(printed,key);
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
