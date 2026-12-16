import { workedLines } from './fault-work.mjs?v=6';

const raw = String.raw;
const clean = line => line.replace(/\\textcolor\{#[\da-fA-F]+\}\{([^{}]+)\}/g,'$1');
const rows = line => line.replace('\\begin{aligned}','').replace('\\end{aligned}','')
  .replaceAll('&','').split(/\\\\\[\d+pt\]/);
const decimal = /^\d+(?:\.\d+)?$/;
// Preserve the bank's impedance and precision. Only its polar angle is
// missing from the 2018 solution. Both examples are in the first quadrant.
const complexOhms = line => line?.match(/(?:=|\\approx)([\d.]+\+j[\d.]+)\\,\\Omega$/)?.[1];
function polarStep(point,rect,magnitude) {
  const [r,x] = rect.split('+j').map(Number);
  const angle = (Math.atan2(x,r)*180/Math.PI).toFixed(2);
  return ['עוברים לצורה פולארית',raw`Z_${point}\approx ${magnitude}\angle ${angle}^\circ\,\Omega`,'polar'];
}

// Read only the relevant parts. Their results, substitutions, worked table
// and original scans live on the lesson's shared exam cards.
export function readChapter(key, host) {
  const parts = [...host?.querySelectorAll('.worked-part') || []];
  const part = letter => parts.find(el => el.querySelector('summary')?.textContent.trim().startsWith(letter+'׳'));
  const read = letter => {
    const p = part(letter);
    if (!p) return null;
    const lines = workedLines(p).map(clean);
    const result = p.querySelector('.worked-result')?.textContent || '';
    const answer = p.querySelector('.worked-result .worked-answer-text')?.textContent;
    return {lines,result,answer};
  };
  const chapter = {chapter:true};
  if (key === 'compareNK') {
    const d = part('ד');
    if (!d) return null;
    // The comparison is qualitative. Read its explanation and conclusion from
    // the shared answer, without requiring numerical worked lines in part D.
    const comparison = Object.fromEntries(['source','k','n','reactance','voltage'].map(name =>
      [name,d.querySelector(`[data-fault-comparison="${name}"]`)?.textContent.trim()]));
    const answerValue = d.querySelector('.worked-result bdi')?.textContent.trim();
    const rule = read('א')?.lines.find(line => line.startsWith('Z_{TR}='));
    if (!Object.values(comparison).every(Boolean) || !answerValue || !rule) return null;
    return {...chapter,...read('ד'),comparison,answerValue,rule};
  }
  if (['row','sum','compensate','rating'].includes(key)) {
    const b = part('ב');
    const table = b?.querySelector('table.data');
    if (!table) return null;
    const boards = [...table.querySelectorAll('tbody tr')].map(tr => {
      const [,polar] = [...tr.cells].map(c => c.textContent.trim());
      const [,s,pf] = polar?.match(/([\d.]+)\s*∠.*\(([\d.]+)\)/) || [];
      return {s,pf};
    });
    const [,p,q] = [...table.querySelectorAll('tfoot th')].map(c => c.textContent.trim());
    const angle = b.querySelector('.angle-step')?.textContent.match(/([\d.]+)°/)?.[1];
    if (boards.length !== 4 || ![p,q,angle,...boards.flatMap(Object.values)].every(x => decimal.test(x))) return null;
    return {...chapter,boards,p,q,angle,...read('ב')};
  }
  const letters = {loading:'ג',thermal:'ד',backup:'ה',weights:'ו',share:'ו',
    lines:'ב',reflect:'ג',atM:'ג',shock:'ג',sideA:'א',generators:'א',transformers:'א',checkA:'א',
    paths:'א',sideB:'ב',convertB:'ב',pathsB:'ב',dynamic:'ג'};
  const source = read(letters[key]);
  if (source && ['sideA','checkA','sideB','convertB','pathsB'].includes(key)) {
    // Read both rated voltages from the bank's change of reference, never
    // from the 1.1 × U in the maximum-current calculation.
    const b = letters[key] === 'ב' ? source : read('ב');
    const rule = b?.lines.find(s => s.startsWith('X_B=X_A'));
    const [,high,low] = rule?.match(/\\frac\{(\d+)\}\{(\d+)\}/) || [];
    if (!low || !high) return null;
    source.sides = {low, high, rule};
    if (key === 'pathsB') source.maxRule = read('א')?.lines.find(s => s.startsWith('I_{kmax}='));
  }
  if (key === 'lines' && source) {
    source.zk = read('א')?.lines.find(s => /^Z_K=j\d/.test(s))?.match(/=j([\d.]+)/)?.[1];
  }
  return source && {...chapter,...source};
}

const sizes = {factory:[1702,1914], network:[1740,1710], station:[1702,1842]};
function crop(page,box,alt,overlay='') {
  const [w,h] = sizes[page];
  return `<svg class="fi-excerpt" viewBox="${box}" role="img" aria-label="${alt}">
    <image width="${w}" height="${h}"/>${overlay}</svg>`;
}
const mark = (phase,x,y,width,height) =>
  `<rect data-phase="${phase}" x="${x}" y="${y}" width="${width}" height="${height}" rx="6"
    fill="#ffda63" style="mix-blend-mode:multiply"/>`;
const trace = (phase,d,color='var(--teal)',width=5) =>
  `<path data-trace="${phase}" d="${d}" pathLength="1" stroke-dasharray="1" fill="none"
    stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity=".83"/>`;
const examPath = (phase,d) => trace(phase,d,'#009486',11);
const factory = (box,alt,overlay) => crop('factory',box,alt,overlay);
const peak = raw`I_{shok}=\sqrt2\,I_{K\Sigma}\,K_{shok}`;
const reflectRule = raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`;

// The two faults are separate scenarios on the same original, with CB1 open.
// A and B are always visible on the scan. Ring just the active one.
function stationScan(atB) {
  const box = atB ? '420 465 900 730' : '420 478 750 400';
  const routes = atB
    ? trace(0,'M736 1117H1166','#2166ad',12)+examPath(1,'M736 615H1166V1117')
    : examPath(0,'M736 615H826')+mark(0,565,787,120,51)+mark(1,925,747,165,48);
  const alt = atB ? 'מ־G1 דרך T1 ל־B ומ־G2 דרך T2 לפס הימני עד B' :
    'A נמצאת בין הגנרטור העליון לשנאי T2. מתח הגנרטור ויחס המתחים של השנאי מסומנים באיור.';
  return crop('station',box,alt,`<circle cx="${atB?1166:826}" cy="${atB?1117:615}" r="24"
    stroke="#b85300" stroke-width="8" fill="none"/>${routes}`);
}

const stationView = side => `<div class="fi-original" data-station-side="${side}">${side==='A' ?
  'המקשר פתוח. G2 מגיע ישירות ל־A. מ־G1 עוברים דרך T1 וחוזרים דרך T2 אל A.' :
  'המקשר פתוח. G1 מזין את B דרך T1 ו־G2 מזין אותה דרך T2.'}</div>`;

// Keep each caption beside its line. The same player implements pause,
// full solution, replay, reading order and reduced motion for all sections.
export function chapterTask(key,v,{math,eq,guide,pageLink,film,clue,number,art,label,story}) {
  const {lines,result} = v;
  const find = prefix => lines.find(s => s.startsWith(prefix));
  function screen(title,intro,visual,steps,conclusion,answer,guideHtml,more='',nextLabel) {
    if (!answer || steps.some(([,s]) => !s)) return null;
    return {title,body:`<p>${intro}</p>`+film(visual,steps,conclusion,answer),guideHtml,more,nextLabel};
  }
  const loadGuide = () => guide('בעמ׳ 6, תחת ״הספקים״, ההספק המרוכב מסומן בקו מתחת לאות S.',
    raw`\underline S=S\angle\varphi=P+jQ`,
    'מקדם ההספק בטבלה הוא הקוסינוס של הזווית. לכל לוח מציבים את ההספק המדומה ואת הזווית שלו.',[6]);
  if (key === 'row' || key === 'sum') {
    const {boards,p,q,angle} = v;
    const board = boards[0];
    const first = key === 'row';
    const table = factory('724 558 810 '+(first?'214':'518'),'טבלת העומסים בשאלה, מימין מספר הלוח, ההספק המדומה ומקדם ההספק',
      first ? mark(0,746,679,226,65)+mark(1,988,679,325,65)+mark(2,746,679,567,65) :
        boards.map((_,i) => mark(i,745,676+96*i,760,79)).join(''));
    const term = ({s,pf}) => raw`${s}\angle\cos^{-1}(${pf})`;
    if (first) return screen('מה הזווית של לוח 1?',
      'כדי לבחור סוללת קבלים נצטרך את ההספק הכולל. לכל לוח יש גודל וזווית. כל ארבעת הלוחות השראתיים, לכן הזוויות חיוביות.',
      table,[
        ['מוצאים את הזווית ממקדם ההספק',raw`\varphi_1=\cos^{-1}(${board.pf})\approx ${angle}^\circ`],
        ['מצרפים את הזווית להספק המדומה',raw`\underline S_1=${term(board)}`]
      ],'ההספק המרוכב של לוח 1',math(raw`\underline S_1\approx ${board.s}\angle ${angle}^\circ\ \mathrm{kVA}`),loadGuide(),'','לחיבור ארבעת הלוחות');
    return screen('איך מחברים את ארבעת הלוחות?',
      'מחברים את ארבעת ההספקים עם הזוויות שלהם בביטוי אחד. עוברים לצורה קרטזית רק בסוף כדי לקבל את P ואת Q.',
      table,[
        ...boards.map((b,i) => [`לוח ${i+1}`,(i ? '{}+' : raw`\underline S_\Sigma=`)+term(b)]),
        ['הספק כולל לפני הקיזוז',raw`\underline S_\Sigma\approx ${p}+j${q}\ \mathrm{kVA}`,'rect']
      ],'להמשך הקיזוז',number(`P = ${p} kW`)+'<br>'+number(`Q₁ ≈ ${q} kvar`),loadGuide(),'','כמה צריך לקזז?');
  }
  if (key === 'compensate' || key === 'rating') {
    const diff = rows(find(raw`\begin{aligned}Q_{C,`) || '');
    const target = find('Q_2=')?.match(/cos\^\{-1\}([\d.]+)/)?.[1];
    const residual = diff[1]?.match(/-([\d.]+)/)?.[1];
    const factor = find('Q_{C,')?.match(/frac\{(\d+)\}\{(\d+)\}/);
    const last = lines.find(s => /^\d/.test(s) && s.includes('kvar'));
    if (diff.length !== 3 || !target || !residual || !factor || !last) return null;
    const [,rated,actual] = factor;
    const text = clue(factory('84 1227 1600 127','בסעיף ב׳ נתונים מקדם ההספק הרצוי ומתח הסוללה'),
      `המתח בפועל הוא ${number(actual+' V')}. מתח הסוללה הנקוב הוא ${number(rated+' V')}. היעד הוא מקדם הספק ${target}.`);
    if (key === 'compensate') {
      const x = 20 + 280*Number(residual)/Number(v.q);
      return screen('כמה מההספק התגובתי נחסוך?',
        `העומסים עדיין צורכים ${number(v.p+' kW')}. רוצים שמקדם ההספק יעלה ל־${target}. הקבלים יספקו חלק מההספק התגובתי במקום הרשת.`,
        art(88,'אורך הפס העליון הוא Q לפני הקיזוז. למטה מפרידים את מה שנשאר לרשת מהחלק שהקבלים יספקו.',
          `<path d="M20 26H300" stroke="var(--muted)" stroke-width="9"/>
          ${label(160,15,`Q₁ = ${v.q} kvar`)}
          ${trace(0,`M20 53H${x}`,'var(--teal)',9)}
          ${trace(3,`M${x+9} 53H300`,'var(--amber)',9)}
          ${label((x+20)/2,79,'Q₂','var(--teal)')}${label((x+300)/2,79,'Q꜀','var(--amber)')}`),
        [['מוצאים מה יישאר לרשת לפי היעד',find('Q_2=')],
         ['מציבים את סך ההספק הפעיל',raw`Q_2=${v.p}\tan(\cos^{-1}${target})`],
         ['זה ההספק התגובתי שהרשת תספק אחרי הקיזוז',raw`Q_2\approx ${residual}\ \mathrm{kvar}`],
         ['הקבלים משלימים את ההפרש',diff[0]],
         ['מחסרים את מה שנשאר ממה שהיה',diff[1]]],
        'זה מה שצריך לקבל מהסוללה במתח המפעל',math('Q_{C,'+actual+'}'+diff[2]),
        guide('בעמ׳ 16, בשיפור מקדם ההספק, כל מכפלה של P בטנגנס היא ערך של Q.',
          raw`Q_C=P(\tan\varphi_1-\tan\varphi_2)`,'מהחיבור הווקטורי כבר קיבלנו את ההספק התגובתי לפני הקיזוז. מחשבים כמה יישאר אחריו ומחסרים.',[16]),text,'מה צריך להיות רשום על הסוללה?');
    }
    return screen('איזה הספק צריך להופיע על הסוללה?',
      `במפעל יש ${number(actual+' V')}, אבל היצרן מדרג את הסוללה ב־${number(rated+' V')}. במתח נמוך יותר היא מספקת פחות, לכן מחפשים דירוג גדול יותר.`,
      factory('358 1285 698 64','מתח נקוב של סוללת הקבלים',mark(1,369,1292,107,50)),
      [['זה ההספק הדרוש בפועל מהשלב הקודם','Q_{C,'+actual+'}'+diff[2]],
       ['מבודדים את הדירוג במתח הנקוב',find('Q_{C,')],
       ['מציבים. היחס גדול מאחת',last.split('\\approx')[0]]],
      'תשובת סעיף ב׳ · ההספק הנקוב הנדרש',math('Q_{C,'+rated+'}\\approx'+last.split('\\approx')[1]),
      guide('בעמ׳ 16, מתחת לנוסחת הקיזוז, מופיע הקשר בין מתח להספק של קבל.',
        raw`Q'_C=Q_C\left(\frac{U'}{U_n}\right)^2`,
        'בנוסחאון מתח העבודה מסומן בגרש. כאן נתון מה נדרש בפועל ומחפשים את הערך הנקוב, לכן הופכים את יחס המתחים.',[16]),text);
  }
  if (key === 'loading') {
    const power = find('S=')?.split('=');
    const load = find('\\beta=')?.split('=');
    const percent = result.match(/([\d.]+)%/)?.[1];
    if (!power?.[2] || !load?.[2] || !percent) return null;
    return screen('כמה מהשנאי מנוצל?',
      'בסעיף ג׳ חוזרים לשנאי המקורי. הקיזוז שינה את מקדם ההספק. מחשבים מחדש את ההספק המדומה ומשווים להספק הנקוב של השנאי.',
      art(66,'העמסת השנאי ביחס להספק הנקוב. הקו האמצעי מסמן חצי מההספק.',
        `<path d="M20 23H300" stroke="var(--border)" stroke-width="14"/>
        ${trace(2,`M20 23H${20+2.8*percent}`,'var(--teal)',14)}
        <path d="M160 10V36" stroke="var(--muted)"/>
        ${label(20,55,'0')}${label(160,55,'50%')}${label(290,55,'100%')}`),
      [['משתמשים במקדם ההספק החדש','S='+power[1]],
       ['מציבים את P מסעיף ב׳','S='+power[2]],
       ['מחלקים בהספק הנקוב של השנאי','\\beta='+load[1]],
       ['שני ההספקים באותן יחידות','\\beta='+load[2]]],
      'כופלים במאה. השנאי עובד בקצת פחות מחצי מעומסו',number(`β ≈ ${percent}%`),
      guide('בעמ׳ 6 מופיע הקשר בין הספק פעיל למדומה. את מקדם ההעמסה מקבלים מהגדרתו.',
        raw`S=\frac{P}{\cos\varphi},\qquad\beta=\frac{S}{S_n}`,
        'במונה ההספק שהשנאי מספק כרגע. במכנה ההספק הנקוב שעל לוחית השנאי.',[6]),
      clue(factory('708 139 645 69','ההספק הנקוב של השנאי המקורי')+factory('859 1353 830 60','סעיף ג׳ מבקש את מקדם ההעמסה לאחר הקיזוז'),
        'לוקחים את ההספק הנקוב מתחילת השאלה. החלופה של שני שנאים מופיעה רק בסעיף ה׳.'));
  }
  if (key === 'thermal') {
    const rule = find(raw`I_{th}^2\cdot t_{ref}`);
    const substitution = find(raw`I_{th}^2\cdot1\ge`);
    const current = result.match(/([\d.]+)\s*kA/)?.[1];
    // This shortcut belongs to the two equal one-second intervals in part D.
    if (!rule || !current || substitution !== raw`I_{th}^2\cdot1\ge${current}^2\cdot1`) return null;
    const location = 'בפרק 4, <strong>״פסי צבירה״</strong>, חפשו מתחת לציורים את הנוסחה הראשונה תחת <strong>״עמידות בהלם טרמי״</strong>.';
    const section = raw`A=\sqrt{\frac{\boxed{I_K^2\cdot t}}{k^2}}`;
    const squared = Number(current)**2;
    const rounded = Math.round(squared);
    const precise = squared.toFixed(6);
    const amps = Number(current)*1000;
    const grouped = n => n.toLocaleString('en-US',{maximumFractionDigits:6}).replaceAll(',',raw`\,`);
    const units = `<details class="fi-units"><summary>דרך נוספת · חישוב לפי <bdi dir="ltr">I²t</bdi></summary>
      <div class="fi-reference">
        <div><strong>נוסחאון מה״ט · פברואר 2026</strong> ${pageLink(14)}</div>
        <p>${location}</p>
        ${eq(section)}
        <p>זו נוסחה לשטח חתך. כאן מחשבים רק את <strong>המונה שבמסגרת</strong>. מציבים את זרם הקצר מסעיף א׳ ואת משך הקצר מסעיף ד׳. הזמן ${math('t')} מסומן אצלנו ${math('t_{cut}')}.</p>
        ${eq(raw`I_k^2\cdot t_{cut}=${current}^2\cdot1`)}
        ${eq(raw`\begin{aligned}&=${precise}\,(\mathrm{kA})^2\cdot\mathrm{s}\\&\approx ${rounded}\,(\mathrm{kA})^2\cdot\mathrm{s}\end{aligned}`)}
        <p><strong>איך חוזרים לזרם?</strong> בכיתה השווינו בין יכולת הפס משמאל למדד החימום שחישבנו מימין.</p>
        ${eq(rule)}
        <p>מחלקים בזמן הייחוס של הפס ומוציאים שורש משני האגפים.</p>
        ${eq(raw`I_{th}\ge\sqrt{\frac{I_k^2\cdot t_{cut}}{t_{ref}}}`)}
        <p>כאן זמן הייחוס הוא שנייה אחת. מציבים את הערך שלפני העיגול ל־${rounded}.</p>
        ${eq(raw`I_{th}\ge\sqrt{\frac{${precise}}{1}}`)}
        ${eq(raw`I_{th}\ge ${current}\,\mathrm{kA}`)}
        <strong>למה קילו ולא מגה?</strong>
        <p>גם האלף שבקילו־אמפר עולה בריבוע. לכן המיליון כבר כלול ביחידה.</p>
        ${eq(raw`(1\,\mathrm{kA})^2=10^6\,\mathrm A^2`)}
        <p>אותו חישוב באמפר נותן מספר גדול פי מיליון.</p>
        ${eq(raw`${grouped(amps)}^2\cdot1=${grouped(amps**2)}`)}
        ${eq(raw`${rounded}\,(\mathrm{kA})^2\!\cdot\!\mathrm{s}=${rounded}\cdot10^6\,\mathrm A^2\!\cdot\!\mathrm s`)}
      </div></details>`;
    // The bars have the same origin and scale. Only the fault time changes in the example.
    const times = (cut,phase) => `
      <path d="M55 18H201M55 51H201" stroke="var(--border)" stroke-width="7"/>
      ${trace(phase,`M55 18H${55+146*cut}`,'var(--amber)',7)}
      ${trace(phase+1,'M55 51H201','var(--teal)',7)}
      ${label(25,23,cut+' s','var(--amber)')}${label(263,23,'משך הקצר','var(--amber)')}
      ${label(25,56,'1 s','var(--teal)')}${label(263,56,'זמן הייחוס','var(--teal)')}`;
    const bus = art(165,'הקצר מחמם את פס הצבירה עד שהמפסק מנתק. משך הקצר המרבי וזמן הייחוס של הפס שווים כאן לשנייה אחת.',
      `<path d="M22 39H55m38 0H298M55 39l38 -19"/>
       <path stroke-width="9" d="M111 39H298"/>
       ${[126,170,215,256].map((x,i) => `<path d="M${x} 39V68"/>${label(x,88,i+1)}`).join('')}
       ${label(66,66,'מפסק')}${label(196,21,'פס צבירה')}
       ${[0,1,2].map(i => `<g data-phase="${i}"><path stroke-width="6" stroke="var(--bg)" d="M55 39l38 -19"/>
       <path stroke="var(--amber)" stroke-width="5" d="M22 39H290"/>
       <path d="M304 10l-18 25h15l-14 32 26-37h-14Z" stroke="var(--amber)" fill="var(--amber)"/></g>`).join('')}
       <g transform="translate(0 98)">${times(1,2)}</g>`);
    const half = 0.5;
    const example = `<details class="fi-different"><summary>מה קורה אם הזמנים שונים?</summary>
      <p><strong>דוגמה בלבד.</strong> נניח שאותו זרם קצר עובר רק חצי שנייה. עדיין מחפשים דירוג של הפס לשנייה שלמה.</p>
      ${film(art(70,'משך הקצר חצי שנייה. זמן הייחוס שנייה שלמה.',times(half,0)),[
        ['שינינו רק את משך הקצר',raw`t_{cut}=${half}\,\mathrm{s}`],
        ['זמן הייחוס של הפס נשאר שנייה',raw`t_{ref}=1\,\mathrm{s}`],
        ['הזמנים שונים ולכן משאירים את שניהם',raw`I_{th}^2\cdot1\ge ${current}^2\cdot${half}`],
        ['מחלקים בזמן הייחוס ומוציאים שורש',raw`I_{th}\ge ${current}\sqrt{\frac{${half}}{1}}`]
      ],'בדוגמה הקצר נמשך פחות זמן, ולכן נדרש דירוג תרמי נמוך יותר לשנייה אחת',
      math(raw`I_{th,\min}\approx ${(Number(current)*Math.sqrt(half)).toFixed(2)}\,\mathrm{kA}`))}
      </details>`;
    return screen('באיזה זרם צריכים פסי הצבירה לעמוד?',
      'פס צבירה הוא מוליך שמחלק חשמל לכמה יציאות בלוח. זרם הקצר מחמם את הפס עד שהמפסק מנתק. חימום יתר עלול לפגוע בחיבורים.',
      bus,[
        ['זרם הקצר שיעבור בפס לפי סעיף א׳',raw`I_k=I_{k,\max}\approx ${current}\,\mathrm{kA}`],
        ['איזה זרם הפס צריך לשאת? זה זרם העמידה שמחפשים','I_{th}=?'],
        ['כמה זמן הקצר עלול להימשך? בסוגריים בסעיף ד׳ כתוב עד שנייה אחת',raw`t_{cut}=1\,\mathrm{s}`],
        ['לכמה זמן מדרגים את הפס? השאלה לא מציינת. לפי הנחיית הכיתה בוחרים כאן זמן ייחוס של שנייה אחת',raw`t_{ref}=1\,\mathrm{s}`],
        ['משמאל כמה חימום הפס יכול לשאת. מימין כמה חימום יגרום הקצר',rule],
        ['מציבים את זמן הדירוג משמאל ואת משך הקצר מימין',substitution],
        ['שני הזמנים שווים, ולכן אפשר לצמצם אותם',raw`I_{th}^2\ge ${current}^2`]
      ],'מוציאים שורש ומקבלים את זרם העמידה הנדרש לשנייה אחת',
      math(raw`I_{th}\ge ${current}\,\mathrm{kA}`),
      guide(location,
        section,
        `במונה שבתוך השורש מסומן ריבוע זרם הקצר כפול הזמן. משתמשים בנוסחה כולה כשמבקשים שטח חתך, ואז מציבים זרם באמפר.</p>
        <p><strong>מה הוספנו בכיתה?</strong> משווים את מדד החימום שהפס יכול לשאת למדד החימום בזמן הקצר.</p>
        ${eq(rule)}
        <p>על הלוח שני הזמנים סומנו באות ${math('t')}. כאן ${math('t_{ref}')} שייך לדירוג הפס ו־${math('t_{cut}')} הוא משך התקלה עד הניתוק. רק אם הם שווים אפשר לצמצם אותם.`,[14]),
      clue(factory('612 1409 1080 117','עמידות תרמית של פסי הצבירה, קצר למשך שנייה לכל היותר'),
        'בסוגריים נתון רק משך הקצר המרבי. את זרם הקצר לוקחים מסעיף א׳. דירוג הפס הוא מה שהתבקשנו למצוא.')
        + example + units);
  }
  const transformers = (overlay='') => factory('346 1645 568 122','ההספק הנקוב ומתח הקצר של שני השנאים בסעיף ה׳',overlay);
  if (key === 'backup') {
    const expression = find('\\frac{');
    const values = expression?.match(/frac\{([\d.]+)\}\{([\d.]+)\}/);
    const percentage = expression?.match(/approx\s*([\d.]+)/)?.[1];
    if (!values || !percentage || !v.answer) return null;
    const [,s,sn] = values;
    return screen('מה קורה אם שנאי אחד יוצא משירות?',
      'בסעיף ה׳ מציעים שני שנאים קטנים במקביל. כדי לבדוק אם אפשר להמשיך להזין את המפעל, מעבירים את כל העומס שאחרי הקיזוז לשנאי אחד.',
      art(100,'שני שנאים מזינים פס משותף. לאחר ניתוק שנאי אחד השנאי השני ממשיך להזין את המפעל.',
        `<path d="M243 22V78M243 50H292" stroke-width="5"/>
        ${[22,78].map((y,i) => `<path d="M47 ${y}H81m58 0h32m28 0h44"/>
         <circle cx="100" cy="${y}" r="19"/><circle cx="120" cy="${y}" r="19"/>
         ${label(24,y+5,'T'+(i+1))}`).join('')}
         <path d="M171 22H199M171 78l26 -18"/>
         <g data-phase="0"><path d="M171 78l26 -18" stroke="var(--bg)" stroke-width="5"/>
         <path d="M171 78H199"/>${trace(0,'M47 78H243V50H292')}</g>
         ${trace(0,'M47 22H243V50H292')}`),
      [['מסעיף ג׳ לוקחים את ההספק לאחר הקיזוז',raw`S\approx ${s}\ \mathrm{kVA}`],
       ['משווים לשנאי יחיד מההצעה החדשה',raw`${s}<${sn}\ \mathrm{kVA}`],
       ['מחשבים את אחוז ההעמסה שלו',expression]],
      'שנאי אחד מספיק. מה שני היתרונות?',
      `<span dir="rtl">${v.answer.replaceAll('&','&amp;').replaceAll('<','&lt;')}</span>`,
      guide('זו בדיקת העמסה כמו בסעיף ג׳. בעמ׳ 21 מופיעה חלוקת העומס כששני השנאים עובדים במקביל.',
        raw`\beta=\frac{S}{S_n}`,'כאן יש רק שנאי פעיל אחד. שני היתרונות המבוקשים נובעים מהיכולת לנתק את השני.',[21]),
      clue(transformers(),'בודקים מה ההספק הנקוב של כל שנאי בנפרד.'));
  }
  if (key === 'weights' || key === 'share') {
    // Both screens and the booklet note use the same formula as the shared exam solution.
    const ratios = rows(find(raw`\begin{aligned}\frac{S_{1n}}`) || '');
    const formula = find(raw`S_1=\frac{S_T}`);
    const substitution = lines.find(s => /^S_1=\\frac\{\d/.test(s));
    const first = find(raw`S_1\approx`);
    const second = find(raw`\begin{aligned}S_2`);
    const split = [...result.matchAll(/([\d.]+)\s*kVA/g)].map(m => m[1]);
    if (!formula || !substitution || !first || !second || ratios.length !== 2 || split.length !== 2) return null;
    const parallel = guide('בתחתית עמ׳ 21, תחת <strong>״שנאים במקביל״</strong>, חפשו את הנוסחה האחרונה לחלוקת עומסים בין שני שנאים בעלי מתחי קצר שונים.',
      formula,
      `${math('S_T')} הוא העומס הכולל אחרי הקיזוז. במכנה מחברים את השברים של שני השנאים. כדי למצוא את ${math('S_1')} כופלים מחוץ לשבר הגדול בשבר של שנאי 1.`,[21]);
    if (key === 'weights') {
      return screen('שני שנאים באותו הספק נקוב. מי יישא יותר?',
        'שני השנאים עובדים במקביל. לכל אחד מהם מחלקים את ההספק הנקוב במתח הקצר שלו באחוזים. השבר הגדול יותר שייך לשנאי שיישא יותר עומס.',
        transformers(mark(1,371,1653,442,46)+mark(2,352,1710,442,46)),
        [['מאתרים את שני השברים במכנה של הנוסחה מעמ׳ 21',formula],
         ['שנאי 1 · מציבים 5 עבור מתח קצר של 5%',ratios[0]],
         ['שנאי 2 · מציבים 4.7 עבור מתח קצר של 4.7%',ratios[1]]],
        'המונים שווים. לשנאי 2 מכנה קטן יותר ולכן חלקו גדול יותר',math('S_2>S_1'),parallel,'','כמה מקבל כל שנאי?');
    }
    const x = 20 + 280*Number(split[0])/(Number(split[0])+Number(split[1]));
    return screen('איך מחלקים את העומס בפועל?',
      `במקום ${math('S_T')} מציבים את העומס הכולל אחרי הקיזוז מסעיף ג׳. משתמשים בערך ששמרנו במחשבון לפני העיגול.`,
      art(65,'חלקו של השנאי השני מעט גדול יותר ממחצית העומס.',
        `<path d="M20 40H300" stroke="var(--border)" stroke-width="13"/>
        ${trace(1,`M20 40H${x-6}`,'var(--teal)',13)}
        ${trace(3,`M${x+9} 40H300`,'var(--blue)',13)}
        ${label(89,22,'T1')}${label(230,22,'T2')}<path d="M160 27V55" stroke="var(--muted)"/>`),
      [['הנוסחה לשנאי 1 מעמ׳ 21',formula],
       ['במכנה מחברים את שני השברים. בחוץ כופלים שוב בשבר של שנאי 1',substitution],
       ['ההספק של שנאי 1',first],['לשנאי 2 נשאר ההפרש',find('S_2=')],
       ['שומרים את מלוא הדיוק במחשבון ומעגלים בסוף',second]],
      'בדיקה · הסכום חוזר לעומס הכולל עד כדי עיגול',
      number(`S₁ ≈ ${split[0]} kVA`)+'<br>'+number(`S₂ ≈ ${split[1]} kVA`),parallel,
      clue(transformers()+factory('848 1821 840 70','סעיף ו׳ מבקש את חלוקת העומס'),
        'הנתונים הם של שני השנאים שבהצעה, והם עובדים יחד.'));
  }
  const relay = (title,short,visual,pairs,caption,answer,ref,more,next) => {
    // Each row is selected by its mathematical content, without copying
    // the worked answer into the animation or relying on the position of a row.
    const select = pattern => typeof pattern === 'string' ? pattern : lines.find(s => pattern.test(s));
    const outcome = select(answer);
    if (!outcome) return null;
    return screen(title,short,visual,pairs.map(([c,p,conversion]) => [c,select(p),conversion]),caption,math(outcome),ref,more,next);
  };
  const current = raw`I_{kmax}=\frac{1.1\,U_n}{\sqrt3\,|Z_k|}`;
  const atL = () => crop('network','525 968 624 289','שני הקווים המקבילים בין K ל־L',
    examPath(0,'M604 1135V1057H1075V1135')+examPath(1,'M604 1135V1214H1075V1135'));
  const atM = (t4=0,t5=1,line=2) => crop('network','975 924 609 335','מנקודה L דרך השנאים T4 ו־T5 במקביל והקו L4 עד M',
    examPath(t4,'M1075 1135V1057H1310V1135')+examPath(t5,'M1075 1135V1214H1310V1135')+
    examPath(line,'M1310 1135H1526'));
  if (key === 'lines') {
    const cable = complexOhms(find('Z_{12}='));
    const total = complexOhms(lines.find(line => /^Z_L=.*Omega/.test(line)));
    const magnitude = find(raw`|Z_L|\approx`)?.match(/approx([\d.]+)/)?.[1];
    if (!v.zk || !cable || !total || !magnitude) return null;
    return relay('איך ממשיכים מ־K ל־L?',
      'קיץ 2018, שאלה 1 ב׳. מתחילים מהעכבה שמצאנו ב־K בסעיף א׳. שני קווים זהים מחברים את אותן נקודות, כך שהעכבה המשותפת היא חצי מעכבת קו אחד.',
      atL(),[
        ['כופלים את נתוני הקו לקילומטר באורך הקו',/^Z_\{L1\}=Z/],
        ['זו העכבה של כל אחד מהקווים',/^Z_\{L1\}=\d/],
        ['מחלקים בשתיים בגלל החיבור במקביל',/^Z_\{12\}=/],
        ['מחברים בטור את עכבת K ועכבת הקווים',raw`Z_L=j${v.zk}+(${cable})`],
        ['את העכבה הזאת נשקף בהמשך',/^Z_L=.*\\Omega/],
        polarStep('L',total,magnitude),
        ['במכנה מציבים את הגודל שלפני הזווית',/^I_k\(L\).*frac/]
      ],'סעיף ב׳ · זרם הקצר ב־L',/^I_k\(L\).*mathrm/,
      guide('בעמ׳ 13, תחת קו הולכה, מחשבים התנגדות והיגב לפי האורך. בעמ׳ 11 עוברים מעכבה לזרם.',current,
        'בין K ל־L נשארים באותה רמת מתח. מקדם המתח 1.1 משמש בשיטת הקורס לחישוב המרבי.',[11,13]),
      clue(crop('network','747 319 854 58','סעיף ב׳ מבקש את זרם הקצר ב־L'),'שני הקווים מגיעים לאותו פס. אין צורך לעבור בשנאים שמימין ל־L.'),'לצד של נקודה M');
  }
  if (key === 'reflect') {
    const transformer = find('Z_{TR}=');
    if (!transformer) return null;
    return relay('למה עוברים למתח של M?',
      'קיץ 2018, שאלה 1 ג׳. העכבה שמצאנו ב־L שייכת ל־161 ק״ו. הקצר ב־M, בצד 22 ק״ו. רק את עכבת L צריך לשקף.',
      atM(2,4,8),[
        ['משקפים את עכבת L. המתח הרצוי למעלה',/^Z'_L=.*left/],
        ['היחס בריבוע מכפיל גם את R וגם את X',/^Z'_L\\approx/],
        ['שנאי אחד · הנוסחה מעמ׳ 12 בנוסחאון',transformer],
        ['מציבים 7 עבור 7% ומשאירים 100 במכנה. בחרנו 22 ק״ו ולכן ההיגב כבר בצד של M',/^X_\{T4\}=\\frac/],
        ['לשנאי T5 אותם נתונים. זה ההיגב של כל אחד מהם',/^X_\{T4\}=X/],
        ['שני שנאים זהים במקביל. מחלקים את ההיגב של אחד מהם ב־2',/^X_\{45\}=\\frac\{X/],
        ['מציבים את ההיגב של שנאי אחד',/^X_\{45\}=\\frac\{\d/],
        ['זה ההיגב השקול של שני השנאים יחד',/^X_\{45\}\\approx/],
        ['בקו בודקים את השרטוט. L4 נמצא בצד של M, לכן מספיק להכפיל באורך',/^Z_\{L4\}=\(/],
        ['זו עכבת הקו עד נקודה M',/^Z_\{L4\}=\d/]
      ],'כל העכבות באותו צד. כעת מחברים בטור',/^Z_M=/,
      guide('בעמ׳ 13, תחת שיקוף עכבות, מציבים מתח רצוי חלקי מתח מצוי.',
        reflectRule,
        `בעמ׳ 12, תחת ״שנאי״, מחפשים את השורה עם מתח הקצר הכולל באחוזים.</p>
        ${eq(transformer)}
        <p>לכל שנאי מציבים ${number('7%')} כ־7 במונה ומשאירים את 100 במכנה. המתח בצד M הוא ${number('22 kV')} וההספק של כל שנאי הוא ${number('6 MVA')}. ביחידות האלה מתקבלת תוצאה באוהם.</p>
        <p>לפי השאלה יש לשנאים היגב בלבד, ולכן ${math('X_{TR}=|Z_{TR}|')}. החלוקה ב־2 שייכת לשלב הבא, כשמחברים שני שנאים זהים במקביל.`,[12,13]),
      '', 'לחישוב הזרם ב־M');
  }
  if (key === 'atM') {
    const reflected = complexOhms(find(raw`Z'_L\approx`));
    const pairX = find(raw`X_{45}\approx`)?.match(/approx([\d.]+)/)?.[1];
    const cable = complexOhms(lines.find(s => /^Z_\{L4\}=\d/.test(s)));
    const ratio = lines.find(s => /^R_M\/X_M\\approx[\d.]+\//.test(s))?.match(/approx([\d.]+)\/([\d.]+)/);
    const magnitude = find(raw`|Z_M|\approx`)?.match(/approx([\d.]+)/)?.[1];
    if (!reflected || !pairX || !cable || !ratio || !magnitude) return null;
    const total = ratio[1]+'+j'+ratio[2];
    return relay('מהו הזרם היעיל ב־M?',
      'מחברים את שלוש העכבות בטור בצד של M. לזרם היעיל צריך את הגודל. לזרם ההלם נשתמש גם בצורה הקרטזית.',
      atM(),[
        ['העכבה המשוקפת, השנאים והקו',/^Z_M=/],
        ['מציבים את שלוש העכבות באוהם',raw`\begin{aligned}Z_M&\approx(${reflected})\\&\quad+j${pairX}\\&\quad+(${cable})\end{aligned}`],
        ['שומרים את התוצאה ליחס בין ההתנגדות להיגב',raw`Z_M\approx ${total}\,\Omega`],
        polarStep('M',total,magnitude),
        ['מציבים את גודל העכבה במכנה',/^I_k\(M\).*frac/]
      ],'זה הזרם היעיל. נשאר למצוא את השיא',/^I_k\(M\).*mathrm/,
      guide('בעמ׳ 11 בוחרים בזרם קצר מקסימלי לפי שיטת הקורס.',current,
        'כבר הכנסנו את מקדם המתח. בשלב הבא יופיע מקדם הלם, שתפקידו אחר.',[11]),'','מהזרם היעיל לזרם ההלם');
  }
  if (key === 'shock') {
    const table = crop('network','381 642 478 164','מתוך הטבלה בשאלה, בעמודת היחס 0.4 מופיע מקדם הלם 1.30',
      mark(1,577,654,87,63)+mark(2,577,725,87,65)+mark(3,577,654,87,135)+mark(4,577,654,87,135));
    return relay('איך קוראים את טבלת מקדם ההלם?',
      'בשורה העליונה מחפשים את היחס R חלקי X. לפי שיטת הפתרון בוחרים את העמודה הקרובה ויורדים באותה עמודה למקדם ההלם. זרם השיא מסומן כאן '+math('i_p')+'.',
      table,[
        ['מציבים את שני הרכיבים שמצאנו ב־M',/^R_M\/X_M.*\d\//],
        ['היחס קרוב ל־0.4 בשורה העליונה',/^R_M\/X_M\\approx[\d.]+$/],
        ['קוראים מתחתיו את מקדם ההלם',/^i_p=.*sh/],
        ['כופלים את הזרם היעיל במקדם ובשורש שתיים',/^i_p\\approx.*sqrt/]
      ],'סעיף ג׳ · שיא הזרם ב־M',/^i_p\\approx.*mathrm\{kA\}/,
      guide('בעמ׳ 13, תחת זרם הלם, זהו אותו זרם שיא שהשאלה מבקשת.',peak,
        'בשאלה הזו מצורפת טבלה משלה. מקדם ההלם נלקח ממנה לפי היחס שחישבנו, ומקדם המתח כבר נכלל בזרם היעיל.',[13]),
      clue(crop('network','32 640 1582 170','הטבלה המלאה מתוך שאלה 1 קיץ 2018'),
        'בשורה העליונה מופיע היחס בין ההתנגדות להיגב ובשורה התחתונה המקדם המתאים.'));
  }
  if (key === 'compareNK') {
    const {comparison,answerValue,rule,answer} = v;
    if (!comparison || !answerValue || !rule || !answer ||
        !['source','k','n','reactance','voltage'].every(name => comparison[name])) return null;
    const routes = crop('network','155 965 510 590',
      'שני מקרי קצר נפרדים: אל K דרך T1 בכחול; אל N דרך T2 ו־T3 במקביל בירוק',
      trace(0,'M323 1214H369V1135H604','#2166ad',9)+
      trace(1,'M323 1214H369V1291H604V1369','#008575',9)+
      trace(1,'M369 1291V1448H604V1369','#008575',9)+
      mark(2,386,1018,188,78)+mark(2,386,1175,188,78)+mark(2,386,1331,188,78)+
      mark(3,552,978,110,48)+mark(3,552,1488,110,48));
    return screen('סעיף ד׳ · איפה זרם הקצר גדול יותר?',comparison.source,
      `<figure class="fi-comparison">${routes}<figcaption><bdi dir="ltr">K</bdi> בכחול · <bdi dir="ltr">N</bdi> בירוק<br>שני מקרי קצר נפרדים</figcaption></figure>`,[
        ['המסלול אל K · שנאי אחד',comparison.k,'text'],
        ['המסלול אל N · שני שנאים במקביל',comparison.n,'text'],
        ['משווים את השנאים באותו צד מתח',comparison.reactance,'text'],
        ['בודקים גם את המתח בנקודת הקצר',comparison.voltage,'text']
      ],answer,number(answerValue.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')),
      guide('בעמ׳ 12, תחת ״שנאי״, מסתכלים על ההספק הנקוב במכנה. אין צורך להציב מספרים בסעיף ד׳.',rule,
        'כשמתח הקצר באחוזים וצד המתח זהים, הספק נקוב גדול יותר מתאים להיגב קטן יותר. לכן משווים תחילה את שתי האפשרויות בצד המשותף של 16 ק״ו. היגב המחולל נשאר משותף לשני המקרים.',[12]),
      clue(crop('network','300 460 1320 98','סעיף ד׳ המקורי: השוואת N מול K עם תשובה מנומקת ללא חישוב'),
        'עוקבים מהמחולל רק עד K או עד N. הקווים שמימין לנקודות האלה נמצאים אחרי הקצר ואינם חלק ממסלול ההזנה אליו.')+
      '<details class="fi-whole"><summary>לכל השאלה והאיור בהגדלה</summary><div data-full-scan></div></details>');
  }
  if (v.sides) {
    const {low,high,rule} = v.sides;
    const a = number(low+' kV'), b = number(high+' kV');
    const reference = () => guide('בעמ׳ 13 חפשו ״שיקוף עכבות״. כותבים את שני המתחים באותן יחידות.',
      reflectRule,
      `למעלה מציבים את המתח הנקוב בצד הקצר ${math('U_k')}. למטה מציבים את המתח ${math("U'")} שאליו שייכת העכבה שבידינו. אם הם שווים, היחס הוא 1 והעכבה נשארת כפי שהיא.</p>
      <p>בעמ׳ 12, בחישוב ההיגב לפי אחוזים, בדקו איזה מתח הצבתם ב־${math('U_n^2')}. אחוז מתח הקצר של השנאי ${math(raw`U_{k\%}`)} אינו אחד המתחים ביחס.`,[12,13]);
    if (key === 'sideA') return {
      title:'שיקוף עכבות · איך מחליטים?',
      body:`<p>קודם מסמנים את הקצר. ליד כל עכבה באוהם כותבים לאיזה מתח היא שייכת. <strong>משקפים רק אם המתח שונה מהמתח הנקוב בצד הקצר.</strong></p>
        ${story('מ־G2 עד נקודה A|בודקים את שני צדי T2',stationScan(false))}
        <p>אביב 2023 מועד א׳ · שאלה 3 א׳</p>
        <strong>באיזה מתח נחשב את העכבות לקצר ב־A?</strong>`,
      options:[low+' kV',high+' kV'],correct:0,
      hint:'התחילו ב־A ולכו שמאלה עד G2. האם עוברים בשנאי בדרך?',
      responses:[
        `נכון. A מחוברת ישירות ל־G2 בצד ${a}. זה מתח הייחוס שלנו לכל העכבות בסעיף א׳.`,
        `הצד של ${b} נמצא מימין ל־T2. הנקודה A משמאלו, על אותו פס של ${a} כמו G2.`
      ],guideHtml:reference(),nextLabel:'להיגב הגנרטור'
    };
    if (key === 'checkA') {
      const values = ['G','T1','T2'].map(name =>
        lines.find(s => s.startsWith('X_{'+name+'}=') && s.endsWith(raw`\ \Omega`)));
      if (!values.every(Boolean)) return null;
      return {
        title:'מ־G1 ל־A דרך שני שנאים',
        body:`<p>עקבו אחרי המסלול הכחול. המקשר פתוח, לכן עוברים דרך T1 ואחריו דרך T2.</p>
          ${stationView('A')}
          <p>בשלוש ההצבות השתמשנו ב־${math(low+'^2')}. כתבו ליד כל תוצאה את מתח הייחוס שלה.</p>
          <div class="fi-givens" dir="ltr">${values.map(s=>`<span>${math(s)} · ${a}</span>`).join('')}</div>
          <strong>האם צריך לשקף את ההיגבים לפני החיבור ב־A?</strong>`,
        options:['כן','לא'],correct:1,
        hint:`המסלול עולה מ־${a} ל־${b} וחוזר ל־${a}. השוו את המתח שכתבתם ליד כל תוצאה למתח של A.`,
        responses:[
          `שני השנאים משתתפים בחיבור בטור, אבל ההיגבים כבר חושבו לצד ${a}. שיקוף ל־${b} היה מעביר אותם לצד אחר.`,
          `נכון. הדרך מ־G1 מתחילה ב־${a}, עוברת דרך הצד של ${b} וחוזרת ל־${a}. גם שני היגבי השנאים חושבו לפי ${a}, ולכן מחברים את שלושת ההיגבים כמו שהם.`
        ],guideHtml:reference(),nextLabel:'לזרם ב־A'
      };
    }
    if (key === 'sideB') return {
      title:'סעיף ב׳ · מה משתנה כשהקצר ב־B?',
      body:`<p>זו תקלה חדשה. הקצר בפס הימני, וההיגבים ששמרנו מסעיף א׳ עדיין שייכים ל־${a}.</p>
        ${stationView('B')}
        <strong>במה נכפיל כל היגב כדי להעביר אותו לצד של B?</strong>`,
      options:[`(${low}/${high})²`,`(${high}/${low})²`],correct:1,
      hint:'רצוי למעלה, מצוי למטה. כשעוברים לצד מתח גבוה יותר, גם ההיגב באוהם צריך לגדול.',
      responses:[
        `היחס שבחרתם מחזיר מ־B ל־A. כאן רוצים להגיע ל־${b}, לכן ${high} במונה ו־${low} במכנה.`,
        `נכון. עוברים מ־${a} ל־${b}. המתח גדל והזרם קטן באותו יחס, ולכן ההיגב, שהוא מתח חלקי זרם, גדל בריבוע היחס.`
      ],guideHtml:reference(),nextLabel:'לשיקוף ההיגבים'
    };
    if (key === 'convertB') {
      const reflected = ['G','T1','T2'].map(name =>
        lines.find(s => s.startsWith('X_{'+name+',B}=') && s.includes(raw`\left(`)));
      const direct = find(raw`X_{T1,B}=\frac`);
      const value = lines.find(s => s.startsWith('X_{T1,B}=') && s.endsWith(raw`\ \Omega`));
      if (!reflected.every(Boolean) || !direct || !value) return null;
      const sameValue = eq(direct)+eq(value);
      return {
        title:'מעבירים כל היגב פעם אחת',
        body:`<p>לפי עמ׳ 13 בנוסחאון מה״ט מפברואר 2026, משקפים את העכבה. בשאלה הזאת יש רק היגב, לכן אותה נוסחה חלה על ${math('X')}.</p>
          ${eq(reflectRule)}${eq(rule)}
          <div class="fi-original"><strong>מ־${a} ל־${b}</strong>
          <p>כל אחד משני הגנרטורים</p>${eq(reflected[0])}
          <p>כל שנאי בנפרד</p>${eq(reflected[1])}${eq(reflected[2])}</div>
          <strong>ואם חישבנו את T1 מראש עם ${math(high+'^2')} בנוסחת השנאי, צריך לשקף אותו ל־B?</strong>`,
        options:['לא','כן'],correct:0,
        hint:'בדקו מהו המתח שהצבתם בריבוע ומהו המתח בצד של B.',
        responses:[
          `נכון. כשמציבים ישירות ${b} בנוסחת השנאי מעמ׳ 12 מקבלים בדיוק אותו היגב כמו בשיקוף.${sameValue}`,
          `כשהצבנו ${b} בנוסחת השנאי מעמ׳ 12 קיבלנו את ההיגב בצד של B. שיקוף נוסף יעביר אותו פעמיים.${sameValue}`
        ],guideHtml:reference(),nextLabel:'לזרם ב־B'
      };
    }
    const lower = find('I_{1B}='), upper = find('I_{2B}='), sum = find(raw`I_{B,\max}\approx`);
    const total = result.match(/([\d.]+)\s*kA/)?.[1];
    if (!lower || !upper || !sum || !total || !v.maxRule) return null;
    return {
      title:'איך מחברים את התרומות ב־B?',
      body:`<p>כל ההיגבים עכשיו בצד ${b}. מכל גנרטור עוברים דרך שנאי אחד. את 1.1 מציבים רק בחישוב הזרם המרבי.</p>
        ${story('מ־G1 דרך T1|מ־G2 דרך T2',stationScan(true))}
        ${eq(v.maxRule)}
        <p>המסלול התחתון · G1 ו־T1</p>${eq(lower)}
        <p>המסלול העליון · G2 ו־T2</p>${eq(upper)}
        <p>שני הזרמים באותה זווית. מחברים את התרומות לקצר ב־B בלבד.</p>
        ${eq(sum)}<div class="fi-number" dir="ltr">${math(raw`I_{B,\max}\approx ${total}\,\mathrm{kA}`)}</div>`,
      guideHtml:guide('בעמ׳ 11, תחת ״זרם קצר תמידי״, בוחרים בשורה ״זרם קצר מקסימלי״.',v.maxRule,
        'בכל מסלול מציבים במכנה את סכום ההיגבים שמשתתפים בו. קילו־וולט חלקי אוהם נותן קילו־אמפר.',[11])
    };
  }
  if (key === 'generators') {
    const rule = find(raw`X_G=\frac`);
    if (!rule) return null;
    return relay('מה ההיגב של גנרטור אחד?',
      'אביב 2023, שאלה 3 א׳. הקצר בנקודה A בצד של 15 קילו־וולט. שני הגנרטורים זהים, לכן מספיק לחשב את ההיגב של אחד מהם.',
      crop('station','425 495 459 442','נתוני הגנרטור העליון G2 ליד נקודה A',
        mark(0,530,745,185,46)+mark(1,538,836,178,49)+mark(3,549,883,155,48)+mark(4,569,792,112,43)),[
        ['נתון הספק פעיל. מחפשים הספק מדומה',/^S_G=\\frac\{P/],
        ['מחלקים את ההספק במקדם ההספק',/^S_G=\\frac\{\d/],
        ['זה ההספק של גנרטור אחד',/^S_G=\d/],
        ['גנרטור · הנוסחה מעמ׳ 12 בנוסחאון',rule],
        ['100 הראשון שייך לאחוזים. 100 השני הוא ההספק שמצאנו',/^X_\{G\}=\\frac/]
      ],'זה ההיגב של כל אחד מהגנרטורים',/^X_\{G\}=\d/,
      guide('בעמ׳ 6 מוצאים את ההספק המדומה. בעמ׳ 12 מחפשים ״גנרטור״.',rule,
        'באיור נתון מתח קצר של 8%. בשאלה מזניחים התנגדות, ולכן כל מתח הקצר מיוחס להיגב. מציבים 8 במונה ו־100 במכנה. את המתח מציבים בקילו־וולט ואת ההספק במגה־וולט־אמפר כדי לקבל אוהם.',[6,12]),
      '', 'להיגבים של שני השנאים');
  }
  if (key === 'transformers') {
    const rule = find('Z_{TR}=');
    if (!rule) return null;
    return relay('למה לכל שנאי מתקבל היגב שונה?',
      'לשני השנאים אותו הספק נקוב. באיור רואים שמתח הקצר באחוזים שונה. מחשבים כל שנאי בנפרד בצד של נקודה A.',
      `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.35rem;max-width:21rem;margin-inline:auto">
        ${crop('station','885 985 238 409','נתוני השנאי T1 באיור השאלה',mark(0,896,1253,204,46)+mark(1,891,1206,220,144))}
        ${crop('station','885 485 238 409','נתוני השנאי T2 באיור השאלה',mark(0,896,751,204,46)+mark(3,891,701,220,144))}
      </div>`,[
        ['שנאי · נוסחת גודל העכבה מעמ׳ 12',rule],
        ['לשנאי T1 מציבים 8 עבור 8% ומשאירים 100 במכנה',/^X_\{T1\}=\\frac/],
        ['מזניחים התנגדות, לכן גודל העכבה שווה להיגב',/^X_\{T1\}=\d/],
        ['לשנאי T2 מציבים 8.5 עבור 8.5% באותה נוסחה',/^X_\{T2\}=\\frac/]
      ],'לשנאי T2 מתח קצר גדול יותר ולכן גם ההיגב שלו גדול יותר',/^X_\{T2\}=\d/,
      guide('בעמ׳ 12, תחת ״שנאי״, מציבים את מתח הקצר הכולל באחוזים.',rule,
        'בהזנחת התנגדות לוקחים את גודל העכבה כהיגב. לכל שנאי מציבים את ההספק הנקוב שלו ואת המתח בצד הקצר.',[12]),
      '', 'לבדיקת השיקוף');
  }
  if (key === 'paths') {
    const rule = find('I_{kmax}=');
    if (!rule) return null;
    return relay('כמה זרם מגיע מכל מסלול ל־A?',
      'המקשר CB1 פתוח. לפי שיטת הקורס מציבים את מקדם המתח 1.1 במונה של כל מסלול. ההיגבים שחישבנו במתח הנקוב נשארים כפי שהם.',
      crop('station','422 387 873 825','מסלול ישיר מ־G2 ל־A ומסלול מ־G1 דרך שני השנאים, כשהמקשר פתוח',
        examPath(0,'M736 615H826')+examPath(2,'M736 1117H1166V615H826')),[
        ['הגנרטור העליון G2 מחובר ישירות ל־A. כופלים את מתח הקו ב־1.1',/^I_\{2A\}=/],
        ['זו תרומת הגנרטור העליון בלבד',/^I_\{2A\}\\approx/],
        ['מ־G1 מגיעים דרך שני השנאים. שלושת ההיגבים בטור',/^X_1=X/],
        ['מציבים את ההיגבים שמצאנו',/^X_1=\d.*\+/],
        ['זה ההיגב של המסלול התחתון',/^X_1=.*Omega/],
        ['גם כאן כופלים את אותו מתח קו ב־1.1 ומחלקים לפי היגב המסלול',/^I_\{1A\}=/],
        ['זו התרומה של G1 דרך שני השנאים',/^I_\{1A\}\\approx/],
        ['לזרמים אותה זווית, לכן מחברים את הגדלים',/^I_\{A,\\max\}=I/],
        ['שתי התרומות כבר כוללות את 1.1. מחברים פעם אחת',/^I_\{A,\\max\}\\approx.*\+/]
      ],'זה הזרם היעיל המרבי. שומרים אותו לחישוב זרם ההלם',/^I_\{A,\\max\}\\approx.*mathrm/,
      guide('בעמ׳ 11, תחת ״זרם קצר תמידי״, בוחרים לפי שיטת הקורס בשורה ״זרם קצר מקסימלי״.',rule,
        'כופלים את מתח הקו ב־1.1 ומחלקים בשורש שלוש כדי לקבל את מתח המופע לחישוב הקצר. כאן מזניחים התנגדויות, לכן גודל העכבה בכל מסלול הוא סכום ההיגבים שבו. בסעיף ג׳ ממשיכים מהסכום בלי להכפיל שוב ב־1.1.',[11,12]),
      clue(crop('station','390 1689 1296 69','סעיף ג׳ מבקש עמידות דינמית של פס הצבירה BB2'),
        'המקשר נסגר רק בסעיף ד׳. בוחרים את A כי היא על הפס המבוקש.'),'לבדיקת העמידות הדינמית');
  }
  if (key === 'dynamic') {
    const peakValue = result.match(/([\d.]+)\s*kA/)?.[1];
    const sub = lines.find(s => s.includes('sqrt') && !s.includes('K_'));
    const [,factor,eff] = sub?.match(/cdot\s*([\d.]+)\\cdot\s*([\d.]+)/) || [];
    if (!factor || !eff || !peakValue) return null;
    return screen('האם הפס יעמוד בכוח של שיא הזרם?',
      'עמידות דינמית היא היכולת של הפס והתומכים לעמוד בכוח המכני בזמן הקצר. כאן מחפשים את השיא הרגעי. בעמידות תרמית בדקנו חימום לאורך זמן.',
      art(94,'שני פסים מקבילים וכוחות הדחייה בזרמים מנוגדים. זו המחשה של הכוח בלבד.',
        `<path d="M32 34H288M32 60H288" stroke-width="10"/>
          <path d="M120 34h80l-8 -4m8 4 -8 4M200 60H120l8 -4m-8 4 8 4" stroke="var(--surface)"/>
          ${[65,255].map(x => trace(1,`M${x} 29V6m-6 6 6 -6 6 6`,'var(--amber)',3)+
            trace(1,`M${x} 65V88m-6 -6 6 6 6 -6`,'var(--amber)',3)).join('')}`),
      [['ממשיכים עם הזרם המרבי מסעיף א׳, בלי להכפיל שוב ב־1.1',raw`I_{A,\max}\approx ${eff}\ \mathrm{kA}`],
       ['במודל השאלה מזניחים התנגדות. זה הקצה השמאלי של הגרף',raw`R/X\approx 0 \ \Rightarrow\ K_{sh}\approx ${factor}`],
       ['עוברים מזרם יעיל לשיא',lines.find(s => s.includes('K_'))],
       ['מציבים בקילו־אמפר',sub]],
      'תשובת סעיף ג׳ · הפס צריך לעמוד לפחות בשיא הזה',number(`${peakValue} kA`),
      guide('בעמ׳ 13 מחשבים זרם הלם. בעמ׳ 14 רואים שהכוח בין הפסים תלוי בריבוע זרם ההלם.',peak,
        'בסעיף הזה נתבקשנו לתת זרם שיא. לחישוב כוח ממשי היה נדרש גם מידע על אורך הפסים והמרחק ביניהם.',[13,14]),
      clue(crop('station','390 1689 1296 69','הדרישה לעמידות דינמית של פס BB2'),
        'המילה ״דינמית״ מפנה לזרם השיא. הסימון בפתרון הוא '+math('i_{\\rm peak}')+'.'));
  }
  return null;
}
