// Trace the fault current on the same machine before, during and after the trip.
import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,box,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';
import {render as revisit,rotor} from './start.mjs';
const steel='#afc6d7', gold='#ffda65';
const banner=(s,col=G,fill=PG)=>box(20,343,680,53,fill,15)+label(360,378,s,26,col);
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rotate=(deg,x,y,s)=>'<g transform="rotate('+deg+' '+x+' '+y+')">'+s+'</g>';
const inSet=(key,s)=>s.split(' ').includes(key);

function machine(k,t) {
  const connected=k==='idle'?0:k==='contact'?ramp(t,.2,1.15):1;
  const trip=inSet(k,'protect break')?ramp(t,1.2,.45):0;
  const active=connected===1 && !trip;
  const ret=k==='return'||k==='closed'||k==='break'||k==='protect';
  const live=active?O:S;
  // A simplified grounded source. Only the fault loop is shown.
  const L='M85 147V104H217', load='M301 104H402Q422 104 422 124V140';
  const pe='M455 284H423V310H85V227';
  const wire='M422 140q0 22 '+(33*connected)+' 42';
  const rim=active ? O : S;
  let art=label(360,37,'מסלול התקלה במערכת עם מוליך הגנה',28)+
    // Cutaway of the same compressor shown at the start.
    path('M469 132V93Q469 78 485 78H526V96M617 135V85Q617 76 631 76H669','#ab5c23',12)+
    path('M469 132V93Q469 78 485 78H526V96M617 135V85Q617 76 631 76H669','#ffc37d',4)+
    path('M455 287V166Q455 104 545 104Q642 104 642 166V287Z',rim,6,steel)+
    box(473,144,152,131,PB,24,S,3)+rotor(549,209,connected===0?t:0,58)+
    box(439,285,219,16,S,5)+box(470,301,29,12,C,3)+box(597,301,29,12,C,3)+
    label(550,132,'מדחס',22,C)+
    dot(85,187,40,PB,B,4)+path('M60 187q12 -33 25 0t25 0',B,4)+label(85,76,'מקור',24,B)+
    path(L,O,7)+path(load,trip?S:O,7)+path(wire,trip?S:O,7)+dot(422+33*connected,182,6,'#e99443')+
    box(196,59,126,92,PB,14,steel)+label(258,185,'מבטח',25)+
    line(217,104,301-7*trip,104-35*trip,trip?B:O,7)+dot(217,104,7,W,C,4)+dot(301,104,7,W,C,4)+
    path(pe,G,9)+path(pe,gold,4,'none','11 16')+label(256,292,'מוליך הגנה',24,G)+label(382,292,'PE',24,G)+
    path('M85 309v13m-23 0h46m-35 8h24m-17 8h10',S,3);
  if(active) {
    art+=flow(L,t,gold,4)+flow(load+wire.replace('M422 140',''),t,gold,4)+
      dot(455,182,18+wave(t,1.1)*10,'none',O,3)+
      path('M461 157l-22 29h14l-8 20 24-28h-15Z',O,2,gold);
    if(ret) art+=flow('M455 210V284H423V310H85V227',t,C,4,96)+arrow(163,310,128,310,G,4,15);
    art+=arrow(134,104,170,104,O,5,15);
  }
  const s=trip?'המגע פתוח · הזרם נפסק':active?ret?'הזרם חוזר למקור':'נוצר מגע במתכת':'הבידוד תקין';
  return art+box(146,202,250,47,active?PO:PG,12)+label(271,233,s,21,active?O:G)+
    banner(k==='idle'?'גוף המדחס מחובר למוליך ההגנה':trip?'מוליך ההגנה נשאר מחובר':ret?'מסלול סגור דרך גוף המדחס':'בידוד פגום עלול לחשמל את הגוף',live,active?PO:P);
}

function rule(k,t) {
  const p=ramp(t,.1,3), a=p*2*Math.PI;
  if(k==='time') return label(360,42,'זמן הניתוק לפי תקנה 42(א)',30)+
    dot(183,190,111,PB,steel,4)+many(20,i=>rotate(i*18,183,190,line(183,88,183,i%4?96:104,B,i%4?2:5)))+
    rotate(a*180/Math.PI,183,190,line(183,190,183,116,B,7))+dot(183,190,9,B)+
    label(485,150,'t ≤ 5 s',56,B)+label(485,207,'גבול עליון',30)+
    label(485,254,'הניתוק יכול להיות מהיר יותר',23,S)+banner('הסעיף מחריג רשתות חלוקה');
  const check=k==='check';
  return label(360,45,check?'מהשורה בטבלה אל הבדיקה':'טבלת עזר למתח של 230 וולט לאדמה',30)+
    many(3,i=>{
      const x=578-i*218,selected=ramp(t,.95*i,.55),color=[B,V,G][i];
      return box(x-93,86,186,159,selected>.4?[PB,'#f2edfc',PG][i]:P,15,color,2+2*selected)+
        (i===1?label(x-6,134,'Z',39,color)+label(x+14,142,'ℓ',25,color):label(x,134,i?'Iₖ':'Iₙ',39,color))+
        label(x,184,['דירוג המבטח','עכבה מרבית','זרם נדרש'][i],24,color)+
        label(x,224,['A','Ω','A'][i],23,color)+(i<2?arrow(x-98,165,x-120,165,C,3,12):'');
    })+label(360,303,'נתיך gL או מא״ז באופיין L לפי ת״י 745',27)+
    banner(check?'הזרם הצפוי צריך להספיק לניתוק בזמן':'קוראים את שלושת הערכים באותה שורה');
}

function bounds(k,t) {
  const both=inSet(k,'compare dilemma');
  const high=k==='maximum'||both&&wave(t,4)>.5;
  return label(360,45,'זרם קצר צפוי בנקודת הבדיקה',30)+
    many(2,i=>{
      const h=!!i, x=186+i*348, c=h?O:B, on=h===high;
      const r=on?1:.4;
      const current=(h?235:65)*(.86+.14*wave(t,2.75));
      return box(x-159,82,318,228,on?h?PO:PB:P,20,on?c:steel,on?4:2)+
        label(x,127,h?'מרבי':'מזערי',31,c)+
        box(x-127,155,254,30,W,12)+box(x-127,155,current,30,c,12)+
        label(x,240,h?'האם המבטח מסוגל':'האם המבטח ינתק',26)+
        label(x,277,h?'להפסיק את הזרם?':'בזמן המותר?',26)+dot(x,82,r*10,c);
    })+banner(both?'בודקים את שני קצות התחום':high?'הקצה העליון · כושר הפסקה':'הקצה התחתון · זמן ניתוק',high?O:B,high?PO:PB);
}

function impedance(k,t) {
  const p=ramp(t,.3,2.7), warn=k!=='path', z=warn?p:0;
  const y1=117,y2=249;
  return label(360,39,'אותו מתח מופע בשני המצבים',28)+
    path('M104 117H618V249H104Z',steel,15)+flow('M104 117H618V249H104Z',t,B,6,88-65*z)+
    dot(104,183,43,PB,B,4)+path('M76 183q14 -40 28 0t28 0',B,4)+
    path('M625 153l-30 38h24l-10 25 34-41h-23Z',O,4,gold)+label(618,295,'תקלה',24,O)+
    box(226,y1-30,265,60,PB,10,B)+label(393,y1+8,'עכבת המופע',25,B)+label(262,y1+8,'Z',29,B)+label(279,y1+16,'L',19,B)+
    box(226,y2-30,265,60,warn?PO:PG,10,warn?O:G)+label(393,y2+8,'עכבת החזרה',25,warn?O:G)+label(262,y2+8,'Z',29,warn?O:G)+label(279,y2+16,'E',19,warn?O:G)+
    (warn?dot(529,249,12+9*z,PO,O,4)+path('M517 254l11 -11 7 9 8 -7',O,4):'')+
    arrow(226,183,226+245-164*z,183,B,7,17)+label(202,192,'Iₖ',28,B)+
    banner(warn?'עכבה גבוהה יותר · זרם תקלה קטן יותר':'מחברים את שתי העכבות במסלול',warn?O:G,warn?PO:PG);
}

const recap={coil:'field',read:'slope',speed:'both',finish:'complete'};
export function render(row,t) {
  const k=row.scene;
  if (recap[k]) return revisit({...row,scene:recap[k]},t);
  const art=inSet(k,'idle contact return closed break protect')?machine(k,t):
    inSet(k,'time table check')?rule(k,t):
    inSet(k,'maximum minimum compare dilemma')?bounds(k,t):
    inSet(k,'path joint impedance')?impedance(k,t):
    summary(t);
  return '<svg viewBox="0 0 720 410" role="img" aria-label="'+row.title+'">'+box(0,0,720,410,W,16)+art+'</svg>';
}

function summary(t) {
  const focus=Math.floor(t/1.42)%3;
  return label(360,48,'תיאום בין שלושת הזרמים',31)+many(3,i=>{
    const c=[B,V,G][i],x=[125,360,595][i],active=focus===i;
    return box(x-96,87,192,206,active?[PB,'#eeeafa',PG][i]:P,20,active?c:steel,active?5:2)+
      label(x,145,['זרם עבודה','זרם המבטח','יכולת הכבל'][i],25,c)+
      label(x-6,220,i===2?'I′':'I',49,c)+label(x+(i===2?21:15),231,['b','n','z'][i],29,c)+
      (i<2?label(x+118,207,'≤',31):'')+dot(x,289,active?8+5*wave(t,1.4):5,c);
  })+banner('בודקים גם את זרם הבדיקה של המבטח');
}
