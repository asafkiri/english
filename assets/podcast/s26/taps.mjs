import {mint,sky,gold,pale,dim,lerp,text,dot,path,line,box,arrow,flow,polar,highlight} from './board.mjs';
import {transformer} from './taps-transformer.mjs';
import rows from './times3.mjs?v=tap26b';
export {rows};
// The booklet panel already displays these exact lines from the shared solution.
export const originalLines=new Set([5, 7, 12, 17, 23, 40, 43, 45, 48, 51, 77, 78, 80, 85, 92]);
export const sections=[[0,'פתיחה'],[53,'א׳'],[434,'ב׳'],[674,'ג׳'],[780,'סיכום']];
export const sizes=[[670,813]];

// Coordinates on the single original page. Reuse the same regions in the
// full question and the magnified excerpt. Scene IDs are not audio seconds.
const areas={
 network:[119,299,498,275], A:[139,301,74,89], B:[149,432,82,34],
 BC:[207,407,205,39], CD:[436,407,146,39], D:[560,426,57,40],
 last:[549,452,49,119], middle:[397,452,48,119], local:[174,452,50,116],
 total:[122,404,51,21], limit:[191,669,160,21], power:[343,621,310,22],
 first:[132,67,526,23], outer:[402,68,16,20], inner:[422,68,16,20],
 cableCD:[388,97,270,23], copper:[488,97,170,23], insulation:[87,97,80,23],
 burial:[167,97,101,23], rho:[386,132,272,25], reactance:[384,192,83,21],
 transformer:[116,214,534,25], nominal:[116,214,231,25], iron:[480,214,101,25],
 windings:[356,214,112,25], impedance:[580,214,69,25], taps:[265,268,362,25],
 supply:[351,738,198,19], percent:[367,761,41,22],
 a:[30,692,598,21], b:[160,715,465,20], c:[15,761,610,43]
};
function focus(s){
 if(s<53) return s<27?['network']:s<33?['A']:s<38?['B']:s<43?['BC']:['CD','D'];
 if(s<95) return s<66?['a']:s<72?['B']:s<78?['B','D']:['limit'];
 if(s<149) return s<102?['middle','last']:s<107?['CD','last']:s<113?['middle']:s<120?['BC','middle','last']:['total','local'];
 if(s<186) return s<162?['first']:s<168?['outer']:s<173?['inner']:s<179?['first']:['cableCD'];
 if(s<236) return s<192?['first','copper']:s<199?['copper']:s<205?['first']:s<218?['rho']:s<225?['insulation','burial']:['insulation'];
 if(s<268) return ['power'];
 if(s<344){
  if(s<274) return ['rho'];
  if(s<282) return ['reactance'];
  if(s<293) return ['BC','CD'];
  if(s<300) return ['rho','BC','CD'];
  if(s<310) return ['reactance','BC','CD'];
  if(s<320) return ['first','rho','BC'];
  if(s<329) return ['cableCD','CD'];
  return s<334?['reactance','BC']:s<336?['reactance','CD']:['reactance','BC','CD'];
 }
 if(s<391) return s<376?['power']:s<383?['CD','last']:['BC','middle','last'];
 if(s<434) return s<397?['limit']:s<405?['CD']:s<416?['BC']:s<425?['B','a']:['limit'];
 if(s<458) return s<441?['b']:s<450?['supply']:['B','taps'];
 if(s<546) return s<469?['nominal']:s<487?['windings']:s<494?['iron']:s<510?['impedance']:s<523?['transformer']:s<536?['total','power']:['B'];
 if(s<620) return s<589?['taps','supply']:['taps','limit'];
 if(s<674) return s<660?['copper','rho']:['supply','taps'];
 if(s===780) return ['a','B'];
 if(s===790) return ['b','taps'];
 if(s===813) return ['copper','rho'];
 return s===696?['percent']:['c'];
}
const boxes=keys=>keys.map(k=>highlight(areas[k])).join('');
export function marks(s){return [[0,boxes(focus(s))]]}

// Match the nested viewport to the crop. No letterboxing can expose other
// printed lines behind the diagram or labels, even on narrow screens.
function paper(image,[x,y,w,h],keys,top=0,width=720){
 return `<svg x="${(720-width)/2}" y="${top}" width="${width}" height="${width*h/w}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><image width="670" height="813" href="${image}" preserveAspectRatio="none"/>${boxes(keys)}</svg>`;
}
function opening(s,image){
 if(s===0) return paper(image,[111,294,520,293],[],10);
 return paper(image,[111,294,520,293],focus(s),10);
}
const nodes=[135,365,595];
function feeder(s,t,image){
 const current=s>=95,back=s>=72&&!current;
 let out=s===53?paper(image,[21,685,622,36],['a'],10)
  :text(360,50,current?'כיוון הזרם':back?'חישוב המתח מימין לשמאל':'המתח הדרוש ביציאת השנאי',gold);
 out+=line(18,185,595,185,dim,6);
 if(current){
  if(s>=102) out+=flow('M365 185H595V311',t);
  if(s>=107) out+=flow('M365 185V311',t);
  if(s>=113) out+=flow('M135 185H365',t);
  if(s>=120) out+=flow('M135 185V311',t,gold);
  if(s>=134) out+=flow('M18 185H135',t);
  if(s>=102) out+=text(480,149,'300 A',mint);
  if(s>=113) out+=text(250,149,'600 A',mint);
  if(s>=120) out+=text(69,149,'1000 A',s>=134?mint:gold,27);
 }else{
  if(back) out+=arrow(590,185,375,185,gold,t)+arrow(360,185,145,185,gold,t,.85);
  out+=text(135,103,'U(B) = ?',mint,35)+text(595,103,s>=82?'400 V':s>=78?'≥ 400 V':'?',gold,35);
 }
 return out+nodes.map((x,i)=>{
  const on=current&&(i===2?s>=102:i===1?s>=107:s>=120);
  const color=on?(i?mint:gold):current?dim:sky;
  return arrow(x,185,x,320,color,60,0,6)+dot(x,185,color,9)
   +text(x-21,237,'BCD'[i],pale,32,'end')
   +text(x,378,i?'300 A':'400 A',on?color:pale,35);
 }).join('');
}
function conductors(s,t){
 const n=s<179?4:2;
 let out=text(360,54,n===4?'BC':'CD',gold,38)
  +text(285,112,n+' ×',s===162?gold:pale,34)
  +text(460,112,'(4 × 240 mm²)',s===168?gold:pale,34);
 for(let i=0;i<n;i++){
  const x=360+170*(i-(n-1)/2);
  out+=dot(x,236,s===162?gold:dim,76)+dot(x,236,'#102539',69);
  for(let j=0;j<4;j++){
   const active=s>=173&&j===0;
   const grow=active?lerp(t,i*.12,.45):s===168?lerp(t,j*.13,.4):1;
   out+=dot(x-28+56*(j%2),208+56*(j>>1),active?mint:s===168?gold:sky,16+8*grow);
  }
  if(s===162) out+=text(x,359,i+1,gold,34);
 }
 return out+text(360,410,s===162?'ארבעה כבלים במקביל':s===168?'ארבעה גידים בכל כבל':s>=173?'בכל כבל מסמנים את אותו מופע':'סופרים בנפרד כבלים וגידים',s>=173?mint:pale,30);
}
function materials(s,t,image){
 const crop=s<192?[76,58,590,69]:s<199?[375,87,290,43]:s<205?[121,56,545,42]:s<218?[375,122,290,47]:[75,84,312,48];
 const showBC=s>=205, showCD=s>=192;
 let out=paper(image,crop,focus(s),15);
 if(s>=218){
  out+=text(360,196,'90°C',gold,50)+line(160,253,560,253,dim,5);
  for(let i=0;i<4;i++)out+=dot(225+90*i,316,sky,31)+dot(225+90*i,316,'#102539',22);
  return out+text(360,404,s===218?'הכבלים טמונים באדמה':'טמפרטורת העבודה לא נמסרה',mint,31);
 }
 const hot=s>=199?0:1;
 for(let i=0;i<2;i++){
  const x=nodes[i],c=i===hot?gold:dim;
  out+=line(x,226,x+230,226,c,8)+text(x+115,187,i?'CD':'BC',c===gold?gold:pale,34);
  if(s>=192&&i===hot) out+=flow('M'+x+' 226h230',t,gold);
  out+=text(x+115,330,i?(showCD?'נחושת':'?'):(showBC?'חמרן':'?'),i?sky:mint,35);
 }
 return out+nodes.map((x,i)=>dot(x,226,pale,9)+text(x,275,'BCD'[i])).join('')
  +text(360,406,s<192?'בודקים כל קטע בנפרד':s<196?'כתוב בשאלה':s<199?'Cu  ·  1/57':s<205?'החומר בקטע הראשון אינו מצוין': 'Al  ·  1/34',gold,32);
}

function angle(s,t){
 const phi=Math.acos(.82)*180/Math.PI, angle=-phi*lerp(t,0,.9);
 const [endX,endY]=polar(93,123,286,s===236?angle:-phi);
 const [ax,ay]=polar(93,123,87,s===236?angle:-phi);
 let out=arrow(93,123,638,123,sky)+text(665,135,'U',sky,35)
  +arrow(93,123,endX,endY,mint)+text(366,307,'I',mint,35)
  +path('M180 123 A87 87 0 0 1 '+ax+' '+ay,gold,4)+text(223,172,'φ',gold,31)
  +text(360,55,s<246?'cos φ = 0.82':'φ ≈ 34.92°',gold,36);
 if(s===236) return out+text(360,399,'הזרם מפגר אחרי המתח',pale,33);
 if(s===255) return out+box(100,344,520,70,'#142f44',mint)+text(360,389,'sin φ ≈ 0.57236352',mint,36);
 const keys=s<250?['DEG','SHIFT','COS','0.82','=']:['SIN','Ans','='];
 const pitch=s<250?136:175;
 return out+keys.map((key,i)=>{
  const x=360+pitch*(i-(keys.length-1)/2),c=i===Math.min(keys.length-1,Math.floor(t/.6))?gold:sky;
  return box(x-60,345,120,67,'#142f44',c)+text(x,389,key,c,30);
 }).join('');
}
function cableValues(s,t,image){
 const xMode=s===274||s===300||s>=329;
 const first=s<320||s===329, both=s<310||s>=336;
 const category=xMode?'X':'R';
 let out='';
 if(s===268||s===293) out=paper(image,[377,125,289,40],['rho'],18);
 else if(s===274||s===300) out=paper(image,[377,188,96,28],['reactance'],12,332);
 else if(s===282) out=text(360,64,'R  ·  m                 X  ·  km',gold,38);
 else out=text(360,60,xMode?'X₀ = 0.08 Ω/km':first?'BC  ·  Al  ·  ρ = 1/34 Ω·mm²/m':'CD  ·  Cu  ·  ρ = 1/57 Ω·mm²/m',gold,32);
 // The two bundles carry the same phase over 4 or 2 parallel paths.
 const y=222;
 for(let i=0;i<2;i++){
  const x=nodes[i], n=i?2:4, active=both||i===(first?0:1), c=active?mint:dim;
  const len=xMode?(i?'0.1 km':'0.2 km'):(i?'100 m':'200 m');
  out+=text(x+115,160,len,active?sky:dim,30);
  for(let k=0;k<n;k++){
   const level=y+22*(k-(n-1)/2);
   const d='M'+x+' '+y+'l29 '+(level-y)+'h172L'+(x+230)+' '+y;
   out+=path(d,c,4);
   if(active) out+=path(d,pale,3,'stroke-dasharray="5 46" stroke-dashoffset="'+(-t*51%51)+'"');
  }
  out+=text(x+115,310,n+' × 240 mm²',active?pale:dim,29);
 }
 out+=nodes.map((x,i)=>dot(x,y,pale,9)+text(x,275,'BCD'[i],sky,29)).join('');
 if(s<310) return out+text(360,399,s===282?'יחידות האורך נקבעות לפי הנתון':xMode?'היגב לפי אורך בקילומטרים':'התנגדות לפי אורך במטרים',gold,30);
 const value=s>=338?['4 mΩ','4 mΩ']:s>=329?['?','?']:[s>=314?'6.127 mΩ':'?',s>=323?'3.655 mΩ':'?'];
 return out+[0,1].map(i=>{
  if(i===1&&s<320||s===329&&i===1)return '';
  return text(187+346*i,395,category+' '+(i?'CD':'BC')+' = '+value[i],both||i===(first?0:1)?mint:pale,31);
 }).join('');
}
function projection(s,t){
 // Tip-to-tail R·I and jX·I. Their projections onto the voltage axis add.
 const phi=Math.acos(.82)*180/Math.PI;
 const [x,y]=polar(75,145,285,-phi), [u,v]=polar(x,y,173,90-phi);
 const dashed='stroke-dasharray="7 8"';
 let out=arrow(75,145,649,145,sky)+text(674,157,'U',sky,34)
  +arrow(75,145,x,y,mint,s===344?t:60)+text(142,256,'RI',mint,34)
  +arrow(x,y,u,v,gold,s===344?t:60,.9)+text(402,269,'jXI',gold,32);
 if(s>=360){
  out+=line(x,145,x,y,dim,3,dashed)+line(u,145,u,v,dim,3,dashed)
   +line(75,145,x,145,mint,8)+line(x,145,u,145,gold,8)
   +text(183,104,'RI cos φ',mint,29)+text(390,104,'XI sin φ',gold,29);
 }
 const cd=s<383, result=s===379||s===387;
 if(s>=376) out+=text(360,398,(cd?'CD  ·  300 A':'BC  ·  600 A')+(result?(cd?'  ·  2.747 V':'  ·  7.601 V'):''),mint,35);
 else out+=text(360,397,s<360?'מפל המתח על ההתנגדות ועל ההיגב':s===360?'מחברים את שני ההיטלים':'מכפילים בשורש שלוש למתח שלוב',pale,31);
 return out;
}
function voltage(s,t){
 const forward=s===425;
 const pts=[[118,146],[357,258],[600,314]],values=['410.35 V','402.75 V','400 V'];
 let out=text(360,49,forward?'בדיקה מהמקור אל הקצה':'מהקצה אל המקור',gold,34);
 for(const i of [1,0]){
  if(s<(i?397:405)) continue;
  const [x,y]=pts[i], [u,v]=pts[i+1];
  const a=forward?[x,y,u,v]:[u,v,x,y];
  out+=arrow(...a,forward?gold:sky,forward||s===(i?397:405)?t:60,forward?i*.8:0)
   +text((x+u)/2,(y+v)/2+50,(forward?'−':'+')+(i?'2.747 V':'7.601 V'),forward?gold:sky,27);
 }
 return out+pts.map(([x,y],i)=>dot(x,y,mint,9)+text(x,405,'BCD'[i],pale,35)
  +text(x,y-37,s>=[408,400,391][i]?values[i]:'?',mint,33)).join('');
}
function sourceVoltage(s,t,image){
 const input=s===441;
 let out=paper(image,input?[330,732,244,26]:[146,710,494,51],focus(s).filter(k=>k==='b'||k==='supply'),14);
 if(s===450) out=text(360,56,'לפני ואחרי המפל הפנימי',gold,31);
 out+=line(73,234,305,234,sky)+line(415,234,647,234,mint)
  +path('M380 234a47 47 0 1 1 -94 0a47 47 0 1 1 94 0M434 234a47 47 0 1 1 -94 0a47 47 0 1 1 94 0',pale,5)
  +dot(73,234,sky)+dot(647,234,mint)+text(73,192,'A',sky,35)+text(647,192,'B',mint,35);
 if(s===450) return out+arrow(626,331,336,331,gold,t)+text(465,400,'410.35 V + ΔUₜ',gold,35);
 return out+text(162,344,input?'22.32 kV':'מתח הזנה',input?gold:sky,35)+text(563,344,'410.35 V',mint,35);
}
function lossChart(s,t){
 const fixedI=s===740||s===744||s===774||s===803;
 const fixedZ=s===749||s===754;
 const ratio=fixedI?1:fixedZ?1.025:1/1.025;
 const showCurrent=s>=720&&s!==749,showLoss=s>=731&&s!==740&&s!==749;
 const title=fixedI?'זרם קבוע':fixedZ?'עכבה קבועה':s<709?'עלייה במתח אצל הצרכנים':'הספק ומקדם הספק קבועים';
 const reference=151,base=336,height=base-reference;
 let out=text(360,47,title,gold,34);
 for(const [i,value] of [1.025,ratio,ratio*ratio].entries()){
  const x=162+210*i, c=i===0?sky:i===1?mint:gold;
  const visible=i===0||(i===1?showCurrent:showLoss);
  if(visible){
   const animate=i===0?s===674:i===1?[720,740,754,763,774,799,803].includes(s):[731,744,754,763,774,799,803].includes(s);
   const h=height*(1+(value-1)*(animate?lerp(t,0,.85):1));
   out+=box(x-60,base-h,120,h,c)+text(x,107,(value*100).toFixed(2)+'%',c,31);
  }else out+=text(x,256,s===717&&i===1?'↓':'?',c,49);
  out+=text(x,391,['מתח','זרם','הפסדים'][i],pale,32);
 }
 // The reference label has a dedicated left margin and its own baseline.
 return out+line(96,reference,686,reference,'#668194',3,'stroke-dasharray="10 8"')
  +text(43,reference+9,'100%',pale,25);
}
function closing(s,t){
 if(s===780) return voltage(416,t);
 if(s===790) return transformer(613,60);
 if(s===798||s===799||s===803){
  const active=s===803?1:0;
  return text(360,57,'הפסדי המוליכים כשהמתח עולה ב־2.5%',gold,32)
   +['הספק ומקדם הספק קבועים','זרם קבוע'].map((label,i)=>{
    const x=60,y=96+i*155,c=i===active?mint:dim;
    const show=i===0?s>=799:s>=803;
    return box(x,y,600,132,'#102536',c)+text(360,y+46,label,pale,30)
     +text(360,y+104,show?(i?'ללא שינוי':'ירידה של 4.82%'):'?',i===active?mint:sky,34);
   }).join('');
 }
 const load=s===818;
 return text(360,51,'אילו הנחות משנות את התוצאה?',gold,33)
  +box(33,89,654,134,'#102536',load?dim:mint)
  +text(360,140,'חומר הכבל בקטע האחרון',pale,31)
  +text(360,194,s===810?'Cu   /   Al':'Cu   410.35 V      Al   411.40 V',sky,31)
  +box(33,249,654,134,'#102536',load?mint:dim)
  +text(360,300,'מה נשאר קבוע בעומס?',pale,31)
  +text(360,356,load?'הספק קבוע או זרם קבוע':'?',mint,32);
}
export function draw(s,t,images){
 const image=images[0];
 if(s<53) return opening(s,image);
 if(s<149) return feeder(s,t,image);
 if(s<186) return conductors(s,t);
 if(s<236) return materials(s,t,image);
 if(s<268) return angle(s,t);
 if(s<344) return cableValues(s,t,image);
 if(s<391) return projection(s,t);
 if(s<434) return voltage(s,t);
 if(s<458) return sourceVoltage(s,t,image);
 if(s<674) return transformer(s,t);
 if(s===674) return paper(image,[9,754,624,53],['c'],15)+text(360,163,'מתח הצרכנים',pale,33)
  +text(155,306,'100%',sky,42)+arrow(250,290,460,290,gold,t)+text(566,306,'102.5%',mint,42);
 if(s===696) return paper(image,[9,754,624,53],['percent'],15)+text(360,179,'נתון בסעיף ג׳',gold,32)
  +text(360,261,'U₂ = 1.025 × U₁',mint,43)+text(360,362,'שינוי המתח נמדד אצל הצרכנים',pale,31);
 if(s<780) return lossChart(s,t);
 return closing(s,t);
}
