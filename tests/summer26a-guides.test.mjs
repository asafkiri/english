import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {readNetwork} from '../assets/dual-feed-intro.mjs';
import {parts as dualParts} from './fixtures/dual-feed.mjs';
import {modelForParts} from '../assets/podcast/s26/neutral-summer-a.mjs';
const file=p=>new URL('../'+p,import.meta.url);
const bank=JSON.parse(readFileSync(file('content/exams/2026/summer-a.json')));
const catalog=JSON.parse(readFileSync(file('content/catalog.json')));
const clean=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<');
const neutralParts={};
for(const piece of bank[0].solution.split('<details class="worked-part">').slice(1)){
 const letter=piece.match(/<summary>(.)׳/)[1];
 neutralParts[letter]={
 lines:[...piece.matchAll(/<div class="tex-block">(.+?)<\/div>/gs)].map(m=>clean(m[1]).replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1')),
 calc:piece.split('<span class="calc-conversion"').slice(1).map(block=>[...block.split('</div>')[0].matchAll(/<bdi>(.*?)<\/bdi>/gs)].map(m=>clean(m[1])).slice(0,2)),
 ref:piece.match(/<p class="worked-ref">(.+?)<\/p>/s)?.[1]
 };
}
const models=[modelForParts(neutralParts),readNetwork(dualParts)];
for(const [n,name,end] of [[1,'neutral-summer-a',800.510],[2,'dual-feed-summer-a',1562.396],[3,'breakers-summer-a',1013.265],[4,'line-t-summer-a',1212.894],[5,'transformer-summer-a',1075.804],[6,'cables-summer-a',905.826],[7,'road-summer-a',1015.642],[8,'regulations-summer-a',1414.722]]){
 test('Summer A 2026 narration · '+name,async()=>{
 const {rows,sections,marks,sizes,draw,quizzes,notes}=await import('../assets/podcast/s26/'+name+'.mjs');
 assert.equal(catalog.examLessons.filter(x=>x.id==='2026-summer-a-'+n).length,1);
 assert.ok(existsSync(file('audio/exams/2026-summer-a-'+n+'.m4a')));
 if(n===1||n===2||n===3||n===5){
  const id='2026-summer-a-'+n;
  assert.equal(catalog.examLessons.find(x=>x.id===id).revision,2);
  const mp4=readFileSync(file('audio/exams/'+id+'.m4a')), header=mp4.indexOf('mvhd');
  assert.ok(header>0&&header<mp4.indexOf('mdat'));
  const seconds=mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16);
  assert.ok(Math.abs(seconds-end)<.05);
 }
 const formulas=[...bank[n-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>'));
 assert.equal(rows[0][0],0);
 assert.equal(notes.length,sections.length-2);
 assert.equal(new Set(rows.map(r=>r[1])).size,rows.length);
 for(const [id] of sections)assert.ok(rows.some(r=>r[1]===id));
 for(const id of Object.keys(quizzes))assert.ok(rows.some(r=>r[1]===id));
 for(const [i,[at,id,title,desc,f]] of rows.entries()){
 assert.ok(title&&desc&&at<end&&(!i||at>rows[i-1][0]),id);
 if(f){let latex=f;if(/^\d+(:\d+)?$/.test(f)){const [a,b=a]=f.split(':').map(Number);assert.ok(b<formulas.length);const selected=formulas.slice(a,b+1);latex=selected.length>1?'\\begin{gathered}'+selected.join('\\\\')+'\\end{gathered}':selected[0];}assert.doesNotThrow(()=>katex.renderToString(latex,{throwOnError:true,strict:'ignore'}),id);}
 for(const [page,svg] of marks(id))assert.ok(sizes[page]&&svg,id);
 for(const t of [0,1.1,60]){const frame=()=>draw(id,t,sizes.map(()=> 'paper.webp'),models[n-1]);const content=frame();assert.ok(content,id);assert.doesNotMatch(content,/NaN|undefined|Infinity/,id);assert.equal(content,frame(),id);}
 }
 });
}
test('Summer A Q5 · derive reactive power from the two polar forms before using the exam reserve',async()=>{
 const {rows,originalLines}=await import('../assets/podcast/s26/transformer-summer-a.mjs');
 const {formulaHelp}=await import('../assets/formula-sources.mjs');
 const eq=[...bank[4].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const cue=id=>rows.find(r=>r[1]===id);
 const working=id=>{
  const [lo,hi=lo]=cue(id)[4].split(':').map(Number);
  return eq.slice(lo,hi+1);
 };
 assert.equal(working('polar')[0],String.raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`);
 assert.ok(originalLines.has(2));
 for(const key of ['polar','equal','angle','tangent','q-keys','q-row1']){
  const source=bookletStep('2026-summer-a-5',key);
  assert.equal(source.tex,working('polar')[0]);
  assert.equal(source.page,6);
 }
 assert.deepEqual(working('equal'),[...working('polar'),String.raw`\frac{P}{\cos\varphi}=\frac{Q}{\sin\varphi}`,String.raw`P\cdot\sin\varphi=Q\cdot\cos\varphi`]);
 assert.deepEqual(working('tangent'),[working('equal').at(-1),String.raw`Q=P\cdot\frac{\sin\varphi}{\cos\varphi}`]);
 assert.equal(working('q-keys')[0],String.raw`Q=P\tan\varphi`);
 for(const line of [...working('equal'),...working('tangent')]){
  assert.match(formulaHelp(line,'2026-summer-a-5'),/הספק בזווית/);
 }
 for(const key of ['add-reserve','required','reserve']){
  const source=cue(key)[5];
  assert.match(source.topic,/שאלון מה״ט 90624/);
  assert.match(source.detail,/עמ׳ 6.*שאלה 5 סעיף א׳.*10%/);
 }
 assert.match(working('reserve').join(' '),/10.*100.*1\.10.*526\.69.*579\.36/);
 assert.match(working('current-result').join(' '),/630000.*400.*909\.33/);
 assert.match(working('ll-current').join(' '),/400.*6\.67/);
});

test('original-bank checkpoints for neutral displacement and double-ended feed',()=>{
 const [neutral,network]=models;
 assert.equal(neutral.currents.total.r.toFixed(2),'175.83');
 assert.equal(neutral.phases.neutral.r.toFixed(2),'55.25');
 assert.ok(Math.abs(neutral.cap.qDelta-3*neutral.cap.qStar)<.02);
 assert.equal(network.j,'2.443');
 assert.deepEqual(network.wires.map(w=>Number(w.standard)),[50,35,35,25]);
 assert.deepEqual(network.wires.map(w=>Math.sign(w.closed[0])),[1,1,-1,-1]);
 assert.equal(network.values.indexOf(Math.max(...network.values)),2);
 assert.equal((400-network.values[2]).toFixed(2),'398.45');
});

test('Summer A 2026 · cable lesson uses the same line current, copper value and time base in both views',async()=>{
 const id='2026-summer-a-6';
 const {rows,originalLines}=await import('../assets/podcast/s26/cables-summer-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 assert.equal(catalog.examLessons.find(e=>e.id===id).revision,2);
 const lines=[...bank[5].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>clean(m[1]));
 const at=key=>rows.find(r=>r[1]===key);
 const selection=key=>{
  const [first,last=first]=at(key)[4].split(':').map(Number);
  return lines.slice(first,last+1).join(' ');
 };
 for(const [,key,,,f,page] of rows){
  const start=Number(f?.split(':')[0]);
  if(originalLines.has(start))assert.equal(bookletStep(id,key)?.tex,lines[start],key);
  if(typeof page==='string')assert.equal(bookletStep(id,key)?.page,Number(page),key);
 }
 for(const [phase,index,page] of [['rho',24,6],['r20',26,8],['xEq',31,8],['knappKeys',42,6],['pct',50,6],['lossRead',61,9],['tmax',79,20],['original',84,20],['price',95,20]]){
  assert.equal(bookletStep(id,phase).page,page);
  assert.equal(bookletStep(id,phase).tex,lines[index]);
 }
 assert.match(selection('r20'),/57.*300.*4.*0\.00219298246/);
 assert.match(selection('knappKeys'),/800.*0\.002796272.*0\.92.*0\.003.*0\.39191836/);
 assert.match(selection('drop'),/5\.193832/);
 assert.match(selection('coldKeys'),/800\^2.*150.*1200/);
 assert.match(selection('single'),/200\^2.*150.*300/);
 assert.match(selection('purchase'),/600/);
 assert.match(selection('kwh'),/0\.150.*1200.*8760.*36884/);
 assert.match(selection('annual'),/72442/);
 assert.match(selection('annualHot'),/77516/);
 assert.ok(at('original')[0]<at('energyLink')[0]);
 assert.doesNotMatch(JSON.stringify(rows),/1\/58|72,124|77,110|5\.20 V/);
});

test('Summer A Q3 · all three boards use the complete shared work and correct booklet pages',async()=>{
 const id='2026-summer-a-3';
 const {rows,originalLines}=await import('../assets/podcast/s26/breakers-summer-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const lines=Array.from(bank[2].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>clean(m[1]));
 assert.equal(lines.length,104);
 const pages={0:11,11:8,16:13,20:13,27:8,35:8,40:13,44:13,46:8,57:11,60:11,68:11,72:11,85:13,89:14,95:14,100:14};
 const lineVoltage=String.raw`U_{line}=\sqrt3\cdot U_{ph}`;
 assert.ok(bank[2].solution.includes('<span class="tex">'+lineVoltage+'</span>'));
 assert.equal(bookletStep(id,'phase')?.tex,lineVoltage);
 const covered=new Set(),printed=new Set();
 assert.deepEqual([...originalLines],Object.keys(pages).map(Number));
 for(const [,phase,,,range,page] of rows){
  const ref=bookletStep(id,phase);
  if(ref){
   assert.equal(ref.page,Number(page),phase);
   assert.equal(phase==='phase'?3:pages[lines.indexOf(ref.tex)],ref.page,phase);
   printed.add(ref.tex);
  }
  if(!range)continue;
  assert.match(range,/^\d+(:\d+)?$/,phase);
  const [start,end=start]=range.split(':').map(Number);
  assert.ok(start<=end&&end<lines.length,phase);
  if(originalLines.has(start))assert.equal(ref?.tex,lines[start],phase);
  for(let i=start;i<=end;i++)covered.add(i);
 }
 assert.deepEqual(printed,new Set([lineVoltage,...Array.from(originalLines,i=>lines[i])]));
 assert.deepEqual([...covered].sort((a,b)=>a-b),lines.map((_,i)=>i));
});

test('2026 summer A Q1 · the player reads the same printed formulas and numbered substitutions as the solution',async()=>{
 const {rows,originalLines}=await import('../assets/podcast/s26/neutral-summer-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const lines=Object.values(neutralParts).flatMap(part=>part.lines);
 const shown=new Set();
 for(const [,id,,,range,page] of rows){
  if(range==null)continue;
  assert.match(range,/^\d+(:\d+)?$/,id);
  const [start,end=start]=range.split(':').map(Number);
  assert.ok(start<=end && end<lines.length,id);
  const ref=bookletStep('2026-summer-a-1',id);
  if(page!=null)assert.equal(ref?.page,Number(page),id);
  if(originalLines.has(start)){
   assert.equal(ref?.tex,lines[start],id);
   shown.add(start);
  }
 }
 assert.deepEqual(shown,originalLines);
 for(const [at,key] of [[391.2,'millman'],[498.4,'conjugate'],[550.1,'compensation'],[571,'cap-formula'],[640.1,'delta-sub']]){
  assert.equal(rows.find(r=>r[1]===key)?.[0],at,key);
 }
});

test('2026 summer A Q1 · each power triangle follows its own branch before summing the load',async()=>{
 const {draw}=await import('../assets/podcast/s26/neutral-summer-a.mjs');
 const frame=id=>draw(id,5,[],models[0]);
 assert.match(frame('conjugate'),/I₁\*/);
 for(const [id,p,q] of [['first-power','44.00','33.00'],['next-power','67.20','43.41'],['last-power','26.25','23.15'],['pq','137.45','99.56']]){
  const svg=frame(id);
  assert.ok(svg.includes(p+' kW') && svg.includes(q+' kvar'),id);
  if(id!=='pq')assert.ok(!svg.includes('137.45 kW'),id);
 }
});

test('Summer A Q2 · every worked line, source formula and current change follows the edited audio',async()=>{
 const {rows,originalLines}=await import('../assets/podcast/s26/dual-feed-summer-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {withConcepts}=await import('../assets/exam-concepts.mjs');
 const id='2026-summer-a-2',html=bank[1].solution;
 const lines=[...html.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>clean(m[1]).replaceAll('&gt;','>'));
 assert.equal(withConcepts(html,id).match(/class="concept-slot"/g)?.length,4);
 const covered=new Set(),shown=new Set();
 for(const [,key,,,range,page] of rows){
  const ref=bookletStep(id,key);
  if(page!=null)assert.equal(ref?.page,Number(page),key);
  if(!range)continue;
  assert.match(range,/^\d+(:\d+)?$/,key);
  const [start,end=start]=range.split(':').map(Number);
  assert.ok(start<=end&&end<lines.length,key);
  for(let i=start;i<=end;i++)covered.add(i);
  if(originalLines.has(start)){
   assert.equal(ref?.tex,lines[start],key);
   shown.add(start);
  }
 }
 assert.deepEqual(shown,originalLines);
 assert.deepEqual([...covered].sort((a,b)=>a-b),lines.map((_,i)=>i));
 for(const [second,key] of [[645,'budget'],[1154,'weights'],[1236,'h-read'],[1286,'new-ab'],[1294,'new-bc'],[1301,'new-cd'],[1307,'new-de'],[1410,'profile']]){
  assert.equal(rows.findLast(([start])=>start<=second)[1],key);
 }
});
