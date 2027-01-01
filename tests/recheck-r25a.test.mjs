import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { guide } from '../assets/podcast/s26/lesson.mjs';
import { locate } from '../assets/podcast/player.mjs';

const exam=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a-reform.json',import.meta.url)));

// Exercise the same formula lookup and paused final frame used by the player.
async function lesson(n){
 const lines=[...exam[n-1].solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)]
  .map(m=>({textContent:m[1],closest:()=>null,querySelector:()=>null}));
 const audio={paused:false};
 const card={
  querySelector:s=>s.endsWith('audio')?audio:{querySelectorAll:()=>lines},
  querySelectorAll:s=>s.endsWith('img')?[{src:'scan.webp'}]:lines
 };
 const track=await guide(card,n,'a','spring',2025,'2025-spring-a-reform-'+n);
 const view=(second,paused)=>{
  audio.paused=paused;
  const [start,kind,id,title,caption,formula]=track.cues[locate(track.cues,second)];
  const svg=track.commonScene(kind,id,second-start);
  const labels=svg.replace(/<[^>]*>/g,' ');
  return [title,caption,track.lessonFormula(formula),labels].join(' ');
 };
 view.times=track.cues.map(row=>row[0]);
 return view;
}

// Seek to an answer, then rewind and check for leaked results in *all* surfaces.
function reveal(view,early,at,pattern){
 for(const paused of [false,true]){
  assert.match(view(at,paused),pattern,'answer at '+at);
  for(const second of [...early,at-.01]){
   assert.doesNotMatch(view(second,paused),pattern,'early at '+second);
  }
 }
}

test('97162 spring A Q1 · the graphics, text and calculation follow the edited narration',async()=>{
 const view=await lesson(1);
 for(const [t,value] of [
  [62.95,/11\.5/],[245.37,/0\.96/],[292.75,/65\.625/],[314.01,/54\.72/],
  [331.98,/70\.08/],[349.45,/91\.35/],[357.63,/101\.616/],[401.1,/25\s*(?:ס״מ|cm)/],
  [566.7,/\b200\b/],[605.51,/1\.15\b/],[637.65,/\b207\b/],[645.15,/1\.035/],
  [690.76,/12,?720/],[769.11,/2,?500\b/],[797.91,/7,?632\b/],[823.81,/9\.74/],[831.44,/5,?132\b/],[869.52,/0\.575/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 assert.match(view(819,true),/7[ ,]?632/);
});

test('97162 spring A Q2 · gate the five parts and cross the two divider numerators',async()=>{
 const view=await lesson(2);
 for(const [t,value] of [
  [227.79,/3\.75/],[275.12,/1\.39656/],[288.15,/0\.69828/],[328.23,/6\.27555/],
  [401.94,/17\.75/],[416.89,/8\.875/],[497.49,/2\.34667/],[538.39,/0\.30041/],
  [542.14,/3\.65714/],[546.4,/3\.64478/],[589.69,/42\.3/],[593.31,/87\.13/],
  [602.93,/42\.35/],[647.23,/16\.935/],[674.8,/16\.93294/],[690.04,/10\.94149/],
  [722.83,/34\.827/],[790.01,/0\.20425/],[802.55,/48\.217/],[851.81,/38\.5649/],
  [864.32,/9\.6671/],[950.47,/63\.5/],[954.78,/179\.4/],[971.65,/45\.5/],[976.86,/75\.7/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 assert.match(view(635,true),/400/);
 assert.match(view(839,true),/I_2.*frac\{[^Z]*Z_1/);
 assert.match(view(858,true),/I_1.*frac\{[^Z]*Z_2/);
});

test('97162 spring A Q3 · distinguish var from kvar and reveal the two supplies step by step',async()=>{
 const view=await lesson(3);
 for(const [t,value] of [
  [232.08,/23\.07/],[249.38,/122\.49/],[254.94,/45\.0/],[269.92,/36\.084/],
  [273.34,/19\.94/],[342.08,/196\.04/],[344.86,/36\.57/],
  [383.58,/\b9\s*(?:V|\\,\\mathrm V)/],[410.51,/7\.388/],[434.02,/2\.670/],
  [437.73,/10\.0[56]/],[440.25,/408\.94/],[485.13,/46\.31/],
  [507.52,/32,?088\.96/],[511.97,/32\.09/],[522.94,/70\.489/],
  [560.66,/172\.50/],[603.37,/2418\.67/],[605.69,/232\.19/],
  [608.94,/2650\.87/],[611.38,/2\.651/],[706.28,/4\.766/],[708.59,/1\.760/],
  [718.94,/416\.53/],[725.12,/\b417\b/],[755.38,/חשמלאי־בודק/],
  [763.73,/חמש שנים/],[772.48,/גם חברת החשמל/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 assert.match(view(509,true),/32,088\.96 var/);
 assert.doesNotMatch(view(509,true),/32,?088\.96\s*kvar/);
 assert.match(view(512,true),/32\.09 kvar/);
 assert.match(view(761.3,true),/לפני הפעלה ראשונה/);
 assert.doesNotMatch(view(761.3,true),/לאחר ביצוע שינויים/);
 assert.match(view(763,true),/לאחר ביצוע שינויים/);
 assert.match(view(830,true),/172\.50/);
 assert.match(view(844,true),/מסמנים את המקור/);
});

test('97162 spring A Q4 · reveal the demand, cable table, correction and start only when spoken',async()=>{
 const view=await lesson(4);
 for(const [t,value] of [
  [208.51,/300\s*kW/],[218.57,/22\.5/],[223.61,/352\.5/],[296.96,/225/],
  [307.38,/12\.7513/],[311.66,/237\.7513/],[329.18,/425\.18/],[377.12,/613\.70/],
  [399.28,/630\s*אמפר/],[432.03,/0\.91/],[436.75,/1\.00/],[453.61,/286/],
  [483.65,/0\.60/],[497.67,/624\.624/],[519.79,/628/],[532.53,/0\.55/],
  [534.46,/251\.75/],[536.32,/240/],[538.41,/253/],[550.23,/633\.13/],
  [610.67,/4\.31985/],[617.36,/1\.08/],[680.83,/98\.4344/],[685.31,/100 קילו־ואר/],
  [747.78,/180\.42/],[753.59,/541\.2/],[764.26,/\b375\b/],[786.21,/המנוע המתניע הוא 300 קילוואט/],[803.33,/552\.5/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 assert.doesNotMatch(view(55,true),/300/);
 assert.doesNotMatch(view(163,true),/352\.5|237\.75/);
 assert.match(view(718,true),/מתניע/);
 assert.match(view(772,true),/חסר/);
 assert.match(view(779,true),/מניחים/);
 assert.match(view(865.7,true),/מפסק/);
});

test('97162 spring A Q5 · gate phasors, powers and each floating-star result on rewind',async()=>{
 const view=await lesson(5);
 for(const [t,value] of [
  [174.36,/\bTT\b/],[213.52,/חמישה אוהם/],[276.61,/230\.94/],[385.79,/130\.217/],
  [399.68,/126\.10/],[410.96,/129\.01/],[424.47,/12\.19/],[452.37,/167\.81/],
  [483.32,/7\.207/],[491.65,/12\.81/],[497.28,/4\.804/],[509.12,/24\.21/],
  [513.04,/32\.61/],[522.18,/40\.619/],[536.19,/0\.596/],[543.87,/מקדם הספק מפגר/],
  [651.04,/אינו מפעיל את הפחת/],
  [734.92,/0\.453966/],[752.59,/69\.98142/],[783.09,/338\.16/],
  [789.87,/64\.51/],[794.99,/357\.17/],[799.7,/69\.85/],[801.28,/34\.36/],[802.86,/35\.48/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 assert.match(view(462,true),/עמ׳ 3/);
 assert.match(view(490,true),/הרכיב הממשי של הזרם נשאר שלילי/);
 assert.match(view(492,true),/הספק פעיל חיובי/);
 assert.match(view(498,true),/Q3\s+-4\.8041/);
 assert.doesNotMatch(view(498,true),/24\.21|32\.61/);
 reveal(view,[556,568,578,585],587.54,/230\.94/);
 assert.match(view(600,true),/מחזירים/);
 assert.match(view(603,true),/פותחים רק את B/);
 assert.match(view(812,true),/אין זליגה/);
 assert.match(view(844,true),/מחוץ לה/);
 assert.match(view(848,true),/אם זרם הדלף/);
});

test('97162 spring A Q6 · reveal panel values, transformer losses, thermal stress and bank size on cue',async()=>{
 const view=await lesson(6);
 for(const [t,value] of [
  [294.34,/41\.409/],[297.93,/242\.487/],[312.64,/181\.865/],[315.83,/160\.390/],
  [325.5,/228\.630/],[330.03,/180\.618/],[333.72,/140\.175/],[336.69,/311\.769/],
  [343.15,/289\.945/],[346.6,/114\.593/],[349.49,/652\.43.*415\.16/],
  [370.42,/480/],[386.53,/432\.0/],[388.65,/209\.227/],[395.17,/1084\.4289/],
  [502.56,/773\.31/],[507.64,/0\.483324/],[510.86,/3\.59747/],[515.05,/19\.85999/],
  [516.96,/3\.672/],[520.25,/20\.99328/],[528.03,/1091\.6984/],[533.04,/665\.2393/],
  [542.3,/1278\.416/],[558.87,/58\.58/],[571.45,/63 אמפר/],[579.72,/57\.34/],
  [610.10,/1,130/],[651.70,/1116\.19/],[662.76,/1,250/],
  [699.05,/9\.1643/],[792.53,/41\.99/],[797.36,/6\.48/],
  [927.11,/31\.3565/],[935.09,/19\.94844/],[941.11,/269\.01/],[949.9,/230\.79/],
  [961.39,/1161\.38/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 assert.match(view(352,true),/השנאי השני.*0\.6.*0\.9/);
 assert.match(view(543,true),/1278\.41648.*kVA/);
 assert.match(view(742,true),/הנחת אומדן/);
 assert.match(view(826,true),/לא נאמר אם הנתון מרבי/);
 assert.match(view(850,true),/בלי לבחור חתך/);
 assert.match(view(981,true),/מד זרם/);
 assert.doesNotMatch(view(981,true),/אינו|המדד כולל/);
 assert.match(view(1022.8,true),/תלויה בהנחת האומדן/);
});

test('97162 spring A Q7 · withhold each result including the residual and the V3 self-check',async()=>{
 const view=await lesson(7);
 for(const [t,value] of [
  [156.85,/\b170\b/],[173.53,/0\.170/],[184.21,/18\.89/],[285.15,/\b38\b/],
  [327.24,/11\.55|11547/],[364.29,/0\.342/],[366.25,/3\.400/],[368.13,/3\.742/],
  [416.93,/0\.001175/],[427.49,/850\.641/],[438.46,/13\.57/],
  [523.06,/23\.51/],[548.03,/40\.72/],[561.69,/47\.02/],[579.08,/60°|60 מעלות/],
  [662.53,/CTΣ = 0 A/],[726.95,/U₂₃ = −j20,000/],[787.19,/181\.818/],
  [811.33,/\b110\b/],[820.92,/63\.51/],[873.48,/V3 = 0 V/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 for(const paused of [false,true]){
  for(const t of view.times.filter(t=>t>=251.67&&t<465.35))
   assert.doesNotMatch(view(t,paused),/קצר לאדמה|קצר ישיר/);
  assert.match(view(170.71,paused),/170.*10\^\{-9\}/);
  assert.match(view(135.5,paused),/13.*5/);
  assert.match(view(140.2,paused),/12.*5/);
  assert.match(view(465.6,paused),/L1/);
  assert.match(view(684,paused),/L2/);
  assert.match(view(744,paused),/V1.*L1/);
  assert.match(view(856,paused),/V3 = \?/);
  assert.match(view(906,paused),/V3 = 0 V.*V2 = 110 V.*V1 = 110 V/);
 }
});

test('97162 spring A Q8 · time the light, cable, burial depth and fifth lamp on play and rewind',async()=>{
 const view=await lesson(8);
 for(const [t,value] of [
  [152,/2(?:\\pi|π)/],[192,/795\.77/],[204.56,/3,?183\.09|3,?183\.10/],
  [279.65,/6\.3078|6\.31/],[367,/1\.58/],[385.9,/57\.75/],[411.25,/0\.53351/],[414.65,/0\.15185/],
  [434.31,/12\.14|12\.15/],[445.17,/15\.19/],
  [518.28,/\b50\s*(?:W|ואט|\\ \\mathrm W)/],[538.8,/\b200\s*(?:W|ואט|\\ \\mathrm W)/],
  [565.46,/\b100\s*(?:m\b|מטר|\\ \\mathrm m)/],[598.47,/4\.60/],[698.28,/0\.6518|0\.652/],
  [709.18,/0\.693/],[732,/1\.5\s*(?:mm|ממ״ר|\\ \\mathrm\{mm)/],[785.8,/0\.86956|0\.87/],
  [790.82,/\b6\s*(?:A|אמפר|\\ \\mathrm A)/],[793.68,/\b10\s*(?:A|אמפר|\\ \\mathrm A)/],
  [806.83,/\b20\s*(?:A|אמפר|\\ \\mathrm A)/],[828.1,/17\.4/],[832.12,/25\.23/],
  [846.33,/0\.86913/],[922.6,/\b40\s*(?:cm|ס״מ|\\ \\mathrm\{cm)/],
  [976.59,/\b20\s*(?:lx|לוקס|\\,\\mathrm\{lx)/],[985.8,/\b100\s*(?:lx|לוקס|\\,\\mathrm\{lx)/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 for(const paused of [false,true]){
  assert.match(view(79.3,paused),/אלכסונים שווים/);
  assert.match(view(237.9,paused),/cos0\^\\circ/);
  assert.match(view(294,paused),/ממוצעת/);
  assert.match(view(367,paused),/1\.584786.*6\.307831.*1\.585331/);
  assert.match(view(502.2,paused),/במונה שטף אור בלומן.*במכנה ההספק החשמלי בוואט/);
  assert.match(view(768,paused),/מקדם ההספק.*אינו נתון/);
  assert.match(view(785.8,paused),/0\.869565/);
  assert.match(view(905.8,paused),/ראש הצינור/);
  assert.match(view(1002,paused),/ארבע נורות.*ריבוע/);
 }
});

test('97162 spring A Q9 · daily energy, compensation and grid power during production only',async()=>{
 const view=await lesson(9);
 for(const [t,value] of [
  [276.18,/164\.63/],[284.96,/\b250\b/],[292.96,/273\.81/],[301.8,/156\.98/],
  [432.09,/4,?380/],[542,/94\.23/],[543.83,/565\.38/],[547.65,/979\.80/],
  [549.63,/297\.13/],[551.23,/480\.63/],[555.44,/2,?322\.9/],
  [573.78,/0\.53035/],[595.61,/27\.939/],[607.79,/0\.8834/],
  [672.8,/182\.5/],[713.1,/23\.07/],[734.13,/1865\.87/],[739.87,/457\.06/],
  [750.32,/19\.04/],[798.61,/\b110\b/],[871.52,/\b120\b/],
  [879.37,/97\.98/],[914.262,/154\.9/],[930.062,/0\.7746/],[936.902,/39\.23/]
 ])reveal(view,view.times.filter(second=>second<t).reverse(),t,value);
 for(const paused of [false,true]){
  assert.match(view(542.1,paused),/הספק.*94\.23.*kvar/);
  assert.match(view(544,paused),/אנרגיה.*565\.38.*kvarh/);
  assert.match(view(694,paused),/הפרש.*הספקים תגובתיים/);
  assert.match(view(750.4,paused),/457\.063610.*19\.044317/);
  assert.match(view(786,paused),/מתעלמים מהסוללה/);
  assert.match(view(910,paused),/120\^2\+97\.979590\^2/);
  assert.match(view(931,paused),/0\.7746 השראתי.*06:00–16:00.*ללא הקבלים/);
  for(const second of view.times.filter(t=>t>=777.5))assert.doesNotMatch(view(second,paused),/3280|0\.8161/);
  assert.match(view(1042,paused),/נקודת המדידה/);
 }
});
