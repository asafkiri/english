import {summerB26} from './concepts-summer-b-2026.mjs?v=review26';
import {svg,wire,arrow,box,t,dot,ink,muted,green,blue,red,pale,dash,tag,vec} from './concepts-summer-2026.mjs';

// Coordinates are in the original 911 × 589 scan. The question dialog keeps
// the whole unmarked scan. Zoom in here only on the current piece of evidence.
const scans={
  scanLoad:[[223,151,289,42],[227,154,282,36]],
  scanLength:[[33,148,199,47],[38,154,190,36]],
  scanLine:[[235,301,427,68],[249,316,402,38]],
  scanCap:[[653,305,246,68],[655,312,235,43]],
  scanVoltage:[[482,186,416,47],[501,194,158,34]],
  scanRatio:[[199,531,301,47],[207,536,288,36]]
};
function scan(image,view,label) {
  const [crop,...marks]=scans[view];
  const extra=view==='scanLoad' ? scan(image,'scanVoltage','המתח בסוף הקו') :
    view==='scanLine' ? scan(image,'scanLength','אורך הקו') : '';
  return `<div class="nt-scan"><svg viewBox="${crop.join(' ')}" role="img" aria-label="${label}">
    <image width="${image.getAttribute('width')}" height="${image.getAttribute('height')}" href="${image.getAttribute('src')}" />
    ${marks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fac73c" fill-opacity=".24" stroke="#bf6500" stroke-width="3"/>`).join('')}
    </svg></div>${extra}`;
}

const focus=(x,y,w,h)=>box(x,y,w,h,'none',red,8);
const polarAngle=value=>Number(value.split('∠')[1].replace('−','-').replace('°',''));
const radians=degrees=>degrees*Math.PI/180;
const arc=(x,y,r,angle,color=green)=>wire(`M${x+r} ${y}A${r} ${r} 0 0 ${angle<0?1:0} ${x+r*Math.cos(radians(angle))} ${y-r*Math.sin(radians(angle))}`,color,2);
const vector=(x,y,r,angle,color=blue)=>vec(x,y,x+r*Math.cos(radians(angle)),y-r*Math.sin(radians(angle)),color);
const axis=(x,y)=>wire(`M14 ${y}H344`,muted,1.3,dash)+dot(x,y)+t(319,y-11,'0°',muted);
const series=wire('M20 59H124M236 59H340')+dot(20,59)+dot(340,59);
const ends=t(51,23,'שידור S',blue)+t(309,23,'קבלה R',green);
const bracket=wire('M22 89v10H338v-10',muted,1.5);

export function diagram(view,label,parts,art) {
  const [ir,vs]=parts.ב.calc;
  const lag=polarAngle(ir[0]), lead=polarAngle(vs[1]), dv=polarAngle(parts.ג.calc[1][1]);
  if (view.startsWith('bank')) return art(+view[4],+view[5]);
  const scene=(height,body)=>svg(height,label,body);
  // Reuse the bank's circuit and highlight the branch under discussion.
  const circuit=overlay=>art(0,1).replace('</svg>',overlay+'</svg>');
  switch(view) {
    case 'ends': return scene(152,ends+tag(5,43,98,'?',blue)+tag(257,43,98,'נתונים',green)+vec(105,60,247,60,blue)+
      t(180,46,'הספק',blue)+vec(300,106,58,106,green)+t(180,136,'סדר החישוב',green));
    case 'route': return scene(190,ends+wire('M20 62H124M236 62H340M64 62V97M296 62V97M49 97h30m-30 7h30M281 97h30m-30 7h30M64 104v24H296V104')+
      tag(124,45,112,'Z',blue)+dot(64,62)+dot(296,62)+arrow(38,62,0,blue)+arrow(265,62,0,blue)+arrow(320,62,0,blue)+
      arrow(64,80,90,green)+arrow(296,80,90,green)+t(105,104,'ICS',green)+t(252,104,'ICR',green)+
      t(36,49,'IS',blue)+t(262,49,'Iℓ',blue)+t(321,49,'IR',blue)+
      vec(310,149,48,149,green)+t(180,178,'סדר החישוב',green));
    case 'resistance':
    case 'reactance': {
      const both=view==='reactance';
      return scene(144,ends+series+box(124,40,112,38,pale,blue)+t(180,65,both?'R + jX':'R',blue)+bracket+
        t(180,126,both?'X = X₀ × L':'R = R₀ × L',green)+(both?focus(174,42,48,34):focus(162,42,36,34)));
    }
    case 'units': return scene(112,tag(12,42,94,'Cₕ  (µF)',blue)+vec(115,59,238,59,green)+t(176,40,'× 10⁻⁶',green)+tag(254,42,94,'Cₕ  (F)',green));
    case 'branchY': return circuit(focus(39,87,52,62)+focus(269,87,52,62)+
      t(178,100,'Yₕ = jω Cₕ',green));
    case 'admittance': return scene(166,axis(74,139)+vec(74,139,313,139,blue)+vec(74,139,74,22,green)+
      arc(74,139,53,90)+t(148,94,'90°',green)+t(299,121,'V',blue)+t(118,26,'IC',green)+t(253,58,'IC = Yₕ V'));
    case 'phase':
    case 'loadSize': {
      const all=view==='loadSize';
      const star=wire('M100 88V21M100 88L158 122M100 88L42 122',muted,3)+
        [[100,88,'N',80,81],[100,21,'A',79,21],[158,122,'B',168,143],[42,122,'C',31,143]].map(([x,y,s,u,v])=>dot(x,y)+t(u,v,s)).join('');
      return scene(159,star+(all?wire('M100 88V21M100 88L158 122M100 88L42 122',green,4)+
        arrow(100,43,90,green)+arrow(60,111,-30,green)+arrow(140,111,210,green)+t(267,55,'שלושה מופעים',green)+t(267,96,'S = 3 |V| |I|'):
        wire('M100 21V88',green,4)+wire('M100 21L158 122',blue,3,dash)+
        t(264,48,'U · A–B',blue)+t(264,73,'מתח שלוב',blue)+t(264,109,'V · A–N',green)+t(264,135,'מתח מופע',green)));
    }
    case 'lag':
    case 'sign':
    case 'compare': {
      const both=view==='sign', positive=view==='compare';
      const y=positive?157:both?113:32;
      return scene(positive?188:both?225:166,axis(36,y)+vec(36,y,263,y)+t(246,y-10,'VR',blue)+
        (!positive?vector(36,y,182,lag,green)+arc(36,y,66,lag)+t(248,y+96,'השראתי',green):'')+
        (both||positive?vector(36,y,182,-lag,red)+arc(36,y,66,-lag,red)+t(249,y-88,'קיבולי',red):'')+
        (positive?vec(36+182*Math.cos(radians(lag)),y+182*Math.sin(radians(lag)),36+182*Math.cos(radians(lag)),22,green)+t(237,34,'ICR',green):''));
    }
    case 'rightNode':
    case 'leftNode': {
      const right=view==='rightNode', x=right?295:65;
      return circuit(focus(x-45,40,90,64)+arrow(x-27,62,0,blue)+arrow(x+27,62,0,blue)+arrow(x,87,90,green)+
        t(x-27,29,right?'Iℓ':'IS',blue)+t(x+27,29,right?'IR':'Iℓ',blue)+t(x+(right?23:-23),93,right?'ICR':'ICS',green));
    }
    case 'rightCap':
    case 'leftCap': {
      const left=view==='leftCap', a=left?lead:0;
      return scene(185,axis(92,150)+vector(92,150,189,a,blue)+vector(92,150,121,90+a,green)+
        wire('M92 20V150',muted,1,dash)+t(151,30,left?'ICS':'ICR',green)+t(273,122,left?'VS':'VR',blue)+
        wire('M92 150h22v-22h-22',ink,1.5,`transform="rotate(${-a} 92 150)"`)+t(213,72,'+90°',green));
    }
    case 'endRight':
    case 'endLeft': {
      const left=view==='endLeft', dx=left?-108*Math.tan(radians(lead)):0;
      const input=left?polarAngle(parts.ג.calc[0][1]):lag;
      const output=polarAngle(left?parts.ב.calc[2][1]:parts.ג.calc[0][1]);
      const leg=(x,y,theta,color)=>wire(`M${x-67} ${y+67*Math.tan(radians(theta))}L${x} ${y}`,color,3);
      return scene(177,t(280,28,'תקריב',muted)+leg(186,149,input,blue)+leg(186+dx,41,output,green)+
        wire('M186 147V24',muted,1,dash)+vec(186,149,186+dx,41,red)+
        dot(186,149,blue)+dot(186+dx,41,green)+t(228,101,left?'ICS':'ICR',red)+t(64,42,left?'IS':'Iℓ',green)+t(64,142,left?'Iℓ':'IR',blue));
    }
    case 'series':
    case 'heat':
    case 'loss': return circuit(focus(107,39,146,46)+arrow(88,62,0,blue)+arrow(271,62,0,blue)+t(180,31,'Iℓ',blue)+
      (view==='series'?'':wire('M130 88h39',red,4))+(view==='loss'?t(180,155,'3 × Iℓ² R',red):''));
    case 'dropVector': return scene(185,axis(39,95)+vector(39,95,146,dv,green)+vector(39,95,146,polarAngle(parts.ג.calc[0][1]),blue)+
      t(219,29,'ΔV',green)+t(219,165,'Iℓ',blue)+t(264,75,'ΔV = Z Iℓ'));
    case 'sentVoltage': return scene(144,axis(25,52)+vector(25,52,261,lead,green)+
      t(240,25,'VS',green)+tag(19,87,120,'|VS|',blue)+vec(148,104,218,104,green)+t(180,88,'× √3',green)+tag(231,87,110,'US',green));
    case 'supply': return scene(150,tag(12,13,133,'US  (kV)',blue)+tag(12,96,133,'|IS|  (A)',green)+
      wire('M145 30H178V113H145')+vec(178,72,225,72)+t(203,57,'× √3')+tag(233,55,116,'SS  (kVA)'));
    default: throw Error('Missing π scene: '+view);
  }
}

// Reveal the actual paths of the three diagrams in the shared solution.
// The order is base vector, vector at its tip, then the sum from the origin.
function drawVectors(scene,view,parts,setupDiagramViews) {
  const figure=parts.ג.node.querySelector('figure[data-study-view]').cloneNode(true);
  figure.classList.remove('study-started');
  if (view==='review') {
    figure.classList.add('nt-shared-figure');
    figure.dataset.studyView='v0';
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  const drawing=figure.querySelector('svg');
  if (view==='vectors') {
    // Overlay the two scales on their common reference. Iℓ occurs in two
    // layers, so use it only once. Label the near-coincident tips externally.
    drawing.setAttribute('viewBox','0 0 360 224');
    for (const group of drawing.querySelectorAll('[data-layer]')) {
      group.removeAttribute('hidden');
      group.querySelectorAll('text').forEach(n=>n.remove());
      if (group.dataset.layer==='v2') group.querySelector('path').remove();
      if (group.dataset.layer==='v1') group.querySelector('path:last-of-type').setAttribute('stroke','var(--amber)');
    }
    drawing.insertAdjacentHTML('beforeend',
      t(86,23,'VR','var(--blue)')+t(230,18,'VS','var(--teal)')+
      t(308,73,'ΔV','var(--muted)')+wire('M288 39L303 55','var(--muted)',1)+
      t(225,208,'IR','var(--blue)')+wire('M272 190L240 202','var(--blue)',1)+
      t(315,187,'Iℓ','var(--amber)')+wire('M279 179L301 183','var(--amber)',1)+
      t(286,139,'IS','var(--teal)')+wire('M276 163L282 146','var(--teal)',1));
    scene.append(drawing);
    return;
  }
  const [layer,count]=view.split('-');
  for (const group of drawing.querySelectorAll('[data-layer]')) {
    if (group.dataset.layer!==layer) { group.remove(); continue; }
    group.removeAttribute('hidden');
    [...group.querySelectorAll('path')].forEach((p,i)=>{
      if (i>=+count) p.remove();
      else if (i+1===+count) p.dataset.trace='';
    });
    [...group.querySelectorAll('text')].forEach((label,i)=>{
      if (layer==='v0' ? i>=+count : +count===1 || (i===1 && +count===2)) label.remove();
    });
  }
  if (layer==='v0') drawing.setAttribute('viewBox','0 0 360 '+(45+Number(count)*36));
  else if (+count===1) drawing.insertAdjacentHTML('beforeend',t(103,158,layer==='v1'?'IR':'Iℓ','var(--blue)'));
  scene.append(drawing);
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}) {
  const {view,label}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if (scans[view]) scene.innerHTML=scan(image,view,label);
  else if (view==='review'||view.startsWith('v')) drawVectors(scene,view,parts,setupDiagramViews);
  else {
    const concepts=summerB26.get(chapter.id);
    scene.innerHTML=diagram(view,label,parts,(i,j)=>concepts[i].states[j].art);
  }
  const drawing=scene.querySelector(':scope > svg');
  if (drawing) {
    drawing.classList.add('en-drawing');
    drawing.setAttribute('aria-label',label);
    if (!view.startsWith('v')) {
      drawing.style.background='white';
      drawing.style.borderRadius='10px';
    }
  }
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const trace=scene.querySelector('[data-trace]');
  if (trace) {
    const length=trace.getTotalLength();
    trace.animate([{strokeDasharray:length,strokeDashoffset:length},{strokeDasharray:length,strokeDashoffset:0}],{duration:1500,easing:'ease-out'});
  } else {
    const target=scene.querySelector('rect[stroke="#bf6500"],rect[stroke="#bd3721"],:scope > svg path:last-of-type');
    target?.animate([{opacity:.2},{opacity:1},{opacity:.4},{opacity:1}],{duration:1750});
  }
}
