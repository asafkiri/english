// One screen-sized pointer follows the current action, including in enlarged views.
const screen=document.querySelector('.software');
const pointer=document.createElement('div');
pointer.className='click-pointer';
pointer.setAttribute('aria-hidden','true');
pointer.innerHTML='<i></i><svg viewBox="-3 -3 29 37"><path d="M0 0 4 26l5-7 6 11 5-3-6-10 9-1z"/></svg><b dir="auto"></b>';
const caption=pointer.querySelector('b');
let current, pending=0;

function action(frame){
  if(frame.practice)return frame.mouse?{selector:'.practice-art',illustration:true,menu:true}:null;
  if(frame.desktop)return frame.mouse?{selector:'[data-win-target]',label:frame.choice.length<=18?frame.choice:''}:null;
  if(frame.mouse && frame.choice)return {selector:'.cad-popup .chosen',label:frame.choice,menu:true};
  if(frame.target==='gripContinue')return {selector:'[data-aim="gripContinue"]'};
  if(frame.target==='status'){
    if(frame.keys==='F8')return {selector:'[data-status="ortho"]',label:'F8'};
    if(frame.keys==='F12')return {selector:'[data-status="dyn"]',label:'F12'};
    return {selector:frame.popup==='osnap'?'[data-status-arrow="osnap"]':'[data-status="osnap"]',label:'Object Snap'};
  }
  if(!frame.mouse)return null;
  if(frame.target==='document')return {selector:'.filetabs .current-file',label:frame.documentName};
  if(frame.target==='modeltab')return {selector:'[data-aim="modeltab"]',label:'Model'};
  if(frame.target==='tool')return {selector:'[data-aim="tool"]',label:frame.tool};
  return {selector:'[data-aim="drawing"]'};
}

function place(){
  pending=0;
  if(!current){pointer.hidden=true;return;}
  const host=document.querySelector('dialog[open]')||screen;
  // The overview precedes its optional mobile close-up. Point to the actual button on the monitor.
  const anchor=host.querySelector(current.selector);
  const target=current.illustration?anchor?.shadowRoot.querySelector('[data-sim-click]'):anchor;
  if(!target || !target.getClientRects().length){pointer.hidden=true;return;}
  const rect=target.getBoundingClientRect();
  const bounds=host.getBoundingClientRect();
  const x=rect.left+rect.width*(current.menu ? .8 : .5),y=rect.top+rect.height*.5;
  const clip=target.closest('.cad-ribbon-scroll,#drawingScroll,#statusLarge')||host;
  const visible=clip.getBoundingClientRect();
  if(x<visible.left||x>visible.right||y<visible.top||y>visible.bottom){pointer.hidden=true;return;}
  if(pointer.parentNode!==host)host.append(pointer);
  caption.textContent=current.label||'';
  pointer.style.left=(x-bounds.left+host.scrollLeft-host.clientLeft)+'px';
  pointer.style.top=(y-bounds.top+host.scrollTop-host.clientTop)+'px';
  pointer.classList.toggle('to-left',bounds.right-x<Math.max(46,(current.label||'').length*8+40));
  pointer.classList.toggle('up',bounds.bottom-y<44);
  pointer.hidden=false;
}
function refresh(){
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
export function showClickPointer(frame){
  current=action(frame);
  cancelAnimationFrame(pending);
  place();
}
