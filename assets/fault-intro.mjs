// The first two questions use the class example. The last three refer to
// the scan and the worked answer already loaded in this lesson.
const circuit = `
  <div class="fi-circuit">
    <div class="fi-playback">
      <span data-scene></span>
      <button type="button" data-play></button>
    </div>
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
    <div>בקצר צפויים<strong><bdi>20.5 kA</bdi></strong></div>
    <div>המפסק מנתק עד<strong><bdi>15 kA</bdi></strong></div>
  </div>`;

// A single slow-motion sequence. Keep the final comparison visible until replay.
function playCircuit(panel) {
  const get = name => panel.querySelector('[data-' + name + ']');
  const scene = get('scene'), button = get('play'), load = get('load'), lamp = get('lamp');
  const normal = get('normal'), lead = get('lead');
  const fault = get('fault'), surge = get('surge');
  const duration = 7200;
  let elapsed = 0, frame = 0, start = 0, phase = -1;

  function draw() {
    const stage = elapsed < 2200 ? 0 : elapsed < 3500 ? 1 : elapsed < 5000 ? 2 : 3;
    const shorted = stage >= 2;
    if (phase !== stage) {
      phase = stage;
      scene.textContent = ['הזרם עובר דרך הנורה', 'החוטים מתקרבים', 'נוצר קצר שעוקף את הנורה', 'זרם הקצר מזנק'][stage];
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
  }
  function tick(now) {
    if (!panel.isConnected) return;
    elapsed = Math.min(duration, now - start);
    draw();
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
    draw();
    frame = requestAnimationFrame(tick);
  }
  button.onclick = () => frame ? pause() : play();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elapsed = duration;
    draw();
    pause();
    button.textContent = 'הפעלה';
  } else play();
}

const law = `
  <details>
    <summary>איפה זה כתוב בחוק?</summary>
    <p>בספר חוק ותקנות החשמל, עמ׳ 375, תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך, פרק ד׳, תקנה 9(ב).</p>
    <blockquote>״כושר ההפסקה של מבטח, יהיה <strong>גדול</strong> מזרם הקצר המרבי הצפוי לעבור דרכו״</blockquote>
    <p>״כושר הפסקה״ הוא כושר הניתוק של המפסק. בתרגיל אין הגנת גיבוי, לכן משווים כך</p>
    <p dir="ltr"><strong>I<sub>cu</sub> &gt; I<sub>k,max</sub></strong></p>
    <p>בהמשך התקנה מפורטים התנאים לחריג כשיש מבטח נוסף במעלה המעגל.</p>
    <a href="https://www.gov.il/BlobFolder/legalinfo/flammability_regulations/he/FlammabilityRegulations.pdf#page=6" target="_blank" rel="noopener noreferrer">לתקנה בפרסום הרשמי ↗</a>
  </details>`;

const questions = [
  {
    title: 'האם המפסק יכול לנתק את הקצר?',
    body: '<p>כששני חוטים במתחים שונים נוגעים זה בזה, נוצר קצר. הזרם מזנק והמפסק צריך לעצור אותו.</p>' + circuit,
    options: ['כן', 'לא'],
    correct: 1,
    hint: 'איזה מספר גדול יותר, מה שצפוי לעבור במפסק או מה שהוא מסוגל לנתק?',
    responses: [
      'המפסק מיועד לנתק עד <bdi>15 kA</bdi>. כאן הזרם עלול להגיע ל־<bdi>20.5 kA</bdi>. ננסה שוב?',
      'נכון. הזרם הצפוי גדול ממה שהמפסק מסוגל לנתק. ליכולת הזאת קוראים <strong>כושר ניתוק</strong>.'
    ],
    more: `<details><summary>למה זה חשוב?</summary>
      <p>כשהמגעים במפסק נפרדים, הזרם עוד יכול לעבור באוויר ביניהם בקשת חשמלית. המפסק צריך לכבות את הקשת. אם הזרם גדול מכושר הניתוק שלו, הוא עלול להינזק והזרם עלול להמשיך לזרום.</p></details>`
  },
  {
    title: 'מהו כושר הניתוק הקטן ביותר שמתאים?',
    nextLabel: 'נעבור לשאלת מה״ט',
    body: `<p>כל המפסקים כאן מיועדים לאותו מתח. זרם הקצר המרבי הצפוי הוא <strong><bdi>20.5 kA</bdi></strong>.</p>`,
    options: ['15 kA', '25 kA', '36 kA'],
    correct: 1,
    hint: 'מתחילים בערך הקטן ומחפשים את הראשון שגדול מ־20.5.',
    responses: [
      '15 קטן מ־20.5. חפשו דירוג גבוה מזרם הקצר.',
      'נכון. נבחר כושר ניתוק של <bdi>25 kA</bdi> כי זה הדירוג הקטן ביותר ברשימה שגדול מזרם הקצר.<br><bdi>25 kA &gt; 20.5 kA</bdi>',
      'גם 36 מספיק. יש ברשימה דירוג קטן יותר שעדיין גדול מ־20.5. איזה?'
    ],
    more: law
  },
  {
    title: 'איזה זרם נצטרך לחשב?',
    body: `<p>מה״ט קיץ 2023, מועד א׳ · שאלה 1, סעיף א׳</p>
      <div class="fi-scan" hidden>
        <svg viewBox="774 1164 790 68" role="img" aria-label="סעיף א׳ מבקש את כושר הניתוק של המפסק הראשי במתקן">
          <image width="1702" height="1914"/>
        </svg>
      </div>
      <p class="fi-fallback">בסעיף א׳ מבקשים את כושר הניתוק של המפסק הראשי.</p>`,
    options: ['זרם הקצר המרבי בלוח', 'זרם העבודה הרגיל של המפעל'],
    correct: 0,
    hint: 'שימו לב למילים ״כושר הניתוק״. מתי המפסק צריך לעצור את הזרם הגדול ביותר?',
    responses: [
      'נכון. המילים ״כושר הניתוק״ מכוונות לזרם הקצר המרבי שיעבור דרך המפסק.',
      'טבלת העומסים מתארת עבודה רגילה. כאן שואלים מה המפסק יוכל להפסיק בזמן תקלה.'
    ]
  },
  {
    title: 'באיזה מתח נחשב את הקצר בלוח?',
    body: `<p>השנאי מחבר בין שתי רמות מתח. המפסק הראשי נמצא בלוח של המפעל.</p>
      <div class="fi-voltage">
        <div>רשת<strong><bdi>33 kV</bdi></strong></div>
        <svg viewBox="0 0 112 50" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M0 25h28m56 0h28"/><circle cx="45" cy="25" r="17"/><circle cx="67" cy="25" r="17"/>
        </svg>
        <div>לוח המפעל<strong><bdi>400 V</bdi></strong></div>
      </div>`,
    options: ['33 kV', '400 V'],
    correct: 1,
    hint: 'מאתרים את המפסק ובוחרים את המתח בצד שלו בשנאי.',
    responses: [
      'זה מתח הרשת לפני השנאי. בדקו מה המתח בצד שמזין את לוח המפעל.',
      'נכון. הקצר בלוח של 400 וולט, ולכן גם את עכבות הרשת והשנאי מחשבים ביחס לצד הזה.'
    ]
  },
  {
    title: 'איזה כושר ניתוק מתאים ללוח?',
    body: `<p>לפי הפתרון לסעיף א׳, זה זרם הקצר המרבי בלוח של <bdi>400 V</bdi>.</p>
      <div class="fi-number"><bdi data-current></bdi></div>`,
    options: ['36 kA', '25 kA'],
    correct: 0,
    hint: 'השוו כל דירוג לזרם שקיבלתם בסעיף א׳. כושר הניתוק צריך להיות גדול ממנו.',
    responses: [
      'נכון. <bdi>36 kA</bdi> גדול מזרם הקצר המרבי. עכשיו נסו לפתור את סעיף א׳ מהתחלה. הפתרון המלא מחכה מתחת לשאלה.',
      '25 התאים לדוגמה בכיתה. במפעל הזה זרם הקצר גבוה יותר. נסו שוב לפי הנתון שמעל הכפתורים.'
    ],
    more: law
  }
];

export function openFaultIntro(root, launch) {
  const exam = root.querySelector('[data-exam-question="2023-summer-a-1"]');
  const dialog = document.createElement('dialog');
  dialog.className = 'fault-intro';
  dialog.setAttribute('aria-labelledby', 'fi-title');
  dialog.innerHTML = `
    <div class="fi-top">
      <button type="button" data-back>חזרה</button>
      <span class="fi-count"></span>
      <button type="button" data-close aria-label="סגירת התרגול">×</button>
    </div>
    <progress aria-label="התקדמות בתרגול" max="${questions.length}"></progress>
    <div class="fi-step"></div>`;
  const step = dialog.querySelector('.fi-step');
  const back = dialog.querySelector('[data-back]');
  const solved = new Set();
  let current = 0;

  function show(index) {
    current = index;
    const item = questions[index];
    const last = index === questions.length - 1;
    back.disabled = !index;
    dialog.querySelector('.fi-count').textContent = `זרמי קצר · ${index + 1} מתוך ${questions.length}`;
    dialog.querySelector('progress').value = index + 1;
    step.innerHTML = `
      <h2 id="fi-title" tabindex="-1">${item.title}</h2>
      ${item.body}
      <div class="fi-options">${item.options.map(label => `<button type="button"><bdi>${label}</bdi></button>`).join('')}</div>
      <button type="button" class="fi-hint" aria-expanded="false">רמז קטן</button>
      <div class="fi-note" role="status"></div>
      ${item.more || ''}
      <div class="fi-actions" hidden>
        <button type="button" class="btn fi-next">${last ? 'לשאלה המלאה במה״ט' : item.nextLabel || 'הבנתי, ממשיכים'}</button>
        ${last ? '<button type="button" data-reset>לתרגל שוב</button>' : ''}
      </div>`;

    const panel = step.querySelector('.fi-circuit');
    if (panel) playCircuit(panel);
    const scan = step.querySelector('.fi-scan');
    if (scan) {
      // Frame only part A on the original page. Keep the full scan in the bank.
      const page = exam.querySelector('.bank-page img');
      if (page?.getAttribute('width') === '1702' && page.getAttribute('height') === '1914') {
        const image = scan.querySelector('image');
        image.onload = () => {
          scan.hidden = false;
          scan.nextElementSibling.hidden = true;
        };
        image.setAttribute('href', page.src);
      }
    }
    if (last) {
      const part = exam.querySelector('.worked-part');
      const result = part?.querySelector('.worked-result .worked-answer-text bdi');
      const kiloamps = Number(result?.textContent.match(/^([\d.]+)\s*kA$/)?.[1]);
      if (!(kiloamps > 25 && kiloamps < 36)) {
        step.innerHTML = '<h2 id="fi-title">נמשיך בשאלה המקורית</h2><p>בסעיף א׳ חפשו את זרם הקצר המרבי והשוו אותו לכושר הניתוק.</p>';
        step.append(examLink());
        return;
      }
      step.querySelector('[data-current]').textContent = result.textContent;
      // Reuse the bank's live substitution without leaving this question.
      const equation = [...part.querySelectorAll('.tex-block')]
        .find(el => el.querySelector('annotation')?.textContent.includes('I_{k,\\max}&='))
        ?.querySelector('.katex-display');
      if (equation) {
        const calculation = document.createElement('details');
        calculation.innerHTML = '<summary>איך חישבו את הזרם?</summary>' +
          '<p>הרשת והשנאי מגבילים את הזרם. מחשבים את העכבה הכוללת שלהם בצד של הלוח ומציבים אותה במכנה. המקדם 1.1 מתאים לחישוב הזרם המרבי בתרגיל.</p>' +
          '<div class="tex-block"></div><p class="small muted">נוסחאון מה״ט, פברואר 2026 · עמ׳ 12 לעכבות ועמ׳ 11 לזרם הקצר המרבי.</p>';
        calculation.querySelector('.tex-block').append(equation.cloneNode(true));
        step.querySelector('.fi-actions').before(calculation);
      }
    }

    for (const more of step.querySelectorAll('details')) {
      more.ontoggle = () => {
        if (more.open) more.scrollIntoView({block: 'nearest'});
      };
    }
    const choices = [...step.querySelectorAll('.fi-options button')];
    const hint = step.querySelector('.fi-hint');
    const note = step.querySelector('.fi-note');
    const actions = step.querySelector('.fi-actions');
    hint.onclick = () => {
      const reveal = hint.getAttribute('aria-expanded') !== 'true';
      hint.setAttribute('aria-expanded', String(reveal));
      hint.textContent = reveal ? 'סגירת הרמז' : 'רמז קטן';
      note.innerHTML = reveal ? item.hint : '';
      if (reveal) note.scrollIntoView({block: 'nearest'});
    };
    function answer(choice) {
      const success = choice === item.correct;
      choices.forEach((button, i) => {
        button.classList.toggle('fi-selected', i === choice);
        button.disabled = success;
      });
      hint.hidden = success;
      hint.textContent = 'רמז קטן';
      hint.setAttribute('aria-expanded', 'false');
      note.innerHTML = item.responses[choice];
      step.classList.toggle('fi-solved', success);
      actions.hidden = !success;
      if (success) solved.add(index);
    }
    choices.forEach((button, i) => {
      button.onclick = () => {
        answer(i);
        const target = actions.hidden ? note : actions;
        target.scrollIntoView({ block: 'nearest' });
      };
    });
    step.classList.remove('fi-solved');
    if (solved.has(index)) answer(item.correct);
    const next = step.querySelector('.fi-next');
    if (last) {
      next.replaceWith(examLink());
      step.querySelector('[data-reset]').onclick = () => {
        solved.clear();
        show(0);
      };
    } else next.onclick = () => show(index + 1);
    dialog.scrollTop = 0;
    step.querySelector('h2').focus({preventScroll:true});
  }

  function examLink() {
    const link = document.createElement('a');
    link.className = 'btn fi-next';
    link.href = '#/power-systems/8/' + exam.closest('section').id;
    link.textContent = 'לשאלה המלאה במה״ט';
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
  show(0);
}
