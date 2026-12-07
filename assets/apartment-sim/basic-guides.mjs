// Short practice sessions based on the controls and snap exercises in the first three lessons.
import {dynamicInputGlyph} from './dynamic-input-icon.mjs';
import {dynamicInputExample} from './dynamic-input-example.mjs';
import {disk,diskPencil,original,copy} from './save-example.mjs';
const paths = {
  new: 'M7 2h12l6 6v22H7z M19 2v7h6 M11 19h10m-5-5v10',
  zoom: 'M22 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M20 20l9 9 M9 13h8m-4-4v8',
  prompt: 'M2 6h28v21H2z M7 12l5 5-5 5 M15 22h9',
  enter: 'M2 5h28v22H2z M23 11v7H9m5-5-5 5 5 5',
  grid: 'M4 4h24v24H4z M12 4v24m8-24v24 M4 12h24M4 20h24',
  geometric: 'M3 5h26v22H3z M16 10v12M10 16h12M12 12l8 8M12 20l8-8',
  between: 'M6 26 26 6 M3 23h6v6H3z M23 3h6v6h-6z M16 10l6 10H10z',
  from: 'M3 8h6v6H3z M9 11h4m3 0h3m3 0h5m-4-4 4 4-4 4 M27 17v12',
  select: 'M3 4h23v16H3z M15 13l3 15 3-5 6 6 2-2-6-6 5-2z'
};
export const basicSymbols = Object.entries(paths).map(([id, d]) =>
  `<symbol id="basic-${id}" viewBox="0 0 32 32"><path class="cad-glyph-stroke" d="${d}" stroke-linejoin="round" stroke-linecap="round"/></symbol>`).join('')
  + `<symbol id="basic-save" viewBox="0 0 28 28">${disk}</symbol><symbol id="basic-save-as" viewBox="0 0 28 28">${diskPencil}</symbol>`
  + `<symbol id="basic-dynamic" viewBox="0 0 24 24">${dynamicInputGlyph}</symbol>`;

const lesson = (n, id, text) => ['technical-drawing/' + n + '/' + id, 'שיעור ' + n + ' · ' + text];
const keysLesson = lesson(1, 'keys', 'מקשי עבודה');
const controlsLesson = lesson(2, 'status-bar', 'שורת המצב');
const snapsLesson = lesson(2, 'snaps', 'סימני ההצמדה');
const saveLesson = lesson(2, 'saving', 'שמירה ושמירה בשם');
const setupLesson = lesson(2, 'setup', 'סביבת העבודה');
const actionsLesson = lesson(2, 'enter-esc', 'Enter, Esc והעכבר');
const snapExample = lesson(1, 'osnap', 'ריבוע, מעוין ומעגל');
const circle = (c, r) => ({type: 'circle', c, r, color: 'wall'});
const panel = (title, rows, active) => ({panel: {title, rows, active}, target: 'panel', mouse: 'left'});
const status = (statusId, keys) => ({target: 'status', statusId, keys});
const arrow = statusId => ({target: 'status', statusId, statusArrow: true, mouse: 'left'});
const hover = (point, snap, extra = {}) => ({point, snap, mouse: 'move', ...extra});
const next = 'Specify next point or [Undo]:';
const first = 'Specify first point:';
const radius = 'Specify radius of circle or [Diameter]:';
const lineTool = r => r.pick('Line', 'Draw', 'מתחילים קו.', first);
const circleTool = r => r.pick('Circle', 'Draw', 'בוחרים בשיטת Center, Radius.', 'Specify center point for circle:');
function finishCircle(r, c, size) {
  r.type(size, 'מקלידים רדיוס ' + size, 'המרכז כבר נקבע. המספר קובע את המרחק ממנו עד שפת המעגל.', () => {
    Object.assign(r.state, {tool: '', prompt: 'Command:'});
    const id = r.put(circle(c, size));
    return {title: 'לוחצים Enter ובודקים את המרכז', note: 'נוצר מעגל ברדיוס ' + size + ' סביב הנקודה שבחרנו.', extra: {recent: [id]}};
  }, {point: [c[0] + size, c[1]], preview: [circle(c, size)]});
}
function drawLength(r, line, a, b, length, direction, extra = {}) {
  r.type(length, 'מכוונים ' + direction + ' ומקלידים ' + length,
    'מזיזים את העכבר בלי ללחוץ. הסמן קובע את הכיוון והמספר קובע את האורך.', () => {
      const id = r.put(line(a, b));
      return {title: 'מאשרים ב־Enter', note: 'נוצר קטע באורך ' + length + '. אפשר להמשיך מהקצה שלו.', extra: {recent: [id], dynamicText: ''}};
    }, {point: b, guide: line(a, b), ...extra});
}
function temporary(r, name, detail) {
  r.frame('פותחים את תפריט ההצמדה', 'בזמן שהפקודה מבקשת נקודה, מחזיקים Shift ולוחצים בלחצן הימני בשטח השרטוט.',
    {popup: 'from', keys: 'Shift', mouse: 'right', point: [25, 30]});
  r.frame('בוחרים ' + name, detail, {popup: 'from', choice: name, mouse: 'left'});
}

export function basicGuides({builder, line, rectangle, view}) {
  const cards = [];
  const camera = view(60, 40, 215);
  const frame = () => rectangle([0, 10], [120, 70]);
  function add(meta, play) {
    const make = () => {
      const r = builder(meta.name + ' · ' + meta.he, meta.id, camera);
      play(r);
      return r;
    };
    cards.push({group: 'basics', direct: true, ...meta, make});
  }

  add({
    id:'first-line', group:'foundations', name:'היכרות עם המסך', he:'קו ראשון',
    icon:'cad-line', keys:'first-line', showShortcut:false, path:'Home › Draw › Line',
    aliases:['מושגי יסוד','הבנת התוכנה','פעם ראשונה','איפה מתחילים','הכרת המסך','הקו הראשון שלי','מתחילים','סביבת העבודה'],
    does:'נכיר את המסך דרך ציור של קו אחד. אפשר להתחיל בצפייה בלבד, גם בלי לפתוח את התוכנה.',
    steps:[
      [null,'למעלה, בלשונית Home, לוחצים על הסמל של הקו האלכסוני. מתחתיו כתוב Line.'],
      [null,'בשטח השרטוט לוחצים פעם אחת בלחצן השמאלי. כאן הקו מתחיל. משחררים ומזיזים את העכבר.'],
      [null,'לוחצים שוב במקום שבו הקו ייגמר. האורך והכיוון לא חשובים כרגע.'],
      [null,'לוחצים Enter במקלדת כדי לסיים. נשאר קו אחד על המסך.']
    ],
    practice:'בשרטוט ריק נסו לצייר קו אחד. הזיזו את העכבר אחרי שסיימתם. אם הקו נשאר במקום, הצלחתם.',
    tips:['בתחתית המסך נמצאת שורת הפקודות. היא אומרת מה לעשות עכשיו.','Specify first point מבקש לבחור את נקודת ההתחלה.','Specify next point מבקש לבחור את הנקודה הבאה. אם כבר ציירתם את הקו שרציתם, אפשר לסיים ב־Enter.'],
    trouble:['עוד קו זז עם העכבר? התוכנה מחכה להמשך. לחצו פעם אחת על Enter.','לחצתם בטעות על כלי אחר? לחצו Esc כדי לצאת ממנו, ואז בחרו שוב Line.'],
    sources:[['https://help.autodesk.com/cloudhelp/2022/ENU/AutoCAD-Core/files/GUID-E8C1190C-A26C-484C-ADDD-DDF81666F69F.htm','Autodesk · Line']],
    lessons:[lesson(1,'new-drawing','פתיחת שרטוט ריק'),lesson(1,'ex-plus','המשך לקו באורך מדויק'),actionsLesson]
  }, r=>{
    const a=[4,12], b=[112,63], segment=line(a,b);
    r.frame('נתחיל בקו אחד','תסתכלו על המסך. למעלה יש כפתורים, ובשטח הגדול שבאמצע מציירים.');
    r.pick('Line','Draw','הסמל נראה כמו קו אלכסוני.',first);
    r.frame('איפה כתוב מה לעשות עכשיו?', 'בשורה למטה כתוב Specify first point. התוכנה שואלת איפה הקו מתחיל.',{target:'prompt',mouse:'move'});
    r.state.prompt=next;
    r.click(a,'לוחצים פעם אחת בשרטוט','זו נקודת ההתחלה. עכשיו משחררים את הלחצן השמאלי.');
    r.frame('מזיזים את העכבר בלי ללחוץ','קצה הקו זז עם העכבר. למטה כתוב Specify next point. עכשיו בוחרים איפה הקו ייגמר.',{point:b,mouse:'move',preview:[segment]});
    const id=r.put(segment);
    r.click(b,'לוחצים שוב','הקו הראשון מוכן. התוכנה מחכה לעוד נקודה כי אפשר להמשיך לצייר.',{recent:[id]});
    r.end('Enter','מסיימים בלחיצה על Enter','נשאר קו אחד. אפשר להזיז את העכבר בלי להמשיך את הקו.',{recent:[id],point:b});
  });

  add({
    id: 'new', name: 'New', he: 'פתיחת שרטוט מטרי', icon: 'basic-new', keys: 'Ctrl+N', path: 'A › New › Drawing',
    aliases: ['Metric', 'Select template', 'Open with no Template', 'קובץ חדש', 'תבנית'],
    does: 'פותחים דף ריק לתרגיל ובוחרים את האפשרות המטרית של הכיתה.',
    steps: [[null, 'לוחצים על A בפינה השמאלית העליונה. מעבירים את העכבר אל New ולוחצים על Drawing שמופיע מימין.'],
      ['Select template', 'גם אם כבר מסומן קובץ כמו acadiso, לוחצים על החץ הקטן מימין ל־Open בתחתית החלון.'],
      ['Open with no Template - Metric', 'בוחרים באפשרות המטרית. נפתחת לשונית חדשה. עובדים ב־Model.']],
    tips: ['בתחילת התרגיל מחליטים מה מייצגת יחידה אחת. למשל, אם עובדים בס״מ, מקלידים 90 לדלת ברוחב 90 ס״מ.'],
    trouble: ['נפתח קובץ ישן? Open פותח קובץ קיים. כדי להתחיל מחדש חזרו לתפריט A ובחרו New.'],
    practice: 'פתחו שרטוט מטרי ריק ובדקו שנוספה לשונית עם שם זמני כמו Drawing2.', lessons: [lesson(1, 'new-drawing', 'האפשרות המטרית')]
  }, r => {
    r.frame('פותחים שרטוט לתרגיל חדש', 'אפשר להשאיר את השרטוט הקודם פתוח. נקבל לשונית נוספת.');
    r.frame('לוחצים על האות A', 'הכפתור האדום נמצא בפינה השמאלית העליונה.', {tool: 'Application', target: 'tool', mouse: 'left'});
    r.frame('מצביעים על New', 'מזיזים את העכבר אל השורה הראשונה משמאל וממתינים רגע. מימין יופיעו שתי אפשרויות.',
      {newDrawing: 'application', mouse: 'move'});
    r.frame('לוחצים על Drawing', 'בצד ימין בוחרים באפשרות העליונה, מעל Sheet Set. ייפתח חלון בחירת התבנית.',
      {newDrawing: 'drawing', mouse: 'left'});
    r.frame('לוחצים על החץ הקטן ליד Open', 'בחלון Select template יורדים לפינה הימנית התחתונה. גם אם מסומן acadiso, לוחצים ישירות על המשולש שמימין ל־Open.',
      {newDrawing: 'arrow', mouse: 'left'});
    r.frame('בוחרים בשורה האחרונה', 'בתפריט שנפתח מתחת לכפתור לוחצים על Open with no Template - Metric. זו השורה שמתחת ל־Imperial.',
      {newDrawing: 'metric', mouse: 'left'});
    r.frame('מוכנים לשרטט ב־Model', 'נפתח שרטוט ריק. השם זמני עד לשמירה הראשונה. המספר בשם עשוי להשתנות.', {documentName: 'Drawing2'});
  });

  const firstSave = 'בשרטוט חדש שעוד לא שמרתם, גם הדיסקט הרגיל פותח חלון לבחירת שם ותיקייה.';
  function startPlan(r) {
    Object.assign(r.state, {documentName:original, savedState:'before'});
    r.put(frame());
    r.frame('מתחילים משרטוט שכבר שמרנו', 'בשולחן העבודה שמור Plan.dwg. יש בו חדר אחד בלי מחיצה.');
    const divider = r.put(line([60,10],[60,70]));
    r.state.modified = true;
    r.frame('הוספנו מחיצה באמצע החדר', 'המחיצה כבר מופיעה בשרטוט הפתוח. בקובץ שבשולחן העבודה עדיין אין מחיצה. הכוכבית ליד השם מסמנת שיש שינוי שטרם נשמר.', {recent:[divider]});
  }
  add({
    id:'save', name:'Save', he:'שמירה באותו קובץ', icon:'basic-save', keys:'Ctrl+S', showShortcut:false, path:'Quick Access › Save',
    aliases:['DWG','שמירה','דיסקט רגיל','עדכון קובץ','QSAVE'],
    does:'הדיסקט הרגיל שומר את השינויים באותו שם ובאותה תיקייה.',
    steps:[[null,'פתחנו משולחן העבודה את Plan.dwg והוספנו מחיצה. ליד השם בלשונית מופיעה כוכבית.'],
      ['Save','לוחצים פעם אחת על הדיסקט הרגיל למעלה משמאל, ליד התיקייה הפתוחה.'],
      [null,'הכוכבית נעלמת. בשולחן העבודה נשאר שרטוט אחד בשם Plan.dwg והוא כולל את המחיצה.']],
    tips:[firstSave,'כדי לשמור גם את הגרסה הקודמת, בוחרים מראש בדיסקט עם העיפרון ונותנים שם חדש.'],
    trouble:['אם לא נפתח חלון, זו ההתנהגות הרגילה כשלקובץ כבר יש שם ומיקום. בדקו שהכוכבית נעלמה.'],
    practice:'שמרו שרטוט לתרגול בשולחן העבודה. הוסיפו קו ולחצו על הדיסקט הרגיל. סגרו את השרטוט ופתחו אותו שוב מאותו מקום. הקו אמור להופיע.',
    lessons:[saveLesson]
  }, r => {
    startPlan(r);
    r.frame('לוחצים על הדיסקט הרגיל', 'בסרגל העליון משמאל לוחצים על Save, מימין לתיקייה הפתוחה.', {tool:'Save',target:'tool',mouse:'left'});
    Object.assign(r.state,{modified:false,savedState:'save'});
    r.frame('הכוכבית נעלמה', 'השמירה הסתיימה בלי חלון נוסף. ממשיכים לעבוד על Plan.dwg.', {target:'document',mouse:'move'});
    r.frame('איפה נשמרה המחיצה?', 'בשולחן העבודה, בתוך Plan.dwg. אם נפתח אותו מחר, נראה את המחיצה. נשאר קובץ שרטוט אחד.');
  });

  add({
    id:'save-as', name:'Save As', he:'שמירה בשם חדש', icon:'basic-save-as', keys:'Ctrl+Shift+S', showShortcut:false, path:'Quick Access › Save As',
    aliases:['DWG','שמירה בשם','Save Drawing As','דיסקט עם עיפרון','דיסק עם עיפרון','עותק','SAVEAS','שמירה ראשונה'],
    does:'הדיסקט עם העיפרון מאפשר לבחור שם ותיקייה. כשנותנים שם חדש, גם הקובץ המקורי נשאר.',
    steps:[[null,'פתחנו משולחן העבודה את Plan.dwg והוספנו מחיצה. רוצים לשמור גם את השרטוט בלי המחיצה.'],
      ['Save As','לוחצים למעלה משמאל על הדיסקט עם העיפרון, מימין לדיסקט הרגיל.'],
      ['Save in','בוחרים איפה לשמור. בדוגמה בוחרים בשולחן העבודה.'],
      ['File name','לוחצים בשדה השם, מסמנים את כולו בעזרת Ctrl+A ומקלידים Plan2. משאירים את סוג הקובץ DWG.'],
      ['Save','לוחצים על כפתור השמירה בחלון. ממשיכים לעבוד על Plan2.dwg עם המחיצה. הקובץ Plan.dwg נשאר בלי המחיצה.']],
    tips:[firstSave,'אפשר גם לשמור באותו שם בתיקייה אחרת. כדי לשמור על טמפלט, תנו לעותק שם חדש לפני שתתחילו לערוך.'],
    trouble:['אם מופיעה בקשה להחליף קובץ קיים, בחרו No וחזרו לשדה השם. הקלידו שם פנוי כדי לשמור על שני הקבצים.'],
    practice:'פתחו שרטוט לתרגול, הוסיפו קו ושמרו בשם חדש בעזרת הדיסקט עם העיפרון. פתחו את שני הקבצים. רק בעותק החדש אמור להופיע הקו.',
    lessons:[saveLesson]
  }, r => {
    startPlan(r);
    r.frame('לוחצים על הדיסקט עם העיפרון', 'בסרגל העליון משמאל לוחצים על Save As, מימין לדיסקט הרגיל.', {tool:'Save As',target:'tool',mouse:'left'});
    const filename=original+'.dwg';
    r.frame('בוחרים את שולחן העבודה', 'בחלון Save Drawing As בוחרים Desktop משמאל. בודקים למעלה בשדה Save in שזו התיקייה הרצויה.', {saveDialog:'desktop',filename,mouse:'left'});
    r.frame('לוחצים בשדה File name', 'בתחתית החלון מופיע השם של השרטוט המקורי. נחליף אותו כדי לשמור את שתי הגרסאות.', {saveDialog:'name',filename,mouse:'left'});
    r.frame('מסמנים את השם הקיים', 'כשהסמן בתוך שדה השם, לוחצים Ctrl+A. כל השם נצבע בכחול.', {saveDialog:'select',filename,keys:'Ctrl+A'});
    r.frame('מקלידים Plan2', 'זה השם החדש. משאירים את סוג הקובץ DWG.', {saveDialog:'type',filename:copy,keys:copy});
    r.frame('לוחצים על Save בתוך החלון', 'בודקים שבחרנו שם חדש ולוחצים על הכפתור מימין לשדה השם.', {saveDialog:'confirm',filename:copy,mouse:'left'});
    Object.assign(r.state,{modified:false,savedState:'save-as',documentName:copy});
    r.frame('עכשיו עובדים על Plan2', 'שם הלשונית השתנה. מעכשיו הדיסקט הרגיל יעדכן את Plan2.dwg.', {target:'document',mouse:'move'});
    r.frame('בשולחן העבודה יש שני שרטוטים', 'המקור Plan.dwg נשאר בלי המחיצה. העותק החדש Plan2.dwg כולל את המחיצה.');
  });

  add({
    id: 'zoom-pan', name: 'Zoom / Pan', he: 'התקרבות והזזת התצוגה', icon: 'basic-zoom', keys: 'גלגלת העכבר', path: 'Model',
    aliases: ['זום', 'גלילה', 'Zoom Extents', 'השרטוט נעלם'],
    does: 'מתקרבים לפרט קטן ומזיזים את התצוגה כדי לפנות מקום לעבודה. כל המידות נשמרות.',
    steps: [[null, 'מניחים את הסמן על האזור שרוצים לראות. מסובבים את הגלגלת קדימה להתקרבות ואחורה להתרחקות.'],
      [null, 'כדי להזיז את התמונה מחזיקים את הגלגלת לחוצה, גוררים ומשחררים.'],
      [null, 'כדי לראות את גבולות השרטוט לוחצים פעמיים ברצף על הגלגלת.']],
    tips: ['אפשר להתקרב ולגרור גם תוך כדי שרטוט קו. אחרי שמשחררים את הגלגלת ממשיכים מאותה נקודה.'],
    trouble: ['הכול עדיין זעיר אחרי לחיצה כפולה? ייתכן שיש פריט מרוחק. הצביעו על הציור הרצוי והתקרבו בגלילה.'],
    practice: 'התקרבו לפינה של מלבן, הזיזו אותה למרכז המסך וחזרו לראות את כל המלבן בלחיצה כפולה.', lessons: [setupLesson, keysLesson]
  }, r => {
    r.put(frame()); r.put(circle([18, 52], 8));
    const p = [18, 52];
    r.frame('מחפשים את המעגל הקטן', 'נתקרב אליו ונזיז את התצוגה. המעגל יישאר באותו מקום בתוך המלבן.');
    r.frame('מצביעים על המעגל', 'מניחים את הסמן באזור שרוצים להגדיל. אין צורך לבחור את המעגל.', hover(p));
    r.frame('מסובבים קדימה', 'המעגל נראה גדול יותר. הרדיוס שלו בשרטוט נשאר זהה.', {point:p, mouse:'wheel-up', camera:view(34,47,82)});
    r.frame('מחזיקים את הגלגלת וגוררים ימינה', 'לוחצים על הגלגלת עצמה. גוררים ימינה עד שהמעגל במרכז ומשחררים.', {point:p, mouse:'middle', camera:view(18,52,82)});
    r.frame('מסובבים אחורה', 'רואים שוב חלק רחב יותר מהמלבן.', {point:p, mouse:'wheel-down', camera:view(18,52,160)});
    r.frame('לוחצים פעמיים על הגלגלת', 'כל השרטוט נכנס לתצוגה. המעגל עדיין באותה פינה.', {point:p, mouse:'double-middle', camera:view(60,40,152)});
  });

  add({
    id: 'selection', name: 'Window / Crossing', he: 'בחירת כמה פריטים', icon: 'basic-select', keys: 'שתי לחיצות שמאליות', path: 'Model',
    aliases: ['Select objects', 'בחירה', 'חלון ירוק', 'חלון כחול', 'Ctrl+A'],
    does: 'כיוון פתיחת חלון הבחירה קובע אם ייבחרו גם קווים שחוצים את המסגרת.',
    steps: [[null, 'לפריט אחד לוחצים עליו. לחלון בחירה לוחצים פעם אחת בשטח ריק ומשחררים.'],
      ['Window', 'מזיזים ימינה ולוחצים בפינה הנגדית. ייבחרו רק פריטים שנמצאים בשלמותם בפנים.'],
      ['Crossing', 'נסו בכיוון ההפוך. מימין לשמאל נבחרים גם פריטים שחוצים את המסגרת.'],
      ['Select objects:', 'בתוך פקודה אפשר להוסיף פריטים לבחירה. כשסיימתם לבחור לוחצים Enter כדי להתקדם.']],
    tips: ['Esc מנקה בחירה רגילה. Ctrl+A בוחר את כל הפריטים שניתנים לבחירה במרחב הפעיל, גם מחוץ לתצוגה.'],
    trouble: ['נוצר קו בחירה חופשי? לחצו Esc. הפעם שחררו את הלחצן מיד אחרי בחירת הפינה הראשונה.'],
    practice: 'שרטטו קו קצר וקו ארוך זה מעל זה. הקיפו את כל הקצר וחלק מהארוך. נסו בשני הכיוונים ובדקו מתי שניהם נבחרים.',
    lessons: [lesson(3, 'car', 'בחירה חוצה במתיחה'), lesson(2, 'p11-row', 'בחירת צורה שלמה')]
  }, r => {
    r.put(line([15,55],[75,55]), 'short'); r.put(line([15,25],[135,25]), 'long');
    r.frame('אותו שטח, שתי בחירות', 'הקו העליון ייכנס כולו למסגרת. הקו התחתון יבלוט ממנה.');
    for (const cross of [false,true]) {
      const a = [cross ? 95 : 0, 72], b = [cross ? 0 : 95, 8];
      r.click(a, cross ? 'הפעם מתחילים מימין' : 'מתחילים משמאל', 'לוחצים פעם אחת בשטח ריק ומשחררים את הלחצן.', {prompt:'Specify opposite corner:'});
      r.frame(cross ? 'מזיזים שמאלה' : 'מזיזים ימינה', cross ? 'חלון Crossing הירוק תופס גם קו שעובר דרך המסגרת.' : 'חלון Window הכחול דורש שכל הפריט יהיה בפנים.',
        {...hover(b), crossing:[a,b], prompt:'Specify opposite corner:'});
      r.click(b, 'לוחצים בפינה הנגדית', cross ? 'שני הקווים נבחרו. התחתון חוצה את גבול החלון.' : 'רק הקו העליון נבחר. הקו התחתון בולט מחוץ לחלון.',
        {selected:cross ? ['short','long'] : ['short'], grips:true, gripPoints:cross ? [[15,55],[45,55],[75,55],[15,25],[75,25],[135,25]] : [[15,55],[45,55],[75,55]]});
      r.end('Esc', 'מנקים את הבחירה', cross ? 'שני הקווים נשארו. עכשיו אפשר לבחור מחדש או להפעיל פקודה.' : 'לוחצים Esc כדי לנסות את אותו שטח בכיוון ההפוך.');
    }
  });

  add({
    id:'erase', name:'Erase / Undo', he:'מחיקה וביטול פעולה', icon:'cad-erase', keys:'Delete · Ctrl+Z', path:'Home › Modify › Erase',
    aliases:['מחיקת קו עזר','ביטול','Del'],
    does:'מוחקים קו עזר שסיימנו להשתמש בו. אם מחקנו בטעות, אפשר להחזיר אותו מיד.',
    steps:[[null,'כשאין פקודה פעילה לוחצים על הקו ובודקים שרק הוא מסומן.'],[null,'לוחצים Delete. כדי להחזיר את הקו מיד לוחצים Ctrl+Z.'],
      ['Select objects:', 'אם מתחילים דווקא מכפתור המחק Erase, בוחרים את הקווים אחריו ומאשרים את המחיקה ב־Enter.']],
    tips:['Esc מנקה בחירה או עוצר פקודה. Ctrl+Z מבטל פעולה שכבר התבצעה.'],
    trouble:['כל המלבן הודגש? הוא פריט אחד. לחצו Esc לפני המחיקה. אם צריך לערוך צלע בנפרד, בדקו את מדריך Explode.'],
    practice:'הוסיפו אלכסון למלבן. מחקו רק את האלכסון והחזירו אותו ב־Ctrl+Z. המלבן אמור להישאר לאורך כל התרגיל.', lessons:[keysLesson, actionsLesson]
  }, r => {
    const diagonal = line([0,10],[120,70]);
    r.put(frame()); r.put(diagonal,'helper');
    r.frame('מוחקים קו עזר', 'האלכסון הוא קו נפרד. נבחר אותו בלי לפגוע במלבן.');
    r.click([60,40], 'לוחצים על האלכסון', 'בודקים שרק הקו שרוצים למחוק מודגש.', {selected:['helper'],grips:true,gripPoints:[[0,10],[60,40],[120,70]]});
    r.drawing.delete('helper');
    r.frame('לוחצים Delete', 'האלכסון נמחק. ארבע צלעות המלבן נשארו.', {keys:'Delete'});
    r.put(diagonal,'helper');
    r.frame('מחזירים ב־Ctrl+Z', 'מחזיקים Ctrl ולוחצים Z. הפעולה האחרונה הייתה המחיקה ולכן האלכסון חוזר.', {keys:'Ctrl+Z',recent:['helper']});
    r.frame('בודקים מה חזר', 'המלבן והאלכסון שוב על המסך. לחיצה נוספת על Ctrl+Z כבר תבטל פעולה קודמת.');
  });

  add({
    id:'command-line', name:'Command Line', he:'החזרת שורת הפקודה', icon:'basic-prompt', keys:'Ctrl+9', path:'Command Line',
    aliases:['שורת הפקודות','שורת חיפוש','השורה נעלמה'],
    does:'מחזירים את השורה שבתחתית המסך וקוראים מה AutoCAD מחכה שנעשה.',
    steps:[[null,'אם השורה נעלמה, מחזיקים Ctrl ולוחצים על 9 בשורת המספרים. אם היא כבר גלויה מדלגים על הלחיצה.'],
      ['Command:', 'אפשר להתחיל פקודה חדשה. לחצו למשל על Line.'],
      ['Specify first point:', 'כעת התוכנה מחכה לנקודת התחלה. בוחרים נקודה או לוחצים Esc ליציאה.']],
    tips:['Ctrl+9 מציג ומסתיר את השורה. F12 שולט בנפרד בשדות שליד הסמן.'],
    trouble:['הופיעה בקשה לאשר את הסתרת השורה? היא כבר פתוחה. בטלו את ההסתרה.'],
    practice:'אתרו את השורה. הפעילו Line וראו איך הבקשה משתנה. לחצו Esc ובדקו שהשורה חזרה להמתין לפקודה.', lessons:[keysLesson,setupLesson]
  }, r => {
    r.frame('שורת הפקודה נעלמה', 'מתחת לשרטוט אין כרגע שורה שמראה מה הצעד הבא.', {hideCommand:true});
    r.frame('מחזירים את השורה ב־Ctrl+9', 'מחזיקים Ctrl ולוחצים פעם אחת על 9. בתחתית מופיעה השורה עם המילה Command.', {keys:'Ctrl+9'});
    lineTool(r);
    r.frame('קוראים מה מבקשים למטה', 'Specify first point פירושו לבחור את נקודת ההתחלה של הקו.', {target:'prompt',mouse:'move'});
    r.end('Esc','חוזרים למצב המתנה','כאן רק בדקנו את השורה. Esc סגר את הפקודה והשאיר את השורה גלויה.');
  });

  add({
    id:'enter-esc', name:'Enter / Esc', he:'אישור, חזרה ויציאה', icon:'basic-enter', keys:'Enter · Esc', path:'Command Line',
    aliases:['חזרה על פקודה','הפעלה חוזרת','סיום פקודה'],
    does:'מפעילים שוב את הכלי האחרון בלי לחפש את הכפתור. התפקיד של Enter תלוי במה שמופיע למטה.',
    steps:[[null,'מפעילים Line, בוחרים התחלה ומכוונים עם Ortho. מקלידים אורך ולוחצים Enter כדי לאשר אותו.'],
      ['Specify next point', 'Enter נוסף בלי הקלדה מסיים כאן את רצף הקווים.'],
      ['Command:', 'Enter כשהשורה ריקה מפעיל שוב את הפקודה האחרונה. Esc עוצר את הפקודה הנוכחית.']],
    tips:['בזמן בחירת פריטים, למשל ב־Move, לחיצה על Enter מאשרת את הבחירה ומעבירה לשלב הבא.'],
    trouble:['הפקודה הופעלה שוב בטעות? לחצו Esc. מה שכבר שורטט יישאר.'],
    practice:'שרטטו קו, סיימו ב־Enter והפעילו שוב את Line ב־Enter נוסף. התחילו קו במקום אחר וצאו ב־Esc לפני הנקודה השנייה. רק הקו הראשון יישאר.', lessons:[actionsLesson]
  }, r => {
    r.state.ortho = true;
    r.frame('אותו מקש בשלושה מצבים', 'נשרטט קו אחד ואז נפעיל את Line שוב. בדוגמה Ortho כבר פעיל.');
    lineTool(r);
    r.state.prompt = next;
    r.click([10,40],'בוחרים התחלה','לוחצים בשטח פנוי.');
    drawLength(r,line,[10,40],[110,40],100,'ימינה');
    r.end('Enter','Enter נוסף מסיים את הקו','השורה ביקשה נקודה נוספת. לחצנו Enter בלי להקליד דבר והרצף נגמר.');
    r.frame('Enter שוב מפעיל את Line','כשהשורה פנויה, Enter חוזר על הפקודה האחרונה. עכשיו מבקשים שוב נקודת התחלה.',{tool:'Line',prompt:first,keys:'Enter'});
    r.end('Esc','יוצאים ב־Esc','הפעם אין צורך בקו נוסף. הפקודה נסגרת והקו הראשון נשאר.');
  });

  add({
    id:'grid-snap', name:'Grid / Snap Mode', he:'רשת רקע וקפיצות הסמן', icon:'basic-grid', keys:'F7 · F9', path:'Status Bar › Grid / Snap',
    aliases:['Grid Display','קפיצות עכבר','רשת','סמן קופץ'],
    does:'מסתירים את הרשת או משחררים סמן שקופץ במרווחים קבועים. לכל פעולה יש מקש משלה.',
    steps:[[null,'F7 מציג או מסתיר את הרשת שמאחורי השרטוט. לחצו שוב כדי להחזיר את המצב הקודם.'],
      [null,'אם הסמן קופץ בזמן בחירת נקודה, בדקו את Snap Mode בתחתית. אם הוא דולק, כבו אותו ב־F9 כמו בתרגילי הכיתה.'],
      [null,'השאירו את Object Snap פעיל ב־F3 כדי להיצמד לקצוות ולמרכזים.']],
    tips:['גם כשהרשת מוסתרת אפשר לקבל קפיצות אם Snap Mode פעיל.'],
    trouble:['אם הכפתור חסר בסרגל התחתון, פתחו את תפריט שלושת הקווים בקצה הסרגל וסמנו אותו להצגה.'],
    practice:'הסתירו את הרשת והחזירו אותה. בדקו שבחירת נקודת התחלה ב־Line חופשית כאשר Snap Mode כבוי. סיימו ב־Esc.', lessons:[controlsLesson,keysLesson]
  }, r => {
    r.put(frame()); r.state.snapMode = true;
    r.frame('שתי הגדרות נפרדות','בהתחלה רואים רשת וגם מצב הקפיצות פעיל. נסתיר את הרשת ונבדוק מה קרה לסמן.');
    r.state.grid = false;
    r.frame('מסתירים את הרשת ב־F7','המלבן נשאר. הכפתור הסמוך של Snap Mode עדיין דולק.',status('grid','F7'));
    lineTool(r);
    r.frame('מזיזים את הסמן בלי ללחוץ','כש־Snap Mode פעיל, מיקום הנקודה מוגבל למרווחים שנקבעו. בכיתה משאירים אותו כבוי.',hover([40,40]));
    r.state.snapMode = false;
    r.frame('מכבים את הקפיצות ב־F9','לוחצים רק אם הכפתור דולק. Object Snap נשאר פעיל ואפשר עדיין לתפוס פינות.',status('snap','F9'));
    r.frame('עכשיו אפשר לבחור גם בין המרווחים','מזיזים את העכבר בשטח פנוי. ליד פינה עדיין תופיע הצמדה אם Endpoint מסומן.',hover([47,43]));
    r.end('Esc','יוצאים מהבדיקה','עדיין לא בחרנו נקודה ולכן לא נוצר קו.');
    r.frame('מחזירים את הרשת לפי הצורך','כאן לחצנו שוב F7. מצב הקפיצות נשאר כבוי.',{...status('grid','F7'),grid:true});
  });

  add({
    id:'ortho', name:'Ortho', he:'קו אופקי או אנכי', icon:'cad-ortho', keys:'F8', path:'Status Bar › Ortho Mode',
    aliases:['קו ישר','אנך','אופק'],
    does:'מגבילים את הכיוון לאופק או לאנך כדי לשרטט קו ישר באורך מדויק.',
    steps:[[null,'בודקים את סמל הזווית הישרה בתחתית. אם הוא כבוי, לוחצים F8.'],
      [null,'לוחצים על Line ובוחרים נקודת התחלה. מזיזים את העכבר לכיוון הרצוי בלי ללחוץ.'],
      [next,'מקלידים אורך ולוחצים Enter. לוחצים Enter נוסף כדי לסיים.']],
    tips:['גם ב־Move וב־Stretch אפשר להיעזר ב־Ortho כדי לזוז לאורך ציר אחד.'],
    trouble:['רוצים אלכסון? כבו את Ortho. הפעלת Polar Tracking ב־F10 מכבה אותו גם היא. במחשב נייד ייתכן שצריך Fn יחד עם F8.'],
    practice:'שרטטו קו באורך 60 ימינה ומקצהו קו באורך 30 למעלה. צריכה להיווצר פינה ישרה.', lessons:[lesson(1,'ex-plus','כיוון ואורך'),controlsLesson]
  }, r => {
    r.frame('נותנים כיוון ואז אורך','ניצור פינה ישרה. מספיק לכוון בערך ימינה או למעלה כש־Ortho פעיל.');
    r.state.ortho = true;
    r.frame('מדליקים Ortho אם הוא כבוי','לוחצים F8 או על סמל הזווית הישרה למטה. כשהוא פעיל הכפתור מודגש.', status('ortho','F8'));
    lineTool(r); r.state.prompt = next;
    r.click([30,25],'לוחצים על נקודת ההתחלה','מכאן נתקדם תחילה ימינה.');
    drawLength(r,line,[30,25],[90,25],60,'ימינה');
    drawLength(r,line,[90,25],[90,55],30,'למעלה');
    r.end('Enter','מסיימים ב־Enter נוסף','נוצרה פינה של 90 מעלות. Ortho נשאר פעיל גם לפקודה הבאה.');
  });

  add({
    id:'polar-tracking', name:'Polar Tracking', he:'כיוון לפי זווית', icon:'cad-polar', keys:'F10', path:'Status Bar › Polar Tracking',
    aliases:['קפיצות זווית','מניפות','מעקב זוויתי'],
    does:'מכוונים קו בזווית בעזרת קו מעקב זמני. בתרגיל המניפות קובעים מרווח של 10 מעלות.',
    steps:[[null,'מדליקים Polar Tracking ב־F10 אם הוא כבוי. פותחים את החץ שלידו ומסמנים קפיצות של 10 מעלות.'],
      [first,'מפעילים Line ובוחרים התחלה. מזיזים את העכבר עד שמופיע הכיוון הרצוי, למשל 30 מעלות.'],
      [next,'משאירים את העכבר בכיוון, מקלידים את האורך ולוחצים Enter. מסיימים ב־Enter נוסף.']],
    tips:['בכיוונים הרגילים ימינה היא זווית אפס והזוויות גדלות נגד כיוון השעון. קו המעקב נעלם אחרי שבוחרים נקודה.'],
    trouble:['לא רואים כיוון של 30 מעלות? בדקו את מרווח הזוויות. אם הפעלתם Ortho הוא כיבה את Polar Tracking.'],
    practice:'מאותה נקודת התחלה שרטטו שני קווים באורך 60, אחד בזווית 20 מעלות והשני בזווית 40 מעלות. הזווית ביניהם תהיה 20 מעלות.',
    lessons:[lesson(2,'fans','כיווני המניפות'),controlsLesson]
  }, r => {
    const a = [20,20], b = [20+40*Math.sqrt(3),60];
    r.frame('מכוונים ל־30 מעלות','נשרטט קו באורך 80. נקבע את הכיוון בעכבר ונקליד רק את האורך.');
    r.state.polar = true;
    r.frame('מפעילים ב־F10 אם צריך','סמל Polar Tracking נמצא למטה ליד Ortho. כשהמעקב הזוויתי פעיל, Ortho כבוי.',status('polar','F10'));
    r.frame('פותחים את החץ ליד Polar Tracking','מכאן בוחרים באילו זוויות יופיע קו מעקב.',arrow('polar'));
    r.frame('בוחרים מרווח של 10 מעלות','כעת אפשר לזהות גם 20, 30, 40 מעלות וכן הלאה.',
      panel('Polar Tracking',['90, 180, 270, 360','45, 90, 135, 180…','30, 60, 90, 120…','10, 20, 30, 40…','Tracking Settings…'],3));
    lineTool(r); r.state.prompt = next;
    r.click(a,'בוחרים התחלה','לוחצים פעם אחת בשטח הפנוי.');
    r.frame('מזיזים ימינה ולמעלה','ממתינים לכיתוב שמראה 30 מעלות. עדיין לא לוחצים.',hover(b,false,{guide:line(a,b),dynamicText:'Polar  < 30°'}));
    drawLength(r,line,a,b,80,'בזווית שנמצאה');
    r.end('Enter','מסיימים את הקו','נשאר קו באורך 80 בזווית 30 מעלות. קו המעקב הזמני נעלם.');
  });

  add({
    id:'dynamic-input', name:'Dynamic Input', he:'הקלדה ליד הסמן', icon:'basic-dynamic', keys:'F12', path:'Status Bar › Dynamic Input',
    aliases:['שדות הקלדה','קלט דינמי','DYN','הקלדה ליד הסמן','קלט כבוי','קלט פעיל','קואורדינטות מוחלטות ויחסיות'],
    does:'הכפתור נמצא בשורת המצב למטה. לחיצה עליו או על F12 מדליקה ומכבה את הקלט ליד הסמן. אחרי שבחרנו התחלה לקו, נסו להקליד `50,20`. כשהכפתור כבוי זו נקודת הסיום. כשהוא דולק והקלט מוגדר כיחסי, זזים מההתחלה 50 ימינה ו־20 למעלה.',
    steps:[[first,'כשהקלט הדינמי כבוי, בוחרים Line, מקלידים 100,100 ולוחצים Enter. זו נקודת ההתחלה המשותפת לשני הניסיונות.'],
      [next,'מקלידים 50,20 בלי @ בשורת הפקודות ולוחצים Enter. הקו מגיע לנקודה 50,20 שנמדדת מראשית הצירים, ולכן מתקדם שמאלה ולמטה מההתחלה. Enter נוסף מסיים את Line.'],
      ['F12','מפעילים קלט ליד הסמן. בדוגמה ההגדרה היא Relative Coordinates. בוחרים שוב Line ונצמדים לאותה נקודת התחלה 100,100 באמצעות Endpoint.'],
      [next,'מקלידים שוב 50,20 בלי @, הפעם בשדה ליד הסמן, ולוחצים Enter. מתקדמים מההתחלה 50 ימינה ו־20 למעלה ומגיעים לנקודה 150,120. Enter נוסף מסיים את Line.']],
    tips:['F12 מפעיל קלט ליד הסמן. בהדגמה משווים את הנקודה השנייה של כל קו, כשהקלט ליד הסמן מוגדר לקואורדינטות יחסיות. אפשר לשנות את ההגדרה, ולכן צבע הכפתור לבדו אינו קובע את שיטת המדידה.',
      'הנקודה הראשונה: זוג מספרים רגיל כמו `100,100` נמדד מראשית הצירים הנוכחית גם כשהקלט הדינמי פעיל. ההבדל בהדמיה מופיע רק אחרי שנקודת ההתחלה כבר נקבעה.',
      'בהזנה יחסית, `50,20` אומר חמישים בכיוון X ועשרים בכיוון Y מהנקודה הקודמת. שני המספרים הם התקדמות בצירים, ולא אורך הקו האלכסוני.',
      'כדי לבקש במפורש נקודה יחסית מקלידים `@50,20`, גם כשהקלט הדינמי כבוי. בשדה ליד הסמן, `#50,20` מבקש במפורש נקודה מראשית הצירים הנוכחית.',
      'כשמכוונים ומקלידים מספר יחיד כאורך קו, אפשר לקבל אותו קו בשני המצבים. הקלט הדינמי מאפשר לראות ולהזין את המידה ליד הסמן.'],
    trouble:['קיבלתם אותה תוצאה? התחילו את שני הניסיונות ב־100,100, ולא בראשית הצירים. את הזוג 50,20 מזינים לנקודה הבאה באותה פקודה, ולא לנקודת ההתחלה.',
      'הכפתור פעיל אבל הזוג עדיין מוחלט? ודאו שמקלידים ליד הסמן. לחצו לחיצה ימנית על Dynamic Input, פתחו Dynamic Input Settings, וב־Pointer Input › Settings בדקו אם מסומן Relative Coordinates.',
      'חסרה שורת הפקודות? מחזירים אותה ב־Ctrl+9.'],
    practice:'התחילו שני קווים נפרדים מאותה נקודה 100,100. לנקודה הבאה של כל קו הקלידו 50,20 בלי @: פעם כשהקלט כבוי בשורת הפקודות, ופעם כשהקלט ליד הסמן פעיל ומוגדר כיחסי. בדקו שהיעדים הם 50,20 ו־150,120 בהתאמה.', lessons:[keysLesson],
    sources:[['https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-DidYouKnow/files/GUID-683349C0-E5C2-4E16-8846-5523E71172A9.htm','Autodesk · הזנת קואורדינטות בקלט דינמי'],
      ['https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-F64F8008-E1C0-49CC-A268-A6B8C6E9B566.htm','Autodesk · קואורדינטות מוחלטות ויחסיות']]
  }, r => {
    const {start,entered,absolute,relative,camera:comparisonCamera}=dynamicInputExample;
    const pair=entered.join(',');
    // Replay the same next-point prompt twice. Only the input mode changes.
    Object.assign(r.state,{tool:'Draw',prompt:next,point:start,coordinateGuide:'start',inputComparison:'off'});
    r.click(start,'בוחרים נקודת התחלה','אחרי שבחרנו Line, לוחצים בלחצן השמאלי בנקודה 100,100. בשני הניסיונות נקליד 50,20 לנקודה הבאה.',{tool:'Line'});
    const results=[];
    for(const active of [false,true]){
      const mode=active?'on':'off', end=active?relative:absolute;
      r.drawing.clear();
      Object.assign(r.state,{dynamic:active,inputComparison:mode,coordinateGuide:'start'});
      if(active)r.frame('מדליקים את הכפתור וחוזרים להתחלה','לחיצה על הסמל או על F12 הופכת אותו לכחול. ננסה שוב מאותה נקודה, כשהקלט ליד הסמן מוגדר כיחסי.',status('dyn','F12'));
      r.type(pair,active?'מקלידים שוב 50,20 ליד הסמן':'מקלידים 50,20 בשורה למטה',
        active?'הפעם סופרים מהנקודה שבחרנו. מתקדמים 50 ימינה ו־20 למעלה.':'המספרים הם הכתובת של סוף הקו. מחפשים את הנקודה שנמצאת 50 ימינה ו־20 למעלה מאפס.',()=>{
          r.put(line(start,end,active?'door':'window'),'input-'+mode);
          results.push(...r.drawing.values());
          return {title:active?'הקו מסתיים ב־150,120':'הקו מסתיים ב־50,20',
            note:active?'התחלנו ב־100,100. הוספנו 50 ל־X וקיבלנו 150. הוספנו 20 ל־Y וקיבלנו 120.':'הקו יוצא מהנקודה שבחרנו ופונה שמאלה ולמטה כדי להגיע לכתובת שהקלדנו.',
            extra:{point:end,comparisonResult:mode,coordinateGuide:mode,inputFocus:null,target:null,dynamicText:'',dynamicCoordinates:false}};
        },active?{dynamicText:pair,dynamicCoordinates:true,inputFocus:'dynamic',target:'dynamicInput'}:{inputFocus:'command',target:'prompt'});
    }
    r.frame('אותה הקלדה, שני קווים','כשהכפתור כבוי המספרים קובעים איפה לסיים. כשהוא דולק ומוגדר לקלט יחסי הם קובעים כמה לזוז מההתחלה.',{scene:results,prompt:'Command:',inputComparison:'summary',coordinateGuide:'summary',comparisonResult:'summary'});
    for(const frame of r.frames)frame.camera=comparisonCamera;
  });

  add({
    group:'snaps', id:'osnap', name:'Object Snap', he:'הגדרת הצמדות מדויקות', icon:'cad-object-snap', keys:'F3', path:'Status Bar › Object Snap ▾',
    aliases:['OSNAP','הגדרות הצמדה','Node','Extension','Perpendicular','Drafting Settings'],
    does:'קובעים אילו נקודות AutoCAD תזהה ליד הסמן, למשל קצה, אמצע ומרכז.',
    steps:[[null,'מוודאים ש־Object Snap פעיל. אם הוא כבוי, מדליקים ב־F3. פותחים את החץ ליד הסמל למטה.'],
      ['Object Snap Settings…','בלשונית Object Snap בודקים את הסימונים. בכיתה סומנו Endpoint, Midpoint, Center, Geometric Center, Node, Quadrant, Intersection, Extension ו־Perpendicular.'],
      [null,'בכיתה הופעל גם Object Snap Tracking ב־F11. מאשרים ב־OK.'],
      [first,'מפעילים Line ומקרבים את הסמן לקצה קו קיים. מחכים לריבוע ולשם Endpoint ורק אז לוחצים.']],
    tips:['Node מזהה נקודת שרטוט קיימת. Extension עוזר לבחור נקודה בהמשך מדומה של קו. Perpendicular עוזר להגיע לקו בזווית ישרה.',
      'להצמדה חד־פעמית מחזיקים Shift ולוחצים בלחצן הימני בזמן שהפקודה מבקשת נקודה. בוחרים רק את סוג ההצמדה הנחוץ לאותה לחיצה.'],
    trouble:['אין סימן ירוק? בדקו שהפקודה מחכה לנקודה, ש־F3 פעיל ושסוג ההצמדה הרצוי מסומן. אם מופיע שם אחר, התקרבו לנקודה בגלילה.'],
    practice:'הפעילו Line ורחפו לאורך קו קיים. בקצה חפשו ריבוע ובאמצע משולש. סיימו ב־Esc בלי לצייר.', lessons:[lesson(1,'osnap-settings','סימוני הכיתה'),snapsLesson]
  }, r => {
    r.put(line([10,40],[110,40]));
    r.frame('מכינים את ההצמדות פעם אחת','נאפשר לסמן לזהות נקודות מדויקות. אם ההגדרות כבר שמורות, מספיק לבדוק אותן.',{osnap:false});
    r.frame('מדליקים ב־F3 רק אם כבוי','הכפתור Object Snap נמצא בשורת המצב. גם כשהוא דולק צריך לבחור אילו הצמדות יפעלו.',status('osnap','F3'));
    r.frame('פותחים את החץ ליד הכפתור','לחיצה על החץ הקטן מציגה את רשימת ההצמדות.',arrow('osnap'));
    r.frame('נכנסים להגדרות','בוחרים את השורה התחתונה בתפריט.',panel('Object Snap',['Endpoint','Midpoint','Center','…','Object Snap Settings…'],4));
    r.frame('בודקים את שתי התיבות למעלה','בלשונית Object Snap מסמנים את הפעלת ההצמדות ואת המעקב. עכשיו נבדוק אילו נקודות מסומנות ברשימה.',
      {panel:{title:'Drafting Settings · Object Snap',rows:['☑ Object Snap On (F3)','☑ Object Snap Tracking On (F11)'],active:0}});
    const rows=['☑ Endpoint   ☑ Midpoint   ☑ Center','☑ Geometric Center   ☑ Node','☑ Quadrant   ☑ Intersection','☑ Extension   ☑ Perpendicular','OK'];
    r.frame('בודקים את הסימונים של הכיתה','באותה לשונית מסמנים את תשע ההצמדות המוצגות כאן. אם הן כבר מסומנות, משאירים את הסימון.',
      {panel:{title:'Drafting Settings · Object Snap',rows,active:0}});
    r.frame('מאשרים ב־OK','ההגדרות נשמרות. נבדוק שהסמן מזהה את הקו.',panel('Drafting Settings · Object Snap',rows,4));
    lineTool(r);
    r.frame('מרחפים על קצה הקו','ריבוע ירוק מסמן Endpoint. אפשר ללחוץ כדי להתחיל כאן בדיוק. בתרגיל הזה רק בודקים.',hover([10,40],true,{dynamicText:'Endpoint'}));
    r.end('Esc','מסיימים את הבדיקה','ההצמדות נשארות פעילות לפעם הבאה.');
  });

  // Each snap has its own repeatable exercise. Only the target and its marker change.
  function snapCard(id, name, he, icon, does, setup, seek, p, snap, find, tip, trouble, practice) {
    add({
      group:'snaps',id,name,he,icon,keys:'F3',path:'Status Bar › Object Snap ▾ › '+name,
      aliases:['הצמדה '+he,...(id==='midpoint'?['הצמדה חד־פעמית','Shift','הצמדה זמנית']:[])],
      does,
      steps:[[null,'מוודאים ש־Object Snap פעיל ב־F3 וש־'+name+' מסומן בחץ לידו. '+setup],
        ['Specify center point for circle:', 'בוחרים Circle בשיטת Center, Radius. '+seek],
        ...(id==='midpoint'?[[null,'אפשר גם לבחור אמצע פעם אחת בלבד, כמו בהדמיה. כשהתוכנה מבקשת נקודה מחזיקים Shift, לוחצים בלחצן הימני ובוחרים Midpoint.']]:[]),
      [null,find+' לוחצים כשהשם '+name+' מופיע.'],
        [radius,'מקלידים 6 ולוחצים Enter. מרכז המעגל הקטן יישב בדיוק על הנקודה שבחרנו.']],
      tips:[tip],trouble:[trouble],practice,lessons:[snapsLesson,snapExample]
    }, r => {
      const seed = {
        endpoint:()=>r.put(line([10,40],[110,40])),
        midpoint:()=>r.put(line([10,40],[110,40])),
        center:()=>r.put(circle([60,40],30)),
        quadrant:()=>r.put(circle([60,40],30)),
        'geometric-center':()=>r.put(frame()),
        intersection:()=>{r.put(line([10,40],[110,40]));r.put(line([75,8],[75,72]));}
      };
      seed[id]();
      r.frame('מוצאים '+he,'נמקם מעגל קטן על הנקודה המבוקשת. לפני שמתחילים בודקים ש־F3 פעיל וש־'+name+' מסומן בחץ ליד Object Snap.',{target:'status',statusId:'osnap'});
      circleTool(r);
      if (id==='midpoint') temporary(r,'Midpoint','כך אפשר לבקש אמצע לנקודה הזו בלבד. אם ההצמדה כבר פעילה והמשולש מופיע, אפשר לדלג על התפריט.');
      if (id==='center'||id==='geometric-center') r.frame('מזהים את הצורה','מרחפים לרגע על השפה בלי ללחוץ. כך התוכנה מזהה לאיזו צורה שייך המרכז.',hover(id==='center'?[84,58]:[24,70]));
      r.frame('מחפשים את הסימון של '+name,seek+' '+find,hover(p,snap,{dynamicText:name}));
      r.state.prompt=radius;
      r.click(p,'לוחצים על הנקודה','הנקודה שנלכדה קובעת את מרכז המעגל החדש.',{snap});
      finishCircle(r,p,6);
    });
  }
  snapCard('endpoint','Endpoint','קצה קו','cad-endpoint','מתחילים בדיוק בקצה קיים כדי למנוע רווח קטן בין פריטים.',
    'שרטטו קו אופקי.','קרבו את הסמן לקצה השמאלי.',[10,40],true,'חפשו ריבוע ירוק.',
    'גם פינה של מלבן נתפסת ב־Endpoint.','מופיע Extension? החזירו את הסמן אל הקצה עצמו.',
    'הציבו מעגל קטן בכל קצה של קו. שני מרכזי המעגלים צריכים ליפול על הקצוות.');
  snapCard('midpoint','Midpoint','אמצע קטע','cad-midpoint','מוצאים את אמצע הקו בלי למדוד את אורכו או לחלק בשתיים.',
    'שרטטו קו אופקי.','רחפו ליד אמצע הקו.',[60,40],'mid','חפשו משולש ירוק.',
    'במלבן יש נקודת Midpoint נפרדת לכל צלע.','מופיע ריבוע? תפסתם קצה. התרחקו מהפינה לכיוון אמצע הצלע.',
    'חברו ב־Line את אמצע הצלע העליונה לאמצע התחתונה במלבן. הקו יחלק אותו לשני חצאים שווים.');
  snapCard('center','Center','מרכז מעגל או קשת','cad-center','ממקמים מעגל נוסף בדיוק באותו מרכז של מעגל קיים.',
    'שרטטו מעגל ברדיוס 30.','התחילו בריחוף על ההיקף ועברו למרכז.',[60,40],'center','חפשו עיגול ירוק.',
    'גם לקשת יש מרכז שאפשר לזהות בריחוף על הקשת.','מופיע Quadrant? הסמן עדיין על ההיקף. עברו ממנו למרכז.',
    'שרטטו שני מעגלים ברדיוסים 30 ו־20 עם אותו מרכז. הפער בין ההיקפים צריך להיות 10 לכל הכיוונים.');
  snapCard('quadrant','Quadrant','נקודת רבע על מעגל','cad-quadrant','נצמדים לאחת מארבע הנקודות הקיצוניות של המעגל, למעלה, למטה, מימין או משמאל.',
    'שרטטו מעגל ברדיוס 30.','קרבו את הסמן לצד הימני ביותר בהיקף.',[90,40],'quadrant','חפשו מעוין ירוק.',
    'חיבור שתי נקודות רבע נגדיות נותן קוטר.','אין מעוין? ודאו ש־Quadrant מסומן וקרבו את הסמן לשפת המעגל.',
    'חברו ב־Line בין נקודת הרבע העליונה לתחתונה. הקו אמור לעבור במרכז המעגל.');
  snapCard('geometric-center','Geometric Center','מרכז מלבן סגור','basic-geometric','מוצאים את מרכזו של מלבן שצויר כצורה סגורה אחת.',
    'שרטטו מלבן ב־Rectangle.','רחפו על צלע המלבן ואז עברו למרכזו.',[60,40],'geometric','חפשו את סימון המרכז הירוק.',
    'להצמדה למרכז מעגל משתמשים ב־Center.','המלבן מורכב מארבעה קווים נפרדים? השתמשו ב־Mid Between 2 Points בין פינות נגדיות.',
    'הציבו מעגל במרכז מלבן. המרחקים לשתי הצלעות הנגדיות בכל כיוון צריכים להיות שווים.');
  snapCard('intersection','Intersection','מפגש של שני קווים','cad-intersection','בוחרים את נקודת החיתוך המדויקת גם כששני הקווים ממשיכים מעבר אליה.',
    'שרטטו שני קווים שחוצים זה את זה.','קרבו את הסמן לצומת.',[75,40],'intersection','חפשו סימן X ירוק.',
    'אפשר להיצמד כך גם למפגש של קו ומעגל.','הקווים נראים מחוברים אבל אין סימן? התקרבו ובדקו שהם באמת נפגשים וש־Intersection פעיל.',
    'העבירו קו דרך מעגל והציבו מעגל קטן בכל אחת משתי נקודות החיתוך.');

  add({
    group:'snaps', id:'mid-between', name:'Mid Between 2 Points', he:'אמצע בין שתי נקודות', icon:'basic-between', keys:'Shift + לחצן ימני', path:'Object Snap Overrides',
    aliases:['M2P','MTP','מרכז בין פינות','הצמדה זמנית'],
    does:'מוצאים את האמצע בין שתי נקודות גם כשאין קו שמחבר ביניהן.',
    steps:[[null,'כשהפקודה מבקשת נקודה מחזיקים Shift ולוחצים בלחצן הימני בשטח השרטוט.'],
      ['Mid Between 2 Points','בוחרים באפשרות הזו ולוחצים על שתי נקודות. לדוגמה, שתי פינות נגדיות של מלבן עם Endpoint.'],
      [null,'התוכנה משתמשת באמצע שביניהן מיד. ממשיכים בפקודה המקורית.']],
    tips:['זו בחירה חד־פעמית. בפעם הבאה שצריך אמצע בין שתי נקודות פותחים שוב את התפריט.'],
    trouble:['קיבלתם מרכז של צלע? נבחרו פינות סמוכות. בחרו פינות באלכסון זו לזו.'],
    practice:'שרטטו מסגרת מארבעה קווים נפרדים ומקמו מעגל בדיוק במרכזה, בלי לצייר אלכסונים.', lessons:[snapExample,snapsLesson]
  }, r => {
    const a=[0,10], b=[120,70], c=[60,40];
    const pts=[a,[120,10],b,[0,70]];
    pts.forEach((p,i)=>r.put(line(p,pts[(i+1)%4])));
    r.frame('מוצאים מרכז ללא אלכסונים','המסגרת מורכבת מארבעה קווים נפרדים. ניעזר בפינות נגדיות כדי להציב מעגל במרכז.');
    circleTool(r);
    temporary(r,'Mid Between 2 Points','המרכז של המעגל ייקבע לפי שתי נקודות שנבחר.');
    r.click(a,'בוחרים פינה ראשונה','לוחצים על הפינה השמאלית התחתונה עם Endpoint.',{snap:true,prompt:'Second point of mid:'});
    r.state.prompt=radius;
    r.click(b,'בוחרים פינה נגדית','לוחצים על הפינה הימנית העליונה עם Endpoint. האמצע כבר חושב ואין צורך ללחוץ עליו.',{snap:true});
    finishCircle(r,c,18);
  });

  add({
    group:'snaps', id:'tracking', name:'Object Snap Tracking', he:'יישור לפי נקודה קיימת', icon:'cad-tracking', keys:'F11', path:'Status Bar › Object Snap Tracking',
    aliases:['מעקב הצמדה','OTRACK','קו מעקב'],
    does:'מוצאים נקודה שנמצאת בדיוק מעל קצה קיים בעזרת קו מעקב זמני.',
    steps:[[null,'בודקים ש־F3 ו־Endpoint פעילים ומדליקים מעקב ב־F11 אם צריך.'],
      [first,'מפעילים Line ומרחפים על הקצה בלי ללחוץ. מחכים לסימון קטן ואז מזיזים את העכבר ישר למעלה.'],
      [null,'כאשר מופיע קו המעקב האנכי לוחצים עליו כדי להתחיל את הקו בגובה הרצוי.']],
    tips:['קו המעקב משמש ליישור בלבד ונעלם לאחר הבחירה. אפשר להיעזר גם באמצע של צלע אם Midpoint מסומן.'],
    trouble:['הקו התחיל בקצה עצמו? לחצתם מוקדם מדי. צאו ב־Esc, התחילו שוב ורק רחפו על הקצה.'],
    practice:'שרטטו שני קווים אופקיים בגבהים שונים. היעזרו במעקב כדי ששני הקצוות השמאליים יעמדו בדיוק אחד מעל השני.', lessons:[controlsLesson,lesson(2,'doors','מעקב בקשת הדלת')]
  }, r => {
    const p=[10,20], q=[10,60], t=[110,60];
    r.put(line(p,[110,20]));
    r.frame('מיישרים בלי קו עזר','ניצור קו נוסף שמתחיל בדיוק מעל הקצה השמאלי. F3 ו־Endpoint כבר פעילים.',{tracking:false});
    r.state.tracking=true;
    r.frame('מדליקים מעקב אם הוא כבוי','לוחצים F11. כדי לקלוט נקודת ייחוס נצטרך לרחף עליה בזמן בחירת נקודה.',status('tracking','F11'));
    lineTool(r);
    r.frame('רק מרחפים על הקצה','מחכים לסימן Endpoint ולסימון המעקב הקטן. עדיין לא לוחצים.',hover(p,true,{dynamicText:'Endpoint'}));
    r.frame('עולים ישר למעלה','עוקבים אחרי הקו הזמני שעולה מהקצה. הגובה חופשי בתרגיל הזה.',hover(q,false,{guide:line(p,q)}));
    r.state.prompt=next;
    r.click(q,'לוחצים על קו המעקב','זו נקודת ההתחלה האמיתית. לא נוצר קו אנכי.');
    r.state.ortho=true;
    r.frame('מפעילים Ortho אם צריך','כדי להמשיך אופקית נשתמש ב־F8.',status('ortho','F8'));
    drawLength(r,line,q,t,100,'ימינה');
    r.end('Enter','מסיימים ובודקים','הקצוות השמאליים מיושרים אנכית. קו המעקב נעלם.');
  });

  add({
    group:'snaps', id:'from', name:'From', he:'התחלה במרחק מפינה', icon:'basic-from', keys:'Shift + לחצן ימני', path:'Object Snap Overrides › From',
    aliases:['נקודת ייחוס','מרחק מפינה','היסט מנקודה'],
    does:'קובעים נקודת התחלה לפי מרחק מפינה ידועה. כך מסמנים למשל את צד הפתח לאורך קיר.',
    steps:[[first,'מפעילים Ortho ובוחרים Line. לפני בחירת ההתחלה מחזיקים Shift ולוחצים בלחצן הימני.'],
      ['From','בוחרים From ולוחצים על הפינה שממנה מודדים עם Endpoint.'],
      ['<Offset>', 'מכוונים ימינה, מקלידים 40 ולוחצים Enter. זו נקודת ההתחלה.'],
      [next,'מכוונים למעלה, מקלידים את עובי הקיר 20 ולוחצים Enter. מסיימים ב־Enter נוסף.']],
    tips:['המספר הראשון קובע איפה מתחילים. המספר השני קובע את אורך הקו שישורטט בפועל.'],
    trouble:['נוצר קו לאורך הקיר? ודאו שבחרתם From לפני הלחיצה על הפינה.'],
    practice:'שרטטו שני קווים אופקיים במרחק 20 זה מזה. סמנו קו אנכי שחוצה את העובי במרחק 60 מהפינה השמאלית.', lessons:[lesson(3,'use-line','סימון צד של פתח')]
  }, r => {
    const a=[0,30], b=[40,30], c=[40,50];
    r.put(rectangle(a,[120,50]));
    r.state.ortho=true;
    r.frame('מסמנים צד של פתח','נמדוד 40 ימינה מהפינה ואז נשרטט קו באורך 20 כלפי מעלה. Ortho ו־Endpoint פעילים.');
    lineTool(r);
    temporary(r,'From','קודם נבחר מאיפה למדוד. הקו עצמו יתחיל רק בסוף המדידה.');
    r.state.prompt='of <Offset>:';
    r.click(a,'בוחרים את פינת הייחוס','לוחצים על הפינה השמאלית התחתונה עם Endpoint.',{snap:true});
    r.type(40,'מכוונים ימינה ומקלידים 40','הקו המקווקו מראה את המרחק מהפינה לאורך הקיר.',()=>{
      r.state.prompt=next;
      return {title:'מאשרים את ההתחלה ב־Enter',note:'כאן מתחיל הקו. עדיין לא שורטט אף קטע.'};
    },{point:b,guide:line(a,b)});
    drawLength(r,line,b,c,20,'למעלה');
    r.end('Enter','מסיימים ב־Enter','נוסף רק קו אנכי באורך 20. הוא נמצא במרחק 40 מהפינה השמאלית.');
  });
  return cards;
}
