import {summerA} from '../../concepts-summer-a-2025.mjs?v=review25';
import {makeTrack as track} from '../exam-board.mjs';
export {cards,bars,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export const dimensions=[[1706,1611],[1607,1672],[1706,1931],[1730,1784],[1699,1883],[1709,2284],[1709,2366],[1692,1988]];
// Measured on 870 px wide previews of the canonical scans. Transform the
// same rectangles for both the magnifying lens and the full-page overlay.
const band=(y,h)=>[12,y,842,h];
const regions=[
 {data:band(80,155),power:[641,106,214,39],env:band(110,94),heat:[773,176,84,32],hot:[712,141,145,39],thermal:[305,141,209,39],bond:band(175,36),z:[32,346,213,41],
 a:band(282,36),b:band(317,34),c:band(352,64),d:band(418,58),e:band(478,61),table:[61,544,747,261],header:[292,544,170,65],low:[61,608,747,98],third:[61,706,747,49],fourth:[61,755,747,50]},
 {data:band(43,65),table:[280,115,255,119],z1:[280,163,255,25],z2:[280,186,255,25],z3:[280,209,255,25],diagram:[22,255,764,368],points:[340,421,322,135],gap:[483,426,114,73],
 a:band(655,37),b:band(692,34),c:band(726,35),d:band(761,99),e:band(860,39)},
 {data:band(60,151),env:band(75,80),main:[314,149,249,37],temp:[425,533,276,37],soil:[15,533,364,37],table:[242,235,385,214],ev:[242,365,385,41],
 a:band(505,119),b:band(628,58),c:band(690,96),d:band(791,87),e:band(881,92)},
 {data:band(55,243),grid:[184,53,429,39],transformer:band(88,90),rating:[26,87,392,34],losses:[287,119,402,32],uk:[596,149,259,33],capacitor:[342,580,269,37],pvc:[399,792,374,33],tie:band(171,70),cap:band(232,68),table:[244,326,390,192],l1:[244,364,390,38],l2:[244,402,390,38],l3:[244,440,390,38],l4:[244,478,390,40],
 a:band(555,85),b:band(646,58),c:band(705,56),d:band(767,58),e:band(829,57)},
 {data:band(42,108),v:[318,40,215,33],sw:[157,71,511,34],wire:[16,104,481,48],x:band(43,60),
 map:[125,201,623,491],left:[130,278,304,239],right:[437,278,301,228],bridge:[263,393,395,70],sw2:[638,334,98,67],
 first:[123,559,85,82],second:[194,604,99,84],pair:[116,536,186,154],last:[648,560,102,86],node:[602,447,129,52],
 a:[529,734,326,33],b:[461,765,394,32],c:[306,795,550,34],d:[20,826,837,62],e:band(887,65),density:[375,888,173,34]},
 {data:[13,42,796,207],hz:[373,39,136,33],t:[179,120,629,34],written:[356,120,107,34],diagram:[311,323,64,30],
 m1:[11,163,797,39],m2:[35,213,773,39],both:[10,164,797,86],starter:[10,164,193,86],
 map:[10,266,795,251],source:[12,339,100,92],hv:[80,376,155,113],es:[237,376,110,125],tr:[290,270,109,169],
 first:[378,373,134,118],parallel:[352,448,192,38],last:[500,328,162,94],fault:[635,314,102,156],motors:[646,303,162,147],
 table:[15,593,795,214],sizes:[582,592,227,215],gap:[288,593,100,213],span:[480,593,99,213],limit:[383,593,100,213],metal:[15,593,201,213],
 a:[129,827,666,61],b:[264,885,532,32],c:[249,916,548,31],d:[8,944,788,55],e:[17,1000,779,88],target:[118,998,179,33]},
 {map:[58,516,675,394],data:[11,40,773,94],cap:[10,132,773,76],rx:[11,175,771,73],table:[14,279,768,178],lengths:[300,280,327,176],second:[300,396,478,30],load:[15,280,287,176],voltage:[375,471,408,39],tr:[92,557,152,210],neutral:[72,736,146,171],sum:[215,675,109,66],fault:[330,666,398,108],ct:[364,670,81,67],a:[307,938,478,33],b:[9,970,774,30],c:[328,1000,458,31],d:[187,1031,597,65]},
 {map:[146,214,570,513],data:band(43,118),pole:band(68,63),light:band(104,61),top:[244,218,466,111],A:[432,472,279,257],B:[427,261,294,256],a:band(791,67),b:band(858,32),c:band(890,31),d:band(920,55),e:band(976,43)}
];
const regionSets=regions.map((set,i)=>Object.fromEntries(Object.entries(set).map(([key,a])=>[key,a.map((v,j)=>v/(j%2?[822,905,985,898,964,1100,1100,1022][i]:([823,795][i-5]||870)))])));
export const load=detail=>({topic:'העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך',detail});
export const earth=detail=>({topic:'הארקות ואמצעי הגנה בפני חישמול עד 1,000 וולט',detail});
export const refs={
 method:load('שיטת התקנה ל׳ · עמ׳ 400'),t2:load('טבלה 2 · קרקע · עמ׳ 381'),t3:load('טבלה 3 · התנגדות תרמית · עמ׳ 381'),
 group:load('טבלה 7 · קיבוץ בצינורות בקרקע · עמ׳ 383'),cable:load('טבלה 90.6 · תלת־מופעי · עמ׳ 394'),
 guard:load('תקנה 6(א) וטבלת זרם הבדיקה · עמ׳ 372–373'),
 pen:earth('תקנה 40(א)–(ג) · עמ׳ 136–137'),time:earth('תקנה 42(א) · עמ׳ 137–138'),bridge:earth('תקנות 40–41 · עמ׳ 136–137')
};
export function makeTrack(n,...args){
 return track({dimensions,regionSets,cropWide:false,art:n=>summerA.get('2025-summer-a-'+n),layoutLine(line,i){
  if(n===4&&i===3)return line.replace('=564.1','\\\\{}=564.1');
  if(n===4&&i===4)return line.replace('81=349.37','81\\\\&=349.37');
  if(n===4&&i===6)return line.replace('\\approx','\\\\{}\\approx');
  if(n===2&&i===20)return line.replace('}-','}\\\\{}-');
  if(n===2||n===5)line=line.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
  if(n===8&&[7,19,22,25].includes(i))return line.replace('\\approx','\\\\{}\\approx');
  if((n===6&&(i===28||i===40))||(n===7&&i===14)||(n===8&&[13,27].includes(i))){
   const j=line.lastIndexOf('=');
   return line.slice(0,j)+'\\\\{}'+line.slice(j);
  }
  if(n===5){
   const br='\\\\{}';
   if([6,30,37].includes(i))return line.replace('}+','}'+br+'+');
   if(i===15)return line.replace('\\left(','\\big(').replace('\\right)','\\big)').replace('}+','}'+br+'+');
   if(i===18)return line.replace('\\frac{','\\frac{\\begin{gathered}').replace('}+','}'+br+'+').replace('}}{','}\\end{gathered}}{');
   if(i===33)return line.replace('3({','\\begin{gathered}3\\big({').replace('}+','}'+br+'+').replace(')}{58','\\big)\\end{gathered}}{58');
   if(i===23||i===26)return line.replace(')-',')'+br+'-');
  }
  if(!line.includes('\\begin{')&&line.length>70&&line.lastIndexOf('=')>line.indexOf('=')){
   const j=line.lastIndexOf('=');
   return line.slice(0,j)+'\\\\'+line.slice(j);
  }
  return line.replace('\\qquad','\\\\');
 }},n,...args);
}
