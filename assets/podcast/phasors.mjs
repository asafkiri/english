// Power triangle for a sinusoidal load. P and the scale stay fixed throughout
// each comparison. Only show numbers if the recording supplies the inputs.
const teal='#54efda', gold='#ffbf56', sky='#70bcff', violet='#c5a2ff';
const white='#eff8ff', muted='#a6bed0', bg='#091827';
const line=(d,c,w,extra='') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const label=(x,y,str,c,size=33,rtl=false) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" direction="${rtl?'rtl':'ltr'}" stroke="${bg}" stroke-width="5" paint-order="stroke" fill="${c}">${str}</text>`;
const disc=(x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fmt=n=>String(+n.toFixed(2));
const tween=(t,start,duration)=>{
  const u=Math.max(0,Math.min(1,(t-start)/duration));
  return u*u*(3-2*u);
};

function vector(x,y,dx,dy,c) {
  const length=Math.hypot(dx,dy);
  if (length<2) return '';
  const head=Math.min(20,length*.45);
  return `<g transform="translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})">
    ${line('M0 0H'+(length-head*.6),c,7)}
    <path fill="${c}" d="M${length} 0l${-head} ${head*.5}v${-head}z"/></g>`;
}

export function triangle(phase,t) {
  const [step,power,before,after]=phase.split(':');
  const numbers=!!power, over=step==='over';
  const p=Number(power||8), q1=Number(before||6), q2=Number(after||(over?-2:2.4));
  const compare=over || step==='correct' || step==='after';
  const progress=step==='after'?1:compare?tween(t,1.2,6.8):0;
  const q=q1+(q2-q1)*progress, s=Math.hypot(p,q);
  const active=step==='p', showS=!active && step!=='q';
  const scale=Math.min(316/p,247/(q1+Math.max(0,-q2)));
  const ox=38, oy=313+Math.min(0,q2)*scale, dx=p*scale;
  const x=ox+dx, h=q*scale, top=oy-q1*scale, y=oy-h;
  const angle=Math.atan2(q,p);
  const rise=step==='q'?tween(t,0,2):1;
  const slope=step==='s'?tween(t,0,2.5):1;
  const baseline=active?tween(t,0,2):1;
  const grid=Array.from({length:8},(_,i)=>`M${ox+i*46} 50V341M${ox} ${312-i*38}H${x}`).join('');
  let svg=line(grid,'#183347',1.8);
  // The previous S and the area removed from the triangle remain visible.
  if (compare) {
    svg+=`<path d="M${ox} ${oy}L${x} ${top}V${y}Z" fill="${violet}" opacity=".09"/>`
      +line(`M${ox} ${oy}L${x} ${top}V${oy}`,muted,3,'stroke-dasharray="7 10"');
    if (top+40<y) {
      svg+=line(`M${x} ${top}h80M${x} ${y}h80`,violet,2,'stroke-dasharray="4 6"')
        +vector(x+73,top,0,y-top,violet)
        +label(x+73,top-12,'Q<tspan dy="6" font-size="23">C</tspan>',violet,31);
    }
  }
  if (showS) {
    svg+=`<path d="M${ox} ${oy}h${dx}V${y}Z" fill="${q<0?violet:sky}" opacity="${.13*slope}"/>`;
    if (Math.abs(h)>23)
      svg+=line(`M${x-18} ${oy}v${-18*Math.sign(h)}h18`,muted,2.5);
  }
  svg+=vector(ox,oy,dx*baseline,0,teal) + label(ox+dx*(over ? .33 : .71),oy+(over?72:40),'P',teal);
  if (!active) {
    svg+=vector(x,oy,0,-h*rise,q<0?violet:gold)
      +label(x+32,Math.abs(h)<72?oy+(h<0?57:-40):oy-h*.46+10,'Q',q<0?violet:gold);
  }
  if (showS) {
    const r=step==='pf'?110:80;
    if (Math.abs(angle)>.16) {
      const ax=ox+r*Math.cos(angle), ay=oy-r*Math.sin(angle);
      svg+=`<path d="M${ox} ${oy}h${r}A${r} ${r} 0 0 ${q<0?1:0} ${ax} ${ay}Z" fill="#ffbf5626"/>`
        +line(`M${ox+r} ${oy}A${r} ${r} 0 0 ${q<0?1:0} ${ax} ${ay}`,gold,4)
        +label(ox+(r+30)*Math.cos(angle/2),oy-(r+30)*Math.sin(angle/2)+8,'φ',gold);
    }
    svg+=vector(ox,oy,dx*slope,-h*slope,sky)
      +label(ox+dx*.52-14,oy-Math.max(h,0)*.52-23,'S',sky,37)
      +disc(ox+dx*slope,oy-h*slope,11,bg)+disc(ox+dx*slope,oy-h*slope,7,white);
  }
  svg+=disc(ox,oy,7,white);
  const maxS=Math.hypot(p,Math.max(q1,Math.abs(q2)));
  const rows=[
    ['הספק פעיל',numbers?fmt(p)+' kW':'P  ·  kW',teal,p*baseline/maxS],
    ['הספק היגבי',numbers?fmt(q)+' kVAr':'Q  ·  kVAr',q<0?violet:gold,Math.abs(q*rise)/maxS],
    ['הספק מדומה',numbers?fmt(s)+' kVA':'S  ·  kVA',sky,s*slope/maxS]
  ];
  for (let i=0;i<(active?1:showS?3:2);i++) {
    const [description,unit,col,fraction]=rows[i], yy=54+i*111;
    svg+=label(592,yy,description,white,30,true)+label(592,yy+40,unit,col,32)
      +line(`M505 ${yy+59}h174`,'#243e54',8);
    if(fraction>.01) svg+=line(`M505 ${yy+59}h${174*fraction}`,col,8);
  }
  const pf=numbers?'cos φ = '+(p/s).toFixed(3):'cos φ = P / S';
  const summary=active?'העבודה וההפסדים':!showS?'חילופי אנרגיה עם השדה':compare?
    (over?(q<0?'פיצוי יתר':'מוסיפים קיבול'):'ההספק הפעיל קבוע'):'מקדם ההספק';
  svg+=line('M34 369H687','#233c51',2)
    +label(showS?536:360,411,summary,white,30,true);
  if (showS) svg+=label(186,411,pf,step==='pf'?gold:white,34);
  return svg;
}
