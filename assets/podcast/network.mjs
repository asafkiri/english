// Summer 2018 A, question 1. Keep the same source, busbars and one fault
// as we follow the network. All motion is a function of the audio clock.
const sea = '#54efda', sun = '#ffbf56', ice = '#e5f5ff', sky = '#80cbff';
const base = '#091827', steel = '#7898ad', hot = '#ff8874';
const round = x => +x.toFixed(2);
const ramp = (t,start=0,span=1.5) => round(Math.min(1,Math.max(0,(t-start)/span)));
const group = (alpha,content) => `<g opacity="${round(alpha)}">${content}</g>`;
const wire = (d,c,w=5,extra='') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const ring = (x,y,r,c,w=4,fill='none') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const label = (x,y,s,c=ice,size=32) =>
  `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" fill="${c}" font-size="${size}" font-weight="700">${s}</text>`;

// The moving dash traces a route. Separate tracks end at each winding.
function trace(d,t,c=sea) {
  return wire(d,c,7) + wire(d,ice,7,`stroke-dasharray="11 77" stroke-dashoffset="${round(-t*50%88)}"`);
}
function source(x,y,r) {
  return ring(x,y,r+8,sea,2,'#10343e') + ring(x,y,r,sea,5) + label(x,y+12,'G',ice,36);
}
function transformer(x,y,r,c) {
  const off = r*.52;
  return ring(x-off,y,r,c,4.5)+ring(x+off,y,r,c,4.5);
}
function fault(x,y,t) {
  const p = t%3/3;
  return `<g transform="translate(${x} ${y})">
    ${group(.6*(1-p),ring(0,0,round(29+16*p),hot,3))}
    ${ring(0,0,27,hot,3,'#4f2934')}
    <path d="M2-20 -14 3H-3L-7 21 15-5H4L10-20Z" fill="#ffdb93"/>
  </g>`;
}

function overview(phase,t) {
  const focus = phase==='trace' ? 1 : ramp(t,4,7);
  const rest = `
    ${wire('M117 128V392M117 267H154M212 267H257M117 362H154M212 362H257M257 251V382M257 315H411M411 272V364M411 315H450M508 315H552M552 272V364M552 315H662V360M649 349L662 365 675 349',steel)}
    ${wire('M257 63H411M257 192H411M411 44V211M411 63H450M508 63H552M411 192H450M508 192H552M552 44V211M552 128H662V170M649 159L662 175 675 159',steel)}
    ${[267,362].map(y=>transformer(183,y,19,sky)).join('')}
    ${[63,192,315].map(y=>transformer(479,y,19,sky)).join('')}
    ${label(446,136,'L')}${label(662,105,'M')}${label(303,299,'N')}
    ${label(335,49,'161 kV',ice,28)}${label(604,42,'22 kV',ice,28)}
    ${label(335,395,'115 kV',ice,28)}${label(557,395,'22 kV',ice,28)}`;
  return group(1-.78*focus,rest) + `
    ${wire('M117 74V196M257 44V211',sea,7)}
    ${trace('M83 196H117V128H154 M212 128H256',t)}
    ${source(54,196,29)}${transformer(183,128,19,sun)}
    ${label(115,51,'16 kV',sea,30)}${label(185,95,'T₁',sun,30)}
    ${label(309,140,'K',hot,35)}${fault(257,128,t)}
    ${group(focus,label(67,264,'מקור',sea,30)+label(352,174,'קצר',hot,30))}`;
}

function detail(phase,t) {
  const mirror = phase==='mirror';
  const clock = mirror ? 60 : t;
  const showT = .22+.78*ramp(clock,9);
  const showK = ramp(clock,17);
  const left = `
    ${source(106,166,46)}
    ${label(106,86,'מחולל',sea,34)}
    ${trace('M152 166H286',t)}
    ${wire('M213 106V226',sea,8)}
    ${group(.22+.78*ramp(clock,5),label(213,270,'16 kV',sea,38))}`;
  const right = `
    ${transformer(354,166,45,sun)}
    ${label(354,86,'T₁',sun,36)}
    ${trace('M422 166H556',t)}
    ${wire('M556 106V226',sea,8)}
    ${label(556,270,'161 kV',sea,38)}
    ${label(556,86,'K',hot,36)}
    ${group(showK,fault(556,166,t))}`;
  if (!mirror) {
    return left+group(showT,right)+group(ramp(t,23),
      label(108,330,'היגב המחולל',ice,31)+label(108,377,'X<tspan dy="7" font-size="26">G</tspan>',sea,37)+
      label(356,330,'היגב השנאי',ice,31)+label(356,377,'X<tspan dy="7" font-size="26">T1</tspan>',sun,37)+
      label(596,330,'נקודת הקצר',ice,31)+label(596,377,'K',hot,37));
  }
  return left+right+`
    ${label(120,345,'1.024 Ω',sea,35)}
    ${label(120,388,'בצד המחולל',ice,29)}
    ${wire('M224 334H476M461 322L477 334 461 346',steel,5)}
    ${group(ramp(t,2),trace('M224 334H469',t,sun))}
    ${group(ramp(t,2),label(351,309,'× (161 / 16)²',sun,32))}
    ${group(ramp(t,6),label(595,345,'103.684 Ω',sun,35)+label(595,388,'בצד הקצר',ice,29))}`;
}

function parallel(phase,t) {
  const atK = phase==='lines';
  const compare = phase==='compare';
  const level = atK ? .36+.38*ramp(t,4) : 1;
  const branch = (y,ty) => {
    const d = `M358 ${y}H644`;
    return (atK ? wire(d,steel,6) : trace(d,t,sun)) + label(501,ty,'10 km',ice,29);
  };
  const net = `
    ${source(65,157,32)}
    ${trace('M97 157H176 M274 157H358',t)}
    ${transformer(225,157,32,sun)}
    ${label(225,94,'T₁',sun,34)}
    ${wire('M358 73V241',sea,8)}
    ${group(level,wire('M644 73V241',atK?steel:sun,8)+branch(88,69)+branch(226,266))}
    ${label(358,51,'K',atK?hot:sea,36)}
    ${label(644,51,'L',atK?ice:hot,36)}
    ${label(500,167,'161 kV',ice,32)}
    ${fault(atK?358:644,157,t)}`;
  if (!compare) return net + group(atK?ramp(t,8):1,label(192,357,'Iₖ(K) ≈ 329 A',sea,38))+
    group(atK?0:ramp(t,2),label(540,357,'Iₖ(L) = ?',sun,38));

  // Distinguish the two fault scenarios on a common, zero-based scale.
  // The labels use the rounded values spoken in the recording.
  const row = (id,y,amps,c) => label(67,y+11,`Iₖ(${id})`,c,31)+
    wire(`M132 ${y}H506`,'#203d51',20)+wire(`M132 ${y}h${round(amps*1.1)}`,c,20)+
    label(604,y+11,`≈ ${Math.round(amps)} A`,c,36);
  return net+row('K',313,328.72,sea)+group(ramp(t,3),row('L',383,326.86,sun));
}

// Side view of the rear wheel and crankset. The two sprockets share a
// tangential speed, so the smaller rear sprocket turns the wheel faster.
function gears(phase,t) {
  const high = phase==='high';
  const pitch = 15, front = pitch*32/(2*Math.PI), rear = front*(high?16:36)/32;
  const crank = t*1.55, wheel = crank*front/rear;
  const angle = a => round(180*a/Math.PI%360);
  const x = 182, y = 217, axle = 506;
  const nx = (rear-front)/(axle-x), ny = Math.sqrt(1-nx*nx);
  const tangent = (cx,r,s) => `${round(cx+r*nx)} ${round(y+s*r*ny)}`;
  const chain = `M${tangent(x,rear,-1)}L${tangent(axle,front,-1)}
    A${front} ${front} 0 ${high?1:0} 1 ${tangent(axle,front,1)}
    L${tangent(x,rear,1)}A${rear} ${rear} 0 ${high?0:1} 1 ${tangent(x,rear,-1)}`;
  const spokes = (count,start,end,c,w) => {
    const d = Array.from({length:count},(_,i)=>{
      const a = i*2*Math.PI/count;
      const at = r => `${round(r*Math.cos(a))} ${round(r*Math.sin(a))}`;
      return `M${at(start)}L${at(end)}`;
    }).join('');
    return wire(d,c,w);
  };
  const sprocket = (cx,r,a,c) => `
    <g transform="translate(${cx} ${y}) rotate(${angle(a)})">
      ${ring(0,0,r-8,c,11,'#112b3e')}
      ${ring(0,0,r-18,steel,2)}
      ${spokes(5,12,r-11,c,10)}
      ${spokes(Math.round(r*2*Math.PI/pitch),r-4,r+2,c,7)}
      ${ring(0,0,15,ice,3,'#3e5b71')}
      ${ring(0,0,6,base,3,steel)}
      ${ring(0,10-r,6,base,2,ice)}
    </g>`;
  const pedal = (s,c) => {
    const a = round(axle+111*s*Math.cos(crank)), b = round(y+111*s*Math.sin(crank));
    const d = `M${axle} ${y}L${a} ${b}`;
    return wire(d,base,22)+wire(d,c,14)+wire(`M${a-26} ${b}h52`,base,20)+
      wire(`M${a-22} ${b-2}h44`,c,11)+ring(a,b,4,base,2,steel);
  };
  return `
    ${label(x,44,'גלגל אחורי',sea,31)}
    ${label(axle,44,'דוושות',sun,31)}
    ${wire('M36 363H685','#32526a',7)}
    ${wire('M43 363H677',sky,5,`stroke-dasharray="29 78" stroke-dashoffset="${round(wheel*141%107)}"`)}
    <g transform="translate(${x} ${y}) rotate(${angle(wheel)})">
      ${ring(0,0,135,'#37506b',18)}
      ${ring(0,0,127,ice,4)}
      ${spokes(20,13,125,steel,2)}
      ${wire('M0 -135A135 135 0 0 1 64 -119',sea,12)}
    </g>
    ${pedal(-1,steel)}
    ${wire('M182 217L391 90 506 217 658 93M182 217H506M391 90L373 66',base,22)}
    ${wire('M182 217L391 90 506 217 658 93M182 217H506M391 90L373 66','#3377a4',13)}
    ${wire('M182 213L391 86 506 213 658 89M182 213H506',sky,3)}
    ${sprocket(x,rear,wheel,sea)}
    ${sprocket(axle,front,crank,sun)}
    ${wire(chain,base,10)}
    ${wire(chain,steel,6)}
    ${wire(chain,ice,5,`stroke-dasharray="4 ${pitch-4}" stroke-dashoffset="${round(-crank*front%pitch)}"`)}
    ${pedal(1,sun)}
    ${ring(axle,y,10,ice,3,steel)}
    ${label(x,409,high?'סיבוב מהיר':'סיבוב איטי',sea,31)}
    ${label(axle,409,'אותו קצב דיווש',sun,31)}`;
}

export function network(kind,phase,t=0) {
  const drawing = kind==='gears' ? gears(phase,t)
    : phase==='many'||phase==='trace' ? overview(phase,t)
    : phase==='K'||phase==='mirror' ? detail(phase,t)
    : parallel(phase,t);
  return `<g stroke-linecap="round" stroke-linejoin="round" font-family="Arial,sans-serif">${drawing}</g>`;
}
