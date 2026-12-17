// Spring 2023 A, question 3. Keep the two voltage levels and the open
// contacts at the same coordinates throughout the explanation.
const paper = '#f3fafc', muted = '#afcadb', sea = '#54efda', gold = '#ffbf56', hot = '#ff8063';
const night = '#091827', wire = '#628399';
const unit = n => Math.min(1, Math.max(0, n));
const fmt = n => +n.toFixed(2);
const path = (d,c,w,more='') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${more}/>`;
const dot = (x,y,r,fill,stroke='none',w=0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const label = (x,y,s,c=paper,size=30) =>
  `<text x="${x}" y="${y}" fill="${c}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" text-anchor="middle" font-weight="650" font-size="${size}">${s}</text>`;

// A leading edge comes into view on the part of the line described in
// the recording. No path crosses the gap or the transformer windings.
function trace(d, color, t, progress=1) {
  if (progress <= 0) return '';
  const edge = progress >= 1 ? '' : `pathLength="100" stroke-dasharray="${fmt(100*progress)} 101"`;
  return path(d,color,20,`opacity=".12" ${edge}`) + path(d,color,7,edge) +
    (progress < 1 ? '' : path(d, paper, 4, `stroke-dasharray="10 63" stroke-dashoffset="${fmt(-38*t % 73)}"`));
}

function short(x,y,t) {
  const pulse = (t/2.5)%1;
  return `<g transform="translate(${x} ${y})">
    <g opacity="${fmt((1-pulse)*.8)}">${dot(0,0,fmt(28+24*pulse),'none',hot,3)}</g>
    ${dot(0,0,28,'#492a2b',hot,3)}
    <path fill="${hot}" stroke="${hot}" stroke-width="2" d="M6 -20L-13 3H-2L-6 20L14 -4H2Z"/>
  </g>`;
}

function alternator(index,y,c,t) {
  return `<g transform="translate(86 ${y})">
    ${dot(0,0,54,'#112e41',c,4)}
    <circle r="46" fill="none" stroke="${c}" stroke-width="3.5" stroke-dasharray="4 14.06" opacity=".55" transform="rotate(${fmt(14*t%360)})"/>
    ${label(0,4,'G'+index,paper,34)}
    ${path('M-23 20q11-18 23 0t23 0',c,4)}
  </g>`;
}

function transformer(index,y,c,phase,t) {
  const upper = index === 2;
  const [uk, other] = upper ? [8.5, 8] : [8, 8.5];
  const share = 100 * other / (uk + other);
  const value = phase === 'impedance' ? 'uₖ = '+uk+'%' : phase === 'share' ? share.toFixed(2)+'%' : '';
  const dy = upper ? -70 : 92;
  const meter = phase !== 'share' ? '' : path('M-95 0H95',wire,9) +
    path('M-95 0h'+fmt(1.9*share*unit(.3+t/2)),c,9) + path('M0 -8V8',paper,3);
  return `<g transform="translate(431 ${y})">
    ${dot(-24,0,42,c+'0e',c,5)}${dot(24,0,42,c+'0e',c,5)}
    ${label(0,upper?73:-53,'T'+index,c)}
    ${value ? label(0,dy,value,c,33) : ''}
    <g transform="translate(0 ${upper?-54:54})">${meter}</g>
  </g>`;
}

function station(phase,t) {
  const parallel = ['closed','impedance','share'].includes(phase);
  const fault = !parallel && phase !== 'open';
  const direct = phase === 'both' || phase === 'G2';
  const detour = phase === 'detour';
  const long = phase === 'both' || phase === 'G1';
  const glow = phase === 'gap';
  const instant = s => long || (detour && t >= s);
  // 939 s → G1, 942 s → T1, 945 s → common bus, 948 s → T2, 950 s → A.
  const leg = (d,s,e) => trace(d,gold,t,long ? 1 : detour ? unit((t-s)/(e-s)) : 0);
  const upper = parallel ? sea : instant(9) ? gold : muted;
  const lower = parallel || instant(3) ? gold : muted;
  const contact = parallel ? sea : glow ? hot : muted;
  const angle = parallel ? 0 : -35;
  return `
    ${label(86,40,'15 kV',muted)}${label(619,40,'400 kV',muted)}
    ${path('M250 54V180 M250 250V376 M614 60V370',wire,12)}
    ${path('M140 112H365M497 112H684 M140 318H365M497 318H684',wire,6)}
    ${direct ? trace('M140 112H250',sea,t) : ''}
    ${leg('M140 318H365',0,3)}${leg('M497 318H614',4,6)}
    ${leg('M614 318V112',6,8)}${leg('M614 112H497',8,9)}
    ${leg('M365 112H250',10,11.8)}
    ${parallel ? trace('M140 112H365 M497 112H683',sea,t)+trace('M140 318H365 M497 318H683',gold,t) : ''}
    ${dot(614,112,8,instant(8)||parallel?upper:muted)}${dot(614,318,8,instant(6)||parallel?gold:muted)}
    ${dot(250,318,8,parallel||instant(1.5)?gold:muted)}${dot(250,112,8,parallel?sea:muted)}
    ${alternator(2,112,direct||parallel?sea:muted,t)}${alternator(1,318,parallel||instant(0)?gold:muted,t)}
    ${transformer(2,112,upper,phase,t)}${transformer(1,318,lower,phase,t)}
    ${glow ? `<g opacity="${fmt(.3+.18*Math.sin(2.5*t))}">${dot(234,215,58,'none',hot,4)}</g>` : ''}
    ${path('M250 250V180',contact,8,`transform="rotate(${angle} 250 250)"`)}
    ${dot(250,180,9,night,contact,5)}${dot(250,250,9,night,contact,5)}
    ${label(104,206,'CB1',muted)}${label(104,243,parallel?'סגור':'פתוח',contact,32)}
    ${label(304,81,'A',fault?hot:paper,32)}${fault?short(250,112,t):''}
  `;
}

// Power station, pylon, substation. No simulated current directions for
// the final scenario as the recording leaves the system unspecified.
function site(x,y,icon) {
  const symbols = [
    path('M-21 16V-3L-6-12V-3L6-12V-3H11V-20H19V16Z M-13 7h4 M-2 7h4 M9 7h4',paper,3),
    path('M-14 22L0-22L14 22 M-16-10H16 M-21 2H21 M-12 20L7 3 M12 20L-7 3 M-16-10v4M16-10v4M-21 2v5M21 2v5',paper,3),
    dot(-7,0,13,'none',paper,3)+dot(7,0,13,'none',paper,3)
  ];
  return `<g transform="translate(${x} ${y})">${dot(0,0,35,'#103043',sea,3)}${symbols[icon]}</g>`;
}

// A schematic network for the final thought experiment, separate from the exam.
function network(multi,t) {
  const sites = [[116,113],[354,74],[600,133],[548,324],[286,355],[96,286],[319,206]];
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[1,6],[6,2],[6,3],[6,4],[6,5]];
  const lines = edges.map(([a,b],i) => {
    const d = 'M'+sites[a]+'L'+sites[b];
    const pct = multi ? 100 : fmt(100*unit(t*.56-i*.09));
    return (pct<100 ? path(d,'#284658',5) : '') +
      path(d,wire,6,`pathLength="100" stroke-dasharray="${pct} 101"`);
  }).join('');
  const nodes = sites.map(([x,y],i) => {
    if (i===6 || multi && (i===0 || i===3)) return short(x,y,t);
    return site(x,y,[2,1,0,1,2,0][i]);
  }).join('');
  return lines + nodes;
}

export function generators(phase,t=0) {
  const grid = phase === 'grid' || phase === 'multi';
  return `<g stroke-linecap="round" stroke-linejoin="round">${grid?network(phase==='multi',t):station(phase,t)}</g>`;
}
