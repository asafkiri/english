// Questionnaire 90624, Summer B 2022. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function summerB22Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2022-summer-b-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`C_0=8\cdot10^{-3}\ \mathrm{\mu F/km}`,
    r`=8\cdot10^{-3}\cdot10^{-6}=8\cdot10^{-9}\ \mathrm{F/km}`
  ], "שאלה 1, עמ׳ 2 · קיבול למופע ולקילומטר",
    step("מה אומרת הקידומת מיקרו?",
      "מיקרו הוא מיליונית. משאירים את הקילומטר במכנה כי בהמשך נציב אורך בקילומטרים.",
      r`1\,\mu\mathrm F=10^{-6}\,\mathrm F`),
    step("מחברים מעריכים בכפל",
      "כופלים את הגורם שכבר מודפס בשאלה במיליונית.",
      r`C_0=8\cdot10^{-3-6}=8\cdot10^{-9}\,\mathrm{F/km}`));

  add(1, [
    r`\omega=2\pi f=314.159\ \mathrm{rad/s}`
  ], "המרת תדר לתדירות זוויתית · הנחת תדר בשאלה 1",
    step("מחזור אחד הוא סיבוב שלם",
      "בכל מחזור הזווית משתנה בשני פאי רדיאנים.",
      r`360^\circ=2\pi\,\mathrm{rad}`),
    step("כמה סיבובים בשנייה?",
      "התדר חסר בשאלה. בהנחת 50 הרץ מקבלים 50 מחזורים בשנייה.",
      r` \omega=2\pi f=100\pi\approx314.159\,\mathrm{rad/s}`));

  add(1, [
    r`I_C=\omega C_0 L\frac{U}{\sqrt3}`
  ], book + "23 · זרם טעינה בקו",
    step("למה יש זרם כשהקצה פתוח?",
      "בין המוליכים ובינם לאדמה יש קיבול. מתח החילופין טוען ופורק אותו גם כשהעומס מנותק. מרכזים את הקיבול של מופע אחד.",
      r`C=C_0L,\qquad X_C=\frac{1}{\omega C}`),
    step("חוק אוהם בענף הקיבולי",
      "בקירוב של מתח אחיד משתמשים במתח מופע. מחלקים בגודל ההיגב ומקבלים את גודל הזרם.",
      r`I_C=\frac{U/\sqrt3}{X_C}`,
      r`I_C=\frac{U}{\sqrt3}\,\omega C_0L`));

  add(1, [
    r`\lvert Q\rvert=\sqrt3\,U I_C=\omega C_0 L U^2`
  ], book + "23 · הספק הטעינה בשלושת המופעים",
    step("הזרם מקדים ברבע מחזור",
      "בקבל אידאלי כל ההספק עיוור. בסימון של צרכן הוא שלילי. בשאלה נתון הגודל.",
      r` \lvert Q\rvert=3U_{ph}I_C=\sqrt3 U I_C`),
    step("מאיפה הגיע ריבוע המתח?",
      "מתח אחד בא מההספק, והשני מזרם הקבל. שני גורמי שורש שלוש מצטמצמים.",
      r`\lvert Q\rvert=\sqrt3 U\cdot\frac{U}{\sqrt3}\omega C_0 L`,
      r` \lvert Q\rvert=\omega C_0 L U^2`));

  add(1, [
    r`L=\frac{\textcolor{#1d4e89}{\lvert Q\rvert}}{2\pi f\,\textcolor{#087066}{C_0}\,U^2}`,
    r`=\frac{\textcolor{#1d4e89}{40\cdot10^6}}{2\pi\cdot50\cdot\textcolor{#087066}{8\cdot10^{-9}}\cdot400000^2}`,
    r`=99.47184\ \mathrm{km}`
  ], book + "23 · בידוד אורך הקו מנוסחת הטעינה",
    step("משאירים את האורך לבדו",
      "מחלקים את שני האגפים בכל מה שכופל את האורך. המתח כאן שלוב.",
      r` \lvert Q\rvert=2\pi f C_0 U^2 L`,
      r`L=\frac{\lvert Q\rvert}{2\pi f C_0 U^2}`),
    step("בודקים כמה מספק קילומטר אחד",
      "ממירים לוולט ולוואר. מחלקים את כל הספק הטעינה בהספק לקילומטר, בהנחת מתח אחיד ותדר 50 הרץ.",
      r`2\pi\cdot50\cdot8\cdot10^{-9}(400000)^2`,
      r` \approx402124\,\mathrm{var/km}`,
      r`L\approx40\,000\,000/402124\approx99.47\,\mathrm{km}`));

  add(1, [
    r`Z_{in}=(0.12+j0.42)L/2+\frac{1}{j\omega C_0L}`
  ], book + "23 · מעגל T בריקם",
    step("עוקבים אחרי הזרם",
      "הקצה הימני פתוח ולכן אין מפל במחצית הימנית. כל זרם הכניסה עובר במחצית השמאלית וממשיך בקבל.<svg role=\"img\" aria-label=\"מעגל T למופע. שתי עכבות טוריות וקבל בנקודת האמצע\" viewBox=\"0 0 300 129\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 40H50V30H105V50H50V40 M105 40H195V30H250V50H195V40 M250 40H285 M15 114H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 40V76 M132 76H168 M132 84H168 M150 84V114\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"114\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"78\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">M</text><text x=\"222\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"285\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"181\" y=\"85\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text></svg>",
      r`Z_h=(0.12+j0.42)L/2`),
    step("מחברים בטור",
      "אותו זרם עובר בשתי העכבות שבמסלול הזה. מתח הכניסה הוא סכום המתחים עליהן.",
      r`Z_C=\frac{1}{j\omega C_0L}`,
      r`Z_{in}=Z_h+Z_C`));

  add(1, [
    r`400000^2\operatorname{Im}(1/Z_{in})=40\cdot10^6`
  ], book + "3 ו־23 · פיתוח נוסף למודל T בריקם",
    step("מחשבים הספק מרוכב בכניסה",
      "מסמנים את המוליכות המרוכבת באות Y. כופלים את מתח המופע בצמוד הזרם ומסכמים שלושה מופעים.",
      r`Y=1/Z_{in},\qquad I=YV_A`,
      r`S=3V_AI^*=3\lvert V_A\rvert^2Y^*=U^2Y^*`),
    step("בודקים את החלק המדומה",
      "הצמוד הופך סימן. הקו קיבולי ולכן ההספק העיוור שלילי. משווים את גודלו לנתון ומנסים אורכים ליד האומדן הראשוני.",
      r`Q=-U^2\operatorname{Im}Y`,
      r`\operatorname{Im}Y=\frac{40\cdot10^6}{400000^2}=0.00025\,\mathrm S`),
    step("בודקים בהצבה",
      "מציבים את האורך בשתי העכבות של המסלול. הפתרון הסמוך לאומדן הוא כ־98.96 ק״מ. בהמשך השאלה משתמשים בקירוב המתח האחיד של סעיף א׳.",
      r`L=98.96\ \Rightarrow\ \operatorname{Im}(1/Z_{in})\approx0.00025`));

  add(1, [
    r`Z=(r_0+jx_0)L`,
    r`=(0.12+j0.42)\cdot99.47184`,
    r`=11.937+j41.778\ \Omega`
  ], book + "13 ו־23 · ענף טורי של קו",
    step("מתחילים בקילומטר אחד",
      "ההתנגדות היא החלק הממשי וההיגב ההשראי הוא החלק המדומה החיובי. היחידות הן אוהם לקילומטר.",
      r`z_0=r_0+jx_0=0.12+j0.42`),
    step("מחברים את הקטעים בטור",
      "כופלים כל רכיב באורך המלא שקיבלנו בסעיף א׳.",
      r`R=0.12\cdot99.47184\approx11.937\,\Omega`,
      r`X=0.42\cdot99.47184\approx41.778\,\Omega`));

  add(1, [
    r`Z_h=Z/2=5.968+j20.889\ \Omega`
  ], book + "23 · שני חצאי מעגל T",
    step("מחלקים את הקו באמצע",
      "בקו אחיד מחצית האורך נותנת מחצית ההתנגדות ומחצית ההיגב.<svg role=\"img\" aria-label=\"מעגל T למופע. שתי עכבות טוריות וקבל בנקודת האמצע\" viewBox=\"0 0 300 129\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 40H50V30H105V50H50V40 M105 40H195V30H250V50H195V40 M250 40H285 M15 114H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 40V76 M132 76H168 M132 84H168 M150 84V114\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"114\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"78\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">M</text><text x=\"222\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"285\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"181\" y=\"85\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text></svg>",
      r`Z_h=(r_0+jx_0)L/2`),
    step("אותו ערך משני הצדדים",
      "סכום שתי העכבות הטוריות חייב להחזיר את עכבת הקו המלאה.",
      r`Z_h\approx(11.937+j41.778)/2`,
      r`Z_h\approx5.968+j20.889\,\Omega`));

  add(1, [
    r`C=\textcolor{#1d4e89}{C_0}\textcolor{#087066}{L}=\textcolor{#1d4e89}{0.008}\cdot\textcolor{#087066}{99.47184}`,
    r`=0.795775\ \mathrm{\mu F}`
  ], book + "23 · הענף האמצעי במעגל T",
    step("מחברים קיבולים לאורך מופע אחד",
      "לכל קילומטר יש אותו קיבול. במודל מרכזים את הקיבול כולו באמצע.<svg role=\"img\" aria-label=\"מעגל T למופע. שתי עכבות טוריות וקבל בנקודת האמצע\" viewBox=\"0 0 300 129\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 40H50V30H105V50H50V40 M105 40H195V30H250V50H195V40 M250 40H285 M15 114H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 40V76 M132 76H168 M132 84H168 M150 84V114\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"114\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"78\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">M</text><text x=\"222\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"285\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"181\" y=\"85\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text></svg>",
      r`C=C_0L`),
    step("שומרים על היחידה",
      "מציבים במיקרופאראד לקילומטר. הקילומטרים מצטמצמים. מעגל התמורה מתאר מופע אחד ולכן אין כפל בשלוש.",
      r`C=0.008\cdot99.47184\approx0.795775\,\mu\mathrm F`));

  add(1, [
    r`Y_C=j\omega C=j314.159\cdot0.795775\cdot10^{-6}`,
    r`=j0.00025\ \mathrm S`
  ], book + "23 · פיתוח המוליכות של ענף הקבל",
    step("מה כופלים במתח כדי לקבל זרם?",
      "המוליכות המרוכבת היא ההופכי של העכבה. בקבל הזרם מקדים את המתח ב־90 מעלות ולכן מכפלת המתח כוללת את הגורם המדומה החיובי.",
      r`Z_C=-j/(\omega C),\quad Y_C=1/Z_C=j\omega C`),
    step("מציבים בפאראד",
      "ממירים ממיקרופאראד. יחידת המוליכות היא סימנס.",
      r`Y_C=j100\pi\cdot0.795775\cdot10^{-6}`,
      r`\approx j0.00025\,\mathrm S`));

  add(1, [
    r`Z_C=1/Y_C=-j4000\ \Omega`
  ], book + "23 · עכבת הקבל במעגל T",
    step("הופכים את המוליכות",
      "מחוק אוהם מתקבלים שני ביטויים לאותו זרם.",
      r`I=V/Z=YV\quad\Rightarrow\quad Z=1/Y`),
    step("למה התקבל מינוס?",
      "הופכי של היחידה המדומה הוא מינוס אותה יחידה, כי הריבוע שלה שווה למינוס אחת.",
      r`1/j=-j,\qquad1/0.00025=4000`,
      r`Z_C=-j4000\,\Omega`));

  add(1, [
    r`V_A=400000/\sqrt3=230940.11\mathopen{\angle}\underline{\quad 0^\circ\,}\ \mathrm V`
  ], book + "3 · מתח המופע בתחילת קו מאוזן",
    step("עוברים למעגל של מופע אחד",
      "בשאלה נתון מתח בין שני קווים. הפרש שני מתחי מופע שווים בזווית של 120 מעלות גדול פי שורש שלוש מכל אחד.",
      r`U=\sqrt3\,\lvert V_A\rvert`),
    step("בוחרים ייחוס לזוויות",
      "מותר למדוד את כל הזוויות ביחס למתח המופע בתחילת הקו.",
      r`V_A=\frac{400000}{\sqrt3}\angle0^\circ`,
      r`\approx230940.11\angle0^\circ\,\mathrm V`));

  add(1, [
    r`I_A=300\angle[-\cos^{-1}(0.9)]\ \mathrm A`
  ], book + "6 · רכיבי זרם ומקדם הספק",
    step("מוצאים את זווית הפיגור",
      "האות L בשאלה מציינת עומס השראי. מקדם ההספק הוא קוסינוס הזווית בין המתח לזרם. עובדים במעלות.",
      r` \varphi_A=\cos^{-1}(0.9)\approx25.842^\circ`),
    step("מחסרים מזווית המתח",
      "הזרם מפגר אחרי מתח הייחוס. במעבר לרכיבים החלק המדומה שלילי.",
      r`I_A=300\angle(-25.842^\circ)`,
      r`I_A\approx270-j130.767\,\mathrm A`));

  add(1, [
    r`V_M=V_A-\textcolor{#1d4e89}{I_A}\textcolor{#087066}{Z_h}`,
    r`=230940.11-\textcolor{#1d4e89}{ (270-j130.767)}`,
    r`\qquad\cdot\textcolor{#087066}{(5.9683+j20.8891)}`,
    r`=230940.11-(4343.05+j4859.60)`,
    r`=226597.06-j4859.60\ \mathrm V`
  ], book + "23 · חוק אוהם במחצית הראשונה",
    step("איזה זרם עובר כאן?",
      "עד נקודת הפיצול כל זרם הכניסה עובר בעכבה השמאלית.<svg role=\"img\" aria-label=\"מעגל T למופע. שתי עכבות טוריות וקבל בנקודת האמצע\" viewBox=\"0 0 300 129\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 40H50V30H105V50H50V40 M105 40H195V30H250V50H195V40 M250 40H285 M15 114H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 40V76 M132 76H168 M132 84H168 M150 84V114\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"114\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"78\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">M</text><text x=\"222\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"285\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"181\" y=\"85\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text></svg>",
      r`\Delta V_1=I_AZ_h`,
      r`=(270-j130.767)(5.9683+j20.8891)`),
    step("מחסרים את המפל המרוכב",
      "מחוק המתחים מתח ההתחלה שווה לסכום המפל ומתח האמצע. מחסרים ממשי מממשי ומדומה ממדומה.",
      r`V_M=V_A-\Delta V_1`,
      r`\approx230940.11-(4343.05+j4859.60)`,
      r`\approx226597.06-j4859.60\,\mathrm V`));

  add(1, [
    r`I_C=\textcolor{#1d4e89}{Y_C}\textcolor{#087066}{V_M}`,
    r`=\textcolor{#1d4e89}{j0.00025}\cdot\textcolor{#087066}{(226597.06-j4859.60)}`,
    r`=1.215+j56.649\ \mathrm A`
  ], book + "23 · זרם הענף האמצעי",
    step("איזה מתח רואה הקבל?",
      "הקבל מחובר בנקודת האמצע. משתמשים במתח שחישבנו שם אחרי המפל הראשון.",
      r`I_C=V_M/Z_C=Y_CV_M`),
    step("כפל במספר מדומה",
      "כפל ביחידה המדומה מסובב ב־90 מעלות. החלק המדומה השלילי של המתח תורם רכיב ממשי חיובי.",
      r`j(a+jb)=-b+ja`,
      r`I_C\approx0.00025(4859.60+j226597.06)`,
      r`\approx1.215+j56.649\,\mathrm A`));

  add(1, [
    r`I_B=I_A-I_C`,
    r`=(270-j130.767)-(1.215+j56.649)`,
    r`=268.785-j187.416\ \mathrm A`
  ], book + "23 · חוק הזרמים בצומת האמצע",
    step("הזרם מתפצל לשני ענפים",
      "כעת הקצה מחובר לעומס. זרם הכניסה שווה לסכום הזרם בקבל והזרם שממשיך ימינה.<svg role=\"img\" aria-label=\"מעגל T למופע. שתי עכבות טוריות וקבל בנקודת האמצע\" viewBox=\"0 0 300 129\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 40H50V30H105V50H50V40 M105 40H195V30H250V50H195V40 M250 40H285 M15 114H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 40V76 M132 76H168 M132 84H168 M150 84V114\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"40\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"114\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"78\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"150\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">M</text><text x=\"222\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z / 2</text><text x=\"285\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"181\" y=\"85\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text></svg>",
      r`I_A=I_C+I_B`),
    step("מחסרים לפי רכיבים",
      "הרכיב המדומה של הקבל חיובי. כשמחסרים אותו מתקבל רכיב שלילי גדול יותר בגודלו. לכן גודל זרם העומס יכול לעלות על גודל זרם הכניסה.",
      r`I_B=I_A-I_C`,
      r`\approx(270-1.215)+j(-130.767-56.649)`,
      r`\approx327.67\angle(-34.89^\circ)\,\mathrm A`));

  add(1, [
    r`V_B=V_M-I_B Z_h`,
    r`\Delta V_2=I_B Z_h`,
    r`\begin{aligned}&=(268.785-j187.416)\\&\quad\cdot(5.9683+j20.8891)\end{aligned}`,
    r`=5519.15+j4496.12\ \mathrm V`
  ], book + "23 · חוק אוהם במחצית השנייה",
    step("אחרי הפיצול נשאר זרם העומס",
      "לשתי המחציות אותה עכבה, אבל הזרמים שונים. המפל השני נקבע לפי הזרם שממשיך אל הקצה המקבל.",
      r`\Delta V_2=I_BZ_h`),
    step("כופלים במחשבון במצב מרוכב",
      "שומרים את הסימן של כל רכיב. המפל עצמו הוא מתח מופע מרוכב.",
      r`I_B\approx268.785-j187.416`,
      r`Z_h\approx5.9683+j20.8891`,
      r`\Delta V_2\approx5519.15+j4496.12\,\mathrm V`,
      r`V_B=V_M-\Delta V_2`));

  add(1, [
    r`V_B=(226597.06-j4859.60)`,
    r`\qquad-(5519.15+j4496.12)`,
    r`=221077.91-j9355.71\ \mathrm V`
  ], book + "23 · חוק המתחים בין האמצע לקצה",
    step("מבודדים את מתח הקצה",
      "לאורך המחצית הימנית מתח האמצע מתחלק למפל ולמתח על העומס.",
      r`V_M=\Delta V_2+V_B`),
    step("מחסרים את שני הרכיבים",
      "חשוב לשמור את הזווית להמשך חישוב מקדם ההספק.",
      r`\Re V_B\approx226597.06-5519.15`,
      r`\Im V_B\approx-4859.60-4496.12`,
      r`V_B\approx221077.91-j9355.71\,\mathrm V`));

  add(1, [
    r`U_B=\sqrt3\,\lvert V_B\rvert=\sqrt3\cdot221275.79`,
    r`\approx383260.9\ \mathrm V`
  ], book + "3 ו־23 · חזרה למתח שלוב",
    step("מוצאים את גודל מתח המופע",
      "לוקחים את אורך הווקטור לפי פיתגורס, או את הגודל בהצגה קוטבית.",
      r`\lvert V_B\rvert\approx\sqrt{221077.91^2+9355.71^2}`,
      r`\approx221275.79\,\mathrm V`),
    step("חוזרים לשתי פאזות",
      "בקו מאוזן גודל המתח השלוב גדול פי שורש שלוש. מחלקים באלף כדי לדווח בק״ו.",
      r`U_B=\sqrt3\,\lvert V_B\rvert\approx383.26\,\mathrm{kV}`));

  add(1, [
    r`\varphi_B=\angle V_B-\angle I_B`,
    r`=-2.423^\circ-(-34.887^\circ)=32.464^\circ`,
    r`PF_B=\cos(32.464^\circ)=0.8437`
  ], book + "3 ו־6 · זווית ההספק בקצה המקבל",
    step("משווים באותה נקודה",
      "בהספק מרוכב כופלים את המתח בצמוד הזרם. הצמדה הופכת את זווית הזרם ולכן מחסרים זוויות. גם מתח הקצה הסתובב ביחס למקור.",
      r`S_B=3V_BI_B^*`,
      r`\varphi_B=\angle V_B-\angle I_B`),
    step("בודקים מי מפגר",
      "הזרם בזווית שלילית יותר ממתח המופע המקומי. הוא מפגר ולכן מקדם ההספק השראתי.",
      r`\varphi_B\approx-2.423^\circ-(-34.887^\circ)`,
      r`PF_B=\cos(32.464^\circ)\approx0.844`));

  add(2, [
    r`V=400/\sqrt3=230.94\ \mathrm V`,
    r`V_1=V\mathopen{\angle}\underline{\quad 0^\circ\,},\quad V_2=V\mathopen{\angle}\underline{\quad -120^\circ\,}`,
    r`V_3=V\mathopen{\angle}\underline{\quad 120^\circ\,}`
  ], book + "3–4 · מתחי המקור בכוכב, סדר מופעים חיובי",
    step("ממתח שלוב למתח מופע",
      "נתון מתח בין שני קווים. מחלקים בשורש שלוש כדי לקבל את המתח בין כל מופע לאפס.",
      r`V=400/\sqrt3\approx230.94\,\mathrm V`),
    step("קובעים את שלוש הזוויות",
      "בוחרים את המופע הראשון כייחוס. כל מופע מפגר ב־120 מעלות אחרי קודמו. מינוס 240 מעלות שקול לפלוס 120.",
      r`V_1=V\angle0^\circ,\quad V_2=V\angle(-120^\circ)`,
      r`V_3=V\angle120^\circ`));

  add(2, [
    r`U_{12}=346.41+j200=400\mathopen{\angle}\underline{\quad 30^\circ\,}`,
    r`U_{13}=346.41-j200=400\mathopen{\angle}\underline{\quad -30^\circ\,}`
  ], book + "3 ו־5 · חיסור מתחי מופע",
    step("הסדר של שתי הספרות קובע",
      "המתח על ענף במשולש הוא הפרש המתחים בשני קצותיו. רושמים את המופעים ברכיבים כדי לראות את הסימן.",
      r`V_1\approx230.94`,
      r`V_2\approx-115.47-j200`,
      r`V_3\approx-115.47+j200`),
    step("מחסרים מהראשון",
      "החלק הממשי זהה. החלק המדומה מתהפך בחיסור ולכן הזוויות מנוגדות.",
      r`U_{12}=V_1-V_2=400\angle30^\circ`,
      r`U_{13}=V_1-V_3=400\angle(-30^\circ)`));

  add(2, [
    r`I_{12}=\frac{\textcolor{#1d4e89}{U_{12}}}{\textcolor{#087066}{Z_1}}=\frac{\textcolor{#1d4e89}{400\mathopen{\angle}\underline{\quad 30^\circ\,}}}{\textcolor{#087066}{8\mathopen{\angle}\underline{\quad 25^\circ\,}}}=50\mathopen{\angle}\underline{\quad 5^\circ\,}`,
    r`I_{13}=\frac{400\mathopen{\angle}\underline{\quad -30^\circ\,}}{8\mathopen{\angle}\underline{\quad 25^\circ\,}}=50\mathopen{\angle}\underline{\quad -55^\circ\,}`
  ], book + "5 · חוק אוהם בשני ענפי המשולש שיוצאים מקו 1",
    step("מחלקים בהצגה קוטבית",
      "מחלקים גדלים ומחסרים זוויות. כל ענף מחובר בין שני קווים ולכן רואה 400 וולט.",
      r`I_{1k}=U_{1k}/Z_1,\qquad400/8=50`),
    step("אותה עכבה ושתי זוויות מתח",
      "בשני הענפים מחסרים 25 מעלות מזווית המתח בכיוון הזרם שבחרנו.",
      r`I_{12}=50\angle(30^\circ-25^\circ)`,
      r`I_{13}=50\angle(-30^\circ-25^\circ)`));

  add(2, [
    r`I_{1Y}=\frac{V_1}{Z_2}=\frac{230.94\mathopen{\angle}\underline{\quad 0^\circ\,}}{12\mathopen{\angle}\underline{\quad 50^\circ\,}}`,
    r`=19.245\mathopen{\angle}\underline{\quad -50^\circ\,}\ \mathrm A`
  ], book + "4 · כוכב מאוזן ללא מוליך אפס",
    step("למה אפשר להשתמש במתח מופע?",
      "שלוש עכבות הכוכב שוות. במקור מאוזן סכום מתחי המופע אפס, ולכן גם מתח נקודת הכוכב ביחס לאפס הוא אפס.",
      r`V_Y=\frac{V_1+V_2+V_3}{3}=0`),
    step("חוק אוהם בענף הראשון",
      "מחלקים את מתח המופע בעכבת הכוכב ומחסרים זוויות.",
      r`I_{1Y}=\frac{V_1-V_Y}{Z_2}=\frac{230.94\angle0^\circ}{12\angle50^\circ}`,
      r`\approx19.245\angle(-50^\circ)\,\mathrm A`));

  add(2, [
    r`I_{L1}=\textcolor{#1d4e89}{(I_{12}+I_{13})}+\textcolor{#087066}{I_{1Y}}`,
    r`=\textcolor{#1d4e89}{(78.489-j36.600)}`,
    r`\qquad+\textcolor{#087066}{(12.370-j14.743)}`,
    r`\approx90.859-j51.342\ \mathrm A`
  ], book + "4–5 · חוק הזרמים בקו 1",
    step("סופרים את הענפים המחוברים לקו",
      "שני ענפים במשולש וענף אחד בכוכב יוצאים מקו 1. העומס היחיד מחובר לקו 2. בחרנו בשני זרמי המשולש כיוצאים מאותה נקודה, ולכן מחברים.",
      r`I_{L1}=I_{12}+I_{13}+I_{1Y}`),
    step("מחברים וקטורים",
      "מקלידים במצב מרוכב ובמעלות. אפשר גם לחבר בנפרד את הרכיבים הממשיים והמדומים. מעגלים בסוף.",
      r`I_{12}+I_{13}\approx78.489-j36.600`,
      r`I_{1Y}\approx12.370-j14.743`,
      r`I_{L1}\approx104.36\angle(-29.47^\circ)\,\mathrm A`));

  add(2, [
    r`I_{Z3}=\frac{V_2}{Z_3}=\frac{230.94\mathopen{\angle}\underline{\quad -120^\circ\,}}{4\mathopen{\angle}\underline{\quad 10^\circ\,}}`,
    r`=57.735\mathopen{\angle}\underline{\quad -130^\circ\,}\ \mathrm A`,
    r`I_{Z3}=57.735\mathopen{\angle}\underline{\quad -130^\circ\,}`
  ], book + "3 · חוק אוהם בעומס היחיד, איור השאלה בעמ׳ 3",
    step("עוקבים אחרי שני ההדקים",
      "העכבה השלישית מחוברת בין קו 2 לאפס. פתיחת המפסק במשולש אינה מנתקת אותה. היא מקבלת מתח מופע בזווית מינוס 120 מעלות.",
      r`I_{Z3}=V_2/Z_3`),
    step("מחלקים גדלים ומחסרים זוויות",
      "העכבה בגודל ארבעה אוהם ובזווית עשר מעלות.",
      r`I_{Z3}=\frac{230.94}{4}\angle(-120^\circ-10^\circ)`,
      r`\approx57.735\angle(-130^\circ)\,\mathrm A`));

  add(2, [
    r`I_N=-I_{Z3}=57.735\mathopen{\angle}\underline{\quad 50^\circ\,}\ \mathrm A`,
    r`I_{L1}+I_{L2}+I_{L3}\approx-37.111-j44.228`,
    r`I_N\approx37.111+j44.228\ \mathrm A`
  ], book + "3–5 · חוק הזרמים לפי החצים באיור השאלה בעמ׳ 3",
    step("מה חוזר באפס?",
      "למשולש ולכוכב שבאיור אין חיבור לאפס. לכן רק זרם העומס היחיד חוזר בו. החץ של האפס צויר לכיוון העומסים כמו חצי הפאזות.",
      r`I_{L1}+I_{L2}+I_{L3}+I_N=0`,
      r`I_N=-I_{Z3}`),
    step("מינוס הופך כיוון",
      "מוסיפים 180 מעלות בלי לשנות גודל. התוצאה נשמרת גם כשהמפסק נפתח, כי רק ענף בין שתי פאזות התנתק.",
      r`\angle I_N=-130^\circ+180^\circ=50^\circ`,
      r`I_N\approx37.111+j44.228\,\mathrm A`));

  add(2, [
    r`U_{31}=V_3-V_1=-U_{13}`,
    r`=-346.41+j200=400\mathopen{\angle}\underline{\quad 150^\circ\,}\ \mathrm V`,
    r`U_{21}=-U_{12}=400\mathopen{\angle}\underline{\quad -150^\circ\,}\ \mathrm V`
  ], book + "3 ו־5 · היפוך כיוון של מתח שלוב",
    step("מחליפים את סדר החיסור",
      "היפוך ההדקים הופך את סימן המתח. במישור המרוכב זה סיבוב בחצי מעגל.",
      r`U_{31}=V_3-V_1=-U_{13}`,
      r`U_{21}=V_2-V_1=-U_{12}`),
    step("משאירים את הגודל 400 וולט",
      "מוסיפים או מחסרים 180 מעלות כדי להישאר בטווח התצוגה הרגיל במחשבון.",
      r`-30^\circ+180^\circ=150^\circ`,
      r`30^\circ-180^\circ=-150^\circ`));

  add(2, [
    r`I_{31}=\frac{\textcolor{#1d4e89}{400\mathopen{\angle}\underline{\quad 150^\circ\,}}}{\textcolor{#087066}{8\mathopen{\angle}\underline{\quad 25^\circ\,}}}=50\mathopen{\angle}\underline{\quad 125^\circ\,}`,
    r`I_{21}=\frac{400\mathopen{\angle}\underline{\quad -150^\circ\,}}{8\mathopen{\angle}\underline{\quad 25^\circ\,}}=50\mathopen{\angle}\underline{\quad -175^\circ\,}`
  ], book + "5 · זרמי המשולש כשהמפסק פתוח",
    step("מזהים את הענף שנותק",
      "באיור הנקודה A מחוברת לקו 3 והנקודה B לקו 2. פתיחת המפסק מאפסת את הזרם רק ביניהן. מכל אחד מהקווים האלה נשאר ענף לקו 1.<svg role=\"img\" aria-label=\"הענף בין קווים 2 ו־3 פתוח. משניהם נשאר ענף לקו 1\" viewBox=\"0 0 300 148\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M150 25L45 112H124 M176 112H255L150 25\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M124 112L166 86\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"25\" r=\"4\" fill=\"#19334f\"/><circle cx=\"45\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><circle cx=\"255\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><circle cx=\"124\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><circle cx=\"176\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><text x=\"150\" y=\"18\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L1</text><text x=\"45\" y=\"136\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L3 · A</text><text x=\"255\" y=\"136\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L2 · B</text><text x=\"79\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₁</text><text x=\"221\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₁</text><text x=\"149\" y=\"136\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">I₂₃ = 0</text></svg>",
      r`I_{23}=0`),
    step("מחלקים בעכבת הענף שנשאר",
      "לשני הענפים גודל זרם זהה וזוויות שונות. בכל אחד מפחיתים את זווית העכבה.",
      r`I_{31}=\frac{400\angle150^\circ}{8\angle25^\circ}=50\angle125^\circ`,
      r`I_{21}=\frac{400\angle(-150^\circ)}{8\angle25^\circ}=50\angle(-175^\circ)`));

  add(2, [
    r`I_{3Y}=\frac{230.94\mathopen{\angle}\underline{\quad 120^\circ\,}}{12\mathopen{\angle}\underline{\quad 50^\circ\,}}=19.245\mathopen{\angle}\underline{\quad 70^\circ\,}`,
    r`I_{2Y}=\frac{230.94\mathopen{\angle}\underline{\quad -120^\circ\,}}{12\mathopen{\angle}\underline{\quad 50^\circ\,}}`,
    r`=19.245\mathopen{\angle}\underline{\quad -170^\circ\,}`
  ], book + "4 · הכוכב נשאר מאוזן",
    step("המפסק נמצא במשולש",
      "הוא אינו משנה את מתחי המקור או את עכבות הכוכב. נקודת הכוכב נשארת במתח אפס ביחס לאפס של המקור.",
      r`\lvert I_Y\rvert=\frac{400/\sqrt3}{12}\approx19.245\,\mathrm A`),
    step("כל זרם מפגר ב־50 מעלות",
      "מחסרים את זווית העכבה מזווית המופע המתאים.",
      r`\angle I_{3Y}=120^\circ-50^\circ=70^\circ`,
      r`\angle I_{2Y}=-120^\circ-50^\circ=-170^\circ`));

  add(2, [
    r`I_{L3}=\textcolor{#1d4e89}{I_{31}}+\textcolor{#087066}{I_{3Y}}`,
    r`=\textcolor{#1d4e89}{(-28.679+j40.958)}`,
    r`\qquad+\textcolor{#087066}{(6.582+j18.084)}`,
    r`\approx-22.097+j59.042\ \mathrm A`
  ], book + "4–5 · צומת קו 3 כשהמפסק פתוח",
    step("אילו זרמים נשארו?",
      "מהמשולש נשאר הענף לקו 1. אליו מצטרף הענף השלישי בכוכב. העומס היחיד מחובר לקו אחר.<svg role=\"img\" aria-label=\"הענף בין קווים 2 ו־3 פתוח. משניהם נשאר ענף לקו 1\" viewBox=\"0 0 300 148\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M150 25L45 112H124 M176 112H255L150 25\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M124 112L166 86\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"25\" r=\"4\" fill=\"#19334f\"/><circle cx=\"45\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><circle cx=\"255\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><circle cx=\"124\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><circle cx=\"176\" cy=\"112\" r=\"4\" fill=\"#19334f\"/><text x=\"150\" y=\"18\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L1</text><text x=\"45\" y=\"136\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L3 · A</text><text x=\"255\" y=\"136\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L2 · B</text><text x=\"79\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₁</text><text x=\"221\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₁</text><text x=\"149\" y=\"136\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">I₂₃ = 0</text></svg>",
      r`I_{L3}=I_{31}+I_{3Y}`),
    step("מחברים עם הזוויות",
      "כל זרם נכתב לפי גודלו כפול קוסינוס הזווית ועוד החלק המדומה לפי סינוס הזווית.",
      r`I_{31}\approx-28.679+j40.958`,
      r`I_{3Y}\approx6.582+j18.084`,
      r`I_{L3}\approx63.04\angle110.52^\circ\,\mathrm A`));

  add(2, [
    r`I_{L2}=I_{21}+I_{2Y}+I_{Z3}`,
    r`\Re I_{L2}=-49.810-18.953-37.111`,
    r`\Im I_{L2}=-4.358-3.342-44.228`,
    r`I_{L2}\approx-105.874-j51.927\ \mathrm A`
  ], book + "3–5 · צומת קו 2 כשהמפסק פתוח",
    step("כאן יש שלושה זרמים",
      "סופרים את הענף שנותר במשולש, ענף הכוכב והעומס המחובר לאפס. כיוון כל הזרמים נבחר מהקו אל הענף.",
      r`I_{L2}=I_{21}+I_{2Y}+I_{Z3}`),
    step("מחברים רכיבים בנפרד",
      "שומרים את הספרות במחשבון. שני הרכיבים של הסכום שליליים, ולכן הזווית המוצגת קרובה למינוס 180 מעלות.",
      r`\Re I_{L2}\approx-49.810-18.953-37.111`,
      r`\Im I_{L2}\approx-4.358-3.342-44.228`,
      r`I_{L2}\approx117.92\angle(-153.87^\circ)\,\mathrm A`));

  add(3, [
    r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\S_K=\sqrt3\cdot U_K\cdot I_K\\I_{k,g}=\frac{S_k}{\sqrt3 U_g}\end{gathered}`,
    r`=\frac{800}{\sqrt3\cdot160}\approx2.88675\,\mathrm{kA}`
  ], book + "12 · הספק קצר של רשת המזינה שנאי",
    step("מתחילים בהספק הקצר",
      "השאלה נותנת את חוזק הרשת באמצעות הספק קצר תלת־מופעי. מחלקים במתח השלוב ובשורש שלוש כדי למצוא את זרם הקצר בצד הגבוה.",
      r`X_s=\frac{U_n^2}{S_k}`,
      r`S_K=\sqrt3\cdot U_K\cdot I_K`,
      r`S_k=\sqrt3 U_g I_{k,g}`,
      r`I_{k,g}=\frac{S_k}{\sqrt3 U_g}`),
    step("מתאימים יחידות",
      "מגה־וולט־אמפר חלקי קילו־וולט נותן קילו־אמפר. משתמשים ב־160 ק״ו לפי הנוסח ויחס השנאים, אף שבאיור מסומן גם 161.",
      r`I_{k,g}=\frac{800}{\sqrt3\cdot160}\approx2.88675\,\mathrm{kA}`));

  add(3, [
    r`U_{ph,g}=\frac{160}{\sqrt3}\approx92.376\,\mathrm{kV}`,
    r`X_g\approx\frac{U_{ph,g}}{I_{k,g}}`,
    r`=\frac{160/\sqrt3}{800/(\sqrt3\cdot160)}=32\,\Omega`,
    r`X_g=\frac{U_g^2}{S_k}=\frac{(160\,000)^2}{800\cdot10^6}=32\ \Omega`
  ], book + "3 ו־12 · עכבת הרשת מחוק אוהם",
    step("מחשבים זרם קצר ומתח מופע",
      "לחוק אוהם של מופע אחד דרוש המתח בין מופע לאפס. הזרם המתאים כאן הוא זרם הקצר של הרשת לפי הספק הקצר.",
      r`I_{k,g}=\frac{800}{\sqrt3\cdot160}\approx2.887\,\mathrm{kA}`,
      r`U_{ph,g}=160/\sqrt3\approx92.376\,\mathrm{kV}`),
    step("מחלקים מתח בזרם",
      "בהזנחת ההתנגדות גודל העכבה שווה להיגב. ק״ו חלקי ק״א נותן אוהם.",
      r`X_g\approx\frac{U_{ph,g}}{I_{k,g}}=\frac{160/\sqrt3}{800/(\sqrt3\cdot160)}=32\,\Omega`),
    step("איך מתקבל הקיצור בנוסחאון?",
      "חלוקה בשבר היא כפל בהופכי. שורש שלוש מצטמצם והמתח מופיע פעמיים.",
      r`\frac{U_g}{\sqrt3}\cdot\frac{\sqrt3 U_g}{S_k}=\frac{U_g^2}{S_k}`));

  add(3, [
    r`X_g^{\prime}=32\left(\frac{400}{160\,000}\right)^2`,
    r`=0.0002\ \Omega=0.200\ \mathrm{m\Omega}`,
    r`\begin{gathered}Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2\\X_{T1}^{\prime}=X_{T2}^{\prime}=2.592\left(\frac{400}{36000}\right)^2\end{gathered}`,
    r`=0.320\ \mathrm{m\Omega}`,
    r`Z_L^{\prime}=(2.4+j8)\left(\frac{400}{36000}\right)^2`,
    r`=(0.296296+j0.987654)\ \mathrm{m\Omega}`
  ], book + "13 · שיקוף עכבות לצד הקצר",
    step("למה היחס בריבוע?",
      "נסמן את יחס המתח החדש לישן באות קטנה. המתח מוכפל ביחס והזרם מתחלק באותו יחס בשנאי אידאלי. בחוק אוהם מתקבלים שני גורמים זהים.",
      r`a=U_{\rm new}/U_{\rm old}`,
      r`Z'=\frac{aV}{I/a}=a^2 Z`),
    step("בודקים באיזה צד חושבה כל עכבה",
      "הרשת חושבה ב־160 ק״ו. שני השנאים העליונים והקווים חושבו ב־36 ק״ו. מעבירים ל־400 וולט ומכפילים באלף למיליאוהם.",
      r`32(400/160000)^2=0.0002\,\Omega`,
      r`2.592(400/36000)^2=0.00032\,\Omega`),
    step("גם החלק המדומה עובר שיקוף",
      "בקווים מכפילים באותו יחס בריבוע את שני הרכיבים. העכבה של השנאי האחרון תחושב ישירות בצד 400 וולט.",
      r`Z'_L=(2.4+j8)/90^2\,\Omega`,
      r`\approx(0.2963+j0.9877)\,\mathrm{m\Omega}`));

  add(3, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`\begin{gathered}Z_{T1}=Z_{T2}=\frac{11\cdot36000^2}{100\cdot55\cdot10^6}\\=2.592\,\Omega\end{gathered}`
  ], book + "12 · גודל העכבה בכל אחד משני השנאים העליונים",
    step("מה מסמנים הגדלים?",
      "בניסוי קצר בודקים איזה אחוז מהמתח הנקוב דרוש כדי להעביר זרם נקוב. מכניסים את המספר שבאחוזים למונה. המכנה כבר כולל חלוקה במאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מדוע משתמשים ב־36 ק״ו?",
      "בוחרים את הצד שממנו יוצא קו החלוקה. החישוב הוא לשנאי יחיד, לכן מציבים את מלוא הספקו בנפרד בכל אחד מהענפים.",
      r`\begin{gathered}Z_{T1}=Z_{T2}=\frac{11\cdot36000^2}{100\cdot55\cdot10^6}\\=2.592\,\Omega\end{gathered}`));

  add(3, [
    r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
    r`\begin{gathered}X_{T1}=X_{T2}\approx\sqrt{2.592^2-0^2}\\=2.592\,\Omega\end{gathered}`
  ], book + "12 · היגב השקול לגודל העכבה בקירוב",
    step("מה נותר אם מזניחים התנגדות?",
      "גודל העכבה הוא היתר במשולש העכבות. כאשר ההתנגדות זניחה, אורך הניצב ההיגבי שווה בקירוב לגודל העכבה.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
      r`R_{TR}\approx0\ \Rightarrow\ X_{TR}\approx Z_{TR}`),
    step("איך מפרשים את התוצאה?",
      "כל אחד מהשנאים מוסיף היגב השראי. מעבירים כל היגב לצד הקצר לפני חיבורו להיגב של הקו המתאים.",
      r`\begin{gathered}X_{T1}=X_{T2}\approx\sqrt{2.592^2-0^2}\\=2.592\,\Omega\end{gathered}`,
      r`Z_{T1}\approx j2.592\,\Omega`));

  add(3, [
    r`Z_{T4}=\frac{6\cdot400^2}{100\cdot2.5\cdot10^6}`,
    r`=0.00384\,\Omega`,
    r`X_{T4}\approx\sqrt{0.00384^2-0^2}`,
    r`=0.00384\,\Omega=3.840\,\mathrm{m\Omega}`
  ], book + "12 · השנאי התחתון במסלול הקצר",
    step("באיזה מתח מציבים?",
      "לשנאי הרביעי יש משני של 400 וולט. מחשבים כבר ביחס לצד הזה. המתח בריבוע וההספק הנקוב בוולט־אמפר.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
      r`Z_{T4}=\frac{6\cdot400^2}{100\cdot2.5\cdot10^6}`,
      r`=0.00384\,\Omega`),
    step("מהו ההיגב במיליאוהם?",
      "באותו קירוב מזניחים את ההתנגדות. מכפילים באלף כדי לקבל את היחידות של שאר הרכיבים בצד הקצר.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
      r`X_{T4}\approx\sqrt{0.00384^2-0^2}`,
      r`=0.00384\,\Omega=3.840\,\mathrm{m\Omega}`));

  add(3, [
    r`Z_L=20(0.12+j0.4)=2.4+j8\ \Omega`
  ], book + "13 · עכבת קו",
    step("קוראים ערכים לקילומטר",
      "לכל קו אורך 20 ק״מ. מכפילים בנפרד את ההתנגדות ואת ההיגב באורך.",
      r`R=0.12\cdot20=2.4\,\Omega`,
      r`X=0.4\cdot20=8\,\Omega`),
    step("כותבים כעכבה מרוכבת",
      "זהו היגב השראי ולכן סימנו חיובי. שני הקווים שווים. את החיבור ביניהם קובעים בנפרד לפי מצב המקשר.",
      r`Z_L=R+jX=2.4+j8\,\Omega`));

  add(3, [
    r`Z_p=Z_L^{\prime}+jX_{T2}^{\prime}`,
    r`=0.296296+j(0.987654+0.320)`,
    r`=0.296296+j1.307654\ \mathrm{m\Omega}`
  ], book + "12–13 · העכבה של מסלול הזנה אחד",
    step("עוקבים אחרי מסלול יחיד",
      "בדרך התחתונה עוברים דרך השנאי השני והקו השני בטור. במסלול העליון יש צמד זהה. כל הערכים כבר במיליאוהם בצד הקצר.",
      r`Z_p=Z'_L+jX'_{T2}`),
    step("איפה מוסיפים את היגב השנאי?",
      "בהזנחת התנגדות השנאי הוא תורם רק לחלק המדומה.",
      r`Z_p=0.296296+j(0.987654+0.320)`,
      r`=(0.296296+j1.307654)\,\mathrm{m\Omega}`));

  add(3, [
    r`Z_{cl}=jX_g^{\prime}+\frac{\textcolor{#1d4e89}{Z_p}}{2}+jX_{T4}`,
    r`\begin{aligned}&=j0.2+\frac{\textcolor{#1d4e89}{0.296296+j1.307654}}{2}\\&\quad{}+j3.84\end{aligned}`,
    r`=0.148148+j4.693827\ \mathrm{m\Omega}`
  ], "שאלה 3, איור א׳ בעמ׳ 4 · טור ומקביל לאחר שיקוף לפי נוסחאון מה״ט, פברואר 2026, עמ׳ 13",
    step("מה באמת מחובר במקביל?",
      "כשהמקשר סגור שני המסלולים הזהים מגיעים לכניסה לשנאי הרביעי. עכבת המקור והשנאי הרביעי משותפים לשניהם.<svg role=\"img\" aria-label=\"רק שני המסלולים האמצעיים במקביל. הרשת והשנאי הרביעי משותפים\" viewBox=\"0 0 300 118\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 60H23V50H69V70H23V60 M69 60H90 M210 60H230V50H270V70H230V60 M270 60H290\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M90 60V30H120V20H180V40H120V30 M180 30H210V90H180V80H120V100H180V90 M120 90H90V60\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"90\" cy=\"60\" r=\"4\" fill=\"#19334f\"/><circle cx=\"210\" cy=\"60\" r=\"4\" fill=\"#19334f\"/><text x=\"46\" y=\"42\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">jX′g</text><text x=\"150\" y=\"15\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Zp</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Zp</text><text x=\"250\" y=\"42\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">jX₄</text></svg>",
      r`\frac{1}{Z_{\parallel}}=\frac{1}{Z_p}+\frac{1}{Z_p}=\frac{2}{Z_p}`),
    step("מחלקים רק את החלק הכפול",
      "מוסיפים את שני החלקים המשותפים פעם אחת. השנאי השלישי אינו מזין את פס הקצר לפי השרטוט.",
      r`Z_{cl}=j0.2+Z_p/2+j3.84`,
      r`\approx(0.148148+j4.693827)\,\mathrm{m\Omega}`));

  add(3, [
    r`I_{k,G}=\frac{1.1\cdot400}{\sqrt3\,(0.148148+j4.693827)}`,
    r`=1.7065-j54.0670\ \mathrm{kA}`
  ], book + "11 · זרם קצר תלת־מופעי מהרשת",
    step("חוק אוהם במעגל של מופע אחד",
      "בקצר מאוזן מחשבים כל מופע בנפרד. לפי שיטת הקורס מכפילים את המתח השלוב ב־1.1 לחישוב המרבי ומחלקים בשורש שלוש למעבר למופע.",
      r`I_{k,G}=\frac{1.1\cdot400/\sqrt3}{Z_{cl}}`),
    step("וולט חלקי מיליאוהם נותן קילו־אמפר",
      "שומרים את התוצאה המרוכבת כדי לחבר את תרומת המנוע בזווית הנכונה.",
      r`I_{k,G}\approx\frac{254.03}{0.148148+j4.693827}`,
      r`\approx(1.7065-j54.0670)\,\mathrm{kA}`));

  add(3, [
    r`P_{out}=150\cdot736=110400\ \mathrm W`,
    r`I_M=\frac{P_{out}}{\sqrt3\,U\,\eta\cos\varphi}`,
    r`=\frac{110400}{\sqrt3\cdot400\cdot0.93\cdot0.88}=194.71\ \mathrm A`
  ], book + "6 ו־20 · הספק חשמלי בכניסה למנוע, נתוני המנוע בעמ׳ 4 בשאלון · נוסחאון מה״ט במכונות חשמל והינע, מרץ 2025, עמ׳ 20, סעיף 2.2",
    step("מתחילים בציר",
      "לפי נוסחאון מה״ט ממירים כוח סוס אחד ל־736 ואט. ההספק החשמלי גדול מהספק הציר בגלל הפסדים.",
      r`P_{out}=150\cdot736=110400\,\mathrm W`,
      r`\eta=P_{out}/P_{in}\Rightarrow P_{in}=P_{out}/\eta`),
    step("מבודדים זרם מהספק פעיל",
      "הנצילות ממירה הספק מכני לחשמלי. מקדם ההספק מקשר את ההספק החשמלי הפעיל למדומה.",
      r`P_{in}=\sqrt3 U I_M\cos\varphi`,
      r`I_M=\frac{110400}{0.93\sqrt3\cdot400\cdot0.88}\approx194.71\,\mathrm A`));

  add(3, [
    r`I_{st}=6.5I_M=1265.6\ \mathrm A`,
    r`X_M\approx\frac{400/\sqrt3}{1265.6}=0.18247\ \Omega`
  ], book + "13 · אומדן תרומת מנוע לפי זרם התנעה, נתון היחס באיור א׳",
    step("משתמשים ביחס הנתון למנוע",
      "זרם ההתנעה הוא פי 6.5 מזרם העבודה הנקוב של המנוע. משתמשים בו לאומדן הזרם הראשוני שהמנוע יכול להזרים לקצר.",
      r`I_{st}=6.5I_M\approx1265.6\,\mathrm A`),
    step("מוצאים עכבה בחוק אוהם",
      "לצורך האומדן מניחים מתח פנימי בגודל מתח מופע ועכבה השראית. כך אפשר להוסיף אחר כך גם את התנגדות הכבל.",
      r`X_M\approx\frac{400/\sqrt3}{1265.6}\approx0.18247\,\Omega`));

  add(3, [
    r`R_3=\frac{\ell}{\gamma A}=\frac{80}{57\cdot70}=0.02005\ \Omega`
  ], book + "6 ו־13 · התנגדות נחושת בכבל המנוע",
    step("בוחרים את הגיד במסלול",
      "בקצר תלת־מופעי מאוזן מעגל התמורה כולל גיד מופע אחד באורך 80 מטר וחתך 70 ממ״ר. אין זרם חזרה בגיד האפס.",
      r`R=\rho\ell/A,\qquad\rho=1/\gamma`),
    step("מציבים מוליכות נחושת",
      "משתמשים בערך 57 מהנוסחאון ובהזנחת היגב הקו לפי השאלה.",
      r`R_3=\frac{80}{57\cdot70}\approx0.02005\,\Omega`));

  add(3, [
    r`I_{k,M}\approx\frac{400/\sqrt3}{0.02005+j0.18247}`,
    r`=137.40-j1250.50\ \mathrm A`
  ], book + "11 ו־13 · הרחבת אומדן תרומת המנוע בעזרת חוק אוהם",
    step("מאיפה המנוע מזין את הקצר?",
      "ברגע הראשון מנוע מסתובב יכול להזין את הפס דרך כבל המנוע. מחברים בטור את התנגדות הכבל ואת היגב המנוע המשוער.",
      r`Z_{M,K}=R_3+jX_M`),
    step("מחלקים במצב מרוכב",
      "מניחים שהמתח הפנימי בתחילת התקלה שווה למתח המופע שבחרנו כייחוס. העכבה באוהם ולכן הזרם באמפר.",
      r`I_{k,M}\approx\frac{400/\sqrt3}{0.02005+j0.18247}`,
      r`\approx137.40-j1250.50\,\mathrm A`));

  add(3, [
    r`I_k=\textcolor{#1d4e89}{I_{k,G}}+\textcolor{#087066}{I_{k,M}}`,
    r`=\textcolor{#1d4e89}{(1.7065-j54.0670)}`,
    r`\qquad+\textcolor{#087066}{(0.1374-j1.2505)}`,
    r`\approx1.8439-j55.3175\ \mathrm{kA}`
  ], book + "13 · תרומת המנוע וזרם הקצר בפס",
    step("מאחדים יחידות לפני החיבור",
      "הרשת והמנוע מזינים את אותה נקודת קצר משני כיוונים. מגדירים את שני הזרמים כחיוביים לכיוון התקלה. מחלקים את זרם המנוע באלף.",
      r`I_{k,M}\approx(0.1374-j1.2505)\,\mathrm{kA}`),
    step("מחברים לפי חוק הזרמים",
      "מחברים רכיבים תואמים ורק בסוף עוברים לגודל. משתמשים בערכים השמורים לפני עיגול.",
      r`I_k=I_{k,G}+I_{k,M}`,
      r`\approx(1.8439-j55.3175)\,\mathrm{kA}`,
      r`\lvert I_k\rvert\approx55.35\,\mathrm{kA}`));

  add(3, [
    r`Z_{op}=j0.2+\textcolor{#1d4e89}{Z_p}+j3.84`,
    r`=j0.2+\textcolor{#1d4e89}{(0.296296+j1.307654)}`,
    r`\qquad+j3.84`,
    r`=0.296296+j5.347654\ \mathrm{m\Omega}`
  ], "שאלה 3, סעיף ב׳ ואיור א׳ · מסלול יחיד כשהמקשר פתוח",
    step("מה השתנה לעומת סעיף א׳?",
      "המסלול העליון מנותק מהכניסה לשנאי הרביעי. נשאר מסלול שלם אחד במקום שניים במקביל. זרם המנוע מגיע ישירות לפס התקלה ואינו עובר בסליל המבוקש.",
      r`Z_{op}=jX'_g+Z_p+jX_{T4}`),
    step("מחברים בטור במיליאוהם",
      "לוקחים את כל עכבת המסלול התחתון ומוסיפים את ההיגבים המשותפים.",
      r`\Re Z_{op}=0.296296`,
      r`\Im Z_{op}=0.2+1.307654+3.84`,
      r`=5.347654`));

  add(3, [
    r`\lvert Z_{op}\rvert=\sqrt{0.296296^2+5.347654^2}`,
    r`=5.35586\ \mathrm{m\Omega}`,
    r`I_{LV}=\frac{1.1\cdot400}{\sqrt3\cdot5.35586}=47.431\ \mathrm{kA}`
  ], book + "11 · גודל זרם הקצר בצד הנמוך של השנאי הרביעי",
    step("מחשבים גודל בפיתגורס",
      "כאן דרוש גודל הזרם בסליל בלבד. אפשר להשתמש בגודל העכבה ישירות.",
      r`\lvert Z_{op}\rvert=\sqrt{R^2+X^2}`,
      r`\approx\sqrt{0.296296^2+5.347654^2}`,
      r`\approx5.35586\,\mathrm{m\Omega}`),
    step("מחלקים מתח מופע בגודל העכבה",
      "מציבים מקדם מתח 1.1 גם במסלול הפתוח. וולט חלקי מיליאוהם נותן קילו־אמפר. את התוצאה מעבירים לצד הגבוה ללא תוספת מקדם.",
      r`I_{LV}=\frac{1.1\cdot400/\sqrt3}{5.35586}\approx47.431\,\mathrm{kA}`));

  add(3, [
    r`k=\frac{36000}{400}=90`,
    r`I_{HV,line}=\frac{47431}{90}=527.0\ \mathrm A`
  ], book + "20–21 · מעבר בין זרמי הקו בשני צדי השנאי",
    step("משווים הספק מדומה בשני הצדדים",
      "בקירוב שנאי אידאלי ההספק עובר לצד השני. שורש שלוש מופיע בשני האגפים ומצטמצם.",
      r`\sqrt3 U_H I_H=\sqrt3 U_L I_L`,
      r`\frac{I_L}{I_H}=\frac{U_H}{U_L}=\frac{36000}{400}=90`),
    step("בצד המתח הגבוה הזרם קטן יותר",
      "היחס חושב ממתחים שלובים ולכן נותן יחס בין זרמי קו. ממירים קילו־אמפר לאמפר לפני ההצבה.",
      r`I_{H,line}=47431/90\approx527.0\,\mathrm A`));

  add(3, [
    r`I_{HV,coil}=\frac{527.0}{\sqrt3}=304.3\ \mathrm A`
  ], book + "5 · ההבדל בין זרם קו לזרם סליל במשולש",
    step("בודקים את חיבור הראשוני",
      "האות D בקבוצת החיבורים מסמנת משולש בצד הגבוה. זרם הקו הוא הפרש שני זרמי סליל שווים בהפרש זווית של 120 מעלות.",
      r`I_{line}^2=2I_{coil}^2(1-\cos120^\circ)`,
      r`I_{line}^2=3I_{coil}^2`),
    step("מבודדים את הזרם שנשאל",
      "מוציאים שורש חיובי ומחלקים בשורש שלוש פעם אחת, אחרי המעבר לצד הגבוה.",
      r`I_{coil}=\frac{527.0}{\sqrt3}\approx304.3\,\mathrm A`));

  add(3, [
    r`I_r=\textcolor{#1d4e89}{0.65}I_n=\textcolor{#1d4e89}{0.65}\cdot250=162.5\ \mathrm A`,
    r`I_{sd}=10I_r=1625\ \mathrm A,\quad t_{sd}=60\ \mathrm{ms}`,
    r`I_i=12I_n=3000\ \mathrm A`
  ], "שאלה 3, איור ב׳ בעמ׳ 5 · כוונוני המפסק באופיין",
    step("מזהים את זרם הבסיס של כל כוונון",
      "הזרם הנקוב של המפסק הוא 250 אמפר. הכוונון התרמי נקבע כחלק ממנו. סף ההשהיה הקצרה מתייחס לכוונון התרמי.",
      r`I_r=0.65I_n=162.5\,\mathrm A`,
      r`I_{sd}=10I_r=1625\,\mathrm A`),
    step("קוראים את ההשהיה והסף המיידי",
      "ההשהיה נתונה באופיין. הסף המיידי מחושב שוב לפי הזרם הנקוב. ההבדל בין שני הבסיסים משנה את מיקום המדרגות.",
      r`t_{sd}=60\,\mathrm{ms}=0.060\,\mathrm s`,
      r`I_i=12I_n=3000\,\mathrm A`));

  add(3, [
    r`I_b\le I_r\le I_z^{\prime},\qquad I_z^{\prime}=cI_z`,
    r`194.71>162.5\ \mathrm A`
  ], rules,
    step("האם המפסק מתאים לעבודה רגילה?",
      "במפסק מתכוונן משווים את זרם העבודה לכוונון התרמי. הכוונון צריך גם להישאר מתחת לזרם המותר המתוקן בכבל או להיות שווה לו.",
      r`I'_z=cI_z,\qquad I_b\le I_r\le I'_z`),
    step("כבר התנאי הראשון נכשל",
      "בעומס הנקוב של המנוע זרם העבודה גבוה מהכוונון. אין צורך לנחש מקדם התקנה כדי לזהות את הבעיה הזאת.",
      r`194.71>162.5\,\mathrm A`));

  add(3, [
    r`I_2=1.3I_r=1.3\cdot162.5=211.25\ \mathrm A`,
    r`I_2\le1.45I_z^{\prime}\ \Rightarrow\ I_z^{\prime}\ge145.69\ \mathrm A`
  ], rules,
    step("בוחרים שורה בטבלת זרמי הבדיקה",
      "בעמ׳ 373 למפסק אוטומטי ניתן לכוונון כופלים את הכוונון התרמי ב־1.3.",
      r`I_2=1.3I_r=211.25\,\mathrm A`),
    step("מבודדים את זרם הכבל המתוקן",
      "מחלקים ב־1.45. זהו רק הגבול מהתנאי השני. עדיין צריך לקיים גם את התנאי הראשון שנכשל.",
      r`I_2\le1.45I'_z`,
      r`I'_z\ge211.25/1.45\approx145.69\,\mathrm A`));

  add(3, [
    r`t_{\max}=\min\left(5,\left(\frac{143\cdot70}{I_{k,\min}}\right)^2\right)\ \mathrm s`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10(א), עמ׳ 375–376",
    step("כמה זמן מותר למוליך להתחמם בקצר?",
      "בבדיקת הזמן מתחילים מהזרם המזערי בקצה הקו. לוקחים מהטבלה נחושת ובידוד המיועד ל־90 מעלות עבור הכבל שבשאלה.",
      r`k=143,\quad A=70\,\mathrm{mm^2}`),
    step("לוקחים את הגבול המחמיר",
      "מהקשר התרמי מחלקים בריבוע הזרם. בודקים גם את תקרת חמש השניות בתקנה. לזמנים קצרים מעשירית שנייה דרושה בדיקת הולם חום לפי סעיף ב׳.",
      r`I^2t\le(kA)^2\Rightarrow t\le(kA/I)^2`,
      r`t_{\max}=\min\left(5,\left(\frac{143\cdot70}{I_{k,\min}}\right)^2\right)`));

  add(3, [
    r`\int i^2\,dt\lt(kA)^2`,
    r`=(143\cdot70)^2=100\,200\,100\ \mathrm{A^2s}`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10(ב) וטבלת המקדם, עמ׳ 376",
    step("למה מופיע אינטגרל?",
      "בניתוק מהיר הזרם משתנה במהלך הניתוק. מחברים את ריבוע הזרם בכל רגע כפול משך הזמן הקטן שלו. את ערך המעבר של המפסק בודקים בנתוני היצרן.",
      r`\int i^2(t)\,dt<(kA)^2`),
    step("מחשבים את גבול המוליך",
      "לנחושת עם בידוד הכבל הנתון משתמשים במקדם 143. התוצאה היא גבול להשוואה ביחידות אמפר בריבוע כפול שנייה. אם גם גיד קטן משתתף במסלול בודקים אותו בנפרד.",
      r`(143\cdot70)^2=100200100\,\mathrm{A^2s}`,
      r`(143\cdot35)^2=25050025\,\mathrm{A^2s}`));

  add(3, [
    r`R_{loop,3}=\frac{1.28\cdot80}{57}\left(\frac1{70}+\frac1{35}\right)`,
    r`=0.07699\ \Omega`
  ], book + "6 ו־13 · דוגמה מותנית למסלול הלוך וחזור בכבל",
    step("סופרים את שני הגידים בסדרה",
      "בדוגמה מניחים חזרה בגיד 35 ממ״ר. כל גיד באורך 80 מטר אך החתכים שונים. מחשבים התנגדות לכל אחד ואז מחברים.",
      r`R_{20}=\frac{80}{57\cdot70}+\frac{80}{57\cdot35}`),
    step("מתקנים לטמפרטורה שהונחה",
      "לצורך הדוגמה מניחים עלייה מ־20 ל־90 מעלות ומקדם של 0.004 למעלה. מכאן מתקבל הגורם 1.28.",
      r`R_{90}=[1+0.004(90-20)]R_{20}`,
      r`\approx0.07699\,\Omega`));

  add(3, [
    r`Z_{loop}\approx0.07729+j0.00535\ \Omega`,
    r`I_{k,\min}\approx\frac{0.9\cdot400}{\sqrt3\cdot0.07747}\approx2683\ \mathrm A`
  ], book + "11 · דוגמה מותנית לזרם קצר מזערי",
    step("בונים לולאה לפי ההנחות בדוגמה",
      "מקרבים את עכבת המקור לפי סעיף ב׳ עם מקשר פתוח וממירים ממיליאוהם לאוהם. מוסיפים בטור את התנגדות שני הגידים החמים.",
      r`Z_s\approx0.000296+j0.005348`,
      r`Z_{loop}\approx Z_s+0.07699`,
      r`\lvert Z_{loop}\rvert\approx0.07747\,\Omega`),
    step("משתמשים במתח מופע מופחת",
      "לפי נוסחת הקצר המזערי לוקחים 90 אחוז ממתח המופע. התוצאה נועדה לקריאת האופיין בהנחות אלה בלבד. נתוני מסלול החזרה בפועל חסרים.",
      r`I_{k,\min}\approx\frac{0.9\cdot400/\sqrt3}{0.07747}\approx2683\,\mathrm A`));

  add(4, [
    r`\lvert I\rvert=\frac{S}{\sqrt3\,U}=\frac{P}{\sqrt3\,U\cos\varphi}`,
    r`\lvert I_B\rvert=\frac{\textcolor{#1d4e89}{40000}}{\sqrt3\cdot400}=57.735\ \mathrm A`,
    r`\lvert I_C\rvert=\frac{\textcolor{#1d4e89}{50000}}{\sqrt3\cdot400\cdot\textcolor{#087066}{0.9}}=80.188\ \mathrm A`,
    r`\lvert I_D\rvert=70\ \mathrm A`,
    r`\lvert I_E\rvert=\frac{\textcolor{#1d4e89}{38000}}{\sqrt3\cdot400\cdot\textcolor{#087066}{0.83}}=66.082\ \mathrm A`
  ], book + "6 ו־20 · זרמי העומסים לפי סוג הנתון",
    step("מתחילים מההספק המדומה",
      "בקירוב השאלה מציבים מתח שלוב 400 וולט בכל הצמתים. אם נתון הספק פעיל, מחלקים תחילה במקדם ההספק לקבלת ההספק המדומה.",
      r`S=\sqrt3 U\lvert I\rvert,\qquad P=S\cos\varphi`,
      r`\lvert I\rvert=\frac{S}{\sqrt3 U}=\frac{P}{\sqrt3 U\cos\varphi}`),
    step("מתאימים לכל צומת",
      "בנקודה הראשונה נתון קו״א. בשנייה וברביעית נתונים קילוואט. בשלישית כבר נתון הזרם. ממירים את ההספקים ליחידות בסיס.",
      r`\lvert I_B\rvert=\frac{40000}{\sqrt3\cdot400}\approx57.735\,\mathrm A`,
      r`\lvert I_C\rvert=\frac{50000}{\sqrt3\cdot400\cdot0.9}\approx80.188\,\mathrm A`,
      r`\lvert I_D\rvert=70\,\mathrm A`,
      r`\lvert I_E\rvert=\frac{38000}{\sqrt3\cdot400\cdot0.83}\approx66.082\,\mathrm A`));

  add(4, [
    r`I=\lvert I\rvert\angle(\pm\cos^{-1}(PF))`
  ], book + "6 · רכיבי הזרם ביחס למתח המופע",
    step("מוצאים את גודל הזווית",
      "מקדם ההספק קובע את הקוסינוס. סוג העומס קובע את הסימן כשמתח המופע בזווית אפס. זרם השראי מפגר וזוויתו שלילית. זרם קיבולי מקדים וזוויתו חיובית.",
      r`\varphi=\cos^{-1}(PF)`),
    step("בודקים את העומס הקיבולי",
      "בצומת D מסומן עומס קיבולי. לכן הרכיב המדומה חיובי, אף שההספק העיוור של העומס שלילי.",
      r`I_D=70\angle(+\cos^{-1}0.707)`,
      r`\approx49.490+j49.505\,\mathrm A`));

  add(4, [
    r`L=40+60+55+80+50=285\ \mathrm m`,
    r`I_{AB}=\frac{\textcolor{#1d4e89}{245}I_B+185I_C+130I_D+\textcolor{#087066}{50}I_E}{285}`
  ], book + "8 · פתיחת טבעת לשתי הזנות באותו מתח",
    step("פותחים את הטבעת בנקודת המקור",
      "מציירים את אותה נקודה בשני הקצוות. המתח זהה והעכבה למטר אחידה. לדוגמה, את העומס הראשון מזינים דרך 40 מטר משמאל ו־245 מטר מימין.<svg role=\"img\" aria-label=\"הטבעת נפתחה בנקודה A. המרחק הנגדי מצומת B עד הקצה הימני הוא 245 מטר\" viewBox=\"0 0 300 120\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10 38H290\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M50 76V88H290V76\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"50\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"109\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"163\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"241\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"290\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><text x=\"10\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"50\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"109\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"163\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"241\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">E</text><text x=\"290\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"30\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"79\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"136\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">55</text><text x=\"202\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">80</text><text x=\"266\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50</text><text x=\"170\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">245 m</text></svg>",
      r`L=40+60+55+80+50=285\,\mathrm m`),
    step("למה במונה מופיע המרחק הנגדי?",
      "לשני המסלולים אותו מפל. מצמצמים את העכבה למטר ומציבים את הזרם הימני כסכום הדרוש פחות הזרם השמאלי.",
      r`40I_l=245I_r,\quad I_r=I_B-I_l`,
      r`285I_l=245I_B`),
    step("מחברים את התרומות",
      "לכל עומס מודדים עד הקצה הימני. העומס המקומי במקור מקבל הזנה ישירה ולכן אינו נכלל בזרמי הטבעת.",
      r`I_{AB}=\frac{245I_B+185I_C+130I_D+50I_E}{285}`));

  add(4, [
    r`M_1=\textcolor{#1d4e89}{245}(46.188-j34.641)`,
    r`\qquad+185(72.169-j34.953)`,
    r`\approx24667.3-j14953.3`,
    r`M_2=130(49.490+j49.505)`,
    r`\qquad+\textcolor{#087066}{50}(54.848-j36.858)`,
    r`\approx9176.1+j4592.7`
  ], book + "8 · חישוב מונה נוסחת החלוקה בשני חלקים",
    step("מוצאים את המשקל של כל זרם",
      "מודדים מהעומס ימינה עד המקור. בצומת הראשון סופרים ארבעה קטעים ובאחרון רק אחד.<svg role=\"img\" aria-label=\"הטבעת נפתחה בנקודה A. המרחק הנגדי מצומת B עד הקצה הימני הוא 245 מטר\" viewBox=\"0 0 300 120\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10 38H290\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M50 76V88H290V76\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"50\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"109\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"163\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"241\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"290\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><text x=\"10\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"50\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"109\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"163\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"241\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">E</text><text x=\"290\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"30\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"79\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"136\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">55</text><text x=\"202\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">80</text><text x=\"266\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50</text><text x=\"170\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">245 m</text></svg>",
      r`d_B=60+55+80+50=245`,
      r`d_C=55+80+50=185`,
      r`d_D=80+50=130,\quad d_E=50`),
    step("מפצלים את הסכום לנוחות ההקלדה",
      "כל מכפלה היא באמפר כפול מטר. שומרים את הסימן החיובי של הרכיב המדומה בעומס הקיבולי.",
      r`M_1=245I_B+185I_C`,
      r`\approx24667.3-j14953.3`,
      r`M_2=130I_D+50I_E`,
      r`\approx9176.1+j4592.7`));

  add(4, [
    r`I_{AB}=\frac{M_1+M_2}{285}`,
    r`\approx118.749-j36.353\ \mathrm A`
  ], book + "8 · זרם ההזנה בכיוון הראשון",
    step("מחברים את שני חלקי המונה",
      "החלק המדומה של הסכום השני חיובי ולכן מקטין את גודל הרכיב המדומה השלילי של הראשון.",
      r`M_1+M_2\approx33843.4-j10360.6`),
    step("מחלקים באורך הטבעת",
      "יחידת המטר מצטמצמת ונשאר זרם. שומרים את התוצאה המרוכבת לצומת הבא.",
      r`I_{AB}=(M_1+M_2)/285`,
      r`\approx118.749-j36.353\,\mathrm A`));

  add(4, [
    r`I_{BC}=\textcolor{#1d4e89}{I_{AB}}-\textcolor{#087066}{I_B}`,
    r`=\textcolor{#1d4e89}{(118.749-j36.353)}`,
    r`\qquad-\textcolor{#087066}{(46.188-j34.641)}`,
    r`=72.561-j1.712`
  ], book + "8 · חוק הזרמים בצומת B",
    step("מה נשאר אחרי העומס הראשון?",
      "הזרם שמגיע מהמקור מתפצל לעומס המקומי ולהמשך הטבעת. מחסרים את זרם העומס עם הסימן שלו.",
      r`I_{AB}=I_B+I_{BC}`,
      r`I_{BC}=I_{AB}-I_B`),
    step("מחסרים רכיבים בנפרד",
      "בחלק המדומה מחסרים מספר שלילי ולכן מוסיפים את גודלו.",
      r`\Re I_{BC}\approx118.749-46.188`,
      r`\Im I_{BC}\approx-36.353+34.641`,
      r`I_{BC}\approx72.561-j1.712\,\mathrm A`));

  add(4, [
    r`I_{CD}=\textcolor{#1d4e89}{I_{BC}}-\textcolor{#087066}{I_C}`,
    r`=\textcolor{#1d4e89}{(72.561-j1.712)}`,
    r`\qquad-\textcolor{#087066}{(72.169-j34.953)}`,
    r`=0.392+j33.241`
  ], book + "8 · חוק הזרמים בצומת C",
    step("ממשיכים באותו כיוון",
      "מהזרם שנשאר אחרי הצומת הקודם מחסרים את זרם העומס של 50 קילוואט.",
      r`I_{BC}=I_C+I_{CD}`,
      r`I_{CD}=I_{BC}-I_C`),
    step("למה החלק המדומה חיובי?",
      "העומס צורך רכיב מדומה שלילי גדול מזה שמגיע משמאל. גם הצד השני של הטבעת משתתף בהזנה.",
      r`\Re I_{CD}\approx72.561-72.169`,
      r`\Im I_{CD}\approx-1.712+34.953`,
      r`I_{CD}\approx0.392+j33.241\,\mathrm A`));

  add(4, [
    r`I_{DE}=\textcolor{#1d4e89}{I_{CD}}-\textcolor{#087066}{I_D}`,
    r`=\textcolor{#1d4e89}{(0.392+j33.241)}`,
    r`\qquad-\textcolor{#087066}{(49.490+j49.505)}`,
    r`=-49.098-j16.264`
  ], book + "8 · חוק הזרמים בצומת D",
    step("מחסרים את העומס הקיבולי",
      "שומרים על כיוון הייחוס גם אם מתקבלת תוצאה שלילית. הפעם לזרם העומס חלק מדומה חיובי.",
      r`I_{CD}=I_D+I_{DE}`,
      r`I_{DE}=I_{CD}-I_D`),
    step("בודקים את שני הסימנים",
      "הרכיב הפעיל השלילי מלמד שבקטע הזה ההזנה הפעילה מגיעה מהצד הנגדי לכיוון שסימנו.",
      r`\Re I_{DE}\approx0.392-49.490`,
      r`\Im I_{DE}\approx33.241-49.505`,
      r`I_{DE}\approx-49.098-j16.264\,\mathrm A`));

  add(4, [
    r`I_{EA}=\textcolor{#1d4e89}{I_{DE}}-\textcolor{#087066}{I_E}`,
    r`=\textcolor{#1d4e89}{(-49.098-j16.264)}`,
    r`\qquad-\textcolor{#087066}{(54.848-j36.858)}`,
    r`\approx-103.946+j20.594`
  ], book + "8 · חוק הזרמים בצומת E",
    step("סוגרים את הטבעת",
      "מחסרים את זרם העומס האחרון. הכיוון החיובי שהוגדר לקטע הוא מצומת E בחזרה אל המקור.",
      r`I_{EA}=I_{DE}-I_E`),
    step("שומרים על כיוון הייחוס",
      "בחישוב זרם שיוצא מהמקור אל הצומת הזה נהפוך את שני הסימנים.",
      r`\Re I_{EA}\approx-49.098-54.848`,
      r`\Im I_{EA}\approx-16.264+36.858`,
      r`I_{AE}=-I_{EA}\approx103.946-j20.594\,\mathrm A`));

  add(4, [
    r`\Delta U_{lim}=0.04\cdot400=16\ \mathrm V`
  ], "שאלה 4 סעיף ב׳, עמ׳ 6 · מגבלת המפל שנקבעה בתרגיל",
    step("ממירים אחוז לשבר",
      "ארבעה אחוזים הם ארבע מאיות ממתח ההזנה השלוב.",
      r`\Delta U_{\%}=100\Delta U/U`),
    step("מבודדים את המפל בוולטים",
      "זה הגבול הכולל מהמקור עד כל צומת בטבעת.",
      r`\Delta U_{lim}=400\cdot4/100=16\,\mathrm V`));

  add(4, [
    r`R=\frac{\ell}{57F},\qquad X=\frac{0.1}{1000}\ell=0.0001\ell`
  ], book + "6–7 · התנגדות והיגב של קטע",
    step("ההתנגדות תלויה בחתך",
      "מסמנים את החתך באות F בממ״ר ואת האורך במטרים. לפי ערך המוליכות לנחושת בעמ׳ 6, ההתנגדות גדלה עם האורך וקטנה עם החתך.",
      r`R=\rho\ell/F=\ell/(57F)`),
    step("מתאימים את יחידת ההיגב",
      "בשאלה נתון היגב לקילומטר. מחלקים באלף כדי לקבל ערך למטר. כאן מתייחסים אליו כקבוע בבחירת החתך.",
      r`x_0=0.1/1000=0.0001\,\Omega/\mathrm m`,
      r`X=x_0\ell`));

  add(4, [
    r`\Delta U=\sqrt3(aR-bX)`,
    r`I=a+jb,\qquad Z=R+jX`,
    r`IZ=(aR-bX)+j(aX+bR)`
  ], book + "6 · פיתוח מפל מתח תלת־מופעי בעזרת רכיבי הזרם",
    step("כופלים זרם בעכבה לפי חוק אוהם",
      "האות השנייה בזרם מייצגת את הרכיב המדומה עם הסימן שלו. כשכופלים שני איברים מדומים מקבלים מינוס כי ריבוע היחידה המדומה שווה למינוס אחת.",
      r`I=a+jb,\quad Z=R+jX`,
      r`IZ=aR+jaX+jbR-bX`),
    step("לוקחים את החלק בכיוון המתח",
      "בקירוב של מפל אורכי משתמשים ברכיב הממשי בלבד. במערכת מאוזנת כופלים בשורש שלוש כדי לעבור למפל שלוב.",
      r`\Re(IZ)=aR-bX`,
      r`\Delta U\approx\sqrt3(aR-bX)`),
    step("בודקים מול צורת הנוסחאון",
      "בזרם מפגר הרכיב המדומה שלילי ולכן מתקבל סימן חיבור לפני איבר ההיגב.",
      r`a=\lvert I\rvert\cos\varphi,\quad b=-\lvert I\rvert\sin\varphi`,
      r`\Delta U\approx\sqrt3\lvert I\rvert(R\cos\varphi+X\sin\varphi)`));

  add(4, [
    r`H_C=40\cdot118.749+60\cdot72.561`,
    r`\approx9103.60\ \mathrm{A\,m}`,
    r`J_C=40(-36.353)+60(-1.712)`,
    r`\approx-1556.84\ \mathrm{A\,m}`
  ], book + "7 · סכומי אורך כפול רכיב זרם בדרך לצומת C",
    step("באילו קטעים עוברים?",
      "יוצאים מהמקור דרך שני הקטעים הראשונים. בכל קטע זורם זרם שונה. האותיות כאן הן שמות עזר לסכומים ביחידות אמפר כפול מטר.<svg role=\"img\" aria-label=\"הטבעת נפתחה בנקודה A. המרחק הנגדי מצומת B עד הקצה הימני הוא 245 מטר\" viewBox=\"0 0 300 120\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10 38H290\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M50 76V88H290V76\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"50\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"109\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"163\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"241\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"290\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><text x=\"10\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"50\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"109\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"163\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"241\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">E</text><text x=\"290\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"30\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"79\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"136\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">55</text><text x=\"202\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">80</text><text x=\"266\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50</text><text x=\"170\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">245 m</text></svg>",
      r`M_C=40I_{AB}+60I_{BC}=H_C+jJ_C`),
    step("מפרידים ממשי ומדומה",
      "אותם אורכים מופיעים בשני הסכומים. מציבים את הרכיב המתאים ושומרים את הזרמים במחשבון לפני עיגול.",
      r`H_C\approx40(118.749)+60(72.561)`,
      r`\approx9103.60\,\mathrm{A\,m}`,
      r`J_C\approx40(-36.353)+60(-1.712)`,
      r`\approx-1556.84\,\mathrm{A\,m}`));

  add(4, [
    r`\Delta U_C=\sqrt3\left(\frac{\textcolor{#1d4e89}{H_C}}{57F}-0.0001\textcolor{#087066}{J_C}\right)`,
    r`=\sqrt3\left(\frac{\textcolor{#1d4e89}{9103.60}}{57F}+0.0001\cdot\textcolor{#087066}{1556.84}\right)`,
    r`=\frac{276.630}{F}+0.270\le16`
  ], book + "6–7 · סכום מפלי המתח עד C בחתך אחיד",
    step("מציבים את ההתנגדות וההיגב",
      "לכל קטע כופלים באורך שלו. מכיוון שהחתך וההיגב למטר אחידים אפשר להוציא את הגורמים הקבועים מחוץ לסכום.",
      r`\Delta U_i\approx\sqrt3\left(\frac{a_i\ell_i}{57F}-0.0001b_i\ell_i\right)`,
      r`\Delta U_C\approx\sqrt3\left(\frac{H_C}{57F}-0.0001J_C\right)`),
    step("מציבים את שני הסכומים",
      "הרכיב המדומה של הסכום שלילי, ולכן התרומה של ההיגב חיובית. רק החלק הראשון תלוי בחתך.",
      r`\sqrt3\cdot9103.60/57\approx276.630`,
      r`-\sqrt3\cdot0.0001(-1556.84)\approx0.270`,
      r`\Delta U_C\approx276.630/F+0.270`));

  add(4, [
    r`F\ge\frac{276.630}{16-0.270}=17.59\ \mathrm{mm^2}`
  ], book + "7 · בידוד החתך ממגבלת המפל בצומת C",
    step("כמה וולט נשארו לחלק ההתנגדותי?",
      "לפי החישוב ההיגב כבר תורם כ־0.270 וולט מתוך הגבול של 16 וולט. מחסרים אותם משני האגפים.",
      r`\frac{276.630}{F}+0.270\le16`,
      r`\frac{276.630}{F}\le15.730`),
    step("מוציאים את החתך מהמכנה",
      "כופלים בחתך החיובי ומחלקים ב־15.730. כיוון האי־שוויון נשמר. החתך 16 קטן מדי. בודקים גם את יתר הצמתים לפני הבחירה.",
      r`276.630\le15.730F`,
      r`F\ge\frac{276.630}{15.730}\approx17.59\,\mathrm{mm^2}`));

  add(4, [
    r`\Delta U_C(25)=276.630/25+0.270=11.335\ \mathrm V`,
    r`\Delta U_{\max}\%=\frac{11.335}{400}\cdot100=2.83\%`
  ], book + "6–7 · בדיקה חוזרת בחתך המסחרי",
    step("מחזירים את החתך לנוסחת המפל",
      "השוואת כל הצמתים בטבלה בפתרון מראה שהמפל ב־C הוא הגדול ביותר בחתך שנבחר. בודקים 25 ממ״ר.",
      r` \Delta U_C\approx276.630/25+0.270`,
      r`\approx11.335\,\mathrm V`),
    step("מבטאים ביחס למתח המקור",
      "מחלקים במתח השלוב ומכפילים במאה. התוצאה עומדת בגבול שנקבע בשאלה.",
      r`100\cdot11.335/400\approx2.83\%<4\%`));

  add(4, [
    r`\Delta P_i=3\lvert I_i\rvert^2\frac{\ell_i}{57\cdot25}`,
    r`\Delta P_{AB}=\frac{3\cdot\textcolor{#1d4e89}{124.189}^2\cdot\textcolor{#087066}{40}}{1425}\approx1298.8\ \mathrm W`
  ], book + "9 · חימום המוליכים בקטע אחד",
    step("למה הזרם בריבוע?",
      "ההספק על התנגדות הוא מתח כפול זרם. מציבים את המתח על ההתנגדות מחוק אוהם. בשלושה מופעים מאוזנים ההפסד חוזר שלוש פעמים.",
      r`P_R=(IR)I=I^2R`,
      r`\Delta P_i=3\lvert I_i\rvert^2\ell_i/(57F)`),
    step("מדגימים בקטע הראשון",
      "לוקחים את גודל הזרם, כולל הרכיב העיוור שתורם גם הוא לחימום. המכנה הוא מוליכות כפול חתך.",
      r`57\cdot25=1425`,
      r`\Delta P_{AB}\approx\frac{3\cdot124.189^2\cdot40}{1425}\approx1298.8\,\mathrm W`));

  add(4, [
    r`\Delta P_\Sigma=\frac{3}{1425}\sum_i\lvert I_i\rvert^2\ell_i`,
    r`=\frac{3\cdot1\,769\,232.07}{1425}=3724.70\ \mathrm W`
  ], book + "9 · הפסדים בכל חמשת הקטעים",
    step("סופרים כל קטע פעם אחת",
      "גם קטע שמוזן מהכיוון ההפוך מתחמם. ריבוע גודל הזרם תמיד חיובי. מחשבים עם הזרמים הלא מעוגלים שבטבלה.",
      r`\lvert a+jb\rvert^2=a^2+b^2`,
      r`M=\sum_i\ell_i\lvert I_i\rvert^2\approx1769232.07\,\mathrm{A^2m}`),
    step("מוציאים את הגורם המשותף",
      "כל המוליכים באותו חתך ומאותו חומר. מכפילים בשלושה מופעים ומחלקים באלף למעבר לקילוואט.",
      r`\Delta P=\frac{3M}{57\cdot25}\approx3724.70\,\mathrm W`,
      r`\Delta P\approx3.725\,\mathrm{kW}`));

  add(4, [
    r`I_G=I_A+\textcolor{#1d4e89}{I_{AB}}-\textcolor{#087066}{I_{EA}}`,
    r`=50+\textcolor{#1d4e89}{(118.749-j36.353)}`,
    r`\qquad-\textcolor{#087066}{(-103.946+j20.594)}`,
    r`=272.695-j56.947\ \mathrm A`
  ], book + "8 · חוק הזרמים בנקודת ההזנה",
    step("מסמנים את כל הזרמים כיוצאים מהמקור",
      "המקור מזין גם את העומס המקומי של 50 אמפר במקדם הספק אחד. הזרם האחרון בטבעת הוגדר לכיוון המקור ולכן הופכים את סימנו.",
      r`I_G=I_A+I_{AB}+I_{AE}`,
      r`I_{AE}=-I_{EA}`),
    step("מחברים לפי רכיבים",
      "העומס המקומי תורם רק לחלק הממשי. אפשר לבדוק את התוצאה בסכום חמשת זרמי העומסים.",
      r`\Re I_G\approx50+118.749+103.946`,
      r`\Im I_G\approx-36.353-20.594`));

  add(4, [
    r`PF_G=\cos(0^\circ-(-11.796^\circ))=0.9789`
  ], book + "6 · מקדם ההספק שהמקור רואה",
    step("מוצאים את זווית זרם המקור",
      "ממירים את סכום הזרמים להצגה קוטבית. רכיב מדומה שלילי וממשי חיובי מצביעים כאן על פיגור ביחס למתח שבזווית אפס.",
      r`\angle(272.695-j56.947)\approx-11.796^\circ`),
    step("לוקחים קוסינוס של הפרש הזוויות",
      "זהו אומדן לפי הזרמים שחושבו במתח אחיד. העומס השקול השראתי.",
      r`PF_G=\cos(\angle V_A-\angle I_G)`,
      r`=\cos(11.796^\circ)\approx0.979`));

  add(4, [
    r`P_A=\sqrt3\cdot0.4\cdot50=34.64`,
    r`S_D=\sqrt3\cdot0.4\cdot70=48.50\ \mathrm{kVA}`,
    r`P_L=34.64+40\cdot0.8+50`,
    r` \qquad+48.50\cdot0.707+38\approx188.9287`
  ], book + "6 ו־20 · סכום ההספקים הפעילים של העומסים",
    step("ממירים כל נתון להספק פעיל",
      "כאשר נתון זרם מחשבים תחילה הספק מדומה. הצבת מתח בק״ו עם זרם באמפר נותנת קו״א. במקור מקדם ההספק אחד.",
      r`S=\sqrt3 U I,\quad P=S\cos\varphi`,
      r`P_A=\sqrt3\cdot0.4\cdot50\approx34.64\,\mathrm{kW}`,
      r`S_D=\sqrt3\cdot0.4\cdot70\approx48.50\,\mathrm{kVA}`),
    step("מחברים חמישה עומסים",
      "בשני צמתים ההספק הפעיל כבר נתון. גם עומס קיבולי יכול לצרוך הספק פעיל חיובי.",
      r`P_L=P_A+40\cdot0.8+50+S_D\cdot0.707+38`,
      r`\approx188.9287\,\mathrm{kW}`));

  add(4, [
    r`Q_B=40\sqrt{1-0.8^2}=24`,
    r`Q_C=50\tan(\cos^{-1}0.9)=24.216`,
    r`Q_D=-48.50\sqrt{1-0.707^2}\approx-34.30`,
    r`Q_E=38\tan(\cos^{-1}0.83)=25.536`,
    r`Q_L=Q_B+Q_C+Q_D+Q_E\approx39.4542`
  ], book + "6 · הספק עיוור לפי סוג הנתון וסוג העומס",
    step("בוחרים סינוס או טנגנס",
      "כשנתון הספק מדומה משתמשים בסינוס. כשנתון הספק פעיל מחלקים את הסינוס בקוסינוס ומקבלים טנגנס.",
      r`\lvert Q\rvert=S\sqrt{1-PF^2}=P\tan(\cos^{-1}PF)`),
    step("מציבים בקילו־ואר",
      "העומס המקומי במקדם הספק אחד ולכן אינו מוסיף הספק עיוור. לעומס הקיבולי נותנים סימן שלילי.",
      r`Q_B=40\sqrt{1-0.8^2}=24`,
      r`Q_C=50\tan(\cos^{-1}0.9)\approx24.216`,
      r`Q_D=-S_D\sqrt{1-0.707^2}\approx-34.298`,
      r`Q_E=38\tan(\cos^{-1}0.83)\approx25.536`),
    step("מסכמים לפני עיגול",
      "העומס הקיבולי מקזז חלק מהדרישה ההשראית. הסכום נשאר חיובי.",
      r`Q_L\approx39.4542\,\mathrm{kvar}`));

  add(4, [
    r`\Delta Q=3\cdot0.0001\cdot1\,769\,232.07/1000`,
    r`\approx0.5308\ \mathrm{kvar}`
  ], book + "23 · הספק עיוור בהיגב הקו",
    step("מה משותף לשני סוגי ההפסד?",
      "בהתנגדות מתקבל הספק פעיל ובהיגב השראי מתקבל הספק עיוור. בשניהם מופיע ריבוע גודל הזרם.",
      r`\Delta Q_i=3\lvert I_i\rvert^2 X_i`,
      r`X_i=0.0001\ell_i`),
    step("משתמשים בסכום שכבר חושב",
      "כופלים בהיגב למטר ובשלוש. מחלקים באלף למעבר מוואר לקילו־ואר.",
      r`\Delta Q=\frac{3\cdot0.0001\cdot1769232.07}{1000}`,
      r`\approx0.5308\,\mathrm{kvar}`));

  add(4, [
    r`P_G\approx188.9287+3.7247=192.6534`,
    r`Q_G\approx39.4542+0.5308=39.9850`,
    r`PF_G\approx\frac{192.6534}{\sqrt{192.6534^2+39.9850^2}}\approx0.979`
  ], book + "6, 9 ו־23 · בדיקה חלופית לפי מאזן הספקים",
    step("מוסיפים את צריכת הקו פעם אחת",
      "מתחילים מהספקי העומסים במתח הנומינלי. מוסיפים חימום לחלק הפעיל ואת דרישת ההיגב לחלק העיוור. זהו אומדן נפרד משיטת סכום הזרמים.",
      r`P_G=P_L+\Delta P\approx192.6534\,\mathrm{kW}`,
      r`Q_G=Q_L+\Delta Q\approx39.9850\,\mathrm{kvar}`),
    step("בונים משולש הספקים",
      "ההספק המדומה הוא היתר. מקדם ההספק הוא היחס בין הניצב הפעיל ליתר. הספק עיוור חיובי מתאים כאן לעומס השראתי.",
      r`S_G=\sqrt{P_G^2+Q_G^2}`,
      r`PF_G=P_G/S_G\approx0.979`));

  add(5, [
    r`n=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}\cdot\phi_0}`,
    r`\phi_0=\frac{E\cdot a\cdot b\cdot100}{n\cdot k\cdot\eta_{\%}}`,
    r`=\frac{600\cdot25\cdot40\cdot100}{45\cdot0.8\cdot63}`
  ], book + "18 · תאורת פנים, מספר גופי תאורה",
    step("מה כבר ידוע?",
      "נתונים 45 גופים. כופלים את שני האגפים במכנה, כדי להוציא ממנו את השטף המבוקש.",
      r`n=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}\cdot\phi_0}`,
      r`n\cdot k\cdot\eta_{\%}\cdot\phi_0=E\cdot a\cdot b\cdot100`),
    step("משאירים את השטף של נורה אחת לבדו",
      "מחלקים את שני האגפים במספר הנורות ובשני המקדמים. מאחר שהנצילות הוצבה באחוזים, ה־100 נשאר במונה.",
      r`\phi_0=\frac{E\cdot a\cdot b\cdot100}{n\cdot k\cdot\eta_{\%}}`,
      r`\phi_0=\frac{600\cdot25\cdot40\cdot100}{45\cdot0.8\cdot63}`,
      r`\phi_0\approx26455.03\,\mathrm{lm}`));

  add(5, [
    r`h'=7-0.20-0.80=6\,m`
  ], book + "18 · הגובה שבין מקור האור למשטח העבודה",
    step("מוצאים את גובה הנורה מהרצפה",
      "הנורה תלויה 20 ס״מ מתחת לתקרה. מחלקים במאה כדי לעבוד במטרים.<svg role=\"img\" aria-label=\"התקרה בגובה 7 מטר, הנורה בגובה 6.8 מטר ומשטח העבודה בגובה 0.8 מטר. איור סכמטי\" viewBox=\"0 0 300 157\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M30 13H246 M107 13V35 M88 44L101 35H113L126 44Z M36 118H178 M48 118V144 M166 118V144 M30 144H246\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M207 44V118 M199 44H215 M199 118H215\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"160\" y=\"32\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">0.20 m</text><text x=\"239\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">6 m</text><text x=\"212\" y=\"139\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">0.80 m</text></svg>",
      r`h_{\rm lamp}=7-20/100=6.8\,\mathrm m`),
    step("מורידים גם את גובה השולחן",
      "ההארה נמדדה על משטח העבודה בגובה 80 ס״מ. הפרש הגבהים הוא המרחק האנכי הדרוש לחישוב.",
      r`h'=6.8-0.8=6\,\mathrm m`));

  add(5, [
    r`R_K=\frac{2\textcolor{#1d4e89}{a}+\textcolor{#087066}{b}}{6h'}=\frac{2\cdot\textcolor{#1d4e89}{25}+\textcolor{#087066}{40}}{6\cdot6}=2.5`
  ], book + "18 · מקדם האולם לתאורה ישירה",
    step("בוחרים את האיור המתאים",
      "בשאלה נתונה תאורה ישירה. בעמודת התאורה הישירה מסמנים את הרוחב הקצר באות הראשונה ואת האורך בשנייה. לכן דווקא 25 מופיע פעמיים.",
      r`R_K=\frac{2a+b}{6h'}`),
    step("מציבים את הגובה היעיל",
      "כל האורכים במטרים ולכן היחידות מצטמצמות. התוצאה קובעת באילו שורות של טבלת הנצילות נשתמש.",
      r`R_K=\frac{2\cdot25+40}{6\cdot6}=\frac{90}{36}=2.5`));

  add(5, [
    r`\eta=\frac{63}{100}=0.63`,
    r`\eta_{\%}=60+\frac{2.5-2}{3-2}(66-60)=63`
  ], "שאלה 5, עמ׳ 7 · הטבלה התחתונה, תקרה 50% וקירות 50%",
    step("קוראים שתי שורות באותה עמודה",
      "בקבוצת התקרה 50% בוחרים את עמודת הקירות 50%. בשורה 2 קוראים 60 ובשורה 3 קוראים 66. אלה אחוזים.<svg role=\"img\" aria-label=\"המקדם 2.5 באמצע בין 2 ל־3 ולכן גם הנצילות 63 אחוז באמצע בין 60 ל־66\" viewBox=\"0 0 300 132\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M34 90L266 24\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 57V103\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"90\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"57\" r=\"4\" fill=\"#19334f\"/><circle cx=\"266\" cy=\"24\" r=\"4\" fill=\"#19334f\"/><text x=\"34\" y=\"78\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60%</text><text x=\"150\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">63%</text><text x=\"270\" y=\"17\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">66%</text><text x=\"34\" y=\"123\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2</text><text x=\"150\" y=\"123\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2.5</text><text x=\"266\" y=\"123\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">3</text></svg>"),
    step("איזה חלק מהמרווח עברנו?",
      "המקדם 2.5 נמצא באמצע הדרך. באינטרפולציה קווית מוסיפים לערך ההתחלתי אותו חלק מהפרש הנצילויות.",
      r`f=\frac{2.5-2}{3-2}=0.5`,
      r`\eta_{\%}=60+0.5(66-60)=63`),
    step("ממירים אחוזים לשבר",
      "בנוסחת השטף שבה משתמשים בהמשך הנצילות מוצבת כשבר. אם מציבים 63 כאחוז בנוסחאון, נשאר גורם 100 במונה.",
      r`\eta=63/100=0.63`));

  add(5, [
    r`\eta k=0.63\cdot0.80=0.504`
  ], "שאלה 5, עמ׳ 7 · שתי טבלאות התאורה ונוסחאון מה״ט, פברואר 2026, עמ׳ 18",
    step("מאתרים את מקדם ההפחתה",
      "בטבלה העליונה בוחרים שורת תאורה ישירה, קבוצת כספית ועמודת אבק מועט. מקבלים 0.80. מהטבלה התחתונה התקבלה נצילות 0.63.",
      r`k=0.80,\quad\eta=0.63`),
    step("למה כופלים?",
      "מכל 100 לומן מביאים בחשבון 63 לפי נצילות האולם. לאחר ההפחתה נשארים בחישוב 80 אחוז מהם, כלומר 50.4 לומן.",
      r` \eta k=0.63\cdot0.80=0.504`));

  add(5, [
    r`\Phi_{work}=EA=600\cdot40\cdot25`,
    r`=600\,000\,lm`
  ], book + "18–19 · הגדרת הארה ממוצעת",
    step("מחשבים את שטח העבודה",
      "לפי מודל האולם משתמשים בשטח המלבן כולו. לוקס אחד הוא לומן אחד למטר רבוע.",
      r`A=40\cdot25=1000\,\mathrm{m^2}`),
    step("כופלים בשטח",
      "מתייחסים ל־600 לוקס כהארה הממוצעת בתרגיל. כפל שני האגפים בשטח נותן את השטף שמגיע למשטח.",
      r`E=\Phi_{work}/A\Rightarrow\Phi_{work}=EA`,
      r`\Phi_{work}=600\cdot1000=600000\,\mathrm{lm}`));

  add(5, [
    r`\Phi_1=\frac{\Phi_{work}}{\textcolor{#1d4e89}{n}\,\textcolor{#087066}{\eta k}}=\frac{600\,000}{\textcolor{#1d4e89}{45}\cdot\textcolor{#087066}{0.504}}`,
    r`=26\,455.03\,lm`
  ], book + "18 · בידוד השטף לנורה אחת בשיטת השטף",
    step("מתחילים מכל 45 הנורות",
      "לכל נורה אותו שטף. רק החלק שנשאר לאחר הנצילות וההפחתה נספר במשטח. הנצילות כאן כבר הומרה מאחוזים לשבר.",
      r`EA=n\Phi_1\eta k`),
    step("מחלקים בכל הגורמים שליד שטף הנורה",
      "חלוקה בגורם קטן מאחד מגדילה את השטף הנדרש. זה הגיוני כי חלק מהאור אובד.",
      r`\Phi_1=\frac{EA}{n\eta k}=\frac{600000}{45\cdot0.504}`,
      r`\approx26455.03\,\mathrm{lm}`));

  add(5, [
    r`P_1=\Phi_1/\eta_E=26\,455.03/106`,
    r`=249.58\,W`
  ], book + "19 · תפוקת אור לוואט",
    step("מה פירוש 106 לומן לוואט?",
      "כל ואט חשמלי בנורה מפיק לפי הנתון 106 לומן. כדי לדעת כמה ואט נדרשים מחלקים את שטף הנורה בתפוקה לוואט.",
      r`\eta_E=\Phi_1/P_1\Rightarrow P_1=\Phi_1/\eta_E`),
    step("מציבים לנורה אחת",
      "לומן חלקי לומן לוואט נותן ואט. בהמשך בוחרים ערך נקוב מעוגל של 250 ואט.",
      r`P_1\approx26455.03/106\approx249.58\,\mathrm W`));

  add(5, [
    r`I_v=\frac{\textcolor{#1d4e89}{\Phi_1}}{\textcolor{#087066}{\Omega}}=\frac{\textcolor{#1d4e89}{26\,455.03}}{\textcolor{#087066}{4\pi}}\approx2105\,cd`
  ], book + "19 · עוצמת אור וזווית מרחבית של כדור",
    step("למה מחלקים בארבעה פאי?",
      "סעיף ב׳ מניח עוצמה שווה לכל הכיוונים. זווית מרחבית היא שטח על כדור חלקי ריבוע הרדיוס. לכדור שלם השטח הוא ארבעה פאי כפול ריבוע הרדיוס.",
      r`\Omega=\frac{4\pi r^2}{r^2}=4\pi\,\mathrm{sr}`),
    step("משתמשים בשטף הנורה לפני ההפחתה",
      "לומן לסטרדיאן הוא קנדלה. החלוקה הזאת נשענת על הנחת הפיזור האחיד בסעיף ב׳.",
      r`I_v=\frac{\Phi_1}{\Omega}\approx\frac{26455.03}{4\pi}\approx2105\,\mathrm{cd}`));

  add(5, [
    r`P=nP_1=45\cdot250=11\,250\,W`
  ], "שאלה 5 סעיף ג׳ · סכום הספקי הנורות",
    step("מבדילים בין נורה אחת לכל האולם",
      "בוחרים לצורך המשך התרגיל נורה בהספק נקוב מעוגל של 250 ואט. מניחים שכל הנורות פועלות ולא מוסיפים הפסדי ציוד עזר שלא נמסרו.",
      r`P=nP_1=45\cdot250=11250\,\mathrm W`),
    step("בודקים את השפעת העיגול",
      "אם ממשיכים עם ההספק המחושב של הנורה מקבלים ערך מעט נמוך יותר.",
      r`45\cdot249.576\approx11231\,\mathrm W`));

  add(5, [
    r`I_L=\frac{P}{\sqrt3\,\textcolor{#1d4e89}{U_L}\,\textcolor{#087066}{\cos\varphi}}`,
    r`=\frac{11\,250}{\sqrt3\cdot\textcolor{#1d4e89}{400}\cdot\textcolor{#087066}{0.92}}=17.65\,A`
  ], book + "20 · זרם קו בעומס תלת־מופעי מאוזן",
    step("מחלקים את הנורות באופן שווה",
      "בכל מופע 15 נורות. סכום ההספקים הוא שלוש פעמים הספק מופע. מציבים מתח מופע שווה למתח השלוב חלקי שורש שלוש.",
      r`P=3U_{ph}I_L\cos\varphi`,
      r`P=\sqrt3 U_L I_L\cos\varphi`),
    step("מבודדים את זרם הקו",
      "מניחים מתח שלוב 400 וולט ומשתמשים במקדם ההספק הנתון. הנצילות האורית כבר שימשה לחישוב ההספק.",
      r`I_L=\frac{11250}{\sqrt3\cdot400\cdot0.92}\approx17.65\,\mathrm A`));

  add(5, [
    r`I_b=\frac{5P_1}{U_{ph}\cos\varphi}=\frac{5\cdot250}{230\cdot0.92}=5.91\,A`
  ], book + "3 ו־6 · מעגל חד־מופעי בדוגמת החלוקה לסעיף ד׳",
    step("כמה נורות מחוברות ליציאה?",
      "החלוקה לתשע יציאות היא בחירת תכנון בדוגמה. מקצים שלוש יציאות לכל מופע וחמש נורות לכל יציאה.",
      r`45/9=5,\qquad P_b=5\cdot250=1250\,\mathrm W`),
    step("משתמשים במתח מופע",
      "היציאה מחוברת בין מופע לאפס. מציבים 230 וולט בקירוב בנוסחת הספק חד־מופעי.",
      r`P_b=U_{ph}I_b\cos\varphi`,
      r`I_b=\frac{1250}{230\cdot0.92}\approx5.91\,\mathrm A`));

  add(5, [
    r`I'_z=I_z C_T C_g`,
    r`I'_{z,1.5}=23\cdot1\cdot0.70=16.1\,A`,
    r`I'_{z,4}=38\cdot1\cdot1=38\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), שיטה י״ג עמ׳ 398, טבלה 90.5 עמ׳ 393, טבלאות 1 ו־4 עמ׳ 380 ו־382",
    step("קוראים את זרם הטבלה",
      "בדוגמה מניחים נחושת ובידוד 90 מעלות. בטבלה 90.5 קוראים 23 אמפר בשורת 1.5 ממ״ר בחד־מופעי, ו־38 אמפר בשורת 4 ממ״ר בתלת־מופעי."),
    step("מתקנים לפי תנאי ההתקנה שנבחרו",
      "בטבלה 1 בשורת אוויר 35 מעלות ועמודת 90 מתקבל 1. בטבלה 4 שורה 2, לתשע יציאות צמודות בשכבה אחת מתקבל 0.70. למזין שהונח בנפרד מקדם הקיבוץ הוא 1.",
      r`I'_z=I_z C_T C_g`,
      r`I'_{z,1.5}=23\cdot1\cdot0.70=16.1\,\mathrm A`,
      r`I'_{z,4}=38\cdot1\cdot1=38\,\mathrm A`));

  add(5, [
    r`I_b\le I_n\le I'_z`,
    r`5.91\le10\le16.1`,
    r`17.65\le20\le38`
  ], rules,
    step("מה בודקים משני צדי הדירוג?",
      "משמאל בודקים שהמא״ז מתאים לזרם העבודה. מימין בודקים שדירוגו אינו עולה על הזרם שהכבל יכול לשאת בתנאי ההתקנה.",
      r`I_b\le I_n\le I'_z`),
    step("בודקים יציאה ומזין בנפרד",
      "בשורה הראשונה מציבים יציאה של חמש נורות ובשנייה את הלוח כולו. אלה דירוגים לדוגמה בכפוף להנחות ההתקנה.",
      r`5.91\le10\le16.1`,
      r`17.65\le20\le38`));

  add(5, [
    r`I_2\le1.45I'_z`,
    r`14.5\le23.35\,A\quad;\quad29\le55.1\,A`
  ], rules,
    step("קוראים את שורת המא״ז בעמ׳ 373",
      "זרם הבדיקה המוסכם של מא״ז הוא פי 1.45 מהדירוג. משווים אותו למכפלה של 1.45 בזרם המותר המתוקן בכבל.",
      r`I_2=1.45I_n,\qquad I_2\le1.45I'_z`),
    step("מציבים לכל מעגל",
      "כאן אותו גורם כופל את שני האגפים, ולכן לאחר חילוק בו חוזרים לגבול העליון מהבדיקה הקודמת. הבדיקה עוסקת בעומס יתר.",
      r`1.45\cdot10=14.5\le1.45\cdot16.1=23.345`,
      r`1.45\cdot20=29\le1.45\cdot38=55.1`));

  add(6, [
    r`I_n=\frac{\textcolor{#1d4e89}{S_n}}{\sqrt3\,\textcolor{#087066}{U_n}}=\frac{\textcolor{#1d4e89}{630000}}{\sqrt3\cdot\textcolor{#087066}{400}}=909.33\,A`
  ], book + "12 ו־20 · זרם נקוב, דף השנאי בעמ׳ 9 בשאלון",
    step("איזה הספק שייך לניסוי הקצר?",
      "העכבה מחושבת מנתוני השם של השנאי. משתמשים בהספק הנקוב 630 קו״א. ההספק 500 קו״א מתאר את העומס בהמשך.",
      r`S_n=\sqrt3 U_n I_n`),
    step("בוחרים את צד היציאה",
      "רוצים את המפל בוולטים בצד 400 וולט ולכן מחשבים באותו צד גם את הזרם וגם את העכבה.",
      r`I_n=\frac{630000}{\sqrt3\cdot400}\approx909.33\,\mathrm A`));

  add(6, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`Z_{TR}=\frac{4\cdot400^2}{100\cdot630000}`,
    r`\approx0.010159\,\Omega`
  ], book + "12 · מתח קצר וגודל העכבה בצד הנמוך",
    step("מה מסמנים הגדלים?",
      "בניסוי קצר בודקים איזה אחוז מהמתח הנקוב דרוש כדי להעביר זרם נקוב. מכניסים את המספר שבאחוזים למונה. המכנה כבר כולל חלוקה במאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מציבים את נתוני היצרן",
      "ההספק הנקוב הוא 630 קו״א. ממירים אותו לוולט־אמפר ומציבים מתח משני של 400 וולט לקבלת עכבה באוהם.",
      r`Z_{TR}=\frac{4\cdot400^2}{100\cdot630000}`,
      r`\approx0.010159\,\Omega`),
    step("בדיקה לפי חוק אוהם",
      "4% מהמתח השלוב הם 16 וולט. מחלקים בשורש שלוש לקבלת מתח מופע, ואז בזרם הנקוב. מתקבלת אותה עכבה.",
      r`\frac{16/\sqrt3}{909.33}\approx0.010159\,\Omega`));

  add(6, [
    r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
    r`R_{TR}=\frac{5460\cdot400^2}{630000^2}\approx0.002201\,\Omega`
  ], book + "12 ו־24 · התנגדות מהפסדי העומס",
    step("באיזו שורה בוחרים?",
      "בעמ׳ 12 משתמשים בביטוי הכולל את הפסדי הנחושת. בדף היצרן נתונים 5,460 ואט כהפסדי העומס בזרם הנקוב.",
      r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
      r`R_{TR}=\frac{5460\cdot400^2}{630000^2}\approx0.002201\,\Omega`),
    step("מה הקשר לזרם הנקוב?",
      "אפשר לבדוק את התוצאה דרך הפסדי שלושת המופעים לפי עמ׳ 9. מהצבת הזרם הנקוב וביטול הגורם שלוש מתקבלת שורת הנוסחאון.",
      r`\Delta P_{cu}=3I_n^2R_{TR}`,
      r`R_{TR}=\frac{5460}{3\cdot909.33^2}`,
      r`\approx0.002201\,\Omega`));

  add(6, [
    r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
    r`\approx\sqrt{0.010159^2-0.002201^2}`,
    r`\approx0.009917\,\Omega`
  ], book + "12 · משולש העכבות",
    step("מזהים את היתר",
      "ההתנגדות וההיגב הם רכיבים ניצבים. גודל העכבה שחושב ממתח הקצר הוא היתר.<svg role=\"img\" aria-label=\"משולש העכבות. הניצבים הם ההתנגדות וההיגב והיתר הוא גודל העכבה\" viewBox=\"0 0 300 154\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M70 128H213V22 M199 128V114H213\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M70 128L213 22\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"142\" y=\"147\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R</text><text x=\"236\" y=\"79\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">X</text><text x=\"123\" y=\"65\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">|Z|</text></svg>",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`),
    step("מבודדים את ההיגב",
      "מחסרים את ריבוע ההתנגדות ומוציאים שורש חיובי כי ההיגב השראי.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
      r`\approx\sqrt{0.010159^2-0.002201^2}`,
      r`\approx0.009917\,\Omega`));

  add(6, [
    r`I_T=\frac{500000}{\sqrt3\cdot400}=721.69\,A`
  ], book + "20 · זרם השנאי בזמן העמסה",
    step("עוברים לנתון העבודה",
      "אחרי שמצאנו את עכבת השנאי צריך לדעת איזה זרם זורם בה בעומס המבוקש. נתונים 500 קו״א לכל שנאי ולכן אין חלוקה נוספת במקדם הספק.",
      r`I_T=S/(\sqrt3 U)`),
    step("מציבים בצד הנמוך",
      "בקירוב השאלה משתמשים ב־400 וולט. הזרם קטן מהזרם הנקוב באותו יחס שבו העומס קטן מההספק הנקוב.",
      r`I_T=\frac{500000}{\sqrt3\cdot400}\approx721.69\,\mathrm A`,
      r`\frac{I_T}{I_n}=\frac{500}{630}`));

  add(6, [
    r`\sin\varphi=\sqrt{1-0.85^2}=0.52678`
  ], book + "6 ו־21 · רכיב הזרם העיוור",
    step("מתחילים מהזהות הטריגונומטרית",
      "נתון קוסינוס הזווית. לחישוב המפל על ההיגב דרוש גם הסינוס. מעבירים את ריבוע הקוסינוס לאגף השני.",
      r`\sin^2\varphi+\cos^2\varphi=1`),
    step("בוחרים את הסימן",
      "מניחים עומס השראי ומשתמשים בזווית פיגור חיובית בנוסחת המפל.",
      r` \sin\varphi=\sqrt{1-0.85^2}\approx0.52678`));

  add(6, [
    r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cos\varphi+X_{TR}\sin\varphi)\end{gathered}`,
    r`=\sqrt3\cdot721.69\cdot(`,
    r`\quad \textcolor{#1d4e89}{0.002201}\cdot0.85`,
    r`+\;\textcolor{#087066}{0.009917}\cdot0.52678)`,
    r`\approx8.87\,V`
  ], book + "21 · מפל מתח אורכי בשנאי",
    step("בוחרים את השוויון המתאים",
      "בעמ׳ 21 אפשר להציב הספקים או זרם. ידוע לנו זרם העומס ולכן נשתמש בביטוי השני.",
      r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cos\varphi+X_{TR}\sin\varphi)\end{gathered}`),
    step("מאיפה באים הסינוס והקוסינוס?",
      "בוחרים את מתח המופע כייחוס. בזרם מפגר הרכיב המדומה שלילי. מכפילים בעכבת השנאי ולוקחים את החלק הממשי של המפל.",
      r`I=I_T(\cos\varphi-j\sin\varphi)`,
      r`\Re[ I(R_T+jX_T) ]`,
      r`=I_T(R_T\cos\varphi+X_T\sin\varphi)`),
    step("עוברים ממפל מופע למפל שלוב",
      "כופלים בשורש שלוש. מציבים את הזרם בעומס 500 קו״א ואת עכבת השנאי בצד הנמוך.",
      r`R_T\cos\varphi+X_T\sin\varphi\approx0.007095\,\Omega`,
      r`\Delta U_T\approx\sqrt3\cdot721.69\cdot0.007095`,
      r`\approx8.87\,\mathrm V`));

  add(6, [
    r`\begin{gathered}K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}\\d=\pm\frac{n\cdot a\%}{100}\\U_{tap}=22(1+d)\ \mathrm{kV}\end{gathered}`,
    r`U_2\approx400\frac{U_{in}}{U_{tap}}-8.87`
  ], book + "21 · ויסות מתח בדרגות בראשוני, טווח הדרגות בדף השנאי בעמ׳ 9",
    step("מה אומר יחס ההשנאה?",
      "המונה בשבר הראשון מתאר את המתח הנקוב בראשוני לאחר שינוי הדרגה. את התוספת היחסית מסמנים כאן באות d.",
      r`\begin{gathered}K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}\\d=\pm\frac{n\cdot a\%}{100}\\U_{tap}=22(1+d)\ \mathrm{kV}\end{gathered}`),
    step("מה משנה הבורר?",
      "הדרגה משנה את מספר הליפופים הפעילים בראשוני. מחשבים את מתח הראשוני המתאים ל־400 וולט בריקם בדרגה הזאת. מציבים את שינוי הדרגה כשבר.",
      r`U_{tap}=22(1+d)\,\mathrm{kV}`),
    step("למה דרגה חיובית מורידה את מתח היציאה?",
      "יחס ההשנאה הוא מתח הדרגה חלקי מתח המשני הנקוב ביחידות תואמות. כשהמכנה בנוסחת היציאה גדל, מתח היציאה קטן. בסוף מחסרים את המפל בעומס.",
      r`U_{2,0}=400\frac{U_{in}}{U_{tap}}`,
      r`U_2\approx U_{2,0}-8.87`));

  add(6, [
    r`U_{tap}=22(1+0.05)=23.10\,kV`,
    r`U_{2,A}=400\frac{24}{23.10}-8.87=406.7\,V`
  ], book + "21 · בחירת דרגה לשנאי הראשון",
    step("איזו דרגה תיתן מתח קרוב ליעד מלמעלה?",
      "הכניסה גבוהה מהמתח הנקוב. מתחילים בדרגה הגבוהה ביותר בראשוני, שתי מדרגות של 2.5 אחוזים, שמקטינה את מתח המשני ככל האפשר.",
      r`d=2\cdot0.025=0.05`,
      r`U_{tap}=22(1+0.05)=23.10\,\mathrm{kV}`),
    step("בודקים בעומס",
      "שני המתחים שבשבר בק״ו. המפל המחוסר בוולט בצד המשני. גם בדרגה הזאת נשארים מעל 400 וולט.",
      r`U_{2,A}\approx400\frac{24}{23.10}-8.87\approx406.7\,\mathrm V`));

  add(6, [
    r`R=r_0 L=0.234\cdot15=3.51\,\Omega`,
    r`X=x_0 L=0.30\cdot15=4.50\,\Omega`
  ], book + "13 · עכבת הקו בין שתי התחנות",
    step("קוראים את יחידת האורך",
      "ההתנגדות וההיגב נתונים לכל קילומטר של מופע אחד. הקטע באורך 15 ק״מ ולכן כופלים ב־15.",
      r`R=0.234\cdot15=3.51\,\Omega`,
      r`X=0.30\cdot15=4.50\,\Omega`),
    step("למה אין כפל בשניים?",
      "מחשבים עכבת מופע אחת לקו תלת־מופעי מאוזן. המעבר למפל בין קווים ייעשה בשורש שלוש.",
      r`Z_{AB}=3.51+j4.50\,\Omega`));

  add(6, [
    r`\Delta U_{AB}\approx\sqrt3 I(\textcolor{#1d4e89}{R}\cos\varphi+\textcolor{#087066}{X}\sin\varphi)`,
    r`=\sqrt3\cdot100\cdot(`,
    r`\textcolor{#1d4e89}{3.51}\cdot0.85+\textcolor{#087066}{4.50}\cdot0.52678)`,
    r`=927.34\,V`
  ], book + "6 · מפל מתח שלוב בקו תלת־מופעי",
    step("בוחרים את הזרם בקטע הנכון",
      "כאן מדובר בקו המתח הגבוה שמזין גם את המשך הרשת. נתון בו זרם של 100 אמפר. מכפילים את רכיב הזרם הפעיל בהתנגדות ואת הרכיב העיוור בהיגב.",
      r`I\cos\varphi=85\,\mathrm A`,
      r`I\sin\varphi\approx52.678\,\mathrm A`),
    step("מחברים מפלים בכיוון המתח",
      "זהו המפל למופע בקירוב אורכי. כופלים בשורש שלוש כדי לחסר מהמתח השלוב בתחילת הקו.",
      r`\Delta U_{AB}\approx\sqrt3 I(R\cos\varphi+X\sin\varphi)`,
      r`\approx\sqrt3(85\cdot3.51+52.678\cdot4.50)`,
      r`\approx927.34\,\mathrm V`));

  add(6, [
    r`U_B=24000-927.34=23072.66\,V`
  ], book + "6 · הגדרת מפל המתח",
    step("כותבים התחלה פחות סוף",
      "בנוסחת המפל האורכי משווים שני מתחים שלובים באותו צד של הרשת.",
      r` \Delta U_{AB}\approx U_A-U_B`),
    step("מבודדים את מתח הסוף",
      "ממירים את מתח הכניסה לוולט לפני החיסור. שומרים את התוצאה במחשבון לבדיקת הדרגה.",
      r`U_B\approx24000-927.34=23072.66\,\mathrm V`,
      r`U_B\approx23.07266\,\mathrm{kV}`));

  add(6, [
    r`U_{2,B}(+5\%)=400\frac{23.07266}{23.10}-8.87`,
    r`=390.66\,V<400\,V`,
    r`U_{tap}=22(1+0.025)=22.55\,kV`,
    r`U_{2,B}(+2.5\%)=400\frac{23.07266}{22.55}-8.87`,
    r`=400.40\,V`
  ], book + "21 · השוואת שתי דרגות בשנאי השני",
    step("בודקים תחילה את הדרגה של התחנה הראשונה",
      "מתח הכניסה ירד לאורך הקו. מחלקים אותו במתח הדרגה ומחסרים את מפל השנאי בצד הנמוך. בדרגה הגבוהה מתקבל פחות מהנדרש.",
      r`U_{tap}=22\cdot1.05=23.10\,\mathrm{kV}`,
      r`400\frac{23.07266}{23.10}-8.869\approx390.66\,\mathrm V`),
    step("יורדים מדרגה בראשוני כדי להעלות את המשני",
      "זו הדרגה הקרובה ליעד שעומדת בו במודל. ההפרש הוא כ־0.40 וולט בלבד, ולכן חשוב לשמור את מתח הכניסה לפני עיגול.",
      r`U_{tap}=22\cdot1.025=22.55\,\mathrm{kV}`,
      r`400\frac{23.07266}{22.55}-8.869\approx400.40\,\mathrm V`));

  add(6, [
    r`\Delta U_{save}=927.34/2=463.67\,V`
  ], "שאלה 6 סעיף ד׳, עמ׳ 8 · יעד הפיצוי",
    step("מה מבקשים להקטין בחצי?",
      "היעד מתייחס למפל לאורך הקו. המפל המקורי הוא כ־927.34 וולט.",
      r`\Delta U_{new}=\Delta U_{AB}/2`),
    step("מחשבים את ההפחתה הדרושה",
      "מחסרים את היעד מהמפל המקורי. כאן המפל שנותר והמפל שנחסך שווים כי היעד הוא בדיוק מחצית.",
      r`\Delta U_{save}=\Delta U_{AB}-\Delta U_{new}`,
      r`=927.34/2\approx463.67\,\mathrm V`));

  add(6, [
    r`X_{\rm new}=X-X_C`,
    r`\Delta U_{\rm new}\approx\sqrt3 I\left[R\cos\varphi+(X-X_C)\sin\varphi\right]`,
    r`X-X_C=4.5-5.0818=-0.5818\,\Omega`
  ], book + "6 · הצבת היגב שקול במפל הקו עם קבל טורי",
    step("מחברים עכבות בטור",
      "מסמנים את גודל היגב הקבל כחיובי. בעכבה המרוכבת הוא מופיע עם סימן שלילי, ולכן הוא מקטין את ההיגב ההשראי.<svg role=\"img\" aria-label=\"מעגל שקול למופע. התנגדות הקו, היגב הקו וקבל הפיצוי מחוברים בטור\" viewBox=\"0 0 300 83\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 47H49V36H93V58H49V47 M93 47H127 Q133 19 139 47 Q145 19 151 47 Q157 19 163 47 Q169 19 175 47 H220 M230 47H292\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M220 27V67 M230 27V67\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"70\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R</text><text x=\"151\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">jX</text><text x=\"226\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">−jXc</text></svg>",
      r`R+jX-jX_C=R+j(X-X_C)`),
    step("מחליפים רק את ההיגב",
      "בקירוב השאלה שומרים על אותו זרם ואותה זווית. לאחר הצבת גודל הקבל שחושב מתקבל היגב שקול מעט קיבולי.",
      r`\Delta U_{new}\approx\sqrt3 I[R\cos\varphi+(X-X_C)\sin\varphi]`,
      r`X-X_C\approx4.5-5.0818=-0.5818\,\Omega`));

  add(6, [
    r`\Delta U_{\rm save}=\Delta U_{AB}-\Delta U_{\rm new}`,
    r`\Delta U_{save}=\sqrt3 I X_C\sin\varphi`
  ], book + "6 · פיתוח ההפחתה במפל בעזרת חיסור",
    step("כותבים את המפל לפני ואחרי",
      "נסמן בקיצור את תרומת ההתנגדות למפל השלוב. היא נשארת זהה כשהזרם ומקדם ההספק נשמרים.",
      r`D_R=\sqrt3 IR\cos\varphi`,
      r`\Delta U_{AB}\approx D_R+\sqrt3 IX\sin\varphi`,
      r`\Delta U_{new}\approx D_R+\sqrt3 I(X-X_C)\sin\varphi`),
    step("מחסרים ומצמצמים",
      "תרומת ההתנגדות מתבטלת. פותחים את הסוגריים בהפרש ההיגבים ומקבלים פעמיים מינוס שנותנים פלוס.",
      r`X-(X-X_C)=X_C`,
      r`\Delta U_{save}=\Delta U_{AB}-\Delta U_{new}`,
      r`\approx\sqrt3 I X_C\sin\varphi`));

  add(6, [
    r`X_C=\frac{463.67}{\sqrt3\cdot100\cdot0.52678}`,
    r`=5.0818\,\Omega`
  ], book + "6 · בידוד היגב הקבל הטורי",
    step("משאירים את היגב הקבל לבדו",
      "מחלקים את המפל שנחסך בשורש שלוש, בזרם ובסינוס הזווית. הסינוס מופיע כי רק חלק ממתח הקבל נמצא בכיוון המתח.",
      r`X_C=\frac{\Delta U_{save}}{\sqrt3 I\sin\varphi}`),
    step("מציבים את זרם הקו הגבוה",
      "משתמשים במחצית המפל השלוב ובזרם של 100 אמפר שעובר בכל קבל טורי.",
      r`X_C\approx\frac{463.67}{\sqrt3\cdot100\cdot0.52678}\approx5.0818\,\Omega`));

  add(6, [
    r`U_C=IX_C=100\cdot5.0818=508.18\,V`
  ], "שאלה 6 סעיף ד׳ · חוק אוהם על קבל טורי",
    step("איזה זרם זורם בקבל?",
      "בקבל טורי עובר מלוא זרם הקו של אותו מופע. גודל עכבת הקבל שווה לגודל ההיגב שלו.<svg role=\"img\" aria-label=\"מעגל שקול למופע. התנגדות הקו, היגב הקו וקבל הפיצוי מחוברים בטור\" viewBox=\"0 0 300 83\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 47H49V36H93V58H49V47 M93 47H127 Q133 19 139 47 Q145 19 151 47 Q157 19 163 47 Q169 19 175 47 H220 M230 47H292\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M220 27V67 M230 27V67\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"70\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R</text><text x=\"151\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">jX</text><text x=\"226\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">−jXc</text></svg>",
      r`\lvert Z_C\rvert=X_C`),
    step("מוצאים את המתח בין הדקי קבל אחד",
      "זה גודל המתח על הרכיב כולו. ההפחתה במפל השלוב מחושבת בנפרד לפי הזווית.",
      r`U_C=IX_C\approx100\cdot5.0818=508.18\,\mathrm V`));

  add(6, [
    r`Q_{C,1}=IU_C=50.82\,kvar`,
    r`Q_{C,3}=3I^2X_C=152.45\,kvar`
  ], book + "23 · גודל ההספק העיוור בהיגב טורי",
    step("מחשבים לקבל אחד",
      "בקבל אידאלי המתח והזרם ניצבים ולכן גודל ההספק העיוור שווה למכפלה שלהם. לפי חוק אוהם אפשר להחליף את המתח בזרם כפול היגב.",
      r`\lvert Q_{C,1}\rvert=IU_C=I^2X_C`,
      r`\approx100\cdot508.18/1000\,\mathrm{kvar}`),
    step("מסכמים שלושה קבלים",
      "בכל מופע קבל זהה. בדירוג מציינים גודל חיובי. במאזן הספקים של צרכן התרומה הקיבולית שלילית. מעגלים אחרי הכפל.",
      r`\lvert Q_{C,3}\rvert=3I^2X_C`,
      r`\approx3\cdot100^2\cdot5.0818/1000\approx152.45\,\mathrm{kvar}`));

  add(6, [
    r`\sqrt3\cdot100(2.9835-0.5818\cdot0.52678)`,
    r`\approx463.67\,V`
  ], book + "6 · בדיקת המפל לאחר פיצוי",
    step("מציבים את ההיגב החדש",
      "תרומת ההתנגדות נשארת חיובית. ההיגב השקול שלילי ולכן האיבר השני מפחית את המפל הכולל.",
      r`R\cos\varphi=3.51\cdot0.85=2.9835\,\Omega`,
      r`X-X_C\approx-0.5818\,\Omega`),
    step("בודקים את היעד",
      "מציבים בנוסחת המפל השלוב ומשווים למחצית המפל המקורי.",
      r`\sqrt3\cdot100(2.9835-0.5818\cdot0.52678)`,
      r`\approx463.67\,\mathrm V\approx927.34/2\,\mathrm V`));

  add(6, [
    r`C=\frac1{2\pi f X_C}\approx626.4\,\mu F`
  ], "הרחבה לסעיף ד׳ · הגדרת היגב קיבולי בתדר 50 הרץ לפי דף הנתונים בעמ׳ 9",
    step("מבודדים את הקיבול",
      "כופלים בקיבול ומחלקים בגודל ההיגב. התוצאה היא הקיבול השקול הנדרש בכל מופע.",
      r`X_C=\frac{1}{2\pi f C}\Rightarrow C=\frac{1}{2\pi f X_C}`),
    step("ממירים מפאראד למיקרופאראד",
      "כופלים במיליון כי כל פאראד מכיל מיליון מיקרופאראד.",
      r`C\approx\frac{10^6}{2\pi\cdot50\cdot5.0818}\,\mu\mathrm F`,
      r`\approx626.4\,\mu\mathrm F`));

  add(7, [
    r`P_{in}=\frac{P_{out}}{\textcolor{#1d4e89}{\eta}}=\frac{30}{\textcolor{#1d4e89}{0.88}}=34.091\,kW`
  ], "שאלה 7 סעיף א׳, עמ׳ 10 · הגדרת נצילות מנוע",
    step("מה מייצגים 30 קילוואט?",
      "זה ההספק המכני הנקוב שהמנוע נותן למפוח. רק 88 אחוזים מההספק החשמלי מגיעים לציר.",
      r`\eta=P_{out}/P_{in}`),
    step("מבודדים את הספק הכניסה",
      "כופלים בהספק הכניסה ומחלקים בנצילות. בודקים שהתקבל הספק גדול מהספק הציר, כצפוי בגלל הפסדים.",
      r`P_{in}=\frac{P_{out}}{\eta}=\frac{30}{0.88}\approx34.091\,\mathrm{kW}`));

  add(7, [
    r`I_b=\frac{P_{in}}{\sqrt3 U_L\textcolor{#087066}{\cos\varphi}}`,
    r`=\frac{34091}{\sqrt3\cdot400\cdot\textcolor{#087066}{0.85}}=57.89\,A`
  ], book + "20 · זרם העבודה של מפוח אחד בעומס מלא",
    step("מתחילים בהספק החשמלי",
      "ההספק כבר כולל את הפסדי המנוע. מניחים מתח שלוב 400 וולט ועומס תלת־מופעי מאוזן.",
      r`P_{in}=\sqrt3 U_L I_b\cos\varphi`),
    step("מחלקים בגורמים שליד הזרם",
      "ממירים מקילוואט לוואט. המספר 0.85 כאן הוא מקדם ההספק. מקדם ההעמסה של המפוחים ייכנס רק בחישוב המזין.",
      r`I_b=\frac{30000/0.88}{\sqrt3\cdot400\cdot0.85}\approx57.89\,\mathrm A`));

  add(7, [
    r`I'_z=I_z\textcolor{#1d4e89}{C_T}\textcolor{#087066}{C_g}`,
    r`I_z\ge\frac{I_r}{\textcolor{#1d4e89}{C_T}\textcolor{#087066}{C_g}}=\frac{63}{\textcolor{#1d4e89}{0.95}\cdot\textcolor{#087066}{0.77}}=86.12\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), שיטה י״ד עמ׳ 398, טבלה 90.7 עמ׳ 395, טבלה 1 עמ׳ 380 וטבלה 4 עמ׳ 382",
    step("מאתרים שני מקדמי תיקון",
      "בטבלה 1 מצליבים 40 מעלות באוויר עם בידוד 90 מעלות ומקבלים 0.95. בטבלה 4 שורה 4, ארבעה כבלים צמודים בשכבה אחת על מגש מחורר, מקבלים 0.77. שני המקדמים מקטינים את הזרם המותר.",
      r`I'_z=I_z\cdot0.95\cdot0.77`),
    step("למה הפעם מחלקים?",
      "מחפשים את ערך הטבלה לפני ההפחתה. הזרם אחרי ההפחתה צריך להספיק לכוונון 63 אמפר שנבחר מטבלת המפסקים בעמ׳ 11 בשאלה.",
      r`63\le I_z\cdot0.95\cdot0.77`,
      r`I_z\ge\frac{63}{0.95\cdot0.77}\approx86.12\,\mathrm A`),
    step("בוחרים שורה בטבלה 90.7",
      "בעמודת נחושת תלת־מופעית, 10 ממ״ר נותנים 72 אמפר ו־16 ממ״ר נותנים 96 אמפר. רק השני עובר את הסף מבין השניים.",
      r`72<86.12<96`));

  add(7, [
    r`I_b\le I_r\le I'_z`,
    r`57.89\le63\le96\cdot0.95\cdot0.77`
  ], rules,
    step("בודקים את הכוונון התרמי",
      "המפסק המתכוונן נבחר לפי טבלת השאלה בעמ׳ 11. תחום הכוונון בדגם 63 הוא 50 עד 63 אמפר. בדוגמה נבחר הקצה העליון. נדרש שזרם העבודה לא יעלה על הכוונון ושהכוונון לא יעלה על יכולת הכבל.",
      r`I_b\le I_r\le I'_z`),
    step("מציבים את הזרם אחרי הפחתות",
      "לחתך 16 ממ״ר בטבלה 90.7 בעמ׳ 395 קוראים 96 אמפר. בחישוב עם ארבע יציאות צמודות נשארים מעל הכוונון.",
      r`I'_z=96\cdot0.95\cdot0.77=70.224\,\mathrm A`,
      r`57.89\le63\le70.224`));

  add(7, [
    r`I_2=1.3I_r\le1.45I'_z`,
    r`81.9\le1.45\cdot70.224=101.82\,A`
  ], rules,
    step("מחשבים את זרם הבדיקה",
      "בטבלה בעמ׳ 373 בוחרים מפסק אוטומטי ניתן לכוונון. מקדם הבדיקה הוא 1.3 מהכוונון התרמי.",
      r`I_2=1.3I_r=1.3\cdot63=81.9\,\mathrm A`),
    step("משווים לגבול של הכבל",
      "את המקדם 1.45 כופלים בזרם המותר אחרי תיקוני טמפרטורה וקיבוץ. זהו התנאי השני להגנת עומס יתר.",
      r`I_2\le1.45I'_z`,
      r`81.9\le1.45\cdot70.224\approx101.82\,\mathrm A`));

  add(7, [
    r`I_{aux}=\frac{20000}{\sqrt3\cdot400\cdot0.85}=33.96\,A`
  ], book + "20 · זרם הצרכנים הנוספים",
    step("קוראים מה כבר נתון",
      "20 קילוואט הם ההספק החשמלי של כל יתר הצרכנים יחד. הנצילות שניתנה מתייחסת למנועי המפוחים ולכן אינה נכנסת כאן.",
      r`P_{aux}=\sqrt3 U_L I_{aux}\cos\varphi`),
    step("מבודדים זרם",
      "בהנחת עומס מאוזן ומתח שלוב 400 וולט מציבים את ההספק בוואט.",
      r`I_{aux}=\frac{20000}{\sqrt3\cdot400\cdot0.85}\approx33.96\,\mathrm A`));

  add(7, [
    r`I_{b0}=\textcolor{#087066}{k_s}(4\textcolor{#1d4e89}{k_L} I_b+I_{aux})`,
    r`=\textcolor{#087066}{0.75}(4\cdot\textcolor{#1d4e89}{0.85}\cdot57.89+33.96)`,
    r`=173.09\,A`
  ], "שאלה 7, עמ׳ 10 · מקדם העמסה למפוחים ומקדם בו־זמניות לכל העומסים",
    step("על מי פועל כל מקדם?",
      "העמסה של 0.85 חלה על ארבעת המפוחים. מניחים נצילות ומקדם הספק קבועים, ולכן אפשר להכפיל באותו גורם את הזרם. למפוחים ולשאר הצרכנים אותה זווית זרם ולכן מחברים גדלים.",
      r`I_{\rm fans}=4\cdot0.85\cdot I_b`),
    step("רק אחרי החיבור מפעילים בו־זמניות",
      "המקדם 0.75 חל על כל מה שמוזן מהלוח. ה־0.85 שבשלב הקודם הוא מקדם ההעמסה, אף שערכו זהה למקדם ההספק בשאלה.",
      r`I_{b0}=0.75(I_{\rm fans}+I_{aux})`,
      r`\approx0.75(4\cdot0.85\cdot57.89+33.96)`,
      r`\approx173.09\,\mathrm A`));

  add(7, [
    r`I'_{z,50}=184\cdot0.95=174.8\,A<200\,A`,
    r`I'_{z,70}=236\cdot0.95=224.2\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 90.7 עמ׳ 395, טבלה 1 עמ׳ 380 וטבלה 4 עמ׳ 382",
    step("מה קובע את הסף למזין?",
      "באופיין המפסק הראשי בעמ׳ 11 בשאלון הכוונון הוא 200 אמפר. בתרחיש של מזין נפרד מקדם הקיבוץ הוא 1. מקדם הטמפרטורה נשאר 0.95. לכן דרוש בטבלה לפחות הערך הבא.",
      r`I_z\ge200/0.95\approx210.53\,\mathrm A`),
    step("משווים שתי שורות בנחושת תלת־מופעית",
      "בשורת 50 ממ״ר קוראים 184 ובשורת 70 ממ״ר קוראים 236. החתך הקטן מספיק לזרם העבודה בלבד. החתך הגדול מתאים גם לכוונון.",
      r`184\cdot0.95=174.8<200`,
      r`236\cdot0.95=224.2>200`));

  add(7, [
    r`173.09\le200\le224.2`,
    r`1.3\cdot200=260\le1.45\cdot224.2`
  ], rules,
    step("בודקים זרם עבודה וכוונון",
      "בתרחיש המזין הנפרד בחרנו 70 ממ״ר. הזרם המותר אחרי תיקון הוא 224.2 אמפר. הכוונון של 200 אמפר נמצא בין זרם העבודה לזרם הזה.",
      r`I_{b0}\le I_r\le I'_z`,
      r`173.09\le200\le224.2`),
    step("בודקים גם זרם בדיקה",
      "למפסק מתכוונן לוקחים פי 1.3 מהכוונון לפי הטבלה בעמ׳ 373 ומשווים למכפלה של 1.45 בזרם המתוקן.",
      r`1.3\cdot200=260\,\mathrm A`,
      r`1.45\cdot224.2=325.09\,\mathrm A`));

  add(7, [
    r`I'_{z,70}=236\cdot0.95\cdot0.75=168.15\,A`,
    r`I'_{z,95}=286\cdot0.95\cdot0.75=203.78\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 4 שורה 4 עמ׳ 382, טבלה 90.7 עמ׳ 395",
    step("מה קורה אם גם המזין צמוד?",
      "זה תרחיש חלופי כי מיקום המזין לא פורט. מניחים חמישה כבלים צמודים בשכבה אחת על מגש מחורר, בתנאי העמסה דומים כנדרש בטבלה. מקדם הקיבוץ יורד ל־0.75. ערכו זהה במקרה למקדם הבו־זמניות.",
      r`I_z\ge\frac{200}{0.95\cdot0.75}\approx280.70\,\mathrm A`),
    step("מחשבים מחדש בנחושת תלת־מופעית",
      "לחתך 70 ממ״ר קוראים 236 אמפר ולחתך 95 ממ״ר קוראים 286. רק החתך השני מאפשר את הכוונון בתרחיש הזה.",
      r`236\cdot0.95\cdot0.75=168.15\,\mathrm A`,
      r`286\cdot0.95\cdot0.75=203.775\,\mathrm A`));

  add(7, [
    r`173.09\le200\le203.78`,
    r`260\le1.45\cdot203.775=295.47\,A`
  ], rules,
    step("מציבים את הכבל הגדול בתרחיש הצמוד",
      "לחתך 95 ממ״ר מתקבלים 203.775 אמפר אחרי שתי ההפחתות. נותר מרווח קטן מעל כוונון המפסק הראשי.",
      r`173.09\le200\le203.775`),
    step("בודקים את התנאי השני לפני עיגול",
      "זרם הבדיקה נשאר 260 אמפר כי הכוונון לא השתנה. הגבול של הכבל מחושב מחדש.",
      r`1.3\cdot200=260`,
      r`1.45\cdot203.775\approx295.47>260`));

  add(7, [
    r`I'_{z,16}=96\cdot0.95\cdot0.75=68.4\,A`,
    r`57.89\le63\le68.4`,
    r`81.9\le1.45\cdot68.4=99.18\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 6(א) עמ׳ 372–373 וטבלה 4 שורה 4 עמ׳ 382",
    step("חוזרים גם לארבע היציאות",
      "כשמוסיפים את המזין לקבוצה, מקדם הקיבוץ משתנה גם לכבלי המפוחים. חוזרים ל־96 אמפר מטבלה 90.7 בעמ׳ 395 עבור 16 ממ״ר ומציבים את המקדם לחמישה.",
      r`I'_z=96\cdot0.95\cdot0.75=68.4\,\mathrm A`),
    step("בודקים את שני התנאים",
      "גם אחרי שינוי הקיבוץ נשאר די זרם מותר לכוונון 63 אמפר ולזרם הבדיקה של המפסק המתכוונן.",
      r`57.89\le63\le68.4`,
      r`1.3\cdot63=81.9\le1.45\cdot68.4=99.18`));

  add(7, [
    r`I_f^2t\approx3500^2\cdot0.003`,
    r`=36750\,A^2s`
  ], "שאלה 7, אופיין בעמ׳ 11 · אומדן בלבד לפי תקנות ההעמסה וההגנה, תקנה 10(ב) בעמ׳ 376",
    step("קוראים את הזמן מהגרף",
      "מאתרים 3.5 קילו־אמפר בציר האופקי, עולים לעקום וקוראים משמאל כשלוש אלפיות השנייה. ממירים לאמפר ולשניות.",
      r`I_f=3500\,\mathrm A,\quad t\approx0.003\,\mathrm s`),
    step("מעריכים את הולם החום",
      "אם מקרבים את הזרם האפקטיבי לקבוע בזמן הזה מקבלים ריבוע זרם כפול זמן. לניתוק כה מהיר נדרש ערך המעבר של היצרן לצורך אימות. האופיין לבדו נותן רק אומדן.",
      r`I_f^2t\approx3500^2\cdot0.003`,
      r`=36750\,\mathrm{A^2s}`));

  add(7, [
    r`(kS)^2=(143\cdot70)^2`,
    r`=100200100\,A^2s`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10(ב) וטבלת המקדם התרמי בעמ׳ 376",
    step("קוראים את המקדם המתאים",
      "בוחרים שורת נחושת ועמודת בידוד 90 מעלות. מקבלים 143. בודקים תחילה את החתך הקטן משני תרחישי המזין, 70 ממ״ר.",
      r`kS=143\cdot70=10010`),
    step("מעלים את כל המכפלה בריבוע",
      "זה הגבול של המוליך. ערך המעבר המאומת של המפסק צריך להיות קטן ממנו. כושר ההפסקה הוא בדיקה נוספת.",
      r`(kS)^2=100200100\,\mathrm{A^2s}`,
      r`\int i^2(t)\,dt<(kS)^2`));

  add(8, [
    r`I_{max}=\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{R_{min}}}=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{900}}`,
    r`=0.2556\,A\approx256\,mA`
  ], "שאלה 8 סעיף ב׳, עמ׳ 12 · חוק אוהם במודל המגע שבשאלה",
    step("איזה מתח ואיזו התנגדות מציבים?",
      "המגע הוא במופע אחד ביחס לאדמה. מניחים 230 וולט ומזניחים את שאר התנגדויות המסלול. ככל שההתנגדות קטנה יותר הזרם גדל. לכן לזרם המרבי מציבים את המינימום הנתון.",
      r`I_{\max}=\frac{U_{ph}}{R_{\min}}=\frac{230}{900}\,\mathrm A`),
    step("ממירים למיליאמפר",
      "כופלים באלף כדי להשוות לנתון שעל מפסק המגן. האומדן מתייחס לזמן שלפני הניתוק במודל התרגיל. מגע כזה מסכן חיים.",
      r`I_{\max}\approx0.2556\,\mathrm A\approx256\,\mathrm{mA}`));

  add(8, [
    r`I_\Delta=\lvert I_L-I_N\rvert`,
    r`=\lvert(I_N+I_{\rm body})-I_N\rvert`,
    r`=\lvert I_{\rm body}\rvert\approx256\,\mathrm{mA}`
  ], "שאלה 8 סעיף ב׳, לוח הדירה בעמ׳ 12 · חוק הזרמים",
    step("מה עובר דרך מפסק המגן?",
      "במגע אחרי המגן, זרם המופע כולל את הזרם הרגיל ואת זרם הגוף. הזרם הרגיל חוזר באפס דרך המגן. במודל השאלה זרם הגוף חוזר מחוץ למגן.",
      r`I_L=I_N+I_{\rm body}`),
    step("מחסרים את הזרם החוזר",
      "החלק שחזר דרך המגן מתקזז. נשאר ההפרש שזרם דרך הגוף לפני הניתוק.",
      r`I_\Delta=\lvert I_L-I_N\rvert`,
      r`=\lvert I_N+I_{\rm body}-I_N\rvert`,
      r`\approx256\,\mathrm{mA}`));

  add(8, [
    r`I_\Delta/I_{\Delta n}\approx256/30\approx8.5`
  ], "שאלה 8 סעיף ב׳ · רגישות מפסק המגן לפי לוח הדירה בעמ׳ 12",
    step("מזהים מה מסמן כל מספר",
      "באיור מופיעים זרם נקוב של 25 אמפר וזרם הפרש נקוב של 30 מיליאמפר. לבדיקת זליגה משווים לנתון השני.",
      r`I_{\Delta n}=30\,\mathrm{mA}`),
    step("משווים באותן יחידות",
      "מחלקים את זרם ההפרש המחושב ברגישות. היחידות מצטמצמות. מגן תקין צפוי לנתק בתנאי השאלה. הרגישות אינה מגבילה את הזרם בגוף ל־30 מיליאמפר ואינה מבטלת את הסכנה.",
      r`\frac{I_\Delta}{I_{\Delta n}}\approx\frac{256}{30}\approx8.5`));

  add(8, [
    r`I_\Delta=\lvert I_L-I_N\rvert=\lvert I_f-I_f\rvert=0`
  ], "שאלה 8 סעיף ג׳, עמ׳ 12 · מאזן זרמים בקצר מופע–אפס",
    step("עוקבים אחרי מסלול החזרה",
      "בקצר טהור בין מופע לאפס, כל הזרם שיוצא דרך המגן חוזר דרך אותו מגן. מסמנים את הזרם החוזר בגודלו בכיוון החזרה.",
      r`I_L=I_f,\qquad I_N=I_f`),
    step("מה ההבדל בין המגן למא״ז?",
      "המגן רואה הפרש אפס גם כשהזרם גדול. המא״ז של המזגן מגיב לזרם היתר. בלי נתוני קצר ואופיינים אין ודאות איזה מבטח זרם יתר יפעל ראשון.",
      r`I_\Delta=\lvert I_L-I_N\rvert=\lvert I_f-I_f\rvert=0`));

  return papers;
}
