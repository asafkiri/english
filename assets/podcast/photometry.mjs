// The source stays fixed while the highlighted measurement changes.
// Rays are illustrative paths, not equal fractions of the luminous flux.
const gold='#ffcc72', light='#fff1b3', mint='#5de9db', blue='#7dbffe', white='#ecf6ff';
const ease=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u);};
const path=(d,c,w=4,attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${attrs}/>`;
const label=(x,y,s,c=white,n=36)=>`<text x="${x}" y="${y}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" fill="${c}" text-anchor="middle" font-size="${n}" font-weight="700">${s}</text>`;
const fade=(alpha,art)=>`<g opacity="${alpha.toFixed(2)}">${art}</g>`;

const defs=`<defs>
  <linearGradient id="photoCone" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="#fff4c0" stop-opacity=".62"/><stop offset="1" stop-color="#ffc162" stop-opacity=".09"/>
  </linearGradient>
  <radialGradient id="photoHalo">
    <stop stop-color="#fff5b0" stop-opacity=".69"/><stop offset="1" stop-color="#ffca6b" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="photoEnamel">
    <stop stop-color="#1d5b79"/><stop offset=".33" stop-color="#87c7d2"/><stop offset=".75" stop-color="#28637e"/><stop offset="1" stop-color="#19384c"/>
  </linearGradient>
</defs>`;

function pendant(x,y,on=1) {
  return `<g transform="translate(${x} ${y})">
    <rect x="-16" y="-53" width="32" height="24" rx="6" fill="#b47744"/>
    <path d="M-65 0Q-54-40-10-40H10Q54-40 65 0Z" fill="url(#photoEnamel)" stroke="#a3d4de" stroke-width="2"/>
    <ellipse cy="1" rx="65" ry="9" fill="#587381"/>
    ${fade(on,`<ellipse cy="4" rx="128" ry="62" fill="url(#photoHalo)"/>
      <ellipse cy="1" rx="63" ry="8" fill="${light}"/>
      <ellipse cy="4" rx="29" ry="9" fill="#ffffeb"/>`)}
  </g>`;
}

// Light streaks indicate paths. A dimmer dashed segment indicates diffuse return.
function ray(d,t,c=gold,w=3) {
  return path(d,c,w,'opacity=".52"')+
    path(d,white,w+1,`stroke-dasharray="14 195" stroke-dashoffset="${-Math.round(t*72)%209}"`);
}

function pair(phase,t) {
  const powers=phase!=='pair', rate=phase==='efficacy';
  const on=powers?1:ease((t+.2)/1.4);
  let s=path(rate?'M360 32V391':'M360 32V337','#2b455a',3);
  for (const [x,w] of [[524,100],[196,200]]) {
    s+=path(`M${x} 69v42`,powers?blue:'#7390a5',7)
      +fade(on,`<path d="M${x-59} 143h118l88 155h-294Z" fill="url(#photoCone)"/>
        <ellipse cx="${x}" cy="298" rx="159" ry="22" fill="url(#photoHalo)"/>`)
      +pendant(x,145,on)
      +fade(on,label(x,240,'10,000 lm',light,41));
    if (powers) {
      const half=w*.52*(rate?1:ease((t+.3)/1.6));
      s+=label(x,43,w+' W',blue,39)+path(`M${x-half} 63h${2*half}`,blue,9);
    }
    if (rate) {
      const result=10000/w;
      const half=result*1.05*ease((t+.3)/1.6);
      s+=label(x,367,result+' lm/W',mint,40)+path(`M${x-half} 389h${2*half}`,mint,9);
    }
  }
  return rate?s:s+label(360,404,powers?'הספקים שונים, אותו שטף אור':'שטף אור זהה',white);
}

const desk=`<path d="M189 300v63h14v-63M517 300v63h14v-63" fill="#9f6e52"/>
  <path d="M167 299h386v13H167Z" fill="#945936"/>
  <path d="M167 299l37-45h312l37 45Z" fill="#d39c66"/>
  <path d="M166 299H554" stroke="#ffe7ac" stroke-width="4"/>`;
const book=`<path d="M274 292L300 261Q332 256 360 264Q388 256 420 261L446 292Q403 287 360 296Q317 287 274 292" fill="#3e6176"/>
  <path d="M274 287L300 258Q332 253 360 261Q388 253 420 258L446 287Q403 282 360 291Q317 282 274 287" fill="#fff8d1"/>
  ${path('M360 261v28M305 267h34m-43 10h41m44-10h34m-32 10h41','#9e9784',3)}
  ${path('M462 287l32-19','#254d6c',6)}`;
const legends={
  room:['מה מגיע לשולחן?'], geometry:['חלק מהאור פוגע בקירות'],
  watts:['הספק חשמלי','P (W)',blue], lumen:['שטף האור הכולל','Φ (lm)',gold],
  lux:['הארה ליחידת שטח','E (lx)',mint], candela:['עוצמת אור בכיוון אחד','I (cd)',gold],
  useful:['אור ישיר ואור מוחזר','η (%)',mint], black:['פחות אור חוזר מהקירות','η (%)',mint]
};

export function photometry(phase,t) {
  if (['pair','power','efficacy'].includes(phase)) return defs+pair(phase,t);
  const on=phase==='room'?ease((t+.2)/1.6):1;
  const back=phase==='black'?1-ease(t/2.4):1;
  const walls=phase==='useful'||phase==='black';
  const [caption,unit,color]=legends[phase];
  let s=defs+`<path d="M46 32H674V367H46Z" fill="#142b41"/>
    <path d="M46 32L95 66V335L46 367ZM674 32L625 66V335L674 367Z" fill="#030810"/>
    ${fade(back,`<path d="M46 32L95 66V335L46 367ZM674 32L625 66V335L674 367Z" fill="#4d687f"/>`)}
    <path d="M46 367L95 335H625L674 367Z" fill="#243d53"/>
    ${path('M46 33H674M46 367H674','#6387a3',5)}
    ${path('M360 33V69','#a7c1d3',6)}
    <ellipse cx="360" cy="357" rx="196" ry="9" fill="#0c1b2b"/>
    ${fade(on,`<path d="M300 105H420L578 312Q360 358 142 312Z" fill="url(#photoCone)"/>
      <ellipse cx="360" cy="282" rx="226" ry="59" fill="url(#photoHalo)"/>`)}
    ${desk}`;
  if (phase==='room'||phase==='geometry') s+=book;
  if (phase==='watts') {
    s+=path('M146 64V33H360V61',blue,7)
      +ray('M146 64V33H360V61',t,blue,5)
      +`<circle cx="146" cy="96" r="34" fill="#153e67" stroke="${blue}" stroke-width="4"/>
        <path d="M147 72H162L150 92H163L134 122L142 101H130Z" fill="${white}"/>`;
  }
  if (phase==='room') {
    s+=fade(.62*(1-on),'<rect x="46" y="36" width="628" height="328" fill="#071321"/>')
      +fade(.72*on,ray('M306 108L184 281',t)+ray('M414 108L536 281',t));
  }
  if (phase==='lux') {
    s+=`<path d="M302 108H418L460 294H260Z" fill="#66ead5" opacity=".21"/>
      <path d="M260 294L288 256H432L460 294Z" fill="#135552" stroke="${mint}" stroke-width="4"/>`
      +label(360,288,'1 m²',white,35);
  }
  if (phase==='candela') {
    s+=`<path d="M345 109H375L535 283H482Z" fill="#ffe38e" opacity=".42"/>`
      +ray('M360 107L509 281',t,light,7)
      +path('M478 272L509 281L506 249',light,7);
  }
  if (phase==='geometry'||phase==='lumen'||walls) {
    s+=ray('M333 106L71 202',t)+ray('M387 106L649 202',t);
    if (walls) {
      s+=fade(back,path('M71 202L243 277M649 202L477 277',mint,4,'stroke-dasharray="11 10"')
        +path('M216 279L243 277L227 256M493 256L477 277L504 279',mint,5)
        +`<ellipse cx="246" cy="277" rx="74" ry="23" fill="url(#photoHalo)"/>
          <ellipse cx="474" cy="277" rx="74" ry="23" fill="url(#photoHalo)"/>`);
    } else if (phase==='geometry') {
      s+=path('M21 34V367M11 48L21 34L31 48M11 353L21 367L31 353M100 338H620M118 329L100 338L118 347M602 329L620 338L602 347',blue,4);
    }
  }
  if (walls||phase==='lumen'||phase==='lux') {
    const ends=phase==='lumen'?[120,220,292,360,428,500,600]:[295,360,425];
    for(const x of ends) s+=ray(`M${360+(x-360)*.18} 106L${x} ${x<170||x>550?339:254}`,t,phase==='lux'?mint:gold,4);
  }
  s+=pendant(360,105,on)+label(360,414,caption);
  if (unit) s+=label(540,108,unit,color,41);
  return s;
}
