// Vector cutaways. A scalar from the audio timeline sets each physical state.
// No independent timers, remote images, embedded fonts or global CSS.
const clamp = n => Math.max(0, Math.min(1, Number(n) || 0));
const round = n => Math.round(n * 100) / 100;
const repeat = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join('');
const paint = id => 'url(#' + id + ')';
const box = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const disc = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const shape = (d,c) => `<path d="${d}" fill="${c}"/>`;
const stroke = (d,c,w=1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const place = (id,x,y) => `<use href="#${id}" x="${x}" y="${y}"/>`;
function gradient(id, colors, vertical = false, width = 0) {
  const stops = colors.split(' ');
  const axis = width ? `gradientUnits="userSpaceOnUse" x2="${width}"` : vertical ? 'x2="0" y2="1"' : '';
  return `<linearGradient id="${id}" ${axis}>${stops.map((color,i)=>`<stop offset="${round(i/(stops.length-1))}" stop-color="#${color}"/>`).join('')}</linearGradient>`;
}
// Prefix only local identifiers, leaving hexadecimal paint values untouched.
function instance(markup, prefix) {
  if (!prefix) return markup;
  const name = String(prefix).replace(/[^a-zA-Z0-9_-]/g, '');
  return markup.replaceAll('p8eq-', 'p8eq-' + name + '-');
}

const dark = '#0e2132';
const steel = '#738fa4';
const screw = `<g id="p8eq-bolt">
  ${disc(1,2,10,'#243849')}${disc(0,0,9,'#d5e8ee')}${disc(0,0,7,paint('p8eq-steel'))}
  ${stroke('M-5 3L5 -3M-3 -5L3 5','#293e50',2.4)}
</g>`;

const shell = `<defs>
  ${gradient('p8eq-steel','7793a7 e2eef0 8eabbb 52728c',true)}
  ${gradient('p8eq-trim','91b0c1 e2f0f4 b5ced9')}
  ${gradient('p8eq-face','e8f5fa bdd6e2 86a5bc',true)}
  ${gradient('p8eq-sides','3f5e76 18364c 36536d 182c42',true)}
  ${gradient('p8eq-lug','ba5e2c fac885 ec9654 aa512b')}
  ${gradient('p8eq-toggle','ffe191 ffa135 e86513 e65104',true)}
  ${gradient('p8eq-plate','3d5567 172e42 334a5b',true)}
  ${screw}
  <g id="p8eq-lugPiece">
    ${shape('M-21 4v-27l6-4h36V-1L15 4Z','#924527')}
    ${box(-21,-23,36,27,2,paint('p8eq-lug'))}
    ${shape('M-21 -23l6-4h36l-6 4Z','#ffdc96')}
    ${disc(-3,-10,11,'#7b3d24')}${disc(-3,-11,10,paint('p8eq-steel'))}
    ${shape('M-10 -11l4-6h7l3 6-3 6h-7Z','#2c4455')}
  </g>
  <g id="p8eq-well">
    ${box(-20,0,40,30,4,'#d8ebf2')}${box(-19,1,38,27,4,paint('p8eq-sides'))}
    ${box(-16,5,32,22,2,dark)}${place('p8eq-bolt',0,15)}
  </g>
  <g id="p8eq-fin">
    ${shape('M0 0L36 -23H44L8 0V34H0Z','#94b3c8')}
    ${shape('M8 0L44 -23V8L8 34Z','#2c465b')}
    ${box(0,0,8,34,1,paint('p8eq-sides'))}
  </g>
</defs>
<g transform="matrix(1 .142 0 1 18 43)" stroke-linecap="round" stroke-linejoin="round">
  ${shape('M1 28L53 -7H264V241L210 278H0Z','#142c40')}
  ${shape('M208 34L263 -7V241l-55 37Z',paint('p8eq-sides'))}
  ${shape('M0 25L52 -10H264L210 25Z','#64869c')}
  ${repeat(3,i=>place('p8eq-lugPiece',66+71*i,-6)+place('p8eq-lugPiece',54+71*i,272))}
  ${box(0,18,210,236,6,paint('p8eq-sides'))}
  ${repeat(4,i=>place('p8eq-fin',9+66*i,2)+place('p8eq-fin',9+66*i,236))}
  ${shape('M1 25L34 4H244L210 25Z','#a8c6d6')}
  ${shape('M210 25L244 4V231L210 253Z',paint('p8eq-sides'))}
  ${repeat(8,i=>stroke(`M218 ${51+6*i}l20 -13`,dark,3.5)+stroke(`M218 ${53+6*i}l20 -13`,steel,1))}
  ${repeat(4,i=>stroke(`M218 ${208+6*i}l20 -13`,dark,3))}
  ${box(0,24,210,230,5,paint('p8eq-trim'))}${box(3,27,204,224,4,paint('p8eq-face'))}
  ${repeat(3,i=>place('p8eq-well',35+i*70,29)+place('p8eq-well',35+i*70,217))}
  ${box(-1,63,212,150,6,'#3f586a')}${box(-1,62,211,148,6,paint('p8eq-face'))}
  ${box(14,68,181,136,6,'#7692a5')}${box(15,69,179,132,5,paint('p8eq-plate'))}
  ${repeat(2,i=>`<g transform="translate(${33+144*i} 0)">
    ${place('p8eq-bolt',0,87)}${place('p8eq-bolt',0,183)}
    ${repeat(8,j=>box(-9,108+7*j,18,5,1,'#4b6478')+box(-9,108+7*j,18,4,1,dark))}
  </g>`)}
  ${box(56,74,98,122,6,paint('p8eq-steel'))}${box(59,76,92,118,4,dark)}
  ${box(66,80,78,110,5,'#061525')}${box(69,83,72,104,4,paint('p8eq-plate'))}
  ${box(64,114,82,43,5,paint('p8eq-steel'))}${box(66,117,78,37,4,dark)}
  ${stroke('M105 87v9','#ebf7fa',3)}
  <circle cx="105" cy="178" r="5" fill="none" stroke="#ebf7fa" stroke-width="2.5"/>
  ${box(166,97,22,10,2,dark)}`;

export function breaker(u=0, prefix='breaker') {
  const v=clamp(u), angle=(v-.5)*1.95;
  const x=round(105-15*Math.cos(angle)), y=round(136+23*Math.sin(angle));
  const side = y<141 ? 'M73 141H137' : 'M73 130H137';
  return instance(shell + `
    ${box(168,99,18,6,1,v<.5?'#ff6b4a':'#54efda')}
    ${shape(`${side}L${x+34} ${y}H${x-34}Z`,v<.5?'#944020':'#ffad4a')}
    ${shape(`M137 124V147L${x+37} ${y+9}V${y-10}Z`,'#9b471a')}
    <g transform="translate(${x} ${y})">
      ${box(-39,-7,82,23,5,dark)}
      ${shape('M-39 -10L-33 -15H46L39 -10Z','#ffe7ab')}
      ${shape('M38 -10L46 -15V4L38 11Z','#ad4e12')}
      ${box(-39,-11,79,22,3,paint('p8eq-toggle'))}
      ${stroke('M-33 -5H34M-33 0H34M-33 5H34','#bc5319',2.1)}
      ${stroke('M-33 -6H34M-33 -1H34M-33 4H34','#ffde89',1)}
    </g>
  </g>`, prefix);
}

const rails = `<defs>
  ${gradient('p8eq-rail','a24421 dc703d fab67a ffda9f f09657 c96332 923e24',false,660)}
  ${gradient('p8eq-bracket','405969 97afbc 536e7d')}
  ${gradient('p8eq-strap','7391a2 dfeef4 87a1b5')}
  ${gradient('p8eq-steel','7793a7 e2eef0 8eabbb 52728c',true)}
  ${screw}
  <g id="p8eq-base">
    ${box(-39,35,78,278,9,'#071222')}${box(-38,29,76,276,10,paint('p8eq-bracket'))}
    ${repeat(3,i=>place('p8eq-bolt',0,53+114*i))}
  </g>
  <g id="p8eq-clamp">
    ${box(-32,-25,64,60,7,'#593720')}${box(-32,-31,64,57,7,paint('p8eq-strap'))}
    <g transform="translate(0 -4) scale(1.6)">${place('p8eq-bolt',0,0)}</g>
  </g>
</defs>${place('p8eq-base',85,0)}${place('p8eq-base',575,0)}`;

// With antiparallel currents the forces oppose one another. The tangent
// remains horizontal at the two clamps while the free span bows outwards.
export function bus(u=0, prefix='bus') {
  const v=clamp(u);
  return instance(rails+repeat(2,i=>{
    const s=i?1:-1, center=170+s*63, d=round(s*31*v);
    const rail=`M10 0H85C188 0 230 ${d} 330 ${d}S472 0 575 0H650`;
    return `<g transform="translate(0 ${center})">
      ${stroke(rail,'#702e19',48)}
      <g transform="translate(0 -4)">${stroke(rail,paint('p8eq-rail'),41)}</g>
      <g transform="translate(0 -22)">${stroke(rail,'#ffd497',3)}</g>
      <g transform="translate(0 15)">${stroke(rail,'#ac4c2c',3)}</g>
      ${repeat(3,j=>{
        const x=216+114*j, y=round(d*(j===1?1:.73)), h=round(9+23*v);
        return `<g transform="translate(${x} ${y})">
          <g transform="translate(0 -4) scale(${-s} 1)">${shape('M-19 -4H0V-11L20 0L0 11V4H-19Z','#843b1b')}</g>
          <g transform="scale(1 ${s})" opacity="${round(v)}">
            ${shape(`M-3 30H3V${30+h-9}H11L0 ${39+h}L-11 ${30+h-9}H-3Z`,'#ffbf56')}
          </g>
        </g>`;
      })}
      ${place('p8eq-clamp',85,0)}${place('p8eq-clamp',575,0)}
    </g>`;
  }),prefix);
}

const conductor = `<defs>
  ${gradient('p8eq-cover','253e56 6889a2 a3bac5 56758a 2c485f 142c42 354c60',true)}
  ${gradient('p8eq-insulation','be5128 f9a860 ffdba5 eea250 ae481b fa9f4b',true)}
  ${gradient('p8eq-copper','732c1a e7863b ffe2b1 ffb868 c8602c 73331b',true)}
  ${gradient('p8eq-hot','c64514 fda335 fff4c2 ffda57 e86812 b93916',true)}
  <radialGradient id="p8eq-radiance">
    <stop stop-color="#ff8519"/><stop offset="1" stop-color="#ff521b" stop-opacity="0"/>
  </radialGradient>
  <g id="p8eq-strands">
    ${repeat(5,i=>box(277,145+22*i,333,22,10,'inherit'))}
  </g>
  <g id="p8eq-groove">
    ${repeat(9,i=>stroke(`M${313+i*34} -9l-11 18`,'#743414',1.8))}
  </g>
</defs>`;
export function cable(u=0, prefix='cable') {
  const v=clamp(u);
  return instance(conductor+`
    <ellipse cx="450" cy="200" rx="207" ry="140" fill="url(#p8eq-radiance)" opacity="${round(v*.82)}"/>
    ${box(27,103,132,194,0,paint('p8eq-cover'))}
    <ellipse cx="27" cy="200" rx="20" ry="97" fill="url(#p8eq-cover)"/>
    <ellipse cx="159" cy="200" rx="39" ry="97" fill="#152d42" stroke="#64839b" stroke-width="2"/>
    <ellipse cx="159" cy="200" rx="34" ry="88" fill="#253e4e"/>
    ${stroke('M24 242h17m16 0h17m16 0h17','#afc5d1',4)}
    <ellipse cx="159" cy="200" rx="28" ry="74" fill="url(#p8eq-insulation)"/>
    ${box(159,126,126,148,0,paint('p8eq-insulation'))}
    <ellipse cx="285" cy="200" rx="29" ry="74" fill="#9c411d" stroke="#ffb976" stroke-width="2"/>
    <ellipse cx="285" cy="200" rx="24" ry="60" fill="#5b2a1b"/>
    <g fill="url(#p8eq-copper)">${place('p8eq-strands',0,0)}</g>
    <g fill="url(#p8eq-hot)" opacity="${round(v)}">${place('p8eq-strands',0,0)}</g>
    <g opacity=".52">${repeat(5,i=>place('p8eq-groove',i%2?8:0,156+22*i))}</g>
    <ellipse cx="607" cy="200" rx="26" ry="55" fill="#79351a"/>
    ${repeat(5,j=>repeat(5-Math.abs(j-2),i=>{
      const x=607+(j-2)*9, y=200+(i-2+Math.abs(j-2)*.5)*20;
      return `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="9.8" fill="#ffb367"/>
        <ellipse cx="${x}" cy="${y}" rx="4.4" ry="9.8" fill="#fff8b0" opacity="${round(v)}"/>`;
    }))}
    <g fill="none" stroke-linecap="round">
      ${repeat(7,i=>{
        const h=round((90+18*(i%2))*v), x=314+47*i;
        return `<g transform="translate(${x} 131)" opacity="${round(v)}">
          ${stroke(`M0 0C-25 ${-h*.35} 22 ${-h*.65} 0 ${-h}`,'#ff9140',4)}
        </g>`;
      })}
    </g>`,prefix);
}
