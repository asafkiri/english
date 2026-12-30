import {createWindow} from '../formula-window.mjs?v=2';
import {pairRecording} from './recording.mjs';
export {pairedSource} from './recording.mjs';
// One media clock, including on seek, playback-rate changes and tab restoration.
const tracks = {
  theory01: () => import('./theory01.mjs?v=voice2'),
  theory02: () => import('./theory02.mjs'),
  theory03: () => import('./theory03.mjs'),
  theory04: () => import('./theory04.mjs?v=voice2'),
  theory05: () => import('./theory05.mjs'),
  capacitors05: () => import('./capacitors05.mjs'),
  theory06: () => import('./theory06.mjs?v=audio3'),
  theory07: () => import('./theory07.mjs?v=it4'),
  theory08: () => import('./theory08.mjs?v=voice2'),
  theory09: () => import('./theory09.mjs'),
  theory10: () => import('./theory10.mjs'),
  bus09: () => import('./bus09.mjs?v=2'),
  office09: () => import('./office09.mjs'),
  panels09: () => import('./panels09.mjs?v=panels3'),
  station: () => import('./station.mjs?v=4').then(m => ({...m.station(), recording:m.recording})),
  lighting: () => import('./lighting.mjs?v=shop26b'),
  protection: () => import('./protection.mjs'),
  powerfactor: () => import('./powerfactor.mjs'),
  compensation: () => import('./compensation.mjs?v=2'),
  banks: () => import('./banks.mjs?v=pages1'),
  factorreview: () => import('./factorreview.mjs?v=2'),
  ground: () => import('./ground.mjs?v=2'),
  isolated: () => import('./isolated.mjs?v=pages1'),
  insulation: () => import('./insulation.mjs?v=pages1'),
  earthreview: () => import('./earthreview.mjs'),
  origin: () => import('./origin.mjs?v=2'),
  design: () => import('./design.mjs?v=2'),
  physics: () => import('./physics.mjs?v=2')
};

// Shared diagrams are loaded by cue type, never by importing the other episodes.
const drawings = {
  triangle: () => import('./phasors.mjs'),
  connections: () => import('./connections.mjs'),
  decay: () => import('./decay.mjs?v=2'),
  magnetism: () => import('./magnetism.mjs'),
  appliance: () => import('./appliance.mjs'),
  earth: () => import('./earthing.mjs'),
  rcd: () => import('./rcd.mjs')
};

// Resolve only the drawings used by this recording. Listening requires none of them.
export async function timeline(name) {
  if (name === 'capacitors05') {
    const [track,review] = await Promise.all([tracks[name](),timeline('factorreview')]);
    return {...track.exercise(review), recording:track.recording};
  }
  if (/^theory\d+$/.test(name)) return { ...await tracks[name](), isTheory:true };
  if (['origin', 'design', 'physics'].includes(name)) {
    const [track, scenes, map] = await Promise.all([
      tracks[name](), import('./scenes.mjs'), name !== 'origin' && import('./network.mjs')
    ]);
    return { ...track, ...scenes, network: map?.network };
  }
  const [track, solutions] = await Promise.all([
    tracks[name](), ['factorreview','protection','lighting'].includes(name) && import('./solutions.mjs?v=3')
  ]);
  const used = new Set(track.cues.map(row => row[1]));
  const shared = new Map();
  await Promise.all([...used].filter(kind => Object.hasOwn(drawings, kind)).map(async kind => {
    const module = await drawings[kind]();
    shared.set(kind, module[kind]);
  }));
  function commonScene(kind, phase, t) {
    // R_A in the lesson's TT drawings, R_E in the formula from regulation 70.
    if (kind === 'earth') return shared.get(kind)(phase, t, name === 'insulation' ? 'E' : 'A');
    return shared.get(kind)?.(phase, t);
  }
  return { ...track, commonScene, lessonFormula: track.lessonFormula ?? solutions?.lessonFormula };
}

export function locate(rows, time) {
  // A seek to 1042.6 can read back as 1042.599998. Keep the cue, menu
  // and section together without advancing a frame even 1 ms early.
  const boundary = Number(time) + 0.00001;
  let lo = 0, hi = rows.length;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (rows[mid][0] <= boundary) lo = mid;
    else hi = mid;
  }
  return lo;
}

export function frame(track, kind, phase, seconds) {
  if (kind === 'route' || kind === 'gears') return track.network(kind, phase, seconds);
  return track.commonScene(kind, phase, seconds) ?? track.extra(kind, phase, seconds);
}

const booklet = 'https://www.guyai.co.il/formulas/mahat/nusachon-mahat-maarachot-hespek-97162-97164.pdf';
function showSource(box, ref) {
  box.replaceChildren();
  box.hidden = !ref;
  if (!ref) return;
  const {page, topic, detail, paper} = ref;
  function pageLink(n, label) {
    const link = document.createElement('a');
    link.href = booklet + '#page=' + n;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    link.setAttribute('aria-label', 'נוסחאון מה״ט פברואר 2026, עמוד ' + n + ', פתיחה בלשונית חדשה');
    return link;
  }
  if (page) box.append(pageLink(page, 'נוסחאון מה״ט · פברואר 2026 · עמ׳ ' + page + ' ↗'));
  const line = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = topic;
  if (ref.printed) {
    // Book citations stay outside the crop. Wrap between references so
    // each page number stays with its label, including on narrow phones.
    line.className = 'class-law';
    line.append(title);
    for (const item of detail.split(' · ')) {
      const part = document.createElement('span');
      part.textContent = item;
      line.append(part);
    }
    box.append(line);
    return;
  }
  if (topic) line.append(title, ' · ');
  if (paper) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = paper.label;
    button.dataset.paper = paper.id;
    button.setAttribute('aria-label', 'פתיחת ' + paper.label + ' · ' + paper.title);
    button.setAttribute('aria-haspopup', 'dialog');
    line.append(button, ' · ');
  }
  // A substitution may also cite an earlier calculation, e.g. the
  // generator on p.12 in the current formula on p.11. Exclude legal pages.
  const earlier = page && detail.match(/עמ׳ (\d{1,2})\b/);
  if (earlier) {
    line.append(detail.slice(0,earlier.index), pageLink(earlier[1], earlier[0]),
      detail.slice(earlier.index+earlier[0].length));
  } else line.append(detail);
  box.append(line);
}

const timestamp = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2,'0');
export function mount(panel, audio, track, label, initiallyWide = false, isolateNumbers) {
  const stage = panel.parentElement;
  const { chapters, cues, lessonFormula } = track;
  const lesson = panel.closest('#lesson-root');
  track.bindLesson?.(lesson);
  panel.innerHTML = `
    <div class="pod-tools">
      <select class="pod-jump" aria-label="מעבר לנושא בהקלטה"></select>
      <button type="button" class="pod-size" aria-label="הגדלת ההמחשה" aria-pressed="false">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/></svg>
      </button>
    </div>
    <div class="pod-board">
      <div class="pod-idea"></div>
      <svg class="pod-drawing" role="img" viewBox="0 0 720 430" direction="ltr"></svg>
      <div class="pod-explain">
        <div class="pod-booklet" hidden>
          <div class="pod-booklet-label"></div>
          <div class="pod-original" dir="ltr"></div>
        </div>
        <div class="pod-math" dir="ltr" hidden></div>
        <div class="pod-source" dir="rtl" hidden></div>
        <div class="pod-caption"></div>
        <button type="button" class="pod-proof" aria-haspopup="dialog" hidden>מאיפה הגיעה הנוסחה?</button>
      </div>
    </div>
    ${track.isTheory ? '<button type="button" class="pod-replay">חזרה לשלב</button>' : ''}`;
  const get = name => panel.querySelector('.pod-' + name);
  const menu = get('jump'), size = get('size'), svg = get('drawing'), math = get('math');
  const title = get('idea'), caption = get('caption'), reference = get('source');
  chapters.forEach(([start, topic]) => menu.add(new Option(timestamp(start) + ' · ' + topic, start)));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  // A class may be opened by a tab that still runs an earlier app.js.
  if (track.recording) pairRecording(track.recording)(panel, audio);
  track.tools?.(panel, audio, events.signal, isolateNumbers);
  const on = (el, type, call) => el.addEventListener(type, call, { signal: events.signal });
  const original = get('original'), booklet = get('booklet'), proofButton = get('proof');
  let proof, showProof;
  on(proofButton, 'click', () => {
    if (!proof) return;
    audio.pause();
    showProof ??= createWindow(panel);
    showProof(proofButton, proof.line, proof.proof);
  });
  const parts = track.sections?.map(([start, name]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    on(button, 'click', () => {
      audio.currentTime = start;
      refresh();
    });
    return button;
  });
  if (parts) {
    const strip = document.createElement('div');
    strip.className = 'pod-sections';
    strip.setAttribute('role','group');
    strip.setAttribute('aria-label', track.isTheory ? 'מעבר בין פרקי התיאוריה' : 'מעבר לסעיף בשאלה');
    strip.append(...parts);
    get('tools').after(strip);
  }
  let cue = -1, chapter = -1, lastFrame, lastTick = -1, raf = 0, inView = true;
  let sceneStart = 0;
  const replay = get('replay');
  if (replay) on(replay, 'click', () => {
    if (audio.readyState && Number.isFinite(audio.duration)) audio.currentTime = sceneStart;
  });
  function fit() {
    if (!math.hidden) fitLine(math);
    if (!booklet.hidden) fitLine(original);
  }
  function fitLine(math) {
    math.style.fontSize = '';
    const actual = Math.max(math.scrollWidth, math.querySelector('.katex-html')?.getBoundingClientRect().width || 0);
    if (actual > math.clientWidth && math.clientWidth) {
      math.style.fontSize = Math.max(13, parseFloat(getComputedStyle(math).fontSize) * (math.clientWidth - 4) / actual) + 'px';
    }
  }
  function sync() {
    const time = audio.currentTime || 0;
    const i = locate(cues, time), j = locate(chapters, time);
    const [, kind, phase, heading, description, source, ref] = cues[i];
    if (chapter !== j) menu.selectedIndex = chapter = j;
    const changed = cue !== i;
    if (changed) {
      cue = i;
      if (parts) {
        const active = locate(track.sections, time);
        parts.forEach((b, n) => b.setAttribute('aria-pressed', String(n === active)));
      }
      let first = i;
      // A new caption on an existing diagram should not restart the animation.
      while (first && cues[first - 1][1] === kind && cues[first - 1][2] === phase) --first;
      sceneStart = cues[first][0];
      title.textContent = heading;
      title.classList.toggle('pod-clarify', /^(?:תיקון|הבהרה|דיוק)(?: |$)/.test(heading));
      caption.textContent = description;
      track.onCue?.(panel, phase);
      svg.setAttribute('aria-label', heading + (/[?!]$/.test(heading) ? ' ' : '. ') + description);
      const formula = lessonFormula ? lessonFormula(source, lesson) : source;
      math.hidden = !formula;
      const origin = track.bookletStep?.(phase);
      booklet.hidden = !origin;
      if (origin) {
        if (globalThis.katex) original.innerHTML = katex.renderToString(origin.tex, { displayMode:true, throwOnError:false });
        else original.textContent = origin.tex;
      } else original.replaceChildren();
      proof = globalThis.HTMLDialogElement?.prototype.showModal && track.formulaHelp?.(source);
      proofButton.hidden = !proof;
      const citation = ref?.paper && panel.closest('.pod-series') ? {...ref, paper:null} : ref;
      showSource(reference, origin ? {page:origin.page, detail:origin.detail} : source && !formula ? null : citation);
      if (origin) get('booklet-label').replaceChildren(reference.firstElementChild);
      if (!reference.hidden) isolateNumbers?.(reference);
      if (caption.textContent.includes('עמ׳')) isolateNumbers?.(caption);
      if (formula) {
        if (globalThis.katex) math.innerHTML = katex.renderToString(formula, { displayMode: true, throwOnError: false });
        else math.textContent = formula;
      }
      fit();
      lastTick = -1;
    }
    // Quantize in media time, never add elapsed wall time to a simulated clock.
    const fps = track.framesPerSecond ?? 10;
    const tick = reduce.matches ? 60 * fps : Math.floor(Math.max(0, time - sceneStart) * fps);
    if (tick === lastTick) return;
    lastTick = tick;
    const seconds = tick / fps;
    if (track.paint) return track.paint(svg, phase, seconds, changed, reduce.matches);
    const content = frame(track, kind, phase, seconds);
    if (content !== lastFrame) {
      svg.innerHTML = content;
      lastFrame = content;
    }
    if (kind === 'plant') track.updatePlant(svg, phase, seconds);
  }
  function refresh() {
    cancelAnimationFrame(raf);
    if (!inView || document.hidden || events.signal.aborted) return;
    sync();
    if (!reduce.matches && !audio.paused && !audio.ended && audio.readyState >= 2)
      raf = requestAnimationFrame(refresh);
  }
  function expand(on) {
    stage.classList.toggle('pod-wide', on);
    document.documentElement.classList.toggle('pod-open', on);
    size.setAttribute('aria-pressed', String(on));
    size.setAttribute('aria-label', on ? 'חזרה לשיעור' : 'הגדלת ההמחשה');
    size.querySelector('path').setAttribute('d', on ? 'M5 5L19 19M5 19L19 5' : 'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15');
    if (on) {
      stage.setAttribute('role', 'dialog');
      stage.setAttribute('aria-modal', 'true');
      stage.setAttribute('aria-label', 'המחשות · ' + label);
      size.focus({preventScroll:true});
    } else {
      for (const k of ['role','aria-modal','aria-label']) stage.removeAttribute(k);
    }
    fit();
    refresh();
  }
  function markPaper(viewer) {
    if (!viewer || !track.markPaper) return;
    const time = audio.currentTime;
    track.markPaper(viewer, locate(track.sections, time), cues[locate(cues, time)][2]);
  }
  if (track.markPaper) on(audio, 'paperopen', e => markPaper(e.detail));
  on(reference, 'click', async event => {
    const target = event.target.closest('a,button');
    if (!target) return;
    audio.pause();
    if (!target.dataset.paper) return;
    const card = lesson.querySelector('[data-exam-question="' + target.dataset.paper + '"]');
    const {openQuestion} = await import('../private-question.mjs?v=4');
    if (card && target.isConnected) markPaper(openQuestion(stage, card, target));
  });
  on(size, 'click', () => expand(!stage.classList.contains('pod-wide')));
  on(document, 'keydown', e => {
    if (!stage.classList.contains('pod-wide') || e.target.closest?.('.fi-paper')) return;
    if (e.key === 'Escape') { expand(false); size.focus(); }
    if (e.key === 'Tab') {
      const last = Array.from(stage.querySelectorAll('button')).at(-1);
      if (e.shiftKey && document.activeElement === menu) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); menu.focus(); }
    }
  });
  function setReady() {
    menu.disabled = !audio.readyState;
    if (replay) replay.disabled = menu.disabled;
    parts?.forEach(b => { b.disabled = menu.disabled; });
  }
  setReady();
  on(audio, 'loadedmetadata', () => { setReady(); refresh(); });
  on(menu, 'change', () => { audio.currentTime = Number(menu.value); refresh(); });
  for (const e of ['play','playing','pause','timeupdate','seeking','seeked','ended','ratechange']) on(audio, e, refresh);
  on(document, 'visibilitychange', refresh);
  on(reduce, 'change', refresh);
  on(window, 'resize', fit);
  const resize = new ResizeObserver(fit);
  resize.observe(panel);
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    refresh();
  });
  observer.observe(panel);
  // A saved position can land on an equation before the exercise card is ready.
  // The audio and illustration can start immediately, even on a slow connection.
  let cards;
  if (lessonFormula && lesson) {
    cards = new MutationObserver(() => {
      if (cues[cue]?.[5]?.startsWith('bank:')) {
        cue = -1;
        refresh();
      }
    });
    lesson.querySelectorAll('[data-exam-question]').forEach(el => cards.observe(el, {childList:true}));
  }
  if (initiallyWide) expand(true);
  sync();
  refresh();
  return { dispose() {
    events.abort();
    cancelAnimationFrame(raf);
    observer.disconnect();
    resize.disconnect();
    cards?.disconnect();
    if (stage.classList.contains('pod-wide')) expand(false);
  }};
}
