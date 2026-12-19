// All motion is a pure function of the audio time. No CSS clock, even for
// the moving arrowheads. The bank owns the network, scan and numeric answers.
const mint='#59efd2', blue='#7dbaff', gold='#ffcf73', ink='#0e2235', white='#f4faff', grey='#a9bfd3', purple='#d0abff';
const clamp=x=>Math.min(1,Math.max(0,x));
const step=(t,start=0,length=1)=>clamp((t-start)/length);
const pulse=t=>.5+.5*Math.sin(t*3.5);
const label=(x,y,s,c=white,size=36)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-size="${size}" font-weight="600" fill="${c}">${s}</text>`;
const line=(d,c=grey,w=5,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const box=(x,y,w,h,c='#173550',edge='none',r=16)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="3"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const glow=(x,y,w,h,t,c=gold)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c}" fill-opacity=".10" stroke="${c}" stroke-width="${2+1.3*pulse(t)}"/>`;
const fade=(a,content)=>`<g opacity="${clamp(a)}">${content}</g>`;
const arrow=(x,y,degrees,c,scale=1)=>`<g transform="translate(${x} ${y}) rotate(${degrees}) scale(${scale})">${line('M-5 -5L1 0L-5 5',c,3)}</g>`;
const reveal=(d,c,w,k)=>line(d,c,w,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-clamp(k)}"`);
const pill=(x,y,w,text,c=white,size=35)=>box(x-w/2,y-39,w,78,'#173550',c)+label(x,y+12,text,c,size);
const bolt=(x,y,t)=>`<g transform="translate(${x} ${y})">${fade(.16+.12*pulse(t),dot(0,0,24,gold))}${line('M3 -15L-6 0H5L-4 15',ink,8)}${line('M3 -15L-6 0H5L-4 15',gold,4)}</g>`;

const plate = {plateG:[484,496,288,440,540,744,170,143],plate1:[880,982,248,429,896,1206,210,143],plate2:[880,480,248,429,896,705,210,143]};
const questions = {askA:1607,askB:1666,askC:1725,askD:1783};
const leftEdge = {askA:330,askB:330,askC:480,askD:420};
function crop(src,view,x,y,w,h,mark='') {
  if(!src)return '';
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${view}" overflow="hidden" preserveAspectRatio="xMidYMid meet"><image href="${src}" width="1702" height="1842"/>${mark}</svg>`;
}
function highlight(x,y,w,h,k) {
  return `<rect x="${x}" y="${y}" width="${w*clamp(k)}" height="${h}" rx="5" fill="#ffd141" opacity=".52" style="mix-blend-mode:multiply"/>`;
}
function scan(p,t,src) {
  if(!src)return null;
  if (plate[p]) {
    const [x,y,w,h,mx,my,mw,mh]=plate[p], g=p==='plateG';
    const data=g?['G1  ·  G2','80 MW','cos φ = 0.8']:p==='plate1'?['T1','160 MVA','8%']:['T2','160 MVA','8.5%'];
    return box(18,6,316,418,'white')+crop(src,[x,y,w,h].join(' '),22,14,308,402,highlight(mx,my,mw,mh,step(t,0,1.2)))+
      label(517,82,data[0],white,46)+data.slice(1).map((s,i)=>fade(.25+.75*step(t,.3+i*1.2,.5),pill(518,183+i*125,302,s,i?gold:mint,39))).join('');
  }
  if(p==='original') {
    const point=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="${32+9*pulse(k)}" stroke="#b43214" stroke-width="9" fill="#ffaa33" fill-opacity=".4"/>`;
    return box(12,5,696,420,'white')+crop(src,'409 384 898 862',125,12,470,406,point(826,615,t)+fade(step(t,2),point(1166,1117,t)))+
      label(80,127,'A','#b43214',48)+label(638,352,'B','#b43214',48);
  }
}

// Each tuple is a visible segment on the common 360 × 244 exam schematic.
// Gaps leave the component labels legible. No route crosses the open CB1.
const g2=[55,70,100,70], g1=[55,200,107,200], low=[[107,200,150,200],[254,200,307,200]];
const upper=[[107,70,150,70],[254,70,307,70]];
const up=[307,200,307,70], down=[307,70,307,190];
const reverse=[[307,70,254,70],[150,70,114,70]];
const flow=(pieces,c,t,start=0,duration=1.4)=>pieces.map(([x,y,u,v],i)=>{
  const k=clamp((t-start)/duration*pieces.length-i);
  if(k===0)return '';
  const d=`M${x} ${y}L${u} ${v}`;
  const f=(t*.82+i*.07)%1, length=Math.hypot(u-x,v-y);
  const count=length>80?3:1;
  let heads='';
  for(let n=0;n<count;n++){
    const q=.15+.72*(f+n)/count;
    if (q<=k) heads+=arrow(x+(u-x)*q,y+(v-y)*q,Math.atan2(v-y,u-x)*180/Math.PI,white);
  }
  return reveal(d,c,4.5,k)+heads;
}).join('');
const areas={G2:[5,50,54,40],G1:[5,180,54,40],T1:[146,180,112,40],T2:[146,50,112,40],
  CB1:[78,106,92,58],BB2:[57,30,58,24],BB1:[56,217,61,24],high:[267,2,74,26],low:[73,2,67,26],A:[92,55,30,30],B:[292,185,30,30]};
const rings = {
  upper:['G2','BB2','A','T2'],lower:['G1','BB1','T1'],open:['CB1'],blocked:['G1','CB1'],look:['high'],
  direct:['G2'],start1:['G1','BB1'],rise:['T1'],bus:['high'],return:['T2'],sideA:['low','A'],
  why:['G2'],focusB:['B','high'],B1:['G1','T1'],B2:['G2','T2'],dilemma:['B','BB2'],bb2:['BB2','A'],
  close:['CB1'],closed:['T1','T2'],more:['T1'],percent:['T1','T2']
};
function schematic(p,t,layers){
  const b=['focusB','B','B1','B2','rebuild','dilemma','askB'].includes(p);
  const linked=['closed','close','more','percent','askD'].includes(p);
  const none=['desk','memory','askD'].includes(p);
  const base=layers[p==='close'?'moving':linked && p!=='askD'?'linked':b?'shortB':'shortA'];
  if(!base)return label(360,211,'G2   ·   A   ·   T2',mint)+label(360,285,'G1   ·   T1   ·   B',blue);
  let trace='',marks='',extra='';
  const visit=(key,k=1,c=gold)=>fade(k,glow(...areas[key],t,c));
  if(rings[p]) marks+=rings[p].map((key,i)=>visit(key,step(t,i*(p==='upper'?2:p==='lower'?1.55:.3),.4))).join('');
  if(['both','direct','sideA'].includes(p))trace+=flow([g2],mint,t,p==='direct'?2.8:0,p==='direct'?3.2:.75);
  if(['long','both','roundTrip','old'].includes(p)){
    const path=[g1,...low,up,...reverse];
    trace+=flow(path,blue,t,0,p==='roundTrip'?5:2.4);
    if(p==='roundTrip') marks+=t<3?visit('T1'):visit('T2');
  }
  if(['start1','rise','bus','return','blocked'].includes(p)) {
    trace+=flow([g1],blue,t,p==='start1'?3.4:-2,1.1);
    if(['rise','bus','return'].includes(p))trace+=flow(low,blue,t,p==='rise'?0:-5,3);
    if(['bus','return'].includes(p))trace+=flow([up],blue,t,p==='bus'?1:-5,2.6);
    if(p==='return')trace+=flow(reverse,blue,t,0,3.4);
  }
  if (p==='blocked')trace+=reveal('M107 200V158',blue,4,step(t,2))+fade(step(t,2.7),line('M98 129l17 17M115 129l-17 17','#ff987d',3.8));
  if (p==='look')trace+=reveal('M307 200V70',gold,5,step(t,1.5,3));
  if(['B','B1','rebuild','closed','more','percent'].includes(p))trace+=flow([g1,...low],blue,t,0,p==='B1'?4.5:1.8);
  if(['B','B2','rebuild','closed','more','percent'].includes(p))
    trace+=flow([[55,70,107,70],...upper,...(linked?[]:[down])],mint,t,0,p==='B2'?4.2:2);
  if(p==='bb2'||p==='closed')trace+=reveal('M107 36V116',gold,4,step(t,.3));
  if(p==='closed')trace+=reveal('M107 116V234M307 36V234',gold,4,step(t,1.2,2));
  if(p==='close') {
    const angle=.53*(1-step(t,.3,1.5));
    extra+=line(`M107 154L${107-38*Math.sin(angle)} ${154-38*Math.cos(angle)}`,purple,3.5);
  }
  if(!linked&&!none)extra+=b?bolt(307,200,t):bolt(107,70,t);
  if(p==='more')extra+=label(210,162,'8%  &lt;  8.5%',gold,18);
  if(p==='memory')extra+=label(214,144,'G1 → ? → A',gold,19);
  if(p==='old')extra+=label(222,142,'A ≠ B',gold,22);
  // The paused first frame previews the two routes.
  if(p==='intro')trace=flow([g2],mint,t,-3)+flow([g1,...low,up,...reverse],blue,t,-3);
  const dim=p==='memory'?1-.91*step(t,0,3):1;
  const body=fade(dim,base+trace+marks)+extra;
  return `<svg width="720" height="430" viewBox="0 0 350 244" style="--surface:${ink};--text:${white};--teal:${mint};--blue:${blue};--amber:${gold};--purple:${purple};--muted:${grey}">${body}</svg>`;
}

// Keep the printed text at its original aspect ratio and underline the exact
// requirement. The clean, zoomable full question stays available above it.
function request(p,t,src,layers) {
  const row=questions[p], width=1680-leftEdge[p];
  const area=[1680-width,row-27,width,54].join(' ');
  const height=684*54/width;
  return `<g transform="translate(87 1) scale(.76)">${schematic(p,t,layers)}</g>`+
    box(10,340,700,76,'#fff')+crop(src,area,18,378-height/2,684,height,highlight(1680-width,row-24,width,46,step(t,.2,1.4)))+
    reveal('M40 409H680',gold,5,step(t,.3,1.5));
}

function table(p,t,v){
  const count={lowTable:0,highG:1,high1:2,high2:3,highTable:3,check2:3}[p];
  const data=[['G₁, G₂',v.g,v.gb],['T₁',v.t1,v.b1],['T₂',v.t2,v.b2]];
  const active=p==='highTable'?-1:count-1;
  return label(103,53,'רכיב',grey,32)+label(310,53,'15 kV',mint,36)+label(598,53,'400 kV',blue,36)+
    data.map(([name,lo,hi],i)=>{
      const y=122+106*i;
      const a=i===active, c=a?gold:grey;
      return box(15,y-48,690,95,a?'#213953':'#142e47',a?gold:'none')+
        label(95,y+13,name,c,37)+label(310,y+12,lo+' Ω',mint,33)+
        (i<count?reveal('M445 '+y+'h62',c,5,a?step(t,.1):1)+arrow(508,y,0,c,2)+
          fade(a?step(t,.9,.6):1,label(600,y+13,hi+' Ω',a?gold:blue,38)):label(599,y+12,'?',grey));
    }).join('');
}

function fraction(p,t,v) {
  const g=!p.startsWith('t'), name=g?'G':p[1]==='1'?'T₁':'T₂';
  const solved=p.endsWith('Done'), x=g?v.g:p[1]==='1'?v.t1:v.t2;
  const general=p==='ruleG'||p==='fraction';
  const numbers=general?['Uᵣ%','Uₙ²','100','Sₙ']:[name==='T₂'?'8.5':'8','15²','100',g?v.s:'160'];
  const focus=p==='hundreds'?t<8?2:3 : p==='fraction'?t<2?0:t<5?1:2 :
    p==='genSub'?t<5?0:t<9?1:3 : t<2?0:3;
  const names=['אחוז קצר','מתח קו בריבוע','המרת אחוזים','הספק נקוב'];
  const color=[blue,mint,gold,purple];
  return label(100,212,'X<tspan font-size="30" dy="9">'+name+'</tspan><tspan dy="-9"> =</tspan>',white,46)+line('M190 202H671',grey,4)+
    [126,282].map(y=>label(430,y+12,'×',grey,41)).join('')+
    numbers.map((n,i)=>{
      const cx=i%2?557:303,cy=i>1?282:126;
      const active=i===focus&&!solved;
      return box(cx-100,cy-39,200,78,active?'#294b65':'#17324b',active?color[i]:'none')+
        label(cx,cy+15,n,color[i],47)+
        label(cx,cy+(i>1?81:-58),names[i],active?white:grey,30);
    }).join('')+
    (solved?fade(step(t,0,.55),pill(104,330,186,x+' Ω',gold,x.length>7?25:30)):'');
}
function power(p,t,v){
  if(p==='oneG'||p==='twoG'||p==='powerDone'){
    return [0,1].map(i=>{
      const x=184+i*352, c=i?mint:blue;
      return box(x-154,35,308,347,'#152f49',c)+dot(x,119,57,ink)+label(x,134,i?'G₂':'G₁',c,48)+
        label(x,234,'80 MW',white,40)+line('M'+(x-102)+' 263h204',grey,3)+
        fade(step(t,.15+.6*i,.55),label(x,333,v.s+' MVA',c,47));
    }).join('');
  }
  const k=step(t,.15,1.8);
  return reveal('M115 345H515V45Z',grey,4,k)+line('M484 345v-31h31',grey,4)+
    label(320,399,p==='power'?'P':'80 MW',blue,40)+label(576,205,'Q',purple,44)+
    reveal('M115 345L515 45',mint,10,k)+label(263,144,'S = ?',mint,46)+
    line('M199 345A84 84 0 0 0 182 295',gold,5)+label(246,319,'φ',gold,44)+label(526,399,'cos φ = 0.8',gold,34);
}
function series(p,t,v){
  const chain=p==='chain', a=p==='series'||p==='seriesDone'||chain, low=p.endsWith('1'), color=a||low?blue:mint;
  const rows=a?[['G₁',v.g],['T₁',v.t1],['T₂',v.t2]]:[[low?'G₁':'G₂',v.gb],[low?'T₁':'T₂',low?v.b1:v.b2]];
  const total=a?v.long:String(Number(v.gb)+Number(rows[1][1]));
  const width=660/rows.length;
  return label(360,60,a?'G₁ → T₁ → T₂ → A':(low?'G₁ → T₁ → B':'G₂ → T₂ → B'),color,45)+
    rows.map(([id,value],i)=>{
      const x=30+(i+.5)*width;
      const k=step(t,chain?i*3:p==='series'?i*3.6:i*.65,.6);
      return fade(.32+.68*k,box(x-width/2+20,100,width-40,159,'#19344b',color)+
        label(x,162,id,color,46)+label(x,222,chain?'X'+id:value,white,value.length>8?29:38))+
        (i?label(x-width*.5,195,'+',gold,39):'');
    }).join('')+
    (chain?label(360,353,'שלושה היגבים בטור',gold,41):
      fade(step(t,p==='series'?10:p==='seriesDone'?0:1,.55),pill(360,349,475,'X = '+total+' Ω',gold,45)));
}

function currents(p,t,v){
  const a=['amps1','amps2','vectors','sumA','resultA'].includes(p);
  const data=a?[[v.a2,'G₂',mint],[v.a1,'G₁',blue]]:[[v.i1,'G₁',blue],[v.i2,'G₂',mint]];
  const result=a?v.a:v.b, units=' kA';
  const firstOnly=p==='amps2'||p==='ampsB1';
  const adding=p==='vectors'||p.startsWith('sum')||p.startsWith('result');
  const k=p.startsWith('result')?1:step(t,.1,1.5);
  if (p==='vectors') {
    const length=590*Number(v.a2)/(Number(v.a2)+Number(v.a1));
    return label(360,65,'Δφ = 0°',gold,44)+line('M65 210h'+length,mint,13)+arrow(65+length,210,0,mint,3)+
      label(228,169,'G₂  ·  '+Number(v.a2).toFixed(2)+units,mint,35)+
      `<g transform="translate(${65+length*k} ${312-102*k})">`+line('M0 0h'+(590-length),blue,13)+arrow(590-length,0,0,blue,3)+
      label(101,58,Number(v.a1).toFixed(2)+units,blue,35)+'</g>'+
      fade(step(t,2),label(360,387,'I₂ + I₁ = Iₐ',white,42));
  }
  const max=Math.max(...data.map(e=>+e[0]));
  return data.map(([n,id,c],i)=>{
    if(i&&firstOnly)return '';
    const y=77+133*i;
    const w=567*Number(n)/max*(i===0&&!firstOnly?1:k);
    return label(92,y,id,c,42)+label(423,y,n+units,white,40)+line('M72 '+(y+41)+'h567','#284258',27)+
      line('M72 '+(y+41)+'h'+w,c,27);
  }).join('')+(adding?fade(p.startsWith('sum')?step(t,1.3):1,pill(360,349,513,(a?'A':'B')+'   ·   '+result+units,gold,48)):
    label(360,355,firstOnly?'שומרים את התרומה הראשונה':'שתי התרומות באותו צד',grey,35));
}

function reflection(p,t){
  if(p==='scales'){
    return [['U′ = n × U',1/5,1,mint],['I′ = I / n',1,1/5,blue]].map(([name,a,b,c],i)=>
      label(361,83+157*i,name,c,46)+line('M80 '+(131+i*157)+'h560','#284258',25)+
      line('M80 '+(131+i*157)+'h'+(560*(a+(b-a)*step(t,.3,2.4))),c,25)).join('')+
      label(360,393,'להמחשה בלבד',grey,30);
  }
  return pill(126,166,209,'15 kV',mint,46)+pill(591,166,222,'400 kV',blue,44)+
    reveal('M240 166H467',gold,6,step(t,.2,1.4))+arrow(460,166,0,gold,3)+label(357,107,'× n',gold,43)+
    fade(step(t,1,1.3),pill(126,309,209,'X',mint,44)+
    reveal('M240 309H467',gold,6,step(t,1.4,1.5))+arrow(460,309,0,gold,3)+label(357,280,'× n²',gold,44)+
    pill(591,309,222,'X′',blue,45))+label(360,44,p==='ratioDone'?'n² ≈ 711.111':'n = 400 / 15',white,37);
}
function comparison(t,v){
  return [[v.a,'A','15 kV',mint],[v.b,'B','400 kV',blue]].map(([n,id,u,c],i)=>{
    const y=92+i*180;
    return label(80,y,id,c,52)+label(242,y,u,grey,39)+label(518,y,n+' kA',white,41)+
      box(45,y+39,624,41,'#263f56','none',7)+box(45,y+39,624*(n/v.a)*step(t,.3*i,1.2),41,c,'none',5);
  }).join('');
}

function maximum(p,t,v) {
  if(p==='once')return pill(360,78,450,'1.1 × Uₙ',gold,46)+
    reveal('M360 119V154H179V207M360 154H541V207',grey,5,step(t,0,1.4))+
    pill(179,242,318,Number(v.a2).toFixed(2)+' kA',mint,41)+pill(541,242,318,Number(v.a1).toFixed(2)+' kA',blue,41)+
    reveal('M179 284V317H541V284M360 317V343',grey,5,step(t,1.4,1.3))+
    fade(step(t,2.6),label(360,388,v.a+' kA',gold,53));
  const k=p==='max'?step(t,3,2):step(t,0,1);
  return label(120,213,'Iₖ =',white,59)+
    box(224,47,435,119,'#15334d',gold)+label(442,123,'1.1 × Uₙ',gold,53)+
    line('M201 194H681',white)+fade(.35+.65*k,box(224,219,435,119,'#15334d',mint)+
    label(442,293,'√3 × Zₖ',mint,53))+label(442,398,'עכבת המסלול',grey,33);
}
function peak(p,t,v){
  if(p==='force'){
    const k=step(t,.1,.7);
    return [198,472].map((x,i)=>box(x,52,50,246,'#284760',gold,9)+
      line('M'+(x+25)+' '+(i?109:253)+'v'+(i?141:-141),white,7)+arrow(x+25,i?250:112,i?90:-90,white,3)+
      line('M'+(i?535:182)+' 176h'+((i?1:-1)*(44+94*k)),mint,8)+arrow(i?579+94*k:138-94*k,176,i?0:180,mint,3)).join('')+
      label(360,380,'F ∝ i²',gold,47);
  }
  if(p==='wave'){
    const plot=(amp)=>Array.from({length:301},(_,i)=>{
      const u=i/300;
      return (i?'L':'M')+(55+610*u)+' '+(248+105*(Math.cos(6*Math.PI*u)-amp*Math.exp(-3*u))).toFixed(2);
    }).join('');
    return line('M47 248H680M55 20V371',grey,3)+line(plot(0),mint,5)+reveal(plot(1),gold,7,step(t,0,2.7))+
      fade(step(t,.5,.5),dot(154,79,10,gold)+line('M154 80L234 43H288',gold,3)+label(375,56,'שיא',gold,38))+
      label(231,409,'רכיב מחזורי',mint,32)+label(526,409,'זרם כולל',gold,32);
  }
  if(p==='ksh'){
    const curve=Array.from({length:201},(_,i)=>(i?'L':'M')+(105+2.65*i)+' '+(322-240*Math.exp(-Math.PI*i/140))).join('');
    return line('M105 35V322H673',grey,4)+line(curve,blue,6)+label(46,91,'2',gold,40)+label(55,333,'1',grey,36)+
      label(110,377,'0',gold,40)+label(620,381,'R / X',white,38)+
      reveal('M105 322V82H72',gold,5,step(t,.2,1.6))+dot(105,82,11+4*pulse(t),gold)+
      label(424,113,'Kₛₕ = 2',gold,56)+label(429,172,'קצה הגרף',white,32);
  }
  const done=p==='peakDone';
  return label(89,84,'RMS',grey,29)+pill(385,73,408,v.a+' kA',mint,45)+
    reveal('M385 117V306',grey,6,step(t,0,1.6))+
    pill(385,210,395,p==='peakRule'?'× √2 × Kₛₕ':'× √2 × 2',blue,47)+
    fade(step(t,.1,1.1),label(88,370,'שיא',gold,38)+pill(385,355,408,done?v.peak+' kA':'?',gold,50));
}
function loadShare(p,t,v){
  if(p==='same'||p==='half'){
    return [0,1].map(i=>{
      const x=182+i*356, c=i?mint:blue;
      return box(x-154,18,308,389,'#17324b',c)+label(x,87,i?'T₂':'T₁',c,52)+
        ['160 MVA','15 / 400 kV','YNd11'].map((s,j)=>fade(.2+.8*step(t,.2+j*.8),label(x,164+68*j,s,white,38))).join('')+
        label(x,374,p==='half'?'50% ?':i?'8.5%':'8%',gold,42);
    }).join('');
  }
  if(['weights','weight1','weight2','part1'].includes(p)){
    return [0,1].map(i=>{
      const x=180+360*i, c=i?mint:blue;
      return fade(i && p==='weight1' ? .23 : 1,label(x,62,i?'T₂':'T₁',c,45)+
        box(x-138,95,276,160,'#17324b',c)+label(x,152,'160',white,42)+
        line('M'+(x-86)+' 172h172',grey,4)+label(x,228,i?'8.5':'8',gold,41)+
        fade(step(t,i&&p==='weight2'?3.4:.45),label(x,325,i?'≈ 18.82':'= 20',c,42)));
    }).join('')+label(360,402,p==='part1'?'20 ÷ (20 + 18.8235…)':'משקל יחסי',white,34);
  }
  const k=p==='share1'?step(t,0,1.5):1, y=213;
  const x=50+620*(.5+k*(Number(v.share1)/100-.5));
  return label(170,88,'T₁',blue,53)+label(549,88,'T₂',mint,53)+
    box(50,y-49,x-50,98,blue,'none',5)+box(x,y-49,670-x,98,mint,'none',5)+
    line('M360 122V295',white,4,'stroke-dasharray="8 8"')+
    label(169,228,v.share1+'%',ink,46)+label(544,228,p==='share1'?'?':v.share2+'%',ink,46)+
    label(360,344,'50%',white,37)+label(360,402,'T₁ + T₂ = 100%',grey,32);
}
function grid(p,t){
  const solar=p==='solar';
  const houses=[154,363,572];
  return line('M56 240H670',grey,6)+houses.map((x,i)=>{
    const y=109;
    return line(`M${x-59} ${y}l59 -60 59 60M${x-48} ${y-11}v76h96v-76M${x} 174V240`,grey,6)+
      box(x-18,124,36,50,'#355674','none',3)+
      (solar?fade(step(t,i*.4,.5),box(x+3,39,85,52,'#264e85',mint,5)+line(`M${x+31} 41V89M${x+60} 41V89M${x+4} 65h84`,mint,2)): '')+
      (solar?flow([[x,174,x,240],[x,240,363,240]].filter(([a,b,c,d])=>a!==c||b!==d),mint,t,.3,.9):
        flow([[x,240,x,174]],blue,t,.3,1.2));
  }).join('')+(solar?`<g transform="translate(363 240) scale(1.6)">${bolt(0,0,t)}</g>`:
    flow([[56,240,670,240]],blue,t,0,1.6)+dot(56,240,38,ink)+label(56,252,'G',blue,41))+
    label(360,370,solar?'כמה מקורות אפשריים':'מקור אחד',solar?mint:blue,42);
}
function recap(t,v){
  return [['A',v.a+' kA'],['B',v.b+' kA'],['BB2',v.peak+' kA peak'],['T₁ / T₂',v.share1+'% / '+v.share2+'%']].map(([s,n],i)=>{
    const y=59+104*i,c=[mint,blue,gold,purple][i];
    return fade(.3+.7*step(t,i*.37,.4),box(46,y-43,628,87)+label(163,y+14,s,c,42)+label(449,y+14,n,white,i===3?36:42));
  }).join('');
}

// Extract answers once after the shared exam has loaded. A failed request
// leaves a usable original audio player instead of substituting stale data.
export function stationArt(){
  let src='', values=null;
  const layers={};
  function bind(card,lines){
    const scan=card.querySelector('.bank-original .bank-page img');
    if(scan?.getAttribute('width')==='1702'&&scan.getAttribute('height')==='1842')src=scan.src;
    for(const layer of card.querySelectorAll('.station-fault-paths svg [data-layer]')){
      const copy=layer.cloneNode(true);
      const name=layer.dataset.layer;
      copy.querySelectorAll('g, [y="247"], [y="269"], circle[cy="70"], circle[cy="200"]').forEach(node=>node.remove());
      for(const el of copy.querySelectorAll('.study-draw')){
        el.removeAttribute('class');
        el.setAttribute('stroke','#53728b');
        el.setAttribute('stroke-width','2.4');
      }
      for(const el of copy.querySelectorAll('text')){
        if(el.textContent.endsWith('%')&&!el.textContent.startsWith('T'))el.remove();
      }
      if(name==='linked'){
        const contact=copy.querySelector('path[d="M107 116V154"]');
        contact?.setAttribute('data-contact','');
        const open=copy.cloneNode(true);
        open.querySelector('[data-contact]')?.remove();
        layers.moving=open.innerHTML;
      }
      layers[name]=copy.innerHTML;
    }
    const answers=[...card.querySelectorAll('.worked-result .worked-answer-text')].map(el=>el.textContent.match(/[\d.]+/)?.[0]);
    const number=i=>lines[i]?.match(/(?:=|\\approx|\\simeq)\s*([\d.]+)/)?.[1];
    const pair=lines[52]?.split('approx')[1]?.split('+')??[];
    if(answers.length<4||!pair[1])return;
    values={s:number(2),g:number(19),t1:number(22),t2:number(24),long:number(30),
      gb:number(44),b1:number(47),b2:number(49),a2:number(27),a1:number(32),i1:pair[0],i2:pair[1],
      a:answers[0],b:answers[1],peak:answers[2],share1:number(61),share2:number(64)};
    if(!Object.values(values).every(n=>Number(n)>0))values=null;
  }
  function render(p,t){
    const v=values;
    if(p==='grid'||p==='solar')return grid(p,t);
    if(src&&questions[p])return request(p,t,src,layers);
    const excerpt=scan(p,t,src);
    if(excerpt)return excerpt;
    if(!v)return schematic(p,t,layers);
    if(['power','powerCalc','powerDone','oneG','twoG'].includes(p))return power(p,t,v);
    if(['ruleG','fraction','genSub','genDone','hundreds','t1Sub','t1Done','t2Sub','t2Done'].includes(p))return fraction(p,t,v);
    if(['chain','series','seriesDone','addB1','addB2','denB1'].includes(p))return series(p,t,v);
    if(['max','numerator','once'].includes(p))return maximum(p,t,v);
    if(['lowTable','highG','high1','high2','highTable','check2'].includes(p))return table(p,t,v);
    if(['ratio','ratioDone','ratioCalc','scales'].includes(p))return reflection(p,t);
    if(['amps2','amps1','sumA','resultA','vectors','ampsB1','ampsB2','sumB','resultB'].includes(p))return currents(p,t,v);
    if(p==='compare')return comparison(t,v);
    if(['force','wave','peakRule','ksh','peakCalc','peakDone'].includes(p))return peak(p,t,v);
    if(['same','half','weights','weight1','weight2','part1','share1','share2','split'].includes(p))return loadShare(p,t,v);
    if(p==='recap')return recap(t,v);
    return schematic(p,t,layers);
  }
  return {bind,render};
}

// Coordinates belong to the one bank scan (90624, p. 4). Keep the original
// unmodified. The overlay scales with the image at every zoom level.
export function paperFocus(section, phase) {
  const part = section === 5 ? ({both:1,highTable:2,bb2:3,split:4}[phase] || 0) : section;
  const question = ['', 'askA', 'askB', 'askC', 'askD'][part];
  if (!question) return '';
  const rim = (x,y,w,h,c='#007968') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${c}" fill-opacity=".09" stroke="${c}" stroke-width="9"/>`;
  const target = part===1 ? rim(768,555,113,113,'#b9470a') :
    part===2 ? rim(1132,1020,149,137,'#b9470a') :
    part===3 ? rim(788,380,97,431,'#b9470a') : rim(714,799,139,100,'#b9470a');
  let focus = '';
  if (['open','blocked'].includes(phase)) focus = rim(714,799,139,100);
  else if (/^(power|plateG|gen|ruleG|oneG|twoG|highG|fraction|hundreds)/.test(phase))
    focus = rim(531,737,178,203)+rim(531,1242,178,203);
  else if (/^(plate1|t1|high1|weight1)/.test(phase)) focus = rim(891,1199,226,201);
  else if (/^(plate2|t2|high2|check2)/.test(phase)) focus = rim(891,691,226,201);
  else if (part===4 && phase!=='close' && phase!=='askD')
    focus = rim(891,691,226,201)+rim(891,1199,226,201);
  else if (part===1 || part===2) {
    const paths = part===1
      ? ['M734 615H825', 'M734 1117H1166V615H829']
      : ['M734 615H1166V1117','M734 1117H1166'];
    const upper = /^(direct|amps2|B2|addB2|ampsB2)$/.test(phase);
    const lower = /^(start1|rise|bus|return|chain|roundTrip|long|series|seriesDone|amps1|B1|addB1|denB1|ampsB1)$/.test(phase);
    focus = fade(.60,(lower?'':line(paths[0],'#008c76',17))+(upper?'':line(paths[1],'#1668c0',17)));
  }
  const left=leftEdge[question];
  return highlight(left,questions[question]-25,1680-left,50,1)+focus+target;
}

export function markPaper(viewer, section, phase) {
  const pages=viewer.querySelector('.fi-pages');
  const marks=paperFocus(section,phase);
  const image=pages?.querySelector('img');
  if (!marks || image?.getAttribute('width')!=='1702' || image.getAttribute('height')!=='1842') return;
  pages.style.position='relative';
  pages.insertAdjacentHTML('beforeend',`<svg aria-hidden="true" viewBox="0 0 1702 1842" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${marks}</svg>`);
  const overlay=pages.lastElementChild;
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.style.fontSize='.88rem';
  function show(on) {
    overlay.style.display=on?'':'none';
    toggle.textContent=on?'הסתר סימון':'הצג סימון';
  }
  show(true);
  toggle.onclick=()=>show(overlay.style.display==='none');
  viewer.querySelector('[data-close]').before(toggle);
}
