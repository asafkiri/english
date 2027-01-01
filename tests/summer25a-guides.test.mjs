import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep,bookletKeys} from '../assets/podcast/booklet-steps.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const bank=JSON.parse(read('content/exams/2025/summer-a.json'));
const catalog=JSON.parse(read('content/catalog.json'));
const exams=JSON.parse(read('content/exams/catalog.json'));
const modules=['workshop','star','charging','transformers','tie','motors','core','court'];
const durations=[924.996,725.994,604.030,1016.515,637.543,809.748,835.246,828.874];
for(const [i,name] of modules.entries()){
 const n=i+1,id='2025-summer-a-'+n;
 const track=await import('../assets/podcast/s25a/'+name+'.mjs');
 test('Summer 2025 A · recorded question '+n,()=>{
  const {rows,sections,notes,quizzes,marks,sizes,draw}=track;
  const {original,solution}=bank[i], duration=durations[i];
  assert.equal(catalog.examLessons.filter(l=>l.id===id).length,1);
  assert.ok(read('assets/app.js').includes("'"+id+"': async () => narratedNetwork"));
  assert.ok(read('exams/2025/summer-a/'+n+'/index.html').includes('?lesson=1'));
  const links=globalThis.studySearch.destinations('שיעור פרטי קיץ 2025 מועד א שאלה '+n,catalog.topics,exams,catalog.examLessons,catalog.examResources);
  assert.ok(links.some(l=>l.href==='#/exams/2025/summer-a/'+n+'?lesson=1'));
  const mp4=read('audio/exams/'+id+'.m4a');
  const header=mp4.indexOf('mvhd');
  assert.ok(header>0 && header<mp4.indexOf('mdat'));
  assert.ok(Math.abs(mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16)-duration)<.08);
  assert.deepEqual(sizes,original.map(p=>[p.width,p.height]));
  assert.equal(rows[0][0],0);
  assert.ok(rows.length>=25);
  const ids=rows.map(r=>r[1]), partIds=n===7?['a','b','c','d']:['a','b','c','d','e'];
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
  for(const [j,[at,key,title,caption,formula,,view]] of rows.entries()){
   assert.ok(title&&caption&&at<duration&&(!j||at>rows[j-1][0]),key);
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

test('Summer A · printed equations precede the substitutions',()=>{
 const ref=(n,key)=>bookletStep('2025-summer-a-'+n,key);
 assert.match(ref(1,'delta').tex,/360.*2\\pi.*alpha.*varphi_K/);
 assert.match(ref(1,'delta').tex,/i_a=-\\sqrt2.*e\^\{-t\/\\tau\}/);
 assert.equal(ref(1,'tau').tex,String.raw`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`);
 assert.equal(ref(2,'conjugate').page,4);
 assert.equal(ref(2,'conjugate').tex.split('^{*}').length-1,3);
 assert.equal(ref(4,'six').page,14);
 assert.match(ref(4,'six').tex,/sqrt.*I_K\^2.*k\^2/);
 assert.match(ref(4,'loss3').tex,/Fe.*beta\^2.*CU/);
});
test('Summer A · follow-up cues retain the same circuit state when seeking',async()=>{
 const star=await import('../assets/podcast/s25a/star.mjs');
 const ev=await import('../assets/podcast/s25a/charging.mjs');
 const frame=(lesson,id)=>lesson.draw(id,10,['scan.webp']);
 assert.equal(frame(ev,'potential'),frame(ev,'touch'));
 assert.equal(frame(ev,'reason'),frame(ev,'conditionE'));
 assert.notEqual(frame(ev,'fault'),frame(ev,'potential'));
 assert.notEqual(frame(ev,'insulated'),frame(ev,'reason'));
 assert.doesNotMatch(frame(star,'float'),/133\.503|387\.56/);
 assert.match(frame(star,'shift'),/133\.503/);
 assert.doesNotMatch(frame(star,'shift'),/387\.56/);
 assert.match(frame(star,'final'),/387\.56/);
 assert.notEqual(frame(star,'phase'),frame(star,'final'));
 assert.notEqual(frame(ev,'location'),frame(ev,'potential'));
 assert.notEqual(frame(ev,'potential'),frame(ev,'reason'));
});
test('Summer A · recalculate from raw data before rounding',async()=>{
 const [w,s,e,t]=await Promise.all(modules.map(name=>import('../assets/podcast/s25a/'+name+'.mjs')));
 const root=Math.sqrt(3),u=400/root;
 assert.ok(w.notes[0].includes((135000/(400*root)).toFixed(2)));
 const tau=Math.tan(77*Math.PI/180)/(100*Math.PI);
 const instant=Math.sqrt(2)*(1.1*u/.19)*(1+Math.exp(-.01/tau));
 assert.ok(w.draw('compare',60,[]).includes(instant.toFixed(2)));
 let re=0,im=0,g=0,b=0;
 for(const [r,x,angle] of [[4,5,0],[6,2,-120],[3,-4,120]]){
  const d=r*r+x*x, a=angle*Math.PI/180;
  re+=u*(r*Math.cos(a)+x*Math.sin(a))/d;
  im+=u*(r*Math.sin(a)-x*Math.cos(a))/d;
  g+=r/d;b-=x/d;
 }
 assert.ok(s.notes[0].includes(Math.hypot(re,im).toFixed(2)));
 assert.ok(s.notes[1].includes((g/Math.hypot(g,b)).toFixed(5)));
 const v1=Math.hypot(u-(re*g+im*b)/(g*g+b*b),(im*g-re*b)/(g*g+b*b));
 assert.ok(s.notes[4].includes(v1.toFixed(2)));
 assert.ok(e.notes[0].includes((87*.91*.85).toFixed(2)));
 assert.ok(e.notes[2].includes((50/(10*25)).toFixed(2)));
 const loads=[[250,.85],[160,.9],[120,.83],[135,.8]];
 const p=loads.reduce((sum,[kva,pf])=>sum+kva*pf,0);
 const q=loads.reduce((sum,[kva,pf])=>sum+kva*Math.sqrt(1-pf**2),0);
 assert.ok(t.notes[0].includes(((q-p*Math.tan(Math.acos(.94)))*(480/400)**2).toFixed(2)));
 const z=400**2/1250*.07,r=20*400**2/1250**2,x=Math.sqrt(z*z-r*r);
 for(const count of [1,2]){
  const ik=1.1*400/(root*Math.hypot(r/count,x/count+400**2/125000));
  assert.ok(t.notes[2].includes(ik.toFixed(2)));
 }
});

test('Summer A · simultaneous paths and conductor losses use complex currents before rounding',async()=>{
 const tie=await import('../assets/podcast/s25a/tie.mjs');
 const root=Math.sqrt(3);
 const polar=(i,pf)=>[i*pf,-i*Math.sqrt(1-pf**2)];
 const add=(u,v)=>u.map((x,i)=>x+v[i]);
 const b=add(polar(100,.9),polar(77000/(400*root*.83),.83));
 const c=polar(120000/(400*root),.94);
 const left=b.map((x,i)=>(127*x+60*c[i])/182);
 const bridge=left.map((x,i)=>x-b[i]);
 const right=c.map((x,i)=>x-bridge[i]);
 const watts=(i,m)=>3*Math.hypot(...i)**2*m/(58*120);
 const voltage=i=>400-root*i[0]*55/(58*120);
 const open=watts(b,55)+watts(c,60);
 const closed=watts(left,55)+watts(right,60)+watts(bridge,67);
 assert.ok(tie.notes[0].includes(voltage(b).toFixed(2)));
 assert.ok(tie.notes[2].includes(voltage(left).toFixed(2)));
 assert.ok(tie.notes[3].includes((open-closed).toFixed(2)));
 assert.ok(tie.notes[4].includes(Math.hypot(...add(b,c)).toFixed(2)));
 assert.doesNotMatch(JSON.stringify(tie.rows),/\b129\b/);
 assert.match(tie.rows.find(r=>r[1]==='ampR')[3],/185\.88/);
 assert.equal(bookletStep('2025-summer-a-5','calcL').page,8);
 assert.match(bookletStep('2025-summer-a-5','newDrop').tex,/sqrt3.*cos.*sin/);
});

test('Summer A · BB2 fault includes 40 m and nearby motors, then checks bending, resonance and compensation',async()=>{
 const {rows,notes}=await import('../assets/podcast/s25a/motors.mjs');
 const at=sec=>rows.filter(r=>r[0]<=sec).at(-1);
 const cue=id=>rows.find(r=>r[1]===id);
 const math=id=>{
  const [lo,hi=lo]=cue(id)[4].split(':').map(Number);
  const lines=[...bank[5].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)];
  return lines.slice(lo,hi+1).map(m=>m[1]).join(' ');
 };
 // Measured landmarks in the edited track, including the restored explanations.
 assert.equal(catalog.examLessons.find(l=>l.id==='2025-summer-a-6').revision,2);
 assert.match(at(0)[3],/BB2/);
 assert.match(at(431)[3],/40 מטר/);
 assert.equal(at(518)[6],'reverse');
 assert.equal(at(570)[6],'factor');
 assert.equal(at(572)[6],'allPeak');
 assert.equal(at(640)[6],'stressBoth');
 assert.equal(at(642)[6],'failedBoth');
 assert.equal(at(675)[6],'hzDone');
 assert.equal(at(686)[6],'band2');
 assert.equal(at(717)[1],'assume');
 assert.equal(at(777)[6],'capacitor2');
 assert.equal(at(778)[6],'capacitorSum');
 assert.equal(at(809)[1],'recapE');
 const used=new Set();
 for(const [,,,,field] of rows)if(field){
  assert.match(field,/^\d+(:\d+)?$/);
  const [start,end=start]=field.split(':').map(Number);
  for(let j=start;j<=end;j++)used.add(j);
 }
 assert.deepEqual([...used].sort((a,b)=>a-b),Array.from({length:119},(_,i)=>i));
 const ref=key=>bookletStep('2025-summer-a-6',key);
 assert.match(ref('max').tex,/1\.1.*sqrt3/);
 assert.match(ref('answerC').tex,/sqrt2.*Sigma.*shok/);
 assert.match(ref('sigma').tex,/F.*l.*12.*W/);
 assert.match(ref('bands').tex,/100.*10.*50.*10/);
 const ratio=(.4/33)**2;
 const r=1e5*ratio/(34*185)+5e4/(57*7*300)+4e4/(57*150);
 const x=400**2/500000+.07*400**2/1600+.095*100*ratio+.08*(50/7+40);
 const k=1.3-(r/x-.4)*(.1/(.5-.4)),network=1.1*400/(Math.sqrt(3)*Math.hypot(r,x));
 const motors=[[45,.87,.83,.75],[34,.81,.78,1]];
 let start=0,p=0,q=0;
 for(const [pn,eta,pf,load] of motors){
  start+=8*pn/(Math.sqrt(3)*400*eta*pf);
  p+=pn*load/eta;
  q+=pn*load/eta*Math.tan(Math.acos(pf));
 }
 const peak=amps=>Math.sqrt(2)*amps*k;
 const stress=i=>1.76*i**2*33/(5*100)*33/(12*(.5**2*4/6));
 for(const value of [(start+network).toFixed(3),peak(network).toFixed(2),peak(network+start).toFixed(2)])assert.ok(notes[2].includes(value));
 assert.ok(math('failed').includes(stress(peak(network)).toFixed()));
 assert.ok(math('failedBoth').includes(stress(peak(network+start)).toFixed()));
 assert.ok(math('maxLength').includes((33*Math.sqrt(2500/stress(peak(network)))).toFixed(2)));
 assert.equal(ref('maxLength').page,14);
 assert.equal(ref('frequency').page,15);
 assert.equal(ref('compensation').page,16);
 assert.match(ref('compensation').tex,/tan.*קיים.*tan.*רצוי/);
 const hz=112/33**2*Math.sqrt(1.1e6*(.5**3*4/12)/(.0089*4*.5));
 assert.ok(notes[3].includes(hz.toFixed()));
 assert.ok(notes[4].includes((q-p*Math.tan(Math.acos(.93))).toFixed(2)));
});

test('Summer A · feeder lengths, neutral path and residual current at the source',async()=>{
 const {rows,notes}=await import('../assets/podcast/s25a/core.mjs');
 const u=20000/Math.sqrt(3),x=.15*22**2/45;
 const b=2*Math.PI*50*(.01*(3+12)+.2*(12+14+4))*1e-6;
 const r=Math.sqrt((u/150)**2-x**2),ir=u/Math.hypot(r+14*.15,x);
 assert.ok(notes[0].includes(Math.hypot(25.6875,19.5-b*20**2).toFixed(2)));
 assert.ok(notes[1].includes(Math.hypot(ir,3*b*u).toFixed(2)));
 assert.ok(rows.find(r=>r[1]==='fix')[2].includes('14'));
 assert.ok(rows.find(r=>r[1]==='relay')[3].includes((ir/40).toFixed(2)));
 assert.match(bookletStep('2025-summer-a-7','rn').tex,/sqrt.*U_.*I_k.*X\^2/);
});
test('Summer A Q7 · direct booklet equations, no early results and residual versus fault current',async()=>{
 const {rows,draw,notes,originalLines}=await import('../assets/podcast/s25a/core.mjs');
 const id='2025-summer-a-7',book=k=>bookletStep(id,k);
 const entry=k=>rows.find(r=>r[1]===k);
 assert.equal(catalog.examLessons.find(l=>l.id===id).revision,2);
 assert.equal(rows.length,new Set(rows.map(r=>r[1])).size);
 assert.ok(rows.every(row=>!row[4]||/^\d+(:\d+)?$/.test(row[4])));
 const math=[...bank[6].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&'));
 for(const [i,key,page] of [[3,'polar',6],[12,'current',20],[17,'heat',23],[20,'varsLaw',23],
    [24,'chargeLaw',23],[32,'qc',23],[45,'star',3],[48,'xs',12],[50,'plate',12],[51,'trLaw',12],
    [53,'xt',12],[55,'resistor',22],[58,'cableData',13],[59,'remote',13],[61,'x2',13],
    [63,'faultLaw',11],[69,'shift',22],[71,'triple',22],[81,'rnAltSub',22],[84,'irAltSub',11],[90,'residualLaw',3]]){
  assert.ok(originalLines.has(i));
  assert.equal(book(key).page,page);
  assert.equal(book(key).tex,math[i],key);
 }
 for(const [time,key] of [[148.35,'a'],[410.57,'b'],[628.674,'c'],[711.378,'d'],[785.218,'summary']]){
  assert.ok(Math.abs(entry(key)[0]-time)<.05);
 }
 const ic=3*(20000/Math.sqrt(3))*2*Math.PI*50*6.15e-6;
 const rAlt=Math.sqrt(((20000/Math.sqrt(3))/Math.sqrt(150**2-ic**2))**2-(.15*22**2/45)**2);
 const total=Math.hypot(ic,20000/Math.sqrt(3)/Math.hypot(rAlt+2.1,.15*22**2/45));
 assert.ok(notes[1].includes(total.toFixed(2)));
 const svg=k=>draw(k,60,['original.webp']);
 assert.match(svg('measured'),/146\.02.*160\.63/);
 assert.match(svg('relay'),/3\.65/);
 for(const [before,after,val] of [['denom','amps','288.68'],['capAir','capAirDone','0.54414'],['add','resultB','160.63'],['hypAlt','altDone','147.14'],['divideRatio','relay','3.65']]){
  assert.ok(!svg(before).includes(val)&&svg(after).includes(val),before);
 }
 assert.equal(entry('zero')[4],'99:100');
 assert.ok(!rows.flat().join(' ').match(/147\.41|177\.04|תיקון לקריינות/));
});

test('Summer A · four luminaires per pole, horizontal distances and the vertical angle',async()=>{
 const {notes}=await import('../assets/podcast/s25a/court.mjs');
 const sum=distances=>distances.reduce((s,r)=>s+4*150*400/(2*Math.PI)*8/Math.hypot(r,8)**3,0).toFixed(2);
 assert.ok(notes[1].includes(sum([22.5,7.5,7.5])));
 assert.ok(notes[2].includes(sum([15,Math.hypot(15,15),Math.hypot(15,30)])));
 assert.match(bookletStep('2025-summer-a-8','third').tex,/cos.*alpha.*\^3.*h\^2/);
});

test('Summer A Q8 · edited recording, shared equations and progressive results',async()=>{
 const {rows,draw,originalLines}=await import('../assets/podcast/s25a/court.mjs');
 const id='2025-summer-a-8',entry=k=>rows.find(r=>r[1]===k);
 const math=[...bank[7].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 assert.equal(catalog.examLessons.find(l=>l.id===id).revision,2);
 for(const [i,k] of [[0,'flux'],[4,'intensity'],[12,'formula'],[35,'generalB']]){
  assert.equal(bookletStep(id,k).page,19);
  assert.equal(bookletStep(id,k).tex,math[i]);
  assert.ok(originalLines.has(i));
 }
 assert.equal(bookletStep(id,'globe').tex,String.raw`\omega=4\pi`);
 for(const [t,k] of [[136.538,'a'],[205.45,'ohms'],[278.63,'b'],[484.44,'c'],[548.51,'second'],
  [597.94,'d'],[681.83,'e'],[761.09,'summary'],[824.95,'bye']]){
  assert.ok(Math.abs(entry(k)[0]-t)<.05,k);
 }
 const seen=k=>draw(k,60,['original.webp']);
 assert.match(entry('ohms')[4],/leq5/);
 assert.ok(!seen('bond').includes('5 Ω')&&seen('ohms').includes('≤ 5 Ω'));
 assert.match(seen('loop'),/דרך האדמה/);
 assert.match(seen('returnTN'),/TN-S/);
 assert.match(seen('answerD'),/QF.*PE/);
 assert.match(seen('output'),/OUT.*A1.*A2/);
 assert.match(seen('contacts'),/K\.1.*K\.2.*K\.3/);
 const used=rows.map(r=>r[4]).filter(f=>f&&/^\d+$/.test(f)).map(Number);
 assert.deepEqual([...new Set(used)].sort((a,b)=>a-b),math.map((_,i)=>i));
 for(const [k,val] of [['lumens','60000'],['lamp','9549.30'],['poleValue','38197.19'],['far','22.440'],
   ['near','231.736'],['resultA','485.91'],['first','62.198'],['second','26.223'],['third','7.453'],['resultB','95.87']]){
  for(const [,key,title,caption,f] of rows.slice(0,rows.indexOf(entry(k)))){
   assert.ok(![title,caption,math[f]||f||'',seen(key).replace(/<[^>]*>/g,'')].join(' ').includes(val),key+' disclosed '+val);
  }
  assert.ok(math[entry(k)[4]].includes(val),k);
 }
});
