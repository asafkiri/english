import {arrow,box,dot,gold,lerp,line,mint,pale,pink,sky,text} from './board.mjs';

const panel='#183347',track='#304e65',muted='#a8c1d6';
const nodes=['A','B','C','D'];

// The two O marks are the same source. For injection from the left,
// count the intervals to the other end, starting at the load in each row.
function weights(t,id){
 const accent=id==='reactive'?gold:mint;
 let g=text(236,43,'מרחק לקצה הנגדי',accent,29)
  +text(512,43,'אורך',pale,27)+text(650,43,'משקל',pale,27);
 const x=i=>45+74*i;
 for(const [j,s] of [...'OABCDO'].entries())g+=text(x(j),89,s,sky,26);
 nodes.forEach((label,i)=>{
  const y=134+66*i,n=4-i,start=x(i+1);
  g+=box(12,y-29,696,58,panel,'none',7)
   +line(x(0),y,x(5),y,track,5)
   +line(start,y,start+74*n*lerp(t,.3*i,1),y,accent,8);
  for(let j=0;j<=5;j++)g+=dot(x(j),y,j===0?sky:j>i+1?pale:muted,6);
  g+=dot(start,y,accent,22)+text(start,y+9,label,'#092334',27)
   +text(512,y+10,n*70+' m',pale,27)+text(650,y+10,n+'/5',accent,30);
 });
 return g+text(360,406,'מחלקים באורך הטבעת כולה · 350 מטר',pale,27);
}

function pathD(t){
 // Reverse the reference direction of both powers, not their magnitudes.
 return text(360,42,'כיוון הייחוס בטבלת ההספקים',muted,28)
  +text(192,93,'P = −130.797 kW',pink,28)+text(523,93,'Q = −33.583 kvar',pink,28)
  +arrow(607,141,113,141,pink,t,0,7)
  +dot(77,208,sky,29)+text(77,218,'O','#092334',30)
  +dot(643,208,gold,29)+text(643,218,'D','#092334',30)
  +line(106,208,614,208,muted,4)
  +box(293,180,134,56,panel)+text(360,219,'70 m',pale,31)
  +arrow(113,274,607,274,mint,t,1.05,7)
  +text(192,340,'P = +130.797 kW',mint,28)+text(523,340,'Q = +33.583 kvar',mint,28)
  +text(360,399,'מהמקור אל הצומת · הופכים את שני הסימנים',pale,27);
}

// Keep the scale and the labels in separate columns. On a seek the
// current cue determines the revealed rows, including a return to A.
function compare(t,values,unit,max,guides,shown,active){
 const x=v=>88+415*v/max;
 let g='';
 nodes.forEach((s,i)=>{
  const y=102+80*i,color=i===active?gold:sky;
  g+=box(15,y-34,690,68,i===active?'#3b3426':panel,'none',8)
   +text(50,y+10,s,i>=shown?muted:color,29)
   +box(x(0),y-11,415,22,track,'none',4);
  if(i>=shown)return;
  const k=!guides.length&&i<active?1:lerp(t,.13*i,.9);
  g+=box(x(0),y-11,(x(values[i])-x(0))*k,22,color,'none',4)
   +text(605,y+10,values[i].toFixed(2)+' '+unit,color,28);
 });
 for(const v of guides){
  g+=line(x(v),55,x(v),375,pale,3,'stroke-dasharray="7 8"')
   +text(x(v),39,v+' '+unit,pale,24);
 }
 return g;
}
function cut(t,id){
 if(id==='pathD')return pathD(t);
 const select=id==='select',n={cutA:1,cutB:2,cutC:3,sizeD:4,critical:4,select:4}[id];
 return compare(select||id==='critical'?60:t,[32.41,44.04,44.72,34.58],'mm²',50,select?[35,50]:[],n,select||id==='critical'?2:n-1)
  +(select?'':text(360,40,'חתך מזערי לפי מפל המתח',pale,29));
}

function sub(t,id){
 // For the selected 50 mm² cable, both sums to C are positive.
 const p=2.5*170.514*70/(58*50),q=2.5*28.367*.007;
 const scale=628/(p+q);
 let g=box(20,12,680,103,panel)+box(20,128,680,103,panel)
  +text(539,53,'רכיב פעיל',sky,28)+text(539,95,'170.514 kW',pale,28)
  +arrow(397,65,308,65,sky,t,0,6)+text(168,76,p.toFixed(3)+' V',sky,33)
  +text(539,169,'רכיב היגבי',mint,28)+text(539,211,'28.367 kvar',pale,28)
  +arrow(397,181,308,181,mint,t,.5,6)+text(168,192,q.toFixed(3)+' V',mint,33)
  +box(46,268,628,29,track,'none',5)
  +box(46,268,p*scale*lerp(t,0,1),29,sky,'none',4)
  +box(46+p*scale,268,q*scale*lerp(t,1,.6),29,mint,'none',4);
 if(id==='subStart')return g+text(360,374,'מחברים את שני הרכיבים בוולט',pale,29);
 return g+text(360,356,p.toFixed(3)+' V + '+q.toFixed(3)+' V',pale,30)
  +text(360,405,'ΔU<tspan dy="5" font-size="24">C</tspan><tspan dy="-5"> ≈ '+(p+q).toFixed(3)+' V</tspan>',gold,34);
}

function volts(t){
 return compare(t,[8.08,10.67,10.79,8.48],'V',13,[12],4,2)
  +text(187,39,'מפל מתח בכל צומת',pale,28);
}
export const ringArt={weights,cut,sub,volts};
