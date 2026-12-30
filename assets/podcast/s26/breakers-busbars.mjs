import {compare,labels} from './summer-a-board.mjs';
import {box,line,path,dot,arrow,text,gold,sky,mint,pale,pink,dim,lerp} from './board.mjs';

// Each change in the calculation has a cue of its own. A paused frame can
// therefore finish its animation without revealing the next spoken result.
export const busbarRows=[
 [651.205, "ask-c", "ג׳ · פסי הצבירה בלוח C", "בודקים אם פסי הנחושת יעמדו בכוחות שיוצר הקצר.", null, null, "paper", "c"],
 [658.305, "dimensions", "מידות פסי הנחושת", "חתך כל פס הוא 60×10 מ״מ. הפסים עומדים במאונך.", null, null, "paper", "c"],
 [675.205, "limit", "מה פירוש המילה ״מינימלי״?", "בשאלה נתון מאמץ מותר של 1,250 קג״כ לסמ״ר. לאיזה צד משווים?", null, null, "paper", "limit"],
 [693.805, "upper-limit", "הגבול העליון למאמץ", "הגבול שנתון בשאלה הוא 1,250 קג״כ לסמ״ר. נשווה אליו את המאמץ בפס.", null, null, "gauge", "limit"],
 [711.105, "shock", "מאין מגיע הכוח על הפסים?", "זרמים בכיוונים מנוגדים גורמים לדחייה בין שני הפסים שבאיור.", null, null, "busForce", "c"],
 [723.805, "first-wave", "זרם יעיל מול זרם שיא", "12.04 ק״א הוא הערך היעיל בלוח C. הכוח המרבי תלוי בשיא הרגעי הראשון.", "85", "13", "firstWave", "C"],
 [737.905, "rx", "חיפוש בטבלת מקדם ההלם", "בשורה העליונה מחפשים את היחס בין ההתנגדות להיגב בלוח C.", "77", "13", "ratioC", "C"],
 [752.105, "rx-values", "רכיבי העכבה מסעיף א׳", "שני הרכיבים במילי־אוהם. בחלוקה היחידות מצטמצמות.", "77:78", "13", "ratioC", "C"],
 [758.232, "rx-result", "יחס העכבות בלוח C", "מחפשים בטבלה את שתי העמודות שמשני צדי היחס שחישבנו.", "78:79", "13", "ratioC", "C"],
 [765.032, "interp", "בין שתי עמודות בטבלה", "היחס 1.182 נמצא בין 1 ל־1.2. קוראים את המקדמים מתחת לשני הערכים.", "79", "13", "lookupC", "C"],
 [772.232, "endpoints", "קריאת מקדמי ההלם", "ככל שהיחס גדל מ־1 ל־1.2, המקדם קטן מ־1.06 ל־1.04.", "79", "13", "lookupC", "C"],
 [777.532, "fraction", "אינטרפולציה ליניארית", "היחס נמצא ב־91% מהדרך בין שתי העמודות. נעבור אותו חלק בין המקדמים.", "80:81", "13", "lookupC", "C"],
 [780.332, "coefficient", "מקדם ההלם המחושב", "מתקדמים כ־91% מהדרך מ־1.06 אל 1.04 ומקבלים כ־1.04177.", "82:83", "13", "lookupC", "C"],
 [782.248, "round-up", "עיגול כלפי מעלה", "כדי להחמיר בבדיקת הכפיפה בוחרים לעגל כלפי מעלה למאית הבאה.", "83:84", "13", "lookupC", "C"],
 [786.341, "rounded", "מקדם ההלם להצבה", "המקדם המעוגל הוא 1.05. זרם הקצר מסעיף א׳ כבר כולל את מקדם המתח.", "84", "13", "firstWave", "C"],
 [791.141, "peak", "חישוב זרם ההלם", "מציבים את הזרם היעיל בלוח C ואת מקדם ההלם המעוגל.", "85:86", "13", "firstWave", "C"],
 [793.341, "peak-sub", "הצבת זרם הקצר ומקדם ההלם", "מציבים את הזרם ששמרנו לפני עיגול ואת המקדם שנבחר, 1.05.", "86:87", "13", "firstWave", "C"],
 [801.041, "peak-result", "זרם השיא בלוח C", "שומרים את התוצאה לפני העיגול לחישוב הכוח.", "87:88", "13", "firstWave", "C"],
 [808.041, "spacing", "מבט מקצה הפסים", "רואים שלושה חתכים צרים וגבוהים. המרחק בין מרכזי פסים סמוכים מסומן באות d.", "89", "14", "endView", "c"],
 [820.941, "center-spacing", "מרחק בין מרכזי הפסים", "מודדים ממרכז פס אחד למרכז הפס שלידו.", "90", "14", "endView", "c"],
 [827.041, "supports", "מבט לאורך הפס", "המרחק בין שני מבודדים סמוכים לאורך אותו פס מסומן באות l.", "91", "14", "spanC", "c"],
 [834.741, "force", "כוח בקצר תלת־מופעי", "מציבים זרם הלם בקילו־אמפר ושני מרחקים בסנטימטרים. זרם ההלם עולה בריבוע.", "89:92", "14", "spanC", "c"],
 [846.541, "denominator", "המכנה הוא 1,000", "לפי עמ׳ 14 מכפילים את המרחק בין מרכזי הפסים ב־100.", "92:93", "14", "spanC", "c"],
 [851.411, "force-result", "הכוח בין שתי תמיכות", "הכוח פועל לרוחב הפס. בחישוב השתמשנו במכנה 1,000.", "92:94", "14", "spanC", "c"],
 [857.711, "resistance-c", "איך הפס מתנגד לכפיפה?", "מודול החתך W תלוי במידות החתך ובכיוון הכוח.", "95", "14", "crossC", "c"],
 [865.611, "orientation", "דוגמת הסרגל", "משווים את אותו סרגל בשתי תנוחות. בשתיהן הלחיצה כלפי מטה.", null, null, "rulerC", "c"],
 [871.411, "lying", "כשהסרגל שוכב", "המידה הקטנה בכיוון הלחיצה. הסרגל מתכופף בקלות.", null, null, "rulerC", "c"],
 [875.811, "edge", "כשהסרגל עומד על הקצה הצר", "המידה הגדולה בכיוון הלחיצה. באותו כוח הסרגל מתכופף פחות.", null, null, "rulerC", "c"],
 [886.011, "side-force", "בפס הצבירה הכוח אופקי", "בניגוד ללחיצה על הסרגל, הכוח כאן פועל מהצד. לכן דווקא העובי הקטן נמצא בכיוון הכוח.", "95", "14", "crossC", "c"],
 [888.217, "square-b", "איזו מידה עולה בריבוע?", "בפס מאונך בכפיפה אופקית מעלים את העובי b בריבוע ומכפילים בגובה h.", "95", "14", "crossC", "c"],
 [894.617, "convert-c", "ממילימטרים לסנטימטרים", "מחלקים כל מידה ב־10 לפני שמציבים בנוסחת מודול החתך.", "96:97", "14", "crossC", "c"],
 [902.117, "w", "מודול החתך של הפס", "מציבים את המידות בסנטימטרים ומקבלים מודול חתך בסמ״ק.", "95:97", "14", "crossC", "c"],
 [907.217, "w-sub", "הצבה במודול החתך", "העובי הוא סנטימטר אחד והגובה שישה סנטימטרים.", "98", "14", "crossC", "c"],
 [910.517, "w-result", "מודול החתך שהתקבל", "יחידת המידה היא סנטימטר בשלישית. נשתמש בתוצאה במכנה של נוסחת המאמץ.", "98:99", "14", "crossC", "c"],
 [914.717, "stress", "מאמץ הכפיפה", "כופלים את הכוח במרווח בין התמיכות ומחלקים במכפלה של 12 במודול החתך.", "100", "14", "spanC", "limit"],
 [920.517, "stress-sub", "הצבת הכוח, המרווח ומודול החתך", "שומרים את ספרות הביניים של הכוח. המאמץ מתקבל בקג״כ לסמ״ר.", "100:101", "14", "spanC", "limit"],
 [930.517, "stress-result", "מאמץ הכפיפה שהתקבל", "משווים את המאמץ המחושב לגבול המותר לנחושת בשאלה.", "101:102", "14", "gauge", "limit"],
 [937.117, "check-c", "הפסים עומדים בבדיקת הכפיפה", "המאמץ קטן מ־1,250 קג״כ לסמ״ר. המסקנה מתייחסת לבדיקת הכפיפה בלבד.", "102:103", "14", "gauge", "limit"],
 [943.637, "recap-c", "מה כותבים בסעיף ג׳?", "מציינים את מקדם ההלם המעוגל ואת זרם השיא שחושב בעזרתו.", "87:88", "13", "recapC", "c"],
 [954.737, "recap-w", "מודול החתך של הפס", "מודול החתך הוא סנטימטר מעוקב אחד. מציבים אותו במכנה בנוסחת המאמץ.", "99", "14", "recapC", "c"],
 [957.691, "recap-stress", "מסקנה לסעיף ג׳", "המאמץ המחושב נמוך מהגבול המותר.", "102:103", "14", "gauge", "limit"],
 [966.991, "summary", "סיכום שלושת הסעיפים", "עקבנו אחרי זרם הקצר, בדקנו את המפסקים וחישבנו את המאמץ בפסים.", null, null, "paper", "diagram"],
 [971.491, "review-a", "א׳ · זרם התקלה בלוח C", "שני הכבלים הזהים בין A ל־B חולקים ביניהם את הזרם שווה בשווה.", "67", null, "finish", "AB"],
 [982.091, "review-b", "ב׳ · כושר ההפסקה", "כושר ההפסקה הוא 25 ק״א. רק בלוח A זרם הקצר המרבי גבוה ממנו.", null, null, "breakersC", "b"],
 [986.52, "review-c", "ג׳ · עמידות הפסים בכפיפה", "המאמץ המחושב קטן מהגבול המותר לנחושת בשאלה.", "102:103", "14", "gauge", "limit"],
 [993.02, "margin", "מה משמעות המרווח?", "המאמץ המחושב הוא כ־9.4% מהגבול המותר בבדיקת הכפיפה.", "103", "14", "gauge", "limit"],
 [1002.908, "closing", "סיכום התוצאות", "לכל לוח זרם קצר משלו. את עמידות הפסים בודקים לפי הזרם בלוח שבו הם מותקנים.", null, null, "recapAll", "diagram"]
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
