// Balanced three-phase capacitor bank. The three supply nodes stay in place
// when the branches move from line-to-line to a common (floating) point.
const white='#f0f9ff', ink='#091827', muted='#a9c6da', wire='#6886a0';
const teal='#54efda', blue='#79bdff', gold='#ffbf56', violet='#c7acff';
const round=n=>+n.toFixed(2);
const ease=n=>{ const v=Math.max(0,Math.min(n,1)); return v*v*(3-2*v); };
const path=(d,c,w=5,attrs='')=>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const dot=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const label=(x,y,s,c=white,n=32)=>
  `<text x="${x}" y="${y}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" text-anchor="middle" font-size="${n}" font-weight="bold" fill="${c}">${s}</text>`;
const sub=s=>`<tspan dy="8" font-size="25">${s}</tspan>`;
const flow=(d,offset)=>path(d,white,4,`stroke-dasharray="6 32" stroke-dashoffset="${round(-offset)}"`);

// The highlighted segments start at the two plates and reach their terminals.
// Keep the dielectric gap open even in the current view.
function capacitor([x,y],[bx,by],color,progress,offset,small) {
  const dx=bx-x,dy=by-y,angle=round(Math.atan2(dy,dx)*180/Math.PI);
  const h=round(Math.hypot(dx,dy)/2), a=small?6:9, b=small?19:26;
  const leads=`M${-h} 0H${-a}M${a} 0H${h}`;
  const plates=`M${-a} ${-b}V${b}M${a} ${-b}V${b}`;
  let out=path(leads,wire)+path(plates,muted,6);
  if(color) {
    const reach=round(a+(h-a)*progress);
    const trace=`M${-reach} 0H${-a}M${a} 0H${reach}`;
    out+=path(trace,color,18,'opacity=".13"')+path(trace,color,8)
      +path(plates,color,15,'opacity=".16"')+path(plates,color,7);
  }
  if(offset!=null) out+=flow(leads,offset);
  return `<g transform="translate(${(x+bx)/2} ${(y+by)/2}) rotate(${angle})">${out}</g>`;
}

function diagram(star,mode,t,small=false) {
  // In the current view the markers oscillate in three phases. With this
  // choice of reference I12 leads I1 by 30° and has 1/√3 of its amplitude.
  const current=mode==='I', tour=mode==='';
  // Pause on each pair of terminals. In the longer star-voltage discussion
  // follow all three equal branch voltages without changing the diagram.
  const rotate=star && !small && mode==='V';
  const n=tour ? Math.min(3,Math.floor(t/4)) : rotate ? Math.min(2,Math.floor(t/12)) : 0;
  const p=current?1:ease((t-(rotate?12:4)*n)/2.2);
  const color=current?teal:star?blue:violet;
  const phases=small ? [[68,94],[284,94],[176,262]] : [[140,106],[410,106],[275,340]];
  const centre=small?[176,150]:[275,184];
  const leads=['M26 106H140','M463 106H410','M275 393V340'];
  const labels=small ? [[35,104],[317,104],[215,277]] : [[49,79],[447,79],[231,397]];
  const angle=t*1.65;
  let out='';
  const selected=new Set();
  for(let i=0;i<3;i++) {
    const end=star?3:(i+1)%3;
    const active=n===i||n===3;
    const phi=angle-i*2*Math.PI/3;
    if(active){selected.add(i);selected.add(end);}
    if(!small) {
      const strong=current&&i===0;
      out+=path(leads[i],strong?gold:wire,strong?10:5);
      if(current) out+=flow(leads[i],34*Math.sin(phi));
    }
    const offset=star?34*Math.sin(phi):34/Math.sqrt(3)*Math.sin(phi+Math.PI/6);
    out+=capacitor(phases[i],star?centre:phases[end],active?color:null,n===3?1:p,current?offset:null,small);
  }
  const nodes=star?[...phases,centre]:phases;
  nodes.forEach(([x,y],i)=>{
    const strong=selected.has(i);
    if(strong) out+=dot(x,y,round(19+4*Math.sin(t*1.7)),color,round(.32*(n===3?1:p)));
    out+=dot(x,y,12,ink)+dot(x,y,8,strong?color:muted);
    if(i<3) out+=label(...labels[i],'L'+(i+1),strong?white:muted,small?28:32);
  });
  if(star) out+=label(centre[0]+33,centre[1]+30,'O',blue,30);
  return out;
}

function compare(u,t,ratio) {
  // The ratio is revealed separately from the question, also in reduced motion.
  const trackTime=ratio?t+3:t;
  const side=(star,x)=>{
    const c=star?blue:violet;
    let art=label(176,45,star?'כוכב':'משולש',c,35)+diagram(star,'V',trackTime,true)
      +label(176,326,star?`≈ ${round(u/Math.sqrt(3))} V`:`${u} V`,c,36);
    if(!ratio) return `<g transform="translate(${x} 0)">${art}${label(176,391,star?'L1 – O':'L1 – L2',muted,32)}</g>`;
    let blocks=label(70,395,star?'3C':'C',gold,34);
    for(let j=0;j<(star?3:1);j++) {
      const pct=ease((t-j*.85)/.7);
      blocks+=`<rect x="${121+59*j}" y="369" width="${round(pct*51)}" height="26" rx="6" fill="${gold}"/>`;
    }
    art+=`<g opacity="${round(ease(t/.65))}">${blocks}</g>`;
    return `<g transform="translate(${x} 0)">${art}</g>`;
  };
  return side(true,0)+side(false,368)+path('M360 30V398','#274057',3);
}

export function connections(phase,t) {
  const [key,voltage='400']=phase.split(':');
  const u=Number(voltage);
  if(key==='compare'||key==='ratio') return compare(u,t,key==='ratio');
  const star=key.startsWith('star'), mode=key.slice(star?4:5);
  const c=star?blue:violet;
  let out=diagram(star,mode,t);
  if(mode==='I') {
    // Label the supply wire separately from the selected capacitor branch.
    return out+label(85,55,'I'+sub('C'),gold,38)
      +label(star?236:275,star?102:54,'I'+sub('ph'),teal,38)
      +label(586,92,'זרם הקו',gold,35)+label(586,148,'I'+sub('C'),gold,42)
      +path('M497 207H672','#36536d',3)
      +label(586,270,'זרם בקבל',teal,35)+label(586,326,'I'+sub('ph'),teal,42);
  }
  out+=label(589,80,star?'Y':'Δ',c,62)+label(589,126,star?'כוכב':'משולש',white,36)
    +path('M500 157H678','#36536d',3);
  if(mode==='V') {
    out+=label(589,214,'המתח על',muted)+label(589,253,'קבל אחד',muted)
      +label(589,314,'U'+sub('ph'),c,39)
      +label(589,382,star?`≈ ${round(u/Math.sqrt(3))} V`:`${u} V`,c,35);
  } else {
    const n=Math.floor(t/4);
    out+=label(589,222,star?'מפאזה לנקודה':'בין שתי',muted)+label(589,260,star?'המשותפת':'פאזות',muted)
      +label(589,344,n>=3?'שלושה קבלים':`L${n+1} – ${star?'O':'L'+((n+1)%3+1)}`,c,n>=3?30:37);
  }
  return out;
}
