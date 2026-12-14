// Geometry belongs to the teaching overlay. The underlying scans, worked numbers
// and full answers are the two exam cards already in the lesson.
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

// The same scale is used on both axes. The short horizontal side is the real component.
function triangle(v, total) {
  const scale = 118 / (+v.xt + +v.xs);
  const right = 110 + v.rt * scale, top = 140 - v.xt * scale;
  const end = total ? 22 : top;
  return art(170, total ? 'מוסיפים להיגב השנאי את היגב הרשת בכיוון האנכי. היתר החדש הוא גודל עכבת הקצר.' :
    'ההתנגדות אופקית, ההיגב אנכי וגודל עכבת השנאי הוא היתר.',`
    <path d="M110 140L${right} ${end}V140Z" stroke="var(--muted)" stroke-width="1.2" opacity=".55" stroke-dasharray="3 4"/>
    <path d="M${right-6} 140v-6h6" stroke-width="1.2" stroke="var(--muted)"/>
    <path d="M110 140H${right}" stroke="var(--amber)" stroke-width="4"/>
    <path data-leg d="M${right} 140V${top}" stroke="var(--teal)" stroke-width="3" pathLength="1" stroke-dasharray="1"/>
    ${total ? `<path data-extra d="M${right} ${top}V22" stroke="var(--blue)" stroke-width="4" pathLength="1" stroke-dasharray="1"/>` : ''}
    <path data-hyp d="M110 140L${right} ${end}" stroke="var(--blue)" pathLength="1" stroke-dasharray="1"/>
    <path d="M88 82h23M${right+5} 85h30M${right+5} 140h30" stroke="var(--muted)" stroke-width="1"/>
    ${label(54,86,total ? '|Zₖ| = ?' : '|Zᴛʀ|','var(--blue)')}
    ${label(215,91,total ? 'Xᴛʀ = '+v.xt : 'Xᴛʀ = ?','var(--teal)')}
    ${label(215,145,'Rᴛʀ = '+v.rt,'var(--amber)')}
    ${total ? `<path d="M${right+5} 30h30" stroke="var(--muted)" stroke-width="1"/>` : ''}
    ${total ? label(197,31,'Xₛ = '+v.xs,'var(--blue)') : label(54,108,v.zt,'var(--blue)')}
    ${label(287,23,'mΩ','var(--muted)')}`);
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
  newDiagram: [155,944,455,306]
};

function excerpt(name, description) {
  const [x,y,w,h,left,top,width] = snippets[name];
  const size = name.startsWith('new') ? [1740,1710] : [1702,1914];
  return `<svg class="fi-excerpt fi-${name}" role="img" aria-label="${description}" viewBox="${x} ${y} ${w} ${h}">
    <image width="${size[0]}" height="${size[1]}"/>
    ${width ? `<rect x="${left}" y="${top}" width="${width}" height="44" rx="6" data-mark fill="#ffcf50" style="mix-blend-mode:multiply"/>` : ''}
  </svg>`;
}

export function attachScans(step, exam) {
  const page = exam?.querySelector('.bank-page img');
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
  const route = one('[data-path]'), models = all('[data-model]'), machines = all('[data-machine]');
  const formula = one('.fi-equation');
  const leg = one('[data-leg]'), extra = one('[data-extra]'), hyp = one('[data-hyp]');
  animate(panel, 6600, (time, caption) => {
    const t = time / 2200;
    caption(phases[Math.min(2, Math.floor(t))]);
    const draw = (path, progress) => path.setAttribute('stroke-dashoffset',1-clamp(progress));
    if (route) {
      draw(route,models.length ? (t-1.7)*1.3 : t/1.7);
      one('[data-flash]').setAttribute('opacity',clamp((t-1.65)*4));
      models.forEach((el,i) => {
        const p = clamp((t-i-.15)*1.6);
        machines[i].setAttribute('opacity',1-p);
        el.setAttribute('opacity',p);
      });
    }
    if (formula) {
      const focus = clamp((t-1.7)*2);
      formula.style.transform = 'scale(' + (.97 + .03*focus) + ')';
      formula.style.boxShadow = 'inset 0 0 0 ' + focus*1.5 + 'px var(--teal)';
    }
    if (leg) {
      draw(leg,t*1.3);
      if (extra) draw(extra,(t-1)*1.6);
      draw(hyp,(t-1.8)*1.5);
    }
    marks.forEach((mark,i) => mark.setAttribute('opacity',clamp((t-i-.1)*2)));
    nodes.forEach((el,i) => {
      const progress = clamp((t-i-.15)*2);
      el.style.opacity = .8+.2*progress;
      el.style.background = t >= i && t < i+1 ? 'var(--surface)' : 'transparent';
      el.style.transform = 'translateY(' + (1-progress)*6 + 'px)';
    });
  });
}

const answers = {
  xs: ['X_s', 'mΩ', .005, 'את הספק הקצר מציבים ב־VA. התוצאה באוהם, ואת התשובה כאן רושמים במיליאוהם.'],
  zt: ['|Z_{TR}|', 'mΩ', .00051, 'בדקו שהצבתם את הספק השנאי וחילקתם את אחוז מתח הקצר ב־100.'],
  rt: ['R_{TR}', 'mΩ', .00051, 'בדקו שבחרתם בהפסדי הנחושת והעליתם בריבוע גם את הספק השנאי.'],
  xt: ['X_{TR}', 'mΩ', .00051, 'העכבה היא היתר. מחסרים מריבוע היתר את ריבוע ההתנגדות ואז מוציאים שורש.'],
  zk: ['|Z_k|', 'mΩ', .00051, 'מחברים רק את שני ההיגבים. את ההתנגדות משאירים בנפרד עד חישוב השורש.'],
  ik: ['I_{kmax}', 'kA', .01, 'בדקו שהצבתם את גודל העכבה, שכללתם את המקדם 1.1 פעם אחת ושחילקתם בכל המכנה.'],
  solo: ['I_k(K)', 'A', .05, 'בדקו שהעכבות מתייחסות לאותו מתח ושכללתם את מקדם המתח לפי שיטת הקורס.']
};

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
  const chip = (name, value) => `<span data-reveal>${math(name)} = ${value}</span>`;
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
  const [symbol,unit,tolerance,retry] = answers[key];
  const base = { symbol, unit, tolerance, retry, value:v[key], numeric:true };
  const tr = name => math(name+'_{TR}');
  const series = 'Z_k=R_{TR}+j(X_{TR}+X_s)';
  const book = 'בתחתית עמ׳ 11, תחת ״זרם קצר תמידי״, בשורה ״זרם קצר מקסימלי״.';
  const current = raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt{3}\cdot Z_k}`;
  if (key === 'solo') return {
    ...base,
    title:'עכשיו לבד · קצר בנקודה K',
    body:`<p>מה״ט קיץ 2018, מועד א׳ · שאלה 1, סעיף א׳</p>
      <div class="fi-original">${excerpt('newTask','סעיף א׳ המקורי')}
      ${excerpt('newDiagram','הגדלה מתוך האיור המקורי ליד K')}</div>
      <p>זהו קטע מהאיור. לפי נתוני השאלה, למחולל ולשנאים עכבה השראית בלבד. חשבו לפי שיטת הקורס.</p>`,
    more:'<details class="fi-whole"><summary>לכל האיור ונתוני השאלה</summary><div data-full-scan></div></details>',
    hints:[
      'סמנו את K באיור. התחילו במחולל ועקבו אחר המסלול עד K. אילו רכיבים נמצאים לפני הקצר?',
      `במסלול נמצאים המחולל ${math('G')} והשנאי ${math('T_1')}. הקווים שאחרי K לא משתתפים. חשבו את שני ההיגבים בצד של ${number('161 kV')}.`,
      `בעמ׳ 12 חפשו ״גנרטור״ ו״שנאי״. את היגב המחולל מהצד של ${number('16 kV')} משקפים לפי עמ׳ 13.${eq(raw`X'_G=X_G\left(\frac{161}{16}\right)^2`)}`,
      `חברו את ההיגבים בטור. לפי שיטת הקורס משתמשים כאן במקדם 1.1 מעמ׳ 11. התוצאה באמפר.${eq(raw`I_{kmax}=\frac{1.1\cdot161000}{\sqrt{3}\,(X'_G+X_{T1})}`)}`
    ],
    guideHtml:guide('תחילה מחשבים את ההיגבים בעמ׳ 12. אם צריך להעביר עכבה לצד הקצר, משתמשים בשיקוף מעמ׳ 13.',
      raw`Z'_k=Z_k\left(\frac{U_k}{U'}\right)^2`,
      `כאן ${math('U_k')} הוא המתח בנקודת הקצר ו־${math("U'")} המתח בצד המקורי. את הזרם המרבי מוצאים בעמ׳ 11 תחת ״זרם קצר תמידי״.`,[11,12,13]),
    finish:'גם כשהמקור הוא מחולל, השיטה נשארת זהה. מזהים את המסלול, מביאים את כל העכבות לאותו צד ומחשבים את הזרם.'
  };
  const ohms = Number((Number(v.zk)/1000).toPrecision(9));
  const u = chip('U_n',v.u+' V'), sn = chip('S_n',Number(v.sn)/1000+' kVA');
  const loss = chip(raw`\Delta P_{cu}`,v.p+' W');
  const milli = raw`\cdot10^3`;
  const helpUnits = 'הצבה בוולט ובוולט־אמפר נותנת אוהם. הכפל באלף מציג את התוצאה במיליאוהם.';
  const givens = {
    xs: () => ({
      title: `מה היגב הרשת ${math('X_s')}?`,
      body: `<p>בשורה הראשונה נתון הספק הקצר של הרשת ${math('S_k')}. נחשב בצד של הלוח.</p>
        ${story('מאתרים את הספק הקצר|בוחרים במתח הלוח|מחלקים מתח בריבוע בהספק',
        excerpt('grid','הספק הקצר של רשת ההזנה')+data(chip('S_k',v.sk+' MVA'),u)+eq(raw`X_s=\frac{U_n^2}{S_k}`))}`,
      hints: [`המכנה הוא הספק הקצר של הרשת, ${math(v.sk+'\\cdot10^6')} וולט־אמפר. ${helpUnits}`,
        eq(raw`\frac{${v.u}^2}{${v.sk}\cdot10^6}${milli}`)],
      finish: `זה חלק הרשת בלבד. במעגל התמורה נרשום ${math('j'+v.xs)} מיליאוהם.`,
      guideHtml: guide('בראש העמוד, תחת ״הזנה״.',raw`X_s=\frac{U_n^2}{S_k}`,helpUnits),
      more:clue(voltage,'הספק הקצר מופיע בתחילת השאלה. מתח הלוח מופיע בשורה שלפני טבלת העומסים.')
    }),
    zt: () => ({
      title: `מה גודל עכבת השנאי ${math('|Z_{TR}|')}?`,
      body: `<p>הפעם לוקחים את הספק השנאי ${math('S_n')} ואת מתח הקצר שלו באחוזים.</p>
        ${story('קוראים את הספק השנאי|מאתרים את אחוז מתח הקצר|משתמשים באותו מתח לוח',
        excerpt('power','ההספק הנקוב של השנאי')+excerpt('percent','אחוז מתח הקצר')+
        data(sn,chip('U_{k\\%}',v.uk+'%'),u)+eq(raw`|Z_{TR}|=\frac{U_{k\%}}{100}\cdot\frac{U_n^2}{S_n}`))}`,
      hints:[`אחוז מתח הקצר נותן את גודל העכבה. מציבים ${number(v.uk)} חלקי 100 ואת ההספק ב־VA.`,
        eq(raw`\frac{${v.uk}}{100}\cdot\frac{${v.u}^2}{${v.sn}}${milli}`)],
      finish:'זה הגודל של עכבת השנאי. כדי לחבר אותה עם היגב הרשת נפריד אותה להתנגדות ולהיגב.',
      guideHtml: guide('תחת ״שנאי״, בשורה עם אחוז מתח הקצר הכולל.',raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
        `בפתרון ${math('|Z_T|')} הוא גודל עכבת השנאי. ${helpUnits}`)
    }),
    rt: () => ({
      title: `מה התנגדות השנאי ${tr('R')}?`,
      body: `<p>את ההתנגדות מוצאים מהפסדי הנחושת בעומס נקוב. בשאלה יש גם הפסדי ריקם, ששייכים לחישוב אחר.</p>
        ${story('מאתרים הפסדי נחושת|מצרפים את הספק השנאי|גם ההספק בריבוע',
        excerpt('copper','הפסדי הנחושת הנקובים')+data(loss,sn,u)+eq(raw`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`))}`,
      hints:[`מכפילים את ההפסדים בוואט במתח בריבוע. במכנה מעלים את כל ההספק ב־VA בריבוע.`,
        eq(raw`\frac{${v.p}\cdot${v.u}^2}{${v.sn}^2}${milli}`)],
      finish:'מצאנו את הצלע האופקית במשולש העכבות. עכשיו נמצא את הצלע האנכית.',
      guideHtml:guide('תחת ״שנאי״, בשורה עם הפסדי הנחושת.',raw`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
        `הסימון ${math('P_{cu}')} בפתרון מציין את אותם הפסדי נחושת. ${helpUnits}`),
      more:clue(excerpt('power','ההספק הנקוב'),'במכנה משתמשים בהספק הנקוב של השנאי.')
    }),
    xt: () => ({
      title: `מה היגב השנאי ${tr('X')}?`,
      body: `<p>גודל העכבה הוא היתר. ההתנגדות היא הצלע האופקית. נשאר למצוא את הצלע האנכית.</p>
        ${story('ההיגב הוא הצלע האנכית|ההתנגדות היא הצלע הקצרה|העכבה היא היתר',triangle(v,false))}
        ${eq(raw`X_{TR}=\sqrt{|Z_{TR}|^2-R_{TR}^2}`)}`,
      hints:['כדי למצוא ניצב מחסרים את הריבועים. מוציאים שורש רק בסוף.',
        eq(raw`\sqrt{${v.zt}^2-${v.rt}^2}`)],
      finish:`עכבת השנאי היא ${math(raw`Z_{TR}=${v.rt}+j${v.xt}`)} מיליאוהם. עכשיו נחבר את ההיגב שלה להיגב הרשת.`,
      guideHtml:guide('תחת ״שנאי״, בשורה האחרונה של הנוסחאות.',raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
        'כאן משתמשים בגודל העכבה. בפתרון האות T מציינת את השנאי שמסומן בנוסחאון באותיות TR.')
    }),
    zk: () => ({
      title: `מה גודל עכבת הקצר ${math('|Z_k|')}?`,
      body: `<p>מוסיפים את היגב הרשת לצלע האנכית. ההתנגדות נשארת על הצלע האופקית. הפעם מחפשים את היתר.</p>
        ${story('מתחילים בהיגב השנאי|מוסיפים את היגב הרשת|מוצאים את היתר החדש',triangle(v,true))}
        ${eq(`Z_k=${v.rt}+j(${v.xt}+${v.xs})`)}`,
      hints:[`תחילה חברו את שני ההיגבים בסוגריים. זו הצלע האנכית. כדי למצוא את היתר מחברים את ריבועי הניצבים ומוציאים שורש.`,
        eq(raw`\sqrt{${v.rt}^2+(${v.xt}+${v.xs})^2}`)],
      finish:`זה אורך היתר. אחרי ההמרה נציב במכנה ${number(ohms+' Ω')}.`,
      guideHtml:guide('בעמ׳ 12 מוצאים את רכיבי הרשת והשנאי. החיבור בטור נובע ממעגל התמורה.',series,
        `${math('R_k=R_{TR}')} הוא החלק האופקי, ו־${math('X_k=X_{TR}+X_s')} הוא החלק האנכי. לפי פיתגורס, גודל העכבה הוא ${math(raw`\sqrt{R_k^2+X_k^2}`)}. זהו ${math('Z_k')} במכנה בעמ׳ 11.`,[11,12]),
      more:'<details><summary>איך מקלידים במחשבון?</summary><div data-calc></div></details>'
    }),
    ik: () => ({
      title: `מה זרם הקצר המרבי ${math('I_{kmax}')}?`,
      body: `<p>כדי לחשב זרם מרבי, כופלים את מתח הלוח ב־1.1. במכנה מציבים את גודל העכבה באוהם.</p>
        ${story('מתח הלוח במונה|גודל העכבה במכנה|מחשבים את הזרם המרבי',
          data(u,chip('|Z_k|',ohms+' Ω'))+eq(raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot |Z_k|}`))}`,
      hints:['חלקו במכנה כולו. התוצאה באמפר, ואת התשובה כאן כותבים בקילו־אמפר.',
        eq(raw`\frac{1.1\cdot${v.u}}{\sqrt3\cdot${ohms}}\div1000`)],
      finish:'קיבלנו את הזרם שצפוי לעבור במפסק בזמן הקצר. עכשיו נבדוק איזה מפסק יוכל לנתק אותו.',
      guideHtml:guide(book,current,'המקדם 1.1 מגדיל את המתח בעשרה אחוזים לחישוב הזרם המרבי. הוא כבר כלול בנוסחה.',[11])
    })
  };
  return {...base,...givens[key]()};
}
