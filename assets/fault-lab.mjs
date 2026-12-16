import { chapterTask } from "./fault-chapters.mjs?v=11";
// Geometry belongs to the teaching overlay. The underlying scans, worked numbers
// and full answers are the exam cards already in the lesson.
const raw = String.raw;
const clamp = x => Math.min(1, Math.max(0, x));
const number = text => `<bdi dir="ltr">${text}</bdi>`;
const art = (height, alt, shapes) => `<svg viewBox="0 0 320 ${height}" role="img" aria-label="${alt}"
  fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${shapes}</svg>`;
const label = (x,y,text,color='var(--text)') => `<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="${color}">${text}</text>`;

function route(model) {
  const grid = `<path d="M18 75 37 19 56 75M24 57l24 14M50 57 26 71M21 33h32M12 48h50M35 34l13 14M39 34 26 48M14 75h46"/>`;
  const coils = `<circle cx="125" cy="48" r="20"/><circle cx="146" cy="48" r="20"/>`;
  const blocks = [[37,'jXₛ'],[136,'Zᴛʀ']].map(([x,name],i) => `
    <g data-model="${i}"><rect x="${x-31}" y="30" width="62" height="36" rx="5" fill="var(--surface)"/>
      ${label(x,54,name,'var(--teal)')}</g>`).join('');
  return art(112,model ? 'הרשת והשנאי מיוצגים בשתי עכבות בדרך אחת אל הקצר.' :
    'הקצר בלוח הראשי. ארבעה קווים יוצאים מהלוח ללוחות המשנה.',`
    <path d="M37 48H223" stroke="var(--border)" stroke-width="5"/>
    <path data-path d="M37 48H223" stroke="var(--teal)" pathLength="1" stroke-dasharray="1" stroke-width="5"/>
    <g data-machine>${grid}</g><g data-machine>${coils}</g>
    ${model ? blocks : ''}
    <g stroke="var(--muted)"><path d="M223 10V84" stroke-width="5"/>
    ${[16,37,58,79].map(y => `<path d="M223 ${y}H284"/><rect x="284" y="${y-7}" width="22" height="14" rx="2"/>`).join('')}</g>
    <g data-flash><circle cx="223" cy="48" r="22" stroke="none" fill="#ffcd5c" opacity=".42"/>
      <path d="M228 25 209 52h12l-4 19 21-30h-14z" stroke="#975308" fill="#ffcd5c"/></g>
    ${label(37,103,'רשת')}${label(136,103,'שנאי')}${label(223,103,'ראשי')}${label(294,103,'משנה')}`);
}

// The triangle is only needed to recover the missing transformer reactance.
function triangle(v) {
  const right = 106 + 112 * v.rt / v.xt;
  return art(166,'גודל עכבת השנאי וההתנגדות ידועים. ההיגב הוא הרכיב האנכי החסר.',`
    <path d="M106 136L${right} 24V136Z" stroke="var(--muted)" stroke-width="1.2" opacity=".55" stroke-dasharray="3 4"/>
    <path d="M${right-6} 136v-6h6" stroke-width="1.2" stroke="var(--muted)"/>
    <path d="M106 136H${right}" stroke="var(--amber)" stroke-width="4"/>
    <path d="M106 136L${right} 24" stroke="var(--blue)"/>
    <path data-leg d="M${right} 136V24" stroke="var(--teal)" stroke-width="3" pathLength="1" stroke-dasharray="1"/>
    <path d="M85 80H108M${right+5} 80h30M${right+5} 136h30" stroke="var(--muted)" stroke-width="1"/>
    ${label(49,84,'|Zᴛʀ|','var(--blue)')}${label(49,106,v.zt,'var(--blue)')}
    ${label(215,85,'Xᴛʀ = <tspan data-missing="'+v.xt+'">?</tspan>','var(--teal)')}
    ${label(215,141,'Rᴛʀ = '+v.rt,'var(--amber)')}
    ${label(287,23,'mΩ','var(--muted)')}`);
}

function seriesPath(v) {
  return art(86,'מהרשת דרך השנאי עד לקצר בלוח הראשי. העכבות מחוברות בטור ונקובות במיליאוהם.',`
    <path d="M6 42H293" stroke="var(--border)" stroke-width="4"/>
    <path data-trace="0" d="M6 42H293" stroke="var(--teal)" pathLength="1" stroke-dasharray="1" stroke-width="4"/>
    <rect x="20" y="26" width="65" height="32" rx="6" stroke="var(--blue)" fill="var(--surface)"/>
    <rect x="109" y="26" width="153" height="32" rx="6" stroke="var(--teal)" fill="var(--surface)"/>
    ${label(52,16,'רשת')}${label(185,16,'שנאי')}${label(293,16,'קצר')}
    ${label(52,47,'jXₛ','var(--blue)')}${label(185,47,'Zᴛʀ','var(--teal)')}
    ${label(52,79,'j'+v.xs,'var(--blue)')}
    ${label(185,79,v.rt+' + j'+v.xt,'var(--teal)')}
    ${label(293,79,'mΩ','var(--muted)')}
    <path d="M298 25 282 45h10l-5 14 17-21h-10Z" stroke="#975308" fill="#ffcd5c"/>`);
}

// Tight viewBoxes keep the exam's printed data readable on a phone, without a second image.
const snippets = {
  grid: [323,78,651,66, 325,91,165],
  power: [723,143,570,60, 791,148,161],
  percent: [867,258,233,64, 885,269,213],
  copper: [761,202,692,60, 775,207,126],
  board: [653,320,1019,62, 1369,326,300],
  volts: [1386,381,296,65, 1505,392,99],
  task: [773,1164,794,69, 965,1174,468],
  newTask: [825,252,780,65],
  newDiagram: [155,965,500,279]
};

function excerpt(name, description, overlay='') {
  const [x,y,w,h,left,top,width] = snippets[name];
  const size = name.startsWith('new') ? [1740,1710] : [1702,1914];
  return `<svg class="fi-excerpt fi-${name}" role="img" aria-label="${description}" viewBox="${x} ${y} ${w} ${h}">
    <image width="${size[0]}" height="${size[1]}"/>${overlay}
    ${width ? `<rect x="${left}" y="${top}" width="${width}" height="44" rx="6" data-mark fill="#ffcf50" style="mix-blend-mode:multiply"/>` : ''}
  </svg>`;
}

export function attachScans(step, exam) {
  const page = exam?.querySelector('.bank-page img');
  // The lesson and the bank can be on different faults. Isolate the requested
  // layer so opening the lesson never changes the bank's selected view.
  for (const slot of step.querySelectorAll('[data-station-side]')) {
    const original = exam?.querySelector('.station-fault-paths svg.dia');
    const layer = original?.querySelector('[data-layer="short'+slot.dataset.stationSide+'"]');
    if (!layer) continue;
    const svg = original.cloneNode(false);
    const route = layer.cloneNode(true);
    route.removeAttribute('hidden');
    svg.setAttribute('aria-label',slot.textContent);
    svg.append(route);
    slot.replaceChildren(svg);
  }
  for (const image of step.querySelectorAll('.fi-excerpt image')) {
    const crop = image.closest('svg');
    if (!page || ['width','height'].some(attr => image.getAttribute(attr) !== page.getAttribute(attr))) {
      crop.remove();
      const holder = step.querySelector('.fi-original');
      if (holder) holder.textContent = 'פתחו את האיור המלא למטה כדי לקרוא את נתוני השאלה.';
      continue;
    }
    image.onerror = () => crop.remove();
    image.setAttribute('href', page.src);
  }
}

export function playLab(panel, animate) {
  const all = s => [...panel.querySelectorAll(s)], one = s => panel.querySelector(s);
  const phases = panel.dataset.story.split('|');
  const marks = all('[data-mark]'), nodes = all('[data-reveal]');
  const traces = all('[data-trace]'), highlights = all('[data-phase]');
  const route = one('[data-path]'), models = all('[data-model]'), machines = all('[data-machine]');
  const leg = one('[data-leg]');
  const fromGenerator = one('[data-generator]'), throughTransformer = one('[data-transformer]');
  const atK = one('[data-at-k]');
  const frames = all('[data-frame]'), bar = one('.fi-track i');
  const dialog = frames.length && panel.closest('dialog');
  const result = one('[data-final]');
  const stepTime = one('.fi-explanation') ? 6500 : frames.length ? 2600 : 2200;
  let active = -1;
  const draw = (path, progress) => path.setAttribute('stroke-dashoffset',1-clamp(progress));
  const duration = (frames.length ? phases.length - 1 : phases.length) * stepTime;
  return animate(panel, duration, (time, caption) => {
    const t = time / stepTime;
    const phase = Math.min(phases.length - 1, Math.floor(t));
    if (phase !== active) {
      const done = phase === phases.length - 1;
      caption(frames.length ? (done ? 'הפתרון המלא' : '') : phases[phase]);
      // Follow normal playback only while the learner is reading the latest line.
      // Skipping to the full solution leaves the first lines in place for reading.
      let follow = false;
      if (dialog && active >= 0 && phase === active + 1 &&
          (panel.closest('details[open]') || !dialog.querySelector('details[open]'))) {
        const bottom = frames[active].getBoundingClientRect().bottom;
        follow = bottom > one('.fi-playback').getBoundingClientRect().bottom &&
          (bottom <= dialog.getBoundingClientRect().bottom + 1 || (active === 0 && !dialog.scrollTop));
      }
      frames.forEach((frame,i) => {
        frame.hidden = i > phase;
        if (i === phase) frame.setAttribute('aria-current','step');
        else frame.removeAttribute('aria-current');
      });
      if (result) result.hidden = !done;
      for (const highlight of highlights) {
        highlight.setAttribute('opacity', Number(highlight.dataset.phase) === phase ? '1' : '0');
      }
      const skip = one('[data-skip]');
      if (skip) {
        if (done && skip === document.activeElement) one('[data-play]').focus({preventScroll:true});
        skip.hidden = done;
      }
      for (const name of all('[data-missing]')) {
        name.textContent = done ? name.dataset.missing : '?';
      }
      if (follow) {
        const row = done ? result : frames[phase];
        const overflow = row.getBoundingClientRect().bottom + 16 - dialog.getBoundingClientRect().bottom;
        if (overflow > 0) dialog.scrollBy({top:overflow,behavior:'smooth'});
      }
      if (dialog && !phase && active > 0) panel.scrollIntoView({block:'start'});
      active = phase;
    }
    if (bar) bar.style.transform = 'scaleX(' + clamp(t/(phases.length-1)) + ')';
    for (const path of traces) draw(path, t - Number(path.dataset.trace));
    if (route) {
      draw(route,models.length ? (t-1.7)*1.3 : t/1.7);
      one('[data-flash]').setAttribute('opacity',clamp((t-1.65)*4));
      models.forEach((el,i) => {
        const p = clamp((t-i-.15)*1.6);
        machines[i].setAttribute('opacity',1-p);
        el.setAttribute('opacity',p);
      });
    }
    if (fromGenerator) {
      draw(fromGenerator, t);
      draw(throughTransformer, t-4);
      atK.setAttribute('opacity',clamp((t-4.8)*4));
    }
    if (leg) draw(leg,t*1.3);
    marks.forEach((mark,i) => mark.setAttribute('opacity',clamp((t-i-.1)*2)));
    nodes.forEach((el,i) => {
      const start = Number(el.dataset.reveal || i);
      const progress = clamp((t-start-.15)*2);
      el.style.opacity = .8+.2*progress;
      el.style.background = t >= start && t < start+1 ? 'var(--surface)' : 'transparent';
      el.style.transform = 'translateY(' + (1-progress)*6 + 'px)';
    });
  });
}


export function labTask(key, v, tex, pageLink) {
  const math = src => `<bdi dir="ltr">${tex(src)}</bdi>`;
  const eq = src => `<div class="fi-equation" dir="ltr">${tex(src,true)}</div>`;
  const story = (captions, body) => `<div class="fi-lab" data-story="${captions}">${body}</div>`;
  const guide = (label, equation, explain, pages=[12]) => `<details class="fi-guide">
    <summary><span>איפה בנוסחאון?</span> <small>עמ׳ <bdi dir="ltr">${pages.join(' · ')}</bdi></small></summary>
    <div class="fi-reference"><p>${label}</p>${eq(equation)}<p>${explain}</p>
    <footer>נוסחאון מה״ט · פברואר 2026 · PDF<br>${pages.map(pageLink).join(' · ')}</footer></div></details>`;
  const clue = (scans, text) => `<details class="fi-clue"><summary>איפה זה בשאלה?</summary>
    <div>${scans}</div><p>${text}</p></details>`;
  const chip = (name, value, phase='') => `<span data-reveal="${phase}">${math(name)} = ${value}</span>`;
  const data = (...items) => `<div class="fi-givens" dir="ltr">${items.join('')}</div>`;
  const voltage = excerpt('volts','המתח במפעל');
  const circuit = key === 'path';
  if (circuit || key === 'model') return {
    title: circuit ? 'מה נמצא בדרך לקצר?' : 'איך מחברים את העכבות?',
    body: circuit ? `<p>הקצר בלוח הראשי. עקבו מהרשת עד לברק. כאן מזניחים את עכבת החיבור הקצר ללוח.</p>
      ${story('מתחילים ברשת|עוברים דרך השנאי|עוצרים בלוח הראשי',route(false))}` :
      `<p>במעגל התמורה כל רכיב מיוצג בעכבה. הרשת היא ${math('jX_s')} והשנאי הוא ${math('Z_{TR}')}.</p>
       ${story('הרשת הופכת להיגב|השנאי הופך לעכבה|עוקבים עד הקצר',route(true))}`,
    options: circuit ? ['הרשת והשנאי','גם ארבעת לוחות המשנה'] : ['במקביל','בטור'],
    correct: circuit ? 0 : 1,
    hint: circuit ? 'האם הזרם שמגיע מהרשת צריך לעבור בלוחות המשנה כדי להגיע לברק?' :
      'חפשו פיצול בדרך אל הברק. האם יש שתי דרכים שונות להגיע אליו?',
    responses: circuit ? ['נכון. הקצר לפני ארבעת לוחות המשנה. טבלת העומסים שייכת לסעיף אחר.',
      'לוחות המשנה נמצאים אחרי נקודת הקצר. עקבו רק עד הלוח הראשי.'] :
      ['במקביל היו שתי דרכים אל הקצר. כאן עוברים דרך הרשת ואז דרך השנאי.',
       `נכון. יש מסלול אחד, ולכן מחברים בטור. ${eq('Z_k=jX_s+Z_{TR}')}`],
    guideHtml: guide('תחת ״הזנה״ ו״שנאי״ מזהים את רכיבי המסלול.', 'Z_{TR}=R_{TR}+jX_{TR}',
      `האות ${math('j')} מסמנת את חלק ההיגב. בדוגמה הזאת מייצגים את הרשת בהיגב בלבד. את צורת החיבור קובעים לפי המסלול בשרטוט.`),
    more: clue(excerpt('board','מיקום הלוח הראשי')+excerpt('task','כושר הניתוק של המפסק הראשי'),
      'בסעיף א׳ מבקשים את כושר הניתוק של המפסק הראשי. המחשת המסלול מבוססת על תיאור המפעל בשאלה.')
  };
  // Keep the explanation with its equation as each line is added to the solution.
  const commands = {polar:'SHIFT → 2 → 3 → =', rect:'SHIFT → 2 → 4 → ='};
  const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const film = (visual, frames, finalCaption, result) => {
    const phases = [...frames.map(([caption]) => caption),finalCaption];
    const equations = frames.map(([caption,src,conversion]) =>
      `<li data-frame hidden><span>${caption}</span>
        ${commands[conversion] ? `<kbd dir="ltr" title="Casio fx-991ES PLUS · CMPLX · DEG">${commands[conversion]}</kbd>` : ''}
        ${conversion === 'text' ? `<p class="fi-explanation" dir="rtl">${escapeText(src)}</p>` :
          `<div class="fi-equation" dir="ltr">${tex(src,true)}</div>`}</li>`).join('');
    return story(phases.join('|'),`<div class="fi-track" aria-hidden="true"><i></i></div>
      <button type="button" data-skip>הצגת כל הפתרון</button>
      ${visual}
      <ol class="fi-frames" role="list" aria-label="דרך הפתרון" aria-live="polite">
        ${equations}
        <li class="fi-outcome" data-final hidden><span>${finalCaption}</span>
          <strong dir="ltr">${result}</strong></li>
      </ol>`);
  };
  if (v.chapter) return chapterTask(key,v,{math,eq,guide,pageLink,film,clue,number,art,label,story});
  const tr = name => math(name+'_{TR}');
  const series = 'Z_k=Z_{TR}+jX_s';
  const book = 'בתחתית עמ׳ 11, תחת ״זרם קצר תמידי״, בשורה ״זרם קצר מקסימלי״.';
  const current = raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt{3}\cdot Z_k}`;
  if (key === 'solo') {
    // Underline the path on the original circuit, leaving the other branches untouched.
    const diagram = excerpt('newDiagram','מהמחולל דרך השנאי הראשון עד K',`
      <g fill="none" stroke="#009486" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".65">
        <path data-generator d="M323 1214H369V1135H404" pathLength="1" stroke-dasharray="1"/>
        <path data-transformer d="M404 1135H604" pathLength="1" stroke-dasharray="1"/>
        <circle data-at-k cx="604" cy="1135" r="17" stroke="#c45f00" stroke-width="6"/>
      </g>`);
    const captions = [
      'גנרטור · הנוסחה מעמ׳ 12 בנוסחאון', 'מציבים 10 עבור 10% ומשאירים 100 במכנה', 'חישבנו לפי 16 ק״ו. הקצר ב־161 ק״ו, לכן משקפים', 'זה היגב המחולל בצד הגבוה',
      'שנאי · הנוסחה מעמ׳ 12 בנוסחאון', 'מציבים 8 עבור 8% ומשאירים 100 במכנה. בוחרים מראש 161 ק״ו ולכן אין שיקוף נוסף',
      'זה ההיגב של השנאי', 'מחברים את שני ההיגבים', 'זו עכבת הקצר בנקודה K', 'מציבים את גודל העכבה בנוסחת הזרם'
    ];
    const result = `${math('I_k(K)')} ≈ ${v.solo} A`;
    return {
      title:'עכשיו לבד · קצר בנקודה K',
      body:`<p>מה״ט קיץ 2018, מועד א׳ · שאלה 1, סעיף א׳</p>
        <div class="fi-original">${excerpt('newTask','סעיף א׳ המקורי')}
        ${excerpt('newDiagram','הגדלה מתוך האיור המקורי ליד K')}</div>
        <p>נסו לפתור על דף. למחולל ולשנאים יש רק היגב השראי. חשבו את הזרם לפי שיטת הקורס.</p>`,
      more:'<details class="fi-whole"><summary>לכל האיור ונתוני השאלה</summary><div data-full-scan></div></details>',
      hints:[
        'סמנו את K באיור. התחילו במחולל ועקבו אחר המסלול עד K. אילו רכיבים נמצאים לפני הקצר?',
        `במסלול נמצאים המחולל ${math('G')} והשנאי ${math('T_1')}. הקווים שאחרי K לא משתתפים. חשבו את שני ההיגבים בצד של ${number('161 kV')}.`,
        `בעמ׳ 12 חפשו ״גנרטור״ ו״שנאי״. את היגב המחולל מהצד של ${number('16 kV')} משקפים לפי עמ׳ 13.${eq(raw`X'_G=X_G\left(\frac{161}{16}\right)^2`)}`,
        `חברו את ההיגבים בטור. לפי שיטת הקורס משתמשים כאן במקדם 1.1 מעמ׳ 11. התוצאה באמפר.${eq(raw`I_{kmax}=\frac{1.1\cdot161000}{\sqrt{3}\,(X'_G+X_{T1})}`)}`
      ],
      guideHtml:guide('תחילה מחשבים את ההיגבים בעמ׳ 12. בעמ׳ 13 משקפים רק היגב שמיוחס למתח שונה מהמתח הנקוב בנקודת הקצר.',
        raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,
        `כאן ${math('U_k')} הוא המתח בנקודת הקצר ו־${math("U'")} המתח בצד המקורי. את הזרם המרבי מוצאים בעמ׳ 11 תחת ״זרם קצר תמידי״. חישוב עם kV ו־MVA נותן עכבה באוהם.`,[11,12,13]),
      solution: v.steps?.length ? film(diagram,v.steps.map((line,i) => [captions[i],line]),'זרם הקצר בנקודה K',result) :
        `<div class="fi-number" dir="ltr">${result}</div>`
    };
  }
  const ohms = value => Number((Number(value)/1000).toPrecision(9));
  const u = chip('U_n',v.u+' V'), sn = chip('S_n',Number(v.sn)/1000+' kVA');
  const loss = chip(raw`\Delta P_{cu}`,v.p+' W');
  const helpUnits = 'הצבה בוולט ובוולט־אמפר נותנת אוהם. הכפל באלף מציג את התוצאה במיליאוהם.';
  const givens = {
    xs: () => ({
      title: `איך מוצאים את היגב הרשת ${math('X_s')}?`,
      body: `<p>את הספק הקצר לוקחים מהשורה הראשונה. מציבים את מתח הלוח ${number(v.u+' V')} בריבוע. כך מקבלים את היגב הרשת ישר בצד הקצר, גם כשהרשת מעבר לשנאי.</p>` +
        film(excerpt('grid','הספק הקצר של רשת ההזנה')+data(chip('S_k',v.sk+' MVA'),u),[
          ['מאתרים את הספק הקצר',raw`X_s=\frac{U_n^2}{S_k}`],
          ['מציבים את מתח הלוח',raw`X_s=\frac{${v.u}^2}{S_k}`],
          ['מציבים את ההספק בוולט־אמפר',raw`X_s=\frac{${v.u}^2}{${v.sk}\cdot10^6}`],
          ['תוצאת החישוב באוהם',raw`X_s=${ohms(v.xs)}\ \Omega`],
          ['ממירים למיליאוהם: כופלים את הערך באלף',raw`X_s=${ohms(v.xs)}\cdot1000`]
        ],'היגב הרשת במיליאוהם',`${v.xs} mΩ`),
      guideHtml: guide('בראש העמוד, תחת ״הזנה״.',raw`X_s=\frac{U_n^2}{S_k}`,
        `${helpUnits} במעגל התמורה רושמים ${math('j'+v.xs)} מיליאוהם.`),
      more:clue(voltage,'הספק הקצר מופיע בתחילת השאלה. מתח הלוח מופיע בשורה שלפני טבלת העומסים.')
    }),
    zt: () => ({
      title: `מה גודל עכבת השנאי ${math('|Z_{TR}|')}?`,
      body: `<p>עכשיו משתמשים בהספק הנקוב של השנאי ${math('S_n')} ובמתח הקצר שלו באחוזים.</p>` +
        film(excerpt('power','ההספק הנקוב של השנאי')+excerpt('percent','אחוז מתח הקצר')+
          data(sn,chip('U_{k\\%}',v.uk+'%'),u),[
          ['מאתרים את הספק השנאי',raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`],
          ['מציבים את אחוז מתח הקצר ומשאירים 100 במכנה',raw`Z_{TR}=\frac{${v.uk}\cdot U_n^2}{100\cdot S_n}`],
          ['מציבים את המתח ואת ההספק',raw`Z_{TR}=\frac{${v.uk}\cdot ${v.u}^2}{100\cdot ${v.sn}}`],
          ['תוצאת החישוב באוהם',raw`Z_{TR}=${ohms(v.zt)}\ \Omega`],
          ['ממירים למיליאוהם: כופלים את הערך באלף',raw`Z_{TR}=${ohms(v.zt)}\cdot1000`]
        ],'גודל עכבת השנאי במיליאוהם',`${v.zt} mΩ`),
      guideHtml: guide('תחת ״שנאי״, בשורה עם אחוז מתח הקצר הכולל.',raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
        `בשורה זו ${math('Z_{TR}')} מציין את גודל העכבה. ${helpUnits}`)
    }),
    rt: () => ({
      title: `איך מוצאים את התנגדות השנאי ${tr('R')}?`,
      body: `<p>להתנגדות דרושים הפסדי הנחושת בעומס נקוב. הפסדי הריקם שייכים לחישוב אחר.</p>` +
        film(excerpt('copper','הפסדי הנחושת הנקובים')+data(loss,sn,u),[
          ['מאתרים את הפסדי הנחושת',raw`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`],
          ['מעלים את ההספק בריבוע',raw`R_{TR}=\frac{${v.p}\cdot U_n^2}{(${v.sn})^2}`],
          ['גם את המתח מעלים בריבוע',raw`R_{TR}=\frac{${v.p}\cdot${v.u}^2}{(${v.sn})^2}`],
          ['תוצאת החישוב באוהם',raw`R_{TR}=${ohms(v.rt)}\ \Omega`],
          ['ממירים למיליאוהם: כופלים את הערך באלף',raw`R_{TR}=${ohms(v.rt)}\cdot1000`]
        ],'התנגדות השנאי במיליאוהם',`${v.rt} mΩ`),
      guideHtml:guide('תחת ״שנאי״, בשורה עם הפסדי הנחושת.',raw`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
        `את הפסדי הנחושת מציבים בוואט. ${helpUnits}`),
      more:clue(excerpt('power','ההספק הנקוב'),'במכנה משתמשים בהספק הנקוב של השנאי.')
    }),
    xt: () => ({
      title: `מה היגב השנאי ${tr('X')}?`,
      body: `<p>כבר מצאנו את גודל העכבה ואת ההתנגדות. להשלמת עכבת השנאי חסר ההיגב.</p>` +
        film(triangle(v),[
          ['נוסחת היגב השנאי מעמ׳ 12',raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`],
          ['מציבים במיליאוהם',raw`X_{TR}=\sqrt{${v.zt}^2-${v.rt}^2}`],
          ['היגב השנאי',raw`X_{TR}\approx ${v.xt}\ \mathrm{m\Omega}`]
        ],'עכבת השנאי לשלב הבא',math(raw`Z_{TR}\approx ${v.rt}+j${v.xt}`)+' mΩ'),
      guideHtml:guide('תחת ״שנאי״, בשורה האחרונה של הנוסחאות.',raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
        'בשורה הזאת מציבים את גודל העכבה ואת ההתנגדות באותן יחידות.')
    }),
    zk: () => ({
      title: `מה גודל עכבת הקצר ${math('|Z_k|')}?`,
      body: `<p>גם לרשת וגם לשנאי הצבנו ${number(v.u+' V')}. שתי העכבות כבר בצד הקצר, ולכן מחברים אותן בטור בלי שיקוף נוסף. לוקחים את הגודל שלפני סימן הזווית.</p>` +
        film(seriesPath(v),[
          ['מחברים את עכבת השנאי ואת עכבת הרשת',series],
          ['מציבים במיליאוהם',raw`Z_k\approx ${v.rt}+j${v.xt}+j${v.xs}`],
          ['עוברים לצורה פולארית',raw`Z_k\approx ${v.zk}\angle ${v.zkAngle}^\circ\ \mathrm{m\Omega}`,'polar']
        ],'גודל העכבה לחישוב זרם הקצר',`${v.zk} mΩ = ${ohms(v.zk)} Ω`),
      guideHtml:guide('בעמ׳ 12 מוצאים את רכיבי הרשת והשנאי. החיבור בטור נובע ממעגל התמורה.',series,
        `בעמ׳ 11 מציבים במכנה את ${math('|Z_k|')} באוהם. בנוסחאון הגודל הזה מסומן ${math('Z_k')}.`,[11,12])
    }),
    ik: () => ({
      title: `מה זרם הקצר המרבי ${math('I_{kmax}')}?`,
      body: `<p>לפי שיטת הקורס כופלים את מתח הלוח ב־1.1 לחישוב הזרם המרבי. במכנה מציבים את גודל העכבה באוהם.</p>` +
        film(data(u,chip('|Z_k|',ohms(v.zk)+' Ω',2)),[
          ['מאתרים את מתח הלוח',raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot |Z_k|}`],
          ['כופלים את המתח ב־1.1',raw`I_{kmax}=\frac{1.1\cdot ${v.u}}{\sqrt3\cdot |Z_k|}`],
          ['מציבים את העכבה באוהם',raw`I_{kmax}=\frac{1.1\cdot ${v.u}}{\sqrt3\cdot ${ohms(v.zk)}}`]
        ],'זה הזרם שמשווים לכושר הניתוק',`≈ ${Math.round(v.ik*1000).toLocaleString('en-US')} A = ${v.ik} kA`),
      guideHtml:guide(book,current,'המקדם 1.1 מגדיל את המתח בעשרה אחוזים לחישוב הזרם המרבי. הוא כבר כלול בנוסחה.',[11])
    })
  };
  return givens[key]();
}
