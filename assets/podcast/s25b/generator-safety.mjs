// Summer 2025 B, Q4, parts B–E. Each frame depends only on the cue and its local clock.
import {arrow,box,dim,dot,flow,gold,ground,lerp,line,mint,pale,path,pink,sky,text} from '../s26/board.mjs';

const ink='#091c2b', tile='#15344b', steel='#b7d1e4', yellow='#ffe258';
const title=s=>text(360,39,s,pale,33);
const note=(s,c=mint)=>box(10,365,700,58,tile)+text(360,404,s,c,30);
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const tip=(x,y,c,turn=0)=>`<path fill="${c}" transform="translate(${x} ${y}) rotate(${turn})" d="M12 0L-10 12V-12Z"/>`;
const ring=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const pulse=(x,y,r,c,t)=>ring(x,y,r+3*Math.sin(4*t),c,3);
const trace=(d,t,c,delay=0,span=1,w=7)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,span)}"`);
const earth=(x,y)=>ground(x,y).replaceAll(sky,mint);
const phase=(x,y)=>dot(x,y,pale,31)+dot(x,y,ink,27)+path(`M${x-18} ${y}q9-21 18 0t18 0`,gold,4);

// The star point and the three buildings share a single source bond.
// L conductors are omitted here and are shown in the closed loop below.
function buildings(t,k){
 const source=k==='tnSource',star=k==='tnPoint',bond=k==='tnBond',initial=source||star;
 const head=source?'חדר השנאים בבניין הראשון':star?'נקודת הכוכב של השנאי':bond?'החיבור ליד השנאי':'איפוס בהזנת השנאי';
 let s=title(head)+each(3,i=>{
  const x=121+i*238;
  return box(x-106,58,212,234,tile,source&&!i?gold:dim)
   +text(x,94,'בניין '+(i+1),!i?gold:pale,30)
   +line(x-53,254,x+53,254,mint,15)
   +line(x,254,x,312,mint,5)+dot(x,312,mint,7);
 });
 s+=path('M39 312H682v8',mint,5)+earth(682,320)
   +text(360,349,'הארקת יסוד משותפת',mint,27)
   +path('M44 113L85 167L44 215M85 167H31',pale,6)
   +dot(85,167,sky,9)+text(133,146,'N',sky,29)
   +path('M85 167H190',sky,6)+text(121,237,'פה״פ',mint,25);
 if(initial){
  s+=pulse(85,167,star?20:17,star?gold:sky,t)
    +trace('M121 254V312H597V254',t,pale,.15,1.7,3)
    +each(2,i=>each(2,j=>each(3,h=>box(303+238*i+43*h,120+48*j,27,28,ink,dim,4))));
  return s+note(star?'נקודת האפס של המקור':'שלושה בניינים על יסוד משותף',gold);
 }
 s+=path('M190 167V254',mint,7)+dot(190,167,sky,8)+dot(190,254,mint,8)
   +line(174,254,190,254,mint,8)
   +line(190,167,652,167,sky,5)+line(190,254,652,254,mint,5)
   +each(2,i=>{
    const x=359+238*i;
    return line(x-53,167,x+53,167,sky,14)+text(x,145,'N',sky,31)+text(x,237,'PE',mint,30);
   });
 if(bond)s+=trace('M85 167H190V254H121V312',t,gold,.05,1.1,5)+pulse(190,210,24,gold,t);
 else s+=trace('M190 167H652',t,pale,.05,1.3,3)+trace('M190 254H652',t,pale,.2,1.3,3)
   +text(631,39,'TN-S',gold,30);
 return s+note(bond||k==='tnOnly'?'חיבור האפס לפה״פ בבניין 1 בלבד':'מוליך האפס ומוליך ההגנה נפרדים');
}

function switching(t){
 const k=lerp(t,0,1.25);
 return title('הארקת הגנרטור תלויה במיתוג')
  +phase(113,150)+text(113,91,'רשת',sky,32)
  +phase(607,150)+text(607,91,'גנרטור',gold,32)
  +box(239,89,242,126,tile,steel)
  +line(144,150,239,150,sky,5)+line(481,150,576,150,gold,5)
  +text(360,141,'החלפת זינה',pale,30)+text(360,189,'?',gold,41)
  +line(360,215,360,271,steel,5)+box(184,271,352,71,tile,mint)
  +text(360,317,'לוח חירום',mint,32)
  +dot(144+95*k,150,sky,8)+dot(576-95*k,150,gold,8)
  +note('אופן מיתוג האפס אינו נתון',gold);
}

// One phase at a particular instant. No current animates in PE without the erroneous link.
function loop(t,k){
 const extra=k==='tnExtra'||k==='tnSplit',split=k==='tnSplit'||(extra&&t>=1.12);
 const w=split?6:9,link='M473 230V320';
 let s=title(extra?'בניין 2 עם גשר שגוי':'מעגל עבודה תקין')
  +box(18,63,167,225,tile,dim)+text(101,100,'בניין 1',pale,29)
  +box(521,63,180,225,tile,dim)+text(611,100,'בניין 2',pale,29)
  +text(254,112,'L',gold,30)+text(254,214,'N',sky,30)+text(254,303,'PE',mint,30)
  +box(547,112,134,151,ink,steel,10)+text(640,187,'עומס',pale,24)
  +text(367,111,'מופע',gold,26)+text(367,211,'אפס',sky,26)
  +text(366,303,'הגנה',mint,26)
  +path('M101 230V333',mint,6)+earth(101,333)+path('M101 133V230',pale,5)
  +phase(101,181)+flow('M101 133H582V154',t,gold)+tip(341,133,gold)
  +box(565,154,34,54,ink,steel,3)+flow('M582 208V230H473',t,sky)
  +path('M473 230H101',sky,w)+path('M473 230H101',pale,3,`stroke-dasharray="6 41" stroke-dashoffset="${-t*67%47}"`)
  +tip(339,230,sky,180)+dot(101,230,sky,8)
  +path('M681 185V320H101',mint,5)+dot(681,185,mint,7)+dot(101,320,mint,7);
 if(extra){
  s+=dot(473,230,pink,8)+dot(473,320,pink,8)
    +trace(link,split?1:t,pink,0,.73,7)+pulse(473,275,23,pink,t);
  if(split)s+=path('M473 230V320H101',pale,3,`stroke-dasharray="5 38" stroke-dashoffset="${-t*60%43}"`)
    +tip(473,275,pink,90)+tip(339,320,mint,180);
  return s+note(k==='tnExtra'?'הגשר יוצר מסלול חזרה נוסף':'זרם עבודה עובר גם במוליך ההגנה',pink);
 }
 return s+note('זרם העבודה חוזר באפס בלבד');
}

function clearance(t,k){
 const small=k==='roomSmall',service=k==='roomService',limit=k==='roomLimit',intro=k==='roomPlan';
 const wall=small?530:service?589+76*lerp(t,.12,1.4):600;
 const c=small?gold:mint;
 let s=title(small?'הקלה לערכה קטנה בלבד':service?'דרוש מקום לתחזוקה':'מבט על חדר הגנרטור')
   +text(184,88,'יסוד הערכה',steel,28)+text(wall+24,88,'קיר',steel,28)
   +box(25,105,319,231,'#214059',steel,3)+box(wall,105,51,231,tile,steel,1)
   +each(10,i=>line(wall+5,130+i*20,wall+46,110+i*20,dim,3))
   +box(43,129,272,179,ink,sky,12)+box(55,140,117,153,tile,sky,6)
   +box(172,186,22,38,dim,steel,1)+box(194,140,108,153,tile,mint,6)
   +each(5,i=>line(76+i*18,161,76+i*18,233,sky,6))
   +each(3,i=>box(210,155+i*30,47,19,ink,mint,3)+ring(279,164+i*30,8,mint,3))
   +text(114,276,'מחולל',sky,24)+text(248,276,'מנוע',mint,24)
   +box(346,106,wall-348,229,'#103738','none',0);
 const x=(wall+344)/2;
 if(service){
  const a=lerp(t,.1,1.3)*Math.PI/2;
  s+=path('M344 272A132 132 0 0 0 476 140',dim,3,'stroke-dasharray="7 9"')
   +line(344,140,344+132*Math.sin(a),140+132*Math.cos(a),gold,8)
   +dot(344,140,gold,9)+text(x+41,227,'פתיחת דלת',pale,26)+text(x+41,282,'מרווח נוסף',gold,28);
 }else{
  s+=line(344,105,344,336,c,5)+line(wall,105,wall,336,c,5)
   +text(x,173,intro?'?':small?'≥ 0.6 m':'≥ 1 m',c,36)
   +arrow(x,212,359,212,c,t,0,4)+arrow(x,212,wall-15,212,c,t,0,4)
   +text(x,273,small?'בצד אחד':'מעבר פנוי',pale,27);
 }
 return s+note(intro?'מהקצה הבולט של היסוד עד הקיר':small?'רק בהספק של עד 50 קו״א כולל':limit?'287.5 kVA > 50 kVA':service?'מרחיבים ככל שדורשת התחזוקה':'מטר אחד לפחות',c);
}

const drop=(x,y,c=sky)=>`<path d="M${x} ${y-14}q-18 23 0 25q18-2 0-25Z" fill="${c}"/>`;
function tube(t,{jacket=false,water=false,leak=false,dew=false,color=false}={}){
 const r=lerp(t,0,1.2),edge=color?gold:steel;
 let s=box(47,91,626,61,ink,edge,6);
 if(water)s+=flow('M63 121H657',t,sky)+tip(189,121,sky)+tip(533,121,sky);
 else s+=each(3,i=>arrow(85+186*i,121,247+186*i,121,sky,t,.14*i,5));
 if(jacket){
  const x=64+590*r;
  s+=box(64,75,590*r,18,gold,'none',3)+box(64,151,590*r,18,gold,'none',3)
   +each(14,i=>75+i*42<x-14?line(75+i*42,77,89+i*42,91,ink,2)+line(75+i*42,153,89+i*42,167,ink,2):'');
 }
 s+=each(2,i=>box(86+526*i,74,20,95,edge,'none',4));
 if(leak){
  s+=path('M102 204V249H618V204',mint,9)
   +path('M117 232H603',sky,9)
   +drop(360,167+50*((t*1.4)%1))+dot(360,150,pink,6);
 }
 if(dew){
  s+=each(6,i=>drop(160+i*80,164+26*((t*.92+i*.34)%1)));
 }
 return s;
}

// The temperature limits in regulation 23(c) are strict. The dew point depends on humidity.
function temperature(t,k){
 const hot=k==='pipeHeat',cold=k==='pipeCold',dew=k==='pipeDew',ask=k==='pipeTemp';
 const summary=k==='pipeSummary',both=k==='pipeBoth'||summary;
 let s=title(dew?'מתי עלול להיווצר עיבוי?':summary?'תנאים למעבר צנרת זרה':'מתי נדרש בידוד תרמי?')
  +tube(t,{jacket:!dew&&!ask,dew,color:summary});
 if(dew)return s+text(360,253,'אדי מים מתעבים על צינור קר',pale,29)
  +text(360,308,'אם פניו קרים מנקודת הטל',sky,31)
  +note('העיבוי תלוי גם בלחות האוויר',gold);
 if(ask)return s+text(360,229,'טמפרטורת הצנרת',pale,32)
  +arrow(337,283,104,283,sky,t,0,7)+arrow(383,283,616,283,pink,t,0,7)
  +text(104,336,'קרה',sky,30)+text(616,336,'חמה',pink,30)
  +note('מהם שני הגבולות בתקנה?',gold);
 if(summary)s+=text(360,211,'מניעת דליפה וצביעה לפי ת״י 659',pale,28);
 else s+=text(360,211,'טמפרטורת הצנרת',pale,28);
 s+=line(40,278,680,278,dim,4);
 if(cold||both)s+=trace('M209 278H40',t,sky,0,.75,9)+dot(209,278,sky,11)+dot(209,278,ink,7)
   +text(125,260,'T &lt; 15°C',sky,29)+text(125,332,'בידוד',sky,28);
 if(hot||both)s+=trace('M511 278H680',t,pink,0,.75,9)+dot(511,278,pink,11)+dot(511,278,ink,7)
   +text(595,260,'T > 60°C',pink,29)+text(595,332,'בידוד',pink,28);
 if(both)s+=text(360,260,'15°C ≤ T ≤ 60°C',steel,28)+text(360,332,'ללא חובה בסעיף זה',steel,24);
 return s+note(cold?'מתחת ל־15 מעלות צלזיוס':hot?'מעל 60 מעלות צלזיוס':'בידוד תרמי מחוץ לטווח המסומן',gold);
}

function plumbing(t,k){
 if(['pipeCold','pipeDew','pipeHeat','pipeBoth','pipeTemp','pipeSummary'].includes(k))return temperature(t,k);
 const rule=k==='pipeRule',except=k==='pipeExcept',leak=k==='pipeLeak',color=k==='pipeColor';
 let s=title(rule?'הכלל בחדר חשמל':except?'החריג בחדר גנרטור':leak?'מונעים דליפה לתוך החדר':color?'זיהוי הצנרת':'צינור מים של הבניין')
  +tube(t,{water:!color,leak,color});
 if(rule){
  s+=trace('M303 71L417 173M417 71L303 173',t,pink,.1,.72,11)
    +text(360,241,'מערכת שאינה משמשת את החדר',pale,30)
    +text(360,302,'תקנה 6(3)',pink,32);
 }else if(except){
  s+=box(419,217,259,97,tile,sky)+text(549,255,'רב־קומות',pale,26)+text(549,295,'תקנה 9(ב)',sky,29)
    +arrow(400,267,322,267,mint,t,0,6)
    +box(42,217,259,97,tile,mint)+text(172,255,'גנרטורים',pale,26)+text(172,295,'תקנה 23',mint,29);
 }else if(leak){
  s+=text(360,308,'המחשה עקרונית לאיסוף נוזל',pale,29);
 }else if(color){
  s+=trace('M49 93H671M49 150H671',t,gold,0,.92,5)
   +text(360,246,'ת״י 659',gold,34)+text(360,305,'הצבע באיור להמחשה בלבד',steel,28);
 }else{
  s+=path('M189 198V328H531V198',dim,5)+box(235,215,250,94,tile,pale,6)
   +each(5,i=>line(254+i*13,234,254+i*13,287,dim,6))+text(398,272,'גנרטור',pale,29);
 }
 return s+note(rule?'בחדר חשמל רגיל חל איסור':except?'בחדר הערכה חל היתר מותנה':leak?'נדרשים כל האמצעים למניעת דליפה':color?'צובעים בגוונים שנקבעו בתקן':'הצינור אינו משרת את ערכת הגנרטור',rule?pink:mint);
}

// Single-line feeder diagram. The yellow highlighting is identification, not a trip signal.
function pump(t,k){
 const trip=k==='fireShort',marks=k==='fireMark'||k==='fireTime',clock=k==='fireClock'||k==='fireTime';
 const ask=k==='fireAsk',load=k==='fireLoad',only=k==='fireOnly';
 const open=trip?lerp(t,.46,.34):0,live=!trip||open===0;
 const top=clock?70:110,base=top+86;
 let s=title(ask?'אילו הגנות נדרשות במפסק?':trip?'קצר במעגל המשאבה':marks&&!clock?'סימון המעגל החיוני':load?'המשאבה בעומס יתר':only?'המפסק ביציאת לוח החירום':clock?'משך התפקוד בשריפה':'הזנת משאבת הכיבוי')
   +box(11,top-9,285,175,tile,dim)+text(150,top+26,'לוח חירום',pale,28)
   +line(54,top+45,54,top+145,pale,10);
 const c=trip?pink:load?gold:mint;
 const active=live?c:dim;
 s+=box(100,base-39,170,86,ink,marks?yellow:steel,8)
   +line(54,base,150,base,c,6)
   +line(150,base,216-open*13,base-open*37,c,7)
   +dot(150,base,c,8)+dot(216,base,active,8)
   +text(183,base+75,'מפסק',steel,25)
   +box(371,base-30,61,60,ink,marks?yellow:steel,6)
   +text(400,top+26,'תיבת חיבורים',steel,24)
   +text(600,top+26,'משאבה',pale,26);
 if(trip)s+=path(`M477 ${base-29}l-15 28h23l-17 33`,pink,6);
 const feeder=`M216 ${base}H${trip?450:554}`;
 s+=live?flow(feeder,t,c):path(feeder,dim,5);
 if(trip)s+=line(490,base,554,base,dim,5);
 s+=dot(401,base,live?c:dim,10)+dot(606,base,ink,51)+ring(606,base,51,marks?yellow:steel,4)
  +`<g transform="translate(606 ${base}) rotate(${live&&!trip?(t*142)%360:0})">`
  +each(4,i=>`<g transform="rotate(${90*i})">`+path('M0 -8Q4 -26 -16 -34',live&&!trip?mint:dim,9)+'</g>')+'</g>'
  +dot(606,base,live&&!trip?mint:dim,9);
 if(!trip)s+=arrow(657,base,709,base,sky,60,0,5)+path(`M664 ${base}h28`,pale,3,`stroke-dasharray="3 16" stroke-dashoffset="${-t*54%19}"`);
 if(marks){
  for(const [i,[x,w,h]] of [[185,184,105],[401,79,78],[606,119,119]].entries()){
   const focus=lerp(t,.25*i,.38),labelX=i?x:102;
   s+=box(x-w/2,base-h/2,w,h,'none',yellow,8)
    +dot(labelX,base+h/2,yellow,15+3*focus)+text(labelX,base+h/2+8,String(i+1),ink,23);
  }
 }
 if(clock){
  const a=lerp(t,.05,1.6)*Math.PI*1.5;
  s+=ring(145,300,44,steel)+path('M145 266V300',dim,4)
    +line(145,300,145+34*Math.sin(a),300-34*Math.cos(a),gold,6)+dot(145,300,gold,6)
    +text(420,290,marks?'90 דקות לפחות':'90 דקות',gold,33)
    +text(420,332,marks?'לתפקוד המערכת':'למה מתייחס הזמן?',pale,28);
 }else{
  s+=text(362,331,ask?'קצר?    עומס יתר?':trip?(live?'זרם קצר':'המפסק נפתח'):load?'המפסק נשאר סגור בעומס יתר':only?'הגנה בפני זרם קצר בלבד':marks?'שלוש נקודות סימון בצהוב':'אספקת מים לכיבוי אש',marks?yellow:c,30);
 }
 return s+note(ask?'בודקים את דרישת תקנה 13(ה)':trip?'הגנת הקצר מנתקת את המעגל':load?'הגנת הקצר נשארת פעילה':only?'ללא ניתוק עקב עומס יתר':marks&&!clock?'אמצעי מיתוג, תיבה ומכשור בקצה':clock?(marks?'הגנת הקצר פעילה גם בזמן שריפה':'תקנה 13(א)(2)'):'מערכת להגברת לחץ מי הכיבוי',trip?pink:clock?gold:mint);
}

export function safety(t,id){
 const k=id.replace(/\d+$/,'');
 if(k==='tnGen')return switching(t);
 if(['tnLoop','tnExtra','tnSplit'].includes(k))return loop(t,k);
 if(k.startsWith('tn'))return buildings(t,k);
 if(k.startsWith('room'))return clearance(t,k);
 if(k.startsWith('pipe'))return plumbing(t,k);
 if(k.startsWith('fire'))return pump(t,k);
 throw Error('Unknown generator safety cue '+id);
}
