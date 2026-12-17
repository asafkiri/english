// Keep provenance on the cue, so seeking, editing the audio or changing speed
// cannot detach the reference from the formula. A page refers only to the
// February 2026 booklet. An example, a circuit law or a result can stand alone.
export const ref = (page, topic, detail, paper) => ({page, topic, detail, paper});
export const stationPaper = {id:'2023-spring-a-3', label:'איור 3', title:'אביב 2023 א׳ · שאלה 3 · עמ׳ 4'};
export const linesPaper = {id:'2018-summer-a-1', label:'שאלה 1', title:'קיץ 2018 א׳ · שאלה 1 · עמ׳ 2'};
export const plantPaper = {id:'2023-summer-a-1', label:'שאלה 1', title:'קיץ 2023 א׳ · שאלה 1 · עמ׳ 2'};
export const maxCurrent = ref(11,'זרם קצר מקסימלי','בשורה השנייה של ״זרם קצר תמידי״ מופיע 1.1 במונה.');
export const thermal = ref(14,'שיטת הכיתה','בנוסחת שטח החתך מופיע ריבוע הזרם כפול הזמן. בכיתה משווים את המכפלות.');
export const peak = ref(13,'זרם הלם','בגרף, כשמזניחים התנגדות, היחס בין ההתנגדות להיגב הוא אפס ומקדם ההלם הוא 2.');
export const peakA = ref(13,'זרם הלם','76.04406 קילו־אמפר מסעיף א׳. בגרף קוראים 2 בקצה השמאלי כי הזנחנו התנגדות.');
export const share = ref(21,'שנאים במקביל','בשורה האחרונה מציבים 160 מגה־וולט־אמפר לכל שנאי, 8% ל־T1 ו־8.5% ל־T2.',stationPaper);
export const reflection = ref(13,'שיקוף עכבות','מתחי השנאים באיור הם 15 ו־400 ק״ו. מתח היעד במונה.',stationPaper);
export const directA = ref(11,'זרם קצר מקסימלי','15 ק״ו מהאיור. 0.18 אוהם מחישוב היגב הגנרטור בעמ׳ 12.',stationPaper);
export const detourA = ref(11,'זרם קצר מקסימלי','15 ק״ו מהאיור. 0.41203125 אוהם מחיבור היגבי G1 ושני השנאים.',stationPaper);
export const sumA = ref(11,'זרם מקסימלי לכל מסלול','לפי חוק הזרמים בצומת A מחברים את התרומות שחישבנו ל־G2 ול־G1.');
const power = ref(6,'נוסחאות כלליות · הספקים','לכל גנרטור נתונים 80 מגה־ואט ומקדם הספק 0.8.',stationPaper);
const generator = ref(12,'גנרטור','8% ו־15 ק״ו מהאיור. 100 מגה־וולט־אמפר מחלוקת 80 ב־0.8.',stationPaper);
const transformer = (name, percent) => ref(12,'שנאי · גודל העכבה',name+' באיור · '+percent+'%, 160 מגה־וולט־אמפר ו־15 ק״ו בצד A.',stationPaper);
const route = ref(null,'חיבור בטור','עם מקשר פתוח עוברים דרך G1, אחריו T1 ולבסוף T2.',stationPaper);
const series = ref(12,'חיבור בטור','מציבים לפי הסדר את ההיגבים שמצאנו ל־G1, ל־T1 ול־T2 בצד של 15 ק״ו.');
const sumB = ref(11,'זרם מקסימלי לכל מסלול','לפי חוק הזרמים בצומת B מחברים את הזרמים דרך T1 ו־T2.');
const other = ref(null,'השלמה ל־100%','מהעומס הכולל מחסרים את החלק של T1 שחישבנו בסעיף ד׳.');

// The same keys select the equations in the shared exam solution and their
// short reading notes. The diagram and substitutions are never copied here.
export const stationRefs = {
  0:power, 1:power, 2:power,
  8:ref(3,'מתחים שלובים','15 ק״ו הוא מתח הקו באיור. מחלקים בשורש שלוש לקבלת מתח מופע.',stationPaper),
  17:generator, 18:generator, 19:generator,
  20:ref(12,'שנאי','מחפשים את הנוסחה עם מתח הקצר הכולל באחוזים. בהזנחת ההתנגדות גודל העכבה שווה להיגב.'),
  21:transformer('T1',8), 22:transformer('T1',8),
  23:transformer('T2',8.5), 24:transformer('T2',8.5),
  25:maxCurrent, 26:directA, 27:directA, 28:route, 29:series, 30:series,
  31:detourA, 32:detourA, 33:sumA, 34:sumA, 35:sumA,
  38:reflection,
  39:ref(13,'שיקוף עכבות','0.18 אוהם מסעיף א׳ לכל גנרטור. שני המתחים מהאיור.',stationPaper),
  40:ref(13,'שיקוף עכבות','0.1125 אוהם מסעיף א׳ לשנאי T1. שני המתחים מהאיור.',stationPaper),
  41:ref(13,'שיקוף עכבות','0.11953125 אוהם מסעיף א׳ לשנאי T2. שני המתחים מהאיור.',stationPaper),
  50:ref(11,'זרם קצר מקסימלי','400 ק״ו מהאיור. מהשיקוף בעמ׳ 13 קיבלנו 128 אוהם ל־G1 ו־80 אוהם ל־T1.',stationPaper),
  51:ref(11,'זרם קצר מקסימלי','400 ק״ו מהאיור. מהשיקוף בעמ׳ 13 קיבלנו 128 אוהם ל־G2 ו־85 אוהם ל־T2.',stationPaper),
  52:sumB, 55:peak, 56:peakA, 58:share,
  59:ref(21,'פישוט נוסחת החלוקה','אחרי חלוקה בסך העומס נשאר החלק היחסי של T1.'),
  60:ref(21,'מעבר לאחוזים','מחלקים את תוצאת נוסחת החלוקה בתחתית העמוד בעומס הכולל וכופלים במאה.'),
  61:ref(21,'תוצאת החלוקה','החלק של T1 מהשלב הקודם כפול 100. החישוב המספרי מרחיב את התשובה האיכותית.'),
  63:other, 64:other
};
