import {mint,sky,gold,pink,pale,dim,text,box,dot,path,line,arrow,lerp,flow,ground} from '../s26/board.mjs';

const ink='#091827',tile='#17364d',steel='#a5c3d7',violet='#d2adff';
const title=s=>text(360,42,s,pale,33);
const caption=(s,c=mint)=>box(10,365,700,55,tile)+text(360,402,s,c,30);
const pulse=(x,y,r,t,c)=>`<circle cx="${x}" cy="${y}" r="${r+4*Math.sin(4*t)}" fill="none" stroke="${c}" stroke-width="4"/>`;
const trace=(d,c,t,w=7,span=.85)=>path(d,c,w,`pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,0,span)}"`);
const tip=(x,y,angle,c)=>`<path transform="translate(${x} ${y}) rotate(${angle})" d="M8 0L-10 -11V11Z" fill="${c}"/>`;
const earth=(x,y)=>ground(x,y).replaceAll(sky,mint);

function person(x,y,scale,reach,c){
 return `<g transform="translate(${x} ${y}) scale(${scale})">`
  +path('M0 -83L-15 -42L-28 -4H-40M0 -83L17 -48L25 -4H11',c,15)
  +path('M0 -82L-7 -138',c,32)+dot(-12,-176,c,23)
  +path(reach?'M-7 -138L-44 -123L-84 -143':'M-7 -138L-36 -112L-39 -79',c,14)
  +path('M-7 -138L23 -112L20 -76',c,14)+'</g>';
}

// The cutaway shows the insulation ending at the damaged point. A fault
// voltage and a path through the person are introduced in separate cues.
function street(id,t){
 const shot={
  touch:['עמוד תאורה נגיש','מגע בעמוד','יד על המתכת','כפות רגליים על הקרקע'],
  hidden:['מה מסתתר בעמוד?','מוליך מבודד','בידוד שלם','המעטפת מפרידה בין המופע למתכת'],
  break:['פגיעה בבידוד','בידוד פגום','המוליך חשוף','המוליך עלול לגעת במתכת'],
  danger:['מתח על המתכת','מגע במופע','סכנת חישמול','עלול להופיע מתח בין העמוד לקרקע'],
  exposed:['העמוד נמצא בשטח נגיש','','','אנשים ליד המגרש עלולים לגעת בו'],
  insulated:['דוגמה בלבד · בידוד כפול','גוף התאורה','בידוד כפול','בשאלה אין נתון על בידוד כפול'],
  casing:['גם העמוד עשוי מתכת','מתכת נגישה','עמוד התאורה','יש לבדוק גם את החיווט בתוך העמוד'],
  wire:['מסלול המופע בתוך העמוד','מוליך המופע','אל גוף התאורה','המופע עובר בתוך עמוד המתכת'],
  fault:['פגיעה מקומית בבידוד','אזור פגוע','מוליך חשוף','הבידוד אינו מפריד עוד בנקודת הפגיעה'],
  metal:['המופע נוגע במתכת','מגע חשמלי','מתח על העמוד','סכנה גם כשהליקוי נסתר מן העין'],
  hazard:['מגע בעמוד בזמן תקלה','יד על המתכת','רגליים בקרקע','זרם עלול לעבור דרך הגוף אל הקרקע'],
  protect:['מה דורש הגנה?','עמוד המתכת','חלק נגיש','נבחן איך להגן בפני חישמול']
 }[id];
 const [heading,first,second,note]=shot;
 const active=['danger','metal','hazard'].includes(id);
 const damaged=active||['break','fault'].includes(id);
 const bare=['hidden','wire','break','fault','casing','metal','danger','hazard'].includes(id);
 const c=damaged?pink:sky;
 let s=title(heading)+line(23,342,697,342,dim,8)
  +box(461,73,74,265,bare?ink:steel,active?pink:steel,6)
  +box(408,64,127,31,steel,steel,5)+box(355,57,100,50,tile,steel,7)
  +box(362,95,85,14,gold)+box(436,326,124,14,active?pink:steel)
  +person(619,330,1,true,pale);
 if(id==='exposed'){
  return s+person(98,330,.83,false,steel)+person(226,330,.93,false,sky)
   +person(314,330,.63,false,mint)+caption(note,sky);
 }
 s+=box(12,72,288,245,tile)+text(156,118,first,pale,32)+text(156,287,second,c,30);
 if(bare){
  const b=damaged?29*(active?1:lerp(t,0,.68)):0;
  const bend=active?37*(id==='hazard'?1:lerp(t,0,.57)):0;
  s+=path(`M498 310V${190+b}M498 ${190-b}V80H456`,sky,23)
   +path(`M498 310V219L${498+bend} 190L498 161V80H456`,gold,7);
  if(id==='wire'||id==='hidden')s+=trace('M498 310V80H456',pale,t,5,1.25);
  if(damaged)s+=pulse(508,190,44,t,pink);
  if(active){
   s+=trace('M535 190V327M535 190V93',pink,id==='hazard'?2:t-.5,10);
   if(bend>36)s+=dot(535,190,pink,10);
  }
 }
 if(['hidden','wire','fault','break'].includes(id)){
  s+=dot(156,189,sky,52)+dot(156,189,gold,30)+text(156,200,'L',ink,32)
   +arrow(305,190,454,190,c,t);
  if(damaged)s+=path('M187 189H212',tile,20)+line(179,189,196,189,gold,11);
 }else if(id==='insulated'){
  s+=box(109,143,94,94,'none',sky,0)+box(129,163,54,54,'none',sky,0)
   +arrow(304,146,353,107,sky,t);
 }else if(id==='touch'||id==='hazard'){
  s+=line(84,153,228,153,steel,6)+line(84,229,228,229,dim,6)
   +arrow(156,161,156,218,c,t)+pulse(535,187,21,t,c);
  if(id==='hazard')s+=trace('M535 187L575 207L612 192L619 247L604 288L591 326V342',pink,t,9,1.4)
   +tip(617,236,83,pink)+tip(595,309,108,pink);
 }else{
  s+=arrow(305,190,455,190,c,t)
   +path('M139 148H183L156 180H191L128 240L143 200H118Z',c,5);
 }
 return s+caption(note,c);
}

// Only the fault loop is shown. In TT the two electrodes are separate.
// In the TN-S example the neutral point is bonded to PE at the source.
function earthing(id,t){
 const tn=['tn','names','returnTN'].includes(id);
 const complete=['loop','returnTN'].includes(id);
 const stage=tn?3:['tt','local','bond','ohms','loop'].indexOf(id);
 const leg='M75 129V95H194M275 95H398V145H548V196';
 const back=tn?'M548 196V223H75':'M548 196H645V254';
 const note={
  tt:'מהעמוד נחפש מסלול חזרה למקור',local:'אלקטרודה מקומית נפרדת מהארקת המקור',
  bond:'מוליך ההגנה מחבר את העמוד לאלקטרודה',ohms:'הגבול כולל חמישה אוהם · תקנה 49',
  loop:'בודקים גם ניתוק לפי תקנה 42',tn:'דוגמה עם מוליך הגנה נפרד מהאפס',
  names:'באיור המוליכים נפרדים כבר במקור',returnTN:'חזרה דרך מוליך ההגנה לנקודת המקור'
 }[id];
 let s=title(tn?'איפוס':'הארקת הגנה')
  +text(38,105,'L',gold)+text(37,233,'N',sky)+dot(75,158,pale,31)+dot(75,158,ink,27)
  +path('M55 158q10 -31 20 0t20 0',pale,4)+text(160,192,'מקור',steel,29)
  +box(194,76,81,38,tile,sky,6)+line(194,95,275,95,pink)
  +text(234,149,'מבטח',sky,28)+box(514,80,34,129,tile,steel,4)+box(514,70,106,22,tile,steel,4)
  +path('M531 145V81H603',dim,4)+text(619,153,'תקלה',pink,29)
  +path(leg,pink)+dot(548,145,pink,9)+pulse(548,145,16,t,pink)
  +line(75,189,75,254,pale)+dot(75,223,sky)+earth(75,254);
 if(!complete){
  if(id==='tt'||id==='tn')s+=trace(leg,pale,t,4,1.3);
  else s+=tip(341,95,0,pink)+tip(463,145,0,pink);
 }
 if(tn){
  s+=text(630,242,'TN-S',mint,30)+text(319,207,'PE',mint,28)
   +text(360,323,id==='names'?'TN-S   /   TN-C-S':'חזרה מתכתית למקור',pale,32);
 }else{
  s+=text(207,249,'הארקת המקור',steel,28)+text(665,91,'TT',mint,32);
  if(stage>=1)s+=earth(645,254)+text(487,249,'אלקטרודה מקומית',steel,28);
  if(stage>=2)s+=text(602,185,'PE',mint,28);
  if(id==='ohms')s+=box(220,273,280,70,tile,mint)+text(360,321,'R<tspan dy="7" font-size="26">E</tspan><tspan dy="-7"> ≤ 5 Ω</tspan>',mint,40);
 }
 if(stage>=2){
  s+=path(back,mint,7)+dot(548,196,mint);
  if(id==='bond'||id==='tn')s+=trace(back,pale,t,4);
 }
 if(complete){
  s+=flow(leg,t,pink)+flow(back,t,mint)+tip(340,95,0,pink)+tip(462,145,0,pink);
  if(tn)s+=tip(358,223,180,mint)+flow('M75 223V189',t,mint);
  else{
   s+=flow('M75 254V189',t,gold)+tip(75,213,-90,gold)
    +path('M645 284V327H75V284',gold,7,`stroke-dasharray="15 12" stroke-dashoffset="${-t*52%27}"`)
    +tip(468,327,180,gold)+tip(195,327,180,gold)+text(360,304,'דרך האדמה',gold,30);
  }
 }
 return s+caption(note);
}

// Both live conductors pass through the same sensing core. An earth
// leakage path bypasses it. Trip and PE continuity remain distinct.
function differential(id,t){
 const trip=id==='trip',after=id==='safety';
 const k=after?1:trip?lerp(t,1.5,.42):0;
 const leakage=after||trip;
 const on=k===0;
 const c=leakage&&on?pink:violet;
 const core=`<ellipse cx="287" cy="193" rx="60" ry="108" stroke="${c}" stroke-width="12" fill="none"/>`;
 let s=(id==='permit'?text(412,42,'מפסק מגן · תקנה',pale,33)+text(207,42,'68(4)',pale,33):title('מפסק מגן הפועל בזרם דלף'))
  +box(65,64,313,260,tile,dim)+core
  +text(26,148,'L',gold)+text(26,259,'N',sky)
  +text(286,204,'ΔI',c,32)
  +box(614,103,37,151,tile,steel,6)+box(570,85,81,22,tile,steel,4)
  +text(570,290,'PE',mint,30)+path('M651 227V305',mint,8)+dot(651,227,mint)+earth(651,305);
 for(const [y,col] of [[138,gold],[249,sky]]){
  const d=y===138?'M176 138H464V167':'M464 220V249H176';
  const input=y===138?'M49 138H96':'M96 249H49';
  s+=on?flow(input,t,col)+flow(d,t,col):path(input,col)+path(d,dim);
  s+=line(96,y,96+80*Math.cos(.48*k),y-80*Math.sin(.48*k),sky,7)
   +dot(96,y,pale)+dot(176,y,pale);
  if(on)s+=tip(402,y,y===138?0:180,col);
 }
 s+=path('M136 '+(138-40*Math.tan(.48*k))+'v111',sky,4,'stroke-dasharray="7 9"')
  +path('M287 85A60 108 0 0 1 287 301',c,12)
  +dot(464,193,on?gold:dim,29)+dot(464,193,on?'#ffe1a5':ink,25)
  +path('M445 174L483 212M445 212L483 174',on?ink:dim,4);
 if(leakage){
  const fault='M464 138H541V191H651V227';
  s+=dot(464,138,on?pink:dim)+dot(651,191,pink,9)
   +(on?flow(fault,t,pink)+flow('M651 227V305',t,mint)
    +tip(590,191,0,pink)+tip(651,279,90,mint):path(fault,dim));
  s+=text(553,230,on?'דלף':'תקלה',pink,28);
  if(on)s+=pulse(287,193,36,t,pink);
 }
 const note=after?'מוליך ההגנה נשאר מחובר':trip?(on?'זרם הדלף עוקף את הטבעת':'המגעים נפתחים יחד'):
  id==='permit'?'לעמוד מוליך · בכפוף לתנאי ההיתר':'הטבעת משווה בין הזרמים';
 return s+caption(note,c===pink?pink:mint);
}

export function electric(id,t){
 if(['tt','local','bond','ohms','loop','tn','names','returnTN'].includes(id))return earthing(id,t);
 if(['rcd','permit','trip','safety'].includes(id))return differential(id,t);
 return street(id,t);
}
