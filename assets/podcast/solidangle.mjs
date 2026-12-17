// Orthographic view of a sphere of radius 160. The tilt gives its equator a
// visible rim. Light travelling along the rays is shown in slow motion.
const gold='#ffc565', white='#f2f9ff', mint='#57ecd9', blue='#81bcff', dim='#50748e';
const defs=`<defs>
  <radialGradient id="sa-shell" cx=".42" cy=".38" r=".63">
    <stop stop-color="#194868" stop-opacity=".28"/><stop offset=".76" stop-color="#2482a0" stop-opacity=".22"/>
    <stop offset="1" stop-color="#4aeada" stop-opacity=".46"/>
  </radialGradient>
  <radialGradient id="sa-glow">
    <stop stop-color="#fff9ba"/><stop offset=".35" stop-color="#ffcc64" stop-opacity=".55"/>
    <stop offset="1" stop-color="#ffac34" stop-opacity="0"/>
  </radialGradient>
</defs>`;
const round=n=>Math.round(n*10)/10;
const label=(x,y,s,c=white,size=38)=>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${c}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}">${s}</text>`;
const line=(d,c,w=3,attr='')=>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${attr}/>`;
const place=(x,y,scale,body)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
const ease=t=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,t))))/2;
const source=`<circle r="54" fill="url(#sa-glow)"/><circle r="14" fill="#fff8ce" stroke="${gold}" stroke-width="4"/>`;
const reflector=`<path d="M-11 -30V-49H11V-30" fill="${dim}"/>
  <path d="M-47 0Q0 -73 47 0L34 0Q0 -49 -34 0Z" fill="#c6d9e8"/>
  <path d="M-34 0Q0 -49 34 0" stroke="${gold}" stroke-width="4" fill="none"/>`;

const dome='M-160 0A160 160 0 0 1 160 0';
const bowl='M-160 0A160 160 0 0 0 160 0';
const waterline='M-160 0A160 46 0 0 0 160 0';
const back=line('M-160 0A160 46 0 0 1 160 0',blue,2.5,'stroke-dasharray="7 9"');
const grid=`<g stroke="#639bbc" fill="none" stroke-width="2.5" opacity=".6">
  <ellipse cy="89" rx="130.1" ry="37.4"/>
  <path d="${bowl}" transform="matrix(.6 .23 0 .958 0 0)"/>
  <path d="${bowl}" transform="matrix(.6 -.23 0 .958 0 0)"/>
</g>`;

function shell(top=1){
  // The upper part becomes a dashed reference when only the lower half is lit.
  return (top<1?line(dome,dim,3,'stroke-dasharray="9 12"'):'')
    +`<g opacity="${top}"><path d="${dome}A160 46 0 0 1 -160 0Z" fill="url(#sa-shell)"/>
      <g transform="scale(1 -1)">${grid}</g>${line(dome,mint,4)}</g>
      <path d="${bowl}A160 46 0 0 0 -160 0Z" fill="url(#sa-shell)"/>`
    +grid+line(bowl,mint,4)+back;
}

// Eight equally spaced directions in the vertical section of each half.
function rays(t,intensity=1){
  const pulse=(t/2.8)%1;
  return `<g stroke="${gold}" stroke-linecap="round" opacity="${intensity}">
    ${Array.from({length:8},(_,i)=>`<g transform="rotate(${11.25+22.5*i})">
      <path d="M21 0H156" stroke-width="3" opacity=".62"/>
      <path d="M${round(21+116*pulse)} 0h18" stroke-width="6" opacity="${round(Math.sin(Math.PI*pulse))}"/>
    </g>`).join('')}
  </g>`;
}

function lamp(t,top,shade=false,intensity=1){
  const fan=rays(t,intensity);
  return shell(top)+fan+(top?`<g transform="scale(1 -1)" opacity="${top}">${fan}</g>`:'')
    +line(waterline,mint,3)+source+(shade?reflector:'');
}

function compare(ratio,t){
  const heading=ratio ? label(360,42,'אותו שטף אור'):label(539,42,'חצי מרחב · 2026',white,35)+label(181,42,'מרחב שלם · 2022',white,35);
  return heading+line('M360 70V344','#294559')
    +place(539,198,.8,lamp(t,0,true))+place(181,198,.8,lamp(t,1,false,ratio ? .5 : 1))
    +label(539,ratio?368:390,'2π sr',mint,41)+label(181,ratio?368:390,'4π sr',mint,41)
    +(ratio?label(539,413,'I',gold,40)+label(181,413,'I / 2',gold,40):'');
}

function plane(t){
  const frac=ease(t/4.5), a=2*Math.PI*frac;
  const x=round(160*Math.cos(a)), y=round(-160*Math.sin(a));
  return place(220,215,1.1,
    `<circle r="160" fill="#11283b" stroke="${dim}" stroke-width="4" stroke-dasharray="8 12"/>
     <circle r="160" fill="none" stroke="${mint}" stroke-width="7" pathLength="100" stroke-dasharray="${round(100*frac)} 101" transform="scale(1 -1)"/>`
    +line('M0 0H160',dim)+line(`M0 0L${x} ${y}`,gold,5)
    +`<circle r="8" fill="${white}"/><circle cx="${x}" cy="${y}" r="9" fill="${gold}"/>`)
    +label(551,156,'סיבוב במישור')+label(551,234,'360°',gold,57)+label(551,301,'2π rad',mint,52);
}

const radius=line('M-160 0H0',gold,5)+label(-80,-14,'r',gold,38);
function cone(patch,t){
  // A circular cone inclined towards the viewer. Its rim on the sphere
  // projects to an ellipse. The straight edges are tangents to that ellipse.
  const tilt=.65, angle=.37+.18*ease(t/3);
  const x=160*Math.cos(angle)*Math.cos(tilt), ry=160*Math.sin(angle), rx=ry*Math.sin(tilt);
  const tx=x-rx*rx/x, ty=ry*Math.sqrt(1-(rx/x)**2);
  const wedge=`M0 0L${round(tx)} ${round(-ty)}V${round(ty)}Z`;
  const rim=`<ellipse cx="${round(x)}" rx="${round(rx)}" ry="${round(ry)}"`;
  const f=(t/3)%1;
  const body=shell()+line(waterline,blue,2)+
    `<g transform="rotate(-18)">
      <path d="${wedge}" fill="${gold}" opacity=".36"/>
      ${line(`M${round(tx)} ${round(-ty)}L0 0L${round(tx)} ${round(ty)}`,gold,3)}
      ${rim} transform="scale(${f})" fill="none" stroke="${white}" stroke-width="5"/>
      ${rim} fill="${mint}" fill-opacity=".68" stroke="${mint}" stroke-width="4"/>
    </g>`
    +(patch?radius:'')+source;
  return place(220,215,1.15,body)+line('M354 173L423 122H478',mint,3)
    +label(560,99,patch?'שטח על הכדור':'אלומת אור',mint,37)
    +label(560,195,patch?'S':'Φ',mint,61)
    +label(560,284,'זווית מרחבית',white,36)+label(560,349,'ω',gold,57);
}

export function solidangle(phase,t){
  if(phase==='circle')return plane(t);
  if(phase==='choice'||phase==='ratio')return defs+compare(phase==='ratio',t);
  if(phase==='patch'||phase==='cone')return defs+cone(phase==='patch',t);
  if(phase==='area')return defs+place(220,215,1.15,shell()+line(waterline,mint)+radius+source)
    +label(560,140,'שטח הכדור')+label(560,215,'4πr²',mint,57)+label(560,314,'4π sr',gold,49);
  const top=phase==='half'?0:phase==='halve'?1-ease(t/2.7):1;
  const half=phase!=='whole';
  return defs+place(220,215,1.15,lamp(t,top,phase==='half'))
    +label(560,176,half?'חצי מרחב':'מרחב שלם',white,44)
    +label(560,262,half?'2π sr':'4π sr',mint,62);
}
