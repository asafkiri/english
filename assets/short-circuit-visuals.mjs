import {summerB26} from './concepts-summer-b-2026.mjs?v=ring3';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,vec,arrow,bars} from './concepts-summer-2026.mjs';

// All crops use original page 5 coordinates (1021 × 1366).
const network=[23,565,919,376];
const data=[267,113,664,363];
const k1=[480,715,87,51],sw=[710,637,56,91];
const crops={
  scanOpen:[[[442,568,503,208],sw,[679,579,35,133]]],
  scanK1:[[network,k1]],
  scanBase:[[[522,411,407,117],[661,465,129,55],[790,465,128,55]]],
  scanG:[[data,[279,231,639,80]]],
  scanT1:[[data,[279,312,639,102]]],
  scanT3:[[data,[279,414,639,53]]],
  scanLine:[[[13,113,278,126]],[[13,462,278,67],[24,467,255,51]]],
  scanPaths:[[network,k1,sw]],
  scanB:[[[287,1106,693,83],[351,1111,67,39],[487,1148,171,35]]],
  scanD:[[[292,690,339,240],[487,855,98,49]]],
  scanClosed:[[[678,1260,334,54],[807,1264,197,42]],[network,sw,k1]]
};
const trace=(d,c=blue,w=3)=>wire(d,c,w,'class="en-line" pathLength="1"');
function scan(image,view,label){
  const left=trace('M222 688H442V754H462',blue,6);
  const right=trace('M701 688H475V754H463',green,6);
  const paths={
    scanK1:trace('M460 726V751',red,6)+dot(460,754,red),
    scanPaths:trace('M191 666H222V688',blue,6)+left+trace('M222 666V641H701V688',green,6)+right,
    scanD:trace('M441 700V754H460V768M460 858V873H493',blue,6),
    scanClosed:left+right+trace('M768 666H701V688',green,6)+trace('M191 666H222V688',blue,6)
  };
  return crops[view].map(([crop,...marks],i)=>`<div class="nt-scan"><svg viewBox="${crop.join(' ')}" role="img" aria-label="${label}">
    <image href="${image.getAttribute('src')}" width="${image.getAttribute('width')}" height="${image.getAttribute('height')}"/>
    ${marks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd05a" fill-opacity=".23" stroke="#bf6500" stroke-width="3" rx="6"/>`).join('')}
    ${i===crops[view].length-1?paths[view]||'':''}</svg></div>`).join('');
}
const center=(y,s,c=ink)=>t(180,y,s,c);
const strip=(label,left,middle,right,from,to,hint)=>svg(182,label,
  t(78,25,left,blue)+t(282,25,right,green)+tag(9,45,138,from,blue)+tag(213,45,138,to,green)+
  trace('M153 62H204',green)+arrow(204,62,0,green)+center(114,middle)+center(155,hint,muted));

function series(view,label){
  const items=view==='addThird'?[['C','2.1 + j8.3075',blue],['T3','j5.5757',green]]:
    [['G1′','j1.6727',blue],['T1','j3.4848',green]];
  const end=view==='addThird'?'D′':'A';
  return svg(157,label,wire('M12 73H342')+
    items.map(([key,val,col],i)=>t(103+151*i,39,key,col)+tag(37+151*i,56,132,val,col)).join('')+
    dot(342,73)+t(342,50,end)+trace('M37 99v10h283V99')+
    center(140,view==='addThird'?'2.1 + j13.8832 Ω':'j5.1575 Ω'));
}

// Draw impedances to scale in the complex plane, using one scale for all three views.
function impedance(view,label){
  const scale=17, ax=88,ay=175,bx=ax+scale*2.1,by=ay-scale*3.15,cy=ay-scale*8.307504;
  const polar=view==='polar';
  const axes=wire('M28 175H336M88 191V15',muted,1.5)+t(304,199,'R (Ω)',muted)+t(45,25,'jX (Ω)',muted);
  const first=vec(ax,ay,bx,by,blue)+t(228,126,'2.1 + j3.15 Ω',blue);
  const extra=vec(bx,by,bx,cy,green)+t(227,73,'+ j5.1575 Ω',green);
  const sum=trace(`M${ax} ${ay}L${bx} ${cy}`,ink,4)+dot(bx,cy)+wire(`M88 ${cy}H${bx}V175`,muted,1,dash)+
    t(208,38,'8.5688 Ω')+wire('M134 175A46 46 0 0 0 99.3 130.4',red,3)+t(187,151,'75.81°',red);
  return svg(210,label,axes+(polar?sum:first+(view==='lineZ'?wire('M88 121.45H123.7V175',muted,1.5,dash):extra)));
}

function lookup(view,label){
  const f=(2.1/8.307504-.2)/.1,x=66+138*f;
  const base=[['0.2','0.3','R / X'],['1.5','1.4','Ksh']].map((row,i)=>row.map((s,j)=>
    box([11,149,274][j],9+44*i,j===2?76:110,39,j===2?'white':i?mint:pale,j===2?muted:i?green:blue,4)+
    t([66,204,312][j],35+44*i,s,j===2?ink:i?green:blue,17)).join('')).join('');
  if(view==='table')return svg(109,label,base);
  const axis=wire('M66 140H204',muted,2)+dot(66,140)+dot(204,140)+t(66,127,'0.2')+t(204,127,'0.3')+
    trace(`M66 140H${x}`,blue,5)+dot(x,140,red)+t(x,165,'0.2528',red)+t(308,145,'R / X',blue);
  if(view==='locate')return svg(184,label,base+axis);
  const span=wire('M66 177v8h138v-8',muted)+t(135,208,'100%',muted)+t(308,169,'52.8%',blue);
  const slope=wire('M66 179L204 225',green,3)+wire(`M${x} 145V${179+46*f}`,red,1.5,dash)+
    dot(x,179+46*f,red)+t(40,182,'1.5',green)+t(229,231,'1.4',green)+t(288,195,'K ≈ 1.447',red);
  return svg(view==='fraction'?225:244,label,base+axis+(view==='fraction'?span:slope));
}

function phase(view,label){
  const end=view==='phase'?-30.813753:239.186247;
  const rad=Math.PI/180;
  const point=(a,len)=>[146+len*Math.cos(a*rad),107-len*Math.sin(a*rad)];
  const [u,v]=point(45,98),[x,y]=point(end,97),[x0,y0]=point(-30.813753,97);
  const axes=wire('M20 107H332M146 12V207',muted,1.5)+dot(146,107);
  if(view==='phase')return svg(215,label,axes+vec(146,107,u,v,green)+vec(146,107,x,y,blue)+
    wire('M178 75A45 45 0 0 1 185 130',red,2.5)+t(270,39,'U  45°',green)+
    t(271,98,'φ = 75.81°',red)+t(274,177,'I  −30.81°',blue));
  const [a,b]=point(-30.813753,59),[c,d]=point(end,59);
  return svg(217,label,axes+wire(`M146 107L${x0} ${y0}`,muted,2,dash)+
    trace(`M${a} ${b}A59 59 0 1 0 ${c} ${d}`,green,3)+arrow(c,d,270-end,green)+
    vec(146,107,x,y,blue)+t(60,206,'239.19°',blue)+t(274,176,'−30.81°',muted)+t(272,57,'+270°',green));
}

// Use the same two terms for the individual plots and the time cursor.
function components(part){
  const formula=part.lines.findIndex(s=>s.startsWith('i(t)'));
  const [amp,speed,start,dc,tau]=part.lines.slice(formula,formula+2).join('').match(/\d+(?:\.\d+)?/g).map(Number);
  const p=ms=>amp*Math.sin((speed*ms/1000-start)*Math.PI/180);
  const a=ms=>dc*Math.exp(-ms/1000/tau);
  return {p,a,tau};
}
const pathOf=(fn,x,y)=>Array.from({length:161},(_,n)=>
  (n?'L':'M')+x(n/8).toFixed(2)+' '+y(fn(n/8)).toFixed(2)).join('');

function timeCursor(scene,part){
  const {p,a}=components(part);
  const x=m=>23+15.7*m, y=i=>136-.051*i;
  const curves=[[p,blue,'מחזורי'],[a,green,'דועך'],[m=>p(m)+a(m),red,'סכום']];
  const plot=wire('M23 39V209M18 136H342',muted,1.3)+[0,5,10,15,20].map(m=>
    wire('M'+x(m)+' 132v8',muted,1.3)+t(x(m),230,m)).join('')+
    curves.map(([fn,c,name],i)=>wire(pathOf(fn,x,y),c,i===2?3.5:2.3,i===1?dash:'')+
      t(63+117*i,17,name,c)).join('');
  scene.innerHTML=`<div style="max-width:420px;margin:auto"><div data-plot></div>
    <input type="range" dir="ltr" min="0" max="20" value="15" step="0.5"
      aria-label="זמן מתחילת הקצר באלפיות השנייה" style="display:block;width:90%;height:42px;margin:auto;accent-color:${blue}">
    <output dir="ltr" style="display:block;text-align:center;font-variant-numeric:tabular-nums"></output></div>`;
  const slider=scene.querySelector('input');
  const format=n=>(Math.abs(n)<.05?0:n).toFixed(1).replace('-','−')+' A';
  function show(){
    const ms=slider.valueAsNumber;
    const marks=wire(`M${x(ms)} 46V207`,ink,1.6,dash)+curves.map(([fn,c],i)=>
      dot(x(ms),y(fn(ms)),c)+t(63+i*117,38,format(fn(ms)),c)).join('');
    const summary='t = '+ms+' ms   ·   i = '+format(p(ms)+a(ms));
    const label=summary+'   ·   ip = '+format(p(ms))+'   ·   ia = '+format(a(ms));
    scene.querySelector('[data-plot]').innerHTML=svg(241,label,plot+marks)
      .replace('<svg ','<svg class="en-drawing" style="background:white;border-radius:10px" ');
    scene.querySelector('output').textContent=summary;
    slider.setAttribute('aria-valuetext',label);
  }
  slider.addEventListener('input',show);
  show();
}


// Same axes and time origin across the component plots. Amplitudes and the
// time constant come from the common solution's i(t), in amperes and seconds.
function waveform(view,label,b){
  const {p,a,tau}=components(b);
  const isP=['periodic','readP'].includes(view),fn=isP?p:a,col=isP?blue:green;
  const ms=view==='tau'?tau*1000:view.startsWith('read')?15:0;
  const x=m=>41+14.55*m,y=i=>118-.059*i;
  const path=pathOf(fn,x,y);
  const value=ms===15?(isP?'−1080.2 A':'+195.8 A'):ms?'+237 A':(isP?'−644.3 A':'+644.3 A');
  const marker=wire(`M${x(ms)} 39V197`,red,1.6,dash)+dot(x(ms),y(fn(ms)),red);
  const ticks=[0,5,10,15,20].map(m=>t(x(m),221,m,m===ms?red:ink)+wire(`M${x(m)} 114v8`,muted,1.5)).join('');
  return svg(242,label,t(60,22,isP?'iₚ (A)':'iₐ (A)',col)+t(270,22,value,red)+
    wire('M41 36V198M26 118H340',muted,1.6)+t(19,110,'0',muted)+ticks+
    trace(path,col,3.5)+marker+(view==='tau'?t(169,182,'τ ≈ 12.59 ms',red):'')+center(239,'t (ms)',muted));
}

function twins(view,label){
  const one=view==='single',prod=view==='product';
  const branch=(x,name,col)=>t(x,23,name,col)+wire(`M${x} 31V170H180`,col,3)+
    tag(x-68,47,136,prod?'j5.1575 Ω':'G + T',col)+tag(x-68,109,136,prod?'3 + j4.5 Ω':'15 km',col);
  const feed=one?branch(98,'G1 + T1',blue)+t(259,71,'j5.1575 Ω',blue)+t(259,132,'3 + j4.5 Ω',green):
    branch(92,prod?'Z₁':'G1 + T1',blue)+branch(268,prod?'Z₂':'G2 + T2',green);
  return svg(212,label,feed+dot(180,170,red)+center(198,'C · K1',red));
}
function diagram(view,label,parts){
  switch(view){
    case 'power':return svg(214,label,
      wire('M64 171H256V27Z',blue,3)+wire('M64 171H256',green,5)+
      t(160,198,'P = 10 MW',green)+t(114,67,'S = 12.5 MVA',blue)+t(201,156,'PF = 0.8'));
    case 'units':return svg(164,label,
      [ ['6 kV','× 1,000','6,000 V'],['12.5 MVA','× 1,000,000','12,500,000 VA'] ].map(([a,n,b],i)=>
        tag(4,32+78*i,95,a,blue)+trace('M106 '+(49+78*i)+'H199',green)+arrow(199,49+78*i,0,green)+
        t(154,35+78*i,n)+tag(211,32+78*i,146,b,green)).join(''));
    case 'generatorX':return strip(label,'G1','Uk = 12%','6 kV','12.5 MVA','j0.3456 Ω','12 / 100 = 0.12');
    case 'ratioG':return strip(label,'G1','U × 2.2','A','6 kV','13.2 kV','I ÷ 2.2');
    case 'reflect':return strip(label,'G1','2.2 × 2.2 = 4.84','A','j0.3456 Ω','j1.6727 Ω','X′ = 4.84 × X');
    case 'firstX':return strip(label,'T1','Uk = 10%','13.2 kV','5 MVA','j3.4848 Ω','6 kV  →  13.2 kV');
    case 'series':case 'addThird':return series(view,label);
    case 'lineZ':case 'totalZ':case 'polar':return impedance(view,label);
    case 'current':return strip(label,'U','Z = 8.5688 Ω','I','13,200 V','889.39 A','U ÷ √3 ÷ |Z|');
    case 'table':case 'locate':case 'fraction':case 'interpolate':return lookup(view,label);
    case 'phase':case 'rotation':return phase(view,label);
    case 'time':return svg(145,label,t(180,25,'20 ms',ink)+wire('M28 39v9H332v-9')+
      Array.from({length:4},(_,i)=>box(28+76*i,61,76,32,i<3?pale:'white',blue,1)).join('')+
      trace('M28 101H256',red,4)+t(142,129,'15 ms',red)+t(294,129,'5 ms',muted));
    case 'periodic':case 'tau':case 'transient':case 'readP':case 'readA':return waveform(view,label,parts.ב);
    case 'thirdX':return strip(label,'T3','Uk = 8%','13.2 kV','2.5 MVA','j5.57568 Ω','13.2 kV  →  0.4 kV');
    case 'high':return svg(146,label,bars([['C',889.39,'889.39 A'],['D′',542.76,'542.76 A']],900)+center(136,'13.2 kV'));
    case 'ratioD':return strip(label,'C','13,200 ÷ 400','D','13.2 kV','0.4 kV','K = 33');
    case 'low':return strip(label,'13.2 kV','I × 33','400 V','542.76 A','17,911 A','542.76 × 33 ≈ 17,911');
    case 'maximum':return svg(158,label,bars([['Uₙ',17.911,'17.91 kA'],['1.1 Uₙ',19.702,'19.70 kA']],21)+center(142,'D  ·  400 V'));
    case 'rating':return svg(160,label,bars([['צפוי',19.702,'19.70 kA'],['דירוג',25,'25 kA']],25,19.702)+center(139,'400 V  ·  25 kA > 19.70 kA'));
    case 'single':case 'twins':case 'product':return twins(view,label);
    case 'half':return svg(152,label,bars([['|Z₁|',10.11273,'10.113 Ω'],['|Zeq|',5.05637,'5.056 Ω']],10.2)+center(137,'Zeq = Z₁ ÷ 2'));
    case 'both':return svg(158,label,bars([['פתוח',889.39,'889.39 A'],['סגור',1507.21,'1507.21 A']],1510)+center(139,'C  ·  13.2 kV'));
    default:throw Error('Missing short-circuit view '+view);
  }
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view==='cursor')return timeCursor(scene,parts.ב);
  const shared=/^(toggle|wave)(\d)$/.exec(view);
  if(shared){
    const part=parts[shared[1]==='toggle'?'א':'ב'];
    const figure=part.node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView='v'+shared[2];
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  if(crops[view])scene.innerHTML=scan(image,view,label);
  else{
    const bank=/^bank(\d)(\d)$/.exec(view);
    scene.innerHTML=bank?summerB26.get(chapter.id)[bank[1]].states[bank[2]].art:diagram(view,label,parts);
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  if(!animate || matchMedia('(prefers-reduced-motion: reduce)').matches || scene.querySelector('.en-line'))return;
  scene.querySelector('rect[stroke="#bf6500"],:scope > svg path:last-of-type')?.animate(
    [{opacity:.2},{opacity:1},{opacity:.4},{opacity:1}],{duration:1550});
}
