import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight} from './board.mjs';
export const sizes=[[700,1760*700/1732]];
export const originalLines=new Set([0, 4, 7, 11, 13, 16, 19, 24, 40, 43]);
export const rows=[
[0,'intro','אביב 2026 א׳ · שאלה 7','פותחים את השאלון בעמוד 8 ועוקבים אחר העומס של צרכן תעשייתי.'],
[10.1,'night','משמרת הלילה','בלילה ההספק המדומה של המפעל הוא 30% מההספק המרבי.'],
[16.5,'night-test','מה יקרה להפסדי הקו?','האם גם ההספק שהולך לאיבוד כחום ירד ל־30% מערכו בשיא?'],
[28.7,'square-intro','הפסדי החימום בקו','במתח קבוע הזרם יורד ל־30% מזרם השיא. באותה התנגדות ההפסד תלוי בריבוע הזרם.','4','9'],
[31,'square-check','הפסד ההספק בלילה','בכל רגע במשמרת הלילה הפסד ההספק הוא 9% מההפסד בשיא.','6','9'],
[57.9,'prepare','מתכוננים לפתרון','מכינים את השאלון, נוסחאון מה״ט מפברואר 2026, דף טיוטה ומחשבון.'],
[86.4,'given','קוראים את נתוני השאלה','נסמן את נתוני הקו ואת זמני הפעולה של המפעל.'],
[91,'given-line','רשת עילית','המוליכים ברשת שמזינה את הצרכן עשויים חמרן, כלומר אלומיניום.'],
[95.8,'given-voltage','מתח ההזנה','המתח השלוב ברשת הוא 24 קילו־וולט.'],
[97.8,'given-pf','מקדם ההספק','בכל שעות הפעילות מקדם ההספק שווה ל־1.'],
[101.5,'given-week','שבוע העבודה','הצרכן פועל שישה ימים בשבוע במשך 52 שבועות.'],
[105.2,'given-rest','העומס בשאר הזמן','גם בשעות המנוחה יש עומס קבוע של 0.5 מגה־וולט־אמפר.'],
[109.3,'given-graph','עקומת ההעמסה היומית','הגרף בשאלה מתאר יום עבודה אחד.'],
[112.4,'cost-data','ממשיכים מתחת לאיור','מתחת לגרף מופיעים הנתונים לחישובי העלות.'],
[120,'cost-rate','עלות הקמת קילומטר רשת','לכל קילומטר מכפילים 1,050 ש״ח בשטח החתך בממ״ר.'],
[125,'cost-area','מה מסמנת האות A?','זהו שטח חתך המוליך במילימטרים רבועים.'],
[129.5,'cost-length','אורך הרשת','אורך הקו כולו הוא 15 קילומטר.'],
[131.3,'cost-percent','ריבית ופחת','העלות השנתית של הריבית והפחת יחד היא 13% ממחיר ההשקעה.'],
[135.5,'cost-energy','תעריף האנרגיה','מחיר כל קילוואט־שעה הוא 0.64 ש״ח.'],
[141.7,'cost-km','מסמנים את המילה לקילומטר','כדי לעבור ממחיר לקילומטר למחיר הקו כולו נצטרך את אורך הרשת.'],
[158.8,'axes','קוראים את צירי הגרף','נזהה תחילה מה מודדים בכל ציר.'],
[164.2,'axes-time','ציר הזמן','הציר האופקי מתחיל בחצות ומסתיים כעבור 24 שעות.'],
[168,'axes-power','ציר ההספק המדומה','גובה כל מדרגה מייצג את ההספק המדומה במגה־וולט־אמפר.'],
[179.2,'periods','מחלקים את הגרף למשמרות','נזהה את השעות שבהן העומס משתנה ונוריד קו אנכי בכל שינוי.'],
[184.7,'periods-6','שינוי ראשון בשש בבוקר','בשעה 06:00 העומס עולה מ־3 ל־10 מגה־וולט־אמפר.'],
[186.8,'periods-15','שינוי שני בשלוש אחר הצהריים','בשעה 15:00 העומס יורד ל־1.5 מגה־וולט־אמפר.'],
[199.7,'period-one','משמרת ראשונה','מחצות עד שש בבוקר עוברות שש שעות.'],
[207.9,'period-two','משמרת שנייה','מחסרים את שעת ההתחלה משעת הסיום ומקבלים תשע שעות.','15-6=9\\,\\mathrm{h}'],
[215.8,'period-three','משמרת שלישית','משלוש אחר הצהריים עד חצות עוברות תשע שעות.','24-15=9\\,\\mathrm{h}'],
[222.4,'period-sum','בודקים את משך יום העבודה','שלוש המשמרות מכסות יממה שלמה.','6+9+9=24\\,\\mathrm{h}'],
[229.4,'separate-rest','היכן מופיע יום המנוחה?','שלוש המדרגות שייכות ליום עבודה אחד. נחזור לנתון שמעל האיור.'],
[237,'rest-load','העומס בזמן המנוחה','את העומס של 0.5 מגה־וולט־אמפר סופרים בנפרד מהמשמרות.'],
[257,'week-work','שישה ימי עבודה','בכל אחד מששת ימי העבודה חוזרת אותה עקומת העמסה.'],
[261,'week-rest','היום השביעי','ביום המנוחה מערכות כמו קירור או שרתים עשויות להמשיך לפעול.'],
[274,'rest','יממה בעומס קבוע','ביום המנוחה העומס נשאר 0.5 מגה־וולט־אמפר במשך 24 שעות.'],
[280.4,'rest-box','מציירים מלבן נפרד','בגרף של יום המנוחה מסמנים מלבן נמוך ברוחב יממה שלמה.'],
[292,'table-plan','מארגנים את הנתונים','נכין טבלה שתפריד בין תקופות העומס.'],
[299.1,'table-rows','ארבע שורות בטבלה','שלוש שורות מייצגות את המשמרות ושורה רביעית את יום המנוחה.'],
[306.4,'week','כמה ימים יש בשנת העבודה?','השאלה מגדירה תקופה של 52 שבועות.'],
[314,'week-count','סופרים את ימי העבודה','בכל שבוע יש שישה ימי עבודה.'],
[317.3,'week-multiply','משבועות לימי עבודה','מכפילים את מספר השבועות במספר ימי העבודה בכל שבוע.','52\\cdot6'],
[319.3,'work-days','ימי עבודה בשנה','הגרף היומי חוזר 312 פעמים.','52\\cdot6=312'],
[322,'rest-days','ימי מנוחה בשנה','יום מנוחה אחד בכל שבוע נותן 52 ימי מנוחה.','52\\cdot1=52'],
[326.6,'days','מספר הימים בשנה הנתונה','מחברים את ימי העבודה ואת ימי המנוחה.','312+52=364'],
[332.9,'days-check','נשארים עם 52 שבועות','הוספת יום נוסף תגדיל בטעות את הצריכה ואת ההפסדים.','52\\cdot7=364'],
[354,'table','מכינים טבלת שעות','נבנה ארבע עמודות ונמלא שורה אחת לכל תקופה.'],
[357,'table-head','מה רושמים בכל עמודה?','לכל תקופה נרשום הספק מדומה, משך ביום ומספר שעות בשנה.'],
[364,'hours1','עומס הלילה · 3 MVA','המשמרת הראשונה נמשכת שש שעות בכל יום עבודה.'],
[370.8,'multiply1','שעות הלילה בשנה','מכפילים שש שעות ב־312 ימי עבודה.','6\\cdot312'],
[374.8,'annual1','סך שעות הלילה','זו התקופה שבה העומס הוא 3 מגה־וולט־אמפר.','6\\cdot312=1872\\,\\mathrm{h}'],
[377.1,'hours2','עומס הבוקר · 10 MVA','משש בבוקר עד שלוש אחר הצהריים נמשכת משמרת השיא.'],
[384.5,'multiply2','שעות השיא בשנה','מכפילים תשע שעות ב־312 ימי עבודה.','9\\cdot312'],
[387.9,'annual2','סך שעות השיא','אלו השעות שבהן המפעל עובד בהספק המרבי.','9\\cdot312=2808\\,\\mathrm{h}'],
[390.7,'hours3','עומס הערב · 1.5 MVA','משלוש אחר הצהריים עד חצות עוברות תשע שעות.'],
[398.7,'multiply3','שעות הערב בשנה','גם במשמרת הערב מכפילים תשע שעות במספר ימי העבודה.','9\\cdot312'],
[401.7,'annual3','סך שעות הערב','בבוקר ובערב יש מספר שעות זהה בעומסים שונים.','9\\cdot312=2808\\,\\mathrm{h}'],
[404.2,'hours4','עומס ביום המנוחה · 0.5 MVA','השורה הרביעית מייצגת יממה שלמה בעומס קבוע.'],
[414.7,'rest-count','בכמה ימים נכפיל?','לשורה הזאת שייכים רק 52 ימי המנוחה.'],
[420.6,'multiply4','שעות המנוחה בשנה','מכפילים יממה שלמה במספר ימי המנוחה.','24\\cdot52'],
[422.6,'annual4','סך שעות המנוחה','השורה הרביעית משלימה את טבלת השעות השנתיות.','24\\cdot52=1248\\,\\mathrm{h}'],
[426,'hours-audit','בודקים את עמודת השעות','נחבר את כל ארבעת הערכים בעמודה האחרונה.'],
[432.6,'hours-add','מחברים במחשבון','עוברים מלמעלה למטה וסופרים כל שורה פעם אחת.'],
[443.1,'hours-total','סך השעות בשנה הנתונה','בסך הכול התקבלו 8,736 שעות.','1872+2808+2808+1248=8736'],
[446.8,'hours-verify','בדיקה לפי שבועות','נחשב בנפרד כמה שעות יש ב־52 שבועות מלאים.','52\\cdot7\\cdot24'],
[453.4,'hours-match','מאזן השעות תקין','שתי הדרכים מובילות לאותו מספר שעות.','52\\cdot7\\cdot24=8736'],
[457.2,'ask-a','א׳ · שטח חתך וצפיפות זרם','נשתמש בשעות של כל רמת עומס לחישוב החתך הכלכלי.'],
[463.1,'ask-a-read','מה מבקשים בסעיף א׳?','תחילה נמצא את החתך הכדאי כלכלית ואחר כך את צפיפות הזרם בו.'],
[475.2,'section-size','מה מרוויחים מהגדלת החתך?','באותו זרם, הגדלת שטח החתך מקטינה את ההתנגדות ואת הפסדי החימום.'],
[487.2,'kelvin-rule','חוק קלווין','נבדוק כיצד שטח החתך משפיע על שתי ההוצאות השנתיות.'],
[498.4,'kelvin-cost','השקעה בהקמת הקו','ככל שהחתך גדל נדרשת יותר מתכת ולכן מחיר ההקמה עולה.'],
[505,'kelvin-rate','ריבית ופחת שנתיים','לפי נתוני השאלה, בכל שנה מחשבים 13% מעלות ההקמה.'],
[512.4,'kelvin-loss','עלות הפסדי האנרגיה','ככל שהחתך גדל, פחות אנרגיה מתבזבזת כחום ועלות ההפסדים פוחתת.'],
[521.4,'kelvin-sum','מחברים את העלויות','לכל חתך מחברים את הריבית והפחת השנתיים ואת עלות הפסדי האנרגיה.'],
[525.2,'kelvin-min','חוק קלווין · נקודת המינימום','במודל הנתון העלות הכוללת מזערית כשהריבית והפחת השנתיים שווים לעלות הפסדי האנרגיה.','','20'],
[537,'overview','מאתרים את חוק קלווין בעמ׳ 20','כדי להציב בנוסחת החתך דרושים זרם השיא, זמן הפסדי השיא ונתוני החומר והמחיר.','13','20'],
[550,'peak','מאתרים את השיא','המדרגה הגבוהה ביותר בגרף היא 10 מגה־וולט־אמפר.'],
[559,'peak-unit','ממירים לקו״א','מכפילים באלף. את המתח נשאיר בקילו־וולט.','1','20'],
[570,'peak-volts','מתח הרשת','המתח השלוב של הרשת הוא 24 קילו־וולט.','1','20'],
[573,'current','זרם מרבי ברשת תלת־מופעית','הגרף נותן הספק מדומה. נשתמש בביטוי הימני שבנוסחה.','0','20'],
[584.8,'current-calc','מתחילים במונה','מקלידים 10,000 קו״א במונה של השבר.','0','20'],
[590,'current-den','עוברים למכנה','המכנה כולו הוא מכפלה של שורש שלוש במתח.','0','20'],
[594,'current-root','יוצאים מהשורש','רק המספר שלוש נמצא בתוך השורש. לוחצים על החץ ימינה.','0','20'],
[598,'current-volts','כופלים במתח','כופלים ב־24 מחוץ לשורש וסוגרים את המכנה.','2','20'],
[605.5,'current-eq','מחשבים את המנה','קו״א חלקי קילו־וולט נותן אמפר.','2','20'],
[607.2,'current-value','זרם השיא','מתקבלים כ־240.56 אמפר בכל מוליך.','2:3','20'],
[613,'current-store','שומרים את הזרם','שומרים בזיכרון X את הערך המלא כדי להימנע מעיגול מוקדם.','3','20'],
[618,'loss','זמן הפסדי השיא','מחפשים כמה שעות בשיא היו גורמות לאותם הפסדי אנרגיה כמו השנה כולה.'],
[625,'loss-night','חוזרים למשמרת הלילה','באותו מתח, 30% מההספק המדומה המרבי נותנים 30% מזרם השיא.'],
[636.5,'loss-heat','למה המוליך מתחמם?','ההתנגדות גורמת לחימום. ״חיכוך״ הוא דימוי להעברת אנרגיה מהאלקטרונים לסריג החומר.','4','9'],
[641,'loss-square','מאתרים את ריבוע הזרם','בהפסד ההספק של קו תלת־מופעי מופיע הזרם בריבוע.','4','9'],
[655,'loss-ratio','משווים באותו קו','בשתי המדרגות יש אותה התנגדות ואותו מספר מופעים. נשאר יחס הזרמים בריבוע.','5','9'],
[662,'loss-nine','הפסד ההספק בלילה','באותו פרק זמן נוצרים רק 9% מהפסדי שעת שיא.','6','9'],
[669,'equivalent','שעות שקולות להפסדים','המתח קבוע ולכן אפשר לעבוד עם ההספקים המדומים שבגרף.','7','20'],
[677,'loss-form','הנוסחה המלאה בעמ׳ 20','כל הספק מדומה עולה בריבוע. משך הזמן נשאר בחזקה ראשונה.','7','20'],
[695.6,'loss-terms','מתאימים שעות לכל מדרגה','לוקחים את ארבע השורות מהטבלה השנתית, כולל יום המנוחה.','7','20'],
[704,'loss-open','מקלידים שבר אחד','במונה נחבר ארבע מכפלות. במכנה נציב את ריבוע השיא.','7','20'],
[715.1,'loss-one','המכפלה הראשונה','שלוש בריבוע כפול 1,872 שעות לילה.','7','20'],
[718.5,'loss-two','מוסיפים את הבוקר','עשר בריבוע כפול 2,808 שעות שיא.','7','20'],
[721.2,'loss-three','מוסיפים את הערב','אחת וחצי בריבוע כפול 2,808 שעות.','7','20'],
[725.4,'loss-rest','מוסיפים את יום המנוחה','חצי בריבוע כפול 1,248 שעות. סיימנו את המונה.','7','20'],
[731,'loss-den','עוברים למכנה','מחלקים את הסכום כולו בריבוע הספק השיא.','8','20'],
[735.5,'loss-hundred','עשר בריבוע הם מאה','מוודאים שכל ארבע המכפלות נמצאות מעל קו השבר.','9','20'],
[739,'loss-eq','מסכמים את המונה','מתקבל 304,278 במונה ו־100 במכנה.','9','20'],
[742.4,'loss-total','זמן הפסדי השיא','מתקבלות 3,042.78 שעות שקולות בשיא.','10','20'],
[748,'loss-check','בדיקת היגיון','בפועל יש 2,808 שעות בשיא. יתר העומסים מוסיפים 234.78 שעות שקולות.','10','20'],
[777.3,'rho-find','בוחרים התנגדות סגולית','החומר של מוליכי הקו נתון בתחילת השאלה.'],
[782,'rho','קוראים את השורה של חמרן','בעמוד 6 מסומן החמרן באותיות AL. החזקה מינוס אחת מציינת ערך הופכי.','11','6'],
[790,'rho-value','מציבים את השבר','משאירים את ההתנגדות הסגולית כשבר מדויק.','12','6'],
[797,'rho-metal','מבדילים בין שני החומרים','הערך אחד חלקי 57 שייך לנחושת. כאן נשתמש באחד חלקי 34 לחמרן.','12','6'],
[807,'rho-sag','מה קובע את בחירת החומר כאן?','חמרן נתון בשאלה. שקיעת מוליך ברשת עילית תלויה גם במפתח, במתיחה ובטמפרטורה.','12','6'],
[829.8,'parameters','מחיר ההקמה ליחידת חתך ואורך','המקדם x הוא 1,050 ש״ח לקילומטר רשת לכל ממ״ר.'],
[833,'price','מחיר האנרגיה','התעריף M הוא 0.64 ש״ח לקוט״ש.'],
[837,'interest','ריבית ופחת','שיעור ההוצאה השנתית הוא 13% ממחיר ההקמה.'],
[842,'balance','נקודת האיזון','במינימום העלות במודל הזה, הריבית והפחת השנתיים שווים לעלות ההפסדים.','13','20'],
[858.5,'length','מדוע אין אורך בנוסחת החתך?','הכפלת אורך הקו מכפילה גם את מחיר ההקמה וגם את הפסדי הקו. המינימום נשאר באותו חתך.','13','20'],
[885.9,'kelvin-formula','מציבים בנוסחת קלווין','נשמור על המבנה המודפס בעמ׳ 20. השורש מקיף את כל השבר.','13','20'],
[889,'kelvin-root','פותחים שורש ושבר','נכנסים לתבנית השבר בתוך השורש.','13','20'],
[894,'kelvin-i','מציבים את זרם השיא','מכפילים שלוש בריבוע הזרם ששמרנו בזיכרון X.','13','20'],
[900,'kelvin-100','משאירים 100 במונה','הגורם הזה מאפשר להציב את מספר האחוזים כפי שניתן.','13','20'],
[902,'kelvin-rho','כופלים בהתנגדות הסגולית','מכניסים למונה את השבר אחד חלקי 34 בסוגריים.','13','20'],
[905,'kelvin-time','כופלים בזמן הפסדי השיא','משתמשים ב־3,042.78 שעות שחישבנו מהטבלה.','13','20'],
[909,'kelvin-price','מסיימים את המונה','כופלים בתעריף 0.64 ש״ח לקוט״ש.','13','20'],
[912.3,'kelvin-calc','עוברים למכנה','מציבים 13 כפול 1,050 מתחת לקו השבר. הזרם מוצג מעוגל ומחושב במלוא הדיוק.','14','20'],
[918,'kelvin-close','בודקים את גבולות השורש','גם המונה וגם המכנה נמצאים בתוך השורש. לוחצים שווה.','14','20'],
[922.7,'kelvin-value','החתך הכלכלי','מתקבל חתך של כ־269.9 ממ״ר. שומרים את הערך המלא בזיכרון Y.','15','20'],
[928,'kelvin-percent','בדיקת האחוזים','במונה נשאר 100 ובמכנה 13. המרת האחוזים כבר כלולה בנוסחה.','14','20'],
[947,'continuous-area','מה התבקשנו למצוא?','החתך הכלכלי הוא ערך רציף. לא נדרש כאן לבחור חתך מסחרי.','15','20'],
[962,'density','צפיפות זרם כלכלית','מחלקים את הזרם המרבי בחתך הכלכלי של מוליך אחד.','16','20'],
[972,'density-calc','מציבים את שני הערכים','מחלקים את הערך השמור בזיכרון X בערך השמור בזיכרון Y.','17','20'],
[977.55,'density-value','אמפר לכל ממ״ר','מתקבלים כ־0.891 אמפר לממ״ר בשיא.','18','20'],
[982.5,'load-check','מה אפשר להסיק מהצפיפות?','צפיפות קטנה מאמפר אחד לממ״ר אינה מוכיחה שהקו מתאים. צריך לבדוק כושר העמסה לפי תנאי ההתקנה.','18','20'],
[993.1,'answer-a','תשובה א׳','החתך הכלכלי הוא כ־269.9 ממ״ר וצפיפות הזרם כ־0.891 אמפר לממ״ר.','18','20'],
[1009,'ask-b','ב׳ · עלות צריכת האנרגיה הפעילה','נחשב את צריכת המפעל לפי שטחי המלבנים בגרף. הפסדי הקו אינם חלק מהסכום המבוקש.'],
[1045.2,'active','מבודדים את ההספק הפעיל','לוקחים את גודל ההספק המדומה בביטוי עם הקוסינוס. הביטוי עם הסינוס אינו מוגדר בזווית אפס.','19','6'],
[1049,'active-times','כופלים את שני האגפים','הכפל במקדם ההספק מבטל את המכנה.','20:21','6'],
[1052.6,'active-factor','מקדם ההספק שווה לאחד','לכן בכל מדרגה מתקבל אותו ערך מספרי במגה־ואט כמו במגה־וולט־אמפר.','22','6'],
[1059.59,'active-one','דוגמה להמרה','מגה־וולט־אמפר אחד במקדם הספק אחד נותן מגה־ואט אחד.','23','6'],
[1067.26,'energy-day','אנרגיה היא שטח מתחת לגרף','נכפול את ההספק הפעיל בכל משמרת במשך שלה בשעות ונחבר.','24','20'],
[1074.65,'energy-one','מלבן ראשון','שלושה מגה־ואט במשך שש שעות.','24','20'],
[1081.22,'energy-two','מלבן שני','עשרה מגה־ואט במשך תשע שעות.','24','20'],
[1084.64,'energy-three','מלבן שלישי','מגה־ואט וחצי במשך תשע שעות נוספות.','25','20'],
[1090.05,'energy-sum','מחברים את שלושת השטחים','היחידות הן מגה־ואט־שעה. כל משמרת נספרת פעם אחת.','25','20'],
[1096.39,'energy-daily','צריכה ביום עבודה','שלוש המשמרות יחד צורכות 121.5 מגה־ואט־שעה.','26','20'],
[1099.71,'energy-work','מיום אחד לשנת עבודה','נכפיל את הצריכה היומית במספר ימי העבודה שחישבנו.','26','20'],
[1106.35,'energy-multiply','כופלים ב־312 ימים','העומס של יום המנוחה יחושב בנפרד.','27','20'],
[1109.1,'energy-year','צריכה בימי העבודה','כל ימי העבודה יחד צורכים 37,908 מגה־ואט־שעה.','28','20'],
[1116.23,'rest-day','צריכה ביום מנוחה','בכל יום מנוחה ההספק קבוע במשך יממה.','24','20'],
[1121.83,'rest-product','מחשבים יממה אחת','חצי מגה־ואט כפול 24 שעות.','29','20'],
[1127.32,'rest-value','צריכת יממה במנוחה','מתקבלות 12 מגה־ואט־שעה.','30','20'],
[1129.08,'energy-rest','כופלים ב־52','לפי השאלה יש בדיוק יום מנוחה אחד בכל שבוע.','31','20'],
[1132.97,'rest-year','צריכה בימי המנוחה','52 היממות כבר כוללות את כל שעות המנוחה בשאלה. מתקבלות 624 מגה־ואט־שעה.','32','20'],
[1137.4,'energy-total','מחברים את שתי קבוצות הימים','מצרפים את הצריכה בימי המנוחה לצריכה בימי העבודה.','33','20'],
[1146.6,'energy-value','צריכה שנתית','מתקבלות 38,532 מגה־ואט־שעה בכל 52 השבועות.','34','20'],
[1154.26,'convert','בודקים את יחידות התעריף','מחיר האנרגיה נתון בשקלים לקוט״ש. מגה־ואט־שעה אחד שווה לאלף קוט״ש.','34','20'],
[1167.57,'convert-kilo','כופלים באלף','עוברים ממגה־ואט־שעה לקילוואט־שעה.','35'],
[1174.05,'converted','הצריכה בקוט״ש','כעת יחידת האנרגיה מתאימה לזו של המחיר בשאלה.','36'],
[1178.49,'bill','מכפילים בתעריף הנתון','כל קוט״ש עולה 0.64 ש״ח. המכפלה נותנת את התשלום בשקלים.','37:38'],
[1185.27,'bill-value','חשבון האנרגיה השנתי','מתקבל תשלום שנתי של 24,660,480 ש״ח.','39'],
[1196.72,'answer-b','תשובה ב׳','העלות היא 24,660,480 ש״ח לצריכת המפעל ב־52 השבועות הנתונים.','39'],
[1221.142,'tv','בדיקה · זמן ניצול השיא','כמה שעות בהספק המרבי יתנו את אותה אנרגיה פעילה שנתית?','40','20'],
[1234.062,'tv-divide','מחלקים את הצריכה בשיא','מגה־ואט־שעה חלקי מגה־ואט נותן שעות.','41','20'],
[1242.742,'tv-value','זמן ניצול השיא','מתקבלות 3,853.2 שעות, כ־3,853 שעות שלמות.','42','20'],
[1246.268,'compare-times','משווים בין שני הזמנים','זמן ניצול השיא מתאר צריכה. זמן הפסדי השיא מתאר חימום בקו.','42','20'],
[1251.718,'compare-linear','צריכה לפי הספק','בחצי מהספק השיא, אותה שעה תורמת חצי מהאנרגיה.','24','20'],
[1258.608,'compare-square','הפסדים לפי ריבוע הזרם','בחצי מהזרם, באותה התנגדות, ההפסדים באותה שעה קטנים לרבע.','4','9'],
[1263.768,'compare-night','חוזרים למשמרת הלילה','30% מההספק בשיא נותנים באותה שעה רק 9% מהפסדי השיא.','6','9'],
[1276.459,'ask-c','ג׳ · איך החתך משפיע על עלות ההקמה?','חוזרים למחיר ההשקעה הנתון מתחת לגרף.'],
[1286.659,'build-word','מחפשים עלות הקמה','זהו מחיר חד־פעמי של הקמת הרשת.'],
[1289.357,'build-length','אורך הרשת','אורך הקו שניתן בשאלה הוא 15 ק״מ.'],
[1297.517,'build-rate','מחיר לקילומטר רשת','לכל קילומטר משלמים 1,050 ש״ח כפול החתך בממ״ר.'],
[1304.167,'build','מחיר הקו כולו','כופלים את מחיר הקילומטר באורך הקו.','45'],
[1311.017,'build-sub','מציבים את אורך הקו','משאירים את שטח החתך בתור משתנה.','46'],
[1314.327,'build-slope','יחס ישר לשטח החתך','כל ממ״ר נוסף מייקר את ההקמה ב־15,750 ש״ח.','47'],
[1330.927,'build-example','דוגמה לשינוי החתך','נשווה בין 240 ל־300 ממ״ר באותו אורך.','47'],
[1336.757,'build-diff','מחשבים את הפרש השטחים','התוספת היא 60 ממ״ר. נכפיל במחיר לכל ממ״ר נוסף.','48'],
[1343.177,'build-added','תוספת המחיר בדוגמה','הגדלת החתך ב־60 ממ״ר מייקרת את הקמת הקו ב־945,000 ש״ח.','49'],
[1352.137,'build-why','מדוע אין כפל בשלוש?','המחיר כבר נתון לקילומטר רשת שלמה.','46:47'],
[1366.437,'build-interest','האם צריך להכפיל ב־13%?','שיעור הריבית והפחת משמש לחישוב הוצאה שנתית בלבד.','47'],
[1381.177,'answer-c','תשובה ג׳','עלות ההקמה שווה ל־15,750 ש״ח כפול החתך בממ״ר.','47'],
[1399.937,'summary','סיכום שלושת הסעיפים','בדקו את יחידות המידה ואת המשמעות של כל תוצאה.'],
[1438.917,'rules','שלושה כללים לבחינה','שומרים את החתך הרציף, סופרים 52 שבועות וממירים את הצריכה לקוט״ש לפני הכפל במחיר.'],
[1473.357,'flatten','למחשבה · משטחים את הגרף','מה יקרה אם נפזר את אותה אנרגיה של יום עבודה באופן אחיד על פני היממה?','43','20'],
[1493.007,'flatten-mean','אותה אנרגיה ב־24 שעות','מחלקים 121.5 מגה־ואט־שעה ב־24 שעות. העומס הקבוע יהיה 5.0625 מגה־ואט.','44','20'],
[1506.057,'flatten-heat','מה יקרה לחימום?','באותה התנגדות, השפעת השיאים על ההפסדים גדלה לפי ריבוע הזרם.','4','9'],
[1519.327,'flatten-result','החתך הכלכלי יקטן','באותה צריכה, פיזור אחיד של העומס מקטין את סכום ריבועי הזרמים המשוקללים בזמן ואת החתך הכלכלי.','13','20'],
[1530.147,'end','סיימנו','חזרו על טבלת השעות, על ההבדל בין צריכה להפסדים ועל הצבת האחוזים בחוק קלווין.']
];
export const sections=[['intro','פתיחה'],['ask-a','א׳'],['ask-b','ב׳'],['ask-c','ג׳'],['summary','סיכום']];
export const notes=['269.9 ממ״ר · 0.891 A/mm²','38,532,000 קוט״ש · 24,660,480 ש״ח','כל ממ״ר נוסף מייקר הקמה ב־15,750 ש״ח'];
export const quizzes={
'separate-rest':['האם מוסיפים 0.5 MVA למדרגת הלילה?','לא','כן','זו מדרגה של יום מנוחה נפרד.'],
'days':['כמה ימים לפי הנתון?','365','364','52×7=364 ימים.',1],
'loss-square':['ב־30% מהזרם, כמה הפסדים?','30%','9%','הזרם בריבוע.',1],
'loss-check':['זמן הפסדים שקול חייב להיות גדול מ־2,808?','כן','לא','גם בעומסים החלקיים נוצרים הפסדים.'],
'parameters':['כאשר בנוסחה יש 100 במונה, מה מציבים במכנה?','13','1.3','הגורם 100 בנוסחה כבר ממיר את האחוזים.'],
'density':['האם הצפיפות הכלכלית לבדה מוכיחה בטיחות?','כן','לא','יש לבדוק העמסה, מפל מתח והגנות.',1],
'convert':['כמה קוט״ש יש ב־1 MWh?','100','1,000','מגה ל־קילו: פי אלף.',1],
'compare-times':['מה גדול יותר בעומסים הנתונים?','Tᵥ','Tₘₐₓ','בצריכה משקל ליניארי, בהפסדים ריבועי.'],
'build-why':['האם מכפילים עלות הקמה ב־13%?','כן','לא','13% הם ריבית ופחת שנתיים.',1]};
// Keep the table and graph in the same order as the source paper.
const periods=[[0,6,3],[6,15,10],[15,24,1.5]];
const tableIds=new Set(rows.filter(([at])=>at>=229.4&&at<=453.4).map(r=>r[1]));
const graphIds=new Set(rows.filter(([at])=>at>=10&&at<=31||at>=158.8&&at<=222.4).map(r=>r[1]));
const inOrder=(id,list)=>list.split(' ').indexOf(id);
export function marks(id){
 const head=[8,38,681,124],graph=[145,182,401,230],costs=[183,458,505,144];
 const specific={
 'given-line':[345,38,343,25],'given-voltage':[379,38,90,25],'given-pf':[0,40,350,48],
 'given-week':[265,89,424,24],'given-rest':[367,114,322,24],'given-graph':graph,
 'period-one':[202,308,62,74],'period-two':[252,232,85,149],'period-three':[325,337,88,45],
 'cost-rate':[183,460,506,32],'cost-area':[362,490,326,26],'cost-length':[530,516,155,26],
 'cost-percent':[223,545,464,26],'cost-energy':[322,573,366,27]
 };
 const area=[55,627,608,26],energy=[284,652,378,27],build=[123,677,539,27];
 let r=specific[id]||head;
 if(!specific[id]){
  if(id.startsWith('peak')||id.startsWith('current'))r=id==='peak-volts'?specific['given-voltage']:specific['period-two'];
  else if(id.startsWith('build')||id==='answer-c')r=id==='build-length'?specific['cost-length']:specific['cost-rate'];
  else if(id.startsWith('cost')||id.startsWith('kelvin')||['parameters','interest','price','balance','length','overview'].includes(id))
   r=id==='cost-km'||id==='parameters'?specific['cost-rate']:id==='price'?specific['cost-energy']:id==='interest'?specific['cost-percent']:id==='length'?specific['cost-length']:costs;
  else if(id.startsWith('rho'))r=specific['given-line'];
  else if(id.startsWith('ask-a')||id.startsWith('density')||['answer-a','load-check','continuous-area','section-size'].includes(id))r=area;
  else if(id.startsWith('active'))r=specific['given-pf'];
  else if(id==='ask-c')r=build;
  else if(id==='ask-b'||id==='answer-b'||id.startsWith('tv')||id.startsWith('convert')||id.startsWith('compare')||id.startsWith('energy-'))r=energy;
  else if(id.startsWith('bill'))r=specific['cost-energy'];
  else if(id.includes('rest')||tableIds.has(id))r=specific['given-rest'];
  else if(graphIds.has(id)||id.startsWith('loss')||id.startsWith('flatten')||id==='equivalent')r=graph;
 }
 return [[0,highlight(r)]];
}

function day(id,t){
 if(['night','night-test','square-intro','square-check'].includes(id)){
  const loss=id==='square-intro'||id==='square-check',answer=id==='square-check';
  let out=text(360,45,'משמרת הלילה לעומת שעת השיא',gold,32);
  ['עומס','הפסד הספק'].forEach((title,i)=>{
   const y=108+i*157,w=465;
   out+=text(118,y+7,title,i?pink:sky,28)+text(118,y+55,'שיא',pale,25)+text(118,y+94,'לילה',pale,25);
   out+=box(205,y+25,w,34,'#344d65')+text(435,y+51,'100%',pale,25)+box(205,y+65,w,34,'#173448');
   if(!i||loss)out+=box(205,y+65,w*(i ? .09 : .30)*(id==='night'||i&&id==='square-intro'?lerp(t,0,1.25):1),34,i?pink:sky,'none',6);
   out+=text(i?310:403,y+91,i?answer?'9%':'?':'30%',i?pink:sky,28);
  });
  return out+text(360,411,loss?'הפסד ההספק תלוי בריבוע הזרם':'המתח והתנגדות הקו קבועים',mint,26);
 }
 const sq=['loss','loss-square','equivalent','loss-terms'].includes(id),energy=id==='energy-day',flat=id.startsWith('flatten'),x=78,y=342,w=594,h=231;
 let out=text(360,34,sq?'אחוז מהפסד השיא':energy?'שטח מלבן = אנרגיה (MWh)':flat?'אותה אנרגיה · פחות שיאים':'יום עבודה · עומס (MVA)',gold,31)+path('M78 75V342H680',dim,3);
 [0,6,15,24].forEach(v=>{const X=x+w*v/24;out+=text(X,375,String(v),sky,25)+line(X,y,X,y+8,dim,3)});
 const wanted=id==='period-one'?0:id==='period-two'||id==='peak'?1:id==='period-three'?2:-1;
 const intro=id.startsWith('axes')||id.startsWith('period');
 periods.forEach(([a,b,s],i)=>{
  const X=x+w*a/24,W=w*(b-a)/24,H=h*(sq?(s/10)**2:s/10),color=wanted<0||wanted===i?mint:dim;
  const p=!intro || id==='axes'||id==='period-sum'||wanted===i?lerp(t,.22*i,1.3):1;
  out+=box(X,y-H*p,W,H*p,color,'none',0)+line(X,y-H,X+W,y-H,color,4)+text(X+W/2,y-H-11,energy?String(s*(b-a)):sq?(s===1.5?'2.25%':(s/10)**2*100+'%'):String(s),pale,28);
  if(intro&&i<2){
   const show=id==='periods-6'&&i===0||id==='periods-15'||wanted>=0||id==='period-sum';
   if(show){
    const k=(i===0&&id==='periods-6'||i===1&&id==='periods-15')?lerp(t,0,1):1;
    out+=line(X+W,83,X+W,83+259*k,gold,4,'stroke-dasharray="7 6"');
   }
  }else if(wanted===i&&!intro)out+=line(X+W,85,X+W,y,gold,2,'stroke-dasharray="6 6"');
 });
 if(id==='axes-time')out+=arrow(x,y,x+w,y,gold,t,0,5);
 if(id==='axes-power')out+=arrow(x,y,x,71,gold,t,0,5);
 if(flat){const Y=y-h*5.0625/10;out+=line(x,Y,x+w*lerp(t,0,2),Y,gold,5,'stroke-dasharray="10 6"')+text(470,Y-12,'5.0625 MW',gold,26);}
 const footer=intro&&id!=='period-sum'?(wanted>=0?['6 − 0 = 6 h','15 − 6 = 9 h','24 − 15 = 9 h'][wanted]:'שעות ביממה'):
  energy?'18 + 90 + 13.5 = 121.5 MWh':sq?'הפסד ההספק תלוי בריבוע הזרם':'6 h  +  9 h  +  9 h  =  24 h';
 return out+text(360,414,footer,mint,28);
}

function weekly(id,t){
 if(['separate-rest','rest-load','rest','rest-box'].includes(id)){
  const show=id==='rest'||id==='rest-box';
  let out=text(360,47,'שני סוגי ימים · אותו סולם הספק',gold,30);
  for(let i=0;i<2;i++){
   const x=i?397:41,w=277,y=323,col=i?gold:sky;
   out+=text(x+w/2,99,i?'יום מנוחה':'יום עבודה',col,30)+path('M'+x+' 137V323h'+w,dim,3);
   for(const v of [0,24])out+=text(x+w*v/24,354,v,pale,25);
   if(!i){
    for(const [a,b,s] of periods){
     const top=y-17*s,left=x+w*a/24,width=w*(b-a)/24;
     out+=box(left,top,width,y-top,sky+'45','none',0)+line(left,top,left+width,top,sky,5)+text(left+width/2,top-11,s,sky,25);
    }
   }else if(show){
    const right=x+w*(id==='rest-box'?lerp(t,0,1.7):1);
    out+=box(x,y-8.5,right-x,8.5,col,'none',0)+text(x+w/2,290,'0.5 MVA',col,28);
   }else out+=text(x+w/2,245,id==='rest-load'?'0.5 MVA':'?',gold,33);
  }
  return out+text(360,409,'שעות ביממה',pale,25);
 }
 const cycle=['week-work','week-rest','week','week-count','week-multiply','work-days','rest-days','days','days-check'];
 if(cycle.includes(id)){
  const n=cycle.indexOf(id);
  let out=text(360,43,n<2?'שבוע אחד':'52 שבועות בשנה הנתונה',gold,32);
  for(let i=0;i<7;i++){
   const x=(n===0?70:22)+i*97,col=i===6?gold:sky;
   if(i===6&&n===0)continue;
   out+=box(x,74,89,162,'#173448',col)+text(x+44,111,String(i+1),pale,26);
   const h=n===0||n===2?lerp(t,.16*i,.7):1;
   if(i===6)out+=box(x+8,215,73*(n===1?lerp(t,0,1):1),5,col,'none',0);
   else out+=path('M'+(x+8)+' 219v-'+24*h+'h18v-'+56*h+'h27v'+68*h+'h28v'+12*h,col,4);
   out+=text(x+44,269,i===6?'מנוחה':'עבודה',col,22);
  }
  if(n<4)return out+text(360,358,n===0?'שישה ימי עבודה':'שישה ימי עבודה ויום מנוחה אחד',sky,30);
  out+=text(n<6?360:192,333,n===4?'52 × 6 = ?':'52 × 6 = 312',sky,33);
  if(n>=6)out+=text(529,333,'52 × 1 = 52',gold,33);
  if(n>=7)out+=text(360,400,n===7?'312 + 52 = 364':'52 × 7 = 364',mint,34);
  return out;
 }
 const active=/^(hours|multiply|annual)([1-4])$/.exec(id);
 const current=id==='rest-count'?3:active?Number(active[2])-1:-1;
 const planning=['table-plan','table-rows','table','table-head'].includes(id);
 const completed=current>=0?current+Number(active?.[1]==='annual'):planning?0:4;
 const add=id==='hours-add'?[1.2,2.9,5.1,7].filter(d=>t>=d).length:0;
 const values=[['00–06','3','6','1,872'],['06–15','10','9','2,808'],['15–24','1.5','9','2,808'],['מנוחה','0.5','24','1,248']];
 let out='';
 ['תקופה','MVA','שעות ביום','שעות בשנה'].forEach((name,i)=>{
  const x=[91,250,407,603][i];
  if(id==='table-head')out+=box(x-61,60,122*lerp(t,.94*i,.8),5,gold);
  out+=text(x,49,name,sky,26);
 });
 values.forEach((r,j)=>r.forEach((v,i)=>{
  const x=[5,183,321,503][i],w=[172,132,176,200][i],y=72+69*j;
  const focus=j===current,seen=j<completed;
  const c=focus||i===3&&(id==='hours-audit'||j<add)?gold:seen?mint:pale;
  let value=i===3&&!seen?'?':focus&&i===1?v+' MVA':v;
  if(planning||!seen&&!focus)value=i===0&&id!=='table-plan'?v:'';
  if(i===3&&focus&&active?.[1]==='multiply')value=r[2]+' × '+(j<3?312:52);
  out+=box(x,y,w,60,c===gold?'#3b3420':'#173448',focus||seen?c:'none')+text(x+w/2,y+38,value,c,26);
  if(focus&&i===(active?.[1]==='hours'?1:3))out+=line(x+10,y+51,x+10+(w-20)*lerp(t),y+51,gold,3);
  if(planning&&id==='table-rows')out+=box(x,y+56,w*lerp(t,.9*j,.65),4,j===3?gold:sky);
 }));
 let footer='312 ימי עבודה · 52 ימי מנוחה';
 if(id==='table-plan'||id==='table-rows')footer='שלוש משמרות ויום מנוחה';
 if(id==='hours-audit')footer='סכום השעות השנתיות';
 if(id==='hours-add')footer=add?values.slice(0,add).map(v=>v[3]).join(' + '):'מחברים את ארבע השורות';
 if(id==='hours-total')footer='8,736 h';
 if(id==='hours-verify')footer='52 × 7 × 24';
 if(id==='hours-match')footer='52 × 7 × 24 = 8,736 h';
 if(id==='rest-day')footer='0.5 MW × 24 h = 12 MWh';
 if(id==='energy-rest')footer='0.5 × 1,248 = 624 MWh';
 if(id==='loss-rest')footer='(0.5 / 10)² × 1,248 = 3.12 h';
 return out+text(360,403,footer,gold,27);
}

function kelvin(id,t){
 const x=80,y=345,w=588,h=260,X=a=>x+(a-.35)*w/2.1,Y=v=>y-v*h/4;
 let out=text(360,36,'עלות שנתית יחסית · חוק קלווין',gold,31)+path('M80 64V345H683',dim,3)+text(670,376,'A',sky,25)+text(77,60,'₪/y',sky,25);
 const stages=['kelvin-rule','kelvin-cost','kelvin-rate','kelvin-loss','kelvin-sum','kelvin-min'];
 const stage=stages.indexOf(id),curves=[a=>a,a=>1/a,a=>a+1/a],colors=[sky,pink,mint];
 curves.forEach((fn,i)=>{
  const start=[1,3,4][i];
  if(stage>=0&&stage<start)return;
  const k=stage===start||stage<0?lerp(t,0,2.5):1;
  const pts=Array.from({length:90},(_,j)=>{const a=.35+2.1*k*j/89;return [X(a),Y(fn(a))]});
  out+=path('M'+pts.map(p=>p.join(' ')).join('L'),colors[i],5)+text([130,358,583][i],410,['ריבית ופחת','הפסדים','סך הכול'][i],colors[i],25);
 });
 if(stage===0)out+=text(365,202,'כיצד החתך משפיע על העלות?',sky,30);
 if(stage===2)out+=text(363,136,'13% ממחיר ההקמה בכל שנה',sky,30);
 if(stage===5||stage<0&&t>1){
  const k=lerp(t,0,1.2);
  out+=line(X(1),y,X(1),y+(Y(2)-y)*k,gold,3,'stroke-dasharray="6 5"')+dot(X(1),Y(1),pale,7)+text(X(1),375,'Aₒₚₜ',gold,25);
  if(k>.85)out+=dot(X(1),Y(2),gold,8);
 }
 return out;
}
function cross(id,t){
 const a=id==='section-size'?lerp(t,0,3):1,r=54+22*a;
 let out=text(360,43,'אותו זרם · חתכים שונים',gold,31);
 [[182,54],[532,r]].forEach(([x,r],i)=>{out+=`<circle cx="${x}" cy="177" r="${r}" fill="#21475e" stroke="${i?mint:sky}" stroke-width="5"/>`+arrow(x-r-35,177,x+r+35,177,gold,t,.3)+text(x,294,i?'חתך גדול':'חתך קטן',i?mint:sky,28);});
 return out+text(360,367,'A ↑    ·    R ↓    ·    מחיר הקמה ↑',gold,28);
}

// Each step is drawn from its own cue even after pausing or seeking.
function fraction(t,title,left,numer,den,key,root=false){
 const x=root?168:144;
 let out=text(360,45,title,gold,31)+box(17,76,686,237,'#102636',dim)
  +text(77,211,left,pale,31)+line(x,216,659,216,sky,4);
 if(root)out+=path('M102 213h13l16 73 25-185h523',pale,4);
 numer.forEach((s,i)=>{out+=text((x+659)/2,149+i*48,s,i===numer.length-1&&!den?gold:pale,30)});
 if(den)out+=text((x+659)/2,272,den,gold,34);
 return out+box(75,336,570,73,'#173448',sky)+text(360,384,key,mint,31)
  +line(97,399,97+526*lerp(t,0,1.2),399,sky,3);
}
function lossTime(id,t){
 const terms=['3² × 1,872','10² × 2,808','1.5² × 2,808','0.5² × 1,248'];
 const step=inOrder(id,'loss-open loss-one loss-two loss-three loss-rest loss-den loss-hundred loss-eq');
 const top=[];
 if(step>=1)top.push(terms.slice(0,Math.min(2,step)).join(' + '));
 if(step>=3)top.push('+ '+terms.slice(2,step).join(' + '));
 const input=[ '□ ÷ □','3 x² × 1,872','+ 10 x² × 2,808','+ 1.5 x² × 2,808','+ 0.5 x² × 1,248','↓  10 x²','10² = 100','=' ];
 return fraction(t,'ארבע תקופות · מכנה אחד','Tₘₐₓ =',step===7?['304,278']:top,step>=6?'100':step===5?'10²':'',input[step]);
}
function area(id,t){
 const step=inOrder(id,'kelvin-root kelvin-i kelvin-100 kelvin-rho kelvin-time kelvin-price kelvin-calc kelvin-close kelvin-value kelvin-percent');
 const input=['√    □ ÷ □','3 × X x²','× 100','× (1 ÷ 34)','× 3,042.78','× 0.64','↓  13 × 1,050','→   =','269.9 mm²','100 ÷ 13'];
 const top=[];
 if(step>=1)top.push('3 × 240.56²'+(step>=2?' × 100':'')+(step>=3?' × (1/34)':''));
 if(step>=4)top.push('× 3,042.78'+(step>=5?' × 0.64':''));
 return fraction(t,'חוק קלווין · חתך כלכלי','A ≈',top,step>=6?'13 × 1,050':'',input[step],true);
}
function current(id,t){
 const step=inOrder(id,'current-calc current-den current-root current-volts current-eq current-value current-store');
 if(step<0)return text(360,42,'שיא · הזנה תלת־מופעית',gold,32)+[0,1,2].map(i=>flow('M90 '+(104+i*63)+'H530',t,[sky,mint,gold][i])).join('')+box(530,75,165,190,'#173448',mint)+text(612,156,'10 MVA',mint,27)+text(612,196,'24 kV',sky,27)+text(360,356,'Iₘₐₓ = ?',mint,37);
 return fraction(t,'זרם בשיא · אמפר','Iₘₐₓ =',['10,000'],step<2?'':step===2?'√3':'√3 × 24',
  ['10,000','↓','√ 3 →','× 24','=', '240.56 A','STO   X'][step]);
}
function energyDay(id,t){
 const step=inOrder(id,'energy-day energy-one energy-two energy-three energy-sum energy-daily');
 let out=text(360,45,'הספק פעיל (MW) × זמן (h)',gold,30)+path('M64 74V323H665',dim,3);
 periods.forEach(([a,b,p],i)=>{
  const x=64+25*a,w=25*(b-a),h=228*p/10,done=i<step,c=done?mint:dim;
  const k=step===i+1?lerp(t,0,1.2):1;
  out+=box(x,323-h,w,h,'#14293d',c,1);
  if(done)out+=box(x,323-h,w*k,h,'#1e655c',c,1);
  out+=text(x+w/2,311-h,done?p+' × '+(b-a):String(p),done?gold:pale,27);
 });
 for(const hour of [0,6,15,24])out+=text(64+hour*25,355,String(hour),sky,26);
 const totals=['','18','18 + 90','18 + 90 + 13.5','18 + 90 + 13.5','18 + 90 + 13.5 = 121.5'];
 return out+text(360,407,step?totals[step]+' MWh':'ציר הזמן בשעות',mint,29);
}
function costLine(id,t){
 const x=70,y=332,w=575;
 const result=['build-slope','build-example','build-diff','build-added','build-why','build-interest','answer-c'].includes(id);
 let out=text(360,42,'מחיר הקמה (ש״ח)',gold,32)+path('M70 75V332H665',dim,3)+arrow(x,y,x+w,y-256,mint,t,0,5)+text(666,365,'A',sky,25);
 if(['build-example','build-diff','build-added'].includes(id))
  [240,300].forEach((a,i)=>{
   const X=x+w*a/330,Y=y-256*a/330;
   out+=line(X,y,X,Y,dim,2,'stroke-dasharray="6 6"')+dot(X,Y,i?gold:sky,8)+text(X,365,String(a),pale,25);
   if(id==='build-added')out+=text(X-85,Y-15,i?'4,725,000':'3,780,000',i?gold:sky,24);
  });
 return out+text(360,414,id==='build-added'?'ΔC = 945,000 ₪':id==='build-diff'?'300 − 240 = 60 mm²':result?'C = 15,750 × A':id==='build-sub'?'C = 15 × 1,050 × A':'C = ℓ × x × A',mint,30);
}
function material(id,t){
 const show=['rho-metal','rho-sag'].includes(id);
 let out=text(360,43,'התנגדות סגולית · Ω·mm²/m',gold,31);
 for(const [x,label,c,value] of [[182,'חמרן',mint,'1/34'],[538,'נחושת',sky,'1/57']]){
  out+=box(x-128,85,256,245,'#173448',c)+text(x,137,label,c,33)+flow('M'+(x-85)+' 207h170',t,c);
  if(x===182||show)out+=text(x,296,x===182&&id==='rho'?'34⁻¹':value,pale,39);
 }
 return out+text(360,393,'חומר המוליך בשאלה הוא חמרן',mint,28);
}
function active(id,t){
 const n=inOrder(id,'active active-times active-factor active-one');
 let out=text(360,44,'מהספק מדומה להספק פעיל',gold,32);
 out+=box(36,112,201,136,'#193745',sky)+box(486,112,201,136,'#193745',mint);
 out+=text(137,170,'|S|',sky,32)+text(137,218,n===3?'1 MVA':'MVA',pale,30);
 out+=text(586,170,'P',mint,32)+text(586,218,n===3?'1 MW':'MW',pale,30);
 out+=arrow(252,180,470,180,gold,t,0,6)+text(360,150,n>=2?'× 1':'× cos φ',gold,30);
 return out+text(360,342,n===0?'|S| = P / cos φ':n===1?'|S| × cos φ = P':n===2?'P = |S| × 1':'1 MVA × 1  →  1 MW',pale,34);
}

export function draw(id,t,images){
 if(id==='given-graph')return lens(images[0],...sizes[0],[134,177,418,245],marks(id)[0][1]);
 if(id==='intro'||id==='prepare'||id.startsWith('given')||id.startsWith('ask')||id.startsWith('cost-')||['build-word','build-length','build-rate','parameters','price','interest','rho-find'].includes(id))
  return lens(images[0],...sizes[0],id.startsWith('ask')?[5,615,690,90]:id.startsWith('cost-')||id.startsWith('build-')||['parameters','price','interest'].includes(id)?[175,452,517,156]:[5,8,690,157],marks(id)[0][1]);
 if(graphIds.has(id)||id==='peak'||id==='flatten-mean'||id==='flatten-result'||id==='flatten-heat')return day(id,t);
 if(id==='flatten')return day('axes',t);
 if(tableIds.has(id))return weekly(id,t);
 if(id.startsWith('rho'))return material(id,t);
 if(['section-size','continuous-area','answer-a','load-check'].includes(id))return cross(id,t)+text(360,414,id==='load-check'||id==='answer-a'?'j = 0.891 A/mm²':id==='continuous-area'?'A = 269.9 mm²':'',mint,28);
 if(id==='overview'||id==='balance'||inOrder(id,'kelvin-rule kelvin-cost kelvin-rate kelvin-loss kelvin-sum kelvin-min kelvin-formula')>=0)return kelvin(id,t);
 if(id==='length')return text(360,46,'האורך מכפיל את שתי העלויות',gold,30)+flow('M70 118H340',t,sky)+text(205,96,'15 km',sky,26)+flow('M70 230H650',t,mint)+text(360,207,'30 km',mint,26)+text(360,326,'השקעה × 2  ·  הפסדים × 2',pale,32)+text(360,393,'החתך המיטבי לא משתנה',mint,28);
 if(id.startsWith('current')||id.startsWith('peak-'))return current(id,t);
 if(id.startsWith('kelvin-'))return area(id,t);
 if(id.startsWith('density'))return fraction(t,'צפיפות זרם כלכלית','jₑc =',[id==='density'?'Iₘₐₓ':'240.56'],id==='density'?'A':'269.90',id==='density-value'?'0.891 A/mm²':'X ÷ Y');
 if(['loss-total','loss-check'].includes(id))return bars([['שעות שיא','2808 h',2808,sky],['יתר העומסים','234.78 h',234.78,gold],['שקול הפסדים','3042.78 h',3042.78,mint]],t,3853.2);
 if(['loss','loss-night','loss-heat','loss-square','loss-ratio','loss-nine','compare-night'].includes(id))return day(id==='loss'||id==='loss-night'?'night':id==='loss-nine'||id==='compare-night'?'square-check':'square-intro',t);
 if(['equivalent','loss-form'].includes(id))return day('equivalent',t);
 if(id==='loss-terms')return weekly('hours-match',t);
 if(id.startsWith('loss-'))return lossTime(id,t);
 if(id.startsWith('active'))return active(id,t);
 if(inOrder(id,'energy-day energy-one energy-two energy-three energy-sum energy-daily')>=0)return energyDay(id,t);
 if(id==='energy-work'||id==='energy-multiply')return bars([['יום עבודה','121.5 MWh',121.5,sky]],t,121.5)+text(360,258,id==='energy-work'?'312 ימי עבודה':'121.5 × 312',gold,35);
 if(id==='rest-day'||id==='rest-product'||id==='rest-value'||id==='energy-rest')
  return text(360,47,'יום מנוחה · עומס קבוע',gold,34)+path('M76 88V304H650',dim,4)+box(76,227,568*lerp(t),77,'#1e655c',mint,1)+text(360,195,'0.5 MW',mint,32)+text(76,343,'0',sky,26)+text(644,343,'24 h',sky,26)+text(360,407,({'rest-day':'24 h','rest-product':'0.5 × 24','rest-value':'12 MWh','energy-rest':'12 MWh × 52'})[id],mint,30);
 if(['energy-year','rest-year','energy-total','energy-value','convert'].includes(id)){
  const count=id==='energy-year'?1:id==='energy-value'||id==='convert'?3:2;
  const energy=[['ימי עבודה','37,908 MWh',37908,sky],['ימי מנוחה','624 MWh',624,gold],['סך הכול','38,532 MWh',38532,mint]];
  return bars(energy.slice(0,count),t,38532)+(count===1?text(360,263,'121.5 MWh × 312',mint,35):'');
 }
 if(['convert-kilo','converted','bill','bill-value','answer-b'].includes(id)){
  const step=inOrder(id,'convert-kilo converted bill bill-value answer-b');
  return text(360,46,'מצריכה שנתית לתשלום',gold,32)+text(360,108,'38,532 MWh',sky,34)+arrow(159,120,159,197,sky,t)+text(360,162,'× 1,000',pale,28)
   +(step>0?text(360,221,'38,532,000 kWh',sky,36):'')+(step>1?arrow(159,244,159,334,mint,t)+text(360,293,'× 0.64 ₪/kWh',gold,30):'')+(step>2?text(360,390,'24,660,480 ₪',mint,42):'');
 }
 if(id==='tv'||id==='tv-divide')return fraction(t,'זמן ניצול השיא','Tᵥ =',[id==='tv'?'Wᵧₐ':'38,532'],id==='tv'?'Pₘₐₓ':'10','MWh ÷ MW  →  h');
 if(id==='tv-value'||id.startsWith('compare'))return bars([['ניצול השיא','3853.2 h',3853.2,sky],['הפסדי שיא','3042.78 h',3042.78,mint]],t,8736)+text(360,414,'צריכה לפי הספק · הפסדים לפי ריבוע הזרם',gold,27);
 if(id.startsWith('build')||id==='answer-c')return costLine(id,t);
 if(id==='rules')return text(360,57,'בדיקה לפני הגשה',gold,34)+['שומרים על החתך הרציף','סופרים 52 שבועות','מתאימים את היחידות לתעריף'].map((str,i)=>text(360,146+i*108,str,pale,31)+line(151,166+i*108,151+418*lerp(t,i*.5),166+i*108,mint,4)).join('');
 return text(360,55,'שלוש תוצאות',gold,34)+text(360,137,'א׳  269.9 mm² · 0.891 A/mm²',mint,31)+text(360,244,'ב׳  24,660,480 ₪',mint,37)+text(360,351,'ג׳  15,750 ₪ / mm²',mint,36);
}
