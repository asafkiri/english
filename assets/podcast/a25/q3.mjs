import {build,source,flow,arrow,path,line,box,dot,text,sky,gold,mint,pink,pale,dim,lerp,keys,bars} from './board.mjs';

// 90624, p. 4. These rectangles are in the 820 × 945 preview of the regular paper.
const regions={
 prompt:[15,54,791,98],nominal:[201,93,214,34],rho:[411,151,125,53],reactance:[74,161,161,40],area:[490,199,315,37],
 drawing:[71,246,676,370],mains:[587,245,158,145],bank:[275,392,159,221],gen:[69,323,106,255],lengths:[113,292,504,123],
 ab:[117,323,140,90],bc:[213,320,233,89],dc:[401,247,223,125],
 B:[185,423,100,137],C:[375,422,116,137],D:[563,399,113,139],loads:[182,405,496,154],
 a:[299,673,507,30],b:[184,704,622,55],c:[218,762,589,29],d:[789,88],e:[120,880,686,58]
};
const rule=source('התקנת גנרטורים למתח נמוך','תקנה 26(א) ו־26(ב) · עמ׳ 314–315 בספר הבחינה');
const pts=[68,241,447,646];
function compare(t){
 return [false,true].map((gen,i)=>{
  const y=92+i*210,c=gen?gold:sky;
  let s=box(8,y-85,704,195,'#122c44',dim,18)+text(360,y-45,gen?'גנרטור החירום מזין משמאל':'הרשת מזינה מימין',c,27)
    +line(68,y,646,y,dim,5)+flow(gen?'M68 '+y+'H646v55':'M646 '+y+'v55',t,c);
  if(!gen)s+=flow('M646 '+y+'H241',t,sky);
  for(let j=1;j<=3;j++){
   const x=pts[j];
   if(gen||j>1)s+=arrow(gen?pts[j-1]+8:x-8,y,gen?x-10:pts[j-1]+10,y,c,t,0,4);
   s+=arrow(x,y+3,x,y+55,j===3?gold:c,t,0,4);
  }
  return s+pts.map((x,j)=>dot(x,y,j===3?gold:pale,6)+text(x,y-12,'ABCD'[j],j===3?gold:pale,24)).join('')
    +text(360,y+89,gen?'A → B → C → D':'D → C → B',c,26);
 }).join('');
}
function breaker(x,y,tag,closed,c,side=1){
 const tone=closed?c:dim;
 return line(x,y,x+(closed?0:31*side),y+39,tone,6)+dot(x,y,pale,5)+dot(x,y+39,pale,5)
   +text(x+side*75,y+28,tag,tone,23);
}
// Dot motion indicates the supply direction, not the instantaneous AC polarity.
function network(t,id){
 const gen=id.startsWith('gen')||id==='book',cap=id.startsWith('cap')||id==='b'||id==='heat';
 const grid=!gen,stroke=gen?gold:sky,focusD=['local','intro','genD'].includes(id);
 const base=184;
 let s='';
 for(const [x,tag,label,on,side,color] of [[68,'SW3','גנרטור',gen,1,gold],[646,'SW1','רשת',grid,-1,sky]]){
  const tone=on?color:dim;
  s+=box(x-57,9,114,49,'#183549',tone)+text(x,43,label,on?color:pale,26)
    +line(x,58,x,71,tone,5)+breaker(x,71,tag,on,color,side)+line(x,110,x,base,tone,5);
  if(on)s+=flow('M'+x+' 62V175',t,color);
 }
 const segment=['ba','cb','dc'].indexOf(id);
 for(let i=0;i<3;i++){
  const a=pts[i],b=pts[i+1],mid=(a+b)/2,active=gen||grid&&i>0;
  const muted=focusD&&!gen||segment>=0&&segment!==i||id==='genStop'&&i===2||id.startsWith('capCB')&&i!==1;
  const c=active&&!muted?stroke:dim;
  s+=line(a,base,b,base,c,5)+text(mid,base-17,[25,53,110][i]+' m',pale,24);
  if(active){
   const l=gen?a+6:b-6,r=gen?b-6:a+6;
   s+=flow('M'+l+' '+base+'H'+r,t,c)+arrow(l,base,r,base,c,t,0,4);
  }
 }
 for(const [i,x] of pts.entries()){
  const c=(focusD&&i===3)?gold:i===0&&!gen?dim:stroke;
  s+=dot(x,base,pale,7)+text(x-18,base+38,'ABCD'[i],pale,26);
  if(i)s+=arrow(x,base+8,x,264,c,t,0,5)
   +text(x,300,['','77 A','60 kW','25 kVA'][i],c,25);
 }
 const tone=cap?mint:dim;
 s+=path('M447 240H346V259',tone,5)+dot(447,240,pale,6)+line(346,259,cap?346:319,298,tone,5)+dot(346,259,pale,5)+dot(346,298,pale,5)+text(283,266,'SW2',tone,22)
   +path('M346 298V330M316 330H376M316 344H376',tone,5);
 if(cap)s+=arrow(346,327,346,240,mint,t,0,5)+arrow(346,240,443,240,mint,t,.6,5);
 if(id==='genStop'||id==='genTarget')s+=arrow(68,130,447,130,mint,t,0,5)+line(447,116,447,192,mint,4,'stroke-dasharray="7 6"');
 const info={ba:'BA',cb:'CB   ·   B',dc:'DC   ·   B + C',genAB:'AB   ·   B + C + D',genBC:'BC   ·   C + D',genD:'A → B → C → D',genStop:'A → B → C',capCB:'C → B',local:'SW1 → D',intro:'SW1 → D',genIntro:'SW3 → A → B → C → D'};
 return s+text(360,44,gen?'הזנה חלופית':cap?'רשת וקבלים':'הזנת רשת',stroke,26)
   +text(360,402,info[id]||(gen?'SW3   ·   A → B → C → D':cap?'SW1 + SW2   ·   D → C → B':'SW1   ·   D → C → B'),cap?mint:stroke,27);
}

function phasor(t,id){
 const k=lerp(t,.25,1.75),comp=['comp','capcheck','new','normCalc','norm'].includes(id);
 const [a,b,name]=['brect','bdeg','bsub'].includes(id)?[70.84,30.17771,'B']:['crect','cdeg','csub'].includes(id)?[86.60254,86.62870,'C']:id==='drect'?[33.91933,12.31107,'D']:[157.44254,116.80641,'DC'];
 const x=80,y=85,s=Math.min(410/a,242/b),X=x+s*a,Y=y+s*b,Z=comp?Y-k*s*46.31642:Y;
 const sum=['add','activeWork','activeSum','reactSum','joint'].includes(id);
 const numeric=['brect','crect','drect','joint','mag','theta','new','norm'].includes(id);
 let out=line(33,y,680,y,dim,3)+line(x,30,x,366,dim,3)+text(644,69,'Re',sky,24)+text(43,61,'Im',gold,24);
 if(sum){
  const u=x+s*70.84,v=y+s*30.17771;
  out+=arrow(x,y,u,v,sky,t)+arrow(u,v,X,Y,gold,t,.7)+arrow(x,y,X,Y,mint,t,1.6)
   +text(x+60,y+79,'B',sky,26)+text(X+31,Y-92,'C',gold,26);
  if(id==='activeWork'||id==='activeSum')out+=arrow(x,y,u,y,sky,t)+arrow(u,y,X,y,gold,t,.8);
  if(id==='reactSum')out+=arrow(X,y,X,v,sky,t)+arrow(X,v,X,Y,gold,t,.8);
 }else{
  out+=arrow(x,y,X,y,sky,t)+arrow(X,y,X,Y,gold,t,.5);
  if(comp)out+=line(x,y,X,Y,dim,4,'stroke-dasharray="7 8"')+arrow(X,Y,X,Y-s*46.31642,mint,t,.4)+text(570,Y-19,'+j Icap',mint,24);
  out+=arrow(x,y,X,Z,mint,t,.3);
 }
 const im=comp?b-46.31642:b;
 return out+text((x+X)/2,57,numeric?'Ia = '+a.toFixed(4)+' A':'Ia = I cos φ',sky,25)
  +text(X+14,y+48,numeric?'−j '+im.toFixed(4):'−j Ir',gold,24,'start')
  +text(360,401,comp?'הקבל מקטין את רכיב הפיגור':sum?'I DC = I B + I C':name==='DC'?'הזרם מפגר אחרי המתח':'I '+name+' = I ∠(−φ)',mint,27);
}
function voltage(t,id){
 const target=id==='check',known=['uc','allow','check'].includes(id),k=lerp(t,0,2);
 const x=119,X=602,y=75,Y=y+10.05894*26,T=y+9*26,end=target?Y+(T-Y)*k:Y;
 return line(58,T,681,T,dim,3,'stroke-dasharray="8 6"')+text(205,T-15,'410 V',mint,25)
  +line(x,y,x,370,dim,3)+line(X,y,X,T,dim,3)+text(x,44,'D · 419 V',sky,26)
  +text(X,44,'C',pale,27)+dot(x,y,sky)+line(x,y,X,Y,dim,4,'stroke-dasharray="6 7"')
  +arrow(x,y,X,end,target?mint:pink,t)+text(356,70,'110 m',pale,25)
  +text(360,404,target?'U C = 410 V':known?'U C ≈ 408.94 V':'U C = 419 V − ΔU',target?mint:pink,29);
}
function reverse(t,id){
 const x=105,y=90,u=295,v=621,Y=y+2.71185*39,Z=y+6.52682*39;
 const rise=['back','raise','head','setting'].includes(id),result=['head','setting'].includes(id);
 let s=text(x,39,id==='setting'?'417 V':result?'416.53 V':'U A = ?',gold,28)+text(v,Z+47,'410 V',mint,28);
 for(const [left,top,name] of [[x,y,'A'],[u,Y,'B'],[v,Z,'C']]){
  s+=line(left,top,left,364,dim,3,'stroke-dasharray="6 7"')+dot(left,top,pale,8)+text(left+32,top-12,name,pale,26);
 }
 s+=rise?arrow(v,Z,u,Y,mint,t)+arrow(u,Y,x,y,gold,t,1):arrow(x,y,u,Y,gold,t)+arrow(u,Y,v,Z,sky,t,1);
 return s+text(196,344,rise?'C → B → A':'A → B → C',pale,25)+text(340,411,rise?'מוסיפים את המפלים ליעד':'המפל עד נקודת היעד',sky,25);
}
function inspections(t,id){
 const panel=['panel','why'].includes(id);
 return box(20,22,294,82,'#183549',gold)+text(167,73,'גנרטור',gold)
  +box(405,22,294,82,'#183549',panel?mint:dim)+text(552,73,panel?'לוח החיבורים':'מה עוד?',panel?mint:pale,28)
  +arrow(167,106,167,169,gold,t)+text(167,208,'חשמלאי־בודק',gold,27)
  +(id==='tester'?'':text(167,259,'לפני הפעלה ראשונה',pale,25))
  +(['tester','first'].includes(id)?'':text(167,303,'לאחר ביצוע שינויים',pale,25)
  +text(167,347,'לפחות אחת לחמש שנים',pale,24))+text(167,406,'עמ׳ 314',gold,23)
  +(panel?arrow(552,106,552,169,mint,t)+text(552,208,'גם בעלת הרשת',mint,27)
   +text(552,258,'לפני הפעלה ראשונה',pale,25)+text(552,406,'עמ׳ 315',mint,23):'');
}
const art={compare,network,phasor,voltage,reverse,inspections,
 cosB:t=>keys(t,['DEG','SHIFT   COS   ( 0.92 )','φ B = cos⁻¹(0.92)'],'∠ I B = −φ B'),
 cosC:t=>keys(t,['DEG','SHIFT   COS   ( 0.707 )','φ C = cos⁻¹(0.707)'],'∠ I C = −φ C'),
 cKeys:t=>keys(t,['60 × 1000 ÷ (','√3 × 400 × 0.707',')   ='],'I C   ·   A'),
 dKeys:t=>keys(t,['25 × 1000 ÷ (','√3 × 400',')   ='],'I D   ·   A'),
 polar:t=>keys(t,['CMPLX    ·    DEG','157.44254 − 116.80641 i','SHIFT    2    3    ='],'r ∠ θ'),
 capKeys:t=>keys(t,['( Ans − 9 ) ÷ (','√3 × 0.12 × 110 ÷ 1000',')   ='],'I cap   ·   A'),
 loss:t=>bars([['DC',2418.67,'W',gold],['CB',232.19,'W',sky],['BA',0,'W',dim]],t,2500),
 compareI:t=>bars([['DC · לפני',196.04,'A',gold],['DC · אחרי',172.50,'A',mint],['CB · לפני',77,'A',sky],['CB · אחרי',77,'A',sky]],t,205)
};

export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(3,regions,String.raw`
0|intro|network|D|||מה מיוחד בצרכן D?|כשמקור ההזנה נמצא בצד ימין, הצרכן ב־D מחובר ממש בנקודת ההזנה.
3.94|genIntro|network|dc|||כיצד משתנה המסלול בהזנת גנרטור?|אותו צרכן נשאר מחובר. הפעם המקור נמצא בקצה השמאלי של הקו.
8.5|puzzle|compare|drawing|||עקבו אחרי החץ שמגיע לצרכן D|באיזה מצב החץ עובר דרך C בדרך אל D?
21.4|direction|compare|drawing|||מזהים מאיזה צד מגיע ההספק|נקודת ההזנה קובעת אילו צרכנים מעמיסים כל קטע. החצים מסמנים את כיוון ההזנה.
28.1|paper|scan|prompt|||מה״ט 90624 · אביב 2025 · מועד א׳|שאלה 3, עמוד 4. רשת תלת־מופעית במתח נמוך עם גנרטור חירום.
37.8|sources|compare|drawing|||שני מקורות בזמנים שונים|במצב הרגיל הרשת מזינה דרך D. בהפסקה הגנרטור מזין דרך A.
43.6|devices|scan|bank|||סוללת הקבלים מחוברת בנקודה C|נבדוק איך חיבורה משפיע על המתח ועל הפסדי הקו.
49.9|method|compare|drawing|||איך ניגשים לשאלה?|סמנו מקור פעיל, עקבו אחרי הדרך לכל צרכן ובחרו את הקטעים עד נקודת היעד.
54.6|drawing|scan|drawing|||השרטוט המקורי|קוראים את הקו מימין לשמאל. הנקודות לפי הסדר הן D, C, B, A.
66.1|sw1|scan|mains|||מפסק הרשת SW1|מימין ל־D מצויר חיבור הרשת. לצרכן שמתחתיו יש הסתעפות משלו.
72.5|ud|scan|mains|U_D=419\,\mathrm V||מתח ההתחלה בהזנת הרשת|זהו המתח הקווי בפועל בנקודה D.
77.4|sw2|scan|bank|||מפסק הקבלים SW2|הסוללה והצרכן שב־C מחוברים בשני ענפים שונים. פתיחת המפסק מנתקת רק את הסוללה.
83.5|consumer|scan|B|||ב־B יש צרכן|הזרם מסומן מתחת לחץ שיוצא מהקו.
85.6|sw3|scan|gen|||מפסק הגנרטור SW3|הגנרטור מחובר לקצה השמאלי A דרך מפסק משלו.
90.2|lenAB|scan|ab|l_{AB}=25\,\mathrm m||הקטע הקצר ביותר|בין A ל־B יש 25 מטר.
94.1|lenBC|scan|bc|l_{BC}=53\,\mathrm m||הקטע האמצעי|אותו מרחק בשני כיווני ההזנה.
96.6|lenCD|scan|dc|l_{CD}=110\,\mathrm m||הקטע הארוך ביותר|בין C ל־D יש 110 מטר.
99.8|area|scan|area|A=70\,\mathrm{mm^2}||שטח חתך אחיד|האות A בנוסחה מציינת את שטח החתך של מוליך, ביחידות ממ״ר.
104.1|resistivity|scan|rho|||איזו התנגדות סגולית נבחר?|את ערך הנחושת מחפשים תחילה בנתוני השאלה.
109.6|rho|scan|rho|\rho=\frac{1}{58}\,\frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}||הערך שניתן במפורש|כדי לחשב התנגדות נכפיל באורך במטרים ונחלק בשטח החתך בממ״ר.
117.9|bookrho|scan|rho|\rho_{\rm question}=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}|6|ערך הייחוס והנתון בשאלה|בנוסחאון מופיע לנחושת 1 חלקי 57. בשאלה הזאת נשתמש ב־1 חלקי 58 בכל ההצבות.
132.1|reactance|scan|reactance|X_0=0.12\,\Omega/\mathrm{km}||היגב ליחידת אורך|ההיגב נתון לקילומטר. נשמור את היחידות לצורך ההצבה במפל המתח.
137.2|un|scan|nominal|U_n=0.4\cdot1000\,\mathrm V=400\,\mathrm V||איזה מתח מתאים לזרמי העומס?|נתון מתח נקוב של 0.4 קילו־וולט. נכפול באלף כדי לעבור לוולט.
144.1|actual|scan|mains|U_D=419\,\mathrm V||למה מופיע גם מתח אחר?|419 וולט הוא הערך שממנו נתחיל כשנבדוק מה המתח שנותר במורד הקו.
150.7|model|scan|nominal|U_n=400\,\mathrm V||קירוב החישוב|נחשב את זרמי הצרכנים לפי המתח הנקוב ונשמור את הגדלים והזוויות קבועים לאורך הקו.
158.3|a|scan|a|||א׳ · הזרם בכל קטע|רק מפסק הרשת SW1 סגור. סוללת הקבלים והגנרטור מנותקים.
160.8|supply|network|mains|||מתחילים בנקודה D ופונים שמאלה|תחילה נמצא את זרמי הצרכנים. בהמשך נסכם אותם לפי המסלולים בקו.
168.7|current|scan|loads||20|שתי צורות לאותה נוסחה|קוראים את כל השורה של זרם בעומס תלת־מופעי. הסימון max בנוסחאון מתייחס לעומס המרבי. כאן נציב את ההספק של כל צרכן.
177.7|active|scan|C||20|אם נתון הספק פעיל בוואט|בוחרים בשבר עם P במונה. במכנה כופלים את שורש שלוש במתח הקווי ובמקדם ההספק.
191.3|apparent|scan|D||20|אם נתון הספק מדומה בוולט־אמפר|בוחרים בשבר עם S במונה. כדי לעבור מהספק פעיל למדומה כבר חילקנו במקדם ההספק.
203.6|pf|scan|D||20|למה דרוש גם מקדם הספק ב־D?|הוא ישמש למציאת הזווית. חלוקה נוספת בו תגדיל בטעות את גודל הזרם.
206.8|complex|phasor|loads||6|מציגים זרם כווקטור|בכתיב קוטבי יש גודל וזווית. בכתיב מלבני יש רכיב ממשי אופקי ורכיב מדומה אנכי.
221.8|lag|phasor|loads|\overline I=I\angle(-\varphi^\circ)=I_a-jI_r|6|כל שלושת הצרכנים השראיים|בוחרים מתח ייחוס בזווית אפס. הזרם מפגר אחריו ולכן החץ פונה כלפי מטה.
229.8|ib|scan|B|I_B=77\,\mathrm A,\quad \cos\varphi_B=0.92||צרכן B · גודל הזרם כבר נתון|נותר למצוא את זווית הפיגור כדי שנוכל לחבר את הזרם לזרמים אחרים.
238.9|deg|cosB|B|2|6|מחשבון · מתחילים במעלות|בוחרים DEG ולוחצים SHIFT ואז COS. מקלידים 0.92, סוגרים סוגריים ולוחצים שווה.
247.6|bdeg|phasor|B|\varphi_B=\cos^{-1}(0.92)\approx23.07392^\circ|6|זווית הפיגור של B|זווית הזרם היא מינוס 23.07392 מעלות. שומרים במחשבון את הערך המלא.
250.5|bsub|phasor|B|\overline I_B\approx77\cdot0.92-j77\sin(23.07392^\circ)|6|מפרקים את הזרם לרכיבים|כופלים את גודל הזרם בקוסינוס ובסינוס ומציבים מינוס לפני הרכיב המדומה.
254.8|brect|phasor|B|\overline I_B\approx70.8400-j30.1777\,\mathrm A|6|זרם B בכתיב מלבני|דיוק בקריינות • 30.17 הוא ערך קטום. בעיגול לשתי ספרות אחרי הנקודה מתקבל 30.18.
261.4|ic|scan|C|P_C=60\,\mathrm{kW},\quad\cos\varphi_C=0.707||צרכן C · נתון הספק פעיל|נשתמש במקדם ההספק למציאת גודל הזרם וגם למציאת הזווית.
269.5|icRule|scan|C|3|20|בוחרים בשבר הראשון|ההספק הפעיל במונה ומקדם ההספק במכנה.
272.8|watts|scan|C|P_C=60\cdot1000=60\,000\,\mathrm W||ממירים קילוואט לוואט|הספק בוואט ומתח בוולט יתנו זרם באמפר.
277.7|icSub|cKeys|C|I_C=\frac{60\cdot1000}{\sqrt3\cdot400\cdot0.707}|20|מציבים את כל גורמי המכנה|פותחים סוגריים אחרי סימן החילוק וסוגרים אותם אחרי מקדם ההספק.
287.2|icAnswer|scan|C|4|20|גודל הזרם בצרכן C|שומרים את התוצאה במחשבון. נזדקק לה כדי לפצל את הזרם לרכיבים.
290.4|icAngle|cosC|C|\varphi_C=\cos^{-1}(0.707)|6|שוב משתמשים בקוסינוס הפוך|מקלידים 0.707 במצב מעלות.
294.1|cdeg|phasor|C|\varphi_C\approx45.00865^\circ|6|כמעט 45 מעלות|דיוק בקריינות • ההפרש הקטן מ־45° מסביר מדוע הרכיבים קרובים אך שונים.
297.3|csub|phasor|C|\begin{aligned}\overline I_C&\approx122.49298\cdot0.707\\&{}-j122.49298\cdot\sin(45.00865^\circ)\end{aligned}|6|מחשבים כל רכיב בנפרד|הסינוס מעט גדול מהקוסינוס. לכן גודל הרכיב המדומה מעט גדול מהרכיב הממשי.
301.9|crect|phasor|C|\overline I_C\approx86.60254-j86.62870\,\mathrm A|6|זרם C בכתיב מלבני|דיוק בקריינות • גודל הרכיב המדומה מתעגל ל־86.63 אמפר. ממשיכים עם הערך השמור.
307.3|id|scan|D|S_D=25\,\mathrm{kVA},\quad\cos\varphi_D=0.94||צרכן D · נתון הספק מדומה|כופלים באלף כדי לעבור מקילו־וולט־אמפר לוולט־אמפר.
314.4|idRule|scan|D|S_D=25\cdot1000=25\,000\,\mathrm{VA}|20|בוחרים בשבר השני|מקדם ההספק ייכנס רק לזווית.
317.9|idSub|dKeys|D|I_D=\frac{25\cdot1000}{\sqrt3\cdot400}|20|כל המכנה בתוך הסוגריים|מקלידים 25 אלף ומחלקים במכפלה של שורש שלוש ב־400.
323.1|idAnswer|scan|D|5|20|שומרים גם את זרם D|נשתמש בו כשנגיע להזנה מגנרטור בסעיף ד׳.
326.1|drect|phasor|D|\begin{gathered}\varphi_D=\cos^{-1}(0.94)\approx19.94844^\circ\\\overline I_D=I_D\cdot0.94-jI_D\sin\varphi_D\\\approx33.91933-j12.31107\,\mathrm A\end{gathered}|6|השלמה למסך · הזווית של D|מפרקים לפי אותה שיטה לפני חיבור זרמי הקטעים.
329.2|ba|network|ab|I_{BA}=0\,\mathrm A||בקטע BA אין זרם|SW3 פתוח ואין צרכן בנקודה A. אותו אפס מתקבל בשני כיווני הסימון.
333.3|cb|network|bc|\overline I_{CB}=\overline I_B\approx77\angle(-23.07^\circ)\,\mathrm A||בקטע CB יש צרכן אחד|בכיוון מ־C ל־B עוברים כל 77 האמפר של צרכן B.
336.3|dc|network|dc|6||את מי מזין הקטע DC?|הצרכנים B ו־C מקבלים הזנה דרך הקטע הארוך.
340.5|local|network|D|||הצרכן ב־D מסתעף בנקודת ההזנה|עקבו אחרי החץ הצהוב. הזרם לצרכן המקומי אינו עובר בקטע DC.
349.1|add|phasor|loads|6:7|6|מחברים את שני הווקטורים|מצמידים את תחילת הווקטור של C לקצה של B. האות i במחשבון ממלאת את תפקיד j בחשמל.
355.8|activeWork|phasor|dc|I_{a,DC}\approx70.84+86.60254\ \mathrm A|6|ההיטלים על הציר הממשי|מחברים את הרכיב הממשי של B לרכיב הממשי של C.
360.6|activeSum|phasor|dc|I_{a,DC}\approx70.84+86.60254\approx157.44254\,\mathrm A|6|מחברים את הרכיבים הממשיים|שני החצים האופקיים מצביעים ימינה. סכום ההיטלים הוא הזרם הפעיל.
363.7|reactSum|phasor|dc|\operatorname{Im}(\overline I_{DC})\approx-30.17771-86.62870|6|שני הרכיבים המדומים שליליים|שני החצים האנכיים פונים למטה ולכן הגדלים מצטברים.
370.4|joint|phasor|dc|8|6|הזרם המרוכב בקטע DC|דיוק בקריינות • גודל הרכיב המדומה הוא 116.8064 אמפר בקירוב. בעיגול לשתי ספרות מתקבל 116.81.
373|polar|polar|dc|\lvert\overline I_{DC}\rvert\approx\sqrt{157.44254^2+(-116.80641)^2}||חוזרים לגודל ולזווית|במחשבון fx‑991ES PLUS במצב מרוכב בוחרים SHIFT ואז 2 ואז 3 לפני השוויון. במחשבון אחר חפשו את הכתיב הקוטבי.
379.7|tan|phasor|dc|\theta_{DC}\approx\tan^{-1}\!\left(\frac{-116.80641}{157.44254}\right)||אפשר גם בטנגנס הפוך|במעלות, לוחצים SHIFT ואז TAN על היחס בין הרכיב המדומה לממשי.
382.4|mag|phasor|dc|\lvert\overline I_{DC}\rvert\approx196.04\,\mathrm A||זהו אורך החץ השקול|הגודל התקבל משורש סכום הריבועים.
386.2|theta|phasor|dc|\overline I_{DC}\approx196.04\angle(-36.57^\circ)\,\mathrm A|6|התוצאה ברביע הרביעי|הרכיב הממשי חיובי והמדומה שלילי, לכן גם הזווית שלילית.
390.9|currents|network|lengths|\begin{gathered}\overline I_{DC}\approx196.04\angle(-36.57^\circ)\,\mathrm A\\\overline I_{CB}\approx77\angle(-23.07^\circ)\,\mathrm A\\I_{BA}=0\,\mathrm A\end{gathered}||תשובת סעיף א׳|הזרם הגדול ביותר עובר בקטע הארוך ביותר. נבדוק את המתח שמגיע ל־C בקצה הקטע.
397.5|b|network|bank|||ב׳ · מחברים את סוללת הקבלים|SW1 ו־SW2 סגורים. סוללת הקבלים מחוברת בצד C של הקטע DC.
403.2|target|scan|b|U_C\ge410\,\mathrm V||מה דורשים בנקודה C?|צריך למצוא הספק קיבולי שיבטיח מתח קווי של לפחות 410 וולט.
406.8|before|network|dc||6|מה היה המתח לפני החיבור?|חוזרים לרגע למצב שבו רק הרשת פעילה. בין D ל־C יש קטע אחד.
410.3|full|network|dc||7|מפל מתח בוולטים לפי זרמי קטעים|בוחרים בטבלה העליונה את השורה של רשת תלת־פאזית וזרמי קטעים. מחברים את העמודה הפעילה והעמודה ההיגבית.
415.5|dropA|phasor|dc||7|הרכיב הפעיל של המפל|A במכנה הוא שטח החתך. כופלים את המקדם בסכום המכפלות של הרכיב הממשי בכל קטע באורך שלו.
424.9|oneA|network|dc|\sum_{i=1}^n I_{ai}l_i=I_{a,DC}\cdot l_{DC}|7|כאן יש מכפלה אחת|בקטע שלפני נקודת היעד משתמשים בזרם הפעיל של B ושל C יחד.
429|dropR|phasor|dc||7|הרכיב ההיגבי של המפל|בטבלה קוראים את העמודה השמאלית. המקדם כולל את ההיגב לקילומטר וחלוקה באלף.
437.9|oneR|network|dc|\sum_{i=1}^n I_{ri}l_i=I_{r,DC}\cdot l_{DC}|7|מכפילים את הרכיב העיוור באורך|גם כאן יש קטע אחד עד נקודת היעד.
441.6|km|scan|reactance|1\,\mathrm{km}=1000\,\mathrm m|7|מניין מגיע האלף במכנה?|ההיגב נתון לכל קילומטר. האורך בשורת זרמי הקטעים נמדד במטרים.
449.6|convert|scan|dc|X_{DC}=\frac{0.12\cdot110}{1000}=0.0132\,\Omega|7|יחידות זהות בשני צדי השבר|110 מטר הם 0.110 ק״מ. מחלקים באלף פעם אחת בלבד.
455.2|sign|phasor|dc|\overline I_{DC}\approx157.44254-j116.80641\,\mathrm A|7|איך מינוס בזרם הופך לפלוס במפל?|קוראים את ההערה בתחתית עמוד 7. במפל משתמשים בסימן ההפוך לרכיב המדומה.
464.3|positive|phasor|dc|I_{r,DC}\approx-(-116.80641)=116.80641\,\mathrm A|7|זרם מפגר מגדיל את נפילת המתח|כשהעומס השראי שני המפלים חיוביים. אם הזרם נטו יקדים את המתח, תרומתו ההיגבית תהיה שלילית.
476.1|subA|network|dc|\Delta U_a\approx\frac{\sqrt3\cdot(1/58)}{70}\cdot(157.44254\cdot110)|7|מציבים את הרכיב הפעיל|החתך אחיד, 70 ממ״ר. האורך 110 מטר. במחשבון מתקבלים כ־7.38838 וולט.
479.7|subR|network|dc|\Delta U_r\approx\frac{\sqrt3\cdot0.12}{1000}\cdot(116.80641\cdot110)|7|מציבים את הרכיב ההיגבי|הסימן כבר הוחלף. מתקבלים כ־2.67055 וולט.
482|sumDrop|network|dc|\Delta U\approx7.38838+2.67055\ \mathrm V|7|מחברים את הערכים השמורים|הערכים המוצגים עוגלו לקריאה. השאירו את כל הספרות במחשבון.
486.1|totalDrop|voltage|dc|14|7|דיוק בקריינות · המפל לפני הפיצוי|10.05 וולט הוא ערך קטום. המפל כ־10.05894 וולט, או 10.06 וולט בשתי ספרות עשרוניות.
489.8|ucSub|voltage|mains|U_C=U_D-\Delta U\approx419-10.05894\ \mathrm V||מתחילים בצד D|המתח ב־C נמוך ממתח ההתחלה בשיעור המפל.
493.9|uc|voltage|b|U_C\approx419-10.05894=408.94106\,\mathrm V||המתח בנקודה C נמוך מהדרישה|יוצאים מ־419 וולט ומחסירים את המפל. הקו המקווקו מסמן את הסף 410 וולט.
500.3|allow|voltage|b|9||כמה מותר לאבד לאורך הקו?|מותר מפל של 9 וולט לכל היותר. צריך לצמצם את המפל בכ־1.05894 וולט.
504.1|comp|phasor|bank|\overline I'_{DC}=\overline I_{DC}+jI_{\rm cap}|6|הקבל מספק זרם מקדים|החץ העולה מקצר את הרכיב המדומה השלילי. הרכיב הממשי נשמר.
511|capEq|network|b|\begin{aligned}9&\approx\frac{\sqrt3\cdot(1/58)}{70}(157.44254\cdot110)\\&+\frac{\sqrt3\cdot0.12}{1000}(116.80641-I_{\rm cap})\cdot110\end{aligned}|7|בגבול הדרישה המפל הוא 9 וולט|מציבים את שני הרכיבים במלואם. זרם הסוללה מופחת רק מהרכיב המפגר.
515.6|capDelta|network|bank|\begin{gathered}9=\Delta U_{\rm old}-\frac{\sqrt3\cdot0.12}{1000}\cdot110\cdot I_{\rm cap}\\\Delta U_{\rm old}-9=\frac{\sqrt3\cdot0.12\cdot110}{1000}I_{\rm cap}\end{gathered}|7|פותחים סוגריים ומעבירים אגפים|שתי המכפלות המקוריות יחד הן המפל הישן. ההפרש בין המפל הישן לחדש נובע מזרם הקבל.
520.8|isolate|capKeys|dc|I_{\rm cap}=\frac{\Delta U_{\rm old}-9}{\sqrt3\cdot0.12\cdot110/1000}|7|מחלקים במקדם של זרם הקבל|המונה הוא ההפרש בין המפלים. שומרים את כל המכפלה שלמטה בתוך סוגריים.
523|capSub|capKeys|dc|I_{\rm cap}\approx\frac{10.058936-9}{\sqrt3\cdot0.12\cdot110/1000}|7|במחשבון משתמשים במפל השמור|אם המפל הישן הוא התוצאה האחרונה אפשר להשתמש ב־Ans.
527.1|capI|network|bank|17|7|זרם הסוללה המזערי|דיוק בקריינות • 46.31 הוא ערך קטום. החישוב נותן כ־46.3164 אמפר. נשמור את כל הספרות כדי לעמוד בסף.
530.3|capQ|network|bank||16|מבקשים הספק של סוללת הקבלים|הנוסחה המתאימה מופיעה תחת ״זרם בקבל״. כאן הסימון בנוסחאון מתייחס לזרם הסוללה, בנפרד מזרם הצרכן ב־C.
535.8|capMul|network|bank|18|16|מבודדים את ההספק התגובתי|כופלים את שני אגפי הנוסחה בשורש שלוש ובמתח הקווי. גם כאן נשתמש במתח הנקוב.
540|capVA|network|bank|Q_c\approx46.31642\cdot\sqrt3\cdot400\ \mathrm{var}|16|מציבים אמפר וּוולט|התוצאה מתקבלת בוואר. להמרה לקילוואר נחלק באלף.
545.8|capResult|network|bank|\begin{gathered}Q_c\approx32\,088.96\,\mathrm{var}\\\frac{32\,088.96}{1000}\,\mathrm{kvar}\approx32.089\,\mathrm{kvar}\end{gathered}|16|תשובת סעיף ב׳ · כ־32.09 קילוואר|זהו ההספק הדרוש לפי קירוב זרמים קבועים במתח נקוב של 400 וולט.
552.9|capcheck|phasor|dc|I'_{r,DC}\approx116.80641-46.31642=70.48999\,\mathrm A|7|בדיקה · כמה נשאר אחרי הפיצוי?|מחסירים את זרם הקבל מגודל הזרם המפגר ומחזירים את התוצאה לשורת מפל המתח.
557.3|check|voltage|b|\begin{aligned}\Delta U'&\approx7.38838+\frac{\sqrt3\cdot0.12}{1000}(70.48999\cdot110)\\&\approx9\,\mathrm V\\U_C&\approx419-9=410\,\mathrm V\end{aligned}|7|המתח מגיע לסף הנדרש|המפל הפעיל נשמר והמפל ההיגבי קטן לכ־1.61162 וולט.
562.4|c|scan|c|||ג׳ · הפסדי הספק בקו|SW1 ו־SW2 נשארים סגורים. נחשב את החימום בכבלי הרשת כאשר הסוללה מחוברת.
570.9|capPath|network|bank|20|6|באיזה קטע השתנה הזרם?|סוללת הקבלים ב־C מקטינה את הזרם הנמשך מהרשת בקטע DC.
575.4|new|phasor|dc|21:22|6|מחברים את זרם הקבל עם הסימן שלו|הזרם החדש הוא סכום מרוכב. הקבל מצמצם את רכיב הפיגור שמגיע מהרשת.
579.2|capCB|network|bc|I_{CB}=77\,\mathrm A||בקטע CB אין שינוי|הזרם לצרכן B ממשיך לזרום מנקודת C שמאלה. גם זרם BA נשאר אפס.
582.2|heat|network|c||9|כיצד מחשבים הספק שהופך לחום?|בראש העמוד מופיעה הנוסחה לקטע יחיד. שלוש מייצג את שלושת מוליכי המופעים.
586.6|capLoss|network|lengths||9|בטבלת הפסדי ההספק בוחרים זרמי קטעים|לכל קטע מעלים את גודל הזרם בריבוע וכופלים באורך. מחברים את המכפלות ומכפילים במקדם המשותף.
595.5|normCalc|phasor|dc|\lvert\overline I'_{DC}\rvert\approx\sqrt{157.44254^2+(-70.48999)^2}|6|מרכיבי הזרם לגודל הזרם|את הערך שמצאנו בכתיב מלבני ממירים לגודל הווקטור אחרי הפיצוי.
598.6|norm|phasor|dc|\begin{aligned}\lvert\overline I'_{DC}\rvert&\approx\sqrt{157.44254^2+(-70.48999)^2}\\&\approx172.502\,\mathrm A\end{aligned}|6|גודל הזרם החדש ב־DC|זהו גודל הווקטור אחרי הפיצוי. לחישוב החימום משתמשים בריבוע הגודל.
603|capDC|network|dc|\Delta P_{DC}\approx\frac{3\cdot(1/58)}{70}\cdot172.50215^2\cdot110|9|מכפלת הזרם בריבוע באורך DC|האורך 110 מטר. נוסיף את המכפלות של שני הקטעים האחרים לפני שנעגל.
607.3|capTerms|network|lengths|\begin{aligned}\Delta P&\approx\frac{3\cdot(1/58)}{70}\big(172.50215^2\cdot110\\&\qquad{}+77^2\cdot53+0^2\cdot25\big)\end{aligned}|9|מוסיפים את CB ואת BA|ב־CB עובר זרם של 77 אמפר לאורך 53 מטר. בקטע BA האורך 25 מטר והזרם אפס.
613.6|power|loss|c|25|9|מחברים את ההפסדים בוואט|בקטע DC מתקבלים כ־2,418.67 ואט, ב־CB כ־232.19 ואט וב־BA אפס. הסכום מתעגל ל־2,651 ואט.
616.8|powerKW|loss|c|\Delta P\approx\frac{2650.86658}{1000}\,\mathrm{kW}\approx2.651\,\mathrm{kW}|9|תשובת סעיף ג׳ · רוב החימום ב־DC|הזרם בקטע הזה גדול יותר והוא גם ארוך יותר. לכן סביר שהפסדיו גבוהים יותר.
622.3|d|scan|d|||ד׳ · מתח הגנרטור בהזנה חלופית|מפסק הרשת SW1 ומפסק הקבלים SW2 פתוחים. כעת נבחן הזנה רק מגנרטור החירום.
628.3|genStart|network|gen|||המקור עובר לנקודה A|רק SW3 סגור. כל שלושת הצרכנים מחוברים וכיוון ההזנה התהפך.
633|genTarget|network|d|U_C\ge410\,\mathrm V||היעד נשאר בנקודה C|מתחילים מהמתח המזערי הרצוי ב־C ומחפשים איזה מתח דרוש בהדקי הגנרטור ב־A.
639.6|genD|network|D|||האם הקטע CD נכלל בחישוב?|צרכן D מקבל הזנה מהגנרטור. זרמו עובר בקטעים AB, BC וגם CD.
650.1|genStop|network|dc|||עד היכן מודדים את המפל?|החץ הירוק מסתיים ב־C. הקטע CD ממשיך מעבר לנקודת היעד.
655.1|genUntil|network|d|\Delta U_{AC}=\Delta U_{AB}+\Delta U_{BC}||הזרם של D כן נכלל|הזרם לצרכן D מעמיס את שני הקטעים בדרך ל־C. לכן הוא משתתף במפל בכל אחד מהם.
663.1|genLast|network|dc|U_D=U_C-\Delta U_{CD}||המפל האחרון משפיע על D|במודל הזרמים הקבועים, אם היינו מחפשים את המתח ב־D היינו ממשיכים עוד 110 מטר.
674.6|genSave|network|D|\begin{gathered}\overline I_D=\frac{25\cdot1000}{\sqrt3\cdot400}\angle(-\cos^{-1}0.94)\\\approx33.91933-j12.31107\,\mathrm A\end{gathered}|6|שולפים את הזרמים מסעיף א׳|הסוללה מנותקת. חוזרים לזרמי הצרכנים המקוריים, כולל הרכיב המדומה של D.
677.8|genAB|network|ab|26||בקטע הראשון עוברים שלושתם|זרם B, זרם C וזרם D יוצאים יחד מהגנרטור.
682.2|genAdd|network|ab|\begin{aligned}\overline I_{AB}&\approx(70.84-j30.17771)\\&{}+(86.60254-j86.62870)\\&{}+(33.91933-j12.31107)\end{aligned}|6|מחברים לפי רכיבים|סוכמים שלושה רכיבים ממשיים ושלושה רכיבים מדומים. כל הזרמים נמדדים באמפר.
685.9|genFirst|network|ab|\overline I_{AB}\approx191.36187-j129.11748\,\mathrm A|6|זרם AB|דיוק בקריינות • גודל הרכיב המדומה הוא כ־129.11748 אמפר. בעיגול לשתי ספרות מתקבל 129.12.
692.3|genBC|network|bc|27||בקטע השני נשארים C ו־D|אחרי ההסתעפות של B נחבר רק את הזרמים של שני הצרכנים הנותרים.
695.8|genPair|network|bc|\begin{aligned}\overline I_{BC}&\approx(86.60254-j86.62870)\\&{}+(33.91933-j12.31107)\end{aligned}|6|מחברים את שני הזרמים|אפשר לבדוק בחיסור זרם B מהזרם המרוכב של הקטע AB.
698.7|genSecond|network|bc|\overline I_{BC}\approx120.52187-j98.93977\,\mathrm A|6|זרם BC|דיוק בקריינות • גודל הרכיב המדומה מתעגל ל־98.94 אמפר. את ההצבה מבצעים לפני העיגול.
705.3|genDrop|network|d||7|חוזרים לשורת זרמי קטעים|כעת יש שתי מכפלות בכל סכום. האורכים עד C הם 25 ו־53 מטר.
708.1|genA|network|ab|\begin{aligned}\Delta U_a&\approx\frac{\sqrt3\cdot(1/58)}{70}\big(191.36187\cdot25\\&\qquad{}+120.52187\cdot53\big)\\&\approx4.76600\,\mathrm V\end{aligned}|7|מפל פעיל עד C|כופלים כל רכיב ממשי באורך הקטע המתאים לו. שומרים את הסכום.
710.3|genR|network|bc|\begin{aligned}\Delta U_r&\approx\frac{\sqrt3\cdot0.12}{1000}\big(129.11748\cdot25\\&\qquad{}+98.93977\cdot53\big)\\&\approx1.76082\,\mathrm V\end{aligned}|7|מפל היגבי עד C|שוב מחליפים את סימן הרכיבים המדומים. האורך במטרים וההיגב לקילומטר.
714.7|both|reverse|d|\Delta U_{AC}\approx4.76600+1.76082=6.52682\,\mathrm V|7|דיוק בקריינות · כ־6.53 וולט|6.52 וולט הוא ערך קטום. בפתרון המלא מקבצים לפי הקטעים AB ו־BC ומקבלים אותו מפל כולל.
719.2|back|reverse|d|31||מהיעד חזרה למקור|כדי להגיע למתח הרצוי ב־C, הגנרטור צריך לספק גם את המתח שאבד בדרך.
726.4|raise|reverse|d|U_{A,\min}\approx410+6.52682\ \mathrm V||מוסיפים את המפל למתח המבוקש|מציבים 410 וולט ומוסיפים את המפל ששמרנו במחשבון, לפני העיגול.
734.8|head|reverse|d|32||תשובת סעיף ד׳ · מתח קווי מזערי|בפירוק לפי קטעים נופלים כ־2.712 וולט ב־AB וכ־3.815 ב־BC. החסרתם מ־416.53 וולט מחזירה כ־410 וולט.
740.2|setting|reverse|d|\lceil416.52682\rceil=417\,\mathrm V||השלמה · אם מכוונים בוולטים שלמים|מעגלים כלפי מעלה כדי לעמוד בדרישת המינימום.
744.8|e|scan|e||rule|ה׳ · דרישות בדיקה לגנרטור החירום|מזהים מה מבקשים לבדוק, מי בודק ובאיזה מועד. התשובה לפי נוסח ספר הבחינה.
749.4|book|network|gen||rule|פותחים את תקנה 26 בספר הבחינה|תקנות החשמל, התקנת גנרטורים למתח נמוך. מתחילים בתחתית עמ׳ 314 וממשיכים בראש עמ׳ 315.
759.4|who|scan|e||rule|מי בודק ומתי?|הגנרטור נועד לאספקה חלופית. נבדוק גם את תקנת המשנה המתייחסת ללוח החיבורים.
763.2|tester|inspections|gen||rule|מי מוסמך לבדוק את הגנרטור?|תקנה 26(א) מתייחסת לחשמלאי־בודק בעל רישיון מתאים.
767.2|first|inspections|gen||rule|בדיקה ראשונה|חשמלאי־בודק בעל רישיון מתאים בודק את הגנרטור לפני הפעלתו הראשונה.
769.4|changes|inspections|gen||rule|תיקון לקריינות · לאחר ביצוע שינויים|המילה ״יסודיים״ שנשמעת בהקלטה אינה מופיעה בתקנה 26(א) שבספר. נדרשת גם בדיקה לפחות אחת לחמש שנים.
773.5|also|inspections|e||rule|האם אפשר לעצור בעמוד 314?|המשיכו לתקנה 26(ב) בראש העמוד הבא. שימו לב למילה ״גם״.
778.7|panel|inspections|e||rule|תקנה 26(ב) · בדיקה נוספת של לוח החיבורים|באספקה חלופית חלקית או מלאה, גם חברת החשמל בעלת הרשת בודקת את לוח החיבורים לפני ההפעלה הראשונה.
786.9|genIsolation|network|mains||rule|מדוע ההפרדה בין המקורות חשובה?|עקבו אחרי המפסק הפתוח SW1. ההפרדה מונעת הזנה חוזרת מהגנרטור אל רשת מנותקת.
794.5|why|inspections|e||rule|שתי בדיקות נפרדות|בתשובה לבחינה ציינו מי בודק את הגנרטור בכל אחד משלושת המועדים ומי בודק בנוסף את לוח החיבורים.
797.5|summary|compare|drawing|||סיכום · עקבו מהמקור אל הצרכן|בהזנת רשת הזרם לצרכן D מסתעף מיד. בהזנת גנרטור הוא עובר דרך C ולכן משפיע על המתח בה.
803.2|capQuestion|network|bank|||מדוע ההפסדים בקטע CB נשארו קבועים?|חזרנו להזנת רשת עם קבלים. נסו לזהות איזה זרם זורם מ־C אל B לפני הקיזוז ואחריו.
819.5|capCBend|network|bc|I_{CB}=I_B=77\,\mathrm A||הזרם בקטע CB שייך לצרכן B|בהזנה מימין הקבל מחובר לפני הקטע. הזרם לצרכן B נשאר קבוע בקירוב שלנו.
824.0|endLoss|compareI|bc|\Delta P_{CB}=\frac{3\cdot(1/58)}{70}\cdot77^2\cdot53\approx232.19\,\mathrm W|9|רק הזרם ב־DC קטן|בקטע CB נשארו אותו זרם, אותו אורך ואותו חתך. לכן גם הפסד ההספק נשאר זהה.
836.6|end|compareI|drawing|||מיקום הקבל קובע היכן יקטן החימום|בכל מצב עקבו אחרי הדרך מהמקור עד נקודת חיבור הסוללה. לאורך הדרך הזאת קטן הזרם במקרה שלנו.
846.6|review|compare|drawing|||מה בודקים תחילה בשאלה דומה?|איזה מפסק סגור, איזה מקור פעיל, מי מוזן דרך כל קטע ועד איזו נקודה מחשבים את המפל.
`,[
 'בהזנת רשת עוברים ב־DC כ־196.04 אמפר בזווית מינוס 36.57°, ב־CB עוברים 77 אמפר בזווית מינוס 23.07°, וב־BA אין זרם.',
 'סוללה של כ־32.09 קילוואר ב־400 וולט מצמצמת את המפל ל־9 וולט.',
 'הפסדי הקו אחרי הקיזוז הם כ־2.651 קילוואט.',
 'נדרשים כ־416.53 וולט בהדקי הגנרטור, או 417 וולט בכיוון שלם.',
 'תקנה 26 בעמ׳ 314–315 בספר הבחינה מבדילה בין בדיקת הגנרטור לבדיקה הנוספת של לוח החיבורים.'
],{
 model:['לפי איזה מתח מחשבים את זרמי העומס?','419 וולט','400 וולט','משתמשים במתח הנקוב. 419 וולט הוא המתח בפועל בתחילת הקו.',1],
 local:['האם זרם הצרכן D עובר ב־DC כשהרשת מזינה?','לא','כן','הצרכן ב־D מסתעף לפני הקטע.'],
 km:['כמה קילומטרים הם 110 מטר?','1.1','0.11','מחלקים את האורך במטרים באלף.',1],
 capCB:['לאיזה קטע זורמים אותם 77 אמפר גם אחרי הקיזוז?','CB','DC','הסוללה בענף נפרד בנקודה C, לפני הקטע אל B.'],
 genStop:['מה נשמיט מחישוב המפל עד C?','את אורך CD','את זרם הצרכן D','זרם D עובר גם בשני הקטעים שקודמים ל־C.'],
 also:['היכן נמצא המשך תקנה 26?','עמ׳ 314','עמ׳ 315','תקנת משנה (ב) נמצאת בראש העמוד הבא.',1],
 capQuestion:['איזה גודל בקטע CB נשאר קבוע?','הזרם לצרכן B','זרם הסוללה','במודל הזה זרם העומס של B קבוע.']
},art,{rule});
