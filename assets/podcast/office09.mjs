import {busbarPapers, trackPaper} from './busbar-paper.mjs';
const paper=busbarPapers['2023-spring-b-2'];
// Lesson 09 • Part 2 • Audio time in original part2.m4a (956.012 s).
// Office floor, 90624, spring B 2023, question 2. All frames depend only on the media clock.
export const sections = [[0,'א׳ · חיבור'],[474.5,'ב׳ · פסים'],[519,'ג׳ · חימום'],[659.5,'ד׳ · תמיכות'],[800.7,'ה׳ · פיצוי']];
export const chapters = [
  [0,'שתי בחירות לאותה קומה'], [45,'יום במשרד אחד'], [133,'משרדים מסוג A'],
  [231.9,'משולש ההספקים'], [335.5,'יתר הצרכנים וסכימת העומסים'], [405.5,'מזרם העבודה למפסק'],
  [474.5,'בחירת פס צבירה'], [519,'לולאת התקלה וקצר תלת־מופעי'], [584.7,'חימום לשלוש שניות'],
  [659.5,'כפיפה וזרם הלם'], [715.5,'מרחק בין מבודדים'], [800.7,'קבלים בשיא'], [849,'הרחבה לימודית · ממוצע יומי'], [887.5,'איזה מספר עונה על איזו שאלה?']
];
const source = (topic,detail,page) => ({topic,detail,page});
const exam = source('אביב 2023 ב׳ · שאלה 2','שאלון 90624, עמ׳ 3');
const power = source('משולש ההספקים','פירוק ההספק המרוכב לרכיב פעיל ולרכיב הגבי',6);
const reg = source('העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך','תקנה 1 עמ׳ 369 ותקנה 6(א) עמ׳ 372–373 בספר הכיתה');
const fault = source('זרם קצר מרבי','מציבים את העכבה למופע',11);
const shock = source('זרם הלם','טבלת מקדם ההלם והעקומה',13);
const copper = source('פסי צבירה','עמידות בחימום בקצר',14);
const bending = source('פסי צבירה','פס מאונך ומרחק בין מבודדים',14);
const caps = source('שיפור מקדם ההספק','ההפרש בין הטנגנסים',16);
const pyth = '\\lvert S_T\\rvert=\\sqrt{(\\Sigma P)^2+(\\Sigma Q)^2}';
const current = 'I_b=\\frac{1000\\cdot|S_T|_{\\rm kVA}}{\\sqrt 3\\cdot U_L}';
const zphase = 'Z_{ph}=\\frac{56+j12}{2}=28+j6\\ \\mathrm{m\\Omega}';
const faultI = 'I_{k,\\max}=\\frac{1.1\\cdot U_n}{\\sqrt 3\\cdot |Z_k|}';
const heat = 'A_{min}=\\sqrt{\\frac{I_K^2\\cdot t}{k^2}}';
const hit = 'I_{sh}=\\sqrt{2}\\cdot I_{K\\Sigma}\\cdot K_{sh}';
const dist = '\\ell_{max}=\\sqrt{\\frac{\\sigma_{max}\\cdot 12\\cdot W\\cdot d\\cdot 100}{1.76\\cdot I_{sh}^{2}}}';
const comp = 'Q_C=P\\cdot(\\tan\\varphi_1-\\tan\\varphi_2)';
const cue = (s,mode,phase,title,desc,eq='',ref=exam) => [s,'o9'+mode,phase,title,desc,eq,{...ref,paper}];
export const cues = [
cue(0,'grid','floor','אותה קומה, שתי בחירות','אביב 2023 מועד ב׳ · שאלה 2. מה גודל החיבור הנדרש לקומת המשרדים?'),
cue(16.9,'grid','feed','ראשי אחד לכל הקומה','נניח הזנה תלת־מופעית מאוזנת במתח של 400 וולט ועומסים השראיים.'),
cue(26.8,'switch','first','הצעה ראשונה','מאיזה עומס נגזר זרם המפסק?'),
cue(34.5,'switch','pair','שני מפסקים לאותם צרכנים','נבדוק מה עשתה כל שיטה עם שעות הפעילות.'),
cue(45,'day','blank','דוגמה · משרד אחד','מתי המשרד פעיל ומתי הוא סגור?'),
cue(54.8,'day','work','שתים עשרה שעות עבודה','שעות הפתיחה בשרטוט נבחרו להמחשה בלבד.'),
cue(64,'day','on','צריכה בזמן העבודה','בזמן שהמשרד פתוח, ההספק בדוגמה קבוע.'),
cue(67.4,'day','off','המשרד נסגר','בדוגמה הזאת ההספק בשאר היממה הוא אפס.'),
cue(74,'day','energy','מה הממוצע על פני היממה?','מחלקים את האנרגיה שנצרכה במספר השעות ביממה.','\\overline P=\\frac{8\\cdot12+0\\cdot12}{24}'),
cue(87.4,'day','mean','ממוצע של ארבעה קילוואט','שטח המלבן של הממוצע שווה לשטח שמתחת לגרף העומס.','8\\cdot12=4\\cdot24=96\\ \\mathrm{kWh}'),
cue(95.7,'day','noon','יום שלישי, שתיים בצהריים','בשעות הפעילות המשרד צורך שמונה קילוואט, גם אם הממוצע היומי הוא ארבעה.'),
cue(108.7,'day','peak','מהו העומס הממושך הצפוי?','זרם העבודה הממושך מתייחס לזרם הממושך המרבי שעבורו תוכנן המעגל.','',reg),
cue(124.7,'grid','groups','שלוש קבוצות צרכנים','כדי לבחור חיבור בודקים את הדרישה בזמן עבודה משותפת.'),
cue(133,'table','intro','קוראים את טבלת הצרכנים','מספר המשרדים, ההספק ליחידה, בו־זמניות ומקדם ההספק.'),
cue(145.1,'table','typeA','משרדים מסוג A','לכל אחד מ־13 המשרדים הספק של 10.5 קילוואט.'),
cue(156,'table','installed','הספק מותקן בקבוצה הראשונה','כופלים את מספר הצרכנים בהספק לצרכן.','P_{inst,A}=13\\cdot10.5=136.5\\ \\mathrm{kW}'),
cue(161.8,'grid','varied','העומסים פועלים בעיתוי שונה','לצורך התרגיל מקדם הבו־זמניות נתון בטבלה.'),
cue(168.1,'table','sim','מה משמעות מקדם הבו־זמניות?','דיוק לשמע · זהו יחס בין עומסים. אין פירושו הסתברות שכל הצרכנים יפעלו יחד.','P_A=n_A\\cdot P_1\\cdot k'),
cue(182.6,'table','multiplication','מציבים את שלושת הנתונים','מקדם הבו־זמניות חל על שתי קבוצות המשרדים.','P_A=13\\cdot10.5\\cdot0.85'),
cue(193.9,'table','active','הספק פעיל בקבוצה A','את הערך הזה נשמור להמשך החישוב.','P_A=116.025\\ \\mathrm{kW}'),
cue(201.3,'grid','loads','מה מודדים בקילוואט?','הספק פעיל מתאר את קצב העברת האנרגיה נטו לצרכנים.'),
cue(210.4,'table','pf','נתון נוסף באותה שורה','מקדם ההספק קושר בין ההספק הפעיל לגודל ההספק המדומה.','\\cos\\varphi_A=0.88'),
cue(222,'tri','outline','מה מסתתר מאחורי הקוסינוס?','נתאר את היחסים במשולש הספקים.','\\cos\\varphi=P/|S|',power),
cue(231.9,'tri','base','הניצב האופקי','אורך הבסיס מייצג את ההספק הפעיל.','P_A=116.025\\ \\mathrm{kW}',power),
cue(242.4,'tri','height','הניצב האנכי','ההספק ההגבי קשור להחלפת אנרגיה מחזורית בין המקור לעומס. יחידתו ואר.','Q=|S|\\sin\\varphi',power),
cue(259,'tri','hyp','היתר של משולש ההספקים','דיוק לשמע · הגודל המדומה נמדד בוולט־אמפר. זו יחידת הספק, לא יחידת אנרגיה.','\\underline S=\\frac{P}{\\cos\\varphi}\\angle\\varphi=\\frac{Q}{\\sin\\varphi}\\angle\\varphi',power),
cue(274,'tri','angle','הזווית בין הבסיס ליתר','למשרדים מסוג A מקדם הספק 0.88.','\\cos\\varphi_A=\\frac{P_A}{|S_A|}=0.88',power),
cue(285.8,'keys','cos','מציאת הזווית במחשבון','במצב מעלות לחצו על SHIFT ואז על COS.','\\varphi_A=\\cos^{-1}(0.88)',power),
cue(293.6,'keys','angle','הזווית של קבוצה A','שומרים במחשבון את הערך לפני עיגול.','\\varphi_A\\approx28.36^{\\circ}',power),
cue(298.1,'tri','tan','טנגנס הוא היחס בין הניצבים','מחלקים את ההספק ההגבי בהספק הפעיל.','\\tan\\varphi_A=\\frac{Q_A}{P_A}',power),
cue(310,'keys','tan','כופלים בטנגנס הזווית','מציבים את ההספק הפעיל המלא.','Q_A=116.025\\cdot\\tan(\\cos^{-1}(0.88))',power),
cue(322.3,'tri','correct','תיקון לשמע · ההספק ההגבי של A','בהקלטה הוחלפו שתי ספרות. הערך המחושב הוא 62.624 קילו־ואר. גם הסכום בהמשך מבוסס עליו.','Q_A=62.62366\\ldots\\approx62.624\\ \\mathrm{kvar}',power),
cue(335.5,'table','typeB','עוברים למשרדים מסוג B','שמונה משרדים בהספק שמונה קילוואט כל אחד.','P_B=8\\cdot8\\cdot0.85=54.4\\ \\mathrm{kW}'),
cue(348.1,'table','double','אותו מספר, שתי עמודות שונות','במשרדים 0.85 הוא מקדם בו־זמניות. בלוח הציבורי 0.85 הוא מקדם ההספק.'),
cue(359,'sum','other','משלימים את שלוש הקבוצות','השלמה לחישוב · משתמשים במקדם ההספק המתאים לכל שורה.','Q_i=P_i\\cdot\\tan(\\cos^{-1}(\\mathrm{PF}_i))',power),
cue(367.9,'sum','ready','איך מחברים את המשולשים?','מסכמים הספקים מאותו סוג בכל עמודה בנפרד.','\\underline S_T=\\Sigma P+j\\Sigma Q',power),
cue(375.2,'sum','p','מחברים את הבסיסים','מחברים את שלושת ההספקים הפעילים בקילוואט.','\\Sigma P=116.025+54.4+30=200.425',power),
cue(380.9,'sum','q','מחברים את הגבהים','הסכום ההגבי מחושב לפני עיגול תוצאות הביניים.','\\Sigma Q\\approx62.624+32.279+18.592=113.495',power),
cue(389.4,'tri','total','המשולש של הקומה כולה','אחרי חיבור הרכיבים מוצאים את היתר לפי פיתגורס.',pyth,power),
cue(397.5,'tri','pyth','שורש על סכום שני הריבועים','שני הניצבים מתייחסים לאותו מצב עומס.','|S_T|\\approx\\sqrt{200.425^2+113.495^2}',power),
cue(402.3,'tri','s','גודל ההספק המדומה הכולל','את התוצאה בקילו־וולט־אמפר ממירים לוולט־אמפר בחישוב הזרם.','|S_T|\\approx230.33\\ \\mathrm{kVA}',power),
cue(405.5,'switch','unknown','מההספק לזרם הקו','במערכת מאוזנת משתמשים במתח השלוב.','|S_T|=\\sqrt3\\cdot U_L\\cdot I_b',power),
cue(413.6,'keys','numer','המונה · הספק בוולט־אמפר','ההכפלה באלף ממירה קילו־וולט־אמפר לוולט־אמפר.',current,power),
cue(419,'keys','denom','המכנה · שורש שלוש כפול המתח','שמים את המכנה כולו בסוגריים.','I_b=\\frac{230.328696\\cdot1000}{\\sqrt3\\cdot400}',power),
cue(427.1,'switch','load','זרם העבודה של הקומה','זהו זרם יעיל בעומס התכנוני. זרם הלם הוא גודל אחר.','I_b\\approx332.45\\ \\mathrm A'),
cue(435.2,'switch','pair','רשימת המפסקים הקבועים','בשאלה אין מפסק קבוע נוסף בין שתי המדרגות.'),
cue(444.2,'switch','pick','המפסק הראשון שמספיק','הזרם של 250 אמפר קטן מזרם העבודה. מועד הניתוק בעומס יתר תלוי באופיין המפסק.','250<332.45<400\\ \\mathrm A'),
cue(450.5,'switch','compare','מאיפה הגיעו 250 אמפר?','בחישוב ממוצע לפי שעות מתקבל זרם שקול של כ־239 אמפר. בזמן העבודה המשותפת נדרשים כ־332 אמפר.'),
cue(461.2,'switch','pick','א׳ · בוחרים חיבור של 400 אמפר','התקנות מגדירות את זרם העבודה הממושך. אומדן הבו־זמניות בתרגיל מבוסס על טבלת השאלה.','I_b\\le I_n\\le I^{\\prime}_z',reg),
cue(474.5,'bars','copper','ב׳ · עוברים לפסי הצבירה','מול הזרם המותר בפס בודקים את הדירוג של המפסק הקבוע.'),
cue(479.8,'bars','four','אפשרות 4 · פס ל־383 אמפר','הפס יכול לשאת את זרם העבודה. האם הוא מתאים גם למפסק?'),
cue(493.5,'bars','limit','בודקים מול המפסק שנבחר','383 אמפר נמוכים מדירוג המפסק הקבוע.','332.45<383<400\\ \\mathrm A'),
cue(507,'bars','five','אפשרות 5 · פס ל־482 אמפר','בשיטת התיאום בתרגיל זה הפס הראשון בטבלה שמספיק לדירוג המפסק.','332.45\\le400\\le482\\ \\mathrm A'),
cue(512.6,'section','size','מידות הפס שנבחר','רוחב ועובי במילימטרים נותנים שטח במילימטרים רבועים.','A=h\\cdot b=40\\cdot5=200\\ \\mathrm{mm^2}'),
cue(519,'heat','short','ג׳ · מה קורה בשלוש שניות של קצר?','נבדוק אם החתך שנבחר יכול לעמוד בחימום עד לניתוק.','',copper),
cue(532.9,'loop','whole','מה נמדד בלוח הראשי?','עכבת לולאת התקלה כוללת התנגדות והיגב. כל אחד נמדד במיליאוהם.','Z_{loop}=56+j12\\ \\mathrm{m\\Omega}'),
cue(543.5,'loop','return','הלוך וחזור בלולאה אחת','לקצר תלת־מופעי דרושה עכבה למופע. המדידה לבדה אינה קובעת אותה.'),
cue(551.5,'loop','split','הנחת חצי לולאה','במודל זה מניחים מסלולי הלוך וחזרה שווים ועכבת מקור זניחה. זאת הנחה של הפתרון.',zphase),
cue(566.5,'loop','phase','זרם קצר מרבי למופע','מקדם המתח 1.1 מוכפל במתח הנקוב. וולט חלקי מיליאוהם נותן קילו־אמפר.',faultI,fault),
cue(571.8,'loop','phase','עכבת מופע אחת במכנה','במחשבון מקיפים את המספר המרוכב בסוגריים ולוקחים את גודל התוצאה.','I_{k,\\max}=\\frac{1.1\\cdot400}{\\sqrt3\\cdot|28+j6|}',fault),
cue(577.3,'heat','ka','זרם הקצר לפי מודל חצי הלולאה','כעת נחזור לנוסחת החימום.','I_{k,\\max}\\approx8.87126\\ \\mathrm{kA}',fault),
cue(584.7,'heat','amp','ממירים קילו־אמפר לאמפר','בבדיקת חימום מציבים את זרם הקצר היעיל באמפר.','8.87126\\cdot1000=8871.26\\ \\mathrm A',copper),
cue(591.4,'heat','top','המונה · ריבוע הזרם כפול זמן','שלוש שניות הן משך הקצר שנקבע בשאלה.',heat,copper),
cue(603.2,'heat','coeff','המכנה · מקדם החימום בריבוע','לוקחים מהטבלה בשאלה את המקדם 176 לנחושת.','A_{min}=\\sqrt{\\frac{8871.26^2\\cdot3}{176^2}}',copper),
cue(617.5,'heat','result','חתך מינימלי לחימום בלבד','אפשרות 2, בשטח 100 ממ״ר, מספיקה לבדיקה זו. עדיין נדרשת עמידה בעומס הרציף.','A_{min}\\approx87.30\\ \\mathrm{mm^2}',copper),
cue(623.2,'heat','chosen','משווים לפס שנבחר','הפס בשטח 200 ממ״ר עובר את הבדיקה התרמית במודל זה.','40\\cdot5=200>87.30\\ \\mathrm{mm^2}'),
cue(632.5,'loop','alt','ומה אם הנתון הוא עכבת מופע?','חלופה מותנית · בודקים מה יתקבל אם כל הערך הנתון נועד לשימוש ישיר למופע.','I_{k,\\max}=\\frac{1.1\\cdot400}{\\sqrt3\\cdot |56+j12|}',fault),
cue(645.3,'heat','half','עכבה כפולה, זרם וחתך מינימלי בחצי','אפשרות 1, בשטח 60 ממ״ר, מספיקה לחימום בלבד בחלופה הזאת.','A_{min}=\\sqrt{\\frac{4435.63^2\\cdot3}{176^2}}\\approx43.65\\ \\mathrm{mm^2}',copper),
cue(651.4,'heat','both','בשתי החלופות נשארים עם אפשרות 5','דרישת ההעמסה הרציפה היא הקובעת בין שתי הבדיקות.'),
cue(659.5,'span','bend','ד׳ · כוחות מגנטיים בין הפסים','הכוח בזמן קצר עלול לכופף את הפס בין התומכים. העיוות מוגדל להמחשה.','',bending),
cue(678.1,'span','gap','איזה מרחק מחפשים?','מודדים לאורך אותו פס בין שני מבודדים.','',bending),
cue(684.3,'wave','peak','זרם הלם · השיא שמפעיל כוח','נחזור למודל חצי הלולאה ונשתמש בשיא הראשון לחישוב המכני.','',shock),
cue(690.2,'wave','ratio','יחס ההתנגדות להיגב','שני הרכיבים במיליאוהם. היחס ביניהם חסר יחידות.','R_k/X_k=28/6\\approx4.67',shock),
cue(696.3,'wave','k','מקדם הלם בקירוב','היחס מחוץ לתחום הטבלה. לפי מגמת העקומה מאמצים בקירוב מקדם של אחת.','K_{sh}\\approx1',shock),
cue(703.7,'wave','multiply','מזרם יעיל לזרם הלם','מניחים שאין תרומת מנועים נוספת. מציבים את הזרם בקילו־אמפר.',hit,shock),
cue(708.4,'wave','result','שיא של כ־12.55 קילו־אמפר','את השיא מציבים בריבוע בחישוב המכני.','I_{sh}\\approx\\sqrt2\\cdot8.87126\\cdot1\\approx12.546\\ \\mathrm{kA}',shock),
cue(715.5,'section','cm','התנגדות חתך הפס לכפיפה','ממירים את שתי המידות לסנטימטרים לפני חישוב מומנט ההתנגדות.','W=\\frac{b^2\\cdot h}{6}',bending),
cue(722.2,'section','vertical','בפס מאונך העובי עולה בריבוע','עובי חצי סנטימטר וגובה ארבעה סנטימטרים.','W=\\frac{0.5^2\\cdot4}{6}',bending),
cue(732.3,'section','w','מומנט התנגדות של החתך','היחידה כאן היא סנטימטר מעוקב.','W=\\frac16\\ \\mathrm{cm^3}',bending),
cue(735.7,'section','centers','חמישה סנטימטרים בין מרכזי הפסים','זהו המרחק לרוחב. עובי הפס עצמו חצי סנטימטר.','d=5\\ \\mathrm{cm}',bending),
cue(744.1,'span','gap','המרחק המרבי לאורך הפס','כל השבר נמצא מתחת לשורש.',dist,bending),
cue(749.1,'span','top','הצבת המידות במונה','המאמץ המותר, מומנט ההתנגדות ומרחק מרכזי הפסים נמצאים במונה.','\\ell_{max}=\\sqrt{\\frac{\\sigma_{max}\\cdot12\\cdot(1/6)\\cdot5\\cdot100}{1.76\\cdot I_{sh}^2}}',bending),
cue(755.6,'span','bottom','במכנה מציבים את השיא בריבוע','זרם ההלם נמדד בקילו־אמפר.','\\ell_{max}\\approx\\sqrt{\\frac{\\sigma_{max}\\cdot12\\cdot(1/6)\\cdot5\\cdot100}{1.76\\cdot12.546^2}}',bending),
cue(761.1,'span','unknown','המאמץ המותר חסר בשאלון','התוצאה תלויה במאמץ המותר ובהנחת חצי הלולאה.','\\ell_{max}\\approx1.90\\sqrt{\\sigma_{max}}\\ \\mathrm{cm}',bending),
cue(769,'span','assume','דוגמה בלבד · מניחים מאמץ מותר','זהו ערך להמחשה של שיטת החישוב.','\\sigma_{max}=2500\\ \\mathrm{kgf/cm^2}',bending),
cue(778.5,'span','sqrt','רק השורש של 2,500 הוא 50','דיוק לשמע · הגורם 1.90 מתקבל משורש יתר הגורמים. כופלים אותו ב־50 לקבלת המרחק.','\\ell_{max}\\approx1.90\\cdot\\sqrt{2500}=1.90\\cdot50',bending),
cue(784.7,'span','result','כ־95 ס״מ תחת ההנחות שנבחרו','מעבר לגבול הזה המאמץ המחושב יחרוג מהמותר בדוגמה. לקביעת המרחק בפועל נדרשות בדיקות נוספות.','\\ell_{max}\\approx95\\ \\mathrm{cm}',bending),
cue(800.7,'tri','before','ה׳ · שיפור מקדם ההספק','המטרה היא להגיע למקדם 0.94 מפגר בנקודת העבודה.','\\cos\\varphi_2=0.94',caps),
cue(812,'tri','hold','הבסיס נשאר קבוע','בעומס השיא עדיין נדרשים כ־200.425 קילוואט של הספק פעיל.','P=200.425\\ \\mathrm{kW}',caps),
cue(817.4,'tri','shrink','הקבלים מספקים חלק מההספק ההגבי','הניצב האנכי שהרשת מספקת מתקצר. כלפי הרשת העומס נשאר השראי.','',caps),
cue(823,'tri','comp','ההפרש בין הטנגנסים','מכפילים בהספק הפעיל את ההפרש בין הטנגנס הקיים לרצוי.',comp,caps),
cue(833.1,'keys','new','הזווית הרצויה','את הזווית הקיימת של כל הקומה מוצאים מהיחס בין שני הסכומים.','\\varphi_2=\\cos^{-1}(0.94)\\approx19.95^\\circ',caps),
cue(839,'tri','calc','פיצוי בשעת השיא','מציבים את זווית הקומה כולה ואת הזווית הרצויה.','Q_C=200.425\\left(\\frac{113.495}{200.425}-\\tan(\\cos^{-1}0.94)\\right)',caps),
cue(843.3,'tri','answer','הקבלים נדרשים לספק כ־40.75 קילו־ואר','אחרי הפיצוי נשארת דרישה של כ־72.745 קילו־ואר מהרשת.','Q_C\\approx40.75\\ \\mathrm{kvar}',caps),
cue(849,'hours','all','הרחבה לימודית – ממוצע יומי','בסעיף ה׳ חישבנו פיצוי בשיא בלי לשקלל שעות. כעת נשתמש בשעות לחישוב אנרגיה.'),
cue(856.3,'hours','energy','אנרגיה שווה להספק כפול זמן','בדוגמה מניחים שכל קבוצה צורכת הספק קבוע בשעות פעילותה.','E_P=\\sum_i P_it_i\\quad E_Q=\\sum_i Q_it_i'),
cue(865.4,'hours','avg','מחלקים את האנרגיה ב־24 שעות','הספק פעיל ממוצע והספק הגבי ממוצע מאפשרים לחשב פיצוי ממוצע.','\\overline P=\\frac{3461.25}{24}\\quad\\overline Q=\\frac{1960.79}{24}'),
cue(873.5,'hours','formula','אותה נוסחת פיצוי בנקודת העבודה הממוצעת','מוצאים את הזווית מהיחס בין ההספקים הממוצעים.','\\overline Q_C=\\overline P\\left(\\frac{\\overline Q}{\\overline P}-\\tan(\\cos^{-1}0.94)\\right)',caps),
cue(878.7,'hours','compare','ממוצע יומי מול שיא','29.36 קילו־ואר הוא הפיצוי הממוצע במודל זה. בשיא דרוש פיצוי גדול יותר.','\\overline Q_C\\approx29.36\\ \\mathrm{kvar}',caps),
cue(887.5,'hours','compare','לאיזו שאלה עונה הנתון?','בסעיף ה׳ כותבים 40.75 קילו־ואר בשיא. התוצאה 29.36 קילו־ואר מתייחסת לממוצע היומי בלבד.'),
cue(898.8,'switch','pick','עומס ממושך לבחירת החיבור','מפסק קבוע של 400 אמפר עבור זרם עבודה של כ־332.45 אמפר.'),
cue(903.4,'span','bend','זרם קצר לחימום ולכפיפה','מבחינים בין הזרם היעיל בבדיקת חימום לבין זרם ההלם בבדיקה המכנית.'),
cue(915.5,'next','move','מה יקרה אם נזיז את התקלה?','בחלק הבא נעקוב אחר העכבה מהשנאי עד כל אחד משלושה לוחות.','',source('לקראת התרגיל הבא','קיץ 2026 א׳ · שאלה 3')),
cue(931.2,'next','faults','אותו מפסק, זרמי קצר שונים','ככל שעכבת המסלול גדלה, זרם הקצר קטן באותו מתח.','I_{K3ph}=\\frac{U_n}{\\sqrt3\\cdot Z_K}',fault),
cue(945.2,'switch','pick','מקומת המשרדים אל שלושת הלוחות','סיימנו את בדיקות העומס, הקצר והפיצוי לקומת המשרדים.')
];

const ink='#153449',teal='#007568',blue='#245aa0',clay='#a74524',amber='#a9600b',pale='#e5eef5',ice='#f6f9fc',sea='#d8f3e9',rose='#ffeadc',muted='#536d7e',white='#fff';
const rect=(x,y,w,h,c=pale,r=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const text=(x,y,s,c=ink,f=28,w=700)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" direction="'+(/[א-ת]/.test(s)?'rtl':'ltr')+'" fill="'+c+'" font-size="'+f+'" font-weight="'+w+'">'+String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</text>';
const path=(d,c=ink,w=4,fill='none',attr='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+attr+'/>';
const line=(x,y,X,Y,c,w=4)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w);
const dash=(d,c,t,s=4)=>path(d,c,s,'none','stroke-dasharray="9 15" stroke-dashoffset="'+(-t*40%24)+'"');
const chip=(x,y,w,s,c=ink,bg=pale,size=26)=>rect(x-w/2,y-26,w,52,bg,14)+text(x,y+9,s,c,size);
const head=s=>text(360,43,s,ink,30);
const footer=(s,c=teal,bg=sea)=>chip(360,381,644,s,c,bg,27);
const grow=(t,d=1.3)=>1-(1-Math.min(1,t/d))**3;
const blend=(a,b,t)=>a+(b-a)*grow(t);
const randomUnit=t=>0.5+0.5*Math.sin(t*2.4);
const row=(x,y,w,h,c,t)=>rect(x,y,w,h,pale,8)+rect(x,y,w*grow(t),h,c,8);
function draw(k,p,t) {
 const g=grow(t), pulse=randomUnit(t);
 let out='';
 if(k==='grid'){
  const varied=p==='varied',loads=p==='loads';
  out=head(varied?'כמה משרדים פעילים בו־זמנית?':loads?'מה נמצא מאחורי המפסק?':'הזנה אחת לשלוש קבוצות');
  out+=rect(53,68,614,264,pale,19)+rect(74,86,572,143,white);
  const xs=[163,357,550], names=['A','B','ציבורי'];
  xs.forEach((x,i)=>{
   out+=rect(x-78,97,156,94,ice,8);
   for(let m=0;m<6;m++){
    const a=varied?Math.sin(m*2+i*5+t*.75)>.05:m%2===i%2;
    out+=rect(x-62+(m%3)*44,108+Math.floor(m/3)*36,35,29,a?'#ffd079':'#a6b9c7',3);
   }
   out+=text(x,220,loads?['תאורה','מחשבים','מיזוג'][i]:names[i],ink,26);
   const d='M360 316V270H'+x+'V235';out+=path(d,blue,8)+dash(d,white,t,4)+dot(x,235,6,blue);
  });
  out+=rect(334,285,52,38,ink,6)+rect(345,293,30,20,sea,2);
  return out+footer(varied?'הקבוצה מחושבת לפי מקדם שנתון בשאלה':loads?'הספק פעיל · קילוואט':'לוח ראשי בקומת משרדים');
 }
 if(k==='switch'){
  const pair=['pair','first','unknown'].includes(p),comp=p==='compare',pick=p==='pick',show=p!=='unknown';
  out=head(comp?'שתי שיטות לאומדן העומס':'בחירה מתוך מדרגות הזרם בשאלה');
  for(let j=0;j<2;j++){
   let x=195+330*j,winner=pick&&j===1, hidden=(p==='first'&&j===1)||!show;
   out+=rect(x-150,69,300,245,winner?sea:ice);
   out+=line(x,75,x,278,muted,9)+rect(x-69,91,138,149,'#d5dee6',10)+rect(x-54,104,108,120,white,7)+rect(x-36,121,72,84,ink,8);
   out+=rect(x-43, (winner?172-44*g:165),86,27,winner?teal:muted,5);
   if(winner) out+=dash('M'+x+' 76V90 M'+x+' 240V254',teal,t,5);
   out+=chip(x,273,210,hidden?'?':j?'400 A':'250 A',winner?white:ink,winner?teal:pale,31);
   if(comp)out+=text(x,344,j?'עבודה · 332 אמפר':'ממוצע · 239 אמפר',j?teal:clay,25);
  }
  const x=70+580*332.45/500;
  return out+(comp?footer('העומס הממושך קובע את גודל החיבור'):pair?footer(show?'איזה מפסק מתאים לעומס?':'זרם העבודה באמפר'):line(70,373,650,373,pale,18)+line(70,373,70+(x-70)*g,373,teal,18)+[250,400].map(n=>line(70+580*n/500,351,70+580*n/500,392,ink,3)).join('')+text(360,420,'Ib ≈ 332.45 A',teal,26));
 }
 if(k==='day'){
  const phase=['blank','work','on','off','energy','mean','noon','peak'].indexOf(p),x=phase>5?407:null;
  out=head('משרד אחד לאורך יממה · דוגמה')+text(61,74,'kW',muted,24);
  out+=path('M80 93V295H644',ink,4);
  if(phase>=1) out+=rect(220,98,280,194,sea,0)+text(360,135,'שעות הפעילות',teal,24);
  if(phase>=2)out+=path('M81 290H220V105H'+(220+280*(phase===2?g:1)),teal,7)+text(49,114,'8',teal)+text(360,177,'8 kW',teal,32);
  if(phase>=3)out+=path('M500 105V290H640',teal,7);
  if(phase>=5)out+=dash('M80 198H640',clay,t*.25,4)+text(49,207,'4',clay)+text(568,181,'4 kW',clay,25);
  for(let i=0;i<5;i++)out+=text(80+140*i,333,String(i*6).padStart(2,'0'),ink,24);
  if(x!==null)out+=line(x,213,x,295,blue,3)+dot(x,105,7+pulse*3,blue)+text(462,267,'14:00',blue,24);
  return out+footer(['הדגמה · פתיחה בשש וסגירה בשש בערב','12 שעות פעילות ביממה','בזמן העבודה · 8 קילוואט','בשאר היממה · 0 קילוואט','96 קוט״ש ביממה','ממוצע יממתי · 4 קילוואט','בשעה 14:00 · שמונה קילוואט','העומס בזמן העבודה כפול מהממוצע'][phase]);
 }
 if(k==='table'||k==='sum'){
  const sum=k==='sum', widths=sum?[156,212,286]:[140,86,126,130,159],cols=sum?['קבוצה','P  [kW]','Q  [kvar]']:['קבוצה','כמות','kW','בו־זמניות','cos φ'];
  let rows=sum?[['A','116.025','62.624'],['B','54.4','32.279'],['ציבורי','30','18.592']]:[['A','13','10.5','0.85','0.88'],['B','8','8','0.85','0.86'],['ציבורי','1','30','1','0.85']];
  let x=sum?33:39;
  out=head(sum?'הספק פעיל והספק הגבי':'נתוני הקומה · טבלת השאלה');
  cols.forEach((s,i)=>{
   const w=widths[i];
   out+=rect(x,66,w-3,53,ink,7)+text(x+w/2,101,s,white,24);
   rows.forEach((r,j)=>{
    const on=sum?(p==='p'?i===1:p==='q'?i===2:p==='other'?j>0:false):p==='double'?((i===3&&j<2)||(i===4&&j===2)):p==='typeB'?j===1:p==='sim'?i===3&&j<2:p==='pf'?j===0&&i===4:p==='typeA'||p==='installed'?j===0&&i<3:p!=='intro'&&j===0&&i>=1&&i<4;
    const y=124+j*69,accent=(i===widths.length-1)?blue:teal;
    out+=rect(x,y,w-3,65,on?(accent===blue?'#dceafc':sea):ice,7)+text(x+w/2,y+42,r[i],on?accent:ink,27);
    if(on)out+=rect(x+7,y+56,(w-17)*g,5,accent,2);
   });
   x+=w;
  });
  return out+footer(sum?({ready:'S = P + jQ',p:'ΣP = 200.425 kW',q:'ΣQ ≈ 113.495 kvar',other:'Q = P · tan φ'})[p]:({intro:'כל שורה מייצגת קבוצת עומסים',typeA:'13 × 10.5 kW',installed:'136.5 kW',sim:'k = 0.85',multiplication:'13 × 10.5 × 0.85',active:'P = 116.025 kW',pf:'cos φ = 0.88',typeB:'8 × 8 × 0.85',double:'שתי עמודות · שני תפקידים'})[p]);
 }
 if(k==='tri'){
  const office=['outline','base','height','hyp','angle','tan','correct'].includes(p);
  const after=['shrink','comp','calc','answer'].includes(p),old=office?62.62366:113.495,active=office?116.025:200.425;
  const Q=after?blend(old,72.745,p==='shrink'?t:3):old;
  const a=100,b=300,dx=375,dy=dx*Q/active,top=b-dy,x=a+dx;
  const s=['hyp','s'].includes(p),cor=p==='correct';
  let lab=office?'משרדים מסוג A':'כל הקומה';
  out=head(lab+' · משולש ההספקים');
  out+=path('M100 300H475V'+(b-dx*old/active)+'Z',pale,3,ice);
  if(after)out+=path('M100 300H475V'+top+'Z','none',0,sea)+line(x,b-dx*old/active,x,top,clay,10)+text(572,112,'Qc',clay,29);
  out+=line(a,b,x,b,teal,8)+text(292,335,office?'P = 116.025 kW':'P = 200.425 kW',teal,27);
  if(p!=='base')out+=line(x,b,x,p==='height'?blend(b,top,t):top,blue,8)+text(580,214,cor?'62.624 kvar':(p==='answer'?'72.745 kvar':'Q'),blue,26);
  if(p!=='base'&&p!=='height'){
   out+=line(a,b,p==='hyp'?blend(a,x,t):x,p==='hyp'?blend(b,top,t):top,ink,6);
   out+=text(216,153,p==='s'?'230.33 kVA':'S',ink,29);
   const angle=Math.atan2(dy,dx);
   out+=path('M181 300A81 81 0 0 0 '+(a+81*Math.cos(angle))+' '+(b-81*Math.sin(angle)),amber,5)+text(210,286,'φ',amber,25);
   if(s||after||p==='angle'||p==='tan')out+=dot(a+dx*((t/3)%1),b-dy*((t/3)%1),8,amber);
  }
  return out+footer(({outline:'cos φ = P / |S|',base:'הבסיס · הספק פעיל',height:'הגובה · הספק הגבי',hyp:'היתר · הספק מדומה',angle:'cos φ = 0.88',tan:'tan φ = Q / P',correct:'תיקון לשמע · 62.624 קילו־ואר',total:'שני ניצבים · סכום לכל רכיב',pyth:'|S| = √(P² + Q²)',s:'|S| ≈ 230.33 kVA',before:'יעד · 0.94 מפגר',hold:'ההספק הפעיל נשמר',shrink:'ההספק ההגבי שמספקת הרשת קטן',comp:'Qc = P · (tan φ₁ − tan φ₂)',calc:'113.495 − 72.745',answer:'Qc ≈ 40.75 kvar'})[p],cor?clay:teal,cor?rose:sea);
 }
 if(k==='keys'){
  const seq={cos:['SHIFT','COS','0.88',')','='],angle:['SHIFT','COS','0.88',')','='],tan:['P','×','tan','φ','='],numer:['S','×','1000'],denom:['÷','(','√3','×','400',')'],new:['SHIFT','COS','0.94',')','=']}[p];
  const step=Math.min(seq.length-1,Math.floor(t*1.75)),w=570/seq.length;
  out=head('פעולות במחשבון')+rect(40,66,640,275,ink,24)+rect(69,96,582,105,sea)+text(127,128,'DEG',teal,23);
  out+=text(360,178,({cos:'cos⁻¹(0.88)',angle:'28.3576…°',tan:'116.025 × tan(φ)',numer:'230.328696 × 1000',denom:'÷ (√3 × 400)',new:'cos⁻¹(0.94)'})[p],ink,34);
  seq.forEach((s,i)=>out+=rect(79+i*w,237,w-9,69,step===i?'#ffcd87':white,10)+text(76+w*(i+.5),282,s,ink,26));
  return out+footer(p==='new'?'φ₂ ≈ 19.95°':'שומרים את הערכים המלאים לחישוב הבא');
 }
 if(k==='bars'){
  out=head('טבלת הנחושת · זרם מותר לפאזה');
  const w=n=>n*1.06,visible=p==='five',limit=p==='limit'||visible;
  if(p==='copper'){
   for(let j=0;j<3;j++)out+=rect(88,90+j*85,548,42,'#c67b46',4)+dash('M95 '+(110+j*85)+'H625',white,t,6);
   return out+footer('פס נחושת לכל מופע');
  }
  out+=text(192,108,'30 × 5 mm',ink,26)+text(483,108,'אפשרות 4',ink,26)+row(70,122,w(383),49,limit?clay:blue,t)+text(70+w(383)/2,157,'383 A',white,28);
  if(visible)out+=text(192,240,'40 × 5 mm',ink,26)+text(483,240,'אפשרות 5',ink,26)+row(70,253,w(482),49,teal,t)+text(70+w(482)/2,288,'482 A',white,28);
  if(limit)out+=path('M494 114V191M494 246V315',ink,4)+text(494,341,'400 A',ink,24);
  return out+footer(visible?'482 > 400 A':limit?'383 < 400 A':'383 > 332.45 A',limit&&!visible?clay:teal,limit&&!visible?rose:sea);
 }
 if(k==='section'){
  const mm=p==='size',many=p==='centers';
  out=head('פס מאונך · מבט מהקצה');
  const x=many?110:334;
  for(let j=0;j<(many?3:1);j++)out+=rect(x+j*230,115,28,224,'#bc6a34',3)+rect(x+5+j*230,119,5,214,'#f1b588',2);
  if(many){
   out+=line(124,92,124+230*g,92,blue,4)+line(124,80,124,166,blue,3)+line(354,80,354,166,blue,3)+text(239,78,'d = 5 cm',blue,26);
   return out+footer('מרכז למרכז · לרוחב מערך הפסים');
  }
  out+=line(x,103,x+28*g,103,blue,5)+text(x+14,86,mm?'b = 5 mm':'b = 0.5 cm',blue)+line(397,115,397,115+224*g,teal,4)+text(511,235,mm?'h = 40 mm':'h = 4 cm',teal);
  return out+footer(mm?'A = 40 × 5 = 200 mm²':p==='w'?'W = 1 / 6 cm³':'W = b² · h / 6');
 }
 if(k==='loop'){
  const phase=['split','phase'].includes(p),alt=p==='alt';
  out=head(phase?'מודל חצי לולאה · הנחה בלבד':alt?'חלופה · כל העכבה למופע':'לולאת התקלה · שרטוט עקרוני');
  out+=rect(40,86,108,217,pale,15)+text(94,201,'מקור',ink,25);
  out+=path('M148 120H598V269H148',phase?pale:muted,10);
  out+=dash('M148 120H598V269H148',phase?teal:blue,t,5);
  out+=path('M605 150L570 204H594L580 239L631 182H606Z',clay,3,'#f3b852');
  out+=text(358,100,phase?'28 + j6 mΩ':alt?'56 + j12 mΩ':'הלוך',teal,26)+text(354,310,phase?'28 + j6 mΩ':alt?'העכבה נתונה למופע בהנחה זו':'חזרה',muted,25);
  out+=chip(354,195,335,phase?'Z₁ = Z₂':alt?'Z = 56 + j12 mΩ':'56 + j12 mΩ',ink,white,29);
  return out+footer(phase?'הנחה · מקור זניח ומסלולים שווים':alt?'זרם מרבי · 4.436 קילו־אמפר':'מדידת הלולאה כוללת הלוך וחזרה');
 }
 if(k==='heat'){
  const comparison=['result','chosen','half','both'].includes(p);
  if(comparison){
   const half=p==='half',both=p==='both';
   out=head('השוואת שטחי חתך · ממ״ר');
   let amounts=[87.30,43.65,200],labs=['חצי לולאה','עכבה מלאה','אפשרות 5'];
   for(let i=0;i<3;i++){
    if((i===0&&half)||(i===1&&!half&&!both)||(i===2&&p==='result'))continue;
    const y=87+90*i,c=i===2?teal:blue;
    out+=text(110,y+26,labs[i],ink,25)+row(212,y,335*amounts[i]/200,36,c,t)+text(612,y+29,amounts[i].toFixed(i===2?0:2),c,27);
   }
   return out+footer(p==='result'?'87.30 < 100 mm²':half?'43.65 < 60 mm²':'200 mm²');
  }
  out=head('חימום עד לניתוק הקצר')+rect(64,129,592,88,'#b66e3b')+rect(64,129,592*Math.min(1,t/3),88,'#e55926')+rect(72,140,572,12,'#f1bf84',5);
  if(t<3)out+=dash('M84 182H640',white,t*2,8);
  out+=line(104,289,616,289,pale,11)+line(104,289,104+512*Math.min(1,t/3),289,teal,11);
  for(let n=0;n<=3;n++)out+=text(104+512*n/3,332,n+' s',muted,24);
  return out+footer(({short:'זמן הקצר בשאלה · שלוש שניות',ka:'8.87126 kA',amp:'8871.26 A',top:'I² × t',coeff:'k = 176'})[p]);
 }
 if(k==='span'){
  const bend=p==='bend', left=102,right=618;
  out=head('מבט לאורך פס יחיד');
  const cy=226+(bend?70*pulse:0);
  out+=path('M44 226H102 Q360 '+cy+' 618 226H676','#b4632b',32)+path('M44 220H102 Q360 '+(cy-6)+' 618 220H676','#efad75',6);
  [left,right].forEach(x=>{out+=rect(x-23,182,46,135,blue,9)+rect(x-41,302,82,23,ink,5)+dot(x,220,13,white)+dot(x,220,5,muted);});
  out+=path('M102 168V112M618 168V112',ink,3)+line(left,129,left+516*g,129,teal,4)+dot(left,129,6,teal)+dot(left+516*g,129,6,teal);
  out+=text(360,106,p==='result'?'ℓ ≈ 95 cm':'ℓ',teal,32);
  if(bend)for(let x=250;x<=470;x+=110)out+=path('M'+x+' 157v'+(28+17*pulse)+'m-8 -9l8 9l8 -9',clay,5);
  return out+footer(({bend:'העיוות מוגדל להמחשה',gap:'מרחק בין מבודדים',top:'W = 1 / 6 cm³   ·   d = 5 cm',bottom:'1.76 × (12.546)²',unknown:'המאמץ המותר חסר בשאלה',assume:'σₘₐₓ = 2500 kgf/cm²',sqrt:'√2500 = 50',result:'תוצאה מותנית בהנחות הדוגמה'})[p]);
 }
 if(k==='wave'){
  const ratio=p==='ratio'||p==='k';
  out=head(ratio?'מהעכבה למקדם ההלם':'מהזרם היעיל לזרם ההלם');
  if(ratio){
   out+=path('M100 123V289H604',muted,4)+line(100,289,554,289,teal,8)+line(554,289,554,192,blue,8)+line(100,289,100+454*g,289-97*g,ink,5)+text(330,330,'R = 28 mΩ',teal)+text(557,164,'X = 6 mΩ',blue);
   return out+footer(p==='k'?'Ksh ≈ 1':'R / X = 28 / 6');
  }
  const pts=Array.from({length:201},(_,i)=>[62+i*3,211-109*Math.sin(i*Math.PI/50)]),n=Math.min(200,Math.floor(200*grow(t,2.5)));
  out+=line(57,211,675,211,muted,3)+line(62,70,62,335,muted,3)+path('M'+pts.slice(0,n+1).map(a=>a.join(' ')).join(' L'),teal,5)+dot(...pts[n],7,teal);
  out+=line(137,102,417,102,clay,3)+dot(137,102,7+3*pulse,clay)+text(521,109,p==='result'?'12.55 kA':'שיא הזרם',clay,27);
  out+=text(499,184,'ציר הזמן',muted,24);
  return out+footer('צורת הגל בקירוב למקדם הלם של אחת');
 }
 if(k==='hours'){
  const compare=p==='compare';
  out=rect(12,6,696,72,rose,12)
     +text(360,36,'הרחבה לימודית – ממוצע יומי',clay,29)
     +text(360,67,'הממוצע אינו התשובה לסעיף ה׳',ink,26);
  const values=compare?[40.75,29.36]:[18,12,24],labels=compare?['תשובה בשיא','ממוצע יומי']:['A','B','ציבורי'];
  values.forEach((v,i)=>{
   const y=89+i*86,w=(compare?390/40.75:390/24)*v;
   out+=text(102,y+30,labels[i],ink,compare?24:27)+row(192,y,w,42,i===1?blue:teal,t)+text(640,y+30,v+(compare?'':' h'),ink,27);
  });
  return out+footer(({all:'כל קבוצה לפי שעות הפעילות שלה',energy:'E = P × t',avg:'24 h',formula:'Qc = P · (tan φ₁ − tan φ₂)',compare:'תשובה לסעיף ה׳ · 40.75 קילו־ואר בשיא'})[p]);
 }
 if(k==='next'){
  const active=Math.min(2,Math.floor(t/3)),x=115+245*active;
  out=head('תצוגה מקדימה · קצר בשלושה לוחות')+line(40,204,608,204,pale,12)+line(40,204,x,204,teal,10)+dash('M40 204H'+x,white,t,4);
  for(let i=0;i<3;i++)out+=rect(104+i*245,120,22,168,i<=active?ink:muted,6)+text(115+i*245,99,'ABC'[i],ink,32);
  out+=path('M'+(x+6)+' 157l-31 55h22l-12 38l41 -61h-23z',clay,4,'#ffce65');
  return out+footer('נבדוק כל מפסק לפי מיקום התקלה');
 }
 throw new Error('Unexpected office drawing '+k);
}
export function extra(kind,phase,t){
 return '<g font-family="Arial, sans-serif" stroke-linecap="round" stroke-linejoin="round" direction="ltr">'+rect(0,0,720,430,white,18)+draw(kind.slice(2),phase,t)+'</g>';
}

export const markPaper=trackPaper(paper.id,cues);
