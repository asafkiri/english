// One screen-sized pointer follows the current action, including in enlarged views.
import {TRAVEL,RING,lerp,smooth,within} from './motion.mjs?v=short3';
const screen=document.querySelector('.software');
const pointer=document.createElement('div');
pointer.className='click-pointer';
pointer.setAttribute('aria-hidden','true');
pointer.innerHTML='<i></i><em></em><svg viewBox="-3 -3 29 37"><path d="M0 0 4 26l5-7 6 11 5-3-6-10 9-1z"/></svg><b dir="auto"></b>';
const caption=pointer.querySelector('b'), ripple=pointer.querySelector('em');
let current, pending=0;
// In a moving step the pointer travels from where it was to its target, then a ring marks each click.
const CLICKS={left:1,right:1,middle:1,'double-left':2,'double-middle':2};
let from=null, to=null, clicks=0, now=Infinity, stale=false;
function action(frame){
  if(frame.workshop)return frame.mouse?{uncover:!!frame.workshop.added?.length,selector:frame.target==='tool'?'[data-aim="tool"]':'[data-ws-target]',pinpoint:true}:null;
  if(frame.newDrawing||frame.saveDialog)return {selector:'.new-guide .chosen',diagram:true};
  if(frame.practice)return frame.mouse?{selector:'.practice-art',illustration:true,menu:true}:null;
  if(frame.desktop)return frame.mouse?{selector:'[data-win-target]',label:frame.choice.length<=18?frame.choice:'',pinpoint:frame.desktop==='destination'}:null;
  if(frame.target==='panel')return {selector:'.cad-popup .chosen',menu:true};
  if(frame.target==='prompt')return {selector:frame.option?'[data-aim="promptOption"]':'#command'};
  if(frame.target==='dynamicInput')return {selector:'[data-aim="dynamicInput"]'};
  if(frame.target==='layouttab')return {selector:'[data-aim="layouttab"]',label:'Layout1'};
  if(frame.mouse && frame.choice)return {selector:'.cad-popup .chosen',label:frame.choice,menu:true};
  if(frame.target==='gripContinue')return {selector:'[data-aim="gripContinue"]'};
  if(frame.target==='status'){
    if(frame.statusId)return {selector:'[data-status'+(frame.statusArrow?'-arrow':'')+'="'+frame.statusId+'"]',label:frame.keys||''};
    if(frame.keys==='F8')return {selector:'[data-status="ortho"]',label:'F8'};
    if(frame.keys==='F12')return {selector:'[data-status="dyn"]',label:'F12'};
    return {selector:frame.popup==='osnap'?'[data-status-arrow="osnap"]':'[data-status="osnap"]',label:'Object Snap'};
  }
  if(!frame.mouse)return null;
  if(frame.target==='document')return {selector:'.filetabs .current-file',label:frame.documentName};
  if(frame.target==='modeltab')return {selector:'[data-aim="modeltab"]',label:'Model'};
  if(frame.target==='tool')return {selector:'[data-aim="tool"]',label:frame.tool};
  return {selector:'[data-aim="drawing"]',pinpoint:true};
}

// Where the pointer points for the current step, in the coordinates of the screen or dialog that shows it.
function measure(){
  const host=document.querySelector('dialog[open]')||screen;
  // On a phone, point at the larger copy of the active button when visible.
  const large=host.querySelector('.cad-ribbon-detail:not([hidden]):not(.ribbon-ghost) '+current.selector);
  const anchor=large?.getClientRects().length?large:host.querySelector(current.selector);
  const target=current.illustration?anchor?.shadowRoot.querySelector('[data-sim-click]'):anchor;
  if(!target || !target.getClientRects().length)return null;
  const rect=target.getBoundingClientRect();
  const bounds=host.getBoundingClientRect();
  const x=rect.left+rect.width*(current.menu ? .8 : .5),centerY=rect.top+rect.height*.5;
  const clip=anchor.closest('.block-grid,.cad-ribbon-scroll,#drawingScroll,#statusLarge')||host;
  const visible=clip.getBoundingClientRect();
  if(x<visible.left||x>visible.right||centerY<visible.top||centerY>visible.bottom)return null;
  let y=centerY,above=bounds.bottom-y<44;
  if(!current.pinpoint&&!current.diagram){
    // A split button's arrow is the horizontal target, but the entire button must stay visible.
    const cell=target.closest('[data-command]') || (target.hasAttribute('data-status-arrow') && target.parentElement.querySelector('[data-status]')) || target;
    const edge=cell.getBoundingClientRect();
    above=edge.top-bounds.top>=36;
    y=above?edge.top-4:edge.bottom+4;
  }
  return {host,left:x-bounds.left+host.scrollLeft-host.clientLeft,top:y-bounds.top+host.scrollTop-host.clientTop,
    above,toLeft:bounds.right-x<Math.max(46,(current.label||'').length*8+40)};
}
function place(){
  pending=0;
  to=current?measure():null;
  if(!to){pointer.hidden=true;return;}
  if(pointer.parentNode!==to.host){to.host.append(pointer);from=null;}
  caption.textContent=to.host.id==='statusDialog'?'':current.label||'';
  pointer.classList.toggle('at-control',!current.pinpoint);
  pointer.classList.toggle('to-left',to.toLeft);
  pointer.classList.toggle('up',to.above);
  pointer.hidden=false;
  draw();
}
function draw(){
  if(!to)return;
  const k=from?smooth(within(now,0,TRAVEL)):1;
  pointer.style.opacity=current?.uncover?String(1-.78*within(now,TRAVEL+350,TRAVEL+750)):'1';
  pointer.style.left=lerp(from?.left??to.left,to.left,k)+'px';
  pointer.style.top=lerp(from?.top??to.top,to.top,k)+'px';
  const phase=clicks?(now-(from?TRAVEL:0))/RING:-1;
  if(phase>=0&&phase<clicks){
    const local=phase%1;
    ripple.style.opacity=.95*(1-local);ripple.style.transform='scale('+(.3+1.3*local)+')';
  }else ripple.style.opacity='0';
}
function refresh(){
  // While the view still glides, the target has not reached its place: measure it once the step settles.
  if(from&&now<TRAVEL){stale=true;return;}
  if(!pending)pending=requestAnimationFrame(place);
}
const resize=new ResizeObserver(refresh);
resize.observe(screen);
document.querySelectorAll('dialog').forEach(dialog=>{
  resize.observe(dialog);
  dialog.addEventListener('close',refresh);
});
// Dialogs render their enlarged artwork on demand. Re-anchor after opening, zooming or scrolling.
for(const event of ['scroll','click','keydown','input'])document.addEventListener(event,refresh,true);
window.addEventListener('resize',refresh);
export function showClickPointer(frame,{animate=false}={}){
  current=action(frame);
  cancelAnimationFrame(pending);pending=0;stale=false;
  const was=pointer.isConnected&&pointer.style.left!==''?{host:pointer.parentNode,left:parseFloat(pointer.style.left),top:parseFloat(pointer.style.top)}:null;
  now=animate?0:Infinity;
  clicks=animate&&current?CLICKS[String(frame.mouse).toLowerCase()]||0:0;
  to=current?measure():null;
  // A pointer hidden during typing starts again from where the mouse was left.
  from=animate&&to&&was&&was.host===to.host?was:null;
  if(animate&&to&&frame.workshop?.origin){
    const m=screen.querySelector('#canvas').getScreenCTM();
    const p=new DOMPoint(...frame.workshop.origin).matrixTransform(m),bounds=to.host.getBoundingClientRect();
    from={host:to.host,left:p.x-bounds.left-to.host.clientLeft,top:p.y-bounds.top-to.host.clientTop};
  }
  place();
}
export function pointerProgress(ms){
  now=ms;
  if(stale&&ms>=TRAVEL){stale=false;place();return;}
  draw();
}
