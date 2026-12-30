import {playbackControls} from './playback.mjs?v=1';
import {workedStep,workedHelp} from './worked-step.mjs';
import {workedLines} from '../fault-work.mjs?v=6';
import {openQuestion} from '../private-question.mjs?v=4';
import {locate} from './player.mjs?v=audio3';
import {pairRecording} from './recording.mjs';
const recording = null; // Pinned alongside the script by the Pages build.

const sections=[[0,'פתיחה'],[175,'א׳'],[590,'ב׳'],[764,'ג׳'],[902,'סיכום']];
// Stable drawing IDs, titles, captions, inclusive bank line ranges and booklet pages.
// Playback positions below follow revision 2 and are independent of the drawing IDs.
const script=[
[0, "רשת עם שתי הזנות", "אביב 2026 · מועד ב׳ · שאלה 1. הכינו דף, מחשבון ונוסחאון."],
[24, "מתחילים משמאל", "עקבו אחרי הקו העליון. הצומת C מוביל לענף נוסף."],
[33, "שני מקורות בקצות הקו", "רשמו ליד כל מקור את המתח השלוב שלו."],
[64, "מסמנים את אורכי הקטעים", "כל מרחק שייך לקטע שבין שתי נקודות סמוכות."],
[81, "חתך אחיד בקו הראשי", "בכל ארבעת הקטעים שטח החתך זהה."],
[92, "מסתעפים בנקודה C", "ממשיכים דרך G עד H."],
[109, "שינוי חתך", "בענף התחתון אותו אורך של מוליך יוצר התנגדות גדולה יותר."],
[128, "מה נתון ומה מניחים?", "המתח הנקוב הוא 400 וולט והיגב המוליכים זניח. מניחים עומסים מאוזנים ומקורות באותו מופע."],
[140, "הערך המפורש בשאלה קובע", "בעמ׳ 6 הערך הכללי לנחושת הוא 1/57. בשאלון נתון במפורש 1/58 ולכן מציבים אותו.", "1", 6],
[156, "איזה מתח מציבים?", "לזרמי הצרכנים משתמשים ב־400 וולט נקוב. ההפרש בין 402 ל־400 וולט יוצר זרם משלים."],
[175, "א׳ · שישה זרמי קטעים", "רושמים כל זרם כמספר מרוכב עם כיוון ייחוס.", "12:13", 6],
[188, "בוחרים כיוונים חיוביים", "ימינה בקו הראשי ולמטה בענף. נשמור על הכיוונים גם אם נקבל רכיב שלילי."],
[202, "מתח שלוב ומתח מופע", "בחיבור כוכב מחלקים את המתח השלוב בשורש שלוש.", "3", 3],
[211, "הקשר בין הספק לזרם", "בעמ׳ 6 מוצג ההספק בעזרת הצמוד של הזרם. עכשיו נבחר בקשר הישיר לגודל הזרם התלת־מופעי.", null, 6],
[215, "הספק תלת־מופעי וזרם הקו", "בעמ׳ 20 הקשר מוצג בעומס מרבי. משתמשים בו כאן לעומסים הנתונים, עם המתח השלוב הנקוב.", null, 20],
[225, "B · נתון הספק פעיל", "ממירים קילוואט לוואט. מקדם ההספק דרוש כדי למצוא את ההספק המדומה.", "5", 20],
[237, "מדוע מחלקים ב־0.8?", "20 קילוואט הם 80% מגודל ההספק המדומה. בשבר עם ההספק הפעיל בעמ׳ 20 החלוקה כבר כלולה.", "7", 6],
[245, "מכוונים את המחשבון", "עובדים במעלות ובמצב מספרים מרוכבים. את סימן הזווית בוחרים לפי סוג הצרכן.", "12:13", 6],
[251, "כל המכנה בסוגריים", "שורש שלוש, המתח ומקדם ההספק נמצאים יחד במכנה.", "8", 20],
[262, "גודל הזרם ב־B", "שני השברים נותנים אותה תוצאה. ממשיכים עם הערך השמור.", "8:10", 20],
[266, "הזרם ב־B מפגר", "בוחרים את מתח המופע כייחוס. לזרם השראי נותנים זווית שלילית.", "14", 6],
[273, "מקלידים במצב מרוכבים", "מקלידים את גודל הזרם השמור, סימן זווית וקוסינוס הפוך בסימן שלילי.", "14:15", 6],
[280, "B · מעבר לרכיבים", "במחשבון האות i מייצגת את j. שמרו את המספר המלא בזיכרון.", "18", 6],
[291, "D · נתון הספק מדומה", "מקדם ההספק קובע את הזווית בלבד.", "19", 20],
[303, "D · גודל הזרם", "בעיגול לשתי ספרות מתקבל 57.74 אמפר.", "20:21", 20],
[312, "D · עומס השראי", "גם כאן הזרם מפגר אחרי המתח.", "22:23", 6],
[320, "D · רושמים את הרכיבים", "הרכיב המדומה שלילי.", "26", 6],
[328, "G · עומס קיבולי", "מבין ארבעת הצרכנים רק G קיבולי. הזרם שלו מקדים את המתח.", "27:28", 6],
[347, "G · מעל הציר", "הרכיב המדומה חיובי ויקזז חלק מהרכיב ההשראי.", "31", 6],
[353, "H · חוזרים לעומס השראי", "גודל הזרם 15 אמפר. הזווית שלילית, בקירוב מינוס 31.79 מעלות.", "32:33", 6],
[365, "H · מתחת לציר", "זהו גם הזרם בקטע האחרון של הענף.", "36", 6],
[377, "מתחילים בקצה הענף", "רק הצרכן H מוזן דרך GH.", "37", 8],
[386, "מה עובר לפני הפיצול?", "דרך CG עובר הזרם של שני הצרכנים יחד.", "38", 8],
[395, "מדוע הסכום קטן מ־25 אמפר?", "מצמידים את זנב הווקטור השני לראש הראשון. הרכיבים המדומים כמעט מתקזזים.", "39", 6],
[407, "זרם הענף השקול", "החץ הזהוב מחבר את נקודת ההתחלה לסוף.", "39:40", 6],
[423, "מחליפים את הענף בעומס אחד", "בחישוב הקו הראשי סופרים את הזרם היוצא מ־C פעם אחת בלבד.", "40", 8],
[437, "שני מקורות וחתך אחיד", "מסכמים רק את הקטעים שבין המקורות.", "42", 8],
[449, "המרחק הנגדי", "לכל אחד משלושת העומסים מודדים את המרחק עד E. החלק של מקור A גדל ככל שהעומס קרוב אליו.", "43:45", 8],
[466, "המרחק מ־C עד E", "הענף מופיע כעומס מרוכז ב־C.", "44", 8],
[469, "המרחק מ־D עד E", "נותר רק הקטע האחרון.", "45", 8],
[478, "תרומת העומסים מצד A", "בקריינות A עם כוכבית מסמן את השבר בלבד. משאירים לידו מקום לתוספת הזרם המשלים.", "46", 8],
[481, "שלוש מכפלות במונה", "כל זרם מוכפל במרחק עד E. מחלקים את כל המונה ב־170 מטר.", "47", 8],
[490, "הזרם לפני ההשוואה", "השבר נותן את תרומת העומסים בלבד. הפלוס נבחר כי המתח ב־A גבוה יותר.", "48:49", 8],
[497, "זרם השוואה", "הפרש המתחים מניע זרם נוסף מ־A לכיוון E.", null, 8],
[503, "הגבוה פחות הנמוך", "מציבים את הפרש המתחים השלובים במונה. שורש שלוש נמצא במכנה.", "58", 8],
[507, "התנגדות הקו למופע", "משתמשים בחתך הקו הראשי לכל אורכו.", "51:52", 8],
[511, "עכבת המסלול", "היגב הקו זניח. לכן העכבה שווה להתנגדות המוליך בין המקורות.", "56", 8],
[514, "תוספת ממשית בלבד", "היגב הקו זניח ולכן התוספת בכיוון המתח.", "59:60", 8],
[520, "הזרם היוצא מ־A", "מחברים את זרם ההשוואה פעם אחת.", "61", 8],
[523, "הזרם בקטע AB", "הרכיב המדומה נשאר כפי שהיה. הזרם המשלים כבר כלול בתוצאה.", "61:62", 8],
[531, "ב־B מחסרים את העומס המקומי", "מחסרים מספר מרוכב שלם בסוגריים.", "63:64", 8],
[537, "מה נשאר ב־BC?", "חיסור רכיב מדומה שלילי מקטין כאן את גודל הרכיב המדומה.", "64:65", 8],
[540, "ב־C מחסרים את זרם הענף", "היתרה ממשיכה לכיוון D.", "66:68", 8],
[543, "ב־D מחסרים את זרם הצרכן", "עדיין משתמשים בכיוון החיובי ימינה.", "69:71", 8],
[550, "רכיב ממשי שלילי", "ההספק הפעיל מגיע מ־E אל D. בהיפוך כיוון הייחוס הופכים את שני הסימנים.", "73:74", 8],
[570, "ששת זרמי הקטעים באמפר", "הרשימה שומרת על חצי הייחוס המקוריים."],
[578, "בדיקה בצומת D", "שתי ההזנות יחד מספקות את זרם הצרכן.", "75:76", 8],
[590, "ב׳ · היכן המתח מזערי?", "נבדוק את מפגש ההזנות D וגם את קצה הענף H."],
[604, "מפל מתח תלת־מופעי", "בעמ׳ 6 מופיעה הנוסחה לקטע יחיד. בעמ׳ 7 נבחר בטבלת מפל המתח בוולטים.", "80", 6],
[610, "שני רכיבים למפל", "שורת רשת תלת־פאזית לפי זרמי קטעים. מחברים את המפל הפעיל ואת המפל ההיגבי.", "82:83", 7],
[615, "הטור של המפל הפעיל", "לכל קטע מצמידים את הרכיב הפעיל של הזרם ואת האורך שלו. בקו הראשי מציבים חתך 16 ממ״ר.", null, 7],
[620, "הטור של המפל ההיגבי", "היגב המוליכים זניח ולכן התרומה הזאת מתאפסת.", "84", 7],
[627, "למה רק הרכיב הממשי?", "כשההיגב זניח, ההיטל על ציר המתח כבר כולל את מקדם ההספק.", null, 6],
[635, "ההיטל על ציר המתח", "לוקחים את הרכיב הממשי שכבר חישבנו. אין צורך להכפיל שוב במקדם ההספק.", "86", 6],
[655, "מסלול ראשון · הקו הראשי", "לכל קטע מציבים אורך וזרם משלו, בחתך 16 ממ״ר.", "87:88", 7],
[666, "המתח ב־B", "מחסרים את המפל ממתח ההזנה.", "89:90", 7],
[670, "המפל בקטע BC", "זרם הקטע השתנה אחרי הצרכן B. מציבים את הרכיב הפעיל של BC.", "91:92", 7],
[671, "שומרים את המתח ב־C", "שומרים את התוצאה לפני עיגול. ממנה נצא גם לענף התחתון.", "93:94", 7],
[678, "המפל בקטע CD", "אחרי C מחסרים את זרם הענף. שטח החתך בקו הראשי נשאר 16 ממ״ר.", "95:96", 7],
[682, "מפגש ההזנות ב־D", "זו הנקודה הנמוכה בקו הראשי.", "97:98", 7],
[688, "בדיקה מהמקור E", "בחישוב מימין לשמאל הופכים את כיוון DE. מתקבל אותו מתח ב־D.", "99:102", 7],
[693, "מסלול שני · חוזרים ל־C", "מחליפים את החתך ל־6 ממ״ר ומתחילים מהמתח השמור.", "94", 7],
[702, "מ־C ל־G", "מציבים את הרכיב הממשי של זרם הענף.", "103:104", 7],
[709, "המתח ב־G", "כבר כאן המתח נמוך מזה שב־D.", "105:106", 7],
[716, "מ־G עד H", "בקטע האחרון נשאר רק הזרם של H.", "107:108", 7],
[724, "המתח בקצה הענף", "מחסרים את המפל האחרון מהמתח ב־G.", "109:110", 7],
[731, "משווים את שני המסלולים", "המינימום של הרשת כולה ב־H. זהו מתח בין מופעים.", "113", 7],
[742, "מפל המתח בענף כולו", "שני קטעים באותו חתך. מחשבים את המפל מ־C עד H ומשווים למסלול בצמתים.", "111:112", 7],
[753, "בדיקת המינימום", "בקו הראשי המינימום נמצא ב־D. מבין כל נקודות הרשת המתח הנמוך ביותר מתקבל ב־H.", "113", 7],
[764, "ג׳ · הפסדי הספק בענף", "אחרי הפיצול ב־G הזרם משתנה. מחשבים כל קטע בנפרד."],
[768, "הפסדים בקו בעל חתך אחיד", "בוחרים בטבלה התחתונה בעמ׳ 9. בסכום יהיו שני איברים, אחד לכל קטע.", null, 9],
[785, "חימום בשלושה מופעים", "מכפילים בשלוש כי ההתנגדות מחושבת למוליך אחד.", null, 9],
[802, "הפעם כל הזרם מחמם", "לוקחים במחשבון את הגודל באמצעות Abs ומעלים בריבוע.", "115", 9],
[828, "CG · ריבוע גודל הזרם", "גם הרכיב המדומה משתתף בחימום.", "116:117", 9],
[836, "CG · אורך 20 מטר", "מכפילים בהתנגדות של הקטע ובשלושה מופעים.", "118:119", 9],
[844, "GH · הגודל נתון", "הגודל הוא 15 אמפר גם כשהזווית שונה מאפס.", "120", 9],
[856, "GH · אורך 50 מטר", "החתך זהה, אבל ההתנגדות גדולה פי 2.5.", "121:122", 9],
[864, "הפסד כולל בענף", "מציבים שני איברים בנוסחת הקו. ב־CG זורם סכום זרמי הצרכנים וב־GH רק הזרם של H.", "124:125", 9],
[873, "בדיקת סכום ההפסדים", "שני ההפסדים כבר כוללים את שלושת המופעים. החיבור נותן אותה תוצאה כמו בטבלה.", "126:127", 9],
[886, "למה ב־GH ההפסד גדול יותר?", "כאן הגידול באורך גובר על הירידה בריבוע הזרם.", "127", 9],
[902, "א׳ · בדקו את ששת הזרמים", "מרחקים מהקצה הנגדי ותוספת זרם ההשוואה."],
[919, "ב׳ · בדקו גם את קצה הענף", "המינימום ב־H ולא במפגש ההזנות.", "113", 7],
[933, "ג׳ · שני קטעים, שני זרמים", "מותר להציב את שני הקטעים באותה נוסחה. הצבת זרם יחיד לכל 70 המטרים תיתן תוצאה שגויה.", "124:125", 9],
[949, "הרחבה · הגדלת חתך הענף", "בזרמים קבועים מגדילים רק את חתך הענף ל־16 ממ״ר. המפל קטן ועדיין המתח ב־H נמוך מזה שב־D.", "128:130", 7],
[964, "בדיקה עצמית", "נסו לשחזר את המסלולים על דף ולבדוק את התוצאות בפתרון המלא."]
];
const starts=[0, 24.02, 32.96, 63.38, 80.28, 91.9, 107.93, 126.9, 139.87, 155.59, 175.22, 187.51, 201.38, 211.13, 214.65, 224.17, 232.6, 244.6, 251.25, 262.7, 266.61, 272.6, 281, 290.68, 302.69, 308.2, 316.54, 323.83, 345.14, 349.51, 356.61, 367.48, 372.61, 382.62, 395.0, 411.03, 424.61, 437.98, 454.95, 457.03, 459.95, 468.75, 478.2, 484.88, 490.7, 495.84, 499.45, 501.98, 507.24, 511.04, 518.38, 525.0, 527.95, 530.8, 538.24, 558.65, 566.19, 577.96, 592.52, 598.15, 603.15, 609.05, 614.4, 623.25, 642.51, 654.85, 657.65, 659.34, 663.56, 664.98, 669.76, 674.87, 681.22, 688.0, 695.91, 704.1, 710.17, 722.14, 733.64, 743.65, 756.94, 762.94, 781.92, 805.24, 813.17, 821.15, 832.82, 840.35, 847.07, 858.83, 874.87, 891.73, 905.89, 921.38, 936.45];
const at=phase=>starts[script.findIndex(row=>row[0]===phase)];
const mint='#5debd2',gold='#ffd079',blue='#87bcff',white='#f5faff';
const label=(x,y,v,c=white,size=32)=>`<text direction="${/[א-ת]/.test(v)?"rtl":"ltr"}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="bold" fill="${c}">${v}</text>`;
const line=(x,y,u,v,c,w=6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
function arrow(x,y,u,v,c,t){
 const k=Math.min(1,.13+t/1.3),X=x+(u-x)*k,Y=y+(v-y)*k;
 return line(x,y,X,Y,c,8)+`<path transform="translate(${X} ${Y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="M0 0L-22 -12V12Z" fill="${c}"/>`;
}
const nodes={A:[54,100],B:[196,100],C:[330,100],D:[476,100],E:[656,100],G:[330,238],H:[330,366]};
const edges=['AB','BC','CD','DE','CG','GH'];
function route(s){
 if(s<175)return '';
 if(s<225)return '012345';
 if(s<377)return '';
 if(s<386)return '5';
 if(s<437)return '4';
 if(s<449)return '0123';
 if(s<466)return '123';
 if(s<469)return '23';
 if(s<478)return '3';
 if(s<520)return '0123';
 if(s<531)return '0';
 if(s<540)return '1';
 if(s<543)return '2';
 if(s<570)return '3';
 if([570,731,742,753,902,919,949,964].includes(s))return '012345';
 if(s<590)return '23';
 if(s<655)return '2345';
 if(s<670)return '0';
 if(s<678)return '01';
 if(s<688)return '012';
 if(s<693)return '3';
 if(s<702)return '01';
 if(s<716)return '4';
 if(s<764)return '5';
 if(s<828)return '45';
 if(s<844)return '4';
 if(s<864)return '5';
 return '45';
}
function vector(s,t){
 const n=s<291?'B':s<328?'D':s<353?'G':'H';
 const [a,b,v]=({B:[28.87,-21.65,'20 kW   ·   0.8 L'],D:[50.23,-28.47,'40 kVA   ·   0.87 L'],G:[7.07,7.07,'10 A   ·   0.707 C'],H:[12.75,-7.90,'15 A   ·   0.85 L']})[n];
 // The receiver's data precede the polar-to-rectangular conversion.
 const components=[280,320,347,365,635,627,802].includes(s);
 const sum=s>=395&&s<423,projection=s===627||s===635,heat=s===802;
 const grid=line(66,222,670,222,'#526980',3)+line(130,56,130,395,'#526980',3)+label(661,207,'Re',white,27)+label(88,75,'j',white);
 if(sum){if(s===407)t+=4;return grid+arrow(130,222,295,57,mint,t)+arrow(295,57,592,241,blue,Math.max(0,t-1.3))+arrow(130,222,592,241,gold,Math.max(0,t-2.6))+label(204,95,'G',mint)+label(490,116,'H',blue)+label(360,312,'CG  ·  G + H',gold)+label(360,381,'+7.07 − 7.90 = −0.83',white);}
 const x=heat?19.82:projection?67.12:a,y=heat?-.83:projection?-31.79:b;
 const k=Math.min(410/x,151/Math.abs(y)),X=130+k*x,Y=222-k*y;
 const title=heat?'CG  ·  19.82 − j0.83 A':projection?'AB  ·  67.12 − j31.79 A':n+'   ·   '+v;
 return grid+label(390,38,title,gold)+line(X,Y,X,222,blue,4)
  +arrow(130,222,X,222,projection?gold:blue,t)+arrow(130,222,X,Y,heat?gold:mint,t)
  +label((130+X)/2,y>0?267:202,components?x:'Re I',projection?gold:blue)
  +label(X+74,heat?278:(222+Y)/2,components?(y>0?'+':'')+y:'Im I',mint,28)
  +(heat?label(380,362,'גודל הזרם כולו',gold):projection?label(380,105,'ההיטל על ציר המתח',gold):'');
}

// The branch counts once at C. Disconnect the loads only when isolating I₀.
function feeder(s,t){
 const balancing=s>=497,measure=s>=449&&s<478;
 const selected=s<466?1:s<469?2:3;
 let art=line(54,148,656,148,'#7591ac',8);
 for(const [i,n] of [...'ABCDE'].entries()){
  const x=nodes[n][0];
  art+='<circle cx="'+x+'" cy="148" r="9" fill="'+white+'"/>'+label(x,126,n,white,30);
  if(i<4)art+=label((x+nodes['BCDE'[i]][0])/2,187,[30,25,35,80][i]+' m',white,28);
  if(i===0||i===4)continue;
  if(balancing){
   art+=line(x,148,x,209,blue,4)+line(x,209,x+26,243,blue,4)+line(x,258,x,280,blue,4)+label(x,318,'מנותק',blue,27);
  }else{
   const c=measure&&selected!==i?blue:mint;
   art+=arrow(x,156,x,254,c,t)+label(x,297,['','B','CG','D'][i],c);
  }
 }
 if(balancing){
  art+=arrow(54,66,656,66,gold,t)+label(360,39,'402 − 400 = 2 V',gold);
  art+=label(360,394,s>=514?'A → E   ·   I₀ ≈ 6.30 A':'A → E   ·   170 m',mint,35);
 }else{
  const start=measure?nodes['ABCDE'[selected]][0]:54;
  const end=start+(656-start)*Math.min(1,t/1.1);
  art+=line(start,67,end,67,gold,5)+line(start,55,start,79,gold,4)+line(end,55,end,79,gold,4);
  art+=label(360,38,measure?['','BE = 140 m','CE = 115 m','DE = 80 m'][selected]:'AE = 170 m',gold);
  if(s>=478)art+=label(360,387,'BE · 140 m  |  CE · 115 m  |  DE · 80 m',mint,29);
  else art+=label(360,387,'16 mm²',blue);
 }
 return art;
}
function verifyD(t){
 return arrow(82,145,338,145,mint,t)+arrow(638,145,382,145,gold,t)
  +label(82,118,'C',mint)+label(360,118,'D')+label(638,118,'E',gold)
  +label(166,53,'18.43 − j9.31 A',mint)+label(554,53,'31.80 − j19.16 A',gold)
  +arrow(360,145,360,313,blue,Math.max(0,t-1.1))
  +label(360,369,'50.23 − j28.47 A',blue,39);
}

// Shared voltage scale. Distance from A sets each abscissa.
function profile(t,volts,wider){
 const potential=wider?{...volts,G:395.72,H:394.53}:volts;
 let art=line(50,356,674,356,'#526980',3)+line(50,68,50,356,'#526980',3)
  +label(107,42,'V',blue,28)+label(282,42,'ABCDE',mint)+label(536,42,wider?'CGH · 16 mm²':'CGH · 6 mm²',gold,29);
 const position=n=>[50+({A:0,B:30,C:55,D:90,E:170,G:75,H:125})[n]*3.49,92+(402-Number(potential[n]))*21];
 if(![...'ABCDEGH'].every(n=>Number.isFinite(Number(potential[n]))))return art;
 edges.forEach(([a,b],i)=>{
  const [x,y]=position(a),[u,v]=position(b),k=Math.min(1,Math.max(0,(t-i*.38)/.5));
  art+=line(x,y,x+k*(u-x),y+k*(v-y),i<4?mint:gold,6);
 });
 for(const n of 'ABCDEGH'){
  const [x,y]=position(n),c='GH'.includes(n)?gold:mint;
  art+='<circle cx="'+x+'" cy="'+y+'" r="8" fill="'+c+'"/>';
  const dx={A:0,B:9,C:0,D:5,E:0,G:-10,H:27}[n];
  art+=label(x+dx,y+(n==='G'?38:n==='H'?8:-22),n,c,28);
 }
 return art+label(186,406,'D   '+potential.D+' V',mint,32)+label(528,406,'H   '+potential.H+' V',gold,32);
}
function heating(s,t,losses){
 let art='';
 ['CG','GH'].forEach((name,i)=>{
  const y=50+i*135,shown=s>=(i?856:836),c=i?gold:mint;
  const k=s>=(i?864:844)?1:Math.min(1,t/1.25);
  art+=label(92,y,name,c)+label(315,y,i?'50 m':'20 m')+label(565,y,shown&&losses[i]?losses[i]+' W':'?',c);
  art+=line(50,y+54,660,y+54,'#263e52',28);
  if(shown&&Number.isFinite(+losses[i]))art+=line(50,y+54,50+6*losses[i]*k,y+54,c,28);
 });
 if(s>=864&&losses[2]){
  const k=Math.min(1,t/1.2),join=50+610*losses[0]/losses[2];
  art+=line(50,320,join,320,mint,25)+line(join,320,join+(660-join)*k,320,gold,25)
   +label(360,402,'Σ   '+losses[2]+' W',white,40);
 }
 return art;
}
function diagram(s,t,answers,volts,losses,src){
 if(s===0||s===24||s===140)return `<svg x="0" y="0" width="720" height="430" preserveAspectRatio="xMidYMid meet" viewBox="${s===140?'0 78 800 410':'85 192 715 380'}"><image href="${src}" width="800" height="581" clip-path="inset(0)"/>${s===140?'<rect x="95" y="144" width="120" height="40" stroke="#c27800" stroke-width="4" fill="#fcba242e"/>':''}</svg>`;
 if((s>=225&&s<377)||(s>=395&&s<423)||s===627||s===635||s===802)return vector(s,t);
 if(s===570||s===902)return answers.map((v,i)=>label(360,54+67*i,v,i%2?white:mint,37)).join('');
 if(s>=423&&s<520)return feeder(s,t);
 if(s===578)return verifyD(t);
 if((s>=731&&s<764)||s===919||s===949)return profile(t,volts,s===949);
 if(s>=828&&s<902||s===933)return heating(s,t,losses);
 if(s>=764&&s<802){
  const cut=223;
  const trace=(x,end,c,delay)=>line(x,145,end,145,'#526980',12)+arrow(x,145,end-14,145,c,Math.max(0,t-delay));
  let chart=trace(53,cut,mint,0)+trace(cut,648,gold,.6);
  for(const [x,n] of [[53,'C'],[cut,'G'],[648,'H']])chart+='<circle cx="'+x+'" cy="145" r="10" fill="'+white+'"/>'+label(x,193,n);
  return chart+label(138,100,'20 m',mint)+label(436,100,'50 m',gold)
   +arrow(cut,205,cut,317,blue,t)+label(cut,365,'10 A · G',blue)
   +arrow(648,205,648,317,gold,t)+label(621,365,'15 A · H',gold)
   +label(360,39,'6 mm²',white);
 }
 const time=s+t,path=route(s);
 let art='';
 edges.forEach(([a,b],i)=>{
   const [x,y]=nodes[a],[u,v]=nodes[b],start=[46,49,52,54,94,101][i];
   if(time<start)return;
   const k=Math.min(1,(time-start)/1.4),active=path.includes(i),rev=i===3&&s>=550;
   art+=line(x,y,x+(u-x)*k,y+(v-y)*k,active?'#28726e':'#7591ac',i<4?12:6);
   if(active){
    const c=rev?gold:mint;
    art+=rev?arrow(u-14,v,x+18,y,c,t):arrow(x,y,u-(i<4?18:0),v-(i>=4?18:0),c,t);
    const f=(t*.62)%1,r=rev?1-f:f;
    art+=`<circle cx="${x+(u-x)*r}" cy="${y+(v-y)*r}" r="7" fill="white"/>`;
   }
   if(time>=[68,72,75,78,96,103][i])art+=label(i<4?(x+u)/2:410,i<4?150:(y+v)/2+17,[30,25,35,80,20,50][i]+' m',active?gold:white,29);
 });
 Object.entries(nodes).forEach(([n,[x,y]],i)=>{
  if(time<[33,47,50,53,55,96,103][i])return;
  const voltage=s>=655&&s<764;
  const on=voltage&&s>=[0,666,671,682,0,709,724][i];
  art+=`<circle cx="${x}" cy="${y}" r="10" fill="${on?gold:white}"/>`+label(i<5?x:x-36,i<5?78:y+10,n,on?gold:white);
  if(on||n==='A'||n==='E')art+=label(i<5?x:178,i<5?32:y+12,(volts[n]??'?')+' V',on?gold:blue,26);
 });
 if(time>=81&&s<764)art+=label(141,210,'16 mm²',blue);
 if(time>=109)art+=label(554,306,'6 mm²',gold);
 if(s===615||s===620)art+=label(151,320,s===615?'Re I':'X ≈ 0',s===615?mint:gold,36);
 if(s===188)art+=label(157,320,'A → E',mint)+label(554,390,'C → G → H',mint);
 if(s>=377&&s<395){
  if(s>=386)art+=arrow(330,238,485,238,mint,t)+label(572,248,'G · 10 A',mint,28);
  art+=arrow(330,366,485,366,blue,t)+label(572,376,'H · 15 A',blue,28);
 }
 if(s>=520&&s<570)art+=label(150,320,s>=550?'E → D':'I'+edges[Number(path)],s>=550?gold:mint,40);
 return art;
}
function mark(viewer,s){
 const pages=viewer?.querySelector('.fi-pages');
 if(!pages)return;
 const section=locate(sections,s);
 const rect=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#ffc33938" stroke="#c17a00" stroke-width="2"/>`;
 const points={A:[172,310],B:[278,310],C:[382,310],D:[520,310],E:[742,310],G:[382,359],H:[382,447]};
 let focus=section>0&&section<4?rect(8,486+(section-1)*28,760,26):'';
 if(s>=225&&s<377)focus+=rect(...(s<291?[189,338,110,60]:s<328?[521,342,120,56]:s<353?[405,360,119,55]:[435,416,115,55]));
 else if(s===140)focus+=rect(96,143,118,42);
 else if(s<175)focus+=rect(119,273,665,202);
 else edges.forEach(([a,b],i)=>{if(route(s).includes(i))focus+=line(...points[a],...points[b],'#01899288',9)});
 pages.style.position='relative';
 pages.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 800 581" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${focus}</svg>`);
 const overlay=pages.lastElementChild,button=document.createElement('button');
 button.textContent='הסתר סימון';
 button.onclick=()=>{overlay.style.display=overlay.style.display?'':'none';button.textContent=overlay.style.display?'הצג סימון':'הסתר סימון'};
 viewer.querySelector('[data-close]').before(button);
}
export function networkLesson(card){
 const lines=workedLines(card.querySelector('.worked-example'));
 const answers=[...card.querySelectorAll('.worked-final strong:first-of-type .worked-answer-text bdi')].slice(0,6).map(el=>el.textContent);
 // Read final values from the same substitutions as the learner, before display rounding.
 const result=(prefix,unit)=>{
  const row=lines.find(line=>line.startsWith(prefix)&&line.endsWith(unit));
  const value=row?.split('\\approx').at(-1).match(/[\d.]+/)?.[0];
  return value?Number(value).toFixed(2):undefined;
 };
 const volts={A:402,E:400};
 for(const n of 'BCDGH')volts[n]=result('\\begin{aligned}U_'+n+'&','\\mathrm V\\end{aligned}');
 const losses=['CG','GH','CGH'].map(n=>Number(result('\\Delta P_{'+n+'}\\approx','\\mathrm W')));
 const src=card.querySelector('.bank-page img').src;
 return {recording, tools:pairRecording(recording), sections:sections.map(([s,h])=>[at(s),h]),chapters:script.map(([s,h])=>[at(s),h]),
 cues:script.map(([s,h,d,f,page])=>[at(s),'network26',s,h,d,f,page?{page}:null]),
 formulaHelp:workedHelp(card,lines),
 lessonFormula(f){
  if(!f)return;
  const [start,end=start]=f.split(':').map(Number);
  return workedStep(lines,start,end);
 },
 commonScene:(_,s,t)=>diagram(s,card.querySelector('#network-listening audio')?.paused && s>=175?Math.max(4,t):t,answers,volts,losses,src)};
}
export function controls(box,article,track,site={}){
 const audio=box.querySelector('audio'),stage=audio.parentElement;
 const index=()=>locate(track.cues,audio.currentTime);
 playbackControls(audio,site.playback,paper=>{
  audio.pause();
  (track.markPaper ?? mark)(openQuestion(stage,article,paper),track.cues[index()][2]);
 });
 track.review?.(stage,audio,track,index);
}
