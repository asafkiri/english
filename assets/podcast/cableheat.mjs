// Conductor temperature, heat dissipation and grouping. Heat fronts show a
// direction, not a measured temperature field or the speed of heat transfer.
const ink='#091827', white='#f0f9ff', muted='#a6bed0', sky='#76c4ff';
const gold='#ffbf56', orange='#ff9360', mint='#54efda';
const round=n=>+n.toFixed(2);
const ease=t=>{const v=Math.min(1,Math.max(0,t));return v*v*(3-2*v);};
const path=(d,c,w=4,opts='')=>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${opts}/>`;
const dot=(x,y,r,c,attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attrs}/>`;
const text=(x,y,s,c=white,n=33)=>
  `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-weight="700" font-size="${n}" fill="${c}">${s}</text>`;
const use=(id,x,y,r)=>`<use href="#ch-${id}" transform="translate(${x} ${y}) scale(${r/100})"/>`;
const pulse=t=>.5-.5*Math.cos(t*2*Math.PI/4.8);
const bowl=(x,y,r,a)=>dot(x,y,round(r),'url(#ch-heat)',`opacity="${round(a)}"`);
const defs=`<defs>
  <radialGradient id="ch-heat">
    <stop stop-color="#ffca5a"/><stop offset=".6" stop-color="#ff6c36" stop-opacity=".7"/>
    <stop offset="1" stop-color="#ff4e31" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="ch-copper" x2=".4" y2="1">
    <stop stop-color="#ffe8b1"/><stop offset=".5" stop-color="#ffb369"/><stop offset="1" stop-color="#c66937"/>
  </linearGradient>
  <g id="ch-strands">${dot(0,0,100,'#8e482a')+dot(0,0,31,'url(#ch-copper)')+
    Array.from({length:6},(_,i)=>dot(round(65*Math.cos(i*Math.PI/3)),round(65*Math.sin(i*Math.PI/3)),31,'url(#ch-copper)')).join('')}
  </g>
  <g id="ch-cable">
    ${dot(0,0,99,'#192e3e','stroke="#88a0b4" stroke-width="2"')+dot(0,0,90,'#a5b5bf')}
    ${[[-36,-36],[36,-36],[-36,36],[36,36]].map(([x,y],i)=>
      dot(x,y,35,i===3?'#1766a2':'#79442b')+use('strands',x,y,24)).join('')}
  </g>
</defs>`;

// Outward heat flux. A smaller arrowhead travels along each
// fixed arrow so the direction is clear even in a paused frame.
function flux(x,y,base,reach,angles,t,color=gold){
  const u=t/2.6%1, step=round((reach-18)*u);
  const flow=path(`M0 0H${reach}m-11 -9 11 9-11 9`,color,5)
    +path(`M${step} -8l9 8-9 8`,white,4,`opacity="${round(Math.sin(u*Math.PI))}"`);
  return angles.map(a=>`<g transform="translate(${x} ${y}) rotate(${a}) translate(${base})">${flow}</g>`).join('');
}

function single(t){
  const hot=ease(t/3);
  return bowl(200,213,152+50*hot,.85)
    +dot(200,213,114,'#2b5268','stroke="#92d5ef" stroke-width="5"')
    +dot(200,213,99,'#1c394e')
    +use('strands',200,213,76)
    +bowl(200,213,100*hot+1,.45)
    +flux(200,213,83,93,[-136,-90,-44,44,90,136,180],t)
    +path('M294 161L393 95H456',sky)
    +dot(294,161,8,sky)+text(560,105,'בידוד',sky,37)
    +path('M251 222H455',gold)
    +dot(251,222,8,gold)+text(561,233,'נחושת',gold,37)
    +text(537,347,'פיזור חום',white,36)
    +path('M625 374H449m13 -10-13 10 13 10',gold,5);
}

function tray(x,y,w,h,closed=false){
  const d=`M${x} ${y-h}v${h}h${w}v-${h}${closed?'Z':''}`;
  return path(d,'#425c73',13)+path(d,'#93abbd',4);
}

function cables(phase,t){
  const three=phase==='three', group=phase==='group';
  const positions=phase==='one'?[360]:[148,360,572];
  const strength=ease(t/4), y=222;
  let svg='';
  for(const x of positions){
    svg+=bowl(x,y,121+87*strength,group ? .95 : .68)
      +bowl(x,y,110+63*pulse(t),.20);
  }
  if(group){
    for (const x of [254,466]) svg+=bowl(x,y,80+42*strength,.8*strength);
  }
  svg+=tray(36,333,648,146);
  for(const x of positions) {
    svg+=use('cable',x,y,106);
    if(three){
      for(const [i,s] of ['L1','L2','L3','N'].entries()){
        const dx=x+(i%2?38:-38), dy=y+(i<2?-38:38);
        svg+=dot(dx,dy,31,i===3?'#13548b':'#653622')
          +text(dx,dy+11,s,i===3?'#d0efff':'#fff4d7',33);
      }
    } else {
      svg+=flux(x,y,116,45,group?[-115,-90,-65]:[-150,-120,-90,-60,-30],t);
    }
  }
  if(three){
    svg+=text(360,58,'שלושה כבלים במקביל',white,37)
      +text(360,398,'בהנחה שזרם האפס זניח',sky);
  } else svg+=text(360,401,group?'הכבלים מחממים זה את זה':'חום מתפזר מהכבל לסביבה',group?orange:gold,35);
  return svg;
}

function ratings(t){
  const u=ease(t/3.2);
  let svg=text(360,48,'טמפרטורת המוליך המרבית בשגרה',white,34)
    +path('M360 90V365','#234359',3);
  for (const [x,material,temp] of [[105,'PVC',70],[451,'XLPE',90]]) {
    const h=temp*2.1;
    svg+=path(`M${x} 327V106`,'#7892a6',42)
      +dot(x,327,38,'#7892a6')+path(`M${x} 327V106`,ink,30)
      +dot(x,327,32,ink)+dot(x,327,24,orange)
      +path(`M${x} 327v-${round(h*u)}`,orange,17)
      +path(`M${x+29} ${327-h}h165`,gold,3,'stroke-dasharray="7 8"')
      +text(x+116,327-h-17,temp+' °C',gold,45)
      +text(x+116,265,material,white,45);
    for(let i=0;i<=9;i++)svg+=path(`M${x-34} ${327-i*21}h-13`,muted,3);
  }
  return svg;
}

function soil(t){
  let svg='';
  for (const [x,dry] of [[183,true],[537,false]]) {
    const top=dry?'#b98d66':'#5f9ca7', water=dry?gold:mint;
    svg+=text(x,50,dry?'חול יבש':'אדמה לחה',water,37)
      +`<rect x="${x-166}" y="90" width="332" height="254" rx="15" fill="${dry?'#4a342e':'#183e4a'}"/>`
      +path(`M${x-154} 90h308`,top,5);
    for(let i=0;i<42;i++){
      const a=x-150+(i*61)%300, b=108+i*67%220;
      svg+=dot(a,b,2+i%4,top,'opacity=".52"');
    }
    if(!dry){
      for(const dx of [-130,130]) svg+=`<path d="M${x+dx} 109 q-21 29 0 29 q21 0 0 -29" fill="#67c7e9"/>`;
    }
    const u=ease(t/4);
    svg+=bowl(x,216,dry?114:116+50*u,dry ? .9 : .57)
      +use('cable',x,216,59)
      +flux(x,216,66,dry?34:79,dry?[0,180]:[0,180,40,140,220,320],t,water)
      +text(x,401,dry?'פיזור חום איטי':'פיזור חום מהיר יותר',white,31);
  }
  return svg;
}

function layout(t){
  let svg=text(180,50,'מקבץ סגור',orange,36)
    +text(540,50,'שכבה אחת',mint,36)
    +path('M360 45V379','#234359',3);
  const h=ease(t/4);
  for(const x of [437,540,643]) svg+=bowl(x,244,78+h*28,.6);
  for(const [x,y] of [[128,244],[231,244],[179.5,155]]) {
    svg+=bowl(x,y,84+h*40,.75)+bowl(x,y,64+38*pulse(t),.3);
  }
  svg+=tray(58,301,243,204,true)+tray(381,301,318,32);
  for(const x of [437,540,643]) svg+=use('cable',x,244,51.5)
    +flux(x,244,65,65,[-90],t);
  for(const [x,y] of [[128,244],[231,244],[179.5,155]]) svg+=use('cable',x,y,51.5);
  return svg+text(180,376,'בתעלה סגורה',muted)
    +text(540,376,'על מגש מלא',muted);
}

export function cableheat(phase,t){
  switch(phase){
    case 'core': return defs+single(t);
    case 'ratings': return ratings(t);
    case 'soil': return defs+soil(t);
    case 'layout': return defs+layout(t);
    default: return defs+cables(phase,t);
  }
}
