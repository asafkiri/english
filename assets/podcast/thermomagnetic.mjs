// A schematic cutaway. Both sensors carry the same current in series;
// mechanically, either can release the same pair of contacts.
const paper='#eff8ff', muted='#a8c5d8', dark='#081928', cyan='#54efda';
const gold='#ffbf56', blue='#78c7ff', hot='#ff8364', steel='#66859e';
const round=n=>Math.round(n*10)/10;
const ease=n=>{ const u=Math.max(0,Math.min(1,n)); return u*u*(3-2*u) };
const line=(d,c,w,props='')=>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${props}/>`;
const text=(x,y,s,c,size=33)=>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${c}" direction="rtl" text-anchor="middle">${s}</text>`;
const rect=(x,y,w,h,r,c,edge='none',sw=2)=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="${sw}"/>`;
const dot=(x,y,r,c,edge='none',sw=2)=>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${sw}"/>`;
const paint=`<defs>
  <linearGradient id="tm3metal">
    <stop stop-color="#47667e"/><stop offset=".38" stop-color="#d9edf7"/>
    <stop offset=".73" stop-color="#799bb0"/><stop offset="1" stop-color="#48687e"/>
  </linearGradient>
  <linearGradient id="tm3copper">
    <stop stop-color="#9d542c"/><stop offset=".42" stop-color="#ffd99c"/>
    <stop offset=".81" stop-color="#ea914c"/><stop offset="1" stop-color="#b05c2a"/>
  </linearGradient>
</defs>`;
const metal='url(#tm3metal)', copper='url(#tm3copper)';

// A fixed-length circular arc keeps the bimetallic strip from visibly
// stretching as its two layers heat at different rates.
function strip(theta,heat,t,trace) {
  const tip=offset=>{
    if (!theta) return [251,129+offset];
    const r=175/theta-offset;
    return [round(76+r*Math.sin(theta)),round(129+offset+r*(1-Math.cos(theta)))];
  };
  const arc=offset=>`M76 ${129+offset}`+
    (theta?`A${round(175/theta-offset)} ${round(175/theta-offset)} 0 0 1 ${tip(offset).join(' ')}`:'H251');
  const [x,y]=tip(0);
  const braid=`M${x} ${y}C${x+38} ${y+7} 268 105 299 129`;
  let svg=line(braid,'#9d6239',15)+line(braid,'#ffd094',9,'stroke-dasharray="2 9"')+
    line(arc(-7),gold,13)+line(arc(7),'#accbdc',13);
  if(heat>0) {
    svg+=line(arc(0),hot,33,`opacity="${round(.45*heat)}"`)+
      line(arc(-7),hot,13,`opacity="${round(.95*heat)}"`);
    for(let i=0;i<3;i++){
      const drift=round(10*Math.cos(i+2.8*t));
      svg+=line(`M${118+35*i} ${111+i*8}q${drift} -12 0 -23t0 -23`,hot,6,`opacity="${round(heat)}"`);
    }
  }
  return svg+trace(arc(0)+braid.slice(braid.indexOf('C')))+dot(76,129,10,'#cc8547',paper,3)+dot(x,y,10,'#cc8547',paper,3);
}

// The insulated push points and the shared latch are mechanical, not a
// second electrical path. The latch can return while the arm stays open.
function latch(travel,accent) {
  const d=round(21*travel);
  const c=travel>.2?accent:steel;
  return `<g transform="translate(0 ${d})">`+
    rect(349,142,22,120,6,metal)+rect(337,142,46,17,6,c,muted)+
    rect(203,226,22,37,5,metal)+rect(188,221,52,13,6,c,muted)+
    rect(532,239,22,22,5,metal)+rect(518,233,50,13,6,c,muted)+
    rect(185,254,386,23,10,'#354f64',c,4)+
    line('M201 261H555',c,4)+dot(360,265,13,dark,c,4)+dot(360,265,6,muted)+'</g>'+
    text(360,333,'מנגנון שחרור משותף',travel>.2?accent:muted,31);
}

function solenoid(field,stroke,trace) {
  const dy=round(stroke);
  let svg='';
  if(field>0) {
    // Loops return around the coil, along each side of the iron core.
    for(const offset of [0,24]) {
      const x=446-offset, y=62-offset/2;
      svg+=line(`M540 85C${x} ${y} ${x} ${240+offset/2} 540 209V85
        M546 85C${1086-x} ${y} ${1086-x} ${240+offset/2} 546 209V85`,blue,4,
        `opacity="${round(field*.9)}"`);
    }
  }
  let front='';
  for(let i=0;i<5;i++) {
    const y=105+19*i;
    if(i<4)svg+=line(`M596 ${y+10}L490 ${y+19}`,'#9c562d',12);
    const turn=`M490 ${y}Q543 ${y+15} 596 ${y+10}`;
    front+=line(turn,'#512f1e',18)+line(turn,copper,13)+trace(turn);
  }
  return svg+rect(514,98,58,107,8,'#26425a','#557891',3)+
    rect(530,87+dy,26,121,5,metal)+rect(521,79+dy,44,39,5,metal,field>.2?blue:muted)+
    rect(522,201+dy,42,13,5,metal,field>.2?blue:muted)+front;
}

export function thermomagnetic(phase,t) {
  const release=phase==='release', trip=phase==='trip';
  const thermal=phase==='thermal'||release, magnetic=phase==='coil'||trip;
  const lift=release?ease((t-.85)/.8):trip?ease((t-.44)/.42):0;
  const push=release?ease(t/.9):trip?ease((t-.16)/.36):0;
  const travel=push*(1-(trip?ease((t-.9)/.65):ease((t-2.5)/8)));
  const stroke=trip?20*ease(t/.16)*(1-ease((t-.9)/.65))+21*travel:0;
  const heat=release?1-ease((t-2.5)/9):thermal?ease(t/4):0;
  const bend=release?1.03*(1-ease((t-2.5)/8))+.37*travel:thermal?1.03*ease((t-1)/9):0;
  const field=trip?1-ease((t-.55)/.6):magnetic?ease(t/1.5):0;
  const accent=thermal?hot:magnetic?blue:cyan;
  const open=lift>.01;
  const wire=open?steel:gold;
  // Oscillating marks identify the series path, with no implied DC polarity.
  const trace=d=>open?'':line(d,paper,5,`stroke-dasharray="4 32" stroke-dashoffset="${round(29*Math.sin(3*t))}"`);
  const arm='M299 129H419';
  const inlet='M18 129H77', upper='M419 129H455L490 105', exit='M596 191H701';
  const state=open?'המגעים נפתחו':'המגעים סגורים';
  const message=thermal?'עומס יתר · השהיה':magnetic?'קצר · ניתוק מהיר':'מסלול הזרם';
  const screw=(x,y)=>dot(x,y,18,metal,dark,3)+line(`M${x-6} ${y+6}l12 -12`,dark,5);
  return paint+
    text(156,35,'פס דו־מתכתי',magnetic?muted:hot)+
    text(360,35,'מגעים',open?cyan:paper)+text(547,35,'סליל',thermal?muted:blue)+
    rect(19,53,682,298,24,'#102638','#37576f',4)+latch(travel,accent)+
    line(inlet,gold,15)+trace(inlet)+strip(bend,heat,t,trace)+
    line(upper,wire,13)+trace(upper)+line(exit,wire,13)+trace(exit)+
    solenoid(field,stroke,trace)+screw(37,129)+screw(681,191)+
    dot(419,129,14,dark,wire,6)+
    `<g transform="rotate(${round(-31*lift)} 299 129)">`+
    line(arm,'#60422e',23)+line(arm,gold,15)+trace(arm)+dot(419,129,10,paper)+'</g>'+
    dot(299,129,17,metal,dark,3)+dot(299,129,7,dark)+
    rect(19,366,682,59,16,'#142c41')+
    text(526,406,message,accent,32)+line('M350 381V411','#416079',3)+
    text(186,406,state,open?cyan:paper,32);
}
