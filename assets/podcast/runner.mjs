// The treadmill and marathon are analogies. Neither the length of a stride nor
// the shaded portion of the gauge is used to compute an electrical quantity.
const ink='#eff8ff', muted='#a6bed0', mint='#54efda', amber='#ffbf56', sky='#70bcff', coral='#ff946e';
const r=x=>Math.round(x*10)/10;
const stroke=(d,c,w,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,v,c,size=34)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="700" font-size="${size}" direction="${/[א-ת]/.test(v)?'rtl':'ltr'}" text-anchor="middle">${v}</text>`;
const group=(tr,s)=>`<g transform="${tr}">${s}</g>`;
const arrow=(x,y,a,c)=>group(`translate(${x} ${y}) rotate(${a})`,fill('M0 0l-21-11v22Z',c));
const blend=(a,b,c,d,u)=>a*(1-u)**3+3*u*(1-u)*(b*(1-u)+c*u)+d*u**3;
const pi=Math.PI;

// One cycle per two steps, slowed to keep the planted foot readable at 10 fps.
// During stance the shoe travels with the belt, then pivots about the toe.
// A cubic return path lifts the heel behind the runner before the next stride.
function ankle(p) {
  if (p<.34) {
    const a=45*Math.max(0,(p-.19)/.15)**1.5;
    const theta=a*pi/180;
    return [45-440*p+31*(1-Math.cos(theta))+16*Math.sin(theta),
      331+16*(1-Math.cos(theta))-31*Math.sin(theta),a];
  }
  if (p<.67) {
    const u=(p-.34)/.33;
    return [blend(-84.2,-104,-136,-28,u),blend(313.8,295,203,257,u),blend(45,80,110,60,u)];
  }
  const u=(p-.67)/.33;
  return [blend(-28,80,93,45,u),blend(257,311,305,331,u),blend(60,10,-20,0,u)];
}

function leg(p,h,front,shadow=false) {
  const [x,y,a]=ankle(p), dy=y-h;
  // Intersection of two equal-length limb arcs, choosing the forward knee.
  const f=Math.sqrt(80**2/(x*x+dy*dy)-.25);
  const knee=`${r(x/2+dy*f)} ${r((y+h)/2-x*f)}`;
  if (shadow) return stroke(`M0 ${h}L${knee} ${r(x)} ${r(y)}`,'currentColor',22)+group(
    `translate(${r(x)} ${r(y)}) rotate(${r(a)})`,stroke('M0 7H24','currentColor',14));
  const skin=front?'#efa780':'#b97161', shorts=front?'#497ed7':'#2e518e';
  return stroke(`M0 ${h}L${knee} ${r(x)} ${r(y)}`,skin,17)
    +stroke(`M0 ${h}L${knee}`,shorts,32,'stroke-dasharray="42 100"')
    +stroke(`M${r(x)} ${r(y)}L${knee}`,front?ink:muted,18,'stroke-dasharray="12 100"')
    +group(`translate(${r(x)} ${r(y)}) rotate(${r(a)})`,
      fill('M-10 -3Q0 3 8-4L21 4Q35 5 33 14H-10Z',front?mint:'#248c93')
      +stroke('M-10 14H30',front?ink:muted,4)+stroke('M4 8l6-4','#184574',3));
}

function arm(p,front,shadow=false) {
  const a=-9-47*Math.cos(2*pi*(p-.83));
  return group(`translate(17 -85) rotate(${r(-a)})`,
    shadow?stroke('M0 0V56H52','currentColor',19):stroke('M0 0V56H52',front?'#ffbc8f':'#c67a66',16)
    +stroke('M0 0V23',front?'#1ab9b5':'#147580',24)
    +dot(52,55,10,front?'#ffbc8f':'#c67a66')
    +(front?stroke('M38 48V63','#233e62',7):''));
}

const torso=stroke('M18 -85L28 -115','#e39871',18)
  +fill('M-22 -6Q-11 -40 -7 -78Q-3 -108 25 -103Q55 -88 39 -58L20 1Z',mint)
  +fill('M-22 -6L-6 -72Q7 -56 0 -24L22 -14L20 1Z','#1ab9b5')
  +fill('M-22 -8L22 -3L20 10H-23Z','#497ed7')
  +fill('M10 -133Q7 -159 36 -158Q59 -157 56 -135L62 -125H56Q55 -101 34 -108L20 -114Z','#ffc093')
  +fill('M18 -113Q-2 -129 8 -147Q20 -172 59 -157Q63 -144 47 -142L32 -140L30 -126Q21 -137 18 -113Z','#425374')
  +stroke('M8 -135L54 -143',amber,6)+dot(27,-125,5,'#eea074')+dot(48,-132,2.5,'#192c45');

function athlete(p,h) {
  const opposite=(p+.5)%1;
  return group('translate(182 0)',leg(opposite,h,false)
    +group(`translate(0 ${h})`,arm(opposite,false)+torso)
    +leg(p,h,true)+group(`translate(0 ${h})`,arm(p,true)));
}

function treadmill(p,h,bounce) {
  return stroke('M351 356L320 192H290','#537895',15)
    +stroke('M317 161L325 193','#aac6d9',23)+stroke('M309 161L315 182',mint,5)
    +stroke('M38 365H348','#355673',29)+stroke('M38 365H348','#172e44',17)
    +stroke('M38 365H348','#9ab5cb',7,`stroke-dasharray="12 28" stroke-dashoffset="${r(440*p)}"`)
    +stroke('M27 349H325','#b9d2e9',4)+dot(37,365,10,muted)+dot(348,365,10,muted)
    +stroke('M285 96H349',mint,7)+arrow(367,96,0,mint)
    +(bounce?stroke('M45 91V171',amber,5)+arrow(45,75,-90,amber)+arrow(45,187,90,amber)
      +dot(45,r(131+3*(h-184)),8,ink):'');
}

function triangle(phase,t) {
  const bounce=phase!=='forward', effort=phase==='effort';
  const u=Math.min(1,.18+t/1.9), v=bounce?1:u, w=effort?1:u;
  const base=298, left=411, right=629;
  const axis=(d,c)=>stroke(d,c,8);
  return label(544,62,effort?'המאמץ הכולל':bounce?'עלייה וירידה':'דחיפה קדימה',ink)
    +stroke('M411 130H629V298H411ZM411 186H629M411 242H629M484 130V298M556 130V298','#1d384e',2)
    +(effort?fill('M411 298L629 130V298Z','#173450')+stroke('M604 298V273H629',muted,3):'')
    +axis(`M${left} ${base}h${r(218*v-14)}`,mint)+arrow(r(left+218*v),base,0,mint)+label(521,344,'P',mint,39)
    +(bounce?axis(`M${right} ${base}v-${r(168*w-14)}`,amber)+arrow(right,r(base-168*w),-90,amber)+label(668,230,'Q',amber,39):'')
    +(effort?axis(`M411 298l${r(218*u-12)} ${r(168*(-u+12/218))}`,sky)
      +arrow(r(left+218*u),r(base-168*u),-37.62,sky)+label(492,182,'S',sky,42):'')
    +dot(left,base,7,ink)
    +label(544,404,effort?'הספק מדומה':bounce?'הספק היגבי':'הספק פעיל',effort?sky:bounce?amber:mint);
}

// Six backlit silhouettes share two stride positions in the tunnel.
function silhouette(p) {
  const h=r(184+9*Math.cos(4*pi*(p-.17))), opposite=(p+.5)%1;
  return group(`translate(0 ${h})`,dot(25,-129,26,'currentColor')
    +stroke('M0 0L13 -87','currentColor',45)+arm(p,true,true)+arm(opposite,false,true))
    +leg(p,h,true,true)+leg(opposite,h,false,true);
}

function street(p,hot,t) {
  const breeze=stroke('M14 127H109a14 14 0 1 0-14-14M48 153H94a10 10 0 1 1-10 10',sky,5,
    `stroke-dasharray="108 17" stroke-dashoffset="${r(-125*p)}"`);
  const scene=hot?
    fill('M10 344V197A184 177 0 0 1 378 197V344Z','#441e2b')
    +stroke('M14 344V197A180 177 0 0 1 374 197V344','#864044',12)
    +`<defs><g id="pod-far">${silhouette(p)}</g><g id="pod-near">${silhouette((p+.5)%1)}</g></defs>`
    +[43,322,121,244,72,293].map((x,i)=> {
      const scale=.49+Math.floor(i/2)*.11;
      return `<use href="#pod-${(i+Math.floor(i/2))%2?'near':'far'}" transform="translate(${x} ${r(342-347*scale)}) scale(${r(scale*.66)} ${scale})" color="${i<2?'#933f3e':i<4?'#bd5944':'#e88154'}"/>`;
    }).join('')
    +[101,137,268,320].map((x,i)=>stroke(`M${x} ${r(121-22*(i===1||i===2)+8*Math.sin(t*3.1+i))}q-15 -14 0-27t0-27`,coral,5)).join('')
    :fill('M10 344V237L81 186L129 231L297 116L378 203V344Z','#153750')
    +fill('M229 163L297 116L344 166L300 147L275 163L270 149Z','#98bdd8')
    +fill('M10 344V275L77 246L144 271L338 187L378 225V344Z','#20506a')
    +breeze+dot(335,69,22,'#bdedfc');
  const drop=hot?Math.min(1,Math.max(0,(t-2)/5)):0;
  const c=hot?coral:mint;
  return scene+stroke('M14 349H378',muted,5)
    +stroke('M17 374H375','#446482',6,`stroke-dasharray="37 51" stroke-dashoffset="${r(440*p)}"`)
    +label(550,70,hot?'מנהרה חמה':'אוויר קריר',ink)
    +label(550,123,hot?'רצים בצפיפות':'רץ יחיד',muted,32)
    +label(550,209,hot?'יכולת מופחתת':'100%',c,hot?34:43)
    +stroke('M436 252H665','#27435b',22)+stroke(`M436 252h${r(229-89*drop)}`,c,22)
    +label(550,350,'C<tspan dy="10" font-size="27">T</tspan><tspan dy="-10">'+(hot?' &lt; 1':' = 1')+'</tspan>',c,44);
}

export function runner(phase,t) {
  const road=phase==='cool' || phase==='crowd';
  const p=(t/2+.925)%1, h=r(184+9*Math.cos(4*pi*(p-.17)));
  return (road?street(p,phase==='crowd',t):treadmill(p,h,phase!=='forward')+triangle(phase,t))+athlete(p,h);
}
