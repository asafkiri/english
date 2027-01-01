// 97162, Spring A 2025, question 2. The graph advances with the player
// clock. The cue, never the elapsed animation, decides which values to show.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,sky,text} from './board.mjs';

const dash='stroke-dasharray="9 9"';
const foot=(s,c=pale)=>box(8,371,704,55,'#17364e')+text(360,409,s,c,29);
const title=s=>text(360,39,s,pale,31);
const has=(id,keys)=>keys.split(' ').includes(id);
function trace(x,y,f,stop,c,width=6){
 const n=Math.ceil(stop*96);
 let d='';
 for(let j=0;j<=n;j++){
  const u=Math.min(j/96,stop);
  d+=(j?'L':'M')+Math.round(x(u))+' '+Math.round(y(f(u)));
 }
 return path(d,c,width)+dot(x(stop),y(f(stop)),c,7);
}

// At A, alpha=0 and phi=90 degrees. The periodic component starts at
// its negative peak. With R → 0, the equal and opposite offset persists.
const rms=1.1*6.9/(Math.sqrt(3)*.69828),amplitude=Math.SQRT2*rms;
const periodic=u=>-Math.cos(2*Math.PI*u);
function compare(t){
 const rows=[['ערך אפקטיבי',rms,pale,5],['שיא מחזורי',amplitude,sky,3],
             ['שיא ההלם',2*amplitude,mint,2]];
 let g=title('שלושה גדלים לאותו קצר בפס A');
 for(const [i,[label,value,c,places]] of rows.entries()){
  const y=88+i*103;
  g+=text(37,y,value.toFixed(places)+' kA',c,31,'start')+text(682,y,label,c,31,'start')
    +box(35,y+17,650,29,'#234258')+box(35,y+17,650*value/(2*amplitude)*lerp(t,i*.38),29,c);
 }
 return g+foot('שיא ההלם כולל את שני הרכיבים',mint);
}
export function peak(t,id){
 if(id==='three')return compare(t);
 const rmsOnly=id==='rms',acOnly=rmsOnly||has(id,'sinSetup sin');
 const hit=has(id,'factor shock shockResult'),answer=id==='shockResult';
 const x=u=>130+535*u,y=a=>acOnly?202-108*a:242-78*a;
 const top=y(1),zero=y(0),mid=x(.5);
 let g=acOnly?title(rmsOnly?'הרכיב המחזורי · ערך אפקטיבי':'הרכיב המחזורי · שיא הסינוס'):
  text(119,40,'מחזורי',sky,30)+text(232,40,'+',pale,32)+text(357,40,'לא־מחזורי',gold,30)
   +text(479,40,'=',pale,34)+text(599,40,'זרם רגעי',mint,30);
 g+=line(x(0),64,x(0),322,dim,4)+line(x(0),zero,692,zero,dim,4)
   +text(61,zero+9,'0',pale,27)+text(58,354,'t (ms)',pale,26)
   +text(x(0),354,'0',pale,26)+text(mid,354,'10',pale,27)+text(x(1),354,'20',pale,27)
   +line(mid,63,mid,323,dim,3,dash);
 const progress=lerp(t,0,acOnly?2.5:3);
 if(rmsOnly){
  const level=y(1/Math.SQRT2);
  g+=line(x(0),level,x(1),level,pale,4,dash)+text(66,level+10,'RMS',pale,28);
 }
 g+=trace(x,y,periodic,progress,sky);
 if(acOnly){
  if(!rmsOnly)g+=arrow(mid,zero,mid,top,sky,t,.65)+dot(mid,top,sky,8)
    +text(mid,75,'√2 × RMS',sky,29);
  return g+foot(rmsOnly?'RMS = '+rms.toFixed(5)+' kA':'המרחק מקו האפס עד פסגת הגל',rmsOnly?pale:sky);
 }
 const k=lerp(t,hit ? .2 : 1.15,hit ? 2.3 : 3.3);
 g+=line(x(0),top,x(progress),top,gold,5,dash)
   +trace(x,y,u=>1+periodic(u),k,mint,7);
 if(hit){
  g+=arrow(mid,zero,mid,top,sky,t,.2,8)+arrow(mid,top,mid,y(2),gold,t,.8,8)
    +dot(mid,top,sky,8)+dot(mid,y(2),mint,9);
 }
 if(answer)g+=line(x(0),y(2),mid-13,y(2),mint,3,dash)+text(63,y(2)+9,(2*amplitude).toFixed(2),mint,30)
   +text(62,y(2)+45,'kA',mint,27);
 return g+foot(answer?'שיא ההלם בתום חצי מחזור':id==='shock'?'שני רכיבים שווים בגובהם בשיא':
   hit?'בחצי מחזור שני הרכיבים מצטרפים':'דוגמת קצה · התנגדות זניחה בפס A',answer?mint:pale);
}

// At B, calculate the time constants from unrounded impedances in mΩ.
// The two normalized fractions refer to different initial currents.
const omega=2*Math.PI*50,R=23*400**2/3500**2;
const before=Math.sqrt((.08*400**2/3500)**2-R**2)+.69828*1000*(400/6900)**2;
const after=Math.sqrt((1.1*400/(Math.sqrt(3)*15))**2-R**2);
const cases=[before,after].map((X,i)=>{
 const z=Math.hypot(R,X),tau=1000*X/(omega*R);
 const start=Math.SQRT2*(1.1*400/(Math.sqrt(3)*z))*Math.sin(Math.atan2(X,R));
 return {tau,start,at:ms=>Math.exp(-ms/tau),color:i?gold:sky,name:i?'עם משרן':'ללא משרן'};
});

function envelope(t,id){
 const dc=id==='dc',x=u=>105+540*u,y=u=>305-207*u;
 const k=lerp(t,0,3.4),at=u=>Math.exp(-3*u);
 let g=title(dc?'דעיכה ביחס לערך ההתחלתי':'מה נשאר אחרי קבוע זמן אחד?')
   +line(105,72,105,305,dim,4)+line(105,305,684,305,dim,4)
   +text(48,107,'100%',pale,27)+text(50,313,'0',pale,27)+text(105,349,'0',pale,28)
   +text(645,349,'3τ',pale,28)+text(465,349,'2τ',pale,28)+text(285,349,'τ',mint,30)
   +trace(x,y,at,k,mint);
 if(!dc){
  const level=y(at(1/3));
  g+=line(105,level,285,level,mint,3,dash)+line(285,level,285,305,mint,3,dash)
    +dot(285,level,mint,8)+text(54,level+10,'1/e',mint,30);
 }
 return g+foot(dc?'מתחילים במלוא הערך של הרכיב הלא־מחזורי':'ציר הזמן ביחידות של קבוע הזמן');
}

export function decay(t,id){
 if(has(id,'dc tau tauSetup'))return envelope(t,id);
 const initial=id==='initial',single=id==='timeBefore';
 const ratio=has(id,'ratioSetup ratioBefore ratioAfter ratio slow initial');
 const x=u=>108+554*u,y=v=>308-205*v,total=initial?150:250;
 let g=line(x(0),74,x(0),308,dim,4)+line(x(0),308,685,308,dim,4)
   +text(56,111,initial?'60 kA':'100%',pale,27)+text(54,316,'0',pale,27)
   +text(52,351,'t (ms)',pale,25)+text(108,351,'0',pale,27)+text(x(1),351,String(total),pale,27);
 if(ratio)g+=line(x(50/total),77,x(50/total),308,pale,3,dash)
   +text(x(50/total),351,'50',mint,29);
 for(const [i,{tau,start,at,color,name}] of cases.entries()){
  if(single&&i)continue;
  const show=has(id,'ratio ratioAfter slow initial')||(!i&&id==='ratioBefore');
  const f=u=>at(total*u)*(initial?start/60:1);
  const value=initial?(start*at(50)).toFixed(2)+' kA':show?(100*at(50)).toFixed(1)+'%':
    ratio?'?':tau.toFixed(1)+' ms';
  const offset=i*356;
  g+=box(offset+9,7,345,54,'#17364e')+text(offset+97,44,name,color,28)
    +text(offset+262,44,value,color,28);
  const k=lerp(t,i*.17,ratio?1.92:2.7);
  g+=trace(x,y,f,k,color);
  if(!ratio){
   const u=tau/total;
   g+=line(x(u),y(f(u)),x(u),308,color,3,dash)+dot(x(u),y(f(u)),color,7)
     +text(x(u),351,'τ',color,29);
  }else if(show)g+=dot(x(50/total),y(f(50/total)),color,9);
 }
 return g+foot(initial?'זרם לא־מחזורי אחרי 50 אלפיות שנייה · α = 0°':
  id==='slow'?'עם המשרן נותר חלק גדול יותר מערך ההתחלה':
  ratio?'החלק שנותר אחרי 50 אלפיות שנייה':
  'כל קו מקווקו מסמן קבוע זמן אחד');
}
