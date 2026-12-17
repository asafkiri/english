// An already-open lesson can import this module with the old three-column
// stylesheet still in memory. Install the controls and their layout together
// before either player opens its dialog.
const questionStyle = document.createElement('style');
questionStyle.textContent = `
.fault-intro .fi-top { display:flex; flex-wrap:nowrap; position:sticky; z-index:4; }
.fi-top .fi-question {
  display:inline-flex; flex:none; align-items:center; justify-content:center; gap:.36rem;
  padding:.4rem .64rem; background:#095f58; color:#fff; font-size:.91rem;
  white-space:nowrap; border-radius:12px;
}
.fi-top .fi-question:active { background:#044e49; }
.fi-top .fi-question:disabled { visibility:visible; opacity:.45; cursor:wait; }
.fi-top [data-close] { flex:none; }
.fi-top .fi-jump { margin-inline:auto; min-width:0; max-width:100%; }
.fi-top .fi-count { white-space:nowrap; text-overflow:ellipsis; overflow:hidden; }
@media (max-width:430px) {
  .fi-top .fi-question .fi-long { display:none; }
  .fi-top .fi-question { padding-inline:.55rem; }
  .fi-top .fi-jump { padding-inline:.35rem; font-size:.86rem; }
}
@media (max-width:357px) {
  .fi-top .fi-question svg { display:none; }
  .fi-top .fi-jump { font-size:.79rem; gap:.15rem; }
  .fi-top .fi-question { padding-inline:.32rem; }
}
/* Keep both targets in the same position at the start and at section boundaries. */
.fi-step-nav {
  display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.5rem; direction:rtl;
}
.fault-intro .fi-step-nav > * {
  display:flex; justify-content:center; align-items:center; margin:0; min-width:0;
  min-height:48px; padding:.45rem .35rem; border:1px solid transparent; border-radius:12px;
  font:600 1.04rem/1.3 var(--font); white-space:normal; text-wrap:balance; overflow-wrap:anywhere;
}
.fi-step-nav [data-back] { background:var(--teal-bg); border-color:var(--teal); color:var(--teal); }
.fi-step-nav .fi-next { background:#096860; color:white; }
.fault-intro .fi-step-nav > :disabled {
  color:var(--muted); background:var(--surface-2); border-color:var(--border); cursor:default;
}
.fi-step-nav > :enabled:active, .fi-step-nav a:active { filter:brightness(.91); }
.fi-practice-nav { padding-top:.65rem; padding-bottom:max(.7rem,env(safe-area-inset-bottom)); }
.fault-intro:has(.fi-practice-nav) { scroll-padding-bottom:5rem; }
@media (max-width:357px) {
  .fault-intro .fi-step-nav > * { font-size:.96rem; }
}
.fi-paper.bank-viewer {
  width:min(54rem,calc(100% - 14px)); height:fit-content; max-height:94vh; max-height:94dvh;
  border-radius:18px; background:white; overflow:hidden; box-shadow:var(--shadow-float);
}
.fi-paper::backdrop { background:rgb(9 23 42 / .81); backdrop-filter:blur(5px); }
.fi-paper .bank-viewer-tools { flex:none; flex-wrap:nowrap; padding:.32rem .55rem; background:var(--surface); }
.fi-paper [data-close] { color:var(--text); font:1.85rem/1 Arial,sans-serif; background:var(--surface-2); }
.fi-paper .bank-viewer-scroll { flex:0 1 auto; max-height:calc(94dvh - 56px); }
.fi-paper .fi-pages { cursor:zoom-in; }
.fi-paper .fi-pages.enlarged { cursor:zoom-out; }
.fi-paper img + img { border-top:3px solid #e1e7ed; }
@media print { .fi-paper[open], .fi-paper::backdrop { display:none!important; } }
`;
document.head.append(questionStyle);

// The two players share the same pinned control. Only exam scans belong here:
// the bank's text version lives inside the answer and can include teaching aids.
export const questionButton = `<button type="button" class="fi-question" data-page
    aria-haspopup="dialog" aria-label="השאלה המלאה" disabled>
  <svg aria-hidden="true" width="18" height="20" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM12 2v6h6M6 12h8M6 16h6"/>
  </svg>
  <span>השאלה<span class="fi-long"> המלאה</span></span>
</button>`;

export const stepNavigation = `<div class="fi-step-nav" role="group" aria-label="מעבר בין שלבים">
  <button type="button" data-back>חזרה</button>
  <button type="button" class="btn fi-next">לשלב הבא</button>
</div>`;

export function openQuestion(player, host, trigger = player.querySelector('[data-page]')) {
  const originals = host.querySelectorAll('.bank-original .bank-page img');
  // A podcast stage is an ordinary element. The step player and the
  // collapsible narration also have an explicit open/closed state.
  if (!originals.length || player.open === false) return;
  const top = player.scrollTop, left = player.scrollLeft;
  const viewer = document.createElement('dialog');
  viewer.className = 'bank-viewer fi-paper';
  viewer.setAttribute('aria-label', 'השאלה המלאה');
  viewer.innerHTML = `<div class="bank-viewer-tools">
    <div class="bank-zoom-controls" dir="ltr">
      <button type="button" data-smaller aria-label="הקטנת השאלה" disabled>−</button>
      <output aria-live="polite">100%</output>
      <button type="button" data-larger aria-label="הגדלת השאלה">+</button>
    </div>
    <button type="button" data-close aria-label="סגירת השאלה" autofocus>×</button>
  </div>
  <div class="bank-viewer-scroll" dir="ltr" tabindex="0" aria-label="עמודי השאלה">
    <div class="fi-pages"></div>
  </div>`;
  const view = viewer.querySelector('.bank-viewer-scroll');
  const pages = viewer.querySelector('.fi-pages');
  const minus = viewer.querySelector('[data-smaller]');
  const plus = viewer.querySelector('[data-larger]');
  if (originals.length === 1) {
    const first = originals[0];
    view.style.aspectRatio = first.getAttribute('width') + ' / ' + first.getAttribute('height');
  }
  for (const original of originals) {
    const image = original.cloneNode(false);
    image.loading = 'eager';
    image.removeAttribute('id');
    pages.append(image);
  }
  // Keep zooming inside the sheet. A tap magnifies that point; the first
  // toolbar enlargement starts at the top right of the Hebrew question.
  const levels = [1, 1.5, 2, 3, 4];
  let index = 0;
  function zoom(next, point) {
    const box = pages.getBoundingClientRect();
    const x = point ? point.clientX - box.left : index ? view.scrollLeft + view.clientWidth/2 : box.width;
    const y = point ? point.clientY - box.top : index ? view.scrollTop + view.clientHeight/2 : 0;
    const ratio = levels[next] / levels[index];
    index = next;
    pages.style.width = levels[index] * 100 + '%';
    view.scrollLeft = x * ratio - view.clientWidth/2;
    view.scrollTop = y * ratio - view.clientHeight/2;
    viewer.querySelector('output').textContent = pages.style.width;
    minus.disabled = index === 0;
    plus.disabled = index === levels.length - 1;
    pages.classList.toggle('enlarged', index > 0);
  }
  minus.onclick = () => zoom(index-1);
  plus.onclick = () => zoom(index+1);
  pages.onclick = event => zoom(index ? 0 : 2, event);

  // Keep the player mounted. Closing this separate native dialog must not
  // rebuild a step, change a hash, finish a drawing or reset an answer.
  const moving = player.getAnimations({subtree:true}).filter(a => a.playState === 'running');
  moving.forEach(a => a.pause());
  const close = () => viewer.close();
  viewer.querySelector('[data-close]').onclick = close;
  player.addEventListener('close', close, {once:true});
  viewer.addEventListener('close', () => {
    player.removeEventListener('close', close);
    viewer.remove();
    if (player.open === false || !player.isConnected) return;
    trigger.focus({preventScroll:true});
    player.scrollTop = top;
    player.scrollLeft = left;
    moving.forEach(a => { if (a.playState === 'paused') a.play(); });
  }, {once:true});
  player.parentNode.append(viewer);
  viewer.showModal();
  return viewer;
}
