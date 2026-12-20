import {arrow, mint, gold, sky, path, text} from './board.mjs';

// On the first pass the narration names the axes. Reveal the totals only
// when those values are actually calculated, including after a seek.
export function powerTriangle(t,id){
 const total=id==='total', summed=id==='magnitude'||id==='hypotenuse';
 const P=total?'250.64 kW':summed?'935.55 kW':'P · kW';
 const Q=total?'81.85 kvar':summed?'401.03 kvar':'Q · kvar';
 const S=id==='hypotenuse'?'1017.88 kVA':'S · kVA';
 const x=85,y=338,right=554,dy=total?153:summed?201:258;
 const a=Math.atan2(dy,right-x);
 return arrow(x,y,right,y,mint,t)+arrow(right,y,right,y-dy,gold,t,.35)
  +arrow(x,y,right,y-dy,sky,t,.7)
  +path('M530 338v-24h24',sky,3)
  +path('M178 338A93 93 0 0 0 '+(x+93*Math.cos(a))+' '+(y-93*Math.sin(a)),mint,4)
  +text(218,y-9,'φ',mint,25)+text(315,392,P,mint)+text(559,y-dy-32,Q,gold,27)
  +text(251,y-dy*.6-31,S,sky);
}
