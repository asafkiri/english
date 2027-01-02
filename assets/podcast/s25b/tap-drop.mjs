// Summer B 2025, Q5 · Series impedance and tap selection, referred to 400 V.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow} from '../s26/board.mjs';
import {tapTable,voltage,keys} from './tap-loads.mjs';
const ink='#081d30',tile='#14334c',grey='#b9ccdc',violet='#ccafff';
const title=(s,n=32)=>text(360,40,s,pale,n);
const note=(s,c=mint,n=30)=>box(10,358,700,65,tile)+text(360,401,s,c,n);
const sub=(s,i,v='')=>s+'<tspan dy="7" font-size="70%">'+i+'</tspan>'+(v?'<tspan dy="-7">'+v+'</tspan>':'');
const frac=(x,y,w,a,b,c,n=32)=>text(x,y-15,a,c,n)+line(x-w/2,y,x+w/2,y,c,3)+text(x,y+42,b,c,n);
const dash='stroke-dasharray="7 9"';
const circuit=['circuit','series','rcopper','iron','core','copper'];
const impedance=['rtKeys','rt','zBook','zKeys','z','xKeys','x','rxR','rxX','save'];
const regulation=['regulation','pr','qx','divide','dropKeys','dropValue'];
const plan=['plan','subtract','target','loss','before','check'];
const voltageStages=['taps','phase','line','lineKeys','ua'];
const ratio=['kBook','kx','tapKeys','tapValue'];
const choice=['rows','chosen','why4','compare4','noLoad4','loaded4','confirm5'];
export const dropStages=[...circuit,...impedance,...regulation,...plan,...voltageStages,...ratio,...choice];
const UB=400,Sn=1600000,UA=12380*Math.sqrt(3),R=12500*UB**2/Sn**2,Z=.078*UB**2/Sn,X=Math.sqrt(Z**2-R**2);
const P=797800,Q=1000*[[400,.82],[210,.90],[360,.78]].reduce((sum,[s,pf])=>sum+s*Math.sin(Math.acos(pf)),0);
const dU=(P*R+Q*X)/UB,E=UB+dU,K=UA/E,selected=K*UB;
const r=R.toFixed(8),z=Z.toFixed(4),x=X.toFixed(8),du=dU.toFixed(3);

function series(t,id){
 const k=circuit.indexOf(id),iron=k===3||k===4,Rc=iron?gold:dim,C=iron?grey:mint;
 const top=['מעגל שקול למופע אחד','עכבת השנאי בטור לצרכן','הפסדי נחושת בזרם נקוב','לאן שייכים הפסדי הריקם?','הפסדי הליבה בענף מקביל','הפסדי הנחושת ברכיב הטורי'][k];
 const bottom=['הכול מיוחס לצד המתח הנמוך','זרם העומס עובר דרך שני רכיבי העכבה','הפסדי הנחושת קובעים את ההתנגדות','הנתון הוא הפסדי ריקם','במודל שלנו מזניחים את ענף העירור','בחישוב ההתנגדות מציבים הפסדי נחושת'][k];
 const hi=k===2||k===5;
 let s=title(top)
  +dot(71,213,sky,44)+dot(71,213,ink,39)+path('M45 213q13 -31 26 0t26 0',sky,5)
  +flow('M71 169V128H183',t,sky)+flow('M183 128H286',t,C)
  +box(286,107,121,42,tile,hi?gold:C,3)
  +box(291,112,110*lerp(t),32,hi?'#77511d':tile,'none',1)
  +flow('M407 128H453',t,C)
  +path('M453 128a18 18 0 0 1 36 0a18 18 0 0 1 36 0a18 18 0 0 1 36 0',iron?grey:violet,6)
  +flow('M561 128H641V179',t,C)
  +box(582,179,118,76,tile,C)+text(641,227,'עומס',pale,29)
  +flow('M641 255V316H71V257',t,C)
  +text(346,90,sub('R','TR'),hi?gold:C,32)+text(507,90,sub('jX','TR'),iron?grey:violet,32);
 if(iron){
  s+=dot(183,128,Rc,7)+dot(183,316,Rc,7)+line(183,128,183,181,Rc,5)
   +box(164,181,38,81,tile,Rc,3)+line(183,262,183,316,Rc,5)+box(168,185,30,73*lerp(t),'#77511d','none',1)
   +text(352,206,'הפסדי ריקם',gold,29)+text(352,255,'2,600 W',gold,32);
 }else if(hi){
  s+=arrow(346,158,346,195,gold,t,0,5)+text(349,243,'12,500 W',gold,35);
 }else{
  s+=arrow(240,209,478,209,mint,t,0,6)+text(359,264,'זרם העומס',mint,28);
 }
 return s+note(bottom,iron?gold:mint,28);
}

function values(t,id){
 const k=impedance.indexOf(id);
 if(k<=4){
  const resistance=k<2,show=k===1||k===4,color=resistance?mint:gold;
  const numerator=resistance?'12,500 × 400²':k===2?sub('U','k%',' × ')+sub('U','n','²'):'7.8 × 400²';
  const denominator=resistance?'1,600,000²':k===2?sub('100 × S','n'):'100 × 1,600,000';
  const pad=resistance?['12,500','× 400²','÷','1,600,000²','=']:['7.8 × 400²','÷ (','100 ×','1,600,000',') ='];
  let s=title(resistance?'התנגדות טורית של השנאי':'גודל עכבת השנאי')
   +text(139,163,resistance?sub('R','TR',' ='):sub('&#124;Z','TR','&#124; ='),color,36)
   +frac(424,150,403,numerator,denominator,pale,36);
  if(k===2)s+=text(360,293,sub('U','k%',' = 7.8'),gold,35)+line(188,318,188+344*lerp(t),318,gold,4);
  else s+=keys(t,pad,251,.34);
  return s+note(show?(resistance?r:z)+' Ω':resistance?'מציבים את הספק השנאי בוולט־אמפר':'אחוז מתח הקצר מחולק במאה',color,show?36:29);
 }
 if(k<=6){
  const known=k===6,x0=110,y0=293,h=213,w=h*R/X;
  // Impedance triangle retains the real R/X proportion.
  return title('משולש העכבות · משפט פיתגורס')
   +line(x0,y0,x0+w,y0,mint,5)+line(x0+w,y0,x0+w,y0-h*lerp(t,0,.85),violet,5)
   +line(x0,y0,x0+w,y0-h,gold,5)
   +text(79,168,'Z',gold,32)+text(164,206,'X',violet,31)+text(122,333,'R',mint,30)
   +text(465,108,'Z = '+z+' Ω',gold,31)
   +text(465,170,'R = '+r+' Ω',mint,30)
   +text(465,235,'X = √(Z² − R²)',violet,32)
   +'<g transform="translate(224 88) scale(.66)">'+keys(t,['√ (','Z²','−','R²',') ='],266,.28)+'</g>'
   +note(known?'X ≈ '+x+' Ω':'מחסרים ריבועים בתוך השורש',violet,known?34:29);
 }
 const only=k===7;
 return title(k===9?'שומרים את שני הרכיבים להמשך':'עכבת השנאי בצורתה המרוכבת')
  +text(360,115,sub('Z','TR',' = ')+sub('R','TR',' + ')+sub('jX','TR'),pale,35)
  +box(17,165,301,105,tile,mint)+box(384,165,319,105,tile,only?dim:violet)
  +text(167,231,r,mint,36)+text(352,229,'+',pale,35)+text(544,231,only?'jX':'j'+x,only?grey:violet,34)
  +line(28,247,28+278*lerp(only?t:60),247,mint,4)
  +(only?'':line(397,247,397+291*lerp(t),247,violet,4))
  +text(166,324,'התנגדות',mint,29)+text(541,324,'היגב',violet,29)
  +note(k===9?'בסעיף ג׳ נשתמש שוב בעכבת השנאי':'שני הרכיבים נמדדים באוהם',gold,29);
}

function dropBoard(t,id){
 const k=regulation.indexOf(id),c=k===1?mint:k===2?violet:k===3?gold:sky;
 if(k<4){
  return title('מפל מתח בשנאי · עמוד 21')
   +box(32,90,277,110,tile,k===1?mint:dim)+box(411,90,277,110,tile,k===2?violet:dim)
   +text(170,155,sub('P × R','TR'),mint,37)+text(360,152,'+',pale,35)
   +text(548,155,sub('Q × X','TR'),violet,37)
   +line(41,221,41+638*lerp(k===0?t:60,0,.85),221,pale,4)
   +text(360,290,sub('U','B',' = 400 V'),gold,38)
   +arrow(k===1?173:k===2?548:360,k===3?339:50,k===1?173:k===2?548:360,k===3?305:83,c,t,0,4)
   +note(['נבחר בביטוי שבו מופיעים ההספקים','הספק פעיל בוואט כפול התנגדות','הספק תגובתי בוואר כפול היגב','מחלקים את כל המונה במתח היעד'][k],c,28);
 }
 return title('הצבה ביחידות בסיס')
  +text(360,100,'797,800 × '+r,mint,35)
  +text(360,166,'+ 545,762.911… × 0.007760776…',violet,32)
  +line(50,194,670,194,pale,4)+text(360,241,'400',gold,36)
  +keys(t,['(','P × R','+','Q × X',')','÷ 400','='],269,.28)
  +note(k===5?'ΔU ≈ '+du+' V':'מחשבים בערכים השמורים לפני עיגול',gold,k===5?36:29);
}

function planning(t,id){
 const k=plan.indexOf(id),check=k===5,known=k>=4;
 const right=!check;
 const pos=[128,592];
 let s=title(check?'בדיקת מתח המוצא':'מתח דרוש לפני המפל בשנאי')
  +text(128,107,'לפני המפל',sky,30)+text(592,107,'בעומס',mint,31)
  +box(13,133,230,96,tile,sky)+box(477,133,230,96,tile,mint)
  +text(128,195,known?E.toFixed(3)+' V':'?',sky,34)
  +text(592,195,'400 V',mint,36)
  +arrow(right?468:252,181,right?252:468,181,gold,t,0,6)
  +text(360,148,(check?'−':'+')+' '+du+' V',gold,27);
 const i=k===2?1:k===4?0:-1;
 if(i>=0)s+=arrow(pos[i],294,pos[i],245,i===1?mint:sky,t*.88,0,6);
 else s+=text(360,303,check?'בדיקה קדימה · מפחיתים':k===1?'למה התכנון מתחיל מהסוף?':'מתכננים מהיעד בחזרה לשנאי',pale,29);
 return s+note(check?'412.147 − 12.147 = 400 V':known?'400 + 12.147 = 412.147 V':'400 + 12.147 = ?',gold,34);
}

function lineVoltage(t,id){
 if(id==='taps')return tapTable(t,id);
 if(id==='phase'||id==='line')return voltage(t,id);
 return title('מהמתח המופעי למתח השלוב')
  +text(360,106,'12.38 kV = 12,380 V',sky,34)
  +arrow(360,128,360,168,gold,t*1.96,0,5)
  +text(360,219,sub('U','A',' = √3 × 12,380'),pale,35)
  +keys(t,['√3','→','×','12,380','='],261,.39)
  +note(id==='ua'?sub('U','A',' ≈ '+UA.toFixed(2)+' V'):'יוצאים מהשורש לפני הכפל',mint,32);
}

function turns(t,id){
 const k=ratio.indexOf(id);
 if(k<=1){
  return title('יחס ההשנאה המבוקש')
   +text(133,162,sub('K','x',' ='),gold,38)
   +frac(405,149,408,k?'21,442.788…':sub('U','A'),k?'400 + '+du+'…':sub('U','B',' + ')+sub('ΔU','TR'),pale,34)
   +keys(t,['Ans','÷ (','400','+','ΔU',') ='],251,.25)
   +note(k?'Kₓ ≈ '+K.toFixed(3):'שני המתחים נמדדים בוולט',gold,33);
 }
 return title('מהיחס למתח הראשוני בטבלה')
  +text(360,103,'Kₓ ≈ '+K.toFixed(3),gold,36)
  +arrow(360,124,360,166,gold,t*1.8,0,5)
  +text(360,219,'Kₓ × 400 V',pale,35)+keys(t,['Ans','×','400','='],256,.36)
  +note(k===3?selected.toFixed(1)+' V ≈ '+(selected/1000).toFixed(3)+' kV':'כופלים במתח המשני הנקוב',sky,32);
}

function compare(t,id){
 const k=choice.indexOf(id),vals=[21450,20900],pre=vals.map(v=>UA*UB/v),under=pre.map(v=>v-dU);
 if(k<4){
  const chosen=k===1,fourth=k>=2;
  // Rows 4 and 5 have the lowest two rated voltages in the supplied table.
  const requested=fourth?'מתח הרשת בפועל':'המתח המבוקש בטבלה';
  let s=title(fourth?'למה דרגה 4 נראית מתאימה?':'מחפשים את המתח הקרוב בטבלה')
   +text(516,101,requested,grey,27)+text(178,103,((fourth?UA:selected)/1000).toFixed(3)+' kV',gold,34);
  vals.forEach((v,i)=>{
   const on=chosen&&i===1||fourth&&i===0,c=on?gold:dim,y=136+i*108;
   s+=box(21,y,678,88,tile,c)+text(608,y+55,'דרגה '+(i+4),on?gold:grey,29)
    +text(386,y+55,(v/1000).toFixed(2)+' kV',on?gold:pale,33)
    +text(110,y+55,'400 V',mint,31)
    +arrow(248,y+44,195,y+44,on?gold:dim,t*1.8,0,4);
  });
  return s+note(chosen?'הערך הקרוב הוא בדרגה 5':fourth?'האם המתח יספיק גם בעומס?':'משווים את המתח המחושב לעמודת הראשוני',chosen?mint:gold,28);
 }
 const confirm=k===6;
 let s=title(confirm?'בדיקה בעומס באותו קירוב':'בדיקה של דרגה 4')
  +text(591,99,'לפני המפל',sky,27)+text(139,99,'אחרי המפל',mint,27);
 for(let i=0;i<(confirm?2:1);i++){
  const y=confirm?153+i*129:201,c=i?mint:pink;
  s+=box(484,y-36,209,72,tile,sky)+text(588,y+12,pre[i].toFixed(2)+' V',sky,31)
   +text(359,y-10,'דרגה '+(i+4),pale,28)
   +arrow(475,y+8,244,y+8,gold,t,0,5)
   +text(359,y+49,'− '+du+' V',gold,25)
   +box(27,y-36,209,72,tile,k===4?dim:c)
   +text(131,y+12,k===4?'?':under[i].toFixed(2)+' V',k===4?grey:c,31);
 }
 return s+note(k===4?'עוד לפני המפל המתח קטן מ־400 וולט':k===5?'בדרגה 4 המתח רחוק מהיעד בעומס':'בדרגה 5 חסרים רק '+(400-under[1]).toFixed(2)+' וולט',confirm?mint:gold,28);
}

export function drop(t,id){
 if(circuit.includes(id))return series(t,id);
 if(impedance.includes(id))return values(t,id);
 if(regulation.includes(id))return dropBoard(t,id);
 if(plan.includes(id))return planning(t,id);
 if(voltageStages.includes(id))return lineVoltage(t,id);
 if(ratio.includes(id))return turns(t,id);
 if(choice.includes(id))return compare(t,id);
 throw Error('Unknown tap selection cue '+id);
}
