import {row as r,compare,labels} from './summer-a-board.mjs';
import {box,line,path,dot,arrow,text,gold,sky,mint,pale,pink,dim,lerp} from './board.mjs';

// Each change in the calculation has a cue of its own. A paused frame can
// therefore finish its animation without revealing the next spoken result.
const tex=String.raw;
const sectionModulus=tex`W=\frac{b^2\cdot h}{6}`;
export const busbarRows=[
 r(715.7,'ask-c','ג׳ · פסי הצבירה בלוח C','בודקים אם פסי הנחושת יעמדו בכוחות שיוצר הקצר.',null,null,'paper','c'),
 r(722.8,'dimensions','מידות פסי הנחושת','חתך כל פס הוא 60×10 מ״מ. הפסים עומדים במאונך.',null,null,'paper','c'),
 r(739.7,'limit','מה פירוש המילה ״מינימלי״?','בשאלה נתון מאמץ מותר של 1,250 קג״כ לסמ״ר. לאיזה צד משווים?',null,null,'paper','limit'),
 r(758.3,'upper-limit','הגבול העליון למאמץ','את המאמץ שנחשב נשווה למאמץ המרבי המותר.',tex`\sigma\leq\sigma_{max}=1250\,\mathrm{kgf/cm^2}`,'14','gauge','limit'),
 r(775.6,'shock','מאין מגיע הכוח על הפסים?','זרמים בכיוונים מנוגדים גורמים לדחייה בין שני הפסים שבאיור.',null,null,'busForce','c'),
 r(788.3,'first-wave','זרם יעיל מול זרם שיא','12.04 ק״א הוא הערך היעיל בלוח C. הכוח המרבי תלוי בשיא הרגעי הראשון.',null,'13','firstWave','C'),
 r(802.4,'rx','חיפוש בטבלת מקדם ההלם','בשורה העליונה מחפשים את היחס בין ההתנגדות להיגב בלוח C.',tex`\frac{R_C}{X_C}`,'13','ratioC','C'),
 r(816.6,'rx-values','רכיבי העכבה מסעיף א׳','שני הרכיבים במילי־אוהם. בחלוקה היחידות מצטמצמות.',tex`\frac{R_C}{X_C}=\frac{16.111}{13.627}`,'13','ratioC','C'),
 r(823,'rx-result','יחס העכבות בלוח C','מחפשים בטבלה את שתי העמודות שמשני צדי היחס שחישבנו.','19','13','ratioC','C'),
 r(829.8,'interp','בין שתי עמודות בטבלה','היחס 1.182 נמצא בין 1 ל־1.2. קוראים את המקדמים מתחת לשני הערכים.','19','13','lookupC','C'),
 r(837,'endpoints','קריאת מקדמי ההלם','ככל שהיחס גדל מ־1 ל־1.2, המקדם קטן מ־1.06 ל־1.04.',null,'13','lookupC','C'),
 r(843.6,'fraction','אינטרפולציה ליניארית','היחס נמצא ב־91% מהדרך בין שתי העמודות. נעבור אותו חלק בין המקדמים.',tex`\frac{1.182-1}{1.2-1}=0.91`,'13','lookupC','C'),
 r(847.8,'coefficient','מקדם ההלם המחושב','תיקון לקריינות · באינטרפולציה מתקבל בקירוב 1.042.',tex`K_{sh}=1.06+0.91(1.04-1.06)\approx1.042`,'13','lookupC','C'),
 r(853.7,'round-up','עיגול כלפי מעלה','בשיטת הקורס מעגלים למאית הבאה כדי לחשב את זרם השיא לחומרה.',null,'13','lookupC','C'),
 r(862.1,'rounded','מקדם ההלם להצבה','המקדם המעוגל הוא 1.05. זרם הקצר מסעיף א׳ כבר כולל את מקדם המתח.',tex`K_{sh}=1.05`,'13','firstWave','C'),
 r(866.9,'peak','חישוב זרם ההלם','מציבים את הזרם היעיל בלוח C ואת מקדם ההלם המעוגל.','20','13','firstWave','C'),
 r(869.1,'peak-sub','הצבת זרם הקצר ומקדם ההלם','בקריינות הזרם מעוגל ל־12.04 ק״א. שומרים את ספרות הביניים בהצבה.',tex`\begin{gathered}I_{sh}=\sqrt{2}\cdot I_{K\Sigma}\cdot K_{sh}\\=\sqrt{2}\cdot12.0389\cdot1.05\end{gathered}`,'13','firstWave','C'),
 r(876.8,'peak-result','זרם השיא בלוח C','שומרים את התוצאה לפני העיגול לחישוב הכוח.','20:21','13','firstWave','C'),
 r(883.8,'spacing','מבט מקצה הפסים','רואים שלושה חתכים צרים וגבוהים. המרחק בין מרכזי פסים סמוכים מסומן באות d.',null,'14','endView','c'),
 r(896.7,'center-spacing','מרחק בין מרכזי הפסים','מודדים ממרכז פס אחד למרכז הפס שלידו.',tex`d=10\,\mathrm{cm}`,'14','endView','c'),
 r(902.8,'supports','מבט לאורך הפס','המרחק בין שני מבודדים סמוכים לאורך אותו פס מסומן באות l.',tex`l=50\,\mathrm{cm}`,'14','spanC','c'),
 r(910.5,'force','כוח בקצר תלת־מופעי','מציבים זרם הלם בקילו־אמפר ושני מרחקים בסנטימטרים. זרם ההלם עולה בריבוע.','22','14','spanC','c'),
 r(922.3,'denominator','תיקון לקריינות · המכנה הוא 1,000','לפי עמ׳ 14 מכפילים את המרחק בין מרכזי הפסים ב־100.','22','14','spanC','c'),
 r(929.3,'force-result','הכוח בין שתי תמיכות','הכוח פועל לרוחב הפס. בחישוב השתמשנו במכנה 1,000.','22:23','14','spanC','c'),
 r(935.6,'resistance-c','איך הפס מתנגד לכפיפה?','מודול החתך W תלוי במידות החתך ובכיוון הכוח.',null,'14','crossC','c'),
 r(943.5,'orientation','דוגמת הסרגל','משווים את אותו סרגל בשתי תנוחות. בשתיהן הלחיצה כלפי מטה.',null,null,'rulerC','c'),
 r(949.3,'lying','כשהסרגל שוכב','המידה הקטנה בכיוון הלחיצה. הסרגל מתכופף בקלות.',null,null,'rulerC','c'),
 r(953.7,'edge','כשהסרגל עומד על הקצה הצר','המידה הגדולה בכיוון הלחיצה. באותו כוח הסרגל מתכופף פחות.',null,null,'rulerC','c'),
 r(963.9,'side-force','בפס הצבירה הכוח אופקי','בניגוד ללחיצה על הסרגל, הכוח כאן פועל מהצד. לכן דווקא העובי הקטן נמצא בכיוון הכוח.',null,'14','crossC','c'),
 r(970.1,'square-b','איזו מידה עולה בריבוע?','בפס מאונך בכפיפה אופקית מעלים את העובי b בריבוע ומכפילים בגובה h.',sectionModulus,'14','crossC','c'),
 r(976.5,'convert-c','ממילימטרים לסנטימטרים','מחלקים כל מידה ב־10 לפני שמציבים בנוסחת מודול החתך.',sectionModulus,'14','crossC','c'),
 r(984,'w','מודול החתך של הפס','מציבים את המידות בסנטימטרים ומקבלים מודול חתך בסמ״ק.',sectionModulus,'14','crossC','c'),
 r(989.1,'w-sub','הצבה במודול החתך','העובי הוא סנטימטר אחד והגובה שישה סנטימטרים.',tex`W=\frac{b^2\cdot h}{6}=\frac{1^2\cdot 6}{6}`,'14','crossC','c'),
 r(992.4,'w-result','מודול החתך שהתקבל','יחידת המידה היא סנטימטר בשלישית. נשתמש בתוצאה במכנה של נוסחת המאמץ.','24','14','crossC','c'),
 r(996.6,'stress','מאמץ הכפיפה','כופלים את הכוח במרווח בין התמיכות ומחלקים במכפלה של 12 במודול החתך.',tex`\sigma=\frac{F\cdot l}{12\cdot W}`,'14','spanC','limit'),
 r(1002.4,'stress-sub','הצבת הכוח, המרווח ומודול החתך','שומרים את ספרות הביניים של הכוח. המאמץ מתקבל בקג״כ לסמ״ר.','25','14','spanC','limit'),
 r(1012.4,'stress-result','מאמץ הכפיפה שהתקבל','משווים את המאמץ המחושב לגבול המותר לנחושת בשאלה.','25:26','14','gauge','limit'),
 r(1019,'check-c','הפסים עומדים בבדיקת הכפיפה','המאמץ קטן מ־1,250 קג״כ לסמ״ר. המסקנה מתייחסת לבדיקת הכפיפה בלבד.','26','14','gauge','limit'),
 r(1031.5,'recap-c','מה כותבים בסעיף ג׳?','מציינים את מקדם ההלם המעוגל ואת זרם השיא שחושב בעזרתו.','20:21','13','recapC','c'),
 r(1042.6,'recap-w','מהכוח למאמץ','דיוק ביחידות בקריינות · מודול החתך נמדד בסנטימטרים בשלישית.','24','14','recapC','c'),
 r(1045.6,'recap-stress','מסקנה לסעיף ג׳','המאמץ המחושב נמוך מהגבול המותר.','25:26','14','gauge','limit'),
 r(1054.9,'summary','סיכום שלושת הסעיפים','עקבנו אחרי זרם הקצר, בדקנו את המפסקים וחישבנו את המאמץ בפסים.',null,null,'paper','diagram'),
 r(1059.4,'review-a','א׳ · זרם התקלה בלוח C','שני הכבלים הזהים בין A ל־B חולקים ביניהם את הזרם שווה בשווה.',null,null,'finish','AB'),
 r(1070,'review-b','ב׳ · כושר ההפסקה','כושר ההפסקה הוא 25 ק״א. רק בלוח A זרם הקצר המרבי גבוה ממנו.',null,null,'breakersC','b'),
 r(1080.2,'review-c','ג׳ · עמידות הפסים בכפיפה','המאמץ המחושב קטן מהגבול המותר לנחושת בשאלה.',null,'14','gauge','limit'),
 r(1086.7,'margin','מה משמעות המרווח?','המאמץ המחושב הוא כ־9.4% מהגבול המותר בבדיקת הכפיפה.',null,'14','gauge','limit'),
 r(1103.2,'conditions','תנאי העבודה עשויים להשתנות','חימום, הזדקנות הבידוד והתרופפות חיבורים הם דוגמאות מהדיון המסכם. בדיקת הכפיפה לבדה אינה בודקת אותם.',null,null,'gauge','limit'),
 r(1124.1,'closing','סיכום התוצאות','לכל לוח זרם קצר משלו. את עמידות הפסים בודקים לפי הזרם בלוח שבו הם מותקנים.',null,null,'recapAll','diagram')
];

function busForce(t){
 let out=text(360,44,'כיווני הזרמים ברגע נתון',pale,32);
 for(const y of [150,280]){
  const upper=y===150;
  out+=box(86,y-22,548,44,'#183347',sky)+arrow(upper?112:608,y,upper?608:112,y,sky,t)
   +arrow(360,y+(upper?-24:24),360,y+(upper?-82:82),gold,t,1.2)
   +text(400,y+(upper?-39:63),'F',gold,29);
 }
 return out+text(360,409,'דחייה בין הפסים',gold);
}
function firstWave(t,images,[,id]){
 const result=id==='peak-result';
 // Schematic first half-wave. The ordinate is illustrative, not a time-domain solution.
 const top=result?'Ish ≈ 17.8768 kA':'Ish = ?';
 let out=text(360,55,top,gold,36)+line(70,320,667,320,dim,3)+line(70,80,70,336,dim,3)
  +text(55,64,'i',pale)+text(665,356,'t',pale)+text(360,402,'המחשת השיא הראשון',pale,28);
 const n= Math.round(100*lerp(t,0,2));
 let d='M70 320';
 for(let i=1;i<=n;i++)d+=' L'+(70+5.8*i)+' '+(320-220*Math.sin(Math.PI*i/100));
 return out+path(d,sky,6)+arrow(360,318,360,100,gold,t,1)+dot(360,100,gold,8);
}
function ratioC(t,images,[,id]){
 const values=id!=='rx';
 const x=472,y=90;
 return line(130,329,594,329,dim,3)+arrow(130,329,x,329,sky,t)
  +arrow(x,329,x,y,mint,t,.55)+arrow(130,329,x,y,gold,t,1.1)
  +text(305,382,values?'R = 16.111 mΩ':'R',sky)
  +text(575,202,'X',mint)+text(575,243,values?'13.627 mΩ':'',mint,26)
  +text(259,181,'Z',gold)+text(360,51,id==='rx-result'?'R / X ≈ 1.182':'R / X = ?',pale,34);
}
function lookupC(t,images,[,id]){
 const coefficients=id!=='interp',between=coefficients&&id!=='endpoints';
 let out=text(360,48,'R / X = 1.182',pale,35);
 for(const [x,k,j] of [[230,'1.0','1.06'],[594,'1.2','1.04']]){
  out+=box(x-76,76,152,74,'#183347',sky)+text(x,124,k,sky,35);
  if(coefficients)out+=box(x-76,235,152,74,'#183347',gold)+text(x,283,j,gold,35)+arrow(x,155,x,225,gold,t);
 }
 out+=text(83,125,'R / X',sky)+text(83,283,'Ksh',gold);
 if(between){
  const x=230+364*.91*lerp(t,0,1.6);
  out+=line(230,192,594,192,dim,4)+line(230,192,x,192,mint,6)+dot(x,192,mint,11)
   +text(360,389,id==='fraction'?'91%':id==='coefficient'?'Ksh ≈ 1.042':'1.042 ↗',mint,37);
 }
 return out;
}
function endView(t,images,[,id]){
 let out=text(360,52,'מבט מקצה הפסים',pale);
 for(const x of [110,360,610])out+=box(x-14,156,28,168,'#704926',gold,3)+line(x,96,x,343,sky,2,'stroke-dasharray="7 7"');
 for(const x of [110,360])out+=arrow(x+125,117,x,117,sky,t,0,4)+arrow(x+125,117,x+250,117,sky,t,0,4);
 return out+text(360,395,id==='spacing'?'d':'d = 10 cm',sky,36);
}
function spanC(t,images,[,id]){
 const stress=id.startsWith('stress'),known=stress||id==='force-result';
 let out=text(360,46,id==='supports'?'לאורך פס אחד':known?'F ≈ 28.1231 kgf':'Ish ≈ 17.8768 kA',gold,32);
 const bend=id==='supports'?0:45*lerp(t,.4);
 out+=path('M99 192 Q360 '+(192+2*bend)+' 621 192',gold,19);
 for(const x of [99,621]){
  out+=box(x-26,204,52,55,'#1d4059',sky)+line(x-42,264,x+42,264,sky)
   +arrow(360,300,x,300,mint,t,0,4);
 }
 if(id!=='supports')for(const x of [180,270,360,450,540])out+=arrow(x,74,x,177+bend*(1-((x-360)/261)**2),sky,t,0,6);
 out+=text(360,342,'l = 50 cm',mint);
 const caption=id==='denominator'?'100 × 10 = 1,000':stress?'W = 1 cm³':id==='supports'?'בין שני מבודדים':'d = 10 cm';
 return out+text(360,398,caption,id==='denominator'?pink:pale,31);
}
function crossC(t,images,[,id]){
 const cm=['convert-c','w','w-sub','w-result'].includes(id);
 return box(339,94,42,252,'#704926',gold,2)+arrow(100,220,331,220,mint,t)+text(211,194,'F',mint,35)
  +text(360,54,cm?'b = 10 mm = 1 cm':'b = 10 mm',gold)
  +line(414,94,414,346,sky,3)+line(402,94,426,94,sky,3)+line(402,346,426,346,sky,3)
  +text(552,210,'h = 60 mm',sky)+text(552,252,cm?'= 6 cm':'',sky)
  +text(360,406,id==='w-result'?'W = 1 cm³':'כוח אופקי בכיוון העובי',mint);
}
// Same side-by-side experiment as lesson 9. The load rotates only when
// returning to the busbar cross-section, not when turning the ruler.
function rulerC(t,images,[,id]){
 let out='<image href="content/power-systems/img/lesson-09/ruler.webp" x="9" y="9" width="412" height="412"/>';
 for(const [i,name] of ['lying','edge'].entries()){
  const y=9+209*i,active=id===name,w=i?16:80,h=i?80:16;
  out+=box(431,y,273,202,'#153046',active?mint:dim)
   +text(566,y+38,i?'על הקצה הצר':'שוכב',active?mint:pale,28)
   +box(566-w/2,y+108,w,h,'#704926',gold,2)+arrow(566,y+52,566,y+104,sky,t);
  if(active)out+=box(5,y,415,201,'none',mint);
 }
 return out;
}
function gauge(t,images,[,id]){
 const found=id!=='upper-limit';
 return text(360,59,'מאמץ כפיפה',pale,34)+text(360,120,found?'σ = 117.18 kgf/cm²':'σ = ?',mint,35)
  +box(56,201,608,58,'#1d4059')+(found?box(56,201,608*117.18/1250*lerp(t),58,mint):'')
  +line(664,161,664,298,pink,5)+text(58,304,'0',pale)
  +text(360,385,'σmax = 1,250 kgf/cm²',pink,34);
}
export const busbarScenes={
 busForce,firstWave,ratioC,lookupC,endView,spanC,crossC,rulerC,gauge,
 breakersC:t=>compare([['A',30.03],['B',20.13],['C',12.04]],25,34,t,'kA','זרם הקצר מול כושר ההפסקה'),
 recapC:t=>labels([['מקדם הלם','1.05'],['זרם הלם','17.88 kA'],['כוח','28.12 kgf']],t),
 recapAll:t=>labels([['א׳','12.04 kA · 6.02 kA'],['ב׳','A ✗ · B ✓ · C ✓'],['ג׳','117.18 &lt; 1250 kgf/cm²']],t)
};
