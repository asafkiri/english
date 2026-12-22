// Original question 2, printed page 2. Keep the scan's own pixel coordinates
// for both the reading board and the full-screen exam viewer.
import {mint,sky,gold,pink,pale,dim,text,box,line,dot,path,arrow,ground,highlight} from './board.mjs';
export const sizes=[[1689,1246]];
const area={
 title:[1520,24,147,57], intro:[644,110,1000,54], neutral:[770,181,876,49],
 volts:[438,111,192,49], power:[198,111,200,49], frequency:[43,111,138,49],
 R:[357,255,423,72], S:[800,255,392,72], T:[1211,255,425,72],
 resistance:[395,355,255,57], reactance:[656,355,253,57], capacity:[915,355,268,57],
 open:[1159,430,485,50], measurement:[814,430,164,50], q:[286,430,183,50],
 a:[996,492,397,48], fault:[884,552,508,52], current:[119,552,761,52],
 coil:[950,614,494,48], excess:[631,614,318,48],
 vectors:[976,676,416,50], quantities:[662,676,311,50], condition:[25,676,633,50],
 pros:[1146,740,127,50], cons:[994,740,149,50], earthing:[129,740,679,50],
 network:[329,901,896,319], transformer:[390,918,210,139],
 A:[634,927,78,209], B:[1103,926,113,196], length:[809,905,112,64],
 phases:[674,961,68,58], N:[493,950,80,85], earth:[497,1181,75,40], L:[454,1057,109,113]
};
function targets(s){
 if(s<87)return s===0?['title']:s<26?['network']:s<33?['transformer']:s<35?['A']:s<40?['B']:s<49?['phases']:s<54?['N']:s<64?['earth']:s<76?['neutral']:['L'];
 if(s<155)return s<92?['volts']:s<94?['power']:s<98?['frequency']:s<104?['resistance']:s<107?['reactance']:s<114?['capacity']:s<121?['length']:s<133?['L']:['resistance','reactance'];
 if(s<184)return s===160?['R']:s===162?['S']:s===164?['T']:['R','S','T'];
 if(s<390)return s===184||s>=338&&s!==368?['a']:s===202?['open']:s===241||s===314?['volts']:s===322?['frequency']:s===236||s>=297?['capacity']:['q','measurement'];
 if(s<403)return s===390?['fault']:s===395?['current']:s===399?['coil']:['excess'];
 if(s<662)return s<425?['fault']:s<456?['T']:s<487?['current']:s<560?['coil','excess']:s<640?['current']:['current','excess'];
 if(s<894)return s===668||s===790||s===807||s===886?['condition']:s===706?['R']:s===714?['S']:s===721?['T']:['vectors','quantities'];
 if(s<999)return s===894?['pros','cons']:s===899?['earthing']:s<930||s===979?['pros']:['cons'];
 return s<=1005?['q','a']:s<=1018?['excess','current']:s===1021?['vectors','quantities']:s===1028?['pros','cons']:['L'];
}
const mark=keys=>keys.map(k=>highlight(area[k])).join('');
export const marks=s=>[[0,mark(targets(s))]];

// Wrap long printed lines at spaces, without retyping or shrinking the text.
// Nested SVG viewports crop each fragment before placing it on the white sheet.
function crop(src,[x,y,w,h],keys,left,top,width){
 const [W,H]=sizes[0];
 const visible=keys.filter(k=>{
  const [u,v,a,b]=area[k];
  return u>=x&&v>=y&&u+a<=x+w&&v+b<=y+h;
 });
 return `<svg x="${left}" y="${top}" width="${width}" height="${width*h/w}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><image width="${W}" height="${H}" href="${src}" preserveAspectRatio="none"/>${mark(visible)}</svg>`;
}
export function excerpt(src,rect,s,y=6,width=720){
 return crop(src,rect,targets(s),(720-width)/2,y,width);
}
const strips={
 // Start with the open load at B, then the meter at A, then the task itself.
 a:[[810,421,846,64],[275,421,535,64],[983,485,597,61]],
 b:[[882,546,698,64],[107,546,775,64],[621,608,835,62]],
 c:[[975,670,605,63],[660,670,315,63],[18,670,642,63]],
 d:[[808,733,772,65],[118,733,690,65]]
};
function sheet(name,s,src){
 const rows=strips[name],scale=688/Math.max(...rows.map(r=>r[2]));
 let y=17,out='';
 for(const rect of rows){
  const width=rect[2]*scale;
  out+=crop(src,rect,targets(s),704-width,y,width);
  y+=rect[3]*scale+6;
 }
 return box(0,6,720,y, 'white','none',10)+out;
}
export function reading(s,t,src){
 if(s===0)return excerpt(src,[1503,14,181,75],s,19,220)
  +excerpt(src,[636,101,1019,70],s,130)
  +excerpt(src,[326,888,905,344],s,209,559);
 if(s===13)return excerpt(src,[295,864,970,379],s,54)
  +text(360,404,'מאתרים את השנאי, הקו והסליל',mint,32);
 if(s<390){
  const c=s===202?gold:sky;
  return sheet('a',s,src)+line(106,318,600,318,sky,5)+dot(106,318,mint)+dot(600,318,c)
   +text(106,293,'A',mint,34)+text(600,293,'B',c,34)
   +path('M125 291v-13h455v13',dim,3)+text(355,260,'Lᴀʙ = ?',gold,33)
   +text(132,386,s===184?'Q':'750 kvar',mint,36)+text(572,386,'ללא עומס',c,30);
 }
 if(s<662){
  const current=s===395,coil=s===399||s===401;
  return sheet('b',s,src)
   +line(110,267,110,380,sky,4)+dot(110,267,pink)+line(60,380,160,380,sky,4)+ground(110,380)
   +text(110,247,'T',pink,30)+text(62,414,'E',sky,27)
   +arrow(110,269,110,377,pink,current?t:60)
   +text(252,332,'Iᴛ = ?',current?gold:pale,36)
   +path('M426 238V260'+'c39 0 39 27 0 27'.repeat(4)+'V380',coil?gold:dim,6)+ground(426,380)
   +text(426,230,'N',pale,30)+text(585,297,'Lₚ = ?',coil?gold:pale,36)
   +text(585,361,s===401?'10%':'קיזוז יתר',s===401?gold:sky,31);
 }
 if(s<894)return sheet('c',s,src)
  +box(18,266,330,103)+box(372,266,330,103)
  +text(183,305,'מתחים',mint,35)+text(537,305,'זרמים',gold,35)
  +text(183,352,'kV',mint,37)+text(537,352,'A',gold,37)
  +text(360,420,'T = E',s===668?pink:pale,32);
 return sheet('d',s,src)+text(360,206,'N',gold,32)+path('M360 219V235'+'c41 0 41 30 0 30'.repeat(4)+'V377',gold,6)+ground(360,377)
  +text(551,295,'יתרונות',mint,37)+text(169,295,'חסרונות',sky,37)
  +text(551,355,'+',mint,45)+text(169,355,'−',sky,45);
}
