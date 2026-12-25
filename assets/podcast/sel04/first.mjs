import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,box,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';
import {reading} from './middle.mjs';

const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(html,opacity=1)=>'<g opacity="'+opacity+'">'+html+'</g>';
const chip=(x,y,w,text,c=G,bg=PG)=>box(x,y,w,47,bg)+label(x+w/2,y+32,text,25,c);
const amber='#ffcf69', orange='#e38945', sky='#8ab6db', steel='#a9c0d0';
const polar=(x,y,r,a)=>[x+Math.cos(a)*r,y+Math.sin(a)*r];
function bolt(x,y,s=1){
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'+
    path('M6 -35L-20 5H-4L-10 34L21 -7H5L15 -35Z',O,3,amber)+'</g>';
}
function wheel(x,y,r,t) {
  return dot(x,y,r,PB,B,4)+repeat(12,i=>dot(...polar(x,y,r*.83,i*Math.PI/6),r*.073,orange,O,1.6))+
    dot(x,y,r*.62,W,B,3)+repeat(4,i=>line(x,y,...polar(x,y,r*.48,i*Math.PI/2+t*2.9),B,r*.12))+
    dot(x,y,r*.18,C)+dot(x,y,r*.09,steel);
}
function hall(k,t,elapsed){
  const broken=['spark','stop','shining'].includes(k);
  const turn=broken?17.17+.65*(1-Math.exp(-(elapsed-17.17)/.65)):elapsed;
  const focus=['motor','spark','stop'].includes(k);
  const shine=k==='shining', h=k==='hall'?ramp(t,.55,1.8):1;
  // The belt and eccentric press are on another branch. Only the motor on
  // the right coasts to a stop. The illuminated floor does not blink.
  let g=box(21,10,678,326,'#f1f7fa',17)+line(27,305,693,305,steel,5)+
    path('M42 44V21H678V44M52 21L113 45L176 21L239 45L302 21L365 45L428 21L491 45L554 21L617 45L671 21M42 45H678',steel,4)+
    repeat(4,i=>box(48+160*i,119,138,98,W,3,'#d1e3ee')+line(117+160*i,119,117+160*i,217,'#d1e3ee',3)+line(48+160*i,164,186+160*i,164,'#d1e3ee',3));
  for(const x of [134,356,581]){
    g+=group(path('M'+(x-44)+' 83l-62 219h212l-62 -219Z','none',0,'#ffe5a9'),.36+.34*(shine?wave(t,2.6):0))+
      line(x,45,x,71,S,4)+path('M'+(x-43)+' 82l14 -16h58l14 16Z',C,2,C)+box(x-43,82,86,7,amber,4);
    if(shine)g+=repeat(3,i=>line(x-26+26*i,99,x-31+31*i,109+6*wave(t,2),orange,4));
  }
  g+=box(63,162,98,24,B,5)+box(63,179,22,120,B,1)+box(142,179,19,120,B,1)+
    box(105,184,14,34+26*wave(elapsed,1.8),S,1)+box(90,208+26*wave(elapsed,1.8),44,12,O,2)+box(53,275,119,29,C,5)+box(81,256,64,19,B,3)+
    box(199,244,197,26,C,14)+line(220,272,220,300,S,9)+line(374,272,374,300,S,9)+
    repeat(7,i=>dot(215+27*i,257,9,W)+line(215+27*i,257,...polar(215+27*i,257,6,elapsed*3.5),G,3))+
    repeat(2,i=>{const f=(elapsed*.24+i*.5)%1,x=200+150*f;
      return group(box(x,205,44,39,'#f5be8d',3,O)+box(x+18,205,8,16,'#b45d2b',1),Math.min(1,f*8,(1-f)*8));});
  g+=box(456,283,186,20,C,4)+box(478,257,146,28,B,4)+box(463,153,111,124,B,21,C,2)+
    repeat(6,i=>line(468,166+i*19,546,166+i*19,sky,6))+box(475,130,52,24,B,4,C)+
    wheel(578,215,67,turn);
  if(focus)g+=box(446,121,217,193,'none',22,broken?O:G,3+2*wave(t,2));
  if(k==='spark')g+=group(dot(579,216,48,'#ffe7c4')+bolt(579,216,1.15)+repeat(6,i=>line(...polar(579,216,57,i*Math.PI/3),...polar(579,216,67+10*wave(t),i*Math.PI/3),O,4)),.98-.4*ramp(t,1,2));
  if(k==='stop'||shine)g+=dot(579,216,26,W,O,3)+box(567,204,24,24,O,3);
  if(k==='hall')g+=group(box(22,116,676,193,'#f1f7fa',8),.6*(1-h));
  const a=shine?'התאורה ממשיכה לפעול':broken?'שאר המכונות פועלות':'אולם הייצור';
  const b=k==='spark'?'קצר במנוע':broken?'המנוע מנותק':'המנוע פועל';
  return g+chip(21,346,399,a)+chip(433,346,266,b,broken?O:B,broken?PO:PB);
}
function breaker(x,y,color,lift=0,ring=0){
  const angle=-lift*.66;
  return box(x-58,y-44,116,85,W,13,color,2.8+ring)+line(x-57,y,x-33,y,color,6)+line(x+33,y,x+57,y,color,6)+
    line(x-33,y,...polar(x-33,y,66,angle),color,6)+dot(x-33,y,7,W,color,4)+dot(x+33,y,7,W,color,4);
}
function lamp(x,y,t){
  return dot(x,y,48,'#fff3c7')+repeat(8,i=>line(...polar(x,y,42,i*Math.PI/4),...polar(x,y,51+wave(t,3)*4,i*Math.PI/4),orange,4))+
    dot(x,y,31,'#ffe287',C,3)+path('M'+(x-21)+' '+(y-21)+'l42 42m0 -42l-42 42',C,3);
}
function circuit(k,t){
  const focusMain=['main','why'].includes(k), top=['closed','light'].includes(k),
    bottom=['branch','trip','one','isolate'].includes(k), fault=k==='trace'||k==='why';
  const a=k==='trip'?ramp(t,1.91,.41):k==='isolate'?ramp(t,.9,.38):+['origin','closed','select','one'].includes(k);
  const live=fault||k==='trip'||k==='isolate', down=live||a?O:G;
  const pulse=3*wave(t,1.9), mark=k==='single'||k==='origin';
  let g=box(282,8,423,162,top?PG:P,19)+box(282,183,423,153,bottom?PO:P,19);
  const feed='M78 173H253', upper='M253 173V93H568', lower='M253 173V263H565';
  g+=path(feed,B,6)+path(upper,G,6)+path(lower,a>.5?steel:down,6);
  if(mark||focusMain||fault||top||bottom||a)g+=flow(feed,t,fault?amber:sky,4);
  if(mark||top||k==='select'||a)g+=flow(upper,t,'#9eedd5',4);
  if((mark||bottom||fault)&&a<.5)g+=flow(lower,t,live?amber:'#9eedd5',4,live?106:55);
  g+=dot(44,173,34,W,B,4)+path('M21 173q11 -31 23 0t23 0',B,4)+label(45,240,'מקור',24,S)+
    breaker(164,173,B,0,focusMain?pulse:0)+dot(253,173,7,B)+
    label(161,106,'ראשי',27,B)+breaker(402,93,G,0,top?pulse:0)+label(409,36,'מפסק התאורה',25,G)+
    lamp(606,93,t)+breaker(402,263,down,a,bottom?pulse:0)+label(414,206,'מפסק המנוע',25,down)+
    dot(606,263,40,W,a||live?O:B,4)+label(606,274,'M',34,a||live?O:B);
  if(mark)g+=dot(253,173,12+pulse,'none',V,3)+label(171,282,'פיצול',24,V)+arrow(207,261,246,193,V,3);
  if(live||a>.5)g+=bolt(516,265,.8);
  if(k==='one')g+=box(325,217,155,101,'none',19,V,4)+arrow(253,313,316,274,V,4);
  let msg=({single:'מהמקור דרך המפסק הראשי לשני ענפים',origin:'נקודת פיצול אחת, שני מסלולי הזנה',main:'לפני הפיצול עובר הזרם דרך הראשי',
    light:'המנורה מחוברת בענף העליון',branch:'המנוע מחובר בענף משלו',trace:'זרם הקצר עובר דרך שני מפסקים',why:'הראשי משותף לשני הענפים',one:'מתמקדים במפסק של ענף המנוע'})[k];
  if(!msg)msg=a>.5?'מפסק המנוע פתוח, התאורה פועלת':'קצר בענף המנוע';
  return g+chip(32,349,656,msg,live&&a<.5?O:G,live&&a<.5?PO:PG);
}
function cable(x,y,w,hot){
  return box(x,y-15,w,30,orange,10,O,2)+line(x+11,y-5,x+w-10,y-5,amber,4)+
    box(x+31,y-33,w-75,66,hot?O:B,19,C,2)+box(x+36,y-26,w-86,13,hot?orange:sky,6);
}
const sub=(x,y,key,c=C,n=36)=>label(x-9,y,'I',n,c)+label(x+6,y+5,key,n*.71,c);
const iz=(x,y,c=C)=>label(x-8,y,'I′',36,c)+label(x+13,y+5,'z',25,c);
function feed(k,t) {
  const hot=k==='heat', first=hot||k==='feeder';
  const focus=['rating','capacity','load'].indexOf(k),x=[114,355,600], y=133;
  let g=box(17,23,682,209,'#f6fafc',18);
  if(focus>=0)g+=box(x[focus]-94,40,188,174,focus===1?PG:PB,16);
  g+=line(23,y,550,y,B,6)+flow('M23 133H550',t,sky,4)+breaker(114,y,B)+cable(248,y,216,hot)+wheel(600,y,58,t);
  g+=label(114,73,'מבטח',26,B)+label(355,73,'מוליך',26,hot?O:G)+label(600,59,'עומס',26,B);
  if(hot)g+=repeat(4,i=>path('M'+(308+26*i)+' 177q-11 '+(8+6*wave(t+i*.24))+' 0 17t0 17',O,3));
  if(first){
    g+=arrow(62,260,651,260,B,4)+flow('M65 260H623',t,sky,4);
    return g+chip(36,314,646,hot?'זרם במוליך גורם לחימום':'הזרם עובר דרך המבטח אל העומס',hot?O:B,hot?PO:PB);
  }
  for(const [i,pos] of x.entries()){
    const col=i===1?G:B, selected=focus===i, r=selected?5:2, yy=selected?261-7*ramp(t,0,.48):261;
    if(selected)g+=arrow(pos,202,pos,yy-10,col,3);
    g+=box(pos-99,yy,198,112,selected?(i===1?PG:PB):W,13,col,r)+
      (i===1?iz(pos,yy+47,col):sub(pos,yy+47,i===2?'b':'n',col))+
      label(pos,yy+90,['דירוג המבטח','כושר מתוקן','זרם העבודה'][i],24,col);
  }
  return g;
}
function limits(k,t){
  const left=153,right=565,first=k==='lower',active=first?B:G;
  const from=first?61:k==='upper'?658:357,to=first?268:k==='upper'?452:357,
    x=from+(to-from)*ramp(t,.6,2.6);
  let g=label(360,43,'גודל הזרם באמפר',27)+arrow(46,227,680,227,C,4)+
    box(left,204,right-left,45,PG,0)+flow('M153 227H555',t,'#6cc4a8',4)+
    line(left,183,left,264,B,5)+line(right,183,right,264,G,5)+
    sub(left,308,'b',B)+iz(right,308,G)+label(left,349,'זרם העבודה',25,B)+label(right,349,'כושר המוליך',25,G);
  if(first||k==='upper')g+=arrow(from,174,to,174,active,3);
  g+=line(x,136,x,218,V,5)+dot(x,226,11,V)+box(x-55,79,110,61,'#f2edfb',13,V,3)+sub(x,120,'n',V);
  if(k==='limits')g+=label(358,304,'תחום מתאים',25,G)+box(163,194,393,65,'none',12,G,2+wave(t,1.7)*2);
  else g+=label(360,393,first?'המבטח צריך לשאת את זרם העבודה':'המבטח צריך להגן על המוליך',24,active);
  return g;
}
function gate(t){
  const lift=ramp(t,.1,1.2), x=69+532*ramp(t,.52,3.65);
  return box(26,72,668,120,P,12)+line(36,131,684,131,steel,4,'27 15')+
    box(305,158,43,58,O,6)+line(327,164,...polar(327,164,108,-Math.PI*.5+lift*1.6),O,10)+
    dot(327,164,10,W,O,4)+box(x,104,78,46,B,14)+box(x+44,107,13,40,sky,6)+
    label(505,50,'המחסום נפתח',25,O)+line(46,301,665,301,G,5)+
    flow('M46 301H665',t,'#aae4d0',4)+breaker(326,301,G)+
    label(326,389,'המגעים סגורים והזרם עובר',26,G);
}
function test(k,t){
  const mcb=k!=='adjust', emphasize=k==='check', mark=k==='test';
  const a=ramp(t,.1,1.3);
  let g=box(26,21,310,283,PB,18)+box(384,21,310,283,PG,18)+
    label(181,63,mark?'המבטח':mcb?'מא״ז':'מפסק מתכוונן',27,B)+
    label(539,63,'המוליך',27,G)+breaker(181,145,B)+cable(423,145,232,false)+
    (mark?sub(182,263,'2',B):'')+((emphasize||k==='adjust')?label(360,263,'≤',33,C):'');
  if(!mark)g+=label(139,258,mcb?'1.45 ×':'1.3 ×',33,B)+sub(214,258,'n',B);
  if(emphasize||k==='adjust')g+=label(498,258,'1.45 ×',33,G)+iz(585,258,G);
  else g+=label(541,255,'גבול ההעמסה',25,G);
  g+=box(emphasize?393:35,207,293,77,'none',12,emphasize?G:B,2+3*a)+
    chip(27,338,666,mark?'זרם הבדיקה הגבוה של המבטח':emphasize?'בצד המוליך מקדם הגבול הוא 1.45':'בטבלה קובעים את זרם הבדיקה לפי המבטח',C,P);
  return g;
}

// The red upper layer lengthens more and goes around the outside of the bend.
function strip(x,y,length,bend,width=12){
  const a=x+length*(1-.08*bend), v=bend*length*.37;
  return path('M'+x+' '+y+'h'+length,steel,2,'none','8 7')+
    [0,1].map(i=>path('M'+x+' '+(y+(i-.5)*width)+'Q'+(x+length*.59)+' '+(y+(i-.5)*width)+' '+(a-(i-.5)*width*.7*bend)+' '+(y+v+(i-.5)*width),i?B:O,width)).join('')+
    box(x-17,y-34,30,68,C,5)+dot(x-2,y-19,4,steel)+dot(x-2,y+19,4,steel);
}
function coil(x,y,width,h,move) {
  const p=x+width*.08+width*.39*move, z=x+width*.64;
  return box(x,y-h*.37,width,.74*h,PB,9)+box(p,y-h*.23,width*.52,h*.46,steel,6,S,2)+
    line(p+width*.52,y,p+width*.75,y,S,8)+
    repeat(8,i=>path('M'+(x+width*.12+i*width*.094)+' '+(y-h*.5)+'q-9 0 -9 10v'+(h-20)+'q0 10 9 10',O,5))+
    path('M'+(x+width*.12)+' '+(y-h/2)+'h-34M'+(z+width*.14)+' '+(y+h/2)+'h32',O,5);
}
function pair(k,t) {
  const tr=k==='thermal',mg=k==='fast', caseView=k==='cases';
  const u=ramp(t,.19,1.2),a=tr?(.12+.65*ramp(t,.21,3)):mg?.21:ramp(t,.4,2)*.44;
  const b=mg?ramp(t,1,1):ramp(t,4,.62);
  let g=box(12,28,335,302,PO,20,tr?O:'none',4)+box(373,28,335,302,PB,20,mg?B:'none',4);
  if(caseView)g+=wheel(175,164,70,t*.62)+repeat(3,i=>path('M'+(126+i*45)+' 244q-8 9 0 14t0 13',O,4))+
    line(407,139,665,139,C,5)+line(407,229,665,229,C,5)+line(543,139,543,229,O,5)+
    flow('M407 139H543V229H407',t,orange,5,118)+bolt(543,184,.8);
  else g+=strip(72,157,212,a,10)+coil(410,173,233,104,b)+
    arrow(123,235,260,235,O,3,11)+arrow(456,251,599+36*b,251,B,3,11)+
    label(177,300,'חימום וכיפוף',24,O)+label(540,300,'תנועת ליבה',24,B);
  g+=label(180,76,caseView?'העמסת יתר':'מנגנון תרמי',28,O)+label(540,76,caseView?'קצר':'מנגנון מגנטי',28,B);
  if(k==='housing') g+=group(box(14,19,693,311,P,24,C,4)+box(205,80,310,192,W,14,S)+
    box(244,115,232,116,C,16)+box(242,126,236,48,B,9)+box(242,128,236,12,sky,4)+
    repeat(4,i=>dot(56+606*(i%2),62+215*Math.floor(i/2),12,W,S,3)),1-u);
  return g+chip(28,349,664,caseView?'זרם גבוה יכול להתפתח בשני המצבים':tr?'המנגנון התרמי זקוק לזמן כדי להתחמם':mg?'המנגנון המגנטי מגיב לזרם גבוה דיו':'שתי דרכים לפתוח את אותו מפסק',C,P);
}
function bimetal(k,t){
  const layers=k==='layers',release=k==='release';
  const bend=layers?.08*ramp(t,3,2):release?.66+.34*ramp(t,0,2.29):.09+.57*ramp(t,.65,4.13);
  const close=release?ramp(t,2.32,.43):0;
  let g=box(13,16,694,301,P,18)+label(203,64,'פס דו־מתכתי',28)+
    strip(77,131,297,bend,13)+
    group(repeat(4,i=>path('M'+(122+42*i)+' 220q-9 11 0 21t0 21',O,4)),layers?ramp(t,2.6,1.16):1)+
    path('M316 233H384V250H439V174',S,4,'none','6 5')+
    box(315,233+20*close,67,15,orange,6,O)+
    label(544,64,'מגעי המפסק',28)+
    line(437,133,664,133,steel,4,'5 7')+
    line(441,133,491,133,C,6)+line(600,133,661,133,C,6)+
    line(491,133,...polar(491,133,109,-.52*close),close?O:G,7)+dot(491,133,8,W,C,4)+dot(600,133,8,W,C,4)+
    path('M441 133V176H461L468 161L481 190L494 161L508 190L521 161L531 176H558',S,3)+
    label(553,226,close>.5?'המגעים נפתחו':'מגעים סגורים',25,close>.5?O:G)+
    label(401,298,'נקודת שחרור',24,S)+arrow(377,274,349,254+close*10,S,2.5,9);
  return g+(layers?chip(16,343,331,'מתכת א׳',O,PO)+chip(372,343,332,'מתכת ב׳',B,PB):
    chip(16,343,688,release?'כשהפס מגיע לנצרה, המגעים נפתחים':'ככל שהפס מתחמם הוא מתכופף',O,PO));
}
function magnet(k,t){
  const live=k==='plunger',a=live?ramp(t,1.99,2.5):0,b=live?ramp(t,4.59,.49):0;
  let g=box(17,22,686,306,PB,18)+label(190,71,'סליל',28,O)+label(561,71,'מגעים',28,C)+
    coil(64,169,319,125,a)+line(428,110,428,223,S,6)+line(428,169,483,169,S,4)+
    line(479,169,509,169,C,6)+line(612,169,671,169,C,6)+
    line(509,169,...polar(509,169,103,-.64*b),b?O:G,7)+dot(509,169,8,W,C,4)+dot(612,169,8,W,C,4)+
    arrow(102+97*a,259,252+97*a,259,B,4)+label(179+97*a,300,'ליבה נעה',26,B)+
    label(563,278,b>.45?'נפתחו':'סגורים',28,b>.45?O:G);
  if(!live)g+=group(box(74,128,180,82,'none',12,B,4),ramp(t,1.9,1.1));
  if(live)g+=group(repeat(3,i=>arrow(184+123*a,95+i*74,313+96*a,95+i*74,V,3.5,13)),(1-b)*(.46+.32*wave(t,1.3)));
  return g+chip(27,347,666,live?'כוח מגנטי משחרר את מנגנון הפתיחה':'הליבה יכולה לנוע בתוך הסליל',B,PB);
}
function loop(k,t){
  const high=k==='threshold', low=k==='below';
  const p=low?1:high?0:ramp(t,2.8,2.04);
  const d='M86 115H580V202H86',x=high?597:595-p*287;
  let g=box(24,10,671,246,P,20)+path(d,C,5)+
    line(86,115,86,202,B,5)+dot(86,161,34,W,B,3)+path('M64 161q11 -32 22 0t22 0',B,4)+
    label(86,69,'מקור',24,B)+label(352,64,'עכבת לולאת התקלה',26,C)+
    flow(d,t,O,5,99-61*p)+arrow(214,115,330,115,O,5)+arrow(331,202,205,202,O,5)+bolt(580,158,.95)+
    label(580,69,'קצר',25,O)+label(352,241,'מסלול החזרה',23,S)+
    box(61,308,599,22,PB,9)+box(61,308,x-61,22,O,9)+
    line(474,298,474,353,B,4)+label(474,387,'סף מגנטי',24,B)+
    label(153,294,'זרם התקלה',24,O)+dot(x,319,12,O,W,2);
  if(low||k==='loop')g+=label(306,171,low?'הזרם מתחת לסף':'העכבה מגבילה את הזרם',23,O);
  else g+=label(306,171,'האם הזרם מספיק?',23,V);
  return g;
}
function warm(k,t) {
  const a=ramp(t,2,4.4),f=k==='factors',b=f?.52:.52*a,v=f?1:.5+.5*a;
  return box(16,13,688,161,PB,17)+box(16,193,688,161,PO,17)+
    strip(61,68,235,b,10)+strip(61,240,235,v,10)+
    box(249,155,62,12,S,4)+box(249,327,62,12,S,4)+(f?box(238,317,84,31,'none',9,O,2+2*wave(t,2)):'')+
    label(495,78,'פס קר בתחילה',27,B)+label(495,256,'פס חם בתחילה',27,O)+
    label(495,126,'עדיין רחוק מהנצרה',23,S)+label(495,307,v>.98?'מגיע לנצרה קודם':'קרוב יותר לנצרה',23,O)+
    label(360,392,'משווים באותו זרם יתר',25,C);
}
export function render(row,t){
  const k=row.scene, base=box(0,0,720,410,W,0);
  if(row.page===1){
    const start={hall:0,machines:5.47,motor:11.77,spark:17.17,stop:22.9,shining:27.28}[k];
    return base+(start!==undefined?hall(k,t,start+t):circuit(k,t));
  }
  if(row.page===2){
    if(k==='gate')return base+gate(t);
    if(['lower','upper','limits'].includes(k))return base+limits(k,t);
    if(['test','mcb','check','adjust'].includes(k))return base+test(k,t);
    return base+feed(k,t);
  }
  if(row.page===3){
    if(['cases','housing','pair','thermal','fast'].includes(k))return base+pair(k,t);
    if(['layers','bend','release'].includes(k))return base+bimetal(k,t);
    if(['coil','plunger'].includes(k))return base+magnet(k,t);
    if(['warm','factors'].includes(k))return base+warm(k,t);
    return base+loop(k,t);
  }
  const p=k==='curve'?ramp(t,.24,3.5):1;
  return base+group(reading('axes',0),.35+.65*p)+
    (k==='band'?dot(217,330,11+wave(t)*8,'none',B,2):'');
}
