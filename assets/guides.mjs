const root = '#/guides';
const heading = 'מערכות הספק לפי נושאים';
const syllabus = 'https://www.gov.il/BlobFolder/generalpage/megamaid-2510/he/mahat_megamot_ogdanim_2023_electrical-engineering.pdf';

// Each practice reference points to the original paper, with the relevant subparts visible on the link.
export const groups = [
  ['יסודות מערכת ההספק', [
    ['grid', 'מבנה הרשת והולכת חשמל', 'ייצור, הולכה וחלוקה, קווים עיליים וכבלים', '2024/spring-a/3', 'א׳, ד׳–ה׳ · קו הולכה'],
    ['production', 'ייצור חשמל ואנרגיה מתחדשת', 'תחנות כוח, ייצור סולארי ואגירה', '2024/summer-a-reform/3', 'ב׳ · ייצור סולארי'],
    ['energy', 'הספק, אנרגיה ועקומות עומס', 'חד־מופעי ותלת־מופעי, הספק פעיל, היגבי ומדומה', '2026/spring-a/2', 'א׳ · צירוף עומסים'],
    ['neutral', 'חיבור כוכב ונתק באפס', 'מתחי מופע, עומס לא מאוזן והסטת נקודת הכוכב', '2026/summer-a/1'],
    ['power-factor', 'שיפור מקדם הספק', 'משולש הספקים, קבלים וקיזוז', '2023/spring-a/1'],
    ['quality', 'איכות החשמל ואמינות האספקה', 'הרמוניות, תהודה, הפסקות ומדדי אמינות', '2023/summer-b/1', 'א׳, ה׳ · גיבוי וזמינות האספקה']
  ]],
  ['חישוב ותכנון רשתות', [
    ['networks', 'רשתות חלוקה וקווי הולכה', 'רשת רדיאלית, טבעת ושתי הזנות', '2026/summer-b/3'],
    ['voltage', 'מפל מתח וויסות מתח', 'אורך הקו, התנגדות, היגב והמתח אצל הצרכן', '2026/spring-b/3'],
    ['economics', 'תכנון כלכלי והפסדים', 'חתך כלכלי, עלות אנרגיה והחזר השקעה', '2026/spring-a/7'],
    ['transformers', 'שנאי הספק', 'יחס השנאה, משנה דרגות, הפסדים ועבודה במקביל', '2026/spring-a/5'],
    ['substations', 'תחנות השנאה ומתקנים במתח גבוה', 'קריאת תרשים חד־קווי, בחירת שנאי ותכנון ההזנה', '2026/spring-a/6', 'ב׳–ג׳ · שנאי וזרם קצר']
  ]],
  ['ציוד, מיתוג והגנה', [
    ['cables', 'מוליכים, כבלים ומובילים', 'שיטת התקנה, שטח חתך, העמסה ומקדמי תיקון', '2026/summer-a/6'],
    ['fault', 'זרמי קצר ולולאת תקלה', 'עכבה שקולה, זרם קצר מרבי ומזערי וזרם הלם', '2026/spring-b/5'],
    ['protection', 'מבטחים ותיאום הגנות', 'נתיך, מפסק, אופיין זמן־זרם וסלקטיביות', '2023/spring-a/7'],
    ['earthing', 'הארקות והגנה בפני חישמול', 'איפוס, זינה צפה, מפסק מגן ומתח מגע', '2026/summer-b/7'],
    ['switching', 'ציוד מיתוג ומסדרים', 'מפסק, מנתק ומגען, סוגי מסדרים', '2026/spring-b/8', 'א׳ · מיתוג'],
    ['hv-protection', 'בידוד והגנות במתח גבוה', 'מתח יתר, מתח הלם, ממסרים ותחומי הגנה', '2025/spring-b/7', 'ב׳–ג׳ · שנאי זרם במסדר'],
    ['busbars', 'פסי צבירה', 'חימום, כוחות אלקטרודינמיים ומרחק בין תומכים', '2025/summer-b/6', 'ה׳ · בדיקת פסי הצבירה'],
    ['motors', 'מנועים ושיטות התנעה', 'מנוע השראה, כוכב־משולש וזרם התנעה', '2026/summer-b/8', '8.4–8.5 · מנועים']
  ]],
  ['תכנון מתקנים ויישומים', [
    ['lighting', 'תאורת פנים וחוץ', 'לומן, לוקס, עקומה פוטומטרית ושיטת מקדם הניצול', '2026/spring-a/1', 'א׳ · הארה על כביש'],
    ['boards', 'לוחות חשמל', 'תרשים חד־קווי, עומס בלוח וכושר ניתוק', '2023/summer-b/1', 'ב׳ · כושר הניתוק בלוח'],
    ['residential', 'תכנון חשמל בבניין רב־קומות', 'דירות, שטחים משותפים, הזנה רגילה ומתקן חירום', '2025/summer-b/4'],
    ['generators', 'גנרטורים ומערכות גיבוי', 'אספקה חלופית, עומס חיוני ואל־פסק', '2023/summer-b/1', 'ה׳ · גנרטור ואל־פסק'],
    ['shelters', 'מקלטים ומרחבים מוגנים', 'תכנון מעגלים, תאורה וגיבוי בשעת חירום', '2023/summer-b/1', 'ה׳ · תרגול משלים בגיבוי'],
    ['maintenance', 'בטיחות, תפעול ותחזוקה', 'קריאת מסמכים, אחריות, בדיקות ותחזוקה', '2025/summer-a/6', 'ב׳ · זיהוי מנתק ההארקה'],
    ['regulations', 'איך קוראים את תקנות החשמל', 'איתור התקנה, תנאי התחולה וקריאת טבלאות', '2026/spring-a/8']
  ]]
];
const starterQuestions = {
  "grid": "למה מעלים את המתח בדרך מהתחנה לעיר?",
  "production": "כמה חשמל הגג מספק וכמה צריך לקחת מהרשת?",
  "energy": "איך קוראים צריכת חשמל מתוך גרף?",
  "neutral": "מה קורה לשני צרכנים כשהאפס נפתח?",
  "power-factor": "איך קבל מקטין את הזרם שמגיע מהרשת?",
  "quality": "איך מזהים הרמוניה מתוך התדר שלה?",
  "networks": "כמה זרם עובר בכל קטע של הקו?",
  "voltage": "איך יודעים כמה וולטים אבדו בדרך לצרכן?",
  "economics": "אחרי כמה שנים כבל יקר יותר מחזיר את ההפרש?",
  "transformers": "איך יודעים מה המתח בצד השני של שנאי?",
  "substations": "איפה בתרשים משתנה המתח מ־22 קילוולט ל־400 וולט?",
  "cables": "האם הכבל יכול לשאת את זרם העומס?",
  "fault": "איך מציור של תקלה מגיעים לזרם באמפר?",
  "protection": "איזה מפסק אמור לנתק כשיש תקלה בענף אחד?",
  "earthing": "דרך מה חוזר זרם התקלה למקור בשיטת TT?",
  "switching": "מי מודד את הזרם ומי פותח את מעגל ההספק?",
  "hv-protection": "איך הגנה מזהה תקלה בתוך אזור מסוים?",
  "busbars": "איזה מרחק צריך לקרוא בשרטוט של פסי הצבירה?",
  "motors": "למה על המנוע כתוב 1,440 סיבובים בדקה כשהשדה מסתובב ב־1,500?",
  "lighting": "מה אומר המספר 275 שקוראים בגרף התאורה?",
  "boards": "איך יודעים איזה חלק בלוח מזין כל צרכן?",
  "residential": "אילו עומסים צריך לכלול בכניסה לבניין?",
  "generators": "מי מזין את המחשב עד שהגנרטור מוכן?",
  "shelters": "אילו מכשירים במקלט נכללים בחישוב הגיבוי?",
  "maintenance": "המנוע נעצר. מה אפשר להסיק מזה על המתח?",
  "regulations": "איך מוצאים את התא הנכון בטבלה?"
};

const examHints = {
  "grid": "בסעיף א׳ סמנו איזה משני המתגים פתוח. עקבו מהמקור עד כל צרכן ורשמו אילו צרכנים מקבלים חשמל דרך כל קטע.",
  "production": "בסעיף ב׳ מצאו בתרשים את נקודה B. רשמו בנפרד כמה הספק מייצר המהפך וכמה צורך העומס המקומי.",
  "energy": "בסעיף א׳ התחילו בשורת המדחסים. מצאו את ההספק החשמלי ליחידה, את מספר היחידות ואת מקדם הביקוש.",
  "neutral": "בסעיף א׳ ציירו שלושה חצים למתחי המופעים בהפרש של 120°. ליד כל חץ רשמו את העומס המחובר לאותו מופע.",
  "power-factor": "בסעיף א׳ ציירו את משולש ההספקים אחרי הפיצוי. סמנו בו אילו שני נתונים כבר ידועים ומה מבקשים למצוא.",
  "quality": "בסעיף א׳ דמיינו שאחד משני המזינים מפסיק לספק חשמל. עקבו בשרטוט אחר הלוחות שהמזין השני נדרש להמשיך להזין.",
  "networks": "בסעיף א׳ מצאו את המקור A ואת הצרכן B. סמנו את שתי הדרכים ביניהם וחברו את אורכי הקטעים בכל דרך.",
  "voltage": "בסעיף א׳ התחילו בקצה D. סמנו איזה זרם עובר בקטע CD ואיזה עומס נוסף מצטרף כשחוזרים לכיוון השנאי.",
  "economics": "בסעיף א׳ הכינו שורה לכל רמת עומס. ליד כל הספק רשמו כמה שעות בשנה הקו מעביר אותו, כולל ימי המנוחה.",
  "transformers": "בסעיף ב׳ סמנו את שני השנאים המקבילים. חברו את העומסים ב־C וב־D לפני שתקבעו מה נושא כל שנאי.",
  "substations": "בסעיף ב׳ הקיפו את הנתיכים משני צדי השנאי. רשמו ליד כל נקודת קצר את המתח שלה לפני הצבת המספרים.",
  "cables": "בסעיף א׳ סמנו איך הכבלים מונחים בקרקע, ממה עשויים המוליכים ומהי טמפרטורת הבידוד. אלה הנתונים לפתיחת טבלת ההעמסה המתאימה.",
  "fault": "בסעיף א׳ סמנו את נקודת הקצר K ואת המקשר A הפתוח. עברו מהמקור אל K ורשמו אילו רכיבים נמצאים בדרך.",
  "protection": "בסעיף א׳ מצאו את העקומה האדומה שמספרה 1. קראו מה מסמן כל ציר לפני שתחליטו אם העקומה שייכת למוליך או למפסק.",
  "earthing": "בסעיף א׳ מצאו בשרטוט את נקודת הכוכב בשנאי. עקבו אחרי המוליך היוצא ממנה וחפשו היכן נפרדים מוליך האפס ומוליך ההגנה.",
  "switching": "בסעיף א׳ חפשו בכל אפשרות איזה זרם ההתקן אמור להפסיק. סמנו אם מדובר בזרם עומס או בזרם קצר.",
  "hv-protection": "בסעיף ב׳ רשמו את ההספק המדומה של השנאי ואת המתח בכל אחד משני צדדיו. כך תמצאו את זרם העבודה לפני בחירת שנאי הזרם.",
  "busbars": "בסעיף ה׳ סמנו בשרטוט את המרחק בין התומכים ואת המרחק בין הפסים. אלה שני אורכים שונים בבדיקת הכפיפה.",
  "motors": "בסעיף 8.5 מצאו בלוחית את מתח הרשת הנתון בשאלה. קראו איזה סמל חיבור מופיע לצדו לפני שבוחרים תרשים גשרים.",
  "lighting": "בסעיף א׳ סמנו את M במבט העל. ציירו קו מ־M לכל בסיס עמוד ובדקו אילו שני מרחקים שווים.",
  "boards": "בסעיף ב׳ מצאו את פסי הלוח בצד 400 וולט. עקבו לאחור וסמנו אילו שנאים יכולים להזין את הקצר באותם פסים.",
  "residential": "בסעיף א׳ פתחו שלוש שורות לבניין אחד — דירות, לוחות קומתיים ומנועים. סמנו לאיזו קבוצה שייך כל מקדם ביקוש שבשאלה.",
  "generators": "בסעיף ה׳ ציירו קו זמן קצר. סמנו מתי הרשת נופלת ומתי הגנרטור מתחיל להזין, ושאלו מה קורה לשרתים בין שני הרגעים.",
  "regulations": "בסעיף א׳ הקיפו את המילים ״הארקת שיטה״ ואת הבקשה למצוא קביעה שגויה. חפשו בפרק ההארקות אילו תנאים חלים על כל אפשרות.",
  "maintenance": "בסעיף ב׳ מצאו את ההתקן המסומן ES בכניסת המתח הגבוה. עקבו אחרי הענף שלו בשרטוט וחפשו את הסמל שבקצהו.",
  "shelters": "תרגול משלים בנושא גיבוי. בסעיף ה׳ בדקו מה ממשיך להזין את השרתים בזמן שהגנרטור מתניע. אותו רעיון עוזר לזהות אילו עומסים מקבלים גיבוי בתרשים המקלט."
};

const topics = groups.flatMap(([, topics]) => topics);
const bankIds = new Set('lighting cables protection fault earthing voltage power-factor networks transformers economics energy switching regulations neutral motors generators busbars'.split(' '));
const sessions = {'spring-a':'אביב א׳','spring-b':'אביב ב׳','summer-a':'קיץ א׳','summer-b':'קיץ ב׳'};

export function searchGuides(normalize, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return topics.filter(([id, title, description]) => {
    const haystack = normalize([title, description, starterQuestions[id]].join(' '));
    return words.every(word => haystack.includes(word));
  }).slice(0, 5);
}

function practice(id, path, scope) {
  const links = [];
  const further = {
    grid: ['2025/summer-b/7', 'ב׳ · רשת עם קווים עיליים וכבלים'],
    production: ['2025/spring-a/9', 'ב׳, ה׳ · אנרגיה יומית וייצור מקומי'],
    quality: ['2025/summer-a/6', 'א׳ · נפילת מתח בהתנעה']
  };
  const exercises = [[path, scope], further[id]].filter(entry => entry?.[0]);
  for (const [path, scope] of exercises) {
    const [year, form, n] = path.split('/');
    const session = sessions[form.replace('-reform', '')] + (form.endsWith('-reform') ? ' · רפורמה' : '');
    links.push(`<a class="btn ${links.length ? 'ghost' : ''}" href="#/exams/${path}">${session} ${year} · שאלה ${n}${scope ? ' · ' + scope : ''}</a>`);
  }
  if (bankIds.has(id)) links.push(`<a class="btn ghost" href="#/exams/topic/${id}">כל שאלות מה״ט בנושא</a>`);
  return links.length ? `<nav class="guide-exam" aria-label="תרגול במבחנים"><h2>מכאן לשאלת מה״ט</h2>
    <p>${examHints[id]}</p><div class="guide-exam-links">${links.join(' ')}</div></nav>` : '';
}

export async function guidePage(parts) {
  if (!parts.length) return {title: heading, back: {href:'#/',label:'חזרה לדף הבית'}, html:
    `<header class="page-head"><h1 tabindex="-1">${heading}</h1><p class="muted">בחרו שאלה שמעניינת אתכם. בכל נושא יש ציור, דוגמה ותרגיל קצר.</p></header>` +
    groups.map(([group, entries]) => `<section><h2 class="list-title">${group}</h2><div class="bank-grid">${entries.map(([id, title]) =>
      `<a class="card guide-choice" href="${root}/${id}"><strong>${title}</strong><span class="small muted">${starterQuestions[id]}</span></a>`).join('')}</div></section>`).join('') +
    `<p class="guide-sources small muted">לפי תוכנית הלימודים של מה״ט להנדסאי חשמל · <a href="${syllabus}#page=38">מערכות הספק</a> · <a href="${syllabus}#page=49">מתקני חשמל</a></p>`};
  const entry = topics.find(([id]) => id === parts[0]);
  if (parts.length !== 1 || !entry) return null;
  const [id, title, , path, scope] = entry;
  const response = await fetch(`content/guides/${id}.html`);
  if (!response.ok) throw Error('Guide unavailable');
  const body = await response.text();
  const exam = practice(id, path, scope);
  // A cached guide from the previous version still gets its exam links at the end.
  const lesson = body.includes('<!-- exam-practice -->') ? body.replace('<!-- exam-practice -->', exam) : body + exam;
  return {title, back: {href:root,label:'חזרה לכל נושאי הלימוד'}, html:
    `<article class="guide-page"><header class="page-head"><a class="bank-parent" href="${root}">${heading}</a><h1 tabindex="-1">${title}</h1></header>
    <div class="card guide-body bank-content">${lesson}</div></article>`};
}
