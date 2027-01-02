// 2025, summer B, question 2D. The current arrows in a fault scene
// trace the fault component alone, with the neutral restored after 2C.
import {text,box,path,line,dot,arrow,flow,lerp,gold,mint,sky,pale,pink,dim} from '../s26/board.mjs';

const ink='#091a2b',tile='#15354b',steel='#adc9df',soil='#48362d',rod='#eea16c';
const title=s=>text(360,39,s,pale,32);
const note=(s,c=mint)=>box(9,368,702,56,tile)+text(360,406,s,c,30);
const ring=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const pulse=(x,y,t,c)=>ring(x,y,15+4*Math.sin(4*t),c,3)+dot(x,y,c,6);
const head=(x,y,a,c)=>`<path d="M11 0L-11 -12V12Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
const trace=(d,c,t,delay=0,w=4)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,delay,.85)}"`);
const stroke=(d,c,t,on)=>on?flow(d,t,c):path(d,c,5);
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const source=(x,y)=>dot(x,y,ink,31)+ring(x,y,31,pale)+path(`M${x-19} ${y}q10-21 19 0t19 0`,gold,4);

// A pair of contacts with a mechanical link. The common sensing core
// surrounds L and N, while PE stays permanently connected outside it.
function relay(t,trip,leak){
 const open=trip?lerp(t,.38,.33):0;
 const c=leak?pink:mint;
 let s=box(214,59,239,214,'none',dim,16)
  +line(265,99-17*open,265,217-17*open,steel,3,'stroke-dasharray="6 6"')
  +path('M340 158H306',c,4)+box(228,135,78,46,tile,c,7)
  +path('M239 158h5q6-19 12 0t12 0t12 0t12 0h5',c,3)
  +`<ellipse cx="388" cy="158" rx="48" ry="99" stroke="${steel}" stroke-width="8" fill="none"/>`
  +path('M388 59A48 99 0 0 1 388 257',ink,15)
  +path('M388 59A48 99 0 0 1 388 257',c,8)
  +text(389,167,open?'פתוח':leak?'ΔI':'0',c,27);
 for(const [y,color] of [[99,gold],[217,sky]]){
  s+=line(234,y,295-10*open,y-33*open,color,6)+dot(234,y,color,7)+dot(295,y,open?dim:color,7);
 }
 if(leak&&!open)s+=`<rect x="222" y="129" width="90" height="58" rx="12" fill="none" stroke="${pink}" stroke-width="3" stroke-dasharray="12 7" stroke-dashoffset="${-t*32%19}"/>`;
 return s;
}

const steps={
 earth:['מבנה א׳  ·  האפס שוב מחובר','מסלול העבודה עובר במופע ובאפס'],
 loop:['תקלה ממופע לגוף המתכתי','זרם התקלה חוזר דרך האדמה'],
 tt:['מסלול חזרה דרך האדמה  ·  TT','שתי אלקטרודות נפרדות במסלול התקלה'],
 seven:['מה כלול במדידת הלולאה?','המדידה כוללת את כל מסלול התקלה'],
 rcd:['מפסק מגן  ·  פעולה רגילה','הזרמים במופע ובאפס שווים בגודלם'],
 imbalance:['פחת  ·  הפרש זרמים','זרם התקלה חוזר מחוץ לליבה'],
 disconnect:['הפחת פותח את שני המגעים','מוליך ההגנה נשאר מחובר'],
 summary:['תקלה במבנה א׳  ·  הלולאה כולה','פחת בלעדי רק בתנאי תקנות 68 עד 71']
};
function circuit(t,stage){
 const [heading,caption]=steps[stage];
 const hasRelay=['rcd','imbalance','disconnect','summary'].includes(stage);
 const fault=stage!=='earth'&&stage!=='rcd';
 const trip=stage==='disconnect',live=!trip||t<=.38;
 const L=live?(fault?pink:gold):dim;
 const earthFlow=fault&&live;
 const Lwire=hasRelay?'M72 99H234M295 99H547':'M72 99H547';
 const Nwire=hasRelay?'M547 217H295M234 217H72':'M547 217H72';
 let s=title(heading)+box(13,299,694,60,soil)
  +text(68,77,'מקור',steel,26)+text(597,77,'מבנה א׳',pale,28)
  +path('M72 99V217',pale,5)+source(72,158)
  +text(140,83,'L',gold,29)+text(139,200,'N',sky,29)
  +box(504,87,187,179,tile,fault?pink:steel,14)
  +text(595,254,'גוף מתכתי',fault?pink:steel,27);
 // The load is insulated from its case in the healthy scene.
 s+=path('M547 99V217',steel,5)
  +box(530,129,34,58,ink,steel,2)+text(609,168,'עומס',pale,26)
  +stroke(Lwire,L,t,live)+stroke(Nwire,live?sky:dim,t,!fault);
 if(live)s+=head(173,99,0,L);
 if(!fault)s+=head(172,217,180,sky);
 if(hasRelay){
  if(!live)s+=line(72,99,234,99,gold,6)+line(72,217,234,217,sky,6);
  s+=relay(t,trip,earthFlow);
 }else{
  const measurement=stage==='seven';
  s+=text(337,168,measurement?'Z = 7∠0° Ω':fault?'זרם התקלה':'זרם העומס',measurement?gold:fault?pink:pale,32);
 }
 if(fault){
  s+=stroke('M547 99H691V266',L,t,earthFlow);
  if(earthFlow)s+=head(691,174,90,pink)+pulse(691,99,t,pink);
 }
 s+=text(637,292,'PE',mint,27)+box(60,290,24,62,rod,'none',3)+box(679,290,24,62,rod,'none',3)
   +stroke('M691 266V329M72 329V217',mint,t,earthFlow)
   +dot(691,266,mint,7)+dot(72,217,sky,8);
 if(earthFlow){
  // This dotted return is in the soil. There is no bonding wire between rods.
  s+=path('M679 345H84',gold,6,`stroke-dasharray="12 17" stroke-dashoffset="${-t*57%29}"`)
   +head(182,345,180,gold)+head(576,345,180,gold)+head(72,265,-90,mint);
 }
 const summary=stage==='summary';
 s+=text(360,earthFlow?331:338,summary?'32.86 A':'אדמה',summary?pink:gold,32);
 return s+note(caption,earthFlow?gold:mint);
}

// Zoom into the two electrodes without creating a metallic return.
function electrodes(t,stage){
 const left=stage==='source'||stage==='five',right=stage==='local'||stage==='electrode';
 const both=!left&&!right;
 const alternative=stage==='electrode';
 let s=title(alternative?'תקנה 70  ·  חלופת האלקטרודה':left?'הארקת השיטה במקור':right?'הארקת ההגנה במבנה':'שני תפקידים שונים להארקה')
   +box(14,217,692,138,soil);
 for(const [x,local] of [[175,false],[545,true]]){
  const active=both||local===right,c=active?(local?mint:sky):dim;
  s+=text(x,95,local?'מבנה א׳':'שנאי',c,31)
   +line(x,131,x,226,c,7)+box(x-12,205,24,123,active?rod:steel,'none',3);
  if(local)s+=box(x-56,112,112,51,tile,c)+text(x,148,'PE',c,32);
  else s+=line(x-56,132,x+56,132,c,5)+dot(x,132,c,9)+text(x-83,142,'N',c,30);
  if(active){
   s+=times(3,i=>{
    const r=33+26*i;
    return trace(`M${x-r} 241v18a${r} ${47+i*14} 0 0 0 ${2*r} 0v-18`,i===0?gold:rod,t,.2*i,4);
   })+pulse(x,196,t,c);
  }
  if(!local&&!alternative)s+=text(104,197,'R<tspan dy="7" font-size="72%">E</tspan>',c,31);
 }
 if(stage==='five'||stage==='local'){
  const x=left?175:545;
  s+=box(x-98,251,196,63,ink,gold)+text(x,296,'≤ 5 Ω',gold,39);
 }
 if(alternative)s+=box(391,239,308,93,ink,gold)+text(545,275,'התנגדות מקומית',pale,27)+text(545,315,'R<tspan dy="7" font-size="72%">E</tspan><tspan dy="-7"> ≤ U / IΔn</tspan>',gold,35);
 const noteText={
  electrodes:'שיטה ליד השנאי והגנה ליד המתקן',
  source:'באיור השאלה הסימון נמצא ליד השנאי',
  five:'תקנה 21  ·  התנגדות שקולה של השיטה',
  local:'ב־TT נדרשת גם לולאת תקלה מתאימה',
  electrode:'כאן בודקים את אלקטרודת המתקן'
 }[stage];
 return s+note(noteText);
}

// Separate axes: arrow directions encode phase only, with no comparison
// between the numerical lengths of a voltage, impedance and current.
function phasors(t,result){
 let s=title(result?'זרם התקלה באותו כיוון זוויתי':'הסימן שלפני האפס הוא סימן זווית');
 for(const [i,label,c] of [[0,'230∠0° V',sky],[1,'7∠0° Ω',gold],[2,result?'32.86∠0° A':'0° − 0° = 0°',mint]]){
  const y=102+i*104;
  s+=box(14,y-41,692,87,tile)+text(70,y+13,['U','Z','I'][i],c,38)
   +line(142,y-30,142,y+30,dim,3)+line(142,y,400,y,dim,3)
   +arrow(142,y,364,y,c,t,i*.22)+dot(142,y,c,7)
   +text(550,y+12,label,c,34);
 }
 return s+note('בחילוק מחסרים את הזוויות',gold);
}
function breaker(t,after){
 let s=title(after?'זרם התקלה קטן מזרם העבודה':'בודקים את הגנת זרם היתר');
 for(const [i,label,amps,c] of [[0,'זרם התקלה',32.86,pink],[1,'עומס מבנה א׳',40.73,sky],[2,'מפסק לדוגמה',50,gold]]){
  const y=90+i*101;
  s+=text(677,y,label,pale,29,'start')+text(43,y,amps+' A',c,33,'start')
   +box(42,y+16,636,28,tile)+box(42,y+16,636*amps/50*lerp(t,after?0:i*.16,.91),28,c);
 }
 if(after){
  const x=42+636*32.86/50;
  s+=line(x,97,x,348,pink,4,'stroke-dasharray="6 8"')+pulse(x,120,t,pink);
 }
 return s+note(after?'אי אפשר לסמוך על המפסק לבדו':'מחפשים ניתוק בתוך חמש שניות לכל היותר',after?pink:gold);
}
function conditions(t){
 const positions=[[524,118,'לא ניתן לאפס'],[196,118,'העכבה מונעת']];
 return title('תקנה 68  ·  דוגמה למבנה עם הארקת יסוד')
  +positions.map(([x,y,name])=>box(x-148,y-44,296,113,tile)+text(x,y,name,pale,29)).join('')
  +text(524,163,'TN-C-S',sky,32)+text(196,163,'TT',mint,32)
  +line(196,187,196,222,dim,4)+line(524,187,524,222,dim,4)
  +trace('M524 188V222H360M196 188V222H360',gold,t)
  +dot(360,222,gold,7)+arrow(360,222,360,265,gold,t,.85)
  +box(82,269,556,76,tile,gold)+text(360,316,'האם מותר להסתמך על פחת בלבד?',gold,29)
  +note('העכבה שנמדדה אינה מוכיחה את ההיתר');
}
function ten(t,limit){
 let s=title('תקנה 70  ·  חלופת זרם התקלה')
  +text(360,95,'זרם הפעלה נומינלי אחד',pale,30)
  +box(46,117,56,42,sky)+text(166,150,'IΔn',sky,35)
  +text(360,214,'זרם תקלה של פי עשרה לפחות',pale,30)
  +times(10,i=>box(46+i*63,234,56,43,tile)+box(46+i*63,234,56*lerp(t,i*.11,.35),43,mint));
 if(limit)s+=text(360,336,'230 ÷ 7 ÷ 10 ≈ 3.286 A',gold,37);
 else s+=text(360,336,'I ≥ 10 × IΔn',mint,37);
 return s+note(limit?'גבול בחלופת הלולאה בלבד':'משווים את הזרם הצפוי לעשר יחידות',gold);
}
function home(t){
 const output=box(208,58,304,54,tile,sky)+text(359,97,'מפסק ראשי',pale,29);
 let s=title('לוח דירתי  ·  דוגמה לפחת משותף')+output
  +path('M360 112V149M360 218V250H120V280M360 250V280M360 250H600V280',dim,5)
  +trace('M360 112V149M360 218V250H120V280M360 250V280M360 250H600V280',mint,t)
  +box(180,150,360,68,tile,mint)+text(360,196,'IΔn ≤ 30 mA',mint,37);
 for(const [i,x] of [120,360,600].entries()){
  s+=box(x-96,281,192,62,tile,sky)+text(x,322,'מעגל '+(i+1),pale,30)+pulse(x,277,t+i*.27,sky);
 }
 return s+note('תקנה 29(ד)  ·  כל המעגלים הסופיים');
}
function test(t){
 return title('בודקים בחירה של 30 מיליאמפר')
  +text(360,99,'עשר פעמים זרם ההפעלה',pale,29)
  +times(10,i=>box(46+i*63,126,56,45,tile)+box(46+i*63,126,56*lerp(t,i*.1,.28),45,mint))
  +text(360,229,'10 × 0.030 A = 0.30 A',mint,36)
  +box(52,263,616,79,tile,sky)+text(360,317,'32.86 A ≥ 0.30 A',sky,41)
  +note('תנאי זרם התקלה מתקיים');
}

export function faultScene(t,stage){
 switch(stage){
  case 'earth':case 'loop':case 'tt':case 'seven':case 'rcd':case 'imbalance':case 'disconnect':case 'summary':return circuit(t,stage);
  case 'electrodes':case 'source':case 'five':case 'local':case 'electrode':return electrodes(t,stage);
  case 'zero':case 'current':return phasors(t,stage==='current');
  case 'trip':case 'insufficient':return breaker(t,stage==='insufficient');
  case 'conditions':return conditions(t);
  case 'ten':case 'limit':return ten(t,stage==='limit');
  case 'home':return home(t);
  case 'test':return test(t);
  default:throw Error('Unknown Q2 fault scene '+stage);
 }
}
