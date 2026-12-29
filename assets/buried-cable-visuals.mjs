// Q6 · Topic illustrations only. Keep source wording, shared exercises and
// scenario switches linked to the question bank and its original page 7 scan.
import {summerA26} from './concepts-summer-a-2026.mjs?v=cu800';
import {svg,t,wire,box,dot,arrow,ink,blue,green,red,muted,pale,mint,dash} from './concepts-summer-2026.mjs';

const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const trace=(d,c=blue,w=4,delay=0)=>wire(d,c,w,'class="en-line" pathLength="1" '+
  'style="animation-delay:'+delay+'ms;animation-duration:850ms"');
const circle=(x,y,r,c,stroke='none',weight=2)=>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${weight}"/>`;
const tag=(x,y,w,s,c=blue,bg=pale)=>box(x,y,w,34,bg,c,7)+t(x+w/2,y+23,s,c);
const factorLabel=(index,value)=>`c<tspan dy="4" font-size="13">${index}</tspan><tspan dy="-4"> = ${value.toFixed(2)}</tspan>`;
const amount=n=>n.toLocaleString('en-US',{maximumFractionDigits:0});
const warm='#ffebda',copper='#995011',track='#edf1f6';
const line=(y,w,l,c=green)=>box(21,y,318,15,track,'none',0)+box(21,y,318*w/l,15,c,'none',0);

// Pixel coordinates in q6-p7.webp, 1754 × 910. Each window starts and ends
// in a gap between words. A second pair of x coordinates marks the key data.
const crops={
  scanSupply:[[1353,116,1727,170,1408,1723],[739,116,1354,170,934,1073]],
  scanLength:[[723,170,1233,217,963,1056]],
  scanInstall:[[106,218,643,267,110,379],[1267,272,1731,329,1270,1576],[819,272,1265,329,823,1096]],
  scanTests:[[906,351,1467,404,1033,1319],[128,351,570,404,132,365],[777,405,1204,458,780,960]],
  scanTouch:[[578,273,951,329,581,711]],
  scanLimit:[[1174,217,1726,267,1338,1679],[825,217,1174,267,828,894]],
  scanTemp:[[1267,272,1731,329,1270,1435],[244,272,579,329,270,357]],
  scanCos:[[238,116,740,170,250,450]],
  scanLoss:[[895,490,1486,547,898,1223],[660,490,895,547,662,892]],
  scanPrice:[[842,629,1427,685,845,993]],
  scanRate:[[703,693,1105,751,715,794]],
  scanYear:[[717,828,1249,889,720,971]],
  scanTariff:[[353,629,840,685,362,599]]
};
function scan(view,title,image){
  const source=`<image href="${safe(image.getAttribute('src'))}" width="1754" height="910"/>`;
  const windows=crops[view];
  const width=Math.max(440,...windows.map(([x,,end])=>end-x));
  let height=0;
  const art=windows.map(([x,y,end,bottom,a,b])=>{
    const w=end-x,h=bottom-y,top=height;
    height+=h+9;
    return `<svg x="${(width-w)/2}" y="${top}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden">`+
      source+`<rect x="${a}" y="${y+3}" width="${b-a}" height="${h-6}" rx="6" `+
      'fill="#ffce52" fill-opacity=".29" stroke="#b55f00" stroke-width="3"/></svg>';
  }).join('');
  return `<div class="nt-scan"><svg viewBox="-6 -4 ${width+12} ${height}" role="img" aria-label="${title}">${art}</svg></div>`;
}

function phases(d){
  return t(32,24,'שנאי')+t(328,24,'לוח')+t(180,24,'זרם בכל מופע',muted)+
    seq(3,i=>{
      const y=49+45*i,c=[blue,green,copper][i];
      return trace(`M32 ${y}H328`,c,3,i*150)+arrow(285,y,0,c)+dot(32,y,c)+dot(328,y,c)+
        box(55,y-15,44,30,'white')+t(77,y+6,'L'+(i+1),c)+
        tag(132,y-17,96,d.amps+' A',c,'white');
    });
}
function cable(x,y,r){
  return circle(x,y,r-1,track,ink,2)+seq(4,i=>{
    const a=x+(i%2?1:-1)*r*.37,b=y+(i<2?-1:1)*r*.37;
    return circle(a,b,r*.32,i===3?pale:'white',i===3?blue:muted)+circle(a,b,r*.17,copper);
  });
}
function ground(view,d){
  const soil=view==='soilTemp',rho=view==='soilK';
  const section=box(10,42,340,109,'#f7ecda')+wire('M11 42H349',copper,3)+
    seq(10,i=>wire(`M${25+33*i} 46l-8 7`,'#c6925a',2))+cable(94,97,46);
  if(rho)return t(180,25,'פיזור חום בקרקע')+section+
    [-1,0,1].map(k=>trace(`M139 ${97+20*k}l47 ${14*k}`,red,3)+arrow(185,97+34*k,17*k,red)).join('')+
    t(267,85,'ערך ייחוס',copper)+t(267,115,d.thermal+' K·m/W')+t(180,178,factorLabel('soil',d.krho),green);
  if(soil)return t(180,25,'מה קובע את תיקון הטמפרטורה?')+section+
    trace('M77 80L112 64H190',red,2)+t(265,69,'גבול הבידוד',red)+t(265,92,d.insulation+' °C',red)+
    dot(160,131,green)+trace('M160 131h30',green,2)+t(233,136,'קרקע',green)+t(303,136,d.soil+' °C',green)+
    t(180,178,factorLabel('T',d.kt),green);
  return t(180,25,'הטמנה ישירה באדמה')+section+
    t(244,78,'כבל רב־גידי')+t(244,106,'N2XY · Cu',blue)+t(244,134,d.insulation+' °C',red);
}
// Extracts from tables 2–3 (printed p.381) and 5 (p.382).
// Keep the working values tied to the shared solution, with adjacent cells for orientation.
function lookup(view,d){
  const grid=(headers,rows)=>'<table class="en-grid"><thead><tr>'+
    headers.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(([name,a,b,active])=>'<tr><th scope="row">'+name+'</th>'+
      [a,b].map((v,i)=>'<td'+(i===active?' class="en-hit"':'')+'>'+v.toFixed(2)+'</td>').join('')+
      '</tr>').join('')+'</tbody></table>';
  if(view==='soilTemp')return grid(['קרקע','70°C',d.insulation+'°C'],[['30°C',1,1],[d.soil+'°C',.94,d.kt,1]]);
  if(view==='soilK')return grid(['קרקע','2.0',d.thermal],[['מקדם',1.05,d.krho,1]]);
  const n=Number(view.at(-1));
  return grid(['כבלים','רווח אפס','רווח של קוטר'],[[2,d.kg2,.80,n===2?0:-1],[3,d.kg3,.70,n===3?0:-1],[4,d.kg4,.60,n===4?0:-1]]);
}
function grouping(n,d){
  return t(180,26,'כבלים צמודים באדמה')+
    box(10,39,340,80,'#f7ecda')+seq(n,i=>cable(180+(i-(n-1)/2)*68,79,34))+
    seq(n-1,i=>trace(`M${180+(i-(n-2)/2)*68} 53v51`,red,2,150*i))+
    t(180,146,'רווח אפס')+tag(58,160,244,`n = ${n}     ·     `+factorLabel('g',d['kg'+n]),green,mint);
}
function table(view,d){
  const select=view==='section';
  return t(180,25,'נחושת בתלת־מופעי')+t(83,56,'חתך גיד',muted)+t(273,56,'זרם בטבלה',muted)+
    [[d.small,d.low],[d.area,d.base]].map(([area,value],i)=>{
      const y=69+i*47,c=select?(i?green:red):(i?blue:muted);
      return tag(15,y,136,area+' mm²',c,'white')+trace(`M154 ${y+17}H200`,c,2)+arrow(201,y+17,0,c)+
        tag(210,y,134,value+' A',c,select?(i?mint:warm):(i?pale:track));
    }).join('')+(select?t(180,182,`${d.low} < ${d.target.toFixed(2)} < ${d.base} A`):
      t(206,182,'טבלה',muted)+t(154,182,'90.6',muted));
}
function capacity(view,d){
  const three=view==='capacity3',need=three?d.amps:d.each;
  const cap=three?d.cap3:d.target,c=three?red:green;
  const scale=three?900:400;
  return t(180,24,three?'זרם מותר בשלושה כבלים':'זרם נדרש בכל גיד מופע')+
    t(180,54,three?d.cap3.toFixed(2)+' A':d.each+' A',c)+line(66,three?cap:need,scale,c)+
    t(180,113,three?'זרם החיבור בכל מופע':'מינימום בטבלה לפני התיקונים')+
    t(180,142,three?d.amps+' A':cap.toFixed(2)+' A',blue)+line(154,three?need:cap,scale,blue);
}


function voltage(view,d){
  const limit=view==='limit',max=limit?d.volts:d.pct;
  const value=limit?d.limit:d.percent,unit=limit?' V':'%';
  const x=21+318*value/max;
  return t(180,23,limit?'מתח קווי לחישוב':'גבול מפל המתח',muted)+
    t(180,49,max+unit,ink)+line(76,value,max,limit?blue:green)+
    wire('M21 68V99M339 68V99',ink,2)+t(21,119,'0')+t(320,119,max+unit)+
    wire(`M${x} 93V119L151 134`,limit?blue:green,2)+
    tag(103,134,154,limit?d.pct+'% = '+d.limit+' V':value.toFixed(2)+unit,limit?blue:green,limit?pale:mint);
}
function distance(d){
  return t(180,25,'קילומטר אחד')+
    seq(20,i=>box(20+i*16,41,15,18,i<3?blue:track,'none',2))+
    wire('M20 36V67M340 36V67M68 59V80H109',ink,2)+t(20,86,'0')+t(320,86,'1 km')+
    t(154,86,d.length+' m',blue)+trace('M20 99V119H68V99',blue,3)+
    trace('M68 119L242 130',blue,2)+tag(94,130,172,d.km+' km',green,mint);
}
function parallel(view,d){
  const area=view==='area',reactance=view==='reactance',resistance=view==='equivalentR';
  const branch=area?d.area+' mm²':reactance?d.singleX+' Ω':resistance?(d.single*1000).toFixed(3)+' mΩ':'Z₁';
  const result=area?d.area*d.count+' mm²':reactance?d.X+' Ω':resistance?(d.R20*1000).toFixed(3)+' mΩ':'Z₁ / '+d.count;
  const c=reactance?green:blue;
  return t(180,23,area?'שטח חתך למופע':reactance?'היגב לכל אורך הקו':resistance?'התנגדות לכל אורך הקו':'ארבעה מסלולים במקביל')+
    wire('M17 49V154M141 49V154',ink,3)+seq(d.count,i=>{
      const y=49+35*i;
      return trace(`M17 ${y}H141`,c,3,i*120)+box(32,y-13,94,26,pale,c,4)+t(79,y+5,branch,c);
    })+trace('M156 102H192',muted,3,480)+arrow(192,102,0,muted)+
    wire('M210 80V124M345 80V124',ink,3)+trace('M210 102H345',c,4,640)+
    tag(223,85,108,result,c,mint)+t(277,68,'שקול למופע')+t(277,144,d.amps+' A',c);
}
function resistance(view,d){
  if(view==='res20')return t(180,25,'גיד נחושת בטמפרטורת הייחוס')+
    box(25,64,310,32,warm,copper,10)+trace('M37 80H323',copper,6)+
    t(180,53,'20 °C',copper)+t(180,132,`ρ = 1 / ${d.conductivity}   Ω·mm²/m`,blue);
  const factor=view==='warmR';
  const cold=factor?1:d.R20,hot=factor?d.kR:d.R90;
  const unit=factor?'':' Ω',digits=factor?4:8;
  const row=(y,temp,v,c)=>t(57,y,temp+' °C',c)+t(236,y,v.toFixed(digits)+unit,c)+line(y+11,v,hot*1.04,c);
  return t(180,25,factor?'שינוי יחסי בהתנגדות':'התנגדות שקולה למופע')+
    row(59,20,cold,blue)+row(122,d.insulation,hot,red);
}
function triangle(d){
  // Unit hypotenuse, with the projection and perpendicular at the supplied φ.
  const x=29+234*d.pf,y=130-234*d.sin;
  return wire(`M${x-12} 130v-12h12`,muted,1.5)+trace('M29 130H'+x,blue)+
    trace(`M${x} 130V${y}`,green,4,170)+trace(`M29 130L${x} ${y}`,ink,3,340)+
    wire(`M78 130A49 49 0 0 0 ${29+49*d.pf} ${130-49*d.sin}`,copper,2)+
    t(137,120,d.angle.toFixed(2)+'°',copper)+t(135,67,'1')+
    t(137,162,'cos φ = '+d.pf,blue)+t(301,76,'sin φ',green)+t(301,100,d.sin.toFixed(4),green);
}
function components(view,d){
  const showX=view!=='dropR',showSum=view==='dropSum';
  const sum=d.real+d.reactive,width=320*d.real/sum;
  return t(180,25,'האיברים בסוגריים לכל הקו')+
    t(20+width/2,56,'R<tspan dy="3" font-size="12">L</tspan><tspan dy="-3"> · cos φ</tspan>',blue)+(showX?t(180+width/2,56,'X<tspan dy="3" font-size="12">L</tspan><tspan dy="-3"> · sin φ</tspan>',green):'')+
    box(20,68,320,24,track,'none',0)+box(20,68,width,24,pale,blue,0)+
    (showX?box(20+width,68,320-width,24,mint,green,0):'')+
    t(20+width/2,119,d.real.toFixed(7),blue)+(showX?t(180+width/2,119,d.reactive.toFixed(7),green):'')+
    (showSum?trace('M20 129V139H340V129',ink,2)+t(180,166,`${sum.toFixed(8)} Ω`):t(180,159,'Ω',muted));
}
function single(d){
  return t(180,25,'מסלול של גיד אחד')+
    seq(d.count-1,i=>wire(`M20 ${66+23*(i+1)}H340`,track,6))+
    wire('M20 66V137M340 66V137',ink,3)+trace('M20 66H340',copper,6)+
    t(180,53,`${d.length} m    ·    ${d.area} mm²`,copper)+t(180,166,`20 °C    ·    ${d.single.toFixed(6)} Ω`,blue);
}
function heat(d){
  const c=red,p=d.p90;
  return t(211,24,'חימום בשלושה מופעים בזרם של')+t(51,24,d.amps+' A')+
    seq(3,i=>{
      const y=50+33*i;
      return t(34,y+6,'L'+(i+1),ink)+box(61,y-7,191,14,track)+
        trace(`M68 ${y}h${177*p/d.p90}`,c,14,120*i)+t(304,y+6,(p/3).toFixed(3)+' kW',c);
    })+tag(57,143,246,`${d.insulation} °C    ·    ${p.toFixed(3)} kW`,c,warm);
}


function purchase(view,d){
  const fixed=view==='fixed';
  if(fixed)return t(180,25,'מחיר הרכישה')+t(180,52,amount(d.purchase)+' ₪')+
    seq(10,i=>box(21+i*32,66,29,29,i?track:blue,'none',4))+
    trace('M35 100V127H106',blue,2)+t(180,130,d.rate+'%')+tag(103,145,154,amount(d.fixed)+' ₪',green,mint);
  return t(180,23,'אורך כל הכבלים לקנייה')+
    seq(d.count,i=>box(14+i*84,37,80,36,pale,blue,4)+t(54+i*84,61,d.length+' m',blue))+
    wire('M14 82V91H346V82',ink,2)+t(180,117,`${d.metres} m × ${d.price} ₪/m`)+
    tag(85,130,190,amount(d.purchase)+' ₪',green,mint);
}
function annual(view,d){
  if(view==='year')return t(180,25,'יום אחד בעומס מלא')+
    seq(24,i=>box(13+i*14,37,12,28,i<12?pale:mint,i<12?blue:green,2))+
    t(23,88,'0')+t(180,88,'12 h')+t(325,88,'24 h')+
    wire('M16 99V110H344V99',ink,2)+t(180,139,`365 × 24 h = ${amount(d.hours)} h`);
  return t(180,26,'מחיר קוט״ש אחד')+
    seq(10,i=>box(21+i*32,43,29,31,i<5?green:track,'none',4))+
    t(100,103,'חמישים אגורות',green)+t(260,103,'מתוך שקל')+
    tag(81,122,198,d.tariff.toFixed(2)+' ₪/kWh',green,mint);
}
function energy(view,d){
  if(view==='energyCheck')return t(180,22,'הפסד אנרגיה בשנה בעומס מלא')+
    [20,d.insulation].map((temp,i)=>{
      const y=46+i*67,c=i?red:blue;
      return t(54,y,temp+' °C',c)+t(221,y,`${d['p'+temp].toFixed(4)} kW × ${d.hours} h`,c)+
        line(y+10,d['e'+temp],d.e90,c)+t(180,y+44,amount(d['e'+temp])+' kWh',c);
    }).join('');

  const cold=view.endsWith('20'),temp=cold?20:90,c=cold?blue:red;
  const p=d['p'+temp],e=d['e'+temp],bill=d['bill'+temp];
  const h=78*p/d.p90;
  if(view.startsWith('bill'))return t(180,23,'עלות האנרגיה שאבדה בשנה')+
    t(180,53,`${temp} °C    ·    ${amount(e)} kWh`,c)+line(65,e,d.e90,c)+
    t(180,111,'× '+d.tariff.toFixed(2)+' ₪/kWh')+tag(83,128,194,amount(bill)+' ₪',green,mint);
  return t(180,24,`${temp} °C    ·    ${p.toFixed(3)} kW`,c)+
    box(42,124-h,282,h,cold?pale:warm,'none',0)+wire('M42 38V124H338',ink,2)+
    trace(`M42 ${124-h}H324`,c)+wire(`M324 ${124-h}V124`,c,2,dash)+
    t(183,130-h/2,amount(e)+' kWh',c)+t(42,151,'0')+t(295,151,amount(d.hours)+' h');
}

export function visualMarkup({view,label,data:d},image,chapter){
  const title=safe(label);
  if(view.startsWith('scan'))return scan(view,title,image);
  const bank=/^bank(\d)(\d)$/.exec(view);
  if(bank)return summerA26.get(chapter.id)[bank[1]].states[bank[2]].art;
  const frame=(h,art)=>svg(h,title,art);
  switch(view){
    case 'phases':return frame(172,phases(d));
    case 'ground':return frame(164,ground(view,d));
    case 'soilTemp':case 'soilK':return frame(193,ground(view,d))+lookup(view,d);
    case 'grouping2':case 'grouping3':case 'grouping4':return frame(207,grouping(Number(view.at(-1)),d))+lookup(view,d);
    case 'tableBase':case 'section':return frame(196,table(view,d));
    case 'capacity3':case 'target':return frame(184,capacity(view,d));
    case 'limit':case 'dropPercent':return frame(181,voltage(view,d));
    case 'km':return frame(177,distance(d));
    case 'equivalentR':case 'parallel':case 'reactance':case 'area':return frame(177,parallel(view,d));
    case 'res20':case 'warmR':case 'hotR':case 'parallelHot':return frame(162,resistance(view,d));
    case 'triangle':return frame(177,triangle(d));
    case 'dropR':case 'dropX':case 'dropSum':return frame(180,components(view,d));
    case 'singleR':return frame(181,single(d));
    case 'heat90':return frame(190,heat(d));
    case 'buy':case 'fixed':return frame(192,purchase(view,d));
    case 'year':case 'tariff':return frame(168,annual(view,d));
    case 'energyCheck':case 'energy20':case 'energy90':case 'bill20':case 'bill90':return frame(175,energy(view,d));
    default:throw Error('Unknown buried cable view '+view);
  }
}
export function renderVisual(scene,row,{parts,image,animate,chapter,setupDiagramViews}){
  const {view}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(view==='toggle20'||view==='toggle90'){
    const figure=parts.ג.node.querySelector('figure[data-study-view]').cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView=view==='toggle20'?'v0':'v1';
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
