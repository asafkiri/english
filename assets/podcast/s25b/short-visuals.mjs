// Q6, Summer 2025 B. All progress is relative to the current audio cue.
import {box,text,line,path,dot,lerp,arrow,sky,mint,gold,pink,pale,dim} from '../s26/board.mjs';

const dash='stroke-dasharray="7 8"';
const face='#102536';
const ring=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="none" stroke-width="5"/>';
const reveal=(t,delay,svg)=>'<g opacity="'+lerp(t,delay,.38)+'">'+svg+'</g>';
function trace(d,t,c,delay=0,duration=1.1,w=6){
 const k=lerp(t,delay,duration);
 return path(d,dim,w-2)+(k?path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-k)+'"'):'');
}
function fault(x,y){
 return '<path d="M'+x+' '+y+'l-36 43h21l-15 35 48-52h-24l18-26Z" fill="'+pink+'"/>';
}

// The meter spans the two terminals of a single pole. Closing Q removes
// the meter and lets the second transformer contribute to the fault at A.
function feeders(t,closed,reading){
 let out=text(355,37,closed?'שני מסלולים לנקודת הקצר':'אותו מופע משני צדי המפסק',pale,29)
  +trace('M20 217H121',t,pale,0,.38)+text(62,192,'22 kV',pale,27);
 for(const [i,c] of [sky,mint].entries()){
  const y=i?330:106,start=.16+i*.21;
  out+=trace('M121 217V'+y+'H199',t,c,start,.53)
   +ring(231,y,32,c)+ring(263,y,32,c)
   +text(247,y+(i?72:70),'T'+(i+1),c,29)
   +trace('M295 '+y+'H464',t,c,start+.49,.55)
   +text(375,y-18,i?'100 m':'20 m',c,27)
   +arrow(305,y,407,y,c,(t-start-.53)*2,0,5)
   +line(464,y-49,464,y+49,c,8)+text(539,y-13,'BB'+(i+1),c,28);
  if(!closed)out+=arrow(464,y,662,y,c,t*1.6,1.85,6);
 }
 out+=dot(121,217,pale,7)+line(464,155,464,179,sky,6)+line(464,281,464,256,mint,6)
  +dot(464,179,pale,8)+dot(464,256,pale,8)
  +text(347,226,closed?'Q סגור':'Q פתוח',gold,28);
 if(closed){
  const k=lerp(t,0,.58),angle=(1-k)*.6;
  out+=line(464,256,464-77*Math.sin(angle),256-77*Math.cos(angle),gold,6)
    +arrow(464,281,464,130,mint,(t-1.4)*1.55,0,5)
    +fault(455,60)+text(539,147,'A',pink,31)
    +reveal(t,1.7,text(596,224,'BB2 ↑ BB1',mint,26));
 }else{
  out+=line(464,256,421,193,gold,6)
    +trace('M464 161H607V181',t,gold,1,.7,4)+trace('M464 272H607V253',t,gold,1.22,.7,4)
    +ring(607,217,36,gold)+text(607,228,'V',gold,34)
    +reveal(t,1.85,text(587,403,reading?'10.05 V':'V = ?',gold,32));
 }
 return out;
}

// Both voltage drops are drawn to the same scale. The difference runs from
// the tip of the first phasor to the tip of the second phasor.
function phasors(t,stage){
 const scale=17, ox=59,oy=358;
 const x1=ox+6.31511*scale, y1=oy-11.31717*scale;
 const x2=ox+13.97714*scale, y2=oy-17.82141*scale;
 let out=line(ox,28,ox,oy,dim,3)+line(ox,oy,664,oy,dim,3)
   +text(40,29,'Im',pale,25)+text(660,397,'Re',pale,25);
 for(const v of [5,10,15]){
  const x=ox+v*scale,y=oy-v*scale;
  out+=line(x,oy-5,x,oy+5,pale,2)+text(x,396,v,pale,24)
    +line(ox-5,y,ox+5,y,pale,2)+text(27,y+9,v,pale,24);
 }
 const clock=stage>0?3:t;
 out+=arrow(ox,oy,x1,y1,sky,clock,0,6)+arrow(ox,oy,x2,y2,mint,clock,.37,6)
  +text(x1-35,y1-10,'ΔV₁',sky,27)+text(x2+24,y2-19,'ΔV₂',mint,27)
  +text(539,84,'ΔV₁',sky,28)+text(539,123,'6.315 + j11.317 V',pale,28)
  +text(539,177,'ΔV₂',mint,28)+text(539,216,'13.977 + j17.821 V',pale,28);
 if(stage>0){
  const k=stage===2?t+1.6:t;
  out+=arrow(x1,y1,x2,y2,gold,k,0,6)
    +reveal(k,.55,line(x1,y1,x2,y1,pale,3,dash)+text(x1+80,y1+34,'7.662',pale,24))
    +reveal(k,1.03,line(x2,y1,x2,y2,pale,3,dash)+text(x2+45,y1-43,'6.504',pale,24)
     +path('M'+(x2-14)+' '+y1+'v-14h14',pale,2))
    +text(542,273,'ΔV₂ − ΔV₁',gold,29)
    +reveal(t,stage===2 ? .35 : 1.35,text(542,316,stage===2?'10.05 V':'7.662 + j6.504 V',gold,stage===2?34:28));
 }
 return out;
}

function faultLoop(t){
 // Per-phase impedance here already includes the common grid referred to 400 V.
 let out=text(360,42,'קצר בין שני מופעים דרך השנאי העליון',pale,29)
  +box(26,95,138,211,face,sky)+text(95,155,'מקור',sky,32)+text(95,211,'400 V',pale,29)
  +text(95,267,'L1–L2',sky,25);
 for(const [i,c] of [sky,mint].entries()){
  const y=i?268:133;
  out+=line(164,y,605,y,dim,4)+box(295,y-34,151,68,face,c)
   +text(371,y+11,'Zₖ',c,34)+text(220,y-19,i?'L2':'L1',c,28);
 }
 out+=arrow(164,133,287,133,sky,t*2.4)+arrow(446,133,599,133,sky,t*2.4,1.1)
  +trace('M605 133V268',t,pink,.93,.5)
  +dot(605,133,pink)+dot(605,268,pink)+fault(616,159)+text(664,150,'A',pink,30)
  +arrow(605,268,456,268,mint,t*2.4,3.25)+arrow(295,268,171,268,mint,t*2.4,4.35)
  +reveal(t,1.55,text(360,368,'Zₖ + Zₖ = 2Zₖ',gold,34))
  +text(360,412,'בכל מופע נכללים הרשת, השנאי והכבל',pale,26);
 return out;
}

function parallelFeed(t){
 let out=text(360,44,'הפיצול מתחיל אחרי עכבת הרשת',pale,30)
  +trace('M18 213H215',t,gold,0,.67)+box(42,177,132,72,face,gold)
  +text(108,224,'jXₛ',gold,33)+text(109,295,'רשת',gold,28);
 for(const [i,c] of [sky,mint].entries()){
  const y=i?309:118;
  out+=trace('M215 213V'+y+'H574V213',t,c,.6+i*.2,1.25)
   +box(292,y-32,211,64,face,c)+text(398,y+10,i?'Z₂ = 5 + j23':'Z₁ ≈ 1 + j17.238',c,25)
   +arrow(509,y,568,y,c,(t-1.29-i*.18)*2.1,0,5);
 }
 return out+dot(215,213,pale,8)+dot(574,213,pale,8)
  +arrow(574,213,687,213,gold,(t-1.75)*1.7,0,6)+text(656,179,'A',pink,32)
  +text(391,222,'Z₁ ∥ Z₂',pale,32)+text(360,402,'כל העכבות במילי־אוהם',pale,26);
}

function decayPair(t){
 // Vertical axis is the fraction of the original aperiodic component, not K.
 const X=ms=>63+24*ms,Y=ratio=>328-219*ratio;
 let out=text(360,39,'החלק שנותר מהרכיב הדועך',pale,30)
  +line(X(0),Y(1)-10,X(0),Y(0),dim,3)+line(X(0),Y(0),X(25),Y(0),dim,3)
  +text(32,Y(1)+6,'1',pale,25)+text(32,Y(0)+8,'0',pale,25);
 for(let ms=0;ms<=25;ms+=5)out+=text(X(ms),363,ms,ms===10?gold:pale,25);
 out+=text(363,410,'זמן במילישניות',pale,26)+line(X(10),75,X(10),328,gold,3,dash);
 for(const [i,tau,c] of [[0,56.32569,sky],[1,26.71941,mint]]){
  const y=ms=>Y(Math.exp(-ms/tau));
  let curve='M'+X(0)+' '+y(0);
  for(let j=1;j<=Math.floor(125*lerp(t,.24*i,1.7));j++)curve+='L'+X(j/5)+' '+y(j/5);
  out+=path(curve,c,6)
   +reveal(t,.77+.24*i,dot(X(10),y(10),c,7)+text(X(10)+68,y(10)+(i?54:-28),Math.exp(-10/tau).toFixed(4),c,27))
   +text(570,i?299:137,i?'Q סגור':'Q פתוח',c,27);
 }
 return out;
}

const copper='#e4a36c';
function support(x,y){
 return box(x-24,y,48,61,'#254f6c',sky,3)
  +line(x-32,y+18,x+32,y+18,sky,5)+line(x-32,y+35,x+32,y+35,sky,5)
  +line(x-41,y+62,x+41,y+62,pale,7);
}
function measure(x,y,u,label,c){
 return line(x,y,u,y,c,3)+line(x,y-9,x,y+9,c,3)+line(u,y-9,u,y+9,c,3)
  +text((x+u)/2,y-19,label,c,26);
}
function barGeometry(t){
 let out=text(180,41,'מבט מהצד',pale,30)+text(542,41,'חתך הפסים',pale,30)
  +line(352,30,352,407,dim,2)
  +box(18,210,315*lerp(t,0,.7),37,copper,gold,3)+support(63,249)+support(288,249)
  +line(63,124,63,207,dim,2,dash)+line(288,124,288,207,dim,2,dash)
  +reveal(t,.05,measure(63,125,288,'ℓ = 45 cm',sky))
  +text(176,375,'בין מבודדים',sky,29);
 // In the cross section the centre spacing, height and thickness share a scale.
 for(const [i,x] of [395,500,605].entries()){
  const h=126*lerp(t,.2+i*.2,.68);
  out+=box(x-10.5,298-h,21,h,copper,gold,1)+line(x,127,x,168,dim,2,dash);
 }
 return out+reveal(t,.52,measure(395,125,500,'5 cm',mint)+measure(500,125,605,'5 cm',mint)
    +text(447,156,'d',mint,25)+text(553,156,'d',mint,25))
  +reveal(t,1.06,path('M628 172H649M638 172V298M628 298H649',pale,3)
   +'<g transform="translate(681 235) rotate(-90)">'+text(0,0,'h = 6 cm',pale,25)+'</g>')
  +reveal(t,1.5,path('M489.5 309V336M510.5 309V336M489.5 325H510.5',pale,3)
   +text(500,376,'b = 1 cm',pale,27));
}

function barBend(t){
 // The force acts across phases. The plane containing the deflection and
 // the length is shown here, with the displacement magnified for clarity.
 const k=lerp(t,.15,1.65),sag=86*k;
 let out=text(360,43,'כפיפה בין שני מבודדים',pale,32)
  +support(88,199)+support(632,199)+line(88,186,632,186,dim,4,dash)
  +path('M40 186H88C245 186 250 '+(186+sag)+' 360 '+(186+sag)+'S475 186 632 186H680',copper,24)
  +dot(88,186,pale,7)+dot(632,186,pale,7)
  +text(360,112,'F',pink,34);
 for(const x of [178,270,360,450,542]){
  const u=(x-88)/544;
  const y=159+sag*16*u*u*(1-u)*(1-u);
  out+=arrow(x,x===360?124:89,x,y,pink,t*1.5,.08,5);
 }
 return out+measure(88,351,632,'ℓ = 45 cm',sky)+text(360,407,'כוח בניצב לפס · הסטייה מוגדלת',pale,25);
}

// Slow the oscillation down to make the mode shape visible.
function vibrate(t){
 const a=t>=10?39:61*Math.sin(t*4.8)*Math.exp(-.12*t);
 return text(360,53,'תנודה חופשית בין התמיכות',pale,31)
  +line(51,193,670,193,dim,3,dash)+support(88,205)+support(632,205)
  +path('M40 193H88C245 193 250 '+(193+a)+' 360 '+(193+a)+'S475 193 632 193H680',copper,23)
  +dot(88,193,pale,7)+dot(632,193,pale,7)+dot(360,193+a,mint,10)
  +text(360,389,'הילוך איטי · הסטייה מוגדלת',pale,27);
}

function stress(t,compare){
 const x=n=>49+618*n/3000;
 let out=text(360,46,'מאמץ כפיפה',pale,32)+text(360,85,'kgf/cm²',pale,27);
 for(const [i,k,amount,c] of [[0,'1.68780',2002,mint],[1,'1.9',2537,pink]]){
  if(i&&!compare)continue;
  const y=compare?177+i*133:248;
  const p=lerp(t,.15+i*.7,1.38);
  out+=text(53,y-20,(i?'K = ':'K ≈ ')+k,c,29,'start')+box(49,y,618,34,'#25435c','none',4)
   +box(49,y,(x(amount)-49)*p,34,c,'none',4)
   +reveal(t,1.49+i*.7,text(x(amount)-17,y+27,i?'2,537':'2,002',face,27,'end'));
 }
 return out+line(x(2500),142,x(2500),360,gold,5,dash)+text(x(2500),125,'2,500',gold,29)
   +text(360,403,compare?'השורה התחתונה להשוואה בלבד':'הקו המקווקו מסמן את הגבול המותר',pale,26);
}

function bands(t,result){
 const x=f=>52+3.04*f;
 let out=text(360,51,'תחומי התהודה של הפס',pale,31)
  +line(x(0),269,x(200),269,pale,4);
 for(const n of [0,50,100,150,200])out+=line(x(n),269,x(n),280,pale,3)+text(x(n),314,n,pale,25);
 for(const [i,v] of [50,100].entries()){
  const w=(x(v*1.1)-x(v))*(result?1:lerp(t,i*.4,1.2));
  out+=box(x(v)-w,176,w*2,91,'#883e50',pink,2)
   +text(x(v),150,i?'90–110':'45–55',pink,27);
 }
 if(result){
  const y=268-143*lerp(t,.12,1.3);
  out+=line(x(177.5),269,x(177.5),y,mint,6)+dot(x(177.5),269,mint,10)
    +text(x(177.5),y-20,'177.5 Hz',mint,29);
 }
 return out+text(360,390,'תדר בהרצים',pale,27);
}

export const shortVisuals={
 meterOpen:t=>feeders(t,false,false),
 meterRead:t=>feeders(t,false,true),
 feedPair:t=>feeders(t,true,false),
 dropPair:t=>phasors(t,0),
 subtractDrops:t=>phasors(t,1),
 dropLength:t=>phasors(t,2),
 faultLoop,parallelFeed,decayPair,barGeometry,barBend,vibrate,
 stressOnly:t=>stress(t,false),stressCompare:t=>stress(t,true),
 resonances:t=>bands(t,false),resonanceResult:t=>bands(t,true)
};
