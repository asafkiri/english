// Summer 2024 A, Q9. The player supplies the worked values from the question
// bank. Keep the two horizontal distances distinct as the viewpoint changes.
const gold='#ffca69', mint='#56edda', blue='#7bc1ff', white='#f2f9ff';
const muted='#a2bdcf', steel='#53728c', ink='#091827', red='#ff927b';
const ease=n=>{const u=Math.min(1,Math.max(0,n));return u*u*(3-2*u)};
const text=(x,y,s,c=white,size=36)=>
  `<text x="${x}" y="${y}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`;
const line=(d,c,w=4,attrs='')=>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`;
const fade=(k,s)=>`<g opacity="${k.toFixed(2)}">${s}</g>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const defs=`<defs>
  <radialGradient id="studioLamp">
    <stop stop-color="#fff5ac" stop-opacity=".85"/><stop offset="1" stop-color="#ffbf59" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="studioMetal">
    <stop stop-color="#385670"/><stop offset=".41" stop-color="#bacfdc"/><stop offset="1" stop-color="#426487"/>
  </linearGradient>
</defs>`;
const ray=(d,t,c=gold)=>line(d,c,5)+line(d,white,6,`stroke-dasharray="19 165" stroke-dashoffset="${-Math.round(80*t)%184}"`);
const draw=(d,t,c)=>line(d,c,6,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-ease(t)}"`);
const target=(x,y)=>dot(x,y,15,ink)+dot(x,y,9,white);
const lamp=(x,y)=>dot(x,y,46,'url(#studioLamp)')+dot(x,y,24,gold)+dot(x,y,19,ink)+dot(x,y,12,'#fff3bd');

function plan(phase,t){
  const all=phase==='fixed';
  let s=`<rect x="36" y="12" width="648" height="406" rx="19" fill="#0f2639" stroke="#2a485e" stroke-width="3"/>
    <rect x="240" y="151" width="240" height="162" rx="10" fill="#1a374d" stroke="${steel}" stroke-width="3"/>`
    +line('M45 232H675M360 20V410',steel,2,'stroke-dasharray="11 10"');
  if(!all){
    s+=line('M150 82H360V232L150 82',steel,3)
      +draw('M150 82H360',t,mint)+draw('M360 82V232',t-1,mint)
      +line('M340 82V102H360',mint,3)
      +draw('M150 82L360 232',(t-2)/1.4,blue)
      +text(255,64,'3.5 m',mint)+text(427,146,'2.5 m',mint)
      +fade(ease(t-2),text(211,193,'d',blue,44));
  }
  for(const [i,[x,y]] of [[150,82],[570,82],[570,382],[150,382]].entries()){
    if(all) s+=fade(ease((t-i*.55+.3)/.8),ray(`M${x} ${y}L360 232`,t));
    s+=fade(!all && i ? .55 : 1,lamp(x,y));
  }
  return s+target(360,232)+text(360,289,'A',white,42)
    +text(360,397,all?'ארבע קרניים':'מבט על',all?gold:muted);
}

function angle(t){
  // The horizontal diagonal in plan is the base of this vertical section.
  return line('M58 40H664M58 389H664',steel,7)
    +line('M411 389V317H587V389',muted,7)
    +line('M174 44V317',mint,5)+line('M174 294h23v23',mint,3)
    +line('M174 317H483',blue,6)+text(325,362,'d',blue,44)
    +text(119,194,'h',mint,44)
    +fade(ease(t+.3),ray('M174 44L483 317',t))
    +fade(ease(t-.4),line('M174 127A83 83 0 0 0 236.2 99',white,5)+text(231,173,'α',white,46))
    +lamp(174,44)+target(483,317)+text(524,304,'A',white,42)
    +text(527,99,'מבט מהצד',muted);
}

// Aim the tripod head along the ray; use the same lamp for comparison.
function tripod(x,y,h,on=true,tilt=53){
  const w=Math.round(h*.23),k=Math.min(1,h/178);
  return `<g transform="translate(${x} ${y})">`
    +line(`M0 0V${h}M${-w} ${h}L0 ${h*.62}L${w} ${h}`,muted,6)
    +line(`M-6 ${h*.48}h12M-6 ${h*.62}h12`,steel,10)
    +`<g transform="rotate(${tilt}) scale(${k})">
      <rect x="-49" y="-20" width="49" height="40" rx="6" fill="url(#studioMetal)"/>
      <path d="M-23 -19L2 -32V32L-23 19Z" fill="#315069" stroke="${muted}" stroke-width="3"/>
      <ellipse rx="6" ry="31" fill="${on?'#fff4bb':steel}"/>
      ${on?dot(0,0,45,'url(#studioLamp)'):''}</g></g>`;
}

function identical(phase,t){
  const same=phase==='same', efficacy='η<tspan dy="10" font-size="32">E</tspan>';
  let s=line('M42 340H679M364 71V344',steel,3)
    +text(195,48,'גוף נייד',mint)+text(527,48,'גופים קבועים',gold)
    +tripod(191,132,208,false)
    +draw('M149 417H241',same?1:t/1.7,mint);
  for(const [i,[x,y]] of [[465,138],[592,138],[465,259],[592,259]].entries()){
    s+=lamp(x,y)+fade(same?ease(t*.8-i*.6):0,
      `<circle cx="${x}" cy="${y}" r="35" fill="none" stroke="${mint}" stroke-width="4"/>`);
  }
  return s+text(195,397,efficacy,mint,46)+text(527,397,same?efficacy:'?',same?mint:muted,46)
    +(same?fade(ease(t),text(361,398,'=',white,51)):'');
}

// Contributions diagram, not a floor plan. Keep all four lights on.
function shares(phase,t){
  const extra=phase==='triple',filled=phase==='fill'||extra;
  const part=extra?1:filled?ease(t/1.6):0;
  let s=text(553,50,'קבועים',gold)+text(166,50,'נייד',mint)
    +line('M31 245H690',steel,5);
  for(const x of [447,518,589,660])s+=ray(`M${x} 112L360 245`,t)+lamp(x,112);
  s+=tripod(180,104,141,filled,38)
    +fade(part,ray('M180 104L360 245',t,mint))
    +target(360,245)+text(344,203,'A',white,41);
  for(const [i,c] of [gold,mint,red].entries()){
    if(i===2&&!extra) break;
    const x=471-i*200, k=i===0?1:i===1?part:ease(t/1.6);
    s+=line(`M${x} 295H${x+188}V348H${x}Z`,c,3,i&&!filled?'stroke-dasharray="9 7"':'')
      +`<rect x="${x+188*(1-k)}" y="295" width="${188*k}" height="53" fill="${c}" opacity=".3"/>`
      +text(x+94,334,i===0?'קיים':i===2?'עודף':filled?'תוספת':phase==='goal'?'?':'חסר',c,33);
  }
  return s+line('M271 360V375H659V360',white,4)
    +text(465,415,'יעד כפול',white,34)+(extra?text(165,415,'פי שלושה',red,34):'');
}

const span=(x1,x2,y,c)=>line(`M${x1} ${y}H${x2}M${x1} ${y-10}v20M${x2} ${y-10}v20`,c,4);
function position(phase,t){
  const close=phase==='tripod'||phase==='offset',offset=phase==='offset';
  // Same scale on both axes. The second view includes the full room.
  const x=close?295:303, a=close?448:360, base=close?375:246;
  const lampY=close?95:141, deskY=close?295:216;
  let s=line(`M45 ${base}H675`,steel,7)
    +line(`M${a-36} ${base}V${deskY}H${a+36}V${base}`,muted,6)
    +ray(`M${x} ${lampY}L${a} ${deskY}`,t)+tripod(x,lampY,base-lampY)
    +target(a,deskY)+text(a+44,deskY-16,'A',white,43);
  if(close){
    s+=text(176,63,'גוף נייד',mint)
      +line('M295 295H448',blue,5)+text(372,337,'ℓ',blue,41);
    if(offset)s+=fade(ease(t),line('M295 166A71 71 0 0 0 338 151',white,4)
      +text(337,204,'α',white,39)+text(217,222,'h',mint,43)+line('M257 95V295M249 95H265M249 295H265',mint,4));
    return s;
  }
  const both=phase!=='wall',done=phase==='subtract';
  s+=line('M45 246V102H675V246',steel,6)
    +line('M45 102V246',mint,8)
    +line('M303 255V314M360 226V369M45 255V369',steel,3,'stroke-dasharray="6 9"')
    +span(45,303,297,done?steel:mint)
    +text(174,283,done?'L':'L = ?',mint,39)
    +span(303,360,297,done?steel:blue)+text(332,283,'ℓ',blue,37)
    +text(143,172,'קיר שמאלי',mint,33);
  if(both){
    s+=span(45,675,73,white)+text(360,54,'21 m')
      +fade(done?1:ease((t-1.8)/1.5),span(45,360,365,white)+text(202,410,'10.5 m'))
      +line('M360 106V195',muted,3,'stroke-dasharray="6 9"');
    if(done)s+=draw('M360 297H303',(t+.1)/1.5,blue)
      +draw('M303 297H45',(t-1.4)/2,mint)
      +fade(ease(t-2),text(527,375,'L + ℓ',white,40)+line('M462 364H393M409 354L393 364L409 374',white,4));
  }else s+=text(360,57,'מבט מהצד',muted)
    +dot(45+258*ease(t/3),297,10,white)
    +fade(ease(t-2.3),text(177,366,'מהקיר לנייד',mint,34));
  return s;
}

export function photostudio(phase,t){
  if(phase==='plan'||phase==='fixed')return defs+plan(phase,t);
  if(phase==='angle')return defs+angle(t);
  if(phase==='mobile'||phase==='same')return defs+identical(phase,t);
  if(['goal','missing','fill','triple'].includes(phase))return defs+shares(phase,t);
  return defs+position(phase,t);
}
