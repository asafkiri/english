// A short look at the completed diagram, only at measured gaps in speech.
// All coordinates refer to unmodified audio time. No synthetic media timeline.
export function observation(panel,audio,stops,signal) {
  if (!stops?.length) return;
  const doc = panel.ownerDocument, stage = panel.parentElement;
  const bar = doc.createElement('div');
  bar.className = 'pod-observe';
  bar.innerHTML = '<label><input type="checkbox" checked> זמן להתבונן</label>'+
    '<span role="status" aria-live="polite"></span>'+
    '<button type="button">חזרה לשלב</button>';
  const toggle = bar.querySelector('input'), status = bar.querySelector('span');
  const button = bar.querySelector('button');
  const preference = 'power.theory.observe';
  try { toggle.checked = localStorage.getItem(preference) !== 'off'; } catch {}
  const on = (el,name,fn) => el.addEventListener(name,fn,{signal});
  panel.querySelector('.pod-board').after(bar);
  let previous = audio.currentTime || 0, timer, tick, start = 0, holding = false;
  function cancel() {
    clearTimeout(timer);
    clearInterval(tick);
    holding = false;
    bar.classList.remove('is-holding');
    status.textContent = '';
    button.textContent = 'חזרה לשלב';
    previous = audio.currentTime || 0;
  }
  function resume(){
    cancel();
    if (!signal.aborted && audio.paused && !audio.ended && !audio.seeking &&
        !doc.hidden && panel.isConnected && !stage.querySelector('dialog[open]'))
      audio.play().catch(cancel);
  }
  on(toggle,'change',()=>{
    try { localStorage.setItem(preference,toggle.checked?'on':'off'); } catch {}
    if (holding && !toggle.checked) resume();
  });
  on(button,'click',()=>{
    if (holding) { cancel(); return; } // Leave it paused until the regular play button.
    if (audio.readyState && Number.isFinite(audio.duration)) audio.currentTime = start;
  });
  // Scrubbing, user-initiated controls, navigating away or opening the atlas
  // cancels a pending resume. Never restart a different part of a lesson.
  for (const e of ['seeking','seeked','play','emptied','ended','error','loadstart']) on(audio,e,cancel);
  for (const e of ['input','click']) on(stage,e,event=>{
    if (holding && !bar.contains(event.target)) cancel();
  });
  on(doc,'visibilitychange',cancel);
  signal.addEventListener('abort',()=>{cancel();bar.remove()},{once:true});
  cancel();
  return (time,from) => {
    start = from;
    if (button.disabled === !!audio.readyState) button.disabled = !audio.readyState;
    const last=previous;
    previous=time;
    if (!toggle.checked || holding || audio.paused || audio.ended || audio.seeking ||
        time<=last || time-last>.38 || doc.hidden) return;
    // A missed frame is preferable to interrupting the next spoken sentence.
    if (!stops.some(s=>last<s && time>=s && time-s<.12)) return;
    holding=true;
    audio.pause();
    bar.classList.add('is-holding');
    button.textContent='להישאר כאן';
    let left=3;
    status.textContent='ממשיכים בעוד 3';
    tick=setInterval(()=>{ if (--left>0) status.textContent='ממשיכים בעוד '+left; },1000);
    timer=setTimeout(resume,3000);
  };
}
