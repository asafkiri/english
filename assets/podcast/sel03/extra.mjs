// Extra boards for the second recording. Times are relative to the current cue.
import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,bar,box,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';

const lilac='#f1ecfa', steel='#b8ccda', brown='#78401f', gold='#ffe26f';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const fade=(a,art)=>'<g opacity="'+a+'">'+art+'</g>';
const group=(x,y,art)=>'<g transform="translate('+x+' '+y+')">'+art+'</g>';
const foot=(s,c=G,bg=PG)=>box(20,345,680,53,bg,14)+label(360,380,s,26,c);
const halo=(x,y,r,t,c)=>dot(x,y,r+6*wave(t,1.55),'none',c,3);
const I=(x,y,sub,c=C,f=38,prime=false)=>label(x-f*.13,y,prime?'I′':'I',f,c)+label(x+f*(prime?(sub.length===1?.46:.74):.25),y+f*.16,sub,f*.62,c);
const iz=(x,y,f=38)=>I(x,y,'z',O,f,true);
const i2=(x,y,f=38)=>I(x,y,'2',V,f);
const inn=(x,y,f=38)=>I(x,y,'n',B,f);
const ct=(x,y,f=38)=>label(x-f*.1,y,'C',f,G)+label(x+f*.51,y+f*.17,'T',f*.62,G);
const equal=(x,y,c=C,f=38)=>label(x,y,'=',f,c);
const less=(x,y,f=38)=>label(x,y,'≤',f,C);
const ratio=(x,y,f=34,c=V)=>i2(x-60,y,f)+label(x-18,y,'/',f,S)+label(x+35,y,'1.45',f,c);

function mcb(k,t) {
  const setup=k==='mcbSetup',done=k==='mcbResult';
  const sub=setup?ramp(t,1.55,1.45):1, strike=setup?0:done?1:ramp(t,.68,1.4);
  const reveal=setup?0:done?1:ramp(t,1.85,.72);
  let s=box(30,15,660,76,P)+i2(198,65,44)+less(280,65,44)+label(390,65,'1.45 ×',43,O)+iz(501,65,45)+
    label(555,143,'במא״ז',28,B)+i2(188,143)+equal(247,143)+label(344,143,'1.45 ×',38,B)+inn(440,143);
  const a=setup?ramp(t,.2,1.4):1;
  s+=line(172,154,172+288*a,154,B,4)+dot(172+288*a,154,6,B);
  const left=box(82,177,223,68,PB)+label(161,224,'1.45 ×',43,B)+inn(264,224,45);
  s+=(sub<.5?fade(1-1.6*sub,i2(198,224,44)):fade(1.6*sub-.6,group(0,16*(sub-1),left)))+
    less(355,224,44)+box(404,177,223,68,PO)+label(483,224,'1.45 ×',43,O)+iz(586,224,45);
  if(setup){
    s+=fade(.25+.75*sub,arrow(358,252,358,267,B,4,11)+label(360,310,'אותו מקדם משני צדי הסימן',29,B));
  } else {
    for(const x of [103,425]){
      s+=fade(Math.max(0,1-reveal*2),label(x+(x>200?154:54),297,'÷ 1.45',30,V));
      if(strike>0) s+=line(x,237,x+119*strike,237-51*strike,V,5);
    }
    s+=fade(Math.max(0,reveal*2-1),box(220,263,280,66,PG)+inn(275,309,43)+less(356,309,43)+iz(431,309,43)+halo(355,295,20,t,G));
  }
  return s+foot(setup?'מציבים את זרם הבדיקה הגבוה של המא״ז':done?'השוויון מותר • בודקים גם את זרם העבודה':'חלוקה במספר חיובי שומרת על כיוון אי־השוויון');
}

function colours(k,t) {
  if(k==='protective'){
    const N='M492 230H150',L='M150 119H492',earth='M149 294H515V261';
    return label(360,44,'מסלול הזרם בעבודה רגילה',30)+
      box(43,77,107,250,P,17,steel,3)+label(96,194,'לוח',29)+
      box(491,81,183,178,steel,18,S,4)+box(504,94,157,151,W,13)+
      path(L,brown,14)+path(N,B,14)+flow(L,t,W,4)+flow(N,t,W,4)+
      path('M491 119H585V230H491',C,6)+dot(585,174,44,PB,C,5)+label(585,187,'M',35,B)+
      path(earth,G,14)+path(earth,gold,6,'none','15 16')+
      label(324,98,'מופע',27,brown)+label(193,98,'L',27,brown)+
      label(324,210,'אפס',27,B)+label(193,210,'N',27,B)+
      label(324,276,'מוליך הגנה',27,G)+label(193,276,'PE',27,G)+
      arrow(266,143,360,143,brown,4,13)+arrow(360,163,266,163,B,4,13)+
      dot(515,258,9,W,G,4)+halo(515,258,14,t,G)+label(605,306,'גוף מתכתי',24,S)+
      foot('מוליך ההגנה מחובר לגוף המתכתי');
  }
  let s=label(360,40,'סימוני המוליכים בלוח הכיתה',30);
  const bands=[null,'#ff9738','#101821',null,'#f8df40'];
  for(let j=0;j<5;j++){
    const y=82+55*j,c=j<3?brown:j===3?B:G;
    const u=ramp(t,.32*j,.68),length=235+48*u;
    let wire=box(165,-12,375,24,'#b65a27',10)+repeat(4,i=>line(185,-9+i*6,530,-9+i*6,'#ffb66b',3))+
      box(160,-19,length,38,c,11);
    if(bands[j])wire+=box(161,-7,length,14,bands[j],3);
    wire+=fade(.23,line(174,-11,146+length,-11,W,4))+
      dot(160+length,0,18,c)+dot(160+length,0,11,'#ce672a',W,1.2)+
      dot(530,0,13,'#da8547','#88431f')+repeat(7,i=>dot(530+(i?7*Math.cos(i*Math.PI/3):0),i?7*Math.sin(i*Math.PI/3):0,3,'#ffdca5'));
    s+=group(0,y,wire)+label(98,y+10,['L1','L2','L3','N','PE'][j],30,c)+label(620,y+10,j<3?'מופע':j===3?'אפס':'הגנה',27,c)+
      dot(42,y,4+5*wave(t-j*.4,2.7),c);
  }
  return s+foot('צבע לבדו אינו מוכיח את תפקיד המוליך',O,PO);
}

function split(k,t){
  const z=k==='sameZ',q=k==='split',capacity=k==='capacity';
  const c=capacity?O:G;
  let s=label(360,39,capacity?'כושר הנשיאה הכולל בחלוקה שווה':z?'עכבות שוות במסלולים המקבילים':q?'זרם המופע מתחלק בין המסלולים':'אותו מופע • אותם שני קצוות',29);
  const left=152,right=568;
  s+=bar(left-10,71,20,170)+bar(right-10,71,20,170);
  for(let j=0;j<3;j++){
    const y=94+j*62,p='M'+left+' '+y+'H'+right;
    s+=path(p,C,25)+path(p,'#b9ccd5',17)+path(p,capacity?'#f0a770':'#66bba7',9);
    if(!capacity)s+=flow(p,t,W,4,71);
    else {
      const width=370*ramp(t,.15+j*.48,1.2);
      if(width>0)s+=line(175,y,175+width,y,O,9);
    }
    for(const x of [left,right])s+=dot(x,y,10,W,'#86431b',4)+line(x-4,y+4,x+4,y-4,C,2);
    const badge=capacity?iz(358,y+10,31):q?I(330,y+11,'b',B,31)+label(383,y+11,'/ N',31,G):label(360,y+11,'Z',31,V);
    s+=box(297,y-23,126,46,capacity?PO:q?PB:lilac,11,capacity?O:q?B:V,2)+badge;
  }
  if(!capacity){
    s+=arrow(24,156,133,156,B,9,21)+arrow(585,156,697,156,B,9,21)+I(76,123,'b',B,34)+I(642,123,'b',B,34);
    for(const x of [32,592])s+=dot(x+80*((t*1.3)%1),156,4,W);
  }else for(const x of [88,632]) s+=repeat(3,i=>box(x-30,211-i*47,60,41,PO,6)+
    fade(ramp(t,.46*i,.6),box(x-30,211-i*47,60,41,O,6)));
  if(capacity)s+=box(136,265,448,66,PO)+I(230,311,'z,Σ',O,42,true)+equal(331,311)+label(415,311,'N ×',40,G)+iz(495,311,42);
  else if(q)s+=box(124,264,472,66,PB)+label(461,307,'זרם במסלול אחד',26,B)+I(201,308,'b',B,38)+label(259,308,'/ N',37,G)+equal(320,308);
  else s+=label(360,304,z?'חומר • חתך • אורך • חיבורים • שיטת התקנה':'העכבה שווה בכל המסלולים שבאיור',26,z?V:G);
  return s+foot(capacity?'מחשבים לפי הכושר המתוקן של כל מסלול':q?'מחלקים במספר הכבלים המקבילים':z?'מתחשבים גם בדרגת הבידוד הנמוכה ביותר':'החלוקה השווה היא הנחה שצריך לאמת');
}

// Reuse the same coordinate system as the printed derivation on sheet 22.
const maxTop=(y,f=36)=>label(227,y,'max(',f,C)+inn(311,y,f)+label(344,y,',',f)+ratio(436,y,f)+label(536,y,')',f);
function limits(k,t){
  const pick=k==='maxPick', cut=k==='divide', end=k==='lookupBack';
  if(!cut&&!end){
    const a=ramp(t,.23,1.1),b=ramp(t,.3,1.65);
    let s=label(360,41,'שתי דרישות לכושר הנשיאה הכולל',30)+
      box(22,62,324,132,PB,17,B,3)+box(374,62,324,132,lilac,17,V,3)+
      label(184,103,'גבול לפי הדירוג',26,B)+label(536,103,'גבול לפי זרם הבדיקה',26,V)+
      inn(102,161)+less(166,161)+I(241,161,'z,Σ',O,38,true)+
      ratio(473,160,32)+less(570,161)+I(630,161,'z,Σ',O,34,true);
    for(const [x,c] of [[185,B],[535,V]]){
      const m=pick?1:b,d=x+(360-x)*.4*m;
      s+=path('M'+x+' 196Q'+x+' '+(196+35*m)+' '+d+' '+(196+35*m),c,4)+
        dot(d,196+35*m,6,c)+fade(.32+.65*wave(t+(x===185?1.8:0),3.6),line(x===185?77:390,176,x===185?130:554,176,c,4));
    }
    s+=fade(pick?1:.52+.48*a,box(139,247,442,79,PG,14)+maxTop(299,35));
    if(pick)s+=line(376,313,376+142*a,313,V,4);
    return s+foot(pick?'בוחרים את הגבול הגבוה מבין השניים':'שני התנאים צריכים להתקיים יחד');
  }
  if(cut){
    const x=ramp(t,.75,1.47),u=ramp(t,4.02,1.17);
    let s=label(360,39,'מבודדים את הזרם הטבלאי למסלול אחד',29)+
      box(82,57,556,82,P)+I(181,106,'z,Σ',O,40,true)+equal(269,106)+label(324,106,'N',38,G)+
      label(375,106,'×',38)+I(422,106,'z',B,40)+label(470,106,'×',38)+ct(526,106,38)+
      box(76,162,568,167,PB,19)+I(128,257,'z',B,42)+label(190,257,'≥',40)+
      group(36,0,maxTop(217,36))+line(252,240,558,240,C,4);
    s+=fade(.2+.8*x,label(342,300,'N',40,G))+fade(.2+.8*u,label(398,300,'×',40)+ct(452,300,40));
    const focus=t<4?324:526;
    s+=halo(focus,93,25,t,G)+fade(.9,arrow(606,157,606,173+121*(t<4?x:u),G,4,13));
    return s+foot(t<4?'מחלקים במספר הכבלים המקבילים':'מחלקים גם במקדם התיקון המשוקלל');
  }
  const seek=ramp(t,.2,1.15), y=109+136*seek;
  let s=label(360,40,'חוזרים לטבלת ההעמסה',29)+
    box(281,63,409,252,W,12,steel,3)+box(282,65,406,52,P)+
    label(604,101,'שטח חתך',25)+label(410,101,'זרם טבלאי',25)+
    box(285,227,403,52,PG,6)+line(522,68,522,311,steel,3)+
    line(282,117,690,117,steel,2)+line(282,172,690,172,steel,2)+line(282,226,690,226,steel,2)+line(282,280,690,280,steel,2);
  for(let i=0;i<3;i++){
    const Y=126+i*54, w=84+46*i,c=i===2?G:S;
    s+=box(314,Y+9,w,19,c,5)+dot(606,Y+17,7+i*4,'#e2945c','#8a451f',3);
  }
  s+=label(410,307,'סף נדרש',23,O)+line(465,130,465,271,O,4,'6 6')+line(200,y+9,264,y+9,G,4)+arrow(243,y+9,290,y+9,G,4)+
      box(23,y-32,184,80,PG,16)+label(114,y+18,'בחירת שורה',25,G)+fade(seek,halo(606,252,22,t,G));
  return s+foot('הערך הטבלאי צריך להספיק • מאמתים מחדש');
}

export function render(row,t){
  const k=row.scene;
  const art=k.startsWith('mcb')?mcb(k,t):
    k==='colours'||k==='protective'?colours(k,t):
    ['equalPaths','sameZ','split','capacity'].includes(k)?split(k,t):limits(k,t);
  const title=String(row.title||'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 410" role="img" aria-label="'+title+'">'+box(0,0,720,410,W,0)+art+'</svg>';
}
