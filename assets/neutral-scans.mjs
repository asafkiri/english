// All coordinates use the bank image scaled to 840 units wide. Coloured
// strokes trace existing conductors. A dashed bridge is an answer overlay.
const box = (x,y,width,height,fill='#ffdb62') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="4" fill="${fill}" opacity=".75"/>`;
const line = (d,stroke='#16bcb1',dash='',motion=false) =>
  `<path ${motion?'class="nt-scan-route" pathLength="1" ':''}d="${d}" stroke="${stroke}" stroke-width="7" fill="none" opacity=".66" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`;
const cut = (x,y) => `<path d="M${x-8} ${y-9}l16 18m0 -18l-16 18" stroke="#c22b29" stroke-width="4" fill="none"/>`;
const ground = box(245,493,142,73)+box(579,489,140,75,'#85ecde');
const rcd = box(458,316,74,158);
const tables = [
  [285,130,255,126,185,21],
  [106,235,727,241,338,41],
  [260,103,269,133,159,22]
];
// Expose one original row at a time while the branch is being evaluated.
function crop(key,step) {
  const n=Number(key[0]);
  if (['1b','1c','2a','2c','3a','3b'].includes(key) || (key==='3e' && step===1)) {
    const [x,y,w,h,first,gap]=tables[n-1];
    // The power sum in 2c uses all three table rows in one complex sum.
    const start=({'1b':3,'1c':2,'2a':5,'3a':3,'3b':2})[key];
    const i=step-start;
    const hi=i>=0 && i<3 ? box(x+12,first+i*gap,w-22,gap) : box(x+12,first,w-22,gap*3,'#a9ede8');
    return [[x,y,w,h],hi,i>=0 && i<3?'נתוני הענף המסומן בטבלת המקור':'טבלת נתוני העומסים בשאלה'];
  }
  if (key==='1a') return [[175,274,556,301],
    step===0 ? line('M253 557V458H649') : step===1 ? line('M253 458H649')+line('M691 460H701V555','#e59b1a') : ground,
    'מוליך האפס מחבר בין השנאי לעומסים. אלקטרודת המתקן מימין נפרדת ממנו.'];
  if (key==='1d') return [[229,318,453,166],cut(412,360)+(step===0?
    line('M253 361H397','#efae24'):line('M253 384H613V458H253')), 'נתק בפאזה הראשונה ב־A. הקצה התחתון של העומס השני מחובר לאפס.'];
  if (key==='1e') return [[320,302,361,181],rcd+cut(417,458)+(step>0?
    line('M343 361H649V458H613V384H343','#16bcb1','',true):'')+(step>1?
    line('M343 408H576V458H613','#efae24','',true):''),
    'מוליך האפס פתוח ב־B. הפאזות עדיין עוברות בטבעת של מפסק המגן.'];
  if (key==='2b') return [[79,539,719,312],box(89,607,37,37)+box(749,615,36,36)+cut(391,728)+
    line('M750 586V728H408')+line('M126 811V728H374','#e6a323'), 'נתק באפס ב־A מפריד בין נקודת המקור המוארקת N₁ לכוכב העומסים N₂.'];
  if (key==='2d' || key==='2e') return [[7,1038,803,102],
    key==='2d'?box(291,1044,251,32):box(208,1106,295,32), 'הקטע בשאלה המתאר את שינוי החיבור של אותם קבלים למשולש.'];
  if (key==='3c') return [[146,289,448,320],line('M189 340V552')+box(196,485,140,60)+
    (step>0?line('M497 506V590','#efae24'):''),'הארקת השיטה בצד השנאי לעומת הארקת הפס במתקן.'];
  const bridge=line('M366 446V505H551','#2864e5','10 8');
  if (key==='3d') return [[318,289,276,270],box(349,411,32,52)+box(489,412,31,49,'#ffb6a9')+box(534,484,37,62)
    +(step>=2?bridge:''),'A לפני הפחת, B אחריו ו־C בפס. הקו המקווקו הנוסף הוא סימון הפתרון בלבד.'];
  return [[329,282,330,260],bridge+cut(503,447)+line('M617 447H518')+
    (step>=4?line('M346 342H617V447','#eea72c'):''),
    'אחרי נתק ב־B הדרך מכוכב העומסים אל A נקטעת. הגשר בצד המקור בלבד.'];
}

export function scanView(image,key,step) {
  const [view,mark,label]=crop(key,step);
  const height=840*Number(image.getAttribute('height'))/Number(image.getAttribute('width'));
  return `<svg role="img" aria-label="${label}" viewBox="${view.join(' ')}">
    <image href="${image.src}" x="0" y="0" width="840" height="${height}"/>
    <g style="mix-blend-mode:multiply">${mark}</g></svg>`;
}

// Reversing a reference arrow rotates a phasor. Conjugating reflects it.
// Both comparisons use the actual current from this exercise.
export function phasorView({a,r,conjugate}) {
  const panel=document.createElement('div');
  panel.className='nt-phasor';
  const opposite=conjugate?-Number(a):Number(a)+180;
  const symbol=conjugate?'I₁':'Iₙ';
  const changed=conjugate?'I₁*':'−Iₙ';
  const controls=conjugate?['זרם הפאזה','צמוד הזרם']:['חזרה למקור','חץ הפוך'];
  const arrow=`M0 0H63M53 -5L63 0L53 5`;
  panel.innerHTML=`<svg role="img" viewBox="0 0 310 150">
    <g transform="translate(155 75)" fill="none" stroke="currentColor">
      <circle r="63" opacity=".14"/><path opacity=".35" d="M-114 0H114M0 -73V73"/>
      <path d="${arrow}" stroke-dasharray="4 3" opacity=".55" stroke-width="2" transform="rotate(${-a})"/>
      <path class="nt-arrow" d="${arrow}" stroke="var(--teal)" stroke-linejoin="round" stroke-width="3.6"/>
      <circle r="3" fill="currentColor"/>
    </g>
    <g fill="currentColor" text-anchor="middle" font-size="13" direction="ltr">
      <text x="282" y="80">Re</text><text x="169" y="14">Im</text>
    </g>
    </svg><bdi dir="ltr" aria-live="polite"></bdi><div>${controls.map(s=>`<button type="button">${s}</button>`).join('')}</div>`;
  const buttons=[...panel.querySelectorAll('button')];
  function select(i) {
    const angle=i?opposite:+a;
    const text=`${i?changed:symbol} = ${r} ∠ ${Number(angle.toFixed(3))}° A`.replace('-','−');
    panel.querySelector('svg').setAttribute('aria-label',controls[i]+' · '+text);
    const display=panel.querySelector('bdi');
    display.textContent=text;
    if (!conjugate) {
      const sub=document.createElement('sub');
      sub.textContent='N';
      display.replaceChildren(i?'−I':'I',sub,text.slice(text.indexOf(' =')));
    }
    panel.querySelector('.nt-arrow').style.transform=`rotate(${-angle}deg)`;
    buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)));
  }
  buttons.forEach((button,j)=>button.onclick=()=>select(j));
  select(0);
  return panel;
}
