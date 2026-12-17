// One media clock, including on seek, playback-rate changes and tab restoration.
const tracks = {
  ground: () => import('./ground.mjs'),
  isolated: () => import('./isolated.mjs'),
  insulation: () => import('./insulation.mjs'),
  earthreview: () => import('./earthreview.mjs'),
  origin: () => import('./origin.mjs'),
  design: () => import('./design.mjs'),
  physics: () => import('./physics.mjs')
};

// Resolve only the drawings used by this recording. Listening requires none of them.
export async function timeline(name) {
  if (['origin', 'design', 'physics'].includes(name)) {
    const [track, scenes, map] = await Promise.all([
      tracks[name](), import('./scenes.mjs'), name !== 'origin' && import('./network.mjs')
    ]);
    return { ...track, ...scenes, network: map?.network };
  }
  const track = await tracks[name]();
  const used = new Set(track.cues.map(row => row[1]));
  const [wiring, machine, sensor] = await Promise.all([
    used.has('earth') && import('./earthing.mjs'),
    used.has('appliance') && import('./appliance.mjs'),
    used.has('rcd') && import('./rcd.mjs')
  ]);
  function commonScene(kind, phase, t) {
    // R_A in the lesson's TT drawings, R_E in the formula from regulation 70.
    if (kind === 'earth') return wiring.earth(phase, t, name === 'insulation' ? 'E' : 'A');
    if (kind === 'appliance') return machine.appliance(phase, t);
    if (kind === 'rcd') return sensor.rcd(phase, t);
  }
  return { ...track, commonScene };
}

export function locate(rows, time) {
  let lo = 0, hi = rows.length;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (rows[mid][0] <= time) lo = mid;
    else hi = mid;
  }
  return lo;
}

export function frame(track, kind, phase, seconds) {
  if (kind === 'route' || kind === 'gears') return track.network(kind, phase, seconds);
  return track.commonScene(kind, phase, seconds) ?? track.extra(kind, phase, seconds);
}

const timestamp = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2,'0');
export function mount(panel, audio, track, label, initiallyWide = false) {
  const stage = panel.parentElement;
  const { chapters, cues } = track;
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
        <div class="pod-math" dir="ltr" hidden></div>
        <div class="pod-caption"></div>
      </div>
    </div>`;
  const get = name => panel.querySelector('.pod-' + name);
  const menu = get('jump'), size = get('size'), svg = get('drawing'), math = get('math');
  const title = get('idea'), caption = get('caption');
  chapters.forEach(([start, topic]) => menu.add(new Option(timestamp(start) + ' · ' + topic, start)));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const on = (el, type, call) => el.addEventListener(type, call, { signal: events.signal });
  let cue = -1, chapter = -1, lastFrame, lastTick = -1, raf = 0, inView = true;
  let sceneStart = 0;
  function fit() {
    if (math.hidden) return;
    math.style.fontSize = '';
    const actual = Math.max(math.scrollWidth, math.querySelector('.katex-html')?.getBoundingClientRect().width || 0);
    if (actual > math.clientWidth && math.clientWidth) {
      math.style.fontSize = Math.max(13, parseFloat(getComputedStyle(math).fontSize) * (math.clientWidth - 4) / actual) + 'px';
    }
  }
  function sync() {
    const time = audio.currentTime || 0;
    const i = locate(cues, time), j = locate(chapters, time);
    const [, kind, phase, heading, description, formula] = cues[i];
    if (chapter !== j) menu.selectedIndex = chapter = j;
    if (cue !== i) {
      cue = i;
      let first = i;
      // A new caption on an existing diagram should not restart the animation.
      while (first && cues[first - 1][1] === kind && cues[first - 1][2] === phase) --first;
      sceneStart = cues[first][0];
      title.textContent = heading;
      caption.textContent = description;
      svg.setAttribute('aria-label', heading + (/[?!]$/.test(heading) ? ' ' : '. ') + description);
      math.hidden = !formula;
      if (formula) {
        if (globalThis.katex) math.innerHTML = katex.renderToString(formula, { displayMode: true, throwOnError: false });
        else math.textContent = formula;
        fit();
      }
      lastTick = -1;
    }
    // Quantize in media time, never add elapsed wall time to a simulated clock.
    const tick = reduce.matches ? 600 : Math.floor(Math.max(0, time - sceneStart) * 10);
    if (tick === lastTick) return;
    lastTick = tick;
    const seconds = tick / 10;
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
  on(size, 'click', () => expand(!stage.classList.contains('pod-wide')));
  on(document, 'keydown', e => {
    if (!stage.classList.contains('pod-wide')) return;
    if (e.key === 'Escape') { expand(false); size.focus(); }
    if (e.key === 'Tab') {
      const last = Array.from(stage.querySelectorAll('button')).at(-1);
      if (e.shiftKey && document.activeElement === menu) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); menu.focus(); }
    }
  });
  menu.disabled = !audio.readyState;
  on(audio, 'loadedmetadata', () => { menu.disabled = false; refresh(); });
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
  if (initiallyWide) expand(true);
  sync();
  refresh();
  return { dispose() {
    events.abort();
    cancelAnimationFrame(raf);
    observer.disconnect();
    resize.disconnect();
    if (stage.classList.contains('pod-wide')) expand(false);
  }};
}
