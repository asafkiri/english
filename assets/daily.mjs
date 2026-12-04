// A small, browser-local daily routine. Dates follow the learner's device.
const STATE_KEY = 'studySite.v1.daily';
const NOTE_KEY = 'studySite.v1.daily.machineNote';
const TASK_IDS = ['autocad', 'english', 'machines'];
const memory = new Map();
const memoryOnly = new Set();
let cannotReadStorage = false;

const esc = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function readValue(key) {
  if (memoryOnly.has(key)) return memory.get(key) ?? null;
  try {
    if (!globalThis.localStorage) throw new Error('Storage unavailable');
    const raw = globalThis.localStorage.getItem(key);
    cannotReadStorage = false;
    if (raw === null) return null;
    try { return JSON.parse(raw); } catch { return null; }
  } catch {
    cannotReadStorage = true;
    return memory.get(key) ?? null;
  }
}

function writeValue(key, value) {
  memory.set(key, value);
  try {
    if (!globalThis.localStorage) throw new Error('Storage unavailable');
    globalThis.localStorage.setItem(key, JSON.stringify(value));
    memoryOnly.delete(key);
  } catch {
    memoryOnly.add(key);
  }
}

function notifyChanged() {
  if (typeof window !== 'undefined') window.dispatchEvent(new window.Event('study-daily-change'));
}

export function localDay(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function normalizeDailyState(value, date = new Date()) {
  const day = localDay(date);
  const sameDay = value?.date === day;
  return {
    date: day,
    tasks: Object.fromEntries(TASK_IDS.map(id => [id, sameDay && value?.tasks?.[id] === true]))
  };
}

export function getDailyProgress(date = new Date()) {
  const state = normalizeDailyState(readValue(STATE_KEY), date);
  return { ...state, count: TASK_IDS.filter(id => state.tasks[id]).length };
}

// Completing a recall in the English module calls this too. Opening a page alone
// never marks a task. The optional date makes midnight behaviour easy to verify.
export function markDailyTask(id, done = true, date = new Date()) {
  if (!TASK_IDS.includes(id)) return false;
  const state = normalizeDailyState(readValue(STATE_KEY), date);
  state.tasks[id] = done === true;
  writeValue(STATE_KEY, state);
  notifyChanged();
  return true;
}

function machineNote() {
  const value = readValue(NOTE_KEY);
  return typeof value === 'string' ? value.slice(0, 160) : '';
}

function storageMessage() {
  return memoryOnly.size || cannotReadStorage
    ? 'השמירה בדפדפן אינה זמינה כרגע. הסימונים וההערה נשמרים עד לרענון או לסגירת הדף.'
    : 'הסימונים וההערה נשמרים בדפדפן הזה בלבד.';
}

function statusMessage(count) {
  if (count === 3) return 'סיימת להיום. אפשר לעצור כאן ולחזור מחר.';
  if (count > 0) return 'כבר התקדמת היום. אפשר להמשיך למשימה הבאה או לעצור כאן.';
  return 'מתחילים ממשימה קטנה אחת. מסמנים אחרי שמתרגלים.';
}

const routineIcon = `<svg class="daily-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="4" width="22" height="25" rx="5"/><path d="M12 3h8v5h-8zM10 14l1.5 1.5L14 13M18 14h4M10 21l1.5 1.5L14 20M18 21h4"/></svg>`;

export function dailyEntry() {
  const { count } = getDailyProgress();
  return `<a class="card daily-entry" href="#/daily">
    <span class="daily-entry-icon">${routineIcon}</span>
    <span class="daily-entry-copy"><strong>קצת בכל יום</strong><span>אוטוקאד · אנגלית · מכונות</span></span>
    <span class="daily-entry-status">${count === 3 ? 'סיימת להיום' : `${count} מתוך 3 להיום`}</span>
  </a>`;
}

const tasks = [
  {
    id: 'autocad', label: 'אוטוקאד', goal: 'פעולה אחת או שתיים',
    detail: 'צופים בהדמיה קצרה, ואז מנסים את הפעולה בעצמכם באוטוקאד.',
    href: '#/autocad', action: 'לבחירת פעולה'
  },
  {
    id: 'english', label: 'אנגלית', goal: 'מילה או שתיים, או משפט אחד',
    detail: 'שומעים, אומרים בקול ומנסים להיזכר בלי לראות את התרגום.',
    href: '#/english', action: 'לתרגול אנגלית'
  },
  {
    id: 'machines', label: 'מכונות חשמל', goal: 'תרגיל אחד או שניים מחומר הקורס',
    detail: 'פותרים במחברת לפני שמסתכלים בפתרון. ביום עמוס, גם סעיף אחד מספיק.'
  }
];

function taskCard(task, state) {
  const checked = state.tasks[task.id];
  return `<li class="card daily-task" data-daily-card="${task.id}" data-done="${checked}">
    <div class="daily-task-copy"><h2>${task.label}</h2><p class="daily-goal">${task.goal}</p><p class="daily-task-detail">${task.detail}</p></div>
    ${task.id === 'machines' ? `<div class="daily-note"><label for="daily-machine-note">התרגיל הבא במכונות <span>(לא חובה)</span></label>
      <input id="daily-machine-note" type="text" maxlength="160" autocomplete="off" value="${esc(machineNote())}" placeholder="למשל: שאלה 3, סעיף ב׳ במחברת" aria-describedby="daily-storage-note"></div>` : ''}
    <div class="daily-task-actions">
      ${task.href ? `<a class="btn ghost" href="${task.href}">${task.action}</a>` : ''}
      <label class="daily-check"><input type="checkbox" data-daily-task="${task.id}" ${checked ? 'checked' : ''} aria-label="תרגלתי היום ${task.label}"><span>תרגלתי היום</span></label>
    </div>
  </li>`;
}

export function dailyPage() {
  const state = getDailyProgress();
  return {
    title: 'קצת בכל יום',
    back: { href: '#/', label: 'חזרה לדף הבית' },
    html: `<article class="daily-page">
      <header class="page-head daily-head"><h1 tabindex="-1">קצת בכל יום</h1><p>לומדים מעט, מבינים ומסיימים. ממשיכים בקצב שאפשר להתמיד בו.</p></header>
      <section class="daily-summary" aria-label="ההתקדמות שלי היום">
        <div class="daily-summary-top"><time data-daily-date datetime="${state.date}">${new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long' }).format(new Date())}</time><strong data-daily-count>${state.count} מתוך 3 להיום</strong></div>
        <progress class="daily-progress" data-daily-progress max="3" value="${state.count}" aria-label="משימות שתרגלתי היום">${state.count} מתוך 3</progress>
        <p class="daily-message" data-daily-message role="status" aria-live="polite">${statusMessage(state.count)}</p>
      </section>
      <ol class="daily-tasks" aria-label="סדר התרגול היומי">${tasks.map(task => taskCard(task, state)).join('')}</ol>
      <details class="daily-busy"><summary>יום עמוס? גם מעט נחשב</summary><p>אפשר להסתפק בפעולת אוטוקאד אחת, לחזור על משפט באנגלית ולפתור סעיף אחד במכונות. ביום הבא מתחילים מחדש, בלי לצבור משימות להשלמה.</p></details>
      <p class="daily-exams">לקראת מבחן אפשר להקדיש יותר זמן לחומר שבו צריך חיזוק ולתרגילים מלאים.</p>
      <p class="daily-storage" id="daily-storage-note" data-daily-storage>${storageMessage()}</p>
    </article>`,
    setup(root) {
      let stopped = false;
      let midnightTimer;
      const note = root.querySelector('#daily-machine-note');
      const checks = [...root.querySelectorAll('[data-daily-task]')];
      const doc = root.ownerDocument;
      const win = doc.defaultView;

      function refresh() {
        if (stopped) return;
        const now = new Date();
        const progress = getDailyProgress(now);
        const dateEl = root.querySelector('[data-daily-date]');
        dateEl.dateTime = progress.date;
        dateEl.textContent = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long' }).format(now);
        root.querySelector('[data-daily-count]').textContent = `${progress.count} מתוך 3 להיום`;
        const bar = root.querySelector('[data-daily-progress]');
        bar.value = progress.count;
        bar.textContent = `${progress.count} מתוך 3`;
        const message = root.querySelector('[data-daily-message]');
        const text = statusMessage(progress.count);
        if (message.textContent !== text) message.textContent = text;
        for (const input of checks) {
          const id = input.dataset.dailyTask;
          input.checked = progress.tasks[id];
          root.querySelector(`[data-daily-card="${id}"]`).dataset.done = String(progress.tasks[id]);
        }
        if (doc.activeElement !== note) note.value = machineNote();
        root.querySelector('[data-daily-storage]').textContent = storageMessage();
        // A local Date constructor handles DST and a device's time zone correctly.
        clearTimeout(midnightTimer);
        const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        midnightTimer = setTimeout(refresh, Math.max(1000, nextDay - now + 100));
      }

      function changed(event) {
        const input = event.target.closest('[data-daily-task]');
        if (input && root.contains(input)) {
          markDailyTask(input.dataset.dailyTask, input.checked);
          refresh();
        }
      }
      function noteChanged() {
        writeValue(NOTE_KEY, note.value.slice(0, 160));
        root.querySelector('[data-daily-storage]').textContent = storageMessage();
      }
      function storageChanged(event) {
        if (event.key === STATE_KEY || event.key === NOTE_KEY || event.key === null) refresh();
      }
      function visibleAgain() { if (!doc.hidden) refresh(); }

      root.addEventListener('change', changed);
      note.addEventListener('input', noteChanged);
      win.addEventListener('study-daily-change', refresh);
      win.addEventListener('storage', storageChanged);
      win.addEventListener('focus', refresh);
      doc.addEventListener('visibilitychange', visibleAgain);
      refresh();
      return () => {
        stopped = true;
        clearTimeout(midnightTimer);
        root.removeEventListener('change', changed);
        note.removeEventListener('input', noteChanged);
        win.removeEventListener('study-daily-change', refresh);
        win.removeEventListener('storage', storageChanged);
        win.removeEventListener('focus', refresh);
        doc.removeEventListener('visibilitychange', visibleAgain);
      };
    }
  };
}
