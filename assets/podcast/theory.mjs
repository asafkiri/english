// Render one prepared vector diagram per cue. Only the foreground objects move.
// The audio clock drives both the point of interest and the physical process.
const ns = 'http://www.w3.org/2000/svg';

export function illustratedClass(rows, pages, motion, laws) {
  const data = row => pages[row.p-1];
  // In the zoomed view the sheet footer is outside the SVG viewport. Keep
  // the relevant printed reference on the cue, independent of the crop.
  const cues = rows.map(({start,title,note,law},i) => [
    start,'theory',i,title,note,undefined,law ? {...laws[law], printed:true} : undefined
  ]);
  const chapters = rows.map(({start,title}) => [start,title]);
  const commonScene = (_,i) => '<g class="class-page">' + data(rows[i]).art + '</g>';

  function paint(svg,i,seconds,first,reduced) {
    const row = rows[i];
    if (first) {
      const {y,h,focus} = row;
      const view = '22 ' + y + ' 636 ' + h;
      svg.setAttribute('viewBox',view);
      svg.style.aspectRatio = '636 / ' + Math.max(275,h);
      // A nested viewport prevents neighbouring text rows showing through the
      // letterbox in a wide or short window.
      svg.innerHTML = `<svg x="22" y="${y}" width="636" height="${h}" viewBox="${view}" overflow="hidden">${commonScene(null,i)}</svg>`;
      const panel = svg.closest('.pod-art');
      panel.querySelector('.pod-caption').classList.toggle('is-precision', /^(דיוק|הבהרה|תיקון|חשוב|זהירות)/.test(row.note));
      panel.querySelector('.class-sheet').dataset.page = row.p;
      panel.querySelector('.class-sheet').title = data(row).title;
      if (focus) {
        const [x,top,w,height] = focus;
        const border = document.createElementNS(ns,'rect');
        for (const [key,value] of Object.entries({
          x,y:top,width:w,height,rx:Math.min(11,height/4),fill:'#ffb408','fill-opacity':.054,
          stroke:'#d47600','stroke-width':3,'pointer-events':'none',class:'class-focus'
        })) border.setAttribute(key,value);
        svg.firstElementChild.append(border);
      }
    }
    const border = svg.querySelector('.class-focus');
    if (border) {
      // A single sweep at the new cue. Seeks restore its exact position.
      const progress = reduced ? 1 : Math.min(1,seconds/.85);
      border.setAttribute('stroke-opacity',.88+Math.sin(progress*Math.PI)*.12);
      border.setAttribute('pathLength','100');
      border.setAttribute('stroke-dasharray', (18 + 82*(1-(1-progress)**3))+' 100');
    }
    motion(svg,svg.querySelector('.class-page'),row,seconds,first,reduced);
  }

  return {cues,chapters,commonScene,paint,tools:sheetTools(pages)};
}

// A class may provide the full sheet collection on demand, independently of
// the lighter SVG scenes used during playback.
export function sheetTools(pages) {
  return function tools(panel,audio,signal,isolateNumbers) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'class-sheet';
    btn.setAttribute('aria-haspopup','dialog');
    btn.textContent = 'דף מלא';
    panel.querySelector('.pod-size').before(btn);
    btn.onclick = async () => {
      audio.pause();
      if (typeof pages === 'function') {
        btn.disabled = true;
        btn.textContent = 'טוען…';
        try {
          pages = await pages();
        } catch {
          btn.textContent = 'ניסיון נוסף';
          return;
        } finally {
          btn.disabled = false;
        }
        if (signal.aborted || !btn.isConnected) return;
        btn.textContent = 'דף מלא';
      }
      const dialog = document.createElement('dialog');
      dialog.className = 'class-atlas';
      dialog.setAttribute('aria-label','איורים, נוסחאות ומקורות');
      dialog.innerHTML = `<form method="dialog">
        <select aria-label="דף איורים"></select>
        <button type="button" data-zoom aria-label="הגדלת הדף">+</button>
        <button type="button" data-zoom aria-label="הקטנת הדף">−</button>
        <button aria-label="סגירה וחזרה לנגן" autofocus>×</button>
      </form><div class="class-scroll" dir="ltr" tabindex="0">
        <svg role="img" viewBox="0 0 680 962" direction="ltr"></svg>
      </div><div class="class-sources"></div>`;
      const select = dialog.querySelector('select'), figure = dialog.querySelector('svg');
      const viewport = dialog.querySelector('.class-scroll');
      const [plus,minus] = dialog.querySelectorAll('[data-zoom]');
      pages.forEach(({title},i) => select.add(new Option((i+1)+' · '+title,i)));
      select.selectedIndex = Number(btn.dataset.page)-1;
      let zoom;
      function resize(next) {
        zoom = Math.max(1,Math.min(3,next));
        figure.style.width = zoom*100+'%';
        minus.disabled = zoom === 1;
        plus.disabled = zoom === 3;
      }
      function display() {
        const sheet = pages[select.selectedIndex];
        // The same equation can be present in the underlying player. Scope all
        // local glyph references in this copy to the dialog.
        figure.innerHTML = sheet.art.replaceAll('id="','id="atlas-').replaceAll('href="#','href="#atlas-').replaceAll('url(#','url(#atlas-');
        figure.setAttribute('aria-label',sheet.title);
        const sources = dialog.querySelector('.class-sources');
        sources.textContent = sheet.source;
        isolateNumbers?.(sources);
        resize(1);
        viewport.scrollTo(0,0);
      }
      select.onchange = display;
      plus.onclick = () => resize(zoom+.5);
      minus.onclick = () => resize(zoom-.5);
      const close = () => dialog.close();
      const escape = e => e.stopPropagation();
      dialog.addEventListener('keydown',escape);
      signal.addEventListener('abort',close,{once:true});
      dialog.addEventListener('close',() => {
        signal.removeEventListener('abort',close);
        dialog.remove();
        if (btn.isConnected) btn.focus({preventScroll:true});
      },{once:true});
      panel.append(dialog);
      display();
      dialog.showModal();
    };
  };
}
