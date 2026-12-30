import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow} from './board.mjs';

// Original scene IDs stay fixed even when a cut shifts the cue's playback time.
// Compute the bar lengths and labels from the same unrounded per-phase data.
const resistance = (1 / 34) * 500 / 25;
const levels = [600,1200,2000].map((kw,i)=>{
  const hours = [12,8,4][i];
  const current = [.85,.92].map(pf=>kw / (Math.sqrt(3) * 12.6 * pf));
  const loss = current.map(amps=>3 * amps ** 2 * resistance / 1000);
  return {kw,hours,current,loss,saved:(loss[0]-loss[1])*hours};
});
const daily = levels.reduce((sum,row)=>sum+row.saved,0);
const annual = daily * 5 * 50;
const panel = '#10273b', active = '#183e51';
const dashed = 'stroke-dasharray="6 9"';
const color = [gold,mint];

function feeder(s,t){
  const single = s>=656, heat = s>=610;
  const progress = lerp(t,0,1.1);
  const left = 111, right = 609;
  let out = text(360,35,s<616?'כבל ההזנה של המפעל':
    single?'התנגדות של גיד אחד':'שלושה גידי חמרן',sky,30);
  if(s>=623){
    out+=path('M111 94V70H609V94',dim,3)
      +line(left,70,left+(right-left)*(s===623?progress:1),70,sky,3)
      +box(300,49,120,42,'#091827')+text(360,81,'500 m',pale,29);
  }
  out+=box(13,104,97,209,panel,dim)+box(610,104,97,209,panel,dim)
    +text(62,218,'רשת',sky,30)+text(658,218,'מפעל',mint,28);
  for(let i=0;i<3;i++){
    const y=144+i*65, on=!single||i===0;
    const c=on?sky:dim;
    // In AC the phase currents alternate. The moving marks illustrate
    // direction and the 120° offsets, not the speed of energy transfer.
    const shift=14*Math.sin(t*3-i*2*Math.PI/3);
    out+='<g opacity="'+(on?1:.32)+'">'+line(left,y,right,y,c,17)
      +line(left,y,right,y,'#233d53',12)
      +box(126,y-20,48,40,panel,c,6)+text(150,y+9,'L'+(i+1),pale,25);
    for(let j=0;j<10;j++)out+=dot(203+j*42+shift,y,mint,5);
    if(heat&&on){
      const k = s===610?progress:1;
      out+=line(231,y,231+264*k,y,gold,4);
      for(let j=0;j<6;j++){
        const x=241+j*48, h=(t*.7+j*.35+i*.2)%1;
        out+=path('M'+x+' '+(y-12-h*18)+'q-7 -6 0 -12t0 -12',pink,4,'opacity="'+(k*(1-h))+'"');
      }
    }
    out+='</g>';
  }
  if(s<616)return out+text(360,369,'12.6 kV',pale)
    +text(360,407,heat?'חלק מהאנרגיה הופך לחום':s>=604?'לכל גיד יש התנגדות':'שלושה מופעים',heat?pink:sky,27);
  if(s<635){
    for(let i=0;i<3;i++){
      const x=66+i*65;
      out+=dot(x,369,dim,29)+dot(x,369,sky,22);
      if(s>=621)out+=dot(x,369,mint,16*(s===621?progress:1));
    }
    out+=text(461,355,s<621?'Al':'A = 25 mm²',mint);
    return out+text(461,405,s<625?'חתך של גיד יחיד':s<630?'γ = 34':'ρ = 1/34  Ω·mm²/m',gold,28);
  }
  if(s<641)return out+text(360,382,'כמה הספק הופך לחום?',gold,31);
  if(!single){
    for(let i=0;i<3;i++){
      const x=146+214*i;
      out+=box(x-82,345,164,57,panel,s>=647?gold:dim)
        +text(x,384,'L'+(i+1)+'    I²R',gold,28);
      if(i<2)out+=text(x+107,383,'+',sky);
    }
    return out;
  }
  if(s<662)return out+text(360,382,'500 m  ·  25 mm²',mint,35);
  if(s>=674)return out+text(360,385,'R = 10/17 Ω',mint,37);
  const parts = s<667?['ρ','ℓ','A']:['1/34','500','25'];
  for(let i=0;i<3;i++){
    const x=156+i*206;
    out+=box(x-74,341,148,65,panel,i===2?mint:gold)
      +text(x,385,parts[i],pale,34);
    if(i<2)out+=text(x+103,385,i?'÷':'×',sky,35);
  }
  return out;
}

function demand(s,t){
  const x=h=>100+24*h, y=p=>251-p*.094;
  let out=path('M100 48V251H690',dim,4);
  for(const {kw} of levels)out+=text(49,y(kw)+9,kw,pale,26)+line(100,y(kw),676,y(kw),dim,2,dashed);
  out+=text(50,38,'kW',sky,25);
  const steps=[0,6,10,14,18,24];
  const sweep=24*lerp(t,0,3.4);
  const focus=s===712;
  for(let j=0;j<5;j++){
    const i=Math.min(j,4-j),{kw}=levels[i];
    const start=steps[j],end=steps[j+1];
    const selected=!focus||i===1;
    const c=selected?[mint,sky,gold][i]:dim;
    out+=box(x(start),y(kw),x(end)-x(start),251-y(kw),c+'28','none',0)
      +line(x(start),y(kw),x(end),y(kw),c,5)
      +text(x(start),286,start,pale,25);
    if(j)out+=line(x(start),y(levels[Math.min(j-1,5-j)].kw),x(start),y(kw),dim,3);
    if(sweep>=start&&(sweep<end||sweep===24&&j===4)&&!focus){
      out+=line(x(sweep),y(kw),x(sweep),251,pale,2,dashed)+dot(x(sweep),y(kw),pale,7);
    }
  }
  out+=text(676,286,24,pale,25);
  if(s>=721){
    const values=['P  [kW]','12.6 kV','cos φ'];
    const hi=s===721?0:s===725?2:1;
    values.forEach((v,i)=>{
      const x=137+i*223,c=i===hi?mint:dim;
      out+=box(x-98,318,196,76,panel,c)+text(x,366,v,i===hi?mint:pale,31);
    });
    if(s>=733)out=text(387,34,'kW / kV = A',mint,30)+out;
  }else if(s>=692&&s<=700){
    for(let i=0;i<3;i++){
      const x=133+i*226;
      out+=text(x,337,levels[i].kw+' kW',sky,25);
      for(let k=0;k<2;k++)out+=box(x-96+99*k,353,93,51,panel,color[k])
        +text(x-50+99*k,388,k?'0.92':'0.85',color[k],26);
    }
  }else out+=text(360,365,focus?'בכל קטע שטוח הזרם קבוע':s>=700?'איזו מדרגה מציבים?':'שלוש רמות עומס לאורך היממה',sky,31);
  return out;
}

const ampsAt=[[756,765],[774,778],[786,788]];
const lossAt=[[843,848],[852,856],[860,866]];
function comparison(s,t,loss){
  const reveal=loss?lossAt:ampsAt;
  const unit=loss?'kW':'A';
  const selected=loss?(s<852?0:s<860?1:s<870?2:-1):(s<746||s>=793?-1:s<771?0:s<782?1:2);
  let out=text(82,39,'עומס',sky,26)+text(301,39,'לפני · 0.85',gold,27)+text(566,39,'אחרי · 0.92',mint,27);
  const max=loss?levels[2].loss[0]:levels[2].current[0];
  for(const [i,row] of levels.entries()){
    const y=60+i*103;
    out+=box(9,y,702,93,selected===i?active:panel)
      +text(82,y+38,row.kw,sky,29)+text(82,y+73,'kW',pale,23);
    for(let j=0;j<2;j++){
      const x=180+j*265, at=reveal[i][j];
      const value=loss?row.loss[j]:row.current[j];
      const k=s<at?0:s===at?lerp(t,0,.95):1;
      out+=box(x,y+58,242,19,'#071927','none',4);
      if(s<at)out+=text(x+121,y+41,'—',dim,29);
      else out+=box(x,y+58,242*k*value/max,19,color[j],'none',4)
        +text(x+121,y+41,value.toFixed(loss?3:2)+' '+unit,color[j],30);
    }
  }
  const note = loss?(s<870?'הפסדים בשלושת המופעים':'בשיא נחסכים כשלושה קילוואט'):
    s===751?'√3 × 12.6 × 0.85':s===761?'√3 × 12.6 × 0.92':'זרם הקו באמפר';
  return out+text(360,405,note,pale,28);
}

function square(s,t){
  const doubled=s>=813;
  const k=doubled?(s===813?lerp(t,0,1.35):1):0;
  let out=text(360,40,doubled?'כשמכפילים את הזרם':'הפסדי החום תלויים בריבוע הזרם',sky)
    +text(169,103,'I',gold,36)+text(528,103,doubled?'2I':'I',mint,36)
    +box(114,182,110,110,gold+'44',gold,4)
    +arrow(274,237,354,237,sky,t);
  const length=110*(1+k);
  out+=box(528-length/2,237-length/2,length,length,mint+'44',mint,4);
  if(s>=817)out+=line(528,127,528,347,mint,3)+line(418,237,638,237,mint,3);
  return out+text(169,397,'I²',gold,35)+text(528,397,s>=817?'4I²':doubled?'(2I)²':'I²',mint,35);
}
function threeLosses(s,t){
  let out=text(360,38,'מחברים את ההפסדים של שלושת הגידים',sky,28);
  for(let i=0;i<3;i++){
    const y=94+i*77;
    out+=text(61,y+10,'L'+(i+1),pale,27)+line(121,y,571,y,dim,9)
      +line(121,y,121+450*lerp(t,i*.16,1),y,gold,9)
      +text(641,y+8,'I²R',gold,32);
  }
  if(s<840)return out+text(360,354,s===836?'ההספק מתקבל בוואט':s===833?'R = 10/17 Ω':'I²R + I²R + I²R',mint,35);
  return out+text(145,354,'W',pale,39)+text(360,320,'÷ 1000',gold,28)
    +arrow(207,341,518,341,mint,t)+text(602,354,'kW',mint,39);
}

function savedEnergy(s,t){
  const start=[897,905,912], at=[901,908,916];
  let out=text(81,40,'kW',sky,26)+text(248,40,'קיטון בהפסד',gold,25)
    +text(409,40,'שעות',sky,25)+text(587,40,'חיסכון בקוט״ש',mint,25);
  for(const [i,row] of levels.entries()){
    const y=60+i*95;
    const activeRow=s>=start[i]&&s<(start[i+1]??918);
    const shown=s>=at[i], k=s===at[i]?lerp(t,0,.82):1;
    out+=box(8,y,704,85,activeRow?active:panel)
      +text(81,y+51,row.kw,sky,29)
      +text(248,y+51,s<start[i]?'—':(row.loss[0]-row.loss[1]).toFixed(4),s<start[i]?dim:gold,29)
      +text(352,y+51,'×',pale,27)+text(409,y+51,row.hours,pale,30);
    if(shown)out+=text(587,y+39,row.saved.toFixed(4),mint,29)
      +box(482,y+52,212*row.saved/levels[2].saved*k,17,mint,'none',4);
    else out+=text(587,y+51,'—',dim,29);
  }
  if(s>=920)return out+text(360,396,'Σ = '+daily.toFixed(4)+' kWh',mint,34);
  return out+text(360,396,s>=918?'מחברים את שלוש התוצאות':'הפרש ההספקים כפול משך הפעולה',pale,28);
}
function annualSaving(s,t){
  let out=text(360,36,s<935?'חמישה ימי עבודה בכל שבוע':'מהחיסכון באנרגיה לחיסכון בכסף',sky,29);
  // Each group of five cells is a week. Two rows of 25 weeks.
  for(let i=0;i<50;i++){
    const x=24+(i%25)*27,y=59+Math.floor(i/25)*77;
    for(let j=0;j<5;j++){
      const lit=s>923||lerp(t,0,1.6)*250>=i*5+j;
      out+=box(x,y+13*j,21,10,lit?mint:dim,'none',2);
    }
  }
  out+=text(360,246,daily.toFixed(4)+' kWh  ×  250',pale,30);
  if(s>=927)out+=text(360,294,annual.toFixed(2)+' kWh',mint,34);
  if(s>=937)out+=text(360,343,s===937?'60 אגורות לקוט״ש':'× 0.60 ₪ / kWh',gold,30);
  if(s>=945)out+=text(360,404,'₪ '+(annual*.60).toFixed(2),mint,43);
  return out;
}
export function cableBoard(s,t){
  if(s<680)return feeder(s,t);
  if(s<743)return demand(s,t);
  if(s<796)return comparison(s,t,false);
  if(s<827)return square(s,t);
  if(s<843)return threeLosses(s,t);
  if(s<882)return comparison(s,t,true);
  if(s<923)return savedEnergy(s,t);
  return annualSaving(s,t);
}
