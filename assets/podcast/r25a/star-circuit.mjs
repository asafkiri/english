// The two spring A papers show the same transformer, contacts and loads.
// Keep the circuit geometry shared. Only narration cues and the close-ups differ.
import {starCircuit as network} from '../a25/star-circuit.mjs';
import {box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const scenes={
 intro:'intact',earths:'trace',a:'trace',b:'intact',
 d:'cutA',e:'cutB',closed:'other',zero:'resultB'
};

// There is a gap between the neutral bus and the metal frame. Highlight
// the gap itself, without drawing a hypothetical conductor in the TT system.
function separate(t){
 const r=8+2*Math.sin(3*t);
 return network(t,'separate')
  +line(548-r,287-r,548+r,287+r,pink,5)+line(548+r,287-r,548-r,287+r,pink,5)
  +text(360,356,'אין גשר איפוס',pink,28);
}

// Follow only the additional L1-to-case fault current. It passes through
// the core once. Its return path in the soil is outside the core.
function leakage(t){
 const r=14+3*Math.sin(t*4);
 let s=network(t,'loop')
  +box(318,43,58,249,'none',gold,29)
  +box(296,3,102,35,'#18374f',gold,8)+text(347,30,'IΔn',gold,27)
  +line(347,38,347,44,gold,3)+line(302,38,302,268,gold,3,'stroke-dasharray="5 9"')
  +box(265,326,190,47,'#483541')+text(360,359,'IΔ ≠ 0',pink,32);
 for(const y of [70,122,174,268])s+=path('M296 '+(y-6)+'l12 12m0 -12l-12 12',gold,4);
 return s+'<circle cx="347" cy="70" r="'+r+'" fill="none" stroke="'+pale+'" stroke-width="4"/>';
}

// Detail only, after the device has sensed a qualifying residual current.
// Opening the linked poles is distinct from breaking A or B upstream.
function openedPoles(t){
 const angle=lerp(t,.1,.75)*Math.PI/9;
 let s=text(117,35,'מהשנאי',pale,29)+text(591,35,'לעומסים',pale,29)
  +box(177,57,364,252,'#122a42',dim,20)
  +box(390,67,73,232,'#483f32',gold,36)
  +box(229,3,119,40,'#18374f',gold,9)+text(288,33,'IΔn',gold,29)
  +path('M348 23H426V67',gold,4)
  +line(288,43,288,273-50*Math.tan(angle),gold,3,'stroke-dasharray="6 7"');
 for(const [i,c] of [pink,gold,sky,mint].entries()){
  const y=99+58*i;
  s+=text(49,y+10,i===3?'N':'L'+(i+1),c,29)
    +line(88,y,238,y,c,6)+line(334,y,625,y,dim,6)
    +text(670,y+10,i===3?'N':'L'+(i+1),pale,29)
    +line(238,y,238+96*Math.cos(angle),y-96*Math.sin(angle),gold,6)
    +dot(238,y,c,8)+dot(334,y,pale,8);
 }
 return s+text(256,349,'הארקת הגנה מקומית','#9be880',28)
  +path('M625 329H465V342m-24 0h48m-39 10h30m-21 10h12','#9be880',4)
  +text(670,339,'PE','#9be880',29)
  +box(8,370,704,53,'#18374f')+text(360,407,'בהפעלת הפחת כל ארבעת הקטבים נפתחים',gold,29);
}

export function starCircuit(t,id){
 if(id==='difference')return separate(t);
 if(id==='contrast')return leakage(t);
 if(id==='tripLeak')return openedPoles(t);
 return network(t,scenes[id]??id);
}
