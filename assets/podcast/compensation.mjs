// Lesson 5 · part 2, media seconds. A repeated phase leaves the diagram running.
// Chapter references follow the printed pages of the February 2026 formula book.
const math = String.raw;
export const chapters = [
  [0,'הכבל מתחמם במפעל'],
  [81,'רשת המפעל כעץ'],
  [181,'פיצוי יחידני ליד מנוע'],
  [306,'פיצוי קבוצתי בלוח משנה'],
  [360,'פיצוי מרכזי בלוח הראשי'],
  [455,'חיבור משולש וחיבור כוכב'],
  [573,'המתח בריבוע והקיבול הדרוש'],
  [634,'מהו המתח על קבל אחד?'],
  [697,'כמה הספק לקזז?'],
  [774,'מקדם הספק לעומת זווית'],
  [826,'קיבול של קבל יחיד'],
  [918,'מתח נקוב מול מתח בפועל'],
  [999,'זרם הקו וזרם הקבל'],
  [1056,'שלוש בדיקות לסיכום'],
  [1106,'האם כל שיפור ביחס משתלם?']
];

export const cues = [
  [0,'mill','heat','למה הכבל מתחמם?','אותו מנוע יכול לבצע אותה עבודה, ובכל זאת כבל ההזנה שלו עלול לשאת זרם גדול מהנדרש.'],
  [15,'mill','heat','הספק היגבי במפעל','השדה המגנטי במנוע זקוק לאנרגיה. חילופי האנרגיה עם הרשת מוסיפים לזרם בכבל.'],
  [35,'mill','loss','מה קורה בתוך הנחושת?','בקו תלת־מופעי מאוזן, ההפסד במוליכים גדל עם ריבוע הזרם. ההתנגדות כאן היא למוליך אחד. נוסחאון מה״ט, פברואר 2026, עמ׳ 9.',math`\Delta P=3 I^2R`],
  [56,'mill','bank','מה יכולה לשנות סוללת קבלים?','פיצוי מתאים מפחית את ההספק ההיגבי שהמפעל מבקש מהרשת. נבדוק באילו כבלים זה עוזר.'],
  [69,'mill','bank','מהנוסחה למפעל','נזהה את הצרכנים, נבחר נקודת חיבור ונבדוק איזה מתח יופיע על כל קבל.'],

  [81,'feeder','map','איפה במפעל מחברים את הקבלים?','נתחיל במיפוי דרך ההזנה מהרשת לכל מכונה. כאן כל קו מסמן מסלול הזנה שלם.'],
  [101,'feeder','map','איך קוראים את המפה?','ההזנה נכנסת מלמטה אל הלוח הראשי ומתפצלת בדרך אל המנועים.'],
  [115,'feeder','trunk','הגזע · ההזנה הראשית','כמו גזע של עץ, הקטע שמגיע מהרשת ללוח הראשי משותף לכל הצרכנים שבציור.'],
  [127,'feeder','branch','הענפים · לוחות המשנה','מכל יציאה בלוח הראשי שבציור יוצא כבל המזין אזור ייצור אחר.'],
  [140,'feeder','twig','הקצוות · הזנה לכל מנוע','מלוח המשנה יש הזנה נפרדת לכל אחד מהמנועים.'],
  [155,'feeder','route','עקבו אחרי מנוע אחד','איזה מסלול מחבר את המנוע המסומן לרשת? שימו לב היכן הוא משותף למנועים נוספים.'],
  [168,'feeder','options','שלושה מקומות אפשריים','ליד מנוע, בלוח המשנה או בלוח הראשי. בכל פעם נבחר נקודה אחת ונראה היכן הזרם קטן.'],

  [181,'feeder','motor','פיצוי יחידני','הקבל מחובר במקביל למנוע בקצה קו ההזנה. הסתעפות הקבל מסומנת בסגול.'],
  [201,'feeder','motor','הפיצוי נעשה קרוב למנוע','הקבל מספק מקומית חלק מההספק ההיגבי הדרוש למנוע. עקבו בכיוון המקור אחרי הקטעים שסומנו בירוק.'],
  [218,'feeder','motor','מה משתנה בכבל ההזנה?','בהנחת מתח ועומס קבועים ופיצוי מתאים, הזרם בכבל קטן. כך קטנים גם הפסדי החום בו.'],
  [235,'mill','parallel','ומה לגבי הזרם בתוך המנוע?','בנקודת החיבור יש שני ענפים. מודדים את זרם הקו לפני הפיצול ואת זרם המנוע אחריו.'],
  [247,'mill','parallel','העומס המכני נשאר זהה','באותו מתח ובאותו עומס, המנוע ממשיך למשוך בקירוב את אותו זרם גם כשהקבל מחובר.'],
  [260,'mill','parallel','שתי מדידות במקומות שונים','זרם המנוע נשאר דומה. זרם ההזנה המשותפת קטן, כי זרמי המנוע והקבל מתחברים כווקטורים.'],
  [274,'fleet','many','ומה אם יש 300 מנועים?','נניח שמפצים כל מנוע בנפרד. כל יחידה נוספת דורשת התקנה ובדיקה.'],
  [286,'fleet','service','המחיר של פיצוי מפוזר','גם אם ההפסדים קטנים, צריך להשוות את החיסכון לעלות התחזוקה בנקודות רבות.'],

  [306,'feeder','group','פיצוי קבוצתי','במקום קבל בכל מנוע מחברים סוללה בלוח המשנה המשותף למנועים של אותו אזור.'],
  [329,'feeder','group','איזה כבל נושא פחות זרם?','מהלוח המשני לכיוון המקור, כולל הכבל בין הלוחות, נדרש פחות זרם מהרשת.'],
  [340,'feeder','group','ומה קורה מהלוח אל המנועים?','הכבלים שיוצאים מלוח המשנה למנועים עדיין מעבירים את זרמי המנועים. הם מסומנים בכתום.'],
  [350,'feeder','group','נקודת החיבור היא הגבול','נסו לעקוב מהסוללה לכיוון הרשת. זהו החלק שבו נראה את ההקלה.'],

  [360,'feeder','main','פיצוי מרכזי','כאן סוללת קבלים אחת מחוברת בלוח הראשי. היא משפיעה על מקדם ההספק שהרשת רואה בכניסה.'],
  [380,'feeder','inside','למה הכבלים במפעל עדיין מתחממים?','בכתום מסומנים הענפים מהלוח הראשי אל המנועים. הפיצוי בלוח הראשי אינו מקטין את הזרם בענפים האלה.'],
  [397,'feeder','outside','מה רואים מחוץ למפעל?','פיצוי מתאים מקטין את הזרם בכניסה למפעל ועשוי להפחית חיובים על מקדם הספק נמוך.'],
  [406,'feeder','inside','ומה נשאר בתוך המפעל?','ההזנה מהלוח הראשי ללוחות המשנה ומהם למנועים עדיין נושאת את הזרם המקורי של העומסים.'],
  [419,'feeder','inside','כבל עמוס בתוך המפעל','קבל בלוח הראשי לא יפתור לבדו העמסה עודפת בכבל שיוצא אל מכונה.'],
  [434,'feeder','recap','הכלל לבדיקת המיקום','בכל דוגמה מסמנים את נקודת הפיצוי וחוזרים ממנה למקור. רק הקטעים בדרך הזו נהנים מהפחתת הזרם.'],
  [446,'feeder','recap','בדיקה עצמית','כשהקבל עובר ללוח הראשי, האם הזרם בכבל הסופי של המנוע קטן?'],

  [455,'units','pack','מה יש בתוך הסוללה?','נעבור מהלוח אל שלושת הקבלים שבתוכו. כל קבל מחובר בין שתי נקודות.'],
  [470,'units','pack','שתי צורות חיבור','במשולש כל קבל מחבר בין שתי פאזות. בכוכב יש נקודת מפגש משותפת לשלושתם.'],
  [486,'connections','delta','מתח בין פאזות','נניח רשת תלת־מופעית מאוזנת שמתח הקו בה 400 וולט. זהו המתח בין כל שתי פאזות.'],
  [499,'connections','deltaV','משולש · מפאזה לפאזה','עקבו אחר שני ההדקים של קבל אחד. כל הדק מגיע לפאזה אחרת.',math`U_{ph,\Delta}=U=400\,\mathrm V`],
  [516,'connections','star','כוכב · נקודת מפגש אחת','בכל ענף יש קבל בין פאזה לנקודת הכוכב. נניח שלושה קבלים זהים ומתחי רשת מאוזנים.'],
  [536,'connections','starV','כוכב · המתח מתחלק אחרת','הפרש המופע בין הפאזות הוא 120 מעלות. הקשר בין מתח הקו למתח הענף מופיע בנוסחאון מה״ט, פברואר 2026, עמ׳ 3.',math`U_{ph,Y}=\frac{U}{\sqrt{3}}`],
  [547,'connections','starV','למה לפעמים כותבים 230 וולט?','בחלוקה מקבלים כ־231 וולט. הערך 230 וולט בנוסחאון הוא קירוב מקובל. בחישוב נשמור על הדיוק.',math`\frac{400}{\sqrt3}\approx230.94\,\mathrm V`],
  [560,'connections','starV','ומה אם נקודת הכוכב צפה?','בחיבור סימטרי ומאוזן מקבלים את אותו מתח ענף גם כשנקודת הכוכב אינה מחוברת למוליך האפס.'],

  [573,'units','square','למה הפרש המתח חשוב כל כך?','בקיבול ובתדר קבועים, הספק הפיצוי תלוי בריבוע המתח על הקבל. נוסחאון מה״ט, פברואר 2026, עמ׳ 16.',math`Q_C=3 U_{ph}^2\omega C`],
  [585,'units','square','אותם קבלים, חיבור שונה','מעבר ממשולש לכוכב באותו מתח קו מקטין את המתח על כל קבל פי שורש שלוש ואת הספק הפיצוי פי שלושה.',math`\left(\frac{1}{\sqrt3}\right)^2=\frac13`],
  [599,'connections','compare','עכשיו נדרוש פיצוי זהה','אם בכל ענף בכוכב יש רק שליש מההספק הדרוש, מה אפשר לשנות בקבל עצמו?'],
  [612,'connections','ratio','קיבול גדול פי שלושה בכוכב','נשמור על אותו מתח קו, תדר והספק פיצוי. הקיבול בכל ענף בכוכב צריך להיות פי שלושה מהקיבול בענף המשולש.',math`C_Y=3C_\Delta`],

  [634,'connections','compare','איזה מתח מציבים בנוסחה?','הסימון המופעי בנוסחת הקיבול מתייחס למתח על קבל אחד. צריך לזהות תחילה את צורת החיבור.',math`U_{ph}=?`],
  [654,'connections','deltaV','בודקים את שני ההדקים','אם הם מחוברים בין שתי פאזות נציב את מתח הקו. בדוגמה שלנו זהו חיבור משולש.',math`U_{ph,\Delta}=400\,\mathrm V`],
  [674,'units','danger','מה יקרה לקבל שמדורג ל־230 וולט?','בדוגמה, חיבורו בין שתי פאזות יחשוף אותו ל־400 וולט. מתח כזה חורג מהדירוג ועלול לגרום לכשל בידוד.'],
  [687,'units','danger','חריגה מהדירוג מסוכנת','בודקים את המתח שיופיע בפועל מול מתח העבודה המותר של הרכיב.'],

  [697,'triangle','before','כמה הספק היגבי לקזז?','מתחילים ממשולש ההספקים לפני הפיצוי. נוסחאון מה״ט, פברואר 2026, עמ׳ 16.'],
  [714,'triangle','before','מוצאים את הגובה הקיים','הבסיס הוא ההספק הפעיל. כדי למצוא את הגובה מכפילים אותו בטנגנס הזווית הקיימת.',math`Q_1=P\tan\varphi_1`],
  [730,'triangle','correct','כמה יישאר אחרי הפיצוי?','לפי מקדם ההספק הרצוי מוצאים את הגובה החדש. הקבל משלים את ההפרש.',math`Q_C=P(\tan\varphi_1-\tan\varphi_2)`],
  [745,'portion','full','דוגמה · מתחילים בעשרה','נניח שהמפעל מקבל מהרשת עשרה קילו־ואר. כל משבצת מייצגת קילו־ואר אחד.',math`Q_1=10\,\mathrm{kVAr}`],
  [754,'portion','split','היעד בדוגמה · משאירים ארבעה','ארבעה ימשיכו להגיע מהרשת. את כל היתר תספק סוללת הקבלים.',math`Q_C=(10-4)\,\mathrm{kVAr}`],
  [762,'portion','answer','הסוללה מספקת את ההפרש','אין צורך לקזז את כל ההספק ההיגבי כשהיעד מאפשר להשאיר חלק ממנו.',math`Q_C=6\,\mathrm{kVAr}`],

  [774,'angle','input','המספר שקיבלנו הוא זווית?','כשנתון מקדם הספק, עלינו לשחזר ממנו את הזווית לפני חישוב הטנגנס.'],
  [786,'angle','input','דוגמה · מקדם הספק 0.92','זהו היחס בין ההספק הפעיל להספק המדומה במשולש. אין להציב אותו כזווית בפונקציית הטנגנס.',math`\cos\varphi=0.92`],
  [800,'angle','inverse','קודם מחלצים את הזווית','נפעיל קוסינוס הפוך במצב מעלות. נמשיך מהתוצאה המדויקת במחשבון.',math`\varphi=\cos^{-1}(0.92)\approx23.074^\circ`],
  [813,'angle','tan','עכשיו מחשבים טנגנס','נשתמש בזווית שקיבלנו. התוצאה היא היחס בין ההספק ההיגבי להספק הפעיל.',math`\tan(\cos^{-1}(0.92))\approx0.426`],

  [826,'units','pack','מהספק לקיבול','אחרי שמצאנו את הפיצוי הדרוש, נחפש איזה קיבול נדרש לכל קבל בסוללה.'],
  [839,'units','single','הקיבול שייך לרכיב','קיבול נמדד בפאראד. את הערך לרוב כותבים במיקרו־פאראד על הקבל עצמו.',math`1\,\mu\mathrm F=10^{-6}\,\mathrm F`],
  [858,'units','single','ההספק תלוי בתנאי העבודה','הספק הפיצוי של קבל בודד משתנה עם התדר והמתח עליו, גם אם הקיבול נשאר קבוע.',math`Q_{\rm one}=2\pi f C U_{ph}^2`],
  [876,'units','pack','שלושה קבלים זהים בסוללה','בסוללה תלת־מופעית מאוזנת מחברים את ההספקים של שלושת הקבלים. נוסחאון מה״ט, פברואר 2026, עמ׳ 16.',math`Q_C=3\cdot 2\pi f C U_{ph}^2`],
  [887,'units','pack','מבודדים את הקיבול','כשידוע הספק הסוללה כולה, מחלקים גם בשלוש. כך מקבלים את הקיבול של כל אחד בנפרד.',math`C=\frac{Q_C}{3\cdot 2\pi f\cdot U_{ph}^2}`],
  [897,'units','example','דוגמת השיעור · חיבור משולש','נציב הספק של 30 אלף ואר, תדר של 50 הרץ ומתח של 400 וולט על כל קבל.',math`C=\frac{30{,}000}{3\cdot 2\pi\cdot50\cdot400^2}\,\mathrm F`],
  [907,'units','answer','כ־199 מיקרו־פאראד לכל קבל','זו כבר התוצאה לכל אחד משלושת הקבלים. אין לחלק אותה שוב בשלוש.',math`C\approx198.94\,\mu\mathrm F`],

  [918,'rating','plate','מה כתוב על הסוללה?','נקרא את ההספק הנקוב יחד עם המתח שאליו הוא מתייחס.'],
  [937,'rating','plate','דוגמה · לוחית היצרן','הסוללה מדורגת להספק של 50 קילו־ואר במתח 440 וולט. במפעל המתח הוא 400 וולט בלבד.'],
  [953,'rating','ratio','איזה מתח נכנס למונה?','באותו תדר וחיבור, מחלקים את המתח בפועל במתח הנקוב. נוסחאון מה״ט, פברואר 2026, עמ׳ 16.',math`Q'_C=Q_C\left(\frac{U'}{U_n}\right)^2`],
  [966,'rating','ratio','היחס קטן מאחת','הריבוע מקטין את היחס עוד יותר. כמה מההספק הנקוב יישאר?',math`\left(\frac{400}{440}\right)^2\approx0.8264`],
  [981,'rating','result','ההספק שהסוללה מספקת בפועל','ההספק קטן בכ־17.36 אחוזים ביחס לערך הנקוב. זה ההספק שאיתו ממשיכים לחישוב הזרם.',math`Q'_C=50\left(\frac{400}{440}\right)^2\approx41.32\,\mathrm{kVAr}`],

  [999,'supply','line','איזה זרם עובר בכבל לסוללה?','נשתמש בהספק בפועל של הסוללה ובמתח הקו. נוסחאון מה״ט, פברואר 2026, עמ׳ 16.',math`I_C=\frac{Q}{\sqrt3\cdot U}`],
  [1012,'supply','answer','המשך הדוגמה · מוואר לאמפר','ממירים קילו־ואר לוואר ומחלקים בשורש שלוש כפול מתח הקו. החישוב לפי התוצאה לפני עיגול.',math`I_C=\frac{50000(400/440)^2}{\sqrt3\cdot400}\!\approx\!59.64\,\mathrm A`],
  [1026,'supply','answer','זרם ההזנה של הסוללה בלבד','זהו זרם הקו באחת הפאזות בענף הסוללה. הזרם הראשי של המפעל כולל גם את יתר הצרכנים.'],
  [1038,'connections','deltaI','מה עובר בכל קבל במשולש?','במשולש מאוזן זרם הקו מתקבל מהפרש וקטורי של שני זרמי ענף. גודלו פי שורש שלוש מזרם ענף אחד.',math`I_{ph}=\frac{I_C}{\sqrt{3}}\approx34.44\,\mathrm A`],
  [1048,'connections','deltaI','על איזה מוליך מצביעים?','הבחינו בין הזרם בקו שמחוץ למשולש לזרם שעובר בכל קבל בתוכו.'],

  [1056,'feeder','recap','בדיקה ראשונה · מיקום','אילו קטעי כבל נמצאים בין נקודת הפיצוי למקור?'],
  [1075,'connections','compare','בדיקה שנייה · צורת החיבור','נעקוב אחרי ההדקים של קבל בודד כדי למצוא את המתח עליו.'],
  [1084,'rating','result','בדיקה שלישית · מתח העבודה','לפני בחירת הסוללה נבדוק כמה הספק היגבי היא מספקת במתח המפעל.'],

  [1106,'efficiency','start','יש דרכים נוספות לשפר מקדם הספק','למשל מנוע סינכרוני בעירור מתאים יכול לספק הספק היגבי. מה יקרה אם פשוט נוסיף עומס פעיל?'],
  [1123,'efficiency','heat','ניסוי מחשבתי · גוף חימום מיותר','בדוגמה נוסיף עומס התנגדותי. הבסיס מתארך, הגובה נשאר קבוע והזווית קטנה.'],
  [1138,'efficiency','heat','היחס משתפר, אבל יש מחיר','מקדם ההספק עולה, ובו בזמן ההספק המדומה גדל. באותו מתח גם הזרם מהרשת גדל.'],
  [1150,'efficiency','heat','לאן הולכת האנרגיה?','אם אין צורך בחימום, אנחנו צורכים עוד אנרגיה בלי להגדיל את התפוקה של המפעל.'],
  [1166,'efficiency','bank','אותו יעד בדרך אחרת','נחזור לעומס המקורי ונפחית את ההספק ההיגבי בעזרת קבל. הפעם הבסיס נשאר קבוע והגובה קטן.'],
  [1182,'efficiency','bank','משווים גם את הזרם','באותו מתח ובהנחת עומס קבוע, פיצוי מתאים מקטין את ההספק המדומה ואת הזרם הנדרש מהרשת.'],
  [1192,'feeder','group','בפעם הבאה שתראו שרטוט','מצאו את העומס, את נקודת הפיצוי ואת הדרך חזרה למקור. באילו קטעים הזרם קטן?']
];

const teal='#54efda', gold='#ffbf56', blue='#70bcff', violet='#c5a2ff';
const warn='#ff8063', ink='#ecf6ff', soft='#afcadb', dark='#091827', panel='#152e43';
const clamp=n=>Math.min(1,Math.max(0,n));
const ease=n=>clamp(n)**2*(3-2*clamp(n));
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const group=(x,y,body,transform='')=>`<g transform="translate(${x} ${y}) ${transform}">${body}</g>`;
const path=(d,c,w=5,attr='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`;
const shape=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,s,c=ink,n=32)=>`<text text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" x="${x}" y="${y}" font-weight="700" font-size="${n}" fill="${c}">${s}</text>`;
const pulse=(d,t,c=ink)=>path(d,c,4,`stroke-dasharray="8 37" stroke-dashoffset="${24*Math.sin(1.6*t)}"`);
const cap=(x,y,s=1)=>group(x,y,rect(-30,-24,60,48,'#473b66',8)
  +path('M-29 0H-7 M7 0H29 M-7 -16V16 M7 -16V16',violet,6),`scale(${s})`);
const motor=(x,y,t,s=1,c=blue)=>group(x,y,dot(0,0,39,c)+dot(0,0,33,panel)
  +group(0,0,many(4,i=>group(0,0,path('M-8 -27h16',c,4),`rotate(${90*i})`)),`rotate(${t*43})`)
  +label(0,11,'M',ink,32),`scale(${s})`);

// Three attachment points on one single-line drawing. Only the unique path
// from the selected capacitor to the source changes colour, never the load.
function feeder(p,t) {
  const inside=p==='inside', outside=p==='outside';
  const cycle=p==='recap', pick=inside||outside?'main':cycle?['motor','group','main'][Math.min(2,Math.floor(t/5))]:p;
  const site=['motor','group','main'].indexOf(pick);
  const delay=cycle?t-5*site:t;
  const focus=p==='route', options=p==='options';
  const stage=p==='trunk'?0:p==='branch'?1:p==='twig'?2:-1;
  function wire(d,layer,chosen) {
    const improved=site!==-1 && chosen && layer<=2-site && (inside || outside || delay>(2-site-layer)*.85);
    const on=stage===layer||focus&&chosen;
    const color=improved?teal:on?blue:site!==-1?gold:'#65839c';
    const vigorous=inside?layer>0:on||improved;
    return (vigorous?path(d,color,21,'opacity=".14"'):'')+path(d,color,improved?7:11)
      +(vigorous?pulse(d,t):'');
  }
  function tap(i,d,x,y,cx,cy) {
    if (site!==i&&!options) return '';
    return path(d,violet,6)+dot(x,y,10,violet)+cap(cx,cy)
      +dot(x,y,13+3*Math.sin(t*2),'#c5a2ff55');
  }
  function board(x,y,title) {
    return rect(x-72,y-21,144,42,panel,8)+label(x,y+10,title,ink,30);
  }
  const info={map:'מהרשת למנועים',trunk:'כבל הזנה ראשי',branch:'הזנה ללוחות משנה',
    twig:'כבלים סופיים',route:'מסלול הזנה אחד',options:'שלוש חלופות'}[p];
  let out=wire('M360 331V280',0,true)+wire('M360 252V227H142V172',1,true)
    +wire('M360 227H578V172',1,false)+wire('M142 147V119H76V64',2,false)
    +wire('M142 119H208V90',2,true)+wire('M578 147V119H510V64',2,false)
    +wire('M578 119H642V64',2,false)+path('M208 90V67',site>=0?gold:soft,9)
    +tap(0,'M208 90H276',208,90,306,90)
    +tap(1,'M214 164H258',214,164,288,164)
    +tap(2,'M432 266H485',432,266,515,266)
    +board(142,164,'לוח משנה')+board(578,164,'לוח משנה')+board(360,266,'לוח ראשי')
    +many(4,i=>motor([76,208,510,642][i],41,t,.88,i===1&&focus?teal:blue))
    +label(360,363,'רשת',ink,32);
  if (site>=0) out+=rect(36,376,648,49,panel)
    +label(190,410,'הזרם קטן',teal,30)+path('M61 400h47',teal,8)
    +label(537,410,'ללא שינוי',gold,30)+path('M400 400h44',gold,10);
  else out+=label(360,411,info,options?violet:blue);
  return out;
}

function mill(p,t) {
  const paired=p==='parallel'||p==='bank', hot=p==='loss'||p==='heat';
  const feeder='M112 185H421', branch='M421 185H506';
  const h = hot ? .6 + .4*Math.sin(t*2) : .1;
  // Cutaway of a motor, a rotating fan and a separate capacitor branch.
  return label(84,69,'רשת')+label(588,69,'מנוע')+label(267,128,'כבל הזנה',paired?teal:gold,30)
    +path(feeder,'#304d64',37)+path(feeder,'#b07b4b',21)+path(feeder,paired?teal:gold,paired?9:16)+pulse(feeder,t)
    +path(branch,gold,12)+pulse(branch,t)+dot(72,185,46,soft)+dot(72,185,40,panel)
    +path('M46 185Q59 148 72 185T98 185',gold,5)
    +rect(490,118,165,136,'#335470',18)+rect(482,123,23,125,blue,8)+rect(496,255,159,13,soft,5)
    +many(8,i=>rect(514+i*10,130,5,109,'#6f9ab7',2))
    +dot(614,185,76,'#5983a2')+dot(614,185,68,'#182e45')
    +group(614,185,many(6,i=>group(0,0,shape('M0 -6Q-6 -54 8 -57Q36 -54 25 -38L8 -8Z','#71a2c5'),`rotate(${60*i})`)),`rotate(${t*88})`)+dot(614,185,16,soft)
    +(paired ? dot(421,185,10,ink)+path('M421 185V328H380',violet,7)+pulse('M421 185V328H380',t)
      +cap(325,328,1.8)+label(178,339,'קבל',violet)+label(563,327,'זרם המנוע',gold,30)
      +label(551,368,'ללא שינוי',ink,30)+label(196,258,'זרם קטן יותר',teal,30)
      : many(5,i=>path(`M${195+i*43} 280q-15 -13 0 -24t0 -23`,warn,5,`opacity="${h}"`))
        +label(350,350,p==='loss'?'חימום המוליכים':'זרם והפסדים בכבל',hot?warn:soft,35));
}

function fleet(p,t) {
  const service=p==='service',active=Math.floor(t/2)%12;
  return label(360,42,service?'נקודות בדיקה רבות':'דוגמה למפעל עם 300 מנועים',ink,34)
    +many(12,i=>{
      const chosen=service&&i===active;
      return group(103+170*(i%4),118+93*Math.floor(i/4),rect(-76,-39,152,78,chosen?'#5e412e':panel)
        +path('M-16 0H16',soft,4)+motor(-35,0,t,.73,chosen?gold:blue)+cap(33,0,.93));
    })+label(360,401,'פיצוי מקומי בכל נקודת עומס',violet,30);
}

function cell(x,y,s=1,color=violet) {
  return group(x,y,rect(-63,-73,126,174,'#8fa7ba',11)+rect(-50,-70,17,160,'#b4cadd')
    +rect(33,-70,23,161,'#6f8da4')+rect(-65,-86,130,30,'#d9ecf1',10)
    +rect(-42,-108,15,27,gold,3)+rect(27,-108,15,27,gold,3)
    +rect(-53,-22,106,68,panel,4)+path('M-36 12H-7M7 12H36M-7 -10V34M7 -10V34',color,6),`scale(${s})`);
}

function units(p,t) {
  if(p==='square') {
    const side=207, shrunken=side*(1-(1-1/Math.sqrt(3))*ease(t/5));
    return label(174,40,'משולש',ink)+label(535,40,'כוכב',ink)
      +rect(71,74,side,side,'#674fa0',2)+rect(432,74,side,side,'#142e46',2)
      +rect(432,281-shrunken,shrunken,shrunken,'#674fa0',2)
      +label(174,191,'Q',ink,44)+(t<5?'':label(432+shrunken/2,281-shrunken/2+12,'Q / 3',ink,34))
      +label(174,335,'400 V',gold,36)+label(535,335,'≈ 231 V',gold,36)
      +label(357,402,'השטח מייצג את הספק הפיצוי',violet,30);
  }
  if(p==='danger'||p==='single') {
    const risk=p==='danger',alarm=risk&&t>1;
    return cell(170,219,1.32,alarm?warn:violet)
      +label(170,405,risk?'מתח נקוב':'קבל בודד',soft,30)
      +label(170,319,risk?'230 V':'C',dark,30)
      +path('M124 76V47H415M216 76H415',alarm?warn:blue,6)
      +rect(415,23,258,85,panel)+label(544,79,risk?'400 V':'U<tspan dy="7" font-size="25">ph</tspan>',alarm?warn:blue,40)
      +(risk?shape('M537 155L626 307H448Z',warn)+label(537,282,'!',dark,94)+label(537,376,'מתח יתר',warn,34):
        label(539,188,'קיבול',soft)+label(539,245,'C  [F]',violet,42)+label(539,315,'הספק היגבי',soft)+label(539,369,'Q  [var]',gold,40));
  }
  const example=p==='example'||p==='answer';
  return label(360,51,example?'30 kVAr  ·  400 V  ·  50 Hz':'סוללת קבלים תלת־מופעית',gold,34)
    +many(3,i=>group(135+225*i,216,cell(0,0,1.06,example||i<=t/1.2?violet:soft)
      +label(0,165,p==='answer'?'≈ 199 µF':example?'C = ?':'C',violet,34)));
}

function portion(p,t) {
  const ratio=p==='split'?ease(t/3):p==='answer'?1:0;
  return label(360,62,'10 kVAr',gold,44)
    +path('M55 125V101H665V125',gold,4)
    +many(10,i=>rect(55+62*i,150+(i>3?75*ratio:0),51,85,i>3&&ratio>0?violet:gold,7))
    +(ratio>0?label(172,304,'4 kVAr',gold,36)+label(172,357,'מהרשת',soft,30)
      +label(486,365,p==='answer'?'6 kVAr':'? kVAr',violet,36)+label(486,407,'מהקבלים',soft,30):
      label(359,323,'ההספק ההיגבי לפני הקיזוז',ink,34));
}

function angle(p,t) {
  const inverse=p!=='input',tan=p==='tan',a=Math.acos(.92);
  const h=316*Math.tan(a);
  return path('M41 303H357',teal,7)+path(`M357 303v-${h}`,gold,7)
    +path(`M41 303L357 ${303-h}`,blue,7)
    +path('M331 303v-26h26',soft,3)
    +path(`M149 303A108 108 0 0 0 ${41+108*.92} ${303-108*Math.sin(a)}`,violet,6)
    +label(194,347,'P',teal,35)+label(385,247,'Q',gold,35)+label(175,219,'S',blue,35)
    +label(193,285,'φ',violet,36)
    +rect(431,31,269,365,panel,19)+rect(449,54,233,82,'#b4daca')
    +label(565,110,tan?'0.426':inverse?'23.074°':'0.92',dark,42)
    +label(566,181,'DEG',soft,28)
    +many(3,i=> {
      const c=(tan?i===2:inverse&&i===Math.min(1,Math.floor(t/.9)))?gold:'#3b536a';
      return rect(449+i*80,211,73,66,c)+label(485+i*80,255,['2nd','cos','tan'][i],c===gold?dark:ink,29);
    })
    +label(565,341,tan?'tan φ':inverse?'cos⁻¹':'cos φ',ink,36);
}

const nominal=50,actual=nominal*(400/440)**2;
function rating(p,t) {
  const ratio=p==='ratio',result=p==='result',filled=result?actual/nominal:ratio?1-(1-actual/nominal)*ease(t/5):1;
  return cell(157,186,1.25)
    +rect(38,292,240,115,'#d9ecf1')
    +label(158,341,'440 V',dark,37)+label(158,388,'50 kVAr',dark,37)
    +label(158,45,'לוחית יצרן',soft,30)
    +label(504,45,'במפעל',soft,30)
    +label(504,114,'400 V',gold,50)
    +rect(326,158,356,78,panel)+rect(326,158,356*filled,78,violet)
    +label(504,211,result?'41.32 kVAr':ratio?'(400 / 440)²':'? kVAr',dark,36)
    +label(504,314,result?'82.64%':ratio?'יחס המתחים בריבוע':'כמה נקבל?',ink,result?44:32)
    +label(504,366,result?'מההספק הנקוב':'באותו תדר וחיבור',soft,30);
}

function supply(p,t) {
  const branch='M340 145H560V230',main='M340 68V145H153V227';
  return label(340,42,'לוח ראשי',ink,30)+path(main,soft,9)+path(branch,violet,13)+pulse(branch,t)
    +dot(340,145,10,ink)+motor(153,281,t,1.4)
    +many(3,i=>cell(456+i*103,288,.69))
    +label(153,397,'מנוע',soft)+label(555,397,'סוללת קבלים',violet)
    +rect(485,31,212,64,panel)+label(592,75,p==='answer'?'59.64 A':'I<tspan dy="6" font-size="23">C</tspan><tspan dy="-6"> = ?</tspan>',violet,35)
    +path('M557 95V120',violet,4)+path('M544 120Q560 102 576 120L576 163Q560 181 544 163Z',ink,6);
}

// A dimensionless comparison of equal PF targets for two different loads.
// Doubling P at fixed Q, or halving Q at fixed P, halves tan φ in both cases.
function efficiency(p,t) {
  const heat=p==='heat',bank=p==='bank',x=ease(t/4);
  const width=229*(heat?1+x:1),height=201*(bank?1-x/2:1);
  const angle=Math.atan2(height,width);
  return label(360,41,heat?'תוספת חימום':bank?'פיצוי בקבל':'העומס המקורי',heat?warn:bank?violet:ink,34)
    +path('M62 314L291 113V314','#6b879b',4,'stroke-dasharray="7 13"')
    +path(`M62 314h${width}`,teal,8)+path(`M${62+width} 314v-${height}`,gold,8)
    +path(`M62 314l${width} -${height}`,blue,8)
    +path(`M148 314A86 86 0 0 0 ${62+86*Math.cos(angle)} ${314-86*Math.sin(angle)}`,violet,5)
    +label(62+width/2,362,'P',teal,35)+label(62+width/2-21,291-height/2,'S',blue,35)
    +label(95+width,322-height/2,'Q',gold,35)
    +(heat?rect(573,123,133,132,panel)+path('M594 233V149L611 226L627 149L643 226L659 149L676 226V140',warn,7):
      bank?cap(594,185,2.1):motor(580,193,t,1.54))
    +label(360,409,heat?'יותר זרם בקו':bank?'פחות זרם בקו':'משולש ההספקים',heat?warn:bank?teal:soft,30);
}

const drawings={mill,feeder,fleet,units,portion,angle,rating,supply,efficiency};
export function extra(kind,phase,t) {
  return drawings[kind](phase,t);
}
