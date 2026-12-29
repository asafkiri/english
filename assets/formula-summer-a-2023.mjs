// Questionnaire 90624, Summer A 2023. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function summerA23Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2023-summer-a-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`X_s=\frac{U_n^2}{S_k}=\frac{400^2}{125\cdot10^6}`,
    r`X_s=0.00128\ \Omega=1.28\ \mathrm{m\Omega}`
  ], book + "3, 11–12 · הספק קצר וחוק אוהם",
    step("מתחילים בזרם",
      "הספק הקצר נתון לשלוש הפאזות. מחלקים במתח הקווי ובשורש שלוש כדי למצוא את זרם הייחוס.",
      r`I_k=\frac{S_k}{\sqrt3 U_n}`),
    step("עוברים לפאזה אחת",
      "לפי חוק אוהם מחלקים מתח פאזי בזרם. שני גורמי השורש מצטמצמים. כאן מזניחים את התנגדות הרשת.",
      r`X_s\simeq\frac{U_n/\sqrt3}{I_k}=\frac{U_n^2}{S_k}`,
      r`\frac{400^2}{125\cdot10^6}=0.00128\,\Omega=1.28\,\mathrm{m\Omega}`));

  add(1, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`Z_{TR}=\frac{6.2\cdot400^2}{100\cdot1\,250\,000}`,
    r`Z_{TR}=0.007936\ \Omega`,
    r`Z_{TR}=7.936\ \mathrm{m\Omega}`
  ], book + "12 · ניסוי קצר בשנאי",
    step("מה מציבים באחוז מתח הקצר?",
      "בניסוי קצר מגיעים לזרם הנקוב כשמפעילים 6.2 אחוזים מהמתח הנקוב. בנוסחה מציבים 6.2 במונה ומשאירים 100 במכנה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מחשבים באוהם ורק אז עוברים למיליאוהם",
      "מתח הקו הוא 400 וולט. הספק השנאי הוא 1,250,000 וולט־אמפר. כופלים את התוצאה באלף לקבלת מיליאוהם.",
      r`Z_{TR}=\frac{6.2\cdot400^2}{100\cdot1\,250\,000}`,
      r`Z_{TR}=0.007936\ \Omega`,
      r`Z_{TR}=7.936\ \mathrm{m\Omega}`));

  add(1, [
    r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
    r`R_{TR}=\frac{8600\cdot400^2}{(1\,250\,000)^2}`,
    r`R_{TR}=0.00088064\ \Omega`,
    r`R_{TR}=0.88064\ \mathrm{m\Omega}`
  ], book + "12 · הפסדי נחושת",
    step("מחלקים בין שלוש פאזות",
      "בכל פאזה החימום הוא ריבוע הזרם כפול ההתנגדות. ההפסד הנתון הוא הסכום בזרם נקוב.",
      r`\Delta P_{cu}=3I_n^2R_{TR}`, r`R_{TR}=\frac{\Delta P_{cu}}{3I_n^2}`),
    step("מאיפה הגיע ריבוע המתח?",
      "מציבים את הזרם הנקוב ומעלים בריבוע. הגורם 3 מצטמצם. כופלים ב־1,000 כדי להציג את התוצאה במיליאוהם.",
      r`3I_n^2=3\left(\frac{S_n}{\sqrt3U_n}\right)^2=\frac{S_n^2}{U_n^2}`,
      r`R_{TR}=\frac{8600\cdot400^2}{(1\,250\,000)^2}`,
      r`R_{TR}=0.00088064\ \Omega`,
      r`R_{TR}=0.88064\ \mathrm{m\Omega}`));

  add(1, [
    r`\begin{aligned}X_{TR}&=\sqrt{Z_{TR}^2-R_{TR}^2}\\[3pt]&=\sqrt{7.936^2-0.88064^2}\\[3pt]&\approx7.887\ \mathrm{m\Omega}\end{aligned}`
  ], book + "12 · משולש העכבות",
    step("מפרידים התנגדות והיגב",
      "ההתנגדות נמצאת על הציר הממשי וההיגב על הציר המדומה. גודל העכבה הוא היתר במשולש ישר זווית.",
      r`Z_{TR}^2=R_{TR}^2+X_{TR}^2`),
    step("מבודדים את ההיגב",
      "מחסרים ריבועים ומוציאים שורש חיובי כי השנאי השראתי.",
      r`X_{TR}=\sqrt{7.936^2-0.88064^2}\simeq7.887\,\mathrm{m\Omega}`));

  add(1, [
    r`Z_k=0.88064+j(1.28+7.887)`
  ], book + "12 · מסלול זרם הקצר",
    step("מחברים בטור",
      "אותו זרם עובר ברשת ובשנאי. מפלי המתח מסתכמים ולכן גם העכבות מסתכמות.",
      r`Z_k=jX_s+(R_T+jX_T)`),
    step("מחברים כל ציר בנפרד",
      "שני ההיגבים מצטרפים. את הגודל מחשבים רק בסוף.",
      r`Z_k\simeq0.88064+j9.167\quad[\mathrm{m\Omega}]`,
      r`\lvert Z_k\rvert\simeq0.0092092\,\Omega`));

  add(1, [
    r`\begin{aligned}I_{k,\max}&=\frac{1.1\,U_n}{\sqrt3\,|Z_k|}\\[3pt]&=\frac{1.1\cdot400}{\sqrt3\cdot0.0092092}\\[3pt]&\approx27\,585\ \mathrm A\end{aligned}`
  ], book + "11 · קצר תלת־פאזי מרבי",
    step("עוברים למתח פאזי",
      "העכבה שחושבה מייצגת פאזה אחת. מקדם המתח לחישוב המרבי כאן הוא 1.1.",
      r`U_{ph,\max}=\frac{1.1\cdot400}{\sqrt3}`),
    step("מחלקים לפי חוק אוהם",
      "מכניסים את גודל העכבה באוהם לקבלת אמפר. זה ערך יעיל.",
      r`I_{k,\max}=\frac{1.1\cdot400}{\sqrt3\cdot0.0092092}\simeq27.585\,kA`));

  add(1, [
    r`\varphi=\cos^{-1}(\mathrm{PF})`,
    r`S\angle\varphi=P+jQ`
  ], book + "6 · משולש ההספקים",
    step("מוצאים את הזווית",
      "במצב מעלות מפעילים קוסינוס הפוך על מקדם ההספק. לעומס השראתי זווית ההספק חיובית. לדוגמה בשורה הראשונה",
      r`\varphi=\cos^{-1}(0.85)\simeq31.79^\circ`,
      r`\underline S=250\angle31.79^\circ\simeq212.5+j131.70`),
    step("מחברים לפי רכיבים",
      "החלק הממשי הוא ההספק הפעיל והחלק המדומה הוא ההספק התגובתי. חוזרים על הפעולה לכל ארבעת העומסים.",
      r`P=S\cos\varphi,\quad Q=S\sin\varphi`,
      r`\sum\underline S\simeq564.1+j349.37\quad[\mathrm{kVA}]`));

  add(1, [
    r`Q_2=P\tan(\cos^{-1}0.94)`,
    r`\begin{aligned}Q_{C,400}&=Q_1-Q_2\\[3pt]&=349.37-204.74\\[3pt]&=144.63\ \mathrm{kvar}\end{aligned}`
  ], book + "16 · תיקון מקדם הספק",
    step("מה נשאר קבוע?",
      "הקבלים מספקים חלק מההספק התגובתי. ההספק הפעיל נשאר קבוע. במשולש ההספקים טנגנס הזווית הוא היחס בין הניצבים.",
      r`\tan\varphi_2=\frac{Q_2}{P}`,
      r`Q_2=564.1\tan(\cos^{-1}0.94)\simeq204.74\,\mathrm{kvar}`),
    step("כמה צריכים הקבלים לספק?",
      "מחסרים מהדרישה המקורית את הכמות שרוצים להשאיר לרשת.",
      r`Q_C=Q_1-Q_2\simeq144.63\,\mathrm{kvar}`));

  add(1, [
    r`Q_{C,480}=Q_{C,400}\left(\frac{480}{400}\right)^2`,
    r`144.63\left(\frac{480}{400}\right)^2\approx208.27\ \mathrm{kvar}`
  ], book + "16 · התאמת דירוג הקבל למתח העבודה",
    step("למה המתח בריבוע?",
      "זרם הקבל גדל ביחס ישר למתח. מכפילים שוב במתח כדי לקבל הספק תגובתי. מקדם החיבור, התדר והקיבול קבועים ביחס.",
      r`I_C=\omega CU,\qquad Q_C=UI_C=\omega CU^2`),
    step("מה ייכתב על הקבל?",
      "ב־400 וולט מתקבל פחות מהדירוג ב־480 וולט. לכן בוחרים דירוג גבוה יותר.",
      r`\frac{Q_{480}}{Q_{400}}=\left(\frac{480}{400}\right)^2`,
      r`Q_{480}\simeq144.63\cdot1.44=208.27\,\mathrm{kvar}`));

  add(1, [
    r`S=\frac{P}{\cos\varphi}=\frac{564.1}{0.94}\approx600.11\ \mathrm{kVA}`,
    r`\beta=\frac{S}{S_n}=\frac{600.11}{1250}\approx0.4801`
  ], book + "6, 21 · העמסת השנאי אחרי התיקון",
    step("חוזרים להספק מדומה",
      "השנאי נמדד בקילו־וולט־אמפר. מחלקים את ההספק הפעיל במקדם החדש.",
      r`\cos\varphi=P/S\quad\Rightarrow\quad S=564.1/0.94`),
    step("משווים לדירוג",
      "יחס ההעמסה הוא החלק מהדירוג שנמצא בשימוש.",
      r`\beta=\frac{600.106}{1250}\simeq0.4801=48.01\%`));

  add(1, [
    r`I_{th}^2\cdot t_{ref}\ge I_k^2\cdot t_{cut}`,
    r`I_{th}^2\cdot1\ge27.585^2\cdot1`
  ], book + "14 · פסי צבירה · ״עמידות בהלם טרמי״ וההשוואה שנלמדה בכיתה",
    step("מה מופיע בנוסחאון?",
      "בנוסחת שטח החתך מסתכלים על המונה שבתוך השורש. הוא מתאר את השפעת הזרם והזמן על החימום. לאותו פס יש גבול חימום מותר.",
      r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}\quad\Rightarrow\quad k^2 A^2=I_K^2t`),
    step("מאיפה מגיע כל זמן?",
      "מימין משך הקצר המרבי שנתון בסעיף ד׳. משמאל הזמן שעבורו מדרגים את הפס. כשזמן זה חסר, בכיתה מחשבים דירוג לשנייה אחת.",
      r`I_{th}^2\cdot t_{ref}\ge I_k^2\cdot t_{cut}`,
      r`I_{th}^2\cdot1\ge27.585^2\cdot1`),
    step("מתי אפשר לצמצם?",
      "שני הזמנים שווים וחיוביים. מחלקים את שני האגפים באותו זמן ומוציאים שורש. כך מקבלים את זרם העמידה הנדרש לשנייה אחת.",
      r`I_{th}^2\ge27.585^2`,
      r`I_{th}\ge27.585\,\mathrm{kA}`));

  add(1, [
    r`\frac{600.11}{630}\cdot100\approx95.25\%`
  ], book + "21 · העמסה עם שנאי יחיד",
    step("מה משתנה כשאחד יוצא?",
      "כל ההספק לאחר התיקון עובר לשנאי הנותר. הדירוג שלו הוא 630 קו״א.",
      r`\beta=\frac{S_{\rm load}}{S_n}=\frac{600.106}{630}`),
    step("ממירים לאחוזים",
      "הערך קטן ממאה אחוז ולכן ההספק המבוקש נכנס בדירוג של שנאי אחד.",
      r`100\beta\simeq95.25\%`));

  const parallel = r`S_1=\frac{S_T}{\dfrac{S_{1n}}{U_{K1\%}}+\dfrac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`;
  const applied = r`S_1=\frac{600.106}{\dfrac{630}{5}+\dfrac{630}{4.7}}\cdot\frac{630}{5}`;
  const source = book + "21 · שנאים במקביל · הנוסחה האחרונה בעמוד";
  add(1, [
    r`\begin{aligned}\frac{S_{1n}}{U_{K1\%}}&=\frac{630}{5}\\[6pt]\frac{S_{2n}}{U_{K2\%}}&=\frac{630}{4.7}\end{aligned}`
  ], source,
    step("מזהים את שני השברים בנוסחה",
      "לכל שנאי מציבים את ההספק הנקוב שלו ואת מתח הקצר שלו באחוזים. שני ההספקים הנקובים שווים.",
      parallel),
    step("מציבים את נתוני השנאים מסעיף ה׳",
      "מתח הקצר של שנאי 1 הוא 5% ושל שנאי 2 הוא 4.7%. בנוסחה מציבים את המספרים באחוזים.",
      r`\frac{S_{1n}}{U_{K1\%}}=\frac{630}{5}`, r`\frac{S_{2n}}{U_{K2\%}}=\frac{630}{4.7}`));

  add(1, [
    parallel, applied, r`S_1\approx290.77\ \mathrm{kVA}`
  ], source,
    step("מוצאים את העומס הכולל",
      "בתחתית עמ׳ 21 מופיעה הנוסחה לשנאי הראשון. במונה מציבים את ההספק אחרי הקיזוז שחושב בסעיף ג׳. שומרים את הערך לפני העיגול.",
      parallel, r`S_T=\frac{564.1}{0.94}\approx600.106\ \mathrm{kVA}`),
    step("למה השבר של שנאי 1 מופיע פעמיים?",
      "במכנה מחברים את השברים של שני השנאים. מחוץ לשבר הגדול כופלים בשבר של השנאי שאת ההספק שלו מחפשים.",
      applied, r`S_1\approx290.77\ \mathrm{kVA}`));

  add(1, [
    r`S_2=S_T-S_1`,
    r`\begin{aligned}S_2&\approx600.106-290.773\\[3pt]&\approx309.33\ \mathrm{kVA}\end{aligned}`
  ], source,
    step("משלימים לעומס הכולל",
      "בנוסחאון מופיעה הנוסחה לשנאי 1. בהנחת זוויות עכבה דומות אפשר למצוא את חלקו של שנאי 2 בחיסור.",
      r`S_2=S_T-S_1\simeq600.106-290.773`),
    step("בודקים באותה נוסחה",
      "המכנה נשאר זהה. הפעם כופלים מחוץ לשבר הגדול בשבר של שנאי 2.",
      r`S_2=\frac{600.106}{\dfrac{630}{5}+\dfrac{630}{4.7}}\cdot\frac{630}{4.7}`, r`S_2\approx309.33\ \mathrm{kVA}`));

  add(2, [
    r`I=4.5\cdot\frac{200}{5}=180\ \mathrm A`,
    r`I=4\cdot\frac{200}{5}=160\ \mathrm A`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · יחס המדידה הנתון",
    step("כמה מייצג אמפר אחד?",
      "מחלקים את הזרם הנקוב בצד הראשוני בזרם הנקוב בצד המשני. לצורך התרגיל מניחים שהיחס מייצג את זרם ההינע. שנאי זרם רגיל כשלעצמו מיועד לזרם חילופין.",
      r`k_I=200/5=40`),
    step("מבדילים בין הקריאות",
      "בסעיף א׳ מודדים בקצה הקטע. בסעיף ב׳ משתמשים בזרם הנסיעה הנתון.",
      r`I_a=4.5\cdot40=180\,A`,
      r`I_b=4\cdot40=160\,A`));

  add(2, [
    r`\begin{aligned}L&=\frac{30}{4}=7.5\ \mathrm{km}\\[3pt]R&=2Lr_0\\[3pt]&=2\cdot7.5\cdot0.02=0.30\ \Omega\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · אורך מסלול הזרם",
    step("מחלקים את הקו",
      "המרחק המרבי מההזנה הוא אורך מקטע אחד.",
      r`L=30/4=7.5\,km`),
    step("סופרים גם את המסילה",
      "הזרם עובר בתיל וחוזר במסילה. לכל דרך אותה התנגדות לקילומטר, ושתיהן בטור.",
      r`R=Lr_0+Lr_0=2\cdot7.5\cdot0.02=0.30\,\Omega`));

  add(2, [
    r`\begin{aligned}\Delta U&=IR=180\cdot0.30=54\ \mathrm V\\[3pt]U&=1500-54=1446\ \mathrm V\end{aligned}`
  ], book + "6 · מפל מתח, בהתאמה לזרם ישר",
    step("כמה מתח נופל בדרך?",
      "מכפילים את זרם הקצה בהתנגדות הכוללת של התיל והמסילה.",
      r`\Delta U=IR=180\cdot0.30=54\,V`),
    step("מה נשאר לרכבת?",
      "מתח המקור מתחלק בין הקו לרכבת. מחסרים את המפל פעם אחת.",
      r`U_s=\Delta U+U_{\rm train}`,
      r`U_{\rm train}=1500-54=1446\,V`));

  add(2, [
    r`\begin{aligned}t_1&=\frac{L}{v}=\frac{7.5}{30}=0.25\ \mathrm h\\[3pt]t&=8\cdot0.25=2\ \mathrm h\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · מהירות קבועה",
    step("כמה זמן לוקח מקטע?",
      "מהירות היא דרך חלקי זמן. מבודדים את הזמן ומשאירים את היחידות בשעות.",
      r`v=L/t_1\quad\Rightarrow\quad t_1=7.5/30=0.25\,h`),
    step("סופרים את שני הכיוונים",
      "ארבעה מקטעים בכל כיוון, בהנחה שאין תוספת זמן לעצירות.",
      r`t=2\cdot4\cdot0.25=2\,h`));

  add(2, [
    r`x_{\rm av}=\frac{0+7.5}{2}=3.75\ \mathrm{km}`,
    r`R_{\rm av}=2r_0x_{\rm av}=2\cdot0.02\cdot3.75=0.15\ \Omega`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · מרחק ממוצע והתנגדות הקו",
    step("למה חצי מקטע?",
      "בהנחת מהירות קבועה, הרכבת שוהה זמן שווה ליד כל קילומטר. גם בחזרה המרחק הממוצע מההזנה הוא ממוצע שני הקצוות.",
      r`x_{\rm av}=\frac{0+7.5}{2}=3.75\ \mathrm{km}`),
    step("למה כופלים בשניים?",
      "בכל רגע המרחק בתיל שווה למרחק החזרה במסילה. שתי ההתנגדויות בטור. הנתון הוא התנגדות לקילומטר של מוליך אחד.",
      r`R(x)=r_0x+r_0x=2r_0x`,
      r`R_{\rm av}=2r_0x_{\rm av}=2\cdot0.02\cdot3.75=0.15\ \Omega`));

  add(2, [
    r`\Delta P_{\rm av}=I^2R_{\rm av}=160^2\cdot0.15=3840\ \mathrm W`,
    r`\Delta W=\Delta P_{\rm av}\,t=3.84\cdot2=7.68\ \mathrm{kWh}`
  ], book + "9–10, 20 · הפסדי חום ומעבר מהספק לאנרגיה",
    step("מציבים את חוק אוהם",
      "ההספק שהקו מאבד הוא מפל המתח כפול הזרם. מציבים את מפל המתח לפי חוק אוהם. כשהזרם קבוע אפשר למצע רק את ההתנגדות.",
      r`\Delta P=\Delta U\,I=(IR)I=I^2R`,
      r`\Delta P_{\rm av}=I^2R_{\rm av}=160^2\cdot0.15=3840\ \mathrm W`),
    step("עוברים מוואט לקוט״ש",
      "מחלקים את ההספק באלף וכופלים בשעות. משך הנסיעה כולל את שני הכיוונים.",
      r`3840\,W=3.84\,\mathrm{kW}`,
      r`\Delta W=\Delta P_{\rm av}\,t=3.84\cdot2=7.68\ \mathrm{kWh}`));

  add(2, [
    r`\Delta P_1=I^2r_0\frac{L^2}{2}`,
    r`160^2\cdot0.02\cdot\frac{7.5^2}{2}=14\,400\ \mathrm{W\cdot km}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · בדיקת יחידות בביטוי המודפס",
    step("למה מופיע אורך בריבוע?",
      "בזרם קבוע ההפסד במוליך אחד גדל בקו ישר עם המרחק. השטח מתחת לקו הוא שטח משולש. <svg viewBox=\"0 0 280 112\" role=\"img\" aria-label=\"ההפסד עולה מאפס לערך הקצה. הממוצע הוא חצי מגובה המשולש\" style=\"width:100%;direction:ltr;background:white\"><path d=\"M34 90L235 90V14Z\" fill=\"#dceefa\"/><path d=\"M34 9V90H255M34 90L235 14\" fill=\"none\" stroke=\"#153957\" stroke-width=\"2\"/><path d=\"M34 52H235\" stroke=\"#bf5b12\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><g font-size=\"13\" fill=\"#143354\"><text x=\"4\" y=\"14\">W</text><text x=\"229\" y=\"106\">L</text><text x=\"12\" y=\"105\">0</text><text x=\"45\" y=\"46\">P(L)/2</text><text x=\"240\" y=\"18\">P(L)</text></g></svg>",
      r`P(x)=I^2r_0x`,
      r`A=\frac{L\cdot P(L)}2=I^2r_0\frac{L^2}{2}`),
    step("מה היחידות של השטח?",
      "הצבה בביטוי שבשאלון נותנת ואט כפול קילומטר. לקבלת הספק ממוצע מחלקים ברוחב המשולש, שהוא אורך המקטע.",
      r`A=160^2\cdot0.02\cdot7.5^2/2=14\,400\,W\,km`,
      r`\overline P_1=A/L=14\,400/7.5=1920\,W`));

  add(2, [
    r`\overline P_1=\frac{14\,400}{7.5}=1920\ \mathrm W`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · מעבר מהשטח בגרף להספק ממוצע",
    step("מחלקים ברוחב המשולש",
      "גובהו של מלבן בעל אותו שטח ואותו רוחב הוא ההספק הממוצע. יחידת המרחק מצטמצמת.",
      r`\overline P_1=\frac{A}{L}=\frac{I^2r_0L^2}{2L}=\frac{I^2r_0L}{2}`,
      r`\overline P_1=\frac{14\,400}{7.5}=1920\ \mathrm W`),
    step("חוזרים לנסיעה כולה",
      "כופלים בשניים עבור התיל והמסילה. ממירים לקילוואט וכופלים בשעתיים.",
      r`\Delta W=\frac{2\cdot1920}{1000}\cdot2=7.68\,\mathrm{kWh}`));

  add(2, [
    r`64\cdot2\cdot240=30\,720\ \mathrm{kWh}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · צריכת הרכבות",
    step("כמה נסיעות בכיוון אחד?",
      "כל סבב כולל הלוך וחזור.",
      r`N=64\cdot2=128`),
    step("כופלים באנרגיה לנסיעה",
      "הנתון 240 כבר מבוטא בקוט״ש ולכן אין צורך לכפול שוב בזמן.",
      r`W_{\rm trains}=128\cdot240=30\,720\,\mathrm{kWh}`));

  add(2, [
    r`20\cdot35\cdot(22-6)=11\,200\ \mathrm{kWh}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 3 · תחנות הנוסעים",
    step("סופרים תחנות ושעות",
      "בכל אחד מארבעת המקטעים חמש תחנות. משך ההפעלה מתקבל מהפרש השעות.",
      r`N=4\cdot5=20,\qquad t=22-6=16\,h`),
    step("עוברים מהספק לאנרגיה",
      "כל תחנה צורכת 35 קילוואט בשעות הפעילות.",
      r`W=N P_1t=20\cdot35\cdot16=11\,200\,\mathrm{kWh}`));

  add(2, [
    r`W_P=30\,720+11\,200=41\,920\ \mathrm{kWh}`,
    r`\frac{41\,920}{1000}=41.92\ \mathrm{MWh}`
  ], book + "20 · אנרגיה פעילה יומית",
    step("מה נכלל בסכום?",
      "בצד הצרכנים מחברים את אנרגיית הרכבות והתחנות לאותה יממה.",
      r`W_P=30\,720+11\,200=41\,920\,\mathrm{kWh}`),
    step("מחליפים יחידה",
      "במגה־ואט־שעה אחד יש אלף קילוואט־שעה.",
      r`41\,920/1000=41.92\,\mathrm{MWh}`));

  add(2, [
    r`\Delta W_{\rm day}=64\cdot7.68=491.52\ \mathrm{kWh}`,
    r`\frac{41\,920+64\cdot7.68}{1000}\approx42.41\ \mathrm{MWh}`
  ], book + "20 · מאזן אנרגיה בצד ההזנה",
    step("מתי מוסיפים הפסדים?",
      "רק אם מבקשים את אנרגיית המקור והפסדי הקו טרם נכללו בנתון. ההפסד חושב לסבב שלם ולכן כופלים ב־64.",
      r`W_s=W_P+64\Delta W_{\rm round}`),
    step("איזה ערך מציבים?",
      "בהנחות של סעיף ב׳ כל רכבת מאבדת בקו 7.68 קוט״ש בסבב שלם. מוסיפים את ההפסד היומי לצריכה ומחלקים באלף.",
      r`\Delta W_{\rm day}=64\cdot7.68=491.52\ \mathrm{kWh}`,
      r`W_s=(41\,920+64\cdot7.68)/1000`,
      r`\simeq42.41\,\mathrm{MWh}`));

  add(2, [
    r`\begin{aligned}Q&=P\tan\varphi\\[3pt]&=35\tan(\cos^{-1}0.82)\\[3pt]&\approx24.43\ \mathrm{kvar}\end{aligned}`
  ], book + "6 · ההספק התגובתי בתחנה",
    step("מוצאים זווית",
      "מקדם ההספק הוא קוסינוס הזווית במשולש ההספקים.",
      r`\varphi=\cos^{-1}(0.82)`),
    step("משתמשים ביחס בין הניצבים",
      "כופלים את ההספק הפעיל בטנגנס הזווית כדי לקבל את ההספק התגובתי.",
      r`\tan\varphi=Q/P`,
      r`Q=35\tan(\cos^{-1}0.82)\simeq24.43\,\mathrm{kvar}`));

  add(2, [
    r`W_Q=\frac{20\cdot24.43\cdot16}{1000}\approx7.818\ \mathrm{Mvarh}`
  ], book + "20 · אנרגיה תגובתית",
    step("מי תורם לסכום?",
      "לרכבות מקדם הספק אחד במודל השאלה. לכן רק התחנות תורמות אנרגיה תגובתית.",
      r`Q_{\rm trains}=P_{\rm trains}\tan0^\circ=0`),
    step("סוכמים על פני יממה",
      "כופלים בהיקף הפעילות ומחלקים באלף. שומרים את ערך ההספק המלא עד הסוף.",
      r`W_Q=\frac{20\cdot35\tan(\cos^{-1}0.82)\cdot16}{1000}`,
      r`\simeq7.818\,\mathrm{Mvarh}`));

  add(2, [
    r`\tan\varphi_{\rm av}=\frac{W_Q}{W_P}=\frac{7.818}{41.92}`,
    r`\mathrm{PF}_{\rm av}=\cos\varphi_{\rm av}`
  ], book + "20 · מקדם הספק יומי",
    step("למה משתמשים באנרגיות?",
      "כך כל עומס מקבל משקל לפי ההספק שלו ומשך הפעולה. לוקחים את שתי האנרגיות באותו צד ובאותו פרק זמן.",
      r`\tan\varphi_{\rm av}=W_Q/W_P=7.818/41.92`),
    step("חוזרים למקדם הספק",
      "מוצאים זווית בטנגנס הפוך ואז קוסינוס. הערך קרוב לאחד כי רוב האנרגיה נצרכת ברכבות.",
      r`\mathrm{PF}_{\rm av}=\cos(\tan^{-1}(7.818/41.92))\simeq0.983`));

  add(3, [
    r`\varphi=\cos^{-1}(\mathrm{PF})`
  ], book + "6 · זווית הזרם",
    step("מוצאים את גודל הזווית",
      "במחשבון במצב מעלות מפעילים קוסינוס הפוך. אותו מקדם יכול להתאים לזרם מקדים או מפגר.",
      r`\cos\varphi=\mathrm{PF}\Rightarrow\varphi=\cos^{-1}(\mathrm{PF})`),
    step("קובעים סימן לפי העומס",
      "המתח בזווית אפס. הזרם ההשראתי מפגר ולכן זוויתו שלילית. הקיבולי מקדים ולכן זוויתו חיובית.",
      r`\theta_B=-\cos^{-1}(0.82),\qquad\theta_D=+\cos^{-1}(0.65)`));

  add(3, [
    r`I_C=\frac{\textcolor{#087066}{S_C}}{\textcolor{#1d4e89}{U}}=\frac{\textcolor{#087066}{9200}}{\textcolor{#1d4e89}{230}}=40\ \mathrm A`
  ], book + "6 · הספק מדומה חד־פאזי",
    step("מבודדים זרם",
      "הנתון כבר בוולט־אמפר ולכן מחלקים ישירות במתח.",
      r`S=U\lvert I\rvert\Rightarrow\lvert I\rvert=S/U`),
    step("מה הזווית?",
      "בנקודה זו מקדם ההספק אחד. הזרם באותה זווית כמו המתח.",
      r`I_C=(9200/230)\angle0^\circ=40+j0\,A`));

  add(3, [
    r`I_E=\frac{\textcolor{#087066}{P_E}}{\textcolor{#1d4e89}{U}\textcolor{#733b94}{\cos\varphi_E}}\angle(-\textcolor{#733b94}{\varphi_E})`,
    r`I_E=\frac{\textcolor{#087066}{3300}}{\textcolor{#1d4e89}{230}\cdot\textcolor{#733b94}{0.9}}\angle(-\textcolor{#733b94}{\cos^{-1}0.9})`,
    r`I_E\approx14.3478-j6.9490\ \mathrm A`
  ], book + "6 · הזרם בעומס האחרון",
    step("מתחילים בהספק פעיל",
      "כאן הנתון בוואט. כדי למצוא את הזרם כולו מחלקים גם במקדם ההספק.",
      r`P=U\lvert I\rvert\cos\varphi`,
      r`\lvert I_E\rvert=\frac{3300}{230\cdot0.9}=15.942\,A`),
    step("מכניסים זווית שלילית",
      "העומס השראתי. במצב מרוכב ובמעלות ממירים לצורה מלבנית לקראת חיבור הזרמים.",
      r`15.942\angle(-25.842^\circ)\simeq14.3478-j6.9490\,A`));

  add(3, [
    r`I_{CD}=\textcolor{#1d4e89}{I_D}+\textcolor{#087066}{I_E}`,
    r`I_{CD}=(\textcolor{#1d4e89}{16.25+j18.9984})+(\textcolor{#087066}{14.3478-j6.9490})`,
    r`I_{CD}\approx30.5978+j12.0494\ \mathrm A`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 4 · חוק הזרמים בצומת D",
    step("מוצאים את הזרם המקומי",
      "בנקודה זו העומס קיבולי ולכן החלק המדומה חיובי.",
      r`I_D=25\angle(+\cos^{-1}0.65)\simeq16.25+j18.9984`),
    step("מתקדמים לכיוון המקור",
      "הקטע מזין גם את העומס האחרון. מחברים ממשי עם ממשי ומדומה עם מדומה.",
      r`I_{CD}=I_D+I_E`,
      r`=(16.25+14.3478)+j(18.9984-6.9490)\,A`));

  add(3, [
    r`I_{BC}=\textcolor{#1d4e89}{I_C}+\textcolor{#087066}{I_{CD}}`,
    r`I_{BC}=\textcolor{#1d4e89}{40}+(\textcolor{#087066}{30.5978+j12.0494})`,
    r`I_{BC}\approx70.5978+j12.0494\ \mathrm A`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 4 · חוק הזרמים בצומת C",
    step("איזה זרם כבר ספרנו?",
      "הזרם היוצא לקטע הבא כולל את שני העומסים האחרונים. מוסיפים לו רק את הצרכן המקומי.",
      r`I_{BC}=I_C+I_{CD}`),
    step("למה החלק המדומה נשאר?",
      "הצרכן המקומי מוסיף זרם פעיל בלבד.",
      r`I_{BC}=40+j0+30.5978+j12.0494`,
      r`=70.5978+j12.0494\,A`));

  add(3, [
    r`I_{AB}=\textcolor{#1d4e89}{I_B}+\textcolor{#087066}{I_{BC}}`,
    r`I_{AB}=(\textcolor{#1d4e89}{29.52-j20.6051})+(\textcolor{#087066}{70.5978+j12.0494})`,
    r`I_{AB}\approx100.1178-j8.5557\ \mathrm A`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 4 · חוק הזרמים בצומת B",
    step("מחשבים את העומס המקומי",
      "הזרם מפגר ולכן מחסרים את הזווית.",
      r`I_B=36\angle(-\cos^{-1}0.82)\simeq29.52-j20.6051`),
    step("מחברים את כל מה שהמקור מזין",
      "הזרם בקטע הבא כבר כולל את יתר העומסים. מחברים בנפרד את החלקים הממשיים ואת החלקים המדומים.",
      r`I_{AB}=I_B+I_{BC}`,
      r`\operatorname{Re} I_{AB}=29.52+70.5978`,
      r`\operatorname{Im} I_{AB}=12.0494-20.6051`,
      r`I_{AB}\simeq100.1178-j8.5557\,A`));

  add(3, [
    r`\Delta U_a=\Delta U_{\max}-\Delta U_r`,
    r`\Delta U_a=6.90-(-0.126)=7.026\ \mathrm V`,
    r`\Delta U_{a\%}=\frac{7.026}{230}\cdot100=3.0548\%`
  ], book + "6–7 · חלוקת מפל המתח",
    step("כמה מותר בסך הכול בתרגיל?",
      "שלושה אחוזים ממתח של 230 וולט הם 6.9 וולט. המפל הכולל בקירוב הוא סכום הרכיב ההתנגדותי וההיגבי.",
      r`\Delta U_{\max}=0.03\cdot230=\Delta U_a+\Delta U_r`),
    step("למה מתקבל יותר משלושה אחוזים?",
      "הרכיב ההיגבי שלילי ולכן מחסרים מספר שלילי. מגבלת התרגיל מתייחסת לסכום.",
      r`\Delta U_a=6.90-(-0.126)=7.026\,V`,
      r`\Delta U_{a\%}=100\cdot7.026/230\simeq3.0548\%`));

  add(3, [
    r`\Delta U_r=\frac{2X_0}{1000}\left(\begin{aligned}&\textcolor{#1d4e89}{l_{AB}} \textcolor{#087066}{I_{r,AB}}+\textcolor{#1d4e89}{l_{BC}} \textcolor{#087066}{I_{r,BC}}\\[4pt]&+\textcolor{#1d4e89}{l_{CD}} \textcolor{#087066}{I_{r,CD}}+\textcolor{#1d4e89}{l_{DE}} \textcolor{#087066}{I_{r,DE}}\end{aligned}\right)`,
    r`\Delta U_r=\frac{2\cdot0.12}{1000}\left(\begin{aligned}&\textcolor{#1d4e89}{15}\cdot\textcolor{#087066}{8.5557}-\textcolor{#1d4e89}{25}\cdot\textcolor{#087066}{12.0494}\\&-\textcolor{#1d4e89}{35}\cdot\textcolor{#087066}{12.0494}+\textcolor{#1d4e89}{10}\cdot\textcolor{#087066}{6.9490}\end{aligned}\right)`,
    r`\Delta U_r\approx-0.1260\ \mathrm V`
  ], book + "6–7 · הרכיב ההיגבי בקו חד־פאזי",
    step("קובעים סימן ויחידות",
      "במכפלה של העכבה בזרם, כפל שני גורמים מדומים נותן מינוס. לכן לוקחים את החלק המדומה של הזרם בסימן הפוך. מכפילים בשניים להלוך וחזור ומחלקים באלף למעבר ממטרים לק״מ.",
      r`I_r=-\operatorname{Im}I,\qquad X_i=2X_0l_i/1000`),
    step("סוכמים לאורך הקו",
      "שני הקטעים האמצעיים תורמים מפל שלילי בגלל הזרם המקדים.",
      r`\Delta U_r=\sum X_i I_{r,i}`,
      r`=\frac{0.24}{1000}\left(\begin{aligned}&15\cdot8.5557\\&-(25+35)\cdot12.0494\\&+10\cdot6.9490\end{aligned}\right)`,
      r`\simeq-0.126\,V`));

  add(3, [
    r`\cos\varphi_i=\frac{I_{ai}}{|I_i|}`
  ], book + "6 · משולש הזרמים",
    step("מזהים את הניצב והיתר",
      "הניצב הצמוד הוא החלק הממשי של הזרם. היתר הוא גודל הזרם.",
      r`\lvert I\rvert=\sqrt{(\operatorname{Re}I)^2+(\operatorname{Im}I)^2}`),
    step("מחלקים ביניהם",
      "לדוגמה בקטע הראשון מתקבל מקדם ההספק של כל הזרם שעובר בו.",
      r`\cos\varphi_{AB}=\frac{100.1178}{100.4827}\simeq0.99637`));

  add(3, [
    r`J=\frac{\Delta U_{a\%}\cdot U_n}{200\,\rho\left(\begin{aligned}&\textcolor{#1d4e89}{l_{AB}}\textcolor{#087066}{\cos\varphi_{AB}}+\textcolor{#1d4e89}{l_{BC}}\textcolor{#087066}{\cos\varphi_{BC}}\\[4pt]&+\textcolor{#1d4e89}{l_{CD}}\textcolor{#087066}{\cos\varphi_{CD}}+\textcolor{#1d4e89}{l_{DE}}\textcolor{#087066}{\cos\varphi_{DE}}\end{aligned}\right)}`,
    r`J=\frac{3.0548\cdot230}{200\cdot\frac1{58}\left(\begin{aligned}&\textcolor{#1d4e89}{15}\cdot\textcolor{#087066}{0.99637}+\textcolor{#1d4e89}{25}\cdot\textcolor{#087066}{0.98575}\\&+\textcolor{#1d4e89}{35}\cdot\textcolor{#087066}{0.93045}+\textcolor{#1d4e89}{10}\cdot\textcolor{#087066}{0.9}\end{aligned}\right)}`,
    r`J\approx2.51069\ \mathrm{A/mm^2}`
  ], book + "10 · צפיפות זרם אחידה",
    step("איפה נעלם שטח החתך?",
      "בכל קטע מכפילים את התנגדות שני המוליכים ברכיב הפעיל של הזרם. מזהים בתוך המכפלה את צפיפות הזרם.",
      r`\Delta U_{a,i}=\frac{2\rho l_i}{A_i}\lvert I_i\rvert\cos\varphi_i`,
      r`J=\lvert I_i\rvert/A_i\Rightarrow\Delta U_a=2\rho J\sum l_i\cos\varphi_i`),
    step("מאיפה הגיע 200?",
      "האחוז מוסיף גורם 100 ושני המוליכים נותנים גורם 2. אם משתמשים ישירות בוולט, נשאר רק 2.",
      r`\Delta U_a=\frac{\Delta U_{a\%}U_n}{100}`,
      r`J=\frac{7.026}{(2/58)\sum l_i\cos\varphi_i}\simeq2.51069\,\mathrm{A/mm^2}`));

  add(3, [
    r`A_i=\frac{\textcolor{#087066}{|I_i|}}{\textcolor{#733b94}{J}}`,
    r`\begin{aligned}A_{AB}&=\frac{\textcolor{#087066}{100.4827}}{\textcolor{#733b94}{2.51069}}\approx 40.02\ \mathrm{mm^2}\\[3pt]A_{BC}&=\frac{\textcolor{#087066}{71.6187}}{\textcolor{#733b94}{2.51069}}\approx 28.53\ \mathrm{mm^2}\\[3pt]A_{CD}&=\frac{\textcolor{#087066}{32.8849}}{\textcolor{#733b94}{2.51069}}\approx 13.10\ \mathrm{mm^2}\\[3pt]A_{DE}&=\frac{\textcolor{#087066}{15.9420}}{\textcolor{#733b94}{2.51069}}\approx 6.35\ \mathrm{mm^2}\end{aligned}`
  ], book + "10 · שטח חתך לפי צפיפות זרם",
    step("מבודדים שטח",
      "צפיפות היא מספר האמפרים בכל מילימטר רבוע. מחלקים את גודל הזרם בצפיפות הנבחרת.",
      r`J=\lvert I\rvert/A\Rightarrow A=\lvert I\rvert/J`,
      r`A_{AB}=100.4827/2.51069\simeq40.02\,\mathrm{mm^2}`),
    step("עוברים לחתך קיים",
      "מעגלים כלפי מעלה בסדרת החתכים. אפשר לראות את הגדלים בעמודת החתך בטבלה 70.7 בעמ׳ 388 בתקנות ההעמסה. בדיקת כושר ההעמסה דורשת גם תנאי התקנה.",
      r`AB:\ 40.02\to50\,\mathrm{mm^2}`,
      r`BC:\ 28.53\to35\,\mathrm{mm^2}`,
      r`CD:\ 13.10\to16\,\mathrm{mm^2}`,
      r`DE:\ 6.35\to10\,\mathrm{mm^2}`));

  add(3, [
    r`\Delta U_a=2\rho\left(\begin{aligned}&\frac{\textcolor{#1d4e89}{l_{AB}}\textcolor{#087066}{I_{a,AB}}}{\textcolor{#733b94}{A_{AB}}}+\frac{\textcolor{#1d4e89}{l_{BC}}\textcolor{#087066}{I_{a,BC}}}{\textcolor{#733b94}{A_{BC}}}\\[4pt]&+\frac{\textcolor{#1d4e89}{l_{CD}}\textcolor{#087066}{I_{a,CD}}}{\textcolor{#733b94}{A_{CD}}}+\frac{\textcolor{#1d4e89}{l_{DE}}\textcolor{#087066}{I_{a,DE}}}{\textcolor{#733b94}{A_{DE}}}\end{aligned}\right)`,
    r`\Delta U_a=\frac{2}{58}\left(\begin{aligned}&\frac{\textcolor{#1d4e89}{15}\cdot\textcolor{#087066}{100.1178}}{\textcolor{#733b94}{50}}+\frac{\textcolor{#1d4e89}{25}\cdot\textcolor{#087066}{70.5978}}{\textcolor{#733b94}{35}}\\[4pt]&+\frac{\textcolor{#1d4e89}{35}\cdot\textcolor{#087066}{30.5978}}{\textcolor{#733b94}{16}}+\frac{\textcolor{#1d4e89}{10}\cdot\textcolor{#087066}{14.3478}}{\textcolor{#733b94}{10}}\end{aligned}\right)`,
    r`\Delta U_a\approx5.577\ \mathrm V`
  ], book + "6–7 · בדיקה אחרי עיגול החתכים",
    step("חוזרים לכל קטע בנפרד",
      "אחרי בחירת חתכים קיימים צפיפות הזרם כבר עשויה להשתנות בין הקטעים. מחשבים התנגדות הלוך וחזור לכל קטע.",
      r`R_i=2\rho l_i/A_i,\qquad \Delta U_{a,i}=R_i\operatorname{Re}I_i`),
    step("מחברים את ארבעת המפלים",
      "לדוגמה הקטע הראשון תורם מעט מעל וולט. משתמשים באותה דרך ליתר הקטעים.",
      r`\Delta U_{a,AB}=\frac{2\cdot15\cdot100.1178}{58\cdot50}\simeq1.036\,V`,
      r`\Delta U_a=\sum R_i I_{a,i}\simeq5.577\,V`));

  add(3, [
    r`\frac{5.577-0.126}{230}\cdot100\approx2.37\%&lt;3\%`
  ], book + "6–7 · בדיקת המפל הכולל",
    step("מחברים עם הסימן",
      "הרכיב ההיגבי מקטין מעט את נפילת המתח.",
      r`\Delta U\simeq5.577+(-0.126)=5.451\,V`),
    step("משווים ליעד השאלה",
      "מחלקים במתח ההזנה ומכפילים במאה.",
      r`100\cdot5.451/230\simeq2.37\%<3\%`));

  add(3, [
    r`\Delta P=2\rho\left(\begin{aligned}&\frac{\textcolor{#1d4e89}{l_{AB}}\textcolor{#087066}{|I_{AB}|}^2}{\textcolor{#733b94}{A_{AB}}}+\frac{\textcolor{#1d4e89}{l_{BC}}\textcolor{#087066}{|I_{BC}|}^2}{\textcolor{#733b94}{A_{BC}}}\\[4pt]&+\frac{\textcolor{#1d4e89}{l_{CD}}\textcolor{#087066}{|I_{CD}|}^2}{\textcolor{#733b94}{A_{CD}}}+\frac{\textcolor{#1d4e89}{l_{DE}}\textcolor{#087066}{|I_{DE}|}^2}{\textcolor{#733b94}{A_{DE}}}\end{aligned}\right)`,
    r`\Delta P=\frac{2}{58}\left(\begin{aligned}&\frac{\textcolor{#1d4e89}{15}\cdot\textcolor{#087066}{100.4827}^2}{\textcolor{#733b94}{50}}+\frac{\textcolor{#1d4e89}{25}\cdot\textcolor{#087066}{71.6187}^2}{\textcolor{#733b94}{35}}\\[5pt]&+\frac{\textcolor{#1d4e89}{35}\cdot\textcolor{#087066}{32.8849}^2}{\textcolor{#733b94}{16}}+\frac{\textcolor{#1d4e89}{10}\cdot\textcolor{#087066}{15.9420}^2}{\textcolor{#733b94}{10}}\end{aligned}\right)`,
    r`\Delta P\approx321.12\ \mathrm W`
  ], book + "9–10 · הפסדי הספק בקו",
    step("איזה זרם מחמם את המוליך?",
      "שני רכיבי הזרם תורמים לחימום. לכן מציבים את ריבוע הגודל של הזרם בכל קטע.",
      r`\lvert I_i\rvert^2=I_{a,i}^2+I_{r,i}^2`,
      r`\Delta P_i=\lvert I_i\rvert^2\frac{2\rho l_i}{A_i}`),
    step("מחברים הפסדים בוואט",
      "לדוגמה בקטע הראשון מציבים את גודל הזרם המלא. כל ארבע התרומות חיוביות.",
      r`\Delta P_{AB}=\frac{2\cdot15\cdot100.4827^2}{58\cdot50}\simeq104.45\,W`,
      r`\Delta P=\sum\Delta P_i\simeq321.12\,W`));

  add(3, [
    r`\Delta U_a=2\rho\left(\frac{\textcolor{#1d4e89}{l_{AB}}\textcolor{#087066}{I_{a,AB}}}{\textcolor{#733b94}{A_{AB}}}+\frac{\textcolor{#1d4e89}{l_{BC}}\textcolor{#087066}{I_{a,BC}}}{\textcolor{#733b94}{A_{BC}}}\right)`,
    r`\Delta U_a=\frac2{58}\left(\frac{\textcolor{#1d4e89}{15}\cdot\textcolor{#087066}{100.1178}}{\textcolor{#733b94}{50}}+\frac{\textcolor{#1d4e89}{25}\cdot\textcolor{#087066}{70.5978}}{\textcolor{#733b94}{35}}\right)`,
    r`\Delta U_a\approx2.7746\ \mathrm V`
  ], book + "6–7 · רכיב התנגדותי עד C",
    step("איפה עוצרים?",
      "הדרך מהמקור עד נקודת המדידה עוברת בשני קטעים. העומסים הרחוקים כבר כלולים בזרמים שלהם.",
      r`\Delta U_a=R_{AB}I_{a,AB}+R_{BC}I_{a,BC}`),
    step("מציבים התנגדות הלוך וחזור",
      "בכל קטע לוקחים את החלק הממשי של הזרם ואת החתך שנבחר.",
      r`\Delta U_a=\frac2{58}\left(\frac{15\cdot100.1178}{50}+\frac{25\cdot70.5978}{35}\right)`,
      r`\Delta U_a\simeq2.7746\,V`));

  add(3, [
    r`\Delta U_r=\frac{2X_0}{1000}(\textcolor{#1d4e89}{l_{AB}}\textcolor{#087066}{I_{r,AB}}+\textcolor{#1d4e89}{l_{BC}}\textcolor{#087066}{I_{r,BC}})`,
    r`\Delta U_r=\frac{2\cdot0.12}{1000}(\textcolor{#1d4e89}{15}\cdot\textcolor{#087066}{8.5557}-\textcolor{#1d4e89}{25}\cdot\textcolor{#087066}{12.0494})`,
    r`\Delta U_r\approx-0.0415\ \mathrm V`
  ], book + "6–7 · רכיב היגבי עד C",
    step("לוקחים את אותם שני קטעים",
      "מחליפים סימן לחלק המדומה של הזרם לפי מוסכמת המפל. הקטע הראשון השראתי והשני קיבולי.",
      r`I_{r,AB}=8.5557,\qquad I_{r,BC}=-12.0494`),
    step("מכפילים בהיגב הקטע",
      "מחלקים באלף כי ההיגב נתון לקילומטר. התרומה השלילית גדולה יותר.",
      r`\Delta U_r=\frac{2\cdot0.12}{1000}(15\cdot8.5557-25\cdot12.0494)`,
      r`\Delta U_r\simeq-0.0415\,V`));

  add(3, [
    r`U_C\approx \textcolor{#1d4e89}{U_A}-(\textcolor{#087066}{\Delta U_a}+\textcolor{#733b94}{\Delta U_r})`,
    r`U_C\approx\textcolor{#1d4e89}{230}-(\textcolor{#087066}{2.7746}-\textcolor{#733b94}{0.0415})`
  ], book + "6–7 · המתח בנקודת המדידה",
    step("מוצאים את הירידה עד הנקודה",
      "בקירוב מפל המתח האורכי מחברים את שני הרכיבים עם הסימנים שלהם.",
      r`\Delta U_{AC}\simeq2.7746-0.0415=2.7331\,V`),
    step("מחסרים מהמקור",
      "הירידה חיובית ולכן המתח בנקודה נמוך מעט ממתח ההזנה.",
      r`U_C\simeq230-2.7331=227.27\,V`));

  add(3, [
    r`R_k=2\rho\left(\frac{\textcolor{#1d4e89}{l_{AB}}}{\textcolor{#733b94}{A_{AB}}}+\frac{\textcolor{#1d4e89}{l_{BC}}}{\textcolor{#733b94}{A_{BC}}}+\frac{\textcolor{#1d4e89}{l_{CD}}}{\textcolor{#733b94}{A_{CD}}}\right)`,
    r`R_k=\frac2{58}\left(\frac{\textcolor{#1d4e89}{15}}{\textcolor{#733b94}{50}}+\frac{\textcolor{#1d4e89}{25}}{\textcolor{#733b94}{35}}+\frac{\textcolor{#1d4e89}{35}}{\textcolor{#733b94}{16}}\right)`,
    r`R_k\approx0.1104064\ \Omega`
  ], book + "13 · התנגדות לולאת הקצר",
    step("עוקבים אחרי הלולאה",
      "הקצר בנקודה הרביעית. הזרם עובר בשלושת הקטעים עד אליה וחוזר באפס בעל אותו חתך. הקטע האחרון מחוץ ללולאה.",
      r`R_i=\rho l_i/A_i,\quad R_k=2(R_{AB}+R_{BC}+R_{CD})`),
    step("מסכמים בנפרד לפי חתך",
      "מזניחים עכבות נוספות במודל השאלה.",
      r`R_k=\frac2{58}\left(\frac{15}{50}+\frac{25}{35}+\frac{35}{16}\right)\simeq0.1104064\,\Omega`));

  add(3, [
    r`X_k=\frac{2\textcolor{#087066}{X_0}}{1000}(\textcolor{#1d4e89}{l_{AB}+l_{BC}+l_{CD}})`,
    r`X_k=\frac{2\cdot\textcolor{#087066}{0.12}}{1000}(\textcolor{#1d4e89}{15+25+35})`,
    r`X_k=0.018\ \Omega`
  ], book + "13 · היגב הלולאה",
    step("סופרים את אורך שני המוליכים",
      "ההיגב ליחידת אורך אחיד ולכן אפשר לחבר תחילה את האורכים.",
      r`l_{\rm loop}=2(15+25+35)=150\,m`),
    step("מתאימים יחידות",
      "ממירים לקילומטרים לפני הכפל בהיגב לקילומטר.",
      r`X_k=0.12\cdot0.150=0.018\,\Omega`));

  add(3, [
    r`\underline I_k=\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{R_k}+j\textcolor{#733b94}{X_k}}`,
    r`\underline I_k=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{0.1104064}+j\textcolor{#733b94}{0.018}}`
  ], book + "11, 13 · קצר בין פאזה לאפס",
    step("בונים עכבה אחת",
      "מחברים את ההתנגדות וההיגב כמספר מרוכב. מתח הלולאה הוא המתח הפאזי.",
      r`Z_k=0.1104064+j0.018\,\Omega`),
    step("מחלקים במחשבון במצב מרוכב",
      "מכניסים את כל המכנה בסוגריים ומציגים בזווית במעלות. הגודל הוא הזרם היעיל.",
      r`I_k=\frac{230\angle0^\circ}{0.1104064+j0.018}`,
      r`\simeq2056.07\angle(-9.26^\circ)\,A`));

  add(3, [
    r`\frac{R_k}{X_k}=\frac{0.1104064}{0.018}\approx6.13`
  ], book + "13 · בחירת מקדם הלם",
    step("מה מחפשים על הציר?",
      "מחלקים התנגדות בהיגב באותן יחידות. היחס חסר יחידות.",
      r`R_k/X_k=0.1104064/0.018\simeq6.13`),
    step("למה מקרבים לאחד?",
      "היחס מעבר לטווח הגרף. ההתנגדות הגדולה יחסית מקצרת את זמן הדעיכה, ולכן בתרגיל מקרבים את השיא לשיא הסינוס. זה קירוב מעבר לגרף.",
      r`\tau=\frac{1}{2\pi f(R_k/X_k)}\simeq0.519\,ms\Rightarrow K_{\rm sh}\simeq1`));

  add(3, [
    r`I_{\rm shock}=\sqrt2\,\textcolor{#087066}{I_k}\textcolor{#733b94}{K_{\rm sh}}`,
    r`I_{\rm shock}\approx\sqrt2\cdot\textcolor{#087066}{2.056}\cdot\textcolor{#733b94}{1}`
  ], book + "11, 13 · זרם הלם",
    step("עוברים מערך יעיל לשיא",
      "בסינוס השיא גדול פי שורש שתיים מהערך היעיל.",
      r`I_{\rm peak,AC}=\sqrt2 I_k`),
    step("מביאים בחשבון את הרכיב החולף",
      "כופלים במקדם ההלם. כאן משתמשים בקירוב של דעיכה מהירה.",
      r`I_{\rm shock}=\sqrt2 I_k K_{\rm sh}\simeq\sqrt2\cdot2.056\cdot1=2.91\,kA`));

  add(3, [
    r`\tau=\frac{\textcolor{#733b94}{X_k}}{2\pi \textcolor{#1d4e89}{f}\textcolor{#087066}{R_k}}`,
    r`\tau=\frac{\textcolor{#733b94}{0.018}}{2\pi\cdot\textcolor{#1d4e89}{50}\cdot\textcolor{#087066}{0.1104064}}`,
    r`\tau\approx0.000519\ \mathrm s`
  ], book + "11, 13 · קבוע זמן של מעגל טורי",
    step("מה הקשר בין היגב להשראות?",
      "קבוע הזמן הוא השראות חלקי התנגדות. מוצאים השראות מתוך ההיגב בתדר הנתון.",
      r`X_k=2\pi f L\Rightarrow L=X_k/(2\pi f)`),
    step("מציבים בקבוע הזמן",
      "התוצאה בשניות. כופלים באלף למעבר לאלפיות שנייה.",
      r`\tau=\frac{L}{R_k}=\frac{0.018}{2\pi\cdot50\cdot0.1104064}\simeq0.000519\,s`));

  add(3, [
    r`e^{-0.01/\tau}\approx e^{-0.01/0.000519}\approx4.3\cdot10^{-9}`
  ], book + "11, 13 · בדיקת דעיכת הרכיב החולף",
    step("למה מציבים מאית שנייה?",
      "בתדר של חמישים הרץ מחזור נמשך עשרים אלפיות שנייה. בודקים מה נשאר אחרי חצי מחזור.",
      r`t=1/(2f)=0.01\,s`),
    step("מחשבים את החלק שנותר",
      "מציבים את שני הזמנים בשניות. אחרי כ־19 קבועי זמן הרכיב החולף זעיר ביחס לערכו בתחילה.",
      r`i_{\rm dc}(t)=i_{\rm dc}(0)e^{-t/\tau}`,
      r`e^{-0.01/0.000519}\simeq4.3\cdot10^{-9}`));

  add(4, [
    r`U_{ph}=\frac{U_{line}}{\sqrt{3}}=\frac{400}{\sqrt{3}}\approx230.9401\ \mathrm V`,
    r`\begin{aligned}E_1&=230.94\mathopen{\angle}\underline{\quad 0^\circ\,}\ \mathrm V\\E_2&=230.94\mathopen{\angle}\underline{\quad -120^\circ\,}\ \mathrm V\\E_3&=230.94\mathopen{\angle}\underline{\quad 120^\circ\,}\ \mathrm V\end{aligned}`
  ], book + "3 · מתחי מקור תלת־פאזי",
    step("למה מחלקים בשורש שלוש?",
      "הפרש שני מתחי פאזה שווים בהפרש זוויתי של 120 מעלות נותן את המתח הקווי. לפי משפט הקוסינוסים",
      r`U_L^2=2U_{ph}^2(1-\cos120^\circ)=3U_{ph}^2`,
      r`U_{ph}=400/\sqrt3\simeq230.9401\,V`),
    step("בוחרים ייחוס",
      "בסדר הפאזות שבפתרון מתח המקור הראשון בזווית אפס. יתר המתחים מוזזים בשליש מחזור. אלה המתחים ביחס לאפס של המקור.",
      r`E_1=230.9401\angle0^\circ`,
      r`E_2=230.9401\angle(-120^\circ)`,
      r`E_3=230.9401\angle120^\circ`));

  add(4, [
    r`\textcolor{#994910}{I_n}=\frac{P_{ph}}{U_{ph}\cdot\cos\varphi}`
  ], book + "6 · זרם נקוב של עומס יחיד",
    step("איזה הספק נתון?",
      "לכל עומס נתון ההספק הפעיל שלו במתח הנקוב לפאזה אחת.",
      r`P_{ph}=U_{ph}I_n\cos\varphi`),
    step("מבודדים זרם",
      "מחלקים במתח ובמקדם ההספק. הזרם הזה עוזר לזהות את העכבה, ובהמשך מחשבים את הזרם בפועל.",
      r`I_n=\frac{P_{ph}}{U_{ph}\cos\varphi}`));

  add(4, [
    r`I_n=\frac{U_{ph}}{|Z|}\quad\Longrightarrow\quad |Z|=\frac{U_{ph}}{\textcolor{#994910}{I_n}}`
  ], book + "3 · חוק אוהם",
    step("מתחילים בזרם הנקוב",
      "מחשבים אותו מנתוני לוחית העומס, כאשר המתח עליו נקוב.",
      r`I_n=P_{ph}/(U_{ph}\cos\varphi)`),
    step("מבודדים את גודל העכבה",
      "מחלקים את המתח הנקוב בזרם שמצאנו. בשאלה מניחים שהעכבה נשארת קבועה גם אם מתח העומס משתנה.",
      r`U_{ph}=I_n\lvert Z\rvert\Rightarrow\lvert Z\rvert=U_{ph}/I_n`));

  add(4, [
    r`\textcolor{#994910}{I_{n,1}}=\frac{2000}{230.9401\cdot 1}\approx \textcolor{#994910}{8.660254}\ \mathrm A`,
    r`\textcolor{#1d4e89}{Z_1}\approx \frac{230.9401}{\textcolor{#994910}{8.660254}}\approx \textcolor{#1d4e89}{26.6667}\ \Omega`
  ], book + "3, 6 · העומס הראשון",
    step("קודם זרם נקוב",
      "מקדם ההספק אחד ולכן מחלקים את ההספק במתח הפאזי.",
      r`I_{n,1}=\frac{2000}{(400/\sqrt3)\cdot1}\simeq8.660254\,A`),
    step("אחר כך חוק אוהם",
      "העומס התנגדותי ולכן זווית העכבה אפס.",
      r`Z_1=\frac{400/\sqrt3}{I_{n,1}}\simeq26.6667\,\Omega`));

  add(4, [
    r`\textcolor{#994910}{I_{n,2}}=\frac{1200}{230.9401\cdot 1}\approx \textcolor{#994910}{5.196153}\ \mathrm A`,
    r`\textcolor{#087066}{Z_2}\approx \frac{230.9401}{\textcolor{#994910}{5.196153}}\approx \textcolor{#087066}{44.4444}\ \Omega`
  ], book + "3, 6 · העומס השני",
    step("קודם זרם נקוב",
      "גם כאן מקדם ההספק אחד, אבל ההספק הנקוב קטן יותר.",
      r`I_{n,2}=\frac{1200}{(400/\sqrt3)\cdot1}\simeq5.196153\,A`),
    step("אחר כך חוק אוהם",
      "באותו מתח, זרם קטן יותר מתאים להתנגדות גדולה יותר.",
      r`Z_2=\frac{400/\sqrt3}{I_{n,2}}\simeq44.4444\,\Omega`));

  add(4, [
    r`\textcolor{#994910}{I_{n,3}}=\frac{1600}{230.9401\cdot 0.89}\approx \textcolor{#994910}{7.784498}\ \mathrm A`,
    r`|\textcolor{#733b94}{Z_3}|\approx \frac{230.9401}{\textcolor{#994910}{7.784498}}\approx \textcolor{#733b94}{29.6667}\ \Omega`
  ], book + "3, 6 · העומס השלישי",
    step("קודם זרם נקוב",
      "כאן רק חלק מהזרם תורם להספק הפעיל. מחלקים גם במקדם ההספק כדי לקבל את כל גודל הזרם.",
      r`I_{n,3}=\frac{1600}{(400/\sqrt3)\cdot0.89}\simeq7.784498\,A`),
    step("אחר כך חוק אוהם",
      "חלוקת הגדלים נותנת את גודל העכבה. את הזווית קובעים בנפרד.",
      r`\lvert Z_3\rvert=\frac{400/\sqrt3}{I_{n,3}}\simeq29.6667\,\Omega`));

  add(4, [
    r`\varphi_3=\cos^{-1}(0.89)\approx27.1268^\circ`,
    r`\textcolor{#733b94}{Z_3=|Z_3|\angle\varphi_3}\approx \textcolor{#733b94}{29.6667\mathopen{\angle}\underline{\quad 27.1268^\circ\,}}\ \Omega`
  ], book + "4, 6 · זווית העכבה",
    step("מוצאים את גודל הזווית",
      "מפעילים קוסינוס הפוך במצב מעלות. מקדם ההספק לבדו אינו קובע את הסימן.",
      r`\varphi_3=\cos^{-1}(0.89)\simeq27.1268^\circ`),
    step("למה סימן חיובי?",
      "בהנחת עומס השראתי הזרם מפגר אחרי המתח. בחלוקת מתח בזרם מחסרים את זווית הזרם ולכן זווית העכבה חיובית.",
      r`\angle Z=\angle U-\angle I`,
      r`Z_3\simeq29.6667\angle27.1268^\circ\,\Omega`));

  add(4, [
    r`U_N=\dfrac{\rule[-1.16em]{0pt}{1.16em}\textcolor{#1d4e89}{\dfrac{E_1}{Z_1}}+\textcolor{#087066}{\dfrac{E_2}{Z_2}}+\textcolor{#733b94}{\dfrac{E_3}{Z_3}}}{\rule{0pt}{1.7em}\textcolor{#1d4e89}{\dfrac{1}{Z_1}}+\textcolor{#087066}{\dfrac{1}{Z_2}}+\textcolor{#733b94}{\dfrac{1}{Z_3}}}`,
    r`U_N\approx\dfrac{\rule[-1.16em]{0pt}{1.16em}\textcolor{#1d4e89}{\dfrac{230.94\mathopen{\angle}\underline{\quad 0^\circ\,}}{26.6667}}+\textcolor{#087066}{\dfrac{230.94\mathopen{\angle}\underline{\quad -120^\circ\,}}{44.4444}}+\textcolor{#733b94}{\dfrac{230.94\mathopen{\angle}\underline{\quad 120^\circ\,}}{29.6667\mathopen{\angle}\underline{\quad 27.1268^\circ\,}}}}{\rule{0pt}{1.7em}\textcolor{#1d4e89}{\dfrac{1}{26.6667}}+\textcolor{#087066}{\dfrac{1}{44.4444}}+\textcolor{#733b94}{\dfrac{1}{29.6667\mathopen{\angle}\underline{\quad 27.1268^\circ\,}}}}`,
    r`U_N\approx 71.733\mathopen{\angle}\underline{\quad 39.691^\circ\,}\ \mathrm V`
  ], book + "4 · גזירת משפט מילמן מחוק הזרמים",
    step("מתחילים באפס הצף",
      "אין מוליך אפס שדרכו יכול לצאת זרם. לכן שלושת הזרמים הנכנסים לנקודת הכוכב מסתכמים לאפס. המתח על כל עומס הוא הפרש המתחים בין קצותיו.",
      r`I_1+I_2+I_3=0`,
      r`\frac{E_1-U_N}{Z_1}+\frac{E_2-U_N}{Z_2}+\frac{E_3-U_N}{Z_3}=0`),
    step("פותחים סוגריים",
      "מפרידים כל שבר לשניים. מעבירים את כל האיברים שמכילים את המתח הלא ידוע לצד השני ומוציאים אותו כגורם משותף.",
      r`\frac{E_i-U_N}{Z_i}=\frac{E_i}{Z_i}-U_N\frac1{Z_i}`,
      r`\frac{E_1}{Z_1}+\frac{E_2}{Z_2}+\frac{E_3}{Z_3}=U_N\left(\frac1{Z_1}+\frac1{Z_2}+\frac1{Z_3}\right)`),
    step("מחלקים בסוגריים",
      "מחלקים את כל אגף שמאל בסכום שבסוגריים. במחשבון מרוכב שומרים את זוויות המקורות ואת זווית העכבה השלישית, ומקיפים כל סכום בסוגריים.",
      r`U_N=\frac{E_1/Z_1+E_2/Z_2+E_3/Z_3}{1/Z_1+1/Z_2+1/Z_3}`,
      r`U_N\simeq55.1985+j45.8120`,
      r`=71.733\angle39.691^\circ\,V`));

  add(4, [
    r`I=\frac{E-U_N}{Z}`
  ], book + "3–4 · חוק אוהם כשהאפס צף",
    step("איזה מתח נמצא על העומס?",
      "שני קצות העומס נמדדים ביחס לאפס של המקור. מחסרים את מתח נקודת הכוכב ממתח הפאזה.",
      r`U_{Z_i}=E_i-U_N`),
    step("מחלקים בעכבה",
      "תחילה מבצעים חיסור מרוכב בסוגריים ורק אז מחלקים. חיסור הגדלים בלבד יאבד את כיוון המתח.",
      r`I_i=\frac{U_{Z_i}}{Z_i}=\frac{E_i-U_N}{Z_i}`));

  add(4, [
    r`I_1\approx\dfrac{\begin{gathered}230.94\mathopen{\angle}\underline{\quad 0^\circ\,}\\{}-(71.733\mathopen{\angle}\underline{\quad 39.691^\circ\,})\end{gathered}}{26.6667}`,
    r`I_1\approx 6.81\mathopen{\angle}\underline{\quad -14.61^\circ\,}\ \mathrm A`
  ], book + "3–4 · הזרם בפאזה 1",
    step("מוצאים מתח על העומס",
      "במחשבון מרוכב במעלות מחסרים את מתח האפס הצף ממתח המקור של הפאזה. שומרים את התוצאה המלאה.",
      r`U_{Z_1}=230.9401\angle(0^\circ)-71.733\angle39.691^\circ`,
      r`\simeq181.615\angle(-14.611^\circ)\,V`),
    step("מחלקים בעכבה",
      "העכבה ממשית וחיובית, ולכן זווית הזרם נשארת זהה לזווית המתח על העומס.",
      r`I_1=\frac{U_{Z_1}}{26.6667}\simeq6.81\angle(-14.61^\circ)\,A`));

  add(4, [
    r`I_2\approx\dfrac{\begin{gathered}230.94\mathopen{\angle}\underline{\quad -120^\circ\,}\\{}-(71.733\mathopen{\angle}\underline{\quad 39.691^\circ\,})\end{gathered}}{44.4444}`,
    r`I_2\approx 6.73\mathopen{\angle}\underline{\quad -124.77^\circ\,}\ \mathrm A`
  ], book + "3–4 · הזרם בפאזה 2",
    step("מוצאים מתח על העומס",
      "במחשבון מרוכב במעלות מחסרים את מתח האפס הצף ממתח המקור של הפאזה. שומרים את התוצאה המלאה.",
      r`U_{Z_2}=230.9401\angle(-120^\circ)-71.733\angle39.691^\circ`,
      r`\simeq299.251\angle(-124.772^\circ)\,V`),
    step("מחלקים בעכבה",
      "העכבה ממשית וחיובית, ולכן זווית הזרם נשארת זהה לזווית המתח על העומס.",
      r`I_2=\frac{U_{Z_2}}{44.4444}\simeq6.73\angle(-124.77^\circ)\,A`));

  add(4, [
    r`I_3\approx\dfrac{\begin{gathered}230.94\mathopen{\angle}\underline{\quad 120^\circ\,}\\{}-(71.733\mathopen{\angle}\underline{\quad 39.691^\circ\,})\end{gathered}}{29.6667\mathopen{\angle}\underline{\quad 27.1268^\circ\,}}`,
    r`I_3\approx 7.75\mathopen{\angle}\underline{\quad 110.78^\circ\,}\ \mathrm A`
  ], book + "3–4 · הזרם בפאזה 3",
    step("מוצאים מתח על העומס",
      "במחשבון מרוכב במעלות מחסרים את מתח האפס הצף ממתח המקור של הפאזה. שומרים את התוצאה המלאה.",
      r`U_{Z_3}=230.9401\angle(120^\circ)-71.733\angle39.691^\circ`,
      r`\simeq230.004\angle137.904^\circ\,V`),
    step("מחלקים בעכבה",
      "מחלקים את הגדלים ומחסרים את זווית העכבה מזווית המתח.",
      r`I_3=\frac{U_{Z_3}}{29.6667\angle27.127^\circ}\simeq7.75\angle110.78^\circ\,A`));

  add(4, [
    r`\begin{aligned}I_1&\approx6.590-j1.718\\I_2&\approx-3.840-j5.531\\I_3&\approx-2.750+j7.249\\I_1+I_2+I_3&\approx0\ \mathrm A\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 5 · בדיקת חוק הזרמים",
    step("למה הסכום צריך להתאפס?",
      "שלושת הענפים נפגשים באפס הצף בלי מסלול נוסף. כדי לבדוק את הסכום ממירים כל זרם לצורה מלבנית.",
      r`I=\lvert I\rvert(\cos\theta+j\sin\theta)`),
    step("בודקים כל ציר בנפרד",
      "שני הסכומים קרובים לאפס. שארית קטנה יכולה לנבוע מעיגול.",
      r`6.590-3.840-2.750=0`,
      r`-1.718-5.531+7.249=0`));

  add(4, [
    r`U_{N_2N_1}=V(N_2)-V(N_1)`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 5 · כיוון מדידת המתח",
    step("קובעים את נקודת הייחוס",
      "האות הראשונה בסימון המתח היא הנקודה הנמדדת. מחסרים ממנה את הפוטנציאל של הנקודה השנייה.",
      r`U_{N_2N_1}=V(N_2)-V(N_1)`),
    step("מה יקרה בהיפוך המדידה?",
      "אם בוחרים את אפס המקור כייחוס, המתח המבוקש הוא מתח הכוכב. היפוך הקצוות משנה סימן ומסובב את הזווית בחצי סיבוב.",
      r`V(N_1)=0\Rightarrow U_{N_2N_1}=U_N`,
      r`U_{N_1N_2}=-U_N`));

  add(4, [
    r`\underline S=|I|^2 Z`
  ], book + "4 · הספק מרוכב וצמוד הזרם",
    step("מתחילים בהגדרת ההספק",
      "כופלים מתח בצמוד של הזרם כדי לקבל את הפרש הזוויות. מציבים את חוק אוהם למתח על העומס.",
      r`\underline S=U_Z I^*,\qquad U_Z=ZI`),
    step("למה נשאר ריבוע בלי זווית?",
      "בנוסחאון פברואר 2026 בעמ׳ 4 הכוכבית ליד הזרם מסמנת צמוד מרוכב. בצמוד סימן הזווית מתהפך. בכפל הזרם בצמודו הזוויות מתבטלות והגדלים מוכפלים.",
      r`II^*=(a+jb)(a-jb)=a^2+b^2=\lvert I\rvert^2`,
      r`\underline S=ZII^*=\lvert I\rvert^2 Z`));

  add(4, [
    r`\begin{aligned}P_1&=6.81055^2\cdot26.6667\\&\approx1236.9\ \mathrm W\\[4pt]P_2&=6.73315^2\cdot44.4444\\&\approx2014.9\ \mathrm W\end{aligned}`
  ], book + "4 · הספק בשני הענפים ההתנגדותיים",
    step("לוקחים את הזרם בפועל",
      "בכל ענף התנגדותי המתח והזרם באותה זווית. לכן ההספק התגובתי שלו אפס.",
      r`P=\lvert I\rvert^2 R,\qquad Q=0`),
    step("מחשבים כל ענף בנפרד",
      "שומרים את הזרמים לפני עיגול. הענף השני צורך עכשיו יותר מהספקו הנקוב כי המתח עליו עלה.",
      r`P_1\simeq6.810548^2\cdot26.6667\simeq1236.90\,W`,
      r`P_2\simeq6.733152^2\cdot44.4444\simeq2014.90\,W`));

  add(4, [
    r`\begin{aligned}P&=1236.9+2014.9+1587.05\\&=4838.85\ \mathrm W\\Q&=813.07\ \mathrm{var}\end{aligned}`
  ], book + "4 · סכימת ההספקים בפועל",
    step("מאיפה מגיע ההספק השלישי?",
      "כופלים את ריבוע גודל הזרם בעכבה עם הזווית שלה, וממירים לצורה מלבנית.",
      r`\underline S_3\simeq7.752932^2\cdot29.6667\angle27.1268^\circ`,
      r`\simeq1587.05+j813.07\,\mathrm{VA}`),
    step("מחברים כל רכיב בנפרד",
      "כל הענפים תורמים להספק הפעיל. רק השלישי תורם להספק התגובתי. את הגודל לוקחים בסוף.",
      r`P\simeq1236.90+2014.90+1587.05`,
      r`=4838.85\,W`,
      r`Q\simeq813.07\,\mathrm{var},\quad\lvert S\rvert\simeq4906.68\,\mathrm{VA}`));

  add(4, [
    r`U_{Z_1}=U_{12}\frac{Z_1}{Z_1+Z_2}`,
    r`U_{Z_1}\approx \frac{(400\mathopen{\angle}\underline{\quad 30^\circ\,})\cdot26.6667}{26.6667+44.4444}`,
    r`U_{Z_1}\approx 150\mathopen{\angle}\underline{\quad 30^\circ\,}\ \mathrm V`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 5 · מחלק מתח אחרי ניתוק הפאזה השלישית",
    step("מזהים מעגל טורי",
      "נותר מסלול אחד בין שתי פאזות דרך שתי העכבות. המתח עליו הוא ההפרש המרוכב בין מתחי המקור.",
      r`U_{12}=E_1-E_2=400\angle30^\circ\,V`,
      r`I=U_{12}/(Z_1+Z_2)`),
    step("חוזרים לחוק אוהם בעומס הראשון",
      "כופלים את הזרם המשותף בעכבה הראשונה. שתי העכבות ממשיות ולכן היחס משנה רק את הגודל.",
      r`U_{Z_1}=IZ_1=U_{12}\frac{Z_1}{Z_1+Z_2}`,
      r`=400\angle30^\circ\cdot\frac38=150\angle30^\circ\,V`));

  add(4, [
    r`U_N=E_1-U_{Z_1}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 5 · מתח הכוכב החדש",
    step("הולכים מהמקור לכוכב",
      "מתח הפאזה הראשונה שווה לסכום המתח על העומס ומתח הכוכב. מבודדים את מתח הכוכב.",
      r`E_1=U_{Z_1}+U_N\Rightarrow U_N=E_1-U_{Z_1}`),
    step("מחסרים כמספרים מרוכבים",
      "ממירים חזרה להצגה בזווית ביחס לאפס המקור.",
      r`U_N\simeq230.9401\angle0^\circ-150\angle30^\circ`,
      r`\simeq101.0363-j75\simeq125.83\angle(-36.59^\circ)\,V`));

  add(4, [
    r`Q=0\quad\Rightarrow\quad\varphi=0^\circ`,
    r`\mathrm{PF}=\frac{P}{|S|}=\cos 0^\circ=1`
  ], book + "4 · מקדם הספק אחרי הניתוק",
    step("מי נשאר מחובר?",
      "הענף היחיד שצרך הספק תגובתי נותק. בשני הנגדים שנותרו ההספק הפעיל חיובי וההספק התגובתי אפס.",
      r`Q=0+0=0,\qquad \varphi=\tan^{-1}(Q/P)=0^\circ`),
    step("מחשבים את היחס",
      "גודל ההספק המדומה שווה עכשיו להספק הפעיל.",
      r`\lvert S\rvert=\sqrt{P^2+0^2}=P`,
      r`\mathrm{PF}=P/\lvert S\rvert=1`));

  add(5, [
    r`C=\textcolor{#1d4e89}{l_1C_{01}}+\textcolor{#087066}{l_2C_{02}}`,
    r`C=\textcolor{#1d4e89}{40\cdot0.008}+\textcolor{#087066}{35\cdot0.2}`,
    r`C=0.32+7=7.32\ \mathrm{\mu F}`
  ], book + "22 · קיבול לאדמה של פאזה אחת",
    step("ממירים קיבול לקילומטר לקיבול כולל",
      "לכל סוג קו מכפילים את אורכו בקיבול לקילומטר. שתי התוצאות במיקרו־פאראד.",
      r`C_1=40\cdot0.008=0.32,\quad C_2=35\cdot0.2=7`),
    step("למה מחברים?",
      "במודל המרוכז שני הקיבולים מחוברים בין אותה פאזה לאדמה. במקביל הקיבולים מסתכמים. כאן עדיין מחשבים פאזה אחת.",
      r`C=C_1+C_2=7.32\,\mu F`));

  add(5, [
    r`U_{ph}=\frac{\textcolor{#1d4e89}{U_L}}{\sqrt3}=\frac{\textcolor{#1d4e89}{33\,000}}{\sqrt3}\approx19\,052.56\ \mathrm V`
  ], book + "3, 22 · המתח על הקיבול במצב תקין",
    step("מזהים את המתח הנתון",
      "מתח הרשת הוא בין פאזות. ברשת מאוזנת גודל ההפרש בין שני מתחי פאזה בזווית של 120 מעלות הוא פי שורש שלוש.",
      r`U_L=\sqrt3 U_{ph}`),
    step("עוברים לוולט",
      "במצב התקין והמאוזן זה גם המתח בין כל פאזה לאדמה.",
      r`U_{ph}=33\,000/\sqrt3\simeq19\,052.56\,V`));

  add(5, [
    r`I_C=\frac{U_{ph}}{X_C}\qquad\frac1{X_C}=2\pi fC`,
    r`I_C=2\pi \textcolor{#733b94}{f}\textcolor{#087066}{C}\cdot \textcolor{#1d4e89}{U_{ph}}`,
    r`I_C=2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#087066}{7.32\cdot10^{-6}}\cdot\frac{33\,000}{\sqrt3}`,
    r`I_C\approx43.8141\ \mathrm A`
  ], book + "22 · זרם טעינה קיבולי",
    step("מתחילים בחוק אוהם",
      "מחלקים את מתח הפאזה בגודל ההיגב הקיבולי. חילוק בשבר הופך לכפל בהופכי שלו.",
      r`X_C=\frac1{2\pi f C},\qquad I_C=\frac{U_{ph}}{X_C}=2\pi f C U_{ph}`),
    step("מתאימים יחידות",
      "מיקרו פירושו מיליונית. התוצאה היא הזרם בצד הראשוני בפאזה הנמדדת. המרה לצד המשני הייתה דורשת יחס השנאה.",
      r`I_C=2\pi\cdot50\cdot7.32\cdot10^{-6}\frac{33\,000}{\sqrt3}\simeq43.8141\,A`));

  add(5, [
    r`I_{CK}=3\textcolor{#1d4e89}{I_C}`,
    r`I_{CK}=3\cdot\textcolor{#1d4e89}{43.8141}\approx131.44\ \mathrm A`,
    r`2\cdot(\sqrt3 I_C)\cos30^\circ=3I_C`
  ], book + "22 · מקור המקדם שלוש בתקלת אדמה",
    step("מה קורה בשתי הפאזות הבריאות?",
      "במודל של מגע ישיר באדמה, המתח של כל פאזה בריאה כלפי האדמה גדל למתח שלוב. גם הזרם הקיבולי גדל באותו יחס.",
      r`I_{\rm healthy}=\sqrt3 I_C`),
    step("למה מתקבל פי שלושה?",
      "שני המתחים נמדדים ביחס לאותה פאזה מקוצרת ולכן הזווית ביניהם 60 מעלות. גם שני הזרמים מקדימים באותה זווית. הרכיבים לרוחב מתבטלים וההיטלים על חוצה הזווית מצטרפים.",
      r`I_{CK}=2\sqrt3 I_C\cos30^\circ=3I_C`,
      r`=3\cdot43.8141\simeq131.44\,A`));

  add(5, [
    r`I_L=\frac{\textcolor{#1d4e89}{U_{ph}}}{2\pi \textcolor{#733b94}{f}\textcolor{#087066}{L}}`,
    r`I_L=\frac{\textcolor{#1d4e89}{\dfrac{33\,000}{\sqrt3}}}{2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#087066}{0.5}}`,
    r`I_L\approx121.29\ \mathrm A`
  ], book + "22 · זרם סליל הכיבוי",
    step("מה המתח על הסליל?",
      "במגע ישיר לאדמה נקודת הכוכב זזה ביחס לאדמה בגודל מתח פאזה. הסליל מחובר ביניהן.",
      r`U_{\rm coil}=33\,000/\sqrt3,\quad X_L=2\pi fL`),
    step("מפעילים את חוק אוהם",
      "מחלקים את המתח בהיגב הסליל בהזנחת הפסדים.",
      r`I_L=\frac{33\,000/\sqrt3}{2\pi\cdot50\cdot0.5}\simeq121.29\,A`));

  add(5, [
    r`|I_f|=|\textcolor{#1d4e89}{I_{CK}}-\textcolor{#087066}{I_L}|`,
    r`|I_f|\approx|\textcolor{#1d4e89}{131.44}-\textcolor{#087066}{121.29}|=10.15\ \mathrm A`
  ], book + "22 · הזרם שנותר בתקלה",
    step("למה מחסרים?",
      "במודל ללא הפסדים הזרם ההשראתי והתרומה הקיבולית בכיוונים מנוגדים. בוחרים את הכיוון הקיבולי כחיובי.",
      r`I_{\rm net}=I_{CK}-I_L`),
    step("מי גדול יותר?",
      "ההפרש חיובי בכיוון שבחרנו ולכן הזרם שנותר קיבולי. הערך המוחלט נותן את הגודל.",
      r`\lvert I_f\rvert\simeq\lvert131.44-121.29\rvert=10.15\,A`));

  add(5, [
    r`C_{\rm new}=\textcolor{#1d4e89}{l_1C_{01}}+\textcolor{#087066}{(l_2+\Delta l)C_{02}}`,
    r`C_{\rm new}=\textcolor{#1d4e89}{40\cdot0.008}+\textcolor{#087066}{(35+30)\cdot0.2}`,
    r`C_{\rm new}=13.32\ \mathrm{\mu F}`
  ], book + "22 · קיבול הרשת המורחבת",
    step("איזה קטע התארך?",
      "נוספו שלושים ק״מ של כבל תת־קרקעי. משתמשים בקיבול לקילומטר של הכבל הזה.",
      r`\Delta C=30\cdot0.2=6\,\mu F`),
    step("מוסיפים לקיבול הקודם",
      "הקטע העילי נשאר באותו אורך. הקיבול החדש עדיין מחושב לפאזה אחת.",
      r`C_{\rm new}=7.32+6=13.32\,\mu F`));

  add(5, [
    r`L_{\rm eq}=\frac{1}{3\textcolor{#733b94}{\omega}^2 \textcolor{#087066}{C_{\rm new}}}`,
    r`L_{\rm eq}=\frac{1}{3\textcolor{#733b94}{(2\pi\cdot50)}^2\cdot\textcolor{#087066}{13.32\cdot10^{-6}}}`,
    r`L_{\rm eq}\approx0.2535565\ \mathrm H`
  ], book + "22 · גזירת תנאי הקיזוז",
    step("משווים זרמים",
      "לקיזוז מלא במודל השאלה דרוש זרם השראתי בגודל התרומה הקיבולית. מתח הפאזה משותף לשני הצדדים ומצטמצם.",
      r`\frac{U_{ph}}{\omega L_{\rm eq}}=3\omega C_{\rm new}U_{ph}`),
    step("מבודדים את ההשראות השקולה",
      "כופלים בתדירות הזוויתית והופכים את השבר. מתקבלת ההשראות הדרושה לשני הסלילים יחד.",
      r`1/L_{\rm eq}=3\omega^2 C_{\rm new}`,
      r`L_{\rm eq}=\frac{1}{3(2\pi\cdot50)^2\cdot13.32\cdot10^{-6}}`,
      r`\simeq0.2535565\,H`));

  add(5, [
    r`\frac1{L_{\rm eq}}=\frac1{L_1}+\frac1{L_2}`
  ], book + "22 · שילוב שני סלילים לפי חוק הזרמים",
    step("המתח משותף",
      "במודל של סלילים אידיאליים ללא צימוד, שני הזרמים באותה זווית ומסתכמים. כל ענף מקבל את מלוא המתח.",
      r`\frac{U}{\omega L_{\rm eq}}=\frac{U}{\omega L_1}+\frac{U}{\omega L_2}`),
    step("מצמצמים את הגורם המשותף",
      "מחלקים את כל האיברים במתח חלקי התדירות הזוויתית. מכאן שההשראות השקולה קטנה מכל סליל בנפרד.",
      r`\frac1{L_{\rm eq}}=\frac1{L_1}+\frac1{L_2}`));

  add(5, [
    r`L_2=\frac{1}{\dfrac1{\textcolor{#087066}{L_{\rm eq}}}-\dfrac1{\textcolor{#1d4e89}{L_1}}}`,
    r`L_2=\frac{1}{\dfrac1{\textcolor{#087066}{0.2535565}}-\dfrac1{\textcolor{#1d4e89}{0.5}}}`,
    r`L_2\approx0.51443\ \mathrm H`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 6 · בידוד הסליל הנוסף",
    step("מחסרים את תרומת הסליל הקיים",
      "בחיבור מקביל מחסרים את ההופכיים. התוצאה בשלב הזה היא עדיין אחד חלקי ההשראות המבוקשת.",
      r`1/L_2=1/L_{\rm eq}-1/L_1`),
    step("הופכים את כל ההפרש",
      "במחשבון שמים סוגריים סביב כל המכנה.",
      r`L_2=\frac{1}{1/0.2535565-1/0.5}\simeq0.51443\,H`));

  add(5, [
    r`I_{CK,\rm new}=3\cdot2\pi \textcolor{#733b94}{f}\textcolor{#087066}{C_{\rm new}}\textcolor{#1d4e89}{U_{ph}}`,
    r`I_{CK,\rm new}=3\cdot2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#087066}{13.32\cdot10^{-6}}\cdot\frac{33\,000}{\sqrt3}`,
    r`I_{CK,\rm new}\approx239.18\ \mathrm A`
  ], book + "22 · זרם קיבולי לאחר ההרחבה",
    step("חוזרים לזרם של פאזה אחת",
      "המתח והתדר נשארו קבועים. רק הקיבול גדל.",
      r`I_{C,\rm new}=2\pi f C_{\rm new}U_{ph}`),
    step("עוברים לתקלה",
      "מכפילים בשלוש בגלל הסכום הווקטורי של זרמי שתי הפאזות הבריאות. זה הזרם שצריך לקזז.",
      r`I_{CK,\rm new}=3\cdot2\pi\cdot50\cdot13.32\cdot10^{-6}\frac{33\,000}{\sqrt3}`,
      r`I_{CK,\rm new}\simeq239.18\,A`));

  add(5, [
    r`I_{L_2}=239.18-121.29=117.89\ \mathrm A`,
    r`L_2=\frac{\textcolor{#1d4e89}{U_{ph}}}{2\pi \textcolor{#733b94}{f} \textcolor{#087066}{I_{L_2}}}`,
    r`L_2=\frac{\textcolor{#1d4e89}{\dfrac{33\,000}{\sqrt3}}}{2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#087066}{117.89}}\approx0.5144\ \mathrm H`
  ], book + "22 · דרך נוספת לפי הזרם החסר",
    step("כמה חסר לקיזוז?",
      "הסליל המקורי עדיין מספק אותו זרם כי המתח עליו לא השתנה. הסליל הנוסף משלים את ההפרש.",
      r`I_{L_2}\simeq239.18-121.29=117.89\,A`),
    step("מוצאים היגב ואז השראות",
      "מחלקים מתח בזרם לקבלת היגב, ואז מחלקים בתדירות הזוויתית.",
      r`X_{L_2}=U_{ph}/I_{L_2}`,
      r`L_2=\frac{X_{L_2}}{2\pi f}\simeq\frac{33\,000/\sqrt3}{2\pi\cdot50\cdot117.89}\simeq0.5144\,H`));

  add(5, [
    r`\frac1{1/0.5+1/0.537}\approx0.25892\ \mathrm H`,
    r`\frac1{1/0.5+1/0.51443}\approx0.25356\ \mathrm H`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 6 · בדיקה בהצבה חוזרת",
    step("מה משווים?",
      "מחברים כל ערך מוצע במקביל לסליל הקיים. בודקים אם מתקבלת ההשראות השקולה שחושבה מתנאי הקיזוז.",
      r`L_{\rm eq}=\frac1{1/0.5+1/L_2}`,
      r`L_{\rm target}\simeq0.25356\,H`),
    step("איזו תוצאה משחזרת את היעד?",
      "הערך הראשון מובא להשוואה בלבד. השני משחזר את היעד עד כדי עיגול.",
      r`0.537\,H\longrightarrow0.25892\,H`,
      r`0.51443\,H\longrightarrow0.25356\,H`));

  add(5, [
    r`U_{\rm healthy}\approx\sqrt3\,\textcolor{#1d4e89}{U_{ph}}`,
    r`U_{\rm healthy}\approx\sqrt3\cdot\frac{33}{\sqrt3}=33\ \mathrm{kV}`
  ], book + "3, 22 · מתח פאזה בריאה לאדמה",
    step("נקודת הייחוס משתנה",
      "במגע ישיר של הפאזה השנייה באדמה, הפוטנציאל שלה שווה לפוטנציאל האדמה. מתח פאזה בריאה לאדמה הוא לכן הפרש בין שתי פאזות.",
      r`U_{1E}=E_1-E_2`),
    step("לוקחים את גודל המתח השלוב",
      "במצב הזה גודל המתח לאדמה בפאזות הבריאות גדל פי שורש שלוש ביחס למצב התקין.",
      r`\lvert U_{1E}\rvert=\sqrt3 U_{ph}=\sqrt3\frac{33}{\sqrt3}=33\,kV`));

  add(6, [
    r`P=\textcolor{#1d4e89}{n}\cdot\textcolor{#087066}{P_1}\cdot\textcolor{#733b94}{k}`,
    r`P=\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{3}\cdot\textcolor{#733b94}{0.5}`,
    r`P=12\ \mathrm{kW}`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 7 · הספק פעיל לפי מקדם הבו־זמניות בטבלה",
    step("מתחילים בהספק המותקן",
      "מספר הצרכנים בקבוצה כפול הספק של יחידה אחת נותן את ההספק המותקן בקבוצה.",
      r`P_{\rm installed}=nP_1=8\cdot3=24\,kW`),
    step("כמה נכלל בשיא המחושב?",
      "כופלים במקדם הנתון לשורה פעם אחת. בדוגמה מחשיבים מחצית מההספק המותקן.",
      r`P=kP_{\rm installed}=0.5\cdot24=12\,kW`));

  add(6, [
    r`Q=\textcolor{#1d4e89}{P}\tan(\cos^{-1}(\textcolor{#087066}{\cos\varphi}))`,
    r`Q=\textcolor{#1d4e89}{12}\tan(\cos^{-1}(\textcolor{#087066}{0.95}))`
  ], book + "6 · הספק תגובתי לקבוצה",
    step("קוראים את משולש ההספקים",
      "היחס בין הניצב התגובתי לפעיל הוא טנגנס הזווית. מוצאים את הזווית ממקדם ההספק.",
      r`\tan\varphi=Q/P,\qquad\varphi=\cos^{-1}(\mathrm{PF})`),
    step("משתמשים בהספק לאחר המקדם",
      "לקבוצה הראשונה כבר חושבו 12 קילוואט. כופלים בטנגנס פעם אחת.",
      r`Q=12\tan(\cos^{-1}0.95)\simeq3.944\,\mathrm{kvar}`));

  add(6, [
    r`\underline S=\textcolor{#1d4e89}{P_\Sigma}+j\textcolor{#087066}{Q_\Sigma}`,
    r`\underline S=\textcolor{#1d4e89}{276.2}+j\textcolor{#087066}{126.37}`
  ], book + "4, 6 · חיבור קבוצות צרכנים",
    step("אוספים את ההספק הפעיל",
      "מחברים את שבע השורות אחרי הפעלת המקדם המתאים לכל שורה.",
      r`P_\Sigma=12+50+5+80+66+27.2+36`,
      r`P_\Sigma=276.2\,kW`),
    step("אוספים בנפרד את ההספק התגובתי",
      "לכל שורה זווית משלה. שורה עם מקדם הספק אחד תורמת אפס לרכיב הזה. מחברים לפני עיגול.",
      r`Q_\Sigma=\sum_i P_i\tan(\cos^{-1}\mathrm{PF}_i)\simeq126.37\,\mathrm{kvar}`,
      r`\underline S=P_\Sigma+jQ_\Sigma`));

  add(6, [
    r`|S|=\sqrt{\textcolor{#1d4e89}{P_\Sigma}^2+\textcolor{#087066}{Q_\Sigma}^2}`,
    r`|S|=\sqrt{\textcolor{#1d4e89}{276.2}^2+\textcolor{#087066}{126.37}^2}`,
    r`|S|\approx303.74\ \mathrm{kVA}`
  ], book + "4, 6 · גודל ההספק הכולל",
    step("למה פיתגורס?",
      "הסכומים הפעיל והתגובתי נמצאים על צירים ניצבים. ההספק המדומה הוא אורך היתר של המשולש הכולל.",
      r`\lvert S\rvert^2=P_\Sigma^2+Q_\Sigma^2`),
    step("מוציאים שורש",
      "שתי הכמויות כבר ביחידות של אלפים ולכן התוצאה בקילו־וולט־אמפר.",
      r`\lvert S\rvert\simeq\sqrt{276.2^2+126.37^2}\simeq303.74\,\mathrm{kVA}`));

  add(6, [
    r`I_b=\frac{\textcolor{#1d4e89}{|S|}}{\sqrt3\cdot\textcolor{#087066}{U_L}}`,
    r`I_b=\frac{\textcolor{#1d4e89}{303.74\cdot1000}}{\sqrt3\cdot\textcolor{#087066}{400}}`,
    r`I_b\approx438.41\ \mathrm A`
  ], book + "3–4 · זרם העבודה ובחירה מתוך רשימת המפסקים בשאלה",
    step("מאיפה מגיע שורש שלוש?",
      "בעומס מאוזן סוכמים שלוש פאזות ומציבים מתח פאזי שווה למתח שלוב חלקי שורש שלוש.",
      r`\lvert S\rvert=3U_{ph}I_b=\sqrt3 U_L I_b`),
    step("מבודדים זרם",
      "ממירים לוולט־אמפר. מקדם ההספק כבר נכלל בחישוב. מתוך הרשימה בוחרים 500 אמפר וממשיכים לבדוק את הכבלים.",
      r`I_b=\frac{303.74\cdot1000}{\sqrt3\cdot400}\simeq438.41\,A`));

  add(6, [
    r`I'_{z,\Sigma}=\textcolor{#1d4e89}{n}\cdot\textcolor{#087066}{I_z}\cdot\textcolor{#733b94}{k_t}`,
    r`I'_{z,\Sigma}=\textcolor{#1d4e89}{2}\cdot\textcolor{#087066}{257}\cdot\textcolor{#733b94}{0.95}`,
    r`488.3\ \mathrm A&lt;500\ \mathrm A`
  ], rules + " · שיטה ו׳ בעמ׳ 397, טבלה 90.4 בעמ׳ 392 וטבלה 1 בעמ׳ 380",
    step("בודקים את המקרה הנוח לשני כבלים",
      "בטבלה 90.4 בעמודת נחושת תלת־מופעי, חתך 120 ממ״ר נותן 257 אמפר. בטבלה 1, בשורת אוויר 40 מעלות ובעמודת בידוד 90 מעלות, מקדם הטמפרטורה הוא 0.95.",
      r`I'_{z,1}=257\cdot0.95=244.15\,A`),
    step("למה עוברים לשלושה?",
      "אפילו לפני הפחתה בגלל קיבוץ, שני כבלים כאלה אינם מגיעים לזרם המפסק. זהו חסם עליון במסגרת הטבלה והחתכים שנבדקו.",
      r`I'_{z,\Sigma}\le2\cdot244.15=488.3\,A<500\,A`));

  add(6, [
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{I_n}}{\textcolor{#087066}{n}\cdot\textcolor{#733b94}{k_t}\cdot\textcolor{#994910}{k_g}}`
  ], rules + " · תקנה 8, עמ׳ 374–375 · מעבר מכושר העמסה מתוקן לזרם הטבלה",
    step("מתחילים מהתנאי על המפסק",
      "מניחים כבלים במקביל באותו חומר, חתך ואורך, עם תנאי התקנה וחיבורים זהים וחלוקת זרם שווה. כל כבל תורם את זרם הטבלה לאחר תיקוני טמפרטורה וקיבוץ.",
      r`I_n\le I'_{z,\Sigma}=n I_z k_t k_g`),
    step("למה מחלקים במקדמים?",
      "מחפשים את הערך שיש לקרוא בטבלה לפני ההפחתה. מחלקים את שני האגפים במספר הכבלים ובשני המקדמים החיוביים.",
      r`I_z\ge\frac{I_n}{n k_t k_g},\qquad I_{z,\min}=\frac{500}{3\cdot0.95\cdot k_g}`));

  add(6, [
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{500}}{\textcolor{#087066}{3}\cdot\textcolor{#733b94}{0.95}\cdot\textcolor{#994910}{0.70}}`,
    r`I_{z,\min}\approx250.63\ \mathrm A`
  ], rules + " · טבלה 4 בעמ׳ 382 וטבלה 90.4 בעמ׳ 392",
    step("בוחרים שורה לפי סידור הכבלים",
      "בהנחת כבלים צמודים בתעלה סגורה קוראים בטבלה 4 שורה 1, עמודת שלושה כבלים רב־גידיים. גם הכבלים המקבילים עצמם מחממים זה את זה.",
      r`k_g=0.70`,
      r`I_{z,\min}=\frac{500}{3\cdot0.95\cdot0.70}\simeq250.63\,A`),
    step("בוחרים את השורה הראשונה שמספיקה",
      "בעמודת נחושת תלת־מופעי בטבלה 90.4, חתך 95 ממ״ר נותן 224 אמפר וחתך 120 נותן 257. לכן נבחר 120 ממ״ר לכל מוליך מופע.",
      r`224<250.63\le257`));

  add(6, [
    r`I'_{z,\Sigma}=\textcolor{#087066}{n}\cdot\textcolor{#1d4e89}{I_z}\cdot\textcolor{#733b94}{k_t}\cdot\textcolor{#994910}{k_g}`,
    r`I'_{z,\Sigma}=\textcolor{#087066}{3}\cdot\textcolor{#1d4e89}{257}\cdot\textcolor{#733b94}{0.95}\cdot\textcolor{#994910}{0.70}`,
    r`I'_{z,\Sigma}\approx512.72\ \mathrm A`
  ], rules + " · טבלאות 1, 4, 90.4 בעמ׳ 380, 382, 392",
    step("בודקים כבל אחד",
      "לחתך שנבחר קוראים 257 אמפר. הפעם עוברים מהטבלה לתנאי ההתקנה ולכן כופלים בשני מקדמי ההפחתה.",
      r`I'_{z,1}=257\cdot0.95\cdot0.70=170.905\,A`),
    step("מחברים שלושה כבלים",
      "בהנחת חלוקה שווה בין שלושת הכבלים המקבילים מקבלים את כושר ההעמסה הכולל.",
      r`I'_{z,\Sigma}=3\cdot170.905=512.715\,A`));

  add(6, [
    r`I_b\le I_n\le I'_{z,\Sigma}`,
    r`438.41\le500\le512.72`
  ], rules + " · התאמת המפסק לעומס ולכבלים",
    step("בודקים את הגבול התחתון",
      "זרם הכוונון של המפסק צריך להספיק לזרם העבודה המחושב.",
      r`I_b\le I_n\Rightarrow438.41\le500`),
    step("בודקים את הגבול העליון",
      "משווים את הכוונון לכושר ההעמסה הכולל אחרי ההפחתות. לאחר מכן בודקים גם את זרם הבדיקה.",
      r`I_n\le I'_{z,\Sigma}\Rightarrow500\le512.715`));

  add(6, [
    r`1.3\cdot\textcolor{#1d4e89}{I_n}\le1.45\cdot\textcolor{#087066}{I'_{z,\Sigma}}`,
    r`1.3\cdot\textcolor{#1d4e89}{500}\le1.45\cdot\textcolor{#087066}{512.715}`,
    r`650\ \mathrm A&lt;743.44\ \mathrm A`
  ], rules + " · התנאי השני וזרם הבדיקה",
    step("מאיפה מגיע 1.3?",
      "בפתרון מניחים מפסק אוטומטי מתכוונן. בשורה המתאימה בעמ׳ 373 זרם הבדיקה מתקבל מהכפלת זרם הכוונון ב־1.3.",
      r`I_2=1.3I_n=1.3\cdot500=650\,A`),
    step("למה משווים ל־1.45?",
      "זה הגורם בצד כושר ההעמסה בתנאי השני בתקנה. מציבים את כושר ההעמסה המתוקן של הכבלים יחד.",
      r`I_2\le1.45 I'_{z,\Sigma}`,
      r`650\le1.45\cdot512.715\simeq743.44\,A`));

  add(6, [
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{500}}{\textcolor{#087066}{3}\cdot\textcolor{#733b94}{0.95}\cdot\textcolor{#994910}{0.79}}`,
    r`I_{z,\min}\approx222.07\ \mathrm A`,
    r`3\cdot224\cdot0.95\cdot0.79\approx504.34\ \mathrm A`
  ], rules + " · חלופה מותנית, טבלה 4 שורה 2 בעמ׳ 382 וטבלה 90.4 בעמ׳ 392",
    step("מתי משתמשים במקדם החלופי?",
      "רק אם הסידור מתאים לשורה 2, שכבה אחת על קיר, רצפה או מגש לא מחורר. בעמודת שלושה כבלים מתקבל 0.79. החלופה מניחה שגם שאר נתוני ההעמסה נשארים מתאימים.",
      r`I_{z,\min}=\frac{500}{3\cdot0.95\cdot0.79}\simeq222.07\,A`),
    step("חוזרים לטבלה ובודקים",
      "בחתך 95 ממ״ר קוראים 224 אמפר לנחושת תלת־מופעית. בחלופה הזאת בלבד די בכך מבין שני הסידורים שנבדקו.",
      r`I'_{z,\Sigma}=3\cdot224\cdot0.95\cdot0.79`,
      r`\simeq504.34\,A>500\,A`));

  // Additional substitutions for the classroom method in lesson 3.

  add(6, [
    r`P_{\rm inst}=n\cdot P_{\rm unit}`,
    r`P_{\rm inst}=8\cdot 3=24\ \mathrm{kW}`,
    r`P=n\cdot P_{\rm unit}\cdot K`,
    r`P_{1}=8\cdot 3\cdot 0.5=12\ \mathrm{kW}`,
    r`P_{2}=10\cdot 5\cdot 1=50\ \mathrm{kW}`,
    r`P_{3}=1\cdot 5\cdot 1=5\ \mathrm{kW}`,
    r`P_{4}=1\cdot 80\cdot 1=80\ \mathrm{kW}`,
    r`P_{5}=2\cdot 33\cdot 1=66\ \mathrm{kW}`,
    r`P_{6}=4\cdot 8\cdot 0.85=27.2\ \mathrm{kW}`,
    r`P_{7}=100\cdot 3.6\cdot 0.1=36\ \mathrm{kW}`
  ], book + "6 · הספק פעיל ומקדם ההספק",
    step("כמה יחידות יש?",
      "ההספק החשמלי בטבלה הוא ליחידה. מכפילים בכמות לקבלת ההספק המותקן, ללא תיקון נצילות נוסף.",
      r`P_{\rm inst}=n\cdot P_{\rm unit}`),
    step("כמה מהן פועלות יחד?",
      "מקדם הבו־זמניות חל על הקבוצה. לדוגמה בשורה הראשונה מקבלים",
      r`P=8\cdot3\cdot0.5=12\ \mathrm{kW}`));

  add(6, [
    r`\varphi=\cos^{-1}(\cos\varphi)`,
    r`\varphi_1=\cos^{-1}(0.95)\approx18.19^\circ`,
    r`\underline S=\frac{P}{\cos\varphi}\angle\varphi`,
    r`\underline S_{1}=\frac{12}{0.95}\angle\cos^{-1}(0.95)`,
    r`\underline S_{1}\approx 12.63\angle 18.19^\circ\ \mathrm{kVA}`,
    r`\underline S_{2}=\frac{50}{0.95}\angle\cos^{-1}(0.95)`,
    r`\underline S_{2}\approx 52.63\angle 18.19^\circ\ \mathrm{kVA}`,
    r`\underline S_{3}=\frac{5}{1}\angle\cos^{-1}(1)`,
    r`\underline S_{3}\approx 5.00\angle 0.00^\circ\ \mathrm{kVA}`,
    r`\underline S_{4}=\frac{80}{0.87}\angle\cos^{-1}(0.87)`,
    r`\underline S_{4}\approx 91.95\angle 29.54^\circ\ \mathrm{kVA}`,
    r`\underline S_{5}=\frac{66}{0.9}\angle\cos^{-1}(0.9)`,
    r`\underline S_{5}\approx 73.33\angle 25.84^\circ\ \mathrm{kVA}`,
    r`\underline S_{6}=\frac{27.2}{0.85}\angle\cos^{-1}(0.85)`,
    r`\underline S_{6}\approx 32.00\angle 31.79^\circ\ \mathrm{kVA}`,
    r`\underline S_{7}=\frac{36}{0.95}\angle\cos^{-1}(0.95)`,
    r`\underline S_{7}\approx 37.89\angle 18.19^\circ\ \mathrm{kVA}`
  ], book + "6 · הספק פעיל ומקדם ההספק",
    step("מה קובע את הכיוון?",
      "מקדם ההספק הוא קוסינוס הזווית. במצב מעלות מפעילים קוסינוס הפוך. בהנחת אופי השראי הזווית חיובית.",
      r`\varphi=\cos^{-1}(\mathrm{pf})`),
    step("מה קובע את הגודל?",
      "ההספק הפעיל הוא ההיטל האופקי. מחלקים בקוסינוס כדי לשחזר את אורך הווקטור ורושמים לצדו את הזווית.",
      r`P=|S|\cos\varphi \Rightarrow \underline S=\frac P{\cos\varphi}\angle\varphi`));

  add(6, [
    r`\underline S_\Sigma=\sum_{i=1}^{7}\underline S_i`,
    r`\begin{aligned}\underline S_\Sigma={}&\underline S_1+\underline S_2+\underline S_3+\underline S_4\\&+\underline S_5+\underline S_6+\underline S_7\end{aligned}`,
    r`\underline S_\Sigma\approx 303.73702\angle 24.59^\circ\ \mathrm{kVA}`
  ], book + "6 · הספק פעיל ומקדם ההספק",
    step("למה מחברים בזוויות?",
      "כל קבוצה מוסיפה הספק פעיל והספק היגבי בכיוון שלה. חיבור מרוכב שומר את שני הרכיבים.",
      r`\underline S_\Sigma=\sum_{i=1}^7\underline S_i`),
    step("מה משמש לבחירת המפסק?",
      "לוקחים את גודל התוצאה אחרי החיבור, ורק בסוף מעגלים לתצוגה.",
      r`|\underline S_\Sigma|\approx303.74\,\mathrm{kVA}`));

  add(6, [
    r`1\ \mathrm{kVA}=1000\ \mathrm{VA}`,
    r`|S_\Sigma|\approx303.73702\cdot1000`,
    r`\approx303\,737.02\ \mathrm{VA}`
  ], book + "3, 6 · מתח שלוב והספק בהזנה מאוזנת",
    step("מה מסמלת התחילית קילו?",
      "בכל קילו־וולט־אמפר יש אלף וולט־אמפר. ממירים את המונה לפני הצבת המתח בוולט.",
      r`1\,\mathrm{kVA}=10^3\,\mathrm{VA}`),
    step("בודקים יחידות",
      "אחרי חלוקה במתח נותרת יחידת זרם. שורש שלוש הוא מספר חסר יחידות.",
      r`\frac{\mathrm{VA}}{\mathrm V}=\mathrm A`));

  add(6, [
    r`S=3\cdot U_{\rm ph}\cdot I_b`,
    r`U_{\rm ph}=\frac{U_L}{\sqrt3}`,
    r`S=\sqrt3\cdot U_L\cdot I_b`,
    r`I_b=\frac{S}{\sqrt3\cdot U_L}`,
    r`I_b\approx\frac{303\,737.02}{\sqrt3\cdot400}`,
    r`I_b\approx438.407\ \mathrm{A}`
  ], book + "3, 6 · מתח שלוב והספק בהזנה מאוזנת",
    step("מתחילים ממופע יחיד",
      "בכוכב שקול מאוזן הזרם בכל מופע שווה לזרם הקו. כופלים בשלושה מופעים שווים.",
      r`S=3 U_{\rm ph}I_b`),
    step("עוברים למתח השלוב",
      "מחלקים מתח שלוב בשורש שלוש כדי לקבל מתח מופעי. מבודדים את הזרם על ידי חלוקה בגורם הכופל אותו.",
      r`S=3\frac{U_L}{\sqrt3}I_b\Rightarrow I_b=\frac S{\sqrt3 U_L}`));

  add(6, [
    r`I_b\le I_n`,
    r`400<438.407<500\ \mathrm{A}`
  ], rules,
    step("מהו תנאי הסף?",
      "המבטח נדרש לאפשר לזרם העבודה לעבור. אין לעגל את הזרם כלפי מטה כדי להתאים לדירוג.",
      r`I_b\le I_n`),
    step("משווים לרשימה בשאלון",
      "בוחרים את הדירוג הראשון שאינו קטן מהזרם המחושב. הגנה על המוליכים מחייבת גם בדיקת גבול עליון.",
      r`400<438.407<500\,\mathrm A`));

  add(6, [
    r`I_b\le I_n\le I^\prime_{z,\Sigma}`,
    r`I^\prime_{z,\Sigma}=N\cdot C_T\cdot I_z`,
    r`C_1=0.95`,
    r`C_4(3)=0.79`,
    r`C_T=C_1\cdot C_4`,
    r`C_T=0.95\cdot0.79=0.7505`,
    r`I^\prime_{z,\Sigma}=3\cdot0.7505\cdot257`,
    r`=578.6355\ \mathrm{A}`
  ], rules + " · טבלאות 1, 4, 90.4 בעמ׳ 380, 382, 392",
    step("אילו תנאים משנים את זרם הטבלה?",
      "באוויר של 40 מעלות ובבידוד ל־90 מעלות מקדם הטמפרטורה הוא 0.95. בשכבה אחת לפי שורה 2 מקדם הקיבוץ לשלושה כבלים הוא 0.79.",
      r`C_T=0.95\cdot0.79=0.7505`),
    step("מה מספקים הכבלים יחד?",
      "כופלים בזרם הטבלה של כבל אחד ובמספר הכבלים הזהים בהנחת חלוקה שווה. בודקים שהמבטח נמצא בין העומס ליכולת הכוללת.",
      r`I_b\le I_n\le N C_T I_z`));

  add(6, [
    r`I_z\ge\frac{I_n}{N\cdot C_T}`,
    r`I_{z,\min}=\frac{500}{3\cdot0.7505}`,
    r`186<222.07<224\ \mathrm{A}`,
    r`A_{\rm ph}=95\ \mathrm{mm^2}`,
    r`I^\prime_{z,\Sigma}=3\cdot0.7505\cdot224`,
    r`=504.336\ \mathrm{A}`,
    r`438.41\le500\le504.336\ \mathrm{A}`,
    r`I_{b,1}=\frac{I_b}{N}\approx\frac{438.407}{3}`,
    r`\approx146.14\ \mathrm{A}`,
    r`I^\prime_{z,1}=0.7505\cdot224=168.112\ \mathrm{A}`
  ], rules + " · טבלאות 1, 4, 90.4 בעמ׳ 380, 382, 392" + " · תקנה 8 עמ׳ 374–375",
    step("מהו הזרם הדרוש לפני התיקון?",
      "מחלקים את דירוג המבטח במספר הכבלים ובמקדם המשולב. השורה הראשונה המתאימה נותנת 224 אמפר בחתך 95 ממ״ר.",
      r`I_{z,\min}=\frac{500}{3\cdot0.7505}\simeq222.07\,\mathrm A`),
    step("מחזירים את התיקון",
      "לכבל אחד יש יכולת של 168.112 אמפר. שלושה כאלה נושאים את הזרם הכולל רק בהתקנה המתאימה לחלוקה שווה.",
      r`I^\prime_{z,\Sigma}=3\cdot224\cdot0.7505=504.336\,\mathrm A`));

  add(6, [
    r`C_4(2)=0.85`,
    r`I^\prime_{z,\Sigma}=2\cdot0.95\cdot0.85\cdot257`,
    r`=415.055\ \mathrm{A}<500\ \mathrm{A}`,
    r`C_T=0.95\cdot0.70=0.665`,
    r`I^\prime_{z,\Sigma}=3\cdot0.665\cdot224`,
    r`=446.88\ \mathrm{A}<500\ \mathrm A`
  ], rules + " · טבלאות 1, 4, 90.4 בעמ׳ 380, 382, 392",
    step("מה קורה אם משנים את הכמות?",
      "לשני כבלים בשכבה אחת נבחרת עמודה 2 בשורה 2. אפילו חתך 120 ממ״ר אינו מכסה את המפסק.",
      r`2\cdot257\cdot0.95\cdot0.85=415.055\,\mathrm A`),
    step("ומה אם משנים רק את הסידור?",
      "לשלושה כבלים מקובצים בתעלה סגורה עוברים לשורה 1, עמודה 3. המפסק גדול מיכולת שלושת כבלי ה־95.",
      r`3\cdot224\cdot0.95\cdot0.70=446.88\,\mathrm A`));

  add(6, [
    r`I_2=1.3\cdot I_n`,
    r`I_2=1.3\cdot500=650\ \mathrm{A}`,
    r`I_2\le1.45\cdot I^\prime_{z,\Sigma}`,
    r`650\le1.45\cdot504.336`,
    r`650\le731.2872\ \mathrm{A}`
  ], rules,
    step("מהו זרם הבדיקה?",
      "למפסק מתכוונן בהנחת כוונון ל־500 אמפר קוראים בטבלה את המקדם 1.3.",
      r`I_2=1.3\cdot500=650\,\mathrm A`),
    step("מול מה משווים אותו?",
      "משווים ל־1.45 כפול יכולת הכבלים המתוקנת. מקדם זה אינו מגדיל את הזרם הרציף המותר.",
      r`1.45\cdot504.336=731.2872\,\mathrm A`));

  add(7, [
    r`X_T\approx\frac{\textcolor{#1d4e89}{u_{k\%}}}{100}\cdot\frac{\textcolor{#087066}{U_A}^2}{\textcolor{#733b94}{S_n}}`,
    r`X_T\approx\frac{\textcolor{#1d4e89}{14}}{100}\cdot\frac{\textcolor{#087066}{22}^2}{\textcolor{#733b94}{30}}`,
    r`X_T\approx2.258667\ \Omega`
  ], book + "12 · שנאי התחנה בצד 22 ק״ו",
    step("מתחילים בזרם הנקוב",
      "בניסוי קצר זורם הזרם הנקוב כאשר מפעילים 14 אחוז מהמתח הנקוב. עובדים בצד שבו מחשבים את הקצר.",
      r`I_n=\frac{30\cdot10^6}{\sqrt3\cdot22\,000}`,
      r`U_{k,ph}=0.14\cdot22\,000/\sqrt3`),
    step("מחלקים מתח בזרם",
      "בהזנחת התנגדות השנאי ההיגב קרוב לגודל העכבה. אפשר להציב קילו־וולט בריבוע חלקי מגה־וולט־אמפר כי גורמי המיליון מצטמצמים.",
      r`X_T\simeq U_{k,ph}/I_n=0.14\cdot22^2/30\simeq2.258667\,\Omega`));

  add(7, [
    r`Z_A=\textcolor{#1d4e89}{r_0}\cdot\textcolor{#733b94}{l}+j(\textcolor{#087066}{X_T}+\textcolor{#994910}{x_0}\cdot\textcolor{#733b94}{l})`,
    r`Z_A=\textcolor{#1d4e89}{0.02}\cdot\textcolor{#733b94}{1}+j(\textcolor{#087066}{2.258667}+\textcolor{#994910}{0.4}\cdot\textcolor{#733b94}{1})`,
    r`Z_A\approx0.02+j2.658667\ \Omega`
  ], book + "12–13 · העכבה עד נקודת הקצר הראשונה",
    step("מחשבים את הקו",
      "כופלים את ההתנגדות ואת ההיגב לקילומטר באורך. בחישוב תלת־פאזי מאוזן עובדים במעגל שקול לפאזה אחת.",
      r`Z_{\rm line}=(0.02+j0.4)\cdot1\,\Omega`),
    step("מוסיפים את השנאי בטור",
      "בהנחת רשת חזקה מזניחים את העכבה שמעל השנאי. ההיגב שלו מצטרף לרכיב המדומה.",
      r`Z_A=Z_{\rm line}+jX_T\simeq0.02+j2.658667\,\Omega`));

  add(7, [
    r`\underline I_{kA}=\frac{1.1\cdot\textcolor{#1d4e89}{U_A}}{\sqrt3\cdot \textcolor{#087066}{Z_A}}`,
    r`\underline I_{kA}=\frac{1.1\cdot\textcolor{#1d4e89}{22}}{\sqrt3\cdot \textcolor{#087066}{(0.02+j2.658667)}}`
  ], book + "11 · זרם קצר מרבי בצד 22 ק״ו",
    step("קובעים את המתח לחוק אוהם",
      "לקצר תלת־פאזי מרבי משתמשים כאן במקדם 1.1 וממירים למתח פאזי.",
      r`U_{ph,\max}=1.1\cdot22/\sqrt3\quad[\mathrm{kV}]`),
    step("מחלקים בעכבה המורכבת",
      "קילו־וולט חלקי אוהם נותן קילו־אמפר. הזווית שלילית כי הזרם מפגר אחרי המתח.",
      r`I_{kA}=\frac{1.1\cdot22/\sqrt3}{0.02+j2.658667}`,
      r`\simeq5.25507\angle(-89.569^\circ)\,\mathrm{kA}`));

  add(7, [
    r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,
    r`\tau_A=\frac{\textcolor{#087066}{2.658667}}{2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#1d4e89}{0.02}}`,
    r`\tau_A\approx0.42314\ \mathrm s`
  ], book + "11, 13 · קבוע הזמן בנקודה A",
    step("מתחילים בקבוע הזמן",
      "בשורת קבוע הזמן בעמ׳ 11 מציבים את ההיגב ואת ההתנגדות של אותה נקודת קצר. בעמ׳ 13 ההיגב מסומן באות X עם אינדקס L.",
      r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`),
    step("מציבים את נתוני הנקודה",
      "כופלים את התדר בשתיים ובפאי לקבלת התדירות הזוויתית. ההיגב וההתנגדות באותן יחידות, וקבוע הזמן בשניות.",
      r`\tau_A=\frac{\textcolor{#087066}{2.658667}}{2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#1d4e89}{0.02}}`,
      r`\tau_A\approx0.42314\ \mathrm s`));

  add(7, [
    r`\begin{aligned}K_{shok}=\Bigg[&\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\&+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\Bigg]\end{aligned}`,
    r`\begin{gathered}0.01\cdot(2\pi\cdot50)\cdot\frac{360}{2\pi}=180^\circ\\[3pt]\begin{aligned}K_{shok}&=\sin(180^\circ-89.569^\circ)\\&\quad+\sin(89.569^\circ)\cdot e^{-\frac{0.01}{0.42314}}\\&\approx 1.97659\end{aligned}\end{gathered}`
  ], book + "13 · מקדם ההלם אחרי חצי מחזור",
    step("מה מציבים בכל איבר?",
      "בהנחת תחילת קצר במעבר המתח באפס, האיבר הראשון מתאר את הסינוס אחרי חצי מחזור. האיבר השני הוא מה שנשאר מהרכיב הדועך.",
      r`\begin{aligned}K_{shok}=\Bigg[&\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\&+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\Bigg]\end{aligned}`),
    step("ממירים למעלות",
      "מציבים את התדירות הזוויתית לפי תדר הרשת. שני האיברים כוללים את זווית העכבה של אותה נקודה.",
      r`0.01\cdot(2\pi\cdot50)\cdot\frac{360}{2\pi}=180^\circ`,
      r`\begin{aligned}K_{shok}&=\sin(180^\circ-89.569^\circ)\\&\quad+\sin(89.569^\circ)\cdot e^{-\frac{0.01}{0.42314}}\\&\approx 1.97659\end{aligned}`));

  add(7, [
    r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,
    r`I_{shok}\approx\sqrt2\cdot\textcolor{#1d4e89}{5.25507}\cdot\textcolor{#087066}{1.97659}`
  ], book + "13 · זרם ההלם בנקודה A",
    step("איזה זרם נכנס לנוסחה?",
      "זה הזרם האפקטיבי הכולל בנקודת הקצר. מקדם המתח 1.1 כבר נכלל בו.",
      r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`),
    step("מהזרם היעיל לשיא",
      "שורש שתיים ממיר את הערך היעיל לשיא הסינוס. מקדם ההלם מביא בחשבון גם את הרכיב הדועך.",
      r`I_{shok}\approx\sqrt2\cdot\textcolor{#1d4e89}{5.25507}\cdot\textcolor{#087066}{1.97659}`,
      r`I_{shok}\approx 14.69\,\mathrm{kA}`));

  add(7, [
    r`\sqrt2\cdot5.25507\cdot2\approx14.86\ \mathrm{kA}`
  ], book + "13 · קירוב מקריאת הגרף",
    step("למה המקדם קרוב לשתיים?",
      "הזווית קרובה לתשעים מעלות ובחצי מחזור הרכיב החולף דועך מעט. אם מעגלים את שני הגורמים המתאימים לאחד מתקבל",
      r`\sin\varphi_k(1+e^{-0.01/\tau_A})\simeq1(1+1)=2`),
    step("מה מחיר העיגול?",
      "הקירוב מגדיל מעט את השיא. חישוב הדעיכה נותן כ־14.69 קילו־אמפר.",
      r`\sqrt2\cdot5.25507\cdot2\simeq14.86\,\mathrm{kA}`));

  add(7, [
    r`Z'_A=\textcolor{#1d4e89}{Z_A}\left(\frac{\textcolor{#087066}{U_B}}{\textcolor{#733b94}{U_A}}\right)^2`,
    r`Z'_A=\textcolor{#1d4e89}{(0.02+j2.658667)}\left(\frac{\textcolor{#087066}{0.4}}{\textcolor{#733b94}{22}}\right)^2`
  ], book + "13 · שיקוף עכבה לצד המתח הנמוך",
    step("למה יחס המתחים בריבוע?",
      "בשנאי אידיאלי המתח מוכפל ביחס ההשנאה והזרם מתחלק באותו יחס. לפי חוק אוהם שני הגורמים מצטברים בריבוע.",
      r`a=U_B/U_A,\qquad Z'_A=\frac{aU}{I/a}=a^2 Z_A`),
    step("מכפילים את שני רכיבי העכבה",
      "מציבים שני מתחים באותה יחידה וממירים מאוהם למיליאוהם בסוף.",
      r`Z'_A=(0.02+j2.658667)(0.4/22)^2`,
      r`\simeq(0.00661157+j0.878898)\,\mathrm{m\Omega}`));

  add(7, [
    r`X_{T2}\approx\frac{\textcolor{#1d4e89}{u_{k\%}}}{100}\cdot\frac{\textcolor{#087066}{U_B}^2}{\textcolor{#733b94}{S_n}}\cdot1000`,
    r`X_{T2}\approx\frac{\textcolor{#1d4e89}{6.8}}{100}\cdot\frac{\textcolor{#087066}{400}^2}{\textcolor{#733b94}{2\,500\,000}}\cdot1000`,
    r`X_{T2}\approx4.352\ \mathrm{m\Omega}`
  ], book + "12 · שנאי ההזנה בצד 400 וולט",
    step("מוצאים את הזרם הנקוב",
      "משתמשים בנתוני השנאי שמזין את נקודת הקצר כשהמקשר פתוח. מתח הניסוי הוא 6.8 אחוז מהמתח הנקוב.",
      r`I_n=\frac{2\,500\,000}{\sqrt3\cdot400},\qquad U_{k,ph}=0.068\frac{400}{\sqrt3}`),
    step("מוצאים עכבה לפי חוק אוהם",
      "בהזנחת התנגדות השנאי מייחסים את העכבה להיגב. אלף מיליאוהם הם אוהם אחד.",
      r`X_{T2}\simeq\frac{U_{k,ph}}{I_n}=0.068\frac{400^2}{2\,500\,000}`,
      r`=0.004352\,\Omega=4.352\,\mathrm{m\Omega}`));

  add(7, [
    r`Z_B=\textcolor{#1d4e89}{Z'_A}+j\textcolor{#087066}{X_{T2}}`,
    r`Z_B=\textcolor{#1d4e89}{(0.00661157+j0.878898)}+j\textcolor{#087066}{4.352}`,
    r`Z_B\approx0.00661157+j5.230898\ \mathrm{m\Omega}`
  ], book + "12–13 · מסלול הקצר כשהמקשר פתוח",
    step("איזה שנאי משתתף?",
      "המקשר הפתוח מנתק את מסלול ההזנה דרך השנאי המקביל. העכבה במעלה הרשת והשנאי השני נמצאים בטור.",
      r`Z_B=Z'_A+jX_{T2}`),
    step("מחברים באותו צד ובאותן יחידות",
      "שני הנתונים כבר מיוחסים לצד 400 וולט ובמיליאוהם. השנאי מוסיף כאן היגב בלבד.",
      r`Z_B\simeq0.00661157+j(0.878898+4.352)`,
      r`=(0.00661157+j5.230898)\,\mathrm{m\Omega}`));

  add(7, [
    r`\underline I_{kB}=\frac{1.1\cdot\textcolor{#1d4e89}{U_B}}{\sqrt3\cdot\textcolor{#087066}{Z_B}}`,
    r`\underline I_{kB}=\frac{1.1\cdot\textcolor{#1d4e89}{400}}{\sqrt3\cdot\textcolor{#087066}{(0.00661157+j5.230898)}}`
  ], book + "11 · זרם הקצר בצד 400 וולט",
    step("מתח פאזי חלקי עכבה",
      "לקצר המרבי מציבים את מקדם המתח 1.1. מקיפים את כל העכבה בסוגריים.",
      r`I_{kB}=\frac{1.1\cdot400/\sqrt3}{0.00661157+j5.230898}`),
    step("למה מתקבל קילו־אמפר?",
      "המכנה במיליאוהם. וולט חלקי מיליאוהם נותן אלף אמפר. בהצגה קוטבית מתקבלים הגודל היעיל וזווית הזרם.",
      r`I_{kB}\simeq48.56411\angle(-89.92758^\circ)\,\mathrm{kA}`));

  add(7, [
    r`\tau_B=\frac{\textcolor{#087066}{X_B}}{2\pi\cdot\textcolor{#733b94}{f}\cdot\textcolor{#1d4e89}{R_B}}`,
    r`\tau_B=\frac{\textcolor{#087066}{5.230898}}{2\pi\cdot\textcolor{#733b94}{50}\cdot\textcolor{#1d4e89}{0.00661157}}`,
    r`\tau_B\approx2.51838\ \mathrm s`
  ], book + "13 · קבוע הזמן בצד המתח הנמוך",
    step("חוזרים להגדרה",
      "מחליפים את ההשראות בהיגב חלקי התדירות הזוויתית. היחס בין היגב להתנגדות זהה באוהם ובמיליאוהם.",
      r`\tau_B=L_B/R_B=X_B/(2\pi f R_B)`),
    step("מציבים את עכבת הלולאה החדשה",
      "כאן ההתנגדות קטנה מאוד ביחס להיגב, ולכן גם אחרי כמה מחזורים נשאר רכיב חולף משמעותי.",
      r`\tau_B=\frac{5.230898}{2\pi\cdot50\cdot0.00661157}\simeq2.51838\,s`));

  add(7, [
    r`i(t)=\sqrt2\cdot\textcolor{#1d4e89}{I_{kB}}\left(\begin{aligned}&\sin(\textcolor{#087066}{360^\circ ft}-\textcolor{#733b94}{\varphi_k})\\[3pt]&+\sin(\textcolor{#733b94}{\varphi_k})\cdot e^{-\textcolor{#994910}{\dfrac{t}{\tau_B}}}\end{aligned}\right)`,
    r`i=\sqrt2\cdot\textcolor{#1d4e89}{48.56411}\left(\begin{aligned}&\sin(\textcolor{#087066}{270^\circ}-\textcolor{#733b94}{89.92758^\circ})\\[3pt]&+\sin(\textcolor{#733b94}{89.92758^\circ})\cdot e^{-\textcolor{#994910}{\dfrac{0.015}{2.51838}}}\end{aligned}\right)`
  ], book + "11, 13 · זרם רגעי בהנחת קצר בנקודה השנייה",
    step("ממירים זמן לזווית",
      "מניחים שהמתח בפאזה הראשונה מתחיל באפס בכיוון עולה וזרם הקדם זניח. אחרי 15 אלפיות שנייה עברו שלושה רבעי מחזור.",
      r`t=0.015\,s,\qquad\theta=360^\circ\cdot50\cdot0.015=270^\circ`),
    step("מאיפה בא הפלוס?",
      "ברגע האפס הסינוס שווה למינוס סינוס זווית העכבה. כדי להתחיל בזרם אפס מוסיפים רכיב נגדי שדועך בזמן. משתמשים בזווית העכבה החיובית.",
      r`a=\sin(270^\circ-89.92758^\circ)`,
      r`b=\sin(89.92758^\circ)e^{-0.015/2.51838}`),
    step("מקבלים ערך רגעי עם סימן",
      "מכפילים את סכום הרכיבים בשיא הסינוס. הסימן תלוי בייחוס שנבחר.",
      r`i_B=\sqrt2\cdot48.56411(a+b)\simeq+68.19\,\mathrm{kA}`));

  add(7, [
    r`i(t)=\sqrt2\cdot\textcolor{#1d4e89}{I_{kA}}\left(\begin{aligned}&\sin(\textcolor{#087066}{360^\circ ft}-\textcolor{#733b94}{\varphi_k})\\[3pt]&+\sin(\textcolor{#733b94}{\varphi_k})\cdot e^{-\textcolor{#994910}{\dfrac{t}{\tau_A}}}\end{aligned}\right)`,
    r`i=\sqrt2\cdot\textcolor{#1d4e89}{5.25507}\left(\begin{aligned}&\sin(\textcolor{#087066}{270^\circ}-\textcolor{#733b94}{89.569^\circ})\\[3pt]&+\sin(\textcolor{#733b94}{89.569^\circ})\cdot e^{-\textcolor{#994910}{\dfrac{0.015}{0.42314}}}\end{aligned}\right)`,
    r`i_A(0.015)\approx+7.12\ \mathrm{kA}`
  ], book + "11, 13 · חלופה אם הכוונה לקצר בנקודה הראשונה",
    step("מה נשאר זהה?",
      "באותה הנחת התחלה ובאותו זמן הזווית עדיין 270 מעלות. מחליפים יחד את הזרם היעיל, זווית העכבה וקבוע הזמן לנתוני הנקודה הראשונה.",
      r`a=\sin(270^\circ-89.569^\circ)`,
      r`b=\sin(89.569^\circ)e^{-0.015/0.42314}`),
    step("מחברים את הסינוס והרכיב הדועך",
      "זו חלופה לפי מיקום הקצר. משתמשים רק בנתוני אותו מיקום.",
      r`i_A=\sqrt2\cdot5.25507(a+b)\simeq+7.12\,\mathrm{kA}`));

  add(7, [
    r`\begin{aligned}\Delta U_{TR}&=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\[5pt]&=\sqrt3\cdot I\cdot\left(\begin{aligned}&R_{TR}\cdot\cos(\varphi)\\&+X_{TR}\cdot\sin(\varphi)\end{aligned}\right)\end{aligned}`
  ], book + "21 · ויסות מתח בשנאי",
    step("איזה אגף מתאים לנתונים?",
      "שתי הצורות מתארות אותו מפל מתח. מקדם ההעמסה ומקדם ההספק נתונים, לכן נשתמש בשבר עם ההספקים.",
      r`\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}`),
    step("מה מחלקים במתח?",
      "מחברים את שתי המכפלות במונה, ורק אז מחלקים את הסכום במתח השלוב ביציאה. הצורה השנייה משתמשת בזרם ובזווית העומס.",
      r`P=\sqrt3\,U_B I\cos\varphi`,
      r`Q=\sqrt3\,U_B I\sin\varphi`));

  add(7, [
    r`\beta=\frac{S}{S_n}\quad\Rightarrow\quad S=\beta\cdot S_n`,
    r`S=0.6\cdot2\,500=1\,500\ \mathrm{kVA}`
  ], "שאלון מה״ט 90624 · קיץ 2023 מועד א׳, עמ׳ 8 · נתוני סעיף ה׳ והגדרת מקדם ההעמסה",
    step("מה משמעות 0.6?",
      "מקדם ההעמסה נתון לכל שנאי בנפרד. זוהי הגדרת מקדם ההעמסה. הנוסחאות המודפסות בעמ׳ 21 לחישוב העמסה מיטבית עוסקות בשאלה אחרת.",
      r`\beta=\frac{S}{S_n}`,
      r`\beta\cdot S_n=S`),
    step("מדוע אין חלוקה לשניים?",
      "כל שנאי מספק שישים אחוזים מההספק הנקוב שלו.",
      r`S=0.6\cdot2\,500=1\,500\ \mathrm{kVA}`));

  add(7, [
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`
  ], book + "6 · הספקים בהצגה קוטבית",
    step("מה מסמן הסימן של הזווית?",
      "בכל הצגה השבר נותן את גודל ההספק המדומה. הזווית היא זווית העומס. בהנחת עומס השראי היא חיובית.",
      r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ`,
      r`S=\frac{Q}{\sin\varphi}\angle\varphi^\circ`),
    step("איך קוראים את משולש ההספקים?",
      "ההספק המדומה הוא היתר. ההיטל האופקי הוא ההספק הפעיל וההיטל האנכי הוא ההספק התגובתי.",
      r`\cos\varphi=\frac{P}{S}\qquad\sin\varphi=\frac{Q}{S}`));

  add(7, [
    r`S=\frac P{\cos\varphi}\quad\Rightarrow\quad P=S\cdot\cos\varphi`,
    r`P=1\,500\cdot0.93=1\,395\ \mathrm{kW}`
  ], book + "6 · ההספק הפעיל של כל שנאי",
    step("מה מציבים בהספק המדומה?",
      "בעבודה רגילה משתמשים בעומס שחישבנו לכל שנאי. מקדם ההספק נתון בסעיף ה׳.",
      r`P=S\cos\varphi`,
      r`P=1\,500\cdot0.93=1\,395\ \mathrm{kW}`),
    step("בדיקת היגיון",
      "מקדם ההספק קטן מאחת. לכן ערכו המספרי של ההספק הפעיל בקילוואט קטן מזה של ההספק המדומה בקילו־וולט־אמפר."));

  add(7, [
    r`S=\frac Q{\sin\varphi}\quad\Rightarrow\quad Q=S\cdot\sin\varphi`,
    r`\varphi=\cos^{-1}(0.93)\approx21.5652^\circ`,
    r`Q=1\,500\cdot\sin(\cos^{-1}(0.93))`,
    r`Q\approx551.339278\ \mathrm{kVAr}`
  ], book + "6 · חילוץ הזווית וחישוב ההספק התגובתי",
    step("מה מקלידים קודם?",
      "במצב מעלות לוחצים על שיפט ואז על קוסינוס. הפונקציה ההפוכה מחזירה את הזווית המתאימה למקדם ההספק.",
      r`\varphi=\cos^{-1}(0.93)\approx21.565185^\circ`),
    step("למה יש שני סוגריים בסוף?",
      "סוגרים קודם את הקוסינוס ההפוך ואז את הסינוס. שומרים את התוצאה המלאה במחשבון.",
      r`\sin\varphi\approx0.367559519`,
      r`Q\approx551.339278\ \mathrm{kVAr}`));

  add(7, [
    r`P=1\,395\cdot1\,000=1\,395\,000\ \mathrm W`,
    r`Q\approx551\,339.28\ \mathrm{VAr}`,
    r`S_n=2\,500\cdot1\,000=2\,500\,000\ \mathrm{VA}`
  ], book + "6, 12, 21 · התאמת היחידות להצבה",
    step("מה ההבדל בין שני ההספקים המדומים?",
      "ההספק בעבודה קובע את P ואת Q. ההספק הנקוב קובע את עכבת השנאי.",
      r`S=1\,500\ \mathrm{kVA}`,
      r`S_n=2\,500\ \mathrm{kVA}`),
    step("למה להכפיל באלף?",
      "המתח בוולט וההיגב באוהם. נציב את ההספק הפעיל בוואט, התגובתי בוואר ואת הנקוב בוולט־אמפר.",
      r`Q\approx551.339278\cdot1\,000\ \mathrm{VAr}`));

  add(7, [
    r`Z_{TR}=R_{TR}+jX_{TR}`,
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`
  ], book + "12 · עכבת שנאי, גודל העכבה וההיגב",
    step("מתי משתמשים בגודל העכבה?",
      "בשורה הראשונה העכבה מרוכבת. נוסחת מתח הקצר נותנת את גודלה. מתוך משולש העכבות מחלצים את ההיגב.",
      r`|Z_{TR}|^2=R_{TR}^2+X_{TR}^2`),
    step("מה עושים כשההתנגדות אינה נתונה?",
      "בתחתית עמ׳ 12 נתון הקירוב לחלק פעיל שאינו ידוע. בשאלה חסרים גם הפסדי הנחושת וגם הרכיב הפעיל של מתח הקצר.",
      r`Z_{TR}=jX_{TR}`,
      r`X_{TR}\approx|Z_{TR}|`));

  add(7, [
    r`Z_{T1}=\frac{\textcolor{#733b94}{7.8}\cdot400^2}{100\cdot2\,500\,000}`,
    r`X_{T1}\approx 0.004992\ \Omega`
  ], book + "12 · היגב השנאי הראשון בצד המתח הנמוך",
    step("איזה ערך מופיע במונה?",
      "ליד שנאי T1 בשרטוט בעמ׳ 8 רשום מתח קצר של 7.8 אחוזים. מזינים את המספר באחוזים כי במכנה כבר יש מאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
      r`Z_{T1}=\frac{\textcolor{#733b94}{7.8}\cdot400^2}{100\cdot2\,500\,000}`),
    step("באילו יחידות ממשיכים?",
      "משאירים את ההיגב באוהם להצבה עם וולט והספקים ביחידות הבסיס.",
      r`X_{T1}\approx 0.004992\ \Omega`,
      r`X_{T1}\approx 4.992\ \mathrm{m}\Omega`));

  add(7, [
    r`Z_{T2}=\frac{\textcolor{#733b94}{6.8}\cdot400^2}{100\cdot2\,500\,000}`,
    r`X_{T2}\approx 0.004352\ \Omega`
  ], book + "12 · היגב השנאי השני בצד המתח הנמוך",
    step("איזה ערך מופיע במונה?",
      "ליד שנאי T2 בשרטוט בעמ׳ 8 רשום מתח קצר של 6.8 אחוזים. מזינים את המספר באחוזים כי במכנה כבר יש מאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
      r`Z_{T2}=\frac{\textcolor{#733b94}{6.8}\cdot400^2}{100\cdot2\,500\,000}`),
    step("באילו יחידות ממשיכים?",
      "משאירים את ההיגב באוהם להצבה עם וולט והספקים ביחידות הבסיס.",
      r`X_{T2}\approx 0.004352\ \Omega`,
      r`X_{T2}\approx 4.352\ \mathrm{m}\Omega`));

  add(7, [
    r`\Delta U_{T1}=\frac{\textcolor{#1d4e89}{P}\cdot R_{T1}+\textcolor{#087066}{Q}\cdot \textcolor{#733b94}{X_{T1}}}{U_B}`,
    r`\Delta U_{T1}\approx\frac{\begin{aligned}&\textcolor{#1d4e89}{1\,395\,000}\cdot0\\&+\textcolor{#087066}{551\,339.28}\cdot\textcolor{#733b94}{0.004992}\end{aligned}}{400}`,
    r`\Delta U_{T1}\approx 6.880714\ \mathrm V\approx 6.88\ \mathrm V`
  ], book + "21 · מפל המתח בשנאי הראשון",
    step("למה האיבר הראשון מתאפס?",
      "העומס צורך הספק פעיל, אבל הזנחנו את התנגדות השנאי. לכן רק המכפלה של ההספק הפעיל בהתנגדות מתאפסת.",
      r`P\cdot R_{T1}\approx1\,395\,000\cdot0=0`,
      r`Q\cdot X_{T1}\approx551\,339.28\cdot 0.004992`),
    step("מה מחלקים בארבע מאות?",
      "מחלקים את כל המונה במתח היציאה המקורב. בחישוב שומרים את ערכו המלא של ההספק התגובתי.",
      r`\Delta U_{T1}\approx\frac{\begin{aligned}&\textcolor{#1d4e89}{1\,395\,000}\cdot0\\&+\textcolor{#087066}{551\,339.28}\cdot\textcolor{#733b94}{0.004992}\end{aligned}}{400}`,
      r`\Delta U_{T1}\approx 6.880714\ \mathrm V\approx 6.88\ \mathrm V`));

  add(7, [
    r`\Delta U_{T2}=\frac{\textcolor{#1d4e89}{P}\cdot R_{T2}+\textcolor{#087066}{Q}\cdot \textcolor{#733b94}{X_{T2}}}{U_B}`,
    r`\Delta U_{T2}\approx\frac{\begin{aligned}&\textcolor{#1d4e89}{1\,395\,000}\cdot0\\&+\textcolor{#087066}{551\,339.28}\cdot\textcolor{#733b94}{0.004352}\end{aligned}}{400}`,
    r`\Delta U_{T2}\approx 5.998571\ \mathrm V\approx 6.00\ \mathrm V`
  ], book + "21 · מפל המתח בשנאי השני",
    step("מה השתנה בהצבה?",
      "העומס זהה. לשנאי השני היגב קטן יותר, ולכן גם מפל המתח בו קטן יותר.",
      r`P\cdot R_{T2}\approx1\,395\,000\cdot0=0`,
      r`Q\cdot X_{T2}\approx551\,339.28\cdot 0.004352`),
    step("מה מחלקים בארבע מאות?",
      "מחלקים את כל המונה במתח היציאה המקורב. בחישוב שומרים את ערכו המלא של ההספק התגובתי.",
      r`\Delta U_{T2}\approx\frac{\begin{aligned}&\textcolor{#1d4e89}{1\,395\,000}\cdot0\\&+\textcolor{#087066}{551\,339.28}\cdot\textcolor{#733b94}{0.004352}\end{aligned}}{400}`,
      r`\Delta U_{T2}\approx 5.998571\ \mathrm V\approx 6.00\ \mathrm V`));

  add(7, [
    r`U_{BB2}-U_{BB1}\approx\Delta U_{T1}-\Delta U_{T2}`,
    r`6.880714-5.998571\approx0.882143\ \mathrm V`,
    r`6.88-6.00=0.88\ \mathrm V`
  ], book + "21 · השוואת שני מפלים מאותו מתח מוצא",
    step("למה מחסרים דווקא בסדר הזה?",
      "נסמן את המתח השלוב המשותף בריקם באות U עם אינדקס אפס. מכל מתח מוצא מחסירים את המפל המתאים.",
      r`U_{BB1}\approx U_0-\Delta U_{T1}`,
      r`U_{BB2}\approx U_0-\Delta U_{T2}`),
    step("מה נשאר בחיסור?",
      "מתח הריקם מתבטל. המפל הגדול יותר בענף הראשון גורם למתח גבוה יותר בענף השני.",
      r`U_{BB2}-U_{BB1}\approx\Delta U_{T1}-\Delta U_{T2}`,
      r`6.880714-5.998571\approx0.88\ \mathrm V`));

  add(7, [
    r`I\approx\frac{1\,500\,000}{\sqrt3\cdot400}\approx2\,165.06\ \mathrm A`,
    r`|U_{\rm pole}|\approx I\cdot|X_{T1}-X_{T2}|`,
    r`|U_{\rm pole}|\approx2\,165.06\cdot0.000640`,
    r`|U_{\rm pole}|\approx1.39\ \mathrm V`
  ], book + "12, 20 · הרחבה לפי חוק אוהם למופע אחד",
    step("איך מוצאים את זרם העבודה?",
      "לפי הקשר התלת־מופעי בראש עמ׳ 20 משתמשים כאן בהספק העבודה של שנאי אחד ובמתח השלוב הנקוב בקירוב.",
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`I\approx\frac{1\,500\,000}{\sqrt3\cdot400}`),
    step("למה מתקבל ערך שונה?",
      "כאן לוקחים את מלוא ההפרש הווקטורי באותה פאזה. בהשוואת גדלי המתחים השלובים משתמשים במפל האורכי לפי עמ׳ 21.",
      r`|X_{T1}-X_{T2}|=0.000640\ \Omega`,
      r`|U_{\rm pole}|\approx2\,165.06\cdot0.000640\approx1.39\ \mathrm V`));

  add(8, [
    r`\textcolor{#994910}{E_A}=2\cdot\frac{\textcolor{#087066}{I}\cdot(\cos \textcolor{#733b94}{\alpha})^3}{\textcolor{#1d4e89}{h}^2}`,
    r`\textcolor{#994910}{25}=2\cdot\frac{\textcolor{#087066}{5500}\cdot(\cos \textcolor{#733b94}{X})^3}{\textcolor{#1d4e89}{8}^2}`
  ], book + "19 · למה הקוסינוס בחזקה שלישית",
    step("מתחילים במרחק האמיתי מהנורה",
      "ההארה האופקית מנורה אחת תלויה בריבוע המרחק האלכסוני ובזווית הקרן ביחס לאנך. במשולש הקרן אפשר לבטא את המרחק בעזרת הגובה.",
      r`E_1=\frac{I\cos\alpha}{r^2}`,
      r`\cos\alpha=h/r\Rightarrow r=h/\cos\alpha`),
    step("מציבים ומחברים את שתי הנורות",
      "ריבוע המרחק מוסיף שני גורמי קוסינוס לגורם שכבר במונה. בנקודת האמצע שתי התרומות שוות. האות שבמחשבון מייצגת את אותה זווית.",
      r`E_1=\frac{I\cos\alpha}{(h/\cos\alpha)^2}=\frac{I\cos^3\alpha}{h^2}`,
      r`25=2\cdot\frac{5500\cos^3\alpha}{8^2}`));

  add(8, [
    r`\alpha=\cos^{-1}\!\left(\sqrt[3]{\frac{\textcolor{#994910}{E_A}\cdot\textcolor{#1d4e89}{h}^2}{2\cdot\textcolor{#087066}{I}}}\right)`,
    r`\alpha=\cos^{-1}\!\left(\sqrt[3]{\frac{\textcolor{#994910}{25}\cdot\textcolor{#1d4e89}{8}^2}{2\cdot\textcolor{#087066}{5500}}}\right)`,
    r`\alpha\approx58.27067^\circ`
  ], book + "19 · בידוד הזווית",
    step("משאירים את החזקה לבדה",
      "כופלים בגובה בריבוע ומחלקים בפעמיים עוצמת האור.",
      r`\cos^3\alpha=\frac{25\cdot8^2}{2\cdot5500}`),
    step("קודם שורש שלישי, אחר כך קוסינוס הפוך",
      "השורש מבטל את החזקה. כעת יש בידינו קוסינוס, וממנו מוצאים את הזווית במצב מעלות.",
      r`\cos\alpha=\sqrt[3]{1600/11000}`,
      r`\alpha=\cos^{-1}\!\left(\sqrt[3]{1600/11000}\right)\simeq58.27067^\circ`));

  add(8, [
    r`\tan\alpha=\frac{L/2}{h}`,
    r`L=2\cdot\textcolor{#1d4e89}{h}\cdot\tan(\textcolor{#733b94}{\alpha})`,
    r`L=2\cdot\textcolor{#1d4e89}{8}\cdot\tan(\textcolor{#733b94}{58.27067^\circ})`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 9 · מבט מהצד על שני העמודים הקרובים",
    step("למה חצי מרווח?",
      "נקודת המדידה באמצע. הזווית נמדדת בראש העמוד מהאנך, ולכן הניצב שמול הזווית הוא חצי המרווח. <svg viewBox=\"0 0 300 152\" role=\"img\" aria-label=\"מבט מהצד. הנקודה באמצע המרווח והזווית בין העמוד האנכי לקרן\" style=\"width:100%;direction:ltr;background:#f6faff;border-radius:8px\"><path d=\"M38 22V112H262V22M38 101H49V112\" fill=\"none\" stroke=\"#193852\" stroke-width=\"2\"/><path d=\"M38 22L150 112L262 22\" fill=\"none\" stroke=\"#b86c06\" stroke-width=\"2.6\"/><path d=\"M38 52A30 30 0 0 0 61.4 40.8\" fill=\"none\" stroke=\"#145e95\" stroke-width=\"2\"/><g fill=\"#193852\" font-size=\"15\" text-anchor=\"middle\"><text x=\"61\" y=\"65\">α</text><text x=\"18\" y=\"74\">8 m</text><text x=\"92\" y=\"134\">L/2</text><text x=\"208\" y=\"134\">L/2</text><text x=\"150\" y=\"135\">A</text><circle cx=\"150\" cy=\"112\" r=\"4\"/><circle cx=\"38\" cy=\"22\" r=\"5\"/><circle cx=\"262\" cy=\"22\" r=\"5\"/></g></svg>",
      r`\tan\alpha=\frac{L/2}{h}`),
    step("חוזרים למרווח המלא",
      "כופלים בגובה כדי לקבל את חצי המרחק, ואז בשניים כדי להגיע לעמוד הבא.",
      r`L/2=8\tan\alpha`,
      r`L=16\tan58.27067^\circ\simeq25.88\,m`));

  add(8, [
    r`d=\sqrt{\left(\frac{\textcolor{#733b94}{L}}{2}\right)^2+\textcolor{#087066}{AB}^2}`,
    r`d=\sqrt{\left(\frac{\textcolor{#733b94}{25.876565}}{2}\right)^2+\textcolor{#087066}{4}^2}`,
    r`d\approx13.542495\ \mathrm m`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 9 · מבט מלמעלה על הדרך לנקודה B",
    step("אילו מרחקים ניצבים זה לזה?",
      "מהעמוד הולכים חצי מרווח לאורך הרחוב ועוד ארבעה מטרים לרוחב. שני המרחקים על הקרקע. הגובה ייכנס בשלב הבא.",
      r`d^2=(L/2)^2+AB^2`),
    step("מוציאים שורש",
      "שומרים את המרווח המלא לפני עיגול. המרחק האופקי מעט גדול מחצי המרווח.",
      r`d=\sqrt{(25.876565/2)^2+4^2}\simeq13.5425\,m`));

  add(8, [
    r`\beta=\tan^{-1}\!\left(\frac{\textcolor{#733b94}{d}}{\textcolor{#1d4e89}{h}}\right)`,
    r`\beta=\tan^{-1}\!\left(\frac{\textcolor{#733b94}{13.542495}}{\textcolor{#1d4e89}{8}}\right)`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 9 · זווית הקרן למרכז הרחוב",
    step("עוברים למשולש אנכי",
      "הניצב האופקי שחושב במבט מלמעלה נמצא מול הזווית. גובה העמוד צמוד אליה.",
      r`\tan\beta=d/h`),
    step("מפעילים טנגנס הפוך",
      "מחלקים מרחק אופקי בגובה ובמחשבון במעלות מוצאים את הזווית מהאנך.",
      r`\beta=\tan^{-1}(13.542495/8)\simeq59.42825^\circ`));

  add(8, [
    r`E_B=2\cdot\frac{\textcolor{#087066}{I}\cdot(\cos \textcolor{#733b94}{\beta})^3}{\textcolor{#1d4e89}{h}^2}`,
    r`E_B=2\cdot\frac{\textcolor{#087066}{5500}\cdot(\cos \textcolor{#733b94}{59.42825^\circ})^3}{\textcolor{#1d4e89}{8}^2}`
  ], book + "19 · ההארה משני העמודים הקרובים",
    step("מחשבים תרומה אחת",
      "הגובה ועוצמת האור נשארו קבועים. הזווית גדלה ולכן פחות אור מגיע לכל מטר רבוע אופקי.",
      r`E_1=\frac{5500\cos^3(59.42825^\circ)}{8^2}\simeq11.3072\,\mathrm{lx}`),
    step("מחברים את הצד השני",
      "מרכז הרחוב בנקודה הזאת עדיין במרחק שווה משני העמודים הקרובים.",
      r`E_B=2E_1\simeq22.6144\,\mathrm{lx}`));

  add(8, [
    r`d_1=\sqrt{\left(\frac{3\cdot\textcolor{#733b94}{L}}{2}\right)^2+\textcolor{#087066}{AB}^2}`,
    r`d_1=\sqrt{\left(\frac{3\cdot\textcolor{#733b94}{25.876565}}{2}\right)^2+\textcolor{#087066}{4}^2}`,
    r`d_1\approx39.02041\ \mathrm m`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 9 · המרחק האופקי לעמוד השלישי",
    step("מאיפה הגיע שלושה חצאים?",
      "מהאמצע לעמוד הקרוב יש חצי מרווח. לעמוד הבא באותו כיוון מוסיפים מרווח שלם.",
      r`x=L/2+L=3L/2`),
    step("מוסיפים את המרחק לרוחב",
      "משתמשים בפיתגורס במבט מלמעלה, עדיין בלי גובה העמוד.",
      r`d_1=\sqrt{(3L/2)^2+4^2}\simeq39.02041\,m`));

  add(8, [
    r`\beta_1=\tan^{-1}\!\left(\frac{\textcolor{#733b94}{d_1}}{\textcolor{#1d4e89}{h}}\right)`,
    r`\beta_1=\tan^{-1}\!\left(\frac{\textcolor{#733b94}{39.02041}}{\textcolor{#1d4e89}{8}}\right)`,
    r`\beta_1\approx78.413724^\circ`
  ], "שאלון 90624, קיץ 2023 מועד א׳, עמ׳ 9 · זווית הקרן מהעמוד הרחוק",
    step("משתמשים במרחק החדש",
      "הזווית שוב נמדדת מהאנך. היחס הוא המרחק האופקי לעמוד הרחוק חלקי גובהו.",
      r`\tan\beta_1=d_1/h`),
    step("מוצאים זווית במעלות",
      "ככל שמתרחקים באותו גובה הקרן נעשית כמעט אופקית, ולכן הזווית מתקרבת לתשעים מעלות.",
      r`\beta_1=\tan^{-1}(39.02041/8)\simeq78.413724^\circ`));

  add(8, [
    r`E_{B,1}=\frac{\textcolor{#087066}{I}\cdot(\cos \textcolor{#733b94}{\beta_1})^3}{\textcolor{#1d4e89}{h}^2}`,
    r`E_{B,1}=\frac{\textcolor{#087066}{5500}\cdot(\cos \textcolor{#733b94}{78.413724^\circ})^3}{\textcolor{#1d4e89}{8}^2}`,
    r`E_{B,1}\approx0.6962\ \mathrm{lx}`
  ], book + "19 · תוספת ההארה מהעמוד הרחוק",
    step("כמה עמודים מוסיפים?",
      "כאן בודקים עמוד רחוק אחד. משתמשים בנוסחת ההארה האופקית פעם אחת בזווית החדשה.",
      r`E_{B,1}=I\cos^3\beta_1/h^2`),
    step("למה התוספת קטנה?",
      "בזווית גדולה מהאנך הקוסינוס קטן, והחזקה השלישית מקטינה אותו עוד יותר.",
      r`E_{B,1}=\frac{5500\cos^3(78.413724^\circ)}{64}\simeq0.6962\,\mathrm{lx}`));

  add(8, [
    r`E_B\approx22.6144+0.6962\approx23.31\ \mathrm{lx}`
  ], book + "19 · סכימת הארות במרווח המקורי",
    step("מה נשאר קבוע?",
      "משאירים את העמודים במרווח המקורי. שני העמודים הקרובים כבר נספרו יחד.",
      r`L\simeq25.876565\,m,\qquad E_{\rm near}\simeq22.6144\,\mathrm{lx}`),
    step("מוסיפים תרומה אחת",
      "הארות באותה נקודה ועל אותו מישור מסתכמות ישירות.",
      r`E_B\simeq22.6144+0.6962=23.3106\,\mathrm{lx}`));

  add(8, [
    r`\cos\alpha=\frac{h}{\sqrt{h^2+d^2}}`,
    r`E(d)=\frac{\textcolor{#087066}{I}\cdot\textcolor{#1d4e89}{h}}{(\textcolor{#1d4e89}{h}^2+d^2)^{3/2}}`,
    r`E(d)=\frac{\textcolor{#087066}{5500}\cdot\textcolor{#1d4e89}{8}}{(\textcolor{#1d4e89}{8}^2+d^2)^{3/2}}`
  ], book + "19 · כתיבת ההארה לפי מרחק אופקי",
    step("מחליפים זווית באורכים",
      "אורך הקרן הוא היתר במשולש שהניצבים שלו הם הגובה והמרחק האופקי. הקוסינוס הוא הגובה חלקי היתר.",
      r`r=\sqrt{h^2+d^2},\qquad\cos\alpha=h/r`),
    step("מאיפה החזקה שלוש חלקי שתיים?",
      "מציבים בהארה האופקית. במכנה מתקבלת חזקה שלישית של שורש, ולכן החזקה על סכום הריבועים היא שלוש חלקי שתיים.",
      r`E=\frac{I\cos\alpha}{r^2}=\frac{Ih}{r^3}`,
      r`E(d)=\frac{5500\cdot8}{(8^2+d^2)^{3/2}}`));

  add(8, [
    r`\begin{aligned}25&=\frac{2\cdot\textcolor{#087066}{(Ih)}}{(\textcolor{#1d4e89}{h}^2+(\textcolor{#733b94}{L}/2)^2)^{3/2}}\\[5pt]&+\frac{\textcolor{#087066}{(Ih)}}{(\textcolor{#1d4e89}{h}^2+(3\textcolor{#733b94}{L}/2)^2)^{3/2}}\end{aligned}`,
    r`\begin{aligned}25&=\frac{2\cdot\textcolor{#087066}{44000}}{(\textcolor{#1d4e89}{8}^2+(\textcolor{#733b94}{X}/2)^2)^{3/2}}\\[5pt]&+\frac{\textcolor{#087066}{44000}}{(\textcolor{#1d4e89}{8}^2+(3\textcolor{#733b94}{X}/2)^2)^{3/2}}\end{aligned}`
  ], book + "19 · תכנון המרווח מחדש עם שלוש נורות",
    step("קובעים שוב יעד של 25 לוקס",
      "כעת כוללים מראש את העמוד הרחוק בנקודה הראשונה. שני העמודים הקרובים במרחק חצי מרווח והשלישי במרחק מרווח וחצי.",
      r`2E(L/2)+E(3L/2)=25,\qquad Ih=44\,000`),
    step("איך מוצאים את המרווח?",
      "מציבים את ביטוי ההארה לכל מרחק, מזינים במחשבון את המרווח כנעלם ופותרים מספרית עם ניחוש התחלתי של 26 מטר. תוספת האור מאפשרת להרחיק מעט את העמודים.",
      r`L\simeq26.21\,m`));

  add(8, [
    r`\begin{aligned}E_B&=\frac{2\cdot\textcolor{#087066}{(Ih)}}{(\textcolor{#1d4e89}{h}^2+(\textcolor{#733b94}{L}/2)^2+\textcolor{#994910}{AB}^2)^{3/2}}\\[5pt]&+\frac{\textcolor{#087066}{(Ih)}}{(\textcolor{#1d4e89}{h}^2+(3\textcolor{#733b94}{L}/2)^2+\textcolor{#994910}{AB}^2)^{3/2}}\end{aligned}`,
    r`\begin{aligned}E_B&=\frac{2\cdot\textcolor{#087066}{44000}}{(\textcolor{#1d4e89}{8}^2+(\textcolor{#733b94}{X}/2)^2+\textcolor{#994910}{4}^2)^{3/2}}\\[5pt]&+\frac{\textcolor{#087066}{44000}}{(\textcolor{#1d4e89}{8}^2+(3\textcolor{#733b94}{X}/2)^2+\textcolor{#994910}{4}^2)^{3/2}}\end{aligned}`,
    r`E_B\approx2\cdot11.01847+0.67150\approx22.71\ \mathrm{lx}`
  ], book + "19 · ההארה במרכז הרחוב אחרי שינוי המרווח",
    step("משתמשים במרווח החדש לכל העמודים",
      "במעבר למרכז הרחוב מוסיפים ארבעה מטרים בניצב. לכן בכל מכנה מתווסף ארבע בריבוע. שומרים את פתרון המרווח לפני עיגול.",
      r`d^2=(L/2)^2+4^2,\qquad d_1^2=(3L/2)^2+4^2`),
    step("מחברים שלוש תרומות",
      "שתי הקרובות ירדו מעט בגלל הגדלת המרווח. לכן מתקבלת תוצאה שונה מזו שחושבה במרווח המקורי.",
      r`E_B=2E(d)+E(d_1)`,
      r`\simeq2\cdot11.01847+0.67150\simeq22.71\,\mathrm{lx}`));

  add(8, [
    r`P=\frac{\Phi}{\eta}`,
    r`P=\frac{\textcolor{#087066}{I}\cdot\textcolor{#1d4e89}{\omega}}{\textcolor{#733b94}{\eta}}`,
    r`P=\frac{\textcolor{#087066}{5500}\cdot\textcolor{#1d4e89}{2\pi}}{\textcolor{#733b94}{150}}`
  ], book + "19 · מעוצמת אור להספק חשמלי של נורה אחת",
    step("למה כופלים בשני פאי?",
      "עוצמת האור נתונה כאחידה בכל הכיוונים כלפי מטה. זווית מרחבית של כדור שלם היא ארבעה פאי סטרדיאן, ולכן לחצי כדור לוקחים חצי מכך.",
      r`\omega=2\pi\,\mathrm{sr},\qquad \Phi=I\omega=5500\cdot2\pi\,\mathrm{lm}`),
    step("עוברים מלומן לוואט",
      "הנצילות האורית אומרת כמה לומן מתקבלים מכל ואט. מחלקים את שטף האור של נורה אחת בנצילות שלה.",
      r`\eta=\Phi/P\Rightarrow P=\frac{5500\cdot2\pi}{150}\simeq230.4\,W`));

  return papers;
}
