// The plan uses one scale in both directions. Side elevations fit each
// triangle to the board without changing its aspect ratio or ray angle.
import {mint,sky,gold,pale,dim,text,box,dot,path,line,arrow,lerp} from '../s26/board.mjs';

const ink='#091827',tile='#17364d',muted='#a5c3d7',violet='#d2adff',poles=[sky,mint,violet];
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ring=(x,y,r,c,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const wash=(d,c,a)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
const fade=(s,a)=>`<g opacity="${a}">${s}</g>`;
const trace=(d,t,c,delay=0,span=.8,w=6)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,span)}"`);
const pulse=(x,y,t,c,r=29)=>ring(x,y,r+3*Math.sin(3*t),c);
const badge=(x,y,s,c)=>dot(x,y,c,21)+text(x,y+10,s,ink,29);
const strip=(y,s,c=pale)=>box(10,y-36,700,53,tile)+text(360,y,s,c,30);
const plate=(x,y,w,s,c=pale,size=29)=>box(x-w/2,y-35,w,49,ink)+text(x,y,s,c,size);
const arrowheads=(x,y,u,v,c)=>{
 const tip=(a,b,d)=>`<path transform="translate(${a} ${b}) rotate(${d})" d="M0 0L15 -8V8Z" fill="${c}"/>`;
 const d=Math.atan2(v-y,u-x)*180/Math.PI;
 return line(x,y,u,v,c,4)+tip(x,y,d)+tip(u,v,d+180);
};

// Two equal courts in the scan. Centre line x=210, 30 m = 336 units.
function field(){
 let s=box(42,47,336,336,'#103e43','#9cc9db',1);
 for(const y of [131,299]){
  s+=box(44,y-42,332,84,'#15484d','none',0)+ring(210,y,45,'#6ca69f')
   +path(`M42 ${y-71}a71 71 0 0 1 0 142M378 ${y-71}a71 71 0 0 0 0 142`,'#6ca69f',3);
 }
 return s+line(42,215,378,215,'#9cc9db',4)+line(210,47,210,383,'#6ca69f',3);
}
const atA=[22.5,7.5,7.5], atB=[15,Math.hypot(15,15),Math.hypot(15,30)];
const lampIntensity=60000/(2*Math.PI);
const readings=ds=>ds.map(r=>{
 const alpha=Math.atan(r/8),intensity=4*lampIntensity;
 return intensity*Math.cos(alpha)**3/8**2;
});
const valuesA=readings(atA),valuesB=readings(atB);
const total=values=>values.reduce((a,b)=>a+b,0);
function bar(x,y,length,k,c){
 return box(x,y,length,16,ink)+box(x,y,length*k,16,c);
}
function compare(t){
 return [valuesA,valuesB].map((v,i)=>{
  const y=130+128*i,c=i?gold:mint;
  return badge(472,y,i?'B':'A',c)+text(595,y+10,total(v).toFixed(2)+' lx',c,31)
   +bar(454,y+29,222,lerp(t,.25*i)*total(v)/total(valuesA),c);
 }).join('');
}
function contributions(b,t,id){
 const vs=b?valuesB:valuesA,done=['resultA','checkA','resultB'].includes(id);
 return vs.map((v,i)=>{
  const y=107+i*85,c=poles[i];
  return badge(469,y,i+1,c)+text(594,y+9,v.toFixed(3)+' lx',c,29)
   +bar(452,y+31,228,lerp(t,i*.17,.65)*v/Math.max(...vs),c);
 }).join('')+text(565,386,done?total(vs).toFixed(2)+' lx':'Σ',pale,36);
}

function plan(id,t){
 const far=['farStart','farR'].includes(id),near=['nearStart','nearR'].includes(id);
 const addA=['addA','sumA','resultA','checkA'].includes(id),addB=['addB','sumB','resultB'].includes(id);
 const forB=['top','square','root','r1','r2','root2','dist2','r3','root3','dist3','mistake'].includes(id);
 const compareBoth=['compare','recap','finish','bye'].includes(id),gap=id==='gap'||id==='spacing';
 const b=forB||addB,choice=['intro','summary','think'].includes(id)||compareBoth;
 const j=id==='r1'?0:['r3','root3','dist3'].includes(id)?2:1;
 const color=b?poles[j]:gold;
 const active=i=>addA||addB||gap||(far&&i===0)||(near&&i>0)||(forB&&i===j);
 // Keep the completed construction visible when moving to its numeric result.
 const elapsed=['sumA','sumB','resultA','resultB','checkA','root2','root3','dist2','dist3','farR','nearR'].includes(id)?t+1.6:t;
 const header=s=>text(565,56,s,pale,31);
 const info=(label,value,c=pale)=>text(565,166,label,muted,30)+text(565,232,value,c,38);
 let s=field()+box(425,16,282,399,tile);
 if(choice){
  if(compareBoth)s+=header('הארה נקודתית')+compare(t)+text(565,383,'אותו קנה מידה',muted,26);
  else s+=header('מבט על')+badge(565,119,'A',mint)+text(565,180,'מרכז המגרש',mint,30)
   +text(565,215,'התחתון',mint,30)+badge(565,289,'B',gold)+text(565,353,'הפינה העליונה',gold,30);
  s+=pulse(210,299,t,mint)+pulse(378,47,t+1,gold);
 }else if(gap){
  s+=header('מרווחים שווים')+info('אורך המתחם','30 m',sky);
  for(let i=0;i<2;i++){
   const y=47+168*i;
   s+=fade(arrowheads(303,y,303,y+168,gold)+plate(303,y+94,90,id==='gap'?'15 m':'?',gold),lerp(t,i*.24,.45));
  }
  s+=line(42,47,15,47,sky,3)+line(42,383,15,383,sky,3)+arrowheads(20,47,20,383,sky)
   +text(565,334,'כל מגרש תופס',pale,28)+text(565,373,'חצי מהאורך',pale,28);
 }else if(id==='points'||id==='corner'){
  const a=id==='points';
  s+=header('מבט על')+info(a?'מהמרכז לשפה':'פינה ימנית עליונה',a?'15 m':'B',a?mint:gold);
  if(a)s+=fade(arrowheads(233,299,378,299,mint)+plate(301,264,99,'15 m',mint),lerp(t,0,.7))+pulse(210,299,t,mint);
  else s+=trace('M210 47H378',t,gold)+pulse(378,47,t,gold)+text(565,340,'מול עמוד 1',pale,29);
 }else if(far||near||addA){
  if(!near){
   // Offset dimension line keeps the ray past pole 2 distinct in plan.
   s+=path('M219 47H286M219 299H286',sky,3,'stroke-dasharray="6 7"')
    +trace('M278 47V299',elapsed,sky)+fade(arrowheads(278,47,278,299,sky),lerp(elapsed,.6,.35));
  }
  if(!far){
   s+=trace('M210 215V299',elapsed,mint)+trace('M210 383V299',elapsed,violet,.18);
   for(const [y,c] of [[215,mint],[299,violet]])s+=fade(arrowheads(149,y,149,y+84,c)+path(`M148 ${y}H190M148 ${y+84}H190`,c,3),lerp(elapsed,0,.45));
  }
  if(addA)s+=header('תרומות ל־A')+contributions(false,elapsed,id);
  else s+=header(far?'מעמוד 1 אל A':'משני הצדדים')
   +info(far?'מרחק על הקרקע':'מכל עמוד אל A',id==='farR'?'22.5 m':id==='nearR'?'7.5 m':'?',far?sky:mint)
   +text(565,333,far?'מרווח שלם':'חצי מרווח',pale,31)+text(565,375,far?'ועוד חצי':'לכל כיוון',pale,31);
 }else if(addB){
  s+=header('תרומות ל־B')+contributions(true,elapsed,id)+times(3,i=>trace(`M210 ${47+168*i}L378 47`,elapsed,poles[i],i*.2,.7));
 }else if(forB){
  const generic=['top','square','root','mistake'].includes(id),y=47+168*j;
  const distance=id==='r1'?'15 m':id==='dist2'||id==='dist3'?'≈ '+atB[j].toFixed(3)+' m':'r';
  s+=header('מבט על · B');
  if(j){
   const horiz=generic?'x':'15 m',vert=generic?'y':15*j+' m';
   s+=wash(`M378 47V${y}H210Z`,color,.16)
    +path(`M378 47V${y}H210`,pale,4,'stroke-dasharray="7 8"')
    +path(`M378 ${y-22}h-22v22`,gold,4)
    +trace(`M378 47V${y}`,elapsed,gold,0,.47)+trace(`M378 ${y}H210`,elapsed,sky,.47,.42)
    +plate(298,j===2?y-23:y+47,92,horiz,sky)+plate(376,(y+47)/2+11,88,vert,gold)
    +text(565,139,generic?'ניצבי המשולש':'לרוחב ולאורך',muted,28)
    +text(499,199,horiz,sky,31)+text(632,199,vert,gold,31)
    +text(565,289,'אלכסון במישור',pale,30)+text(565,353,distance,color,33);
  }else s+=info('חצי מהרוחב',distance,color);
  s+=trace(`M210 ${y}L378 47`,elapsed,color,j?.7:0,.7,7);
 }
 if(id==='mistake')s+=trace('M210 215V299',t,mint)+trace('M210 383V299',t,violet,.18);
 if(far||near||addA||id==='mistake')s+=pulse(210,299,t,mint);
 if(b)s+=pulse(378,47,t,gold);
 s+=times(3,i=>badge(210,47+168*i,i+1,active(i)?poles[i]:muted));
 if((!b&&!gap)||id==='mistake')s+=badge(210,299,'A',mint);
 if(choice||b||id==='corner')s+=badge(378,47,'B',gold);
 return s;
}

// Equal incidence angles around the source, a fixed vertical through the
// pole, and a moving pulse identifying the direction towards the receiver.
function side(id,t){
 const near=id.startsWith('near'),far=id.startsWith('far')||id==='tan';
 const index=['angle1Sub','angle1','use1','first'].includes(id)?0:
  ['angle2Sub','angle2','use2','second'].includes(id)?1:
  ['angle3Sub','angle3','use3','third'].includes(id)?2:-1;
 const b=index>=0,point=far||near?'A':b?'B':'P',c=near?mint:far?sky:b?poles[index]:gold;
 const r=b?atB[index]:near?7.5:far?22.5:13;
 const k=Math.min(485/r,33),x0=172,x=x0+r*k,y=337-8*k,a=Math.atan(r/8);
 const angleShown=near||far?['farAngle','farUse','far','nearAngle','nearUse','near'].includes(id):b&&!id.endsWith('Sub');
 const aText=angleShown?'α ≈ '+(a*180/Math.PI).toFixed(3)+'°':'זווית מהאנך';
 const d=67,dx=d*Math.sin(a),dy=d*Math.cos(a);
 const dist=b?(index?'r ≈ '+r.toFixed(3)+' m':'r = 15 m'):near||far?'r = '+r+' m':'r = ℓ';
 const triangle=`M${x0} ${y}L${x} 337H${x0}Z`;
 const cos=['cube','cos','cubePower'].includes(id);
 const name=near?'עמודים 2 ו־3':far?'עמוד 1':b?'עמוד '+(index+1):'מבט צד';
 const ray=`M${x0} ${y}L${x} 337`;
 const alphaTip=(x0+115*Math.sin(a/2)),alphaY=y+115*Math.cos(a/2)+9;
 let s=text(134,38,name,c,31)+text(500,38,aText,mint,32)
  +line(43,337,695,337,muted,5)+wash(triangle,c,.105)
  +line(126,337,126,y,dim,15)+line(126,y,172,y,dim,11)
  +line(104,337,148,337,sky,8)+box(149,y-16,46,21,'#284766',pale,7)
  +line(172,y,172,337,sky,4,'stroke-dasharray="8 8"')
  +path('M172 315H194V337',sky,4)+arrowheads(87,y,87,337,sky)
  +plate(64,(y+337)/2+9,110,'8 m',sky,30)
  +path(ray,c,4)+trace(ray,angleShown||cos?t+1:t,gold,0,.78,7)
  +dot(172,y+5,gold,9)+path(`M172 ${y+d}a${d} ${d} 0 0 0 ${dx} ${dy-d}`,mint,5)
  +text(alphaTip,alphaY,'α',mint,36)
  +line(172,351,172,407,pale,3)+line(x,359,x,407,pale,3)
  +arrowheads(172,387,x,387,c)+plate((172+x)/2,398,b&&index?220:169,dist,c,30);
 const p=t*.78%1;
 s+=dot(172+(x-172)*p,y+(337-y)*p,pale,6)
  +pulse(x,337,t,c,26)+badge(x,337,point,point==='B'?gold:mint);
 if(cos){
  const n=id==='cube'?0:id==='cos'?1:2;
  s+=box(418,73,281,74,tile)+text(477,121,'cos α',n===1?gold:pale,32)
   +arrow(532,110,579,110,mint,t+.3,0,4)+text(641,121,'(cos α)³',n===2?gold:pale,30);
 }
 return s;
}

function flood(x,y,k=1){
 return `<g transform="translate(${x} ${y}) scale(${k})">`
  +path('M-47 -8v46H47V-8',dim,9)+box(-53,-31,106,62,'#294763',sky,8)
  +box(-45,-23,90,46,'#685137','none',6)
  +times(10,i=>dot(-34+17*(i%5),-11+22*Math.floor(i/5),'#ffe8ad',6))+'</g>';
}
function evening(id,t){
 const on=id==='lit',level=on?lerp(t,0,.65):0;
 let s=times(17,i=>dot(19+(i*131)%680,18+(i*31)%128,muted,2+i%2))
  +dot(624,59,'#ffe6b4',30)+dot(611,51,ink,28)
  +times(14,i=>box(i*52,226-39*Math.sin(i*9),51,111,'#172b41','none',0))
  +box(8,279,704,140,'#15524a')
  +path('M63 390L181 297H539L657 390ZM360 297V390','#85b6ac',4)
  +'<ellipse cx="360" cy="342" rx="70" ry="26" stroke="#85b6ac" stroke-width="4" fill="none"/>'
  +path('M38 325V246H163V325ZM557 325V246H682V325Z',pale,5)
  +line(360,126,360,285,muted,12)+line(231,136,489,136,muted,11);
 for(const x of [245,322,398,475]){
  s+=fade(wash(`M${x-35} 117L${x-155} 392H${x+155}L${x+35} 117Z`,gold,.16),level);
  s+=flood(x,111,.64)+fade(box(x-29,96,58,30,'#132b3d'),1-level);
 }
 const q=.5+.5*Math.sin(1.9*t),u=172+354*q,v=358-188*q*(1-q);
 s+=dot(u,v,pale,17)+dot(u,v,ink,7)
  +times(5,i=>line(u+6*Math.cos(i*1.257+t*3),v+6*Math.sin(i*1.257+t*3),u+15*Math.cos(i*1.257+t*3),v+15*Math.sin(i*1.257+t*3),ink,3));
 return s;
}

// The shaded hemisphere is shown in projection. The equator and the
// meridians distinguish solid angle from the ray angle in the section.
function dome(id,t){
 const globe=id==='globe',ask=id==='askHalf',base=['spread','intensity','askHalf'].includes(id);
 const x=195,y=213,r=165;
 const ellipse=(cy,rx,ry,c,w)=>`<ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 const quadrant=(side,c)=>{
  const upwards=side<0,flag=upwards?1:0;
  const arc=rx=>`M${x-rx} ${y}a${rx} ${r} 0 0 ${flag} ${2*rx} 0`;
  return wash(arc(r),c,.16)+path(arc(r),c,4)+path(arc(r*.62),c,2)
   +ellipse(y+side*r*.66,r*.75,26,c,2)
   +times(9,i=>{
    const a=(i+.5)*Math.PI/9;
    const motion=globe||id==='spread'||id==='intensity'?t+.34:t+1.7;
    return arrow(x,y,x+148*Math.cos(a),y+side*148*Math.sin(a),gold,motion,i*.055,4);
   });
 };
 const name=globe?'כדור שלם':base?'פיזור אחיד':'חצי כדור תחתון';
 const desc=globe?'כל הכיוונים':id==='intensity'?'זווית מרחבית':'כלפי הקרקע';
 let s=box(386,42,323,346,tile)+text(548,101,name,pale,32)+text(548,159,desc,muted,30);
 if(globe)s+=quadrant(-1,sky);
 else s+=path('M30 213A165 165 0 0 1 360 213',dim,3,'stroke-dasharray="8 12"');
 s+=quadrant(1,globe?sky:mint)+ellipse(y,r,42,pale,3)+dot(x,y,gold,11)+pulse(x,y,t,gold,18);
 const amount=ask?'2π sr ?':globe?'4π sr':base?'ω':'2π sr';
 s+=text(548,246,amount,gold,44);
 if(id==='lamp')s+=text(548,330,lampIntensity.toFixed(2)+' cd',mint,35);
 else if(id==='lampSub'||id==='lampKeys')s+=text(548,329,'60000 lm',mint,34);
 else s+=text(548,329,id==='spread'?'פיזור במרחב':'סטרדיאן',mint,30);
 return s;
}

function beam(id,t){
 const multi=['pole','fourLamps','poleValue','store','four'].includes(id);
 if(multi){
  let s=strip(406,id==='four'?'סופרים כל גוף פעם אחת':'ארבעה גופים על עמוד אחד');
  s+=line(360,199,360,347,dim,19)+line(98,190,622,190,sky,9)+line(320,350,400,350,sky,10);
  return s+times(4,i=>{
   const x=99+174*i,elapsed=id==='pole'||id==='four'?t:t+2,active=lerp(elapsed+.15,i*.2,.4);
   return line(x,145,x,189,sky,10)+flood(x,119,1.2)
    +fade(wash(`M${x-49} 151l-35 186h168l-35 -186Z`,gold,.17)
      +badge(x,48,i+1,gold)+times(3,j=>trace(`M${x} 174L${x+60*(j-1)} 313`,elapsed,gold,.2*i,.6,4)),active);
  });
 }
 const [label,value]={
  lampStart:['תאורת המגרש','LED'], watt:['הספק חשמלי','400 W'],
  efficacy:['נצילות אורית','150 lm/W'],flux:['שטף אור','φ'],
  fluxSub:['מציבים נתונים','φ'],fluxTimes:['מחשבים שטף','φ'],
  lumens:['שטף מגוף אחד','60000 lm']
 }[id];
 return box(355,45,352,332,tile)+text(531,127,label,pale,34)+text(531,212,value,gold,40)
  +text(531,321,'לגוף אחד',muted,30)
  +wash('M97 173L26 363H332L261 173Z',gold,.12)
  +flood(179,121,2)+times(7,i=>arrow(179,197,47+44*i,342,gold,t+.25,i*.07,5));
}

function units(t){
 let s=flood(148,84,1.42)+wash('M88 123L12 334H300L208 123Z',gold,.12)
  +line(25,334,294,334,dim,6);
 s+=times(6,i=>trace('M148 133L'+(36+46*i)+' 323',t,i===4?mint:gold,.08*i,.9,i===4?7:4));
 return s+['הספק','שטף אור','עוצמת אור','הארה'].map((label,i)=>{
  const y=70+92*i,c=[sky,gold,mint,pale][i];
  return box(319,y-42,381,74,tile)+text(393,y+5,['W','lm','cd','lx'][i],c,35)
   +text(556,y+5,label,pale,30)+fade(line(685,y-29,685,y+17,c,7),lerp(t+.3,i*.47,.4));
 }).join('');
}

export function light(kind,id,t){
 if(kind==='plan')return id==='game'||id==='lit'?evening(id,t):plan(id,t);
 if(kind==='side')return side(id,t);
 if(kind==='dome')return dome(id,t);
 if(kind==='beam')return beam(id,t);
 if(kind==='units')return units(t);
 throw Error('Unknown lighting view '+kind);
}
