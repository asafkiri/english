// Coordinates and movement are evaluated directly from the media position.
import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,box,dot,flow,label,line,path,ramp,wave,bar} from '../busbars/ink.mjs';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ink='#193c5c', steel='#b9ccda', gold='#ffd16e', copper='#e48346', ice='#c5e9fc';
const group=(x,y,art,scale=1,angle=0)=>'<g transform="translate('+x+' '+y+') scale('+scale+') rotate('+angle+')">'+art+'</g>';
const opacity=(a,art)=>'<g opacity="'+a+'">'+art+'</g>';
const tag=(x,y,w,s,c=G,bg=PG,size=24)=>box(x-w/2,y-23,w,46,bg,13)+label(x,y+8,s,size,c);
const footer=(s,c=G,bg=PG)=>tag(360,369,662,s,c,bg,26);
const screw=(x,y)=>dot(x,y,10,steel,S)+line(x-5,y+5,x+5,y-5,C,3);
const hot=(x,y,t,n=3)=>repeat(n,i=>{
  const p=(t*.56+i*.56)%1;
  return opacity(.14+.85*Math.sin(p*Math.PI),group(x+i*27,y-48*p,path('M0 0q-8 -8 0 -16t0 -16',O,4)));
});
const inSet=(k,keys)=>keys.split(' ').includes(k);
const focus=(x,y,t,c=G)=>dot(x,y,12+10*wave(t,1.6),'none',c,2)+dot(x,y,9,c,W,3);
export function rotor(x,y,t,r=68) {
  return group(x,y,dot(0,0,75,steel,ink,4)+dot(0,0,66,PB,ink,3)+
    repeat(12,i=>group(0,0,box(-6,-61,12,13,copper,3,O),1,30*i))+
    dot(0,0,44,W,B,3)+group(0,0,repeat(4,i=>group(0,0,path('M0 -6Q-26 -34 1 -38Q15 -35 6 -6Z',B,2,'#72bbd8'),1,90*i)),1,t*121)+dot(0,0,11,ink)+dot(0,0,5,W),r/75);
}
function fridge(k,t) {
  const on=k!=='night', hum=k==='hum', elapsed=t+({night:0,wake:4.3,hum:8.2})[k];
  const speed=on?Math.max(0,elapsed-4.3):0, light=on?gold:steel;
  let g=box(17,10,686,320,ink,20)+box(43,28,242,196,'#092138',12,steel,6)+
    dot(105,86,30,'#fff0af')+dot(118,75,27,'#092138')+
    repeat(12,i=>dot(55+(i*43)%211,45+(i*77)%109,1.1+1.6*wave(elapsed+i,3.6),W))+
    repeat(8,i=>box(48+i*29,159+i*13%36,29,61-(i*13%36),'#355676',0)+box(54+i*29,168+i*13%36,6,10,i%3?steel:gold,0))+
    path('M164 30V221M45 129H282',steel,5)+box(25,220,299,15,steel,3)+box(38,236,257,86,'#254d70',4)+
    line(155,239,155,320,steel,2)+box(119,250,23,5,steel)+box(169,250,23,5,steel)+
    box(53,169,36,48,ice,5)+box(89,179,12,22,'none',4,ice,6)+
    box(307,28,185,285,steel,17)+box(304,26,171,92,PB,14)+box(304,122,171,182,W,14)+
    box(319,81,9,25,S,3)+box(319,136,9,62,S,3)+line(356,315,356,322,steel,8)+line(452,315,452,322,steel,8)+
    box(356,47,73,31,ink,6)+dot(370,62,5,light)+label(401,69,'4°',20,W)+
    box(370,245,80,41,ink,11)+dot(410,265,12,light)+
    path('M493 160H508V265H451',steel,4)+
    rotor(598,159,speed,72)+label(599,51,on?'מדחס פעיל':'מדחס כבוי',24,W);
  if(on)g+=flow('M451 265H508V160H493',t,gold,5)+repeat(hum?4:2,i=>{
    const p=(speed*.73+i/(hum?4:2))%1;
    return opacity(1-p,group(598,159,path('M-53 72 Q0 113 53 72',gold,5),1+.47*p));
  });
  return g+footer(hum?'הרחש מלווה את תחילת הסיבוב':on?'המנוע מתחיל להאיץ':'בין שני מחזורי קירור',on?G:B,on?PG:PB);
}
function lever(x,y,p=0,sc=1,c=G){
  return group(x,y,path('M-90 0H-55M55 0H90',ink,8)+
    group(-55,0,line(0,0,110,0,c,10)+dot(110,0,8,c),1,-43*p)+
    dot(-55,0,11,W,C,5)+dot(55,0,10,W,C,5),sc);
}
function feeder(k,t) {
  const focusIndex=({load:2,wire:1,risk:1,hold:0,keep:0,rated:0,panel:0,fridge:0})[k]??Math.floor((t+.15)/1.55)%3;
  const warn=k==='risk', show=inSet(k,'align balance amps load wire rated'), c=warn?O:B;
  let g=box(19,13,682,314,P,18)+line(36,163,677,163,ink,10);
  const names=['מבטח','כבל','צרכן'], codes=['n','z','b'];
  [136,361,585].forEach((x,i)=>{
    const a=i===focusIndex, shade=warn&&i===1?PO:PB;
    g+=box(x-104,25,208,289,a?shade:W,15,a?c:steel,a?3:1.5)+label(x,54,names[i],27,a?c:C)+
      line(x-104,163,x+104,163,ink,9)+
      (show?box(x-59,255,118,46,a?B:PB,13)+label(x-8,287,i===1?'I′':'I',32,a?W:B)+label(x+8,293,codes[i],21,a?W:B):label(x,285,['מגעים סגורים',warn?'חימום מתמשך':'מוליך ובידוד','מנוע המדחס'][i],22,a?c:S));
  });
  const travel='M32 163H688';
  g+=box(67,99,138,130,steel,12,S,3)+box(75,105,122,118,W,8)+screw(95,121)+screw(175,207)+
    lever(136,163,0,.95)+
    box(267,130,125,66,ink,9)+box(271,139,111,10,'#4b7292',4)+
    bar(385,145,58,36)+line(393,159,441,159,gold,3)+
    flow(travel,t,warn?copper:G,6,warn?116:66)+
    box(535,224,100,12,ink,3)+rotor(585,163,t,67);
  if(warn)g+=hot(291,137,t,2)+hot(404,137,t,1);
  if(inSet(k,'hold keep'))g+=focus(185,163,t);
  if(k==='wire')g+=arrow(360,245,360,204,B,4);
  if(k==='rated')g+=arrow(136,248,136,221,B,4);
  const captions={panel:'לוח החשמל מזין את המנוע',risk:'זרם גבוה לאורך זמן עלול להזיק לבידוד',hold:'המגעים נוגעים זה בזה והמעגל סגור',line:'תרשים חד־קווי  •  מהלוח אל המנוע',three:'בוחנים יחד את שלושת הרכיבים',align:'דרישת הצרכן, דירוג ההגנה וכושר הכבל',balance:'מתאימים את ההגנה לצרכן ולמוליך',amps:'שלושת הגדלים נמדדים באמפר',load:'זרם העבודה הממושך המרבי',rated:'זרם נקוב או זרם כוונון, לפי סוג המבטח',wire:'זרם מתמיד מרבי לאחר תיקון',keep:'שיא קצר עשוי לחלוף בלי ניתוק',fridge:'הבחירה באופיין תלויה בנתוני המעגל'};
  return g+footer(captions[k],warn?O:G,warn?PO:PG);
}
function transient(k,t){
  const duo=inSet(k,'fork contrast'), lower=inSet(k,'below warm cool settle complete'), size=inSet(k,'size peak'), duration=inSet(k,'duration rush clock'), thermal=inSet(k,'warm cool');
  const peak=lower?134:88;
  const progress=({peak:.165,run:.52,settle:.54,complete:.68,warm:.17,cool:.53,fork:.22,contrast:.012})[k]??.01;
  const f=ramp(t,0,({surge:5.9,peak:4,run:4.7,settle:4.1,contrast:4.6,rush:5.7,clock:4.2,complete:4.6,cool:3.4})[k]??5.2);
  const end=({peak:.26,warm:.45,contrast:.29,surge:.7})[k]??.99;
  const x=progress+(end-progress)*f;
  const X=u=>85+565*u,Y=u=>u<.12?287:(u<.16?287-(287-peak)*ramp(u,.12,.04):peak+(245-peak)*(1-Math.exp(-Math.pow((u-.16)/.145,2))));
  const trace='M'+repeat(161,i=>[X(i/160),Y(i/160)].join(' ')+(i===160?'':' L'));
  const threshold=lower?box(86,70,563,34,PB,4)+line(86,104,649,104,B,2,'6 6')+label(365,95,'תחום הסף המגנטי',22,B):'';
  let g=label(82,37,'זרם באמפר',22)+arrow(83,305,83,53,C,3)+arrow(82,306,682,306,C,3)+label(595,332,'זמן בשניות',22)+
    box(86,230,565,31,PG,4)+label(528,224,'תחום העבודה',21,G)+threshold+
    path(trace,G,6)+line(X(x),Y(x),X(x),304,G,2,'4 6')+focus(X(x),Y(x),t);
  if(duo)g+=path('M176 87 Q290 88 650 85',O,5,'none','11 11')+label(482,66,'זרם גבוה שנמשך',24,O)+(x>=.16?focus(X(x),87,t,O):'');
  else if(!lower)g+=label(237,57,'שיא ההתנעה',24,O);
  if(size)g+=arrow(126,289,126,peak,O,4,13,true)+line(121,peak,173,peak,O,2,'4 6')+tag(468,134,220,'גובה השיא',O,PO);
  if(duration)g+=box(153,266,158,8,'#ffd7aa',3)+arrow(153,278,311,278,O,3,11,true)+label(231,331,'משך ההתנעה',21,O);
  if(thermal){
    const bend=14+(k==='warm'?f:1-f)*26;
    g+=box(361,126,253,63,P,10)+path('M382 137Q436 137 485 '+(137+bend),O,8)+path('M382 145Q436 145 485 '+(145+bend),B,8)+label(547,165,'פס תרמי',21);
  }
  if(inSet(k,'run settle complete'))g+=rotor(494,lower?158:133,t,42);
  const cap={surge:'מהמנוחה אל שיא הזרם',peak:'גובה השיא נמדד בציר האנכי',run:'מהירות העבודה הושגה',contrast:'בתחילת העלייה קשה להבדיל',fork:'משך הזרם הגבוה מבדיל בין התרחישים',rush:'עלייה חדה ואחריה ירידה',size:'בודקים את גודל הזרם',duration:'בודקים גם כמה זמן נמשכת העלייה',below:'בדוגמה השיא נשאר מתחת לסף',warm:'הפס מתחמם מעט בזמן ההתנעה',cool:'בדוגמה הפס אינו מגיע לנקודת השחרור',clock:'שיא קצר ושיא ממושך משפיעים אחרת',settle:'המדחס התייצב בזרם העבודה',complete:'המנוע פועל והמגעים סגורים'};
  return g+footer(cap[k]);
}
function comparison(k,t){
  const f=k==='fuse'||k==='spent', b=inSet(k,'breaker reset'), cut=k==='reset'||k==='spent'?1:ramp(t,1,1), open=b?cut:0, melt=f?cut:0;
  let g=box(19,20,333,303,f?PO:P,16)+box(367,20,333,303,b?PB:P,16)+
    label(185,65,'נתיך',29,f?O:C)+label(535,65,'מפסק אוטומטי',29,b?B:C)+
    line(40,178,327,178,C,6)+line(390,178,676,178,C,6)+
    box(76,132,215,92,W,6,S,4)+box(69,125,36,106,steel,6,C,3)+box(265,125,36,106,steel,6,C,3)+
    path('M104 178H144L159 171L'+(184-melt*18)+' 178M'+(184+melt*18)+' 178L210 185L224 178H265',f?O:copper,8)+
    box(421,78,226,160,W,12,S,4)+lever(534,178,open,1.21,b?B:G);
  if(!melt)g+=flow('M39 178H143L159 171L210 185L224 178H327',t,G,4);
  if(!open)g+=flow('M390 178H676',t,G,4);
  if(f)g+=(k==='spent'?'':hot(150,136,t))+dot(184,178,22+5*wave(t),'none',O,2);
  if(b)g+=focus(600,178,t,B);
  const cap={inside:'מפסיקים את הרציפות של מסלול הזרם',pair:'התכת אלמנט לעומת הפרדת מגעים',spent:'לאחר כיבוי הקשת, הזרם בנתיך נפסק',fuse:'נתיך שפעל מיועד להחלפה',breaker:'המנגנון מרחיק את המגע הנע',reset:'בודקים את סיבת ההפסקה ומטפלים בה'};
  return g+label(185,285,melt?'האלמנט הותך':'אלמנט ניתך',24,f?O:S)+label(534,285,open?'המגעים נפרדו':'מגע נע ומגע קבוע',24,b?B:S)+footer(cap[k],f?O:B,f?PO:PB);
}
function strips(p,t,conducting=true){
  const edge=226-13*p,y=75*p;
  return path('M0 0H238',S,2,'none','6 7')+path('M0 0Q148 0 '+edge+' '+y,O,13)+
    path('M0 14Q145 14 '+(edge-8*p)+' '+(y+12),B,13)+
    (conducting?flow('M0 0Q148 0 '+edge+' '+y,t,gold,4,48):'')+box(-27,-32,37,76,steel,4,C,3)+screw(-9,6);
}
function solenoid(p,t,field){
  let g=box(56,-35,125,70,steel,8,S,3);
  if(field)g+=repeat(3,i=>{
    const a=36+i*20,d='M30 0C0 -'+a+' 227 -'+a+' 215 0C227 '+a+' 0 '+a+' 30 0Z';
    return path(d,V,1.5)+flow(d,t,V,3,67);
  });
  return g+box(3+52*p,-12,170,24,'#687d8f',4,C,3)+line(12+52*p,-7,167+52*p,-7,steel,4)+
    repeat(8,i=>group(60+16*i,0,path('M4 -36C-9 -34 -4 36 9 36',O,11)+path('M4 -36C-9 -34 -4 36 9 36',copper,6)))+
    arrow(10,53,65+42*p,53,V,4);
}
function duo(k,t){
  const p=wave(t,6.1), m=wave(t,2.4), opened= k==='trip'?ramp(t,1,.65):0;
  let g=box(20,24,331,219,PO,16)+box(368,24,332,219,PB,16)+
    label(186,63,'שחרור תרמי',26,O)+label(534,63,'שחרור מגנטי',26,B)+
    group(87,109,strips(.15+.76*p,t,!opened),.85)+group(420,137,solenoid(m,t,!opened),.9)+
    label(186,224,'חימום וקימור',22,O)+label(534,224,'משיכת ליבה',22,B)+
    arrow(182,255,255,301,O,4)+arrow(539,255,465,301,B,4)+lever(360,307,opened,1);
  const caption={trip:'שני מנגנונים פועלים על אותו מנגנון פתיחה',split:'כל מנגנון יכול לשחרר את התפס',why:'עומס יתר מתמשך לעומת קצר גדול',when:'התגובה תלויה בגודל הזרם ובמשך הזרימה',both:'שתי דרכי שחרור, זוג מגעים אחד'};
  return g+footer(caption[k]);
}
function mechanism(k,t){
  const magnet=inSet(k,'magnet field pull fast'), trip=inSet(k,'pull fast latch');
  const p=trip?.31+.69*ramp(t,.25,magnet?.66:1.42):
    ({thermal:.12+.55*wave(t,6),strip:.06+.15*wave(t,5.8),stretch:.19+.37*wave(t,7),bend:.26+.65*wave(t,7),gradual:.09+.63*wave(t,6),slow:.18+.42*wave(t,8),magnet:.07+.3*wave(t,4.2),field:.15+.57*wave(t,4.7)})[k];
  const release=trip?ramp(p,.91,.09):0, color=magnet?V:O;
  let g=box(19,18,682,304,P,19)+box(36,38,377,267,W,16)+
    label(223,69,magnet?'סליל וליבה נעה':'פס דו־מתכתי',26,color)+
    label(558,60,'מגעי המפסק',25,ink)+lever(560,179,release,1.24,release?O:G)+
    path('M442 178V'+(256+16*release)+'H528',S,8)+
    box(416,229+16*release,42,21,steel,5,C,3)+
    label(591,299,release?'תפס משוחרר':'תפס',22,release?O:S);
  if(magnet)g+=group(85,184,solenoid(p,t,k!=='magnet'&&!release),1.49)+
    path('M'+(344+77*p)+' 184V238H424',S,5);
  else g+=group(89,118,strips(p,t,!release),1.48)+
    path('M391 252H423',S,5)+
    (k==='strip'?label(198,269,'שכבות מחוברות',22,C):hot(135,249,t,5));
  if(!release)g+=flow('M448 179H672',t,G,5);
  else g+=focus(628,179,t,O);
  const desc={thermal:'הזרם מחמם שתי שכבות מחוברות',strip:'כל צבע מסמן שכבת מתכת אחרת',stretch:'אחת המתכות מתפשטת יותר מהשנייה',bend:'הקצה החופשי מתרחק מן הקו המקווקו',latch:'כשהתפס משתחרר, המגעים נפרדים',gradual:'החימום מצטבר בהדרגה',slow:'הפס אינו מתכופף בבת אחת',magnet:'זרם בסליל יוצר שדה מגנטי',field:'קווי השדה מקיפים את הסליל',pull:'הליבה מפעילה את מנגנון השחרור',fast:'גם פתיחה מהירה אורכת זמן'};
  return g+footer(desc[k],color,magnet?PB:PO);
}
function loads(k,t) {
  const split=inSet(k,'compare faults two'), high=k==='energy'||k==='excess';
  const route=(fault=false)=>{
    let g=box(0,0,330,302,fault?PO:PB,18)+label(165,40,fault?'קצר בין מוליכים':'צרכנים במקביל',24,fault?O:B);
    const skip=k==='add'?Math.min(3,1+Math.floor(t*1.21)):3;
    const conn=k!=='short'||t>.72;
    if(fault){
      const d='M52 88H170V230H52';
      g+=path('M51 88H277V230H51',S,5)+
        (conn?path(d,O,8)+flow(d,t,gold,5,121)+dot(170,88,7,O)+dot(170,230,7,O)+
          group(170,158,path('M7 -38L-23 6H-5L-13 39L22 -7H5L14 -38Z',O,3,gold),.91+.12*wave(t,1.2)):flow('M52 88H277V230H52',t,B,5))+
        box(260,123,34,70,W,3,S,3)+label(277,165,'Z',23,S)+
        label(164,277,conn?'נתיב עוקף':'דרך העומס',22,conn?O:S);
    } else {
      g+=path('M51 88H276M51 230H276',S,6)+
        repeat(3,i=>{
          const x=105+85*i,active=i<skip;
          const d='M52 88H'+x+'V230H52';
          return opacity(active?1:.2,path('M'+x+' 88V230',ink,5)+
            (active?flow(d,t+i*.114,G,4,56):'')+dot(x,88,6,ink)+dot(x,230,6,ink)+
            box(x-17,123,34,70,W,3,B,3)+label(x,165,'Z',23,B));
        })+label(165,277,'דרך העומסים',22,B);
    }
    if(high)g+=hot(38,114,t,1);
    return g+label(27,95,'L',25,O)+label(27,237,'N',25,B);
  };
  const cap={compare:'דרך הצרכנים או דרך חיבור לא רצוי',faults:'בקצר נוצר נתיב בעל עכבה נמוכה',two:'בשני המצבים עלול להיגרם נזק למוליכים',add:'כל ענף פעיל תורם לזרם בקו המזין',excess:'עומס יתר אפשרי גם כשהצרכנים תקינים',short:'קצר בין מוליך המופע למוליך האפס',bypass:'הזרם עוקף את העומס דרך מקום התקלה',jump:'בקצר עלול להתפתח זרם גדול מאוד',energy:'זרם גדול גורם לחימום מהיר'};
  if(split)return group(21,22,route())+group(369,22,route(true))+footer(cap[k]);
  const fault=!inSet(k,'add excess'), c=fault?O:B;
  const amount=k==='add'?.26+.21*Math.min(3,Math.floor(t*1.2)):k==='short'?.2+.74*ramp(t,.73,.27):.86+.055*wave(t);
  const a=192+154*amount;
  return group(29,21,route(fault))+box(373,21,318,302,P,17)+label(532,62,'זרם בקו המזין',24,ink)+
   group(532,223,path('M-110 0A110 110 0 0 1 110 0',steel,16)+
    path('M61 -92 A110 110 0 0 1 110 0',O,16)+
    repeat(13,i=>group(0,0,line(0,-96,0,-84,S,3),1,-90+15*i))+
    group(0,0,arrow(0,0,86,0,c,7,17),1,a)+dot(0,0,14,ink)+dot(0,0,6,W))+
    label(530,274,'מד יחסי להמחשה',21,S)+footer(cap[k],c,fault?PO:PB);
}
function insulation(k,t){
  const p=.15+.79*ramp(t,0,4.35), cover=k==='sheath';
  let g=box(20,18,680,312,P,17)+box(56,129,346,100,ink,32)+
    box(62,140,324,16,'#487598')+box(220,143,271,74,steel,12)+bar(332,160,231,40)+
    repeat(3,i=>flow('M333 '+(167+i*12)+'H562',t+.19*i,gold,4,76))+
    opacity(p,box(223,145,265,70,O,10))+bar(312,159,240,40)+flow('M318 178H549',t,gold,6,74)+
    hot(226,137,t,8)+label(135,282,'מעטפת',22,S)+line(135,249,135,222,S,3)+
    label(298,282,'בידוד',23,cover?O:S)+line(298,248,298,210,cover?O:S,3)+
    label(469,282,'מוליך',23,cover?S:O)+line(469,248,469,197,cover?S:O,3)+
    box(593,57,39,203,W,26,S,4)+box(600,235-161*p,25,161*p+19,O,12)+dot(613,256,33,W,S,4)+
    dot(613,256,24,O)+box(600,213,25,46,O,6)+repeat(6,i=>line(638,76+i*27,654,76+i*27,S,3));
  return g+footer(cover?'חימום ממושך מסכן את הבידוד':'אם הקירור אינו מספיק, הטמפרטורה עולה',O,PO);
}
function graph(k,t) {
  // Schematic only. Read thermal clearing time as a range, not a single value.
  const p=wave(t,7.1), vertical=k==='vertical', horizontal=k==='horizontal',magnetic=inSet(k,'drop quick finite');
  let g=label(88,36,'זמן בשניות',22,vertical?G:ink)+
    repeat(5,i=>line(92,64+55*i,669,64+55*i,'#d7e4ed',1.5))+
    repeat(7,i=>line(138+i*83,54,138+i*83,290,'#d7e4ed',1.5))+
    arrow(92,290,92,51,vertical?G:C,vertical?5:3)+arrow(92,290,682,290,horizontal?G:C,horizontal?5:3)+
    label(580,326,'I / Iₙ',27,horizontal?G:ink)+label(394,326,'יחס הזרמים',21,horizontal?G:S)+
    path('M136 54C163 129 272 184 403 210L457 167C310 139 228 94 202 54Z',O,3,'#ffd8b6')+
    path('M403 210L457 167L466 234Q503 245 642 251V276Q495 270 406 259Z',B,3,ice)+
    label(356,98,'תחום תרמי',23,O)+label(560,178,'תחום מגנטי',22,B);
  let x=({axes:175+199*p,select:179+195*p,slope:169+219*p,locate:356,horizontal:127+497*p,drop:440+7*p,quick:500+113*p,finite:587})[k]??324;
  const center=x<403?68+134*(1-Math.exp(-(x-165)/130)):x<465?187+58*p:249+(x-470)*.08;
  const y=k==='band'?143+41*p:center;
  if(horizontal)g+=focus(x,290,t,G);
  else if(k==='multiple')g+=arrow(x,290,x,288-(286-center)*ramp(t,0,2.1),G,4)+focus(x,288-(286-center)*ramp(t,0,2.1),t);
  else if(k==='band')g+=line(x,289,x,138,G,3,'6 6')+arrow(x,137,x,190,G,5,12,true)+focus(x,y,t);
  else g+=path('M'+x+' 290V'+y+'H92',G,3,'none','7 6')+focus(x,y,t)+
    (vertical?focus(x-(x-92)*ramp(t,0,2.3),y,t,G):dot(92,y,6,G));
  const cap={select:'זרם גדול יותר עשוי לקצר את זמן הפעולה',locate:'משווים את הזרם ואת משכו לאופיין',axes:'אופיין זמן–זרם סכמטי',horizontal:'ימינה • יותר כפולות של הזרם הנקוב',multiple:'מהיחס עולים עד לרצועה',vertical:'מן הרצועה קוראים שמאלה את הזמן',band:'אותו יחס, טווח של זמני פעולה',slope:'בזרם גדול יותר החימום מהיר יותר',drop:'ירידה חדה בזמן הפעולה',quick:'בתחתית האופיין זמני הפעולה קצרים',finite:'גם פעולה מגנטית אורכת זמן'};
  return g+footer(cap[k],magnetic?B:G,magnetic?PB:PG);
}
function fronts(k,t) {
  const digits=inSet(k,'same fixed'), c=digits?G:B, chosen=Math.floor(t/1.51)%3;
  let g=box(20,15,680,312,P,16);
  for(let i=0;i<3;i++){
    const a=i===chosen;
    const highlight=digits?27:-28;
    g+=group(145+215*i,26,
      box(-88,0,176,289,a?PB:W,17,a?c:steel,a?4:2)+
      screw(0,22)+line(-84,43,84,43,steel,3)+
      box(-72,58,144,68,W,9)+
      box(highlight-(digits?39:27),63,digits?77:54,57,digits?PG:PB,7,a?c:steel,2)+
      label(-29,108,'BCD'[i],44,digits?S:B)+label(28,108,'16',43,digits?G:C)+
      box(-54,142,108,77,S,9)+box(-59,153,118,33,ink,5)+line(-45,163,45,163,steel,4)+
      line(-84,238,84,238,steel,3)+screw(0,263)+
      (a?arrow(highlight,153+6*wave(t,1.3),highlight,125,c,4,10):''));
  }
  if(k==='question')g+=box(90,259,540,34,C,8)+bar(535,266,95,20)+flow('M92 276H627',t,gold,4,72);
  const cap={labels:'סימון המא״ז משלב אות ומספר',cases:'האות מסמנת את משפחת האופיין',question:'שינוי האות אינו משנה את כושר המוליך',same:'בדוגמה הזרם הנקוב הוא 16 אמפר',fixed:'בכל שלושת הדגמים הדירוג נשאר קבוע'};
  return g+footer(cap[k],c,digits?PG:PB);
}
function thresholds(k,t) {
  const x=v=>128+26*v, y=i=>105+i*73, a=({B:0,lamp:0,C:1,D:2})[k]??Math.floor(t/1.52)%3;
  let g=label(360,41,'תחום סף הפעולה המגנטית',27,C)+arrow(126,289,686,289,C,3)+label(73,321,'I / Iₙ',23,B);
  for(const n of [0,3,5,10,15,20])g+=line(x(n),65,x(n),296,steel,2,'4 5')+label(x(n),322,n,24,S);
  [[3,5,G,PG],[5,10,B,PB],[10,20,V,'#efe7ff']].forEach(([l,r,c,bg],i)=>{
    const j=y(i),f=i===a;
    g+=tag(70,j,62,'BCD'[i],f?W:c,f?c:bg,28)+line(x(0),j,x(20),j,steel,1.5)+
      box(x(l),j-18,x(r)-x(l),36,bg,4,c,f?5:2)+
      line(x(l),j-22,x(l),j+22,c,4)+line(x(r),j-22,x(r),j+22,c,4)+
      label(i===2?314:x(r)+66,j+8,l+'–'+r,25,c);
    if(f)g+=focus(x(l+(r-l)*(.2+.6*wave(t,2.8))),j,t,c);
  });
  const cap={move:'מיקום התחום משתנה עם האופיין',types:'בוחנים גם את ההתנעה וגם את זרם התקלה',B:'בין פי 3 לפי 5 מהזרם הנקוב',lamp:'בתאורה בודקים גם את זרם החיבור',C:'בין פי 5 לפי 10 מהזרם הנקוב',D:'בין פי 10 לפי 20 מהזרם הנקוב'};
  return g+footer(cap[k]);
}
// Same current pulse, two initial temperatures. The curved bimetal reaches the latch earlier when warm.
function initialHeat(t){
  const x=wave(t,5.6);
  return label(360,44,'אותו זרם התנעה, טמפרטורת התחלה שונה',28)+
    repeat(2,i=>{
      const p=i?.42+.48*x:.06+.48*x;
      const start=20+i*348;
      return box(start,71,330,249,i?PO:PB,18)+
        label(start+165,114,i?'הפס חם בתחילת ההתנעה':'הפס קר בתחילת ההתנעה',24,i?O:B)+
        group(start+67,157,strips(p,t),1.02)+
        line(start+211,243,start+302,243,O,4,'6 6')+
        label(start+213,286,'סף שחרור',22,O)+
        (i?hot(start+102,246,t,2):'');
    })+footer('כשהפס כבר חם, הוא עשוי להגיע לסף מוקדם יותר');
}
function scene(k,t){
  if(k==='initialHeat')return initialHeat(t);
  if(inSet(k,'night wake hum')) return fridge(k,t);
  if(inSet(k,'surge peak run contrast fork rush size duration below warm cool clock settle complete')) return transient(k,t);
  if(inSet(k,'panel risk hold line three align balance amps load rated wire keep fridge'))return feeder(k,t);
  if(inSet(k,'inside pair fuse spent breaker reset'))return comparison(k,t);
  if(inSet(k,'trip split why when both'))return duo(k,t);
  if(inSet(k,'compare faults two add excess short bypass jump energy'))return loads(k,t);
  if(inSet(k,'heat sheath'))return insulation(k,t);
  if(inSet(k,'thermal strip stretch bend latch gradual slow magnet field pull fast'))return mechanism(k,t);
  if(inSet(k,'select locate axes horizontal multiple vertical band slope drop quick finite'))return graph(k,t);
  if(inSet(k,'labels cases question same fixed'))return fronts(k,t);
  return thresholds(k,t);
}
export function render(row,t){
  const name=row.title.replaceAll('&','&amp;').replaceAll('"','&quot;');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 410" role="img" aria-label="'+name+'">'+box(0,0,720,410,W,18)+scene(row.scene,t)+'</svg>';
}
