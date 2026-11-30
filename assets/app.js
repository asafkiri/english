/* הלימודים שלי: the whole site in one script.
   content/catalog.json lists the topics, their lessons and the concepts for search;
   each lesson is an HTML file with its sections and its questions (see README.md).
   Addresses: #/ home, #/<topic> lessons of a topic, #/<topic>/<n>[/<place>] a lesson,
   #/concepts every concept. */
(function () {
  'use strict';

  const STORE = 'studySite.v1.';
  const app = document.getElementById('app');
  const header = document.querySelector('.site-header');
  const searchInput = document.getElementById('search-input');
  const searchPanel = document.getElementById('search-panel');

  let catalog = null;
  let concepts = [];               // catalog concepts with their normalized forms
  const lessonCache = new Map();   // "topic/n" -> Promise of the parsed lesson
  let textIndex = null;            // Promise of every lesson section's text, for search
  let shownLesson = null;          // "topic/n" of the lesson on screen

  /* ---------- small helpers */

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function load(key) {
    try { const v = localStorage.getItem(STORE + key); return v ? JSON.parse(v) : null; } catch (_) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(STORE + key, JSON.stringify(value)); } catch (_) { /* private mode: nothing is kept */ }
  }

  function tex(src, display) {
    if (typeof katex === 'undefined') return `<span class="tex-raw" dir="ltr">${esc(src)}</span>`;
    return katex.renderToString(src, { displayMode: !!display, throwOnError: false });
  }
  // text with \( ... \) formulas, as written in questions and concept definitions
  function rich(s) {
    return String(s).split(/\\\(([\s\S]+?)\\\)/).map((part, i) => (i % 2 ? tex(part) : esc(part))).join('');
  }
  function renderMath(root) {
    root.querySelectorAll('.tex, .tex-block').forEach(el => {
      el.innerHTML = tex(el.textContent, el.classList.contains('tex-block'));
    });
  }

  // Ranges and amounts with Latin units ("60–100 A", "3 × 630 A", "L1–N", "20 ms", "עמ׳ 372–373") read left to right,
  // as in the printed summaries. Inside Hebrew text the bidi algorithm would show "60–100 A" as "A 100–60",
  // so each such run is isolated in <bdi dir="ltr">.
  const LTR_RUN = /[A-Za-z\d][\w.,²³°Ωµ]*(?:\s?[–\-×]\s?[A-Za-z\d][\w.,²³°Ωµ]*)+(?:\s[A-Za-zΩµ][A-Za-z²³\/Ω]*)?|\d[\d.,]*\s[A-Za-zΩµ][A-Za-z²³\/Ω]*/g;
  const NOT_PROSE = '.katex, .tex-raw, svg, script, style, bdi, code, pre, textarea';
  function isolateNumbers(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      LTR_RUN.lastIndex = 0;
      if (/\d/.test(n.data) && LTR_RUN.test(n.data) && !n.parentElement.closest(NOT_PROSE)) nodes.push(n);
    }
    for (const node of nodes) {
      const text = node.data, frag = document.createDocumentFragment();
      let last = 0;
      for (const m of text.matchAll(LTR_RUN)) {
        if (!/\d/.test(m[0])) continue;
        frag.append(text.slice(last, m.index));
        const bdi = document.createElement('bdi');
        bdi.dir = 'ltr';
        bdi.textContent = m[0];
        frag.append(bdi);
        last = m.index + m[0].length;
      }
      if (!last) continue;
      frag.append(text.slice(last));
      node.replaceWith(frag);
    }
  }

  const fmtDate = iso => { const [y, m, d] = iso.split('-'); return `${+d}.${+m}.${y}`; };
  const lessonKey = (topic, lesson) => `${topic.id}/${lesson.n}`;
  const lessonHref = (topic, lesson, place) => `#/${topic.id}/${lesson.n}` + (place ? `/${place}` : '');

  function setTitle(title) {
    document.title = title ? `${title} · ${catalog.site.title}` : catalog.site.title;
  }
  function crumbs(items) {
    const sep = ' <span aria-hidden="true">›</span> ';
    return `<nav class="crumbs" aria-label="מיקום"><a href="#/">ראשי</a>${items.map(it =>
      sep + (it.href ? `<a href="${it.href}">${esc(it.label)}</a>` : `<span aria-current="page">${esc(it.label)}</span>`)
    ).join('')}</nav>`;
  }
  function findLesson(where) {
    const [topicId, n, place] = where.split('/');
    const topic = catalog.topics.find(t => t.id === topicId);
    const lesson = topic && topic.lessons.find(l => String(l.n) === n);
    return { topic, lesson, place };
  }
  function whereLabel(topic, lesson) {
    return topic && lesson ? `${topic.title} · שיעור ${lesson.n}: ${lesson.title}` : '';
  }
  // a concept is explained in one place or in several ("topic/n/id", the main one first)
  const placesOf = c => (Array.isArray(c.where) ? c.where : [c.where]);
  // in a lesson that explains it, a concept leads to that lesson's explanation
  function bestPlace(c) {
    const places = placesOf(c);
    return (shownLesson && places.find(p => p.startsWith(shownLesson + '/'))) || places[0];
  }
  function placesLabel(c, chosen) {
    const { topic, lesson } = findLesson(chosen);
    const others = placesOf(c).filter(p => p !== chosen).map(p => findLesson(p)).filter(o => o.lesson);
    const more = others.map(o => (o.topic === topic ? `שיעור ${o.lesson.n}` : `${o.topic.title}, שיעור ${o.lesson.n}`));
    return whereLabel(topic, lesson) + (more.length ? ` · גם ב${more.join(' וב')}` : '');
  }

  /* ---------- lessons */

  function fetchLesson(topic, lesson) {
    const key = lessonKey(topic, lesson);
    if (!lessonCache.has(key)) {
      const job = fetch(lesson.file, { cache: 'no-cache' })
        .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
        .then(html => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const quizEl = doc.getElementById('quiz-data');
          const quiz = quizEl ? JSON.parse(quizEl.textContent) : [];
          if (quizEl) quizEl.remove();
          const footer = doc.querySelector('footer.lesson-sources');
          const footerHtml = footer ? footer.outerHTML : '';
          if (footer) footer.remove();
          const sections = [...doc.querySelectorAll('section[id][data-title]')].map(s => ({ id: s.id, title: s.dataset.title }));
          // where each id sits: its order in the lesson and the section around it
          const places = {};
          [...doc.body.querySelectorAll('[id]')].forEach((el, order) => {
            const section = el.closest('section[id][data-title]');
            places[el.id] = { order, section: section ? section.id : null };
          });
          return { body: doc.body.innerHTML, footer: footerHtml, quiz, sections, places };
        });
      job.catch(() => lessonCache.delete(key));
      lessonCache.set(key, job);
    }
    return lessonCache.get(key);
  }

  /* ---------- pages */

  function showHome() {
    shownLesson = null;
    setTitle(null);
    app.innerHTML = `
      <section class="hero">
        <h1 tabindex="-1">${esc(catalog.site.title)}</h1>
        <p>${esc(catalog.site.tagline)}</p>
      </section>
      <h2 class="list-title">נושאים</h2>
      <div class="cards">${catalog.topics.map(topicCard).join('')}</div>
      <a class="card concepts-link" href="#/concepts"><strong>כל המושגים</strong><span>${concepts.length} מושגים מכל השיעורים, לפי סדר הא״ב</span></a>`;
    isolateNumbers(app);
    window.scrollTo(0, 0);
  }
  function topicCard(t) {
    const n = t.lessons.length;
    const last = t.lessons[n - 1];
    const count = n === 0 ? 'עוד אין שיעורים' : n === 1 ? 'שיעור אחד' : `${n} שיעורים`;
    return `<a class="card topic-card" href="#/${t.id}" style="--accent: var(--${esc(t.color || 'teal')})">
      <span class="topic-title">${esc(t.title)}</span>
      ${t.subtitle ? `<span class="muted small">${esc(t.subtitle)}</span>` : ''}
      <span class="topic-meta">${count}${last ? ` · אחרון: ${esc(last.title)}` : ''}</span>
    </a>`;
  }

  function showTopic(topic) {
    shownLesson = null;
    setTitle(topic.title);
    app.innerHTML = `${crumbs([{ label: topic.title }])}
      <header class="page-head"><h1 tabindex="-1">${esc(topic.title)}</h1>${topic.subtitle ? `<p class="muted">${esc(topic.subtitle)}</p>` : ''}</header>
      <ol class="lesson-list">${topic.lessons.map(l => lessonItem(topic, l)).join('')}</ol>`;
    isolateNumbers(app);
    window.scrollTo(0, 0);
  }
  function lessonItem(topic, l) {
    const result = load('quiz.' + lessonKey(topic, l));
    const meta = [fmtDate(l.date)];
    const parts = audioParts(l);
    if (parts.length) meta.push(parts.length > 1 ? `🎧 פודקאסט, ${parts.length} חלקים` : '🎧 פודקאסט');
    return `<li><a class="card lesson-card" href="${lessonHref(topic, l)}">
      <span class="lesson-num">${l.n}</span>
      <span class="lesson-info">
        <span class="lesson-title">${esc(l.title)}</span>
        <span class="muted small">${meta.join(' · ')}${result ? ` · <span class="badge">שאלות: ${result.correct} מתוך ${result.total}</span>` : ''}</span>
        ${l.summary ? `<span class="lesson-summary">${esc(l.summary)}</span>` : ''}
      </span>
    </a></li>`;
  }

  async function showLesson(topic, lesson, place) {
    const key = lessonKey(topic, lesson);
    if (shownLesson === key && document.getElementById('lesson-root')) { goToPlace(place); return; }
    shownLesson = key;
    setTitle(lesson.title);
    const trail = crumbs([{ href: `#/${topic.id}`, label: topic.title }, { label: `שיעור ${lesson.n}` }]);
    app.innerHTML = `${trail}<p class="loading">טוען את השיעור…</p>`;
    let data;
    try {
      data = await fetchLesson(topic, lesson);
    } catch (_) {
      if (shownLesson !== key) return;
      shownLesson = null;
      app.innerHTML = `${trail}<p class="error">לא הצלחתי לטעון את השיעור. כדאי לבדוק את החיבור לאינטרנט ולנסות שוב.</p>
        <button type="button" class="btn" id="retry">לנסות שוב</button>`;
      document.getElementById('retry').addEventListener('click', route);
      return;
    }
    if (shownLesson !== key) return; // moved on while it loaded

    const i = topic.lessons.indexOf(lesson);
    const prev = topic.lessons[i - 1], next = topic.lessons[i + 1];
    const here = lessonConcepts(topic, lesson, data);
    const toc = data.sections.map(s => `<li><a href="${lessonHref(topic, lesson, s.id)}">${esc(s.title)}</a></li>`).join('')
      + (here.length ? `<li><a href="${lessonHref(topic, lesson, 'lesson-concepts')}">מושגים בשיעור</a></li>` : '')
      + (data.quiz.length ? `<li><a href="${lessonHref(topic, lesson, 'quiz')}">שאלות הבנה</a></li>` : '');
    app.innerHTML = `${trail}
      <article class="lesson" id="lesson-root">
        <header class="lesson-head">
          <div class="lesson-kicker">${esc(topic.title)} · שיעור ${lesson.n}</div>
          <h1 tabindex="-1">${esc(lesson.title)}</h1>
          <div class="lesson-meta">${fmtDate(lesson.date)}</div>
        </header>
        ${audioParts(lesson).length ? podcastHtml(audioParts(lesson)) : ''}
        <nav class="toc" aria-label="בשיעור הזה"><details${window.innerWidth > 640 ? ' open' : ''}><summary>בשיעור הזה</summary><ol>${toc}</ol></details></nav>
        <div class="lesson-body">${data.body}</div>
        ${here.length ? conceptsHtml(here, data) : ''}
        ${data.quiz.length ? quizHtml(data.quiz) : ''}
        ${data.footer}
        <nav class="lesson-nav" aria-label="שיעורים סמוכים">
          ${prev ? `<a class="card prev" href="${lessonHref(topic, prev)}"><span>השיעור הקודם</span>${esc(prev.title)}</a>` : ''}
          ${next ? `<a class="card next" href="${lessonHref(topic, next)}"><span>השיעור הבא</span>${esc(next.title)}</a>` : ''}
        </nav>
      </article>`;

    const root = document.getElementById('lesson-root');
    // links inside the lesson are written as href="#place"
    root.querySelectorAll('a[href^="#"]').forEach(a => {
      const href = a.getAttribute('href');
      if (!href.startsWith('#/')) a.setAttribute('href', lessonHref(topic, lesson, href.slice(1)));
    });
    renderMath(root);
    isolateNumbers(root);
    if (data.quiz.length) setupQuiz(root.querySelector('.quiz'), data.quiz, key, topic, lesson);
    if (audioParts(lesson).length) setupPodcast(root.querySelector('.podcast'), key, audioParts(lesson));
    goToPlace(place);
  }

  // the catalog's concepts that are explained in this lesson, in the order they come up
  function lessonConcepts(topic, lesson, data) {
    const prefix = `${topic.id}/${lesson.n}/`;
    return catalog.concepts
      .map(c => {
        const where = placesOf(c).find(p => p.startsWith(prefix));
        return where && { c, where, place: data.places[where.slice(prefix.length)] };
      })
      .filter(x => x && x.place)
      .sort((a, b) => a.place.order - b.place.order);
  }
  function conceptsHtml(list, data) {
    const groups = [];
    for (const { c, where, place } of list) {
      let group = groups[groups.length - 1];
      if (!group || group.section !== place.section) {
        const section = data.sections.find(s => s.id === place.section);
        group = { section: place.section, title: section ? section.title : '', items: [] };
        groups.push(group);
      }
      group.items.push({ c, where });
    }
    return `<section class="lesson-concepts" id="lesson-concepts">
      <h2>מושגים בשיעור</h2>
      <p class="muted">${list.length} מושגים, לפי הסדר בשיעור. לחיצה על מושג מובילה להסבר שלו בסיכום.</p>
      ${groups.map(g => `
        ${g.title ? `<h3 class="concept-group">${esc(g.title)}</h3>` : ''}
        <ul class="concept-rows">${g.items.map(({ c, where }) => `
          <li><a href="#/${esc(where)}"><span class="concept-term">${esc(c.term)}</span><span class="concept-def">${rich(c.def)}</span></a></li>`).join('')}
        </ul>`).join('')}
    </section>`;
  }

  function goToPlace(place) {
    const el = place && document.getElementById(place);
    if (!el) { window.scrollTo(0, 0); return; }
    for (let p = el.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true;
    el.scrollIntoView({ block: 'start' });
    el.classList.remove('flash');
    void el.offsetWidth; // restart the animation
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 2700);
  }

  function showConcepts() {
    shownLesson = null;
    setTitle('כל המושגים');
    const sorted = [...catalog.concepts].sort((a, b) => a.term.localeCompare(b.term, 'he'));
    app.innerHTML = `${crumbs([{ label: 'כל המושגים' }])}
      <header class="page-head"><h1 tabindex="-1">כל המושגים</h1><p class="muted">המושגים מכל השיעורים, לפי סדר הא״ב. בכל שיעור יש גם רשימה של המושגים שלו. לחיצה על מושג מובילה להסבר שלו בסיכום.</p></header>
      <ul class="concept-list">${sorted.map(c => {
        const place = placesOf(c)[0];
        return `<li><a class="card concept-card" href="#/${esc(place)}">
          <span class="concept-term">${esc(c.term)}</span>
          <span class="concept-def">${rich(c.def)}</span>
          <span class="muted small">${esc(placesLabel(c, place))}</span>
        </a></li>`;
      }).join('')}</ul>`;
    isolateNumbers(app);
    window.scrollTo(0, 0);
  }

  function showNotFound() {
    shownLesson = null;
    setTitle('לא נמצא');
    app.innerHTML = `${crumbs([{ label: 'לא נמצא' }])}<p>הדף הזה לא קיים. אפשר לחזור <a href="#/">לדף הראשי</a>.</p>`;
    window.scrollTo(0, 0);
  }

  /* ---------- questions */

  function quizHtml(quiz) {
    return `<section class="quiz" id="quiz">
      <h2>שאלות הבנה</h2>
      <p class="quiz-intro">${quiz.length} שאלות של כן ולא. אחרי טעות מופיע הסבר, עם קישור למקום בסיכום.</p>
      <ol class="quiz-list">${quiz.map((q, i) => `
        <li class="q" data-i="${i}">
          <p class="q-text">${rich(q.q)}</p>
          <div class="q-actions" role="group" aria-label="תשובה">
            <button type="button" class="q-btn" data-answer="yes">כן</button>
            <button type="button" class="q-btn" data-answer="no">לא</button>
          </div>
          <div class="q-feedback" aria-live="polite"></div>
        </li>`).join('')}
      </ol>
      <div class="quiz-summary" aria-live="polite"></div>
    </section>`;
  }

  function setupQuiz(el, quiz, key, topic, lesson) {
    const answers = quiz.map(() => null); // true = right, false = wrong
    const summary = el.querySelector('.quiz-summary');
    el.addEventListener('click', e => {
      const btn = e.target.closest('.q-btn');
      if (btn) { answer(btn); return; }
      const again = e.target.closest('[data-again]');
      if (again) reset(again.dataset.again);
    });

    function answer(btn) {
      const item = btn.closest('.q');
      const i = Number(item.dataset.i);
      if (answers[i] !== null) return;
      const q = quiz[i];
      const right = (btn.dataset.answer === 'yes') === q.a;
      answers[i] = right;
      item.classList.add(right ? 'right' : 'wrong');
      item.querySelectorAll('.q-btn').forEach(b => {
        b.disabled = true;
        b.classList.toggle('chosen', b === btn);
        b.classList.toggle('correct', (b.dataset.answer === 'yes') === q.a);
      });
      const more = q.ref ? `<p><a class="q-ref" href="${lessonHref(topic, lesson, q.ref)}">לקריאה בסיכום</a></p>` : '';
      item.querySelector('.q-feedback').innerHTML = right
        ? `<p class="q-verdict">נכון!</p><details><summary>למה?</summary><p>${rich(q.explain)}</p>${more}</details>`
        : `<p class="q-verdict">לא נכון. התשובה היא ״${q.a ? 'כן' : 'לא'}״.</p><p>${rich(q.explain)}</p>${more}`;
      isolateNumbers(item.querySelector('.q-feedback'));
      update();
    }

    function update() {
      if (answers.some(a => a === null)) { summary.innerHTML = ''; return; }
      const correct = answers.filter(Boolean).length;
      save('quiz.' + key, { correct, total: quiz.length, date: new Date().toISOString().slice(0, 10) });
      summary.innerHTML = `<p><strong>${correct} נכונות מתוך ${quiz.length}.</strong>${correct === quiz.length ? ' כל הכבוד!' : ''}</p>
        <div class="quiz-actions">
          ${correct < quiz.length ? '<button type="button" class="btn" data-again="wrong">לענות שוב על הטעויות</button>' : ''}
          <button type="button" class="btn ghost" data-again="all">להתחיל מחדש</button>
        </div>`;
    }

    function reset(which) {
      let first = null;
      el.querySelectorAll('.q').forEach(item => {
        const i = Number(item.dataset.i);
        if (which === 'wrong' && answers[i] !== false) return;
        answers[i] = null;
        item.classList.remove('right', 'wrong');
        item.querySelectorAll('.q-btn').forEach(b => { b.disabled = false; b.classList.remove('chosen', 'correct'); });
        item.querySelector('.q-feedback').innerHTML = '';
        first = first || item;
      });
      summary.innerHTML = '';
      if (first) first.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }

  /* ---------- podcast */

  const SPEEDS = [1, 1.25, 1.5, 1.75, 2];
  // a lesson's podcast in the catalog: one file, or a list of parts, each a file or {"title", "file"}
  function audioParts(lesson) {
    if (!lesson.audio) return [];
    // a part is a file, or {title, file}; the buttons say "חלק 1", "חלק 2", … and a title, when given,
    // is shown in full under them for the part that is on
    return [].concat(lesson.audio).map((p, i) => typeof p === 'string'
      ? { label: `חלק ${i + 1}`, title: '', file: p }
      : { label: `חלק ${i + 1}`, title: p.title || '', file: p.file });
  }
  function podcastHtml(parts) {
    return `<section class="card podcast" aria-label="פודקאסט השיעור">
      <h2>🎧 פודקאסט השיעור${parts.length > 1 ? ` <span class="pod-count">${parts.length} חלקים</span>` : ''}</h2>
      ${parts.length > 1 ? `<div class="pod-parts" role="group" aria-label="חלקי הפודקאסט">${parts.map((p, i) =>
        `<button type="button" class="pod-part" data-part="${i}" aria-pressed="false"${p.title ? ` title="${esc(p.title)}"` : ''}>${esc(p.label)}</button>`).join('')}</div>` : ''}
      ${parts.some(p => p.title) ? '<p class="pod-now" aria-live="polite"></p>' : ''}
      <audio controls preload="metadata" src="${esc(parts[0].file)}"></audio>
      <div class="speeds" role="group" aria-label="מהירות השמעה"><span class="speeds-label">מהירות:</span>
        ${SPEEDS.map(s => `<button type="button" class="speed" data-speed="${s}">${s}×</button>`).join('')}
      </div>
    </section>`;
  }
  function setupPodcast(el, key, parts) {
    const audio = el.querySelector('audio');
    const setSpeed = s => {
      audio.defaultPlaybackRate = s;
      audio.playbackRate = s;
      el.querySelectorAll('.speed').forEach(b => b.classList.toggle('on', Number(b.dataset.speed) === s));
    };
    setSpeed(load('speed') || 1);

    // each part remembers where the last listen stopped; a lesson with parts also remembers which part
    const posKey = i => parts.length > 1 ? `pos.${key}.${i}` : `pos.${key}`;
    let part = 0, saved = 0;
    function choose(i, play) {
      part = i;
      saved = 0;
      if (parts.length > 1) save('part.' + key, i);
      el.querySelectorAll('.pod-part').forEach(b => {
        const on = Number(b.dataset.part) === i;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      const now = el.querySelector('.pod-now');
      if (now) {
        now.innerHTML = parts[i].title
          ? `<span class="pod-now-n">${esc(parts[i].label)}</span> ${esc(parts[i].title)}` : '';
      }
      if (audio.getAttribute('src') !== parts[i].file) audio.setAttribute('src', parts[i].file);
      if (play) audio.play().catch(() => { /* the browser may ask for a tap first */ });
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('.speed');
      if (b) { const s = Number(b.dataset.speed); setSpeed(s); save('speed', s); }
      const p = e.target.closest('.pod-part');
      if (p && Number(p.dataset.part) !== part) {
        const playing = !audio.paused;
        save(posKey(part), audio.currentTime);
        choose(Number(p.dataset.part), playing);
      }
    });
    audio.addEventListener('loadedmetadata', () => {
      const t = load(posKey(part));
      if (t > 5 && t < audio.duration - 5) audio.currentTime = t;
    });
    audio.addEventListener('timeupdate', () => {
      if (Math.abs(audio.currentTime - saved) >= 5) { saved = audio.currentTime; save(posKey(part), saved); }
    });
    audio.addEventListener('pause', () => { if (!audio.ended) save(posKey(part), audio.currentTime); });
    audio.addEventListener('ended', () => {
      save(posKey(part), 0);
      if (part < parts.length - 1) choose(part + 1, true); // on to the next part
    });
    const last = Number(load('part.' + key)) || 0;
    choose(parts.length > 1 && last < parts.length ? last : 0, false);
  }

  /* ---------- search */

  const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
  // Folds text for matching: no niqqud or quote marks, final letters as regular ones,
  // lower case, punctuation as single spaces. map[i] is where text[i] came from in raw.
  function normalize(raw) {
    let text = '';
    const map = [];
    for (let i = 0; i < raw.length; i++) {
      let c = raw[i];
      if (/[֑-ֽֿ-ׇ]/.test(c)) continue;
      if (/['"`׳״]/.test(c)) continue;
      if (/[\s־\-–—_/\\.,:;!?()[\]{}·|]/.test(c)) c = ' ';
      else c = FINALS[c] || c.toLowerCase();
      if (c === ' ' && (text === '' || text.endsWith(' '))) continue;
      text += c;
      map.push(i);
    }
    return { text, map };
  }
  const norm = s => normalize(s).text.trim();
  const escapeRe = s => s.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&');
  const PREFIXES = 'והבכלמש';
  // Hebrew glues ו, ה, ב, כ, ל, מ, ש to the word: also try without them
  function variants(q) {
    const out = [[q, 1]];
    if (q.length >= 3 && PREFIXES.includes(q[0])) out.push([q.slice(1), 0.9]);
    if (q.length >= 4 && PREFIXES.includes(q[0]) && PREFIXES.includes(q[1])) out.push([q.slice(2), 0.85]);
    return out;
  }
  const startsWord = (text, q) => text.split(' ').some(w => w.startsWith(q));
  function score(text, q, whole) {
    if (!text) return 0;
    if (text === q) return 100;
    if (text.startsWith(q)) return 80;
    if (startsWord(text, q)) return 70;
    // inside a word only for what was typed, not for a guess with a letter taken off
    if (whole && q.length >= 2 && text.includes(q)) return 50;
    return 0;
  }
  function searchConcepts(raw) {
    const q = norm(raw);
    if (!q) return [];
    const found = [];
    for (const e of concepts) {
      let best = 0;
      for (const [v, weight] of variants(q)) {
        const whole = v === q;
        best = Math.max(best, score(e.term, v, whole) * weight);
        for (const a of e.aliases) best = Math.max(best, score(a, v, whole) * 0.95 * weight);
        if (v.length >= 3 && startsWord(e.def, v)) best = Math.max(best, 20 * weight);
      }
      // between equally good matches (an exact alias against an exact name, say "Ik" and "IK"),
      // the concept of the lesson on screen comes first; a clearly better match still wins
      if (best > 0 && shownLesson && placesOf(e.c).some(p => p.startsWith(shownLesson + '/'))) best += 8;
      if (best > 0) found.push({ c: e.c, best });
    }
    found.sort((a, b) => b.best - a.best || a.c.term.length - b.c.term.length);
    return found.slice(0, 8).map(f => f.c);
  }

  function ensureTextIndex() {
    if (!textIndex) {
      const jobs = [];
      for (const t of catalog.topics) {
        for (const l of t.lessons) jobs.push(fetchLesson(t, l).then(d => ({ t, l, d }), () => null));
      }
      textIndex = Promise.all(jobs).then(list => {
        const entries = [];
        for (const item of list) {
          if (!item) continue;
          const doc = new DOMParser().parseFromString(item.d.body, 'text/html');
          doc.querySelectorAll('.tex, .tex-block, svg').forEach(n => n.remove());
          // keep words from neighbouring boxes apart ("הספק חשמלי" + "כמה…")
          doc.querySelectorAll('p, li, h2, h3, h4, div, figcaption, strong, b, span').forEach(n => n.after(' '));
          for (const s of doc.querySelectorAll('section[id][data-title]')) {
            const raw = s.textContent.replace(/\s+/g, ' ').trim();
            entries.push({ topic: item.t, lesson: item.l, id: s.id, title: s.dataset.title, raw, n: normalize(raw) });
          }
        }
        return entries;
      });
      textIndex.then(entries => { if (!entries.length) textIndex = null; });
    }
    return textIndex;
  }
  function searchText(entries, raw) {
    const q = norm(raw);
    if (q.length < 2) return [];
    const out = [];
    for (const e of entries) {
      for (const [v] of variants(q)) {
        let at = -1;
        if (v === q) {
          at = e.n.text.indexOf(v);
        } else if (v.length >= 4) {
          // a guess with a letter taken off must start a word (after its own ו/ה/ב/… if any),
          // and be long enough: "שרוך" less its ש is "רוך", which would match the רוכב in "המרוכב"
          const m = new RegExp('(^| )[' + PREFIXES + ']{0,2}' + escapeRe(v)).exec(e.n.text);
          if (m) at = m.index + m[0].length - v.length;
        }
        if (at < 0) continue;
        const start = e.n.map[at], end = e.n.map[at + v.length - 1] + 1;
        const from = Math.max(0, start - 45), to = Math.min(e.raw.length, end + 55);
        const snippet = (from > 0 ? '…' : '') + esc(e.raw.slice(from, start)) + '<mark>' + esc(e.raw.slice(start, end)) + '</mark>'
          + esc(e.raw.slice(end, to)) + (to < e.raw.length ? '…' : '');
        out.push({ e, snippet });
        break;
      }
      if (out.length >= 6) break;
    }
    return out;
  }

  let searchRun = 0;
  let active = -1;
  async function updateSearch() {
    const raw = searchInput.value;
    const run = ++searchRun;
    if (!raw.trim()) { closeSearch(); return; }
    const found = searchConcepts(raw);
    renderResults(raw, found, null);
    const entries = await ensureTextIndex();
    if (run !== searchRun) return;
    renderResults(raw, found, searchText(entries, raw));
  }
  function renderResults(raw, found, texts) {
    let html = '';
    if (found.length) {
      html += '<div class="sp-group">מושגים</div>' + found.map(c => {
        const place = bestPlace(c);
        return `<a class="sp-item" role="option" href="#/${esc(place)}">
          <span class="sp-term">${esc(c.term)}</span><span class="sp-def">${rich(c.def)}</span>
          <span class="sp-where">${esc(placesLabel(c, place))}</span></a>`;
      }).join('');
    }
    if (texts && texts.length) {
      html += '<div class="sp-group">מופיע בסיכומים</div>' + texts.map(({ e, snippet }) =>
        `<a class="sp-item" role="option" href="${lessonHref(e.topic, e.lesson, e.id)}">
          <span class="sp-term">${esc(e.title)}</span><span class="sp-snippet">${snippet}</span>
          <span class="sp-where">${esc(e.topic.title)} · שיעור ${e.lesson.n}</span></a>`).join('');
    }
    if (!html) {
      html = texts === null
        ? '<div class="sp-empty">מחפשים…</div>'
        : `<div class="sp-empty">לא נמצא ״${esc(raw.trim())}״. אפשר לנסות מילה קצרה יותר, או לעבור על <a href="#/concepts">כל המושגים</a>.</div>`;
    }
    searchPanel.innerHTML = html;
    isolateNumbers(searchPanel);
    searchPanel.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
    active = -1;
  }
  function closeSearch() {
    searchPanel.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    active = -1;
  }
  function go(href) {
    closeSearch();
    searchInput.blur();
    if (location.hash === href) route(); else location.hash = href;
  }

  searchInput.addEventListener('input', updateSearch);
  searchInput.addEventListener('focus', () => { if (catalog) ensureTextIndex(); if (searchInput.value.trim()) updateSearch(); });
  searchInput.addEventListener('keydown', e => {
    const items = [...searchPanel.querySelectorAll('.sp-item')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return;
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle('active', i === active));
      items[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      const it = items[active >= 0 ? active : 0];
      if (it) { e.preventDefault(); go(it.getAttribute('href')); }
    } else if (e.key === 'Escape') {
      closeSearch();
      searchInput.blur();
    }
  });
  searchPanel.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a) { e.preventDefault(); go(a.getAttribute('href')); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search')) closeSearch();
    // a link to the place already in the address bar does not fire hashchange
    const a = e.target.closest('a[href^="#/"]');
    if (a && !a.closest('.search') && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
  });

  /* ---------- routing and start */

  function route() {
    if (!catalog) return;
    closeSearch();
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return showHome();
    if (parts[0] === 'concepts') return showConcepts();
    const topic = catalog.topics.find(t => t.id === parts[0]);
    if (!topic) return showNotFound();
    if (parts.length === 1) return showTopic(topic);
    const lesson = topic.lessons.find(l => String(l.n) === parts[1]);
    if (!lesson) return showNotFound();
    return showLesson(topic, lesson, parts[2] || null);
  }

  const measureHeader = () => document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  window.addEventListener('resize', measureHeader);
  window.addEventListener('hashchange', route);
  measureHeader();

  fetch('content/catalog.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(data => {
      catalog = data;
      concepts = catalog.concepts.map(c => ({
        c,
        term: norm(c.term),
        aliases: (c.aliases || []).map(norm),
        def: norm(c.def.replace(/\\\(|\\\)/g, ' '))
      }));
      document.querySelector('.brand').textContent = catalog.site.title;
      route();
    })
    .catch(() => {
      app.innerHTML = '<p class="error">לא הצלחתי לטעון את האתר. כדאי לבדוק את החיבור לאינטרנט ולרענן את הדף.</p>';
    });
})();
