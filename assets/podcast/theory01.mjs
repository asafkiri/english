import * as pavement from './lux01/pavement.mjs?v=2';
import * as field from './lux01/geometry.mjs?v=2';
import * as street from './lux01/street.mjs?v=2';
import * as sphere from './lux01/solid.mjs?v=2';

// Source seconds, end, inserted pause. Keep a reading pause at the plan
// diagram where the transverse offset has to be subtracted before doubling.
const cuts=[[675.04,679.365,1.65],[697.795,698.305,0],[835.189,839.071,0],
  [860.73,862.874,0],[915.72,918.477,0]];
const clock=raw=>Math.round(1000*cuts.reduce((s,[from,to,gap])=>raw>=to?s-(to-from-gap):s,raw))/1000;
export const framesPerSecond=24;
const scenes=[pavement,field,street,sphere].flatMap(part=>part.rows.map((row,local)=>({part,local,row})));
export const sections=[[0,'הפנס'],[field.rows[0][0],'הזווית'],[street.rows[0][0],'הרחוב'],
  [sphere.wheelStart,'הגלגל'],[sphere.solution,'הפתרון'],[sphere.summary,'סיכום']].map(([s,title])=>[clock(s),title]);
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
const views={closing:pavement.closing,plan:t=>field.render(8,t),polar:t=>field.render(42,t*1.8)};
export function commonScene(kind,phase,seconds){
  const {part,local}=scenes[phase];
  const t=Math.max(0,Math.min(seconds,20));
  const body=part.render(local,t,cues[phase][0]+t,views);
  return '<svg width="720" height="410" overflow="hidden"><rect width="720" height="410" fill="#f2f7fc"/>'+body+'</svg>';
}
