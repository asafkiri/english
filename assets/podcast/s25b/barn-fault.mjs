// Summer B, Q1. Keep the one-way length of the balanced feeder distinct
// from the pair of conductors included in the added fault loop.
import {text,box,dot,line,path,flow,arrow,lerp,polar,sky,mint,gold,pale,pink,dim} from '../s26/board.mjs';

const paper='#0a1c2b',tile='#15354b',quiet='#adc7da',copper='#f6a874';
const ring=(x,y,r,c,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const fill=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
const label=(s,c=pale,y=372)=>box(10,y,700,52,tile)+text(360,y+36,s,c,30);
const trace=(d,c,t,w=5)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,0,.9))+'"');
const marker=(x,y,angle,c)=>'<path d="M0 0L-22 -12V12Z" transform="translate('+x+' '+y+') rotate('+angle+')" fill="'+c+'"/>';
const pulse=(x,y,c,t)=>ring(x,y,13+3*Math.sin(4*t),c,3)+dot(x,y,c,6);
const measure=(x,y,u,t,c=gold)=>line(x,y,u,y,dim,2)+trace('M'+x+' '+y+'H'+u,c,t,3)+marker(x,y,180,c)+marker(u,y,0,c);
const dashed='stroke-dasharray="8 10"';
const sine=(x,y,c)=>dot(x,y,paper,27)+ring(x,y,27,c,4)+path('M'+(x-18)+' '+y+'q9-20 18 0t18 0',c,4);

function boards(t,stage){
 const isDrop=stage==='volts'||stage==='percent'||stage==='limit';
 const limit=stage==='limit',question=stage==='unknown';
 let s=text(121,44,'לוח החווה',pale,31)+text(604,44,'לוח הרפת',pale,31);
 s+=box(49,80,144,185,tile,dim)+box(70,98,102,47,paper)+text(121,133,'3~',sky,33);
 for(let i=0;i<3;i++){
  const x=74+i*34;
  s+=box(x,165,26,61,paper,sky,4)+box(x+3,174,20,23,sky,'none',2);
 }
 s+=box(531,139,145,126,tile,dim,4)+path('M515 148L603 76L691 148',gold,8)
    +box(556,165,95,100,paper,dim,2)+path('M556 165L651 265M556 265L651 165',dim,4);
 s+=line(121,265,121,302,sky,7)+line(603,265,603,302,sky,7)
    +line(121,302,603,302,dim,14)+trace('M121 302H603',sky,t,8)+marker(366,302,0,sky)
    +pulse(121,302,sky,t)+pulse(603,302,sky,t);
 if(limit){
  s+=line(8,302,103,302,quiet,4,dashed)+line(621,302,712,302,quiet,4,dashed)
    +text(47,350,'?',gold,37)+text(673,350,'?',gold,37)
    +text(362,96,'הקטעים הנוספים',gold,30)+text(362,145,'אינם ידועים',gold,30)
    +text(362,222,'2.85%',mint,41)+text(362,266,'בקטע הזה בלבד',mint,29);
  return s+label('גבול 3% חל עד נקודת הצריכה',gold);
 }
 s+=measure(213,101,510,t)+text(362,146,'150 m',gold,31);
 const value=question?'?':stage==='volts'?'11.40 V':stage==='percent'?'2.85%':'N2XY';
 s+=text(362,211,value,isDrop?mint:question?pink:sky,40)
   +text(362,255,isDrop?'מפל בקו':question?'סוג הקצר':'כבל נחושת',pale,29);
 if(question)s+=pulse(603,212,pink,t);
 return s+label(isDrop?'מפל המתח בין שני הלוחות':question?'אילו מוליכים מחוברים בתקלה?':'קו ההזנה הנפרד של הרפת');
}

function cable(t,stage){
 const section=stage==='cores',rho=stage==='copper',result=stage==='resistance';
 let s=text(360,47,section?'חתך הכבל לרפת':'גיד מופע אחד מנחושת',pale,32);
 if(section){
  s+=dot(188,214,tile,142)+ring(188,214,142,dim,6);
  ['L1','L2','L3','PE','N'].forEach((id,i)=>{
   const [x,y]=polar(188,214,83,i*72),c=[gold,sky,pink,mint,quiet][i];
   s+=dot(x,y,paper,42)+ring(x,y,42,c,5)+text(x,y+10,id,c,29);
  });
  s+=trace('M315 214H395V164H435',gold,t,4)+dot(315,214,gold,6)
    +text(549,117,'שטח לגיד',quiet,29)+text(549,179,'6 mm²',gold,40)
    +text(549,259,'חמישה גידים',quiet,29)+text(549,312,'5 × 6 mm²',mint,35);
  return s+label('שלושה מופעים, אפס ומוליך הגנה');
 }
 s+=measure(94,110,625,t)+box(293,80,134,55,paper)+text(360,121,'150 m',gold,32);
 s+=fill('M100 163H621a40 40 0 1 1 0 80H100Z','#a35634')
   +line(100,185,630,185,copper,29)+line(102,180,627,180,'#ffd3a4',5)
   +dot(100,203,copper,40)+ring(100,203,40,'#ffe4b9',4);
 for(let i=0;i<6;i++){
  const [x,y]=polar(100,203,22,i*60);
  s+=dot(x,y,'#b9683d',9);
 }
 s+=dot(100,203,'#b9683d',9)+trace('M100 242V287H148',gold,t,4)
   +text(235,298,'6 mm²',gold,32);
 if(rho)return s+text(507,298,'ρ = 57⁻¹ Ω·mm²/m',copper,31)+label('התנגדות סגולית של נחושת');
 if(result)return s+text(504,298,'0.43860 Ω',mint,34)+label('שומרים את התוצאה לפני עיגול');
 return s+text(504,298,'R = ?',mint,34)+label('במפל תלת־מופעי סופרים אורך אחד');
}

function poles(t,stage){
 const isTrip=stage==='trip';
 let s=text(360,45,isTrip?'האם הניתוק מיידי?':'שלושה קטבים מקושרים',pale,33);
 const positions=[121,360,599];
 positions.forEach((x,i)=>{
  const c=isTrip&&i?dim:[sky,gold,mint][i];
  s+=box(x-95,116,190,171,tile,c)
    +text(x,92,'L'+(i+1),c,29)+line(x,102,x,138,c,5)+line(x,217,x,299,c,5)
    +line(x,138,x,217,c,7)+dot(x,138,c,9)+dot(x,217,c,9);
 });
 // Mechanical coupling is dashed with gaps at the pole contacts.
 for(const x of [121,360]){
  s+=path('M'+(x+16)+' 177h208',isTrip?quiet:gold,4,
    'stroke-dasharray="10 12" stroke-dashoffset="'+(-20*lerp(t))+'"');
 }
 positions.forEach((x,i)=>{
  const c=isTrip&&i?quiet:pale;
  s+=box(x-62,228,124,50,paper)+text(x,264,'25 A',c,31);
 });
 if(isTrip){
  s+=flow('M121 101V215',t,pink)+marker(121,210,90,pink)
    +text(360,344,'90.50 A',pink,36);
  return s+label('דרושים אופיין וזרם תקלה מזערי',gold);
 }
 s+=text(360,345,'3 × 25 A',gold,37);
 return s+label('לכל קוטב אותו זרם נקוב');
}

function power(t,stage){
 const current=stage==='current'||stage==='amps';
 const [x,y]=[83,299],[u,v]=polar(x,y,356,30);
 let s=text(360,43,current?'זרם קו בעומס הרפת':'משולש ההספקים של הרפת',pale,32)
   +arrow(x,y,437,y,dim,60,0,4)+arrow(x,y,x,65,dim,60,0,4)
   +text(44,103,'Q',quiet,30)+text(424,339,'P',quiet,30)
   +line(u,v,u,y,dim,3,dashed)+arrow(x,y,u,v,sky,t)
   +trace('M165 299A82 82 0 0 0 154 258',gold,t,4)+text(213,282,'30°',gold,29)
   +text(206,143,'|S|',sky,33)+dot(x,y,pale,6);
 s+=box(453,85,253,238,tile)+text(580,134,'12 kVA',sky,34);
 if(stage==='load')s+=text(580,193,'הספק מדומה',pale,28)+text(580,265,'φ = 30°',gold,33);
 else if(stage==='va')s+=text(580,202,'× 1,000',gold,31)+text(580,271,'12,000 VA',mint,33);
 else s+=text(580,195,'400 V',pale,33)+text(580,267,stage==='amps'?'17.32 A':'I = ?',mint,36);
 return s+label(current?'מציבים את גודל ההספק המדומה':'אורך החץ מציין את גודל ההספק');
}

function voltage(t,stage){
 if(stage==='cosine'){
  const x=76,y=117,[u,v]=polar(x,y,496,-30);
  return text(360,46,'היטל הזרם בכיוון מתח המופע',pale,31)
    +arrow(x,y,660,y,sky,60,0,4)+text(651,93,'U',sky,30)
    +line(u,y,u,v,dim,4,dashed)+arrow(x,y,u,v,gold,60)
    +trace('M175 117A99 99 0 0 1 161.74 166.5',gold,t,4)+text(215,159,'30°',gold,29)
    +arrow(x,y,u,y,mint,t)+dot(x,y,pale,6)
    +text(319,97,'I · cos 30°',mint,32)+text(360,323,'I',gold,35)
    +text(595,258,'I · sin 30°',quiet,28);
 }
 const zero=stage==='noX';
 let s=text(360,45,'שלושה מופעים מאוזנים',pale,31);
 for(let i=0;i<3;i++){
  const y=134+84*i,c=i?dim:sky;
  s+=text(62,y+10,'L'+(i+1),c,29)+line(109,y,638,y,c,4)+dot(109,y,c)+dot(638,y,c)
    +box(180,y-18,126,36,paper,c,0)+trace('M180 '+(y-18)+'h126v36H180Z',c,t,4)
    +box(408,y-27,155,54,paper,'none',0)+path('M406 '+y+'h7'+('a18 19 0 0 1 36 0').repeat(4)+'h8',zero?dim:c,5);
  if(zero)s+=trace('M406 '+y+'h158',mint,t,6);
 }
 return s+text(243,96,'R',sky,29)+text(483,96,zero?'X = 0':'X',zero?mint:sky,29)
   +label(zero?'מזניחים רק את היגב הכבל':'מציבים את נתוני הגיד המודגש');
}

// The measured impedance already includes both paths upstream of the
// main board. Only the blue and green spans are added to that measurement.
function loop(t,stage){
 const pair=stage==='pair',z=stage==='measured'||pair;
 const outgoing=stage==='outward',back=stage==='return';
 const top=back?dim:sky,bottom=outgoing?dim:mint;
 const src=z?gold:quiet;
 let s=box(9,12,204,348,tile,dim)+box(546,12,165,348,tile,dim)
   +text(111,56,'לוח החווה',pale,29)+text(628,56,'לוח הרפת',pale,29)
   +text(377,54,'אל הרפת',sky,28)
   +text(377,344,'חזרה לחווה',mint,28);
 const source='M213 281H65V100H213';
 s+=path(source,src,5)+sine(65,190,src)
   +box(114,76,75,48,paper,src,3)+text(152,111,'Z₀',src,30)
   +text(151,201,'מקור',src,27);
 s+=text(378,153,pair?'L · 0.43860 Ω':'L · 150 m',sky,30)
   +text(378,254,pair?'PE · 0.43860 Ω':'PE · 150 m',mint,30);
 const d1='M213 100H627V141',d2='M627 235V281H213';
 s+=path(d1,top,6)+path(d2,bottom,6);
 if(!back)s+=flow(d1,t,top)+marker(404,100,0,sky);
 if(!outgoing)s+=flow(d2,t,bottom)+marker(350,281,180,mint);
 s+=dot(213,100,top,9)+dot(213,281,bottom,9)
   +fill('M618 139H648L631 178H657L608 231L622 192H601Z',gold)
   +box(571,222,113,17,quiet,pale,2)+text(627,336,'גוף מתכתי',pale,26)
   +pulse(627,138,pink,t);
 if(z)s+=line(163,281,119,281,gold,5)+marker(116,281,180,gold)+marker(65,143,-90,gold);
 if(stage==='measured')return s+label('Z₀ = 1.7∠17° Ω',gold);
 return s+label(pair?'מוסיפים את שני הגידים בטור':outgoing?'המופע מגיע אל נקודת התקלה':back?'מוליך ההגנה סוגר את המסלול':'הנחה של תקלה ישירה ממופע לגוף');
}

function phaseVoltage(t,stage){
 const x=297,y=224,r=146;
 const [a,b]=polar(x,y,r,90),[c,d]=polar(x,y,r,-30),[e,f]=polar(x,y,r,-150);
 const answer=stage==='phaseV';
 let s=text(360,36,'מתח קווי ומתח מופעי',pale,31);
 s+=path('M'+a+' '+b+'L'+x+' '+y+'L'+c+' '+d+'M'+x+' '+y+'L'+e+' '+f,dim,5);
 s+=dot(x,y,pale,9)+text(x-31,y-5,'N',pale,28);
 for(const [i,[u,v]] of [[a,b],[c,d],[e,f]].entries())s+=dot(u,v,sky,9)+text(u-41,v+11,'L'+(i+1),sky,29);
 s+=line(a+17,b,c+17,d,sky,4,dashed)+text(532,156,'400 V',sky,35)
   +text(532,202,'בין מופעים',sky,27)+trace('M'+a+' '+b+'V'+y,gold,t,7)
   +text(142,141,answer?'230.94 V':'Uph = ?',gold,33)+text(142,185,'מופע לאפס',gold,27);
 return s+label('מחלקים את המתח הקווי בשורש שלוש');
}

// The source impedance is drawn at the measured angle. Each added segment
// represents exactly one copper core. The axes have the same scale.
function complex(t,stage){
 const three=stage==='single'||stage==='z3',initial=stage==='vector';
 const count=initial?0:stage==='addL'||three?1:2;
 const x=70,y=292,scale=229,[u,v]=polar(x,y,1.7*scale,17);
 const d=150/(57*6)*scale,end=u+count*d;
 let s=text(360,39,three?'הנחה נוספת לגבי המקור למופע':'חיבור עכבות במישור המרוכב',pale,30)
   +arrow(x,y,695,y,dim,60,0,4)+arrow(x,y,x,65,dim,60,0,4)
   +text(35,98,'jX',quiet,28)+text(671,334,'R',quiet,28)
   +line(x,v,u,v,dim,2,dashed)+line(end,v,end,y,dim,2,dashed)
   +arrow(x,y,u,v,sky,initial?t:60,0,6)
   +text(248,143,three?'1.7∠17° Ω':'Z₀ = 1.7∠17° Ω',sky,29);
 if(count){
  s+=arrow(u,v,u+d,v,gold,count===1?t:60,0,7)+text(u+d/2,143,'R (L)',gold,27);
  if(count===2)s+=arrow(u+d,v,end,v,mint,t,0,7)+text(u+1.5*d,143,'R (PE)',mint,27);
  s+=arrow(x,y,end,v,pale,t,.45,4);
 }
 s+=dot(x,y,pale,6);
 if(stage==='rectangular')s+=text(332,333,'R = 2.50291 Ω',mint,29)+text(312,90,'X = 0.49703 Ω',gold,29);
 else if(!three)s+=text(347,340,initial?'עכבת הלולאה בלוח החווה':count===1?'מוסיפים את התנגדות המופע':'מוסיפים גם את התנגדות ההגנה',quiet,28);
 else s+=text(352,340,'מוסיפים גיד מופע אחד בלבד',quiet,28);
 const bottom={
  vector:'הזווית במדידה נשארת בחישוב',addL:'ההיגב של גיד המופע זניח',
  addPE:'החלק הממשי גדל והזווית קטנה',single:'עכבת המקור למופע נדרשת בנפרד',
  rectangular:'(2.50291 + j0.49703) Ω',polar:'2.55178∠11.23° Ω',z3:'2.12331∠13.54° Ω'
 };
 return s+label(bottom[stage],stage==='rectangular'||stage==='polar'||stage==='z3'?mint:pale);
}

function current(t,stage){
 if(stage==='lag'){
  const x=63,y=138,[u,v]=polar(x,y,532,-11.23);
  return text(360,43,'מתח המופע הוא הייחוס',pale,31)
   +arrow(x,y,652,y,sky,60)+text(526,110,'Uph ∠0°',sky,31)
   +arrow(x,y,u,v,mint,t)
   +trace('M267 138A204 204 0 0 1 263.09 177.73',gold,t,4)
   +text(386,179,'−11.23°',gold,28)+text(519,291,'I = 90.50 A',mint,32)
   +dot(x,y,pale,7)+text(360,346,'כיוונים בלבד',quiet,26)
   +label('הזרם מפגר אחרי המתח');
 }
 const answer=stage==='answer';
 return text(360,49,'זרם התקלה בלוח הרפת',pale,32)
  +box(20,78,307,126,tile,sky)+text(174,123,'מתח מופעי',pale,28)+text(174,175,'(400 ÷ √3) V',sky,34)
  +box(393,78,307,126,tile,gold)+text(547,123,'גודל עכבת הלולאה',pale,28)+text(547,175,'2.55178 Ω',gold,34)
  +text(360,157,'÷',pale,45)
  +trace('M174 204V248H360M547 204V248H360',quiet,t,4)+arrow(360,248,360,284,mint,t,.35,5)
  +box(188,288,344,64,tile,mint)+text(360,333,answer?'90.50 A':'I = ?',mint,37)
  +label('מחשבים בערכים לפני עיגול');
}

function threePhase(t,stage){
 const assume=stage!=='triple',max=stage==='max'||stage==='answer3';
 let s=text(360,37,assume?'דוגמה מותנית לקצר תלת־מופעי':'קצר סימטרי בין שלושה מופעים',pale,31)
  +line(49,109,49,279,quiet,5)+dot(49,194,pale)+text(23,205,'N',quiet,28)
  +line(650,109,650,279,pink,9);
 [109,194,279].forEach((y,i)=>{
   const c=i?dim:sky;
   s+=line(49,y,650,y,c,4)+sine(110,y,c)
    +box(174,y-25,103,50,paper,c,3)+text(225,y+10,assume?'Zs':'Zs ?',i?quiet:sky,28)
    +text(343,y-12,'L'+(i+1),i?quiet:sky,27)
    +box(407,y-25,118,50,paper,c,3)+text(466,y+10,'Z',i?quiet:gold,28)
    +dot(650,y,pink,9);
 });
 s+=trace('M279 109H406M527 109H650',gold,t,6)
   +text(227,349,'מקור למופע',sky,27)+text(466,349,'גיד אחד',gold,27)
   +pulse(650,194,pink,t);
 const result=stage==='answer3'?'119.64∠−13.54° A':max?'1.1 × 400 V':assume?'Zs = 1.7∠17° Ω':'עכבת המקור למופע אינה נתונה';
 return s+label(result,stage==='answer3'?mint:gold);
}

function compare(t){
 return text(360,43,'שני תרחישים, שתי הנחות',pale,31)
   +box(9,68,341,343,tile,sky)+box(370,68,341,343,tile,gold)
   +text(180,112,'מופע לגוף',sky,30)+text(540,112,'תלת־מופעי מרבי',gold,30)
   +flow('M83 165H276V235H83V165',t,sky)+marker(204,165,0,sky)+marker(159,235,180,sky)
   +sine(83,200,sky)+box(257,191,38,18,quiet)+text(180,210,'L + PE',pale,28)
   +line(645,150,645,246,pink,7)+[150,198,246].map((y,i)=>text(436,y+10,'L'+(i+1),pale,26)
      +line(464,y,645,y,i?quiet:gold,5)+dot(645,y,pink,8)).join('')
   +trace('M464 150H645',pale,t,3)
   +text(180,301,'לולאה שנמדדה',pale,28)+text(540,301,'הנחת מקור נוספת',pale,28)
   +text(180,372,'90.50 A',sky,37)+text(540,372,'119.64 A',gold,37);
}

export function fault(t,stage){
 switch(stage){
  case 'feeder':case 'volts':case 'percent':case 'limit':case 'unknown':return boards(t,stage);
  case 'cores':case 'copper':case 'length':case 'resistance':return cable(t,stage);
  case 'breaker':case 'trip':return poles(t,stage);
  case 'load':case 'va':case 'current':case 'amps':return power(t,stage);
  case 'drop':case 'noX':case 'cosine':return voltage(t,stage);
  case 'loop':case 'outward':case 'return':case 'measured':case 'pair':return loop(t,stage);
  case 'phase':case 'phaseV':return phaseVoltage(t,stage);
  case 'vector':case 'addL':case 'addPE':case 'rectangular':case 'polar':case 'single':case 'z3':return complex(t,stage);
  case 'divide':case 'answer':case 'lag':return current(t,stage);
  case 'triple':case 'assume':case 'max':case 'answer3':return threePhase(t,stage);
  case 'compare':return compare(t);
  default:throw Error('Unknown barn feeder stage '+stage);
 }
}
