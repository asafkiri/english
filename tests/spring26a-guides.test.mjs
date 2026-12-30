import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
const file=p=>new URL('../'+p,import.meta.url);
const bank=JSON.parse(readFileSync(file('content/exams/2026/spring-a.json')));
const catalog=JSON.parse(readFileSync(file('content/catalog.json')));
const kelvinSeconds=1533.863;
const kelvinLines=Array.from(bank[6].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
for(const [n,name,end] of [[1,'road-a',1807.147],[2,'energy-a',1014.577],[3,'network-a',864.989],[4,'earth-coil-a',647.130],[5,'transformers-a',954.39],[6,'short-a',1047.710],[7,'kelvin-a',kelvinSeconds],[8,'regulations-a',1177.669]]){
 test('Spring A 2026 · '+name,async()=>{
 const {rows,sections,marks,sizes,draw,quizzes,notes}=await import('../assets/podcast/s26/'+name+'.mjs');
 assert.equal(catalog.examLessons.filter(x=>x.id==='2026-spring-a-'+n).length,1);
 assert.ok(existsSync(file('audio/exams/2026-spring-a-'+n+'.m4a')));
 if(n===3||n===4||n===6||n===8){
  const id='2026-spring-a-'+n;
  assert.equal(catalog.examLessons.find(x=>x.id===id).revision,n===4?3:2);
  const mp4=readFileSync(file('audio/exams/'+id+'.m4a')),header=mp4.indexOf('mvhd');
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
 for(const t of [0,1.1,60]){const frame=()=>draw(id,t,sizes.map(()=> 'paper.webp'));const content=frame();assert.ok(content,id);assert.doesNotMatch(content,/NaN|undefined|Infinity/,id);assert.equal(content,frame(),id);}
 }
 });
}
test('independent optical and electrical calculations',()=>{
 const d=Math.sqrt(15**2+5**2),gamma=Math.atan(d/6),g3=Math.atan(5/6);
 const E=3840*Math.cos(g3)**3/36+2*5100*Math.cos(gamma)**3/36;
 assert.equal(Math.round(E),61);
 assert.equal((315000/(58*400*8)).toFixed(2),'1.70');
 assert.ok(315000/(58*400*2.5)/400*100<2);
 const P=250.5,Q=115.5*Math.tan(Math.acos(.85))+90*Math.tan(Math.acos(.82))+45*Math.tan(Math.acos(.8));
 assert.equal((Math.hypot(P,Q)*1000/Math.sqrt(3)/400).toFixed(2),'435.47');
 const I=Math.hypot(P,Q)*1000/(Math.sqrt(3)*400),phi=Math.atan(Q/P);
 for(const [runs,area,result,pct] of [[4,185,'4.07','1.02'],[3,300,'3.96','0.99']]){
   const R=115/(34*area*runs),X=.1*.115/runs;
   const drop=Math.sqrt(3)*I*(R*Math.cos(phi)+X*Math.sin(phi));
   assert.equal(drop.toFixed(2),result);
   assert.equal((drop/400*100).toFixed(2),pct);
 }
 assert.equal((4*219*.91*1.05*.60).toFixed(2),'502.21');
 assert.equal(Math.ceil((Q-P*Math.tan(Math.acos(.92)))/20),4);
 const C=20000/(3*2*Math.PI*50*400**2);
 assert.equal((C*1e6).toFixed(2),'132.63');
 assert.ok(Math.sqrt(2)*400*Math.exp(-60/(180000*C))<50);
});

test('Spring A questions 3–6 · independent numeric checkpoints',()=>{
 const I=[[65*.707,-65*Math.sqrt(1-.707**2)],[55000/(Math.sqrt(3)*400),-55000/(Math.sqrt(3)*400*.84)*Math.sqrt(1-.84**2)],[45000/(Math.sqrt(3)*400)*.82,-45000/(Math.sqrt(3)*400)*Math.sqrt(1-.82**2)]];
 const A=[0,1].map(k=>I.reduce((s,v,j)=>s+v[k]*[125,95,75][j]/190,0));
 const i0=(405-400)/(Math.sqrt(3)*(190/(57*50)));
 assert.equal(i0.toFixed(2),'43.30');
 const seg=[[A[0]-i0,A[1]]];for(const i of I)seg.push(seg.at(-1).map((v,k)=>v-i[k]));
 const L=[65,30,20,75],u=[400];seg.forEach((i,k)=>u.push(u.at(-1)-Math.sqrt(3)*L[k]*i[0]/(57*50)));
 assert.equal(u.indexOf(Math.min(...u)),2);assert.equal(u[2].toFixed(2),'398.09');assert.ok(Math.abs(u[4]-405)<.0001);
 assert.equal((seg.reduce((v,i,k)=>v+3*(i[0]**2+i[1]**2)*L[k]/2850,0)/1000).toFixed(2),'2.33');
 const C=3*20*.16e-6,w=2*Math.PI*50,U=36000/Math.sqrt(3),Ik=3*w*C*U;
 assert.equal(Ik.toFixed(2),'188.05');assert.equal((U/(w*(Ik+10))).toFixed(3),'0.334');
 const phi=Math.atan2(3,10),lineCurrent=Math.hypot(10,3)*1e6/(Math.sqrt(3)*22000);
 assert.equal(lineCurrent.toFixed(3),'273.987');
 const drop=Math.sqrt(3)*lineCurrent*(2.3*Math.cos(phi)+3.5*Math.sin(phi))/1000,zt=.10*22**2/35,dt=6*zt/22,U0=163*.99*22/161;
 assert.equal(drop.toFixed(3),'1.523');assert.equal(dt.toFixed(3),'0.377');assert.equal((U0/.925-dt-drop).toFixed(2),'21.94');assert.equal((U0/.90-dt-drop).toFixed(2),'22.60');
 const threshold=(1-U0/(22+dt+drop))/.025;
 assert.equal(threshold.toFixed(4),'3.0951');
 assert.equal(Math.ceil(threshold),4);
 assert.equal((.60*1600/Math.sqrt(3)/.4/6).toFixed(2),'230.94');assert.ok(332*.85*.73<230.94&&383*.85*.73>230.94);
 const Zt=6*400**2/(100*1600000)*1000,Rt=15000*400**2/1600000**2*1000;
 const Xt=Math.sqrt(Zt**2-Rt**2),Xb=400**2/400e6*1000+Xt;
 const Rc=Rt+85/(57*150)*1000/6,Xc=Xb+.077*.085*1000/6;
 const Ia=1.1*22000/(Math.sqrt(3)*(22000**2/400e6))/1000;
 const Ib=1.1*400/(Math.sqrt(3)*Math.hypot(Rt,Xb)),Ic=1.1*400/(Math.sqrt(3)*Math.hypot(Rc,Xc));
 const ratio=Rc/Xc,fraction=(ratio-.3)/(.4-.3),k=1.4+fraction*(1.3-1.4);
 const Ish=Math.sqrt(2)*Ic*k,force=1.76*Ish**2*100/(15*100);
 assert.equal(Zt,6);
 assert.equal(Rt,.9375);
 assert.equal(Ia.toFixed(2),'11.55');
 assert.equal(Ib.toFixed(2),'39.72');
 assert.equal(Ic.toFixed(2),'32.33');
 assert.equal(ratio.toFixed(9),'0.349787193');
 assert.equal(k.toFixed(9),'1.350212807');
 assert.equal((Math.SQRT2*Ic*1.35).toFixed(2),'61.72');
 assert.equal(Ish.toFixed(2),'61.73');
 assert.equal(force.toFixed(6),'447.134762');
 assert.equal(Math.round(force),447);
 for(const value of [Xt,Ic,Ish,force])assert.ok(bank[5].solution.includes(value.toFixed(6)),value.toFixed(6));
});

test('Spring A questions 7–8 · independent numeric checkpoints',()=>{
 const hours=[6*312,9*312,9*312,24*52],S=[3,10,1.5,.5],I=10000/(Math.sqrt(3)*24);
 assert.equal(hours.reduce((a,b)=>a+b),8736);
 const sumSquares=hours.reduce((v,h,i)=>v+S[i]**2*h,0),W=hours.reduce((v,h,i)=>v+S[i]*h,0);
 const T=sumSquares/Math.max(...S)**2;
 assert.equal(sumSquares,304278);
 assert.equal(T.toFixed(2),'3042.78');
 const A=Math.sqrt(3*I**2*100*(1/34)*T*.64/(13*1050));
 assert.equal(A.toFixed(1),'269.9');
 assert.equal((I/A).toFixed(3),'0.891');
 assert.equal(W,38532);assert.equal(W*1000*.64,24660480);assert.equal(W/10,3853.2);
 const written=kelvinLines.join('\n');
 for(const value of [I.toFixed(2),T.toFixed(2),A.toFixed(2),(I/A).toFixed(3),W,W*1000*.64,W/10,15*1050])
  assert.ok(written.includes(String(value)),String(value));
 assert.equal(15*1050*(300-240),945000);
 const min=5000*Math.sqrt(3)/76;
 assert.equal(min.toFixed(2),'113.95');
 assert.equal((76*95/5000)**2<3,true);assert.equal((76*120/5000)**2>=3,true);
 assert.equal(Math.max(25,70,35,25),70);
});

test('Spring A Q2 · recorded total line current and equivalent impedances stay together',async()=>{
 const {rows,sections}=await import('../assets/podcast/s26/energy-a.mjs');
 const cue=id=>rows.find(r=>r[1]===id);
 const eq=[...bank[1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 const expression=id=>{const [lo,hi=lo]=cue(id)[4].split(':').map(Number);return eq.slice(lo,hi+1).join(' ')};
 assert.deepEqual(sections.map(([key])=>cue(key)[0]),[0,108.73,372.43,725.32,891.18,948.45]);
 const printed=String.raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
 for(const key of ['locate','formula','terms','which-i','once','cos','sin']){
   assert.equal(cue(key)[5].page,6);
   assert.equal(expression(key),printed);
 }
 assert.match(expression('total-i'),/435\.4714/);
 assert.ok(expression('r').includes(String.raw`\frac{R_1}{4}`));
 assert.ok(expression('x').includes(String.raw`\frac{X_1}{4}`));
 assert.match(expression('close'),/435\.4714.*0\.00457075.*cos.*0\.002875.*sin/);
 assert.match(expression('result'),/1\.02/);
 assert.ok(cue('close')[0]<cue('drop')[0]&&cue('drop')[0]<cue('result')[0]);
 const {draw}=await import('../assets/podcast/s26/energy-a.mjs');
 const at=t=>rows.findLast(row=>row[0]<=t)[1];
 assert.equal(at(846.8),'r-choice');
 assert.equal(at(849),'r-voltage');
 assert.equal(at(851),'r-power');
 assert.match(expression('r-choice'),/RC.*ln.*=-t.*U_C=U_0.*e\^\{-t\/\(RC\)\}/);
 assert.match(expression('r-voltage'),/180000.*132\.629.*23\.8732.*565\.685.*45\.82.*50/);
 assert.match(expression('r-power'),/P_R=U_.*I_R.*400\^2.*180000.*0\.89/);
 assert.match(draw('r-voltage',0,[]),/45\.82 V/);
 assert.match(draw('r-power',1,[]),/400 V.*180 kΩ.*0\.89 W/);
 assert.equal((400**2/180000).toFixed(2),'0.89');
 assert.ok(rows.every(row=>row[1]!=='full-pq'));
});

test('Road lighting · revised audio, reference lines, minimum and neutral projection', async()=>{
 const {rows}=await import('../assets/podcast/s26/road-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const q='2026-spring-a-1',at=s=>rows.findLast(row=>row[0]<=s);
 assert.equal(catalog.examLessons.find(e=>e.id===q).revision,3);
 for(const [time,id] of [[809.99,'answer-a'],[810,'ask-b'],[1031,'in'],[1135,'iz'],[1180.62,'branches'],[1180.63,'uniform'],[1202,'distance2'],[1227,'sum-distance'],[1232,'power-distance'],[1292,'fmin'],[1305,'choose'],[1324,'balanced-pct'],[1328,'unbalanced'],[1384,'neutral'],[1434,'answer-b'],[1435.63,'ask-c'],[1693,'summary'],[1806,'end']])assert.equal(at(time)[1],id);
 const formulas=[...bank[0].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 for(const [phase,expected] of Object.entries({'ib-val':'3.29466',threshold:'6.593','sum-distance':'3150','power-distance':'315000',fmin:'1.6972',choose:'2.5','balanced-pct':'1.36',neutral:'0.586','phase-percent':'1.75',correct25:'24.57'})){
  const f=rows.find(row=>row[1]===phase)[4].split(':').at(-1);
  assert.ok(formulas[Number(f)].includes(expected),phase);
 }
 const original=String.raw`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`;
 assert.equal(formulas[Number(at(1181)[4])],original);
 assert.equal(bookletStep(q,'insert-u').page,7);
 assert.equal(bookletStep(q,'insert-u').tex,original);
 const U=400/Math.sqrt(3),pf=.92,phi=Math.acos(pf),lamp=100/U/pf;
 assert.equal((7*lamp).toFixed(2),'3.29');
 const lamps=Array.from({length:20},(_,i)=>i);
 const distance=lamps.reduce((total,i)=>total+15*(i+1),0);
 const moment=lamps.reduce((total,i)=>total+15*100*(20-i),0);
 assert.equal(distance,3150);
 assert.equal(moment,100*distance);
 assert.equal((100/58/(2*400**2)*moment).toFixed(4),'1.6972');
 for(const [a,balanced,pct] of [[1.5,'2.26','2.91'],[2.5,'1.36','1.75']]){
  const r=300/(58*a);
  assert.equal((100*moment/(58*a*400**2)).toFixed(2),balanced);
  const drop=lamps.map(n=>lamps.reduce((sum,j)=>{
   const d=lamp*r*(Math.min(j,n)+1)/20;
   return sum+d*(Math.cos((n-j)*2*Math.PI/3-phi)+(j%3===n%3?pf:0));
  },0));
  assert.equal(drop.indexOf(Math.max(...drop)),19);
  assert.equal((drop[19]*100/U).toFixed(2),pct);
 }
});

test('Spring A Q7 · the player uses the full printed equations from the written solution',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {rows,originalLines}=await import('../assets/podcast/s26/kelvin-a.mjs');
 const id='2026-spring-a-7',r=String.raw;
 const printed=[
  ['current',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
  ['equivalent',20,r`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`],
  ['kelvin-calc',20,r`A=\sqrt{\frac{3\cdot I_{\max}^2\cdot100\cdot\rho\cdot T_{\max}\cdot M}{K\%\cdot x}}`],
  ['density',20,r`j_{ec}=\frac{I_{\max}}{A}`],
  ['active',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`],
  ['tv',20,r`T_V=\frac{W_{ya}}{P_{\max}}`],
  ['loss-square',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`],
  ['energy-day',20,r`W_{ya}=\sum P_i\cdot t_i`],
  ['rho',6,r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`]
 ];
 for(const [phase,page,tex] of printed){
  assert.ok(rows.some(row=>row[1]===phase),phase);
  const ref=bookletStep(id,phase);
  assert.equal(ref?.page,page,phase);
  assert.equal(ref.tex,tex,phase);
  assert.ok(originalLines.has(kelvinLines.indexOf(tex)),tex);
 }
 for(const [,phase,title,caption,source,page] of rows){
  assert.doesNotMatch([title,caption,source].join(' '),/\b0\.13\b/,phase);
  const ref=bookletStep(id,phase);
  if(!ref)continue;
  assert.equal(Number(page?.page??page),ref.page,phase);
  assert.ok(kelvinLines.includes(ref.tex),phase);
  assert.doesNotMatch(ref.detail,/\b0\.13\b/);
  if(!source)continue;
  assert.match(source,/^\d+(:\d+)?$/,phase);
  const index=Number(source.split(':')[0]);
  if(originalLines.has(index))assert.equal(kelvinLines[index],ref.tex,phase);
 }
});

test('Spring A Q7 · Kelvin result and section transitions follow the edited recording',async()=>{
 const {rows,draw}=await import('../assets/podcast/s26/kelvin-a.mjs');
 const id='2026-spring-a-7',at=t=>rows.findLast(row=>row[0]<=t);
 assert.equal(catalog.examLessons.find(e=>e.id===id).revision,3);
 const mp4=readFileSync(file('audio/exams/'+id+'.m4a'));
 const header=mp4.indexOf('mvhd');
 assert.ok(header>0&&header<mp4.indexOf('mdat'));
 const seconds=mp4.readUInt32BE(header+20)/mp4.readUInt32BE(header+16);
 assert.ok(Math.abs(seconds-kelvinSeconds)<.05);
 assert.equal(at(443.2)[1],'hours-total');
 assert.equal(at(525.3)[1],'kelvin-min');
 const frame=t=>{
  const [,key,title,caption,source]=at(t);
  const [lo,hi=lo]=source?source.split(':').map(Number):[];
  const math=Number.isInteger(lo)?kelvinLines.slice(lo,hi+1).join(''):source;
  return [title,caption,math,draw(key,60,['paper.webp'])].join(' ');
 };
 assert.doesNotMatch(frame(922.6),/269\.9/);
 assert.match(frame(922.8),/269\.9/);
 assert.doesNotMatch(frame(922.8),/0\.891/);
 // The four cuts shift the peak utilisation time, installation cost and closing cues.
 for(const [key,time] of [['tv',1221.1],['ask-c',1276.5],['end',1530.2]]){
  const cue=rows.find(row=>row[1]===key);
  assert.ok(cue&&Math.abs(cue[0]-time)<1.5,key);
 }
});

test('Spring A Q6 · the player covers the shared work and pairs each original with its printed page',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {rows,originalLines}=await import('../assets/podcast/s26/short-a.mjs');
 const lines=Array.from(bank[5].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
 const pages={1:20,18:12,22:12,26:11,30:12,33:12,37:12,41:12,44:12,53:11,58:8,63:13,67:13,74:8,83:11,93:13,99:14};
 const covered=new Set(),printed=new Set();
 assert.deepEqual([...originalLines],Object.keys(pages).map(Number));
 for(const [,phase,,,range,page] of rows){
  const ref=bookletStep('2026-spring-a-6',phase);
  if(ref){
   assert.equal(ref.page,Number(page),phase);
   assert.equal(pages[lines.indexOf(ref.tex)],ref.page,phase);
   printed.add(ref.tex);
  }
  if(!range)continue;
  assert.match(range,/^\d+(:\d+)?$/,phase);
  const [start,end=start]=range.split(':').map(Number);
  if(originalLines.has(start))assert.equal(ref?.tex,lines[start],phase);
  for(let i=start;i<=end;i++)covered.add(i);
 }
 assert.equal(printed.size,14);
 assert.deepEqual([...covered].sort((a,b)=>a-b),lines.map((_,i)=>i));
});

test('Spring A Q4 · printed equations and every line of the shared solution follow the narration',async()=>{
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const {rows,originalLines}=await import('../assets/podcast/s26/earth-coil-a.mjs');
 const id='2026-spring-a-4';
 const lines=Array.from(bank[3].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
 assert.equal(lines.length,81);
 const pages={0:22,8:22,15:3,23:3,28:3,34:22,37:22,57:22,60:22,66:3,69:22,74:22};
 const covered=new Set(),printed=new Set();
 assert.deepEqual([...originalLines],Object.keys(pages).map(Number));
 for(const [,phase,,,range,page] of rows){
  const ref=bookletStep(id,phase);
  if(ref){
   assert.equal(ref.page,Number(page?.page??page),phase);
   assert.equal(pages[lines.indexOf(ref.tex)],ref.page,phase);
   printed.add(ref.tex);
  }
  if(!range)continue;
  assert.match(range,/^\d+(:\d+)?$/,phase);
  const [start,end=start]=range.split(':').map(Number);
  assert.ok(start<=end&&end<lines.length,phase);
  if(originalLines.has(start))assert.equal(ref?.tex,lines[start],phase);
  for(let i=start;i<=end;i++)covered.add(i);
 }
 assert.deepEqual(printed,new Set([...originalLines].map(i=>lines[i])));
 assert.deepEqual([...covered].sort((a,b)=>a-b),lines.map((_,i)=>i));
 assert.equal(bookletStep(id,'inductance-law').tex,String.raw`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`);
 assert.equal(lines[69],lines[74]);
});

test('Spring A Q4 · L2 fault phasors and inductive residual agree with the printed coil calculation',()=>{
 const lines=Array.from(bank[3].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
 const U=36000/Math.sqrt(3),omega=2*Math.PI*50,B=omega*.16e-6*(20+20+20);
 const E=[0,-120,120].map(d=>[U*Math.cos(d*Math.PI/180),U*Math.sin(d*Math.PI/180)]);
 const phaseToGround=E.map(([x,y])=>[x-E[1][0],y-E[1][1]]);
 const angle=([x,y])=>Math.atan2(y,x)*180/Math.PI;
 const currents=phaseToGround.map(([x,y])=>[-B*y,B*x]); // jB times the phase-to-ground voltage
 assert.deepEqual(phaseToGround.map(v=>Math.round(Math.hypot(...v))),[36000,0,36000]);
 for(const [i,volts,amps] of [[0,30,120],[2,90,180]]){
  assert.equal(Math.round(angle(phaseToGround[i])),volts);
  assert.equal(Math.round(angle(currents[i])),amps);
 }
 const fault=currents.reduce(([x,y],[r,s])=>[x-r,y-s],[0,0]);
 const Ik=Math.hypot(...fault),IL=Ik+10,L=U/(omega*IL);
 assert.equal(Math.round(angle(fault)),-30);
 assert.ok(Math.abs(Ik-3*B*U)<1e-10);
 const recovered=U/(omega*L);
 const residual=fault.map(x=>x-recovered*x/Ik);
 assert.ok(Math.abs(Math.hypot(...residual)-10)<1e-10);
 assert.equal(Math.round(angle(residual)),150);
 assert.match(lines[56],/188\.05.*-30/);
 for(const [line,value,places] of [[10,B,12],[14,1/B,6],[36,B*U,6],[39,Math.hypot(...currents[0]),6],[54,fault[0],6],[54,-fault[1],6],[59,Ik,6],[65,IL,6],[71,L,9],[73,1000*L,0],[78,IL,6]]){
  assert.ok(lines[line].includes(value.toFixed(places)),lines[line]);
 }
});
