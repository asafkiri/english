/* הלימודים שלי: the whole site in one script.
   content/catalog.json lists the topics, their lessons and the concepts for search;
   each lesson is an HTML file with its sections and its questions (see README.md).
   Addresses: #/ home, #/<topic> lessons of a topic, #/<topic>/<n>[/<place>] a lesson.
   Concepts have no page of their own: search finds them, and each lesson lists its own. */
(function () {
  'use strict';

  // Pages injects the verified recording URLs. Local previews use the source files.
  const publishedAudio = null;
  function audioUrl(file) {
    if (!publishedAudio) return file;
    const path = file.split(/[?#]/, 1)[0];
    return publishedAudio[path] ? publishedAudio[path] + file.slice(path.length) : file;
  }

  const STORE = 'studySite.v1.';
  const homeTitle = document.title;
  const siteName = document.querySelector('meta[property="og:site_name"]').content;
  // Keep the self-study material for review. This switch covers home, search and bookmarks.
  const showGuides = false;
  const app = document.getElementById('app');
  const header = document.querySelector('.site-header');
  const searchInput = document.getElementById('search-input');
  const searchPanel = document.getElementById('search-panel');
  const backBtn = document.getElementById('back-btn');
  const homeBtn = document.getElementById('home-btn');
  const contactLink = document.getElementById('contact-link');
  const contactAddress = contactLink?.getAttribute('href');
  const readBar = document.querySelector('.read-progress > span');

  let catalog = null;
  let concepts = [];               // catalog concepts with their normalized forms
  const lessonCache = new Map();   // "topic/n" -> Promise of the parsed lesson
  let textIndex = null;            // Promise of every lesson section's text, for search
  let shownLesson = null;          // "topic/n" of the lesson on screen
  let stopListening = null;
  let stopFollowing = null;        // stops following the reader through the lesson on screen
  let stopPractice = null;         // cleans up speech and day-change listeners on short practice pages
  let practiceRender = 0;

  /* ---------- small helpers */

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function load(key) {
    if (globalThis.studyState?.supports(STORE + key)) return studyState.get(STORE + key);
    try { const v = localStorage.getItem(STORE + key); return v ? JSON.parse(v) : null; } catch (_) { return null; }
  }
  function save(key, value) {
    if (globalThis.studyState?.supports(STORE + key)) { studyState.set(STORE + key, value); return; }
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
  const LTR_RUN = /@[+-]?[\d.]+(?:,|<)[+-]?[\d.]+|[A-Za-z\d][\w.,²³°Ωµ]*(?:\s?[–\-×]\s?[A-Za-z\d][\w.,²³°Ωµ]*)+(?:\s[A-Za-zΩµ][A-Za-z²³\/Ω]*)?|\d[\d.,]*\s[A-Za-zΩµ][A-Za-z²³\/Ω]*/g;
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

  // Lessons with a tool map reuse its actual SVG symbols beside the corresponding names.
  function cadToolLabels(symbols) {
    if (!symbols) return null;
    const labels = new Map();
    for (const symbol of symbols.querySelectorAll('symbol[data-labels]')) {
      for (const label of symbol.dataset.labels.split('|')) labels.set(label, symbol.id);
    }
    const alternatives = [...labels.keys()]
      .sort((a, b) => b.length - a.length)
      .map(escapeRe);
    const names = new RegExp(`(^|[^A-Za-z0-9_])(${alternatives.join('|')})(?![A-Za-z0-9_])`, 'g');
    const skip = 'svg, kbd, code, samp, .cad-label, .cad-control, .cad-literal, .katex, .tex, .tex-block, .source, #snap-table';

    return function decorate(container) {
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      const changes = [];
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.data.trim() || node.parentElement.closest(skip)) continue;
        const matches = [...node.data.matchAll(names)];
        if (matches.length) changes.push({ node, matches });
      }
      for (const { node, matches } of changes) {
        const result = document.createDocumentFragment();
        let end = 0;
        for (const match of matches) {
          const label = match[2];
          const start = match.index + match[1].length;
          result.append(node.data.slice(end, start));
          const tag = document.createElement('bdi');
          tag.dir = 'ltr';
          tag.className = 'cad-label';
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('class', 'dia cad-inline');
          svg.setAttribute('aria-hidden', 'true');
          svg.setAttribute('focusable', 'false');
          const use = document.createElementNS(svg.namespaceURI, 'use');
          use.setAttribute('href', '#' + labels.get(label));
          svg.append(use);
          tag.append(svg, label);
          result.append(tag);
          end = start + label.length;
        }
        result.append(node.data.slice(end));
        node.replaceWith(result);
      }
    };
  }

  const fmtDate = iso => { const [y, m, d] = iso.split('-'); return `${+d}.${+m}.${y}`; };
  const lessonKey = (topic, lesson) => `${topic.id}/${lesson.n}`;
  const lessonHref = (topic, lesson, place) => `#/${topic.id}/${lesson.n}` + (place ? `/${place}` : '');

  let previousMeasuredPage;
  function measurePage(path) {
    if (typeof window.gtag !== 'function') return;
    const url = new URL(location.pathname, location.origin);
    url.pathname = url.pathname.replace(/(?:index\.html)?$/, '').replace(/\/$/, '') + path;
    if (url.href === previousMeasuredPage) return;
    window.gtag('event', 'page_view', {
      page_location: url.href,
      page_title: document.title,
      page_referrer: previousMeasuredPage ?? document.referrer
    });
    previousMeasuredPage = url.href;
  }

  function setTitle(title, measurementPath) {
    const subjectName = /^\/(technical-drawing|autocad)(?:\/|$)/.test(measurementPath || location.hash.slice(1)) ? 'שרטוט טכני וסכמתי' : siteName;
    const pageTitle = title && !title.includes(subjectName) ? `${title} · ${subjectName}` : title;
    document.title = pageTitle || homeTitle;
    if (measurementPath) measurePage(measurementPath);
    if (!contactLink) return;
    const pageUrl = location.origin + location.pathname + location.hash;
    const subject = encodeURIComponent(`פנייה בנושא ${document.title}`);
    const body = encodeURIComponent(`\r\n\r\nקישור לעמוד\r\n${pageUrl}`);
    contactLink.href = `${contactAddress}?subject=${subject}&body=${body}`;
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

  /* ---------- icons: small line drawings in the color of the text around them */

  const ICONS = {
    back: '<path d="M9 5l7 7-7 7"/>',          // right to left: back points right
    forward: '<path d="M15 5l-7 7 7 7"/>',
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    list: '<path d="M9.5 6.5H20M9.5 12H20M9.5 17.5H20M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    headphones: '<path d="M4 15.5V12a8 8 0 0 1 16 0v3.5"/><rect x="3.5" y="14" width="4.5" height="6.5" rx="1.6"/><rect x="16" y="14" width="4.5" height="6.5" rx="1.6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>',
    up: '<path d="M6 14.5l6-6 6 6"/>',
    down: '<path d="M6 9.5l6 6 6-6"/>',
    book: '<path d="M12 7v13M12 7c-1.5-1.6-4-2.5-8-2.5V18c4 0 6.5.9 8 2.5 1.5-1.6 4-2.5 8-2.5V4.5c-4 0-6.5.9-8 2.5z"/>',
    bolt: '<path d="m14 2-9 12h6l-1 8 9-13h-6z"/>',
    ruler: '<path d="M3.5 3.5v17h17z"/><path d="M7.5 11.5v5h5"/>',
    exam: '<path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z"/><path d="M14 2.5v5h5M8.5 12h7M8.5 16h5"/>',
    question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6M12 16.9h.01"/>'
  };
  const icon = (name, cls) => `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

  /* ---------- the bar at the top: back, search, home */

  // page: "home", "topic", "lesson" or "other"; back: {href, label}, or nothing on the home page
  // (a page still cached from before these buttons has none of them, for a few minutes after an update)
  function setChrome(page, back) {
    document.body.dataset.page = page;
    if (backBtn) {
      backBtn.hidden = !back;
      if (back) {
        backBtn.setAttribute('href', back.href);
        backBtn.setAttribute('aria-label', back.label);
        backBtn.title = back.label;
      }
    }
    if (homeBtn) homeBtn.hidden = page === 'home';
    if (readBar) {
      readBar.style.width = '0';
      readBar.parentElement.hidden = page !== 'lesson';
    }
  }

  /* ---------- lessons */

  function fetchLesson(topic, lesson) {
    const key = lessonKey(topic, lesson);
    if (!lessonCache.has(key)) {
      const job = fetch(lesson.file, { cache: 'no-cache' })
        .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
        .then(html => {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          // pictures are written relative to the lesson file (img/lesson-NN/…), but the page sits at the site root
          const fileUrl = new URL(lesson.file, document.baseURI);
          doc.querySelectorAll('img[src]').forEach(img => {
            const src = img.getAttribute('src');
            if (!/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src)) img.setAttribute('src', new URL(src, fileUrl).href);
          });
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

  function greeting() {
    const h = new Date().getHours();
    return h >= 5 && h < 12 ? 'בוקר טוב' : h >= 12 && h < 17 ? 'צהריים טובים' : h >= 17 && h < 22 ? 'ערב טוב' : 'לילה טוב';
  }

  function lessonExamLinks(topic, lesson) {
    const subjects = topic.id === 'power-systems' && lessonExamTopics[lesson.n];
    if (!subjects) return '';
    const single = subjects.length === 1;
    return `<nav id="exam-practice" class="lesson-exam-links" aria-label="תרגול בנושאי השיעור">
      ${single ? '' : '<h2>תרגול בשאלות מה״ט</h2>'}
      <div>${subjects.map(([id, name]) => `<a class="btn" href="#/exams/topic/${id}">${single ? 'לתרגול שאלות מה״ט בנושא ' : ''}${esc(name)}${icon('forward')}</a>`).join('')}</div></nav>`;
  }

  function examEntry() {
    return `<a class="card exam-entry" href="#/exams"><span class="topic-icon">${icon('book')}</span>
      <span class="topic-body"><b class="topic-title">מאגר שאלות מה״ט</b>
      <span class="topic-sub">מערכות הספק ומתקני חשמל · תרגול לפי שנה ומועד או לפי נושא</span></span></a>`;
  }

  function commandsEntry() {
    return `<a class="card exam-entry cmd-entry" href="#/autocad"><span class="folder-symbol">${icon('ruler')}</span>
      <span class="topic-body"><b class="topic-title">פקודות AutoCAD</b>
      <span class="topic-sub">חוברת עזר למבחן להדפסה · הדמיות ותרגול באתר</span></span>${icon('forward')}</a>`;
  }

  function showHome() {
    leaveLesson();
    setTitle(null, '/');
    setChrome('home');
    app.innerHTML = `
      <header class="home-hero">
        <p class="hero-hello">${greeting()}</p>
        <h1 tabindex="-1">${esc(catalog.site.title)}</h1>
        <p class="hero-owner">אתר הלימוד של אסף קירי</p>
        <span class="hero-emblem" aria-hidden="true">${icon('book')}</span>
      </header>
      <div class="home-groups">
        <section aria-labelledby="courses-heading">
          <h2 id="courses-heading">סיכומי שיעורים</h2>
          <div class="folder-grid">${catalog.topics.map(courseFolder).join('')}</div>
        </section>
        <section aria-labelledby="practice-heading">
          <h2 id="practice-heading">הכנה למה״ט</h2>
          <div class="folder-grid">
            ${showGuides ? folderTile('#/guides', 'blue', icon('book'), 'לימוד עצמאי', 'מערכות הספק לפי נושאים', 'הסברים ודוגמאות פתורות') : ''}
            ${examFolder()}
          </div>
        </section>
      </div>`;
    isolateNumbers(app);
    window.scrollTo(0, 0);
  }

  function folderTile(href, color, symbol, label, title, detail, lecturer = '') {
    return `<a class="card folder-tile" href="${esc(href)}" style="--folder-ink: var(--${esc(color)}); --folder-tint: var(--${esc(color)}-bg)">
      <span class="folder-top" aria-hidden="true"><span class="folder-symbol">${symbol}</span>${icon('forward', 'folder-arrow')}</span>
      <small class="folder-label">${esc(label)}</small>
      <strong class="folder-title">${href === '#/technical-drawing' ? `<bdi class="cad-title">AutoCAD</bdi><span class="cad-subtitle">${esc(title)}</span>` : esc(title)}</strong>
      <span class="folder-detail">${lecturer ? `המרצה ${esc(lecturer)}<br>` : ''}${esc(detail)}</span>
    </a>`;
  }

  function examFolder() {
    return folderTile('#/exams', 'amber', icon('exam'), 'בחינות קודמות', 'מאגר שאלות מה״ט', 'לפי שנה ומועד או לפי נושא');
  }

  function courseFolder(topic) {
    const n = topic.lessons.length;
    const count = n === 0 ? 'עוד אין שיעורים' : n === 1 ? 'שיעור אחד' : `${n} שיעורים`;
    const courseIcon = { 'power-systems': 'bolt', 'technical-drawing': 'ruler' }[topic.id];
    const symbol = courseIcon ? icon(courseIcon) : esc(topic.icon || '📘');
    const detail = topic.id === 'technical-drawing' ? `${count} · הדמיות ופקודות` : count;
    return folderTile(`#/${topic.id}`, topic.color || 'teal', symbol, 'שיעורי המכללה', topic.title, detail, topic.lecturer);
  }

  function showTopic(topic) {
    leaveLesson();
    setTitle(topic.title, `/${topic.id}`);
    setChrome('topic', { href: '#/', label: 'חזרה לדף הבית' });
    const n = topic.lessons.length;
    const last = load('last');
    app.innerHTML = `
      <header class="page-head topic-head" style="--accent: var(--${esc(topic.color || 'teal')})">
        <span class="topic-icon" aria-hidden="true">${esc(topic.icon || '📘')}</span>
        <div>
          <h1 tabindex="-1">${esc(topic.title)}</h1>
          ${topic.lecturer ? `<p>המרצה ${esc(topic.lecturer)}</p>` : ''}
          <p class="muted">${[topic.subtitle, n === 1 ? 'שיעור אחד' : `${n} שיעורים`].filter(Boolean).map(esc).join(' · ')}</p>
        </div>
      </header>
      ${topic.id === 'power-systems' ? examEntry() : topic.id === 'technical-drawing' ? commandsEntry() : ''}
      <ol class="lesson-list">${topic.lessons.map(l => lessonItem(topic, l, last)).join('')}</ol>`;
    isolateNumbers(app);
    window.scrollTo(0, 0);
  }
  function lessonItem(topic, l, last) {
    const key = lessonKey(topic, l);
    const result = load('quiz.' + key);
    const parts = audioParts(l);
    // a lesson whose date the summary does not give has none ("date": null)
    const chips = l.date ? [`<span class="chip">${icon('calendar')}${fmtDate(l.date)}</span>`] : [];
    if (parts.length) chips.push(`<span class="chip">${icon('headphones')}${l.listening ? 'הסבר קולי' : isPracticeOnly(parts) ? 'תרגול מוקלט' : parts.length > 1 ? `פודקאסט, ${parts.length} חלקים` : 'פודקאסט'}</span>`);
    if (result) chips.push(`<span class="chip ok">${icon('check')}שאלות: ${result.correct} מתוך ${result.total}</span>`);
    // the lesson the reader left last opens where they stopped
    const here = last && last.key === key;
    const place = here && last.place !== 'lesson-top' ? last.place : null;
    return `<li><a class="card lesson-card${here ? ' is-last' : ''}" href="${lessonHref(topic, l, place)}">
      <span class="lesson-num">${l.n}</span>
      <span class="lesson-info">
        ${here ? `<span class="here-tag">כאן עצרתי${last.idx ? ` · פרק ${last.idx}` : ''}</span>` : ''}
        <span class="lesson-title">${esc(l.title)}</span>
        ${l.topicsLine || l.summary ? `<span class="lesson-summary">${esc(l.topicsLine || l.summary)}</span>` : ''}
        ${chips.length ? `<span class="chips">${chips.join('')}</span>` : ''}
      </span>
    </a></li>`;
  }

  function formatExam(host, prepareExamContent) {
    prepareExamContent(host);
    host.querySelectorAll('figure[data-study-view]').forEach(setupDiagramViews);
    renderMath(host);
    isolateNumbers(host);
    // Use the stable question ID even when opened from a topic or a bookmark.
    const article = host.matches('.bank-exercise') ? host : host.querySelector('.bank-exercise');
    const qid = host.dataset.examQuestion || article?.querySelector('[data-study-flags]')?.dataset.studyFlags;
    if (/^2021-spring-b-[1-8]$/.test(qid) || /^2018-summer-a-[1-8]$/.test(qid) || /^2025-(?:spring-[ab](?:-reform)?-[1-9]|summer-a-[1-8]|summer-b-[12])$/.test(qid)) {
      import('./number-sources.mjs?v=neutral2loop').then(({ attachNumberSources }) => {
        if (article.isConnected) attachNumberSources(article, qid);
      }).catch(error => console.warn('Number explanations unavailable', error));
    }
  }

  // In either entry point, build the timeline from the same rendered bank card.
  async function recordedQuestion(article) {
    const {networkLesson} = await import('./podcast/spring26-network.mjs?v=audio3');
    const id = article.dataset.examQuestion;
    const n = Number(id.split('-').at(-1));
    const [year, term, season] = id.split('-');
    const track = year === '2026' && term === 'spring' && season === 'b' && n === 1 ? networkLesson(article) : await (await import('./podcast/s26/lesson.mjs?v=neutral2loop')).guide(article,n,season,term,Number(year),id);
    const {bookletStep} = await import('./podcast/booklet-steps.mjs?v=neutral2loop');
    track.bookletStep = phase => bookletStep(id,phase);
    return track;
  }

  async function narratedNetwork(article, launch) {
    const existing = article.querySelector('#network-listening');
    if (existing) { existing.scrollIntoView({block:'start'}); return; }
    const {controls} = await import('./podcast/spring26-network.mjs?v=audio3');
    if (!article.isConnected) return;
    const id = article.dataset.examQuestion;
    const n = Number(id.split('-').at(-1));
    const [year, term, season] = id.split('-');
    const [track, {pairedSource}] = await Promise.all([recordedQuestion(article), import('./podcast/recording.mjs')]);
    if (!article.isConnected) return;
    const revision = catalog.examLessons.find(item => item.id === id)?.revision;
    const audioVersion = revision ? '?v='+revision : id === '2025-spring-b-reform-6' ? '?v=2' : '';
    const file = pairedSource(audioUrl('audio/exams/'+id+'.m4a'+audioVersion), track.recording);
    const parts = [{file, title:(term==='summer'?'קיץ':'אביב')+' '+year+' '+(season==='a'?'א׳':'ב׳')+(id.includes('-reform-')?' · רפורמה':'')+' · שאלה '+n, art:true, track, revision}];
    launch.insertAdjacentHTML('afterend', podcastHtml(parts,'network-listening',parts[0].title));
    const box = launch.nextElementSibling;
    stopListening = setupPodcast(box, id, parts);
    controls(box, article, parts[0].track, catalog.site);
    box.style.scrollMarginTop = 'calc(var(--header-h) + 6px)';
    launch.hidden = true;
    launch.style.display = 'none';
    box.scrollIntoView({block:'start'});
  }

  const examLessonLoaders = {
    '2022-spring-a-1': async () => narratedNetwork,
    '2022-spring-a-2': async () => narratedNetwork,
    '2022-spring-a-3': async () => narratedNetwork,
    '2022-spring-a-4': async () => narratedNetwork,
    '2022-spring-a-5': async () => narratedNetwork,
    '2022-spring-a-6': async () => narratedNetwork,
    '2022-spring-a-7': async () => narratedNetwork,
    '2022-spring-a-8': async () => narratedNetwork,
    '2022-spring-b-1': async () => narratedNetwork,
    '2022-spring-b-2': async () => narratedNetwork,
    '2022-spring-b-3': async () => narratedNetwork,
    '2022-spring-b-4': async () => narratedNetwork,
    '2022-spring-b-5': async () => narratedNetwork,
    '2022-spring-b-6': async () => narratedNetwork,
    '2022-spring-b-7': async () => narratedNetwork,
    '2022-spring-b-8': async () => narratedNetwork,
    '2022-summer-a-1': async () => narratedNetwork,
    '2022-summer-a-2': async () => narratedNetwork,
    '2022-summer-a-3': async () => narratedNetwork,
    '2022-summer-a-4': async () => narratedNetwork,
    '2022-summer-a-5': async () => narratedNetwork,
    '2022-summer-a-6': async () => narratedNetwork,
    '2022-summer-a-7': async () => narratedNetwork,
    '2022-summer-a-8': async () => narratedNetwork,
    '2022-summer-b-1': async () => narratedNetwork,
    '2022-summer-b-2': async () => narratedNetwork,
    '2022-summer-b-3': async () => narratedNetwork,
    '2022-summer-b-4': async () => narratedNetwork,
    '2022-summer-b-5': async () => narratedNetwork,
    '2022-summer-b-6': async () => narratedNetwork,
    '2022-summer-b-7': async () => narratedNetwork,
    '2022-summer-b-8': async () => narratedNetwork,
    '2023-spring-a-1': async () => narratedNetwork,
    '2023-spring-a-2': async () => narratedNetwork,
    '2023-spring-a-3': async () => narratedNetwork,
    '2023-spring-a-4': async () => narratedNetwork,
    '2023-spring-a-5': async () => narratedNetwork,
    '2023-spring-a-6': async () => narratedNetwork,
    '2023-spring-a-7': async () => narratedNetwork,
    '2023-spring-a-8': async () => narratedNetwork,
    '2023-summer-a-1': async () => narratedNetwork,
    '2023-summer-a-2': async () => narratedNetwork,
    '2023-summer-a-3': async () => narratedNetwork,
    '2023-summer-a-4': async () => narratedNetwork,
    '2023-summer-a-5': async () => narratedNetwork,
    '2023-summer-a-6': async () => narratedNetwork,
    '2023-summer-a-7': async () => narratedNetwork,
    '2023-summer-a-8': async () => narratedNetwork,
    '2023-summer-b-1': async () => narratedNetwork,
    '2023-summer-b-2': async () => narratedNetwork,
    '2023-summer-b-3': async () => narratedNetwork,
    '2023-summer-b-4': async () => narratedNetwork,
    '2023-summer-b-5': async () => narratedNetwork,
    '2023-summer-b-6': async () => narratedNetwork,
    '2023-summer-b-7': async () => narratedNetwork,
    '2023-summer-b-8': async () => narratedNetwork,
    '2023-spring-b-1': async () => narratedNetwork,
    '2023-spring-b-2': async () => narratedNetwork,
    '2023-spring-b-3': async () => narratedNetwork,
    '2023-spring-b-4': async () => narratedNetwork,
    '2023-spring-b-5': async () => narratedNetwork,
    '2023-spring-b-6': async () => narratedNetwork,
    '2023-spring-b-7': async () => narratedNetwork,
    '2023-spring-b-8': async () => narratedNetwork,
    '2024-spring-a-1': async () => narratedNetwork,
    '2024-spring-a-2': async () => narratedNetwork,
    '2024-spring-a-3': async () => narratedNetwork,
    '2024-spring-a-4': async () => narratedNetwork,
    '2024-spring-a-5': async () => narratedNetwork,
    '2024-spring-a-6': async () => narratedNetwork,
    '2024-spring-a-7': async () => narratedNetwork,
    '2024-spring-a-8': async () => narratedNetwork,
    '2024-spring-a-9': async () => narratedNetwork,
    '2024-spring-b-1': async () => narratedNetwork,
    '2024-spring-b-2': async () => narratedNetwork,
    '2024-spring-b-3': async () => narratedNetwork,
    '2024-spring-b-4': async () => narratedNetwork,
    '2024-spring-b-5': async () => narratedNetwork,
    '2024-spring-b-6': async () => narratedNetwork,
    '2024-spring-b-7': async () => narratedNetwork,
    '2024-spring-b-8': async () => narratedNetwork,
    '2024-spring-b-9': async () => narratedNetwork,
    '2024-summer-a-1': async () => narratedNetwork,
    '2024-summer-a-2': async () => narratedNetwork,
    '2024-summer-a-3': async () => narratedNetwork,
    '2024-summer-a-4': async () => narratedNetwork,
    '2024-summer-a-5': async () => narratedNetwork,
    '2024-summer-a-6': async () => narratedNetwork,
    '2024-summer-a-7': async () => narratedNetwork,
    '2024-summer-a-8': async () => narratedNetwork,
    '2024-summer-a-9': async () => narratedNetwork,
    '2024-summer-a-reform-1': async () => narratedNetwork,
    '2024-summer-a-reform-2': async () => narratedNetwork,
    '2024-summer-a-reform-3': async () => narratedNetwork,
    '2024-summer-a-reform-4': async () => narratedNetwork,
    '2024-summer-a-reform-5': async () => narratedNetwork,
    '2024-summer-a-reform-6': async () => narratedNetwork,
    '2024-summer-a-reform-7': async () => narratedNetwork,
    '2024-summer-a-reform-8': async () => narratedNetwork,
    '2024-summer-a-reform-9': async () => narratedNetwork,
    '2024-summer-b-1': async () => narratedNetwork,
    '2024-summer-b-2': async () => narratedNetwork,
    '2024-summer-b-3': async () => narratedNetwork,
    '2024-summer-b-4': async () => narratedNetwork,
    '2024-summer-b-5': async () => narratedNetwork,
    '2024-summer-b-6': async () => narratedNetwork,
    '2024-summer-b-7': async () => narratedNetwork,
    '2024-summer-b-8': async () => narratedNetwork,
    '2024-summer-b-9': async () => narratedNetwork,
    '2024-summer-b-reform-1': async () => narratedNetwork,
    '2024-summer-b-reform-2': async () => narratedNetwork,
    '2024-summer-b-reform-3': async () => narratedNetwork,
    '2024-summer-b-reform-4': async () => narratedNetwork,
    '2024-summer-b-reform-5': async () => narratedNetwork,
    '2024-summer-b-reform-6': async () => narratedNetwork,
    '2024-summer-b-reform-7': async () => narratedNetwork,
    '2024-summer-b-reform-8': async () => narratedNetwork,
    '2024-summer-b-reform-9': async () => narratedNetwork,
    '2025-spring-a-1': async () => narratedNetwork,
    '2025-spring-a-2': async () => narratedNetwork,
    '2025-spring-a-3': async () => narratedNetwork,
    '2025-spring-a-4': async () => narratedNetwork,
    '2025-spring-a-5': async () => narratedNetwork,
    '2025-spring-a-6': async () => narratedNetwork,
    '2025-spring-a-7': async () => narratedNetwork,
    '2025-spring-a-8': async () => narratedNetwork,
    '2025-spring-a-9': async () => narratedNetwork,
    '2025-spring-a-reform-1': async () => narratedNetwork,
    '2025-spring-a-reform-2': async () => narratedNetwork,
    '2025-spring-a-reform-3': async () => narratedNetwork,
    '2025-spring-a-reform-4': async () => narratedNetwork,
    '2025-spring-a-reform-5': async () => narratedNetwork,
    '2025-spring-a-reform-6': async () => narratedNetwork,
    '2025-spring-a-reform-7': async () => narratedNetwork,
    '2025-spring-a-reform-8': async () => narratedNetwork,
    '2025-spring-a-reform-9': async () => narratedNetwork,
    '2025-spring-b-1': async () => narratedNetwork,
    '2025-spring-b-2': async () => narratedNetwork,
    '2025-spring-b-3': async () => narratedNetwork,
    '2025-spring-b-4': async () => narratedNetwork,
    '2025-spring-b-5': async () => narratedNetwork,
    '2025-spring-b-6': async () => narratedNetwork,
    '2025-spring-b-7': async () => narratedNetwork,
    '2025-spring-b-8': async () => narratedNetwork,
    '2025-spring-b-9': async () => narratedNetwork,
    '2025-spring-b-reform-1': async () => narratedNetwork,
    '2025-spring-b-reform-2': async () => narratedNetwork,
    '2025-spring-b-reform-3': async () => narratedNetwork,
    '2025-spring-b-reform-4': async () => narratedNetwork,
    '2025-spring-b-reform-5': async () => narratedNetwork,
    '2025-spring-b-reform-6': async () => narratedNetwork,
    '2025-spring-b-reform-7': async () => narratedNetwork,
    '2025-spring-b-reform-8': async () => narratedNetwork,
    '2025-spring-b-reform-9': async () => narratedNetwork,
    '2025-summer-a-1': async () => narratedNetwork,
    '2025-summer-a-2': async () => narratedNetwork,
    '2025-summer-a-3': async () => narratedNetwork,
    '2025-summer-a-4': async () => narratedNetwork,
    '2025-summer-a-5': async () => narratedNetwork,
    '2025-summer-a-6': async () => narratedNetwork,
    '2025-summer-a-7': async () => narratedNetwork,
    '2025-summer-a-8': async () => narratedNetwork,
    '2025-summer-b-1': async () => narratedNetwork,
    '2025-summer-b-2': async () => narratedNetwork,
    '2025-summer-b-3': async () => narratedNetwork,
    '2025-summer-b-4': async () => narratedNetwork,
    '2025-summer-b-5': async () => narratedNetwork,
    '2025-summer-b-6': async () => narratedNetwork,
    '2025-summer-b-7': async () => narratedNetwork,
    '2025-summer-b-8': async () => narratedNetwork,

    '2026-spring-a-1': async () => narratedNetwork,
    '2026-spring-a-2': async () => narratedNetwork,
    '2026-spring-a-3': async () => narratedNetwork,
    '2026-spring-a-4': async () => narratedNetwork,
    '2026-spring-a-5': async () => narratedNetwork,
    '2026-spring-a-6': async () => narratedNetwork,
    '2026-spring-a-7': async () => narratedNetwork,
    '2026-spring-a-8': async () => narratedNetwork,
    '2026-spring-b-1': async () => narratedNetwork,
    '2026-spring-b-2': async () => narratedNetwork,
    '2026-spring-b-3': async () => narratedNetwork,
    '2026-spring-b-4': async () => narratedNetwork,
    '2026-spring-b-5': async () => narratedNetwork,
    '2026-spring-b-6': async () => narratedNetwork,
    '2026-spring-b-7': async () => narratedNetwork,
    '2026-spring-b-8': async () => narratedNetwork,
    '2026-summer-a-1': async () => narratedNetwork,
    '2026-summer-a-2': async () => narratedNetwork,
    '2026-summer-a-3': async () => narratedNetwork,
    '2026-summer-a-4': async () => narratedNetwork,
    '2026-summer-a-5': async () => narratedNetwork,
    '2026-summer-a-6': async () => narratedNetwork,
    '2026-summer-a-7': async () => narratedNetwork,
    '2026-summer-a-8': async () => narratedNetwork,
    '2026-summer-b-1': async () => narratedNetwork,
    '2026-summer-b-2': async () => narratedNetwork,
    '2026-summer-b-3': async () => narratedNetwork,
    '2026-summer-b-4': async () => narratedNetwork,
    '2026-summer-b-5': async () => narratedNetwork,
    '2026-summer-b-6': async () => narratedNetwork,
    '2026-summer-b-7': async () => narratedNetwork,
    '2026-summer-b-8': async () => narratedNetwork
  };

  function mountExamLesson(article, guide, hash) {
    article.dataset.examQuestion = guide.id;
    const launch = document.createElement('button');
    launch.type = 'button';
    launch.className = 'fault-launch';
    launch.innerHTML = `<svg class="fault-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4 L20 12 L6 20 Z"/></svg>
      <span class="fault-invite"><strong>שיעור פרטי</strong><span>${esc(guide.summary)}</span></span>`;
    article.querySelector('.bank-original').before(launch);
    launch.onclick = async () => {
      if (launch.disabled) return;
      launch.disabled = true;
      try {
        const openLesson = await examLessonLoaders[guide.id]();
        if (article.isConnected && location.hash === hash) {
          await openLesson(article, launch);
        }
      } catch (error) {
        console.warn('Exam lesson unavailable', error);
        launch.querySelector('strong').textContent = 'לא נטען · נסו שוב';
      } finally {
        launch.disabled = false;
      }
    };
    if (new URLSearchParams(hash.split('?')[1]).get('lesson') === '1') launch.click();
  }

  async function loadLessonQuestion(host) {
    host.innerHTML = '<p class="muted" role="status">טוען את השאלה…</p>';
    try {
      const { lessonQuestion, prepareExamContent } = await import('./exams.mjs?v=neutral2loop');
      const html = await lessonQuestion(host.dataset.examQuestion);
      if (!host.isConnected) return;
      host.innerHTML = html;
      formatExam(host, prepareExamContent);
    } catch (error) {
      console.warn('Lesson question unavailable', error);
      host.innerHTML = '<p class="error">טעינת השאלה נכשלה.</p><button class="btn" type="button">לנסות שוב</button>';
      host.querySelector('button').onclick = () => loadLessonQuestion(host);
    }
  }

  async function showLesson(topic, lesson, place) {
    const key = lessonKey(topic, lesson);
    setTitle(lesson.title, `/${lessonKey(topic, lesson)}`);
    if (shownLesson === key && document.getElementById('lesson-root')) { closeNav(false); goToPlace(place); return; }
    leaveLesson();
    shownLesson = key;
    setChrome('lesson', { href: `#/${topic.id}`, label: `חזרה לשיעורים: ${topic.title}` });
    app.innerHTML = '<p class="loading">טוען את השיעור…</p>';
    let data;
    try {
      data = await fetchLesson(topic, lesson);
    } catch (_) {
      if (shownLesson !== key) return;
      shownLesson = null;
      app.innerHTML = `<p class="error">לא הצלחתי לטעון את השיעור. כדאי לבדוק את החיבור לאינטרנט ולנסות שוב.</p>
        <button type="button" class="btn" id="retry">לנסות שוב</button>`;
      document.getElementById('retry').addEventListener('click', route);
      return;
    }
    if (shownLesson !== key) return; // moved on while it loaded

    const i = topic.lessons.indexOf(lesson);
    const prev = topic.lessons[i - 1], next = topic.lessons[i + 1];
    const here = lessonConcepts(topic, lesson, data);
    const parts = audioParts(lesson);
    const practiceOnly = isPracticeOnly(parts);
    const chips = [...(lesson.date ? [`<span class="chip">${icon('calendar')}${fmtDate(lesson.date)}</span>`] : []),
      `<span class="chip">${icon('list')}${data.sections.length} פרקים</span>`];
    if (data.quiz.length) chips.push(`<span class="chip">${icon('question')}${data.quiz.length} שאלות</span>`);
    if (parts.length && !lesson.listening) chips.push(`<span class="chip">${icon('headphones')}${practiceOnly ? 'תרגול מוקלט' : parts.length > 1 ? `פודקאסט, ${parts.length} חלקים` : 'פודקאסט'}</span>`);
    app.innerHTML = `
      <article class="lesson" id="lesson-root" style="--accent: var(--${esc(topic.color || 'teal')})">
        <header class="lesson-head" id="lesson-top">
          <div class="lesson-kicker"><a href="#/${topic.id}">${esc(topic.title)}</a> · שיעור ${lesson.n}</div>
          ${topic.lecturer ? `<div class="lesson-kicker">${esc(topic.lessonCreditPrefix || 'סיכום עצמאי משיעור של')} ${esc(topic.lecturer)}</div>` : ''}
          <h1 tabindex="-1">${esc(lesson.title)}</h1>
          <div class="chips head-chips">${chips.join('')}</div>
          <div class="lesson-actions"><button type="button" class="head-toc" data-open-nav>${icon('list')}<span>תוכן השיעור</span></button></div>
        </header>
        ${lesson.listening ? `<section id="podcast" class="card listen" data-listening="${esc(lesson.listening)}">
          <h2>הסבר קולי ותרגול</h2>
          <audio controls preload="metadata" src="${esc(audioUrl(lesson.audio))}"></audio>
        </section>` : parts.length ? podcastHtml(parts) : ''}
        ${lesson.previousPodcast ? `<details class="card" id="previous-podcast" style="margin-bottom:14px">
          <summary style="cursor:pointer;font-weight:700">הפודקאסט הקודם עם ההמחשות</summary>
        </details>` : ''}
        ${lesson.narrated && !parts.some(p => p.question) ? `<details class="card" id="station-audio" style="margin-bottom:14px">
          <summary style="cursor:pointer;font-weight:750;color:var(--teal)">▶ שיעור פרטי עם קריינות · ${esc(lesson.narrated.title || 'אביב 2023 מועד א׳ · שאלה 3')}</summary>
          <div class="station-head"><span>עקבו אחרי החצים או בחרו סעיף</span><button class="btn ghost" type="button" data-page disabled aria-haspopup="dialog">השאלה המלאה</button></div>
        </details>` : ''}
        <div class="lesson-body">${data.body}</div>
        ${here.length ? conceptsHtml(here, data) : ''}
        ${data.quiz.length ? quizHtml(data.quiz) : ''}
        ${lessonExamLinks(topic, lesson)}
        ${data.footer}
        <nav class="lesson-nav" aria-label="שיעורים סמוכים">
          ${prev ? `<a class="card nav-card prev" href="${lessonHref(topic, prev)}"><span class="nc-dir">${icon('back')}השיעור הקודם</span><span class="nc-title">${esc(prev.title)}</span></a>` : ''}
          ${next ? `<a class="card nav-card next" href="${lessonHref(topic, next)}"><span class="nc-dir">השיעור הבא${icon('forward')}</span><span class="nc-title">${esc(next.title)}</span></a>` : ''}
        </nav>
        <p class="to-list"><a class="btn ghost" href="#/${topic.id}">${icon('list')}לכל השיעורים</a></p>
      </article>
      ${navHtml(topic, lesson, data, here.length > 0)}`;

    const root = document.getElementById('lesson-root');
    root.querySelector('.lesson-actions').append(studyShare.page('שיתוף השיעור',
      `${topic.title} · שיעור ${lesson.n} · ${lesson.title}`, lessonHref(topic, lesson)));
    if (lesson.narrated && parts[2]?.question === '2023-spring-a-3') root.querySelector('#podcast').dataset.stationAlias = '';
    const intro = root.querySelector('.fault-launch');
    if (intro) root.querySelector('.lesson-head').after(intro);
    if (lesson.podcastBefore && parts.length) {
      document.getElementById(lesson.podcastBefore)?.before(root.querySelector('#podcast'));
    }
    for (const launch of root.querySelectorAll('.fault-launch, [data-fault-step]')) {
      launch.addEventListener('click', async () => {
        if (launch.disabled) return;
        const startingHash = location.hash;
        launch.disabled = true;
        try {
          const openIntro = intro?.dataset.lightingIntro === 'outdoor'
            ? (await import('./outdoor-intro.mjs?v=1')).openOutdoorIntro
            : intro?.hasAttribute('data-lighting-intro')
            ? (await import('./lighting-intro.mjs?v=shop26b')).openLightingIntro
            : intro?.hasAttribute('data-demand-intro')
            ? (await import('./demand-intro.mjs?v=1')).openDemandIntro
            : intro?.hasAttribute('data-load-intro')
            ? (await import('./load-intro.mjs?v=shop26b')).openLoadIntro
            : intro?.hasAttribute('data-power-factor-intro')
            ? (await import('./power-factor-intro.mjs?v=1')).openPowerFactorIntro
            : intro?.hasAttribute('data-energy-intro')
            ? (await import('./energy-intro.mjs?v=5')).openEnergyIntro
            : intro?.hasAttribute('data-neutral-intro')
            ? (await import('./neutral-intro.mjs?v=unist2')).openNeutralIntro
            : intro?.hasAttribute('data-instant-intro')
            ? (await import('./instant-intro.mjs?v=1')).openInstantIntro
            : intro?.hasAttribute('data-busbar-intro')
            ? (await import('./busbar-intro.mjs?v=panels3')).openBusbarIntro
            : (await import('./fault-intro.mjs?v=23')).openFaultIntro;
          if (root.isConnected && location.hash === startingHash && !root.querySelector('.fault-intro[open]')) {
            openIntro(root, launch, tex, questionLoads, setupDiagramViews, setupFaultLoop);
          }
        } catch (error) {
          console.warn('Fault exercise unavailable', error);
          launch.textContent = 'השיעור הפרטי לא נטען. לחצו כדי לנסות שוב';
        } finally {
          launch.disabled = false;
        }
      });
    }
    const simulation = root.querySelector('#apartment-simulation');
    if (simulation) {
      const header = root.querySelector('.lesson-head');
      const launch = simulation.querySelector('a.btn[data-apartment-player]');
      const artwork = document.createElement('img');
      artwork.src = 'assets/apartment-sim/workstation.webp';
      artwork.alt = '';
      simulation.querySelector('svg').remove();
      launch.className = 'simulation-launch';
      launch.prepend(artwork);
      launch.insertAdjacentHTML('beforeend', '<span class="simulation-play" aria-hidden="true">▶</span>');
      header.querySelector('.head-chips').before(launch);
      header.classList.add('has-simulation');
      simulation.className = 'simulation-shortcuts';
      simulation.querySelector('p').prepend('מעבר ישיר בהדמיה: ');
    }
    // each section's heading carries its number, as in the table of contents
    data.sections.forEach((s, n) => {
      const h = root.querySelector(`#${CSS.escape(s.id)} > h2`);
      if (h) h.innerHTML = `<span class="sec-num" aria-hidden="true">${n + 1}</span><span class="sec-title">${h.innerHTML}</span>`;
    });
    // links inside the lesson are written as href="#place"
    root.querySelectorAll('a[href^="#"]').forEach(a => {
      const href = a.getAttribute('href');
      if (!href.startsWith('#/')) a.setAttribute('href', lessonHref(topic, lesson, href.slice(1)));
    });
    renderMath(root);
    isolateNumbers(root);
    const loopDemo = root.querySelector('.loop-demo');
    if (loopDemo) setupFaultLoop(loopDemo);
    root.querySelectorAll('figure[data-study-view]').forEach(setupDiagramViews);
    const wave = root.querySelector('[data-fault-wave]');
    if (wave) import('./instant-current.mjs?v=1').then(({mountWave}) => {
      if (wave.isConnected) mountWave(wave);
    }).catch(() => {
      wave.querySelectorAll('.iw-seek,.iw-actions').forEach(node => node.remove());
      wave.querySelector('[data-iw-note]').textContent = 'ההמחשה לא נטענה. הגרף מציג את רגע ההתחלה.';
    });
    root.querySelectorAll('[data-apartment-player]').forEach(link =>
      link.addEventListener('click', openApartmentPlayer));
    if (root.querySelector('.sk-zoom')) setupSketchZoom(root);
    const interpolation = root.querySelector('[data-room-slider]');
    if (interpolation) setupRoomInterpolation(interpolation);
    const decorateTools = cadToolLabels(root.querySelector('.cad-symbols'));
    if (decorateTools) root.querySelectorAll('.lesson-body, .q-text, .concept-term').forEach(decorateTools);
    if (data.quiz.length) setupQuiz(root.querySelector('.quiz'), data.quiz, key, topic, lesson, decorateTools);
    const questionLoads = new Map();
    for (const host of root.querySelectorAll('[data-exam-question]')) {
      questionLoads.set(host, loadLessonQuestion(host));
    }
    let listeningReady;
    if (lesson.listening) {
      const panel = root.querySelector('[data-listening]');
      listeningReady = import('./guided-audio.mjs?v=1')
        .then(module => module.mountListening(panel, lessonHref(topic, lesson)))
        .then(dispose => {
          if (root.isConnected) stopListening = dispose;
          else dispose?.();
        }).catch(error => console.warn('Native audio controls in use', error));
    } else if (parts.length) {
      for (const part of parts) if (part.question) {
        part.card = root.querySelector('[data-exam-question="' + part.question + '"]');
        part.ready = questionLoads.get(part.card);
      }
      // Do not apply positions from the previous edition to unrelated recordings.
      stopListening = setupPodcast(root.querySelector('#podcast'), practiceOnly ? key + '.practice' : parts.some(p => p.question) ? key + '.theory' : key, parts);
    }
    followReader(topic, lesson);
    if (lesson.previousPodcast) {
      // Keep the original illustrations, saved position and speed. Load only on request.
      const box = root.querySelector('#previous-podcast');
      const stopSeries = stopListening;
      let stopPrevious;
      stopListening = () => { stopPrevious?.(); stopSeries?.(); };
      box.addEventListener('toggle', () => {
        if (!box.open) { box.querySelector('audio')?.pause(); return; }
        if (stopPrevious || !box.isConnected) return;
        const tracks = audioParts(lesson.previousPodcast);
        box.insertAdjacentHTML('beforeend', podcastHtml(tracks, 'original-player', 'הקלטה קודמת'));
        stopPrevious = setupPodcast(box.querySelector('#original-player'), key, tracks);
      });
      root.addEventListener('play', event => {
        if (event.target.matches('audio')) root.querySelectorAll('audio').forEach(other => {
          if (other !== event.target) other.pause();
        });
      }, true);
    }
    if (lesson.narrated && root.querySelector('#station-audio')) {
      const box = root.querySelector('#station-audio');
      const card = root.querySelector('[data-exam-question="2023-spring-a-3"]');
      const button = box.querySelector('[data-page]');
      root.querySelector('#station-demo')?.insertAdjacentHTML('beforebegin',
        '<a class="btn ghost" href="#/power-systems/8/station-audio">פתרון עם קריינות והמחשות</a> ');
      const stopPodcast = stopListening;
      let stopGuide;
      stopListening = () => {
        stopGuide?.();
        stopPodcast?.();
      };
      root.addEventListener('play', event => {
        if (event.target.matches('audio')) root.querySelectorAll('audio').forEach(other => {
          if (other !== event.target) other.pause();
        });
      }, true);
      box.addEventListener('toggle', async () => {
        if (!box.open) { box.querySelector('audio')?.pause(); return; }
        if (stopGuide) return;
        await questionLoads.get(card);
        if (!root.isConnected || !box.open || stopGuide) return;
        const tracks = audioParts(lesson.narrated);
        box.insertAdjacentHTML('beforeend', podcastHtml(tracks, 'station-player', 'פתרון מודרך'));
        const player = box.querySelector('#station-player');
        stopGuide = setupPodcast(player, key + '.station2023', tracks);
        button.disabled = !card.querySelector('.bank-original img');
        button.onclick = async () => {
          const audio = player.querySelector('audio');
          audio.pause();
          const {openQuestion} = await import('./private-question.mjs?v=4');
          if (!box.isConnected) return;
          const viewer = openQuestion(box, card);
          if (viewer) audio.dispatchEvent(new CustomEvent('paperopen', {detail:viewer}));
        };
      });
    }
    if (questionLoads.size || listeningReady) {
      const hash = location.hash;
      const pending = Promise.all([listeningReady, ...questionLoads.values()]);
      // Apply a linked part/time immediately so delayed scans cannot undo a manual seek.
      const opensPodcast = ['podcast', 'illustrations', 'video-preview'].includes(place) ||
        (parts.length && !lesson.listening && place?.startsWith('podcast-'));
      if (place && place !== intro?.id && !opensPodcast) await pending;
      if (!root.isConnected || hash !== location.hash) return;
    }
    goToPlace(place);
  }

  // The AutoCAD commands folder: its pages come from autocad.mjs, with the lessons' tool icons and the simulator dialog.
  const drawingCourse = () => catalog.topics.find(t => t.id === 'technical-drawing');
  function showCommands(rest) {
    leaveLesson();
    const hash = location.hash;
    setChrome('other', rest.length ? { href: '#/autocad', label: 'חזרה לפקודות' }
      : { href: '#/technical-drawing', label: 'חזרה לשיעורי השרטוט' });
    setTitle('פקודות AutoCAD');
    app.innerHTML = '<p class="loading" role="status">טוען…</p>';
    import('./autocad.mjs?v=guide-download1').then(async ({ commandPage }) => {
      const page = await commandPage(rest, norm, drawingCourse());
      if (hash !== location.hash) return;
      if (!page) return showNotFound();
      setTitle(page.title, `/${['autocad', ...rest].map(encodeURIComponent).join('/')}`);
      setChrome('other', page.back);
      app.innerHTML = page.html;
      page.setup?.(app);
      const commandNav = app.querySelector('.cmd-head nav');
      if (commandNav) {
        commandNav.classList.add('share-row');
        const crumbs = document.createElement('span');
        crumbs.append(...commandNav.childNodes);
        commandNav.append(crumbs, studyShare.page('שיתוף מדריך הפקודה', page.title, '#/autocad/' + rest[0]));
      }
      const decorate = cadToolLabels(app.querySelector('.cad-symbols'));
      if (decorate) app.querySelectorAll('.cmd-body, .cmd-does').forEach(decorate);
      app.querySelectorAll('[data-apartment-player]').forEach(link => link.addEventListener('click', openApartmentPlayer));
      isolateNumbers(app);
      window.scrollTo(0, 0);
    }).catch(() => {
      if (hash === location.hash) showNotFound();
    });
  }


  function openApartmentPlayer(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const dialog = document.createElement('dialog');
    if (!dialog.showModal) return;
    event.preventDefault();
    const link = event.currentTarget;
    dialog.className = 'apartment-dialog';
    const commandTitle = link.getAttribute('aria-label') || (link.href.includes('?command=') ? link.textContent.trim() : '');
    dialog.setAttribute('aria-label', commandTitle || 'עמדת השרטוט של הדירה');
    const player = document.createElement('iframe');
    player.title = commandTitle || 'הדמיה מודרכת של בניית תוכנית הדירה';
    player.allow = 'web-share';
    player.src = link.href;
    dialog.append(player);
    document.body.append(dialog);
    function requestClose(message) {
      if (message.origin === location.origin && message.source === player.contentWindow &&
          message.data === 'apartment-sim-close') dialog.close();
    }
    function routeChanged() { if (dialog.open) dialog.close(); }
    window.addEventListener('message', requestClose);
    window.addEventListener('hashchange', routeChanged);
    dialog.addEventListener('close', () => {
      window.removeEventListener('message', requestClose);
      window.removeEventListener('hashchange', routeChanged);
      dialog.remove();
      if (link.isConnected) link.focus({ preventScroll: true });
    }, { once: true });
    dialog.showModal();
  }

  function setupSketchZoom(root) {
    const dialog = document.createElement('dialog');
    dialog.className = 'sk-dialog';
    dialog.setAttribute('aria-label', 'הגדלת איור');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn ghost';
    close.textContent = 'סגירה';
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    root.append(dialog);
    root.addEventListener('click', event => {
      const button = event.target.closest('button.sk-zoom');
      if (!button) return;
      const figure = button.closest('figure');
      const note = figure.querySelector('figcaption, .study-status');
      const caption = document.createElement('p');
      caption.textContent = note.textContent;
      dialog.replaceChildren(close, button.querySelector('svg').cloneNode(true), caption);
      dialog.showModal();
    });
  }

  // Keep each diagram and its controls together when a lesson is opened again.
  function setupDiagramViews(figure) {
    const choices = [...figure.querySelectorAll('button[data-view]')];
    const layers = figure.querySelectorAll('[data-layer]');
    const status = figure.querySelector('.study-status');
    function select(choice) {
      const view = choice.dataset.view;
      figure.dataset.studyView = view;
      choices.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
      layers.forEach(layer => {
        layer.toggleAttribute('hidden', !layer.dataset.layer.split(' ').includes(view));
      });
      status.textContent = choice.dataset.note;
    }
    function activate(button) {
      figure.classList.add('study-started');
      select(button);
      figure.querySelectorAll('.study-draw').forEach(path => {
        path.getAnimations().forEach(animation => { animation.currentTime = 0; });
      });
    }
    choices.forEach(button => button.addEventListener('click', () => activate(button)));
    figure.querySelectorAll('[data-pick]').forEach(point => {
      point.addEventListener('click', () => activate(choices.find(b => b.dataset.view === point.dataset.pick)));
    });
    select(choices.find(button => button.dataset.view === figure.dataset.studyView));
  }

  function setupRoomInterpolation(slider) {
    const figure = slider.closest('figure');
    const marker = figure.querySelector('.tick-dot.on');
    const track = figure.querySelector('.track');
    const fill = figure.querySelector('.track-on');
    const output = figure.querySelector('output');
    function update() {
      const k = slider.valueAsNumber;
      const fraction = (k - Number(slider.min)) / (Number(slider.max) - Number(slider.min));
      const x = track.x1.baseVal.value + fraction * (track.x2.baseVal.value - track.x1.baseVal.value);
      const percent = Number((60 + fraction * (66 - 60)).toFixed(2));
      marker.setAttribute('cx', x);
      fill.setAttribute('x2', x);
      output.textContent = 'מקדם אולם ' + k + ' · נצילות ' + percent + '%';
      slider.setAttribute('aria-valuetext', output.textContent);
    }
    slider.addEventListener('input', update);
    update();
  }

  function setupFaultLoop(figure) {
    const choices = figure.querySelectorAll('[data-choose]');
    const faultButton = figure.querySelector('[data-change-fault]');
    const highlight = figure.querySelector('[data-show-path]');
    const strokes = figure.querySelector('.loop-strokes');
    const caption = figure.querySelector('.loop-caption');
    const description = figure.querySelector('desc');
    const wires = new Map([...figure.querySelectorAll('[data-wire]')]
      .map(path => [path.dataset.wire, path.getAttribute('d')]));

    const routes = {
      normal: ['phase', 'load', 'neutral', 'winding'],
      tt: ['phase', 'contact', 'case', 'local-earth', 'soil', 'source-earth', 'winding'],
      'tn-s': ['phase', 'contact', 'case', 'pe', 'winding']
    };
    const explanations = {
      normal: 'מצב תקין. הזרם עובר מהפאזה דרך העומס וחוזר לשנאי במוליך האפס (N).',
      tt: 'רגע התקלה, לפני הניתוק. הפאזה נוגעת במעטפת. הזרם עובר דרך מוליך ההגנה (PE) לאלקטרודת המתקן, דרך האדמה לאלקטרודת המקור ומשם לשנאי.',
      'tn-s': 'רגע התקלה, לפני הניתוק. הפאזה נוגעת באותה מעטפת. עכשיו מוליך ההגנה (PE) מחבר אותה במסלול מתכתי עד לנקודת האפס של השנאי.'
    };

    function render(animate) {
      const fault = figure.dataset.state === 'fault';
      const route = fault ? figure.dataset.method : 'normal';
      const practice = fault ? 'הפאזה נוגעת במעטפת. נסה לעקוב באצבע מהמעטפת עד לשנאי.' :
        'הבידוד תקין. נסה לעקוב באצבע מהפאזה דרך העומס ובחזרה לשנאי.';
      caption.textContent = highlight.checked ? explanations[route] : practice;
      description.textContent = figure.dataset.method.toUpperCase() + '. ' + caption.textContent;
      faultButton.textContent = fault ? 'חזור למצב תקין' : 'הדמה תקלה במעטפת';
      choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.choose === figure.dataset.method)));
      strokes.replaceChildren();
      if (!highlight.checked) return;

      // Consecutive wires share a terminal. Join them into one continuous trace.
      const trace = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const d = routes[route].map((key, i) => i ? wires.get(key).replace(/^M/, 'L') : wires.get(key)).join(' ');
      trace.setAttribute('d', d);
      trace.setAttribute('pathLength', '1');
      if (animate) trace.classList.add('draw-loop');
      strokes.append(trace);
    }

    choices.forEach(b => b.addEventListener('click', () => {
      if (b.dataset.choose === figure.dataset.method) return;
      figure.dataset.method = b.dataset.choose;
      render(true);
    }));
    faultButton.addEventListener('click', () => {
      figure.dataset.state = figure.dataset.state === 'normal' ? 'fault' : 'normal';
      render(true);
    });
    highlight.addEventListener('change', () => render(true));
    render(false);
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
  // folded away under the lesson: it opens with a tap, or when a link leads to it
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
    return `<details class="lesson-concepts" id="lesson-concepts">
      <summary>
        <span class="lc-head">${icon('book')}<span class="lc-title">מושגים בשיעור</span><span class="lc-count">${list.length}</span>${icon('down', 'lc-chevron')}</span>
        <span class="lc-hint">לפי הסדר בשיעור. לחיצה על מושג מובילה להסבר שלו בסיכום.</span>
      </summary>
      ${groups.map(g => `
        ${g.title ? `<h3 class="concept-group">${esc(g.title)}</h3>` : ''}
        <ul class="concept-rows">${g.items.map(({ c, where }) => `
          <li><a href="#/${esc(where)}"><span class="concept-term">${esc(c.term)}</span><span class="concept-def">${rich(c.def)}</span></a></li>`).join('')}
        </ul>`).join('')}
    </details>`;
  }

  function goToPlace(place) {
    if (place === 'station-audio' && document.querySelector('#podcast[data-station-alias]')) place = 'podcast-3';
    // Keep the three published chapter links from the original exercise-only player.
    if (shownLesson === 'power-systems/10' && document.querySelector('#podcast [data-part="2"]')) {
      if (place === 'podcast-2-909') place = 'podcast-3-909';
      else if (place === 'podcast-1-1140' || place === 'podcast-1-1260') place = place.replace('podcast-1-', 'podcast-2-');
    }
    const episode = /^podcast-(\d+)(?:-(\d+))?$/.exec(place);
    if (episode) {
      const podcast = document.getElementById('podcast');
      const button = podcast?.querySelectorAll('.pod-part')[Number(episode[1])-1];
      button?.click();
      if (episode[2] && (button || episode[1] === '1')) {
        podcast?.dispatchEvent(new CustomEvent('podcast-seek', { detail: Number(episode[2]) }));
      }
      place = 'podcast';
    }
    if (place === 'illustrations' || place === 'video-preview') {
      place = 'podcast';
    }
    const el = place && document.getElementById(place);
    if (!el || place === 'lesson-top') { window.scrollTo(0, 0); return; }
    if (el.matches('.fault-launch, [data-fault-step]')) { el.click(); return; }
    for (let p = el.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true;
    if (el.tagName === 'DETAILS') el.open = true;
    el.scrollIntoView({ block: 'start' });
    el.classList.remove('flash');
    void el.offsetWidth; // restart the animation
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 2700);
  }

  /* ---------- the lesson's table of contents, floating over the lesson */

  function navHtml(topic, lesson, data, hasConcepts) {
    const items = [{ id: 'lesson-top', mark: icon('up'), title: 'תחילת השיעור' }];
    if (data.places['first-steps']) items.push({ id: 'first-steps', mark: icon('bolt'), title: 'שיעור פרטי' });
    const tracks = audioParts(lesson);
    const playerItem = { id: 'podcast', mark: icon('headphones'), title: lesson.listening ? 'הסבר קולי ותרגול' : isPracticeOnly(tracks) ? 'תרגול מוקלט' : lesson.illustrations ? 'פודקאסט והמחשות' : 'פודקאסט השיעור' };
    const before = data.sections.find(s => s.id === lesson.podcastBefore);
    if (tracks.length && !before) items.push(playerItem);
    if (lesson.narrated && !lesson.audio?.[2]?.question) items.push({id:'station-audio', mark:icon('headphones'), title:'שיעור פרטי עם קריינות · ' + (lesson.narrated.title || 'אביב 2023 מועד א׳ · שאלה 3')});
    data.sections.forEach((s, n) => {
      if (tracks.length && s === before) items.push(playerItem);
      items.push({ id: s.id, mark: String(n + 1), title: s.title, section: true });
    });
    if (hasConcepts) items.push({ id: 'lesson-concepts', mark: icon('book'), title: 'מושגים בשיעור' });
    if (data.quiz.length) items.push({ id: 'quiz', mark: icon('question'), title: 'שאלות הבנה' });
    if (topic.id === 'power-systems' && lessonExamTopics[lesson.n]) {
      items.push({ id: 'exam-practice', mark: icon('book'), title: 'תרגול בשאלות מה״ט' });
    }
    return `
      <button type="button" class="nav-fab" data-open-nav aria-haspopup="dialog" aria-controls="toc-sheet">
        ${icon('list')}<span class="fab-text">תוכן השיעור</span>
      </button>
      <div class="sheet-wrap" id="toc-sheet" hidden>
        <div class="sheet-backdrop" data-close-nav></div>
        <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="toc-sheet-title">
          <div class="sheet-grip" aria-hidden="true"></div>
          <div class="sheet-head">
            <div>
              <div class="sheet-kicker">שיעור ${lesson.n} · ${esc(lesson.title)}</div>
              <h2 id="toc-sheet-title">תוכן השיעור</h2>
            </div>
            <button type="button" class="icon-btn" data-close-nav aria-label="סגירה">${icon('close')}</button>
          </div>
          <ol class="sheet-list">${items.map(it => `
            <li><a class="sl-item${it.section ? ' section' : ''}" href="${lessonHref(topic, lesson, it.id)}" data-id="${esc(it.id)}">
              <span class="sl-num">${it.mark}</span><span class="sl-title">${esc(it.title)}</span>${it.section ? `<span class="sl-state">${icon('check')}</span>` : ''}</a></li>`).join('')}
          </ol>
        </div>
      </div>`;
  }

  // Follows the reader down the lesson: the floating button and the table of contents show the
  // section on screen, a thin bar under the header fills up, and how far the reader got and where
  // they stopped are kept for the list of lessons.
  function followReader(topic, lesson) {
    const key = lessonKey(topic, lesson);
    const floating = app.querySelector('.nav-fab');
    const fabText = floating.querySelector('.fab-text');
    const podcast = app.querySelector('#podcast.podcast');
    const speeds = podcast?.querySelector('.speeds');
    const wave = app.querySelector('[data-fault-wave]');
    const station = app.querySelector('#station-audio');
    // Keep the floating contents button out of the way of the media controls.
    function avoidOverlap() {
      const button = floating.getBoundingClientRect();
      const overlaps = area => area.top < button.bottom && area.bottom > button.top;
      const coversPodcast = speeds && overlaps({
        top: (podcast.querySelector('.pod-replay') ? podcast : speeds).getBoundingClientRect().top,
        bottom: podcast.getBoundingClientRect().bottom
      });
      floating.style.visibility = coversPodcast || (wave && overlaps(wave.getBoundingClientRect())) || (station?.open && overlaps(station.getBoundingClientRect())) ? 'hidden' : '';
    }
    const sheet = document.getElementById('toc-sheet');
    const marks = [...sheet.querySelectorAll('.sl-item')]
      .map(a => ({ a, id: a.dataset.id, el: document.getElementById(a.dataset.id), title: a.querySelector('.sl-title').textContent, section: a.classList.contains('section') }))
      .filter(m => m.el && !m.el.matches('.fault-launch'));
    const sections = marks.filter(m => m.section);
    const total = sections.length;
    const lastSection = marks.indexOf(sections[total - 1]);
    const stored = load('read.' + key);
    let reached = stored ? Math.min(stored.max || 0, total) : 0;
    let current = null, ticking = false;

    function paintRead() {
      sections.forEach((m, n) => m.a.classList.toggle('read', n < reached));
    }
    function update() {
      ticking = false;
      if (podcast || station) avoidOverlap();
      const line = header.offsetHeight + Math.min(160, window.innerHeight * 0.3);
      let cur = marks[0];
      for (const m of marks) { if (m.el.getBoundingClientRect().top <= line) cur = m; else break; }
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (readBar) readBar.style.width = (room > 0 ? Math.min(100, window.scrollY / room * 100) : 0) + '%';
      if (cur === current) return;
      current = cur;
      marks.forEach(m => m.a.classList.toggle('current', m === cur));
      const n = sections.indexOf(cur) + 1;
      const now = cur.section ? n : marks.indexOf(cur) > lastSection ? total : 0;
      if (now > reached) { reached = now; save('read.' + key, { max: reached, total }); paintRead(); }
      fabText.innerHTML = cur.section ? `<b>${n}/${total}</b>${esc(cur.title)}` : cur.id === 'lesson-top' ? 'תוכן השיעור' : esc(cur.title);
      save('last', { key, place: cur.id, label: cur.title, idx: cur.section ? n : 0, total });
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const watchPlayers = (podcast || station) && new ResizeObserver(onScroll);
    if (podcast) watchPlayers.observe(podcast);
    if (station) watchPlayers.observe(station);
    paintRead();
    update();
    stopFollowing = () => {
      watchPlayers?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }
  function leaveLesson() {
    practiceRender++;
    closeNav(false);
    if (stopListening) { stopListening(); stopListening = null; }
    if (stopFollowing) { stopFollowing(); stopFollowing = null; }
    if (stopPractice) { stopPractice(); stopPractice = null; }
    shownLesson = null;
  }

  let navReturn = null; // where the focus goes back to when the table of contents closes
  function openNav() {
    const wrap = document.getElementById('toc-sheet');
    if (!wrap || !wrap.hidden) return;
    navReturn = document.activeElement;
    wrap.hidden = false;
    document.documentElement.classList.add('sheet-open');
    void wrap.offsetWidth; // start from below, so the sheet slides up
    wrap.classList.add('open');
    const list = wrap.querySelector('.sheet-list');
    const cur = wrap.querySelector('.sl-item.current') || wrap.querySelector('.sl-item');
    list.scrollTop = Math.max(0, cur.offsetTop - list.clientHeight / 2 + cur.offsetHeight / 2);
    cur.focus({ preventScroll: true });
  }
  function closeNav(returnFocus) {
    const wrap = document.getElementById('toc-sheet');
    if (!wrap || wrap.hidden) return;
    wrap.classList.remove('open');
    wrap.hidden = true;
    document.documentElement.classList.remove('sheet-open');
    if (returnFocus && navReturn && document.contains(navReturn)) navReturn.focus({ preventScroll: true });
    navReturn = null;
  }
  app.addEventListener('click', e => {
    if (e.target.closest('[data-open-nav]')) { openNav(); return; }
    if (e.target.closest('[data-close-nav]')) { closeNav(true); return; }
    if (e.target.closest('.sl-item')) closeNav(false); // and the link moves to its place
  });
  document.addEventListener('keydown', e => {
    const wrap = document.getElementById('toc-sheet');
    if (!wrap || wrap.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeNav(true); return; }
    if (e.key !== 'Tab') return;
    // the focus stays inside the open sheet
    const items = [...wrap.querySelectorAll('a, button')];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function showNotFound() {
    leaveLesson();
    setTitle('לא נמצא');
    setChrome('other', { href: '#/', label: 'חזרה לדף הבית' });
    app.innerHTML = `<section class="empty-state">
      <div class="empty-emoji" aria-hidden="true">🧭</div>
      <h1 tabindex="-1">הדף הזה לא קיים</h1>
      <p class="muted">ייתכן שהקישור השתנה. כל הסיכומים מחכים בדף הבית.</p>
      <a class="btn" href="#/">${icon('home')}לדף הבית</a>
    </section>`;
    window.scrollTo(0, 0);
  }
  /* ---------- questions */

  function quizHtml(quiz) {
    return `<section class="quiz" id="quiz">
      <div class="quiz-head">
        <h2>שאלות הבנה</h2>
        <span class="quiz-count"><b class="quiz-done">0</b>/${quiz.length}</span>
      </div>
      <span class="bar quiz-bar" aria-hidden="true"><span></span></span>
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

  function setupQuiz(el, quiz, key, topic, lesson, decorateTools) {
    const answers = quiz.map(() => null); // true = right, false = wrong
    const summary = el.querySelector('.quiz-summary');
    let celebrated = false;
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
      const feedback = item.querySelector('.q-feedback');
      feedback.innerHTML = right
        ? `<p class="q-verdict">נכון!</p><details><summary>למה?</summary><p>${rich(q.explain)}</p>${more}</details>`
        : `<p class="q-verdict">לא נכון. התשובה היא ״${q.a ? 'כן' : 'לא'}״.</p><p>${rich(q.explain)}</p>${more}`;
      decorateTools?.(feedback);
      isolateNumbers(feedback);
      update();
    }

    function update() {
      const done = answers.filter(a => a !== null).length;
      el.querySelector('.quiz-done').textContent = done;
      el.querySelector('.quiz-bar > span').style.width = (done / quiz.length * 100) + '%';
      if (done < quiz.length) { summary.innerHTML = ''; return; }
      const correct = answers.filter(Boolean).length;
      save('quiz.' + key, { correct, total: quiz.length, date: new Date().toISOString().slice(0, 10) });
      const share = correct / quiz.length;
      const [emoji, words] = share === 1 ? ['🎉', 'מושלם! כל התשובות נכונות.']
        : share >= 0.8 ? ['👏', 'יפה מאוד!']
        : share >= 0.6 ? ['👍', 'כמעט שם. כדאי לעבור שוב על הטעויות.']
        : ['💪', 'כדאי לקרוא שוב את ההסברים, ולנסות שוב.'];
      summary.innerHTML = `<span class="qs-emoji" aria-hidden="true">${emoji}</span>
        <p><strong>${correct} נכונות מתוך ${quiz.length}.</strong> <span class="qs-words">${words}</span></p>
        <div class="quiz-actions">
          ${correct < quiz.length ? '<button type="button" class="btn" data-again="wrong">לענות שוב על הטעויות</button>' : ''}
          <button type="button" class="btn ghost" data-again="all">להתחיל מחדש</button>
        </div>`;
      if (share >= 0.8 && !celebrated) { celebrated = true; celebrate(); }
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
      celebrated = false;
      update();
      if (first) first.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }

  // a short shower of confetti for a good score
  function celebrate() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti';
    box.setAttribute('aria-hidden', 'true');
    const colors = ['var(--teal)', 'var(--amber)', 'var(--blue)', 'var(--purple)', 'var(--ok)', 'var(--mark)'];
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('span');
      s.style.left = (Math.random() * 100) + '%';
      s.style.background = colors[i % colors.length];
      s.style.animationDelay = (Math.random() * 0.5) + 's';
      s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
      s.style.setProperty('--turn', (Math.random() * 900 - 450) + 'deg');
      box.append(s);
    }
    document.body.append(box);
    setTimeout(() => box.remove(), 3000);
  }
  /* ---------- podcast */

  const SPEEDS = [1, 1.25, 1.5, 1.75, 2];
  // a lesson's podcast in the catalog: one file, or a list of parts, each a file or {"title", "file"}
  function isPracticeOnly(parts) {
    return parts.length > 0 && parts.every(part => part.question);
  }
  function audioParts(lesson) {
    if (!lesson.audio) return [];
    // a part is a file, or {title, file}; the buttons say "חלק 1", "חלק 2", … and a title, when given,
    // is shown in full under them for the part that is on
    return [].concat(lesson.audio).map((p, i) => typeof p === 'string'
      ? { label: `חלק ${i + 1}`, title: '', file: audioUrl(p) }
      : { label: p.label || `חלק ${i + 1}`, title: p.title || '',
          file: audioUrl(p.question && p.revision ? p.file + '?v=' + p.revision : p.file),
          art: lesson.illustrations?.[i], question: p.question, revision: p.revision });
  }
  function podcastHtml(parts, id = "podcast", title = "פודקאסט השיעור") {
    const series = parts.some(part => part.question);
    if (series) title = isPracticeOnly(parts) ? 'תרגול מוקלט עם המחשות' : 'פודקאסט עם המחשות';
    return `<section class="card podcast${series ? ' pod-series' : ''}" id="${id}" aria-label="${title}">
      <h2><span class="pod-ico">${icon('headphones')}</span>${title}${parts.length > 1 ? ` <span class="pod-count">${parts.length} חלקים</span>` : ''}</h2>
      ${parts.length > 1 ? `<div class="pod-parts" role="group" aria-label="חלקי הפודקאסט">${parts.map((p, i) =>
        `<button type="button" class="pod-part" data-part="${i}" aria-pressed="false"${p.title ? ` title="${esc(p.title)}"` : ''}>${esc(p.label)}${series ? `<small>${p.question ? 'שאלה ' + esc(p.question.split('-').at(-1)) : 'סיכום עיוני'}</small>` : ''}</button>`).join('')}</div>` : ''}
      ${parts.length > 1 && parts.some(p => p.title) ? '<p class="pod-now" aria-live="polite"></p>' : ''}
      <div class="pod-stage">
      ${parts[0].art ? '<div class="pod-art"></div>' : ''}
      <audio controls preload="metadata" src="${esc(parts[0].file)}"></audio>
      <div class="speeds" role="group" aria-label="מהירות השמעה"><span class="speeds-label">מהירות:</span>
        ${SPEEDS.map(s => `<button type="button" class="speed" data-speed="${s}">${s}×</button>`).join('')}
      </div>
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
    // Exams mount the same controls with their own question viewer.
    if (el.id !== 'network-listening') {
      import('./podcast/playback.mjs?v=1').then(({playbackControls}) => {
        if (el.isConnected) playbackControls(audio, catalog.site.playback);
      }).catch(error => console.warn('Native audio controls in use', error));
    }

    // each part remembers where the last listen stopped; a lesson with parts also remembers which part
    const posKey = i => {
      // The two lesson 10 exercises retain their individual positions after prepending theory.
      if (parts[0].art === 'theory10' && parts[i].question) return 'pos.power-systems/10.practice.' + (i - 1);
      const partKey = ['office09','panels09'].includes(parts[i].art) ? key.replace(/\.theory$/, '') : key;
      const base = parts.length > 1 ? `pos.${partKey}.${i}` : `pos.${key}`;
      // A new cut can put a different scene at the old offset. Leave exercise bookmarks intact.
      return parts[i].revision ? `${base}.v${parts[i].revision}` : base;
    };
    let part = 0, saved = 0, ready = false, requestedTime = null;
    const panel = el.querySelector('.pod-art');
    let drawing, revision = 0, chapterRequest = null;
    async function showArt() {
      const request = ++revision;
      const stayWide = panel.parentElement.classList.contains('pod-wide');
      drawing?.dispose();
      drawing = null;
      panel.textContent = 'טוען את ההמחשה…';
      try {
        const { mount, timeline, locate, pairedSource } = await import('./podcast/player.mjs?v=audio3');
        if (revision !== request) return;
        const active = parts[part];
        if (active.question) {
          await active.ready;
          if (revision !== request || !el.isConnected) return;
          if (!active.card?.querySelector('.bank-answer')) throw Error('Missing question ' + active.question);
        }
        // A class can have its own narrated walkthrough of the shared question.
        const track = active.question && active.art === 's26/lesson'
          ? await recordedQuestion(active.card)
          : active.track ?? await timeline(active.art);
        if (revision !== request || !el.isConnected) return;
        // A tab can outlive a deployment. The loaded cues own their audio cut.
        const paired = pairedSource(active.file, track.recording);
        if (paired !== active.file) {
          active.file = paired;
          ready = false;
          saved = 0;
          // Discard a different cut's offset but honor an explicit chapter link.
          requestedTime = chapterRequest ?? 0;
        }
        chapterRequest = null;
        drawing = mount(panel, audio, track, parts.length === 1 ? parts[0].title : active.label, stayWide, isolateNumbers);
        if (active.question) {
          const { attachExercise } = await import('./podcast/class-exercise.mjs?v=2');
          if (revision !== request || !el.isConnected) return;
          const detach = attachExercise(panel, audio, active.card, track, locate);
          const original = drawing;
          drawing = { dispose() { detach(); original.dispose(); } };
        }
      } catch (e) {
        if (revision !== request) return;
        console.warn('Illustration unavailable', e);
        panel.innerHTML = 'ההמחשה לא נטענה. אפשר להמשיך להאזין. <button type="button" data-retry>ניסיון נוסף</button>';
      }
    }
    function remember() {
      if (ready && !audio.ended) {
        saved = audio.currentTime;
        save(posKey(part), saved);
      }
    }
    function choose(i, play) {
      part = i;
      chapterRequest = requestedTime = null;
      ready = false;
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
      el.classList.toggle('pod-exercise', !!parts[i].question);
      if (panel) showArt();
      if (play) audio.play().catch(() => { /* the browser may ask for a tap first */ });
    }
    el.addEventListener('click', e => {
      if (e.target.closest('[data-retry]')) {
        const active = parts[part];
        if (active.card && !active.card.querySelector('.bank-answer')) active.ready = loadLessonQuestion(active.card);
        showArt();
      }
      const b = e.target.closest('.speed');
      if (b) { const s = Number(b.dataset.speed); setSpeed(s); save('speed', s); }
      const p = e.target.closest('.pod-part');
      if (p && Number(p.dataset.part) !== part) {
        const playing = !audio.paused;
        remember();
        choose(Number(p.dataset.part), playing);
      }
    });
    // A shared chapter link takes priority over the resume point, even on a cold load.
    el.addEventListener('podcast-seek', ({ detail: seconds }) => {
      if (panel && !drawing) chapterRequest = seconds;
      if (!ready) requestedTime = seconds;
      else if (seconds < audio.duration) audio.currentTime = seconds;
    });
    audio.addEventListener('loadedmetadata', () => {
      if (!audio.readyState) return;
      const t = requestedTime ?? Number(load(posKey(part)));
      requestedTime = null;
      if (t > 0 && t < audio.duration - 0.25) audio.currentTime = saved = t;
      ready = true;
    });
    audio.addEventListener('timeupdate', () => {
      if (Math.abs(audio.currentTime - saved) >= 5) remember();
    });
    audio.addEventListener('pause', remember);
    audio.addEventListener('seeked', remember);
    window.addEventListener('pagehide', remember);
    audio.addEventListener('ended', () => {
      saved = 0;
      save(posKey(part), 0);
      if (part < parts.length - 1) choose(part + 1, true); // on to the next part
    });
    const last = Number(load('part.' + key)) || 0;
    choose(Number.isInteger(last) && last >= 0 && last < parts.length ? last : 0, false);
    return () => {
      remember();
      ready = false;
      ++revision;
      drawing?.dispose();
      audio.pause();
      window.removeEventListener('pagehide', remember);
    };
  }

  /* ---------- search */

  const { normalize, norm, destinations, lessonExamTopics } = globalThis.studySearch;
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
          for (const s of doc.querySelectorAll('section[id][data-title], button[id][data-title][aria-haspopup="dialog"]')) {
            const text = s.textContent.replace(/\s+/g, ' ').trim();
            const raw = s.tagName === 'BUTTON' ? [text, s.dataset.keywords || s.dataset.title].join(' · ') : text;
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
  let examData = null;
  function loadExamData() {
    return import('./exams.mjs?v=neutral2loop').then(m => m.examCatalog())
      .then(data => (examData = data)).catch(() => null);
  }
  async function updateSearch() {
    const raw = searchInput.value;
    const run = ++searchRun;
    if (!catalog || !raw.trim()) { closeSearch(); return; }
    const numbered = /^(?:שיעור|שעור) *(?:מספר |מס )?\d+$/.test(norm(raw));
    const found = numbered ? [] : searchConcepts(raw);
    const quick = () => destinations(raw, catalog.topics, examData, catalog.examLessons, catalog.examResources);
    renderResults(raw, quick(), found, numbered ? [] : null);
    if (numbered) return;
    const entries = ensureTextIndex();
    const commands = import('./autocad.mjs?v=guide-download1').then(m => m.searchCommands(norm, raw)).catch(() => []);
    const guides = showGuides ? import('./guides.mjs').then(m => m.searchGuides(norm, raw)).catch(() => []) : [];
    // Direct links must work while the longer lesson texts are still downloading.
    if (!examData) {
      await loadExamData();
      if (run !== searchRun) return;
      renderResults(raw, quick(), found, null);
    }
    const actions = await commands;
    if (run !== searchRun) return;
    renderResults(raw, quick(), found, null, [], actions);
    const [texts, extra] = await Promise.all([entries, guides]);
    if (run !== searchRun) return;
    renderResults(raw, quick(), found, searchText(texts, raw), extra, actions);
  }
  // A PDF can have a preview and a download at the same URL.
  const searchKey = link => link.hasAttribute('download') ? 'download:' + link.getAttribute('href') : link.getAttribute('href');
  function renderResults(raw, quick, found, texts, guides = [], commands = []) {
    const query = norm(raw);
    const guide = drawingCourse()?.examGuide;
    let html = quick.map(({href, title, detail}) => {
      const item = `<a class="sp-item sp-direct" role="option" href="${esc(href)}"><span class="sp-term">${esc(title)}</span>${detail ? `<span class="sp-where">${esc(detail)}</span>` : ''}</a>`;
      if (href !== guide?.file) return item;
      return `<div class="sp-guide" role="group" aria-label="${esc(title)}">${item}
        <a class="sp-item" role="option" href="${esc(href)}" download="${esc(guide.downloadName)}" aria-label="הורדת ${esc(title)} כקובץ PDF">הורדה</a></div>`;
    }).join('');
    const folderMatch = query.length >= 2 && ['פקודות AutoCAD', 'פקודות אוטוקאד', 'פעולות אוטוקד', 'פעולות AutoCAD']
      .some(label => norm(label).includes(query));
    if (folderMatch || commands.length) {
      html += '<div class="sp-group">שרטוט טכני וסכמתי · פקודות AutoCAD</div>';
      if (folderMatch) html += '<a class="sp-item" role="option" href="#/autocad"><span class="sp-term">כל הפקודות וההדמיות</span></a>';
      html += commands.map(([id, title]) =>
        `<a class="sp-item" role="option" href="#/autocad/${id}"><span class="sp-term"><bdi>${esc(title)}</bdi></span></a>`).join('');
    }
    if (guides.length) {
      html += '<div class="sp-group">מערכות הספק לפי נושאים</div>' + guides.map(([id, title]) =>
        `<a class="sp-item" role="option" href="#/guides/${id}"><span class="sp-term">${esc(title)}</span></a>`).join('');
    }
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
        : `<div class="sp-empty">לא נמצא ״${esc(raw.trim())}״. אפשר לנסות מילה קצרה יותר, או מילה אחרת.</div>`;
    }
    const same = searchPanel.dataset.query === raw && !searchPanel.hidden;
    const current = same && searchPanel.querySelector('.active');
    const selected = current && searchKey(current);
    const scroll = same ? searchPanel.scrollTop : 0;
    searchPanel.dataset.query = raw;
    searchPanel.innerHTML = html;
    const seen = new Set();
    for (const link of searchPanel.querySelectorAll('.sp-item')) {
      const key = searchKey(link);
      // Separate concepts can share a paragraph. Keep both definitions searchable.
      if (seen.has(key) && !link.querySelector('.sp-def')) link.remove();
      seen.add(key);
    }
    for (const group of searchPanel.querySelectorAll('.sp-group')) {
      if (!group.nextElementSibling?.matches('.sp-item')) group.remove();
    }
    isolateNumbers(searchPanel);
    searchPanel.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
    searchPanel.scrollTop = scroll;
    const items = [...searchPanel.querySelectorAll('.sp-item')];
    active = items.findIndex(it => searchKey(it) === selected);
    if (active >= 0) items[active].classList.add('active');
  }
  function closeSearch() {
    ++searchRun;
    searchPanel.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    active = -1;
  }
  function go(link) {
    const href = link.getAttribute('href');
    closeSearch();
    searchInput.value = '';
    searchInput.blur();
    if (link.hasAttribute('download')) return;
    if (href === drawingCourse()?.examGuide?.file) return location.assign(href);
    if (location.hash === href) route(); else location.hash = href;
  }

  searchInput.addEventListener('input', updateSearch);
  searchInput.addEventListener('focus', () => { if (catalog) { ensureTextIndex(); loadExamData(); } if (searchInput.value.trim()) updateSearch(); });
  // on a phone the search takes the whole bar while it is in use
  searchInput.addEventListener('focus', () => header.classList.add('searching'));
  searchInput.addEventListener('blur', () => setTimeout(() => {
    if (document.activeElement !== searchInput) header.classList.remove('searching');
  }, 250));
  searchInput.addEventListener('keydown', e => {
    if (searchPanel.hidden) return;
    const items = [...searchPanel.querySelectorAll('.sp-item')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return;
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle('active', i === active));
      items[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      const it = items[active >= 0 ? active : 0];
      if (it) { e.preventDefault(); it.click(); }
    } else if (e.key === 'Escape') {
      closeSearch();
      searchInput.blur();
    }
  });
  searchPanel.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    if (!a.hasAttribute('download')) e.preventDefault();
    go(a);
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
    if (parts[0] === 'daily' || parts[0] === 'english') return showHome();
    if (parts[0] === 'guides' && !showGuides) {
      leaveLesson();
      setChrome('other', { href: '#/', label: 'חזרה לדף הבית' });
      setTitle('הלימוד העצמי אינו זמין כרגע');
      app.innerHTML = `
        <header class="page-head">
          <h1 tabindex="-1">הלימוד העצמי אינו זמין כרגע</h1>
          <p>אפשר להמשיך ללמוד מסיכומי המכללה ולתרגל שאלות מבחינות מה״ט.</p>
        </header>
        <nav class="folder-grid" aria-label="המשך הלימוד">
          ${courseFolder(catalog.topics.find(t => t.id === 'power-systems'))}
          ${examFolder()}
        </nav>`;
      window.scrollTo(0, 0);
      return;
    }
    if (parts[0] === 'autocad' && parts[1] === 'first-line') { location.replace('#/autocad/line'); return; }
    if (parts[0] === 'autocad') return showCommands(parts.slice(1));
    if (parts[0] === 'exams' || parts[0] === 'guides') {
      const guides = parts[0] === 'guides';
      leaveLesson();
      const hash = location.hash;
      setChrome('other', { href: '#/', label: 'חזרה לדף הבית' });
      setTitle(guides ? 'מערכות הספק לפי נושאים' : 'מאגר שאלות מה״ט');
      app.innerHTML = '<p class="loading" role="status">טוען…</p>';
      import('./exams.mjs?v=neutral2loop').then(async ({ examPage, prepareExamContent }) => {
        const makePage = guides ? (await import('./guides.mjs')).guidePage : examPage;
        const page = await makePage(parts.slice(1));
        if (hash !== location.hash) return;
        if (!page) return showNotFound();
        setTitle(page.title, `/${parts.map(encodeURIComponent).join('/')}`);
        setChrome('other', page.back);
        app.innerHTML = page.html;
        if (page.share) {
          const paper = app.querySelector('.bank-exercise > .bank-parent');
          const row = document.createElement('div');
          row.className = 'share-row';
          paper.before(row);
          row.append(paper, studyShare.page('שיתוף השאלה', page.share.title, page.share.href));
        }
        const question = app.querySelector('.bank-exercise');
        const id = question?.querySelector('[data-study-flags]')?.dataset.studyFlags;
        formatExam(app, prepareExamContent);
        const guide = catalog.examLessons?.find(item => item.id === id);
        if (guide && examLessonLoaders[id]) mountExamLesson(question, guide, hash);
        const target = page.target && document.getElementById(page.target);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'start' });
        } else window.scrollTo(0, 0);
      }).catch(() => {
        if (hash !== location.hash) return;
        app.innerHTML = '<p class="error">טעינת הדף נכשלה. אפשר לנסות שוב.</p><button type="button" class="btn">לנסות שוב</button>';
        app.querySelector('button').onclick = route;
      });
      return;
    }
    // there is no page of all concepts any more: search finds them, and each lesson lists its own
    if (parts[0] === 'concepts') { location.replace('#/'); return; }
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
  window.addEventListener('study-account-change', route);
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
      (document.querySelector('.brand-text') || document.querySelector('.brand')).textContent = catalog.site.title;
      route();
    })
    .catch(() => {
      app.innerHTML = '<p class="error">לא הצלחתי לטעון את האתר. כדאי לבדוק את החיבור לאינטרנט ולרענן את הדף.</p>';
    });
})();
