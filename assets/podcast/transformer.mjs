// Lesson 8, part 3b. Schematic section through one magnetic circuit.
// The labels are test data, not instantaneous readings. The alternating
// field is shown in slow motion, controlled only by the podcast clock.
const rep = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('');
const round = n => Math.round(n*100)/100;
const cyan = '#54efda', amber = '#ffbf56', white = '#f3fafc', muted = '#96acbf';
const text = (x,y,s,size,color,rtl=false) =>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="middle" font-size="${size}" font-weight="700" direction="${rtl?'rtl':'ltr'}">${s}</text>`;
const grad = (id,colors) => `<linearGradient id="tr8-${id}">${colors.split(' ').map((c,i,a)=>
  `<stop offset="${round(i/(a.length-1))}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
const defs = `<defs>
  ${grad('steel','50667a a4becb 7794a7 516a80 879fad 5a748a')}
  ${grad('bobbin','16293c 50697d 95afbe 4f6e81 233749')}
  ${grad('copper','813112 c36428 ffba63 ffda93 e37a33 b1511d 773120')}
  ${grad('hot','d54022 ff7327 ffb946 fff3ab ffbd55 ff6d28 d9401b')}
  <radialGradient id="tr8-radiance">
    <stop offset=".2" stop-color="#ffb742"/>
    <stop offset="1" stop-color="#ff5424" stop-opacity="0"/>
  </radialGradient>
  <g id="tr8-bolt">
    <circle r="11" fill="#263e53"/><circle cy="-1" r="9" fill="#cedfe5"/>
    <path d="M-8-1l4-7h8l4 7-4 7h-8Z" fill="url(#tr8-bobbin)"/>
    <path d="M-4 2l8-6" stroke="#12283c" stroke-width="3"/>
  </g>
  <path id="tr8-loop" d="M208 132H506Q518 132 518 144V370Q518 382 506 382H208Q196 382 196 370V144Q196 132 208 132Z"/>
  <path id="tr8-turn" d="M-59 0C-59 9-16 13 22 13Q59 13 59 4" stroke-linecap="round"/>
</defs>`;
const core = `
  <path fill="#21384e" d="M164 100l15-10H565V404l-15 10H164Z M228 164V340H486V164Z" fill-rule="evenodd"/>
  <path fill="#91acba" d="M164 100l15-10H565l-15 10Z M228 350l15-10H486v10Z"/>
  <path fill="#3f5b71" d="M228 164h15v176l-15 10Z M550 100l15-10v314l-15 10Z"/>
  <path stroke="#253d51" stroke-width="1.25" fill="none" d="${rep(4,i=>
    `M${167+i*3} ${98-i*2}H${553+i*3}V${412-i*2}M${231+i*3} 164V${348-i*2}H486`)}"/>
  <path fill="url(#tr8-steel)" fill-rule="evenodd" stroke="#aec6d0" stroke-width="2" d="M164 100H550V414H164Z M228 164V350H486V164Z"/>
  <path stroke="#20394d" stroke-width="2.5" d="M164 100l64 64 M164 414l64-64 M550 100l-64 64 M550 414l-64-64"/>
  ${[196,518].map(x=>[132,382].map(y=>`<use href="#tr8-bolt" x="${x}" y="${y}"/>`).join('')).join('')}
`;
const primary = `
  <path d="M145 187H82Q64 187 64 205V309Q64 327 82 327H145" fill="none" stroke="#b6d0dd" stroke-width="6"/>
  <circle cx="64" cy="257" r="33" fill="#122c42" stroke="#54efda" stroke-width="4"/>
  <path d="M43 257q10.5-26 21 0t21 0" stroke="#54efda" stroke-width="4.5" stroke-linecap="round" fill="none"/>`;
function secondary(open) {
  const color = open ? muted : amber;
  return `<g stroke="${color}" stroke-width="6" stroke-linecap="round" fill="none">
    <path d="M570 187H604L654 ${open?150:187}M654 187V327H570"/>
    <rect x="637" y="219" width="34" height="76" rx="3" fill="#102a40" stroke-width="4"/>
    <circle cx="604" cy="187" r="7" fill="#091827" stroke-width="4"/>
    <circle cx="654" cy="187" r="7" fill="#091827" stroke-width="4"/>
  </g>`;
}
// Use a denser winding on the left. Both sets of turns encircle their
// respective limbs. Their schematic counts do not represent the turns ratio.
function winding(x, turns) {
  const pitch = 139/turns;
  return `<g transform="translate(${x} 0)">
    <rect x="-57" y="180" width="114" height="153" fill="#3c201a"/>
    <path d="M-66 171q66 13 132 0v13q-66 15-132 0Z M-66 327q66 13 132 0v13q-66 15-132 0Z" fill="url(#tr8-bobbin)" stroke="#8ca7b5" stroke-width="1.5"/>
    <g fill="none" stroke-width="${round(pitch-.7)}">
      ${rep(turns,i=>`<use href="#tr8-turn" y="${round(182+i*pitch)}"/>`)}
    </g>
  </g>`;
}
const coils = winding(196,15) + winding(518,10);
function flux(angle, focus) {
  const strength = Math.abs(Math.cos(angle)), sign = Math.cos(angle)>=0?1:-1;
  const opacity = round((.13+.87*strength)*(focus?1:.6));
  return `<g fill="none" stroke-linejoin="round" opacity="${opacity}">
    <use href="#tr8-loop" stroke="#092e3d" stroke-width="19" opacity=".55"/>
    <use href="#tr8-loop" stroke="${cyan}" stroke-width="13" opacity=".23"/>
    <use href="#tr8-loop" stroke="${cyan}" stroke-width="5" stroke-dasharray="14 8" stroke-dashoffset="${round(-32*Math.sin(angle))}"/>
    ${[132,382].map((y,i)=>`<g transform="translate(357 ${y}) scale(${i?-sign:sign} 1)">
      <path d="M-13-13L14 0-13 13Z" fill="${cyan}" stroke="#1b5965" stroke-width="2"/>
    </g>`).join('')}
  </g>`;
}
function heat(t) {
  return [196,518].map((x,i)=>`<g transform="translate(${x} 0)">
    <ellipse cy="258" rx="122" ry="160" fill="url(#tr8-radiance)" opacity="${round(.66+.14*Math.sin(3*t))}"/>
    ${rep(3,j=>{
      const p=(.56*t+j/3)%1;
      return `<path d="M0 0q-11-11 0-22t0-22" fill="none" stroke="#ff8063" stroke-linecap="round"
        stroke-width="4" opacity="${round(Math.sin(p*Math.PI))}" transform="translate(${(i?1:-1)*(99+22*j)} ${round(152-49*p)})"/>`;
    })}
  </g>`).join('');
}
function fieldGraph(angle) {
  const at = i=>`${290+i*2} ${round(269-32*Math.cos(angle-(67-i)*Math.PI/32))}`;
  return text(357,218,'Φ',36,cyan) + `
    <path d="M284 269h146" stroke="#627f93" stroke-width="2"/>
    <path d="M${rep(68,i=>at(i)+' ')}" fill="none" stroke="${cyan}" stroke-width="4"/>
    <circle cx="424" cy="${round(269-32*Math.cos(angle))}" r="6" fill="${white}"/>`;
}
export function transformer(phase='both', t=0) {
  const iron = phase==='iron', copper = phase==='copper';
  const time = Number.isFinite(t)? Math.max(0,t):0;
  const angle = time*Math.PI/2;
  const coreColor = copper? muted:cyan, coilColor = iron?muted:amber;
  return defs + core + primary + secondary(iron) +
    (copper?heat(time):'') +
    `<g stroke="url(#tr8-${copper?'hot':'copper'})">${coils}</g>` +
    flux(angle,iron) +
    (iron?fieldGraph(angle):copper?text(357,271,'I²R',48,amber):'') +
    text(175,31,'הפסדי ריקם',29,copper?muted:white,true) +
    text(175,76,'1,200 W',40,coreColor) +
    text(537,31,'הפסדי נחושת בזרם נקוב',29,iron?muted:white,true) +
    text(537,76,'8,600 W',40,coilColor) +
    `<path fill="none" stroke="${coreColor}" stroke-width="3" d="M270 61h28l25 45"/>
    <circle cx="323" cy="106" r="5" fill="${coreColor}"/>
    <path fill="none" stroke="${coilColor}" stroke-width="3" d="M445 61h-19V207h35"/>
    <circle cx="461" cy="207" r="5" fill="${coilColor}"/>`;
}
