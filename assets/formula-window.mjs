// Both the practice app and the pre-rendered reading pages use the same dialog.
// Keep the original math in place, including its independent number buttons.
const title = 'מאיפה הגיעה הנוסחה?';

export function createWindow(host) {
  const dialog = document.createElement('dialog');
  dialog.className = 'formula-window';
  dialog.dir = 'rtl';
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = '<div class="formula-bar"><strong></strong><button type="button" autofocus aria-label="סגירת ההסבר">×</button></div><div class="formula-scroll" tabindex="0" role="region" aria-label="פיתוח הנוסחה"></div>';
  dialog.querySelector('strong').textContent = title;
  const content = dialog.querySelector('.formula-scroll');
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  host.append(dialog);
  return (button, line, proof) => {
    // Anchor the equation itself if an image or font above it loads while reading.
    const x = window.scrollX, top = line.getBoundingClientRect().top;
    const copy = line.cloneNode(true);
    copy.classList.remove('formula-trigger');
    for (const number of copy.querySelectorAll('button')) number.replaceWith(number.textContent);
    content.replaceChildren(copy, proof.cloneNode(true));
    dialog.addEventListener('close', () => {
      content.replaceChildren();
      if (!button.isConnected) return;
      button.focus({preventScroll:true});
      const delta = line.getBoundingClientRect().top - top;
      window.scrollTo({left:x, top:window.scrollY + delta, behavior:'instant'});
    }, {once:true});
    dialog.showModal();
    content.scrollTop = 0;
  };
}

export function enableFormulaWindows(host) {
  const helps = host.querySelectorAll('.bank-answer details.formula-help:not([hidden])');
  if (!helps.length || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  const show = createWindow(host);
  for (const help of helps) {
    const line = help.querySelector('summary .tex-block') || help.previousElementSibling;
    const row = document.createElement('div');
    row.className = 'formula-row';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'formula-open';
    button.title = title;
    button.setAttribute('aria-label', title);
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML = '<span aria-hidden="true">?</span>';
    help.before(row);
    help.hidden = true;
    line.classList.add('formula-trigger');
    row.append(button, line, help);
    button.onclick = () => show(button, line, help.querySelector('.formula-proof'));
    line.addEventListener('click', event => {
      if (!event.target.closest('button,a,.origin-root') && !window.getSelection()?.toString()) button.click();
    });
  }
}

// Without script, reading pages retain their native disclosure and all the math.
if (typeof document !== 'undefined' && document.body?.classList.contains('seo-page')) {
  enableFormulaWindows(document.querySelector('main'));
}
