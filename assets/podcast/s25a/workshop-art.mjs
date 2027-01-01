// Summer 2025 A, workshop feeder. Each view owns its reveal state, so seeking
// back or pausing midway through a trace cannot expose a later calculation.
import {text,path,dot,box,line,arrow,lerp,flow,polar,sky,pale,mint,gold,pink,dim} from '../s26/board.mjs';

const ink='#0e2235',panel='#18374f',soilFill='#46382e',copper='#f4ac74';
const dash='stroke-dasharray="8 8"';
const head=s=>text(360,39,s,pale,32);
const foot=(s,c=pale)=>box(7,368,706,56,panel)+text(360,407,s,c,30);
const ring=(x,y,r,c,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const trace=(d,c,t,delay=0,span=1.25,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,span))+'"');
const fac=.82*1.10,ib=135000/(Math.sqrt(3)*400),ir=250*.9;
const fault=400/(Math.sqrt(3)*.19),low=fault*.9,limit=1.1*fault;

// Four copper cores in one cable inside a pipe. The heat arrows describe
// heat transfer, not current in the surrounding soil.
function pipe(t,id){
 const cores=id==='cores',site=id==='site',heat=id==='heat';
 let s=head(cores?'ארבעה גידים בכבל אחד':heat?'פינוי חום מהכבל':site?'הזנה לבית המלאכה':'כבל רב־גידי בצינור באדמה')
  +box(9,92,702,267,soilFill,'none',6)+line(10,91,710,91,copper,4)
  +text(530,79,'פני הקרקע',copper,26);
 for(let i=0;i<7;i++)s+=line(22+49*i,112,39+49*i,95,copper,3);
 const x=184,y=230;
 s+=dot(x,y,ink,116)+ring(x,y,118,pale,12)+dot(x,y,panel,93)+ring(x,y,92,dim,7);
 for(let i=0;i<4;i++){
  const X=x+(i%2?40:-40),Y=y+(i<2?-40:40),r=32;
  s+=dot(X,Y,'#dce4e6',r)+dot(X,Y,copper,23);
  if(cores)s+=text(X,Y+10,['L1','L2','L3','?'][i],ink,29);
  else for(let j=0;j<6;j++)s+=dot(...polar(X,Y,14,j*60),'#aa613c',4);
  if(i<=t*2&&t*2<i+1)s+=ring(X,Y,r+2,gold,5);
 }
 if(heat||id==='hot'||id==='thermal'){
  for(const a of [-45,0,45,135,180,225]){
   const k=lerp(t,0,1.45);
   s+=arrow(...polar(x,y,97,a),...polar(x,y,103+56*k,a),gold,60,0,6);
  }
 }
 const rows={
  site:['צינור','מעטפת הכבל','ארבעה גידים'],
  soil:['Cu  ·  XLPE','50 °C','1.5 K·m/W'],
  heat:['המוליכים מתחממים','החום עובר דרך','הבידוד והצינור'],
  route:['שיטה ל׳','כבל רב־גידי','צינור באדמה'],
  method:['שיטה ל׳','XLPE  ·  90 °C','90.6'],
  hot:['טבלה 2','50 °C  ·  90 °C','0.82'],
  thermal:['טבלה 3','1.5 K·m/W','1.10'],
  cores:['שלושה מופעים','הגיד הרביעי','מה תפקידו?']
 }[id];
 rows.forEach((v,i)=>{
  const y=121+i*78;
  s+=box(352,y,344,64,ink,i===2?gold:'none')+text(524,y+43,v,i===2?gold:pale,31);
 });
 const footer={site:'חתך רוחב של כבל יחיד',soil:'נחושת ובידוד המתאים לתשעים מעלות',
  heat:'הקרקע משפיעה על קצב פינוי החום',route:'מתאימים את שיטת ההתקנה לתיאור בשאלה',method:'טבלת העמסה לפי סוג הבידוד',
  hot:'טמפרטורת הקרקע ובידוד הכבל',thermal:'התנגדות תרמית · כבל בצינור',cores:'מחפשים את החיבור בכניסה למבנה'};
 return s+foot(footer[id]);
}

// Power and impedance triangles retain the specified angles.
function triangle(t,id){
 const power=id==='power',ang=(power?37:77)*Math.PI/180;
 const x=power?80:180,y=321,h=power?240:250,u=x+h/Math.tan(ang),v=y-h;
 const r=power?93:35;
 return head(power?'ההספק הנתון בבית המלאכה':'משולש עכבת לולאת התקלה')
  +path('M'+(u-18)+' '+y+'v-18h18',dim,4)
  +arrow(x,y,u,y,mint,t,0,7)+arrow(u,y,u,v,gold,t,.25,7)+arrow(x,y,u,v,sky,t,.48,7)
  +path('M'+(x+r)+' '+y+'A'+r+' '+r+' 0 0 0 '+(x+r*Math.cos(ang))+' '+(y-r*Math.sin(ang)),pale,3)
  +(power?text(220,294,'37°',pale,31):text(102,287,'77°',pale,31)+line(145,280,203,296,pale,2,dash))
  +text((x+u)/2,355,power?'P  ·  kW':'R',mint,30)
  +text(power?538:306,(y+v)/2+9,power?'Q  ·  kvar':'X',gold,32)
  +text(power?174:93,160,power?'135 kVA':'Z',sky,34)
  +(power?'':text(516,175,'tan 77°',pale,34)+text(516,225,'= X / R',gold,34))
  +foot(power?'היתר הוא גודל ההספק המדומה':id==='tau'?'τ ≈ 13.79 ms':'יחס הניצבים קובע את קצב הדעיכה',sky);
}

function factors(t,id){
 const back=id==='required';
 let s=head(back?'מהכוונון בחזרה לטבלה':'מערך הטבלה לתנאי ההתקנה');
 for(const [i,c,label,value] of [[0,sky,'קרקע חמה','0.82'],[1,mint,'פינוי חום','1.10']]){
  const x=190+340*i;
  s+=box(x-148,65,296,103,panel,c)+text(x,103,label,c,29)+text(x,151,value,pale,40);
 }
 const left=back?'221.73 A':'100%',right=back?'200 A':'90.2%';
 return s+text(360,134,'×',pale,36)+text(140,235,'בטבלה',pale,29)+text(580,235,'בשטח',pale,29)
  +text(140,318,left,sky,36)+text(580,318,right,mint,36)
  +text(360,269,back?'÷ 0.902':'× 0.902',gold,32)
  +arrow(back?478:242,306,back?242:478,306,gold,t,0,8)
  +foot(back?'מחפשים ערך טבלה שאינו קטן מהנדרש':'מכפלת המקדמים מקטינה את הזרם המותר');
}

const sizeStages=['small','smallRated','pick','check','mismatch','up','high'];
function sizing(t,id){
 const stage=sizeStages.indexOf(id),late=stage>=4,rows=stage>=5?3:stage>=2?2:1;
 const settings=late?ir:200;
 let s=head('טבלה 90.6 · נחושת תלת־מופעית')
  +text(95,90,'mm²',pale,30)+text(276,90,'בטבלה',sky,30)+text(575,90,'אחרי תיקון',mint,30);
 for(let i=0;i<rows;i++){
  const y=110+i*77,a=[95,120,150][i],iz=[196,223,252][i];
  const rated=stage>=[1,3,6][i],enough=iz*fac>=settings,c=enough?mint:pink;
  const active=i===rows-1;
  s+=box(16,y,688,68,panel,active?gold:'none')
   +text(95,y+45,a,pale,33)+text(276,y+45,iz+' A',sky,33)
   +arrow(369,y+34,453,y+34,rated?c:dim,active?t:60,0,5)
   +text(575,y+45,rated?(iz*fac).toFixed(2)+' A':'?',rated?c:dim,33);
 }
 return s+foot('I′z = Iz × 0.902   ·   '+settings+' A ≤ I′z ?',gold);
}

// Draw all currents within a comparison from the same zero.
function compare(t,id){
 const core=['זרם העבודה',ib,sky],test=['כוונון לדוגמה',200,gold];
 const rows={
  demand:[core],setting:[core,test],match:[core,test,['זרם מותר בכבל',223*fac,mint]],
  settings:[['אפשרויות 1 ו־2',.9*160,pink],core],
  large:[['אפשרויות 1 ו־2',.9*160,pink],core,['אפשרויות 3 ו־4',ir,gold]],
  three:[['סף אפשרות 3',ir*5,gold]],four:[['סף אפשרות 3',ir*5,gold],['סף אפשרות 4',ir*8,pink]],
  threshold:[['סף אפשרות 3',ir*5,gold],['תקלה במתח נקוב',fault,sky],['סף אפשרות 4',ir*8,pink]],
  minimum:[['תקלה במתח מזערי',low,pink],['סף אפשרות 3',ir*5,gold],['תקלה במתח נקוב',fault,sky]],
  rms:[['זרם קצר יעיל מרבי',limit,sky]],
  values:[['זרם קצר יעיל מרבי',limit,sky],['רגעי אחרי 10 אלפיות שנייה',sample,mint]]
 }[id];
 const magnet=['three','four','threshold','minimum'].includes(id);
 const labels={
  demand:'זרם בכל אחד משלושת המופעים',setting:'כוונון אפשרי לצורך בדיקת החתך',match:'194.86 A   ≤   200 A   ≤   201.15 A',
  settings:'הכוונון נמוך מזרם העבודה',large:'עדיין צריך לבדוק את הכבל',
  three:'5 × 225 A',four:'8 × 225 A',threshold:'השוואת ספים במתח נקוב בלבד',
  minimum:'הפעלה מגנטית אינה מובטחת',rms:'מקדם מתח 1.1',values:'זרם יעיל וזרם רגעי הם גדלים שונים'};
 const width=646,max=magnet?(id==='minimum'?1300:1900):id==='values'?3000:id==='rms'?1500:240;
 let s=head(magnet?'מנגנון מגנטי · זרם יעיל':id==='rms'||id==='values'?'קצר בלוח הראשי':'העמסה וכיוונון תרמי');
 rows.forEach(([label,value,c],i)=>{
  const y=99+(3-rows.length)*48+i*95,w=width*value/max;
  s+=text(37,y,label,pale,30,'end')+text(683,y,(Number.isInteger(value)?value:value.toFixed(2))+' A',c,34,'end')
   +box(37,y+16,width,23,panel)+box(37,y+16,w*lerp(t,i*.15,1.2),23,c);
 });
 if(['threshold','minimum','match'].includes(id)){
  const x=37+width*(magnet?ir*5:200)/max;
  for(const y of [115,210,305])s+=line(x,y-6,x,y+35,pale,4,dash);
 }
 return s+foot(labels[id],id==='minimum'?pink:gold);
}

// A one-phase equivalent of the three-phase feed. The bond connects the
// incoming PEN/neutral terminal to the equipotential bar, not the PE to a
// phase. Only the fault in a metal enclosure completes the L-to-PE circuit.
// Gold dashes in the soil denote a possible return path, not buried copper.
function network(t,id){
 const open=id==='open',faulted=open||id==='closed',entry=id==='entry';
 const showPen=!entry,split=showPen&&id!=='pen',focus=['bridge','entry'].includes(id);
 const title={entry:'כניסת ההזנה לבית המלאכה',pen:'לפני הכניסה · מוליך משותף',split:'אחרי הכניסה · הפרדת האפס וההגנה',
  branches:'נקודת ההפרדה בכניסה למתקן',tn:'TN-C-S',bridge:'מוליך האיפוס',closed:'תקלה לגוף · מגשר תקין',open:'תקלה לגוף · נתק במגשר'};
 const label={entry:'מוצג מופע אחד מתוך שלושה',pen:'מוליך משותף לאפס ולהגנה',
  branches:'עוקבים אחר המוליכים מהכניסה אל הצרכן',split:'משמאל מוליך משותף · מימין שני מוליכים',tn:'איפוס · מהשנאי לצרכן',
  closed:'חזרה בעיקר דרך המתכת',open:'דרך אפשרית באדמה · ניתוח עיוני בלבד',
  bridge:'בין האפס לפס השוואת הפוטנציאלים'};
 const x=337;
 let s=head(title[id])+box(4,311,712,48,soilFill,'none',6)
  +text(77,80,'מקור',pale,27)+text(248,80,'מופע אחד',sky,27)+text(617,80,'גוף מתכתי',pale,27)
  +box(548,109,144,170,panel,pale,10)
  +path('M77 205V107H465V142H595',sky,6)
  +dot(77,156,ink,31)+ring(77,156,31,sky)
  +path('M57 156Q67 129 77 156T97 156',sky,4)
  +path('M595 142v9l-9 5 18 8-18 8 18 8-18 8 9 5v12',pale,4)
  +path('M595 205H77V334',dim,6)+line(x,271,x,334,dim,5)
  +path('M300 271H380',gold,12)+path('M380 271H502V298H620V279',mint,6)
  +dot(620,279,mint,7)+dot(77,205,sky,7)+dot(x,205,sky,7)
  +line(52,316,102,316,gold,3)+line(58,324,96,324,gold,3)+line(66,332,88,332,gold,3)
  +line(312,316,362,316,gold,3)+line(318,324,356,324,gold,3)+line(326,332,348,332,gold,3)
  +text(493,345,'אדמה',copper,27);
 if(showPen)s+=trace('M77 205H337',sky,t,0,1,7)+text(205,189,'PEN',sky,31);
 if(split)s+=trace('M337 205H595',sky,t,.4,1,6)+text(464,190,'N',sky,29)
  +trace('M380 271H502V298H620V279',mint,t,.75,.8,6)+text(459,257,'PE',mint,29);
 if(!open)s+=line(x,205,x,271,focus?gold:sky,8);
 if(focus)s+=box(320,190,34,95,'none',gold,7)
  +text(195,254,entry?'החיבור בכניסה':'מוליך האיפוס',gold,27)+arrow(288,245,317,241,gold,t,0,4);
 if(id==='pen')s+=line(124,199,298,199,sky,4,dash);
 if(id==='branches')s+=text(190,287,'C  ·  PEN',sky,31);
 if(id==='split'||id==='tn'){
  s+=text(190,287,id==='tn'?'C  ·  PEN':'C',sky,31)+text(646,253,'S',mint,31);
 }
 if(open)s+=path('M337 205v12M337 271v-12',sky,6)+path('M327 228l20 20m-20 0 20-20',pink,6)+text(242,252,'נתק',pink,29);
 if(faulted){
  s+=flow('M77 123V107H465V142H664V279H620',t,pink)+dot(595,142,pink,6)
   +arrow(243,107,281,107,pink)+arrow(664,174,664,214,pink)
   +path('M655 244l-13 22h13l-10 20 32-29h-16l11-13',gold,4)
   +flow('M620 279V298H502V271H337',t,mint)+arrow(467,271,424,271,mint);
  if(open){
   s+=flow('M337 271V332',t,mint)+flow('M77 332V205',t,gold)
    +line(337,332,77,332,gold,7,'stroke-dasharray="12 11" stroke-dashoffset="'+(-t*47%23)+'"')
    +arrow(237,332,176,332,gold);
  }else s+=flow('M337 271V205H77',t,mint)+arrow(236,205,185,205,mint);
  s+=flow('M77 205V187',t,mint);
 }
 return s+foot(label[id],open?gold:mint);
}
function stripe(t,id){
 const ends=id==='stripe',blue='#428aff';
 let s=head('המוליך המחבר את האפס לפס ההשוואה')
  +text(360,122,'בידוד כחול',sky,34)+arrow(360,138,360,182,sky,t)
  +line(39,229,681,229,copper,32)+line(108,229,612,229,blue,74)+box(93,192,534,74,blue,'none',0);
 if(ends){
  for(const [i,x] of [92,566].entries()){
   s+=box(x,191,62,76,'#21a565','none',5);
   for(const n of [10,39])s+=box(x+n,191,14,76,'#fff451','none',1);
   s+=arrow(x+31,338,x+31,276,gold,t,i*.3);
  }
  s+=text(360,332,'צהוב־ירוק',gold,34);
 }
 return s+foot(ends?'סימון נוסף בשני הקצוות':'מוליך האיפוס לאורך הבידוד');
}

// The maximum is taken over starting angles at t=10 ms, not over time.
// A positive and a negative extremum have opposite signs and equal magnitudes.
const tau=Math.tan(77*Math.PI/180)/(100*Math.PI),amplitude=Math.SQRT2*limit;
const ac=ms=>-amplitude*Math.cos(Math.PI*ms/10);
const dc=ms=>amplitude*Math.exp(-.001*ms/tau);
const total=ms=>ac(ms)+dc(ms),sample=total(10);
function wave(t,id){
 const cycle=id==='cycle'||id==='degrees',opposite=id==='reverse';
 const sign=opposite?-1:1;
 const descriptors=cycle?[[ms=>Math.sin(Math.PI*ms/10),sky,'']]:
  [[ac,sky,'מחזורי'],[dc,gold,'דועך'],[total,mint,'סכום רגעי']];
 const x=ms=>56+30.5*ms,y=v=>206-sign*v*(cycle?108:.049);
 let s=line(43,206,690,206,dim,3)+line(56,60,56,359,dim,3)
  +line(x(10),56,x(10),356,gold,3,dash)
  +text(56,396,'0',pale,27)+text(x(5),396,'5',pale,27)
  +text(x(10),396,'10 ms',gold,29)+text(x(15),396,'15',pale,27)+text(x(20),396,'20',pale,27);
 const label={
  cycle:'50 Hz  ·  T = 20 ms',degrees:'10 ms  ↔  180°',periodic:'הרכיב המחזורי',decay:'הרכיב החד־כיווני',
  wave:'מחברים באותו רגע',sines:'δ = −90°',alpha:'α = −13°',reverse:'α = 167°',result:'i = +2.806 kA'
 }[id];
 if(cycle)s+=head('מחזור אחד בתדר 50 הרץ')+line(56,75,x(10),75,gold,4)+arrow(58,75,x(10),75,gold,t);
 const end=lerp(t,0,2.75);
 for(const [i,[f,c,name]] of descriptors.entries()){
  const on=id==='periodic'?i===0:id==='decay'?i===1:true;
  if(!cycle)s+=text([120,339,572][i],37,name,on?c:dim,29);
  if(!on&&i===2)continue;
  let d='';
  for(let j=0;j<=168;j++){
   const ms=20*j/168;
   d+=(j?'L':'M')+x(ms).toFixed(1)+' '+y(f(ms)).toFixed(1);
  }
  s+=path(d,on?c:dim,on?3:2,'opacity="0.32"');
  if(on){
   const last=end*20;
   let trail='';
   for(let j=0;j<=168;j++){
    const ms=last*j/168;
    trail+=(j?'L':'M')+x(ms).toFixed(1)+' '+y(f(ms)).toFixed(1);
   }
   s+=path(trail,c,i===2?6:5)+dot(x(last),y(f(last)),c,5);
   if(end>=.5)s+=dot(x(10),y(f(10)),c,8);
  }
 }
 const top=opposite?55:cycle?87:311;
 return s+box(426,top,280,46,ink,panel,9)+text(566,top+32,label,cycle?sky:pale,27);
}
function angles(t){
 const x=184,y=301;
 return head('זווית הלולאה וזווית תחילת הקצר')
  +arrow(x,y,486,y,dim)+arrow(x,y,...polar(x,y,225,77),sky,t)
  +path('M289 301A105 105 0 0 0 207.62 198.69',gold,4)
  +text(240,263,'77°',gold,30)+text(139,169,'Z',sky,34)
  +text(518,136,'φK = 77°',sky,32)+text(518,197,'α = ?',gold,38)
  +foot('זווית העכבה נתונה · זווית המתח מבוקשת');
}

function header(t){
 const labels=[['זרם נקוב','In',sky],['תרמי','Ir',gold],['מגנטי','Im',pink]];
 let s=head('קוראים את הכוונונים בשני שלבים');
 for(const [i,[title,symbol,c]] of labels.entries()){
  const x=113+247*i;
  s+=box(x-88,107,176,164,panel,c)+text(x,159,title,pale,31)+text(x,235,symbol,c,44);
  if(i>0)s+=text(x-122,127,'× k'+i,pale,26)+arrow(x-157,202,x-95,202,c,t,(i-1)*1.2,6);
 }
 return s+foot('Ir = k1 × In   ·   Im = k2 × Ir');
}

// No breaker characteristic is supplied. Only the abscissa and the required
// time limit are known. A time curve or a trip point here would be fictitious.
function curve(t){
 const x0=80,x=448,y0=280,y=172;
 return head('בדיקת זמן הניתוק · אופיין היצרן חסר')
  +arrow(x0,y0,x0,64,dim)+arrow(x0,y0,655,y0,dim)
  +text(147,85,'t [s]',pale,29)+text(637,329,'I [A]',pale,29)
  +line(x0,y,639,y,pink,3,dash)+text(142,156,'5 s',pink,34)
  +trace('M448 277V82',gold,t,0,1.5,5)+text(x,328,low.toFixed(2)+' A',gold,32)
  +text(515,135,'?',mint,55)+text(260,239,'זמן מרבי ?',pale,30)
  +foot('נדרשת בדיקה כולל תחום הסבילות',gold);
}
function summary(t){
 let s=head('התאמת הכבל לכוונון התרמי');
 for(const [i,[title,set,area,iz]] of [['סעיף א׳ · דוגמה',200,120,223],['סעיף ה׳ · אפשרות 3',ir,150,252]].entries()){
  const y=62+151*i;
  s+=box(9,y,702,135,panel)+text(360,y+42,title,pale,31)
   +text(110,y+104,set+' A',gold,32)+arrow(207,y+93,278,y+93,sky,t,i*.55)
   +text(360,y+104,area+' mm²',sky,31)+arrow(447,y+93,514,y+93,mint,t,.5+i*.55)
   +text(613,y+104,(iz*fac).toFixed(2)+' A',mint,33);
 }
 return s+foot('יש לאמת לולאת תקלה וזמן ניתוק',gold);
}
const views=(fn,names)=>Object.fromEntries(names.split(' ').map(id=>[id,t=>fn(t,id)]));
export const art={
 ...views(pipe,'site soil heat route method hot thermal cores'),
 ...views(triangle,'power angle tau'),
 ...views(factors,'factors required'),
 ...views(sizing,sizeStages.join(' ')),
 ...views(compare,'demand setting match settings large three four threshold minimum rms values'),
 ...views(network,'entry pen branches split tn bridge closed open'),
 ...views(stripe,'blue stripe'),
 ...views(wave,'cycle degrees periodic decay wave sines alpha reverse result'),
 faultAngle:angles,header,curve,summary
};
