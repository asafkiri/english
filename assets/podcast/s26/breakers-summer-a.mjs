import {row as r,make,network3,labels,compare} from './summer-a-board.mjs';
import {box,line,arrow,text,flow,dot,gold,sky,mint,pale,pink,dim} from './board.mjs';
import {busbarRows,busbarScenes} from './breakers-busbars.mjs';

export const sizes=[[700,1740*700/1738]];
const ranges={
 intro:[0,8,40,683,107], data:[0,297,119,388,30], a:[0,37,226,646,49],
 b:[0,38,280,643,44], c:[0,39,329,644,70], limit:[0,342,409,343,28],
 diagram:[0,115,490,568,178], A:[0,121,541,177,112], AB:[0,180,494,242,80],
 outA:[0,241,540,55,32], inB:[0,370,540,52,32], cable:[0,180,494,102,44],
 B:[0,368,539,112,119], BC:[0,370,497,232,71], C:[0,557,522,122,131]
};
const tex=String.raw;
const nominal=tex`I_{K3ph}=\frac{U_n}{\sqrt{3}\cdot Z_K}`;
const splitCurrent=tex`I_{AB,1}=I_{AB,2}=\frac{12.04}{2}=6.02\,\mathrm{kA}`;
export const sections=[['intro','פתיחה'],['ask-a','א׳'],['ask-b','ב׳'],['ask-c','ג׳'],['summary','סיכום']];
// Each row starts at a spoken transition in audio/exams/2026-summer-a-3.m4a.
// Numeric references are lines of the shared solution, in the order heard.
export const rows=[
 r(0,'intro','קיץ 2026 א׳ · שאלה 3','פותחים את עמוד 4 ועוקבים אחרי הקו בין שני הלוחות.',null,null,'paper','diagram'),
 r(4.6,'outgoing','המפסק ביציאה מלוח A','מתחילים במפסק שבענף העליון, בדרך ללוח B.',null,null,'ends','outA'),
 r(8,'incoming','המפסק בכניסה ללוח B','עוקבים לאורך אותו קו עד המפסק שבצד השני.',null,null,'ends','inB'),
 r(10.8,'paradox','שני מפסקים עם אותו דירוג','לשניהם כושר הפסקה של 25 ק״א. מה יכול להשתנות בין קצות הקו?',null,null,'ends','AB'),
 r(47.4,'tools','מתכוננים לפתרון','ניעזר בשאלון, במחשבון מדעי, בנוסחאון פברואר 2026 ובספר התקנות.',null,null,'paper','intro'),
 r(61.8,'network','קוראים את השרטוט משמאל לימין','מתחילים בשנאי ועוקבים אחרי כיוון ההזנה.',null,null,'paper','diagram'),
 r(68.2,'transformer','מהשנאי ללוח A','המפסק הראשי נמצא בין השנאי לפסי הצבירה של לוח A.',null,null,'paper','A'),
 r(77.8,'first-run','מלוח A ללוח B','אורך הקטע הראשון הוא 70 מ׳.',null,null,'paper','AB'),
 r(84.8,'last-run','מלוח B ללוח C','הקטע השני באורך 30 מ׳ ומסתיים בלוח C.',null,null,'paper','BC'),
 r(91.5,'marking','קוראים את סימון הכבל','שימו לב לספרה שמחוץ לסוגריים ולנתונים שבתוכם.',null,null,'paper','cable'),
 r(97,'parallel','שני כבלים מקבילים','בכל כבל ארבעה גידים. שטח החתך של כל גיד הוא 120 ממ״ר.',null,null,'pair','cable'),
 r(111.4,'copper','שני כבלים במקום כבל עבה','בשאלה נבחרו שני כבלים נפרדים, שכל אחד מהם מחובר בין A ל־B.',null,null,'pair','AB'),
 r(126,'branches','הזרם מתפצל בין אותם שני לוחות','בכל מופע הזרם מתחלק בין שני נתיבים מקבילים וחוזר ומתאחד בלוח B.',null,null,'pair','AB'),

 r(137.7,'ask-a','א׳ · קצר בלוח C','מהו הזרם בכל מוליך מופע כשמתרחש קצר תלת־מופעי בפסי לוח C?',null,null,'paper','a'),
 r(151,'fault-c','מסמנים את הקצר המבוקש ב־C','הברק המודפס ליד A שייך לנתון על השנאי. הקצר שבסעיף א׳ נמצא בקצה השני.',null,null,'paths','C'),
 r(165.2,'source','זרם הקצר הנתון במוצא השנאי','הנתון מתייחס למתח נקוב. האם זה גם הזרם בלוח C?',null,null,'paper','data'),
 r(180.2,'at-a','קצר סמוך לשנאי','מניחים שלוח A צמוד למוצא השנאי כי לא נתונה עכבה נוספת ביניהם.',null,null,'route','A'),
 r(188.1,'to-c','מסלול הקצר עד לוח C','בדרך עוברים 70 מ׳ ועוד 30 מ׳. עכבות הכבלים מגבילות את זרם הקצר.',null,null,'paths','C'),
 r(206.2,'recover','מה מגלים מהזרם הנתון?','משתמשים בנתון במוצא השנאי כדי למצוא את עכבת המקור.',null,null,'route','data'),
 r(218,'nominal','זרם קצר במתח נקוב','בשאלה חישבו את הזרם במוצא השנאי לפי מתח שלוב של 400 וולט.',nominal,'11','volts','data'),
 r(226.8,'two-levels','מתח נקוב לעומת מתח מרבי','בשורה השנייה של הנוסחאון מופיע מקדם המתח 1.1.','14','11','volts','data'),
 r(240,'source-voltage','חילוץ עכבה מהנתון','משתמשים באותו מתח שלפיו חושב הזרם הנתון במוצא השנאי.',nominal,'11','volts','data'),
 r(255,'course','חישוב קצר מרבי לפי שיטת הקורס','בחישוב הזרם המרבי נשתמש במקדם 1.1 פעם אחת.','14','11','volts','C'),
 r(266.5,'calculator','הכנת המחשבון','בוחרים מצב מספרים מרוכבים וזוויות במעלות.',null,null,'keys','data'),
 r(274,'za','מבודדים את עכבת המקור','מחלקים את מתח המופע בזרם הקצר המרוכב שבשאלה.',tex`Z_A=\frac{U_n}{\sqrt{3}\cdot I_{kA}}`,'11','route','A'),
 r(279.2,'phase','המונה · מתח המופע','מחלקים את המתח השלוב בשורש שלוש.','0','11','route','data'),
 r(284.7,'phasor','המכנה · הזרם והזווית','מקלידים את הזרם בסוגריים, עם זווית של מינוס 85 מעלות.','0:1','11','route','data'),
 r(295.6,'units','מיחידות הזרם ליחידות העכבה','וולט חלקי קילו־אמפר נותן מילי־אוהם.','1:2','11','route','A'),
 r(304.1,'rect','עכבת המקור בצורה קרטזית','שומרים במחשבון את הרכיב הממשי ואת הרכיב המדומה לחיבור עם הכבלים.','1:2','11','route','A'),

 r(317.5,'ab','עכבה של כבל אחד בין A ל־B','מתחילים מכבל יחיד. בעמוד 13 מחפשים את הנוסחאות של קו הולכה.','3','13','pair','AB'),
 r(324,'ab-data','נתונים לכבל אחד','אורך כל כבל 70 מ׳. חתך גיד אחד הוא 120 ממ״ר ומוליכות הנחושת היא 58.',tex`l=70\,\mathrm{m},\quad F=120\,\mathrm{mm^2}`,'13','pair','AB'),
 r(329,'ab-r','התנגדות של כבל אחד','מציבים את האורך במטרים ומכפילים באלף להמרה מאוהם למילי־אוהם.',tex`R_1=\frac{1000\cdot70}{58\cdot120}`,'13','pair','AB'),
 r(338.2,'ab-r-value','התנגדות הגיד במילי־אוהם','שומרים את הערך לפני עיגול.',tex`R_1=\frac{1000\cdot70}{58\cdot120}\approx10.057\,\mathrm{m\Omega}`,'13','pair','AB'),
 r(342,'ab-x','היגב של כבל אחד','היגב של 0.08 אוהם לק״מ שווה ל־0.08 מילי־אוהם למטר.',tex`X_1=0.08\cdot70\,\mathrm{m\Omega}`,'13','pair','AB'),
 r(347.4,'ab-one','התוצאה לכבל יחיד','מחברים את ההתנגדות וההיגב לעכבה מרוכבת של כבל אחד.',tex`X_1=0.08\cdot70=5.6\,\mathrm{m\Omega}`,'13','pair','AB'),
 r(352,'ab-pair','שני כבלים זהים במקביל','לשני הכבלים אותה עכבה. שניהם מתחילים בלוח A ומסתיימים בלוח B.',tex`Z_1=Z_2\approx(10.057+j5.6)\,\mathrm{m\Omega}`,'13','pair','AB'),
 r(362.7,'ab-half','מה משתנה בחיבור מקבילי?','בשני נתיבים זהים גם ההתנגדות וגם ההיגב קטנים לחצי.',tex`Z_{AB}=\frac{Z_1 Z_2}{Z_1+Z_2}=\frac{Z_1}{2}`,'13','pair','AB'),
 r(372.9,'ab-equiv','העכבה השקולה בין A ל־B','בעיגול לשלוש ספרות אחרי הנקודה ההתנגדות היא 5.029 מילי־אוהם. ממשיכים עם הערך המלא במחשבון.','4:5','13','pair','AB'),
 r(379.6,'zb','עוצרים בלוח B','מחברים את עכבת המקור לעכבה השקולה של שני הכבלים.','8','13','route','B'),
 r(387.5,'zb-sum','חיבור רכיבים מאותו סוג','מחברים התנגדות להתנגדות והיגב להיגב.','8:9','13','route','B'),
 r(390,'zb-value','שומרים את העכבה עד B','נחזור לתוצאה הזאת כשנבדוק את המפסקים בלוח B בסעיף ב׳.','8:10','13','route','B'),
 r(401.8,'bc-data','מלוח B ללוח C יש כבל אחד','האורך 30 מ׳ ושטח החתך של כל גיד 50 ממ״ר. כאן אין חלוקה בשתיים.','3','13','route','BC'),
 r(412.3,'bc','ההתנגדות בקטע B–C','בעיגול לשלוש ספרות אחרי הנקודה מתקבלים 10.345 מילי־אוהם.','6','13','route','BC'),
 r(419.3,'bc-x','ההיגב בקטע B–C','כופלים את ההיגב למטר באורך הכבל היחיד.','6:7','13','route','BC'),
 r(425.3,'bc-why','מדוע לכבל הקצר התנגדות גדולה יותר?','בקטע הראשון שני נתיבים עם 120 ממ״ר למופע בכל כבל. בקטע השני נתיב יחיד של 50 ממ״ר.','3','13','route','BC'),
 r(445.7,'zc','מחברים את העכבות עד C','מוסיפים לעכבה ששמרנו בלוח B את עכבת הכבל האחרון.','11:12','13','route','C'),
 r(449,'zc-value','עכבת מסלול הקצר עד C','מציגים את רכיבי העכבה בעיגול לשלוש ספרות אחרי הנקודה.','11:13','13','route','C'),
 r(455.2,'zc-angle','מעבר לגודל ולזווית','ממירים את הסכום לצורה קוטבית. לעכבה זווית חיובית.',tex`Z_C\approx21.10\angle40.23^\circ\,\mathrm{m\Omega}`,'13','route','C'),
 r(465.7,'nominal-c','בדיקת ביניים במתח נקוב','מחשבים תחילה ב־400 וולט לצורך השוואה. עדיין לא חישבנו את הזרם המרבי.',nominal,'11','volts','C'),
 r(471.4,'nominal-sub','הצבה במתח נקוב','מחלקים את מתח המופע בגודל העכבה עד C.',tex`|I_{kC}|=\frac{400}{\sqrt{3}\cdot |Z_C|}`,'11','volts','C'),
 r(476,'nominal-value','תוצאת ביניים במתח נקוב','זהו זרם ההשוואה לפני השימוש במקדם המתח.',tex`|I_{kC}|\approx\frac{400}{\sqrt{3}\cdot21.1012}\approx10.94\,\mathrm{kA}`,'11','volts','C'),
 r(480.8,'max-c','זרם הקצר המרבי בלוח C','לפי שיטת הקורס מכפילים את המתח הנקוב ב־1.1 פעם אחת.','14:15','11','volts','C'),
 r(486.7,'max-result','הזרם המרבי בפסי לוח C','שומרים את הערך במחשבון לפני העיגול. כעת נבדוק כמה זורם בכל מוליך מופע.','14:15','11','volts','C'),
 r(497.6,'bc-current','תיקון לקריינות · 12.04 ק״א','בקטע B–C יש כבל אחד. בכל מוליך מופע עובר מלוא זרם הקצר של אותו מופע.',null,null,'route','BC'),
 r(503.6,'split-how','מה עובר בשני הכבלים בין A ל־B?','הזרם מתחלק שווה בשווה בין שני כבלים זהים באותו מופע.',null,null,'route','AB'),
 r(509.8,'per-cable','הזרם בכל כבל בין A ל־B','מחלקים את זרם המופע בשניים, כמספר הכבלים המקבילים.',splitCurrent,null,'finish','AB'),
 r(516.7,'recap-current','תיקון לקריינות · 12.04 ק״א','זהו הזרם בלוח C ובכבל היחיד שבין B ל־C.',null,null,'finish','BC'),
 r(522.7,'split','סיכום סעיף א׳ · חלוקת הזרם','בקטע B–C עובר כל זרם המופע. בין A ל־B עובר חצי ממנו בכל כבל.',splitCurrent,null,'finish','AB'),

 r(531.1,'ask-b','ב׳ · כושר הפסקה','לכל המפסקים כושר הפסקה של 25 ק״א. בודקים כל מפסק במקום שבו הוא מותקן.',null,null,'paper','b'),
 r(547,'rule','תקנה 9(ב) · עמוד דפוס 375','מחפשים בפרק העוסק במבטח להגנה בפני זרם קצר בלבד.',null,'§375ב','paper','b'),
 r(562.1,'local','בודקים את הקצר במקום ההתקנה','לפי הנתונים בשאלה נדרש כושר הפסקה גדול מזרם הקצר המרבי הצפוי. אין נתונים לתיאום הגנת גיבוי.',null,'§375ב','limits','b'),
 r(567,'compare','זרם צפוי מול כושר הפסקה','הרשת קובעת את זרם הקצר הצפוי. כושר ההפסקה הוא נתון של המפסק.',null,null,'limits','b'),
 r(581.6,'expected','הזרם שהרשת יכולה לספק','זרם הקצר המרבי משתנה לפי העכבה עד נקודת התקלה.',null,null,'limits','diagram'),
 r(586.7,'rating','הנתון של המפסק','בכל הלוחות נתון אותו כושר הפסקה של 25 ק״א.',null,null,'limits','b'),
 r(595.7,'criterion','איך בודקים התאמה?','משווים את כושר ההפסקה לזרם המרבי הצפוי במקום המפסק.',tex`25\,\mathrm{kA}>|I_{k\max}|`,'§375ב','limits','b'),
 r(601.8,'a-check','בודקים את לוח A','במוצא השנאי נתון זרם קצר במתח נקוב. צריך לחשב את הזרם המרבי.',null,null,'route','A'),
 r(609,'a-max','מזרם הקצר הנתון לזרם המרבי','עכבת המקור נשארת קבועה. לכן הגדלת המתח פי 1.1 מגדילה באותו יחס את זרם הקצר.','16','11','route','A'),
 r(612.1,'a-result','זרם קצר מרבי בלוח A','מכפילים את גודל זרם הקצר הנתון ב־1.1.',tex`1.1\cdot27.3=30.03\,\mathrm{kA}`,'11','ratings','A'),
 r(617.8,'a-verdict','לוח A · כושר ההפסקה אינו מספיק','בכניסה ובארבע היציאות נדרש כושר הפסקה גדול מ־30.03 ק״א. חמשת המפסקים אינם מתאימים.',null,'§375ב','ratings','A'),
 r(625,'b-check','חוזרים לעכבה ששמרנו בלוח B','בקצר בלוח B משתתפים המקור והקטע A–B בלבד.','8:10','13','route','B'),
 r(633.7,'b-max','זרם קצר מרבי בלוח B','במונה מציבים 1.1 כפול 400 וולט. במכנה משתמשים בעכבה עד B.','17','11','route','B'),
 r(641.2,'b-result','משווים את הזרם בלוח B לדירוג','זרם הקצר המרבי הצפוי בלוח B נמוך מכושר ההפסקה של המפסקים.','17:18','11','ratings','B'),
 r(650.6,'b-verdict','לוח B · ארבעת המפסקים מתאימים','הבדיקה חלה על מפסק הכניסה ועל שלושת מפסקי היציאה.',null,null,'ratings','B'),
 r(654.4,'c-check','מה קורה בלוח C?','חוזרים לתוצאה מסעיף א׳. היא כבר כוללת את מקדם המתח.','14:15','11','route','C'),
 r(656.2,'c-result','זרם קצר מרבי בלוח C','גם כאן כושר ההפסקה גדול מזרם הקצר המרבי הצפוי.',null,null,'ratings','C'),
 r(664,'c-verdict','לוח C · ארבעת המפסקים מתאימים','מפסק הכניסה ושלושת מפסקי היציאה עומדים בבדיקה.',null,null,'ratings','C'),
 r(667,'why','חוזרים לשני המפסקים שבפתיחה','אותו קו ואותו דירוג, אבל מיקום התקלה שונה.',null,null,'ends','AB'),
 r(676.8,'fault-a','קצר ליד המפסק שביציאה מ־A','בקצר סמוך ללוח A עכבת הכבלים ל־B אינה במסלול הקצר.',null,null,'ends','outA'),
 r(684.5,'fault-b','קצר ליד המפסק שבכניסה ל־B','כאן הזרם עובר גם בקטע שאורכו 70 מ׳. תוספת העכבה מקטינה את זרם הקצר.',null,null,'ends','inB'),
 r(698.2,'recap-b','סיכום סעיף ב׳ · בדיקה לפי לוח','חמשת המפסקים בלוח A אינם מתאימים. ארבעת המפסקים בכל אחד מהלוחות B ו־C מתאימים.',null,'§375ב','ratings','b'),
 ...busbarRows
];

export const notes=['12.04 ק״א בלוח C · 6.02 ק״א בכל כבל בקטע A–B','כושר ההפסקה מספיק ב־B וב־C בלבד','117.18 < 1250 kgf/cm² · מתאים'];
export const quizzes={split:['מה זורם בכל אחד משני כבלי A–B?','6.02 ק״א','12.04 ק״א','הכבלים זהים ובמקביל ולכן הזרם מתחלק שווה.'],why:['למה B שונה מ־A?','עכבת הקו','כושר הפסקה שונה','דירוג המפסקים זהה, אבל זרם הקצר המקומי שונה.'],w:['איזו מידה מועלית בריבוע?','המידה בכיוון הכפיפה','תמיד המידה הגדולה','לפי כיוון הכפיפה של הפס.']};

function ends(t,images,[,id]){
 const atA=id==='fault-a', atB=id==='fault-b', first=id==='outgoing';
 const a=atB?dim:atA?pink:sky,b=first||atA?dim:mint;
 let out=line(80,98,80,312,a,7)+line(640,98,640,312,b,7)
  +text(80,62,'A',a,38)+text(640,62,'B',b,38)+line(80,200,640,200,dim,5);
 if(!first&&!atA)out+=arrow(199,200,515,200,gold,t,0,6);
 for(const [x,c] of [[159,a],[561,b]])out+=box(x-37,165,74,70,'#183347',c)
  +line(x-23,200,x+23,200,c,5)+dot(x-23,200,c,6)+dot(x+23,200,c,6)
  +text(x,135,'25 kA',c,29);
 if(atA||atB)out+=text(atA?159:561,290,atA?'30.03 kA':'20.13 kA',atA?pink:mint,31);
 return out+text(360,371,first?'יציאה מלוח A':atA?'קצר בצד המקור':atB?'קצר אחרי 70 מטרים':'שני קצוות של אותו קו',pale,34);
}

// The single-cable calculation, physical pair and equivalent impedance are
// separate states. Seeking directly into any one of them needs no history.
function pair(t,images,[,id]){
 const single=['ab','ab-data','ab-r','ab-r-value','ab-x','ab-one'].includes(id);
 const split=['branches','ab-pair','ab-half','ab-equiv'].includes(id);
 const value={
  'ab-r':'R₁ = ?', 'ab-r-value':'R₁ ≈ 10.057 mΩ', 'ab-x':'R₁ ≈ 10.057 mΩ',
  'ab-one':'Z₁ ≈ (10.057 + j5.6) mΩ', 'ab-pair':'Z₁ = Z₂',
  'ab-half':'ZAB = Z₁ / 2', 'ab-equiv':'ZAB ≈ (5.029 + j2.800) mΩ'
 }[id] || (single?'כבל אחד מתוך שניים':'2 × (4 × 120 mm²)');
 let out='';
 for(const [x,k] of [[72,'A'],[648,'B']])out+=line(x,90,x,315,pale,6)+text(x,60,k,pale,38);
 for(const [i,y] of [135,270].entries()){
  const active=!i||!single, c=active?(i?mint:sky):dim;
  const label=split&&id!=='branches'?(i?'Z₂':'Z₁'):'4 × 120 mm²';
  out+=line(72,y,648,y,c,5);
  if(split)out+=flow('M72 '+y+'H648',t,c);
  out+=box(247,y-30,226,60,'#142d40',c)+text(360,y+10,label,c,30)
   +dot(72,y,c)+dot(648,y,c);
  if(active)out+=text(156,y-20,'70 m',c,26);
 }
 return out+box(39,346,642,70,'#152f46')+text(360,393,value,gold,33);
}

// A highlighted route ends at the board in the narration, including on pause.
function route(t,images,[,id,,,,,,focus]){
 const localA=focus==='A'||focus==='data',lastOnly=focus==='BC'&&id!=='bc-why';
 const ab=localA||lastOnly?dim:sky,bc=focus==='C'||focus==='BC'||id==='split-how'?mint:dim;
 const source=focus==='BC'||id==='split-how'?dim:gold;
 let out=box(14,164,112,76,'#183347',source)+text(70,212,'Zₐ',source,34)+line(126,202,182,202,source,5);
 for(const [x,k,c] of [[182,'A',lastOnly?dim:pale],[433,'B',localA?dim:pale],[676,'C',bc]])out+=line(x,92,x,303,c,5)+text(x,61,k,c,36);
 for(const y of [133,269]){
  out+=line(182,y,433,y,ab,5);
  if(ab!==dim)out+=flow('M182 '+y+'H433',t,ab);
  out+=text(307,y-21,id==='bc-why'?'120 mm²':id==='split-how'?'I / 2':'70 m',ab,28);
 }
 out+=line(433,202,676,202,bc,5);
 if(bc!==dim)out+=flow('M433 202H676',t,mint);
 out+=text(555,179,id==='bc-why'?'50 mm²':'30 m',bc,28);
 const label={
  'at-a':'A · 27.3 kA','recover':'Zₐ = ?','za':'Zₐ = ?','phase':'400 V / √3',
  'phasor':'27.3 ∠ −85° kA','units':'V / kA = mΩ','rect':'Zₐ ≈ (0.737 + j8.427) mΩ',
  'a-check':'A · 27.3 kA','a-max':'1.1 × 27.3 kA','b-check':'ZB ≈ (5.766 + j11.227) mΩ',
  'b-max':'1.1 × 400 V = 440 V','c-check':'ZC ≈ 21.10 ∠ 40.23° mΩ',
  'zb-value':'ZB ≈ (5.766 + j11.227) mΩ','bc-data':'B–C · 4 × 50 mm²','bc':'RBC ≈ 10.345 mΩ',
  'bc-x':'ZBC ≈ (10.345 + j2.4) mΩ','bc-why':'RAB ≈ 5.029 mΩ   ·   RBC ≈ 10.345 mΩ',
  'bc-current':'B–C · 12.04 kA','split-how':'I = 12.04 kA',
  'zc-value':'ZC ≈ (16.111 + j13.627) mΩ','zc-angle':'ZC ≈ 21.10 ∠ 40.23° mΩ'
 }[id] || (focus==='B'?'ZB = Zₐ + ZAB':'ZC = ZB + ZBC');
 return out+box(17,339,686,75,'#152f46')+text(360,389,label,id==='bc-current'?pink:gold,id==='bc-why'?28:33);
}

function volts(t,images,[,id]){
 const showBoth=['two-levels','course','max-c','max-result'].includes(id);
 const check=['nominal-value','max-c','max-result'].includes(id);
 const items=[['מתח נקוב',400,check?'10.94 kA':'',sky]];
 if(showBoth)items.push(['קצר מרבי',440,id==='max-result'?'12.04 kA':'',gold]);
 return items.map(([title,v,answer,c],i)=>{
  const y=items.length===1?186:86+i*194;
  return text(360,y-25,title,c,32)+box(63,y,594,59,'#183347')
   +box(63,y,594*v/440,59,i?'#644924':'#224d72')
   +text(360,y+41,i?'1.1 × 400 V = 440 V':'400 V',pale,34)
   +text(360,y+105,answer,c,36);
 }).join('');
}
function limits(t,images,[,id]){
 const active=id==='expected'?sky:id==='rating'?gold:pale;
 return labels([['זרם קצר מרבי צפוי','Ik max = ?',id==='rating'?dim:sky],
   ['כושר הפסקה של המפסק','25 kA',id==='expected'?dim:gold]],t)
   +text(360,394,id==='criterion'?'25 kA &gt; Ik max':'בודקים בכל לוח בנפרד',active,30);
}
function ratings(t,images,[,id,,,,,,focus]){
 const series=[['A',30.03],['B',20.13],['C',12.04]];
 return compare(series.slice(0,focus==='A'?1:focus==='B'?2:3),25,34,t,'kA','זרם הקצר מול כושר ההפסקה');
}
export const {marks,draw}=make(3,rows,sizes,ranges,{
 ...busbarScenes,ends,pair,route,volts,limits,ratings,
 keys:t=>labels([['מספרים מרוכבים','CMPLX'],['מעלות','DEG']],t),
 paths:t=>network3('paths',t),finish:t=>network3('finish',t)
});
