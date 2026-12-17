// Lesson 3. The motor envelope and the time-current sketch are qualitative.
// Only the current ratios and magnetic ranges use the numerical scales below.
const ink='#eef8ff', muted='#acc8d9', teal='#54efda', amber='#ffbf56', blue='#70bcff';
const violet='#c5a2ff', red='#ff826a', grid='#304d63', navy='#091827';
const r=x=>+x.toFixed(2);
const unit=x=>Math.max(0,Math.min(1,x));
function ease(x) { const f=unit(x); return f*f*(3-2*f) }
const line=(d,color,w=4,attr='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attr}/>`;
const rect=(x,y,w,h,cr,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${cr}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,v,c=ink,size=33)=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="700" direction="${/[א-ת]/.test(v)?'rtl':'ltr'}" font-size="${size}" fill="${c}">${v}</text>`;
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const guide=(d,c=grid)=>line(d,c,3,'stroke-dasharray="6 9"');
const point=(x,y,c)=>dot(x,y,21,c+'36')+dot(x,y,11,navy)+dot(x,y,8,c);

function motor(t) {
  // Front view of the outdoor unit. The rotor accelerates before settling.
  const angle=r(105*(t+1.3*Math.exp(-t/1.3)-1.3)%360);
  return label(112,50,'מפסק',ink,36)+label(483,50,'יחידת מיזוג',ink,36)
    +rect(37,79,150,270,17,'#708ea3')+rect(37,79,145,262,15,'#c8dbe7')
    +seq(2,i=>dot(109,111+i*196,16,'#486477')+line(`M103 ${117+i*196}l12 -12`,'#acc6d7',5))
    +rect(48,142,123,134,10,'#17374f')+label(109,187,'10 A',ink,39)
    +rect(74,202,70,61,9,navy)+rect(63,215,91,31,5,teal)+line('M72 224H145','#c5fff5',5)
    +line('M187 211H280',grid,14)+line('M187 211H280',amber,6,`stroke-dasharray="11 19" stroke-dashoffset="${r(-28*Math.sin(t*2))}"`)
    +rect(275,82,411,255,21,'#63839b')+rect(275,82,402,246,20,'#acc8d9')
    +rect(286,92,380,225,15,'#1d3b51')
    +seq(2,i=>rect(310+i*275,337,57,13,4,'#aecbdc'))
    +seq(10,i=>rect(540,111+i*20,105,10,5,'#628296'))
    +dot(409,204,104,'#789eaf')+dot(409,204,97,navy)
    +`<g transform="translate(409 204) rotate(${angle})">`
    +seq(3,i=>`<path transform="rotate(${i*120})" fill="${i?blue:teal}" d="M-14 -7 Q-81 -63 -19 -83 Q19 -94 43 -62 Q44 -49 13 -10 L0 0Z"/>`)
    +dot(0,0,24,'#5a798c')+dot(0,0,17,ink)+'</g>'
    +label(112,402,'זרם נקוב',muted)+label(480,402,'המנוע מתחיל להסתובב',teal);
}

function peak(t) {
  // Envelope of the RMS current, not the instantaneous sinusoidal waveform.
  const u=unit(t/6.5);
  const x=f=>r(103+543*f);
  const y=f=>r(335-5.2*(10+40*(1-ease((f-.08)/.63))));
  const trace=f=>seq(61,i=>(i?'L':'M')+x(f*i/60)+' '+y(f*i/60));
  return label(56,41,'I (A)',ink)+label(403,41,'זרם המנוע',ink,35)
    +seq(5,i=>line(`M103 ${75+i*52}H657`,grid,2))
    +line('M103 65V335H676l-15 -8m15 8l-15 8',muted,4)
    +label(48,85,'50',amber,36)+label(48,294,'10',teal,36)+label(52,346,'0',muted)
    +guide('M103 283H656',teal)
    +line(trace(1),'#54758b',6)+line(trace(u),amber,8)
    +(u>.71?line(`M${x(.71)} 283H${x(u)}`,teal,8):'')
    +guide(`M${x(u)} ${y(u)}V335`,muted)
    +'<g stroke="#091827" stroke-width="7" paint-order="stroke">'
    +label(192,174,'התנעה',amber,35)+label(569,233,'עבודה',teal,35)+'</g>'
    +point(x(u),y(u),u>.71?teal:amber)
    +label(366,401,'זמן מתחילת ההתנעה',muted);
}

// A shared logarithmic horizontal scale keeps all three limits, 5× and
// the 30× fault visible side by side. The vertical time axis is uncalibrated.
const steps=[1,3,5,10,20,30];
const X=m=>r(104+557*Math.log(m)/Math.log(30));
function scale(mark) {
  return steps.map(m=>guide(`M${X(m)} 69V306`)
      +label(X(m),352,m,m===mark?(m===30?red:amber):ink,35)).join('')
    +line('M104 307H683l-13 -7m13 7l-13 7',muted,3)
    +label(55,351,'I/Iₙ',muted,32);
}

function curve(t) {
  const x5=X(5), x10=X(10);
  const thermal='M126 64C133 170 230 189 '+x5+' 208L'+x10+' 149C262 127 200 100 166 64Z';
  const magnetic=`M${x5} 208L${x10} 149V239Q505 258 661 271V290Q454 289 ${x5} 265Z`;
  const trace='M146 64C166 157 264 153 425 178V251Q495 272 661 280';
  const p=ease(t/7);
  return scale()
    +label(182,39,'זמן עד הניתוק',ink)+label(49,92,'ארוך',muted,31)+label(49,294,'קצר',muted,31)
    +line('M104 307V60l-7 13m7 -13l7 13',muted,3)
    +`<path d="${thermal}" fill="${amber}" opacity=".35"/><path d="${magnetic}" fill="${teal}" opacity=".35"/>`
    +line(trace,ink,4,`pathLength="1" stroke-dasharray="${r(p)} 2"`)
    +label(385,105,'תרמי',amber,36)+label(573,211,'מגנטי',teal,36)
    +label(363,409,'אופיין לדוגמה ללא כיול זמן',muted,32);
}

const ranges=[['B',3,5,amber],['C',5,10,teal],['D',10,20,violet]];
function bands(phase,t) {
  const five=phase==='fiveB'||phase==='fiveCD';
  const mark=five?5:phase==='short'?30:null;
  const color=five?amber:red;
  let svg=scale(mark)+label(360,42,'תחום ההפעלה המגנטית',ink,35);
  for (const [i,[type,lo,hi,c]] of ranges.entries()) {
    const y=101+i*78;
    const focus=phase===type||(phase==='fiveB'&&i===0)||(phase==='fiveCD'&&i>0);
    const strong=focus||phase==='all'||phase==='short';
    const active=strong?c:muted;
    const left=X(lo), right=X(hi), fill=phase==='all'?ease((t-i*.55)/1.5):1;
    svg+=label(52,y+13,type,active,39)+line(`M104 ${y}H661`,grid,3)
      +rect(left,y-20,r((right-left)*fill),40,4,strong?c+'52':'#294356')
      +line(`M${left} ${y-19}v38M${right} ${y-19}v38`,active,5)
      +rect(133,y-21,132,42,6,navy)+label(199,y+11,lo+'–'+hi,active,34);
    if(focus) svg+=line(`M${left} ${y}H${r(left+(right-left)*ease(t/1.6))}`,c,8);
  }
  if(mark) {
    const x=X(mark), end=phase==='fiveB'?101:phase==='fiveCD'?179:257;
    const start=phase==='fiveCD'?101:69;
    svg+=line(`M${x} 61V306`,color,4)
      +`<path d="M${x-12} 60h24l-12 16Z" fill="${color}"/>`
      +point(x,r(start+(end-start)*ease(t/1.7)),color)
      +label(362,409,five?'50 A ÷ 10 A = 5':'300 A ÷ 10 A = 30',color,36);
  } else {
    const selected=ranges.find(row=>row[0]===phase);
    svg+=selected ? label(360,408,selected[0]+'10  ·  '+selected[1]*10+'–'+selected[2]*10+' A',selected[3],36)
      :label(360,409,'כפולות של הזרם הנקוב',muted);
  }
  return svg;
}

export function inrush(phase,t) {
  if(phase==='motor') return motor(t);
  if(phase==='peak') return peak(t);
  if(phase==='curve') return curve(t);
  return bands(phase,t);
}
