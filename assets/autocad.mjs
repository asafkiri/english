import {classSymbols,learning,lessonNumbers,practice,examples} from './command-learning.mjs?v=class4';
import {workshopIcons,commandPicture} from './apartment-sim/workshop-art.mjs?v=class4';
import {axesLab,mountAxesLab} from './axes-lab.mjs?v=build5';
import {filePictures} from './apartment-sim/save-example.mjs';
import {shape} from './apartment-sim/geometry.mjs?v=practice';
import {coordinateGuideMarkup} from './apartment-sim/dynamic-input-example.mjs?v=dyn-full3';
import {guides, recording} from './apartment-sim/commands.mjs?v=class4';
import {basicSymbols} from './apartment-sim/basic-guides.mjs?v=build5';
import {stepLength} from './apartment-sim/motion.mjs?v=short3';

// The AutoCAD commands folder: one page per command, with what it does, where its button is, what the command line asks,
// a short recording of the command alone, common problems and a small exercise.
const root = '#/autocad';
const heading = 'פקודות AutoCAD';

export const groups = [
  {id: 'basics', title: 'צעדים ראשונים', lead: 'פותחים שרטוט, לומדים לנוע בו ובוחרים בדיוק מה לערוך.'},
  {id: 'draw', title: 'קווים, מלבנים, מעגלים וקשתות', ribbon: 'Draw', lead: 'פקודות שיוצרות צורות חדשות.'},
  {id: 'snaps', title: 'הצמדות', ribbon: 'Object Snap', lead: 'מוצאים נקודה מדויקת גם כשהיא לא מסומנת בשרטוט.'},
  {id: 'modify', title: 'שינוי', ribbon: 'Modify', lead: 'פקודות שמעתיקות, חותכות ומזיזות את מה שכבר שורטט.'},
  {id: 'blocks', title: 'קבצים, שכבות ובלוקים', lead: 'עובדים עם הטמפלט, מארגנים שכבות ומשתמשים בדלתות ובחלונות מוכנים.'},
  {id: 'annotate', title: 'מדידה, מידות וכיתוב', lead: 'בודקים מרחק, מוסיפים מידות וכותבים על התוכנית.'},
  {id:'workshop', title:'שיעור 4 · עריכה, מילוי והדפסה', lead:'מתרגלים כל פעולה בנפרד ומחברים את הפעולות בשתי סכמות של לוחות חשמל.'},
  {id: 'extra', title: 'תרגול נוסף', lead: 'הרחבות שימושיות. רצף הפעולות בהן לא תועד במלואו בשיעורים.'}
];

// In learning order. Each step is what the command line asks, then what to do.
const original = [
  {
    id: 'line', name: 'Line', he: 'קו', group: 'basics', icon: 'cad-line', keys: 'L', path: 'Home › Draw',
    does: 'שרטוט קו באורך מדויק וסיום הפקודה.',
    steps: [
      ['', 'בחרו Line בלשונית Home, בקבוצת Draw.'],
      ['Specify first point', 'לחצו במקום שבו הקו יתחיל.'],
      ['Specify next point', 'לקו אופקי או אנכי, הפעילו Ortho בעזרת F8 אם הוא כבוי. הזיזו את העכבר ימינה, הקלידו 400 ולחצו Enter.'],
      ['', 'לסיום לחצו שוב על Enter. כדי להמשיך לקו נוסף, כוונו את העכבר והקלידו את האורך הבא.']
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
    practice: 'שרטטו מסגרת כמו בהדמיה. כוונו ימינה והקלידו 400, למעלה 250 ושמאלה 400. לחצו Enter אחרי כל מספר. לסגירה הקלידו C ולחצו Enter.',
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
    id: 'trim', name: 'Trim', he: 'בחירת גבולות לחיתוך', group: 'modify', icon: 'tool-trim', keys: 'TR', path: 'Home › Modify',
    aliases: ['טרים','קיצוץ','חיתוך','קיטום','פתיחת פתח','Cutting edges','Standard'],
    does: 'בוחרים אילו קווים יעצרו את החיתוך ואז לוחצים על הקטע שרוצים להסיר. בדוגמה פותחים רווח בין שני קווי עזר.',
    steps: [
      [null, 'לוחצים על Trim. שני הקווים האנכיים יסמנו את גבולות הפתח בקו האופקי.'],
      ['cuTting edges', 'אם התוכנה כבר מבקשת לבחור גבולות, ממשיכים לצעד הבא. אם היא מבקשת מיד מה לחתוך, לוחצים על Cutting edges בשורת הפקודה או מקלידים T ואז Enter.'],
      ['Select cutting edges … Select objects:', 'לוחצים על הקו האנכי השמאלי ועל הימני. כששניהם מסומנים לוחצים Enter. בשלב הזה עדיין לא נחתך דבר.'],
      ['Select object to trim', 'לוחצים על הקו האופקי בין שני הגבולות. רק האמצע נעלם. מסיימים ב־Enter.']
    ],
    tips: ['כשיש עוד קווים שחוצים את הפתח, בחירה ידנית קובעת אילו מהם יעצרו את החיתוך.', 'בקיר עם שני קווי מתאר לוחצים בין הגבולות על כל קו מתאר בנפרד, ואז מסיימים.', 'בתרגול הבא פותחים את אותו רווח במצב Quick.'],
    trouble: ['נעלם הקצה הימני? לחצתם מחוץ לפתח. בזמן הפקודה בחרו Undo ונסו שוב באמצע.', 'החיתוך עבר את הגבול? בדקו שסימנתם את שני הקווים ושהם באמת חוצים את הקו האופקי.'],
    practice: 'שרטטו קו אופקי ארוך ושני קווים אנכיים שחוצים אותו. פתחו רווח ביניהם. בדקו שנשארו שני קטעים אופקיים ושני קווים אנכיים שלמים.',
    lessons: [['technical-drawing/3/use-trim','שיעור 3 · גבולות הפתח בקיר'], ['technical-drawing/2/armchair','שיעור 2 · הכורסה']]
  },
  {
    id: 'trim-quick', name: 'Trim · Quick', he: 'חיתוך מהיר', group: 'modify', icon: 'tool-trim', keys: 'TR', path: 'Home › Modify',
    aliases: ['קיצוץ מהיר','חיתוך אוטומטי','Extend'],
    does: 'לוחצים ישירות על הקטע המיותר. במצב Quick כל הקווים משמשים גבולות, והחיתוך נעצר במפגש הקרוב בכל צד.',
    steps: [
      [null,'לוחצים על Trim. אם מופיעה בקשה לבחור גבולות, אפשר ללחוץ Enter כדי להשתמש בכל העצמים כגבולות לפעולה הזו.'],
      ['Select object to trim', 'לוחצים על הקו האופקי בין שני הקווים האנכיים. רק הקטע האמצעי נעלם.'],
      [null,'מסיימים ב־Enter. שני הצדדים נשארים במקומם.']
    ],
    tips: ['אם רוצים לבחור גבולות מסוימים, משתמשים ב־Cutting edges כמו בהדמיה הקודמת.', 'לחיצה עם Shift בזמן Trim מאפשרת להאריך קו עד לגבול בעזרת Extend.'],
    trouble: ['במצב Quick עצם שאין לו גבול מתאים עלול להימחק כולו. בוחרים Undo בפקודה ובודקים את נקודות המפגש.'],
    practice: 'שרטטו קו שחוצה שלושה קווים אנכיים. לחצו על הקטע האופקי בין שני האנכיים הראשונים. ודאו שהקטע שבין השני לשלישי נשאר.',
    lessons: [['technical-drawing/3/use-trim','שיעור 3 · פתיחת רווח במצב Quick']]
  },
  {
    id: 'move', name: 'Move', he: 'הזזה', group: 'modify', icon: 'cad-move', keys: 'M', path: 'Home › Modify',
    does: 'מעביר את מה שבחרתם למקום אחר. את המרחק ואת הכיוון קובעות שתי נקודות: נקודת בסיס, והמקום החדש שלה.',
    steps: [
      ['Select objects:', 'בוחרים את מה שמזיזים, בלחיצה על כל פריט או במלבן בחירה. מסיימים את הבחירה ב־Enter.'],
      ['Specify base point or [Displacement] <Displacement>:', 'לוחצים על נקודה שקל למדוד ממנה, כמו פינה או מרכז. Object Snap מצמיד אותה בדיוק.'],
      ['Specify second point or <use first point as displacement>:', 'לוחצים על המקום החדש של אותה נקודה, או מקלידים מרחק יחסי, למשל @300,100, ומאשרים ב־Enter.']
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

// Keep variants adjacent. Start with a drawable example before the remaining controls.
const all = [...original, ...guides];
const lessonFour = {
  open:'class-start','save-as':'class-start',libraries:'library-car',layers:'class-start',selection:'files',insert:'blocks','insert-scale':'blocks',explode:'blocks',stretch:'blocks',create:'blocks',
  copy:'blocks',erase:'blocks',ortho:'grips','copy-between':'files',fonts:'files',
  'quick-properties':'files',text:'files',plot:'plot','copy-fit':'homework',arc:'homework'
};
for (const page of all) {
  const section = lessonFour[page.id];
  if (section && !page.lessons.some(([href])=>href==='technical-drawing/4/'+section))
    page.lessons = [...page.lessons,['technical-drawing/4/'+section,'שיעור 4 · תרגול בשרטוט חשמל']];
}
const order = {
  basics:['new','line','save','save-as','zoom-pan','ortho','enter-esc','selection','erase'],
  draw:['line-relative','line-polar','rectangle','rectangle-dimensions'],
  modify:['move','move-snap','copy','copy-array','copy-fit','array','array-grips','array-polar',
    'offset','offset-series','align','explode','trim','trim-quick','trim-one','break'],
  blocks:['open','copy-between','layers','current-layer','layer-states','libraries','insert','insert-scale','repeat-insert','create','dynamic-block','units','axes'],
};
export const commands = groups.flatMap(g => {
  const priority = order[g.id] || [];
  const rank = c => priority.includes(c.id) ? priority.indexOf(c.id) : priority.length;
  return all.filter(c => c.group === g.id).sort((a,b) => rank(a)-rank(b));
});

function preview(frames) {
  if(frames[0].workshop)return commandPicture(frames);
  const first=frames[0], last=frames.at(-1);
  const art = (frame,color) => coordinateGuideMarkup(frame.coordinateGuide)+frame.scene.map(s=>shape(s,frame.coordinateGuide?({window:'#ffcf76',door:'#7fceff'}[s.color]||color):color,1.7)).join('');
  const paired=first.scene.length && String(first.camera)===String(last.camera);
  if (!last.scene.length || art(first,'')===art(last,'') || (first.scene.length&&!paired))
    return '<img src="assets/apartment-sim/workstation.webp" alt="">';
  function picture(frame,label,color) {
    const [x,y,w,h]=frame.camera;
    const box=[x-w/2,-y-h/2,w,h].join(' ');
    const cuts=frame===first?frames.filter(f=>f.cut).map(f=>shape(f.cut,'#ffaf66',3)).join(''):'';
    return '<div>'+label+'<svg direction="ltr" viewBox="'+box+'" aria-hidden="true">'+art(frame,color)+cuts+'</svg></div>';
  }
  return '<div class="cmd-pictures">'+(paired?picture(first,'לפני','#e3edf7'):'')+picture(last,last.coordinateGuide?'אותה התחלה, שני יעדים':paired?'אחרי':'התוצאה','#83f7cd')+'</div>';
}

function duration(frames) {
  const seconds = Math.floor(frames.reduce((t,f) => t + stepLength(f), 0) / 1000);
  return Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const glyph = (id, cls) => `<svg class="dia ${cls}" aria-hidden="true" focusable="false"><use href="#${esc(id)}"/></svg>`;
const title = c => `<bdi dir="ltr">${esc(c.name)}</bdi> · ${esc(c.he)}`;

// Share the same tool drawings as the lessons. A symbol used in both appears only once.
export {axesReading} from './axes-lab.mjs?v=build5';
export const axesSymbol = `<symbol id="tool-axes" viewBox="0 0 32 32"><g fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path stroke="#cf553f" d="M12 20l16 7m-6 1 6-1-3-5"/><path stroke="#159569" d="M12 20 3 26m1-6-1 6 6 1"/><path stroke="#378dde" d="M12 20V3m-4 5 4-5 4 5"/></g></symbol>`;
const extraSymbols = basicSymbols + classSymbols + workshopIcons + `
  ${axesSymbol}
  <symbol id="tool-layout" viewBox="0 0 32 32"><path class="cad-glyph-stroke" d="M2 5h28v22H2zM6 9h20v11H6zM17 23h10"/></symbol>
  <symbol id="tool-print" viewBox="0 0 32 32"><path class="cad-glyph-stroke" d="M8 12V3h16v9M8 23H3V12h26v11h-5M8 18h16v11H8zM24 15h1"/></symbol>`;
let symbols;
function readSymbols() {
  symbols ??= Promise.all([3,2].map(async n => {
    const response = await fetch('content/technical-drawing/lesson-0'+n+'.html');
    if (!response.ok) return [];
    return [...new DOMParser().parseFromString(await response.text(), 'text/html').querySelectorAll('symbol[id]')];
  })).then(lists => {
    const defs = new Map();
    for (const node of lists.flat()) if (!defs.has(node.id)) defs.set(node.id,node.outerHTML);
    return '<svg class="dia cad-symbols" width="0" height="0" aria-hidden="true"><defs>'+[...defs.values()].join('')+extraSymbols+'</defs></svg>';
  }).catch(() => '');
  return symbols;
}

const course = {href:'#/technical-drawing'};
const courseLink = '<a class="bank-parent" href="'+course.href+'">שרטוט טכני וסכמתי</a>';
const LEARNED = 'autocad-learned';
let sessionMarks;
function learned() {
  if (globalThis.studyState) return new Set(studyState.get(LEARNED) || []);
  if (sessionMarks) return sessionMarks;
  try { return new Set(JSON.parse(localStorage.getItem(LEARNED)) || []); } catch { return new Set(); }
}
function markLearned(id, on) {
  const all = learned();
  if (on) all.add(id); else all.delete(id);
  if (globalThis.studyState) { studyState.set(LEARNED,[...all]); return; }
  try { localStorage.setItem(LEARNED, JSON.stringify([...all])); }
  catch { sessionMarks = all; }
}

// Each group is its own native disclosure. A search opens only matching groups.
let lastFilter={text:'',lesson:''};
function setupFilters(page, norm, drawingCourse) {
  const input = page.querySelector('.cmd-filter input');
  const clear = page.querySelector('.cmd-filter button');
  const status = page.querySelector('.cmd-results');
  const sections = [...page.querySelectorAll('.cmd-group')];
  const lesson=page.querySelector('.cmd-lesson-filter');
  const byId=new Map(commands.map(c=>[c.id,lessonNumbers(c)]));
  const best=page.querySelector('.cmd-best');
  const actions = page.querySelector('.cmd-count');
  const guide = actions.querySelector('.cmd-guide');
  input.value=lastFilter.text;
  lesson.value=lastFilter.lesson;
  function apply() {
    lastFilter={text:input.value,lesson:lesson.value};
    const query = norm(input.value);
    const guideMatch = guide && globalThis.studySearch?.matchesExamGuide?.(input.value, drawingCourse);
    if (guideMatch) status.after(guide);
    else if (guide && !actions.contains(guide)) actions.prepend(guide);
    const matches = new Set(searchCommands(norm, input.value, true).map(([id]) => id));
    let count = 0;
    for (const section of sections) {
      for (const card of section.querySelectorAll('.cmd-card')) {
        card.hidden = (!!query && !matches.has(card.dataset.command)) ||
          (!!lesson.value && !byId.get(card.dataset.command).includes(lesson.value));
        if (!card.hidden) count++;
      }
      section.hidden = !section.querySelector('.cmd-card:not([hidden])');
      section.open = !!(query||lesson.value) && !section.hidden;
    }
    const first=[...matches].find(id=>!lesson.value||byId.get(id).includes(lesson.value));
    best.hidden=!query||count<2||!first;
    if(!best.hidden){
      const c=commands.find(c=>c.id===first);
      best.href=root+'/'+first;
      best.textContent='התאמה ראשונה · '+c.name+' · '+c.he;
    }
    clear.hidden = !input.value && !lesson.value;
    status.textContent = !query && !lesson.value ? '' : count ? `מספר הפעולות שנמצאו · ${count}`
      : guideMatch ? ''
      : 'לא נמצאה פעולה מתאימה. נסו שם קצר יותר או נקו את החיפוש כדי לראות את כל הקבוצות.';
  }
  lesson.addEventListener('change',apply);
  input.addEventListener('input', apply);
  clear.addEventListener('click', () => { input.value = ''; lesson.value = ''; apply(); input.focus(); });
  apply();
}

export function examGuideLink(guide, href = guide?.file) {
  if (!guide) return '';
  const title = esc(guide.title);
  return `<span class="cmd-guide" role="group" aria-label="${title}">
    <strong>${title}</strong>
    <span class="cmd-guide-actions">
      <a class="btn ghost" href="${esc(href)}" type="application/pdf" aria-label="צפייה והדפסה של ${title}">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>צפייה</a>
      <a class="btn" href="${esc(href)}" type="application/pdf" download="${esc(guide.downloadName)}" aria-label="הורדת ${title} כקובץ PDF">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>הורדת <bdi>PDF</bdi></a>
    </span>
  </span>`;
}

function indexPage(defs, norm, drawingCourse) {
  const done = learned();
  const count = commands.filter(c => done.has(c.id)).length;
  const next = commands.find(c => !done.has(c.id));
  const sections = groups.map(group => ({...group, list: commands.filter(c => c.group === group.id)}))
    .filter(group => group.list.length);
  return {
    title: heading, back: {href: course.href, label: 'חזרה לשיעורי השרטוט'},
    html: `${defs}<article class="cmd-index"><header class="page-head">${courseLink}<h1 tabindex="-1">${heading}</h1>
      <p>אפשר לחפש גם לפי מה שרוצים לעשות, למשל ״איך מאריכים חלון״. בכל פעולה אפשר לבחור צעד בהדמיה ולבדוק את עצמכם.</p>
      <div class="cmd-count">
        ${examGuideLink(drawingCourse?.examGuide)}
        ${next ? `<a class="btn cmd-resume" href="${root}/${next.id}">${count ? 'להמשך התרגול' : 'מתחילים כאן'} · <bdi>${title(next)}</bdi></a>`
          : '<strong>תרגלתם את כל הפעולות! אפשר לבחור כל פעולה לחזרה.</strong>'}
        <span class="chip ok">${count ? "תרגלתי "+count+" מתוך "+commands.length : commands.length+" פעולות"}</span>
      </div></header>
      <div class="cmd-filter" role="search" aria-label="חיפוש בפקודות">
        <input type="search" placeholder="פעולה, קיצור או שאלה בעברית" aria-label="שם פעולה או קיצור" autocomplete="off" spellcheck="false">
        <button type="button" class="btn ghost" hidden>ניקוי</button>
      </div><label class="cmd-by-lesson">חומר קשור לשיעור <select class="cmd-lesson-filter"><option value="">כל הפעולות</option>${[1,2,3,4].map(n=>'<option value="'+n+'">שיעור '+n+'</option>').join('')}</select></label><p class="small muted cmd-results" role="status"></p><a hidden class="cmd-best"></a>
      ${sections.map(group => `<details class="cmd-group" data-group="${esc(group.id)}">
          <summary><strong>${esc(group.title)}${group.ribbon ? ` · <bdi dir="ltr">${esc(group.ribbon)}</bdi>` : ''}</strong>
            <span class="cmd-toggle"><span class="cmd-expand">פתיחה</span><span class="cmd-collapse">סגירה</span><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></summary>
          <p class="small muted">${esc(group.lead)}</p>
          <div class="cmd-list">${group.list.map(c => `<a class="card cmd-card" data-command="${c.id}" href="${root}/${c.id}">
            ${glyph(c.icon, 'cmd-card-icon')}
            <span class="cmd-card-text"><strong>${title(c)}</strong><span class="small muted">${c.supplement?"תרגול משלים · ":""}${esc(c.does.split('. ')[0].replace(/\.$/, ''))}.</span></span>
            ${done.has(c.id) ? '<span class="chip ok cmd-done">✓ תרגלתי</span>' : ''}</a>`).join('')}</div></details>`).join('')}</article>`,
    setup(page) { setupFilters(page, norm, drawingCourse); }
  };
}

const saving = ['save','save-as'];
function saveChoices(current) {
  return `<section class="save-comparison" aria-label="שתי הדמיות שמירה">
    <p>בשתי ההדמיות פתחנו את <bdi>Plan.dwg</bdi> משולחן העבודה והוספנו מחיצה. מה יישמר בכל מקרה?</p>
    <div class="save-pair">${saving.map(id=>{
      const c=commands.find(item=>item.id===id);
      return `<div class="save-choice"><a class="cmd-launch" data-apartment-player aria-haspopup="dialog"
        aria-label="הדמיה של ${esc(c.name)} · ${esc(c.he)}" href="assets/apartment-sim/index.html?command=${id}&amp;v=save-pair1">
        <span class="save-label">${glyph(c.icon,'save-icon')}<bdi>${esc(c.name)}</bdi></span>
        <strong>${id==='save'?'מעדכנים את המקור':'שומרים עותק בשם חדש'}</strong>
        <span class="save-files">${filePictures(id)}</span>
        <span class="save-play">▶ הפעלה · <bdi>${duration(recording(id).frames)}</bdi></span></a>
        ${current===id?'<strong>השלבים בהמשך הדף</strong>':`<a href="${root}/${id}">לשלבים של <bdi>${esc(c.name)}</bdi></a>`}</div>`;
    }).join('')}</div>
    <p class="small">בשמירה הראשונה של שרטוט חדש, שני הכפתורים פותחים חלון לבחירת שם ותיקייה.</p>
  </section>`;
}

function commandHtml(c, defs) {
  const clip=recording(c.id),{frames}=clip,learn=learning(c,commands,clip);
  const at = commands.indexOf(c), next = commands[at + 1], prev = commands[at - 1];
  const group = groups.find(g => g.id === c.group);
  // Different exercises can share a toolbar name (for example, several variants of Fillet).
  const navName = item => item.id==='axes' ? esc(item.he) : commands.some(other => other !== item && other.name === item.name)
    ? esc(item.he) : `<bdi dir="ltr">${esc(item.name)}</bdi>`;
  const list = items => `<ul>${items.map(item => `<li>${esc(item).replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>')}</li>`).join('')}</ul>`;
  const steps = `<section class="card cmd-section" aria-labelledby="steps-${c.id}"><h2 id="steps-${c.id}">${saving.includes(c.id)?'<bdi>'+esc(c.name)+'</bdi> · ':''}${c.id==='axes'?'הצבת חלון חדש בקיר אנכי':'שלב אחרי שלב'}</h2>
        <ol class="cmd-steps">${c.steps.map(([ask, answer]) => `<li>${ask ? `<code class="cmd-ask" dir="ltr">${esc(ask)}</code>` : ''}<p>${esc(answer)}</p></li>`).join('')}</ol></section>`;
  const launch = saving.includes(c.id)?saveChoices(c.id):`<a class="simulation-launch cmd-launch" data-apartment-player aria-label="הדמיה של ${esc(c.name)} · ${esc(c.he)}" aria-haspopup="dialog" href="assets/apartment-sim/index.html?command=${c.id}&amp;v=class4">
      ${preview(frames)}<span>צפייה בהדמיה · <bdi dir="ltr">${duration(frames)}</bdi></span><span class="simulation-play" aria-hidden="true">▶</span></a>`;
  return `${defs}<article class="cmd-page">
    <header class="page-head cmd-head"><nav aria-label="מיקום באתר">${courseLink} / <a class="bank-parent" href="${root}">${heading}</a></nav>
      <h1 tabindex="-1">${glyph(c.icon, 'cmd-head-icon')}<span>${title(c)}</span></h1>
      <p class="cmd-does">${esc(c.does)}</p>${learn.note}
      <p class="cmd-where"><span class="chip"><bdi>${esc(c.path)}</bdi></span>
        ${c.showShortcut===false?'':`<span class="chip"><kbd><bdi>${esc(c.keys)}</bdi></kbd>${c.direct ? '' : ' ואז <kbd>Enter</kbd>'}</span>`}
        <span class="chip">${esc(group.title)}</span></p>
    </header>
    ${c.id==='insert-scale'?'<p><a href="#/autocad/axes">איך מאריכים חלון בלי לשנות את העובי?</a></p>':''}
    ${c.id==='axes'
      ? axesLab()+'<details class="ax-placement"><summary>הצבת חלון חדש בקיר אנכי · הדמיה ושלבים</summary>'+launch+steps+'</details>'
      : launch}
    ${learn.jump}${learn.demos}
    <div class="cmd-body">
      ${c.id==='axes'?'':steps}
      <section class="card cmd-section cmd-practice" aria-labelledby="practice-${c.id}"><h2 id="practice-${c.id}">נסו לבד ב־AutoCAD</h2><p>${esc(c.practice)}</p>${learn.check}
        <div class="cmd-learn"><button type="button" class="btn" data-learned="${c.id}" aria-pressed="false">תרגלתי</button>
        <span class="small muted" data-save-note>הסימון נשמר בדפדפן הזה.</span></div></section>
      <details class="card cmd-section"><summary>כדאי לדעת</summary>${list(c.tips)}</details>
      <details class="card cmd-section"><summary>כשמשהו לא מצליח</summary>${list(c.trouble)}</details>
      ${c.sources?.length ? `<details class="card cmd-section"><summary>מקור מקצועי</summary><ul>${c.sources.map(([url,label])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a></li>`).join('')}</ul></details>` : ''}
      <details class="card cmd-section"><summary>${c.group==='extra'||c.supplement?'חומר קשור בשיעורים':'איפה תרגלנו בשיעורים?'}</summary>
        <ul class="cmd-lessons">${c.lessons.map(([href, label]) => `<li><a href="#/${esc(href)}">${esc(label)}</a></li>`).join('')}</ul></details>
    </div>
    ${learn.more}
    <nav class="cmd-nav" aria-label="פקודות סמוכות">
      ${prev ? `<a class="btn ghost" href="${root}/${prev.id}">הקודמת · ${navName(prev)}</a>` : '<span></span>'}
      ${next ? `<a class="btn" href="${root}/${next.id}">הבאה · ${navName(next)}</a>` : `<a class="btn" href="${root}">לכל הפקודות</a>`}
    </nav></article>`;
}

// Keep the original public addresses even though the folder belongs to the drawing course.
export async function commandPage(parts, norm = text => text.trim().toLowerCase(), drawingCourse) {
  if (parts.length > 1) return null;
  const defs = await readSymbols();
  if (!parts.length) return indexPage(defs, norm, drawingCourse);
  const command = commands.find(c => c.id === parts[0]);
  if (!command) return null;
  return {
    title: `${command.name} · ${command.he}`, back: {href: root, label: 'חזרה לפקודות'},
    html: commandHtml(command, defs),
    setup(page) {
      if(command.id==='axes')mountAxesLab(page);
      const button = page.querySelector('[data-learned]');
      const show = () => {
        const on = learned().has(command.id);
        button.setAttribute('aria-pressed', String(on));
        button.textContent = on ? '✓ תרגלתי' : 'סימון ״תרגלתי״';
        button.classList.toggle('ghost', !on);
        if (sessionMarks) page.querySelector('[data-save-note]').textContent = 'הדפדפן מאפשר לשמור את הסימון רק עד רענון הדף.';
      };
      button.addEventListener('click', () => { markLearned(command.id, !learned().has(command.id)); show(); });
      show();
    }
  };
}

export function searchCommands(norm, raw, includeInitials = false) {
  // Match ordinary verbs before folding final Hebrew letters for keyword search.
  const action = raw.trim().toLowerCase().replace(/[?!.؟]+$/g, '').replace(/\s+/g, ' ')
    .replace(/^(?:איך|כיצד) (?:אני )?/, '').replace(/ ב?(?:אוטוקאד|אוטוקד|autocad)$/, '');
  const phrases = [
    ['trim', /^(?:לחתוך|חותכים|חיתוך|לקצר)(?: את)? ה?(?:קו|קווים|קטע)$/],
    ['line', /^(?:לצייר|לשרטט|מציירים|משרטטים) קו$/],
    ['move', /^(?:להזיז|מזיזים|להעביר|מעבירים)(?: את)? ה?(?:קו|ציור|שרטוט|צורה|אובייקט)$/],
    ['copy', /^(?:להעתיק|מעתיקים|לשכפל|משכפלים)(?: את)? ה?(?:קו|ציור|שרטוט|צורה|אובייקט)$/]
  ];
  const verbs={
    'מאריכים':'להאריך','מקצרים':'לקצר','מסובבים':'לסובב','מצמידים':'להצמיד','מיישרים':'ליישר',
    'מזיזים':'להזיז','משכפלים':'לשכפל','מעתיקים':'להעתיק','מעגלים':'לעגל','מגדילים':'להגדיל',
    'מקטינים':'להקטין','מכניסים':'להכניס','מציבים':'להציב','משנים':'לשנות','מפרקים':'לפרק',
    'חותכים':'לחתוך','מסמנים':'לסמן','בוחרים':'בחירה','מוחקים':'למחוק','מודדים':'למדוד',
    'מוסיפים':'להוסיף','מציירים':'לצייר','משרטטים':'לשרטט','מדפיסים':'להדפיס','שומרים':'לשמור',
    'פותחים':'לפתוח','כותבים':'לכתוב','מחזירים':'להחזיר','יוצרים':'ליצור','מחברים':'לחבר',
    'מאריך':'להאריך','מקצר':'לקצר','מסובב':'לסובב','מזיז':'להזיז','מעתיק':'להעתיק','מיישר':'ליישר',
    'מותחים':'מתיחה','מוציאים':'להוציא','מוציא':'להוציא','מסירים':'להוציא','מסיר':'להוציא',
    'מבטלים':'לבטל','מבטל':'לבטל','מפרק':'לפרק','מגדיל':'להגדיל','מקטין':'להקטין','מצמיד':'להצמיד'
  };
  const plain=action.replace(/^(?:אפשר |צריך |אני רוצה |אני צריך |רוצים )/,'').split(' ')
    .filter(w=>!['את','של','לי','אפשר'].includes(w)).map(w=>verbs[w]||w).join(' ');
  const query=phrases.find(([,pattern])=>pattern.test(action))?.[0]||norm(plain);
  const literal=norm(raw);
  if(!literal)return [];
  const terms=query.split(' ').filter(Boolean);
  const contains=(names,t)=>names.some(n=>n.includes(t)||(t.length>3&&/^[הבל]/.test(t)&&n.includes(t.slice(1))));
  const results=[];
  for(const c of commands){
    const names=[c.name,c.he,c.keys,...(c.aliases||[])].map(norm);
    const hints=practice.get(c.id).terms.map(norm);
    const cases=(examples.get(c.id)||[]).map(e=>norm(e.label));
    const score=names.includes(literal)?6:names.includes(query)?5:hints.includes(query)?4:
      (!terms.length||(!includeInitials&&query.length<2))?0:
      terms.every(t=>contains(names,t))?3:terms.every(t=>contains([...names,...hints],t))?2:
      terms.every(t=>contains([...names,...hints,...cases],t))?1:0;
    if(score)results.push({score,id:c.id,title:c.name+' · '+c.he});
  }
  return results.sort((a,b)=>b.score-a.score).map(c=>[c.id,c.title]);
}
