// 97162, spring A 2025, page 10. Part D is a daily energy balance.
// Part E asks only about the 06–16 window, with the capacitor disconnected.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';
import {route} from '../a25/solar-day.mjs';

const panel='#18364d',dash='stroke-dasharray="9 9"';
const foot=(label,c)=>box(8,367,704,57,panel)+text(360,406,label,c,31);
const sub=label=>'<tspan baseline-shift="sub" font-size="70%">'+label+'</tspan>';
const tan=pf=>Math.tan(Math.acos(pf));
const loads=[ [135,.82,6], [230,.92,10], [230,.84,2], [135,.86,6] ];
const wa=loads.reduce((a,[p,,h])=>a+p*h,0);
const wr=loads.reduce((a,[p,pf,h])=>a+p*tan(pf)*h,0);
const target=wa*tan(.92),diff=wr-target,hours=24;

// One tile is one hour at that interval's Q, with one scale for all rows.
// The cue controls which answers exist, even on a paused or backwards seek.
export function contributions(t,id){
 const count=['contrib1','contrib2','contrib3','contrib4'].indexOf(id)+1;
 const hour=n=>String(n).padStart(2,'0');
 let start=0,s=text(360,37,'מהספק תגובתי לאנרגיה',pale,33)
  +text(80,78,'מקטע',pale,30)+text(264,78,'Q [kvar]',pink,31)
  +text(451,78,'t [h]',sky,31)+text(610,78,'W [kvarh]',gold,31);
 for(let i=0;i<count;i++){
  const [p,pf,h]=loads[i],q=p*tan(pf),y=92+68*i,active=i===count-1;
  const fill=active?lerp(t,0,1.15):1,tile=q*.53;
  s+=box(8,y,704,62,active?'#204361':panel,active?mint:'none',9)
   +text(80,y+40,hour(start)+'–'+hour(start+h),active?mint:pale,32)
   +text(264,y+35,q.toFixed(6),pink,33)+text(388,y+35,'×',pale,33)
   +text(451,y+35,h,sky,34)+text(512,y+35,'≈',pale,32)
   +text(610,y+35,(q*h).toFixed(2),gold,34);
  for(let j=0;j<h;j++){
   const x=165+j*tile,k=Math.max(0,Math.min(1,h*fill-j));
   s+=box(x,y+45,tile-4,10,'#375771','none',2)
    +box(x,y+45,k*(tile-4),10,active?gold:mint,'none',2);
  }
  start+=h;
 }
 return s+foot('כל מלבן בפס מייצג שעה אחת',pale);
}

// Equal horizontal scale before and after. The removed strip is the energy
// supplied by the bank. Subtract before rounding either reading.
export function charge(t,id){
 const showTarget=id!=='target',showGap=showTarget&&id!=='targetValue';
 const divide=id==='divide',check=id==='check';
 const x=44,w=632,right=x+w,cut=x+w*target/wr;
 const edge=id==='target'?right-(right-cut)*lerp(t,.18,2):cut;
 let s=text(360,41,'אנרגיה תגובתית ביממה',pale,33)
  +text(x,91,'לפני הפיצוי',pale,28,'end')
  +text(right,91,wr.toFixed(2)+' kvarh',pink,32,'end')
  +box(x,109,w,42,pink,'none',5)
  +line(x,151,x,218,dim,3,dash)+line(right,151,right,218,dim,3,dash)
  +text(x+10,198,'אחרי הפיצוי',pale,28,'end')
  +text(cut-6,198,showTarget?target.toFixed(2)+' kvarh':'? kvarh',mint,32,'end')
  +box(x,218,w,42,'#22474e',mint,5)+box(x,218,edge-x,42,mint,'none',5)
  +box(edge,218,right-edge,42,gold,'none',4)
  +line(edge,211,edge,267,pale,3);
 const k=lerp(t,0,1.15);
 if(showGap){
  s+=path('M'+cut+' 275v12H'+right+'v-12',gold,4)
   +arrow((cut+right)/2,288,(cut+right)/2,323,gold,t,0,5)
   +text(160,336,'תרומת הסוללה',pale,29)
   +text(437,336,diff.toFixed(2)+' kvarh',gold,32);
 }else{
  s+=arrow(right,304,right-(right-cut)*k,304,gold)
   +text(273,318,'הסוללה מקטינה את הדרישה מהרשת',gold,27);
 }
 if(divide||check)return s+foot('Q'+sub('C')+' = ΔW'+sub('yr')+' ÷ 24 h '+(check?'≈ '+(diff/hours).toFixed(2):'= ?')+' kvar',gold);
 return s+foot(showGap?'ההפרש מחושב לפני עיגול':'cos φ    0.8834   →   0.92',pale);
}

const [p,pf]=loads[1],pv=110,net=p-pv,q=p*tan(pf);
const before=p/pf,after=Math.hypot(net,q),angle=Math.atan2(q,net)*180/Math.PI;

// The dashed triangle is the original supply. Only the horizontal
// projection changes. Always keep the same pixels per unit on both axes.
export function grid(t,id){
 if(id==='intro')return route(t,'introSolar');
 if(id==='split')return route(t,'minus');
 if(id==='netP')return route(t,'netP')+text(339,252,'Q = ?',pink,28);
 if(id==='netQ')return route(t,'stillQ');
 const shift=id==='shift',showPF=id==='result'||id==='summary'||id==='angle';
 const showAngle=id==='summary'||id==='angle';
 const x=39,y=290,scale=1.88,right=x+scale*p,top=y-scale*q;
 const raw=shift?lerp(t,.25,2.7):1,k=raw*raw*(3-2*raw);
 const u=right-k*pv*scale,phi=Math.atan2(y-top,u-x),r=75;
 const endX=x+r*Math.cos(phi),endY=y-r*Math.sin(phi);
 let s=text(360,40,'משולש ההספקים מצד הרשת',pale,32)
  +path('M'+x+' '+y+'H'+right+'V'+top+'Z',dim,5,dash)
  +text(x,top-19,'לפני הייצור',pale,27,'end')
  +text(right,top-19,p+' kW  ·  '+before+' kVA',sky,27,'end')
  +line(u,top,right,top,pink,3,dash)
  +path('M'+(u-22)+' '+y+'v-22h22',pale,3)
  +arrow(x,y,u,y,sky)+arrow(u,y,u,top,pink)+arrow(x,y,u,top,gold)
  +path('M'+(x+r)+' '+y+'A'+r+' '+r+' 0 0 0 '+endX+' '+endY,mint,5)
  +text(x+106,y-11,'φ',mint,27)
  +dot(x,y,pale,6)+dot(u,top,gold,7)
  +text((x+u)/2,335,k<1?'P':'120 kW',sky,31);
 if(k>.16)s+=arrow(right,y,u,y,mint,60,0,5);
 if(k>.8)s+=text((u+right)/2,335,'−110 kW',mint,29);
 s+=box(496,67,215,290,panel)
  +text(604,113,'Q',pink,30)+text(604,152,q.toFixed(2)+' kvar',pink,29)
  +line(514,175,693,175,dim,2)
  +text(604,217,'|S|',gold,30)
  +text(604,257,(shift?'?':after.toFixed(2))+' kVA',gold,29)
  +text(604,321,showAngle?'φ ≈ '+angle.toFixed(2)+'°':'φ ↑',mint,32);
 if(showPF)return s+foot('cos φ    '+pf+'   →   '+(net/after).toFixed(4),mint);
 return s+foot('|S|    '+before+' kVA   →   '+(shift?'?':after.toFixed(2))+' kVA',gold);
}
