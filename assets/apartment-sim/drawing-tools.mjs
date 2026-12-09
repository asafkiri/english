// Short recordings for the commands folder: each shows one AutoCAD command on a small drawing, from the button to the result.
// World coordinates are in drawing units with +Y up, as in the apartment exercise.
const line = (a, b, color = 'wall') => ({type: 'line', a, b, color});
const rectangle = (a, b, color = 'wall') => ({type: 'rect', a, b, color});
const mid = (a, b) => a.map((v, i) => (v + b[i]) / 2);

function builder(name, id, view) {
  const frames = [], chapters = [{name, id, at: 0}];
  const drawing = new Map();
  const state = {tool: '', prompt: 'Command:', popup: '', tab: 'Home', ortho: false, osnap: true, dynamic: false};
  let sequence = 0;
  const put = (shape, key = 'shape-' + (++sequence)) => { drawing.set(key, {...shape, id: key}); return key; };
  function frame(title, detail, extra = {}) {
    frames.push({title, detail, section: name, ...state, layer: '0', camera: state.camera ?? view,
      documentName: state.documentName ?? 'Drawing1', templateOpen: false, requestScale: false, windowExercise: false, paletteOptionsOpen: false,
      scene: [...drawing.values()], ...extra});
  }
  // The ribbon button, as in the apartment exercise.
  function pick(tool, group, detail, prompt) {
    Object.assign(state, {tool, prompt, popup: '', tab: 'Home'});
    frame('לוחצים על ' + tool, 'בלשונית Home, בקבוצת ' + group + ', לוחצים על ' + tool + '. ' + detail, {mouse: 'left', target: 'tool'});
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

export const helpers = {builder,line,rectangle,view,mid};
