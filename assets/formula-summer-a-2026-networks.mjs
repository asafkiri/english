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
  const {open,right,closedDE,toC,density}=dualFeedPrecision;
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
    [2, r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`]
  ], card(book + '20 · סעיף 7, זרם תלת־מופעי · עמ׳ 6, זרם מרוכב',
    step('מזהים את ההספק הנתון',
      'בשורה הראשונה בעמ׳ 20 מופיע הקשר בין זרם הקו להספקי שלושת המופעים. משתמשים בו בכל נקודה עם העומס הנתון ומתח שלוב של 400 וולט.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('עוברים מגודל הזרם לזווית',
      'עבור C ו־D נתון הספק פעיל ומחלקים גם במקדם ההספק. עבור E נתון הספק מדומה. את גודל הזרם שקיבלנו מצרפים לזווית חיובית בעומס קיבולי או שלילית בעומס השראי.',
      r`\bar I=I\angle\pm\varphi^\circ=I_a\pm j I_r`,
      r`\varphi=\cos^{-1}(\mathrm{PF})`)));

  add([
    [2, r`I_B=50\angle(-\cos^{-1}0.8)`],
    [2, r`I_C=\frac{7500\angle(\cos^{-1}0.6)}{\sqrt3\cdot400\cdot0.6}`],
    [2, r`I_D=\frac{10500\angle(\cos^{-1}0.707)}{\sqrt3\cdot400\cdot0.707}`],
    [2, r`I_E=\frac{41500\angle(-\cos^{-1}0.85)}{\sqrt3\cdot400}`]
  ], card(book + '3 ו־6 · זווית הזרם מתוך מקדם הספק; נתוני הצרכנים באיור שאלה 2',
    step('קובעים את הגודל לפי סוג הנתון',
      'ב־B זרם הקו נתון ישירות. ב־C וב־D נתון הספק פעיל ולכן מחלקים גם במקדם ההספק. ב־E נתון הספק מדומה, ולכן אין חלוקה נוספת במקדם.',
      r`|I_B|=50\,\mathrm A`,
      r`|I_C|=\frac{7500}{\sqrt3\cdot400\cdot0.6}`,
      r`|I_D|=\frac{10500}{\sqrt3\cdot400\cdot0.707}`,
      r`|I_E|=\frac{41500}{\sqrt3\cdot400}`) +
    step('קובעים את סימן הזווית',
      'מתח המופע הוא הייחוס. L מסמן עומס השראתי, שהזרם בו מפגר ולכן הזווית שלילית. C מסמן עומס קיבולי, שהזרם בו מקדים ולכן הזווית חיובית.',
      r`\theta_I=\begin{cases}-\arccos(\mathrm{pf})&L\\+\arccos(\mathrm{pf})&C\end{cases}`,
      r`\underline I=|I|(\cos\theta_I+j\sin\theta_I)`) +
    step('דוגמה לצרכן הקיבולי C',
      'מציבים את גודל הזרם ואת הזווית שלו. שני הרכיבים חיוביים בדוגמה הזאת. בהמשך מחברים רכיבים בין צרכנים, ולא גדלים בלבד.',
      r`|I_C|\approx18.0422\,\mathrm A`,
      r`\theta_C=\arccos0.6\approx53.1301^\circ`,
      r`\underline I_C\approx10.8253+j14.4338\,\mathrm A`)));

  add([
    [2, r`I_{DE}=I_E`],
    [2, r`I_{CD}=I_D+I_{DE}`],
    [2, r`I_{BC}=I_C+I_{CD}`],
    [2, r`I_{AB}=I_B+I_{BC}`]
  ], card('חוק הזרמים של קירכהוף · המפסק הימני פתוח באיור שאלה 2',
    step('סופרים צרכנים הנמצאים אחרי כל קטע',
      'כאשר רק A מזין, הקטע האחרון מספק את E. קטע CD מספק את D וגם את E. כך ממשיכים שמאלה, ובכל צומת מוסיפים את הצרכן המקומי.',
      r`\underline I_{DE}=\underline I_E`,
      r`\underline I_{CD}=\underline I_D+\underline I_E`,
      r`\underline I_{BC}=\underline I_C+\underline I_D+\underline I_E`,
      r`\underline I_{AB}=\underline I_B+\underline I_C+\underline I_D+\underline I_E`) +
    step('גם ההספקים הקיבוליים משפיעים על הסכום',
      'הרכיבים המדומים של זרמי העומסים הקיבוליים חיוביים, ושל ההשראתיים שליליים. לכן הם מתקזזים חלקית. מחשבים גודל רק אחרי שסוכמו שני הרכיבים.',
      r`\underline I_{CD}\approx${open.CD[0].toFixed(4)}-j${(-open.CD[1]).toFixed(4)}\,\mathrm A`,
      r`|I_{CD}|=\sqrt{${open.CD[0].toFixed(4)}^2+(${open.CD[1].toFixed(4)})^2}`,
      r`|I_{CD}|\approx68.0741\,\mathrm A`)));

  add([
    [2, r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`],
    [2, r`\Delta U_{lim}=0.03\cdot400=12\,V`]
  ], card(book + '6 · סעיף 2.1, מפל מתח באחוזים',
    step('מזהים את המתח הקובע',
      'הרשת תלת־מופעית ומגבלת המפל חלה על המתח השלוב לכל אורך הקו.',
      r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`) +
    step('מבודדים את המפל המותר',
      'כופלים במתח ומחלקים במאה. את שלושת האחוזים מציבים כשבר רק אחרי החלוקה במאה.',
      r`\Delta U_{\rm lim}=\frac{3}{100}\cdot400`,
      r`\Delta U_{lim}=0.03\cdot400=12\,V`)));

  add([
    [2, r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`],
    [2, r`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`],
    [2, r`I_a=a,\qquad I_r=-b`],
    [2, r`\Delta U_k=\sqrt3\cdot(R_k a_k-X_k b_k)`]
  ], card(book + '6 · סעיף 2.1, קנאפ לרשת תלת־מופעית · עמ׳ 7, הערת הסימן בתחתית העמוד',
    step('מתחילים מקטע אחד',
      'מציבים את גודל הזרם בקטע ואת ההתנגדות וההיגב של מוליך מופע אחד לאורכו. מכפילים את גודל הזרם בקוסינוס ובסינוס כדי לזהות את שני הרכיבים.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
      r`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`) +
    step('מתרגמים לזרמים מהטבלה',
      'בכתיב של זרם הקטע בפתרון, הרכיב המדומה של זרם מפגר שלילי. לפי ההערה בעמ׳ 7 הופכים את סימנו פעם אחת. ברכיב קיבולי נקבל תרומה שלילית למפל.',
      r`\underline I=a+jb`,
      r`I_a=a,\qquad I_r=-b`,
      r`\Delta U_k=\sqrt3\cdot(R_k a_k-X_k b_k)`) +
    step('בודקים את שני המצבים',
      'עם מפסק פתוח כוללים את ההיגב. אחרי סגירתו משווים את המצבים בהזנחת היגב לפי סעיף ג׳, ולכן נשאר הרכיב הפעיל עם סימנו.',
      r`X_k=0\Rightarrow\Delta U_k=\sqrt3 R_k a_k`)));

  add([
    [2, r`\Delta U=\Delta U_a+\Delta U_r`],
    [2, r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`],
    [2, r`\sum_{1}^{n}I_{ri}\cdot l_i=-\sum_{1}^{n}b_i\cdot l_i`],
    [2, r`-\sum lb\approx60(31.96)+25(1.96)`],
    [2, r`\Delta U_r\approx\frac{\sqrt3\cdot0.1}{1000}\cdot3960`],
    [2, r`\Delta U_X=\sqrt3\cdot0.0001\cdot3960`]
  ], card(book + '7 · מפל מתח בוולטים, תלת־פאזית, זרמי קטעים, עמודת המפל הריאקטיבי',
    step('מפרידים בין התרומות',
      'הרכיב ההיגבי ידוע עוד לפני שבוחרים חתכי כבל. בנוסחאון מציבים היגב באוהם לקילומטר ואורכי קטעים במטרים.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`) +
    step('מוצאים את הסכום המשוקלל',
      'בסעיף א׳ כל ארבעת הרכיבים המדומים של זרמי הקטעים שליליים. הופכים את סימנם וכופלים כל אחד באורך שלו. שומרים במחשבון את הרכיבים המלאים.',
      r`\sum_{1}^{n}I_{ri}\cdot l_i=-\sum_{1}^{n}b_i\cdot l_i`,
      r`-\sum lb\approx60(31.96)+25(1.96)`,
      r`\quad+35(16.39)+45(31.55)`,
      r`\approx3960.3926\,\mathrm{A\cdot m}`) +
    step('מציבים את היגב הקו',
      'חלוקה באלף ממירה את ההיגב ליחידת אורך מאוהם לקילומטר לאוהם למטר. התוצאה בוולטים היא המפל ההיגבי.',
      r`\Delta U_r\approx\frac{\sqrt3\cdot0.1}{1000}\cdot3960.3926`,
      r`\Delta U_X\approx0.685960\,\mathrm V`)));

  add([
    [2, r`\Delta U_R=12-0.686=11.314\,V`],
    [2, r`\Delta U_{r\%}\approx\frac{0.686}{400}\cdot100=0.1715`],
    [2, r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`],
    [2, r`\Delta U_{a\%}\approx3-0.1715=2.8285`]
  ], card(book + '7 · מפל מתח בוולטים · עמ׳ 6, סעיף 2.1, מפל מתח אקטיבי באחוזים',
    step('מחשבים את החלק הפעיל בוולטים',
      'מהמפל המרבי המותר של 12 וולט מחסרים את מה שנפל על ההיגב. הרכיב הפעיל מסומן בפתרון גם באות R.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_R=12-0.686=11.314\,V`) +
    step('עוברים לאחוזים',
      'מחלקים את הרכיב ההיגבי במתח הייחוס ומכפילים במאה. מחסרים מהגבול של שלושה אחוזים כדי לקבל את הערך להצבה בעמ׳ 10.',
      r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,
      r`\Delta U_{r\%}\approx\frac{0.686}{400}\cdot100=0.1715`,
      r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`,
      r`\Delta U_{a\%}\approx3-0.1715=2.8285`)));

  add([
    [2, r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`],
    [2, r`A_i=\frac{I_i}{j}`],
    [2, r`\cos\varphi_i=\frac{I_{ai}}{I_i}=\frac{a_i}{\lvert I_i\rvert}`],
    [2, r`\sum(l_i\cdot\cos\varphi_i)\approx`],
    [2, r`60\frac{116.90}{121.19}+25\frac{76.90}{76.92}`],
    [2, r`\textcolor{#1d4e89}{J}=\frac{2.8285\cdot400}{\sqrt3\cdot100\cdot(1/58)155.09}`],
    [2, r`A_{AB}\approx\frac{121.19}{2.443}\approx49.61\,\mathrm{mm^2}`]
  ], card(book + '10 · סעיף 2.4, צפיפות זרם אחידה, רשת תלת־מופעית · עמ׳ 6, רכיב זרם פעיל',
    step('קוראים את נוסחת הצפיפות',
      'מציבים במונה את המפל הפעיל באחוזים כפול המתח השלוב. במכנה מכפילים כל אורך בקוסינוס של זרם הקטע. הזרם לחישוב החתך הוא גודל הזרם ללא זווית.',
      r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`,
      r`A_i=\frac{I_i}{j}`) +
    step('מוצאים את הקוסינוס בכל קטע',
      'נעזרים בהגדרת הרכיב הפעיל בעמ׳ 6. לאחר חלוקה בגודל הזרם מתקבל הקוסינוס, גם אם הזרם מורכב מכמה זרמי צרכנים.',
      r`I_a=I\cdot\cos\varphi`,
      r`\cos\varphi_i=\frac{I_{ai}}{I_i}=\frac{a_i}{\lvert I_i\rvert}`,
      r`\sum(l_i\cdot\cos\varphi_i)\approx`,
      r`60\frac{116.90}{121.19}+25\frac{76.90}{76.92}`,
      r`\quad+35\frac{66.07}{68.07}+45\frac{50.92}{59.90}`,
      r`\approx155.0875119\,\mathrm m`) +
    step('מציבים בלי לעגל את תוצאות הביניים',
      'הצפיפות זהה לכל הקטעים. מחלקים בה כל גודל זרם בנפרד וכך מתקבל החתך הנדרש בכל קטע.',
      r`\textcolor{#1d4e89}{J}=\frac{2.8285\cdot400}{\sqrt3\cdot100\cdot(1/58)155.09}`,
      r`J\approx${density}\,\mathrm{A/mm^2}`,
      r`A_{AB}\approx\frac{121.19}{2.443}\approx49.61\,\mathrm{mm^2}`)));

  add([[2, r`R=\frac{l}{58F},\quad R_{AB}=\frac{60}{58\cdot50}`]],
    card(book + '6–7 · התנגדות המוליך לאחר בחירת חתך תקני',
      step('חוזרים מהחתך המחושב לכבל שנבחר',
        'נוסחת ההתנגדות משתמשת בחתך התקני בפועל. אחרי העיגול כלפי מעלה צפיפות הזרם כבר אינה חייבת להיות זהה בכל הקטעים.',
        r`R=\frac{\rho l}{F}`,
        r`\rho=\frac1{58}`,
        r`R=\frac{l}{58F}`) +
      step('מחשבים כל קטע בנפרד',
        'R הוא ההתנגדות של מוליך מופע יחיד, והאורך הוא אורך הקטע במטרים. שלושת המופעים יובאו בחשבון בנוסחת ההספק או מפל המתח.',
        r`R_{AB}=\frac{60}{58\cdot50}\approx0.020689655\,\Omega`,
        r`R_{BC}=\frac{25}{58\cdot35}\approx0.012315271\,\Omega`)));

  add([[2, r`\Delta U_R=\sqrt3(2.419+0.947`]],
    card(book + '7 · סכום המפלים האקטיביים אחרי עיגול החתכים',
      step('לכל קטע מחשבים התנגדות כפול זרם פעיל',
        'המספרים בתוך הסוגריים הם מפלי מתח למופע, R כפול הרכיב הממשי a. לדוגמה, ב־AB משתמשים בחתך 50 ממ״ר ובזרם הממשי של כל הצרכנים יחד.',
        r`R_{AB}a_{AB}=\frac{60}{58\cdot50}\cdot${open.AB[0]}`,
        r`R_{AB}a_{AB}\approx2.4185346\,\mathrm V`) +
      step('מחברים ומעבירים למתח קווי',
        'מחברים את ארבעת הקטעים ואז כופלים בשורש שלוש. החלק ההיגבי נוסף רק לאחר הסכום הזה.',
        r`\Delta U_R=\sqrt3\sum_kR_ka_k`,
        r`\Delta U_R\approx10.539179\,\mathrm V`)));

  add([
    [2, r`\Delta U=10.54+0.686\approx11.23\,V`],
    [2, r`100\cdot11.23/400\approx2.81\%<3\%`]
  ], card(book + '6–7 · חיבור רכיבי המפל ובדיקה מול מגבלת השאלה',
    step('מצרפים את שני חלקי המפל',
      'החתכים התקניים שינו את ההתנגדויות. החלק ההיגבי נשאר כפי שחושב בהנחת הזרמים הקבועים. הסכום צריך להיות לכל היותר 12 וולט.',
      r`\Delta U=\Delta U_R+\Delta U_X`,
      r`\Delta U\approx10.539179+0.685960`,
      r`\Delta U\approx11.225139\,\mathrm V`) +
    step('מחלקים באותו מתח ייחוס',
      'מפל קווי בוולט מחולק במתח קווי של 400 וולט. מכפילים במאה כדי לקבל אחוזים ומשווים לשלושה אחוזים.',
      r`\Delta U_\%=100\frac{11.225139}{400}`,
      r`\Delta U_\%\approx2.8063\%<3\%`)));

  add([
    [2, r`\Delta P=3\lvert I\rvert^2R`],
    [2, r`\Delta P_{AB}=3\cdot121.19^2\cdot0.020690`],
    [2, r`\Delta P_{BC}=3\cdot76.92^2\cdot0.012315`],
    [2, r`\Delta P_{AC}=911.55+218.60\approx1130.15\,W`]
  ], card(book + '9 · הפסדי הספק בקו תלת־מופעי; המסלול A–C בשאלה 2',
    step('מוצאים חימום של מוליך אחד',
      'הפסד החימום הוא R כפול ריבוע גודל הזרם היעיל. גם הרכיב התגובתי של הזרם מחמם. המספר המרוכב עצמו אינו מועלה בריבוע.',
      r`\Delta P_{\rm phase}=R|\underline I|^2`,
      r`|\underline I|^2=a^2+b^2`) +
    step('מכפילים בשלושה מופעים',
      'כל צרכן בשאלה תלת־מופעי מאוזן, ולכן שלושת מוליכי המופע של קטע נתון מאבדים אותו הספק. המסלול עד C כולל את AB ואת BC בלבד.',
      r`\Delta P_{AC}=3R_{AB}|I_{AB}|^2+3R_{BC}|I_{BC}|^2`) +
    step('מחברים לפני העיגול הסופי',
      'שומרים את הרכיבים ואת ההתנגדויות המלאים בחישוב. ההפסדים מתקבלים בוואט; בחלוקה באלף מתקבלים קילוואט.',
      r`\Delta P_{AB}\approx911.551906\,\mathrm W`,
      r`\Delta P_{BC}\approx218.601496\,\mathrm W`,
      r`\Delta P_{AC}\approx1130.153401\,\mathrm W`,
      r`\Delta P_{AC}\approx1.13\,\mathrm{kW}`)));

  add([[2, r`I_{new}=I_{open}-H`]],
    card('חוק הזרמים של קירכהוף · הוספת המקור הימני בשאלה 2; נוסחאון מה״ט, פברואר 2026, עמ׳ 8',
      step('מגדירים כיוונים לפני החישוב',
        'כל זרמי הקטעים מוגדרים חיוביים משמאל לימין. H הוא הזרם שהמקור הימני מוסיף אל נקודה E. בפתרון שומרים את זרמי העומסים שחושבו במתח הנקוב.',
        r`\underline I_{\rm open}-\underline I_{\rm new}=\underline H`) +
      step('אותו שינוי עובר בכל קטע',
        'זרם הצרכן בכל צומת נשאר קבוע, ולכן גם ההפרש בין שני זרמי קטעים סמוכים נשמר. כל אמפר שמגיע מהמקור הימני מפחית אמפר מהזרם החתום שהגיע קודם משמאל לאורך כל הקו.',
        r`\underline I_{{\rm new},k}=\underline I_{{\rm open},k}-\underline H`,
        r`\underline I_{AB,\rm new}-\underline I_{BC,\rm new}=\underline I_B`)));

  add([
    [2, r`\sum R(I_{open}-H)=0`],
    [2, r`H=\frac{\sum RI_{open}}{\sum R}`],
    [2, r`H=\frac{6.0848-j1.9473}{0.0812808}`]
  ], card(book + '8 · רשת עם שני מקורות; פיתוח לפי מפלי המתח והחתכים השונים',
    step('שני קצוות באותו מתח ובאותה זווית',
      'בסעיף הזה מזניחים את ההיגב. הפרש המתחים המרוכבים בין A ל־E הוא אפס, ולכן סכום R כפול הזרמים החדשים לאורך המסלול הוא אפס. ההתנגדויות שונות, כי נבחרו חתכים שונים.',
      r`\underline V_A-\underline V_E=0`,
      r`\sum_kR_k\underline I_{{\rm new},k}=0`) +
    step('מציבים את השינוי המשותף',
      'מחליפים כל זרם חדש בזרם הישן פחות H. פותחים סוגריים ומוציאים את H מחוץ לסכום, כי הוא זהה בכל קטע.',
      r`\sum_kR_k(\underline I_{{\rm open},k}-\underline H)=0`,
      r`\sum_kR_k\underline I_{{\rm open},k}-\underline H\sum_kR_k=0`) +
    step('מבודדים את זרם המקור הימני',
      'מעבירים את האיבר של H ומחלקים בסכום ההתנגדויות. משקללים לפי התנגדויות בפועל; אי אפשר להחליף אותן באורכים בלבד כששטחי החתך שונים.',
      r`\underline H=\frac{\sum_kR_k\underline I_{{\rm open},k}}{\sum_kR_k}`,
      r`\underline H\approx\frac{6.0847977-j1.9473303}{0.081280788}`,
      r`\underline H\approx${right[0].toFixed(5)}-j${(-right[1]).toFixed(5)}\,\mathrm A`)));

  add([[2, r`I_{AB}=(116.90-j31.96)`]],
    card('חיסור זרמים מרוכבים לאחר חיבור המקור הימני · שאלה 2',
      step('מחסרים את הזרם שסיפק המקור החדש',
        'עבור AB מציבים את הזרם במצב הפתוח ואת H. הכיוון החיובי משמאל לימין נשמר.',
        r`\underline I_{AB,\rm new}=\underline I_{AB,\rm open}-\underline H`) +
      step('סימן המינוס חל גם על הרכיב המדומה',
        'בחיסור מספר מרוכב עם חלק מדומה שלילי מתקבלת תוספת חיובית לחלק המדומה. שומרים את הערכים המלאים לפני עיגול.',
        r`\operatorname{Re}(I_{AB})\approx${open.AB[0]}-${right[0].toFixed(6)}`,
        r`\operatorname{Im}(I_{AB})\approx${open.AB[1]}-(${right[1]})`,
        r`\underline I_{AB}\approx42.03439-j8.00249\,\mathrm A`)));

  add([[2, r`H+I_{DE}=50.92-j31.55\,A`]],
    card('בדיקת חוק הזרמים בצומת E · המקור הימני והצרכן המקומי בשאלה 2',
      step('המקור הימני מזין גם את E עצמו',
        'H נכנס לצומת E מן המקור. זרם DE הוגדר משמאל לימין ולכן גם הוא נחשב כנכנס לצומת, עם סימנו המחושב. סכומם צריך להיות זרם הצרכן E.',
        r`\underline H+\underline I_{DE}=\underline I_E`) +
      step('מציבים מספרים חתומים',
        'הרכיב הממשי של DE שלילי כי חלק מההספק זורם בפועל מ־E שמאלה. זה אינו סותר את המאזן: הסימן כבר מתאר את היפוך הכיוון.',
        r`\underline H\approx${right[0].toFixed(5)}-j${(-right[1]).toFixed(5)}`,
        r`\underline I_{DE}\approx${closedDE[0]}-j${-closedDE[1]}`,
        r`\underline H+\underline I_{DE}\approx${open.DE[0].toFixed(5)}-j${(-open.DE[1]).toFixed(5)}\,\mathrm A`)));

  add([
    [2, r`\begin{aligned}\Delta U_k&=\sqrt3\cdot I_k\\&\cdot(R_k\cos\varphi_k+0\cdot\sin\varphi_k)\end{aligned}`],
    [2, r`\Delta U_k=\sqrt3 R_k\,\Re(I_k)`],
    [2, r`\Delta U_{BC}=\sqrt3\cdot0.012315\cdot2.034`],
    [2, r`\Delta U_{AC}\approx1.5063248+0.0433949`]
  ], card(book + '6 · סעיף 2.1, קנאפ לרשת תלת־מופעית · סעיפים ג׳–ד׳ בהזנחת היגב',
    step('מציבים אפס רק בהיגב',
      'בכיוון הייחוס מ־A ל־E שומרים על סימן הרכיב הממשי של הזרם. גם כאשר הרכיב המדומה גדול, בהזנחת ההיגב נשארת רק התרומה הפעילה.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
      r`\begin{aligned}\Delta U_k&=\sqrt3\cdot I_k\\&\cdot(R_k\cos\varphi_k+0\cdot\sin\varphi_k)\end{aligned}`,
      r`I_a=I\cdot\cos\varphi`,
      r`\Delta U_k=\sqrt3 R_k\,\Re(I_k)`) +
    step('מצטברים עד המתח הנמוך ביותר',
      'המפל בקטע BC מצטרף לזה של AB. בהמשך מ־C ל־D הרכיב הממשי מתהפך, המפל שלילי והמתח מתחיל לעלות.',
      r`\Delta U_{BC}=\sqrt3\cdot0.012315\cdot2.034`,
      r`\Delta U_{BC}\approx0.043395\,\mathrm V`,
      r`\Delta U_{AC}\approx1.5063248+0.0433949`,
      r`\approx1.550\,V`,
      r`\Delta U_{CD}\approx-0.262523\,\mathrm V`)));

  add([[2, r`U_{C}\approx400-1.55=398.45\,V`]],
    card('מפל מתח מצטבר ומתח הצומת · שאלה 2 לאחר סגירת המפסק',
      step('מחפשים את הסכום המצטבר הגדול ביותר',
        'עד B המפל חיובי, וגם ב־BC הוא עדיין חיובי. החל מ־CD התרומה שלילית והמתח מתחיל לעלות. לכן נקודת המתח הנמוך ביותר היא C.',
        r`\Delta U_{AC}=\Delta U_{AB}+\Delta U_{BC}`,
        r`\Delta U_{AC}\approx${toC[0]}+${toC[1]}`,
        r`\Delta U_{AC}\approx1.549720\,\mathrm V`) +
      step('מחסרים ממתח המקור',
        'המקור ב־A הוא 400 וולט. זהו גם המתח שאליו חוזרים בקצה E, ובדיקה של סכום כל ארבעת המפלים נותנת אפס.',
        r`U_C\simeq U_A-\Delta U_{AC}`,
        r`U_C\approx400-1.549720=398.450280\,\mathrm V`,
        r`\sum_k\Delta U_k\approx0`)));

  const digits=tLinePrecision;
  add([
    [4, r`R=\frac{l}{\gamma F}=\frac{15000}{34\cdot240}=1.838\,\Omega`],
    [4, r`X=15\cdot0.35=5.25\,\Omega`],
    [4, r`C=15\cdot0.25=3.75\,\mu F`]
  ], card(book + '6, 13 ו־23 · פרמטרים של קו למופע אחד',
    step('מתאימים את האורך ליחידות הנתון',
      'בהתנגדות נתונה מוליכות במטר לאוהם ולממ״ר, ולכן מציבים 15,000 מטר. ההתנגדות הסגולית היא ההופכי של המוליכות.',
      r`\rho=\frac1\gamma`,
      r`R=\frac{\rho l}{F}=\frac{l}{\gamma F}`,
      r`R=\frac{15000}{34\cdot240}\approx${digits.r}\,\Omega`) +
    step('מכפילים כל נתון ליחידת אורך באורך הקו',
      'ההיגב והקיבול נתונים לכל קילומטר, ולכן כאן מציבים 15. אלה נתונים למופע אחד; אין להכפיל בשלוש בתוך מעגל התמורה למופע.',
      r`X=x_0l_{\rm km}=0.35\cdot15=5.25\,\Omega`,
      r`C=C_0l_{\rm km}=0.25\cdot15=3.75\,\mathrm{\mu F}`)));

  add([[4, r`\textcolor{#1d4e89}{Z_h}=\frac{R+jX}{2}`]],
    card(book + '23 · מעגל תמורה T של קו',
      step('העכבה הכוללת מורכבת משני רכיבים',
        'ההתנגדות מתארת את החימום וההיגב את הרכיב ההשראתי. במודל T מחלקים את העכבה הטורית לשני חצאים שווים, משני צדי נקודת האמצע.',
        r`\underline Z=R+jX`,
        r`\underline Z_h=\frac{\underline Z}{2}=\frac R2+j\frac X2`) +
      step('מחלקים את שני הרכיבים באותו גורם',
        'האות h מסמנת חצי קו. הקיבול נשאר שלם באמצע; הוא אינו מתחלק בשתיים במודל T.',
        r`R_h=\frac{${digits.r}}{2}\approx${digits.rh}\,\Omega`,
        r`X_h=\frac{5.25}{2}=2.625\,\Omega`,
        r`\underline Z_h\approx${digits.rh}+j2.625\,\Omega`)));

  add([[4, r`\textcolor{#087066}{Y}=j2\pi f C`]],
    card(book + '22–23 · קיבול קו ומוליכות מרוכבת של ענף הקבל',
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

  add([[4, r`V_r=\frac{22000}{\sqrt3}\mathopen{\angle}\underline{\quad 0^\circ\,}=12701.71\,V`]],
    card(book + '3 ו־23 · מעבר למתח מופעי לצורך מודל T',
      step('מעגל התמורה מתאר מופע אחד',
        '22 קילו־וולט הוא המתח בין שני מופעים בעומס. במערכת סימטרית גודל המתח בין מופע לנקודת הכוכב קטן ממנו פי שורש שלוש.',
        r`|U_r|=\sqrt3\,|V_r|`,
        r`|V_r|=\frac{22000}{\sqrt3}\approx12701.7059\,\mathrm V`) +
      step('בוחרים ייחוס נוח לחישוב',
        'בסעיף ב׳ מתח המופע בעומס הוא הייחוס בזווית אפס. לכן הוא ממשי. בסעיף ג׳ עוברים לייחוס המתח הקווי; מסובבים אז את מערכת הצירים באופן עקבי.',
        r`\underline V_r=12701.7059\angle0^\circ\,\mathrm V`)));

  add([
    [4, r`\varphi_r=\cos^{-1}0.83=33.90^\circ`],
    [4, r`\lvert I_r\rvert=\frac{P_r}{\sqrt3 U_r\cos\varphi_r}`]
  ], card(book + '3 ו־6 · זרם העומס התלת־מופעי ויחסו למתח',
    step('מתחילים מהספק פעיל',
      'ההספק הנתון הוא עשרה מגוואט לכל שלושת המופעים. בנוסחת ההספק מופיעים המתח הקווי, זרם הקו ומקדם ההספק. מחלקים בגורמים שמכפילים את הזרם.',
      r`P_r=\sqrt3\,U_r|I_r|\cos\varphi_r`,
      r`|I_r|=\frac{P_r}{\sqrt3\,U_r\cos\varphi_r}`,
      r`|I_r|=\frac{10\cdot10^6}{\sqrt3\cdot22000\cdot0.83}`,
      r`|I_r|\approx316.1831\,\mathrm A`) +
    step('מוסיפים זווית לפי הנחת העומס',
      'במסלול הראשי הונח עומס השראתי כי אופי המקדם אינו מפורש בשאלה. הזרם מפגר אחרי מתח המופע שנבחר כאפס. קוסינוס הפוך נותן את זווית ההספק.',
      r`\varphi_r=\arccos0.83\approx33.901262^\circ`,
      r`\underline I_r=316.1831\angle(-33.901262^\circ)\,\mathrm A`,
      r`\underline I_r\approx${digits.ir[0]}-j${digits.ir[1]}\,\mathrm A`)));

  add([
    [4, r`V_m=V_r+\textcolor{#1d4e89}{Z_h} I_r`],
    [4, r`\textcolor{#1d4e89}{Z_h} I_r=(\textcolor{#1d4e89}{0.91912+j2.625})`],
    [4, r`V_m=12701.71+704.14+j526.79`]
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

  add([[4, r`I_c=\textcolor{#087066}{Y}V_m`]],
    card(book + '22–23 · זרם הקיבול בנקודת האמצע של מודל T',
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

  add([[4, r`I_s=I_r+I_c`]],
    card(book + '23 · חוק הזרמים בצומת המרכזית של מודל T',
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
    [4, r`V_s=(13405.84+j526.79)`]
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

  add([[4, r`\lvert U_s\rvert=\sqrt3\cdot14108.32`]],
    card(book + '3 · גודל המתח הקווי במערכת סימטרית',
      step('החישוב במודל נתן מתח מופעי',
        'הסימון V עם s הוא המתח של מופע אחד במקור. כדי להשוות לנתון 22 קילו־וולט בעומס, צריך לחזור למתח בין מופעים.',
        r`|U_s|=\sqrt3\,|V_s|`) +
      step('מגדילים את הגודל בלבד בשורה הזאת',
        'השורה מחשבת את גודל המתח הקווי. שינוי הייחוס הזוויתי של דיאגרמת המתחים מוסבר בנפרד בסעיף ג׳.',
        r`|U_s|\approx\sqrt3\cdot14108.32099`,
        r`|U_s|\approx24436.32877\,\mathrm V`,
        r`|U_s|\approx24.43633\,\mathrm{kV}`)));

  add([
    [4, r`\varphi_s=4.3352^\circ-(-31.5197^\circ)\approx35.8549^\circ`],
    [4, r`\cos\varphi_s=\cos35.8549^\circ\approx0.8105`]
  ], card(book + '3–4 ו־6 · מקדם הספק כהפרש בין מתח וזרם באותו צד',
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
    [4, r`\Delta U_s=\frac{\sqrt3}{1000}(662.11+j539.68)`]
  ], card(book + '3 · מתח מופעי ומתח קווי; שינוי הייחוס שביקש סעיף ג׳ בשאלה 4',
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

  add([[4, r`U_s=U_r+\Delta U_r+\Delta U_s`]],
    card('חיבור וקטורי מתחים לפי מסלול מודל T · שאלה 4; נוסחאון מה״ט, פברואר 2026, עמ׳ 23',
      step('עולים מהעומס אל המקור בשני שלבים',
        'כבר נמצא מתח העומס ושני מפלי המתח. מוסיפים ראש לזנב את המפל בחצי הימני ואת המפל בחצי השמאלי. כל הגדלים כאן קוויים ובקילו־וולט, אחרי שינוי הייחוס.',
        r`\underline U_s-\underline U_r=\Delta\underline U_r+\Delta\underline U_s`,
        r`\underline U_s=\underline U_r+\Delta\underline U_r+\Delta\underline U_s`) +
      step('מחברים ממשי ומדומה בנפרד',
        'מתח העומס ממשי בייחוס הזה. הרכיבים המדומים של שני המפלים מצטרפים ונותנים את הסטייה בזווית של מתח המקור.',
        r`\underline U_s\approx${digits.us[0]}+j${digits.us[1]}\,\mathrm{kV}`,
        r`\underline U_s\approx24.43633\angle4.335221^\circ\,\mathrm{kV}`)));

  add([[4, r`S_s=\sqrt3\lvert U_s\rvert\lvert I_s\rvert`]],
    card(book + '3 ו־6 · גודל ההספק המדומה במערכת מאוזנת',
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

  add([[4, r`\underline S_s=3V_s I_s^*`]],
    card(book + '4 ו־6 · הספק מרוכב באמצעות מתח מופעי וצמוד הזרם',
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

  add([[4, r`P_{loss}=3R_h(I_r^2+I_s^2)`]],
    card(book + '9 · הפסדי הספק; עמ׳ 23 · שני חצאי קו עם זרמים שונים במודל T',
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
