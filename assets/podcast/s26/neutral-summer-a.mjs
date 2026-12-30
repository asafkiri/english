import {readParts,chapters,lessonRows} from '../../neutral-chapters.mjs?v=star26a1';
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,2368*700/1734]];
const ranges={intro:[65,74,624,91],data:[85,133,604,33],table:[98,208,589,177],b1:[98,281,589,35],b2:[98,315,589,35],b3:[98,349,589,35],network:[75,462,584,240],a:[325,770,338,27],b:[92,794,572,27],c:[98,818,566,49],d:[8,870,658,47],e:[173,923,491,25]};
const cut=()=>path('M316 595l18 20m0 -20l-18 20','#bd3531',4);
function marking(k){
 if(k==='return'||k==='cut')return path(k==='cut'?'M625 490V606H338 M311 606H105V679':'M625 490V606H105V679','#0c9b83',6,'opacity=".65"')+(k==='cut'?cut():arrow(450,606,392,606,'#067a65'));
 return highlight(ranges[k]||ranges.network);
}
export const sections=[['intro','פתיחה'],['ask-a','א׳'],['ask-b','ב׳'],['ask-c','ג׳'],['ask-d','ד׳'],['ask-e','ה׳'],['summary','סיכום']];
const r=(t,id,h,d,f,page,scene,mark)=>[t,id,h,d,f,page,scene,mark];
// The player shows the printed line once, above its substitutions from the shared solution.
export const originalLines=new Set([0, 3, 7, 9, 30, 34, 45, 55, 62, 70, 78, 87, 94, 105]);
export const rows=[
r(0, "intro", "קיץ 2026 א׳ · שאלה 1", "בעמ׳ 2 בשאלון מסמנים את A על מוליך האפס שבין N1 ל־N2.", null, null, "paper:network", "network"),
r(5.1, "point-a", "איפה הנתק?", "עוקבים אחרי המוליך מ־N2 אל N1. בנקודה A ייפתח המסלול בסעיף ב׳.", null, null, "paper:network", "cut"),
r(12, "what-if", "מה קורה למתח אחרי הנתק?", "נבדיל בין הזרם במוליך הפתוח ובין מתח נקודת החיבור של העומסים ביחס לאדמה.", null, null, "cut", "cut"),
r(26.6, "goal", "כוכב לא מאוזן", "שלושה עומסים השראיים שונים. נבדוק את זרם האפס, ואז את המתח בנקודת הכוכב.", null, null, "circuit", "network"),
r(39.8, "paper", "שאלון 90624 · שאלה 1", "חמישה סעיפים, 20 נקודות. נתחיל כשהאפס מחובר.", null, null, "paper:intro", "intro"),
r(48, "switch", "מה מחברים ואיפה?", "אחרי הנתק נבדוק בנפרד מה משתנה בחיבור הקבלים.", null, null, "circuit", "network"),
r(54, "plan", "מכינים את הדף", "שלושה חלקים: חיבור זרמים, משפט מילמן ומשולש הספקים.", null, null, "overview", "intro"),
r(66, "tools", "מכינים דף, מחשבון ונוסחאון", "נשתמש בנוסחאון מה״ט מפברואר 2026, בעמודים 3, 4, 6 ו־16.", null, null, "overview", "intro"),
r(78.5, "direction", "חץ החזרה", "נבחר את זרם האפס מ־N2 אל N1.", null, null, "return", "return"),
r(83.1, "star-node", "מתח נקודת הכוכב", "אחרי הנתק נחשב את מתח N2 ביחס ל־N1 לפי עמ׳ 4.", null, null, "cut", "cut"),
r(88.4, "plan2", "הצעד השלישי", "משלימים את משולש ההספקים ובודקים את השפעת הקבלים.", null, null, "overview", "c"),
r(93.1, "calculator", "מצב מחשבון", "נבחר מצב מספרים מרוכבים ונגדיר זוויות במעלות.", null, null, "calculator", "intro"),
r(106.5, "imaginary", "היחידה המדומה", "האות i במחשבון מסמנת את אותה יחידה מדומה שאנחנו מסמנים באות j בחשמל.", null, null, "calculator", "intro"),
r(112.9, "polar-keys", "הצגה לפי גודל וזווית", "בדגמים כגון fx-991ES PLUS בוחרים המרה לצורה קוטבית. סדר המקשים תלוי בדגם המחשבון.", null, null, "calculator", "intro"),
r(125.2, "data", "נתוני הרשת", "400 וולט בין פאזות, 50 הרץ. העומסים מחוברים בכוכב והעכבה של הרשת זניחה.", null, null, "paper:data", "data"),
r(137, "table", "נתוני שלושת העומסים", "כל שורה מייצגת עומס אחד. ההספק המדומה נתון בקילו־וולט־אמפר.", null, null, "paper:table", "table"),
r(143.5, "load1", "עומס L1", "55 קו״א, מקדם הספק 0.8 השראי.", null, null, "paper:table", "b1"),
r(148.6, "load2", "עומס L2", "80 קו״א, מקדם הספק 0.84 השראי.", null, null, "paper:table", "b2"),
r(153.2, "load3", "עומס L3", "35 קו״א, מקדם הספק 0.75 השראי.", null, null, "paper:table", "b3"),
r(160, "nodes", "N₁ ו־N₂", "N₁ מוארקת במקור. N₂ היא נקודת חיבור העומסים.", null, null, "circuit", "network"),
r(169, "ask-a", "א׳ · זרם האפס", "מחפשים גודל וזווית של זרם החזרה מ־N₂ אל N₁.", null, null, "paper:a", "a"),
r(182, "return", "מסלולי הזרמים", "שלושה זרמים מגיעים לנקודת העומס; הסכום המרוכב חוזר דרך האפס.", null, null, "return", "return"),
r(196.3, "voltage", "מתח שלוב ומתח מופעי", "השורה בעמ׳ 3 מתייחסת למתחי מקור סימטריים. העומסים יכולים להיות שונים.", "0", "3", "circuit", "data"),
r(202, "line", "הנתון הוא מתח שלוב", "כל ענף מחובר בין מופע לאפס. מחלקים בשורש שלוש.", "0:1", "3", "paper:data", "data"),
r(206.4, "phase", "מתח של ענף אחד", "שומרים את המנה המלאה במחשבון.", "0:2", "3", "phases", "network"),
r(212.9, "angles", "בוחרים ייחוס", "המופע הראשון בזווית אפס. הזוויות נמדדות ביחס לאותו ציר.", "3:6", "3", "phases", "network"),
r(225.9, "formula", "הזרם בפאזה", "בתחתית עמ׳ 3 בוחרים בשוויון שמתאים להספק המדומה ולמתח של אותו ענף.", "7", "3", "phases", "table"),
r(232, "pf-angle", "איך מוצאים את זווית הפיגור?", "מחשבים קוסינוס הפוך של מקדם ההספק במצב מעלות.", "9:10", "6", "phases", "table"),
r(244, "lagging", "עומס השראי", "לכל זרם מחסרים את זווית הפיגור מזווית המתח של אותו מופע.", "9:11", "6", "phases", "table"),
r(255.7, "current1", "זרם בענף L1", "ממירים את ההספק לוולט־אמפר ומחלקים במתח המופע ששמרנו.", "12:13", "3", "i0", "b1"),
r(267.3, "angle1", "זווית הזרם בענף L1", "המתח הראשון הוא הייחוס. הפיגור מתקבל בזווית שלילית.", "14:15", "6", "i0", "b1"),
r(275.2, "current1-result", "הזרם במופע L1", "שומרים את התוצאה וממירים אותה לצורה מלבנית לקראת החיבור.", "16:17", null, "i0", "b1"),
r(282.9, "current2", "זרם בענף L2", "ממירים את ההספק לוולט־אמפר ומחלקים במתח המופע ששמרנו.", "18:19", "3", "i1", "b2"),
r(289.5, "angle2", "זווית הזרם בענף L2", "מתחילים במינוס 120° ומחסרים את הפיגור.", "20:21", "6", "i1", "b2"),
r(295.6, "current2-result", "הזרם במופע L2", "שומרים את התוצאה וממירים אותה לצורה מלבנית לקראת החיבור.", "22:23", null, "i1", "b2"),
r(301.9, "current3", "זרם בענף L3", "ממירים את ההספק לוולט־אמפר ומחלקים במתח המופע ששמרנו.", "24:25", "3", "i2", "b3"),
r(305.8, "angle3", "זווית הזרם בענף L3", "מתחילים בפלוס 120° ומחסרים את הפיגור.", "26:27", "6", "i2", "b3"),
r(310.3, "current3-result", "הזרם במופע L3", "שומרים את התוצאה וממירים אותה לצורה מלבנית לקראת החיבור.", "28:29", null, "i2", "b3"),
r(317.1, "lag", "זווית חיובית בעומס השראי", "הזרם ב־78.59° מפגר אחרי המתח שלו ב־120°. הפיגור הוא 41.41°.", "27", "6", "i2", "b3"),
r(338.2, "sum", "זרם האפס לפי עמ׳ 3", "מחברים פאזורים ראש לזנב. הממשיים מתחברים לחוד והמדומים לחוד.", "30:31", "3", "sum", "return"),
r(347.3, "sum-rect", "מהכוכב אל המקור", "הזרם מ־N2 אל N1. שני הרכיבים שליליים.", "32", "3", "sum", "return"),
r(350.1, "answer-a", "תשובה א׳ · זרם האפס", "ממירים לגודל וזווית ושומרים את התוצאה המלאה למונה בסעיף ב׳.", "33", "3", "sum", "return"),
r(363.8, "ask-b", "ב׳ · נתק בנקודה A", "נדרש מתח N2 ביחס לאדמה. N1 נשארת מוארקת.", null, null, "paper:b", "b"),
r(372, "break", "מסלול החזרה נפתח", "זרם האפס מתאפס בנתק. שלושת העומסים נשארים מחוברים בצד ימין.", null, null, "cut", "cut"),
r(376.8, "impedance", "עכבות קבועות", "בשוויון האחרון בעמ׳ 3 כופלים בעכבה ומחלקים בזרם. משתמשים בנתוני המצב התקין.", "34:38", "3", "cut", "cut"),
r(382.1, "z1", "עכבת ענף 1", "בחילוק מחלקים גדלים ומחסרים את זווית הזרם מזווית המתח.", "39:40", "3", "i0", "b1"),
r(385.35, "z2", "עכבת ענף 2", "בחילוק מחלקים גדלים ומחסרים את זווית הזרם מזווית המתח.", "41:42", "3", "i1", "b2"),
r(388.2, "z3", "עכבת ענף 3", "בחילוק מחלקים גדלים ומחסרים את זווית הזרם מזווית המתח.", "43:44", "3", "i2", "b3"),
r(391.2, "millman", "עמ׳ 4 · מתח נקודת הכוכב", "סעיף 1.2 מתאים לחיבור כוכב ללא מוליך אפס. מציבים ערכים מרוכבים במונה ובמכנה.", "45", "4", "floating", "cut"),
r(398, "sub-u", "שלוש המנות במונה", "כל מתח מקור מחולק בעכבה של אותו ענף.", "46", "4", "floating", "cut"),
r(405.9, "numerator", "למה המונה מוכר?", "בכל מנה מתקבל זרם הענף שלפני הנתק. באפס הפתוח עצמו אין זרם.", "47", "4", "return", "return"),
r(415.5, "numerator-sum", "התוצאה ששמרנו בסעיף א׳", "מציבים את הסכום המרוכב השמור, כולל הזווית שלו.", "48", "4", "sum", "return"),
r(422.9, "denominator", "סכום המוליכויות", "מקיפים כל עכבה בסוגריים ומחברים את שלושת ההופכיים. היחידה היא סימנס.", "49:50", "4", "floating", "cut"),
r(428, "denominator-value", "המכנה בסימנס", "שומרים גם את הרכיב המדומה השלילי.", "51", "4", "floating", "cut"),
r(430.9, "neutral", "מחלקים מונה במכנה", "סוגריים סביב כל המונה וסביב כל המכנה. אמפר חלקי סימנס נותן וולט.", "52", "4", "floating", "cut"),
r(433.5, "neutral-result", "המתח של N2 ביחס לאדמה", "ממירים את המנה להצגה קוטבית. N1 היא נקודת האפס של המדידה.", "53:54", "4", "floating", "cut"),
r(440.2, "meaning", "נקודת הכוכב צפה", "הפוטנציאל של N2 משתנה. המוליכים במעגל נשארים במקומם.", "54", "4", "floating", "cut"),
r(445, "shift", "המתחים על העומסים", "בעמ׳ 4, במונה של כל זרם, מחסרים את מתח הכוכב מהמתח של אותו מופע.", "55", "4", "shift", "cut"),
r(448.6, "shift2", "מתח נמוך יותר על L2", "גודל ההפרש הוא כ־189 וולט.", "57:58", "4", "shift", "b2"),
r(451.3, "shift3", "מתח גבוה יותר על L3", "אותה הסטה של נקודת הכוכב מעלה את המתח על העומס השלישי.", "60:61", "4", "shift", "b3"),
r(456.1, "answer-b", "תשובה ב׳ · אפס צף", "זרם האפס במוליך הפתוח הוא אפס. המתח בין קצות הנתק הוא כ־55.25 וולט.", "54", "4", "floating", "cut"),
r(481.3, "ask-c", "ג׳ · שיפור מקדם ההספק", "נדרשים הספק הסוללה כולה וקיבול כל אחד משלושת הקבלים.", null, null, "paper:c", "c"),
r(491.5, "connected", "חזרה למצב התקין", "הנתק הוגדר בסעיף ב׳. מכאן מניחים שמוליך האפס מחובר כרגיל.", null, null, "circuit", "return"),
r(498.4, "conjugate", "הספק מרוכב לפי עמ׳ 6", "הכוכבית מציינת צמוד מרוכב. משנים את סימן זווית הזרם.", "62", "6", "power", "table"),
r(506.1, "first-power", "ההספק בענף הראשון", "מצמידים את הזרם בלבד. ממירים וולט־אמפר לקילו־וולט־אמפר.", "62:65", "6", "power", "b1"),
r(514, "next-power", "צמוד הזרם בענף השני", "מינוס 120° ועוד 152.86° נותנים זווית הספק חיובית.", "66:67", "6", "power", "b2"),
r(518, "last-power", "צמוד הזרם בענף השלישי", "מחסרים 78.59° מ־120°. גם כאן העומס השראי.", "68:69", "6", "power", "b3"),
r(521.3, "power", "מחברים שלושה הספקים", "בתחתית עמ׳ 4 כל מכפלה מייצגת ענף אחד מהטבלה.", "70:71", "4", "power", "table"),
r(526, "pq", "הספק פעיל ותגובתי", "מחברים ממשי עם ממשי ומדומה עם מדומה. שומרים את הסכום לפני עיגול.", "72:74", "4", "power", "table"),
r(531.1, "present", "זווית ההספק הקיימת", "ממירים את הסכום לצורה קוטבית ושומרים את הזווית.", "75:77", "6", "power", "table"),
r(538.5, "target", "הספק הסוללה לפי עמ׳ 16", "מציבים את הזווית הקיימת ואת הזווית המתאימה למקדם ההספק הרצוי.", "78:80", "16", "target", "c"),
r(542.1, "second-term", "בודקים את האיבר השני", "זה ההספק התגובתי שיישאר ברשת בכוכב, כשמקדם ההספק יהיה 0.93.", "81:82", "16", "target", "c"),
r(550.1, "compensation", "מציבים בנוסחה המלאה", "ההפרש נותן את ההספק לכל שלושת הקבלים יחד.", "83:84", "16", "target", "c"),
r(556.5, "per-cap", "הספק קבל יחיד", "מחלקים בשלושה כדי לדעת כמה מספק קבל אחד. בנוסחת הקיבול נחזור להספק הסוללה כולה.", "85:86", "16", "star", "c"),
r(571, "cap-formula", "קיבול כל קבל בכוכב", "הגורם 3 כבר נמצא במכנה. במונה מציבים את הספק הסוללה בוואר.", "87", "16", "star", "c"),
r(578.8, "cap-units", "התאמת יחידות", "מכפילים באלף כדי לעבור לוואר. מתח הקבל הוא המתח המופעי.", "88:89", "16", "star", "c"),
r(584.5, "cap-sub", "כל מתח המופע בריבוע", "מקיפים את המנה בסוגריים לפני ההעלאה בריבוע. התוצאה בפרד.", "90:91", "16", "star", "c"),
r(594, "answer-c", "תשובה ג׳ · קיבול של כל קבל", "מכפילים במיליון למעבר למיקרו־פרד. להמשך שומרים את הקיבול לפני העיגול.", "92:93", "16", "star", "c"),
r(610.7, "ask-d", "ד׳ · מעבר מכוכב למשולש", "שלושת הקבלים נשארים זהים. רק נקודות החיבור משתנות.", null, null, "paper:d", "d"),
r(617, "connections", "משווים מתח על קבל אחד", "בכוכב המתח המופעי הוא כ־230.94 וולט. במשולש מקבלים את מלוא המתח השלוב.", "95", "16", "connections", "d"),
r(635.1, "ratio", "הספק הסוללה במשולש", "התדר והקיבול נשארים קבועים. מציבים בנוסחה מעמ׳ 16 מתח של 400 וולט.", "94:96", "16", "connections", "d"),
r(640.1, "delta-sub", "מציבים את הקיבול השמור", "המתח על כל קבל גדל פי שורש שלוש. בהספק מופיע ריבוע המתח.", "97", "16", "delta", "d"),
r(645, "delta-answer", "הספק הסוללה גדל פי שלושה", "ממירים לקילו־ואר ומשווים לתוצאה בכוכב.", "98:100", "16", "delta", "d"),
r(662.8, "over", "פיצוי יתר", "החיבור במשולש מחליף את החיבור בכוכב. מחסרים את ההספק הקיבולי מההספק התגובתי של העומסים.", "101:103", "16", "over", "d"),
r(684.1, "compare", "איזו זווית קרובה יותר לאפס?", "הצלע התגובתית כעת מתחת לציר. האורך שלה קטן בהשוואה לכוכב.", "104", "16", "over", "d"),
r(710, "answer-d", "תשובה ד׳ · המקדם גדל והופך למקדים", "ההספק הפעיל קבוע. במקרה הזה פיצוי היתר מקרב את מקדם ההספק לאחת.", "104", "16", "over", "d"),
r(722.3, "ask-e", "ה׳ · המקדם החדש", "משתמשים בהספק הפעיל המקורי וביתרה התגובתית השלילית.", "103", "16", "over", "e"),
r(731, "new-power", "ההספק המרוכב החדש", "ההספק הפעיל הוא הרכיב הממשי. הסימן השלילי של Q נשמר.", "105:107", "6", "over", "e"),
r(738.3, "s-new", "ממירים לגודל וזווית", "במצב מרוכבים ממירים את התוצאה השמורה להצגה קוטבית במעלות.", "107:108", "6", "over", "e"),
r(749.8, "pf", "בודקים את הסימן של Q", "לזווית ולזווית הנגדית אותו קוסינוס. כאן הזווית שלילית ולכן האופי קיבולי.", "109:110", "6", "over", "e"),
r(759, "check-pf", "בדיקה לפי גודל ההספק", "מבודדים את הקוסינוס מהמנה הראשונה בנוסחה.", "111:113", "6", "over", "e"),
r(767.7, "answer-e", "תשובה ה׳ · 0.967 מקדים", "המקדם גדול מ־0.93 וקטן מאחת. מציינים גם את האופי הקיבולי.", "110", "6", "over", "e"),
r(779.3, "summary", "סיכום חמשת הסעיפים", "זרם האפס במצב התקין, מתח נקודת הכוכב בנתק והשפעת הקבלים בשני החיבורים.", null, null, "summary", "network")
];
export const notes=['175.83 A ∠−119.94° · N₂ אל N₁','55.25 V ∠−84.03° · עכבות קבועות','45.23 kvar · 900 μF לקבל אחד','135.70 kvar · פיצוי יתר','0.967 מקדים'];
export const quizzes={lag:['מהו האופי של העומס השלישי?','השראי','קיבולי','הזרם 78.59° מפגר אחרי המתח שלו 120°.'],numerator:['איזה זרם מציבים במונה מילמן?','לפני הנתק','אחרי הנתק','המונה הוא סכום מתחי המקור חלקי העכבות.'], 'per-cap':['מהו הספק קבל אחד?','שליש הסוללה','כל הסוללה','שלושה קבלים זהים מחלקים ביניהם את ההספק.'],ratio:['פי כמה גדל Q באותם קבלים?','שלושה','שורש שלושה','Q תלוי בריבוע המתח.'],pf:['איך יודעים שהמקדם מקדים?','Q שלילי','הקוסינוס שלילי','הקוסינוס חיובי בשני המצבים; Q שלילי מעיד על אופי קיבולי.']};
export const prepare=card=>modelForParts(readParts(card));
export function modelForParts(parts){
 const all=chapters.filter(c=>c.id==='2026-summer-a-1').flatMap(c=>lessonRows(c,parts).rows);
 return {currents:all.find(r=>r.scene?.type==='currents').scene.data, phases:all.find(r=>r.scene?.type==='neutral'&&r.scene.stage==='floating').scene.data, cap:all.find(r=>r.scene?.type==='capacitors').scene.data};
}
const colors=[gold,sky,mint],letters=['L₁','L₂','L₃'];
const byId=new Map(rows.map(row=>[row[1],row]));
export const marks=id=>[[0,marking(byId.get(id)?.[7]||'network')]];
const paper=(key,mark,images)=>{const [x,y,w,h]=ranges[key]||ranges.network;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-5),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+5,h+10)],marking(mark));};
const axes=(x=350,y=213)=>line(40,y,680,y,dim,2)+line(x,30,x,400,dim,2)+text(667,y-13,'Re',sky,20)+text(x+42,68,'Im',sky,20);
function circuit(mode,t,m){
 const disconnected=mode==='cut';let o='';
 for(let i=0;i<3;i++){const y=95+i*75,c=colors[i];o+=line(80,y,620,y,dim,4)+box(500,y-18,75,36,'#183b50',c)+text(537,y+8,'Z'+(i+1),c,22)+text(220,y-17,letters[i],c,24)+arrow(150,y,470,y,c,t,.25*i,5);}
 o+=line(80,95,80,359,sky,4)+line(620,95,620,320,mint,4)+text(80,65,'N₁',sky,29)+text(620,65,'N₂',mint,29)+ground(80,359);
 if(disconnected){o+=line(80,320,316,320,sky,4)+line(400,320,620,320,mint,4)+path('M330 306l40 28m0 -28l-40 28',pink,6)+text(351,300,'A',pink,27)+text(351,385,'Iₙ = 0 A',pink,29);}
 else{o+=line(80,320,620,320,mint,5)+arrow(550,320,155,320,mint,t,.7,6)+text(351,375,mode==='return'?'Iₙ = I₁ + I₂ + I₃':'מסלול חזרה תקין',mint,30);}
 return o;
}
function current(index,t,m,id){
 const v=m.phases.phases[index],i=m.currents.currents[index],x=355,y=210;
 const angle=/^current[123]$/.test(id)?'∠ ?':'∠ '+i.a.toFixed(2)+'°';
 return axes(x,y)+vec(x,y,145,v.a,dim,t)+vec(x,y,i.r*.43,i.a,colors[index],t,.33)
  +text(360,35,letters[index]+' · '+i.r.toFixed(2)+' A',colors[index],32)+text(360,398,angle,pale,28);
}
function conjugate(t,m){
 const i=m.currents.currents[0],x=326,y=215;
 const [u,v]=polar(x,y,202,i.a);
 return axes(x,y)+vec(x,y,202,i.a,sky,t)+text(u+30,v+8,'I₁',sky,32)
  +line(u,v,u,2*y-v,dim,3,'stroke-dasharray="7 8"')
  +vec(x,y,202,-i.a,mint,t,1)+text(u+30,2*y-v+8,'I₁*',mint,32)
  +text(154,126,'+ '+(-i.a).toFixed(2)+'°',mint,30)+text(154,318,'− '+(-i.a).toFixed(2)+'°',sky,30);
}
function branchPower(index,t,m){
 const v=m.phases.phases[index],i=m.currents.currents[index];
 const [p,q]=polar(0,0,v.r*i.r/1000,i.a-v.a);
 const x=104,y=300,u=x+5*p,w=y-5*q,c=colors[index];
 return line(50,y,670,y,dim,3)+line(x,48,x,335,dim,3)
  +arrow(x,y,u,y,mint,t)+arrow(u,y,u,w,gold,t,.4)+arrow(x,y,u,w,c,t,.9)
  +text(360,43,letters[index]+' · '+(v.r*i.r/1000).toFixed(2)+' kVA',c,32)
  +text((x+u)/2,y+54,p.toFixed(2)+' kW',mint,26)
  +text(u+13,w+8,q.toFixed(2)+' kvar',gold,26,'start');
}
function sum(t,m,known){
 const {currents,total}=m.currents;let x=337,y=105,o=axes(x,y);currents.forEach((i,j)=>{const [u,v]=polar(x,y,i.r*.78,i.a);o+=arrow(x,y,u,v,colors[j],t,j*.7,6)+text(u+16,v-10,'I'+(j+1),colors[j],24);x=u;y=v;});o+=arrow(337,105,x,y,pink,t,2,7)+text(360,383,known?'Iₙ = '+total.r.toFixed(2)+' A  ∠ '+total.a.toFixed(2)+'°':'Iₙ = I₁ + I₂ + I₃',pink,28);return o;
}
function floating(t,m,show,known){const {phases,neutral}=m.phases,x=350,y=209,scale=.65;let o=axes(x,y);const [nx,ny]=polar(x,y,neutral.r*scale*lerp(t,0,1.6),neutral.a);phases.forEach((v,j)=>{const [u,w]=polar(x,y,v.r*scale,v.a);o+=vec(x,y,v.r*scale,v.a,dim,t)+dot(u,w,colors[j])+text(u+(j===0?18:-27),w-14,letters[j],colors[j],23);if(show){const mag=Math.hypot((u-nx)/scale,(w-ny)/scale);o+=arrow(nx,ny,u,w,colors[j],t,.8+j*.18,5)+text((nx+u)/2+(j===0?20:-36),(ny+w)/2+(j===0?-24:-8),mag.toFixed(1)+' V',colors[j],22);}});o+=arrow(x,y,nx,ny,pink,t,0,6)+dot(nx,ny,pink,7)+text(nx+18,ny+26,'N₂',pink,25)+text(360,397,known?'Uₙ = '+neutral.r.toFixed(2)+' V':'Uₙ = ?',pink,30);return o;}
function connection(cx,cy,delta,c,m){const pts=[[cx,cy-85],[cx-90,cy+70],[cx+90,cy+70]], ends=delta?[pts[1],pts[2],pts[0]]:[[cx,cy],[cx,cy],[cx,cy]];let o='';pts.forEach(([x,y],i)=>{const [u,v]=ends[i],a=Math.atan2(v-y,u-x),mx=(x+u)/2,my=(y+v)/2;const c1=[mx-9*Math.cos(a),my-9*Math.sin(a)],c2=[mx+9*Math.cos(a),my+9*Math.sin(a)];for(const [px,py] of [c1,c2])o+=line(px-15*Math.sin(a),py+15*Math.cos(a),px+15*Math.sin(a),py-15*Math.cos(a),c,4);o+=line(x,y,...c1,c,4)+line(...c2,u,v,c,4)+dot(x,y,c,5)+text(x,y-14,letters[i],pale,20);});if(!delta)o+=dot(cx,cy,sky,6);return o;}
function power(mode,t,m){const {p,qLoad,qStar,qDelta,lineVoltage}=m.cap,q1=qLoad-qStar,q2=qLoad-qDelta,s=2,x=84,y=242,u=x+p*s;let o=line(40,y,680,y,dim,3)+line(x,42,x,385,dim,3)+arrow(x,y,u,y,mint,t)+text((x+u)/2,y+72,p.toFixed(2)+' kW',mint,25);
 const q=mode==='power'?qLoad:mode==='over'?q2:q1;const yq=y-q*s*lerp(t,.3,1.5);
 o+=line(u,y,u,y-qLoad*s,dim,4,'stroke-dasharray="8 8"')+line(x,y,u,y-qLoad*s,dim,3,'stroke-dasharray="8 8"')+arrow(u,y,u,yq,q<0?pink:gold,t,.4,7)+line(x,y,u,yq,q<0?pink:gold,5)+text(u+15,yq+(q<0?29:-13),q.toFixed(2)+' kvar',q<0?pink:gold,24,'start');
 if(mode==='over')o+=line(x,y,u,y-q1*s,sky,4,'stroke-dasharray="7 7"')+text(505,131,q1.toFixed(2)+' kvar',sky,24);
 if(mode!=='power')o+=text(360,402,mode==='over'?'פיצוי יתר · מקדים':'קבלים מקטינים את Q',mode==='over'?pink:mint,28);
 return o;}
function calculator(id,t){
 const setup=id==='calculator',polar=id==='polar-keys';
 let o=box(105,30,510,370,'#183347',dim)+box(133,54,454,137,'#0e2538');
 for(const [x,key,delay] of [[244,'CMPLX',6.5],[476,'DEG',10.4]]){
  const c=setup&&t<delay?dim:mint;
  o+=text(x,99,key,c,31)+line(x-71,113,x-71+142*(setup?lerp(t,delay,.6):1),113,c,4);
 }
 o+=text(360,162,setup?'מצב מרוכבים ומעלות':polar?'a + bi  →  r ∠ θ':'i = j',gold,31);
 if(!polar)return o+text(360,255,setup?'מספרים מרוכבים':'במחשבון',sky,28)+text(360,303,setup?'CMPLX':'a + bi',pale,31)+text(360,364,setup?'מעלות · DEG':'בחשמל  a + bj',mint,27);
 ['SHIFT','2','3'].forEach((key,i)=>{
  const x=211+i*149,c=t>=3.7+i*.65?mint:dim;
  o+=box(x-61,232,122,76,'#0e2538',c)+text(x,281,key,c,29);
  if(i)o+=arrow(x-86,270,x-64,270,c,t,3+i*.65,3);
 });
 return o+text(360,366,'גודל וזווית במעלות',pale,28);
}
export function draw(id,t,images,m){
 const row=byId.get(id),s=row?.[6]||'summary';
 if(s.startsWith('paper:'))return paper(s.slice(6),row[7],images);
 if(['circuit','return','cut'].includes(s))return circuit(s,t,m);
 if(s==='calculator')return calculator(id,t);
 if(s==='phases'){let o=axes();m.phases.phases.forEach((v,j)=>{const [x,y]=polar(350,213,155,v.a);o+=vec(350,213,155,v.a,colors[j],t,j*.4)+text(x+(j===0?35:-29),y-12,letters[j],colors[j],26);});return o;}
 if(/^i[0-2]$/.test(s))return current(+s[1],t,m,id);
 if(s==='sum')return sum(t,m,id==='answer-a'||id==='numerator-sum');
 if(s==='floating'||s==='shift')return floating(t,m,s==='shift',['neutral-result','meaning','shift','shift2','shift3','answer-b'].includes(id));
 if(id==='conjugate')return conjugate(t,m);
 const branch=['first-power','next-power','last-power'].indexOf(id);
 if(branch!==-1)return branchPower(branch,t,m);
 if(['power','target','over'].includes(s))return power(s,t,m);
 if(['star','delta','connections'].includes(s)){const {lineVoltage,qStar,qDelta}=m.cap,delta=s==='delta';if(s==='connections')return connection(188,208,false,mint,m)+connection(532,208,true,gold,m)+text(188,65,'כוכב',mint,33)+text(532,65,'משולש',gold,33)+text(188,354,(lineVoltage/Math.sqrt(3)).toFixed(2)+' V',mint,31)+text(532,354,lineVoltage+' V',gold,31);return connection(360,205,delta,delta?gold:mint,m)+text(360,57,delta?'משולש':'כוכב',delta?gold:mint,34)+text(360,342,(delta?lineVoltage:(lineVoltage/Math.sqrt(3)).toFixed(2))+' V',pale,28)+text(360,392,(delta?qDelta:qStar).toFixed(2)+' kvar',delta?gold:mint,31);}
 if(s==='overview')return text(360,76,'זרם האפס',mint,34)+text(360,210,'משפט מילמן',gold,34)+text(360,350,'משולש הספקים',sky,34)+arrow(360,103,360,172,dim,t)+arrow(360,235,360,305,dim,t,.4);
 return text(360,65,'Iₙ = '+m.currents.total.r.toFixed(2)+' A',mint,35)+text(360,146,'Uₙ = '+m.phases.neutral.r.toFixed(2)+' V',sky,35)+text(360,227,'C ≈ 900 μF',gold,35)+text(360,308,'QΔ = '+m.cap.qDelta.toFixed(2)+' kvar',pink,35)+text(360,389,'PF = 0.967 · מקדים',mint,32);
}
