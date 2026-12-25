// Lesson 7 · Part 3. Keep the equipment on screen as the speakers revisit it.
export const chapters = [
  [0,'מייבש השיער וסכנת המגע'],
  [84,'בידוד בסיסי, כפול ומוגבר'],
  [158,'איך מזהים ציוד מסוג II?'],
  [204,'פענוח סימוני הכבל'],
  [328,'מה מודד מפסק הפחת?'],
  [449,'פחת מול מא״ז'],
  [519,'מתי הפחת לא יזהה סכנה?'],
  [573,'קריאת הסימונים על המפסק'],
  [626,'התאמת הפחת לצורת הזרם'],
  [676.7,'סלקטיביות בין קומות'],
  [724,'פחת כהגנה בלעדית'],
  [826,'שתי החלופות בתקנה 70 · עמ׳ 146–147'],
  [907,'לחצן הבדיקה וזמני ניתוק'],
  [1003,'מה משתנה עם הממירים?']
];

export const cues = [
  [0,'dryer','water','מייבש שיער ליד מים','דמיינו את הסכנה בחדר הרחצה. מרחיקים את המכשיר ממים ולא נוגעים בו בידיים רטובות.'],
  [20,'dryer','water','כמה זרם עלול לסכן אדם?','אפילו זרם של מיליאמפרים דרך הגוף עלול לסכן חיים. גם משך המגע ומסלול הזרם חשובים.'],
  [35,'dryer','shield','מה מפריד בינינו לבין המתח?','המעטפת נמצאת ממש בכף היד. הגנה נוספת נמצאת במרחק כמה מטרים, בלוח החשמל.'],
  [52,'dryer','shield','שתי הגנות בתפקידים שונים','הבידוד נועד למנוע מגע בחלק חי. מפסק הפחת יכול לנתק את הזינה כשהוא מזהה זליגה.'],
  [73,'dryer','shield','נתחיל בתוך המכשיר','נדמיין חתך דרך המכשיר ונעקוב אחרי מה שמפריד בין החלק החי לידית.'],

  [84,'cover','basic','הבידוד הבסיסי','החלק שבמתח מסומן בכתום. שכבת הבידוד הכחולה מונעת מגע ישיר בו.'],
  [96,'cover','crack','מה קורה כשהבידוד נסדק?','שחיקה והתיישנות עלולות לפגוע במחסום שבין החלק החי למי שמחזיק במכשיר.'],
  [106,'cover','crack','כמו חור במעיל גשם','מספיק פגם מקומי כדי לפגוע בהגנה. אין להשתמש בציוד שבידוד המגן שלו פגום.'],
  [119,'cover','double','בידוד כפול','סביב הבידוד הבסיסי יש בידוד נוסף ועצמאי. הוא נשאר חוצץ גם כשהבסיסי נפגע.'],
  [134,'cover','double','ציוד מסוג II','אחת הדרכים להשיג הגנה של ציוד מסוג II היא שילוב בידוד בסיסי ובידוד נוסף.'],
  [142,'cover','reinforced','בידוד מוגבר','מערכת בידוד מוגבר מספקת הגנה שקולה לבידוד כפול, גם בלי שתי שכבות נפרדות.'],

  [158,'classII','mark','חפשו ריבוע בתוך ריבוע','זה הסמל של ציוד מסוג II. אפשר למצוא אותו למשל על תווית של מטען.'],
  [168,'classII','pins','למה אין פין הארקה?','ציוד מסוג II מוגן בבידוד מגן ואינו מוארק. תקנות ההארקות 73–74, עמ׳ 147–148.'],
  [187,'classII','mark','האם שני פינים מספיקים לזיהוי?','צורת התקע לבדה אינה מוכיחה את הסיווג. הסימן שצריך לזהות נמצא על הציוד עצמו.'],

  [204,'cores','code','מה מסתתר בשם הכבל?','נשווה שני כבלים. שניהם מתחילים באות N, אבל באחד מהם מופיעה גם האות A.'],
  [226,'cores','metal','מהו חומר המוליך?','בשני הסימונים האלה האות A מציינת אלומיניום. בכבל N2XY המוליך עשוי נחושת.'],
  [240,'cores','core','מה מקיף כל גיד?','הסימון 2X מציין בידוד של כל גיד בפוליאתילן מוצלב, המוכר בשם XLPE.'],
  [255,'cores','shell','מה עוטף את הכבל כולו?','האות Y בסוף השם מציינת מעטה חיצוני עשוי PVC. הוא מקיף את כל הגידים יחד.'],
  [268,'cores','both','שתי שכבות הן בידוד כפול?','בחתך רואים בידוד סביב כל מוליך, ומעטה סביב הכבל כולו. מה התפקיד של כל שכבה?'],
  [290,'cores','shell','למעטה יש תפקיד משלו','המעטה מגן על הכבל מפגיעות חיצוניות. עצם קיומו אינו מעיד על בידוד מגן של המכשיר.'],
  [305,'classII','mark','מזהים את הציוד לפי הסמל','את הסיווג של המכשיר בודקים לפי הסימון שעליו. שם הכבל מתאר את מבנה הכבל.'],
  [317,'cover','crack','אם הבידוד נפגם','זרם עלול לחזור למקור במסלול מסוכן דרך הגוף. איך אפשר לגלות שחלק מהזרם חסר?'],

  [328,'counter','full','דמיינו שני מונים בכניסה למועדון','בסוף הערב המועדון ריק. אם כל מאה הנכנסים יצאו באותו שער, שני המונים שווים.'],
  [342,'counter','missing','מישהו יצא בדרך אחרת','המונה ביציאה רשם רק 99. ההפרש מגלה שמישהו חסר, גם בלי לדעת מאיפה יצא.'],
  [355,'rcd','balance','הפאזה והאפס עוברים באותה ליבה','במעגל חד־מופעי תקין כל הזרם שיוצא בפאזה חוזר באפס דרך טבעת המדידה.'],
  [374,'rcd','balance5','כשהזרמים שווים והפוכים','ההשפעות המגנטיות בליבה מבטלות זו את זו.',String.raw`5-5=0\,\mathrm A`],
  [390,'rcd','leak5','מה חסר בדרך חזרה?','חלק מהזרם חוזר מחוץ לליבה. הפחת מזהה את ההפרש.',String.raw`5-4.97=0.03\,\mathrm A=30\,\mathrm{mA}`],
  [407,'rcd','leak5','איך ההפרש מפעיל את המנגנון?','בדוגמה שלנו השטף המגנטי המשתנה בליבה משרה מתח בסליל החישה.'],
  [418,'rcd','trip5','המגעים נפתחים','מנגנון הניתוק מפסיק את הזינה למעגל.'],
  [425,'rcd','pe','למה מוליך ההגנה מחוץ לטבעת?','זרם שחוזר דרך מוליך ההגנה עוקף את הליבה. כך ההפרש נשאר גלוי למפסק.'],
  [437,'rcd','pe','היכן התרחשה הזליגה?','הפחת מזהה חוסר איזון. מההפרש לבדו אי אפשר להסיק אם הזרם עבר דרך גוף אדם.'],

  [449,'rating','pair','שני מפסקים, שתי שאלות','המא״ז מגיב לעומס יתר ולקצר. מפסק הפחת משווה את הזרמים העוברים דרכו.'],
  [475,'rating','mcb','דיוק בהמרה · מאה מיליאמפר','גם זרם מסוכן של מאה מיליאמפר לבדו קטן בהרבה מהזרם הנקוב של המא״ז בדוגמה.',String.raw`100\,\mathrm{mA}=0.1\,\mathrm A \ll 16\,\mathrm A`],
  [496,'rating','rcd','מה מגביל הפחת?','גם אם הרגישות הנקובה היא 30 מיליאמפר, הזרם עלול להיות גדול יותר עד הניתוק.'],
  [507,'rating','rcd','משך החשיפה חשוב','הניתוק מקצר את משך הזרימה. הרגישות המסומנת על המפסק אינה תקרה לזרם דרך הגוף.'],

  [519,'rcd','touch','גבול ההגנה של הפחת','תרחיש מסוכן להמחשה בלבד. במגע בו־זמני בפאזה ובאפס הזרם עלול לעבור דרך הגוף.'],
  [547,'rcd','touch','זרם מסוכן גם כשהסכום אפס','אם כל הזרם חוזר באפס דרך הטבעת, אין הפרש שיגרום לפחת לנתק.'],
  [562,'rating','mcb','ומה בקצר בין פאזה לאפס?','גם מאות אמפר יכולים להתאזן בליבה. בקצר כזה נדרשת הגנת זרם יתר.'],

  [573,'rating','combined','מפסק אחד יכול לשלב שתי הגנות','RCD הוא שם כללי. מפסק RCCB משמש להגנת פחת, ומפסק RCBO משלב גם הגנת זרם יתר.'],
  [591,'rating','label','קוראים את התווית','שני המספרים מציינים זרמים. הראשון מתאר כמה המפסק יכול לשאת, והשני את הרגישות.'],
  [606,'rating','nominal','זרם נקוב לנשיאה','25 אמפר הוא זרם שהמפסק מיועד לשאת בתנאים הנקובים. זה אינו סף ניתוק בעומס יתר.'],
  [616,'rating','delta','זרם הפעלה שיורי נקוב','גם בעומס של 30 אמפר, מפסק פחת ללא הגנת זרם יתר לא ינתק בגלל העומס לבדו.',String.raw`I_{\Delta n}=0.03\,\mathrm A=30\,\mathrm{mA}`],

  [626,'residual','all','לזרם הדלף יש צורה','נבחן את צורת הזרם לאורך הזמן. האותיות על הפחת מתארות לאילו צורות הוא מתאים.'],
  [643,'residual','ac','סוג AC','בדוגמה של עומס חימום פשוט, זרם התקלה עשוי להיות חילופי וסינוסואידלי.'],
  [651,'residual','a','סוג A','בציוד אלקטרוני הזרם עשוי לפעום בכיוון אחד. מפסק מסוג A מזהה גם זרם ישר פועם.'],
  [669,'residual','fb','ממירים וצורות זרם נוספות','סוג F מתאים גם לתדרים משולבים מסוימים. סוג B מזהה גם זרם ישר חלק. בודקים מפרט.'],

  [676.7,'tower','ready','מה מסמנת האות S?','כאן מדובר בהשהיה לצורך סלקטיביות. המטרה היא לתת למפסק הקרוב לתקלה לנתק קודם.'],
  [684,'tower','fault','זליגה בקומה השלישית','נשפך קפה על המדפסת. לצורך הדוגמה נניח שנוצר זרם דלף לאדמה. קצר בין פאזה לאפס בלבד לא ייצור הפרש בפחת.'],
  [692,'tower','main','מה יקרה אם ינתק הפחת הראשי?','ההזנה לכל הקומות עוברת במפסק הראשי. ניתוק שלו יפסיק גם את ההזנה לשתי הקומות התקינות.'],
  [699,'tower','main','מדוע משהים את הפחת הראשי?','ההשהיה מאפשרת לפחת בקומה השלישית לנתק את הענף הפגוע תחילה.'],
  [706,'tower','off','הניתוק נשאר מקומי','המפסק הקומתי מנתק את הקומה השלישית. שתי הקומות האחרות ממשיכות לקבל חשמל.'],
  [711,'tower','off','מה עוד צריך לתאם?','בדוגמה מתאמים בין המפסקים גם את הרגישות וגם את זמני הניתוק.'],
  [715,'tower','upstream','רגישות הפחת הראשי','זרם ההפעלה השיורי הנקוב של הפחת המושהה בדוגמה הוא 300 מיליאמפר.'],
  [717.6,'tower','ratings','הפחת הקומתי רגיש יותר','בדוגמה, לפחת הקומתי זרם הפעלה שיורי נקוב של 30 מיליאמפר. המפסק הראשי נשאר מחובר.'],

  [724,'earth','tt','מתי פחת יכול להיות הגנה בלעדית?','רק במקרים המוגדרים בתקנות ההארקות 68–69, עמ׳ 146, ובכפוף לתנאים הנוספים.'],
  [747,'earth','electrodes','כשעכבת הלולאה גבוהה','קרקע יבשה או סלעית עלולה להקשות על מעבר הזרם בין שתי האלקטרודות.'],
  [760,'earth','tt','איפה עובר זרם התקלה?','בדוגמה עכבת הלולאה כולה היא 100 אוהם. עקבו אחרי המסלול דרך מוליך ההגנה והאדמה בחזרה לשנאי.'],
  [766,'earth','tt','כמה זרם יעבור בלולאת התקלה?','מחלקים את מתח המופע בעכבת הלולאה כולה.',String.raw`I_f=\frac{U_{ph}}{Z_{\rm loop}}=\frac{230\,\mathrm V}{100\,\Omega}`],
  [771,'earth','tt','תיקון להקלטה · זהו זרם התקלה בלולאה','הערך 2.3 אמפר מתייחס ללולאה שבאיור. כדי לחשב זרם דרך גוף אדם נדרשים מתח המגע ועכבת מסלול המגע.',String.raw`I_f=\frac{230\,\mathrm V}{100\,\Omega}=2.3\,\mathrm A`],
  [779,'earth','tt','האם המא״ז ינתק?','זרם התקלה הזה לבדו קטן מהזרם הנקוב של המא״ז.',String.raw`2.3\,\mathrm A < 16\,\mathrm A`],
  [790,'rcd','pe','מה הפחת יזהה?','זרם התקלה שחוזר מחוץ לליבה גדול בהרבה מזרם ההפעלה הנקוב של הפחת בדוגמה.'],
  [799,'rcd','pe','מה פירוש הגנה בלעדית?','הבלעדיות נוגעת להגנה בפני חשמול. עדיין נדרשים מוליך הגנה, הארקה והגנת זרם יתר.'],
  [814,'earth','tt','איפה מותקן מפסק המגן?','תקנה 69 בעמ׳ 146 עוסקת במפסק ראשי או במפסק בטור איתו. בדוגמה נבחרו 30 מיליאמפר. בדירה חלה גם תקנה 29(ד) לתקנות הלוחות בעמ׳ 211.'],

  [826,'earth','tt','תקנה 70 מציעה שתי חלופות','בתקנות ההארקות, עמ׳ 146–147, נדרשת עמידה באחת החלופות. נתחיל בלולאה השלמה.'],
  [840,'earth','tt','חלופה א׳ · זרם התקלה','נדרש זרם תקלה של לפחות פי עשרה מזרם ההפעלה הנקוב. נציב פחת של 30 מיליאמפר.',String.raw`I_f\ge10I_{\Delta n}=10\cdot0.03=0.3\,\mathrm A`],
  [852,'earth','tt','מה הגבול לעכבת הלולאה?','כדי לקבל לפחות 0.3 אמפר, עכבת הלולאה צריכה להיות קטנה מספיק. ההצגה מעוגלת.',String.raw`Z_{\rm loop}\le\frac{230}{0.3}\,\Omega\approx766.67\,\Omega`],
  [864,'earth','local','חלופה ב׳ · האלקטרודה המקומית','ההתנגדות בין אלקטרודת המתקן למסה הכללית של האדמה מסומנת כאן לפי תקנה 70 בעמ׳ 147.'],
  [875,'earth','local','במתקן ללא סכנה מוגברת','מחלקים 50 וולט בזרם ההפעלה הנקוב. זהו גבול מחושב לחלופה זו בלבד.',String.raw`R_E\le\frac{50}{0.03}\,\Omega\approx1{,}666.67\,\Omega`],
  [886,'earth','local','במתקן בעל סכנה מוגברת','מציבים 24 וולט. באותה רגישות של הפחת מתקבלת התנגדות מרבית נמוכה יותר.',String.raw`R_E\le\frac{24}{0.03}\,\Omega=800\,\Omega`],
  [895,'earth','electrodes','שני גדלים שונים','עכבת הלולאה כוללת את כל מסלול התקלה. בחלופה השנייה בודקים רק את האלקטרודה המקומית.'],

  [907,'rcd','test','מה עושה לחצן הבדיקה?','לחצן TEST יוצר בתוך המפסק חוסר איזון מבוקר שאמור להפעיל את מנגנון הניתוק.'],
  [922,'rcd','test','מה הלחצן לא בודק?','הפעולה אינה מודדת את התנגדות ההארקה או את זמן הניתוק.'],
  [933,'testBar','all','מדידה במכשיר בדיקה','בעל רישיון מתאים מודד את זמן התגובה. כאן בודקים פחת כללי בזרם סינוסואידלי.'],
  [950,'testBar','half','בחצי מזרם ההפעלה הנקוב','בבדיקה של 15 מיליאמפר הפחת שבדוגמה צריך להישאר מחובר.',String.raw`0.5\cdot30=15\,\mathrm{mA}`],
  [962,'testBar','one','בזרם ההפעלה הנקוב','בזרם של 30 מיליאמפר זמן הניתוק המרבי בבדיקה הוא 300 אלפיות השנייה.'],
  [971,'testBar','two','בכפל זרם ההפעלה הנקוב','בזרם של 60 מיליאמפר זמן הניתוק המרבי מתקצר ל־150 אלפיות השנייה.'],
  [978,'testBar','five','פי חמישה מזרם ההפעלה הנקוב','בזרם של 150 מיליאמפר הגבול הוא 40 אלפיות השנייה. לפחת מושהה יש זמני בדיקה אחרים.'],
  [989,'rcd','test','מתי בודקים?','תקנה 72 לתקנות ההארקות, עמ׳ 147, עוסקת בבדיקה תקופתית. התדירות תלויה גם בסוג המתקן.'],

  [1003,'rcd','balance','בחזרה לשאלה של הפחת','האם כל הזרם שיצא גם חזר דרך הליבה? סכום הזרמים מספר לנו אם נשאר הפרש.'],
  [1028,'residual','fb','מה משתנה במערכת עם ממירים?','במערכות אגירה וטעינה זרם התקלה יכול לכלול כמה תדרים או רכיב של זרם ישר.'],
  [1047,'residual','all','איזה מפסק מתאים למערכת?','איך נזהה את צורות הזרם המסוכנות ונצמצם ניתוקי שווא בלי לוותר על ההגנה?']
];


const teal='#54efda', gold='#ffbf56', coral='#ff8063', white='#f3fafc', soft='#afcadb', blue='#70bcff';
const navy='#091827', panel='#153044', dim='#405f75';
const text=(x,y,value,c=white,size=32)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="600" text-anchor="middle" direction="${/[א-ת]/.test(value)?'rtl':'ltr'}">${value}</text>`;
const path=(d,c,w=5,fill='none',attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" ${attr}/>`;
const box=(x,y,w,h,fill=panel,c=dim,r=14,b=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="${b}"/>`;
const circle=(x,y,r,fill,c='none',b=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${b}"/>`;
const move=(x,y,content)=>`<g transform="translate(${x} ${y})">${content}</g>`;
const fade=(opacity,content)=>`<g opacity="${opacity}">${content}</g>`;
const step=t=>Math.max(0,Math.min(1,t));
const trace=(d,c,t,w=5)=>path(d,c,w,'none',`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-step(t)}"`);
const pulse=t=>(.8+.2*Math.cos(2.2*t)).toFixed(2);
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const bolt=(x,y)=>move(x,y,path('M6 -25L-16 5H0L-5 25L18 -5H3Z',gold,4,gold));

function dryer(p,t){
  const water=p==='water';
  const shell='M100 107L283 65C412 40 422 222 299 218L324 296Q325 313 306 317L268 320Q249 321 246 303L218 204L100 180Z';
  const drops=repeat(3,i=>move(120+i*48,227+Math.round((t*24+34*i)%86),
    path('M0 -19Q-25 12 0 14Q25 12 0 -19Z',blue,2,'#247ec8')));
  const socket=box(485,100,152,152,panel,soft,24)+circle(561,176,58,navy,dim,4)
    +circle(536,165,8,soft)+circle(586,165,8,soft)+circle(561,202,8,soft);
  const circuit=box(493,62,149,215,panel,soft)+box(511,87,113,38,navy,dim,5)
    +text(568,117,'RCD',teal,29)+box(508,142,67,91,navy,dim,6)
    +box(515,154,53,35,soft,white,4)+circle(605,176,19,gold)+text(605,186,'T',navy,28)
    +trace('M493 82V62H642V277H493V82',teal,t/2);
  return path('M282 314Q286 360 340 344C429 319 406 369 501 327',soft,10)
    +path('M492 299H535V338H492Z',soft,4,panel)+path('M535 309h27M535 329h27',soft,6)
    +path('M52 115L102 106V181L52 172Z',soft,4,panel)
    +path(shell,soft,5,'#264b65')+circle(303,140,58,navy,soft,4)
    +repeat(4,i=>path(`M${273+i*20} 103v74`,dim,8))+path('M251 224l9 33',gold,12)
    +(water?drops+socket+fade(pulse(t),circle(561,176,84,'none',coral,7)+path('M502 117L620 235',coral,8))
      :trace(shell,teal,t/2,7)+circuit)
    +text(360,403,water?'מים וחשמל • סכנת התחשמלות':'בידוד במכשיר ומפסק פחת בלוח',water?coral:teal);
}

function cover(p,t){
  const double=p==='double', reinforced=p==='reinforced', crack=p==='crack'||double;
  const ring=(radius,color,width)=>circle(207,210,radius,'none',color,width);
  const layers=reinforced?ring(115,teal,69):ring(94,blue,30)
    +(double?ring(139,teal,28)+trace('M207 71a139 139 0 1 1 -.01 0',white,t/2,3):'');
  const fault=crack?trace('M231 135l-5 -13 16 -5 -5 -15',navy,t*1.5,14)
    +fade(pulse(t),trace('M231 135l-5 -13 16 -5 -5 -15',coral,t*1.5,6)):'';
  return circle(207,210,168,panel,dim,4)+layers+fault+circle(207,210,65,'#583620',gold,5)+bolt(207,210)
    +path('M250 233L351 287H425',gold,3)+text(532,298,'חלק חי',gold)
    +path(reinforced?'M330 202H425':'M302 202H425',reinforced?teal:blue,3)
    +text(551,213,reinforced?'בידוד מוגבר':'בידוד בסיסי',reinforced?teal:blue)
    +(double?path('M286 96H425',teal,3)+text(548,107,'בידוד נוסף',teal)
      :crack?path('M244 110L304 86H425',coral,3)+text(531,97,'סדק',coral):'')
    +text(360,411,reinforced?'הגנה שקולה לבידוד כפול':double?'גם כשיש סדק, הבידוד הנוסף נשאר שלם':'חתך סכמטי של המכשיר',white,29);
}

function charger(p,t){
  const mark=p==='mark',pin=mark?soft:gold;
  const symbol=(x,y,s,c,w)=>box(x-s/2,y-s/2,s,s,'none',c,0,w)+box(x-s/4,y-s/4,s/2,s/2,'none',c,0,w);
  return path('M82 173H209M82 252H209',pin,24)
    +box(182,81,222,268,'#cbdae6',white,33)+box(199,105,187,220,'#eff7fb',soft,15)
    +path('M217 140h150M217 159h89M217 178h128M217 295h150',dim,7)
    +symbol(292,238,75,navy,5)+path('M336 200L465 103M336 276L465 312',dim,3)
    +symbol(569,207,208,mark?teal:soft,7)
    +(mark?trace('M465 103H673V311H465Z',white,t/1.6,3)+trace('M517 155H621V259H517Z',white,(t-1.6)/1.2,3)
      :fade(pulse(t),box(42,128,124,169,'none',gold,22,5)))
    +text(570,67,'סוג II',white,37)+text(360,403,mark?'סמל הזיהוי על תווית המטען':'לציוד מסוג II אין חיבור להארקה',mark?teal:gold);
}

function cores(p,t){
  const metal=p==='metal', core=p==='core'||p==='both', shell=p==='shell'||p==='both';
  const cu='#e2955a',al='#ccd8e2';
  function section(x,aluminium){
    const material=aluminium?al:cu;
    const strand=(x,y)=>move(x,y,circle(0,0,49,'#194160',core?blue:'#5288ad',11)
      +circle(0,0,33,'#293949',material,3)+circle(0,0,10,material)
      +repeat(6,i=>circle((21*Math.cos(i*Math.PI/3)).toFixed(1),(21*Math.sin(i*Math.PI/3)).toFixed(1),9.5,material))
      +(metal?fade(pulse(t),circle(0,0,34,'none',gold,5)):''));
    const offset=aluminium?13:0;
    const code=text(0,-159,aluminium?'NA2XY':'N2XY',white,39)
      +(metal&&aluminium?path('M-37 -147h20',gold,5):'')
      +(core?path(`M${offset-20} -147h40`,blue,5):'')
      +(shell?path(`M${offset+27} -147h20`,teal,5):'');
    return move(x,209,code+circle(0,0,125,panel,shell?teal:dim,22)+strand(-55,0)+strand(55,0)
      +(shell?trace('M0 -125a125 125 0 1 1 -.01 0',white,t/2,3):'')
      +(core?trace('M-55 -49a49 49 0 1 1 -.01 0',white,t/2,3):'')
      +text(0,187,core&&shell?'בידוד ומעטה':core?'2X · XLPE':shell?'Y · PVC':aluminium?'אלומיניום':'נחושת',core?blue:shell?teal:material,34));
  }
  return section(187,false)+section(533,true);
}

function counter(p,t){
  const missing=p==='missing';
  function person(x,c){return move(x,169,circle(0,-20,11,c)+path('M-15 20v-9a15 15 0 0 1 30 0v9Z',c,3,c));}
  const lane=(x,c,out)=>move(x,0,text(0,55,out?'יציאה':'כניסה',c)+box(-123,97,246,137,panel,dim)
    +repeat(4,i=>person(-84+i*56,(missing&&out&&i===3)?dim:c))
    +path('M-110 254H110',dim,4)+trace('M-110 254H110',c,t/1.5,6)+path('M91 241L110 254 91 267',c)
    +text(0,327,out&&missing?'99':'100',c,54));
  return lane(188,teal,false)+lane(532,missing?gold:teal,true)+text(360,328,missing?'≠':'=',white,53)
    +text(360,399,missing?'אדם אחד יצא במסלול אחר':'הספירות שוות',missing?gold:teal);
}


function rating(p,t){
  const rcd=p==='rcd', both=p==='combined', label=['label','nominal','delta'].includes(p);
  function device(x,name,c,wide){
    return move(x,0,box(-101,35,202,280,panel,c,22,4)
      +text(0,84,name,white,36)+box(-80,106,160,62,navy,dim,5)
      +text(0,150,wide?'30 mA':'16 A',c,36)+box(-68,190,wide?76:136,92,navy,dim,8)
      +box(-62,201,wide?64:124,39,c,white,4)
      +(wide?circle(50,230,23,gold)+text(50,241,'T',navy):''));
  }
  if(label){
    const upper=p!=='delta',lower=p!=='nominal';
    return box(77,41,267,344,panel,soft,22)+text(210,101,'RCCB',white,42)
      +box(99,123,223,154,navy,dim,8)+text(210,183,'25 A',upper?gold:soft,44)
      +text(210,254,'0.03 A',lower?teal:soft,44)
      +path('M129 306v44M152 306v44M175 306v44',dim,6)+circle(278,329,25,gold)+text(279,340,'T',navy)
      +fade(upper?1:.48,trace('M288 169H429',gold,t/1.3)+text(550,163,'זרם נקוב',gold)+text(550,201,'לנשיאה',gold))
      +fade(lower?1:.48,trace('M288 242H429',teal,t/1.3)+text(550,260,'זרם הפעלה',teal)+text(550,298,'שיורי נקוב',teal));
  }
  if(rcd){
    // This is an illustrative envelope, not a trip curve or a timer.
    const chart='M302 293H355V103H551V293H662';
    return device(148,'RCCB',teal,true)
      +text(475,62,'גודל זרם הדלף',white)
      +path('M302 96V293H665',dim,4)
      +path('M305 234H663',teal,3,'none','stroke-dasharray="10 10"')
      +text(418,224,'30 mA',teal)
      +path(chart,'#774539',4)+trace(chart,coral,t/3,8)
      +fade(step(t-1.9),text(599,156,'ניתוק',white)+path('M567 165l-16 20',white,3))
      +text(622,332,'זמן',soft,28)+text(360,399,'המחשה בלבד • הזרם נפסק עם הניתוק',white,29);
  }
  return device(182,'MCB',gold,false)+text(182,367,'עומס יתר וקצר',gold)
    +fade(p==='mcb'?.38:1,device(538,'RCCB',teal,true)+text(538,367,'זרם דלף',teal))
    +(both?text(360,196,'+',white,58)+trace('M285 230V295H435V230',teal,t/2,4)
      +text(360,335,'RCBO',white,36):'');
}

function residual(p,t){
  const codes=['AC','A','F','B'], labels=['זרם חילופין','ישר פועם','תדרים משולבים','ישר חלק'];
  return repeat(4,i=>{
    const on=p==='all'||p===codes[i].toLowerCase()||(p==='fb'&&i>=2);
    const c=i<2?teal:gold;
    const ordinate=x=>{
      const a=x*Math.PI/66;
      const value=[Math.sin(a),Math.max(0,Math.sin(a)),.65*Math.sin(a)+.32*Math.sin(4*a),.8][i];
      return (10-value*31).toFixed(1);
    };
    const wave=repeat(67,k=>`${k?'L':'M'}${130+4*k} ${ordinate(k*4)}`);
    const x=Math.round((t%4)*66);
    return move(0,65+100*i,fade(on?1:.42,box(41,-30,71,60,panel,c,10)+text(77,11,codes[i],c,34)
      +path('M130 10H394',dim,3)+path(wave,c,4)
      +(on?circle(130+x,ordinate(x),7,white):'')
      +text(550,10,labels[i],white,31)));
  });
}

function tower(p,t){
  const trip=['off','upstream','ratings'].includes(p),fault=p==='fault'||p==='main';
  const rated=p==='upstream'||p==='ratings',primary=p==='main'||p==='upstream';
  const branch='M167 329V101H254';
  function fl(i){
    const active=!i&&(trip||fault),off=active&&trip;
    const c=off?dim:active?coral:teal;
    const wire='M312 0H479';
    const open=off?(p==='off'?step(t*1.5):1):0;
    return move(0,101+i*99,
      path('M167 0H254',teal,6)+circle(167,0,6,teal)
      +circle(254,0,7,navy,teal,4)+circle(312,0,7,navy,c,4)
      +path(`M254 0L312 ${-Math.round(28*open)}`,off?coral:c,5)+path(wire,c,6)
      +(active&&!off?trace(wire,white,p==='main'?1:(t-1)/1.5,3):'')
      +box(480,-42,201,84,off?navy:panel,c,8)+text(621,10,`קומה ${3-i}`,off?soft:white,28)
      +(active&&fault?fade(pulse(t),bolt(524,0))
        :circle(524,-6,17,off?dim:gold)+path('M516 19h16M519 27h10',off?dim:gold,4))
      +(p==='ratings'?text(390,-16,'30 mA',i?soft:teal,28):''));
  }
  return path('M167 329V101',teal,6)+box(34,329,209,74,panel,gold,10,primary?6:3)
    +text(140,377,rated?'S · 300 mA':'S',gold,32)
    +(fault?trace(branch,white,p==='main'?1:t,4):'')+repeat(3,fl)
    +(primary?fade(pulse(t),box(25,320,227,92,'none',gold,15,4)):'')
    +text(139,43,'מפסק קומתי',soft,28)+path('M223 42L264 66',soft,3)
    +text(465,378,trip?'המפסק הראשי נשאר מחובר':'מפסק ראשי מושהה',gold,30);
}

// Sinusoidal tests of a general, non-selective device (ABB 9AKK108468A3912).
function testBar(p,t){
  const ids=['half','one','two','five'], ms=[0,300,150,40];
  const focused=ids.indexOf(p);
  return text(129,51,'זרם בדיקה',soft,30)+text(465,51,'זמן ניתוק מרבי',soft,30)
    +repeat(4,i=>{
      const active=focused===i,accent=active?gold:teal;
      const width=ms[i]*(active?step(t/1.7):1);
      return move(0,110+i*85,fade(focused<0||active?1:i<focused?.82:.44,
        box(32,-34,193,67,panel,active?gold:dim,10)+text(129,11,`${[15,30,60,150][i]} mA`,white,34)
        +(i===0?text(460,11,'ללא ניתוק',accent,32)
          :box(261,-13,300,26,panel,panel,8,0)+box(261,-13,width,26,accent,accent,8,0)
            +text(635,11,ms[i]+' ms',accent,30))));
    });
}

export function extra(kind,phase,t){
  switch(kind){
    case 'dryer': return dryer(phase,t);
    case 'cover': return cover(phase,t);
    case 'classII': return charger(phase,t);
    case 'cores': return cores(phase,t);
    case 'counter': return counter(phase,t);
    case 'rating': return rating(phase,t);
    case 'residual': return residual(phase,t);
    case 'tower': return tower(phase,t);
    case 'testBar': return testBar(phase,t);
  }
}
