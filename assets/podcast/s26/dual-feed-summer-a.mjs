import {readParts} from '../../neutral-chapters.mjs';
import {readNetwork} from '../../dual-feed-intro.mjs?v=feed26a2';
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight} from './board.mjs';
// The booklet panel already displays these source rows above the substitution.
export const originalLines=new Set([0, 3, 4, 39, 42, 44, 47, 48, 58, 61, 63, 73, 78, 84, 100, 105, 110, 111, 117, 131, 164]);
// Break only at operations, keeping the same terms as the written proof.
export function layoutLine(line,i){
 if(i===87)return line.replace('+',String.raw`\right.\\{}+\left.`);
 if(i===124||i===125)return line.replace(String.raw`\cdot`,String.raw`\\{}\cdot`);
 if(i===162)return line.replace(')+(',String.raw`)\\{}+(`);
 return line;
}
export const sizes=[[700,1674*700/1734]];
const ranges={intro:[145,8,545,96],data:[203,70,485,80],network:[80,200,569,166],A:[76,198,94,56],B:[166,278,89,49],C:[258,278,106,49],D:[388,283,114,46],E:[510,280,99,48],switch:[550,205,98,43],a:[25,419,665,81],b:[214,500,468,30],c:[10,561,679,78],d:[16,644,650,21]};
const marking=k=>highlight(ranges[k]||ranges.network);
const r=(t,id,h,d,f,page,scene,mark)=>[t,id,h,d,f,page,scene,mark];
export const rows=[
r(0.0, "intro", "קיץ 2026 א׳ · שאלה 2", "המפסק CB1 פתוח. האם הצרכן בנקודה E עדיין מוזן?", null, null, "paper:network", "switch"),
r(20.8, "route", "עוקבים אחר מסלול ההזנה", "המפסק נמצא מימין להסתעפות E. מקור A מזין את כל הצרכנים.", null, null, "open", "network"),
r(55.1, "goal", "מכינים את דף העבודה", "זרמים, חתכים, מפלי מתח והזנה דו־צדדית. עובדים במרוכבים ובמעלות.", null, null, "open", "network"),
r(93.0, "modes", "קוראים את השאלה", "בסעיפים א׳ וב׳ המפסק פתוח. בסעיפים ג׳ וד׳ סוגרים אותו.", null, null, "paper:intro", "intro"),
r(107.1, "data", "נתוני הרשת והמוליכים", "מתח שלוב 400 וולט. בשאלון נתונים ρ = 1/58 Ω·mm²/m והיגב 0.1 Ω/km.", null, null, "paper:data", "data"),
r(136.3, "resistivity", "התנגדות סגולית", "מציבים את ההתנגדות הסגולית שניתנה בשאלה. 1/57 הוא ערך הייחוס בנוסחאון.", "0:1", "6", "material", "data"),
r(149.49, "reactance", "היגב הקו", "ההיגב נתון לכל קילומטר. בטבלת המפלים נציב את האורכים במטרים ואת גורם ההמרה פעם אחת.", "2", null, "material", "data"),
r(171.99, "trace", "מזהים את הקטעים", "עוקבים משמאל לימין אחרי ארבעת אורכי הקו באיור 2.", null, null, "paper:network", "network"),
r(187.39, "lengths", "בונים את הקו", "אורכי הקטעים 60, 25, 35, 45 מטר. כל שם קטע מציין שתי נקודות עוקבות.", null, null, "open", "network"),
r(209.59, "load-b-data", "צרכן B", "50 אמפר; מקדם הספק 0.8 השראי.", null, null, "paper:B", "B"),
r(215.49, "load-c-data", "צרכן C", "7.5 קילוואט במקדם הספק 0.6 קיבולי.", null, null, "paper:C", "C"),
r(222.79, "load-d-data", "צרכן D", "10.5 קילוואט במקדם הספק 0.707 קיבולי.", null, null, "paper:D", "D"),
r(229.89, "load-e-data", "צרכן E", "הספק מדומה 41.5 קו״א, מקדם הספק 0.85 השראי.", null, null, "paper:E", "E"),
r(239.79, "three-phase", "רשת תלת־מופעית", "שלושת הקווים באיור מסמנים רשת תלת־מופעית.", null, null, "paper:A", "A"),
r(258.69, "rated", "המתח בחישוב הזרם", "נשתמש במתח השלוב הנקוב של 400 וולט לכל צרכן ונשמור על זרמי העומסים בשני המצבים.", "3", "20", "open", "network"),
r(270.59, "ask-a", "א׳ · צפיפות זרם אחידה", "מבקשים חתך לכל קטע לפי מגבלת מפל מתח של 3% לכל הקו.", null, null, "paper:a", "a"),
r(298.09, "distinction", "זרם צרכן לעומת זרם קטע", "AB מעביר את כל הזרמים הנדרשים לכל ארבעת הצרכנים.", null, null, "distinction", "network"),
r(340.49, "phasors", "מה כולל זרם מרוכב?", "לכל זרם יש גודל וזווית ביחס למתח המופע.", "4", "6", "open", "network"),
r(345.39, "formula", "המרת הספק לזרם", "נתון S: מחלקים בשורש 3 ובמתח. נתון P: מחלקים גם במקדם ההספק.", "3", "20", "open", "network"),
r(349.99, "calc", "מצב מרוכבים במחשבון", "בוחרים CMPLX או Complex. במחשבון i מייצגת את היחידה המדומה j.", "3", "20", "open", "network"),
r(360.29, "degrees", "הזוויות במעלות", "בוחרים DEG. מוצאים את גודל הזווית בקוסינוס הפוך ומוסיפים סימן לפי סוג העומס.", "4:5", "6", "sign", "network"),
r(368.49, "sign", "השראי או קיבולי", "ייחוס המתח 0°. עומס השראי: זווית שלילית. עומס קיבולי: זווית חיובית.", "4:5", "6", "sign", "network"),
r(395.69, "ib", "B · גודל הזרם כבר נתון", "הזרם הנתון הוא 50 אמפר. במצב מעלות קוסינוס הפוך של 0.8 נותן 36.87°. בעומס השראי הזרם מפגר ולכן מציבים זווית שלילית.", "6", "6", "ph0", "B"),
r(404.09, "b-angle", "מזינים את הזווית של B", "לוחצים על SHIFT ואז על cos. מקלידים 0.8 ומוסיפים מינוס לזווית כי הזרם מפגר.", "6:7", "6", "ph0", "B"),
r(416.29, "ib-rect", "B · הצגה קרטזית", "בתפריט המרוכבים בוחרים הצגה מלבנית. החלק הממשי הוא 40 אמפר והמדומה הוא מינוס 30 אמפר.", "8", "6", "ph0", "B"),
r(420.3, "ic", "C · הספק פעיל", "מחלקים 7,500 ואט גם במקדם ההספק 0.6. לקביעת הכיוון מפעילים עליו קוסינוס הפוך ומקבלים 53.13°. הזרם מקדים ולכן מציבים פלוס.", "9:10", "20", "ph1", "C"),
r(434.33, "c-angle", "C · זווית חיובית", "מקדם ההספק הוא 0.6 קיבולי. מקבלים 53.13 מעלות מעל הציר הממשי.", "10:11", "6", "ph1", "C"),
r(439.33, "ic-rect", "C · זרם מקדים", "זווית פלוס 53.13°. הזרם המדומה חיובי.", "12", "6", "ph1", "C"),
r(446.63, "id", "D · הספק פעיל וקיבולי", "קוסינוס הפוך של 0.707 נותן כ־45.01°. בעומס קיבולי הזרם מקדים ולכן הזווית חיובית. להמשך שומרים את הערך המלא.", "13:14", "20", "ph2", "D"),
r(458.23, "id-rect", "D · שומרים את הערך המלא", "שומרים את הזרם לצורך החיבור עם זרם E.", "15:16", "6", "ph2", "D"),
r(463.93, "ie", "E · הספק מדומה", "נתון הספק מדומה של 41,500 וולט־אמפר, ולכן במכנה מספיקים המתח ו־√3. קוסינוס הפוך של 0.85 נותן 31.79°. הזרם מפגר ולכן הסימן שלילי.", "17:18", "20", "ph3", "E"),
r(474.13, "ie-power", "מדוע אין 0.85 במכנה?", "מקדם ההספק קובע כאן את הזווית. הגודל מתקבל ישירות מההספק המדומה.", "18:19", "20", "ph3", "E"),
r(492.43, "ie-rect", "E · זרם מפגר", "הזרם בהצגה קרטזית: 50.915−j31.554 A.", "20", "6", "ph3", "E"),
r(502.63, "from-end", "מתחילים מהקצה הימני", "לפני סגירת CB1, כל זרם קטע מתקבל מחיבור הזרמים שמעבר לו.", null, null, "open", "network"),
r(513.93, "de", "קטע DE", "רק זרם צרכן E עובר בקטע הזה.", "21:23", null, "seg3", "E"),
r(524.63, "cd", "קטע CD", "מוסיפים את D לזרם DE, במישור המרוכב.", "24:26", null, "seg2", "D"),
r(535.13, "sum", "הסכום המרוכב ב־CD", "רק אחרי חיבור הזרמים קוראים את גודל הזרם.", "27:28", null, "add", "network"),
r(543.83, "sum-question", "מדוע הסכום קטן מ־80 A?", "זרם D וזרם E אינם באותה זווית. מחברים רכיבים מרוכבים, לא גדלים.", null, null, "add", "network"),
r(572.13, "cancel", "קיזוז הרכיבים המדומים", "הרכיב המדומה של D חיובי ושל E שלילי. החצים מציגים את החיבור.", "24:26", null, "add", "network"),
r(587.53, "real-imag", "רכיב ממשי ורכיב מדומה", "מחברים אופקי עם אופקי ואנכי עם אנכי. החץ הירוק מייצג את זרם CD.", "27:28", "6", "add", "network"),
r(620.6, "bc", "קטע BC", "מוסיפים את C לזרם CD.", "29:33", null, "seg1", "C"),
r(631.63, "ab", "קטע AB", "מצרפים את B. גודל הזרם בקטע הראשי כ־121.19 A.", "34:38", null, "seg0", "B"),
r(642.03, "current-results", "זרמי הקטעים", "שומרים את ההצגה המלבנית ואת הגדלים לכל הקטעים.", null, null, "all-open", "network"),
r(644.83, "budget", "תקציב מפל המתח", "3% מתוך 400 V הם 12 V. התקציב משותף להיגב ולהתנגדות.", "39", "6", "budget", "a"),
r(651.33, "max-v", "המפל המותר בוולטים", "3% מהמתח השלוב שווים 12 וולט. זה הגבול לכל המסלול.", "39:41", "6", "budget", "a"),
r(662.93, "reactive-budget", "ההיגב כבר נתון", "נפריד לפי קנאפ את תרומת ההיגב מן המפל הכולל כדי למצוא את התקציב להתנגדות.", "42:43", "6", "budget", "data"),
r(669.984, "separate", "מה ידוע עוד לפני בחירת החתכים?", "ההיגב ליחידת אורך ידוע ולכן אפשר לחשב תחילה את התרומה שלו למפל המתח.", "47", "7", "budget", "data"),
r(681.584, "drop-formula", "מפל מתח לפי זרמי קטעים", "a הוא הרכיב הממשי, b הרכיב המדומה עם סימנו. בעומס השראי b שלילי.", "48", "7", "budget", "network"),
r(692.384, "minus", "למה יש מינוס בנוסחה?", "הערת הסימן בתחתית עמ׳ 7 חלה פעם אחת על הרכיב המדומה של כל קטע.", "44:46", "6", "sign", "network"),
r(710.084, "inductive", "רכיב מדומה שלילי", "בארבעת הקטעים הזרם מפגר ולכן תרומת ההיגב למפל חיובית.", "49", "7", "sign", "network"),
r(716.334, "moment", "כופלים כל רכיב באורך שלו", "מחברים את ארבע המכפלות בסדר הקטעים מ־A עד E.", "49:50", "7", "all-open", "data"),
r(722.334, "per-metre", "ממטרים לקילומטרים", "מחלקים באלף פעם אחת. כאשר X₀ באוהם לקילומטר מציבים 0.1 בנוסחה.", "50:52", "7", "all-open", "data"),
r(730.234, "sub-x", "הצבת ההיגב", "שתי השורות מציגות אותו חישוב, תחילה באוהם לקילומטר ואחר כך באוהם למטר.", "53:54", "7", "budget", "network"),
r(736.844, "x-drop", "תרומת ההיגב", "מציבים את סכום האורכים המשוקלל ומקבלים כ־0.686 V.", "54:55", "7", "budget", "network"),
r(741.414, "r-drop", "תקציב להתנגדות", "אחרי הפחתת המפל ההיגבי נשארים כ־11.314 וולט למפל הפעיל.", "56:57", "7", "budget", "a"),
r(754.764, "x-percent", "החלק ההיגבי באחוזים", "אפשר להציב בטבלת האחוזים או לחלק את המפל בוולטים ב־400 ולכפול במאה.", "58:60", "7", "budget", "network"),
r(758.664, "r-percent", "החלק הפעיל באחוזים", "נשארו כ־2.8285% לצורך חישוב צפיפות הזרם.", "61:62", "6", "budget", "a"),
r(762.464, "density", "צפיפות זרם אחידה", "כל מילימטר רבוע מעביר אותו גודל זרם. הקטעים נבדלים בחתכם.", "63", "10", "areas", "a"),
r(778.164, "pf-trap", "איזה מקדם הספק מציבים?", "האם מקדם ההספק של הצרכן B מתאר את כל הקטע AB?", "63", "10", "all-open", "B"),
r(794.864, "pf-ab", "מה עובר ב־AB?", "הזרם כאן מספק ארבעה צרכנים בעלי זוויות שונות.", "34", "10", "seg0", "B"),
r(807.264, "pf-section", "מקדם ההספק של כל קטע", "מחלקים את הרכיב הממשי של זרם הקטע בגודל שלו.", "64:65", "6", "all-open", "network"),
r(821.314, "weighted", "סכום אורכים משוקלל", "מחשבים את מקדם ההספק לכל קטע בעזרת הזרם שלו, ואז מחברים את המכפלות באורך.", "66:69", "10", "all-open", "network"),
r(828.964, "percent-formula", "נוסחת הצפיפות באחוזים", "מתח שלוב: 400 V. במונה מכפילים במפל המותר להתנגדות, באחוזים.", "63", "10", "budget", "a"),
r(842.741, "j", "תוצאת צפיפות הזרם", "מציבים 2.8285 במונה. הערך שבמכנה כולל את ההמרה מאחוזים.", "70:72", "10", "areas", "a"),
r(855.341, "divide", "מזרם לשטח חתך", "מחלקים את גודל הזרם באמפר בצפיפות ששמרנו.", "73", "10", "areas", "a"),
r(862.841, "answer-a", "תשובה א׳ · חתכים מחושבים", "מחלקים את גודל זרם כל קטע ב־J. עדיין לא תקניים.", "73", "10", "areas", "a"),
r(868.191, "area-AB", "AB · חתך מחושב", "מחלקים את גודל זרם הקטע בצפיפות המשותפת.", "74", "10", "areas", "a"),
r(871.091, "area-BC", "BC · חתך מחושב", "במונה מציבים את גודל זרם BC.", "75", "10", "areas", "a"),
r(873.841, "area-CD", "CD · חתך מחושב", "גודל הזרם קטן מזה של BC ולכן גם החתך קטן.", "76", "10", "areas", "a"),
r(875.941, "area-DE", "DE · חתך מחושב", "כאן עובר רק הזרם שמזין את E.", "77", "10", "areas", "a"),
r(890.241, "ask-b", "ב׳ · חתכים תקניים והפסדים", "בוחרים חתכים ומתבקשים לחשב הפסדי הספק רק בין A ל־C.", null, null, "paper:b", "b"),
r(899.241, "round", "בחירת החתכים", "לכל קטע בוחרים את החתך התקני הראשון שמספיק לפי דרישת המפל.", null, null, "standard", "b"),
r(904.941, "choose-ab", "בחירת AB", "לחתך מחושב של 49.61 ממ״ר מתאימים 50 ממ״ר.", "74", "10", "standard", "network"),
r(910.441, "choose-bc", "בחירת BC", "מעל 31.49 ממ״ר בוחרים 35 ממ״ר.", "75", "10", "standard", "network"),
r(915.441, "round-up", "למה לא 25 ממ״ר ל־CD?", "החתך המחושב הוא 27.87 ממ״ר. נבדוק מה יקרה אם נעגל כלפי מטה.", "76", "10", "standard", "network"),
r(931.141, "down", "איך שינוי החתך משפיע על ההתנגדות?", "אם מקטינים את החתך, ההתנגדות גדלה וכך גם המפל הפעיל ב־CD.", "78:79", "8", "standard", "network"),
r(948.441, "down-check", "בדיקה נוספת · אילו בחרנו 25 ממ״ר", "רק איבר אחד משתנה. המפל מגיע ל־12.01436 וולט, מעט מעל 12 וולט.", "94:97", "7", "standard", "network"),
r(956.741, "down-pct", "לא מעגלים לפני ההשוואה", "3.00359% חורגים מהמגבלה, גם אם בתצוגה של שתי ספרות מתקבלים 3.00%.", "98:99", "6", "standard", "network"),
r(965.041, "choose-cd", "בחירת CD", "בוחרים 35 ממ״ר כדי לעמוד בדרישת המפל.", "76", "10", "standard", "network"),
r(968.601, "choose-de", "בחירת DE", "לחתך מחושב של 24.52 ממ״ר מספיקים 25 ממ״ר.", "77", "10", "standard", "network"),
r(975.841, "resistance", "התנגדויות לאחר הבחירה", "מציבים בנוסחה מעמ׳ 8 אורך אחד לכל חתך. אותו קשר בין ההתנגדות, האורך והחתך מופיע גם בעמ׳ 9.", "78:79", "8", "resistance", "network"),
r(983.986, "ab-bc-r", "התנגדות AB ו־BC", "מציבים 1 חלקי 58, את האורך במטרים ואת החתך שנבחר בממ״ר.", "80:81", "8", "resistance", "network"),
r(988.486, "cd-de-r", "מדוע ההתנגדות של DE הגדולה ביותר?", "ב־DE נבחר החתך הקטן ביותר ואורכו 45 מטרים. ב־AB החתך כפול.", "82:83", "8", "resistance", "network"),
r(1012.136, "losses", "מה נדרש בסעיף ב׳?", "מחשבים הפסדי הספק בקטע AC בלבד.", null, null, "paper:b", "b"),
r(1021.486, "heat-path", "מסמנים רק A עד C", "ההפסדים המבוקשים הם AB ו־BC. לא כוללים CD ו־DE.", null, null, "heat-path", "network"),
r(1033.786, "heat-e", "האם הצרכן E משפיע על ההפסד?", "בדקו באילו קטעים עובר הזרם שמזין את E כשהמפסק פתוח.", null, null, "heat-path", "network"),
r(1044.286, "heat-current", "זרם E תורם גם לחימום ב־AB וב־BC", "משתמשים בזרם המלא בכל אחד משני הקטעים: כל הצרכנים שמעבר לו משפיעים.", "34", null, "heat-path", "network"),
r(1055.366, "unequal", "הפסדים בחתכים שונים", "בטבלה בעמ׳ 10 בוחרים את השורה של רשת תלת־מופעית. בסכום שני איברים.", "105", "10", "heat-path", "network"),
r(1063.766, "loss-formula", "הפסד בשלושה מופעים", "מציבים את גודל הזרם בריבוע, לא את הרכיב הממשי בלבד.", "100", "9", "heat", "network"),
r(1072.266, "factor", "שלושה מופעים ושני קטעים", "הגורם 3 מייצג את שלושת המופעים. לכל קטע מציבים את החתך שלו.", "106:107", "10", "heat", "network"),
r(1077.266, "loss-ab", "הפסד ב־AB", "כ־911.55 W.", "101:102", "9", "heat", "network"),
r(1080.066, "loss-bc", "הפסד ב־BC", "כ־218.60 W.", "103:104", "9", "heat", "network"),
r(1082.916, "verify-areas", "בדיקת ארבעת החתכים", "בודקים את המפל בעזרת הרכיב הממשי של כל זרם קטע.", "84:86", "7", "standard", "network"),
r(1085.866, "verify-sum", "המפל הפעיל של הקו", "מציבים את החתך שנבחר בכל קטע. מתקבלים כ־10.54 וולט.", "87:90", "7", "resistance", "network"),
r(1088.466, "verify", "בדיקת מפל לאחר העיגול", "ההתנגדויות קטנו לאחר הבחירה; ההיגב נשאר לפי הנתון.", "91:93", "7", "verify", "network"),
r(1091.966, "answer-b", "תשובה ב׳ · הפסד עד C", "המפל הוא כ־2.81%. ההפסד בין A ל־C הוא כ־1.13 קילוואט.", "108:109", "10", "heat", "b"),
r(1108.666, "ask-c", "ג׳ · סוגרים CB1", "המקור השני נכנס לפעולה; מתח שני המקורות שווה. מותר להזניח היגב בסעיף זה.", null, null, "paper:c", "c"),
r(1123.266, "closed", "כעת שתי הזנות", "המקור שבימין מזין את E ויכול להזין גם צרכנים אחרים.", null, null, "closed", "switch"),
r(1129.466, "source", "זרם המקור הימני", "נסמן ב־H את הזרם שזורם מהמקור הימני לצומת E.", null, null, "source", "switch"),
r(1134.801, "same", "מה לא השתנה?", "זרמי הצרכנים, אורכי הכבלים והחתכים שנבחרו. חלוקת הזרם בקטעים משתנה.", null, null, "closed", "network"),
r(1143.901, "same-r", "החתכים נשארים כפי שנבחרו", "שומרים את התנגדויות המוליכים מסעיף ב׳. כעת שני מקורות מספקים את זרמי הצרכנים.", "78:79", "8", "resistance", "network"),
r(1153.101, "weights", "עמ׳ 8 · הזנה משני מקורות", "נחשב מימין. U₁ הוא המקור ליד E. שלושת העומסים הפנימיים בנוסחאון מתאימים כאן ל־D, C ו־B.", "110", "8", "closed", "network"),
r(1160.801, "z-to-r", "מחליפים כל עכבה בהתנגדות שלה", "סעיף ג׳ מתיר להזניח את היגב הקו. החתכים שונים ולכן ההתנגדות למטר משתנה.", "111:112", "8", "resistance", "network"),
r(1165.286, "weight-d", "משקל D בהזנה מימין", "מודדים מ־D עד המקור הנגדי A. עוברים בשלושה קטעים בעלי התנגדויות שונות.", "119:120", null, "weightD", "D"),
r(1170.031, "weight-c", "משקל C בהזנה מימין", "מ־C עד A עוברים דרך BC ו־AB. ההתנגדות למטר נקבעת לפי החתך.", "121", null, "weightC", "C"),
r(1175.381, "weight-b", "משקל B בהזנה מימין", "מ־B עד A נשאר רק AB. המכנה משותף לכל הצרכנים.", "122", null, "weightB", "B"),
r(1182.051, "equal", "מתחי מקורות שווים", "גם הזוויות שוות לפי ההנחה. הזרם המשלים I₀ הוא אפס. המקור הימני עדיין מזין את העומסים.", "117:118", "8", "closed", "network"),
r(1187.751, "mapped", "מוסיפים את E המקומי", "מוסיפים את כל זרם E לשבר של עומסי הביניים. כך מקבלים את H.", "123", null, "source", "network"),
r(1193.151, "balance", "חוק הזרמים אחרי הסגירה", "שני המקורות יחד מספקים בדיוק את ארבעת זרמי הצרכנים.", "131:133", "8", "closed", "network"),
r(1200.151, "subtract", "למה מחסרים אותו H?", "בכל צומת מסתעף אותו זרם צרכן כמו קודם. לכן גם ההפרש בין הזרמים לפני הסגירה ואחריה נשמר לאורך הקו.", "134:136", null, "closed", "network"),
r(1206.951, "paths", "מציבים את שלושת העומסים הפנימיים", "כופלים כל זרם בהתנגדות עד הקצה הנגדי. בפתרון המלא מוצגת ההצבה לפי השבר מעמ׳ 8.", "124:127", null, "weightD", "network"),
r(1213.151, "sum-r", "המכנה המשותף", "מחברים את ארבע ההתנגדויות של מוליך מופע אחד.", "113:116", null, "resistance", "network"),
r(1217.551, "weighted-h", "בדיקה דרך מפלי המתח", "הפרש המתחים בין המקורות אפס. מציבים בכל קטע את זרם הקטע הישן פחות H.", "137:139", null, "closed", "network"),
r(1224.651, "numerator", "מבודדים את H", "במונה מחברים מכפלות של התנגדות בזרם מרוכב למופע. במכנה סכום ההתנגדויות.", "140:142", null, "closed", "network"),
r(1230.651, "quotient", "מחלקים בסכום ההתנגדויות", "הכניסו את כל המונה לסוגריים במחשבון. וולט חלקי אוהם נותן אמפר.", "143", null, "resistance", "network"),
r(1235.251, "h-read", "זרם המקור הימני", "שומרים את H במלוא הדיוק במצב מרוכבים.", "143:144", null, "h", "network"),
r(1242.851, "direct", "אותה תוצאה בעזרת זרמי הצרכנים", "מוסיפים את זרם הצרכן E לחלק היחסי של הצרכנים הפנימיים. בשתי הדרכים מתקבל אותו זרם.", "128:130", null, "h", "network"),
r(1248.151, "right-source", "האם H הוא זרם הקטע DE?", "בצומת E יש גם צרכן מקומי. שימו לב לכיוון הייחוס של הזרם בקטע.", null, null, "source", "E"),
r(1257.351, "balance-e", "מאזן הזרמים ב־E", "לפי כיוון הייחוס, זרם DE וזרם המקור הימני נכנסים לצומת וזרם הצרכן יוצא ממנו.", "161", null, "source", "E"),
r(1264.151, "split", "הזרם מתפצל בצומת", "בדיקה מספרית. מחברים את H ואת זרם DE עם סימנו ומקבלים את זרם הצרכן E.", "161:163", null, "split", "E"),
r(1273.251, "review-c", "מחשבים את ארבעת הזרמים", "בכל קטע מחסרים את H מהזרם במצב הפתוח. שומרים את כיוון הייחוס מ־A ל־E.", "136", null, "closed", "network"),
r(1284.951, "new-ab", "AB לאחר הסגירה", "מחסרים H במרוכבים, לא בגודל בלבד.", "145:148", null, "new0", "network"),
r(1292.051, "new-bc", "BC לאחר הסגירה", "גודל הזרם הוא כ־22.09 אמפר. הרכיב המדומה חיובי.", "149:152", null, "new1", "network"),
r(1299.101, "new-cd", "CD לאחר הסגירה", "גודל 11.60 A; הרכיב הממשי שלילי ולכן ההספק הפעיל מוזן מימין.", "153:156", null, "new2", "network"),
r(1305.851, "new-de", "DE לאחר הסגירה", "גודל 25.12 A; כיוון הייחוס נשאר משמאל לימין, לכן הרכיב הממשי שלילי.", "157:160", null, "new3", "network"),
r(1312.551, "reversed", "מה מלמדות הזוויות?", "ב־CD וב־DE הערך המוחלט של הזווית גדול מ־90 מעלות. הרכיב הממשי שלילי.", null, null, "meet", "network"),
r(1320.251, "ask-d", "ד׳ · האם המפל המרבי קטן?", "יש לנמק לפי חלוקת הזרמים והמתח הנמוך ביותר לאחר הסגירה.", null, null, "paper:d", "d"),
r(1339.151, "signs", "כיוון ההספק הפעיל", "משווים את שני המצבים ללא היגב. הרכיב הממשי קובע את כיוון ההספק הפעיל.", "164:165", "6", "closed", "network"),
r(1345.351, "left-power", "משמאל עד C", "הרכיב הממשי של AB ושל BC חיובי. המתח יורד בכיוון ההתקדמות ימינה.", "166", "6", "leftActive", "network"),
r(1355.151, "right-power", "מימין עד C", "הרכיב הממשי של CD ושל DE שלילי. ההספק הפעיל מגיע מימין.", "166", "6", "rightActive", "network"),
r(1372.551, "arrows", "שני חצים מכל צד", "הכיוונים מתארים את זרימת ההספק הפעיל. היכן נפגשים החצים?", null, null, "meet", "network"),
r(1385.151, "valley", "המפגש בנקודה C", "בכיוון מ־A ל־E סימן המפל משתנה בנקודה C. לכן שם המתח הנמוך ביותר.", "164:166", "6", "meet", "network"),
r(1396.051, "profile-a", "פרופיל המתח", "נעקוב אחרי המתח השלוב מנקודה A שבה 400 וולט.", null, null, "profile0", "network"),
r(1401.751, "profile-b", "המתח ב־B", "בקטע AB המפל הוא כ־1.506 וולט.", "167:169", null, "profile1", "network"),
r(1408.151, "profile", "המינימום ב־C", "ב־BC נוסף מפל של כ־0.043 וולט. מתקבל מתח של כ־398.45 וולט.", "170:174", null, "profile2", "network"),
r(1419.051, "profile-d", "המתח עולה עד D", "בקטע CD המפל שלילי ולכן המתח עולה לכ־398.71 וולט.", "175:177", null, "profile3", "network"),
r(1426.751, "profile-e", "המתח חוזר ל־400 וולט", "מגיעים למתח המקור הימני. סכום המפלים החתומים לאורך הקו אפס.", "178:180", null, "profile4", "network"),
r(1433.456, "compare", "השוואה ללא היגב", "במצב פתוח ההספק מגיע משמאל לכל אורך הקו עד E. המפל הפעיל הוא כ־10.54 וולט.", "89:90", null, "compare", "network"),
r(1442.856, "answer-d", "תשובה ד׳ · המפל המרבי קטן", "לפני הסגירה: 10.54 V ללא היגב; אחריה: 1.55 V ללא היגב. עם היגב לפני הסגירה מתקבלים 11.23 V.", "172:174", null, "compare", "d"),
r(1456.356, "summary", "סיכום סעיף א׳", "מקבלים צפיפות של כ־2.443 אמפר לממ״ר אחרי הפחתת תרומת ההיגב.", "70:72", "10", "areas", "network"),
r(1470.856, "summary-b", "סיכום סעיף ב׳", "בוחרים חתכים תקניים. ההפסד בדרך מ־A עד C כולל את AB ואת BC.", "108:109", "10", "heat", "network"),
r(1481.056, "summary-c", "סיכום סעיף ג׳", "מחסרים את התרומה המרוכבת של המקור הימני. ב־CD וב־DE הרכיב הפעיל מתהפך.", "143:144", null, "h", "network"),
r(1489.356, "summary-d", "סיכום סעיף ד׳", "כשהמפסק סגור המפל המרבי קטן. בהזנחת ההיגב המתח המזערי מתקבל ב־C.", "174", null, "compare", "network"),
r(1496.256, "done", "ארבע התוצאות", "החתכים, ההפסדים, זרם המקור הימני והמתח המזערי.", null, null, "summary", "network"),
r(1511.056, "extension", "הרחבה · כשהמקורות אינם שווים", "בבחינה שני המקורות שווים. אם המתח באחד מהם ישתנה, יתפתח זרם משלים.", "117", "8", "closed", "network"),
r(1521.056, "vary", "הרחבה · ירידה במתח המקור", "דוגמה מחוץ לבחינה. בירידה של 5 וולט במקור הימני הזרם המשלים מחושב עם 400 ו־395 וולט.", "117", "8", "closed", "network"),
r(1535.906, "shift", "הרחבה · כיוון הזרם המשלים", "זרם משלים של כ־35.52 אמפר זורם משמאל לימין בדוגמה של 5 וולט. יש לחשב מחדש את נקודת המינימום.", "117", "8", "closed", "network"),
r(1546.406, "finish", "חוזרים לנתוני הבחינה", "בשאלה שני המקורות שווים. הזרם המשלים מתאפס, והמתח המזערי לאחר הסגירה מתקבל ב־C.", null, null, "summary", "network")
];
export const sections=[['intro','פתיחה'],['ask-a','א׳'],['ask-b','ב׳'],['ask-c','ג׳'],['ask-d','ד׳'],['summary','סיכום']];
export const notes=['J≈2.443 A/mm² · 49.61 / 31.49 / 27.87 / 24.52 ממ״ר','50 / 35 / 35 / 25 ממ״ר · הפסד AC≈1.13 kW','H≈74.86−j23.96 A · זרמים חדשים בארבעת הקטעים','מפל מרבי 1.55 V · U_C≈398.45 V'];
export const quizzes={route:['האם הצרכן E מקבל חשמל כשהמפסק פתוח?','כן, מ־A','לא','אפשר להגיע אליו מ־A בלי לעבור דרך CB1.'],sign:['איזו זווית לעומס קיבולי?','חיובית','שלילית','זרם קיבולי מקדים את מתח הייחוס.'], 'sum-question':['האם מחברים גדלים בלבד?','לא','כן','הרכיבים המדומים יכולים להתקזז.'], 'pf-trap':['באיזה מקדם הספק משתמשים?','של הקטע','של צרכן B','הקטע מעביר את סכום הזרמים של כמה צרכנים.'], 'round-up':['מה בוחרים עבור 27.87 ממ״ר?','35 ממ״ר','25 ממ״ר','עיגול מטה מגדיל התנגדות.'], 'heat-path':['אילו קטעים נכללים בהפסד AC?','AB ו־BC','כל ארבעת הקטעים','AC מגיע רק עד נקודה C.'],weights:['לפי מה משקללים את הזרמים?','התנגדויות','אורכים בלבד','לכל קטע חתך שונה.'], 'right-source':['מה מייצג H?','זרם המקור הימני','זרם DE','חלק מהזרם יוצא לצרכן E לפני DE.'],valley:['איפה המתח הנמוך ביותר אחרי הסגירה?','C','E','E מחובר למקור אידיאלי; ב־C כיוון ההספק הפעיל מתהפך.']};
export const prepare=card=>readNetwork(readParts(card));
const byId=new Map(rows.map(row=>[row[1],row]));
export const marks=id=>[[0,marking(byId.get(id)?.[7]||'network')]];
const paper=(k,mark,images)=>{const [x,y,w,h]=ranges[k]||ranges.network;return lens(images[0],...sizes[0],[Math.max(0,x-5),Math.max(0,y-6),Math.min(700-x+5,w+10),Math.min(sizes[0][1]-y+6,h+12)],marking(mark));};
const xs=[43,178,313,448,583],names=['A','B','C','D','E'],colors=[gold,mint,sky,pink];
const fmt=(n,d=2)=>Number(n).toFixed(d), rect=([a,b],digits=2)=>fmt(a,digits).replace('-','−')+(b<0?'−j':'+j')+fmt(Math.abs(b),digits);
const resistance=(w,m)=>w.l/(m.conductivity*w.standard);
const ring=(x,y,c,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="4"/>`;
function network(s,t,m){
 const closed=s==='closed',isNew=s.startsWith('new'),two=closed||isNew,compare=s==='distinction';
 const index=s.startsWith('seg')||isNew?+s.at(-1):-1;
 let o=line(xs[0],172,624,172,dim,5)+dot(624,172,sky,6)+dot(676,172,sky,6)
  +line(624,172,676,two?172:145,two?mint:pink,5)+text(650,211,'CB1',two?mint:pink,21)
  +text(50,214,m.u+' V',mint,23)+text(658,121,m.u+' V',two?mint:sky,22);
 m.wires.forEach((w,i)=>{
  const start=xs[i],end=xs[i+1],mid=(start+end)/2,heat=s==='heat-path'&&i<2;
  const selected=compare?i===0:index<0||index===i,color=heat?pink:mint;
  o+=text(mid,112,w.l+' m',sky,22);
  // In the closed circuit the arrows indicate the chosen positive reference,
  // even for a negative active component. Power directions are drawn separately.
  if(selected&&!closed)o+=arrow(start+10,76,end-10,76,color,t,i*.13,5);
  if((s==='all-open'||index>=0)&&selected)o+=text(mid,46,fmt(isNew?w.mag:w.amps)+' A',color,23);
  if(heat||index===i||compare&&i===0)o+=line(start+2,172,end-2,172,color,9);
 });
 xs.forEach((x,i)=>{o+=dot(x,172,pale,6)+text(x,151,names[i],pale,27);});
 m.loads.forEach((l,i)=>{
  const x=xs[i+1],c=colors[i];
  o+=arrow(x,179,x,246,c,t,i*.12,4)+text(x,277,i===0?l.value+' A':(+l.value/1000)+(i===3?' kVA':' kW'),c,23)
   +text(x,309,l.pf+(i===0||i===3?' (L)':' (C)'),pale,22);
 });
 if(compare)o+=text((xs[0]+xs[1])/2,46,'IAB',mint,26)+text(360,377,'IAB = IB + IBC',mint,32);
 else if(index>=0){
  const w=m.wires[index];
  o+=box(92,331,536,56,'#173749',mint)+text(360,368,w.name+' · '+rect(isNew?w.closed:w.vector)+' A',mint,29);
  if(isNew)o+=text(360,418,'החץ מסמן את כיוון הייחוס',pale,22);
 }else if(closed){
  o+=arrow(46,68,146,68,mint,t)+arrow(676,68,576,68,gold,t)
   +text(360,75,'שני מקורות מחוברים',pale,30)+text(360,379,'הצרכנים והחתכים נשארו כשהיו',mint,28);
 }else o+=text(360,380,s==='heat-path'?'הפסדים רק בשני הקטעים המסומנים':'הזנה ממקור A בלבד',s==='heat-path'?pink:mint,28);
 return o;
}
function phasor(i,t,m){
 const l=m.loads[i],x=139,y=214,[a,b]=l.vector,k=191/Math.hypot(a,b),u=x+a*k,v=y-b*k,c=colors[i];
 const rad=55,end=+l.theta*Math.PI/180*lerp(t,0,1.15);
 return arrow(57,y,652,y,dim,60,0,3)+arrow(x,351,x,66,dim,60,0,3)
  +text(650,194,'Re',sky,24)+text(x-31,88,'Im',sky,24)
  +line(u,y,u,v,sky,3,'stroke-dasharray="6 6"')+line(x,v,u,v,sky,3,'stroke-dasharray="6 6"')
  +path(`M${x+rad} ${y}A${rad} ${rad} 0 0 ${b<0?1:0} ${x+rad*Math.cos(end)} ${y-rad*Math.sin(end)}`,gold,4)
  +arrow(x,y,u,v,c,t)+dot(x,y,pale,5)
  +text(457,62,'I'+l.name+' = '+fmt(Math.hypot(a,b))+' A',c,32)
  +text(493,132,'θ = '+(b>0?'+':'')+String(l.theta).replace('-','−')+'°',gold,30)
  +text(508,277,'Re = '+fmt(a,3)+' A',pale,26)+text(508,321,'Im = '+fmt(b,3).replace('-','−')+' A',sky,26)
  +text(360,403,rect(l.vector,3)+' A',c,31);
}
function add(t,m){
 const a=m.loads[2].vector,b=m.loads[3].vector,x=130,y=185,k=5.8,u=x+a[0]*k,v=y-a[1]*k,w=u+b[0]*k,z=v-b[1]*k;
 return arrow(55,y,650,y,dim,60,0,3)+arrow(x,314,x,42,dim,60,0,3)
  +text(645,166,'Re',sky,23)+text(93,60,'Im',sky,23)
  +arrow(x,y,u,v,sky,t)+arrow(u,v,w,z,pink,t,.7)+arrow(x,y,w,z,mint,t,1.4)
  +text(u-7,v-19,'ID',sky,27)+text(425,135,'IE',pink,27)
  +text(360,361,'ICD = '+m.wires[2].amps+' A',mint,32)
  +text(360,404,'מחברים לפי כיוון וגודל',pale,24);
}
function budget(t,m,id){
 if(!['x-drop','r-drop','x-percent','r-percent','percent-formula'].includes(id)){
  return text(360,65,'מפל מתח מותר',pale,30)+box(45,108,630,68)+box(45,108,630*lerp(t),68,mint)
   +text(360,153,'3% × '+m.u+' V = '+m.limit+' V','#0c2433',30)
   +arrow(320,185,200,272,mint,t,.55)+arrow(400,185,520,272,gold,t,.55)
   +text(200,320,'התנגדות',mint,28)+text(520,320,'היגב',gold,28)
   +text(200,370,'ΔUᵣ = ?',mint,28)+text(520,370,'ΔUₓ = ?',gold,28);
 }
 const limit=+m.limit,frac=+m.x/limit;return text(360,56,'מפל מתח מותר של '+limit+' וולט',mint,34)+box(45,121,630,62)+box(45,121,630*(1-frac)*lerp(t,0,1.3),62,mint)+box(45+630*(1-frac),121,630*frac*lerp(t,.5,1.1),62,gold)+text(360,164,id==='x-drop'?'ΔUᵣ = ?':m.active+' V', '#0c2433',30)+line(650,188,590,240,gold,3)+text(560,275,m.x+' V',gold,31)+text(560,321,'היגב',gold,25)+text(240,275,id==='x-drop'?'':m.da+'%',mint,32)+text(240,321,'התנגדות',mint,25)+text(360,397,'3% · '+m.u+' V',pale,30);}
function areas(s,t,m,id){
 const std=s!=='areas',res=s==='resistance',trial=id.startsWith('down');
 const current=m.wires.findIndex(w=>id==='area-'+w.name||id==='choose-'+w.name.toLowerCase());
 const visible=current>=0?current:trial||id==='round-up'?1:id==='density'||id==='j'||id==='divide'||id==='round'?-1:3;
 let out=text(360,44,res?'התנגדות לכל קטע':trial?'בדיקה בלבד · הקטנת החתך ב־CD':std?'בחירה תקנית כלפי מעלה':'חתכים לפי צפיפות אחידה',mint,29);
 m.wires.forEach((w,i)=>{
  const x=100+i*173,show=i<=visible||trial&&i===2,area=trial&&i===2?25:std?w.standard:w.area;
  const color=trial&&i===2?pink:colors[i],radius=Math.sqrt(+area)*6.5*lerp(t,.14*i,1.1);
  if(i===current)out+=ring(x,161,color,64);
  out+=dot(x,161,color,radius)+text(x,264,w.name,sky,28)+text(x,312,show?area+' mm²':'F = ?',pale,24)
    +text(x,353,res?fmt(w.R,5)+' Ω':std?'← '+w.area:id==='density'?'J = ?':'J = '+m.j,color,22);
 });
 return out;
}
// The branch current at E is local. IDE uses the same D → E reference as the table.
function junction(show,t,m){
 const w=m.wires[3],H=String(m.h).replace('-','−');
 return text(360,40,'הזרמים בצומת E',pale,31)
  +line(65,150,655,150,dim,5)+line(360,150,360,247,dim,5)
  +arrow(642,150,382,150,mint,t)+arrow(76,150,338,150,sky,t,.24)+arrow(360,160,360,248,gold,t,.55)
  +dot(65,150,sky,8)+dot(655,150,mint,8)+dot(360,150,pale,9)+ring(360,150,pale,17)
  +text(65,191,'D',sky,27)+text(655,191,'U₁',mint,27)+text(360,119,'E',pale,31)
  +text(176,105,'IDE',sky,29)+text(532,105,'H',mint,30)
  +text(199,207,show?rect(w.closed)+' A':'כיוון הייחוס',sky,23)
  +text(519,207,show?H+' A':'מהמקור הימני',mint,23)
  +text(360,283,show?'IE ≈ '+rect(m.loads[3].vector,3)+' A':'זרם הצרכן המקומי',gold,26)
  +box(57,315,606,87,'#123149',dim)
  +text(360,354,'H + IDE = IE',pale,31)
  +text(360,389,show?'הרכיב הפעיל בקטע DE פונה שמאלה':'מחברים את הזרמים כגדלים מרוכבים',sky,23);
}
function weights(s,t,m){
 const stop=names.indexOf(s.at(-1)),x=[55,205,355,505,655],selected=m.wires.slice(0,stop),c=gold;
 const terms=selected.map(w=>'R'+w.name).reverse().join(' + ');
 const sum=selected.reduce((v,w)=>v+resistance(w,m),0);
 let o=text(360,40,'משקל צרכן '+names[stop]+' בהזנה מימין',mint,29)
  +text(360,82,'מודדים עד המקור השמאלי',pale,24)
  +line(x[0],185,x[4],185,dim,5);
 m.wires.forEach((w,i)=>{
  const mid=(x[i]+x[i+1])/2,active=i<stop,ink=active?c:sky;
  o+=text(mid,122,w.name,ink,25)+text(mid,162,fmt(resistance(w,m),6),ink,24);
  if(active){
   const p=lerp(t,(stop-i-1)*.45,.5);
   o+=line(x[i+1],185,x[i+1]-150*p,185,c,10);
  }
 });
 x.forEach((pos,i)=>{
  const active=i===stop;
  o+=dot(pos,185,active?c:pale,7)+text(pos,232,names[i],active?c:pale,27);
  if(active)o+=ring(pos,185,c,16)+arrow(pos,245,pos,285,c,t,0,5);
 });
 return o+text(x[0],277,'U₂',sky,28)+text(x[4],277,'U₁',mint,28)
  +box(39,303,642,102,'#15344a',dim)
  +text(360,343,terms+' = '+fmt(sum,6)+' Ω',c,27)
  +text(360,383,'מחברים את התנגדויות הקטעים המסומנים באוהם',pale,21);
}
function activeFlow(s,t,m){
 const x=[51,204,360,516,669],meet=s==='meet';
 let o=text(360,43,'כיוון ההספק הפעיל',pale,31)
  +text(360,84,'הרכיב הממשי של זרם הקטע באמפר',sky,24)
  +line(x[0],201,x[4],201,dim,5);
 m.wires.forEach((w,i)=>{
  const left=i<2,selected=meet||left===(s==='leftActive'),c=left?mint:gold;
  if(!selected)return;
  const a=x[i],b=x[i+1],delay=(left?i:3-i)*.55;
  o+=text((a+b)/2,156,(w.closed[0]>0?'+':'')+fmt(w.closed[0]).replace('-','−'),c,28)
   +arrow(left?a+9:b-9,201,left?b-17:a+17,201,c,t,delay,8);
 });
 x.forEach((pos,i)=>{o+=dot(pos,201,pale,6)+text(pos,250,names[i],i===2?pink:pale,29);});
 if(meet)o+=ring(360,201,pink,19)+arrow(360,262,360,315,pink,t,.8,6);
 return o+text(53,299,'U₂',mint,28)+text(666,299,'U₁',gold,28)
  +text(360,368,meet?'שתי ההזנות נפגשות בנקודה C':s==='leftActive'?'רכיב חיובי · ההספק מגיע משמאל':'רכיב שלילי · ההספק מגיע מימין',meet?pink:s==='leftActive'?mint:gold,27)
  +text(360,407,'כיוון הייחוס של הזרם נשאר מ־A ל־E',sky,22);
}
function losses(id,t,m){
 const count=id==='answer-b'||id==='loss-bc'?2:id==='loss-ab'?1:0;
 const values=m.wires.slice(0,2).map(w=>3*Math.hypot(...w.vector)**2*resistance(w,m));
 let o=text(360,42,'הפסדי הספק בדרך מ־A עד C',pale,30);
 for(let i=0;i<2;i++){
  if(i>=count&&count!==0)continue;
  const w=m.wires[i],y=95+i*128,c=i===0?gold:sky;
  o+=text(49,y,w.name,c,29,'start')+text(360,y,w.l+' m   ·   '+w.standard+' mm²   ·   '+w.amps+' A',pale,24);
  if(count){
   const progress=i<count-1?1:lerp(t,0,1.2);
   o+=box(49,y+22,375,30)+box(49,y+22,375*progress*values[i]/Math.max(...values),30,c)
    +text(670,y+47,fmt(values[i])+' W',c,29,'end');
  }else o+=flow('M66 '+(y+40)+'h420',t,c)+text(652,y+50,'ΔP = ?',c,28,'end');
 }
 if(id==='answer-b')o+=box(56,325,608,78,'#15344a',mint)
  +text(360,374,'ΔP AC ≈ '+fmt(values[0]+values[1])+' W ≈ '+fmt((values[0]+values[1])/1000)+' kW',mint,29);
 else o+=text(360,374,count===1?'בשלב זה מחשבים את ההפסד ב־AB':count===2?'כל קטע מחושב עם החתך שלו':'החימום תלוי בריבוע גודל הזרם',mint,27);
 return o;
}
function profile(s,t,m){
 const compare=s==='compare',last=compare?4:+s.at(-1),x=[70,215,360,505,650],u=+m.u;
 const min=Math.max(...m.values),open=[0];
 for(const w of m.wires)open.push(open.at(-1)+Math.sqrt(3)*resistance(w,m)*w.vector[0]);
 const Y=d=>97+(compare?141:175)*d/(compare?open[4]:min);
 let o=text(360,37,compare?'השוואת מתחים ללא היגב':'מתח הקו ללא היגב',pale,29);
 for(let i=0;i<=4;i++){
  o+=line(x[i],98,x[i],compare?289:329,dim,1.6,'stroke-dasharray="4 8"')
   +text(x[i],compare?320:357,names[i],i===2&&last>=2?pink:sky,27);
 }
 o+=line(34,97,684,97,dim,2)+text(70,75,u+' V',mint,24);
 function trace(drops,c,dashed){
  for(let i=1;i<=last;i++){
   const r=compare?lerp(t,.24*(i-1),.33):i===last?lerp(t,0,1.05):1;
   const y=Y(drops[i-1]);
   o+=line(x[i-1],y,x[i-1]+(x[i]-x[i-1])*r,y+(Y(drops[i])-y)*r,c,5,dashed?'stroke-dasharray="10 9"':'');
  }
  for(let i=0;i<=last;i++){
   const y=Y(drops[i]),low=!dashed&&i===2;
   o+=dot(x[i],y,low?pink:c,7);
   if(low)o+=ring(x[i],y,pink,15);
   if(!i||compare&&!(low||i===4))continue;
   const labelY=compare&&low?75:low||dashed||!compare&&i<4?y+(low?43:36):y-22;
   o+=text(x[i],labelY,fmt(u-drops[i])+' V',low?pink:dashed?gold:mint,23);
  }
 }
 if(compare)trace(open,gold,true);
 trace(m.values,mint,false);
 if(compare){
  o+=line(62,350,153,350,gold,5,'stroke-dasharray="10 9"')+text(408,359,'מפסק פתוח · מפל מרבי '+fmt(open[4])+' וולט',gold,25)
   +line(62,396,153,396,mint,5)+text(408,405,'מפסק סגור · מפל מרבי '+fmt(min)+' וולט',mint,25);
 }else{
  o+=text(360,403,last===0?'מתח המקור השמאלי':last===1?'מפל המתח עד B הוא '+fmt(m.values[1])+' וולט':
   last===2?'מפל המתח עד C הוא '+fmt(m.values[2])+' וולט':last===3?'מ־C ל־D המתח עולה':'ב־E חוזרים למתח המקור',last===2?pink:mint,26);
 }
 return o;
}
export function draw(id,t,images,m){
 const row=byId.get(id),s=row?.[6]||'summary';
 if(s.startsWith('paper:'))return paper(s.slice(6),row[7],images);
 if(s.startsWith('ph')&&!s.startsWith('profile'))return phasor(+s.at(-1),t,m);
 if(s==='add')return add(t,m);
 if(s==='sign')return line(75,214,650,214,dim,3)+line(280,45,280,390,dim,3)+arrow(280,214,490,90,mint,t)+arrow(280,214,490,340,gold,t,.4)+text(500,75,'קיבולי +j',mint,29)+text(500,375,'השראי −j',gold,29);
 if(s==='material')return text(360,60,'ρ = 1/'+m.conductivity,mint,34)+box(75,104,570,62,'#70512a',gold)+flow('M100 135H620',t,mint)+text(360,224,'X₀ = '+m.x0+' Ω/km',sky,32)+path('M90 300Q150 220 210 300T330 300T450 300T570 300',sky,6)+text(360,398,'השראות והיגב בזרם חילופין',pale,28);
 if(s==='budget')return budget(t,m,id);
 if(['areas','standard','resistance'].includes(s))return areas(s,t,m,id);
 if(s==='verify')return bars([['ΔU R',m.ua+' V',+m.ua,mint],['ΔU X',m.ur+' V',+m.ur,gold]],t,+m.limit)+text(360,408,m.actual+' V · '+m.percent+'% &lt; 3%',mint,31);

 if(s==='heat')return losses(id==='summary-b'?'answer-b':id,t,m);
 if(s==='source'||s==='split')return junction(s==='split',t,m);
 if(/^weight[BCD]$/.test(s))return weights(s,t,m);
 if(['leftActive','rightActive','meet'].includes(s))return activeFlow(s,t,m);
 if(id==='vary'||id==='shift'){
  const ohms=m.wires.reduce((total,w)=>total+resistance(w,m),0),delta=5;
  return text(360,60,'הרחבה · דוגמה להפרש מתחים',sky,30)
   +text(92,150,m.u+' V',mint,32)+text(627,150,(m.u-delta)+' V',gold,32)
   +line(90,214,630,214,dim,5)+dot(90,214,mint,10)+dot(630,214,gold,10)+arrow(107,214,610,214,mint,t,0,6)
   +text(360,289,'ΔU = '+delta+' V',pale,30)
   +text(360,364,id==='vary'?'I₀ = ?':'I₀ = 5 / (√3 × '+fmt(ohms,6)+') ≈ '+fmt(delta/(Math.sqrt(3)*ohms))+' A',mint,28);
 }
 if(s==='h')return text(360,65,'Σ R·I = '+m.sumRI,gold,29)+line(100,104,620,104,pale,4)+text(360,155,'Σ R = '+m.sumR+' Ω',sky,30)+text(360,280,'H = '+m.h+' A',mint,36)+text(360,370,'אותו H לכל קטע',pale,31);
 if(s.startsWith('profile')||s==='compare')return profile(s,t,m);
 if(s==='summary')return text(360,64,'J = '+m.j+' A/mm²',mint,34)+text(360,145,m.wires.map(w=>w.standard).join(' / ')+' mm²',sky,34)+text(360,227,'ΔP AC ≈ '+fmt(m.wires.slice(0,2).reduce((a,w)=>a+3*Math.hypot(...w.vector)**2*resistance(w,m),0)/1000)+' kW',gold,34)+text(360,310,'H = '+m.h+' A',mint,33)+text(360,388,'C · '+fmt(+m.u-m.values[2])+' V',pink,34);
 return network(s,t,m);
}
