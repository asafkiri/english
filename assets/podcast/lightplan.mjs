// Points on one straight line. The two readings move in lockstep.
// The classroom table and the 2022 exercise refer to different columns.
const white='#ecf7ff',blue='#85c5ff',mint='#60efda',gold='#ffca70', muted='#a3bdd0';
const ease=x=>{const p=Math.min(1,Math.max(0,x));return p*p*(3-2*p)};
const q=x=>Math.round(x*10)/10;
const text=(x,y,s,c=white,size=36)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-weight="700" font-size="${size}" fill="${c}">${s}</text>`;
const line=(d,c,w=4,attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${attrs}/>`;
const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fade=(alpha,markup)=>`<g opacity="${alpha.toFixed(2)}">${markup}</g>`;
const dashed='stroke-dasharray="8 10"';

export function interpolate(phase,t) {
  const exam=phase==='hall', fifth=phase==='fifth';
  const a=exam?60:61,b=exam?66:68;
  const mark=phase!=='rows', result=exam||fifth||phase==='answer';
  const rising=phase==='rise', distance=phase==='gap';
  const u=fifth ? .5-.3*ease(t/3) : .5;
  // Only label the final point. Rounding two moving axis labels independently
  // would show pairs of values that do not lie on the same straight line.
  const labels=fifth ? ease((t-3)/.3) : 1;
  const x=q(160+480*u),y=q(320-224*u);
  let art=text(75,45,'η (%)',blue,36)+text(409,44,exam?'קיץ 2022 · החזרי אור 50% ו־50%':'דוגמת הלוח',white,34)
    +line('M126 68V320H683',muted,3)
    +line('M126 96H640V320',muted,2,dashed)
    +text(65,107,b+'%',blue)+text(65,332,a+'%',blue)
    +text(160,370,2,gold,41)+text(640,370,3,gold,41)+text(61,372,'Rₖ',gold,39);
  for(let i=1;i<10;i++)art+=line(`M${160+i*48} 320v${i===5?17:9}`,muted,3);
  const stroke=phase==='rows'?ease((t-1)/2.7):1;
  art+=line('M160 320L640 96',blue,6,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-stroke}"`)
    +dot(160,320,10,gold)+dot(640,96,10,gold);
  if(mark){
    const z=phase==='locate'?ease(t/2):1;
    art+=line(`M${x} 320V${q(320-(320-y)*z)}`,mint,4,dashed)
      +fade(labels,text(x,370,fifth?'2.2':'2.5',mint,39))
      +dot(x,320,7,mint);
    if(z===1){
      art+=dot(x,y,19,'#174f59')+dot(x,y,10,mint);
      if(!distance) {
        const h=rising?ease(t/1.6):1;
        art+=line(`M${x} ${y}H${q(x-(x-126)*h)}`,mint,4,dashed)
          +fade(h*labels,text(65,y+12,result?q(a+(b-a)*u)+'%':'?',mint,36));
      }
    }
  }
  if(distance||rising){
    const top=distance?96:q(96+(y-96)*ease(t/1.8));
    art+=line(`M600 320h20M610 320V${top}M600 ${top}h20`,gold)
      +fade(distance ? 1 : ease((t-1.4)/.4),
        rect(486,208,105,50,'#4e3a20',13)+text(538,246,distance?'+7':'+3.5',gold,36));
  }
  return art+text(397,417,fifth?'חמישית מהדרך':mark?'מחצית הדרך':'שתי שורות מאותה עמודה',mint,31);
}

// Nine by five equal square cells. The drawing zooms in on the first
// two centres before comparing a symmetric layout with a shifted one.
const halo=`<defs><radialGradient id="plan-glow"><stop stop-color="#ffe798" stop-opacity=".68"/>
  <stop offset="1" stop-color="#ffb84c" stop-opacity="0"/></radialGradient></defs>`;
const bulb=(x,y,r)=>dot(x,y,3.9*r,'url(#plan-glow)')+dot(x,y,r,'#ffca72')+dot(x,y,r*.59,'#ffffde');
const span=(x,z,y,c)=>line(`M${x} ${y}H${z}M${x} ${y-13}v26M${z} ${y-13}v26`,c);
function floor(phase,t) {
  const grid=phase!=='floor', pitch=phase==='pitch',edge=phase==='edge';
  const x=120,y=66,d=60;
  let art=halo+rect(x,y,d*9,d*5,'#142e46')+
    text(390,46,phase==='layout'?'9 גופים לאורך':'45 m',blue,39)
    +text(58,224,phase==='layout'?'5':'25 m',blue,34);
  if(grid) {
    for(let i=1;i<9;i++)art+=line(`M${x+i*d} ${y}v300`,'#396083',2);
    for(let j=1;j<5;j++)art+=line(`M${x} ${y+j*d}h540`,'#396083',2);
    for(let j=0;j<5;j++) for(let i=0;i<9;i++) {
      const active=!(edge||pitch)||j===4 && i<2;
      const alpha=phase==='layout' ? .18+.82*ease((t+.25-i*.19-j*.58)/.8) : 1;
      art+=fade(active?alpha:.39,bulb(x+d*i+30,y+d*j+30,10));
    }
  }
  art+=line('M120 66H660V366H120Z',white);
  if(edge||pitch){
    art+=line('M150 352V395M210 352V395',mint,3,dashed)
      +span(edge?120:150,edge?150:210,389,mint)
      +text(452,411,edge?'מהקיר למרכז הגוף הראשון':'מרחק בין מרכזים',mint,34);
  }else art+=text(390,412,grid?'5 שורות של 9 גופים':'בית מלאכה · מבט על',muted,33);
  return art;
}

export function lightplan(phase,t){
  if(['floor','layout','pitch','edge'].includes(phase))return floor(phase,t);
  const shifted=phase==='near', halves=phase==='halves';
  const x=194-72*ease(shifted?t/2:0), wall=phase==='wall'||shifted;
  let art=halo+rect(74,94,480,240,'#153049')
    +rect(74,94,240,240,'#15515a',0)
    +line('M74 94H554V334H74Z M314 94V334','#8cacc6',4)
    +line('M74 74V354',white,12)
    +text(34,224,'קיר',white,31)
    +line('M74 214H554M194 94V334M434 94V334','#95d7d6',2,dashed);
  for(const cx of [x,434])art+=bulb(cx,214,26);
  if(shifted){
    art+=line(`M${x} 214L74 140M${x} 214L74 288M${x} 214H74`,'#ff907f',5)
      +line(`M${x} 214L194 214`,muted,4,dashed)+dot(194,214,7,white)
      +text(632,190,'קרוב','#ff9987',34)+text(632,234,'לקיר','#ff9987',34);
  }else{
    art+=span(194,434,74,gold)+text(314,51,'5 m',gold,38)
      +line('M194 90V70M434 90V70',gold,3)
      +text(629,198,'מבט',muted,35)+text(629,243,'על',muted,35);
  }
  if(phase==='cell'){
    art+=line('M74 94H314V334H74Z',mint,6,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-ease(t/2)}"`)
      +text(194,406,'5 × 5 m',mint,39);
  }else if(wall){
    art+=span(74,x,362,mint)+line(`M${x} 250V362`,mint,3,dashed)
      +text(138,411,shifted&&t>2?'1 m':q((x-74)/48)+' m',mint,37)
      +text(434,411,shifted?'המרכז זז':'חצי תא עד הקיר',white,33);
  }else if(halves){
    art+=span(194,314,359,mint)+span(314,434,359,blue)
      +text(248,410,'2.5 m',mint,35)+text(380,410,'2.5 m',blue,35);
  }
  return art;
}
