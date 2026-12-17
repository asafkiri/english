// Direct lighting. All heights in the worked section share a single scale.
// Moving marks trace light paths schematically, not a photometric distribution.
const mint='#59efdb', blue='#7fc7ff', gold='#ffca74', cream='#fff1ba';
const white='#f0f7ff', grey='#a3bfd2', ink='#091827', coral='#ff9075';
const q=x=>Math.round(x*10)/10;
function ease(x) {
  const p=Math.max(0,Math.min(x,1));
  return p*p*(3-2*p);
}
const line=(d,c,w=4,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const fill=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const label=(x,y,s,c=white,n=35)=>`<text x="${x}" y="${y}" fill="${c}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-weight="700" text-anchor="middle" font-size="${n}">${s}</text>`;
const fade=(a,s)=>`<g opacity="${a.toFixed(2)}">${s}</g>`;
const defs=`<defs>
  <linearGradient id="lrCone" x2="0" y2="1">
    <stop stop-color="#fff4ad" stop-opacity=".66"/><stop offset="1" stop-color="#ffbb59" stop-opacity=".12"/>
  </linearGradient>
  <linearGradient id="lrLamp">
    <stop stop-color="#304c63"/><stop offset=".3" stop-color="#99cdd7"/><stop offset="1" stop-color="#476781"/>
  </linearGradient>
  <radialGradient id="lrGlow">
    <stop stop-color="#fff19e" stop-opacity=".76"/><stop offset="1" stop-color="#ffb966" stop-opacity="0"/>
  </radialGradient>
</defs>`;
const halo=(x,y,w,h)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#lrGlow)"/>`;
function ray(d,t,c=gold) {
  return line(d,c,3,'opacity=".55"')+
    line(d,cream,5,`stroke-dasharray="12 180" stroke-dashoffset="${-Math.round(t*90)%192}"`);
}
function fixture(x,y,ceiling,s=1,dust=0) {
  let specks='';
  if(dust>0) {
    for(let i=0;i<30;i++) {
      const a=(i*59%129)-64, b=(i*7%12)-9;
      specks+=`<circle cx="${a}" cy="${b}" r="${2+i%3}" fill="${i%2?'#ae8454':'#6d5649'}"/>`;
    }
  }
  return line(`M${x-36*s} ${ceiling}V${y-10*s}M${x+36*s} ${ceiling}V${y-10*s}`,grey,3)+
    `<g transform="translate(${x} ${y}) scale(${s})">`+
    fill('M-71-4L-61-12H61L71-4V0H-71Z','url(#lrLamp)')+
    line('M-70-5H70','#325774',4)+
    fade(1-.66*dust,halo(0,2,119,33)+line('M-65 0H65',cream,6))+
    fade(dust,specks)+'</g>';
}

function gauge(x,y,z,c) {
  const a=Math.min((z-y)/3,12);
  return line(`M${x-10} ${y}h20M${x} ${y}V${z}M${x-10} ${z}h20`,c,4)+
    fill(`M${x} ${y}l-7 ${a}h14Z M${x} ${z}l-7 ${-a}h14Z`,c);
}

function section(phase,t) {
  const steps=['total','drop','desk','result'], step=steps.indexOf(phase);
  const top=37, floor=362, scale=(floor-top)/6.5;
  const lamp=step<0?111:top+.35*scale;
  const plane=step<0?285:floor-.85*scale;
  const above=phase==='above'||step===1, below=phase==='below'||step===2;
  const focus=phase==='focus'||phase==='effective'||phase==='result';
  const upper=above?gold:grey, lower=below?gold:grey, span=focus?mint:grey;
  let art=fill('M138 37H527V362H138Z','#142b41');
  if(above||step>0)art+=fill(`M138 37H527V${lamp}H138Z`,above?'#725127':'#39414a');
  if(below||step>1)art+=fill(`M138 362H527V${plane}H138Z`,below?'#725127':'#39414a');
  art+=line('M137 39V360M528 39V360','#42617b',8)+
    line('M129 37H536M129 362H536','#85a4b9',8)+
    fill(`M271 ${lamp}H395L473 ${plane}H193Z`,'url(#lrCone)')+
    halo(333,plane,178,15)+fixture(333,lamp,top)+
    line(`M233 ${plane}V357M433 ${plane}V357`,'#bb805a',12)+
    line(`M213 ${plane+7}H453`,'#ca9469',13);
  for(const i of [-1,0,1])art+=ray(`M${333+i*49} ${lamp+6}L${333+i*108} ${plane-3}`,t);
  art+=line(`M145 ${plane}H203M463 ${plane}H550M145 ${lamp}H256M410 ${lamp}H550`,span,3,'stroke-dasharray="9 9"')+
    line(`M209 ${plane}H457`,mint,5)+
    gauge(110,top,floor,step===0?blue:grey)+
    label(52,186,step<0?'H':'6.5',step===0?blue:grey,42)+
    label(52,228,step<0?'גובה':'m',step===0?blue:grey,step<0?31:38);
  if(step<0||step>=1)art+=gauge(552,top,lamp,upper)+
    label(639,(top+lamp)/2+12,step<0?'הנמכה':'0.35 m',upper,34);
  if(step<0||step>=2)art+=gauge(552,plane,floor,lower)+
    label(639,(plane+floor)/2+12,step<0?'שולחן':'0.85 m',lower,34);
  if(focus||step<0) {
    const middle=(lamp+plane)/2;
    art+=gauge(552,lamp,plane,span)+label(638,middle+(step===3?-6:14),'h′',span,47);
    if(step===3)art+=label(638,middle+38,'5.30 m',mint,36);
    if(focus)art+=line(`M552 ${lamp+14}V${plane-14}`,white,6,
      `stroke-dasharray="11 500" stroke-dashoffset="${-Math.round((plane-lamp-16)*(t%4)/4)}"`);
  }
  const msg={focus:'מגוף התאורה עד משטח העבודה',above:'מהתקרה עד גוף התאורה',below:'מהרצפה עד משטח העבודה',
    effective:'גובה יעיל',total:'גובה האולם',drop:'הנמכת הגוף',desk:'גובה משטח העבודה',result:'הגובה היעיל לתאורה ישירה'};
  return art+label(360,412,msg[phase],above||below?gold:focus?mint:blue);
}

// Oblique projection of a hall. The front edge b is the long side.
// During the comparison keep the ray angles fixed and intersect each ray
// with the first surface it meets, including the two side walls.
function volume(phase,t) {
  const index=phase==='index', k=phase==='wide'?ease(t/4):0;
  const half=index?186:149+q(103*k), top=index?36:33+q(91*k);
  const x=290, left=x-half, right=x+half, floor=338, lamp=top+44, plane=floor-38;
  const dx=129, dy=-76;
  const back=`M${left+dx} ${floor+dy}v${top-floor+76}H${right+dx}V${floor+dy}Z`;
  const side=`M${left} ${top+76}l${dx} ${dy}V${floor+dy}l${-dx} ${-dy}Z`;
  const base=`M${left} ${floor}h${2*half}l${dx} ${dy}h${-2*half}Z`;
  let a=fill(back,'#203a53')+fill(side,index?'#27506d':'#643f36')+fill(base,index?'#19404a':'#185b58')+
    line(`M${left} ${floor}V${top+76}l${dx} ${dy}H${right+dx}V${floor+dy}l${-dx} ${-dy}Z`,'#7898b0')+
    line(`M${left+dx} ${top}V${floor+dy}H${right+dx}M${left} ${floor}l${dx} ${dy}`,'#58758a')+
    line(`M${left} ${top+76}H${right}V${floor}M${right} ${top+76}l${dx} ${dy}`,'#60819b',3,'stroke-dasharray="10 10"');
  const cx=x+dx/2, cy=lamp+38, reach=plane-38-cy;
  if(index) {
    a+=fill(`M${left} ${plane}h${2*half}l${dx} ${dy}h${-2*half}Z`,'#27555c')+
      line(`M${left} ${plane}h${2*half}l${dx} ${dy}h${-2*half}Z`,mint,3,'stroke-dasharray="10 8"')+
      fill(`M${cx-41} ${cy}h82l75 ${reach}h-232Z`,'url(#lrCone)')+
      halo(cx,plane-38,120,19)+ray(`M${cx} ${cy}v${reach}`,t)+
      gauge(cx+56,cy,plane-38,gold)+label(cx+89,cy+reach/2+13,'h′',gold,43)+
      line(`M${left} ${floor}H${right}`,mint,7)+
      line(`M${right} ${floor}l${dx} ${dy}`,blue,7)+
      label(x-21,398,'אורך',mint,37)+label(x+45,398,'b',mint,42)+
      label(590,363,'רוחב',blue,37)+label(654,363,'a',blue,42);
  } else {
    const gap=floor-38-cy;
    a+=fade(.46,fill(`M${right} ${top+76}l${dx} ${dy}V${floor+dy}l${-dx} ${-dy}Z`,'#87513e'))+
      line(`M${left} ${floor}H${right}l${dx} ${dy}`,mint,6);
    for(let i=-3;i<=3;i++) {
      const slope=i*.4, distance=i===0?gap:Math.min(gap,half/Math.abs(slope));
      const xx=q(cx+slope*distance), yy=q(cy+distance), c=distance<gap?coral:mint;
      a+=ray(`M${cx} ${cy}L${xx} ${yy}`,t)+
        `<circle cx="${xx}" cy="${yy}" r="8" fill="${c}"/>`;
    }
    a+=label(360,405,phase==='wide'?'אולם רחב ונמוך יותר':'חלק מהאור פוגע בקירות',phase==='wide'?mint:coral);
  }
  return a+fixture(cx,cy,top+38,.7);
}

// Same fixture and work surface in both environments. Dimming is
// qualitative, with no assumed numeric maintenance factor.
function room(x,wide,dust,t,reflect=false) {
  const w=wide?265:153, top=76, lamp=154, plane=323;
  let a=fill(`M${x-w} ${top}h${2*w}V355h${-2*w}Z`,'#152b40')+
    line(`M${x-w} ${top}V355M${x+w} ${top}V355`,reflect?blue:'#59778f',9)+
    line(`M${x-w} 355H${x+w}`,'#59778f',6)+
    line(`M${x-w} ${top}H${x+w}`,reflect?mint:'#59778f',9)+
    line(`M${x-95} 329V351M${x+95} 329V351`,'#997153',9)+
    line(`M${x-108} 329H${x+108}`,'#d79e73',11);
  let direct=fill(`M${x-63} ${lamp}h126l62 169h-250Z`,'url(#lrCone)')+halo(x,plane,123,28);
  for(const i of [-1,0,1])direct+=ray(`M${x+42*i} ${lamp}L${x+91*i} ${plane}`,t);
  if(reflect) {
    // Diffuse return from wall to ceiling and from ceiling to table.
    for(const i of [1,-1]) {
      direct+=ray(`M${x+59*i} 154L${x+w*i} 221`,t)+
        fade(.65,ray(`M${x+w*i} 221L${x+133*i} 79`,t-2.4,blue))+
        fade(.48,ray(`M${x+133*i} 79L${x+83*i} 323`,t-4.6,mint));
    }
  }
  a+=fade(1-.65*dust,direct)+fixture(x,lamp,top,1,dust);
  if(dust) {
    for(let i=0;i<19;i++) {
      const xx=q(x+((i*79)%214)-107+5*Math.sin(i+t)), yy=q(87+(i*47+t*20)%214);
      a+=`<circle cx="${xx}" cy="${yy}" r="${2+i%3}" fill="#ffc790" opacity="${q(.74*dust)}"/>`;
    }
  }
  return a;
}

export function lightroom(phase,t) {
  if(['index','walls','wide'].includes(phase))return defs+volume(phase,t);
  if(phase==='reflect')return defs+room(360,true,0,t,true)+
    label(360,49,'החזר התקרה 50%',mint,38)+label(360,411,'החזר הקירות 30%',blue,38);
  if(phase==='dust')return defs+room(360,true,ease(t/7),t)+
    label(360,49,'הצטברות אבק',gold,38)+label(360,411,'פחות אור על השולחן',cream);
  if(phase==='compare')return defs+room(181,false,0,t)+room(539,false,1,t)+
    label(181,48,'משרד נקי',mint,38)+label(539,48,'מנסרה',gold,38)+
    label(181,411,'פחות אבק',mint)+label(539,411,'יותר אבק',gold);
  if(phase==='both')return defs+room(360,true,.6,t,true)+
    label(372,48,'הפחתה עם הזמן',gold)+label(211,48,'K',gold,40)+
    label(382,408,'נצילות התאורה',mint)+label(200,408,'η%',mint,40);
  return defs+section(phase,t);
}
