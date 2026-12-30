import {summerB26} from './concepts-summer-b-2026.mjs?v=ring3';
import {svg,wire,box,t,dot,ink,muted,green,blue,red,mint,pale,dash,tag,vec,arrow,bars} from './concepts-summer-2026.mjs';

const trace=(d,c=blue,w=3)=>wire(d,c,w,'class="en-line" pathLength="1"');
const center=(y,s,c=ink)=>t(180,y,s,c);
const draw=(h,label,body)=>svg(h,label,body).replace('<svg ','<svg class="en-drawing" style="background:white;border-radius:10px" ');
const num=n=>Number(n.toFixed(3)).toLocaleString('en-US');

// Only use these coordinates to highlight the original 1071 × 1279 page.
// Calculations use the table. The scan itself is not drawn to scale.
const curve=[184,500,673,448];
const crops={
  scanGraph:[[curve]],
  scanHeight:[[[192,569,401,231],[211,650,50,38]]],
  scanWidth:[[curve,[343,899,112,34]]],
  scanThird:[[curve,[392,900,200,33],[211,700,50,39]]],
  scanFirst:[[curve,[208,596,52,39],[342,900,52,32]]],
  scanPF:[[[612,234,451,56],[635,242,156,39]]],
  scanCable:[[[504,49,558,49],[802,51,102,41]],[[549,96,511,142],[577,98,232,82],[831,196,103,40]]],
  scanSupply:[[[502,43,563,58],[526,52,256,39]],[[331,1106,699,48],[343,1112,151,36]]],
  scanMoney:[[[584,339,478,54],[742,346,124,37]],[[114,341,459,51],[274,346,55,37]],[[679,1187,242,45],[694,1190,215,37]]],
  scanRate:[[[430,389,639,84],[451,395,132,67]]],
  scanCap:[[[263,280,556,55],[399,286,214,40]]]
};
function scan(image,view,label){
  const mark=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd05a" fill-opacity=".26" stroke="#bf6500" stroke-width="3" rx="5"/>`;
  const band=(x,x2,y)=>`<rect x="${x}" y="${y}" width="${x2-x}" height="${889-y}" fill="${green}" opacity=".15"/>`+
    trace(`M${x} 889V${y}H${x2}V889`,green,5)+trace(`M${x} 884H${x2}`,'#965409',6);
  const paths={scanGraph:trace('M270 617H370V666H420V716H567V766H710V889',blue,4),
    scanHeight:trace('M420 666H262',green,5)+arrow(265,666,180,green),
    scanWidth:band(370,420,666),scanThird:band(420,567,716),scanFirst:band(270,370,617)};
  return crops[view].map(([crop,...marks])=>`<div class="nt-scan"><svg viewBox="${crop.join(' ')}" role="img" aria-label="${label}">
    <image href="${image.getAttribute('src')}" width="${image.getAttribute('width')}" height="${image.getAttribute('height')}"/>
    ${marks.map(p=>mark(...p)).join('')}${paths[view]||''}</svg></div>`).join('');
}

function periodTable(view,label,year){
  const titles=['I (A)','t (h)','I / Imax',view==='sumLoss'?'Tmax (h)':'Tv (h)'];
  const end=view==='periods'?2:view==='ratios'?3:4;
  const col=338/end;
  const cell=(i,y,s,fill,c)=>box(11+i*col,y,col-2,35,fill,'none',5)+t(10+col*(i+.5),y+23,s,c);
  const heading=titles.slice(0,end).map((s,i)=>cell(i,7,s,pale,blue)).join('');
  const rows=year.map((p,i)=>{
    const contribution=p.duration*(+p.ratio)**(view==='sumLoss'?2:1);
    return [p.current,num(p.duration),p.ratio,num(contribution)].slice(0,end)
      .map((s,j)=>cell(j,45+38*i,s,j===end-1?mint:'#f1f5f8',j===end-1?green:ink)).join('');
  }).join('');
  return svg(201,label,heading+rows);
}
function area(view,label,year){
  const y=165,dx=304/year.at(-1).end;
  const initial=view==='area',squared=['square','secondLoss'].includes(view),scaled=view==='scaled';
  let body=wire('M26 34V165H337',muted,2);
  year.forEach(({start,duration,ratio,current},i)=>{
    const x=26+start*dx,w=duration*dx;
    const orig=110*Number(ratio);
    const active=view==='secondLoss'?i===1:initial||i===3;
    const height=orig*(scaled ? .9 : squared?Number(ratio):1);
    body+=box(x,y-height,w,height,active?mint:pale,active?green:blue,0);
    if(!initial)body+=wire(`M${x} ${y}V${y-orig}h${w}V${y}`,muted,1.5,dash);
    if(initial||scaled)body+=t(x+w/2,y-height+23,scaled?current*.9:current);
    if(view==='secondLoss'&&i===1)body+=wire(`M${x+w/2} ${y-height}V43H163`,green,2)+t(204,47,'72.25%',green);
  });
  body+=center(20,initial?'זרם בכל מדרגה':scaled?'זרם אחרי הקטנה לדוגמה':'אותו משך · ריבוע הגובה',muted);
  body+=initial?center(196,'I (A)  ·  8,760 h',blue):scaled?center(196,'153 / 180 = 170 / 200',green):
    center(196,view==='secondLoss'?'170² × 1000 / 200² = 722.5 h':'100² / 200² = 0.25',green);
  return svg(211,label,body);
}
function oneHour(scene,year){
  const peak=year[0].current;
  scene.innerHTML=`<div style="max-width:420px;margin:auto"><div data-bars></div>
    <input type="range" dir="ltr" min="0" max="${peak}" step="10" value="${year.at(-1).current}"
      aria-label="זרם העומס באמפר" style="display:block;width:94%;margin:auto;height:42px;accent-color:${blue}">
    <output dir="ltr" style="display:block;text-align:center;font-weight:600"></output></div>`;
  const slider=scene.querySelector('input');
  function change(){
    const i=slider.valueAsNumber,ratio=i/peak;
    const load=num(60*ratio),heat=num(60*ratio**2);
    const data=[['עומס',ratio,load,blue,pale],['חימום',ratio**2,heat,green,mint]];
    const label=i+' אמפר, '+load+' דקות עומס ו־'+heat+' דקות חימום בשיא';
    scene.querySelector('[data-bars]').innerHTML=draw(175,label,center(24,'שעה אחת בזרם הנבחר')+
      data.map(([name,k,minutes,c,fill],j)=>{
        const y=42+54*j;
        return t(35,y+21,name,c)+box(75,y,185,30,'#f0f3f8',muted,4)+
          (k?box(75,y,185*k,30,fill,c,4):'')+t(307,y+21,minutes+' min',c);
      }).join('')+t(76,154,'0',muted)+t(168,154,'30',muted)+t(259,154,'60',muted));
    slider.setAttribute('aria-valuetext',label);
    scene.querySelector('output').textContent='I = '+i+' A   ·   I / '+peak+' = '+num(ratio);
  }
  slider.addEventListener('input',change);
  change();
}

// Only the side settings are hypothetical. Use the bank's full precision
// at the break-even point, so a rounded ampere value cannot change the verdict.
export function cashExample(year,parts){
  const numberFields=(part,prefix)=>part.lines.find(line=>line.startsWith(prefix))
    .split('=')[1].match(/[\d.]+/g).map(Number);
  const [length,gamma,area]=numberFields(parts.ב,'R=\\frac{200}');
  const [price,percent,base]=numberFields(parts.ג,'C_{Q1}=');
  const annual=percent/base;
  const [target,tariff]=numberFields(parts.ג,'W_{\\rm save}=\\frac');
  const peak=year[0].current;
  const hours=year.reduce((total,p)=>total+p.duration*(p.current/peak)**2,0);
  const factor=3*length/(gamma*area)*hours*tariff/1000;
  const limit=Math.sqrt(peak**2-target/factor);
  const options=[165,limit,180].map(current=>{
    const gross=factor*(peak**2-current**2);
    return {current,gross,net:gross-price*annual};
  });
  return {price,options};
}
function tryCurrent(scene,year,parts){
  const {price,options}=cashExample(year,parts);
  scene.innerHTML=`<div data-bars></div><div class="en-choice" dir="ltr" style="gap:4px">
    ${options.map(p=>`<button type="button" style="min-width:0;flex:1;padding:.35rem .05rem;min-height:44px">${+p.current.toFixed(2)} A</button>`).join('')}
    </div><p role="status" style="margin:.6rem 0 0;text-align:center;font-weight:600"></p>`;
  const buttons=[...scene.querySelectorAll('button')];
  function choose(i){
    const {net,gross}=options[i];
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    const gap=Math.round(net-price);
    const msg=gap>0?'נשאר עודף של '+num(gap)+' ש״ח':gap<0?'חסרים '+num(-gap)+' ש״ח':'ההשקעה מכוסה בדיוק';
    scene.querySelector('[data-bars]').innerHTML=draw(177,msg,
      center(21,'חיסכון לפני ואחרי הוצאות בשקלים')+
      '<g transform="translate(0 17)">'+bars([['חיסכון',gross,num(Math.round(gross))],['נטו',net,num(Math.round(net))]],14000,price)+'</g>'+
      center(157,'יעד ההחזר · '+num(price)+' ש״ח',red));
    scene.querySelector('[role=status]').textContent=msg;
  }
  buttons.forEach((button,i)=>button.onclick=()=>choose(i));
  choose(1);
}

function lineDiagram(view,label){
  const all=['three','peakHeat','annualHeat'].includes(view),hot=['peakHeat','annualHeat'].includes(view);
  const leads=[0,1,2].map(i=>{
    const active=all||i===0, y=63+43*i;
    const c=active?(hot?red:blue):muted;
    return t(26,y+5,'L'+(i+1),c)+wire('M49 '+y+'H311',muted,2)+dot(49,y,c)+dot(311,y,c)+
      (active?trace('M49 '+y+'H310',c,4)+arrow(297,y,0,c)+
        tag(107,y-17,147,hot?'I² × R':'R = 0.084 Ω',c):'');
  }).join('');
  return svg(214,label,center(24,all?'שלושה מוליכי מופע':'מוליך מופע אחד')+
    leads+
    center(201,view==='annualHeat'?'10.08403 kW × 4,762.5 h':hot?'3 × I² × R':'200 m',hot?red:blue));
}
function strip(label,from,action,to,note){
  return svg(165,label,tag(6,40,143,from,blue)+tag(211,40,143,to,green)+
    trace('M155 57H198',green)+arrow(198,57,0,green)+center(24,action)+center(127,note,muted));
}
function flow(view,label){
  const heating=view==='savingFlow';
  const load=heating?'אותה צריכה':'עומס';
  const source=view==='unknown'?'U = ?':heating?'קיזוז בלוח':'כניסה';
  return svg(178,label,tag(8,23,112,source,blue)+tag(240,23,112,load,green)+
    trace('M120 40H231',blue)+arrow(231,40,0,blue)+dot(180,40)+
    trace('M180 45V95',red)+arrow(180,95,90,red)+tag(83,105,194,heating?'חימום קטן יותר':'חימום הקו',red)+
    center(165,heating?'ΔW₁ − ΔW₂ = Wsave':'Win = Wya + ΔW₁'));
}
function supply(view,label){
  const cap=view==='fixed',hasCap=view!=='active';
  return svg(185,label,
    tag(7,31,88,'רשת')+tag(263,31,89,'צרכנים')+
    wire('M95 48H263')+trace('M95 48H246',blue,4)+arrow(246,48,0,blue)+t(182,24,hasCap?'I₂':'200 A',blue)+dot(181,48)+
    (hasCap?wire('M181 48V95M155 95H207M155 104H207M181 104V126',green,3)+
      vec(220,108,220,62,green)+t(254,92,cap?'x':'Ic',green)+center(151,cap?'זרם קבלים קבוע':'סוללת קבלים בלוח',green):
      tag(91,92,178,'200 × 0.8 = 160 A',green)+center(164,'רכיב פעיל קבוע')));
}
function phasors(label,fixed=false){
  const tip=fixed?72.385:60.178;
  const top=45,base=236;
  return draw(229,label,
    vec(44,top,base,top,ink)+t(140,27,'160 A')+
    wire('M44 45L236 189',muted,3,dash)+t(95,125,'200 A',muted)+
    vec(base,189,base,top+1.2*tip,green)+t(297,171,fixed?'47.615 A':'Ic',green)+
    vec(44,top,base,top+1.2*tip,blue)+t(190,79,fixed?'175.61 A':'170.94 A',blue)+
    center(218,'כחול · זרם הקו אחרי הקיזוז',blue));
}
function profiles(label,year,parts){
  const {options}=cashExample(year,parts);
  const ratio=options[1].current/year[0].current;
  const fixed=Number(parts.ד.lines.find(l=>l.startsWith('x_1\\approx')).match(/approx([\d.]+)/)[1]);
  const header=['מקורי','מדורג','קבוע'].map((s,i)=>t(58+121*i,24,s,[ink,blue,green][i])).join('');
  return svg(221,label,header+year.map(({current},i)=>{
    const y=40+i*39;
    return [current,current*ratio,Math.hypot(.8*current,.6*current-fixed)].map((v,j)=>{
      const x=6+121*j,c=[ink,blue,green][j];
      return box(x,y,105,29,'#f4f7fb','none',3)+box(x,y,v*.525,29,['#e3e7ed',pale,mint][j],'none',3)+
        t(x+52.5,y+20,num(+v.toFixed(2))+' A',c);
    }).join('');
  }).join('')+center(214,'כל שורה היא אותה מדרגה',muted));
}
function equation(view,label){
  const root=view==='root',div=view==='divide';
  if(div||root)return svg(167,label,
    tag(20,44,80,root?'I₂':'I₂²',blue)+t(119,67,'=')+
    t(236,42,'ΔW₂',green)+wire('M145 57H331',green,2)+
    t(238,81,'3 × ρ × (l / A) × Tmax',green)+
    (root?trace('M129 58h5l5 34 8-77H337',blue,2.5):'')+
    center(133,root?'שורש חיובי של כל השבר':'מחלקים באותה מכפלה בשני האגפים',blue));
  const values=view==='multiply';
  return svg(172,label,
    tag(7,42,111,values?'35,084.03':'ΔW₂',blue)+t(137,65,values?'≈':'=')+
    tag(157,42,198,'3 × I₂² × ρ × l/A × Tmax',green)+
    center(111,values?'ρ = 1 / 34   ·   A = 70 mm²':'אורך בקילומטרים · תוצאה בקוט״ש',muted)+
    center(146,values?'l = 0.200 km   ·   Tmax = 4,762.5 h':'I₂ = I₂,max',blue));
}
function diagram(view,label,year,parts){
  switch(view){
    case 'thirdWidth':return svg(143,label,center(20,'140 A',green)+
      wire('M15 79H345',muted)+trace('M64 79V43H296V79',green,4)+
      t(64,103,num(year[2].start))+t(296,103,num(year[2].end))+center(133,num(year[2].duration)+' h',green));
    case 'periods':case 'ratios':case 'sumLoad':case 'sumLoss':return periodTable(view,label,year);
    case 'area':case 'square':case 'secondLoss':case 'scaled':return area(view,label,year);
    case 'sameRatio':return svg(170,label,bars([['I / Imax',.85,'85%'],['P / Pmax',.85,'85%']],1)+center(147,'170 / 200 = 0.85'));
    case 'pair':return svg(212,label,bars([['שנה',8760,'8,760 h'],['עומס',6230,'6,230 h'],['חימום',4762.5,'4,762.5 h']],8760)+center(195,'Tmax < TV < 8,760 h'));
    case 'resistivity':return strip(label,'γ = 34','הופכי','ρ = 1 / 34','ρ × γ = 1');
    case 'wireR':case 'three':case 'peakHeat':case 'annualHeat':return lineDiagram(view,label);
    case 'convert':return strip(label,'10,084.03 W','÷ 1,000','10.08403 kW','W → kW');
    case 'lossHours':return strip(label,'ΔPmax','× Tmax','ΔW','kW × h = kWh');
    case 'flow':case 'unknown':case 'savingFlow':return flow(view,label);
    case 'volts':return strip(label,'400 V','÷ 1,000','0.4 kV','הנחה לצורך הדוגמה');
    case 'peakLoad':return strip(label,'200 A','× √3 × 0.4 × 0.8','110.85125 kW','בהנחת מתח שלוב של 400 וולט');
    case 'loadEnergy':return strip(label,'110.85125 kW','× 6,230 h','690,603.3 kWh','Wya = Pmax × TV');
    case 'expenses':return svg(138,label,center(25,'עשרה חלקים שווים של ההשקעה')+
      Array.from({length:10},(_,i)=>box(10+34*i,43,32,42,i===0?mint:pale,i===0?green:blue,2)).join('')+
      center(119,'10% × 10,000 = 1,000',green));
    case 'costTotal':return svg(141,label,tag(8,22,136,'10,000',blue)+tag(216,22,136,'1,000',green)+
      t(180,45,'+')+wire('M76 59V80H284V59M180 80V97')+tag(107,98,146,'11,000'));
    case 'balance':return svg(149,label,bars([['יעד',11000,'11,000'],['חיסכון',11000,'11,000']],12000)+center(136,'נקודת האיזון בשנה הראשונה'));
    case 'equation':case 'multiply':case 'divide':case 'root':return equation(view,label);
    case 'net':return strip(label,'11,000','− 1,000','10,000','חיסכון שנתי אחרי הוצאות בשקלים');
    case 'supply':case 'active':case 'fixed':return supply(view,label);
    case 'cancel':return phasors(label);
    case 'limit':return svg(204,label,bars([['פעיל',160,'160 A'],['אחרי',170.94,'170.94 A'],['לפני',200,'200 A']],200,160)+center(190,'160 A < 170.94 A < 200 A'));
    case 'isolate':return strip(label,'Ia₂ = I₂ × cos φ₂','÷ I₂','cos φ₂ = Ia₂ / I₂','160 / 170.942526');
    case 'profiles':return profiles(label,year,parts);
    default:throw Error('Missing payback view '+view);
  }
}

export function extraDiagram(view){
  if(view==='fixedVectors')return draw(175,'הפחתת אותו זרם תגובתי מהשיא ומהעומס הנמוך',
    [120,60].map((v,i)=>{
      const w=v*1.1,x=87+i*180-w/2;
      return t(x+w/2,23,v+' A')+box(x,36,w,29,pale,blue,2)+
        box(x+w-47.615*1.1,36,47.615*1.1,29,mint,green,2)+
        t(x+w/2,93,v+' − x',green);
    }).join('')+center(142,'החלק הירוק זהה באמפר',green));
  if(view==='sumFixed')return draw(172,'איסוף תרומות השעות מהעקומה',bars([['Σ t',8760,'8,760 h'],['TV',6230,'6,230 h']],8760)+center(152,'Σ It = 200 × 6,230'));
  if(view==='roots')return draw(148,'השורש הקטן נמוך גם משישים אמפר',
    wire('M15 86H345')+wire('M18 86H166',green,5)+wire('M166 86H338',red,4)+
    dot(135,86,green)+dot(321,86,red)+t(130,62,'47.615 A',green)+t(306,62,'123.07 A',red)+
    t(165,115,'60 A')+wire('M166 34V101',muted,1.5,dash)+t(84,22,'ללא פיצוי יתר',green));
  return phasors('חיבור וקטורי של זרם סוללה קבועה',true);
}

export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view,label,year}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view==='oneHour')return oneHour(scene,year);
  if(view==='tryCurrent')return tryCurrent(scene,year,parts);
  if(view.startsWith('toggle')){
    const figure=parts.א.node.querySelector('figure[data-study-view]').cloneNode(true);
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
    scene.innerHTML=bank?summerB26.get(chapter.id)[bank[1]].states[bank[2]].art:diagram(view,label,year,parts);
    const drawing=scene.querySelector('svg');
    drawing.classList.add('en-drawing');
    drawing.style.background='white';
    drawing.style.borderRadius='10px';
  }
  if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches||scene.querySelector('.en-line'))return;
  scene.querySelector('rect[stroke="#bf6500"],:scope > svg rect:last-of-type')?.animate(
    [{opacity:.25},{opacity:1},{opacity:.4},{opacity:1}],{duration:1550});
}
