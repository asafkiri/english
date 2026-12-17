// Side elevation of the horizontal workplane. All lengths are illustrative.
// The ray, the angle from the vertical and the illuminated point share one triangle.
const ink='#eff8ff', muted='#a6bed0', mint='#54efda', gold='#ffbf56', sky='#70bcff', purple='#d1b5ff';
const n=x=>Math.round(10*x)/10;
const line=(d,c,w=4,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const fill=(d,c,opacity=1)=>`<path d="${d}" fill="${c}" opacity="${opacity}"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,word,c,size=35)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(word)?'rtl':'ltr'}" fill="${c}" font-size="${size}" font-weight="700">${word}</text>`;
const ease=u=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,u)));
const both=(draw)=>[0,1].map(draw).join('');

function lamp(x,y){
  return `<g transform="translate(${x} ${y})">`
    +line('M0 -49V-29','#6385a4',9)
    +fill('M-42 -2L-22 -30Q-20 -34 -14 -34H14Q20 -34 22 -30L42 -2Z','#668aa9')
    +fill('M-10 -34H14Q20 -34 22 -30L42 -2H8Z','#3e6384')
    +line('M-40 -3H40','#ffdb90',8)+circle(0,0,10,'#fff3bf')+'</g>';
}

function desk(){
  return fill('M60 337H660V352H60ZM83 352H97V417H83ZM623 352H637V417H623Z','#385475')
    +line('M53 336H667','#a8c5db',5)
    +fill('M372 326H455L473 332L491 326H574V334H372Z','#cedfef')
    +line('M620 301l-5-28M630 301l9-38',gold,6)
    +fill('M602 293H647L641 333H608Z','#407fa1')
    +line('M608 301H642',sky,4);
}

// Two similar pencils of rays. On a screen normal to the axis, doubling
// both side lengths of the lit patch multiplies its area by four.
function inverseSquare(t) {
  const u=ease((t-.4)/2.1);
  return both(i=>{
    const x=i?535:185, factor=i?n(1+u):1, y=n(63+126*factor), w=n(58*factor);
    const shift=n(11*factor), depth=n(22*factor);
    const distance=factor===2?'2r':factor===1?'r':factor.toFixed(1)+' r';
    const light=factor===2?'E / 4':factor===1?'E':(1/factor**2).toFixed(2)+' E';
    let out=fill(`M${x} 63L${x-w} ${y}h${2*w}Z`,gold,.19)
      +line(`M${x-w} ${y}L${x} 63L${x+w} ${y}`,gold,3)
      +line(`M${x} 65V${y-depth/2}`,ink,3,'stroke-dasharray="6 10"')
      +lamp(x,63)
      +fill(`M${x-w} ${y}h${2*w}l${shift} -${depth}h${-2*w}Z`,'#ffd070',Math.max(.35,1/factor**2))
      +line(`M${x-w} ${y}h${2*w}`,gold,6)
      +label(x-105,n(75+(y-63)/2),distance,sky,37);
    if(factor===2) out+=line(`M${x} ${y}l${shift} -${depth}M${x-w+shift/2} ${y-depth/2}h${2*w}`,'#332610',4);
    return out+label(x,394,light,i?gold:ink,42);
  });
}

// Each ribbon has the same width perpendicular to its parallel rays.
// At 60° from the normal, the footprint spans twice the width on the desk.
function footprint(t){
  const a=ease((t-.6)/3.6)*Math.PI/3;
  return both(i=>{
    const theta=i?a:0, c=Math.cos(theta), s=Math.sin(theta);
    const x=i?545:160, y=290, distance=194, half=48;
    const end=u=>n(x+u*half/c), start=u=>n(x-distance*s+u*half*c);
    const top=u=>n(y-distance*c-u*half*s);
    const vector=u=>`M${start(u)} ${top(u)}L${end(u)} ${y}`;
    return label(i?515:160,44,i?'פגיעה באלכסון':'פגיעה ישרה',ink,33)
      +fill(`${vector(-1)}H${end(1)}L${start(1)} ${top(1)}Z`,gold,.19)
      +line(`M${x} ${y}V86`,muted,3,'stroke-dasharray="7 10"')
      +[-1,-.5,0,.5,1].map(k=>line(vector(k),gold,3,`stroke-dasharray="22 14" stroke-dashoffset="${n(-24*t%36)}"`)).join('')
      +line(`M${start(-1)} ${top(-1)}L${start(1)} ${top(1)}`,ink,8)
      +line(`M${x-144} ${y}h288`,'#577696',5)
      +line(`M${end(-1)} ${y}H${end(1)}`,gold,10)
      +`<ellipse cx="${x}" cy="343" rx="${n(half/c)}" ry="25" fill="${gold}" fill-opacity="${n(.95*c)}"/>`
      +label(x,413,i&&a===Math.PI/3?'כתם רחב פי 2':'כתם האור',gold,32)
      +label(i?632:275,158,Math.round(180*theta/Math.PI)+'°',purple,36);
  });
}

function geometry(phase,t) {
  const target=phase==='target', legs=phase==='legs', vary=phase==='vary', cube=phase==='cube';
  const x=178, y=75, h=261, d=vary?n(239+141*Math.cos(Math.PI*t/4)):295;
  const end=x+d, a=Math.atan2(d,h), c=Math.cos(a), s=Math.sin(a);
  const focus=target?ease((t-3)/2.4):1;
  const edge=n(232-209*focus);
  const ray=`M${x} ${y}L${end} 336`;
  const hColour=phase==='diagonal'?muted:mint;
  const rColour=legs?muted:gold;
  let out=line('M57 22H665','#385475',6)
    +fill(`M${x} ${y}L${n(end-edge-150*(1-focus))} 336H${n(end+edge-62*(1-focus))}Z`,gold,.18)
    +desk();
  if (!target) {
    const arc=`M${x} ${y+78}A78 78 0 0 0 ${n(x+78*s)} ${n(y+78*c)}`;
    out+=line(`M${x} ${y}V336`,hColour,5,legs?'':'stroke-dasharray="13 10"')
      +line(`M${x} 313h23v23`,hColour,3)+label(x-40,225,'h',hColour,43)
      +fill(arc+`L${x} ${y}Z`,purple,.13)+line(arc,purple,5)
      +label(n(x+128*Math.sin(a/2)),n(y+128*Math.cos(a/2)+12),'α',purple,40)
      +label(n(x+d*.56+30*c),n(y+h*.56-30*s+6),'r',rColour,43);
    if (legs) out+=line(`M${x} 336H${end}`,sky,6)+label((x+end)/2,403,'מרחק אופקי',sky);
    if (phase==='ratio') out+=label(546,123,'cos α = h / r',ink,38);
    if (vary) out+=label(537,105,'גובה קבוע',mint)+label(537,160,`α = ${Math.round(180*a/Math.PI)}°`,purple,38);
    if (cube) {
      out+=label(560,80,'זווית הפגיעה',purple,31)+label(560,126,'cos α',purple,36)
        +label(560,188,'השפעת המרחק',gold,31)+label(560,233,'cos² α',gold,36);
    }
  }
  out+=`<g opacity="${n(focus)}">`+line(ray,rColour,5)
    +line(ray,ink,6,`stroke-dasharray="24 450" stroke-dashoffset="${n(-t*95%474)}"`)
    +circle(end,336,15,'#091827')+circle(end,336,9,ink)+label(end,402,'A',ink,43)+'</g>';
  if (target) out+=label(511,100,focus<.5?'משטח העבודה':'הארה בנקודה',ink);
  return out+lamp(x,y);
}

export function oblique(phase,t) {
  if (phase==='double') return inverseSquare(t);
  if (phase==='footprint') return footprint(t);
  return geometry(phase,t);
}
