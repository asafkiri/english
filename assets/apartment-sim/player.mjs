import {workshopPicture} from './workshop-art.mjs?v=build5';
import {filePictures} from './save-example.mjs';
import {frames,chapters,firstJunctionCut,command} from './recording.mjs?v=practice';
import {fontChapter} from './font-steps.mjs';
import {drawDesktop} from './desktop.mjs';
import {readPractice,drawPractice} from './lesson-practice.mjs?v=practice';
import {display,progress,drawingCopy,positionBlockGrid} from './display.mjs?v=practice';
import {mountHardware} from './hardware.js?v=short3';
import {showClickPointer,pointerProgress} from './pointer.mjs?v=build5';
import {timing,stepLength,within,smooth,lerp,TEXT,SCREEN} from './motion.mjs?v=short3';
const el=id=>document.getElementById(id);
const controls={next:el('next'),back:el('back'),play:el('play'),reset:el('reset'),scrub:el('scrub'),chapter:el('chapter')};
const hardware=el('hardware'), input=mountHardware(hardware,timing);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.innerWidth<=760) document.querySelector('.reference').open=false;
// Single commands play as short clips. The two complete drawings also have a chapter picker.
if(command){
  document.title=command.name+' · הדמיית AutoCAD';
  document.querySelector('.top .lesson-num').textContent='/ פקודות AutoCAD';
  Object.assign(el('return'),{href:'../../#/autocad/'+command.id,textContent:'חזרה לפקודה'});
  document.querySelector('.heading h1').textContent=command.name;
  document.querySelector('.heading p').textContent='הפקודה מההתחלה ועד התוצאה, כמו סרטון קצר. אפשר לעצור בכל רגע, לגרור את פס ההתקדמות ולבחור מהירות.';
  if(chapters.length===1)controls.chapter.closest('label').style.display='none';
  else{
    document.body.classList.add('board-walk');
    document.querySelector('.heading p').textContent='אפשר לבחור חלק בשרטוט ולעבור בין הפעולות בעזרת צעד קודם וצעד הבא.';
  }
}
if(command?.lesson){
  document.querySelector('.top .lesson-num').textContent='/ שיעור '+(command.number??1);
  Object.assign(el('return'),{href:'../../#/technical-drawing/'+(command.number??1)+'/'+command.lesson,textContent:'חזרה לשיעור'});
  document.querySelector('.reference summary').textContent=command.goal?'השרטוט הסופי להשוואה':'צורת היעד והקטע הנוכחי';
  el('instruction').insertAdjacentHTML('afterbegin','<div class="edge-preview" aria-hidden="true">צורת היעד<svg id="edgePreview"></svg></div>');
}
const drawingDialog=el('drawingDialog'),drawingScroll=el('drawingScroll');
let zoomScale=1;
const librarySteps=[
  ['בחלונית Blocks לוחצים על הלשונית Libraries שבצד שמאל.', 'Current Drawing|Recent|Favorites|Libraries', 'Libraries'],
  ['פותחים את בורר הספריות ובוחרים Browse Block Libraries כדי לאתר את הקובץ במחשב.', 'Libraries ▾|Browse Block Libraries…', 'Browse Block Libraries…'],
  ['נכנסים לתיקייה שבה שמרתם את קובץ הקורס ובוחרים את קובץ ה־DWG שמכיל את הדלתות והחלונות. כאן מוצג שם לדוגמה.', 'Select File|טמפלט חשמל.dwg|Open', 'טמפלט חשמל.dwg'],
  ['לוחצים על Open. הבלוקים שבקובץ מופיעים כאריחים בלשונית Libraries.', 'Select File|טמפלט חשמל.dwg|Open', 'Open'],
  ['מזהים את הבלוק לפי הציור, השם והרוחב. אפשר לבחור אותו ישירות מהספרייה ולהמשיך להצבה בשרטוט הפתוח.', 'Libraries|door 80 l|win 100|win 150', 'win 100']
];
let libraryStep=0;
function showLibraryStep(){
  const [hint,labels,active]=librarySteps[libraryStep];
  el('blockHint').textContent=(libraryStep+1)+' מתוך '+librarySteps.length+' · '+hint;
  const demo=el('blockDemo');
  demo.className=['help-tabs','help-menu','help-file','help-file','help-tiles'][libraryStep];
  demo.replaceChildren(...labels.split('|').map(label=>{
    const row=document.createElement('div');
    if(label.startsWith('win ')||label.startsWith('door ')){
      const tile=el('pop').querySelector('[data-block="'+label+'"] svg');
      if(tile)row.append(tile.cloneNode(true));
    }
    row.append(label);row.classList.toggle('active',label===active);return row;
  }));
  el('blockBack').disabled=libraryStep===0;
  el('blockNext').textContent=libraryStep===librarySteps.length-1?'סיום וחזרה לתרגיל':'הבא';
}
el('blockHelp').onclick=()=>{stop();libraryStep=0;showLibraryStep();el('blockHelpDialog').showModal();};
el('blockReturn').onclick=()=>el('blockHelpDialog').close();
el('blockBack').onclick=()=>{libraryStep--;showLibraryStep();};
el('blockNext').onclick=()=>{
  if(libraryStep===librarySteps.length-1){el('blockHelpDialog').close();return;}
  libraryStep++;showLibraryStep();
};
const hasFileMenu=frame=>Boolean(frame.newDrawing||frame.saveDialog);
function redrawLarge(){
  if(!drawingDialog.open)return;
  const frame=frames[step];
  const viewport=document.createElement('div');
  viewport.className='drawing-zoom-view';
  viewport.style.width=(zoomScale*100)+'%';viewport.style.height=(zoomScale*100)+'%';
  if(frame.workshop){
    // A paused close-up must show the same moment as the monitor.
    const live=frame.workshop.added?{...frame,workshop:{...frame.workshop,body:el('canvas').innerHTML,after:el('command').querySelector('span').textContent}}:frame;
    viewport.innerHTML=workshopPicture(live);
  }
  else if(frame.desktop || frame.practice){
    if(frame.desktop)drawDesktop(viewport,frame);
    else drawPractice(viewport,frame.practice);
  }else{
    addDrawing(viewport);
  }
  drawingScroll.replaceChildren(viewport);
  positionBlockGrid(viewport,frame);
  if(frame.workshop&&zoomScale>1){
    const pin=viewport.querySelector(frame.target==='tool'?'[data-aim="tool"]':'[data-ws-target]');
    if(pin){
      const a=pin.getBoundingClientRect(),b=drawingScroll.getBoundingClientRect();
      drawingScroll.scrollLeft+=a.left-b.left-b.width/2;
      drawingScroll.scrollTop+=a.top-b.top-b.height/2;
    }
  }
  if(hasFileMenu(frame)){
    const target=viewport.querySelector('.chosen').getBoundingClientRect();
    const bounds=drawingScroll.getBoundingClientRect();
    drawingScroll.scrollLeft+=target.left-bounds.left-bounds.width*.65;
    drawingScroll.scrollTop+=target.top-bounds.top-bounds.height*.65;
  }
  el('drawingStep').textContent=frame.title+' · '+(frame.typed||frame.detail);
  el('drawingNext').disabled=step===max;el('drawingBack').disabled=step===0;
  el('zoomIn').disabled=zoomScale>=4;el('zoomOut').disabled=zoomScale<=1;
}
function addDrawing(viewport){
  viewport.append(drawingCopy());
  if(!el('pop').hidden){
    const popup=el('pop').cloneNode(true);
    popup.removeAttribute('id');
    popup.style.removeProperty('opacity');
    popup.style.removeProperty('translate');
    viewport.append(popup);
  }

}
function magnify(by){
  const x=(drawingScroll.scrollLeft+drawingScroll.clientWidth/2)/drawingScroll.scrollWidth;
  const y=(drawingScroll.scrollTop+drawingScroll.clientHeight/2)/drawingScroll.scrollHeight;
  zoomScale=Math.max(1,Math.min(4,zoomScale+by));redrawLarge();
  if(hasFileMenu(frames[step])||frames[step].workshop&&frames[step].mouse)return;
  drawingScroll.scrollLeft=x*drawingScroll.scrollWidth-drawingScroll.clientWidth/2;
  drawingScroll.scrollTop=y*drawingScroll.scrollHeight-drawingScroll.clientHeight/2;
}
el('inspectDrawing').onclick=()=>{
  stop();
  drawingDialog.showModal();
  zoomScale=(hasFileMenu(frames[step])||frames[step].workshop&&frames[step].mouse)&&drawingScroll.clientWidth<560?2:1;
  redrawLarge();
};
document.querySelector('.software').addEventListener('click',e=>{if(frames[step].workshop&&e.target.closest('.ws-window,#canvas'))el('inspectDrawing').click();});
el('pop').addEventListener('click',()=>{
  if(hasFileMenu(frames[step]))el('inspectDrawing').click();
});
el('drawingClose').onclick=()=>drawingDialog.close();
el('zoomIn').onclick=()=>magnify(1);el('zoomOut').onclick=()=>magnify(-1);
el('drawingNext').onclick=()=>go(step+1);el('drawingBack').onclick=()=>go(step-1);
const dynamicInputHelp=el('dynamicInputHelp');
dynamicInputHelp.addEventListener('toggle',()=>{if(dynamicInputHelp.open)stop();});
const inputComparison=el('inputComparison');
inputComparison.hidden=command?.id!=='dynamic-input';
const dynSwitch=el('dynSwitch');
if(!inputComparison.hidden){
  document.body.classList.add('dyn-demo');
  document.querySelector('.heading p').textContent='מתחילים ב־100,100 ומקלידים 50,20 לנקודה הבאה. לחצו על הכפתור המוגדל מתחת לשרטוט כדי לראות מה משתנה.';
  dynSwitch.hidden=false;
  hardware.after(inputComparison);
  dynSwitch.onclick=()=>inputComparison.querySelector('[data-input-mode="'+(frames[step].dynamic?'off':'on')+'"]').click();
}
const comparisonButtons=[...inputComparison.querySelectorAll('[data-input-mode]')];
const comparisonHints={
  off:'כבוי · מגיעים לנקודה 50,20. סופרים מהאפס.',
  on:'דולק בקלט יחסי · זזים 50 ימינה ו־20 למעלה מההתחלה ומגיעים ל־150,120.',
  summary:'הקלדנו 50,20 בשני המקרים. בצהוב רואים את היעד שהקלדנו ובכחול את התזוזה מההתחלה.'
};
inputComparison.addEventListener('click',event=>{
  const mode=event.target.closest('[data-input-mode]')?.dataset.inputMode;
  if(!mode)return;
  const index=frames.findIndex(frame=>frame.comparisonResult===mode);
  if(index>=0){stop();navigated=true;show(index);setTime(Math.min(timing(frames[index]).end,lengths[index]));}
});
let max=frames.length-1;
// The recording: each step has a length at the normal speed, and the clock runs through them one after another.
let step=0,at=0,playing=false,until=null,clockFrame=0,lastTick=0;
let lengths=[],starts=[],total=0;
const speed=el('speed');
const speedPreference='cad-apartment-playback-speed';
try{
  const saved=localStorage.getItem(speedPreference);
  if([...speed.options].some(option=>option.value===saved))speed.value=saved;
}catch{}
let playbackRate=Number(speed.value);
for(const chapter of chapters) controls.chapter.add(new Option(chapter.name,String(chapter.at)));
function measureRecording(){
  lengths=frames.map(stepLength);starts=[];total=0;
  for(const length of lengths){starts.push(total);total+=length;}
  controls.scrub.max=String(total/1000);
}
const clock=el('clock');
const minutes=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
function updateBar(){
  const now=starts[step]+at;
  controls.scrub.value=String(now/1000);
  const text=minutes(now)+' / '+minutes(total);
  if(clock.textContent!==text)clock.textContent=text;
}
const icons={
  play:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5v13l10.5-6.5z"/></svg>',
  pause:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.5h3.5v13H5zm6.5 0H15v13h-3.5z"/></svg>'
};
function updatePlay(){
  controls.play.innerHTML=(playing?icons.pause:icons.play)+'<span>'+(playing?'השהיה':'הפעלה')+'</span>';
  controls.play.setAttribute('aria-pressed',String(playing));
}
function stop(){
  playing=false;until=null;cancelAnimationFrame(clockFrame);clockFrame=0;updatePlay();
}
function run(){
  if(clockFrame)return;
  lastTick=performance.now();
  clockFrame=requestAnimationFrame(tick);
}
function tick(now){
  clockFrame=0;
  let t=at+Math.min(250,now-lastTick)*playbackRate;
  lastTick=now;
  if(until!==null&&t>=until){t=until;until=null;setTime(t);return;}
  while(t>=lengths[step]){
    if(step>=max){setTime(lengths[step]);stop();return;}
    t-=lengths[step];show(step+1);
  }
  setTime(t);
  if(playing||until!==null)clockFrame=requestAnimationFrame(tick);
}
// Things outside the monitor that fade with the step: the instruction, the card's height and the Windows screen.
let around=[];
function setTime(ms){
  at=ms;
  progress(ms);pointerProgress(ms);input.progress(ms);
  for(const t of around){const k=within(ms,t.start,t.end);if(t.k!==k){t.k=k;t.apply(smooth(k),k);}}
  if(drawingDialog.open&&frames[step].workshop?.added)redrawLarge();
  updateBar();
}
speed.addEventListener('change',()=>{
  playbackRate=Number(speed.value);
  try{localStorage.setItem(speedPreference,speed.value);}catch{}
});
const card=document.querySelector('.current'), screen=el('lessonScreen');
const alternateOf=frame=>Boolean(frame?.desktop || frame?.practice);
function drawScreen(frame){
  if(frame.desktop)drawDesktop(screen,frame);
  else drawPractice(screen,frame.practice);
}
// Keep coordinate pairs, prefixes and angles in keyboard order inside Hebrew sentences.
function instructionText(node,text) {
  node.replaceChildren();
  const coordinate=/^[@#]?[+-]?[0-9.]+(?:,|<)[+-]?[0-9.]+$|^[+-]?[0-9.]+°$/;
  for(const part of text.split(/([@#]?[+-]?[0-9.]+(?:,|<)[+-]?[0-9.]+|[+-]?[0-9.]+°)/g)){
    if(!coordinate.test(part)){node.append(part);continue;}
    const input=document.createElement('bdi');
    input.dir='ltr';input.textContent=part;node.append(input);
  }
}
function show(index,persist=true) {
  step=Math.max(0,Math.min(max,index));const frame=frames[step];
  const moving=!reduced&&step>0, prev=moving?frames[step-1]:null;
  const part=chapters.findLastIndex(ch=>ch.at<=step),ch=chapters[part],end=chapters[part+1]?.at||frames.length;
  if(persist&&!command)try{localStorage.setItem('cad-apartment-position-v4',JSON.stringify({section:ch.name,offset:step-ch.at,version:6}));}catch{}
  around=[];
  card.style.removeProperty('height');card.style.removeProperty('overflow');
  const cardBefore=card.offsetHeight;
  el('sectionName').textContent=ch.name;el('chapterCount').textContent=(step-ch.at+1)+' / '+(end-ch.at);
  el('blockHelp').hidden=!['doors','windows'].includes(frame.popup);
  instructionText(el('stepTitle'),frame.title);instructionText(el('detail'),frame.detail);
  const files=el('savedFiles');
  files.hidden=!frame.savedState;
  files.innerHTML=frame.savedState?'<strong>קובצי DWG בשולחן העבודה</strong><div>'+filePictures(frame.savedState)+'</div>':'';
  if(!inputComparison.hidden){
    const mode=frame.inputComparison;
    inputComparison.dataset.mode=mode;
    for(const button of comparisonButtons)button.setAttribute('aria-pressed',String(button.dataset.inputMode===mode));
    dynSwitch.setAttribute('aria-pressed',String(frame.dynamic));
    el('dynState').textContent=(frame.dynamic?'דולק':'כבוי')+' · לחצו להחלפה';
    instructionText(el('inputComparisonHint'),frame.comparisonResult?comparisonHints[mode]:frame.title);
  }
  dynamicInputHelp.hidden=inputComparison.hidden&&(frame.target!=='status'||frame.keys!=='F12');
  if(dynamicInputHelp.hidden)dynamicInputHelp.open=false;
  const badge=el('inputBadge');
  badge.hidden=!frame.keys;
  badge.textContent=Array.isArray(frame.keys)?frame.keys.join(' · '):frame.keys||'';
  badge.dir='ltr';
  controls.chapter.value=String(ch.at);
  controls.scrub.setAttribute('aria-valuetext','צעד '+(step+1)+' מתוך '+frames.length+' — '+frame.title);
  el('total').textContent='צעד '+(step+1)+' מתוך '+frames.length;
  controls.back.disabled=controls.reset.disabled=step===0;controls.next.disabled=step===max;
  if(moving){
    const instruction=el('instruction');
    around.push({start:0,end:TEXT,apply:k=>{
      instruction.style.opacity=k<1?k:'';instruction.style.translate=k<1?'0 '+5*(1-k)+'px':'';
    }});
    // On a phone the card sits above the monitor: its height changes gradually, so the monitor does not jump.
    const cardAfter=card.offsetHeight;
    if(Math.abs(cardAfter-cardBefore)>1)around.push({start:0,end:TEXT,apply:k=>{
      card.style.height=k<1?lerp(cardBefore,cardAfter,k)+'px':'';card.style.overflow=k<1?'hidden':'';
    }});
  }
  if(!command)document.querySelector('.reference summary').textContent=frame.studyGoal?'השרטוט בסיום התרגיל':'מפת הדירה';
  const alternate=alternateOf(frame), leaving=moving&&!alternate&&alternateOf(prev);
  for(const cadPanel of [...screen.parentElement.children]){
    if(cadPanel!==screen && !cadPanel.classList.contains('click-pointer'))cadPanel.inert=alternate;
  }
  screen.style.removeProperty('opacity');
  if(alternate||leaving){
    screen.hidden=false;
    drawScreen(alternate?frame:prev);
    if(moving&&alternate!==alternateOf(prev))around.push({start:0,end:SCREEN,apply:k=>{
      screen.style.opacity=alternate?k:1-k;
      if(!alternate)screen.hidden=k>=1;
    }});
  }else{
    screen.hidden=true;screen.replaceChildren();
  }
  document.querySelector('.reference').hidden=alternate||Boolean(frame.windowExercise||(command&&!command.lesson));
  el('inspectStatus').hidden=alternate;
  el('cadStatus').disabled=alternate;
  let subject=alternate?'המסך':'השרטוט';
  if(frame.workshop)subject='המסך';
  if(frame.workshop?.overlay){el('inspectStatus').hidden=true;el('cadStatus').disabled=true;}
  if(frame.newDrawing)subject='התפריט';
  if(frame.saveDialog)subject='חלון השמירה';
  el('inspectDrawing').textContent='הגדלת '+subject;
  drawingDialog.querySelector('h2').textContent=subject+' בהגדלה';
  if(frame.workshop&&frame.mouse){
    badge.hidden=false;badge.dir='rtl';
    badge.textContent=frame.mouse==='double-left'?'לחיצה כפולה בעכבר':'לחיצה שמאלית';
  }
  display(step,moving);
  input(frame,moving);redrawLarge();showClickPointer(frame,{animate:moving});
  if(hasFileMenu(frame)&&!drawingDialog.open){
    const target=el('pop').querySelector('.chosen').getBoundingClientRect();
    const bottom=document.querySelector('.transport').getBoundingClientRect().top;
    if(target.bottom+30>bottom)window.scrollBy(0,target.bottom+30-bottom);
  }
}
// Moving to a step plays its action from the step before. While paused, the clock stops when the action is done.
let navigated=false;
function go(index){
  navigated=true;
  const target=Math.max(0,Math.min(max,index));
  show(target);
  const done=timing(frames[target]).end;
  if(reduced||document.querySelector('dialog[open]')){setTime(Math.min(done,lengths[target]));return;}
  setTime(0);
  if(!playing){until=Math.min(done,lengths[target]);run();}
}
function scrubTo(seconds){
  navigated=true;
  const ms=Math.max(0,Math.min(total,seconds*1000));
  let index=starts.findLastIndex(start=>start<=ms);
  index=Math.max(0,Math.min(max,index));
  if(index!==step)show(index);
  until=playing?null:until;
  setTime(Math.min(ms-starts[index],lengths[index]));
}
controls.next.onclick=()=>go(step+1);controls.back.onclick=()=>go(step-1);
controls.reset.onclick=()=>{stop();go(0);};
controls.chapter.onchange=e=>go(Number(e.target.value));
controls.scrub.oninput=e=>{if(!playing){until=null;cancelAnimationFrame(clockFrame);clockFrame=0;}scrubTo(Number(e.target.value));};
function play(){
  if(step>=max&&at>=lengths[step]){show(0);setTime(0);}
  playing=true;until=null;updatePlay();run();
}
controls.play.onclick=()=>playing?stop():play();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
window.addEventListener('pagehide',stop);
document.addEventListener('click',e=>{
  if(e.target.closest('#cadStatus,#inspectStatus,.cad-ribbon-zoom'))stop();
},true);
function closeLesson(){parent.postMessage('apartment-sim-close',location.origin);}
if(window.parent!==window)el('return').onclick=e=>{e.preventDefault();closeLesson();};
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]'))return;
  if(e.key==='Escape'&&parent!==window){e.preventDefault();closeLesson();return;}
  if(e.target.closest('select,input')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key===' '&&!e.target.closest('button,summary,a')){e.preventDefault();playing?stop():play();return;}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(step+(e.key==='ArrowLeft'?1:-1));}
});
hardware.addEventListener('pointerdown',e=>{
  const key=e.target.closest('[data-key]'),part=e.target.closest('[data-part]');
  if(key)input({keys:key.dataset.key});else if(part)input({mouse:part.dataset.part});
});
function restoreHardware(){input(frames[step],!reduced&&step>0);input.progress(at);}
hardware.addEventListener('pointerup',restoreHardware);hardware.addEventListener('pointercancel',restoreHardware);
function oldChapterOffset(section,offset){
  if(section==='הכרת העמדה')return Math.max(0,offset-3);
  if(section==='מעטפת הדירה')return Math.max(0,offset-1);
  return offset;
}
function initialStep(){
  // A shared apartment step takes priority over the recipient's local bookmark.
  const shared = /^#step-([1-9]\d*)$/.exec(location.hash);
  if(shared)return Math.min(Number(shared[1])-1,max);
  if(command)return chapters.find(c=>c.id===location.hash.slice(1))?.at??0;
  const key=location.hash.slice(1);
  if(key.startsWith('tool-')){
    const tool=key.slice(5);
    // Start repeated tools in the worked example shown in the guide.
    const example={Stretch:'window-80',Trim:'openings'}[tool];
    const start=example ? chapters.find(ch=>ch.id===example)?.at : 0;
    const at=frames.findIndex((frame,index)=>
      index>=start && frame.target==='tool' && frame.tool===tool);
    if(at>=0)return at;
  }
  if(key==='junction-cuts')return firstJunctionCut;
  const bookmarked=frames.findIndex(frame=>frame.bookmark===key||frame.landmark===key);
  if(bookmarked>=0)return bookmarked;
  const practice=chapters.find(ch=>ch.id===key);
  if(practice)return practice.at;
  const shortcut={fonts:fontChapter,transfer:'העברת הקירות לטמפלט חשמל',doors:'דלת הכניסה מבלוק מוכן',windows:'בחירת חלונות מוכנים והצבתם'}[location.hash.slice(1)];
  if(shortcut)return chapters.find(ch=>ch.name===shortcut).at;
  try{
    const current=localStorage.getItem('cad-apartment-position-v4');
    const saved=current??localStorage.getItem('cad-apartment-position-v3');
    const progress=JSON.parse(saved??localStorage.getItem('cad-apartment-position-v2'));
    if(progress){
      const i=chapters.findIndex(ch=>ch.name===progress.section);
      if(i>=0 && Number.isInteger(progress.offset) && progress.offset>=0){
        if(!current && ['מחיצות הפנים','מידות החוץ','מידות הפנים ובדיקת התוכנית'].includes(progress.section))return chapters[i].at;
        const offset=saved?progress.offset:oldChapterOffset(progress.section,progress.offset);
        const removed=progress.version>=5?0:chapters[i].oldViewOffsets?.filter(old=>old<offset).length||0;
        // Older openings used two extended guide lines. Resume at the same opening's new workflow.
        const openingChapter=['פתח הכניסה','פתחים בקיר העליון','פתחים בקיר השמאלי','פתחים בקיר הימני','פתחים לדלתות הפנים'].includes(progress.section);
        if(progress.version!==6 && openingChapter){
          const intro=progress.section==='פתח הכניסה'?3:0;
          const previousOffset=offset-removed;
          if(previousOffset>=intro){
            const group=Math.floor((previousOffset-intro)/20);
            const starts=frames.flatMap((f,index)=>f.section===progress.section && f.tool==='Line' && f.target==='tool'?[index]:[]);
            return starts[Math.min(group,starts.length-1)]-(intro && group===0?1:0);
          }
        }
        return Math.min(chapters[i].at+offset-removed,(chapters[i+1]?.at??frames.length)-1);
      }
    }
    const old=Number(localStorage.getItem('cad-apartment-position-v1'));
    if(!Number.isInteger(old)||old<0||old>805)return 0;
    if(old<8)return oldChapterOffset('הכרת העמדה',old);
    if(old<26){
      const offset=oldChapterOffset('מעטפת הדירה',old-8);
      return chapters[1].at+offset-chapters[1].oldViewOffsets.filter(at=>at<offset).length;
    }
    // Revised actions reopen at the matching chapter. The two dimension chapters retain their sequence.
    const legacy=[[26,'פתח הכניסה'],[54,'פתחים בקיר העליון'],[104,'פתחים בקיר השמאלי'],[179,'פתחים בקיר הימני'],
      [229,'מחיצות הפנים'],[318,'בחירת חלונות מוכנים והצבתם'],[467,'דלת הכניסה מבלוק מוכן'],[514,'בחירת ארבע דלתות הפנים וסיבובן'],
      [638,'מידות החוץ'],[724,'מידות הפנים ובדיקת התוכנית']];
    const [,section]=legacy.findLast(([at])=>at<=old);
    return chapters.find(ch=>ch.name===section).at;
  }catch{return 0;}
}
measureRecording();
updatePlay();
el('return').before(studyShare.button('שיתוף השלב הזה בהדמיה', () => {
  stop();
  const url = new URL('index.html', location.href);
  if(command)url.searchParams.set(command.lesson?'exercise':'command',command.id);
  url.hash='step-'+(step+1);
  return {title: command ? document.title : 'בניית הדירה באוטוקאד · שלב '+(step+1), url:url.href};
}));
let resumeStep=initialStep();
// A second shared link to the same recording changes only the fragment.
// Re-evaluate it after delayed apartment chapters arrive, unless the learner moves on.
window.addEventListener('hashchange',()=>{
  stop();
  navigated=false;
  resumeStep=initialStep();
  show(resumeStep,false);
  setTime(Math.min(timing(frames[resumeStep]).end,lengths[resumeStep]));
});
show(resumeStep,false);
// A command's recording starts playing at once, like a clip. The apartment opens settled where the student stopped.
if(command&&!reduced&&!location.hash){setTime(0);play();}
else setTime(Math.min(timing(frames[resumeStep]).end,lengths[resumeStep]));
if(!command)readPractice().then(groups=>{
  const plan=frames.at(-1);
  for(const {name,id,steps} of groups){
    const at=frames.length;
    chapters.push({name,id,at});controls.chapter.add(new Option(name,String(at)));
    for(const part of steps)frames.push(part.practice?{...plan,desktop:null,choice:null,mouse:null,keys:null,section:name,...part}:{...part,section:name});
  }
  max=frames.length-1;measureRecording();
  const resume=!navigated && !playing && step===resumeStep;
  const keep=at;
  show(resume ? initialStep() : step,!resume);
  setTime(resume?Math.min(timing(frames[step]).end,lengths[step]):keep);
}).catch(()=>{el('practiceFallback').hidden=false;});
