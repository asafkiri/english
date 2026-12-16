import {summerA26} from './concepts-summer-a-2026.mjs?v=review26';
import {svg,t,wire,box,dot,arrow,ink,blue,green,red,muted,pale,mint,dash} from './concepts-summer-2026.mjs';

const trace=(d,c=blue,w=3,delay=0)=>wire(d,c,w,'class="en-line" pathLength="1" '+
  'style="animation-delay:'+delay+'ms;animation-duration:800ms"');
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const rounded=(x,n=3)=>Number(x.toFixed(n));

// Page coordinates, 1738 × 1740. Each detail is a window on the same
// unmodified scan as the exam. Read the requested fault location in part א.
const highlight=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
  '" rx="6" stroke="#ad5800" stroke-width="3" fill="#ffcf49" fill-opacity=".26"/>';
const boards={
  A:{bar:'M607 1357V1569',area:[451,1344,310,283],switches:[[495,1461],[617,1356],[617,1438],[617,1480],[617,1521]]},
  B:{bar:'M1038 1357V1563',area:[872,1337,313,286],switches:[[920,1350],[1051,1369],[1051,1429],[1051,1470]]},
  C:{bar:'M1491 1303V1554',area:[1320,1292,369,324],switches:[[1372,1356],[1503,1333],[1503,1376],[1503,1418]]}
};
function scan(view,title,image){
  const src='<image href="'+safe(image.getAttribute('src'))+'" width="'+image.getAttribute('width')+
    '" height="'+image.getAttribute('height')+'"/>';
  const crop=(area,marks='',width=100)=>'<div class="nt-scan" style="width:'+width+
    '%;margin-inline:auto"><svg viewBox="'+area.join(' ')+'" role="img" aria-label="'+title+'">'+src+marks+'</svg></div>';
  const board=boards[view.slice(4)];
  if(board){
    const {bar,area,switches}=board;
    return crop(area,trace(bar,blue,5)+
      switches.map(([u,v])=>highlight(u,v+2,92,39)).join(''),69);
  }
  switch(view){
    case 'scanFault':
      return crop([285,1283,1405,344],trace('M471 1491H607V1386L1038 1380V1397L1491 1386',blue,11)+
        trace('M1491 1301V1554',red,13,700)+highlight(1454,1566,76,55))+
        crop([1148,624,316,66],highlight(1160,633,111,46),66);
    case 'scanSource':
      return crop([1209,96,408,69],highlight(1228,106,96,49),75)+
        crop([744,288,688,98],highlight(765,302,231,55)+highlight(1258,296,171,80));
    case 'scanMetal':
      return crop([411,203,276,105],highlight(416,211,266,87),52)+
        crop([1084,219,261,73],highlight(1089,228,251,54),50);
    case 'scanAB':
      return crop([414,1223,693,182],highlight(447,1233,253,50)+highlight(526,1291,94,45)+
        trace('M607 1386L1038 1380',blue,6));
    case 'scanBC':
      return crop([897,1218,630,221],highlight(923,1233,173,50)+highlight(953,1291,93,45)+
        trace('M1038 1397L1491 1386',blue,6));
    case 'scanLimit':
      return crop([691,685,783,68],highlight(697,694,97,51))+
        crop([973,752,511,68],highlight(978,760,494,50),80);
    case 'scanBars':
      return crop([141,811,538,67],highlight(552,820,122,49)+highlight(153,820,389,49))+
        crop([377,875,625,68],highlight(383,883,122,51)+highlight(884,883,113,51));
    case 'scanStress':
      return crop([843,1001,641,95],highlight(851,1010,239,77));
    default: throw Error('Unknown fault scan '+view);
  }
}

// The source voltage lies on the real axis. SVG y increases downward.
function phasor({name,deg,label}){
  const a=deg*Math.PI/180,y=deg<0?37:130;
  const end=r=>[53+r*Math.cos(a),y-r*Math.sin(a)].join(' ');
  return wire('M22 '+y+'H191M53 17V150',muted,1.5)+
    t(50,13,'Im',muted)+t(190,y+(deg<0?21:-10),'Re',muted)+
    wire('M53 '+y+'h108',muted,2)+arrow(161,y,0,muted)+t(139,y-10,'U',muted)+
    wire('M87 '+y+'A34 34 0 0 '+(deg<0?1:0)+' '+end(34),red,2)+
    t(Math.abs(deg)<60?157:120,y+(deg<0?40:-35),deg+'°',red)+
    trace('M53 '+y+'L'+end(94))+arrow(53+94*Math.cos(a),y-94*Math.sin(a),-deg,blue)+
    dot(53,y)+box(211,43,137,77,pale)+t(279,73,safe(name),blue)+t(279,99,safe(label),ink);
}
const vector=([x,y],[u,v],c,delay)=>trace('M'+x+' '+y+'L'+u+' '+v,c,3,delay)+
  arrow(u,v,Math.atan2(v-y,u-x)*180/Math.PI,c);
function add({name,start,extra}){
  // Use one scale for both components so the impedance angle is preserved.
  const prev=name==='B'?'A':'B',total=start.map((v,i)=>v+extra[i]);
  const k=Math.min(143/total[0],127/total[1]);
  const point=([r,x])=>[31+k*r,153-k*x];
  const from=[31,153],joint=point(start),end=point(total);
  const legend=[['Z('+prev+')',start,blue],['Z'+prev+name,extra,green],['Z('+name+')',total,red]];
  return wire('M31 15V153H189',muted,1.5)+t(16,22,'jX',muted)+t(189,173,'R',muted)+
    wire('M31 '+end[1]+'H'+end[0]+'V153',muted,1.2,dash)+
    vector(from,joint,blue,0)+vector(joint,end,green,480)+
    trace('M31 153L'+end.join(' '),red,2.8,1050)+dot(...end,red)+dot(...from)+
    t(102,176,'mΩ',muted)+legend.map(([label,[r,x],color],i)=>
      t(277,23+i*58,label,color)+t(277,45+i*58,rounded(r)+' + j'+rounded(x),color)).join('');
}
function parallel({component,one,pair}){
  const single=rounded(Number(one),5);
  const equal=single/2===pair?' = ':' ≈ ';
  const line=(y,c)=>wire('M23 '+y+'H53M148 '+y+'H178',c,2.6)+
    box(53,y-14,95,28,'white',c,5)+t(101,y+6,single,c)+dot(23,y,c)+dot(178,y,c);
  return t(100,24,'שני כבלים')+t(284,24,'שקול')+
    wire('M23 40V130M178 40V130',blue,3)+line(57,blue)+line(113,blue)+
    t(201,90,'=',muted)+wire('M222 85H346',green,3)+
    box(238,68,92,34,mint,green)+t(284,91,pair,green)+
    t(180,157,component+' = '+single+' / 2'+equal+pair+' mΩ',ink);
}
function split({total,each}){
  return wire('M23 41V134M185 41V134M338 41V134',ink,3)+
    t(23,26,'A')+t(185,26,'B')+t(338,26,'C')+
    [62,121].map(y=>trace('M23 '+y+'H185',blue,3)+arrow(150,y,0,blue)+
      t(104,y-11,each+' kA',blue)+dot(23,y)+dot(185,y)).join('')+
    trace('M185 91H338',green,3,680)+arrow(308,91,0,green)+
    dot(185,91)+dot(338,91,red)+t(261,79,total+' kA',green)+
    t(180,157,each+' + '+each+' = '+total+' kA');
}

function compare({name,nominal,maximum,limit,ceiling=maximum}){
  const scale=165/Math.max(ceiling,maximum,limit),cut=95+scale*limit;
  const pass=maximum<limit;
  return t(47,23,name,ink)+t(cut,23,limit+' kA',red)+
    [[nominal,'במתח נקוב',blue,pale],[maximum,'במתח מרבי',pass?green:red,pass?mint:'#fce4de']]
      .map(([value,label,c,fill],i)=>{
        const y=38+43*i;
        return t(47,y+18,label,muted)+box(95,y,scale*value,24,fill,c,2)+t(310,y+18,value+' kA',c);
      }).join('')+
    wire('M'+cut+' 31V114',red,2,dash)+
    t(180,140,pass?'כושר ההפסקה מספיק':'כושר ההפסקה נמוך מהנדרש',pass?green:red);
}
function ratio({ratio,lower,upper,left,right,k,stage}){
  const x=66+237*(ratio-lower)/(upper-lower);
  const y=44+73*(ratio-lower)/(upper-lower);
  const full=stage==='interpolate';
  return t(30,22,'Ksh',muted)+t(338,168,'R/X',muted)+
    wire('M66 21V147H334',muted,1.5)+
    wire('M66 117H303V147',muted,1.3,dash)+
    trace('M66 44L303 117',blue,2.8)+dot(66,44,blue)+dot(303,117,blue)+
    t(32,49,left,blue)+t(329,116,right,blue)+t(66,169,lower,blue)+t(303,169,upper,blue)+
    t(x,23,ratio,red)+wire('M'+x+' 31V147',red,1.8,dash)+
    (full?trace('M'+x+' '+y+'H66',green,2.6,640)+dot(x,y,green)+
      t(136,y-10,k,green)+dot(66,y,green):'');
}
function peak({rms,k,peak}){
  const values=[rms,rms*Math.SQRT2,peak];
  const labels=['יעיל','שיא סינוסי','שיא ההלם'];
  const colors=[blue,green,red],width=87;
  // The second rise is small. Keep the same linear scale on all columns.
  return values.map((v,i)=>{
    const h=95*v/peak,x=38+i*100,c=colors[i];
    return box(x,138-h,width,h,[pale,mint,'#fce4de'][i],c,2)+
      t(x+width/2,128-h,rounded(v,i===0?4:2)+' kA',c)+t(x+width/2,163,labels[i],c);
  }).join('')+wire('M23 138H337',muted,1.6)+
    t(130,192,'× √2',green)+t(230,192,'× '+k,red)+
    arrow(97,187,0,green)+arrow(192,187,0,red);
}
function force({l,d,force}){
  const span=232,gap=span*d/l,top=87-gap/2,bottom=87+gap/2;
  const bar=y=>wire('M14 '+y+'H281','#bf7134',9)+wire('M16 '+y+'H293',ink,1.2,dash);
  return t(147,19,'l = '+l+' cm')+wire('M31 48V29H263V48',muted,1.5)+
    arrow(38,29,180,muted)+arrow(256,29,0,muted)+
    [31,263].map(x=>box(x-8,top-16,16,gap+32,pale,blue,2)).join('')+
    bar(top)+bar(bottom)+wire('M287 '+top+'V'+bottom,muted,1.6)+
    arrow(287,top+6,-90,muted)+arrow(287,bottom-6,90,muted)+
    t(323,80,'d',muted)+t(323,102,d+' cm',muted)+
    [79,147,215].map(x=>vector([x,top-5],[x,top-23],red,350)+
      vector([x,bottom+5],[x,bottom+23],red,350)).join('')+
    t(147,164,'F = '+force+' kgf',red);
}
function stress({actual,limit}){
  const span=294,ratio=actual/limit,c=ratio<=1?green:red;
  return t(83,23,'מאמץ מחושב',c)+t(269,23,'מאמץ מותר',muted)+
    t(83,47,actual+' kgf/cm²',c)+t(269,47,limit+' kgf/cm²',muted)+
    box(33,65,span,24,'#edf1f6',muted,2)+
    box(33,65,span*ratio,24,ratio<=1?mint:'#fce4de',c,2)+
    wire('M327 59V95',red,2.5)+t(180,121,rounded(100*ratio,1)+'% מהמותר',c);
}

export function visualMarkup({view,label,data},image,chapter){
  const title=safe(label);
  if(view.startsWith('scan'))return scan(view,title,image);
  const bank=/^bank(\d)(\d)$/.exec(view);
  if(bank)return summerA26.get(chapter.id)[bank[1]].states[bank[2]].art;
  const frame=(height,art)=>svg(height,title,art);
  switch(view){
    case 'phasor':return frame(166,phasor(data));
    case 'add':return frame(188,add(data));
    case 'parallel':return frame(171,parallel(data));
    case 'split':return frame(171,split(data));
    case 'compare':return frame(154,compare(data));
    case 'ratio':return frame(187,ratio(data));
    case 'peak':return frame(204,peak(data));
    case 'force':return frame(177,force(data));
    case 'stress':return frame(134,stress(data));
    default:throw Error('Unknown fault view '+view);
  }
}

const toggles={toggleA:['ב','v0'],toggleB:['ב','v1'],toggleC:['ב','v2'],
  toggleCross:['ג','v0'],toggleLength:['ג','v1']};
export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(toggles[view]){
    const [part,state]=toggles[view];
    const figure=parts[part].node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView=state;
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  scene.innerHTML=visualMarkup(row,image,chapter);
  if(view.startsWith('scan'))return;
  const drawing=scene.querySelector('svg');
  drawing.classList.add('en-drawing');
  drawing.style.background='white';
  drawing.style.borderRadius='10px';
}
