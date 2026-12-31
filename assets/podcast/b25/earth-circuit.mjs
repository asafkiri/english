import {arrow,box,dim,dot,gold,ground,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';
// Reuse only the common cable and CT drawings. No transformer layout,
// calculation, exam data or recording is pulled from another track.
import {ctOperation} from '../r25b/ct-operation.mjs';
import {neutralArt} from '../r25b/neutral-fault.mjs';

const panel='#152f46',muted='#a6bfd4',bg='#091827',dash='stroke-dasharray="8 8"';
const sub=s=>'<tspan baseline-shift="-23%" font-size="72%">'+s+'</tspan>';
const IR='I'+sub('R'), IC='I'+sub('CK'), IL='I'+sub('L'), Ik='I'+sub('k');
const note=(s,c=pale)=>box(8,374,704,51,panel)+text(360,410,s,c,29);
const winding='a12 14 0 0 1 24 0'.repeat(4);
const circle=(x,y,r,c,w=4,fill='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'"/>';
function trace(d,t,c,delay=0,span=1.35,w=7){
 const k=lerp(t,delay,span);
 return k?path(d,c,w,'pathLength="1" stroke-dasharray="'+k+' 2"'):'';
}
function stream(d,t,c,delay=0,span=1.35){
 return path(d,dim,5)+trace(d,t,c,delay,span)+(t>delay+span?
  path(d,pale,3,'stroke-dasharray="5 42" stroke-dashoffset="'+(-((t-delay-span)*54)%47)+'"'):'');
}
function plates(x,c){
 return line(x-26,257,x+26,257,c,6)+line(x-26,278,x+26,278,c,6);
}

// Slowed balanced charging currents. At any instant the three signed
// currents sum to zero. No stroke joins the two capacitor plates.
function charging(t,id){
 let g=text(360,39,'קיבול הכבלים כלפי האדמה',pale,32)
   +path('M85 90V218',pale)+dot(85,154,pale)+text(45,164,'N')
   +line(320,326,637,326,muted)+ground(485,326);
 const moving=(d,phase)=>path(d,pale,3,'stroke-dasharray="4 30" stroke-dashoffset="'+(-Math.sin(phase)*70)+'"');
 for(const [i,x] of [637,478,320].entries()){
  const y=90+64*i,c=id==='ic'&&i?muted:[mint,sky,gold][i];
  const wire='M85 '+y+'H114'+winding+'H'+x+'V257',bottom='M'+x+' 278V326';
  const phase=t*Math.PI/3-2*i*Math.PI/3,k=Math.cos(phase);
  g+=text(258,y-12,'L'+(i+1),c,27)+path(wire,c,5)+path(bottom,c,5)+plates(x,c)
    +dot(x,326,c,7)+text(x-54,278,['C₁','C₂','C₃'][i],c,27)+moving(wire,phase);
  if(i!==1)g+=moving('M'+x+' 326H478',phase);
  if(Math.abs(k)>.23){
   g+=arrow(x+52,208-42*k,x+52,208+42*k,c,60,0,5)
     +arrow(x,k>0?284:319,x,k>0?319:284,c,60,0,4);
  }
 }
 return g+note('שלושה זרמי טעינה במצב מאוזן',mint);
}

const titles={
 fault:'קצר בין מופע לאדמה',isolated:'אפס מבודד · קצר בין מופע לאדמה',
 leak:'קצר בין מופע לאדמה',voltage:'מתח הבידוד במופעים התקינים',
 petersen:'הארקה דרך סליל פטרסן',heat:'חימום הנגד בזמן תקלה',
 resistor:'הארקה דרך נגד',choice:'חיבור הנגד לנקודת הכוכב'
};
const captions={
 voltage:'המתח לאדמה מתקרב למתח השלוב',petersen:'זרם הסליל מקזז את הזרם הקיבולי',
 heat:'ככל שהתקלה מתארכת מצטברת יותר אנרגיה',resistor:'הנגד מגביל את הזרם שזורם דרכו',
 choice:'נדרשת גישה לנקודת הכוכב של השנאי'
};

// Solid L1-to-earth fault. Follow the return from the healthy phases
// through the cable capacitances, earth and L1 winding to the star point.
// Animated traces select paths, not AC magnitudes. In the compensated
// example the circulating component returns through the Petersen coil.
function network(t,id){
 const coil=id==='petersen',resistor=['resistor','heat','choice'].includes(id);
 const meter=['separate','scale','actual','bound','branchCT'].includes(id);
 const voltage=id==='voltage',isolated=!coil&&!resistor&&!meter;
 const n=84,y1=88,y2=151,y3=214,e=331;
 const fault='M663 331V237L682 204H645L663 171V88H636';
 const top='M636 88H210'+'a12 14 0 0 0 -24 0'.repeat(4)+'H84V151';
 let g=text(360,38,meter?'שנאי הזרם בענף הנגד':titles[id]||titles.fault,pale,31)
   +line(n,y2,n,y3,pale,5)+text(46,162,'N',pale)
   +line(n,e,663,e,muted,5)+ground(573,e)+text(427,363,'אדמה',muted,25)
   +text(257,77,'L1',pink,27)+text(606,76,'תקלה',pink,26)
   +dot(663,e,pink,7);
 if(coil)g+=path(fault,pink,5)+path(top,muted,5);
 else g+=stream(fault,t,pink,2.8,.95)+stream(top,t,pink,3.75,1.3)
   +arrow(663,307,663,249,pink,t,2.65,5)+arrow(518,88,417,88,pink,t,3.8,5);
 // The two healthy conductors stop before the next capacitor drop.
 // No crossing, no phantom connection between the phases.
 for(const [i,x] of [533,367].entries()){
  const y=i?y3:y2,c=voltage?gold:sky,delay=i*.34;
  const d='M84 '+(coil?y:y2)+'V'+y+'H114'+winding+'H'+x+'V257';
  const lower='M'+x+' 278V331';
  g+=stream(d,t,c,delay,1.35)+plates(x,c)+stream(lower,t,c,delay+1.45,.45)
    +text(257,y-10,'L'+(i+2),c,27)
    +arrow(294,y,352,y,c,t,delay+.3,5);
  if(voltage)g+=path('M'+(x-20)+' 246h-22v46h22',gold,4)
    +text(x-82,279,i?'U₃E':'U₂E',gold,25);
  else g+=text(x+51,278,i?'C₃':'C₂',c,28);
 }
 if(isolated){
  g+=path('M84 214V241M84 305V331',muted,4)
    +dot(n,241,muted,6)+dot(n,305,muted,6)+text(189,285,'מבודד',pale,29)
    +stream('M367 331H663',t,sky,2,.85);
 }else if(coil){
  const L='M84 331V309'+'a16 10 0 0 1 0 -20'.repeat(4)+'V151';
  g+=stream('M533 331H84',t,mint,2,1.3)+stream(L,t,mint,3.3,.8)
    +arrow(167,309,167,233,mint,t,3,6)+text(223,281,IL,mint,32)
    +arrow(533,285,533,321,sky,t,1.1,5);
 }else{
  const hi=id==='heat'?pink:gold;
  g+=stream('M84 214V331H663',t,hi,0,2.75)
    +box(63,228,42,meter?46:76,panel,hi,3)+text(84,meter?261:277,'R',hi,28);
  if(meter)g+=sensor(t);
  else{
   g+=arrow(151,230,151,304,hi,t,.25,6)+text(204,275,IR,hi,32);
   if(id==='heat')for(let i=0;i<3;i++){
    const x=257+i*28,k=lerp(t,i*.3,.9);
    g+=trace('M'+x+' 304q-14-14 0-28t0-28',t,pink,.3*i,.9,5*k);
   }
  }
 }
 g+=dot(n,y2,pale)+dot(367,e,sky,7)+dot(533,e,sky,7);
 if(!isolated)g+=dot(n,y3,pale,6)+dot(n,e,coil?mint:gold,7);
 return g+note(meter?'רק זרם ענף הנגד עובר דרך חלון המדידה':captions[id]||'זרם חוזר דרך נקודת התקלה',meter?gold:coil?mint:pale);
}

// Primary passes through a single CT window. The secondary wraps the
// right limb of the core and closes through A, not through earth.
function sensor(t){
 const core='M54 286H116V318H54Z';
 let g=path('M116 286H54V318H116',bg,16)+path(core,muted,10)
   +line(84,275,84,325,gold,6)+line(66,318,103,318,muted,10)
   +text(151,265,IR,gold,28);
 const lead='M133 284H228V318H133';
 g+=path(lead,mint,4)+trace(lead,t,mint,.6,1.2,5)
   +circle(228,301,23,mint,4,panel)+text(228,310,'A',mint,26);
 for(let i=0;i<3;i++)g+=path('M133 '+(284+11*i)+'q-42 2-28 6t28 5',mint,3);
 return g;
}

function compensation(t){
 const residual=lerp(t,0,1.15)-lerp(t,1.05,1.15);
 return text(360,42,'כוונון סליל פטרסן',pale,32)
   +text(360,96,'זרמים מנוגדים בכיוונם',pale,28)
   +line(71,207,649,207,dim,3,dash)
   +arrow(360,207,610,207,sky,t,0,8)
   +arrow(360,207,110,207,mint,t,1.05,8)+dot(360,207,pale)
   +text(520,173,IC,sky,36)+text(200,173,IL,mint,36)
   +text(514,261,'זרם קיבולי',sky,29)+text(202,261,'זרם הסליל',mint,29)
   +text(194,333,'רכיב היגבי שיורי',gold,27)+line(360,323,610,323,dim,3,dash)
   +line(360,323,360+250*residual,323,gold,8)+dot(360,323,gold,6)
   +(t>=2.2?text(487,311,'אפס',gold,28):'')
   +note('בכוונון אידאלי הרכיב ההיגבי מתאפס',mint);
}

// Single-phase approximation only. The complete network also contains
// the paths to earth via the two healthy phases above.
function series(t,id){
 const known=id==='limit',R=known?'R = 42 Ω':'R';
 const branch='M84 310H625',earth='M625 310V224L645 187H605L625 149V105H467';
 const phase='M467 105H410'+'a16 15 0 0 0 -32 0'.repeat(4)+'H84V310';
 return text(360,42,'המסלול הטורי של זרם הנגד',pale,31)
   +stream(branch,t,gold,0,1.45)+stream(earth,t,pink,1.45,1.25)+stream(phase,t,sky,2.7,1.75)
   +circle(84,194,38,sky,5,panel)+path('M60 194q12-30 24 0t24 0',sky,4)
   +dot(84,310,pale)+text(45,321,'N')+text(168,203,'U'+sub('ph'),sky,30)
   +text(345,160,'X',sky,30)+text(550,79,'תקלה',pink,29)
   +dot(625,310,pink)+ground(625,310)
   +box(243,282,205,56,panel,gold,5)+text(345,320,R,gold,30)
   +arrow(145,310,215,310,gold,t,.15,5)+text(345,243,known?'98.97 A':IR,gold,36)
   +note('במודל הזה מחשבים את הזרם בענף הנגד',gold);
}

// An illustrative, unscaled vector sum. I_CK is deliberately unknown.
// The slant of the R–X current represents the small inductive component.
function vectorSum(t,id){
 const known=id!=='vectorSum',caution=id==='caveat';
 const x=68,y=290,w=304,h=w*.576/42,top=109;
 return text(360,40,'חיבור וקטורי של זרמי התקלה',pale,31)
   +text(216,94,'איור ללא קנה מידה',muted,25)
   +arrow(x,y,x+w,y+h,gold,t,0,7)
   +arrow(x+w,y+h,x+w,top,sky,t,.9,7)
   +arrow(x,y,x+w,top,pink,t,1.8,7)+dot(x,y,pale,7)
   +text(148,185,Ik,pink,35)+text(219,342,IR,gold,35)+text(416,202,IC,sky,29)
   +box(464,71,246,138,panel)+text(587,114,'ענף הנגד',gold,28)
   +text(587,155,known?'R = 42 Ω':'R',pale,28)+text(587,193,known?'98.97 A':IR,gold,28)
   +box(464,221,246,136,panel)+text(587,263,'קיבול הכבלים',sky,27)
   +text(587,315,IC+' = ?',sky,33)
   +note(caution?'חסרים נתוני הקיבול ואורך הכבלים':'זרם התקלה הוא סכום הזרמים כווקטורים',caution?gold:pale);
}

// Qualitative curves only. No rated current or fixed saturation threshold
// can be inferred from the sketch.
function saturation(t,id){
 const waveform=id==='distort';
 let g=text(360,40,waveform?'דוגמה לעיוות אפשרי ברוויה':'מה קובע אם הליבה רוויה?',pale,31);
 if(!waveform){
  const d='M78 312C129 286 218 124 290 102S467 81 632 78';
  g+=arrow(78,312,78,84,muted,t,0,4)+arrow(78,312,681,312,muted,t,0,4)
    +text(44,145,'Φ',sky,33)+text(533,351,'אמפר־כריכות מגנוט',muted,27)
    +trace(d,t,gold,.5,2.7)+text(492,149,'גידול קטן בשטף',gold,28)
    +text(496,224,'עקומה להמחשה',muted,26);
  return g+note('חריגה מהדירוג לבדה אינה מוכיחה רוויה',gold);
 }
 let ideal='',distorted='';
 for(let i=0;i<=180;i++){
  const x=50+i*3.45,s=Math.sin(i*Math.PI/45);
  const clipped=Math.sign(s)*Math.min(Math.abs(s),.51+.12*(1-Math.exp(-5*Math.max(0,Math.abs(s)-.51))));
  ideal+=(i?'L':'M')+x+' '+(211-105*s).toFixed(2);
  distorted+=(i?'L':'M')+x+' '+(211-105*clipped).toFixed(2);
 }
 return g+line(49,211,682,211,dim,3)+path(ideal,sky,4,dash)+trace(distorted,t,gold,0,3.6)
    +text(190,352,'זרם משני אידאלי',sky,27)+text(522,352,'דוגמה ברוויה',gold,27)
    +note('אם הליבה רוויה, המדידה עלולה להשתבש',gold);
}

const ctStates={
 normal:'normal',balance:'balance',open:'open',risk:'risk',damage:'five',danger:'danger',safe:'c'
};
export function earthCircuit(t,id){
 if(id==='why')return neutralArt.earthing(t,'cable');
 if(id==='length'||id==='tuning')return neutralArt.earthing(t,id==='length'?'cap':'tune');
 if(id==='cap'||id==='ic')return charging(t,id);
 if(id==='coil'||id==='coilVectors')return compensation(t);
 if(['phase','roundR','verify','limit'].includes(id))return series(t,id);
 if(['components','vectorSum','caveat','end'].includes(id))return vectorSum(t,id);
 if(id==='saturation'||id==='distort')return saturation(t,id);
 if(Object.hasOwn(ctStates,id))return ctOperation.ct(t,ctStates[id]);
 return network(t,id);
}
