import {frames,chapters} from './timeline.mjs';
import {display} from './display.mjs';
import {mountHardware} from './hardware.js';
import {showClickPointer} from './pointer.mjs';
const el=id=>document.getElementById(id);
const controls={next:el('next'),back:el('back'),play:el('play'),reset:el('reset'),scrub:el('scrub'),chapter:el('chapter')};
const hardware=el('hardware'), input=mountHardware(hardware);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.innerWidth<=760) document.querySelector('.reference').open=false;
const drawingDialog=el('drawingDialog'),drawingScroll=el('drawingScroll');
let zoomScale=1;
function redrawLarge(){
  if(!drawingDialog.open)return;
  const picture=el('canvas').cloneNode(true);
  picture.removeAttribute('id');
  picture.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  picture.querySelectorAll('animateTransform').forEach(a=>a.remove());
  picture.style.width=(zoomScale*100)+'%';picture.style.height=(zoomScale*100)+'%';
  drawingScroll.replaceChildren(picture);
  el('drawingStep').textContent=frames[step].title+' · '+(frames[step].typed||frames[step].detail);
  el('drawingNext').disabled=step===max;el('drawingBack').disabled=step===0;
  el('zoomIn').disabled=zoomScale>=4;el('zoomOut').disabled=zoomScale<=1;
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
const max=frames.length-1;
let step=0,playing=false,timer=0;
controls.scrub.max=frames.length;
for(const chapter of chapters) controls.chapter.add(new Option(chapter.name,String(chapter.at)));
function stop(){
  clearTimeout(timer);playing=false;controls.play.textContent='הפעלה רציפה';controls.play.setAttribute('aria-pressed','false');
}
function schedule(){
  clearTimeout(timer);if(!playing)return;
  if(step===max){stop();return;}
  const delay=Math.min(6700,Math.max(2800,frames[step].detail.length*41));
  timer=setTimeout(()=>show(step+1),delay);
}
function show(index) {
  const before=step;step=Math.max(0,Math.min(max,index));const frame=frames[step];
  try{localStorage.setItem('cad-apartment-position-v1',String(step));}catch{}
  const part=chapters.findLastIndex(ch=>ch.at<=step),ch=chapters[part],end=chapters[part+1]?.at||frames.length;
  el('sectionName').textContent=ch.name;el('chapterCount').textContent=(step-ch.at+1)+' / '+(end-ch.at);
  el('stepTitle').textContent=frame.title;el('detail').textContent=frame.detail;
  const badge=el('inputBadge'),value=frame.keys||frame.choice||(frame.target==='tool'?frame.tool:'');
  badge.hidden=!value&&!frame.point;badge.textContent=value||(frame.point?'X '+frame.point[0]+'   Y '+frame.point[1]:'');
  controls.chapter.value=String(ch.at);controls.scrub.value=step+1;
  controls.scrub.setAttribute('aria-valuetext','צעד '+(step+1)+' מתוך '+frames.length+' — '+frame.title);
  el('total').textContent='צעד '+(step+1)+' מתוך '+frames.length;
  controls.back.disabled=controls.reset.disabled=step===0;controls.next.disabled=controls.play.disabled=step===max;
  display(step,!reduced&&Math.abs(before-step)===1,step===before+1);input(frame);redrawLarge();showClickPointer(frame);schedule();
}
function seek(index){stop();show(index);}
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
let saved=0;
try{const parsed=Number(localStorage.getItem('cad-apartment-position-v1'));if(Number.isSafeInteger(parsed)&&parsed>=0&&parsed<=max)saved=parsed;}catch{}
show(saved);
