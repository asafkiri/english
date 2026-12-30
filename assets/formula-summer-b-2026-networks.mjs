// Reviewed derivations, matched by equation within Summer 2026 B questions 1, 3, 7.
export function addSummerB26Networks({add, book, card, step, more}) {
  const r = String.raw;
  const pi = '<svg role="img" aria-label="מודל פאי למופע אחד: כל עכבת הקו בטור בין מתח השידור למתח הקבלה, וחצי הקיבול בין כל קצה לבין האפס." viewBox="0 0 320 155" style="display:block;width:100%;max-width:21rem;margin:.7rem auto" fill="currentColor" text-anchor="middle" font-size="16">' +
    '<path d="M22 40H120M200 40H298M120 29H200V51H120ZM66 40V83M53 83H79M53 91H79M66 91V131M254 40V83M241 83H267M241 91H267M254 91V131M22 131H298" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<circle cx="66" cy="40" r="4"/><circle cx="254" cy="40" r="4"/><text direction="ltr" x="160" y="22">Z = R + jX</text>' +
    '<text direction="ltr" x="24" y="66">Vₛ</text><text direction="ltr" x="297" y="66">Vᵣ</text><text direction="ltr" x="103" y="94">C/2</text><text direction="ltr" x="217" y="94">C/2</text><text direction="ltr" x="160" y="148">N</text></svg>';

  add([
    [1, r`R_l=r_0\cdot l`],
    [1, r`R=r_0\ell=0.234\cdot75=17.55\ \Omega`],
    [1, r`X_l=x_0\cdot l`],
    [1, r`X=x_0\ell=0.4\cdot75=30\ \Omega`],
    [1, r`Z_l=R_l+jX_l`],
    [1, r`Z=17.55+j30\ \Omega`]
  ], card(book + '13 ו־23 · עכבת מוליך ומודל π; נתוני קו משאלה 1',
    step('מציבים את הנתונים ליחידת אורך',
      'שלוש השורות בעמ׳ 13 מתייחסות למוליך אחד. בעמ׳ 23 רואים את מקומו במודל π.',
      r`R_l=r_0\cdot l`,
      r`X_l=x_0\cdot l`,
      r`Z_l=R_l+jX_l`) +
    step('כל קילומטר מוסיף עכבה בטור',
      'הנתונים r₀ ו־x₀ הם התנגדות והיגב השראי של מוליך אחד לקילומטר. באותו זרם מפלי המתח של הקטעים מצטרפים. לכן כופלים כל נתון באורך הקו בקילומטרים.',
      r`R=r_0\ell`,
      r`R=0.234\frac{\Omega}{\mathrm{km}}\cdot75\,\mathrm{km}=17.55\,\Omega`,
      r`X=x_0\ell=0.4\cdot75=30\,\Omega`) +
    step('כותבים את שני הרכיבים יחד',
      'ההתנגדות היא החלק הממשי. היגב השראי נכתב עם j חיובי. אלו פרמטרים למופע אחד, ולכן אין כפל בשלוש. חתך המוליך כבר מגולם בהתנגדות לקילומטר שניתנה.',
      r`\underline Z=R+jX`,
      r`\underline Z=17.55+j30\,\Omega`) +
    step('מציבים את כל העכבה בענף האמצעי',
      'במודל π כל עכבת המוליך נמצאת בין שני קצות הקו. רק הקיבול נחלק בין הקצוות. בהיעדר נתון זליגה, הפתרון משתמש במודל ללא מוליכות זליגה.' + pi)));

  add([
    [1, r`C=\textcolor{#1d4e89}{C_0}\textcolor{#087066}{\ell}=\textcolor{#1d4e89}{0.008}\cdot\textcolor{#087066}{75}=0.6\ \mu F`],
    [1, r`C_h=C/2=0.3\ \mu F`]
  ], card(book + '23 · מודל π לקו הולכה; הקיבול למופע',
    step('מוצאים את הקיבול הכולל',
      'C₀ הוא קיבול המוליך כלפי האפס לכל קילומטר. מכפילים באורך באותה יחידת מרחק. התוצאה נשארת במיקרופאראד.',
      r`C=C_0\ell`,
      r`C=0.008\frac{\mu\mathrm F}{\mathrm{km}}\cdot75\,\mathrm{km}`,
      r`C=0.6\,\mu\mathrm F`) +
    step('מחלקים בין שני קצוות של אותו מופע',
      'במודל π מרוכזים שני חצאים שווים: אחד בשידור ואחד בקבלה. האות h מסמנת חצי. החלוקה בשתיים נובעת ממודל הקו; אין כאן חלוקה בין שלושת המופעים.',
      r`C_h=\frac C2`,
      r`C_h=\frac{0.6}{2}=0.3\,\mu\mathrm F`,
      r`C_h=0.3\cdot10^{-6}\,\mathrm F`)));

  add([
    [1, r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`],
    [1, r`C_h=\frac{C_0\cdot10^{-6}\cdot L}2,\quad\omega=2\pi f`],
    [1, r`\underline I_C=j\omega C_h\underline V,\quad Y_h=\frac{\underline I_C}{\underline V}`],
    [1, r`Y_h=j2\pi fC_h`],
    [1, r`=j2\pi\cdot50\cdot0.3\cdot10^{-6}`],
    [1, r`=j0.000094248\ \mathrm S`],
    [1, r`Z_h=1/Y_h\approx-j10610\ \Omega`]
  ], card(book + '23 · זרם קיבולי וקיבול קו; הגדרת מתירות ועכבה',
    step('מגודל זרם הטעינה לזרם מרוכב',
      'מחליפים את המתח השלוב חלקי שורש שלוש במתח המופע המקומי ואת קיבול הקו במחציתו לכל קצה.',
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
      r`C_h=\frac{C_0\cdot10^{-6}\cdot L}2,\quad\omega=2\pi f`,
      r`\underline I_C=j\omega C_h\underline V,\quad Y_h=\frac{\underline I_C}{\underline V}`) +
    step('מתח משתנה יוצר זרם בקבל',
      'בקבל הקשר בזמן הוא זרם שווה קיבול כפול קצב שינוי המתח. במצב סינוסי הנגזרת שקולה לכפל ב־jω. לכן זרם הקבל מקדים את המתח עליו בתשעים מעלות.',
      r`i_C(t)=C_h\frac{dv(t)}{dt}`,
      r`\underline I_C=j\omega C_h\underline V`,
      r`\omega=2\pi f`) +
    step('מגדירים מקדם שאפשר לכפול במתח',
      'המתירות Y היא זרם חלקי מתח, ביחידות סימנס. מציבים 50 הרץ וקיבול בפאראד. כל חצי קבל יקבל אותו מקדם, אבל המתח המקומי בכל קצה שונה.',
      r`\underline Y_h=\frac{\underline I_C}{\underline V}=j2\pi fC_h`,
      r`\underline Y_h=j2\pi\cdot50\cdot0.3\cdot10^{-6}`,
      r`\underline Y_h\approx j0.00009424778\,\mathrm S`) +
    step('אם רוצים עכבה, הופכים את המתירות',
      'אחד חלקי j שווה מינוס j, כי j בריבוע שווה מינוס אחת. לכן לעכבה קיבולית יש חלק מדומה שלילי.',
      r`\frac1j=-j`,
      r`\underline Z_h=\frac1{\underline Y_h}=-\frac{j}{2\pi fC_h}`,
      r`\underline Z_h\approx-j10610.33\,\Omega`)));

  add([
    [1, r`U_{line}=\sqrt3\cdot U_{ph}`],
    [1, r`|V_R|=\frac{U_R}{\sqrt3}`],
    [1, r`V_R=155000/\sqrt3=89489.29\mathopen{\angle}\underline{\quad 0^\circ\,}\ \mathrm V`]
  ], card(book + '3 · קשר בין מתח שלוב למתח מופע; בחירת הייחוס בשאלה 1',
    step('הקשר במערכת מאוזנת',
      'הנוסחה בעמ׳ 3 קושרת את גדלי המתחים. כשבוחרים ייחוס חדש שומרים על הפרשי הזוויות.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
      step('מפרידים בין שני סוגי מתח',
        '155 קילו־וולט נתונים בין שני מוליכי מופע. מעגל π שצויר מתאר מופע אחד כלפי האפס, ולכן צריך את מתח המופע. במערכת מאוזנת גודל המתח השלוב הוא שורש שלוש פעמים גודל מתח המופע.',
        r`U_R=\sqrt3\,|V_R|`,
        r`|V_R|=\frac{U_R}{\sqrt3}`,
        r`|V_R|=\frac{155000}{\sqrt3}\approx89489.2917\,\mathrm V`) +
      step('בוחרים מתח עומס אופקי',
        'הפתרון בוחר את מתח המופע בקבלה כייחוס בזווית אפס. כל שאר הזוויות בחישוב נמדדות ממנו. זו בחירת ציר שאינה משנה את הגדלים.',
        r`\underline V_R=89489.2917\angle0^\circ\,\mathrm V`)));

  add([
    [1, r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [1, r`\lvert I_R\rvert=\frac{\textcolor{#1d4e89}{S_R}}{\sqrt3\,\textcolor{#087066}{U_R}}=\frac{\textcolor{#1d4e89}{65\cdot10^6}}{\sqrt3\cdot\textcolor{#087066}{155000}}`],
    [1, r`=242.115\ \mathrm A`]
  ], card(book + '20 ו־6 · הספק מדומה תלת־מופעי מאוזן',
    step('בוחרים את השוויון המתאים בעמ׳ 20',
      'ההספק המדומה נתון, ולכן משתמשים בביטוי הימני ישירות.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
      step('מתחילים מההספק של שלושת המופעים',
        'בכל מופע ההספק המדומה בגודל הוא מתח המופע כפול הזרם. שלושת המופעים שווים, ולכן הסכום הוא שלוש פעמים אותה מכפלה.',
        r`S_R=3|V_R||I_R|`,
        r`|V_R|=\frac{U_R}{\sqrt3}`,
        r`S_R=\sqrt3\,U_R|I_R|`) +
      step('מבודדים את הזרם ומציבים',
        'מחלקים את שני האגפים במתח השלוב ובשורש שלוש. ההספק נתון במגה־וולט־אמפר, ולכן ממירים לוולט־אמפר לפני ההצבה.',
        r`|I_R|=\frac{S_R}{\sqrt3\,U_R}`,
        r`|I_R|=\frac{65\cdot10^6}{\sqrt3\cdot155000}`,
        r`|I_R|\approx242.114629\,\mathrm A`)));

  add([
    [1, r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`],
    [1, r`\angle I_R=-\cos^{-1}(0.86)=-30.683^\circ`],
    [1, r`\underline I_R=242.115\angle(-30.683^\circ)\,\mathrm A`],
    [1, r`\underline I_R\approx208.219-j123.550\,\mathrm A`]
  ], card(book + '3 ו־6 · מקדם הספק וזווית זרם; הנחת העומס ההשראתי בפתרון',
    step('זווית שלילית לעומס השראי',
      'הסימן השלילי מתאים לזרם מפגר כשמתח הקבלה הוא הייחוס.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`) +
      step('מקדם ההספק נותן הפרש זוויות',
        'הפעולה cos⁻¹ פירושה קוסינוס הפוך: איזו זווית נותנת קוסינוס 0.86. זו אינה הפעולה אחד חלקי קוסינוס. המחשבון צריך להיות במעלות.',
        r`PF_R=\cos\varphi_R`,
        r`\varphi_R=\arccos(0.86)\approx30.683417^\circ`) +
      step('קובעים את הסימן לפי אופי העומס',
        'השאלון אינו מציין השראתי או קיבולי. בחלק הראשי הפתרון מניח השראתי, ולכן הזרם מאחר למתח המופע שנבחר בזווית אפס. בהנחה קיבולית הזווית תהיה חיובית.',
        r`\angle I_R=0^\circ-\varphi_R`,
        r`\underline I_R=242.114629\angle(-30.683417^\circ)\,\mathrm A`) +
      step('ממירים לרכיבים כדי לחבר זרמים',
        'הרכיב הממשי הוא גודל כפול קוסינוס הזווית; המדומה הוא גודל כפול סינוס. ההנחה ההשראתית נותנת רכיב מדומה שלילי.',
        r`\underline I_R=|I_R|(\cos\varphi_R-j\sin\varphi_R)`,
        r`\underline I_R\approx208.218581-j123.549650\,\mathrm A`)));

  add([
    [1, r`I_{CR}=Y_h V_R`],
    [1, r`=j0.000094248\cdot89489.29=j8.434\ \mathrm A`]
  ], card(book + '23 · זרם הקבל בצד הקבלה של מודל π',
    step('מגודל זרם הטעינה לזרם מרוכב',
      'מחליפים את המתח השלוב חלקי שורש שלוש במתח המופע המקומי ואת קיבול הקו במחציתו לכל קצה.',
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
      r`C_h=\frac{C_0\cdot10^{-6}\cdot L}2,\quad\omega=2\pi f`,
      r`\underline I_C=j\omega C_h\underline V,\quad Y_h=\frac{\underline I_C}{\underline V}`) +
    step('משתמשים במתח שעל הקבל הזה',
      'הקבל הימני מחובר בין המופע בקבלה לאפס. לכן מתחו הוא Vᵣ, ולא המתח השלוב ולא מתח השידור. הכפל במתירות נותן זרם באמפר.',
      r`\underline I_{CR}=\underline Y_h\underline V_R`,
      r`\underline I_{CR}=j(2\pi\cdot50\cdot0.3\cdot10^{-6})\frac{155000}{\sqrt3}`,
      r`\underline I_{CR}\approx j8.434167\,\mathrm A`) +
    step('מבינים את כיוון החץ',
      'מתח הקבלה אופקי וחיובי. הכפל ב־j מסובב אותו בתשעים מעלות נגד כיוון השעון, ולכן זרם הקבל פונה כלפי מעלה בדיאגרמת הזרמים.',
      r`\angle I_{CR}=0^\circ+90^\circ=90^\circ`)));

  add([
    [1, r`I_\ell=\textcolor{#1d4e89}{I_R}+\textcolor{#087066}{I_{CR}}`],
    [1, r`=\textcolor{#1d4e89}{208.219-j123.550}+\textcolor{#087066}{j8.434}`],
    [1, r`\approx208.219-j115.115\ \mathrm A`],
    [1, r`|I_\ell|\approx237.9213\,\mathrm A`]
  ], card(book + '23 · מודל π; חוק הזרמים של קירכהוף בצומת הקבלה',
    step('מסמנים מה נכנס ומה יוצא',
      'הזרם הטורי Iℓ מגיע לצומת הקבלה. שם הוא מתחלק בין העומס לבין הקבל הימני. חוק הזרמים קובע שסכום הזרמים הנכנסים שווה לסכום היוצאים.',
      r`\underline I_\ell-\underline I_R-\underline I_{CR}=0`,
      r`\underline I_\ell=\underline I_R+\underline I_{CR}`) +
    step('מחברים מספרים מרוכבים לפי רכיבים',
      'זרם הקבל מוסיף רכיב מדומה חיובי. הוא מצמצם את הרכיב השלילי של העומס ההשראתי. לכן הזרם בענף הטורי קטן מעט מזרם העומס.',
      r`\underline I_\ell\approx208.218581-j123.549650+j8.434167`,
      r`\underline I_\ell\approx208.218581-j115.115483\,\mathrm A`,
      r`|\underline I_\ell|\approx237.921315\,\mathrm A`)));

  add([
    [1, r`\Delta V=\textcolor{#1d4e89}{Z}\textcolor{#087066}{I_\ell}`],
    [1, r`=\textcolor{#1d4e89}{(17.55+j30)}\textcolor{#087066}{(208.219-j115.115)}`],
    [1, r`=7107.70+j4226.28\ \mathrm V`]
  ], card(book + '6 ו־23 · חוק אוהם בענף הטורי של מודל π',
    step('בוחרים את הזרם שעובר בעכבה',
      'כל התנגדות הקו וההיגב שלו נמצאים בענף הטורי. עובר בהם Iℓ, אחרי הוספת הקבל בצד הקבלה ולפני הוספת הקבל בצד השידור. מפל המתח למופע הוא העכבה כפול הזרם הזה.',
      r`\Delta\underline V=\underline Z\underline I_\ell`,
      r`\Delta\underline V=(R+jX)(a+jb)`) +
    step('פותחים סוגריים ומשתמשים ב־j²',
      'מכפילים כל איבר בכל איבר. המכפלה של שני חלקים מדומים נותנת מינוס, משום ש־j² שווה מינוס אחת. כאן b עצמו שלילי.',
      r`j^2=-1`,
      r`\Delta\underline V=(Ra-Xb)+j(Rb+Xa)`,
      r`\operatorname{Re}(\Delta V)=17.55(208.218581)-30(-115.115483)`,
      r`\operatorname{Im}(\Delta V)=17.55(-115.115483)+30(208.218581)`) +
    step('מקבלים מפל מרוכב בוולט',
      'האיבר האופקי והאיבר האנכי מצטרפים כווקטור. גודלו אינו רק הפרש הגדלים בין מתח השידור למתח הקבלה.',
      r`\Delta\underline V\approx7107.7006+j4226.2807\,\mathrm V`)));

  add([
    [1, r`V_S=V_R+\Delta V`],
    [1, r`=89489.29+7107.70+j4226.28`],
    [1, r`=96596.99+j4226.28\ \mathrm V`],
    [1, r`V_S\approx96689.40\angle2.505^\circ\,\mathrm V`]
  ], card(book + '23 · מודל π; חוק המתחים של קירכהוף בענף הטורי',
      step('חוזרים מהעומס אל המקור',
        'בכיוון הזרם מתקיים מתח שידור פחות המפל שווה למתח קבלה. כשמחפשים את מתח המקור מתוך מתח הקבלה, מעבירים את המפל לאגף השני ומוסיפים אותו.',
        r`\underline V_S-\Delta\underline V=\underline V_R`,
        r`\underline V_S=\underline V_R+\Delta\underline V`) +
      step('מחברים ממשי לממשי ומדומה למדומה',
        'מתח הקבלה נבחר ממשי. החלק המדומה במתח השידור מגיע ממפל הקו.',
        r`\underline V_S\approx89489.2917+7107.7006+j4226.2807`,
        r`\underline V_S\approx96596.9923+j4226.2807\,\mathrm V`,
        r`\underline V_S\approx96689.4016\angle2.505189^\circ\,\mathrm V`)));

  add([
    [1, r`U_S=\sqrt3\cdot96689.40=167471\ \mathrm V`]
  ], card(book + '3 · גודל מתח שלוב במערכת מאוזנת; מעבר מתוצאת מודל המופע',
    step('הקשר במערכת מאוזנת',
      'הנוסחה בעמ׳ 3 קושרת את גדלי המתחים. כשבוחרים ייחוס חדש שומרים על הפרשי הזוויות.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
      step('מוצאים תחילה את גודל מתח המופע',
        'המספר המרוכב Vₛ הוא מתח מופע. אורכו הוא שורש סכום ריבועי שני רכיביו.',
        r`|V_S|=\sqrt{(\operatorname{Re}V_S)^2+(\operatorname{Im}V_S)^2}`,
        r`|V_S|\approx96689.4016\,\mathrm V`) +
      step('עוברים לגודל שהשאלה מבקשת',
        'גודל המתח בין המופעים גדול בשורש שלוש. כאן מחשבים גודל בלבד. במערכת בסדר מופעים חיובי, הפאזור של מתח L1–L2 מקדים את מתח L1–N בשלושים מעלות; אין להוסיף שלושים לזוויות ההספק בין מתח המופע לזרם.',
        r`U_S=\sqrt3\,|V_S|`,
        r`U_S\approx167470.9561\,\mathrm V`,
        r`U_S\approx167.47\,\mathrm{kV}`)));

  add([
    [1, r`I_{CS}=Y_h V_S`],
    [1, r`=j0.000094248(96596.99+j4226.28)`],
    [1, r`=-0.398+j9.104\ \mathrm A`],
    [1, r`I_{CS}\approx9.113\angle92.505^\circ\,\mathrm A`]
  ], card(book + '23 · זרם הקבל בצד השידור של מודל π',
    step('מגודל זרם הטעינה לזרם מרוכב',
      'מחליפים את המתח השלוב חלקי שורש שלוש במתח המופע המקומי ואת קיבול הקו במחציתו לכל קצה.',
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
      r`C_h=\frac{C_0\cdot10^{-6}\cdot L}2,\quad\omega=2\pi f`,
      r`\underline I_C=j\omega C_h\underline V,\quad Y_h=\frac{\underline I_C}{\underline V}`) +
    step('קבל זה מקבל את מתח השידור',
      'ערך הקיבול זהה לחצי שבקבלה, אך מתחו Vₛ שונה בגודל ובזווית. צריך להציב את מתח המופע המרוכב כולו.',
      r`\underline I_{CS}=\underline Y_h\underline V_S`,
      r`\underline I_{CS}=jB_h(a+jb)`,
      r`\underline I_{CS}=-B_hb+jB_ha`) +
    step('הכפל ב־j יוצר גם חלק ממשי שלילי',
      'החלק המדומה החיובי במתח מוכפל פעם נוספת ב־j, ולכן תורם מינוס לחלק הממשי של הזרם. הזרם מקדים בתשעים מעלות את מתח הקבל עצמו.',
      r`\underline I_{CS}\approx-0.398318+j9.104052\,\mathrm A`,
      r`\angle I_{CS}=\angle V_S+90^\circ`,
      r`\angle I_{CS}\approx92.505189^\circ`)));

  add([
    [1, r`I_S=\textcolor{#1d4e89}{I_\ell}+\textcolor{#087066}{I_{CS}}`],
    [1, r`=\textcolor{#1d4e89}{(208.219-j115.115)}`],
    [1, r`\quad+\textcolor{#087066}{(-0.398+j9.104)}`],
    [1, r`\approx207.820-j106.011\ \mathrm A`],
    [1, r`I_S\approx233.2974\angle(-27.027^\circ)\,\mathrm A`]
  ], card(book + '23 · מודל π; חוק הזרמים של קירכהוף בצומת השידור',
      step('זרם המקור מתפצל לפני העכבה הטורית',
        'בצומת השידור חלק מהזרם זורם לקבל השמאלי והשאר ממשיך לאורך הקו. לכן זרם המקור הוא סכום שני זרמי הענפים.',
        r`\underline I_S-\underline I_\ell-\underline I_{CS}=0`,
        r`\underline I_S=\underline I_\ell+\underline I_{CS}`) +
      step('מסכמים ואז ממירים לגודל ולזווית',
        'שומרים את מלוא הדיוק של החישובים הקודמים. התוספת הקיבולית מקטינה עוד את החלק המדומה השלילי.',
        r`\underline I_S\approx(208.218581-j115.115483)`,
        r`\qquad+(-0.398318+j9.104052)`,
        r`\underline I_S\approx207.820263-j106.011431\,\mathrm A`,
        r`\underline I_S\approx233.297418\angle(-27.026635^\circ)\,\mathrm A`)));

  add([
    [1, r`S=U\cdot I^*`],
    [1, r`\varphi_S=\angle V_S-\angle I_S`],
    [1, r`PF_S=\cos(\angle V_S-\angle I_S)`],
    [1, r`=\cos[2.505^\circ-(-27.027^\circ)]=0.8701`]
  ], card(book + '3–4 ו־6 · מקדם הספק הוא קוסינוס הפרש הזוויות באותו קצה',
    step('הזווית של מכפלת המתח בזרם הצמוד',
      'הצמדה הופכת את סימן זווית הזרם. לכן מחסרים את זווית הזרם מזווית המתח.',
      r`S=U\cdot I^*`) +
    step('משווים את הזרם למתח המקומי שלו',
      'הזרם והמתח נמדדו ביחס למתח הקבלה, אבל מקדם ההספק בשידור נקבע מההפרש ביניהם בשידור. אין להציב רק את זווית זרם המקור.',
      r`\varphi_S=\angle V_S-\angle I_S`,
      r`\varphi_S\approx2.505189^\circ-(-27.026635^\circ)`,
      r`\varphi_S\approx29.531824^\circ`) +
    step('מוצאים את המקדם ואת אופי העומס',
      'הזרם נמצא בזווית נמוכה מזווית מתח השידור, ולכן הוא מאחר לו. המקדם מתקבל מן הקוסינוס והאופי נשאר השראתי.',
      r`PF_S=\cos\varphi_S`,
      r`PF_S\approx0.870082`)));

  add([
    [1, r`|I_S|=\frac{S_S}{\sqrt3\cdot U_S}`],
    [1, r`\sqrt3\cdot U_S\cdot|I_S|=S_S`],
    [1, r`S_S=\sqrt3\,U_S I_S`],
    [1, r`=\sqrt3\cdot167.471\cdot233.297/1000`],
    [1, r`=67.672\ \mathrm{MVA}`]
  ], card(book + '20, 4 ו־6 · גודל ההספק המדומה והספק מרוכב תלת־מופעי',
    step('מבודדים את ההספק המדומה בעמ׳ 20',
      'משתמשים באגף הימני עם נתוני המקור וכופלים בשורש שלוש ובגודל המתח השלוב.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`|I_S|=\frac{S_S}{\sqrt3\cdot U_S}`,
      r`\sqrt3\cdot U_S\cdot|I_S|=S_S`) +
    step('כאן משתמשים בגדלים חיוביים',
      'בסימון Sₛ בשורה הראשית הכוונה לגודל ההספק המדומה. גם Uₛ ו־Iₛ באותה שורה הם גדלים. שלוש פעמים מתח מופע כפול זרם שקול לשורש שלוש פעמים מתח שלוב כפול זרם.',
      r`S_S=3|V_S||I_S|`,
      r`S_S=\sqrt3\,U_S|I_S|`) +
    step('שומרים על קילו ומגה',
      'קילו־וולט כפול אמפר נותן קילו־וולט־אמפר. מחלקים באלף כדי לקבל מגה־וולט־אמפר. בהצבה משתמשים בערכים המלאים.',
      r`S_S=\frac{\sqrt3\cdot167.470956\cdot233.297418}{1000}`,
      r`S_S\approx67.672163\,\mathrm{MVA}`) +
    step('אם רוצים גם P ו־Q, משתמשים בצמוד',
      'בהספק מרוכב כופלים את מתח המופע בזרם הצמוד. ההצמדה הופכת את סימן החלק המדומה של הזרם, ולכן בחישוב הזווית מתקבל הפרש זוויות המתח והזרם. כאן יש שלושה מופעים.',
      r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`,
      r`\underline S_S=3\underline V_S\underline I_S^*`,
      r`(a+jb)^*=a-jb`,
      r`\underline S_S\approx58.880335+j33.356077\,\mathrm{MVA}`,
      r`|\underline S_S|\approx67.672163\,\mathrm{MVA}`)));

  add([
    [1, r`\eta_S=100\frac{\textcolor{#1d4e89}{S_R}}{\textcolor{#087066}{S_S}}=100\frac{\textcolor{#1d4e89}{65}}{\textcolor{#087066}{67.672}}=96.05\%`]
  ], card('הגדרת יחס הספקים מדומים שנדרש בשאלה 1, סעיף ד׳ · צילום השאלון, עמ׳ 2',
      step('קוראים איזה יחס השאלון מבקש',
        'בסעיף ד׳ מצוין לחשב באחוזים מההספק המדומה. לכן מחלקים את גודל ההספק המתקבל בעומס בגודל ההספק הנשלח מהמקור. שני הערכים צריכים להיות באותה יחידה.',
        r`\eta_S=\frac{S_R}{S_S}\cdot100`) +
      step('מציבים את התוצאות לפני העיגול',
        'העומס מקבל 65 מגה־וולט־אמפר. זהו יחס של גדלי S; הנצילות לפי ההספק הפעיל מחושבת בנפרד בבדיקת ההיגיון.',
        r`\eta_S=\frac{65}{67.6721633263}\cdot100`,
        r`\eta_S\approx96.051311\%\approx96.05\%`)));

  add([
    [1, r`\frac{P_R}{\cos\varphi_R}=S_R,\quad P_R=S_R\cos\varphi_R`],
    [1, r`P_R=65\cdot0.86=55.90\ \mathrm{MW}`]
  ], card(book + '20 · הקשר בין הספק פעיל להספק מדומה',
    step('משווים את שני השברים',
      'מצמצמים את שורש שלוש ואת המתח המשותפים לשני המכנים.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`\frac{P_R}{\cos\varphi_R}=S_R,\quad P_R=S_R\cos\varphi_R`) +
      step('מפרידים את הרכיב הפעיל',
        'מקדם ההספק הוא היחס בין הפעיל למדומה. כופלים את שני האגפים בהספק המדומה כדי לבודד את ההספק הפעיל.',
        r`\cos\varphi_R=\frac{P_R}{S_R}\quad\Longrightarrow\quad P_R=S_R\cos\varphi_R`) +
      step('מציבים את ההספק בקצה המקבל',
        'ההספק נתון במגה־וולט־אמפר, ולכן התוצאה הפעילה במגה־ואט. מאחר שמקדם ההספק קטן מאחת, הפעיל קטן מהמדומה.',
        r`P_R=65\cdot0.86=55.90\,\mathrm{MW}`)));

  add([
    [1, r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`],
    [1, r`\Delta P_L=3\cdot|I_\ell|^2\cdot R`],
    [1, r`\Delta P=\frac{3\cdot237.9213^2\cdot17.55}{10^6}\approx2.98\ \mathrm{MW}`]
  ], card(book + '9 · הפסדי הספק פעיל במוליך תלת־מופעי; מודל π בעמ׳ 23',
    step('הנוסחה לרשת תלת־מופעית',
      'מציבים את גודל הזרם העובר בפועל דרך כל התנגדות.',
      r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
      step('חימום נוצר בהתנגדות הטורית',
        'במופע אחד הפסד החימום הוא ריבוע גודל הזרם שעובר בנגד כפול התנגדותו. כאן זה זרם הקו הטורי Iℓ. הקבלים האידיאליים אינם צורכים הספק פעיל.',
        r`\Delta P_{\mathrm{phase}}=|I_\ell|^2R`,
        r`\Delta P=3|I_\ell|^2R`) +
      step('מציבים את גודל הזרם, לא את ריבוע הפאזור',
        'אם הזרם כתוב כרכיבים, ריבוע הגודל הוא סכום ריבועי הרכיבים. כפל בזרם הצמוד נותן אותה תוצאה ממשית.',
        r`|I_\ell|^2=I_\ell I_\ell^*=a^2+b^2`,
        r`\Delta P\approx3\cdot237.9213146745^2\cdot17.55`,
        r`\Delta P\approx2980334.96\,\mathrm W`,
        r`\Delta P\approx2.980335\,\mathrm{MW}`)));

  add([
    [1, r`P_S=55.90+2.98=58.88\ \mathrm{MW}`],
    [1, r`\eta_P=100\cdot55.90/58.88=94.94\%`]
  ], card(book + '9 · הפסדי קו; מאזן ההספק הפעיל והגדרת נצילות',
    step('המקור מספק את העומס וגם את החימום',
      'במודל ללא זליגה, ההפרש בין ההספק הפעיל בשידור לזה שבקבלה הוא הפסד החימום בשלושת המוליכים.',
      r`P_S=P_R+\Delta P`,
      r`P_S\approx55.90+2.980334962`,
      r`P_S\approx58.880334962\,\mathrm{MW}`) +
    step('מחשבים יחס פעיל בנפרד',
      'הנצילות לפי אנרגיה פעילה היא ההספק הפעיל שמגיע לעומס חלקי הפעיל שהמקור מספק. מקדם ההספק שונה בשני קצות הקו, ולכן יחס זה שונה מיחס S שהתבקש בשאלה.',
      r`\eta_P=100\frac{P_R}{P_S}`,
      r`\eta_P\approx100\frac{55.90}{58.880334962}`,
      r`\eta_P\approx94.938319\%\approx94.94\%`)));

  add([
    [1, r`I_R=208.219+j123.550\ \mathrm A`],
    [1, r`I_\ell=208.219+j131.984\ \mathrm A`],
    [1, r`V_S=89184.01+j8562.87\ \mathrm V`],
    [1, r`I_S=207.412+j140.389\ \mathrm A`]
  ], card(book + '3–4 ו־23 · אותם חוקי זרמים ומתחים בהנחת עומס קיבולי',
    step('משנים את הנחת זווית העומס בלבד',
      'כיוון מקדם ההספק אינו נתון בשאלון. בחלופה הזאת הזרם מקדים את מתח הקבלה, ולכן החלק המדומה של זרם העומס חיובי. מתח הקבלה ופרמטרי הקו אינם משתנים.',
      r`\underline I_R=|I_R|(\cos\varphi_R+j\sin\varphi_R)`,
      r`\underline I_R\approx208.218581+j123.549650\,\mathrm A`) +
    step('מוסיפים את הקבל בקבלה ועוברים דרך הקו',
      'זרם הקבל בקבלה נשאר j8.434167 אמפר. גם העומס וגם הקבל תורמים כעת רכיב מדומה חיובי.',
      r`\underline I_\ell=\underline I_R+\underline Y_h\underline V_R`,
      r`\underline I_\ell\approx208.218581+j131.983818\,\mathrm A`,
      r`\underline V_S=\underline V_R+\underline Z\underline I_\ell`,
      r`\underline V_S\approx89184.0133+j8562.8734\,\mathrm V`) +
    step('מחשבים מחדש גם את הקבל בשידור',
      'המתח בצד השידור השתנה, ולכן גם זרם הקבל שם משתנה. מוסיפים אותו לזרם הטורי.',
      r`\underline I_{CS}=\underline Y_h\underline V_S`,
      r`\underline I_{CS}\approx-0.807032+j8.405395\,\mathrm A`,
      r`\underline I_S=\underline I_\ell+\underline I_{CS}`,
      r`\underline I_S\approx207.411549+j140.389213\,\mathrm A`)));

  add([
    [1, r`U_S=155.18\ \mathrm{kV},\quad\lvert I_S\rvert=250.46\ \mathrm A`],
    [1, r`PF_S=\cos(5.484^\circ-34.093^\circ)=0.878`],
    [1, r`\eta_S=100\cdot65/67.318=96.56\%`]
  ], card(book + '3–4 ו־6 · גדלים והספקים בחלופה הקיבולית; הגדרת היחס בסעיף ד׳',
    step('ממירים את התוצאות המרוכבות',
      'מחשבים גודל וזווית לכל פאזור בנפרד. את גודל מתח המופע כופלים בשורש שלוש כדי לקבל מתח שלוב.',
      r`U_S=\sqrt3\,|\underline V_S|\approx155.181613\,\mathrm{kV}`,
      r`|\underline I_S|\approx250.456946\,\mathrm A`,
      r`\angle V_S\approx5.484360^\circ`,
      r`\angle I_S\approx34.092619^\circ`) +
    step('משווים זוויות באותו קצה',
      'זווית הזרם גדולה מזווית המתח ולכן הזרם מקדים: מקדם ההספק קיבולי. הקוסינוס עצמו חיובי, ולכן המילה קיבולי חיונית לתיאור הכיוון.',
      r`\varphi_S=\angle V_S-\angle I_S\approx-28.608260^\circ`,
      r`PF_S=\cos\varphi_S\approx0.877914`) +
    step('מחשבים את יחס גדלי ההספקים',
      'כופלים מתח שלוב בזרם ובשורש שלוש, ואז מחלקים את ההספק בקבלה בתוצאה. שני ההספקים מוצבים במגה־וולט־אמפר.',
      r`S_S=\sqrt3\,U_S|I_S|\approx67.318429\,\mathrm{MVA}`,
      r`\eta_S=100\frac{65}{67.318428676}`,
      r`\eta_S\approx96.556027\%\approx96.56\%`)));

  // Ring network, question 3. Match each step to the exact TeX used by the shared solution.
  function ring(lines, source, explanation) {
    add(lines.map(tex => [3, tex]), card(book + source, explanation));
  }

  ring([
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`P_B=40\cdot1000=40000\,\mathrm W`,
    r`I_B=\frac{40000}{\sqrt3\cdot400\cdot0.85}\approx67.923561\,\mathrm A`
  ], '20 · זרם מעומס פעיל בטבעת',
    step('מזהים את הנתון',
      'ההספק הפעיל של שלושת המופעים נתון בקילוואט. כפל באלף נותן את מספר הוואטים.',
      r`P_B=40\cdot1000=40000\,\mathrm W`) +
    step('משתמשים בקשר בין ההספק לזרם',
      'בפרק 7 משתמשים בערכים מרביים. כאן מציבים את עומס B הנתון. מחלקים בשורש שלוש, במתח השלוב ובקוסינוס הזווית, כולם יחד במכנה.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`I_B=\frac{40000}{\sqrt3\cdot400\cdot0.85}\approx67.923561\,\mathrm A`));

  ring([
    r`I_C=100\,\mathrm A`,
    r`S_D=30\cdot1000=30000\,\mathrm{VA}`,
    r`I_D=\frac{30000}{\sqrt3\cdot400}\approx43.301270\,\mathrm A`,
    r`I_B+I_C+I_D\approx211.224831\,\mathrm A`
  ], '20 · זרם מהספק מדומה וסכום העומסים',
    step('מבחינים בין היחידות',
      'ב־C הזרם כבר נתון באמפר. ב־D ממירים קילו־וולט־אמפר לוולט־אמפר ומשתמשים בחלק הימני של הנוסחה. ההספק המדומה כבר כולל את השפעת הזווית.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`I_C=100\,\mathrm A`,
      r`S_D=30\cdot1000=30000\,\mathrm{VA}`) +
    step('מחברים זרמים באותה זווית',
      'לעומסים אותו מקדם הספק השראי. בקירוב מתח אחיד מתקבלים זרמים בעלי אותה זווית ולכן אפשר לסכום את הגדלים. זו גם בדיקה לזרמים היוצאים מהמקור.',
      r`I_D=\frac{30000}{\sqrt3\cdot400}\approx43.301270\,\mathrm A`,
      r`I_B+I_C+I_D\approx211.224831\,\mathrm A`));

  ring([
    r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\+\overline I_B\cdot(l_{BC}+l_{CU2})\\+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
    r`U_1=U_2\quad\Rightarrow\quad I_0=0\,\mathrm A`,
    r`L=85+50+35+85=255\,\mathrm m`
  ], '8 · הזנה דו־צדדית בטבעת',
    step('פותחים את הטבעת במקור',
      'שני הקצוות הם אותה נקודה A באותו מתח ובאותה זווית. הזרם המשלים מתאפס, ואילו העומסים עדיין צורכים זרם.',
      r`U_1=U_2\quad\Rightarrow\quad I_0=0\,\mathrm A`) +
    step('קוראים את האורכים מהקצה הנגדי',
      'לכל צרכן במונה משקל לפי המרחק שנותר ממנו לקצה הימני. המכנה מכיל את ארבעת הקטעים. הסימונים A, B, C בנוסחאון מתאימים ל־B, C, D בשאלה.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\+\overline I_B\cdot(l_{BC}+l_{CU2})\\+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
      r`L=85+50+35+85=255\,\mathrm m`));

  ring([
    r`I_{AB}=\frac{\begin{gathered}I_B(50+35+85)\\+I_C(35+85)+I_D\cdot85\end{gathered}}{85+50+35+85}\pm0`,
    r`I_{AB}\approx\frac{\begin{gathered}67.923561\cdot170\\+100\cdot120+43.301270\cdot85\end{gathered}}{255}`,
    r`I_{AB}\approx\frac{27227.61335}{255}\approx106.774954\,\mathrm A`
  ], '8 · זרם הקטע הראשון בטבעת',
    step('משתמשים באורכים הנגדיים',
      'בגלל העכבה האחידה למטר היחס בין עכבות שווה ליחס בין אורכים. לצרכנים לפי הסדר נותרים 170, 120 ו־85 מטר. הזרם המשלים אפס.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\+\overline I_B\cdot(l_{BC}+l_{CU2})\\+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
      r`I_{AB}=\frac{\begin{gathered}I_B(50+35+85)\\+I_C(35+85)+I_D\cdot85\end{gathered}}{85+50+35+85}\pm0`) +
    step('מחלקים את הסכום בהיקף',
      'במונה אמפר כפול מטר ובמכנה מטר. מחשבים את המונה לפי זרמי הצרכנים לפני עיגול.',
      r`I_{AB}\approx\frac{\begin{gathered}67.923561\cdot170\\+100\cdot120+43.301270\cdot85\end{gathered}}{255}`,
      r`I_{AB}\approx\frac{27227.61335}{255}\approx106.774954\,\mathrm A`));

  ring([
    r`I_{BC}=I_{AB}-I_B`,
    r`\approx106.774954-67.923561`,
    r`\approx38.851393\,\mathrm A`
  ], '8 · חלוקה בטבעת וחוק הזרמים בצומת B',
    step('מפרידים בין הקו לצרכן',
      'ב־B חלק מהזרם נכנס לצרכן והיתרה ממשיכה אל C.',
      r`I_{AB}=I_B+I_{BC}`) +
    step('מבודדים את הזרם היוצא',
      'מחסרים את צריכת B משני האגפים. התוצאה חיובית והזרם עובר מ־B ל־C.',
      r`I_{BC}=I_{AB}-I_B`,
      r`\approx106.774954-67.923561`,
      r`\approx38.851393\,\mathrm A`));

  ring([
    r`I_{DC}=I_C-I_{BC}`,
    r`\approx100-38.851393\approx61.148607\,\mathrm A`,
    r`I_{AD}=I_D+I_{DC}`,
    r`\approx43.301270+61.148607`,
    r`\approx104.449877\,\mathrm A`,
    r`I_{AB}+I_{AD}\approx211.224831\,\mathrm A`
  ], '8 · מאזן הזרמים בצמתים C, D ובמקור',
    step('משלימים את צריכת C',
      'ל־C מגיעים זרמים משני צדדי הטבעת. כדי לגלות כמה דרוש מ־D מחסרים ממאה אמפר את מה שמגיע מ־B.',
      r`I_{DC}=I_C-I_{BC}`,
      r`\approx100-38.851393\approx61.148607\,\mathrm A`) +
    step('מוסיפים את צריכת D',
      'הזרם בכניסה ל־D מזין גם את הצרכן המקומי וגם חלק מהצרכן ב־C. בסוף משווים את שני הזרמים שיוצאים מ־A לסכום שלושת הצרכנים.',
      r`I_{AD}=I_D+I_{DC}`,
      r`\approx43.301270+61.148607`,
      r`\approx104.449877\,\mathrm A`,
      r`I_{AB}+I_{AD}\approx211.224831\,\mathrm A`));

  ring([
    r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
    r`X_\Sigma=X_0\cdot\sum l_i`,
    r`Z_\Sigma=R_\Sigma+jX_\Sigma`,
    r`Z_l=R_l+jX_l`,
    r`R_l=r_0\cdot l,\quad X_l=x_0\cdot l`,
    r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`
  ], '8 ו־13 · התנגדות, היגב ועכבה',
    step('קוראים את הנוסחה לפי יחידות הנתונים',
      'בסכום של קטע יחיד מופיע אורך אחד. מוליכות הנחושת שניתנה היא 58, לכן מציבים את ההופכי שלה בהתנגדות עם אורך במטרים.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`Z_\Sigma=R_\Sigma+jX_\Sigma`,
      r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('ממירים לקילומטרים לפי הצורך',
      'בעמוד 13 שני המקדמים הם ליחידת אורך. כאשר נתון היגב לקילומטר, מחלקים את האורך במטרים באלף לפני הכפל.',
      r`Z_l=R_l+jX_l`,
      r`R_l=r_0\cdot l,\quad X_l=x_0\cdot l`,
      r`X_{AB}=0.3\cdot\frac{85}{1000}=0.0255\,\Omega`));

  ring([
    r`R_{AB}=\frac{1}{58}\cdot\frac{85}{35}\approx0.04187192\,\Omega`,
    r`X_{AB}=0.3\cdot\frac{85}{1000}=0.0255\,\Omega`,
    r`R_{AD}=R_{AB},\quad X_{AD}=X_{AB}`
  ], '8 ו־13 · רכיבי הקו עבור AB ו־AD',
    step('בוחרים אורך וחתך',
      'בכל הצבה בוחרים קטע אחד. שטח החתך הוא 35 ממ״ר. באורך במטרים מחשבים את ההתנגדות לפי ההתנגדות הסגולית של הנחושת.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('מציבים את המידות',
      'ל־AB ול־AD אותו אורך ולכן גם אותן תוצאות. ההיגב הנתון הוא 0.3 אוהם לקילומטר. כופלים באורך במטרים חלקי אלף.',
      r`R_{AB}=\frac{1}{58}\cdot\frac{85}{35}\approx0.04187192\,\Omega`,
      r`X_{AB}=0.3\cdot\frac{85}{1000}=0.0255\,\Omega`,
      r`R_{AD}=R_{AB},\quad X_{AD}=X_{AB}`));

  ring([
    r`R_{BC}=\frac{1}{58}\cdot\frac{50}{35}\approx0.02463054\,\Omega`,
    r`X_{BC}=0.3\cdot\frac{50}{1000}=0.015\,\Omega`
  ], '8 ו־13 · רכיבי הקו עבור BC',
    step('בוחרים אורך וחתך',
      'בכל הצבה בוחרים קטע אחד. שטח החתך הוא 35 ממ״ר. באורך במטרים מחשבים את ההתנגדות לפי ההתנגדות הסגולית של הנחושת.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('מציבים את המידות',
      'ל־AB ול־AD אותו אורך ולכן גם אותן תוצאות. ההיגב הנתון הוא 0.3 אוהם לקילומטר. כופלים באורך במטרים חלקי אלף.',
      r`R_{BC}=\frac{1}{58}\cdot\frac{50}{35}\approx0.02463054\,\Omega`,
      r`X_{BC}=0.3\cdot\frac{50}{1000}=0.015\,\Omega`));

  ring([
    r`R_{DC}=\frac{1}{58}\cdot\frac{35}{35}\approx0.01724138\,\Omega`,
    r`X_{DC}=0.3\cdot\frac{35}{1000}=0.0105\,\Omega`
  ], '8 ו־13 · רכיבי הקו עבור DC',
    step('בוחרים אורך וחתך',
      'בכל הצבה בוחרים קטע אחד. שטח החתך הוא 35 ממ״ר. באורך במטרים מחשבים את ההתנגדות לפי ההתנגדות הסגולית של הנחושת.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('מציבים את המידות',
      'ל־AB ול־AD אותו אורך ולכן גם אותן תוצאות. ההיגב הנתון הוא 0.3 אוהם לקילומטר. כופלים באורך במטרים חלקי אלף.',
      r`R_{DC}=\frac{1}{58}\cdot\frac{35}{35}\approx0.01724138\,\Omega`,
      r`X_{DC}=0.3\cdot\frac{35}{1000}=0.0105\,\Omega`));

  ring([
    r`R_{AB}=\frac{1}{58}\cdot\frac{85}{50}\approx0.02931034\,\Omega`,
    r`R_{AD}=R_{AB}`,
    r`R_{BC}=\frac{1}{58}\cdot\frac{50}{50}\approx0.01724138\,\Omega`,
    r`R_{DC}=\frac{1}{58}\cdot\frac{35}{50}\approx0.01206897\,\Omega`
  ], '8 ו־13 · רכיבי הקו עבור כל הטבעת',
    step('בוחרים אורך וחתך',
      'בכל הצבה בוחרים קטע אחד. שטח החתך הוא 50 ממ״ר. באורך במטרים מחשבים את ההתנגדות לפי ההתנגדות הסגולית של הנחושת.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('מציבים את המידות',
      'ל־AB ול־AD אותו אורך ולכן גם אותן תוצאות. כאן ההיגב ליחידת אורך נשאר לפי הנחת התרגיל, ולכן מחשבים מחדש רק את ההתנגדויות.',
      r`R_{AB}=\frac{1}{58}\cdot\frac{85}{50}\approx0.02931034\,\Omega`,
      r`R_{AD}=R_{AB}`,
      r`R_{BC}=\frac{1}{58}\cdot\frac{50}{50}\approx0.01724138\,\Omega`,
      r`R_{DC}=\frac{1}{58}\cdot\frac{35}{50}\approx0.01206897\,\Omega`));

  ring([
    r`R_{AC}=\frac{1}{58}\cdot\frac{65}{35}\approx0.03201970\,\Omega`,
    r`X_{AC}=0.3\cdot\frac{65}{1000}=0.0195\,\Omega`
  ], '8 ו־13 · רכיבי הקו עבור AC',
    step('בוחרים אורך וחתך',
      'בכל הצבה בוחרים קטע אחד. שטח החתך הוא 35 ממ״ר. באורך במטרים מחשבים את ההתנגדות לפי ההתנגדות הסגולית של הנחושת.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`\rho=\frac1\gamma=\frac1{58}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('מציבים את המידות',
      'ל־AB ול־AD אותו אורך ולכן גם אותן תוצאות. ההיגב הנתון הוא 0.3 אוהם לקילומטר. כופלים באורך במטרים חלקי אלף.',
      r`R_{AC}=\frac{1}{58}\cdot\frac{65}{35}\approx0.03201970\,\Omega`,
      r`X_{AC}=0.3\cdot\frac{65}{1000}=0.0195\,\Omega`));

  ring([
    r`\sin^2\varphi+\cos^2\varphi=1`,
    r`\sin\varphi=\sqrt{1-0.85^2}\approx0.52678269`
  ], '6 · זהות טריגונומטרית להצבה בקנאפ',
    step('מבודדים את ריבוע הסינוס',
      'מחסרים את ריבוע הקוסינוס משני האגפים של הזהות הטריגונומטרית.',
      r`\sin^2\varphi+\cos^2\varphi=1`,
      r`\sin^2\varphi=1-\cos^2\varphi`) +
    step('בוחרים את השורש החיובי',
      'מדובר בזווית פיגור של עומס השראי. שומרים את הערך המלא במחשבון לכל ההצבות.',
      r`\sin\varphi=\sqrt{1-0.85^2}\approx0.52678269`));

  ring([
    r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`
  ], '6 · סעיף 2.1, נוסחת קנאפ התלת־מופעית',
    step('בוחרים את השורה התלת־מופעית',
      'מחשבים את המפל בין מופעים. מציבים את זרם הקטע, את ההתנגדות וההיגב של מוליך מופע אחד לכל אורך הקטע ואת הזווית המשותפת.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('בודקים את היחידות',
      'ביטויי הקוסינוס והסינוס חסרי יחידות. כל מכפלה בסוגריים נמדדת באוהם. הכפל בזרם ייתן וולט. האורך כבר נלקח בחשבון ברכיבי הקו.',
      r`R_{AB}=\frac{1}{58}\cdot\frac{85}{35}\approx0.04187192\,\Omega`,
      r`X_{AB}=0.3\cdot\frac{85}{1000}=0.0255\,\Omega`,
      r`\sin\varphi=\sqrt{1-0.85^2}\approx0.52678269`));

  ring([
    r`\begin{aligned}\Delta U_{AB}&\approx\sqrt3\cdot106.774954\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{AB}\approx9.066498\,\mathrm V`
  ], '6 · קנאפ בקטע AB בטבעת המקורית',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 35 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{AB}&\approx\sqrt3\cdot106.774954\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{AB}\approx9.066498\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{BC}&\approx\sqrt3\cdot38.851393\\&\cdot\big(0.02463054\cdot0.85\\&\quad+0.015\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{BC}\approx1.940563\,\mathrm V`
  ], '6 · קנאפ בקטע BC בטבעת המקורית',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 35 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{BC}&\approx\sqrt3\cdot38.851393\\&\cdot\big(0.02463054\cdot0.85\\&\quad+0.015\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{BC}\approx1.940563\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{AD}&\approx\sqrt3\cdot104.449877\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{AD}\approx8.869071\,\mathrm V`
  ], '6 · קנאפ בקטע AD בטבעת המקורית',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 35 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{AD}&\approx\sqrt3\cdot104.449877\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{AD}\approx8.869071\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{DC}&\approx\sqrt3\cdot61.148607\\&\cdot\big(0.01724138\cdot0.85\\&\quad+0.0105\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{DC}\approx2.137991\,\mathrm V`
  ], '6 · קנאפ בקטע DC בטבעת המקורית',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 35 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{DC}&\approx\sqrt3\cdot61.148607\\&\cdot\big(0.01724138\cdot0.85\\&\quad+0.0105\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{DC}\approx2.137991\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{AB}&\approx\sqrt3\cdot106.774954\\&\cdot\big(0.02931034\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{AB}\approx7.091835\,\mathrm V`
  ], '6 · קנאפ בקטע AB בהגדלת שטח החתך',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 50 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{AB}&\approx\sqrt3\cdot106.774954\\&\cdot\big(0.02931034\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{AB}\approx7.091835\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{BC}&\approx\sqrt3\cdot38.851393\\&\cdot\big(0.01724138\cdot0.85\\&\quad+0.015\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{BC}\approx1.517913\,\mathrm V`
  ], '6 · קנאפ בקטע BC בהגדלת שטח החתך',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 50 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{BC}&\approx\sqrt3\cdot38.851393\\&\cdot\big(0.01724138\cdot0.85\\&\quad+0.015\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{BC}\approx1.517913\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{AD}&\approx\sqrt3\cdot104.449877\\&\cdot\big(0.02931034\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{AD}\approx6.937406\,\mathrm V`
  ], '6 · קנאפ בקטע AD בהגדלת שטח החתך',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 50 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{AD}&\approx\sqrt3\cdot104.449877\\&\cdot\big(0.02931034\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{AD}\approx6.937406\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{DC}&\approx\sqrt3\cdot61.148607\\&\cdot\big(0.01206897\cdot0.85\\&\quad+0.0105\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{DC}\approx1.672341\,\mathrm V`
  ], '6 · קנאפ בקטע DC בהגדלת שטח החתך',
    step('מזהים את זרם הקטע',
      'זרם הקטע נקבע ממאזן הצמתים. בחתך 50 ממ״ר משתמשים בהתנגדות המתאימה לחתך הזה ובהיגב הנתון לקילומטר כפול אורך הקטע בקילומטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{DC}&\approx\sqrt3\cdot61.148607\\&\cdot\big(0.01206897\cdot0.85\\&\quad+0.0105\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{DC}\approx1.672341\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{B}&\approx\sqrt3\cdot66.432837\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{B}\approx5.640959\,\mathrm V`
  ], '6 · קנאפ בקטע AB לאחר הוספת הקו הישיר',
    step('מזהים את זרם הקטע',
      'מציבים את הזרם החדש בקטע הישיר שיוצא מ־A אל הצרכן לאחר חלוקת הזרמים מחדש.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{B}&\approx\sqrt3\cdot66.432837\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{B}\approx5.640959\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{C}&\approx\sqrt3\cdot85.726999\\&\cdot\big(0.03201970\cdot0.85\\&\quad+0.0195\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{C}\approx5.566500\,\mathrm V`
  ], '6 · קנאפ בקטע AC לאחר הוספת הקו הישיר',
    step('מזהים את זרם הקטע',
      'מציבים את הזרם החדש בקטע הישיר שיוצא מ־A אל הצרכן לאחר חלוקת הזרמים מחדש.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{C}&\approx\sqrt3\cdot85.726999\\&\cdot\big(0.03201970\cdot0.85\\&\quad+0.0195\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{C}\approx5.566500\,\mathrm V`));

  ring([
    r`\begin{aligned}\Delta U_{D}&\approx\sqrt3\cdot59.064995\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
    r`\Delta U_{D}\approx5.015340\,\mathrm V`
  ], '6 · קנאפ בקטע AD לאחר הוספת הקו הישיר',
    step('מזהים את זרם הקטע',
      'מציבים את הזרם החדש בקטע הישיר שיוצא מ־A אל הצרכן לאחר חלוקת הזרמים מחדש.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים בנוסחה המלאה',
      'מחשבים תחילה את שני האיברים בסוגריים ומחברים. כופלים את הסכום בזרם הקטע ובשורש שלוש לקבלת המפל בוולטים.',
      r`\begin{aligned}\Delta U_{D}&\approx\sqrt3\cdot59.064995\\&\cdot\big(0.04187192\cdot0.85\\&\quad+0.0255\cdot0.52678269\big)\end{aligned}`,
      r`\Delta U_{D}\approx5.015340\,\mathrm V`));

  ring([
    r`\Delta U_C=\Delta U_{AB}+\Delta U_{BC}`,
    r`\approx9.066498+1.940563`,
    r`\approx11.007062\,\mathrm V`,
    r`\Delta U_C=\Delta U_{AD}+\Delta U_{DC}`,
    r`\approx8.869071+2.137991`,
    r`\approx7.091835+1.517913`,
    r`\approx8.609748\,\mathrm V`,
    r`\approx6.937406+1.672341`
  ], '6 · סכימת מפלים לאורך מסלול',
    step('בוחרים דרך אחת',
      'במסלול שעובר דרך B מחברים את המפל בקטע הראשון ובקטע השני. נקודות הקצה הן A ו־C.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
      r`\Delta U_C=\Delta U_{AB}+\Delta U_{BC}`) +
    step('משווים לאותה ירידה דרך D',
      'המתח בנקודה C יחיד. חישוב בדרך השנייה בודק את הראשונה. הוספת שתי התוצאות יחד תספור כל ירידת מתח פעמיים.',
      r`U_A-U_C=(U_A-U_D)+(U_D-U_C)`,
      r`\Delta U_C=\Delta U_{AD}+\Delta U_{DC}`));

  ring([
    r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,
    r`\approx\frac{11.007062}{400}\cdot100\approx2.75\%`,
    r`U_C=U_A-\Delta U_C`,
    r`\approx400-11.007062\approx388.99\,\mathrm V`
  ], '6 · המרה לאחוזים ומתח הקבלה',
    step('בוחרים מתח ייחוס',
      'מחלקים את המפל במתח השלוב שבמקור וכופלים במאה.',
      r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,
      r`\approx\frac{11.007062}{400}\cdot100\approx2.75\%`) +
    step('מוצאים את מתח הצרכן',
      'מחסרים מן המתח במקור את מפל המתח בוולטים עד הצרכן.',
      r`U_C=U_A-\Delta U_C`,
      r`\approx400-11.007062\approx388.99\,\mathrm V`));

  ring([
    r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
    r`\Delta P_{AB}\approx3\cdot106.774954^2\cdot\frac{85}{58\cdot35}`,
    r`\approx1432.13\,\mathrm W`,
    r`\Delta P_{BC}\approx3\cdot38.851393^2\cdot\frac{50}{58\cdot35}`,
    r`\approx111.53\,\mathrm W`,
    r`\Delta P_{AD}\approx3\cdot104.449877^2\cdot\frac{85}{58\cdot35}`,
    r`\approx1370.44\,\mathrm W`,
    r`\Delta P_{DC}\approx3\cdot61.148607^2\cdot\frac{35}{58\cdot35}`,
    r`\approx193.40\,\mathrm W`
  ], '9 · סעיף 2.2, הפסד הספק בקו תלת־מופעי',
    step('משלשים את ההפסד למופע',
      'כל מופע גורם להפסד פעיל לפי התנגדות המוליך וריבוע הזרם. ברשת מאוזנת שלושת ההפסדים שווים.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
    step('מחשבים כל קטע בנפרד',
      'לדוגמה, בקטע AB מציבים את זרם הכניסה לצד של B ואת האורך 85 מטרים. באותו אופן מחליפים זרם ואורך לכל קטע. ההיגב אינו מייצג הפסד חום פעיל.',
      r`\Delta P_{AB}\approx3\cdot106.774954^2\cdot\frac{85}{58\cdot35}`,
      r`\approx1432.13\,\mathrm W`));

  ring([
    r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n} I_i^2\cdot l_i`,
    r`\begin{aligned}\Delta P&\approx\frac3{58\cdot35}\big(\!106.774954^2\cdot85\\&\quad+38.851393^2\cdot50\\&\quad+104.449877^2\cdot85\\&\quad+61.148607^2\cdot35\big)\end{aligned}`,
    r`\Delta P\approx3107.51\,\mathrm W\approx3.108\,\mathrm{kW}`
  ], '9 · טבלת הפסדי הספק על קו, תלת־פאזית, זרמי קטעים, ואט',
    step('אוספים את כל הקטעים',
      'לכל המוליכים חתך וחומר אחידים. מוציאים מחוץ לסכום את הגורמים הזהים ומסכמים לכל קטע את ריבוע הזרם כפול האורך.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n} I_i^2\cdot l_i`) +
    step('ממירים לקילוואט',
      'שומרים את התוצאות המלאות בחיבור, ואז מחלקים באלף. הכיוון אינו משנה את ריבוע הזרם.',
      r`\begin{aligned}\Delta P&\approx\frac3{58\cdot35}\big(\!106.774954^2\cdot85\\&\quad+38.851393^2\cdot50\\&\quad+104.449877^2\cdot85\\&\quad+61.148607^2\cdot35\big)\end{aligned}`,
      r`\Delta P\approx3107.51\,\mathrm W\approx3.108\,\mathrm{kW}`));

  ring([
    r`x=I_{AC},\quad I_{C,\mathrm{ring}}=100-x`,
    r`I'_{AB}=\frac{\begin{gathered}I_B(50+35+85)\\+(100-x)(35+85)\\+I_D\cdot85\end{gathered}}{85+50+35+85}\pm0`,
    r`I'_{AB}\approx\frac{\begin{gathered}67.923561\cdot170\\+(100-x)\cdot120\\+43.301270\cdot85\end{gathered}}{255}`,
    r`(100-x)\cdot120=12000-120x`,
    r`I'_{AB}\approx\frac{27227.61335-120x}{255}`,
    r`I'_{AB}\approx106.774954-\frac{120x}{255}`
  ], '8 · שינוי הזרם שהטבעת מספקת ל־C',
    step('מגדירים את החלק מהטבעת',
      'בקו הישיר זורם x אמפר והצרכן דורש מאה אמפר. רק היתרה נדרשת מהטבעת. את קטע AC החדש מחשבים בנפרד ולכן מכנה האורכים נשאר 255 מטרים.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\+\overline I_B\cdot(l_{BC}+l_{CU2})\\+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
      r`x=I_{AC},\quad I_{C,\mathrm{ring}}=100-x`,
      r`I'_{AB}=\frac{\begin{gathered}I_B(50+35+85)\\+(100-x)(35+85)\\+I_D\cdot85\end{gathered}}{85+50+35+85}\pm0`) +
    step('פותחים את הסוגריים',
      'התרומה של C למונה משתנה. מחסרים מהמכפלה המקורית את זרם הקו החדש כפול המרחק הנגדי, ומחלקים את שני האיברים באותו מכנה.',
      r`(100-x)\cdot120=12000-120x`,
      r`I'_{AB}\approx\frac{27227.61335-120x}{255}`,
      r`I'_{AB}\approx106.774954-\frac{120x}{255}`));

  ring([
    r`I'_{BC}=I'_{AB}-I_B`,
    r`\approx106.774954-\frac{120x}{255}-67.923561`,
    r`I'_{BC}\approx38.851393-\frac{120x}{255}`
  ], '8 · זרם BC לאחר הוספת הקו',
    step('מחשבים מה נשאר אחרי B',
      'אותו צרכן נשאר ב־B. מחסרים את מלוא הצריכה שלו מהביטוי החדש לזרם הנכנס.',
      r`I'_{AB}\approx106.774954-\frac{120x}{255}`,
      r`I'_{BC}=I'_{AB}-I_B`) +
    step('מחברים רק את המספרים הידועים',
      'הביטוי שתלוי בנעלם נשאר כפי שהוא. בשלב הזה כיוון הייחוס עדיין מ־B אל C.',
      r`\approx106.774954-\frac{120x}{255}-67.923561`,
      r`I'_{BC}\approx38.851393-\frac{120x}{255}`));

  ring([
    r`\Delta U_{AC}=\Delta U'_{AB}+\Delta U'_{BC}`,
    r`\sqrt3\cdot x\cdot(R_{AC}\cos\varphi+X_{AC}\sin\varphi)`,
    r`=\sqrt3\cdot I'_{AB}(R_{AB}\cos\varphi+X_{AB}\sin\varphi)`,
    r`+\sqrt3\cdot I'_{BC}(R_{BC}\cos\varphi+X_{BC}\sin\varphi)`
  ], '6 · שוויון המפלים בשני מסלולים',
    step('מזהים קצוות משותפים',
      'בשני המסלולים יוצאים מ־A ומגיעים ל־C. משווים בין מפל יחיד בקו החדש לסכום שני המפלים בטבעת דרך B.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
      r`\Delta U_{AC}=\Delta U'_{AB}+\Delta U'_{BC}`) +
    step('מפתחים לפי קנאפ',
      'בכל איבר מציבים את הזרם ואת פרטי הקטע שלו. שומרים את הסימן של זרם BC לפי כיוון הייחוס.',
      r`\sqrt3\cdot x\cdot(R_{AC}\cos\varphi+X_{AC}\sin\varphi)`,
      r`=\sqrt3\cdot I'_{AB}(R_{AB}\cos\varphi+X_{AB}\sin\varphi)`,
      r`+\sqrt3\cdot I'_{BC}(R_{BC}\cos\varphi+X_{BC}\sin\varphi)`));

  ring([
    r`\begin{aligned}\sqrt3\cdot x\cdot&\big(\frac{65}{58\cdot35}\cdot0.85\\&+\frac{0.3\cdot65}{1000}\cdot\sin\varphi\big)\end{aligned}`,
    r`\begin{aligned}=\sqrt3\cdot I'_{AB}&\big(\frac{85}{58\cdot35}\cdot0.85\\&+\frac{0.3\cdot85}{1000}\cdot\sin\varphi\big)\end{aligned}`,
    r`\begin{aligned}+\sqrt3\cdot I'_{BC}&\big(\frac{50}{58\cdot35}\cdot0.85\\&+\frac{0.3\cdot50}{1000}\cdot\sin\varphi\big)\end{aligned}`,
    r`\sqrt3\big(\frac{0.85}{58\cdot35}+\frac{0.3}{1000}\cdot\sin\varphi\big)`,
    r`65x=85I'_{AB}+50I'_{BC}`
  ], '6, 8 ו־13 · הוצאת האורך מחוץ לסוגריים',
    step('מתחילים מנוסחת קנאפ',
      'לדוגמה, בקטע AC האורך 65 מטרים מכפיל גם את התרומה של ההתנגדות וגם את זו של ההיגב. מוציאים אותו מחוץ לסוגריים. כך עושים גם ל־85 ול־50 מטרים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
      r`\begin{aligned}\sqrt3\cdot x\cdot&\big(\frac{65}{58\cdot35}\cdot0.85\\&+\frac{0.3\cdot65}{1000}\cdot\sin\varphi\big)\end{aligned}`) +
    step('מצמצמים רק בתוך השוויון',
      'לאחר הוצאת האורך נותר אותו גורם בכל האיברים. הוא חיובי ולכן אפשר לחלק בו את שני האגפים. השוויון כעת באמפר כפול מטר. לחישוב בוולטים חוזרים לנוסחת קנאפ.',
      r`\sqrt3\big(\frac{0.85}{58\cdot35}+\frac{0.3}{1000}\cdot\sin\varphi\big)`,
      r`65x=85I'_{AB}+50I'_{BC}`));

  ring([
    r`65x\approx85\big(106.774954-\frac{120x}{255}\big)`,
    r`\qquad+50\big(38.851393-\frac{120x}{255}\big)`,
    r`\begin{aligned}65x&\approx85\cdot106.774954\\&+50\cdot38.851393\\&-85\cdot\frac{120x}{255}-50\cdot\frac{120x}{255}\end{aligned}`,
    r`65x\approx11018.440778-135\cdot\frac{120x}{255}`
  ], '6 ו־8 · הצבת הזרמים בשוויון המסלולים',
    step('מציבים זרם בכל קטע',
      'מציבים את שני הביטויים שמצאנו מהחלוקה בטבעת. שתי המכפלות באגף ימין מחוברות זו לזו.',
      r`65x=85I'_{AB}+50I'_{BC}`,
      r`65x\approx85\big(106.774954-\frac{120x}{255}\big)`,
      r`\qquad+50\big(38.851393-\frac{120x}{255}\big)`) +
    step('פותחים סוגריים',
      'מכפילים כל איבר בתוך הסוגריים באורך המתאים. שני המקדמים השליליים מצטרפים, וסכום האורכים שלהם הוא 135 מטרים.',
      r`\begin{aligned}65x&\approx85\cdot106.774954\\&+50\cdot38.851393\\&-85\cdot\frac{120x}{255}-50\cdot\frac{120x}{255}\end{aligned}`,
      r`65x\approx11018.440778-135\cdot\frac{120x}{255}`));

  ring([
    r`65x+135\cdot\frac{120x}{255}\approx11018.440778`,
    r`\big(65+135\cdot\frac{120}{255}\big)x\approx11018.440778`,
    r`128.52941176x\approx11018.440778`,
    r`x\approx\frac{11018.440778}{65+135\cdot120/255}`,
    r`x\approx85.726999\,\mathrm A`,
    r`I_{C,\mathrm{ring}}\approx100-85.726999`,
    r`\approx14.273001\,\mathrm A`
  ], '6 ו־8 · פתרון משוואת הזרם בקו AC',
    step('מרכזים נעלמים באגף שמאל',
      'מוסיפים לשני האגפים את המכפלה הנגרעת בימין. מוציאים גורם משותף באגף שמאל ומחשבים את הסוגריים.',
      r`65x\approx11018.440778-135\cdot\frac{120x}{255}`,
      r`65x+135\cdot\frac{120x}{255}\approx11018.440778`,
      r`\big(65+135\cdot\frac{120}{255}\big)x\approx11018.440778`) +
    step('מחלקים במקדם של הנעלם',
      'סוגרים את כל המכנה בסוגריים במחשבון. מהזרם הנדרש בצומת C מחסרים את מה שמספק הקו החדש וכך מקבלים את היתרה נטו מהטבעת.',
      r`x\approx\frac{11018.440778}{65+135\cdot120/255}`,
      r`x\approx85.726999\,\mathrm A`,
      r`I_{C,\mathrm{ring}}\approx100-85.726999`,
      r`\approx14.273001\,\mathrm A`));

  ring([
    r`I'_{AB}\approx106.774954-\frac{120}{255}\cdot85.726999`,
    r`\approx66.432837\,\mathrm A`,
    r`I'_{BC}\approx66.432837-67.923561`,
    r`\approx-1.490724\,\mathrm A`,
    r`I'_{CB}=-I'_{BC}\approx1.490724\,\mathrm A`
  ], '8 · חוק הזרמים והיפוך כיוון ב־BC',
    step('חוזרים לזרם המתפצל דרך B',
      'מציבים את זרם הקו הישיר בתוך הביטוי התלוי בו. הזרם הנכנס מצד A קטן מצריכת B.',
      r`I'_{AB}\approx106.774954-\frac{120x}{255}`,
      r`I'_{AB}\approx106.774954-\frac{120}{255}\cdot85.726999`,
      r`\approx66.432837\,\mathrm A`) +
    step('מפרשים את הסימן',
      'הכיוון החיובי שהנחנו היה מ־B אל C. תוצאה שלילית פירושה שהזרם משלים את החסר ב־B מכיוון C. הופכים את החץ ואת הסימן יחד.',
      r`I'_{BC}\approx66.432837-67.923561`,
      r`\approx-1.490724\,\mathrm A`,
      r`I'_{CB}=-I'_{BC}\approx1.490724\,\mathrm A`));

  ring([
    r`I_{AC}+I'_{DC}=I_C+I'_{CB}`,
    r`I'_{DC}\approx100+1.490724-85.726999`,
    r`\approx15.763725\,\mathrm A`,
    r`I'_{AD}\approx43.301270+15.763725`,
    r`\approx59.064995\,\mathrm A`,
    r`I'_{AB}+I_{AC}+I'_{AD}`,
    r`\approx66.432837+85.726999+59.064995`,
    r`\approx211.224831\,\mathrm A`
  ], '8 · בדיקת הזרמים בצמתים',
    step('עוקבים אחר החץ החדש',
      'ל־C נכנסים הזרם הישיר וזרם DC, ויוצאים זרם הצרכן המקומי והזרם אל B. הזרם הנכנס ל־D כולל את הצריכה המקומית ואת הזרם ל־C.',
      r`I_{AC}+I'_{DC}=I_C+I'_{CB}`,
      r`I'_{DC}\approx100+1.490724-85.726999`,
      r`\approx15.763725\,\mathrm A`,
      r`I'_{AD}\approx43.301270+15.763725`,
      r`\approx59.064995\,\mathrm A`) +
    step('בודקים את מקור ההזנה',
      'סכום הזרמים בשלושת הקווים היוצאים מ־A חייב להיות זהה לסכום שלושת זרמי הצרכנים תחת הנחת המתח האחיד.',
      r`I'_{AB}+I_{AC}+I'_{AD}`,
      r`\approx66.432837+85.726999+59.064995`,
      r`\approx211.224831\,\mathrm A`,
      r`I_B+I_C+I_D\approx211.224831\,\mathrm A`));

  ring([
    r`U_B\approx400-5.640959\approx394.36\,\mathrm V`,
    r`U_C\approx400-5.566500\approx394.43\,\mathrm V`,
    r`U_D\approx400-5.015340\approx394.98\,\mathrm V`,
    r`8.609748-5.640959\approx2.97\,\mathrm V`
  ], '6 · השוואת מתחי הקבלה',
    step('מחשבים מה מגיע לכל צרכן',
      'מחסרים ממתח המקור כל אחד משלושת המפלים בנפרד. המתח הנמוך ביותר מעיד על המפל הגדול ביותר.',
      r`U_B\approx400-5.640959\approx394.36\,\mathrm V`,
      r`U_C\approx400-5.566500\approx394.43\,\mathrm V`,
      r`U_D\approx400-5.015340\approx394.98\,\mathrm V`) +
    step('משווים את המרביים',
      'בחלופת הגדלת החתך המפל המרבי ב־C, ובחלופת הקו הישיר הוא ב־B. ההפרש ביניהם מראה את היתרון של הקו הישיר במונחי מפל מתח.',
      r`8.609748-5.640959\approx2.97\,\mathrm V`));

  const earthRules = 'ספר חוק ותקנות החשמל · תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט), התשנ״א־1991';
  const earthLoop = '<svg role="img" aria-label="לולאת תקלת גוף לאחר נתק בחיבור האיפוס: המקור מזין את הגוף דרך המופע, והחזרה עוברת באלקטרודת המתקן RG ובאלקטרודת המקור R0 בטור." viewBox="0 0 320 145" style="display:block;width:100%;max-width:21rem;margin:.7rem auto" fill="currentColor" text-anchor="middle" font-size="16">' +
    '<path d="M42 48V25H277V111H246M208 111H127M89 111H42V80" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<circle cx="42" cy="64" r="16" fill="none" stroke="currentColor" stroke-width="2"/><text direction="ltr" x="42" y="70">∼</text>' +
    '<path d="M89 101H127V121H89ZM208 101H246V121H208Z" fill="none" stroke="var(--teal)" stroke-width="2"/>' +
    '<text direction="ltr" x="160" y="18">L → I𝒻</text><text direction="ltr" x="108" y="94">R₀</text><text direction="ltr" x="227" y="94">Rɢ</text>' +
    '<text direction="rtl" x="273" y="53">גוף תקול</text><text direction="rtl" x="167" y="139">אדמה מרוחקת</text></svg>';

  add([[7, r`I_f=\frac{U_{ph}}{\textcolor{#1d4e89}{R_0}+\textcolor{#087066}{R_G}}=\frac{231}{\textcolor{#1d4e89}{5}+\textcolor{#087066}{R_G}}`]],
    card('חוק אוהם ללולאת התקלה המותנית בשאלה 7 · ' + earthRules + ', תקנות 39 ו־42, עמ׳ 136–137',
      step('מגדירים קודם איזה מסלול מחשבים',
        'הנוסחה הזאת מתאימה לחזרה דרך הקרקע בלבד: תקלה ממופע לגוף מתכתי, וחיבור האיפוס A פתוח או שאין מסלול מתכתי נוסף. במצב האיפוס השלם יש גם דרך דרך מוליכי ההגנה וה־PEN, ולכן שתי האלקטרודות לבדן אינן מתארות את הלולאה.' + earthLoop) +
      step('עוקבים אחרי אותו זרם בשני הנגדים',
        'במודל הנתון הזרם מגיע מהמופע אל הגוף, עובר באלקטרודת המתקן Rɢ, חוזר דרך האדמה ואלקטרודת המקור R₀, ומגיע לנקודת הכוכב. מזניחים את יתר העכבות כפי שנאמר בשאלה. שתי התנגדויות האלקטרודות בטור.',
        r`R_{\mathrm{loop}}=R_G+R_0`,
        r`U_{\mathrm{ph}}=I_f(R_G+R_0)`) +
      step('מבודדים זרם ומשתמשים במתח המופע שניתן',
        'התקלה היא בין מופע לגוף ולכן מציבים 231 וולט, ולא 400 וולט בין מופעים. 231 וולט ניתנו במפורש בשאלון; אין צורך להחליפם כאן בחישוב מעוגל אחר.',
        r`I_f=\frac{U_{\mathrm{ph}}}{R_G+R_0}`,
        r`I_f=\frac{231}{R_G+5}\,\mathrm A`) +
      step('שומרים על ההבחנה בין איפוס תקין לבין המודל המותנה',
        'לגבי איפוס שלם בודקים את לולאת התקלה ואת התאמת הניתוק לפי המבטח. סף ההתנגדות שמתקבל בהמשך מחישוב הקרקע בלבד אינו דרישה כללית לאלקטרודה במתקן מאופס. תקנה 39(ג) עוסקת בנפרד בגבול 20 אוהם של הארקת המבנה.')));

  add([[7, r`U_T=I_fR_G=\frac{231R_G}{5+R_G}`]],
    card('חוק אוהם ומחלק מתח · מתח גוף כלפי אדמה מרוחקת במודל הקרקע בלבד של שאלה 7',
      step('מגדירים בין אילו נקודות נמדד מתח המגע',
        'Uₜ הוא מתח הגוף והארקת המתקן ביחס לאדמה מרוחקת. הגוף מחובר לאלקטרודת המתקן, ולכן במודל השאלה המתח הזה הוא המפל על Rɢ בלבד.',
        r`U_T=I_fR_G`) +
      step('מציבים את זרם הלולאה שכבר נמצא',
        'אותו זרם עובר בשתי האלקטרודות בטור. תחילה מצאנו אותו מחוק אוהם, וכעת מכפילים רק בהתנגדות שעליה רוצים את המתח.',
        r`I_f=\frac{U_{\mathrm{ph}}}{R_0+R_G}`,
        r`U_T=\frac{U_{\mathrm{ph}}}{R_0+R_G}R_G`,
        r`U_T=\frac{U_{\mathrm{ph}}R_G}{R_0+R_G}`,
        r`U_T=\frac{231R_G}{5+R_G}`) +
      step('בודקים את המשמעות',
        'היחס Rɢ/(R₀+Rɢ) הוא החלק ממתח המופע שנופל על אלקטרודת המתקן. אם Rɢ גדל, מתח הגוף גדל אף שזרם התקלה קטן. התנאי מניח שאין דרך מתכתית במקביל ואין מסלול חזרה נוסף.')));

  add([
    [7, r`\frac{231R_G}{5+R_G}\lt50`],
    [7, r`231R_G\lt50(5+R_G)`],
    [7, r`231R_G-50R_G\lt250`],
    [7, r`181R_G\lt250`],
    [7, r`R_G\lt\frac{250}{181}\ \Omega`]
  ], card('פיתוח אלגברי של דרישת השאלה למתח מגע קטן מ־50 וולט · מודל חזרה בקרקע בלבד, שאלה 7',
    step('מציבים את מחלק המתח באי־השוויון',
      'השאלה מבקשת פחות מ־50 וולט, ולכן הסימן הוא קטן ממש. הדרישה המספרית הזאת מוחלת כאן על המודל המותנה של החזרה דרך שתי האלקטרודות בלבד.',
      r`U_T<50\,\mathrm V`,
      r`\frac{231R_G}{5+R_G}<50`) +
    step('כופלים במכנה חיובי',
      'התנגדות אינה שלילית, ולכן 5+Rɢ חיובי. מותר לכפול בו בלי להפוך את סימן אי־השוויון. פותחים סוגריים באגף הימני.',
      r`231R_G<50(5+R_G)`,
      r`231R_G<250+50R_G`) +
    step('אוספים את האיברים עם הנעלם',
      'מחסרים 50Rɢ משני האגפים. לאחר מכן מחלקים ב־181, שגם הוא חיובי.',
      r`231R_G-50R_G<250`,
      r`181R_G<250`,
      r`R_G<\frac{250}{181}\,\Omega`) +
    step('שומרים את הגבול המדויק',
      'המספר 1.381 אוהם הוא הצגה מקורבת של הגבול. בגבול המדויק מתקבלים בדיוק 50 וולט, ולכן הוא עצמו אינו מקיים את הדרישה לפחות מ־50. באוהם אחד, לדוגמה, מתקבלים 38.5 וולט.',
      r`\frac{250}{181}\approx1.38121547`,
      r`R_G=1\,\Omega\ \Longrightarrow\ U_T=\frac{231}{6}=38.5\,\mathrm V`)));

  add([
    [7, r`R_G=R_0=5\ \Omega`],
    [7, r`I_f=\frac{231}{5+5}=23.1\ \mathrm A`],
    [7, r`U_T=23.1\cdot5=115.5\ \mathrm V\gt50\ \mathrm V`]
  ], card('נתוני סעיף ד׳ וחוק אוהם · נתק בחיבור האיפוס בצירוף תקלת מופע־גוף, שאלה 7',
    step('מזהים מה נקטע באיור',
      'A נמצאת בחיבור בין האפס הנכנס לפס השוואת הפוטנציאלים, מתחת להסתעפות האפס לצרכנים. לכן הנתק מסיר את מסלול ההגנה המתכתי, אך האפס ממשיך להגיע לצרכנים. הנתק לבדו אינו יוצר את מתח הגוף המחושב.') +
    step('מוסיפים את תקלת הגוף שהחישוב בודק',
      'כאשר מופע נוגע בגוף מתכתי אחרי הנתק, החזרה במודל היא דרך שתי האלקטרודות. סעיף ד׳ קובע שההתנגדויות שוות, ובסעיף הקודם ניתן R₀=5 אוהם.',
      r`R_G=R_0=5\,\Omega`,
      r`R_{\mathrm{loop}}=5+5=10\,\Omega`,
      r`I_f=\frac{231}{10}=23.1\,\mathrm A`) +
    step('מוצאים את המתח על אלקטרודת המתקן',
      'ההתנגדויות שוות ונושאות אותו זרם, לכן מתח המופע מתחלק ביניהן לחצאים.',
      r`U_T=I_fR_G=23.1\cdot5=115.5\,\mathrm V`,
      r`U_T=\frac{231}{2}>50\,\mathrm V`) +
    step('המספר אינו מוכיח ניתוק אוטומטי',
      'בלי זרם המבטח, האופיין שלו ועכבת הלולאה המתאימה אין בסיס להסיק ש־23.1 אמפר ינתקו בזמן הנדרש. החישוב מסביר את הסכנה לאחר שתי התקלות; הוא אינו אישור להשאיר חיבור איפוס מנותק.')));

  add([[7, r`R_G I_{\Delta n}=5\cdot0.030=0.15\ \mathrm V\lt50\ \mathrm V`]],
    card(earthRules + ', תקנה 70, עמ׳ 146–147 · תחולת הגנה בלעדית ודרישות נוספות בתקנות 68–72',
      step('מפרידים בין זרם ההפעלה לבין זרם התקלה',
        'IΔn הוא זרם ההפעלה הנומינלי של מפסק המגן. בדוגמה נבחרו 30 מיליאמפר, שהם 0.030 אמפר. זהו נתון לדוגמת הבדיקה שבפתרון, ולא זרם התקלה 23.1 אמפר שחושב קודם.',
        r`I_{\Delta n}=30\,\mathrm{mA}=0.030\,\mathrm A`) +
      step('כותבים את תנאי האלקטרודה מתוך התקנה',
        'תקנה 70 נותנת חלופות. בחלופת התנגדות האלקטרודה, ההתנגדות כלפי המסה הכללית של האדמה אינה עולה על מתח הסף חלקי זרם ההפעלה. במתקן רגיל מתח הסף הוא 50 וולט. בסימון השאלה Rɢ ממלאת את תפקיד Rₑ שבתקנה.',
        r`R_E\le\frac{U_{\mathrm{lim}}}{I_{\Delta n}}`,
        r`U_{\mathrm{lim}}=50\,\mathrm V`) +
      step('מעבירים את זרם ההפעלה לאגף שמאל',
        'זרם ההפעלה חיובי ולכן כפל בו אינו משנה את סימן אי־השוויון. תקנה 70 מאפשרת שוויון בגבול, ולכן התנאי הכללי כתוב עם קטן או שווה.',
        r`R_EI_{\Delta n}\le U_{\mathrm{lim}}`,
        r`R_GI_{\Delta n}=5\cdot0.030=0.15\,\mathrm V`,
        r`0.15\,\mathrm V<50\,\mathrm V`) +
      step('מבינים מה הבדיקה מאשרת',
        'המכפלה 0.15 וולט בודקת את תנאי האלקטרודה בזרם ההפעלה הנקוב. היא אינה מתח הגוף בזמן התקלה. לפני הניתוק, במקרה שחושב, מתח הגוף יכול להיות 115.5 וולט. בחירת מפסק מגן כהגנה בלעדית דורשת תחולה לפי תקנה 68 וכן התקנה, כיסוי ופעולה בהתאם לתקנות 69–72. הוספת מפסק אינה כשלעצמה תיקון לחיבור איפוס פגום.'),
      more('מקור רשמי מסייע והחלופה השנייה בתקנה',
        '<p>מחוון משרד העבודה, מתקני חשמל לחשמלאי ראשי, יוני 2025, עמ׳ 4, סעיף ג׳, מציג את חלופת התנגדות האלקטרודה ואת חלופת לולאת התקלה. המקור לניסוח ולתחולה כאן הוא צילום התקנה בספר המצורף. <a href="https://www.gov.il/BlobFolder/dynamiccollectorresultitem/main-electrician-electrical-facilities-0625/he/final-exams_main-electrician-electrical-facilities-0625-answers.pdf#page=4" target="_blank" rel="noopener">פתיחת המחוון הרשמי</a>.</p>' +
        '<p>החלופה האחרת בתקנה 70 דורשת לולאה שתאפשר בעת תקלת מופע־הארקה זרם קצר של לפחות פי עשרה מזרם ההפעלה הנומינלי. אין לצרף את החלופות כחובה כפולה, ואין להסיק מאחת מהן בלבד שהמתקן כולו מתאים לשיטת ההגנה.</p>')));
}
