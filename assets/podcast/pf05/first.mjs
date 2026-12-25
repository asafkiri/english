import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,box,dim,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';

const polar = (x,y,r,a) => [x+r*Math.cos(a),y+r*Math.sin(a)];
const group = (content,opacity) => '<g opacity="'+opacity+'">'+content+'</g>';
const chip = (x,y,w,s,c=G,bg=PG) => box(x,y,w,51,bg,11)+label(x+w/2,y+35,s,26,c);
const many = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const belt = (x,y,t,w=374) => {
  const slots=w<240?2:3, size=w<240?42:62;
  const step=(w-size-2)/slots;
  const legs=[x+33,x+w-33].map(p=>line(p,y+13,p,y+49,S,12)+line(p-17,y+49,p+17,y+49,C,6)).join('');
  return legs+box(x,y-16,w,32,S,16)+many(8,i=>{
    const cx=x+17+i*(w-34)/7;
    return dot(cx,y,10,W)+line(cx,y,...polar(cx,y,7,t*3.2),S,3);
  })+many(slots,i=>{
    const offset=step*((t*.32+i)%slots), a=x+1+offset,b=y-16-size+8;
    const scale=Math.min(1,offset/22,(slots*step-offset)/22);
    return group(box(a,b,size,size-8,'#f5c797',3,'#904b1f',2)+box(a+size/2-6,b,12,size*.32,'#c9783d',1)
      +line(a+9,b+size-22,a+24,b+size-22,O,3)+line(a+9,b+size-16,a+19,b+size-16,O,3),scale);
  });
};
function rotor(x,y,t,r) {
  return dot(x,y,r,PB,B,4)+many(8,i=>dot(...polar(x,y,r*.79,i*Math.PI/4),r*.085,'#f4bd8a',O,1.5))+
    dot(x,y,r*.56,W,B,2)+many(3,i=>line(x,y,...polar(x,y,r*.44,t*2+i*2*Math.PI/3),B,r*.1))+dot(x,y,r*.15,C);
}

function conveyor(k,t) {
  const time=t+(k==='steady'?6.82:0);
  const pulse=wave(t,3);
  return box(22,27,676,289,'#f6fafc',18)+box(177,215,119,16,S,6)+rotor(129,221,time,71)+
    line(129,221,285,221,C,11)+dot(129,221,12,'#9eb3c1',C,3)+belt(260,221,time,381)+
    arrow(293,110,628,110,G,3,13)+flow('M293 110H612',time,'#7ac8ac',4,35)+
    label(462,87,'קצב קבוע',28,G)+label(129,98,'מנוע',29,B)+
    label(209,199,'ציר',23,S)+label(459,300,'מסוע',25,S)+
    (k==='factory'?chip(116,333,488,'המנוע מניע את המסוע',B,PB):
      chip(27,333,300,'מתח קבוע',B,PB)+chip(346,333,347,'עומס מכני קבוע')+
      group(dot(129,221,80,'none',B,4),.12+pulse*.36));
}
function meter(x,y,pos,c,lit,t) {
  const z=(f,r)=>polar(x,y+18,r,Math.PI*(1.13+.74*f));
  return (lit?dot(x,y,82,'none',c,4+wave(t,2.4)*3):'')+
    dot(x,y,72,W,c,4)+many(9,i=>line(...z(i/8,i%2?54:48),...z(i/8,61),S,3))+
    (pos<.994?line(x,y+18,...z(.86,53),S,2.5,'4 4'):'')+
    line(x,y+18,...z(.38+.48*pos,50),c,5)+dot(x,y+18,7,c)+label(x,y+54,'A',25,c);
}
function meters(k,t) {
  const after=['stable','mystery'].includes(k), fed=after||k==='drop'||k==='connect';
  const branch=!['supply','motor'].includes(k);
  const closes=fed?(k==='connect'?ramp(t,0,1.1):1):0;
  const current=after?0:k==='drop'?1-ramp(t,.15,1.75):1;
  const left=k==='supply'||k==='drop'||k==='mystery';
  const right=k==='motor'||k==='stable'||k==='mystery';
  let s=box(252,21,171,321,PG,14)+label(338,60,'לוח ראשי',26,G)+
    line(30,161,638,161,C,5)+label(42,128,'רשת',23,S)+
    flow('M29 161H338',t,G,4,45)+flow('M338 161H627',t,B,4,45)+
    meter(151,161,current,G,left,t)+rotor(649,161,t,44)+label(648,244,'מנוע',23,B);
  if (k!=='supply') s+=meter(520,161,1,B,right,t)+label(520,56,'ליד המנוע',25,B);
  s+=label(151,56,'בכניסה',25,G);
  if(branch) {
    const h=1-closes;
    s+=group(dot(338,161,9,G)+line(338,161,338,189,G,4)+dot(338,189,5,W,G)+
      line(338,189,338-25*h,225-12*h,G,4)+dot(338,225,5,W,G)+line(338,225,338,248,G,4)+
      line(310,248,366,248,G,5)+line(310,261,366,261,G,5)+line(338,261,338,282,G,4)+
      label(338,318,'קבלים',25,G),k==='branch'?.2+.8*ramp(t,.25,2):1);
    if(closes>.94)s+=flow('M338 162V242',t,'#48b295',4,45);
  }
  if(fed) {
    s+=chip(24,277,205,k==='connect'?'זרם הזנה':'זרם קטן',G,PG)+
       chip(450,277,244,k==='drop'?'זרם המנוע':'ללא שינוי',B,PB);
  }
  if(k==='mystery')s+=label(355,387,'מה רואה כל מד?',27,C);
  else if(!fed) s+=label(355,387,branch?'ענף נוסף במקביל למנוע':k==='supply'?'מיקום המד בכניסה ללוח':'זרם המנוע עובר דרך שני המדים',24,S);
  else s+=label(355,387,'השוואה במצב יציב',24,S);
  return s;
}
function addition(k,t) {
  const u=k==='vectors'?1:ramp(t,.5,2.2), v=k==='vectors'?ramp(t,.1,1.9):0;
  const x=80,y=79,X=486,Y=308, H=Y-153*u;
  return line(x,y,668,y,S,2,'8 6')+label(555,58,'כיוון מתח הייחוס',23,S)+
    arrow(x,y,X,Y,V,6,19)+label(233,247,'זרם המנוע',27,V)+
    arrow(X,Y,X,H,G,6,16)+label(600,246,'זרם הקבל',26,G)+
    group(arrow(x,y,X,H,B,6,17)+label(268,60,'זרם ההזנה',25,B),v)+
    dot(x,y,6,C)+chip(37,344,646,k==='vectors'?'החץ המשותף קצר מחץ המנוע':'זרם הקבל מקדים וזרם המנוע מפגר',G,PG);
}

// The phase angle is fixed by the horizontal shift between two equal-period traces.
const cycle=287, shift=48, origin=60, axis=199;
const ordinate=(x,amp,offset)=>axis-amp*Math.sin(2*Math.PI*(x-origin-offset)/cycle);
function sine(amp,offset,end,c) {
  let d='M'+origin+' '+ordinate(origin,amp,offset);
  for(let x=origin+3;x<=end;x+=3)d+='L'+x+' '+ordinate(x,amp,offset).toFixed(1);
  return path(d,c,5);
}
function plot(k,t) {
  const trio=k==='phases';
  const a=origin+cycle/4, b=a+shift;
  const tags=trio?[[156,'L1',B],[354,'L2',O],[551,'L3',G]]:[[245,'מתח',B],[517,'זרם במנוע',O]];
  let s=box(27,68,666,254,'#f6f9fc',14)+tags.map(([p,str,c])=>line(p-111,34,p-69,34,c,6)+label(p+8,43,str,25,c)).join('');
  s+=many(9,i=>line(origin+i*cycle/4,82,origin+i*cycle/4,308,'#d7e4ee',1.5))+
     arrow(origin,axis,683,axis,S,2.5,11)+line(origin,83,origin,307,S,2)+label(665,232,'זמן',22,S);
  if(trio) {
    const cursor=t>=60?273:origin+((t*98+50)%(2*cycle));
    s+=line(cursor,74,cursor,315,S,2.5,'6 5');
    for(const [j,c] of [B,O,G].entries())s+=sine(94,j*cycle/3,origin+2*cycle,c)+dot(cursor,ordinate(cursor,94,j*cycle/3),7,c,W,2);
    return s+chip(54,341,612,'אותו גודל, הפרש של שליש מחזור',B,PB);
  }
  const focus=['lag','angle'].includes(k);
  const graph=k==='scan';
  const traces=k==='traces';
  const stage=k==='voltagePeak'?ramp(t,.8,2.35):k==='currentPeak'||focus?1:0;
  const next=k==='currentPeak'?ramp(t,.48,1.7):focus?1:0;
  const cursor=graph?65+562*ramp(t,.02,3.8):k==='scope'?origin+60+(t>=60?80:(t*91)%500):a-64+64*stage+shift*next;
  const left=traces?.25+.75*ramp(t,0,.85):1,right=traces?.15+.85*ramp(t,1.68,1):1;
  s+=group(sine(89,0,origin+2*cycle,B),left)+group(sine(72,shift,origin+2*cycle,O),right);
  if(focus) {
    for(const off of [0,cycle])s+=line(a+off,84,a+off,307,B,2,'6 5')+
      line(b+off,84,b+off,307,O,2,'6 5')+dot(a+off,axis-89,7,B)+dot(b+off,axis-72,7,O)+
      arrow(a+off,90,b+off,90,G,3,10,true)+group(box(a+off,96,shift,207,G,0),.06+.085*wave(t,3));
    if(k==='angle')s+=dim(a,a+cycle,382,'T',B)+dim(a+cycle,b+cycle,382,'Δt',G)+label(581,364,'φ = 360° × Δt / T',25,G);
    else s+=label(360,373,'אותו הפרש זמנים בכל מחזור',26,G);
  } else {
    if(!traces) s+=line(cursor,81,cursor,313,C,2.5,'7 6')+
      dot(cursor,ordinate(cursor,89,0),8,B,W,2)+dot(cursor,ordinate(cursor,72,shift),8,O,W,2);
    if(k==='currentPeak')s+=dot(a,axis-89,7,B)+line(a,91,a,axis,B,2,'4 4');
    const text={scope:'מתח וזרם בפאזה אחת של הרשת',scan:'משמאל לימין לאורך הזמן',traces:'שני גלים באותו תדר',voltagePeak:'שיא המתח מגיע קודם',currentPeak:'אחריו מגיע שיא הזרם'}[k];
    s+=chip(87,344,546,text,k==='currentPeak'?O:B,k==='currentPeak'?PO:PB);
  }
  return s;
}
function energy(k,t) {
  const exchange=['reactive','exchange'].includes(k);
  const activity=k==='active'||k==='two', inc=wave(t,2.8);
  const x=366,y=193;
  let s=box(21,45,162,295,P,14)+label(102,96,'הרשת',27,C)+
    dot(102,193,43,W,C,3)+path('M72 193q15 -38 30 0t30 0',B,4)+
    line(147,y,x-40,y,S,4)+label(365,91,'מנוע',27,B)+rotor(x,y,t,66)+
    line(433,y,672,y,C,9)+belt(476,y,t,190);
  if(exchange||k==='two'){
    s+=path('M102 238V304H366V262',O,4)+flow('M102 238V304H366V262',inc*3,'#ffc491',4,43)+
       label(253,291,'Q  [var]',28,O)+
       many(3,i=>group(dot(x,y,72+8*i,'none',O,2.4),.15+inc*.65))+
       (Math.sin(2*Math.PI*t/2.8)>0?arrow(259,304,307,304,O,5):arrow(245,304,197,304,O,5));
  }
  if(activity||exchange) {
    s+=arrow(149,y,294,y,B,4)+flow('M148 193H277',t,'#78bbea',4,44)+label(218,172,'P  [W]',26,B);
  }
  if(activity){
    s+=label(575,99,'עבודה בציר',26,B)+
       many(3,i=>path('M'+(488+40*i)+' '+(293-10*inc)+'q-14 -9 0 -18t0 -18',O,3))+label(625,285,'חום',25,O);
  }
  if(k==='reactive'||k==='exchange') {
    s+=label(569,288,'שדה מגנטי',26,O)+arrow(485,277,432,247,O,3,12);
  }
  return s+label(352,383,({active:'המרת אנרגיה לעבודה ולחום',two:'עבודה וחילופי אנרגיה במקביל',reactive:'חילופי אנרגיה עם השדה',exchange:'האנרגיה ההיגבית נאגרת וחוזרת'})[k],26,exchange?O:B);
}
function copper(t) {
  const shift=t>=60?14:22*Math.sin(t*2.6);
  return label(360,57,'תנועת מטענים במוליך',29)+
    box(64,143,591,107,'#f8c695',45,'#a85c30',3)+
    box(89,159,533,10,'#ffe6cb',5)+
    many(8,i=>dot(126+65*i+shift,198,14,B)+line(120+65*i+shift,198,132+65*i+shift,198,W,3))+
    many(6,i=>path('M'+(137+i*87)+' '+(128-wave(t+i*.35,2)*10)+'q-15 -9 0 -18t0 -18',O,4))+
    arrow(167,287,549,287,B,4,13,true)+dot(360+shift*7,287,8,B)+chip(83,338,554,'זרם במוליך גורם להפסדי חום',O,PO);
}
function apparent(t){
  const arrowY=302-209*ramp(t,.2,2.1);
  return box(25,24,310,356,PB,14)+label(180,78,'הספק פעיל',27,B)+label(180,128,'P  [W]',32,B)+
    line(66,189,293,189,S,2)+label(180,257,'הספק היגבי',27,O)+label(180,309,'Q  [var]',32,O)+
    arrow(364,165,559,165,B,5)+arrow(559,165,559,58,O,5)+arrow(364,165,559,58,V,5)+
    label(593,110,'Q',26,O)+label(465,199,'P',26,B)+label(412,93,'S',26,V)+
    dot(364+195*(302-arrowY)/209,165-107*(302-arrowY)/209,7,V,W,2)+
    label(521,267,'הספק מדומה',27,V)+label(521,317,'S  [VA]',32,V);
}
function triangle(k,t) {
  const x=77,y=304,X=525,Y=83;
  const focus=['factor','cos'].includes(k);
  const pyth=['pythagoras','root'].includes(k);
  const a=k==='base'?.03+.97*ramp(t,.14,1.8):1;
  const b=k==='base'?0:k==='height'?.03+.97*ramp(t,.21,1.65):1;
  const hyp=k==='base'||k==='height'||k==='different'?0:k==='diagonal'?.06+.94*ramp(t,.06,1.85):k==='orthogonal'?ramp(t,1,2.2):1;
  const coord=u=>[x+(X-x)*u,y+(Y-y)*u];
  let s=path('M77 304H525V83Z','none',0,'#f6f8fc')+line(x,y,X,y,'#a7bbcb',2,'6 6')+
     line(X,y,X,Y,'#a7bbcb',2,'6 6')+line(x,y,X,Y,'#a7bbcb',2,'6 6');
  s+=arrow(x,y,x+(X-x)*a,y,B,k==='base'||k==='cos'?8:5,17)+
     label(291,340,'P',30,B);
  if(b>0){
    s+=arrow(X,y,X,y+(Y-y)*b,O,k==='height'?8:5,17)+
      label(559,204,'Q',29,O)+label(638,204,'היגבי',26,O)+path('M494 304V273H525',S,2.6);
  }
  if(hyp>0) {
    s+=arrow(x,y,...coord(hyp),V,k==='diagonal'||k==='factor'?8:5,17)+
      label(264,165,'S',30,V)+label(182,165,'מדומה',25,V);
  }
  if(k==='different'||k==='orthogonal'){
    const f=ramp(t,0,1.8);
    s+=dot(x+(X-x)*f,y,7,B,W,2)+dot(X,y+(Y-y)*ramp(t,2,2.4),7,O,W,2);
  } else if(focus) {
    s+=path('M77 304L196 304 A119 119 0 0 0 183.7 251.35Z',G,2.2,PG)+label(225,285,'φ',30,G);
    const u=ramp(t,.04,1.6);
    s+=dot(x+(X-x)*u,y,8,B,W,2)+dot(...coord(ramp(t,1.62,1.43)),8,V,W,2);
  } else if(pyth) {
    const u=k==='root'?ramp(t,0,1):1;
    const h=k==='root'?ramp(t,1.53,1.1):1;
    s+=group(box(178,249,224,41,PB,8)+label(290,280,'P²',28,B),u)+
       group(box(570,225,85,46,PO,8)+label(612,257,'Q²',28,O),h)+
       dot(...coord(ramp(t,.15,1.7)),7,V,W,2);
  } else if(k==='triangle') {
    const u=wave(t,3.6);
    s+=dot(...coord(u),8,V,W,2)+dot(x+(X-x)*u,y,7,B,W,2)+dot(X,y+(Y-y)*u,7,O,W,2);
  }
  const notes={different:'שני רכיבים מאונכים',orthogonal:'מחברים את החצים ראש לזנב',triangle:'בסיס, גובה ויתר',base:'אופקית ימינה',height:'אנכית למעלה',diagonal:'היתר מחבר את שני הקצוות',pythagoras:'ריבוע היתר שווה לסכום ריבועי הניצבים',root:'שורש של הסכום כולו',factor:'הספק פעיל ביחס להספק המדומה',cos:'הניצב הסמוך לזווית חלקי היתר'};
  return s+dot(x,y,6,C)+label(360,48,notes[k],27,focus?G:C)+label(291,381,'הספק פעיל',24,B);
}
function component(k,t) {
  const v=(k==='cable'?ramp(t,.4,4.5):k==='load'?ramp(t,.2,2.65):1);
  const h=200-130*v;
  const rate=k==='lineCurrent'?ramp(t,.2,2.3):1;
  const a=60,b=101,X=390;
  const amperes=Math.hypot(X-a,h), initial=Math.hypot(X-a,200);
  const d=amperes/initial;
  return label(225,49,'רכיבי זרם ההזנה',27)+
    arrow(a,b,X,b,B,5)+label(226,88,'Iₐ',28,B)+
    line(a,b,X,b+200,S,3,'6 7')+line(X,b,X,b+200,S,3,'6 7')+
    arrow(X,b,X,b+h,O,5)+arrow(a,b,X,b+h,V,6)+dot(X,b+h,7,V)+
    label(X+30,b+h/2+8,'Iᵣ',27,O)+label(203,b+.43*h+40,'I',28,V)+
    box(464,28,222,294,P,14)+label(575,69,'זרם הקו',27)+
    label(575,122,'לפני',24,S)+box(485,140,180,25,S,6)+
    label(575,223,'אחרי פיצוי',24,G)+box(485,242,180*d,25,G,6)+
    dot(a+(X-a)*rate,b+h*rate,7,V,W,2)+chip(56,341,608,k==='lineCurrent'?'זרם הקו באמפר, מתח שלוב בוולט':'הרכיב הפעיל נשמר והזרם קטן',G,PG);
}
function heat(k,t) {
  return label(360,44,'הפסדי חום במוליכי המופע',28)+
    many(3,i=>{
      const y=115+89*i;
      const u=k==='three'?ramp(t,.6*i,.66):.75;
      return label(69,y+10,'L'+(i+1),25,S)+line(115,y,604,y,C,4)+
       arrow(136,y,252,y,B,4,16)+flow('M138 '+y+'H223',t,B,7,38)+label(195,y-21,'I',25,B)+
       box(296,y-19,123,38,PO,3,O,3)+label(358,y+10,'R',26,O)+
       group(many(3,j=>path('M'+(326+j*32)+' '+(y-28-wave(t+j*.3,2)*8)+'q-12 -6 0 -12t0 -12',O,3)),.3+.7*u)+
       group(label(640,y+9,'I²R',25,O),.4+.6*u);
    })+chip(83,341,554,k==='three'?'אותו הפסד בכל אחד משלושת המוליכים':'לכל מוליך מופע יש התנגדות',O,PO);
}
export function render(row,seconds) {
  const k=row.scene,t=seconds;
  let body;
  if(k==='factory'||k==='steady')body=conveyor(k,t);
  else if(k==='noSum'||k==='vectors')body=addition(k,t);
  else if(row.page===1)body=meters(k,t);
  else if(k==='copper')body=copper(t);
  else if(k==='apparent')body=apparent(t);
  else if(['two','active','reactive','exchange'].includes(k))body=energy(k,t);
  else if(row.page===2)body=plot(k,t);
  else if(row.page===3)body=triangle(k,t);
  else if(k==='loss'||k==='three')body=heat(k,t);
  else body=component(k,t);
  return box(0,0,720,410,W,0)+body;
}
