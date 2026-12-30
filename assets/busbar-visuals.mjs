// Both views use the original question, in coordinates scaled to 850 px wide.
// The highlight belongs to the walkthrough only. The full-page viewer stays clean.
import * as office from './podcast/office09.mjs';
import * as chain from './podcast/panels09.mjs?v=panels3';

const crops={
  demand:[[64,72,717,286],[294,198,359,31],[294,229,106,31]],
  pf:[[64,75,343,189],[70,198,123,31]],
  other:[[64,193,716,167],[70,229,223,31],[401,229,374,31],[70,291,705,61]],
  hours:[[64,75,237,283],[193,198,100,62],[193,291,100,61]],
  switch:[[240,480,590,93],[763,512,52,25],[254,544,52,24]],
  four:[[334,660,448,266],[340,832,435,46]],
  five:[[334,660,448,266],[340,878,435,45]],
  loop:[[375,374,470,52],[387,387,98,28]],
  heat:[[66,662,277,198],[69,666,130,47],[111,787,49,43]],
  duration:[[252,939,523,62],[594,972,164,27]],
  gap:[[162,999,604,63],[164,1031,309,28]],
  target:[[132,1060,635,40],[134,1065,94,24]],
  path:[[140,600,685,200],[149,679,150,97],[701,640,123,143]],
  source:[[357,143,483,46],[373,147,108,29],[613,144,83,37]],
  copper:[[218,103,488,43],[222,105,111,39],[531,108,128,30]],
  ab:[[204,602,326,112],[218,604,125,53]],
  bc:[[414,602,319,112],[447,604,89,53]],
  breaker:[[250,333,521,37],[341,337,54,29]],
  A:[[206,640,235,158],[245,662,125,110]],
  B:[[394,640,225,158],[452,659,122,114]],
  C:[[610,630,213,169],[664,634,155,136]],
  centres:[[44,423,510,38],[434,428,28,28]],
  span:[[44,423,510,38],[223,428,28,28]],
  section:[[71,395,384,34],[75,399,254,29]],
  max:[[413,487,430,47],[419,493,110,36]]
};
export function scan(image,focus,label) {
  if(!image||!focus)return '';
  const [[x,y,w,h],...marks]=crops[focus];
  const height=850*Number(image.getAttribute('height'))/Number(image.getAttribute('width'));
  const src=image.src.replaceAll('&','&amp;').replaceAll('"','&quot;');
  return `<div class="nt-scan"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="הנתון בשאלת המקור · ${label}"><image href="${src}" width="850" height="${height}"/>${marks.map(([a,b,u,v])=>`<rect x="${a}" y="${b}" width="${u}" height="${v}" fill="#ffce26" fill-opacity=".36" stroke="#ad6200" stroke-width="1.6"/>`).join('')}</svg></div>`;
}

// Use the same geometry, axes and formula source as the two podcast tracks.
// A visual step has no audio dependency and never advances the lesson clock.
const tracks=[office,chain];
const scenes=tracks.map(track=>new Map(track.cues.map(c=>[c[0],c])));
export function cue(number,at) {
  const data=scenes[number-1].get(at);
  if(!data)throw Error('Missing busbar scene '+number+' / '+at);
  return data;
}
export function art(number,at,time) {
  const [,kind,phase]=cue(number,at);
  return tracks[number-1].extra(kind,phase,time);
}
export function renderVisual(el,row,{chapter,image,animate}) {
  const {number}=chapter;
  const {view,at,focus,label}=row;
  el.dataset.view=view;
  el.innerHTML=scan(image,focus,label)+
    `<div class="nt-scan" style="margin-top:.35rem"><svg role="img" aria-label="${label}" direction="ltr" viewBox="0 0 720 430"></svg></div>`;
  const svg=el.lastElementChild.firstElementChild;
  if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches||!svg.animate) {
    svg.innerHTML=art(number,at,6);
    return;
  }
  // The player may finish all animations when the learner checks an answer,
  // enlarges the drawing or opens the original exercise.
  const duration=4000;
  const motion=svg.animate([{opacity:.8},{opacity:1,offset:.05},{opacity:1}],{duration});
  let lastFrame=-1,lastContent='';
  function paint(){
    if(!svg.isConnected)return;
    const done=motion.playState==='finished'||!!svg.closest('.en-stopped');
    const frame=done?duration/100:Math.floor((motion.currentTime||0)/100);
    if(frame!==lastFrame){
      const content=art(number,at,frame/10);
      if(content!==lastContent)svg.innerHTML=content;
      lastContent=content; lastFrame=frame;
    }
    if(!done&&motion.playState==='running')requestAnimationFrame(paint);
  }
  paint();
}
