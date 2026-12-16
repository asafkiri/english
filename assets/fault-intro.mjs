import { questionButton, openQuestion, stepNavigation } from './private-question.mjs?v=3';
import { labTask, attachScans, playLab } from './fault-lab.mjs?v=14';
import { readWork, readIndependent } from './fault-work.mjs?v=6';
import { readChapter } from './fault-chapters.mjs?v=11';

// Match the printed February 2026 booklet. The breaker rating comes from its datasheet.
const symbol = (letter, sub) => `<bdi class="fi-symbol" dir="ltr">${letter}<sub>${sub}</sub></bdi>`;
const ik = symbol('I', 'K'), max = symbol('I', 'kmax'), cu = symbol('I', 'cu'), ib = symbol('I', 'b');
const un = symbol('U', 'n'), zk = symbol('Z', 'k'), xs = symbol('X', 's'), ztr = symbol('Z', 'TR');

const booklet = 'https://www.guyai.co.il/formulas/mahat/nusachon-mahat-maarachot-hespek-97162-97164.pdf';
const pageLink = page => `<a href="${booklet}#page=${page}" target="_blank" rel="noopener noreferrer">עמ׳ ${page} ↗</a>`;

function formulaGuide(item, tex) {
  const voltage = item.guide === 'voltage';
  const final = item.compare === 'bank';
  const pages = voltage || final ? '11–12' : '11';
  const focus = voltage ? 'U_n' : 'I_{kmax}';
  const formula = 'I_{kmax}=\\frac{1.1\\cdot U_n}{\\sqrt{3}\\cdot Z_k}';
  const highlighted = formula.replace(focus, '\\boxed{' + focus + '}');
  return `<details class="fi-guide">
    <summary><span>${final ? 'איך חישבו את הזרם?' : 'איפה בנוסחאון?'}</span> <small>עמ׳ <bdi dir="ltr">${pages}</bdi></small></summary>
    <div class="fi-reference">
      <p>בתחתית עמ׳ 11, תחת ״זרם קצר תמידי״, חפשו את השורה <strong>״זרם קצר מקסימלי״</strong>.</p>
      <div class="fi-equation" dir="ltr">${tex(highlighted, true)}</div>
      ${item.guide === 'start' ? `<p>${ik} הוא זרם הקצר התמידי. התוספת <bdi>max</bdi> מציינת שמחפשים את הערך המרבי.</p>` : ''}
      ${voltage || final ? `<p>${un} הוא המתח בין הפאזות בנקודת הקצר. ${zk} הוא גודל העכבה של מסלול הקצר.</p>
        <p>בעמ׳ 12 מוצאים את היגב הרשת ${xs} תחת ״הזנה״ ואת עכבת השנאי ${ztr} תחת ״שנאי״.</p>` :
        `<p>את זרם הקצר המרבי ${max} מחשבים. את כושר הניתוק ${cu} קוראים במפרט המפסק לפי מתח העבודה.</p>`}
      ${item.guide === 'exam' ? `<p>${ib} הוא זרם העבודה הממושך. הסימון מופיע בספר חוק ותקנות החשמל, תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך, תקנה 6(א), עמ׳ 372–373.</p>` : ''}
      ${final ? `<p>בפתרון ${symbol('I', 'k,max')} הוא אותו זרם. הסימן <bdi dir="ltr">|${zk}|</bdi> מציין שמציבים את גודל העכבה.</p><div class="tex-block" data-substitution></div>` : ''}
      <footer>נוסחאון מה״ט · פברואר 2026 · PDF<br>${pageLink(11)}${pages === '11' ? '' : ' · ' + pageLink(12)}</footer>
    </div>
  </details>`;
}

// The first two questions use the class example. The later steps refer to
// the scan and the worked answer already loaded in this lesson.
const circuit = `
  <div class="fi-circuit">
    <svg viewBox="0 0 320 106" role="img" aria-label="תחילה הזרם עובר דרך הנורה. כשהמוליכים נוגעים, נוצר מסלול שעוקף את הנורה וזרם הקצר מזנק." fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 30H273V81H9" stroke="var(--muted)" stroke-width="4" opacity=".42"/>
      <g data-load>
        <path d="M9 30H273V81H9" stroke="var(--teal)" stroke-width="4"/>
        <path data-normal d="M9 30H273V81H9" stroke="#a6fff1" stroke-width="3" stroke-dasharray="3 19"/>
        <circle cx="273" cy="55" r="37" fill="#ffbc24" opacity=".18"/>
        <path d="M243 55h-7m74 0h-7m-52-21-6-6m50 48 6 6m-50-6-6 6m50-48 6-6" stroke="#e49812" stroke-width="3"/>
      </g>
      <g data-lamp stroke-width="2.6">
        <circle cx="273" cy="55" r="23"/>
        <path d="m257 39 32 32m0-32-32 32"/>
      </g>
      <g data-lead>
        <path d="M185 30V73" stroke="var(--blue)" stroke-width="5"/>
        <circle cx="185" cy="73" r="4" fill="#e6994a" stroke="#7d4715" stroke-width="1.5"/>
      </g>
      <circle cx="185" cy="81" r="4" fill="#e6994a" stroke="#7d4715" stroke-width="1.5"/>
      <g data-fault>
        <path d="M9 30H185V81H9" stroke="#bd5410" stroke-width="8"/>
        <path data-surge d="M9 30H185V81H9" stroke="#ffdb78" stroke-width="4" stroke-dasharray="5 10"/>
        <path d="m215 35-18 25h12l-5 18 24-30h-15z" fill="#ffd05b" stroke="#a3520c" stroke-width="1.8"/>
        <circle cx="185" cy="81" r="6" fill="#ffe08a" stroke="#bd5410" stroke-width="3"/>
      </g>
      <g stroke="#365372" stroke-width="2">
        <rect x="55" y="8" width="55" height="83" rx="7" fill="#b4c7db"/>
        <rect x="49" y="8" width="54" height="83" rx="7" fill="#fff"/>
        <path d="M50 27h52M50 73h52" stroke="#b4c7db"/>
        <circle cx="76" cy="17" r="4.5" fill="#dce9f7"/>
        <circle cx="76" cy="82" r="4.5" fill="#dce9f7"/>
        <path d="m74 19 4-4m-4 69 4-4"/>
        <rect x="59" y="33" width="34" height="34" rx="5" fill="#1b3858"/>
        <rect x="62" y="36" width="28" height="18" rx="3" fill="#20a898"/>
        <path d="M69 41h14m-14 5h14" stroke="#9ee1d7"/>
      </g>
    </svg>
    <div>זרם קצר מרבי<strong><bdi dir="ltr">${max} = 20.5 kA</bdi></strong></div>
    <div>כושר ניתוק<strong><bdi dir="ltr">${cu} = 15 kA</bdi></strong></div>
  </div>`;

// A single slow-motion sequence. Keep the final comparison visible until replay.
function playCircuit(panel) {
  const get = name => panel.querySelector('[data-' + name + ']');
  const load = get('load'), lamp = get('lamp');
  const normal = get('normal'), lead = get('lead');
  const fault = get('fault'), surge = get('surge');
  let phase = -1;
  animatePanel(panel, 7200, (elapsed, caption) => {
    const stage = elapsed < 2200 ? 0 : elapsed < 3500 ? 1 : elapsed < 5000 ? 2 : 3;
    const shorted = stage >= 2;
    if (phase !== stage) {
      phase = stage;
      caption(['הזרם עובר דרך הנורה', 'החוטים מתקרבים', 'נוצר קצר שעוקף את הנורה', 'זרם הקצר מזנק'][stage]);
      load.setAttribute('opacity', shorted ? 0 : 1);
      lamp.setAttribute('fill', shorted ? 'var(--surface)' : '#ffe89c');
      lamp.setAttribute('stroke', shorted ? 'var(--muted)' : '#98500c');
      fault.setAttribute('opacity', shorted ? 1 : 0);
    }
    const swing = Math.min(1, Math.max(0, (elapsed - 2200) / 1300));
    lead.setAttribute('transform', 'rotate(' + (62 * (1 - swing ** 2)) + ' 185 30)');
    // Pulsing tracers indicate the path, not a fixed direction of AC.
    const trace = shorted ? surge : normal;
    trace.setAttribute('stroke-dashoffset', Math.sin(elapsed / 430) * (shorted ? 48 : 16));
  });
}

// Only a running animation should resume after reading the question.
const panelPlayback = new WeakMap();
function animatePanel(panel, duration, render) {
  panel.insertAdjacentHTML('afterbegin', `<div class="fi-playback">
      <span data-scene></span>
      <button type="button" data-play></button>
    </div>`);
  const scene = panel.querySelector('[data-scene]'), button = panel.querySelector('[data-play]');
  let elapsed = 0, frame = 0, start = 0;
  function caption(text) {
    if (scene.textContent !== text) scene.textContent = text;
  }
  function tick(now) {
    if (!panel.isConnected) return;
    elapsed = Math.min(duration, now - start);
    render(elapsed, caption);
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else pause();
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    button.textContent = elapsed === duration ? 'שוב ↻' : 'המשך';
  }
  function play() {
    if (elapsed === duration) elapsed = 0;
    start = performance.now() - elapsed;
    button.textContent = 'עצירה';
    render(elapsed, caption);
    frame = requestAnimationFrame(tick);
  }
  button.onclick = () => frame ? pause() : play();
  panelPlayback.set(button, () => {
    if (!frame) return;
    pause();
    return play;
  });
  const skip = panel.querySelector('[data-skip]');
  if (skip) {
    scene.before(skip);
    skip.onclick = () => {
      elapsed = duration;
      pause();
      render(elapsed,caption);
    };
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elapsed = duration;
    render(elapsed, caption);
    pause();
    button.textContent = 'הפעלה';
  } else play();
  return () => { if (frame) pause(); };
}

const fraction = value => Math.min(1, Math.max(0, value));

// Highlight the two phrases on the original scan, in Hebrew reading order.
function playScan(scan) {
  const marks = scan.querySelectorAll('rect');
  animatePanel(scan, 6300, (time, caption) => {
    const phase = time < 2400 ? 0 : time < 4550 ? 1 : 2;
    caption(['מה מבקשים?', 'על איזה מפסק שואלים?', 'מחפשים כושר ניתוק למפסק הראשי'][phase]);
    marks.forEach((mark, i) => {
      const ratio = fraction((time - 350 - 2250 * i) / 1050);
      mark.setAttribute('transform', 'scale(' + ratio + ' 1)');
    });
  });
}

const supply = `
  <div class="fi-supply">
    <svg viewBox="0 0 320 82" fill="none" stroke-width="2.5" stroke="var(--blue)" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="הרשת מזינה שנאי שמוריד את המתח. הקצר בלוח המפעל אחרי השנאי.">
      <path d="M53 40H124M186 40H258" stroke="var(--border)" stroke-width="5"/>
      <path data-in d="M53 40H124" pathLength="1" stroke="var(--teal)" stroke-width="5" stroke-dasharray="1"/>
      <path data-out d="M186 40H258" pathLength="1" stroke="var(--teal)" stroke-width="5" stroke-dasharray="1"/>
      <g><path d="M21 68 39 10 57 68M26 50l25 16M52 50 28 66M22 24h34M14 40h50M33 25l14 15M45 25 31 40"/><path d="M15 68h48"/></g>
      <g data-coils>
        <circle cx="145" cy="40" r="21"/><circle cx="165" cy="40" r="21"/>
      </g>
      <rect x="258" y="12" width="45" height="57" rx="6" fill="var(--surface)"/>
      <path d="M267 22h27m-27 6h27m-27 30h27" stroke="var(--muted)"/>
      <g data-bolt>
        <circle cx="280" cy="42" r="27" fill="#ffcc57" opacity=".27" stroke="none"/>
        <path d="M285 20 265 46h13l-5 19 22-29h-14z" fill="#ffca47" stroke="#98500c"/>
      </g>
    </svg>
    <div class="fi-sides"><span>רשת<strong><bdi>33 kV</bdi></strong></span><span>שנאי</span><span>לוח המפעל<strong><bdi>400 V</bdi></strong></span></div>
  </div>`;

function playSupply(panel) {
  const input = panel.querySelector('[data-in]'), output = panel.querySelector('[data-out]');
  const coils = panel.querySelector('[data-coils]'), bolt = panel.querySelector('[data-bolt]');
  animatePanel(panel, 6700, (time, caption) => {
    caption(time < 1700 ? 'עוקבים מהמקור' : time < 3900 ? 'השנאי מוריד את המתח' : 'איפה התרחש הקצר?');
    input.setAttribute('stroke-dashoffset', 1 - fraction(time / 1550));
    coils.setAttribute('stroke', time >= 1600 ? 'var(--teal)' : 'var(--blue)');
    output.setAttribute('stroke-dashoffset', 1 - fraction((time - 2350) / 1450));
    bolt.setAttribute('opacity', fraction((time - 3900) / 420));
  });
}

// The fixed line is the prospective current. The bars are ratings at the same voltage.
function showRatings(options, item, current) {
  const ratings = item.options.map(label => parseFloat(label)).sort((a, b) => a - b);
  const panel = document.createElement('div');
  panel.className = 'fi-ratings';
  const limit = ratings.at(-1) * 1.05;
  panel.innerHTML = `<div class="fi-chart" dir="ltr">
    <span class="fi-limit" style="left:${100 * current / limit}%"><bdi>${current} kA</bdi></span>
    ${ratings.map(value => `<div class="fi-row">
      <bdi>${value} kA</bdi><span><i></i></span>
    </div>`).join('')}
  </div>`;
  options.before(panel);
  const bars = [...panel.querySelectorAll('i')];
  const chosen = parseFloat(item.options[item.correct]);
  animatePanel(panel, 6100, (time, caption) => {
    caption(time < 1700 ? 'הקו מסמן את זרם הקצר' : time < 3700 ? 'איזה דירוג עובר את הקו?' :
      ratings.length === 3 ? 'הדירוג הראשון שעובר את הקו' : 'הפעם 25 לא מספיק');
    bars.forEach((bar, i) => {
      const value = ratings[i];
      const progress = fraction((time - 700 - i * 950) / 1150);
      bar.style.width = 100 * value * progress / limit + '%';
      bar.style.background = value * progress <= current ? 'var(--muted)' : value === chosen ? 'var(--teal)' : 'var(--blue)';
    });
  });
}

const law = `
  <details>
    <summary>איפה זה כתוב בחוק?</summary>
    <p>בספר חוק ותקנות החשמל, עמ׳ 375, תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך, פרק ד׳, תקנה 9(ב).</p>
    <blockquote>״כושר ההפסקה של מבטח, יהיה <strong>גדול</strong> מזרם הקצר המרבי הצפוי לעבור דרכו״</blockquote>
    <p>״כושר הפסקה״ הוא כושר הניתוק של המפסק. בתרגיל אין הגנת גיבוי, לכן משווים כך</p>
    <p dir="ltr"><strong>${cu} &gt; ${max}</strong></p>
    <p>בהמשך התקנה מפורטים התנאים לחריג כשיש מבטח נוסף במעלה המעגל.</p>
    <a href="https://www.gov.il/BlobFolder/legalinfo/flammability_regulations/he/FlammabilityRegulations.pdf#page=6" target="_blank" rel="noopener noreferrer">לתקנה בפרסום הרשמי ↗</a>
  </details>`;

const questions = [
  {
    title: 'האם המפסק יכול לנתק את הקצר?',
    guide: 'start',
    body: '<p>כששני חוטים במתחים שונים נוגעים זה בזה, נוצר קצר. הזרם מזנק והמפסק צריך לעצור אותו.</p>' + circuit,
    options: ['כן', 'לא'],
    correct: 1,
    hint: 'איזה מספר גדול יותר, מה שצפוי לעבור במפסק או מה שהוא מסוגל לנתק?',
    responses: [
      'המפסק מיועד לנתק עד <bdi>15 kA</bdi>. כאן הזרם עלול להגיע ל־<bdi>20.5 kA</bdi>. כושר הניתוק שלו נמוך מדי.',
      `נכון. זרם הקצר המרבי ${max} גדול מכושר הניתוק ${cu} של המפסק.`
    ],
    more: `<details><summary>למה זה חשוב?</summary>
      <p>כשהמגעים במפסק נפרדים, הזרם עוד יכול לעבור באוויר ביניהם בקשת חשמלית. המפסק צריך לכבות את הקשת. אם הזרם גדול מכושר הניתוק שלו, הוא עלול להינזק והזרם עלול להמשיך לזרום.</p></details>`
  },
  {
    title: `מהו כושר הניתוק ${cu} הקטן ביותר שמתאים?`,
    compare: 20.5,
    nextLabel: 'נעבור לשאלת מה״ט',
    body: `<p>כל המפסקים מיועדים לאותו מתח. זרם הקצר המרבי הוא <strong><bdi dir="ltr">${max} = 20.5 kA</bdi></strong>.</p>`,
    options: ['15 kA', '25 kA', '36 kA'],
    correct: 1,
    hint: 'מתחילים בערך הקטן ומחפשים את הראשון שגדול מ־20.5.',
    responses: [
      '15 קטן מ־20.5. הדירוג הראשון שעובר את קו זרם הקצר הוא 25.',
      'נכון. גם <bdi>36 kA</bdi> מתאים, אבל <bdi>25 kA</bdi> הוא הדירוג הקטן ביותר שמספיק.',
      'גם 36 מספיק, אבל 25 הוא הדירוג הקטן ביותר שגדול מ־20.5.'
    ],
    more: law
  },
  {
    title: 'איזה זרם נצטרך לחשב?',
    guide: 'exam',
    body: `<p>מה״ט קיץ 2023, מועד א׳ · שאלה 1, סעיף א׳</p>
      <div class="fi-scan" hidden>
        <svg viewBox="774 1164 790 68" role="img" aria-label="סעיף א׳ מבקש את כושר הניתוק של המפסק הראשי במתקן">
          <image width="1702" height="1914"/>
          <g transform="translate(1452 0)" style="mix-blend-mode:multiply">
            <rect x="-200" y="1176" width="200" height="45" rx="7" fill="#ffe173"/>
          </g>
          <g transform="translate(1198 0)" style="mix-blend-mode:multiply">
            <rect x="-232" y="1176" width="232" height="45" rx="7" fill="#9ee8df"/>
          </g>
        </svg>
      </div>
      <p class="fi-fallback">בסעיף א׳ מבקשים את כושר הניתוק של המפסק הראשי.</p>`,
    options: [`זרם הקצר המרבי בלוח ${max}`, `זרם העבודה הממושך ${ib}`],
    correct: 0,
    hint: 'שימו לב למילים ״כושר הניתוק״. מתי המפסק צריך לעצור את הזרם הגדול ביותר?',
    responses: [
      `נכון. כדי לבחור את כושר הניתוק ${cu} מחשבים את זרם הקצר המרבי ${max}.`,
      `טבלת העומסים עוזרת למצוא את זרם העבודה ${ib}. כאן שואלים מה המפסק יוכל להפסיק בזמן תקלה.`
    ]
  },
  {
    title: `איזה מתח ${un} נציב בנוסחה?`,
    guide: 'voltage',
    body: `<p>השנאי מחבר בין שתי רמות מתח. המפסק הראשי נמצא בלוח של המפעל.</p>
      ${supply}`,
    options: ['33 kV', '400 V'],
    correct: 1,
    more: '<details class="fi-clue"><summary>איפה זה בשאלה?</summary><div><svg class="fi-excerpt fi-volts" role="img" aria-label="מתח המפעל בשאלה" viewBox="1386 381 296 65"><image width="1702" height="1914"/><rect x="1505" y="392" width="99" height="44" fill="#ffcf50" style="mix-blend-mode:multiply"/></svg></div></details>',
    hint: 'מאתרים את המפסק ובוחרים את המתח בצד שלו בשנאי.',
    responses: [
      'מתח הרשת הוא <bdi>33 kV</bdi> לפני השנאי. הקצר בלוח המפעל, בצד המתח הנמוך.',
      `נכון. הקצר בלוח המפעל, ולכן <bdi dir="ltr">${un} = 400 V</bdi>. גם את עכבות הרשת והשנאי מחשבים בצד הזה.`
    ]
  },
  // Resistance and reactance are two short animations within the same triangle step.
  ...['path','model','xs','zt','rt','xt','zk','ik'].map(lab => ({lab})),
  {
    title: `איזה כושר ניתוק ${cu} מתאים ללוח?`,
    body: `<p>בלוח המפעל <bdi dir="ltr">${un} = 400 V</bdi>. בסעיף א׳ קיבלנו את זרם הקצר המרבי</p>
      <div class="fi-number" dir="ltr">${max} = <bdi data-current></bdi></div>`,
    compare: 'bank',
    options: ['36 kA', '25 kA'],
    correct: 0,
    hint: 'השוו כל דירוג לזרם שקיבלתם בסעיף א׳. כושר הניתוק צריך להיות גדול ממנו.',
    responses: [
      'נכון. <bdi>36 kA</bdi> גדול מזרם הקצר המרבי. בסעיף ד׳ נחזור לזרם הקצר כדי לבדוק את פסי הצבירה.',
      'כאן זרם הקצר גדול מ־<bdi>25 kA</bdi>. רק הדירוג הגבוה מבין השניים עובר את הקו.'
    ],
    more: law
  },
];

// Each section has its own small progress indicator. A jump never depends
// on an answer from an earlier screen, including the optional practice.
const summer = [
  ['סעיף א׳','כושר ניתוק',questions],
  ['סעיף ב׳','סוללת קבלים',['row','sum','compensate','rating']],
  ['סעיף ג׳','העמסת השנאי',['loading']],
  ['סעיף ד׳','פסי צבירה ועמידות תרמית',['thermal']],
  ['סעיף ה׳','למה שני שנאים?',['backup']],
  ['סעיף ו׳','חלוקת העומס',['weights','share']]
].map(([name,title,items]) => ({name,title,items,source:'factory',start:`המשך ל${name} · ${title}`}));
const chapters = [
  ...summer,
  {name:'קיץ 2018', title:'קצר בנקודה K', items:['solo'], source:'network', start:'לנסות לבד · קיץ 2018'},
  {name:'קיץ 2018', title:'מ־K ל־L ולזרם ההלם ב־M', items:['lines','reflect','atM','shock'],
    source:'network', start:'ממשיכים לנקודה L'},
  {name:'קיץ 2018', title:'סעיף ד׳ · השוואת N ו־K ללא חישוב', items:['compareNK'],
    source:'network', start:'לסעיף ד׳ · השוואת N ו־K'},
  {name:'אביב 2023', title:'סעיף א׳ · קצר ב־A · מתי צריך שיקוף?', items:['sideA','generators','transformers','checkA','paths'],
    source:'station', start:'שיקוף עכבות · אביב 2023'},
  {name:'אביב 2023', title:'סעיף ב׳ · קצר ב־B · שיקוף לצד הגבוה', items:['sideB','convertB','pathsB'],
    source:'station', start:'סעיף ב׳ · קצר ב־B'},
  {name:'אביב 2023', title:'סעיף ג׳ · עמידות דינמית של BB2', items:['dynamic'],
    source:'station', start:'סעיף ג׳ · חזרה ל־A'}
];
const steps = chapters.flatMap(({items},chapter) => {
  const count = list => list.filter(item => item.lab !== 'xt').length;
  return items.map((item,i) => ({
    chapter, n:count(items.slice(0,i+1)), total:count(items),
    spec: typeof item === 'string' ? {lab:item} : item
  }));
});

export function openFaultIntro(root, launch, tex, questionLoads) {
  const exam = root.querySelector('[data-exam-question="2023-summer-a-1"]');
  const sources = {
    factory:exam,
    network:root.querySelector('[data-exam-question="2018-summer-a-1"]'),
    station:root.querySelector('[data-exam-question="2023-spring-a-3"]')
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'fault-intro';
  dialog.setAttribute('aria-labelledby', 'fi-title');
  dialog.innerHTML = `
    <div class="fi-top">
      ${questionButton}
      <label class="fi-jump"><span class="fi-count"></span> ▾
        <select aria-label="מעבר בין סעיפים">
          <optgroup label="קיץ 2023 · שאלה 1">
          ${chapters.map(({name,title},i) =>
            `${i===summer.length?'</optgroup><optgroup label="תרגול נוסף">':''}
             <option value="${i}">${name} · ${title}</option>`).join('')}
          </optgroup>
        </select>
      </label>
      <button type="button" data-close aria-label="סגירת התרגול">×</button>
    </div>
    <progress aria-label="התקדמות בסעיף"></progress>
    <div class="fi-step"></div>
    <div class="nt-dock fi-practice-nav">${stepNavigation}</div>`;
  const step = dialog.querySelector('.fi-step');
  const nav = dialog.querySelector('.fi-step-nav');
  const back = nav.querySelector('[data-back]');
  const next = nav.querySelector('.fi-next');
  const question = dialog.querySelector('[data-page]');
  const jump = dialog.querySelector('select');
  jump.onchange = () => show(steps.findIndex(s => s.chapter === Number(jump.value)));
  const solved = new Map();
  let current = 0;

  function show(index) {
    current = index;
    const {chapter,n,total,spec} = steps[index];
    const key = spec.lab;
    const solo = key === 'solo';
    const last = spec.compare === 'bank';
    const source = sources[chapters[chapter].source];
    question.onclick = () => {
      const viewer = openQuestion(dialog, source);
      if (!viewer) return;
      const resume = [...step.querySelectorAll('[data-play]')].map(b => panelPlayback.get(b)?.()).filter(Boolean);
      viewer.addEventListener('close', () => {
        if (dialog.open && current === index) resume.forEach(play => play());
      }, {once:true});
    };
    question.disabled = !source?.querySelector('.bank-page img');
    if (question.disabled && questionLoads?.has(source)) {
      questionLoads.get(source).then(() => {
        if (dialog.open && current === index) question.disabled = !source.querySelector('.bank-page img');
      });
    }
    const end = index === steps.length - 1;
    const newSection = !end && steps[index + 1].chapter !== chapter;
    const phase = key === 'rt' ? 'א׳' : key === 'xt' ? 'ב׳' : '';
    back.disabled = !index;
    // The final step uses an actual link in the forward slot. Restore the
    // button before a jump, retry or return, even while the data are loading.
    if (nav.lastElementChild !== next) nav.lastElementChild.replaceWith(next);
    next.disabled = true;
    next.textContent = 'לשלב הבא';
    jump.value = String(chapter);
    dialog.querySelector('.fi-count').textContent = chapters[chapter].name +
      (total > 1 ? ` · ${n}${phase} מתוך ${total}` : ' · מעבר');
    dialog.querySelector('progress').max = total;
    dialog.querySelector('progress').value = n;
    step.classList.remove('fi-solved');
    const work = solo ? readIndependent(source) : chapter ? readChapter(key,source) :
      (key || last) && readWork(exam);
    const item = key ? work && labTask(key,work,tex,pageLink) : spec;
    if (!item || (last && !work)) {
      // A direct link can open the player before the shared exam has loaded.
      // Only resume if the student is still waiting on this particular step.
      if (questionLoads?.has(source) && source.querySelector(':scope > [role="status"]')) {
        step.innerHTML = '<h2 id="fi-title" role="status">טוענים את נתוני השאלה…</h2>';
        const loading = step.firstElementChild;
        questionLoads.get(source).then(() => {
          if (dialog.open && loading.isConnected) show(index);
        });
        return;
      }
      step.innerHTML = '<h2 id="fi-title" tabindex="-1">נתוני השאלה עדיין לא זמינים</h2><p>אפשר לנסות שוב או להמשיך בשאלה המקורית.</p><button type="button" data-retry>ניסיון נוסף</button>';
      step.querySelector('[data-retry]').onclick = () => show(index);
      if (source) step.append(examLink(source));
      return;
    }
    const nextText = end ? 'לשאלה ולפתרון המלא' :
      newSection ? chapters[chapter+1].start :
      key === 'rt' ? 'להיגב השנאי' : item.nextLabel || 'הבנתי, ממשיכים';
    const controls = item.options ? `
      <div class="fi-options">${item.options.map(label => `<button type="button"><bdi>${label}</bdi></button>`).join('')}</div>
      <div class="fi-note" role="status"></div>
      <button type="button" class="fi-hint" aria-expanded="false">רמז קטן</button>` :
      solo ? `<div class="fi-tips" aria-live="polite"></div>
        <button type="button" class="fi-hint">רמז קטן</button>
        <button type="button" class="btn fi-watch" data-watch>צפייה בפתרון</button>` : '';
    step.innerHTML = `
      <h2 id="fi-title" tabindex="-1">${item.title}</h2>
      ${item.body}
      ${controls}
      ${item.guideHtml || formulaGuide(item, tex)}
      ${item.more || ''}
      ${work?.chapter && !item.more ? '<details class="fi-whole"><summary>לכל נתוני השאלה</summary><div data-full-scan></div></details>' : ''}
      <div class="fi-actions" ${item.options || solo ? 'hidden' : ''}>
        ${end ? '<button type="button" data-reset>לתרגל שוב</button>' : ''}
      </div>`;

    attachScans(step,source);
    const lab = step.querySelector('.fi-lab');
    const pauseLab = lab && playLab(lab, animatePanel);
    const full = step.querySelector('[data-full-scan]');
    if (full) {
      const page = source.querySelector('.bank-page img');
      if (page) {
        const scan = new Image();
        scan.src = page.src;
        scan.alt = source.closest('section').querySelector('h2').textContent;
        const zoom = document.createElement('button');
        zoom.type = 'button';
        zoom.textContent = 'הגדלה';
        zoom.onclick = () => {
          const large = full.classList.toggle('fi-zoom');
          zoom.textContent = large ? 'הקטנה' : 'הגדלה';
          full.scrollLeft = 0;
        };
        full.append(scan);
        full.before(zoom);
      } else full.closest('details').remove();
    }

    const panel = step.querySelector('.fi-circuit');
    if (panel) playCircuit(panel);
    const network = step.querySelector('.fi-supply');
    if (network) playSupply(network);
    let compare = item.compare;
    const scan = step.querySelector('.fi-scan');
    if (scan) {
      // Frame only part A on the original page. Keep the full scan in the bank.
      const page = exam.querySelector('.bank-page img');
      if (page?.getAttribute('width') === '1702' && page.getAttribute('height') === '1914') {
        const image = scan.querySelector('image');
        image.onload = () => {
          if (!scan.isConnected || !scan.hidden) return;
          playScan(scan);
          scan.hidden = false;
          scan.nextElementSibling.hidden = true;
        };
        image.setAttribute('href', page.src);
      }
    }
    if (last) {
      const part = exam.querySelector('.worked-part');
      compare = Number(work.ik);
      step.querySelector('[data-current]').textContent = work.ik + ' kA';
      // Reuse the bank's live substitution without leaving this question.
      const equation = [...part.querySelectorAll('.tex-block')]
        .find(el => el.querySelector('annotation')?.textContent.includes('I_{k,\\max}&='))
        ?.querySelector('.katex-display');
      const substitution = step.querySelector('[data-substitution]');
      if (equation) substitution.append(equation.cloneNode(true));
      else substitution.remove();
    }

    for (const more of step.querySelectorAll('details')) {
      const example = more.querySelector('.fi-lab');
      let pauseExample;
      more.ontoggle = () => {
        if (!more.open) { pauseExample?.(); return; }
        if (key === 'thermal') pauseLab?.();
        if (example && !pauseExample) pauseExample = playLab(example, animatePanel);
        more.scrollIntoView({block: 'nearest'});
      };
    }
    const actions = step.querySelector('.fi-actions');
    next.textContent = nextText;
    next.disabled = actions.hidden;
    const hint = step.querySelector('.fi-hint');
    if (item.options) {
      const options = step.querySelector('.fi-options');
      if (compare) showRatings(options, item, compare);
      const choices = [...options.querySelectorAll('button')];
      const note = step.querySelector('.fi-note');
      hint.onclick = () => {
        const reveal = hint.getAttribute('aria-expanded') !== 'true';
        hint.setAttribute('aria-expanded', String(reveal));
        hint.textContent = reveal ? 'סגירת הרמז' : 'רמז קטן';
        note.innerHTML = reveal ? item.hint : '';
        if (reveal) note.scrollIntoView({block:'nearest'});
      };
      function answer(choice) {
        const success = choice === item.correct;
        solved.set(index,choice);
        choices.forEach((button,i) => {
          button.classList.toggle('fi-selected',i === item.correct);
          button.disabled = true;
        });
        hint.hidden = true;
        const correct = `<strong>התשובה היא <bdi>${item.options[item.correct]}</bdi>.</strong> `;
        note.innerHTML = (success ? '' : correct) + item.responses[choice];
        step.classList.toggle('fi-solved',success);
        actions.hidden = false;
        next.disabled = false;
      }
      choices.forEach((button,i) => {
        button.onclick = () => {
          answer(i);
          note.scrollIntoView({block:'nearest'});
        };
      });
      if (solved.has(index)) answer(solved.get(index));
    } else if (solo) {
      const tips = step.querySelector('.fi-tips');
      const watch = step.querySelector('[data-watch]');
      let count = 0;
      hint.onclick = () => {
        tips.insertAdjacentHTML('beforeend',`<div>${item.hints[count++]}</div>`);
        hint.hidden = count === item.hints.length;
        hint.textContent = 'עוד רמז';
        watch.scrollIntoView({block:'nearest'});
      };
      watch.onclick = () => {
        tips.remove();
        hint.remove();
        watch.insertAdjacentHTML('afterend',item.solution);
        watch.remove();
        actions.hidden = false;
        next.disabled = false;
        const film = step.querySelector('.fi-lab');
        if (film) {
          step.querySelector('.fi-original .fi-newDiagram')?.remove();
          attachScans(film,source);
          playLab(film,animatePanel);
          film.querySelector('[data-play]').focus({preventScroll:true});
        }
        (film || actions).scrollIntoView({block:film ? 'start' : 'nearest'});
      };
    }

    if (end) {
      next.replaceWith(examLink(source,nextText));
      step.querySelector('[data-reset]').onclick = () => {
        solved.clear();
        show(0);
      };
    } else {
      next.onclick = () => show(index+1);
      if (chapter || newSection) actions.append(examLink(source,'לשאלה ולפתרון המלא','fi-other'));
    }
    dialog.scrollTop = 0;
    step.querySelector('h2').focus({preventScroll:true});
  }

  function examLink(host, text='לשאלה המלאה במה״ט', style='btn fi-next') {
    const link = document.createElement('a');
    link.className = style;
    link.href = '#/power-systems/8/' + host.closest('section').id;
    link.textContent = text;
    link.onclick = () => dialog.close();
    return link;
  }

  back.onclick = () => show(current - 1);
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  const closeOnNavigation = () => dialog.close();
  window.addEventListener('hashchange', closeOnNavigation);
  dialog.addEventListener('close', () => {
    window.removeEventListener('hashchange', closeOnNavigation);
    dialog.remove();
    if (launch.isConnected && !root.contains(document.activeElement)) launch.focus({preventScroll: true});
  }, {once: true});
  root.append(dialog);
  dialog.showModal();
  const target = launch.dataset.faultStep;
  show(target ? Math.max(0,steps.findIndex(s => s.spec.lab === target)) : 0);
}
