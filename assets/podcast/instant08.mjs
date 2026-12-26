// One ideal series RL example throughout this passage. Time x is in periods.
// Current is relative to the sinusoidal peak. alpha=0°, impedance angle=80°.
import {C,S,B,G,O,V,P,PB,PG,PO,W,box,dot,label,path,line,arrow,ramp} from './busbars/ink.mjs';

const angle=80*Math.PI/180;
export const omega=2*Math.PI;
export const periodic=x=>Math.sin(omega*x-angle);
const residual=x=>Math.exp(-omega*x/Math.tan(angle));
export const transient=x=>Math.sin(angle)*residual(x);
export const total=x=>periodic(x)+transient(x);

// Locate the maximum of the *sum*, before the sinusoid reaches its own peak.
function firstPeak(){
 let left=.25,right=.5;
 for(let i=0;i<32;i++){
   const x=(left+right)/2;
   if(Math.cos(omega*x-angle)>transient(x)/Math.tan(angle))left=x;
   else right=x;
 }
 return (left+right)/2;
}
export const peak=firstPeak();

const fade=(opacity,art)=>'<g opacity="'+opacity+'">'+art+'</g>';
const foot=(text,col=G,fill=PG)=>box(15,345,690,55,fill,12)+label(360,381,text,26,col);
const X=x=>93+553*x, Y=y=>210-y*91;
const ink=(x,y,sub,col)=>'<text x="'+x+'" y="'+y+'" font-family="serif" font-style="italic" font-size="30" fill="'+col+'" direction="ltr">i<tspan dy="6" font-size="22">'+sub+'</tspan></text>';
const key=(x,text,sub,c,dashes)=>line(x,29,x+36,29,c,5,dashes)+ink(x+45,36,sub,c)+label(x+128,38,text,27,c);
const curve=(f,until=1,from=0,xx=X,yy=Y)=>{
  const n=Math.ceil((until-from)*180);
  if(n<=0)return '';
  return 'M'+Array.from({length:n+1},(_,i)=>{
    const x=from+(until-from)*i/n;
    return xx(x).toFixed(1)+' '+yy(f(x)).toFixed(1);
  }).join('L');
};
const traces=[path(curve(periodic),B,4.5,'none','13 8'),path(curve(transient),V,5,'none','3 9'),path(curve(total),G,6)];
const legend=[key(42,'מחזורי','p',B,'13 8'),key(271,'מעבר','a',V,'3 9'),key(502,'כולל','k',G,'none')];
const board=arrow(93,311,93,50,S,2.5)+arrow(75,Y(0),692,Y(0),S,2.5)+label(68,71,'i',27,S)+label(688,244,'t',25,S)+
  line(X(.5),59,X(.5),310,'#b1bfca',2,'4 8')+line(X(1),59,X(1),310,'#b1bfca',2,'4 8')+
  label(X(0),335,'0',24,S)+label(X(.5),335,'T/2',24,S)+label(X(1),335,'T',24,S);
const colors=[B,V,G];
const gray=.25;
const focus=(id,parts)=>parts.map((piece,i)=>fade(id<0||id===i?1:gray,piece)).join('');
const halo=(x,y,col,r=8)=>dot(x,y,r+6,col+'24')+dot(x,y,r,col,W,2);
const point=(x,fn,c)=>halo(X(x),Y(fn(x)),c);
const vline=(x,q=1)=>line(X(x),55,X(x),55+254*q,O,3,'7 6');
const marker=x=>dot(X(x),Y(0),4,O,W,1);
function stack(x,u,v){
  const a=periodic(x),b=transient(x),px=X(x);
  let s='';
  if(u>0)s+=arrow(px-40,Y(0),px-40,Y(a*u),B,5,12);
  if(v>0)s+=line(px-40,Y(a),px-20,Y(a),B,2,'2 4')+arrow(px-20,Y(a),px-20,Y(a+b*v),V,5,12);
  if(v>=1)s+=line(px-20,Y(a+b),px,Y(a+b),G,3);
  return s;
}
const readX=.14;
function readout(n){
  // Choose one sample whose displayed precision also preserves the sum.
  const a=periodic(readX),b=transient(readX);
  return box(15,345,690,55,PG,12)+label(561,380,'יחידות יחסיות',25,S)+
   label(80,382,'−'+(-a).toFixed(2),30,B)+
   (n>=2?label(151,382,'+',29)+label(225,382,b.toFixed(2),30,V):'')+
   (n>=3?label(289,382,'=',29)+label(355,382,(a+b).toFixed(2),30,G):'');
}

// Compare two initial currents without reusing the unloaded formula for the
// second case. The extra homogeneous term decays with the same time constant.
function continuity(loaded,t){
  const now=loaded ? .32 : 0, xx=x=>313+565*x, yy=v=>239-85*v;
  const before=x=>now*Math.cos(omega*x), after=x=>total(x)+now*residual(x);
  const x=-.44+.44*ramp(t,0,3)+.6*ramp(t,3.9,5.6);
  const pre=curve(before,0,-.44,xx,yy),post=curve(after,.6,0,xx,yy);
  return box(18,10,295,312,PB,12)+box(313,10,389,312,PG,12)+
   label(163,48,'לפני הקצר',27,B)+label(506,48,'אחרי הקצר',27,G)+
   arrow(42,239,681,239,S,2)+label(677,270,'t',24,S)+
   line(313,56,313,285,O,3,'7 6')+label(313,313,'t = 0',25,O)+
   path(pre,B,5)+path(post,G,5)+
   line(213,yy(now),413,yy(now),O,2,'6 7')+halo(313,yy(now),O)+
   halo(xx(x),yy(x<0?before(x):after(x)),x<0?B:G)+
   foot(loaded?'בענף העמוס הזרם מתחיל מערכו הקודם':'בענף הזה הזרם היה אפס ונשאר אפס ברגע הקצר');
}

function decayTime(t){
  const end=4*ramp(t,.4,8), x=u=>80+145*u,y=v=>301-218*v;
  let s=label(179,34,'דעיכה איטית',26,V)+label(534,34,'דעיכה מהירה',26,B)+
    arrow(80,303,80,54,S,2)+arrow(67,301,693,301,S,2)+label(681,331,'t',24,S)+ink(43,83,'a',C);
  for(const [tau,col,tag] of [[1.45,V,'τ גדול'],[.48,B,'τ קטן']]){
    const f=u=>Math.exp(-u/tau);
    s+=path(curve(f,4,0,x,y),col,4.5)+line(x(tau),y(1/Math.E),x(tau),301,col,2.5,'5 5')+
      label(x(tau),333,tag,23,col)+halo(x(end),y(f(end)),col,7);
  }
  return s+line(80,y(1/Math.E),x(1.45),y(1/Math.E),S,2,'5 4')+
    label(42,y(1/Math.E)+8,'37%',22,S)+foot('אחרי קבוע זמן אחד נשארים כ־37% מערך ההתחלה',C,P);
}

const messages={
 freeze:'ממקמים את הסמן ברגע היווצרות הקצר',
 time:'הזמן מתקדם משמאל לימין',
 sign:'מעל הקו הזרם חיובי, מתחתיו הוא שלילי',
 origin:'מתחילים בזמן אפס, בקצה השמאלי',
 many:'שלושה קווים מתארים זרם אחד',
 one:'הקו הירוק מראה את הזרם במוליך',
 split:'הגובה הירוק מתקבל מחיבור שני הרכיבים',
 sine:'הסינוס חוזר על עצמו בכל מחזור',
 decay:'רכיב המעבר מתקרב בהדרגה לאפס',
 pick:'הקו האנכי קובע רגע משותף לכל הקריאות',
 signed:'יורדים עם הכחול ועולים עם הסגול',
 formula:'מחברים את שני הרכיבים באותו זמן',
 firstTerm:'הרכיב המחזורי משתנה לפי הסינוס',
 lastTerm:'גורם הדעיכה מקטין את הרכיב הסגול',
 instant:'ערך רגעי משתנה עם מיקום הסמן',
 rms:'לסינוס הזה יש ערך אפקטיבי קבוע',
 minus:'המינוס חל על כל רכיב המעבר',
 reset:'מה נקבל בהתחלה, לפני שהסמן זז?',
 zero:'נציב אפס במקום הזמן בשני הרכיבים',
 angle:'הזמן אפס, אבל הזווית יכולה להיות שונה מאפס',
 p0:'התחלת הסינוס נמצאת מתחת לאפס',
 a0:'בודקים את ערך ההתחלה של הרכיב הדועך',
 exp:'כפל באחת משאיר את הגובה ללא שינוי',
 opposite:'שני מרחקים שווים משני צדי האפס',
 cancel:'הירידה והעלייה מבטלות זו את זו',
 sum0:'הנקודה הירוקה נמצאת בדיוק על האפס',
 startPeak:'מחפשים את הגובה הגדול ביותר בקו הירוק',
 move:'הרגע הראשון נשאר מסומן משמאל',
 rise:'הסינוס עובר מערך שלילי לערך חיובי',
 fall:'הסגול דועך גם כשהסכום גדל',
 positive:'שניהם חיוביים והסכום עדיין עולה',
 maximum:'השיא נמצא בנקודה הגבוהה ביותר בסכום',
 peak:'זרם ההלם הוא שיא הקו הירוק',
 why:'רכיב המעבר משלים את ערך ההתחלה',
 recap:'הזוויות קובעות היכן הסינוס מתחיל',
 again:'ברגע ההתחלה מתקבל ביטול מלא'
};

export function instantFrame({shot,start,end},elapsed){
  // Bound reduced motion to the end of this shot, not the end of the chapter.
  const t=Math.max(0,Math.min(elapsed,end-start)), clock=start+t;
  if(shot==='loaded'||shot==='before')return continuity(shot==='loaded',t);
  if(shot==='tau')return decayTime(t);
  const id=['sine','firstTerm','rms','angle','p0'].includes(shot)?0:
     ['decay','lastTerm','minus','a0','exp'].includes(shot)?1:
     ['one','instant'].includes(shot)?2:-1;
  let s=legend.join('')+board+focus(id,traces);
  let bottom=foot(messages[shot]||'',id<0?G:colors[id],id<0||id===2?PG:P);
  if(shot==='time'){
    s+=arrow(X(0),Y(0),X(.05+.95*ramp(t,.25,3.5)),Y(0),O,5,14);
  }else if(shot==='sign'){
    s+=fade(.7,box(96,55,563,151,G+'29',1)+box(96,214,563,94,O+'29',1))+
      label(46,126,'+',43,G)+label(46,269,'−',43,O);
  }else if(shot==='many'||shot==='split'||shot==='formula'||shot==='zero'){
    const x=shot==='zero'?0:readX*(shot==='formula'?1:ramp(t,0,2.2));
    s+=vline(x)+point(x,periodic,B)+point(x,transient,V)+point(x,total,G);
  }else if(shot==='pick'||shot.startsWith('read')||shot==='result'||shot==='signed'){
    const x=readX;
    s+=vline(x,ramp(clock,601.55,3.8));
    if(clock>=610.94)s+=point(x,periodic,B);
    if(clock>=615.06)s+=point(x,transient,V);
    s+=stack(x,ramp(clock,621.5,2),ramp(clock,624,2.35));
    if(clock>=626.65)s+=point(x,total,G);
    if(shot!=='pick'&&shot!=='signed')bottom=readout(shot==='readP'?1:shot==='readA'?2:3);
  }else if(id>=0){
    const scan=['sine','decay','instant','firstTerm','lastTerm'].includes(shot);
    const x=scan?ramp(t,.2,end-start-1.2):0, fn=[periodic,transient,total][id];
    if(shot==='rms'){
      // Positive RMS reference (+1/sqrt(2)) is not the sinusoidal peak.
      const y=Y(1/Math.sqrt(2));
      s+=line(94,y,649,y,O,3,'9 6')+box(429,y-43,203,38,PO,8)+label(531,y-15,'ערך אפקטיבי',23,O);
    }
    if(scan)s+=vline(x)+marker(x);
    else if(shot!=='rms')s+=arrow(61,Y(0),61,Y(fn(0)),colors[id],5);
    if(shot!=='rms')s+=point(x,fn,colors[id]);
  }else if(['opposite','cancel','sum0','why','again','recap'].includes(shot)){
    const x=shot==='again'?peak*ramp(t,5.1,3.5):0;
    s+=vline(x)+point(x,periodic,B)+point(x,transient,V);
    if(shot==='opposite'){
      s+=arrow(59,Y(0),59,Y(periodic(0)),B,4)+arrow(59,Y(0),59,Y(transient(0)),V,4);
    }else{
      const u=shot==='cancel'?ramp(t,.3,2.2):1,v=shot==='cancel'?ramp(t,3,2.6):1;
      s+=stack(x,u,v);
      if(v===1)s+=point(x,total,G);
    }
  }else if(['startPeak','move','rise','fall','positive','maximum','peak'].includes(shot)){
    // The original x=0 marker stays put. Keep the cursor moving across
    // caption changes until the actual peak, then stop it there.
    const x=.103*ramp(clock,787.65,11.69)+.15*ramp(clock,799.34,7.26)+
      .044*ramp(clock,806.6,8.2)+.072*ramp(clock,814.8,10.7)+
      (peak-.369)*ramp(clock,825.5,13.75);
    s+=dot(X(0),Y(0),7,W,G,3)+vline(x)+stack(x,1,1);
    if(x>0)s+=path(curve(total,x),G,7);
    s+=point(x,periodic,B)+point(x,transient,V)+point(x,total,G);
    if(shot==='peak'){
      s+=fade(ramp(t,.5,1.5),line(X(peak)+13,Y(total(peak)),X(peak)+100,Y(total(peak)),O,3)+
        label(533,Y(total(peak))+8,'זרם הלם',26,O)+dot(X(peak),Y(total(peak)),13,'none',O,3));
      bottom=foot(messages.peak,O,PO);
    }
  }else{
    s+=vline(0)+point(0,total,G);
  }
  return s+bottom;
}
