// Questionnaire 90624, Summer B 2024. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function summerB24Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  const angles = '<svg role="img" aria-label="מבט מהצד. שני גופים מימין לנקודה ושניים משמאלה. המרחקים האופקיים הם 2.5 ו־7.5 מטרים והגובה מעל הנקודה 2.5 מטרים." viewBox="0 0 340 174" style="display:block;width:100%;max-width:24rem;margin:auto" fill="currentColor" font-size="13" text-anchor="middle">'+
    '<path d="M8 28H332M8 78H332M20 28V78M120 28V78M220 28V78M320 28V78" stroke="currentColor" stroke-dasharray="4 3" fill="none"/>'+
    '<path d="M20 28L170 78L320 28" stroke="var(--teal)" stroke-width="2" fill="none"/>'+
    '<path d="M120 28L170 78L220 28" stroke="var(--blue)" stroke-width="2" fill="none"/>'+
    '<path d="M120 49A21 21 0 0 0 135 43M20 47A19 19 0 0 0 38 34" stroke="currentColor" fill="none"/>'+
    '<circle cx="20" cy="28" r="5"/><circle cx="120" cy="28" r="5"/><circle cx="220" cy="28" r="5"/><circle cx="320" cy="28" r="5"/><circle cx="170" cy="78" r="4"/>'+
    '<path d="M170 98V146M220 98V116M320 130V146M170 108H220M170 139H320" stroke="currentColor" fill="none"/>'+
    '<g direction="ltr"><text x="170" y="16">h = 2.5 m</text><text x="46" y="59">α₂</text><text x="132" y="56">α₁</text><text x="159" y="95">A</text><text x="205" y="99">2.5 m</text><text x="245" y="132">7.5 m</text></g></svg>';
  function add(number, lines, source, ...steps) {
    const id = '2024-summer-b-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`I_b=\frac{\textcolor{#1d4e89}{P}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\cos\varphi}}`,
    r`I_b=\frac{\textcolor{#1d4e89}{90000}}{\sqrt3\cdot \textcolor{#087066}{400}\cdot \textcolor{#733b94}{0.86}}`
  ], book + "6, 20 · הספק פעיל בעומס תלת־מופעי מאוזן",
    step("מה ידוע על המנוף?",
      "נתייחס ל־90 קילוואט כהספק חשמלי נכנס, כי נצילות המנוע לא נמסרה. בכל מופע ההספק שווה למתח המופע כפול הזרם ומקדם ההספק.",
      r`P=3U_f I_b\cos\varphi,\quad U_f=U/\sqrt3`,
      r`P=\sqrt3 U I_b\cos\varphi`),
    step("מבודדים את הזרם",
      "מחלקים בשני האגפים בכל מה שכופל את הזרם. מציבים מתח בין מופעים בוולט והספק בוואט.",
      r`I_b=\frac{P}{\sqrt3 U\cos\varphi}`,
      r`I_b=\frac{90000}{\sqrt3\cdot400\cdot0.86}\approx151.051\,A`));

  add(1, [
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{I_n}}{\textcolor{#087066}{c}}`,
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{160}}{\textcolor{#087066}{0.91}}`,
    r`I_{z,\min}\approx175.82\,\mathrm A`
  ], rules + " · טבלה 1, עמ׳ 380",
    step("מתקנים לפי טמפרטורת האוויר",
      "בשורה 45 מעלות ובעמודת בידוד ל־90 מעלות מקבלים 0.91. מניחים כבל יחיד. הזרם המותר לאחר התיקון צריך להספיק למפסק שנבחר.",
      r`I'_z=cI_z,\quad 160\le0.91 I_z`),
    step("חוזרים לערך שבטבלה",
      "מחלקים במקדם החיובי. לכן מחפשים בטבלת ההעמסה ערך גדול מ־160 אמפר. בבחירה משווים לפני עיגול.",
      r`I_z\ge I_n/c=160/0.91\approx175.8242\,A`));

  add(1, [
    r`I_b\le I_n\le I^{\prime}_z`,
    r`151.05\le160\le169.26`
  ], rules + " · טבלה 90.4, עמ׳ 392 ותוספת שלישית, עמ׳ 397",
    step("בוחרים את העמודה",
      "בהנחת כבל רב־גידי בתעלה בשיטה ו׳ או ח׳ קוראים נחושת תלת־מופעית. בשורות 50 ו־70 ממ״ר מופיעים 148 ו־186 אמפר. מתקנים כל ערך לפי האוויר.",
      r`148\cdot0.91=134.68\,A`,
      r`186\cdot0.91=169.26\,A`),
    step("למה המפסק באמצע?",
      "הכוונון צריך להספיק לזרם העבודה ולהישאר בגבול הכבל המתוקן. רק השורה השנייה מתאימה מבין השתיים. זו בדיקת העמסה לפני בדיקת ההתנעה.",
      r`I_b\le I_n\le I'_z`,
      r`151.05\le160\le169.26`));

  add(1, [
    r`I_2\le1.45\,I^{\prime}_z`,
    r`1.3\cdot160\le1.45\cdot169.26`,
    r`208\le245.43\ \mathrm A`
  ], rules + " · טבלת זרם הבדיקה בעמ׳ 373",
    step("מזהים שני מקדמים שונים",
      "בהנחת מפסק אוטומטי הניתן לכוונון, בשורה המתאימה בטבלה זרם הבדיקה הוא פי 1.3 מהכוונון. המקדם 1.45 שייך לגבול שמחשבים מהכבל.",
      r`I_2=1.3 I_n=1.3\cdot160=208\,A`,
      r`1.45I'_z=1.45\cdot169.26=245.427\,A`),
    step("משווים",
      "התנאי השני להגנה מעומס יתר מתקיים. לבדיקת התנהגות המפסק בזמן ההתנעה דרושים גם אופיין וזמן התנעה.",
      r`I_2\le1.45I'_z`,
      r`208\le245.427`));

  add(1, [
    r`I_s=\textcolor{#1d4e89}{m}\cdot \textcolor{#087066}{I_b}`,
    r`I_s=\textcolor{#1d4e89}{7.2}\cdot \textcolor{#087066}{151.05094}`,
    r`I_s\approx1087.57\,\mathrm A`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 2 · נתון זרם ההתנעה",
    step("מפרשים את המילה ״פי״",
      "היחס הנתון הוא בין זרם ההתנעה לזרם הנקוב של המנוף. משתמשים בזרם המנוע שחישבנו. דירוג המפסק מתאר רכיב אחר.",
      r`m=I_s/I_b=7.2`),
    step("מכפילים בזרם העבודה",
      "שומרים את הערך המלא במחשבון להמשך בדיקת מפל המתח.",
      r`I_s=m I_b=7.2\cdot151.0509425\approx1087.57\,A`));

  add(1, [
    r`\Delta U_{\max}=\frac{\textcolor{#1d4e89}{\Delta U_{\%}}}{100}\cdot \textcolor{#087066}{U}`,
    r`\Delta U_{\max}=\frac{\textcolor{#1d4e89}{15}}{100}\cdot \textcolor{#087066}{400}`,
    r`\Delta U_{\max}=60\,\mathrm V`
  ], book + "6 · מפל מתח באחוזים ונתון סעיף ב׳",
    step("בוחרים את מתח הייחוס",
      "בשאלה מותר לאבד בהתנעה עד 15 אחוז ממתח הקו. מאה אחוז הם 400 וולט.",
      r`\Delta U_{\%}=100\frac{\Delta U}{U}`),
    step("מבודדים את המפל בוולט",
      "כופלים במתח ומחלקים במאה. זה הגבול שיש להציב במכנה בחישוב החתך.",
      r` \Delta U_{\max}=\frac{15}{100}\cdot400=60\,V`));

  add(1, [
    r`\rho_{65}=\textcolor{#1d4e89}{\rho_{20}}[1+\textcolor{#087066}{\alpha}(\textcolor{#733b94}{T}-\textcolor{#994910}{T_0})]`,
    r`\rho_{65}=\textcolor{#1d4e89}{\frac1{57}}[1+\textcolor{#087066}{0.0039}(\textcolor{#733b94}{65}-\textcolor{#994910}{20})]`,
    r`\rho_{65}=\frac{1.1755}{57}\ \frac{\Omega\,\mathrm{mm^2}}{\mathrm m}`
  ], book + "6 · התנגדות סגולית של נחושת. מקדם הטמפרטורה והטמפרטורה הסופית נתונים בסעיף ב׳",
    step("איזו טמפרטורה מציבים?",
      "בהעמסה השתמשנו באוויר. כאן מתקנים את התנגדות המתכת מ־20 מעלות לטמפרטורת המוליך, 65 מעלות. בקירוב ליניארי השינוי היחסי הוא המקדם כפול הפרש הטמפרטורות.",
      r`\frac{\rho_T-\rho_{20}}{\rho_{20}}=\alpha(T-20)`,
      r`\alpha\Delta T=0.0039(65-20)=0.1755`),
    step("מוסיפים את הגידול לערך המקורי",
      "כופלים בהתנגדות הסגולית ההתחלתית ומוסיפים אותה לשני האגפים. התוצאה גדולה ב־17.55 אחוז.",
      r`\rho_T=\rho_{20}(1+\alpha\Delta T)`,
      r`\rho_{65}=\frac{1.1755}{57}\ \Omega\,\mathrm{mm^2/m}`));

  add(1, [
    r`A_{\min}=\frac{\sqrt3\cdot \textcolor{#1d4e89}{I_s}\cdot \textcolor{#087066}{\rho_{65}\cdot\ell}\cdot \textcolor{#733b94}{\cos\varphi_s}}{\textcolor{#994910}{\Delta U_{\max}}}`,
    r`A_{\min}=\frac{\sqrt3\cdot \textcolor{#1d4e89}{1087.57}\cdot \textcolor{#087066}{\frac{1.1755}{57}\cdot130}\cdot \textcolor{#733b94}{0.86}}{\textcolor{#994910}{60}}`
  ], book + "6–7 · מפל מתח בוולט, תלת־מופעית, זרמי קטעים",
    step("מתחילים ממפל המתח",
      "ההיגב זניח לפי השאלה. נשאר החלק הפעיל בקטע יחיד. מניחים גם בהתנעה מקדם הספק 0.86. האורך הוא אורך הקו בכיוון אחד.",
      r`\Delta U\simeq\sqrt3 I_s R\cos\varphi_s`,
      r`R=\frac{\rho_{65}\ell}{A}`),
    step("מבודדים חתך בגבול המותר",
      "כופלים בשטח החתך ומחלקים במפל המותר.",
      r`A\Delta U_{\max}=\sqrt3 I_s\rho_{65}\ell\cos\varphi_s`,
      r`A_{\min}=\frac{\sqrt3 I_s\rho_{65}\ell\cos\varphi_s}{\Delta U_{\max}}`),
    step("עולים לחתך שמספיק",
      "70 ממ״ר הספיקו לחימום בלבד. לפי טבלה 90.4 בעמ׳ 392 החתך הבא הוא 95 ממ״ר. שומרים ספרות במחשבון עד הסוף.",
      r`A_{\min}\approx\frac{\sqrt3\cdot1087.57\cdot(1.1755/57)\cdot130\cdot0.86}{60}`,
      r`A_{\min}\approx72.3861\,\mathrm{mm^2}`));

  add(1, [
    r`\Delta U_{95}=\textcolor{#1d4e89}{\Delta U_{\max}}\cdot\frac{\textcolor{#087066}{A_{\min}}}{\textcolor{#733b94}{A}}`,
    r`\Delta U_{95}=\textcolor{#1d4e89}{60}\cdot\frac{\textcolor{#087066}{72.386}}{\textcolor{#733b94}{95}}`,
    r`\frac{45.72}{400}\cdot100\approx11.43\%`
  ], book + "6–7 · בדיקת מפל מתח לאחר בחירת חתך",
    step("למה מופיע יחס חתכים?",
      "באותו זרם, אורך וטמפרטורה כל המונה בנוסחת המפל נשאר קבוע. לכן המכפלה של החתך במפל זהה בשני המקרים.",
      r`A\Delta U=\sqrt3 I_s\rho_{65}\ell\cos\varphi_s`,
      r`95\Delta U_{95}=A_{\min}\Delta U_{\max}`),
    step("מחלקים בחתך שנבחר",
      "הגדלת החתך מקטינה את המפל. כדי לעבור לאחוזים מחלקים במתח הקו המלא.",
      r`\Delta U_{95}\approx60\frac{72.38605}{95}=45.72\,V`,
      r`\frac{45.72}{400}\cdot100\approx11.43\%<15\%`));

  add(1, [
    r`I_{\Delta n,\max}=\frac{\textcolor{#1d4e89}{U_T}}{\textcolor{#087066}{R_E}}`,
    r`I_{\Delta n,\max}=\frac{\textcolor{#1d4e89}{50}}{\textcolor{#087066}{35}}`,
    r`I_{\Delta n,\max}\approx1.42857\,\mathrm A`,
    r`\frac{24}{35}\approx0.68571\,\mathrm A`
  ], "תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט), תקנות 68–70, עמ׳ 146–147",
    step("בוחרים בחלופת האלקטרודה",
      "בסעיף נתונה התנגדות האלקטרודה. לפי חלופה זו בתקנה 70 מכפלת התנגדותה בזרם ההפעלה הנקוב מוגבלת במתח המותר. מחלקים בהתנגדות החיובית.",
      r`R_E\le\frac{U_T}{I_{\Delta n}}`,
      r`R_E I_{\Delta n}\le U_T\Rightarrow I_{\Delta n}\le\frac{U_T}{R_E}`),
    step("בודקים את הסיווג",
      "במקום רגיל משתמשים ב־50 וולט ובמקום בעל סכנה מוגברת ב־24 וולט. אלה גבולות לפי האלקטרודה בלבד. בודקים בנפרד גם את דרישת בית התקע באתר.",
      r`50/35\approx1.42857\,A`,
      r`24/35\approx0.68571\,A`));

  add(1, [
    r`35\,\Omega\cdot0.5\,\mathrm A=17.5\,\mathrm V`
  ], "תקנות החשמל (מיתקן חשמלי ארעי באתר בניה במתח שאינו עולה על מתח נמוך), תקנות 7(א), 9(1)(ב), עמ׳ 324–325. תקנות הארקות, תקנה 70, עמ׳ 146–147",
    step("מאיפה חצי אמפר?",
      "בחלופת מפסק מגן לבית התקע התלת־מופעי שבשאלה, תקנה 9 מגבילה את זרם ההפעלה. אם אותו מפסק משמש גם להגנה הבלעדית, בודקים את שני התנאים.",
      r`500\,\mathrm{mA}=0.5\,A`),
    step("חוזרים לחוק אוהם",
      "כופלים את זרם ההפעלה בהתנגדות האלקטרודה. הערך עומד בשני גבולות המתח בחישוב הזה.",
      r`U=R_E I_{\Delta n}=35\cdot0.5=17.5\,V`,
      r`17.5<24<50`));

  add(2, [
    r`P=n\cdot P_1\cdot k`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 3 · טבלת הצרכנים",
    step("מתחילים בהספק המותקן",
      "בכל שורה כופלים את מספר הצרכנים בהספק של צרכן יחיד. מקדם ההתלכדות נותן את החלק שנלקח בחשבון בשיא המשותף.",
      r`P_{\rm inst}=nP_1,\quad P=kP_{\rm inst}`),
    step("מחשבים כל קבוצה בנפרד",
      "לדירות מחברים שתי שורות. החישוב למפלס טעינה אחד חוזר פעמיים עבור השנאי. כל התוצאות בקילוואט.",
      r`P_d=60\cdot8\cdot0.51+20\cdot10\cdot0.58=360.8`,
      r`P_p=2\cdot50\cdot1=100`,
      r`P_{\rm EV}=2(40\cdot11\cdot0.2)=176`));

  add(2, [
    r`\underline S=\frac{P}{\cos\varphi}\angle\varphi`,
    r`\begin{aligned}\underline S_T&amp;=\textcolor{#1d4e89}{\frac{P_d}{\cos\varphi_d}\angle\varphi_d}\\[4pt]&amp;{}+\textcolor{#087066}{\frac{P_p}{\cos\varphi_p}\angle\varphi_p}\\[4pt]&amp;{}+\textcolor{#733b94}{P_{\rm EV}}\end{aligned}`,
    r`\begin{aligned}\underline S_T&amp;=\textcolor{#1d4e89}{\frac{360.8}{0.95}\mathopen{\angle}\underline{\quad 18.19487^\circ\,}}\\[4pt]&amp;{}+\textcolor{#087066}{\frac{100}{0.93}\mathopen{\angle}\underline{\quad 21.56519^\circ\,}}\\[4pt]&amp;{}+\textcolor{#733b94}{176}\end{aligned}`
  ], book + "6 · הספק מרוכב וטבלת הצרכנים בשאלה 2",
    step("מוצאים גודל וזווית",
      "ההספק הפעיל הוא ההיטל האופקי. מחלקים בקוסינוס כדי לחזור לאורך, ומפעילים קוסינוס הפוך לקבלת הזווית. מניחים עומסים השראתיים. במטענים המקדם אחד והזווית אפס.",
      r`P=S\cos\varphi,\quad\varphi=\cos^{-1}(PF)`,
      r`\underline S=(P/PF)\angle\varphi`),
    step("מחברים במחשבון במצב מרוכב ובמעלות",
      "מחברים את שלוש הקבוצות עם זוויותיהן. כך הרכיבים הפעילים מצטרפים זה לזה, וכך גם התגובתיים.",
      r`\underline S_d=(360.8/0.95)\angle18.19487^\circ`,
      r`\underline S_p=(100/0.93)\angle21.56519^\circ`,
      r`\underline S_T=\underline S_d+\underline S_p+176`,
      r`\underline S_T\approx636.8+j158.11175\ \mathrm{kVA}`),
    step("לוקחים את הגודל לדירוג השנאי",
      "במחשבון אפשר להציג את הסכום בגודל ובזווית ולקחת את המספר שלפני סימן הזווית.",
      r`\lvert\underline S_T\rvert=\sqrt{636.8^2+158.11175^2}\approx656.1353\,\mathrm{kVA}`));

  add(2, [
    r`S_{n,\min}=\frac{\textcolor{#1d4e89}{\lvert\underline S_T\rvert}}{\textcolor{#087066}{\beta}}`,
    r`S_{n,\min}=\frac{\textcolor{#1d4e89}{656.1353}}{\textcolor{#087066}{0.7}}`,
    r`S_{n,\min}\approx937.34\,\mathrm{kVA}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 3 · הגדרת מקדם העמסה ונתון סעיף א׳",
    step("מה פירוש העמסה של 70 אחוז?",
      "העומס המחושב לשני המגדלים צריך לתפוס לכל היותר שבע עשיריות מדירוג השנאי.",
      r`\beta=\frac{S_{\rm load}}{S_n}\le0.7`),
    step("מבודדים את הדירוג",
      "כופלים בדירוג ומחלקים ב־0.7. בדיקת היגיון בשנאי של 1,000 קו״א נותנת העמסה נמוכה מהגבול.",
      r`S_n\ge656.1353/0.7\approx937.34\,\mathrm{kVA}`,
      r`656.1353/1000\approx0.656`));

  add(2, [
    r`I_b=\frac{\textcolor{#1d4e89}{P}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\cos\varphi}}`,
    r`I_b=\frac{\textcolor{#1d4e89}{88000}}{\sqrt3\cdot \textcolor{#087066}{400}\cdot \textcolor{#733b94}{1}}`,
    r`125&lt;127.02&lt;160\ \mathrm A`
  ], book + "20 · זרם תלת־מופעי ורשימת המפסקים בסעיף ב׳",
    step("עוברים למפלס יחיד",
      "לוח אחד מזין 40 עמדות במקדם התלכדות 0.2 ובמקדם הספק אחד. מבודדים זרם מההספק הכולל.",
      r`P=40\cdot11\cdot0.2=88\,\mathrm{kW}`,
      r`P=\sqrt3 U I_b\cos\varphi`),
    step("בוחרים מהרשימה",
      "מחלקים במתח הקווי, בשורש שלוש ובמקדם ההספק. הדירוג הראשון שמספיק לזרם העבודה הוא 160 אמפר. כעת צריך לבדוק את הכבל.",
      r`I_b=\frac{88000}{\sqrt3\cdot400\cdot1}\approx127.02\,A`,
      r`125<127.02<160`));

  add(2, [
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{I_n}}{\textcolor{#087066}{n}\cdot \textcolor{#733b94}{c_T}\cdot \textcolor{#994910}{c_g}}`,
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{160}}{\textcolor{#087066}{2}\cdot \textcolor{#733b94}{0.95}\cdot \textcolor{#994910}{0.60}}`
  ], rules + " · תקנה 8(א), עמ׳ 374–375. טבלאות 1 ו־4, עמ׳ 380, 382",
    step("מדוע מופיעים גם שניים וגם חמישה?",
      "שני כבלים מקבילים מתאימים חולקים את הזרם. לחימום ההדדי סופרים גם שלושה נוספים בהנחת הצמדה בתעלה. בטבלה 4 שורה 1 ועמודת חמישה מקבלים 0.60. בטבלה 1 בשורת 40 מעלות ובעמודת 90 מעלות מקבלים 0.95.",
      r`I'_z=n I_z c_T c_g\ge I_n`),
    step("מבודדים את הערך לכבל יחיד",
      "מחלקים במספר המקבילים ובשני המקדמים. אם יש יותר כבלים או שהסידור משתנה חוזרים לטבלה 4 ולהערותיה.",
      r`I_z\ge\frac{I_n}{n c_T c_g}`,
      r`I_z\ge\frac{160}{2\cdot0.95\cdot0.60}\approx140.351\,A`));

  add(2, [
    r`I^{\prime}_z=\textcolor{#1d4e89}{n}\cdot \textcolor{#087066}{I_z}\cdot \textcolor{#733b94}{c_T}\cdot \textcolor{#994910}{c_g}`,
    r`I^{\prime}_z=\textcolor{#1d4e89}{2}\cdot \textcolor{#087066}{150}\cdot \textcolor{#733b94}{0.95}\cdot \textcolor{#994910}{0.60}`,
    r`127.02\le160\le171\ \mathrm A`,
    r`1.3\cdot160\le1.45\cdot171`
  ], rules + " · תקנה 8(א), עמ׳ 374–375, טבלה 90.4 בעמ׳ 392 ושיטה ו׳ בעמ׳ 397",
    step("קוראים את טבלת האלומיניום",
      "בתעלה על קיר ובהנחת כבל רב־גידי בוחרים בעמודת אלומיניום תלת־מופעית. בשורות 50 ו־70 ממ״ר מתקבלים 119 ו־150 אמפר לכבל. מתקנים ומחברים שני כבלים זהים לפי תנאי תקנה 8.",
      r`2\cdot119\cdot0.95\cdot0.60=135.66\,A`,
      r`2\cdot150\cdot0.95\cdot0.60=171\,A`),
    step("בודקים את שני תנאי ההעמסה",
      "עבור 70 ממ״ר הזרם המתוקן גדול מכוונון המפסק. בטבלת תקנה 6 למפסק הניתן לכוונון משתמשים במקדם 1.3 לזרם הבדיקה.",
      r`I_b\le I_n\le I'_z,\quad127.02\le160\le171`,
      r`I_2\le1.45I'_z`,
      r`1.3\cdot160=208\le1.45\cdot171=247.95\,A`));

  add(2, [
    r`N=\textcolor{#1d4e89}{N_0}\cdot \textcolor{#087066}{k}`,
    r`N=\textcolor{#1d4e89}{80}\cdot \textcolor{#087066}{0.9}`,
    r`N=72`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 3 · סעיף ד׳ · שיעור העמדות הפעילות בכל יום",
    step("סופרים את שני המפלסים",
      "מחיר הטעינה צריך לכסות את ההשקעה במערכת כולה. בכל מפלס יש 40 עמדות.",
      r`N_0=40+40=80`),
    step("מחשבים שימוש יומי",
      "90 אחוז מהעמדות פעילות ביום. מקדם ההתלכדות 0.2 ששימש לתכנון ההזנה מתייחס לשיא בו־זמני ולכן אינו נכנס שוב לאנרגיה היומית.",
      r`N=N_0\cdot0.90=72`));

  add(2, [
    r`E_d=\textcolor{#1d4e89}{N}\cdot \textcolor{#087066}{d}\cdot \textcolor{#733b94}{e}\cdot \textcolor{#994910}{f}`,
    r`E_d=\textcolor{#1d4e89}{72}\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.15}\cdot \textcolor{#994910}{0.8}`,
    r`E_d=432\,\mathrm{kWh}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 3 · סעיף ד׳ · נסועה, צריכה וחלק הטעינה בחניון",
    step("עוברים מקילומטרים לקוט״ש",
      "מכפילים את מרחק הנסיעה בצריכה לקילומטר. מתוך האנרגיה היומית לרכב, 80 אחוז נרכשים בחניון.",
      r`E_1=50\cdot0.15=7.5\,\mathrm{kWh}`,
      r`E_{\rm parking}=7.5\cdot0.8=6\,\mathrm{kWh}`),
    step("מכפילים במספר הפעילים",
      "ביום טיפוסי יש 72 כלי רכב לפי שיעור הפעילות הנתון.",
      r`E_d=N\cdot d\cdot e\cdot f=72\cdot6=432\,\mathrm{kWh}`));

  add(2, [
    r`t=\textcolor{#1d4e89}{t_0}+\frac{\textcolor{#087066}{K}}{\textcolor{#733b94}{E_d}\cdot365\cdot \textcolor{#994910}{Y}}`,
    r`t=\textcolor{#1d4e89}{0.60}+\frac{\textcolor{#087066}{160000}}{\textcolor{#733b94}{432}\cdot365\cdot \textcolor{#994910}{8}}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 3 · סעיף ד׳ · החזר פשוט של ההשקעה",
    step("מה נשאר מכל קוט״ש?",
      "מהתעריף שגובים מפחיתים את עלות החשמל. כופלים באנרגיה הנמכרת בשמונה שנים, בהנחת שימוש קבוע וללא הוצאות נוספות או היוון.",
      r`E=432\cdot365\cdot8=1261440\,\mathrm{kWh}`,
      r`K=(t-t_0)E`),
    step("מבודדים את התעריף",
      "מחלקים באנרגיה ומוסיפים את מחיר הקנייה. בחיוב באגורות שלמות מעגלים כלפי מעלה כדי לכסות את ההשקעה.",
      r`t=t_0+K/E`,
      r`t=0.60+160000/1261440\approx0.72684`,
      r`t_{\rm billed}=0.73`));

  add(3, [
    r`\underline I_L=\frac{\underline S^{*}}{3E}`,
    r`\underline V_1=\textcolor{#1d4e89}{E}-(\textcolor{#087066}{z})\frac{\textcolor{#733b94}{\underline S^{*}}}{3\cdot \textcolor{#1d4e89}{E}}`,
    r`\underline V_1=\textcolor{#1d4e89}{240}-(\textcolor{#087066}{0.035+0.01i})\frac{\textcolor{#733b94}{60000-66000i}}{3\cdot \textcolor{#1d4e89}{240}}`
  ], book + "3–4, 6 · הספק מרוכב וחוק אוהם באיור 3",
    step("למה מחלקים בשלוש?",
      "ההספק נתון לשלושת המופעים. בפתרון הראשי מקרבים את זרם העומס כקבוע לפי מתח המקור המופעי בזווית אפס. לכן הצמוד של המתח שווה למתח עצמו.",
      r`\underline S=3E\underline I_L^*`,
      r`\underline I_L=\frac{\underline S^*}{3E}=\frac{60000-j66000}{3\cdot240}`,
      r`\underline I_L\approx83.3333-j91.6667\,A`),
    step("מחסרים את מפל המתח",
      "במצב הראשון אין זרם בדיקה במוליך ההארקה. רק מוליך המופע תורם כאן למפל. במחשבון שומרים את הזווית להמשך.",
      r`\underline V_1=E-z\underline I_L`,
      r`\underline V_1\approx240-(0.035+j0.01)(83.3333-j91.6667)`,
      r`\underline V_1\approx236.166667+j2.375\,V`,
      r`\lvert V_1\rvert\approx236.178608\,V`));

  add(3, [
    r`\underline I_2=\frac{\textcolor{#1d4e89}{\underline V_1}}{(\textcolor{#087066}{Z_m})+2(\textcolor{#733b94}{z})}`,
    r`\underline I_2=\frac{\textcolor{#1d4e89}{236.166667+2.375i}}{(\textcolor{#087066}{13+7i})+2(\textcolor{#733b94}{0.035+0.01i})}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 4 · איור 3, מצב 2 · חוק המתחים וחוק אוהם",
    step("למה הפעם יש פעמיים עכבה?",
      "זרם הבדיקה עובר במופע, במכשיר ובמוליך ההארקה בחזרה. את המפל הקודם שיצר העומס כבר כללנו במתח הראשון. בהנחת זרם עומס קבוע הוא נשאר זהה.",
      r`\underline V_1=z\underline I_2+Z_m\underline I_2+z\underline I_2`,
      r`Z_m+2z=13.07+j7.02\,\Omega`),
    step("מחלקים בעכבת כל הלולאה",
      "מציבים את המתח המרוכב ושומרים גם את זווית התוצאה לסעיף הבא.",
      r`\underline I_2=\frac{236.166667+j2.375}{13.07+j7.02}`,
      r`\underline I_2\approx15.919349\angle(-27.66442^\circ)\,A`));

  add(3, [
    r`\underline V_2=\textcolor{#1d4e89}{\underline I_2}\cdot(\textcolor{#087066}{Z_m})`,
    r`\underline V_2=\textcolor{#1d4e89}{(15.919349\mathopen{\angle}\underline{\quad -27.66442^\circ\,})}\cdot(\textcolor{#087066}{13+7i})`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 4 · איור 3 · חוק אוהם על הדקי המכשיר",
    step("מה רואה מד המתח?",
      "מד המתח מחובר במקביל לעכבת המכשיר. דרך עכבה זו עובר זרם הבדיקה שחישבנו. לכן מכפילים בעכבת המכשיר לבדה.",
      r`\underline V_2=\underline I_2 Z_m`),
    step("מכפילים עם הזווית",
      "אם הזרם שמור במחשבון משתמשים בתוצאה הקודמת. מד המתח מציג את הגודל.",
      r`\underline V_2\approx(15.919349\angle(-27.66442^\circ))(13+j7)`,
      r`\underline V_2\approx235.046374\angle0.6363^\circ\,V`));

  add(3, [
    r`Z_{LT}=\frac{\textcolor{#1d4e89}{\lvert V_1\rvert}-\textcolor{#087066}{\lvert V_2\rvert}}{\textcolor{#733b94}{\lvert I_2\rvert}}`,
    r`Z_{LT}=\frac{\textcolor{#1d4e89}{236.178608}-\textcolor{#087066}{235.046374}}{\textcolor{#733b94}{15.919349}}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 4 · נוסחה נתונה במפורש בסעיף ד׳",
    step("מחסרים קריאות",
      "הקווים האנכיים מקיפים כל מתח בנפרד. קודם קוראים כל גודל במחשבון ורק אחר כך מחסרים. זהו ההפרש שהשאלון מבקש.",
      r` \Delta V=236.178608-235.046374=1.132234\,V`),
    step("מחלקים בגודל זרם הבדיקה",
      "וולט חלקי אמפר נותן אוהם. חיסור מרוכב לפני לקיחת הגודל היה שומר גם את הפרש הזוויות ומחזיר את גודל עכבת שני המוליכים במודל הזה.",
      r`Z_{LT}=\frac{\Delta V}{\lvert I_2\rvert}\approx0.071123\,\Omega`,
      r`\frac{\lvert\underline V_1-\underline V_2\rvert}{\lvert I_2\rvert}=\lvert2z\rvert\approx0.072801\,\Omega`));

  add(3, [
    r`I_L=\left(\frac{S}{3U}\right)^*,\quad U=E-z(I_L+I_2)`,
    r`Z_{LT}\approx0.07180\,\Omega`
  ], book + "3–4 · הרחבה לאיור 3 בהנחת הספק קבוע במתח המקומי",
    step("מה משתנה בהנחה הזאת?",
      "כעת זרם העומס תלוי במתח המקומי המרוכב. לוקחים צמוד לכל המנה. במוליך המופע עובר גם זרם הבדיקה.",
      r`\underline S=3U I_L^*\Rightarrow I_L=(\underline S/(3U))^*`,
      r`U=240-z(I_L+I_2)`),
    step("מחשבים כל מצב בנפרד",
      "מתחילים במתח מקור של 240 וולט. מחשבים את הזרמים, מעדכנים את המתח וחוזרים עד שהספרות מתייצבות. במצב השני המתח המקומי כבר כולל את מפל המופע ולכן נשאר במכנה רק מוליך החזרה לצד המכשיר.",
      r`I_{2,1}=0,\qquad I_{2,2}=U/(Z_m+z)`,
      r`V_1=U_{(1)},\quad V_2=I_{2,2}Z_m`),
    step("חוזרים לאותה נוסחת קריאה",
      "המספרים המוצגים מעוגלים. ההבדל מהפתרון הראשי נובע משינוי מודל העומס.",
      r`\lvert V_1\rvert\approx236.091\,V,\quad\lvert V_2\rvert\approx234.948\,V`,
      r`Z_{LT}\approx\frac{236.091054-234.948443}{15.912716}`,
      r`Z_{LT}\approx0.07180\,\Omega`));

  add(4, [
    r`Z_A=i\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_k}}+\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#733b94}{S_T}}\cdot\frac{\textcolor{#994910}{u_a+i\,u_r}}{100}`,
    r`Z_A=i\frac{\textcolor{#1d4e89}{22}^2}{\textcolor{#087066}{500}}+\frac{\textcolor{#1d4e89}{22}^2}{\textcolor{#733b94}{34}}\cdot\frac{\textcolor{#994910}{2+15i}}{100}`
  ], book + "11–12 · עכבת רשת ושנאי עד פס A באיור 4",
    step("מתחילים בזרם וחוק אוהם",
      "מהספק הקצר מוצאים זרם תלת־מופעי. מחלקים מתח מופע בזרם ומצמצמים שורש שלוש. מניחים שהרשת השראתית, ולכן כותבים את העכבה על הציר המדומה.",
      r`I_k=\frac{S_k}{\sqrt3 U},\quad Z_s=\frac{U/\sqrt3}{I_k}=\frac{U^2}{S_k}`,
      r`\underline Z_s=j22^2/500=j0.968\,\Omega`),
    step("מחשבים את השנאי בצד 22 ק״ו",
      "גם כאן אפשר להתחיל בזרם הנקוב. מחלקים כל רכיב של מתח הקצר המופעי בזרם. הנתונים 2 ו־15 הם שני רכיבים באחוזים.",
      r`I_n=\frac{S_T}{\sqrt3 U}`,
      r`\underline Z_T=\frac{(2+j15)U}{100\sqrt3 I_n}=\frac{22^2}{34}\frac{2+j15}{100}`),
    step("מחברים בטור עד A",
      "קילו־וולט בריבוע חלקי מגה־וולט־אמפר נותן אוהם. הקווים היוצאים נמצאים אחרי נקודת הקצר. הסימנים i ו־j מייצגים אותה יחידה מדומה.",
      r`\underline Z_A=\underline Z_s+\underline Z_T\approx0.284706+j3.103294\,\Omega`));

  add(4, [
    r`\underline I_{k,A}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_A})}`,
    r`\underline I_{k,A}=\frac{\textcolor{#1d4e89}{22}}{\sqrt3\cdot(\textcolor{#087066}{0.284706+3.103294i})}`
  ], book + "3, 11 · קצר תלת־מופעי במתח הנתון",
    step("עוברים למופע אחד",
      "הקצר מאוזן ולכן מחשבים מעגל של מופע יחיד. מחלקים מתח קווי בשורש שלוש ומחילים את חוק אוהם.",
      r`U_f=22/\sqrt3\ \mathrm{kV}`,
      r`\underline I_{k,A}=U_f/\underline Z_A`),
    step("קוראים את הגודל",
      "קילו־וולט חלקי אוהם נותן קילו־אמפר. כאן מבקשים את הזרם במתח הנתון. המקדם 1.1 בעמ׳ 11 שייך לחישוב המרבי.",
      r`\underline I_{k,A}\approx\frac{22/\sqrt3}{0.284706+j3.103294}`,
      r`\lvert I_{k,A}\rvert\approx4.076\,\mathrm{kA}`));

  add(4, [
    r`k=1000\left(\frac{\textcolor{#1d4e89}{U_B}}{\textcolor{#087066}{U_A}}\right)^2`,
    r`k=1000\left(\frac{\textcolor{#1d4e89}{0.4}}{\textcolor{#087066}{22}}\right)^2`,
    r`k\approx0.33057851`,
    r`Z_0=\textcolor{#1d4e89}{k}\cdot(\textcolor{#087066}{Z_A})`,
    r`Z_0=\textcolor{#1d4e89}{0.33057851}\cdot(\textcolor{#087066}{0.284706+3.103294i})`
  ], book + "13 · שיקוף עכבות לצד 400 וולט",
    step("למה מעלים בריבוע?",
      "נסמן את יחס המתחים באות a. בשנאי אידאלי המתח מוכפל ביחס והזרם מתחלק בו. בחוק אוהם מחלקים מתח בזרם, כך שמקבלים את היחס פעמיים.",
      r`a=U_B/U_A,\quad U'=aU,\quad I'=I/a`,
      r`Z'=\frac{aU}{I/a}=a^2Z`),
    step("מאיפה האלף?",
      "שני המתחים מוצבים בקילו־וולט. אחרי השיקוף ממירים אוהם למיליאוהם כדי לחבר בהמשך את ענפי המתח הנמוך.",
      r`k=1000(0.4/22)^2\approx0.33057851`,
      r`Z_0=kZ_A\approx0.094118+j1.025882\,\mathrm{m\Omega}`));

  add(4, [
    r`Z_L=\textcolor{#1d4e89}{k}\cdot \textcolor{#087066}{\ell}\cdot(\textcolor{#733b94}{r+ix})`,
    r`Z_L=\textcolor{#1d4e89}{0.33057851}\cdot \textcolor{#087066}{2}\cdot(\textcolor{#733b94}{0.3+0.1i})`
  ], book + "13 · עכבת קו ושיקוף",
    step("מחשבים קו אחד בצד הגבוה",
      "ההתנגדות וההיגב נתונים לכל קילומטר. כופלים כל רכיב בשני הקילומטרים שבענף.",
      r`Z_{\rm HV}=\ell(r+jx)=2(0.3+j0.1)\,\Omega`),
    step("מעבירים לאותו צד ולאותן יחידות",
      "משקפים לפי ריבוע יחס המתחים ומכפילים באלף למיליאוהם. כל שלושת הקווים זהים ולכן התוצאה משמשת בכל ענף בנפרד.",
      r`Z_L=1000(0.4/22)^2 Z_{\rm HV}`,
      r`Z_L\approx0.198347+j0.066116\,\mathrm{m\Omega}`));

  add(4, [
    r`Z_1=\textcolor{#1d4e89}{Z_L}+1000\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}\frac{\textcolor{#994910}{u_a+iu_r}}{100}`,
    r`Z_1=\textcolor{#1d4e89}{0.198347+0.066116i}+1000\frac{\textcolor{#087066}{0.4}^2}{\textcolor{#733b94}{2}}\frac{\textcolor{#994910}{1+6.2i}}{100}`,
    r`Z_2=\textcolor{#1d4e89}{Z_L}+1000\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}\frac{\textcolor{#994910}{u_a+iu_r}}{100}`,
    r`Z_2=\textcolor{#1d4e89}{0.198347+0.066116i}+1000\frac{\textcolor{#087066}{0.4}^2}{\textcolor{#733b94}{2}}\frac{\textcolor{#994910}{1+5.2i}}{100}`,
    r`Z_3=\textcolor{#1d4e89}{Z_L}+1000\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}\frac{\textcolor{#994910}{u_a+iu_r}}{100}`,
    r`Z_3=\textcolor{#1d4e89}{0.198347+0.066116i}+1000\frac{\textcolor{#087066}{0.4}^2}{\textcolor{#733b94}{1.6}}\frac{\textcolor{#994910}{1+6.6i}}{100}`
  ], book + "12–13 · חיבור הקו והשנאי בכל ענף באיור 4",
    step("מבודדים את עכבת השנאי",
      "מוצאים זרם נקוב ומחלקים בו את רכיבי מתח הקצר המופעי. מציבים מתח בצד הנמוך, ולכן השנאי כבר באותו צד כמו הקו המשוקף. כופלים באלף למיליאוהם.",
      r`I_n=S_n/(\sqrt3 U)`,
      r`Z_T=\frac{(u_a+ju_r)U}{100\sqrt3 I_n}`,
      r`Z_{T,\mathrm{m\Omega}}=1000\frac{U^2}{S_n}\frac{u_a+ju_r}{100}`),
    step("מציבים לכל שנאי את השורה שלו",
      "המתח 0.4 ק״ו משותף. רכיב ההתנגדות הוא אחוז אחד בכל השלושה. לשנאי השלישי הספק נקוב קטן יותר ולכן גם בסיס העכבה משתנה.",
      r`Z_{T1}=1000\frac{0.4^2}{2}\frac{1+j6.2}{100}=0.8+j4.96`,
      r`Z_{T2}=1000\frac{0.4^2}{2}\frac{1+j5.2}{100}=0.8+j4.16`,
      r`Z_{T3}=1000\frac{0.4^2}{1.6}\frac{1+j6.6}{100}=1+j6.6`),
    step("מוסיפים בטור את הקו שלו",
      "בכל ענף מחברים קו אחד ושנאי אחד. את עכבת המקור המשותף מוסיפים פעם אחת רק אחרי איחוד הענפים. כל הערכים כאן במיליאוהם.",
      r`Z_i=Z_L+Z_{Ti},\quad Z_L\approx0.198347+j0.066116`,
      r`Z_1\approx0.998347+j5.026116`,
      r`Z_2\approx0.998347+j4.226116`,
      r`Z_3\approx1.198347+j6.666116`));

  add(4, [
    r`\underline I_{k,B}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_0}+\textcolor{#733b94}{Z_1})}`,
    r`\underline I_{k,B}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3\cdot\left(\begin{aligned}&amp;\textcolor{#087066}{0.094118+1.025882i}\\&amp;{}+\textcolor{#733b94}{0.998347+5.026116i}\end{aligned}\right)}`
  ], book + "11 · קצר תלת־מופעי בפס B כשהמקשרים פתוחים",
    step("עוקבים אחרי המסלול",
      "במצב הרגיל רק ענף 1 מגיע ל־B. מחברים את עכבת המקור המשותף ואת עכבת הענף בטור, במיליאוהם.",
      r`Z_B=Z_0+Z_1`,
      r`Z_B\approx1.092465+j6.051998`),
    step("משתמשים בחוק אוהם",
      "מחלקים מתח מופעי בעכבה המרוכבת. וולט חלקי מיליאוהם נותן ישירות קילו־אמפר. קוראים את הגודל במחשבון.",
      r`\underline I_{k,B}=\frac{400/\sqrt3}{Z_B}`,
      r`\lvert I_{k,B}\rvert\approx37.55\,\mathrm{kA}`));

  add(4, [
    r`Z_{12}=\frac{1}{\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{1}{Z_1}}\\[5pt]&amp;{}+\textcolor{#087066}{\frac{1}{Z_2}}\end{aligned}}`,
    r`Z_{12}=\frac{1}{\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{1}{0.998347+5.026116i}}\\[5pt]&amp;{}+\textcolor{#087066}{\frac{1}{0.998347+4.226116i}}\end{aligned}}`,
    r`Z_{23}=\frac{1}{\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{1}{Z_2}}\\[5pt]&amp;{}+\textcolor{#087066}{\frac{1}{Z_3}}\end{aligned}}`,
    r`Z_{23}=\frac{1}{\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{1}{0.998347+4.226116i}}\\[5pt]&amp;{}+\textcolor{#087066}{\frac{1}{1.198347+6.666116i}}\end{aligned}}`,
    r`Z_p=\frac{1}{\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{1}{Z_1}}\\[5pt]&amp;{}+\textcolor{#087066}{\frac{1}{Z_{23}}}\end{aligned}}`,
    r`Z_p=\frac{1}{\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{1}{0.998347+5.026116i}}\\[5pt]&amp;{}+\textcolor{#087066}{\frac{1}{0.553951+2.588292i}}\end{aligned}}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 5 · איור 4 · חוק אוהם וחוק הזרמים בצומת",
    step("למה מחברים הופכיים?",
      "בענפים מקבילים הפרש המתחים זהה והזרמים מתחברים. כותבים כל זרם כמתח חלקי עכבה ומחלקים במתח המשותף. עובדים עם מספרים מרוכבים לאורך כל החישוב.",
      r`\frac V{Z_p}=\frac V{Z_a}+\frac V{Z_b}`,
      r`\frac1{Z_p}=\frac1{Z_a}+\frac1{Z_b}`,
      r`Z_p=\frac1{1/Z_a+1/Z_b}`),
    step("בוחרים רק ענפים מחוברים",
      "כשרק המקשר התחתון סגור מאחדים את 1 ו־2. כששניהם סגורים מאחדים תחילה את 2 ו־3 כדי לחשב בהמשך את זרם המקשר, ואז מצרפים את 1. התוצאות במיליאוהם.",
      r`Z_{12}=(1/Z_1+1/Z_2)^{-1}`,
      r`Z_{12}\approx0.502739+j2.296534`,
      r`Z_{23}=(1/Z_2+1/Z_3)^{-1}`,
      r`Z_{23}\approx0.553951+j2.588292`,
      r`Z_p=(1/Z_1+1/Z_{23})^{-1}`,
      r`Z_p\approx0.356697+j1.708566`));

  add(4, [
    r`\underline I_{k,B}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_0}+\textcolor{#733b94}{Z_{12}})}`,
    r`\underline I_{k,B}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3\cdot\left(\begin{aligned}&amp;\textcolor{#087066}{0.094118+1.025882i}\\&amp;{}+\textcolor{#733b94}{0.502739+2.296534i}\end{aligned}\right)}`,
    r`\underline I_{k,B}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_0}+\textcolor{#733b94}{Z_p})}`,
    r`\underline I_{k,B}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3\cdot\left(\begin{aligned}&amp;\textcolor{#087066}{0.094118+1.025882i}\\&amp;{}+\textcolor{#733b94}{0.356697+1.708566i}\end{aligned}\right)}`
  ], book + "11 · זרם קצר בפס B לפי מצב המקשרים באיור 4",
    step("מוסיפים את הקטע המשותף פעם אחת",
      "כל הזרם עובר במקור המשותף לפני החלוקה לענפים. לכן מחברים אותו בטור לשקול המקביל. מחלקים את מתח המופע בעכבה הכוללת.",
      r`Z_B=Z_0+Z_{\parallel},\quad Z_0\approx0.094118+j1.025882`,
      r`\underline I_{k,B}=\frac{400/\sqrt3}{Z_B}`),
    step("מבחינים בין שני המצבים",
      "העכבות במיליאוהם ולכן מתקבלים קילו־אמפר. כשהענף השלישי מצטרף העכבה קטנה והזרם הכולל גדל. רק חלקו עובר במקשר.",
      r`Z_{12}\approx0.502739+j2.296534`,
      r`\frac{400}{\sqrt3\lvert Z_0+Z_{12}\rvert}\approx68.41\,\mathrm{kA}`,
      r`Z_p\approx0.356697+j1.708566`,
      r`\frac{400}{\sqrt3\lvert Z_0+Z_p\rvert}\approx83.33\,\mathrm{kA}`));

  add(4, [
    r`I_{\rm lim}=\textcolor{#1d4e89}{I_n}\sqrt{\frac{\textcolor{#087066}{t_n}}{\textcolor{#733b94}{t}}}`,
    r`I_{\rm lim}=\textcolor{#1d4e89}{25}\sqrt{\frac{\textcolor{#087066}{3}}{\textcolor{#733b94}{1.5}}}`,
    r`I_{\rm lim}\approx35.36\,\mathrm{kA}`
  ], book + "14 · עקרון העמידות התרמית ודירוג המקשר בסעיף ד׳",
    step("משווים חימום",
      "עבור אותו רכיב ובקירוב תרמי לזמן קצר, משווים זרם יעיל בריבוע כפול הזמן. הדירוג הנתון הוא 25 קילו־אמפר לשלוש שניות.",
      r`I_{\rm lim}^2 t=I_n^2 t_n`),
    step("מבודדים זרם",
      "מחלקים בזמן החדש ומוציאים שורש חיובי. קיצור הזמן לחצי מגדיל את הזרם המותר פי שורש שתיים. זו בדיקה תרמית בלבד.",
      r`I_{\rm lim}=I_n\sqrt{t_n/t}`,
      r`I_{\rm lim}=25\sqrt{3/1.5}\approx35.36\,\mathrm{kA}`));

  add(4, [
    r`\lvert I_{Q12}\rvert=\textcolor{#1d4e89}{\lvert I_k\rvert}\cdot\left|\frac{\textcolor{#087066}{Z_p}}{\textcolor{#733b94}{Z_{23}}}\right|`,
    r`\lvert I_{Q12}\rvert=\textcolor{#1d4e89}{83.3309}\cdot\left|\frac{\textcolor{#087066}{0.356697+1.708566i}}{\textcolor{#733b94}{0.553951+2.588292i}}\right|`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 5 · איור 4 · חלוקת זרם לפי חוק אוהם",
    step("איזה זרם עובר במקשר?",
      "ענף 1 מגיע ישירות לתקלה. הזרם דרך המקשר מגיע מענפים 2 ו־3. הפרש המתחים על השקול שלהם זהה להפרש על כל החיבור המקביל.",
      r`V=I_k Z_p=I_{Q12}Z_{23}`,
      r`I_{Q12}=I_k\frac{Z_p}{Z_{23}}`),
    step("לוקחים גודל ומשווים לאותו זמן",
      "עכבות המונה והמכנה באותן יחידות ולכן היחס חסר יחידות. גם הזרם החלקי גדול מהגבול התרמי לשנייה וחצי.",
      r`\lvert I_{Q12}\rvert\approx83.33094\frac{\lvert0.356697+j1.708566\rvert}{\lvert0.553951+j2.588292\rvert}`,
      r`54.95\,\mathrm{kA}>35.36\,\mathrm{kA}`));

  add(5, [
    r`S=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{\cos\varphi}}`,
    r`S=\frac{\textcolor{#1d4e89}{2200}}{\textcolor{#087066}{0.88}}`,
    r`S=2500\,\mathrm{kVA}`
  ], book + "6 · הספק מדומה בכל מדרגה באיור 5",
    step("מבודדים את הגודל",
      "מקדם ההספק הוא היחס בין ההספק הפעיל למדומה. מחלקים כל הספק פעיל במקדם של אותה מדרגת זמן.",
      r`PF=P/S\Rightarrow S=P/PF`),
    step("משווים את כל היממה",
      "לפי סדר השעות בגרף מקבלים את ארבעת הערכים בקו״א. השיא בין שש בבוקר לארבע אחר הצהריים.",
      r`550/0.78\approx705.13,\quad2200/0.88=2500`,
      r`1460/0.94\approx1553.19,\quad1020/0.86\approx1186.05`));

  add(5, [
    r`\begin{aligned}W_P&amp;=\textcolor{#1d4e89}{P_1\cdot t_1}+\textcolor{#087066}{P_2\cdot t_2}\\[4pt]&amp;{}+\textcolor{#733b94}{P_3\cdot t_3}+\textcolor{#994910}{P_4\cdot t_4}\end{aligned}`,
    r`\begin{aligned}W_P&amp;=\textcolor{#1d4e89}{550\cdot 6}+\textcolor{#087066}{2200\cdot 10}\\[4pt]&amp;{}+\textcolor{#733b94}{1460\cdot 2}+\textcolor{#994910}{1020\cdot 6}\end{aligned}`
  ], book + "20 · אנרגיה פעילה לפי גרף מדרגות",
    step("קוראים רוחב וגובה",
      "רוחב כל מלבן הוא שעת הסיום פחות שעת ההתחלה. גובהו הוא ההספק בקילוואט. שטחו נותן אנרגיה בקוט״ש.",
      r`t_i=(6,10,2,6)\,\mathrm h,\quad\sum t_i=24\,\mathrm h`),
    step("מחברים שטחים",
      "בנוסחאון הסכום מוצג לאנרגיה שנתית. כאן סוכמים יממה אחת בלבד.",
      r`W_P=\sum_i P_i t_i`,
      r`W_P=550\cdot6+2200\cdot10+1460\cdot2+1020\cdot6`,
      r`W_P=34340\,\mathrm{kWh}`));

  add(5, [
    r`Q=\textcolor{#1d4e89}{P}\cdot\tan(\cos^{-1}(\textcolor{#087066}{PF}))`,
    r`Q=\textcolor{#1d4e89}{550}\cdot\tan(\cos^{-1}(\textcolor{#087066}{0.78}))`
  ], book + "6 · משולש ההספקים",
    step("חוזרים מהמקדם לזווית",
      "בעומס השראתי ההספק התגובתי חיובי. במשולש הוא הניצב מול הזווית וההספק הפעיל הוא הניצב שלידה.",
      r`\varphi=\cos^{-1}(PF),\quad \tan\varphi=Q/P`),
    step("מכפילים בהספק הפעיל",
      "במדרגה הראשונה מציבים את הנתונים של שש השעות הראשונות. חוזרים על אותו חישוב עם המקדם המתאים לכל מדרגה.",
      r`Q=P\tan(\cos^{-1}(PF))`,
      r`Q_1=550\tan(\cos^{-1}(0.78))\approx441.2548\,\mathrm{kvar}`));

  add(5, [
    r`\begin{aligned}W_Q&amp;=\textcolor{#1d4e89}{Q_1\cdot t_1}+\textcolor{#087066}{Q_2\cdot t_2}\\[4pt]&amp;{}+\textcolor{#733b94}{Q_3\cdot t_3}+\textcolor{#994910}{Q_4\cdot t_4}\end{aligned}`,
    r`\begin{aligned}W_Q&amp;=\textcolor{#1d4e89}{441.2548\cdot 6}+\textcolor{#087066}{1187.4342\cdot 10}\\[4pt]&amp;{}+\textcolor{#733b94}{529.9092\cdot 2}+\textcolor{#994910}{605.2325\cdot 6}\end{aligned}`,
    r`W_Q\approx19213.084\,\mathrm{kvarh}`
  ], book + "6, 20 · אנרגיה תגובתית",
    step("מחשבים הספק לכל פרק זמן",
      "משתמשים במקדם המקומי בכל מדרגה. לפי סדר הגרף מתקבלים בקילו־ואר הערכים הבאים.",
      r`Q_i=P_i\tan(\cos^{-1}(PF_i))`,
      r`Q_1\approx441.2548,\quad Q_2\approx1187.4342`,
      r`Q_3\approx529.9092,\quad Q_4\approx605.2325`),
    step("משקללים לפי שעות",
      "כופלים כל הספק במשך שלו. ממשיכים בערכים המלאים במחשבון. יחידת התוצאה כוללת שעה.",
      r`W_Q=\sum_iQ_it_i=6Q_1+10Q_2+2Q_3+6Q_4`,
      r`W_Q\approx19213.084\,\mathrm{kvarh}`));

  add(5, [
    r`Q_C=\frac{\textcolor{#1d4e89}{W_Q}-\textcolor{#087066}{W_P}\cdot\tan(\cos^{-1}(\textcolor{#733b94}{PF_{\rm target}}))}{\textcolor{#994910}{t}}`,
    r`Q_C=\frac{\textcolor{#1d4e89}{19213.084}-\textcolor{#087066}{34340}\cdot\tan(\cos^{-1}(\textcolor{#733b94}{0.94}))}{\textcolor{#994910}{24}}`,
    r`PF=\cos\!\left(\tan^{-1}\frac{\textcolor{#1d4e89}{W_Q}-24\cdot \textcolor{#087066}{Q_C}}{\textcolor{#733b94}{W_P}}\right)`,
    r`PF=\cos\!\left(\tan^{-1}\frac{\textcolor{#1d4e89}{19213.084}-24\cdot \textcolor{#087066}{281.222}}{\textcolor{#733b94}{34340}}\right)`,
    r`PF=0.94`
  ], book + "16, 20 · פיצוי לפי יחס האנרגיות ביממה",
    step("מה הסוללה חוסכת ביממה?",
      "סוללה קבועה מספקת בכל שעה אותו הספק תגובתי בהנחת מתח קבוע. לכן מפחיתים מהאנרגיה התגובתית את ההספק כפול 24 שעות. האנרגיה הפעילה נשארת זהה.",
      r`W'_Q=W_Q-Q_Ct`,
      r`\tan\varphi_{\rm av}=\frac{W'_Q}{W_P}`),
    step("מציבים את היעד ומבודדים",
      "כופלים באנרגיה הפעילה, מעבירים אגפים ומחלקים במשך החיבור.",
      r`W_Q-Q_Ct=W_P\tan(\cos^{-1}(0.94))`,
      r`Q_C=\frac{W_Q-W_P\tan(\cos^{-1}(0.94))}{t}`,
      r`Q_C\approx\frac{19213.084-34340\tan(\cos^{-1}(0.94))}{24}`,
      r`Q_C\approx281.222\,\mathrm{kvar}`),
    step("איך בודקים בחזרה?",
      "מהיחס החדש חוזרים לזווית בעזרת טנגנס הפוך ולמקדם בעזרת קוסינוס. היעד מתייחס לממוצע היממה.",
      r`PF_{\rm av}=\cos\left(\tan^{-1}\frac{W_Q-24Q_C}{W_P}\right)\approx0.94`));

  add(5, [
    r`S_{\rm new}=\sqrt{\textcolor{#1d4e89}{P}^2+(\textcolor{#087066}{Q}-\textcolor{#733b94}{Q_C})^2}`,
    r`S_{\rm new}=\sqrt{\textcolor{#1d4e89}{2200}^2+(\textcolor{#087066}{1187.4342}-\textcolor{#733b94}{281.222})^2}`
  ], book + "6, 16 · משולש הספקים אחרי פיצוי",
    step("איזה ניצב השתנה?",
      "הקבל מספק חלק מההספק התגובתי. ההספק הפעיל נשאר קבוע. משתמשים בפיתגורס כדי למצוא את אורך היתר מחדש.",
      r`Q'=Q-Q_C,\quad S'=\sqrt{P^2+(Q')^2}`),
    step("בודקים כל מדרגה",
      "הממוצע היומי 0.94 אינו בהכרח המקדם בשעת השיא. ארבע התוצאות לפי הסדר בקו״א הן כ־573, 2,379, 1,481 ו־1,070. בשנייה מתקבל השיא.",
      r`S'_2\approx\sqrt{2200^2+(1187.4342-281.222)^2}`,
      r`S'_2\approx2379.33\,\mathrm{kVA}`));

  add(5, [
    r`I_{\max}=\frac{\textcolor{#1d4e89}{P_{\max}}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\cos\varphi}}`,
    r`I_{\max}=\frac{\textcolor{#1d4e89}{2200}}{\sqrt3\cdot \textcolor{#087066}{7.2}\cdot \textcolor{#733b94}{0.94}}`,
    r`I_{\max}\approx187.673\,\mathrm A`
  ], book + "20 · זרם השיא לצורך חוק קלווין",
    step("מה השתנה בסעיף ה׳?",
      "כאן השאלה מניחה מקדם קבוע 0.94 בכל השעות. במתח קבוע הזרם הגדול ביותר מתקבל בהספק הפעיל הגדול ביותר.",
      r`P_{\max}=\sqrt3 U I_{\max}\cos\varphi`),
    step("מבודדים את הזרם",
      "קילוואט חלקי קילו־וולט נותן אמפר. שומרים את התוצאה המלאה לחישוב ההפסדים.",
      r`I_{\max}=\frac{2200}{\sqrt3\cdot7.2\cdot0.94}\approx187.672960\,A`));

  add(5, [
    r`T_{\max}=365\cdot\frac{\begin{gathered}\textcolor{#1d4e89}{P_1^2\cdot t_1}+\textcolor{#087066}{P_2^2\cdot t_2}\\{}+\textcolor{#733b94}{P_3^2\cdot t_3}+\textcolor{#994910}{P_4^2\cdot t_4}\end{gathered}}{P_{\max}^2}`,
    r`T_{\max}=365\cdot\frac{\begin{gathered}\textcolor{#1d4e89}{550^2\cdot 6}+\textcolor{#087066}{2200^2\cdot 10}\\{}+\textcolor{#733b94}{1460^2\cdot 2}+\textcolor{#994910}{1020^2\cdot 6}\end{gathered}}{2200^2}`
  ], book + "9, 20 · זמן הפסדים מקסימלי לעומת זמן ניצול השיא",
    step("למה מעלים בריבוע?",
      "הפסד ההספק הוא שלוש פעמים ההתנגדות כפול הזרם בריבוע. משווים את ההפסד המצטבר להפסד שהיה מתקבל אילו זרם השיא זרם במשך זמן שקול. מצמצמים את ההתנגדות ואת השלוש.",
      r`3R I_{\max}^2T_{\max}=\sum_i3R I_i^2t_i`,
      r`T_{\max}=\sum_i(I_i/I_{\max})^2t_i`),
    step("מחליפים זרמים בהספקים",
      "כשהמתח ומקדם ההספק קבועים היחסים זהים. בהנחת 365 יממות כאלה מכפילים את הסכום היומי ב־365.",
      r`I_i/I_{\max}=P_i/P_{\max}`,
      r`T_{\max}=\frac{365}{2200^2}\left(\begin{gathered}550^2\cdot6+2200^2\cdot10\\{}+1460^2\cdot2+1020^2\cdot6\end{gathered}\right)`,
      r`T_{\max}\approx4579.136\,\mathrm h`),
    step("איך מבדילים בין הזמנים בנוסחאון?",
      "זמן ניצול השיא מתאר אנרגיה פעילה, ולכן בו ההספק בחזקה ראשונה. כאן מחשבים חימום, ולכן בוחרים את הזמן עם הריבועים.",
      r`T_V=\frac{365W_P}{P_{\max}}=\frac{365\cdot34340}{2200}\approx5697.32\,\mathrm h`));

  add(5, [
    r`A=\sqrt{\frac{3\cdot \textcolor{#1d4e89}{I_{\max}}^2\cdot \textcolor{#087066}{\rho}\cdot100\cdot \textcolor{#733b94}{T_{\max}}\cdot \textcolor{#994910}{M}}{K_{\%}\cdot x}}`,
    r`A=\sqrt{\frac{3\cdot \textcolor{#1d4e89}{187.673}^2\cdot \textcolor{#087066}{\frac1{37}}\cdot100\cdot \textcolor{#733b94}{4579.136}\cdot \textcolor{#994910}{0.6}}{10\cdot1500}}`,
    r`C(A)=0.1\cdot1500A+\frac{7846171}{A}`,
    r`7846171\approx\frac{3\cdot187.67295984^2\cdot4579.136157\cdot0.6}{37}`
  ], book + "9, 20 · חוק קלווין ועלות שנתית לקילומטר",
    step("מפרידים בין שתי עלויות",
      "מחיר שנתי של הקו גדל עם החתך. מחיר ההפסדים קטן עם החתך כי ההתנגדות ביחס הפוך אליו. בקילומטר אחד ההמרה למטרים מתקזזת עם ההמרה מוואט לקילוואט.",
      r`R=\rho\frac{1000}{A},\quad C_{\rm loss}=\frac{3I_{\max}^2RT_{\max}M}{1000}`,
      r`C(A)=aA+B/A,\quad a=\frac{K_{\%}}{100}x=150`,
      r`B=3I_{\max}^2\rho T_{\max}M`,
      r`B\approx\frac{3\cdot187.67295984^2\cdot4579.136157\cdot0.6}{37}`,
      r`B\approx7846171`),
    step("מגיעים לנוסחת החתך",
      "לפי תנאי קלווין בנקודת המינימום שתי העלויות המשתנות שוות. אפשר לראות זאת גם מכך שהפרש השורשים בריבוע תמיד חיובי או אפס. כופלים בחתך, מחלקים במקדם ולוקחים שורש חיובי.",
      r`C(A)-2\sqrt{aB}=(\sqrt{aA}-\sqrt{B/A})^2\ge0`,
      r`aA=B/A\Rightarrow A^2=B/a`,
      r`A=\sqrt{\frac{3I_{\max}^2\rho T_{\max}M\cdot100}{K_{\%}x}}`,
      r`A\approx\sqrt{7846171/150}\approx228.71\,\mathrm{mm^2}`),
    step("משווים חתכים מסחריים",
      "מציבים כל חתך בעלות השנתית בש״ח לק״מ. מבין השניים 240 ממ״ר זול יותר. בחירת חתך מעשית דורשת גם בדיקות חשמליות.",
      r`C(185)\approx150\cdot185+7846171/185\approx70162`,
      r`C(240)\approx150\cdot240+7846171/240\approx68692`));

  add(6, [
    r`\beta_{\rm opt}=\sqrt{\frac{\textcolor{#1d4e89}{\Delta P_{\rm Fe}}}{\textcolor{#087066}{\Delta P_{\rm Cu,n}}}}`,
    r`\beta_{\rm opt}=\sqrt{\frac{\textcolor{#1d4e89}{3.1}}{\textcolor{#087066}{15.4}}}`
  ], book + "21 · נצילות הספק מרבית בשנאי אחד",
    step("מה משתנה עם העומס?",
      "במתח קבוע מניחים הפסדי ברזל קבועים. הפסדי הנחושת תלויים בריבוע הזרם ולכן גם בריבוע ההעמסה. במקדם הספק קבוע, שיא הנצילות מתקבל כשההפסדים משתווים. כדי לראות למה, מחלקים את ההפסדים בהעמסה. ההספק המועיל יחסי להעמסה ולכן מחפשים מינימום לסכום של איבר שיורד ואיבר שעולה.",
      r`\beta=I/I_n,\quad\Delta P_{\rm Cu}=\beta^2\Delta P_{\rm Cu,n}`,
      r`\beta^2\Delta P_{\rm Cu,n}=\Delta P_{\rm Fe}`),
    step("למה מתקבל שוויון?",
      "נסמן את שני חלקי ההפסד ליחידת העמסה. מכפלתם קבועה, ולכן הסכום קטן ביותר כשהריבוע בשורה השנייה מתאפס.",
      r`a=3.1/\beta,\quad b=15.4\beta`,
      r`a+b=2\sqrt{ab}+(\sqrt a-\sqrt b)^2`,
      r`a=b\Rightarrow3.1=15.4\beta^2`),
    step("מבודדים ובודקים",
      "מחלקים בהפסדי הנחושת הנקובים ומוציאים שורש חיובי. זה אחוז ההעמסה שבו הנצילות מרבית.",
      r`\beta=\sqrt{3.1/15.4}\approx0.44866=44.87\%`,
      r`15.4\cdot0.44866^2\approx3.1\,\mathrm{kW}`));

  add(6, [
    r`\underline S_1=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I_1})\angle\cos^{-1}(\textcolor{#733b94}{PF_1})`,
    r`\underline S_1=(\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{770})\angle\cos^{-1}(\textcolor{#733b94}{0.75})`,
    r`\underline S_2=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I_2})\angle\cos^{-1}(\textcolor{#733b94}{PF_2})`,
    r`\underline S_2=(\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{800})\angle\cos^{-1}(\textcolor{#733b94}{0.79})`,
    r`\underline S_3=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I_3})\angle\cos^{-1}(\textcolor{#733b94}{PF_3})`,
    r`\underline S_3=(\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{560})\angle\cos^{-1}(\textcolor{#733b94}{0.93})`,
    r`P=1198.787\ \mathrm{kW}`,
    r`Q=835.28215\ \mathrm{kvar}`
  ], book + "6, 20 · הספק מרוכב בשלושת הלוחות",
    step("בונים מספר בגודל ובזווית",
      "בכל לוח מכפילים מתח קווי בקילו־וולט בזרם באמפר ובשורש שלוש. הזווית מתקבלת מקוסינוס הפוך. כל הלוחות השראתיים ולכן זווית ההספק חיובית.",
      r`S_i=\sqrt3 U I_i,\quad\varphi_i=\cos^{-1}(PF_i)`,
      r`\underline S_i=S_i\angle\varphi_i=P_i+jQ_i`),
    step("מציבים במחשבון במצב מרוכב ובמעלות",
      "מציגים כל תוצאה בצורה מלבנית. המספר הממשי הוא קילוואט והמקדם של החלק המדומה הוא קילו־ואר.",
      r`\underline S_1=(\sqrt3\cdot0.4\cdot770)\angle\cos^{-1}(0.75)`,
      r`\underline S_1\approx400.10374+j352.85833`,
      r`\underline S_2=(\sqrt3\cdot0.4\cdot800)\angle\cos^{-1}(0.79)`,
      r`\underline S_2\approx437.86244+j339.81830`,
      r`\underline S_3=(\sqrt3\cdot0.4\cdot560)\angle\cos^{-1}(0.93)`,
      r`\underline S_3\approx360.82082+j142.60551`),
    step("מחברים רכיבים מתאימים",
      "שומרים את סכום שלושת המספרים במחשבון. זהו העומס בצד הנמוך לפני הפיצוי ולפני הוספת צריכת השנאי.",
      r`\sum_i\underline S_i\approx1198.78700+j835.28215`));

  add(6, [
    r`t=\tan(\cos^{-1}(\textcolor{#1d4e89}{PF_H}))`,
    r`t=\tan(\cos^{-1}(\textcolor{#1d4e89}{0.89}))`
  ], book + "6, 16 · משולש ההספקים בצד הגבוה",
    step("חוזרים לזווית היעד",
      "הדרישה בשאלה נמדדת בצד הגבוה. לפיצוי המזערי מחשבים בדיוק בגבול 0.89, כשהעומס עדיין השראתי.",
      r`PF_H=\cos\varphi_H=0.89`),
    step("עוברים ליחס שימושי",
      "במשולש ההספקים טנגנס הוא תגובתי חלקי פעיל. האות הקטנה כאן מסמנת יחס חסר יחידות.",
      r`t=\tan(\cos^{-1}(0.89))\approx0.512315196`,
      r`Q_H/P_H=t\Rightarrow Q_H=tP_H`));

  add(6, [
    r`Q_{X,n}=\sqrt{(\textcolor{#1d4e89}{u_k}\cdot \textcolor{#087066}{S_n})^2-\textcolor{#733b94}{\Delta P_{\rm Cu,n}}^2}`,
    r`Q_{X,n}=\sqrt{(\textcolor{#1d4e89}{0.054}\cdot \textcolor{#087066}{3500})^2-\textcolor{#733b94}{15.4}^2}`,
    r`Q_{X,n}\approx188.37155\,\mathrm{kvar}`
  ], book + "12 · רכיבי עכבת השנאי והספק הקצר בניסוי בזרם נקוב",
    step("מה נותנים 5.4 אחוז?",
      "זה גודל מתח הקצר ביחס למתח הנקוב. בזרם נקוב גם ההספק המדומה בניסוי הוא אותו חלק מהדירוג. מזניחים את ענף המגנוט בחישוב הזה.",
      r`u_k=5.4/100=0.054`,
      r`S_{\rm test}=\sqrt3(u_k U_n)I_n=u_k S_n=189\,\mathrm{kVA}`),
    step("מפרידים את רכיב ההיגב",
      "הרכיב הפעיל הוא הפסדי הנחושת הנקובים. מפיתגורס מחסרים את הריבוע שלו מריבוע הגודל ומוציאים שורש חיובי.",
      r`189^2=15.4^2+Q_{X,n}^2`,
      r`Q_{X,n}=\sqrt{189^2-15.4^2}\approx188.37155\,\mathrm{kvar}`));

  add(6, [
    r`X=Q-Q_C,\quad\beta^2=\frac{P^2+X^2}{S_n^2}`,
    r`\begin{aligned}P_H&amp;=P+3.1+15.4\beta^2\\[3pt]Q_H&amp;=X+188.37155\beta^2\end{aligned}`
  ], book + "6, 12, 16, 21 · פיתוח מאזן ההספקים משני צדי השנאי",
    step("מה נשאר לשנאי לספק?",
      "הקבלים בצד הנמוך מספקים חלק מההספק התגובתי. נסמן את היתרה באות X. כאן היא הספק בקילו־ואר. מחשבים העמסה מהגודל אחרי הפיצוי.",
      r`X=Q-Q_C,\quad S_{\rm LV}^2=P^2+X^2`,
      r`\beta^2=(S_{\rm LV}/S_n)^2=(P^2+X^2)/3500^2`),
    step("עוברים לצד הגבוה",
      "מוסיפים הפסדי ברזל קבועים. הפסדי הנחושת וצריכת היגב הפיזור תלויים בריבוע הזרם ולכן מוכפלים בריבוע ההעמסה. זרם הריקם חסר ולכן מזניחים צריכה תגובתית למגנוט.",
      r`P_H=P+3.1+15.4\beta^2`,
      r`Q_H=X+188.37155\beta^2`));

  add(6, [
    r`K=\frac{\textcolor{#1d4e89}{Q_{X,n}}-\textcolor{#087066}{\Delta P_{\rm Cu,n}}\cdot \textcolor{#733b94}{t}}{\textcolor{#994910}{S_n}^2}`,
    r`K=\frac{\textcolor{#1d4e89}{188.37155}-\textcolor{#087066}{15.4}\cdot \textcolor{#733b94}{0.512315196}}{\textcolor{#994910}{3500}^2}`,
    r`K\approx1.4733216\cdot10^{-5}`,
    r`X+KX^2=t(P+3.1)-KP^2`,
    r`D=\textcolor{#1d4e89}{t}(\textcolor{#087066}{P}+\textcolor{#733b94}{\Delta P_{\rm Fe}})-\textcolor{#994910}{K}\cdot \textcolor{#087066}{P}^2`,
    r`\begin{aligned}D&amp;=\textcolor{#1d4e89}{0.512315196}(\textcolor{#087066}{1198.787}+\textcolor{#733b94}{3.1})\\&amp;\quad{}-\textcolor{#994910}{0.000014733216}\cdot \textcolor{#087066}{1198.787}^2\end{aligned}`,
    r`\begin{aligned}D&amp;=\textcolor{#1d4e89}{0.512315196}(\textcolor{#087066}{1309.32829}+\textcolor{#733b94}{3.1})\\&amp;\quad{}-\textcolor{#994910}{0.000014733216}\cdot \textcolor{#087066}{1309.32829}^2\end{aligned}`
  ], book + "12, 16, 21 · פיתוח מתוך מאזן השנאי ויעד הפיצוי. האותיות K ו־D מקצרות ביטויים שחוזרים בחישוב",
    step("מתחילים בדרישה בצד הגבוה",
      "נסמן את היחס התגובתי הרצוי באות t ואת ההספק התגובתי שנשאר בצד הנמוך באות X. מוסיפים את צריכת השנאי לכל צד, בהזנחת ההספק התגובתי למגנוט.",
      r`t=\tan(\cos^{-1}(0.89)),\quad Q_H=tP_H`,
      r`X+Q_{X,n}\beta^2=t(P+3.1+15.4\beta^2)`),
    step("אוספים את ריבוע ההעמסה",
      "פותחים סוגריים ומעבירים שמאלה את האיבר עם הפסדי הנחושת. מציבים את ריבוע ההעמסה לפי משולש ההספקים.",
      r`X+(Q_{X,n}-15.4t)\beta^2=t(P+3.1)`,
      r`\beta^2=(P^2+X^2)/3500^2`,
      r`K=\frac{Q_{X,n}-15.4t}{3500^2}\approx1.47332158\cdot10^{-5}`),
    step("משאירים את הנעלם משמאל",
      "מחליפים את המקדם הארוך באות K ופותחים סוגריים. מעבירים את האיבר הידוע עם ריבוע ההספק הפעיל לימין. לכל האגף הימני קוראים D.",
      r`X+K(P^2+X^2)=t(P+3.1)`,
      r`X+KX^2=t(P+3.1)-KP^2=D`),
    step("מה משתנה בעוד חמש שנים?",
      "השנאי והיעד קבועים, כך שאותו מקדם מתאים לשני המצבים. מציבים בכל פעם את ההספק הפעיל המתאים ושומרים את כל הספרות.",
      r`D_0\approx t(1198.787+3.1)-K\cdot1198.787^2`,
      r`D_0\approx594.57202`,
      r`D_5\approx t(1309.32829+3.1)-K\cdot1309.32829^2`,
      r`D_5\approx647.11921`));

  add(6, [
    r`X+\textcolor{#1d4e89}{K}\cdot X^2-\textcolor{#087066}{D}=0`,
    r`X+\textcolor{#1d4e89}{0.000014733216}\cdot X^2-\textcolor{#087066}{594.57202}=0`,
    r`Q_C=\textcolor{#1d4e89}{Q}-\textcolor{#087066}{X}`,
    r`Q_C=\textcolor{#1d4e89}{835.28215}-\textcolor{#087066}{589.45289}`,
    r`Q_C\approx 245.82926\,\mathrm{kvar}`,
    r`X+\textcolor{#1d4e89}{0.000014733216}\cdot X^2-\textcolor{#087066}{647.11921}=0`,
    r`Q_C=\textcolor{#1d4e89}{932.77040}-\textcolor{#087066}{641.06439}`,
    r`Q_C\approx 291.70601\,\mathrm{kvar}`
  ], book + "16 · פיצוי. פתרון המשוואה שהתקבלה ממאזן השנאי בשאלה 6",
    step("מה מחפשים במחשבון?",
      "אחרי איסוף צריכת השנאי מתקבל הקשר הראשון. מחסרים את האגף הימני משני הצדדים כדי להשתמש בפתרון המשוואות במחשבון. מחפשים את השורש החיובי שנותן עומס השראתי ופיצוי מזערי.",
      r`X+KX^2=D\Rightarrow KX^2+X-D=0`,
      r`X=\frac{-1+\sqrt{1+4KD}}{2K}`,
      r`K\approx0.0000147332158`),
    step("למה מחסרים את התוצאה?",
      "השורש הוא ההספק התגובתי שיישאר אחרי הפיצוי. הקבלים צריכים לספק את ההפרש מהעומס המקורי. בהווה משתמשים בערך הראשון של D.",
      r`X=Q-Q_C\Rightarrow Q_C=Q-X`,
      r`D_0\approx594.57202\Rightarrow X_0\approx589.45289`,
      r`Q_{C,0}\approx835.28215-589.45289=245.82926\,\mathrm{kvar}`),
    step("חוזרים על הפעולה לעומס העתידי",
      "התוצאה הבאה היא כל הפיצוי שיידרש אז בצד 400 וולט. כדי למצוא את התוספת יש להפחית ממנה את הסוללה שכבר קיימת.",
      r`D_5\approx647.11921\Rightarrow X_5\approx641.06439`,
      r`Q_{C,5}\approx932.77040-641.06439=291.70601\,\mathrm{kvar}`));

  add(6, [
    r`\begin{aligned}P_H&amp;\approx1204.13\ \mathrm{kW}\\[3pt]Q_H&amp;\approx616.89\ \mathrm{kvar}\end{aligned}`,
    r`PF_H=\frac{\textcolor{#1d4e89}{P_H}}{\sqrt{\textcolor{#1d4e89}{P_H}^2+\textcolor{#087066}{Q_H}^2}}`,
    r`PF_H=\frac{\textcolor{#1d4e89}{1204.13}}{\sqrt{\textcolor{#1d4e89}{1204.13}^2+\textcolor{#087066}{616.89}^2}}`,
    r`PF_H\approx0.8900`,
    r`\frac{1315.10}{\sqrt{1315.10^2+673.75^2}}\approx0.89`
  ], book + "6, 12, 21 · בדיקה בצד 33 ק״ו",
    step("מוסיפים את צריכת השנאי",
      "אחרי הפיצוי מחשבים מחדש את ריבוע ההעמסה מההספק הפעיל ומהיתרה התגובתית. מוסיפים הפסדים וצריכת היגב, בהזנחת המגנוט התגובתי.",
      r`\beta^2=(P^2+X^2)/3500^2`,
      r`P_H=P+3.1+15.4\beta^2`,
      r`Q_H=X+188.37155\beta^2`),
    step("מחלקים את הניצב ביתר",
      "בהווה ריבוע ההעמסה כ־0.14568 ובעוד חמש שנים כ־0.17349. בשני המצבים בודקים את המקדם בצד שבו הוגדר היעד.",
      r`PF_H=\frac{P_H}{\sqrt{P_H^2+Q_H^2}}`,
      r`\frac{1204.13}{\sqrt{1204.13^2+616.89^2}}\approx0.89`,
      r`\frac{1315.10}{\sqrt{1315.10^2+673.75^2}}\approx0.89`));

  add(6, [
    r`g=(1+\textcolor{#1d4e89}{r})^{\textcolor{#087066}{n}}`,
    r`g=(1+\textcolor{#1d4e89}{0.05})^{\textcolor{#087066}{5}}`,
    r`g=1.27628156`,
    r`P_5=\textcolor{#1d4e89}{P}+(\textcolor{#087066}{g}-1)\cdot \textcolor{#733b94}{P_1}`,
    r`\begin{aligned}P_5&amp;=\textcolor{#1d4e89}{1198.787}\\&amp;\quad{}+(\textcolor{#087066}{1.27628156}-1)\cdot \textcolor{#733b94}{400.10374}\end{aligned}`,
    r`P_5\approx1309.32829\,\mathrm{kW}`,
    r`Q_5=\textcolor{#1d4e89}{Q}+(\textcolor{#087066}{g}-1)\cdot \textcolor{#733b94}{Q_1}`,
    r`\begin{aligned}Q_5&amp;=\textcolor{#1d4e89}{835.28215}\\&amp;\quad{}+(\textcolor{#087066}{1.27628156}-1)\cdot \textcolor{#733b94}{352.85833}\end{aligned}`,
    r`Q_5\approx932.77040\,\mathrm{kvar}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 7 · סעיף ג׳ · גידול שנתי של לוח 1",
    step("למה חזקה חמישית?",
      "בכל שנה כופלים את העומס של השנה הקודמת ב־1.05. אחרי חמש הכפלות מתקבל גורם הגידול. מניחים שמקדם ההספק בלוח נשמר ולכן שני הרכיבים גדלים באותו יחס.",
      r`g=(1+0.05)^5=1.2762815625`),
    step("מחליפים רק את לוח 1",
      "הסכום המקורי כבר כולל אותו. מחסירים את חלקו הישן ומוסיפים את החדש. מכאן מגיע החיסור של אחת מהגורם.",
      r`P_5=P-P_1+gP_1=P+(g-1)P_1`,
      r`Q_5=Q-Q_1+gQ_1=Q+(g-1)Q_1`),
    step("מציבים את רכיבי הלוח",
      "ההספקים כאן הם של הצרכנים לפני פיצוי. שומרים את הספרות המלאות לחישוב הבא.",
      r`P_5\approx1198.787+(g-1)400.10374`,
      r`P_5\approx1309.32829\,\mathrm{kW}`,
      r`Q_5\approx835.28215+(g-1)352.85833`,
      r`Q_5\approx932.77040\,\mathrm{kvar}`));

  add(6, [
    r`\Delta Q_{400}=\textcolor{#1d4e89}{Q_{C,5}}-\textcolor{#087066}{Q_{C,0}}`,
    r`\Delta Q_{400}=\textcolor{#1d4e89}{291.70601}-\textcolor{#087066}{245.82926}`,
    r`\Delta Q_{400}\approx45.87675\,\mathrm{kvar}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 7 · סעיף ג׳ · מאזן הקבלים באותו מתח",
    step("מה כבר מחובר?",
      "מניחים שהסוללה שחושבה להיום נשארת מחוברת. שני הסכומים מבטאים את ההספק בפועל ב־400 וולט.",
      r`Q_{C,0}+\Delta Q_{400}=Q_{C,5}`),
    step("מבודדים את התוספת",
      "מחסרים את הקיים מהנדרש בעתיד. אם הותקן גודל מסחרי אחר מציבים את תרומתו בפועל.",
      r` \Delta Q_{400}\approx291.70601-245.82926`,
      r` \Delta Q_{400}\approx45.87675\,\mathrm{kvar}`));

  add(6, [
    r`Q_{n,\rm add}=\textcolor{#1d4e89}{\Delta Q_{400}}\left(\frac{\textcolor{#087066}{U_n}}{\textcolor{#733b94}{U}}\right)^2`,
    r`Q_{n,\rm add}=\textcolor{#1d4e89}{45.87675}\left(\frac{\textcolor{#087066}{440}}{\textcolor{#733b94}{400}}\right)^2`
  ], book + "16 · חיבור קבל למתח שונה מהמתח הנקוב",
    step("למה יחס המתחים בריבוע?",
      "בקיבול, תדר וחיבור קבועים ההספק התגובתי יחסי לריבוע המתח. מחלקים את ההספק בפועל בדירוג ומצמצמים את הגורמים הקבועים.",
      r`Q_C\propto U^2,\quad\frac{\Delta Q_{400}}{Q_{n,\rm add}}=\left(\frac{400}{440}\right)^2`),
    step("מבודדים את הדירוג שעל התווית",
      "ב־400 וולט הקבל מספק פחות מהדירוג שלו ב־440 וולט. לכן המספר על התווית צריך להיות גדול מהתוספת שחישבנו.",
      r`Q_{n,\rm add}=\Delta Q_{400}(440/400)^2`,
      r`Q_{n,\rm add}\approx45.87675\cdot1.21\approx55.51\,\mathrm{kvar}`));

  add(7, [
    r`U_A=\textcolor{#1d4e89}{U_n}(1-\textcolor{#087066}{\delta})`,
    r`U_A=\textcolor{#1d4e89}{115}(1-\textcolor{#087066}{0.04})`,
    r`U_A=110.4\ \mathrm{kV}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 8 · סעיף א׳ · מגבלת מתח בנקודת העומס",
    step("מזהים את הבסיס לאחוזים",
      "הירידה המותרת היא ארבעה אחוזים מהמתח הנקוב של הרשת, 115 ק״ו. מתחי המקורות הנמדדים ישמשו בהמשך לחישוב המפל בכל קו.",
      r`\delta=4/100,\quad\Delta U=0.04\cdot115=4.6\,\mathrm{kV}`),
    step("מוצאים את הגבול התחתון",
      "בקירוב של השאלה העומס המרבי לפי מגבלת המתח מתקבל בגבול התחתון. מוציאים את המתח הנקוב כגורם משותף.",
      r`U_A=U_n-\delta U_n=U_n(1-\delta)`,
      r`U_A=115-4.6=110.4\,\mathrm{kV}`));

  add(7, [
    r`r=\frac{1000\cdot \textcolor{#1d4e89}{\rho}}{\textcolor{#087066}{A}}`,
    r`r=\frac{1000\cdot \textcolor{#1d4e89}{1/37}}{\textcolor{#087066}{500}}`,
    r`r\approx0.054054\ \Omega/\mathrm{km}`
  ], book + "6–7, 13 · התנגדות מוליך ליחידת אורך",
    step("בוחרים אורך של קילומטר",
      "ההתנגדות הסגולית בשאלה נתונה למטר. כדי לקבל ערך לקילומטר מציבים אלף מטר. השטח כבר בממ״ר.",
      r`R=\rho\ell/A,\qquad \ell=1000\,\mathrm m`),
    step("מציבים את הנתון של השאלה",
      "לוקחים את ערך האלומיניום שניתן במפורש בשאלון. בהמשך כופלים באורך של כל קו בקילומטרים.",
      r`r=\frac{1000(1/37)}{500}=\frac{2}{37}\approx0.054054\,\Omega/\mathrm{km}`));

  add(7, [
    r`g=\textcolor{#1d4e89}{r}+\textcolor{#087066}{x}\tan(\cos^{-1} \textcolor{#733b94}{\cos\varphi})`,
    r`g=\textcolor{#1d4e89}{0.054054}+\textcolor{#087066}{0.1}\tan(\cos^{-1} \textcolor{#733b94}{0.88})`
  ], book + "6–7 · מפל מתח תלת־מופעי לפי הספקי קטעים",
    step("כותבים את שני חלקי המפל",
      "לכל קו יש התנגדות והיגב לקילומטר. בקירוב הפתרון מניחים שגם לכל חלק מהעומס מקדם הספק השראתי 0.88. בשאלה נתון רק המקדם הכולל.",
      r`\Delta U_i\simeq\frac{\ell_i(rP_i+xQ_i)}{U_A}`,
      r`Q_i=P_i\tan\varphi,\quad\varphi=\cos^{-1}(0.88)`),
    step("מוציאים את ההספק כגורם משותף",
      "הביטוי בסוגריים זהה בכל הקווים. נותנים לו את הסימון הקצר g כדי לחשב אותו פעם אחת.",
      r`rP_i+xQ_i=P_i(r+x\tan\varphi)`,
      r`g=2/37+0.1\tan(\cos^{-1}(0.88))`,
      r`g\approx0.10802834\,\Omega/\mathrm{km}`));

  add(7, [
    r`P_A\simeq\frac{\textcolor{#733b94}{U_A}\left(\textcolor{#1d4e89}{\dfrac{U_1-U_A}{\ell_1}}+\textcolor{#087066}{\dfrac{U_2-U_A}{\ell_2}}\right)}{\textcolor{#994910}{g}}`,
    r`P_A\simeq\frac{\textcolor{#733b94}{110.4}\left(\textcolor{#1d4e89}{\dfrac{115.3-110.4}{26}}+\textcolor{#087066}{\dfrac{116.3-110.4}{20}}\right)}{\textcolor{#994910}{0.10802834}}`,
    r`\begin{aligned}U_i-U_A&amp;\simeq\frac{\ell_i(rP_i+xQ_i)}{U_A}\\[3pt]P_i&amp;\simeq\frac{U_A}{g}\cdot\frac{U_i-U_A}{\ell_i}\end{aligned}`,
    r`P_1\simeq\frac{(\textcolor{#1d4e89}{U_1}-\textcolor{#087066}{U_A})\textcolor{#087066}{U_A}}{\textcolor{#733b94}{\ell_1}\cdot \textcolor{#994910}{g}}`,
    r`P_1\simeq\frac{(\textcolor{#1d4e89}{115.3}-\textcolor{#087066}{110.4})\textcolor{#087066}{110.4}}{\textcolor{#733b94}{26}\cdot \textcolor{#994910}{0.10802834}}`,
    r`\approx 192.60\ \mathrm{MW}`,
    r`P_2\simeq\frac{(\textcolor{#1d4e89}{U_2}-\textcolor{#087066}{U_A})\textcolor{#087066}{U_A}}{\textcolor{#733b94}{\ell_2}\cdot \textcolor{#994910}{g}}`,
    r`P_2\simeq\frac{(\textcolor{#1d4e89}{116.3}-\textcolor{#087066}{110.4})\textcolor{#087066}{110.4}}{\textcolor{#733b94}{20}\cdot \textcolor{#994910}{0.10802834}}`,
    r`\approx 301.48\ \mathrm{MW}`
  ], book + "6–7 · פיתוח משורת הספקי קטעים בטבלת מפל מתח בוולט",
    step("מבודדים הספק של קו אחד",
      "בקירוב המפל האורכי מניחים אותו מקדם הספק בכל ענף בצד העומס. מציבים את ההספק התגובתי דרך הפעיל. כופלים במתח הקבלה ומחלקים באורך ובמקדם שחישבנו.",
      r`U_i-U_A\simeq\frac{\ell_i(rP_i+xQ_i)}{U_A}`,
      r`Q_i=P_i\tan\varphi,\quad g=r+x\tan\varphi`,
      r`U_A(U_i-U_A)\simeq\ell_i gP_i`,
      r`P_i\simeq\frac{U_A(U_i-U_A)}{\ell_i g}`),
    step("מציבים לכל קו את המרחק והמתח שלו",
      "מציבים קילו־וולט, קילומטר ואוהם לקילומטר. מתקבל מגה־ואט המגיע לנקודה A. שומרים את הערך המלא של המקדם.",
      r`P_1\simeq\frac{110.4(115.3-110.4)}{26\cdot0.10802834}\approx192.59904`,
      r`P_2\simeq\frac{110.4(116.3-110.4)}{20\cdot0.10802834}\approx301.47646`),
    step("מחברים בנקודת העומס",
      "המפסק פתוח ולכן מגיעות שתי תרומות בלבד. מוציאים מחוץ לסוגריים את הגורם המשותף לשני השברים.",
      r`P_A=P_1+P_2`,
      r`P_A\simeq\frac{U_A}{g}\left(\frac{U_1-U_A}{\ell_1}+\frac{U_2-U_A}{\ell_2}\right)`,
      r`P_A\approx494.0755\,\mathrm{MW}`));

  add(7, [
    r`Q_A=\textcolor{#1d4e89}{P_A}\tan(\cos^{-1}\textcolor{#087066}{\cos\varphi})`,
    r`Q_A=\textcolor{#1d4e89}{494.0755}\tan(\cos^{-1}\textcolor{#087066}{0.88})`,
    r`Q_A\approx266.67\ \mathrm{Mvar}`,
    r`S_A=\frac{\textcolor{#1d4e89}{P_A}}{\textcolor{#087066}{\cos\varphi}}`,
    r`S_A=\frac{\textcolor{#1d4e89}{494.0755}}{\textcolor{#087066}{0.88}}`,
    r`S_A\approx561.45\ \mathrm{MVA}`
  ], book + "6 · משולש ההספקים בנקודה A",
    step("מחשבים את הניצב שמול הזווית",
      "ההספק הפעיל ידוע ומקדם ההספק נתון לכלל העומס. חוזרים לזווית בעזרת קוסינוס הפוך. בהנחה השראתית הסימן חיובי.",
      r`\tan\varphi=Q_A/P_A`,
      r`Q_A\approx494.0755\tan(\cos^{-1}(0.88))\approx266.67\,\mathrm{Mvar}`),
    step("מחשבים את היתר",
      "קוסינוס הוא הניצב שליד הזווית חלקי היתר. מבודדים את היתר ובודקים שהוא גדול מההספק הפעיל.",
      r`0.88=P_A/S_A`,
      r`S_A\approx494.0755/0.88\approx561.45\,\mathrm{MVA}`));

  add(7, [
    r`I_1=\frac{\textcolor{#1d4e89}{P_1}}{\sqrt3\cdot \textcolor{#087066}{U_A}\cdot \textcolor{#733b94}{\cos\varphi}}`,
    r`I_1=\frac{\textcolor{#1d4e89}{192.59904}}{\sqrt3\cdot \textcolor{#087066}{110.4}\cdot \textcolor{#733b94}{0.88}}`,
    r`\approx 1.144568\ \mathrm{kA}`,
    r`I_2=\frac{\textcolor{#1d4e89}{P_2}}{\sqrt3\cdot \textcolor{#087066}{U_A}\cdot \textcolor{#733b94}{\cos\varphi}}`,
    r`I_2=\frac{\textcolor{#1d4e89}{301.47646}}{\sqrt3\cdot \textcolor{#087066}{110.4}\cdot \textcolor{#733b94}{0.88}}`,
    r`\approx 1.7916\ \mathrm{kA}`
  ], book + "6, 20 · זרם קו תלת־מופעי",
    step("באיזה מתח משתמשים?",
      "ההספק שחישבנו מגיע לקצה המקבל. לכן מציבים גם את המתח בקצה הזה. מניחים מקדם 0.88 לכל ענף.",
      r`P_i=\sqrt3 U_A I_i\cos\varphi`,
      r`I_i=\frac{P_i}{\sqrt3 U_A\cos\varphi}`),
    step("מציבים בנפרד",
      "מגה־ואט חלקי קילו־וולט נותן קילו־אמפר. בקו השני ההספק המועבר גדול יותר ולכן גם הזרם גדול יותר.",
      r`I_1\approx\frac{192.59904}{\sqrt3\cdot110.4\cdot0.88}\approx1.144568\,\mathrm{kA}`,
      r`I_2\approx\frac{301.47646}{\sqrt3\cdot110.4\cdot0.88}\approx1.7916\,\mathrm{kA}`));

  add(7, [
    r`\Delta P_1=3\cdot \textcolor{#1d4e89}{I_1}^2\cdot \textcolor{#087066}{r}\cdot \textcolor{#733b94}{\ell_1}`,
    r`\Delta P_1=3\cdot \textcolor{#1d4e89}{1.144568}^2\cdot \textcolor{#087066}{0.054054}\cdot \textcolor{#733b94}{26}`,
    r`\approx 5.5234\ \mathrm{MW}`,
    r`\Delta P_2=3\cdot \textcolor{#1d4e89}{I_2}^2\cdot \textcolor{#087066}{r}\cdot \textcolor{#733b94}{\ell_2}`,
    r`\Delta P_2=3\cdot \textcolor{#1d4e89}{1.7916}^2\cdot \textcolor{#087066}{0.054054}\cdot \textcolor{#733b94}{20}`,
    r`\approx 10.41026\ \mathrm{MW}`
  ], book + "9 · הפסדי הספק ברשת תלת־מופעית",
    step("מאיפה השלוש?",
      "כל אחד משלושת המוליכים מתחמם לפי ריבוע הזרם כפול התנגדותו. ההיגב כבר השפיע על חלוקת הזרם, אך כאן מחשבים חום בהתנגדות.",
      r`R_i=r\ell_i,\quad\Delta P_i=3I_i^2R_i`),
    step("בודקים יחידות",
      "קילו־אמפר בריבוע כפול אוהם נותן מגה־ואט. מציבים את האורך והזרם של אותו קו בכל שורה.",
      r`\Delta P_1\approx3\cdot1.144568^2\cdot(2/37)\cdot26\approx5.5234\,\mathrm{MW}`,
      r`\Delta P_2\approx3\cdot1.7916^2\cdot(2/37)\cdot20\approx10.4103\,\mathrm{MW}`));

  add(7, [
    r`P_{G1,n}=\frac{\textcolor{#1d4e89}{P_1}+\textcolor{#087066}{\Delta P_1}}{\textcolor{#733b94}{k}}`,
    r`P_{G1,n}=\frac{\textcolor{#1d4e89}{192.59904}+\textcolor{#087066}{5.5234}}{\textcolor{#733b94}{0.70}}`,
    r`\approx 283.03\ \mathrm{MW}`,
    r`P_{G2,n}=\frac{\textcolor{#1d4e89}{P_2}+\textcolor{#087066}{\Delta P_2}}{\textcolor{#733b94}{k}}`,
    r`P_{G2,n}=\frac{\textcolor{#1d4e89}{301.47646}+\textcolor{#087066}{10.41026}}{\textcolor{#733b94}{0.70}}`,
    r`\approx 445.55\ \mathrm{MW}`,
    r`\begin{aligned}P_{G1,n}&amp;\approx192.599/0.7=275.14\ \mathrm{MW}\\[3pt]P_{G2,n}&amp;\approx301.476/0.7=430.68\ \mathrm{MW}\end{aligned}`
  ], book + "9 · מאזן הספק בקו והגדרת העמסת הגנרטור בסעיף ב׳",
    step("מחזירים את ההפסד למקור",
      "הגנרטור מספק את מה שמגיע לצרכן וגם את החום בקו. לפי השאלה זה 70 אחוז מהדירוג הפעיל. לכן מחלקים ב־0.7.",
      r`P_{G,i}=P_i+\Delta P_i=0.7P_{G,i,n}`,
      r`P_{G,i,n}=\frac{P_i+\Delta P_i}{0.7}`),
    step("מציבים כולל ההפסדים",
      "שני הדירוגים במגה־ואט. הם תלויים בקירוב ששימש לחלוקה בין הקווים.",
      r`P_{G1,n}\approx(192.59904+5.5234)/0.7\approx283.03`,
      r`P_{G2,n}\approx(301.47646+10.41026)/0.7\approx445.55`),
    step("מדוע מופיעים גם מספרים קטנים יותר?",
      "בחלופה שמזניחה חימום מציבים אפס במקום ההפסד. התוצאה קטנה בדיוק בתרומת ההפסד חלקי מקדם ההעמסה.",
      r`192.59904/0.7\approx275.14`,
      r`301.47646/0.7\approx430.68`));

  add(7, [
    r`U_t=\frac{\dfrac{\textcolor{#1d4e89}{U_1}}{\textcolor{#733b94}{\ell_1}}+\dfrac{\textcolor{#087066}{U_2}}{\textcolor{#994910}{\ell_2}}}{\dfrac1{\textcolor{#733b94}{\ell_1}}+\dfrac1{\textcolor{#994910}{\ell_2}}}`,
    r`U_t=\frac{\dfrac{\textcolor{#1d4e89}{115.3}}{\textcolor{#733b94}{26}}+\dfrac{\textcolor{#087066}{116.3}}{\textcolor{#994910}{20}}}{\dfrac1{\textcolor{#733b94}{26}}+\dfrac1{\textcolor{#994910}{20}}}`,
    r`\approx115.86522\ \mathrm{kV}`,
    r`Z_t=\frac{\textcolor{#1d4e89}{\ell_1}\cdot \textcolor{#087066}{\ell_2}}{\textcolor{#1d4e89}{\ell_1}+\textcolor{#087066}{\ell_2}}(\textcolor{#733b94}{r}+i\textcolor{#994910}{x})`,
    r`Z_t=\frac{\textcolor{#1d4e89}{26}\cdot \textcolor{#087066}{20}}{\textcolor{#1d4e89}{26}+\textcolor{#087066}{20}}(\textcolor{#733b94}{0.054054}+i\textcolor{#994910}{0.1})`,
    r`\approx0.61105+1.13043i\ \Omega`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 8 · הרחבה לאיור 7 · שקול תבנין בהנחת זוויות מקור זהות",
    step("מוצאים מתח ללא עומס",
      "זו הנחה נוספת על המקורות. כותבים את חוק הזרמים בנקודה כשהעומס מנותק. לכל קו אותה עכבה לקילומטר, ולכן היא מצטמצמת. הקו הקצר מקבל משקל גדול יותר.",
      r`Z_i=\ell_i(r+jx)`,
      r`\frac{U_1-U_t}{Z_1}+\frac{U_2-U_t}{Z_2}=0`,
      r`U_t(1/\ell_1+1/\ell_2)=U_1/\ell_1+U_2/\ell_2`,
      r`U_t=\frac{115.3/26+116.3/20}{1/26+1/20}\approx115.86522\,\mathrm{kV}`),
    step("מוצאים עכבה שקולה",
      "בחישוב עכבת תבנין מאפסים במודל את שני מקורות המתח האידאליים. שני הקווים מתקבלים במקביל. מוציאים את העכבה לקילומטר כגורם משותף.",
      r`Z_t=\frac{Z_1Z_2}{Z_1+Z_2}=\frac{\ell_1\ell_2}{\ell_1+\ell_2}(r+jx)`,
      r`Z_t=\frac{26\cdot20}{46}(2/37+j0.1)`,
      r`Z_t\approx0.61105+j1.13043\,\Omega`));

  add(7, [
    r`k=\frac{Z_t(1-i\tan\varphi)}{U_A}`,
    r`|U_A+kP|^2=U_t^2`,
    r`\begin{aligned}&amp;(110.4+0.01106150P)^2\\[3pt]&amp;\quad +(0.00725206P)^2=115.86522^2\end{aligned}`
  ], book + "3–4, 6 · פיתוח מרוכב בהרחבה לשאלה 7 בהנחת זוויות מקור זהות",
    step("כותבים את זרם העומס",
      "בוחרים מתח קבלה בזווית אפס. מהספק תלת־מופעי מקבלים את צמוד הזרם. לקיחת צמוד הופכת את סימן הרכיב התגובתי.",
      r`\underline S=P+jP\tan\varphi=\sqrt3 U_A\underline I^*`,
      r`\underline I=P(1-j\tan\varphi)/(\sqrt3 U_A)`),
    step("מוסיפים את מפל המתח המרוכב",
      "במעבר ממתח מופע לגדלי מתח קו באותו ייחוס מצטמצם שורש שלוש. כאן k הוא מקדם מרוכב למפל לכל מגה־ואט, וסימונו מקומי להרחבה.",
      r`\underline U_t=U_A+\sqrt3 Z_t\underline I=U_A+kP`,
      r`k=Z_t(1-j\tan\varphi)/U_A`,
      r`k\approx0.01106150+j0.00725206`),
    step("למה יש סכום ריבועים?",
      "ידוע גודל המתח השקול. ריבוע הגודל שווה לריבוע החלק הממשי ועוד ריבוע המדומה. בוחרים בפתרון החיובי לצריכה ומחזירים אותו לביטוי המרוכב כדי לקרוא זווית.",
      r`\lvert U_A+kP\rvert^2=U_t^2`,
      r`a=110.4+0.01106150P`,
      r`b=0.00725206P`,
      r`a^2+b^2=115.86522^2`,
      r`P\approx489.16486\,\mathrm{MW}`,
      r`\underline U_t\approx115.86522\angle1.7545^\circ\,\mathrm{kV}`));

  add(7, [
    r`S_i=U_i e^{i\delta}\left(\frac{U_i e^{i\delta}-U_A}{\ell_i(r+ix)}\right)^*`,
    r`\frac{S_1}{0.7}=\frac{\textcolor{#1d4e89}{U_1}^2-\textcolor{#087066}{U_A}\cdot(\textcolor{#733b94}{U_1\angle\delta})}{0.7\cdot \textcolor{#994910}{\ell_1(r-ix)}}`,
    r`\frac{S_1}{0.7}=\frac{\textcolor{#1d4e89}{115.3}^2-\textcolor{#087066}{110.4}\cdot(\textcolor{#733b94}{115.3\mathopen{\angle}\underline{\quad 1.7545^\circ\,}})}{0.7\cdot \textcolor{#994910}{26(0.054054-0.1i)}}`
  ], book + "3–4 · הספק וצמוד הזרם בהרחבה עם זווית מקור משותפת",
    step("מוצאים זרם לפי הפרש מתחים",
      "מסמנים את מתח המקור המרוכב באות V. מתח הקבלה ממשי. מחלקים את הפרש מתחי המופע בעכבת הקו ומציבים בהספק של שלושת המופעים. שני גורמי שורש שלוש מצטמצמים עם השלוש.",
      r`V_i=U_i\angle\delta,\quad I_i=\frac{V_i-U_A}{\sqrt3 Z_i}`,
      r`\underline S_i=3\frac{V_i}{\sqrt3}I_i^*=V_i\frac{V_i^*-U_A}{Z_i^*}`),
    step("פותחים את המונה",
      "מספר כפול הצמוד שלו נותן את ריבוע גודלו. בצמוד של עכבת הקו מחליפים את סימן ההיגב. מחלקים ב־0.7 כי מחפשים דירוג נקוב.",
      r`V_iV_i^*=U_i^2,\quad Z_i^*=\ell_i(r-jx)`,
      r`\frac{\underline S_i}{0.7}=\frac{U_i^2-U_A V_i}{0.7\ell_i(r-jx)}`),
    step("קוראים את החלק הממשי",
      "למקור הראשון מציבים 115.3 ק״ו ו־26 ק״מ. לשני מציבים 116.3 ק״ו ו־20 ק״מ. שני המקורות בזווית שחושבה בהרחבה בלבד. ההספק בהדקים כבר כולל הפסדים.",
      r`\delta\approx1.7545^\circ`,
      r`\Re(\underline S_1/0.7)\approx296.94\,\mathrm{MW}`,
      r`\Re(\underline S_2/0.7)\approx424.12\,\mathrm{MW}`));

  add(7, [
    r`P_3\simeq\frac{(\textcolor{#1d4e89}{U_3}-\textcolor{#087066}{U_A})\textcolor{#087066}{U_A}}{\textcolor{#733b94}{\ell_3}\cdot \textcolor{#994910}{g}}`,
    r`P_3\simeq\frac{(\textcolor{#1d4e89}{116}-\textcolor{#087066}{110.4})\textcolor{#087066}{110.4}}{\textcolor{#733b94}{15}\cdot \textcolor{#994910}{0.10802834}}`,
    r`\approx381.53\ \mathrm{MW}`,
    r`P_{A,\mathrm{new}}=\textcolor{#1d4e89}{P_A}+\textcolor{#087066}{P_3}`,
    r`P_{A,\mathrm{new}}=\textcolor{#1d4e89}{494.08}+\textcolor{#087066}{381.53}`,
    r`\approx875.61\ \mathrm{MW}`
  ], book + "6–7 · חזרה לקירוב מפל המתח האורכי בסעיף ג׳",
    step("מחשבים מה מוסיף הקו השלישי",
      "משאירים את נקודת העומס בגבול 110.4 ק״ו ומניחים אותו מקדם הספק גם בענף החדש. מבודדים את ההספק מנוסחת המפל כמו בסעיף א׳.",
      r`U_3-U_A\simeq\ell_3gP_3/U_A`,
      r`P_3\simeq\frac{110.4(116-110.4)}{15\cdot0.10802834}\approx381.53\,\mathrm{MW}`),
    step("מחברים לאותו קירוב",
      "שני הקווים הראשונים נשארים עם אותם נתונים בקירוב זה. לכן מוסיפים את התרומה החדשה לסכום מסעיף א׳. זו מגבלת מתח בלבד.",
      r`P_{\rm new}=P_1+P_2+P_3`,
      r`P_{\rm new}\approx494.08+381.53=875.61\,\mathrm{MW}`));

  add(8, [
    r`|Q_C|=3\omega C\left(\frac{U}{\sqrt3}\right)^2=\omega C U^2`,
    r`C=\frac{\textcolor{#1d4e89}{\lvert Q_C\rvert}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{U}^2}`,
    r`C=\frac{\textcolor{#1d4e89}{5\cdot10^6}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{33000}^2}`
  ], book + "3, 16, 22 · הקיבול של מופע אחד. הפתרון הראשי לפי 33 ק״ו בגוף השאלה",
    step("למה השלוש נעלמת?",
      "במצב תקין כל אחד משלושת הקיבולים רואה מתח מופע. מניחים שהמדידה ללא עומס נובעת כולה מקיבולי הקו. לוקחים את גודל ההספק הקיבולי.",
      r`U_f=U/\sqrt3,\quad \omega=2\pi f`,
      r`\lvert Q_C\rvert=3\omega C U_f^2`,
      r`3(U/\sqrt3)^2=3U^2/3=U^2`),
    step("מבודדים את הקיבול",
      "מחלקים בתדירות הזוויתית ובריבוע המתח הקווי. מציבים וולט ווואר ומקבלים פאראד. זה כבר הקיבול לכל אורך מופע אחד.",
      r`C=\frac{\lvert Q_C\rvert}{2\pi fU^2}=\frac{5\cdot10^6}{2\pi\cdot50\cdot33000^2}`,
      r`C\approx0.000014614779\,F=14.614779\,\mu F`));

  add(8, [
    r`\ell=\frac{\textcolor{#1d4e89}{C}}{\textcolor{#087066}{c_0}}`,
    r`\ell=\frac{\textcolor{#1d4e89}{14.614779}}{\textcolor{#087066}{0.06}}`
  ], book + "22 · הקשר בין קיבול ליחידת אורך לקיבול הכולל",
    step("קוראים את נתון הכבל",
      "לכל קילומטר של מופע אחד אותו קיבול כלפי האדמה. התרומות לאורכו מתחברות במודל המרוכז.",
      r`c_0=0.06\cdot10^{-6}\,\mathrm{F/km}=0.06\,\mu\mathrm{F/km}`,
      r`C=c_0\ell`),
    step("מחלקים ביחידות תואמות",
      "גם הקיבול שחישבנו לפי 33 ק״ו מתייחס למופע יחיד. המיקרו־פאראד מצטמצם ונשארים קילומטרים.",
      r`\ell=C/c_0\approx14.614779/0.06\approx243.58\,\mathrm{km}`));

  add(8, [
    r`\lvert I_2\rvert=2\pi\cdot \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C}\cdot \textcolor{#733b94}{\lvert U_{2E}\rvert}`,
    r`\lvert I_2\rvert=2\pi\cdot \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{14.614779\cdot10^{-6}}\cdot \textcolor{#733b94}{33000}`,
    r`I_2=j\omega C\,U_{2E}`
  ], book + "3, 16, 22 · זרם במופע בריא בזמן קצר ישיר לאדמה",
    step("איזה מתח רואה הקבל עכשיו?",
      "מופע 3 מקוצר לאדמה. לכן המתח של מופע 2 ביחס לאדמה הוא ההפרש בין מתחי 2 ו־3, שגודלו מתח קווי מלא.",
      r`\underline U_{2E}=\underline U_2-\underline U_3,\quad\lvert U_{2E}\rvert=33000\,V`),
    step("מאיפה הזווית?",
      "עכבת קבל אידאלי היא הופכי של התדירות הזוויתית כפול הקיבול והיחידה המדומה. בחוק אוהם חלוקה בהופכי הופכת לכפל. כפל ביחידה המדומה מסובב ב־90 מעלות קדימה, כשהמתח נמדד מהמופע לאדמה והזרם מוגדר אל הקבל.",
      r`Z_C=\frac1{j\omega C},\quad\underline I_2=\underline U_{2E}/Z_C`,
      r` \underline I_2=j\omega C\underline U_{2E},\quad j=1\angle90^\circ`),
    step("לוקחים גודל",
      "מציבים את הקיבול בפאראד. אפשר גם להחליף את מכפלת התדירות והקיבול בעזרת הספק המדידה מהמצב התקין.",
      r`\lvert I_2\rvert\approx2\pi\cdot50\cdot14.614779\cdot10^{-6}\cdot33000`,
      r`\omega C U=\frac{\lvert Q_C\rvert}{U}=\frac{5\cdot10^6}{33000}\approx151.51515\,A`));

  add(8, [
    r`I_{C\Sigma}=\sqrt3\cdot \textcolor{#1d4e89}{\lvert I_2\rvert}`,
    r`I_{C\Sigma}=\sqrt3\cdot \textcolor{#1d4e89}{151.51515}`,
    r`\approx262.43\ \mathrm A`
  ], book + "22 · סכום זרמי הקיבול בתקלה",
    step("למה לא פשוט להכפיל בשניים?",
      "במופע המקוצר המתח לאדמה אפס. שני הזרמים הבריאים שווים בגודל, והזווית ביניהם היא 60 מעלות כמו בין שני המתחים השלובים הנמדדים ביחס למופע המקוצר. שניהם מסתובבים באותן 90 מעלות.",
      r`I=\lvert I_1\rvert=\lvert I_2\rvert`),
    step("מחברים לאורך חוצה הזווית",
      "הרכיבים הניצבים לחוצה מתבטלים. כל זרם תורם לאורך החוצה את גודלו כפול קוסינוס של 30 מעלות.",
      r`I_{C\Sigma}=2I\cos30^\circ=\sqrt3 I`,
      r`I_{C\Sigma}\approx\sqrt3\cdot151.51515\approx262.43\,A`));

  add(8, [
    r`I_L=\textcolor{#1d4e89}{k}\cdot \textcolor{#087066}{I_{C\Sigma}}`,
    r`I_L=\textcolor{#1d4e89}{1.15}\cdot \textcolor{#087066}{262.43194}`,
    r`\approx301.80\ \mathrm A`
  ], book + "22 · קיזוז מלא ודרישת פיצוי יתר בסעיף ד׳",
    step("מזהים את נקודת הייחוס",
      "בפיצוי מלא זרם הסליל מנוגד לזרם הקיבולי הכולל ושווה לו בגודל. פיצוי יתר של 15 אחוז מוסיף לגודל הזה עוד 15 מאיות.",
      r`k=1+15/100=1.15`),
    step("מחשבים את זרם הסליל",
      "מכפילים בזרם הכולל של שני המופעים הבריאים לאחר חיבור וקטורי. ההפרש שנותר הוא השראתי במודל האידאלי.",
      r`I_L=1.15I_{C\Sigma}\approx1.15\cdot262.43194\approx301.80\,A`));

  add(8, [
    r`L=\frac{\dfrac{\textcolor{#1d4e89}{U}}{\sqrt3}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{I_L}}`,
    r`L=\frac{\dfrac{\textcolor{#1d4e89}{33000}}{\sqrt3}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{301.79673}}`
  ], book + "22 · סליל כיבוי לפי 33 ק״ו בטקסט",
    step("למה חוזרים למתח מופע?",
      "הסליל מחובר בין נקודת הכוכב לאדמה. בקצר ישיר האדמה בפוטנציאל המופע המקוצר, ולכן על הסליל מופיע גודל מתח מופע אחד.",
      r`U_L=33000/\sqrt3,\quad X_L=U_L/I_L`),
    step("מבודדים השראות",
      "היגב הסליל שווה לתדירות הזוויתית כפול ההשראות. מחלקים בתדירות הזוויתית ומציבים את הזרם שכולל פיצוי יתר. הגדלת הזרם באותו מתח מחייבת השראות קטנה יותר.",
      r`2\pi fL=\frac{U_L}{I_L}`,
      r`L=\frac{33000/\sqrt3}{2\pi\cdot50\cdot301.79673}\approx0.20095\,\mathrm H`));

  add(8, [
    r`\begin{aligned}C&amp;=\frac{5\cdot10^6}{2\pi\cdot50\cdot22000^2}\approx32.8833\ \mu\mathrm F\\[3pt]\ell&amp;=\frac{32.8833}{0.06}\approx548.05\ \mathrm{km}\\[3pt]|I_2|&amp;=\frac{5\cdot10^6}{22000}\approx227.27\ \mathrm A\end{aligned}`,
    r`L=\frac{22000/\sqrt3}{2\pi\cdot50\cdot1.15\sqrt3\cdot227.27}`,
    r`L\approx0.08931\ \mathrm H`
  ], book + "16, 22 · חלופה לפי 22 ק״ו באיור 8. בגוף השאלה כתוב 33 ק״ו",
    step("מתחילים מחדש מהמדידה",
      "זו חלופה בגלל הסתירה בשאלון. שומרים על מדידה של 5 מגה־ואר, אותה תדירות ונקודת כוכב זמינה. שינוי המתח משנה גם את הקיבול שמסיקים מהמדידה ואת אורך הקו.",
      r`C=\frac{\lvert Q_C\rvert}{2\pi fU^2}=\frac{5\cdot10^6}{2\pi\cdot50\cdot22000^2}\approx32.8833\,\mu F`,
      r`\ell=C/c_0\approx32.8833/0.06\approx548.05\,\mathrm{km}`),
    step("מעדכנים גם את זרם הסליל",
      "במופע בריא בזמן התקלה מציבים מתח קווי. בסליל מציבים מתח מופע. שומרים את פיצוי היתר בשיעור 15 אחוז.",
      r`\lvert I_2\rvert=\omega CU=\lvert Q_C\rvert/U\approx227.27\,A`,
      r`I_L=1.15\sqrt3\lvert I_2\rvert`,
      r`L=\frac{22000/\sqrt3}{2\pi\cdot50 I_L}\approx0.08931\,\mathrm H`));

  add(9, [
    r`\Phi_1=\frac{\textcolor{#1d4e89}{E_{\rm av}}\cdot \textcolor{#087066}{A}}{\textcolor{#733b94}{\eta}\cdot \textcolor{#994910}{n}}`,
    r`\Phi_1=\frac{\textcolor{#1d4e89}{80}\cdot \textcolor{#087066}{60}}{\textcolor{#733b94}{0.53}\cdot \textcolor{#994910}{4}}`,
    r`\approx2264.15\ \mathrm{lm}`
  ], book + "18 · תאורת פנים בשיטת השטף",
    step("כמה אור צריך להגיע למשטח?",
      "מכפילים הארה ממוצעת בשטח המסדרון. הנצילות 53 אחוז פירושה שרק חלק מהשטף הנפלט מנוצל. בהיעדר נתון נוסף מניחים מקדם הפחתה אחד.",
      r`A=20\cdot3=60\,\mathrm{m^2}`,
      r`E_{\rm av}A=80\cdot60=4800\,\mathrm{lm}`),
    step("חוזרים לשטף של נורה אחת",
      "בנוסחאון הנצילות באחוזים ולכן מופיע גורם מאה. כשכותבים 0.53 השבר כבר כולל את ההמרה. ארבע הנורות זהות.",
      r`E_{\rm av}=\frac{k\eta_{\%}n\Phi_1}{100A}`,
      r`\Phi_1=\frac{E_{\rm av}A}{k(\eta_{\%}/100)n}`,
      r`\Phi_1=\frac{4800}{1\cdot0.53\cdot4}\approx2264.15\,\mathrm{lm}`));

  add(9, [
    r`P_1=\frac{\textcolor{#1d4e89}{\Phi_1}}{\textcolor{#087066}{\varepsilon}}`,
    r`P_1=\frac{\textcolor{#1d4e89}{2264.15}}{\textcolor{#087066}{70}}`,
    r`\approx32.35\ \mathrm W`
  ], book + "19 · נצילות אורית של מקור",
    step("מפרשים את היחידה",
      "כל ואט חשמלי נותן 70 לומן. בנוסחאון התפוקה מסומנת באות אטא עם אינדקס. כאן משתמשים בסימון נפרד כדי להבדיל בינה לבין נצילות התאורה של 53 אחוז.",
      r`\varepsilon=\Phi_1/P_1=70\,\mathrm{lm/W}`),
    step("מבודדים את ההספק",
      "כופלים בהספק ומחלקים בתפוקה. כבר התחשבנו בנצילות התאורה בחישוב השטף.",
      r`\varepsilon P_1=\Phi_1`,
      r`P_1\approx2264.15/70\approx32.35\,W`,
      r`P_\Sigma=4P_1\approx129.38\,W`));

  add(9, [
    r`\alpha_1=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{d_1}}{\textcolor{#087066}{h}}\right)`,
    r`\alpha_1=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{2.5}}{\textcolor{#087066}{2.5}}\right)`,
    r`\alpha_2=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{d_2}}{\textcolor{#087066}{h}}\right)`,
    r`\alpha_2=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{7.5}}{\textcolor{#087066}{2.5}}\right)`
  ], book + "19 · הזווית מהאנך באיור ההארה ונתוני איור 9 בשאלון",
    step("בונים משולש ישר זווית",
      "הנקודה בגובה מטר והגופים בגובה 3.5 מטר. הנקודה באמצע בין שני הגופים הפנימיים. המרווח בין גופים סמוכים הוא חמישה מטרים. הזוויות מסומנות בין כל קרן לאנך שלה." + angles,
      r`h=3.5-1=2.5\,\mathrm m`,
      r`d_1=5/2=2.5\,\mathrm m,\quad d_2=2.5+5=7.5\,\mathrm m`),
    step("מודדים מהאנך",
      "המרחק האופקי מול הזווית והגובה לידה. לכן מחלקים מרחק בגובה ומפעילים טנגנס הפוך במחשבון במצב מעלות. לכל זווית יש שני גופים סימטריים.",
      r`\tan\alpha=d/h\Rightarrow\alpha=\tan^{-1}(d/h)`,
      r`\alpha_1=\tan^{-1}(2.5/2.5)=45^\circ`,
      r`\alpha_2=\tan^{-1}(7.5/2.5)\approx71.56505^\circ`));

  add(9, [
    r`E_A=\frac{2\cdot \textcolor{#1d4e89}{I}}{\textcolor{#087066}{h}^2}\left(\cos^3 \textcolor{#733b94}{\alpha_1}+\cos^3 \textcolor{#994910}{\alpha_2}\right)`,
    r`E_A=\frac{2\cdot \textcolor{#1d4e89}{450}}{\textcolor{#087066}{2.5}^2}\left(\cos^3 \textcolor{#733b94}{45^\circ}+\cos^3 \textcolor{#994910}{71.56505^\circ}\right)`
  ], book + "19 · הארה בנקודה על משטח אופקי",
    step("מאיפה החזקה השלישית?",
      "במרחק אלכסוני s ההארה קטנה לפי ריבוע המרחק. ההיטל על המשטח האופקי מוסיף קוסינוס. מחליפים את המרחק בגובה חלקי קוסינוס ומקבלים עוד שני גורמי קוסינוס.",
      r`E=\frac{I\cos\alpha}{s^2},\quad s=\frac h{\cos\alpha}`,
      r`E=\frac{I\cos\alpha}{h^2/\cos^2\alpha}=\frac{I\cos^3\alpha}{h^2}`),
    step("למה מכפילים בשתיים?",
      "יש שני גופים קרובים ושניים רחוקים. לכל זוג אותה זווית. מציבים את העוצמה הנתונה בכיוון הנקודה, 450 קנדלה, ומחברים הארות. זהו ערך נקודתי ישיר.",
      r`E_A=2E_1+2E_2`,
      r`E_A=\frac{2\cdot450}{2.5^2}(\cos^3 45^\circ+\cos^3 71.56505^\circ)`,
      r`E_A\approx55.47\,\mathrm{lx}`));

  add(9, [
    r`P_1=\frac{\textcolor{#1d4e89}{p}\cdot \textcolor{#087066}{A}}{\textcolor{#733b94}{n}}`,
    r`P_1=\frac{\textcolor{#1d4e89}{1}\cdot \textcolor{#087066}{60}}{\textcolor{#733b94}{2}}`,
    r`=30\ \mathrm W`,
    r`P_{\Sigma}=2\cdot30=60\ \mathrm W`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 10 · סעיף ג׳ · דרישת הספק ליחידת שטח בתרגיל",
    step("עוברים מהספק למ״ר להספק כולל",
      "נתון ואט אחד לכל מטר רבוע בתאורת החירום. כופלים בשטח המסדרון. אין כאן המרה מלוקס.",
      r`p=P_\Sigma/A\Rightarrow P_\Sigma=pA`,
      r`P_\Sigma=1\cdot20\cdot3=60\,W`),
    step("מחלקים בין נורות החירום",
      "בשאלה שתי נורות חירום זהות. בודקים שהסכום חוזר להספק הכולל.",
      r`P_1=P_\Sigma/n=60/2=30\,W`,
      r`2\cdot30=60\,W`));

  add(9, [
    r`C=I t=\frac{\textcolor{#1d4e89}{P}\cdot \textcolor{#087066}{t}}{\textcolor{#733b94}{U}}`,
    r`C=I t=\frac{\textcolor{#1d4e89}{30}\cdot \textcolor{#087066}{3}}{\textcolor{#733b94}{12}}`,
    r`=7.5\ \mathrm{Ah}`,
    r`C_{\rm shared}=2\cdot7.5=15\ \mathrm{Ah}`
  ], "שאלון 90624, קיץ 2024 מועד ב׳, עמ׳ 10 · סעיף ד׳ · הספק בזרם ישר והגדרת קיבולת באמפר־שעה",
    step("מוצאים זרם של נורה אחת",
      "מניחים מתח קבוע של 12 וולט, ניצול מלא וללא הפסדים. מחלקים את הספק נורת החירום במתח הסוללה.",
      r`P=UI\Rightarrow I=P/U=30/12=2.5\,A`),
    step("כופלים בזמן בשעות",
      "הזרם קבוע במשך שלוש שעות. האות C מייצגת כאן קיבולת סוללה באמפר־שעה. בדיקת האנרגיה נותנת אותה תוצאה משני הצדדים.",
      r`C=It=Pt/U=2.5\cdot3=7.5\,\mathrm{Ah}`,
      r`12\cdot7.5=30\cdot3=90\,\mathrm{Wh}`),
    step("מה אם יש סוללה משותפת?",
      "שתי נורות יחד צורכות זרם כפול באותו מתח ולאותו זמן. אלו ערכי מינימום אידאליים לפי נתוני התרגיל.",
      r`C_{\rm shared}=2\cdot7.5=15\,\mathrm{Ah}`));

  return papers;
}
