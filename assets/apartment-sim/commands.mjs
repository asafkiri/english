// Short recordings for the commands folder: each shows one AutoCAD command on a small drawing, from the button to the result.
// World coordinates are in drawing units with +Y up, as in the apartment exercise.
const line = (a, b, color = 'wall') => ({type: 'line', a, b, color});
const rectangle = (a, b, color = 'wall') => ({type: 'rect', a, b, color});
const mid = (a, b) => a.map((v, i) => (v + b[i]) / 2);

function builder(name, id, view) {
  const frames = [], chapters = [{name, id, at: 0}];
  const drawing = new Map();
  const state = {tool: '', prompt: 'Command:', popup: '', tab: 'Home', ortho: false, osnap: true};
  let sequence = 0;
  const put = (shape, key = 'shape-' + (++sequence)) => { drawing.set(key, {...shape, id: key}); return key; };
  function frame(title, detail, extra = {}) {
    frames.push({title, detail, section: name, ...state, layer: '0', camera: view, dynamic: false,
      documentName: 'Drawing1', templateOpen: false, requestScale: false, windowExercise: false, paletteOptionsOpen: false,
      scene: [...drawing.values()], ...extra});
  }
  // The ribbon button, as in the apartment exercise.
  function pick(tool, group, detail, prompt) {
    Object.assign(state, {tool, prompt, popup: '', tab: 'Home'});
    frame('לוחצים על ' + tool, detail + ' בלשונית Home, בקבוצת ' + group + '.', {mouse: 'left', target: 'tool'});
  }
  function click(point, title, detail, extra = {}) { frame(title, detail, {mouse: 'left', point, ...extra}); }
  // A value is typed, then Enter commits it. The second step shows what the value changed.
  function type(value, title, detail, commit, extra = {}) {
    const text = String(value);
    frame(title, detail, {keys: text, typed: text, ...extra});
    const {guide, preview, ...kept} = extra;
    const changed = commit?.() || {};
    frame(changed.title || 'מאשרים ב־Enter', changed.note || 'הערך נקלט.', {keys: 'Enter', ...kept, ...changed.extra});
  }
  function end(key, title, note, extra = {}) {
    Object.assign(state, {tool: '', prompt: 'Command:', popup: ''});
    frame(title, note, {keys: key, ...extra});
  }
  return {frames, chapters, drawing, state, put, frame, pick, click, type, end};
}

// The camera frames the drawing at the proportions of the phone's monitor, so it fills the screen there.
const view = (cx, cy, w) => [cx, cy, w, Math.round(w / 1.85)];

const scripts = {
  line() {
    const r = builder('Line · קו', 'line', view(350, 275, 580));
    const corners = [[150, 150], [550, 150], [550, 400], [150, 400]];
    r.frame('Line משרטט קו ישר בין שתי נקודות',
      'נשרטט מסגרת מארבעה קווים: 400 ימינה, 250 למעלה, 400 שמאלה, ובסוף נסגור אותה חזרה לנקודת ההתחלה.');
    r.state.ortho = true;
    r.frame('מדליקים Ortho ב־F8', 'כש־Ortho דולק הקו זז רק לאופק או לאנך. העכבר קובע רק את הכיוון, והאורך מוקלד.',
      {keys: 'F8', target: 'status'});
    r.pick('Line', 'Draw', 'מפעילים את הפקודה.', 'Specify first point:');
    r.state.prompt = 'Specify next point or [Undo]:';
    r.click(corners[0], 'לוחצים על נקודת ההתחלה', 'הלחיצה קובעת איפה הקו מתחיל. מעכשיו הקו נמתח אחרי העכבר.');
    const legs = [[400, 'ימינה'], [250, 'למעלה'], [400, 'שמאלה']];
    const ids = [];
    legs.forEach(([length, direction], i) => {
      const from = corners[i], to = corners[i + 1];
      if (i === 1) r.state.prompt = 'Specify next point or [Undo]:';
      if (i === 2) r.state.prompt = 'Specify next point or [Close/Undo]:';
      r.type(length, 'מכוונים ' + direction + ' ומקלידים ' + length,
        i === 0 ? 'מזיזים את העכבר לכיוון הקו ומקלידים את האורך. אין צורך ללחוץ בשרטוט.' : 'הקו הבא מתחיל בסוף הקודם. מכוונים ' + direction + ' ומקלידים ' + length + '.',
        () => {
          ids.push(r.put(line(from, to)));
          return {note: i === 0 ? 'הקו הראשון נוצר. Line נשאר פעיל וממשיך מהנקודה האחרונה.' : 'הקו נוסף. אורכו ' + length + ' בדיוק, כי ה־Ortho שמר אותו ישר.',
            extra: {recent: [ids.at(-1)]}};
        }, {point: to, guide: line(from, to)});
    });
    r.type('C', 'מקלידים C כדי לסגור', 'C היא Close: הקו האחרון חוזר לנקודה שבה התחלנו. אם לא רוצים לסגור, מסיימים ב־Enter.',
      () => {
        ids.push(r.put(line(corners[3], corners[0])));
        Object.assign(r.state, {tool: '', prompt: 'Command:'});
        return {title: 'המסגרת נסגרה', note: 'Close משרטט את הקו האחרון ומסיים את הפקודה. בשורת הפקודה חוזרת המילה Command.', extra: {recent: [ids.at(-1)]}};
      }, {point: corners[0], guide: line(corners[3], corners[0])});
    r.click(mid(corners[2], corners[3]), 'לוחצים על הקו העליון', 'רק הקו הזה נבחר. כל קטע של Line הוא קו נפרד, ואפשר להזיז או למחוק אותו לבד.',
      {selected: [ids[2]], grips: true});
    r.end('Esc', 'מבטלים את הבחירה ב־Esc', 'Esc מנקה את הבחירה. ב־Esc יוצאים גם מפקודה באמצע.');
    return r;
  },

  offset() {
    const r = builder('Offset · העתקה מקבילה', 'offset', view(350, 300, 580));
    r.put(rectangle([150, 175], [550, 425]), 'outer');
    r.frame('Offset מעתיק קו או צורה במרחק קבוע', 'במלבן הזה נבנה קיר בעובי 20: נעתיק אותו פנימה במרחק 20.');
    r.pick('Offset', 'Modify', 'מפעילים את הפקודה.', 'Specify offset distance or [Through/Erase/Layer]:');
    r.type(20, 'מקלידים את המרחק 20', 'המרחק הוא הרווח בין הקו המקורי לעותק. כאן הוא עובי הקיר.', () => {
      r.state.prompt = 'Select object to offset or [Exit/Undo]:';
      return {note: 'המרחק נקלט. עכשיו AutoCAD מבקשת לבחור את מה שמעתיקים.'};
    });
    r.state.prompt = 'Specify point on side to offset or [Exit/Multiple/Undo]:';
    r.click([350, 425], 'בוחרים את המלבן', 'לוחצים על אחת הצלעות. מלבן של Rectangle נבחר כולו בלחיצה אחת.', {selected: ['outer']});
    const inner = r.put(rectangle([170, 195], [530, 405]), 'inner');
    r.state.prompt = 'Select object to offset or [Exit/Undo]:';
    r.click([350, 330], 'לוחצים בתוך המלבן', 'הלחיצה קובעת לאיזה צד ייווצר העותק. לחיצה בפנים יוצרת מלבן קטן יותר במרחק 20.',
      {recent: [inner]});
    r.end('Enter', 'מסיימים ב־Enter', 'Offset נשאר פעיל אחרי כל העתקה, ואפשר לבחור עוד קו באותו מרחק. Enter או Esc מסיימים.');
    r.frame('התוצאה: קיר בעובי 20', 'שני מלבנים במרחק 20 זה מזה. כך נבנו קירות החוץ בתוכנית הדירה.');
    return r;
  },

  trim() {
    const r = builder('Trim · קיצוץ', 'trim', view(350, 300, 640));
    r.put(line([100, 300], [600, 300]), 'across');
    r.put(line([250, 170], [250, 430]), 'left');
    r.put(line([450, 170], [450, 430]), 'right');
    r.frame('Trim מסיר חלק של קו עד הקווים שחוצים אותו',
      'הקו האופקי חוצה שני קווים אנכיים. נסיר את הקטע שביניהם, ואחר כך את הקצה הימני.');
    r.pick('Trim', 'Modify', 'מפעילים את הפקודה. במצב Quick אין צורך לבחור גבולות קודם.',
      'Select object to trim or shift-select to extend or [cuTting edges/Crossing/mOde/Project/eRase]:');
    r.drawing.delete('across');
    r.put(line([100, 300], [250, 300]), 'west');
    r.put(line([450, 300], [600, 300]), 'east');
    r.click([350, 300], 'לוחצים על הקטע שבין הקווים', 'AutoCAD מסיר רק את החלק שלחצנו עליו, עד הקווים הקרובים שחוצים אותו משני הצדדים.',
      {cut: line([250, 300], [450, 300])});
    r.drawing.delete('east');
    r.click([530, 300], 'לוחצים על הקצה הימני', 'לקצה יש גבול רק מצד אחד. לכן נמחק כל החלק שמעבר לקו האנכי.',
      {cut: line([450, 300], [600, 300])});
    r.end('Esc', 'מסיימים ב־Esc', 'Trim נשאר פעיל עד שלוחצים Esc או Enter. אם נחתך יותר מדי, מבטלים ב־Ctrl+Z.');
    r.frame('התוצאה', 'נשאר הקטע השמאלי של הקו האופקי, עד הקו האנכי הראשון. כך פותחים פתח בקיר.');
    return r;
  },

  move() {
    const r = builder('Move · הזזה', 'move', view(350, 275, 560));
    const start = [[150, 175], [250, 275]], shift = [300, 100];
    const moved = start.map(([x, y]) => [x + shift[0], y + shift[1]]);
    r.put(rectangle(...start), 'box');
    r.frame('Move מעביר פריט למקום אחר', 'נזיז את הריבוע 300 ימינה ו־100 למעלה. המדידה מתחילה בנקודת בסיס שבוחרים על הריבוע.');
    r.pick('Move', 'Modify', 'מפעילים את הפקודה.', 'Select objects:');
    r.click([200, 275], 'בוחרים את הריבוע', 'לוחצים על אחת הצלעות. אפשר להמשיך ולבחור עוד פריטים.', {selected: ['box']});
    r.state.prompt = 'Specify base point or [Displacement] <Displacement>:';
    r.frame('מסיימים את הבחירה ב־Enter', 'Enter אומר ל־AutoCAD שהבחירה הסתיימה. עכשיו היא מבקשת נקודת בסיס.',
      {keys: 'Enter', selected: ['box']});
    r.state.prompt = 'Specify second point or <use first point as displacement>:';
    r.click(start[0], 'לוחצים על נקודת הבסיס', 'בוחרים נקודה שקל למדוד ממנה, כאן הפינה השמאלית התחתונה. הריבוע הירוק בסמן מראה שהוא נצמד לפינה.',
      {selected: ['box'], snap: true});
    r.type('@300,100', 'מקלידים @300,100', 'הסימן @ מודד מנקודת הבסיס: 300 ימינה ו־100 למעלה.', () => {
      r.put(rectangle(...moved), 'box');
      Object.assign(r.state, {tool: '', prompt: 'Command:'});
      return {note: 'הריבוע עבר למקום החדש והפקודה הסתיימה. כדי להשאיר עותק במקום הישן משתמשים ב־Copy.',
        extra: {selected: [], recent: ['box'], motion: {type: 'move', from: start[0], to: moved[0]}}};
    }, {point: moved[0], selected: ['box'], preview: [rectangle(...moved)]});
    return r;
  }
};

export const commandIds = Object.keys(scripts);
export function recording(id) {
  const make = scripts[id];
  if (!make) return null;
  const {frames, chapters} = make();
  return {frames, chapters, info: {id, name: chapters[0].name}};
}
