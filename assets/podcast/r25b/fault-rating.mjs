// Spring 2025 B, paper 97162, Q9. Diagram times are relative to each cue.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const bg='#091827',panel='#152f46';
const sub=s=>'<tspan baseline-shift="-22%" font-size="70%">'+s+'</tspan>';
const label=(s,c=pale)=>box(10,368,700,54,panel)+text(360,404,s,c,29);
const circle=(x,y,r,c,fill=bg)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="5" fill="'+fill+'"/>';
const source=(x,y)=>circle(x,y,26,sky)+path('M'+(x-16)+' '+y+'q8-21 16 0t16 0',sky,4);
const trace=(d,t,c,at=0)=>path(d,c,7,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,at,1.05))+'"');
const blade=(x,y,k)=>line(x,y,x+68*Math.cos(.8*k),y-68*Math.sin(.8*k),gold,7)
 +dot(x,y,gold,7)+dot(x+68,y,gold,7);

function route(t){
 let s=text(360,41,'תרשים חד־קווי של הזנת המפעל',pale,31)
  +text(104,105,'22 kV',sky)+text(250,105,'Dyn11',pale,28)+text(451,105,'400 V',gold)
  +path('M60 208H172M326 208H506M506 77V339',dim,6)
  +trace('M60 208H172',t,sky)+trace('M326 208H506',t,mint,1)
  +source(58,208)+circle(219,208,47,sky,'none')+circle(279,208,47,gold,'none')
  +path('M192 229L218 182L242 229Z',sky,4)
  +path('M260 194L281 213L303 194M281 213V235',gold,4)
  +blade(365,208,0)+text(60,299,'רשת',pale,26)
  +text(248,299,'שנאי',pale,26)+text(396,299,'מפסק',pale,26);
 for(let i=0;i<4;i++){
  const y=85+i*82;
  s+=line(506,y,578,y,dim,5)+dot(506,y,mint,7)
   +trace('M506 208V'+y+'H578',t,mint,1.5+i*.6)
   +box(578,y-29,130,58,panel,mint)+text(643,y+10,'לוח '+(i+1),mint,26);
 }
 return s+label('הלוח הראשי מזין ארבעה לוחות משנה',mint);
}

// Balanced three-phase equivalent referred to the LV bus. Only the phases
// meet at the fault. The two end nodes have no neutral or earth conductor
// between them. The slowed-down instantaneous currents always sum to zero.
function circuit(t,id){
 const k=id==='trip'?lerp(t,1.5,.5):0;
 const highlight=id==='path',wire=k?dim:pale;
 const title=id==='max'?'זרם קצר מרבי בצד הלוח':highlight?'עכבת הרשת ועכבת השנאי בטור':'קצר תלת־מופעי אחרי המפסק';
 let s=text(360,38,title,pale,30)
  +text(101,85,'מקור',sky,26)+text(228,85,'רשת',sky,26)+text(359,85,'שנאי',mint,26)
  +text(491,85,'מפסק',gold,26)+text(659,85,'קצר',pink,26)
  +line(26,140,26,322,sky,5)+line(660,140,660,322,pink,9);
 for(let i=0;i<3;i++){
  const y=140+91*i,d='M26 '+y+'H456M524 '+y+'H660';
  const amp=Math.cos(t*Math.PI/3-i*2*Math.PI/3);
  s+=path(d,wire,5)+dot(26,y,sky,6)+dot(660,y,pink,8)
   +source(99,y)+blade(456,y,k)
   +box(175,y-28,106,56,panel,sky,4)+text(228,y+10,'Z′'+sub('g'),sky,30)
   +box(306,y-28,106,56,panel,mint,4)+text(359,y+10,'Z'+sub('T'),mint,31);
  if(!k&&Math.abs(amp)>.001){
   const dx=52*amp,scale=Math.min(1,Math.abs(dx)/12);
   s+='<g transform="translate(592 '+y+') scale('+scale+')">'+arrow(-dx/scale,0,dx/scale,0,pink,60,0,8)+'</g>';
  }
 }
 if(highlight)s+=trace('M161 103H425V176H161Z',t,gold);
 const note=k?'המפסק פתוח ואין זרם קצר מהמקור':highlight?'שתי העכבות מיוחסות לצד הלוח':
  id==='max'?'מחפשים את הערך היעיל של הזרם בכל מופע':'הזרמים נסגרים דרך המופעים האחרים';
 return s+label(note,k?mint:highlight?gold:sky);
}

function factor(t,id){
 const k=id==='margin'?1:lerp(t,.45,2.2);
 let s=text(360,45,'המתח הקווי בחישוב הקצר המרבי',pale,31);
 for(let i=0;i<2;i++){
  const y=116+127*i;
  s+=text(29,y,i?'1.1 × 400 V':'400 V',i?gold:sky,31,'start')
   +text(678,y,i?'מתח לחישוב':'מתח נקוב',pale,28,'start')
   +box(30,y+21,600,36,sky,'none',4);
  if(i)s+=box(630,y+21,60*k,36,gold,'none',4);
 }
 return s+path('M630 137V208M630 255V312',pale,3,'stroke-dasharray="6 8"')
  +arrow(630,320,690,320,gold,t,.8,4)
  +label(id==='margin'?'המקדם כבר כלול במונה':'400 V × 1.1 = 440 V',gold);
}

function network(t,id){
 if(id==='route')return route(t);
 if(id==='factor'||id==='margin')return factor(t,id);
 if(id==='reflect'||id==='turns')return reference(t,id);
 return circuit(t,id);
}

// Keep the entire denominator together. The last key and answer belong to a
// separate cue so neither is visible while the student is still entering data.
function keys(t,heading,steps,buttons,done){
 const i=done?steps.length-1:steps.slice(0,-1).findLastIndex(([a])=>a<=Math.max(t,0));
 const [,value,note]=steps[i];
 let s=text(360,52,heading,pale,31)
  +box(17,87,686,111,'#102c42',mint)+text(360,154,value,mint,32);
 const w=684/buttons.length;
 buttons.forEach((b,j)=>{
  const c=i===j?gold:j<i?mint:dim;
  s+=box(24+j*w,238,w-12,77,panel,c)+text(18+(j+.5)*w,287,b,c,27);
 });
 return s+label(note,gold);
}

function nameplate(t,id){
 if(id==='rt'||id==='rtResult')return keys(t,'התנגדות השנאי באוהם',[
  [0,'14000','הפסדי נחושת בוואט'],
  [2,'14000 × 400²','מעלים את המתח בריבוע'],
  [4.8,'14000 × 400² ÷ 1600000²','מעלים את כל ההספק הנקוב בריבוע'],
  [0,'0.000875 Ω','התוצאה באוהם']
 ],['14000','× 400²','÷ 1600000²','='],id==='rtResult');
 if(id==='zt'||id==='ztResult')return keys(t,'גודל עכבת השנאי',[
  [0,'6','במונה מציבים את ערך האחוזים'],
  [1.25,'6 × 400²','ריבוע המתח הקווי'],
  [2.65,'6 × 400² ÷ (100 × 1600000)','סוגריים סביב המכנה כולו'],
  [0,'0.006 Ω = 6 mΩ','תוצאה באוהם והמרה למילי־אוהם']
 ],['6','× 400²','÷ ( … )','='],id==='ztResult');
 if(id==='milli'||id==='res'){
  const resistance=id==='milli';
  return text(360,58,resistance?'מאוהם למילי־אוהם':'התאמת יחידות לפני ההצבה',pale,31)
   +(resistance?[[205,'0.000875 Ω','0.875 mΩ']]:[[151,'14 kW','14000 W'],[281,'1600 kVA','1600000 VA']]).map(([y,q,s],j)=>
    box(12,y-45,254,90,panel,sky)+text(139,y+11,q,sky,32)
    +text(352,y-18,'× 1000',gold,27)+arrow(279,y,423,y,gold,t,j*1.3)
    +box(437,y-45,270,90,panel,mint)
    +(t>=.8+j*1.3?text(572,y+11,s,mint,32):'')).join('')
   +label(resistance?'1 Ω = 1000 mΩ':'מתח הקו במשני נתון בוולט',pale);
 }
 if(id==='components')return text(360,48,'המעגל הטורי השקול של השנאי',pale,31)
  +text(212,130,'התנגדות',gold,30)+text(491,130,'היגב השראתי',sky,30)
  +path('M44 198H146M278 198H421M561 198H675',pale,5)
  +dot(44,198,pale)+dot(675,198,pale)
  +box(146,171,132,54,panel,gold,3)+text(212,208,'R',gold)
  +path('M421 198a17.5 23 0 0 1 35 0a17.5 23 0 0 1 35 0a17.5 23 0 0 1 35 0a17.5 23 0 0 1 35 0',sky,6)
  +text(492,252,'jX',sky,29)+trace('M44 284V304H675V284',t,mint)
  +label('שני הרכיבים יחד קובעים את העכבה',mint);
 if(id==='z')return text(360,53,'מתח קצר בניסוי השנאי',pale,31)
  +text(37,129,'100%',sky,29,'start')+text(679,129,'מתח נקוב',pale,27,'start')
  +box(38,151,644,31,sky,'none',4)
  +text(37,254,'6%',gold,29,'start')+text(679,254,'מתח קצר',pale,27,'start')
  +box(38,276,644,31,panel,'none',4)+box(38,276,644*.06*lerp(t),31,gold,'none',4)
  +label('מחלקים במאה פעם אחת בלבד',gold);
 let s=text(360,44,'22 / 0.4 kV    •    Dyn11',pale,32);
 [['הספק נקוב','1600 kVA'],['הפסדי ריקם','1450 W'],['הפסדי נחושת נקובים','14 kW'],['מתח קצר','6%']].forEach(([name,value],j)=>{
  const y=104+86*j,c=[sky,dim,gold,mint][j];
  s+=box(18,y-35,684,71,panel)+box(18,y-35,8,71*lerp(t,j*.8),c)
   +text(52,y+11,value,j===1?pale:c,32,'start')+text(670,y+11,name,pale,30,'start');
 });
 return s;
}

// Work in milliohms throughout. Draw at a single scale and round labels only.
const R=14000*400**2/1600000**2*1000,Z=6*400**2/(100*1600000)*1000;
const X=Math.sqrt(Z**2-R**2);
function impedance(t,id){
 if(id==='root'||id==='rootResult')return keys(t,'חישוב ההיגב במילי־אוהם',[
  [0,'√ (','פתיחת שורש'],
  [1.5,'√ ( 6²','ריבוע גודל העכבה'],
  [3.1,'√ ( 6² − 0.875² )','מחסרים את ריבוע ההתנגדות'],
  [0,'X ≈ '+X.toFixed(6)+' mΩ','שומרים את התוצאה המלאה במחשבון']
 ],['√ (','6²','− 0.875²','='],id==='rootResult');
 const x=284,y=303,u=x+41*R,v=y-41*X,done=id==='ztotal';
 const lead=(a,b,c,d,e)=>line(a,b,c,d,e,2)+dot(c,d,e,4);
 let s=text(360,34,'משולש העכבה של השנאי',pale,30)
  +path('M'+(u-14)+' 303v-14h14',pale,3)
  +path('M'+x+' '+y+'H'+u+'V'+v+'Z',dim,3)
  +arrow(x,y,u,y,gold,t,0,6)+arrow(u,y,u,v,sky,t,.8,6)
  +arrow(x,y,u,v,mint,t,1.55,6)
  +lead(212,172,(x+u)/2,(y+v)/2,mint)
  +text(114,181,'Z = 6 mΩ',mint,32)
  +lead(404,193,u,193,sky)
  +text(548,171,'היגב',sky,27)+text(548,218,done?'X ≈ 5.93586 mΩ':'X = ?',sky,31)
  +text(302,349,'R = 0.875 mΩ',gold,30);
 return s+label(done?'(0.875 + j5.93586) mΩ':id==='x'?'X² = Z² − R²':'R² + X² = Z²',pale);
}

function reference(t,id){
 const low=id==='low',ambiguity=id==='ambiguity',first=id==='reflect';
 let s=text(360,44,ambiguity?'לאיזה צד שייכת עכבת הרשת?':'ייחוס עכבת הרשת לצד הלוח',pale,31)
  +text(169,113,'22 kV',sky,31)+text(551,113,'400 V',mint,31)
  +path('M37 188H277M443 188H683',pale,5)
  +circle(327,188,50,sky,'none')+circle(393,188,50,mint,'none');
 for(const j of [0,1]){
  const x=j?551:169,c=j?mint:sky;
  s+=dot(x,188,c,8);
  if(ambiguity||low===Boolean(j)){
   s+=box(x-91,150,182,76,panel,c)+text(x,198,'Z'+sub('g')+(ambiguity?' ?':''),c,32);
  }
 }
 if(ambiguity){
  s+=trace('M59 260H279',t,sky)+trace('M441 260H661',t,mint,1)
   +text(169,319,'נתון בצד הגבוה',sky,26)+text(551,319,'כבר בצד הנמוך',mint,26);
 }else if(low){
  s+=trace('M440 258H662',t,mint)+text(551,311,'× 1',mint,34);
 }else{
  s+=arrow(168,264,550,264,gold,t,.3)
   +text(360,331,first?'(400 / 22000)²':'(400 / 22000)² = 1 / 3025',gold,31);
 }
 return s+label(ambiguity?'(0.05 + j0.6) mΩ':low?'העכבה כבר מיוחסת למתח בנקודת הקצר':
  'מכפילים את שני הרכיבים בריבוע היחס',pale);
}

function totals(high){
 const ratio=high?(400/22000)**2:1,r=R+.05*ratio,x=X+.6*ratio;
 const z=Math.hypot(r,x),i=1.1*400/(Math.sqrt(3)*z);
 return {r,x,z,i};
}

function addition(t,id){
 const high=['high','add','abs','absResult'].includes(id);
 const {r,x,z}=totals(high),sumR=r.toFixed(high?5:3),sumX=x.toFixed(5);
 if(id==='high'){
  let s=text(360,43,'שיקוף עכבת הרשת במילי־אוהם',pale,31)
   +text(196,110,'22 kV',sky)+text(575,110,'400 V',mint);
  for(const [i,name,g] of [[0,'R','0.05'],[1,'X','0.6']]){
   const y=174+125*i,c=i?sky:gold;
   s+=text(52,y+10,name,c)+box(104,y-39,184,78,panel,c)+text(196,y+10,g,c,31)
    +arrow(302,y,428,y,c,t,i*.8)+box(441,y-39,267,78,panel,c)
    +text(574,y+10,g+' ÷ 3025',c,31);
  }
  return s+label('גם ההתנגדות וגם ההיגב קטנים באותו יחס');
 }
 if(!['add','direct'].includes(id)){
  const done=id.endsWith('Result');
  const result=done?'≈ '+z.toFixed(5)+' mΩ':'?';
  return text(360,44,'גודל העכבה במילי־אוהם',pale,31)
   +box(17,86,314,82,panel,gold)+box(391,86,312,82,panel,sky)
   +text(174,139,(high?'R ≈ ':'R = ')+sumR,gold,31)+text(547,139,'X ≈ '+sumX,sky,31)
   +arrow(174,178,174,226,gold,t)+arrow(547,178,547,226,sky,t,.4)
   +text(360,275,'√( '+sumR+'² + '+sumX+'² )',pale,32)
   +text(360,336,result,mint,35)
   +label(high?'עכבת הרשת שוקפה מהצד הגבוה':'עכבת הרשת ניתנה בצד הנמוך');
 }
 let s=text(360,41,'חיבור רכיבים במילי־אוהם',pale,31)
  +text(164,101,'שנאי',pale,26)+text(366,101,'רשת',pale,26)+text(590,101,'סכום',pale,26);
 for(const [i,name,a,b,v,c] of [[0,'R','0.875','0.05',sumR,gold],[1,'X',X.toFixed(6),'0.6',sumX,sky]]){
  const y=161+122*i;
  s+=box(10,y-50,700,103,panel)+text(43,y+10,name,c)
   +text(163,y+10,a,c,29)+text(265,y+10,'+',pale,28)+text(367,y+(high?-8:10),b,c,28)
   +text(472,y+10,high||i?'≈':'=',pale,28)+text(595,y+10,v,c,31)
   +line(92,y+48,92+580*lerp(t,i*1.15),y+48,c,4);
  if(high)s+=line(315,y+2,419,y+2,c,2)+text(367,y+33,'3025',c,27);
 }
 return s+label(high?'עכבת הרשת אחרי השיקוף':'עכבת הרשת כבר בצד הלוח',mint);
}

function faultCurrent(t,id){
 const high=id.startsWith('high'),done=id.endsWith('Result');
 const {z,i}=totals(high);
 let s=text(360,44,'זרם קצר מרבי בצד הלוח',pale,31)
  +text(360,108,high?'נתון בצד הגבוה, אחרי שיקוף ללוח':'נתון שכבר מיוחס לצד הלוח',sky,27)
  +text(360,179,'1.1 × 400',mint,36)
  +line(164,199,556,199,pale,4)
  +text(360,247,'√3 × '+z.toFixed(5),gold,36)
  +text(360,327,done?'≈ '+i.toFixed(2)+' kA':'?',mint,39)
  +label('וולט חלקי מילי־אוהם נותן קילו־אמפר');
 return s+trace('M86 125H50V273H86',t,sky)+trace('M634 125H670V273H634',t,sky);
}

function rating(t,id){
 const both=id==='choice',rating=both?50:40;
 const x=v=>32+v*11.7;
 let s=text(360,42,'כושר הפסקה לדוגמה במתח הלוח',pale,29)
  +text(124,100,'400 V',pale,30)
  +text(x(rating),100,rating+' kA',gold,31);
 for(const [j,high] of [true,false].entries()){
  const y=164+121*j,{i}=totals(high),c=rating>i?mint:pink;
  s+=text(33,y-6,i.toFixed(2)+' kA',c,30,'start')
   +text(326,y-6,high?'אחרי שיקוף':'ללא שיקוף נוסף',pale,26)
   +box(32,y+12,641,28,panel)+box(32,y+12,x(i*lerp(t,j*.5))-32,28,c);
 }
 return s+line(x(rating),114,x(rating),346,gold,5,'stroke-dasharray="10 7"')
  +label(both?'הדירוג גבוה משני זרמי הקצר':'הדירוג נמוך מזרם הקצר בפירוש הראשון',both?mint:pink);
}

export const faultArt={network,impedance,addition,faultCurrent,rating,nameplate,reference};
