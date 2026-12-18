import {diagram} from './spring21-figures.mjs';

// Seconds from the word timings. Formula indices refer to the single source in
// spring-b.json, before rendering. A negative delay is never needed when seeking.
const exam='שאלון 90624 · איור 4, עמ׳ 4';
const book=p=>'נוסחאון מה״ט · פברואר 2026 · עמ׳ '+p;
const tr=book('12–13'), line=book('13'), fault=book('11'), coils=book('3, 5'), motor='אומדן למנוע · ראו שלבים 5–6 בפתרון', peak='גרף 4 בשאלה · '+line;
export const scenes = [
  // start, section, heading, illustration, short explanation, source, [delay, formula]...
  [0,'א','כמה זרם מגיע לקצר?','fault','שתי פאזות נפגשות בפסי E. נבדוק בנפרד מה מגיע לפסים ומה עובר במפסק.',exam],
  [15.8,'א','עוקבים אחרי מסלול ההזנה','route','שני שנאים ושני קווים בדרך לקצר. נחשב את כולם בצד של 400 וולט.',exam],
  [31.7,'א','מה ידוע על הרשת?','base','אין נתון להספק הקצר של המקור. בתרגיל מזניחים את עכבת המקור ואת התנגדויות השנאים.',tr,[1,'X_s=0'],[6,'Z_{TR}\\approx jX_{TR}']],
  [43.8,'א','השנאי הראשון · TR1','tr1','מציבים את מתח היעד. השיקוף כבר כלול בחישוב, ולכן מבצעים אותו פעם אחת בלבד.',tr,[0,0],[6.7,2],[10.5,4]],
  [59.6,'א','השנאי השני · TR2','tr2','אותה נוסחה, הפעם עם מתח קצר של 6% והספק נקוב של מגה וולט־אמפר אחד.',tr,[0,0],[2,3],[4,5]],
  [69,'א','קו ראשון · 15 קילומטר','l1','כופלים את ההתנגדות ואת ההיגב באורך הקו. התוצאה עדיין בצד של 22 אלף וולט.',line,[0,6],[6.8,7]],
  [83.4,'א','מעבירים את כל הקו לצד 400 וולט','reflect','מתח היעד במונה. כופלים את כל המספר המרוכב בריבוע היחס.',line,[0,1],[3.5,8],[7,9]],
  [94.4,'א','קו שני · התנגדות לקילומטר','r','מחלקים באלף כדי להפוך מטרים לקילומטרים.',exam+' · '+line,[0,'r_0=0.15\\,\\Omega/\\mathrm{km}'],[4,11]],
  [105.4,'א','רגע, כאן היחידה השתנתה','x','ההיגב נתון לכל מאה מטר. בקו יש ארבעה קטעים כאלה.',exam+' · '+line,[0,'x_0=0.035\\,\\Omega/(100\\,\\mathrm m)'],[5.4,12],[9,13]],
  [118.5,'א','מחברים במחשבון במצב מרוכבים','z','מחברים את ארבע העכבות. שומרים את הסכום המלא במחשבון גם לסעיף ג׳.',tr,[0,14],[3.7,16],[6,19]],
  [129.3,'א','לזרם הקצר צריך את הגודל','z','עוברים לתצוגה פולארית או משתמשים בערך מוחלט במחשבון.',tr,[0,21],[2.4,22]],
  [135.5,'א','למה מחלקים בשתיים?','loop','בין שתי פאזות הזרם עובר הלוך וחזור. בכל דרך הוא פוגש את אותה עכבה.',fault,[0,15],[10,23]],
  [153,'א','לפני הקצר · המנוע צורך זרם','normal','המפסק סגור. החץ הכחול עובר מהרשת דרך המפסק למנוע.',exam],
  [159.7,'א','ברגע הקצר · כיוון הזרם מתהפך','feed','המנוע עדיין מסתובב ומחובר. החץ הירוק מראה את התרומה הקצרה שלו לתקלה.',motor],
  [168.8,'א','אחרי פתיחת המפסק','open','המסלול מהמנוע לפסים נקטע. הרשת עדיין יכולה להזין את הקצר.',exam],
  [176.3,'א','חוזרים לרגע שלפני הניתוק','feed','ממירים את ההספק המכני לוואט ואת הנצילות לשבר עשרוני.',exam,[3,26],[7,27]],
  [187.1,'א','מה הזרם הנקוב של המנוע?','normal','מחלקים גם בנצילות כדי לעבור מההספק המכני להספק החשמלי.',book('3, 6'),[0,25],[2.6,28],[5.8,29]],
  [196,'א','פי שישה הוא הנחה','normal','יחס ההתנעה לא נתון בבחינה. כאן משתמשים בקירוב שבפתרון.',motor,[0,30],[4,'m=6'],[7,32]],
  [206.7,'א','מזרם ההתנעה לעכבת המנוע','feed','העכבה המשוערת מאפשרת לחשב את התרומה לקצר בין שתי פאזות.',motor,[0,31],[2.4,33]],
  [213.2,'א','כמה המנוע מחזיר לפסים?','feed','שוב מחלקים בפעמיים העכבה, הפעם של המנוע.',fault+' · אומדן',[0,34],[2.1,36],[4.1,37]],
  [220,'א','שני מקורות מגיעים לפסי E','sum','בדרך כלל מחברים וקטורים. כאן מחברים גדלים בהנחת זוויות שוות. נשמור את הסכום לסעיף ג׳.',motor,[0,38],[5.6,40]],
  [231.5,'א','מה באמת עובר דרך SW1?','below','לבדיקת המפסק מזיזים את התקלה אל צד המנוע. רק תרומת הרשת חוצה את המפסק בכיוון הזה.',exam+' · בדיקת כושר ניתוק'],
  [243.7,'א','זרם מרבי מצד הרשת','below','לכושר הניתוק בודקים קצר תלת־פאזי מרבי עם מקדם 1.1 לפי שיטת הכיתה.',fault,[0,44],[4,45],[10,46]],
  [257.5,'א','משווים בין שני כיווני הזרם','breaker','הזרם המרבי דרך המפסק קובע. בוחרים כושר ניתוק מתאים למתח של 400 וולט.',fault+' · פתרון סעיף א׳',[0,49],[2.8,50],[6.8,47]],
  [271,'ב','איזה זרם עבר בשנאים?','back','עוקבים אחורה אחר מסלול הרשת. תרומת המנוע נשארת בצד המתח הנמוך.',exam,[10,23]],
  [285.8,'ב','יחס ליפופים בשנאי השני','ratio2','משמאל משולש, מימין כוכב. רק בצד הכוכב מחלקים את המתח הקווי בשורש שלוש.',coils,[1,51],[9,53]],
  [300.5,'ב','זרם בסליל המשולש','ratio2','המתח עולה והזרם קטן. נסמן את גודל הזרם בסליל באות הקטנה i.',coils,[0,52],[2.8,55]],
  [310,'ב','שני ענפים פעילים ואחד ללא זרם','delta','שני זרמים שווים והפוכים ביחס לכיווני הייחוס במשולש. בכל קודקוד מחשבים הפרש.',coils,[2,'(i_{AB},i_{BC},i_{CA})=(i,-i,0)']],
  [320.5,'ב','קודקוד A','a','מהזרם הראשון מחסרים אפס.',coils,[0,56],[1,'i-0=i']],
  [323.55,'ב','קודקוד B · למה כפול?','b','שני החצים נכנסים לקודקוד. מחסרים זרם חיובי מזרם שלילי.',coils,[0,57],[1.4,'-i-i=-2i']],
  [328.7,'ב','קודקוד C','c','חיסור של מספר שלילי הופך לחיבור.',coils,[0,58],[.8,'0-(-i)=i']],
  [331.8,'ב','יחס הגדלים הוא אחד, שניים, אחד','all','סימן מינוס מתאר כיוון. המיקום של הסליל עם הזרם הכפול תלוי בזוג הפאזות שנקצרו.',coils,[0,59]],
  [336.2,'ב','חוזרים לשנאי הראשון','ratio1','בצד הכוכב זרם הקו שווה לזרם הסליל. מחלקים כל זרם ביחס הליפופים של השנאי הראשון.',coils,[0,54],[8,60]],
  [348.4,'ב','שלושת סלילי הראשוני של TR1','coil','שני סלילים עם זרם קטן ואחד עם זרם כפול. בודקים את היחס לפני העיגול.',coils,[0,61],[3.4,62]],
  [363.5,'ג','מחפשים את השיא הרגעי','peak','זרם ההלם הוא ערך שיא. נשתמש בגרף השאלה כדי לעבור מהזרם היעיל לשיא.',peak,[1,64]],
  [368.4,'ג','חוזרים למספר המרוכב ששמרנו','z','מחלקים התנגדות בהיגב. היחס חסר יחידות, והוא קובע את המיקום בציר האופקי.',peak,[0,63],[3,65]],
  [377,'ג','קוראים את הגרף המקורי','graph','מתחילים מעט משמאל ל־0.4, עולים עד לעקומה ופונים שמאלה. הקריאה מקורבת.',peak,[0,'R_k/X_k\\approx0.3868'],[7,'K_{shok}\\approx1.31']],
  [388.9,'ג','זרם ההלם בפסים עם המנוע','peak','אומדן בהנחת זוויות שוות ומקדם הלם משותף. מקדם ההלם של המנוע אינו נתון.',peak,[0,68],[2.9,69],[6,70]],
  [403.8,'ג','ומה אם המנוע היה מנותק מראש?','open','במקרה הזה מציבים את תרומת הרשת בלבד. זה מסביר את ההבדל בין שני ערכי השיא.',peak,[0,66],[3.2,67]],
  [411.8,'ג','מי עובר בנקודה שבודקים?','feed','בפסים מצרפים את המנוע המחובר. בשנאים סופרים את הרשת. במפסק בודקים מה חוצה אותו.',exam,[0,40],[3,70]]
];

export const locate = t => Math.max(0,scenes.findLastIndex(([start])=>start<=t+.001));
const clock = s => Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const total=419.08;
const chapters=[[0,'א׳ · רשת'],[153,'א׳ · מנוע'],[231.5,'א׳ · מפסק'],[271,'ב׳ · סלילים'],[363.5,'ג׳ · הלם']];
const cut = x=> Math.min(1,Math.max(x,0));

export function mount(article, math, tex){
  const sheet=document.createElement('link');
  sheet.rel='stylesheet';
  sheet.href=new URL('./spring21-player.css',import.meta.url);
  document.head.append(sheet);
  const launch=document.createElement('button');
  launch.type='button';
  launch.className='fault-launch';
  launch.setAttribute('aria-haspopup','dialog');
  launch.innerHTML=`<svg class="fault-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4L20 12L6 20Z"/></svg>
    <span class="fault-invite"><strong>פתרון מונפש עם קריינות</strong><span>כל השאלה ב־7 דקות · רשת, מנוע, סלילים וזרם הלם</span></span>`;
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
      <div class="qscrub" dir="ltr"><time>0:00</time><input aria-label="מיקום בהסבר" type="range" min="0" step=".01" value="0" max="${total}"><time>6:59</time></div>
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
    find('.qpic').innerHTML=diagram(pic);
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
        const end=path.dataset.low==='1'?97:51;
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
    if(!player.src)player.src='audio/exams/2021-spring-b-4.m4a';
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
