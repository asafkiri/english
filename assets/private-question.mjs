// The two players share the same pinned control. Only exam scans belong here:
// the bank's text version lives inside the answer and can include teaching aids.
export const questionButton = `<button type="button" class="fi-question" data-page
    aria-haspopup="dialog" aria-label="השאלה המלאה" disabled>
  <svg aria-hidden="true" width="18" height="20" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM12 2v6h6M6 12h8M6 16h6"/>
  </svg>
  <span>השאלה<span class="fi-long"> המלאה</span></span>
</button>`;

export function openQuestion(player, host) {
  const originals = host.querySelectorAll('.bank-original .bank-page img');
  if (!originals.length || !player.open) return;
  const trigger = player.querySelector('[data-page]');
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
    if (!player.open || !player.isConnected) return;
    trigger.focus({preventScroll:true});
    player.scrollTop = top;
    player.scrollLeft = left;
    moving.forEach(a => { if (a.playState === 'paused') a.play(); });
  }, {once:true});
  player.parentNode.append(viewer);
  viewer.showModal();
  return viewer;
}
