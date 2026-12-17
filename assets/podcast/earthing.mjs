// Keep source, supply, load and soil in the same places when the return changes.
// The light traces connectivity. The short back-and-forth motion is schematic AC.
const L = '#ffbf56', N = '#70bcff', PE = '#59e9ae', fault = '#ff8267';
const ink = '#edf9ff', dim = '#abc5d9', back = '#091827';
const path = (d,c,w=6,attrs='') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const text = (x,y,s,c=ink,rtl=false) =>
  `<text x="${x}" y="${y}" font-size="30" font-weight="700" text-anchor="middle" direction="${rtl?'rtl':'ltr'}" fill="${c}">${s}</text>`;
const protective = d => path(d,PE,9)+path(d,'#ffe079',5,'stroke-dasharray="11 16"');
const feed = 'M76 94V74H510', load = 'M510 74V194', returnToSource = 'M510 194H76V174';
const short = 'M510 74H548L540 99L561 90L552 124H590';
const casing = 'M590 124V229Q590 249 570 249H455';
const human = 'M590 124L614 146L650 138V221L627 325';
const earthPath = x => `M${x} 358Q${(76+x)/2} 422 76 358`;
const fromSoil = 'M76 358V174';
const ground = `<rect y="331" width="720" height="99" fill="#40312b"/>
  ${path('M0 331H720','#a08266',4)}
  ${path('M7 351H710M-50 377H703M16 403H718','#745340',3,'stroke-dasharray="5 24 12 55"')}`;
function electrode(x,letter,emphasis) {
  return (emphasis?path(`M${x} 306V365`,PE,38,'opacity=".17"'):'') +
    path(`M${x} 310V364`,'#df9665',15) + path(`M${x-3} 311V360`,'#ffcf9d',4) +
    dot(x,312,8,ink) + text(x+46,352,`R<tspan dy="6" font-size="23">${letter}</tspan>`,emphasis ? PE : ink);
}
const person = `
  ${dot(650,89,25,'#eed3ac')}
  ${path('M650 134V214','#4c8ab3',49)}
  ${path('M590 124L614 146L650 138L680 158V199','#eed3ac',16)}
  ${path('M626 143L650 138L680 158','#4c8ab3',21)}
  ${path('M627 324L650 221L673 324','#9fb5ca',22)}
  ${path('M612 324H628M672 324H688','#eed3ac',13)}`;

export function earth(phase,t,letter='A') {
  // In the fourth recording, the speakers follow this loop one leg at a time.
  const review = phase === 'ttReview';
  // Part 1 devotes multiple sentences to each leg, then compares the same circuits more quickly.
  const slowTT = phase === 'ttSlow', slowTN = phase === 'tncsSlow';
  if (slowTT) phase = 'tt';
  if (slowTN) phase = 'tncs';
  const body = phase === 'body' || phase === 'bodySlow';
  const broken = phase === 'broken', split = phase === 'split', pen = phase === 'pen';
  const combined = broken || split || pen || phase === 'tncs';
  const tns = phase === 'tns', off = phase === 'off';
  const source = phase === 'source' || phase === 'electrodes';
  const local = phase === 'local' || phase === 'electrodes';
  const damaged = review || body || off || phase === 'tt' || phase === 'tncs' || tns;
  const service = combined || tns, earthX = 304;
  const label = combined ? 'TN-C-S' : tns ? 'TN-S' : 'TT';
  const segments = [];
  function trace(d,start,end) {
    if (t < start) return;
    const f = Math.min(1,(t-start)/(end-start));
    const attrs = `pathLength="1000" stroke-dasharray="${(1000*f).toFixed(1)} 1010"`;
    segments.push(path(d,'#65fff5',21,attrs+' opacity=".16"'),path(d,'#fcffee',5,attrs));
    if (f >= 1) segments.push(path(d,'#1ac9ce',4,`stroke-dasharray="9 36" stroke-dashoffset="${(18*Math.sin(t*2)).toFixed(1)}"`));
  }
  if (phase === 'normal' || pen || split || broken) {
    trace(feed,0,1.9);
    trace(load,1.9,2.7);
    if (!broken) trace(returnToSource,2.7,5);
    else {
      trace('M510 194H304V358',2.7,4.5);
      trace(earthPath(earthX),4.5,6.5);
      trace(fromSoil,6.5,8);
    }
  } else if (body) {
    const speed = phase === 'bodySlow' ? 1 : 8/28;
    trace(feed,0,6*speed);
    trace(short,6*speed,9*speed);
    trace(human+'V358',9*speed,16*speed);
    trace(earthPath(627),16*speed,23*speed);
    trace(fromSoil,23*speed,28*speed);
  } else if (review) {
    trace(feed,8,16);
    trace(short,18,20);
    trace(casing,20,21);
    trace('M455 249H304V358',21,22);
    trace(earthPath(earthX),22,25);
    trace(fromSoil,25,28);
  } else if (damaged && !off) {
    const scale = slowTN ? 4.4 : slowTT ? 3 : 1;
    trace(feed,0,2*scale);
    trace(short,2*scale,2.8*scale);
    trace(casing,2.8*scale,3.8*scale);
    if (service) {
      trace(tns ? 'M455 249H76V174' : 'M455 249H304V194H76V174',3.8*scale,7*scale);
    } else {
      trace('M455 249H304V358',3.8*scale,5.3*scale);
      trace(earthPath(earthX),5.3*scale,7*scale);
      trace(fromSoil,7*scale,8*scale);
    }
  } else {
    if (source) trace('M76 194V358',0,2.2);
    if (local) trace('M455 249H304V358',source?2:0,source?4.5:2.5);
  }

  const shared = broken ? 'M76 194H165M227 194H304' : 'M76 194H304';
  const contact = damaged && (!review || t >= 18);
  const edge = off ? dim : (contact || broken) ? fault : local ? PE : '#8daec5';
  return ground +
    // The service is bonded at the split only. No second N–PE bond at the load.
    (pen || split ? path(pen?shared:'M304 194H422M304 194V249H422',PE,34,'opacity=".14"'):'') +
    (source ? path('M76 194V312',PE,31,'opacity=".15"'):'') +
    (local ? path('M455 249H304V312',PE,31,'opacity=".15"'):'') +
    protective('M76 194V310') + electrode(76,'B',source) +
    (!body ? protective('M455 249H304V310') + electrode(earthX,letter,local) : '') +
    (tns ? protective('M76 249H304')+dot(76,249,9,PE) : '') +
    (combined ? protective('M304 194V249') : '') +
    (service ? dot(304,249,8,PE) : '') +
    text(77,40,'שנאי',ink,true) + text(203,58,'L',L) +
    text(317,40,off?'מנותק':'מבטח',off?PE:dim,true) +
    text(520,35,'מכשיר',ink,true) +
    (body ? '' : text(654,50,label,PE)) +
    `<rect x="436" y="48" width="154" height="201" rx="20" fill="#172f45" stroke="${edge}" stroke-width="8"/>` +
    path('M436 74V194',back,14) + path('M436 96V172',edge,8) +
    path(off?'M76 94V74H285L340 49':feed,L,8) +
    (off?path('M349 74H510','#8298a8',7):'') +
    dot(285,74,9,ink)+dot(349,74,9,ink) +
    path('M510 74V194H435',dim,6) +
    `<rect x="491" y="96" width="38" height="76" fill="#364e60" stroke="${ink}" stroke-width="4" rx="3"/>` +
    path('M510 194H304',N,8) +
    (combined ? path(shared,N,10)+protective('M86 194H113M263 194H296') : path('M304 194H76',N,8)) +
    path('M76 194V174',N,8) + dot(76,194,9,ink) +
    dot(76,134,39,'#203b54') + path('M76 95A39 39 0 1 0 76.1 95',ink,5) +
    path('M51 134Q63 100 76 134T101 134',L,5) +
    text(combined?370:217,179,'N',N) +
    (combined ? text(193,broken?145:178,'PEN',broken?fault:PE) + dot(304,194,10,PE) : '') +
    (broken ? path('M178 176L211 210M211 176L178 210',fault,7) : '') +
    (split ? dot(304,194,23,'#58edb438')+text(305,124,'פיצול',PE,true)+path('M304 138V165',PE,3) : '') +
    (!body ? dot(455,249,9,PE)+text(374,237,'PE',PE) : '') +
    (contact ? path(short,off?dim:fault,7) + dot(590,124,9,edge) : '') +
    (body ? person : '') +
    text(181,305,'שיטה',source?PE:dim,true) +
    (body ? text(415,305,'ללא מוליך הגנה',fault,true) :
      text(463,305,broken?'סכנת מתח מגע':'הארקת המתקן',broken?fault:local?PE:dim,true)) +
    text(body?372:535,body?364:397,body?'דרך האדמה':'אדמה','#ffdec3',true) +
    segments.join('');
}
