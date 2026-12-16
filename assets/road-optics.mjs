// All coordinates are anchored to the two original scans of question 7.
// Keep the polar graph intact. An angle selects a ray, a ring gives its scale.
import {summerA26} from './concepts-summer-a-2026.mjs?v=buried1';
import {review} from './concepts-review-2026.mjs?v=review26';
import {svg,box,t,wire,dot,arrow,ink,blue,green,red,muted,pale,mint,dash}
  from './concepts-summer-2026.mjs';

const polar=summerA26.get('2026-summer-a-7')[3].states;
const {rays,ring}=review(summerA26,'summer-a','קיץ 2026 מועד א׳');
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const trace=(path,color=blue,w=3,delay=0)=>wire(path,color,w,
  `class="en-line" pathLength="1" style="animation-delay:${delay}ms"`);
const badge=(x,y,w,value,color=blue,bg=pale)=>box(x-w/2,y-16,w,32,bg,'none',6)+t(x,y+6,value,color);
const number=v=>v.toLocaleString('en-US',{maximumFractionDigits:1});
const paper=(image,width=1756,height=1565)=>
  `<image href="${escape(image.getAttribute('src'))}" width="${width}" height="${height}"/>`;

// Page 7. Each entry is a window [left, top, right, bottom] followed by
// one or more highlighted horizontal spans. Line breaks occur between words.
const crops={
  scanUnder:[[973,377,1490,429,1247,1397],[454,377,973,429],[33,377,454,429,135,451],
    [1343,429,1495,482,1347,1490],[779,429,1343,482,784,1338]],
  scanCurve:[[738,300,1373,352,750,938]],
  scanFlux:[[138,244,785,301,144,393]],
  scanPoint:[[924,511,1469,573,925,1087],[442,511,924,573,445,785],[41,511,442,573,47,309]],
  scanPoles:[[823,598,1490,656,1045,1091],[474,598,823,656],[26,598,474,656,310,473],
    [1091,666,1493,723,1330,1488],
    [517,666,1091,723,520,936]],
  scanLoad:[[785,241,1410,301,797,872,1141,1267]],
  scanCu:[[827,852,1492,945,834,1102],[327,866,826,931,332,824]],
  scanDrop:[[726,735,1353,797,729,787]],
  scanLoss:[[128,735,710,797,133,193]]
};
function excerpt(view,label,image){
  const rows=crops[view],width=Math.max(445,...rows.map(([x,,r])=>r-x));
  let offset=0;
  const content=rows.map(([l,u,r,b,...spans])=>{
    const w=r-l,h=b-u,y=offset;
    let marks='';
    for(let i=0;i<spans.length;i+=2)marks+=
      `<rect x="${spans[i]}" y="${u+4}" width="${spans[i+1]-spans[i]}" height="${h-8}" rx="7" fill="#ffca37" fill-opacity=".28" stroke="#b36300" stroke-width="3"/>`;
    offset+=h+5;
    return `<svg x="${(width-w)/2}" y="${y}" width="${w}" height="${h}" viewBox="${l} ${u} ${w} ${h}" overflow="hidden">${paper(image)}${marks}</svg>`;
  }).join('');
  return `<div class="nt-scan"><svg role="img" aria-label="${label}" viewBox="-6 -4 ${width+12} ${offset+3}">${content}</svg></div>`;
}

// Figure A is schematic. Distances come from the printed dimensions,
// not the apparent ratio between the segments in the image.
function plan(image,d,dimensions){
  const base=`<svg x="0" y="30" width="360" height="135" viewBox="244 1050 1344 504" overflow="hidden">${paper(image)}</svg>`;
  const first=25,second=274,point=88;
  if(!dimensions)return base+
    t(42,22,'עמוד 1',blue)+t(274,22,'עמוד 2',blue)+
    ring(first,52.5,12,blue)+ring(second,52.5,12,blue)+
    trace('M25 65V139',blue,2.5)+ring(first,146.5,7,blue)+ring(point,146.5,7,green)+
    t(first,182,'B',blue)+t(point,182,'A',green)+
    t(237,184,'המבט מלמעלה');
  return base+badge(146,18,85,d.spacing+' m')+
    wire('M146 34V37',blue,2)+badge(302,98,54,d.width+' m')+
    wire('M88 77V130M274 77V130',muted,1.6,dash)+
    trace('M89 136H273',green,3)+wire('M88 130v12M274 130v12',green,2.5)+
    badge(181,111,84,(d.spacing-d.offset)+' m',green,mint)+
    ring(first,146.5,6,blue)+ring(point,146.5,6,blue)+
    badge(56,184,84,d.offset+' m')+t(226,190,'האיור אינו בקנה מידה',muted);
}

function polarScale(image){
  // The printed centre is (750,704). The vertical spacing of the rings is
  // 184.2 px per 150 cd/klm. Emphasise that spacing, not a reading at 0°.
  const chart=`<svg x="6" y="0" width="348" height="262.08" viewBox="25 649 1450 1092" overflow="hidden">${paper(image,1500,1937)}</svg>`;
  const origin=(704-649)*.24;
  return chart+dot(180,origin,blue)+trace('M180 13.2V235',blue,2.5)+
    trace('M180 13.2L323 96',blue,2)+
    wire('M180 53.2A40 40 0 0 0 214.6 33.2',blue,2)+
    badge(274,68,52,'60°')+badge(180,257,54,'0°')+
    [150,300,450,600,750].map(value=>{
      const y=origin+value*1.228*.24;
      return wire(`M153 ${y}H176`,green,2)+
        box(97,y-12,54,24,mint,'none',5)+t(124,y+5,value,green);
    }).join('')+
    t(85,300,'טבעות',green)+t(85,323,'cd/klm',green)+
    t(265,300,'זווית מהאנך',blue)+t(265,323,'γ  (°)',blue);
}
function farRay(d){
  // Use the same window and drawing helper as the bank. Here the main
  // estimate is 375. The bank also shows 385 for comparison on the steep edge.
  const angle=d.g2*Math.PI/180;
  const x=750+1.218*d.j2*Math.sin(angle),y=704+1.228*d.j2*Math.cos(angle);
  return rays(8,[710,638,665,628],[750,704],[
    ['העמוד הרחוק',x,y,d.g2.toFixed(2)+'°   ≈   '+d.j2+' cd/klm','הקרן פוגשת את העקום האדום בערך באמצע בין 300 ל־450.']
  ])[0].art;
}

const lamp=(x,y)=>box(x-20,y-12,40,12,ink,'none',5)+box(x-16,y-3,32,6,'#ffd567',ink,3);
const floor=(x,y)=>box(11,y,338,8,'#e3eaf0','none',0)+wire('M11 '+y+'H349',ink,2)+dot(x,y,green);
const dimension=(x,y,h)=>wire(`M${x} ${y}v${h}m-6 0h12M${x-6} ${y}h12`,muted,1.8);
function upright(view,d){
  const known=view==='height',under=view==='under',x=under?122:known?204:180;
  const top=39,bottom=171;
  const cone=`<path d="M${x-7} 39L${x-46} 171H${x+46}L${x+7} 39Z" fill="#fff2bd"/>`;
  return cone+floor(x,bottom)+dimension(x-62,top,bottom-top)+
    trace(`M${x} ${top}V159`,blue,3)+arrow(x,159,90,blue)+lamp(x,top)+
    (known?badge(69,105,125,'h ≈ '+d.h.toFixed(2)+' m'):t(x-91,110,'h',muted))+t(x+44,111,'γ = 0°',blue)+
    (under?t(x,19,'גוף אחד')+dot(267,bottom,muted)+
      t(267,199,'B',muted)+t(267,151,'מעבר לכביש',muted)+
      t(x,199,'מתחת לגוף',green):
      t(x,19,'I₀ = '+number(d.I0)+' cd',ink)+
      badge(x,202,104,d.E+' lx',green,mint));
}

function heightSquare(d){
  const a=d.I0/d.E;
  return t(180,23,'ריבוע עזר למציאת הגובה')+
    box(26,43,135,135,pale,blue,0)+t(94,103,'h²',blue)+t(94,131,'≈ '+a.toFixed(2)+' m²',blue)+
    trace('M26 178H161',green,4)+t(93,201,'h',green)+
    wire('M171 110H218',green,2)+arrow(218,110,0,green)+
    t(197,96,'√',green)+dimension(243,43,135)+
    t(297,102,'אורך',green)+t(297,127,'הצלע h',green);
}

function flux(d){
  const full=Math.floor(d.klm),rest=d.klm-full;
  const tiles=Array.from({length:full+1},(_,i)=>{
    const x=15+i%7*25,y=41+Math.floor(i/7)*26;
    return box(x,y,21,21,i===full?'white':'#9adbc8',green,2)+
      (i===full?box(x+1,y+1,19*rest,19,green,'none',0):'');
  }).join('');
  return t(180,23,'כל ריבוע מלא הוא אלף לומן')+tiles+
    t(274,68,number(d.flux)+' lm')+t(274,98,'÷ 1,000',muted)+
    badge(273,128,132,d.klm+' klm',green,mint)+
    wire('M167 142v14H108',green,1.8)+t(63,162,number(Math.round(rest*1000))+' lm',green);
}

function intensity(d,n){
  const j=d['j'+n],value=d['I'+n],bar=300*j/d.j1;
  return t(180,24,'עמוד '+n+' · קריאה בכיוון הנקודה A')+
    box(30,39,300,33,'#edf1f6','none',4)+box(30,39,bar,33,pale,'none',4)+
    t(30+bar/2,61,j+' cd/klm',blue)+trace('M180 80V119',green)+arrow(180,118,90,green)+
    t(251,104,'× '+d.klm+' klm',green)+
    box(30,132,300,33,'#edf1f6','none',4)+box(30,132,300*value/d.I1,33,mint,'none',4)+
    t(30+bar/2,154,number(value)+' cd',green)+t(180,193,'עוצמת האור בפועל',green);
}

function lux(d,n){
  const H=106,x=85,y=43,end=x+H*d['r'+n]/d.h,angle=d['g'+n]*Math.PI/180;
  const edge=x+44*Math.sin(angle),down=y+44*Math.cos(angle);
  const color=n===1?blue:green;
  return t(235,22,'עמוד '+n,color)+t(136,22,number(d['I'+n])+' cd',color)+
    floor(end,y+H)+wire('M85 43V149',muted,1.8,dash)+t(49,105,d.h.toFixed(2)+' m',muted)+
    trace(`M85 43L${end} 149`,color,3.4)+lamp(x,y)+
    wire(`M85 87A44 44 0 0 0 ${edge} ${down}`,color,2.3)+
    t(122,113,d['g'+n].toFixed(2)+'°',color)+dot(end,149,color)+
    t(end,176,'A',color)+t((x+end)/2,176,d['r'+n].toFixed(2)+' m')+
    box(25,190,310,30,'#eef2f5','none',4)+box(25,190,310*d['E'+n]/d.E1,30,n===1?pale:mint,'none',4)+
    t(180,211,(n===1?'E₁':'E₂')+' ≈ '+d['E'+n].toFixed(2)+' lx',color);
}

export function opticsMarkup({view,label,data:d},images){
  const title=escape(label);
  const frame=(h,body)=>svg(h,title,body);
  if(crops[view])return excerpt(view,title,images[0]);
  switch(view){
    case 'plan':case 'lengths':return frame(view==='plan'?197:207,plan(images[0],d,view==='lengths'));
    case 'polarScale':return frame(334,polarScale(images[1]));
    case 'polar0':return polar[0].art;
    case 'polar1':return polar[1].art;
    case 'polar2':return farRay(d);
    case 'under':case 'heightEq':case 'height':return frame(view==='under'?214:224,upright(view,d));
    case 'heightSq':return frame(211,heightSquare(d));
    case 'scaleFlux':return frame(174,flux(d));
    case 'light1':case 'light2':return frame(207,intensity(d,Number(view.at(-1))));
    case 'lux1':case 'lux2':return frame(230,lux(d,Number(view.at(-1))));
    default:throw Error('Unknown road lighting view '+view);
  }
}
