import {summerA} from '../../concepts-summer-a-2025.mjs?v=review25';
import {makeTrack as track} from '../exam-board.mjs';
export {cards,bars,parse} from '../exam-board.mjs';
export * from '../s26/board.mjs';
export const dimensions=[[1706,1611],[1607,1672],[1706,1931],[1730,1784]];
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
 a:band(555,85),b:band(646,58),c:band(705,56),d:band(767,58),e:band(829,57)}
];
const regionSets=regions.map((set,i)=>Object.fromEntries(Object.entries(set).map(([key,a])=>[key,a.map((v,j)=>v/(j%2?[822,905,985,898][i]:870))])));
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
  if(n===2)line=line.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1');
  if(!line.includes('\\begin{')&&line.length>70&&line.lastIndexOf('=')>line.indexOf('=')){
   const j=line.lastIndexOf('=');
   return line.slice(0,j)+'\\\\'+line.slice(j);
  }
  return line.replace('\\qquad','\\\\');
 }},n,...args);
}
