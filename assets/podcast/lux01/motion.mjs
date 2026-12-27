// No flashing: graphs and a slow mechanical model show the timing relationship.
// All angles, traces, and the cursor are derived from the same media clock.
import {ink,teal,blue,amber,red,lineBlue,sun,many,fade,eased,path,dot,box,label,group} from './drawing.mjs';
const orange='#ff8510', white='#fff', mist='#d9e9f5', tau=Math.PI*2;
const turn=(a,s)=>'<g transform="rotate('+a+')">'+s+'</g>';
const dash='stroke-dasharray="7 7"';
const pulse=x=>.08+.88*Math.cos(Math.PI*x)**8;
// The average of cos^8 over one cycle is 70/256. Both plots use the same axes.
const average=.08+.88*70/256;
const cursor=(x,y,h,c=teal)=>path('M'+x+' '+y+'v'+h,c,3);
function plot(x,y,w,h,signal,c,phase,periods=2,shade=false,mean=false){
  const length=48*periods;
  const curve=many(length+1,i=>(i?'L':'M')+(x+i*w/length).toFixed(1)+' '+(y-h*signal(i/48)).toFixed(1));
  const px=x+w*(phase%periods)/periods,py=y-h*signal(phase%periods);
  return path('M'+x+' '+(y-h)+'V'+y+'h'+w,lineBlue,2)+
    (shade?path(curve+'V'+y+'H'+x+'Z','none',0,c+'24'):'')+
    (mean?path('M'+x+' '+(y-average*h)+'h'+w,ink,2,'none',dash):'')+
    path(curve,c,4)+cursor(px,y-h-4,h+8,ink)+dot(px,py,7,c,white,2);
}
function wheel(x,y,r,angle,trail=0){
  const spoke=path('M-9 -19L-14 -87L14 -87L9 -19Z','#6e91ad',2,'#9fbed4')+dot(0,-58,4,white);
  // The orange arc is a motion trail, not a change of lamp brightness.
  const tail=trail?many(14,i=>turn(-4*i,fade((1-i/14)*.7,dot(0,-75,11,orange)))):'';
  const face=dot(0,0,97,'#edf5fc',ink,8)+dot(0,0,84,'none',lineBlue,4)+
    many(6,i=>turn(i*60,spoke))+dot(0,0,24,ink,white,3)+dot(0,0,9,lineBlue)+
    tail+dot(0,-75,15,orange,white,4);
  return group(x,y,turn(angle,face),r/101);
}
function rotateArrow(x,y,r){
  return group(x,y,path('M-81 -78A112 112 0 0 1 110 -24M91 -34L110 -24L113 -45',teal,5),r/100);
}
function pair(mode,p){
  const slow=mode==='slow', compare=['compare','mean','trail'].includes(mode);
  const left=compare?360*p:slow?12*p:0, right=compare?0:360*p;
  const ml=compare?'אור יציב':'מה שנדמה לעין',mr=compare?'אור פועם':'התנועה בפועל';
  let s=box(20,12,333,337,white)+box(367,12,333,337,white)+
    label(186,48,ml,compare?teal:blue,28)+label(534,48,mr,compare?blue:teal,28)+
    wheel(186,155,90,left,mode==='trail')+wheel(534,155,90,right);
  if(compare){
    s+=plot(46,332,280,69,()=>average,teal,p,2,true,true)+
       plot(394,332,280,69,pulse,blue,p,2,true,true);
    return s+label(360,391,mode==='mean'?'שטח שווה מתחת לכל גרף':'אותו ממוצע לאורך הזמן • אותה מהירות',ink,26);
  }
  return s+rotateArrow(534,155,90)+
    label(186,305,slow?'תנועה איטית לכאורה':'עצירה לכאורה',red,26)+
    label(534,305,'סיבוב רצוף',teal,26)+label(360,389,'הגלגל ממשיך להסתובב',ink,27);
}
function samples(mode,p){
  if(mode==='trace'){
    return label(360,39,'סיבוב שלם בין שיאי האור',ink,28)+
      wheel(534,208,112,p*360)+rotateArrow(534,208,112)+label(534,373,'הגלגל בפועל',teal)+
      plot(48,278,323,154,pulse,blue,p,1,true)+
      label(49,102,'שיא',blue,23)+label(370,102,'שיא',blue,23)+label(206,336,'אור לאורך הזמן',blue)+
      path('M55 80H362m-14 -10 14 10 -14 10',ink,3)+label(209,103,'סיבוב אחד',ink,23);
  }
  let s=label(80,66,'מיקום',ink,24)+label(80,96,'בפועל',ink,24)+
    label(80,184,'עוצמת',blue,24)+label(80,215,'האור',blue,24)+label(80,289,'ברגעי',teal,24)+label(80,318,'שיא',teal,24);
  for(let j=0;j<5;j++){
    const x=201+111*j;
    s+=wheel(x,72,44,j*180);
    if(j%2===0)s+=path('M'+x+' 119V254',amber,2,'none',dash)+wheel(x,302,45,0);
    else if(mode==='samples')s+=dot(x,104,16,'none',red,3)+path('M'+x+' 124v96',red,2,'none',dash);
  }
  const px=201+(p%2)*222;
  return s+plot(201,227,444,79,pulse,blue,p,2,true)+
    path('M'+px+' 8v16l-9 -10m9 10 9 -10',teal,4)+
    label(390,390,mode==='photos'?'שלושה שיאים, אותו מיקום':'בתחתית הסיבוב האור חלש',mode==='photos'?teal:red,25);
}
function driver(mode,p,t){
  const dim=mode==='dim',buffer=mode==='buffer', shift=mode==='phase';
  const stable=mode==='stable',smooth=mode==='smooth'||stable;
  let q=stable?1:mode==='smooth'?eased(t,3.5,.15):0;
  const load=1-.62*eased(t,2.4,.25);
  const input=x=>pulse(x)*(1-q)+q*(.62+.018*Math.cos(tau*x));
  const unsteady=x=>.68*load+(1-load)*.40*Math.cos(tau*x);
  const controlled=x=>.68*load+.012*Math.cos(tau*x);
  let first=dim?unsteady:input,second=dim?controlled:input;
  let a='זרם בלדים', b='האור המופק', c=blue,d=amber;
  let caption=smooth?'דרייבר מווסת מצמצם תנודות':'האור עוקב אחרי הזרם';
  let panel=box(449,41,246,323,white);
  if(shift){
    const old=x=>.5+.4*Math.cos(tau*x);
    return label(360,39,'שינוי מופע • דוגמה עקרונית',ink,28)+
      many(3,i=>label(99,106+101*i,['מקור א׳','מקור ב׳','סכום האור'][i],[blue,amber,teal][i],25)+
        plot(203,131+101*i,465,69,[old,x=>old(x+.5),x=>old(x)+old(x+.5)][i],[blue,amber,teal][i],p))+
      label(360,388,'המחשה למערכת פלואורסצנט ותיקה',ink,24);
  }
  if(dim){
    a='תנודות בעמעום'; b='ויסות יציב יותר'; d=teal;
    panel+=label(572,90,'עמעם',ink,30)+path('M490 176H655',lineBlue,12)+
      path('M490 176h'+(165*load),teal,12)+dot(490+165*load,176,17,white,teal,6)+
      label(570,140,'עוצמה מבוקשת',ink,22)+label(490,219,'−',ink,28)+label(653,219,'+',ink,28)+
      label(572,273,'אותו כיוון עמעם',blue,23)+label(572,313,'תגובות שונות',teal,24);
    caption='בודקים גוף, דרייבר ועמעם יחד';
  }else if(buffer){
    a='לפני החלקה';b='אחרי החלקה'; d=teal;
    second=x=>.66+.078*Math.cos(tau*x);
    const level=.5+.33*Math.cos(tau*p);
    panel+=label(572,89,'אגירת אנרגיה',ink,26)+
      box(510,126,124,152,mist,ink,8)+box(519,269-134*level,106,134*level,teal,'none',4)+
      many(4,i=>path('M520 '+(162+29*i)+'H624',white,3))+
      label(572,326,Math.sin(tau*p)<0?'טעינת הקבל':'פריקת הקבל',teal,25);
    caption='עיקרון פעולה בתוך דרייבר מתאים';
  }else{
    c=smooth?teal:blue; d=smooth?teal:amber;
    panel+=label(573,88,'דרייבר',ink,28)+box(495,112,155,75,ink)+
      path('M511 150q15 -30 30 0t30 0m16 0h47',sun,4)+
      path('M571 189V254m-11 -11 11 11 11 -11',teal,5)+dot(571,190+57*(p%1),7,blue,white,2)+
      box(490,270,163,34,ink)+many(4,j=>box(502+38*j,279,25,22,sun,'none',4))+
      label(571,342,'לוח לדים',ink,24);
  }
  return panel+label(228,50,a,c,26)+plot(42,164,371,92,first,c,p,3,true)+
    label(228,225,b,d,26)+plot(42,339,371,92,second,d,p,3,true)+label(360,393,caption,ink,25);
}
function guard(lock,p,t){
  const q=eased(t,1.4), cx=196;
  const metal=box(32,42,328,320,'none',teal)+
    many(9,j=>path('M'+(56+35*j)+' 49V355',teal,4))+many(5,j=>path('M39 '+(74+63*j)+'H353',teal,4));
  const stop=path('M-31 -68H31L68 -31V31L31 68H-31L-68 31V-31Z',white,5,red)+
    label(0,10,'סכנה',white,31);
  // A guard remains in place throughout. A lock represents energy isolation.
  const padlock=path('M-36 -5V-29a36 36 0 0 1 72 0V-5',ink,13)+
    box(-60,-7,120,81,sun,ink,8)+dot(0,24,11,ink)+path('M0 24V50',ink,9);
  return wheel(cx,203,133,lock?0:p*360)+fade(.45+.4*q,metal)+
    group(538,116,lock?padlock:stop,.88+.12*q)+
    label(538,239,lock?'לפני טיפול':'נראה עומד?',ink,29)+
    label(538,292,lock?'עצירה ובידוד אנרגיות':'שומרים מרחק',lock?teal:red,26)+
    label(538,337,lock?'מניעת הפעלה מחדש':'משאירים מיגון',ink,24)+
    label(360,398,lock?'גורם מוסמך מוודא מצב בטוח לפי הנוהל':'מראה עיניים אינו אישור עצירה',ink,24);
}
function finish(p){
  return box(14,12,334,330,white)+box(366,12,340,330,white)+label(536,56,'לאן מגיע האור?',ink,27)+
    path('M630 275V110H556',ink,12)+path('M556 108L422 275H570Z','none',0,'#ffe4a6')+
    path('M427 275H655',ink,6)+path('M556 108L463 275',amber,4)+path('M556 108V275',blue,3,'none',dash)+
    box(522,95,69,22,ink)+dot(556-93*(p%1),108+167*(p%1),7,amber)+dot(463,275,10,teal)+
    label(536,317,'הארה בנקודה',teal,24)+label(181,56,'מתי מגיע האור?',ink,27)+
    wheel(181,157,78,360*p,1)+plot(46,282,270,39,x=>.48+.05*Math.cos(tau*x),teal,p)+
    label(181,317,'אור יציב גם בעמעום',teal,24)+label(360,388,'דרייבר מתאים • בדיקה בעמעום • מיגון',ink,26);
}
export function animate(mode,t,clock){
  const p=clock/2.85;
  if(mode==='finish')return finish(p);
  if(mode==='verify'){
    const checks=['עצירה מלאה','בידוד אנרגיות','מניעת הפעלה','בדיקת מצב בטוח'];
    return label(360,49,'לפני טיפול • לפי נוהל המכונה',ink,28)+
      wheel(170,220,122,0)+many(4,j=>{
        const q=eased(t,.68,j*.8), y=81+75*j;
        return box(338,y,352,65,white)+label(489,y+41,checks[j],ink,25)+
          dot(646,y+32,19,'#def7ee',teal,2)+
          path('M635 '+(y+32)+'l7 8 16 -17',teal,5,'none','stroke-dasharray="42" stroke-dashoffset="'+42*(1-q)+'"');
      });
  }
  if(mode==='guard'||mode==='lock')return guard(mode==='lock',p,t);
  if(['slow','illusion','compare','mean','trail'].includes(mode))return pair(mode,p);
  if(['trace','samples','photos'].includes(mode))return samples(mode,p);
  if(mode==='turn'||mode==='mark')return wheel(360,198,139,360*p)+rotateArrow(360,198,139)+
    label(360,391,mode==='mark'?'איפה הנקודה הכתומה בכל רגע?':'תנועה אמיתית • הילוך איטי',ink,28);
  return driver(mode,p,t);
}
