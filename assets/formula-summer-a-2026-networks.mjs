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

  add([[1, r`U_f=400/\sqrt3=230.94\,V`]], phase);

  add([[1, r`\theta_k=0^\circ,-120^\circ,+120^\circ`]],
    card(book + '3–4 · מתחי מופע במקור סימטרי; בחירת הייחוס בסעיף א׳',
      step('קובעים מאיפה מודדים זוויות',
        'בפתרון נבחר מתח המופע הראשון כייחוס בזווית אפס. במקור תלת־מופעי סימטרי מפרידות 120 מעלות בין המופעים. זו בחירת צירים; היא אינה משנה את גודל הזרמים או המתחים.',
        r`\theta_1=0^\circ`,
        r`\theta_2=-120^\circ`) +
      step('למה המופע השלישי חיובי?',
        'בסדר המופעים שנבחר, המופע השלישי נמצא עוד 120 מעלות אחרי השני. זוויות שנבדלות בסיבוב מלא מצביעות לאותו כיוון.',
        r`\theta_3=-240^\circ`,
        r`-240^\circ+360^\circ=120^\circ`)));

  add([[1, r`I_k=\frac{\textcolor{#1d4e89}{S_k}}{U_f}\angle(\theta_k-\cos^{-1}\textcolor{#087066}{\mathrm{pf}_k})`]],
    card(book + '3–4 ו־6 · הספק חד־מופעי וזווית זרם בעומס השראתי',
      step('כל שורה בטבלה היא ענף אחד',
        'ההספק המדומה הנתון הוא גודל ההספק של עומס חד־מופעי. במצב האפס המחובר כל ענף מקבל את מתח המופע. לכן מחלקים במתח המופע בלבד.',
        r`S_k=U_f|I_k|`,
        r`|I_k|=\frac{S_k}{U_f}`) +
      step('מוצאים כמה הזרם מפגר',
        'מקדם ההספק נותן את הקוסינוס של ההפרש בין מתח הענף לזרם שלו. קוסינוס הפוך מחזיר את ההפרש. בעומס השראתי מחסרים אותו מזווית מתח הענף.',
        r`\varphi_k=\arccos(\mathrm{pf}_k)`,
        r`\angle I_k=\theta_k-\varphi_k`) +
      step('מחברים גודל וזווית',
        'מקבלים מספר מרוכב בצורה קוטבית. בסימן S ללא קו משתמשים כאן בגודל ההספק המדומה, ולכן אין להצמיד אותו בשורה הזאת.',
        r`\underline I_k=\frac{S_k}{U_f}\angle(\theta_k-\varphi_k)`)));

  for (const [tex, S, pf, theta, magnitude, angle, rect] of [
    [r`I_1=\frac{\textcolor{#1d4e89}{55000}}{230.94}\angle(0^\circ-\cos^{-1}\textcolor{#087066}{0.8})`, 55000, 0.8, 0, '238.1570', '-36.8699', '190.5256-j142.8942'],
    [r`I_2=\frac{\textcolor{#1d4e89}{80000}}{230.94}\angle(-120^\circ-\cos^{-1}\textcolor{#087066}{0.84})`, 80000, 0.84, -120, '346.4102', '-152.8599', '-308.2682-j158.0213'],
    [r`I_3=\frac{\textcolor{#1d4e89}{35000}}{230.94}\angle(120^\circ-\cos^{-1}\textcolor{#087066}{0.75})`, 35000, 0.75, 120, '151.5544', '78.5904', '29.9808+j148.5594']
  ]) add([[1, tex]], card(book + '3–4 ו־6 · הצבת נתוני ענף חד־מופעי משאלה 1',
    step('קודם גודל הזרם',
      'ההספק בטבלה נתון בקילו־וולט־אמפר, לכן ממירים לוולט־אמפר. מציבים את מתח המופע המלא כדי לא לאבד דיוק.',
      r`|I|=\frac{S}{U_f}`,
      r`|I|=\frac{` + S + r`}{400/\sqrt3}\approx` + magnitude + r`\,\mathrm A`) +
    step('אחר כך הזווית ביחס לאותו ייחוס',
      'מחסרים את זווית ההספק מזווית המתח של הענף. בהמרה למלבנית הרכיב הממשי הוא גודל כפול קוסינוס והרכיב המדומה הוא גודל כפול סינוס של הזווית הכוללת.',
      r`\angle I=` + theta + r`^\circ-\arccos(` + pf + r`)\approx` + angle + r`^\circ`,
      r`\underline I=|I|(\cos\theta_I+j\sin\theta_I)`,
      r`\underline I\approx` + rect + r`\,\mathrm A`)));

  add([[1, r`I_N=I_1+I_2+I_3`]], card('חוק הזרמים של קירכהוף · צומת העומסים N2 וכיוון זרם האפס שנבחר בפתרון',
    step('סוכמים זרמים בצומת',
      'שלושת זרמי המופעים נכנסים לנקודת הכוכב של העומסים. זרם האפס מוגדר בפתרון כיוצא ממנה אל מקור N1, ולכן הוא שווה לסכום שלהם.',
      r`\underline I_1+\underline I_2+\underline I_3-\underline I_N=0`,
      r`\underline I_N=\underline I_1+\underline I_2+\underline I_3`) +
    step('מחברים רכיבים, לא רק גדלים',
      'זוויות הזרמים שונות. מחברים את החלקים הממשיים ביניהם ואת המדומים ביניהם, ורק אז מוצאים גודל וזווית.',
      r`\operatorname{Re}(I_N)\approx190.5256-308.2682+29.9808`,
      r`\operatorname{Im}(I_N)\approx-142.8942-158.0213+148.5594`,
      r`\underline I_N\approx-87.7618-j152.3560\,\mathrm A`,
      r`\underline I_N\approx175.8252\angle(-119.9433^\circ)\,\mathrm A`) +
    step('היפוך חץ משנה רק את הזווית',
      'אם מגדירים את הזרם ממקור N1 אל העומסים, לוקחים את הנגדי של כל המספר המרוכב. הגודל נשאר זהה והזווית מתווספת במאה ושמונים מעלות.',
      r`-\underline I_N\approx175.8252\angle60.0567^\circ\,\mathrm A`)));

  add([
    [1, r`Z_k=V_k/I_k`],
    [1, r`Z_1=\frac{230.94\mathopen{\angle}\underline{\quad 0^\circ\,}}{238.16\mathopen{\angle}\underline{\quad -36.87^\circ\,}}`],
    [1, r`Z_2=\frac{230.94\mathopen{\angle}\underline{\quad -120^\circ\,}}{346.41\mathopen{\angle}\underline{\quad -152.86^\circ\,}}`],
    [1, r`Z_3=\frac{230.94\mathopen{\angle}\underline{\quad 120^\circ\,}}{151.55\mathopen{\angle}\underline{\quad 78.59^\circ\,}}`]
  ], card('חוק אוהם במספרים מרוכבים · נתוני המצב המחובר משאלה 1; נוסחאון מה״ט, פברואר 2026, עמ׳ 4',
    step('משתמשים בזרם שכבר נמצא',
      'קודם מצאנו את זרם כל עומס ממתח המופע ומהספקו. כעת מחלקים את מתח אותו ענף בזרם שלו במצב התקין. כך מתקבלת העכבה שנשמרת במודל אחרי ניתוק האפס.',
      r`\underline V_k=\underline Z_k\underline I_k`,
      r`\underline Z_k=\frac{\underline V_k}{\underline I_k}`) +
    step('בחילוק מחלקים גדלים ומחסרים זוויות',
      'זוויות המתח והזרם נמדדות ביחס לאותו ייחוס. הפרש הזוויות הוא זווית העומס, ולכן העכבה ההשראתית בעלת חלק מדומה חיובי.',
      r`|Z_k|=\frac{|V_k|}{|I_k|}`,
      r`\angle Z_k=\theta_k-(\theta_k-\varphi_k)=\varphi_k`,
      r`Z_1=\frac{400/\sqrt3}{238.156986}\angle36.8699^\circ`) +
    step('ממירים לרכיבים שאפשר להשתמש בהם בהמשך',
      'החלק הממשי הוא התנגדות והחלק המדומה הוא היגב. היחידה היא אוהם. שומרים את הערכים המלאים במחשבון בחישוב הצומת.',
      r`\underline Z_1\approx0.7757576+j0.5818182\,\Omega`,
      r`\underline Z_2\approx0.5600000+j0.3617243\,\Omega`,
      r`\underline Z_3\approx1.1428571+j1.0079053\,\Omega`)));

  add([
    [1, r`\sum_{k=1}^3\frac{V_k-V}{Z_k}=0`],
    [1, r`V=\frac{\sum V_k/Z_k}{\sum 1/Z_k}`],
    [1, r`V=\frac{-87.76-j152.36}{2.57719-j1.86670}`]
  ], card(book + '4 · סעיף 1.2, חיבור כוכב ללא מוליך אפס; פיתוח משוואת הצומת',
    step('מתח העומס הוא הפרש בין שני הדקים',
      'N1 מוארקת ולכן היא נקודת האפס של המתחים. נסמן את מתח N2 באות V. בכל ענף המתח על העכבה הוא מתח המופע במקור פחות מתח N2. האפס פתוח, ולכן אין מסלול זרם רביעי.' + floating,
      r`\underline I'_k=\frac{\underline V_k-\underline V}{\underline Z_k}`,
      r`\underline I'_1+\underline I'_2+\underline I'_3=0`) +
    step('פותחים סוגריים ומוציאים את מתח הצומת',
      'המתח V זהה בכל שלושת האיברים. מפרידים בכל שבר את מתח המקור ואת מתח הצומת, ומוציאים את V כגורם משותף.',
      r`\sum_k\frac{\underline V_k-\underline V}{\underline Z_k}=0`,
      r`\sum_k\frac{\underline V_k}{\underline Z_k}-\underline V\sum_k\frac1{\underline Z_k}=0`,
      r`\underline V\sum_k\frac1{\underline Z_k}=\sum_k\frac{\underline V_k}{\underline Z_k}`) +
    step('מבודדים את מתח הצומת',
      'מחלקים בסכום המוליכויות המרוכבות. המונה הוא סכום הזרמים במצב המחובר שחושב קודם. הוא אינו זרם באפס אחרי הנתק — אחרי הנתק זרם האפס אפס.',
      r`\underline V=\frac{\sum_k\underline V_k/\underline Z_k}{\sum_k1/\underline Z_k}`,
      r`\underline V\approx\frac{-87.7618-j152.3560}{2.5771875-j1.8666982}`,
      r`\underline V\approx5.7497-j54.9526\,\mathrm V`,
      r`\underline V\approx55.2526\angle(-84.0269^\circ)\,\mathrm V`)));

  add([[1, r`Y=1/Z_1+1/Z_2+1/Z_3`]],
    card(book + '4 · מכנה משוואת הכוכב ללא מוליך אפס; הגדרת מוליכות מרוכבת',
      step('מוליכות היא ההופכי של עכבה',
        'כדי לכתוב זרם כמתח כפול מקדם, מגדירים Y כשווה אחד חלקי Z. יחידת המוליכות היא סימנס. כשיש מספר מרוכב צריך לחשב את ההופכי של כולו.',
        r`\underline Y_k=\frac1{\underline Z_k}`,
        r`\frac1{R+jX}=\frac{R-jX}{R^2+X^2}`) +
      step('מחברים את שלושת ההופכיים',
        'בעומסים ההשראתיים ההופכי בעל חלק מדומה שלילי. מחברים את הרכיבים הממשיים ואת המדומים בנפרד. לא מחברים קודם עכבות ולא הופכים את הסכום שלהן.',
        r`\underline Y_\Sigma=\frac1{\underline Z_1}+\frac1{\underline Z_2}+\frac1{\underline Z_3}`,
        r`\underline Y_\Sigma\approx2.5771875-j1.8666982\,\mathrm S`)));

  add([[1, r`\underline S=S\angle(\cos^{-1}\mathrm{pf})=P+jQ`]],
    card(book + '4 ו־6 · הספק מרוכב וצמוד הזרם',
      step('זווית ההספק היא הפרש הזוויות',
        'בהספק מרוכב כופלים מתח בצמוד של הזרם. ההצמדה הופכת את סימן זווית הזרם, ולכן מתקבל ההפרש בין זווית המתח לזווית הזרם.',
        r`\underline S=\underline V\underline I^*`,
        r`\angle S=\theta_V-\theta_I=\varphi`) +
      step('עוברים מגודל וזווית לשני רכיבים',
        'גודל ההספק נתון בטבלה. זווית ההספק היא קוסינוס הפוך של מקדם ההספק. כל העומסים השראתיים ולכן ההספק התגובתי חיובי, גם כשזרם מופע מסוים נמצא בזווית שלילית.',
        r`\underline S=S(\cos\varphi+j\sin\varphi)`,
        r`P=S\cos\varphi`,
        r`Q=S\sin\varphi`,
        r`55\angle36.8699^\circ=44+j33\,\mathrm{kVA}`)));

  add([
    [1, r`\textcolor{#1d4e89}{P}=44+67.2+26.25=\textcolor{#1d4e89}{137.45}`],
    [1, r`\textcolor{#087066}{Q}=33+43.41+23.15=\textcolor{#087066}{99.56}`]
  ], card(book + '4 ו־6 · חיבור הספקים מרוכבים של שלושת הענפים',
    step('כל הרכיבים הפעילים מצטרפים',
      'ההספק הכולל הוא סכום ההספקים המרוכבים. מחברים קילוואט עם קילוואט וקילו־וואר עם קילו־וואר. כאן ההספק התגובתי של כל ענף חיובי.',
      r`\underline S_\Sigma=\sum_k(P_k+jQ_k)`,
      r`P_\Sigma=44+67.2+26.25=137.45\,\mathrm{kW}`) +
    step('שומרים דיוק לפני חיבור',
      'הערכים 43.41 ו־23.15 שבטבלה מעוגלים להצגה. סכום ההספקים התגובתיים מחושב מהערכים המלאים של סינוס הזווית.',
      r`Q_\Sigma=55\sqrt{1-0.8^2}+80\sqrt{1-0.84^2}`,
      r`\qquad+35\sqrt{1-0.75^2}`,
      r`Q_\Sigma\approx99.557236\,\mathrm{kvar}`)));

  add([[1, r`Q_t=\textcolor{#1d4e89}{P}\tan(\cos^{-1}0.93)`]],
    card(book + '6 ו־16 · משולש ההספקים ותיקון מקדם הספק',
      step('קובעים את זווית היעד',
        'היעד 0.93 הוא קוסינוס זווית ההספק החדשה. זווית היעד קטנה מזווית המצב ההשראתי הקודם.',
        r`\varphi_t=\arccos(0.93)\approx21.5652^\circ`) +
      step('טנגנס הוא תגובתי חלקי פעיל',
        'במשולש ההספקים ההספק התגובתי מול הזווית וההספק הפעיל צמוד לה. כופלים ב־P כדי לבודד את ההספק התגובתי שרוצים להשאיר ברשת.',
        r`\tan\varphi_t=\frac{Q_t}{P}`,
        r`Q_t=P\tan\varphi_t`,
        r`Q_t=137.45\tan(\arccos0.93)`,
        r`Q_t\approx54.323716\,\mathrm{kvar}`)));

  add([[1, r`Q_C=\textcolor{#087066}{Q}-Q_t`]],
    card(book + '16 · ההספק התגובתי הדרוש מסוללת קבלים',
      step('הקבלים מפחיתים את הדרישה ההשראתית',
        'נשתמש ב־Q עם C כגודל חיובי של הפיצוי הקיבולי. ההספק התגובתי החדש של הרשת הוא ההספק ההשראתי הקיים פחות גודל הפיצוי.',
        r`Q_t=Q-Q_C`) +
      step('מבודדים את גודל הסוללה',
        'מעבירים אגפים ומחסרים את מה שרוצים להשאיר ממה שהיה בהתחלה. זו התוצאה לכל הסוללה, לפני חלוקה לשלושת הענפים.',
        r`Q_C=Q-Q_t`,
        r`Q_C\approx99.557236-54.323716`,
        r`Q_C\approx45.233520\,\mathrm{kvar}`)));

  add([
    [1, r`Q_C=3(2\pi f)CU_f^2`],
    [1, r`C=\frac{45233}{3\cdot2\pi\cdot50\cdot230.94^2}`]
  ], card(book + '16 · קיבול סוללה בחיבור כוכב; פיתוח מהספק וזרם של קבל',
    step('מתחילים מקבל אחד',
      'בקבל אידיאלי גודל הזרם שווה לאומגה כפול קיבול כפול מתח. גודל ההספק התגובתי הוא מתח כפול זרם, ולכן מופיע ריבוע המתח.',
      r`I_C=\omega C U_f`,
      r`Q_{C,1}=U_f I_C=\omega C U_f^2`,
      r`\omega=2\pi f`) +
    step('סופרים שלושה ענפים בכוכב',
      'הסוללה מורכבת משלושה קבלים שווים. במצב התקין שמניחים בסעיף ג׳ כל אחד מהם מקבל מתח מופעי של 400 חלקי שורש שלוש. כופלים את הספקו של קבל אחד בשלוש.',
      r`Q_C=3\omega C U_f^2`,
      r`C=\frac{Q_C}{3\omega U_f^2}`) +
    step('מציבים וואר, וולט והרץ',
      'ממירים את 45.23352 הקילו־וואר לוואר. התוצאה בפאראד; כדי לקבל מיקרופאראד מכפילים במיליון. זהו הקיבול של כל קבל.',
      r`C=\frac{45233.5199}{3\cdot2\pi\cdot50\cdot(400/\sqrt3)^2}`,
      r`C\approx0.0008998923\,\mathrm F`,
      r`C\approx899.89\,\mathrm{\mu F}\approx900\,\mathrm{\mu F}`)));

  add([
    [1, r`\frac{Q_{C\Delta}}{Q_{CY}}=\left(\frac{400}{400/\sqrt3}\right)^2=3`],
    [1, r`Q_{C\Delta}=3\cdot45.2335=135.70\,kvar`]
  ], card(book + '16 · השוואת אותם קבלים בכוכב ובמשולש',
    step('מה נשאר קבוע ומה משתנה?',
      'מספר הקבלים, הקיבול והתדר נשארים קבועים. בכוכב כל קבל מקבל מתח מופעי; במשולש הוא מחובר בין שני מופעים ומקבל 400 וולט. זו חלופה לאותם קבלים, בהנחה שהם מתאימים למתח החדש.',
      r`Q_{CY}=3\omega C(400/\sqrt3)^2`,
      r`Q_{C\Delta}=3\omega C\cdot400^2`) +
    step('מחלקים ומצמצמים את המשותף',
      'שלוש, אומגה והקיבול מצטמצמים. מתח הקבל גדל פי שורש שלוש, ולכן ריבועו גדל פי שלוש.',
      r`\frac{Q_{C\Delta}}{Q_{CY}}=\frac{400^2}{(400/\sqrt3)^2}=3`,
      r`Q_{C\Delta}\approx3\cdot45.233520`,
      r`Q_{C\Delta}\approx135.700560\,\mathrm{kvar}`)));

  add([[1, r`Q_{net}=99.56-135.70=-36.14\,kvar`]],
    card(book + '6 ו־16 · מאזן ההספק התגובתי לאחר מעבר למשולש',
      step('שומרים את סימן ההספק',
        'העומסים דורשים הספק תגובתי השראתי חיובי. הקבלים מספקים פיצוי קיבולי, ולכן מחסרים את גודלו. במעבר למשולש הפיצוי גדול מהדרישה.',
        r`Q_{\rm net}=Q_{\rm loads}-Q_{C\Delta}`,
        r`Q_{\rm net}\approx99.557236-135.700560`,
        r`Q_{\rm net}\approx-36.143324\,\mathrm{kvar}`) +
      step('מפרשים את המינוס',
        'תוצאה שלילית מסמנת אופי קיבולי. ההספק הפעיל של העומסים נשמר במודל הקבלים האידיאליים; הסימן אינו הופך את גודל מקדם ההספק לשלילי.',
        r`P_{\rm net}=137.45\,\mathrm{kW}`,
        r`\underline S_{\rm net}=137.45-j36.143324\,\mathrm{kVA}`)));

  add([[1, r`\mathrm{pf}=\frac{P}{\sqrt{P^2+Q_{net}^2}}`]],
    card(book + '6 · מקדם הספק מתוך משולש ההספקים הכולל',
      step('מוצאים את היתר במשולש',
        'ההספק הפעיל והתגובתי הם שני רכיבים מאונכים. גודל ההספק המדומה מתקבל מפיתגורס. גם Q שלילי תורם ריבוע חיובי.',
        r`S=\sqrt{P^2+Q_{\rm net}^2}`) +
      step('קוסינוס הוא הצמוד חלקי היתר',
        'לכן מחלקים את ההספק הפעיל בגודל ההספק המדומה. כיוון ההקדמה או הפיגור נקבע מסימן Q, שנבדק בנפרד.',
        r`\mathrm{pf}=\cos\varphi=\frac P{S}`,
        r`\mathrm{pf}=\frac{137.45}{\sqrt{137.45^2+(-36.143324)^2}}`,
        r`\mathrm{pf}\approx0.9671225`) +
      step('משווים לאותו הספק פעיל',
        'אחרי הפיצוי בכוכב נשארו כ־54.32 קילו־וואר השראתיים, ואחרי המעבר למשולש נשארו כ־36.14 קילו־וואר קיבוליים. הערך המוחלט קטן יותר ולכן גודל המקדם גבוה יותר, וכעת אופיו מקדים.',
        r`|Q_{\rm net}|\approx36.14<54.32\,\mathrm{kvar}`)));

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
