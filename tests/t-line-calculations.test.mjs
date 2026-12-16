import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const paper=new URL('../content/exams/2026/summer-a.json',import.meta.url);
const q=JSON.parse(readFileSync(paper,'utf8')).find(item=>item.number===4);
const plain=html=>html.replace(/<[^>]*>|\s/g,'').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1');
const [a,b,c,d]=q.solution.split('class="worked-part">').slice(1).map(plain);
const check=(text,part)=>assert.ok(text.includes(part),'Missing in the shared solution: '+part);

// Question 4, p. 5. Independent check using the ABCD matrix of a symmetric T.
// Use the specified conductivity and assume 50 Hz as in the shared solution.
const add=([x,y],[r,s])=>[x+r,y+s];
const scale=([x,y],n)=>[n*x,n*y];
const mul=([x,y],[r,s])=>[x*r-y*s,x*s+y*r];
const sub=(v,w)=>add(v,scale(w,-1));
const abs=v=>Math.hypot(...v);
const arg=([x,y])=>Math.atan2(y,x)*180/Math.PI;
const rect=([r,x],n=2)=>r.toFixed(n)+(x<0?'-j':'+j')+Math.abs(x).toFixed(n);
const polar=v=>abs(v).toFixed(2)+'∠'+arg(v).toFixed(2).replace('-','−')+'°';
const lengthKm=15,watts=10e6,volts=22000,pf=0.83;
const Z=[1000*lengthKm/(34*240),lengthKm*0.35],farads=lengthKm*0.25e-6;
const Y=[0,2*Math.PI*50*farads],ZY=mul(Z,Y);
const A=add([1,0],scale(ZY,0.5)),B=mul(Z,add([1,0],scale(ZY,0.25)));
const Vr=[volts/Math.sqrt(3),0];
function solve(leading){
  const inPhase=watts/(3*Vr[0]);
  const Ir=[inPhase,(leading?1:-1)*inPhase*Math.tan(Math.acos(pf))];
  const Vs=add(mul(A,Vr),mul(B,Ir)),Is=add(mul(Y,Vr),mul(A,Ir));
  const Ic=sub(Is,Ir),Vm=[Ic[1]/Y[1],-Ic[0]/Y[1]];
  const Ss=scale(mul(Vs,[Is[0],-Is[1]]),3);
  return {Ir,Vm,Ic,Is,Vs,Ss};
}
const {Ir,Vm,Ic,Is,Vs,Ss}=solve(false);

test('Q4 parameters use metres for R and kilometres for X and C, with the full C in the middle',()=>{
  assert.equal(q.page,5);
  for(const given of ['10MW','22kV','0.83','240','34','0.35Ω/km','0.25µF/km'])check(plain(q.prompt),given);
  check(a,Z[0].toFixed(3)+'\\,\\Omega');
  check(a,Z[1].toFixed(2)+'\\,\\Omega');
  check(a,(farads*1e6).toFixed(2)+'\\,\\muF');
  check(a,(Z[0]/2).toFixed(5)+'+j'+(Z[1]/2).toFixed(3)+'\\,\\Omega');
  check(a,'j'+Y[1].toFixed(8)+'\\,S');
});

test('Q4 inductive case uses full complex quantities and the angle between sending-end phasors',()=>{
  check(b,Vr[0].toFixed(2)+'\\,V');
  check(b,polar(Ir));
  for(const drop of [sub(Vm,Vr),sub(Vs,Vm)])check(b,rect(drop)+'\\,V');
  check(b,rect(Vm)+'\\,V');
  check(b,rect(Ic)+'\\,A');
  check(b,rect(Is)+'\\,A');
  check(b,polar(Is));
  check(b,rect(Vs)+'\\,V');
  check(b,rect(Vs).replace('+j','+')+'i');
  check(b,polar(Vs));
  check(b,(Math.sqrt(3)*abs(Vs)).toFixed(2)+'\\,V');
  check(b,arg(Ss).toFixed(4)+'^\\circ');
  check(b,(Ss[0]/abs(Ss)).toFixed(4)+'מפגר');
  assert.ok(abs(Is)<abs(Ir));
});

test('Q4 leading alternative reverses the load angle and raises the receiving-end voltage',()=>{
  const {Ir,Vm,Is,Vs,Ss}=solve(true);
  for(const current of [Ir,Is])check(b,rect(current)+'\\,A');
  for(const voltage of [Vm,Vs])check(b,rect(voltage)+'\\,V');
  check(b,(Math.sqrt(3)*abs(Vs)/1000).toFixed(2)+'\\,kV');
  check(b,abs(Is).toFixed(2)+'\\,A');
  check(b,(Ss[0]/abs(Ss)).toFixed(4));
  check(b,(abs(Ss)/1e6).toFixed(2)+'\\,MVA');
  assert.ok(Ss[1]<0&&abs(Vs)<abs(Vr));
});

test('Q4 voltage diagram uses the receiving line voltage as its angular reference',()=>{
  // Form Uab from Va and Vb, then rotate the whole diagram to put Ur on +x.
  const line=v=>scale(mul(sub(v,mul(v,[-0.5,-Math.sqrt(3)/2])),[Math.sqrt(3)/2,-0.5]),0.001);
  const [Ur,Um,Us]=[Vr,Vm,Vs].map(line);
  assert.ok(Math.abs(Ur[0]-22)<1e-10&&Math.abs(Ur[1])<1e-10);
  for(const phasor of [sub(Um,Ur),sub(Us,Um),Us])check(c,rect(phasor,3)+'\\,kV');
  check(c,polar(Us)+'kV');
});

test('Q4 apparent power and both halves of the real loss agree with the complex power balance',()=>{
  check(d,(abs(Ss)/1000).toFixed(0)+'\\,kVA');
  check(d,(abs(Ss)/1e6).toFixed(2)+'\\,MVA');
  check(d,'3('+rect(Vs)+')');
  check(d,'('+rect(scale(Ss,1e-6),3)+')\\,MVA');
  const loss=3*Z[0]/2*(abs(Is)**2+abs(Ir)**2);
  check(d,(loss/1000).toFixed(0)+'\\,kW');
  assert.ok(Math.abs(Ss[0]-watts-loss)<1e-6);
});
