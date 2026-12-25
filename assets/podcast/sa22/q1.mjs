import {build,text,line,path,box,dot,arrow,keys,lerp,sky,mint,gold,pink,pale,dim} from './board.mjs';

const areas={
 title:[734,10,76,27],road:[124,42,686,28],lamp:[318,70,490,25],power:[626,71,183,24],yield:[317,71,309,24],
 curve:[471,98,339,27],symmetric:[204,98,267,27],size:[293,126,518,27],
 a:[450,182,362,30],under:[61,181,394,32],lux:[655,213,80,25],solo:[279,213,374,25],
 b:[15,240,797,28],c:[56,269,757,55],side:[98,371,160,138],plan:[274,337,467,204],two:[292,338,52,84],
 center:[425,409,75,48],three:[449,450,56,79],s:[308,477,167,65],width:[682,380,59,100],
 plot:[123,613,586,309],zero:[365,622,95,170],far:[398,619,299,160],near:[392,623,152,172],unit:[226,945,382,32]
};
const has=(k,set)=>set.split(' ').includes(k);
const sweep=(t,d=0,w=2)=>{const x=lerp(t,d,w);return x*x*(3-2*x)};
const group=(opacity,s)=>'<g opacity="'+opacity+'">'+s+'</g>';
const ellipse=(x,y,w,h,c,a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" opacity="'+a+'"/>';
const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="none" stroke-width="5"/>';
const dash='stroke-dasharray="10 11"';

// A continuous camera move along a row of lamps. This opening is schematic.
function night(t,id){
 const u=clock(t,id),h=id==='low'?100:id==='high'?189:158;
 let s=box(0,206,720,172,'#223345')+line(0,205,720,205,dim,5)+line(0,378,720,378,dim,5);
 for(let i=-1;i<5;i++){
  const x=232*i-(u*39)%232;
  s+=line(x,204,x,205-h,sky,5)+path('M'+x+' '+(210-h)+'q0 -12 17 -12h28',sky,4)
   +box(x+32,193-h,38,13,gold);
  for(let j=1;j<=6;j++)s+=ellipse(x+50,285,h*.16*j,13*j,gold,.065*179/h);
  s+=group(.075,'<path fill="'+gold+'" d="M'+(x+40)+' '+(205-h)+' l'+(-h*.8)+' '+(h+80)+'h'+(h*1.6)+' L'+(x+60)+' '+(205-h)+'Z"/>')
   +line(x+28,293,x+153,293,pale,5);
 }
 return s+box(240,307,116,48,mint,dim,17)+box(264,311,62,40,'#0c3146',dim,11)
  +box(350,312,9,11,pale)+box(350,339,9,11,pale)
  +text(360,415,'המחשה עקרונית של פיזור האור',pale,25);
}

function plan(t,id){
 const near=has(id,'centerWidth third'),far=has(id,'pair spacing full halfS move15 move6 diagonal pyth distance both'),p=has(id,'touch drop slide found place');
 const solo=id==='solo',u=clock(t,id);
 let s=box(19,110,682,200,'#304458','none',0)+line(19,110,701,110,dim,6)+line(19,310,701,310,dim,6)
  +line(19,210,701,210,pale,3,dash)+line(360,77,360,355,dim,3,dash);
 const a=lerp(u,129.5,3),b=lerp(u,133.4,4.5);
 if(p){
  s+=line(110,110,110,110+100*a,gold,6)+line(110,210,110+250*b,210,gold,6)
   +disk(110+250*b,110+100*a,18+3*Math.cos(t*4),gold);
 }
 if(near||has(id,'both threeWay')){
  s+=line(360,310,360,310-100*lerp(t,0,1),mint,6)+text(410,273,'6 m',mint,25);
 }
 if(far||id==='threeWay'){
  const k=id==='move15'?lerp(t):1;
  for(const x of [110,610]){
   s+=line(x,76,x+(360-x)*k,76,sky,4)+text((x+360)/2,61,'15 m',sky,28);
   if(has(id,'move6 diagonal pyth distance both threeWay')){
    const end=id==='move6'?lerp(t):1;
    s+=line(x,110,x,110+100*end,sky,4)+line(x,210,360,210,sky,4,dash)
      +text(x+(x===110?-38:38),171,'6 m',sky,24);
    const q=id==='move6'?0:id==='diagonal'||id==='pyth'?lerp(t):1;
    s+=line(x,110,x+(360-x)*q,110+100*q,gold,7);
   }
  }
  if(has(id,'full halfS'))s+=text(360,404,'2 × 15 = 30 m',gold,30);
  if(has(id,'distance both'))s+=text(360,404,'d₁ = d₂ ≈ 16.155 m',gold,28);
 }
 if(has(id,'width centerWidth')){
  s+=arrow(550,210,550,112,sky,t)+arrow(550,210,550,309,sky,t)+text(615,202,'12 m',sky,27);
 }
 for(const [x,y,n] of [[110,110,2],[610,110,1],[360,310,3]]){
  const c=near&&n!==3||far&&id!=='both'&&n===3?dim:n===3?mint:gold;
  s+=group(solo&&n!==2?1-.83*lerp(t):1,dot(x,y,c,22)+text(x,y+9,n,'#132639',26));
 }
 return s+dot(360,210,pink,10)+text(334,249,'O',pink,32);
}

// Droplets follow the direction of the jet; light rays keep straight paths.
function shower(t,id){
 const target=has(id,'direction beam ground receive'),light=has(id,'direction beam ground receive lumens reviewUnits summary'),
 spread=id==='hose'?0.15:id==='sprinkler'?.15+.85*sweep(t):1;
 let s=box(291,57,138,24,light?gold:sky)+line(360,9,360,56,dim,10)+line(63,346,657,346,pale,4);
 for(let j=-4;j<=4;j++){
  const x=360+j*59*spread;
  const c=target&&j!==2?dim:light?gold:sky;
  if(light)s+=line(360+j*13,81,x,342,c,target&&j===2?8:3);
  for(let k=0;k<4;k++){
   const a=((t*.45+k/4+j*.043+1)%1);
   s+=dot(360+j*13+(x-360-j*13)*a,83+259*(light?a:a*a),c,5);
  }
 }
 if(has(id,'ground receive'))s+=box(433,336,90,19,mint);
 return s+text(360,399,has(id,'ground receive')?'E  ·  lx':has(id,'direction beam hose sprinkler')?'Iα  ·  cd':light?'Φ  ·  lm':'זרם המים במקלחת',pale,32);
}
function flux(t,id){
 let s=box(57,30,260,80,'#1c394d',sky)+text(187,81,'140 lm/W',sky)
  +box(402,30,260,80,'#1c394d',mint)+text(532,81,'150 W',mint)+text(360,81,'×');
 if(!has(id,'watts powerIn eta nameEta identify multiply')){
  s+=arrow(360,111,360,167,gold,t,0,5)+text(360,205,'21,000 lm',gold,34);
  for(let i=0;i<21;i++)s+=group(lerp(t,.08*i,.4),box(117+70*(i%7),237+34*Math.floor(i/7),61,25,gold));
  if(!has(id,'put flux'))s+=text(360,390,'21 × 1000 lm = 21 klm',pale,31);
 }else s+=arrow(360,124,360,237,gold,t)+text(360,293,'Φ',gold,55);
 return s;
}

// Same physical scale for d and H; the angle is measured from the vertical.
function side(t,id){
 const off=has(id,'offCenter sameD newAngle reread'),near=has(id,'nearA nearValue small')||off;
 const level=has(id,'lowers quarter divide factor newLux')||off;
 const drop=off?sweep(clock(t,id),816,3.6):id==='lowers'?sweep(t):level?1:0;
 const vertical=has(id,'vertical constant numerator denominator lowers quarter divide factor newLux directly height ratio cosZero cubeZero desired swap isolate root saveHeight cube closeCos');
 const x=vertical?325:near?252:102,h=(vertical?264:217)*(1-drop/2),y=330-h;
 const d=vertical?0:217*(near?6:Math.sqrt(261))/Math.sqrt(5250/94);
 const a=Math.atan2(d,h),X=x+d;
 let s=line(32,330,690,330,pale,5)+line(x-49,330,x-49,y,dim,10)+line(x-49,y,x,y,dim,9)
   +line(x,y,x,330,sky,4,dash)+box(x-24,y-9,48,19,gold)
   +text(x-(vertical?137:84),y+h*.5+9,level&&drop===1?'H/2':'H',sky,27);
 if(vertical){
  for(let i=-3;i<=3;i++)s+=line(x,y+11,x+i*h*.24,329,i?dim:gold,i?3:6);
  s+=ellipse(x,331,h*.72,14,gold,.3+.55*drop)+dot(x,329,mint,10)
    +text(x+76,y+58,'0°',gold)+text(x,394,has(id,'factor newLux')?'376 lx':has(id,'lowers quarter divide')?'E′ = ?':'94 lx',mint,32);
 }else{
  const k=lerp(t,0,1.2);
  s+=line(x,328,X,328,mint,6)+line(x,y,x+d*k,y+h*k,gold,6)
    +path('M'+x+' '+(y+61)+' A61 61 0 0 0 '+(x+61*Math.sin(a))+' '+(y+61*Math.cos(a)),pink,4)
    +text(x+(off?30:36),y+(off?79:97),'α',pink,27)+dot(X,330,gold,10)+text(X+25,315,'O',gold,27)
    +text((x+X)/2,383,near?'d = 6 m':'d ≈ 16.155 m',mint,27);
  if(has(id,'farValue nearValue small flat sameD newAngle reread'))s+=text(360,54,'α ≈ '+(180*a/Math.PI).toFixed(2)+'°',pink,32);
 }
 return s;
}

// Read an actual polar scan. The circle spacing in the full resolution scan
// is about 107 pixels per 100 cd/klm. The moving dot stops at the chosen ray.
function polar(t,id,src){
 const far=has(id,'farRay farReading'),near=has(id,'nearRay nearReading'),start=id==='origin';
 const scale=1.07,r=scale*(far?550:near?310:250),a=(far?65.175:near?38.759:0)*Math.PI/180;
 const k=start?0:has(id,'trace nearRay farRay')?lerp(t,0,2.2):1;
 const x=883+r*k*Math.sin(a),y=1370+r*k*Math.cos(a);
 let s='<svg x="18" y="0" width="684" height="366" viewBox="273 1301 1220 652" overflow="hidden"><image width="1753" height="2107" href="'+src+'"/>';
 if(has(id,'rings midway estimate relative summaryCurve')){
  for(const v of [200,300]){
   const R=scale*v;
   s+=path('M'+(883-R)+' 1370 a'+R+' '+R+' 0 0 0 '+(2*R)+' 0','#035f5c',5)
    +text(733,1370+R+18,v,'#0b3145',44);
  }
 }
 s+=dot(883,1370,'#00445e',12)+line(883,1370,x,y,'#b52448',8)+disk(x,y,16+4*Math.sin(4*t),'#b52448')+'</svg>';
 const label=far?'65.18°':near?'38.76°':'0°';
 return s+text(360,408,label+(has(id,'estimate relative farReading nearReading summaryCurve')?'   →   ≈ '+Math.round(r/scale)+' cd/klm':''),gold,32);
}
function sum(t,id){
 const count=has(id,'first')?1:id==='second'?2:3;
 let s='';
 for(let i=0;i<count;i++){
  const w=[15.3,15.3,55.3][i]*7,c=i===2?mint:gold;
  s+=text(48,69+77*i,i+1,pale,27)+box(88,42+i*77,w*lerp(t,.2*i),30,c)
   +text(106+w,68+77*i,(w/7).toFixed(1)+' lx',c,26,'start');
 }
 if(has(id,'together total result')){
  let x=55;
  for(const [i,w] of [107.1,107.1,387.1].entries()){
   s+=box(x,284,(w-3)*lerp(t,.4*i,1),39,i===2?mint:gold);x+=w;
  }
  s+=text(360,389,'O   ≈  85.9 lx',pale,34);
 }
 return s;
}
const views={night,plan,shower,flux,side,sum,
 heightKeys:t=>keys(t,['DEG','√( 5250 ÷ 94 )','=  →  STO A'],'7.47335693 m'),
 farKeys:t=>keys(t,['DEG   ·   SHIFT  tan','√(15² + 6²) ÷ A',')   ='],'65.17525°'),
 cosKeys:t=>keys(t,['DEG  ·  cos ( 65.17525 )','xⁿ  3  →','× 11550 ÷ A²  ='],'15.304 lx')
};
const lesson=build(1,areas,String.raw`
0|intro|night|road|||כביש בלילה|בנסיעה רצופה עוברים מתחום ההארה של פנס אחד לתחום של השכן.
11.2|overlap|night|plan|||איפה כתמי האור חופפים?|הפנסים מאירים גם את האזור שביניהם. במרכז הכביש נחשב כל תרומה בנפרד.
20.4|driver|night|road|||איך רואים את הדרך גם בין העמודים?|גובה העמוד, המרווח וצורת הפיזור קובעים כמה אור יגיע לכל נקודה.
27.1|geometry|plan|plan|||הגאומטריה של הפנסים|שני פנסים בשפה אחת ופנס שלישי מולם. העיגול הוורוד הוא נקודת הבדיקה.
39.5|goal|plan|plan|||מה נלמד בשאלה אחת?|נחבר בין השרטוט, הגרף והחישוב על הקרקע.
54.6|paper|scan|title|||קיץ 2022 מועד א׳ · שאלה 1|שאלון מה״ט 90624 במערכות הספק ומתקני חשמל.
65|original|scan|plan|||הצילום המקורי · עמ׳ 2 בשאלון|אפשר לפתוח את השאלה המלאה ולהגדיל כל איור.
76.2|read|scan|title|||קוראים את הפתיח|שימו לב לשני האיורים השונים באותו עמוד.
82.5|setup|scan|road|||פנסי לד על עמודי מתכת|באיור א׳ מוצג הסידור לאורך הכביש.
90.8|watts|scan|power|P=150\,\mathrm W||הספק חשמלי לפנס אחד|הנתון הראשון ביחידות ואט.
93|eff|scan|yield|\eta_E=140\,\mathrm{lm/W}||יעילות אורית|כל ואט חשמלי מפיק כאן 140 לומן.
97.9|figureB|scan|curve|||איור ב׳ · התפלגות האור|מהגרף נקרא את העוצמה בכיוון הדרוש לנו.
101.6|sym|scan|symmetric|||ההוראה בסוגריים|בכל הקריאות משתמשים בעקומה הסימטרית בלבד.
106.2|sizes|scan|size|A=12\,\mathrm m,\quad S=15\,\mathrm m||שני מרחקים בשני כיוונים|נזהה באיור מאיזו נקודה עד איזו נקודה נמדד כל מרחק.
112.3|data|scan|plan|||איור א׳ · פריסת הפנסים|משמאל רואים את גובה העמוד במבט צד. מימין רואים את הכביש מלמעלה.
119.7|above|plan|plan|||מבט על|הפס המקווקו האופקי עובר במרכז הכביש.
124.1|touch|plan|two|||מתחילים בפנס 2|מצאו את העיגול הצהוב בפינה השמאלית העליונה של הכביש.
129.4|drop|plan|plan|||יורדים עד קו האמצע|עוברים חצי מרוחב הכביש.
133.3|slide|plan|plan|||מחליקים ימינה|עוצרים במפגש עם הקו שעובר בפנס 3.
139|found|plan|center|||הגענו לנקודה O|זו האות האנגלית שמסמנת את מיקום המדידה.
144.9|place|scan|center|||האות O באיור א׳|כאן נחשב את ההארה בסעיף ב׳.
153.2|directionZero|scan|zero|||המספר 0 בגרף|אפס מעלות מציין את הכיוון האנכי כלפי מטה.
161.1|distinguish|scan|plan|||מקום וכיוון|הנקודה קבועה על הכביש. כיוון הקרן נקבע מכל פנס אל הנקודה.
166.9|terms|scan|lamp|||ואט, לומן, קנדלה ולוקס|נזהה מה מודדים בכניסה לפנס, ביציאה ממנו ועל הקרקע.
175.8|powerIn|flux|lamp|P=150\,\mathrm W||מה אומר ההספק?|כדי להבין כמה אור יופק צריך לדעת גם את היעילות האורית.
183.8|electric|scan|power|||ואט · הספק חשמלי|זו צריכת האנרגיה ליחידת זמן.
187.5|water|shower|lamp|||נדמיין מקלחת|אפשר לספור את כל המים ואפשר לבדוק כמה מהם מגיעים למקום אחד.
191.8|lumens|shower|yield|||לומן · שטף אור|סוכמים את האור שיוצא מהפנס לכל הכיוונים.
196.8|litres|shower|yield|||כל המים בדקה|הכמות הכוללת דומה לשטף האור.
205.4|direction|shower|curve|||קנדלה · עוצמת אור בכיוון מסוים|העדשה קובעת איך מתחלק האור בין הכיוונים.
214.5|hose|shower|curve|||סילון מרוכז|אותה כמות מים יכולה להתרכז סביב כיוון אחד.
219.3|sprinkler|shower|curve|||ממטרה מפזרת את המים|כשהפיזור רחב יותר, פחות מים עוברים בכל גזרה צרה.
225.2|beam|shower|curve|||בוחרים כיוון אחד|הקרן המודגשת מייצגת כיוון שאליו הפנס שולח אור.
228.9|ground|shower|under|E_A=\frac{\phi}{A}|19|לוקס · הארה על משטח|בודקים כמה שטף מתקבל ליחידת שטח. מטר רבוע שמקבל לומן אחד מואר בממוצע בלוקס אחד.
235.6|receive|shower|under|1\,\mathrm{lx}=1\,\mathrm{lm/m^2}|19|מה הגיע לאספלט?|הפס הירוק מייצג את אזור המדידה הקטן.
239.2|reviewUnits|shower|lamp|||מהפנס לקרקע|לומן לשטף הכולל, קנדלה לעוצמה בכיוון הנבחר ולוקס להארה המתקבלת.
246.8|a|scan|a|||סעיף א׳ · גובה העמודים|מחפשים את הגובה המסומן באות H.
253.8|where|scan|under|||מודדים על הקרקע ליד העמוד|בשאלה מפרשים זאת כנקודה בדיוק מתחת לפנס.
257.1|givenLux|scan|lux|E_0=94\,\mathrm{lx}||נדרשים 94 לוקס|ערך ההארה נתון בסעיף הזה.
260.1|ignore|scan|solo|||מתעלמים משני הפנסים הסמוכים|נחשב את תרומתו של פנס אחד בלבד.
264.3|directly|side|side|\alpha=0^\circ||ישר למטה|הקרן המרכזית והאנך מתלכדים. המרחק לנקודה שווה לגובה.
271.5|solo|plan|solo|||מבודדים פנס אחד|הפנסים האחרים נשארים במקומם ואינם משתתפים בחישוב הזה.
277.2|firstTask|scan|lamp|||שלב ראשון · כמה אור מפיק פנס אחד?|נצטרך את שני הנתונים של הפנס.
280.6|eta|flux|yield||19|נוסחאון מה״ט · פברואר 2026 · עמ׳ 19|חפשו את הקשר בין שטף אור, נצילות אורית והספק.
288.8|nameEta|flux|yield||19|נצילות אורית|הסימן אטא עם אינדקס E מציין את היעילות האורית בשאלה.
293.4|identify|flux|lamp|\eta_E=\frac{\phi}{P}|19|קוראים את הנוסחה המקורית|במונה שטף בלומן ובמכנה הספק בוואט.
300.5|multiply|flux|lamp|\eta_E\cdot P=\frac{\phi}{P}\cdot P=\phi|19|כופלים את שני האגפים בהספק|הגורם שבמכנה מצטמצם ונשאר שטף האור.
305.9|put|flux|lamp|\phi=140\cdot150\,\mathrm{lm}|19|מציבים את שני נתוני הפנס|לומן לוואט כפול ואט משאיר לומן.
311|flux|flux|lamp|\phi=21{,}000\,\mathrm{lm}|19|שטף הפנס · 21,000 לומן|זה השטף הכולל של פנס אחד.
314.6|convert|flux|unit|0:1|19|מחלקים באלף ומקבלים 21 קילו־לומן|כל מלבן מייצג אלף לומן. הפתרון מסמן את השטף באות היוונית פי.
321.5|scale|scan|unit|||מה כתוב מתחת לגרף?|יחידת הקריאה היא קנדלה לכל קילו־לומן. תמיד בודקים את יחידות הגרף הנתון.
329.5|factor21|flux|unit|\Phi_{\rm klm}=21000/1000=21|19|שומרים את הגורם 21|נכפול בו כל קריאה מהגרף הזה.
335|curve|scan|plot|||שלב שני · קוראים את העקומה|זהו איור ב׳ המקורי. התבוננו בעקומה הכהה ששני צדדיה דומים.
344|origin|polar|zero|||מתחילים בנקודה העליונה|ראשית הקרניים היא במרכז הקו העליון. האפס הזוויתי נמצא בכיוון מטה.
347.3|trace|polar|zero|||יורדים לאורך האנך|עוקבים אחר הקרן שיוצאת מהפנס בכיוון אפס מעלות.
352.8|hit|polar|zero|||עוצרים בחיתוך עם העקומה הסימטרית|העקומה השנייה אינה נדרשת בשאלה.
359.5|rings|polar|zero|||קוראים לפי המרחק מהמרכז|הקשתות המודגשות מייצגות 200 ו־300 קנדלה לקילו־לומן.
365.2|midway|polar|zero|||החיתוך בערך באמצע|המרווח בין שתי הקשתות הוא 100 יחידות.
373.8|estimate|polar|zero|i_0\approx250\,\mathrm{cd/klm}||אומדן מהגרף · כ־250|מסמנים באות קטנה מפני שהערך מיוחס לאלף לומן.
380.5|relative|polar|unit|I_0=i_0\cdot\Phi_{\rm klm}||מהקריאה לעוצמה של הפנס|הקריאה 250 היא לכל אלף לומן. לפנס יש 21 אלפי לומן.
386.4|candela|b01|zero|I_0\approx250\cdot21=5250\,\mathrm{cd}||כ־5250 קנדלה ישר למטה|היחידות של קילו־לומן מצטמצמות.
391.1|accuracy|polar|zero|I_0\approx5250\,\mathrm{cd}||דיוק חשוב · גם 5250 קנדלה הוא אומדן|הכפל עצמו מדויק, אך הוא מבוסס על קריאה מקורבת של 250 מהגרף.
395.3|height|side|side||19|שלב שלישי · מוצאים את הגובה|עוברים לחלק התחתון של עמ׳ 19 בנוסחאון.
400.8|ratio|side|side|E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}|19|תאורת חוץ · הארה בנקודה|אות הגובה הקטנה בנוסחאון מייצגת את אותו גובה המסומן בשאלה באות גדולה.
409.5|cube|side|side|E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}|19|מעלים את ערך הקוסינוס בחזקה שלישית|במכנה מופיע ריבוע הגובה במטרים.
414.5|cosZero|side|zero|\cos(0^\circ)=1|19|הזווית היא אפס מעלות|הצבה של כיוון אנכי משאירה גורם אחד.
420.3|cubeZero|side|under|E_0=\frac{5250\cdot1^3}{H^2}|19|המונה נשאר 5250|אחת בשלישית שווה אחת.
426.6|desired|side|lux|94=\frac{5250}{H^2}|19|מציבים 94 לוקס|הגובה הוא הנעלם היחיד.
429.7|swap|side|a|94\cdot H^2=5250|19|כופלים את שני האגפים בריבוע הגובה|כך נפטרים מהמכנה.
434.5|isolate|side|a|H^2=\frac{5250}{94}|19|מחלקים את שני האגפים ב־94|קיבלנו את ריבוע הגובה.
438|root|side|a|2:3|19|מוציאים שורש חיובי|כל המנה נמצאת מתחת לשורש.
441.1|calculator|heightKeys|a|3|19|מחשבון · שומרים את השבר בתוך השורש|פותחים סוגריים סביב המנה המלאה.
446.1|degree|heightKeys|a|3|19|מצב מעלות · DEG|בשלבים הבאים נקליד זוויות במעלות.
449.6|brackets|heightKeys|lux|H=\sqrt{\frac{5250}{94}}|19|מקלידים 5250 חלקי 94 בתוך השורש|המספר במונה הוא עוצמת האור בקנדלה.
455.8|closeCos|side|zero|(\cos\alpha)^3=\cos\alpha\cdot\cos\alpha\cdot\cos\alpha|19|סוגרים את הקוסינוס לפני החזקה|החזקה חלה על תוצאת הקוסינוס. בהמשך נשתמש בזוויות שונות מאפס.
464.7|answerA|heightKeys|a|H\approx7.47336\,\mathrm m|19|תשובה א׳ · כ־7.47 מטר|בדיקה הפוכה מחזירה 94 לוקס מתחת לפנס.
470.4|saveHeight|side|side|5250/H^2\approx94\,\mathrm{lx}|19|שומרים את הגובה המלא|במחשבון נשתמש בזיכרון A. בשרטוט האות A מסמנת את רוחב הכביש.

478.4|b|scan|b|||סעיף ב׳ · הארה בנקודה O|קוראים שוב את הגדרת נקודת המדידה.
483.5|middle|scan|center|||אמצע המרחק ומרכז הכביש|שני התנאים מציבים את הנקודה במפגש הקווים.
489.7|threeWay|plan|plan|||אל אותה נקודה משלושה פנסים|תחילה מודדים על הכביש, אחר כך מוסיפים את הגובה במבט צד.
497.8|map|scan|plan|||חוזרים לאיור א׳|שימו לב לסימוני המידות לצד שפות הכביש.
503.8|width|plan|width|A=12\,\mathrm m||רוחב הכביש · 12 מטר|הקו המקווקו חוצה את הרוחב לשניים.
506.8|centerWidth|plan|center|A/2=12/2=6\,\mathrm m||מהשפה עד המרכז · 6 מטרים|זו ההתקדמות לרוחב מכל אחד מהפנסים.
511.6|third|plan|three|d_3=6\,\mathrm m||פנס 3 נמצא בדיוק מול O|כל הדרך על הקרקע היא חצי מרוחב הכביש.
515.6|pair|plan|plan|||מה המרחק מפנסים 1 ו־2?|צריך להתקדם גם לאורך הכביש.
518.1|spacing|scan|size|S=15\,\mathrm m||מאתרים את המידה S|חפשו את קצות קו המידה בתחתית האיור.
521.4|full|plan|plan|||בין פנסים 1 ו־2 יש שני מרווחים|חלוקת 15 בשתיים תקצר בטעות את המרחק.
527.1|look|scan|s|||קו המידה המקורי|הקו מתחיל מתחת לפנס 2 ומסתיים בקו של פנס 3.
534.8|halfS|plan|s|2S=2\cdot15=30\,\mathrm m||15 מטר הם כבר חצי מהמרווח|גם פנס 1 נמצא 15 מטר מהקו העובר דרך O.
545.4|move15|plan|plan|||עוברים 15 מטר לאורך הכביש|לשני הפנסים אותו הפרש אופקי מהמרכז.
551.1|move6|plan|width|||ועוד 6 מטרים לרוחב|הניצבים שעל הקרקע מאונכים זה לזה.
555|diagonal|plan|plan|d^2=S^2+(A/2)^2||פיתגורס במבט על|מחברים את ריבועי הניצבים ומוציאים שורש כדי למצוא את האלכסון.
561.5|pyth|plan|plan|d=\sqrt{15^2+6^2}=\sqrt{261}||מציבים את המידות במטרים|שני הריבועים נמצאים בתוך השורש.
566|distance|plan|plan|d_{1,2}\approx16.1555\,\mathrm m||כ־16.155 מטר על הקרקע|אורך קרן האור עצמה גדול יותר מפני שהיא מתחילה בגובה העמוד.
569.7|both|plan|plan|d_{1,2}\approx16.1555\,\mathrm m,\quad d_3=6\,\mathrm m||שני מרחקים לשלושה פנסים|נעבור כעת למישור אנכי דרך כל פנס ונקודת המדידה.
576.4|turn|side|side||19|מבט צד · השרטוט בעמ׳ 19|המרחק על הכביש הופך לבסיס המשולש. הגובה ניצב לקרקע.
581.2|angle|side|side|\tan\alpha=\frac{d}{H}|19|מודדים את הזווית מהאנך|מול הזווית נמצא המרחק על הקרקע. צמוד אליה נמצא גובה הפנס.
585.5|inverse|side|side|\alpha=\tan^{-1}\left(\frac{d}{H}\right)|19|מחשבון · SHIFT ואז tan|הטנגנס ההפוך מחזיר את הזווית מתוך היחס בין הניצבים.
595.6|previous|side|a|H\approx7.47336\,\mathrm m||הגובה נשמר מסעיף א׳|השתמשו במספר המלא ששמרתם.
600.4|farA|side|plan|4|19|זווית הפנסים הרחוקים|במונה אלכסון המלבן שעל הכביש. במכנה גובה העמוד.
603.5|farInput|farKeys|plan|5|19|מקלידים במעלות|יוצאים מהשורש לפני החלוקה בגובה השמור במחשבון.
609|farValue|side|far|\alpha_{1,2}\approx65.18^\circ|19|שתי זוויות שוות · 65.18 מעלות|שתי הקרניים נטויות מאוד ביחס לאנך.
612.7|nearA|side|three|6:7|19|הפנס הקרוב · בסיס של 6 מטרים|נשתמש באותו גובה ובמרחק אופקי קצר יותר.
617.6|nearValue|side|near|\alpha_3\approx38.76^\circ|19|הזווית השלישית · 38.76 מעלות|זו זווית קטנה יותר מהאנך, בדיוק כפי שרואים במבט הצד.
621.6|plot|scan|plot|||חוזרים לגרף עם שתי הזוויות|כל כיוון חותך את אותה עקומה במרחק שונה ממרכזה.
627.6|graphWarning|scan|symmetric|||הקריאות הן אומדנים|משתמשים שוב בעקומה העבה והסימטרית.
631.1|farRay|polar|far|||מעבירים קרן ב־65.18 מעלות|החיתוך בקצה האונה הרחבה. מודדים את המרחק לאורך הקרן.
635.1|farReading|polar|far|i_{1,2}\approx550\,\mathrm{cd/klm}||לכל אחד מהרחוקים כ־550|ממשיכים את מרווחי הסקאלה מעבר לקשת של 400.
638.6|nearRay|polar|near|||כעת 38.76 מעלות|הקרן קרובה יותר לאנך. עוצרים שוב במפגש עם אותה עקומה.
642.5|nearReading|polar|near|i_3\approx310\,\mathrm{cd/klm}||לפנס הקרוב כ־310|החיתוך קצת מעבר למעגל של 300.
646|times21|flux|unit|I_\alpha=i_\alpha\cdot\Phi_{\rm klm}||כופלים כל קריאה ב־21|השטף של שלושת הפנסים זהה.
649.6|farI|polar|far|I_{1,2}\approx550\cdot21=11550\,\mathrm{cd}||עוצמה של כ־11,550 קנדלה לכל פנס רחוק|זו העוצמה בכיוון מנורת הפנס אל מרכז הכביש.
654.6|nearI|polar|near|I_3\approx310\cdot21=6510\,\mathrm{cd}||הפנס הקרוב · כ־6510 קנדלה|העוצמה בכיוון הזה קטנה יותר.
659.5|compare|plan|three|I_3\approx6510\,\mathrm{cd}||הקרוב שולח פחות קנדלה בכיוון הנדרש|האם התרומה שלו בלוקס תהיה קטנה יותר?
665|compareFar|side|far|I_{1,2}\approx11550\,\mathrm{cd}||לקרן הרחוקה יש דרך ארוכה יותר|גם הזווית שבה הקרן פוגשת את הכביש משפיעה על ההארה.
673.5|cosine|side|side|E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}|19|ההסבר נמצא בקוסינוס בשלישית|לכל הפנסים גובה זהה. משווים את שני הגורמים במונה.
683|small|side|near|(\cos38.759^\circ)^3\approx0.4742|19|קרוב לאנך · גורם גדול יותר|פנס 3 מאיר את המרכז בזווית קטנה יחסית.
687.4|flat|side|far|(\cos65.175^\circ)^3\approx0.0740|19|קרן אלכסונית · גורם קטן|לפנסים 1 ו־2 זווית גדולה יותר ולכן הקוסינוס קטן יותר.
691|path|side|side|8|19|פיתוח · מתחשבים באורך הקרן|ריבוע המרחק במכנה תורם שני גורמי קוסינוס כשעוברים מהמרחק לגובה.
696.6|projection|side|side|8:9|19|ההיטל על הכביש מוסיף עוד קוסינוס|אלומה אלכסונית מתפרסת על שטח גדול יותר.
701.5|why|b50|side|9|19|בסך הכול שלושה גורמי קוסינוס|לכן מספר הקנדלות לבדו אינו קובע כמה לוקס יתקבלו.
709|placeValues|plan|plan|10|19|מציבים לכל פנס בנפרד|שתי התרומות הזהות נספרות פעמיים. את תרומת פנס 3 נוסיף פעם אחת.
713.1|powerKeys|cosKeys|far||19|מחשבון · קודם סוגרים את הקוסינוס|מעלים בחזקה שלישית ומכפילים בעוצמת האור. בזיכרון A שמור הגובה.
719.1|farSub|side|far|E_1=E_2\approx\frac{11550\cdot(\cos65.175^\circ)^3}{7.47336^2}|19|הצבת הנתונים של כל פנס רחוק|במכנה ריבוע הגובה ששמרנו.
724.7|first|sum|plan|E_1\approx15.304\,\mathrm{lx}|19|פנס 1 · כ־15.3 לוקס|זו התרומה הראשונה לנקודה O.
728.3|second|sum|plan|E_1=E_2\approx15.3\,\mathrm{lx}|19|פנס 2 · עוד כ־15.3 לוקס|הסימטריה נותנת בדיוק אותו מרחק ואת אותה זווית.
732.3|last|sum|three|E_3\approx\frac{6510\cdot(\cos38.759^\circ)^3}{7.47336^2}|19|פנס 3 · כ־55.3 לוקס|למרות העוצמה הקטנה יותר, תרומתו להארה במרכז היא הגדולה ביותר.
738.3|together|sum|center|11|19|מחברים את שלוש ההארות בנקודה O|בפתרון המשותף הוציאו את שטף האור ואת ריבוע הגובה מחוץ לסוגריים.
742.3|total|sum|center|E_O\approx15.3+15.3+55.3|19|15.3 ועוד 15.3 ועוד 55.3 לוקס|במחשבון שומרים את הספרות עד לסיום החיבור.
746.2|result|sum|b|E_O\approx85.9\,\mathrm{lx}|19|תשובה ב׳ · כ־85.9 לוקס במרכז|הערך בקירוב בגלל קריאות עקומת האור.
753.4|c|scan|c|||סעיף ג׳ · מה יקרה בחצי הגובה?|נדרש נימוק מילולי. נעזר בנוסחה כדי להבין את השינוי.
764.9|vertical|side|under|||חוזרים לנקודה מתחת לפנס|כמו בסעיף א׳ בוחנים את תרומת הפנס שמעל נקודה זו.
767.4|constant|side|zero|\alpha=0^\circ,\quad\cos0^\circ=1|19|הכיוון נשאר אנכי|הנמכת הפנס אינה משנה את הזווית אל הנקודה שמתחתיו.
773.6|unchanged|polar|zero|I_0\approx5250\,\mathrm{cd}||אותה קריאה מהגרף|אותו פנס ואותו כיוון נותנים אותה עוצמת אור.
777|numerator|side|c|E_0=\frac{I_0\cdot(\cos0^\circ)^3}{H^2}|19|המונה נשאר קבוע|גם עוצמת האור וגם גורם הקוסינוס נשמרים.
780.7|denominator|side|c|E_0=\frac{I_0}{H^2}|19|המכנה הוא הגובה בריבוע|נשנה רק את הגובה.
784.5|lowers|side|c|\left(\frac H2\right)^2=\frac{H^2}{4}|19|חצי גובה נותן רבע במכנה|מקצרים את העמוד בחצי. שימו לב שהנקודה על הקרקע נשארת במקום.
788.4|divide|side|c|E'_0=\frac{I_0}{H^2/4}=4\cdot\frac{I_0}{H^2}|19|חלוקה ברבע שקולה לכפל בארבע|ההארה מתחת לפנס גדלה פי ארבעה.
793.9|factor|side|c|E'_0=4\cdot94=376\,\mathrm{lx}|19|תשובה ג׳ · מ־94 ל־376 לוקס|למבחן מספיק להסביר שהזווית קבועה וריבוע הגובה במכנה קטן פי ארבעה.
801.7|ask|scan|center|||שאלת הבנה · ומה בנקודה O?|נסו לנבא מה ישתנה אם נוריד גם שם את הפנסים לחצי הגובה.
809.8|offCenter|side|three|||נבחן את הדרך מפנס 3 אל המרכז|המרחק על הקרקע קבוע. הסתכלו בזווית בין האנך לקרן.
813.3|sameD|side|three|\tan\alpha_3=\frac{6}{H}||ששת המטרים נשארים קבועים|הגובה יורד ולכן היחס בין המרחק האופקי לגובה גדל.
819.6|newAngle|side|three|\alpha'_3=\tan^{-1}\left(\frac{6}{H/2}\right)||הזווית משתנה|גם הקוסינוס וגם כיוון הקריאה מהעקומה משתנים.
827|reread|side|plot||19|הרחבה לימודית · דרושה קריאה חדשה|במרכז הכביש צריך לחשב מחדש את התרומה של כל אחד מהפנסים.
833.3|summary|shower|lamp|||סיכום · מהפנס אל הכביש|השטף בלומן, העוצמה בכיוון המבוקש בקנדלה וההארה על הכביש בלוקס.
840.6|summaryCurve|polar|zero|||מהגרף והגאומטריה אל ההארה|מודדים זווית מהאנך, קוראים עוצמה יחסית ומכפילים בשטף בקילו־לומן.
846.1|recall|plan|plan|||שלוש התוצאות|גובה כ־7.47 מטר, במרכז כ־85.9 לוקס ומתחת לפנס בחצי הגובה 376 לוקס.
854.8|design|night|road|||הרחבה לימודית · פיזור האור לאורך הדרך|בתכנון צריך לבדוק נקודות רבות לאורך הכביש ולרוחבו.
857.4|low|night|c|||המחשה בלבד · פנס נמוך|הערך של 376 לוקס מתייחס לנקודה אחת. ממנו לבדו אי אפשר להסיק שיש סנוור או חושך בין העמודים.
865.7|high|night|side|||פנס גבוה יותר|ההארה ממש מתחתיו תקטן. במקומות אחרים נבדוק שוב את הזוויות.
869.8|balance|night|plan|||מחברים בין הגובה, המרווח והתפלגות האור|כל שינוי במיקום עשוי לשנות את הקריאות שנקבל מהעקומה.
878.4|lastLook|night|plot|||חוזרים לכביש בלילה|בכל נקודה צריך לשאול מאילו פנסים מגיע אור ובאילו זוויות.
889|end|night|plan|||זכרו את שני המבטים|מלמעלה מוצאים מרחק אופקי. מהצד מוצאים את הזווית מהאנך.

`,[
 'מתחת לפנס אחד הזווית אפס. קריאה של כ־250 קנדלה לקילו־לומן נותנת גובה של כ־7.47 מטר.',
 'במרכז הכביש שתי תרומות של כ־15.3 לוקס ועוד כ־55.3 לוקס. יחד כ־85.9 לוקס.',
 'מתחת לפנס הזווית נשמרת, וחצי גובה מקטין את המכנה פי ארבעה. ההארה גדלה מ־94 ל־376 לוקס.'
],{
 distinguish:['מה מסמנת האות O באיור א׳?','נקודת מדידה','זווית של אפס מעלות','האות מציינת את מרכז הכביש. המספר אפס בגרף מציין כיוון.'],
 factor21:['במה כופלים את הקריאה ביחידות קנדלה לקילו־לומן?','ב־21,000','ב־21','21,000 לומן הם 21 קילו־לומן.',1],
 halfS:['מה המרחק לאורך הכביש מפנס 2 לקו של פנס 3?','15 מטר','7.5 מטר','המידה S מסתיימת כבר בקו האמצע.'],
 angle:['מאיזה קו נמדדת הזווית בעקומת האור?','מהכביש','מהאנך','כיוון האפס באיור ב׳ הוא ישר מתחת לפנס.',1],
 result:['איזה פנס תורם הכי הרבה לוקס במרכז?','פנס 3','פנס 1','לפנס 3 זווית קטנה יותר. גורם הקוסינוס בשלישית גדול בהרבה.'],
 ask:['האם כלל פי ארבעה תקף אוטומטית במרכז הכביש?','כן','לא','במרכז הכביש גם הזווית משתנה וצריך לקרוא שוב את העקומה.',1]
},views);
export const {rows,notes,quizzes,sections,marks,sizes,layoutLine}=lesson;
const cues=new Map(rows.map(row=>[row[1],row]));
function clock(t,id){return cues.get(id)[0]+t}
export function draw(id,t,images){
 return cues.get(id)[6]==='polar'?polar(t,id,images[0]):lesson.draw(id,t,images);
}
