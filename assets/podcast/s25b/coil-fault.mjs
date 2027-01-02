// Summer B 2025, Q7(c–d). A near and a remote fault in the same ideal
// network. Currents shown at the summation CT are referred to its primary.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow,ground} from '../s26/board.mjs';
import {keys} from './tap-loads.mjs';

const ink='#081d30',tile='#14334c',grey='#bfd2e4',purple='#d2afff';
const title=(s,n=31)=>text(360,39,s,pale,n);
const note=(s,c=mint,n=29)=>box(10,356,700,66,tile)+text(360,399,s,c,n);
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="71%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const frac=(x,y,w,a,b,c,n=34)=>text(x,y-15,a,c,n)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+42,b,c,n);
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="5"/>';
const pulse=(x,y,t,c=pink)=>circle(x,y,19+3*Math.sin(t*4),c);
const dash='stroke-dasharray="6 7"';
const u=sub('U','ph'),ic=sub('I','C'),ik=sub('I','CK'),il=sub('I','L'),lp=sub('L','P');
const ct='CT2Σ';
const f=50,U=22000/Math.sqrt(3),w=2*Math.PI*f,C2=14*.18,C=(12+14+4)*.18+(3+12)*.01;
const I=U*w*C*1e-6,CK=3*I,delta=5,plus=CK+delta,minus=CK-delta;
const Lp=U/(w*plus),Lm=U/(w*minus),I2=U*w*C2*1e-6,own=3*I2,other=CK-own;
const over=plus-other,under=minus-other;
const amp=(n,p=4)=>n.toFixed(p)+' A';

const origin=['fault','book','short2','ct','question','primary','answer','local','summaryCT'];
const charging=['charge','chargeKeys','chargeValue','phase','earth','triple','tripleKeys','faultCharge'];
const compensation=['residual','ask','wrong','reject','left','opposed','absolute','branches','over','plus','under','minus'];
const inductance=['inductance','lp','overKeys','plusL','underKeys','minusL','compare','inverse','values'];
const through=['ring','balanced','ownAsk','leave','cross','cable','ground','back','cancel','ownZero'];
const cables=['own','ownKeys','ownTriple','ownValue'];
const rest=['subtract','healthy','neighbors','healthyValue'];
const meter=['difference','overCT','ctPlus','underCT','ctMinus','meter','gap','twice'];
export const faultStages=[...origin,...charging,...compensation,...inductance,...through,...cables,...rest,...meter];

function winding(x,y,c){
 let d='M'+x+' '+y;
 for(let i=0;i<4;i++)d+='a10 10 0 0 1 0 20';
 return path(d,c,5);
}

// The drawing changes the fault position between (c) and (d). The point
// labelled A is on the source side of the bus, before all three feeders.
function feeder(t,id){
 const k=origin.indexOf(id),near=k<2,show=k>=5;
 const mark=near?215:623;
 const label=['תקלה לאדמה בנקודה המסומנת','סליל כיבוי בין האפס לאדמה','קצר ממופע שלישי לאדמה במעגל 2',
  'השנאי המסכם נמצא בראש מעגל 2','מה תראה טבעת המדידה?','הזרמים בצד הראשוני של השנאי המסכם',
  'שתי נקודות שונות','הטבעת מודדת את סכום זרמי המופעים','נקודת מדידה מול נקודת תקלה'][k];
 let s=title(label,30)+line(20,192,49,192,grey,5)+circle(85,192,36,sky)+circle(127,192,36,sky)
  +text(105,128,'22 kV',sky,28)+path('M127 223V236',gold,5)+winding(127,236,gold)
  +ground(127,316).replaceAll(sky,gold)+text(60,284,lp,gold,32)
  +line(163,192,281,192,pale,6)+line(281,84,281,300,pale,7)
  +dot(215,192,near?pink:pale,7)+text(215,157,'A',near?pink:pale,30);
 if(id==='book')s+=arrow(43,242,106,257,gold,t,0,5);
 for(let j=1;j<=3;j++){
  const y=84+(j-1)*108,active=j===2&&!near,c=active?mint:dim,tip=j===3?558:680;
  s+=line(281,y,tip-22,y,c,6)+arrow(tip-76,y,tip,y,c,60,0,5)
   +dot(375,y,c,24)+dot(375,y,ink,18)+line(357,y,393,y,c,5)
   +text(482,y-14,'מעגל '+j,c,25);
 }
 s+=path('M'+mark+' 192v23l-13 19h25l-12 21v19',pink,5)
  +ground(mark,274).replaceAll(sky,pink)+pulse(mark,192,t)
  +text(near?215:620,near?335:143,near?'5 A':'L3',pink,29);
 if(!near){
  s+=text(375,151,ct,mint,28);
  if(k===3||k===4||k===5||k===7)s+=circle(375,192,29+2*Math.sin(t*4),mint);
  if(k>2)s+=text(470,247,show?over.toFixed(2)+' / '+amp(under,2):'?',mint,show?26:38);
  if(k>3)s+=text(624,328,'5 A',pink,30);
 }
 return s+note(['זרם התקלה השיורי הנתון הוא כחמישה אמפר','נוסחאון מה״ט · פברואר 2026 · עמ׳ 22',
   'התקלה בסעיף ד׳ נמצאת בקצה הכבל','שלושת המופעים עוברים דרך הטבעת',
   'האם הטבעת תראה חמישה אמפר?','יחס ההשנאה של שנאי הזרם אינו נתון',
   'ההפרש בטבעת תלוי בכיוון הפיצוי','רכיב הקיבול העצמי מתקזז בטבעת',
   'חמישה אמפר בנקודת התקלה בלבד'][k],near?gold:mint,27);
}

// Three equal charging-current phasors at 120 degrees. For a solid L3 fault
// subtract the L3 phasor from each one. In this rotated basis their sum is
// horizontal. The two remaining vectors have length √3 Ic, their sum 3 Ic.
function phasors(t,id){
 const earth=id==='earth',normal=id==='charge';
 const a=normal?0:earth?lerp(t,.1,1.65):1;
 const x=148,y=205,r=97,p=x+r*(.5+a),q=r*Math.sqrt(3)/2;
 const c=(i)=>[sky,gold,pink][i-1];
 let s=title(normal?'זרמי טעינה במצב תקין':earth?'אחד המופעים מחובר לאדמה':'מחברים את שני הזרמים כווקטורים',30)
  +line(23,y,479,y,dim,2,dash)+line(x,79,x,334,dim,2,dash);
 if(!normal)s+=path('M'+(x-r)+' '+y+'H'+x+'L'+(x+.5*r)+' '+(y-q)+'M'+x+' '+y+'L'+(x+.5*r)+' '+(y+q),dim,3,dash);
 for(const j of [1,2]){
  const Y=j===1?y-q:y+q;
  s+=arrow(x,y,p,Y,c(j),normal?t:60,.23*(j-1),6)
   +text(p+22,Y+(j===1?-13:29),sub('I','C'+j),c(j),28);
 }
 if(a<.91)s+=arrow(x,y,x-r*(1-a),y,pink,normal?t:60,.47,6);
 s+=text(73,244,sub('I','C3',a>=.91?' = 0':''),pink,24)+dot(x,y,pale,5);
 if(!normal&&!earth){
  const end=x+3*r;
  s+=path('M'+p+' '+(y-q)+'L'+end+' '+y+'L'+p+' '+(y+q),grey,3,dash)
   +arrow(x,y,end,y,mint,t,.1,8)+text(397,147,ik,mint,28);
 }
 const A=normal?'הפרש זוויות':earth?'כל מופע בריא':'סכום וקטורי';
 s+=text(576,148,A,pale,29)+text(576,219,normal?'120°':earth?'√3 × '+ic:'3 × '+ic,normal?gold:mint,40)
  +text(576,292,normal?'ΣI = 0':earth?'L3 → 0 V':'2 × √3 × cos 30°',grey,26);
 return s+note(normal?'בכל מופע זורם זרם טעינה באותו גודל':earth?'מתח המופע התקול כלפי האדמה מתאפס':'הרכיבים הניצבים לכיוון הסכום מתקזזים',mint,27);
}

function chargingCalc(t,id){
 if(['charge','earth','triple'].includes(id))return phasors(t,id);
 if(id==='phase')return title('המתח המופעי במצב תקין')
  +text(162,158,sub('U','ph',' ='),sky,39)+frac(416,144,271,'22,000','√3',sky,38)
  +keys(t,['22000','÷','√','3','='],234,.44)+note(U.toFixed(2)+' V  ≈  12.7 kV',mint,35);
 const triple=id==='tripleKeys'||id==='faultCharge',answer=['chargeValue','faultCharge'].includes(id);
 if(triple)return title('הרכיב הקיבולי בנקודת התקלה')
  +text(360,117,sub('I','CK',' = 3 × ')+ic,mint,38)
  +text(360,191,'3 × '+I.toFixed(5)+'…',sky,37)
  +keys(answer?t+1.06:t,['3','×','Ans','='],232,.39)
  +note(answer?amp(CK):'כופלים בשלוש את זרם הטעינה למופע',answer?mint:gold,answer?36:28);
 return title('טעינה של מופע אחד במצב תקין')
  +text(360,116,sub('I','C',' = ')+sub('U','ph',' × 2π × f × C'),sky,36)
  +text(360,188,'(22,000 / √3) × 2π × 50 × 5.55 × 10⁻⁶',pale,30)
  +keys(answer?t+1.91:t,['Uₚₕ','×','2π','×','50','×','5.55','×10ˣ','−6','='],232,.23)
  +note(answer?amp(I):'קיבול הרשת כולה למופע אחד',answer?mint:gold,answer?36:29);
}

// The currents are opposed. For a fixed capacitive current, vary only
// the length of the coil-current arrow. The gap has no prescribed sign.
function opposed(t,id){
 const i=compensation.indexOf(id),high=i===8||i===9,low=i===10||i===11;
 const show=id==='plus'||id==='minus',choice=high||low;
 if(id==='branches'){
  let s=title('שתי אפשרויות לאותו גודל שיורי')
   +text(360,110,amp(CK),sky,37)
   +arrow(344,133,185,194,gold,t,0,6)+arrow(376,133,535,194,purple,t,.25,6)
   +text(170,243,'+ 5 A',gold,36)+text(550,243,'− 5 A',purple,36)
   +text(170,314,'פיצוי יתר',gold,31)+text(550,314,'פיצוי חסר',purple,31);
  return s+note('הנתון קובע את גודל ההפרש בלבד');
 }
 const q=id==='wrong'||id==='reject';
 const label=['זרם הסליל מול הרכיב הקיבולי','איזה זרם מציבים בחישוב ההשראות?',
  'האם חמישה אמפר הם זרם הסליל?','מדוע ההצבה הזאת שגויה?',
  'חמישה אמפר הם השארית','הסליל מקזז את הרכיב הקיבולי','הנתון הוא גודל ההפרש','',
  'פיצוי יתר','זרם הסליל בפיצוי יתר','פיצוי חסר','זרם הסליל בפיצוי חסר'][i];
 const unit=7.4,x=110,tip=x+unit*CK;
 const d=q?delta-CK:high?delta:-delta;
 const end=tip-unit*(CK+d),clr=q?pink:low?purple:gold;
 let s=title(label)+line(x,62,x,156,dim,3,dash)+line(x,199,x,299,dim,3,dash)+line(tip,108,tip,258,dim,3,dash)
  +text(350,93,sub('I','CK',' ≈ ')+amp(CK),sky,30)
  +flow('M'+x+' 126H'+(tip-13),t,sky)+arrow(tip-15,126,tip,126,sky,60,0,6)
  +flow('M'+tip+' 221H'+(end+13),t,clr)+arrow(end+15,221,end,221,clr,60,0,6)
  +text(356,195,sub('I','L',show?' ≈ '+amp(low?minus:plus):q?' = 5 A ?':low?' < ':high?' > ':' = ?')+(choice&&!show?ik:''),clr,30)
  +path('M'+end+' 234V288',clr,3,dash);
 s+=path('M110 274v17M110 282H'+end+'M'+end+' 274v17',q?pink:mint,5);
 if(!q&&!choice){
  const alt=x-unit*delta;
  s+=line(end,221,alt,221,gold,4,dash)+line(alt,234,alt,288,gold,3,dash)
   +path('M110 282H'+alt+'M'+alt+' 274v17',mint,5)+text(x,191,'?',gold,26);
 }
 s+=text(372,319,q?'66.4395 − 5 ≠ 5':sub('I','f',' ≈ 5 A'),q?pink:mint,32);
 if(choice)return s+note(show?amp(low?minus:plus):'66.4395 '+(low?'−':'+')+' 5',clr,36);
 return s+note(q?'זרם כזה משאיר יותר משישים אמפר':i===6?'|'+sub('I','CK',' − ')+sub('I','L','| ≈ 5 A'):
  i===1?'נדרש הזרם שעובר בסליל':'הזרמים הפוכים בכיוונם במודל התגובתי',q?pink:mint,i===6?33:27);
}

function inductanceCalc(t,id){
 const i=inductance.indexOf(id);
 if(i===0||i===1){
  const first=!i;
  return title(first?'קושרים בין היגב להשראות':'מבודדים את ההשראות')
   +path('M80 95V138M80 218V278',gold,6)+winding(80,138,gold)
   +arrow(127,117,127,217,gold,t,0,6)+text(160,175,il,gold,30)
   +(first?text(255,175,sub('X','L',' ='),sky,34)+frac(350,164,87,u,il,sky,32)
    +text(548,177,'= ω × '+lp,sky,34)+text(459,292,'= 2π × f × '+lp,pale,33):
    text(270,175,sub('L','P',' ='),mint,36)+frac(490,162,290,u,'2π × f × '+il,mint,36)
    +text(437,292,'f = 50 Hz',pale,33))
   +note(first?'נוסחאון מה״ט · פברואר 2026 · עמ׳ 22':'מציבים את הזרם בסליל בכל אפשרות פיצוי',grey,27);
 }
 if(i<6){
  const high=i<4,done=i===3||i===5,coil=high?plus:minus,c=high?gold:purple;
  return title(high?'השראות בפיצוי יתר':'השראות בפיצוי חסר')
   +text(145,154,sub('L','P',' ≈'),c,38)
   +frac(434,142,410,U.toFixed(2),'2π × 50 × '+coil.toFixed(4),c,33)
   +keys(done?t+2.55:t,['Uₚₕ','÷','(','2π','×','50','×','Iʟ',')','='],236,.3)
   +note(done?(high?Lp:Lm).toFixed(3)+' H':sub('I','L',' ≈ ')+amp(coil),done?mint:c,35);
 }
 if(id==='inverse'){
  const load=minus+(plus-minus)*lerp(t,0,2.1),henry=U/(w*load);
  const X=a=>84+27*(a-58),Y=a=>307-1200*(U/(w*a)-.52);
  const curve=Array.from({length:75},(_,i)=>58+i*.22)
   .map((v,j)=>(j?'L':'M')+X(v)+' '+Y(v)).join('');
  return title('אותו מתח ואותו תדר')
   +arrow(84,307,84,62,grey,60,0,3)+arrow(84,307,562,307,grey,60,0,3)
   +text(44,83,lp,mint,29)+text(582,315,il,sky,29)
   +path(curve,gold,5)+line(X(load),Y(load),X(load),307,sky,3,dash)
   +line(84,Y(load),X(load),Y(load),mint,3,dash)+dot(X(load),Y(load),pale,9)
   +text(441,99,amp(load,2),sky,33)+text(605,99,henry.toFixed(3)+' H',mint,33)
   +note('ככל שזרם הסליל גדול יותר, ההשראות קטנה יותר',mint,27);
 }
 const k=lerp(t,.1,1.65);
 let s=title('אותו מתח ואותו תדר')
  +text(170,95,'זרם הסליל',sky,28)+text(548,95,'השראות',sky,28);
 for(const [r,c,A,H] of [[0,gold,plus,Lp],[1,purple,minus,Lm]]){
  const y=120+116*r;
  s+=box(24,y,284,53,tile)+box(402,y,284,53,tile)
   +box(24,y,284*k*A/plus,53,c)+box(402,y,284*k*H/Lm,53,c)
   +text(163,y+37,amp(A),k>.8?ink:pale,30)+text(541,y+37,H.toFixed(3)+' H',k>.8?ink:pale,30)
   +arrow(323,y+26,386,y+26,c,t,.4+r*.3,5);
 }
 return s+note(i===6?'משווים את שתי אפשרויות הפיצוי':'בפיצוי יתר נדרשת השראות קטנה יותר',mint,28);
}

// CT2Σ surrounds all three phase conductors and not the earth return.
// The two healthy phases feed their cable capacitances. At the remote
// fault their sum returns on L3 through the same window in reverse.
function cancellation(t,id){
 const i=through.indexOf(id),active=i>=3,ownPath=i>=2;
 const labels=['הטבעת מקיפה את שלושת המופעים','במצב מאוזן סכום זרמי העומס מתאפס',
  'מה קורה לתרומה של מעגל 2 עצמו?','רכיב קיבולי יוצא מהפסים','מעבר ראשון דרך הטבעת',
  'דרך קיבולי הכבל לאדמה','דרך האדמה אל הקצר','חזרה דרך אותה טבעת',
  'שתי תרומות שוות בכיוונים הפוכים','התרומה העצמית מתקזזת במדידה'];
 const wireY=[102,170,238],x=207;
 let s=title(labels[i],30)
  +'<ellipse cx="207" cy="170" rx="44" ry="107" stroke="'+mint+'" stroke-width="10" fill="none"/>'
  +text(205,320,ct,mint,28);
 for(const j of [0,1,2]){
  const y=wireY[j];
  s+=text(34,y+9,'L'+(j+1),j===2&&ownPath?pink:grey,26)+line(65,y,678,y,dim,5);
  if(i<2){
   const v=Math.sin(t*3-j*2*Math.PI/3);
   s+=line(65,y,678,y,sky,4)+arrow(491,y,491+135*v,y,sky,60,0,6);
  }
 }
 if(i<2){
  return s+line(x+42,156,x+42,184,mint,10)
   +note(i===1?'I₁ + I₂ + I₃ = 0':'כל המופעים נמדדים יחד',mint,i===1?34:28);
 }
 const up=j=>j?495:347,co=i>=5?sky:dim,rr=i>=6?pink:dim;
 for(const j of [0,1]){
  const v=up(j),y=wireY[j];
  s+=line(v,y,v,263,ink,12)+line(v,y,v,263,co,5)
   +line(v-21,263,v+21,263,co,5)+line(v-21,278,v+21,278,co,5)
   +line(v,278,v,323,co,5)+dot(v,y,co,6);
 }
 s+=line(303,323,676,323,rr,5)+ground(456,323).replaceAll(sky,rr)+path('M636 238v14l-13 17h26l-13 17v37',pink,5)
  +dot(636,238,pink,6)+dot(636,323,rr,6)+text(590,305,'קצר',pink,25);
 if(i<5)s+=text(566,80,'מעגל 2',grey,27);
 if(i===2)s+=pulse(636,270,t);
 if(active)for(const j of [0,1]){
  const y=wireY[j],v=up(j);
  const end=i===3?151:v;
  s+=flow('M65 '+y+'H'+end,t,sky)+arrow(i===3?74:119,y,i===3?150:284,y,sky,t,0,5);
  if(j===1)s+=line(up(0),154,up(0),183,ink,12)+line(up(0),154,up(0),183,co,5);
  if(i>=5){
   s+=flow('M'+v+' '+y+'V259',t,sky)+flow('M'+v+' 282V323',t,sky)
    +arrow(v,y+1,v,224,sky,t,0,5);
  }
 }
 if(i>=6){
  s+=flow('M347 323H636V286L649 269H623L636 252V238',t,pink)
   +arrow(435,323,593,323,pink,t,0,5);
 }
 if(i>=7){
  s+=flow('M636 238H65',t,pink)+arrow(301,238,116,238,pink,t,0,6);
  for(const v of [347,495])s+=line(v,226,v,249,ink,13)+line(v,226,v,249,co,5);
 }
 s+=path('M207 63A44 107 0 0 1 207 277',mint,8);
 if(i>=8)s+=text(347,80,'+',sky,32)+text(495,80,'+',sky,32)+text(627,215,'−',pink,32);
 const captions=['','','נבודד רק את זרמי הקיבול של הכבל הזה','הזרמים יוצאים בשני המופעים התקינים',
  'שתי התרומות נמדדות בכיוון היציאה','הקיבול המפוזר בכבל מוצג כרכיב שקול',
  'מסלול החזרה עובר דרך נקודת התקלה','הזרם חוזר במופע השלישי בכיוון הנגדי',
  'I₁ + I₂ − (I₁ + I₂) = 0','רק התרומה של הקיבול העצמי מתאפסת'];
 return s+note(captions[i],i===8?gold:mint,i===8?33:27);
}

function ownCalculation(t,id){
 const i=cables.indexOf(id);
 if(!i){
  let s=title('מעגל 2 · כבל בלבד')+text(360,103,'14 km',sky,34)
   +path('M46 136v-13h628v13',sky,4)+line(46,156,674,156,sky,6)
   +line(46,256,674,256,dim,5);
  for(let n=0;n<14;n++){
   const c=t>n*.1?mint:dim,x=74+n*44;
   s+=path('M'+x+' 156v39m-12 0h24m0 17h-24m12 0v44',c,4)+dot(x,156,c,5);
  }
  return s+text(358,321,'0.18 µF/km × 14 km',pale,34)
   +note(sub('C','2',' = '+C2.toFixed(2)+' µF'),mint,34);
 }
 if(i===1)return title('זרם טעינה למופע במעגל 2')
  +text(360,115,sub('I','C,2',' = (22,000 / √3) × 0.18 × 10⁻⁶'),sky,31)
  +text(360,181,'× 2π × 50 × 14',sky,32)
  +keys(t,['Uₚₕ','×','2π','×','50','×','2.52','×10ˣ','−6','='],233,.15)
  +note(amp(I2),mint,35);
 const show=i===3;
 let s=title('הרכיב הקיבולי של מעגל 2 בתקלה')+text(360,110,sub('I','CK,2',' = 3 × ')+sub('I','C,2'),sky,35);
 for(let j=0;j<3;j++){
  const x=34+j*220;
  s+=box(x,151,211,48,tile)+box(x,151,211*lerp(t,.28*j,.46),48,sky)
   +text(x+106,237,I2.toFixed(4),pale,29);
 }
 return s+path('M34 257v13h651v-13',gold,4)
  +text(360,322,'3 × '+I2.toFixed(4)+'… A',gold,31)
  +note(show?amp(own):'כופלים את זרם הטעינה בשלוש',mint,show?36:28);
}

function healthy(t,id){
 const i=rest.indexOf(id),show=i===3,s=634/CK,v=s*other;
 const y=i===0?137+lerp(t,.15,1.5)*111:248;
 return title(i===1?'מה נשאר אחרי החיסור?':'מפרידים את תרומת המעגלים התקינים')
  +text(360,94,sub('I','CK',' ≈ ')+amp(CK),pale,34)
  +path('M43 126v-12h634v12',pale,3)
  +box(43,138,v,51,sky,i===0?'none':mint)
  +(i===0?'':line(43,192,43+v*lerp(t,0,.86),192,mint,5))+box(43+v,138,634-v,51,tile)
  +text(43+v/2,174,'מעגלים 1 ו־3',ink,28)
  +box(43+v,y,634-v,51,gold)+text(43+v+(634-v)/2,y+36,'מעגל 2',ink,28)
  +text(43+v+(634-v)/2,y+88,amp(own),gold,28)
  +text(43+v/2,236,show?amp(other):'?',sky,33)
  +note(i===2?'נותרת תרומת הקיבול במעגלים 1 ו־3':
   show?amp(other):'66.4395 − 30.1671',mint,i===2?27:35);
}

function measured(t,id){
 const i=meter.indexOf(id),gap=i>=5;
 if(!gap){
  const high=i<=2,result=i===2||i===4;
  const ampL=high?plus:minus,c=high?gold:purple,left=64,x=left+ampL*7.6,end=x-7.6*other;
  if(i===0)return title('אילו זרמים נשארים במדידה?')
   +text(357,105,'זרם הסליל',gold,29)+arrow(86,134,638,134,gold,t,0,8)
   +text(357,211,'הרכיב הקיבולי של מעגלים 1 ו־3',sky,29)+arrow(636,239,336,239,sky,t,.32,8)
   +text(360,324,sub('|I','Σ2','| = |')+sub('I','L',' − ')+sub('I','CK,1+3','|'),mint,34)
   +note('מחסרים את הגדלים ומחשבים את הערך המוחלט',mint,26);
  return title(high?'מדידה בפיצוי יתר':'מדידה בפיצוי חסר')
   +text(346,92,sub('I','L',' ≈ ')+amp(ampL),c,32)
   +line(left,113,left,201,dim,3,dash)+line(left,251,left,302,dim,3,dash)+line(x,113,x,233,dim,3,dash)
   +line(end,216,end,310,dim,3,dash)
   +arrow(left,124,x,124,c,t,0,7)
   +text((x+end)/2,190,amp(other),sky,30)
   +arrow(x,217,end,217,sky,t,.17,7)
   +text(102,235,ct,mint,27)
   +arrow(left,288,end,288,mint,t,.42,8)
   +text(492,302,result?amp(ampL-other,2):'?',mint,36)
   +note('|'+ampL.toFixed(4)+' − '+other.toFixed(4)+'|',pale,33);
 }
 const a=62,b=620,k=(b-a)/40,c=a+own*k,l=a+under*k,h=a+over*k;
 return title('בדיקת שתי הקריאות בראש מעגל 2')
  +text(141,100,'פיצוי יתר',gold,28)+text(421,100,amp(over,2),gold,30)
  +box(a,116,b-a,38,tile)+box(a,116,(h-a)*lerp(t,0,.87),38,gold)
  +text(141,204,'פיצוי חסר',purple,28)+text(421,204,amp(under,2),purple,30)
  +box(a,220,b-a,38,tile)+box(a,220,(l-a)*lerp(t,.14,.87),38,purple)
  +line(l,264,l,320,purple,3,dash)+line(h,162,h,320,gold,3,dash)
  +path('M'+l+' 306v14h'+(h-l)+'v-14',mint,4)
  +(i===7?line(c,282,c,320,mint,4)+text(l+(c-l)/2,299,'5 A',mint,24)+text(c+(h-c)/2,299,'5 A',mint,24):'')
  +note(i===5?'מה ההפרש בין שתי הקריאות?':i===6?'35.17 − 25.17 = 10 A':'2 × 5 A = 10 A',mint,i===5?29:34);
}

export function fault(t,id){
 if(origin.includes(id))return feeder(t,id);
 if(charging.includes(id))return chargingCalc(t,id);
 if(compensation.includes(id))return opposed(t,id);
 if(inductance.includes(id))return inductanceCalc(t,id);
 if(through.includes(id))return cancellation(t,id);
 if(cables.includes(id))return ownCalculation(t,id);
 if(rest.includes(id))return healthy(t,id);
 if(meter.includes(id))return measured(t,id);
 throw Error('Unknown Petersen coil illustration '+id);
}
