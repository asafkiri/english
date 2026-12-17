// Lesson 8 · Part 1. Each timestamp is measured in the original recording.
// Repeated phases hold the illustration in place as the explanation develops.
import { breaker } from './equipment.mjs';

export const chapters = [
  [0,'שתי תקלות במפעל'],
  [94.1,'מיקום הקצר ועכבת הלולאה'],
  [257,'איך המפסק מגיב?'],
  [304,'הקצר המרבי וכושר ההפסקה'],
  [399,'ממתח נקוב לזרם מרבי'],
  [484,'הקצר המזערי בקצה הקו'],
  [578,'אופיין הניתוק והגבול התרמי'],
  [680,'הולם החום'],
  [710,'שתי הבדיקות וזרם השיא']
];

export const cues = [
  [0,'plant','both','שתי תקלות באותו מפעל','דמיינו קצר בשתי נקודות שונות ובשני זמנים שונים. איזה מהם מסוכן יותר?'],
  [8.45,'plant','A','הקצר שמרעיד את הלוח','זרם גדול מאוד יכול להפעיל כוח שמכופף אפילו את פסי המתכת בלוח.'],
  [16.6,'plant','B','הקצר שכמעט לא מרגישים','בקצה הקו זורם זרם קצר קטן יותר. האם אפשר להתעלם ממנו?'],
  [25,'plant','both','איזה קצר מסוכן יותר?','קל להבחין בפגיעה בלוח. מה קורה בינתיים בתוך הכבל שמגיע למכונה?'],
  [40.4,'plant','B','כשהקצר מתמשך','גם זרם קטן יחסית עלול לחמם את הכבל אם המפסק מתעכב.'],
  [52.8,'plant','both','איך בודקים את ההגנה?','ניעזר בתקנות החשמל, בנוסחאון מה״ט ובאופיין הניתוק של היצרן.'],
  [63.7,'breaker','both','שתי שאלות על אותו מפסק','איזה זרם המפסק מסוגל להפסיק, וכמה זמן ייקח לו לנתק?'],
  [80.2,'breaker','time','מתי הוא ינתק?','גם מפסק בעל כושר הפסקה גבוה עלול לנתק מאוחר מדי בזרם קטן יותר.'],
  [94.1,'plant','both','איפה התרחש הקצר?','נשאיר את מקור המתח ואת הכבל כפי שהם ונשנה רק את מיקום התקלה.'],
  [115,'plant','wire','מהלוח למכונה','בצד אחד נמצא הלוח הראשי. בקצה השני של הכבל הארוך נמצאת מכונת הייצור.'],
  [137.4,'plant','A','מקרה א׳ · ליד הלוח','מוליך הפאזה נוגע במוליך האפס מיד ביציאה מהלוח.'],
  [145.7,'plant','B','מקרה ב׳ · בקצה הקו','הפעם המגע בין הפאזה לאפס מתרחש בתוך המכונה. הקצר ליד הלוח כבר איננו.'],
  [155.5,'plant','both','אותו סוג קצר, אותו זרם?','עקבו אחרי הדרך שהזרם עובר בכל מקרה, מהמקור ובחזרה אליו.'],
  [169.7,'loop','far','מה נוסף למסלול הרחוק?','אורך הכבל עד למכונה הוא רק חלק מהדרך.'],
  [178.4,'loop','trace','לולאה שלמה','מהמקור עד הקצר דרך הפאזה, ומנקודת הקצר בחזרה דרך האפס.'],
  [187.7,'loop','near','ליד הלוח המסלול קצר יותר','רוב הכבל שמגיע למכונה נמצא מחוץ ללולאת הקצר הקרוב.'],
  [193.3,'loop','long','ככל שהעכבה גדלה, הזרם קטן','באותו מתח ובאותו סוג כבל, הארכת הלולאה מגדילה את העכבה שלה.',String.raw`I_k=\frac{U_{ph}}{|Z_L+Z_N|}`],
  [204,'water','near','דמיינו צינור מים','ליד הברז הראשי, מים פורצים בחוזקה דרך החור שבצינור.'],
  [219.8,'water','far','מה קורה בקצה צינור ארוך וצר?','בדימוי הזה, כמות המים שעוברת בשנייה מקבילה לזרם החשמלי.'],
  [235.2,'water','both','למה לבדוק גם את הקצה הרחוק?','אם המערכת עומדת בקצר החזק, מה עדיין עלול להשתבש בקצר החלש?'],

  [257,'breaker','both','המפסק מגיב לגודל הזרם','גודל הזרם קובע איזה מנגנון יפעל וכמה זמן יעבור עד הניתוק.'],
  [267,'breaker','high','מעל הסף המגנטי','זרם גבוה מספיק יכול לגרום לניתוק מגנטי מהיר.'],
  [271.4,'breaker','low','מתחת לסף המגנטי','זרם חריג עלול להיות נמוך מכדי להפעיל את המנגנון המהיר.'],
  [283,'cable','heat','בזמן ההמתנה הכבל מתחמם','כל עוד הזרם עובר, המוליך מתחמם והבידוד עלול להיפגע.'],
  [294,'breaker','both','יכולת הפסקה ומהירות תגובה','צריך לבדוק את שתיהן. נתחיל בזרם הגדול ביותר הצפוי ליד הלוח.'],
  [304,'breaker','capacity','האם המפסק יעמוד בקצר המרבי?','משווים את הזרם הצפוי בנקודה לכושר ההפסקה של המפסק במתח הזה.'],
  [313,'breaker','capacity','כושר ההפסקה המרבי','זהו נתון של המפסק במתח מוגדר. היצרן מציין אותו בקילו־אמפר.',String.raw`I_{cu}\quad[\mathrm{kA}]`],
  [324,'three','fault','קצר תלת־מופעי סמוך ללוח','שלושת המופעים מתחברים בנקודת התקלה. זה מקרה שכיח לבדיקת הזרם המרבי.'],
  [335,'three','fault','הפסקת הזרם בבטחה','במהלך הניתוק כוחות גדולים וחום רב עלולים לפגוע במגעים.'],
  [344,'pair','start','שני מפסקים באותו מתח','נתחיל בנתון שמופיע על שני המפסקים.'],
  [350.5,'pair','rated','אותו זרם נקוב','שני המפסקים מיועדים לאותו זרם בשגרה. מה קורה בקצר?',String.raw`I_n=800\,\mathrm A`],
  [361,'pair','first','כושר ההפסקה של הראשון','קילו־אמפר אחד הוא אלף אמפר.',String.raw`36\,\mathrm{kA}=36{,}000\,\mathrm A`],
  [367,'pair','second','כושר ההפסקה של השני','למרות הזרם הנקוב הזהה, המפסק השני מסוגל להפסיק זרם גדול יותר.'],
  [374.6,'pair','compare','זרם קצר צפוי של 40,000 אמפר','רק המפסק השני עובר את בדיקת כושר ההפסקה בדוגמה. תקנות העמסה והגנה 9(ב), עמ׳ 375.',String.raw`36 < 40 < 50\quad[\mathrm{kA}]`],
  [382,'pair','drive','נסיעה בשגרה','כמו שתי מכוניות שנוסעות במהירות זהה, שני המפסקים מעבירים אותו זרם בשגרה.'],
  [390.5,'pair','compare','ומה קורה במבחן הריסוק?','בזמן קצר, השאלה היא איזה זרם המפסק מסוגל להפסיק בבטחה.'],

  [399,'three','fault','איך מחשבים את הזרם הצפוי?','נוסחאון מה״ט, פברואר 2026, עמ׳ 11. מתח קווי ועכבה שקולה למופע אחד.',String.raw`I_{k,3\phi}=\frac{U_n}{\sqrt3\,|Z_k|}`],
  [417,'three','fault','חישוב הזרם המרבי','בשיטת הקורס מעלים את המתח לחישוב ב־10%. המקדם נכנס פעם אחת בלבד.',String.raw`I_{k,\max}=\frac{1.1\,U_n}{\sqrt3\,|Z_k|}`],
  [433.3,'three','fault','אם נדרש במפורש מתח נקוב','במקרה הזה משתמשים במתח הנקוב עצמו.',String.raw`I_{k,3\phi}=\frac{U_n}{\sqrt3\,|Z_k|}`],
  [439,'wave','steady','מה פירוש זרם קצר תמידי?','המונח מתאר את צורת הזרם אחרי שרכיבי המעבר דועכים, בלי לקבוע מתי ינותק הקצר.'],
  [459,'wave','transient','ברגעים הראשונים הזרם משתנה','לרכיב המחזורי מצטרף רכיב מעבר שדועך עם הזמן.'],
  [469,'wave','steady','הערך היעיל מתייצב','הזרם ממשיך להתחלף. לבדיקת הכוח המכני על הפסים מתייחסים לשיא הזרם.'],
  [477,'breaker','capacity','בדיקת כושר ההפסקה הושלמה','בנקודת ההתקנה נבחר בדוגמה מפסק שיכול להפסיק את הזרם המרבי.'],

  [484,'plant','B','הקצר המזערי בקצה הקו','נחזור למכונה הרחוקה ונבדוק אם הניתוק מהיר מספיק.'],
  [496,'loop','far','קצר בין פאזה לאפס','ברשת של 400 וולט בין מופעים, המתח בין פאזה לאפס הוא כ־230 וולט.',String.raw`U_{ph}=\frac{400}{\sqrt3}\approx230\,\mathrm V`],
  [510,'loop','trace','עכבת הלולאה','נכלול את עכבת המקור, את הדרך בפאזה ואת הדרך חזרה באפס.'],
  [519.6,'loop','far','המסלול כולו כבר כלול בנתון','העכבה הנתונה כוללת גם את החזרה. אין להכפיל אותה בשתיים.',String.raw`|Z_L+Z_N|=0.46\,\Omega`],
  [527,'loop','far','מחפשים את הזרם הקטן ביותר','לפי נוסחאון מה״ט, פברואר 2026, עמ׳ 11, מציבים 90% ממתח המופע.',String.raw`I_{k,\min}=\frac{0.9\,U_{ph}}{|Z_L+Z_N|}`],
  [538,'loop','far','תחילה מחשבים את המתח','בדוגמה מציבים את מתח המופע המעוגל שבהקלטה.',String.raw`0.9\cdot230=207\,\mathrm V`],
  [543.3,'loop','far','מחלקים בעכבת הלולאה','נשתמש בזרם הזה כדי לקרוא את זמן הניתוק באופיין המפסק.',String.raw`I_{k,\min}=\frac{207}{0.46}=450\,\mathrm A`],
  [552,'plant','both','שני זרמים בשתי דוגמאות','ליד הלוח התקבלו 40,000 אמפר. בקצה הקו התקבלו 450 אמפר. מתי ינתק כל מפסק?'],
  [565.7,'breaker','high','תגובה מגנטית מהירה','בדוגמת הקצר הגדול מניחים ניתוק במאית השנייה. הזמן בפועל תלוי במפסק.'],
  [570,'breaker','low','כשהתגובה תרמית','במפסק שבדוגמה השנייה מניחים שהזרם מתחת לסף המגנטי. נבדוק את האופיין שלו.'],

  [578,'trip','axes','קוראים אופיין זמן–זרם','בציר האופקי מחפשים את כפולת הזרם הנקוב. בציר האנכי קוראים את זמן הניתוק.'],
  [583,'trip','factor','כאן המפסק הוא של 50 אמפר','מחלקים את זרם הקצר בזרם הנקוב של המפסק שבדוגמה השנייה.',String.raw`\frac{I_{k,\min}}{I_n}=\frac{450}{50}=9`],
  [588,'trip','read','עולים עד העקומה','מכפולה תשע עולים לאופיין ופונים שמאלה לקריאת הזמן. במפסק אמיתי בודקים נתוני יצרן.'],
  [594.4,'cable','time','האם המוליך יחזיק מעמד?','נשווה את זמן הניתוק לזמן שבו המוליך מגיע לטמפרטורת הגבול.'],
  [604,'cable','heat','הזמן המרבי לפי חימום המוליך','מציבים שטח חתך בממ״ר וזרם באמפר. תקנות העמסה והגנה 10(א), עמ׳ 375.',String.raw`t_{\mathrm{lim}}=\left(\frac{kS}{I_{k,\min}}\right)^2`],
  [610,'coeff','pick','נחושת בחתך 6 ממ״ר','בשורת הנחושת בוחרים את עמודת הבידוד המתאים. טבלת תקנה 10(א), עמ׳ 376.'],
  [619,'coeff','use','כופלים את המקדם בשטח החתך','המקדם לנחושת עם בידוד של 70 מעלות הוא 115.',String.raw`kS=115\cdot6=690`],
  [625,'coeff','use','מחלקים בזרם ומעלים בריבוע','הסוגריים כוללים את כל המנה. שומרים את הדיוק עד סוף החישוב.',String.raw`t_{\mathrm{lim}}=\left(\frac{690}{450}\right)^2`],
  [632.5,'times','limit','הגבול התרמי של המוליך','זה הזמן המחושב עד לטמפרטורת הגבול בזרם של 450 אמפר.',String.raw`t_{\mathrm{lim}}\approx 2.35\,\mathrm s`],
  [648.2,'times','cut','נניח שהמפסק מנתק אחרי 3 שניות','נסמן על אותו ציר את הגבול התרמי ואת זמן הניתוק שנקרא באופיין לדוגמה.'],
  [653.5,'times','cap','האם די בניתוק בתוך 5 שניות?','גם כשהמפסק עומד בתקרת חמש השניות, הוא חייב לעמוד בגבול התרמי. תקנה 10(א), עמ׳ 375.'],
  [660.1,'times','cap','כמו באפייה בתנור','כמה זמן אפשר להמתין? זה תלוי גם בקצב החימום של המוליך.'],
  [671.2,'times','fail','כאן הניתוק מאוחר מדי','המפסק מנתק אחרי שהמוליך כבר עבר את הגבול התרמי המחושב.',String.raw`2.35\,\mathrm s < 3\,\mathrm s < 5\,\mathrm s`],

  [680,'times','fail','מתי עוברים לבדיקה אחרת?','יש מקרים שבהם השוואת זמני הניתוק לבדה אינה מספיקה.'],
  [689,'letThrough','pulse','קצר מהיר או מפסק מגביל זרם','אם הזמן המחושב קצר מ־0.1 שנייה או שהמפסק מגביל זרם קצר, בודקים את הולם החום.'],
  [697.4,'letThrough','area','הולם החום לפי נתוני היצרן','השטח המודגש מתאר את הצטברות ריבוע הזרם עד הניתוק. תקנות העמסה והגנה 10(ב), עמ׳ 376.',String.raw`\int_0^t i^2(\tau)\,d\tau \le k^2S^2`],
  [710,'breaker','both','שתי הבדיקות של המפסק','מהו הזרם הגדול ביותר שעליו להפסיק, וכמה זמן מותר להמתין?'],
  [717,'breaker','capacity','בקצר החזק בודקים כושר הפסקה','משווים את כושר ההפסקה במתח הנתון לזרם הקצר המרבי הצפוי דרך המפסק.'],
  [722,'breaker','time','בקצר החלש בודקים זמן','האם הניתוק מהיר מספיק כדי למנוע פגיעה בבידוד המוליך?'],
  [730,'wave','steady','מה קורה לפני שהזרם מתייצב?','הערך היעיל מתייצב אחרי שרכיב המעבר דועך. נחזור לרגע שבו התחיל הקצר.'],
  [744.6,'wave','transient','שבריר השנייה הראשון','לפני ההתייצבות, רכיב המעבר יכול להגדיל מאוד את השיא הראשון.'],
  [751,'wave','peak','הערך היעיל והשיא שונים','בדוגמה 40,000 אמפר הוא הערך היעיל היציב. השיא הרגעי עשוי להיות גבוה בהרבה.'],
  [764,'wave','peak','מה קורה עוד לפני הניתוק?','אילו כוחות פועלים על פסי הצבירה ברגע השיא? נמשיך מכאן לחלק הבא.']
];

const teal = '#54efda', amber = '#ffbf56', coral = '#ff8063', ink = '#f3fafc', quiet = '#afcadb';
const grid = '#304c61', dark = '#091827';
const clamp = n => Math.min(1, Math.max(0,n));
const round = n => +n.toFixed(2);
const label = (x,y,value,color=ink,size=31) =>
  `<text x="${x}" y="${y}" direction="${/[א-ת]/.test(value) ? 'rtl':'ltr'}" text-anchor="middle" fill="${color}" font-weight="650" font-size="${size}">${value}</text>`;
const line = (d,color,w=4,attrs='') =>
  `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const dot = (x,y,color,r=8) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const rect = (x,y,w,h,c,r=6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dash = 'stroke-dasharray="8 10"';
const draw = progress => `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${round(1-clamp(progress))}"`;

// Both pipes start at the same head. Keep them in view when the emphasis shifts.
function water(phase,t) {
  return [true,false].map(short=>{
    const muted = phase!=='both' && short!==(phase==='near');
    const pipe = short ? 'M66 132H300' : 'M66 310H166V266Q166 250 182 250H316Q332 250 332 266V333Q332 349 348 349H470Q486 349 486 333V310H546';
    const width = short ? 51 : 25;
    const x = short ? 300 : 546, y = short ? 132 : 310, c = short ? amber : teal;
    const jet = short ? 'M300 132 Q511 110 649 186' : 'M546 310 Q605 308 625 383';
    const flow = speed => `stroke-dasharray="9 28" stroke-dashoffset="${round(-(t*speed)%37)}"`;
    return `<g opacity="${muted ? .46 : 1}">
      ${label(360,short ? 46:226, short?'ליד הברז · ספיקה גדולה':'בקצה הצינור · ספיקה קטנה',c,32)}
      ${line(pipe,'#385570',width+12)}${line(pipe,'#93b2c4',width+6)}${line(pipe,'#0c5177',width-6)}
      ${line(pipe,'#99e4ff',short?10:6,flow(75))}
      ${rect(x-15,y-width/2-8,15,width+16,'#87a2b3',3)}${rect(x-12,y-width/2-7,5,width+14,ink,2)}
      ${line(jet,'#3589bc',short?21:8)}${line(jet,'#9ee8ff',short?10:5,flow(short?155:65))}
      ${line(short?'M311 148Q462 149 566 198':'M554 322Q587 333 587 378','#48b3d6',short?6:3,flow(short?129:49))}
      ${line(`M93 ${y-width/2-25}v29`,'#869baf',9)}
      ${line(`M65 ${y-width/2-25}h56`,c,10)}
      ${dot(93,y-width/2-25,ink,5)}
    </g>`;
  }).join('');
}

const devices = [breaker(0,'origin36'),breaker(0,'origin50')];
function pair(phase,t) {
  const comparing = phase==='compare';
  return line('M360 29V340',grid,2)+[36,50].map((capacity,i)=>{
    const x = 180+360*i, marker = comparing ? (i ? teal:coral) : amber;
    const visible = comparing || phase==='second' || phase==='drive' || (!i && phase==='first');
    const ratio = phase===(i?'second':'first') ? clamp(t/1.4):1;
    return `<g transform="translate(${x} 0)">
      ${label(0,43,i?'מפסק ב׳':'מפסק א׳',quiet,32)}
      <g transform="translate(-81 45) scale(.54)">${devices[i]}</g>
      ${phase==='start'?'':label(0,276,'800 A',ink,37)}
      ${visible ? label(0,322,`${capacity} kA`,marker,36) : ''}
      ${visible ? rect(-133,348,266,13,grid)+rect(-133,348,capacity*5.32*ratio,13,marker) : ''}
      ${comparing ? line('M79.8 336V374',ink,4)+dot(79.8,355,ink,6)+label(0,410,i?'מספיק':'נמוך מדי',marker) : ''}
    </g>`;
  }).join('') + (comparing ? label(360,404,'40 kA',ink,30) : '');
}

// Schematic only. The recording gives the operating point, not a catalogue curve.
function trip(phase,t) {
  const reveal = phase==='read', marker = phase!=='axes';
  const up = clamp(t/1.7), across = clamp((t-1.7)/1.3);
  return label(370,43,'אופיין לדוגמה',quiet)+
    line('M104 62V346H674 M91 79L104 62L117 79 M657 333L674 346L657 359',quiet)+
    label(52,73,'t [s]',ink,29)+label(624,400,'I / Iₙ',ink,32)+
    line('M154 73C179 122 240 145 363 186S454 214 487 227L492 300Q492 316 512 316H636',teal,7)+
    (marker ? label(363,389,'9',amber,36)+dot(363,346,amber) : '')+
    (reveal ? line('M363 346V186',amber,5,draw(up))+line('M363 186H104',amber,5,draw(across))+
      dot(round(363-across*259),round(346-up*160),amber,10)+
      (up===1 ? dot(363,186,ink) : '')+(across===1 ? label(221,231,'כמה שניות',amber,29) : '') : '');
}

function coeff(phase,t) {
  const highlight = phase==='use' || t>5.6;
  const chosen = highlight ? teal : ink;
  const cells = [
    ['90°C','70°C','חומר המוליך'],
    ['143','115','נחושת'],
    ['94','76','אלומיניום']
  ];
  return label(360,52,'מקדם לפי המוליך והבידוד',quiet,32)+
    rect(34,82,652,251,'#10293e',13)+
    rect(35,166,650,83,'#213f51',0)+
    (highlight||t>2 ? rect(238,83,202,249,'#194458',0) : '')+
    (highlight ? rect(239,167,201,81,teal,8) : '')+
    line('M238 82V333 M441 82V333 M34 166H686 M34 249H686',grid,3)+
    cells.map((row,r)=>row.map((value,c)=>label([135,339,563][c],135+r*83,value,
      r===1 && c===1 && highlight ? dark : r===1||c===1 ? chosen:quiet, c===2?31:36)).join('')).join('')+
    label(360,398,highlight?'k = 115':'S = 6 mm²',chosen,38);
}

// One shared time scale (110 SVG units/second) exposes the overrun.
function times(phase,t) {
  const limit = 110*(115*6/450)**2;
  const cut = phase!=='limit', cap = phase==='cap'||phase==='fail';
  const progress = phase==='cut' ? clamp(t/2.4) : 1;
  const base = 82;
  const fail = phase==='fail';
  return label(360,54,'משך הקצר בשניות',quiet)+
    line('M82 99H632',grid,5)+
    Array.from({length:6},(_,i)=>line(`M${base+110*i} 90v18`,quiet,3)+label(base+110*i,145,i,quiet,28)).join('')+
    rect(base,178,limit,28,teal)+label(222,249,'גבול תרמי',teal)+label(444,203,'2.35 s',teal,34)+
    line(`M${base+limit} 155V361`,teal,3,dash)+
    (cut ? rect(base,284,330*progress,28,fail?coral:amber)+
      label(223,356,'זמן ניתוק',fail?coral:amber)+label(496,311,'3 s',fail?coral:amber,34) : '')+
    (cap ? line('M632 156V361',ink,4,dash)+label(573,398,'תקרה של 5 שניות',ink,29) : '')+
    (fail ? line(`M${base+limit} 268v-9H412v9`,coral,4) : '');
}

function letThrough(phase,t) {
  const area = phase==='area', fraction = area ? clamp(t/3.2) : 1;
  const points = Array.from({length:101},(_,i)=>{
    const u = i/100;
    const current = Math.sin(Math.PI*u);
    return `${110+u*400} ${round(303-183*(area ? current*current : current))}`;
  });
  return label(361,49,area?'השטח עד הניתוק':'זרם מוגבל לדוגמה',ink,34)+
    (area ? `<path d="M${points.slice(0,Math.round(fraction*100)+1).join(' L')} V303 Z" fill="#1c666c"/>` : '')+
    line('M110 77V303H663',quiet,4)+
    label(56,110,area?'i²':'i',teal,36)+label(646,350,'t',ink,32)+
    line('M510 94V306',amber,4,dash)+label(510,350,'ניתוק',amber,30)+
    line(`M${points.join(' L')}H643`,teal,6)+
    (area ? label(311,249,'I²t',ink,38)+label(312,392,'A²·s',quiet,30) : '');
}

export function extra(kind,phase,t) {
  switch (kind) {
    case 'water': return water(phase,t);
    case 'pair': return pair(phase,t);
    case 'trip': return trip(phase,t);
    case 'coeff': return coeff(phase,t);
    case 'times': return times(phase,t);
    case 'letThrough': return letThrough(phase,t);
    default: return '';
  }
}
