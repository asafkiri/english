// Summer B 2025, Q7(e). Balanced, energised open-ended cable.
// Currents and insulation resistances are per phase throughout this part.
import {mint,sky,gold,pale,dim,text,box,dot,line,path,lerp,arrow,flow,ground} from '../s26/board.mjs';
import {keys} from './tap-loads.mjs';

const ink='#081d30',tile='#14334c',grey='#bfd2e4';
const title=(s,n=31)=>text(360,39,s,pale,n);
const note=(s,c=mint,n=29)=>box(10,356,700,66,tile)+text(360,399,s,c,n);
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="71%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const frac=(x,y,w,a,b,c,n=34)=>text(x,y-15,a,c,n)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+42,b,c,n);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const u=sub('U','ph'),ic=sub('I','C,2'),ir=sub('I','R'),one=sub('I','R,1');
const U=22000/Math.sqrt(3),Ic=U*2*Math.PI*50*.18e-6*14,phi=Math.acos(.02);
const tan=Math.tan(phi),IR=Ic/tan,I1=IR/14,R=U/I1;
const amp=(i,n=4)=>i.toFixed(n)+' A';
const phase=['ask','pf','open','underground','question','pair','charge','single','leak','insulation'];
const components=['triangle','tangent'];
const calculate=['calculator','tanKey','acosKey','pfKey','divide','leakKeys','total','current'];
const water=['pipe','holes','longer','water'];
const shunts=['parallelPaths','parallel','segment','totalCable','split','parallelLeak','oneKm'];
const resistance=['voltage','resistance','ohmKeys','ohm','mega','check'];
export const leakStages=[...phase,...components,...calculate,...water,...shunts,...resistance];

function cable(t,id){
 const k=phase.indexOf(id);
 if(k<2){
  const p=lerp(t,0,1.4),x=66+42*6;
  return title(k?'מקדם ההספק בריקם · מעגל 2':'מעגל 2 · התנגדות הבידוד של קילומטר אחד')
   +text(360,100,'14 km',gold,35)+path('M66 133V120H654V133',gold,4)
   +repeat(14,i=>box(67+42*i,154,40,82,tile,dim,5))
   +box(x+1,154,40,82,mint,sky,5)+flow('M67 195H653',t,gold)
   +line(x,247,282,272,mint,3)+line(x+42,247,414,272,mint,3)
   +box(282,272,132,60,ink,mint)+text(348,313,'1 km',mint,34)
   +(k?text(567,314,'cos φ = 0.02',sky,30):line(282,334,282+132*p,334,mint,4))
   +note(k?'מקדם ההספק נתון לכל המעגל והוא קיבולי':sub('R','1',' = ?'),k?sky:mint,k?29:35);
 }
 const c=k===6||k===7||k===5?sky:dim,r=k>=8||k===5?mint:dim;
 const label=['קצה הכבל פתוח · המתח עדיין מחובר','כבל תת־קרקעי באורך 14 ק״מ','איך זורם זרם כשהצרכן מנותק?',
  'שני ענפים בין המופע לאדמה','הקיבול בין המופע לאדמה','בריקם מחשבים זרם טעינה למופע אחד','הענף ההתנגדותי של הבידוד','זרם הזליגה דרך הבידוד'][k-2];
 const bottom=['הזרם לצרכן שווה לאפס','מעגל 2 כולל כבל בלבד','גם לכבל עצמו יש קיבול והתנגדות בידוד',
  'זרם טעינה קיבולי וזרם זליגה פעיל',sub('I','C,2',' ≈ '+amp(Ic)),'הכפלה בשלוש שייכת לחישוב התקלה',
  'רכיב הזרם הפעיל נמצא במופע עם המתח','זרם הזליגה מאפשר לחשב את התנגדות הבידוד'][k-2];
 let s=title(label)+text(312,93,'14 km',gold,30)
  +text(86,94,'מקור',gold,27)+flow('M48 126H552',t,gold)
  +dot(552,126,pale,7)+line(552,126,607,79,pale,5)+dot(626,126,pale,7)
  +line(626,126,670,126,dim,4)+text(624,181,'צרכן',grey,26)
  +text(624,224,'0 A',pale,30)+text(94,227,u,gold,34)
  +arrow(42,269,42,151,gold,t,0,4)
  +line(202,303,506,303,grey,4)+ground(354,303).replaceAll(sky,grey);
 s+=path('M236 126V206M208 206H264M208 224H264M236 224V303',c,5)
  +dot(236,126,c,7)+text(184,225,'C',c,32)+text(292,262,ic,c,30)
  +path('M460 126V184M460 245V303',r,5)+box(442,184,36,61,ink,r,1)
  +dot(460,126,r,7)+text(413,225,'R',r,32)+text(513,264,ir,r,30);
 if(c===sky)s+=flow('M236 126V194',t,sky)+flow('M236 237V303',t,sky)+arrow(289,145,289,215,c,t,.12,5);
 if(r===mint)s+=flow('M460 126V180',t,mint)+flow('M460 250V303',t,mint)+arrow(513,145,513,215,r,t,.12,5);
 return s+note(bottom,k===6?sky:mint,k===6?34:28);
}

function triangle(t,id){
 // The active leg is enlarged to make the denominator of tan φ visible.
 const ratio=id==='tangent';
 return title(ratio?'הטנגנס הוא היחס בין הניצבים':'משולש הזרמים של מופע אחד')
  +text(183,95,'הרכיב הפעיל מוגדל באיור',grey,24)
  +arrow(43,286,257,286,mint,ratio?60:t,0,6)
  +arrow(257,286,257,122,sky,ratio?60:t,.55,6)
  +arrow(43,286,257,122,pale,t,0,6)
  +path('M234 286V263H257',grey,3)+path('M108 286A65 65 0 0 0 94.6 246.5',gold,4)
  +text(134,267,'|φ|',gold,27)+text(119,199,'I',pale,33)
  +text(156,329,ir,mint,31)+text(304,210,ic,sky,30)
  +(ratio?text(448,178,'tan |φ| =',gold,34)+frac(601,168,123,ic,ir,pale,35)
    +text(462,289,sub('I','R',' ='),mint,34)+frac(596,277,148,ic,'tan |φ|',mint,33)
   :text(525,115,sub('I','a',' = I · cos φ°'),mint,32)+text(529,175,sub('I','r',' = I · sin φ°'),sky,32)
    +text(518,245,'פעיל · זליגת הבידוד',mint,28)+text(518,305,'היגבי · טעינת הכבל',sky,28))
  +note(ratio?'מבודדים את זרם הזליגה על ידי חילוק בטנגנס':'הזרם הקיבולי מקדים את המתח ברבע מחזור',mint,28);
}

function calculator(t,id){
 const k=calculate.indexOf(id),angle=phi*180/Math.PI;
 const label=['מחשבים את הזווית לפי מקדם ההספק','מתחילים בפונקציית הטנגנס','בתוך הסוגריים מוצאים את הזווית','מציבים את מקדם ההספק הנתון',
  'מחלקים את הזרם הקיבולי בטנגנס','משתמשים בתוצאה השמורה במחשבון','הזרם הפעיל של כל המופע','זרם הזליגה של הכבל כולו'][k];
 const screen=['cos φ = 0.02','tan(  ','tan(cos⁻¹(  ','tan(cos⁻¹(0.02))','tan |φ| ≈ '+tan.toFixed(4),
  Ic.toFixed(4)+'… ÷ Ans',sub('I','R',' ≈ '+Ic.toFixed(4)+' ÷ '+tan.toFixed(4)),sub('I','R',' ≈ '+amp(IR,7))][k];
 const actions=[['DEG'],['tan'],['SHIFT','cos'],['0','.','0','2',')',')','='],['10.0557…','÷','Ans','=']];
 let s=title(label,30)+box(33,65,654,76,ink,k<4?gold:mint)
  +text(360,115,screen,k<4?gold:mint,36);
 if(k<4){
  if(k<3){
   const a=phi*lerp(t,0,1.48),x=58+121*Math.cos(a),y=312-121*Math.sin(a);
   s+=path('M58 181V312H192',dim,3)+path('M179 312A121 121 0 0 0 58 191',dim,3)
    +arrow(58,312,x,y,sky,60,0,5)+(a>1.05?text(116,274,'|φ|',gold,26):'')
    +path('M100 312A42 42 0 0 0 '+(58+42*Math.cos(a))+' '+(312-42*Math.sin(a)),gold,4);
  }
  s+=text(k<3?435:360,209,k<3?'|φ| = cos⁻¹(0.02)':'|φ| ≈ '+angle.toFixed(3)+'°',pale,34)
   +'<g transform="translate('+(k<3?75:0)+' 0)">'+keys(t,actions[k],264,k===3?.29:.56)+'</g>'
   +note(['משתמשים במצב מעלות','הטנגנס מקבל זווית','קוסינוס הפוך מחזיר את הזווית','הזרם מקדים את המתח בכמעט רבע מחזור'][k],gold);
 }else if(k<6){
  s+=text(193,203,sub('I','R',' ='),mint,33)
   +frac(407,192,142,ic,'tan |φ|',pale,30)
   +(k===4?arrow(575,151,481,217,gold,t,0,4)+text(360,312,'Ans ≈ '+tan.toFixed(4),gold,32):keys(t,actions[4],267,.44))
   +note(k===4?'הטנגנס נמצא במכנה':'שומרים את כל הספרות עד לסיום החישוב');
 }else{
  s+=text(360,193,'14 km',gold,32)+flow('M67 235H653',t,gold)
   +repeat(14,i=>{const x=87+42*i;return dot(x,235,mint,6)+arrow(x,239,x,302,mint,t,i*.07,4);})
   +line(65,312,655,312,grey,4)+ground(360,312).replaceAll(sky,grey)
   +note(k===6?'כל קטע בכבל תורם לזרם הזליגה':'הזרם הכולל במופע אחד לאורך כל 14 הק״מ',mint,28);
 }
 return s;
}

function pipe(t,id){
 const k=water.indexOf(id),w=k<2?302:k===2?302+322*lerp(t,0,2):624;
 const n=Math.floor(w/48);
 let s=title(['מדוע האורך משנה את זרם הזליגה?','בכל מקטע יש חור נוסף','ככל שהצינור ארוך יותר יש יותר פתחים','יותר מים יוצאים לאורך הצינור'][k])
  +text(360,100,'משל הצינור המחורר',grey,28)
  +box(38,134,w+12,80,'#234f76',grey,9)+box(46,144,w-4,60,'#355f87',sky,5)
  +flow('M18 174H'+(w+22),t,sky)
  +line(46+w,132,46+w,216,grey,9);
 for(let i=0;i<n;i++){
  const x=77+48*i,p=(t*1.05+i*.37)%1;
  const q=k===0?lerp(t,i*.15,.5):1;
  s+=dot(x,210,ink,9)+dot(x,210,sky,5)
   +line(x,211,x,211+q*24,sky,5)
   +'<path transform="translate('+x+' '+(237+83*p*p)+') scale('+q+')" fill="'+sky+'" d="M0 -16Q-16 4 0 9Q16 4 0 -16Z"/>';
 }
 return s+note(['נדמיין צינור שמוזן מצד אחד וסגור בקצהו','מים זולגים גם כשהקצה סגור','הלחץ דומה לאורך הצינור בדוגמה','המים היוצאים מדמים את זרם הזליגה'][k],sky,28);
}

function parallel(t,id){
 const k=shunts.indexOf(id),single=k===2||k>=5;
 const label=['בכבל יש נתיבי זליגה רבים','כל נתיבי הזליגה מחוברים במקביל','כל קילומטר מוסיף ענף במקביל','זרם הזליגה הכולל של המופע',
  'מחלקים את הכבל ל־14 קטעים שווים','הזרם בענף אחד מתוך ארבעה עשר','זרם זליגה בקילומטר אחד'][k];
 let s=title(label,30)
  +text(116,94,'מופע',gold,28)
  +text(469,94,k<3?'14 × 1 km':sub('I','R',' ≈ '+amp(IR,7)),k<3?pale:mint,32)
  +flow('M39 124H655',t,gold)+line(68,289,655,289,grey,5)+ground(552,289).replaceAll(sky,grey);
 for(let i=0;i<14;i++){
  const x=89+42*i,on=single?i===6:lerp(t,i*.08,.45)>.18||k===1||k===3||k===4;
  const c=on?mint:dim;
  if(single&&on)s+=box(x-20,135,40,145,tile,mint,6);
  if(k===4)s+=line(x-21,138,x-21,272,grey,1.5,'stroke-dasharray="5 8"');
  s+=line(x,124,x,178,c,4)+box(x-10,178,20,54,ink,c,1)+line(x,232,x,289,c,4)
   +dot(x,124,c,5)+dot(x,289,c,5);
  if(on)s+=dot(x,139+((t*1.48+i*.38)%1)*34,mint,6)+dot(x,242+((t*1.48+i*.38)%1)*34,mint,6);
 }
 if(single)s+=path('M320 300V309H362V300',mint,3)+text(341,344,'1 km',mint,26);
 else s+=text(109,333,'אדמה',grey,26);
 const bottom=['כל ענף מייצג את הבידוד לאורך קילומטר','על כל קטע בידוד פועל אותו מתח מופע','בכבל אחיד הזרם מתחלק שווה בשווה',
  'מחברים את הזרמים בכל נתיבי הזליגה','כל אחד מהענפים נושא חלק אחד מתוך 14',sub('I','R,1',' = ')+sub('I','R',' ÷ 14 ≈ '+IR.toFixed(7)+' ÷ 14'),
  sub('I','R,1',' ≈ '+amp(I1,8))][k];
 return s+note(bottom,mint,k<5?28:34);
}

function ohm(t,id){
 const k=resistance.indexOf(id);
 const label=['מתח המופע על בידוד הכבל','חוק אוהם בענף הזליגה','מחלקים מתח מופע בזרם של קילומטר','התנגדות הבידוד של קילומטר אחד','ממירים מאוהם למגה־אוהם','בדיקה · 14 ענפים זהים במקביל'][k];
 let s=title(label,30);
 if(k===5){
  const total=R/14/1e6;
  const rows=[[104,1,'1 km',R/1e6],[247,14,'14 km',total]];
  for(const [y,n,length,v] of rows){
   s+=text(98,y+14,length,pale,32)+box(179,y-12,494,29,tile)
    +box(179,y-12,494/n*lerp(t,0,1.15),29,mint)
    +text(414,y+72,sub('R',n,' ≈ '+v.toFixed(n===1?3:5)+' MΩ'),mint,32);
  }
  return s+note(sub('R','14',' = ')+sub('R','1',' ÷ 14'),gold,34);
 }
 if(k===2){
  return s+text(150,141,sub('R','1',' ≈'),mint,36)
   +frac(408,130,249,U.toFixed(2),I1.toFixed(8),pale,32)+text(589,141,'Ω',mint,35)
   +keys(t,['Uₚₕ','÷','Ans','='],248,.54)
   +note('התוצאה השמורה היא הזרם לקילומטר אחד',mint,28);
 }
 s+=text(128,91,'1 km',grey,30)
  +line(40,119,237,119,gold,6)+dot(169,119,gold,7)
  +flow('M169 119V176',t,mint)+box(148,176,42,80,ink,mint,2)
  +flow('M169 256V306',t,mint)+ground(169,306).replaceAll(sky,grey)
  +arrow(63,296,63,135,gold,t,0,5)+text(104,226,u,gold,30)
  +text(227,225,sub('R','1'),mint,31)+text(226,162,one,mint,28);
 if(k===0){
  s+=text(341,167,sub('U','ph',' ='),gold,31)+frac(508,155,184,'22,000','√3',pale,32)
   +text(637,167,'V',pale,31)+text(488,279,'≈ '+U.toFixed(2)+' V',gold,35)
   +note('הבידוד נמצא בין המופע לאדמה',gold);
 }else if(k===1){
  s+=text(384,137,sub('I','R,1',' ='),pale,33)+frac(545,125,145,u,sub('R','1'),pale,32)
   +text(384,272,sub('R','1',' ='),mint,34)+frac(545,260,145,u,one,mint,32)
   +note('כופלים בהתנגדות ומחלקים בזרם הזליגה',mint,28);
 }else{
  s+=text(477,146,sub('R','1',' ≈ '+Math.round(R).toLocaleString('en-US')+' Ω'),mint,37)
   +(k===3?text(477,244,'1 Ω = 1 V / A',grey,32)
    :arrow(477,168,477,239,gold,t,0,5)+text(566,214,'÷ 10⁶',gold,30)
      +text(477,298,'≈ '+(R/1e6).toFixed(3)+' MΩ',mint,40))
   +note(k===3?'מתח בוולט חלקי זרם באמפר נותן אוהם':'מגה־אוהם אחד שווה למיליון אוהם',mint,28);
 }
 return s;
}

export function leak(t,id){
 if(phase.includes(id))return cable(t,id);
 if(components.includes(id))return triangle(t,id);
 if(calculate.includes(id))return calculator(t,id);
 if(water.includes(id))return pipe(t,id);
 if(shunts.includes(id))return parallel(t,id);
 if(resistance.includes(id))return ohm(t,id);
 throw Error('Unknown cable insulation illustration '+id);
}
