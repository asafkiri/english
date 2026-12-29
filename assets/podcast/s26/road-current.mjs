// Elapsed cue time is the only animation clock. Seeking directly reproduces each state.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,vec,flow} from './board.mjs';

const ink='#0a1c2d',rail='#28455e',colors=[sky,mint,gold];
const txt=(x,y,v,c=pale,n=28)=>text(x,y,v,c,n);
const title=v=>txt(360,40,v,pale,31);
const note=(v,c=mint)=>box(38,354,644,62,'#112e43',c)+txt(360,395,v,c,29);
const reveal=(t,d,s)=>'<g opacity="'+lerp(t,d,.3)+'">'+s+'</g>';
const lamp=(x,y,c)=>dot(x,y,c,24)+line(x-14,y-14,x+14,y+14,ink,4)+line(x-14,y+14,x+14,y-14,ink,4);
const panel=y=>box(12,y-32,60,62,rail,sky)+txt(42,y+8,'לוח',pale,24);
const dashed='stroke-dasharray="6 7"';

function hose(id,t){
  const running=id==='loss';
  const start=running?0:4.7,k=running?1:lerp(t,start,2.3);
  let s=title('לחץ המים לאורך צינור באורך 300 מטר')+
    line(54,134,54,204,dim,31)+line(22,134,87,134,gold,9)+
    path('M54 203H609Q648 203 648 239',dim,27)+path('M54 203H609Q648 203 648 239',ink,17)+
    line(54,203,54+k*555,203,sky,12)+arrow(59,280,607,280,pale,t,.15,3)+txt(333,317,'300 m');
  for(const [x,h] of [[163,102],[355,69],[547,36]]){
    const level=h*lerp(t,start+(x-50)/360,.7);
    s+=box(x-12,73,24,119,ink,dim,3)+box(x-9,190-level,18,level,sky,'none',2);
  }
  if(k===1)s+=flow('M54 203H609Q648 203 648 239',t,sky);
  const out=lerp(t,running?0:start+2.35,.45);
  for(let i=0;i<4;i++)s+=dot(648,247+82*((t*.9+i/4)%1),sky,4*out);
  return s+note(running?'החיכוך בצינור גורם לירידת לחץ':'גובה המים בעמודות מדגים לחץ',sky);
}

function cable(id,t){
  if(id==='criteria'){
    let s=title('שתי בדיקות לאותו חתך');
    for(const [x,c,label,hint,k] of [[188,mint,'העמסה','כושר נשיאת הזרם',0],[532,gold,'מפל מתח','עד 2% לאורך הקו',2.4]]){
      s+=box(x-150,73,300,152,rail,c)+txt(x,124,label,c,34)+txt(x,181,hint,pale,26)+
        arrow(x,226,360+(x<360?-49:49),318,c,t,k);
    }
    return s+note('החתך הקטן ביותר שעומד בשתי הדרישות');
  }
  if(id==='budget'){
    const k=lerp(t,.35,1.7);
    return title('גבול מפל המתח לכל הדרך')+box(60,115,600,55,rail)+box(60,115,600-12*k,55,mint)+
      box(660-12*k,115,12*k,55,pink,'none',2)+txt(360,153,k===1?'98%':'100%',ink,31)+
      arrow(563,246,653,178,pink,t,.75,4)+reveal(t,1.4,txt(475,274,'2% = 8 V',pink,36))+
      note('בהנחת מתח שלוב של 400 וולט');
  }
  if(id==='drop'){
    const k=lerp(t,.1,2.6);
    return title('מפל מתח לאורך קו שמזין עומס בקצה')+
      panel(142)+line(72,142,630,142,dim,6)+line(72,142,72+558*k,142,sky,7)+
      lamp(630,142,k===1?gold:dim)+txt(348,102,'300 m',sky)+
      line(72,224,630,224,dim,3,dashed)+line(72,224,72+558*k,224+77*k,mint,6)+
      txt(124,206,'מתח בלוח',mint,25)+reveal(t,2.6,txt(514,327,'מתח בקצה',mint,25)+
      arrow(630,224,630,301,pink)+txt(675,274,'ΔU',pink,24))+note('המחשה של ירידת מתח בקו לדוגמה');
  }
  let s=title('בקו התאורה הזרם מתפצל בכל חיבור')+panel(170)+line(72,170,630,170,dim,4)+
    line(630,289,42,289,sky,4)+line(42,289,42,200,sky,4)+txt(38,323,'N',sky);
  for(let i=0;i<3;i++){
    const x=258+i*186,start=i*1.1;
    s+=line(x,170,x,289,dim,4)+line(x-186,170,x-186+186*lerp(t,start,.9),170,mint,13-i*4)+
      dot(x,170,pale,6)+arrow(x,178,x,207,gold,t,start+.9,4)+lamp(x,235,t>start+1.4?gold:dim)+
      txt(x-92,140,['3 A','2 A','1 A'][i],mint)+txt(x+51,245,'1 A',gold,24);
  }
  return s+note('דוגמה בלבד · שלושה פנסים על אותה פאזה');
}

function strip(id,t){
  const first=id==='first',last=id==='last',power=id==='lamp';
  const x=first?101:power?391:652;
  let s=title(id==='feed'?'20 פנסים במרווחים שווים':power?'הספק פעיל לפנס':first?'מהלוח לפנס 1':'מהלוח לפנס 20')+
    panel(211)+line(72,211,652,211,dim,4)+line(72,211,72+(x-72)*lerp(t,0,1.6),211,mint,7);
  for(let i=1;i<=20;i++){
    const u=72+i*29,h=(id==='feed'?52*lerp(t,.18*(i-1),.4):u===x?74:38);
    const c=id==='feed'||x===u?gold:dim;
    s+=line(u,211,u,211-h,c,4)+dot(u,211-h,c,h?8:0);
    if(i%5===0||i===1)s+=txt(u,254,i,c,24);
  }
  s+=txt(x,108,power?'100 W':first?'15 m':last?'300 m':'',gold);
  if(!power)s+=line(72,290,x,290,sky,3)+[72,x].map(u=>line(u,280,u,300,sky,3)).join('');
  return s+note(first?'הפנס הראשון במרחק 15 מטר':last?'כל אורך הקו הוא 300 מטר':power?'20 × 100 W = 2,000 W':'20 × 15 m = 300 m');
}

function supply(id,t){
  const single=id==='uph';
  let s=title(single?'פנס אחד בין פאזה לאפס':'שלוש פאזות ומוליך אפס');
  for(const [i,c] of [...colors,pale].entries()){
    const y=94+76*i;
    s+=txt(45,y+9,i===3?'N':'L'+(i+1),c)+line(90,y,657,y,c,4);
  }
  // The conductor feeding the lamp crosses L2 and L3 without a node.
  const x=494;
  s+=line(x,94,x,322,ink,18)+line(x,94,x,322,sky,5)+dot(x,94,sky)+dot(x,322,pale)+
    lamp(x,208,gold)+txt(590,218,'100 W',gold,24);
  if(single){
    s+=line(279,103,279,313,ink,14)+arrow(279,104,279,313,mint,t,.1,5)+box(206,184,146,54,ink)+txt(279,221,'Uph = ?',mint);
  }else{
    s+=arrow(278,102,278,162,mint,t,.2,5)+txt(180,143,'400 V',mint,32);
  }
  return s+note(single?'מה המתח על פנס אחד?':'400 וולט בין שתי פאזות לפי ההנחה');
}

function powerFactor(id,t){
  if(id==='assume'){
    const deg=-Math.acos(.92)*180/Math.PI;
    return title('הנחת עבודה · הזרם מפגר אחרי המתח')+line(98,153,660,153,dim,2,dashed)+
      vec(122,153,472,0,sky,t,.2)+txt(606,132,'U',sky,32)+
      vec(122,153,399,deg,mint,t,1.25)+txt(516,326,'I',mint,32)+
      reveal(t,2,path('M226 153A104 104 0 0 1 217.68 193.76',gold,4)+txt(319,205,'φ ≈ 23°',gold))+
      note('cos φ = 0.92',gold);
  }
  const driver=id==='driver';
  let s=title(driver?'מה קובע את מקדם ההספק?':'מה אפשר לדעת מהנתון 120 לומן לוואט?')+
    box(40,123,140,95,rail,sky)+txt(110,180,'רשת',sky)+
    arrow(181,170,262,170,sky,t,.1)+box(272,123,182,95,rail,driver?gold:dim)+txt(363,180,'דרייבר',driver?gold:pale)+
    arrow(454,170,566,170,mint,t,.9)+dot(609,170,gold,35)+txt(609,179,'LED',ink,24);
  for(let i=-2;i<=2;i++)s+=reveal(t,1.9,line(609+46*Math.cos(i*.74),170+46*Math.sin(i*.74),609+72*Math.cos(i*.74),170+72*Math.sin(i*.74),gold,5));
  return s+txt(360,297,driver?'בודקים את מפרט הדגם והדרייבר':'120 lm/W × 100 W = 12,000 lm',gold)+
    note(driver?'מקדם ההספק תלוי בגוף התאורה':'יעילות אורית לבדה אינה קובעת מקדם הספק');
}

function phases(id,t){
  const counts=id==='counts';
  let s=title(counts?'בוחרים לפי הפאזה העמוסה':'מחלקים את הפנסים לפי סדר החיבור');
  for(const [j,c] of colors.entries()){
    const y=112+93*j;
    s+=txt(46,y+10,'L'+(j+1),c)+line(91,y,571,y,dim,3);
    for(let i=j+1;i<=20;i+=3){
      const x=101+74*Math.floor((i-1)/3);
      const delay=counts?(i<=18?-.4:1.3*(i-18)):id==='split'?(i-1)*.23:([1,2.65,4.05][i-1]??(5+.08*(i-4)));
      s+=dot(x,y,rail,27)+reveal(t,delay,dot(x,y,c,27)+txt(x,y+9,i,ink,26));
    }
    if(counts)s+=txt(644,y+10,'× '+(j===2||t<1.3*(j+1)?6:7),c,31);
  }
  return s+note(counts?'7 + 7 + 6 = 20':'L1   →   L2   →   L3   →   L1   →   …');
}

function calculator(id,t){
  const voltage=id.startsWith('uph'),close=id==='close-key',result=id==='uph-val'||id==='i-lamp';
  const keys=voltage?['400','÷','√','3','=']:['100','÷','(','230.94','×','0.92',')','='];
  const keysAt=voltage?[2.4,3.25,4,4.7,8]:[0,1.5,2.5,3.95,5.5,6.25,12,14];
  const done=result?(voltage?t>=3.33:true):false;
  const n=result?keys.length-(done?0:1):close?(t<2.7?6:7):keysAt.filter(k=>k<=t).length;
  const limit=voltage?4:close?7:6,step=Math.min(n,result?keys.length:limit);
  let s=title(voltage?'ממתח שלוב למתח מופע':'חישוב הזרם של פנס אחד')+box(34,76,652,117,rail,sky)+
    txt(360,119,keys.slice(0,Math.min(step,keys.length-1)).join(' '),pale,32)+
    txt(360,170,done?voltage?'≈ 230.94 V':'≈ 0.470666 A':close?'סוגרים את המכנה':'',mint,31);
  const width=voltage?[121,91,91,91,91]:[76,54,52,113,55,90,52,58];
  let x=(720-width.reduce((a,b)=>a+b,0)-10*(keys.length-1))/2;
  keys.forEach((key,i)=>{
    const c=i===step-1?gold:i<step?mint:dim;
    s+=box(x,231,width[i],74,i===step-1?gold:rail,c)+txt(x+width[i]/2,278,key,c===gold?ink:c,27);
    x+=width[i]+10;
  });
  return s+note(voltage?'המתח על הפנס הוא מתח המופע':done?'שומרים את התוצאה המלאה להמשך':'מתח המופע ומקדם ההספק יחד במכנה');
}

function current(id,t){
  if(id==='iph'){
    return title('זרם לפנס יחיד')+txt(142,198,'I =',sky,48)+line(240,180,596,180,pale,4)+
      reveal(t,1.3,txt(418,138,'100 W',gold,40))+
      reveal(t,3.85,txt(418,242,'Uph × cos φ',mint,38))+note('ההספק הפעיל חלקי כל המכנה');
  }
  if(id==='unity'||id==='ib-use'){
    const active=id==='ib-use';
    let s=title('שבעה פנסים באותה פאזה');
    for(const [i,pf,a,c] of [[0,'1.00',3.03,sky],[1,'0.92',3.29,mint]]){
      const y=126+i*122;
      s+=txt(140,y,'cos φ = '+pf,c)+box(280,y-26,290,32,rail)+box(280,y-26,a*85*lerp(t,active?0:.4+i,.95),32,c)+txt(640,y,a+' A',c);
      if(active&&i)s+=reveal(t,.9,box(27,y-58,670,97,'none',c));
    }
    return s+note(active?'לבדיקת ההעמסה נשתמש ב־3.29 אמפר':'באותו הספק, מקדם קטן מגדיל את הזרם');
  }
  let s=title('זרם העבודה בפאזה העמוסה')+txt(54,124,'L1',sky)+line(96,115,652,115,sky,5)+
    line(96,255,652,255,pale,4)+txt(54,264,'N');
  for(let j=0;j<7;j++){
    const x=124+84*j,d=id==='seven'?j*.3:0;
    s+=line(x,115,x,255,dim,3)+dot(x,115,sky,6)+dot(x,255,pale,6)+
      reveal(t,d,lamp(x,184,gold)+txt(x,88,1+j*3,gold,24));
  }
  s+=txt(360,315,id==='seven'?'7 × 100 W':'7 × 0.470666 A',gold,32);
  return s+note(id==='ib-val'?'Ib ≈ 3.29 A':'כל פנס מוסיף את הזרם שלו');
}

export function currentScene(id,t=60){
  if(['hose','loss'].includes(id))return hose(id,t);
  if(['analogy','drop','budget','criteria'].includes(id))return cable(id,t);
  if(['feed','lamp','first','last'].includes(id))return strip(id,t);
  if(['supply','uph'].includes(id))return supply(id,t);
  if(['led','driver','assume'].includes(id))return powerFactor(id,t);
  if(['split','cycle','counts'].includes(id))return phases(id,t);
  if(['uph-key','uph-val','lamp-key','close-key','i-lamp'].includes(id))return calculator(id,t);
  if(['iph','seven','ib','ib-val','unity','ib-use'].includes(id))return current(id,t);
  return '';
}
