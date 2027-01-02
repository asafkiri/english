// Each panel is reconstructed from the current cue. Seeking does not depend on
// previously played frames. Counts refer to one building and one generator.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from '../s26/board.mjs';

const ink='#0a1c30',tile='#15354d';
const head=(str,c=pale)=>text(360,39,str,c,32);
const foot=(str,c=mint,size=31)=>box(12,357,696,66,tile)+text(360,401,str,c,size);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const normal=15,boards=35,starting=7*normal;
function factor(t,k){
 if(k==='dip'){
  const curve='M65 126H185Q205 126 230 244Q256 284 311 204T421 144T584 126H658';
  return head('בדיקה מול נתוני היצרן')+text(104,91,'U',sky,33)
   +arrow(65,300,65,64,dim)+arrow(65,300,680,300,dim)
   +line(65,126,655,126,dim,3,'stroke-dasharray="9 9"')
   +path(curve,sky,7,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,0,2.7))+'"')
   +arrow(242,131,242,238,gold,t,.6,4)+text(470,246,'שקיעת מתח אפשרית',gold,29)
   +text(183,340,'תחילת ההתנעה',pale,24)+text(640,340,'זמן',pale,25)
   +foot('איור עקרוני בלבד · אין נתוני מעבר בשאלה',pale,27);
 }
 if(k==='start'||k==='ask'){
  const ready=k==='start';
  return head('מנוע אחד · הספק פעיל')+text(360,95,'עבודה רגילה',mint,29)
   +box(45,114,630,43,tile)+box(45,114,90,43,mint)+text(360,147,'15 kW',pale,30)
   +text(360,220,'בזמן התנעה',gold,29)
   +repeat(7,i=>box(45+90*i,242,85,53,tile,dim,6)+(ready?box(45+90*i,242,85*lerp(t,.17*i,.45),53,gold,'none',6):text(87+90*i,279,'?',gold,30)))
   +foot(ready?'7 × 15 = 105 kW':'האם יחס הזרמים מספיק לחישוב ההספק?',ready?gold:pale,ready?37:28);
 }
 const known=k!=='ratio';
 return head('מה קובע את יחס ההספקים?')
  +['מתח','זרם','מקדם הספק'].map((title,i)=>{
   const x=130+i*230,c=i===1?gold:known?mint:sky,val=i===1?'7':known?'1':'?';
   return box(x-101,74,202,223,tile,c)+text(x,117,title,pale,29)
    +text(x,176,['U','I','cos φ'][i],c,35)+arrow(x,186,x,219,c,t,.2*i,4)
    +text(x,274,val,c,43)+(i?text(x-115,251,'×',pale,23):'');
  }).join('')+foot(k==='times'?'1 × 7 × 1 = 7':known?'מניחים שהמתח ומקדם ההספק קבועים':'הנתון בשאלה מתייחס לזרם בלבד',known?mint:gold,29);
}

// Rotors and column heights share the same state. A stopped motor contributes
// nothing, a running one contributes one unit and a starting one contributes seven.
function rotor(x,y,i,state,t){
 const c=[dim,mint,gold][state],a=state?(t*(state===2?75:145)+i*32)%360:0;
 return box(x-30,y+24,60,8,c)+dot(x,y,c,30)+dot(x,y,ink,26)
  +'<g transform="translate('+x+' '+y+') rotate('+a+')">'
  +repeat(3,j=>'<path transform="rotate('+j*120+')" d="M0 -2 Q-15 -18 0 -22 Q14 -22 4 -2Z" fill="'+c+'"/>')
  +dot(0,0,pale,5)+'</g>'+text(x,y+61,String(i+1),c,23);
}
function row(t,running,starts=1,settling=false,units=false){
 const p=settling?lerp(t,.45,2.25):0;
 let s=line(38,227,682,227,dim,4);
 return s+repeat(7,i=>{
  const x=66+i*98,st=i<running?1:i<running+starts?2:0;
  const state=st===2&&p===1?1:st,c=[dim,mint,gold][state];
  const weight=st===1?1:st===2?7-6*p:0;
  const h=weight*9*(st===2&&!settling?lerp(t,0,.72):1);
  const val=settling&&st===2&&p>0&&p<1?'↓':String(Math.round(weight)*(units?1:normal));
  return rotor(x,87,i,state,t)
   +box(x-26,223-h,52,h,c,'none',5)+text(x,269,val,c,28);
 });
}
function unitComparison(t,k){
 const many=['failed','together','fortynine'].includes(k);
 if(k==='fortynine'){
  return head('זרם המנועים ביחידות של זרם נקוב')
   +[13,49].map((n,i)=>{
    const top=97+142*i,c=i?gold:mint;
    return text(360,top,i?'כל השבעה מתניעים יחד':'שישה עובדים ואחד מתניע',pale,28)
     +repeat(49,j=>box(19+14*j,top+16,10,49,j<n&&t>=j*.026?c:tile,'none',2))
     +text(360,top+102,i?'7 × 7 = 49':'6 + 7 = 13',c,32);
   }).join('')+foot('השוואת המנועים בלבד · ללא הלוחות',pale,28);
 }
 const str={failed:'מה קורה בלי השהיה?',together:'7 × 7 = ?',units:'6 × 1 + 1 × 7 = ?',thirteen:'6 + 7 = 13'}[k];
 return head(many?'כל המנועים מתניעים יחד':'מנוע אחד מתניע אחרי שישה',many?gold:pale)
  +row(t,many?0:6,many?7:1,false,true)+text(360,321,'יחידות זרם של מנוע אחד',pale,28)+foot(str,many?gold:mint);
}
const states={
 // title, running, starting, visible sum, total
 firstStart:['המנוע הראשון מתניע',0,1,'105 kW'],
 firstAdd:['הלוחות והמנוע הראשון',0,1,'35 + 105'],
 first:['התנעה ראשונה',0,1,'35 + 105',140],
 three:['שלושה מנועים כבר עובדים',3,0,'3 × 15 = 45 kW'],
 fourthAdd:['המנוע הרביעי מצטרף',3,1,'35 + 45 + 105'],
 fourth:['התנעה רביעית',3,1,'35 + 45 + 105',185],
 six:['שישה עובדים והשביעי מתניע',6,1,'6 × 15 + 1 × 105'],
 boards:['הלוחות ממשיכים לפעול',6,1,'35 kW'],
 runSix:['שישה מנועים בעבודה',6,1,'35 + 6 × 15'],
 seventh:['המנוע השביעי מצטרף',6,1,'35 + 6 × 15 + 7 × 15'],
 add:['מחברים את שלושת הרכיבים',6,1,'35 + 90 + 105'],
 peak:['השיא בהתנעה השביעית',6,1,'35 + 90 + 105',230],
 settle:['המנוע השביעי עובר לעבודה',6,1,'105 kW → 15 kW'],
 steadyAdd:['שבעה מנועים בעבודה רגילה',7,0,'35 + 7 × 15'],
 steady:['אחרי ההתנעה השביעית',7,0,'35 + 105',140]
};
function sequence(t,k){
 const [label,running,start,sum,total]=states[k];
 const emphasized=k==='boards'?0:k==='runSix'||k==='three'?1:k==='seventh'||k==='firstStart'?2:-1;
 return head(label)+row(t,running,start,k==='settle')
  +['לוחות · 35','עבודה · 15','התנעה · 105'].map((s,i)=>{
   const c=[sky,mint,gold][i],x=130+i*230;
   return box(x-109,293,218,47,tile,i===emphasized?c:'none')+text(x,326,s,c,26);
  }).join('')+foot(sum+(total?' = '+total+' kW':''),total?mint:pale,33);
}
function chart(t,compare){
 // Independent starting events, not samples on an invented timescale.
 const indices=compare?[6,7]:[0,1,2,3,4,5,6,7],width=648/indices.length;
 return head('הספק פעיל על הגנרטור בקילוואט')
  +line(27,282,693,282,dim,3)
  +indices.map((i,j)=>{
   const x=36+(j+.5)*width,w=compare?146:54,st=i<7,run=normal*i;
   const value=boards+run+(st?starting:0),f=lerp(t,j*.23,.65);
   let y=282;
   const stack=[[boards,sky],[run,mint],[st?starting:0,gold]].map(([v,c])=>{
    const h=v*f*.83;y-=h;
    return h?box(x-w/2,y,w,h,c,'none',2):'';
   }).join('');
   return stack+text(x,y-12,String(value),i===6?gold:pale,27)
    +text(x,322,st?(compare?'התנעה שביעית':String(i+1)):'רציף',i===6?gold:pale,26);
  }).join('')
  +[sky,mint,gold].map((c,i)=>box(34+i*230,374,29,29,c,'none',4)+text(150+i*230,398,['לוחות','עבודה','התנעה'][i],c,29)).join('');
}
export function motors(t,k){
 if(k==='chart'||k==='compare')return chart(t,k==='compare');
 if(['units','thirteen','together','failed','fortynine'].includes(k))return unitComparison(t,k);
 if(k in states)return sequence(t,k);
 if(['ratio','ask','assume','dip','times','start'].includes(k))return factor(t,k);
 throw Error('Unknown motor state '+k);
}
