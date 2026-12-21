import {build,source,keys,box,text,line,arrow,path,dot,flow,sky,mint,gold,pink,pale,dim,lerp,polar} from './board.mjs';

const regions={
 title:[743,14,65,22],supply:[213,40,594,28],rating:[111,110,124,34],ratio:[238,97,110,56],
 copper:[351,111,120,34],iron:[475,111,125,34],losses:[348,110,255,36],uk:[607,111,99,35],
 connection:[303,156,505,31],volts:[63,157,239,28],table:[160,218,498,151],cos:[161,219,206,148],
 one:[160,255,498,38],two:[160,292,498,39],three:[160,329,498,39],amperes:[367,219,199,148],
 a:[463,380,346,29],b:[401,410,408,28],c:[34,439,775,58],target:[362,468,343,27],d:[11,497,798,31]
};
const refs={
 law:source('מעגלים סופיים הניזונים במתח עד 1,000 וולט','עמ׳ 193 · תקנה 46(א) · המבטח בפני קצר במעגל הזינה לקבל'),
 load:source('הגדרת מקדם העמסה','במתח נקוב משווים את גודל ההספק המדומה להספק הנקוב. בנוסחאון פברואר 2026 עמ׳ 24 מופיע השימוש במקדם בנוסחת ההפסדים.')
};
const oneOf=(id,ids)=>ids.split(' ').includes(id);
const dashed='stroke-dasharray="8 8"';
const current=[240,68,235],pf=[.75,.79,.93];
const parts=current.map((i,k)=>{
 const s=Math.sqrt(3)*.4*i;
 return {p:s*pf[k],q:s*Math.sqrt(1-pf[k]**2),phi:Math.acos(pf[k])*180/Math.PI};
});
const p=parts.reduce((a,v)=>a+v.p,0),q=parts.reduce((a,v)=>a+v.q,0);
const before=Math.hypot(p,q),after=p/.94, q2=p*Math.tan(Math.acos(.94));
const best=Math.sqrt(1.3/8), colors=[sky,mint,gold];

function fuel(t,id){
 const analogy=oneOf(id,'intro tank return capacity');
 const active=id!=='intro',loop=active&&id!=='tank';
 let out=text(360,40,analogy?'משל הדלק':'מה קורה בין המקור למנוע?',pale,29)
  +box(36,103,140,215,'#102c43',sky)+box(522,103,160,215,'#102c43',sky)
  +text(106,186,analogy?'מכל':'מקור',pale,26)+text(106,232,analogy?'100 L':'AC',sky,28)
  +text(602,186,analogy?'מכונה':'מנוע',pale,25)+text(602,233,analogy?(active?'75 L':'?'):'M',mint,27)
  +line(176,142,522,142,dim,16)+line(176,275,522,275,dim,16);
 if(active)out+=flow('M176 142H522',t,mint)+text(350,116,analogy?'לעבודה':'הספק פעיל',mint,25);
 if(loop){
  out+=text(350,243,analogy?'25 L':'חילופי אנרגיה',gold,26)+arrow(185,275,512,275,gold,t,0,4)+arrow(512,275,185,275,gold,t,0,4);
  for(let i=0;i<4;i++)out+=dot(251+i*66+57*Math.sin(t*2),275,pale,7);
 }
 return out+text(360,385,analogy?'דוגמה להמחשה בלבד':'זרם נוסף עובר בקו גם בלי תוספת עבודה',gold,24);
}
function tow(t,id){
 const split=id==='project';
 let out=box(41,167,108,90,'#173853',pale)+dot(64,267,pale,14)+dot(127,267,pale,14)
  +text(94,223,'עגלה',pale,26)+line(150,210,658,210,dim,3,dashed);
 [0,26,-33].forEach((angle,i)=>{
  const [x,y]=polar(149,210,[350,360,255][i],angle);
  out+=arrow(149,210,x,y,colors[i],t,.45*i)+text(x+31,y+8,'F'+(i+1),colors[i],25);
  if(split&&i)out+=line(x,y,x,210,colors[i],3,dashed)+dot(x,210,colors[i],6);
 });
 return out+text(352,408,split?'מפרידים משיכה קדימה ממשיכה הצידה':'שלושה כיוונים שונים',pale,26);
}
function grid(t,id){
 const cap=oneOf(id,'local central round store protection ic icResult lookup section factor reason fuse reserve summary loadNow ratingOnly compensate reviewBank');
 const show=cap||oneOf(id,'assumptions parallel wires numerator');
 const old=oneOf(id,'network structure plan parallel compare');
 let out=text(360,31,'רשת',pale,25)+flow('M360 42V62',t,sky)
  +'<circle cx="360" cy="94" r="32" fill="none" stroke="'+sky+'" stroke-width="5"/><circle cx="360" cy="137" r="32" fill="none" stroke="'+mint+'" stroke-width="5"/>'
  +text(261,104,old?'שנאי':'22 kV',sky,25)
  +text(456,150,old?'':'0.4 kV',mint,25)
  +flow('M360 169V211',t,mint)+line(93,211,cap?627:595,211,pale,8)
  +text(211,190,'לוח ראשי',pale,23);
 if(oneOf(id,'ratingOnly compare rated scale numerator'))out+=text(516,94,'800 kVA',gold,26);
 for(let i=0;i<3;i++){
  const x=cap?96+166*i:111+240*i;
  out+=flow('M'+x+' 211V304',t,colors[i])+dot(x,211,pale,6)+box(x-73,304,146,103,'#183347',colors[i])
   +text(x,345,'לוח '+(i+1),pale,26)+text(x,384,show?current[i]+' A':'I'+(i+1),colors[i],27);
 }
 if(cap){
  out+=flow('M627 337V299',t,gold)+box(607,245,40,54,'#192e46',pink,4)+line(627,245,627,211,pale,4)
   +line(584,337,670,337,gold,7)+line(584,352,670,352,gold,7)+text(627,397,'קבלים',gold,24)
   +text(567,282,'מבטח',pink,22);
 }
 return out;
}
function phasor(t,id){
 const reflect=oneOf(id,'meaning reflect flip');
 const all=oneOf(id,'angles relative');
 const y0=212,x0=94;
 let out=line(30,y0,673,y0,dim,3)+line(x0,20,x0,407,dim,3)
  +arrow(x0,y0,596,y0,pale,t,0,5)+text(634,201,'U',pale,25);
 for(let i=0;i<(all?3:1);i++){
   const angle=-parts[i].phi, radius=all?current[i]*1.1:254;
   const [x,y]=polar(x0,y0,radius,angle);
   out+=arrow(x0,y0,x,y,colors[i],t*.95,.35*i)+text(x+28,y+10,all?'I'+(i+1):'I',colors[i],25);
   if(reflect){
    const Y=y0-(y-y0)*lerp(t,0,1.8);
    out+=line(x,y,x,2*y0-y,dim,3,dashed)+dot(x,Y,gold)+arrow(x0,y0,x,2*y0-y,gold,t,.3)
     +text(x+33,2*y0-y+10,'I*',gold,28)+text(484,90,'+φ',gold,29);
   }
  }
 return out+text(474,310,all?'זווית לכל לוח':'−φ',sky,28);
}
function phases(t,id){
 const origin=[312,209],A=polar(...origin,172,0),B=polar(...origin,172,-120),C=polar(...origin,172,120);
 let out='';
 [A,B,C].forEach(([x,y],i)=>{out+=arrow(...origin,x,y,colors[i],t,.34*i)
  +text(x+(i?-33:29),y+7,'ABC'[i],colors[i],27)});
 out+=dot(...origin,pale,6)+text(334,245,'N',pale,22);
 if(id!=='threePhases')out+=arrow(...B,...A,pink,t,.45)+text(519,317,'UAB',pink,26);
 return out+text(368,413,'זווית של 120° בין מתחי המופעים',pale,24);
}
// Build each power triangle from the unrounded load, keeping P fixed through compensation.
function triangle(t,id){
 const n=oneOf(id,'polar split active pOne qOne pair')?0:id==='second'?1:id==='third'?2:-1;
 const first=n>=0, P=first?parts[n].p:p,Q=first?parts[n].q:q;
 const change=oneOf(id,'bankCheck qLeft pythAfter testPF remove newS newLoading');
 const k=Math.min(387/P,238/Q), X=82+k*P,Y=348-k*Q;
 const y=change?Y+k*(Q-q2)*(oneOf(id,'bankCheck remove newS')?lerp(t,0,2.5):1):Y;
 const onlyP=id==='active'||id==='pOne',isSum=oneOf(id,'length sumValue');
 let out=text(360,42,first?'לוח '+(n+1):change?'קיזוז מרכזי · הלוח הראשי':'שלושת הלוחות יחד',pale,28)
  +arrow(82,348,X,348,sky,t,0)+text((82+X)/2,397,'P',sky,31);
 if(change)out+=line(82,348,X,Y,dim,4,dashed)+line(X,348,X,Y,dim,4,dashed)+arrow(X+24,Y,X+24,y,gold,t)
  +text(X+106,Y+36,'− Qc',gold,26);
 if(!onlyP)out+=arrow(X,348,X,y,pink,t,.4)+text(X+64,(348+y)/2+10,change?'Q′':'Q',pink,29);
 else out+=line(X,348,X,y,dim,4,dashed);
 const theta=Math.atan2(348-y,X-82),angle=polar(82,348,90,theta*180/Math.PI);
 out+=arrow(82,348,X,y,mint,t,isSum ? .95 : .1)+path('M172 348A90 90 0 0 0 '+angle.join(' '),gold,4)
  +text(203,330,'φ',gold,23)+text(56+(X-82)*.43,309-(348-y)*.43,change?'S′':'S',mint,30);
 if(id==='pOne'||id==='qOne'||id==='pair')out+=text(556,85,'124.71 kW',sky,25);
 if(id==='qOne'||id==='pair')out+=text(556,123,'109.98 kvar',pink,25);
 return out;
}
function sum(t,id){
 let x=63,y=357;
 let out=line(41,y,665,y,dim,3)+line(x,375,x,28,dim,3)+text(672,392,'P',sky,28)+text(32,50,'Q',pink,28);
 parts.forEach(({p,q},i)=>{
  const X=x+p*1.43,Y=y-q*1.43;
  out+=arrow(x,y,X,Y,colors[i],t,.7*i,6)+text((x+X)/2-22,(y+Y)/2-18,'S'+(i+1),colors[i],25)
   +line(x,y,X,y,dim,3,dashed)+line(X,y,X,Y,dim,3,dashed);
  x=X;y=Y;
 });
 if(oneOf(id,'group totalActive totalReactive noRound save doneSum'))out+=arrow(63,357,x,y,pale,t,2.2,5)+text(569,119,'SΣ',pale,27);
 return out+text(353,412,'כל חץ מתחיל בקצה החץ הקודם',pale,22);
}
function load(t,id){
 const max=oneOf(id,'bestValue bestPercent trap correct capacityPeak');
 const compare=oneOf(id,'compareLoads noOver optimumAgain near');
 const post=oneOf(id,'newLoadValue optimumAgain near');
 const known=max||compare||post||oneOf(id,'decimal percent half cost actual');
 const fraction=max?best:post?after/800:before/800;
 let out=text(360,46,'הספק מדומה ביחס לדירוג השנאי',pale,28)
  +box(56,155,608,55,'#183347',dim,7)+text(56,249,'0',pale,23)+text(618,249,'800 kVA',pale,23);
 const fill=known?fraction*lerp(t):(before/800)*lerp(t,0,2);
 out+=box(56,155,608*fill,55,max?gold:mint,'none',7);
 if(known)out+=text(56+608*fraction,129,id==='decimal'?'β ≈ 0.4638':id==='bestValue'?'β ≈ 0.40311':(fraction*100).toFixed(2)+'%',max?gold:mint,27);
 if(compare){
  const x=56+608*best;
  out+=line(x,140,x,282,gold,4,dashed)+text(x,316,'40.31%',gold,27)+text(x,356,'העמסה בנצילות מרבית',gold,23);
 }else out+=text(360,324,max?'נקודת שיא הנצילות':'מקדם העמסה',gold,25);
 return out;
}
function losses(t,id){
 const variable=!oneOf(id,'fixed idle');
 const crossing=oneOf(id,'equality divide optimum');
 const actual=oneOf(id,'overlap realLoss resultB');
 const post=oneOf(id,'saveLoss costSaving close');
 const x=b=>73+916*b,y=w=>356-103*w;
 let out=text(355,38,'הפסדי הספק בשנאי',pale,26)+path('M73 73V356H658',dim,3)
  +text(36,77,'kW',pale,23)+text(681,364,'β',pale,26);
 for(let i=0;i<=3;i++)out+=text(73+i*183.2,398,(i*.2).toFixed(1),pale,21);
 out+=line(73,y(1.3),635,y(1.3),sky,4)+text(166,y(1.3)-17,'ברזל',sky,25)
   +text(37,y(1.3)+8,'1.3',sky,22);
 if(variable){
  const b=post?before/800+(after/800-before/800)*lerp(t,0,2.65):actual?before/800:crossing?best:.594;
  const points=Array.from({length:61},(_,i)=>[x(i*.01),y(8*(i*.01)**2)].join(' '));
  const k=post?b:b*lerp(t,0,2.5);
  out+=path('M'+points.join('L'),gold,5)+text(471,95,'נחושת',gold,25)
   +line(x(k),y(8*k*k),x(k),356,mint,3,dashed)+dot(x(k),y(8*k*k),mint,9);
  if(actual||post)out+=dot(x(best),y(1.3),pale,6);
  if(post)out+=dot(x(before/800),y(8*(before/800)**2),pink,7);
 }else out+=dot(73+562*lerp(t,0,3),y(1.3),pale,8);
 return out;
}
function protect(t,id){
 const threshold=oneOf(id,'limit minimum market series standard reject choose resultD');
 const show=oneOf(id,'series standard reject choose resultD'),decision=oneOf(id,'choose resultD');
 const x=v=>56+v*2.37;
 let out=text(360,41,'זרם הקבל ודירוג המבטח',pale,28)
   +text(206,100,'122.69 A',sky,28)+box(56,122,x(85/Math.sqrt(3)/.4)-56,35,sky)
   +line(56,270,667,270,pale,3)+text(684,279,'A',pale,24);
 const k=(threshold?1.43:1+(id==='multiply' ? .43*lerp(t,0,4):0))*85/Math.sqrt(3)/.4;
 out+=box(56,190,(x(k)-56)*lerp(t),34,gold);
 if(threshold)out+=text(555,157,'175.44 A',gold,27)+line(x(k),173,x(k),326,gold,4,dashed);
 if(show)for(const value of [160,200,250]){
  const c=value===160&&oneOf(id,'reject choose resultD')?pink:value===200&&decision?mint:pale;
  out+=dot(x(value),270,c,8)+text(x(value),310,String(value),c,24);
 }
 return out+text(360,384,decision?'הדירוג הראשון שמתאים בסדרה הנתונה בפתרון':show?'סדרת דירוגים לדוגמה':'כחול · זרם הקבל       צהוב · סף למבטח',pale,24);
}
function transient(t,id){
 const harmonic=id==='harmonic';
 let out=text(360,47,harmonic?'דוגמה לזרם שאינו סינוס נקי':'דוגמה לזרם חיבור חולף',pale,26)
  +path('M60 80V376M60 222H662',dim,3)+text(29,97,'i',pale,26)+text(674,230,'t',pale,26);
 const wave=(distort,k)=>Array.from({length:Math.round(350*k)+1},(_,j)=>{
  const a=8*Math.PI*j/350;
  const add=harmonic?22*Math.sin(5*a):102*Math.exp(-a/5)*Math.sin(3*a);
  return (60+1.71*j)+','+(222-53*Math.sin(a)-(distort?add:0));
 }).join('L');
 return out+path('M'+wave(false,1),dim,3,dashed)+path('M'+wave(true,lerp(t,0,3.5)),gold,4)
  +text(360,412,'איור עקרוני ללא קנה מידה',pale,22);
}
const calculator={
 deg:[['SETUP → Angle Unit','Degree'],'DEG'],
 inverse:[['DEG','SHIFT → cos'],'cos⁻¹(  )'],
 firstKeys:[['SHIFT → cos','0.75  )  ='],'φ₁'],
 sKeys:[['√3 → × 0.4 × 240','='],'S₁   [kVA]'],
 pKeys:[['√3 × 0.4 × 240','× cos ( cos⁻¹ (0.75) )  ='],'P₁   [kW]'],
 qKeys:[['√3 × 0.4 × 240','× sin ( cos⁻¹ (0.75) )  ='],'Q₁   [kvar]'],
 save:[['CMPLX   ·   DEG','SHIFT → 2 → 4 → =','STO   A   ·   STO   B'],'A = PΣ       B = QΣ'],
 magnitude:[['√ ( A² + B² )  ='],'SΣ   [kVA]'],
 betaKeys:[['371.03730  ÷  800  ='],'β'],
 optimumKeys:[['√  (  1.3 ÷ 8  )  ='],'β (η max)'],
 ratioKeys:[['A × ( B ÷ A'],'…'],
 targetKeys:[['A × ( B ÷ A','− tan ( SHIFT → cos ( 0.94'],'…'],
 closeKeys:[['A × ( B ÷ A','− tan ( cos⁻¹ ( 0.94 ) )',')  ='],'Qc   [kvar]'],
 icKeys:[['85  ÷  (','√3  →  ×  0.4  )  ='],'Ic   [A]'],
 fraction:[['85  ÷  (√3  × 0.4)','85  ÷  √3  × 0.4  ✗'],'85 ÷ (√3 × 0.4)  ✓']
};
const art={fuel,tow,grid,phasor,phases,triangle,sum,load,losses,protect,transient,
 calc:(t,id)=>keys(t,...calculator[id])};

export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine:layoutBankLine}=build(5,regions,String.raw`
0|intro|fuel|title|||מאה ליטר דלק למכונות|נראה כמה מהדלק מגיע לעבודה בפועל. המשל ממחיש את העומס על הצינור.
7.4|tank|fuel|table|||רק חלק מהדלק מניע את המכונה|בדוגמה 75 ליטר מגיעים למכונות. מה קורה בצינור לשאר הדלק?
14.8|return|fuel|table|||תנועה הלוך ושוב|גם 25 הליטרים שחוזרים תופסים מקום בצינור. עוד רגע נעבור מזרימה של דלק לזרם חשמלי.
22|capacity|fuel|table|||צריך מקום גם לתנועה החוזרת|זו המחשה בלבד. בחשמל נחבר את רכיבי ההספק כווקטורים, ולכן אי אפשר לחסר ליטרים כדי למצוא הספק עיוור.
30.8|exchange|fuel|cos|||בשדה המגנטי נאגרת אנרגיה|בעומס השראי אנרגיה עוברת מהמקור לשדה ובחזרה. עוצמת חילופי האנרגיה מתוארת בהספק עיוור.
41.7|field|fuel|cos|||גם הרכיב העיוור מעמיס את הקו|הזרם עובר בכבלים ובשנאי גם בזמן שהוא מקיים את השדה במנועים.
51.1|combine|sum|table|||מתי חיבור לאורכים מטעה?|כשכיווני החצים שונים, האורך מההתחלה לסוף עשוי להיות קטן מסכום אורכי החצים.
63.4|question|scan|title|||שאלה 5 · עמוד 6 · שאלון 97162|קיץ 2024 מועד א׳ רפורמה. נבדוק העמסה, נצילות, קיזוז ובחירת מבטח.
73.6|plan|grid|connection|||נעקוב אחרי הנתונים עד ללוח הראשי|נתחיל בשלושת הלוחות ונבדוק מה השנאי מספק לכולם יחד.
84.9|outline|sum|a|||לכל גודל יש משמעות בשרטוט|בכל לוח נפריד את הרכיב שעושה עבודה מהרכיב הנחוץ ליצירת שדה.
92.1|network|grid|connection|||כך בנויה מערכת ההזנה|מעל הלוח הראשי יש שנאי יחיד. שלושה ענפים יוצאים מהלוח ללוחות המשניים.
101|original|scan|table|||הטבלה המקורית|בכל שורה מופיעים הזרם ומקדם ההספק של לוח אחר. אפשר לפתוח את השאלה המלאה בכל עת.
105.2|structure|grid|connection|||מה מעמיס את השנאי?|שלושת הלוחות פועלים במקביל. נחשב את ההספק המדומה הכולל הנדרש בצד המתח הנמוך.
113.4|sumTrap|scan|amperes|||למה לא פשוט לחבר את האמפרים?|סכום הגדלים מתעלם מההפרש בין זוויות הזרמים.
122.3|angles|phasor|cos|\overline I=I\angle(-\varphi^\circ)|6|לזרם חילופין יש גודל וזווית|המתח הוא הייחוס האופקי. כל זרם מפגר אחריו לפי מקדם ההספק של הלוח שלו.
131|relative|phasor|table|||תמהיל שונה של צרכנים בכל לוח|גם הזרמים הדומים בגודלם בלוחות 1 ו־3 פונים בזוויות שונות.
139|cart|tow|table|||שלושה חבלים מושכים עגלה|אורך כל חץ מייצג את עוצמת המשיכה. הכיוון קובע איזה חלק מקדם את העגלה.
150|ropes|tow|table|||אחד ישר ושניים באלכסון|המשיכה לצדדים שונה בכל חבל. אפשר לראות אילו רכיבים יתקזזו זה עם זה.
162.9|project|tow|table|||מוצאים את החלק שפועל קדימה|מורידים קו מקווקו מכל קצה אל הציר האופקי. המרחק עד ההיטל הוא רכיב המשיכה קדימה.
174.2|components|triangle|table|\overline S=P+jQ|6|אותו רעיון במשולש ההספקים|הצלע האופקית היא ההספק הפעיל. הצלע האנכית היא ההספק העיוור. היתר מציג את גודל ההספק המדומה.
183.2|data|scan|supply|||קוראים את השורה הראשונה|נפריד בין נתוני הרשת לבין לוחית השנאי. רק אחד משני ההספקים ישמש כמכנה בסעיף א׳.
191.1|source|scan|supply|U_1=22\,\mathrm{kV},\quad S_k=250\,\mathrm{MVA}||נתוני רשת ההזנה|המספר הגדול מציין את הספק הקצר של הרשת בנקודת ההזנה.
199.1|plate|scan|rating|S_n=800\,\mathrm{kVA}||נתון השנאי|האות הקטנה n מסמנת ערך נקוב. זה הדירוג של השנאי שמזין את המפעל.
205.4|compare|grid|rating|||למה משווים את העומס הרגיל?|מזהים היכן נמצא כל נתון במערכת. הספק הקצר שייך לרשת שמעל השנאי.
216.5|rated|grid|rating|S_n=800\,\mathrm{kVA}||הדירוג של השנאי קובע את הבסיס|כדי לדעת איזה חלק מהדירוג נוצל, נשווה את ההספק בפועל ל־800 קילו־וולט־אמפר.
224|fault|scan|supply|S_k=250\,\mathrm{MVA}||דיוק · הספק קצר מתאר מצב תקלה|זהו נתון הספק לצורך חישובי קצר והגנות. אין לו יחידות של אנרגיה והוא אינו חלק מסכום עומסי המפעל.
237.3|scale|grid|rating|S_n=800\,\mathrm{kVA}||חוזרים לעבודה רגילה|נתוני השנאי הם נקודת הייחוס להעמסה. בודקים אותם בנפרד מהנתונים של רשת ההזנה.
249|voltages|scan|ratio|\frac{U_1}{U_2}=\frac{22\,\mathrm{kV}}{0.4\,\mathrm{kV}}|21|השנאי מוריד את המתח|נשתמש בצד שמזין את הלוחות. המתח השלוב שם הוא 400 וולט.
258.1|lossData|scan|losses|\Delta P_{CU,n}=8\,\mathrm{kW},\quad\Delta P_{Fe}=1.3\,\mathrm{kW}||הפסדי נחושת והפסדי ברזל|הערך 8 קילוואט שייך לזרם נקוב. את שני ההפסדים נשמור לבדיקת הנצילות בסעיף ב׳.
265.1|shortData|scan|uk|u_k=6\%||אחוז מתח הקצר|בארבעת הסעיפים כאן לא נדרשת עכבת השנאי, ולכן נתון זה נשאר בצד.
270|readTable|scan|table|||הנתונים לשלושת הלוחות|קוראים כל זרם עם מקדם ההספק שבאותה שורה.
272.1|panelOne|scan|one|I_1=240\,\mathrm A,\quad\cos\varphi_1=0.75||לוח 1 · השראי|מקדם ההספק של לוח זה הוא הקטן מבין השלושה.
276.5|panelTwo|scan|two|I_2=68\,\mathrm A,\quad\cos\varphi_2=0.79||לוח 2 · השראי|הזרם קטן יותר. ללוח הזה יש זווית משלו.
281.6|panelThree|scan|three|I_3=235\,\mathrm A,\quad\cos\varphi_3=0.93||לוח 3 · השראי|הזרם כמעט כמו בלוח הראשון, אבל חלק גדול יותר מההספק כאן פעיל.
286.9|assumptions|grid|connection|||מה מניחים כדי לחשב?|בשאלה ניתנו זרם ומקדם הספק יחידים לכל לוח. נניח עומסים תלת־מופעיים מאוזנים.
294.1|parallel|grid|table|||שלושת הלוחות עובדים בו־זמנית|אותו שנאי מספק את שלושת הזרמים במקביל. אין כאן מקדם הפחתה נוסף.
299.7|lowSide|scan|volts|U=400\,\mathrm V=\frac{400}{1000}\,\mathrm{kV}=0.4\,\mathrm{kV}||מתח שלוב בין שני מופעים|נשתמש במתח בקילו־וולט כדי לקבל קילו־וולט־אמפר כשנכפול בזרם באמפר.
305.5|wires|grid|connection|||הנחת החישוב בקווים|מזניחים הפסדים ומפלי מתח בכבלים בין השנאי ללוחות. לכל שלושת הלוחות נציב אותו מתח.
311.4|a|scan|a|||סעיף א׳ · מקדם העמסת השנאי|נמצא את גודל ההספק הכולל שהשנאי מספק ונשווה אותו לדירוג שלו.
317.5|book|scan|rating|||נוסחאון מה״ט · פברואר 2026|שאלון הבחינה הוא 97162. ההפניות כאן לנוסחאון מערכות הספק ומתקני חשמל 90624.
324.1|definition|load|a|2|load|דיוק · איפה מופיע מקדם ההעמסה?|עמ׳ 24 משתמש במקדם בנוסחת ההפסדים. היחס בין גודל ההספק בפועל לדירוג הוא הגדרת ההעמסה במתח נקוב.
331|beta|load|rating|\beta=\frac{I}{I_n}=\frac{\lvert\overline S_\Sigma\rvert}{S_n}|load|קוראים את השבר מלמטה למעלה|במכנה ההספק הנקוב. במונה לוקחים את גודל הסכום המרוכב של כל הלוחות.
340.7|numerator|grid|table|\beta=\frac{\lvert\overline S_1+\overline S_2+\overline S_3\rvert}{800\,\mathrm{kVA}}|load|קודם מחברים ואז מוצאים גודל|גם המונה וגם המכנה בקילו־וולט־אמפר. התוצאה היא יחס ללא יחידות.
350.7|net|sum|table|\overline S_\Sigma=\overline S_1+\overline S_2+\overline S_3||חוזרים לרעיון החבלים|מצמידים כל חץ לקצה הקודם. כל אחד מהלוחות תורם בכיוון אחר.
363.1|general|triangle|cos||6|עמ׳ 6 · שתי הצגות של אותו הספק|בכל שבר מתקבל גודל ההספק המדומה. לצדו שומרים את הזווית כדי לתאר גם את הכיוון.
374.7|star|phasor|one||6|מה עושה הכוכבית שליד הזרם?|במכפלה של המתח והזרם משתמשים בצמוד המרוכב של הזרם. נסתכל קודם על מופע אחד.
390.9|meaning|phasor|one|I=a+jb\quad\Longrightarrow\quad I^*=a-jb|6|צמוד מרוכב מחליף את סימן החלק המדומה|הגודל נשמר. החץ משתקף ביחס לציר האופקי.
404|lag|phasor|cos|\overline I=I\angle(-\varphi^\circ)|6|בעומס השראי הזרם מפגר|אם וקטור המתח מצביע ימינה והזווית שלו אפס, הזרם נמצא מתחתיו.
414.7|negative|phasor|cos|\angle\overline I=-\varphi^\circ|6|לזרם יש זווית שלילית|כיוון שכל שלושת הלוחות השראיים, נשתמש באותה מוסכמת סימנים בכל שלוש השורות.
420|reflect|phasor|cos|Q>0,\quad I^*=I\angle(+\varphi^\circ)|6|להספק העיוור ההשראי סימן חיובי|הצמוד הופך את סימן הזווית. עכשיו החץ הצהוב פונה כלפי מעלה.
428.1|flip|phasor|cos|\overline S=U\cdot I^*=U\cdot I\angle(+\varphi^\circ)|6|מהזרם להספק של מופע אחד|המתח נבחר כייחוס. זווית ההספק שווה לזווית של צמוד הזרם.
438.1|threePhases|phases|connection||4|מאיפה מגיע שורש שלוש?|מחברים את הספקי שלושת המופעים בתוך לוח אחד. אלה שלושה מופעים באותו לוח, עוד לפני שמחברים את הלוחות.
449.7|balanced|phases|connection|\overline S_{\rm board}=3\cdot U_{ph}\cdot I^*|4|בעומס מאוזן שלושת ההספקים שווים|זווית ההספק בכל מופע נקבעת מהפרש הזוויות בין המתח לזרם שלו. לכן אפשר לכפול הספק מופע אחד בשלוש.
457.3|line|phases|volts|U_{ph}=\frac{U_{\rm line}}{\sqrt3}|3|בין קווים מודדים מתח שלוב|החץ הוורוד מחבר בין שני קצות מתחי המופע. אורכו גדול פי שורש שלוש מאורך כל מתח מופע.
468|derive|phases|volts|\overline S_{\rm board}=3\cdot\frac{U_{\rm line}}{\sqrt3}\cdot I^*|3|מציבים את מתח המופע|מחליפים את מתח המופע במתח השלוב חלקי שורש שלוש. כעת מצמצמים את המקדם.
475.3|apparent|triangle|volts|\lvert\overline S_{\rm board}\rvert=\sqrt3\cdot U_{\rm line}\cdot I|20|גודל ההספק התלת־מופעי|מבודדים את גודל ההספק מקשר הזרם התלת־מופעי. הזווית תגיע ממקדם ההספק של הלוח.
481.7|first|scan|one|\cos\varphi_1=0.75,\qquad I_1=240\,\mathrm A||מתחילים בלוח 1|משתמשים במקדם ההספק כדי לגלות את הזווית ובזרם כדי לגלות את הגודל.
486.4|deg|calc|cos|||בודקים שהמחשבון במצב מעלות|מחפשים את הסימון DEG או את האות D בתצוגה. לחיבור מרוכב נבחר גם במצב CMPLX.
494.6|inverse|calc|one|\varphi_1=\cos^{-1}(0.75)||מהקוסינוס לזווית|בוחרים בפונקציה ההפוכה. היא מחזירה את הזווית שהקוסינוס שלה הוא 0.75.
502.8|firstKeys|calc|one|\cos^{-1}(0.75)\ne\frac{1}{0.75}||קודם SHIFT ואז cos|מקלידים 0.75 וסוגרים את הסוגריים. החזקה מינוס אחת כאן מסמנת פעולה הפוכה.
516.2|firstAngle|scan|one|\varphi_1=\cos^{-1}(0.75)\approx41.40962^\circ||שומרים את הזווית במחשבון|מציגים כ־41.41 מעלות, אך בחישוב הבא משתמשים בערך המלא.
519.6|sKeys|calc|one|\lvert\overline S_1\rvert=\sqrt3\cdot0.4\cdot240|20|מציבים מתח שלוב וזרם לוח 1|המתח בקילו־וולט והזרם באמפר. מקבלים הספק מדומה בקילו־וולט־אמפר.
527.2|polar|triangle|one|\overline S_1\approx166.28\angle41.41^\circ\,\mathrm{kVA}|20|דיוק · עיגול ההספק הראשון|התוצאה לפני עיגול היא 166.27688. לשתי ספרות אחרי הנקודה מעגלים ל־166.28. הזווית חיובית בגלל הצמוד.
536.1|split|triangle|one|\overline S_1=P_1+jQ_1|6|מפרקים את אותו חץ לשתי צלעות|ההיטל האופקי הוא ההספק הפעיל. ההיטל האנכי הוא ההספק העיוור.
545.2|active|triangle|one|P_1=\lvert\overline S_1\rvert\cdot\cos\varphi_1|6|מבודדים את ההספק הפעיל|כופלים את גודל ההספק בקוסינוס של זווית הלוח.
549.1|pKeys|calc|one|P_1=\sqrt3\cdot0.4\cdot240\cdot0.75|6|הצבה ישירה של מקדם ההספק|כבר נתון הקוסינוס. אפשר להשתמש ישירות ב־0.75.
555|pOne|triangle|one|P_1\approx124.71\,\mathrm{kW}|6|הצלע האופקית של לוח 1|זו תרומתו להספק הפעיל הכולל שנסכם בהמשך.
558.5|qKeys|calc|one|Q_1=\sqrt3\cdot0.4\cdot240\cdot\sin(\cos^{-1}(0.75))|6|את הרכיב האנכי מקבלים בעזרת סינוס|כופלים את אותו גודל בסינוס הזווית ששמרנו.
565.4|qOne|triangle|one|Q_1\approx109.98\,\mathrm{kvar}|6|הצלע האנכית של לוח 1|מקבלים ערך חיובי כי הלוח השראי.
569.1|pair|triangle|one|\overline S_1\approx(124.71+j109.98)\,\mathrm{kVA}|6|מלבני וקוטבי מתארים את אותו חץ|בכתיב מלבני ההספק הפעיל בחלק הממשי וההספק העיוור הוא המקדם של האות המדומה.
576.2|second|triangle|two|\begin{gathered}\overline S_2=\sqrt3\cdot0.4\cdot68\angle\cos^{-1}(0.79)\\\approx(37.218+j28.885)\,\mathrm{kVA}\end{gathered}|20|לוח 2 · אותה דרך עם הנתונים שלו|הזווית היא כ־37.81449 מעלות. מפרידים גם כאן את שני הרכיבים.
581.7|third|triangle|three|\begin{gathered}\overline S_3=\sqrt3\cdot0.4\cdot235\angle\cos^{-1}(0.93)\\\approx(151.416+j59.843)\,\mathrm{kVA}\end{gathered}|20|לוח 3 · הזווית הקטנה ביותר|בזווית של כ־21.56519 מעלות מתקבל ההספק הפעיל הגדול מבין שלושת הלוחות.
586.3|group|sum|table|0|4|מחברים את הרכיבים מאותו סוג|מחברים את שלושת ההספקים הפעילים יחד ואת שלושת ההספקים העיוורים יחד. אפשר גם לסכום את החצים ישירות.
593.4|noRound|sum|table|1|20|הצבה משותפת ללא עיגול ביניים|מקדם ההספק בכל שורה מוזן ישירות לתוך קוסינוס הפוך. המתח זהה ולכן הוא מחוץ לסוגריים.
602.3|save|calc|table|\overline S_\Sigma=P_\Sigma+jQ_\Sigma|6|שומרים את שני הרכיבים לחישוב הבא|מעבירים לתצוגה מלבנית. שומרים בנפרד את ההספק הפעיל בזיכרון A ואת העיוור בזיכרון B.
609.7|doneSum|sum|table|P_\Sigma=P_1+P_2+P_3||מחברים את ההיטלים האופקיים|נעזרים בערכים המלאים ששמרנו במחשבון.
613.1|totalActive|sum|table|P_\Sigma\approx313.34185\,\mathrm{kW}||זה ההספק הפעיל של כל המפעל|נשמור את הסכום גם לחישוב הקבלים.
617.6|totalReactive|sum|table|Q_\Sigma=Q_1+Q_2+Q_3\approx198.70976\,\mathrm{kvar}||שומרים את ההספק העיוור המדויק|בהקלטה נאמר מספר מקורב. נציב את ערך הזיכרון לפני העיגול.
621.1|length|triangle|table|\lvert\overline S_\Sigma\rvert=\sqrt{P_\Sigma^2+Q_\Sigma^2}|6|משפט פיתגורס במשולש ההספקים|החלק הממשי והחלק המדומה ניצבים זה לזה. גודל הסכום הוא אורך היתר.
625.9|magnitude|calc|table|\lvert\overline S_\Sigma\rvert\approx\sqrt{313.34185^2+198.70976^2}|6|שתי החזקות בתוך השורש|מחשבים בעזרת הזיכרונות ששמרנו. כל צלע עולה בריבוע בנפרד.
630.8|sumValue|triangle|table|\lvert\overline S_\Sigma\rvert\approx371.03730\,\mathrm{kVA}|6|זו דרישת ההספק מהשנאי|היתר ארוך מכל אחד משני הניצבים. זה הגודל שנציב במונה.
637.7|divideLoad|load|rating|2|load|חוזרים להגדרת מקדם ההעמסה|במונה הגודל בפועל ובמכנה הערך הנקוב של אותו שנאי.
641.8|betaKeys|calc|rating|3|load|שני ההספקים באותן יחידות|מחלקים את גודל הסכום ב־800. יחידות הקילו־וולט־אמפר מצטמצמות.
647.5|decimal|load|a|\beta=\frac{371.03730}{800}\approx0.4638|load|קיבלנו יחס בין אפס לאחד|כדי לעבור לאחוזים כופלים את היחס במאה.
652.6|percent|load|a|\beta\cdot100\%\approx46.38\%|load|תשובה א׳ · העמסת השנאי|השנאי מספק כרגע מעט פחות ממחצית ההספק הנקוב שלו.
661.1|half|load|rating|371.03730<\frac{800}{2}=400\,\mathrm{kVA}||בדיקת היגיון|העומס קטן ממחצית הדירוג. עדיין צריך לבדוק בנפרד את הנצילות.
669.2|cost|load|b|||האם עומס נמוך מבטיח נצילות מרבית?|כדי לענות נשווה בין שני מנגנוני ההפסד בשנאי.
674|b|scan|b|||סעיף ב׳ · נצילות מרבית|מחפשים את ההעמסה שבה החלק המועיל מתוך ההספק הנכנס הוא הגדול ביותר, במתח ובמקדם הספק קבועים.
681.2|heat|losses|losses||24|לא כל ההספק שנכנס יוצא לעומס|השנאי מתחמם. נפריד את ההפסדים בליבה מההפסדים בסלילים.
693.5|fixed|losses|iron||24|הפסדי ברזל דומים לשכר דירה קבוע|במתח ובתדר קבועים ההפסדים בליבה בקירוב קבועים. לכן הקו הכחול אופקי.
704.1|idle|losses|iron||24|גם בשנאי מחובר ללא עומס|כל עוד השנאי מוזן במתח הנתון נשמר השדה בליבה. הקו הכחול נשאר באותו גובה גם בהעמסה אפסית.
719.4|ironValue|scan|iron|\Delta P_{Fe}=1.3\,\mathrm{kW}||קוראים את ההפסד הקבוע מהשאלה|נשמור את הערך הזה למונה בנוסחת נקודת השיא.
724.9|copper|losses|copper|6|24|הפסדי הנחושת גדלים עם הזרם|8 קילוואט הוא ההפסד בזרם נקוב. כדי למצוא את ההפסד בפועל צריך להתחשב בהעמסה.
733.2|squareLoss|losses|copper|\Delta P_{Cu}(\beta)=\left(\frac I{I_n}\right)^2\cdot8\,\mathrm{kW}|24|השינוי ריבועי|אם הזרם מוכפל, הפסדי הנחושת גדלים פי ארבעה בהנחת התנגדות קבועה.
740.9|bothLosses|losses|losses|\Delta P_T=(1.3+\beta^2\cdot8)\,\mathrm{kW}|24|עמ׳ 24 · מחברים את שני סוגי ההפסד|רק האיבר של הנחושת מוכפל בריבוע מקדם ההעמסה.
750|optimum|losses|b||21|עמ׳ 21 · בוחרים את נוסחת הפסדי ההספק|מבקשים נצילות בנקודת עבודה אחת. בוחרים בשורה של שנאי יחיד לפי הפסדי הספק, ללא זמני ניצול.
760.4|equality|losses|losses|\Delta P_{Fe}=\beta_{\eta\max}^{\,2}\cdot\Delta P_{Cu,n}|21|בנקודת השיא שני ההפסדים שווים|משווים את הפסדי הברזל להפסדי הנחושת בעומס הנבדק. נקודת החיתוך היא ההעמסה המבוקשת.
771.2|divide|losses|losses|4|21|מבודדים את מקדם ההעמסה|מחלקים את הפסדי הברזל בהפסדי הנחושת הנקובים ומוציאים שורש חיובי. בפתרון המשותף מסמנים את אותו מקדם ב־βopt.
778.4|subOpt|scan|losses|5|21|במונה 1.3 ובמכנה 8|שני הנתונים בקילוואט. הסדר חשוב מכיוון שרק הפסדי הנחושת משתנים עם העומס.
784|optimumKeys|calc|losses|5|21|כל המנה נמצאת מתחת לשורש|משאירים את כל השבר בתוך השורש במחשבון.
789.6|bestValue|load|b|\beta_{\eta\max}=\sqrt{\frac{1.3}{8}}\approx0.40311|21|ההעמסה המתאימה לשיא|ערך עשרוני זה מתאר חלק מההספק הנקוב.
792.4|bestPercent|load|b|\beta_{\eta\max}\cdot100\%\approx40.31\%|21|עוברים לאחוזי העמסה|כופלים במאה ומציינים מה מייצג האחוז.
796.2|trap|load|b|\beta_{\eta\max}\ne\eta_{\max}||האם השנאי מאבד שישים אחוז?|הנתון 40.31% הוא שיעור העמסת השנאי בנקודת השיא. הוא אינו שיעור הנצילות.
811.2|correct|load|b|\eta=\frac{P_{\rm out}}{P_{\rm in}}||ההבדל בין נצילות להעמסה|נצילות משווה הספק פעיל יוצא לנכנס. המספרים 98% ו־99% בהקלטה הם דוגמאות כלליות.
823.3|capacityPeak|load|rating|\lvert\overline S_{\rm opt}\rvert=800\sqrt{\frac{1.3}{8}}\approx322.49\,\mathrm{kVA}|21|איזה חלק מהדירוג מביא לשיא?|כופלים את מקדם ההעמסה של נקודת השיא בדירוג השנאי. מדובר בשיא נצילות במודל הנתון.
842.6|compareLoads|load|b|46.38\%>40.31\%||משווים להעמסה שמצאנו בסעיף א׳|הסימון הצהוב מציין את נקודת השיא. קצה הפס הירוק נמצא מימין לה.
855.7|overlap|losses|copper|6:7|24|מחשבים את הפסדי הנחושת בפועל|מעלים את ההעמסה בריבוע וכופלים בהפסדי הנחושת הנקובים.
864.9|realLoss|losses|losses|8|24|הפסדי הנחושת גדולים מהפסדי הברזל|כ־1.721 קילוואט בנחושת מול 1.3 קילוואט בברזל. נקודת העבודה עברה את החיתוך.
869.3|noOver|load|rating|40.31\%<46.38\%<100\%||הבהרה · השנאי עדיין בתחום הדירוג|עברנו את נקודת הנצילות המרבית, אבל זו אינה העמסת יתר ביחס להספק הנקוב. אין כאן הוכחה להתחממות חריגה.
877.2|resultB|losses|b|\Delta P_{Cu}(\beta)>\Delta P_{Fe}|24|תשובה ב׳ · הנצילות אינה מרבית|נקודת העבודה נמצאת מימין לנקודת שוויון ההפסדים.
883.6|c|scan|c|||סעיף ג׳ · סוללת קבלים בקיזוז מרכזי|נקטין את ההספק העיוור שעובר דרך השנאי בלי לשנות את העבודה של המנועים. השנאי נמצא מתחת לדירוג שלו.
891.8|recall|triangle|table|\overline S_\Sigma\approx(313.34185+j198.70976)\,\mathrm{kVA}|6|מסמנים את הרכיב שנרצה להקטין|השדה המגנטי עדיין דרוש. נרצה לספק חלק מההספק העיוור קרוב יותר לעומס.
902.4|local|grid|c|||מוסיפים ענף ליד הלוחות|סוללה משותפת מחוברת במקביל ללוח הראשי במתח נמוך. היא מספקת חלק מהדרישה העיוורת של שלושת הלוחות יחד.
911.1|central|grid|c|||סוללה אחת לכל המפעל|משתמשים בסכומים מסעיף א׳. לא בוחרים קבל נפרד לכל לוח.
917.1|target|scan|target|\cos\varphi_2=0.94||קוראים את היעד מהשאלה|מכאן הסימון 2 בזווית מתייחס למצב הרצוי אחרי הקיזוז. זהו יעד לכלל המפעל.
923.5|law|triangle|c||16|עמ׳ 16 · הספק הקבל|כופלים את ההספק הפעיל הכולל בהפרש בין שני הטנגנסים.
934.1|ordering|triangle|target|Q_C=P_\Sigma\left(\tan\varphi_1-\tan\varphi_2\right)|16|שומרים על סדר החיסור|הזווית הראשונה היא הזווית הקיימת של המפעל. השנייה היא זווית היעד.
943.2|tan|triangle|table|\tan\varphi=\frac{\sin\varphi}{\cos\varphi}|6|למה דווקא טנגנס?|סינוס מחלק את הניצב האנכי ביתר. קוסינוס מחלק את הניצב האופקי באותו יתר.
951.3|reduce|triangle|table|\tan\varphi=\frac{Q/\lvert\overline S\rvert}{P/\lvert\overline S\rvert}=\frac{Q}{P}|6|שני היתרים מצטמצמים|נשאר היחס בין ההספק העיוור לפעיל. אפשר להשתמש בשתי התוצאות מסעיף א׳.
965.5|targetAngle|triangle|target|\varphi_2=\cos^{-1}(0.94)\approx19.9484^\circ|16|לזווית הרצויה חוזרים מהקוסינוס|שומרים על מצב מעלות במחשבון. את הטנגנס הרצוי מחשבים מהזווית שהתקבלה.
972.3|existing|triangle|table|\tan\varphi_1=\frac{Q_\Sigma}{P_\Sigma}\approx\frac{198.70976}{313.34185}|16|למצב הקיים יש לנו כבר שני רכיבים|נשתמש ביחס הישיר בין הרכיבים ונשמור את כל הספרות שבזיכרון.
983.4|pfOld|triangle|table|\cos\varphi_1=\frac{313.34185}{371.03730}\approx0.844502|6|מה קורה אם מעגלים מוקדם?|למקדם ההספק ההתחלתי יש ספרות נוספות מעבר לדיוק שנאמר בעל פה.
995.8|remember|triangle|c|Q_C=P_\Sigma\left(\frac{Q_\Sigma}{P_\Sigma}-\tan\varphi_2\right)|16|הזיכרונות חוסכים הקלדה ועיגול|בזיכרון A נשמר ההספק הפעיל ובזיכרון B ההספק העיוור. היחס הקיים הוא B חלקי A.
1005.6|sensitive|triangle|c|\tan(\cos^{-1}(0.84))\ne\frac{198.70976}{313.34185}|16|שינוי קטן בקוסינוס משנה את הטנגנס|בעיגול מוקדם ל־0.84 נקבל זווית גדולה מדי. ההספק הפעיל מכפיל את השגיאה.
1019.6|roundError|triangle|c|\begin{gathered}313.34185\left(\tan(\cos^{-1}0.84)\right.\\\left.{}-\tan(\cos^{-1}0.94)\right)\\\approx88.67\,\mathrm{kvar}\end{gathered}|16|דוגמה לטעות · עיגול מוקדם|זהו ערך השוואה בלבד. חוזרים לסכומים המדויקים לפני בחירת הסוללה.
1029.5|sub|triangle|c|\begin{gathered}Q_C\approx313.34185\cdot\left(\frac{198.70976}{313.34185}\right.\\\left.{}-\tan(\cos^{-1}0.94)\right)\end{gathered}|16|מציבים את הערכים המקוריים|פותחים סוגריים אחרי ההספק הפעיל, משאירים את היחס המדויק ומחסרים את הטנגנס הרצוי.
1035.8|ratioKeys|calc|c|Q_C=A\cdot\left(\frac{B}{A}-\tan\varphi_2\right)|16|במונה ההספק העיוור ובמכנה הפעיל|מקלידים את שתי תוצאות סעיף א׳ באמצעות הזיכרונות.
1044.6|targetKeys|calc|target|9|16|מחסרים את הטנגנס של זווית היעד|לוחצים על טנגנס ואז על SHIFT ועל cos. בתוך הפונקציה ההפוכה נציב 0.94.
1051.8|closeKeys|calc|target|10|16|סוגרים את הפונקציות ואת הסוגריים החיצוניים|סוגרים קוסינוס הפוך וטנגנס. אם הקלדתם את ההפרש בסוגריים, סוגרים גם אותם. למטה אותה הצבה אחרי פתיחת הסוגריים.
1058.2|answerC|triangle|c|Q_C\approx84.98185\,\mathrm{kvar}|16|תשובה ג׳ · הספק הסוללה הדרוש|זו הכמות שצריך להפחית מההספק העיוור שהשנאי סיפק לפני הקיזוז.
1062.9|round|grid|c|Q_C\approx85\,\mathrm{kvar}|16|רק עכשיו מעגלים לסעיף ד׳|לחישוב זרם הסוללה נשתמש ב־85 קילו־ואר. לבדיקת היעד נשמור את הערך המדויק.
1070.1|bankCheck|triangle|target|Q'_\Sigma=Q_\Sigma-Q_C|16|בדיקה · מקצרים את הצלע האנכית|הווקטור הצהוב מראה את תרומת הקבל. ההספק הפעיל נשאר קבוע.
1079.9|qLeft|triangle|target|\begin{gathered}Q'_\Sigma\approx198.70976-84.98185\\{}\approx113.72791\,\mathrm{kvar}\end{gathered}|16|כמה הספק עיוור נשאר לשנאי?|הערך אחרי הקיזוז נשאר חיובי. לא עברנו למצב קיבולי.
1085.2|pythAfter|triangle|target|\begin{gathered}\lvert\overline S'_\Sigma\rvert=\sqrt{P_\Sigma^2+(Q'_\Sigma)^2}\\\approx\sqrt{313.34185^2+113.72791^2}\end{gathered}|6|מחשבים את היתר החדש|מציבים את ההספק הפעיל הקודם ואת ההספק העיוור שנותר אחרי ההפחתה.
1091.1|testPF|triangle|target|\begin{gathered}\cos\varphi_2=\frac{P_\Sigma}{\lvert\overline S^\prime_\Sigma\rvert}\\{}\approx\frac{313.34185}{\sqrt{313.34185^2+113.72791^2}}\approx0.94\end{gathered}|6|בדיקת היעד הצליחה|מחלקים את הניצב האופקי ביתר החדש ומקבלים את מקדם ההספק שביקשו.
1098.2|store|grid|d|Q_C\approx85\,\mathrm{kvar}||מה צריך להגן עליו?|מזהים את ענף הקבלים. בשלב הבא נבחר את המבטח במעגל הזינה של הסוללה.
1113.2|d|scan|d|||סעיף ד׳ · הזרם הנקוב המזערי למבטח|נחשב קודם את זרם העבודה של הסוללה ורק אחר כך ניישם את דרישת התקנה.
1122.6|protection|grid|d|||ממקמים את המבטח בענף הקבלים|אנחנו בוחרים מבטח למעגל הזינה לקבל. זרם כל המפעל אינו עובר במבטח הזה.
1127.5|ic|grid|volts||16|עמ׳ 16 · זרם קווי של סוללת קבלים|משתמשים בגודל ההספק העיוור של הסוללה ובמתח השלוב של הלוח.
1137.8|icSub|scan|volts|I_C=\frac{85}{\sqrt3\cdot0.4}\,\mathrm A|16|במונה 85 קילו־ואר, במכנה מתח בקילו־וולט|קידומת קילו מצטמצמת. כיוון שהסוללה תלת־מופעית, משאירים גם את שורש שלוש במכנה.
1146.1|icKeys|calc|volts|I_C=\frac{85}{\sqrt3\cdot0.4}\,\mathrm A|16|כל המכנה בתוך סוגריים|מקלידים את השורש, יוצאים ממנו בחץ ימינה וכופלים ב־0.4 לפני סגירת הסוגריים.
1157.2|fraction|calc|volts|\frac{85}{\sqrt3\cdot0.4}\ne\frac{85}{\sqrt3}\cdot0.4|16|אפשר גם להשתמש במקש שבר|בלי הסוגריים במצב כתיבה בשורה, הכפל ב־0.4 עלול להתבצע אחרי החלוקה.
1166.7|icResult|grid|d|I_C=\frac{85}{\sqrt3\cdot0.4}\approx122.69\,\mathrm A|16|זה זרם העבודה של הסוללה|שומרים את התוצאה במחשבון לצורך קביעת הסף למבטח.
1171.2|lookup|grid|d||law|עוברים לספר חוק ותקנות החשמל|מחפשים בפרק התקנת קבלים לשיפור מקדם ההספק, בעמוד המודפס 193.
1180.1|section|grid|d||law|תקנה 46(א) · הגנה בפני זרם קצר|התקנה עוסקת במוליכים במעגל הזינה לקבל. כאן צריך לבחור את הזרם הנקוב של המבטח.
1187.4|factor|grid|d|I_n\ge1.43\cdot I_C|law|הדרישה לזרם הנקוב של המבטח|בוחרים בדירוג השווה למכפלה או בדירוג התקני הקרוב מעליה.
1194.2|reason|grid|d|I_n\ge1.43\cdot I_C|law|מאיפה מגיע 1.43?|לצורך התרגיל זהו המקדם שבתקנה. האיורים הבאים מסבירים תופעות בקבלים, בלי לגזור מהן את המספר.
1204.6|inrush|transient|d|||בחיבור קבל עשוי להופיע זרם חולף|בהתחברות למתח נוצר תהליך טעינה. גודל הזרם תלוי בין היתר במתח ברגע החיבור ובעכבת המעגל.
1217|harmonic|transient|d|||הרמוניות יכולות להגדיל את הזרם היעיל|הקו המקווקו הוא גל היסוד. דוגמת הגל הצהוב כוללת גם רכיב בתדירות גבוהה יותר.
1223.6|fuse|grid|d||law|הבהרה · דירוג לבדו אינו מנבא ניתוק|פעולת המבטח תלויה גם באופיין ובמשך הזרם. אי אפשר לקבוע שייתך בכל חיבור רק על סמך הזרם הנקוב.
1231.1|reserve|grid|d|11|law|מפרידים בין הזרם הרגיל לבין סף הבחירה|המקדם חל בבחירת ההגנה בפני קצר. לא מכפילים בו את זרם העבודה כדי לשנות את העומס של המפעל.
1240.1|multiply|protect|d|12|law|מציבים את הזרם המדויק מסעיף ד׳|משתמשים בתוצאה השמורה וכופלים ב־1.43. הנוסחה בשורה כוללת את הצבת זרם הקבל במלואו.
1248.6|limit|protect|d|I_{\rm req}=1.43\cdot\frac{85}{\sqrt3\cdot0.4}\approx175.44\,\mathrm A|law|מתקבל סף חישובי למבטח|זהו הערך המזערי להשוואה מול סדרת הדירוגים התקניים.
1255.1|minimum|protect|d|I_n\ge175.44\,\mathrm A|law|הסף הוא גבול תחתון|אם יש דירוג ששווה בדיוק לערך הנדרש הוא מתאים. אחרת מחפשים את הקרוב מעליו.
1266.3|market|protect|d|I_n\ge175.44\,\mathrm A|law|מה חסר בשאלון?|לא ניתנה סדרת דירוגים. נשתמש בסדרה שמניחים בפתרון המשותף ונציין את ההנחה בתשובה.
1272.2|series|protect|d|160,\quad200,\quad250\quad[\mathrm A]|law|דירוגים אפשריים לפי הנחת הפתרון|משווים את שלוש המדרגות לסף. הערכים כאן הם אפשרויות לבחירה.
1280|standard|protect|d|I_n\ge1.43\cdot I_C|law|מחפשים את הערך הראשון שמתאים|מתקדמים בסדרה מהקטן לגדול עד שמגיעים לסף או עוברים אותו.
1286.7|reject|protect|d|160\,\mathrm A<175.44\,\mathrm A|law|דיוק · למה 160 אמפר נפסל?|הדירוג נמוך מדרישת התקנה. מכאן לבדה אי אפשר להסיק שהמבטח בהכרח ינתק בשגרה.
1293.4|choose|protect|d|I_n=200\,\mathrm A|law|תשובה ד׳ · בחירת המבטח|בסדרה שהנחנו, 200 אמפר הוא הדירוג הראשון שמספיק. 250 אמפר גבוה מהנדרש לבחירה המזערית.
1299.6|summary|grid|c|||מה קובע את גודל הסוללה?|נחזור להבדל בין היכולת הנקובה של השנאי לבין העומס ששלושת הלוחות מציבים בפניו.
1312.3|loadNow|grid|table|P_\Sigma\approx313.34\,\mathrm{kW}||הספק פעיל בנקודת העבודה|זה מה שהמכונות צורכות יחד לפי הטבלה. שיעור ההספק העיוור הקיים נקבע מהרכיבים שחישבנו.
1321.2|ratingOnly|grid|rating|S_n=800\,\mathrm{kVA}||למה לא מציבים את דירוג השנאי בחישוב הסוללה?|הדירוג קובע את בסיס ההעמסה. הוא לא אומר כמה הספק עיוור דרוש לעומסים ברגע מסוים.
1335.8|actual|load|rating|2|load|הדירוג לעומת החלק שבשימוש|הפס המלא מייצג את היכולת הנקובה. החלק הצבוע מציין כמה ממנה נדרש כעת.
1346.7|compensate|grid|c|Q_C=P_\Sigma\left(\tan\varphi_1-\tan\varphi_2\right)|16|מפצים את הלוחות לפי העומס שלהם|הסוללה מספקת מקומית רק את ההפרש הדרוש. המפעל ממשיך לבצע אותה עבודה.
1357.1|remove|triangle|c|Q'_\Sigma=Q_\Sigma-Q_C|16|הניצב האנכי מתקצר|מנקודת המבט של השנאי הזרם העיוור קטן. הקבלים תומכים בשדה שהעומסים עדיין צריכים.
1370.8|extension|triangle|a|||הרחבה · מה קורה להעמסה אחרי הקיזוז?|נבדוק את נקודת העבודה החדשה בלי לכבות אף צרכן.
1378.3|oldS|triangle|a|\lvert\overline S_\Sigma\rvert\approx371.04\,\mathrm{kVA}|6|לפני הקיזוז|זה הגודל שקיבלנו בסעיף א׳ מחיבור שלושת הלוחות.
1383.5|reviewBank|grid|c|P'_\Sigma=P_\Sigma,\qquad Q_C\approx85\,\mathrm{kvar}||ההספק הפעיל נשמר|חלק מההספק העיוור מגיע מעכשיו מסוללת הקבלים בלוח הראשי.
1392.8|newS|triangle|target|\lvert\overline S'_\Sigma\rvert=\sqrt{P_\Sigma^2+(Q_\Sigma-Q_C)^2}|6|מחשבים שוב את אורך היתר|משתמשים בהספק הקיזוז המדויק מסעיף ג׳. בקירוב של 85 קילו־ואר מתקבל כמעט אותו ערך.
1398.4|newLoading|triangle|target|\lvert\overline S'_\Sigma\rvert=\frac{313.34185}{0.94}\approx333.34\,\mathrm{kVA}|6|ההספק המדומה שהשנאי מספק קטן|כעת מקדם ההספק הוא 0.94. אפשר לבדוק את אורך היתר גם בחלוקת ההספק הפעיל במקדם ההספק.
1405.8|newLoadValue|load|a|\beta'=\frac{333.34239}{800}\approx0.41668=41.67\%|load|דיוק · העמסה אחרי קיזוז|בעיגול לשתי ספרות מתקבלים 41.67%. ההקלטה קוטמת את התוצאה ל־41.6%.
1411.4|optimumAgain|load|b|\beta_{\eta\max}=\sqrt{\frac{1.3}{8}}\approx40.31\%|21|משווים לנקודת השיא|ההעמסה החדשה נמצאת רק כ־1.36 נקודות אחוז מעל ההעמסה בנצילות המרבית.
1419.1|near|load|b|40.31\%<41.67\%<46.38\%||כן, התקרבנו לשיא הנצילות|העומס על השנאי קטן מכיוון שהזווית השתנתה. הספק הצרכנים הפעיל נשאר כשהיה.
1428.3|saveLoss|losses|copper|\Delta P'_{Cu}=\left(\frac{333.34239}{800}\right)^2\cdot8\approx1.389\,\mathrm{kW}|24|כמה נחסך בהפסדי הנחושת?|הנקודה זזה על העקומה מ־1.721 לכ־1.389 קילוואט. הפסדי הברזל במודל נשארו קבועים.
1436.1|costSaving|losses|losses|\Delta P_{Cu}-\Delta P'_{Cu}\approx0.332\,\mathrm{kW}|24|החיסכון בנקודת העבודה|בכל שעה בתנאים האלה נחסכות כ־0.332 קוט״ש בהפסדי הנחושת. כדי לחשב סכום כספי נדרשים גם משך הפעולה והתעריף.
1445.3|close|losses|b|||מבט אחרון על העקומה|הקטנת הזרם מפחיתה את הפסדי הנחושת בריבוע. הנקודה החדשה קרובה יותר למפגש בין שני סוגי ההפסד.
`,[
 'ההספק המדומה הכולל הוא כ־371.04 קו״א, ולכן השנאי מועמס ב־46.38%.',
 'הנצילות אינה מרבית. שיא הנצילות מתקבל בהעמסה של כ־40.31%.',
 'סוללה מרכזית של כ־84.98 קילו־ואר מביאה למקדם הספק 0.94.',
 'זרם הסוללה כ־122.69 אמפר. הסף כ־175.44 אמפר ובסדרה שהונחה נבחר מבטח של 200 אמפר.'
],{
 compare:['איזה נתון הוא בסיס ההעמסה?','800 kVA','250 MVA','משווים לדירוג השנאי עצמו. הנתון האחר הוא הספק הקצר של הרשת.'],
 angles:['מה חסר בחיבור גדלי הזרמים?','זוויות הזרמים','תדר העבודה','לכל לוח יש זווית הנקבעת על פי מקדם ההספק שלו.'],
 reflect:['מה קורה לזווית בלקיחת צמוד?','נשארת זהה','מתהפך הסימן','הגודל נשמר והחלק המדומה מחליף סימן.',1],
 trap:['מה מייצגים 40.31%?','נצילות','העמסה בשיא הנצילות','משווים את גודל ההספק המדומה לדירוג השנאי.',1],
 law:['איזה הספק כופלים בהפרש הטנגנסים?','ההספק הפעיל בפועל','ההספק הנקוב של השנאי','הקיזוז מתייחס לעומס המפעל בנקודת העבודה.'],
 bankCheck:['איזו צלע נשארה באותו אורך?','הפעילה','העיוורת','המנועים ממשיכים לבצע אותה עבודה במודל השאלה.'],
 minimum:['האם 175.44 אמפר הוא כבר דירוג שנבחר?','כן','לא','זהו סף חישובי. נותר לבדוק את סדרת המבטחים.',1],
 near:['האם עברנו אל מתחת לנקודת השיא אחרי הקיזוז?','כן','לא','41.67% עדיין גבוהים מ־40.31%.',1]
},art,refs);

// Keep the full substitution from the shared answer on a phone screen.
export function layoutLine(tex,index){
 if(index===10&&tex.includes('-{313.34185}'))return tex.replace('-{313.34185}',String.raw`\\{}-{313.34185}`);
 return layoutBankLine(tex,index);
}
