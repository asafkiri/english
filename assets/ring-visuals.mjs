import {summerB26} from './concepts-summer-b-2026.mjs?v=ring26';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,vec,arrow,bars} from './concepts-summer-2026.mjs';

// Original page coordinates (1039 × 1227). Trace only the relevant part of
// the existing scan. The question dialog always shows the untouched original.
const ringCrop=[222,630,616,514];
const left='M500 702C313 705 227 850 322 947Q414 1034 573 1014';
const back='Q674 993 720 940C807 819 693 702 500 702';
const right='M573 1014'+back;
const ac='M500 702L573 1014';
const trace=(d,c=blue,w=4)=>wire(d,c,w,'class="en-line" pathLength="1"');
export const scans={
  scanRing:[[ringCrop,[235,1001,84,42],[485,1074,76,45],[732,1003,90,45]]],
  scanSource:[[[276,43,506,61],[324,54,212,44]],[[644,106,379,52],[698,112,141,38]]],
  scanB:[[[212,900,248,170],[234,1005,81,40]]],
  scanC:[[[447,963,247,174],[490,1077,70,40]]],
  scanD:[[[611,895,243,180],[733,1005,89,42]]],
  scanLoop:[[ringCrop]],scanRoute:[[ringCrop]],scanHeat:[[ringCrop]],scanLink:[[ringCrop]],
  scanCable:[[[347,151,468,97],[362,180,172,43],[543,166,207,73]],[[616,251,411,65],[800,261,103,47]]],
  scanOptions:[[[389,483,500,87],[522,493,103,39],[594,531,66,34]]]
};
function scan(image,view,label){
  const paths={scanLoop:trace(left+back,blue,7),
    scanRoute:trace(left,blue,8),scanHeat:trace(left,red,7)+trace(right,red,7),
    scanLink:trace(ac,red,7)+box(544,806,100,48,'white',red,8)+t(594,839,'65 m',red,28)};
  return scans[view].map(([crop,...marks])=>`<div class="nt-scan"><svg viewBox="${crop.join(' ')}" role="img" aria-label="${label}">
    <image href="${image.getAttribute('src')}" width="${image.getAttribute('width')}" height="${image.getAttribute('height')}"/>
    ${marks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd05a" fill-opacity=".27" stroke="#bf6500" stroke-width="3" rx="6"/>`).join('')}
    ${paths[view]||''}</svg></div>`).join('');
}

const along=(x,y,u,v,c)=>trace(`M${x} ${y}L${u} ${v}`,c,3)+arrow(u,v,Math.atan2(v-y,u-x)*180/Math.PI,c);
const pos={A:[180,29],B:[52,107],C:[180,185],D:[308,107]};
const labels={A:[180,18],B:[34,112],C:[180,207],D:[326,112]};
const edgeText={AB:[85,46],BC:[85,176],AD:[275,46],DC:[275,176],AC:[225,106]};
const flow=(i,c)=>{
  const [x,y]=pos[i[0]],[u,v]=pos[i[1]];
  return trace(`M${x} ${y}L${u} ${v}`,c,4)+arrow(x+(u-x)*.55,y+(v-y)*.55,Math.atan2(v-y,u-x)*180/Math.PI,c);
};
function ring(active,caption,extra=false){
  return wire('M180 29L52 107L180 185L308 107Z'+(extra?'M180 29V185':''),muted,1.8)+
    active.map(([key,value,c=blue])=>flow(key,c)+(value?t(...edgeText[key],value,c):'')).join('')+
    Object.entries(pos).map(([key,xy])=>dot(...xy)+t(...labels[key],key)).join('')+
    t(180,235,caption);
}
const xs=[27,129,189,231,333];
const rail=wire('M27 76H333')+xs.map((x,i)=>dot(x,76)+t(x,59,'ABCDA'[i])).join('')+
  [78,159,210,282].map((x,i)=>t(x,102,[85,50,35,85][i],muted)).join('');
const opposite=(i,name,length)=>rail+trace('M'+xs[i]+' 76H333',green,5)+along(27,126,xs[i]-6,126,blue)+
  t((333+xs[i])/2,129,length+' m',green)+t(180,166,name+'  ×  '+length+' / 255',blue);
function node(name,from,wanted,next,back=false){
  const [a,c]=name==='B'?['A','C']:name==='C'?['B','D']:['A','C'];
  return t(19,82,a)+t(341,82,c)+t(180,58,name)+wire('M37 76H323M180 76V148',muted,2)+
    along(40,76,153,76,blue)+(back?along(316,76,207,76,green):along(207,76,316,76,green))+
    along(180,88,180,145,ink)+dot(180,76)+t(92,54,from,blue)+t(265,54,next,green)+t(180,173,wanted);
}
const lengthScale=(size,value,color)=>box(29,48,302,45,'white',muted,2)+
  box(29,48,302*size,45,pale,color,2)+t(180,29,'1 km = 1,000 m')+t(180,128,value,color);
const partsBar=a=>box(23,34,314,38,pale,blue,3)+box(23,34,314*a/100,38,mint,green,3)+
  t(23+157*a/100,59,a+' A',green);
const atan=31.79*Math.PI/180;
const legDrops={dropAB:['AB','106.775 A','85 m'],dropBC:['BC','38.851 A','50 m'],
  dropAD:['AD','104.450 A','85 m'],dropDC:['DC','61.149 A','35 m'],
  wideAB:['AB','7.09 V','106.775 A'],wideBC:['BC','1.52 V','38.851 A'],
  wideAD:['AD','6.94 V','104.450 A'],wideDC:['DC','1.67 V','61.149 A'],
  heatAB:['AB','1,432 W','85 m'],heatBC:['BC','112 W','50 m'],heatAD:['AD','1,370 W','85 m'],heatDC:['DC','193 W','35 m'],
  toB:['AB','5.64 V','66.433 A'],toC:['AC','5.57 V','85.727 A'],toD:['AD','5.02 V','59.065 A']};
export function diagram(view,label){
  const frame=(h,art)=>svg(h,label,art);
  if(legDrops[view]){
    const [key,value,caption]=legDrops[view];
    const heat=view.startsWith('heat'),after=view.startsWith('to'),wide=view.startsWith('wide');
    return frame(250,ring([[key,value,heat?red:after?green:blue]],key+'  ·  '+caption+(wide?'  ·  50 mm²':''),after));
  }
  switch(view){
    case 'powerB':return frame(109,tag(12,20,96,'40 kW')+vec(114,37,218,37)+tag(229,20,119,'67.924 A',green)+
      t(168,80,'÷ (√3 × 400 × 0.85)',blue));
    case 'phasors':return frame(192,
      [0,1,2].map((i)=>{
        const y=22+55*i,r=[67.924,100,43.301][i];
        // Offset parallel vectors vertically. All arrows use the same true inclination.
        const len=r*.98;
        return t(18,y+4,['B','C','D'][i])+wire('M39 '+y+'h119',muted,1.4,dash)+dot(39,y)+
          along(39,y,39+len*Math.cos(atan),y+len*Math.sin(atan),blue)+
          t(248,y+16,['67.924 A','100 A','43.301 A'][i],blue);
      }).join('')+t(180,184,'φ ≈ 31.79°',green));
    case 'ends':return frame(172,rail+tag(6,4,80,'400 V',blue)+tag(274,4,80,'400 V',green)+
      along(29,124,121,124,blue)+along(330,124,239,124,green)+t(180,159,'I₀ = 0 A'));
    case 'twoWays':return frame(171,rail+along(27,123,119,123,blue)+along(333,123,139,123,green)+t(76,154,'85 m',blue)+t(231,154,'170 m',green));
    case 'oppC':return frame(184,opposite(2,'IC',120));
    case 'oppD':return frame(184,opposite(3,'ID',85));
    case 'weights':return frame(172,t(180,19,'בנוסחאון',muted)+
      xs.map((x,i)=>t(x,46,['U₁','A','B','C','U₂'][i],blue)+along(x,62,x,99,muted)+t(x,130,'ABCDA'[i],green)).join('')+t(180,158,'בשאלה'));
    case 'weighted':return frame(174,rail+[[1,170],[2,120],[3,85]].map(([i,l],j)=>
      trace('M'+xs[i]+' '+(117+22*j)+'H333',[blue,green,red][j],5)+t(xs[i]-37,122+22*j,l+' m',[blue,green,red][j])).join(''));
    case 'stack':return frame(150,t(180,25,'IAB')+
      [[19,136,'B',blue],[155,141,'C',green],[296,44,'D',ink]].map(([x,w,s,c])=>box(x,46,w,36,'white',c,1)+t(x+w/2,70,s,c)).join('')+
      wire('M19 92V101H340V92',muted)+t(180,132,'≈ 106.775 A'));
    case 'nodeB':return frame(187,node('B','106.775 A','67.924 A','38.851 A'));
    case 'nodeC':return frame(187,node('C','38.851 A','100 A','61.149 A',true));
    case 'nodeD':return frame(187,node('D','104.450 A','43.301 A','61.149 A'));
    case 'resistance':return frame(173,box(42,65,235,36,'#ffe4c6','#99511f',4)+
      wire('M42 49V37H277V49',muted)+t(158,27,'85 m')+wire('M277 83H309V125',blue)+t(302,146,'35 mm²',blue)+t(155,139,'R ≈ 0.04187 Ω',green));
    case 'reactance':return frame(144,lengthScale(.085,'85 m  →  0.085 km',blue)+t(180,77,'0.3 Ω'));
    case 'impedance':return frame(144,lengthScale(.085,'85 m  →  0.0255 Ω',green)+t(180,77,'0.3 Ω'));
    case 'sine':return frame(182,wire('M46 31H245V154Z',muted,2)+wire('M232 31V44H245',muted,1.5)+
      trace('M46 31H245')+trace('M245 31V154',green)+wire('M106 31A60 60 0 0 1 97 63',red,2)+
      t(149,22,'cos φ = 0.85',blue)+t(299,97,'sin φ',green)+t(119,61,'φ',red)+t(138,109,'1'));
    case 'percent':return frame(153,tag(10,12,91,'400 V',blue)+tag(244,103,105,'388.99 V',green)+
      wire('M57 47H187V120H239',muted,1.6,dash)+along(108,46,238,119,blue)+t(266,64,'−11.01 V',red)+t(59,122,'2.75%',red));
    case 'three':return frame(163,[0,1,2].map(i=>{
      const y=28+48*i;
      return t(22,y+6,'RST'[i])+along(48,y,123,y,blue)+box(137,y-16,115,32,'#fff3e8',red,4)+
        t(194,y+6,'I² × R',red)+wire('M252 '+y+'H327');
    }).join(''));
    case 'watts':return frame(225,bars([['AB',1432],['BC',112],['AD',1370],['DC',193]],1432)+t(180,211,'3,107.51 W  →  3.108 kW',green));
    case 'copper':return frame(171,[35,50].map((n,i)=>{
      const x=91+178*i;
      return `<circle cx="${x}" cy="63" r="${41*Math.sqrt(n/35)}" fill="#ffe0bb" stroke="#a65f2b" stroke-width="2"/>`+
        t(x,68,n+' mm²')+t(x,148,i?'0.02931 Ω':'0.04187 Ω',i?green:blue);
    }).join(''));
    case 'viaB50':return frame(250,ring([['AB','7.09 V'],['BC','1.52 V']],'50 mm²  ·  A → B → C'));
    case 'viaD50':return frame(250,ring([['AD','6.94 V',green],['DC','1.67 V',green]],'50 mm²  ·  A → D → C'));
    case 'wideResult':return frame(143,bars([['35 mm²',11.01],['50 mm²',8.61]],12)+t(180,126,'מפל מתח מרבי בוולט'));
    case 'residual':return frame(250,ring([['AC','x',red],['BC',''],['DC','',green]],'100 A − x',true));
    case 'substitute':return frame(178,rail+trace('M189 76H333',green,5)+along(189,80,189,127,blue)+t(189,158,'100 − x',blue)+t(265,129,'120 m',green));
    case 'split':return frame(137,box(22,30,316,41,pale,blue,2)+box(229,30,109,41,'#ffeadc',red,2)+
      t(126,57,'I′AB',blue)+t(283,57,'120x / 255',red)+wire('M22 82V91H338V82')+t(180,119,'IAB = 106.775 A'));
    case 'bcPrime':return frame(187,node('B','I′AB','67.924 A','I′BC'));
    case 'direct':return frame(250,ring([['AC','65 m',red]],'A → C',true));
    case 'detour':return frame(250,ring([['AB','85 m'],['BC','50 m']],'A → B → C',true));
    case 'same':return frame(250,ring([['AB','85 m'],['BC','50 m'],['AC','65 m',red]],'ΔUAC = ΔU′AB + ΔU′BC',true));
    case 'lineData':return frame(189,
      t(70,25,'קטע')+t(180,25,'אורך עבור R',blue)+t(290,25,'אורך עבור X',green)+
      [['AC',65],['AB',85],['BC',50]].map(([leg,m],i)=>{
        const y=58+50*i;
        return t(70,y+5,leg)+tag(129,y-17,102,m+' m',blue)+tag(239,y-17,102,(m/1000).toFixed(3)+' km',green);
      }).join(''));
    case 'cancel':return frame(170,
      t(180,24,'אותם נתוני מוליך לכל מטר')+
      [[65,red],[85,blue],[50,green]].map(([m,c],i)=>{
        const y=48+42*i;
        return t(34,y+5,['AC','AB','BC'][i],c)+
          trace('M64 '+y+'h'+(m*2.4),c,5)+t(314,y+5,m+' m',c);
      }).join(''));
    case 'expand':return frame(250,ring([['AB','85 × I′AB'],['BC','50 × I′BC'],['AC','65x',red]],'65x = 85 I′AB + 50 I′BC',true));
    case 'numbers':return frame(164,bars([['AB',9075.87],['BC',1942.57]],9100)+t(180,140,'11,018.44 A·m',green));
    case 'unknowns':return frame(148,tag(28,24,187,'85 m',blue)+tag(215,24,110,'50 m',green)+wire('M28 69V84H325V69')+t(177,114,'135 × (120 / 255) x'));
    case 'remaining':return frame(144,partsBar(85.727)+
      wire('M315 76V94H266',blue)+t(241,119,'14.273 A',blue)+t(96,119,'הקו הישיר',green));
    case 'newAB':return frame(134,bars([['A → B',66.433],['B',67.924]],69,67.924)+t(180,121,'זרם כניסה מול צריכה באמפר'));
    case 'newDC':return frame(250,ring([['AC','85.727 A',red],['DC','15.764 A',green],['CB','']],'85.727 + 15.764 − 1.491 = 100',true));
    case 'choice':return frame(202,bars([['מקור',11.01],['50 mm²',8.61],['AC',5.64]],12)+t(180,179,'מפל מתח מרבי בוולט'));
    default:throw Error('Missing ring illustration '+view);
  }
}

// Only the illustration changes. The middle state is the zero of the BC
// equation, not a third design option and not a player navigation event.
function directionChoice(scene,{before,after,x,zero}){
  const states=[
    ['מקור','x = 0 A',before,'הטבעת המקורית'],
    ['איזון','x ≈ '+zero+' A','0','המחשה בלבד'],
    ['קו נוסף','x = '+x+' A',after,'התוצאה בקו החדש']
  ];
  scene.innerHTML='<div class="en-choice" role="group" aria-label="השוואת הזרם בקטע BC"></div><div role="status"></div>';
  const controls=scene.firstElementChild, display=scene.lastElementChild;
  function select(index){
    const [,value,current,description]=states[index];
    const color=index===0?blue:index===1?muted:red;
    [...controls.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    const line=index===1?wire('M51 96H310',muted,2,dash):
      index===0?along(51,96,307,96,color):along(307,96,51,96,color);
    display.innerHTML=svg(160,description+' · '+value+' · IBC = '+current+' A',
      t(180,28,value,ink)+t(28,101,'B')+t(331,101,'C')+
      t(180,72,'IBC = '+current+' A',color)+line+dot(41,96)+dot(319,96)+t(180,137,description,color));
    const drawing=display.firstElementChild;
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  states.forEach(([name],index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.style.minWidth='0';
    button.textContent=name;
    button.onclick=()=>select(index);
    controls.append(button);
  });
  select(2);
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(row.comparison)return directionChoice(scene,row.comparison);
  if(view==='toggle'){
    const figure=parts.א.node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView='v1';
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  if(scans[view])scene.innerHTML=scan(image,view,label);
  else{
    const bank=/^bank(\d)(\d)$/.exec(view);
    scene.innerHTML=bank?summerB26.get(chapter.id)[bank[1]].states[bank[2]].art:diagram(view,label);
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  if(!animate || matchMedia('(prefers-reduced-motion: reduce)').matches || scene.querySelector('.en-line'))return;
  scene.querySelector('rect[stroke="#bf6500"],:scope > svg path:last-of-type')?.animate(
    [{opacity:.2},{opacity:1},{opacity:.4},{opacity:1}],{duration:1550});
}
