import {build,keys,box,dot,path,line,text,flow,arrow,vec,ground,lerp,sky,mint,gold,pale,pink,dim,bars} from './board.mjs';

const regions={
 title:[736,13,74,27],freq:[523,40,94,29],neutral:[15,36,517,35],prose:[21,39,790,64],voltage:[584,144,227,32],
 density:[345,102,460,39],drawing:[43,177,723,474],tx:[95,180,151,103],delta:[140,246,66,35],A:[253,346,66,73],
 route:[248,295,519,214],sw1:[305,365,60,68],sw2:[649,365,63,68],coil:[53,427,183,219],length:[445,331,114,47],
 a:[23,695,787,65],meter:[72,698,349,35],b:[76,758,733,32],c:[8,791,805,60],d:[15,850,795,61],pct:[605,878,91,31]
};
const has=(id,s)=>s.split(' ').includes(id);
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="5"/>';
const coil=(x,y)=>path('M'+x+' '+y+'v12'+('a12 12 0 0 1 0 24').repeat(3)+'v19',gold,5)+ground(x,y+103);
function feed(t,id){
 const diagram=has(id,'tour from rating point buses issue'),meter=has(id,'measure target ask origin summary'),c=diagram?dim:mint;
 let s=text(360,39,diagram?'באיור המקור שני המתגים פתוחים':'מצב המדידה לפי סעיף א׳',pale,27)
  +circle(69,174,43,sky)+circle(115,174,43,sky)+text(94,101,'T1',sky,25)
  +path('M158 174H225M211 116V229M552 116V229M552 174H575M630 174H692',dim)
  +flow('M158 174H225',t,sky)+dot(181,174,gold,8)+text(181,143,'A',gold,25)
  +text(212,265,'BB1',pale,24)+text(552,265,'BB2',pale,24);
 for(const x of [225,575]){
  const on=x===225&&!diagram;
  s+=line(x,174,x+55,on?174:135,on?mint:pink)+dot(x,174,pale,6)+dot(x+55,174,pale,6)+text(x+31,110,x===225?'SW1':'SW2',on?mint:pink,24);
 }
 s+=diagram?line(280,174,552,174,dim):flow('M280 174H552',t,mint);
 s+=text(416,140,has(id,'answerA summary')?'197.30 km':'ℓ = ?',pale,26);
 if(!diagram)for(const x of [345,421,497]){
  const col=Math.sin(t*4)>0?mint:sky;
  s+=dot(x,174,c,6)+path('M'+x+' 174V277m-22 0h44m-44 15h44m-22 0v54',col,4)+ground(x,346);
 }
 return s+(meter?text(177,336,'3 MVAr',gold,31):'')+text(361,415,diagram?'המצב לחישוב נקבע במלל':'הקו מחובר למקור והעומס מנותק',pale,25);
}
function windings(t,id){
 const n=has(id,'neutral auxiliary assume');
 let s=text(174,57,'משולש · d',pink,31)+path('M174 99L46 304H302Z',pink)
   +text(174,374,'אין נקודת אפס',pink,25)+line(353,59,353,383,dim,2);
 if(n)s+=text(530,57,'נקודת אפס זמינה',mint,27)+path('M527 98V222L408 288M527 222L648 288',sky,5)
  +dot(527,222,mint,10)+text(560,212,'N',mint,26)+line(527,222,527,293,gold)+coil(527,293)
  +dot(527,222,'#59efd238',21+7*Math.sin(3*t));
 else s+=text(531,95,'Yd1',gold,41)+text(531,180,'ראשוני · כוכב',sky,28)+text(531,237,'משני · משולש',pink,28)
  +line(407,263,407+247*lerp(t),263,pink,4)+text(531,342,'צד 22 קילו־וולט',pale,26);
 return s;
}
function field(t,id){
 const d=Math.sin(3*t),n=has(id,'length base perKm divide result')?5:3;
 let s=text(360,42,'מוליך של מופע אחד',sky,28)+line(57,86,663,86,sky,13)+line(57,324,663,324,gold,13)
  +text(360,394,'אדמה',gold,27)+ground(632,343);
 for(let i=0;i<n;i++){
  const x=98+i*524/(n-1);
  s+=path('M'+x+' 86V194m-38 0h76m-76 23h76m-38 0V324',pale,5)
   +text(x+26,169,d>=0?'+':'−',mint,32)+text(x+26,268,d>=0?'−':'+',mint,32)
   +dot(x,135+37*d,mint,9);
 }
 return s;
}
function triangle(t,id){
 const phi=id==='phaseV';
 return arrow(357,208,357,39,sky,t)+arrow(357,208,211,292,mint,t)+arrow(357,208,503,292,pink,t)
  +arrow(211,292,357,39,gold,t,.6)+text(397,52,'L1',sky,25)+text(169,301,'L2',mint,25)+text(546,301,'L3',pink,25)
  +text(146,149,'22 kV',gold,31)+text(504,152,phi?'12.70 kV':'Uph',sky,29)
  +text(359,391,'צהוב · מתח שלוב בין שני מופעים',pale,25);
}
function circuit(t,id){
 const fault=has(id,'direct l3 healthy increase currentH factor faultI component only depends return angle currentDir review reactance inverse smaller'),
     shorted=fault?pink:sky;
 let s=path('M79 79V246M79 246V275',sky,5)+dot(79,163,gold)+text(45,170,'N',gold,26)+coil(79,275)
  +text(42,335,'L',gold,26);
 for(let i=0;i<3;i++){
  const y=79+83*i,x=275+128*i,c=i===2?shorted:sky;
  s+=path('M79 '+y+'h28'+('a12 12 0 0 1 24 0').repeat(3)+'H671',c,5)
    +text(142,y-27,'L'+(i+1),c,25)+dot(x,y,c,7);
  const live=i!==2||!fault,col=live?mint:dim;
  s+=path('M'+x+' '+y+'V311m-24 0h48m-48 14h48m-24 0v53',col,4)+ground(x,378);
  if(live)s+=dot(x,280+18*Math.sin(3*t+i*2*Math.PI/3),mint,7);
  if(fault)s+=text(x,422,i===2?'0 V':'22 kV',col,21);
 }
 if(fault)s+=flow('M649 245V378',t,pink)+ground(649,378)+dot(649,245,pink,8)+arrow(649,266,649,348,gold,t)+text(604,315,'If',gold,24);
 return s;
}
function balanced(t,id){
 let s='';
 for(const [i,deg] of [90,-30,210].entries()){
  const c=[sky,mint,pink][i];
  s+=vec(223,198,157,deg,c,t,.4*i)+text(556,92+i*84,'IC'+(i+1),c,30);
 }
 return s+dot(223,198,pale,7)+text(360,390,id==='routine'?'78.73 A · לכל מופע':'הפרש זוויות של 120°',pale,29);
}
function addition(t,id){
 const dx=240,dy=dx/Math.sqrt(3),y=215,x=110;
 const projected=has(id,'cancel projections arithmetic verify');
 let s=line(47,y,675,y,dim,3)+arrow(x,y,x+dx,y-dy,sky,t,0,6)+arrow(x,y,x+dx,y+dy,mint,t,.35,6)
  +text(x+dx,47,'136.36 A',sky,26)+text(x+dx,401,'136.36 A',mint,26)
  +text(245,190,'+30°',sky,24)+text(245,260,'−30°',mint,24);
 if(projected)s+=arrow(x+dx,y-dy,x+dx,y,sky,t,.4,4)+arrow(x+dx,y+dy,x+dx,y,mint,t,.4,4)
  +path('M350 '+(y-dy)+'L590 215L350 '+(y+dy),dim,3,'stroke-dasharray="7 8"');
 if(has(id,'projections arithmetic verify'))s+=arrow(x,y,x+2*dx,y,gold,t,1)+text(602,126,'236.19 A',gold,28);
 return s;
}
// The reference is U_EN. Currents in this diagram denote contributions to L3 → E.
function phasors(t,id){
 const noI=has(id,'c axes reference originX currentDir'),
     noCoil=noI||has(id,'ic lead up'),under=id==='under',over=has(id,'over d inherit targetI multiply ampL compare net missing oppose sub remain end reviewL'),
     full=has(id,'tuned cancelAll undefined ideal full fullL fullVal'),k=under?.58:over?1.10:1,x=265,y=212,h=144;
 let s=path('M265 24V397M55 212H670',dim,3)+arrow(x,y,625,y,sky,t,0,6)
  +text(560,188,'UEN ∠ 0°',sky,27)+text(236,242,'0',dim,23);
 if(!noI)s+=arrow(x,y,x,y-h,mint,t,.15)+text(x,43,'If,C  ·  +90°',mint,24);
 if(!noCoil)s+=arrow(x,y,x,y+h*k,pink,t,.2)+text(x,412,'IL  ·  −90°',pink,24);
 if(under||over||full){
  const dy=h*(k-1);
  s+=full?dot(391,y,gold,8):over?line(391,y,391,y+dy*lerp(t,.4),gold,5)+path('M384 219L391 228L398 219',gold,4):arrow(391,y,391,y+dy,gold,t,.65,5);
  s+=text(539,295,full?'If = 0':under?'If  ·  +90°':'If  ·  −90°',gold,25);
 }
 if(has(id,'missing oppose sub remain end reviewL'))s+=text(534,87,'236.19 A',mint,26)+text(534,375,'259.81 A',pink,26);
 return s;
}
function real(t,id){
 const down=has(id,'extra shift more');
 let s=path('M146 45V384M77 133H661',dim,3)
  +arrow(146,133,609,133,sky,t,0,4)+text(610,104,'UEN',sky,26)
  +arrow(146,133,360,133,gold,t,.4)+text(252,103,'IR',gold,30)
  +arrow(146,133,146,320,pink,t,.2)+text(79,242,'−jIQ',pink,24);
 if(down)s+=line(146,320,360,320,dim,3,'stroke-dasharray="5 6"')+line(360,133,360,320,dim,3,'stroke-dasharray="5 6"')
  +arrow(146,133,360,320,mint,t,.85)+text(404,342,'If',mint,30);
 return s+text(363,405,'הרחבה · שרטוט איכותי ללא קנה מידה',pale,24);
}
const art={feed,windings,field,triangle,circuit,balanced,addition,phasors,real,
 cKeys:t=>keys(t,['3 × 10⁶ ÷ (3 × 2 × π × 50','× (22000 ÷ √3)² )',' = '],'Cφ  [F]'),
 lKeys:t=>keys(t,['(22000 ÷ √3) ÷','(2 × π × 50 × 1.10 × 236.18875)',' = '],'L  [H]'),
 compare:t=>bars([['קיזוז מלא',171.18,'mH',sky],['קיזוז יתר',155.62,'mH',mint]],t)
};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine}=build(8,regions,String.raw`
0|intro|feed|sw2|||איך זורם זרם בקו פתוח בקצהו?|המקור מחובר מצד שמאל. בקצה הימני המתג פתוח ואין צרכן מחובר.
6.5|energy|field|route|||הבהרה · אגירה והחזרה של אנרגיה|הקו מחליף אנרגיה עם המקור בכל מחזור. במודל האידאלי ההספק הפעיל הממוצע של הקיבול אפס.
22|earth|field|prose|||גם לאדמה יש תפקיד|בין המוליך לאדמה יש קיבול לאורך כל הקו.
34.2|puzzle|feed|drawing|||מהמדידה לאורך הקו|נשתמש במצב תקין כדי למצוא את הקיבול. אחר כך נבדוק מה קורה בתקלה.
43.5|paper|scan|title|||מה״ט 97162 · שאלה 8|מערכות הספק ומתקני חשמל, קיץ 2024 מועד ב׳ רפורמה.
54.5|tour|scan|drawing|||איור 8 · עמוד 9 בשאלון|משמאל שנאי ההספק. מימין קו החלוקה ושני פסי הצבירה.
64.1|book|circuit|coil|||נוסחאון מה״ט · פברואר 2026|ניעזר בעמוד 3 למתחים, בעמוד 16 להספק קיבולי ובעמודים 22–23 לזרמי הקו ולסליל.
77.8|from|feed|route|||קוראים את האיור משמאל לימין|נעקוב אחרי מיקום המתגים. את מצבם לצורך המדידה נקבע לפי סעיף א׳.
83.2|rating|scan|tx|S_n=45\,\mathrm{MVA},\quad (U_1,U_2)=(161,22)\,\mathrm{kV}||נתוני השנאי|רשת החלוקה מחוברת לצד של 22 קילו־וולט. ההספק הנקוב של השנאי שונה מהספק הטעינה הנמדד.
94.1|point|feed|A|U_n=22\,\mathrm{kV}||נקודת המדידה A|המדידה נמצאת אחרי השנאי ולפני מתג הכניסה לקו.
99.2|buses|feed|route|||שני פסי צבירה|הקו שאורכו לא ידוע נמשך בין המתג הראשון לפס השני.
105.7|issue|scan|drawing|||מזהים סתירה בנתוני השאלה|משווים את סימון חיבור השנאי בחלק העליון לשרטוט הסליל בחלק התחתון.
111.5|group|scan|delta|||קבוצת חיבורים Yd1|האות הקטנה מתייחסת לליפוף המשני.
116.2|delta|windings|delta|||משני בחיבור משולש|במשולש אין נקודת כוכב שאפשר לחבר אליה את הסליל ישירות.
124.7|prose|scan|prose|||במלל מתוארת נקודת כוכב|השאלה מתארת חיבור של סליל כיבוי לנקודת האפס של הצד המשני.
134.2|neutral|windings|coil|||צריך להגדיר את מודל החישוב|הצד הימני בהמחשה מציג נקודת אפס זמינה לפי המלל. שני הציורים מציגים מצבים נפרדים.
141.1|auxiliary|windings|coil|||אפשרות עקרונית · שנאי הארקה|שנאי הארקה, למשל מסוג זיגזג, יכול ליצור נקודת אפס. בימין מוצג עקרון הנקודה בלבד.
151.5|assume|windings|neutral|||הנחת הפתרון|ממשיכים לפי המלל ומניחים שיש נקודת אפס נגישה לסליל הכיבוי.
161.7|a|scan|a|||סעיף א׳ · אורך הרשת|קוראים במלל את מצב המתגים בזמן המדידה. הוא שונה מהמצב המצויר באיור.
165|closed|feed|sw1|||סוגרים את SW1|הצד השמאלי של הקו מחובר לשנאי.
168.4|open|feed|sw2|||משאירים את SW2 פתוח|העומס מנותק. הקו עצמו נמצא תחת מתח.
172.1|measure|feed|meter|\lvert Q\rvert=3\,\mathrm{MVAr}=3\cdot10^6\,\mathrm{var}||מה נמדד בנקודה A?|זהו גודל ההספק העיוור התלת־מופעי. מייחסים אותו לטעינת קיבולי הקו.
176|target|feed|length|||צריך למצוא אורך בקילומטרים|הנתון שמקשר בין המדידה לאורך הוא הקיבול הממוצע לכל מופע לקילומטר.
187.8|structure|field|prose|||מוליך, מבודד ואדמה|השרטוט מדגים קו עילי. גם בין מוליך כבל לסביבתו המבודדת קיים קיבול.
198|distributed|field|density|||קיבול מפולג|כל תוספת של אורך מגדילה את הקיבול הכולל. להמחשה מוצגים חלקים מחוברים במקביל.
203.5|frequency|field|freq|f=50\,\mathrm{Hz}||מחזורי טעינה ופריקה|מתח חילופין מחליף כיוון. סימני המטען בהמחשה משתנים בהילוך אטי.
210.1|origin|feed|meter|\lvert Q\rvert\longrightarrow C_\phi\longrightarrow\ell||דרך הפתרון|מוצאים את הקיבול למופע מההספק התלת־מופעי ואז מחלקים בקיבול לקילומטר.
220.9|voltage|triangle|voltage|U_{line}=\sqrt3\cdot U_{ph}|3|מתח שלוב מול מתח מופע|במצב תקין וסימטרי החץ הצהוב הוא הפרש של שני מתחי מופע.
230.1|phaseV|triangle|voltage|U_{ph}=\dfrac{22000}{\sqrt3}\simeq12701.71\,\mathrm V|3|מחלצים את מתח המופע|ממירים לוולט לפני החלוקה. שומרים את הביטוי המלא במחשבון.
237.7|omega|scan|freq|\omega=2\pi f=2\pi\cdot50|22|תדירות זוויתית|זו התדירות המשמשת לחישוב ההיגבים והקיבולים.
245.4|rad|field|freq|\omega\simeq314.159\,\mathrm{rad/s}|22|תוצאה ברדיאנים לשנייה|שומרים את המכפלה המלאה. בחישוב הזה אין צורך להמיר זווית למעלות.
249.1|qcap|field|meter|Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C|16|הספק קיבולי לכל שלושת המופעים|כל מופע תורם לפי ריבוע המתח עליו. מניחים קיבולים זהים במערכת סימטרית.
260.4|findC|field|density|C_\phi=\dfrac{Q_C}{3\cdot2\pi f\cdot U_{ph}^2}|16|מחלצים את הקיבול למופע|מחלקים את ההספק שנמדד בכל הגורמים שמכפילים את הקיבול.
270.9|numerator|cKeys|meter|C_\phi=\dfrac{3\cdot10^6}{3\cdot2\pi\cdot50\cdot(22000/\sqrt3)^2}|16|מכניסים למחשבון|במונה מציבים שלושה מיליון ואר. אחרי סימן החילוק פותחים סוגריים לכל המכנה.
278.1|denominator|cKeys|voltage|C_\phi=\dfrac{3\cdot10^6}{3\cdot2\pi\cdot50\cdot(22000/\sqrt3)^2}|16|המכנה המלא|כופלים בשלושה מופעים, בתדירות הזוויתית ובריבוע מתח המופע.
286|squared|cKeys|voltage|U_{ph}^2=\left(\dfrac{22000}{\sqrt3}\right)^2|16|מה מעלים בריבוע?|סוגרים את הסוגריים של מתח המופע לפני הלחיצה על מקש הריבוע.
290.8|result|field|density|C_\phi\simeq19.72995\cdot10^{-6}\,\mathrm F|16|קיבול כולל למופע אחד|זהו הקיבול לאורך כל הקו. עכשיו נשתמש בנתון לקילומטר.
295|conduct|field|density|B=\dfrac{1}{X_C}=\omega C_0\ell|22|עמוד 22 · סוספטנס קיבולי|זהו ההופכי של גודל ההיגב הקיבולי. מכפילים את הקיבול לקילומטר באורך ובתדירות הזוויתית.
303|symbol|scan|length|\ell\ [\mathrm{km}],\quad L_P\ [\mathrm H]||שתי אותיות דומות|אות קטנה מסמנת אורך. האות הגדולה תשמש להשראות סליל הכיבוי.
312|length|field|density|C_\phi=C_0\ell\quad\Rightarrow\quad\ell=\frac{C_\phi}{C_0}|22|מקיבול לאורך|כל קילומטר מוסיף קיבול קבוע למופע. חלוקה בקיבול לקילומטר נותנת קילומטרים.
319.8|perKm|scan|density|C_0=0.1\,\mu\mathrm F/\mathrm{km}=0.1\cdot10^{-6}\,\mathrm F/\mathrm{km}||קוראים את היחידות בשאלה|מיקרו פירושו מיליונית. במכנה מציבים את הקיבול בפאראד לקילומטר.
325.6|divide|field|density|\ell=\dfrac{19.72995\cdot10^{-6}}{0.1\cdot10^{-6}}\,\mathrm{km}|22|מחלקים בקיבול ליחידת אורך|אם תוצאת הקיבול בפאראד שמורה במחשבון, מחלקים אותה בכל הביטוי שבמכנה.
331.3|method|feed|length|0:2|16|בדיקה · הצבה ישירה|מציבים מלכתחילה קיבול למופע השווה לקיבול לקילומטר כפול האורך. גורם שלוש מצטמצם מול ריבוע שורש שלוש.
336.1|alternative|scan|density|I_C=\dfrac{22000}{\sqrt3}\cdot0.1\cdot2\pi\cdot50\cdot10^{-6}\ell|23|עמוד 23 · יחידות שונות|בטבלת קווי התמסורת הקיבול נתון במיקרו־פאראד לקילומטר. הנוסחה כבר כוללת את גורם ההמרה.
344.8|once|feed|meter|I_C=\dfrac{3\cdot10^6}{\sqrt3\cdot22000}|23|ממירים למיליוניות פעם אחת|משווים את זרם הטעינה מהמדידה לנוסחת הקו עם 0.1 וגורם ההמרה היחיד שמודפס בנוסחה.
355.5|answerA|feed|length|\ell\simeq197.30\,\mathrm{km}||תשובה א׳ · אורך הרשת|כופלים בחזרה ב־0.1 מיקרו־פאראד לקילומטר ומקבלים את הקיבול שחישבנו.
361.4|b|scan|b|||סעיף ב׳ · קצר חד־מופעי לאדמה|נניח קצר ישיר של L3 לאדמה, רשת סימטרית והפסדים זניחים.
365.1|direct|circuit|b|||מאתרים את נקודת התקלה|החיבור הישיר לאדמה עוקף את הקיבול של המופע השלישי. תחילה נחשב את תרומת הקיבולים.
374.1|prior|feed|density|C_\phi=0.1\cdot197.29952\simeq19.72995\,\mu\mathrm F|22|תוצאה מסעיף א׳|הקיבול לכל מופע ידוע. נתחיל מזרם הטעינה במצב תקין.
380|normal|circuit|b|I_C=\dfrac{U_{ph}}{X_C}|22|לפני התקלה|על כל קיבול מתח מופע. המתח מחולק בגודל ההיגב הקיבולי של המופע.
386.8|normalI|circuit|density|I_C=\dfrac{22000}{\sqrt3}\cdot2\pi\cdot50\cdot19.72995\cdot10^{-6}|22|מציבים את הקיבול למופע|הופכי ההיגב שווה לתדירות הזוויתית כפול הקיבול בפאראד.
391|cancelNormal|balanced|b|\bar I_{CR}+\bar I_{CS}+\bar I_{CT}=0|22|הזרמים מתבטלים בסכום|במצב תקין הזרמים שווים בגודלם ומופרדים ב־120 מעלות.
400.3|routine|balanced|b|I_C\simeq78.73\,\mathrm A|22|זרם טעינה רגיל לכל מופע|גודל כל חץ שונה מאפס, אף שסכום שלושתם אפס.
405.4|l3|circuit|b|U_{L3,E}=0\quad\Rightarrow\quad I_{C3}=0|22|ברגע הקצר הישיר|מתח L3 כלפי האדמה מתאפס ולכן גם הזרם בקיבול שלו מתאפס. במסלול התקלה עצמו יכול לזרום זרם.
411.3|healthy|circuit|b|U_{L1,E}=U_{L2,E}=22\,\mathrm{kV}\quad\text{(RMS)}|3|מתחי המופעים הבריאים לאדמה|גודל המתח על כל קיבול בריא עולה ממתח מופע למתח שלוב.
417.2|increase|circuit|b|I_h=\sqrt3\cdot78.72958|22|גם גודל הזרם גדל פי שורש שלוש|באותו היגב, גודל הזרם משתנה ביחס ישר למתח.
422.5|currentH|circuit|b|I_h\simeq136.36\,\mathrm A|22|זרם בכל אחד משני המופעים הבריאים|שני הזרמים שווים בגודלם. כיוון החצים במישור המרוכב שונה.
427.2|factor|circuit|b|3:4|22|חוזרים לזרם הטעינה הרגיל|בעמוד 22 מכפילים בשלוש את הזרם של מופע אחד במצב תקין.
433.6|faultI|circuit|b|I_{f,C}=3\cdot78.72958\simeq236.19\,\mathrm A|22|רכיב התקלה הקיבולי|זהו הסכום הווקטורי של שתי תרומות המופעים הבריאים לפני השפעת הסליל.
440.1|trap|addition|b|I_{f,C}\ne2\cdot136.36\,\mathrm A||למה אי אפשר פשוט להכפיל בשתיים?|חיבור גדלים היה מתאים לשני חצים מקבילים באותו כיוון.
450.5|phasor|addition|b|7:8||שני חצים בהפרש 60 מעלות|כרגע בוחרים את כיוון הסכום כציר האופקי. שני החצים נמצאים בזוויות סימטריות ביחס אליו.
461.5|cancel|addition|b|136.36\sin30^\circ+136.36\sin(-30^\circ)=0||הרכיבים האנכיים מתקזזים|הרכיב של חץ אחד כלפי מעלה שווה בגודלו לרכיב של החץ השני כלפי מטה.
465.5|projections|addition|b|I_{f,C}=2\cdot136.363636\cos30^\circ||הרכיבים האופקיים מצטרפים|מכפילים כל גודל בקוסינוס הזווית בינו לבין כיוון הסכום.
472.1|verify|addition|b|I_{f,C}\simeq236.19\,\mathrm A|22|בדיקה · אותה תוצאה|כיוון הסכום נבחר כאן כאפס. בסעיף ג׳ נבחר את המתח כייחוס במקום הזרם.
475.9|only|circuit|coil|9|22|מה עדיין חסר?|מצאנו את הרכיב הקיבולי בלבד. תרומת הסליל מנוגדת לו וטרם נקבע כוונון.
484.3|depends|circuit|b|9|22|תשובה ב׳ · הזרם הכולל תלוי בסליל|בסעיף ד׳ נתון קיזוז יתר שיאפשר למצוא גם את גודל הזרם שנותר.
490.1|c|scan|c|||סעיף ג׳ · שרטוט מופעים|נגדיר את מתח הייחוס ואת הכיוון החיובי של זרם התקלה לפני שנצייר חצים.
494.7|axes|phasors|c|\bar U_{EN}=\bar V_E-\bar V_N||מציירים מערכת צירים|E מסמנת אדמה. N היא נקודת הכוכב. בוחרים את מתח האדמה ביחס לכוכב.
500.4|reference|phasors|c|\angle\bar U_{EN}=0^\circ||מתח הייחוס ימינה|סיבוב כל השרטוט יחד שומר על הזוויות היחסיות. היפוך מתח הייחוס לבדו יהפוך את סימני הזוויות.
507.4|currentDir|circuit|c|I_f:\quad L3\longrightarrow E||כיוון חיובי מ־L3 לאדמה|החץ ליד מסלול הקצר מסמן את כיוון המדידה שהוגדר.
511.3|originX|phasors|c|\bar U_{EN}=U_{ph}\angle0^\circ||מכאן מודדים זוויות|סיבוב נגד כיוון השעון נחשב חיובי.
515.6|ic|phasors|c|\bar I_{f,C}=236.19\angle90^\circ\,\mathrm A|22|הרכיב הקיבולי מקדים ברבע מחזור|החץ הירוק ניצב למתח ומצביע כלפי מעלה.
525.5|coil|phasors|coil|\bar I_{f,L}=I_L\angle(-90^\circ)|22|תרומת הסליל מפגרת ברבע מחזור|החץ האדום מצביע למטה. הוא מנוגד לחץ הקיבולי.
533.2|size|phasors|c|\bar I_f=j(I_{f,C}-I_L)||הזווית תלויה בהפרש|ההפרש בין אורכי החצים קובע איזה רכיב גובר.
537.6|under|phasors|c|I_L\lt I_{f,C}\Rightarrow\angle I_f=+90^\circ||בקיזוז חסר|החץ האדום קצר מהירוק. השקול הצהוב מצביע למעלה.
541|over|phasors|c|I_L\gt I_{f,C}\Rightarrow\angle I_f=-90^\circ||בקיזוז יתר|החץ האדום ארוך יותר. הזרם שנותר השראי ומפגר ב־90 מעלות.
544.4|tuned|phasors|c|I_L=I_{f,C}\Rightarrow I_f=0|22|קיזוז מלא|אורכי החצים שווים וכיווניהם מנוגדים.
551.4|undefined|phasors|c|\bar I_f=0||מהי הזווית של וקטור האפס?|במודל ללא הפסדים לא נשאר זרם. כשאין חץ אין זווית מוגדרת.
559.1|d|scan|d|k=1+\dfrac{10}{100}=1.10||סעיף ד׳ · קיזוז יתר של עשרה אחוזים|מחפשים את ההשראות שתיתן זרם סליל הגדול בעשירית מהרכיב הקיבולי.
569.7|inherit|phasors|pct|I_{f,C}=236.18875\,\mathrm A|22|חוזרים לתוצאה מסעיף ב׳|זה הזרם שלפיו נקבע את גודל זרם הסליל הדרוש.
575|full|phasors|coil|I_L=I_{CK}|22|נקודת מוצא · קיזוז מלא|בשורת הקיזוז המלא בנוסחאון שתי התרומות שוות בגודל.
581.3|reactance|circuit|coil|X_L=\dfrac{U_{ph}}{I_L}=\omega L_P=2\pi fL_P|22|מה הקשר בין זרם להשראות?|המתח על הסליל בזמן התקלה הוא מתח מופע. הסליל מחובר בין נקודת האפס לאדמה.
592.3|targetI|phasors|pct|I_L=\left(1+\dfrac{10}{100}\right)I_{f,C}|22|מתאימים לנתון של סעיף ד׳|להשגת קיזוז יתר מגדילים את גודל זרם הסליל.
601.7|multiply|phasors|pct|I_L=1.10\cdot236.18875|22|מציבים את תוצאת הביניים המלאה|מקדם 1.10 שייך לזרם. הוא יופיע במכנה כשנחשב את ההשראות.
606.6|ampL|phasors|coil|I_L\simeq259.81\,\mathrm A|22|הזרם בסליל|הזרם הזה גדול מהרכיב הקיבולי. נבדוק איזו השראות מתאימה לו.
611.6|inverse|circuit|coil|L_P=\dfrac{U_{ph}}{2\pi fI_L}|22|מה צריך להקטין כדי שהזרם יגדל?|בתדר ובמתח קבועים הזרם נמצא במכנה של ביטוי ההשראות.
618.7|smaller|circuit|coil|X_L=2\pi fL_P|22|דיוק במונח · היגב השראי|במודל האידאלי מקטינים את ההיגב ההשראי. ההתנגדות האוהמית של הסליל מוזנחת.
627.5|fullL|phasors|coil|L_{\rm full}=\dfrac{22000/\sqrt3}{2\pi\cdot50\cdot236.18875}|22|לשם השוואה · קיזוז מלא|מציבים את הזרם הקיבולי במכנה בלי מקדם הקיזוז העודף.
634.5|fullVal|phasors|coil|L_{\rm full}\simeq171.18\,\mathrm{mH}|22|השראות לקיזוז מלא|כעת נחליף במכנה את הזרם בזרם המוגדל.
639.6|newL|lKeys|pct|10|22|מציבים את הזרם הגדול יותר|המונה נשאר מתח המופע. במכנה כופלים את זרם הקיזוז המלא ב־1.10.
645.3|substitute|lKeys|coil|11|22|הקלדה במחשבון|במונה סוגריים סביב המתח חלקי שורש שלוש. במכנה סוגריים סביב כל המכפלה.
656.2|convert|lKeys|d|L_{\mathrm{mH}}=1000\cdot L_{\mathrm H}||מהנרי למיליהנרי|מקבלים תוצאה בהנרי ומכפילים באלף כדי להציג אותה במיליהנרי.
662.5|answerD|compare|d|L_P\simeq0.155618\,\mathrm H=155.618\,\mathrm{mH}|22|תשובה ד׳ · כ־155.62 מיליהנרי|בקיזוז יתר ההשראות קטנה מזו שבקיזוז מלא. כיוון השינוי תואם לנוסחה.
672.7|net|phasors|coil|I_L\simeq259.81\,\mathrm A||האם זה הזרם בנקודת התקלה?|החץ האדום מייצג את תרומת הסליל בלבד.
682|missing|phasors|b|12||מה נשאר בנקודת התקלה?|ההפרש בין הגדלים הוא כ־23.62 אמפר. זהו גודל השקול של שני החצים.
690.5|oppose|phasors|c|\angle\bar I_{f,C}-\angle\bar I_{f,L}=180^\circ||שני חצים על אותו ציר|שתי התרומות מנוגדות. החלק המשותף מתבטל והעודף נשאר בכיוון הסליל.
704|sub|phasors|d|12||מחסרים את הגדלים|גודל תרומת הסליל עולה על גודל התרומה הקיבולית.
710.1|remain|phasors|c|\bar I_f\simeq23.62\angle(-90^\circ)\,\mathrm A||הזרם שנותר השראי|ביחס למתח האדמה כלפי הכוכב החץ הצהוב פונה מטה. החישוב מניח שאין הפסדים.
721.3|summary|feed|a|\ell\simeq197.30\,\mathrm{km}||סיכום · קו פתוח בקצה הוא עדיין עומס קיבולי|מהמדידה מצאנו קיבול למופע ואורך רשת.
727|review|circuit|b|I_{CK}=3I_C\simeq236.19\,\mathrm A|22|בעת קצר לאדמה|שני המופעים התקינים תורמים זרמים שמתחברים כחצים.
733.1|reviewL|phasors|d|L_P\simeq155.62\,\mathrm{mH}||קיזוז יתר|זרם הסליל גדול בעשרה אחוזים. בתרגיל נותר זרם השראי של כ־23.62 אמפר.
740.7|end|phasors|c|\bar I_f\simeq-j23.62\,\mathrm A||עד כאן המודל האידאלי של הבחינה|הזווית התקבלה בהנחה שהזרמים הם קיבוליים והשראיים בלבד.
748|losses|real|coil|||הרחבה · הפסדים ממשיים|להתנגדות האוהמית יש תרומה פעילה לזרם. אין בשאלה נתונים לחישוב מספרי שלה.
754.8|active|real|c|\angle\bar I_R=0^\circ||הרכיב הפעיל בכיוון המתח|תרומת הזרם הפעיל מסומנת בצהוב. היא ניצבת לציר של זרמי הקבל והסליל.
764.9|reject|real|coil|\bar I_f=I_R+j(I_{f,C}-I_L)||מדוע הסליל אינו מבטל את הרכיב הפעיל?|במודל הזה שינוי ההשראות משנה את הרכיב המדומה. הרכיב הממשי נשאר.
772.5|extra|real|c|\bar I_f\simeq I_R-j23.62\,\mathrm A||מה יקרה אם נוסיף את הרכיב הפעיל?|בהנחה שהרכיב ההיגבי נשאר כפי שחושב, החץ השקול נוטה ימינה.
780.4|shift|real|c|\lvert I_f\rvert\simeq\sqrt{I_R^2+23.62^2}||השקול גדל וזווית הפיגור קטנה|עבור רכיב פעיל חיובי הזווית נמצאת בין מינוס 90 מעלות לאפס. הגודל המדויק תלוי בהפסדים.
789.8|more|real|c|||הבחנה בין נתון להרחבה|לניתוח מעשי דרושים נתוני ההפסדים של הרשת והסליל. במבחן נותרים עם הנחות המודל.
797.2|finish|compare|d|L_P\simeq155.62\,\mathrm{mH}||בדיקת היגיון אחרונה|כשמגדילים את זרם הסליל באותו מתח ותדר, ההשראות יורדת.
`,[
 'אורך הרשת כ־197.30 ק״מ. קיבול למופע כ־19.73 מיקרו־פאראד.',
 'רכיב קיבולי כ־236.19 אמפר. הזרם הכולל תלוי בכוונון סליל הכיבוי.',
 'ביחס למתח האדמה כלפי הכוכב הרכיב הקיבולי מקדים ב־90°. בקיזוז יתר השקול מפגר ב־90°.',
 'בקיזוז יתר של 10% נדרשת השראות כ־155.62 מיליהנרי. הזרם השיורי השראי וגודלו כ־23.62 אמפר.'
],{
 delta:['האם למשני המסומן d יש נקודת כוכב נגישה?','כן','לא','האות d מציינת חיבור משולש. החישוב נשען על הנחת המלל.',1],
 open:['מה עדיין מחובר למקור?','הקו וקיבוליו','העומס בקצה','המתג הראשון סגור והשני פתוח.'],
 once:['כמה פעמים ממירים מיקרו לפאראד?','פעם אחת','פעמיים','בעמוד 23 גורם ההמרה כבר מופיע בנוסחה.'],
 trap:['מה מחברים כשיש הפרש זוויות?','גדלים בלבד','חצים','רק ההיטלים המקבילים לכיוון הסכום מצטרפים.',1],
 tuned:['מהי זווית הזרם כשהוא אפס?','אפס מעלות','אינה מוגדרת','לווקטור האפס אין כיוון.',1],
 inverse:['בקיזוז יתר מה קורה להשראות לעומת קיזוז מלא?','קטנה','גדלה','המתח והתדר קבועים והזרם הדרוש גדל.']
},art);
