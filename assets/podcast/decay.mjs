// Lesson 5 · RC discharge and the sinusoidal voltage on one capacitor.
// All graph coordinates derive from the model, including after a seek.
const paper='#f2f8fc', teal='#54efda', gold='#ffbf56', violet='#c5a2ff';
const red='#ff826a', blue='#70bcff', pale='#adc8d9', grid='#304d63', panel='#112c41';
const lim=x=>Math.max(0,Math.min(1,x)), round=x=>+x.toFixed(2);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const path=(d,c,w=5,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const text=(x,y,v,c=paper,size=31)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="bold" text-anchor="middle" direction="${/[א-ת]/.test(v)?'rtl':'ltr'}">${v}</text>`;
const guide=(d,c=grid)=>path(d,c,3,'stroke-dasharray="6 10"');
const moving=(x,y,s)=>dot(x,y,19,s+'36')+dot(x,y,9,s);
const k=Math.log(566/50);
const sample=(n,fn)=>seq(n+1,i=>(i?'L':'M')+fn(i/n).map(round).join(' '));

// The isolated equivalent circuit starts with positive voltage on the upper plate.
// Current is conventional current outside the dielectric. Its magnitude falls with U.
function circuit(p,t){
  const drain=p==='drain';
  const f=drain?lim(t/13):0, u=Math.exp(-3.4*f);
  const hot=drain?red:pale;
  const wire='M300 165V98H579V172';
  const back='M579 278V347H300V275';

  const flow=d=>path(d,gold,5,`stroke-dasharray="10 31" stroke-dashoffset="${round(-220*(1-u))}" opacity="${round(Math.sqrt(u))}"`);
  return text(111,42,'הזנה מנותקת',pale)+text(300,42,'קבל',violet)+text(574,42,drain?'נגד פריקה':'אין מסלול',drain?teal:red)
    +path('M67 178V98H113L171 65M67 258V347H113L171 314',pale,7)
    +dot(67,218,39,panel)+path('M67 179A39 39 0 1 0 67.1 179',pale)
    +path('M42 218q12 -31 25 0t25 0',blue)
    +path('M178 98H300V165M178 347H300V275',paper,7)
    +seq(2,i=>dot(113,98+249*i,9,pale)+dot(178,98+249*i,9,paper))
    +box(223,165,154,110,5,`rgba(187,154,255,${.08+.28*u})`)
    +seq(5,i=>`<g opacity="${round(u)}">${path(`M${239+i*30} 190v56m-6 -8l6 8 6 -8`,violet,3)}</g>`)
    +path('M220 165H380M220 275H380',violet,12)
    +seq(4,i=>`<g opacity="${round(lim(u*4-i))}">${text(243+38*i,150,'+',gold,35)+text(243+38*i,311,'−',blue,35)}</g>`)
    +text(171,235,'C',violet,40)
    +path(drain?wire:'M300 98H579V172',drain?paper:grid,7)+path(drain?back:'M579 278V347H300',drain?paper:grid,7)
    +(drain ? dot(300,98,8,paper)+dot(300,347,8,paper)+flow(wire)+flow(back)
      +box(551,172,56,106,5,panel)+path('M551 172h56v106h-56Z',teal)
      +path('M579 172V278',hot,34,`opacity="${round(.6*u*u)}"`)+text(648,237,'R',teal,39)
      +seq(3,i=>path(`M${463+26*i} 247q-9 -12 0 -24t0 -24`,gold,5,`opacity="${round(Math.sqrt(u))}"`))
      : dot(579,172,9,pale)+dot(579,278,9,pale)+path('M561 207L597 243M561 243L597 207',red,7))
    +box(38,375,644,47,13,panel)
    +box(55,389,337,18,9,grid)+box(55,389,round(337*u),18,9,drain?violet:gold)
    +text(530,409,drain?'המתח יורד':'המתח נשמר',drain?paper:gold);
}

function graph(p,t){
  const minutes=p==='minutes'||p==='compareMinutes', ratio=p==='ratio';
  const slow=p==='slow', target=p==='limit', compare=p==='compare'||p==='compareMinutes';
  const first=p==='early', late=p==='late';
  const focus=slow||compare;
  const mult=slow ? .5 : compare ? 5 : 1;
  const x=v=>round(116+532*v), y=u=>round(334-265*u);
  const U=v=>Math.exp(-k*v*mult), curve=m=>sample(110,v=>[x(v),y(Math.exp(-k*v*m))]);
  let pos=first ? .24*lim(t/12) : late ? .24+.76*lim(t/15) : lim(t/9);
  if (target||ratio) pos=1;
  const active=slow?red:teal;
  const now=compare?Math.min(.2,pos):pos;
  const a=x(now), b=y(U(now)), lo=y(50/566);
  return text(80,43,'U (V)',violet,32)
    +text(425,43,first?'תחילת הפריקה':late?'בהמשך הפריקה':slow?'התנגדות כפולה':compare?'אותו קבל, זמני פריקה שונים':target?'הגבול בדוגמה':'דעיכת המתח',paper,32)
    +seq(5,i=>path(`M116 ${y(i/5)}H648`,grid,2))
    +seq(5,i=>guide(`M${x((i+1)/5)} 69V334`))
    +path('M116 61V334H674',pale,4)
    +text(59,79,'566',paper)+text(64,lo+8,'50',gold)+text(96,372,'0',pale)
    +text(x(.2),372,minutes?'1':'60',compare?teal:pale)+text(648,372,minutes?'5':'300',compare?blue:paper)
    +text(378,372,minutes?'זמן בדקות':'t (s)',pale,30)
    +guide(`M116 ${lo}H666`,gold)
    +path(curve(1),focus?blue:grid,focus?5:4)
    +path(sample(110,v=>[x(v*pos),y(U(v*pos))]),active,7)
    +guide(`M${a} ${b}V334`,active)+moving(a,b,active)
    +(compare && t>=13 ? moving(x(.2),y(Math.exp(-k*.2)),blue)+text(363,150,'≈ 348 V',blue,32) : '')
    +(compare? moving(648,lo,blue)+text(222,411,'תקנה 47',teal,30)+text(609,411,'תרגיל',blue,30)
      :ratio?moving(116,69,violet)+text(390,413,'50 V / 566 V',gold,36)
      :text(392,413,`${minutes?round(now*5)+' min':Math.round(now*300)+' s'}    ·    ${Math.round(U(now)*566)} V`,active,34))
    +(slow?text(465,108,'2R',red,39)+text(431,232,'R',blue,35)
      :target?text(463,130,'62.5 kΩ',teal,43)
      :compare?text(439,104,'50 V',gold,37)
      :ratio?text(299,99,'U₀ = 566 V',violet,35)+text(530,252,'U<tspan dy="7" font-size="25">C</tspan><tspan dy="-7"> = 50 V</tspan>',gold,35)
        +path('M200 93L133 73',violet,3)+path('M580 264L630 302',gold,3)
      :text(466,128,'U(t)',teal,36));
}

function sine(p,t){
  const peak=p!=='rms', off=p==='isolate';
  const x=f=>round(95+544*f), y=f=>round(231-145*Math.sin(f*2*Math.PI));
  const rms=round(231-145/Math.SQRT2);
  const fraction=off ? .25*lim(t/3) : peak ? lim(t/5)*.25 : (t/7)%1;
  const a=x(fraction), b=y(fraction);
  return text(151,42,'מתח רגעי',paper)
    +text(522,42,peak?'ערך שיא':'ערך יעיל',peak?gold:teal)
    +path('M95 69V388M95 231H679',pale,4)
    +text(48,241,'0',pale)+text(673,269,'t',pale)
    +seq(4,i=>guide(`M${x((i+1)*.25)} 85V375`))
    +text(44,95,'566',peak?gold:pale,30)+text(44,rms+9,'400',teal,30)
    +text(48,389,'−566',pale,29)
    +guide(`M95 ${rms}H644`,teal)
    +path(sample(120,v=>[x(v),y(v)]),off?grid:blue,7)
    +(peak ? guide('M95 86H401',gold)+text(495,96,'≈ 566 V',gold,35):'')
    +text(491,rms+36,'400 V',teal,32)
    +(off?path(sample(42,v=>[x(v*fraction),y(v*fraction)]),blue,7)+guide(`M${a} ${b}V231`,gold)
      +text(241,289,'רגע הניתוק',gold,30):'')
    +moving(a,b,peak?gold:paper);
}

export function decay(phase,t){
  if (phase==='charged'||phase==='drain') return circuit(phase,t);
  if (phase==='rms'||phase==='peak'||phase==='isolate') return sine(phase,t);
  return graph(phase,t);
}
