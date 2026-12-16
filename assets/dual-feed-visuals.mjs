import {summerA26} from './concepts-summer-a-2026.mjs?v=review26';
import {svg,t,wire,box,dot,arrow,ink,blue,green,red,muted,pale,mint,dash} from './concepts-summer-2026.mjs';

const trace=(d,c=blue,w=3,delay=0)=>wire(d,c,w,'class="en-line" pathLength="1" '+
  'style="animation-delay:'+delay+'ms;animation-duration:850ms"');
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const nodes='ABCDE', segments=['AB','BC','CD','DE'];

// Coordinates on the shared 1734 × 1674 page. Keep the original unmarked
// in the question dialog. The circuit and the magnified detail share its URL.
const circuit=[195,493,1405,203];
const branchX=[542,764,1059,1338];
const loads=[
  [414,695,212,107],[688,690,221,110],[959,705,279,111],[1263,700,239,110]
];
const mark=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+
  '" fill="#ffd05a" fill-opacity=".28" stroke="#b55f00" stroke-width="3" rx="6"/>';
function scan(view,label,image){
  const src='<image href="'+safe(image.getAttribute('src'))+'" width="'+image.getAttribute('width')+
    '" height="'+image.getAttribute('height')+'"/>';
  const crop=(area,marks='',style='')=>'<div class="nt-scan" style="'+style+'"><svg viewBox="'+area.join(' ')+
    '" role="img" aria-label="'+label+'">'+src+marks+'</svg></div>';
  const i='BCDE'.indexOf(view.slice(4));
  if(i>=0 && view.length===5){
    const [x,y,w,h]=loads[i];
    return crop(circuit,trace('M'+branchX[i]+' 577V649',blue,13)+mark(branchX[i]-19,560,39,33))+
      crop([x-10,y-3,w+20,h+6],mark(x,y,w,h),'width:61%;margin:.35rem auto 0');
  }
  const fromA=trace('M328 577H1338',blue,9);
  const switchMark=mark(1367,505,72,89);
  switch(view){
    case 'scanOpen':
      return crop(circuit,fromA+switchMark+mark(207,505,162,54))+
        crop([1255,1029,614,63],mark(1420,1037,288,49));
    case 'scanClosed':
      return crop(circuit,mark(207,505,162,54)+mark(1438,505,158,54)+switchMark+
        trace('M328 577H542',blue,9)+trace('M1455 577H1338',green,10))+
        crop([1206,1381,626,64],mark(1331,1389,376,49));
    case 'scanRoute':
      return crop([196,495,613,195],trace('M316 578H764',blue,7))+
        crop([481,1238,606,62],mark(528,1246,177,45));
    case 'scanUnits':
      return crop([889,266,560,109],mark(898,278,276,87)+mark(1181,297,262,53));
    case 'scanLimit':
      return crop([92,1114,706,61],mark(339,1121,311,47))+
        crop([995,1179,606,60],mark(1116,1186,68,42));
    default:throw Error('Unknown feeder scan '+view);
  }
}

const signed=n=>String(n).replace('-','−');
const complex=(re,im)=>signed(re)+(im<0?' − j':' + j')+Math.abs(im)+' A';
const vector=([x,y],[u,v],c,at=1,delay=0)=>{
  const length=Math.hypot(v-y,u-x);
  const angle=Math.atan2(v-y,u-x)*180/Math.PI;
  const tip=length*at;
  return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+
    trace('M0 0H'+length+'M'+(tip-8)+' -4L'+tip+' 0l-8 4',c,3,delay)+'</g>';
};

function phasor({name,re,im}){
  const y=im>0?146:26;
  const k=Math.min(150/Math.abs(re),105/Math.abs(im));
  const x=43+re*k,tip=y-im*k,c=im>0?green:blue;
  return wire('M43 13V159M26 '+y+'H216',muted,1.4)+
    wire('M43 '+tip+'H'+x+'V'+y,muted,1.4,dash)+
    t(21,im>0?22:153,im>0?'+j':'−j',muted)+t(209,y+(im>0?-9:20),'Re',muted)+
    vector([43,y],[x,tip],c)+dot(43,y)+
    t(282,59,'I('+name+')',c)+t(282,87,im>0?'זרם מקדים':'זרם מפגר',c)+
    t(282,113,im>0?'זווית חיובית':'זווית שלילית',muted);
}

// A single scale on both axes keeps the vector angle and the cancellation
// visible, including the near-opposition between the original current and −H.
function triangle({name,previous,add,old,h},subtract){
  const [a,b]=subtract?old:previous,[c,d]=subtract?h:add;
  const u=subtract?a-c:a+c,v=subtract?b-d:b+d;
  const left=Math.min(0,a,u),right=Math.max(0,a,u);
  const bottom=Math.min(0,b,v),top=Math.max(0,b,v);
  const k=Math.min(264/(right-left),107/(top-bottom));
  const x=180-(right+left)*k/2,y=80+(top+bottom)*k/2;
  const end=[x+u*k,y-v*k],join=[x+a*k,y-b*k];
  const keys=subtract?['לפני הסגירה','−H','אחרי הסגירה']:
    ['I('+segments[segments.indexOf(name)+1]+')','I('+name[1]+')','I('+name+')'];
  return wire('M20 '+y+'H330M'+x+' 14V151',muted,1.2,dash)+
    t(344,y+5,'Re',muted)+t(x-16,18,'Im',muted)+
    vector([x,y],join,blue,.84)+vector(join,end,red,.67,850)+vector([x,y],end,green,1,1700)+dot(x,y)+
    keys.map((s,i)=>{const color=[blue,red,green][i],center=60+i*120;
      return wire('M'+(center-14)+' 164h28',color,4)+t(center,186,s,color);
    }).join('');
}

function feeder(view,{name,value,re,im}){
  const i=segments.indexOf(name),xs=[24,97,170,243,316];
  const path=view==='path',both=view==='split';
  const color=both && re<0?green:blue;
  let art=wire('M24 50H316',muted,2);
  if(path)art+=wire('M'+xs[i]+' 50H316',green,4);
  art+=trace('M'+xs[i]+' 50H'+xs[i+1],color,6);
  if(both||path)art+=arrow((xs[i]+xs[i+1])/2,50,both&&re<0?180:0,color);
  for(const [j,x] of xs.entries()){
    const load=path && j>i?green:muted,active=j===i||j===i+1;
    if(j)art+=wire('M'+x+' 50V80',load,path&&j>i?3:1.8)+arrow(x,80,90,load);
    art+=dot(x,50,active?color:ink)+t(x,33,nodes[j],active?color:ink);
  }
  if(both){
    art+=wire('M7 50H24',blue,3)+wire('M316 50H351',green,3)+
      t(180,113,'I('+name+') = '+complex(re,im),color)+
      t(180,141,'כיוון ההספק הפעיל לפי הרכיב הממשי',muted);
  }else art+=t(180,116,name+'   ·   '+safe(value),color);
  return art;
}

function budget({limit,x,r,pct,da,dc}){
  const w=314*r/limit;
  const label=(volts,percent)=>volts+' V'+(percent==null?'':'   ·   '+percent+'%');
  return t(180,25,label(limit,pct))+box(23,44,w,35,pale,blue,1)+box(23+w,44,314*x/limit,35,mint,green,1)+
    t(23+w/2,67,label(r,da),blue)+
    wire('M'+(23+w+157*x/limit)+' 85V112H267',green,2)+t(180,118,label(x,dc),green);
}

function section({name,area,standard}){
  // All sections use the same area scale. The dashed interior is the computed
  // area before selecting the next standard size.
  const radius=f=>6*Math.sqrt(f);
  const disk=(x,f,c,fill)=>'<circle cx="'+x+'" cy="84" r="'+radius(f)+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>';
  const at=standard?85:180;
  let art=t(at,21,name+' · חתך מחושב',blue)+disk(at,area,blue,pale)+t(at,150,area+' mm²',blue);
  if(standard)art+=vector([150,84],[209,84],ink)+t(275,21,'חתך תקני',green)+disk(275,standard,green,mint)+
    '<circle cx="275" cy="84" r="'+radius(area)+'" fill="none" stroke="'+blue+'" '+dash+'/>'+t(275,150,standard+' mm²',green);
  return art;
}

function profile({index,values}){
  const k=96/Math.max(...values),points=values.map((v,i)=>[32+i*74,48+k*v]);
  let art=wire('M32 48H328',muted,1.4,dash);
  for(const [i,[x,y]] of points.entries()){
    art+=t(x,22,nodes[i],i===index?green:muted);
    if(i>index)continue;
    if(i){
      const leg='M'+points[i-1].join(' ')+'L'+x+' '+y;
      art+=i===index?trace(leg,green):wire(leg,blue,3);
    }
    art+=dot(x,y,i===index?green:blue)+t(x,y+23,signed(values[i]),i===index?green:ink);
  }
  return art+t(180,199,'מפל מצטבר בוולט מנקודת ההזנה השמאלית',muted);
}

export function visualMarkup({view,label,data},image,chapter){
  const title=safe(label);
  if(view.startsWith('scan'))return scan(view,title,image);
  const bank=/^bank(\d)(\d)$/.exec(view);
  if(bank)return summerA26.get(chapter.id)[bank[1]].states[bank[2]].art;
  const frame=(h,art)=>svg(h,title,art);
  switch(view){
    case 'phasor':return frame(171,phasor(data));
    case 'sum':case 'subtract':return frame(199,triangle(data,view==='subtract'));
    case 'path':case 'segment':case 'split':return frame(view==='split'?155:131,feeder(view,data));
    case 'budget':return frame(135,budget(data));
    case 'section':return frame(165,section(data));
    case 'drop':return frame(213,profile(data));
    default:throw Error('Unknown feeder view '+view);
  }
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view==='toggleOpen'||view==='toggleClosed'){
    const figure=parts.ד.node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView=view==='toggleOpen'?'v0':'v1';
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
