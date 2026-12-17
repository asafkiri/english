// Lesson 5, part 1. Times are in seconds in the unmodified recording.
const math = String.raw;
export const chapters = [
  [0,'מה קורה בתוך המנוע?'],
  [82,'הספק ואנרגיה'],
  [155,'מתח, זרם וחילופי כיוון'],
  [211,'השדה המגנטי והקפיץ'],
  [299,'שלושת ההספקים'],
  [381,'איך הקבל מקל על ההזנה?'],
  [475,'נצילות ומקדם הספק'],
  [526,'ממפת ניווט למשולש הספקים'],
  [592,'הציר המדומה והזווית'],
  [640,'מעלות במחשבון'],
  [660,'מה משתנה אחרי הפיצוי?'],
  [698,'זרם והפסדי חום בכבל'],
  [755,'חזרה והגבול של מודל הסינוס']
];

export const cues = [
  [0,'crank','engine','איפה רואים את העבודה?','נתחיל במנגנון מוכר. שימו לב לתנועה של הבוכנה ולסיבוב הגלגל.'],
  [12,'crank','engine','מתנועה ישרה לסיבוב','הטלטל מחבר בין הבוכנה לגל הארכובה. אפשר לעקוב בעיניים אחרי העברת התנועה.'],
  [23,'stator','shell','ומה רואים במנוע חשמלי?','רואים את המעטפת ואת הציר המסתובב. כדי להבין מה מניע אותו נציץ פנימה.'],
  [35,'stator','field','מה מסתתר מאחורי המעטפת?','במנוע תלת־מופעי הסלילים יוצרים שדה מגנטי מסתובב. הרוטור שבמרכז מסתובב בעקבותיו.'],
  [49,'stator','field','מה המנוע דורש מהרשת?','נבדיל בין האנרגיה שמניעה את הציר לבין האנרגיה שמתחלפת עם השדה.'],
  [60,'triangle','s','משולש ההספקים','לשלושת הקווים יש משמעות שונה. נבין מה מייצג כל אחד ואיך הקבל משנה את המשולש.'],
  [72,'triangle','s','למה זה חשוב?','האם אפשר להקטין את הזרם בקו ועדיין לקבל מהמנוע אותה עבודה?'],

  [82,'energy','rate','מה מודדים?','הספק ואנרגיה מתארים קצב וכמות. אחר כך נבחין גם בין מתח לזרם.'],
  [99,'energy','rate','הספק הוא קצב','גובה הקו מייצג את ההספק. בדוגמה המכשיר פועל בהספק קבוע בזמן פעולתו.'],
  [109,'energy','area','אנרגיה מצטברת עם הזמן','ברגע שהמכשיר פועל, השטח הצבוע מתרחב. השטח מתחת לגרף נותן את האנרגיה שנצרכה.'],
  [118,'drive','speed','מהירות לעומת מרחק','המהירות קבועה, אבל המרחק ממשיך לגדול. אחרי שעתיים בקצב הזה עוברים 200 קילומטר.'],
  [134,'energy','kettle','כמה אנרגיה צורך הקומקום?','נניח שהקומקום פעל במצטבר חצי שעה בהספק קבוע של שני קילוואט.'],
  [143,'energy','kettle','מכפילים את ההספק בזמן','הכפל נותן את כמות האנרגיה. קילוואט־שעה הוא יחידת אנרגיה.',math`E=2\,\mathrm{kW}\cdot0.5\,\mathrm h=1\,\mathrm{kWh}`],

  [155,'pipe','direct','מה דוחף ומה עובר?','המתח הוא הפרש פוטנציאלים ונמדד בוולט. הזרם הוא קצב מעבר המטען ונמדד באמפר.'],
  [167,'pipe','direct','דמיינו צינור מים','הפרש הלחצים דומה למתח. כמות המים שעוברת דרך חתך הצינור בכל שנייה דומה לזרם.'],
  [181,'pipe','ac','מה קורה כשהכיוון מתהפך?','בזרם חילופין סינוסואידלי הכיוון משתנה הלוך ושוב. התנועה באיור מואטת.'],
  [193,'pipe','ac','דיוק · מחזור שלם כולל שני היפוכים','בתדר 50 הרץ יש 50 מחזורים בשנייה. בזרם סינוסואידלי יש 100 שינויי כיוון בשנייה.',math`T=1/50\,\mathrm s=20\,\mathrm{ms}`],
  [203,'pipe','ac','היכן מסתיים הדימוי?','המטענים מחליפים כיוון. כדי להבין איך הציר מסתובב ברציפות, נסתכל על השדה המגנטי.'],

  [211,'stator','shell','מנוע של מקרר תעשייתי','הציר מניע את המדחס. מה גורם לציר להסתובב?'],
  [218,'stator','field','סלילים סביב הרוטור','הזרמים בסלילי המנוע יוצרים שדה מגנטי. במנוע שבאיור השדה המסתובב יוצר מומנט על הרוטור.'],
  [232,'stator','coil','מבודדים סליל אחד','נתמקד בסליל השראי אידיאלי אחד. כשהזרם בו גדל בערכו המוחלט, נאגרת אנרגיה בשדה.'],
  [244,'stator','coil','השדה מחזיר אנרגיה','כשהזרם בסליל קטן בערכו המוחלט, השדה מחזיר אנרגיה למעגל. השדה הכולל במנוע תלת־מופעי יכול להמשיך להסתובב.'],
  [256,'stator','coil','חילופי אנרגיה בכל מחזור','הפס מתאר כמה אנרגיה אגורה בשדה של הסליל ברגע נתון. הוא גדל וקטן גם כשהשדה מחליף כיוון.'],
  [274,'spring','single','מה מלמד אותנו קפיץ?','ככל שמותחים את הקפיץ יותר, נאגרת בו יותר אנרגיה. כשהוא חוזר הוא מוסר אותה בחזרה.'],
  [287,'spring','single','האם האנרגיה התבזבזה?','בקפיץ אידיאלי האנרגיה שנאגרה מוחזרת במלואה. כך גם ברכיב היגבי אידיאלי במחזור שלם.'],

  [299,'exchange','work','הספק פעיל','ההספק הפעיל שנכנס למנוע הופך לתנועה של הציר וגם להפסדים כמו חום.',math`P\ [\mathrm W]`],
  [315,'exchange','work','מה יוצא מהמנוע?','הציר נותן עבודה שימושית. הליפופים מתחממים. שתי התופעות צורכות אנרגיה נטו.'],
  [322,'exchange','reactive','הספק היגבי','בצהוב רואים חילופי אנרגיה עם השדה במופע אחד. הרכיב ההיגבי משפיע על הזרם בכבל.',math`Q\ [\mathrm{VAr}]`],
  [338,'exchange','reactive','גם לשדה יש תפקיד','השדה נחוץ למנוע. בהיעדר פיצוי מקומי, הרשת נדרשת לספק גם את ההספק ההיגבי.'],
  [354,'triangle','s','הספק מדומה','האלכסון מתאר את שילוב ההספק הפעיל וההיגבי במודל הסינוסואידלי.',math`S\ [\mathrm{VA}]`],
  [369,'triangle','s','מה קובע את העומס על הכבל?','באותו מתח, ככל שהאלכסון ארוך יותר דרוש יותר זרם בקו.'],

  [381,'exchange','reactive','איך מקלים על קו ההזנה?','כרגע הרשת מספקת למנוע את כל הדרישה ההיגבית. אפשר לקיים חלק מחילופי האנרגיה בקרבת המנוע.'],
  [391,'exchange','connect','קבל במקביל למנוע','ההשפעה ההיגבית של הקבל הפוכה לזו של הסליל. שניהם מחוברים לאותה נקודה בהזנה.'],
  [404,'exchange','connect','חילופי אנרגיה מקומיים','האזור הסגול מסמן את הפיצוי בקרבת המנוע. פחות זרם היגבי נדרש במעלה הקו.'],
  [417,'exchange','ten','כמה צריך לקבל מהרשת?','המנוע דורש עשרה קילו־ואר. הקבל מקזז שבעה קילו־ואר. שימו לב למקטע שבין הרשת להסתעפות.'],
  [427,'exchange','net','מה נשאר להזנה?','הרשת מספקת את ההפרש. הדרישה ההיגבית של המנוע עצמו נשארת כפי שהייתה.',math`Q_{\rm grid}=10-7=3\,\mathrm{kVAr}`],
  [440,'exchange','net','האם הקבל מייצר אנרגיה?','הקבל אוגר אנרגיה בשדה חשמלי ומחזיר אותה. ההספק הפעיל למנוע ממשיך להגיע מהרשת.'],
  [455,'exchange','workCap','עקבו אחרי המסלול הירוק','לקבל אידיאלי אין הספק פעיל ממוצע. הוא מאפשר להקטין את הזרם בהזנה עבור אותו עומס.'],
  [464,'spring','pair','שני קפיצים בתיאום','כשאחד אוגר אנרגיה השני מחזיר. זהו דימוי לחילופי האנרגיה בין השדה החשמלי לשדה המגנטי.'],

  [475,'comparePF','pf','מקדם הספק של 0.8','האם חמישית מהאנרגיה מתבזבזת? נבדוק אילו שני גדלים מושווים כאן.'],
  [490,'comparePF','eff','נצילות · כמה מגיע לציר?','משווים את ההספק המכני המועיל בציר להספק הפעיל החשמלי שנכנס למנוע.',math`\eta=\frac{P_{\rm out}}{P_{\rm in}}`],
  [501,'comparePF','pf','מקדם הספק · מה היחס בכניסה?','שני הגדלים נמדדים בכניסה. מחלקים את ההספק הפעיל בהספק המדומה.',math`\mathrm{PF}=\frac{P}{S}`],
  [514,'comparePF','pf','מה אפשר להסיק מהיחס?','מקדם הספק של 0.8 אינו אומר ש־20% מהאנרגיה אבדו. כדי לחשב נצילות צריך לדעת גם מה יצא מהציר.'],

  [526,'walk','grid','איך מציירים את הקשר?','קשרי ההספקים מופיעים בנוסחאון מה״ט, פברואר 2026, עמ׳ 6. נבנה את המשולש בעזרת מפת ניווט.'],
  [541,'walk','steps','שתי הליכות ניצבות','הולכים שמונה מטרים מזרחה, פונים בתשעים מעלות ואז הולכים שישה מטרים צפונה.'],
  [553,'walk','distance','מסלול הליכה לעומת מרחק ישיר','הלכנו 14 מטרים. כדי למצוא את המרחק בקו ישר צריך למדוד את האלכסון.'],
  [565,'walk','sides','מהצירים להספקים','הבסיס הוא ההספק הפעיל. הגובה הוא ההספק ההיגבי. היתר הוא ההספק המדומה.'],
  [578,'walk','length','מה אורך היתר?','מחברים את ריבועי הניצבים ומוציאים שורש. זו דוגמה חדשה עם שמונה קילוואט ושישה קילו־ואר.',math`S=\sqrt{8^2+6^2}=10\,\mathrm{kVA}`],

  [592,'walk','imag','מה מסמנת האות הקטנה?','האות מסמנת את היחידה המדומה. זו דרך לכתוב את שני רכיבי ההספק יחד.',math`\underline{S}=P+\mathrm jQ`],
  [606,'walk','imag','פנייה של תשעים מעלות','כפל ביחידה המדומה מסובב וקטור בתשעים מעלות נגד כיוון השעון. כאן ההספק ההיגבי חיובי.',math`\underline{S}=(8+\mathrm j6)\,\mathrm{kVA}`],
  [620,'walk','cos','מה נותן הקוסינוס?','הזווית נמצאת בין הבסיס ליתר. מחלקים את הצלע הסמוכה ביתר.',math`\cos\varphi=\frac{P}{S}=\frac{8}{10}=0.8`],
  [634,'walk','tan','ומה נותן הטנגנס?','מחלקים את הניצב שמול הזווית בניצב הסמוך. לפי קשרי ההספקים בנוסחאון מה״ט, פברואר 2026, עמ׳ 6.',math`\tan\varphi=\frac{Q}{P}=\frac{6}{8}=0.75`],

  [640,'angleKeys','degrees','חוזרים מהיחס לזווית','כשמבקשים תוצאה במעלות בוחרים מצב מעלות ומחשבים קוסינוס הפוך של 0.8.',math`\varphi=\cos^{-1}(0.8)\approx36.87^\circ`],
  [652,'angleKeys','radians','אותה זווית ביחידות שונות','גם התוצאה ברדיאנים נכונה. הטעות היא לקרוא אותה כאילו התקבלה במעלות.'],

  [660,'triangle','correct','הקבל מקטין את הגובה','בפיצוי חלקי של עומס השראי ההספק ההיגבי שנדרש מהרשת קטן.'],
  [672,'triangle','correct','הבסיס נשאר קבוע','באותו עומס, ובהזנחת הפסדי הקבל, ההספק הפעיל של העומס נשאר קבוע. היתר מתקצר.'],
  [683,'triangle','correct','הזווית קטנה','מקדם ההספק מתקרב לאחת. באותו מתח הזינה נדרש פחות זרם בקו.'],

  [698,'heating','cable','למה לכבל אכפת מהזווית?','ברשת תלת־מופעית מאוזנת הפסדי החום תלויים בריבוע זרם הקו. נוסחאון מה״ט, פברואר 2026, עמ׳ 9, סעיף 2.2.',math`\Delta P=3I^2R`],
  [709,'heating','cable','שלושה מוליכים מתחממים','כל מוליך מופע תורם להפסדים. בנוסחה מציבים את ההתנגדות של מוליך מופע אחד.',math`\Delta P=3I^2R`],
  [717,'heating','current','נניח שהזרם ירד בעשרה אחוזים','נשווה לאותו קו, בהנחה שהתנגדותו נשארה קבועה. הזרם החדש הוא תשעים אחוז מהמקורי.',math`I_2=0.9I_1`],
  [724,'heating','square','מה קורה להפסדי החום?','מרבעים את יחס הזרמים. הפסדי החום בכבל יורדים ל־81% מהערך ההתחלתי.',math`\frac{\Delta P_2}{\Delta P_1}=0.9^2=0.81`],
  [732,'heating','saved','חיסכון של 19% בהפסדי הכבל','השינוי מחושב מתוך הפסדי החום באותו קטע כבל בלבד. חשבון החשמל כולל גם את הצריכה של המפעל.',math`100\%-81\%=19\%`],
  [743,'heating','saved','מתפנה חלק מכושר ההעמסה','הפחתת הזרם עשויה לפנות מקום לעומסים נוספים. התאמת התשתית דורשת בדיקה נפרדת.'],

  [755,'stator','field','מבט חוזר אל המנוע','מאחורי הסיבוב של הציר יש שדה מגנטי. הקבל מאפשר לקזז חלק מהדרישה ההיגבית בסמוך לעומס.'],
  [765,'triangle','s','שלוש הצלעות','הפעיל בבסיס, ההיגבי בגובה והמדומה ביתר.'],
  [773,'triangle','correct','אותה עבודה בפחות זרם','הקבל מקטין את הגובה. היתר מתקצר וזרם ההזנה קטן.'],
  [782,'harmonics','sine','מה הנחנו עד עכשיו?','המשולש הפשוט מתאר מתח וזרם סינוסואידליים. האם הזרם תמיד נראה כמו סינוס?'],
  [800,'harmonics','pulse','זרם בפולסים קצרים','חלק מספקי הכוח האלקטרוניים צורכים זרם בפולסים. לזרם כזה יש גם רכיבי תדר נוספים, הרמוניות.'],
  [813,'harmonics','pulse','מה משתנה כשהזרם מעוות?','היחס בין ההספק הפעיל למדומה עדיין מגדיר את מקדם ההספק. זווית המופע של הגל היסודי לבדה כבר לא מספיקה.',math`\mathrm{PF}=P/S`],
  [832,'harmonics','pulse','שאלה למחשבה','אם שני עומסים צורכים אותו הספק פעיל, מה עוד צריך לדעת כדי להשוות את הזרם שהם דורשים מהרשת?']
];

const P='#54efda', Q='#ffbf56', S='#70bcff', C='#c5a2ff', white='#edf8ff',
  dim='#b4cadc', bg='#091827', iron='#49647c', dark='#17354c', hot='#ff896d';
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const text=(x,y,s,c=white,n=31)=>`<text x="${x}" y="${y}" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" text-anchor="middle" fill="${c}" font-weight="700" font-size="${n}">${s}</text>`;
const line=(d,c,w=5,attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${attr}/>`;
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const disc=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const turn=(x,y,rad,mark)=>`<g transform="rotate(${rad*180/Math.PI} ${x} ${y})">${mark}</g>`;
const group=(x,y,mark)=>`<g transform="translate(${x} ${y})">${mark}</g>`;
const clamp=v=>Math.max(0,Math.min(1,v));
const flow=(d,n,c=white)=>line(d,c,5,`stroke-dasharray="9 32" stroke-dashoffset="${-(n*41)%41}"`);
const arrow=(x,y,a,c)=>turn(x,y,a,path(`M${x} ${y}l-23 -12v24Z`,c));
const ring=(x,y,r,c=dim)=>disc(x,y,r,c)+disc(x,y,r-7,dark);
const wave=(base,height,f)=>repeat(181,i=>`${i?'L':'M'}${70+i*3.25} ${(base-height*f(i/180)).toFixed(1)}`);
const bar=(x,y,w,n,c)=>box(x,y,w,24,dark,10)+box(x,y,w*n,24,c,10);

function crank(p,t) {
  const a=t*1.7, dx=49*Math.sin(a), pin=302-49*Math.cos(a);
  const y=pin-Math.sqrt(154**2-dx**2);
  function wheel(x) {
    return ring(x,302,80,iron)+turn(x,302,a,repeat(6,i=>turn(x,302,i*Math.PI/3,line(`M${x} 302v-67`,iron,14))))
      +disc(x,302,18,S)+disc(x,302,8,dark);
  }
  return box(100,39,135,182,dark)+line('M99 218V40H235V218',iron,14)
    +box(114,y-51,106,75,dim)+box(114,y-42,106,5,bg)+box(114,y-30,106,5,bg)
    +wheel(167)+wheel(511)+line('M167 222H511M167 382H511',dim,7)
    +flow('M167 222H511',a*80/41,P)+flow('M511 382H167',a*80/41,P)
    +line(`M167 302L${167+dx} ${pin}`,Q,23)+line(`M${167+dx} ${pin}L167 ${y}`,'#86a4bb',23)
    +disc(167,y,14,bg)+disc(167,y,8,Q)+disc(167+dx,pin,13,Q)+disc(167+dx,pin,6,bg)
    +text(418,75,'בוכנה',Q,34)+line(`M353 66H305L223 ${y-23}`,Q,3)
    +text(516,170,'רצועה',P)+line('M516 181V210',P,3)+text(338,322,'סיבוב',white);
}

function motor(t) {
  return ring(0,0,65,iron)+disc(0,0,49,'#284b62')
    +turn(0,0,t*1.07,repeat(8,i=>turn(0,0,i*Math.PI/4,line('M0 -43V-26',dim,8)))
    +disc(0,0,22,P)+box(-4,-19,8,20,bg,2));
}
function stator(p,t) {
  if (p==='coil') {
    const i=Math.cos(1.25*t),w=i*i;
    const coil=repeat(9,k=>`M${204+k*34} 142q-4 -72 23 -72q30 0 12 72q-9 67 -24 67q-23 0 -11 -67`);
    return group(0,26,line('M81 142H633',iron,26)
      +repeat(3,k=>line(`M103 142C105 ${20-k*22} 608 ${20-k*22} 609 142S105 ${264+k*22} 103 142`,S,3,`opacity="${.12+.88*w}"`))
      +line(coil,'#b8642e',13)+line(coil,Q,6)
      +line('M81 142H633',dark,9)+arrow(355+i*253,142,i>=0?0:Math.PI,white))
      +text(360,346,'אנרגיה בשדה המגנטי',Q)+bar(105,370,510,w,Q);
  }
  const open=p==='field';
  return group(252,214,ring(0,0,173,iron)
    +(open ? repeat(12,k=>turn(0,0,k*Math.PI/6,
      box(-17,-157,34,53,'#b56331',9)+repeat(4,j=>box(-19,-151+j*12,38,6,Q,3))))
      +turn(0,0,t*1.24,line('M-89 0H83',S,7)+arrow(99,0,0,S))
      : repeat(16,k=>turn(0,0,k*Math.PI/8,line('M0 -101V-145',iron,10))))
    +motor(t))
    +line('M280 213H492',P,3)+text(561,220,'ציר',P,36)
    +line('M365 112L431 70H488',open?Q:dim,3)+text(569,79,open?'סלילים':'מעטפת',open?Q:dim,32)
    +(open?text(564,352,'שדה מסתובב',S)+line('M459 341H421L325 275',S,3):'');
}

function energy(p,t) {
  const kettle=p==='kettle', f=p==='rate'?0:clamp(t/(kettle?8:7)), w=485*f;
  return text(117,52,'הספק',P)+text(595,397,'זמן',white)
    +box(116,126,w,191,'#146368',0)
    +line('M116 92V317H653',dim,5)+arrow(116,73,-Math.PI/2,dim)+arrow(665,317,0,dim)
    +line('M116 126H601',P,9)+text(346,101,kettle?'2 kW':'P  [kW]',P,35)
    +line(`M${116+w} 126V317`,Q,4,'stroke-dasharray="7 10"')+disc(116+w,126,8,Q)
    +(f>.58?text(116+w/2,223,'אנרגיה',white,32)+text(116+w/2,270,kettle?(f.toFixed(2)+' kWh'):'E  [kWh]',Q,33):'')
    +text(116,358,'0',dim)+text(601,358,kettle?'0.5 h':'t  [h]',dim);
}
function drive(p,t) {
  const v=clamp((t-2)/10),x=113+494*v;
  return text(178,76,'מהירות קבועה',S)+text(178,136,'100 km/h',white,43)
    +text(531,76,'מרחק מצטבר',P)+text(531,136,Math.round(v*200)+' km',white,43)
    +line('M113 305H607',iron,28)+line(`M113 305H${x}`,P,10)
    +repeat(3,i=>line(`M${113+247*i} 327v18`,white,4)+text(113+247*i,389,i+' h',white))
    +group(x,254,path('M-78 18V-25L-46 -31L-19 -64H26L50 -29Q80 -20 84 -6V18Z',S)
      +path('M-35 -29L-13 -55H-4V-29ZM5 -55H20L40 -29H5Z',dark)+box(62,-6,20,8,Q)
      +[-43,49].map(dx=>disc(dx,19,19,bg)+disc(dx,19,13,dim)+turn(dx,19,x/19,line(`M${dx} 19v-10`,dark,5))).join(''));
}
function pipe(p,t) {
  const ac=p==='ac', a=t*1.28, shift=ac?70*Math.sin(a):t*53;
  return text(360,55,ac?'זרם חילופין':'הפרש לחצים',white,36)
    +box(42,96,636,94,dark,15)+line('M42 96H678M42 190H678',S,7)
    +repeat(11,i=>disc(74+((i*52+shift+572)%572),142,8,P))
    +line('M359 90V194',Q,4,'stroke-dasharray="6 12"')
    +arrow(361+(ac?36*Math.cos(a):36),142,ac&&Math.cos(a)<0?Math.PI:0,Q)
    +(ac?line('M65 307H658',iron,4)+line(wave(307,72,f=>Math.sin(f*2*Math.PI)),P,6)
      +disc(70+585*((a/(2*Math.PI)+.25)%1),307-72*Math.cos(a),10,Q)
      +text(70,415,'0',dim)+text(353,415,'10',dim)+text(645,415,'20 ms',dim)
      :text(190,285,'מתח',S)+text(190,353,'U  [V]',S,44)
       +text(526,285,'זרם',P)+text(526,353,'I  [A]',P,44));
}
function spring(p,t) {
  const pair=p==='pair',r=1.25*t;
  function coil(y,n,c) {
    const w=253+279*n, step=w/12;
    return line(`M61 ${y-64}v128`,iron,14)
      +line(`M63 ${y}h54`+repeat(12,()=>`q${step/4} -84 ${step/2} 0t${step/2} 0`),c,7)
      +box(117+w,y-58,17,116,white)+bar(117,y+79,532,n*n,c);
  }
  return pair?coil(94,Math.abs(Math.sin(r)),Q)+coil(303,Math.abs(Math.cos(r)),C):
    text(360,72,'קפיץ אידיאלי',white,36)+coil(204,Math.abs(Math.sin(r)),Q)+text(360,369,'אנרגיה אגורה',Q);
}


function exchange(p,t) {
  // This is a diagram of power exchange at a common bus, not a wiring plan.
  const cap=!['reactive','work'].includes(p), q=p!=='work';
  const value=p==='net'||p==='ten', reverse=1.15*Math.sin(1.8*t);
  const active='M134 119H539',source='M134 179H342',local='M342 179H540';
  return text(85,57,'רשת',dim)+text(595,57,'מנוע',dim)
    +ring(84,148,57,iron)+line('M48 148Q65 92 84 148T120 148',white,5)
    +group(600,148,motor(t))+line(active,P,11)+flow(active,t)
    +text(343,94,'P',P,36)+arrow(538,119,0,P)
    +(q?line(source,Q,cap?5:12)+flow(source,reverse,p==='workCap'?Q:white)+line(local,Q,12)+flow(local,reverse,p==='workCap'?Q:white)
      +text(223,224,p==='net'?'3 kVAr':p==='ten'?'?':'Q',Q,34)+text(482,224,value?'10 kVAr':'Q',Q,34)
      +text(214,263,'מהרשת',dim,28)+text(507,263,'למנוע',dim,28):'')
    +(cap?line('M342 179V303M299 303H385M299 322H385M342 322V356',C,9)
      +(p==='workCap'?'':flow('M342 179V303',-reverse))+disc(342,179,8,C)+text(342,401,'קבל',C)
      +text(498,320,value?'7 kVAr':'Qc',C,34)
      :q?text(360,341,'חילופי אנרגיה עם השדה',Q):
        line('M600 212V302',P,10)+arrow(600,320,Math.PI/2,P)
        +text(598,371,'עבודת הציר',P)+line('M550 200L455 295H298',hot,8)
        +arrow(288,295,Math.PI,hot)+text(217,305,'הפסדים',hot));
}
function comparePF(p,t) {
  const eff=p==='eff';
  if (!eff) {
    return text(178,65,'בכניסה למנוע',white,34)+group(575,199,motor(t))
      +line('M76 140H284',P,12)+line('M76 260H336',S,12)
      +text(181,119,'P  [kW]',P,35)+text(210,239,'S  [kVA]',S,35)
      +line('M359 140h17v120h-17M376 200H499',dim,4)+arrow(503,200,0,dim)
      +text(357,375,'PF = P / S = 0.8',white,43);
  }
  return text(152,64,'כניסה',P)+text(565,64,'יציאה',P)
    +group(360,195,motor(t))+line('M46 173H277',P,10)+flow('M46 173H277',t)
    +arrow(290,173,0,P)+text(149,142,'Pin',P,40)
    +line('M438 173H649',P,10)+flow('M438 173H649',t)+arrow(666,173,0,P)
    +text(565,142,'Pout',P,39)+line('M360 260V317',hot,8)+arrow(360,330,Math.PI/2,hot)
    +text(360,380,'הפסדים',hot);
}
function walk(p,t) {
  const map=['grid','steps','distance'].includes(p),grid=p==='grid',hyp=!['steps','grid'].includes(p);
  const east=grid?0:p==='steps'?clamp((t-2)/4):1, north=p==='steps'?clamp((t-6)/4):grid?0:1;
  const diag=p==='distance'?clamp((t-1)/4):1;
  const angle=['cos','tan'].includes(p),imag=p==='imag';
  const x=103,y=347,w=384,h=288,end=x+w;
  return repeat(9,i=>line(`M${x+i*48} ${y}v-288`,dark,2))
    +repeat(7,i=>line(`M${x} ${y-i*48}h384`,dark,2))
    +line('M103 347H660M103 347V32',iron,4)+arrow(677,347,0,iron)+arrow(103,18,-Math.PI/2,iron)
    +(map?text(43,76,'צפון',dim,28)+text(626,397,'מזרח',dim):'')
    +(east>0?line(`M103 347h${east*w}`,P,10)+text(295,398,map?'8 m':'P = 8 kW',P,34):'')
    +(north>0?line(`M487 347v-${north*h}`,Q,10)+text(599,217,map?'6 m':imag?'jQ':'Q = 6 kVAr',Q,32)
      +line('M458 347v-29h29',dim,4):'')
    +(hyp?line(`M103 347l${w*diag} -${h*diag}`,S,9)
      +turn(269,179,-Math.atan(.75),text(269,179,map?diag<1?'?':'10 m':p==='sides'?'S':'S = 10 kVA',S,34)):'')
    +(angle?line('M197 347A94 94 0 0 0 178.2 290.6',white,5)+text(231,318,'φ',white,38)
      +flow('M103 347H487',t)+flow(p==='cos'?'M103 347L487 59':'M487 347V59',t):'')
    +(imag?line('M605 159A76 76 0 0 0 529 83',C,5)+arrow(519,83,Math.PI,C)+text(569,130,'90°',C):'')
    +disc(103,347,10,white)+disc(x+east*w,y-north*h,12,white);
}
function angleKeys(p,t) {
  const rad=p==='radians',keys=['SHIFT','cos','0','.','8','='];
  const k=rad?6:Math.min(6,Math.floor(t/1.25));
  return box(44,17,632,391,'#29475e',32)+box(70,40,580,195,'#c3ded0',14)
    +text(140,91,rad?'RAD':'DEG',bg,34)
    +text(367,146,rad||k>=5?'cos⁻¹(0.8)':(['','SHIFT','cos⁻¹(','cos⁻¹(0','cos⁻¹(0.'][k]),bg,42)
    +text(515,208,k<6?'':rad?'0.6435':'36.87°',bg,42)
    +keys.map((s,i)=>box(70+i*98,263,90,88,i===k?Q:dark,14)
      +text(115+i*98,319,s,i===k?bg:white,i?34:28)).join('');
}
function heating(p,t) {
  const cable=p==='cable', square=p!=='current', saved=p==='saved';
  const ratio=cable?1:1-.1*(p==='current'?clamp(t/4):1), loss=ratio*ratio;
  const level=square?loss:1;
  function scale(y,name,v,c) {
    return text(120,y+12,name,c,31)+box(213,y-17,360,34,dark)
      +box(213,y-17,360*v,34,c)+text(647,y+11,Math.round(v*100)+'%',c,33);
  }
  return repeat(3,i=>{
    const y=43+i*46;
    return text(57,y+11,'L'+(i+1),dim)
      +line(`M109 ${y}H648`,iron,34)+line(`M109 ${y}H648`,'#ad7147',18)
      +flow(`M107 ${y}H649`,1.25*ratio*Math.sin(t*1.5-i*2*Math.PI/3),Q);
  })+scale(223,'זרם',ratio,P)
    +(square?scale(302,'הפסדים',level,hot):'')
    +text(365,395,cable?'מצב התחלתי':saved?'הפסדי הקו קטנו ב־19%':square?'מרבעים את יחס הזרמים':'זרם קטן בעשרה אחוזים',white);
}
function harmonics(p,t) {
  const pulse=p==='pulse',a=(t/8)%1;
  const sine=x=>Math.sin(4*Math.PI*x),current=x=>sine(x)**(pulse?11:1);
  return text(360,45,'מתח סינוסואידלי',S)
    +line('M69 129H656M69 330H656',iron,3)
    +line(wave(129,60,sine),S,6)+line(wave(330,60,current),P,6)
    +text(360,238,pulse?'זרם בפולסים':'זרם סינוסואידלי',P)
    +disc(70+585*a,129-60*sine(a),9,white)+disc(70+585*a,330-60*current(a),9,white);
}
const drawings={crank,stator,energy,drive,pipe,spring,exchange,comparePF,walk,angleKeys,heating,harmonics};
export function extra(kind,phase,t) {
  return drawings[kind](phase,t);
}
