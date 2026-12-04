import {markDailyTask} from './daily.mjs';

const ROOT = '#/english';
const STORE = 'studySite.v1.english';
const INTERVALS = [1, 3, 7, 14];
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const en = value => `<bdi lang="en" dir="ltr">${esc(value)}</bdi>`;
const mixed = value => String(value).split(/([A-Za-z][A-Za-z0-9'’.,?!:_ -]*)/).map((part, i) => i % 2 ? en(part) : esc(part)).join('');
const speaker = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5ZM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/></svg>';
let unitsPromise;
let fallbackState;
let storageBlocked = false;

function localDay(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

function afterDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  next.setDate(next.getDate() + days);
  return localDay(next);
}

function validDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  return localDay(new Date(year, month-1, day, 12)) === value;
}

function emptyState() { return {version: 1, units: {}}; }

function cleanState(input) {
  const clean = emptyState();
  if (!input || input.version !== 1 || !input.units || typeof input.units !== 'object' || Array.isArray(input.units)) return clean;
  for (const [id, entry] of Object.entries(input.units).slice(0, 500)) {
    if (!/^english-\d{2}$/.test(id) || !entry || entry.practiced !== true) continue;
    clean.units[id] = {
      practiced: true,
      step: Number.isInteger(entry.step) ? Math.max(0, Math.min(INTERVALS.length-1, entry.step)) : 0,
      lastPracticed: validDay(entry.lastPracticed) ? entry.lastPracticed : '',
      nextReview: validDay(entry.nextReview) ? entry.nextReview : localDay()
    };
  }
  return clean;
}

function progress() {
  if (storageBlocked) return fallbackState || emptyState();
  let raw;
  try { raw = globalThis.localStorage.getItem(STORE); }
  catch { storageBlocked = true; return fallbackState || emptyState(); }
  let parsed;
  try { parsed = raw ? JSON.parse(raw) : null; } catch { parsed = null; }
  fallbackState = cleanState(parsed);
  return fallbackState;
}

// A new success is due tomorrow; later successful recalls widen the interval.
// Repeating the same card today never advances several intervals at once.
export function nextEnglishReview(previous, remembered, now = new Date()) {
  const today = localDay(now);
  const old = previous?.practiced === true ? previous : null;
  const oldStep = Number.isInteger(old?.step) ? Math.max(0, Math.min(INTERVALS.length-1, old.step)) : 0;
  const matureReview = old && old.lastPracticed !== today && validDay(old.nextReview) && old.nextReview <= today;
  const step = remembered ? Math.min(oldStep + (matureReview ? 1 : 0), INTERVALS.length-1) : 0;
  return {practiced:true, step, lastPracticed:today, nextReview:afterDays(now, INTERVALS[step])};
}

function savePractice(id, remembered) {
  const state = progress();
  state.units[id] = nextEnglishReview(state.units[id], remembered);
  fallbackState = state;
  try { globalThis.localStorage.setItem(STORE, JSON.stringify(state)); storageBlocked = false; }
  catch { storageBlocked = true; }
  markDailyTask('english');
}

function storageNote() {
  return storageBlocked ? 'הדפדפן אינו מאפשר שמירה. ההתקדמות נשמרת רק עד רענון הדף.' : 'ההתקדמות נשמרת בדפדפן הזה בלבד.';
}

async function loadUnits() {
  if (!unitsPromise) {
    unitsPromise = fetch('content/english/units.json', {cache:'no-cache'}).then(async response => {
      if (!response.ok) throw new Error('לא הצלחנו לטעון את יחידות האנגלית. אפשר לנסות שוב.');
      const units = await response.json();
      if (!Array.isArray(units) || !units.length || units.some(unit =>
        !unit || !/^english-\d{2}$/.test(unit.id) || typeof unit.title !== 'string' || !Array.isArray(unit.words) || !unit.words.length || unit.words.length > 2 ||
        unit.words.some(word => typeof word.en !== 'string' || typeof word.he !== 'string') ||
        typeof unit.sentence?.en !== 'string' || typeof unit.sentence?.he !== 'string' ||
        typeof unit.recall?.prompt !== 'string' || typeof unit.recall?.answer !== 'string') || new Set(units.map(unit => unit.id)).size !== units.length) {
        throw new Error('יחידות האנגלית אינן זמינות כרגע.');
      }
      return units;
    }).catch(error => { unitsPromise = null; throw error; });
  }
  return unitsPromise;
}

function unitLink(unit) { return `${ROOT}/${unit.id}`; }
function wordList(unit) { return unit.words.map(word => en(word.en)).join(' · '); }

function overviewContent(units) {
  const state = progress(), today = localDay();
  const practiced = units.filter(unit => state.units[unit.id]?.practiced);
  const doneToday = practiced.some(unit => state.units[unit.id].lastPracticed === today);
  const next = units.find(unit => !state.units[unit.id]?.practiced);
  const due = practiced.filter(unit => state.units[unit.id].nextReview <= today && state.units[unit.id].lastPracticed !== today)
    .sort((a,b) => state.units[a.id].nextReview.localeCompare(state.units[b.id].nextReview)).slice(0,2);
  return `${doneToday ? '<div class="english-done-note"><strong>כבר תרגלת אנגלית היום.</strong> אפשר לעצור כאן ולהמשיך מחר.</div>' : ''}
    <section class="english-next english-card" aria-labelledby="english-next-title">
      <p class="english-label">${next ? (doneToday ? 'להמשך, כשיתאים' : 'התרגול הבא') : 'כל היחידות כבר תורגלו'}</p>
      <h2 id="english-next-title">${next ? esc(next.title) : 'עכשיו אפשר לחזור על מה שלמדת'}</h2>
      <p>${next ? wordList(next) : 'אפשר לבחור יחידה לחזרה קצרה. ההתקדמות נשמרה, ואין צורך להתחיל מחדש.'}</p>
      ${next ? `<a class="english-button english-primary" href="${unitLink(next)}">${doneToday ? 'לתרגול הבא' : 'נתחיל בקטן'}</a>` : '<a class="english-button english-primary" href="#/daily">חזרה לסדר היומי</a>'}
    </section>
    ${due.length ? `<section class="english-reviews" aria-labelledby="english-reviews-title"><h2 id="english-reviews-title">חזרה קצרה, אם מתאים</h2>
      <p class="english-muted">אפשר לבחור יחידה אחת שכבר למדת.</p><div class="english-review-links">${due.map(unit => `<a class="english-review-link" href="${unitLink(unit)}"><strong>${esc(unit.title)}</strong><span>ננסה להיזכר בלי להציץ</span></a>`).join('')}</div></section>` : ''}
    <p class="english-progress">תרגלת ${practiced.length} מתוך ${units.length} יחידות</p>
    <details class="english-all"><summary>כל יחידות האנגלית</summary><ol class="english-unit-list">${units.map(unit => `<li><a href="${unitLink(unit)}"><span><strong>${esc(unit.title)}</strong><span class="english-list-words">${wordList(unit)}</span></span><span class="english-list-status">${state.units[unit.id]?.practiced ? '✓ תורגל' : 'ללימוד'}</span></a></li>`).join('')}</ol></details>
    <p class="english-save-note" data-english-save-note>${storageNote()}</p>`;
}

function overviewPage(units) {
  return {
    title:'אנגלית לחשמל וליום־יום', back:{href:'#/',label:'חזרה לדף הבית'},
    html:`<div class="english-page" dir="rtl"><header class="english-header"><p class="english-label">מעט אנגלית, כל יום</p><h1>אנגלית לחשמל וליום־יום</h1><p>מילה או שתיים ומשפט שימושי אחד. קוראים, מקשיבים, אומרים בקול ומנסים להיזכר.</p></header><div data-english-overview>${overviewContent(units)}</div></div>`,
    setup(root) {
      const region = root.querySelector('[data-english-overview]');
      const doc = root.ownerDocument, win = doc.defaultView;
      let stopped = false, midnightTimer, lastHTML;
      const refresh = () => {
        if (stopped) return;
        const html = overviewContent(units);
        if (html !== lastHTML) {
          const expanded = region.querySelector('.english-all')?.open;
          region.innerHTML = html;
          if (expanded) region.querySelector('.english-all').open = true;
          lastHTML = html;
        }
        clearTimeout(midnightTimer);
        const now = new Date();
        const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
        midnightTimer = setTimeout(refresh, Math.max(1000, nextDay-now+100));
      };
      const onStorage = event => { if (!event.key || event.key === STORE) refresh(); };
      const onVisible = () => { if (!doc.hidden) refresh(); };
      win.addEventListener('storage', onStorage);
      win.addEventListener('focus', refresh);
      doc.addEventListener('visibilitychange', onVisible);
      refresh();
      return () => {
        stopped = true;
        clearTimeout(midnightTimer);
        win.removeEventListener('storage', onStorage);
        win.removeEventListener('focus', refresh);
        doc.removeEventListener('visibilitychange', onVisible);
      };
    }
  };
}

function listenButton(value, label) {
  return `<button type="button" class="english-listen" data-english-speak="${esc(value)}" aria-label="${esc(label)}">${speaker}<span>השמעה</span></button>`;
}

function learnContent(unit) {
  return `<section class="english-card english-study"><p class="english-label">לומדים ומקשיבים</p><h2 data-english-focus tabindex="-1">מילה או שתיים</h2>
    <div class="english-words">${unit.words.map(word => `<div class="english-word"><div><p class="english-word-en" lang="en" dir="ltr">${esc(word.en)}</p><p>${esc(word.he)}</p></div>${listenButton(word.en, 'השמעת '+word.en+' באנגלית')}</div>`).join('')}</div>
    <div class="english-sentence"><h3>בתוך משפט</h3><p class="english-sentence-en" lang="en" dir="ltr">${esc(unit.sentence.en)}</p><p>${esc(unit.sentence.he)}</p>${listenButton(unit.sentence.en, 'השמעת המשפט באנגלית')}</div>
    <p class="english-muted">אפשר לומר את המשפט פעם אחת בקול, ואז לנסות בלי להסתכל.</p>
    <button type="button" class="english-button english-primary" data-english-action="recall">מוכן לבדוק מה זכרתי</button></section>`;
}

function recallContent(unit) {
  return `<section class="english-card english-recall"><p class="english-label">בלי להציץ</p><h2 data-english-focus tabindex="-1">מה נשאר בזיכרון?</h2><p class="english-prompt">${mixed(unit.recall.prompt)}</p><p class="english-muted">אפשר לענות בקול או בראש. אין צורך לכתוב.</p>
    <button type="button" class="english-button english-primary" data-english-action="reveal" aria-expanded="false" aria-controls="english-answer">הצג תשובה</button>
    <div class="english-answer" id="english-answer" hidden><h3 tabindex="-1" data-english-answer-focus>התשובה</h3><p>${mixed(unit.recall.answer)}</p><p class="english-muted">איך היה להיזכר?</p><div class="english-actions"><button type="button" class="english-button english-primary" data-english-action="remembered">זכרתי</button><button type="button" class="english-button" data-english-action="again">צריך עוד חזרה</button></div></div>
    <button type="button" class="english-text-button" data-english-action="learn">חזרה למילים ולמשפט</button></section>`;
}

function completeContent(unit, remembered) {
  return `<section class="english-card english-complete"><p class="english-label">התרגול הושלם</p><h2 data-english-focus tabindex="-1">זה מספיק להיום.</h2>
    <p>${remembered ? 'היחידה סומנה כמתורגלת. היא תופיע בהמשך לחזרה קצרה.' : 'היחידה סומנה כמתורגלת וגם לחזרה נוספת. לא צריך לזכור הכול בניסיון הראשון.'}</p>
    <div class="english-actions"><a class="english-button english-primary" href="#/daily">חזרה לסדר היומי</a><a class="english-button" href="${ROOT}">לכל יחידות האנגלית</a></div>
    ${unit.review ? `<details class="english-extra-review"><summary>עוד חזרה קטנה, רק אם מתאים</summary><p>${mixed(unit.review.prompt)}</p><button type="button" class="english-button" data-english-action="review-answer" aria-expanded="false" aria-controls="english-review-answer">הצג תשובה לחזרה</button><p id="english-review-answer" hidden>${mixed(unit.review.answer)}</p></details>` : ''}</section>`;
}

function setupUnit(root, unit) {
  const region = root.querySelector('[data-english-stage]');
  const speechNote = root.querySelector('[data-english-speech-note]');
  const saveNote = root.querySelector('[data-english-save-note]');
  let currentUtterance, disposed = false, finished = false;

  function stopSpeech() {
    if (currentUtterance) {
      currentUtterance.onstart = currentUtterance.onend = currentUtterance.onerror = null;
      try { globalThis.speechSynthesis?.cancel(); } catch { /* Some browsers expose a disabled engine. */ }
      currentUtterance = null;
    }
  }

  function speak(text) {
    stopSpeech();
    const synth = globalThis.speechSynthesis, Utterance = globalThis.SpeechSynthesisUtterance;
    if (!synth || typeof Utterance !== 'function') {
      speechNote.textContent = 'השמעה אינה זמינה בדפדפן הזה. אפשר להמשיך בקריאה ובאמירת המשפט בקול.';
      return;
    }
    try {
      const voices = synth.getVoices();
      const voice = voices.find(v => /^en-US$/i.test(v.lang)) || voices.find(v => /^en(?:[-_]|$)/i.test(v.lang));
      if (voices.length && !voice) {
        speechNote.textContent = 'לא נמצא קול אנגלי במכשיר. אפשר להמשיך בקריאה ובאמירת המשפט בקול.';
        return;
      }
      const utterance = new Utterance(text);
      currentUtterance = utterance;
      utterance.lang = 'en-US'; utterance.rate = 0.85;
      if (voice) utterance.voice = voice;
      speechNote.textContent = 'מכינים את ההשמעה באנגלית…';
      utterance.onstart = () => { if (!disposed) speechNote.textContent = 'מושמע באנגלית…'; };
      utterance.onend = () => { if (!disposed) speechNote.textContent = 'אפשר להקשיב שוב או לומר את המילים בקול.'; currentUtterance = null; };
      utterance.onerror = () => { if (!disposed) speechNote.textContent = 'ההשמעה לא הצליחה במכשיר הזה. אפשר לנסות שוב או להמשיך בקריאה.'; currentUtterance = null; };
      synth.speak(utterance);
    } catch {
      currentUtterance = null;
      speechNote.textContent = 'ההשמעה אינה זמינה כרגע. אפשר להמשיך בקריאה ובאמירת המשפט בקול.';
    }
  }

  function show(content) {
    stopSpeech();
    speechNote.textContent = '';
    region.innerHTML = content;
    region.querySelector('[data-english-focus]')?.focus({preventScroll:true});
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || !root.contains(button)) return;
    if (button.dataset.englishSpeak) { speak(button.dataset.englishSpeak); return; }
    const action = button.dataset.englishAction;
    if (action === 'recall') show(recallContent(unit));
    if (action === 'learn') show(learnContent(unit));
    if (action === 'reveal') {
      root.querySelector('#english-answer').hidden = false;
      button.setAttribute('aria-expanded','true');
      button.hidden = true;
      root.querySelector('[data-english-answer-focus]')?.focus({preventScroll:true});
    }
    if ((action === 'remembered' || action === 'again') && !finished) {
      finished = true;
      const remembered = action === 'remembered';
      savePractice(unit.id, remembered);
      show(completeContent(unit, remembered));
      saveNote.textContent = storageNote();
    }
    if (action === 'review-answer') {
      root.querySelector('#english-review-answer').hidden = false;
      button.setAttribute('aria-expanded','true');
      button.hidden = true;
    }
  }
  root.addEventListener('click', onClick);
  return () => { disposed = true; root.removeEventListener('click', onClick); stopSpeech(); };
}

export async function englishPage(rest = []) {
  if (rest.length > 1) return null;
  const units = await loadUnits();
  if (!rest.length) return overviewPage(units);
  const unit = units.find(item => item.id === rest[0]);
  if (!unit) return null;
  const reviewed = progress().units[unit.id]?.practiced;
  return {
    title:unit.title+' · אנגלית', back:{href:ROOT,label:'לאנגלית'},
    html:`<article class="english-page" dir="rtl"><header class="english-header"><p class="english-label">אנגלית לחשמל וליום־יום · ${reviewed ? 'חזרה קצרה' : 'תרגול קצר'}</p><h1>${esc(unit.title)}</h1></header><div data-english-stage>${reviewed ? recallContent(unit) : learnContent(unit)}</div><p class="english-speech-note" data-english-speech-note role="status" aria-live="polite"></p><p class="english-save-note" data-english-save-note>${storageNote()}</p></article>`,
    setup(root) { return setupUnit(root, unit); }
  };
}

export async function searchEnglish(norm, raw) {
  const query = norm(raw);
  if (!query) return [];
  const terms = query.split(/\s+/);
  const units = await loadUnits();
  return units.filter(unit => {
    const text = norm(['אנגלית', unit.title, ...unit.words.flatMap(word => [word.en, word.he]), unit.sentence.en, unit.sentence.he].join(' '));
    return terms.every(term => text.includes(term));
  }).map(unit => [unit.id, unit.title+' · '+unit.words.map(word => word.en).join(' / ')]);
}
