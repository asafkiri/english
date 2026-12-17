import { breaker, bus, cable } from './equipment.mjs';
import { plant } from './plant.mjs';

const teal='#54efda', gold='#ffbf56', coral='#ff8063', white='#f3fafc', soft='#afcadb', blue='#70bcff', dim='#405f75';
const clamp = n => Math.max(0, Math.min(1,n));
const round = n => +n.toFixed(2);
const text = (x,y,value,fill=white,size=32) => `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(value)?'rtl':'ltr'}" fill="${fill}" font-size="${size}" font-weight="600">${value}</text>`;
const path = (d,c,w=5,props='') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${props}/>`;
const trace = (d,c,p,w=8) => path(d,c,w,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-clamp(p)}"`);
const circle = (x,y,r,fill,stroke='none',w=3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const group = (x,y,content) => `<g transform="translate(${x} ${y})">${content}</g>`;
const bolt = (x,y) => group(x,y, circle(0,0,33,'#351c1b',gold,4) + '<path d="M-2 -23H17L3 -4H14L-12 25L-4 4H-17Z" fill="#ffbf56"/>');
let factory;
export function updatePlant(svg,phase,t) {
  const spin = phase === 'A' || phase === 'B' ? Math.min(t,2) : t;
  svg.querySelector('[data-motor]').setAttribute('transform', `rotate(${round(spin*66)})`);
  for (const spot of ['A','B']) {
    const active = phase===spot;
    const opacity = active ? .84+.16*Math.cos(t*2) : phase==='both' ? 1 : phase==='wire' ? 0 : .13;
    svg.querySelector('[data-pin="'+spot+'"]').setAttribute('opacity',round(opacity));
  }
  const progress = phase==='wire' ? clamp((t-6)/10) : phase==='A' ? .18 : phase==='B' ? .86 : clamp(t/4);
  const pulse = phase==='A'?clamp((t-.55)*1.6)*clamp((4-t)/2):0;
  const halo = svg.querySelector('[data-spark]');
  halo.setAttribute('opacity',round(pulse*.86));
  halo.setAttribute('transform',`translate(282 261) scale(${round(.8+pulse*.22)})`);
  svg.querySelector('[data-heat]').setAttribute('opacity',phase==='B'?round(.7*clamp(t/5)):0);
  svg.querySelector('[data-wire]').setAttribute('stroke-dashoffset',round(1-progress));
}

function switchgear(phase,t) {
  const level = ['high','low'].includes(phase);
  const fast = phase==='high';
  const sw = fast ? clamp((t-1.7)*3) : 0;
  let out = group(24,28,breaker(sw));
  if (level) {
    const h = (fast?212:74)*clamp(t/1.6);
    out += text(508,65,'זרם במפסק') + path('M378 315H659',dim)
      + `<rect x="463" y="${315-h}" width="96" height="${h}" rx="7" fill="${fast?teal:gold}"/>`
      + path('M356 198H680',coral,4,'stroke-dasharray="10 9"')
      + `<rect x="427" y="147" width="168" height="44" rx="8" fill="#132334"/>` + text(511,179,'סף מגנטי',white,29) + text(510,370,fast?'ניתוק מהיר':'ייתכן עיכוב',fast?teal:gold);
  } else {
    for (const [i,prop,head,detail,hue] of [[0,'capacity','כושר הפסקה','Icu  ·  kA',teal],[1,'time','זמן ניתוק','t  ·  s',gold]]) {
      const y = 116 + i*185;
      const active = phase==='both' || phase===prop;
      out += `<g opacity="${active?1:.6}">${text(503,y,head,hue,35)}${text(503,y+48,detail,white,34)}
        ${path(`M373 ${y+68}h260`,dim,4)}${trace(`M373 ${y+68}h260`,hue,(t-i*(phase==='both'?3:0))/2.5,5)}</g>`;
    }
  }
  return out;
}

function loop(phase,t) {
  const near = phase==='near';
  const x = near?316:626;
  const a = `M99 164V106H${x}V213`, b = `M${x} 213V320H99V260`;
  let out = path('M99 106H661M99 320H661',dim,8) + path(a,dim,8) + path(b,dim,8);
  const p = phase==='trace'?t/4.7:phase==='far'?t/3:phase==='long'?2:t/1.9;
  out += trace(a,gold,p) + trace(b,blue,p-1);
  out += circle(99,212,48,'#102634',white,5)+path('M69 212q15 -35 30 0t30 0',teal)
    + text(98,48,'מקור') + text(145,81,'L',gold) + text(162,298,'N',blue)
    + group(169,86,'<rect width="98" height="40" rx="4" stroke="#ffbf56" stroke-width="4" fill="#0a1928"/>')
    + text(218,116,'Zₛ',white,29)
    + bolt(x,213) + text(x,53,near?'קצר קרוב':'קצר רחוק',gold,29);
  out += path(`M160 365v18H${x}v-18`,soft,3) + text((160+x)/2,419,near?'קצר':'אורך הקו',soft,28);
  if (phase==='long') out += text(399,210,'Z ↑',coral,44)+text(399,263,'I ↓',teal,44);
  return out;
}

function three(t) {
  const c=[gold,teal,blue];
  let out = '';
  for (let i=0;i<3;i++) {
    const y = 100+113*i;
    out += text(68,y+10,'L'+(i+1),c[i]) + path('M118 '+y+'H660',dim,8) +
      trace('M118 '+y+'H490',c[i],(t-i*.42)/2.1) + circle(490,y,10,c[i]);
  }
  return out + trace('M490 100V326',coral,(t-2.6)/1.4,9)
    + `<g opacity="${clamp(t-3)}">${bolt(490,213)}</g>` + text(490,51,'נקודת הקצר',white,30);
}

// Illustrative RL fault, 50 Hz. A decaying offset ensures continuity at t=0.
// Time on this axis is in milliseconds, not in seconds of playback.
function wave(phase,t) {
  const x = ms => round(68+7.6*ms), y = v => round(250-85*v);
  const ac = ms => -Math.cos(ms*Math.PI/10);
  const dc = ms => Math.exp(-ms/25);
  const total = ms => dc(ms)+ac(ms);
  const plot = f => Array.from({length:321},(_,i)=>(i?'L':'M')+x(i/4)+' '+y(f(i/4))).join('');
  const duration = phase==='steady'?6:4;
  const p = clamp(t/duration);
  const label = {ac:'זרם חילופין',offset:'הרכיב הדועך',sum:'סכום הרכיבים',decay:'קצב הדעיכה',peak:'שיא ראשון',steady:'מצב יציב',transient:'רכיב מעבר'}[phase];
  let out = path('M68 66V358M68 250H689',soft,3) + text(32,72,'i',white,31) + text(361,38,label,teal);
  for (let i=0;i<=80;i+=20) out+= path(`M${x(i)} 74V356`,dim,2,'stroke-dasharray="4 10"')+text(x(i),389,i,soft,27);
  out += text(368,422,'t  (ms)',soft,26);
  if (phase==='decay') {
    const quick = ms=>Math.exp(-ms/8);
    out+=trace(plot(dc),gold,p,6)+trace(plot(quick),teal,p,6)
      + text(418,122,'R/X ↓',gold,34)+text(418,310,'R/X ↑',teal,34);
  } else {
    const f = phase==='ac'?ac:phase==='offset'?dc:total;
    if (phase==='steady') out += '<rect x="490" y="72" width="186" height="281" fill="#54efda" opacity=".09" rx="8"/>';
    if (['sum','transient','peak'].includes(phase)) out += path(plot(dc),gold,4,'stroke-dasharray="9 9"');
    if (phase==='sum') out += path(plot(ac),soft,3,'stroke-dasharray="4 12"');
    out += path(plot(f),dim,3)+trace(plot(f),phase==='offset'?gold:teal,p,6)
      + circle(x(80*p),y(f(80*p)),8,white);
    if (phase==='peak' || phase==='sum') out += circle(x(9.7),y(total(9.7)),10,coral,white)
      + path('M152 102l40 -30h121',coral,3)+text(259,111,'≈ 10 ms',white,29);
  }
  return out;
}

export function commonScene(kind,phase,t) {
  switch (kind) {
    case 'plant': return factory ??= plant();
    case 'breaker': return switchgear(phase,t);
    case 'loop': return loop(phase,t);
    case 'three': return three(t);
    case 'wave': return wave(phase,t);
    case 'bus': return group(30,43,bus(phase==='rest'?0:phase==='bent'?1:clamp(t/4)));
    case 'cable': {
      const v = phase==='hot'?1:clamp(t/8);
      return group(30,20,cable(v)) + text(360,406,phase==='time'?'זמן החשיפה לזרם':'חימום המוליך',gold)
        + (phase==='time'?circle(116,83,49,'#091827',white,4)+path('M116 52V83L140 101',gold,7,`transform="rotate(${round(v*270)} 116 83)"`):'');
    }
  }
}
