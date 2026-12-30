// Reviewed derivations, matched by equation within Summer 2026 A questions 1, 2, 4.
// Keep the precision of Q2's worked examples available to the step-by-step
// player. Subtracting the two-decimal values in the summary can change a digit.
export const dualFeedPrecision={
  open:{
    AB:[116.895839,-31.960552],BC:[76.895839,-1.960552],
    CD:[66.070521,-16.394308],DE:[50.915077,-31.554331]
  },
  right:[74.861450,-23.958064],
  closedDE:[-23.94637,-7.59627],
  density:2.442914,
  toC:[1.5063248,0.0433949]
};

// Extra significant digits shared by Q4's formula cards and phasor drawings.
// Store magnitudes here. The signs come from the worked expressions.
export const tLinePrecision={
  r:1.8382353,rh:0.91911765,y:0.0011780972,vr:12701.70592,
  ir:[262.43194,176.35534],dr:[704.13859,526.79254],vm:[13405.84451,526.79254],
  ic:[0.620613,15.793388],is:[261.811328,160.561948],
  ds:[662.110524,539.679416],vs:[14067.95503,1066.47196],
  urDrop:[1.21960,0.91243],usDrop:[1.14681,0.93475],us:[24.36641,1.84718],
  s:[10.535746,7.613978]
};

export function addSummerA26Networks({add, book, card, step, phase}) {
  const r = String.raw;
  const floating = '<svg role="img" aria-label="שלוש עכבות מחברות שלושה מתחי מקור לנקודת הכוכב N2. מוליך האפס פתוח ולכן אין מסלול זרם רביעי מהצומת." viewBox="0 0 320 166" style="display:block;width:100%;max-width:21rem;margin:.7rem auto" fill="currentColor" text-anchor="middle" font-size="16">' +
    '<path d="M42 30H87M127 30H245V135H127M87 135H42M42 82H87M127 82H245" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<path d="M87 20H127V40H87ZM87 72H127V92H87ZM87 125H127V145H87Z" fill="none" stroke="var(--teal)" stroke-width="2"/>' +
    '<path d="M245 82H268M287 82H308M268 82L282 68" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="245" cy="82" r="4"/>' +
    '<text direction="ltr" x="22" y="35">V₁</text><text direction="ltr" x="22" y="87">V₂</text><text direction="ltr" x="22" y="140">V₃</text>' +
    '<text direction="ltr" x="107" y="15">Z₁</text><text direction="ltr" x="107" y="66">Z₂</text><text direction="ltr" x="107" y="119">Z₃</text>' +
    '<text direction="ltr" x="246" y="60">N2</text><text direction="ltr" x="281" y="110">Iₙ = 0</text></svg>';

  add([
    [1, r`U_{line}=\sqrt3\cdot U_{ph}`],
    [1, r`U_{ph}=\frac{U_{line}}{\sqrt3}`],
    [1, r`U_{ph}=\frac{400}{\sqrt3}\approx230.9401\,\mathrm V`]
  ], card(book + '3 · סעיף 1.1, מתח שלוב ומתח מופעי',
    step('איזה מתח מחובר לעומס?',
      'בפתיח נתון מתח שלוב של 400 וולט. במצב התקין מוליך האפס מחבר את N2 אל N1 המוארקת. כל עומס מחובר בין מופע לאפס ומקבל מתח מופעי.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
    step('מבודדים את מתח המופע',
      'המקור סימטרי גם כשהעומסים שונים. מחלקים את שני האגפים בשורש שלוש ושומרים את התוצאה המלאה במחשבון.',
      r`U_{ph}=\frac{U_{line}}{\sqrt3}`,
      r`U_{ph}=\frac{400}{\sqrt3}\approx230.9401\,\mathrm V`)));

  add([
    [1, r`U_{phA}\angle0^\circ,\ U_{phB}\angle{-120^\circ},\ U_{phC}\angle120^\circ`],
    [1, r`\overline U_{phA}\approx230.94\angle0^\circ\,\mathrm V`],
    [1, r`\overline U_{phB}\approx230.94\angle{-120^\circ}\,\mathrm V`],
    [1, r`\overline U_{phC}\approx230.94\angle120^\circ\,\mathrm V`]
  ], card(book + '3 · מתחים פאזיים',
    step('מזהים את סימוני השאלה',
      'בנוסחאון A, B, C מסמנים את המופעים L1, L2, L3 בהתאמה. באיור הבחינה הנקודה A מסמנת מקום על מוליך האפס.',
      r`U_{phA}\angle0^\circ,\ U_{phB}\angle{-120^\circ},\ U_{phC}\angle120^\circ`) +
    step('קובעים ייחוס משותף',
      'בוחרים את L1 כייחוס. בסדר מופעים חיובי כל מתח מפגר אחרי הקודם ב־120°. מינוס 240° שווה לפלוס 120°.',
      r`\overline U_{phA}\approx230.94\angle0^\circ\,\mathrm V`,
      r`\overline U_{phB}\approx230.94\angle{-120^\circ}\,\mathrm V`,
      r`\overline U_{phC}\approx230.94\angle120^\circ\,\mathrm V`)));

  add([
    [1, r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`],
    [1, r`1\,\mathrm{kVA}=1000\,\mathrm{VA}`]
  ], card(book + '3 · הזרם בפאזה, בתחתית העמוד',
    step('בוחרים את המנה המתאימה לטבלה',
      'בכל שורה בטבלה מופיע הספק מדומה של עומס יחיד. לכן בוחרים בשוויון האמצעי ומחלקים את ההספק המדומה במתח המופע. כך מתקבל גודל הזרם באמפר.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`) +
    step('מתאימים את היחידות',
      'ערכי הטבלה הם בקילו־וולט־אמפר. כופלים באלף לפני החלוקה בוולטים. מקדם ההספק ישמש למציאת הזווית.',
      r`1\,\mathrm{kVA}=1000\,\mathrm{VA}`)));

  add([
    [1, r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`],
    [1, r`\varphi=\cos^{-1}(\mathrm{pf})`],
    [1, r`\angle\overline I_k=\angle\overline U_k-\varphi_k`]
  ], card(book + '6 · זרם מרוכב, ובחירת הייחוס לפי עמ׳ 3',
    step('מפרידים בין פיגור לזווית מוחלטת',
      'בעמ׳ 6 המתח של אותו ענף משמש ייחוס. כל העומסים השראיים ולכן בוחרים בסימן מינוס. הפיגור נמדד מהמתח של הענף עצמו.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`) +
    step('עוברים לייחוס של L1',
      'במצב DEG מקישים SHIFT ואז cos על מקדם ההספק המסומן כאן pf. מחסרים את זווית הפיגור מזווית מתח הענף. השורה האחרונה היא התאמה לייחוס המשותף.',
      r`\varphi=\cos^{-1}(\mathrm{pf})`,
      r`\angle\overline I_k=\angle\overline U_k-\varphi_k`)));

  add([
    [1, r`S_1=55\cdot1000=55000\,\mathrm{VA}`],
    [1, r`I_1=\frac{55000}{400/\sqrt3}\approx238.15699\,\mathrm A`],
    [1, r`\varphi_1=\cos^{-1}(0.8)\approx36.86990^\circ`],
    [1, r`\angle\overline I_1\approx 0^\circ-36.86990^\circ=-36.86990^\circ`],
    [1, r`\overline I_1\approx 238.15699\angle{-36.86990^\circ}\,\mathrm A`],
    [1, r`\overline I_1\approx(190.52559-j142.89419)\,\mathrm A`]
  ], card(book + '3 ו־6 · מופע L1 לפי הטבלה בעמ׳ 2 בשאלון',
    step('מוצאים את גודל הזרם',
      'ממירים את ההספק המדומה לוולט־אמפר ומחלקים במתח המופע. שומרים את המנה בזיכרון.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`S_1=55\cdot1000=55000\,\mathrm{VA}`,
      r`I_1=\frac{55000}{400/\sqrt3}\approx238.15699\,\mathrm A`) +
    step('מחשבים את הזווית וממירים להצגה מלבנית',
      'מתח המופע הראשון הוא הייחוס. הפיגור הופך את זווית הזרם לשלילית.',
      r`\varphi_1=\cos^{-1}(0.8)\approx36.86990^\circ`,
      r`\angle\overline I_1\approx 0^\circ-36.86990^\circ=-36.86990^\circ`,
      r`\overline I_1\approx 238.15699\angle{-36.86990^\circ}\,\mathrm A`,
      r`\overline I_1\approx(190.52559-j142.89419)\,\mathrm A`)));

  add([
    [1, r`S_2=80\cdot1000=80000\,\mathrm{VA}`],
    [1, r`I_2=\frac{80000}{400/\sqrt3}\approx346.41016\,\mathrm A`],
    [1, r`\varphi_2=\cos^{-1}(0.84)\approx32.85988^\circ`],
    [1, r`\angle\overline I_2\approx -120^\circ-32.85988^\circ=-152.85988^\circ`],
    [1, r`\overline I_2\approx 346.41016\angle{-152.85988^\circ}\,\mathrm A`],
    [1, r`\overline I_2\approx(-308.26819-j158.02128)\,\mathrm A`]
  ], card(book + '3 ו־6 · מופע L2 לפי הטבלה בעמ׳ 2 בשאלון',
    step('מוצאים את גודל הזרם',
      'ממירים את ההספק המדומה לוולט־אמפר ומחלקים במתח המופע. שומרים את המנה בזיכרון.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`S_2=80\cdot1000=80000\,\mathrm{VA}`,
      r`I_2=\frac{80000}{400/\sqrt3}\approx346.41016\,\mathrm A`) +
    step('מחשבים את הזווית וממירים להצגה מלבנית',
      'מחסרים את הפיגור ממינוס 120°. מקבלים זווית שלילית יותר מזווית המתח.',
      r`\varphi_2=\cos^{-1}(0.84)\approx32.85988^\circ`,
      r`\angle\overline I_2\approx -120^\circ-32.85988^\circ=-152.85988^\circ`,
      r`\overline I_2\approx 346.41016\angle{-152.85988^\circ}\,\mathrm A`,
      r`\overline I_2\approx(-308.26819-j158.02128)\,\mathrm A`)));

  add([
    [1, r`S_3=35\cdot1000=35000\,\mathrm{VA}`],
    [1, r`I_3=\frac{35000}{400/\sqrt3}\approx151.55445\,\mathrm A`],
    [1, r`\varphi_3=\cos^{-1}(0.75)\approx41.40962^\circ`],
    [1, r`\angle\overline I_3\approx 120^\circ-41.40962^\circ=78.59038^\circ`],
    [1, r`\overline I_3\approx 151.55445\angle{78.59038^\circ}\,\mathrm A`],
    [1, r`\overline I_3\approx(29.98080+j148.55942)\,\mathrm A`]
  ], card(book + '3 ו־6 · מופע L3 לפי הטבלה בעמ׳ 2 בשאלון',
    step('מוצאים את גודל הזרם',
      'ממירים את ההספק המדומה לוולט־אמפר ומחלקים במתח המופע. שומרים את המנה בזיכרון.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`S_3=35\cdot1000=35000\,\mathrm{VA}`,
      r`I_3=\frac{35000}{400/\sqrt3}\approx151.55445\,\mathrm A`) +
    step('מחשבים את הזווית וממירים להצגה מלבנית',
      'המופע השלישי מתחיל ב־120°. גם אחרי חיסור הפיגור הזווית חיובית. הזרם עדיין מפגר אחרי המתח שלו.',
      r`\varphi_3=\cos^{-1}(0.75)\approx41.40962^\circ`,
      r`\angle\overline I_3\approx 120^\circ-41.40962^\circ=78.59038^\circ`,
      r`\overline I_3\approx 151.55445\angle{78.59038^\circ}\,\mathrm A`,
      r`\overline I_3\approx(29.98080+j148.55942)\,\mathrm A`)));

  add([
    [1, r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`],
    [1, r`\begin{aligned}\overline I_N&\approx(190.52559-j142.89419)\\&+(-308.26819-j158.02128)\\&+(29.98080+j148.55942)\end{aligned}`],
    [1, r`\overline I_N\approx(-87.76180-j152.35605)\,\mathrm A`],
    [1, r`\overline I_N\approx175.83\angle{-119.94^\circ}\,\mathrm A`]
  ], card(book + '3 · סעיף 1.1, זרם האפס',
    step('מגדירים חץ חזרה',
      'שלושת זרמי המופעים נכנסים ל־N2. החץ באפס יוצא מ־N2 אל N1. הקו מעל אות מציין גודל מרוכב, ולכן מחברים את הרכיבים הממשיים לחוד ואת המדומים לחוד.',
      r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,
      r`\begin{aligned}\overline I_N&\approx(190.52559-j142.89419)\\&+(-308.26819-j158.02128)\\&+(29.98080+j148.55942)\end{aligned}`) +
    step('בודקים את הרביע',
      'שני הרכיבים שליליים, ולכן החץ פונה שמאלה ולמטה. בהמרה להצגה קוטבית במחשבון מתקבלת זווית בין מינוס 180° למינוס 90°.',
      r`\overline I_N\approx(-87.76180-j152.35605)\,\mathrm A`,
      r`\overline I_N\approx175.83\angle{-119.94^\circ}\,\mathrm A`)));

  add([
    [1, r`I_{ph}=\frac{U_{ph}}{Z_{ph}}`],
    [1, r`I_{ph}\cdot Z_{ph}=U_{ph}`],
    [1, r`Z_{ph}=\frac{U_{ph}}{I_{ph}}`],
    [1, r`\overline Z_k=\frac{\overline U_k}{\overline I_k}`]
  ], card(book + '3 · בידוד העכבה מהשוויון האחרון בשורת הזרם בפאזה',
    step('חוזרים למצב שלפני הנתק',
      'מניחים שהעכבה של כל עומס נשארת קבועה. משתמשים בזרמים שמצאנו בסעיף א׳ ובמתחי המקור הידועים לפני הנתק.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`I_{ph}=\frac{U_{ph}}{Z_{ph}}`) +
    step('שומרים גם את הזווית',
      'כופלים בעכבה ומחלקים בזרם. כדי לחשב גם את זווית העכבה מפעילים את חוק אוהם על הפאזורים. בחלוקה מחלקים גדלים ומחסרים זוויות.',
      r`I_{ph}\cdot Z_{ph}=U_{ph}`,
      r`Z_{ph}=\frac{U_{ph}}{I_{ph}}`,
      r`\overline Z_k=\frac{\overline U_k}{\overline I_k}`)));

  add([
    [1, r`Z_1=\frac{(400/\sqrt3)\angle{0^\circ}}{238.15699\angle{-36.86990^\circ}}`],
    [1, r`\approx(0.775758+j0.581818)\,\Omega`]
  ], card(book + '3 · חוק אוהם לעומס L1',
    step('משתמשים בנתונים מסעיף א׳',
      'המונה הוא מתח המופע לפני הנתק. המכנה הוא הזרם באותו ענף. בחילוק מורידים את זווית המכנה מזווית המונה.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`Z_1=\frac{(400/\sqrt3)\angle{0^\circ}}{238.15699\angle{-36.86990^\circ}}`) +
    step('ממירים לצורה מלבנית',
      'במצב מרוכבים מקיפים את כל המכנה בסוגריים. היגב חיובי מתאים לעומס השראי. שומרים את העכבה המלאה לחישוב מתח נקודת הכוכב.',
      r`\approx(0.775758+j0.581818)\,\Omega`)));

  add([
    [1, r`Z_2=\frac{(400/\sqrt3)\angle{-120^\circ}}{346.41016\angle{-152.85988^\circ}}`],
    [1, r`\approx(0.560000+j0.361724)\,\Omega`]
  ], card(book + '3 · חוק אוהם לעומס L2',
    step('משתמשים בנתונים מסעיף א׳',
      'המונה הוא מתח המופע לפני הנתק. המכנה הוא הזרם באותו ענף. בחילוק מורידים את זווית המכנה מזווית המונה.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`Z_2=\frac{(400/\sqrt3)\angle{-120^\circ}}{346.41016\angle{-152.85988^\circ}}`) +
    step('ממירים לצורה מלבנית',
      'במצב מרוכבים מקיפים את כל המכנה בסוגריים. היגב חיובי מתאים לעומס השראי. שומרים את העכבה המלאה לחישוב מתח נקודת הכוכב.',
      r`\approx(0.560000+j0.361724)\,\Omega`)));

  add([
    [1, r`Z_3=\frac{(400/\sqrt3)\angle{120^\circ}}{151.55445\angle{78.59038^\circ}}`],
    [1, r`\approx(1.142857+j1.007905)\,\Omega`]
  ], card(book + '3 · חוק אוהם לעומס L3',
    step('משתמשים בנתונים מסעיף א׳',
      'המונה הוא מתח המופע לפני הנתק. המכנה הוא הזרם באותו ענף. בחילוק מורידים את זווית המכנה מזווית המונה.',
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`Z_3=\frac{(400/\sqrt3)\angle{120^\circ}}{151.55445\angle{78.59038^\circ}}`) +
    step('ממירים לצורה מלבנית',
      'במצב מרוכבים מקיפים את כל המכנה בסוגריים. היגב חיובי מתאים לעומס השראי. שומרים את העכבה המלאה לחישוב מתח נקודת הכוכב.',
      r`\approx(1.142857+j1.007905)\,\Omega`)));

  add([
    [1, r`\overline U_N=\frac{\frac{U_{phA}}{Z_A}+\frac{U_{phB}}{Z_B}+\frac{U_{phC}}{Z_C}}{\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}}`],
    [1, r`\begin{aligned}\text{מונה}&\approx\frac{(400/\sqrt3)\angle0^\circ}{0.775758+j0.581818}\\&+\frac{(400/\sqrt3)\angle{-120^\circ}}{0.560000+j0.361724}\\&+\frac{(400/\sqrt3)\angle120^\circ}{1.142857+j1.007905}\end{aligned}`],
    [1, r`\text{מונה}=\overline I_1+\overline I_2+\overline I_3`],
    [1, r`\text{מונה}\approx(-87.76180-j152.35605)\,\mathrm A`]
  ], card(book + '4 · סעיף 1.2, חיבור כוכב ללא מוליך אפס',
    step('מזהים את נקודת הכוכב',
      'הנוסחה נותנת ישירות את מתח N2 ביחס ל־N1. כיוון ש־N1 מוארקת זה גם המתח ביחס לאדמה. מציבים מתחים ועכבות מרוכבים בכל המנות, גם כאשר סימון הקו מעל האות חסר בדפוס.',
      r`\overline U_N=\frac{\frac{U_{phA}}{Z_A}+\frac{U_{phB}}{Z_B}+\frac{U_{phC}}{Z_C}}{\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}}`) +
    step('מחשבים את המונה',
      'כל מנה במונה היא זרם ענף במצב התקין. לכן אפשר להשתמש בסכום מסעיף א׳ עם הזווית שלו. במוליך הפתוח עצמו הזרם כעת אפס.',
      r`\begin{aligned}\text{מונה}&\approx\frac{(400/\sqrt3)\angle0^\circ}{0.775758+j0.581818}\\&+\frac{(400/\sqrt3)\angle{-120^\circ}}{0.560000+j0.361724}\\&+\frac{(400/\sqrt3)\angle120^\circ}{1.142857+j1.007905}\end{aligned}`,
      r`\text{מונה}=\overline I_1+\overline I_2+\overline I_3`,
      r`\text{מונה}\approx(-87.76180-j152.35605)\,\mathrm A`), floating));

  add([
    [1, r`\text{מכנה}=\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}`],
    [1, r`\begin{aligned}\text{מכנה}&\approx\frac1{0.775758+j0.581818}\\&+\frac1{0.560000+j0.361724}\\&+\frac1{1.142857+j1.007905}\end{aligned}`],
    [1, r`\text{מכנה}\approx(2.5771875-j1.8666982)\,\mathrm S`]
  ], card(book + '4 · המכנה בשורת מתח נקודת הכוכב',
    step('הופכים כל עכבה בנפרד',
      'מחשבים את ההופכי של כל אחת משלוש העכבות. התוצאה היא מוליכות מרוכבת בסימנס.',
      r`\overline U_N=\frac{\frac{U_{phA}}{Z_A}+\frac{U_{phB}}{Z_B}+\frac{U_{phC}}{Z_C}}{\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}}`,
      r`\text{מכנה}=\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}`) +
    step('סוגריים במחשבון',
      'לכל ענף מקישים אחת חלקי סוגריים המכילים את כל העכבה. רק לאחר מכן מחברים את שלוש המנות. הסימן השלילי ברכיב המדומה מתאים להופכי של עכבה השראית.',
      r`\begin{aligned}\text{מכנה}&\approx\frac1{0.775758+j0.581818}\\&+\frac1{0.560000+j0.361724}\\&+\frac1{1.142857+j1.007905}\end{aligned}`,
      r`\text{מכנה}\approx(2.5771875-j1.8666982)\,\mathrm S`)));

  add([
    [1, r`\overline U_N\approx\frac{-87.76180-j152.35605}{2.5771875-j1.8666982}`],
    [1, r`\overline U_N\approx(5.74970-j54.95257)\,\mathrm V`],
    [1, r`\overline U_N\approx55.25\angle{-84.03^\circ}\,\mathrm V`]
  ], card(book + '4 · הצבה בנוסחת מתח נקודת הכוכב',
    step('מחלקים בין שני מספרים מרוכבים',
      'מקיפים גם את המונה וגם את המכנה בסוגריים. היחידות הן אמפר חלקי סימנס, כלומר וולט.',
      r`\overline U_N=\frac{\frac{U_{phA}}{Z_A}+\frac{U_{phB}}{Z_B}+\frac{U_{phC}}{Z_C}}{\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}}`,
      r`\overline U_N\approx\frac{-87.76180-j152.35605}{2.5771875-j1.8666982}`) +
    step('בודקים את הסימנים',
      'הרכיב הממשי חיובי והמדומה שלילי. הכיוון נמצא ברביע הרביעי. זוהי תזוזה של הפוטנציאל החשמלי בנקודת הכוכב.',
      r`\overline U_N\approx(5.74970-j54.95257)\,\mathrm V`,
      r`\overline U_N\approx55.25\angle{-84.03^\circ}\,\mathrm V`), floating));

  add([
    [1, r`\begin{aligned}I_{l2}=I_{phB}&=\frac{\overline U_{phB}-\overline U_N}{Z_B}\\ I_{l3}=I_{phC}&=\frac{\overline U_{phC}-\overline U_N}{Z_C}\end{aligned}`],
    [1, r`\overline U_{Z_2}=\overline U_{phB}-\overline U_N`],
    [1, r`\begin{aligned}\overline U_{Z_2}&\approx(-115.47005-j200)\\&-(5.74970-j54.95257)\end{aligned}`],
    [1, r`|\overline U_{Z_2}|\approx189.03\,\mathrm V`],
    [1, r`\overline U_{Z_3}=\overline U_{phC}-\overline U_N`],
    [1, r`\begin{aligned}\overline U_{Z_3}&\approx(-115.47005+j200)\\&-(5.74970-j54.95257)\end{aligned}`],
    [1, r`|\overline U_{Z_3}|\approx282.30\,\mathrm V`]
  ], card(book + '4 · סעיף 1.2, מציאת הזרמים לאחר נתק',
    step('קוראים את המונה של זרם המופע',
      'המונה הוא המתח בפועל על העומס. לשם בדיקה מחסרים מכל מתח מקור את אותו מתח כוכב.',
      r`\begin{aligned}I_{l2}=I_{phB}&=\frac{\overline U_{phB}-\overline U_N}{Z_B}\\ I_{l3}=I_{phC}&=\frac{\overline U_{phC}-\overline U_N}{Z_C}\end{aligned}`,
      r`\overline U_{Z_2}=\overline U_{phB}-\overline U_N`,
      r`\begin{aligned}\overline U_{Z_2}&\approx(-115.47005-j200)\\&-(5.74970-j54.95257)\end{aligned}`,
      r`|\overline U_{Z_2}|\approx189.03\,\mathrm V`) +
    step('משווים גדלים לאחר החיסור',
      'בענף השני הרכיב המדומה קטן בגודלו. בענף השלישי הוא גדל. המופעים של המקור נשארו סימטריים, אבל המתחים על העומסים שונים.',
      r`\overline U_{Z_3}=\overline U_{phC}-\overline U_N`,
      r`\begin{aligned}\overline U_{Z_3}&\approx(-115.47005+j200)\\&-(5.74970-j54.95257)\end{aligned}`,
      r`|\overline U_{Z_3}|\approx282.30\,\mathrm V`)));

  add([
    [1, r`S=U\cdot I^*`],
    [1, r`\begin{aligned}S_1&\approx230.9401\angle0^\circ\\&\quad\cdot238.15699\angle36.86990^\circ\end{aligned}`],
    [1, r`S_1\approx(44000+j33000)\,\mathrm{VA}`],
    [1, r`S_1=(44+j33)\,\mathrm{kVA}`],
    [1, r`\begin{aligned}S_2&\approx230.9401\angle{-120^\circ}\\&\quad\cdot346.41016\angle152.85988^\circ\end{aligned}`],
    [1, r`S_2\approx(67.2+j43.40691)\,\mathrm{kVA}`],
    [1, r`\begin{aligned}S_3&\approx230.9401\angle120^\circ\\&\quad\cdot151.55445\angle{-78.59038^\circ}\end{aligned}`],
    [1, r`S_3\approx(26.25+j23.15032)\,\mathrm{kVA}`]
  ], card(book + '6 · הספק מרוכב בענף יחיד',
    step('מצמידים את הזרם',
      'בטבלה נתונים גדלי ההספקים. כאן S מסמן הספק מרוכב. הכוכבית הופכת את סימן זווית הזרם. בכפל מחברים את זוויות המתח והזרם הצמוד. כך מקבלים את זווית ההספק של אותו עומס.',
      r`S=U\cdot I^*`,
      r`\begin{aligned}S_1&\approx230.9401\angle0^\circ\\&\quad\cdot238.15699\angle36.86990^\circ\end{aligned}`,
      r`S_1\approx(44000+j33000)\,\mathrm{VA}`) +
    step('ממירים לקילו־וולט־אמפר',
      'מכפלה של וולט באמפר נותנת וולט־אמפר. מחלקים באלף. לדוגמה, בענף השני מחברים מינוס 120° ופלוס 152.85988° ומקבלים פיגור של 32.85988°.',
      r`S_1=(44+j33)\,\mathrm{kVA}`,
      r`\begin{aligned}S_2&\approx230.9401\angle{-120^\circ}\\&\quad\cdot346.41016\angle152.85988^\circ\end{aligned}`,
      r`S_2\approx(67.2+j43.40691)\,\mathrm{kVA}`,
      r`\begin{aligned}S_3&\approx230.9401\angle120^\circ\\&\quad\cdot151.55445\angle{-78.59038^\circ}\end{aligned}`,
      r`S_3\approx(26.25+j23.15032)\,\mathrm{kVA}`)));

  add([
    [1, r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad+U_{phC}\cdot I_{phC}^*\end{aligned}`],
    [1, r`\begin{aligned}S&\approx(44+j33)\\&+(67.2+j43.40691)\\&+(26.25+j23.15032)\end{aligned}`],
    [1, r`P=44+67.2+26.25=137.45\,\mathrm{kW}`],
    [1, r`Q\approx33+43.40691+23.15032`],
    [1, r`Q\approx99.557236\,\mathrm{kvar}`],
    [1, r`S\approx(137.45+j99.557236)\,\mathrm{kVA}`],
    [1, r`S\approx169.71784\angle35.916416^\circ\,\mathrm{kVA}`],
    [1, r`\cos\varphi_{\text{קיים}}\approx\cos35.916416^\circ\approx0.810`]
  ], card(book + '4 · שורת ההספק הכולל בתחתית העמוד, ועמ׳ 6',
    step('מחברים את ההספקים המרוכבים',
      'כל מכפלה בשורה המלאה היא הספק של ענף. מחברים בנפרד את הרכיבים הממשיים ואת המקדמים של j. כל שלושת ההספקים התגובתיים חיוביים.',
      r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad+U_{phC}\cdot I_{phC}^*\end{aligned}`,
      r`\begin{aligned}S&\approx(44+j33)\\&+(67.2+j43.40691)\\&+(26.25+j23.15032)\end{aligned}`,
      r`P=44+67.2+26.25=137.45\,\mathrm{kW}`,
      r`Q\approx33+43.40691+23.15032`,
      r`Q\approx99.557236\,\mathrm{kvar}`) +
    step('מוצאים את הזווית הקיימת',
      'ממירים את הסכום לצורה קוטבית. זווית הסכום תשמש בנוסחת השיפור. ממוצע של שלושת מקדמי ההספק אינו מתחשב בגודל העומסים.',
      r`S\approx(137.45+j99.557236)\,\mathrm{kVA}`,
      r`S\approx169.71784\angle35.916416^\circ\,\mathrm{kVA}`,
      r`\cos\varphi_{\text{קיים}}\approx\cos35.916416^\circ\approx0.810`)));

  add([
    [1, r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`],
    [1, r`\varphi_{\text{קיים}}\approx35.916416^\circ`],
    [1, r`\varphi_{\text{רצוי}}=\cos^{-1}(0.93)\approx21.565185^\circ`],
    [1, r`P\cdot\tan\varphi_{\text{רצוי}}\approx137.45\cdot\tan21.565185^\circ`],
    [1, r`Q_Y\approx54.323716\,\mathrm{kvar}`],
    [1, r`\begin{aligned}Q_C&\approx137.45\cdot(\tan35.916416^\circ\\&\qquad-\tan21.565185^\circ)\end{aligned}`],
    [1, r`Q_C\approx45.233520\,\mathrm{kvar}`],
    [1, r`Q_{C,1}=\frac{Q_C}{3}\approx\frac{45.233520}{3}`],
    [1, r`Q_{C,1}\approx15.078\,\mathrm{kvar}`]
  ], card(book + '16 · סעיף 5, הספק הקבל',
    step('מציבים את שתי הזוויות',
      'הזווית הקיימת שייכת להספק הכולל. את הזווית הרצויה מחשבים מהיעד 0.93 בסעיף ג׳. ההספק הפעיל נשאר קבוע.',
      r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,
      r`\varphi_{\text{קיים}}\approx35.916416^\circ`,
      r`\varphi_{\text{רצוי}}=\cos^{-1}(0.93)\approx21.565185^\circ`) +
    step('מבדילים בין ההספק שנותר להספק הסוללה',
      'המכפלה השנייה בנוסחה היא ההספק התגובתי שיישאר ברשת בכוכב. ההפרש בין האיברים הוא הספק הסוללה כולה. מחלקים בשלוש רק כדי לדעת כמה מספק קבל יחיד.',
      r`P\cdot\tan\varphi_{\text{רצוי}}\approx137.45\cdot\tan21.565185^\circ`,
      r`Q_Y\approx54.323716\,\mathrm{kvar}`,
      r`\begin{aligned}Q_C&\approx137.45\cdot(\tan35.916416^\circ\\&\qquad-\tan21.565185^\circ)\end{aligned}`,
      r`Q_C\approx45.233520\,\mathrm{kvar}`,
      r`Q_{C,1}=\frac{Q_C}{3}\approx\frac{45.233520}{3}`,
      r`Q_{C,1}\approx15.078\,\mathrm{kvar}`)));

  add([
    [1, r`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}`],
    [1, r`Q_C\approx45.233520\cdot1000=45233.520\,\mathrm{var}`],
    [1, r`U_{ph,Y}=\frac{400}{\sqrt3}\,\mathrm V`],
    [1, r`C\approx\frac{45233.520}{3\cdot2\pi\cdot50\cdot(400/\sqrt3)^2}`],
    [1, r`C\approx0.000899892285\,\mathrm F`],
    [1, r`C\approx0.000899892285\cdot10^6\,\mu\mathrm F`],
    [1, r`C\approx899.8923\,\mu\mathrm F\approx900\,\mu\mathrm F`]
  ], card(book + '16 · קיבול כל קבל בסוללה תלת־מופעית',
    step('בוחרים את מתח הקבל',
      'בכוכב כל קבל מקבל מתח מופעי. עמ׳ 16 מציג ערך מקורב של 230 וולט. כאן משתמשים במתח השלוב הנתון חלקי שורש שלוש ושומרים את התוצאה המדויקת.',
      r`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}`,
      r`Q_C\approx45.233520\cdot1000=45233.520\,\mathrm{var}`,
      r`U_{ph,Y}=\frac{400}{\sqrt3}\,\mathrm V`) +
    step('הגורם 3 כבר במכנה',
      'במונה מציבים את הספק הסוללה כולה בוואר. התדר 50 הרץ נתון בפתיח. מעלים בריבוע את מתח הקבל כולו ומכפילים את התוצאה בפרד במיליון לקבלת מיקרו־פרד.',
      r`C\approx\frac{45233.520}{3\cdot2\pi\cdot50\cdot(400/\sqrt3)^2}`,
      r`C\approx0.000899892285\,\mathrm F`,
      r`C\approx0.000899892285\cdot10^6\,\mu\mathrm F`,
      r`C\approx899.8923\,\mu\mathrm F\approx900\,\mu\mathrm F`)));

  add([
    [1, r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`],
    [1, r`U_{ph,\Delta}=400\,\mathrm V`],
    [1, r`\omega=2\pi\cdot f=2\pi\cdot50\,\mathrm{rad/s}`],
    [1, r`\begin{aligned}Q_{C\Delta}&\approx3\cdot400^2\cdot(2\pi\cdot50)\\&\quad\cdot0.000899892285\end{aligned}`],
    [1, r`Q_{C\Delta}\approx135700.56\,\mathrm{var}`],
    [1, r`Q_{C\Delta}\approx135.700560\,\mathrm{kvar}`],
    [1, r`3\cdot45.233520\approx135.70\,\mathrm{kvar}`]
  ], card(book + '16 · ההספק הקיבולי של סוללת הקבלים',
    step('משנים רק את החיבור',
      'במשולש כל קבל מחובר בין שני מופעים ומקבל 400 וולט. הקיבול והתדר נשארים כפי שהיו. מניחים לצורך השאלה שהקבלים מתאימים למתח הזה.',
      r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,
      r`U_{ph,\Delta}=400\,\mathrm V`,
      r`\omega=2\pi\cdot f=2\pi\cdot50\,\mathrm{rad/s}`) +
    step('בודקים את היחס אחרי ההצבה',
      'מציבים את הקיבול בפרד לפני עיגול. המתח גדל פי שורש שלוש ובנוסחה הוא בריבוע. התוצאה אמורה להיות פי שלושה מהספק הסוללה בכוכב.',
      r`\begin{aligned}Q_{C\Delta}&\approx3\cdot400^2\cdot(2\pi\cdot50)\\&\quad\cdot0.000899892285\end{aligned}`,
      r`Q_{C\Delta}\approx135700.56\,\mathrm{var}`,
      r`Q_{C\Delta}\approx135.700560\,\mathrm{kvar}`,
      r`3\cdot45.233520\approx135.70\,\mathrm{kvar}`)));

  add([
    [1, r`Q_{\Delta}=Q-Q_{C\Delta}`],
    [1, r`Q_{\Delta}\approx99.557236-135.700560`],
    [1, r`Q_{\Delta}\approx-36.143324\,\mathrm{kvar}`],
    [1, r`|Q_{\Delta}|\approx36.14<54.32\approx|Q_Y|`]
  ], card(book + '6 ו־16 · מאזן ההספק התגובתי לאחר שינוי החיבור',
    step('בוחרים סימן',
      'העומסים השראיים ולכן ההספק התגובתי שלהם חיובי. הסוללה קיבולית. מחסרים את גודל ההספק שלה מההספק של העומסים המקוריים. הסוללה במשולש מחליפה את הסוללה בכוכב.',
      r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,
      r`Q_{\Delta}=Q-Q_{C\Delta}`,
      r`Q_{\Delta}\approx99.557236-135.700560`,
      r`Q_{\Delta}\approx-36.143324\,\mathrm{kvar}`) +
    step('משווים את אורכי הצלעות',
      'באותו הספק פעיל, הקטנת הערך המוחלט של ההספק התגובתי מקרבת את הזווית לאפס. במקרה הזה המקדם עולה, והסימן השלילי מעיד שהוא מקדים.',
      r`|Q_{\Delta}|\approx36.14<54.32\approx|Q_Y|`)));

  add([
    [1, r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`],
    [1, r`S_{\Delta}=P+jQ_{\Delta}`],
    [1, r`S_{\Delta}\approx(137.45-j36.143324)\,\mathrm{kVA}`],
    [1, r`S_{\Delta}\approx142.12263\angle{-14.73275^\circ}\,\mathrm{kVA}`],
    [1, r`\cos\varphi_{\Delta}\approx\cos(-14.73275^\circ)`],
    [1, r`\cos\varphi_{\Delta}\approx0.96712`],
    [1, r`|S_{\Delta}|\cdot\cos\varphi_{\Delta}=P`],
    [1, r`\cos\varphi_{\Delta}=\frac{P}{|S_{\Delta}|}`],
    [1, r`\cos\varphi_{\Delta}\approx\frac{137.45}{142.12263}\approx0.967`]
  ], card(book + '6 · נוסחאות כלליות, הספקים',
    step('קוראים את הזווית מההספק המרוכב',
      'מחברים את ההספק הפעיל לרכיב התגובתי עם הסימן שמצאנו. בהמרה מגודל מלבני לצורה קוטבית קוראים את הזווית ומחשבים את הקוסינוס שלה.',
      r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
      r`S_{\Delta}=P+jQ_{\Delta}`,
      r`S_{\Delta}\approx(137.45-j36.143324)\,\mathrm{kVA}`,
      r`S_{\Delta}\approx142.12263\angle{-14.73275^\circ}\,\mathrm{kVA}`,
      r`\cos\varphi_{\Delta}\approx\cos(-14.73275^\circ)`,
      r`\cos\varphi_{\Delta}\approx0.96712`) +
    step('בודקים את הגודל ואת האופי',
      'בנוסחה המקורית גודל ההספק המדומה הוא הספק פעיל חלקי מקדם ההספק. כופלים בקוסינוס ומחלקים בגודל ההספק המדומה. הקוסינוס זהה לשתי זוויות מנוגדות. הסימן של Q קובע את האופי.',
      r`|S_{\Delta}|\cdot\cos\varphi_{\Delta}=P`,
      r`\cos\varphi_{\Delta}=\frac{P}{|S_{\Delta}|}`,
      r`\cos\varphi_{\Delta}\approx\frac{137.45}{142.12263}\approx0.967`)));

  add([
    [2, r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`],
    [2, r`\rho=\frac{1}{58}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`],
    [2, r`X_0=0.1\,\Omega/\mathrm{km}`]
  ], card(book + '6 · התנגדות סגולית מול הנתון בשאלון',
    step('באיזה ערך של ρ משתמשים?',
      'בעמ׳ 6 מוצג ערך ייחוס לנחושת. כאן מציבים את הנתון המפורש בשאלה, 1 חלקי 58.',
      r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('הצבה ובדיקה',
      'שומרים את ההיגב באוהם לקילומטר. בנוסחה בעמוד 7 כבר כלולה המרת האורך.',
      r`\rho=\frac{1}{58}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,
      r`X_0=0.1\,\Omega/\mathrm{km}`)));

  add([
    [2, r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`]
  ], card(book + '20 · סעיף 7, השורה הראשונה',
    step('מתי מחלקים במקדם ההספק?',
      'משתמשים בקשר התלת־מופעי של שורת הזרם המרבי בנקודת העבודה הנתונה. ההספק הכולל של שלושת המופעים הוא P בוואט או S בוולט־אמפר. מקדם ההספק מופיע רק בשבר של P.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('יישום בשאלה',
      'השורש של שלוש מתאים למתח השלוב. ב־B הגודל נתון ישירות באמפר.')));

  add([
    [2, r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`],
    [2, r`\varphi=\cos^{-1}(\mathrm{pf})`]
  ], card(book + '6 · זרמים, הצגה מרוכבת',
    step('איך קובעים את הזווית?',
      'בוחרים במחשבון מצב מרוכבים ומעלות. זווית מתח המופע היא אפס. הזרם מפגר בעומס השראי L ומקדים בעומס קיבולי C. קוסינוס הפוך נותן את גודל הזווית.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`) +
    step('הצבה ובדיקה',
      'בכתיב המלבני a הוא הרכיב הממשי ו־b הוא הרכיב המדומה עם הסימן. האות i במחשבון מייצגת את j.',
      r`\varphi=\cos^{-1}(\mathrm{pf})`)));

  add([
    [2, r`I_B=50\angle(-\cos^{-1}0.8)`],
    [2, r`\overline I_B\approx 50.00\angle -36.87^\circ\,\mathrm A`],
    [2, r`\overline I_B\approx(40-j30)\,\mathrm A`]
  ], card(book + '6 · זרם מרוכב',
    step('זרם הצרכן B',
      'ב־B נתונים 50 אמפר ומקדם הספק 0.8 השראי.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`) +
    step('הצבה ובדיקה',
      'במצב מעלות מקלידים את הגודל ואת הזווית עם הסימן המתאים. שומרים את התוצאה המלאה וממירים להצגה מלבנית לחיבור הזרמים.',
      r`I_B=50\angle(-\cos^{-1}0.8)`,
      r`\overline I_B\approx 50.00\angle -36.87^\circ\,\mathrm A`,
      r`\overline I_B\approx(40-j30)\,\mathrm A`)));

  add([
    [2, r`P_C=7.5\cdot1000=7500\,\mathrm{W}`],
    [2, r`I_C=\frac{7500\angle(\cos^{-1}0.6)}{\sqrt3\cdot400\cdot0.6}`],
    [2, r`\overline I_C\approx 18.04\angle 53.13^\circ\,\mathrm A`],
    [2, r`\overline I_C\approx(10.82532+j14.43376)\,\mathrm A`]
  ], card(book + '6 · זרם מרוכב ועמ׳ 20 · הספק תלת־מופעי',
    step('זרם הצרכן C',
      'ב־C נתונים 7.5 קילוואט ומקדם הספק 0.6 קיבולי. קודם ממירים לוואט.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('הצבה ובדיקה',
      'במצב מעלות מקלידים את הגודל ואת הזווית עם הסימן המתאים. שומרים את התוצאה המלאה וממירים להצגה מלבנית לחיבור הזרמים.',
      r`P_C=7.5\cdot1000=7500\,\mathrm{W}`,
      r`I_C=\frac{7500\angle(\cos^{-1}0.6)}{\sqrt3\cdot400\cdot0.6}`,
      r`\overline I_C\approx 18.04\angle 53.13^\circ\,\mathrm A`,
      r`\overline I_C\approx(10.82532+j14.43376)\,\mathrm A`)));

  add([
    [2, r`P_D=10.5\cdot1000=10500\,\mathrm{W}`],
    [2, r`I_D=\frac{10500\angle(\cos^{-1}0.707)}{\sqrt3\cdot400\cdot0.707}`],
    [2, r`\overline I_D\approx 21.44\angle 45.01^\circ\,\mathrm A`],
    [2, r`\overline I_D\approx(15.15544+j15.16002)\,\mathrm A`]
  ], card(book + '6 · זרם מרוכב ועמ׳ 20 · הספק תלת־מופעי',
    step('זרם הצרכן D',
      'ב־D מציבים 0.707 כפי שנדפס. שומרים את זווית הזרם בלי לעגל אותה ל־45 מעלות.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('הצבה ובדיקה',
      'במצב מעלות מקלידים את הגודל ואת הזווית עם הסימן המתאים. שומרים את התוצאה המלאה וממירים להצגה מלבנית לחיבור הזרמים.',
      r`P_D=10.5\cdot1000=10500\,\mathrm{W}`,
      r`I_D=\frac{10500\angle(\cos^{-1}0.707)}{\sqrt3\cdot400\cdot0.707}`,
      r`\overline I_D\approx 21.44\angle 45.01^\circ\,\mathrm A`,
      r`\overline I_D\approx(15.15544+j15.16002)\,\mathrm A`)));

  add([
    [2, r`S_E=41.5\cdot1000=41500\,\mathrm{VA}`],
    [2, r`I_E=\frac{41500\angle(-\cos^{-1}0.85)}{\sqrt3\cdot400}`],
    [2, r`\overline I_E\approx 59.90\angle -31.79^\circ\,\mathrm A`],
    [2, r`\overline I_E\approx(50.91508-j31.55433)\,\mathrm A`]
  ], card(book + '6 · זרם מרוכב ועמ׳ 20 · הספק תלת־מופעי',
    step('זרם הצרכן E',
      'ב־E נתון הספק מדומה של 41.5 קו״א. מקדם ההספק 0.85 קובע את הזווית בלבד.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('הצבה ובדיקה',
      'במצב מעלות מקלידים את הגודל ואת הזווית עם הסימן המתאים. שומרים את התוצאה המלאה וממירים להצגה מלבנית לחיבור הזרמים.',
      r`S_E=41.5\cdot1000=41500\,\mathrm{VA}`,
      r`I_E=\frac{41500\angle(-\cos^{-1}0.85)}{\sqrt3\cdot400}`,
      r`\overline I_E\approx 59.90\angle -31.79^\circ\,\mathrm A`,
      r`\overline I_E\approx(50.91508-j31.55433)\,\mathrm A`)));

  add([
    [2, r`I_{DE}=I_E`],
    [2, r`\overline I_{DE}\approx(50.91508-j31.55433)\,\mathrm A`],
    [2, r`I_{DE}\approx59.90009\,\mathrm A`]
  ], card(book + '6 · מבנה הרשת וחוק הזרמים בצומת',
    step('הזרם בקטע DE',
      'כש־CB1 פתוח, בקטע DE עובר רק זרם הצרכן E. בכל צעד שמאלה מוסיפים את זרם הצרכן שהסתעף.',
      r`I_{DE}=I_E`) +
    step('הצבה ובדיקה',
      'מחשבים את הגודל אחרי החיבור המרוכב. לצורך הבדיקה אפשר להעביר את הסכום להצגה קוטבית.',
      r`\overline I_{DE}\approx(50.91508-j31.55433)\,\mathrm A`,
      r`I_{DE}\approx59.90009\,\mathrm A`)));

  add([
    [2, r`I_{CD}=I_D+I_{DE}`],
    [2, r`\approx(15.15544+j15.16002)`],
    [2, r`\quad+(50.91508-j31.55433)`],
    [2, r`\overline I_{CD}\approx(66.07052-j16.39431)\,\mathrm A`],
    [2, r`I_{CD}\approx68.07413\,\mathrm A`]
  ], card(book + '6 · מבנה הרשת וחוק הזרמים בצומת',
    step('הזרם בקטע CD',
      'בצומת D מחברים בנפרד את הרכיבים הממשיים ואת הרכיבים המדומים. הרכיבים המדומים של D ושל E מנוגדים בסימנם.',
      r`I_{CD}=I_D+I_{DE}`) +
    step('הצבה ובדיקה',
      'מחשבים את הגודל אחרי החיבור המרוכב. לצורך הבדיקה אפשר להעביר את הסכום להצגה קוטבית.',
      r`\approx(15.15544+j15.16002)`,
      r`\quad+(50.91508-j31.55433)`,
      r`\overline I_{CD}\approx(66.07052-j16.39431)\,\mathrm A`,
      r`I_{CD}\approx68.07413\,\mathrm A`)));

  add([
    [2, r`I_{BC}=I_C+I_{CD}`],
    [2, r`\approx(10.82532+j14.43376)`],
    [2, r`\quad+(66.07052-j16.39431)`],
    [2, r`\overline I_{BC}\approx(76.89584-j1.96055)\,\mathrm A`],
    [2, r`I_{BC}\approx76.92083\,\mathrm A`]
  ], card(book + '6 · מבנה הרשת וחוק הזרמים בצומת',
    step('הזרם בקטע BC',
      'מוסיפים את הזרם הקיבולי של C. הרכיב המדומה של הסכום קרוב לאפס.',
      r`I_{BC}=I_C+I_{CD}`) +
    step('הצבה ובדיקה',
      'מחשבים את הגודל אחרי החיבור המרוכב. לצורך הבדיקה אפשר להעביר את הסכום להצגה קוטבית.',
      r`\approx(10.82532+j14.43376)`,
      r`\quad+(66.07052-j16.39431)`,
      r`\overline I_{BC}\approx(76.89584-j1.96055)\,\mathrm A`,
      r`I_{BC}\approx76.92083\,\mathrm A`)));

  add([
    [2, r`I_{AB}=I_B+I_{BC}`],
    [2, r`\approx(40.00000-j30.00000)`],
    [2, r`\quad+(76.89584-j1.96055)`],
    [2, r`\overline I_{AB}\approx(116.89584-j31.96055)\,\mathrm A`],
    [2, r`I_{AB}\approx121.18628\,\mathrm A`]
  ], card(book + '6 · מבנה הרשת וחוק הזרמים בצומת',
    step('הזרם בקטע AB',
      'ב־AB עוברים הזרמים של כל ארבעת הצרכנים. מוסיפים את זרם B לזרם BC.',
      r`I_{AB}=I_B+I_{BC}`) +
    step('הצבה ובדיקה',
      'מחשבים את הגודל אחרי החיבור המרוכב. לצורך הבדיקה אפשר להעביר את הסכום להצגה קוטבית.',
      r`\approx(40.00000-j30.00000)`,
      r`\quad+(76.89584-j1.96055)`,
      r`\overline I_{AB}\approx(116.89584-j31.96055)\,\mathrm A`,
      r`I_{AB}\approx121.18628\,\mathrm A`)));

  add([
    [2, r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`],
    [2, r`\Delta U_{lim}=\frac{3\cdot400}{100}`],
    [2, r`\Delta U_{lim}=0.03\cdot400=12\,V`]
  ], card(book + '6 · סעיף 2.1, מפל מתח באחוזים',
    step('ממירים 3% למתח',
      'שלושת האחוזים מותרים לכל הדרך מ־A עד E. כופלים את שני האגפים במתח ומחלקים ב־100.',
      r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`) +
    step('הצבה ובדיקה',
      'הגבול מחושב בוולטים של מתח קווי.',
      r`\Delta U_{lim}=\frac{3\cdot400}{100}`,
      r`\Delta U_{lim}=0.03\cdot400=12\,V`)));

  add([
    [2, r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`],
    [2, r`\Delta U=\sqrt3\cdot(R_L I\cos\varphi+X_L I\sin\varphi)`]
  ], card(book + '6 · סעיף 2.1, קנאפ ברשת תלת־מופעית',
    step('מפרידים את תרומת ההיגב',
      'בכל קטע מציבים את זרם הקטע. ההתנגדות וההיגב הם של מוליך מופע אחד. פותחים את הסוגריים ומזהים את שני רכיבי הזרם.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('הצבה ובדיקה',
      'אחרי הכפל מתקבל חיבור של התרומה הפעילה והתרומה ההיגבית.',
      r`\Delta U=\sqrt3\cdot(R_L I\cos\varphi+X_L I\sin\varphi)`)));

  add([
    [2, r`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`],
    [2, r`I_a=a,\qquad I_r=-b`],
    [2, r`\Delta U_k=\sqrt3\cdot(R_k a_k-X_k b_k)`]
  ], card(book + '6 · החלק האקטיבי והריאקטיבי של הזרם',
    step('איך מתקבל הסימן?',
      'בעמ׳ 7 מופיעה הוראת סימן למפל הריאקטיבי. אם רושמים את הזרם בצורה a+jb, לתוך טבלת המפל מציבים את b בסימן הפוך פעם אחת. ב־AB לדוגמה מציבים 31.96055 אמפר חיוביים.',
      r`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`) +
    step('הצבה ובדיקה',
      'הגדלים בטבלה מתייחסים לזרם הכולל בקטע. הרכיב המדומה ב־AB הוא שלילי ולכן ההיגב מגדיל את המפל.',
      r`I_a=a,\qquad I_r=-b`,
      r`\Delta U_k=\sqrt3\cdot(R_k a_k-X_k b_k)`)));

  add([
    [2, r`\Delta U=\Delta U_a+\Delta U_r`]
  ], card(book + '7 · מפל מתח בוולטים',
    step('מפל פעיל ומפל היגבי',
      'ההיגב ליחידת אורך נתון לפני בחירת החתכים. מחשבים את תרומתו ומחסרים אותה מהמפל המותר.',
      r`\Delta U=\Delta U_a+\Delta U_r`) +
    step('יישום בשאלה',
      'אותו מתח נקוב משמש את שתי התרומות. בסעיף ב׳ מחשבים מחדש רק את התרומה שמשתנה בבחירת החתכים.')));

  add([
    [2, r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`],
    [2, r`\sum_{1}^{n}I_{ri}\cdot l_i=-\sum_{1}^{n}b_i\cdot l_i`],
    [2, r`-\sum lb\approx60(31.96055)+25(1.96055)`],
    [2, r`\quad+35(16.39431)+45(31.55433)`],
    [2, r`\approx3960.39257\,\mathrm{A\cdot m}`],
    [2, r`\Delta U_r\approx\frac{\sqrt3\cdot0.1}{1000}\cdot3960.39257`],
    [2, r`\Delta U_X=\sqrt3\cdot0.0001\cdot3960.39257`],
    [2, r`\approx0.68596\,\mathrm V\approx0.686\,\mathrm V`]
  ], card(book + '7 · מפל מתח בוולטים, תלת־פאזית, זרמי קטעים, עמודה ריאקטיבית',
    step('למה מופיע 1,000 במכנה?',
      'האורכים במטרים וההיגב באוהם לקילומטר. מציבים 0.1 בנוסחה המלאה. בכל ארבעת הקטעים הרכיב המדומה שלילי.',
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`) +
    step('הצבה ובדיקה',
      'ΔUX מסמן כאן את ΔUr. הכפל ב־0.0001 מדגים את ההמרה לאוהם למטר שכבר נכללת בנוסחה.',
      r`\sum_{1}^{n}I_{ri}\cdot l_i=-\sum_{1}^{n}b_i\cdot l_i`,
      r`-\sum lb\approx60(31.96055)+25(1.96055)`,
      r`\quad+35(16.39431)+45(31.55433)`,
      r`\approx3960.39257\,\mathrm{A\cdot m}`,
      r`\Delta U_r\approx\frac{\sqrt3\cdot0.1}{1000}\cdot3960.39257`,
      r`\Delta U_X=\sqrt3\cdot0.0001\cdot3960.39257`,
      r`\approx0.68596\,\mathrm V\approx0.686\,\mathrm V`)));

  add([
    [2, r`\Delta U_a=\Delta U-\Delta U_r`],
    [2, r`\Delta U_R=12-0.686=11.314\,V`]
  ], card(book + '7 · סכום המפלים בוולטים',
    step('החלק שנשאר להתנגדות',
      'מבודדים את המפל הפעיל. בפתרון מסמנים אותו גם באינדקס R.',
      r`\Delta U=\Delta U_a+\Delta U_r`) +
    step('הצבה ובדיקה',
      'החלק הפעיל מקבל את היתרה לאחר חיסור המפל הריאקטיבי. שני הערכים בוולטים.',
      r`\Delta U_a=\Delta U-\Delta U_r`,
      r`\Delta U_R=12-0.686=11.314\,V`)));

  add([
    [2, r`\Delta U_{r\%}=\frac{\sqrt3\cdot X_0}{10\cdot U_n}\cdot\sum_{1}^{n} I_{ri}\cdot l_i`],
    [2, r`\Delta U_{r\%}\approx\frac{\sqrt3\cdot0.1}{10\cdot400}\cdot3960.39257`],
    [2, r`\approx0.17149\%`]
  ], card(book + '7 · מפל מתח באחוזים, תלת־פאזית, זרמי קטעים',
    step('מחשבים ישירות באחוזים',
      'משתמשים באותו סכום משוקלל. בטבלת האחוזים גורם ההמרה הוא 10 במכנה. בדיקה חלופית היא חלוקת המפל בוולטים ב־400 וכפל במאה.',
      r`\Delta U_{r\%}=\frac{\sqrt3\cdot X_0}{10\cdot U_n}\cdot\sum_{1}^{n} I_{ri}\cdot l_i`) +
    step('הצבה ובדיקה',
      'מתקבל החלק ההיגבי באחוזים. נחסר אותו מהגבול המותר.',
      r`\Delta U_{r\%}\approx\frac{\sqrt3\cdot0.1}{10\cdot400}\cdot3960.39257`,
      r`\approx0.17149\%`)));

  add([
    [2, r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`],
    [2, r`\Delta U_{a\%}\approx3-0.17149=2.82851\%`]
  ], card(book + '6 · סעיף 2.1, מפל מתח אקטיבי',
    step('מה נכנס לחישוב הצפיפות?',
      'מחסרים אחוזים מאחוזים. בהצבה הבאה משתמשים בערך המספרי של האחוז.',
      r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`) +
    step('הצבה ובדיקה',
      'באחוזים המפל הכולל שווה לסכום שתי התרומות.',
      r`\Delta U_{a\%}\approx3-0.17149=2.82851\%`)));

  add([
    [2, r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`]
  ], card(book + '10 · סעיף 2.4, צפיפות זרם אחידה ברשת תלת־מופעית',
    step('למה צריך את המקדם של כל קטע?',
      'צפיפות הזרם j נמדדת באמפר לממ״ר. נסמן אותה גם ב־J כדי להבדיל מהיחידה המדומה. במכנה מופיע מקדם ההספק של זרם הקטע כולו.',
      r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`) +
    step('יישום בשאלה',
      'בסעיף הזה כל מילימטר רבוע מעביר אותו מספר אמפר. הגורם 100 במכנה מתאים להצבת אחוזים במונה.')));

  add([
    [2, r`I_{ai}=I_i\cdot\cos\varphi_i`],
    [2, r`\cos\varphi_i=\frac{I_{ai}}{I_i}=\frac{a_i}{\lvert I_i\rvert}`],
    [2, r`\sum(l_i\cdot\cos\varphi_i)\approx`],
    [2, r`60\frac{116.89584}{121.18628}+25\frac{76.89584}{76.92083}`],
    [2, r`\quad+35\frac{66.07052}{68.07413}+45\frac{50.91508}{59.90009}`],
    [2, r`\approx155.09\,\mathrm m`]
  ], card(book + '6 · הזרם הפעיל ועמ׳ 10 · מכנה הצפיפות',
    step('משקללים את אורכי הקטעים',
      'מחלקים את הרכיב הממשי בגודל זרם הקטע. מציבים לפני העיגול ומכפילים באורך המתאים.',
      r`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`) +
    step('הצבה ובדיקה',
      'לדוגמה ב־AB מקדם ההספק הוא כ־0.965. המקדם 0.8 שנתון לצרכן B לבדו אינו מתאר את שאר הצרכנים.',
      r`I_{ai}=I_i\cdot\cos\varphi_i`,
      r`\cos\varphi_i=\frac{I_{ai}}{I_i}=\frac{a_i}{\lvert I_i\rvert}`,
      r`\sum(l_i\cdot\cos\varphi_i)\approx`,
      r`60\frac{116.89584}{121.18628}+25\frac{76.89584}{76.92083}`,
      r`\quad+35\frac{66.07052}{68.07413}+45\frac{50.91508}{59.90009}`,
      r`\approx155.09\,\mathrm m`)));

  add([
    [2, r`J=\frac{2.8285\cdot400}{\sqrt3\cdot100\cdot(1/58)\cdot155.09}`],
    [2, r`\approx2.442914\,\mathrm{A/mm^2}`],
    [2, r`\approx2.443\,A/mm^2`]
  ], card(book + '10 · סעיף 2.4, רשת תלת־מופעית',
    step('הצבה לצפיפות הזרם',
      'הגורם 100 כבר מופיע במכנה. מקלידים את המכנה כולו בסוגריים ושומרים את הצפיפות המלאה במחשבון.',
      r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`) +
    step('הצבה ובדיקה',
      'מציבים את הסכום המשוקלל במטרים ואת החלק הפעיל באחוזים. את החתכים מחשבים עם מלוא הדיוק.',
      r`J=\frac{2.8285\cdot400}{\sqrt3\cdot100\cdot(1/58)\cdot155.09}`,
      r`\approx2.442914\,\mathrm{A/mm^2}`,
      r`\approx2.443\,A/mm^2`)));

  add([
    [2, r`A_i=\frac{I_i}{j}`],
    [2, r`A_{AB}\approx\frac{121.18628}{2.442914}\approx49.61\,\mathrm{mm^2}`],
    [2, r`A_{BC}\approx\frac{76.92083}{2.442914}\approx31.49\,\mathrm{mm^2}`],
    [2, r`A_{CD}\approx\frac{68.07413}{2.442914}\approx27.87\,\mathrm{mm^2}`],
    [2, r`A_{DE}\approx\frac{59.90009}{2.442914}\approx24.52\,\mathrm{mm^2}`]
  ], card(book + '10 · סעיף 2.4, שטח החתך של כל קטע',
    step('שטחי החתך המחושבים',
      'מחלקים את גודל הזרם של כל קטע בצפיפות המשותפת. A בנוסחאון ו־F בטבלת הבחירה מסמנים שטח חתך של מוליך יחיד.',
      r`A_i=\frac{I_i}{j}`) +
    step('הצבה ובדיקה',
      'כאשר הצפיפות קבועה, הקטע בעל הזרם הגבוה ביותר דורש את שטח החתך הגדול ביותר.',
      r`A_{AB}\approx\frac{121.18628}{2.442914}\approx49.61\,\mathrm{mm^2}`,
      r`A_{BC}\approx\frac{76.92083}{2.442914}\approx31.49\,\mathrm{mm^2}`,
      r`A_{CD}\approx\frac{68.07413}{2.442914}\approx27.87\,\mathrm{mm^2}`,
      r`A_{DE}\approx\frac{59.90009}{2.442914}\approx24.52\,\mathrm{mm^2}`)));

  add([
    [2, r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`],
    [2, r`R_i=\frac{\rho}{A_i}\cdot l_i`],
    [2, r`R_{AB}=\frac{1/58}{50}\cdot60\approx0.020690\,\Omega`],
    [2, r`R_{BC}=\frac{1/58}{35}\cdot25\approx0.012315\,\Omega`],
    [2, r`R_{CD}=\frac{1/58}{35}\cdot35\approx0.017241\,\Omega`],
    [2, r`R_{DE}=\frac{1/58}{25}\cdot45\approx0.031034\,\Omega`]
  ], card(book + '8 · התנגדות כוללת בחתך אחיד',
    step('מציבים קטע אחד בכל פעם',
      'כל קטע בפני עצמו אחיד. לכן בסכום האורכים נשאר באותו חישוב אורך אחד. כופלים באורך ובהתנגדות הסגולית ומחלקים בשטח החתך.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`) +
    step('הצבה ובדיקה',
      'ב־BC וב־CD נבחר אותו חתך. ההתנגדות ב־CD גדולה יותר מפני שהוא ארוך יותר.',
      r`R_i=\frac{\rho}{A_i}\cdot l_i`,
      r`R_{AB}=\frac{1/58}{50}\cdot60\approx0.020690\,\Omega`,
      r`R_{BC}=\frac{1/58}{35}\cdot25\approx0.012315\,\Omega`,
      r`R_{CD}=\frac{1/58}{35}\cdot35\approx0.017241\,\Omega`,
      r`R_{DE}=\frac{1/58}{25}\cdot45\approx0.031034\,\Omega`)));

  add([
    [2, r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_1^n I_{ai}\cdot l_i`],
    [2, r`\Delta U_{a,i}=\frac{\sqrt3\cdot\rho}{A_i}\cdot I_{ai}\cdot l_i`],
    [2, r`\Delta U_a=\sqrt3\sum_i R_i I_{ai}`],
    [2, r`\Delta U_a\approx\frac{\sqrt3}{58}\left(\frac{60\cdot116.89584}{50}+\frac{25\cdot76.89584}{35}\right.`],
    [2, r`{}+\left.\frac{35\cdot66.07052}{35}+\frac{45\cdot50.91508}{25}\right)`],
    [2, r`\Delta U_R=\sqrt3(2.419+0.947`],
    [2, r` \quad+1.139+1.580)=10.54\,V`]
  ], card(book + '7 · מפל מתח בוולטים, תלת־פאזית, זרמי קטעים, עמודה אקטיבית',
    step('איך בודקים ארבעה חתכים שונים?',
      'מיישמים את שורת החתך האחיד על כל קטע בנפרד ומחברים. מציבים את הרכיב הפעיל של זרם הקטע. ההיגב נשאר כפי שהיה בסעיף א׳.',
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_1^n I_{ai}\cdot l_i`) +
    step('הצבה ובדיקה',
      'בכל אחד מארבעת האיברים משתנה שטח החתך לפי הטבלה. בתוצאה האחרונה R מסמן את התרומה הפעילה.',
      r`\Delta U_{a,i}=\frac{\sqrt3\cdot\rho}{A_i}\cdot I_{ai}\cdot l_i`,
      r`\Delta U_a=\sqrt3\sum_i R_i I_{ai}`,
      r`\Delta U_a\approx\frac{\sqrt3}{58}\left(\frac{60\cdot116.89584}{50}+\frac{25\cdot76.89584}{35}\right.`,
      r`{}+\left.\frac{35\cdot66.07052}{35}+\frac{45\cdot50.91508}{25}\right)`,
      r`\Delta U_R=\sqrt3(2.419+0.947`,
      r` \quad+1.139+1.580)=10.54\,V`)));

  add([
    [2, r`\Delta U=10.54+0.686\approx11.23\,V`],
    [2, r`100\cdot11.23/400\approx2.81\%<3\%`]
  ], card(book + '7 · סכום המפלים ועמ׳ 6 · מפל באחוזים',
    step('בדיקת 3%',
      'לאחר הוספת הרכיב ההיגבי משווים את המפל לגבול שנקבע בסעיף א׳.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`) +
    step('הצבה ובדיקה',
      'מחלקים במתח הנקוב ומשווים עם נתון השאלה. התוצאה מקיימת את המגבלה.',
      r`\Delta U=10.54+0.686\approx11.23\,V`,
      r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,
      r`100\cdot11.23/400\approx2.81\%<3\%`)));

  add([
    [2, r`\Delta U_{25}=\Delta U_{35}+\sqrt3\cdot\rho\cdot l_{CD}`],
    [2, r`\quad\cdot I_{a,CD}\left(\frac1{25}-\frac1{35}\right)`],
    [2, r`\approx11.22514+\frac{\sqrt3}{58}\cdot35\cdot66.07052`],
    [2, r`\quad\cdot\left(\frac1{25}-\frac1{35}\right)\approx12.01436\,\mathrm V`],
    [2, r`\Delta U_{25\%}\approx\frac{12.01436}{400}\cdot100`],
    [2, r`\approx3.00359\%>3\%`]
  ], card(book + '7 · מפל פעיל לפי זרמי קטעים',
    step('למה 25 ממ״ר ב־CD אינם מספיקים?',
      'לבדיקה בלבד מחליפים את 35 ב־25 רק במכנה של CD. ההיגב נשאר זהה. מחשבים לפני עיגול.',
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_1^n I_{ai}\cdot l_i`) +
    step('הצבה ובדיקה',
      'ההפרש הוא כ־14 מיליוולט מעבר ל־12 וולט. עיגול לשתי ספרות באחוזים עלול להסתיר את החריגה.',
      r`\Delta U_{25}=\Delta U_{35}+\sqrt3\cdot\rho\cdot l_{CD}`,
      r`\quad\cdot I_{a,CD}\left(\frac1{25}-\frac1{35}\right)`,
      r`\approx11.22514+\frac{\sqrt3}{58}\cdot35\cdot66.07052`,
      r`\quad\cdot\left(\frac1{25}-\frac1{35}\right)\approx12.01436\,\mathrm V`,
      r`\Delta U_{25\%}\approx\frac{12.01436}{400}\cdot100`,
      r`\approx3.00359\%>3\%`)));

  add([
    [2, r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`]
  ], card(book + '9 · סעיף 2.2, הפסדי הספק ברשת תלת־מופעית',
    step('איזה זרם מחמם את המוליך?',
      'המסלול AC כולל רק את AB ואת BC. זרמי הצרכנים שמעבר ל־C כבר נכללים בזרמים האלה. מציבים את גודל הזרם כולו בריבוע וסופרים שלושה מוליכי מופע.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
    step('יישום בשאלה',
      'בביטוי הימני מציבים ישירות את האורך ואת החתך התקני. התוצאה בוואט.')));

  add([
    [2, r`\Delta P_{AB}=3\cdot121.186278^2\cdot\frac{(1/58)\cdot60}{50}`],
    [2, r`\approx911.55\,W`]
  ], card(book + '9 · סעיף 2.2, רשת תלת־מופעית',
    step('הפסד בקטע AB',
      'גודל הזרם מגיע מהסכום המרוכב של סעיף א׳. המכנה כולל את החתך התקני של AB.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
    step('הצבה ובדיקה',
      'הגורם 3 סופר את שלושת המופעים.',
      r`\Delta P_{AB}=3\cdot121.186278^2\cdot\frac{(1/58)\cdot60}{50}`,
      r`\approx911.55\,W`)));

  add([
    [2, r`\Delta P_{BC}=3\cdot76.920828^2\cdot\frac{(1/58)\cdot25}{35}`],
    [2, r`\approx218.60\,W`]
  ], card(book + '9 · סעיף 2.2, רשת תלת־מופעית',
    step('הפסד בקטע BC',
      'גודל הזרם מגיע מהסכום המרוכב של סעיף א׳. המכנה כולל את החתך התקני של BC.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
    step('הצבה ובדיקה',
      'בקטע השני הגודל וההתנגדות קטנים יותר ולכן מתקבל הפסד קטן יותר.',
      r`\Delta P_{BC}=3\cdot76.920828^2\cdot\frac{(1/58)\cdot25}{35}`,
      r`\approx218.60\,W`)));

  add([
    [2, r`\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}`],
    [2, r`\Delta P_{AC}\approx3\cdot\frac1{58}\cdot\left(\frac{121.186278^2\cdot60}{50}\right.`],
    [2, r`{}\left.+\frac{76.920828^2\cdot25}{35}\right)`],
    [2, r`\Delta P_{AC}=911.55+218.60\approx1130.15\,W`],
    [2, r`\Delta P_{AC}\approx1.13\,\mathrm{kW}`]
  ], card(book + '10 · שטחי חתך לא אחידים, רשת תלת־מופעית',
    step('הפסד כולל עד C',
      'בשורת החתכים השונים לכל קטע מכנה משלו. מציבים שני איברים בלבד ובודקים את סכום ההפסדים.',
      r`\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}`) +
    step('הצבה ובדיקה',
      'מחלקים את התוצאה ב־1,000 כדי לעבור מוואט לקילוואט.',
      r`\Delta P_{AC}\approx3\cdot\frac1{58}\cdot\left(\frac{121.186278^2\cdot60}{50}\right.`,
      r`{}\left.+\frac{76.920828^2\cdot25}{35}\right)`,
      r`\Delta P_{AC}=911.55+218.60\approx1130.15\,W`,
      r`\Delta P_{AC}\approx1.13\,\mathrm{kW}`)));

  add([
    [2, r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`]
  ], card(book + '8 · שני מקורות מתח, השבר הראשון לפי עכבות',
    step('מה נכנס למונה?',
      'בשבר המודפס כל זרם צרכן מוכפל בעכבה ממנו עד המקור הנגדי. במכנה נמצאת העכבה של כל הקו. העמוד עוסק בחתך אחיד. כאן נפתח את שיטת העכבות לקטעים בעלי חתכים שונים ונבדוק אותה לפי חוק המתחים.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`) +
    step('יישום בשאלה',
      'מעמידים את U₁ בימין ואת U₂ בשמאל. שלושת צרכני הביניים A, B, C באיור הנוסחאון מתאימים לפי הסדר ל־D, C, B בשאלון. הצרכן E יושב ישירות על המקור הימני.')));

  add([
    [2, r`Z_\Sigma=R_\Sigma+jX_\Sigma`],
    [2, r`X_\Sigma=0\quad\Rightarrow\quad Z_\Sigma=R_\Sigma`],
    [2, r`R_\Sigma=R_{DE}+R_{CD}+R_{BC}+R_{AB}`],
    [2, r`R_\Sigma\approx0.03103448+0.01724138`],
    [2, r`\quad+0.01231527+0.02068966`],
    [2, r`\approx0.08128079\,\Omega`]
  ], card(book + '8 · עכבת הקו בין המקורות',
    step('למה לא משתמשים רק באורכים?',
      'החתכים שונים ולכן ההתנגדות למטר משתנה. מציבים לכל קטע את התנגדותו מסעיף ב׳. בסכום מופיעות כל ארבע ההתנגדויות פעם אחת.',
      r`Z_\Sigma=R_\Sigma+jX_\Sigma`) +
    step('הצבה ובדיקה',
      'הסכום הוא של התנגדויות למופע יחיד. שומרים במחשבון את כל הספרות.',
      r`X_\Sigma=0\quad\Rightarrow\quad Z_\Sigma=R_\Sigma`,
      r`R_\Sigma=R_{DE}+R_{CD}+R_{BC}+R_{AB}`,
      r`R_\Sigma\approx0.03103448+0.01724138`,
      r`\quad+0.01231527+0.02068966`,
      r`\approx0.08128079\,\Omega`)));

  add([
    [2, r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+Z_{AB}\!+Z_{BC}\!+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`],
    [2, r`I_0=\frac{400-400}{\sqrt3\cdot0.08128079}=0\,\mathrm A`]
  ], card(book + '8 · זרם משלים, רשת תלת־מופעית',
    step('מה מתאפס כשהמתחים שווים?',
      'שני המקורות מסומנים 400 וולט. מניחים שהם שווים גם בזווית. הזרם המשלים בגלל הפרש המתחים מתאפס. המקור הימני עדיין משתתף בהזנת הצרכנים.',
      r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+Z_{AB}\!+Z_{BC}\!+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`) +
    step('הצבה ובדיקה',
      'I₀ הוא הזרם המשלים. H יסמן את כל הזרם שיוצא מהמקור הימני לאחר הסגירה.',
      r`I_0=\frac{400-400}{\sqrt3\cdot0.08128079}=0\,\mathrm A`)));

  add([
    [2, r`R_{DA}=R_{CD}+R_{BC}+R_{AB}`],
    [2, r`R_{DA}\approx0.05024631\,\Omega`],
    [2, r`R_{CA}=R_{BC}+R_{AB}\approx0.03300493\,\Omega`],
    [2, r`R_{BA}=R_{AB}\approx0.02068966\,\Omega`]
  ], card(book + '8 · התאמת השבר לפי עכבות',
    step('איזו התנגדות מתאימה לכל עומס?',
      'המקור הימני הוא U₁. הקצה הנגדי הוא A. נעקוב אחר המסלול מכל צרכן ל־A. האותיות A, B, C של עומסי הנוסחאון הן כאן D, C, B לפי הסדר.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`) +
    step('הצבה ובדיקה',
      'לצרכן E שמחובר ישירות לימין ההתנגדות הנגדית היא כל התנגדות הקו, ולכן המשקל שלו הוא 1.',
      r`R_{DA}=R_{CD}+R_{BC}+R_{AB}`,
      r`R_{DA}\approx0.05024631\,\Omega`,
      r`R_{CA}=R_{BC}+R_{AB}\approx0.03300493\,\Omega`,
      r`R_{BA}=R_{AB}\approx0.02068966\,\Omega`)));

  add([
    [2, r`H=\overline I_E+\frac{\begin{gathered}\overline I_D(R_{CD}+R_{BC}+R_{AB})\\{}+\overline I_C(R_{BC}+R_{AB})\\{}+\overline I_B R_{AB}\end{gathered}}{R_{DE}+R_{CD}+R_{BC}+R_{AB}}`],
    [2, r`N_D\approx(15.15544+j15.16002)\cdot0.05024631`],
    [2, r`N_C\approx(10.82532+j14.43376)\cdot0.03300493`],
    [2, r`N_B\approx(40-j30)\cdot0.02068966`],
    [2, r`N_D+N_C+N_B\approx1.94638+j0.61743\,\mathrm V`],
    [2, r`H\approx(50.91508-j31.55433)`],
    [2, r`\quad+\frac{1.94638+j0.61743}{0.08128079}`],
    [2, r`H\approx(74.86145-j23.95806)\,\mathrm A`]
  ], card(book + '8 · משקל כל צרכן לפי העכבה הנגדית',
    step('איך כוללים את E?',
      'נגדיר H כזרם שמספק המקור הימני כולו. מוסיפים את זרם E המקומי לשבר של שלושת צרכני הביניים. הזרם המשלים אפס. נכתוב את המכפלות במונה בנפרד כדי לשמור על הסימנים.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`) +
    step('הצבה ובדיקה',
      'כאשר מחלקים וולט באוהם מקבלים אמפר. שומרים את המספר המרוכב במחשבון לפני עיגול.',
      r`H=\overline I_E+\frac{\begin{gathered}\overline I_D(R_{CD}+R_{BC}+R_{AB})\\{}+\overline I_C(R_{BC}+R_{AB})\\{}+\overline I_B R_{AB}\end{gathered}}{R_{DE}+R_{CD}+R_{BC}+R_{AB}}`,
      r`N_D\approx(15.15544+j15.16002)\cdot0.05024631`,
      r`N_C\approx(10.82532+j14.43376)\cdot0.03300493`,
      r`N_B\approx(40-j30)\cdot0.02068966`,
      r`N_D+N_C+N_B\approx1.94638+j0.61743\,\mathrm V`,
      r`H\approx(50.91508-j31.55433)`,
      r`\quad+\frac{1.94638+j0.61743}{0.08128079}`,
      r`H\approx(74.86145-j23.95806)\,\mathrm A`)));

  add([
    [2, r`I_{U1}+I_{U2}=I_A+I_B+I_C`],
    [2, r`H+\overline I_{AB}^{\,\prime}=\overline I_B+\overline I_C+\overline I_D+\overline I_E`],
    [2, r`\overline I_{AB}^{\,\prime}=\overline I_{AB}-H`],
    [2, r`\overline I_{BC}^{\,\prime}=(\overline I_{AB}-H)-\overline I_B`],
    [2, r`\overline I_{BC}^{\,\prime}=\overline I_{BC}-H`],
    [2, r`I_{new}=I_{open}-H`]
  ], card(book + '8 · מאזן זרמים בשני מקורות',
    step('מיישמים את חוק הזרמים',
      'מאזן הזרמים בנוסחאון כולל שלושה צרכנים. מוסיפים את E למשוואה בשאלון. זרם המקור השמאלי קטן ב־H לעומת המצב הפתוח. אחרי כל הסתעפות מחסרים את אותו זרם צרכן בשני המצבים ולכן נשאר אותו הפרש.',
      r`I_{U1}+I_{U2}=I_A+I_B+I_C`) +
    step('הצבה ובדיקה',
      'גרש מסמן מצב סגור. הזרמים בהצבות הם מספרים מרוכבים אף כאשר בנוסחת המאזן אין קו עליון.',
      r`I_{U1}+I_{U2}=I_A+I_B+I_C`,
      r`H+\overline I_{AB}^{\,\prime}=\overline I_B+\overline I_C+\overline I_D+\overline I_E`,
      r`\overline I_{AB}^{\,\prime}=\overline I_{AB}-H`,
      r`\overline I_{BC}^{\,\prime}=(\overline I_{AB}-H)-\overline I_B`,
      r`\overline I_{BC}^{\,\prime}=\overline I_{BC}-H`,
      r`I_{new}=I_{open}-H`)));

  add([
    [2, r`\sum_i R_i\overline I_i^{\,\prime}=0`],
    [2, r`\sum R(I_{open}-H)=0`],
    [2, r`\sum R I_{open}-H\sum R=0`],
    [2, r`H\sum R=\sum R I_{open}`],
    [2, r`H=\frac{\sum RI_{open}}{\sum R}`]
  ], card(book + '8 · בדיקת ההתאמה לפי חוק המתחים',
    step('הקשר לחישוב שבהקלטה',
      'מתחי המקורות שווים. סכום מפלי המתח המרוכבים למופע בין הקצוות הוא אפס. מציבים את הזרם החדש בכל קטע, פותחים סוגריים ומוציאים את H מחוץ לסכום. כך מקבלים את אותה חלוקה גם בחתכים שונים.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`) +
    step('הצבה ובדיקה',
      'בכל איבר מופיע זרם הקטע לפני הסגירה, כולל החלק המדומה. אלו מכפלות מרוכבות למופע. לא מחברים כאן את גדלי מפלי המתח השלובים.',
      r`\sum_i R_i\overline I_i^{\,\prime}=0`,
      r`\sum R(I_{open}-H)=0`,
      r`\sum R I_{open}-H\sum R=0`,
      r`H\sum R=\sum R I_{open}`,
      r`H=\frac{\sum RI_{open}}{\sum R}`)));

  add([
    [2, r`\sum R I_{open}\approx(6.08480-j1.94733)\,\mathrm V`],
    [2, r`H=\frac{6.0848-j1.9473}{0.0812808}`],
    [2, r`=74.86-j23.96\,A`]
  ], card(book + '8 · הצבת זרמי הקטעים',
    step('בדיקה מספרית של H',
      'מחברים את המכפלות מהטבלה לפני עיגול. מחלקים את כל המונה בסכום ההתנגדויות. מתקבלת אותה תוצאה כמו בשקלול הצרכנים.',
      r`H=\frac{\sum RI_{open}}{\sum R}`) +
    step('הצבה ובדיקה',
      'במונה נשמר הסימן של הרכיב המדומה. המכנה ממשי כי הוזנח היגב הקו.',
      r`\sum R I_{open}\approx(6.08480-j1.94733)\,\mathrm V`,
      r`H=\frac{6.0848-j1.9473}{0.0812808}`,
      r`=74.86-j23.96\,A`)));

  add([
    [2, r`\overline I'_{AB}\approx(116.89584-j31.96055)`],
    [2, r`\quad-(74.86145-j23.95806)`],
    [2, r`\approx42.03-j8.00\,A`],
    [2, r`\overline I'_{AB}\approx 42.79\angle -10.78^\circ\,\mathrm A`]
  ], card(book + '8 · חלוקת זרמים וחוק הזרמים בצומת',
    step('זרם הקטע AB אחרי הסגירה',
      'מחסרים את המספר המרוכב בסוגריים. הסימן של הרכיב המדומה של H מתהפך בחיסור.',
      r`I_{new}=I_{open}-H`) +
    step('הצבה ובדיקה',
      'כיוון הייחוס לכל הזרמים הוא מ־A ל־E. במצב מרוכבים ומעלות עוברים לתצוגת גודל וזווית.',
      r`\overline I'_{AB}\approx(116.89584-j31.96055)`,
      r`\quad-(74.86145-j23.95806)`,
      r`\approx42.03-j8.00\,A`,
      r`\overline I'_{AB}\approx 42.79\angle -10.78^\circ\,\mathrm A`)));

  add([
    [2, r`\overline I'_{BC}\approx(76.89584-j1.96055)`],
    [2, r`\approx2.03+j22.00\,A`],
    [2, r`\overline I'_{BC}\approx 22.09\angle 84.72^\circ\,\mathrm A`]
  ], card(book + '8 · חלוקת זרמים וחוק הזרמים בצומת',
    step('זרם הקטע BC אחרי הסגירה',
      'ב־BC הרכיב הפעיל חיובי וקטן. הגודל כולל גם את הרכיב המדומה.',
      r`I_{new}=I_{open}-H`) +
    step('הצבה ובדיקה',
      'כיוון הייחוס לכל הזרמים הוא מ־A ל־E. במצב מרוכבים ומעלות עוברים לתצוגת גודל וזווית.',
      r`\overline I'_{BC}\approx(76.89584-j1.96055)`,
      r`\quad-(74.86145-j23.95806)`,
      r`\approx2.03+j22.00\,A`,
      r`\overline I'_{BC}\approx 22.09\angle 84.72^\circ\,\mathrm A`)));

  add([
    [2, r`\overline I'_{CD}\approx(66.07052-j16.39431)`],
    [2, r`\approx-8.79+j7.56\,A`],
    [2, r`\overline I'_{CD}\approx 11.60\angle 139.29^\circ\,\mathrm A`]
  ], card(book + '8 · חלוקת זרמים וחוק הזרמים בצומת',
    step('זרם הקטע CD אחרי הסגירה',
      'הרכיב הפעיל נעשה שלילי. ביחס לכיוון שנבחר, ההספק הפעיל מגיע מ־D ל־C.',
      r`I_{new}=I_{open}-H`) +
    step('הצבה ובדיקה',
      'כיוון הייחוס לכל הזרמים הוא מ־A ל־E. במצב מרוכבים ומעלות עוברים לתצוגת גודל וזווית.',
      r`\overline I'_{CD}\approx(66.07052-j16.39431)`,
      r`\quad-(74.86145-j23.95806)`,
      r`\approx-8.79+j7.56\,A`,
      r`\overline I'_{CD}\approx 11.60\angle 139.29^\circ\,\mathrm A`)));

  add([
    [2, r`\overline I'_{DE}\approx(50.91508-j31.55433)`],
    [2, r`\approx-23.95-j7.60\,A`],
    [2, r`\overline I'_{DE}\approx 25.12\angle -162.40^\circ\,\mathrm A`]
  ], card(book + '8 · חלוקת זרמים וחוק הזרמים בצומת',
    step('זרם הקטע DE אחרי הסגירה',
      'שני הרכיבים שליליים. בהמרה לקוטבי במחשבון שומרים את שני הסימנים.',
      r`I_{new}=I_{open}-H`) +
    step('הצבה ובדיקה',
      'כיוון הייחוס לכל הזרמים הוא מ־A ל־E. במצב מרוכבים ומעלות עוברים לתצוגת גודל וזווית.',
      r`\overline I'_{DE}\approx(50.91508-j31.55433)`,
      r`\quad-(74.86145-j23.95806)`,
      r`\approx-23.95-j7.60\,A`,
      r`\overline I'_{DE}\approx 25.12\angle -162.40^\circ\,\mathrm A`)));

  add([
    [2, r`H+\overline I'_{DE}=\overline I_E`],
    [2, r`(74.86145-j23.95806)+(-23.94637-j7.59627)`],
    [2, r`\approx(50.91508-j31.55433)\,\mathrm A`]
  ], card(book + '8 · מאזן הזרמים בצומת E',
    step('מה ההבדל בין H לבין הזרם ב־DE?',
      'המקור הימני מזין גם את E. בכיוון הייחוס שלנו זרם DE נכנס ל־E ולכן מחברים אותו ל־H כדי לשחזר את זרם הצרכן.',
      r`I_{new}=I_{open}-H`) +
    step('הצבה ובדיקה',
      'זו בדיקה לחישוב הזרמים ולכיוון הייחוס.',
      r`H+\overline I'_{DE}=\overline I_E`,
      r`(74.86145-j23.95806)+(-23.94637-j7.59627)`,
      r`\approx(50.91508-j31.55433)\,\mathrm A`)));

  add([
    [2, r`\begin{aligned}\Delta U_k&=\sqrt3\cdot I_k\\&\cdot(R_k\cos\varphi_k+0\cdot\sin\varphi_k)\end{aligned}`],
    [2, r`\Delta U_k=\sqrt3 R_k\,\Re(I_k)`]
  ], card(book + '6 · סעיף 2.1, קנאפ ברשת תלת־מופעית',
    step('כיצד משתנה המתח בכל קטע?',
      'משווים את שני המצבים באותו קירוב של סעיף ג׳, ללא היגב הקו. מציבים אפס רק במקום ההיגב. לפי עמ׳ 6 מכפלת גודל הזרם בקוסינוס היא הרכיב הממשי עם סימנו.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('הצבה ובדיקה',
      'לאחר הסגירה ההספק הפעיל מגיע ל־C משני הצדדים. מ־A עד C הרכיב הממשי חיובי, ואחרי C הוא שלילי.',
      r`\begin{aligned}\Delta U_k&=\sqrt3\cdot I_k\\&\cdot(R_k\cos\varphi_k+0\cdot\sin\varphi_k)\end{aligned}`,
      r`\Delta U_k=\sqrt3 R_k\,\Re(I_k)`)));

  add([
    [2, r`\Delta U_{AB}=\sqrt3\cdot0.02068966\cdot42.03439`],
    [2, r`\approx1.5063248\,\mathrm V`],
    [2, r`U_B\approx400-1.50632=398.49\,\mathrm V`]
  ], card(book + '6 · קנאפ בהזנחת היגב',
    step('המתח בנקודה B',
      'מחסרים את המפל בקטע AB ממתח המקור.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('הצבה ובדיקה',
      'המפל חיובי בכיוון משמאל לימין.',
      r`\Delta U_{AB}=\sqrt3\cdot0.02068966\cdot42.03439`,
      r`\approx1.5063248\,\mathrm V`,
      r`U_B\approx400-1.50632=398.49\,\mathrm V`)));

  add([
    [2, r`\Delta U_{BC}=\sqrt3\cdot0.01231527\cdot2.03439`],
    [2, r`\approx0.0433949\,\mathrm V`],
    [2, r`\Delta U_{AC}\approx1.5063248+0.0433949`],
    [2, r`\approx1.550\,V`],
    [2, r`U_{C}\approx400-1.55=398.45\,V`]
  ], card(book + '6 · קנאפ בהזנחת היגב',
    step('המתח בנקודה C',
      'ב־BC מציבים את הרכיב הממשי 2.03439 אמפר. הוא גורם למפל נוסף קטן עד C.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('הצבה ובדיקה',
      'הסכום עד C הוא המפל המרבי.',
      r`\Delta U_{BC}=\sqrt3\cdot0.01231527\cdot2.03439`,
      r`\approx0.0433949\,\mathrm V`,
      r`\Delta U_{AC}\approx1.5063248+0.0433949`,
      r`\approx1.550\,V`,
      r`U_{C}\approx400-1.55=398.45\,V`)));

  add([
    [2, r`\Delta U_{CD}=\sqrt3\cdot0.01724138\cdot(-8.79093)`],
    [2, r`\approx-0.2625230\,\mathrm V`],
    [2, r`U_D\approx398.45028+0.26252\approx398.71\,\mathrm V`]
  ], card(book + '6 · קנאפ בהזנחת היגב',
    step('המתח בנקודה D',
      'מפל שלילי ב־CD פירושו עלייה במתח כשמתקדמים ימינה.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('הצבה ובדיקה',
      'התוספת השלילית מקטינה את המפל המצטבר.',
      r`\Delta U_{CD}=\sqrt3\cdot0.01724138\cdot(-8.79093)`,
      r`\approx-0.2625230\,\mathrm V`,
      r`U_D\approx398.45028+0.26252\approx398.71\,\mathrm V`)));

  add([
    [2, r`\Delta U_{DE}=\sqrt3\cdot0.03103448\cdot(-23.94637)`],
    [2, r`\approx-1.2871966\,\mathrm V`],
    [2, r`U_E\approx398.71280+1.28720=400\,\mathrm V`]
  ], card(book + '6 · קנאפ בהזנחת היגב',
    step('המתח בנקודה E',
      'בקצה E חוזרים למתח המקור הימני. סכום כל המפלים החתומים הוא אפס.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('הצבה ובדיקה',
      'זהו המקור השני ולכן המתח צריך לחזור ל־400 וולט.',
      r`\Delta U_{DE}=\sqrt3\cdot0.03103448\cdot(-23.94637)`,
      r`\approx-1.2871966\,\mathrm V`,
      r`U_E\approx398.71280+1.28720=400\,\mathrm V`)));

  const digits=tLinePrecision;
  add([
    [4, r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`],
    [4, r`R =\frac{\rho\cdot l}{A},\quad \rho=\frac1\gamma,\quad A=F`],
    [4, r`R=\frac{l}{\gamma F}=\frac{15000}{34\cdot240}=1.838\,\Omega`],
    [4, r`X_l=x_0\cdot l`],
    [4, r`X=15\cdot0.35=5.25\,\Omega`],
    [4, r`C =C_0\cdot L`],
    [4, r`C=15\cdot0.25=3.75\,\mu F`]
  ], card(book + '9, 13 ו־23 · פרמטרים של קו למופע אחד',
    step('מוצאים את ההתנגדות מתוך שורת ההפסדים',
      'בעמ׳ 9 מחלקים את האיבר האמצעי והאיבר הימני בגורם המשותף. בעמ׳ 13 מציבים את ההיגב לקילומטר ואת אורך הקו בקילומטרים.',
      r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`R=\frac{\rho\cdot l}{A}`,
      r`X_l=x_0\cdot l`) +
    step('מתאימים את האורך ליחידות הנתון',
      'בהתנגדות נתונה מוליכות במטר לאוהם ולממ״ר, ולכן מציבים 15,000 מטר. ההתנגדות הסגולית היא ההופכי של המוליכות.',
      r`\rho=\frac1\gamma`,
      r`R=\frac{\rho l}{F}=\frac{l}{\gamma F}`,
      r`R=\frac{15000}{34\cdot240}\approx${digits.r}\,\Omega`) +
    step('מכפילים כל נתון ליחידת אורך באורך הקו',
      'ההיגב והקיבול נתונים לכל קילומטר, ולכן כאן מציבים 15. אלה נתונים למופע אחד; אין להכפיל בשלוש בתוך מעגל התמורה למופע.',
      r`X=x_0l_{\rm km}=0.35\cdot15=5.25\,\Omega`,
      r`C=C_0l_{\rm km}=0.25\cdot15=3.75\,\mathrm{\mu F}`)));

  add([
    [4, r`\frac{R}{2}+j\frac{X}{2}`],
    [4, r`\textcolor{#1d4e89}{Z_h}=\frac{R+jX}{2}`],
    [4, r`=\textcolor{#1d4e89}{0.91912+j2.625}\,\Omega`]
  ], card(book + '23 · מעגל תמורה T של קו',
      step('העכבה הכוללת מורכבת משני רכיבים',
        'ההתנגדות מתארת את החימום וההיגב את הרכיב ההשראתי. במודל T מחלקים את העכבה הטורית לשני חצאים שווים, משני צדי נקודת האמצע.',
        r`\underline Z=R+jX`,
        r`\underline Z_h=\frac{\underline Z}{2}=\frac R2+j\frac X2`) +
      step('מחלקים את שני הרכיבים באותו גורם',
        'האות h מסמנת חצי קו. הקיבול נשאר שלם באמצע; הוא אינו מתחלק בשתיים במודל T.',
        r`R_h=\frac{${digits.r}}{2}\approx${digits.rh}\,\Omega`,
        r`X_h=\frac{5.25}{2}=2.625\,\Omega`,
        r`\underline Z_h\approx${digits.rh}+j2.625\,\Omega`)));

  add([
    [4, r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`],
    [4, r`C=C_0\cdot10^{-6}\cdot L,\quad\omega=2\pi f`],
    [4, r`\underline I_c=j\omega C\underline V_m,\quad Y=\frac{\underline I_c}{\underline V_m}`],
    [4, r`\textcolor{#087066}{Y}=j2\pi f C`],
    [4, r`=j2\pi\cdot50\cdot3.75\cdot10^{-6}`],
    [4, r`=\textcolor{#087066}{j0.00117810}\,S`]
  ], card(book + '23 · קיבול קו ומוליכות מרוכבת של ענף הקבל',
    step('מגודל זרם הטעינה לזרם מרוכב',
      'מציבים במתח המופע המקומי את המתח במרכז הקו ומשתמשים בכל הקיבול.',
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
      r`C=C_0\cdot10^{-6}\cdot L,\quad\omega=2\pi f`,
      r`\underline I_c=j\omega C\underline V_m,\quad Y=\frac{\underline I_c}{\underline V_m}`) +
      step('מחליפים חלוקה בעכבה בכפל במוליכות',
        'לקבל אידיאלי עכבה בעלת חלק מדומה שלילי. ההופכי שלה נקרא מוליכות מרוכבת Y, ומאפשר לחשב זרם כ־Y כפול המתח על הקבל.',
        r`\underline Z_C=\frac1{j\omega C}`,
        r`\underline Y=\frac1{\underline Z_C}=j\omega C`,
        r`\underline I_C=\underline Y\underline V_m`) +
      step('מציבים תדר וקיבול ביחידות בסיס',
        'כפי שהוצהר בפתרון, משתמשים בהנחת תדר 50 הרץ משום שאינו מפורש בשאלה. ממירים את הקיבול למיליונית פאראד. יחידת Y היא סימנס.',
        r`\omega=2\pi f`,
        r`C=3.75\cdot10^{-6}\,\mathrm F`,
        r`\underline Y=j\,2\pi\cdot50\cdot3.75\cdot10^{-6}`,
        r`\underline Y\approx j${digits.y}\,\mathrm S`)));

  add([
    [4, r`U_{line}=\sqrt3\cdot U_{ph}`],
    [4, r`|V_r|=\frac{|U_r|}{\sqrt3}`],
    [4, r`V_r=\frac{22000}{\sqrt3}\mathopen{\angle}\underline{\quad 0^\circ\,}=12701.71\,V`]
  ], card(book + '3 ו־23 · מעבר למתח מופעי לצורך מודל T',
    step('הקשר במערכת מאוזנת',
      'הנוסחה בעמ׳ 3 קושרת את גדלי המתחים. כשבוחרים ייחוס חדש שומרים על הפרשי הזוויות.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
      step('מעגל התמורה מתאר מופע אחד',
        '22 קילו־וולט הוא המתח בין שני מופעים בעומס. במערכת סימטרית גודל המתח בין מופע לנקודת הכוכב קטן ממנו פי שורש שלוש.',
        r`|U_r|=\sqrt3\,|V_r|`,
        r`|V_r|=\frac{22000}{\sqrt3}\approx12701.7059\,\mathrm V`) +
      step('בוחרים ייחוס נוח לחישוב',
        'בסעיף ב׳ מתח המופע בעומס הוא הייחוס בזווית אפס. לכן הוא ממשי. בסעיף ג׳ עוברים לייחוס המתח הקווי; מסובבים אז את מערכת הצירים באופן עקבי.',
        r`\underline V_r=12701.7059\angle0^\circ\,\mathrm V`)));

  add([
    [4, r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [4, r`\lvert I_r\rvert=\frac{P_r}{\sqrt3 U_r\cos\varphi_r}`],
    [4, r`=\frac{10\cdot10^6}{\sqrt3\cdot22000\cdot0.83}=316.18\,A`],
    [4, r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`],
    [4, r`\varphi_r=\cos^{-1}0.83=33.90^\circ`],
    [4, r`\underline I_r=316.1831\angle(-33.9013^\circ)\,\mathrm A`],
    [4, r`\underline I_r\approx262.43-j176.36\,\mathrm A`]
  ], card(book + '20 ו־6 · זרם העומס התלת־מופעי ויחסו למתח',
    step('בוחרים את השוויון המתאים בעמ׳ 20',
      'ההספק הפעיל נתון, לכן במכנה מציבים גם את מקדם ההספק.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('מתחילים מהספק פעיל',
      'ההספק הנתון הוא עשרה מגוואט לכל שלושת המופעים. בנוסחת ההספק מופיעים המתח הקווי, זרם הקו ומקדם ההספק. מחלקים בגורמים שמכפילים את הזרם.',
      r`P_r=\sqrt3\,U_r|I_r|\cos\varphi_r`,
      r`|I_r|=\frac{P_r}{\sqrt3\,U_r\cos\varphi_r}`,
      r`|I_r|=\frac{10\cdot10^6}{\sqrt3\cdot22000\cdot0.83}`,
      r`|I_r|\approx316.1831\,\mathrm A`) +
    step('מוסיפים זווית לפי הנחת העומס',
      'במסלול הראשי הונח עומס השראתי כי אופי המקדם אינו מפורש בשאלה. הזרם מפגר אחרי מתח המופע שנבחר כאפס. קוסינוס הפוך נותן את זווית ההספק.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`\varphi_r=\arccos0.83\approx33.901262^\circ`,
      r`\underline I_r=316.1831\angle(-33.901262^\circ)\,\mathrm A`,
      r`\underline I_r\approx${digits.ir[0]}-j${digits.ir[1]}\,\mathrm A`)));

  add([
    [4, r`V_m=V_r+\textcolor{#1d4e89}{Z_h} I_r`],
    [4, r`\textcolor{#1d4e89}{Z_h} I_r=(\textcolor{#1d4e89}{0.91912+j2.625})`],
    [4, r`\qquad\cdot(262.43-j176.36)`],
    [4, r`=704.14+j526.79\,V`],
    [4, r`V_m=12701.71+704.14+j526.79`],
    [4, r`\approx13405.84+j526.79\,V`],
    [4, r`V_m\approx13416.19\angle2.2503^\circ\,\mathrm V`]
  ], card(book + '23 · החצי הימני במודל T; חוק אוהם וחוק המתחים',
    step('עוקבים מהעומס חזרה לאמצע',
      'הזרם בחצי הימני הוא זרם העומס. בכיוון הזרם מתח האמצע פחות מתח העומס שווה למפל על העכבה. כדי למצוא את מתח האמצע מעבירים את מתח העומס לאגף השני.',
      r`\underline V_m-\underline V_r=\underline Z_h\underline I_r`,
      r`\underline V_m=\underline V_r+\underline Z_h\underline I_r`) +
    step('כופלים שני מספרים מרוכבים',
      'כאן מפעילים חוק אוהם ולכן כופלים בזרם עצמו. פותחים סוגריים ומשתמשים בכך ש־j בריבוע הוא מינוס אחד. אין לזרוק את הרכיב המדומה של המפל.',
      r`j^2=-1`,
      r`\begin{aligned}(R+jX)(a+jb)={}&(Ra-Xb)\\&+j(Rb+Xa)\end{aligned}`,
      r`\underline Z_h\underline I_r\approx${digits.dr[0]}+j${digits.dr[1]}\,\mathrm V`) +
    step('מחברים למתח העומס',
      'מתח העומס ממשי בייחוס שנבחר. לכן מחברים אותו לחלק הממשי בלבד, ומשאירים את החלק המדומה של המפל.',
      r`\underline V_m\approx${digits.vr}+${digits.dr[0]}+j${digits.dr[1]}`,
      r`\underline V_m\approx${digits.vm[0]}+j${digits.vm[1]}\,\mathrm V`)));

  add([
    [4, r`I_c=\textcolor{#087066}{Y}V_m`],
    [4, r`=\textcolor{#087066}{j0.00117810}(13405.84+j526.79)`],
    [4, r`=-0.62+j15.79\,A`],
    [4, r`I_c\approx15.81\angle92.2503^\circ\,\mathrm A`]
  ], card(book + '23 · זרם הקיבול בנקודת האמצע של מודל T',
    step('מגודל זרם הטעינה לזרם מרוכב',
      'מציבים במתח המופע המקומי את המתח במרכז הקו ומשתמשים בכל הקיבול.',
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
      r`C=C_0\cdot10^{-6}\cdot L,\quad\omega=2\pi f`,
      r`\underline I_c=j\omega C\underline V_m,\quad Y=\frac{\underline I_c}{\underline V_m}`) +
      step('המתח על הקבל הוא מתח האמצע',
        'במודל T כל הקיבול מרוכז בין נקודת האמצע לנקודת הכוכב. לכן אין להשתמש כאן במתח העומס או במתח המקור. לפי חוק אוהם, הזרם הוא מתח חלקי עכבת הקבל.',
        r`\underline I_c=\frac{\underline V_m}{\underline Z_C}`,
        r`\underline Y=\frac1{\underline Z_C}`,
        r`\underline I_c=\underline Y\underline V_m`) +
      step('כפל ב־j מסובב את הזרם',
        'נכתוב את מתח האמצע כממשי ועוד מדומה. הכפל ב־j הופך את החלק המדומה של המתח לחלק ממשי שלילי בזרם. הזרם עדיין מקדים את המתח על הקבל בתשעים מעלות.',
        r`jB(a+jb)=-Bb+jBa`,
        r`B=${digits.y}\,\mathrm S`,
        r`\underline I_c\approx-${digits.ic[0]}+j${digits.ic[1]}\,\mathrm A`)));

  add([
    [4, r`I_s=I_r+I_c`],
    [4, r`=(262.43-j176.36)`],
    [4, r`\quad+(-0.62+j15.79)`],
    [4, r`\approx261.81-j160.56\,A`],
    [4, r`I_s\approx307.1243\angle(-31.5197^\circ)\,\mathrm A`]
  ], card(book + '23 · חוק הזרמים בצומת המרכזית של מודל T',
      step('זרם המקור מתפצל באמצע',
        'לחצי השמאלי נכנס זרם המקור. בנקודת האמצע הוא מתחלק לזרם הקבל ולזרם שממשיך אל העומס, ולכן זרם המקור הוא סכום זרמי שני הענפים.',
        r`\underline I_s-\underline I_r-\underline I_c=0`,
        r`\underline I_s=\underline I_r+\underline I_c`) +
      step('מחברים רכיבים עם הסימנים שלהם',
        'החלק המדומה החיובי של הקבל מקזז חלק מהחלק המדומה השלילי של העומס ההשראתי. גם החלק הממשי הקטן של זרם הקבל נכלל בסכום.',
        r`\operatorname{Re}(I_s)\approx262.431941-${digits.ic[0]}`,
        r`\operatorname{Im}(I_s)\approx-176.355336+${digits.ic[1]}`,
        r`\underline I_s\approx${digits.is[0]}-j${digits.is[1]}\,\mathrm A`,
        r`\underline I_s\approx307.12426\angle(-31.51969^\circ)\,\mathrm A`)));

  add([
    [4, r`V_s=V_m+\textcolor{#1d4e89}{Z_h} I_s`],
    [4, r`\textcolor{#1d4e89}{Z_h} I_s=(\textcolor{#1d4e89}{0.91912+j2.625})`],
    [4, r`\qquad\cdot(261.81-j160.56)`],
    [4, r`=662.11+j539.68\,V`],
    [4, r`V_s=(13405.84+j526.79)`],
    [4, r`\quad+(662.11+j539.68)`],
    [4, r`=14067.96+j1066.47\,V`],
    [4, r`V_s\approx14108.32\angle4.3352^\circ\,\mathrm V`]
  ], card(book + '23 · החצי השמאלי במודל T; חוק אוהם וחוק המתחים',
    step('בחצי הזה זורם זרם המקור',
      'שני חצאי העכבה שווים, אבל הזרמים בהם שונים בגלל ענף הקבל שבאמצע. כדי לחשב את החצי השמאלי משתמשים בזרם המקור שמצאנו עכשיו.',
      r`\Delta\underline V_s=\underline Z_h\underline I_s`,
      r`\Delta\underline V_s\approx${digits.ds[0]}+j${digits.ds[1]}\,\mathrm V`) +
    step('מוסיפים את המפל למתח האמצע',
      'מתקדמים נגד כיוון הזרם מן האמצע אל המקור, ולכן מוסיפים. כל המתחים בחלק הזה מופעיים ובאותו ייחוס זוויות.',
      r`\underline V_s-\underline V_m=\underline Z_h\underline I_s`,
      r`\underline V_s=\underline V_m+\underline Z_h\underline I_s`,
      r`\underline V_s\approx${digits.vs[0]}+j${digits.vs[1]}\,\mathrm V`,
      r`\underline V_s\approx14108.32099\angle4.335221^\circ\,\mathrm V`)));

  add([
    [4, r`\lvert U_s\rvert=\sqrt3\cdot14108.32`],
    [4, r`=24436.33\,V`]
  ], card(book + '3 · גודל המתח הקווי במערכת סימטרית',
    step('הקשר במערכת מאוזנת',
      'הנוסחה בעמ׳ 3 קושרת את גדלי המתחים. כשבוחרים ייחוס חדש שומרים על הפרשי הזוויות.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
      step('החישוב במודל נתן מתח מופעי',
        'הסימון V עם s הוא המתח של מופע אחד במקור. כדי להשוות לנתון 22 קילו־וולט בעומס, צריך לחזור למתח בין מופעים.',
        r`|U_s|=\sqrt3\,|V_s|`) +
      step('מגדילים את הגודל בלבד בשורה הזאת',
        'השורה מחשבת את גודל המתח הקווי. שינוי הייחוס הזוויתי של דיאגרמת המתחים מוסבר בנפרד בסעיף ג׳.',
        r`|U_s|\approx\sqrt3\cdot14108.32099`,
        r`|U_s|\approx24436.32877\,\mathrm V`,
        r`|U_s|\approx24.43633\,\mathrm{kV}`)));

  add([
    [4, r`S=U\cdot I^*`],
    [4, r`\varphi_s =\angle V_s-\angle I_s`],
    [4, r`\varphi_s=4.3352^\circ-(-31.5197^\circ)\approx35.8549^\circ`],
    [4, r`\cos\varphi_s=\cos35.8549^\circ\approx0.8105`]
  ], card(book + '3–4 ו־6 · מקדם הספק כהפרש בין מתח וזרם באותו צד',
    step('הזווית של מכפלת המתח בזרם הצמוד',
      'הצמדה הופכת את סימן זווית הזרם. לכן מחסרים את זווית הזרם מזווית המתח.',
      r`S=U\cdot I^*`) +
    step('גם מתח המקור שינה זווית',
      'מקדם ההספק במקור נקבע מהזווית שבין מתח המופע במקור לזרם המקור. זווית זרם המקור לבדה נמדדה ביחס למתח בעומס, ולכן אינה זווית ההספק במקור.',
      r`\varphi_s=\angle V_s-\angle I_s`,
      r`\varphi_s\approx4.335221^\circ-(-31.519686^\circ)`,
      r`\varphi_s\approx35.854907^\circ`) +
    step('מפעילים קוסינוס וקובעים אופי',
      'הזרם מאחור ביחס למתח המקור, ולכן המקדם מפגר. משנים את הייחוס של שני החצים יחד אם רוצים, וההפרש ביניהם יישאר זהה.',
      r`\mathrm{pf}_s=\cos\varphi_s`,
      r`\mathrm{pf}_s\approx0.8105029`)));

  add([
    [4, r`I_r=262.43+j176.36\,A`],
    [4, r`V_m=12479.98+j850.98\,V`],
    [4, r`I_s=261.43+j191.06\,A`],
    [4, r`V_s=12218.74+j1712.83\,V`],
    [4, r`\lvert U_s\rvert=21.37\,kV,\quad\lvert I_s\rvert=323.80\,A`],
    [4, r`\cos(7.98^\circ-36.16^\circ)\approx0.8815`],
    [4, r`\lvert S_s\rvert=11.99\,MVA`]
  ], card(book + '3, 6 ו־23 · בדיקת החלופה הקיבולית בגלל חוסר ציון האופי בשאלה 4',
    step('משנים את זווית העומס בלבד בתחילת החישוב',
      'ההספק הפעיל, גודל מקדם ההספק ומתח העומס נשמרים. בהנחת עומס קיבולי הזרם מקדים ולכן מחליפים את סימן הרכיב המדומה של זרם העומס לחיובי.',
      r`\underline I_r\approx262.431941+j176.355336\,\mathrm A`) +
    step('מחשבים מחדש את כל הדרך במודל T',
      'משתמשים באותן עכבות ובאותו קיבול, ומבצעים שוב את ארבע הפעולות. אי אפשר להסתפק בהחלפת סימן בתוצאה הסופית.',
      r`\underline V_m=\underline V_r+\underline Z_h\underline I_r`,
      r`\underline I_c=\underline Y\underline V_m`,
      r`\underline I_s=\underline I_r+\underline I_c`,
      r`\underline V_s=\underline V_m+\underline Z_h\underline I_s`) +
    step('מפרשים את התוצאה של החלופה',
      'מתח המקור נמוך ממתח העומס במקרה הזה. זרם המקור מקדים את המתח שלו, ולכן אופי המקדם מקדים. אלה תוצאות החלופה, ולא התוצאות של ההנחה ההשראתית הראשית.',
      r`|U_s|\approx21.37040\,\mathrm{kV}`,
      r`|I_s|\approx323.80315\,\mathrm A`,
      r`\varphi_s\approx7.979770^\circ-36.160099^\circ`,
      r`\mathrm{pf}_s\approx\cos(-28.180330^\circ)\approx0.8814656`,
      r`|S_s|=\sqrt3|U_s||I_s|\approx11.98545\,\mathrm{MVA}`)));

  add([
    [4, r`U_r=22\mathopen{\angle}\underline{\quad 0^\circ\,}\,kV`],
    [4, r`\Delta U_r=\frac{\sqrt3}{1000}(704.14+j526.79)`],
    [4, r`=1.220+j0.912\,kV`],
    [4, r`\Delta U_s=\frac{\sqrt3}{1000}(662.11+j539.68)`],
    [4, r`=1.147+j0.935\,kV`]
  ], card(book + '3 · מתח מופעי ומתח קווי; שינוי הייחוס שביקש סעיף ג׳ בשאלה 4',
    step('הקשר במערכת מאוזנת',
      'הנוסחה בעמ׳ 3 קושרת את גדלי המתחים. כשבוחרים ייחוס חדש שומרים על הפרשי הזוויות.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
    step('מבדילים בין מעבר למתח קווי לבין בחירת ייחוס',
      'בסדר מופעים חיובי, מתח קווי ab גדול פי שורש שלוש ממתח מופע a ומקדים אותו בשלושים מעלות. המעבר הזה מסובב באותה זווית את כל חצי המתח בדיאגרמה.',
      r`|U_{ab}|=\sqrt3\,|V_a|`,
      r`\angle U_{ab}=\angle V_a+30^\circ`) +
    step('מיישרים את הייחוס החדש עם מתח העומס הקווי',
      'בסעיף ג׳ מבקשים שמתח העומס הקווי יהיה בזווית אפס. לכן מסובבים את הצירים בחזרה בשלושים מעלות. הסיבוב המשותף מתבטל, והזוויות היחסיות בין כל המתחים נשמרות.',
      r`\underline U_r=22\angle0^\circ\,\mathrm{kV}`,
      r`\angle U_s=\angle V_s-\angle V_r`,
      r`\angle U_s\approx4.335221^\circ`) +
    step('נותר להגדיל ולשנות יחידות',
      'כל מפל מופעי בוולט מוכפל בשורש שלוש כדי להיות קווי, ומחולק באלף כדי להיות בקילו־וולט. הכפל חל על כל המספר המרוכב.',
      r`\Delta\underline U_r=\frac{\sqrt3}{1000}\Delta\underline V_r`,
      r`\Delta\underline U_r\approx${digits.urDrop[0].toFixed(5)}+j${digits.urDrop[1]}\,\mathrm{kV}`,
      r`\Delta\underline U_s=\frac{\sqrt3}{1000}\Delta\underline V_s`,
      r`\Delta\underline U_s\approx${digits.usDrop[0]}+j${digits.usDrop[1]}\,\mathrm{kV}`)));

  add([
    [4, r`U_s=U_r+\Delta U_r+\Delta U_s`],
    [4, r`=24.366+j1.847\,kV`],
    [4, r`=24.44\mathopen{\angle}\underline{\quad 4.34^\circ\,}\,kV`]
  ], card('חיבור וקטורי מתחים לפי מסלול מודל T · שאלה 4; נוסחאון מה״ט, פברואר 2026, עמ׳ 23',
      step('עולים מהעומס אל המקור בשני שלבים',
        'כבר נמצא מתח העומס ושני מפלי המתח. מוסיפים ראש לזנב את המפל בחצי הימני ואת המפל בחצי השמאלי. כל הגדלים כאן קוויים ובקילו־וולט, אחרי שינוי הייחוס.',
        r`\underline U_s-\underline U_r=\Delta\underline U_r+\Delta\underline U_s`,
        r`\underline U_s=\underline U_r+\Delta\underline U_r+\Delta\underline U_s`) +
      step('מחברים ממשי ומדומה בנפרד',
        'מתח העומס ממשי בייחוס הזה. הרכיבים המדומים של שני המפלים מצטרפים ונותנים את הסטייה בזווית של מתח המקור.',
        r`\underline U_s\approx${digits.us[0]}+j${digits.us[1]}\,\mathrm{kV}`,
        r`\underline U_s\approx24.43633\angle4.335221^\circ\,\mathrm{kV}`)));

  add([
    [4, r`|I_s|=\frac{S_s}{\sqrt3\cdot|U_s|}`],
    [4, r`\sqrt3\cdot|U_s|\cdot|I_s|=S_s`],
    [4, r`S_s=\sqrt3\lvert U_s\rvert\lvert I_s\rvert`],
    [4, r`=\sqrt3\cdot24.4363\cdot307.124`],
    [4, r`=12999\,kVA\approx13.00\,MVA`]
  ], card(book + '20 ו־3 · גודל ההספק המדומה במערכת מאוזנת',
    step('מבודדים את ההספק המדומה בעמ׳ 20',
      'משתמשים באגף הימני עם נתוני המקור וכופלים בשורש שלוש ובגודל המתח השלוב.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`|I_s|=\frac{S_s}{\sqrt3\cdot|U_s|}`,
      r`\sqrt3\cdot|U_s|\cdot|I_s|=S_s`) +
      step('מתחילים בהספק של מופע אחד',
        'גודל ההספק המדומה למופע הוא גודל מתח המופע כפול גודל זרם הקו. שלושת המופעים סימטריים, ולכן מכפילים בשלוש.',
        r`|S_s|=3|V_s||I_s|`) +
      step('מחליפים מתח מופעי במתח קווי',
        'מתח המופע שווה למתח הקווי חלקי שורש שלוש. הגורם שלוש חלקי שורש שלוש מצטמצם לשורש שלוש.',
        r`|V_s|=\frac{|U_s|}{\sqrt3}`,
        r`|S_s|=3\frac{|U_s|}{\sqrt3}|I_s|`,
        r`|S_s|=\sqrt3\,|U_s||I_s|`) +
      step('משתמשים בנתוני צד המקור',
        'המתח והזרם שייכים לאותו צד. קילו־וולט כפול אמפר נותן קילו־וולט־אמפר. החישוב בשורה הזאת הוא של גודל ההספק, ללא זוויות.',
        r`|S_s|\approx\sqrt3\cdot24.4363288\cdot307.124259`,
        r`|S_s|\approx12999.0229\,\mathrm{kVA}`,
        r`|S_s|\approx13.00\,\mathrm{MVA}`)));

  add([
    [4, r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`],
    [4, r`I_s^*\approx261.81+j160.56\,\mathrm A`],
    [4, r`\underline S_s=3V_s I_s^*`],
    [4, r`=3(14067.96+j1066.47)`],
    [4, r`\qquad\cdot(261.81+j160.56)`],
    [4, r`=(10.536+j7.614)\,MVA`]
  ], card(book + '4 ו־6 · הספק מרוכב באמצעות מתח מופעי וצמוד הזרם',
    step('מתחילים מסכום שלושת המופעים',
      'על פי עמ׳ 4 יש להצמיד את הזרם בכל מופע. בהנחת סימטריה המכפלות שוות.',
      r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`) +
      step('למה מצמידים דווקא את הזרם?',
        'בהספק רוצים את ההפרש בין זווית המתח לזווית הזרם. הצמדה הופכת את סימן הזווית. בכפל קוטבי מחברים זוויות, ולכן מתח כפול זרם צמוד נותן בדיוק את ההפרש המבוקש.',
        r`\underline V=|V|\angle\theta_V`,
        r`\underline I^*=|I|\angle(-\theta_I)`,
        r`\underline V\underline I^*=|V||I|\angle(\theta_V-\theta_I)`) +
      step('בכתיב מלבני הופכים את סימן החלק המדומה',
        'הרכיב הממשי נשאר כפי שהוא. לפני הכפל הופכים רק את מינוס j שבזרם לפלוס j. מתח המקור נשאר ללא הצמדה.',
        r`\underline I_s\approx${digits.is[0]}-j${digits.is[1]}`,
        r`\underline I_s^*\approx${digits.is[0]}+j${digits.is[1]}`) +
      step('מכפילים בשלושה מופעים',
        'הנוסחה משתמשת במתח מופעי ובזרם של אותו מופע ובאותו ייחוס. לכל שלושת המופעים אותו הספק מורכב, ולכן כופלים בשלוש.',
        r`\underline S_s=3\underline V_s\underline I_s^*`,
        r`\underline S_s\approx(${digits.s[0]}+j${digits.s[1]})\,\mathrm{MVA}`,
        r`P_s\approx${digits.s[0]}\,\mathrm{MW}`,
        r`Q_s\approx${digits.s[1]}\,\mathrm{Mvar}`) +
      step('בודקים מול הגודל ומקדם ההספק',
        'שני הרכיבים יוצרים משולש הספקים. הגודל חוזר לכ־13 מגה־וולט־אמפר, והיחס בין ההספק הפעיל לגודל מחזיר את המקדם שמצאנו מהזוויות.',
        r`|S_s|=\sqrt{P_s^2+Q_s^2}\approx12.999023\,\mathrm{MVA}`,
        r`\frac{P_s}{|S_s|}\approx0.8105029`)));

  add([
    [4, r`\Delta P_r=3|I_r|^2R_h,\quad \Delta P_s=3|I_s|^2R_h`],
    [4, r`P_{loss}=3R_h(|I_r|^2+|I_s|^2)`],
    [4, r`=3\cdot0.91912(316.18^2+307.12^2)`],
    [4, r`\approx536\,kW`]
  ], card(book + '9 · הפסדי הספק; עמ׳ 23 · שני חצאי קו עם זרמים שונים במודל T',
    step('הנוסחה לרשת תלת־מופעית',
      'מציבים את גודל הזרם העובר בפועל דרך כל התנגדות.',
      r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
      step('מחשבים הפסד בכל חצי בנפרד',
        'לכל חצי אותה התנגדות R עם h, אבל בחצי הימני זורם זרם העומס ובחצי השמאלי זרם המקור. ההפסד הוא התנגדות כפול ריבוע גודל הזרם, בשלושה מופעים.',
        r`P_{{\rm loss},r}=3R_h|\underline I_r|^2`,
        r`P_{{\rm loss},s}=3R_h|\underline I_s|^2`) +
      step('מחברים ומוציאים גורם משותף',
        'הגורם שלוש כפול R עם h זהה בשני החצאים. הסימונים I בריבוע בשורת הפתרון מתייחסים לגדלי הזרמים; אין לרבע את המספרים המרוכבים עצמם.',
        r`P_{\rm loss}=3R_h\left(|I_r|^2+|I_s|^2\right)`,
        r`P_{\rm loss}\approx3\cdot${digits.rh}`,
        r`\qquad\cdot(316.183061^2+307.124259^2)`,
        r`P_{\rm loss}\approx535745.51\,\mathrm W`) +
      step('בודקים מאזן הספק פעיל',
        'במודל הקבל אידיאלי ואינו צורך הספק פעיל. לכן ההספק הפעיל במקור שווה להספק העומס ועוד הפסדי שתי ההתנגדויות.',
        r`P_s=P_r+P_{\rm loss}`,
        r`${digits.s[0]}\approx10+0.535746\quad(\mathrm{MW})`)));
}
