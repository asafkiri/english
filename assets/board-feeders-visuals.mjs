import {summerB26} from './concepts-summer-b-2026.mjs?v=knapp6';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,vec,arrow,bars} from './concepts-summer-2026.mjs';

const trace=(d,c=blue,w=3)=>wire(d,c,w,'class="en-line" pathLength="1"');
const center=(y,s,c=ink)=>t(180,y,s,c);
const draw=(h,label,body)=>svg(h,label,body).replace('<svg ','<svg class="en-drawing" style="background:white;border-radius:10px" ');
const grid=(rows,active,col=0,y=8)=>{
  const width=342/rows[0].length;
  return rows.map((row,i)=>row.map((s,j)=>{
    const hit=i===active&&j===col;
    return box(9+j*width,y+i*33,width-2,31,hit?green:i===0?pale:i===active?mint:'#f1f4f7','none',4)+
      t(8+width*(j+.5),y+i*33+21,s,hit?'white':i===0?blue:ink);
  }).join('')).join('');
};

// View boxes point into the single 1088 × 1562 original. No retyped exam page.
export const crops={
  scanSupply:[[[401,42,679,83],[786,47,112,38],[564,47,110,38]]],
  scanUnits:[[[384,121,696,146],[718,126,95,39],[717,174,97,39],[717,222,97,39]]],
  scanA:[[[384,121,696,53],[926,129,69,39],[806,129,117,39]]],
  scanC:[[[384,218,696,51],[718,223,95,39],[927,223,69,39]]],
  scanB:[[[384,171,696,49],[927,176,69,39],[808,176,114,39],[720,176,85,39]]],
  scanRating:[[[18,510,1028,82],[43,519,339,35]],[[453,934,405,113]],[[591,1235,405,194],[748,1274,98,38],[748,1312,98,38],[748,1388,98,39]]],
  scanCable:[[[347,266,731,122],[541,283,71,39],[970,344,42,36]],[[420,388,657,91],[486,393,388,36],[431,435,76,38]]],
  scanDrop:[[[6,631,1035,112],[291,671,183,35]],[[382,122,696,146],[401,127,71,137]]],
  scanRX:[[[349,266,730,67],[367,275,168,55]],[[654,327,422,60],[671,332,170,50]]],
  scanTarget:[[[253,741,786,82],[292,784,60,35]]],
  scanSteps:[[[7,820,924,43],[373,824,309,33]]],
  scanChoices:[[[127,932,325,161],[224,1011,101,39],[224,1050,101,39]]],
  scanBranch:[[[40,860,890,70],[419,863,77,37]]],
  scan63:[[[454,935,412,268],[743,1123,102,39]]]
};
function scan(image,view,label){
  const mark=([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd05a" fill-opacity=".26" stroke="#bf6500" stroke-width="3" rx="5"/>`;
  return crops[view].map(([crop,...marks])=>`<div class="nt-scan"><svg viewBox="${crop.join(' ')}" role="img" aria-label="${label}">
    <image href="${image.getAttribute('src')}" width="${image.getAttribute('width')}" height="${image.getAttribute('height')}"/>
    ${marks.map(mark).join('')}</svg></div>`).join('');
}

function network(view,label,{boards}){
  const middle=view==='central',route=view.startsWith('route'),end=view==='endA';
  const all=middle||view==='feeders'||view==='compare';
  const hi=view.at(-1);
  const x=middle?145:180;
  const top=tag(x-61,10,122,middle?'P + jQ′':'22 / 0.4 kV')+
    trace(`M${x} 45V85`,ink)+arrow(x,63,90,ink)+t(x-42,72,'שנאי')+
    wire('M55 85H305',ink,5)+t(x+54,75,'ראשי',ink);
  const feed=boards.map((b,i)=>{
    const pos=60+i*120,active=all||b.name===hi;
    const c=!active?muted:all?blue:green;
    const pair=(route||view==='compare'||end||middle)&&b.count===2;
    const link=pair?`M${pos} 85v13h-11v52h11v9m0 -61h11v52h-11`:`M${pos} 85V159`;
    const info=route||view==='compare'?b.length+' m':view==='feeders'?'400 V':end?(active?b.u+' V':'? V'):view.startsWith('flow')&&!active?'':b.ib+' A';
    return dot(pos,85)+(!active?wire(link,c,1.5,dash):trace(link,c,3))+
      tag(pos-42,158,84,b.name,c)+t(pos,214,info,c)+
      (pair?arrow(pos-11,129,90,c)+arrow(pos+11,129,90,c):arrow(pos,129,90,c));
  }).join('');
  const bank=tag(256,10,83,'Qc',green)+trace('M297 45V85',green)+arrow(297,63,90,green)+dot(297,85);
  return draw(229,label,top+feed+(middle?bank:''));
}
function tray(n,capacitors=false){
  const names=['A','B','C₁','C₂','+'];
  return wire('M30 34V80H330V34',muted,4)+Array.from({length:n},(_,i)=>{
    const x=180+54*(i-(n-1)/2);
    return `<circle cx="${x}" cy="52" r="27" fill="${capacitors?mint:i===0?mint:i===4?'#fff2e5':pale}" stroke="${capacitors?green:i===0?green:i===4?red:blue}" stroke-width="2"/>`+
      t(x,58,capacitors?'30':n===3&&i===2?'C':names[i]);
  }).join('');
}
const factors=[.79,.75,.73];
export function trayExample(data){
  const {rating,selected:[,iz]}=data.boards[0];
  return factors.map((c,i)=>({count:i+3,c,iz,capacity:(iz*c).toFixed(2),rating,enough:iz*c>=rating}));
}
function tryTray(scene,data){
  const states=trayExample(data);
  scene.innerHTML=`<div data-tray></div><div class="en-choice" dir="ltr" role="group" aria-label="מספר כבלים על המגש">
    ${states.map(s=>`<button type="button" aria-label="${s.count} כבלים" style="flex:1;min-width:0;min-height:44px">${s.count}</button>`).join('')}
    </div><p role="status" style="margin:.55rem 0 0;text-align:center;font-weight:600"></p>`;
  const buttons=[...scene.querySelectorAll('button')];
  function choose(index){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(index===j)));
    const {count,c,iz,capacity,rating,enough}=states[index];
    const msg=enough?'הכבל של A מתאים מבחינת העמסה':'הכבל של A כבר קטן מדי למבטח';
    const color=enough?green:red;
    scene.querySelector('[data-tray]').innerHTML=draw(179,msg,tray(count)+
      center(110,`${iz} × ${c} = ${capacity} A`,color)+
      box(20,126,320,16,'#ebeff4','none',2)+box(20,126,320*capacity/225,16,color,'none',2)+
      wire(`M${20+320*rating/225} 119v30`,ink,3)+t(297,169,rating+' A'));
    scene.querySelector('[role=status]').textContent=msg;
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  choose(1);
}

function triangle(z,view,label){
  const sin=Math.sqrt(1-z.pf*z.pf),w=202*z.pf,h=202*sin,x=70+w;
  const q=view.startsWith('triangle');
  return draw(202,label,wire(`M70 154H${x}V${154-h}Z`,ink,2)+
    wire(`M${x-12} 154v-12h12`,muted,1.5)+trace(`M${x} 154V${154-h}`,green,4)+
    wire(`M114 154A44 44 0 0 0 ${70+44*z.pf} ${154-44*sin}`,blue,2)+
    t(126,142,'φ',blue)+t(99,61,q?z.kva+' kVA':'1',blue)+
    t(x+54,158-h/2,q?z.reactive+' kvar':'sin φ',green)+
    t(70+w/2,181,q?z.kw+' kW':'cos φ = '+z.pf));
}
function dropParts(z,label){
  const {da:a,dr:b}=z;
  const w=308*a/(a+b);
  return draw(164,label,center(24,'שני חלקי המפל בוולטים')+
    box(26,45,w,45,pale,blue,1)+box(26+w,45,308-w,45,mint,green,1)+
    t(26+w/2,74,a.toFixed(4),blue)+t(180+w/2,74,b.toFixed(4),green)+
    t(26+w/2,113,'ΔUa',blue)+t(180+w/2,113,'ΔUr',green)+center(146,'ΔU = '+z.drop+' V'));
}
export function diagram(view,label,data){
  const {boards,wires,branches,cap,p,q,target,s5}=data;
  const z=boards.find(b=>b.name===view.at(-1));
  if(/^(feeders|flow.|route.|compare|endA|central)$/.test(view))return network(view,label,data);
  if(/^(triangle|angle)/.test(view))return triangle(z,view,label);
  if(view.startsWith('sum'))return dropParts(z,label);
  if(view.startsWith('rate'))return draw(162,label,
    center(26,'לוח '+z.name+' · זרמים באמפר')+
    barsAt(25,[['Ib',z.ib,z.ib],['In',z.rating,z.rating]],z.rating*1.1,z.ib));
  if(view.startsWith('size'))return draw(213,label,
    center(27,`${z.name}      Iz ≥ ${z.min} A`,blue)+grid([['A (mm²)','Iz (A)','I′z (A)'],...wires],wires.indexOf(z.selected)+1,1,40));
  if(view.startsWith('group')){
    const n=+view.at(-1);
    return draw(174,label,tray(n,n===5)+
      grid([['כבלים',3,4,5],['מקדם',...factors]],1,n-2,97));
  }
  if(view.startsWith('rx'))return draw(172,label,
    center(23,z.name+'    ·    '+z.length+' m    ·    '+z.ib+' A')+wire('M16 74H344',ink,2.5)+
    box(64,56,88,36,pale,blue,2)+t(108,79,'R')+box(193,49,107,48,'white','none')+
    trace('M193 74a13 13 0 0 1 26 0a13 13 0 0 1 26 0a13 13 0 0 1 26 0a13 13 0 0 1 26 0h3',green)+
    t(248,43,'X',green)+t(102,127,(1000*z.r).toFixed(3)+' mΩ',blue)+t(244,127,(1000*z.x).toFixed(2)+' mΩ',green)+
    center(158,'1 mΩ = 0.001 Ω',muted));
  switch(view){
    case 'path':return draw(192,label,tag(23,14,135,'A, C    ·    kW')+tag(202,14,135,'B    ·    kVA')+
      vec(90,52,90,88)+vec(270,52,270,88)+t(128,74,'× K')+t(308,74,'× K')+
      tag(23,98,135,'P')+tag(202,98,135,'S',green)+trace('M90 133V164H270V140',green)+arrow(270,140,-90,green)+tag(137,147,86,'÷ PF',green));
    case 'demandA':return draw(141,label,center(26,'150 kW')+Array.from({length:10},(_,i)=>box(20+i*32,46,31,36,i<7?mint:'white',i<7?green:muted,1)).join('')+
      trace('M20 91v7h223v-7',green)+t(131,123,boards[0].kw+' kW',green));
    case 'method':return draw(157,label,center(27,'שיטה י״ג · מגש לא מחורר')+
      grid([['בידוד','טבלה'],['70°C','70.5'],['90°C','90.5']],2,1,43));
    case 'temp':return draw(151,label,grid([['אוויר','70°C','90°C'],['30°C','1.06','1.04'],['35°C','1.00','1.00'],['40°C','0.93','0.95']],2,2));
    case 'limit':return draw(162,label,grid([['A (mm²)','חד־מופעי','תלת־מופעי'],[185,486,407],[240,575,480],[300,665,553]],3,2));
    case 'required':return draw(161,label,tag(20,12,127,'Iz')+vec(151,29,208,29)+tag(218,12,120,'I′z',green)+
      t(180,69,'× 0.75',green)+tag(20,86,127,'Iz min',blue)+vec(208,103,156,103)+tag(218,86,120,'In / n')+center(144,'÷ 0.75',blue));
    case 'split':{
      const b=boards[2];
      return draw(196,label,center(22,b.ib+' A · '+b.length+' m',blue)+
        trace('M19 81H74V54H287V108H74V81M287 81H341',ink)+dot(74,81)+dot(287,81)+
        [54,108].map(y=>tag(124,y-17,112,'R₁ + jX₁',blue)).join('')+
        arrow(56,81,0,green)+arrow(334,81,0,green)+
        vec(180,128,180,145,green)+tag(55,151,250,'R₁ / 2 + jX₁ / 2',green));
    }
    case 'perCable':{
      const i=boards[2].rating;
      return draw(165,label,tag(110,10,140,i+' A')+trace('M180 44V71H88V101M180 71H272V101',green)+dot(180,71)+
        [88,272].map(x=>arrow(x,101,90,green)+tag(x-75,112,150,(i/2)+' A',green)).join(''));
    }
    case 'margin':return draw(181,label,bars([['Ib',boards[0].ib,boards[0].ib],['In',200,200],['I′z',200.25,200.25]],210,200)+center(168,'200.25 − 200 = 0.25 A',green));
    case 'trip':return draw(153,label,grid([['לוח','I₂ (A)','1.45 n I′z (A)'],...boards.map(b=>[b.name,1.3*b.rating,+(1.45*b.count*b.selected[2]).toFixed(4)])],-1));
    case 'impedance':return draw(180,label,center(23,'אורך הקו · מטרים')+barsAt(14,boards.map(b=>[b.name,b.length,b.length]),60));
    case 'kapp':return draw(146,label,tag(12,10,118,'400 V')+vec(137,27,214,27)+tag(224,10,124,'400 − ΔU')+
      trace('M16 72v9h328v-9')+box(17,94,173,37,pale,blue,2)+box(190,94,153,37,mint,green,2)+t(103,118,'√3 I Rʟ cos φ',blue)+t(265,118,'√3 I Xʟ sin φ',green));
    case 'watts':case 'vars':{
      const key=view==='watts'?'kw':'reactive',unit=key==='kw'?'kW':'kvar';
      return draw(185,label,bars(boards.map(b=>[b.name,b[key],b[key]]),Math.max(...boards.map(b=>+b[key])))+
        center(170,`Σ = ${+boards.reduce((s,b)=>s+Number(b[key]),0).toFixed(2)} ${unit}`,green));
    }
    case 'before':case 'after':{
      const after=view==='after';
      return draw(219,label,wire('M38 177H268V23Z',after?muted:blue,2.5,after?dash:'')+
        (after?trace('M38 177L268 86V177',green)+wire('M270 23V86',red,4)+t(310,60,'Qc',red):'')+
        t(150,201,p+' kW')+t(312,137,after?target:q,after?green:blue)+t(312,157,'kvar')+
        t(88,54,after?'PF = 0.93':'PF ≈ '+(p/Math.hypot(p,q)).toFixed(4),after?green:blue));
    }
    case 'transformer':return draw(185,label,bars([['לפני',Math.hypot(p,q),Math.hypot(p,q).toFixed(2)],['אחרי',s5,s5],['דירוג',630,'630']],650,630)+center(168,'kVA',blue));
    case 'branchPower':case 'branchCurrent':case 'short':case 'wireCurrent':{
      const breaker=view==='short',single=view==='branchPower';
      return draw(165,label,center(22,'לוח ראשי · הספקי הדרגות בקילו־ואר')+wire('M26 40H334',ink,4)+Array.from({length:5},(_,i)=>{
        const x=48+66*i,c=i===2?green:muted;
        return dot(x,40,c)+wire(`M${x} 41v24m0 20v29m-12 0h24m-24 7h24m-12 0v11`,c,2)+
          box(x-10,65,20,20,breaker&&i===2?mint:'white',c,2)+t(x,154,data.stepKvar,c);
      }).join('')+trace('M180 42V63',green)+trace('M180 86V113',green)+
        tag(129,breaker?57:89,102,single?data.stepKvar+' kvar':breaker?'61.92 A':cap+' A',green));
    }
    case 'final':return draw(202,label,center(25,'חתך למופע בהזנה של דרגה אחת')+
      grid([['חתך בממ״ר','נפרד (A)','צמודים (A)'],...branches],2,1,41)+
      box(237,140,112,31,green,'none',4)+t(293,161,branches.at(-1)[2],'white')+center(191,'Icap = '+cap+' A'));
    default:throw Error('Missing board diagram '+view);
  }
}
function barsAt(y,...args){
  return `<g transform="translate(0 ${y})">${bars(...args)}</g>`;
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label,data}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view==='tryTray')return tryTray(scene,data);
  if(/^(tray|stage)\d$/.test(view)){
    const part=parts[view.startsWith('tray')?'ב':'ד'];
    const figure=part.node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView='v'+view.at(-1);
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  if(crops[view])scene.innerHTML=scan(image,view,label);
  else{
    const bank=/^bank(\d)(\d)$/.exec(view);
    scene.innerHTML=bank?summerB26.get(chapter.id)[bank[1]].states[bank[2]].art:diagram(view,label,data);
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches||scene.querySelector('.en-line'))return;
  scene.querySelector('rect[stroke="#bf6500"],:scope > svg rect:last-of-type')?.animate(
    [{opacity:.25},{opacity:1},{opacity:.4},{opacity:1}],{duration:1550});
}
