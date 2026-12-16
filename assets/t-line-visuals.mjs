import {summerA26} from './concepts-summer-a-2026.mjs?v=tline1';
import {svg,t,wire,box,dot,arrow,ink,blue,green,red,muted,pale,mint,dash} from './concepts-summer-2026.mjs';

const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const round=(v,n=2)=>Number(Number(v).toFixed(n));
const radians=deg=>deg*Math.PI/180;
const trace=(d,c,width=3,delay=0)=>wire(d,c,width,'class="en-line" pathLength="1" '+
  'style="animation-delay:'+delay+'ms;animation-duration:750ms"');

// Windows on the original 1770 × 1015 scan. Break long lines at word
// boundaries so the highlighted part of each instruction remains legible.
const scans={
  scanTask:[
    [[818,670,869,57],[1151,675,350,46]],
    [[185,670,632,57],[193,675,373,46]]
  ],
  scanDemand:[
    [[20,102,781,65],[308,109,141,49]],
    [[1413,163,335,66],[1660,171,81,51],[1421,171,120,51]]
  ],
  scanLength:[[[1094,160,319,71],[1099,171,123,51]]],
  scanMaterial:[
    [[922,318,825,103],[934,325,273,88]],
    [[1220,416,527,62],[1231,421,168,50]]
  ],
  scanX:[[[1210,485,540,69],[1218,493,209,52]]],
  scanC:[[[1224,564,526,67],[1236,572,217,51]]],
  scanExact:[
    [[886,732,802,59],[889,736,448,50]],
    [[176,732,710,59],[183,737,417,49]]
  ],
  scanOrigin:[
    [[900,794,788,59],[902,799,481,46]],
    [[432,794,469,59],[441,799,266,46]],
    [[1031,862,493,66],[1058,870,362,50]]
  ],
  scanPower:[
    [[1092,932,596,61],[1094,937,255,50]],
    [[660,932,433,61],[666,937,216,50]]
  ]
};
function scan(view,title,image){
  const src='<image href="'+safe(image.getAttribute('src'))+'" width="'+image.getAttribute('width')+
    '" height="'+image.getAttribute('height')+'"/>';
  return scans[view].map(([area,...marks])=>{
    const width=Math.min(100,Math.round(area[2]/6.7));
    const patches=marks.map(([x,y,w,h])=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
      '" rx="6" stroke="#ad5800" stroke-width="3" fill="#ffcf49" fill-opacity=".26"/>').join('');
    return '<div class="nt-scan" style="width:'+width+'%;margin-inline:auto;padding:3px 5px"><svg viewBox="'+area.join(' ')+
      '" role="img" aria-label="'+title+'">'+src+patches+'</svg></div>';
  }).join('');
}

// Point coordinates in the complex plane have positive imaginary values
// upwards. Both axes use the same scale, including inside magnified details.
const shift=([x,y],[re,im],k=1)=>[x+k*re,y-k*im];
const polar=(point,length,deg)=>shift(point,[Math.cos(radians(deg)),Math.sin(radians(deg))],length);
const vector=([x,y],[u,v],color,delay=0,width=3)=>{
  const angle=Math.atan2(v-y,u-x)*180/Math.PI;
  const size=Math.min(1,Math.hypot(v-y,u-x)/28);
  return trace('M'+x+' '+y+'L'+u+' '+v,color,width,delay)+
    '<path transform="translate('+u+' '+v+') rotate('+angle+') scale('+size+')" d="M-12 -5L1 0L-12 5Z" fill="'+color+'"/>';
};
function arc(center,radius,from,to,c){
  const start=polar(center,radius,from),end=polar(center,radius,to);
  return wire('M'+start.join(' ')+'A'+radius+' '+radius+' 0 0 '+(from>to?1:0)+' '+end.join(' '),c,2);
}
const bankArt=(chapter,i,j)=>summerA26.get(chapter.id)[i].states[j].art;

function series({stage,r,x,c,y},chapter,title){
  if(stage==='c'||stage==='y'){
    // The shared model already contains the neutral, nodes and full capacitor.
    const cap=stage==='c';
    const label=cap?'C = '+c+' µF':'Y = j'+Number(y).toFixed(8)+' S';
    return bankArt(chapter,0,1).replace(/aria-label="[^"]*"/,'aria-label="'+title+'"')
      .replace(/>C = [^<]+</,'>'+label+'<')
      .replace('</svg>',box(151,98,57,35,'none',green,5)+
        (cap?'':trace('M180 72V91',green)+arrow(180,91,90,green)+t(217,100,'Ic',green))+'</svg>');
  }
  const split=stage==='split',resistive=stage==='r';
  const z=split?round(r/2,3)+' + j'+round(x/2,3):resistive?round(r,3)+' Ω':round(r,3)+' + j'+round(x,3)+' Ω';
  const nodes=t(22,24,'s',muted)+t(338,24,'r',muted)+wire('M22 60H338')+dot(22,60)+dot(338,60);
  const part=(mid,width)=>box(mid-width/2,41,width,38,pale,blue)+t(mid,66,z,blue);
  return svg(135,title,nodes+(split?part(100,132)+part(260,132)+dot(180,60)+t(180,24,'m',green)+
    t(100,109,'Z / 2  (Ω)',blue)+t(260,109,'Z / 2  (Ω)',blue):
    part(180,185)+trace('M22 88V98H338V88',green,1.8)+t(180,122,resistive?'R':'Z = R + jX',green)));
}

function phasor({name,mag,deg,unit,ref,refDeg=0,refMag=mag}){
  const same=ref===name&&deg===refDeg;
  const pair=name==='Is'&&ref==='Vs'||name==='Ir'&&ref==='Vr';
  const digits=pair&&name==='Is'?4:2;
  const angle=a=>a===0?'0°':Number(a).toFixed(digits)+'°';
  // Voltages share one scale. Current angles are compared with the voltage
  // reference, but their lengths are in different physical units.
  const scale=141/Math.max(mag,refMag);
  const length=unit==='V'?mag*scale:111,reference=unit==='V'?refMag*scale:141;
  const dy=length*Math.sin(radians(deg)),refDy=reference*Math.sin(radians(refDeg));
  const origin=[49,87+(Math.max(0,dy,refDy)+Math.min(0,dy,refDy))/2];
  const base=polar(origin,reference,refDeg),end=polar(origin,length,deg);
  return wire('M17 '+origin[1]+'H201M49 16V157',muted,1.5,dash)+
    (same?vector(origin,base,green):vector(origin,base,blue,0,2.5)+vector(origin,end,green,350))+
    dot(...origin)+arc(origin,50,refDeg,deg,red)+
    t(276,32,same?'כיוון הייחוס':safe(ref)+'   ∠ '+angle(refDeg),blue)+box(207,52,139,73,mint)+
    t(276,79,safe(name)+'   ∠ '+angle(deg),green)+t(276,107,round(mag)+' '+safe(unit),green)+
    t(276,151,pair?'φ'+name[1]+' = '+angle(refDeg-deg):'Δθ = '+angle(deg-refDeg),red);
}

// The top strip always uses one physical scale for the full line. The inset
// below starts at the previous voltage tip, so even a small change is legible.
function voltagePath(start,steps,label,unit,count,result){
  const points=[start];
  for(const {v} of steps)points.push(v.map((n,i)=>n+points.at(-1)[i]));
  const origin=[20,69],k=307/points.at(-1)[0];
  const positions=points.map(z=>shift(origin,z,k));
  const precision=unit==='kV'?3:2;
  let art=wire('M12 69H343M20 23V79',muted,1.4,dash)+t(20,93,'0',muted)+
    vector(origin,positions[0],blue)+dot(...origin)+t(142,93,label,blue);
  if(!count){
    const shown=round(start[0],precision)+(start[1]?' + j'+round(start[1],precision):'');
    return art+t(157,33,shown+' '+safe(unit),blue);
  }
  const end=positions[count];
  for(let i=0;i<count;i++)art+=vector(positions[i],positions[i+1],steps[i].c,i*450,2.5);
  if(result)art+=vector(origin,end,red,700,2.5)+t(162,28,steps[count-1].to,red);
  art+=box(positions[0][0]-9,end[1]-11,end[0]-positions[0][0]+18,positions[0][1]-end[1]+22,
    'none',muted,3)+wire('M16 105H344','#ccd9e6',1.4);
  const offset=points.at(-1).map((v,i)=>v-start[i]);
  const zoom=Math.min(137/offset[0],70/offset[1]);
  let point=[37,194];
  art+=t(40,216,label,blue)+dot(...point,blue)+t(277,128,'תקריב הקצה',muted);
  for(let i=0;i<count;i++){
    const {v,name,to,c}=steps[i],tip=shift(point,v,zoom);
    art+=vector(point,tip,c,i*450)+t(tip[0]-25,tip[1]-4,to,c)+
      t(271,151+35*i,name+'  ('+safe(unit)+')',c)+
      t(271,168+35*i,v[0].toFixed(precision)+' + j'+v[1].toFixed(precision),c);
    point=tip;
  }
  return art;
}
function add(title,{name,start,extra,stage,unit}){
  const show=stage!=='base',sum=stage==='sum';
  if(name!=='Is'){
    const right=name==='Vm',base=right?'Vr':'Vm';
    const step={v:extra,to:name,name:right?'ΔVr':'ΔVs',c:green};
    return svg(show?225:102,title,voltagePath(start,[step],base,unit,show?1:0,sum));
  }
  const O=[25,29],scale=Math.min(185/start[0],133/Math.abs(start[1]));
  const R=shift(O,start,scale),S=shift(R,extra,scale);
  let art=wire('M12 29H219M25 15V183',muted,1.4,dash)+dot(...O)+
    vector(O,R,blue)+t(94,112,'Ir',blue)+t(159,20,'Re',muted);
  if(show){
    // Ic is almost vertical. Expose its small negative real part in the inset.
    const startTip=[290,156],endTip=shift(startTip,extra,90/Math.abs(extra[1]));
    art+=vector(R,S,green,380,2)+box(R[0]-12,S[1]-10,22,R[1]-S[1]+20,'none',muted,3)+
      wire('M242 12V186','#ccd9e6',1.4)+t(301,25,'תקריב',muted)+
      wire('M290 50V164',muted,1.2,dash)+vector(startTip,endTip,green,380)+
      dot(...startTip,blue)+t(320,111,'Ic',green)+t(290,181,'Ir',blue);
    if(sum)art+=vector(O,S,red,880,2.2)+t(162,89,'Is',red)+dot(...endTip,red)+t(289,49,'Is',red);
  }
  return svg(195,title,art);
}
function diagram(title,{r,right,left,stage}){
  const n={r:0,right:1,left:2,sum:2}[stage];
  const steps=[{v:right,name:'ΔUr',to:'Um',c:green},{v:left,name:'ΔUs',to:'Us',c:ink}];
  return svg(n?225:102,title,voltagePath([r,0],steps,'Ur','kV',n,stage==='sum'));
}

function turn({stage,deg,ratio=1}){
  const line=stage==='line',phase=stage==='phase',u=phase?'V':'U',angle=line?30:0;
  const origin=[26,124],angle2=angle+deg;
  // One scale per stage keeps the sending/receiving ratio and the angular
  // separation intact when the reference rotates.
  const length=170/Math.max(1,ratio);
  return wire('M16 124H205',muted,1.3,dash)+
    (phase?'':wire('M26 124L'+polar(origin,166,line?0:30).join(' '),muted,1.7,dash)+
      arc(origin,66,0,30,muted)+t(76,62,line?'+30°':'−30°',muted))+
    vector(origin,polar(origin,length,angle),blue)+vector(origin,polar(origin,length*ratio,angle2),green,350)+
    dot(...origin)+t(277,24,'זוויות המתח',muted)+
    t(277,54,u+'r   ∠ '+angle+'°',blue)+t(277,79,u+'s   ∠ '+round(angle2)+'°',green)+
    box(218,98,119,38,pale)+t(278,123,'Δφ = '+round(deg)+'°',ink)+
    t(181,158,phase?'ייחוס למתח המופע בעומס':line?'מעבר למתח קווי':'ייחוס למתח הקווי בעומס',ink);
}

function triangle({p,q,s,stage}){
  const start=[24,157],k=Math.min(184/p,121/q),foot=shift(start,[p,0],k),tip=shift(foot,[0,q],k);
  return wire('M24 16V157H222',muted,1.5,dash)+
    vector(start,foot,blue)+dot(...start)+t((foot[0]+24)/2,181,'P = '+round(p,3)+' MW',blue)+
    (stage==='p'?'':vector(foot,tip,green,300)+wire('M'+foot.join(' ')+'h-11v-11h11',muted,1.4)+
      t(284,73,'Q',green)+t(284,96,round(q,3)+' MVAr',green))+
    (stage==='s'?vector(start,tip,red,640)+t(87,37,'|S|',red)+t(87,59,Number(s).toFixed(2)+' MVA',red):'');
}
function loss({source,load,loss}){
  const length=300*load/source,end=30+length;
  return t(180,22,'ההספק הפעיל במקור',ink)+t(180,45,round(source,3)+' MW',ink)+
    box(30,57,length,33,mint,green,1)+box(end,57,330-end,33,'#ffece7',red,1)+
    wire('M114 91V109',green,2)+wire('M'+((end+330)/2)+' 91V108H267',red,2)+
    t(114,132,'לעומס',green)+t(114,154,round(load,3)+' MW',green)+
    t(267,132,'הפסדים בקו',red)+t(267,154,round(loss,3)+' MW',red);
}
function compare({load,lag,lead}){
  const k=164/Math.max(lag,lead,load),cut=91+load*k;
  return t(cut,25,load+' kV',muted)+
    [[lag,'השראי',blue,pale],[lead,'קיבולי',green,mint]].map(([v,label,c,fill],i)=>{
      const y=45+i*46;
      return t(45,y+18,label,c)+box(91,y,v*k,24,fill,c,2)+t(305,y+18,round(v)+' kV',c);
    }).join('')+wire('M'+cut+' 31V126',ink,2,dash)+t(180,148,'הקו המקווקו מסמן את מתח העומס',muted);
}

export function visualMarkup({view,label,data},image,chapter){
  const title=safe(label);
  if(view.startsWith('scan'))return scan(view,title,image);
  const bank=/^bank(\d)(\d)$/.exec(view);
  if(bank)return bankArt(chapter,bank[1],bank[2]);
  switch(view){
    case 'series':return series(data,chapter,title);
    case 'phasor':return svg(174,title,phasor(data));
    case 'add':return add(title,data);
    case 'diagram':return diagram(title,data);
    case 'turn':return svg(172,title,turn(data));
    case 'triangle':return svg(194,title,triangle(data));
    case 'loss':return svg(168,title,loss(data));
    case 'compare':return svg(163,title,compare(data));
    default:throw Error('Unknown T model view '+view);
  }
}
const toggles={toggleRight:['א','v0'],toggleCap:['א','v1'],toggleLeft:['א','v2'],
  toggleWhole:['ג','v0'],toggleZoom:['ג','v1']};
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
