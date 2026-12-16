import { questionButton, openQuestion, stepNavigation } from './private-question.mjs?v=3';
import { chapters, exercises, lessonRows, readParts } from './neutral-chapters.mjs?v=star1';
import { scanView, phasorView } from './neutral-scans.mjs?v=star1';
import { createNeutralScene, updateNeutralScene, finishNeutralScene } from './neutral-scenes.mjs?v=star1';

// Predictions are optional. The learner can always advance without answering.
const checks = {
  '1a':['מה קובע את שיטת ההגנה?', 'החיבורים באיור', 'ערך ההתנגדות', 0, 'חפשו גשר מתכתי בין האפס להארקת המתקן. ההתנגדות תשמש לבדיקת התנאי אחר כך.'],
  '1b':['באיזה מתח מתחילים?', 'מתח בין פאזות', 'מתח פאזה', 1, 'כל עומס מחובר בין פאזה לאפס. הנתון הראשי בשאלה מתייחס למתח בין שתי פאזות.'],
  '1c':['מה מצמידים בחישוב הספק?', 'את הזרם', 'את המתח', 0, 'בעמ׳ 4 הכוכבית מופיעה על הזרם בכל אחד משלושת האיברים.'],
  '1d':['אחרי הנתק ב־A, האפס שלם?', 'כן', 'לא', 0, 'A על הפאזה הראשונה. אפשר לעקוב מהקצה התחתון של Z₂ עד לשנאי בלי לעבור ב־A.'],
  '1e':['האם נתק לבדו מעיד על זליגה?', 'כן', 'לא', 1, 'גם בלי אפס זרם יכול לחזור דרך מופע אחר שעובר באותה טבעת.'],
  '2a':['כשהאפס מחובר, איזה מתח מקבל עומס אחד?', 'מתח בין פאזות', 'מתח פאזה', 1, 'ראו את S₁ מימין. צד אחד מחובר ל־L₁ והשני ל־N₂ שבאותו פוטנציאל כמו N₁.'],
  '2b':['מה בוודאות מתאפס כשיש נתק ב־A?', 'הזרם באפס', 'המתח על הנתק', 0, 'בנתק אין מסלול לזרם. הפרש הפוטנציאלים בין הקצוות יכול להיות שונה מאפס.'],
  '2c':['מה מתאר היעד בסעיף ג׳?', 'את הרשת כולה', 'רק את העומס הראשון', 0, 'מחשבים את מקדם ההספק לפי סך ההספקים של שלושת העומסים.'],
  '2d':['מה נשאר קבוע?', 'המתח על הקבל', 'הקיבול', 1, 'אלו אותם קבלים. במעבר למשולש כל אחד מהם מקבל מתח בין שתי פאזות.'],
  '2e':['מה מעיד על פיצוי יתר?', 'סימן Q', 'גודל הקוסינוס', 0, 'קוסינוס של זווית ושל הזווית הנגדית זהה. סימן Q הוא שמבחין ביניהן.'],
  '3a':['מה כדאי לשמור?', 'גודל בלבד', 'גודל וזווית', 1, 'הערך ייכנס בהמשך לחילוק מרוכב. צריך לשמור גם את הכיוון.'],
  '3b':['מקדם הספק קרוב ל־1 מוכיח איזון?', 'כן', 'לא', 1, 'הקיזוז של ההספקים התגובתיים שונה מביטול של וקטורי הזרם.'],
  '3c':['איפה רואים הארקת שיטה?', 'במקור משמאל', 'בפס מימין', 0, 'הארקת שיטה קשורה לנקודה פעילה במקור. הארקת הגופים היא עניין נפרד.'],
  '3d':['איזו נקודה נמצאת לפני הפחת?', 'B', 'A', 1, 'עקבו מהשנאי ימינה לאורך האפס. מגיעים ל־A לפני שעוברים בטבעת.'],
  '3e':['אחרי נתק ב־B, האם כוכב העומסים מגיע ל־C?', 'כן', 'לא', 1, 'מתחילים מצד העומסים. הנתק קוטע את הדרך ל־A ולכן גם אל C.']
};
const resume = new WeakMap();

export function openNeutralIntro(root, launch, tex, loads, setupDiagramViews) {
  return openGuidedLesson(root, launch, tex, loads, setupDiagramViews, {chapters, exercises, checks, lessonRows, className:'neutral-guide'});
}

// Keep the classroom keys for the scans, maths and diagrams. The question
// number printed on the exam is independent of its place in lesson 7.
export function openNeutralQuestion(article, launch, tex, setupDiagramViews) {
  const id=article.dataset.examQuestion;
  const exercise=exercises.find(ex=>ex.id===id);
  if (!article.isConnected || !exercise) return;
  return openGuidedLesson(article,launch,tex,new Map(),setupDiagramViews,{
    exercises:[exercise], chapters:chapters.filter(c=>c.id===id).map(c=>({...c,nextLabel:'לסעיף '+c.letter+'׳'})),
    questionNumber:id.split('-').at(-1), checks, lessonRows, className:'neutral-guide'
  });
}

// Both lessons use the same explicit navigation and recovery after opening a solution.
// The optional visual renderer owns only the current illustration, never navigation.
export function openGuidedLesson(root, launch, tex, loads, setupDiagramViews, guide) {
  const { chapters, exercises, checks, lessonRows, renderVisual } = guide;
  const prefix = c => c.prefix ?? ('סעיף '+c.letter+'׳');
  const dialog = document.createElement('dialog');
  dialog.className = 'fault-intro nt-player'+(guide.className?' '+guide.className:'');
  dialog.setAttribute('aria-labelledby','nt-title');
  dialog.innerHTML = `
    <div class="fi-top">
      ${questionButton}
      <label class="fi-jump"><span class="fi-count"></span> ▾
        <select aria-label="מעבר בין תרגילים וסעיפים">${exercises.map((ex,i)=>`
          <optgroup label="${guide.questionNumber ? ex.name : 'תרגיל '+(ex.number ?? i+1)+' · '+ex.name}">${chapters.filter(c=>c.id===ex.id).map(c=>
            `<option value="${c.key}">${prefix(c)} · ${c.title}</option>`).join('')}</optgroup>`).join('')}
        </select>
      </label>
      <button type="button" data-close aria-label="סגירת השיעור הפרטי">×</button>
    </div>
    <progress aria-label="התקדמות בסעיף"></progress>
    <div class="fi-step">
      <div class="nt-caption small muted"></div>
      <h2 tabindex="-1" id="nt-title"></h2>
      <p class="nt-goal"></p>
      <div class="nt-tools">
        <button type="button" data-zoom aria-pressed="false">הגדלה</button>
        <button type="button" data-answer>פתרון מלא</button>
      </div>
      <div class="nt-rows" aria-live="polite" aria-relevant="additions"></div>
      <p class="nt-ref small muted"></p>
    </div>
    <div class="nt-dock">
      <div class="nt-playing">
        <span class="nt-index"></span>
        <button type="button" data-motion aria-pressed="false">עצירת המחשה</button>
        <button type="button" data-replay>מהתחלה ↻</button>
      </div>
      ${stepNavigation}
    </div>`;
  const get = selector=>dialog.querySelector(selector);
  const jump=get('select'), back=get('[data-back]'), next=get('.fi-next');
  const area=get('.nt-rows'), ref=get('.nt-ref'), zoom=get('[data-zoom]');
  const scan=document.createElement('div');
  scan.className='nt-scan';
  const scene=renderVisual?document.createElement('div'):createNeutralScene();
  const motion=get('[data-motion]');
  let stopped=false;
  if(motion) {
    if (renderVisual) scene.className='en-visual';
    motion.onclick=()=>{
      stopped=!stopped;
      dialog.classList.toggle('en-stopped',stopped);
      motion.textContent=stopped?'הפעלת המחשה':'עצירת המחשה';
      motion.setAttribute('aria-pressed',String(stopped));
      if(renderVisual && !stopped) draw(true);
    };
  }
  const source=document.createElement('details');
  source.className='nt-source';
  source.innerHTML='<summary>הנתונים בשאלת המקור</summary>';
  source.addEventListener('toggle',()=>{if(source.open) pause();});
  let index, position, rows, host, part, parts, image, token=0;
  function pause() {
    if(renderVisual) {
      for(const animation of scene.getAnimations({subtree:true})) {
        if(Number.isFinite(animation.effect?.getTiming().iterations)) animation.finish();
        else animation.pause();
      }
    } else finishNeutralScene(scene);
    scan.getAnimations({subtree:true}).forEach(animation=>animation.finish());
  }
  function check(prompt) {
    // Regular checkpoints use two short choices. A bank question can also
    // supply its own list of answers and feedback for each one.
    const full=!Array.isArray(prompt);
    const {question,options,correct,feedback}=full?prompt:{
      question:prompt[0],options:prompt.slice(1,3),correct:prompt[3],feedback:[prompt[4],prompt[4]]
    };
    const panel=document.createElement('div');
    panel.className='nt-check';
    panel.innerHTML=`<strong>${question}</strong><div class="fi-options">
      ${options.map(()=>'<button type="button"></button>').join('')}</div>
      <div class="fi-note" role="status"></div>`;
    const buttons=[...panel.querySelectorAll('button')];
    if(full)panel.classList.add('nt-bank-check');
    buttons.forEach((btn,i)=>{
      if(full) {
        const n=document.createElement('span'),label=document.createElement('bdi');
        n.textContent=i+1;
        label.textContent=options[i];
        btn.append(n,label);
      } else btn.innerHTML=options[i];
    });
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      pause();
      buttons.forEach((b,k)=>{b.disabled=true;b.classList.toggle('fi-selected',k===correct);});
      panel.classList.toggle('fi-solved',i===correct);
      const note=panel.querySelector('.fi-note');
      if(full&&i!==correct)btn.classList.add('nt-missed');
      note.textContent=(i===correct?'נכון. ':full?'התשובה המתאימה היא '+(correct+1)+'. ':'')+feedback[i];
      reveal(full?note:panel);
    });
    return panel;
  }
  function reveal(el) {
    const box=el.getBoundingClientRect();
    const bottom=get('.nt-dock').getBoundingClientRect().top;
    const top=get('.fi-top').getBoundingClientRect().bottom + get('.nt-tools').offsetHeight;
    if (renderVisual && (box.height>bottom-top-16 || box.top<top)) {
      dialog.scrollTop+=box.top-top-6;
      return;
    }
    if (box.bottom>bottom || box.top<top) dialog.scrollTop+=Math.min(box.top-top-8,box.bottom-bottom+12);
  }
  function draw(animate=false) {
    const current=chapters[index];
    const last=position===rows.length-1;
    const end=index===chapters.length-1;
    const item=area.children[position];
    const progress=get('progress');
    progress.max=rows.length;
    progress.value=position+1;
    get('.nt-index').textContent=`שלב ${position+1} מתוך ${rows.length}`;
    back.disabled=!position && !index;
    next.textContent=!last?'לשלב הבא':end?'לסיום השיעור':chapters[index+1].number!==current.number?
      'לתרגיל '+(current.number+1)+' · '+prefix(chapters[index+1]):
      chapters[index+1].nextLabel || 'ל'+prefix(chapters[index+1])+' · '+chapters[index+1].title;
    for (const card of area.children) card.classList.toggle('nt-active',card===item);
    source.remove();
    if (renderVisual) {
      scene.replaceChildren();
      item.querySelector('.nt-label').after(scene);
      if (rows[position].view) renderVisual(scene,rows[position],{image,parts,chapter:current,animate:animate&&!stopped,root,setupDiagramViews});
      // Keep the reading prompt in sight when a tall source figure fills a phone.
      if (scene.querySelector('.nt-shared-figure')) item.querySelector(':scope > p').after(scene);
    } else if (rows[position].scene) {
      item.prepend(scene);
      updateNeutralScene(scene,rows[position].scene,{animate:animate&&!stopped});
    } else {
      scene.remove();
    }
    if (renderVisual || rows[position].vector) {
      scan.remove();
    } else if (image) {
      scan.innerHTML=scanView(image,current.key,position,rows[position].focus);
      scan.dataset.animate=String(animate&&!stopped);
      if (rows[position].scene || item.querySelector('.nt-shared-figure')) {
        source.append(scan);
        item.append(source);
      } else item.prepend(scan);
    }
    if (position===0) dialog.scrollTop=0;
    else reveal(item);
    resume.set(root,{index,position});
  }
  function sharedDiagram(card,key) {
    if (!['2b','2e'].includes(key) || !setupDiagramViews) return;
    const original=part.node.querySelector('figure[data-study-view]');
    if (!original) return;
    // Reuse the shared answer's graphic and controls, not a second copy of
    // its numerical content. Selecting a view settles the current animation.
    const figure=original.cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView=key==='2b'?'v1':'v2';
    setupDiagramViews(figure);
    figure.addEventListener('click',pause);
    if (key==='2e') card.prepend(figure);
    else {
      const more=document.createElement('details');
      more.className='nt-supplement';
      more.innerHTML='<summary>השלמה · איך משתנים מתחי שלושת העומסים?</summary><p>סעיף ב׳ מסתיים במתח הכוכב. כאן אפשר לראות את השפעתו על כל ענף.</p>';
      more.append(figure);
      more.addEventListener('toggle',()=>{if(more.open) pause();});
      card.append(more);
    }
  }
  function append(i) {
    const {label,note,math}=rows[i];
    const card=document.createElement('div');
    card.className='nt-row';
    card.innerHTML=`<strong class="nt-label">${label}</strong><p>${note}</p>${math.map(eq=>
      `<div class="nt-equation" dir="ltr">${tex(eq,true)}</div>`).join('')}`;
    if (rows[i].vector) {
      const figure=phasorView(rows[i].vector);
      figure.addEventListener('click',pause);
      card.prepend(figure);
    }
    if(rows[i].more) card.insertAdjacentHTML('beforeend',rows[i].more);
    if(rows[i].source) {
      const citation=document.createElement('small');
      citation.className='en-ref';
      citation.textContent=rows[i].source;
      card.append(citation);
    }
    const prompt=rows[i].check || (i===0 && rows.length>1 && checks[chapters[index].key]);
    if (prompt) card.append(check(prompt));
    if (i===rows.length-1 && rows[i].result) {
      const result=document.createElement('div');
      result.className='nt-result';
      result.innerHTML='<strong>'+rows[i].result+'</strong>';
      card.append(result);
    } else if (i===rows.length-1 && part.answer && !chapters[index].theory) {
      const result=document.createElement('div');
      result.className='nt-result';
      const key=chapters[index].letter;
      result.innerHTML='<strong>תשובה לסעיף '+key+(/^\d/.test(key)?'':'׳')+'</strong>';
      const value=part.answer.cloneNode(true);
      // Number-source buttons contain the actual digits. Keep their text
      // without copying interactive controls out of the shared answer.
      value.querySelectorAll('.origin-number').forEach(n=>n.replaceWith(n.textContent));
      value.querySelectorAll('button,details,.concept-card,.number-source').forEach(n=>n.remove());
      result.append(value);
      card.append(result);
      if (chapters[index].key==='3e') {
        const more=document.createElement('a');
        more.href='#/power-systems/7/neutral-cut-demo';
        more.textContent='להשוואה בין נתק ב־B לנתק ב־X';
        more.onclick=()=>dialog.close();
        const supplement=document.createElement('details');
        supplement.innerHTML='<summary>השלמה מעבר לשאלה · מה משתנה בנתק לפני האיפוס?</summary><p>בנקודה X שנוספה להמחשה עדיין אפשר להגיע מהכוכב דרך A אל C. רק בתרחיש הזה יש במכנה גם ענף דרך האדמה. התשובה למבחן נקבעת לפי B.</p>';
        supplement.append(more);
        card.append(supplement);
      }
    }
    if (!renderVisual && i===rows.length-1) sharedDiagram(card,chapters[index].key);
    guide.prepareRow?.(card,rows[i],chapters[index],parts,setupDiagramViews);
    area.append(card);
  }
  function advance() {
    if (position+1>=rows.length) return;
    append(++position);
    draw(true);
  }
  async function show(i,at=0) {
    pause();
    const version=++token;
    index=i;
    const chapter=chapters[i];
    jump.value=chapter.key;
    const title=guide.questionNumber?'שאלה '+guide.questionNumber:'תרגיל '+chapter.number;
    get('.fi-count').textContent=title+' · '+prefix(chapter);
    get('#nt-title').textContent=chapter.title;
    get('.nt-caption').textContent=chapter.caption || (chapter.theory?'מהכיתה · הכנה לתרגיל ההשלמה':chapter.name+(guide.questionNumber?' · שאלון 90624':''));
    get('.nt-goal').textContent=chapter.letter==='א'&&!chapter.theory?chapter.goal:'';
    area.textContent='טוען את השאלה והפתרון…';
    ref.textContent='';
    get('.nt-dock').hidden=true;
    for (const b of [get('[data-page]'),get('[data-answer]'),back]) b.disabled=true;
    dialog.scrollTop=0;
    host=root.dataset.examQuestion===chapter.id ? root : root.querySelector(`[data-exam-question="${chapter.id}"]`);
    await loads.get(host);
    if (!dialog.open || version!==token) return;
    parts=readParts(host);
    part=chapter.theory?{node:root.querySelector(chapter.theory)}:parts[chapter.letter];
    image=chapter.pageIndex==null?host.querySelector('.bank-page img'):host.querySelectorAll('.bank-page img')[chapter.pageIndex];
    get('[data-page]').disabled=!image;
    if(renderVisual) get('[data-answer]').textContent=chapter.theory?'לסיכום המלא':'פתרון מלא';
    get('[data-answer]').disabled=!part;
    if (!part) {
      area.innerHTML='<p>השאלה לא נטענה. אפשר לנסות שוב או לעבור לסעיף אחר בתפריט.</p><button type="button">לנסות שוב</button>';
      area.querySelector('button').onclick=async()=>{
        const retry=host.querySelector('.error + button');
        if (retry) await retry.onclick();
        if (version===token && dialog.open) show(i,at);
      };
      return;
    }
    try {
      const guide=lessonRows(chapter,parts,host,root);
      rows=guide.rows;
      if (renderVisual || !rows.every(row=>row.source)) ref.textContent=guide.reference;
    } catch (error) {
      console.warn('Changed worked answer',chapter.key,error);
      rows=[{label:chapter.title, note:'מבנה הפתרון השתנה. לחצו על ״פתרון מלא״ כדי לראות את דרך החישוב העדכנית.',math:[]}];
    }
    area.replaceChildren();
    position=Math.min(at,rows.length-1);
    for (let j=0;j<=position;j++) append(j);
    get('.nt-dock').hidden=false;
    get('#nt-title').focus({preventScroll:true});
    // Reading and answering have no time limit. Animate only this visual;
    // the next explanatory step always requires the learner's Next click.
    draw(!at);
  }
  back.onclick=()=>{
    pause();
    if (!position) {if(index) show(index-1,Infinity); return;}
    area.lastElementChild.remove();
    position--;
    draw();
  };
  jump.onchange=()=>show(chapters.findIndex(c=>c.key===jump.value));
  get('[data-replay]').onclick=()=>show(index);
  next.onclick=()=>{
    pause();
    if (position<rows.length-1) advance();
    else if (index<chapters.length-1) show(index+1);
    else {resume.delete(root);dialog.close();}
  };
  get('[data-page]').onclick=()=>openQuestion(dialog,host);
  zoom.onclick=()=>{
    pause();
    const large=dialog.classList.toggle('nt-large');
    zoom.setAttribute('aria-pressed',String(large));
    zoom.textContent=large?'הקטנה':'הגדלה';
    reveal(area.lastElementChild);
  };
  get('[data-answer]').onclick=()=>{
    const answer=host.querySelector('.bank-answer');
    dialog.close();
    if(!chapters[index].theory) answer.open=part.node.open=true;
    root.querySelector('[data-neutral-return]')?.remove();
    const link=document.createElement('button');
    link.type='button';
    link.className='btn';
    link.dataset.neutralReturn='';
    link.textContent='חזרה לשיעור הפרטי';
    const returnIndex=index, returnPosition=position;
    link.onclick=()=>{resume.set(root,{index:returnIndex,position:returnPosition});root.querySelector('.fault-launch').click();};
    // A class may teach a specific alternative inside the same worked answer.
    const method=chapters[index].method;
    const target=method && part.node.querySelector('[data-class-work="'+method+'"]');
    if (target) target.open=true;
    (target || part.node).before(link);
    link.scrollIntoView({block:'start'});
    link.focus({preventScroll:true});
  };
  get('[data-close]').onclick=()=>dialog.close();
  const close=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    pause();
    window.removeEventListener('hashchange',close);
    document.removeEventListener('visibilitychange',pause);
    dialog.remove();
  },{once:true});
  window.addEventListener('hashchange',close);
  document.addEventListener('visibilitychange',pause);
  root.append(dialog);
  dialog.showModal();
  const saved=resume.get(root);
  const key=launch.dataset.faultStep || (!saved && guide.startKey);
  show(key?chapters.findIndex(c=>c.key===key):saved?.index??0,key?0:saved?.position??0);
}
