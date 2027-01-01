// Summer A 2025 Q3. Each drawing is reconstructed from the selected cue and
// its local time, including when the transport seeks back from a later answer.
import {box,sky,pale,gold,mint,pink,dim,text,lerp,line,path,dot,flow,arrow,polar} from '../s26/board.mjs';

const ink='#0e2235',panel='#18374f',earth='#47392f',sand='#efbb86';
const dash='stroke-dasharray="9 9"';
const head=s=>text(360,36,s,pale,32);
const foot=(s,c=pale)=>box(7,368,706,56,panel)+text(360,406,s,c,30);
const ring=(x,y,r,c,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const trace=(d,c,t,delay=0,span=1.1,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,span))+'"');
const cross=(x,y)=>path('M'+(x-12)+' '+(y-12)+'l24 24m0-24l-24 24',pink,7);
const ground=(x,y,c=mint)=>path('M'+(x-23)+' '+y+'h46m-40 11h34m-27 11h20',c,4);
const ac=(x,y)=>dot(x,y,ink,27)+ring(x,y,27,pale)+path('M'+(x-18)+' '+y+'q9-25 18 0t18 0',pale,4);
const num=(x,d=2)=>x.toFixed(d);
const mainA=63,factor=.91*1*.85,seek=mainA/factor,chargerA=25,amps=10*chargerA,U=50,R=.34;

function feeders(t,id){
 const site=id==='site',tag=['main','ev','rating'].includes(id),ev=id==='ev'||id==='rating';
 const heading={site:'בית דו־משפחתי',feed:'כבל נפרד לכל כניסה',main:'מפסק ראשי בכל כניסה',ev:'מהלוח הביתי אל עמדת הטעינה',rating:'לכל קטע מבטח משלו'};
 const bottom={site:'פילר אחד ושתי כניסות לבית',feed:'שני הכבלים חולקים תוואי בקרקע',main:'בכל כניסה בודקים מופע אחד בכל פעם',ev:'המא״ז של העמדה נמצא בלוח הדירה',rating:'שני הדירוגים מתייחסים לקטעים שונים'};
 let s=head(heading[id])+box(26,112,151,175,panel,sky,8)+box(39,127,125,145,ink,dim,4)
  +text(102,201,'פילר',pale,32)+dot(147,232,sky,6)+path('M64 152h75m-75 10h75',dim,4);
 for(const i of [0,1]){
  const y=120+169*i,clr=i===1&&ev?dim:sky;
  const d='M177 '+(176+i*50)+'H227V'+y+'H310';
  s+=path(d,dim,6)+trace(d,clr,t,i*.43)+arrow(251,y,301,y,clr,t,.63+i*.43,5)
   +path('M296 '+(y-33)+'l108-40 108 40',clr,6)
   +box(310,y-33,188,88,panel,clr,4)+text(404,y+1,'כניסה '+(i?'ב׳':'א׳'),pale,29)
   +text(404,y+42,tag?'3 × 63 A':'לוח ראשי',tag?gold:clr,30);
 }
 if(ev){
  s+=trace('M498 128H611',mint,t,.5)+arrow(530,128,576,128,mint,t,.62)
   +box(590,73,88,137,panel,mint,11)+box(602,89,64,39,ink,dim,3)
   +path('M643 141l-26 27h18l-9 24 26-33h-17z',mint,4)
   +path('M678 97q30 0 26 47v68q0 25-26 25H632V210',pale,5)
   +text(629,278,'טעינה',mint,31)+text(629,323,'C25',gold,34);
 }else{
  for(const y of [120,289]){
   s+=line(498,y,567,y,dim,5)+dot(567,y,dim,6)+path('M567 '+(y-32)+'v64',dim,5);
   for(const k of [-32,0,32])s+=line(567,y+k,641,y+k,dim,5)+box(641,y+k-10,34,20,panel,sky,3);
  }
  if(!site)s+=text(616,210,'מעגלים',pale,27);
 }
 return s+foot(bottom[id]);
}

function poles(t){
 let s=head('מה פירוש שלושה מופעים?')+box(253,59,212,290,panel,dim);
 for(const j of [0,1,2]){
  const y=112+90*j;
  s+=text(66,y+10,'L'+(j+1),sky,33)+line(115,y,552,y,dim,4)
   +trace('M115 '+y+'H552',gold,t,.48*j)+arrow(493,y,550,y,gold,t,.48*j,5)
   +box(290,y-25,138,50,ink,gold)+text(359,y+12,'63 A',gold,32)
   +text(626,y+10,'מופע',sky,28);
 }
 return s+foot('הדירוג חל על כל קוטב במפסק');
}

// End view of two separate ducts, tangent at x=360. Heat arrows leave
// the insulation; they are deliberately distinct from the circuit tracers.
const coreLabels=['L1','L2','L3','N','PE'],coreColors=[gold,gold,gold,sky,mint];
const positions=[[-60,-25],[0,-65],[60,-25],[-40,47],[40,47]];
function cable(t,id){
 const pair=['pipes','warm','energy','hot','thermal','method'].includes(id);
 const hot=id==='hot',heat=id==='warm'||id==='energy',pe=['peCore','commercial'].includes(id);
 const [title,caption]={
  cores:['חתך הכבל לכל כניסה','שלושה מופעים, אפס וגיד הגנה'],
  material:['המוליך והבידוד','בוחרים עמודה לפי חומר המוליך'],
  peCore:['גיד ההגנה בכבל ההזנה','כל הגידים כאן מאלומיניום'],
  commercial:['דוגמה לכבל אחיד','חתך גיד ההגנה יכול להיות גדול מהמזערי'],
  pipes:['חתך לרוחב התוואי','כבל אחד בכל צינור · המרווח אפס'],
  warm:['שני הכבלים מחממים את הקרקע','החצים מציגים פיזור חום'],
  energy:['פינוי החום כשהצינורות צמודים','חימום הדדי מקטין את כושר ההעמסה'],
  hot:['טמפרטורת הקרקע','40 °C'],
  thermal:['התנגדות תרמית סגולית של הקרקע','2.5 K·m/W'],
  method:['שיטה ל׳ · כבל רב־גידי בצינור בקרקע','בידוד לתשעים מעלות · טבלה 90.6']
 }[id];
 let s=head(title);
 if(pair){
  s+=box(6,76,708,284,earth,'none',5)+line(7,76,713,76,sand,5);
  for(let x=20;x<705;x+=41)s+=line(x,92,x+15,77,sand,3);
 }
 for(const x of pair?[233,487]:[186]){
  const y=pair?222:210;
  if(pair)s+=dot(x,y,ink,126)+ring(x,y,122,pale,10);
  s+=dot(x,y,panel,108)+ring(x,y,107,dim,6);
  for(const [i,[dx,dy]] of positions.entries()){
   const X=x+dx,Y=y+dy,col=coreColors[i];
   s+=dot(X,Y,col,30)+dot(X,Y,'#e3e8ee',24)+text(X,Y+9,coreLabels[i],ink,24);
   if(pe?i===4:t<2.5&&Math.floor(t*2)===i)s+=ring(X,Y,35,pe?mint:pale,4);
  }
  if(heat)for(const deg of x<360?[128,152,180,202,230]:[52,28,0,-22,-50]){
   const d=135+40*lerp(t,0,1.6);
   s+=arrow(...polar(x,y,99,deg),...polar(x,y,d,deg),gold,60,0,5);
  }
 }
 if(pair&&!heat){
  const c=hot||id==='thermal'?gold:mint;
  s+=trace('M360 91V206',c,t,0,1.25)+arrow(360,162,360,212,c,t,.55,5)
    +ring(360,222,13,c,4);
 }else if(!pair){
  const parts={
   cores:['שלושה מופעים','אפס','הגנה'],
   peCore:['מופע · 35 ממ״ר','אותו כבל','מהו חתך ההגנה?'],
   commercial:['5 × 35 mm²','35 mm² ≥ 16 mm²','דוגמה בלבד'],
   material:['מוליך אלומיניום','בידוד מוצלב','XLPE']
  }[id];
  parts.forEach((label,i)=>{
   const y=95+83*i,c=[gold,sky,mint][i];
   s+=box(352,y,340,67,panel,c)+text(522,y+44,label,c,30)
    +trace('M359 '+(y+66)+'h326',c,t,i*.5,1.05,4);
  });
 }
 return s+foot(caption,hot||id==='thermal'?gold:pale);
}

// Compact extracts in the printed reading order. Only the requested cell
// is initially hidden. The guide supplies the name and printed page.
function table(t,title,data,row,col,reveal,caption){
 const step=280/data.length,dx=684/data[0].length,cx=i=>18+dx*(i+.5),cy=i=>65+step*(i+.5);
 let s=head(title);
 data.forEach((items,i)=>items.forEach((label,j)=>{
  const selected=i===row&&j===col,x=cx(j),y=cy(i);
  const c=selected?(reveal?mint:gold):i===0||j===items.length-1?pale:sky;
  const fill=selected?'#18534e':i===row||j===col?panel:'#122b40';
  s+=box(x-dx/2+3,y-step/2+3,dx-6,step-6,fill,selected?c:dim,7)
   +text(x,y+10,selected&&!reveal?'?':label,c,selected?35:29);
 }));
 const y=cy(row)+step/2-6,x=cx(col)-dx/2+6;
 return s+trace('M693 '+y+'H'+x,gold,t,.05,.95,5)
  +trace('M'+x+' 70V'+y,sky,t,.4,1.16,5)+foot(caption,reveal?mint:pale);
}
function coeff(t,id){
 const reveal=!id.endsWith('Row');
 if(id.startsWith('temp'))return table(t,'טבלה 2 · בידוד וקרקע',
  [['90 °C','70 °C','קרקע'],['0.96','0.94','35 °C'],['0.91','0.87','40 °C'],['0.86','0.80','45 °C']],2,0,reveal,
  reveal?'מתקנים לפי מקדם 0.91':'שורת ארבעים מעלות · בידוד לתשעים');
 if(id.startsWith('soil'))return table(t,'טבלה 3 · התנגדות תרמית סגולית',
  [['3.0','2.5','2.0','K·m/W'],['0.96','1.00','1.05','מקדם תיקון']],1,1,reveal,
  reveal?'בערך הייחוס המקדם הוא 1':'יורדים מהערך הנתון אל המקדם');
 return table(t,'טבלה 7 · כבלים רב־גידיים בצינורות',
  [['100 cm','50 cm','25 cm','0 cm','קבוצות'],['0.95','0.95','0.90','0.85','2']],1,3,reveal,
  reveal?'מקדם הקיבוץ הוא 0.85':'שתי קבוצות צמודות · מרחק אפס');
}

function factors(t,id){
 const product=id!=='factors',label=id==='lookup';
 let s=head(id==='factors'||id==='product'?'מקדמי התיקון':'מה נדרש בטבלת הייחוס?');
 for(const [i,term] of ['0.91','1.00','0.85'].entries()){
  const x=127+i*233,c=[sky,mint,gold][i];
  s+=box(x-89,64,178,112,panel,c)+text(x,104,['טבלה 2','טבלה 3','טבלה 7'][i],pale,28)
   +text(x,152,term,c,38)+trace('M'+x+' 176V198H360V212',c,t,.22*i,.93,5);
  if(i>0)s+=text(x-116,136,'×',pale,39);
 }
 s+=box(238,214,244,63,panel,mint)+text(360,258,product?num(factor,4):'?',mint,37);
 if(id==='target'||label){
  s+=text(360,337,label?num(seek)+' A':'63 A   ÷   '+num(factor,4),gold,40);
  return s+foot('זרם נדרש בטבלה לפני תיקון');
 }
 return s+foot('כופלים את שלושת המקדמים');
}
function sizes(t,id){
 if(['metal','row25','small','row35','sizes','choose'].includes(id)){
  const first=id!=='metal',second=id==='row35'||id==='sizes'||id==='choose',pass=id==='choose';
  let s=head('טבלה 90.6 · אלומיניום · זרם באמפר')+box(18,66,684,76,panel,dim,6);
  for(const [j,col] of ['תלת־מופעי','חד־מופעי','חתך בממ״ר'].entries())s+=text(132+j*228,114,col,j===0?mint:pale,30);
  for(const [i,row] of [[73,86,25],[87,104,35]].entries()){
   const y=152+i*89,show=i?second:first;
   const pending=id===(i?'row35':'row25');
   const c=show?(pending?gold:i?(pass?mint:gold):pink):dim;
   s+=box(18,y,684,79,i&&pass?'#18534e':ink,c,6);
   row.forEach((value,j)=>{s+=text(132+j*228,y+52,show?(pending&&j!==2?'?':String(value)):'—',j===0?c:j===1?dim:pale,34)});
   if(show)s+=trace('M689 '+(y+71)+'H32',c,t,.22*i,1.35,4);
  }
  if(!first)s+=trace('M31 133H234',mint,t);
  return s+foot(pass?'נבחרו 35 ממ״ר לכל מופע':'דרישה בטבלה · '+num(seek)+' אמפר');
 }
 const complete=id==='check';
 let s=head('חוזרים לתנאי ההתקנה')+text(560,94,'63 A',gold,31);
 for(const [i,value] of [73,87].entries()){
  const y=135+i*120,c=i?mint:pink,show=complete||!i;
  s+=text(113,y+14,(i?35:25)+' mm²',pale,32)+text(433,y+14,show?num(value*factor)+' A':'?',c,34)
   +box(56,y+36,600,27,panel);
  if(show)s+=box(56,y+36,600*value*factor/75*lerp(t,.33*i),27,c);
 }
 return s+line(560,106,560,330,gold,4,dash)+foot('משווים את הזרם המתוקן לדירוג המפסק');
}

// A single representative phase and load. The PEN terminal, the separation
// in the pillar and the MET of the dwelling are distinct points. The second
// link appears only in the hypothetical installation proposed in part D.
function bridge(t,id){
 const proposed=['proposed','rule','parallel','hazard'].includes(id);
 const split=id==='parallel'||id==='hazard',fault=id==='faultPath',normal=!fault;
 const [title,caption]={
  pen:['נקודת האיפוס בפילר','מכאן יוצאים אפס והגנה בנפרד'],
  normal:['מסלול זרם העבודה','דוגמה למופע אחד ולצרכן תקין'],
  duty:['בשגרה · חזרת הזרם באפס','לגיד ההגנה תפקיד אחר'],
  faultPath:['תקלה · מופע נוגע בגוף הציוד','דרך גיד ההגנה חזרה למקור'],
  bond:['פסי הפילר מחוברים','מוליך האפס ומוליך ההגנה נפרדים בבית'],
  proposed:['בודקים את הצעת החשמלאי','מה ישתנה אם יתווסף חיבור בבית?'],
  rule:['חיבור נוסף בתוך הבית','תקנה 40(ג) · הגישור הנוסף אסור'],
  parallel:['שני מסלולי חזרה במקביל','חלק מזרם העבודה עלול לזרום בגיד ההגנה'],
  hazard:['הפרש פוטנציאלים אפשרי','הסיכון נובע מזרם עבודה במוליך ההגנה']
 }[id];
 let s=head(title)+box(147,55,151,276,panel,dim)+box(439,55,270,276,panel,dim)
  +text(222,90,'פילר',pale,29)+text(565,90,'בית',pale,29);
 // L, N and PE separated vertically. N does not touch the enclosure at right.
 s+=line(48,115,635,115,gold,5)+line(48,208,635,208,sky,6)+line(223,208,223,281,mint,7)
  +line(223,281,674,281,mint,6)+path('M48 115V208',pale,5)
  +path('M635 115V208',pale,5)+box(616,141,38,42,ink,pale,3)
  +path('M681 137v105h-80v-27M674 242v39',pale,5)
  +path('M48 208V290M556 281V310',dim,4)+ground(48,290,dim)+ground(556,310,dim);
 if(normal){
  s+=flow('M48 115H635V141',t,gold)+flow('M635 183V208H48V181',t,sky)
   +arrow(316,115,397,115,gold,60,0,6)+arrow(397,208,316,208,sky,60,0,6);
 }else{
  s+=flow('M48 115H681V242H674V281H223V208H48V181',t,pink)
   +arrow(316,115,397,115,pink,60,0,6)+arrow(397,281,316,281,pink,60,0,6)
   +cross(681,137);
 }
 s+=ac(48,161)+text(99,196,'PEN',sky,26)+text(360,101,'L',gold,29)+text(360,190,'N',sky,29)
  +text(360,265,'PE',mint,29)+dot(223,208,pale,7)+dot(223,281,pale,7)
  +dot(556,281,mint,6)+text(224,168,'איפוס',mint,27)+trace('M223 212V277',mint,t,.2,1.25,6);
 if(proposed){
  const c=id==='proposed'?gold:pink;
  s+=line(481,208,481,281,c,6)+dot(481,208,c,7)+dot(481,281,c,7)
   +text(523,170,'גישור נוסף',c,27);
  if(split){
   s+=flow('M481 208V281H223V208',t,pink)+arrow(397,281,316,281,pink,60,0,6);
   if(id==='hazard')s+=path('M681 137v105h-80v-27M674 242v39',pink,7)
    +text(634,319,'ΔU ?',pink,28);
  }else if(id==='rule')s+=cross(481,246);
 }
 return s+foot(caption,proposed&&id!=='proposed'?pink:pale);
}

function peTable(t,id){
 const rowOnly=id==='peRow';
 return table(t,'תקנה 25(ד) · חתכים בממ״ר',
  [['הגנה מזערית','חתך המופע'],[rowOnly?'—':'16','25'],['16','35'],['25','50']],2,0,!rowOnly,
  rowOnly?'מתחילים בחתך המופע מימין':'באותו כבל ובאותו חומר · לפחות 16 ממ״ר');
}

// A continuity test relates only to the PE section between the house board
// and charger. The whole loop also contains the supply and the phase path.
function station(t,id){
 const partial=id==='station'||id==='segment',known=id!=='station',loop=id==='loop';
 const caption={
  station:'נבדק גיד ההגנה בין הלוח לעמדה',
  segment:'התנגדות הקטע הנמדד בלבד',
  loop:'הקטע בירוק הוא חלק מהלולאה',
  support:'מהמדידה לבדה אי אפשר לקבוע זמן ניתוק'
 }[id];
 let s=head(partial?'מעגל עמדת הטעינה':'מוליך אחד לעומת לולאה שלמה');
 const x=partial?94:333;
 if(!partial){
  s+=text(73,94,'מקור',pale,28)+path('M181 279V213H73V130',sky,6)
   +text(181,194,'PEN',sky,27)+text(198,321,'איפוס',sky,26)
   +dot(181,279,mint,6);
 }
 s+=box(x-61,91,122,215,panel,dim)+text(x,77,'לוח',pale,29)
  +box(551,91,143,215,panel,dim)+text(623,77,'עמדה',pale,29)
  +line(x,130,623,130,gold,5)+line(x,279,623,279,mint,7)
  +text((x+623)/2,116,'L',gold,28)+text((x+623)/2,260,'PE',mint,30)
  +path('M580 194V279H663V194',mint,5);
 if(partial){
  s+=trace('M'+x+' 279H623',mint,t,0,1.55,9)
   +path('M'+x+' 297v32h529v-32',dim,4)
   +text(358,210,known?num(R)+' Ω':'Rₚₑ ?',mint,39);
 }else{
  s+=line(73,130,333,130,gold,5)+line(181,279,333,279,dim,5)
   +line(623,130,623,279,pink,4,dash)+cross(623,199)
   +text(208,76,'מופע',gold,27)
   +text(463,320,num(R)+' Ω',mint,31);
  if(loop){
   s+=flow('M73 130H623V279',t,gold)+flow('M623 279H333',t,mint)
    +flow('M333 279H181V213H73V130',t,sky)
    +arrow(429,130,505,130,gold,60,0,6)+arrow(506,279,431,279,mint,60,0,6);
  }else s+=trace('M623 279H333',mint,t,0,1.05,8)+text(458,207,'Zₛ ?',gold,34);
  s+=ac(73,169);
 }
 s+=box(x-45,106,90,49,ink,gold,7)+text(x,141,'C25',gold,30)
  +dot(x,279,mint,9)+dot(623,279,mint,9);
 return s+foot(caption);
}

function compareBars(t,title,values,limit,units,caption){
 const scale=600/(1.14*Math.max(...values.map(v=>v[1]),limit)),step=288/values.length;
 let s=head(title);
 values.forEach(([label,value,c,d],i)=>{
  const y=65+step*i+step*.32;
  s+=text(45,y,label,pale,30,'end')+text(660,y,num(value,d)+' '+units,c,34,'end')
   +box(47,y+19,600,27,panel)+box(47,y+19,scale*value*lerp(t,.25*i),27,c);
 });
 const x=47+scale*limit;
 return s+line(x,65+step*.32+16,x,65+step*(values.length-.68)+52,gold,4,dash)+foot(caption);
}

function peCheck(t,id){
 const measured=['המדידה',R,pink,2],max=['גבול בתרגיל',U/amps,mint,2];
 if(id==='compare')return compareBars(t,'התנגדות מוליך ההגנה',[max,measured],U/amps,'Ω','המדידה גבוהה מהגבול המחושב');
 if(id==='volts')return compareBars(t,'מפל מתח בזרם הבדיקה',
  [['גבול להשוואה',U,mint,0],['מפל מחושב',amps*R,pink,0]],U,'V','מפל מחושב בהנחות התרגיל');
 const haveI=['trip','ohm','limit'].includes(id);
 const haveRatio=haveI||id==='mult',haveR=id==='limit';
 const u=id==='assume',title=u?'גבול ההשוואה בתרגיל':'המא״ז של עמדת הטעינה';
 const tail={
  assume:'הנחת חישוב לתרגיל',breaker:'דירוג המא״ז של העמדה',mult:'הנחת בדיקה · הקצה העליון',
  trip:'זרם בדיקה · זרם התקלה בפועל לא ידוע',
  ohm:'מחלקים את המתח בזרם הבדיקה',limit:'גבול מחושב לפי ההנחות'
 };
 let s=head(title);
 if(u){
  s+=box(33,124,654,104,panel,dim)+line(74,176,646,176,mint,8)
   +dot(74,176,pale,9)+dot(646,176,pale,9)+text(360,109,'מוליך ההגנה',mint,33)
   +path('M74 199V296H646V199',dim,4)+trace('M74 296H646',gold,t,0,1.42)
   +box(260,257,200,78,ink,gold)+text(360,309,U+' V',gold,39);
 }else{
  s+=box(37,77,175,230,panel,gold)+text(125,129,'C25',gold,41)
   +box(77,158,94,54,ink,pale)+box(83,164,82,29,gold)
   +text(125,275,chargerA+' A',pale,33);
  s+=arrow(217,130,314,130,sky,t,.05,6)+box(322,72,362,113,panel,dim)
   +text(503,114,haveRatio?'10 × '+chargerA+' A':'זרם נקוב',pale,32)
   +text(503,160,haveI?amps+' A':haveRatio?'?':chargerA+' A',sky,36);
  if(id==='ohm'||haveR){
   s+=arrow(504,188,504,221,gold,t,.45,6)+box(322,225,362,122,panel,dim)
    +text(503,271,U+' V ÷ '+amps+' A',pale,32)
    +text(503,320,haveR?num(U/amps)+' Ω':'?',mint,38);
  }else s+=text(504,265,haveRatio?'זרם בדיקה':'מעגל הטעינה',sky,32);
 }
 return s+foot(tail[id]);
}

// Dashed path through the soil illustrates a possible return after a PEN
// break. The house electrode remains connected. No value is assigned to
// either the ground at the pillar or the potential of its metal enclosure.
function outdoor(t,id){
 const open=id==='fault'||id==='potential'||id==='insulated'||id==='reason';
 const insulated=id==='insulated'||id==='reason',local=id==='potential'||id==='reason';
 const col=insulated?mint:open?pink:sky;
 const [title,bottom]={
  location:['הפילר מחוץ לתחום ההשפעה','הארקת היסוד נמצאת בבית'],
  pillar:['דוגמה למעטפת מתכתית מחוברת','הקרקע ליד הפילר רחוקה מהארקת הבית'],
  fault:['תרחיש אפשרי · נתק במעלה ההזנה','עדיין ייתכן נתיב חזרה דרך האדמה'],
  potential:['בין המעטפת לקרקע המקומית','מתח המגע תלוי במתקן ובתקלה'],
  insulated:['בחירה במעטפת מבודדת','הבידוד מפריד בין הפס למשטח החיצוני'],
  reason:['ההפרדה נשמרת גם בתרחיש הנתק','הבחירה מתייחסת לתנאי השאלה']
 }[id];
 let s=head(title)+box(8,299,704,60,earth,'none',3)+line(10,299,710,299,sand,5);
 // The single wire highlighted in gold is a phase conductor, not PE.
 s+=box(203,57,147,208,panel,id==='location'?dim:col,5)
  +box(492,57,207,208,panel,dim,5)+text(277,93,'פילר',pale,28)+text(598,93,'בית',pale,28)
  +path('M46 178V117H647V178H277V237H571V298',dim,5)
  +text(405,101,'L',gold,28)+text(405,164,'N',sky,28)+text(405,224,'PE',mint,28);
 s+=line(46,178,46,299,dim,5)+ground(46,299,pale)+ground(571,299,mint);
 if(open){
  s+=flow('M46 117H647V178',t,gold)+flow('M647 178H277',t,sky)
   +flow('M277 178V237H571V299',t,mint)
   +arrow(365,117,447,117,gold,60,0,5)+arrow(447,178,365,178,sky,60,0,5)
   +arrow(365,237,447,237,mint,60,0,5)
   +path('M277 178H173M116 178H46',sky,5)+cross(145,178)
   +path('M571 324V342H46V324',sand,5,dash+' stroke-dashoffset="'+(-t*44%18)+'"')+arrow(216,342,130,342,sand,60,0,5)
   +flow('M46 299V178',t,sand);
 }else{
  s+=flow('M46 117H647V178',t,gold)+flow('M647 178H46',t,sky)
   +path('M277 178V237H571V299',mint,6);
  if(id==='location')for(const r of [46,88,128]){
   const radius=r*lerp(t,0,1.6);
   s+=path('M'+(571-radius)+' 304q'+radius+' '+radius*.67+' '+radius*2+' 0',gold,4);
  }
 }
 s+=ac(46,148)+text(140,159,'PEN',sky,27)
  +box(624,126,46,40,ink,pale,3)+text(560,149,'עומס',pale,26)
  +dot(277,178,pale,7)+dot(277,237,pale,7)
  +text(485,289,'הארקת יסוד',mint,24);
 if(id!=='location'){
  if(insulated){
   s+=box(214,194,44,61,ink,mint,3);
   for(let j=0;j<3;j++)s+=line(220,216+16*j,250,198+16*j,mint,4);
  }else s+=line(277,237,203,237,col,7)+dot(203,237,col,8);
  s+=trace('M203 59V265H350V59',col,t,.1,1.65,5);
  if(local){
   s+=path('M203 237h-32v62h32',col,4,dash)
    +text(118,276,insulated?'בידוד':'ΔU ?',col,28);
  }
 }else{
  s+=text(269,289,'קרקע מקומית',sand,24);
 }
 return s+foot(bottom,insulated?mint:open?pink:pale);
}

function recap(t){
 let s=head('אותו כבל · שני תפקידים');
 for(const [i,v] of [35,16].entries()){
  const x=185+350*i,c=i?mint:gold,r=71*Math.sqrt(v/35);
  s+=text(x,90,i?'מינימום להגנה':'מופע שנבחר',c,30)
   +dot(x,198,c,r+8)+dot(x,198,ink,r)
   +dot(x,198,pale,(r-6)*lerp(t,.32*i))
   +text(x,334,v+' mm²',c,36);
 }
 return s+foot('העמסה למופע · תקנה 25(ד) להגנה');
}

const views=(draw,names)=>Object.fromEntries(names.split(' ').map(key=>[key,t=>draw(t,key)]));
export const art={
 ...views(feeders,'site feed main ev rating'),poles,
 ...views(cable,'cores material peCore commercial pipes warm energy hot thermal method'),
 ...views(coeff,'tempRow temp soilRow soil groupRow group'),
 ...views(factors,'factors product target lookup'),
 ...views(sizes,'metal row25 small row35 sizes choose inverse check'),
 ...views(bridge,'pen normal duty faultPath bond proposed rule parallel hazard'),
 ...views(peTable,'peRow pe'),
 ...views(station,'station segment loop support'),
 ...views(peCheck,'assume breaker mult trip ohm limit compare volts'),
 ...views(outdoor,'location pillar fault potential insulated reason'),
 summary:recap
};
