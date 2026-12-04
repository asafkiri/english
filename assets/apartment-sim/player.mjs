import {frames,chapters,firstJunctionCut} from './timeline.mjs?v=measure2';
import {fontChapter} from './font-steps.mjs';
import {drawDesktop} from './desktop.mjs';
import {readPractice,drawPractice} from './lesson-practice.mjs';
import {display,positionBlockGrid} from './display.mjs?v=smooth1';
import {mountHardware} from './hardware.js';
import {showClickPointer} from './pointer.mjs?v=smooth1';
const el=id=>document.getElementById(id);
const controls={next:el('next'),back:el('back'),play:el('play'),reset:el('reset'),scrub:el('scrub'),chapter:el('chapter')};
const hardware=el('hardware'), input=mountHardware(hardware);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.innerWidth<=760) document.querySelector('.reference').open=false;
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
function redrawLarge(){
  if(!drawingDialog.open)return;
  const frame=frames[step];
  const viewport=document.createElement('div');
  viewport.className='drawing-zoom-view';
  viewport.style.width=(zoomScale*100)+'%';viewport.style.height=(zoomScale*100)+'%';
  if(frame.desktop || frame.practice){
    if(frame.desktop)drawDesktop(viewport,frame);
    else drawPractice(viewport,frame.practice);
  }else{
    addDrawing(viewport);
  }
  drawingScroll.replaceChildren(viewport);
  positionBlockGrid(viewport,frame);
  el('drawingStep').textContent=frame.title+' · '+(frame.typed||frame.detail);
  el('drawingNext').disabled=step===max;el('drawingBack').disabled=step===0;
  el('zoomIn').disabled=zoomScale>=4;el('zoomOut').disabled=zoomScale<=1;
}
function addDrawing(viewport){
  const picture=el('canvas').cloneNode(true);
  picture.removeAttribute('id');
  picture.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  picture.querySelectorAll('animate,animateTransform').forEach(a=>a.remove());
  viewport.append(picture);
  if(!el('pop').hidden){
    const popup=el('pop').cloneNode(true);
    popup.removeAttribute('id');
    viewport.append(popup);
  }

}
function magnify(by){
  const x=(drawingScroll.scrollLeft+drawingScroll.clientWidth/2)/drawingScroll.scrollWidth;
  const y=(drawingScroll.scrollTop+drawingScroll.clientHeight/2)/drawingScroll.scrollHeight;
  zoomScale=Math.max(1,Math.min(4,zoomScale+by));redrawLarge();
  drawingScroll.scrollLeft=x*drawingScroll.scrollWidth-drawingScroll.clientWidth/2;
  drawingScroll.scrollTop=y*drawingScroll.scrollHeight-drawingScroll.clientHeight/2;
}
el('inspectDrawing').onclick=()=>{stop();zoomScale=1;drawingDialog.showModal();redrawLarge();};
el('drawingClose').onclick=()=>drawingDialog.close();
el('zoomIn').onclick=()=>magnify(1);el('zoomOut').onclick=()=>magnify(-1);
el('drawingNext').onclick=()=>seek(step+1);el('drawingBack').onclick=()=>seek(step-1);
const dynamicInputHelp=el('dynamicInputHelp');
dynamicInputHelp.addEventListener('toggle',()=>{if(dynamicInputHelp.open)stop();});
let max=frames.length-1;
let step=0,playing=false,timer=0,screenFade=null;
const countdown=el('countdown'),seconds=el('seconds'),stepCue=el('stepCue');
let cueTimer=0;
const speed=el('speed');
const speedPreference='cad-apartment-playback-speed';
try{
  const saved=localStorage.getItem(speedPreference);
  if([...speed.options].some(option=>option.value===saved))speed.value=saved;
}catch{}
let playbackRate=Number(speed.value),nextStepAt=0;
const stepDurationAtNormalSpeed=6000;
// The original within-step animations run at the 1.5× setting.
const originalRate=1.5;
controls.scrub.max=frames.length;
for(const chapter of chapters) controls.chapter.add(new Option(chapter.name,String(chapter.at)));
function stop(){
  clearTimeout(timer);playing=false;controls.play.textContent='הפעלה רציפה';controls.play.setAttribute('aria-pressed','false');
  clearTimeout(cueTimer);
  countdown.hidden=true;
  stepCue.hidden=true;
}
function tick(){
  const remaining=nextStepAt-performance.now();
  if(remaining<=0){
    show(step+1);
    schedule();
    stepCue.textContent=step===max?'שלב אחרון':'שלב הבא';
    stepCue.hidden=false;
    clearTimeout(cueTimer);
    cueTimer=setTimeout(()=>{stepCue.hidden=true;},1000);
    return;
  }
  const wholeSeconds=Math.ceil(remaining/1000);
  seconds.textContent=String(wholeSeconds);
  timer=setTimeout(tick,Math.ceil(remaining-(wholeSeconds-1)*1000));
}
function schedule(remainingAtNormalSpeed=stepDurationAtNormalSpeed){
  clearTimeout(timer);if(!playing)return;
  if(step===max){stop();return;}
  const delay=remainingAtNormalSpeed/playbackRate;
  nextStepAt=performance.now()+delay;
  countdown.hidden=false;
  tick();
}
speed.addEventListener('change',()=>{
  const remaining=Math.max(0,nextStepAt-performance.now())*playbackRate;
  playbackRate=Number(speed.value);
  if(playing)schedule(remaining);
  try{localStorage.setItem(speedPreference,speed.value);}catch{}
});
function show(index,persist=true) {
  const before=step;step=Math.max(0,Math.min(max,index));const frame=frames[step];
  const part=chapters.findLastIndex(ch=>ch.at<=step),ch=chapters[part],end=chapters[part+1]?.at||frames.length;
  if(persist)try{localStorage.setItem('cad-apartment-position-v4',JSON.stringify({section:ch.name,offset:step-ch.at,version:6}));}catch{}
  el('sectionName').textContent=ch.name;el('chapterCount').textContent=(step-ch.at+1)+' / '+(end-ch.at);
  el('blockHelp').hidden=!['doors','windows'].includes(frame.popup);
  el('stepTitle').textContent=frame.title;el('detail').textContent=frame.detail;
  dynamicInputHelp.hidden=frame.target!=='status'||frame.keys!=='F12';
  if(dynamicInputHelp.hidden)dynamicInputHelp.open=false;
  const badge=el('inputBadge');
  badge.hidden=!frame.keys;
  badge.textContent=frame.keys||'';
  controls.chapter.value=String(ch.at);controls.scrub.value=step+1;
  controls.scrub.setAttribute('aria-valuetext','צעד '+(step+1)+' מתוך '+frames.length+' — '+frame.title);
  el('total').textContent='צעד '+(step+1)+' מתוך '+frames.length;
  controls.back.disabled=controls.reset.disabled=step===0;controls.next.disabled=controls.play.disabled=step===max;
  // Adjacent steps blend into each other like a recording. Jumps and reduced motion change at once.
  const motion=!reduced&&Math.abs(before-step)===1, durationScale=playing?originalRate/playbackRate:1;
  if(motion)el('instruction').animate([{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:260*durationScale,easing:'ease-out'});
  const alternate=Boolean(frame.desktop || frame.practice),screen=el('lessonScreen'),wasShown=!screen.hidden;
  screenFade?.cancel();screenFade=null;
  for(const cadPanel of [...screen.parentElement.children]){
    if(cadPanel!==screen && !cadPanel.classList.contains('click-pointer'))cadPanel.inert=alternate;
  }
  if(alternate){
    screen.hidden=false;
    if(frame.desktop)drawDesktop(screen,frame);
    else drawPractice(screen,frame.practice);
    if(motion&&!wasShown)screenFade=screen.animate([{opacity:0},{opacity:1}],{duration:380*durationScale,easing:'ease-in-out'});
  }else if(motion&&wasShown){
    const fade=screenFade=screen.animate([{opacity:1},{opacity:0}],{duration:380*durationScale,easing:'ease-in-out',fill:'forwards'});
    fade.finished.then(()=>{screen.hidden=true;screen.replaceChildren();fade.cancel();},()=>{});
  }else{
    screen.hidden=true;screen.replaceChildren();
  }
  document.querySelector('.reference').hidden=alternate||Boolean(frame.windowExercise);
  el('inspectStatus').hidden=alternate;
  el('cadStatus').disabled=alternate;
  el('inspectDrawing').textContent=alternate?'הגדלת המסך':'הגדלת השרטוט';
  el('drawingDialog').querySelector('h2').textContent=alternate?'המסך בהגדלה':'השרטוט בהגדלה';
  display(step,motion,step===before+1,durationScale);
  input(frame,durationScale);redrawLarge();showClickPointer(frame,{animate:motion,durationScale});
}
let navigated=false;
function seek(index){navigated=true;stop();show(index);}
controls.next.onclick=()=>seek(step+1);controls.back.onclick=()=>seek(step-1);controls.reset.onclick=()=>seek(0);
controls.chapter.onchange=e=>seek(Number(e.target.value));controls.scrub.oninput=e=>seek(Number(e.target.value)-1);
controls.play.onclick=()=>{if(playing)return stop();playing=true;controls.play.textContent='השהיה';controls.play.setAttribute('aria-pressed','true');schedule();};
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
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();seek(step+(e.key==='ArrowLeft'?1:-1));}
});
hardware.addEventListener('pointerdown',e=>{
  const key=e.target.closest('[data-key]'),part=e.target.closest('[data-part]');
  if(key)input({keys:key.dataset.key});else if(part)input({mouse:part.dataset.part});
});
function restoreHardware(){input(frames[step]);}
hardware.addEventListener('pointerup',restoreHardware);hardware.addEventListener('pointercancel',restoreHardware);
function oldChapterOffset(section,offset){
  if(section==='הכרת העמדה')return Math.max(0,offset-3);
  if(section==='מעטפת הדירה')return Math.max(0,offset-1);
  return offset;
}
function initialStep(){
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
  const bookmarked=frames.findIndex(frame=>frame.bookmark===key);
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
const resumeStep=initialStep();
show(resumeStep,false);
readPractice().then(groups=>{
  const plan=frames.at(-1);
  for(const {name,id,steps} of groups){
    const at=frames.length;
    chapters.push({name,id,at});controls.chapter.add(new Option(name,String(at)));
    for(const part of steps)frames.push({...plan,desktop:null,choice:null,mouse:null,keys:null,section:name,...part});
  }
  max=frames.length-1;controls.scrub.max=frames.length;
  show(!navigated && !playing && step===resumeStep ? initialStep() : step);
}).catch(()=>{el('practiceFallback').hidden=false;});
