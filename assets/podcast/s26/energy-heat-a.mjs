// אביב 2026 א׳ · 2ב׳. The clock is local to each narration cue.
// Sections and table currents refer to one phase conductor of one cable.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,flow} from './board.mjs';

const ink='#173448',navy='#0b1c2a',earth='#392f2b',dash='stroke-dasharray="8 8"';
const c=.91*1.05*.60,required=500/(4*c),capacity=4*219*c,limit=1.45*capacity;
const amps=n=>n.toFixed(2)+' A';
const fade=(s,k)=>`<g opacity="${k}">${s}</g>`;
const sym=(letter,sub)=>letter+'<tspan dy="7" font-size="72%">'+sub+'</tspan><tspan dy="-7"> </tspan>';
const ib=sym('I','b'),inn=sym('I','n'),iz=sym('I','z'),sum=sym('I′','z,Σ'),i2=sym('I','2');

function ground(y,h){
  let out=box(16,y,688,h,earth,'none',5)+line(16,y,704,y,'#98c590',5);
  for(let i=0;i<8;i++){
    const x=i*87+38;
    out+=path(`M${x} ${y}l-8 -10m8 10l5 -14`,'#98c590',3);
    for(let j=0;j<3;j++)out+=path(`M${x+(j%2)*32} ${y+(j+.6)*h/3}l13 -4`,'#675344',4);
  }
  return out;
}
function route(t){
  const d='M105 176V262Q105 281 124 281H596Q615 281 615 262V176';
  let out=ground(191,143)+path(d,navy,22)+flow(d,t,sky);
  out+=box(40,54,130,128,ink,sky)+text(105,96,'רשת',sky,30)+text(105,149,'400 V',pale,29)
    +box(538,54,154,128,ink,mint)+text(615,96,'לוח ראשי',mint,28)
    +path('M565 132H665M577 132V160M615 132V160M653 132V160',mint,5)
    +path('M105 223H615M121 215L105 223L121 231M599 215L615 223L599 231',gold,4)
    +box(292,200,136,47,earth)+text(360,234,'115 m',gold,34);
  return out+text(360,116,'הזנת הלוח',pale,33)+text(360,384,'כבלים טמונים ישירות באדמה',gold,30);
}

// Cross-sections show the three phase cores. The heat contours illustrate
// overlapping thermal fields only, without assuming a measured temperature.
function cable(x,y,r){
  let out=dot(x,y,sky,r)+dot(x,y,navy,r*.90);
  for(const a of [-90,30,150]){
    const u=x+.45*r*Math.cos(a*Math.PI/180),v=y+.45*r*Math.sin(a*Math.PI/180);
    out+=dot(u,v,'#7894ad',r*.34)+dot(u,v,pale,r*.23);
  }
  return out;
}
function soil(id,t){
  const single=id==='soil'||id==='heating',warm=id!=='soil';
  const move=id==='grouping'?lerp(t,0,1.8):1;
  const count=single?1:4,r=single?66:53,spacing=2*r+60*(1-move);
  const xs=Array.from({length:count},(_,i)=>360+(i-(count-1)/2)*spacing);
  const heading={soil:'שיטה ל״א · כבל רב־גידי בקרקע',heating:'החום עובר מהכבל לקרקע',
    grouping:'שדות החום של כבלים סמוכים',parallel:'ארבעה כבלים זהים במקביל',kg:'טבלה 5 · ארבעה כבלים צמודים'};
  let out=text(360,44,heading[id],pale,32)+ground(90,226);
  if(warm)for(const x of xs){
    for(let i=0;i<3;i++){
      const p=(t*.40+i/3)%1;
      out+=fade(dot(x,202,gold,r+45*p),.13*(1-p))
        +`<circle cx="${x}" cy="202" r="${r+45*p}" stroke="${gold}" stroke-width="3" opacity="${.64*(1-p)}" fill="none"/>`;
    }
  }
  xs.forEach((x,i)=>{out+=cable(x,202,r);if(!single)out+=text(x,296,String(i+1),pale,26);});
  if(id==='soil'){
    out+=text(151,177,'חמרן',sky,28)+text(151,216,'Al',pale,33)+text(567,177,'בידוד',sky,28)
      +text(567,216,'XLPE',pale,33)+line(206,202,302,202,sky,3)+line(418,202,514,202,sky,3)
      +fade(text(360,381,'טבלת העמסה 90.6',mint,32),lerp(t,0,1.1));
  }else if(id==='heating'){
    out+=text(150,174,'קרקע',gold,28)+text(150,224,'40 °C',pale,34)
      +text(564,174,'גבול הבידוד',gold,27)+text(564,224,'90 °C',pale,34)
      +text(360,381,'מתאימים את הזרם לתנאי ההתקנה',mint,28);
  }else if(id==='kg'){
    out+=text(542,376,'עמודת רווח אפס',gold,28)+text(182,379,'a = 0  →  0.60',mint,32);
  }else out+=text(360,381,id==='parallel'?'אותו חומר, אורך, חתך וחיבורים':'ככל שמתקרבים פיזור החום נפגע',gold,29);
  return out;
}

function corrections(id,t){
  const temp=id==='kt';
  const rows=temp?[[30,'1.00'],[35,'0.96'],[40,'0.91']]:[[2.5,'1.00'],[2,'1.05'],[1.5,'1.10']];
  const select=temp?2:1;
  let out=text(360,42,temp?'טבלה 2 · טמפרטורת הקרקע':'טבלה 3 · התנגדות תרמית של הקרקע',pale,30)
    +text(223,105,temp?'בידוד 90°C':'מקדם תיקון',sky,28)
    +text(504,105,temp?'קרקע':'K·m/W',sky,28)
    +line(360,68,360,302,dim,2)+line(84,124,636,124,dim,2);
  rows.forEach(([v,a],i)=>{
    const y=162+i*60,on=i===select,k=lerp(t,0,.9);
    if(on)out+=box(620-520*k,y-35,520*k,51,'#1b4e50','none',8);
    out+=text(504,y,temp?v+' °C':v.toFixed(1),on?gold:pale,32)
      +text(223,y,a,on?mint:pale,32);
  });
  return out+text(360,369,temp?'קרקע חמה יותר מפחיתה את הזרם המותר':'התנגדות נמוכה יותר משפרת את פיזור החום',gold,27);
}
function factors(id,t){
  const done=id==='factor';
  const labels=['טמפרטורה','קרקע','קיבוץ'];
  let out='';
  for(let i=0;i<3;i++){
    const x=135+i*225,k=done?1:lerp(t,1.2*i,.6);
    out+=fade(text(x,52,labels[i],pale,28)+text(x,117,['0.91','1.05','0.60'][i],gold,42),.25+.75*k);
    if(i)out+=text(x-113,115,'×',sky,34);
  }
  const k=done?lerp(t,0,1.2):0;
  out+=text(360,196,done?'מקדם משוקלל':'מכפלת מקדמי התיקון',pale,30)
    +text(360,252,done?'c = '+c.toFixed(4):'c = ?',mint,40)
    +box(54,284,612,36,ink,dim,5)+box(54,284,612*(1-k*(1-c)),36,mint,'none',5);
  if(done)out+=fade(text(360,377,'לכל כבל נשארו 57.33% מזרם הטבלה',pale,29),k);
  return out;
}

function threshold(id,t){
  const known=id==='required',start=id==='threshold';
  let out=text(360,43,'זרם טבלה נדרש לכבל אחד',pale,32)
    +box(273,63,174,53,ink,gold)+text(360,101,'500 A',gold,35)
    +path('M360 116V145M102 145H618',sky,5);
  for(let i=0;i<4;i++){
    const x=102+172*i;
    out+=line(x,145,x,173,sky,4)+dot(x,145,sky,6)
      +fade(cable(x,200,28)+text(x,271,start?'?':'125 A',gold,30),.3+.7*lerp(t,.2*i,.6));
  }
  out+=text(360,323,start?'ארבעה מסלולים שווים':'כושר נדרש לכל כבל אחרי תיקון',pale,27);
  const eq=start?iz+' × 0.5733 ≥ 500 / 4':known?iz+' ≥ '+amps(required):iz+' ≥ 500 / (4 × 0.5733)';
  return out+text(360,385,eq,mint,35);
}
function selection(id,t){
  const thin=id==='thin',x=55+2.55*required;
  let out=text(360,42,'טבלה 90.6 · חמרן תלת־מופעי',pale,31)
    +text(360,91,'סף הבחירה לכבל אחד',gold,26)
    +text(x,131,amps(required),gold,27);
  for(const [i,[a,current]] of [[150,195],[185,219]].entries()){
    if(i&&thin)continue;
    const y=181+108*i,k=(thin||i)?lerp(t,0,1.15):1,color=i?mint:pink;
    out+=text(55,y,a+' mm²',pale,32,'start')+text(479,y,current+' A',color,32,'end')
      +box(55,y+16,612,26,ink)+box(55,y+16,2.55*current*k,26,color);
  }
  out+=line(x,141,x,339,gold,3,dash);
  return out+text(360,385,thin?'195 A &lt; 218.04 A':'219 A ≥ 218.04 A',thin?pink:mint,34);
}

function checks(t){
  let out=text(360,44,'תקנה 6 · שתי בדיקות להעמסת יתר',sky,31);
  const captions=['התאמת המפסק לכבלים','בדיקת זרם השימוט'];
  for(let i=0;i<2;i++){
    const y=128+i*160;
    out+=fade(dot(629,y+18,sky,32)+text(629,y+29,i+1,navy,31)
      +text(323,y,captions[i],pale,29)+text(323,y+65,i?i2+' ≤ 1.45 × '+sum:ib+' ≤ '+inn+' ≤ '+sum,gold,38),.32+.68*lerp(t,.7*i,.7));
  }
  return out+line(75,234,660,234,dim,2);
}
function addCables(id,t){
  const complete=id==='corrected';
  let out=text(360,45,'כושר ההעמסה אחרי תיקון',pale,33);
  for(let i=0;i<4;i++){
    const x=114+i*164;
    out+=cable(x,118,46)+text(x,207,'219 A',sky,31)
      +line(x,228,x,252,dim,3)+box(36+162*i,258,159,27,ink)
      +box(36+162*i,258,159*(complete?1:lerp(t,i*.37,.65)),27,mint);
  }
  out+=text(360,329,'4 × 219 × 0.5733',gold,35);
  return out+(complete?text(360,382,sum+' ≈ '+amps(capacity),mint,36):'');
}
function rule(id,t){
  const first=id==='rule'||id==='iz-check',known=id==='iz-check'||id==='verified';
  const rows=first?[[ib,'זרם העבודה',435.47,sky],[inn,'דירוג המפסק',500,gold],[sum,'כושר מתוקן',capacity,mint]]:
    [[i2,'זרם שימוט',650,sky],['1.45 × '+sum,'גבול הבדיקה',limit,gold]];
  let out=text(360,49,first?ib+' ≤ '+inn+' ≤ '+sum:i2+' ≤ 1.45 × '+sum,pale,38);
  rows.forEach(([s,label,a,color],i)=>{
    const y=112+(first?90:114)*i,number=known||(!first&&(i===0?id!=='test':id==='allowable'));
    const width=610*a/(first?525:770);
    out+=text(660,y,label,color,28,'start')
      +text(56,y,number?(Number.isInteger(a)?a+' A':amps(a)):s,pale,31,'start')
      +box(55,y+16,610,21,ink)+box(55,y+16,width*(known?1:lerp(t,i*.35,.95)),21,color);
  });
  const caption={'iz-check':'435.47 ≤ 500 ≤ 502.21',trip:'1.3 × 500 = 650 A',
    allowable:'1.45 × 502.2108 ≈ 728.21 A',verified:'650 A ≤ 728.21 A',test:'לפי סוג המבטח וזרם השימוט'};
  if(caption[id])out+=text(360,first?383:351,caption[id],known?mint:gold,33);
  if(known)out+=path(first?'M588 377l12 12 25 -30':'M566 337l12 12 25 -30',mint,6,
    `pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,0,1)}"`);
  return out;
}

function layout(id,t){
  const alt=id==='alternate',n=alt?3:4,area=alt?300:185,kg=alt ? .65 : .60,table=alt?286:219;
  let out=text(360,42,alt?'חלופה · שלושה כבלים':'חוזרים לארבעה כבלים',pale,31)
    +ground(88,153);
  const r=alt?67:53;
  for(let i=0;i<n;i++){
    const x=360+(2*i-n+1)*r;
    out+=fade(cable(x,165,r),.25+.75*lerp(t,i*.21,.65));
  }
  out+=text(360,284,n+' × '+area+' mm²',sky,35)
    +text(360,335,n+' × '+table+' × 0.91 × 1.05 × '+kg.toFixed(2),gold,31);
  return out+text(360,385,amps(n*table*.91*1.05*kg)+' ≥ 500 A',mint,35);
}

export function heatScene(id,t=60){
  switch(id){
    case 'route':return route(t);
    case 'soil':case 'heating':case 'grouping':case 'parallel':case 'kg':return soil(id,t);
    case 'kt':case 'kr':return corrections(id,t);
    case 'product':case 'factor':return factors(id,t);
    case 'threshold':case 'solve':case 'required':return threshold(id,t);
    case 'thin':case 'iz-table':return selection(id,t);
    case 'checks':return checks(t);
    case 'capacity':case 'corrected':return addCables(id,t);
    case 'rule':case 'iz-check':case 'test':case 'trip':case 'allowable':case 'verified':return rule(id,t);
    case 'alternate':case 'back-four':return layout(id,t);
    default:return '';
  }
}
