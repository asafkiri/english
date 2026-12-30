import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,lens,highlight} from './board.mjs';
import {daily} from './saving-day.mjs';
import {capacitorBoard} from './saving-capacitor.mjs';
import {cableBoard} from './saving-cable.mjs';
import {transformerBoard} from './saving-transformers.mjs';
import rows from './times7.mjs?v=voice2';
export {rows};

// Indices of the printed originals that the player places above the working.
export const originalLines=new Set([2,5,10,12,13,15,34,46,48,50,53,56,62,71]);
export const sections=[[0,'פתיחה'],[116,'א׳'],[356,'ב׳'],[1005,'ג׳'],[1309,'סיכום']];
export const sizes=[[670,596]];
const loads=[242,133,417,117], supply=[87,35,572,65], units=[168,486,392,48], hours=[266,252,392,25];
const settings=[11,424,550,58], price=[276,369,292,31], before=[340,280,319,28];
const partA=[306,309,335,30], partB=[42,347,599,71], partC=[17,542,630,46];
function region(s){
  if(s===78||s===0)return [544,6,114,23];
  if(s===3||s===109||s>=133&&s<139||s===354)return loads;
  if(s<58)return units;
  if(s<116)return s===103?partC:loads;
  if(s<133||s>=215&&s<318)return partA;
  if(s<158||s===210)return [412,135,247,28];
  if(s<177||s>=202&&s<=206)return [354,166,305,26];
  if(s<215)return [326,194,333,26];
  if(s<354||s===923||s===927)return hours;
  if(s<373)return partB;
  if(s<435||s===467)return before;
  if(s<551)return s===476||s===481?loads:settings;
  if(s<591||s>=935&&s<950)return price;
  if(s<680||s>=730&&s<=733||s>=796&&s<843)return supply;
  if(s<935)return s>=692&&s<730?settings:loads;
  if(s<1005)return [152,390,413,27];
  if(s<1240)return units;
  if(s===1262||s===1265||s===1270)return before;
  if(s>=1275&&s<1284)return settings;
  if(s>=1284&&s<1309||s>=1328&&s<1365)return loads;
  return partC;
}
export function marks(s){
  let other='';
  if(s===86||s===93)return [[0,[partA,partB,partC].map(highlight).join('')]];
  if(s>=1328&&s<1365)other=highlight(units);
  if(s===468||s===500)other=highlight(before);
  return [[0,highlight(region(s))+other]];
}

function plant(s,t){
  const pair=s>=22, k=s===22?lerp(t):Number(pair);
  const pipe=(d,c)=>flow(d,t,c);
  let out=text(360,45,s===3?'מפעל ההתפלה · דוגמה להמחשה':'08:00',sky,36)
    +pipe('M40 212H125',sky)+text(77,265,'רשת',sky,26)
    +pipe('M125 212V132H235',sky)+pipe('M346 132H456V212H525',mint);
  for(const i of [0,1]){
    const y=132+i*160,c=i?(pair?mint:dim):sky;
    if(i){
      out+=path('M125 212V292H167M213 292H235M346 292H456V212',c,6)
        +line(167,292,213,292-33*(1-k),c,6)+dot(167,292,c,6)+dot(213,292,c,6);
      if(k===1)out+=pipe('M125 212V292H235',sky)+pipe('M346 292H456V212',mint);
    }
    out+=[275,306].map(x=>'<circle cx="'+x+'" cy="'+y+'" r="40" stroke="'+c+'" stroke-width="5" fill="none"/>').join('')
      +text(290,y-54,'T'+(i+1),c,27);
    if(s>=28)out+=text(290,y+8,s<35?'Fe':'½ I',s<35?gold:pale,25);
  }
  out+=path('M526 295V166L575 131V166L624 131V166H671V295Z',sky,5)
    +text(599,246,'מפעל',pale,29);
  for(let i=0;i<3;i++)out+=box(543+40*i,187,26,23,[mint,sky,gold][i]);
  return out+text(360,400,s===3?'שלושה מתקנים במפעל':s<22?'האם כדאי לחבר גם את השנאי השני?':s<35?'גם בליבה השנייה יש הפסדים':'אותו עומס · הזרם מתחלק בין שני השנאים',pale,28);
}

function plan(s,t){
  const titles=['א׳  ·  גרף העומס','ב׳  ·  הפסדי הכבל','ג׳  ·  בחירת שנאים'];
  let out=text(360,49,s===68?'נוסחאון מה״ט · פברואר 2026':s===103?'08:00    /    11:00':'שלוש החלטות ביום עבודה',sky,32);
  titles.forEach((title,i)=>{
    const y=74+i*116,c=[mint,sky,gold][i];
    out+=box(27,y,666,98,'#10283e',c)+text(497,y+58,title,pale,30);
    if(!i)out+=path('M55 151H102V125H147V95H188V125H230V151H278',c,5,
      'stroke-dasharray="350" stroke-dashoffset="'+350*(1-lerp(t))+'"');
    if(i===1)for(const dy of [25,49,73])out+=flow('M65 '+(y+dy)+'H265',t,c);
    if(i===2)for(const x of [108,220]){
      out+=line(x-45,y+49,x-35,y+49,c,4)+line(x+35,y+49,x+45,y+49,c,4);
      for(const d of [-10,10])out+='<circle cx="'+(x+d)+'" cy="'+(y+49)+'" r="25" stroke="'+c+'" stroke-width="4" fill="none"/>';
    }
  });
  return out;
}

function year(s,t){
  let out=text(360,46,'צריכת המפעל ביום עבודה אחד',sky,30)+text(360,100,'24,800 kWh',mint,40);
  if(s===318)return out+arrow(360,127,360,242,sky,t)+text(360,318,'כמה ימי עבודה בשנה?',pale,34);
  const k=s===325?lerp(t,0,2):1;
  for(let i=0;i<50;i++){
    const x=43+i%25*26,y=137+Math.floor(i/25)*87;
    for(let j=0;j<5;j++)out+=box(x,y+j*14,17,10,i*5+j<250*k?mint:dim,'none',2);
  }
  out+=text(360,341,s===325?'חמישה ימים בכל שבוע · חמישים שבועות':'250 ימי עבודה בשנה',pale,28);
  return out+text(360,405,s>=348?'6,200,000 kWh':s>=341?'24,800 × 250':'5 × 50',gold,36);
}

function payback(s,t){
  const cost=30999.38, annual=3585.35, x=n=>83+n*58,y=v=>339-v*.007;
  const hit=cost/annual,show=s>=991;
  let out=text(360,42,'חיסכון מצטבר מול עלות ההשקעה',sky,30)
    +path('M83 72V339H684',sky,4)+text(42,94,'₪',sky,25)+text(117,405,'שנים',sky,25);
  for(let i=0;i<=10;i+=2)out+=line(x(i),339,x(i),348,sky,3)+text(x(i),375,i,pale,23);
  if(s>=952){
    const n=10*(s===952?lerp(t,0,2):1);
    out+=line(83,339,x(n),y(n*annual),mint,6)+text(229,195,'חיסכון בשנה',mint,26)+text(229,234,'3,585.35 ₪',mint,29);
  }
  if(s>=962)out+=line(83,y(cost),x(10*(s===962?lerp(t):1)),y(cost),gold,5)+text(236,104,'30,999.38 ₪',gold,30);
  if(s>=976){
    const k=s===976?lerp(t):1;
    out+=dot(x(hit),y(cost),pale,10)+line(x(hit),y(cost),x(hit),y(cost)+(339-y(cost))*k,pale,3,'stroke-dasharray="7 9"')
      +text(x(hit),410,show?'n ≈ 8.65':'n = ?',mint,29);
  }
  if(s>=993)for(const n of [8,9])out+=dot(x(n),y(annual*n),n===8?pink:mint,7);
  if(s===950)out+=text(363,181,'30,999.38 ₪',gold,42)+text(363,256,'כמה שנות חיסכון נדרשות?',pale,32);
  return out;
}

function active(s,t){
  // Use the same apparent-power magnitude in both right triangles.
  const r=405,origin=91,base=335;
  const pc=s>=1275 ? .92 : .85, k=s===1275?lerp(t):1;
  const cos=.85+(pc-.85)*k, end=origin+r*cos, top=base-r*Math.sqrt(1-cos*cos);
  let out=text(360,42,'מסף בקו״א לסף בקילוואט',sky,31);
  if(s<1252)return out+box(134,83,452,100,'#132f48',sky)+text(360,147,'855.24 kVA',sky,39)
    +arrow(360,199,360,282,mint,t)+text(360,361,'P = ?  kW',mint,40);
  if(s>=1275)out+=path('M91 335L435.25 121.65V335',dim,4,'stroke-dasharray="7 8"');
  out+=line(origin,base,end,top,sky,6)+line(end,top,end,base,gold,5)+line(origin,base,end,base,mint,7)
    +text(214,160,'855.24 kVA',sky,29)+text(571,216,'cos φ',gold,29)
    +text(571,262,s<1262?'?':pc,gold,33)
    +text(302,395,s>=1279?'786.82 kW':s>=1275?'P = ?':s>=1270?'726.95 kW':'P = ?',mint,34);
  return out;
}

function compare(s,t){
  const high=s>=1345,load=(high?2000:1200)/.92,split=s===1359;
  const x=v=>56+606*v/2300,limit=1600,threshold=Math.sqrt(4/14)*limit;
  if(s<1328){
    return text(360,56,'שני שנאים פועלים בשתי השעות',sky,31)
      +[0,1].map(i=>{
        const y=93+i*158;
        return box(30,y,660,129,'#183349')+text(134,y+78,i?'11:00':'08:00',pale,32)
          +arrow(238,y+64,387,y+64,sky,t,.45*i)+text(540,y+78,'T1 + T2',mint,34);
      }).join('');
  }
  let out=text(360,44,high?'11:00   ·   2,000 kW':'08:00   ·   1,200 kW',pale,34)
    +text(x(threshold),108,'סף הכדאיות',gold,25)+text(x(threshold),144,'855.24',gold,26)
    +text(x(limit),108,'שנאי יחיד',sky,25)+text(x(limit),144,'1,600',sky,26)
    +text(66,144,'kVA',pale,24);
  const fill=split?load/2:load,k=s===1328||s===1345||split?lerp(t):1;
  for(const i of split?[0,1]:[0]){
    const y=174+i*75;
    out+=box(56,y,606,58,'#1e3a53')+box(56,y,(x(fill)-56)*k,58,fill>limit?pink:mint)
      +text(151,y+39,fill.toFixed(2),k>.67?'#071d2e':pale,28);
  }
  for(const v of [threshold,limit])out+=line(x(v),158,x(v),split?323:268,'#fff',3,'stroke-dasharray="7 6"');
  return out+text(360,382,split?'כל שנאי מתחת להספק הנקוב':high?'שנאי יחיד לא יספיק':s>=1337?'שני שנאים חוסכים בהפסדים':'שנאי יחיד יכול לספק את העומס',high&&!split?pink:mint,28);
}

export function draw(s,t,images){
  if(s===0||s===78)return lens(images[0],670,596,[150,0,520,310],marks(s)[0][1]);
  if(s<58)return plant(s,t);
  if(s<109)return plan(s,t);
  if(s===109)return lens(images[0],670,596,[221,92,448,267],marks(s)[0][1]);
  if(s<318||s===354||s>=1284&&s<1309||s>=1365)return daily(s,t);
  if(s<356)return year(s,t);
  if(s<591)return capacitorBoard(s,t);
  if(s<950)return cableBoard(s,t);
  if(s<1005)return payback(s,t);
  if(s<1240)return transformerBoard(s,t);
  if(s<1284)return active(s,t);
  return compare(s,t);
}
