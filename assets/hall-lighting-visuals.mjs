import {summerB26} from './concepts-summer-b-2026.mjs?v=hall26b';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,vec,bars} from './concepts-summer-2026.mjs';

// Page 3 in the bank, 1093 × 1546. The unmarked full page stays in the question dialog.
const scans={
  scanPower:[[[56,38,508,44],[75,46,68,31]],[[712,80,376,46],[827,84,117,32]]],
  scanFactors:[[[380,189,563,53],[598,200,52,29],[394,200,53,29]]],
  scanArea:[[[566,38,513,44],[583,46,133,31]],[[269,80,562,46],[285,86,106,30],[468,86,87,30]]],
  scanPair:[[[410,667,251,108],[483,697,105,61]]],
  scanScale:[[[387,1198,327,209],[520,1220,55,177]]],
  scanPanel:[[[416,460,643,49],[646,464,342,35],[430,464,209,35]]]
};
function scan(image,view,label){
  return scans[view].map(([crop,...marks])=>`<div class="nt-scan"><svg role="img" aria-label="${label}" viewBox="${crop.join(' ')}">
    <image width="${image.getAttribute('width')}" height="${image.getAttribute('height')}" href="${image.getAttribute('src')}"/>
    ${marks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" stroke="#bf6500" stroke-width="2.5" fill="#fac73c" fill-opacity=".26"/>`).join('')}
  </svg></div>`).join('');
}

const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const trace=(d,c=blue)=>wire(d,c,3,'data-trace');
const glow=(x,y)=>box(x-13,y-5,26,10,'#ffe58b',ink,3);
const grid=(rows,cols,fn)=>repeat(rows,r=>repeat(cols,c=>fn(30+30*c,30+30*r,r,c)));
const plan=box(30,30,300,150,pale,blue,0)+t(180,21,'48 m');
const hall=plan+t(180,203,'24 m');
const measuredPlan=plan+"<g transform='translate(20 105) rotate(-90)'>"+t(0,0,'24 m')+'</g>';
const cells=grid(5,10,(x,y)=>box(x,y,30,30,'none','white',0));
const unit=(x,y)=>box(x,y,27,20,mint,green,3);
const top=wire('M28 15H332')+wire('M28 180H332',muted,1.5,dash)+glow(91,20);
const lower=dot(193,180,green)+t(194,203,'A',green);
const sides=wire('M91 24V180H193',muted,2,dash)+wire('M91 168H103V180',muted,1.6);
const angle=wire('M91 73A49 49 0 0 0 117.3 65.3',green,3)+t(112,93,'α',green,18);
const reach=trace('M91 24L193 180');
const dimension=t(50,109,'5.5 m')+t(142,203,'3.5 m');
const mech=(x,y,on)=>wire(`M${x-18} ${y}h18m31 0h18`)+dot(x,y)+dot(x+31,y)+
  wire(`M${x} ${y}l31 ${on?0:-15}`,on?green:blue,3);
const breaker=(x,y)=>box(x,y-12,49,24,pale,blue,2)+t(x+24.5,y+5,'מבטח',blue);
const command=(x,y)=>tag(x,y,74,'בורר',green)+wire(`M${x+37} ${y+34}v30`,green,2,dash);
const branches=(pair)=>pair?
  command(113,9)+wire('M150 70V166',green,2,dash)+
  [0,1].map(i=>{
    const y=89+76*i;
    return t(19,y+5,i?'T':'S')+wire(`M33 ${y}H113M184 ${y}H268`)+breaker(48,y)+mech(134,y,true)+
      glow(270,y)+t(314,y+6,i?'L₂':'L₁',blue);
  }).join('')+t(180,207,'פקודה אחת · שני מגעים נפרדים',green):
  command(113,9)+t(38,71,'מהראשי')+wire('M16 90H115M183 90H315')+breaker(48,90)+mech(134,90,false)+
  t(150,122,'מגע כוח',blue)+[217,267,315].map(x=>wire('M'+x+' 90v39')+glow(x,132)).join('')+t(266,165,'גופים במקביל');

export function diagram(view,label){
  const frame=(h,body)=>svg(h,label,body);
  switch(view){
    case 'lamp':return frame(139,
      tag(10,17,90,'200 W')+vec(110,34,173,34)+glow(202,34)+t(142,77,'125 lm/W',blue)+
      repeat(5,i=>wire(`M202 46L${148+27*i} 96`,'#c57b15',2))+t(202,125,'25,000 lm',green));
    case 'reaching':return frame(129,bars([['מהגוף',25000],['למישור',16500]],25000)+t(180,119,'66%',green));
    case 'surface':return frame(214,hall+box(165,84,30,30,'#fee5a8',red,1)+t(180,67,'1,152 m²',blue)+
      t(180,142,'1 m²  →  600 lm',ink)+t(180,167,'1,152 m²  →  ?',green));
    case 'fraction':return frame(139,tag(63,12,234,'דרישת האולם',blue)+wire('M56 60H304')+
      tag(63,75,234,'תרומה של גוף אחד',green)+t(180,132,'היחס נותן את מספר הגופים'));
    case 'partial':return frame(158,t(180,22,'49')+t(306,22,'50')+wire('M54 92H306',ink)+
      repeat(3,i=>wire('M'+(54+i*126)+' 84v16'))+t(54,22,'48')+
      box(180,80,35.3,23,mint,green,1)+wire('M215.3 48V112',green,3)+t(215,136,'49.28',green));
    case 'total':return frame(132,repeat(4,i=>glow(53+84*i,18)+wire('M'+(53+i*84)+' 31L179 81',blue,2))+
      tag(97,82,166,'שטף כולל',green)+t(180,52,'…'));
    case 'below':return frame(122,bars([['49',596.55]],620,600)+t(180,91,'596.55 lx  <  600 lx',red));
    case 'ratio':return frame(214,hall+wire('M180 30V180',blue,2,dash)+t(105,112,'24 × 24')+t(255,112,'24 × 24'));
    case 'tiles':return frame(214,hall+cells+box(30,30,30,30,mint,green,1)+dot(45,45,green)+t(180,110,'10 × 5'));
    case 'half':return frame(177,box(51,18,130,130,pale,muted,0)+box(181,18,130,130,'white',muted,0)+
      wire('M51 8V158',ink,5)+dot(116,83,blue)+dot(246,83,blue)+trace('M51 83H116',green)+
      t(84,71,'?',green)+t(24,90,'קיר')+t(181,69,'4.8 m')+wire('M121 83H240',muted,1.6,dash)+t(181,170,'שני תאים סמוכים'));
    case 'dimensions':return frame(222,measuredPlan+grid(5,10,(x,y)=>dot(x+15,y+15,blue))+
      trace('M30 45H330',green)+wire('M45 30V180',green,2)+
      wire('M30 45H45M315 45H330M45 30V45M45 165V180',red,4)+
      t(186,214,'שני חצאים בקצות כל שורה',red));
    case 'height':return frame(251,top+trace('M91 25V180')+wire('M28 225H332')+t(122,107,'h',blue)+
      wire('M282 16V224M275 16H289M275 225H289')+t(309,107,'7 m')+
      wire('M242 180V225',green,3)+t(208,206,'1.5 m',green)+t(84,245,'רצפה')+t(169,169,'מישור החישוב'));
    case 'triangle':return frame(217,top+sides+reach+angle+dimension+lower+t(258,87,'tan α = l / h',green));
    case 'thousands':return frame(174,repeat(5,i=>repeat(5,j=>unit(12+j*33,14+i*28)))+
      t(269,49,'1,000 lm')+t(269,81,'× 25',blue)+t(269,113,'25,000 lm',green));
    case 'relative':return frame(110,tag(10,38,128,'315 cd/klm')+vec(150,55,209,55)+t(180,24,'× 25 klm')+tag(218,38,132,'7,875 cd',green));
    case 'absolute':return frame(146,tag(9,12,130,'315 cd/klm')+vec(153,29,210,29)+tag(220,12,132,'7,875 cd')+
      tag(9,91,130,'315 cd',green)+vec(153,108,210,108,green)+tag(220,91,132,'315 cd',green)+t(181,72,'אותה קריאה · שתי יחידות',muted));
    case 'ray':return frame(218,top+sides+reach+angle+dimension+lower+t(223,81,'Iα  (cd)',blue)+t(269,169,'Eₚ  (lx)',green));
    case 'single':case 'twin':return frame(227,top+sides+reach+angle+lower+glow(295,20)+
      t(53,40,'L₁',blue)+t(326,40,'L₂',view==='single'?muted:green)+t(67,113,'5.5 m')+
      (view==='twin'?trace('M295 24L193 180',green)+t(288,111,'E₂',green):t(276,109,'כבוי',muted))+
      t(182,110,'E₁',blue)+t(192,222,view==='twin'?'E₁ + E₂':'156.33 lx',green));
    case 'maintained':return frame(142,bars([['בתחילה',312.65],['בתחזוקה',265.75]],330)+t(180,127,'× 0.85',green));
    case 'loads':return frame(211,measuredPlan+grid(5,10,(x,y)=>dot(x+15,y+15,blue))+
      [158,202].map(x=>box(x-5,100,10,10,mint,green,2)).join('')+
      t(180,203,'50 + 2',green));
    case 'branch':return frame(182,branches(false));
    case 'paired':return frame(222,branches(true));
    case 'phase':return frame(155,wire('M38 27H325',blue)+wire('M38 127H325',muted)+
      t(20,34,'T',blue)+t(20,132,'N')+t(108,84,'230 V',blue)+wire('M212 27V127')+glow(212,80)+
      dot(212,27,blue)+dot(212,127,muted)+t(270,85,'200 W'));
    case 'nine':case 'eighteen':{
      const branch=view==='nine';
      return frame(167,t(23,84,'T')+wire('M41 78H140V28H193M140 78H193M140 78V128H193',muted)+
        trace(branch?'M140 28H194':'M41 78H140',green)+dot(140,78,green)+
        tag(194,11,144,'9 × 200 W',branch?green:blue)+tag(194,61,144,'8 × 200 W',blue)+
        tag(194,111,144,'1 × 200 W',blue)+t(79,branch?36:60,branch?'7.83 A':'15.65 A',green));
    }
    case 'rating':return frame(136,tag(23,12,131,'7.83 A',blue)+t(88,72,'זרם עבודה',blue)+
      tag(206,12,131,'?',green)+t(271,72,'דירוג המבטח',green)+wire('M180 15V86',muted,1.5,dash)+
      t(180,117,'בדיקת הציוד, המוליכים והקצר'));
    default:throw Error('Missing lighting view '+view);
  }
}

const shared={readCurve:['ג',1,'v0'],bothRays:['ג',0,'v1'],field:['ד',0,'v0']};
export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(shared[view]){
    const [letter,index,state]=shared[view];
    const figure=parts[letter].node.querySelectorAll('figure[data-study-view]')[index].cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView=state;
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  if(scans[view]) scene.innerHTML=scan(image,view,label);
  else{
    const bank=/^bank(\d)(\d)$/.exec(view);
    scene.innerHTML=bank?summerB26.get(chapter.id)[bank[1]].states[bank[2]].art:diagram(view,label);
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  if(!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const path=scene.querySelector('[data-trace]') || (view.startsWith('bank5') && scene.querySelector('svg > path:last-of-type'));
  if(path){
    const length=path.getTotalLength();
    path.animate([{strokeDasharray:length,strokeDashoffset:length},{strokeDasharray:length,strokeDashoffset:0}],{duration:1400,easing:'ease-out'});
  }else{
    scene.querySelector('rect[stroke="#bf6500"],:scope > svg circle:last-of-type')?.animate([{opacity:.25},{opacity:1},{opacity:.55},{opacity:1}],{duration:1450});
  }
}
