import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
const file=p=>new URL('../'+p,import.meta.url);
const bank=JSON.parse(readFileSync(file('content/exams/2026/spring-a.json')));
const catalog=JSON.parse(readFileSync(file('content/catalog.json')));
for(const [n,name,end] of [[1,'road-a',1930.69],[2,'energy-a',1014.577],[3,'network-a',911.499],[4,'earth-coil-a',745.291],[5,'transformers-a',954.39],[6,'short-a',1110.657],[7,'kelvin-a',1560.636],[8,'regulations-a',1178.296]]){
 test('Spring A 2026 · '+name,async()=>{
 const {rows,sections,marks,sizes,draw,quizzes,notes}=await import('../assets/podcast/s26/'+name+'.mjs');
 assert.equal(catalog.examLessons.filter(x=>x.id==='2026-spring-a-'+n).length,1);
 assert.ok(existsSync(file('audio/exams/2026-spring-a-'+n+'.m4a')));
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
 const i0=(400-405)/Math.sqrt(3)/(190/(57*50));
 assert.equal(i0.toFixed(2),'-43.30');
 const seg=[[A[0]+i0,A[1]]];for(const i of I)seg.push(seg.at(-1).map((v,k)=>v-i[k]));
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
 const Rt=15000*400**2/1600000**2*1000,Xt=Math.sqrt(6**2-Rt**2),Xb=.4+Xt,Rc=Rt+85/(57*6*150)*1000,Xc=Xb+.077*.085/6*1000;
 const Ib=1.1*400/(Math.sqrt(3)*Math.hypot(Rt,Xb)),Ic=1.1*400/(Math.sqrt(3)*Math.hypot(Rc,Xc)),Ish=Math.sqrt(2)*1.35*Ic;
 assert.equal(Ib.toFixed(2),'39.72');assert.equal(Ic.toFixed(2),'32.33');assert.equal(Ish.toFixed(2),'61.72');assert.equal(Math.round(1.76*Ish**2/15),447);
});

test('Spring A questions 7–8 · independent numeric checkpoints',()=>{
 const hours=[6*312,9*312,9*312,24*52],S=[3,10,1.5,.5],I=10000/(Math.sqrt(3)*24);
 assert.equal(hours.reduce((a,b)=>a+b),8736);
 const T=hours.reduce((v,h,i)=>v+h*(S[i]/10)**2,0),W=hours.reduce((v,h,i)=>v+h*S[i],0);
 assert.equal(T.toFixed(2),'3042.78');
 const A=Math.sqrt(3*I**2*T*.64/(34*.13*1050));
 assert.equal(A.toFixed(1),'269.9');
 assert.equal((I/A).toFixed(3),'0.891');
 assert.equal(W,38532);assert.equal(W*1000*.64,24660480);assert.equal(W/10,3853.2);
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
 assert.ok(rows.every(row=>row[1]!=='full-pq'));
});

test('Road lighting · revised audio, reference lines, minimum and neutral projection', async()=>{
 const {rows}=await import('../assets/podcast/s26/road-a.mjs');
 const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
 const q='2026-spring-a-1',at=s=>rows.findLast(row=>row[0]<=s);
 assert.equal(catalog.examLessons.find(e=>e.id===q).revision,2);
 for(const [time,id] of [[809.99,'answer-a'],[810,'ask-b'],[1031,'in'],[1135,'iz'],[1240,'root'],[1369,'pair1'],[1442,'choose'],[1508,'neutral'],[1557,'answer-b'],[1559.2,'ask-c'],[1812.4,'summary'],[1930,'end']])assert.equal(at(time)[1],id);
 const formulas=[...bank[0].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
 for(const [phase,expected] of Object.entries({'ib-val':'3.29466',threshold:'6.593',root:'sqrt3',w15:'4.31',w25:'2.59',w4:'1.62',choose:'1.36',neutral:'0.586','phase-percent':'1.75',correct25:'24.57'})){
  const f=rows.find(row=>row[1]===phase)[4];
  assert.ok(formulas[Number(f)].includes(expected),phase);
 }
 assert.equal(bookletStep(q,'v25').page,6);
 const U=400/Math.sqrt(3),pf=.92,phi=Math.acos(pf),lamp=100/U/pf;
 assert.equal((7*lamp).toFixed(2),'3.29');
 for(const [a,worst,balanced,pct] of [[1.5,'4.31','2.26','2.91'],[2.5,'2.59','1.36','1.75']]){
  const r=300/(58*a),full=Math.sqrt(3)*2000/(Math.sqrt(3)*400*pf)*r*pf;
  assert.equal((full/4).toFixed(2),worst);
  assert.equal((full/4*315/600).toFixed(2),balanced);
  const lamps=Array.from({length:20},(_,i)=>i);
  const drop=lamps.map(n=>lamps.reduce((sum,j)=>{
   const d=lamp*r*(Math.min(j,n)+1)/20;
   return sum+d*(Math.cos((n-j)*2*Math.PI/3-phi)+(j%3===n%3?pf:0));
  },0));
  assert.equal(drop.indexOf(Math.max(...drop)),19);
  assert.equal((drop[19]*100/U).toFixed(2),pct);
 }
});
