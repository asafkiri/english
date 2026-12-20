import {arrow,box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// All coordinates refer to the 720 × 430 media board. The C strip is a
// horizontal area in section, not a point with an assumed distance to the wall.
const edge=365, floor=307, wall=165, top=57, level=floor-80;
function poolZone(t,id){
  const key=['givenC','rulesC','figureC','zero','outsideC','first','limitC','stripC','heightC','resultC','edgeC'].indexOf(id)+1;
  const located=key<=2||key===5||key>=8;
  const one=key>=6, height=key===1||key===2||key>=9;
  const w=(edge-wall)*(id==='first'?lerp(t,0,1.85):1);
  let s=box(edge,floor,315,102,'#204977',sky,0)
    +path('M365 333'+ 'q15 -10 30 0t30 0'.repeat(5),sky,3)
    +text(522,390,key>=4?'אזור 0':'בריכה',key===4?gold:pale,31)
    +line(wall,top,wall,floor,pale,6)+line(wall,floor,edge,floor,pale,6)
    +text(78,87,'קיר',pale,27)+text(261,394,'שפת הבריכה',pale,25)
    +line(339,365,edge,floor,sky,3);
  if(key===4||key===5){
    s+=line(edge,floor,edge+315*lerp(t),floor,gold,5)
      +text(520,285,'מפלס הגלישה',gold,26);
  }
  if(one){
    s+=box(edge-w,top,w+315,floor-top,'#18474d',mint,0)
      +text(525,115,'אזור 1',mint,34)
      +line(edge,top,edge,floor,mint,3,'stroke-dasharray="7 7"')
      +line(wall,35,edge,35,sky,3)+line(wall,26,wall,46,sky,3)+line(edge,26,edge,46,sky,3)
      +box(220,9,90,43,'#14263a')+text(265,40,'2 m',sky,28);
    if(key>=7){
      s+=arrow(135,floor,135,top,sky,id==='limitC'?t:60,0,4)
        +text(72,185,'2.5 m',sky,30);
    }
  }
  if(located){
    const y=level;
    s+=line(wall+5,y,edge-5,y,gold,8)+text(265,y-21,'C',gold,34);
    if(height)s+=arrow(206,floor,206,level,gold,['givenC','heightC'].includes(id)?t:60,0,4)
      +text(288,281,'0.8 m',gold,28);
    if(key===5)s+=text(265,153,'מחוץ לאגן',gold,26);
    if(key===8||key===11)s+=arrow(edge,135,wall+2,135,gold,t);
    if(key>=10)s+=arrow(494,level,edge-8,level,gold,id==='resultC'?t:60,0,4)+text(573,level+10,'שטח C',gold,28);
  }
  if(key===2||key===3){
    s+=text(518,106,key===2?'תקנה 1':'איור 1',sky,32)
      +text(518,157,key===2?'עמ׳ 471':'עמ׳ 482',sky,28);
  }
  if(key<2)s+=text(526,123,'חתך צד',pale,28);
  return s+dot(edge,floor,gold,7);
}

function poolWindow(t,id){
  if(id==='law'||id==='alts'){
    const next=id==='alts';
    return text(360,51,'תקנות החשמל בבריכה',pale,31)
      +box(105,83,510,111,'#193b58',sky)
      +text(360,128,'תקנה 9(ב) · עמ׳ 478',sky,29)
      +text(360,168,'תאורה מאחורי אשנב אטום',pale,27)
      +(next?arrow(360,202,360,270,gold,t,0,5)
        +box(105,280,510,111,'#18474d',mint)
        +text(360,325,'תקנה 2(2) · עמ׳ 476',mint,29)
        +text(360,365,'שלוש חלופות להגנת המעגל',pale,27):
        line(180,224,180+360*lerp(t,1.5,1.2),224,gold,4)
        +text(360,293,'גישה מבחוץ בלבד',mint,30)
        +text(360,354,'ללא מגע בין חלק חשמלי למסגרת',mint,27));
  }
  const access=id!=='window', sealed=access&&id!=='access';
  const beam=id==='window'?lerp(t,0,2):1;
  return box(334,52,354,301,'#204d72',sky,0)
    +box(263,29,70,96,'#53687f',pale,2)+box(263,273,70,80,'#53687f',pale,2)
    +box(275,125,22,148,'#84e4ff',mint,2)
    +path('M334 67'+'q17 -8 34 0t34 0'.repeat(5),sky,3)
    +text(512,114,'מים',pale,29)+text(138,76,'תעלה יבשה',pale,29)
    +box(93,151,66,96,'#344e66',pale,9)+dot(167,199,gold,31)
    +[-1,0,1].map(d=>line(199,199+d*12,199+430*beam,199+d*(12+64*beam),gold,4)).join('')
    +text(297,403,'אשנב אטום למים',mint,29)+line(242,367,284,264,mint,3)
    +(access?arrow(32,312,124,255,mint,id==='access'?t:60,0,5)+text(131,336,'גישה מבחוץ',mint,25):'')
    +(sealed?line(496,281,531,316,pink,7)+line(531,281,496,316,pink,7)
      +text(514,403,'אין גישה מהמים',pink,25):'');
}

const methods=['מתח בטיחות נמוך מאוד','מפסק מגן','הפרד מגן'];
function poolProtection(t,id){
  const n=['selv','volts','cover','insulate'].includes(id)?0:['rcd','leak','amps'].includes(id)?1:2;
  const c=[gold,sky,mint][n];
  let s=box(30,16,660,68,'#17364c',c)
    +text(359,62,'חלופה '+(n+1)+' · '+methods[n],c,31);
  if(n===0){
    const cover=id==='cover'||id==='insulate';
    s+=text(360,148,'SELV',gold,42)
      +line(202,171,202+316*lerp(t,0,1),171,gold,4);
    if(id!=='selv')s+=text(188,229,'AC ≤ 12 V',pale,33)+text(531,229,'DC ≤ 30 V',pale,33)
      +text(360,229,'או',sky,26);
    if(cover){
      s+=box(75,270,570,126,'#153448',mint)+text(360,314,'הגנה ממגע בחלק חי',mint,28)
        +text(360,367,id==='cover'?'IP2X':'IP2X   /   500 V AC · ≥ 60 s',pale,32);
    }
    if(id==='selv')s+=text(360,270,'מתח בין שני מוליכים',pale,30);
    if(id==='volts')s+=text(188,282,'חילופין',sky,27)+text(531,282,'ישר',sky,27);
  }else if(n===1){
    s+=box(228,133,264,87,'#193b58',sky)+text(360,188,'מפסק מגן',sky,30)
      +line(81,176,228,176,pale,4)+line(492,176,618,176,pale,4)
      +dot(631,176,gold,21)+arrow(81,119,221,119,sky,t,0,4)
      +text(360,287,'לכל מעגל סופי',pale,31);
    if(id!=='rcd')s+=text(360,366,id==='amps'?'30 mA = 0.030 A':'IΔn ≤ 30 mA',gold,36);
  }else{
    s+=path('M97 116H277'+'q51 16 0 32'.repeat(4)+'H97',sky,5)
      +path('M620 156V116H443'+'q-51 16 0 32'.repeat(4)+'H620V204',gold,5)
      +line(352,112,352,246,mint,4)+line(368,112,368,246,mint,4)
      +dot(620,180,gold,24)+arrow(95,175,259,175,sky,t,0,4)+text(360,299,'שנאי מבדל',mint,27);
    if(id==='emptyPool')s+=box(64,332,592,67,'#422d3c',pink)
      +text(360,376,'שימוש רק כשאין אנשים בבריכה',pink,28);
  }
  return s;
}

// These are schematic regions for locating the supply, not a wiring diagram.
function poolSupply(t,id){
  const show=id==='supply';
  return text(360,54,'מתח בטיחות נמוך מאוד או הפרד מגן',pale,30)
    +box(258,127,150,157,'#3b394c',pink,0)+text(333,216,'אזור 2',pink,29)
    +box(408,127,275,157,'#18474d',mint,0)+text(546,216,'אזור 1',mint,29)
    +box(534,284,149,108,'#204977',sky,0)+text(609,351,'אזור 0',sky,29)
    +line(33,284,534,284,pale,5)
    +(show?arrow(257,106,122,106,gold,t,0,5)+box(28,155,200,92,'#3b342b',gold)
      +text(128,211,'מקור הזינה',gold,28)+text(263,355,'מחוץ לכל שלושת האזורים',gold,28):'');
}
export const zoneArt={poolZone,poolWindow,poolProtection,poolSupply};

// Word onsets in the 90624 recording. Keep the answer after both checks.
export const zoneCues=String.raw`
809.8|d|scan|d||def|ד׳ · סיווג השטח C|קוראים מה מבקשים לקבוע לפי תקנות החשמל בבריכה.
817.22|locateC|scan|zone||def|היכן מסומן C?|במבט מלמעלה מזהים את השטח שבין שפת הבריכה לקיר.
821.16|givenC|poolZone|d|h_C=0.8\ \mathrm{m}|def|עוברים לחתך צד|הגובה מעל הרצפה נתון בשאלה. בחלוקה לאזורים בודקים גם את המרחק משפת הבריכה.
827.92|rulesC|poolZone|d||def|תקנות החשמל בבריכה|פותחים את הגדרות האזורים בתקנה 1 בספר חוק ותקנות החשמל.
839.14|figureC|poolZone|zone||fig|איור 1 בתוספת|משווים לחתך בריכה מתחת למפלס הקרקע. מסמנים את שפת האגן ואת מפלס הרצפה.
846.16|zero|poolZone|zone||def|אזור 0 · פנים הבריכה|האזור כולל את חלל הבריכה עד לגובה שפת הגלישה העליונה.
850.08|outsideC|poolZone|zone||def|האם C בתוך האגן?|השטח נמצא מחוץ לאגן ולכן אפשר לשלול את אזור 0.
854.54|first|poolZone|zone||fig|אזור 1 · רוחב הרצועה|אזור 1 משתרע מעל אזור 0 וגם מעל רצועה ברוחב שני מטרים סביב שפת הבריכה.
861.58|limitC|poolZone|zone||fig|הגבול האנכי|מודדים 2.5 מטרים מעל המפלס שעליו עשויים להימצא אנשים.
863.42|stripC|poolZone|zone||fig|בדיקת המרחק|המרווח מהשפה לקיר הוא שני מטרים. כל השטח C נמצא בתוך הרצועה.
872.78|heightC|poolZone|d|0.8\ \mathrm{m}<2.5\ \mathrm{m}|def|בדיקת הגובה|משווים את הגובה הנתון לגבול של אזור 1.
878.74|resultC|poolZone|d||def|התוצאה · אזור 1|השטח C נמצא ברצועה והגובה שלו נמוך מהגבול. שני התנאים מתקיימים.
882.96|edgeC|poolZone|zone||fig|מאיפה מתחילים למדוד?|יוצאים משפת הבריכה בכיוון הקיר. החץ מסמן את כיוון המדידה.
892.1|e|scan|e||window|ה׳ · תאורה תת־מימית|מזהים בשאלה מה מפריד בין גוף התאורה למים ומאיפה אפשר לגשת אליו.
903.98|window|poolWindow|e||window|מבט מהצד · אשנב אטום למים|האור עובר דרך האשנב וגוף התאורה נמצא בצד היבש.
909.22|access|poolWindow|e||window|גישה מהצד היבש|אפשר לגשת לגוף רק מתעלה או ממנהרה שמחוץ למים.
912.76|sealed|poolWindow|e||window|שני תנאים בתקנה|אין גישה לגוף מתוך הבריכה ואין מגע בין חלק חשמלי למסגרת האשנב.
920.72|law|poolWindow|e||window|תקנה 9(ב) · עמ׳ 478|מזהים את המקרה של גוף תאורה מאחורי אשנב אטום למים.
931.16|alts|poolWindow|e||alternatives|עוברים לתקנה 2(2) · עמ׳ 476|תקנה 9(ב) מפנה לשלוש חלופות להגנת המעגל. בוחנים כל חלופה עם התנאים שלה.
941.5|selv|poolProtection|e||selv|חלופה 1 · מתח בטיחות נמוך מאוד|מחפשים את ההגדרה בתקנה 1 ואת דרישות ההגנה בתקנה 2.
948.6|volts|poolProtection|e|U_{AC}\le 12\ \mathrm V,\quad U_{DC}\le 30\ \mathrm V|selv|גבולות המתח|בחילופין הגבול הוא 12 וולט ובזרם ישר 30 וולט.
954.1|cover|poolProtection|e||cover|נדרשת גם הגנה ממגע|אפשר להגן מפני מגע בחלק חי באמצעות כיסוי בדרגת הגנה IP2X לפחות.
959.58|insulate|poolProtection|e||cover|אפשרות נוספת להגנה ממגע|במקום כיסוי אפשר להשתמש בבידוד שעומד במתח בדיקה של 500 וולט חילופין למשך 60 שניות לפחות.
964.94|rcd|poolProtection|e||alternatives|חלופה 2 · מפסק מגן|לפי תקנה 2(2)(ב) נדרשת הגנה לכל מעגל סופי.
969.44|leak|poolProtection|e||alternatives|זרם הדלף הנקוב|בחלופה זו זרם הדלף הנקוב של מפסק המגן אינו עולה על 30 מיליאמפר.
973.58|amps|poolProtection|e|30\ \mathrm{mA}=\frac{30}{1000}\ \mathrm A=0.030\ \mathrm A|alternatives|ממיליאמפר לאמפר|מחלקים באלף כדי להשוות לערך המופיע בתקנה.
977.64|isolated|poolProtection|e||alternatives|חלופה 3 · הפרד מגן|תקנה 2(2)(ג) מפנה לתקנות ההארקות ואמצעי ההגנה בפני חישמול.
980.52|emptyPool|poolProtection|e||alternatives|מתי מותר להשתמש בציוד?|בחלופת הפרד מגן מותר להשתמש בציוד רק כשאין אנשים בבריכה.
987.72|sourceRule|poolSupply|e||supply|תנאי משותף לשתי חלופות|למתח בטיחות נמוך מאוד ולהפרד מגן בודקים גם את מיקום מקור הזינה.
994.66|supply|poolSupply|e||supply|היכן מציבים את מקור הזינה?|לפי תקנה 2(3) בשתי החלופות האלה מקור הזינה נמצא מחוץ לאזורים 0, 1 ו־2.
`.trim();
