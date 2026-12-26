import * as pavement from './lux01/pavement.mjs';
import * as field from './lux01/geometry.mjs';
import * as street from './lux01/street.mjs';
import * as sphere from './lux01/solid.mjs';

const segments=[pavement,field,street,sphere];
// The recording omits the aside between two pauses in the IK explanation.
// Use the same clock transformation for jumps, chapter buttons and frames.
const clock = raw => raw < 936.766 ? raw : Math.round((raw - 3.414)*1000)/1000;
const scenes=segments.flatMap(part=>part.rows.map((row,local)=>({part,local,row})));
export const sections=segments.map((part,i)=>[
  clock(part.rows[0][0]), ['הפנס','הזווית','הרחוב','יישומים'][i]
]);
export const cues=scenes.map(({row:[time,title,note,tex,page]},index)=>[
  clock(time),'outdoor',index,title,note,tex,page?{page,detail:''}:undefined
]);
export const chapters=cues.map(([start,,,title])=>[start,title]);
export function onCue(panel){
  panel.querySelector('.pod-explain').scrollTop=0;
  const svg=panel.querySelector('.pod-drawing');
  svg.classList.add('outdoor-light');
  svg.setAttribute('viewBox','0 0 720 410');
}
export function commonScene(kind,phase,seconds){
  const {part,local}=scenes[phase];
  const t=Math.min(seconds,20);
  const review=part===sphere ? local-sphere.recap : -1;
  // Revisit the same overhead triangle and normalized polar plot from chapter 2.
  const body=review===1 ? field.render(8,t*1.4) :
    review===3 ? field.render(42,t*2.5) :
    review>=0 ? pavement.closing(review,t) : part.render(local,t);
  return '<svg width="720" height="410" overflow="hidden"><rect width="720" height="410" fill="#f2f7fc"/>'+body+'</svg>';
}
