import {borrow} from './energy-visuals.mjs?v=pf5';
import {ink,grey,blue,green,red,gold,violet,seq,svg,t,p,l,dot,rect,tag,meter,table} from './load-visuals.mjs?v=demand3';

// All bounding boxes use the coordinates of the two unmodified exam pages at width 910.
const pages=[
  {left:129,top:164,cols:[261,376,504,645,776],rows:[230,274,296,319,342,385,429,452]},
  {left:247,top:132,cols:[378,493,620,760,892],rows:[197,241,284,307,329,373,417,439]}
];
const zones={
  equal:[238,502,531,75,[400,510,346,30]],
  nameplate:[96,72,500,47,[189,80,91,29]],line:[92,71,425,45,[102,79,86,28]],
  factor:[132,850,531,47,[147,857,79,27]],phase:[95,72,306,42,[103,80,84,29]],
  supply:[328,494,540,40,[380,500,59,28]],duct:[8,489,530,47,[13,499,331,31]],
  materials:[515,554,388,41,[659,561,232,27]],air:[327,527,574,34,[450,530,135,28]],
  layout:[11,525,541,40,[13,530,279,28]],
  rooms:[353,36,546,43,[405,43,218,30]],claim:[357,909,537,41,[425,914,329,31]],
  shipRating:[631,635,240,43,[745,640,113,30]],wardRating:[280,715,271,42,[289,720,116,30]]
};
export function scan(img,c,row){
  const b=pages[c.number-1],{left,cols,top,rows}=b;
  const n=row.n||1, v=row.view;
  const zone=v==='rating'?(c.number===1?'shipRating':'wardRating'):v==='line'&&c.number===2?'supply':v;
  let crop=zones[zone];
  if(['headers','installed','active','angle','phasor','chain'].includes(v)){
    let a=left,z=cols[4];
    if(v==='installed'){a=cols[1];z=cols[3];}
    if(v==='active'){a=cols[0];z=cols[3];}
    if(v==='angle'||v==='phasor')z=cols[0];
    const y=rows[n-1],h=rows[n]-y;
    crop=v==='headers'?[left-6,top-5,z-left+12,rows[1]-top+9,[left,top,z-left,rows[0]-top]]:
      [left-5,n===1?top-4:y-7,cols[4]-left+10,n===1?rows[1]-top+10:h+14,[a,y,z-a,h]];
  }
  if(!crop)return '';
  const [x,y,w,h,mark]=crop;
  const height=910*Number(img.getAttribute('height'))/Number(img.getAttribute('width'));
  return `<div class="nt-scan"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="בשאלת המקור · ${row.label}"><image href="${img.src}" width="910" height="${height}"/>${rect(...mark,'#ffcc00',.45)}</svg></div>`;
}
function arrow(x,y,u,v,c,active=true,w=4){
  const a=Math.atan2(v-y,u-x),r=8;
  const line=`M${x} ${y}L${u} ${v}`;
  return (active?l(line,c,w):p(line,c,w))+p([-.51,.51].map(b=>`M${u} ${v}l${-r*Math.cos(a+b)} ${-r*Math.sin(a+b)}`).join(''),c,2.6);
}
// Read the exact components from the bank's substitutions, not rounded screen labels.
function component(eq,i){
  const [,a,f]=eq['v'+i][0].match(/frac\{([\d.]+)\}\{([\d.]+)\}/);
  return {x:+a,y:a*Math.tan(Math.acos(+f)),pf:+f};
}
function vectors({eq,view,n=7}){
  const values=Array.from({length:7},(_,i)=>component(eq,i+1));
  const scale=269/values.reduce((a,b)=>a+b.x,0);
  let x=31,y=165;
  const end=view!=='chain';
  let out=p('M31 22V165H318',grey,1.7)+t(14,23,'Q',grey,14)+t(316,183,'P',grey,14);
  const axes=out;
  values.slice(0,n).forEach(({x:a,y:b},i)=>{
    const nx=x+a*scale,ny=y-b*scale;
    const active=i===n-1&&!end;
    const c=active?green:i%2?blue:violet;
    out+=Math.hypot(nx-x,ny-y)<10?l(`M${x} ${y}L${nx} ${ny}`,c,5):arrow(x,y,nx,ny,c,active,active?5:2.7);
    out+=dot(nx,ny,c,active?4:2.3);
    x=nx;y=ny;
  });
  // Retain the seven components for the addition, then isolate the resultant.
  if(view==='total')out=axes;
  if(end)out+=p(`M31 ${y}H${x}V165`,grey,1.5,'dash')+arrow(31,165,x,y,green,true,3.2);
  const caption=end?(view==='sum'?'מהראשית עד קצה החץ השביעי':(Math.hypot(x-31,165-y)/scale).toFixed(2)+' kVA'):'שורה '+n+' מתוך 7';
  const figure=svg(196,'חיבור ראש לזנב · '+caption,out+tag(41,5,234,caption,green)+t(161,186,end?'P [kW]':'החץ החדש בירוק',end?grey:green,14));
  if(end)return figure;
  const inputs=eq['p'+n][0].split('=')[1].split(/\\cdot\s*/);
  return table(['n','kW ליחידה','K','cos φ'],[[...inputs,values[n-1].pf]],-1,-1)+figure;
}
const groupTable=(i,j)=>table(['סידור','1','2','3','4'],[['קיבוץ','1.00','0.80','0.70','0.65'],['שכבה','1.00','0.85','0.79','0.75']],i,j);
const copper=i=>table(['ממ״ר','Cu · 3Φ · A'],[[70,186],[95,224],[120,257]],i,1);
function cables(count,closed){
  const cable=(x,y)=>dot(x,y,grey,22)+dot(x-8,y-7,blue,7)+dot(x+8,y-7,gold,7)+dot(x,y+9,violet,7);
  const bundle=closed?cable(143,74)+cable(187,74)+cable(165,36):seq(count,i=>cable(165+(i-(count-1)/2)*44,74));
  return svg(114,'חתך עקרוני של הכבלים, מוצגים רק המופעים',
    p('M62 12V97H268V12'+(closed?'Z':''),grey,3)+bundle+
    (closed?'':t(165,35,'שכבה אחת',green))+arrow(32,71,32,21,red)+arrow(298,71,298,21,red));
}
function bars(rows,limit,units='A'){
  const max=Math.max(limit,...rows.map(r=>r[1]))*1.05;
  const marker=14+300*limit/max;
  return svg(32+rows.length*47,'השוואה לגבול '+limit+' '+units,
    rows.map(([name,value,color],i)=>t(79,20+47*i,name,color,15)+t(247,20+47*i,value+' '+units,color,15)+meter(14,28+47*i,300,value/max,color)).join('')+
    seq(rows.length,i=>p(`M${marker} ${25+47*i}v18`,ink,2.5))+t(165,23+47*rows.length,limit+' '+units,ink,14));
}
function phases(view,ship,result){
  const u=ship?480:400;
  if(view==='single')return svg(90,'מעגל מופע ואפס',p('M39 18H290V72H39',blue,3)+tag(107,30,111,'עומס',green)+t(20,23,'L')+t(20,77,'N')+arrow(66,18,245,18,green));
  return svg(168,'מתח בין שני מופעים ומתח מופעי במודל כוכב שקול',
    seq(3,i=>{const x=[160,56,264][i],y=[27,139,139][i];return p(`M160 102L${x} ${y}`,[blue,green,violet][i],3)+dot(x,y,[blue,green,violet][i],5)+t(x+(i===0?24:i===1?-21:21),y+3,'L'+(i+1));})+
    dot(160,102,grey)+t(143,100,'N',grey)+arrow(56,149,264,149,blue)+t(160,141,u+' V',blue)+
    (view==='phase'?arrow(160,102,160,28,green)+t(228,71,result('phase').toFixed(2)+' V',green):t(197,69,'Uph',grey)));
}
export function art(row,c){
  const {view:v,eq}=row, ship=c.number===1;
  // Display the same values as the shared worked steps. Equality and
  // approximation signs separate results from earlier substitution terms.
  const result=(key,i=-1)=>{
    const line=eq[key][i<0?eq[key].length+i:i];
    const match=[...line.matchAll(/(?:=|\\approx|\\le|<)\s*([\d.]+)/g)].at(-1);
    if(!match)throw Error('Missing result in '+key);
    return Number(match[1]);
  };
  switch(v){
    case 'normal':return svg(93,'המבטח מגן על הכבל המזין את המנוע',tag(2,4,83,'מקור')+tag(111,4,94,'מבטח',gold)+tag(248,4,79,'מנוע',green)+arrow(41,49,288,49,blue)+rect(136,41,41,16,gold)+t(232,78,'Ib',green));
    case 'loop':return table(['In [A]','Ik [A]','Z₁ [Ω]'],[[16,72,3.19]],0,2)+svg(82,'מסלול הלוך וחזרה בתקלה',t(35,45,'מקור',blue)+t(285,45,'תקלה',red)+l('M33 26V13H285V26',blue)+l('M285 58V71H33V58',green)+arrow(191,71,137,71,green));
    case 'single':case 'three':case 'phase':case 'line':return phases(v,ship,result);
    case 'installed':case 'active':return svg(103,'הספק מותקן לעומת החלק הצפוי לפעול',seq(6,i=>tag(10+i*52,4,45,'3',blue))+meter(10,45,305,v==='active'?.7:1,v==='active'?green:blue)+t(165,84,v==='active'?'K = 0.7':'6 × 3 kW',v==='active'?green:blue));
    case 'angle':case 'phasor':{
      const {x,y}=component(eq,1),dy=245*y/x;
      return svg(147,'מכיוון הווקטור לאורכו',p('M29 12V116H313',grey,1.4)+t(15,18,'Q',grey)+t(309,136,'P',grey)+l('M29 116H274',blue)+
        p(`M274 116V${116-dy}`,violet,3,'dash')+arrow(29,116,274,116-dy,green)+p('M109 116A80 80 0 0 0 105 91',gold,3)+
        t(148,111,result('degrees')+'°',gold,14)+t(148,137,x+' kW',blue)+t(164,47,v==='angle'?'φ':'S = '+result('v1')+' kVA',green));
    }
    case 'sum':case 'total':case 'chain':return vectors(row);
    case 'split':return svg(137,'הספק האונייה מתחלק לשני חלקים שווים',tag(98,3,134,result('total').toFixed(2)+' kVA')+p('M165 33V59H81M165 59H249')+seq(2,i=>arrow(81+168*i,59,81+168*i,87,green)+tag(10+i*168,94,142,result('split').toFixed(2)+' kVA',green)));
    case 'va':return svg(69,'המרה של יחידת ההספק',tag(3,20,103,'kVA')+arrow(110,35,219,35,green)+t(165,23,'× 1000',green)+tag(225,20,99,'VA',green));
    case 'rating':{
      const [below,,above]=eq.rating.at(-1).match(/[\d.]+/g).map(Number);
      return bars([['דירוג קטן',below,red],['דירוג מתאים',above,green]],result('current'));
    }
    case 'percent':return bars([['גנרטור 1',result('percent'),green],['גנרטור 2',result('percent'),green]],100,'%');
    case 'alarm':return svg(80,'יחידות המתח מצטמצמות',tag(2,25,95,'Ω / V')+t(117,46,'×')+tag(134,25,76,'V')+t(229,46,'=')+tag(246,25,81,'Ω',green)+l('M64 52l13 -25M165 52l13 -25',red,2));
    case 'kilo':return svg(106,'ירידה בהתנגדות לקראת סף ההתרעה',rect(20,37,128,14,red,.7)+rect(148,37,164,14,green,.7)+arrow(304,21,83,21,ink)+p('M148 32V65',ink,3)+t(148,85,result('kilo')+' kΩ')+t(61,71,'התרעה',red,14)+t(263,71,'תקין',green,14));
    case 'materials':return table(['כבל','מוליך','בידוד','°C'],[['NAYY','Al','PVC',70],['N2XY','Cu','XLPE',90]],1,3);
    case 'colors':return svg(142,'סימוני המוליכים כפי שנלמדו בכיתה',seq(5,i=>t(42,22+27*i,['L1','L2','L3','N','PE'][i])+p(`M80 ${16+i*27}H303`,['#884720','#884720','#884720','#2878cd','#268747'][i],13)+([1,2,4].includes(i)?p(`M80 ${16+i*27}H303`,[null,'#ff902c','#191919',null,'#ffe350'][i],5,'dash'):'') ));
    case 'factors':return table(['סביבה','טמפרטורה','קרקע','קיבוץ'],[['אוויר','C₁','—','C₄'],['אדמה','C₂','C₃','C₅–C₇']],0,3);
    case 'method':return svg(104,'משיטת התקנה לטבלת זרם',tag(109,1,111,'שיטה ו׳')+arrow(165,35,165,64,green)+tag(12,69,126,'XLPE · 90°C',blue)+arrow(142,84,186,84,blue)+tag(193,69,122,'90.4',green));
    case 'air':return table(['אוויר °C','70°C','90°C'],[[35,'1.00','1.00'],[40,'0.93','0.95']],1,2);
    case 'layout':return cables(3,false);
    case 'layer':return groupTable(1,3);
    case 'ct':return bars([['טבלה',100,blue],['אוויר',95,gold],['עם קיבוץ',Number((result('ct')*100).toFixed(2)),green]],100,'%');
    case 'rules':return svg(82,'זרם העבודה עד דירוג המפסק ועד ליכולת הכבלים',tag(3,21,81,'Ib',blue)+t(101,44,'≤')+tag(119,21,81,'In',gold)+t(221,44,'≤')+tag(241,21,86,'I′z,Σ',green));
    case 'trial':case 'closedMax':return copper(2)+bars([['יכולת כוללת',Number(result(v).toFixed(2)),green]],500);
    case 'min':case 'closedMin':return bars([['70 mm²',186,red],['95 mm²',224,v==='min'?green:red],['120 mm²',257,green]],result(v));
    case 'pick':return copper(1);
    case 'capacity':return bars([['עבודה',Number(result('current').toFixed(2)),blue],['מבטח',500,gold],['יכולת',result('capacity',1),green]],500);
    case 'pair':return cables(2,false)+groupTable(1,2);
    case 'twoCables':return bars([['שני כבלים',Number(eq.two.at(-1).match(/=([\d.]+)/)[1]),red],['שלושה',Number(result('trial').toFixed(2)),green]],500);
    case 'closed':return cables(3,true)+groupTable(0,3);
    case 'bundle':return bars([['שכבה אחת',result('capacity',1),green],['קיבוץ סגור',Number(eq.bundle.at(-1).match(/=([\d.]+)/)[1]),red]],500);
    case 'types':return table(['מבטח','I₂ / In'],[['נתיך 10 &lt; In ≤ 25',1.75],['נתיך מעל 25',1.6],['מא״ז',1.45],['מתכוונן',1.3]],3,1);
    case 'i2':return bars([['כוונון',500,blue],['זרם בדיקה',result('i2'),gold]],650);
    case 'limit':case 'closedTest':return bars([['זרם בדיקה',result('i2'),gold],['גבול',Number(result(v).toFixed(2)),green]],Number(result(v).toFixed(2)));
    case 'green':case 'yellow':case 'ack':{
      const ok=v==='green',color=ok?green:gold;
      return svg(112,'משגוח רפואי · '+row.label,dot(283,30,color,15)+t(193,36,ok?'בידוד תקין':'בידוד נמוך',color)+
        t(60,36,v==='yellow'?'צליל פועל':'שקט',ink,15)+rect(16,61,149,12,gold,.6)+rect(165,61,149,12,green,.65)+
        p('M165 52V83',ink,3)+dot(ok?262:84,67,ink,6)+t(165,103,'50 kΩ'));
    }
    case 'pe':case 'bond':return svg(151,'מהפס דרך מגע ההארקה אל מעטפת המכשיר',
      tag(5,4,93,'פס הארקה',green)+tag(116,4,95,'בית תקע',blue)+tag(229,4,96,'מעטפת',green)+
      l('M52 40V76H163',green)+dot(163,76,green,8)+p('M243 47H308V105H243Z',grey,3)+
      (v==='pe'?arrow(171,76,243,76,green)+t(148,112,'PE',green):p('M170 76H243',grey,2,'dash')+p('M52 94V110H163V94',blue,2)+t(107,137,'≤ 0.2 Ω',blue)));
    default:return '';
  }
}
export const shared={
  overload:['#thermal-trip'],short:['#magnetic-trip'],curve50:['#trip-curves figure','50'],curve80:['#trip-curves figure','80'],
  efficiency:['#efficiency-hours figure'],hours:['#working-hours ~ figure'],cores:['#cable-section'],each:['#parallel-cables ~ figure'],
  two:['ג','two'],one:['ג','one'],ok:['ד','ok'],fault:['ד','fault'],second:['ד','second'],normalIT:['ד','normal'],faultIT:['ד','fault']
};
export function renderVisual(el,row,{chapter,root,image,parts,setupDiagramViews,animate}){
  el.dataset.view=row.view;
  el.classList.toggle('en-run',animate);
  const entry=shared[row.view];
  if(entry){
    const [selector,state]=entry;
    const source=selector.startsWith('#')?root.querySelector(selector):parts[selector].node.querySelector('figure[data-study-view]');
    borrow(el,source,state,state ? setupDiagramViews : null,animate);
  }else{
    el.innerHTML=scan(image,chapter,row)+art(row,chapter);
  }
}
