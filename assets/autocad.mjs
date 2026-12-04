// The AutoCAD commands folder: one page per command, with what it does, where its button is, what the command line asks,
// a short recording of the command alone, common problems and a small exercise.
const root = '#/autocad';
const heading = 'פקודות AutoCAD';

export const groups = [
  {id: 'draw', title: 'ציור', ribbon: 'Draw', lead: 'פקודות שיוצרות צורות חדשות.'},
  {id: 'modify', title: 'שינוי', ribbon: 'Modify', lead: 'פקודות שמעתיקות, חותכות ומזיזות את מה שכבר שורטט.'}
];

// In learning order. Each step is what the command line asks, then what to do.
export const commands = [
  {
    id: 'line', name: 'Line', he: 'קו', group: 'draw', icon: 'cad-line', keys: 'L', path: 'Home › Draw',
    does: 'משרטט קווים ישרים, קטע אחרי קטע. כל קטע הוא קו נפרד, והפקודה ממשיכה מהנקודה האחרונה עד שמסיימים.',
    steps: [
      ['Specify first point:', 'לוחצים בשרטוט על נקודת ההתחלה, או נצמדים לנקודה קיימת בעזרת Object Snap.'],
      ['Specify next point or [Undo]:', 'מכוונים את העכבר לכיוון הקו, מקלידים את האורך ולוחצים Enter. אפשר גם להקליד נקודה יחסית: @400,0 הוא 400 ימינה, ו־@400<30 הוא 400 בזווית של 30°.'],
      ['Specify next point or [Close/Undo]:', 'ממשיכים לקטע הבא באותה דרך. C סוגר את הצורה חזרה לנקודת ההתחלה, ו־Enter מסיים בלי לסגור.']
    ],
    tips: [
      'כש־Ortho דולק (F8) הקו זז רק לאופק או לאנך. העכבר קובע את הכיוון, והמספר קובע את האורך.',
      'U ואז Enter באמצע הפקודה מבטלים רק את הקטע האחרון, והקו ממשיך מהנקודה שלפניו.',
      'Enter בשורת Command ריקה מפעיל שוב את הפקודה האחרונה.'
    ],
    trouble: [
      'הקו יצא עקום: Ortho כבוי והעכבר לא היה ישר. מבטלים ב־U, מדליקים F8 ומשרטטים שוב.',
      'הקו הגיע למקום אחר לגמרי: הוקלד זוג מספרים בלי @. כשהקלט הדינמי כבוי, זוג כזה הוא נקודה שנמדדת מראשית הצירים. למרחק מהנקודה האחרונה כותבים @ לפני המספרים.',
      'הפקודה לא נגמרת: Line ממשיך עד שלוחצים Enter או Esc, או מקלידים C.'
    ],
    practice: 'שרטטו משולש: 300 ימינה, 400 למעלה, ואז C. הצלע האלכסונית שנסגרת צריכה לצאת באורך 500, כי 300² + 400² = 500².',
    lessons: [
      ['technical-drawing/1/ex-plus', 'שיעור 1 · כיוון ואורך עם F8'],
      ['technical-drawing/1/ex-zigzag', 'שיעור 1 · קואורדינטות יחסיות'],
      ['technical-drawing/2/enter-esc', 'שיעור 2 · Enter, Esc והעכבר'],
      ['technical-drawing/3/use-line', 'שיעור 3 · Line בתוכנית הדירה']
    ]
  },
  {
    id: 'offset', name: 'Offset', he: 'העתקה מקבילה', group: 'modify', icon: 'cad-offset', keys: 'O', path: 'Home › Modify',
    does: 'יוצר עותק מקביל של קו, קשת, מעגל או מלבן, במרחק שקובעים מראש. כך בונים עובי של קיר ומחיצה.',
    steps: [
      ['Specify offset distance or [Through/Erase/Layer]:', 'מקלידים את המרחק ולוחצים Enter. בקירות החוץ של הדירה המרחק הוא 20.'],
      ['Select object to offset or [Exit/Undo]:', 'לוחצים על הקו או על הצורה שמעתיקים.'],
      ['Specify point on side to offset or [Exit/Multiple/Undo]:', 'לוחצים בצד שבו רוצים את העותק. חשוב רק הצד, לא המקום המדויק של הלחיצה.'],
      ['Select object to offset or [Exit/Undo]:', 'הפקודה חוזרת לבחירה. אפשר להעתיק עוד קו באותו מרחק, או לסיים ב־Enter.']
    ],
    tips: [
      'AutoCAD זוכרת את המרחק האחרון ומציגה אותו בסוגריים משולשים, למשל <20>. Enter בלי מספר משתמש בו.',
      'מעגל או מלבן שלם נותנים עותק שלם: מעגל ברדיוס אחר סביב אותו מרכז, או מלבן פנימי או חיצוני.',
      'לכמה קווים במרווחים שווים בוחרים כל פעם את העותק החדש ולוחצים שוב באותו צד.'
    ],
    trouble: [
      'העותק יצא בצד הלא נכון: מקלידים U כדי לבטל אותו, ולוחצים בצד השני.',
      'העותק יצא במרחק לא נכון: AutoCAD השתמשה במרחק הקודם שבסוגריים. מתחילים את הפקודה מחדש ומקלידים מרחק חדש.',
      'בלחיצה על מלבן הועתקה רק צלע אחת: המלבן פוצץ קודם ב־Explode, ועכשיו כל צלע היא קו נפרד.'
    ],
    practice: 'שרטטו קו אופקי באורך 500. העתיקו אותו שלוש פעמים למעלה במרחק 50 בלי לצאת מהפקודה: בכל פעם בוחרים את הקו העליון ולוחצים מעליו. המרחק בין הקו התחתון לעליון יהיה 150.',
    lessons: [
      ['technical-drawing/2/p11-loops', 'שיעור 2 · דף 11: לולאות לארבעה כיוונים'],
      ['technical-drawing/2/two-u', 'שיעור 2 · דף 12: שני U עם Offset'],
      ['technical-drawing/3/use-offset', 'שיעור 3 · Offset לקירות ולמחיצות']
    ]
  },
  {
    id: 'trim', name: 'Trim', he: 'קיצוץ', group: 'modify', icon: 'tool-trim', keys: 'TR', path: 'Home › Modify',
    does: 'מסיר חלק של קו עד הקווים שחוצים אותו. כך פותחים פתח בקיר ומנקים קצוות מיותרים.',
    steps: [
      ['Select object to trim or shift-select to extend or [cuTting edges/Crossing/mOde/Project/eRase]:', 'במצב Quick לוחצים ישר על החלק שרוצים להסיר. AutoCAD מסירה אותו עד הקו הקרוב שחוצה אותו בכל צד.'],
      [null, 'ממשיכים ללחוץ על חלקים נוספים. Enter או Esc מסיימים.']
    ],
    tips: [
      'אפשר ללחוץ במקום ריק ולגרור את העכבר דרך כמה חלקים. כל חלק שהקו עובר בו נחתך.',
      'Shift לחוץ בזמן הלחיצה הופך את Trim ל־Extend: הקו מתארך עד הגבול במקום להתקצר.',
      'בשיעור 3 בחרנו קודם גבול בעזרת T (cuTting edges), כדי שרק קיר אחד יעצור את החיתוך.'
    ],
    trouble: [
      'נחתך קטע ארוך מדי: אחד הקווים לא באמת חוצה את הקו שחותכים. מבטלים ב־Ctrl+Z, מאריכים את קו העזר עד שיחצה, וחותכים שוב.',
      'נמחק קו שלם: לא היה לו שום גבול, ובמצב Quick קו כזה נמחק כולו. מבטלים ובודקים את קווי העזר.',
      'הפקודה מבקשת קודם Select cutting edges: היא במצב Standard. מקלידים O (mOde) ובוחרים Quick, או בוחרים את הגבולות ומאשרים ב־Enter.'
    ],
    practice: 'שרטטו מלבן 400 על 200 ופוצצו אותו ב־Explode. שרטטו שני קווים אנכיים שחוצים את הצלע התחתונה, במרחק 90 זה מזה, וחתכו ביניהם פתח לדלת. בסוף מחקו את שני קווי העזר.',
    lessons: [
      ['technical-drawing/2/armchair', 'שיעור 2 · דף 13: הכורסה'],
      ['technical-drawing/3/use-trim', 'שיעור 3 · Trim לפתחים בקיר']
    ]
  },
  {
    id: 'move', name: 'Move', he: 'הזזה', group: 'modify', icon: 'cad-move', keys: 'M', path: 'Home › Modify',
    does: 'מעביר את מה שבחרתם למקום אחר. את המרחק ואת הכיוון קובעות שתי נקודות: נקודת בסיס, והמקום החדש שלה.',
    steps: [
      ['Select objects:', 'בוחרים את מה שמזיזים, בלחיצה על כל פריט או במלבן בחירה. מסיימים את הבחירה ב־Enter.'],
      ['Specify base point or [Displacement] <Displacement>:', 'לוחצים על נקודה שקל למדוד ממנה, כמו פינה או מרכז. Object Snap מצמיד אותה בדיוק.'],
      ['Specify second point or <use first point as displacement>:', 'לוחצים על המקום החדש של אותה נקודה, או מקלידים מרחק יחסי, למשל @300,100.']
    ],
    tips: [
      'אפשר לבחור קודם ורק אז ללחוץ על Move. AutoCAD מדלגת אז ישר לנקודת הבסיס.',
      'כש־Ortho דולק מכוונים את העכבר ומקלידים רק את המרחק, כמו ב־Line.',
      'Copy עובד באותם שלבים, אבל משאיר את המקור במקומו.'
    ],
    trouble: [
      'הפריט קפץ רחוק מדי: הוקלד 300,100 בלי @. כשהקלט הדינמי כבוי, AutoCAD מבינה את זה כנקודה שנמדדת מראשית הצירים.',
      'זז רק חלק מהציור: מלבן בחירה שנמשך משמאל לימין תופס רק מה שנמצא כולו בתוכו. מלבן שנמשך מימין לשמאל תופס גם מה שהוא רק נוגע בו.',
      'הנקודה לא נצמדה לפינה: Object Snap כבוי (F3), או שסוג הנקודה לא מסומן ברשימת ההצמדות.'
    ],
    practice: 'שרטטו מלבן 400 על 300, ומחוץ לו מעגל ברדיוס 50. הזיזו את המעגל כך שהמרכז שלו יעמוד בדיוק בפינה של המלבן: נקודת הבסיס היא Center של המעגל, והנקודה השנייה היא Endpoint בפינה.',
    lessons: [
      ['technical-drawing/1/move-copy', 'שיעור 1 · Move ו־Copy: לבחור נקודת אחיזה'],
      ['technical-drawing/2/move', 'שיעור 2 · מזיזים ציור ומסדרים את הלוח'],
      ['technical-drawing/3/use-move', 'שיעור 3 · Move בדלת']
    ]
  }
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const glyph = (id, cls) => `<svg class="dia ${cls}" aria-hidden="true" focusable="false"><use href="#${esc(id)}"/></svg>`;
const title = c => `<bdi dir="ltr">${esc(c.name)}</bdi> · ${esc(c.he)}`;

// The tool icons are the lessons' own: read once from lesson 3.
let symbols = null;
function readSymbols() {
  symbols ??= fetch('content/technical-drawing/lesson-03.html')
    .then(response => response.ok ? response.text() : '')
    .then(text => new DOMParser().parseFromString(text, 'text/html').querySelector('.cad-symbols')?.outerHTML || '')
    .catch(() => '');
  return symbols;
}

const LEARNED = 'autocad-learned';
function learned() {
  try { return new Set(JSON.parse(localStorage.getItem(LEARNED)) || []); } catch { return new Set(); }
}
function markLearned(id, on) {
  const all = learned();
  if (on) all.add(id); else all.delete(id);
  try { localStorage.setItem(LEARNED, JSON.stringify([...all])); } catch { /* private mode: nothing is kept */ }
}

function indexPage(defs) {
  const done = learned();
  const count = commands.filter(c => done.has(c.id)).length;
  return {
    title: heading, back: {href: '#/', label: 'חזרה לדף הבית'},
    html: `${defs}<article class="cmd-index"><header class="page-head"><h1 tabindex="-1">${heading}</h1>
      <p>כל פקודה בעמוד משלה: מה היא עושה, איפה הכפתור, מה AutoCAD שואלת ומה עונים, והדמיה קצרה של הפקודה לבד, מההתחלה ועד התוצאה.
      מי שמכיר את הפקודות יכול לשרטט כל תרגיל.</p>
      <p class="cmd-count"><span class="chip${count ? ' ok' : ''}">למדתי ${count} מתוך ${commands.length}</span></p></header>
      ${groups.map(group => {
        const list = commands.filter(c => c.group === group.id);
        if (!list.length) return '';
        return `<section class="cmd-group" aria-labelledby="group-${group.id}">
          <h2 id="group-${group.id}">${esc(group.title)} · <bdi dir="ltr">${esc(group.ribbon)}</bdi></h2>
          <p class="small muted">${esc(group.lead)}</p>
          <div class="cmd-list">${list.map(c => `<a class="card cmd-card" href="${root}/${c.id}">
            ${glyph(c.icon, 'cmd-card-icon')}
            <span class="cmd-card-text"><strong>${title(c)}</strong><span class="small muted">${esc(c.does.split('. ')[0].replace(/\.$/, ''))}.</span></span>
            ${done.has(c.id) ? '<span class="chip ok cmd-done">למדתי</span>' : ''}</a>`).join('')}</div></section>`;
      }).join('')}</article>`
  };
}

function commandHtml(c, defs) {
  const at = commands.indexOf(c), next = commands[at + 1], prev = commands[at - 1];
  const group = groups.find(g => g.id === c.group);
  const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
  return `${defs}<article class="cmd-page">
    <header class="page-head cmd-head"><a class="bank-parent" href="${root}">${heading}</a>
      <h1 tabindex="-1">${glyph(c.icon, 'cmd-head-icon')}<span>${title(c)}</span></h1>
      <p class="cmd-does">${esc(c.does)}</p>
      <p class="cmd-where"><span class="chip">כפתור: <bdi dir="ltr">${esc(c.path)}</bdi></span>
        <span class="chip">מקלדת: <kbd>${esc(c.keys)}</kbd> ואז <kbd>Enter</kbd></span>
        <span class="chip">קבוצה: ${esc(group.title)}</span></p>
    </header>
    <a class="simulation-launch cmd-launch" data-apartment-player aria-haspopup="dialog" href="assets/apartment-sim/index.html?command=${c.id}">
      <img src="assets/apartment-sim/workstation.webp" alt=""><span>צפייה בהדמיה של ${esc(c.name)}</span><span class="simulation-play" aria-hidden="true">▶</span></a>
    <div class="cmd-body">
      <section class="card cmd-section" aria-labelledby="steps-${c.id}"><h2 id="steps-${c.id}">שלב אחרי שלב</h2>
        <p class="small muted">בשורת הפקודה בתחתית המסך AutoCAD כותבת מה היא מחכה לו. זה מה שעונים:</p>
        <ol class="cmd-steps">${c.steps.map(([ask, answer]) => `<li>${ask ? `<code class="cmd-ask" dir="ltr">${esc(ask)}</code>` : ''}<p>${esc(answer)}</p></li>`).join('')}</ol></section>
      <section class="card cmd-section" aria-labelledby="tips-${c.id}"><h2 id="tips-${c.id}">כדאי לדעת</h2>${list(c.tips)}</section>
      <section class="card cmd-section" aria-labelledby="trouble-${c.id}"><h2 id="trouble-${c.id}">כשמשהו לא מצליח</h2>${list(c.trouble)}</section>
      <section class="card cmd-section cmd-practice" aria-labelledby="practice-${c.id}"><h2 id="practice-${c.id}">נסו לבד ב־AutoCAD</h2><p>${esc(c.practice)}</p></section>
      <section class="card cmd-section" aria-labelledby="lessons-${c.id}"><h2 id="lessons-${c.id}">בשיעורים</h2>
        <ul class="cmd-lessons">${c.lessons.map(([href, label]) => `<li><a href="#/${esc(href)}">${esc(label)}</a></li>`).join('')}</ul></section>
    </div>
    <p class="cmd-learn"><button type="button" class="btn" data-learned="${c.id}" aria-pressed="false"></button></p>
    <nav class="cmd-nav" aria-label="פקודות סמוכות">
      ${prev ? `<a class="btn ghost" href="${root}/${prev.id}">הקודמת: <bdi dir="ltr">${esc(prev.name)}</bdi></a>` : '<span></span>'}
      ${next ? `<a class="btn ghost" href="${root}/${next.id}">הבאה: <bdi dir="ltr">${esc(next.name)}</bdi></a>` : `<a class="btn ghost" href="${root}">לכל הפקודות</a>`}
    </nav></article>`;
}

// The page for a route under #/autocad, or null when there is none.
export async function commandPage(parts) {
  if (parts.length > 1) return null;
  const defs = await readSymbols();
  if (!parts.length) return indexPage(defs);
  const command = commands.find(c => c.id === parts[0]);
  if (!command) return null;
  return {
    title: `${command.name} · ${command.he}`, back: {href: root, label: 'חזרה לפקודות'},
    html: commandHtml(command, defs),
    setup(page) {
      const button = page.querySelector('[data-learned]');
      const show = () => {
        const on = learned().has(command.id);
        button.setAttribute('aria-pressed', String(on));
        button.textContent = on ? '✓ למדתי את הפקודה' : 'סימון: למדתי את הפקודה';
        button.classList.toggle('ghost', !on);
      };
      button.addEventListener('click', () => { markLearned(command.id, !learned().has(command.id)); show(); });
      show();
    }
  };
}

export function searchCommands(norm, raw) {
  const query = norm(raw);
  if (query.length < 2) return [];
  return commands.filter(c => [c.name, c.he, c.keys].some(text => norm(text).includes(query)))
    .map(c => [c.id, `${c.name} · ${c.he}`]);
}
