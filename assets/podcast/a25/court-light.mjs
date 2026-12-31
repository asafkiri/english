import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,sky,text} from './board.mjs';

// 90624, spring A 2025, Q8. Same point-source approximation and scale in
// both sections. All motion depends only on time within the current cue.
const I=4*5000/(2*Math.PI),h=Math.sqrt(I/80),alpha=Math.atan(10/h);
const ink='#0e2235',slate='#1a3951',court='#17403f',metal='#aec6d8';
const has=(id,set)=>set.split(' ').includes(id);
const fill=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
const oval=(x,y,rx,ry,c,w=3,bg='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${bg}" stroke="${c}" stroke-width="${w}"/>`;
const halo=(x,y,c,t,r=19)=>oval(x,y,r+3*Math.sin(t*3),r+3*Math.sin(t*3),c,4);
const strip=(label,c=pale)=>box(8,368,704,55,slate)+text(360,405,label,c,30);
const dash='stroke-dasharray="9 9"';

// Keep the direction of propagation visible after drawing the ray.
function light(x,y,u,v,t,c=gold,d=0,w=4){
 const k=lerp(t,d,.92);
 if(!k)return '';
 const a=k*(.12+.77*((t-d)*.52%1));
 return line(x,y,x+k*(u-x),y+k*(v-y),c,w)
  +`<g transform="translate(${x+a*(u-x)} ${y+a*(v-y)}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})">`
  +fill('M11 0L-9 -9V9Z',c)+'</g>';
}
function fixture(x,y,c){
 return box(x-37,y-25,74,26,slate,metal,7)+line(x-30,y,x+30,y,c,9)
  +path(`M${x-22} ${y-13}h9m9 0h9m9 0h9`,metal,4);
}

// The original puts B on the left, with lamps numbered clockwise from
// the upper left. Tilt the ground about the B–centre axis for the section.
export function courtPlan(t,id){
 const pole=id==='pole',whole=id==='average',tilt=id==='turn',trap=id==='trap',summary=id==='summary';
 const a=tilt?Math.PI/2*lerp(t,.6,3):0;
 const x=470,y=211+64*Math.sin(a),r=180,b=x-r,z=y-r*h/10*Math.sin(a);
 let s=oval(x,y,r,Math.max(1,r*Math.cos(a)),mint,5,court);
 if(pole||whole||summary){
  for(let j=1;j<=7;j++)s+=oval(x,y,j*25,j*25,'none',0,'#ffcf730a');
 }
 if(whole){
  const R=178*lerp(t,0,2.5);
  s+=oval(x,y,R,R,gold,4,'#ffcf731a')+halo(x,y,sky,t)+dot(x,y,sky)
    +text(x,302,'המגרש כולו',pale,30);
 }else if(pole){
  for(const [i,[dx,dy]] of [[-33,-33],[33,-33],[33,33],[-33,33]].entries()){
   const c=t<i*.45?metal:gold;
   s+=dot(x+dx,y+dy,c,27)+text(x+dx,y+dy+10,i+1,ink,31);
  }
  s+=halo(x,y,gold,t,86);
 }else{
  s+=line(b,y,x,y,mint,6)+arrow(x,y,b+8,y,mint,tilt?60:t,0,5)
   +text(x-r/2,tilt?y+54:y-17,'10 m',mint,32)+text(x,y+54,'מרכז',sky,30)
   +dot(b,y,gold,10)+halo(b,y,gold,t)+text(b,y+60,'B',gold,33);
  if(tilt){
   s+=line(x,y,x,z,sky,8)+line(x,z,b,y,gold,4,dash)+dot(x,z,gold,9);
   if(a>1.2)s+=path(`M${x-21} ${y}v-21h21`,pale,3)+text(x+27,z+57,'h',sky,32);
  }
  s+=dot(x,y,sky,10);
 }
 s+=text(133,70,tilt&&a>1.2?'מבט מהצד':'מבט על',pale,35);
 if(trap){
  s+=line(29,274,226,274,mint,6)+line(202,274,202,165,sky,7)+fixture(202,165,gold)
   +line(29,274,202,165,gold,3,dash)+text(227,218,'h',sky,34)
   +text(114,317,'10 m',mint,31)+text(132,381,'הגובה אנכי',sky,30);
 }else if(summary){
  s+=text(127,165,'במרכז',sky,30)+text(127,208,'80 lx',sky,36)
   +text(127,281,'בשפה',gold,30)+text(127,324,'12.15 lx',gold,36);
 }else{
  const labels=pole?['ארבע נורות','במרכז המגרש']:whole?['הארה ממוצעת','על כל השטח']:tilt?['חתך דרך','המרכז והשפה']:['רדיוס המגרש','מרחק אופקי'];
  s+=text(130,194,labels[0],pale,30)+text(130,240,labels[1],pole?gold:mint,29);
 }
 return s;
}

// The projected equator and meridians separate a solid angle in space
// from an angle on paper. The complete sphere is a reference, not a lamp.
export function sphere(t,id){
 const full=id==='whole',beam=has(id,'ray unitCd'),cut=id==='cut';
 const x=477,y=205,r=173;
 const half=sweep=>`M304 205A173 173 0 0 ${sweep} 650 205`;
 let s=fill(half(0)+'Z',gold,.11)+path(half(0),gold,5)
  +path(half(1),full?gold:dim,4,full?'':dash)
  +oval(x,y,r,37,metal,3)+path('M304 205A173 37 0 0 1 650 205',ink,3,dash);
 if(full||cut)s+=fill(half(1)+'Z',gold,cut ? .11*(1-lerp(t)) : .11);
 for(const dx of [-96,0,96]){
  const m=x+dx;
  s+=path(`M${x} 378Q${m} 368 ${m} 235`,dim,2);
  if(full)s+=path(`M${x} 32Q${m} 43 ${m} 235`,dim,2);
 }
 for(let i=0;i<(full?16:9);i++){
  const a=Math.PI*i/8;
  s+=light(x,y,x+166*Math.cos(a),y+166*Math.sin(a),t,beam?dim:gold,i*.06,3);
 }
 if(beam){
  const a=.97+.14*Math.sin(t*1.9),u=x+165*Math.cos(a),v=y+165*Math.sin(a);
  s+=fill(`M${x} ${y}L${u-20} ${v+13}L${u+20} ${v-13}Z`,gold,.38)
   +light(x,y,u,v,t,gold,0,6)
   +`<g transform="translate(${u} ${v}) rotate(-32)">`+oval(0,0,24,9,gold,3,'#ffcf7380')+'</g>';
 }
 const titles={
  half:['פיזור אחיד','כלפי מטה'],unitCd:['עוצמת אור','בכיוון אחד'],ray:['שטף ליחידת','זווית מרחבית'],
  whole:['כדור שלם','כל הכיוונים'],
  cut:['חצי כדור','מתחת למקור'],halfValue:['חצי כדור','לכל נורה']
 };
 const [one,two]=titles[id]||titles.half;
 const value={unitCd:'1 cd = 1 lm/sr',whole:'4π sr',halfValue:'2π sr'}[id];
 s+=dot(x,y,pale,11)+text(146,152,one,pale,33)+text(146,197,two,pale,32);
 if(!full)s+=text(x,130,'אין פליטת אור',metal,28);
 return s+(value?text(146,274,value,gold,34):'');
}

// Equal angular apertures have different footprints on horizontal ground.
// Project each bounding ray independently so the width follows tan(angle).
function footprint(x,y,g,a,c,t){
 const d=.047*lerp(t,0,1.4);
 const u=x-(g-y)*Math.tan(a+d),v=x-(g-y)*Math.tan(a-d);
 return fill(`M${x} ${y}L${u} ${g}H${v}Z`,c,.24)
  +line(x,y,u,g,c,2)+line(x,y,v,g,c,2)+line(u,g,v,g,c,13);
}

const edgeIds='oblique right height leg alpha tan tanSub ratio degrees epB same cosine cube spread lower resultB longer end';
const angleIds='epB same cosine cube spread lower resultB longer end';
const spreadIds='spread lower longer';
export function courtSide(t,id){
 const edge=has(id,edgeIds),dark=id==='intro',turn=id==='angle',straight=id==='straight';
 const ask=id==='ask',beam=has(id,'on measured units spray flux unitLux focus');
 const result=has(id,'resultB longer end'),rounded=has(id,'check exact');
 const zero=has(id,'zero cos one replace multiply isolate check exact');
 const measured=has(id,'measured ask under outdoor straight')||zero||result;
 const alphaKnown=has(id,angleIds),spread=has(id,spreadIds);
 const x=496,y=68,g=324,b=x-(g-y)*10/h;
 const a=turn?alpha*lerp(t,0,2.2):straight?alpha*(1-lerp(t,0,1.7)):edge?alpha:0;
 const u=x-(g-y)*Math.tan(a);
 let s=box(17,g,677,21,court,'none',4)+line(17,g,694,g,mint,5);
 if(beam){
  const k=id==='on'?lerp(t,0,1.6):1;
  s+=fill(`M${x} ${y}L${x+k*(b-x)} ${y+k*(g-y)}H${x+177*k}Z`,gold,.095);
  for(const [j,dx] of [-406,-306,-206,-106,85,178].entries()){
   s+=light(x,y,x+dx,g-6,t,id==='spray'?sky:gold,j*.13,3);
  }
  if(id==='unitLux'){
   s+=fill('M420 316H548L575 344H447Z',mint,.78)
    +light(x,y,448,g,t,sky)+light(x,y,545,g,t,sky);
  }
 }
 if(edge||turn||straight){
  s+=fill(`M${x} ${y}L${u} ${g}H${x}Z`,gold,.065);
  if(edge&&!spread)s+=line(b,g,x,g,mint,id==='leg'?11:6);
  if(edge&&id!=='oblique')s+=path(`M${x-27} ${g}v-27h27`,pale,4);
 }
 if(spread)s+=footprint(x,y,g,0,sky,t)+footprint(x,y,g,alpha,gold,t);
 s+=line(x,y,x,g,dark?dim:metal,13)+line(x-5,y,x-5,g,slate,4);
 if(!dark){
  const vertical=has(id,'height tan tanSub');
  s+=light(x,y,x,g,t,sky,0,vertical?9:5);
  if(edge||turn||straight||ask)s+=light(x,y,ask?b:u,g,t,gold,0,6);
  // Angle at the light source, measured from the downward vertical.
  if(a>0&&!has(id,'oblique right height leg')&&!spread){
   const r=86,k=a*(turn||straight?1:lerp(t,0,1.1));
   const arc=`M${x} ${y+r}A${r} ${r} 0 0 1 ${x-r*Math.sin(k)} ${y+r*Math.cos(k)}`;
   s+=fill(arc+`L${x} ${y}Z`,gold,.19)+path(arc,gold,5);
   if(!straight&&a>.65)s+=text(alphaKnown?401:439,206,alphaKnown?'57.757°':'α',gold,33);
  }
  if(zero)s+=text(378,193,'α = 0°',gold,32);
 }
 // Draw all four LEDs on the same crossbar. The construction rays start
 // from the single idealised source at its midpoint.
 s+=box(x-89,20,178,43,slate,metal,10);
 for(let i=0;i<4;i++){
  const c=dark||id==='on'&&t<i*.23?dim:gold;
  s+=box(x-79+i*42,31,32,21,c,'none',5);
 }
 s+=dot(x,y,dark?dim:gold,8)+dot(x,g,dark?dim:sky,8);
 if(!beam){
  const c=dark?dim:sky;
  // Preserve the calculator's precision after the rounding demonstration.
  const heightLabel=edge?'≈ 6.30783 m':rounded?'≈ 6.31 m':'?';
  s+=line(x+12,y,636,y,c,2,dash)+line(612,y,612,146,c,4)
   +path('M601 86L612 68L623 86M601 306L612 324L623 306',c,5)
   +line(612,249,612,g,c,4)+text(612,190,'h',c,36)
   +text(612,230,heightLabel,c,edge?29:31);
 }
 if(edge||ask){
  s+=dot(b,g,gold,9)+(spread?'':halo(b,g,gold,t))
   +text(b,378,'B',gold,33)+text(x,378,'מרכז',sky,29);
  if(edge&&!spread)s+=text((b+x)/2,378,'10 m',mint,31);
  if(ask||result)s+=text(b,414,ask?'? lx':'12.15 lx',gold,30)+text(x,414,'80 lx',sky,30);
  if(spread&&!result)s+=text((b+x)/2,412,'אותו מפתח זוויתי',pale,28);
 }else{
  if(measured){
   s+=halo(x,g,sky,t)+line(x,344,x,363,sky,4)
    +box(x-84,355,168,61,slate,sky)+text(x,398,'80 lx',sky,35)
    +text(218,398,'המדידה במרכז',pale,30);
  }else if(id==='unitLux'){
   s+=text(498,398,'1 m²',mint,34)+text(218,398,'שטח לדוגמה',pale,30);
  }else s+=halo(x,g,dark?dim:sky,t)+text(x,397,'מרכז',sky,34);
 }
 const labels={
  intro:'מבט מהצד',on:'ארבע נורות',measured:'מד הארה',ask:'מה קורה בשפה?',seek:'גובה מעל המגרש',
  units:'מהמקור אל המשטח',spray:'דימוי של ממטרה',flux:'שטף מכל נורה',unitLux:'הארה על המשטח',
  focus:'קרניים לכיוונים שונים',full:'הארה בנקודה',angle:'זווית מהאנך',straight:'חזרה אל המרכז',
  multiply:'כפל בגובה בריבוע',isolate:'בידוד הגובה בריבוע',
  under:'מתחת לעמוד',outdoor:'הארה בנקודה',check:'בדיקת הגובה',exact:'גובה מעוגל',
  oblique:'קרן אל שפת המגרש',right:'משולש ישר זווית',height:'הניצב הצמוד',leg:'הניצב שממול',
  alpha:'זווית מהאנך',tan:'ניצב מול וניצב צמוד',tanSub:'רדיוס חלקי גובה',ratio:'יחס בין הניצבים',degrees:'מחפשים זווית',
  same:'עוצמה שווה',spread:'אלומה רחבה יותר בקרקע',lower:'פחות לוקס בשפה',
  longer:'דרך ארוכה יותר',end:'מרכז לעומת שפה'
 };
 const detail={units:'lm  ·  cd  ·  lx',flux:'5,000 lm',unitLux:'1 lx = 1 lm/m²',same:'3,183.10 cd'};
 s+=text(197,53,labels[id]||(edge?'מבט מהצד':'הקרן במרכז'),pale,30);
 if(detail[id])s+=text(197,103,detail[id],gold,32);
 if(has(id,'multiply isolate replace zero cos one check exact')){
  s+=text(173,119,'עוצמת ארבע הנורות',pale,28)+text(173,165,'3,183.10 cd',gold,32);
 }
 if(id==='exact')s+=text(173,232,'לפי הגובה המעוגל',pale,28)+text(173,274,'≈ 79.95 lx',mint,30);
 return s;
}

// Show one electrical input and the total outgoing flux. Values of power,
// combined intensity and the fifth lamp's illuminance have separate cues.
function efficiency(t,id){
 const value=id==='watt'?'50 W':'? W';
 let s=text(360,52,'נורת לד אחת',pale,34)
  +box(23,117,185,164,slate,sky)+text(115,167,'הספק',pale,30)+text(115,226,value,sky,36)
  +box(307,151,106,94,slate,metal)+text(360,210,'LED',pale,31)
  +line(413,162,413,234,gold,9)+light(208,198,302,198,t,sky);
 for(let j=0;j<5;j++)s+=light(421,198,536,119+j*40,t,gold,.48+j*.09);
 return s+text(626,178,'שטף אור',pale,30)+text(626,223,'5,000 lm',gold,31)
  +text(362,322,'נצילות אורית',mint,30)+strip('100 lm/W',mint);
}

export function lamps(t,id){
 if(has(id,'effEq move power powerSub watt'))return efficiency(t,id);
 if(id==='oneCd'){
  let s=text(360,47,'עוצמה של נורה אחת',pale,34)+fixture(360,129,gold)
   +text(134,153,'שטף אור',pale,30)+text(134,200,'5,000 lm',gold,33)
   +text(587,153,'חצי כדור',pale,30)+text(587,200,'2π sr',mint,33);
  for(let j=0;j<7;j++)s+=light(360,132,360+166*Math.sin(.34*(j-3)),132+166*Math.cos(.34*(j-3)),t,gold,.09*j);
  return s+strip('I₁ = ? cd',gold);
 }
 const power=has(id,'load watts'),intensity=has(id,'four total');
 const fifth=has(id,'fifth add answer'),one=has(id,'oneLamp add answer');
 const n=fifth?5:4;
 const title=power?'הזנה אחת לארבע נורות':intensity?'עוצמה לכל נורה':fifth?'הרחבה · נורה חמישית':'הארה במרכז';
 const values={total:'3,183.10 cd',load:'? W',watts:'200 W',answer:'100 lx',recall:'80 lx',linear:'80 lx',oneLamp:'80 lx'};
 const step=132,left=360-(n-1)*step/2;
 let s=text(360,41,title,pale,31);
 if(power)s+=line(left,83,360+1.5*step,83,sky,6);
 if(intensity)s+=text(360,88,'795.775 cd',gold,34);

 for(let j=0;j<n;j++){
  const x=left+j*step,c=j===4?mint:gold;
  if(power)s+=light(x,83,x,156,t,sky,j*.14,5)+dot(x,83,sky,7);
  else s+=text(x,intensity?140:99,j+1,c,30);
  const y=power||intensity?190:149;
  s+=fixture(x,y,c)+light(x,y+11,x,power?247:intensity?301:237,t,c,.18*j,5);
  if(power)s+=text(x,294,'50 W',sky,31);
  if(!power&&!intensity){
   // Equal segments represent contributions at one observation point.
   const k=lerp(t,.18*j+.65,.7);
   s+=box(x-62,244,124,59,slate,c,8)+box(x-60,246,120*k,55,c+'38','none',6);
   if(one)s+=text(x,285,'20 lx',c,30);
  }
 }
 s+=path(`M${left-25} 318v14H345l15 15 15-15H${745-left}v-14`,mint,5);
 return s+strip(values[id]||(intensity?'עוצמה כוללת לאותו כיוון':'? lx'),mint);
}

// Relative lengths use the unrounded point illuminance. Only the final
// comparison cue labels their ratio.
export function compare(t,id){
 const edge=I*Math.cos(alpha)**3/h**2,span=564;
 let s='';
 for(const [i,[name,v,c]] of [['מרכז המגרש',80,sky],['שפת המגרש',edge,gold]].entries()){
  const y=64+151*i;
  const length=span*lerp(t,.12*i,1.65)*v/80;
  s+=text(537,y,name,c,31)+text(156,y,i?'12.15 lx':'80 lx',c,33)
   +box(78,y+21,span,44,slate)+box(78,y+21,length,44,c)
   +line(78+length,y+15,78+length,y+71,pale,4);
 }
 return s+strip(id==='percent'?'≈ 15.19%':'שתי הקריאות באותו קנה מידה',pale);
}

// Cross-section, not to scale. The upper edge is at y=64, the outer
// crown of the conduit at y=202. Do not measure to the cable or its axis.
export function trench(t,id){
 const depth=has(id,'minimum crown last'),measure=depth||has(id,'reg road');
 const x=503,y=307,r=105,top=y-r,grade=64;
 let s=box(13,grade,694,357,'#483a32','none',5);
 for(let j=0;j<8;j++){
  s+=box(14+86.5*j,grade,85,32,dim,ink,4);
  s+=path(`M${25+86*j} 107l6 4 4-3m26 288l6 4 4-3`,'#7c6652',3);
 }
 s+=line(14,grade,706,grade,pale,5)
  +text(360,43,'פני האספלט והריצוף',pale,33)
  +dot(x,y,metal,r)+dot(x,y,ink,r-14)
  +dot(x,y+14,dim,71)+dot(x,y+14,'#182431',63);
 // Show jacket, individual insulation and copper separately.
 for(const [dx,dy,c] of [[-26,-1,'#a46648'],[26,-1,'#3482cb'],[0,42,'#fbd562']]){
  const u=x+dx,v=y+dy;
  s+=dot(u,v,c,24);
  if(!dx)s+=fill(`M${u-24} ${v}a24 24 0 0 0 48 0Z`,'#24a469');
  s+=dot(u,v,'#ffb577',11)+dot(u-3,v-4,'#ffe0af',4);
 }
 if(measure){
  s+=line(76,top,x,top,gold,4,dash)+arrow(86,grade+2,86,top-2,gold,t,0,7)
   +dot(x,top,gold,8)+halo(x,top,gold,t,15)
   +text(260,165,depth?'≥ 40 cm':'? cm',gold,38)
   +text(222,257,'ראש הצינור',gold,32);
  if(id==='road')s+=text(209,319,'בהנחה שאין חציית',pale,29)+text(209,360,'כביש או מסילה',pale,29);
  else s+=text(222,344,depth?'עומק מזערי':'עומק התקנה',pale,31);
 }else{
  s+=text(360,158,'צינור באדמה',metal,31)+arrow(461,152,x,top-4,metal,t,0,4)
   +text(192,254,'כבל תלת־גידי',pale,32)+arrow(329,246,445,295,sky,t,.45,4);
  if(id==='chosen')s+=text(190,338,'Cu  3 × 1.5 mm²',sky,33);
  if(id==='method')s+=text(190,311,'בידוד',sky,29)+text(190,358,'70 °C',sky,35);
  if(id==='soil')s+=text(192,335,'חתך בקרקע',sky,30);
 }
 return s;
}
