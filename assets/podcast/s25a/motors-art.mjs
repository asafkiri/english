// Summer A 2025, Q6. Motion depends only on the current cue's clock.
// An arrow denotes a contribution or energy path, never an AC polarity.
import {sky,mint,gold,pink,pale,dim,text,box,dot,path,line,arrow,flow,lerp,ground} from '../s26/board.mjs';

const tile='#173750', ink='#0e2337', copper='#a9613b', dash='stroke-dasharray="8 9"';
const top=s=>text(360,37,s,pale,32);
const bottom=(s,c=pale)=>box(7,371,706,53,tile)+text(360,407,s,c,29);
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ring=(x,y,r,c,w=5,fill='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+fill+'" stroke-width="'+w+'"/>';
const trace=(d,c,t,delay=0,dur=1.2,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,dur))+'"');
const ac=(x,y,c)=>ring(x,y,32,c)+path('M'+(x-21)+' '+y+'q10-24 21 0t21 0',c,5);
const tr=(x,y,a=sky,b=mint)=>ring(x-16,y,32,a)+ring(x+16,y,32,b);
const motor=(x,y,i,c)=>ring(x,y,36,c,5,ink)+text(x,y+10,'M'+i,c,29);
const bolt=(x,y,t)=>ring(x,y,15+4*Math.sin(t*4),pink,4)+dot(x,y,pink,8)
 +path('M'+(x+29)+' '+(y-29)+'l-12 23h17l-14 29',gold,6)+text(x+62,y+10,'A',pink,33);
// Keep numeric measurements and SI symbols in reading order inside Hebrew notes.
const si=s=>'\u2066'+s+'\u2069';

function network(id,t){
 const modes={
  point:['נקודת הקצר על הפס השני','A  ·  BB2'],
  overview:['מפת ההזנה','מהרשת דרך השנאי אל שני הפסים'],
  buses:['פסי צבירה','כל פס מחבר כמה ענפים'],
  source:['הספק הקצר של רשת ההזנה','Sₖ = 500 MVA'],
  mv:['כבל המתח הגבוה','33 kV  ·  100 m'],
  esBranch:['ענף צדדי לפני השנאי','ES  ·  המגע פתוח'],
  transformer:['השנאי מוריד את מתח הקו','33 kV  →  ?'],
  secondary:['צד המתח הנמוך של השנאי','33 kV  →  0.4 kV  =  400 V'],
  bank:['שבעה כבלים במקביל','50 מטר בכל מסלול'],
  feeder:['מהפס הראשון לשני','עוד 40 מטר בדרך אל הקצר'],
  motors:['המנועים מחוברים לפס השני','המרחק להדקי המנועים זניח']
 };
 const [heading,note]=modes[id];
 const transformer=id==='transformer'||id==='secondary';
 const active=segment=>id===segment?gold:['overview','buses','point'].includes(id)?sky:dim;
 const wire=(d,s)=>id===s?flow(d,t,gold):path(d,active(s),5);
 const bus=id==='buses'?gold:pale,m=active('motors'),es=active('esBranch');
 let s=top(heading)+ac(54,164,active('source'))+text(60,106,'רשת',active('source'),28)
  +wire('M86 164H197','mv')+text(114,222,'100 m',active('mv'),25)
  +line(158,164,158,227,es,5)+dot(158,164,es,6)+dot(158,227,es,6)+line(158,227,126,264,es,5)
  +dot(158,277,es,6)+line(158,277,158,308,es,5)+ground(158,308)+text(86,273,'ES',es,29)
  +tr(245,164,active('transformer'),transformer?mint:active('transformer'))
  +text(245,98,'T1',active('transformer'),30)
  +wire('M293 164H405','bank')+text(343,217,'7 × 50 m',active('bank'),25)
  +line(405,100,405,292,bus,9)+text(405,83,'BB1',bus,28)
  +wire('M405 164H530V230','feeder')+text(463,211,'40 m',active('feeder'),25)
  +line(530,90,530,316,bus,9)+text(530,77,'BB2',bus,28)
  +line(530,104,620,104,m,5)+line(530,307,620,307,m,5)
  +motor(656,104,1,m)+motor(656,307,2,m)+bolt(530,230,t);
 if(transformer)s+=ring(245,164,54+3*Math.sin(4*t),id==='secondary'?mint:gold,3);
 if(id==='source')s+=ring(54,164,43+4*Math.sin(4*t),gold,3);
 if(id==='esBranch')s+=arrow(264,296,176,251,gold,t);
 if(id==='motors')s+=repeat(2,i=>ring(656,i?307:104,47+4*Math.sin(t*4+i),mint,3));
 if(id==='buses'||id==='point'||id==='feeder')s+=flow('M530 164V214',t,gold);
 if(id==='buses')s+=flow('M405 104V286',t,gold);
 if(id==='bank')s+=line(291,185,291,342,dim,3,dash)+line(394,185,394,342,dim,3,dash)
  +line(291,258,291,342,pale,4)+line(394,258,394,342,pale,4)
  +repeat(7,i=>wire('M291 '+(258+14*i)+'H394','bank'));
 if(id==='overview')s+=trace('M86 164H197M293 164H530V216',gold,t,0,2.3);
 return s+bottom(note,gold);
}

function fault(id,t){
 return top('קצר תלת־מופעי בנקודה A')+text(367,86,'BB2',pale,28)+line(496,117,496,305,pink,9)
  +repeat(3,i=>{
   const y=117+94*i,c=[sky,mint,gold][i];
   return text(78,y+9,'L'+(i+1),c)+flow('M120 '+y+'H496',t,c)
    +arrow(325,y,430,y,pale,t,i*.14,4)+dot(496,y,pink,9);
  })+bolt(496,211,t)+bottom('שלושת המופעים נפגשים בקצר',pink);
}

function winding(x,y,r,star,t,c,neutral=false){
 const pts=Array.from({length:3},(_,i)=>{
  const a=i*2*Math.PI/3;
  return [x+Math.sin(a)*r,y-Math.cos(a)*r];
 });
 let s=pts.map(([a,b],i)=>{
  const [u,v]=star?[x,y]:pts[(i+1)%3];
  return line(a,b,u,v,dim,5)+trace('M'+a+' '+b+'L'+u+' '+v,c,t,i*.14,.8,7)+dot(a,b,pale,6);
 }).join('');
 if(star)s+=dot(x,y,c,7);
 if(neutral)s+=line(x,y,x+r,y,c,4)+ring(x+r,y,6,c,3,ink);
 return s;
}
function groups(id,t){
 const primary=id!=='conflict',second=id==='dyn';
 let s=top('קבוצת החיבורים של השנאי')+text(396,90,'צד גבוה',sky,28)+text(598,90,'צד נמוך',mint,28);
 for(const i of [0,1]){
  const y=163+i*133,show=i?second:primary;
  s+=box(18,y-55,684,117,tile)+text(145,y-10,i?'בשרטוט':'בשורת הנתונים',pale,28)
   +text(145,y+38,show?(i?'Dyn11':'YNd11'):'?',gold,36);
  if(show)s+=winding(396,y+10,53,!i,t,sky,!i)+winding(598,y+10,53,!!i,t,mint,!!i);
  else s+=tr(498,y,dim,dim)+arrow(261,y+14,417,y+14,dim,t,i*.33,4);
 }
 return s+bottom(second?'מיקום הכוכב והמשולש מתחלף':primary?'נקודת האפס נגישה בצד הגבוה':'משווים את הנתונים לסימון מעל השנאי');
}
function clock(id,t){
 const a=id==='clock12'?0:Math.PI/6*lerp(t,0,1.1);
 let s=top('קוראים את מספר השעון')+ring(212,212,149,dim,4)
  +repeat(12,i=>text(212+125*Math.sin(i*Math.PI/6),220-125*Math.cos(i*Math.PI/6),i||12,!i?sky:i===11&&a?mint:pale,24))
  +arrow(212,212,212,111,sky,id==='clock12'?t:60)+text(527,114,'צד גבוה',sky,29)+text(527,154,'12',sky,32);
 if(id!=='clock12')s+=arrow(212,212,212-101*Math.sin(a),212-101*Math.cos(a),mint)
  +text(527,226,'צד נמוך',mint,29)+text(527,266,'11',mint,32);
 if(id==='lead')s+=path('M212 141A71 71 0 0 0 '+(212-71*Math.sin(a))+' '+(212-71*Math.cos(a)),gold,5)+text(527,333,'360° ÷ 12 = 30°',gold,29);
 return s+dot(212,212,pale,9)+bottom(id==='clock12'?'כיוון הייחוס למעלה':id==='lead'?'הצד הנמוך מקדים ב־30 מעלות':'בשתי הקבוצות השעון מראה 11');
}
function balance(id,t){
 const vector=(i,k)=>[k*Math.cos(i*2*Math.PI/3-t*.7),k*Math.sin(i*2*Math.PI/3-t*.7)];
 const colors=[sky,mint,gold];
 let s=top('שלושה זרמים מאוזנים בהפרש של 120°')+ring(180,207,139,dim,3)+text(535,92,'חיבור וקטורי',pale,27);
 const [dx,dy]=vector(.25,53);
 let x=535-dx,y=222-dy;
 for(const i of [0,1,2]){
  const [u,v]=vector(i,120),[a,b]=vector(i,92),c=colors[i];
  s+=arrow(180,207,180+u,207+v,c)+arrow(x,y,x+a,y+b,c,t,.55*i,6);
  x+=a;y+=b;
 }
 return s+dot(x,y,pale,7)+dot(180,207,pale,8)+bottom('סכום וקטורי הזרם הוא אפס',mint);
}


function limits(id,t){
 const rule=['rule','single','triple'].includes(id),single=id==='single',triple=id==='triple';
 let s=top(rule?'אמת מידה 41 · חיבור מנועים':'קוראים את ההספק הנקוב');
 for(const i of [0,1]){
  const y=138+i*145,c=i?mint:sky,p=i?34:45,limit=id==='threshold',known=triple||!i&&single;
  s+=box(18,y-62,684,125,tile)+motor(96,y,rule?'':i+1,c);
  if(rule){
   s+=repeat(i?3:1,j=>{const v=y+(i?14*(j-1):0);return trace('M30 '+v+'H61',c,t,.15*j,.65,4)})
    +text(276,y+9,i?'תלת־מופעי':'חד־מופעי',c,30)+text(548,y+11,known?'P > '+(i?3.7:2.5)+' kW':'?',known?gold:dim,33);
   if(known)s+=trace('M432 '+(y+31)+'h232',gold,t);
  }else{
   s+=text(235,y-8,p+' kW',c,33)+box(157,y+12,478,22,ink)+box(157,y+12,478*p/50*lerp(t,0,.9),22,c);
   if(limit)s+=line(192.4,y+1,192.4,y+47,gold,5)+text(527,y-9,'3.7 kW',gold,30)+line(192.4,y+2,453,y-18,gold,3);
   if(id==='beta')s+=text(527,y-8,i?'β = 1':'β = 0.75',gold,30);
  }
 }
 return s+bottom(rule?'לפי מספר המופעים · יולי 2024':id==='threshold'?'שניהם מעל הסף לתלת־מופעי':id==='beta'?'האם מקדם ההעמסה משנה את ההשוואה?':'שני מנועים תלת־מופעיים',gold);
}
function start(id,t){
 const down=id==='dip',k=down?Math.sin(Math.PI*lerp(t,.1,3.7)):0;
 let s=top(down?'שקיעת מתח אצל צרכן סמוך':'קו הזנה משותף לשני צרכנים')
  +ac(54,171,sky)+flow('M86 171H150',t,sky)+box(150,146,110,50,tile,gold,4)+text(205,182,'Z',gold,31)
  +text(205,116,'עכבת הקו',gold,27)+flow('M260 171H388V107H593',t,mint)
  +flow('M388 171V288H593',t,sky)+dot(388,171,pale,8)+motor(629,107,'',mint)
  +text(490,86,'התנעה',mint,27)+arrow(429,107,522,107,pale,t,.2,4)
  +box(593,251,71,74,tile,sky,4)+line(596,322,660,254,sky,4)
  +text(505,341,'צרכן נוסף',sky,27)+arrow(429,288,522,288,pale,t,.15,4);
 if(id==='eight')s+=repeat(8,i=>box(36+39*i,243,30,62*lerp(t,.12*i,.5),i?gold:sky,'none',5))+text(185,344,'8 × Iₙ',gold,30);
 if(down)s+=text(73,296,'U',sky,31)+box(111,264,221,38,tile)+box(111,264,221-102*k,38,gold)+line(332,238,332,328,pale,3,dash);
 return s+bottom(down?'מפל מתח גדול יותר על הקו המשותף':id==='eight'?'זרם ההתנעה הישירה לפי השאלה':'המנוע והצרכן מחוברים אחרי אותה עכבה');
}

// Four slots in the order of the narration. A new method remains hidden
// until it is introduced; the expanded sketch explains the active slot.
function methods(id,t){
 const labels=['כוכב–משולש','שנאי עצמי','מתנע רך','וסת תדר'];
 const n=({methods:-1,star:0,starVolts:0,delta:0,auto:1,soft:2,vfd:3})[id];
 let s=repeat(4,i=>box(6+178*i,6,174,60,tile,i===n?mint:dim)+text(93+178*i,46,i>n?i+1:!i&&n===0&&id!=='delta'?'כוכב':labels[i],i===n?mint:pale,26));
 if(n<0)return s+ac(74,209,sky)+flow('M106 209H221',t,sky)+box(221,148,256,122,tile,mint)
   +text(349,221,'מתנע',mint,36)+flow('M477 209H592',t,mint)+motor(628,209,'',mint)+bottom('ארבע שיטות להתנעת מנוע');
 if(!n){
  const delta=id==='delta',y=202;
  s+=winding(189,y,118,!delta,t,mint)+text(189,326,delta?'Δ':'Y',mint,36)
   +text(525,131,'מתח בין קווים',sky,28)+text(525,174,'400 V',sky,35)
   +text(525,247,'מתח על סליל',gold,28)+text(525,292,delta?'400 V':id==='starVolts'?'230.94 V':'?',gold,35);
  if(delta)s+=trace('M87 261H291',gold,t,.6);else s+=trace('M189 84V202',gold,t,.6);
  return s+bottom(delta?'כל סליל מחובר בין שני קווים':'כל סליל מחובר לנקודת הכוכב');
 }
 if(n===1){
  const full=lerp(t,1,1.4);
  s+=text(99,226,'הזנה',sky,29)+line(99,107,278,107,sky,5)+line(99,323,575,323,sky,5)
   +path('M278 107'+'q-58 18 0 36'.repeat(6),sky,6)+dot(278,215,gold,8)+flow('M278 215H539',t,mint)
   +path('M575 251V323',mint,5)+motor(575,215,'',mint)
   +text(434,131,'הסתעפות',gold,27)+arrow(385,146,294,204,gold,t,0,5)
   +box(619,114,32,193,tile)+box(619,307-96.5*full,32,96.5*full,mint);
  return s+bottom('מתח מופחת בתחילת ההתנעה');
 }
 const vfd=n===3;
 let ref='',d='';
 for(let i=0;i<=320;i++){
  const u=i/320,x=51+622*u,a=2*Math.PI*(vfd?1.5*u+2.5*u*u:4*u),skip=!vfd&&a%Math.PI>0&&a%Math.PI<Math.PI*(.8-.09*Math.floor(a/Math.PI));
  const at=y=>(i?'L':'M')+x+' '+(204-y);
  ref+=at(98*Math.sin(a));
  d+=at(skip?0:98*Math.sin(a)*(vfd ? .26+.74*u : 1));
 }
 s+=line(43,204,679,204,dim,3)+line(51,96,51,314,dim,3)
  +(vfd?'':path(ref,dim,3,dash))+trace(d,mint,t,0,1.8,6)
  +arrow(60,329,664,329,gold,t,0,4)+text(362,360,'זמן',gold,25);
 return s+bottom(vfd?'התדר והמתח עולים בהדרגה':'זמן ההולכה גדל בכל חצי מחזור');
}

function earth(id,t){
 const named=id==='esName',feed=id==='esOpen'||named,bond=id==='induction';
 const c=feed?sky:bond?mint:pale;
 if(id==='esGround'){
  let s=top('המופעים בקטע המבודד מחוברים לאדמה')
   +line(118,64,118,292,dim,3,dash)+line(602,64,602,292,dim,3,dash);
  for(let i=0;i<3;i++){
   const y=96+67*i,wire=[sky,mint,gold][i];
   s+=text(67,y+9,'L'+(i+1),wire,27)+line(133,y,587,y,wire,6)+dot(360,y,wire);
   const k=lerp(t,.25*i,1.8),u=Math.min(2*k,1);
   if(k<1)for(const sign of [-1,1])s+=dot(360+sign*(1-u)*135,y+(325-y)*Math.max(0,2*k-1),pale,7);
  }
  return s+line(360,96,360,325,mint,5)+ground(360,325)+text(448,299,'ES',gold,31)
   +bottom('מנתק הארקה · אחרי בידוד ואימות היעדר מתח',mint);
 }
 let s=top(named?'מנתק הארקה':feed?'הענף שלפני השנאי':bond?'השפעת קו סמוך':'מנתק הארקה · קטע מבודד')
  +ac(59,158,feed?sky:dim)+path('M91 158H158l59 '+(feed?0:-44),feed?sky:dim)
  +line(218,158,480,158,c,7)+path('M480 158l59 '+(feed?0:-44),feed?sky:dim)
  +line(540,158,602,158,feed?sky:dim,5)+tr(650,158,feed?sky:dim,feed?mint:dim)
  +[158,218,480,540].map(x=>dot(x,158,pale,7)).join('')
  +line(351,158,351,214,c,6)+dot(351,158,c)+dot(351,214,pale,6)
  +line(351,214,bond?351:303,bond?283:259,bond?mint:gold,6)+dot(351,283,pale,6)
  +line(351,283,351,327,sky,6)+ground(351,327)+text(242,262,'ES',gold,31);
 if(feed)s+=flow('M91 158H602',t,sky)+arrow(497,297,377,250,gold,t)+text(351,104,'33 kV',sky,30);
 if(bond)s+=flow('M104 74H608',t,pink)+repeat(4,i=>path('M'+(258+62*i)+' 87q-32 32 0 60',gold,3+Math.sin(t*6)));
 if(bond)s+=repeat(5,i=>{
  const k=lerp(t,i*.18,1.6);
  return k<1?dot(243+54*i+(108-54*i)*Math.min(2*k,1),158+165*Math.max(0,2*k-1),gold,7):'';
 });
 if(!feed&&!bond)s+=text(192,91,'בידוד',pink,25)+text(508,91,'בידוד',pink,25);
 if(!feed&&!bond)s+=ring(218,158,16+3*Math.sin(4*t),pink,3)+ring(540,158,16+3*Math.sin(4*t),pink,3);
 return s+bottom(named?'ES  ·  Earthing Switch':feed?'המגע פתוח במצב הזנה':bond?'מנתק הארקה · מסלול לאדמה בקטע המבודד':'ההמחשה אינה היתר למגע',bond?mint:gold);
}


// Reduce each element separately before summing the series path.
function equivalent(id,t){
 const transformer=['tr','trDone'].includes(id),units=id==='units',done=id==='xsDone'||id==='trDone';
 const heading=transformer?'מייצגים את השנאי בהיגב':units?'בוחרים יחידות לעכבה':'כל העכבות בצד המתח הנמוך';
 let s=top(heading)+ac(73,147,sky)+flow('M105 147H269',t,sky)+tr(317,147)
  +flow('M365 147H605',t,mint)+line(605,84,605,201,pale,8)+text(663,154,'BB2',pale,26)
  +text(118,87,'33 kV',sky,28)+text(317,87,'T1',gold,28)+text(491,119,'400 V',mint,31);
 if(units)return s+box(30,240,660,104,tile)+text(180,305,'V² / kVA',sky,33)
  +arrow(310,293,445,293,gold,t)+text(565,305,'mΩ',mint,37)+bottom('מילי־אוהם הוא אלפית אוהם');
 if(id==='refer')return s+text(317,232,'33 kV / 0.4 kV',gold,30)+arrow(317,266,590,266,mint,t)
  +text(605,329,'400 V',mint,33)+bottom('מתח הייחוס בנקודת הקצר');
 const x=transformer?317:73;
 s+=arrow(x,197,x,251,gold,t,.1,5)+ac(73,300,sky)+line(105,300,177,300,sky,5)
  +path('M177 300'+'c0-42 28-42 28 0'.repeat(4),sky,5)
  +line(289,300,392,300,pale,5)+path('M392 300'+'c0-42 28-42 28 0'.repeat(4),transformer?gold:dim,5)
  +line(504,300,605,300,pale,5)+line(605,252,605,350,pale,7)
  +text(233,346,!transformer&&done?'0.32 mΩ':'Xₛ',sky,28)
  +text(449,346,transformer&&done?'j7 mΩ':'Xₜ',transformer?gold:dim,28);
 return s+bottom(transformer?'Sₙ = 1,600 kVA   ·   Uₖ = 7%':'Sₖ = 500,000 kVA',transformer?gold:sky);
}
function cable(id,t){
 const al=id.startsWith('al'),cu=id.startsWith('cu');
 const A=al?185:cu?300:150,l=al?100:cu?50:40,c=al?sky:gold;
 const r=al?'15.89825':cu?'2.92398':'4.67836',x=al?'9.5':cu?'4':'3.2';
 const end=id.endsWith('Done')&&!id.endsWith('RDone'),doneR=end||id.endsWith('RDone')||id.endsWith('X');
 const activeX=end||id.endsWith('X'),unit=id==='al'||id==='last';
 let s=top(al?'כבל אלומיניום אחד לכל מופע':cu?'גיד אחד מתוך שבעה במקביל':'כבל יחיד בין שני הפסים')
  +text(116,89,al?'33 kV':cu?'T1':'BB1',pale,26)+text(605,89,al?'T1':cu?'BB1':'BB2',pale,26);
 for(const i of [0,1,2]){
  const y=141+i*59,h=i?dim:c;
  s+=text(60,y+9,'L'+(i+1),h,26)+box(118,y-19,484,38,tile)+line(118,y,602,y,h,i?5:13)
   +ring(168,y,18,h,3,ink)+dot(168,y,h,12);
  if(!i)s+=flow('M189 141H596',t,c)+arrow(318,y,406,y,pale,t,0,4);
  s+=dot(118,y,h,7)+dot(602,y,h,7);
 }
 s+=text(360,95,l+' m',mint,29)+text(361,337,(al?'Al':'Cu')+'  ·  '+A+' mm²',c,29);
 if(!al&&!cu)s+=line(602,141,602,259,pink,7)+bolt(602,200,t);
 if(unit)return s+bottom(al?'3 × (1 × 185 mm²)':'40 m  ·  1 × (4 × 150) + 1 × 95 mm²');
 const note=doneR?'R ≈ '+r+' mΩ':'ρ = 1 / '+(al?'34':'57')+'  Ω·mm²/m';
 return s+bottom(!activeX?note:end?note+'   ·   X = '+x+' mΩ':'X₀ = '+(al?'0.095':'0.08')+' mΩ/m',activeX?mint:gold);
}
function reflect(id,t){
 const r=id==='reflectedR'||id==='reflected',x=id==='reflected';
 return top('שיקוף כבל המתח הגבוה')+box(14,75,284,264,tile)+box(422,75,284,264,tile)
  +text(156,121,'33 kV',sky,34)+text(564,121,'0.4 kV',mint,34)
  +text(156,189,'R ≈ 15.89825',sky,28)+text(156,248,'X = 9.5',sky,28)
  +arrow(315,178,407,178,gold,t,0,5)+arrow(315,237,407,237,gold,t,.4,5)
  +text(564,189,r?'R′ ≈ 0.002336':'R′ = ?',mint,28)+text(564,248,x?'X′ ≈ 0.001396':'X′ = ?',mint,28)
  +text(156,312,'mΩ',pale,26)+text(564,312,'mΩ',pale,26)
  +bottom(id==='ratio'?'מהמתח של הכבל אל מתח הקצר':'× (0.4 / 33)²',gold);
}
function parallel(id,t){
 const start=id==='parallel',r=id==='parR'||id==='parDone';
 let s=top('שבעה מסלולים זהים במופע אחד')+tr(68,199)
  +line(116,199,154,199,pale,5)+line(154,75,154,323,sky,7)
  +line(452,75,452,323,pale,9)+text(62,125,'T1',sky,28)+text(524,97,'BB1',pale,26);
 for(let i=0;i<7;i++){
  const y=79+40*i;
  s+=flow('M154 '+y+'H452',t,mint)+dot(154,y,mint,6)+dot(452,y,mint,6)+arrow(274,y,344,y,pale,t,.09*i,4);
 }
 if(start)s+=line(452,199,641,199,dim,5)+line(641,103,641,297,pale,8)+text(641,83,'BB2',pale,26)
  +text(546,173,'40 m',dim,26)+bolt(641,238,t);
 else s+=text(565,184,'R ÷ 7',gold,32)+text(565,265,'X ÷ 7',mint,32);
 return s+bottom(start?'7 × 50 m   ·   300 mm²':!r?'גם ההתנגדות וגם ההיגב מתחלקים בשבע':id==='parR'?'R ≈ 0.41771 mΩ':'R ≈ 0.41771 mΩ   ·   X ≈ 0.57143 mΩ',gold);
}
function sum(id,t){
 const r=id==='sumR',vals=r?[.002336,.41771,4.67836]:[.32,.001396,7,.57143,3.2];
 const names=r?['כבל גבוה','מקבילים','כבל אחרון']:['רשת','כבל גבוה','שנאי','מקבילים','כבל אחרון'];
 const colors=[sky,mint,gold,pink,'#cab8ff'],dx=690/names.length;
 let s=top(r?'התנגדויות בטור · מילי־אוהם':'היגבים בטור · מילי־אוהם'),x=23;
 vals.forEach((v,i)=>{
  const a=15+dx*(i+.5),w=v*674/(r?5.09841:11.09282),c=colors[i];
  s+=text(a,106,names[i],c,26)+text(a,157,v,c,r?30:25)
   +trace('M'+a+' 180L'+(x+w/2)+' 260',c,t,i*.17,.55,3)
   +box(x,265,w*lerp(t,.55+i*.17,.9),46,c,'none',0);
  x+=w;
 });
 return s+bottom(r?'Rₖ ≈ 5.09841 mΩ':'Xₖ ≈ 11.09282 mΩ',r?sky:mint);
}
function triangle(id,t){
 const mag=id==='magnitude'||id==='max'||id==='gridRms';
 return top(id==='max'||id==='gridRms'?'תרחיש זרם קצר מרבי · מילי־אוהם':'משולש העכבה · מילי־אוהם')
  +arrow(277,309,378,309,sky,t,0,6)+arrow(378,309,378,89,mint,t,.25,6)
  +path('M356 309v-22h22',pale,3)+trace('M277 309L378 89',gold,t,.6)
  +text(328,352,'Rₖ ≈ 5.09841',sky,28)+text(548,204,'Xₖ ≈ 11.09282',mint,28)
  +text(165,169,mag?'|Zₖ| ≈ 12.20838':'|Zₖ| = ?',gold,29)
  +bottom(id==='gridRms'?'ערך אפקטיבי  ·  '+si('20.808 kA'):id==='max'?'1.1 × 400 V':mag?'אורך היתר נותן את גודל העכבה':'התנגדות והיגב על צירים ניצבים');
}

function wave(id,t){
 let sine='',combined='';
 for(let i=0;i<=240;i++){
  const a=i*Math.PI/40,step=(i?'L':'M')+(44+i*2.6)+' ';
  sine+=step+(228+104*Math.cos(a));
  combined+=step+(228-104*(Math.exp(-.459613*a)-Math.cos(a)));
 }
 const peak=id==='peak'||id==='gridPeak'||id==='factor'||id==='allPeak';
 let s=top(peak?'מזרם אפקטיבי לערך הפסגה':'זרם קצר בתחילת התקלה · להמחשה')+line(33,228,682,228,dim,3)
  +line(44,68,44,345,dim,3)+path(sine,sky,4,dash)+trace(combined,gold,t,0,2.7,5)
  +text(505,92,'רכיב מחזורי',sky,25)+line(349,85,407,85,sky,4,dash)
  +line(147,228,147,100,mint,4)+dot(147,100,mint,8)+text(201,83,'שיא',mint,25);
 const captions={wave:'רכיב דועך משנה את הפסגה בתחילת הקצר',peak:'הרשת בלבד',gridPeak:'שיא הרשת  ·  '+si('36.501 kA'),factor:'מקדם הלם משותף בקירוב',allPeak:'שיא משותף בנקודה A  ·  '+si('38.85 kA')};
 return s+bottom(captions[id],gold);
}
function table(id,t){
 const value=id!=='table',interp=id==='interpolate'||id==='kDone',k=.59613*lerp(t,0,1.8);
 let s=top('קריאה בטבלת מקדם ההלם')+text(81,126,'1.30',pale,28)+text(81,301,'1.20',pale,28)
  +text(149,88,'Kₛₕ',pale,27)+line(125,321,125,91,dim,4)+line(125,321,679,321,dim,4)
  +text(169,356,'0.4',pale,27)+text(593,356,'0.5',pale,27)+text(627,311,'Rₖ/Xₖ',pale,24);
 for(const i of [0,1]){
  const x=169+424*i,y=116+175*i;
  s+=line(125,y,x,y,dim,3,dash)+line(x,y,x,321,dim,3,dash)+dot(x,y,sky,8);
  if(!value)s+=ring(x,y,14+3*Math.sin(3*t+i*Math.PI),sky,3);
 }
 if(value)s+=line(421.75,321,421.75,321-100*(interp?1:lerp(t,0,1.1)),gold,4,dash)+text(421.75,356,'0.45961',gold,26);
 if(interp)s+=line(169,116,593,291,sky,6)+dot(169+424*k,116+175*k,gold,11);
 if(id==='kDone')s+=line(125,220.32,421.75,220.32,mint,3,dash)+text(511,161,'K ≈ 1.24039',mint,30);
 return s+bottom(!value?'התנגדות חלקי היגב':interp?'אומדן קווי בין שתי עמודות':'0.4  &lt;  0.45961  &lt;  0.5');
}
function incoming(id,t){
 const current=['addMotors','combined'].includes(id),intro=id==='reverse',grid=id==='stressGrid';
 const m=grid?dim:mint;
 return top('הזרמים נפגשים בקצר על הפס השני')+text(305,89,'BB2',pale,29)
  +line(305,100,305,341,pale,9)+text(119,125,'מהרשת',sky,27)+(intro?'':text(128,166,grid?'36.501 kA':'20.808 kA',sky,30))
  +flow('M29 195H300V236',t,sky)+arrow(109,195,233,195,pale,t,0,4)
  +repeat(2,i=>{
   const y=i?325:106;
   return motor(643,y,i+1,m)+flow('M607 '+y+(i?'H305V266':'H305V195H310V237'),t,m)
    +arrow(534,y,409,y,pale,t,.15,4)+arrow(305,i?319:127,305,i?273:183,m,t,.25,5)
    +(current?text(485,i?299:150,i?'0.621 kA':'0.720 kA',mint,28):'');
  })
  +bolt(305,250,t)+bottom(grid?'תחילה בודקים את שיא הרשת לבדה':id==='combined'?'ערך אפקטיבי  ·  '+si('22.149 kA'):current?'תרומת המנועים יחד  ·  '+si('1.341 kA'):'המנועים תורמים לפרק זמן קצר',mint);
}


function machinery(id,t){
 const n=['normal','target','load1','load2','input'].indexOf(id),active=n>=0;
 let s=top(active?'מנועים בעבודה רגילה':'מוצאים את הזרם הנקוב')
  +text(137,96,'כניסה חשמלית',pale,26)+text(357,96,'נצילות',pale,26)+text(577,96,'הספק בציר',pale,26);
 for(const i of [0,1]){
  const y=169+132*i,c=i?mint:sky;
  const out=i?34:n>1?33.75:45;
  const label=n===4?(i?'41.975 kW':'38.793 kW'):id==='times8'?'8 × Iₙ':id==='rated'?'Iₙ = ?':'Pᵢₙ = ?';
  s+=box(14,y-55,692,112,tile)+motor(357,y-12,i+1,c)
   +arrow(184,y-12,307,y-12,c,t,0,6)+arrow(407,y-12,466,y-12,c,t,.4,6)
   +text(104,y-2,label,c,26)+text(357,y+48,i?'η = 0.81':'η = 0.87',c,25)
   +text(579,y-2,out+' kW',c,29)+text(579,y+37,n>=i+2?(i?'β = 1':'β = 0.75'):'נקוב',pale,24);
 }
 return s+bottom(id==='times8'?'זרם התנעה לפי הזרם הנקוב':n===1?'cos φ  →  0.93':n===4?'הכניסה כוללת גם את הפסדי המנוע':active?'כל מנוע לפי העומס שלו':'מהספק הציר אל הכניסה החשמלית');
}

// Busbar geometry. Horizontal magnetic forces act on the thin dimension.
// The two views distinguish the unsupported length from the phase pitch.
function dimensions(id,t){
 const gap=id==='gap',c=gap?mint:sky;
 let s=top('שני מרחקים בבדיקת פסי הצבירה')+line(322,69,322,345,dim,3)
  +text(516,89,'מבט מהצד',gap?dim:sky,28)+text(161,89,'מבט מהקצה',gap?mint:dim,28);
 // The longitudinal view stays at the right, the three end faces at the left.
 for(const x of [394,638]){
  s+=line(x,160,x,335,dim,3,dash)+box(x-17,233,34,85,ink,sky,5)
   +repeat(4,i=>box(x-28,240+18*i,56,8,tile,sky,3))+line(x-43,319,x+43,319,sky,6);
 }
 s+=line(360,223,672,223,copper,24)+line(360,216,672,216,gold,4)+dot(394,223,pale,6)+dot(638,223,pale,6)
  +arrow(516,167,394,167,sky,gap?60:t,0,4)+arrow(516,167,638,167,sky,gap?60:t,0,4)
  +text(516,147,'ℓ = 33 cm',sky,29);
 for(const x of [66,161,256])s+=box(x-9,185,18,145,gap?copper:tile,gap?gold:dim,2)+line(x,159,x,346,dim,2,dash);
 if(gap)s+=arrow(114,167,66,167,c,t,0,4)+arrow(114,167,161,167,c,t,0,4)+text(114,147,'d = 5 cm',c,28);
 return s+bottom(gap?'ממרכז פס למרכז הפס הסמוך':'המרחק בין מרכזי המבודדים',c);
}
function span(id,t){
 const vibrating=['vibrate','frequency','hzDone'].includes(id),forces=['force','stress','stressDone'].includes(id);
 const length=id==='length'||id==='maxLength';
 const move=vibrating?46*Math.sin(t*5):forces?39*lerp(t):0;
 let s=top(vibrating?'מבט מלמעלה · תנודה בין תמיכות':forces?'מבט מלמעלה · כוח בין הפסים':'מרחק בין מרכזי המבודדים');
 for(const x of [99,621]){
  s+=line(x,71,x,336,dim,3,dash);
  if(forces||vibrating)s+=ring(x,206,35,sky,4,tile)+ring(x,206,22,sky,3);
  else s+=box(x-19,220,38,97,ink,sky,5)+repeat(4,i=>box(x-31,233+20*i,62,9,tile,sky,3))+line(x-53,319,x+53,319,sky,6);
 }
 s+=line(99,206,621,206,dim,3,dash)+path('M48 206H99Q360 '+(206+2*move)+' 621 206H672',copper,29)
  +path('M48 198H99Q360 '+(198+2*move)+' 621 198H672',gold,5)
  +dot(99,206,pale,6)+dot(621,206,pale,6)
  +arrow(360,104,99,104,sky,t,0,4)+arrow(360,104,621,104,sky,t,0,4)+text(360,89,'ℓ = 33 cm',sky,28);
 if(forces)s+=repeat(5,i=>{
  const x=170+95*i;
  return arrow(x,121,x,180+move*(1-((x-360)/261)**2),pink,t,i*.11,6);
 });
 if(vibrating)s+=arrow(360,143,360,269,mint)+arrow(360,269,360,143,mint);
 if(length)s+=line(99,279,99+522*(id==='maxLength'?32.65183/33:1)*lerp(t),279,mint,4)+text(360,327,id==='maxLength'?'ℓₘₐₓ ≈ 32.65 cm':'ℓₘₐₓ = ?',mint,28);
 const notes={force:'זרם שיא מהרשת  ·  '+si('36.501 kA'),stress:'מהכוח על הקטע אל מאמץ הכפיפה',stressDone:'σ ≈ 2,554 kgf/cm²',length:'בודקים את המרווח המרבי המותר',maxLength:'המרווח הנתון גדול מהמותר',vibrate:'התדר הטבעי של הפס',frequency:'מחשבים את התדר העצמי',hzDone:'f₀ ≈ 165.03 Hz'};
 return s+bottom(notes[id]||'מבט לאורך הפס');
}
function profile(id,t){
 const inertia=id==='inertia',weight=id==='mass';
 let s=top(weight?'פרוסה באורך סנטימטר אחד':'מבט מהקצה · פס אחד לכל מופע');
 for(const x of [100,337,574]){
  s+=box(x-12,134,24,190,copper,gold,1)+line(x,105,x,346,dim,2,dash);
 }
 s+=arrow(218,102,100,102,mint,t,0,4)+arrow(218,102,337,102,mint,t,0,4)+text(218,85,'d = 5 cm',mint,28);
 const x=weight?426:395;
 s+=line(x-26,134,x+10,134,sky,3)+line(x-26,324,x+10,324,sky,3)
   +arrow(x,229,x,134,sky,t,0,4)+arrow(x,229,x,324,sky,t,0,4)
   +text(x+76,238,'h = 4 cm',sky,25)
   +arrow(181,230,321,230,gold,t,.3,4)+text(220,209,'b = 0.5 cm',gold,25);
 if(weight)s+=path('M325 134l45-40h24l-45 40M394 94V284l-45 40',gold,4)+text(473,99,'1 cm',gold,27);
 else if(id!=='upright')s+=repeat(3,i=>arrow(636,160+i*66,590,160+i*66,pink,t,.2*i,5));
 const notes={upright:'הפס עומד על צדו הצר',bending:'במומנט ההתנגדות העובי בריבוע',wDone:'W = 1/6 cm³',inertia:'במומנט ההתמד העובי בשלישית',mass:'משקל לכל סנטימטר של הפס'};
 return s+bottom(notes[id],inertia||weight?mint:gold);
}
function stress(id,t){
 const verdict=id==='resultD',both=id==='failedBoth',hypothesis=id==='stressBoth';
 let s=top('מאמץ כפיפה ביחידות קילוגרם־כוח לסמ״ר');
 for(const i of [0,1]){
  if(i&&!both&&!hypothesis)break;
  const y=154+i*133,w=i?2893:2554,c=i?gold:pink;
  s+=text(129,y-20,i?both?'2,893':'?':'2,554',c,33)+text(402,y-20,i?'כל הזרם בקטע אחד':'מהרשת בלבד',c,28)
   +box(40,y,641,38,tile);
  if(!i||both)s+=box(40,y,w*.21*lerp(t,.25*i,1),38,c,'none',4);
 }
 return s+line(565,94,565,340,pale,4,dash)+text(565,86,'2,500',pale,30)
  +(both||hypothesis?'':text(360,273,verdict?'התדר מחוץ לתחומי התהודה':'הקו המקווקו מסמן את הגבול',verdict?mint:pale,28))
  +bottom(verdict?'תדר תקין · המאמץ חורג':hypothesis?'בודקים גם הנחה מחמירה':both?'בשני התרחישים יש חריגה':id==='failed'?'המאמץ חורג מהמותר':'השוואה לגבול בטבלה',pink);
}
function bands(id,t){
 const x=v=>42+3.52*v;
 let s=top('בודקים את תחומי התהודה')+arrow(42,252,687,252,pale,60,0,4)
  +repeat(8,i=>line(x(i*25),252,x(i*25),265,pale,4)+text(x(i*25),298,i*25,pale,24))
  +text(633,346,'Hz',sky,27);
 const k=lerp(t,.05,1);
 for(const i of [0,1]){
  if(i&&id==='band1')break;
  const f=i?100:50,w=.1*f,h=126*((!i&&id==='band1')||(i&&id==='band2')?k:1);
  s+=box(x(f-w),249-h,x(f+w)-x(f-w),h,'#8a3f57',pink,1)+line(x(f),123,x(f),249,pink,3,dash)
   +text(x(f),99,i?'90–110':'45–55',pink,27);
 }
 if(id==='safeHz')s+=line(x(165),252,x(165),252-129*k,mint,6)+dot(x(165),252,mint,9)+text(x(165),99,'165.03',mint,27);
 return s+bottom(id==='safeHz'?'התדר העצמי מחוץ לשני התחומים':id==='band1'?'סביב תדר הרשת':'סביב תדר הרשת וסביב התדר הכפול',id==='safeHz'?mint:gold);
}

function trianglePower(id,t){
 const deg=id==='degree',cos=id==='cosine',tan=id==='tangent',comp=id==='compensation';
 const k=comp?lerp(t,0,2.6):0,run=325,height=run*(comp ? .74-.345*k : .672);
 const a=Math.atan2(height,run),x=95+run,y=316-height;
 let s=top(comp?'הקבלים מקטינים את הדרישה מהרשת':'ממקדם הספק לזווית ולטנגנס')
  +arrow(95,316,x,316,sky,t)+arrow(x,316,x,y,gold,t,.2)+line(95,316,x,y,mint,6)
  +text(258,352,'P',sky,28)+text(209,188,'S',mint,28)+text(381,247,'Q',gold,28)
  +path('M176 316A81 81 0 0 0 '+(95+81*Math.cos(a))+' '+(316-81*Math.sin(a)),pale,4)
  +text(217,299,'φ',pale,27);
 if(comp)s+=path('M95 316L420 75H477',dim,3,dash)+arrow(477,75,477,y,mint,t)+text(553,133,'Qc',mint,29);
 else{
  s+=box(465,105,235,197,tile)+text(582,150,'DEG',mint,30)+text(582,211,deg?'φ = ?':'SHIFT  COS',pale,27);
  if(tan)s+=text(582,271,'TAN  ANS',gold,29);
 }
 return s+bottom(deg?'מצב מעלות':cos?'מוצאים את הזווית':tan?'טנגנס של הזווית השמורה':'ההספק הפעיל נשאר קבוע');
}
function capacitor(id,t){
 const both=id!=='capacitor1',done=id==='capacitorSum';
 let s=top('פיצוי לכל מנוע ביעד משותף')+text(360,90,'cos φ = 0.93',pale,30);
 for(const i of [0,1]){
  const y=149+90*i,c=i?mint:sky,w=i?323:203;
  s+=motor(77,y,i+1,c)+box(152,y-18,330,36,tile);
  if(!i||both)s+=box(152,y-18,w*lerp(t,0,.9),36,c,'none',5)+text(612,y+9,i?'17.086':'10.737',c,30);
 }
 if(done)s+=text(76,337,'Σ',pale,33)+box(152,306,203,38,sky,'none',0)+box(355,306,323*lerp(t),38,mint,'none',0);
 return s+bottom(done?'סוללה משותפת  ·  '+si('27.82 kvar'):'הספק תגובתי בקילו־ואר',done?gold:pale);
}
function stages(id,t){
 const off=id==='off'||id==='over',automatic=!off,control=id==='controller';
 let s=top(off?'המנוע השני הפסיק לעבוד':'סוללת קבלים מדורגת על הפס השני')+text(327,89,'BB2',pale,27)
  +flow('M38 113H184',t,sky)+line(184,113,672,113,pale,8)+ring(121,113,19,sky,4);
 for(const i of [0,1]){
  const x=247+108*i,c=i?dim:sky;
  s+=dot(x,113,pale,6)+(i?path('M355 113V171l25 42M355 218V253',dim):flow('M'+x+' 113V253',t,sky))+motor(x,289,i+1,c);
 }
 for(const i of [0,1]){
  const x=508+122*i,angle=!off&&!control&&i ? .55*lerp(t,.65,.8) : 0,c=angle?dim:mint;
  s+=line(x,113,x,163,pale,5)+dot(x,113,pale,6)+dot(x,163,c,6)+dot(x,215,c,6)
   +line(x,163,x+52*Math.sin(angle),163+52*Math.cos(angle),c,5)+line(x,215,x,260,c,5)
   +line(x-31,260,x+31,260,c,6)+line(x-31,280,x+31,280,c,6)
   +text(x,323,angle?'מנותקת':'מחוברת',c,24);
 }
 if(automatic)s+=path('M121 133V236',gold,4,dash)+box(32,236,157,75,tile,gold)
  +text(111,282,'בקר',gold,30)+trace('M111 311V346H441V190H494M441 346H685V190H665',gold,t,0,1,4);
 else s+=text(122,224,'העומס',gold,27)+text(122,265,'קטן',gold,27);
 return s+bottom(id==='over'?'בסוללה קבועה ייתכן פיצוי יתר':off?'הפיצוי נשאר קבוע':control?'הבקר עוקב אחרי מקדם ההספק':'מספר הדרגות באיור להמחשה בלבד',off?gold:mint);
}

const views={};
function register(draw,names){
 for(const name of names.split(' '))views[name]=t=>draw(name,t);
}
register(network,'point overview buses source mv esBranch transformer secondary bank feeder motors');
register(fault,'fault');
register(groups,'conflict ynd dyn');
register(clock,'clock12 clock11 lead');
register(balance,'balance');
register(limits,'plates rule single triple beta threshold');
register(start,'starting eight dip');
register(methods,'methods star starVolts delta auto soft vfd');
register(earth,'esOpen esName esCheck esGround induction');
register(equivalent,'refer units xs xsDone tr trDone');
register(cable,'al alR alRDone alX alDone cuR cuRDone cuX cuDone last lastR lastRDone lastX lastDone');
register(reflect,'ratio reflect reflectedR reflected');
register(parallel,'parallel divide parR parDone');
register(sum,'sumR sumX');
register(triangle,'triangle magnitude max gridRms');
register(wave,'wave peak gridPeak factor allPeak');
register(table,'table ratioRX interpolate kDone');
register(incoming,'reverse returns addMotors combined stressGrid');
register(machinery,'efficiency rated times8 normal target load1 load2 input');
register(dimensions,'span gap');
register(span,'force stress stressDone length maxLength vibrate frequency hzDone');
register(profile,'upright bending wDone inertia mass');
register(stress,'limit failed stressBoth failedBoth resultD');
register(bands,'band1 band2 safeHz');
register(trianglePower,'compensation degree cosine tangent');
register(capacitor,'capacitor1 capacitor2 capacitorSum');
register(stages,'off over controller stages');
register((id,t)=>top('סיכום הבדיקות')+[
 ['התנעת שני המנועים','נדרש מתנע מתאים',sky],
 ['ES','מנתק הארקה',sky],
 ['שיא זרם הקצר','38.85 kA',gold],
 ['פסי הצבירה','חריגה בכפיפה',pink],
 ['סוללת קבלים מדורגת','27.82 kvar',mint]
].map(([label,value,color],i)=>{
 const y=84+67*i;
 return box(16,y-30,688,59,tile)+text(507,y+10,label,pale,27)+arrow(337,y,293,y,color,t,.14*i,4)+text(153,y+10,value,color,29);
}).join(''),'end');

export const art=views;
export function motorArt(view,t){return views[view](t);}
