// The source, impedances and reference directions are identical in the two
// papers. Reuse matching drawings, but never their clocks, scans or answers.
import {draw as shared,rows as regularRows} from '../a25/q5.mjs?v=star5';
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const colors=[pink,gold,sky],indices=['₁','₂','₃'],panel='#18374f';
const deg=Math.PI/180,u=400/Math.sqrt(3);
const inputs=[[2.5,3.5],[.75,1.6],[5.5,-6.3]];
const branches=inputs.map(([r,x],i)=>{
 const theta=[0,-120,120][i],phi=Math.atan2(x,r);
 const abs=u/Math.hypot(r,x),a=theta*deg-phi;
 return {theta,phi,re:abs*Math.cos(a),im:abs*Math.sin(a),
  p:u*abs*Math.cos(phi)/1000,q:u*abs*Math.sin(phi)/1000};
});
const sum=key=>branches.reduce((s,b)=>s+b[key],0);
const decimal=(n,k=3)=>n.toFixed(k).replace('-','−');
const rectangular=(name,re,im)=>name+' ≈ '+decimal(re)+(im<0?' − j':' + j')+decimal(Math.abs(im))+' A';
const foot=(s,c=mint)=>box(9,366,702,58,panel)+text(360,406,s,c,31);
const dash='stroke-dasharray="7 8"';

// The line voltage is a difference between two tips. The phase
// voltage starts at N. They share a scale, not their origin.
function supply(t,id){
 const x=334,y=213,r=191,h=r*Math.sqrt(3)/2,X=x-r/2;
 let s=path('M'+X+' '+(y-h)+'H141V'+(y+h)+'H'+X,dim,3,dash)
  +arrow(141,y-h,141,y+h,mint,t)
  +text(74,193,'U₂₃',mint,33)+text(74,237,'400 V',mint,30);
 for(const [i,{theta}] of branches.entries()){
  const a=theta*deg,c=colors[i];
  s+=arrow(x,y,x+r*Math.cos(a),y-r*Math.sin(a),c,i===0?t:60,i===0 ? .65 : 0)
   +text([560,288,288][i],[224,395,56][i],'L'+(i+1),c,30);
 }
 return s+dot(x,y,pale,7)+text(x+10,y+41,'N',pale,31)
  +text(497,158,'U₁ '+(id==='phase'?'≈ '+u.toFixed(2):'= ?')+' V',pink,33);
}

// Unit directions: turning the voltage direction through minus the
// impedance angle gives the direction of that branch's current.
function branch(t,i,show){
 const {theta,phi,re,im}=branches[i],x=189,y=181,c=colors[i],n=indices[i];
 const point=(r,ang)=>[x+r*Math.cos(ang),y-r*Math.sin(ang)];
 const start=theta*deg,end=start-phi*lerp(t,.15,1.35);
 const angle=point(83,start).join(' ')+' A83 83 0 0 '+(phi>0?1:0)+' '+point(83,end).join(' ');
 return line(12,y,363,y,dim,2)+line(x,15,x,349,dim,2)
  +path('M'+angle,mint,5)
  +arrow(x,y,...point(157,start),pale)
  +arrow(x,y,...point(144,end),c,t*2)
  +dot(x,y,mint,7)
  +text(535,56,'כיווני המתח והזרם',pale,31)
  +text(535,127,'∠U'+n+' = '+decimal(theta,0)+'°',pale,35)
  +text(535,204,i===2?'הזרם מקדים':'הזרם מפגר',c,31)
  +text(535,264,'∠I'+n+' = '+decimal(theta,0)+'° − φ'+'ABC'[i],c,28)
  +foot(show?rectangular('I'+n,re,im):'I'+n+' = ?',c);
}

function currents(t){
 return branches.map(({re,im},i)=>{
  const x=212,y=57+116*i,k=1.35,c=colors[i];
  return line(22,y,275,y,dim,2)+line(x,y-37,x,y+71,dim,2)
   +arrow(x,y,x+k*re,y-k*im,c,t,i*.47)+dot(x,y,pale,5)
   +text(495,y+19,rectangular('I'+indices[i],re,im),c,29);
 }).join('')+foot('Iₙ = I₁ + I₂ + I₃');
}

function components(t,id){
 const re=sum('re'),im=sum('im'),x=606,y=107,X=x+3.35*re,Y=y-3.35*im;
 const direction=Math.atan2(im,re)/deg;
 const answer=id==='result'?'Iₙ ≈ '+Math.hypot(re,im).toFixed(2)+' ∠ '+decimal(direction,2)+'° A'
  :id==='magnitude'?'|Iₙ| ≈ '+Math.hypot(re,im).toFixed(2)+' A':rectangular('Iₙ',re,im);
 const right='M'+(X+17)+' '+y+'v17h-17';
 return line(45,y,687,y,dim,3)+line(x,34,x,302,dim,3)
  +arrow(x,y,X,y,sky,t*1.6)+arrow(X,y,X,Y,gold,t*1.6,1)
  +path(right,pale,3)+arrow(x,y,X,Y,mint,t*1.6,2)+dot(x,y,pale,7)
  +text((x+X)/2,71,decimal(re)+' A',sky,34)+text(93,Y+49,decimal(im)+' A',gold,32)
  +text(391,231,'Iₙ',mint,38)
  +foot(answer);
}

// Reflect the tip in the real axis. The real coordinate never moves.
function reflect(t,id){
 const i=id==='conj'?0:1,generic=id==='conjugate'||id==='flip';
 const {re,im}=branches[i],name=generic?'I':'I'+indices[i],x=i?581:234,y=213;
 const k=i?3.5:2.65,X=x+re*k,Y=y-im*k,c=generic?sky:colors[i];
 const top=i?45:408,bottom=i?408:45;
 return line(35,y,681,y,dim,3)+line(x,77,x,353,dim,3)
  +text(645,191,'Re',pale,27)+text(x+(i?42:-42),100,'Im',pale,27)
  +line(X,Y,X,2*y-Y,dim,4,dash)+dot(X,y,pale,6)
  +arrow(x,y,X,Y,c)+arrow(x,y,X,Y+2*(y-Y)*lerp(t,.18,1.6),mint,t*2)
  +text(360,top,generic?'I = a + jb':rectangular(name,re,im),c,32)
  +text(360,bottom,generic?'I* = a − jb':rectangular(name+'*',re,-im),mint,32);
}

// Waterfall bars put every contribution at the previous tip. The
// capacitive branch shortens the reactive sum instead of lengthening it.
function contributions(t,id){
 const key=id==='preSum'||id==='totals'?'p':'q';
 const show=id==='totals'||id==='reactiveTotal',unit=key==='p'?'kW':'kvar';
 const scale=617/(key==='p'?sum(key):sum(key)-branches[2].q);
 let x=45,s='';
 branches.forEach((b,i)=>{
  const c=colors[i],y=80+104*i,X=x+scale*b[key];
  s+=text(360,y-34,key.toUpperCase()+indices[i]+' ≈ '+decimal(b[key],4)+' '+unit,c,33)
   +line(45,y,674,y,panel,14)
   +arrow(x,y,X,y,c,t*1.7,i*1.03,11)
   +dot(x,y,c,6);
  if(i!==2)s+=line(X,y+16,X,y+86,dim,3,dash);
  x=X;
 });
 return s+line(45,338,x,338,mint,5)+dot(x,338,mint,7)
  +foot(key.toUpperCase()+'Σ '+(show?'≈ '+decimal(sum(key),5):'= ?')+' '+unit);
}

function factor(t,id){
 const p=sum('p'),q=sum('q'),s=Math.hypot(p,q),x=53,y=327,k=7.3,X=x+p*k,Y=y-q*k;
 const angle=Math.atan2(q,p);
 return arrow(x,y,X,y,sky,t*2)+arrow(X,y,X,Y,gold,t*2,.6)+arrow(x,y,X,Y,mint,t*2,1.25)
  +path('M'+(x+58)+' '+y+'A58 58 0 0 0 '+(x+58*Math.cos(angle))+' '+(y-58*Math.sin(angle)),pale,4)
  +text(140,297,'φ',pale,32)+text(143,91,'|S|',mint,35)
  +text(137,376,'P',sky,35)+text(268,206,'Q',gold,35)
  +text(504,87,'P ≈ '+p.toFixed(5)+' kW',sky,32)
  +text(504,151,'|S| ≈ '+s.toFixed(5)+' kVA',mint,32)
  +line(342,188,671,188,dim,3)
  +text(504,258,'cos φ ≈ '+(p/s).toFixed(3),pale,39)
  +(id==='lag'?text(504,337,'מקדם הספק מפגר',gold,33):'');
}

// Limit reuse to illustration states. A future change in the other
// questionnaire cannot accidentally substitute its paper or question.
const sharedIds=new Set(regularRows.filter(row=>[
 'impedance','branch','vectors','currents','quadrant','keypad','power','compare'
].includes(row[6])).map(row=>row[1]));
const aliases={
 ohm:'degreesC',addition:'sum',angle:'atan',quadrant:'third',angleValue:'angle',
 powerSum:'powerlaw',apparentPower:'apparent',level1:'v1',level2:'v2',levels:'v3',check:'close'
};
export function starVectors(t,id){
 const index=['one','two','three','i1','i2','i3'].indexOf(id);
 if(id==='currents')return currents(t);
 if(index>=0)return branch(t,index%3,index>2);
 if(['lineLaw','isolate','phaseIn','phase'].includes(id))return supply(t,id);
 if(['rect','pythagoras','magnitude','result'].includes(id))return components(t,id);
 if(['conjugate','flip','conj','real','voltage'].includes(id))return reflect(t,id);
 if(['preSum','totals','qSum','reactiveTotal'].includes(id))return contributions(t,id);
 if(['pf','lag'].includes(id))return factor(t,id);
 const key=aliases[id]??id;
 if(!sharedIds.has(key))throw Error('Unknown star vector state '+id);
 return shared(key,t,[]);
}
