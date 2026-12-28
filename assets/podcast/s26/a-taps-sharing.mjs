// The two transformers bridge the same busbars. All impedances and voltage
// drops below are referred to the secondary, never the raw difference B − C.
import {mint,sky,gold,pale,dim,lerp,text,dot,path,line,box,arrow,flow} from './board.mjs';

const ink='#102c42';
const coil=(x,y,c)=>[-17,17].map(dx=>`<circle cx="${x+dx}" cy="${y}" r="29" fill="none" stroke="${c}" stroke-width="5"/>`).join('');
const row=(x,y,title,val,c)=>text(x,y,title,pale,26)+text(x,y+43,val,c,33);
const junction=(x,y,c)=>dot(x,y,c,10)+dot(x,y,ink,4);

function pair(t){
  let out=text(360,42,'שני השנאים מזינים את שני העומסים',pale,30)
    +text(73,102,'B',sky)+text(348,102,'C',mint)+text(632,102,'D',gold)
    +line(73,125,73,315,sky,7)+line(348,125,348,315,mint,7)
    +flow('M22 220H73',t,sky);
  for(const [i,y] of [135,305].entries()){
    out+=flow(`M73 ${y}H162`,t,sky)+coil(208,y,sky)+flow(`M254 ${y}H348`,t,mint)
      +junction(73,y,sky)+junction(348,y,mint)+text(208,y-48,i?'T₂':'T₁',sky,29);
  }
  return out+flow('M348 135H632V194',t,gold)+arrow(632,194,632,214,gold,60,0,6)
    +flow('M348 305H462V333',t,mint)+arrow(462,333,462,353,mint,60,0,6)
    +text(563,253,'S₁ = 10 + j3',gold,31)+text(491,395,'S₂ = 30 + j9',mint,31)
    +text(169,395,'MVA',pale,28);
}

// The two equal branches deliberately retain their positions when switching
// from rating to actual load, voltage drop or tracing a single path.
function parallel(id,t){
  const weights=id==='weights',share=id==='share',trace=id==='paths';
  const focus=trace?Math.floor(t/3)%2:-1;
  let out=line(78,104,78,310,sky,8)+line(642,104,642,310,mint,8)
    +text(78,64,'B',sky,35)+text(642,64,'C',mint,35)
    +text(360,46,weights?'נתוני הלוחיות':share?'חלוקה שווה של ההספק':'מפל בכל שנאי בצד המשני',pale,30)
    +flow('M16 207H78',t,sky)+flow('M642 207H704',t,mint);
  for(const [i,y] of [112,302].entries()){
    const c=focus<0?sky:focus===i?gold:dim;
    const lead=(x,u)=>c===dim?line(x,y,u,y,c,5):flow(`M${x} ${y}H${u}`,t,c);
    out+=lead(78,171)+coil(217,y,c)+lead(263,642)+junction(78,y,sky)+junction(642,y,mint)
      +text(217,y+66,i?'T₂':'T₁',c,27);
    const label=weights?'35 MVA   ·   10%':share?'20 + j6 MVA':id==='drop-v'?'≈ 377 V':'≈ 0.377 kV';
    const panelY=trace?y+(i?-55:55):y;
    out+=box(295,panelY-33,304,66,ink,c,12)+text(447,panelY+11,label,trace?c:mint,32);
    if(i===focus){
      const u=Math.min(1,(t%3)/2.4);
      // Follow one route through the two junctions, then the other.
      const s=u*754,h=i?1:-1;
      const x=78+Math.min(564,Math.max(0,s-95)),v=207+h*Math.min(95,s,754-s);
      out+=dot(x,v,gold,12)+dot(x,v,ink,5);
    }
  }
  const note=weights?'אותו הספק נקוב ואותו מתח קצר':share?'יחד 40 מגה־ואט ו־12 מגה־ואר':trace?'בכל מסלול עוברים בשנאי אחד':id==='drop-v'?'לכל אחד משני השנאים':'מעבר לקילו־וולט בחלוקה באלף';
  return out+text(360,412,note,trace?gold:pale,26);
}

function addition(t,total){
  // Widths encode the relative contribution of each consumer to P and Q.
  let out=text(184,53,'S₁ = 10 + j3',gold,32)+text(536,53,'S₂ = 30 + j9',mint,32)
    +text(360,53,'+',pale,35);
  for(const [i,y] of [122,234].entries()){
    const gap=total?0:60*(1-lerp(t,i*.4,1.5));
    out+=text(49,y+27,i?'Q':'P',pale,32)
      +box(96,y-18,125,70,gold,'none',8)+box(226+gap,y-18,375,70,mint,'none',8)
      +text(159,y+28,i?'3':'10',ink,32)+text(414+gap,y+28,i?'9':'30',ink,32)
      +text(154,y+84,i?'MVAr':'MW',pale,25);
    if(total)out+=text(649,y+28,i?'12':'40',pale,32)
      +line(96,y+59,96+505*lerp(t,.25*i,.85),y+59,sky,3);
  }
  return out+text(360,394,total?'S = (40 + j12) MVA':'מחברים כל רכיב בנפרד',total?mint:pale,34);
}

function transformer(t,rating){
  const x=360,y=152;
  let out=text(360,41,rating?'לוחית מול עומס בפועל':'שנאי אחד · ערכים בצד המשני',pale,31)
    +text(80,114,'B',sky)+text(640,114,'C',mint)
    +flow('M80 152H314',t,sky)+coil(x,y,pale)+flow('M406 152H640',t,mint)
    +junction(80,y,sky)+junction(640,y,mint)
    +text(173,201,'161 kV',sky,31)+text(546,201,'Uₙ = 22 kV',mint,31);
  if(rating){
    out+=text(360,111,'uₖ = 10%',gold,31)
      +row(180,271,'הספק נקוב','Sₙ = 35 MVA',gold)
      +row(536,271,'עומס בפועל','20.88 MVA',mint)
      +box(70,357,580,34,ink,gold,6)
      +box(70,357,580*Math.hypot(20,6)/35*lerp(t,0,1.4),34,mint,'none',6);
  }else{
    out+=row(185,269,'רכיב פעיל','P = 20 MW',sky)+row(535,269,'רכיב היגבי','Q = 6 MVAr',mint)
      +text(185,385,'R ≈ 0 Ω',sky,32)+text(535,385,'X ≈ 1.382857 Ω',mint,30);
  }
  return out;
}

function impedance(id,t){
  const onlyZ=id==='magnitude',reactive=id==='reactive';
  const k=reactive?lerp(t,.12,1.65):0;
  // Keep |Z| fixed as the real-axis projection tends to zero. The opening
  // angle is illustrative because the copper losses are unknown.
  const angle=(42+48*k)*Math.PI/180;
  const x=92+231*Math.cos(angle),y=338-231*Math.sin(angle);
  let out=text(360,43,onlyZ?'גודל העכבה של שנאי אחד':reactive?'קירוב היגבי לפי עמוד 12':'הזווית להמחשה בלבד',pale,30)
    +arrow(54,338,363,338,dim,60,0,3)+arrow(92,371,92,78,dim,60,0,3)
    +text(350,376,'R',sky,28)+text(52,103,'X',mint,28)
    +path('M92 107 A231 231 0 0 1 323 338',dim,3,'stroke-dasharray="6 10"')
    +text(528,161,'|Z| ≈ 1.382857 Ω',gold,33);
  if(onlyZ){
    const a=angle*lerp(t,.05,1.45);
    return out+arrow(92,338,92+231*Math.cos(a),338-231*Math.sin(a),gold)
      +text(528,238,'22,000 V',mint,33)+text(528,308,'35 MVA',sky,33)
      +text(528,378,'uₖ = 10%',pale,30);
  }
  const base=reactive?1:lerp(t,0,.85),height=reactive?1:lerp(t,.85,.85);
  out+=line(92,338,92+base*(x-92),338,sky,8)+line(x,338,x,338-height*(338-y),mint,9)+arrow(92,338,x,y,gold,60,0,4)
    +dot(92,338,pale)+dot(x,y,gold,9)
    +text(528,246,reactive?'R ≈ 0 Ω':'R = ?',sky,34)
    +text(528,320,reactive?'X ≈ 1.382857 Ω':'X = ?',mint,32);
  return out+text(498,395,reactive?'Z ≈ jX':'Z = R + jX',pale,31);
}

function convert(t){
  let out=text(360,46,'מציבים בוולט, בוואט ובוואר',pale,31)
    +text(360,117,'22 kV = 22,000 V',gold,37);
  for(const [i,y] of [211,339].entries()){
    const c=i?mint:sky;
    out+=text(145,y+12,i?'Q = 6 MVAr':'P = 20 MW',c,30)
      +text(321,y-16,'×10⁶',gold,28)+arrow(263,y+7,379,y+7,gold,t,.34*i,5)
      +text(542,y+12,i?'6,000,000 var':'20,000,000 W',c,32);
  }
  return out;
}

function river(t){
  // Two alternative elevation profiles with common start and end levels.
  const top=93,bottom=313;
  let out=text(360,45,'שני ערוצים בין אותן נקודות גובה',pale,30)
    +line(62,top,658,top,dim,3,'stroke-dasharray="7 9"')
    +line(62,bottom,658,bottom,dim,3,'stroke-dasharray="7 9"')
    +text(67,80,'B',sky,29)+text(556,358,'C',mint,29)
    +line(650,top,650,bottom,gold,4)+path('M639 108L650 93L661 108M639 298L650 313L661 298',gold,4);
  for(const [i,c] of [sky,mint].entries()){
    const d=i?'M62 93 C158 310 302 313 556 313':'M62 93 C322 93 442 117 556 313';
    out+=path(d,ink,27)+path(d,c,17)+path(d,pale,6,`stroke-dasharray="6 39" stroke-dashoffset="${(-t*47)%45}"`);
  }
  return out+junction(62,93,pale)+junction(556,313,pale)
    +text(448,131,'ערוץ א׳',sky,27)+text(121,292,'ערוץ ב׳',mint,27)
    +text(360,399,'כל טיפה יורדת אותו הפרש גובה',gold,29);
}

export function sharing(scene,t){
  if(scene==='pair')return pair(t);
  if(['weights','share','drop-v','drop-t','paths'].includes(scene))return parallel(scene,t);
  if(scene==='sum'||scene==='total')return addition(t,scene==='total');
  if(scene==='rated'||scene==='drop-law')return transformer(t,scene==='rated');
  if(['magnitude','parts','reactive'].includes(scene))return impedance(scene,t);
  if(scene==='convert')return convert(t);
  if(scene==='river')return river(t);
  return '';
}
