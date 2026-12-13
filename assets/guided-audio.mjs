// One continuous audio track contains the narration, thinking time and answers.
// The HTML player stays usable even if the cue sheet fails to load.
const shape = {
  phones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 4Q6 2 8 3L21 11Q23 12 21 13L8 21Q6 22 6 20Z"/>',
  pause:'<path stroke-width="4.8" d="M8 5v14M16 5v14"/>',
  next:'<path d="M19 5v14"/><path d="M5 5v14l10-7z" fill="currentColor"/>',
  jump:'<path d="M4 7a9.2 9.2 0 1 1-1.1 8M4 2v5h5"/>',
  list:'<path d="M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
const icon = (name,flip=false) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g${flip?' transform="translate(24,0) scale(-1,1)"':''}>${shape[name]}</g>${name==='jump'?'<text x="12" y="16" stroke="none" font-size="9" font-weight="bold" fill="currentColor" text-anchor="middle">10</text>':''}</svg>`;
const rates=[.75,.9,1,1.1,1.25,1.5,1.75,2];
const toggle = `<button type="button" class="ls-toggle" aria-label="הפעלה">${icon('play')}</button>`;
const button = (action,label,content) => `<button type="button" data-ls="${action}" aria-label="${label}" title="${label}">${content}</button>`;
export function clock(seconds) {
  const s=Math.max(0,Math.floor(seconds));
  return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0');
}

export function position(chapters,t) {
  const chapter=Math.max(0,chapters.findLastIndex(c=>c.cues[0][0]<=t+.001));
  const c=chapters[chapter];
  const line=Math.max(0,c.cues.findLastIndex(row=>row[0]<=t+.001));
  const remaining=line===c.question && t>=c.think ? Math.max(0,c.cues[c.question+1][0]-t) : 0;
  return {chapter,line,remaining};
}

const controls = `
  <div class="ls-head">
    <div><h2>${icon('phones')} הסבר קולי ותרגול</h2><div class="ls-sub muted small"></div></div>
    <select class="ls-rate" aria-label="מהירות השמעה" dir="ltr">${rates.map(r=>`<option value="${r}">${r}×</option>`).join('')}</select>
  </div>
  <label class="ls-picker">${icon('list')}<select aria-label="בחירת קטע להאזנה"></select>${icon('down')}</label>
  <div class="ls-times" dir="ltr"><span>0:00</span><input aria-label="מיקום בהקלטה" type="range" min="0" value="0" step="0.1"><span></span></div>
  <div class="ls-transport" dir="ltr">
    ${button('prev','לקטע הקודם',icon('next',true))}
    ${button('back','עשר שניות אחורה',icon('jump'))}
    ${toggle}
    ${button('ahead','עשר שניות קדימה',icon('jump',true))}
    ${button('next','לקטע הבא',icon('next'))}
  </div>
  <label class="ls-practice"><input type="checkbox"> לעצור אחרי כל שאלה עד שאענה</label>
  <div class="ls-message" role="status" hidden></div>
  <div class="ls-panel">
    <strong class="ls-mode"></strong>
    <div class="ls-caption"></div>
    <div class="ls-calculation" dir="ltr" hidden></div>
    <div class="ls-options" hidden>
      <button type="button" data-choice="0"></button><button type="button" data-choice="1"></button>
    </div>
    <div class="ls-wait" hidden><span></span>${button('reveal','דילוג להסבר','לשמיעת התשובה')}</div>
  </div>
  <div class="ls-actions">
    ${button('exam','האזנה לתרגול מה״ט','תרגול מה״ט')}
    <a class="ls-read"></a>
  </div>
  <details class="ls-script"><summary>תמלול והורדה</summary>
    <div class="ls-lines"></div>
    <a class="ls-file" download>הורדת השיעור להאזנה ללא אינטרנט</a>
    <p class="small muted">קריינות ממוחשבת ב־<a href="https://huggingface.co/notmax123/BlueV3-onnx" rel="noopener" target="_blank">BlueTTS</a> בשילוב שני קולות. נתוני הסגנון מבוססים על <a href="https://www.openslr.org/141/" rel="noopener" target="_blank">LibriTTS-R</a> (<bdi dir="ltr">Y. Koizumi et al., 2023</bdi>, קולות 1088 ו־6135), ברישיון <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener" target="_blank">CC BY 4.0</a>.</p>
  </details>`;
const el = (tag,cls) => Object.assign(document.createElement(tag),{className:cls});

export async function mountListening(panel, route='') {
  const response = await fetch(panel.dataset.listening,{cache:'no-cache'});
  if (!response.ok) throw new Error('Missing audio cues');
  const {title,chapters,duration} = await response.json();
  if (!panel.isConnected) return;
  const audio = panel.querySelector('audio');
  const key='listen.v1.'+new URL(audio.src).pathname;
  const put=(k,v)=>{ try { localStorage.setItem(key+k,String(v)); } catch {} };
  const get=k=>{ try { return Number(localStorage.getItem(key+k)); } catch { return 0; } };
  const sections=chapters.map(c=>document.getElementById(c.id));
  if (sections.some(s=>!s?.querySelector('h2'))) throw new Error('Missing lesson section');
  const exams=sections.findIndex(s=>s?.querySelector('[data-exam-question]'));
  const saved=get('.time');
  let pending=audio.paused && audio.currentTime===0 && saved>2 && saved<duration-1 ? saved : null;
  let active=-1, current=-1, picked=null, playing=null, dismissed=false, gone=false;
  let started=!!audio.currentTime || !audio.paused, lastSave=0;

  const ui=el('div','ls-main');
  ui.innerHTML=controls;
  const find=s=>ui.querySelector(s);
  find('.ls-sub').textContent=title+' · '+chapters.length+' קטעים עם שאלות';
  const select=find('.ls-picker select'), rate=find('.ls-rate'), range=find('input[type=range]');
  const practice=find('.ls-practice input');
  let stoppedAt=-1;
  const message=find('.ls-message'), mode=find('.ls-mode'), caption=find('.ls-caption');
  const calculation=find('.ls-calculation');
  const choices=find('.ls-options'), wait=find('.ls-wait'), lines=find('.ls-lines');
  const mini=el('div','ls-mini');
  mini.hidden=true;
  mini.innerHTML=toggle+button('show','חזרה לנגן','')+button('close','סגירת הנגן הקטן',icon('close'));
  const show=mini.querySelector('[data-ls=show]');
  const root=panel.closest('article');
  const jumpers=[];
  const events=new AbortController();
  const on=(target,name,fn)=>target.addEventListener(name,fn,{signal:events.signal});
  const now=()=>pending ?? audio.currentTime;
  const start=i=>chapters[i].cues[0][0];
  const scrollToPlayer=()=>{
    panel.scrollIntoView({block:'start'});
    find('.ls-toggle').focus({preventScroll:true});
  };
  function syncMini() {
    const box=panel.getBoundingClientRect();
    const edge=innerHeight-78;
    root.classList.toggle('ls-in-front',box.top<innerHeight && box.bottom>edge);
    mini.hidden=gone || dismissed || !started || audio.ended || (find('.ls-actions').getBoundingClientRect().bottom>65 && box.top<edge);
  }
  function warn(msg='') {
    message.textContent=msg;
    message.hidden=!msg;
  }
  function save() {
    if (started && pending===null) put('.time',audio.ended ? 0 : audio.currentTime);
  }
  function applyRate(value) {
    audio.defaultPlaybackRate=audio.playbackRate=value;
    rate.value=String(value);
  }
  function seek(t) {
    pending=Math.min(Math.max(0,t),duration);
    if (audio.readyState>=1) {
      audio.currentTime=pending;
      pending=null;
    }
    picked=null;
    started=true;
    update();
    save();
  }
  function play() {
    warn();
    started=true;
    dismissed=false;
    if (audio.error) { pending=now(); audio.load(); }
    audio.play().catch(error=>{
      if (!gone && error.name!=='AbortError') warn('השמע לא התחיל. נסו שוב או פתחו את התמלול וההורדה.');
    });
    update();
  }
  function playAt(t) { seek(t); play(); }
  function choose(i) {
    playAt(start(i));
    scrollToPlayer();
  }
  function chapterView(i) {
    active=i;
    current=-1;
    picked=null;
    select.value=String(i);
    const c=chapters[i];
    show.textContent=c.title;
    show.setAttribute('aria-label','חזרה לנגן · '+c.title);
    find('[data-ls=prev]').disabled=i===0;
    find('[data-ls=next]').disabled=i===chapters.length-1;
    const exam=!!sections[i].querySelector('[data-exam-question]');
    const read=find('.ls-read');
    read.href=(route ? route+'/' : '#')+c.id;
    read.textContent=exam ? 'לשאלה ולפתרון' : 'להסבר הכתוב';
    const examButton=find('[data-ls=exam]');
    examButton.hidden=exams===-1;
    examButton.textContent=exam?'חזרה להתחלה':'תרגול מה״ט';
    examButton.setAttribute('aria-label',exam?'האזנה מתחילת השיעור':'האזנה לתרגול מה״ט');
    for(const [j,b] of [...choices.children].entries()) b.textContent=c.choices[j];
    lines.replaceChildren(...c.cues.map(([t,text],j)=>{
      const b=el('button','ls-line');
      b.type='button';
      b.dataset.line=String(j);
      const time=el('bdi','');
      time.textContent=clock(t);
      b.append(time, document.createTextNode(text));
      return b;
    }));
  }
  function update() {
    if (gone) return;
    const t=now();
    const {chapter,line,remaining}=position(chapters,t);
    const c=chapters[chapter];
    if (active!==chapter) chapterView(chapter);
    if (line!==c.question || t<c.think) stoppedAt=-1;
    if (practice.checked && remaining && !audio.paused && stoppedAt!==chapter) {
      stoppedAt=chapter;
      audio.pause();
    }
    const running=!audio.paused;
    if (playing!==running) {
      playing=running;
      for (const button of [find('.ls-toggle'),mini.querySelector('.ls-toggle')]) {
        button.innerHTML=icon(playing?'pause':'play');
        button.setAttribute('aria-label',playing?'השהיה':'הפעלה');
        button.title=button.getAttribute('aria-label');
      }
      syncMini();
    }
    range.value=t;
    range.style.setProperty('--done',Math.min(100,t*100/duration)+'%');
    range.setAttribute('aria-valuetext',clock(t)+' מתוך '+clock(duration));
    find('.ls-times span').textContent=clock(t);
    if (current!==line) {
      current=line;
      const question=line===c.question, answer=line===c.question+1;
      if (!answer) picked=null;
      mode.textContent=question?'מה דעתכם?':answer?(picked===null?'התשובה':picked===c.correct?'נכון!':'התשובה הנכונה · '+c.choices[c.correct]):'';
      mode.className='ls-mode'+(answer && picked!==null && picked!==c.correct?' ls-correct':'');
      const [,spoken,visual]=c.cues[line];
      caption.textContent=spoken;
      // Reuse the rendered equation in the lesson, or show a numeric substitution.
      const equation=Number.isInteger(visual) ? sections[chapter].querySelectorAll('.tex-block')[visual] : null;
      calculation.replaceChildren();
      if (equation) calculation.append(...[...equation.childNodes].map(n=>n.cloneNode(true)));
      else if (typeof visual==='string') calculation.textContent=visual;
      calculation.hidden=!calculation.hasChildNodes();
      choices.hidden=!question;
      for (const [i,row] of [...lines.children].entries()) row.classList.toggle('is-current',i===line);
    }
    wait.hidden=line!==c.question;
    const hint=remaining && running ? 'התשובה בעוד '+Math.ceil(remaining/audio.playbackRate)+' שנ׳' :
      stoppedAt===chapter ? 'בחרו תשובה להמשך' : 'אפשר לבחור תשובה';
    const tip=wait.querySelector('span');
    if (tip.textContent!==hint) tip.textContent=hint;
    find('.ls-panel').hidden=!started && !pending && !t;
    if (audio.ended) {
      calculation.hidden=true;
      mode.textContent='סיימתם את ההאזנה';
      caption.textContent='עכשיו נסו לסמן את מסלולי הזרם בשאלה 3 לפני פתיחת הפתרון.';
      mini.hidden=true;
    }
    if (Math.abs(t-lastSave)>3) {lastSave=t;save();}
  }
  function click(event) {
    const b=event.target.closest('button');
    if (!b) return;
    if (b.classList.contains('ls-toggle')) {
      if (!audio.paused) audio.pause();
      else if (audio.ended || now()>=duration-.05) playAt(0);
      else {
        play();
        if (ui.contains(b) && panel.getBoundingClientRect().bottom>innerHeight-70) scrollToPlayer();
      }
      return;
    }
    if (b.dataset.line!==undefined) return playAt(chapters[active].cues[Number(b.dataset.line)][0]);
    if (b.dataset.choice!==undefined || b.dataset.ls==='reveal') {
      const c=chapters[active];
      const choice=b.dataset.choice;
      const answer=c.cues[c.question+1][0];
      seek(answer+.005);
      picked=choice===undefined?null:Number(choice);
      current=-1;
      play();
      return;
    }
    switch(b.dataset.ls) {
      case 'next':case 'prev': playAt(start(active+(b.dataset.ls==='next'?1:-1)));break;
      case 'back':seek(now()-10);break;
      case 'ahead':seek(Math.min(duration-.1,now()+10));break;
      case 'exam': choose(active>=exams?0:exams);break;
      case 'show':scrollToPlayer();break;
      case 'close':audio.pause();dismissed=true;syncMini();break;
    }
  }
  for(const [i,c] of chapters.entries()) {
    select.add(new Option((i+1)+' · '+c.title,String(i)));
    const b=el('button','ls-section');
    b.type='button';
    b.innerHTML=icon('phones')+'האזנה לקטע';
    b.setAttribute('aria-label','האזנה לקטע · '+c.title);
    b.addEventListener('click',()=>choose(i));
    sections[i].querySelector('h2').after(b);
    jumpers.push(b);
  }
  find('.ls-file').href=audio.src;
  find('.ls-times span:last-child').textContent=clock(duration);
  range.max=String(duration);
  applyRate(rates.includes(get('.speed'))?get('.speed'):1);
  on(practice,'change',()=>{stoppedAt=-1;update();});
  on(rate,'change',()=>{applyRate(Number(rate.value));put('.speed',audio.playbackRate);});
  on(select,'change',()=>choose(Number(select.value)));
  on(range,'input',()=>seek(Number(range.value)));
  on(find('.ls-read'),'click',()=>audio.pause());
  on(ui,'click',click);
  on(mini,'click',click);
  on(window,'scroll',syncMini);
  on(window,'resize',syncMini);
  on(window,'pagehide',save);
  on(audio,'loadedmetadata',()=>{if(pending!==null) seek(pending);});
  for(const name of ['timeupdate','play','playing','pause','seeked','ended']) on(audio,name,update);
  on(audio,'pause',()=>{save();if (!audio.error) warn();});
  on(audio,'ended',()=>put('.time',0));
  on(audio,'error',()=>warn('לא ניתן לטעון את ההקלטה. אפשר לנסות שוב או לקרוא את התמלול.'));
  on(audio,'playing',()=>warn());
  on(audio,'waiting',()=>{if (!audio.paused) warn('טוענים את השמע…');});
  if (pending!==null && audio.readyState>=1) seek(pending);
  update();
  panel.querySelector('h2').remove();
  audio.controls=false;
  panel.prepend(ui);
  root.append(mini);
  const resize=new ResizeObserver(syncMini);
  resize.observe(panel);
  syncMini();
  if (audio.error) warn('השמע לא נטען. אפשר לנסות שוב או לפתוח את התמלול.');
  return ()=>{
    gone=true;
    save();
    events.abort();
    resize.disconnect();
    root.classList.remove('ls-in-front');
    audio.pause();
    mini.remove();
    jumpers.forEach(b=>b.remove());
  };
}

if (typeof document!=='undefined' && document.body.classList.contains('seo-page')) {
  const panel=document.querySelector('[data-listening]');
  if (panel) mountListening(panel).catch(error=>console.warn('Native audio controls in use',error));
}
