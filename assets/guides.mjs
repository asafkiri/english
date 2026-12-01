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
    ['shelters', 'מקלטים ומרחבים מוגנים', 'תכנון מעגלים, תאורה וגיבוי בשעת חירום'],
    ['maintenance', 'בטיחות, תפעול ותחזוקה', 'קריאת מסמכים, אחריות, בדיקות ותחזוקה'],
    ['regulations', 'איך קוראים את תקנות החשמל', 'איתור התקנה, תנאי התחולה וקריאת טבלאות', '2026/spring-a/8']
  ]]
];
const topics = groups.flatMap(([, topics]) => topics);
const bankIds = new Set('lighting cables protection fault earthing voltage power-factor networks transformers economics energy switching regulations neutral motors generators busbars'.split(' '));
const sessions = {'spring-a':'אביב א׳','spring-b':'אביב ב׳','summer-a':'קיץ א׳','summer-b':'קיץ ב׳'};

export function searchGuides(normalize, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return topics.filter(([, title, description]) => {
    const haystack = normalize(title + ' ' + description);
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
    links.push(`<a class="btn ghost" href="#/exams/${path}">${session} ${year} · שאלה ${n}${scope ? ' · ' + scope : ''}</a>`);
  }
  if (bankIds.has(id)) links.push(`<a class="btn ghost" href="#/exams/topic/${id}">כל שאלות מה״ט בנושא</a>`);
  return links.length ? `<nav class="lesson-exam-links" aria-label="תרגול במבחנים"><h2>תרגול ממבחני מה״ט</h2>${links.join(' ')}</nav>` : '';
}

export async function guidePage(parts) {
  if (!parts.length) return {title: heading, back: {href:'#/',label:'חזרה לדף הבית'}, html:
    `<header class="page-head"><h1 tabindex="-1">${heading}</h1><p class="muted">לומדים נושא, עוברים על דוגמה פתורה ומתרגלים באופן עצמאי.</p></header>` +
    groups.map(([group, entries]) => `<section><h2 class="list-title">${group}</h2><div class="bank-grid">${entries.map(([id, title, description]) =>
      `<a class="card guide-choice" href="${root}/${id}"><strong>${title}</strong><span class="small muted">${description}</span></a>`).join('')}</div></section>`).join('') +
    `<p class="guide-sources small muted">לפי תוכנית הלימודים של מה״ט להנדסאי חשמל · <a href="${syllabus}#page=38">מערכות הספק</a> · <a href="${syllabus}#page=49">מתקני חשמל</a></p>`};
  const entry = topics.find(([id]) => id === parts[0]);
  if (parts.length !== 1 || !entry) return null;
  const [id, title, description, path, scope] = entry;
  const response = await fetch(`content/guides/${id}.html`);
  if (!response.ok) throw Error('Guide unavailable');
  const body = await response.text();
  return {title, back: {href:root,label:'חזרה לכל נושאי הלימוד'}, html:
    `<article class="guide-page"><header class="page-head"><a class="bank-parent" href="${root}">${heading}</a><h1 tabindex="-1">${title}</h1><p class="muted">${description}</p></header>
    <div class="card guide-body bank-content">${body}</div>${practice(id,path,scope)}</article>`};
}
