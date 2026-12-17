// Lesson 5, parts 3 and 4. Illustrative induction motor, not manufacturer data.
// Colors follow the quantities through the motor, the magnetization curve and the coil.
const ink='#edf7ff', slate='#a9c7d8', cyan='#55ebda', gold='#ffbf56', hot='#ff8268';
const round=n=>Math.round(n*10)/10;
const ease=u=>{const f=Math.min(1,Math.max(0,u));return f*f*(3-2*f)};
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,c,w=4,attrs='')=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`;
const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,s,c=ink,size=32)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
const group=(attr,s)=>`<g ${attr}>${s}</g>`;
const rotate=(a,s)=>group(`transform="rotate(${round(a)})"`,s);
const fade=(a,s)=>group(`opacity="${a.toFixed(2)}"`,s);
const repeats=(n,s)=>times(n,i=>rotate(i*360/n,s));
const arrow=(x,y,a,c)=>`<path transform="translate(${x} ${y}) rotate(${a})" fill="${c}" d="M0 0L-20 -10V10Z"/>`;

// Stationary copper windings encircle a cage rotor with a keyway in its shaft.
const stator = repeats(16,path('M0 -161V-174','#4e718b',16)) +
  disc(0,0,166,'#a0bbcd') + disc(0,0,160,'#335871') +
  disc(0,0,148,'#142d40') + disc(0,0,142,'#43647a') +
  repeats(18,path('M0 -105V-130','#1c3547',24) + path('M0 -105V-130','#bc672f',16)
    + path('M0 -105V-130',gold,9)) +
  disc(0,0,100,'#102332');
const hotWinding = repeats(18,path('M0 -105V-130','#e14722',24,'opacity=".6"')+path('M0 -105V-130',hot,14));
const rotor = disc(0,0,93,'#9bb4c3') + disc(0,0,88,'#365165') +
  repeats(20,disc(0,-77,6,'#d1e1ed')) + disc(0,0,65,'#233f57') +
  disc(0,0,39,'#162b3b') + disc(0,0,33,'#c8d6de') + disc(0,0,27,'#7795ab') +
  path('M0 -15V-36','#182633',12) + path('M0 -49V-61',ink,8);

// Two flux paths crossing the air gap and returning through the stator yoke.
// For readability, both the field rotation and the slip are shown in slow motion.
function section(t,field,boost=0,heat=0) {
  const yoke='M-146 -39 A151 151 0 0 1 146 -39 Q146 -20 80 -22 Q0 -30 -80 -22 Q-146 -20 -146 -39Z';
  const loop=path(yoke,cyan,3+3*boost)+arrow(10,-151,0,cyan)+arrow(-42,-24,180,cyan);
  return group('transform="translate(202 215)"',
    stator + rotate(44*t,rotor) +
    (field ? rotate(49*t,loop+group('transform="scale(1 -1)"',loop)) : '') +
    (heat ? fade(heat,hotWinding) : '')
  );
}

function machine(p,t) {
  const hasFlux=p!=='motor';
  const rise=p==='voltage'?ease((t-.5)/4):0;
  const body=section(t,hasFlux,rise);
  if(p==='motor') return body+
    path('M314 133L399 80H459',gold,3)+disc(314,133,7,gold)+
    label(559,89,'סטטור',gold,39)+label(559,133,'החלק הנייח',ink)+
    path('M260 244L398 284H459',slate,3)+disc(260,244,7,ink)+
    label(559,293,'רוטור',ink,39)+label(559,337,'החלק המסתובב',slate);
  if(p==='field') return body+label(550,100,'שדה מסתובב',cyan,36)+
    path('M455 209a95 95 0 0 1 190 0',cyan,6)+arrow(645,225,90,cyan)+
    path('M490 209a60 60 0 0 1 120 0',slate,6)+arrow(610,225,90,slate)+
    label(550,291,'הרוטור מסתובב',ink)+label(550,335,'לאט יותר',slate);
  const meter=(y,name,symbol,c)=>
    label(555,y,name,c)+label(432,y+50,symbol,c,36)
    +path(`M474 ${y+38}h191`,'#274258',18)
    +path(`M474 ${y+38}h${round(146+36*rise)}`,c,18)
    +path(`M620 ${y+22}v32`,ink,3);
  return body+label(554,68,'בתדר קבוע',ink,34)+meter(147,'מתח הזינה','U',gold)+meter(269,'שטף מגנטי','Φ',cyan)
    + label(554,388,'Φ ∝ U / f',ink,38);
}

// A qualitative odd magnetization law only. The same curve drives the trace
// of magnetizing current for a sinusoidal flux. No time scale or limits implied.
const current=phi=>.36*phi+.64*phi**9;
const x=phi=>round(86+521*current(phi)), y=phi=>round(346-260*phi);
const curve=times(82,i=>(i?'L':'M')+x(i/80)+' '+y(i/80));
const guide=(u,c)=>path(`M86 ${y(u)}H${x(u)}V346`,c,3,'stroke-dasharray="7 10"') + disc(x(u),y(u),9,c);

function graph(p,t) {
  const sat=p==='saturation';
  const u=sat ? .8+.2*ease((t-.6)/4.4) : .8*ease(t/3.2);
  const delta=sat?ease((t-2.5)/2):0;
  return label(120,38,'שטף',cyan)+label(37,79,'Φ',cyan,38)+
    label(384,404,'זרם המגנוט',gold,33)+label(235,405,'Iμ',gold,36)+
    path('M86 71V346H664',slate,4)+arrow(86,53,-90,slate)+arrow(683,346,0,slate)+
    path(curve,'#45627a',6)+
    path(curve,cyan,6,sat?'':'pathLength="1" stroke-dasharray="'+Math.min(1,.016+t*.38)+' 2"')+
    (sat?guide(.8,slate):'')+
    guide(u,sat?gold:ink)+
    label(512,47,'אזור הרוויה',cyan)+
    (sat?fade(delta,
      path(`M${x(.8)} ${y(u)}H${x(u)}`,gold,3,'stroke-dasharray="4 8"')+
      path(`M234 ${y(.8)}V${y(u)}`,cyan,6)+path(`M225 ${y(.8)}h18M225 ${y(u)}h18`,cyan,4)+
      path(`M${x(.8)} 284H${x(u)}M${x(.8)} 275v18M${x(u)} 275v18`,gold,6)+
      label(442,191,'מעט שטף נוסף',cyan)+label(442,259,'תוספת זרם גדולה',gold)
    ):label(476,231,'עקומת מגנוט',ink,33))+
    label(637,403,'להמחשה',slate,28);
}

function waves(t) {
  const amp=.8+.2*ease((t-.5)/4);
  const wave=(u,c,w)=>path(times(121,i=>(i?'L':'M')+(60+5*i)+' '+round(223-139*current(u*Math.sin(Math.PI*i/30)))),c,w);
  const f=(t/6)%1;
  return label(360,44,'זרם המגנוט לאורך הזמן',ink,35)+
    path('M60 223H675M60 63V370',slate,3)+arrow(692,223,0,slate)+
    label(33,88,'Iμ',gold,32)+
    wave(.8,'#9dbad0',4)+wave(amp,gold,7)+
    disc(round(60+600*f),round(223-139*current(amp*Math.sin(Math.PI*4*f))),9,ink)+
    path('M91 397H143','#9dbad0',5)+label(238,407,'מתח רגיל',slate)+
    path('M403 397H455',gold,6)+label(542,407,'מתח יתר',gold);
}

function heating(t) {
  const a=ease(t/4);
  return section(t,false,0,a)+label(549,67,'סלילי נחושת',gold,34)
    +path('M310 153L390 137H456',hot,3)+disc(310,153,7,hot)
    +disc(545,154,84,'#2a4358')+disc(545,154,71,'#0c1a28')
    +times(6,i=>rotateCoil(i))+disc(545,154,19,gold)
    +fade(a,times(3,i=>path(`M${506+39*i} 215q${round(12*Math.cos(t*2+i))} 18 0 33t0 34`,hot,6)))
    +label(545,337,'הפסדים לכל פאזה',hot,32)+label(545,389,'P = I²R',ink,40);
}
function rotateCoil(i) {
  const angle=Math.PI*i/3;
  return disc(round(545+44*Math.cos(angle)),round(154+44*Math.sin(angle)),19,'#f0914e');
}

function chain(t) {
  const steps=['מתח יתר','יותר שטף','רוויה אפשרית','זרם מגנוט גדול','התחממות'];
  const colors=[gold,cyan,cyan,gold,hot];
  return section(t,true,1,ease((t-3)/1.8)) + steps.map((s,i)=>{
    const top=55+i*81;
    return fade(.33+.67*ease((t-i*.92+.2)/.9),label(548,top,s,colors[i],34)
      +(i<4?path(`M548 ${top+12}v19m-10 -9l10 10 10-10`,slate,4):''));
  }).join('');
}

export function magnetism(phase,t) {
  switch(phase) {
    case 'motor': case 'field': case 'flux': case 'voltage': return machine(phase,t);
    case 'curve': case 'saturation': return graph(phase,t);
    case 'current': return waves(t);
    case 'heat': return heating(t);
    case 'summary': return chain(t);
    default: throw new Error('Unknown motor diagram: '+phase);
  }
}
