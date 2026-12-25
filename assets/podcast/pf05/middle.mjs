import {C,S,B,G,O,V,A,P,PB,PG,PO,W,box,path,line,dot,arrow,label as T,dim,bar,flow,ramp as R,wave} from '../busbars/ink.mjs';

const L='#c1d1da',PV='#f2eefb';
const opacityGroup=(opacity,art)=>'<g opacity="'+opacity+'">'+art+'</g>';
const row=(text,c=G,fill=PG)=>box(25,345,670,54,fill,10)+T(360,382,text,26,c);
const sub=(x,y,base,i,c=C,size=29)=>T(x,y,base,size,c).replace('</text>','<tspan dy="6" font-size="21">'+i+'</tspan></text>');
const cap=(x,y,c=G)=>line(x,y-43,x,y-7,c,5)+line(x-23,y-7,x+23,y-7,c,6)+line(x-23,y+7,x+23,y+7,c,6)+line(x,y+7,x,y+43,c,5);
const motor=(x,y)=>dot(x,y,32,W,B,4)+T(x,y+10,'M',29,B);
const pulse=(x,y,t,c)=>dot(x,y,9+6*wave(t,2.37),W,c,3)+dot(x,y,5,c);
function curve(x,y,r,a,b,c=V){
 return path('M'+(x+r*Math.cos(a))+' '+(y+r*Math.sin(a))+'A'+r+' '+r+' 0 0 '+Number(b>a)+' '+(x+r*Math.cos(b))+' '+(y+r*Math.sin(b)),c,4);
}
function losses(mode,t){
 if(mode==='wire'){
  const end=393+66*R(t,.6,1.75),diam=38+13*R(t,2.05,1.15);
  return T(260,46,'מוליך מופע אחד',28)+bar(65,151,end-65,diam)+dim(65,end,116,'ℓ',B)
   +box(140,225,242,68,PO)+T(261,269,'התנגדות סגולית',25,O)+T(106,269,'ρ',30,O)
   +line(488,42,488,304,L,2)+T(594,60,'מבט מהקצה',25)+dot(596,186,74,'#f7e0c7',A,3)
   +dot(596,186,diam*1.05,'#eba15e',A,3)+T(596,195,'A',29,C)+T(596,307,'שטח חתך',26,S)
   +row('האורך במונה ושטח החתך במכנה');
 }
 const k=1-.32*R(t,.25,2.2);
 let s=T(174,43,'שלושת המופעים',27)+T(530,43,'אותה התנגדות',27);
 for(let i=0;i<3;i++){
  const y=126+82*i;
  s+=T(51,y+8,'L'+(i+1),25,S)+line(86,y,307,y,C,4)+flow('M89 '+y+'H306',t,B,7,43*k)+box(161,y-13,74,26,PO,2,O,3);
  for(let j=0;j<3;j++)s+=opacityGroup(k*k,path('M'+(176+21*j)+' '+(y-24)+'q-9 -7 0 -15t0 -15',O,3.8));
 }
 for(const [y,name,n,c] of [[125,'זרם',k,B],[251,'הפסדי חום',k*k,O]]){
  s+=T(520,y-24,name,26,c)+box(362,y,318,40,P,6)+box(362,y,318*n,40,c,6);
 }
 return s+row('כשהזרם קטן, ההפסדים קטנים לפי ריבוע הזרם');
}
function lead(t){
 let s=T(188,44,'זרם הקבל',27,G)+line(275,34,332,34,G,5)+T(454,44,'מתח',27,B)+line(511,34,568,34,B,5);
 const time=71+546*R(t,.1,4.1);
 s+=arrow(37,187,679,187,S,2)+T(656,224,'זמן',23,S);
 for(const [advance,c] of [[Math.PI/2,G],[0,B]]){
  const yy=x=>187-93*Math.sin((x-172)/398*2*Math.PI+advance);
  const d='M'+Array.from({length:201},(_,i)=>(50+3*i)+' '+yy(50+3*i).toFixed(1)).join('L');
  s+=path(d,c,4.8)+dot(time,yy(time),8,c,W,2);
 }
 return s+line(time,78,time,289,S,2,'4 7')+line(172,94,172,311,G,2,'5 6')+line(271.5,94,271.5,311,B,2,'5 6')+arrow(172,310,271.5,310,S,2.5,11,true)+T(412,319,'רבע מחזור',25)+row('זרם הקבל מגיע לשיא לפני המתח');
}
function phasor(mode,t){
 const isCap=['capacitorI','capacitorQ'].includes(mode);
 const sign=isCap?-1:1;
 const first=mode==='why';
 const c=isCap?G:O;
 const x0=isCap?178:53,dx=isCap?0:220,dy=isCap?93:88;
 const x1=x0+dx,y0=186,y1=y0+sign*dy,y2=y0-sign*dy;
 const on=first ? .42 : ['upQ','capacitorQ'].includes(mode) ? .36+.64*R(t,.08,.9) : 1;
 const q=T(182,44,isCap?'זרם הקבל':'זרם המנוע',28,c)+T(552,44,'הספק למופע',28)+line(360,69,360,308,L,2);
 let a='';
 for(const d of [0,360])a+=arrow(x0+d,y0,328+d,y0,S,3,12)+T(314+d,y0-13,d?'P':'U',24,S);
 a+=arrow(x0,y0,x1,y1,c,5)+T(x1+(isCap?38:24),y1+6,'I',29,c);
 if(!isCap)a+=line(x1,y0,x1,y1,S,2,'5 5')+curve(x0,y0,77,0,Math.atan2(dy,dx),O)+(!['star','reflect'].includes(mode)?T(166,219,'−φ',25,O):'');
 if(['reflect','star'].includes(mode)){
  const v=mode==='star'?R(t,2.3,3.8):R(t,.12,2.1);
  a+=line(x1,y1,x1,y2,L,2.5,'5 5')+arrow(x0,y0,x1,y2,V,4)+T(x1+24,y2+8,'I*',26,V);
  a+=dot(x1,y0+sign*dy*(1-2*v),8,V,W,2);
 }
 if(!isCap)a+=opacityGroup(on,line(x0+360,y0,x1+360,y2,V,4.5)+line(x0+360,y0,x1+360,y0,B,5));
 a+=opacityGroup(on,arrow(x1+360,y0,x1+360,y2,c,5)+T(x1+360+(isCap?50:35),y2+8,isCap?'−Q':'+Q',25,c));
 if(first||mode==='capacitorI')a+=pulse(x1,y1,t,c);
 else if(!['star','reflect'].includes(mode))a+=pulse(x1+360,y2,t,c);
 if(mode==='star')a+=T(552,292,'S = U · I*',31,V);
 return q+a+row(isCap?'זרם מקדים נותן הספק היגבי שלילי':first?'ביחס למתח, חץ הזרם מפגר':mode==='reflect'||mode==='star'?'הצמדה משקפת את החץ ביחס לציר האופקי':'זרם מפגר נותן הספק היגבי חיובי');
}
const triModes=['fixedP','lower','shorten','supplyI','puzzle','sameQ','extendP','angle','hyp','target','formula','diff','cosine'];
function triangle(mode,t){
 const heat=['sameQ','extendP','angle','hyp'].includes(mode);
 const compare=['cosine','target','formula','diff'].includes(mode);
 const same=mode==='sameQ';
 const x0=57,y=293,y1=66,old=heat?305:474;
 const v=same?0:['lower','extendP','fixedP'].includes(mode)?R(t,.25,2.45):mode==='puzzle'?R(t,.3,4.4):mode==='target'?R(t,1,2.3):1;
 const x=old+(heat?207*v:0),Y=y1+(heat?0:143*v);
 const ang=Math.atan2(y-Y,x-x0),ang1=Math.atan2(y-y1,old-x0);
 let s=path('M'+x0+' '+y+'L'+x+' '+Y+'V'+y+'Z','none',0,heat?PB:PG);
 s+=line(x0,y,old,y1,V,4,'8 8')+dot(old,y1,6,V)+T(heat?172:235,heat?137:151,'S₁',29,V);
 s+=arrow(x0,y,x,y,B,6)+T((x0+x)/2,329,'P',27,B);
 if(heat){
  s+=line(old,y1,old,y,L,2.5,'6 6')+line(old,y1,575,y1,O,2,'6 6')+arrow(x,y,x,Y,O,5);
  s+=arrow(598,y,598,y1,O,3.5,13,true)+T(645,187,'Q',29,O);
  if(!same)s+=T(409,48,'תוספת עומס',24,B)+arrow(old,66,x,66,B,4);
  else s+=T(445,196,'גובה קבוע',26,O)+pulse(598,66,t,O);
 }else{
  s+=line(old,y1,old,y,L,2,'7 6')+line(old,y1,637,y1,L,2,'7 6')+line(x,y,639,y,L,2,'7 6');
  s+=arrow(629,y,629,y1,O,4)+T(671,187,'Q₁',28,O);
  s+=line(x,Y,561,Y,L,2.5,'4 5')+arrow(541,y,541,Y,B,4)+T(585,(y+Y)/2+7,'Q₂',25,B);
  if(v>.16)s+=arrow(541,y1,541,Y,G,5)+sub(582,(y1+Y)/2+4,'Q','C',G,25);
 }
 s+=arrow(x0,y,x,Y,v>.06?G:V,5)+dot(x0,y,6,C);
 if(v>.95)s+=T(heat?365:342,heat?184:270,'S₂',26,G);
 if(compare||mode==='angle'||mode==='puzzle'){
  s+=curve(x0,y,69,0,-ang1,V)+curve(x0,y,142,0,-ang,G);
  if(!heat&&v>.8)s+=T(171,245,'φ₁',24,V)+T(238,286,'φ₂',24,G);
 }
 if(mode==='formula')s+=pulse(629,y1,t,O);
 if(mode==='diff'||mode==='lower')s+=pulse(541,Y,t,G);
 if(mode==='shorten'||mode==='hyp'||mode==='supplyI'){
  const m=.1+.79*R(t,0,2.5);
  s+=pulse(x0+(x-x0)*m,y+(Y-y)*m,t,G);
 }
 if(mode==='angle'||mode==='cosine')s+=pulse(x0+142*Math.cos(ang),y-142*Math.sin(ang),t,G);
 if(mode==='fixedP')s+=pulse(x0+(x-x0)*R(t,.2,2.8),y,t,B);
 return s+row(({fixedP:'הבסיס נשאר באותו אורך',lower:'הפיצוי נגרע מהגובה',shorten:'היתר החדש קצר יותר',supplyI:'דרישת הזרם מהרשת קטנה',sameQ:'לגוף החימום אין רכיב היגבי',extendP:'גוף החימום מוסיף הספק פעיל',angle:'הזווית קטנה למרות העלייה בעומס',hyp:'היתר החדש ארוך יותר',target:'משווים את שתי הזוויות',formula:'תחילה קוראים את הזווית הקיימת',diff:'את הגובה הרצוי מחסרים מהגובה הקיים',cosine:'קוסינוס הוא היחס בין הבסיס ליתר',puzzle:'מה יקרה אם גם הבסיס ישתנה?'})[mode]);
}
function meter(mode,t){
 const locate=mode==='locate',trace=mode==='trace',motorSide=['meterMotor','motorField'].includes(mode);
 let s=T(61,71,'רשת',26,S)+T(326,71,'לוח ראשי',27)+T(637,71,'מנוע',26,B);
 s+=box(235,86,181,226,PG)+line(35,151,644,151,C,5)+motor(647,151)+line(326,151,326,208,G,5)+cap(326,251)+dot(326,151,8,G)+T(326,334,'קבלים',24,G);
 if(locate)s+=pulse(326,151,t,G);
 if(trace||mode==='central'){
  const d=trace?R(t,.25,2.8):1;
  s+=line(326,151,326-291*d,151,G,10)+pulse(326-291*d,151,t,G)+dim(37,326,110,'קטע משותף',G);
 }
 if(motorSide)s+=line(326,151,611,151,B,7)+flow('M326 151H611',t,W,3,42);
 for(const [x,c,w] of [[136,G,1-.35*R(t,.15,2.35)],[511,B,1]]){
  s+=dot(x,151,25,W,c,4)+T(x,161,'A',27,c);
  if(!trace&&!locate){
   s+=T(x,219,x===136?'זרם ההזנה':'זרם המנוע',24,c)+box(x-77,241,154,18,P,5)+box(x-77,241,154*w,18,c,5);
  }
 }
 if(mode==='meterMotor')s+=dot(511,151,32+6*wave(t,2),'none',B,3);
 if(mode==='motorField'){
  const v=t*2;
  s+=dot(646,270,42,PB,B,2)+arrow(646-31*Math.cos(v),270-31*Math.sin(v),646+31*Math.cos(v),270+31*Math.sin(v),O,4,11);
 }
 return s+row(motorSide?'המד שבענף המנוע רואה רק את זרם המנוע':trace?'עוקבים מהחיבור חזרה אל המקור':locate?'הנקודה הירוקה מסמנת את הצומת':'זרם ההזנה קטן, זרם המנוע נשאר קבוע');
}
function positions(t){
 let s=T(54,36,'מקור',23)+T(209,36,'ראשי',23)+T(376,36,'משנה',23)+T(500,36,'מנוע',23);
 for(let i=0;i<3;i++){
  const y=77+i*97,x=[461,376,209][i],sel=Math.min(2,Math.floor(t/1.4))===i;
  s+=line(53,y,500,y,S,4)+line(53,y,x,y,G,sel?10:6)+dot(53,y,6,G)+motor(507,y);
  for(const X of [209,376])s+=box(X-5,y-12,10,24,C,1);
  s+=line(x,y,x,y+28,G,4)+line(x-16,y+28,x+16,y+28,G,4)+line(x-16,y+38,x+16,y+38,G,4)+line(x,y+38,x,y+58,G,4)+dot(x,y,7,G);
  s+=box(553,y-22,145,55,sel?G:PG)+T(625,y+14,['יחידני','קבוצתי','מרכזי'][i],26,sel?W:G);
  if(sel)s+=flow('M'+x+' '+y+'H53',t,W,3,81);
 }
 return s+row('הקו העבה מסמן היכן הזרם יכול לקטון');
}
function heater(t){
 const v=R(t,.15,.75);
 let s=T(133,66,'הזנה',27)+T(598,66,'מנוע',27,B)+line(59,124,592,124,C,5)+motor(602,124)+dot(310,124,8,O);
 s+=line(310,124,310,154,O,4)+line(310,154,310-40*(1-v),154+42*v,O,5)+line(310,196,310,238,O,4);
 s+=dot(310,154,5,O)+dot(310,196,5,O)+box(258,238,104,68,PO,7,O,3);
 s+=path('M275 272l9 -17l14 34l14 -34l14 34l12 -34l9 17',O,4);
 s+=T(498,285,'גוף חימום',27,O);
 for(let i=0;i<3;i++)s+=opacityGroup(v,path('M'+(381+i*19)+' '+(237-wave(t,1.8)*8)+'q-12 -10 0 -20t0 -20',O,3));
 return s+row('הענף החדש מוסיף הספק פעיל');
}
function compare(t){
 let s=line(360,45,360,315,L,2);
 for(let i=0;i<2;i++){
  const x=41+i*352,v=R(t,.05,2.2),X=x+177+(i?0:v*106),y=i?96+110*v:96;
  s+=T(x+139,49,i?'תוספת קבלים':'תוספת חימום',27,i?G:O);
  s+=line(x,264,x+177,96,V,4,'7 7')+line(x+177,96,x+177,264,L,2,'6 6');
  s+=arrow(x,264,X,264,B,5)+arrow(X,264,X,y,O,4)+arrow(x,264,X,y,G,5)+dot(x+177,96,5,V);
  s+=T(x+139,314,i?'היתר מתקצר':'היתר מתארך',25,i?G:O);
 }
 return s+row('אותו מתח, אבל רק מימין ההספק הפעיל נשמר');
}
function field(t){
 const a=t*1.45;
 let s=T(195,50,'מנוע סינכרוני בריקם',26)+dot(194,193,106,PB,B,4)+dot(194,193,78,W,S,2.5);
 for(let j=0;j<12;j++)s+=dot(194+92*Math.cos(j*Math.PI/6),193+92*Math.sin(j*Math.PI/6),7,W,O,3);
 s+='<g transform="translate(194 193) rotate('+a*180/Math.PI+')">'+box(-63,-20,63,40,B,3)+box(0,-20,63,40,O,3)+dot(0,0,6,W)+'</g>';
 s+=box(500,70,174,229,P)+T(587,111,'רשת',27)+arrow(558,156,327,156,B,5)+T(430,138,'P',25,B)+arrow(327,235,558,235,G,5)+T(430,216,'Q',25,G);
 s+=pulse(339+201*R(t,.3,2.25),235,t,G);
 return s+row('בעירור מתאים מתקבל פיצוי קיבולי');
}
function joined([x,y],[X,Y],color,curr,t){
 const d=Math.hypot(X-x,Y-y)/2;
 const a=(Math.atan2(Y-y,X-x)*180/Math.PI)-90;
 const yMark=-d+(d-13)*R(t,.02,1.4),u=curr?color:S;
 return '<g transform="translate('+((x+X)/2)+' '+((y+Y)/2)+') rotate('+a+')">'+line(0,-d,0,-43,u,4)+cap(0,0,u)+line(0,43,0,d,u,4)+(curr?dot(0,yMark,6,color)+dot(0,-yMark,6,color):'')+'</g>';
}
function wiring(mode,t){
 if(mode==='where'){
  let s=T(354,45,'לוח ראשי',28)+arrow(42,108,623,108,C,4)+motor(630,108)+line(354,108,354,173,G,5)+dot(354,108,8,G);
  s+=box(156,173,395,145,PG,17,G,3)+T(354,214,'סוללת קבלים',27,G)+line(355,231,355,304,L,2);
  s+=path('M239 240L203 294H275Z',V,5)+path('M458 237V271L428 295M458 271L488 295',B,5)+dot(458,271,6,B);
  return s+pulse(354,108,t,G)+row('המיקום בלוח אינו קובע את החיבור הפנימי');
 }
 let s=line(360,27,360,322,L,2);
 for(let j=0;j<2;j++){
  const X=182+354*j, color=j?B:V,chosen=mode==='inside'?j===Number(t>3.1):mode==='wye'?j:!j;
  const points=[[X,96],[X-108,263],[X+108,263]],center=[X,207];
  const pts=points.map((p,i)=>j?[p,center]:[p,points[(i+1)%3]]);
  if(chosen)s+=box(X-162,12,324,315,j?PB:PV,16);
  s+=T(X,53,j?'כוכב סימטרי':'משולש',28,color);
  for(const [i,[p,q]] of pts.entries())s+=joined(p,q,color,i===0&&chosen,t);
  for(const [i,[x,y]] of points.entries()){
   s+=dot(x,y,6,C)+T(x+(i?0:-49),y+(i?39:6),'L'+(i+1),23,S);
  }
  if(j)s+=dot(...center,7,B);
  if(chosen){
   for(const p of pts[0])s+=pulse(...p,t,color);
  }
 }
 return s+row(mode==='inside'?'שני חיבורים אפשריים באותו מקום':mode==='wye'?'בכוכב כל קבל מגיע לנקודה המשותפת':'במשולש כל קבל מחבר בין שני קווי מופע');
}
function calculator(mode,t){
 const find=mode==='acos',x=423,y=264;
 const theta=.6;
 let s=box(41,25,282,291,C,20)+box(59,46,246,76,PG,9)+T(181,98,find?(t<2.15?'cos φ':'φ'):(t<2?'φ':'tan φ'),33,G);
 const key=(x,y,w,n,on)=>box(x,y,w,58,on?'#9af0c6':P,9)+T(x+w/2,y+39,n,26,C);
 s+=key(59,143,115,'SHIFT',find&&t<1.2)+key(190,143,115,'cos',find&&t>=1.2)+key(59,221,115,'DEG',false)+key(190,221,115,'tan',!find);
 s+=T(528,55,find?'מחפשים זווית':'מוצאים את הגובה',27)+line(x,y,666,y,B,5)+line(x,y,666,98,V,5)+line(666,98,666,y,O,4);
 const v=R(t,.2,1.7);
 s+=curve(x,y,78,0,-theta*(find?v:1),G)+T(533,241,'φ',28,G);
 s+=find?line(x,y,423+243*v,y,B,8):arrow(666,y,666,y-166*v,G,6);
 return s+row(find?'פעולת הקוסינוס ההפוך מחזירה זווית':'במקרה ההשראי הזווית חיובית');
}
function capacitor(mode,t){
 let s=T(360,47,'הפיצוי הכולל',28,G)+box(269,62,182,63,PG,12,G,3)+sub(355,103,'Q','C',G,30);
 const selected=mode==='branch';
 for(let i=0;i<3;i++){
  const x=145+215*i, hot=selected?i===1:true;
  const c=hot?G:S;
  if(hot)s+=box(x-80,183,160,145,mode==='freq'?PB:PG);
  s+=path('M360 125V157H'+x+'V180',G,3)+dot(x,180,5,G);
  s+=cap(x,241,c)+T(x,315,'C',27,c);
  if(mode==='freq'){
   const amp=8+7*wave(t,2.37);
   let d='M'+Array.from({length:46},(_,j)=>(x-45+2*j)+' '+(204-amp*Math.sin((j+12*t)*Math.PI/22.5)).toFixed(2)).join('L');
   s+=path(d,B,3);
  }
  if(mode==='parts'){
   const v=R(t,.3,2.3);
   s+=dot(360+(x-360)*Math.min(1,1.25*v),157+22*Math.max(0,5*v-4),8,G,W,2);
  }
 }
 if(mode==='total')s+=pulse(443,94,t,G)+T(508,102,'var',26,S);
 if(selected){
  s+=arrow(422,204,422,278,B,3,10,true)+pulse(360,202,t,B)+pulse(360,280,t,B);
 }
 return s+row(({parts:'אותו קיבול בכל אחד משלושת הענפים',total:'במונה מציבים את ההספק הכולל בוואר',freq:'שלושה קבלים זהים באותו תדר',branch:'מתח בין שני הדקים של קבל אחד'})[mode]);
}
function ratio(mode,t){
 let s=line(360,24,360,315,L,2);
 const squares=mode==='area'||mode==='ratio';
 for(let j=0;j<2;j++){
  const x=183+355*j,c=j?B:V;
  s+=T(x,47,j?'כוכב':'משולש',27,c);
  if(squares){
   const size=187*(j?1/Math.sqrt(3):1),h=mode==='ratio'?size*(1-.92*R(t,1.4,2)):size*R(t,.1,2);
   const a=x-size/2;
   s+=box(a,257-size,size,size,W,1,L,2)+box(a,257-h,size,h,j?PB:PV,1,c,3)+line(a,257,a+size,257,c,5);
   if(mode==='area')s+=T(x,261-size/2,j?'U² / 3':'U²',25,c);
   s+=T(x,301,j?'U / √3':'U',26,c);
  }else{
   const v=mode==='three'?1:R(t,.05,2.3);
   s+=T(x,99,'קיבול לענף',24,S);
   const w=88*(1+(j?2*v:0));
   s+=box(x-132,145,264,65,P,6)+box(x-132,145,w,65,j?PB:PV,5,c,3);
   if(j)for(const a of [88,176])s+=line(x-132+a,146,x-132+a,209,c,2,'5 4');
   if(mode==='three')s+=box(x-132+(j?88*R(t,.1,1.4)+88*R(t,1.7,1.4):0),145,88,65,'none',5,G,5);
   s+=sub(x-10,268,'C',j?'Y':'Δ',c,30);
  }
 }
 return s+row(({ratio:'בכוכב המתח בענף נמוך פי שורש שלוש',area:'שטח הריבוע בכוכב הוא שליש מהשטח במשולש',inverse:'מכנה קטן פי שלושה נותן קיבול גדול פי שלושה',three:'אותו פיצוי, אותו תדר ואותו מתח שלוב'})[mode]);
}
function plate(mode,t){
 let s=box(390,36,298,277,PV,18,V,3)+T(539,95,'לוחית היצרן',29,V)+line(428,122,652,122,V,2);
 for(const x of [408,670])for(const y of [55,294])s+=dot(x,y,5,V);
 s+=sub(462,184,'U','n',V)+T(575,183,'מתח',26,C)+sub(462,255,'Q','C',V)+T(575,254,'הספק',26,C);
 if(mode==='name'){
  for(const x of [88,176,264])s+=box(x-30,99,60,160,P,9,S,3)+cap(x,179,G)+box(x-14,79,28,21,S,4);
  s+=T(176,307,'סוללת קבלים',26,S)+pulse(421,t<2?177:248,t,V);
 }else{
  const v=R(t,.4,2);
  s+=T(185,95,'במתח העבודה',27,G)+line(37,122,318,122,G,2);
  for(const [y,d,label] of [[164,.79,'U′'],[234,.79**2,'Q′']]){
   s+=box(94,y,217,29,P,4)+box(94,y,217*(1-v+v*d),29,G,4);
   s+=label==='U′'?T(53,y+24,label,25,G):sub(47,y+24,label,'C',G,25);
  }
 }
 return s+row(mode==='name'?'המתח וההספק הנקובים מופיעים כזוג':'הפיצוי בפועל תלוי במתח העבודה');
}
function draw(mode,t){
 if(['wire','squareLoss'].includes(mode))return losses(mode,t);
 if(mode==='lead')return lead(t);
 if(['why','upQ','star','reflect','motorQ','capacitorI','capacitorQ'].includes(mode))return phasor(mode,t);
 if(triModes.includes(mode))return triangle(mode,t);
 if(['meters','meterMotor','locate','trace','central','motorField'].includes(mode))return meter(mode,t);
 if(mode==='positions')return positions(t);
 if(mode==='heater')return heater(t);
 if(mode==='compare')return compare(t);
 if(mode==='field')return field(t);
 if(['where','inside','delta','wye'].includes(mode))return wiring(mode,t);
 if(['acos','tangent'].includes(mode))return calculator(mode,t);
 if(['parts','total','freq','branch'].includes(mode))return capacitor(mode,t);
 if(['ratio','area','inverse','three'].includes(mode))return ratio(mode,t);
 if(['name','rated'].includes(mode))return plate(mode,t);
 throw Error('Unknown lesson 5 drawing: '+mode);
}
export function render({scene},seconds){
 return box(0,0,720,410,W,0)+draw(scene,seconds);
}
