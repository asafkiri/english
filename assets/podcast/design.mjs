import { ref, maxCurrent, thermal as thermalRef } from './fault-sources.mjs';
// Lesson 8 · Part 2. Times follow the audio, including the changes of example.
// Numbers describe the independent podcast example, not a question from the exam bank.
export const chapters = [
  [0,'מה מזיז פס נחושת?'],
  [83,'מסלול התקלה ומעגל התמורה'],
  [220,'שיקוף עכבות'],
  [369,'השנאי ומשולש העכבות'],
  [504,'זרם קצר תלת־מופעי'],
  [557,'שני כבלים במקביל'],
  [619,'עמידות דינמית'],
  [687,'עמידות תרמית'],
  [779,'ומה אם נוצרת קשת?']
];

export const cues = [
  [0,'bus','rest','מה מזיז פס נחושת עבה?','בתוך הלוח, המבדדים מחזיקים את פסי הצבירה במרחק קבוע זה מזה.'],
  [16,'bus','bend','הכוח שבין הפסים','בזמן קצר, הכוח המגנטי בין הפסים עלול לכופף אותם ולפגוע בתמיכות.'],
  [28,'bus','bent','מה היה אפשר לחשב מראש?','כדי לבדוק אם התמיכות יעמדו בכוח, צריך לדעת מהו זרם הקצר הצפוי.'],
  [43,'feed','map','מהלוח אל השרטוט','כל סמל בשרטוט החד־קווי מייצג חלק של מערכת ההספק.'],
  [58,'feed','parts','מקור, שנאי וקו','השנאי מחבר בין שני צדדים של המערכת שפועלים במתחים שונים.'],
  [71,'feed','overview','מה מחפשים בשרטוט?','נחשב את זרם הקצר ונבדוק שתי השפעות שלו על הפסים. כמה כוח יפעל וכמה חום יצטבר?'],

  [83,'feed','find','איפה מתחילים?','חפשו את הסמל שמסמן את נקודת התקלה. המיקום שלה קובע אילו רכיבים נכללים בחישוב.'],
  [99,'feed','trace','מהמקור עד לברק','עוקבים אחר הקו מהמקור אל נקודת הקצר. בדרך עוברים בשנאי ובכבל.'],
  [120,'feed','example','דוגמה · קצר בקצה הכבל','השנאי מוריד את מתח הרשת. הכבל בצד המתח הנמוך מוביל עד לקצר התלת־מופעי.'],
  [136,'feed','move','ואם מזיזים רק את הקצר?','הקצר עבר ליציאת השנאי. שימו לב איזה רכיב נמצא עכשיו מעבר לברק.'],
  [149,'feed','before','איפה נגמר המסלול?','בדוגמה יש מקור אחד. הזרם ממנו אל הקצר עובר בשנאי ומגיע לתקלה לפני הכבל.'],
  [159,'feed','before','כמו פריצה בצינור הכניסה','המים שיוצאים מהפרצה בכניסה לבניין לא צריכים לעבור קודם בדירות שמעליה.'],
  [173,'feed','before','הכבל נשאר במקומו','במודל הזה אין מקור נוסף שמזין את התקלה מהקצה השני של הכבל.'],
  [185,'feed','model','מעגל תמורה','מתחת לכל רכיב שמשתתף במסלול נסמן את העכבה שמייצגת אותו.'],
  [199,'feed','omit','אילו נתונים צריך?','גם אם קיבלנו את אורך הכבל, כאן מספיקות העכבות של הרשת והשנאי.'],
  [213,'feed','end','חוזרים לקצה הכבל','נחזיר את הברק לקצה. עכשיו הכבל שוב בטור עם הרשת והשנאי.'],

  [220,'feed','volts','שתי רמות מתח','לפני שמחברים עכבות משני צדי השנאי, צריך לייחס את כולן לאותו צד.', null, ref(null,'דוגמת השיעור','שתי רמות המתח נבחרו להמחשת שיקוף עכבות.')],
  [237,'feed','side','בוחרים את צד הקצר','נחשב בצד של 400 וולט. את היגב הרשת מהצד הגבוה נשקף לצד הזה.'],
  [251,'ratio','from','היגב הרשת בצד הגבוה','נתון אוהם אחד בצד של 4,000 וולט. מהו ההיגב השקול בצד של 400 וולט?', null, ref(null,'דוגמת השיעור','היגב הרשת נבחר בצד המתח הגבוה.')],
  [259,'ratio','square','ריבוע יחס המתחים','במונה המתח הרצוי ובמכנה המתח המקורי.',String.raw`X'_s=1\cdot\left(\frac{400}{4{,}000}\right)^2`, ref(13,'שיקוף עכבות','בדוגמה נתון אוהם אחד ב־4,000 וולט. עוברים ל־400 וולט.')],
  [267,'ratio','result','מאוהם אחד למאית אוהם','אותה רשת בשני ייצוגים. לחישוב מצרפים רק את הערך שבצד הקצר.',String.raw`X'_s=1\cdot0.1^2=0.01\,\Omega`, ref(13,'שיקוף עכבות','0.1 הוא היחס בין 400 ל־4,000 וולט מהשלב הקודם.')],
  [283,'gears','low','מה משותף לשנאי ולהילוכים?','באופניים, שינוי יחס גלגלי השיניים משנה גם את המהירות וגם את המאמץ בדוושות.'],
  [301,'gears','high','שני גדלים משתנים יחד','באותו הספק מכני, כשמהירות הסיבוב עולה המומנט יורד. נחזור לשנאי.'],
  [313,'ratio','power','בשנאי אידיאלי ההספק נשמר','בצד שבו המתח קטן פי עשרה, הזרם גדול פי עשרה.'],
  [325,'ratio','why','למה העכבה קטנה פי מאה?','המתח במונה קטן פי עשרה ובאותו זמן הזרם במכנה גדל פי עשרה.',String.raw`Z'=\frac{U/10}{10I}=\frac{Z}{100}`, ref(13,'פיתוח לשיקוף עכבות','לפי חוק אוהם מחלקים מתח בזרם. יחס המתחים בדוגמה הוא עשירית.')],
  [339,'ratio','supply','ואם נתון הספק הקצר של הרשת?','בקירוב השראי אפשר לחשב ישירות את היגב הרשת בצד שבחרנו.'],
  [350,'ratio','direct','מציבים את מתח הקו הנקוב','משתמשים במתח שבצד הקצר.',String.raw`X'_s=\frac{U_n^2}{S_k}=\frac{400^2}{S_k}`, ref(12,'הזנה','400 וולט הוא מתח צד הקצר בדוגמה. הספק הקצר נשאר כאן כסמל.')],
  [359,'ratio','stop','כאן עוצרים','ההיגב כבר מיוחס לצד של 400 וולט. שיקוף נוסף יקטין אותו בטעות פי מאה.'],

  [369,'feed','rating','מה מוסיף השנאי?','נשתמש במתח הנקוב בצד הקצר, בהספק הנקוב של השנאי ובמתח הקצר באחוזים.'],
  [380,'feed','value','עכבת השנאי בצד הקצר','ממירים את ההספק לוולט־אמפר.',String.raw`|Z_{TR}|=\frac{6\cdot400^2}{100\cdot320{,}000}=0.03\,\Omega`, ref(12,'שנאי · גודל העכבה','נתוני הדוגמה הם 6%, 400 וולט ו־320 קילו־וולט־אמפר. 100 ממיר אחוז לשבר.')],
  [387,'feed','coil','הקירוב בדוגמה','מזניחים את התנגדות הנחושת של השנאי. מחברים את ההיגב שלו להיגב הרשת.',String.raw`X=0.01+0.03=0.04\,\Omega`, ref(null,'חיבור בטור','0.01 אוהם משיקוף הרשת ו־0.03 אוהם מחישוב השנאי.')],
  [396,'vector','loss','ואם נתונים גם הפסדי הנחושת?','אפשר למצוא את התנגדות השנאי ולהפריד בינה לבין ההיגב שלו.',String.raw`Z_{TR}=R_{TR}+jX_{TR}`, ref(12,'שנאי','השורה הראשונה תחת ״שנאי״ מפרידה בין ההתנגדות להיגב.')],
  [414,'vector','given','בחזרה לדוגמה שלנו','הכבל מיוצג כאן בהתנגדות בלבד. הרשת והשנאי מיוצגים בהיגב בלבד.'],
  [423,'vector','question','למה לא פשוט לחבר?','שני הערכים נמדדים באוהם, אבל הם פועלים בכיוונים שונים במישור המרוכב.',String.raw`Z_k=(0.03+j0.04)\,\Omega`, ref(null,'חיבור בטור','0.03 אוהם הוא נתון הכבל בדוגמה. 0.04 אוהם הוא סכום היגבי הרשת והשנאי.')],
  [434,'phase','resistor','נגד טהור','שיאי המתח והזרם מופיעים יחד. גם את קו האפס שני הגלים חוצים באותו רגע.'],
  [443,'phase','inductor','סליל אידיאלי','קו המתח מגיע לשיא ראשון. הזרם מפגר אחריו ברבע מחזור.'],
  [456,'phase','angle','רבע מחזור הוא זווית ישרה','הפרש המופע מסביר מדוע ההתנגדות וההיגב מופיעים על צירים ניצבים.'],
  [468,'vector','build','בונים את משולש העכבות','ההתנגדות אופקית, ההיגב ההשראי אנכי ואורך היתר הוא גודל העכבה.'],
  [480,'vector','numbers','שלוש, ארבע וחמש מאיות','מציבים את התנגדות הכבל ואת סכום ההיגבים. מה יהיה אורך היתר?',String.raw`|Z_k|=\sqrt{0.03^2+0.04^2}`, ref(null,'גודל מספר מרוכב','0.03 ו־0.04 אוהם הם החלק הממשי והחלק המדומה של העכבה שמצאנו.')],
  [490,'vector','result','היתר כבר כולל את שני הניצבים','כל רכיב נספר פעם אחת. אם השתמשנו בהתנגדות ובהיגב, אין להוסיף שוב את גודל העכבה.',String.raw`|0.03+j0.04|=0.05\,\Omega`, ref(null,'תוצאה קודמת','לוקחים את הגודל של העכבה המרוכבת שחישבנו לכבל ולמקור יחד.')],

  [504,'star','line','מהעכבה לזרם הקצר המרבי','לפי שיטת הקורס מכפילים את המתח הנקוב פעם אחת.',String.raw`1.1\cdot400=440\,\mathrm{V}`, ref(11,'זרם קצר מקסימלי','1.1 משורת הזרם המקסימלי. 400 וולט הוא מתח הקו בדוגמה.')],
  [516,'star','delta','מאיפה מגיע השורש במכנה?','400 וולט הם המתח השלוב בין שתי פאזות. מעגל התמורה מתאר מופע אחד.',String.raw`I_{k,\max}=\frac{1.1\,U_n}{\sqrt{3}\,|Z_k|}`, maxCurrent],
  [528,'star','phase','מהמתח השלוב למתח המופע','בקצר תלת־מופעי סימטרי מחשבים למופע אחד. אורך הצלע בין קצות החצים גדול פי שורש שלוש.',String.raw`U_{ph}=\frac{400}{\sqrt{3}}\,\mathrm V`, ref(3,'מתחים שלובים','מבודדים את מתח המופע מהקשר במערכת סימטרית. 400 וולט מהדוגמה.')],
  [537,'star','phase','סוגריים סביב כל המכנה','במחשבון מחלקים בבת אחת במכפלה של שורש שלוש וגודל העכבה.',String.raw`440\div\left(\sqrt{3}\times0.05\right)`, ref(11,'זרם קצר מקסימלי','440 וולט אחרי כפל ב־1.1. 0.05 אוהם מגודל העכבה שחישבנו.')],
  [549,'star','phase','זרם הקצר בכבל יחיד','בהקלטה התוצאה מעוגלת לעשרות אמפר. בחישוב נשמור את מלוא הדיוק.',String.raw`I_{k,\max}\approx5{,}080.68\,\mathrm A\approx5.08\,\mathrm{kA}`, ref(11,'תוצאת ההצבה','המונה הוא 440 וולט והמכנה הוא שורש שלוש כפול 0.05 אוהם.')],

  [557,'pair','split','מה משתנה עם שני כבלים זהים?','שני הכבלים יוצאים מאותה נקודה ומגיעים לאותה תקלה. הזרם מתחלק ביניהם שווה בשווה.'],
  [571,'pair','branches','מה בדיוק נחצה?','עקבו אחר הפיצול. האם כל רכיב במסלול קיבל ענף מקביל?'],
  [585,'pair','half','רק התנגדות הכבלים נחצית','שני הכבלים הזהים מחוברים במקביל בין אותן שתי נקודות.',String.raw`R_{eq}=\frac{0.03}{2}=0.015\,\Omega`, ref(null,'חיבור במקביל','התנגדות כבל בודד בדוגמה היא 0.03 אוהם. יש שני כבלים זהים.')],
  [597,'pair','common','הכניסה נשארה משותפת','כמו דלת אחת שמובילה לשתי קופות, הרשת והשנאי מזינים את שני הכבלים.'],
  [608,'pair','sum','את החלק המשותף סופרים פעם אחת','חציית כל העכבה הייתה מקטינה גם את היגב הרשת והשנאי ומגדילה בטעות את זרם הקצר.',String.raw`Z'_k=(0.015+j0.04)\,\Omega`, ref(null,'חיבור בטור','0.015 אוהם משני הכבלים במקביל. 0.04 אוהם מהרשת ומהשנאי יחד.')],

  [619,'bus','rest','חוזרים למקרה של כבל אחד','חישבנו זרם אפקטיבי של כ־5.08 קילו־אמפר. איך בודקים את הפסים והמבדדים?', null, ref(11,'זרם קצר מקסימלי','5.08 קילו־אמפר מתוצאת ההצבה עם כבל יחיד.')],
  [635,'wave','transient','רגע תחילת הקצר','רכיב מעבר דועך יכול להסיט את הגל המחזורי וליצור שיא ראשון גבוה במיוחד.'],
  [648,'wave','peak','איזה שיא מפעיל את הכוח?','מזרם אפקטיבי לזרם הלם בעזרת מקדם ההלם.',String.raw`I_{sh}=\sqrt{2}\,I_{k\Sigma}\,K_{sh}`, ref(13,'זרם הלם','מתחת לשיקוף עכבות מופיעים נוסחת השיא והגרף של מקדם ההלם.')],
  [661,'bus','bend','הכוח המגנטי בין הפסים','כשכיווני הזרם בפסים מקבילים מנוגדים, הפסים דוחים זה את זה.', null, ref(14,'פסי צבירה','בנוסחת הכוח בין הפסים מופיע ריבוע זרם ההלם.')],
  [675,'bus','bent','בדיקת העמידות הדינמית','האם הפסים והתמיכות יכולים לעמוד במכה המכנית שיוצר זרם ההלם?'],

  [687,'cable','heat','בדיקת העמידות התרמית','החימום מצטבר עד הניתוק. בזרם אפקטיבי קבוע בקירוב מכפילים את ריבוע הזרם במשך הקצר.',String.raw`I_{th}^2\,t_{ref}\ge I_k^2\,t_{cut}`, thermalRef],
  [703,'thermal','rating','דוגמה חדשה · דירוג הציוד','הדירוג הוא 20 קילו־אמפר למשך שנייה.',String.raw`20^2\cdot1=400\,(\mathrm{kA})^2\!\cdot\mathrm s`, ref(14,'דוגמת דירוג מהשיעור','הזרם וזמן הייחוס נבחרו להדגמה של המכפלה בנוסחת שטח החתך.')],
  [716,'thermal','fast','זרם גבוה יותר לזמן קצר','הזרם הצפוי הוא 30 קילו־אמפר. המפסק מנתק אחרי חמישית שנייה. נשווה לדירוג.',String.raw`30^2\cdot0.2=180\,(\mathrm{kA})^2\!\cdot\mathrm s`, ref(14,'דוגמת תקלה מהשיעור','30 קילו־אמפר ו־0.2 שניות הם ערכי התרחיש הנבדק.')],
  [729,'thermal','pass','בדיקת החום מתקיימת','בזמן הקצר עד הניתוק, המכפלה נשארת מתחת לערך שהציוד יכול לשאת.',String.raw`180<400`, ref(null,'תוצאות שני השלבים הקודמים','180 מהקצר ו־400 מדירוג הציוד, באותן יחידות.')],
  [736,'thermal','slow','אותו זרם במשך שנייה שלמה','העלייה בזמן הניתוק מגדילה פי חמישה את המכפלה. כעת היא חורגת מהדירוג התרמי.',String.raw`30^2\cdot1=900>400`, ref(14,'שינוי זמן בדוגמה','משאירים 30 קילו־אמפר ומשנים את משך הקצר לשנייה. 400 הוא גבול הציוד שחישבנו.')],
  [750,'thermal','compare','שתי בדיקות לאותו פס','בודקים בנפרד את הכוח בשיא הראשון ואת החימום המצטבר עד שהמפסק מנתק את הזרם.'],
  [764,'feed','recap','מהשרטוט אל הבדיקה','מסמנים את התקלה, מוצאים את העכבה השקולה ומחשבים את הזרם לבדיקות הכוח והחום.'],

  [779,'contact','metal','ומה הנחנו בנקודת הקצר?','בחישוב הנחנו מגע מתכתי מושלם. עכבת התקלה עצמה אפסית, אבל עכבת הרשת והציוד קיימת.'],
  [786,'contact','plasma','כשנוצרת קשת חשמלית','הזרם יכול לעבור דרך גז מיונן בין המוליכים. התנגדות הקשת משתנה עם הזמן.'],
  [799,'contact','risk','האם זרם קטן יותר מבטיח בטיחות?','גם כשהקשת מקטינה את הזרם, החום העז שהיא פולטת עדיין עלול לגרום לפגיעה קשה.']
];

// All motions run off the current position in the recording, including after seeking.
const teal='#54efda', gold='#ffbf56', red='#ff8063', white='#f3fafc', gray='#afcadb', base='#091827';
const round = n => +n.toFixed(2);
const ramp = (t,start=0,d=1) => round(Math.max(0,Math.min(1,(t-start)/d)));
const layer = (opacity,s) => opacity ? `<g opacity="${round(opacity)}">${s}</g>` : '';
const label = (x,y,s,col=white,size=33) => `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" fill="${col}" font-size="${size}" font-weight="700">${s}</text>`;
const wire = (d,c=gray,w=5,attr='') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${attr}/>`;
const disc = (x,y,r,c,w=4,fill='none') => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`;
const dash = 'stroke-dasharray="8 9"';
const active = (d,t,c=teal) => wire(d,c,8) + wire(d,white,7,`stroke-dasharray="7 76" stroke-dashoffset="${round(-t*50%83)}"`);
const coil = (x,y,c=gold) => disc(x-22,y,44,c,5) + disc(x+22,y,44,c,5);
function source(x,y) {
  return disc(x,y,42,teal,5,'#10343e') + wire(`M${x-27} ${y}c9 -31 18 -31 27 0s18 31 27 0`,white,5);
}
function bolt(x,y,t) {
  const p = t%3/3;
  return `<g transform="translate(${x} ${y})">${layer(.6*(1-p),disc(0,0,round(37+p*18),red,3))}
   ${disc(0,0,33,red,4,'#482632')}<path d="M-2 -24L-17 3H-3L-8 25 18 -4H6L12 -24Z" fill="${gold}"/></g>`;
}
function feed(p,t) {
  const intro = ['map','parts','overview','find','trace'].includes(p);
  const marked = p==='find' ? ramp(t,6.7,.7) : ['map','parts','overview'].includes(p) ? 0 : 1;
  const moving = p==='move' ? ramp(t,1,2.5) : +['before','model','omit'].includes(p);
  const model = ['model','omit','end','recap'].includes(p);
  const values = ['rating','value','coil'].includes(p);
  const showV = p==='example' ? ramp(t,3,1.5) : +(!intro && !model && !values);
  const x = 644 - 268*moving;
  const right = 1 - moving*.65;
  const e = p==='example', lead = p==='trace' ? ramp(t,1,4) : e ? ramp(t,1,2) : 1;
  const focus = p==='parts' ? Math.min(2,Math.floor(t/2.4)) : -1;
  const dim = i => focus===-1 || focus===i ? 1 : .4;
  const line = (d,c=teal) => marked ? active(d,t,c) : wire(d,gray);
  const high = p==='side' ? gray : teal;
  let s = layer(dim(0),source(81,172) + label(81,93,'רשת') +
      wire('M123 172H196') + layer(lead,line('M123 172H196',high))) +
    layer(dim(1)*(e ? .3+.7*ramp(t,2,1) : 1),coil(262,172) + label(262,93,'שנאי') +
      line('M328 172H376') + wire('M376 116V228',teal,8)) +
    layer(right*dim(2)*(e ? .3+.7*ramp(t,6,1) : 1),
      label(504,93,'כבל') + (moving ? wire('M376 172H644',gray,6) : line('M376 172H644')) + disc(644,172,7,gray,3,gray)) +
    layer(marked*(e ? ramp(t,8.3,.6):1),bolt(x,172,t));
  if (intro) {
    s += wire('M81 242V268H642V242M262 242V268',gray,3,dash);
    const msg = { map:'שרטוט חד־קווי',parts:'רכיבי מערכת ההזנה',overview:'זרם הקצר הצפוי',find:marked?'הברק מסמן את הקצר':'איפה התקלה?',trace:'מסלול ההזנה עד לקצר' };
    return s + label(360,354,msg[p],marked?gold:white,36);
  }
  if (model) {
    const three = p==='end'||p==='recap';
    const element = (x,name,col) => `<rect x="${x-63}" y="292" width="126" height="65" rx="6" stroke="${col}" stroke-width="4" fill="#13334a"/>` + label(x,337,name,col,36);
    return s + layer(p==='model' ? ramp(t,1,2) : 1,element(81,'Z′ₛ',teal)+wire('M144 325H199M325 325H376',gray,4)+element(262,'Zₜ',gold)) +
      layer(three ? 1 : 0,wire('M376 325H441M567 325H644',gray,4)+element(504,'Zₗ',teal)) +
      layer(p==='model' ? ramp(t,3,2) : 1,bolt(three?644:376,325,t)) +
      (three ? '' : label(553,335,'מחוץ למסלול',gray,30));
  }
  if (values) {
    return s + label(90,289,'j0.01 Ω',teal) +
      layer(p==='rating'?ramp(t,4):1,label(266,289,'320 kVA',gold)) +
      layer(p==='rating'?ramp(t,8):1,label(266,346,'6%',gold)) +
      layer(p==='value'?ramp(t,3):+(p==='coil'),wire('M363 311H414M395 295L414 311 395 327',gray,4) +
        label(555,323,p==='coil'?'j0.03 Ω':'0.03 Ω',gold,44));
  }
  return s + layer(showV,label(112,284,'4,000 V',high,34)+label(497,284,'400 V',gold,34)) +
    (p==='side' ? wire('M132 334H492M470 312L492 334 470 356',gold,5)+label(500,395,'צד הקצר',gold) :
      layer(e ? ramp(t,9):1,label(360,371,moving>.5 ? 'הקצר לפני הכבל' : 'הקצר בקצה הכבל',white,36)));
}

function ratio(p,t) {
  const direct = ['supply','direct','stop'].includes(p), power = ['power','why'].includes(p);
  const s = label(135,69,'4,000 V',gray,37) + label(585,69,'400 V',teal,37) +
    source(81,157) + active('M123 157H294 M426 157H636',t) + coil(360,157) + bolt(636,157,t);
  if (power) {
    const row=(y,name,col,factor,f,delay) => label(69,y,name,col,37)+
      wire(`M128 ${y-12}h${f?170:17}`,col,17)+layer(p==='why'?1:ramp(t,delay),label(360,y,factor,white)+wire(`M445 ${y-12}h${f?17:170}`,col,17));
    return s+row(272,'U',gold,'÷ 10',true,2)+row(338,'I',teal,'× 10',false,5.5)+
      layer(p==='why'?ramp(t,6):0,label(360,407,'Z′ = Z ÷ 100',white,38));
  }
  if (direct) {
    return s+label(133,293,'Sₖ',gold,46)+
      layer(p==='supply'?ramp(t,8):1,wire('M199 280H461M437 261L461 280 437 299',teal,5)+label(570,293,'X′ₛ',teal,46)) +
      label(360,385,p==='stop'?'כבר בצד הרצוי':'חישוב לפי הספק הקצר',white,34);
  }
  return s + label(135,293,'1 Ω',white,44) +
    label(585,293,p==='result'?'0.01 Ω':'?',teal,44) +
    wire('M213 279H498M477 259L498 279 477 299',teal,5)+
    (p==='from' ? label(360,384,'היגב הרשת משני צדי השנאי',gray) :
      label(360,384,p==='square'&&t<4?'400 ÷ 4,000 = 0.1':'0.1 × 0.1 = 0.01',gold,37));
}

function vector(p,t) {
  const loss = p==='loss', build = p==='build', num = ['numbers','result','given','question'].includes(p);
  const r = loss ? ramp(t,2,1.5) : build ? ramp(t,.8,1.8) : 1;
  const x = loss ? ramp(t,6,1.5) : build ? ramp(t,4,1.5) : p==='given' ? ramp(t,4,1.5) : 1;
  const z = loss ? ramp(t,10,2) : build ? ramp(t,7,2) : p==='numbers' ? ramp(t,5,2) : +(p==='result');
  const title = loss?'עכבת השנאי':p==='question'?'האם אפשר לחבר את האורכים?':'עכבת המסלול';
  const line=(d,c,n)=>wire(d,c,8,`pathLength="100" stroke-dasharray="${100*n} 110"`);
  return label(360,46,title,white,32)+
    wire('M193 94V350H487','#365971',3,dash)+
    layer(z,'<path d="M193 350H400V74Z" fill="#103840"/>')+
    line('M193 350H400',teal,r)+line('M400 350V74',gold,x)+
    layer(x,wire('M369 350V319H400',gray,3))+
    line('M193 350L400 74',white,z)+
    layer(r,label(290,402,num?'R = 0.03 Ω':loss?'Rₜ':'R',teal,36))+
    layer(x,label(543,229,num?'X = 0.04 Ω':loss?'Xₜ':'X',gold,36))+
    layer(z,`<g transform="translate(271 191) rotate(-53.13)">${label(0,0,p==='result'||(p==='numbers'&&t>=9)?'|Z| = 0.05 Ω':loss?'|Zₜ|':'|Z|',white,35)}</g>`);
}

function phaseGraph(p,t) {
  const lag=p==='resistor'?0:1;
  const y=(x,h,shift)=>round(222-h*Math.sin((x-60-shift)*Math.PI/180));
  const wave=(h,shift,c)=>wire('M'+Array.from({length:151},(_,i)=>`${60+i*4} ${y(60+i*4,h,shift)}`).join('L'),c,6);
  const x=60+round(t%8/8*600);
  return label(168,51,'מתח',gold)+label(546,51,'זרם',teal)+
    label(360,51,lag?'90°':'0°',white,38)+
    wire('M60 78V357M60 222H680M664 208L680 222 664 236','#7799a9',3)+
    wire('M150 84V354'+(lag?'M240 84V354':''),gray,3,dash)+
    wave(104,0,gold)+wave(77,lag*90,teal)+
    wire(`M${x} 93V343`,gray,2)+
    disc(x,y(x,104,0),8,white,2,gold)+disc(x,y(x,77,lag*90),8,white,2,teal)+
    (lag?wire('M150 90H240M163 81L150 90 163 99M227 81L240 90 227 99',white,3):'')+
    label(360,400,lag?'פער של רבע מחזור':'השיאים באותו רגע',white,32);
}

function star(p,t) {
  // Three equal phase vectors 120 degrees apart. The chord is √3 times a radius.
  const line = p!=='phase', a=line?gold:teal;
  const f=ramp(t,0,3);
  const indicator=line ? disc(375,round(352.44-252.88*f),8,white,2,a) :
    disc(round(302+73*f),round(226-126.44*f),8,white,2,a);
  return label(360,45,line?'מתח שלוב':'מתח מופע',a,36)+
    disc(302,226,146,'#31526b',3)+
    wire('M302 226L375 99.56M302 226L375 352.44M302 226H156',gray,4)+
    wire('M171 215L156 226 171 237M357 348L375 352.44 380 335M357 104L375 99.56 380 117',gray,4)+
    wire('M302 226L375 99.56M357 104L375 99.56 380 117',line?gray:teal,line?4:7)+
    wire('M375 99.56V352.44M362 117L375 99.56 388 117',line?gold:gray,line?7:3)+
    disc(302,226,7,white,2,white)+indicator+label(274,266,'N',white,30)+
    label(117,237,'L₃',gray,31)+label(423,92,'L₁',white,31)+label(423,370,'L₂',white,31)+
    label(556,238,'400 V',line?gold:gray,39)+
    layer(p==='line'?0:1,label(273,149,'Uₚₕ',teal,34))+
    layer(p==='phase'?ramp(t,.2):0,label(556,295,'÷ √3',teal,37));
}

function pair(p,t) {
  const shared=p==='common'||p==='sum', split=p==='split'?ramp(t,1,2):1;
  const turns=round(split*76), c=shared?teal:gray;
  const branch=y=>active(`M369 206V${y}H601V206`,t,gold);
  return label(81,95,'רשת')+source(81,206)+active('M123 206H187M319 206H369',t,c)+
    label(253,95,'שנאי')+coil(253,206,c)+
    label(486,67,'כבלים זהים',gold,32)+branch(206-turns)+
    layer(split,branch(206+turns))+active('M601 206H660',t)+bolt(660,206,t)+
    disc(369,206,8,white,2,white)+disc(601,206,8,white,2,white)+
    layer(split,label(485,116,'0.03 Ω',white,30)+label(485,327,'0.03 Ω',white,30))+
    (shared?wire('M39 280V311H344V280',teal,4)+label(189,358,'j0.04 Ω',teal,37):'')+
    (shared||p==='half'?label(487,391,'0.015 Ω',gold,39):label(190,356,'מסלול משותף',c,30));
}

function thermal(p,t) {
  const progress=p==='rating'?0:p==='fast'?ramp(t,5,5):1;
  const slow=p==='slow'?ramp(t,1.5,3.5):+(p==='compare');
  const row=(y,msg,n,c,v=1)=>label(141,y+12,msg,white,30)+
    wire(`M262 ${y}h360`,'#224058',30,'stroke-linecap="butt"')+
    (v?wire(`M262 ${y}h${round(n*.4*v)}`,c,30,'stroke-linecap="butt"'):'')+
    layer(v,label(665,y+10,n,c,30));
  return label(360,52,'I²t  [(kA)²·s]',white,36)+
    row(130,'20 kA  |  1 s',400,gold,p==='rating' ? .03+.97*ramp(t,4,3) : 1)+
    layer(p==='rating'?0:1,row(222,'30 kA  |  0.2 s',180,teal,progress))+
    layer(['slow','compare'].includes(p)?1:0,row(314,'30 kA  |  1 s',900,red,slow))+
    wire('M422 86V347',white,3,dash)+
    label(422,397,'גבול העמידות',gold,32);
}

function contact(phase,t) {
  const arc = phase !== 'metal', heat = phase === 'risk';
  const g = arc ? 58 : 0, y = Math.round(12*Math.sin(4*t));
  const tip = s => `<g transform="translate(${360-s*g} 210) scale(${s} 1)">
    <path d="M-195 -29H0V29H-195" fill="#b45834"/>
    <path d="M-195 -23H-1V13H-195" fill="#ed9653"/>
    <path d="M-195 -17H-1V-9H-195" fill="#ffd7a0"/>
    <path d="M-288 -57H-135Q-112 -57 -112 0Q-112 57 -135 57H-288Z" fill="#274866"/>
    <path d="M-286 -42H-145L-139 -19H-286Z" fill="#537591"/>
    <path d="M-286 45H-145" stroke="#16314a" stroke-width="12"/>
    <path d="M-185 -55Q-157 0 -185 55" fill="none" stroke="#54efda" stroke-width="9"/>
    ${heat ? '<path d="M-110 -29H0V29H-110Z" fill="#ff5535" opacity=".66"/><path d="M-22 -29H0V29H-22Z" fill="#ffbf56"/>' : ''}
  </g>`;
  const bolt = `M302 210Q316 ${178+y} 342 201L${361+y} ${178-y} 368 220Q394 ${235-y} 418 210`;
  const glow = heat ? '#ff8063' : '#54efda';
  return tip(1)+tip(-1)+(arc ? [118,92,68,36,18,7].map(r=>
    `<path d="${bolt}" stroke="${r===7?'#f3fafc':glow}" stroke-width="${r}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${r>50 ? .11 : r>8 ? .37 : 1}"/>`).join('') :
    '<path d="M360 101V162M360 258V315" stroke="#54efda" stroke-width="4" stroke-dasharray="7 6"/>')+
    `<g font-size="34" font-weight="700" text-anchor="middle" direction="rtl">
      <text x="360" y="69" fill="#f3fafc">${arc?'קשת חשמלית':'מגע מתכתי אידיאלי'}</text>
      <text x="360" y="378" fill="${glow}">${heat?'חום עז באזור הקשת':arc?'הזרם עובר דרך הפלזמה':'עכבת המגע אפסית'}</text>
    </g>`;
}

const scenes = { feed, ratio, vector, phase:phaseGraph, star, pair, thermal, contact };
export function extra(kind,phase,t) {
  const content = scenes[kind]?.(phase,t);
  return content ? `<g stroke-linejoin="round" stroke-linecap="round">${content}</g>` : '';
}
