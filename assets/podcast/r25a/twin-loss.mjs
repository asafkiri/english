// 97162 · אביב א׳ 2025 · שאלה 6. The cue selects the known quantities.
// Only the geometry depends on playback time, so pausing cannot reveal a result.
import {arrow,box,dim,dot,flow,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#18374f',dash='stroke-dasharray="8 9"';
const header=title=>text(360,39,title,pale,31);
const footer=(title,c=pale)=>box(9,366,702,57,panel)+text(360,405,title,c,30);
const sub=s=>'<tspan baseline-shift="-22%" font-size="74%">'+s+'</tspan>';
const textLine=(x,y,s,c)=>text(x,y,s,c,30);
const sweep=(t,d=0,span=1.5)=>{
 const f=lerp(t,d,span);
 return f*f*(3-2*f);
};

// Work in kW, kvar and kVA. Retain the phasor sum for the first secondary.
// The dashed triangle always denotes the reference, never a second load.
const [p1,q1]=[[350,.75],[330,.79],[450,.93]].reduce(([p,q],[i,pf])=>{
 const s=Math.sqrt(3)*.4*i;
 return [p+s*pf,q+s*Math.sin(Math.acos(pf))];
},[0,0]);
const transformers=[[1600,.054,15.4,Math.hypot(p1,q1)/1600],[800,.074,10.2,.6]]
 .map(([sn,u,p,b])=>({sn,s:sn*u,p,q:Math.sqrt((sn*u)**2-p**2),b}));
const loadP=p1+480*.9,loadQ=q1+480*Math.sin(Math.acos(.9));
const pin=transformers.reduce((total,m)=>total+m.p*m.b**2,loadP);
const qin=transformers.reduce((total,m)=>total+m.q*m.b**2,loadQ);
const targetAngle=Math.acos(.94);

// Symbolic, similar right triangles show which side becomes each power.
// The scale changes on all three sides, preserving their ratio.
function similar(t,id){
 const ohm=['impedance','rValues','react'].includes(id),pct=id==='percent'||id==='ua';
 const scale=id==='scale',ratedI=id==='ratedI';
 const findQ=['react','percent','nom'].includes(id),findP=['ua','rValues','lossLaw'].includes(id);
 const labels=ohm?['R','X','|Z|']:pct?['U'+sub('a%'),'U'+sub('r%'),'U'+sub('k%')]:['ΔP','ΔQ','|ΔS|'];
 const details=ohm?['התנגדות','היגב דליפה','גודל העכבה']:
  pct?['רכיב התנגדותי','רכיב היגבי','מתח הקצר']:
  ['הפסד בנחושת','הספק היגבי','גודל ההספק הטורי'];
 const x=50,y=300,k=scale ? 1-.44*sweep(t,0,1.7) : ratedI ? .56+.44*sweep(t,0,2.2) : 1,X=x+204*k,Y=y-207*k;
 let s=header(ohm?'משולש העכבה למופע':pct?'מרכיבי מתח הקצר באחוזים':scale||id==='lossLaw'?'הענף הטורי בעומס':'הענף הטורי בזרם נקוב');
 const trace=id==='impedance'||id==='rated',draw=trace?t:60;
 if(trace||scale||ratedI)s+=path(ratedI?'M50 300h114.24V184.08Z':'M50 300h204V93Z',dim,3,dash);
 s+=arrow(x,y,X,y,sky,findP?t:draw)+arrow(x,y,X,Y,mint,draw,.45)
   +path('M'+(X-18)+' '+y+'v-18h18',pale,3)
   +textLine((x+X)/2,341,labels[0],sky)+textLine((x+X)/2-35,(y+Y)/2-18,labels[2],mint)
   +textLine(X+53,(y+Y)/2+8,labels[1],gold);
 if(findQ)s+=line(X,y,X,Y,dim,4,dash);
 s+=arrow(X,y,X,Y,gold,findQ?t:draw,trace ? .9 : 0);
 for(const [i,c] of [sky,gold,mint].entries()){
  const v=82+93*i;
  s+=box(378,v,323,70,panel,(findQ&&i===1)||(findP&&i===0)?c:'none')
   +box(684,v+10,6,50,c)+text(530,v+45,details[i],c,29);
 }
 return s+footer(id==='ua'?'הרכיב הפעיל נמצא על הציר האופקי':
  id==='rValues'?'מוצאים את ההתנגדות באוהם':
  id==='lossLaw'?'ההפסד בנחושת הוא הרכיב הפעיל':
  id==='react'?'מוצאים את ההיגב בעזרת פיתגורס':ohm?'שני הרכיבים ניצבים זה לזה':scale?'× β²':ratedI?'× 3Iₙ²':pct?'מוצאים את הניצב החסר בעזרת פיתגורס':
  findQ?'ההספק ההיגבי הוא הניצב החסר':'היתר מייצג את גודל ההספק בענף הטורי',scale?mint:pale);
}

function square(t,id){
 const first=id==='ratio',b=first?transformers[0].b:.6;
 const x=84,y=314,w=235,s=w*(1-(1-b)*sweep(t,0,1.85));
 return header(first?'שנאי 1 · מקדם ההעמסה':'הפסדי הנחושת בעומס חלקי')
  +box(x,y-w,w,w,'none',dim,0)
  +box(x,y-s,s,s,'#214e61',mint,0)
  +line(x,y+8,x+s,y+8,sky,6)+line(x-8,y,x-8,y-s,sky,6)
  +textLine(x+s/2,y+44,'β',sky)+textLine(x-39,y-s/2+10,'β',sky)
  +text(x+s/2,y-s/2+10,'β²',mint,35)
  +textLine(517,119,'זרם יחסי',sky)
  +text(517,169,first?'β₁ ≈ '+b.toFixed(6):'β',sky,34)
  +textLine(517,245,'הפסד יחסי',mint)
  +text(517,293,first?'β₁² ≈ '+(b*b).toFixed(6):'β²',mint,34)
  +footer('המסגרת מייצגת עומס נקוב · השטח מייצג הפסד');
}

// Use the actual R:X ratio of each machine. As the load changes, a moving
// tip follows the same ray. The dashed outline keeps the rated size visible.
function machine(t,id){
 const pct=id.startsWith('percent'),partial=id[0]==='l';
 const i=(pct?id.at(-1):id[1])-1,{sn,s,p,q,b}=transformers[i];
 const knownQ=pct||id.length===2;
 const x=113,y=311,h=238,w=h*p/q;
 const k=partial?1-(1-b*b)*sweep(t,0,1.55):1,X=x+w*k,Y=y-h*k;
 const stage=pct?'מתח הקצר באחוזים':partial?'בעומס בפועל':'בזרם נקוב';
 let out=header('שנאי '+(i+1)+' · '+stage);
 if(partial)out+=path('M'+x+' '+y+'h'+w+'v-'+h+'Z',dim,3,dash);
 const a=partial?b*b:1;
 const labels=pct?['U'+sub('k%'),'U'+sub('a%'),'U'+sub('r%')]:['|ΔS|','ΔP','ΔQ'];
 const values=pct?[
  labels[0]+' = '+(100*s/sn).toFixed(1),
  labels[1]+' = '+(100*p/sn).toFixed(i===0?4:3),
  labels[2]+' ≈ '+(100*q/sn).toFixed(6)
 ]:[
  partial?(i===0?'β² ≈ '+a.toFixed(6):'β² = 0.36'):'|ΔS| = '+s.toFixed(1)+' kVA',
  (partial&&i===0?'ΔP ≈ ':'ΔP = ')+(p*a).toFixed(!partial?1:i===0?5:3)+' kW',
  knownQ?'ΔQ ≈ '+(q*a).toFixed(5)+' kvar':'ΔQ = ?'
 ];
 out+=line(x,y,X,y,sky,6)+line(x,y,X,Y,mint,4)
  +line(X,y,X,Y,knownQ?gold:dim,4,knownQ?'':dash)
  +dot(X,Y,mint,6)
  +textLine(x+w/2,350,labels[1],sky)
  +textLine(x+w+56,y-k*h/2+8,labels[2],gold)
  +textLine(x-48,y-k*h/2+8,labels[0],mint);
 if(!partial){
  const f=sweep(t);
  out+=dot(knownQ?X:x+w*f,y-h*f,knownQ?gold:mint,8);
 }
 for(const [j,c] of [mint,sky,gold].entries()){
  const top=65+98*j;
  out+=box(297,top,409,82,panel)+text(502,top+52,values[j],c,31);
 }
 return out+footer(pct?'הניצב האנכי מייצג את הרכיב ההיגבי':partial?'קו מקווקו בעומס נקוב · קו מלא בעומס הנתון':
  knownQ?'ההספק הפעיל וההיגבי ניצבים זה לזה':'חישבנו את היתר · הפסד הנחושת נתון');
}

function sum(t,id){
 const reactive=id==='qin';
 const c=reactive?gold:sky,unit=reactive?'kvar':'kW',field=reactive?'q':'p';
 const v=[reactive?loadQ:loadP,...transformers.map(m=>m[field]*m.b**2)];
 let s=header(reactive?'הספק היגבי בכניסה':'הספק פעיל בכניסה');
 for(const [i,name] of ['העומסים','שנאי 1','שנאי 2'].entries()){
  const y=111+91*i;
  s+=box(372,y-36,331,72,panel)+text(627,y+10,name,pale,27)
    +text(471,y+10,v[i].toFixed(5),c,28)
    +flow('M372 '+y+'H309V202',t,c);
 }
 s+=flow('M309 202H253',t,c)+arrow(305,202,256,202,c)+dot(309,202,c,7)
   +box(17,131,236,142,panel,c)+textLine(135,181,reactive?'Q':'P',c)
   +textLine(135,235,id==='sum'?'?':(reactive?qin:pin).toFixed(4),pale);
 return s+footer(unit,c);
}

export function loss(t,id){
 if(id==='beta'||id==='ratio')return square(t,id);
 if(/^(?:n[12]s?|l[12]p?|percent[12])$/.test(id))return machine(t,id);
 if(['sum','pin','qin'].includes(id))return sum(t,id);
 if(id==='hyp'||id==='sin')return compensation(t,id);
 return similar(t,id);
}

// The bank is on the common HV bus. For a fixed horizontal leg, the
// vertical difference between the old tip and the new tip is the bank.
export function compensation(t,id){
 const simple=id==='simple'||id==='approx',before=['hyp','sin','old','oldAngle'].includes(id);
 const p=simple?loadP:pin,q=simple?loadQ:qin,after=p*Math.tan(targetAngle);
 const showQc=['result','approx','verify'].includes(id);
 const showQ=['target','result','approx','verify'].includes(id);
 const x=35,y=310,X=404,w=X-x,top=y-w*q/p;
 const k=before?0:['qc','new','simple'].includes(id)?sweep(t,0,2.2):1,Y=top+k*w*(q-after)/p;
 const phi=Math.atan((y-Y)/w),r=82;
 let s=header(simple?'עומסים בלבד':'עומסים ורכיבי השנאים');
 if(!before)s+=path('M'+x+' '+y+'L'+X+' '+top+'V'+y,dim,4,dash)
   +line(X,top,X+34,top,dim,3)+line(X,Y,X+34,Y,dim,3);
 s+=arrow(x,y,X,y,sky)+arrow(X,y,X,Y,gold)
   +arrow(x,y,X,Y,mint,id==='hyp'?t:60)
   +path('M'+(X-18)+' '+y+'v-18h18',pale,3)
   +path('M'+(x+r)+' '+y+'A'+r+' '+r+' 0 0 0 '+(x+r*Math.cos(phi))+' '+(y-r*Math.sin(phi)),pale,4)
   +textLine(155,y-12,before?'φ₁':'φ₂',pale)
   +textLine(219,352,'P ≈ '+p.toFixed(3)+' kW',sky);
 if(before){
  s+=textLine(555,149,'Q',gold)+textLine(555,193,q.toFixed(3)+' kvar',gold)
    +textLine(554,259,'|S|',mint)+textLine(554,303,id==='hyp'?'?':Math.hypot(p,q).toFixed(3)+' kVA',mint);
 }else{
  if(Y>top+12)s+=arrow(X+34,top,X+34,Y,pink);
  s+=textLine(575,103,'Q'+sub('c'),pink)+text(575,149,showQc?(q-after).toFixed(2)+' kvar':'?',pink,32)
   +text(575,234,'מהרשת',gold,30)+textLine(575,280,showQ?after.toFixed(3)+' kvar':'Q₂',gold);
 }
 // Highlight the specific length (or angular arc) used at this cue.
 const f=sweep(t,0,1.8);
 if(id==='oldAngle'||id==='newAngle')s+=dot(x+r*Math.cos(f*phi),y-r*Math.sin(f*phi),pale,7);
 else if(id==='target'||id==='old')s+=dot(X,y-(y-Y)*f,gold,8);
 else if(id==='result'||id==='approx')s+=dot(X+34,top+(Y-top)*f,pink,8);
 else if(id==='verify'||id==='sin')s+=dot(x+w*f,y+(Y-y)*f,mint,8);
 const caption={
  oldAngle:'φ₁ ≈ '+(Math.atan(q/p)*180/Math.PI).toFixed(5)+'°',
  newAngle:'φ₂ ≈ '+(targetAngle*180/Math.PI).toFixed(5)+'°',
  verify:'|S₂| ≈ '+Math.hypot(p,after).toFixed(2)+' kVA     ·     cos φ₂ = 0.94',
  hyp:'מחפשים את אורך היתר',sin:'גודל ההספק המדומה נמדד בקו״א'
 }[id];
 return s+footer(caption||(before?'לפני חיבור הסוללה':'הבסיס נשאר קבוע · ההספק ההיגבי קטן'),caption?mint:pale);
}
