// The browser handles recipient selection. On desktop, offer WhatsApp and a copyable link.
globalThis.studyShare = (() => {
  const icon = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/></svg>';

  function options({title, url}) {
    const dialog = document.createElement('dialog');
    dialog.className = 'share-options';
    dialog.setAttribute('aria-label', 'שיתוף קישור');
    dialog.innerHTML = `<form method="dialog"><strong>שיתוף קישור</strong><button aria-label="סגירה" autofocus>×</button></form>
      <p class="share-title"></p>
      <a target="_blank" rel="noopener noreferrer">שיתוף בוואטסאפ</a>
      <button type="button" class="share-copy">העתקת קישור</button>
      <input type="text" readonly dir="ltr" aria-label="קישור להעתקה">
      <p role="status"></p>`;
    dialog.querySelector('.share-title').textContent = title;
    const whatsapp = new URL('https://wa.me/');
    whatsapp.searchParams.set('text', title + '\n' + url);
    dialog.querySelector('a').href = whatsapp.href;
    const field = dialog.querySelector('input');
    const status = dialog.querySelector('[role=status]');
    field.value = url;
    field.onclick = () => field.select();
    dialog.querySelector('.share-copy').onclick = async () => {
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'הקישור הועתק';
      } catch {
        field.focus();
        field.select();
        field.setSelectionRange(0, url.length);
        status.textContent = 'הקישור מסומן. בחרו ״העתקה״ במכשיר.';
      }
    };
    dialog.addEventListener('close', () => dialog.remove(), {once: true});
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
    window.addEventListener('hashchange', () => dialog.close(), {once: true, signal: closeSignal(dialog)});
    document.body.append(dialog);
    dialog.showModal();
  }

  function closeSignal(dialog) {
    const controller = new AbortController();
    dialog.addEventListener('close', () => controller.abort(), {once:true});
    return controller.signal;
  }

  function button(label, getLink) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'share-button';
    button.innerHTML = icon + 'שיתוף';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.onclick = async () => {
      const data = getLink();
      try {
        if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
          await navigator.share(data);
          return;
        }
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
      if (button.isConnected) options(data);
    };
    return button;
  }

  function page(label, title, route) {
    return button(label, () => ({title, url: new URL('./' + route, location.href).href}));
  }
  return {button, page};
})();
