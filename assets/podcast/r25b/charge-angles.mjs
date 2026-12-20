import {arrow,box,flow,gold,line,mint,pale,path,sky,text} from './board.mjs';

function current(t,id){
 const active=id==='power',apparent=id==='va',zero=['resistor','cosZero','same'].includes(id);
 const phi=zero?0:Math.acos(.95);
 const h=430*Math.tan(phi);
 let g=text(360,52,zero?'עומס אומי טהור':'משולש ההספקים',pale)
  +arrow(112,310,542,310,mint,t)+text(330,365,active?'P = 11 kW':'P',mint)
  +text(325,zero?220:125,apparent?'S = P / cos φ':zero?'S = P':'S',gold);
 if(zero)return g+arrow(112,295,542,295,gold,t,.45)+text(590,315,'0°',sky);
 return g+arrow(542,310,542,310-h,sky,t,.2)+text(589,243,'Q',sky)
  +arrow(112,310,542,310-h,gold,t,.4)+path('M201 310 A89 89 0 0 0 196.55 282.21',gold,4)
  +text(243,297,'φ',gold,26);
}

function calculator(t,id){
 const single=['polar','xy'].includes(id),sum=['sumXY','resultPolar','keys','menu','convert'].includes(id);
 const x=109,y=335;
 let g=line(55,y,635,y,sky,3)+line(x,383,x,63,sky,3)+text(660,344,'x',sky)+text(107,43,'y',sky);
 if(!sum){
  const component=id==='xy';
  g+=arrow(x,y,458,121,gold,t)+text(298,179,'I₁',gold);
  if(!single)g+=arrow(x,y,376,386,mint,t,.45)+text(422,396,'I₂',mint);
  if(component)g+=arrow(x,y,458,y,mint,t,.4)+arrow(458,y,458,121,sky,t,.7)
   +text(290,388,'Iₐ',mint)+text(501,235,'Iᵣ',sky);
  return g+path('M194 335 A85 85 0 0 0 181.46 290.56',pale,4)+text(219,315,'φ');
 }
 g+=arrow(x,y,321,104,gold,t)+arrow(321,104,525,184,mint,t,.5)
  +arrow(x,y,525,184,pale,t,.9)+text(180,202,'I₁',gold)+text(451,118,'I₂',mint);
 if(id==='sumXY')return g+line(525,184,525,y,sky,3,'stroke-dasharray="8 8"')+text(311,381,'Σx',sky)+text(575,264,'Σy',sky);
 g+=text(334,229,'r',pale)+path('M194 335 A85 85 0 0 0 188.9 306',pale,4)+text(230,322,'θ',pale,25);
 if(id==='resultPolar')return g+text(490,49,'r ∠ θ',gold);
 return g+['SHIFT','CMPLX','r ∠ θ'].map((label,i)=>{
  const on=id==='keys'?i===0:id==='menu'?i===1:i===2;
  return box(122+170*i,355,150,62,on?'#235551':'#12283a',on?mint:sky)+text(197+170*i,396,label,on?mint:pale,27);
 }).join('');
}

function heat(t){
 let g=text(360,49,'פיזור חום מהכבל לסביבה')
  +box(86,148,548,134,'#344961',sky,37)+box(115,176,490,78,'#153349',mint,26)
  +flow('M134 215H583',t,gold)+text(360,385,'הבידוד ותנאי ההתקנה משפיעים על פיזור החום',pale,25);
 for(const x of [179,298,417,536]){
  g+=arrow(x,174,x,81,gold,t,(x-179)/300,5)+arrow(x,255,x,342,gold,t,(x-179)/300,5);
 }
 return g;
}
export const chargeAngles={current,calculator,heat};
