// Summer A 2025, question 7. All motion is derived from elapsed cue time.
// Paths show reference directions. A moving dash never represents instantaneous AC polarity.
import {sky,mint,gold,pink,pale,dim,text,box,dot,path,line,arrow,flow,lerp,ground,polar} from '../s26/board.mjs';

const tile='#173750', ink='#0e2337', orange='#ffac65', faint='#99b5ca', dashed='stroke-dasharray="9 10"';
const title=s=>text(360,36,s,pale,31);
const note=(s,c=pale)=>box(8,371,704,52,tile)+text(360,406,s,c,29);
const sub=(base,small)=>base+'<tspan dy="6" font-size="21">'+small+'</tspan><tspan dy="-6"> </tspan>';
const rnLabel=sub('R','N'),irLabel=sub('I','R'),icLabel=sub('I','c');
const row=(x,y,w,msg,c=pale,size=29)=>box(x-w/2,y-27,w,54,tile)+text(x,y+10,msg,c,size);
const circle=(x,y,r,c,w=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="none" stroke-width="'+w+'"/>';
const pulse=(x,y,r,c,t)=>circle(x,y,r+4*Math.sin(4*t),c,4);
const trace=(d,t,c,delay=0,length=1.4,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,length))+'"');
const tip=(x,y,c,angle=0)=>'<path transform="translate('+x+' '+y+') rotate('+angle+')" d="M12 0L-10 -12V12Z" fill="'+c+'"/>';
const bolt=(x,y,t)=>path('M'+(x+7)+' '+(y-22)+'l-17 25h19l-17 24',pink,7)+pulse(x,y,31,pink,t);
const ac=(x,y,c,r=24)=>circle(x,y,r,c)+path('M'+(x-r*.66)+' '+y+'q'+r*.33+' '+(-r*.76)+' '+r*.66+' 0t'+r*.66+' 0',c,4);
const coil=(x,y,c)=>path('M'+x+' '+y+'q0-30 15-30t15 30q0-30 15-30t15 30q0-30 15-30t15 30',c,5);
const resistor=(x,y,c)=>box(x-37,y-17,74,34,ink,c,2);
// Split each CT into rear and front arcs so the conductors visibly pass through it.
function toroid(x,y,rx,ry,c,front){
 const d='M'+x+' '+(y-ry)+'a'+rx+' '+ry+' 0 0 '+Number(front)+' 0 '+2*ry;
 return (front?path(d,ink,17):'')+path(d,c,10);
}
const smallCT=(x,y,c)=>toroid(x,y,15,25,c,false)+line(x-22,y,x+22,y,c)+toroid(x,y,15,25,c,true);
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

function network(id,t){
 const [name,msg]={
  intro:['מהשנאי אל מעגל 2','חפשו את הברק בקצה המעגל'],
  point:['חוזרים מהקצר אל תחילת הקו','נקודה A נמצאת לפני הפיצול'],
  transformer:['שנאי ההספק','משולש בראשוני וכוכב במשני'],
  neutral:['נקודת הכוכב','נגד בין האפס לאדמה'],
  sumRing:['טבעת משותפת לשלושת המופעים','השנאי המסכם נמצא לפני הפיצול'],
  branches:['שלוש יציאות מפס אחד','בכל יציאה שלושה שנאי זרם נפרדים'],
  normal:['מצב עבודה','שלושת המעגלים מוזנים'],
  other:['קצר במעגל 2','מעגלים 1 ו־3 מחוץ למסלול הקצר']
 }[id];
 const fault=['intro','point','other'].includes(id),tr=['transformer','neutral'].includes(id);
 const winding=tr?gold:sky,ring=id==='sumRing'?gold:sky;
 let s=title(name)+line(18,193,62,193,sky)+circle(104,193,42,sky)+circle(153,193,42,winding)
  +path('M93 176l-16 30h32Z',sky,4)+path('M157 176l14 17 14-17m-14 17v21',winding,4)
  +text(126,123,tr?'Dyn1':'שנאי',winding)
  +line(171,214,171,255,winding)+box(156,255,30,58,ink,winding,2)+line(171,313,171,330,winding)
  +ground(171,330)+text(97,295,rnLabel,winding)
  +toroid(253,193,19,34,ring,false)+line(195,193,351,193,sky)+toroid(253,193,19,34,ring,true)
  +text(253,135,'CTΣ',ring,29)+line(351,79,351,308,pale,8)
  +text(311,168,'A',gold)+dot(311,193,gold,8);
 for(const i of [0,1,2]){
  const y=79+114*i,c=id==='other'&&i!==1?dim:fault&&i===1?orange:sky;
  s+=line(351,y,672,y,c)+smallCT(429,y,id==='branches'?gold:c)+text(429,y+53,'CT'+(i+1),c,26)
   +tip(674,y,c)+text(559,y+46,'מעגל '+(i+1),c,27);
  if(id==='normal'||id==='branches')s+=flow('M454 '+y+'H644',t,mint)+tip(591,y,mint);
  if(id==='branches')s+=pulse(429,y,32,gold,t+i*.2);
 }
 if(fault)s+=bolt(634,193,t);
 if(id==='point')s+=trace('M602 193H455M401 193H311',t,gold)+pulse(311,193,17,gold,t);
 if(id==='sumRing')s+=pulse(253,193,48,gold,t);
 if(id==='neutral')s+=flow('M171 330V313M171 255V214',t,orange)+tip(171,234,orange,-90);
 if(id==='transformer')s+=pulse(153,193,55,gold,t);
 return s+note(msg);
}

function bases(id,t){
 const plate=id==='plate'||id==='zt'||id==='xt';
 const tag=id==='xt'?'j1.61333 Ω':id==='zt'?'1.61333 Ω':'?';
 let s=title(plate?'בסיס הנתונים של השנאי':'שני מתחים בתפקידים שונים')
  +box(17,63,325,278,tile)+box(378,63,325,278,tile)
  +text(179,107,'לוחית השנאי',mint)+text(179,167,'161 / 22 kV',pale,36)
  +trace('M175 185H230',t,mint);
 if(plate){
  s+=text(179,238,'45 MVA',pale,34)+text(179,298,'Uₖ = 15%',pale,34)
   +text(540,107,id==='xt'?'היגב השראתי':'עכבת השנאי',gold)
   +line(422,219,495,219,dim)+coil(495,219,gold)+line(585,219,658,219,dim)
   +text(540,300,tag,gold,36);
 }else{
  s+=text(179,266,'עכבה באוהם',mint,29)+text(540,107,'מתח הרשת',sky)+text(540,167,'20 kV',pale,36)
   +text(540,266,'מתח בין קווים',sky,29)+arrow(540,183,540,225,sky,t)+arrow(205,192,191,225,mint,t);
 }
 return s+note(plate?'אחוז המתח מתייחס למתחי הלוחית':'מזהים את מתח הרשת מתחת לטבלה');
}

function lengths(id,t){
 const limit={row1:1,row2:2,row3:3}[id]||3;
 const air=id.startsWith('air'),cable=id.startsWith('cable');
 const a=cable?faint:sky,b=air?faint:mint;
 let s=title('אורכי הקווים בקילומטרים')+text(206,89,'קו עילי',a,28)+text(473,89,'כבל',b,28)
  +box(101,67,35,23,a)+box(391,67,35,23,b);
 [[3,12],[0,14],[12,4]].slice(0,limit).forEach(([o,u],i)=>{
  const y=113+i*82,x=35+o*30,k=id.startsWith('row')&&i===limit-1?lerp(t,0,1):1;
  s+=text(642,y+36,'מעגל '+(i+1),pale,28)+box(35,y,480,54,tile);
  if(o)s+=box(35,y,o*30,54,a,'none',5)+text(35+15*o,y+37,o,ink,31);
  else if(air)s+=text(19,y+37,0,sky,27);
  s+=box(x,y,u*30,54,b,'none',5)+text(x+15*u,y+37,u,ink,31);
  if(k<1)s+=box(35+480*k,y,480*(1-k),54,tile,'none',0);
  if(air&&o)s+=trace('M35 '+(y+61)+'H'+x,t,a,.18*i);
  if(cable)s+=trace('M'+x+' '+(y+61)+'h'+30*u,t,b,.18*i);
  if(id==='lengths')s+=text(549,y+37,o+u,pale,28)+trace('M35 '+(y+61)+'h'+30*(o+u),t,gold,.16*i);
 });
 return s+note(air?'3 + 0 + 12 = '+(id==='air'?'?':'15 km'):cable?'12 + 14 + 4 = '+(id==='cable'?'?':'30 km'):
  id==='lengths'?'15 + 30 = 45 km':id==='row2'?'במעגל 2 יש רק כבל':'קוראים כל מעגל בנפרד',air?a:cable?b:pale);
}

function triangle(id,t){
 const answer=id==='resultA';
 const p=['activeDone','reactive','reactiveDone'].includes(id)||answer,q=id==='reactiveDone'||answer;
 const phi=!['angle','triangle'].includes(id),x=85,y=311,b=answer?350:320,h=answer?255:240;
 const po=id==='active'||id==='activeDone',qo=id==='reactive'||id==='reactiveDone';
 let s=title(answer?'ההספק בנקודת ההזנה':'משולש ההספק של עומס אחד')
  +path('M'+x+' '+y+'h'+b+'v-'+h+'Z',dim,3,dashed)
  +path('M'+(x+b-23)+' '+y+'v-23h23',dim,4)
  +arrow(x,y,x+b,y,sky,po?t:60)+arrow(x+b,y,x+b,y-h,mint,qo?t:60)
  +arrow(x,y,x+b,y-h,gold,answer||id==='triangle'?t:60)
  +dot(x,y,pale,7)+text(x+b/2,354,answer?'25.69 MW':p?'P = 8 MW':'P = ?',sky,30)
  +text(567,199,answer?'18.73 Mvar':q?'Q = 6 Mvar':'Q = ?',mint,30)
  +'<g transform="translate(222 161) rotate(-36.87)">'+text(0,0,answer?'31.79 MVA':'10 MVA',gold,31)+'</g>';
 if(!answer)s+=trace('M163 311A78 78 0 0 0 147.4 264.2',t,orange)+text(237,282,phi?'36.87°':'φ',orange)
  +text(569,109,'cos φ = 0.8',pale,30);
 return s+note(answer?'הגודל הוא אורך היתר':po?'הניצב האופקי הוא ההספק הפעיל':qo?'הניצב האנכי הוא ההספק התגובתי':'היתר הוא ההספק המדומה');
}
function lag(id,t){
 const angle=36.87*lerp(t,.2,1.4);
 return title('זרם מפגר אחרי המתח')+line(110,129,635,129,dim,3,dashed)+arrow(110,129,573,129,sky)
  +arrow(110,129,...polar(110,129,334,-angle),mint)+dot(110,129,pale)
  +trace('M224 129A114 114 0 0 1 201.2 197.4',t,gold,.2)
  +text(592,104,'U',sky,35)+text(413,346,'I',mint,35)+text(303,201,'−φ',gold,32)
  +note('עומס השראתי • ההספק התגובתי חיובי');
}
function loads(id,t){
 const current=id.startsWith('current');
 let s=title(current?'זרם הקו בכל אחד מהענפים':'שלושה עומסים זהים')
  +line(145,104,145,308,sky,8)+line(21,206,145,206,sky,6)+text(84,179,current?'20 kV':'A',pale,29);
 s+=times(3,i=>{
  const y=104+102*i;
  return dot(145,y,sky)+flow('M152 '+y+'H432',t,mint)+tip(403,y,mint)
   +text(270,y-16,current?id==='current'?'I = ?':'288.68 A':'מעגל '+(i+1),mint,28)
   +row(565,y,259,current?'10 MVA':'(8 + j6) MVA',gold,29);
 });
 return s+note(current?'מתח נקוב זהה לכל שלושת העומסים':id==='totals'?'24 MW    +    j18 Mvar':'כל עומס כולל שלושה מופעים');
}


function losses(id,t){
 const heat=id.startsWith('heat');
 let s=title(heat?'חימום המוליכים':'צריכת הספק בהיגב ההשראתי');
 for(const i of [0,1]){
  const x=15+352*i,c=i?mint:sky;
  s+=box(x,57,338,290,tile)
   +text(x+169,104,i?'כבל תת־קרקעי':'קו עילי',c)
   +text(x+169,153,i?'30 km':'15 km',pale)
   +path('M'+(x+19)+' 211h36m74 0h42m90 0h54',dim)
   +resistor(x+92,211,heat?orange:dim)
   +(i?line(x+171,211,x+261,211,dim):coil(x+171,211,heat?dim:gold));
  if(heat){
   s+=times(3,n=>{
    const w=x+71+21*n,h=169+4*Math.sin(6*t+n);
    return path('M'+w+' '+h+'q10 6 0 11t0 10',orange,3);
   })+text(x+169,284,'0.15 Ω/km',orange,33);
  }else{
   if(!i)s+=pulse(x+216,205,47,gold,t);
   s+=text(x+169,298,i?'X ≈ 0':'0.4 Ω/km',i?faint:gold,33);
  }
 }
 return s+note(heat?id==='heat'?'15 + 30 = 45 km':'ΔP = 1.6875 MW':
  id==='induct'?'סופרים רק את הקטעים העיליים':'ΔQ = 1.5 Mvar',heat?orange:gold);
}
function frequency(id,t){
 const u=lerp(t,0,2.4),a=u*2*Math.PI;
 const x=162+112*Math.cos(a),y=205-112*Math.sin(a),end=299+385*u;
 return title('מחזור אחד של מתח חילופין')+circle(162,205,112,dim)+arrow(162,205,x,y,gold)
  +line(x,y,end,y,mint,3,dashed)+line(299,205,689,205,dim,3)+line(299,77,299,333,dim,3)
  +path('M299 205'+times(101,i=>{const v=Math.min(u,i/100);return ' L'+(299+385*v)+' '+(205-112*Math.sin(v*2*Math.PI))}),sky,6)
  +dot(end,y,mint)+text(164,77,'2π',gold,30)+text(493,357,'50 Hz',sky,30)
  +note('סיבוב מלא בכל מחזור');
}
function capacitors(id,t){
 const focus=id.startsWith('capAir')?0:id.startsWith('capCable')?1:2;
 const ready=id.endsWith('Done');
 const both=id.startsWith('charge')||id.startsWith('qc');
 let s=title('קיבול לאדמה של מופע אחד')+line(52,81,668,81,sky,5)+text(360,116,'Uₚₕ',pale,28);
 for(const i of [0,1]){
  const x=180+360*i,active=focus===2||focus===i;
  const c=!active?faint:i?mint:sky;
  s+=text(x,130,i?'כבל':'קו עילי',c,28)+dot(x-102,81,c)
   +line(x-102,81,x-102,194,c)+line(x-102,217,x-102,284,c)
   +line(x-137,194,x-67,194,c,7)+line(x-137,217,x-67,217,c,7)
   +ground(x-102,284)+text(x+48,192,i?'0.2 μF/km':'0.01 μF/km',c,28)
   +text(x+48,240,i?'30 km':'15 km',c,28);
  if(active)s+=flow('M'+(x-102)+' 90V179M'+(x-102)+' 229V272',t,c)+tip(x-102,154,c,90);
  if(both||(focus===1&&i===0)||(focus===i&&ready))s+=text(x+28,332,i?'21.76559 A':'0.54414 A',i?mint:sky,31);
  else if(focus===i)s+=text(x+28,332,icLabel+'= ?',pale);
 }
 return s+note(id==='chargeDone'?icLabel+'≈ 22.30973 A':id==='charge'?'מחברים את הזרמים של אותו מופע':
  id==='qc'?'מהו ההספק הקיבולי בשלושת המופעים?':id==='qcDone'?sub('ΔQ','C')+'≈ 0.772832 Mvar':'מציבים מיקרופאראד לקילומטר');
}
function ledger(id,t){
 let s=title('מאזן ההספק בנקודה A')+text(101,99,'עומסים',faint,28)
  +text(313,99,'קווים',faint,28)+text(557,99,'מקור',faint,28);
 for(const i of [0,1]){
  const y=165+i*126,c=i?mint:sky;
  s+=row(101,y,174,i?'18 Mvar':'24 MW',c,28)
   +arrow(198,y,412,y,c,t,i*.17,5)
   +text(305,y-17,i?'+ 1.5':'+ 1.6875',orange,27)
   +row(567,y,277,i?(id==='qa'?'18.72717 Mvar':'Q = ?'):id==='ledger'?'P = ?':'25.6875 MW',c,29);
  if(i)s+=text(305,y+39,'− 0.77283',mint,27);
 }
 return s+note('הקיבול מפחית את הדרישה מהמקור',mint);
}

function sites(id,t){
 const both=id==='compare';
 let s=title(both?'שני מצבים נפרדים':id==='near'?'קצר בנקודת ההזנה':'קצר בקצה מעגל 2');
 for(const i of [0,1]){
  const y=96+177*i,far=i===1,lit=both||id===(far?'far':'near');
  const c=lit?orange:dim,x=far?632:326;
  s+=ac(68,y+44,c)+line(68,y+20,68,y,c)+line(68,y,635,y,dim,4,dashed)
   +line(68,y+68,68,y+87,c)+line(68,y+87,153,y+87,c)
   +resistor(190,y+87,c)+line(227,y+87,x,y+87,c)+line(x,y,x,y+87,c)
   +dot(326,y,lit?gold:dim)+text(326,y-22,'A',lit?gold:dim,27)
   +text(193,y+59,rnLabel,c,27);
  if(lit)s+=flow('M68 '+y+'H'+x+'v87H227',t,orange)+tip(248,y,orange)
   +tip(x-48,y+87,orange,180)+bolt(x,y+43,t)+ground(x,y+87);
  if(!far)s+=text(488,y+55,'≈ 150 A',c,31);
  if(far)s+=text(479,y-22,'14 km',c,29)+text(478,y+55,'I = ?',c,29);
 }
 return s;
}
function star(id,t){
 const [x,y]=[196,224],r=131;
 let s=title('המתח בכוכב')+text(218,207,'N',gold,28);
 const pts=[90,-30,210].map(a=>polar(x,y,r,a));
 pts.forEach(([u,v],i)=>{
  s+=line(x,y,u,v,dim,6)+dot(u,v,pale)+text(u,v+(i?43:-27),'L'+(i+1),pale,27);
 });
 return s+dot(x,y,gold)+line(212,98,325,294,sky,3,dashed)+tip(212,98,sky,-120)+tip(325,294,sky,60)
  +trace('M'+x+' '+y+'L'+pts[2].join(' '),t,mint,.4)
  +text(507,104,'בין שני קווים',sky,30)+row(507,154,285,'20,000 V',sky,32)
  +text(507,241,'בין מופע לאפס',mint,30)+row(507,290,285,id==='phase'?'≈ 11,547 V':'Uₚₕ = ?',mint,32)
  +note('בכוכב מחלקים את המתח השלוב בשורש שלוש');
}
function supply(id,t){
 return title('מה ידוע על רשת ההזנה?')+ac(91,208,sky,46)+line(137,208,259,208,sky)
  +coil(259,208,sky)+line(349,208,518,208,sky)
  +circle(563,208,45,sky)+circle(616,208,45,mint)
  +text(91,119,'רשת',sky)+text(304,119,'Xₛ',sky)+text(586,119,'שנאי',mint)
  +row(184,309,300,'Sₖ = ?',gold)+row(555,309,289,'45 MVA',mint)
  +pulse(304,203,63,gold,t)+note('הספק השנאי אינו הספק הקצר של הרשת');
}
function series(id,t){
 const far=['remote','r2','loop','ir','irAlt'].includes(id);
 const alt=id.endsWith('Alt');
 const done=id==='ir'||id==='irAlt';
 const current=far?(done?alt?'131.04 A':'146.02 A':'?'):alt?'134.24 A':'150 A';
 const rn=alt?'86.00 Ω':id==='resistor'?'?':'76.963 Ω';
 const x=far?640:445;
 let s=title(far?'מסלול הנגד בקצה מעגל 2':'מסלול הנגד בקצר בנקודה A')
  +ac(75,212,sky,33)+text(147,222,'Uₚₕ',sky,28)
  +coil(193,132,sky)+text(222,78,'j1.61333 Ω',sky,30)
  +text(354,109,'A',pale)+dot(354,132,pale,8)
  +resistor(276,319,orange)+text(276,282,rnLabel+'= '+rn,orange,27)
  +flow('M75 179V132H193M283 132H'+(far?446:x)+'M'+x+' 132V319H313M239 319H75V245',t,orange)
  +tip(132,132,orange)+tip(163,319,orange,180)+bolt(x,218,t)+ground(x,319)
  +text(53,300,'N',pale,27)+row(far?401:293,214,far?316:221,irLabel+'= '+current,orange,29);
 if(far){
  s+=resistor(483,132,orange)+flow('M520 132H640',t,orange)
   +text(483,99,id==='remote'?'R₂ = ?':'2.10 Ω',orange,29)
   +text(483,178,'14 km',faint,26)+tip(575,132,orange);
 }else s+=path('M445 132H678',dim,4,dashed)+text(563,104,'הכבל',faint,26);
 return s+note(far?'הכבל מתווסף פעם אחת בטור':'הכבל מחוץ ללולאת התקלה');
}
function impedance(id,t){
 const amps=id==='abs';
 const x=98,b=419,h=amps?111:153,y=amps?139:303,v=amps?1:-1;
 const heading=amps?'הגודל הוא אורך החץ':'משולש העכבה';
 return title(heading)+arrow(x,y,x+b,y,orange,t)
  +arrow(x+b,y,x+b,y+h*v,sky,t,.32)
  +arrow(x,y,x+b,y+h*v,gold,t,.61)
  +path('M'+(x+b-21)+' '+y+'v'+(21*v)+'h21',dim,4)
  +text(x+b/2,y-44*v,amps?'145.987 A':rnLabel+'= ?',orange)
  +text(608,y+v*h/2+11,amps?'−j2.979 A':'X',sky,29)
  +text(271,amps?245:163,amps?'|'+irLabel+'| = ?':'Uₚₕ / Iₖ',gold)
  +note('להמחשה בלבד • ללא קנה מידה');
}


// Two superposed paths share the damaged phase. Give the arrows separate tracks
// on this phase so the two reference directions can be compared at the CT.
const sourceY=[92,170,248];
function windings(colors){
 return line(50,92,50,248,sky,5)+text(24,180,'N',sky,26)+sourceY.map((y,i)=>{
  const c=colors[i];
  return dot(50,y,sky,6)+line(50,y,77,y,c)+ac(98,y,c,21)+text(152,y-20,'L'+(i+1),c,26);
 }).join('');
}
const core=(front,rx=37)=>toroid(242,170,rx,112,sky,front);
function paths(id,t){
 const ct=['green','orange','residual','measured'].includes(id);
 const cap=!['earth','orange'].includes(id),rn=!['capPath','green','healthy','ick','shift'].includes(id);
 const both=cap&&rn;
 const r=rn?orange:dim,g=cap?mint:dim;
 const [heading,footer]={
  earth:['דרך נגד ההארקה','חזרה באדמה אל נקודת הכוכב'],
  capPath:['המסלול הקיבולי','משני המופעים התקינים דרך האדמה'],
  both:['שתי תרומות בקצר לאדמה','מסלול הנגד והמסלול הקיבולי'],
  shift:['ביחס לאדמה בזמן הקצר','המתח במופע הפגוע קרוב לאפס'],
  healthy:['זרם בכל מופע תקין','שני הזרמים שונים בזווית'],
  ick:['התרומה הקיבולית במקום הקצר','≈ 66.93 A'],
  green:['לולאת הקיבולים','גם היציאה וגם החזרה עוברות בטבעת'],
  orange:['לולאת נגד ההארקה','החזרה דרך הנגד מחוץ לטבעת'],
  residual:['מה נשאר בסכום הזרמים?','רק הזרם שחוזר דרך הנגד'],
  measured:['זרם שיורי מול זרם התקלה','מדידה בטבעת לעומת הזרם בקצר']
 }[id];
 let s=title(heading)+windings([g,g,rn?r:g]);
 if(ct)s+=core(false);
 for(const i of [0,1]){
  const x=i?524:389,y=sourceY[i];
  s+=cap?flow('M119 '+y+'H'+x,t,g)+tip(319,y,g):line(119,y,x,y,g);
  if(id==='shift'||id==='healthy')s+=text(270,y-18,id==='shift'?'≈ 20 kV':'38.64 A',g,28);
 }
 const L=both?239:248,R=both?257:248;
 if(rn)s+=flow('M119 248L137 '+R+'H623L641 248',t,r)+tip(338,R,r);
 if(cap)s+=flow('M641 248L623 '+L+'H137L119 248',t,g)+tip(314,L,g,180);
 // Return through the earth. The gaps where a capacitor branch crosses a
 // phase are crossings without a junction; dots indicate actual junctions.
 s+=line(50,338,641,338,dim,3,dashed);
 if(rn)s+=flow('M641 248V338H50V316M50 274V248',t,r)+tip(266,338,r,180)
  +tip(50,227,r,-90)+tip(666,296,r,90);
 s+=box(36,274,28,42,ink,r,2)+line(50,248,50,274,r)+line(50,316,50,338,r)
  +text(95,306,rnLabel,r,26)+ground(50,338);
 if(cap){
  s+=flow(both?'M389 320H618V263L641 248':'M389 338H641V248',t,g)
   +tip(562,both?320:338,g)+tip(618,282,g,-90);
  if(both)s+=tip(464,338,r,180);
 }
 for(const i of [0,1]){
  const x=i?524:389,y=sourceY[i];
  s+=line(x,y+12,x,280,ink,18);
  const foot=both?320:338;
  const leg='M'+x+' '+y+'V280M'+x+' 300V'+foot;
  s+=cap?flow(leg,t,g)+tip(x,208,g,90):path(leg,g);
  s+=dot(x,y,g,7)+dot(x,foot,g,6)
   +line(x-25,280,x+25,280,g,6)+line(x-25,300,x+25,300,g,6)+text(x-53,299,'C'+(i+1),g,25);
 }
 if(ct)s+=core(true)+text(242,315,'CTΣ',sky,29);
 s+=dot(641,248,pink,8)+ground(641,338)+path('M650 268l-18 27h18l-17 25',pink,6);
 if(id==='measured')s+=row(234,397,282,'CTΣ ≈ 146.02 A',sky,29)+row(547,397,271,'I ≈ 160.63 A',pink,29);
 else s+=note(footer,id==='ick'?mint:pale);
 if(id==='shift')s+=text(584,219,'≈ 0 V',pink,25);
 else if(id!=='measured')s+=text(639,217,'קצר',pink,26);
 return s;
}
function vectors(id,t){
 const alt=id==='alternative'||id==='ira',res=id==='resultB';
 const x=79,y=298,b=alt?498:543,h=b*66.929197/(alt?134.240391:146.017523);
 const length=alt?'150 A':res?'160.63 A':'?';
 const angle=-Math.atan(h/b)*180/Math.PI;
 let s=title(alt?'אם הזרם הכולל בנקודה A נתון':'משולש הזרמים בקצה הקו')
  +arrow(x,y,x+b,y,orange,id==='vectors'?t:60)
  +text(337,346,alt?id==='ira'?'134.24 A':'?':'146.02 A',orange,33)+dot(x,y,pale);
 if(id!=='vectors'){
  s+=path('M'+(x+b-29)+' '+y+'v-29h29',pale,4)
   +arrow(x+b,y,x+b,y-h,mint,id==='perpendicular'?t:60)
   +text(x+b-121,250,'66.93 A',mint,30)
   +text(x+b+46,207,sub('I','CK'),mint,29);
 }
 if(!['vectors','perpendicular'].includes(id)){
  s+=arrow(x,y,x+b,y-h,gold,t)
   +'<g transform="translate('+(x+b*.45)+' '+(y-h*.45)+') rotate('+angle+')">'+text(0,-22,length,gold,36)+'</g>';
 }
 return s+note(id==='vectors'?'זרם במסלול הנגד':alt?'אותו קירוב של זווית ישרה':'קירוב של זווית ישרה בין הזרמים');
}
function alternatives(id,t){
 const alt=id==='altDone';
 let s=title('מה מתאר הנתון של 150 אמפר?')+text(175,95,'דרך הנגד',orange,30)+text(523,95,'זרם כולל',mint,30);
 const steps=[['150 A','134.24 A','בנגד ליד המקור'],['146.02 A','131.04 A','בנגד בקצה'],['160.63 A','147.14 A','כולל בקצה']];
 steps.forEach(([a,b,label],i)=>{
  const y=148+90*i;
  s+=row(104,y,185,a,orange,29)+row(611,y,185,b,mint,29)
   +text(360,y+10,label,pale,28);
  if(i<2){
   s+=arrow(104,y+28,104,y+60,orange,alt?60:t,i*.6,5)
    +arrow(611,y+28,611,y+60,mint,t,i*.6,5);
  }
 });
 return s+note(alt?'בעמודה הימנית הקיבול כבר כלול בנתון':'ממשיכים לפי הזרם דרך הנגד');
}

function through(id,t){
 const on=id==='balanced',rx=on?37:37+3*Math.sin(4*t);
 let s=title(on?'הזרם חוזר בתוך הטבעת':'טבעת משותפת לפני הפיצול')
  +windings([sky,sky,sky])+core(false,rx);
 s+=sourceY.map((y,i)=>{
  const r=i===2,d=r?'M552 248H119':'M119 '+y+'H552';
  const c=r?mint:gold;
  return on?flow(d,t,c)+tip(379,y,c,r?180:0):path(d,sky)+tip(383,y,sky);
 }).join('');
 s+=core(true,rx)+text(242,327,'CTΣ',sky,33)+line(50,248,50,268,sky)
  +box(36,268,28,46,ink,sky,3)+line(50,314,50,333,sky)+ground(50,333)+text(102,302,rnLabel,sky,26)
  +box(553,63,152,226,tile)+text(629,180,'עומס',pale,31);
 return s+note(on?'אין מסלול חזרה מחוץ לטבעת':'שלושה מוליכי מופע בלבד');
}

function relay(id,t){
 const primary=id!=='relay'&&id!=='relay5';
 const sec=id==='secondary',one=id==='relay1';
 const selected=['ratio','secondary','relay1'].includes(id);
 let s=title('מהטבעת אל ממסר ההגנה')
  +toroid(216,181,38,116,sky,false);
 for(let i=0;i<3;i++){
  const y=106+i*75,c=i===2?orange:faint;
  s+=text(45,y+10,'L'+(i+1),c,28)
   +(i===2?flow('M83 256H347',t,c)+tip(301,256,c):line(83,y,347,y,c));
 }
 s+=toroid(216,181,38,116,sky,true)
  +text(216,341,'CTΣ',sky,31)
  +path('M239 125l25 5-23 5 25 5-22 5 24 5-22 5 23 5',gold,5)
  +flow('M239 125H502M502 226H391V160H269',t,gold)
  +tip(424,125,gold)+tip(439,226,gold,180)
  +box(502,69,202,213,tile,gold)
  +text(603,111,'ממסר',pale,31)+text(603,163,'כניסה נקובה',faint,25)
  +text(603,232,id==='relay'?'?':one?'1 A':'5 A',gold,40)
  +row(531,331,335,sec?'≈ 3.65 A':selected?one?'200 : 1':'40 : 1':'יחס ההשנאה',gold,31);
 return s+note(primary?(one?'200 / 1 A':'200 / 5 A'):'IΣ ≈ 146.02 A',primary?gold:orange);
}
function twoPhase(id,t){
 const signed=id==='signed'||id==='zero';
 const [heading,footer]={
  pair:['קצר בין שני מופעים','הזרם יוצא באחד וחוזר בשני'],
  ct2:['טבעות נפרדות במעגל 2','שני שנאי מופע רואים את הקצר'],
  l2:['המופע האמצעי','אין בו תוספת ישירה של זרם הקצר'],
  signed:['התוספת עקב הקצר','כיוון חיובי ימינה'],
  zero:['מה נשאר בטבעת הגדולה?','−Iₖ + 0 + Iₖ = 0 A']
 }[id];
 let s=title(heading)+windings([mint,dim,orange])+core(false)
  +text(242,333,'CTΣ',sky,31)+text(452,333,'CT2',gold,31)
  +box(410,50,84,239,'none',dim,9);
 sourceY.forEach((y,i)=>{
  const c=[mint,dim,orange][i],active=id==='ct2'?i!==1:id==='l2'&&i===1;
  s+=toroid(452,y,17,26,active?gold:sky,false)
   +(i===1?line(119,y,597,y,dim):flow(i?'M119 248H649':'M649 92H119',t,c)+tip(360,y,c,i?0:180))
   +toroid(452,y,17,26,active?gold:sky,true);
  if(active)s+=pulse(452,y,34,gold,t);
  if(signed)s+=text(552,y-14,['−Iₖ','0','+Iₖ'][i],i===1?faint:c,30);
 });
 return s+core(true)+flow('M649 248V92',t,pink)+dot(649,92,pink)+dot(649,248,pink)
  +tip(649,142,pink,-90)+text(649,309,'קצר',pink,29)
  +note(footer,id==='zero'?gold:pale);
}
function contrast(id,t){
 let s=title('האם הזרם חוזר דרך הטבעת?');
 for(let i=0;i<2;i++){
  const x=350*i;
  let d=box(13,55,336,305,tile)
   +text(180,98,i?'L3 ↔ L1':'קצר לאדמה',i?mint:orange,29)
   +line(44,143,44,239,sky)+toroid(172,191,22,74,sky,false);
  for(let j=0;j<3;j++){
   const y=143+48*j;
   d+=line(44,y,62,y,sky)+ac(78,y,sky,16)
    +(j===2?flow('M94 239H303',t,orange)+tip(230,239,orange):
     !j&&i?flow('M303 143H94',t,mint)+tip(230,143,mint,180):line(94,y,i?267:303,y,dim,4));
  }
  d+=toroid(172,191,22,74,sky,true);
  if(i)d+=flow('M303 239V143',t,pink)+tip(303,191,pink,-90);
  else d+=flow('M303 239V300H44V239',t,orange)+box(32,254,24,31,ink,orange,2)
   +tip(173,300,orange,180)+ground(303,300)+text(96,278,rnLabel,orange,25);
  s+='<g transform="translate('+x+' 0)">'+d+'</g>'+row(x+180,396,334,i?'IΣ = 0 A':'IΣ ≈ 146.02 A',i?mint:orange);
 }
 return s;
}
function recap(id,t){
 const answers=[
  ['הספק בנקודה A','31.79 MVA'],
  ['קצר לאדמה בקצה','160.63 A'],
  ['יחס לדוגמה','200 / 5 A'],
  ['מופעים במעגל 2','L1   +   L3']
 ];
 return title('ארבעה סעיפים • הפירוש הראשון')+answers.map(([key,value],i)=>{
  const y=99+i*75,c=[sky,orange,gold,mint][i];
  return text(543,y+10,key,pale,28)+arrow(381,y,313,y,c,t,.22*i)+row(157,y,273,value,c);
 }).join('')+note('בהנחת 150 אמפר בנגד בתקלה בנקודה A');
}

export const art={};
function register(scene,ids){
 for(const id of ids.split(' '))art[id]=t=>scene(id,t);
}
register(network,'intro point transformer neutral sumRing branches normal other');
register(bases,'bases plate zt xt');
register(lengths,'row1 row2 row3 air airDone cable cableDone lengths');
register(triangle,'triangle angle angleDone active activeDone reactive reactiveDone resultA');
register(lag,'lag');
register(loads,'loads totals current currentDone');
register(losses,'heat heatDone induct inductDone');
register(frequency,'omega');
register(capacitors,'caps capAir capAirDone capCable capCableDone charge chargeDone qc qcDone');
register(ledger,'ledger pa qa');
register(sites,'near far compare');
register(star,'star phase');
register(supply,'xs');
register(series,'resistor rn remote r2 loop ir rnAlt irAlt');
register(impedance,'impedance abs');
register(paths,'earth capPath both shift healthy ick green orange residual measured');
register(vectors,'vectors perpendicular add resultB alternative ira');
register(alternatives,'altDone options');
register(through,'ring balanced');
register(relay,'relay relay5 rated ratio secondary relay1');
register(twoPhase,'pair ct2 l2 signed zero');
register(contrast,'contrast');
register(recap,'end');
