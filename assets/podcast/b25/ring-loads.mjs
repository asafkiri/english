import {arrow,box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// Use the unrounded load data for both the geometry and the component labels.
const S={A:46/.95,B:77,C:Math.sqrt(3)*.4*96,D:56/.7};
const pf={A:.95,B:.85,C:.85,D:.7};
const panel='#132f46',grid='#48657a';
const footer=(s,c=pale)=>box(10,368,700,56,panel)+text(360,406,s,c,30);

function inputs(rows){
 return box(394,9,316,345,panel)+rows.map(([name,value,c],i)=>{
  const y=50+112*i;
  return (i?line(411,y-42,693,y-42,grid,2):'')
   +text(552,y,name,pale,27)+text(552,y+47,value,c,33);
 }).join('');
}
function feed(t){
 let g=box(274,78,96,265,panel,sky)+text(322,220,'C',sky,38);
 for(let i=0;i<3;i++){
  const y=115+93*i;
  g+=text(32,y+10,'L'+(i+1),pale,28)+line(66,y,274,y,grid,5)
    +arrow(66,y,268,y,mint,t,.3*i,6);
 }
 return g+line(92,115,92,208,gold,4)+dot(92,115,gold)+dot(92,208,gold)
   +text(175,171,'400 V',gold,29)+text(175,264,'96 A',mint,29);
}
function triangle(t,angle,length,project){
 const down=angle<0,sign=down?-1:1,c=down?pink:mint;
 const x=52,y=down?120:307,u=x+length*Math.cos(angle),v=y-length*Math.sin(angle);
 const d=project?0:1.1,arc=angle*lerp(t,d,1.4);
 const a=x+72*Math.cos(arc),b=y-72*Math.sin(arc);
 const dashed='stroke-dasharray="7 8"';
 return line(x,344,x,78,grid,4)+path('M42 94L52 78L62 94',grid,4)
   +line(24,y,378,y,grid,4)+path('M362 '+(y-10)+'L378 '+y+'L362 '+(y+10),grid,4)
   +line(x,v,u,v,grid,3,dashed)+line(u,y,u,v,c,4,dashed)
   +line(x,y,u,y,sky,4)+dot(x,v,c,5)
   +path('M'+(u-16)+' '+y+'v'+(-16*sign)+'h16',pale,2)
   +arrow(x,y,u,v,gold,project?60:t)
   +arrow(x,y,u,y,sky,t,d,6)+arrow(u,y,u,v,c,t,d+1,6)
   +path('M124 '+y+'A72 72 0 0 '+(down?1:0)+' '+a+' '+b,pale,4)
   +dot(x,y,pale,6)
   +text((x+u)/2,y+sign*34+9,'P',sky,30)
   +text(u+39,(y+v)/2+9,down?'−Q':'+Q',c,27)
   +text((x+u)/2-17,(y+v)/2-sign*(angle<.4&&!down?62:34)+9,'|S|',gold,29)
   +text(x+113*Math.cos(angle/2),y-113*Math.sin(angle/2)+7,'φ',pale,26);
}

export function ringLoads(t,id){
 if(id==='trig')return text(190,45,'משולש ההספקים',pale,32)+triangle(t,.68,303,false)
   +inputs([['הספק מדומה','|S|  (kVA)',gold],['הספק פעיל','P  (kW)',sky],['הספק תגובתי','Q  (kvar)',mint]])
   +footer('מודדים את הזווית מהציר האופקי');
 const k=['sa','deg','phi','tanA','qa'].includes(id)?'A':
   ['sb','negative','cosB','pb'].includes(id)?'B':['sc','kva','cosC','pc'].includes(id)?'C':'D';
 const cap=k==='B',c=cap?pink:mint,s=S[k],f=pf[k],angle=(cap?-1:1)*Math.acos(f);
 const p=Number((s*f).toFixed(2)),q=Math.abs(s*Math.sin(angle)).toFixed(2);
 const degrees=(cap?'−':'')+(Math.abs(angle)*180/Math.PI).toFixed(3)+'°';
 const result=['qa','pb','pc','qd'].includes(id),horizontal=id==='cosB'||id==='cosC';
 const head=box(13,9,66,53,panel,c)+text(46,46,k,c,34)+text(224,46,cap?'עומס קיבולי':'עומס השראתי',pale,30);
 const factor=['מקדם ההספק','cos φ = '+f,pale];
 const magnitude=['הספק מדומה',Number(s.toFixed(4))+' kVA',gold];
 const active=['הספק פעיל',p+' kW',sky];
 const phase=['זווית ההספק',degrees,c];
 if(id==='sc')return head+feed(t)+inputs([['זרם קווי','96 A',mint],['מתח בין מופעים','400 V',gold],factor])
  +footer('מוצאים את גודל ההספק לפי הזרם והמתח');
 const g=head+triangle(t,angle,s*3.72,result||horizontal);
 if(result)return g+inputs([phase,active,['הספק תגובתי',(cap?'−':'+')+q+' kvar',c]])
   +footer('S = '+p+(cap?' − j':' + j')+q+' kVA',pale);
 if(horizontal)return g+inputs([phase,magnitude,active])+footer('ההיטל האופקי נותן את ההספק הפעיל',sky);
 if(id==='deg')return g+inputs([['מצב מעלות','DEG',sky],['קוסינוס הפוך','SHIFT  →  COS',gold],['הצבה','cos⁻¹(0.95)',pale]])
   +footer('מחשבים את הזווית לפי מקדם ההספק');
 if(id==='negative')return g+inputs([factor,['גודל הזווית','31.788°',gold],phase])
   +footer('לעומס קיבולי מוסיפים מינוס מחוץ לפונקציה',pink);
 if(id==='phi'||id==='tanA')return g+inputs([active,factor,phase])
   +footer(id==='phi'?'לעומס השראתי זווית חיובית':'46 × tan(Ans)',mint);
 if(id==='sb')return g+inputs([magnitude,factor,['סימן הזווית','φ &lt; 0',pink]])
   +footer('הווקטור פונה מתחת לציר האופקי',pink);
 if(id==='kva')return g+inputs([['מתח וזרם','400 V  ·  96 A',pale],factor,magnitude])
   +footer('מחלקים באלף כדי לעבור לקילו־וולט־אמפר');
 return g+inputs([active,factor,magnitude])+footer('מחלקים את ההספק הפעיל במקדם ההספק');
}
