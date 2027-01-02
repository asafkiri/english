import { bookOrganization, bookOrganizationContent } from './book-organization.mjs?v=book3';
import { withConcepts } from './exam-concepts.mjs?v=neutral2loop';
import { enableConceptWindows } from './concept-window.mjs?v=visual4';
import { attachFormulaSources } from './formula-sources.mjs?v=neutral2loop';

const root = '#/exams';
const files = new Map();

// Only files in the published catalog are loaded. A failed request can be retried.
function readJSON(path) {
  if (!files.has(path)) {
    const request = fetch('content/exams/' + path, { cache: 'no-cache' }).then(response => {
      if (!response.ok) throw new Error('Exam file unavailable');
      return response.json();
    }).catch(error => {
      files.delete(path);
      throw error;
    });
    files.set(path, request);
  }
  return files.get(path);
}

export const examCatalog = () => readJSON('catalog.json');

// Lists and adjacent links only need titles and topic tags. Keep full solutions
// out of the first download, including when a topic question opens from a bookmark.
async function questionIndex(catalog) {
  const index = await readJSON('question-index.json').catch(() => null);
  const groups = await Promise.all(catalog.papers.map(async paper => {
    const rows = index?.[paperPath(paper)] || await questionsOf(paper);
    return rows.map(q => ({ paper, q }));
  }));
  return groups.flat();
}

const paperPath = paper => paper.year + '/' + paper.id;
export const questionId = (paper,q) => paper.year + '-' + paper.id + '-' + q.number;
const questionKey = (id) => 'studySite.v1.exam.' + id;
const flagsFor = id => globalThis.studyState?.get(questionKey(id)) || {};
const paperLabel = paper => paper.name + ' · ' + paper.year;
const codesOf = paper => paper.codes?.length ? paper.codes : [90624];
const paperCodes = paper => codesOf(paper).length > 1
  ? 'שאלונים ' + codesOf(paper).join(' / ')
  : 'שאלון ' + codesOf(paper)[0];
const paperNumber = paper => new URL(paper.source).searchParams.get('examName') || '';
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const normalizePaperQuery = value => String(value).normalize('NFKC').replace(/\p{Cf}/gu, '').replace(/[\s/–—-]+/g, '');
const searchPath = query => root + '/search' + (query ? '/' + encodeURIComponent(query) : '');
const searchSuffix = query => query ? '?search=' + encodeURIComponent(query) : '';
const questionsOf = paper => readJSON(paperPath(paper) + '.json');
const quantity = n => n === 1 ? 'שאלה אחת' : n === 2 ? 'שתי שאלות' : n + ' שאלות';
const topicPath = topic => root + '/topic/' + topic;
const linkBack = (href, label) => ({ href, label });
const topicsPath = root + '/topics';
const tabs = current => `<nav class="bank-nav" aria-label="ניווט במאגר">
  <div class="bank-shortcuts">
    <a href="${root}/recommended" ${current === 'recommended' ? 'aria-current="page"' : ''}>
      <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v10H3V10zM7 10l5-7c1.7 0 2.5 1.4 2.2 3L13.5 10H19a2 2 0 0 1 2 2.4l-1.2 6a2 2 0 0 1-2 1.6H7"/></svg>מומלצות</a>
    <a href="${root}/personal" ${current === 'personal' ? 'aria-current="page"' : ''}>
      <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4z"/></svg>השאלות שלי</a>
  </div>
  <div class="bank-tabs">
    <a href="${root}" ${current === 'papers' ? 'aria-current="page"' : ''}>לפי שנה ומועד</a>
    <a href="${topicsPath}" ${current === 'topics' ? 'aria-current="page"' : ''}>לפי נושא</a>
  </div>
</nav>`;

// A paper can belong to more than one questionnaire; keep every sitting distinct.
export function searchPapers(catalog, value) {
  const query = normalizePaperQuery(value);
  if (!/^\d+$/.test(query)) return [];
  return catalog.papers.filter(paper =>
    [...codesOf(paper), paperNumber(paper)].some(code => String(code).includes(query)));
}

function heading(title, caption) {
  return `<header class="page-head bank-head"><h1 tabindex="-1">${title}</h1><p class="muted">${caption}</p></header>`;
}

function sourceLink(paper, page, continuation = false) {
  if (paper.scanOnly) return `<a class="bank-source" href="${paper.source}" target="_blank" rel="noopener noreferrer">צילום השאלה המקורית ↗</a>`;
  const href = paper.source + (page ? '#page=' + page : '');
  return `<a class="bank-source" href="${href}" target="_blank" rel="noopener noreferrer">${page ? (continuation ? 'המשך · עמ׳ ' : 'השאלה במקור · עמ׳ ') + page : 'פתיחת השאלון המקורי'} ↗</a>`;
}

function sectionLabel(parts) {
  if (/^(?:סעיפ|סעיף|כל |השאלה)/.test(parts)) return parts;
  const single = /^(?:[א-ת][׳']?\d*|\d+(?:\.\d+)?)$/.test(parts);
  return (single ? 'סעיף ' : 'סעיפים ') + parts;
}

function questionList(items, hrefFor, labels, topic) {
  return `<ol class="bank-list">${items.map(({ paper, q }) => {
    const extra = q.also.find(item => item.topic === topic);
    const subject = topic ? (extra ? sectionLabel(extra.parts) : '') : labels[q.topic];
    return `<li data-bank-qid="${questionId(paper,q)}"><a class="card bank-row" href="${hrefFor(paper, q)}">
      <span class="bank-row-main"><span class="small muted">${topic ? paperLabel(paper) + ' · ' : ''}שאלה ${q.number}</span>
      <strong>${q.title}</strong><span class="cloud-count" data-bank-count hidden></span></span>${subject ? `<span class="bank-meta">${subject}</span>` : ''}</a></li>`;
  }).join('')}</ol>`;
}

// Keep the sitting and its optional version distinct in both public indexes.
export function sittingLabel(name) {
  const [sitting, ...version] = name.split(' · ');
  return `<strong>${escapeHTML(sitting)}${version.length ? ` <small class="bank-version">${escapeHTML(version.join(' · '))}</small>` : ''}</strong>`;
}

function paperList(catalog, search = '') {
  const years = [...new Set(catalog.papers.map(p => p.year))].sort((a, b) => b - a);
  return years.map(year => `<section><h2 class="list-title">${year}</h2>
    <div class="bank-grid${search ? '' : ' bank-sittings'}">${catalog.papers.filter(p => p.year === year).map(p =>
      `<a class="card bank-choice${search ? ' bank-paper-result' : ''}" href="${root}/${paperPath(p)}${searchSuffix(search)}">${sittingLabel(p.name)}
      ${search ? `<span class="muted small">${paperCodes(p)}</span>${paperNumber(p) ? `<span class="small muted">מספר מלא: <bdi>${escapeHTML(paperNumber(p))}</bdi></span>` : ''}` : ''}</a>`).join('')}</div></section>`).join('');
}

function paperSearchResults(catalog, value) {
  const query = normalizePaperQuery(value);
  const papers = searchPapers(catalog, query);
  const status = !query ? 'הקלידו מספר שאלון או בחרו מספר מהרשימה למעלה.'
    : !papers.length ? 'לא נמצאו מבחנים מתאימים במאגר. בדקו את המספר או נסו להקליד רק חלק ממנו.'
    : papers.length === 1 ? 'נמצא מבחן אחד. לחצו עליו לפתיחת השאלות והפתרונות.'
    : `נמצאו ${papers.length} מבחנים. בחרו את השנה והמועד הרצויים.`;
  return { status, html: paperList({ papers }, query) };
}

function paperSearch(catalog, value) {
  const codes = [...new Set(catalog.papers.flatMap(codesOf))];
  const results = paperSearchResults(catalog, value);
  return `<section class="bank-search" aria-labelledby="bank-search-title">
    <h2 id="bank-search-title">חיפוש לפי מספר שאלון</h2>
    <form class="card bank-search-form" role="search" aria-labelledby="bank-search-title">
      <label for="bank-paper-number">מספר שאלון</label>
      <div class="bank-search-field">
        <input id="bank-paper-number" name="paper-number" type="search" inputmode="numeric" enterkeyhint="search"
          dir="ltr" placeholder="${codes[0]}" value="${escapeHTML(value)}" autocomplete="off" spellcheck="false"
          aria-describedby="bank-search-hint" aria-controls="bank-search-results">
        <button class="btn ghost" type="reset">ניקוי</button>
      </div>
      <p id="bank-search-hint" class="small muted">אפשר להקליד סמל שאלון, מספר מלא של מבחן או חלק מהמספר. התוצאות מתעדכנות בזמן ההקלדה.</p>
      <div class="bank-search-examples" aria-label="חיפוש מהיר לפי סמל שאלון">
        <span class="small muted">חיפוש מהיר:</span>
        ${codes.map(code => `<button class="btn ghost" type="button" data-paper-code="${code}">שאלון <bdi>${code}</bdi></button>`).join('')}
      </div>
    </form>
    <p class="bank-search-status" role="status" aria-live="polite" aria-atomic="true">${results.status}</p>
    <div id="bank-search-results">${results.html}</div>
  </section>`;
}

function preparePaperSearch(container) {
  const form = container.querySelector('.bank-search-form');
  if (!form) return;
  const input = form.querySelector('input');
  const results = container.querySelector('#bank-search-results');
  const status = container.querySelector('.bank-search-status');
  // examPage already loaded this catalog; typing never fetches question files.
  readJSON('catalog.json').then(catalog => {
    if (!form.isConnected) return;
    const update = () => {
      const next = paperSearchResults(catalog, input.value);
      results.innerHTML = next.html;
      status.textContent = next.status;
      // Keep focus/caret in place and restore the query on browser Back or reload.
      history.replaceState(history.state, '', searchPath(input.value.trim()));
    };
    input.addEventListener('input', update);
    form.addEventListener('submit', event => {
      event.preventDefault();
      update();
      results.querySelector('a')?.focus();
    });
    form.addEventListener('reset', event => {
      event.preventDefault();
      input.value = '';
      update();
      input.focus();
    });
    for (const button of form.querySelectorAll('[data-paper-code]')) {
      button.addEventListener('click', () => {
        input.value = button.dataset.paperCode;
        update();
      });
    }
  });
}

function topicList(items, labels) {
  const counts = new Map();
  for (const { q } of items) {
    for (const id of [q.topic, ...q.also.map(item => item.topic)]) counts.set(id, (counts.get(id) || 0) + 1);
  }
  return `<div class="bank-grid">${Object.entries(labels).filter(([id]) => counts.has(id)).map(([id, label]) =>
    `<a class="card bank-choice" href="${topicPath(id)}"><strong>${label}</strong>
    <span class="bank-meta">${quantity(counts.get(id))}</span></a>`).join('')}</div>`;
}

function topicGroups(items, id) {
  const primary = items.filter(({ q }) => q.topic === id);
  const related = items.filter(({ q }) => q.also.some(item => item.topic === id));
  return { primary, related };
}

const topicQuestion = (id, paper, q) => topicPath(id) + '/' + paperPath(paper) + '/' + q.number;

function topicSections(items, id, labels) {
  const { primary, related } = topicGroups(items, id);
  const hrefFor = (paper, q) => topicQuestion(id, paper, q);
  const main = primary.length
    ? `<section><h2 class="list-title">שאלות שזה הנושא העיקרי שלהן</h2>${questionList(primary, hrefFor, labels, id)}</section>`
    : '';
  if (!related.length) return main;
  return main + `<details class="bank-related"><summary class="card">
    <span><strong>סעיפים בנושא מתוך שאלות נוספות</strong><small class="muted">${quantity(related.length)}</small></span>
    <span class="bank-related-action"><span class="when-closed">הצגה</span><span class="when-open">הסתרה</span></span>
    </summary>${questionList(related, hrefFor, labels, id)}</details>`;
}

function topicLinks(q, labels) {
  return `<div class="bank-topics"><a href="${topicPath(q.topic)}"><small>נושא עיקרי ·</small> ${labels[q.topic]}</a>
    ${q.also.map(({topic, parts}) => `<a href="${topicPath(topic)}">${labels[topic]} <small>· ${sectionLabel(parts)}</small></a>`).join('')}</div>`;
}

function originalPages(paper, q) {
  return q.original.map(({page, width, height, caption}, i) => {
    const src = paper.scanOnly ? `content/exams/${paper.year}/originals/${paper.id}/q${q.number}-original.webp` : `content/exams/${paper.year}/originals/${paper.id}/q${q.number}-p${page}.webp`;
    const label = paper.scanOnly ? `צילום שאלה ${q.number}` : `${caption || 'שאלה ' + q.number} · עמ׳ ${page} בשאלון`;
    return `<a class="bank-page" href="${src}" aria-label="הגדלת ${label}">
      <span class="bank-page-tools"><span>${paper.scanOnly ? label : `${caption ? caption + ' · ' : ''}עמ׳ ${page} בשאלון מה״ט`}</span><span>הגדלה</span></span>
      <img src="${src}" width="${width}" height="${height}" alt="${label} · ${paperLabel(paper)}" loading="${i ? 'lazy' : 'eager'}"></a>`;
  }).join('');
}

const pageViewer = id => `<dialog class="bank-viewer" aria-labelledby="bank-viewer-label-${id}">
  <div class="bank-viewer-tools">
    <strong id="bank-viewer-label-${id}"></strong>
    <div class="bank-zoom-controls" dir="ltr">
      <button type="button" data-smaller aria-label="הקטנה">−</button>
      <output aria-live="polite"></output>
      <button type="button" data-larger aria-label="הגדלה">+</button>
    </div>
    <button type="button" data-close autofocus>סגירה</button>
  </div>
  <div class="bank-viewer-scroll" dir="ltr" tabindex="0" aria-label="העמוד המוגדל"><img alt=""></div>
</dialog>`;

function topicNavigation(items, topic, label, paper, q) {
  const { primary, related } = topicGroups(items, topic);
  const ordered = [...primary, ...related];
  const i = ordered.findIndex(item => questionId(item.paper, item.q) === questionId(paper, q));
  if (i < 0) return '';
  const link = (item, text) => item
    ? `<a class="btn ghost" href="${topicQuestion(topic, item.paper, item.q)}">${text} בנושא</a>` : '';
  const parts = q.also.find(item => item.topic === topic)?.parts;
  return `<p class="bank-position">${label} · שאלה ${i + 1} מתוך ${ordered.length}${parts ? ' · ' + sectionLabel(parts) : ''}</p>
    <nav class="bank-nearby" aria-label="שאלות בנושא ${label}">${link(ordered[i - 1], 'השאלה הקודמת')}
    ${link(ordered[i + 1], 'השאלה הבאה') || `<a class="btn ghost" href="${topicPath(topic)}">חזרה לשאלות בנושא ${label}</a>`}</nav>`;
}

function questionBody(paper, q) {
  const continuations = q.original ? q.original.slice(1).map(scan => scan.page) : paper.continuations?.[q.number] || [];
  const calculator = q.solution.includes('class="calc-conversion"')
    ? ' · מקשי המחשבון לפי <a href="https://support.casio.com/global/en/calc/manual/fx-570ESPLUS_991ESPLUS_en/using_calculation_modes/cmplx.html" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">Casio fx-991ES PLUS</bdi></a> <bdi dir="ltr">(CMPLX · DEG)</bdi>'
    : '';
  const key = paper.solutionSource && q.keyPage
    ? `<p class="bank-source-line"><a class="bank-source" href="${paper.solutionSource}#page=${q.keyPage}" target="_blank" rel="noopener noreferrer">הפתרון שפורסם · עמ׳ ${q.keyPage} ↗</a>${paper.keyNote ? `<small class="muted">${paper.keyNote}</small>` : ''}</p>`
    : '';
  return `<section class="card bank-original" aria-label="השאלה המקורית של מה״ט">
      ${q.original ? originalPages(paper, q) : q.prompt}
      <p class="bank-source-line"><span class="small muted">© מה״ט, משרד העבודה</span>${sourceLink(paper, q.page)}${continuations.map(page => sourceLink(paper, page, true)).join('')}</p></section>
      <details class="card bank-answer"><summary><span class="when-closed">הצג פתרון</span><span class="when-open">הסתר פתרון</span></summary>
      <div class="bank-content"><p class="bank-byline">פתרון לימודי של האתר${calculator}</p>
      ${q.original && q.prompt ? `<details class="bank-reading"><summary>פירוט השאלה ועזרי פתרון</summary>${q.prompt}</details>` : ''}
      ${withConcepts(q.solution,questionId(paper,q))}${key}
      <p class="small muted">ייתכנו טעויות בפתרון. מצאתם טעות? נשמח אם <a data-report-question href="#contact-link" data-paper="${paperLabel(paper)}" data-question="${q.number}" data-path="${root}/${paperPath(paper)}/${q.number}">תדווחו לנו</a>.</p></div></details>`;
}

// Keep one question ID and one renderer across the bank and all lessons.
export async function lessonQuestion(id) {
  const catalog = await examCatalog();
  const paperKey = id.slice(0, id.lastIndexOf('-'));
  const paper = catalog.papers.find(p => p.year + '-' + p.id === paperKey);
  const q = paper && (await questionsOf(paper)).find(item => questionId(paper, item) === id);
  if (!q) throw new Error('Unknown exam question: ' + id);
  return `<p class="source">${paperCodes(paper)} · <a href="${root}/${paperPath(paper)}/${q.number}">לשאלה במאגר</a></p>
    ${questionBody(paper, q)}${q.original ? pageViewer(id) : ''}`;
}

function exercisePage(paper, questions, q, labels, topic, search = '', items = []) {
  const base = (topic ? topicPath(topic) : root) + '/' + paperPath(paper);
  const suffix = searchSuffix(search);
  const backHref = topic ? topicPath(topic) : base + suffix;
  const backLabel = topic ? labels[topic] : paperLabel(paper);
  const index = questions.indexOf(q);
  const nearby = [[questions[index - 1], 'השאלה הקודמת'], [questions[index + 1], 'השאלה הבאה']];

  const paperLinks = nearby.filter(([item]) => item).map(([item, label]) =>
    `<a class="btn ghost" href="${root}/${paperPath(paper)}/${item.number}${suffix}">${label} במבחן · ${item.number}</a>`).join('');
  return {
    title: q.title, back: linkBack(backHref, 'חזרה אל ' + backLabel),
    share: {title: `מה״ט · ${paperLabel(paper)} · שאלה ${q.number} · ${q.title}`, href: base + '/' + q.number},
    html: `<article class="bank-exercise">
      <a class="bank-parent" href="${root}/${paperPath(paper)}${suffix}">${paperLabel(paper)}</a>
      <header class="page-head bank-head bank-question-head">
        <div><p class="muted">${paperCodes(paper)}</p><h1 tabindex="-1">שאלה ${q.number}</h1></div>
        <div class="study-vote" data-study-vote="${questionId(paper,q)}">
          <button type="button" data-vote-button aria-label="המלצה על התרגיל" aria-pressed="false" disabled>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 10v10H3V10zM7 10l5-7c1.7 0 2.5 1.4 2.2 3L13.5 10H19a2 2 0 0 1 2 2.4l-1.2 6a2 2 0 0 1-2 1.6H7"/></svg>
            <span data-vote-label>ממליץ</span><span class="study-vote-count" data-vote-count aria-hidden="true">—</span>
          </button>
          <p data-vote-status role="status"></p>
        </div>
      </header>
      ${questionBody(paper, q)}
      <div class="study-question-flags" data-study-flags="${questionId(paper,q)}" aria-label="סימונים אישיים"><button type="button" data-flag="saved" aria-pressed="false">שמירה לתרגול</button><button type="button" data-flag="solved" aria-pressed="false">סימון כשאלה שנפתרה</button></div>
      ${topicLinks(q, labels)}
      ${topic ? topicNavigation(items, topic, labels[topic], paper, q)
        : `<nav class="bank-nearby" aria-label="שאלות סמוכות באותו מבחן">${paperLinks}</nav>`}
      ${q.original ? pageViewer(questionId(paper, q)) : ''}</article>`
  };
}

function prepareOriginalViewer(container) {
  const dialog = container.querySelector('.bank-viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const view = dialog.querySelector('.bank-viewer-scroll');
  const image = view.querySelector('img');
  const smaller = dialog.querySelector('[data-smaller]');
  const larger = dialog.querySelector('[data-larger]');
  const levels = [1, 1.5, 2, 3, 4];
  let level = 0;

  function setZoom(next, x, y) {
    const before = image.getBoundingClientRect();
    x ??= (view.scrollLeft + view.clientWidth / 2) / before.width;
    y ??= (view.scrollTop + view.clientHeight / 2) / before.height;
    level = next;
    image.style.width = (levels[level] * 100) + '%';
    const after = image.getBoundingClientRect();
    view.scrollLeft = x * after.width - view.clientWidth / 2;
    view.scrollTop = y * after.height - view.clientHeight / 2;
    smaller.disabled = level === 0;
    larger.disabled = level === levels.length - 1;
    dialog.querySelector('output').textContent = (levels[level] * 100) + '%';
  }

  for (const link of container.querySelectorAll('.bank-page')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const original = link.querySelector('img');
      image.width = original.width;
      image.height = original.height;
      image.alt = original.alt;
      image.src = original.src;
      dialog.querySelector('strong').textContent = link.querySelector('.bank-page-tools span').textContent;
      dialog.showModal();
      const box = original.getBoundingClientRect();
      const atPoint = event.detail > 0 && event.target === original;
      const x = atPoint ? (event.clientX - box.left) / box.width : 1;
      const y = atPoint ? (event.clientY - box.top) / box.height : 0;
      setZoom(view.clientWidth < 650 ? 2 : 1, x, y);
    });
  }
  smaller.addEventListener('click', () => setZoom(level - 1));
  larger.addEventListener('click', () => setZoom(level + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
}

// Give dense diagrams room for their original labels on a narrow screen.
export function prepareExamContent(container) {
  preparePaperSearch(container);
  enableConceptWindows(container);
  const flagPanel=container.querySelector('[data-study-flags]');
  const question = flagPanel?.dataset.studyFlags || container.dataset?.examQuestion;
  if (question) attachFormulaSources(container, question);
  if(flagPanel && globalThis.studyState){
    const id=flagPanel.dataset.studyFlags;
    const render=()=>{const flags=flagsFor(id);for(const btn of flagPanel.querySelectorAll('[data-flag]')){const on=flags[btn.dataset.flag]===true;btn.setAttribute('aria-pressed',String(on));btn.textContent=btn.dataset.flag==='saved'?(on?'נשמר לתרגול — ביטול':'שמירה לתרגול'):(on?'פתרתי — ביטול סימון':'סימון כשאלה שנפתרה');}};
    flagPanel.addEventListener('click',e=>{const btn=e.target.closest('[data-flag]');if(!btn)return;const flags=flagsFor(id);studyState.set(questionKey(id),{saved:flags.saved===true,solved:flags.solved===true,[btn.dataset.flag]:flags[btn.dataset.flag]!==true});render();});
    const onChange=e=>{if(!flagPanel.isConnected){window.removeEventListener('study-state-change',onChange);return;}if(e.detail.key===questionKey(id))render();};
    window.addEventListener('study-state-change',onChange);window.addEventListener('hashchange',()=>window.removeEventListener('study-state-change',onChange),{once:true});render();
  }
  const vote=container.querySelector('[data-study-vote]'),recommend=container.querySelector('[data-recommendation-list]');
  if(vote||recommend)import('./study-cloud.mjs?v=cloud4').then(module=>{if(vote?.isConnected)module.mountVote(vote);if(recommend?.isConnected)module.mountRecommendations(recommend);}).catch(()=>{if(vote?.isConnected){const status=vote.querySelector('[data-vote-status]');status.textContent='ההמלצות לא זמינות כרגע.';status.classList.add('is-error');}if(recommend?.isConnected)recommend.querySelector('[data-recommend-status]').textContent='מערכת ההמלצות אינה זמינה כרגע.';});
  const report = container.querySelector('[data-report-question]');
  if (report) {
    const address = document.getElementById('contact-link').href.split('?')[0];
    const question = `${report.dataset.paper}, שאלה ${report.dataset.question}`;
    const url = new URL(report.dataset.path, location.href).href;
    const body = `${question}\r\n${url}\r\n\r\nבאיזה סעיף מצאתם טעות?\r\nמה לדעתכם צריך לתקן?\r\n`;
    report.href = `${address}?subject=${encodeURIComponent('דיווח על טעות בפתרון מה״ט · ' + question)}&body=${encodeURIComponent(body)}`;
  }
  prepareOriginalViewer(container);
  for (const table of container.querySelectorAll('.bank-content table')) {
    table.classList.add('data');
    // Keep the calculation in reading order even when it starts with digits.
    for (const cell of table.querySelectorAll('td:not([dir])')) {
      const value = cell.textContent;
      if (/\d/.test(value) && /[=≈≤≥×÷∠+−]/.test(value) && !/\p{Script=Hebrew}/u.test(value)) {
        cell.dir = 'ltr';
      }
    }
    if (table.closest('.table-wrap')) continue;
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.replaceWith(wrap);
    wrap.append(table);
  }
  for (const svg of container.querySelectorAll('figure > svg')) {
    const width = svg.viewBox.baseVal.width;
    if (width < 400) continue;
    const viewport = document.createElement('div');
    viewport.className = 'bank-figure-viewport';
    svg.replaceWith(viewport);
    viewport.append(svg);
    viewport.style.setProperty('--drawing-width', width + 'px');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bank-figure-zoom';
    button.textContent = 'הגדלת השרטוט';
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const expanded = viewport.classList.toggle('expanded');
      button.setAttribute('aria-pressed', String(expanded));
      button.textContent = expanded ? 'הקטנת השרטוט' : 'הגדלת השרטוט';
      viewport.tabIndex = expanded ? 0 : -1;
    });
    viewport.after(button);
  }
}

export async function examPage(parts) {
  // Only paper/question URLs use a search return hint. Search terms themselves
  // remain plain route segments and are escaped before rendering.
  let search = '';
  if (parts[0] !== 'search' && parts.at(-1)?.includes('?')) {
    const [segment, params] = parts.at(-1).split('?');
    const query = normalizePaperQuery(new URLSearchParams(params).get('search') || '');
    if (/^\d+$/.test(query)) search = query;
    parts = [...parts.slice(0, -1), segment];
  }
  const catalog = await examCatalog();
  const labels = catalog.topics;
  const title = 'מאגר שאלות מה״ט';
  const back = linkBack('#/', 'חזרה לדף הבית');
  const intro = `<h1 class="bank-title" tabindex="-1">${title}</h1>`;
  if (parts[0] === bookOrganization.id) {
    if (parts.length !== 1) return null;
    return { title: bookOrganization.title, back: linkBack(root, 'חזרה למאגר מה״ט'),
      html: heading(bookOrganization.title, bookOrganization.description) + bookOrganizationContent() };
  }
  const organizationCard = `<a class="card bank-choice book-organization-link" href="${root}/${bookOrganization.id}"><span><strong>${bookOrganization.title}</strong><span class="small muted">${bookOrganization.description}</span></span><span aria-hidden="true">‹</span></a>`;
  if (parts[0] === 'search') {
    if (parts.length > 2) return null;
    return { title: 'חיפוש לפי מספר שאלון', back,
      html: intro + tabs('search') + paperSearch(catalog, parts[1] || '') };
  }
  if (!parts.length || (parts.length === 1 && parts[0] === 'papers')) {
    return { title, back, html: intro + tabs('papers') + organizationCard + paperList(catalog) };
  }
  if (parts[0] === 'recommended' || parts[0] === 'personal') {
    const recommended = parts[0] === 'recommended';
    const mode = parts[1] || 'saved';
    if (recommended ? parts.length !== 1 : parts.length > 2 || !['saved','solved','unsolved'].includes(mode)) return null;
    const items = await questionIndex(catalog);
    const hrefFor=(p,q)=>root+'/'+paperPath(p)+'/'+q.number;
    if(recommended){
      return {title:'שאלות מומלצות',back,html:intro+tabs('recommended')+'<section class="cloud-recommend-list" data-recommendation-list><h2 class="list-title">המלצות של תלמידים</h2><p data-recommend-status role="status" class="muted">טוען המלצות…</p>'+questionList(items,hrefFor,labels).replace('<ol class="bank-list">','<ol class="bank-list" hidden>')+'</section>'};
    }
    const filtered=items.filter(({paper,q})=>{const f=flagsFor(questionId(paper,q));return mode==='saved'?f.saved===true:mode==='solved'?f.solved===true:f.solved!==true;});
    const nav=['saved','solved','unsolved'].map((m,i)=>'<a class="btn ghost" href="'+root+'/personal/'+m+'" '+(mode===m?'aria-current="page"':'')+'>'+['מועדפות','שפתרתי','שטרם סימנתי כפתורות'][i]+'</a>').join('');
    return {title:'השאלות שלי',back,html:intro+tabs('personal')+'<nav class="cloud-personal" aria-label="סינון השאלות שלי">'+nav+'</nav><p class="muted small">'+quantity(filtered.length)+' · ההתקדמות נשמרת בדפדפן, או בחשבון האישי אם התחברתם.</p>'+(filtered.length?questionList(filtered,hrefFor,labels):'<p class="card">אין עדיין שאלות ברשימה הזאת. אפשר לסמן שאלות מתוך כל תרגיל.</p>')};
  }
  const isTopic = parts[0] === 'topic';
  const topic = isTopic ? parts[1] : null;
  if (isTopic && (!Object.hasOwn(labels, topic) || parts.length < 2)) return null;
  if ((parts.length === 1 && parts[0] === 'topics') || (isTopic && parts.length === 2)) {
    const items = await questionIndex(catalog);
    if (!topic) return { title, back, html: intro + tabs('topics') + organizationCard + topicList(items, labels) };
    return { title: labels[topic], back: linkBack(topicsPath, 'חזרה לנושאי התרגול'),
      html: heading(labels[topic], 'תרגול מבחינות מה״ט') + topicSections(items, topic, labels) };
  }
  const path = isTopic ? parts.slice(2) : parts;
  if (path.length !== 3 && (isTopic || path.length !== 2)) return null;
  const paper = catalog.papers.find(p => String(p.year) === path[0] && p.id === path[1]);
  if (!paper) return null;
  const questions = await questionsOf(paper);
  if (path.length === 3) {
    const q = questions.find(item => String(item.number) === path[2]);
    if (!q || (topic && q.topic !== topic && !q.also.some(t => t.topic === topic))) return null;
    return exercisePage(paper, questions, q, labels, topic, search, topic ? await questionIndex(catalog) : []);
  }
  return {
    title: paperLabel(paper), back: search ? linkBack(searchPath(search), 'חזרה לתוצאות החיפוש') : linkBack(root + '/papers', 'חזרה לשנים ולמועדים'),
    html: heading(paperLabel(paper), 'מערכות הספק ומתקני חשמל · ' + paperCodes(paper))
      + `<p class="bank-instructions">${paper.instructions} · ${sourceLink(paper)}</p>`
      + questionList(questions.map(q => ({paper, q})), (p, q) => root + '/' + paperPath(p) + '/' + q.number + searchSuffix(search), labels)
  };
}
