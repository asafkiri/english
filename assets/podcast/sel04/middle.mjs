import {C,S,B,G,O,V,P,PB,PG,PO,W,box,line,path,dot,label,flow,ramp,wave,arrow} from '../busbars/ink.mjs';

// TT fault loop. The broken line through the soil marks one instant in AC.
export function tt4(t,mode){
  const fault=mode==='fault', earth=mode==='earth', live=fault||earth;
  const a=fault?ramp(t,1.45,1.45):+earth, p=fault?ramp(t,3.6,1.45):+earth, u=earth?ramp(t,0,2.85):0;
  const F='M90 100H468V146L452 151L478 173L461 177L501 205H565V241H595V345H90V206';
  let s=box(26,63,132,210,PB,20)+box(0,302,720,108,'#f4ebe1',0)+
    line(0,302,720,302,'#b9a286',3)+label(92,40,'מקור',27,B)+label(518,40,'גוף המכשיר',27,C)+
    path('M90 100H468V146M90 238H345V221H395V184',C,5)+box(374,70,191,171,'none',14,C,6)+
    box(368,90,12,20,W,0)+box(368,212,12,19,W,0)+line(363,100,388,100,C,5)+line(363,221,388,221,C,5)+dot(90,169,35,W,B,4)+line(90,100,90,134,B,5)+line(90,204,90,238,B,5)+
    path('M65 169q12 -36 25 0t25 0',B,4)+dot(90,100,6)+dot(90,238,6)+
    label(187,88,'L',26,B)+label(187,226,'N',26,B)+
    path('M468 146H395V152',C,4)+box(383,152,24,32,W,1,C,3)+
    path('M565 241H595V345M90 238V345',G,6)+dot(565,241,7,G)+label(635,267,'PE',26,G)+
    label(208,286,'הארקת המקור',23,G)+label(467,286,'אלקטרודת המתקן',23,G);
  for(const x of [90,595])s+=box(x-8,309,16,52,'#ae673f',4,C,2);
  if(!live){
    // Separate earth electrodes, identified in the order of the narration.
    for (const [x,delay] of [[595,0],[90,2.55]]) {
      const k=ramp(t,delay,1.2);
      s+=box(x-20,304,40,62,'none',7,G,2+2*k)+
        dot(x,340+15*(1-k),4+4*k,'#ffce77',C,2);
    }
  }
  if(live){
    const h=wave(t,1.3);
    s+=dot(473,174,35+4*h,'#ffe5bf')+
      path('M468 146L452 151L478 173L461 177L501 205H565',O,5)+
      label(283,174,'תקלה',24,O)+arrow(330,166,363,166,O,2.4,10);
    const length=424+218*a+134*p+505*u+141*ramp(t,2.85,1.5)*earth;
    s+='<path d="'+F+'" fill="none" stroke="'+O+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+length+' 3000"/>';
    s+=arrow(180,100,311,100,O,5,17)+flow('M100 100H463',t,'#ffb45a',3,100);
    if(p>0.6)s+=arrow(595,241,595,298,O,5,16);
    if(earth)s+=flow('M595 345H'+(595-505*u),t,'#f6af62',5,100)+(u>.56?arrow(420,345,336,345,O,4,16):'')+(t>3.2?arrow(90,318,90,254,O,4,16):'');
  }
  return s+label(350,earth?390:362,earth?'החזרה דרך האדמה':'שתי אלקטרודות נפרדות',25,earth?O:G);
}

const T=label,R=ramp,D='#c6d4df',PV='#f0eafb';
const ghost=(k,body)=>'<g opacity="'+k+'">'+body+'</g>';
const badge=(msg,color=G,fill=PG)=>box(18,342,684,57,fill)+T(360,380,msg,26,color);
const pin=(x,y,t,c)=>dot(x,y,14+6*wave(t,2.2),'none',c,2.2)+dot(x,y,8,c,W,2);
const sub=(x,y,s,c=C,n=29)=>T(x,y,'I',n,c).replace('</text>','<tspan dy="6" font-size="21">'+s+'</tspan></text>');
const graph=(pts,color,width=5,dash='none')=>path('M'+pts.map(pair=>pair.join(' ')).join('L'),color,width,'none',dash);
const source=(x,y)=>dot(x,y,31,W,C,4)+path('M'+(x-20)+' '+y+'q10 -33 20 0t20 0',B,4);
const flash=(x,y,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+path('M7 -30L-18 4H-3L-8 30L20 -7H6Z',O,3,'#ffd274')+'</g>';

export function reading(m,t){
  const ax=m==='axes', slope=m==='fall';
  const f=x=>269-232*Math.exp(-(x-130)/127);
  const g=x=>f(x)+37;
  const at=slope?247+175*R(t,.2,2.4):ax?217:247;
  let s=arrow(65,330,65,22,ax?S:V,4)+arrow(65,330,681,330,ax?B:S,4)+
    T(26,49,'t',28,V)+T(591,380,'I / I',29,B).replace('</text>','<tspan dy="5" font-size="20">n</tspan></text>')+T(307,382,'כפולת הזרם הנקוב',25,B);
  const top=Array.from({length:41},(_,j)=>[130+9*j,f(130+9*j)]);
  const low=Array.from({length:41},(_,j)=>[130+9*j,g(130+9*j)]);
  const ribbon=top.concat([[490,120],[548,120],[548,288],[661,296],[661,312],[490,311]],low.reverse());
  s+=path('M'+ribbon.map(p=>p.join(' ')).join('L')+'Z',O,2.5,PO)+
    path('M490 120H548V288L661 296V312L490 311Z',B,2.5,PB)+
    T(354,59,'תחום תרמי',26,O)+arrow(331,81,305,195,O,2.7,11)+T(552,94,'תחום מגנטי',25,B);
  if(ax){
    const k=R(t,1.45,2.7);
    s+=line(70,330,at+30*k,330,B,7)+pin(at+30*k,330,t,B)+T(28,224,'זמן',22,S);
  }else{
    const y=f(at),end=330-(330-y)*(slope?1:R(t,0,.8));
    s+=line(at,330,at,end,V,3,'6 6')+dot(at,330,7,V);
    if(slope)s+=line(247,330,247,f(247),S,2,'4 6')+dot(247,f(247),6,S);
    const vis=slope?1:R(t,.35,.55);
    s+=ghost(vis,line(at,y,65,y,V,2.4,'6 6')+line(at,y+37,65,y+37,V,2.4,'6 6')+line(65,y,65,y+37,V,7)+pin(at,y,t,V)+dot(at,y+37,7,V,W,2)+T(28,y+25,'זמן',23,V));
  }
  return s;
}

function ranges(m,t){
  const pick=['b','c','d'].indexOf(m);
  const xx=n=>102+n*27.8;
  let s=T(371,40,'תחום מגנטי בזרם חילופין',27)+arrow(101,300,690,300,S,3.5);
  for(const n of [3,5,10,20]){
    const x=xx(n);
    s+=line(x,59,x,306,D,2.5,'5 7')+T(x,331,''+n,22,S);
  }
  const yy=[95,172,249];
  const palette=[B,V,G];
  for(let i=0;i<3;i++){
    const c=palette[i],y=yy[i],active=pick===i,fill=[PB,PV,PG][i];
    const n=[3,5,10][i],z=[5,10,20][i], x=xx(n),w=xx(z)-x;
    let body=line(96,y,680,y,D,2)+dot(55,y,25,active?c:fill,c,2.5)+T(55,y+10,'BCD'[i],28,active?W:c);
    const k=pick>=0||m==='compare'?1:R(t,i*.75,.8);
    body+=box(x,y-24,w,48,fill,4,c,3)+T(x+w/2,y+8,n+'–'+z,i?25:23,c);
    const u=active?R(t,.3,2.2):m==='compare'?R(t,.1,1.55):k;
    body+=line(x,y+24,x+w*u,y+24,c,5);
    if(active)body+=line(x,302,x,y+24,c,3)+line(x+w,302,x+w,y+24,c,3)+
       dot(x,300,6,c)+dot(x+w,300,6,c)+dot(x+w*u,y+24,7,c,W,2);
    s+=ghost(pick<0||active?1:.46,body);
  }
  return s+badge(pick>=0?'כפולה של הזרם הנקוב באופיין '+m.toUpperCase():m==='compare'?'בודקים גם את משך ההתנעה':'הסולם מציג כפולות של הזרם הנקוב',pick>=0?palette[pick]:C,pick>=0?[PB,PV,PG][pick]:P);
}

function dial(x,y,q,c){
  let s=dot(x,y,93,W,'#b1c1cb',3);
  for(let j=0;j<=16;j++){
    const a=(-.73+j*.09125)*Math.PI;
    s+=line(x+Math.sin(a)*69,y-Math.cos(a)*69,x+Math.sin(a)*(j%4?76:84),y-Math.cos(a)*(j%4?76:84),c,j%4?2.5:4.5);
  }
  return s+dot(x,y,55,P,c,3)+line(x,y,x+51*Math.sin(q),y-51*Math.cos(q),c,8)+dot(x,y,12,c)+dot(x,y,4,W);
}
function setting(m,t){
  const heat=m==='thermal',mag=m==='magnetic';
  const warn=['double','adjust'].includes(m);
  if(warn){
    const adj=m==='adjust',k=R(t,.3,1.2);
    let s=box(29,59,183,116,PB)+T(120,101,'זרם בסיס',26,B)+sub(120,149,'n',B,34)+
      arrow(217,116,345,116,G,4)+T(281,92,'× x',28,G).replace('</text>','<tspan dy="5" font-size="20">R</tspan></text>')+
      box(355,59,196,116,PG,12,G,3)+T(453,101,'זרם מכוון',26,G)+sub(453,149,'R',G,34);
    s+=dot(220+115*k,116,7,G);
    if(adj)s+=path('M454 175V209H359V250',G,4)+arrow(359,226,359,250,G,4)+
      box(87,257,545,65,P)+sub(151,298,'b')+T(253,298,'≤')+sub(359,298,'R',G)+T(462,298,'≤')+
      T(566,298,'I′',29,B).replace('</text>','<tspan dy="6" font-size="21">z</tspan></text>')+
      ghost(R(t,1,1.1),box(309,259,100,60,'none',8,G,3));
    else s+=ghost(.4+.6*k,arrow(562,116,646,116,O,4)+T(600,92,'× x',25,O).replace('</text>','<tspan dy="5" font-size="20">R</tspan></text>')+
      box(621,196,62,50,PO,8)+path('M646 116H654V192',O,4)+
      line(637,206,667,236,O,6)+line(667,206,637,236,O,6))+
      box(35,231,510,77,PO)+T(290,279,'כפל חוזר באותו מקדם',28,O);
    return s+badge(adj?'בבדיקת ההתאמה משתמשים בכוונון בפועל':'מכפילים במקדם הכוונון פעם אחת',adj?G:O,adj?PG:PO);
  }
  let s=box(33,18,654,308,P,21,'#bdccd4',3)+line(360,39,360,306,D,2.5);
  for(let i=0;i<2;i++){
    const x=i?516:204,c=i?B:O;
    const k=R(t,m==='knobs'?i*1.16:.08,1.46);
    const j=heat&&i||mag&&!i;
    const angle=(m==='knobs'||heat&&!i)?(-1.5+(i?2.13:1.1)*k):i?(mag?-.45+1.08*k:.63):-.4;
    if(m==='base'||m==='coeff'){
      const r=m==='base'?R(t,.4+i*1.25,1.1):1;
      s+=ghost(r,dot(x,169,98,'none',c,3+2*wave(t,2)));
    }
    s+=ghost(j?.36:1,sub(x,61,i?'m':'R',c,33)+dial(x,169,angle,c)+T(x,301,i?'סף מגנטי':'כוונון תרמי',28,c));
  }
  return s+badge(heat?'הגנה בפני העמסת יתר':mag?'סף הפעולה המהירה':m==='base'||m==='coeff'?'מקדם כפול זרם בסיס נותן זרם באמפר':'שתי חוגות ביחידת ההגנה',mag?B:heat?O:G,mag?PB:heat?PO:PG);
}

function breaker(x,y,k,c){
  const q=.66*k;
  return box(x-75,y-53,150,93,c===B?PB:PG,12,c,2.5)+line(x-75,y,x-44,y,c,5)+line(x+44,y,x+75,y,c,5)+
    line(x-44,y,x-44+88*Math.cos(q),y-88*Math.sin(q),c,6)+dot(x-44,y,6,W,c,3)+dot(x+44,y,6,W,c,3);
}
function board(m,t){
  const z=['logic','signal','detect','send','backup','upstream','silent','rapid'].includes(m);
  const up=['upstream','silent','rapid'].includes(m);
  const fault=up||['short','isolate','detect','send','backup'].includes(m);
  const sending=m==='send'||m==='backup';
  const a=m==='rapid'?R(t,3.9,.5):0, b=m==='backup'||m==='isolate'?R(t,.25,.65):0;
  const l=1-a,h=(1-b)*(1-a);
  const x=315;
  const main='M80 175H315',upper='M315 175V88H618',lower='M315 175V263H618';
  let s=path(main,C,4)+path(upper,C,4)+path(lower,C,4);
  s+=ghost(l,flow(main,t,fault&&b<.8?O:B,6)+flow(upper,t,G,5));
  s+=ghost(h,flow(lower,t,fault&&!up?O:B,6));
  s+=source(50,175)+T(195,100,'ראשי',26,B)+breaker(195,175,a,B)+dot(x,175,7)+
    T(462,184,'מפסק הענף',25,G)+breaker(462,263,b,G)+
    T(649,330,'מנוע',25)+dot(649,263,31,W,C,4)+T(649,273,'M',28,C)+
    T(647,32,'תאורה',25)+ghost(l,dot(649,88,45,'#fff0b2'))+dot(649,88,30,a>.9?P:'#ffda67',C,4)+path('M628 67L670 109M628 109L670 67',C,3);
  if(fault){
    const u=up?315:578,v=up?229:263;
    s+=ghost(up?l:1-b,dot(u,v,29+4*wave(t,1.6),'#ffe1c7')+flash(u,v));
  }
  if(z){
    const route='M462 303V355H195V215',firing=m==='send'||m==='backup'&&t<.65;
    s+=path(route,V,3.3,'none','8 7')+arrow(195,244,195,216,V,3.5,12);
    if(firing){
      const q=(t*104)%458;
      s+=dot(q<52?462:q<319?462-(q-52):195,q<52?303+q:q<319?355:674-q,9,V,W,2);
    }
    if(up)s+=line(304,344,326,366,O,5)+line(326,344,304,366,O,5);
    s+=T(357,395,up?'אין אות מהענף':sending?(m==='backup'?'הראשי נשאר לגיבוי':'אות המתנה לראשי'):'קו מידע בין ההגנות',24,V);
  }else s+=badge(m==='short'?'שני מפסקים במסלול התקלה':m==='hall'?'הזנה משותפת, שני ענפים נפרדים':'רק ענף המנוע נותק',m==='short'?O:G,m==='short'?PO:PG);
  return s;
}
function thresholds(m,t){
  if(m==='methods'){
    let s='';
    for(let j=0;j<4;j++){
      const x=20+(j%2)*350,y=j<2?14:208,c=[G,B,O,V][j];
      s+=ghost(.5+.5*R(t,j*.55,.6),box(x,y,328,180,[PG,PB,PO,PV][j])+T(x+164,y+42,['זרם','זמן','אנרגיה','לוגיקה'][j],27,c));
      if(j===0)s+=arrow(x+40,y+111,x+285,y+111,S,3)+line(x+111,y+82,x+111,y+140,G,5)+line(x+242,y+82,x+242,y+140,B,5)+dot(x+178,y+111,8,O);
      if(j===1)s+=dot(x+164,y+107,45,W,c,4)+line(x+164,y+107,x+193,y+126,c,4)+line(x+164,y+107,x+164+35*Math.sin(t),y+107-35*Math.cos(t),c,4);
      if(j===2)s+=path('M'+(x+50)+' '+(y+148)+'q110 -157 222 0',S,3,'none','6 7')+path('M'+(x+50)+' '+(y+148)+'q52 -99 108 0',O,5);
      if(j===3)s+=line(x+69,y+110,x+254,y+110,V,3,'6 5')+dot(x+65,y+110,23,W,V,4)+dot(x+258,y+110,23,W,V,4)+dot(x+88+(t*61)%146,y+110,6,V);
    }
    return s;
  }
  const u=m==='limits'?R(t,.3,3.5):1, v=m==='over'?R(t,.6,1.4):0;
  const at=126+241*u+242*v;
  return source(65,97)+line(96,97,654,97,C,4)+flow('M97 97H642',t,O,6)+breaker(222,97,0,B)+breaker(487,97,0,G)+
    T(222,29,'ראשי',25,B)+T(487,29,'מפסק הענף',25,G)+flash(653,97)+
    arrow(48,253,684,253,C,3)+T(679,285,'I',25)+T(196,211,'סף הענף',26,G)+T(525,211,'סף הראשי',26,B)+
    line(196,224,196,283,G,5)+line(525,224,525,283,B,5)+line(49,253,at,253,O,4)+pin(at,253,t,O)+
    T(364,317,'זרם התקלה',25,O)+badge(v>.65?'שתי ההגנות המהירות עשויות לפעול':u>.35?'בתחום שבין הספים הענף יכול לפעול ראשון':'הגדלת זרם התקלה',v>.65?O:G,v>.65?PO:PG);
}

function delay(m,t){
  const wait=m==='wait',delay=m==='times',marked=m==='gap'||wait;
  const x=342,y1=132,y2=232;
  const y=(q,i)=>y1+100*i+82*(Math.exp(-2.32)-Math.exp(-(q-110)/100))+.085*(q-342);
  let s=arrow(66,315,66,23,S,3.5)+arrow(66,315,685,315,S,3.5)+T(31,43,'t',28)+T(683,298,'I',26);
  for(const i of [0,1]){
    const c=i?G:B;
    s+=graph(Array.from({length:84},(_,j)=>[104+j*6.65,y(104+j*6.65,i)]),c,5)+
      T(531,95+i*101,i?'מפסק הענף':'מפסק ראשי',26,c);
  }
  const k=delay?0:m==='vertical'?R(t,.05,1.97):1;
  const limit=315-k*(315-y1);
  s+=line(x,315,x,limit,O,3,'6 5')+pin(x,315,t,O)+T(214,303,'אותו זרם',23,O);
  for(const i of [0,1]){
    const c=i?G:B,h=i?y2:y1;
    s+=ghost(R(h-limit,-11,11),line(67,h,x,h,c,2,'5 6')+dot(x,h,8,c,W,2));
  }
  if(wait)s+=pin(x,y2,t,G)+ghost(.48+.52*wave(t,2.8),dot(x,y1,14,'none',B,3));
  if(marked)s+=arrow(365,y2,365,y2-100*(wait?1:R(t,.15,1.26)),O,3,12,true)+T(406,188,'Δt',29,O);
  return s+badge(delay?'זמני פעולה בשני מפסקים':wait?'הענף מספיק לסלק את התקלה':marked?'פער זמני הפעולה באותו זרם':'קו אנכי אחד חותך את שתי העקומות');
}
function cable(x,y,r,c,hot=0){
  let s=ghost(hot,dot(x,y,r*1.22,'#ffd3aa'))+dot(x,y,r,C)+dot(x,y,r*.85,c)+
    dot(x,y,r*.64,'#fcf0db')+dot(x,y,r*.59,'#a94e26');
  const ring=(n,dist,size)=>Array.from({length:n},(_,i)=>dot(x+r*dist*Math.cos(2*Math.PI*i/n),y+r*dist*Math.sin(2*Math.PI*i/n),r*size,'#ea9a50','#a54922',.012*r)).join('');
  return s+ring(1,0,.11)+ring(6,.222,.11)+ring(12,.445,.11);
}
function steam(x,y,t,n=3){
  return Array.from({length:n},(_,i)=>{
    const q=(t/1.88+i*.24)%1;
    return ghost(.15+.85*Math.sin(q*Math.PI),path('M'+(x+29*(i-(n-1)/2))+' '+(y-24*q)+'q-13 -10 0 -20t0 -20',O,4));
  }).join('');
}
function damage(m,t){
  const h=m==='damage'?R(t,.2,3.13)*.4:.4+.6*R(t,.2,2.1);
  let s=T(175,42,'מוליך בזמן קצר',28)+cable(175,203,88,B,h)+steam(175,120,t,2)+T(533,44,'משך מעבר הזרם',26,O);
  for(let j=0;j<24;j++){
    const a=2*Math.PI*j/24;
    s+=line(533+81*Math.sin(a),181-81*Math.cos(a),533+93*Math.sin(a),181-93*Math.cos(a),j<17*h?O:D,5);
  }
  const a=2*Math.PI*h*.72;
  return s+line(533,181,533+62*Math.sin(a),181-62*Math.cos(a),O,6)+dot(533,181,9,O)+
    box(360,304,330,18,P,5)+box(360,304,330*h,18,O,5)+badge('ככל שהקצר נמשך החימום גדל',O,PO);
}
function waveGraph(t){
  let s=arrow(65,306,65,30,S,4)+arrow(65,306,675,306,S,4)+T(33,48,'i',27)+T(673,292,'t',27);
  const a=Array.from({length:101},(_,j)=>[65+j*5.78,306-241*Math.sin(Math.PI*j/100)]);
  const b=Array.from({length:101},(_,j)=>[65+j*2.49,306-102*Math.sin(Math.PI*j/100)]);
  const i=Math.round(100*R(t,.23,2.52));
  return s+graph(a,S,3,'7 6')+T(380,40,'זרם קצר צפוי',25,S)+
    graph(b,G,5)+dot(...b[i],8,G,W,2)+dot(...a[Math.round(i*2.49/5.78)],7,S,W,2)+
    T(401,155,'זרם מוגבל',26,G)+arrow(319,164,244,213,G,2.5)+
    T(401,263,'סילוק התקלה',24,G)+arrow(361,271,316,302,G,2.5)+
    badge('הזרם המוגבל נקטע לפני השיא הצפוי');
}
function contacts(x,y,k,arc,t,c){
  const gap=.62*k,X=x-81+162*Math.cos(gap),Y=y-162*Math.sin(gap);
  let s=box(x-143,y-141,286,193,P,18)+
    line(x-139,y,x-81,y,c,9)+line(x+81,y,x+139,y,c,9)+
    line(x-81,y,X,Y,c,11)+dot(x-81,y,12,W,c,5)+dot(x+81,y,10,'#e39151',C,2)+dot(X,Y,10,'#e39151',C,2);
  if(arc&&k>.11){
    const d='M'+X+' '+Y+Array.from({length:6},(_,j)=>'L'+(X+(x+81-X)*(j+1)/7+Math.sin(21*t+j*2.7)*10*k)+' '+(Y+(y-Y)*(j+1)/7)).join('')+'L'+(x+81)+' '+y;
    s+=ghost(.55,path(d,'#ffc44d',21))+path(d,O,7)+path(d,'#fff6c9',3);
  }
  return s;
}
function arcing(m,t){
  const open=m==='arc'?R(t,2.75,.76):1;
  const cut=m==='trip'?R(t,.35,2.29):+(m==='rebound'||m==='return');
  const back=m==='return'?.12+.88*R(t,.08,.96):m==='rebound'?.12*R(t,3.1,3.3):0;
  const left=open*(1-back)*.39, right=open*(.44+.56*cut);
  let s=T(184,43,'מפסק ראשי',27,B)+T(533,43,'מפסק הענף',27,G)+
    contacts(184,216,left,cut<.7,t,B)+contacts(533,216,right,cut<.7,t+.02,G)+
    T(184,314,back>.86?'סגור':cut>.77?'ללא שימוט':open>.25?'מגעים נפרדים':'סגור',25,B)+
    T(533,314,cut>.77?'נשאר פתוח':open>.25?'מגעים נפרדים':'סגור',25,G);
  return s+badge(m==='return'?'הראשי חוזר להוליך':m==='rebound'?'אין די אנרגיה לשימוט בראשי':m==='trip'?'הענף פותח את המעגל':m==='limit'?'מתח הקשת מסייע בהגבלת הזרם':'קשת נוצרת בין המגעים',m==='arc'||m==='limit'?O:G,m==='arc'||m==='limit'?PO:PG);
}
function sheath(m,t){
  if(m==='copper'||m==='cable'){
    const show=m==='copper'?R(t,2.7,2.5):1;
    return T(360,45,'כבל חד־גידי',29)+box(68,136,564,68,'#b35b29',32)+
      box(77,144,535,13,'#ffbe75',6)+box(75,186,531,9,'#8c411d',4)+
      box(76,115,136+253*show,109,B,41)+box(74,91,102+190*show,158,C,62)+(m==='cable'?flow('M478 170H620',t,'#ffd698',4):'')+
      cable(104,170,79,B)+T(287,309,'בידוד',26,B)+arrow(298,279,194+216*show,202,B,3.1,12)+
      T(562,309,'נחושת',26,O)+arrow(562,279,562,208,O,3.1,12)+
      badge(m==='copper'?'ליבה מוליכה עטופה בבידוד':'חומר, בידוד, חתך ושיטת התקנה',C,P);
  }
  let s=line(360,23,360,304,D,2);
  for(let i=0;i<2;i++){
    const x=180+i*360,c=i?G:B;
    const k=m==='same'?R(t,.3,1.7):1;
    const show=m==='rating'||m==='xlpe'||m==='pvc'&&!i;
    const dim=m==='pvc'&&i||m==='xlpe'&&!i;
    let layer=T(x,44,i?'N2XY  ·  XLPE':'NYY  ·  PVC',27,c)+cable(x,150,78,c);
    if(show){
      const level=m==='rating'||m==='xlpe'&&!i?1:R(t,i?2.4:1.06,1.56);
      layer+=box(x-127,250,254,15,P,5)+box(x-127,250,254*level*(i?1:7/9),15,c,5)+
        T(x-65,311,i?'90 °C':'70 °C',27,c)+T(x+58,311,i?'טבלה 90.8':'טבלה 70.8',22,c);
    }else layer+=line(x-46,150,x+46,150,W,4)+T(x,294,'חתך הנחושת',26,C);
    if(m==='rating'){
      const u=R(t,.02,.8);
      layer+=arrow(x-46*u,150,x+46*u,150,W,3,11,true);
    }
    s+=ghost(dim?.48:.64+.36*k,layer);
  }
  return s+badge(m==='same'?'משווים באותו חתך ובאותה שיטת התקנה':'מגבלת הטמפרטורה של המוליך',C,P);
}
function tray(m,t){
  const grouped=m==='groups';
  const x=190,y=201;
  let s=box(28,235,664,34,'#d2dee6',4,S,3)+box(24,185,14,83,'#d2dee6',3,S)+box(682,185,14,83,'#d2dee6',3,S);
  for(let i=0;i<20;i++)s+=box(45+i*32,246,22,11,W,4);
  for(let j=0;j<2;j++){
    const left=x+204*j;
    const yy=y;
    let one='';
    for(let k=0;k<3;k++){
      const xx=left+68*k;
      one+=cable(xx,yy,34,[B,G,V][k],.35)+T(xx,yy+116,'L'+(k+1),22,S);
    }
    const color=grouped?V:B;
    one+=steam(left+68,yy-39,t+j*.4)+path('M'+(left-30)+' 89V78H'+(left+166)+'V89',color,3)+T(left+68,58,'קבוצה '+(j+1),24,color);
    s+=one;
    if(grouped)s+=ghost(R(t,.22+j*.97,.55),box(left-33,26,202,65,'none',7,V,3));
    if(grouped&&j===0)s+=T(82,73,'C₄',32,V);
  }
  if(m==='ambient'){
    const a=R(t,.45,2.27);
    s+=box(60,63,34,126,W,16,B,3)+dot(77,178,20,O)+box(70,123-49*a,14,60+49*a,O,7)+T(80,44,'C₁',27,B);
  }
  return s+badge(m==='ambient'?'טמפרטורת האוויר וסוג הבידוד':grouped?'העמודה נבחרת לפי מספר הקבוצות':'כבלים סמוכים על מגש מחורר',C,P);
}

export function render(row,t){
  const m=row.scene;
  let art;
  if(row.page===4)art=reading(m,t);
  else if(row.page===5)art=ranges(m,t);
  else if(row.page===6||row.page===2)art=setting(m,t);
  else if(row.page===1||row.page===10)art=board(m,t);
  else if(row.page===7)art=thresholds(m,t);
  else if(row.page===8)art=m==='damage'||m==='heat'?damage(m,t):delay(m,t);
  else if(row.page===9)art=m==='wave'?waveGraph(t):arcing(m,t);
  else if(row.page===14)art=sheath(m,t);
  else if(row.page===13)art=tray(m,t);
  else art=tt4(t,m);
  return box(0,0,720,410,W,0)+art;
}
