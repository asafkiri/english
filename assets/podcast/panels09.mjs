import {busbarPapers, trackPaper} from './busbar-paper.mjs';
const paper=busbarPapers['2026-summer-a-3'];
// Power systems 09 • part 3. Seconds relative to the beginning of the supplied recording.
// All animation is a pure function of the active cue and elapsed media time.
const raw = String.raw;
const exam = {topic:'קיץ 2026 מועד א׳',detail:'שאלון 90624 · שאלה 3 · עמ׳ 4'};
const src = (page,detail) => ({page,detail,topic:'שאלה 3'});
const fault = src(11,'זרם קצר תלת־מופעי וזרם קצר מרבי');
const cable = src(13,'היגב ועכבת קו הולכה · נתוני הכבל בשאלון בדף 4');
const wire = src(8,'התנגדות מוליך בחתך אחיד · נתוני הכבל בשאלון בדף 4');
const series = src(8,'עכבה מצטברת · חיבור קטעי המסלול בטור');
const parallel = {topic:'חיבור במקביל',detail:'פיתוח לשני כבלים זהים לפי איור 3 בשאלון'};
const pulse = src(13,'זרם הלם וטבלת מקדם ההלם');
const mech = src(14,'כוח ומאמץ כפיפה בפסי צבירה');
const reg = {topic:'תקנות העמסה והגנה',detail:'תקנה 9(ב) · עמ׳ דפוס 375 · אין בשאלה נתונים להוכחת הגנת גיבוי'};
const nominal = raw`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`;
const maximum = raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
export const cues = [];
const add = (at,draw,title,caption,tex=null,ref=exam) => {
  const [kind,phase] = draw.split('.');
  cues.push([at,'p9'+kind,phase,title,caption,tex,{...ref,paper}]);
};

add(0,'cab.closed','מה קורה בתוך ארון חשמל?','בתוך המארז נמצאים פסי נחושת שמחלקים את הזרם למעגלים.');
add(9.5,'cab.open','פסים ותמיכות','התומכים המבודדים מקבעים את הפסים במקומם.');
add(18.4,'cab.short','רגע הקצר','הזרם מזנק. נעקוב אחרי ההשפעה שלו על המתכת.');
add(26,'cab.mag','שדה מגנטי סביב כל פס','בשעת קצר פועלים בין הפסים כוחות גדולים. התנועה כאן מואטת.');
add(35.5,'cab.bend','האם הפס יעמוד בכפיפה?','התומכים נשארים במקומם. העיוות בין התמיכות מוגדל להמחשה.');
add(50.1,'line.all','קיץ 2026 מועד א׳ · שאלה 3','מהשנאי עד פסי הצבירה בלוח האחרון. נבדוק זרם קצר, כושר הפסקה וכפיפה.');
add(73.9,'line.find','איפה הקצר חמור יותר?','ברשת שבשאלה, תקלה קרובה למקור עלולה ליצור זרם גדול מתקלה רחוקה.');
add(82.8,'line.all','עוקבים אחרי ההזנה','זהו שרטוט עקרוני של מסלול הזנה אחד ובו שלושה לוחות.');
add(89.2,'line.source','מוצא השנאי','נקודת המוצא לחישוב היא הדקי השנאי במתח של 400 וולט.');
add(93,'line.a','לוח A צמוד לשנאי','אין נתון לעכבה נוספת בין השנאי ללוח. בחישוב מניחים שעכבת החיבור זניחה.');
add(100.1,'line.ab','שני כבלים במקביל','כל כבל מגיע מלוח A ללוח B. אורכו של כל אחד מהם 70 מטרים.');
add(107,'line.bc','ממשיכים בכבל יחיד','מכאן עוברים עוד 30 מטרים עד לוח C.');
add(116.9,'line.z','מה מגביל את הזרם?','כל קטע מוסיף עכבה עד לנקודת הקצר. בסעיף א׳ התקלה בפסי לוח C.');
add(128.1,'line.rated','לכל מפסק כושר הפסקה משלו','מחפשים בנתוני השאלה מהו זרם הקצר שהמפסק מסוגל להפסיק.');
add(134.1,'line.limit','כושר ההפסקה הנתון','25 קילו־אמפר הוא דירוג של המפסק. את זרם הקצר הצפוי מחשבים בנפרד.');
add(136.6,'line.c','קצר בקצה המסלול','כדי להגיע לתקלה בלוח C הזרם עובר בכל קטעי ההזנה.');
add(143.1,'line.estimate','בערך 12 קילו־אמפר','הערכת פתיחה לקצר בפסי C. עוד מעט נחשב אותה מתוך העכבות.');
add(148.8,'line.find','האם הנתון מספיק לכל הלוחות?','לכל מפסק נבדוק קצר מקומי, מיד במורד המפסק.');
add(161.7,'line.find','מיקום התקלה משנה את המסלול','כשהתקלה עוברת ללוח קרוב יותר למקור, חלק מהכבלים יוצאים ממסלול הקצר.');
add(175.5,'line.z','מפרקים את הרשת לשלושה רכיבים','מחברים את עכבת המקור ואת העכבות השקולות של שני הקטעים.');
add(182.4,'vec.z','עכבה בזרם חילופין','העכבה משלבת התנגדות והיגב. אורך החץ מייצג את גודל העכבה.',raw`Z_l=R_l+jX_l`,cable);
add(197,'vec.r','הרכיב הממשי','כאשר נתונה התנגדות לקילומטר מכפילים באורך בקילומטרים. בשאלה נתונה התנגדות סגולית ולכן נשתמש בעמ׳ 8.',raw`R_l=r_0\cdot l`,cable);
add(206,'vec.x','הרכיב המדומה','בכבל השראי ההיגב חיובי. מציגים אותו על הציר האנכי.',raw`X_l=x_0\cdot l`,cable);
add(211,'cab.field','הזרם משתנה והשדה משתנה','השפעת ההשראות מתבטאת בהיגב. הטבעות ממחישות את השדה בחתך הכבל.',null,cable);
add(223,'vec.z','שומרים על שני הרכיבים','במחשבון משתמשים באות i ובנוסחאות החשמל באות j לאותה יחידה מדומה.',raw`Z_l=R_l+jX_l`,cable);
add(228.1,'line.a','איך משחזרים את עכבת המקור?','נתון זרם קצר תלת־מופעי במתח נקוב. נשתמש בו כדי למצוא את העכבה.');
add(236.6,'vec.i','זרם נתון בהדקי השנאי','המתח הפאזי הוא ייחוס הזווית. הזרם מפגר אחריו ב־85 מעלות.',raw`I_{kA}=27.3\angle(-85^\circ)\ \mathrm{kA}`);
add(244,'vec.i','מתח שלוב וזרם קו','בשורה של קצר תלת־מופעי, שורש שלוש נמצא במכנה.',nominal,fault);
add(247.9,'vec.i','מבודדים את עכבת המקור','כופלים בשורש שלוש ובעכבה. מחלקים בשורש שלוש ובזרם הנתון.',raw`\begin{gathered}I_{K3ph}\cdot\sqrt3\cdot Z_K=U_n\\Z_K=\frac{U_n}{\sqrt3\cdot I_{K3ph}}\end{gathered}`,fault);
add(254.4,'vec.i','מחלקים במספר מרוכב','במכנה מציבים גם את הגודל וגם את הזווית של הזרם.',raw`Z_A=\frac{400\angle 0^\circ}{\sqrt3\cdot(27.3\angle(-85^\circ))}`,fault);
add(259.5,'vec.i','בשלב הזה משתמשים ב־400 וולט','זרם המקור חושב במתח נקוב. הכנסת מקדם 1.1 כאן תשנה בטעות את עכבת המקור.',raw`\frac{\mathrm V}{\mathrm{kA}}=\mathrm{m\Omega}`,fault);
add(269.5,'vec.subtract','בחילוק מחסרים זוויות','מתח הייחוס בזווית אפס. מחסרים ממנו את הזווית השלילית של הזרם.',raw`\angle Z_A=\angle U-\angle I`,fault);
add(280,'vec.angle','מינוס של זווית שלילית','העכבה מצביעה כלפי מעלה במישור המרוכב.',raw`0^\circ-(-85^\circ)=+85^\circ`,fault);
add(289.6,'vec.source','ההיגב גדול מההתנגדות','החץ קרוב לציר האנכי. נשמור את שני הרכיבים לחיבור עם הכבלים.',raw`Z_A\approx8.459345\angle85^\circ\,\mathrm{m}\Omega`,fault);
add(303.2,'vec.source','מעבר לצורה מלבנית','מכפילים את הגודל בקוסינוס לזיהוי הרכיב הממשי ובסינוס לזיהוי הרכיב המדומה.',raw`\begin{gathered}R_A=|Z_A|\cdot\cos85^\circ\\X_A=|Z_A|\cdot\sin85^\circ\end{gathered}`,fault);
add(307.8,'vec.value','שומרים את עכבת המקור','כל הערכים יישמרו במיליאוהם.',raw`Z_A\approx(0.737280+j8.427154)\,\mathrm{m}\Omega`,fault);
add(315.3,'line.ab','הקטע הראשון בדרך ללוח B','בקטע הזה יש שני כבלים זהים באורך 70 מטרים כל אחד.');
add(323,'core.all','מה פירוש ארבע כפול מאה ועשרים?','בכל כבל ארבעה גידים. שטח חתך של גיד אחד הוא 120 מילימטרים רבועים.');
add(329.9,'core.ask','האם מחלקים בשמונה?','חפשו בכל כבל את הגיד השייך לאותו מופע.');
add(338.9,'core.one','עוקבים אחרי מופע אחד','נבחר לדוגמה את המופע הראשון. בכל כבל רק גיד אחד שייך למופע הזה.');
add(348.5,'core.two','שני נתיבים לאותו מופע','עכבות הכבלים שוות. בחיבור במקביל מחברים את הערכים ההופכיים של העכבות.',raw`\frac{1}{Z_{AB}}=\frac{1}{Z_1}+\frac{1}{Z_2}`,parallel);
add(355,'core.half','העכבה השקולה היא מחצית','שני המחוברים זהים. הופכים את שני האגפים ומקבלים מחצית מעכבת כבל אחד.',raw`\begin{gathered}\frac{1}{Z_{AB}}=\frac{2}{Z_1}\\Z_{AB}=\frac{Z_1}{2}\end{gathered}`,parallel);
add(359.9,'core.single','קודם מחשבים כבל יחיד','מתחילים בגיד אחד. בסכום האורכים יש קטע אחד. לנחושת מציבים את הערך שנתון בשאלה.',raw`\begin{gathered}R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i\\\sum l_i=70\,\mathrm m\end{gathered}`,wire);
add(365.5,'core.single','אורך במטרים ושטח בממ״ר','מציבים עבור גיד אחד ומקבלים אוהם. למעבר למיליאוהם כופלים באלף.',raw`\begin{gathered}R_1=\frac{1/58}{120}\cdot70\\R_1\approx0.010057471\,\Omega\end{gathered}`,wire);
add(374.8,'core.single','דיוק לשמע · התנגדות של גיד אחד','הערך נמוך מעט מ־10.06 מיליאוהם. בחלוקה נשתמש בערך המלא.',raw`R_1\approx10.057471\,\mathrm{m}\Omega`,wire);
add(377.7,'core.half','מוסיפים את המסלול השני','ההתנגדות היא החלק הממשי של העכבה. גם אותו מחלקים בשניים.',raw`R_{AB}=\frac{R_1}{2}`,parallel);
add(380.9,'core.half','התנגדות הקטע הראשון','התוצאה במיליאוהם, לכל מופע.',raw`R_{AB}\approx\frac{10.057471}{2}\approx5.028736\,\mathrm{m}\Omega`,parallel);
add(384.3,'core.half','גם ההיגב נחצה','70 מטרים הם 0.070 ק״מ. בכבל יחיד מתקבלים 5.6 מיליאוהם. בחיבור המקביל ההיגב קטן למחצית.',raw`\begin{gathered}X_l=x_0\cdot l\\X_1=0.08\cdot0.070=0.0056\,\Omega\end{gathered}`,cable);
add(387.7,'line.abz','שומרים את העכבה השקולה','מציבים את ההתנגדות ואת ההיגב של גיד אחד במיליאוהם. מחלקים את כל העכבה בשניים פעם אחת.',raw`\begin{gathered}Z_{AB}\approx\frac{10.057471+j5.600}{2}\\Z_{AB}\approx(5.028736+j2.800)\,\mathrm{m}\Omega\end{gathered}`,cable);
add(391.5,'line.bc','הקטע האחרון עד C','מכאן והלאה לכל מופע מסלול אחד.');
add(397.3,'core.narrow','כבל אחד באורך 30 מטרים','בסכום האורכים יש קטע אחד של 30 מטרים. שטח החתך הוא 50 ממ״ר.',raw`\begin{gathered}R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i\\R_{BC}=\frac{1/58}{50}\cdot30\end{gathered}`,wire);
add(409.6,'core.table','קצר יותר ומתנגד יותר','ההתנגדות גדולה מעט מפי שניים מזו של הקטע הקודם.',raw`\begin{gathered}R_{BC}\approx0.010344828\,\Omega\\R_{BC}\approx10.344828\,\mathrm{m}\Omega\end{gathered}`,wire);
add(419.3,'core.narrow','משווים את שטח הנחושת למופע','שני גידים של 120 ממ״ר במקביל לעומת גיד אחד של 50 ממ״ר.',raw`A_{AB}=2\cdot120=240\,\mathrm{mm}^2,\quad A_{BC}=50\,\mathrm{mm}^2`,exam);
add(431.9,'core.table','משלימים גם את ההיגב של הקטע האחרון','30 מטרים הם 0.030 ק״מ. ההיגב הוא 2.4 מיליאוהם. יש כבל אחד ולכן שומרים את התוצאה במלואה.',raw`\begin{gathered}X_l=x_0\cdot l\\X_{BC}=0.08\cdot0.030=0.0024\,\Omega\end{gathered}`,cable);
add(438.2,'sum.parts','ממשי עם ממשי ומדומה עם מדומה','עד B מתקבלים 5.766 ועוד j כפול 11.227 מיליאוהם בקירוב. ל־C נוסיף רק את BC. לכל ציר קנה מידה משלו.',raw`\begin{gathered}Z_{\Sigma}=R_{\Sigma}+jX_{\Sigma}\\Z_B=Z_A+Z_{AB}\end{gathered}`,series);
add(445.6,'sum.r','סכום ההתנגדויות','לעכבה עד B מוסיפים את עכבת BC. ההיטל על הציר האופקי הוא ההתנגדות הכוללת במיליאוהם.',raw`\begin{gathered}R_C\approx5.766016+10.344828\\R_C\approx16.110844\,\mathrm{m}\Omega\end{gathered}`,series);
add(448.1,'sum.x','סכום ההיגבים','מחברים את הרכיבים האנכיים ושומרים את המספר המרוכב.',raw`\begin{gathered}X_C\approx11.227154+2.400\\Z_C\approx(16.110844+j13.627154)\,\mathrm{m}\Omega\end{gathered}`,series);
add(451.6,'line.c','קצר תלת־מופעי בפסי C','בסעיף א׳ מבקשים זרם מתמיד. נבחין בין מתח נקוב לחישוב המרבי.',nominal,fault);
add(462.7,'amp.normal','הבהרה לשמע · שורש שלוש במכנה','מחלקים את המתח השלוב בשורש שלוש כפול גודל העכבה. את הגודל מוצאים משורש סכום הריבועים של שני הרכיבים.',raw`|I_{K3ph,C}|\approx\frac{400}{\sqrt3\cdot21.101152}`,fault);
add(465.3,'amp.nom','זרם במתח נקוב','העכבה במיליאוהם ולכן הזרם מתקבל בקילו־אמפר.',raw`|I_{K3ph,C}|\approx10.944431\,\mathrm{kA}`,fault);
add(469.3,'amp.nom','איזה זרם ממשיכים לבדוק?','״מתמיד״ מתאר את הרכיב לאחר דעיכת המעבר. לפי שיטת הקורס מחשבים גם את ערכו המרבי.',nominal,fault);
add(483.9,'amp.rise','אם המתח עולה, גם הזרם עולה','המחשה של שינוי המתח באותה עכבה. מקדם המתח נלקח משורת הקצר המרבי.',null,fault);
add(495.6,'amp.factor','מוסיפים מקדם מתח פעם אחת','לפי שיטת הקורס נחשב את הזרם המרבי. 1.1 הוא מקדם המתח במונה של נוסחה זו.',maximum,fault);
add(503.3,'amp.factor','אותה עכבה, מתח חישוב שונה','בסוגריים במכנה כל עכבת המסלול עד C.',raw`I_{kmax,C}\approx\frac{1.1\cdot400}{\sqrt3\cdot(16.110844+j13.627154)}`,fault);
add(508.8,'amp.max','זרם קצר מרבי צפוי ב־C','זהו זרם צפוי בתרחיש המרבי. גודלו כ־12.04 קילו־אמפר במונחי ערך יעיל.',raw`I_{kmax,C}\approx12.038874\angle(-40.225791^\circ)\,\mathrm{kA}`,fault);
add(514.6,'line.c','חוזרים בשרטוט מסוף הקו למקור','הבהרה לשמע · סוקרים את הקטעים לאחור. מקור ההזנה נשאר השנאי והתקלה ב־C.');
add(518.7,'line.single','כל זרם המופע בקטע האחרון','בין B ל־C יש כבל יחיד.');
add(523.4,'line.pair','שני נתיבים במעלה הקו','בין A ל־B עכבות הכבלים שוות, ולכן זרם כל מופע מתחלק שווה בשווה.',raw`\begin{gathered}I_{AB,1}+I_{AB,2}=I_{BC}=I_{kmax,C}\\I_{AB,1}=I_{AB,2}\end{gathered}`,exam);
add(532.2,'line.split','חצי לכל גיד של אותו מופע','הזרמים מתחברים בלוח B וממשיכים דרך הכבל היחיד אל התקלה ב־C.',raw`\begin{gathered}|I_{AB,1}|=|I_{AB,2}|=\frac{|I_{kmax,C}|}{2}\\|I_{AB,1}|\approx\frac{12.038874}{2}\approx6.019437\,\mathrm{kA}\end{gathered}`,exam);
add(535.1,'line.split','עד כאן הקצר נמצא בקצה','התוצאה הזאת תקפה לתקלה ב־C בלבד.');
add(542,'rate.c','האם כל המפסקים מתאימים?','עד כה חישבנו רק את הקצר בקצה. אי אפשר להסתפק בו לכל הלוחות.',null,reg);
add(555.3,'rate.c','מה יקרה בקצר סמוך יותר?','בהיעדר נתונים להוכחת גיבוי כושר ההפסקה חייב להיות גדול מזרם הקצר היעיל המרבי הצפוי לעבור במפסק.',null,reg);
add(561.7,'line.faulta','מעבירים את התקלה אל A','הקצר קרוב להדקי השנאי. כבלי ההמשך נמצאים מעבר לתקלה.');
add(582,'line.faulta','העכבה הקטנה ביותר במסלול','במודל השאלה רק עכבת המקור מגבילה את הקצר כאן. נציב את גודלה מסעיף א׳.',raw`Z_A\approx8.459345\angle85^\circ\,\mathrm{m}\Omega`,fault);
add(596.6,'line.faulta','מחשבים את הערך המרבי ליד השנאי','מכפילים את המתח הנקוב ב־1.1 ומחלקים בשורש שלוש כפול גודל עכבת המקור.',raw`\begin{gathered}I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}\\|I_{kmax,A}|\approx\frac{1.1\cdot400}{\sqrt3\cdot8.459345}\end{gathered}`,fault);
add(605.4,'rate.a','בלוח A כושר ההפסקה קטן מדי','כושר ההפסקה הוא 25 קילו־אמפר בלבד.',raw`\begin{gathered}|I_{kmax,A}|=30.03\,\mathrm{kA}\\25\,\mathrm{kA}\lt30.03\,\mathrm{kA}\end{gathered}`,reg);
add(613.1,'rate.a','חמשת המפסקים בלוח A אינם מתאימים','חריגה מהדירוג פירושה שאין להסתמך על הפסקה בטוחה. צורת הכשל בפועל אינה ידועה.',null,reg);
add(621.3,'line.faultb','מעבירים את התקלה אל B','עד B מצרפים למקור את שני הכבלים במקביל. את גודל העכבה מחשבים משורש סכום הריבועים של שני הרכיבים.',raw`\begin{gathered}Z_B\approx(5.766016+j11.227154)\,\mathrm{m}\Omega\\|Z_B|\approx12.621249\,\mathrm{m}\Omega\end{gathered}`,series);
add(625.1,'rate.b','ארבעת המפסקים בלוח B מתאימים','מציבים את גודל העכבה עד B. התוצאה כ־20.13 קילו־אמפר, פחות מכושר ההפסקה של 25 קילו־אמפר.',raw`\begin{gathered}I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}\\|I_{kmax,B}|\approx\frac{1.1\cdot400}{\sqrt3\cdot12.621249}\end{gathered}`,fault);
add(631,'line.split','קצר מרוחק ב־C','במופע הנבדק זורמים 6.02 קילו־אמפר בכל אחד משני הכבלים המקבילים.');
add(637.2,'line.faulta','תקלה מקומית ב־A','כאן המסלול קצר יותר וזרם הקצר מגיע ל־30.03 קילו־אמפר.');
add(643.1,'rate.all','שלושה לוחות, שלושה ערכי קצר','לפי נתוני השאלה, כושר ההפסקה מספיק בארבעת המפסקים של B ובארבעת המפסקים של C. בלוח A הוא קטן מדי.',null,reg);

add(655,'cab.open','חוזרים לפסי הצבירה בלוח C','עכשיו עוברים מכושר ההפסקה של המפסקים לבדיקת כפיפה. עמידות תרמית דורשת גם זמן ניתוק.');
add(661.1,'cab.mag','השדה המגנטי סביב הפסים','הכוח תלוי בעוצמת הזרם ובמרחק בין הפסים.');
add(672,'cab.bend','התומכים נשארים קבועים','הפס עלול להתכופף בין תמיכות. ההסטה המוצגת מוגדלת.');
add(681.4,'wave.rms','באיזה זרם מחשבים את הכוח?','עד כה חישבנו את זרם הקצר היעיל המרבי בלוח C.',raw`|I_{kmax,C}|\approx12.04\,\mathrm{kA}`,fault);
add(687.2,'wave.rms','דיוק לשמע · מהו ערך יעיל?','זהו שורש ממוצע ריבועי הזרם. הוא מתאר את אפקט החימום בהתנגדות.',raw`I_{\mathrm{rms}}=\sqrt{\frac{1}{T}\int_0^T i^2(t)\,dt}`,{topic:'ערך יעיל',detail:'הגדרה מתמטית משלימה'});
add(695,'wave.peak','לכוח דרוש השיא הרגעי','מחפשים את השיא הגדול של הזרם הכולל בתחילת הקצר.',null,pulse);
add(701.2,'wave.peak','דיוק לשמע · מתי מופיע השיא?','השיא הראשון תלוי בתנאי הקצר. הוא אינו חייב להתרחש באלפית השנייה הראשונה. הגרף להמחשה.',null,pulse);
add(709.7,'sum.x','היחס בין התנגדות להיגב','לוקחים את שני רכיבי העכבה המצטברת עד C, ולא את הכבל האחרון לבדו.',raw`\begin{gathered}\frac{R_K}{X_K}=\frac{R_C}{X_C}\\\frac{R_C}{X_C}\approx\frac{16.110844}{13.627154}\end{gathered}`,pulse);
add(723.5,'interp.ratio','מאתרים את היחס בשורה העליונה','התוצאה נופלת בין שתי עמודות סמוכות בטבלה.',raw`\frac{R_C}{X_C}\approx1.182260316`,pulse);
add(734.3,'interp.ends','קוראים את המקדמים בשורה התחתונה','כשהיחס גדל מאחת לאחת נקודה שתיים, מקדם ההלם יורד. השורות מתוך הנוסחאון.',null,pulse);
add(741.3,'interp.move','אינטרפולציה בין העמודות','באינטרפולציה ליניארית מחשבים איזה חלק מהמרווח עברנו בין שתי העמודות. זו שיטת חישוב מתוך הטבלה.',raw`\frac{1.182260316-1}{1.2-1}\approx0.91130158`,pulse);
add(747.1,'interp.share','כ־91 אחוזים מהמרחק','עוברים אותו חלק מן ההפרש שבין שני המקדמים.',raw`K_{shok}\approx1.06+0.91130158\cdot(1.04-1.06)`,pulse);
add(752,'interp.value','אומדן לפי הטבלה','האינטרפולציה נותנת ערך קרוב ל־1.042.',raw`K_{shok}\approx1.041773968`,pulse);
add(755.5,'interp.round','בוחרים מקדם מעט גדול יותר','בפתרון מעגלים כלפי מעלה למאית כדי להחמיר בבדיקת הכוח.',raw`K_{shok,\mathrm{design}}=1.05`,pulse);
add(757.2,'wave.peak','מחשבים את זרם ההלם','אין תוספת זרם ממנועים בנתוני השאלה. משתמשים בזרם המרבי של C.',raw`\begin{gathered}I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}\\I_{K\Sigma}=|I_{kmax,C}|\approx12.038874\,\mathrm{kA}\end{gathered}`,pulse);
add(762.1,'wave.peak','מציבים לפני עיגול','1.05 הוא בחירת עיגול כלפי מעלה אחרי האינטרפולציה. את הזרם מציבים לפי הערך השמור.',raw`I_{shok}\approx\sqrt2\cdot12.038874\cdot1.05`,pulse);
add(767.8,'wave.result','השיא שישמש בבדיקת הכוח','שומרים את הערך המלא במחשבון כדי להימנע מסטייה בריבוע.',raw`I_{shok}\approx17.876816\,\mathrm{kA}`,pulse);
add(771.1,'wave.result','אין כפל נוסף ב־1.1','מקדם המתח כבר נכלל בזרם המרבי. מקדם ההלם מתאר תופעה אחרת.',raw`I_{shok}\approx\sqrt2\cdot12.038874\cdot1.05`,pulse);
add(784.4,'cab.open','שני מרחקים שונים בפסי הצבירה','נחליף את נקודת המבט כדי לזהות כל אחד מהם.');
add(788.6,'bar.centres','מבט מהקצה · מרכזי הפסים','המרחק נמדד מציר פס אחד לציר הפס הסמוך.',raw`d=10\,\mathrm{cm}`,mech);
add(794.3,'bar.span','מבט לאורך הפס · התמיכות','בין שני מבודדים סמוכים נמדד אורך המפתח.',raw`l=50\,\mathrm{cm}`,mech);
add(798.7,'bar.force','הכוח על פס בין שני מבודדים','זרם ההלם מסומן כאן באותיות sh. מציבים אותו בקילו־אמפר ואת שני המרחקים בסנטימטרים.',raw`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,mech);
add(805.6,'bar.force','אורך המפתח במונה','את המרחק בין מרכזי הפסים מציבים במכנה.',raw`\begin{gathered}F_{3ph}\approx\frac{1.76\cdot17.876816^2\cdot50}{10\cdot100}\\d\cdot100=10\cdot100=1000\end{gathered}`,mech);
add(816.9,'bar.result','כוח הפועל על המִפתח','קילוגרם־כוח הוא יחידת כוח. אפשר לתאר את העוצמה גם בניוטון.',raw`F_{3ph}\approx28.123090\,\mathrm{kgf}`,mech);
add(822.9,'bar.force','מהכוח למאמץ הכפיפה','אותו כוח פועל אחרת על חתכים שונים. נבדוק את כיוון הפסים.');
add(826.9,'bar.mm','מידות החתך המאונך','מפרשים את המידות כמילימטרים. גובה הפס 60 והעובי 10.');
add(830,'bar.cm','ממירים את שתי המידות לסנטימטרים','מחלקים כל מידה בעשר. כיוון הכוח הוא לרוחב העובי.',raw`\begin{gathered}b=\frac{10}{10}=1\,\mathrm{cm}\\h=\frac{60}{10}=6\,\mathrm{cm}\end{gathered}`,mech);
add(836.4,'bar.cm','מומנט ההתנגדות של החתך','בנוסחת פס מאונך העובי בכיוון הכוח עולה בריבוע.',raw`W=\frac{b^2\cdot h}{6}`,mech);
add(839.3,'bar.cm','מציבים ביחידות אחידות','העובי בריבוע כפול הגובה נותן יחידות של אורך בחזקת שלוש.',raw`\begin{gathered}W=\frac{1^2\cdot6}{6}\\W=1\,\mathrm{cm^3}\end{gathered}`,mech);
add(844.2,'bar.result','מאמץ הכפיפה בפס','הכוח כפול אורך המפתח במונה. במכנה שתים עשרה כפול מומנט ההתנגדות.',raw`\sigma=\frac{F\cdot l}{12\cdot W}`,mech);
add(850.1,'bar.result','משתמשים בתוצאות השמורות','המרחק הנדרש כאן הוא 50 סנטימטרים בין מבודדים.',raw`\sigma\approx\frac{28.123090\cdot50}{12\cdot1}`,mech);
add(857.9,'bar.stress','מאמץ מחושב','נשווה את התוצאה למאמץ המותר בשאלה עצמה.',raw`\sigma\approx117.179540\,\mathrm{kgf/cm^2}`,mech);
add(868.2,'bar.ok','הפס עומד בבדיקת הכפיפה','הערך המותר כאן הוא 1,250. העמידה במאמץ המותר אינה מבטיחה אפס סטייה אלסטית.',raw`117.18\,\mathrm{kgf/cm^2}\lt1250\,\mathrm{kgf/cm^2}`,mech);
add(876.5,'line.all','חוזרים לשרשרת ההזנה','מתחילים מנקודת התקלה ובוחרים את הרכיבים שעומדים בדרך אליה.');
add(886.4,'line.find','מיקום, סוג זרם ויחידות','לכל תרחיש מסלול משלו. בחירת הזרם תלויה בבדיקה.');
add(893.4,'rate.all','בדיקת מפסק','משווים את הזרם היעיל המרבי המקומי לכושר ההפסקה באותן יחידות.',null,reg);
add(900.8,'wave.rms','בדיקת חימום בקצר','לחימום הפס דרושים זרם קצר יעיל באמפר וזמן ניתוק בשניות.',raw`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,{page:14,detail:'השלמה · עמידות בהלם תרמי'});
add(904.8,'wave.result','בדיקה מכנית','השיא הרגעי נכנס בריבוע לנוסחת הכוח. מציבים אותו בקילו־אמפר.',raw`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,mech);
add(917.3,'bar.ok','תוצאת בדיקת הכפיפה','הפס עומד בדרישת הכפיפה בסעיף ג׳. זו בדיקה אחת מתוך מכלול בדיקות התכנון.',null,mech);
add(925.4,'cab.closed','איך נראה הלוח מבחוץ?','המארז מסתיר את סידור הכבלים, הפסים והמבודדים.');
add(931.4,'cab.open','מציצים פנימה','מיקום התמיכות וצורת חתך הנחושת משפיעים על מאמץ הכפיפה.');
add(937.3,'bar.centres','מרחק בין המרכזים','צירי הפסים קובעים מאין מודדים את המרחק ביניהם.');
add(945.7,'cab.mag','כוחות בזמן תקלה','הכוחות האלקטרומגנטיים פועלים גם כשהתקלה קצרה מאוד.');
add(953.6,'cab.open','מה בדקנו?','חישבנו זרמי קצר, השווינו לכושר ההפסקה ובדקנו את מאמץ הכפיפה בפסי C.');
add(965.6,'line.all','קיץ 2026 מועד א׳ · שאלה 3','בפתרון המלא אפשר לחזור לנתונים, להצבות ולשרטוט המקורי.');
export const chapters=[[0,'מה קורה בזמן קצר?'],[82.8,'מהשנאי עד לוח C'],[182.4,'התנגדות והיגב'],[228.1,'עכבת המקור'],[315.3,'שני כבלים במקביל'],[391.5,'הקטע האחרון וסכום העכבות'],[451.6,'קצר במתח נקוב וקצר מרבי'],[514.6,'זרם בכל כבל'],[542,'כושר ההפסקה בכל לוח'],[655,'מזרם יעיל לזרם הלם'],[709.7,'טבלת מקדם ההלם'],[784.4,'הכוח בין הפסים'],[822.9,'מאמץ כפיפה'],[876.5,'איזה זרם בכל בדיקה?']];
export const sections=[[0,'פתיחה'],[82.8,'א · זרם קצר'],[542,'ב · מפסקים'],[655,'ג · כפיפה'],[876.5,'סיכום']];

// Graphics use the player's 720 x 430 canvas. No external styles, defs or IDs.
const ink='#f3f9ff', mint='#58ead1', amber='#ffcc76', red='#ff937e', sky='#88cbff', muted='#acc3d6', dim='#42617d', edge='#23425a', dark='#10293d';
const txt=(x,y,s,c=ink,n=29)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="700" text-anchor="middle" fill="'+c+'" direction="'+(/[א-ת]/.test(s)?'rtl':'ltr')+'">'+String(s).replaceAll("<","&lt;")+'</text>';
const path=(d,c,w=4,extra='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+extra+'/>';
const dot=(x,y,r,c,stroke='none',w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+stroke+'" stroke-width="'+w+'" fill="'+c+'"/>';
const rect=(x,y,w,h,c,r=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const line=(x,y,X,Y,c,w=4)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w);
const run=(x,y,X,t,c=mint,w=6)=>line(x,y,X,y,dim,w+5)+path('M'+x+' '+y+'H'+X,c,w,'stroke-dasharray="18 21" stroke-dashoffset="'+(-t*54%39)+'"');
const arc=(t,n=1.6)=>Math.min(1,Math.max(0,t/n))**.7;
const arrow=(x,y,X,Y,c,w=5)=>line(x,y,X,Y,c,w)+'<path transform="translate('+X+' '+Y+')rotate('+Math.atan2(Y-y,X-x)*180/Math.PI+')" fill="'+c+'" d="M4 0L-17 -10L-13 0L-17 10Z"/>';
const bolt=(x,y,t)=>'<g transform="translate('+x+' '+y+')">'+dot(0,0,39+3*Math.sin(4*t),dark,amber,3)+'<path fill="'+amber+'" d="M5 -32L-21 5H-4L-8 30L21 -8H4Z"/></g>';
const header=(title)=>txt(360,47,title,ink,32);
const note=(s,c=mint)=>rect(24,349,672,63,edge,17)+txt(360,391,s,c,30);
const nodes=['A','B','C'];
function cab(p,t){
  if(p==='field'){
    let g=header('שדה מגנטי בחתך הכבל');
    for(const r of [0,1,2,3])g+=dot(360,205,55+r*19+10*Math.sin(t*3),'none',r%2?dim:sky,4);
    return g+dot(360,205,48,'#9c552c',amber,4)+dot(360,205,29,dark,ink,3)+(Math.sin(t*3)>0?dot(360,205,10,ink):path('M349 194L371 216M349 216L371 194',ink,6))+note('הזרם מחליף כיוון במחזוריות');
  }
  let g=rect(118,22,484,382,dim,21)+rect(131,35,458,356,'#081c2b',14);
  for(let i=0;i<3;i++){
    const y=115+i*94,disp=p==='bend'?(i===1?-1:1)*39*Math.sin(3*t):0;
    const d='M170 '+y+' H211 Q360 '+(y+disp)+' 509 '+y+' H550';
    g+=path(d,'#a55c39',32)+path(d,'#f0a264',22)+path(d,'#ffd2a1',5);
    for(const x of [211,509])g+=rect(x-22,y-31,44,62,'#7592aa',6)+rect(x-13,y-22,26,44,dark,6)+dot(x,y,8,ink);
    if(['mag','bend'].includes(p)){
      const sy=i===1?-1:1;
      for(let j=0;j<3;j++)g+=arrow(302+j*58,y+16*sy+disp*.4,302+j*58,y+(37+9*Math.sin(t*3))*sy+disp*.4,mint,4);
    }
  }
  if(p==='closed')return g+rect(142,44,436,340,'#30516a')+rect(359,44,5,340,dark)+rect(316,168,16,86,muted)+rect(391,168,16,86,muted)+[0,1,2].map(i=>rect(182,93+i*80,101,53,dark,8)+dot(208,119+i*80,9,mint)+line(231,119+i*80,262,119+i*80,dim)).join('');
  return g+(p==='short'?bolt(360,207,t):'');
}
function network(p,t){
  const active=p==='faulta'?0:p==='faultb'?1:p==='find'?[2,1,0][Math.floor(t/2.35)%3]:2;
  const focus=['source','a','ab','bc','abz'].includes(p);
  const A=!focus||['source','a'].includes(p), B=active>0&&(!focus||p==='ab'||p==='abz'), C=active===2&&(!focus||p==='bc');
  let g=header(({a:'שנאי ולוח ראשי',source:'מקור ההזנה',z:'עכבת מקור ושני קטעי הזנה',limit:'כושר הפסקה',rated:'מהו דירוג המפסקים?',find:'מזיזים את נקודת הקצר',split:'זרם למופע בקילו־אמפר',pair:'שני נתיבים זהים',single:'הקטע האחרון',estimate:'זרם קצר צפוי בקצה'})[p]||'מסלול ההזנה');
  const wire=(x,y,u,on)=>on?run(x,y,u,t):line(x,y,u,y,edge,8);
  g+=dot(54,207,30,dark,A?sky:dim,6)+dot(90,207,30,dark,A?sky:dim,6)+wire(124,207,172,A);
  const x=[174,419,643];
  for(const y of [160,254])g+=wire(174,y,419,B);
  g+=wire(419,207,643,C);
  for(let i=0;i<3;i++){
    const col=i<=active&&(!focus||i===0&&A||i===1&&(B||C)||i===0&&B||i===2&&C)?amber:dim;
    g+=line(x[i],127,x[i],286,col,15)+txt(x[i],101,nodes[i],col,36);
  }
  if(['faulta','faultb','c','find','estimate','single','pair','split'].includes(p))g+=bolt(x[active],207,t);
  if(['single','pair','split'].includes(p)){
    g+=txt(530,175,'12.04',mint,30);
    if(p!=='single')g+=txt(293,138,p==='split'?'6.02':'½',mint,30)+txt(293,293,p==='split'?'6.02':'½',mint,30);
  }else if(p==='limit'){
    g+=x.map(v=>txt(v,332,'25 kA',sky,28)).join('');
  }else if(p==='z'){
    g+=txt(76,286,'Zₐ',sky,30)+txt(293,218,'Z_AB',mint)+txt(530,170,'Z_BC',mint);
  }else{
    if(B)g+=txt(293,218,'70 m',ink)+txt(293,303,'2 × (4 × 120) mm²',sky,24);
    if(C)g+=txt(528,174,'30 m',ink)+txt(528,260,'4 × 50 mm²',sky,24);
  }
  const s=({source:'400 V',a:'400 V',ab:'A → B',bc:'B → C',abz:'Z_AB ≈ 5.029 + j2.800 mΩ',rated:'?',limit:'אותו דירוג בכל הלוחות',estimate:'≈ 12 kA',z:'Z_C = Z_A + Z_AB + Z_BC',faulta:'Z_A',faultb:'Z_B = Z_A + Z_AB',single:'B → C',pair:'A → B',split:'6.02 + 6.02 = 12.04 kA',c:'A → B → C'})[p];
  return g+note(s||['A','A → B','A → B → C'][active]);
}
function vector(p,t){
  const intro=['r','x','z'].includes(p), x=181,y=intro?321:204;
  let g=header(intro?'מישור העכבה':'זוויות ביחס למתח');
  g+=arrow(x-60,y,625,y,dim,4)+arrow(x,intro?335:345,x,68,dim,4);
  if(intro){
    g+=txt(644,y+9,'R',amber,30)+txt(x-44,93,'jX',sky);
    g+=arrow(x,y,490,y,amber,7);
    if(p!=='r')g+=arrow(490,y,490,117,sky,7);
    if(p==='z')g+=arrow(x,y,490,117,mint,7)+txt(301,190,'Z',mint,36);
    const a=arc(t);
    return g+dot(p==='x'?490:x+309*a,p==='r'?y:y-204*a,9,ink)+note(({r:'R',x:'jX',z:'Z = R + jX'})[p]);
  }
  const upper=['source','angle','value'].includes(p), low=p==='i';
  const th=85*Math.PI/180*(low?-1:upper?1:2*arc(t,2.3)-1),X=x+127*Math.cos(th),Y=y-127*Math.sin(th);
  g+=arrow(x,y,523,y,amber,5)+txt(589,214,'U ∠0°',amber);
  g+=path('M267 204A86 86 0 0 '+(th>0?0:1)+' '+(x+86*Math.cos(th))+' '+(y-86*Math.sin(th)),sky,4);
  g+=arrow(x,y,X,Y,mint,7)+dot(X,Y,7,ink);
  if(upper)g+=txt(350,116,'Z ∠+85°',mint);
  if(low)g+=txt(360,307,'I ∠−85°',mint);
  if(p==='source'||p==='value')g+=line(x,y,X,y,amber,7)+line(X,y,X,Y,sky,4)+txt(461,287,'X ≫ R',sky,36);
  return g+note(p==='value'?'0.7373 + j8.4272 mΩ':low?'27.3 ∠−85° kA':p==='source'?'8.459 ∠85° mΩ':upper?'0° − (−85°) = 85°':'0° − (−85°)');
}
function core(p,t){
  if(p==='table'){
    let g=header('התנגדות כל קטע במיליאוהם');
    for(const [y,k,v] of [[145,'AB',5.029],[265,'BC',10.345]]){
      const u=150+v*36*arc(t,1.35);
      g+=txt(88,y+10,k)+rect(150,y-20,390,40,edge)+rect(150,y-20,u-150,40,k==='AB'?mint:amber)+txt(613,y+10,String(v));
    }
    return g+note('10.345 ÷ 5.029 ≈ 2.06');
  }
  if(p==='narrow'){
    return header('שטח חתך זמין למופע')+dot(142,191,76,'#b26235',amber,7)+dot(317,191,76,'#b26235',amber,7)+dot(564,191,76*Math.sqrt(50/120),'#b26235',amber,7)+txt(142,202,'120',ink,34)+txt(317,202,'120',ink,34)+txt(564,202,'50',ink,34)+txt(230,313,'AB • 70 m',sky)+txt(564,313,'BC • 30 m',sky)+note('240 mm²   |   50 mm²');
  }
  const single=p==='single',all=p==='all'||p==='ask';
  let g=header(single?'כבל אחד':'שני כבלים מקבילים');
  for(const x of single?[360]:[200,520]){
    g+=dot(x,196,112,'#253d53',dim,8)+dot(x,196,97,dark);
    for(let j=0;j<4;j++){
      const X=x+(j%2?44:-44),Y=196+(j>=2?44:-44);
      g+=dot(X,Y,37,j&&!all?edge:'#be7346',j||all?muted:mint,j||all?3:6)+txt(X,Y+10,['L1','L2','L3','4'][j],j&&!all?muted:ink,25);
      if(!all&&!j)g+=dot(X,Y,39+5*(1+Math.sin(3*t)),'none',mint,2);
    }
  }
  return g+note(({all:'2 × (4 × 120 mm²)',ask:'כמה מסלולים לכל מופע?',one:'L1',two:'120 mm² + 120 mm²',half:'Z_AB = Z₁ / 2',single:'70 m   •   120 mm²'})[p]);
}
function sum(p,t){
  const vs=[[0,0],[0.737,8.427],[5.766,11.227],[16.111,13.627]];
  let g=header('חיבור עכבות במיליאוהם')+txt(601,261,'jX',sky,25)+txt(660,319,'R',amber,25)+arrow(78,310,649,310,dim)+arrow(78,310,78,70,dim);
  const pos=([r,x])=>[78+29*r,310-15*x];
  const cols=[amber,sky,mint];
  for(let i=0;i<3;i++){
    const [x,y]=pos(vs[i]),[X,Y]=pos(vs[i+1]);
    g+=line(x,y,X,Y,cols[i],7)+dot(X,Y,7,ink)+txt(X+(i===0?21:0),Y-19,nodes[i],cols[i]);
    const q=arc(t-.4*i,.65);
    g+=dot(x+(X-x)*q,y+(Y-y)*q,7,ink);
  }
  const [X,Y]=pos(vs[3]);
  if(p!=='parts')g+=path('M78 310H'+X+'V'+Y,muted,3,'stroke-dasharray="6 8"')+arrow(78,310,X,Y,ink,4)+txt(345,299,'16.111',amber);
  if(p==='x')g+=txt(603,212,'13.627',sky);
  return g+note(p==='parts'?'Z_A + Z_AB + Z_BC':p==='r'?'R ≈ 16.111 mΩ':'Z_C ≈ 16.111 + j13.627 mΩ');
}
function amp(p,t){
  const high=['factor','max'].includes(p);
  let g=header('אותה עכבה עד נקודת הקצר');
  for(const i of [0,1]){
    const y=149+105*i;
    if(i===1&&!high&&p!=='rise')continue;
    const c=i?amber:mint;
    const q=i===1?(p==='rise'?1+arc(t,4)*.1:1.1):1;
    g+=rect(160,y-26,321,48,edge)+rect(160,y-26,290*q,48,c)+txt(90,y+8,p==='rise'&&i?'U ↑':i?'440 V':'400 V',c)+txt(590,y+8,i?(p==='max'?'12.04 kA':'?'):(p==='normal'?'?':'10.94 kA'),c);
  }
  return g+note(high?'1.1 × 400 V = 440 V':'|Z_C| ≈ 21.101 mΩ');
}
function rating(p,t){
  const target=p==='all'?null:p.toUpperCase();
  let g=header('כושר ההפסקה מול זרם הקצר המקומי')+txt(475,97,'25 kA',amber);
  for(const [i,k] of [30.03,20.13,12.04].entries()){
    const y=145+69*i, on=!target||nodes[i]===target, c=i?mint:red;
    g+=txt(63,y+10,nodes[i],on?ink:muted)+rect(105,y-19,446,38,edge);
    if(on)g+=rect(105,y-19,k*14.8*arc(t,1),38,c)+txt(629,y+10,k.toFixed(2),c);
    else g+=txt(629,y+10,'?',muted);
  }
  return g+path('M475 107V321',amber,4,'stroke-dasharray="8 8"')+note(target?target+'   •   '+({A:'30.03 > 25',B:'20.13 < 25',C:'12.04 < 25'})[target]+' kA':'A  ✕      B  ✓      C  ✓',target==='A'?red:mint);
}
function wave(p,t){
  const peak=p!=='rms';
  let g=header(peak?'שיא הזרם בתחילת הקצר':'הערך היעיל של הזרם המחזורי');
  const y=(i)=>206-(peak?79:92)*(Math.sin(i*.061-1.06)+(peak ? Math.sin(1.06)*Math.exp(-i/90) : 0));
  g+=arrow(53,206,680,206,dim)+arrow(54,326,54,75,dim)+txt(32,92,'i')+txt(679,243,'t');
  let curve='M54 '+y(0);
  for(let i=1;i<=610;i+=2)curve+='L'+(54+i)+' '+y(i).toFixed(2);
  const x=(t*54)%610;
  g+=path(curve,sky,5)+dot(54+x,y(x),8,ink);
  if(peak)g+=dot(95,y(41),10,amber)+line(111,y(41),268,y(41),amber,3)+txt(310,y(41)+10,'Iₛₕ',amber,31);
  else g+=path('M54 141H671',mint,4,'stroke-dasharray="8 8"')+txt(391,117,'RMS',mint,29);
  return g+note(p==='result'?'Iₛₕ ≈ 17.88 kA':peak?'להמחשה בלבד • ללא קנה מידה':'12.04 kA   •   RMS',peak?amber:mint);
}
function interp(p,t){
  const target=p==='ratio'||p==='ends'?0:.91130158*(p==='move'?arc(t,3):1);
  let g=header('טבלת מקדם ההלם · עמוד 13');
  for(const [y,a,b,c] of [[112,'R / X','1.0','1.2'],[192,'Kₛₕ','1.06','1.04']]){
    g+=rect(36,y-38,644,69,edge)+txt(120,y+9,a,muted)+txt(280,y+9,b,ink,32)+txt(592,y+9,c,ink,32)+line(344,y,523,y,dim,4);
  }
  g+=line(129,287,598,287,dim,7)+dot(129,287,9,ink)+dot(598,287,9,ink)+txt(129,328,'1.0',muted,25)+txt(598,328,'1.2',muted,25);
  const X=129+469*target;
  if(target>0)g+=line(129,287,X,287,mint,7)+dot(X,287,12,amber)+txt(X,266,'1.182',amber,25);
  return g+note(({ratio:'R / X ≈ 1.182',ends:'1.06 → 1.04',move:'(1.182260 − 1) ÷ (1.2 − 1)',share:'u ≈ 91%',value:'Kₛₕ ≈ 1.042',round:'1.042 → 1.05'})[p]);
}
function bar(p,t){
  if(p==='stress'||p==='ok'){
    let g=header('מאמץ כפיפה בקילוגרם־כוח לסמ״ר')+txt(360,119,'117.18',mint,48);
    if(p==='ok'){
      g+=rect(71,201,570,52,edge)+rect(71,201,570*117.18/1250*arc(t),52,mint)+line(641,175,641,270,amber,6)+txt(616,157,'1250',amber)+txt(70,294,'0',muted);
    }
    return g+note(p==='ok'?'117.18 < 1250':'σ = F · ℓ / (12 · W)');
  }
  if(p==='centres'){
    let g=header('מבט מהקצה');
    for(const x of [108,360,612])g+=rect(x-13,155,26,156,'#cc7844',3)+rect(x-9,155,8,156,amber,2)+path('M'+x+' 92V331',muted,2,'stroke-dasharray="6 7"');
    return g+arrow(234,124,108,124,mint)+arrow(234,124,360,124,mint)+txt(234,102,'d',mint)+dot(108+252*arc(t),124,7,ink)+note('d = 10 cm');
  }
  if(p==='mm'||p==='cm'){
    const cm=p==='cm';
    return header('חתך מאונך · כיוון הכוח')+rect(321,122,34,204,'#cb723d',2)+rect(325,122,9,204,amber,1)+arrow(161+15*Math.sin(t*3),220,304,220,mint,7)+txt(214,188,'F',mint,35)+path('M321 111V96H355V111M379 122H396V326H379',muted,3)+txt(338,85,cm?'b = 1 cm':'b = 10 mm',amber,26)+txt(504,237,cm?'h = 6 cm':'h = 60 mm',sky,27)+note(cm?'W = b² · h / 6':'60 × 10 mm');
  }
  const bend=p==='span'?0:12+12*Math.sin(2*t);
  const d='M57 243H120Q360 '+(243+2*bend)+' 600 243H663';
  let g=header('מבט על לאורך פס אחד')+path(d,'#b46839',32)+path(d,amber,15);
  if(p!=='span'){
    for(let i=0;i<=4;i++){
      const x=192+i*84;
      g+=arrow(x,149,x,213+bend*(1-((x-360)/240)**2),mint,6);
    }
    g+=txt(360,126,p==='result'?'F ≈ 28.12 kgf':'F',mint);
  }
  for(const x of [120,600])g+=rect(x-30,199,60,88,dim,8)+dot(x,243,13,dark,ink,4);
  return g+path('M120 310V333M600 310V333',muted,3)+arrow(360,322,120,322,sky)+arrow(360,322,600,322,sky)+note('ℓ = 50 cm',sky);
}
const scenes={cab,line:network,vec:vector,core,sum,amp,rate:rating,wave,interp,bar};
export function extra(kind,phase,t){
  const draw=scenes[kind.slice(2)];
  if(!draw)return '';
  return '<g font-family="Arial, sans-serif" stroke-linejoin="round" stroke-linecap="round">'+rect(0,0,720,430,dark,18)+draw(phase,t)+'</g>';
}

export const markPaper=trackPaper(paper.id,cues);
