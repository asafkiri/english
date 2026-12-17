// The walls, equipment and feeder share the same floor coordinates.
// x and y run along the two walls, z is the height above the floor.
export function plant() {
  const at = (x, y, z = 0) => `${360 + x - y} ${+(93 + .45 * (x + y) - z).toFixed(2)}`;
  const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
  const group = (x, y, z, content) => `<g transform="translate(${at(x,y,z)}) matrix(1 .45 0 1 0 0)">${content}</g>`;
  const prism = (x, y, z, w, d, h, top, front, side) => {
    const a = at(x, y, z+h), b = at(x+w, y, z+h), c = at(x+w, y+d, z+h), e = at(x, y+d, z+h);
    return `<path fill="${front}" d="M${e} L${c}v${h}l-${w} -${.45*w}Z"/>
      <path fill="${side}" d="M${c} L${b}v${h}l-${d} ${.45*d}Z"/>
      <path fill="${top}" d="M${a} L${b} ${c} ${e}Z"/>`;
  };
  const steel = ['#e6f5fa', '#a3bcca', '#718d9f'];
  const base = ['#48677b', '#294456', '#152f41'];
  const shadow = (x,y,w,d) => `<path fill="#0b283e" opacity=".19" d="M${at(x,y)} L${at(x+w,y)} ${at(x+w,y+d)} ${at(x,y+d)}Z"/>`;
  const floorLines = repeat(11,i=>`M${at((i+1)*28,0)}l-336 151.2 M${at(0,(i+1)*28)}l336 151.2`);
  const wall = sign => `<g transform="translate(360 93) scale(${sign} 1)">
    <g transform="matrix(1 .45 0 1 0 0)">
      <rect width="336" height="84" y="-84" fill="#3c5a70"/>
      <rect width="336" height="57" y="-76" fill="url(#pl-glass)"/>
      <path stroke="#d5fcff" opacity=".37" stroke-width="4" d="M45-74L9-20 M129-74L93-20 M240-74L204-20 M251-74L215-20"/>
      <path fill="none" stroke="#2a4658" stroke-width="1.8" d="M0-47H336 ${repeat(24,i=>`M${i*14}-78v61`)}"/>
      <path stroke="#8aa8b9" stroke-width="1.35" d="${repeat(6,i=>`M0 ${-2-i*2.8}h336 `)}"/>
      <path stroke="#a9c6d6" stroke-width="2" d="M0-17h336 M0-78h336"/>
      <path stroke="#153047" stroke-width="5" d="${repeat(7,i=>`M${i*56}-83v83`)}"/>
      <path stroke="#668ba4" stroke-width="2" d="${repeat(7,i=>`M${i*56+2}-83v83`)}"/>
      <path stroke="#c7e8f8" stroke-width="1.5" d="M2-81h334"/>
    </g>
    <path fill="#91aec3" d="M-4-84 2-87 344 66.9 338 69.9Z"/>
    <path fill="#537289" d="M338 69.9 344 66.9v84l-6 3Z"/>
  </g>`;

  const machine = (x,y) => `
    ${shadow(x-2,y,73,58)}
    ${prism(x,y,0,66,49,6,...base)}
    ${prism(x,y,6,66,49,37,...steel)}
    ${prism(x-1,y-1,43,68,51,4,...base)}
    ${prism(x-1,y-1,47,68,51,4,...steel)}
    ${prism(x+27,y+9,51,30,28,3,...base)}
    ${prism(x+27,y+9,54,30,28,3,...steel)}
    ${group(x+4,y+49,39,`<rect width="58" height="29" rx="2" fill="#547182"/>
      <path stroke="#233f52" stroke-width="21" d="M4 14h22m6 0h22"/>
      <path stroke="#7597ad" d="M7 6v16 M35 6v16"/>`)}
    <path stroke="#39596f" stroke-width="5" d="M${at(x+66,y+6,36)}l-37 16.65"/>
    <path stroke="#58ebce" stroke-width="2" d="M${at(x+66,y+7,36)}l-35 15.75"/>
    <path stroke="#2d4859" stroke-width="5" d="M${at(x+10,y+10,51)}v-12"/>
    <circle cx="0" cy="0" transform="translate(${at(x+10,y+10,63)})" r="3.7" fill="#5dffe2" stroke="#30898b"/>
  `;

  const conveyor = `
    ${shadow(132,40,53,176)}
    ${[47,117,195].map(y=>[136,177].map(x=>prism(x,y,0,4,5,19,...base)).join('')).join('')}
    ${prism(132,38,19,53,170,7,...base)}
    <path stroke="#92aebe" stroke-width="3" d="${repeat(28,i=>`M${at(134,42+i*6,26)}l49 22.05`)}"/>
    <path stroke="#bfd4de" stroke-width="2" d="M${at(132,38,28)}l-170 76.5 M${at(185,38,28)}l-170 76.5"/>
    ${[66,119,172].map(y=>`
      ${prism(145,y,27,27,23,17,'#ffcd75','#ed9440','#ce652b')}
      <path stroke="#ffe5a6" stroke-width="5" d="M${at(158,y,44)}l-23 10.35"/>
      <path stroke="#f9bc68" stroke-width="5" d="M${at(158,y+23,44)}v6"/>`).join('')}
  `;

  const panel = `
    ${shadow(29,204,115,70)}
    ${prism(32,205,0,101,58,6,...steel)}
    ${prism(39,211,6,88,46,9,...base)}
    ${prism(39,211,15,88,46,103,...steel)}
    ${prism(37,209,118,92,50,4,...base)}
    ${prism(37,209,122,92,50,4,...steel)}
    ${group(39,257,118,`
      <path fill="#c2d8e5" stroke="#526e82" stroke-width="1.5" d="M3 4h54v95H3Z M59 4h26v95H59Z"/>
      <rect x="8" y="10" width="40" height="60" rx="2" fill="#28435a"/>
      <rect x="12" y="15" width="32" height="16" rx="1" fill="#0b262e" stroke="#7293a7"/>
      <path d="M15 23h4l2-4 3 9 3-7 1 2h4" fill="none" stroke="#4dfad0" stroke-width="1.5"/>
      <circle cx="38" cy="23" r="2.5" fill="#5affdf"/>
      <rect x="13" y="36" width="30" height="28" rx="2" fill="#0c2534"/>
      <path d="M17 45h22v10H17Z" fill="#e56529"/>
      <path d="M17 45l4-4h22l-4 4Z" fill="#ffcf68"/>
      <path d="M39 45l4-4v10l-4 4Z" fill="#a5401c"/>
      <rect x="65" y="12" width="15" height="17" rx="2" fill="#4d7285"/>
      <circle cx="72.5" cy="20.5" r="4" fill="#67ffe1"/>
      <path stroke="#122d3c" stroke-width="4" stroke-linecap="round" d="M52 46v15 M65 46v15"/>
      <path stroke="#47637a" stroke-width="1.7" d="${repeat(6,i=>`M9 ${77+i*3}h41 M64 ${77+i*3}h16`)}"/>
    `)}
    <path stroke="#354e62" stroke-width="1.8" d="${repeat(7,i=>`M${at(127,217,110-i*3)}l-33 14.85`)}"/>
    <path stroke="#162f43" stroke-width="7" d="M${at(127,230,19)}l-16 7.2"/>
  `;

  // Local motor coordinates follow the plane of the front grille.
  const motor = `
    ${shadow(222,67,101,120)}
    ${prism(222,63,0,92,116,6,...steel)}
    ${prism(222,63,6,92,116,10,...base)}
    ${[228,290].map(x=>prism(x,76,16,18,96,9,'#5ce2c7','#219488','#0d6668')).join('')}
    ${prism(239,85,20,57,70,21,'#286e77','#135463','#127079')}
    ${group(268,163,66,`
      <circle cx="77" cy="-69.3" r="40" fill="#0e6769"/>
      <path d="M-27-30l77-69.3a40 40 0 0 1 54 59.4L27 30Z" fill="url(#pl-sleeve)"/>
      <path stroke="#0b5b66" stroke-width="3" d="${repeat(11,i=>{
        const angle = (i-7)*.22;
        return `M${(40*Math.cos(angle)+9).toFixed(1)} ${(40*Math.sin(angle)-8).toFixed(1)}l56-50.4`;
      })}"/>
      <path stroke="#57ddc0" stroke-width="1.85" d="${repeat(11,i=>{
        const angle = (i-7)*.22;
        return `M${(40*Math.cos(angle)+9).toFixed(1)} ${(40*Math.sin(angle)-9.3).toFixed(1)}l56-50.4`;
      })}"/>
      <circle cx="7" cy="-6.3" r="41" fill="#1eb298"/>
      <circle r="41" fill="#11716d" stroke="#73e8cd" stroke-width="1.6"/>
      <circle r="35" fill="#0a2838" stroke="#8ebeca" stroke-width="3"/>
      <g data-motor="">
        ${repeat(7,i=>`<path transform="rotate(${(i*360/7).toFixed(1)})" fill="#36728a" d="M-5-6Q-8-26 9-31L17-25Q6-22 5-6Z"/>`)}
      </g>
      <g fill="none" stroke="#98b9c4" stroke-width="1.2">
        <circle r="29"/><circle r="22"/><circle r="15"/>
        ${repeat(8,i=>`<path d="M0-34V34" transform="rotate(${i*22.5})"/>`)}
      </g>
      <circle r="10" fill="#315667" stroke="#a6c8d1" stroke-width="2.5"/>
      <circle r="5" fill="#648693"/>
      ${repeat(8,i=>`<circle cy="-38.5" transform="rotate(${i*45})" r="1.4" fill="#d2f6f5"/>`)}
    `)}
    ${prism(250,107,103,37,31,11,...base)}
    ${prism(247,104,114,43,37,4,...steel)}
    ${prism(253,110,118,31,25,2,'#4ad8be','#168a83','#167a74')}
    ${[230,297].map(x=>prism(x,161,25,6,6,3,...steel)).join('')}
    ${prism(249,166,5,24,15,15,...base)}
    ${group(249,181,20,'<rect width="24" height="15" fill="#405e6b" stroke="#9cbac7" stroke-width="1.5"/><circle cx="12" cy="7.5" r="6" fill="#0a1d2d"/>')}
    <path d="M440 279.4l-10 4.5" stroke="#102940" stroke-width="12"/>
  `;

  const cable = 'M248 239 Q248 246 258 250.5 L369 300.45 Q381 305.85 393 300.45 L437 280.65';
  const pin = (x,y,letter,color,dx) => `<g data-pin="${letter}" transform="translate(${x} ${y})">
    <path d="M0 18v29l${dx} ${Math.abs(dx)*.45}" stroke="#123344" stroke-width="5" fill="none"/>
    <path d="M0 18v29l${dx} ${Math.abs(dx)*.45}" stroke="${color}" stroke-width="3" fill="none"/>
    <circle r="30" fill="${color}" fill-opacity=".22" stroke="${color}" stroke-width="2"/>
    <circle r="19" fill="#071b2c" stroke="${color}" stroke-width="3"/>
    <path d="M1-12 -8 2h7l-3 11L9-3H2l4-9Z" fill="${color}"/>
    <g transform="translate(${dx} ${47+Math.abs(dx)*.45})">
      <circle r="26" fill="${color}" stroke="#091827" stroke-width="3"/>
      <text y="10" text-anchor="middle" fill="#08192a" font-family="Arial,sans-serif" font-size="30" font-weight="bold">${letter}</text>
    </g>
  </g>`;

  return `<defs>
    <radialGradient id="pl-flare"><stop stop-color="#fffcd3"/><stop offset=".3" stop-color="#ffa632" stop-opacity=".88"/><stop offset="1" stop-color="#f05121" stop-opacity="0"/></radialGradient>
    <linearGradient id="pl-glass" x2="0" y2="1">
      <stop stop-color="#7ebcd4"/><stop offset=".42" stop-color="#c3f3fd"/><stop offset="1" stop-color="#78a5ba"/>
    </linearGradient>
    <linearGradient id="pl-sleeve" gradientUnits="userSpaceOnUse" x1="4" y1="-63" x2="62" y2="1">
      <stop stop-color="#62f1cc"/><stop offset=".36" stop-color="#1ab59d"/><stop offset=".72" stop-color="#0d7477"/><stop offset="1" stop-color="#0c4659"/>
    </linearGradient>
    <linearGradient id="pl-floor" x2="0" y2="1">
      <stop stop-color="#54788c"/><stop offset="1" stop-color="#b5cdd7"/>
    </linearGradient>
  </defs>
  ${prism(0,0,-15,336,336,15,'url(#pl-floor)','#47657d','#324c65')}
  <path d="${floorLines}" stroke="#3e647e" stroke-width=".7" opacity=".6"/>
  <path stroke="#d4f0fa" stroke-width="2" d="M24 246l336 151.2 336-151.2" fill="none"/>
  <path stroke="#ffe291" stroke-width="2" d="M${at(20,279)} L${at(279,279)} ${at(279,213)} ${at(328,213)}" fill="none"/>
  <path stroke="#d4f0fa" stroke-width="2" stroke-dasharray="16 12" d="M${at(18,306)} L${at(306,306)} ${at(306,232)}" fill="none"/>
  ${wall(-1)}${wall(1)}
  ${machine(42,18)}${machine(42,81)}${machine(208,18)}
  ${conveyor}${panel}${motor}
  <g stroke-linecap="round" fill="none">
    <path d="${cable}" stroke="#102539" stroke-width="12" transform="translate(0 3)" opacity=".42"/>
    <path d="${cable}" stroke="#193343" stroke-width="11"/>
    <path d="${cable}" stroke="#cf692e" stroke-width="7"/>
    <path d="${cable}" stroke="#ffaa50" stroke-width="3" transform="translate(0 -1)"/>
    <path data-wire="" stroke-linecap="butt" d="${cable}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="#fff3a0" stroke-width="5"/>
  </g>
  <g data-spark="" opacity="0">
    <circle r="119" fill="url(#pl-flare)"/>
    ${repeat(15,i=>`<path transform="rotate(${i*24})" d="M0 39l-3 20 9 -3 -6 ${15+13*(i%3)}" stroke="#fff3b5" stroke-width="3" fill="none"/>`)}
  </g>
  <circle data-heat="" opacity="0" cx="409" cy="293" r="79" fill="url(#pl-flare)"/>
  ${pin(282,261,'A','#ffbf56',-79)}
  ${pin(409,293,'B','#54efda',79)}`;
}
