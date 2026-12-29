// Every scene is a function of the audio clock, including after a seek.
import {text,box,line,path,dot,arrow,flow,lerp,pale,dim,sky,mint,gold,pink} from './board.mjs';
const pair=[sky,mint];
// Use the Latin terminal names from the booklet, distinct from the load factor β.
const terminal=letter=>'U<tspan dy="7" font-size="75%">'+letter+'</tspan><tspan dy="-7">&#8202;</tspan>';
const dashed='stroke-dasharray="8 8"';
const tr=(x,y,c)=>[-17,17].map(dx=>'<circle cx="'+(x+dx)+'" cy="'+y+'" r="35" stroke="'+c+'" stroke-width="5" fill="none"/>').join('');
function branches(t,id){
 const meters=id==='meter',nameplate=id==='ratedPair';
 const active=id==='upper'?0:id==='lower'?1:-1;
 let svg=flow('M32 205H118',t,pale)+dot(118,205,gold)+text(94,177,'A',gold)
  +text(88,247,'22 kV',pale,24)+text(434,220,'Q1',gold,25)
  +dot(521,167,gold)+dot(521,267,gold)+line(521,267,480,186,gold,5)+text(607,223,'פתוח',gold,26);
 for(const [i,color] of pair.entries()){
  const c=active===-1||active===i?color:dim,y=i?329:101;
  const run=d=>c===dim?path(d,dim,5):flow(d,t,c);
  svg+=run('M118 205V'+y+'H230')+tr(282,y,c)+run('M334 '+y+'H521')
   +line(521,y-62,521,y+66,c,7)+text(282,y-52,'T'+(i+1),c)
   +text(282,y+73,nameplate?'2,500 kVA':i?'6.8%':'7.8%',c,26)
   +text(424,y-21,'22 / 0.4 kV',c,26)+text(610,y-34,'BB'+(i+1),c,26);
  if(meters)svg+=box(539,y-13,151,63,'#183347',c)+text(615,y+27,'L1 ↔ L2',c,24);
 }
 return svg;
}
function voltage(t,id){
 const approx=id==='denomE'||id==='ub';
 return text(360,44,'השנאי שאת מפל המתח שלו מחשבים',pale,27)
  +line(96,106,96,255,sky,8)+flow('M96 181H308',t,sky)
  +tr(360,181,pale)+flow('M412 181H624',t,mint)+line(624,106,624,255,mint,8)
  +text(96,87,terminal('A'),sky,32)+text(624,87,terminal('B'),mint,32)
  +text(96,296,'כניסה',sky,27)+text(624,296,'יציאה',mint,27)
  +text(360,107,'ΔU',gold,33)+arrow(289,235,431,235,gold,t,0,5)
  +box(102,330,516,73,'#183347',approx?mint:dim)
  +text(360,377,id==='denomE'?terminal('B')+' ≈ 400 V':approx?terminal('B')+' = ?':'T1   /   T2',approx?mint:pale,32);
}
// Trace the numerator and the denominator in the order they are read.
function fraction(t,id){
 const stage=['plugP','zeroR','stillP','addQ','multiplyX','divideAll','firstDrop','otherX','otherPlug','secondDrop'].indexOf(id);
 const second=stage>=7, numeric=stage>=0, zero=stage===1||stage===2;
 const a=stage<0?'P × R':zero?'0':'1,395,000 × 0';
 const b=stage<3?'Q × X':stage===3?'551,339.28 × X':second?'551,339.28 × 0.004352':'551,339.28 × 0.004992';
 const bottom=stage<0?terminal('B'):'400';
 const col=zero?dim:sky,den=stage===5||id==='denominator';
 let s=text(360,43,numeric?(second?'T2':'T1'):id==='ampsForm'?'צורת הזרם':'צורת ההספקים',pale,30);
 if(id==='ampsForm')return s+box(36,95,648,208,'#183347',dim)
   +text(360,157,'√3 × I',gold,41)+text(360,248,'× (R × cos φ + X × sin φ)',pale,34)
   +line(150,277,150+420*lerp(t,.6,2),277,mint,5)+text(360,380,'שתי הצורות נותנות את אותו מפל',pale,26);
 s+=box(24,85,248,76,'#183347',col)+text(148,133,a,col,numeric?26:32)
  +text(305,135,'+',pale,37)+box(338,85,359,76,'#183347',mint)
  +text(517,133,b,mint,numeric?25:32)+line(24,195,697,195,pale,3)
  +line(24,195,24+673*lerp(t,0,1.4),195,gold,5)
  +box(259,225,202,72,'#183347',den?gold:dim)+text(360,273,bottom,gold,35);
 if(zero)s+=line(58,143,58+180*lerp(t),103,pink,4);
 if(den)s+=path('M24 72V58H697V72',gold,4);
 const label=zero?'רק המכפלה מתאפסת':stage===6?'ΔU₁ ≈ 6.88 V':stage===9?'ΔU₂ ≈ 6.00 V':
  den?'מחלקים את כל המונה':id==='usePower'?'בוחרים בהצבה עם ההספקים':stage===7?'מחליפים את ההיגב בלבד':'ΔU = (P × R + Q × X) / '+terminal('B');
 return s+text(360,379,label,gold,30);
}
function loading(t,id){
 const full=id==='loadValue'||id==='each',known=id==='loadSub'||full;
 let s=text(360,42,'לכל שנאי בנפרד',pale,30);
 for(const [i,c] of pair.entries()){
  const y=117+i*147,p=lerp(t,i*.32,1.25);
  s+=text(48,y+43,'T'+(i+1),c,26)+text(659,y-16,'2,500 kVA',pale,24,'end')
   +box(102,y,555,65,'#233d54')+box(102,y,333*p,65,i?'#12645b':'#225687')
   +line(435,y-13,435,y+80,gold,3,dashed)+text(268,y+42,full?'1,500 kVA':known?'0.6 × 2,500':'60%',pale,28)
   +text(545,y+42,'40%',pale,25);
 }
 return s+text(360,400,full?'S₁ = S₂ = 1,500 kVA':'β = S / Sₙ',gold,28);
}
function power(t,id){
 const showP=!['powers','polarS','solveP','cosine','valueP'].includes(id);
 const angle=id==='needAngle';
 const q=id==='qValue'||id==='precision';
 const x=77,y=330,w=433,h=w*Math.tan(Math.acos(.93));
 return text(360,49,'משולש ההספקים',pale,30)
  +line(x,y,x+w,y,dim,3)+line(x+w,y,x+w,y-h,dim,3)+line(x,y,x+w,y-h,dim,3)
  +arrow(x,y,x+w,y-h,mint,t,0)+arrow(x,y,x+w,y,sky,t,.35)+arrow(x+w,y,x+w,y-h,gold,t,.7)
  +path('M490 330V310H510',dim,3)+path('M156 330A79 79 0 0 0 150.47 300.96',angle?pink:pale,4)
  +text(185,318,'φ',angle?pink:pale,24)
  +'<g transform="rotate(-21.565 281 222)">'+text(281,222,'S = 1,500 kVA',mint,27)+'</g>'
  +text(290,385,showP?'P = 1,395 kW':'P',sky,28)
  +text(609,238,q?'551.34':'Q',gold,29)+text(609,276,'kVAr',gold,23)
  +text(360,99,angle?'φ = ?':'cos φ = 0.93',pale,26);
}
function calc(t,id){
 const step=['deg','inverse','sineE','typeQ','nested','closeQ','equalsQ'].indexOf(id);
 const keys=['1500','×','sin','(','SHIFT','cos','0.93',')',')','='];
 const offset=[0,4,0,0,4,7,9][step],end=[-1,6,2,3,6,8,9][step];
 const display=['°','cos⁻¹(0.93)','Q = S × sin φ','1500 × sin(','1500 × sin(cos⁻¹(0.93','1500 × sin(cos⁻¹(0.93))','1500 × sin(cos⁻¹(0.93))'][step];
 let s=box(21,13,678,403,'#183347',dim,20)+box(49,37,622,109,'#0a2032')
  +text(77,71,'DEG',mint,24,'start')+text(646,123,display,pale,33,'end');
 for(const [i,k] of keys.entries()){
  const x=50+126*(i%5),y=172+88*Math.floor(i/5),selected=i>=offset&&i<=end;
  const active=selected&&i===Math.min(end,offset+Math.floor(t*(step===5?1:1.2)));
  s+=box(x,y,114,72,active?'#75572a':selected?'#155071':'#11293c',active?gold:dim)
    +text(x+57,y+46,k,active?gold:pale,27);
 }
 return s+text(360,388,step===5?'סוגרים פעמיים':step===0?'מצב מעלות':step===1?'מוצאים את הזווית':step===6?'שומרים את כל הספרות':'מקלידים ברצף אחד',mint,26);
}
function units(t,id){
 const end=['units','watts','vars','ratedVA'].indexOf(id);
 let s=text(360,49,'מיחידות קילו ליחידות בסיס',pale,29);
 for(const [i,[label,input,out]] of [['P','1,395 kW','1,395,000 W'],['Q','551.339278… kVAr','551,339.28 VAr'],['Sₙ','2,500 kVA','2,500,000 VA']].entries()){
  const c=[sky,gold,mint][i],y=117+117*i;
  s+=text(41,y+8,label,c,25)+text(187,y+8,input,pale,25)+text(385,y-25,'× 1000',c,25)
   +arrow(323,y,450,y,c,end===i+1?t:60,0,5)+text(577,y+8,i<end?out:'?',c,26);
 }
 return s;
}
function impedance(t,id){
 const hideR=id==='noR'||id==='pureX',missing=id==='missingR',p=hideR?lerp(t,0,1.35):0;
 const x=131+(1-p)*281;
 return text(360,46,'רכיבי עכבת השנאי',pale,30)
  +line(78,342,658,342,dim,3)+line(131,374,131,83,dim,3)
  +(x>150?arrow(131,342,x,342,sky,t):'')+arrow(x,342,x,108,mint,t,.2)
  +line(131,342,x,108,gold,5,dashed)
  +text(x+65,226,'jX',mint,31)+text(293,390,hideR?'R ≈ 0':missing?'R = ?':'R',sky,29)
  +text(hideR?389:226,154,hideR?'|Z| ≈ X':'Z',gold,31)
  +text(561,389,'Re',dim,23)+text(76,104,'Im',dim,23);
}
function reactance(t,id){
 const second=['newUk','x2','predict','clarifyX'].includes(id),first=id==='x1'||second;
 let s=text(360,45,'אותו מתח ואותו הספק נקוב',pale,27)
  +text(360,96,'400 V   ·   2,500 kVA',gold,29);
 for(const [i,c] of pair.entries()){
  if(i&&!second)continue;
  const y=161+132*i,known=i?second&&id!=='newUk':first;
  s+=text(43,y,'T'+(i+1)+'    '+(i?'6.8%':'7.8%'),c,27,'start')
   +text(667,y,known?(i?'0.004352 Ω':'0.004992 Ω'):'X = ?',c,27,'end')
   +box(43,y+18,634,37)+box(43,y+18,634*(i?6.8:7.8)/7.8*lerp(t,i*.25),37,c);
 }
 return s+text(360,398,second?'X₁ > X₂':'Z = (Uₖ% × Uₙ²) / (100 × Sₙ)',pale,27);
}
function levels(t,id){
 const show=['compare','answerE','lastDrop','shared'].includes(id);
 const y=91,a=342,b=y+251*6.8/7.8;
 let s=text(360,42,'מתח ריקם משותף',pale,28)+line(48,y,672,y,dim,4,dashed);
 for(const [i,c] of pair.entries()){
  const x=i?550:170,h=i?b:a;
  s+=arrow(x,y,x,h,c,t,.3*i,8)+text(x+(i?67:-67),205,i?'6.00 V':'6.88 V',c,25)
   +line(x-84,h,x+84,h,c,7)+text(x,h+49,'BB'+(i+1),c,28);
 }
 if(show)s+=line(254,a,369,a,sky,3,dashed)+line(369,b,466,b,mint,3,dashed)
  +path('M352 '+b+'H386M369 '+b+'V342M352 342H386',gold,4)+text(368,278,'0.88 V',gold,30);
 return s;
}
export const dropArt={branches,voltage,fraction,loading,power,calc,units,impedance,reactance,levels};
