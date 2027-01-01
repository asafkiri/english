// 97162, spring A 2025, p. 2. Each diagram is a pure function of the cue
// and its clock. A paused seek must not disclose the next numerical result.
import {arrow,box,dim,dot,flow,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';
import {loop as oven,wiring} from '../a25/home-loop.mjs';

const has=(id,ids)=>ids.split(' ').includes(id);
const ink='#091b2b',blue='#18354b',metal='#b3ccdf',earth='#453733';
const header=s=>text(360,39,s,pale,31);
const foot=(s,c=pale)=>box(10,369,700,55,blue)+text(360,407,s,c,30);
const tag=(x,y,w,s,c=pale)=>box(x-w/2,y-31,w,62,ink,c)+text(x,y+11,s,c,31);
const dash='stroke-dasharray="10 10"';

// A single-line diagram: ratings refer to one pole. Only representative
// outgoing circuits are shown. A count of outlets is not a trip current.
export function loads(t,id){
 if(id==='order'){
  let s=header('בדיקת הזרם בכל מופע');
  for(const [i,[symbol,label,meaning,c]] of [
   ['I<tspan dy="8" font-size="22">b</tspan>','עבודה','תלוי בעומס',pale],['Iₙ','מבטח ראשי','63 A',gold],['I′z','כבל','אחרי תיקון',mint]
  ].entries()){
   const x=111+249*i;
   s+=text(x,113,label,c,29)+tag(x,184,176,symbol,c)+text(x,316,meaning,c,29)
    +arrow(x,220,x,273,c,t,.28*i,6);
   if(i)s+=text(x-125,199,'≤',pale,41);
  }
  return s+foot('הזרם הנקוב צריך להתאים לכבל',gold);
 }
 const early=has(id,'intro introMain introOut roles topic');
 const main=has(id,'introMain feed which rating precision topic');
 const output=has(id,'class outgoing ev charging');
 const highlight=has(id,'ev charging introOut roles summary');
 const rating=id==='intro'?'?':early?'63 A':'3 × 63 A';
 const c=output?metal:gold;
 let s=header(early?'כבל הזנה ומעגלים יוצאים':output?'לוח מסוג II · בודקים את היציאות':'הזנת הבית')
  +text(96,120,'מהרשת',pale,29)+arrow(169,109,238,109,c,t)
  +tag(360,109,222,rating,c)+text(587,120,'מפסק ראשי',c,29)
  +arrow(360,143,360,183,c,t,.33)+line(115,189,605,189,sky,9);
 for(const [i,[name,n]] of [['תאורה',10],['בתי תקע',16],['טעינה',20]].entries()){
  const x=115+245*i;
  const active=highlight&&i===2,clr=active?mint:main||highlight?metal:pale;
  const label=early?active?'20 A':'?':'C'+n;
  s+=dot(x,189,sky,7)+arrow(x,196,x,235,clr,t,.53+i*.17,5)
   +tag(x,274,166,label,clr)+text(x,348,early?'יציאה':name,clr,30);
 }
 return s+foot(early?'כל מבטח מגן על חלק אחר של המתקן':
  highlight?'עמדת הטעינה · זרם נקוב מרבי ביציאות':
  output?'משווים בין המא״זים היוצאים':
  'זרם הראשי נתון לכל מופע בנפרד',highlight?mint:output?sky:gold);
}

// Cross-sections show each copper conductor inside its insulation. The
// sheath and the pipe are distinct. No pipe burial depth is inferred.
function cable(y,r){
 let s=dot(360,y,metal,r+9)+dot(360,y,ink,r)+dot(360,y,dim,r*.84)+dot(360,y,blue,r*.77);
 for(let i=0;i<5;i++){
  const a=i*Math.PI*.4,x=360+r*.43*Math.sin(a),cy=y-r*.43*Math.cos(a);
  s+=dot(x,cy,[pink,gold,pale,sky,mint][i],r*.228)+dot(x,cy,'#d77f45',r*.137);
 }
 return s;
}
function tape(t,id){
 const reveal=has(id,'width along'),along=id==='along';
 let s=header('פני הקרקע')+box(14,64,692,295,earth)+line(14,64,706,64,mint,6)
  +line(178,187,637,187,gold,17)+text(424,156,'סרט אזהרה',gold,31);
 if(along){
  s+=box(178,259,459,63,metal,'none',4)+box(178,269,459,43,ink,'none',3)
   +line(178,290,637,290,dim,20)+text(412,243,'צינור וכבל',pale,28)
   +arrow(183,187,628,187,ink,t,0,5)+arrow(183,290,628,290,pale,t,0,5);
 }else s+=cable(282,60)+text(558,292,'צינור וכבל',pale,29);
 if(id==='rule'){
  const y=85+59*lerp(t);
  s+=path('M94 39L163 '+y+'l53 14l-6 -45',pale,9);
 }else{
  s+=line(145,64,195,64,pale,4)+arrow(165,66,165,181,pale,t,0,6)
    +line(145,187,182,187,pale,4)+text(81,136,reveal?'≥ 25 cm':'h = ?',pale,29);
 }
 return s+foot(along?'הסרט עובר מעל הצינור לכל אורכו':
  id==='rule'?'בחפירה פוגשים את הסרט לפני הצינור':'מודדים מפני הקרקע עד הסרט',gold);
}

// Extracts from tables 2 and 3 (printed p. 381). The highlighted cell
// is only filled when the narrated lookup reaches its value.
function correction(t,id){
 const thermal=has(id,'rho rhoValue'),spoken=has(id,'tempValue rhoValue');
 const grid=thermal?[
  ['3.0','2.5','2.0','K·m/W'],['0.96',spoken?'1.00':'?','1.05','מקדם']
 ]:[
  ['90 °C','70 °C','קרקע'],['1.00','1.00','30 °C'],[spoken?'0.96':'?','0.94','35 °C'],['0.91','0.87','40 °C']
 ];
 const x=thermal?46:89,y=thermal?100:72,w=thermal?157:181,h=thermal?105:68;
 const col=thermal?1:0,row=thermal?1:2;
 let s=header(thermal?'טבלה 3 · התנגדות תרמית סגולית':'טבלה 2 · קרקע ובידוד');
 for(const [i,items] of grid.entries())for(const [j,value] of items.entries()){
  const selected=i===row&&j===col,c=selected?mint:i===row?gold:j===col?sky:metal;
  s+=box(x+j*w,y+i*h,w-4,h-4,selected?'#10514f':blue,selected?mint:'none',6)
   +text(x+j*w+w/2-2,y+i*h+h/2+8,value,c,30);
 }
 const cy=y+(row+1)*h-10,cx=x+(col+1)*w-10;
 return s+line(x+w*grid[0].length-8,cy,x+w*grid[0].length-8-(w*(grid[0].length-col)-17)*lerp(t),cy,gold,4)
  +line(cx,y+6,cx,y+6+(h*(row+1)-16)*lerp(t,.45),sky,4)
  +foot(thermal?'משווים לערך הייחוס בלבד':'שורת טמפרטורת הקרקע ועמודת הבידוד');
}

export function trench(t,id){
 if(has(id,'rule measure width along'))return tape(t,id);
 if(has(id,'temp tempValue rho rhoValue'))return correction(t,id);
 const heat=has(id,'soil heat'),method=id==='method';
 const legend={
  sources:'כבל רב־גידי בצינור בקרקע',soil:'תנאי הקרקע סביב הצינור',heat:'החום מתפזר מהכבל אל הקרקע',
  law:'בודקים את התנאים להגנה מעומס יתר',corr:'מתאימים את זרם הטבלה לתנאי השטח',
  method:'בידוד של 90 מעלות · טבלה 90.6',product:'מכפילים את שני מקדמי התיקון',
  plug:'הכבל צריך לשאת את זרם הראשי',result:'החתך שנבחר הוא לכל גיד בנפרד'
 };
 let s=header(method?'שיטה ל׳ · כבל בצינור באדמה':'פני הקרקע')
  +box(14,64,692,294,earth)+line(14,64,706,64,mint,6)+cable(242,92)
  +text(360,114,id==='result'?'Cu  ·  XLPE  ·  5 × 16 mm²':'Cu  ·  XLPE  ·  5',gold,31);
 if(heat){
  for(const dir of [-1,1])for(const sign of [-1,1])
   s+=arrow(360+dir*104,242+sign*26,360+dir*183,242+sign*81,pink,t,sign>0?.32:0,6);
  s+=text(117,252,'35 °C',pink,30)+text(584,252,'2.5 K·m/W',pale,29);
 }else if(has(id,'corr product plug')){
  const product=id!=='corr';
  s+=text(132,222,product?'0.96 × 1.00':'Iz × c',gold,30)
   +arrow(54,258,230,258,gold,t)+arrow(490,258,663,258,mint,t,.6)
   +text(578,222,id==='plug'?'I′z ≥ 63 A':product?'c = 0.96':'I′z',mint,30);
 }else s+=text(105,253,'צינור',pale,29)+arrow(165,242,250,242,pale,t)
  +text(579,253,'חמישה גידים',sky,28)+arrow(528,276,392,282,sky,t,.34,5);
 return s+foot(legend[id],mint);
}

export function protection(t,id){
 const first=id==='i2',last=id==='cableTest';
 let s=header('בדיקת ההגנה מעומס יתר');
 for(const [i,[name,value,component,c]] of [
  ['זרם הבדיקה',first?'I₂':last?'91.35 A':'1.45 × 63 A','מא״ז',gold],
  ['גבול הכבל',last?'1.45 × 70.08 A':'1.45 × I′z','כבל',mint]
 ].entries()){
  const x=175+i*370;
  s+=text(x,102,component,c,30)+arrow(x,118,x,168,c,t,.34*i)
   +tag(x,212,284,value,c)+text(x,304,name,c,30);
 }
 return s+text(360,228,'≤',pale,51)+foot('משווים זרם לזרם · שניהם באמפר');
}

// C uses the same oven and 16 A outgoing breaker as the 90624 example.
// Reuse the common trace, including the winding. Never recolour the N
// conductor as part of the fault-current return inside the house.
const steps={loop:'outline',phase:'origin',wire:'phase',pe:'protect',pen:'pillar',back:'return',lawtn:'closed'};
export function loop(t,id){
 if(has(id,'ground z min minEarth'))return equivalent(t,id);
 if(id==='tn')return wiring(t,'wiringSum');
 if(id==='split')return wiring(t,'ban');
 if(has(id,'separate combined'))return wiring(t,id);
 return oven(t,steps[id]||id);
}

// In D the loop is referred to the board, with its outgoing C20 setting.
// Use N only for the printed L–N minimum-current expression. Return to
// PE and PEN when applying the voltage factor to the earth-fault case.
function equivalent(t,id){
 const neutral=id==='min',rated=has(id,'ineq isolate substitute');
 const c=neutral?sky:mint;
 const centre=neutral?'0.9 × Uₚₕ':id==='minEarth'?'0.9 × 230 V':rated?'230 V':'Uₚₕ';
 let s=text(91,42,'מקור',pale,29)+text(620,42,'לוח הבית',pale,29)
  +dot(96,213,metal,57)+dot(96,213,ink,51)
  +path('M60 213q18 -48 36 0t36 0',sky,6)
  +flow('M96 158V94H618V174',t,gold)+arrow(465,94,560,94,gold,t,0,6)
  +path('M618 174L591 211H640L618 251',pink,8)
  +flow('M618 251V328H96V268',t,c)+arrow(543,328,441,328,c,t,.5,6)
  +tag(333,94,156,'Zʟ',gold)+tag(333,328,156,neutral?'Zɴ':'Zᴇ',c)
  +text(337,166,'מופע ושנאי',gold,27)
  +text(339,227,centre,sky,32)+text(225,288,'PEN',sky,28)+text(487,288,neutral?'N':'PE',c,28);
 if(rated)s+=text(560,216,'≥ 200 A',pink,27,'end');
 return s+foot(neutral?'קצר למוליך האפס · נוסחת המקור':
  id==='z'?'Zₛ = |Zʟ + Zᴇ|':'תקלה לגוף · חזרה דרך האיפוס',c);
}

export function trip(t,id){
 if(has(id,'ground z ineq isolate substitute min minEarth'))return equivalent(t,id);
 const result=id==='trip',sub=id==='tripInput'||result,pick=id!=='curve';
 const label=k=>result?(20*k)+' A':k+' × '+(sub?'20 A':'Iₙ');
 const x=n=>52+50*n;
 let s=header('אופיין C · תחום הפעולה המגנטית')
  +line(x(0),202,x(12),202,metal,4)
  +box(x(5),188,250*lerp(t),28,gold,'none',2)
  +text(x(0),264,'0',metal,26)+text(x(1),151,'Iₙ',metal,28);
 for(let i=0;i<=12;i++){
  const end=i===5||i===10;
  s+=line(x(i),end?174:193,x(i),end?230:211,end?pale:metal,end?5:3);
  if(end)s+=text(x(i),271,label(i),i===10&&pick?mint:pale,30);
 }
 if(pick)s+=arrow(x(10),92,x(10),164,mint,t,0,7)+text(x(10),81,'גבול עליון',mint,27);
 return s+text(360,336,'Iₙ = 20 A',sky,30)
  +foot(result?'זרם הסף לפעולה מיידית':pick?'מחשבים לפי הגבול העליון':'כפולות הזרם הנקוב של המא״ז',pick?mint:gold);
}

// The inverse curve is drawn on identical axes at both voltages. Only
// reveal the intersection when its numerical result is reached.
export function limit(t,id){
 const reduced=has(id,'reduced lowInput low'),twice=has(id,'double half');
 const voltage=reduced?207:230,threshold=twice?400:200;
 const visible=has(id,'bound reverse low half'),z=voltage/threshold;
 const x=z=>95+309*z,y=i=>340-.5*i;
 const curve=(u,k,c,w=6,style='')=>{
  const points=Array.from({length:1+Math.ceil(105*k)},(_,i)=>{
   const v=.434+i*.013;
   return x(v)+' '+y(u/v);
  });
  return path('M'+points.join(' '),c,w,style);
 };
 let s=header('זרם התקלה כתלות בעכבת הלולאה')
  +line(95,81,95,340,metal,4)+line(95,340,678,340,metal,4)
  +text(58,78,'I (A)',pale,26)+text(636,384,'Z (Ω)',pale,26)
  +text(512,91,'U = '+voltage+' V',sky,30);
 if(reduced)s+=curve(230,1,dim,4,dash);
 if(twice)s+=line(95,y(200),666,y(200),dim,3,dash)+text(51,y(200)+9,'200',metal,26);
 s+=curve(voltage,lerp(t,0,1.45),sky)+line(95,y(threshold),666,y(threshold),gold,4,dash)
  +text(51,y(threshold)+9,String(threshold),gold,29);
 if(visible){
  const k=lerp(t,.6,.8);
  s+=line(x(z),y(threshold),x(z),y(threshold)+k*(340-y(threshold)),mint,5)
   +dot(x(z),y(threshold),mint,10)+text(x(z),385,String(z),mint,30);
 }
 return s+text(360,419,visible?'גבול העכבה באוהם':twice?'מה משתנה כשהסף מוכפל?':
  reduced?'המתח ירד · זרם הסף נשמר':'בדיקת רגישות לירידת מתח',pale,26);
}
