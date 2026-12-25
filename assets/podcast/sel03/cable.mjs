import {C,S,B,G,O,V,P,PB,PG,PO,W,box as rect,line,path,dot,label as T,ramp as R,wave,arrow} from '../busbars/ink.mjs';

// All reveals, heat waves and cursors follow elapsed audio time, including after a scrub.
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(s,x=0,y=0,k=1,a=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')" opacity="'+a+'">'+s+'</g>';
const fade=(a,s)=>group(s,0,0,1,a);
const plate=(x,y,w,h,s,c=C,b=P,f=26)=>rect(x-w/2,y-h/2,w,h,b)+T(x,y+f*.34,s,f,c);
const end=(s,c=G,b=PG)=>plate(360,367,656,58,s,c,b,28);
const halo=(x,y,r,t,c=O)=>fade(.22+.55*wave(t,1.8),dot(x,y,r+3*wave(t,1.8),'none',c,4));
const index=(x,y,sub,c=C,f=40,prime=false)=>T(x-f*.12,y,prime?'I′':'I',f,c)+T(x+f*(prime?.47:.30),y+f*.15,sub,.63*f,c);
const ib=(x,y,f=40)=>index(x,y,'b',B,f),iz=(x,y,f=40)=>index(x,y,'z',O,f,true),inn=(x,y,f=40)=>index(x,y,'n',G,f);
const studs=(x,y,r,al=false)=>dot(x,y,r,al?'#566a7e':'#a14a23')+
 many(7,i=>{const a=i*Math.PI/3,d=i?r*.59:0,u=x+d*Math.cos(a),v=y+d*Math.sin(a);
 return dot(u,v,r*.289,al?'#dce6eb':'#ffbd72')+dot(u-r*.064,v-r*.07,.11*r,al?W:'#ffefbe')});
function cable(x,y,r,al=false,one=false,c=al?V:G){
 const h=dot(0,0,100,C)+dot(0,0,86,'#e4edf2')+many(one?1:3,i=>{
   const X=one?0:[0,-39,39][i],Y=one?0:[-45,22,22][i];
   return dot(X,Y,one?76:38,c)+studs(X,Y,one?50:24,al)});
 return group(h,x,y,r/100);
}
const earth=(x,w,y=92,h=225)=>rect(x,y,w,h,'#f7ede2',4)+line(x,y,x+w,y,'#b48860',3)+
 many(Math.floor(w/23),i=>line(x+7+i*23,y+10,x+14+i*23,y+2,'#d9b590',2)+
 dot(x+10+i*23,y+20+((i*97)%(h-30)),2.2,'#d2b491'));
const tray=(x,y,w)=>path('M'+x+' '+(y-55)+'v55h'+w+'v-55','#648398',16)+
 path('M'+x+' '+(y-55)+'v55h'+w+'v-55','#d3e5ed',10)+many(Math.floor(w/29),i=>rect(x+i*29+6,y-4,19,8,W,3));
const spread=(x,y,r,t,w=42,strength=1)=>many(4,i=>{
 const d=(t*.65+i/4)%1;
 return fade(.24*strength*(1-d),dot(x,y,r+w*d,'#ef791d','none'))});
const waves=(x,y,r,t,n=3,l=46)=>many(n,i=>{
 const a=(i-(n-1)/2)*55;
 return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+
 many(2,j=>{const m=(j*.5+t*.75)%1,H=-r-l*m;
 return fade(Math.sin(m*Math.PI),arrow(0,H,0,H-22,O,4,10))})+'</g>'});
function sections(m,t){
 const both=m==='metal'||m==='both',al=m==='pvc',bare=m==='layers';
 if(both)return many(2,i=>{
   const x=190+i*340,c=i?V:G,r=99,b=m==='both',a=R(t,i*1.7,1);
   let s=T(x,46,i?'NAYY':'N2XY',34,c)+cable(x,167,r,!!i)+
     halo(x,122,b?36:24,t+i,c)+T(x,307,i?'אלומיניום':'נחושת',28,i?S:O);
   if(b)s+=plate(x,365,300,58,i?'PVC    70°C':'XLPE    90°C',c,i?'#eee8fa':PG,29);
   else s+=plate(x,365,300,58,i?'Al':'Cu',c,i?'#eee8fa':PG,30);
   return group(s,0,12*(1-a),1,.5+.5*a)})+line(360,40,360,380,'#d9e5eb',2);
 const c=al?V:G;
 let s=cable(195,192,139,al)+T(194,39,bare?'חתך כבל':al?'NAYY':'N2XY',32,c);
 const k=Math.min(2,Math.floor(t/1.3));
 const labels=[bare?'מוליך מתכתי':al?'מוליך אלומיניום':'מוליך נחושת',bare?'בידוד הגיד':al?'בידוד הגיד • PVC':'בידוד הגיד • XLPE',bare?'מעטה חיצוני':'מעטה חיצוני • PVC'];
 for(let j=0;j<3;j++){
   const x=[214,294,275][j],y=[119,222,291][j],Y=[81,184,285][j],col=[al?S:O,c,C][j],a=R(t,j*.84,.94);
   s+=path('M'+x+' '+y+'L356 '+Y+'H406',W,8)+path('M'+x+' '+y+'L356 '+Y+'H406',col,3)+dot(x,y,6,col,W,2)+
    dot(x+(356-x)*a,y+(Y-y)*a,5,col)+plate(548,Y,269,60,labels[j],col,[al?P:PO,al?'#efeaf9':PG,P][j],25);
   if(k===j)s+=halo(x,y,9,t,col);
 }
 return s+(bare?end('מעטה משותף מקיף את שלושת הגידים',C,P):
  plate(485,368,397,55,'טמפרטורת מוליך מרבית',C,P)+plate(151,368,212,55,al?'70°C':'90°C',c,al?'#efeaf9':PG,35));
}
function lookup(t){
 const a=R(t,.3,1.4),b=R(t,.8,1.25),p=t<.95;
 let s=T(172,44,'מגש מחורר',29)+T(523,44,'טבלת העמסה',29)+tray(53,288,242)+
 cable(174,203-53*(1-a),77,false,false,B)+arrow(275,170,345,170,G,4,13)+dot(277+52*wave(t,2.3),170,6,G);
 const X=362,y=75;
 s+=rect(X,y,331,224,W,9,'#cad9e3')+rect(X+1,y+1,329,53,PB,6)+
   T(462,111,'נחושת',27,B)+T(627,111,'חתך',25)+T(409,161,'תלת־מופעי',18,B)+T(514,161,'חד־מופעי',18,S);
 s+=rect(364,180,326,61,PG,2)+rect(364,180,95,61,G,4)+index(409,221,'z',W)+T(626,220,'נבחר',25,G);
 for(const [x,f] of [[461,130],[563,76]])s+=line(x,f,x,299,'#b4cbd8',2);
 for(const h of [130,178,243])s+=line(X,h,692,h,'#b4cbd8',2);
 for(const x of [407,513,624])s+=line(x-14,270,x+14,270,'#b4cbd8',3);
 if(!p)s+=arrow(551,210,548-74*a,210,G,4)+dot(551-76*a,210,6,G)+
   halo(410,210,30,t,B)+fade(b,rect(367,135,89,37,'none',5,B,2));
 return s+end(p?'מזהים את השיטה ואת סוג הבידוד':'קוראים באמפר לפי שורת החתך ועמודת המעגל');
}
function thermometer(x,y,h,u,c){
 const v=18+(h-26)*u;
 return rect(x-14,y,28,h,W,14,S,3)+dot(x,y+h,21,W,S,3)+rect(x-7,y+h-v,14,v+5,c,7)+dot(x,y+h,15,c)+
 many(5,i=>line(x+21,y+i*h/5+5,x+(i%2?29:35),y+i*h/5+5,S,2));
}
function thermal(m,t){
 const hot=m==='hot',cool=m==='cool',a=R(t,0,3.9),heat=m==='heat';
 const r=heat?74+25*a:93,c=hot?O:cool?G:B;
 const s=spread(213,197,r,t,hot?28:58)+cable(213,197,r,false,false,hot&&a>.6?O:G)+
    (hot?halo(213,197,98,t,O):waves(213,197,r,t,5,35))+
    thermometer(461,104,160,hot?.36+.58*a:cool?.59:.28+.35*a,c)+T(556,51,'טמפרטורת המוליך',26,C);
 const pts=hot?'M514 263Q610 251 669 106':cool?'M514 263Q539 166 602 166H669':'M514 263Q540 171 669 138';
 const d=Math.min(1,a/.66),x=hot?514+192*a-37*a*a:cool?514+50*d+38*d*d+67*Math.max(0,(a-.66)/.34):514+52*a+103*a*a,y=hot?263-24*a-133*a*a:cool?166+97*(1-d)**2:263-184*a+59*a*a;
 return s+line(514,280,514,98,S,2)+arrow(514,280,686,280,S,2)+T(600,310,'זמן',23,S)+
 '<path d="'+pts+'" stroke="'+c+'" stroke-width="5" fill="none" pathLength="100" stroke-dasharray="'+(a*100)+' 105"/>'+
 dot(x,y,6,c)+halo(x,y,7,t,c)+end(hot?'פחות חום נפלט מכפי שנוצר':cool?'בקצב פיזור מתאים הטמפרטורה מתייצבת':'חום עובר מהמוליך דרך הבידוד לסביבה',c,hot?PO:cool?PG:PB);
}
function surround(m,t){
 const sun=m==='sun',comp=m==='compare',air=m==='air',grouped=m==='airgroup',cold=m==='soil';
 if(grouped||air){
   let s=plate(188,47,305,53,'טמפרטורת האוויר',B,PB)+plate(530,47,307,53,'סידור הכבלים',V,'#f1ebfa')+
     thermometer(83,117,146,.33+.58*R(t,0,2.4),O)+tray(145,291,168)+
     spread(229,217,64,t)+cable(229,217,64)+waves(229,217,64,t,3,40)+
     tray(393,291,275)+plate(183,366,298,57,'C₁',B,PB,36)+plate(532,366,302,57,'C₄',V,'#f1ebfa',36);
   return s+fade(grouped?1:.48,many(3,j=>{const x=446+j*85,y=240-(grouped?62*(1-R(t,j*.48,1)):0);
     return spread(x,y,41,t,32)+cable(x,y,41)+waves(x,y,41,t,1,39)}));
 }
 if(m==='where'||sun||comp){
   return many(2,j=>{
    const x=185+j*350,z=j||comp,d=comp&&j;
    let s=T(x,45,comp?(j?'התנגדות גבוהה':'התנגדות נמוכה'):j?'בקרקע':'באוויר',29,d?O:C);
    if(z)s+=earth(x-158,316);
    else s+=tray(x-129,292,258);
    if(sun&&!j)s+=dot(80,106,26,'#ffc554')+many(10,i=>{
     const a=i*Math.PI/5+t*.13;
     return line(80+33*Math.cos(a),106+33*Math.sin(a),80+43*Math.cos(a),106+43*Math.sin(a),'#dc9023',4)});
    return s+spread(x,213,68,t,d?26:69)+cable(x,213,68)+waves(x,213,68,t,5,d?12:42)+(d?halo(x,213,73,t):'')
   })+end(comp?'התנגדות גבוהה מקשה על פיזור החום':sun?'קרקע קרה • איך יעבור החום?':'בוחרים מקדמים לפי תנאי ההתקנה');
 }
 const trap=m==='trap',multi=m==='more'||m==='cluster',wide=m==='cluster';
 let s=earth(30,660,83,240)+T(360,48,multi?'כבלים סמוכים בקרקע':cold?'טמפרטורת הקרקע':'התנגדות תרמית סגולית',30,C);
 if(multi){
    const n=wide?5:3;
    let k='',v='';
    for(let j=0;j<n;j++){
      const p=j-(n-1)/2, x=360+p*(wide?127:165),a=!p||wide?1:R(t,p<0?.2:2,1.23),y=207-57*(1-a),r=wide?55:68;
      k+=fade(a,spread(x,y,r,t+p+2,74));
      v+=fade(a,cable(x,y,r)+waves(x,y,r,t+2+p,1,32));
    }
    return s+k+v+end(wide?'חימום הדדי מקשה על הקירור':'כל כבל נוסף פולט חום לסביבה',O,PO);
 }
 const r=75,a=R(t,.5,3.3);
 s+=spread(248,205,r,t,trap?26:58)+cable(248,205,r)+waves(248,205,r,t,5,trap?12:33);
 if(cold)s+=thermometer(481,114,146,.43+.33*a,B)+plate(600,195,108,69,'C₂',B,PB,36);
 else if(trap)s+=halo(248,205,r+9,t)+thermometer(481,114,146,.38+.59*a,O)+T(596,208,'חום מצטבר',24,O);
 else s+=plate(535,169,167,64,'C₃',O,PO,36)+T(535,253,'K·m/W',33,C);
 return s+end(cold?'בוחרים את מקדם הטמפרטורה לקרקע':trap?'ככל שקשה לפזר חום, המוליך עלול להתחמם':'יכולת הקרקע להעביר חום משפיעה על הזרם המותר');
}
function groups(t){
 return many(3,i=>{
  const x=134+226*i,k=R(t,1.24*i,.84),l=i===1;
  let s=earth(x-106,212,91,171)+plate(x,55,144,56,['C₅','C₆','C₇'][i],W,G,32);
  for(let j=-1;j<=1;j+=2) {
    const X=x+51*j;
    if(l)for(const [u,v] of [[0,-24],[-24,18],[24,18]])s+=dot(X+u,180+v,23,W,S,3)+cable(X+u,180+v,15,false,true);
    else s+=(i===2?dot(X,177,46,W,S,4):'')+cable(X,177,i===2?35:44);
  }
  return s+T(x,303,['הטמנה ישירה','כבל חד־גידי','כבל רב־גידי'][i],26)+T(x,335,i?'בכל צינור':'ללא צינור',24,S)+
   rect(x-107,90,214,174,'none',8,G,1+3*k*wave(t-i*.65,2.5))
 })+plate(360,378,528,46,'בוחרים לפי שיטת ההתקנה',G,PG);
}
function correction(m,t){
 const u=R(t,.17,1.8),w=364-(m==='derate'?115*u:114);
 return T(360,45,'השפעת הקיבוץ על הזרם המותר',30)+cable(134,134,48)+many(3,i=>{
 const x=67+i*68;return spread(x,261,32,t,29)+cable(x,261,32)})+
 index(259,144,'z',B,36)+iz(256,273,36)+rect(307,109,364,46,PB)+rect(307,236,364,46,PO)+
 rect(307,109,364,46,B,9)+rect(307,236,w,46,O,9)+line(670,164,670,291,S,2,'6 6')+
 arrow(663,208,308+w,208,O,4)+dot(307+w,259,7,W,O,3)+halo(307+w,259,12,t)+
 end(m==='derate'?'בתנאים אלה הקיבוץ מפחית את הזרם המותר':'זרם טבלאי כפול מקדמי התיקון המתאימים');
}

function lineRule(t,m,y){
 const both=m==='equal',lower=m==='lower',upper=m==='upper',f=m==='load'?0:m==='device'?1:m==='wire'?2:-1;
 const x=both?143+414*wave(t,4.6):lower?143+197*R(t,0,2.6):upper?557-217*R(t,0,2.8):340;
 let s=rect(143,y-16,414,32,PG)+arrow(45,y,673,y,S,3)+line(143,y,557,y,G,7);
 for(const [i,X] of [143,x,557].entries()){
   const c=[B,G,O][i],Y=i===1?y+54:y-42;
   s+=line(X,y+(i===1?28:-28),X,y,c,4)+dot(X,y,11,c,W,3)+[ib,inn,iz][i](X,Y,37);
   if((f===i)||(lower&&i===0)||(upper&&i===2)||i===1&&f<0)s+=halo(X,y,16,t,c);
 }
 return s;
}
function inequality(m,y=88,f=49){
 const light=m==='upper'?1:m==='lower'?-1:0;
 return fade(light===1?.34:1,ib(178,y,f)+T(267,y,'≤',f,C))+inn(352,y,f)+fade(light===-1?.34:1,T(439,y,'≤',f,C)+iz(532,y,f));
}
function chain(m,t){
 const k=['load','device','wire'].indexOf(m),c=[B,G,O];
 let s=lineRule(t,m,k<0?233:253);
 if(k<0)s+=rect(90,21,540,97,P)+inequality(m)+T(143,150,'דרישת העומס',24,B)+T(557,150,'כושר הכבל',24,O)+T(341,323,'מבטח',24,G);
 else{
   for(let j=0;j<3;j++){
    const x=144+j*207,hi=k===j;
    s+=rect(x-92,15,184,116,[PB,PG,PO][j],17,hi?c[j]:'none',4);
    if(j===0)s+=dot(x,72,36,W,B,4)+T(x,85,'M',36,B)+line(x-62,72,x-36,72,B,4)+line(x+36,72,x+62,72,B,4);
    if(j===1)s+=line(x-64,72,x+64,72,G,5)+rect(x-39,49,78,46,'none',3,G,4)+line(x-24,93,x+24,51,G,4);
    if(j===2)s+=cable(x,73,43);
    s+=T(x,168,['עומס','מבטח','כבל'][j],25,c[j]);
   }
  }
 const caption={load:'זרם העבודה מחושב לפי דרישת העומס',device:'זרם נקוב או זרם מכוונן',wire:'כושר ההעמסה לאחר התיקון',range:'תחום הבחירה של המבטח',lower:'גבול תחתון • זרם העבודה',upper:'גבול עליון • הזרם המתמיד המרבי המתוקן',equal:'גם קצות התחום מותרים'};
 return s+end(caption[m],k<0?G:c[k],k<0?PG:[PB,PG,PO][k]);
}
const condition=(y,f=43)=>index(220,y,'2',B,f)+T(290,y,'≤',f,C)+T(388,y,'1.45 ×',f,C)+iz(489,y,f);
function pair(m,t){
 const done=m==='verify';
 return many(2,i=>{
  const y=27+i*161,a=R(t,.2+i*1.7,1),c=i?V:G;
  const b=T(354,y+37,i?'זרם הבדיקה הגבוה':'תחום הבחירה של המבטח',27,c);
  const l=done&&a>.5?path('M59 '+(y+72)+'l12 13 23 -28',G,7):T(77,y+82,String(i+1),32,c);
  return rect(31,y,658,143,i?'#f3effb':PG,18)+b+
   (i?condition(y+104,40):inequality('',y+104,40))+dot(77,y+72,31,W,c,2)+l+halo(77,y+72,31,t+i,c)+
   line(174,y+128,174+372*a,y+128,c,4);
 })+end(done?'שני התנאים צריכים להתקיים יחד':'הגנה מפני העמסת יתר',C,P);
}
function check(m,t){
 const f=m==='test',g=m==='second',a=R(t,.12,2.48),x=f?210+135*a:g?365:365+61*a;
 return rect(58,28,604,95,P)+condition(91,50)+
  T(309,167,'זרם הבדיקה הגבוה',26,B)+index(x,213,'2',B,34)+
  rect(52,228,485,36,PB)+arrow(52,246,673,246,S,3)+
  line(537,195,537,284,O,5)+dot(x,246,11,B,W,2)+halo(x,246,14,t,B)+
  T(499,180,'1.45 ×',28,O)+iz(574,180,29)+T(537,312,'גבול עליון',24,O)+
  (m==='bound'?halo(537,246,14,t,O):'')+end(f?'זרם המחייב פעולה בזמן שנקבע':g?'בודקים גם את תגובת המבטח בעומס יתר':'זרם הבדיקה לא יעלה על הגבול',B,PB);
}
function ratios(m,t){
 const fuse=m==='other'||m==='bands',lo=m==='bands',focus=m==='mcb'||m==='same';
 let s=T(204,43,'סוג המבטח',26)+index(509,40,'2',C,30)+T(540,42,'/',32)+inn(572,40,30);
 for(let i=0;i<4;i++){
   const n=[1.3,1.45,1.6,1.75][i],c=[G,B,V,O][i],y=89+70*i,k=R(t,.22*i,1.02);
   const active=focus?i===1:lo?i===3:fuse?i>=2:true,w=n*152*(.69+.31*k);
   let h=rect(40,y-31,268,62,active?[PG,PB,'#f3effb',PO][i]:P,9)+T(174,y+(i>1?-7:9),['מפסק מתכוונן','מא״ז','נתיך','נתיך'][i],25,c);
   if(i===2)h+=inn(135,y+22,22)+T(191,y+23,'> 25 A',20,C);
   if(i===3)h+=T(119,y+23,'10 A <',20,C)+inn(163,y+22,22)+T(218,y+23,'≤ 25 A',20,C);
   h+=rect(330,y-21,268,42,P,6)+rect(330,y-21,w,42,c,6)+T(646,y+10,n.toFixed(2),28,c);
   if(active)h+=dot(329+w,y,4+2*wave(t-i*.3),W,c,2);
   s+=fade(active?1:.5,h);
 }
 s+=line(330,58,330,333,S,3)+line(550.4,58,550.4,333,B,2,'5 7');
 return s+end(lo?'בודקים לאיזה תחום שייך הזרם הנקוב':m==='same'?'במא״ז שני המקדמים שווים':focus?'במא״ז המקדם הוא 1.45':fuse?'בנתיכים אלה המקדם גדול יותר':'מקדם שונה לכל סוג מבטח',fuse?V:B,fuse?'#f3effb':PB);
}
function substitution(m,t){
 const diff=m==='unequal',a=R(t,.12,1),z=m==='cancel'||m==='reduced',b=m==='reduced'?1:m==='cancel'?a:0;
 const q=m==='sub'?a:1,L=diff?'1.60':'1.45',c=diff?V:B;
 let s=rect(44,12,632,72,P)+condition(59,38)+index(270,130,'2',B,33)+T(315,130,'=',33)+T(394,130,L+' ×',33,c)+inn(473,130,33);
 if(m==='lhs'||m==='sub')s+=rect(70,170,240,75,PB);
 if(m==='rhs')s+=rect(402,170,246,75,PO);
 s+=(q<.3?index(214,222,'2',B,42):fade(.4+.6*q,T(161,222,L+' ×',41,c)+inn(265,222,42)))+
    T(356,222,'≤',42)+T(489,222,'1.45 ×',41,O)+iz(595,222,42);
 if(m==='sub')s+=arrow(227,81,227,95+69*a,B,3);
 if(m==='lhs'||m==='rhs'){
    const x=m==='lhs'?97:422;
    s+=line(x,239,x+193*a,239,x===97?B:O,4)+dot(x+193*wave(t,2),239,5,x===97?B:O);
 }
 if(z){
   for(const x of [117,445])s+=line(x,236,x+83*b,236-54*b,V,4)+
      fade(1-b,T(x+58,269,'÷ 1.45',25,V));
   s+=fade(b,inn(267,305,41)+T(354,305,'≤',41)+iz(441,305,41))+halo(354,292,29,t,G);
 }else if(diff){
   const u=R(t,.05,1.6);
   s+=rect(99,266,179,19,P)+rect(99,266,179*u,19,V,4)+rect(424,266,179,19,P)+rect(424,266,162*u,19,O,4)+
     T(354,290,'≠',38,V)+halo(354,279,23,t,V);
 }else s+=fade(.5+.5*wave(t,2),arrow(360,249,360,306,G,4));
 return s+end({lhs:'בצד המבטח • הזרם הנקוב',rhs:'בצד הכבל • הזרם המתוקן',sub:'מציבים את זרם הבדיקה של המא״ז',cancel:'מחלקים בשני האגפים במספר חיובי',reduced:'עדיין בודקים גם את דרישת העומס',unequal:'לנתיך מעל 25 אמפר המקדמים שונים'}[m],diff?V:G,diff?'#f3effb':PG);
}
function parallel(t) {
 let s='';
 for (let i=0;i<2;i++) {
   const x=i?529:190,c=i?G:B;
   s+=rect(x-158,22,316,294,i?PG:PB,19)+T(x,68,i?'כבלים במקביל':'מעגלים נפרדים',27,c);
   if(i) s+=line(x-110,125,x-110,259,c,9)+line(x+110,125,x+110,259,c,9);
   for(let j=0;j<3;j++){
     const y=132+60*j;
     s+=line(x-110,y,x+110,y,S,14)+line(x-110,y,x+110,y,'#efaa74',6);
     for(const dx of [-110,110]) s+=dot(x+dx,y,10,W,c,5);
     for(let a=0;a<3;a++)s+=dot(x-86+((t*(i?62:30+j*28)+a*58)%174),y,5,c);
   }
 }
 return s+end('רק מימין שני קצות המסלולים משותפים');
}
export function render(row,t){
 const m=row.scene;
 let s;
 if(m==='parallel')s=parallel(t);
 else if(row.page===19)s=sections(m,t);
 else if(m==='pick')s=lookup(t);
 else if(['cool','hot','heat'].includes(m))s=thermal(m,t);
 else if(m==='direct')s=T(360,49,'שיטה ל״א · הטמנה ישירה באדמה',29,C)+earth(35,650,80,240)+
   many(2,i=>{const x=225+270*i;return spread(x,200,72,t,36)+cable(x,200,72)+waves(x,200,72,t,4,30)})+
   end('כבל במגע עם הקרקע ללא צינור');
 else if(m==='groups')s=groups(t);
 else if(m==='correct'||m==='derate')s=correction(m,t);
 else if(row.page===15||row.page===16)s=surround(m,t);
 else if(m==='twochecks'||m==='verify')s=pair(m,t);
 else if(['second','test','bound'].includes(m))s=check(m,t);
 else if(row.page===17)s=chain(m,t);
 else if(['mcb','same','fuse','other','bands','why'].includes(m))s=ratios(m,t);
 else s=substitution(m,t);
 return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+row.title.replaceAll('&','&amp;').replaceAll('"','&quot;')+'" viewBox="0 0 720 410">'+rect(0,0,720,410,W,0)+s+'</svg>';
}
