// Every scene is a function of the audio clock, including after a seek.
import {text,box,line,path,dot,arrow,flow,lerp,pale,dim,sky,mint,gold,pink} from './board.mjs';
const pair=[sky,mint];
// Use the Latin terminal names from the booklet, distinct from the load factor β.
const terminal=letter=>'U<tspan dy="7" font-size="75%">'+letter+'</tspan><tspan dy="-7">&#8202;</tspan>';
const dashed='stroke-dasharray="8 8"';
const tr=(x,y,c)=>[-17,17].map(dx=>'<circle cx="'+(x+dx)+'" cy="'+y+'" r="35" stroke="'+c+'" stroke-width="5" fill="none"/>').join('');
function branches(t,id){
 if(id==='meter')return meters(t,id);
 const nameplate=id==='nameplate';
 const active=id==='upper'?0:id==='lower'?1:-1;
 let svg=flow('M32 205H118',t,pale)+dot(118,205,gold)+text(94,177,'A',gold)
  +text(72,247,'22 kV',pale,24)+text(434,220,'Q1',gold,25)
  +dot(521,167,gold)+dot(521,267,gold)+line(521,267,480,186,gold,5)+text(607,223,'פתוח',gold,26);
 for(const [i,color] of pair.entries()){
  const c=active===-1||active===i?color:dim,y=i?329:101;
  const run=d=>c===dim?path(d,dim,5):flow(d,t,c);
  svg+=run('M118 205V'+y+'H230')+tr(282,y,c)+run('M334 '+y+'H521')
   +line(521,y-62,521,y+66,c,7)+text(282,y-52,'T'+(i+1),c)
   +text(282,y+73,nameplate?'2,500 kVA':i?'6.8%':'7.8%',c,26)
   +text(424,y-21,'22 / 0.4 kV',c,26)+text(610,y-34,'BB'+(i+1),c,26);
 }
 return svg;
}
// Both readings are line-to-line magnitudes. The open coupler is drawn
// separately so no probe can be mistaken for a lead across its contacts.
function meters(t,id){
 const both=!['blueMeter','bluePair','lineVoltage'].includes(id);
 const result=id==='finalMeters',switchFocus=id==='readings';
 const label=result?'המתח בפס הירוק גבוה יותר':switchFocus?'משווים שתי קריאות נפרדות':
  both?'אותן שתי פאזות בכל פס':id==='lineVoltage'?'מתח שלוב בין שתי פאזות':'מד מתח בפס הכחול';
 let s=text(360,39,label,pale,30);
 for(const [i,c] of pair.entries()){
  const x=i?563:157,live=both||!i;
  const attach=i?id==='greenMeter':id==='bluePair';
  const time=attach?t:id==='blueMeter'?-1:60;
  const face=live?c:dim;
  s+=text(x,90,'BB'+(i+1),face,32);
  if(live){
   s+=box(x-109,111,218,106,'#183347',c,17)+box(x-96,124,192,65,'#071c2d','none',8)
    +text(x,167,terminal('BB'+(i+1)),c,37)
    +text(x,214,'V ∼',pale,24);
   if(id==='blueMeter')s+=line(x-89,185,x-89+178*lerp(t),185,c,4);
  }
  for(const j of [0,1]){
   const y=273+j*56,px=x+(j?89:-49),pin=x+(j?64:-64);
   // L2 goes around the end of L1; the two leads never intersect.
   const d='M'+pin+' 217V237H'+(j?x+120:px)+'V'+y+'H'+px;
   const p=lerp(time,j*.8,.85),active=live&&p===1;
   s+=text(x-107,y+10,'L'+(j+1),face,27)
     +line(x-74,y,x+(j?97:79),y,face,6);
   if(!live)continue;
   s+=dot(pin,217,pale,7);
   if(p>0)s+=path(d,c,5,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-p)+'"');
   if(active){
    const phase=lerp(t,j*.8+(attach ? .8 : 0),1.6);
    if(phase<1)s+='<circle cx="'+px+'" cy="'+y+'" r="'+(11+phase*14)+'" stroke="'+c+'" stroke-opacity="'+(1-phase)+'" stroke-width="4" fill="none"/>';
    s+=dot(px,y,pale,8);
   }
  }
 }
 if(switchFocus)s+=box(287,109,146,150,'#3e341e',gold,19);
 s+=text(360,146,'Q1',gold,27)+line(309,202,342,202,gold,4)+line(378,202,411,202,gold,4)
  +line(342,202,375,164,gold,5)+dot(342,202,gold,7)+dot(378,202,gold,7)+text(360,243,'פתוח',gold,25);
 if(result){
  s+=text(360,402,'0.88 V',gold,35)+text(150,402,terminal('BB1'),sky,31)
    +text(568,402,terminal('BB2'),mint,31)+text(237,402,'+',pale,32)+text(477,402,'≈',pale,32);
 }else if(both){
  s+=text(360,402,'מה ההפרש בוולטים?',pale,29);
 }else s+=text(157,402,'L1 ↔ L2',sky,30);
 return s;
}
// A simple lagging-current phasor diagram under the stated load assumption.
function lag(t){
 const phi=Math.acos(.93),x=89,y=130,r=441,dx=Math.cos(phi),dy=Math.sin(phi);
 return text(360,46,'הנחת פתרון • עומס השראי מאוזן',pale,29)
  +arrow(x,y,605,y,sky,t)+text(648,y+11,'U',sky,35)
  +arrow(x,y,x+r*dx,y+r*dy,mint,t,.65)+text(533,315,'I',mint,35)
  +dot(x,y,pale,7)+path('M209 130A120 120 0 0 1 '+(x+120*dx)+' '+(y+120*dy),gold,5)
  +text(258,167,'φ',gold,28)+text(168,308,'cos φ = 0.93',pale,28)
  +text(360,392,'הזרם מפגר אחרי המתח',mint,30);
}
function lagWave(t){
 const phi=Math.acos(.93),x=54,w=553,y=221;
 const plot=(a,k)=>y-103*Math.sin(k*2*Math.PI-a);
 let s=text(360,42,'עומס השראי • הזרם מגיע לשיא אחרי המתח',pale,27)
  +line(39,y,682,y,dim,3)+text(660,261,'זמן',pale,24);
 const k=lerp(t,0,3.6);
 for(const [a,c,label] of [[0,sky,'U'],[phi,mint,'I']]){
  const peak=x+w*(.25+a/(2*Math.PI));
  const d=Array.from({length:121},(_,j)=>(j?'L':'M')+(x+w*j/120).toFixed(2)+' '+plot(a,j/120).toFixed(2)).join('');
  s+=path(d,c,5)+line(peak,86,peak,y,c,3,dashed)+dot(peak,118,c,7)
   +text(peak+(a?6:-6),79,label,c,28)+dot(x+w*k,plot(a,k),c,9);
 }
 return s+text(360,401,'איור להמחשת הפרש המופע',gold,28);
}
function feedLoads(t){
 let s=text(360,41,'עם חיבור העומס זורם זרם בשנאי',pale,29)
  +flow('M39 215H96',t,pale)+text(62,190,'A',gold,26);
 for(const [i,c] of pair.entries()){
  const y=i?300:135;
  s+=flow('M96 215V'+y+'H198',t,c)+tr(250,y,c)+text(250,y-50,'T'+(i+1),c,28)
   +flow('M302 '+y+'H575',t,c)+line(442,y-46,442,y+46,c,7)
   +text(442,y-56,'BB'+(i+1),c,26)+box(575,y-45,125,90,'#183347',c)
   +text(637,y+9,'עומס',pale,27);
 }
 return s+dot(96,215,gold,8)+text(360,406,'Z = R + jX',gold,30);
}
// Conceptual comparison before any numerical drop has been found.
function baseline(t,id){
 if(id==='inductive')return lag(t);
 if(id==='lagWave')return lagWave(t);
 if(id==='underLoad')return feedLoads(t);
 const empty=id==='noLoad'||id==='u0',example=id==='smaller'||id==='twoArrows';
 const y=104;
 let s=text(360,48,id==='noLoad'?'שני שנאים בריקם':example?'דוגמה • אותו מתח התחלתי':'מתח ריקם משותף',pale,30)
  +line(85,y,663,y,dim,3,dashed)+line(85,y,85+578*lerp(t,0,1.15),y,gold,4)
  +text(43,y+10,id==='noLoad'?'U':'U₀',gold,29);
 if(!empty&&!example){
  const end=y+169*(id==='remaining'?1:lerp(t,0,2.4));
  if(end>y+22)s+=arrow(360,y,360,end,sky);
  s+=text(530,195,'ΔU',sky,34)
   +line(222,end,498,end,sky,7)+text(360,end+48,'מתח בפס',sky,30);
  if(id==='remaining')s+=dot(360,end,gold,10)+line(222,end,222+276*lerp(t),end,gold,7);
  return s+text(360,398,id==='remaining'?'קצה החץ מסמן את מתח הפס':'אורך החץ מייצג את מפל המתח',gold,28);
 }
 for(const [i,c] of pair.entries()){
  const x=i?545:190,p=empty?0:lerp(t,i*1.6,1.8);
  const bottom=y+(i?96:183)*p;
  if(!empty){
   if(bottom-y>23)s+=arrow(x,y,x,bottom-4,c);
   if(bottom-y>51)s+=text(x+(i?65:-65),y+(bottom-y)/2+8,'ΔU',c,27);
  }
  s+=line(x-102,bottom,x+102,bottom,c,7)+dot(x,bottom,c,9)
   +text(x,bottom+45,id==='smaller'?(i?'מפל קטן':'מפל גדול'):'BB'+(i+1),c,29);
 }
 if(empty){
  s+=text(360,265,terminal('BB1')+' = '+terminal('BB2')+(id==='u0'?' = U₀':''),pale,39);
 }
 return s+text(360,399,empty?'אותו מתח בשני הפסים':id==='smaller'?'מפל קטן משאיר מתח גבוה יותר':'באיזה פס יישאר יותר מתח?',gold,28);
}
function subtractDrops(t,id){
 const cancel=id==='cancel';
 let s=text(360,47,'מחסרים את הקריאה הכחולה מהירוקה',pale,29)
  +text(188,114,terminal('BB2'),mint,35)+text(360,114,'−',gold,38)+text(532,114,terminal('BB1'),sky,35)
  +box(44,140,288,77,'#163e42',mint)+text(188,190,'( U₀ − ΔU₂ )',mint,32)
  +text(360,190,'−',gold,38)+box(388,140,288,77,'#183347',sky)+text(532,190,'( U₀ − ΔU₁ )',sky,32);
 if(!cancel){
  const p=lerp(t,0,1.4);
  return s+path('M360 211V250H532V225',gold,4,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-p)+'"')
   +text(360,313,'המינוס חל על כל הסוגריים',gold,28)
   +text(360,389,'− ( U₀ − ΔU₁ ) = −U₀ + ΔU₁',pale,33);
 }
 for(const [x,label,c] of [[110,'U₀',mint],[246,'− ΔU₂',mint],[444,'− U₀',sky],[583,'+ ΔU₁',sky]]){
  s+=text(x,293,label,c,33);
  if(label.includes('U₀')){
   const p=lerp(t,x>300 ? .65 : 0,.8);
   s+=line(x-49,304,x-49+98*p,304-44*p,pink,5);
  }
 }
 return s+text(360,391,'ΔU₁ − ΔU₂',gold,38);
}
function difference(t,id){
 if(id==='subtract'||id==='expandE'||id==='cancel')return subtractDrops(t,id);
 const single=id==='blueDrop',result=id==='compare'||id==='answerE';
 const y=87,h=213,end=y+h,second=y+h*6.8/7.8;
 let s=text(360,42,'מתח ריקם משותף',pale,29)
  +line(84,y,668,y,gold,3,dashed)+text(41,y+10,'U₀',gold,31);
 for(const [i,c] of pair.entries()){
  if(i&&single)continue;
  const x=single?360:i?545:175,bottom=i?second:end;
  const p=single||id==='commonStart'||id==='twoDrops'?lerp(t,.25*i,1.4):1;
  const Y=y+(bottom-y)*p;
  if(p>.1)s+=arrow(x,y,x,Y-4,c);
  s+=line(x-101,Y,x+101,Y,c,7)+text(x,Y+43,'BB'+(i+1),c,29)
   +(Y>197?text(x+(i?76:-76),176,i?'6.00 V':'6.88 V',c,27):'');
  if((i?'highSecond':'highFirst')===id||i&&id==='higher')
   s+=line(x-101,Y,x-101+202*lerp(t,0,1.3),Y,gold,7);
 }
 if(single)return s+text(360,406,terminal('BB1')+' ≈ U₀ − 6.88 V',sky,31);
 if(result){
  s+='<g opacity="'+lerp(t,0,.6)+'">'+line(276,end,360,end,sky,3,dashed)
   +line(360,second,444,second,mint,3,dashed)
   +path('M344 '+second+'h32M360 '+second+'V300M344 300h32',gold,4)
   +text(360,239,'0.88 V',gold,34)+'</g>';
 }
 const equation=id==='highFirst'?terminal('BB1')+' ≈ U₀ − ΔU₁':id==='highSecond'?terminal('BB2')+' ≈ U₀ − ΔU₂':
  result?terminal('BB2')+' − '+terminal('BB1')+' ≈ 0.88 V':'המפל הקטן יותר משאיר מתח גבוה יותר';
 return s+text(360,406,equation,result?gold:pale,30);
}
function voltage(t,id){
 const approx=['denomE','ub','smallDrop','unknownB'].includes(id);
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
 const a=stage<0?'P × R':zero&&t>1.4?'0':'1,395,000 × 0';
 const b=stage<3?'Q × X':stage===3||stage===7?'551,339.28 × X':second?'551,339.28 × 0.004352':'551,339.28 × 0.004992';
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
 if(zero&&t<=1.4)s+=line(58,143,58+180*lerp(t,0,1),103,pink,4);
 if(den)s+=path('M24 72V58H697V72',gold,4);
 const label=zero?'רק המכפלה מתאפסת':stage===6?'ΔU₁ ≈ 6.88 V':stage===9?'ΔU₂ ≈ 6.00 V':
  den?'מחלקים את כל המונה':id==='usePower'?'בוחרים בהצבה עם ההספקים':stage===7?'מחליפים את ההיגב בלבד':'ΔU = (P × R + Q × X) / '+terminal('B');
 return s+text(360,379,label,gold,30);
}
function loading(t,id){
 const full=id==='loadValue'||id==='each',known=id==='loadSub'||full;
 let s=text(360,42,'לכל שנאי בנפרד',pale,30);
 for(const [i,c] of pair.entries()){
  const y=119+i*148;
  s+=text(48,y+39,'T'+(i+1),c,28)+text(668,y-16,'2,500 kVA',pale,26,'end')
   +text(105,y-16,full?'1,500 kVA':known?'0.6 × 2,500':'60%',c,28,'start');
  for(let j=0;j<10;j++){
   const x=104+57*j,p=lerp(t,i*.35+j*.18,.3);
   s+=box(x,y,51,58,'#233d54','none',6);
   if(j<6)s+=box(x,y,51*p,58,c,'none',6);
  }
  s+=line(443,y-8,443,y+66,gold,3,dashed);
 }
 const eq=full?'S₁ = S₂ = 1,500 kVA':known||id==='isolateS'?'S = β × Sₙ':'β = S / Sₙ';
 return s+text(360,400,eq,gold,30);
}
function power(t,id){
 const angle=id==='needAngle';
 const q=id==='qValue'||id==='precision';
 const showP=q||angle||id==='activeP'||id==='solveQ';
 const focus=['sideS','sideP','sideQ'].indexOf(id);
 const color=(i,c)=>focus===-1||i===focus?c:dim;
 const S=color(0,mint),P=color(1,sky),Q=color(2,gold);
 const x=77,y=330,w=433,h=w*Math.tan(Math.acos(.93));
 return text(360,49,['היתר • הספק מדומה','הבסיס • הספק פעיל','הגובה • הספק תגובתי'][focus]||'משולש ההספקים',pale,30)
  +line(x,y,x+w,y,dim,3)+line(x+w,y,x+w,y-h,dim,3)+line(x,y,x+w,y-h,dim,3)
  +arrow(x,y,x+w,y-h,S,t,0)+arrow(x,y,x+w,y,P,t,.35)+arrow(x+w,y,x+w,y-h,Q,t,.7)
  +path('M490 330V310H510',dim,3)+path('M156 330A79 79 0 0 0 150.47 300.96',angle?pink:pale,4)
  +text(185,318,'φ',angle?pink:pale,24)
  +'<g transform="rotate(-21.565 281 222)">'+text(281,222,'S = 1,500 kVA',S,27)+'</g>'
  +text(290,385,showP?'P = 1,395 kW':'P',P,28)
  +text(609,238,q?'551.34':'Q',Q,29)+text(609,276,'kVAr',Q,23)
  +text(360,99,angle?'φ = ?':'cos φ = 0.93',pale,26);
}
function calc(t,id){
 // Each function key includes its opening parenthesis. Two distinct closing
 // keys follow the inner inverse cosine and the outer sine in narration order.
 const keys=['1500','×','sin(','SHIFT','cos','0.93',')',')','='];
 const groups={inverse:[3,4,5,6,8],typeQ:[0,1,2],nested:[3,4,5],closeQ:[6,7],equalsQ:[8]};
 const group=groups[id]||[],speed=id==='closeQ'?3.1:id==='typeQ'?1.1:.85;
 const pressed=group[Math.min(group.length-1,Math.floor(t/speed))];
 const outer='1500 × sin(',inner='cos⁻¹(0.93';
 const contents=['1500','1500 ×',outer,outer,outer+'cos⁻¹(',outer+inner,outer+inner+')',outer+inner+'))',outer+inner+'))'];
 const inverse={3:'SHIFT',4:'cos⁻¹(',5:inner,6:inner+')',8:'cos⁻¹(0.93) ≈ 21.565185°'};
 const display=id==='inverse'?inverse[pressed]:id==='deg'?'°':contents[pressed]||'Q = S × sin φ';
 let s=box(21,13,678,403,'#183347',dim,20)+box(49,37,622,109,'#0a2032')
  +(id==='deg'?box(65,45,86,36,'#12645b',mint,8):'')
  +text(77,71,'DEG',mint,24,'start')+text(646,123,display,pale,33,'end');
 for(const [i,k] of keys.entries()){
  const x=50+126*(i%5),y=i<5?172:260,w=k==='='?240:114;
  const active=i===pressed,selected=group.includes(i);
  s+=box(x,y,w,72,active?'#75572a':selected?'#155071':'#11293c',active?gold:dim)
    +text(x+w/2,y+46,k,active?gold:pale,27);
 }
 if(id==='deg')s+=line(65,88,65+86*lerp(t),88,mint,4);
 if(id==='sineE')s+=line(445,134,445+201*lerp(t),134,gold,4);
 if(id==='equalsQ')s+=line(445,319,445+201*lerp(t),319,gold,4);
 const hint={deg:'מצב מעלות',inverse:'מוצאים את הזווית',closeQ:pressed===6?'סוגרים את הקוסינוס ההפוך':'סוגרים את הסינוס',equalsQ:'שומרים את כל הספרות'};
 return s+text(360,388,hint[id]||'מקלידים ברצף אחד',mint,26);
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
 const hideR=id==='noR'||id==='pureX'||id==='clarifyX',missing=id==='missingR',p=hideR?(id==='noR'?lerp(t,0,1.35):1):0;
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
export const dropArt={branches,meters,baseline,difference,voltage,fraction,loading,power,calc,units,impedance,reactance,levels};
