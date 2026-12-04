// Illustration of the physical inputs used in the current AutoCAD step.
const letterKeys = {
  q: '/', w: "'", e: 'ק', r: 'ר', t: 'א', y: 'ט', u: 'ו', i: 'ן', o: 'ם', p: 'פ',
  a: 'ש', s: 'ד', d: 'ג', f: 'כ', g: 'ע', h: 'י', j: 'ח', k: 'ל', l: 'ך',
  z: 'ז', x: 'ס', c: 'ב', v: 'ה', b: 'נ', n: 'מ', m: 'צ',
};
const hebrewKeys = Object.fromEntries(Object.entries({...letterKeys, ';':'ף', ',':'ת', '.':'ץ'}).map(([key,letter])=>[letter,key]));
const shiftKeys = {
  '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8',
  '(': '9', ')': '0', '_': '-', '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';',
  '"': "'", '<': ',', '>': '.', '?': '/', '~': '`',
};
const keyAliases = {
  return: 'enter', escape: 'esc', control: 'ctrl', spacebar: 'space', ' ': 'space',
  arrowleft: 'left', arrowright: 'right', arrowup: 'up', arrowdown: 'down',
  del: 'delete', capslock: 'caps', windows: 'win', '↵': 'enter', '.': '.', ',': ',',
};
const digits = '1234567890'.split('').map((key, i) => [key, key, '!@#$%^&*()'[i]]);
const letters = (row) => row.split('').map(key => [key, key.toUpperCase(), letterKeys[key]]);

const rows = [
  [['esc', 'Esc'], ...Array.from({length: 12}, (_, i) => ['f' + (i + 1), 'F' + (i + 1)]), ['delete', 'Del']],
  [['`', '`', '~'], ...digits, ['-', '−', '_'], ['=', '=', '+'], ['backspace', '⌫', '', 1.9]],
  [['tab', 'Tab', '', 1.55], ...letters('qwertyuiop'), ['[', '[', '{'], [']', ']', '}'], ['\\', '\\', '|', 1.35]],
  [['caps', 'Caps', '', 1.8], ...letters('asdfghjkl'), [';', ';', 'ף'], ["'", "'", ','], ['enter', 'Enter ↵', '', 2.1]],
  [['shift', 'Shift ⇧', '', 2.2], ...letters('zxcvbnm'), [',', ',', 'ת'], ['.', '.', 'ץ'], ['/', '/', '.'], ['shift', '⇧ Shift', '', 2.65]],
  [['ctrl', 'Ctrl', '', 1.15], ['fn', 'Fn'], ['win', '⊞'], ['alt', 'Alt'], ['space', '', '', 5.3], ['alt', 'Alt'], ['left', '◂'], ['up', '▲'], ['down', '▼'], ['right', '▸']],
];

let rigCount = 0;
function mouseDrawing(prefix) {
  return `<svg class="cad-rig-mouse" viewBox="0 0 100 154" aria-hidden="true">
    <defs>
      <linearGradient id="${prefix}-shell" x2="1" y2="0" gradientUnits="objectBoundingBox">
        <stop stop-color="#4e5964"/><stop offset=".19" stop-color="#333f4b"/><stop offset=".65" stop-color="#262e38"/><stop offset="1" stop-color="#515d69"/>
      </linearGradient>
      <linearGradient id="${prefix}-button" x2=".75" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#58646e"/><stop offset="1" stop-color="#303944"/>
      </linearGradient>
    </defs>
    <path d="M50 17C46 9 55 8 53 0" fill="none" stroke="#7d8892" stroke-width="3"/>
    <path d="M50 15C25 14 15 29 12 53L9 98c-2 29 11 48 39 49 28 1 46-17 44-49l-4-45c-2-22-13-38-38-38z" fill="url(#${prefix}-shell)" stroke="#18232d" stroke-width="3"/>
    <path class="cad-rig-part" data-part="left" d="M48 18C28 18 17 29 15 54l-1 13c10 5 22 7 34 7z" fill="url(#${prefix}-button)" stroke="#1e2832" stroke-width="2"/>
    <path class="cad-rig-part" data-part="right" d="M52 18c20 1 31 13 33 36l1 13c-10 5-22 7-34 7z" fill="url(#${prefix}-button)" stroke="#1e2832" stroke-width="2"/>
    <rect x="44" y="33" width="12" height="26" rx="6" fill="#171f29"/>
    <rect class="cad-rig-part" data-part="wheel" x="46" y="36" width="8" height="20" rx="4" fill="#909ea9"/>
    <path d="M47 42h6m-6 4h6m-6 4h6" stroke="#303944" stroke-width="1.4"/>
    <path d="M16 85c-4 34 6 52 24 55" fill="none" stroke="#64717b" stroke-opacity=".6" stroke-width="1.3"/>
    <path class="cad-rig-scroll" data-scroll="up" d="m38 42-5-6-5 6m5-6v16" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="cad-rig-scroll" data-scroll="down" d="m38 47-5 6-5-6m5 6V37" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

export function keySequence(keys) {
  const tokens = Array.isArray(keys) ? keys : keys == null ? [] : [keys];
  const named = new Set(rows.flat().map(([id]) => id));
  const expand = (token) => {
    const raw = String(token);
    const lower = raw.toLowerCase();
    const name = keyAliases[lower] || lower;
    if (named.has(name) && raw.length !== 1) return [[name]];
    if (raw.length > 1 && /^(?:shift|ctrl|alt|win)\+/i.test(raw)) {
      return [raw.split('+').map(part => keyAliases[part.toLowerCase()] || part.toLowerCase())];
    }
    return Array.from(raw).map(c => {
      if (Object.hasOwn(shiftKeys, c)) return ['shift', shiftKeys[c]];
      return [hebrewKeys[c] || keyAliases[c.toLowerCase()] || c.toLowerCase()];
    });
  };
  return tokens.flatMap(expand);
}

// Reuse this callback for each step. In a moving step, progress(ms) presses the keys one after another
// and the mouse button at the click, so a paused or dragged recording shows the same moment.
export function mountHardware(root, timing) {
  const prefix = 'cad-rig-' + ++rigCount;
  const rig = document.createElement('div');
  rig.className = 'cad-rig-hardware';
  rig.dir = 'ltr';
  const keyboard = document.createElement('div');
  keyboard.className = 'cad-rig-keyboard';
  keyboard.setAttribute('aria-hidden', 'true');
  const keysById = new Map();
  for (const row of rows) {
    const rowEl = document.createElement('div');
    rowEl.className = 'cad-rig-key-row';
    for (const [id, label, secondary, width] of row) {
      const key = document.createElement('span');
      key.className = 'cad-rig-key';
      key.dataset.key = id;
      key.style.setProperty('--cad-rig-width', width || 1);
      const main = document.createElement('b');
      main.textContent = label;
      key.append(main);
      if (secondary) {
        const alt = document.createElement('small');
        alt.textContent = secondary;
        key.append(alt);
      }
      rowEl.append(key);
      if (!keysById.has(id)) keysById.set(id, []);
      keysById.get(id).push(key);
    }
    keyboard.append(rowEl);
  }
  const mouse = document.createElement('div');
  mouse.className = 'cad-rig-mouse-holder';
  mouse.innerHTML = mouseDrawing(prefix);
  const readout = document.createElement('div');
  readout.className = 'cad-rig-readout';
  readout.dir = 'auto';
  rig.append(keyboard, mouse, readout);
  root.replaceChildren(rig);
  let lastKeys = [];
  let current = null;
  const clearKeys = () => {
    for (const key of lastKeys) key.classList.remove('is-pressed');
    lastKeys = [];
  };
  const highlight = (chord) => {
    clearKeys();
    for (const id of chord || []) {
      const key = keysById.get(id)?.[0];
      if (key) {
        key.classList.add('is-pressed');
        lastKeys.push(key);
      }
    }
  };
  const labels = {'double-left': 'לחיצה כפולה בלחצן השמאלי', left: 'לחצן שמאלי', right: 'לחצן ימני', middle: 'לחיצה על הגלגלת', 'double-middle': 'לחיצה כפולה על הגלגלת', wheel: 'גלגלת העכבר', scroll: 'גלגלת העכבר', 'wheel-up': 'גלילה קדימה', 'wheel-down': 'גלילה אחורה', move: 'הזזת העכבר'};
  const press = (button) => mouse.querySelectorAll('[data-part]').forEach(part => {
    part.classList.toggle('is-pressed', part.dataset.part === button);
  });
  function progress(ms) {
    if (!current) return;
    const {sequence, button, clickAt, perKey} = current;
    const index = current.animate && perKey ? Math.min(sequence.length - 1, Math.floor(ms / perKey)) : sequence.length - 1;
    if (index !== current.index) { current.index = index; highlight(sequence[index]); }
    const down = button && (!current.animate || ms >= clickAt);
    if (down !== current.down) { current.down = down; press(down ? button : ''); }
  }
  function input(frame = {}, animate = false) {
    const {kind, keys, mouse: mouseInput} = frame;
    clearKeys();
    const action = String(mouseInput || (kind === 'click' ? 'left' : '')).toLowerCase();
    const button = ['wheel', 'middle', 'double-middle', 'scroll', 'wheel-up', 'wheel-down'].includes(action) ? 'wheel' : action==='double-left' ? 'left' : action;
    mouse.querySelectorAll('[data-scroll]').forEach(arrow => {
      arrow.classList.toggle('is-visible', action === 'wheel-' + arrow.dataset.scroll);
    });
    const tokens = Array.isArray(keys) ? keys : keys == null ? [] : [keys];
    const displayed = tokens.map(k => String(k) === ' ' ? 'Space' : String(k)).join(tokens.every(k => String(k).length === 1) ? '' : ' · ');
    readout.textContent = [displayed, labels[action]].filter(Boolean).join(' · ');
    const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const time = animate && timing ? timing(frame) : null;
    // A click lands when the pointer arrives; the wheel and a plain move show from the start.
    const clicks = ['left', 'right', 'double-left', 'middle', 'double-middle'].includes(action);
    current = {sequence: keySequence(tokens), button, animate: Boolean(time) && !reduced, perKey: time?.perKey || 0,
      clickAt: clicks && time ? time.action : 0, index: -1, down: null};
    press('');
    progress(0);
  }
  input.progress = progress;
  return input;
}
