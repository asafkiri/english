import {diagram} from './spring21-figures.mjs?v=map21';

// Seconds from the word timings. Formula indices refer to the single source in
// spring-b.json, before rendering. A negative delay is never needed when seeking.
export const scenes = [
  [0, "א", "קצר בין שתי פאזות בפסי E", "fault", "בסעיף א׳ מחשבים את זרם הרשת. רק בסעיף ג׳ נוסיף את זרם ההתנעה לאומדן ההלם.", "שאלון 90624 · איור 4, עמ׳ 4"],
  [13.41, "א", "מסלול ההזנה עד הקצר", "route", "שני שנאים ושני קווים. נחשב את כל העכבות בצד של 400 וולט.", "שאלון 90624 · איור 4, עמ׳ 4"],
  [27.52, "א", "מה ידוע על מקור ההזנה?", "source", "הספק הקצר של רשת ההזנה חסר. לכן אפשר להזניח את היגב המקור.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 12 · הזנה", [4.08, "X_s=0"]],
  [37, "א", "איך בוחרים נוסחה לשנאי?", "tr1", "אין נתון על החלק הפעיל. נחשב את גודל העכבה לפי מתח הקצר באחוזים ונייצג אותה כהיגב.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 12 · שנאי", [0, 0], [5.52, "Z_{TR}\\approx jX_{TR}"]],
  [49.12, "א", "השנאי הראשון · TR1", "tr1", "מציבים את מתח היעד. השיקוף כבר כלול בחישוב.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 12 · שנאי", [0.0, 2], [6.6, 4]],
  [64.52, "א", "השנאי השני · TR2", "tr2", "אותה נוסחה עם מתח קצר של 6% והספק של מגה וולט־אמפר אחד.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 12 · שנאי", [0.0, 0], [3.16, 3], [4.65, 5]],
  [73.12, "א", "קו ראשון · 15 קילומטר", "l1", "כופלים את שני הרכיבים באורך הקו. התוצאה עדיין בצד של 22 אלף וולט.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · קו הולכה", [0.0, 6], [3.88, 7]],
  [86.16, "א", "שיקוף הקו לצד 400 וולט", "reflect", "מתח היעד במונה. כופלים את כל המספר המרוכב בריבוע היחס.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · שיקוף עכבות", [0.0, 1], [3.72, 8], [10.12, 9]],
  [99.78, "א", "קו שני · התנגדות לקילומטר", "r", "ממירים מטרים לקילומטרים בחלוקה באלף.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · קו הולכה", [0.0, 10], [7.5, 11]],
  [112.12, "א", "עכשיו היחידה היא מאה מטר", "x", "ההיגב נתון לכל מאה מטר. בקו יש ארבעה קטעים כאלה.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · קו הולכה", [0.0, "x_0=0.035\\,\\Omega/(100\\,\\mathrm m)"], [6.36, 12], [10.04, 13]],
  [124.8, "א", "מחברים עכבות במצב מרוכבים", "z", "מחברים בטור ושומרים את שני הרכיבים לסעיף ג׳.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 12–13 · עכבות שנאים וקווים", [0.0, 14], [4.72, 16], [6.96, 19]],
  [135.12, "א", "לזרם הקצר צריך את הגודל", "z", "משתמשים בערך מוחלט ושומרים את התוצאה ללא עיגול.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 11 · עכבת מסלול הקצר", [0.0, 21], [2.96, 22]],
  [142.88, "א", "למה פעמיים העכבה?", "loop", "אותה עכבה בהלוך ובחזור, בשתי פאזות.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 11 · קצר דו־מופעי", [0.0, 15], [12.36, 23]],
  [162.4, "א", "איזה זרם עובר דרך SW1?", "below", "לבדיקת כושר הניתוק מדמיינים תקלה מיד אחרי המפסק, בצד המנוע. עוקבים אחר זרם הרשת בלבד.", "שאלון 90624 · איור 4, עמ׳ 4"],
  [174.2, "א", "זרם קצר תלת־מופעי מרבי", "below", "מכניסים את המקדם 1.1 במונה פעם אחת.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 11 · זרם קצר מקסימלי", [0.0, 24], [5.48, 25]],
  [185.7, "א", "מה צריך המפסק לנתק?", "breaker", "דרך המפסק עובר זרם הרשת. בוחרים לפי הזרם היעיל המרבי הצפוי דרכו.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 11 · זרם קצר מקסימלי", [0, 26]],
  [196.74, "א", "איפה מופיעה הדרישה?", "rule", "בספר חוק ותקנות החשמל פותחים בעמ׳ 375, בפרק ד׳. בתקנה 9(ב) חפשו את המילים ״כושר ההפסקה״.", "תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך · עמ׳ 375 · תקנה 9(ב)"],
  [206.06, "א", "כושר הפסקה הוא כושר ניתוק", "rule", "לפי הכלל בתקנה, כושר הניתוק חייב להיות גדול מזרם הקצר המרבי דרך המפסק. אין בשאלה נתונים לביסוס הגנת גיבוי.", "תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך · עמ׳ 375 · תקנה 9(ב)", [5.68, "I_{cu}>I_{K\\max}"], [8.46, "I_{cu}>1490.36\\,\\mathrm{A}"]],
  [222.5, "א", "תשובת סעיף א׳ · בחירת SW1", "choice", "מחלקים באלף. בוחרים מפסק שכושר הניתוק שלו במתח 400 וולט גדול מהערך שקיבלנו.", "תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך · עמ׳ 375 · תקנה 9(ב)", [2.6, "1490.36\\,\\mathrm{A}=1.49036\\,\\mathrm{kA}"], [4.96, "I_{cu}>I_{K\\max}"], [9.36, 27]],
  [241, "ב", "איזה זרם עבר בשנאים?", "back", "חוזרים לזרם הדו־מופעי של הרשת מסעיף א׳.", "שאלון 90624 · איור 4, עמ׳ 4", [7.12, 23]],
  [254.36, "ב", "הצד הנמוך של TR2 · כוכב", "ratio2", "מתח סליל בכוכב שווה למתח הקווי חלקי שורש שלוש.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3 · סעיף 1.1 · מתחים שלובים", [6.4, "U_{ph}=U_{line}/\\sqrt3"], [11.84, "U_{2,coil}=400/\\sqrt3"]],
  [271.44, "ב", "הצד הגבוה של TR2 · משולש", "ratio2", "כל סליל מחובר בין שני קווים ומקבל את מלוא המתח הקווי.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 5 · סעיף 1.3 · חיבור משולש", [4.28, "U_{1,coil}=22\\,000\\,\\mathrm V"]],
  [281.88, "ב", "יחס הליפופים של TR2", "ratio2", "מחלקים מתח סליל במתח סליל לפי ההגדרה של יחס ליפופים בשנאי אידיאלי.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3, 5 · כוכב ומשולש", [0.0, 28], [3.92, 30]],
  [292.12, "ב", "זרם בסליל המשולש", "ratio2", "המתח עולה והזרם קטן. נסמן את גודל הזרם בסליל באות הקטנה i.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3, 5 · כוכב ומשולש", [0.0, 29], [2.0, 32]],
  [303.56, "ב", "מזרמי הסלילים לזרמי הקו", "delta", "בכל קודקוד מחסרים את זרמי הענפים שנפגשים בו. שימו לב לכיוונים.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 5 · סעיף 1.3 · זרמי הקו במשולש", [7.52, "(i_{AB},i_{BC},i_{CA})=(i,-i,0)"]],
  [314.92, "ב", "קודקוד A", "a", "מהזרם הראשון מחסרים אפס.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 5 · סעיף 1.3 · זרמי הקו במשולש", [0.0, 33], [1.8, "i-0=i"]],
  [319.96, "ב", "קודקוד B · למה כפול?", "b", "שני החצים נכנסים לקודקוד. מחסרים זרם חיובי מזרם שלילי.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 5 · סעיף 1.3 · זרמי הקו במשולש", [0.0, 34], [3.12, "-i-i=-2i"]],
  [325.56, "ב", "קודקוד C", "c", "חיסור מספר שלילי הופך לחיבור.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 5 · סעיף 1.3 · זרמי הקו במשולש", [0.0, 35], [1.64, "0-(-i)=i"]],
  [329.8, "ב", "יחס הגדלים הוא אחד, שניים, אחד", "all", "המינוס מתאר כיוון. זהות הסליל בעל הזרם הכפול תלויה בזוג הפאזות שנקצרו.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 5 · סעיף 1.3 · זרמי הקו במשולש", [0.0, 36]],
  [336.6, "ב", "יחס הליפופים של TR1", "ratio1", "הראשוני מחובר במשולש והמשני בכוכב. את המתחים לוקחים מאיור 4.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3, 5 · כוכב ומשולש", [0.0, 28], [5.88, 31]],
  [350.28, "ב", "מזרם הקו לזרם הסליל", "ratio1", "בכוכב זרם הקו שווה לזרם הסליל. מחלקים ביחס הליפופים של השנאי הראשון.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3 · חיבור כוכב · זרמים", [0.0, 29], [5.24, 37]],
  [360.8, "ב", "שלושת סלילי הראשוני של TR1", "coil", "שני סלילים עם זרם קטן ואחד עם זרם כפול. בודקים את היחס לפני העיגול.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3, 5 · כוכב ומשולש", [0.0, 38], [5.08, 39]],
  [373, "ג", "זרם ההלם בפסי E", "peak", "מחפשים את השיא הרגעי. צריך למצוא את מקדם ההלם ואת סכום הזרמים.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · זרם הלם", [7.16, 53]],
  [385.48, "ג", "חוזרים לעכבה ששמרנו", "z", "מחלקים את ההתנגדות בהיגב. היחס חסר יחידות.", "גרף 4 בשאלון · הציר האופקי", [3.48, 40], [8.44, 41]],
  [397.28, "ג", "קוראים את הגרף המקורי", "graph", "מתחילים מעט משמאל ל־0.4, עולים עד לעקומה ופונים שמאלה. הקריאה מקורבת.", "שאלון 90624 · גרף 4, עמ׳ 4", [0.0, "R_k/X_k\\approx0.3868"], [6.52, "K_{shok}\\approx1.31"]],
  [407.48, "ג", "מתי מוסיפים את זרם ההתנעה?", "feed", "הנוסחה מתייחסת לקצר בהדקי המנוע. כאן מניחים מנוע שפעל, מפסק סגור וחיבור לפסים שעכבתו זניחה.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · מתחת לטבלת מקדם ההלם", [4.32, 50]],
  [425.28, "ג", "לפני הקצר", "normal", "המנוע מחובר וצורך זרם מהרשת.", "שאלון 90624 · איור 4, עמ׳ 4"],
  [428.68, "ג", "ברגע הקצר", "feed", "המנוע עדיין מסתובב ומחובר. החץ הירוק מראה זרם שחוזר לפסים.", "שאלון 90624 · איור 4, עמ׳ 4"],
  [433.56, "ג", "אחרי פתיחת המפסק", "open", "המסלול מהמנוע לפסים נקטע.", "שאלון 90624 · איור 4, עמ׳ 4"],
  [436.24, "ג", "מכוח סוס לוואט", "normal", "ממירים את ההספק המכני של המנוע לוואט ואת הנצילות לשבר עשרוני.", "נוסחאון מכונות חשמל והינע · מרץ 2025 · עמ׳ 20, סעיף 2.2", [4.68, 44], [10.48, 45]],
  [449.72, "ג", "זרם נקוב של המנוע", "normal", "מבודדים את הזרם בעזרת הנצילות.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 3, 6 · הספק ונצילות", [2.24, 43], [9.08, 46], [14.6, 47]],
  [467.72, "ג", "פי שישה הוא הנחה", "start", "יחס ההתנעה חסר בשאלה. בחרנו פי שישה לצורך האומדן בלבד.", "הנחת חישוב · מדריך ABB מס׳ 2, עמ׳ 15", [0.0, 48], [2.08, "m=6"], [8.64, 49]],
  [480.6, "ג", "מוסיפים את זרם ההתנעה פעם אחת", "sum", "מחברים את הזרם הדו־מופעי מסעיף א׳ ואת זרם ההתנעה המשוער.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · מתחת לטבלת מקדם ההלם", [0.0, 50], [2.38, 51], [6.84, 52]],
  [491.24, "ג", "זרם ההלם בפסים", "peak", "מציבים את הסכום לפני עיגול. מניחים מקדם הלם משותף לשתי התרומות.", "נוסחאון מה״ט · פברואר 2026 · עמ׳ 13 · זרם הלם", [0.0, 53], [3.36, 54], [8.4, 55]]
];
export const locate = t => Math.max(0,scenes.findLastIndex(([start])=>start<=t+.001));
const clock = s => Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
export const total=505.16;
const chapters=[[0, "א׳ · רשת"], [162.4, "א׳ · מפסק"], [241, "ב׳ · סלילים"], [373, "ג׳ · גרף"], [407.48, "ג׳ · מנוע"]];
const cut = x=> Math.min(1,Math.max(x,0));

export function mount(article, math, tex){
  const sheet=document.createElement('link');
  sheet.rel='stylesheet';
  sheet.href=new URL('./spring21-player.css?v=map21',import.meta.url);
  document.head.append(sheet);
  const launch=document.createElement('button');
  launch.type='button';
  launch.className='fault-launch';
  launch.setAttribute('aria-haspopup','dialog');
  launch.innerHTML=`<svg class="fault-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4L20 12L6 20Z"/></svg>
    <span class="fault-invite"><strong>פתרון מונפש עם קריינות</strong><span>כל הסעיפים · <bdi>${clock(total)}</bdi> דקות · הפניות לנוסחאון</span></span>`;
  article.querySelector('.bank-original').before(launch);
  const box=document.createElement('dialog');
  box.className='qfilm';
  box.setAttribute('aria-label','פתרון מונפש · אביב 2021 מועד ב׳ שאלה 4');
  box.innerHTML=`<div class="qframe">
    <header><button data-close aria-label="סגירה וחזרה לשאלה">✕</button>
      <strong>אביב 2021 ב׳ · שאלה 4</strong>
      <select data-speed aria-label="מהירות קריינות" dir="ltr">${[.75,.9,1,1.15,1.25,1.5,2].map(r=>`<option value="${r}" ${r===1?'selected':''}>${r}×</option>`).join('')}</select>
    </header>
    <nav aria-label="מעבר בין חלקי הפתרון">${chapters.map(([t,s])=>`<button data-chapter="${t}">${s}</button>`).join('')}</nav>
    <div class="qbody">
      <div class="qtitle"><span></span><h2></h2></div>
      <div class="qboard"><div class="qpic"></div><div class="qwork"><p></p><div class="qmath" dir="ltr"></div><small></small></div></div>
    </div>
    <footer>
      <div class="qscrub" dir="ltr"><time>0:00</time><input aria-label="מיקום בהסבר" type="range" min="0" step=".01" value="0" max="${total}"><time>${clock(total)}</time></div>
      <div class="qtransport">
        <button data-prev>הקודם</button><button data-again aria-label="חזרה לתחילת השלב">↻</button><button data-play>ניגון</button><button data-next>הבא</button>
      </div>
      <div class="qopts"><label><input type="checkbox"> עצירה בכל שלב</label><select data-jump aria-label="בחירת שלב">${scenes.map(([t,part,title],i)=>`<option value="${i}">${i+1}. ${part}׳ · ${title} (${clock(t)})</option>`).join('')}</select></div>
      <div data-error role="status"></div>
      <div class="qcredit">קריינות ממוחשבת · <bdi>ElevenLabs · elevenlabs.io</bdi></div>
    </footer></div>`;
  article.append(box);
  const find=s=>box.querySelector(s);
  const player=new Audio();
  player.preload='none';
  const play=find('[data-play]'), scrub=find('[type=range]'), jump=find('[data-jump]'), manual=find('[type=checkbox]');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let index=-1, frame=0, waiting=false, nodes=[], formulas=[], pending=null, closed=false;
  function fit(){
    for(const el of formulas){
      el.style.fontSize='';
      const k=el.querySelector('.katex-html')||el.firstElementChild;
      if(k && k.scrollWidth>el.clientWidth-6)el.style.fontSize=(el.clientWidth-7)/k.scrollWidth+'em';
    }
  }
  function draw(i){
    index=i;
    const [,part,title,pic,note,src,...steps]=scenes[i];
    find('.qtitle span').textContent=`סעיף ${part}׳ · שלב ${i+1} מתוך ${scenes.length}`;
    find('h2').textContent=title;
    find('.qpic').innerHTML=diagram(pic,part);
    find('.qwork p').textContent=note;
    find('.qwork small').textContent=src;
    find('.qmath').innerHTML=steps.map(([delay,key])=>{
      const formula=typeof key==='number'?math[key]:key;
      return `<div data-math="${delay}">${formula?tex(formula,true):'ראו פתרון מלא'}</div>`;
    }).join('');
    formulas=[...box.querySelectorAll('[data-math]')];
    nodes=[...box.querySelectorAll('[data-at],[data-flow],[data-runner]')];
    jump.value=i;
    const c=chapters.findLastIndex(([s])=>s<=scenes[i][0]);
    box.querySelectorAll('[data-chapter]').forEach((b,j)=>b.setAttribute('aria-current',String(c===j)));
    find('[data-prev]').disabled=i===0;
    find('[data-next]').disabled=i===scenes.length-1;
    find('.qbody').scrollTop=0;
    fit();
  }
  const updatePlay=()=>{play.textContent=waiting?'המשך':player.ended?'מהתחלה':player.paused?'ניגון':'עצירה'};
  function sync(){
    if(!box.open)return;
    let t=pending??player.currentTime, i=locate(t);
    if(!player.paused && manual.checked && index>=0 && i>index){
      player.pause();
      waiting=true;
      t=scenes[index+1][0]-.025;
      player.currentTime=t;
      i=index;
    }
    if(i!==index) draw(i);
    const local=t-scenes[i][0];
    for(const path of nodes){
      if(path.dataset.runner){
        const up=path.dataset.runner==='up';
        const end=51;
        const progress=(local%1.65)/1.65;
        path.style.visibility=reduce.matches||local<2.6?'hidden':'visible';
        path.setAttribute('transform',`translate(227 ${up?110-(110-end)*progress:50+59*progress})`);
      }else if(path.hasAttribute('data-at'))path.style.opacity=+(local>=Number(path.dataset.at));
      else{
        const age=local-Number(path.dataset.flow);
        const amount=reduce.matches?+(age>=0):cut(age/Number(path.dataset.time));
        path.style.strokeDashoffset=100-amount*100;
        path.style.visibility=amount>0?'visible':'hidden';
        // Reveal the arrowhead only after the line reaches its destination.
        path.style.markerEnd=amount<1?'none':'';
      }
    }
    for(const el of formulas){
      const age=local-Number(el.dataset.math);
      const x=reduce.matches?+(age>=0):cut(age/.42);
      el.style.opacity=x;
      el.style.transform=`translateY(${(1-x)*12}px)`;
      el.setAttribute('aria-hidden',String(age<0));
    }
    scrub.value=t;
    find('time').textContent=clock(t);
    updatePlay();
  }
  function tick(){
    cancelAnimationFrame(frame);
    sync();
    if(!player.paused && box.open)frame=requestAnimationFrame(tick);
  }
  function go(t){
    t=Math.min(total,Math.max(0,t));
    waiting=false;
    if(locate(t)!==index)index=-1;
    if(player.readyState){pending=null;player.currentTime=t;}
    else pending=t;
    sync();
  }
  function start(){
    if(!box.open)return;
    find('[data-error]').textContent='';
    if(player.error)player.load();
    player.play().catch(e=>{
      if(box.open && e.name!=='AbortError')find('[data-error]').textContent='השמע לא נטען. נסו שוב בניגון או עברו בין השלבים.';
      updatePlay();
    });
  }
  player.onloadedmetadata=()=>{
    if(pending!==null){player.currentTime=pending;pending=null;}
    sync();
  };
  player.onplay=tick;
  player.onpause=player.onended=player.ontimeupdate=sync;
  player.onerror=()=>{if(box.open)find('[data-error]').textContent='השמע לא זמין. אפשר לעבור בין השלבים.'};
  const toggle=()=>{
    if(!player.paused){player.pause();return}
    if(waiting)go(scenes[index+1][0]);
    else if(player.ended)go(0);
    start();
  };
  play.onclick=toggle;
  find('[data-prev]').onclick=()=>go(scenes[Math.max(0,index-1)][0]);
  find('[data-next]').onclick=()=>go(scenes[Math.min(scenes.length-1,index+1)][0]);
  find('[data-again]').onclick=()=>go(scenes[index][0]);
  find('[data-speed]').onchange=e=>{player.playbackRate=Number(e.target.value)};
  jump.onchange=()=>go(scenes[Number(jump.value)][0]);
  scrub.oninput=()=>go(Number(scrub.value));
  box.querySelectorAll('[data-chapter]').forEach(b=>b.onclick=()=>go(Number(b.dataset.chapter)));
  find('[data-close]').onclick=()=>box.close();
  box.onclose=()=>{player.pause();cancelAnimationFrame(frame);if(!closed)launch.focus({preventScroll:true})};
  const resize=new ResizeObserver(()=>{if(box.open)fit()});
  resize.observe(find('.qboard'));
  launch.onclick=()=>{
    box.showModal();
    if(!player.src)player.src='audio/exams/2021-spring-b-4.m4a?v=map21';
    if(player.ended)go(0);
    sync();fit();play.focus({preventScroll:true});
    if(!waiting)start();
  };
  return ()=>{
    closed=true;
    player.pause();
    cancelAnimationFrame(frame);
    resize.disconnect();
    if(box.open)box.close();
    player.removeAttribute('src');player.load();
    box.remove();launch.remove();sheet.remove();
  };
}
