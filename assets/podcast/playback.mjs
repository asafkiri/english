// One transport per audio element. A classroom podcast can replace its source
// between parts, while recorded exams also link to the original question.
export function playbackControls(audio,{skipSeconds=10,seekLabel}={},showQuestion){
 const stage=audio.parentElement,document=audio.ownerDocument;
 const timeline=buildTimeline(audio,seekLabel);
 const row=document.createElement('div');
 row.className='pod-playback';
 if(showQuestion){
  timeline.className+=' exam-timeline';
  row.className+=' exam-narration-controls';
 }
 row.setAttribute('role','group');
 row.setAttribute('aria-label','ניווט בשיעור המוקלט');
 stage.append(timeline,row);
 const button=(name,action)=>{
  const b=document.createElement('button');
  b.type='button';b.className='btn';b.textContent=name;b.onclick=action;
  row.append(b);
  return b;
 };
 // Use the same media clock as the drawing, including when paused or at 2×.
 function skip(delta){
  audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+delta));
 }
 const back=button('אחורה '+skipSeconds+' שניות',()=>skip(-skipSeconds));
 const toggle=button('הפעל',()=>{
  if(!audio.paused && !audio.ended)return audio.pause();
  if(audio.ended)audio.currentTime=0;
  return audio.play().catch(sync);
 });
 const forward=button('קדימה '+skipSeconds+' שניות',()=>skip(skipSeconds));
 if(showQuestion){
  const paper=button('השאלה המלאה',()=>showQuestion(paper));
  paper.setAttribute('aria-haspopup','dialog');
 }
 // The question viewer, quizzes and system media controls can also pause playback.
 function sync(){
  const playing=!audio.paused && !audio.ended;
  toggle.textContent=playing?'עצור':audio.currentTime>0 && !audio.ended?'המשך':'הפעל';
  toggle.setAttribute('data-playing',String(playing));
  back.disabled=forward.disabled=!canSeek(audio);
 }
 for(const event of ['loadstart','loadedmetadata','durationchange','play','pause','seeking','seeked','ended','emptied','error']){
  audio.addEventListener(event,sync);
 }
 sync();
 // Leave the browser player available until the alternative controls are ready.
 audio.controls=false;
}

function canSeek(audio){
 return !audio.error && Number.isFinite(audio.duration) && audio.duration>0;
}

function buildTimeline(audio,label){
 const document=audio.ownerDocument;
 const bar=document.createElement('div');
 bar.className='ls-times pod-timeline';
 bar.dir='ltr';
 const elapsed=document.createElement('span'),total=document.createElement('span');
 const slider=document.createElement('input');
 slider.type='range';
 slider.min='0';
 slider.step='1';
 slider.setAttribute('aria-label',label || 'מיקום בהקלטה');
 bar.append(elapsed,slider,total);
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 let previewing=false;
 function paint(t){
  const duration=slider.disabled?0:audio.duration;
  const seconds=Math.min(duration,Math.max(0,t));
  elapsed.textContent=clock(seconds);
  total.textContent=duration?clock(duration):'--:--';
  slider.setAttribute('aria-valuetext',elapsed.textContent+' מתוך '+total.textContent);
  slider.style.setProperty('--done',(duration?100*seconds/duration:0)+'%');
 }
 function follow(){
  if(previewing)return;
  const t=slider.disabled?0:audio.currentTime;
  slider.value=String(t);
  paint(t);
 }
 function reset(){
  previewing=false;
  slider.disabled=!canSeek(audio);
  slider.max=slider.disabled?'1':String(Math.ceil(audio.duration));
  follow();
 }
 // Preview under the finger. Seek just once on release, even for a long drag.
 slider.oninput=()=>{
  previewing=true;
  paint(Number(slider.value));
 };
 // Touch WebKit can deliver input and release without a change event.
 slider.onpointerup=slider.ontouchend=slider.onchange=()=>{
  if(!previewing)return;
  previewing=false;
  if(canSeek(audio))audio.currentTime=Math.min(audio.duration,Number(slider.value));
  follow();
 };
 slider.onpointercancel=slider.ontouchcancel=slider.onblur=reset;
 for(const event of ['timeupdate','seeking','seeked','ended','play','pause'])audio.addEventListener(event,follow);
 for(const event of ['loadstart','loadedmetadata','durationchange','emptied','error'])audio.addEventListener(event,reset);
 reset();
 return bar;
}
