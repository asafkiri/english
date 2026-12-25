// Lesson 7, part 2. Media time in lesson-07-2.m4a, in seconds.
// Page numbers refer to the printed course copies of the regulations.
const r = String.raw;
export const chapters = [
  [0,'רציפות הזינה בחדר ניתוח'],
  [62,'איך מונעים לולאת תקלה?'],
  [150,'זינה צפה והארקת הגופים'],
  [290,'תקלה ראשונה בבידוד'],
  [446,'תקלה שנייה בפאזה אחרת'],
  [526,'איך משגוח הבידוד מתריע?'],
  [639,'סף ההתרעה של המשגוח'],
  [701,'הפרד מגן ושנאי מבדל'],
  [800,'מגע במוליך אחד ובשניים'],
  [915,'קיבול הכבל ומגבלת האורך'],
  [1043,'עבודה בתוך מכל מתכתי'],
  [1110,'מתח נמוך מאוד'],
  [1179,'שלוש השיטות ומסלול החזרה']
];

export const cues = [
  [0,'theatre','run','באמצע ניתוח','המנורה דולקת ומכונת ההנשמה עובדת. מה יקרה אם הבידוד בתוך המכונה ייפגע?'],
  [16,'theatre','fault','פאזה נוגעת במעטפת','כשל בבידוד יצר מגע חשמלי בין מוליך חי לגוף המתכת של המכשיר.'],
  [30,'theatre','fault','מה יקרה אם החשמל ייפסק?','בבית נרצה שההגנה תנתק את המעגל הפגום. בחדר ניתוח גם להפסקת הזינה יש מחיר.'],
  [48,'theatre','fault','איך שומרים על רציפות הזינה?','נחפש דרך לזהות את התקלה הראשונה ולצמצם את הסכנה תוך כדי פעולת המכשיר.'],

  [62,'earth','tns','נחזור לרגע לאיפוס','כשפאזה נוגעת במעטפת, מוליך ההגנה מספק דרך מתכתית חזרה למקור.'],
  [78,'earth','tns','כשהלולאה נסגרת','עכבה נמוכה מאפשרת זרם תקלה גדול שעוזר למבטח לנתק את המעגל בזמן.'],
  [92,'earth','source','מה יקרה בלי החיבור לאדמה?','נבחן שלוש שיטות שבהן אין הארקת שיטה בצד המוגן.'],
  [106,'earth','source','הגשר בדרך חזרה','בשרטוט הזה יש חיבור בין נקודת האפס של המקור לבין האדמה.'],
  [120,'earth','tt','חפשו את החיבור בצד המקור','בשיטת TT החיבור הזה משלים את המסלול דרך הקרקע בחזרה לשנאי.'],
  [135,'earth','tt','ואם הגשר חסר?','בלי החיבור שבצד המקור, האם לזרם עדיין יש דרך ישירה מהאדמה לסליל?'],

  [150,'it','star','נקודת הכוכב של השנאי','עקבו אחרי שלושת סלילי השנאי. קצה אחד של כל סליל נפגש עם האחרים בנקודה אחת.'],
  [168,'it','earthed','הארקת שיטה','בדוגמה של רשת מוארקת, נקודת הכוכב מחוברת לאדמה.'],
  [183,'it','source','זינה צפה · IT','כאן נקודת הכוכב מבודדת מהאדמה. בין הפאזות עדיין יש מתח.'],
  [205,'it','source','מה בדיוק נשאר מבודד?','ההפרדה מהאדמה מתייחסת למקור הזינה. מה דינם של גופי המתכת של הציוד?'],
  [225,'it','pe','מאריקים את הגופים','בזינה צפה מגשרים את גופי המתכת של ציוד מסוג I במוליך הגנה מוארק.'],
  [244,'it','pe','שני חיבורים שונים','עקבו אחרי מוליך ההגנה הירוק. הוא מחבר בין הגופים בלי לחבר אליו את נקודת הכוכב.'],
  [264,'it','pe','למה מגשרים בין הגופים?','הגישור מצמצם את הפרש המתחים בין שתי מעטפות שאדם עלול לגעת בהן יחד.'],

  [290,'it','first','תקלה ראשונה · גוף א׳','הבידוד נפגע. הפאזה הראשונה נוגעת בגוף א׳. בשרטוט מוצגים מסלולי התקלה בלבד.'],
  [302,'earth','tt','להשוואה · מקור מוארק','כאן הזרם חוזר דרך האדמה והאלקטרודה של השנאי אל נקודת האפס.'],
  [313,'it','first','בחזרה לזינה הצפה','עקבו מהפאזה הראשונה עד למעטפת, ומשם דרך מוליך ההגנה עד לאדמה.'],
  [332,'it','first','איפה נסגרת הלולאה?','במודל האידיאלי חסר חיבור מוליך מהאדמה בחזרה לנקודת הכוכב.'],
  [354,'it','leak','גם לבידוד יש מגבלות','בפועל יש קיבול בין המוליכים לאדמה והתנגדות הבידוד סופית. קיים מסלול זליגה.'],
  [373,'it','leak','זרם קטן עשוי לזרום','גודל הזרם תלוי ברשת ובבידוד. מיליאמפרים אחדים הם דוגמה בלבד.'],
  [391,'it','alarm','המשגוח מזהה את התקלה','בדוגמה המשגוח מתריע, וזרם התקלה קטן מכדי להפעיל את מבטח זרם היתר.'],
  [410,'it','alarm','הציוד ממשיך לעבוד','המשך הפעולה מאפשר לשמור על רציפות הזינה בזמן שמאתרים את התקלה.'],
  [429,'it','alarm','יש התרעה גם כשהמכשיר פועל','איש מקצוע צריך לאתר ולתקן את התקלה בהקדם. עדיין קיימת סכנת חשמול.'],

  [446,'it','first','מה אם מתרחשת עוד תקלה?','הפאזה הראשונה עדיין נוגעת בגוף א׳. עכשיו נעקוב אחרי המכשיר השני.'],
  [463,'it','second','פאזה אחרת נוגעת בגוף ב׳','שתי המעטפות מחוברות למוליך ההגנה המשותף. מה מחבר עכשיו בין שתי הפאזות?'],
  [480,'it','second','הספיק חיבור בין הגופים','המסלול בין שתי נקודות התקלה עובר במתכת. הוא יכול להיסגר בלי לעבור בקרקע.'],
  [496,'it','path','עקבו אחרי הלולאה','מפאזה אחת לגוף א׳, דרך מוליך ההגנה לגוף ב׳ ומשם לפאזה השנייה ולשנאי.'],
  [511,'it','path','קצר בין שתי פאזות','בדוגמה המתח המניע הוא כ־400 וולט. העכבה קובעת את הזרם והמבטחים צריכים לנתק.'],

  [526,'it','alarm','למה חשוב לגלות את התקלה מיד?','המשגוח נועד לזהות את הפגיעה בבידוד עוד לפני שנוצרת תקלה בפאזה אחרת.'],
  [545,'rcd','balance','מה מודד מפסק פחת?','הפחת משווה את הזרמים במוליכים שעוברים דרכו. במצב תקין הסכום שלהם קרוב לאפס.'],
  [561,'rcd','leak','כשחלק מהזרם חוזר בדרך אחרת','הפחת מזהה הפרש זרמים ומנתק לפי סף וזמן הפעולה שלו. מה מודד המשגוח?'],
  [579,'insulation','measure','המשגוח מודד את הבידוד','המשגוח בודק ברציפות את התנגדות הבידוד בין המוליכים החיים לבין האדמה.'],
  [598,'insulation','measure','מתי דווקא התנגדות גבוהה טובה?','בבידוד נרצה התנגדות גבוהה כדי לצמצם זליגה. בחיבור ההארקה נרצה התנגדות נמוכה.'],
  [616,'insulation','fall','התנגדות הבידוד יורדת','כשהקריאה יורדת מתחת לסף, המשגוח מפעיל התרעה.'],
  [630,'insulation','fall','התרעה בזמן שהזינה נמשכת','בדוגמה הנורית מתריעה על ליקוי בבידוד והמכשיר ממשיך לקבל מתח.'],

  [639,'insulation','limit','דיוק · מה קובע את הסף?','לפי תקנה 51(ב), עמ׳ 141, כשהתנגדות ההארקה נמוכה מ־5 אוהם מותר סף כלשהו.'],
  [648,'insulation','limit','מעל 5 אוהם או בלי מדידה','בחד־מופעי מחשבים לפי המתח בין המוליכים. בתלת־מופעי לפי מתח פאזה–אפס.',r`(100\pm15)\,\Omega/\mathrm{V}`],
  [658,'insulation','limit','דוגמה כללית · 230 וולט','מכפילים את המתח בערך הנומינלי וממירים מאוהם לקילו־אוהם.',r`230\cdot100\,\Omega=23{,}000\,\Omega=23\,\mathrm{k}\Omega`],
  [669,'insulation','medical','באתר רפואי יש הוראה נפרדת','לזינה צפה באתר רפואי הסף המזערי הוא 50 קילו־אוהם. תקנות אתרים רפואיים 15(4), עמ׳ 423.'],
  [679,'insulation','medical','מטפלים כבר בתקלה הראשונה','אחרי ההתרעה יש לאתר ולתקן את התקלה בהקדם באמצעות איש מקצוע.'],

  [701,'separate','normal','מכשיר אחד בשטח','איך אפשר לבודד כלי חשמלי מהרשת המזינה אותו ועדיין לספק לו חשמל?'],
  [714,'separate','normal','הפרד מגן · שנאי מבדל','בדוגמה מתח הכניסה ומתח היציאה שווים. הראשוני והמשני הם שני סלילים נפרדים.'],
  [735,'separate','normal','מה השתנה אם המתח נשאר זהה?','עקבו אחרי כל אחד מהמעגלים. אין ביניהם חיבור מוליך.'],
  [751,'separate','normal','כמו משני צדי חלון','אפשר להעביר מידע דרך חלון בלי לגעת זה בזה. באופן דומה, אנרגיה עוברת בין הסלילים בלי מגע.'],
  [775,'separate','flux','השראה אלקטרומגנטית','הזרם המשתנה בראשוני יוצר שטף מגנטי משתנה בליבה. השינוי בשטף משרה מתח במשני.'],

  [800,'separate','one','תקלה בגוף הכלי','מוליך אחד של המשני נוגע בגוף הכלי. האם האדמה מחוברת להדק השני של המשני?'],
  [821,'separate','one','מגע בנקודה אחת','במודל האידיאלי אין מסלול חזרה דרך האדמה. בפועל יש זליגות וקיבולים והמגע מסוכן.'],
  [846,'separate','two','מגע בשני המוליכים מסוכן','במגע בשני הדקי המשני, גוף האדם עצמו משלים את הלולאה בין ההדקים.'],
  [862,'separate','two','כל המתח בין שתי נקודות המגע','כאן הזרם יכול לעבור מיד ליד בלי לעבור בקרקע. ההפרדה מהרשת אינה מונעת זאת.'],
  [876,'separate','supply','ומה עם הארקת השיטה ברשת?','הרשת המזינה את הראשוני יכולה להיות מוארקת. ההפרדה בין הסלילים נשמרת.'],
  [887,'separate','supply','החיבור נמצא בצד המקור','אין בכך היתר להוסיף במבנה המאופס חיבור נוסף בין האפס למוליך ההגנה.'],
  [899,'separate','supply','המשני נשאר מבודד','במעגל המוגן בהפרד מגן אין הארקת שיטה או הארקת הגנה. תקנה 55, עמ׳ 143.'],

  [915,'capacitance','short','למה אורך הכבל חשוב?','גם כשהבידוד שלם, יש קיבול חשמלי בין מוליכי הכבל לבין האדמה.'],
  [939,'capacitance','short','הכבל והקרקע כמו לוחות קבל','ביניהם יש חומר מבודד. המטענים על המשטחים משתנים כשהמתח משתנה.'],
  [962,'capacitance','short','זרם חילופין במסלול קיבולי','השדה החשמלי משתנה. כדי שיזרום זרם חילופין במעגל, מטענים לא צריכים לחצות את הבידוד.'],
  [983,'capacitance','long','מה קורה כשמאריכים את הכבל?','באותם תנאים הקיבול גדל, ההיגב הקיבולי קטן ויותר זרם עלול לזרום.',r`X_C=\frac{1}{2\pi f C}`],
  [1002,'capacitance','limit','שתי מגבלות בהפרד מגן','בודקים גם את האורך וגם את מכפלתו במתח המרבי בין שני מוליכים. תקנה 53, עמ׳ 142.',r`L\le500\,\mathrm m,\quad L\,U_{\max}\le100{,}000\,\mathrm{V\,m}`],
  [1018,'capacitance','limit','איזו מגבלה קובעת ב־230 וולט?','הגבול שמתקבל מהמכפלה נמוך מ־500 מטר. זהו הגבול המחמיר מבין השניים.',r`L\le\frac{100{,}000}{230}\,\mathrm m\approx434.78\,\mathrm m`],
  [1027,'capacitance','limit','דיוק · למה לא לעגל ל־435 מטר?','435 מטר חורגים מהגבול. הסיכון גדל בהדרגה, בלי קפיצה פתאומית בגלל מטר אחד.',r`435\cdot230=100{,}050>100{,}000`],

  [1043,'tank','outside','עבודה בתוך מכל מתכתי','במקרה שבתקנה 60 בעמ׳ 144, המפעיל עומד על משטח מתכתי ומשתמש במכשיר מיטלטל מסוג I.'],
  [1061,'tank','outside','מקור הזינה בחוץ','השנאי המבדל נמצא מחוץ למקום הסכנה המוגברת. פתיל הזינה מגיע אל המכשיר.'],
  [1073,'tank','bond','גישור בין חלקי מתכת','הגישור מחבר את גוף המכשיר למשטח העמידה כדי לצמצם את הפרש המתחים ביניהם.'],
  [1088,'tank','bond','מוליך נפרד מפתיל הזינה','תקנה 60, עמ׳ 144. מוליך נחושת גמיש ושלם, גלוי לביקורת לכל אורכו, כולל החיבורים.',r`S\ge4\,\mathrm{mm}^2`],
  [1099,'tank','bond','כמה מכשירים בהפרד מגן?','מכשיר אחד בכל רגע ולכל היותר בית תקע אחד. תקנות 56–57, עמ׳ 143.'],

  [1110,'separate','elv','מתח נמוך מאוד','בדוגמה השנאי גם מפריד בין המעגלים וגם מוריד את המתח מ־230 ל־24 וולט.'],
  [1122,'separate','elv','מדוע להקטין את המתח?','בהגדרה הנלמדת הגבול הוא 50 וולט בין המוליכים. כאן בחרנו 24 וולט להמחשה.'],
  [1133,'separate','elv','הקשר בין המתח לזרם','באותה עכבה, הקטנת המתח מקטינה את הזרם. עדיין צריך לעמוד בתנאי ההגנה.',r`I=\frac{U}{|Z|}`],
  [1146,'plug','key','איך מונעים חיבור למתח שגוי?','גם כאן המעגל המוגן מבודד מהאדמה. התקעים ובתי התקע למתחים השונים אינם חליפיים.'],
  [1160,'plug','key','התקע צריך להתאים רק למתח שלו','בדוגמה תקע של מנורת 24 וולט אינו נכנס לשקע של 230 וולט. תקנה 67, עמ׳ 145.'],

  [1179,'overview','it','שלוש דרכים להגן','בזינה צפה מגשרים ומאריקים את גופי הציוד מסוג I. המשגוח מתריע על פגיעה בבידוד.'],
  [1194,'overview','separate','הפרד מגן','במשני המבודד של השנאי יש מעגל סגור למכשיר אחד. אין חזרה ישירה דרך האדמה.'],
  [1203,'overview','elv','מתח נמוך מאוד','בדוגמה עם השנאי המבדל גם מקטינים את המתח בין מוליכי המשני.'],
  [1215,'overview','all','מה משותף לכל השלוש?','בשלושת המקרים אין הארקת שיטה במעגל המוגן. בכל שיטה נשארים תנאי הגנה נוספים.'],
  [1232,'capacitance','long','האם אפשר לבודד מעגל לחלוטין?','גם בלי חיבור מתכתי לאדמה, שדה חשמלי משתנה יכול ליצור זרם קיבולי.'],
  [1253,'capacitance','long','שאלה לסיום','אם נאריך שוב את הכבל בלי לשנות את המתח והתדר, איך ישתנה זרם הזליגה הקיבולי?']
];


const bg='#091827', panel='#132c40', soft='#aac6d9', white='#f3faff', dim='#426079';
const teal='#54efda', amber='#ffbf56', coral='#ff8063', blue='#70bcff', pe='#82e3a4';
const clamp = n => Math.max(0,Math.min(1,n));
const round = n => +n.toFixed(2);
const each = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
const text = (x,y,s,c=white,size=31) => `<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-size="${size}" font-weight="600">${s}</text>`;
const line = (d,c=soft,w=5,props='') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${props}/>`;
const box = (x,y,w,h,b=panel,c=dim,r=12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${b}" stroke="${c}" stroke-width="4"/>`;
const dot = (x,y,r,b=white,c='none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" stroke="${c}" stroke-width="4"/>`;
const move = (x,y,s) => `<g transform="translate(${x} ${y})">${s}</g>`;
const flow = (d,t,c=white) => line(d,c,5,`stroke-dasharray="7 37" stroke-dashoffset="${round(-t*33%44)}"`);
const trace = (d,p,c,w=7) => line(d,c,w,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${round(1-clamp(p))}"`);
const ground = (x,y,c=pe) => move(x,y,line('M0 -19V0M-29 0H29M-19 11H19M-8 22H8',c,5));
const fault = (x,y,t) => move(x,y,dot(0,0,round(25+2*Math.sin(3*t)),'#4a2727',coral) + '<path d="M0 -19H12L2 -3H13L-10 19L-3 3H-14Z" fill="#ffbf56"/>');

function theatre(phase,t) {
  const danger=phase==='fault';
  // Ventilator, breathing circuit and a pressure waveform in the same frame.
  const cycle=t*1.65;
  let out = line('M29 385H686',dim,4) + line('M99 363H265M182 355V279',soft,13)
    + dot(110,373,12,bg,soft) + dot(254,373,12,bg,soft)
    + box(52,65,266,226,panel,danger?coral:soft,25) + box(75,88,220,123,bg,dim)
    + line('M96 182H276M96 139H276M138 108V192M185 108V192M232 108V192',dim,2)
    + line(each(89,i=>`${i?'L':'M'}${97+2*i} ${round(181-66*Math.pow(.5+.5*Math.sin(i*.145-cycle),3))}`),teal)
    + dot(95,250,9,teal) + dot(131,250,9,danger?coral:dim) + dot(255,250,22,bg,soft)
    + line('M255 250l10 -12',soft) + text(186,42,'מכונת הנשמה')
    + line('M318 239H356V155Q356 121 389 121H453',soft,18)
    + flow('M318 239H356V155Q356 121 389 121H453',Math.sin(cycle)*1.8,teal);
  const s=round(.97+.04*Math.sin(cycle));
  out+=box(416,68,273,232) + line('M551 94V168M512 205L551 168L590 205',soft,14)
    + `<g transform="translate(551 167) scale(${s})">${['','scale(-1 1)'].map(transform=>`<g transform="${transform}"><path d="M14 17Q56 -76 88 17T45 100Q9 86 14 17Z" fill="#215866" stroke="#54efda" stroke-width="5"/></g>`).join('')}</g>`
    + line('M453 121H551',soft,16)
    + text(552,352,'רציפות הזינה',teal);
  if(danger) out+=line('M31 335V257H53',amber,8)+fault(53,257,t);
  return out;
}

// The IT diagram intentionally isolates the two fault paths. Normal load
// currents and the insulation monitor's sensing leads are omitted.
function it(phase,t) {
  const starOnly=['star','earthed','source'].includes(phase);
  const second=['second','path'].includes(phase);
  const first=second||['first','alarm','leak'].includes(phase);
  const arm=(angle,c)=>`<g transform="rotate(${angle} 106 126)">${line('M106 126h18q10 -20 20 0t20 0t20 0h22',c,5)}</g>`;
  const windings=arm(-35,blue)+arm(35,amber)+arm(-145,soft)+dot(106,126,8,white)
    +text(23,46,'L3',soft,28)+text(191,46,'L2',blue,28)+text(193,216,'L1',amber,28);
  if(starOnly) {
    const earth=phase==='earthed';
    return `<g transform="translate(216 -6) scale(1.36)">${windings}</g>`
      +dot(360,165,round(21+3*Math.sin(2*t)),'none',white)
      +text(161,175,'נקודת הכוכב',white,32)+line('M263 166H328',soft,3)
      +(earth?trace('M360 175V325',t/2,pe)+ground(360,335):'')
      +text(360,405,earth?'המקור מחובר לאדמה':phase==='star'?'שלושה סלילים, נקודה משותפת':'אין חיבור ישיר לאדמה',earth?pe:teal,34);
  }
  const lead1='M188 183H354V246', lead2='M188 69H596V246';
  const bond='M354 314V347H596V314';
  let out=windings+line(lead1,amber,7)+line(lead2,blue,7)
    +line(bond,pe,7)+dot(475,347,7,pe)+ground(475,373)
    +text(666,359,'PE',pe,29)+text(93,279,'מקור צף',white,29)
    +text(469,43,second?'שתי תקלות':first?'תקלה ראשונה':'גישור והארקה',second?coral:soft,32);
  for (const [x,active,label,hue] of [[354,first,'גוף א׳',amber],[596,second,'גוף ב׳',blue]]) {
    out+=box(x-78,218,156,96,panel,active?coral:soft)
      +text(x,279,label,white,30)+line(`M${x} 216V244`,hue,6)+dot(x,244,6,hue)
      +dot(x,314,6,pe);
    if(active) out+=line(`M${x} 244h-55v70h55`,coral,6)+fault(x-55,244,t);
  }
  if(phase==='pe') out+=trace(bond,t/3,white,4);
  if(first&&!second) {
    const d='M188 183H354V244H299V314H354V347H475V373';
    if(phase==='first') out+=trace(d,t/4,white,4);
    if(phase==='leak') {
      // The upper conductor crosses L1 without a junction.
      out+=line('M230 165V200',bg,17)+line('M230 69V245M209 245H251M209 263H251M230 263V352',soft,4)
        +dot(230,69,6,blue)+ground(230,365)+text(188,259,'C',teal,29)
        +line('M230 395V409H475V394',dim,3,'stroke-dasharray="6 9"')
        +flow('M230 350V265M230 242V69H188',Math.sin(2*t),teal);
    }
    if(phase==='alarm') out+=box(29,315,222,75,'#432b23',amber)+dot(67,352,round(12+2*Math.sin(3*t)),amber)+text(162,363,'התרעה',amber);
  }
  if(second) {
    const d='M188 183H354V244H299V314H354V347H596V314H541V244H596V69H188';
    out+=trace(d,t/5,white,4);
    if(phase==='path') out+=flow(d,t,coral)+text(388,135,'400 V',amber,38);
  }
  return out;
}


function insulation(phase,t) {
  const general=phase==='limit', medical=phase==='medical';
  const reading=phase==='measure' ? .86+.02*Math.sin(2*t) : phase==='fall' ? .88-.74*clamp(t/5) : .13;
  const alarm=reading<.43;
  const hue=alarm?coral:teal;
  const pos=x=>round(93+534*x);
  return box(42,29,636,349,panel,soft,24)
    +text(360,86,'משגוח בידוד',white,39)
    +text(360,140,'התנגדות הבידוד',soft,31)
    +line('M93 205H627',dim,21)
    +line(`M93 205H${pos(reading)}`,hue,20)
    +dot(pos(reading),205,12,white)
    +line(`M${pos(.43)} 176v58`,amber,5)+text(pos(.43),262,'סף',amber,29)
    +text(108,262,'נמוכה',soft,28)+text(608,262,'גבוהה',soft,28)
    +line('M69 284H651',dim,3)
    +dot(597,332,alarm?round(14+2*Math.sin(3*t)):13,hue)
    +text(314,342,medical?'סף רפואי מזערי':general?'סף לפי התנאים':alarm?'התרעה על ליקוי בבידוד':'בידוד תקין',hue,32)
    +(medical?text(360,417,'50 kΩ',white,34):'');
}

// Two independent closed circuits. The primary earth connection, when
// illustrated, belongs at the supply, never at the secondary terminals.
function separate(phase,t) {
  const low=phase==='elv', one=phase==='one', two=phase==='two', field=phase==='flux';
  const coil1='M68 160V104H240V140'+each(5,()=> 'q30 14 0 28')+'V321H68V241';
  const coil2='M295 104V140'+each(low?1:5,()=> 'q-30 14 0 28')+'V321';
  const right=one||two?416:608;
  const wire2=`M295 104H${right}V158M${right} 262V321H295`;
  const wave=Math.sin(t*1.9);
  let out=text(148,49,'ראשוני',amber)+text(484,49,'משני',teal)
    +line(coil1,amber,6)+line(coil2,teal,6)+line(wire2,teal,6)
    +flow(coil1,wave)+flow(coil2,-wave)+flow(wire2,wave)
    +line('M264 126V295M271 126V295',soft,4)
    +dot(68,201,40,bg,amber)+line('M43 201q12 -31 25 0t25 0',amber,4)
    +text(field?151:169,214,'230 V',white,30)
    +box(right-49,147,98,125,panel,one?coral:soft)
    +line(`M${right} 146v27h-19v72h38v-72h-19M${right} 245v27`,teal,5)
    +text(right,219,'Z',white,29);
  if(field) {
    out+=each(3,i=>{
      const w=round(22+(i+1)*(10+4*Math.sin(t*2)));
      return line(`M268 119a${w} 92 0 1 1 0 184a${w} 92 0 1 1 0 -184`,blue,3,`opacity="${.7-i*.16}"`);
    })+text(360,397,'שטף מגנטי משתנה',blue);
  }
  if(one||two) {
    const person='M465 212L531 235L581 205L617 232L670 190';
    out+=dot(581,157,28,panel,white)+line('M581 188V279L547 370M581 279L616 370',white,11)
      +line(person,white,10);
    if(one) {
      out+=line('M508 377H669',soft,7)+ground(585,398)+line('M435 180H465V212',coral,7)+fault(465,177,t)
        +dot(465,212,8,coral)+text(577,87,'מגע יחיד',amber,29)
        +trace('M295 104H416V173H435V180H465V212L531 235L581 205V279L547 370',t/4,amber,5)
        +text(261,397,'אין חזרה ישירה דרך האדמה',amber,29);
    } else {
      const through='M295 104H469V212L531 235L581 205L617 232L670 190V407H416V321H295';
      out+=line('M416 104H469V212M670 190V407H416V321',coral,7)
        +line(person,coral,7)+dot(469,212,9,coral)+dot(670,190,9,coral)
        +text(569,87,'שני מגעים',coral,29)
        +flow(through,t)+flow(coil2,-t);
    }
  } else {
    out+=text(448,217,low?'24 V':'230 V',teal,42);
    if(phase==='supply') out+=line('M68 321V361',pe,6)+dot(68,321,8,pe)+ground(68,366)+text(361,395,'הארקת שיטה ברשת המזינה',pe,30);
    else if(!field) out+=text(360,397,low?'הפרדה והורדת מתח':'שני מעגלים נפרדים',soft);
  }
  return out;
}

function capacitance(phase,t) {
  if (phase==='limit') {
    const x=m=>74+1.14*m;
    const limit=100000/230;
    const end=x(500*clamp(t/4));
    return text(360,59,'אורך המעגל המוגן',white,36)
      +text(360,120,'230 V',teal,38)
      +line('M74 234H644',dim,25)
      +line(`M74 234H${Math.min(x(limit),end)}`,teal,25)
      +(end>x(limit)?line(`M${x(limit)} 234H${end}`,coral,25):'')
      +line(`M${x(limit)} 189V272`,amber)+text(x(limit),175,'434.78 m',amber,30)
      +line('M74 219V259M644 219V259',white,4)
      +text(74,302,'0',soft)+text(644,302,'500 m',soft)
      +text(360,392,'הגבול הנמוך מבין השניים קובע',white,31);
  }
  const long=phase==='long', p=long?clamp(t/3):0;
  const end=278+382*p;
  let out=text(360,51,'הקיבול בין המוליך לאדמה',white,35)
    +line(`M63 135H${end}`,dim,40)+line(`M63 135H${end}`,amber,13)
    +line(`M63 90H${end}M63 80v20M${end} 80v20`,soft,3)
    +line('M58 332H662',pe,8)+ground(361,350)
    +text(606,384,'אדמה',pe,31);
  for(let i=0;i<6;i++) {
    const x=106+95*i;
    if(x>end-23) break;
    const pos=Math.sin(t*2)>0;
    out+=move(x,0,line('M0 135V220M-31 220H31M-31 248H31M0 248V332',blue,5)+dot(0,135,7,amber)+dot(0,332,6,pe)
      +flow('M0 136V205M0 262V330',Math.sin(t*2),white)
      +text(27,204,pos?'+':'−',amber,28)+text(27,282,pos?'−':'+',teal,28));
  }
  if(!long) out+=text(481,208,'מוליך',amber)+text(481,260,'בידוד',soft)+line('M431 198L272 136M427 251L244 235',soft,3);
  return out+text(360,413,long?'יותר אורך, יותר קיבול':'טעינה ופריקה במחזוריות',teal,29);
}

function tank(phase,t) {
  const bond=phase==='bond';
  const bridge='M385 205C332 261 385 364 468 334';
  return box(261,36,394,330,'#192f40',soft,58)
    +box(274,50,368,300,bg,dim,51)
    +line('M262 161V214',bg,44)
    +box(31,140,164,103,panel,soft)
    +line('M50 163h30q28 14 0 28q28 14 0 28H50M148 163h-8q-28 14 0 28q-28 14 0 28h8M105 152v80M114 152v80',teal,5)
    +line('M195 192H374',amber,9)
    +flow('M196 192H370',Math.sin(t*1.8),white)
    +text(114,109,'שנאי מבדל',teal,31)
    +text(115,292,'מחוץ למכל',white,28)
    +text(455,92,'מכל מתכתי',white,31)
    +dot(508,157,24,panel,soft)
    +line('M508 181V261L465 330M508 261L554 330M508 202L455 223L419 199M508 204L529 233L439 187',soft,11)
    +box(373,163,72,43,panel,white,6)+line('M374 184H331M414 204V231',white,8)
    +line('M324 337H591',soft,9)
    +(bond?line(bridge,pe,7)+trace(bridge,t/3,white,4)+dot(385,205,7,pe)+dot(468,334,7,pe):'')
    +text(365,412,bond?'גישור בין המעטפת למשטח העמידה':'פתיל הזינה מגיע למכשיר אחד',bond?pe:amber,29);
}

function plug(t) {
  const dx=round(25*Math.sin(t*1.7));
  return text(360,50,'איור עקרוני של התאמה מכנית',white,32)
    +text(184,110,'24 V',teal,40)+text(546,110,'230 V',amber,40)
    +each(2,i=>move(184+362*i,218,
      box(-115,-74,230,148,panel,dim,28)
      +(i?dot(-35,-12,11,bg,amber)+dot(35,-12,11,bg,amber)+dot(0,39,11,bg,amber)
        :box(-52,-20,24,40,bg,teal,4)+box(28,-20,24,40,bg,teal,4))))
    +move(184,365-dx,line('M-40 -15V-50M40 -15V-50',teal,14)+box(-70,-16,140,45,panel,teal))
    +line('M515 335L577 397M515 397L577 335',coral,10);
}

function overview(phase,t) {
  return each(3,i=>{
    const enabled=phase==='all'||phase===['it','separate','elv'][i];
    const hue=enabled?teal:dim;
    const icon=i===0?
      line('M53 30V18H167V30',amber,5)+box(36,31,50,40,bg,hue)+box(141,31,50,40,bg,hue)
      +line('M60 71V88H167V71',pe,4)+ground(114,102)
      :line('M41 37H83q32 13 0 26t0 26H41M186 37H141q-32 13 0 26t0 26H186M109 25V98M116 25V98',hue,5);
    return move(22,6+139*i,box(0,0,676,129,panel,hue)+icon
      +text(433,51,['זינה צפה','הפרד מגן','מתח נמוך מאוד'][i],enabled?white:soft,32)
      +text(433,96,['הארקת גופים ומשגוח','מעגל מבודד למכשיר אחד','גם מתח מופחת בין ההדקים'][i],enabled?teal:soft,28)
      +(enabled?trace('M226 114H641',t/2,hue,4):''));
  });
}

export function extra(kind,phase,t) {
  if(kind==='theatre') return theatre(phase,t);
  if(kind==='it') return it(phase,t);
  if(kind==='insulation') return insulation(phase,t);
  if(kind==='separate') return separate(phase,t);
  if(kind==='capacitance') return capacitance(phase,t);
  if(kind==='tank') return tank(phase,t);
  if(kind==='plug') return plug(t);
  if(kind==='overview') return overview(phase,t);
}
