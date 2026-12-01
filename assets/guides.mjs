const root = '#/guides';
const heading = 'מערכות הספק לפי נושאים';
const syllabus = 'https://www.gov.il/BlobFolder/generalpage/megamaid-2510/he/mahat_megamot_ogdanim_2023_electrical-engineering.pdf';

// Each practice reference points to the original paper, with the relevant subparts visible on the link.
export const chapters = [
  {
    id: 'supply', title: 'ייצור, הולכה ושנאים',
    description: 'הדרך מתחנת הכוח ועד הלוח, וייצור מקומי על הגג.',
    lead: 'איך מגיע החשמל מתחנת הכוח לשקע בחנות? בדרך יש קווים שמעבירים חשמל למרחק ושנאים שמשנים את המתח. נעקוב אחרי המסלול הזה, ואז נראה מה משתנה כשהחנות מייצרת חשמל גם על הגג.',
    topics: [
      ['grid', 'מבנה הרשת והולכת חשמל', 'ייצור, הולכה וחלוקה, קווים עיליים וכבלים', '2024/spring-a/3', 'א׳, ד׳–ה׳ · קו הולכה'],
      ['transformers', 'שנאי הספק', 'יחס השנאה, משנה דרגות, הפסדים ועבודה במקביל', '2026/spring-a/5'],
      ['substations', 'תחנות השנאה ומתקנים במתח גבוה', 'קריאת תרשים חד־קווי, בחירת שנאי ותכנון ההזנה', '2026/spring-a/6', 'ב׳–ג׳ · שנאי וזרם קצר'],
      ['production', 'ייצור חשמל ואנרגיה מתחדשת', 'תחנות כוח, ייצור סולארי ואגירה', '2024/summer-a-reform/3', 'ב׳ · ייצור סולארי']
    ]
  },
  {
    id: 'loads', title: 'עומסים, מנועים ומקדם הספק',
    description: 'הספק ואנרגיה, חיבור כוכב, פיצוי והרמוניות.',
    lead: 'תנור דולק שעה ומנוע מסובב משאבה. מה יירשם במונה, וכמה זרם יצטרך הכבל לשאת? נתחיל בתנור, שבו קל לקשור בין זמן לחשבון החשמל, ונמשיך למנוע.',
    topics: [
      ['energy', 'הספק, אנרגיה ועקומות עומס', 'חד־מופעי ותלת־מופעי, הספק פעיל, היגבי ומדומה', '2026/spring-a/2', 'א׳ · צירוף עומסים'],
      ['motors', 'מנועים ושיטות התנעה', 'מנוע השראה, סטטור, רוטור, החלקה, נצילות, כוכב־משולש וזרם התנעה', '2026/summer-b/8', '8.4–8.5 · מנועים'],
      ['neutral', 'חיבור כוכב ונתק באפס', 'מתחי מופע, עומס לא מאוזן והסטת נקודת הכוכב', '2026/summer-a/1'],
      ['power-factor', 'שיפור מקדם הספק', 'משולש הספקים, קבלים וקיזוז', '2023/spring-a/1'],
      ['quality', 'איכות החשמל ואמינות האספקה', 'הרמוניות, תהודה, הפסקות ומדדי אמינות', '2023/summer-b/1', 'א׳, ה׳ · גיבוי וזמינות האספקה']
    ]
  },
  {
    id: 'feeders', title: 'רשתות חלוקה ובחירת כבלים',
    description: 'זרם בכל קטע, חתך הכבל, מפל מתח ועלות ההפסדים.',
    lead: 'כבל אחד יוצא מהלוח ומזין שתי חנויות. הקטע שלפני הפיצול משרת את שתיהן. נעבור לאורך הכבל כדי להבין כמה זרם עובר בכל קטע, איך בוחרים את עוביו וכמה מתח מקבלת החנות הרחוקה.',
    topics: [
      ['networks', 'רשתות חלוקה וקווי הולכה', 'רשת רדיאלית, טבעת ושתי הזנות', '2026/summer-b/3'],
      ['cables', 'מוליכים, כבלים ומובילים', 'זרם העומס, זרם טבלאי, יכולת העמסה מתוקנת, שיטת התקנה, שטח חתך ומקדמי תיקון', '2026/summer-a/6'],
      ['voltage', 'מפל מתח וויסות מתח', 'אורך הקו, התנגדות, היגב והמתח אצל הצרכן', '2026/spring-b/3'],
      ['economics', 'תכנון כלכלי והפסדים', 'חתך כלכלי, עלות אנרגיה והחזר השקעה', '2026/spring-a/7']
    ]
  },
  {
    id: 'faults', title: 'קצר, הארקה והגנות',
    description: 'מסלול זרם התקלה, זמני ניתוק ותיאום בין מבטחים.',
    lead: 'מכונת כביסה פועלת, ובגלל פגם בבידוד חוט חשמל נוגע במעטפת המתכת שלה. באיזו דרך יכול הזרם לחזור למקור, ומה יגרום להגנה לנתק את המעגל?',
    topics: [
      ['fault', 'זרמי קצר ולולאת תקלה', 'עכבה שקולה, זרם קצר מרבי ומזערי וזרם הלם', '2026/spring-b/5'],
      ['earthing', 'הארקות והגנה בפני חישמול', 'מוליך אפס N, מוליך הגנה PE, אלקטרודת הארקה, איפוס, זינה צפה, מפסק מגן ומתח מגע', '2026/summer-b/7'],
      ['protection', 'מבטחים ותיאום הגנות', 'נתיך, מפסק, אופיין זמן־זרם וסלקטיביות', '2023/spring-a/7']
    ]
  },
  {
    id: 'switchgear', title: 'לוחות, מיתוג ומתח גבוה',
    description: 'פסי צבירה, מפסקים וממסרי הגנה בתרשים חד־קווי.',
    lead: 'תקלה מכבה את התאורה בכיתה אחת. האם גם במסדרון יכבה האור? כדי לענות, נקרא את ציור הלוח ונראה מה משותף לשני המעגלים והיכן הם נפרדים.',
    topics: [
      ['boards', 'לוחות חשמל', 'תרשים חד־קווי, מבטח ראשי, מבטח יציאה, פס צבירה, עומס בלוח וכושר ניתוק', '2023/summer-b/1', 'ב׳ · כושר הניתוק בלוח'],
      ['busbars', 'פסי צבירה', 'חימום, כוחות אלקטרודינמיים ומרחק בין תומכים', '2025/summer-b/6', 'ה׳ · בדיקת פסי הצבירה'],
      ['switching', 'ציוד מיתוג ומסדרים', 'מפסק, מנתק ומגען, סוגי מסדרים', '2026/spring-b/8', 'א׳ · מיתוג'],
      ['hv-protection', 'בידוד והגנות במתח גבוה', 'מתח יתר, מתח הלם, ממסרים ותחומי הגנה', '2025/spring-b/7', 'ב׳–ג׳ · שנאי זרם במסדר']
    ]
  },
  {
    id: 'building', title: 'תכנון בניין ואספקת חירום',
    description: 'ביקוש הדירות, גנרטור, אל־פסק והזנת המקלט.',
    lead: 'בערב פועלים בבניין מזגנים, תאורה ומעלית. כמה חשמל צריך לספק לכולם יחד? ואם יש הפסקת חשמל, אילו מהם אמורים להמשיך לפעול?',
    topics: [
      ['residential', 'תכנון חשמל בבניין רב־קומות', 'הספק מותקן, שיא הביקוש ומקדם ביקוש בדירות, שטחים משותפים, הזנה רגילה ומתקן חירום', '2025/summer-b/4'],
      ['generators', 'גנרטורים ומערכות גיבוי', 'אספקה חלופית, עומס חיוני ואל־פסק', '2023/summer-b/1', 'ה׳ · גנרטור ואל־פסק'],
      ['shelters', 'מקלטים ומרחבים מוגנים', 'תכנון מעגלים, תאורה וגיבוי בשעת חירום', '2023/summer-b/1', 'ה׳ · תרגול משלים בגיבוי']
    ]
  },
  {
    id: 'lighting', title: 'תאורת פנים וחוץ',
    description: 'מספר הגופים באולם וההארה בנקודה בחניה.',
    lead: 'מנורה מעל שולחן יכולה להאיר דף אחד או שולחן שלם. כדי להבין כמה אור מקבל הדף, נעקוב אחרי האור מהמנורה עד למשטח שעליו קוראים.',
    topics: [
      ['lighting', 'תאורת פנים וחוץ', 'הספק חשמלי ואט W, שטף אור לומן lm, עוצמת אור קנדלה cd, הארה לוקס lx, בהיקות, עקומה פוטומטרית ושיטת מקדם הניצול', '2026/spring-a/1', 'א׳ · הארה על כביש']
    ]
  },
  {
    id: 'safe-work', title: 'בטיחות, תחזוקה וקריאת תקנות',
    description: 'איך קוראים תיאור מקרה ומבססים תשובה בספר.',
    lead: 'עובד לחץ על כפתור עצירה והמכונה נעצרה. מה אפשר לדעת מכך על המתח בלוח? נתחיל במה שהעובד ראה, ומשם נברר איזו הוראה בספר חוק ותקנות החשמל שייכת למקרה.',
    topics: [
      ['maintenance', 'בטיחות, תפעול ותחזוקה', 'קריאת מסמכים, אחריות, בדיקות ותחזוקה', '2025/summer-a/6', 'ב׳ · זיהוי מנתק ההארקה'],
      ['regulations', 'איך קוראים את תקנות החשמל', 'איתור התקנה, תנאי התחולה וקריאת טבלאות', '2026/spring-a/8']
    ]
  },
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

const topics = chapters.flatMap(chapter => chapter.topics);
const bankIds = new Set('lighting cables protection fault earthing voltage power-factor networks transformers economics energy switching regulations neutral motors generators busbars'.split(' '));
const sessions = {'spring-a':'אביב א׳','spring-b':'אביב ב׳','summer-a':'קיץ א׳','summer-b':'קיץ ב׳'};

export function searchGuides(normalize, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const chapterEntries = chapters.filter(chapter => chapter.topics.length > 1)
    .map(({id, title, description}) => [id, title, description]);
  const matches = [...topics, ...chapterEntries].filter(([id, title, description]) => {
    const haystack = normalize([title, description, starterQuestions[id] || ''].join(' '));
    return words.every(word => haystack.includes(word));
  });
  return matches.slice(0, 5);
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
  return links.length ? `<nav class="guide-exam" aria-label="תרגול במבחנים"><h3>מכאן לשאלת מה״ט</h3>
    <p>${examHints[id]}</p><div class="guide-exam-links">${links.join(' ')}</div></nav>` : '';
}

async function readTopic([id, , , path, scope]) {
  const response = await fetch(`content/guides/${id}.html`);
  if (!response.ok) throw Error('Guide unavailable');
  const body = await response.text();
  return body.replace('<!-- exam-practice -->', practice(id, path, scope));
}

export async function guidePage(parts) {
  if (!parts.length) return {
    title: heading, back: {href: '#/', label: 'חזרה לדף הבית'},
    html: `<header class="page-head"><h1 tabindex="-1">${heading}</h1></header>
      <nav class="study-index" aria-label="פרקי הלימוד">${chapters.map(chapter =>
        `<a class="card guide-choice" href="${root}/${chapter.id}"><strong>${chapter.title}</strong><span class="small muted">${chapter.description}</span></a>`).join('')}</nav>
      <p class="guide-sources small muted">לפי תוכנית הלימודים של מה״ט להנדסאי חשמל · <a href="${syllabus}#page=38">מערכות הספק</a> · <a href="${syllabus}#page=49">מתקני חשמל</a></p>`
  };
  const [id, section] = parts;
  const chapter = chapters.find(item => item.id === id || item.topics.some(([topicId]) => topicId === id));
  if (!chapter || parts.length > 2) return null;
  if (section && !(id === 'lighting' && ['room', 'yard'].includes(section))) return null;

  const bodies = await Promise.all(chapter.topics.map(readTopic));
  const contents = chapter.topics.length > 1
    ? `<details class="study-contents"><summary>מעבר בתוך הפרק</summary><nav aria-label="חלקי הפרק">
        ${chapter.topics.map(([topicId, title]) => `<a href="${root}/${topicId}">${title}</a>`).join('')}
      </nav></details>` : '';
  // A bookmarked topic or search result lands on its passage within the complete chapter.
  const target = section ? `lighting-${section}` : id !== chapter.id ? `study-${id}` : null;
  return {
    title: chapter.title, back: {href: root, label: 'חזרה לפרקי הלימוד'}, target,
    html: `<article class="guide-page"><header class="page-head"><a class="bank-parent" href="${root}">${heading}</a>
      <h1 tabindex="-1">${chapter.title}</h1></header>
      <div class="card guide-body bank-content study-body"><p class="study-lead">${chapter.lead}</p>${contents}${bodies.join('\n')}</div></article>`
  };
}
