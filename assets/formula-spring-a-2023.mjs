// Questionnaire 90624, Spring A 2023. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function springA23Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2023-spring-a-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`\varphi_2=\cos^{-1}(0.92)\approx23.073918^\circ`,
    r`S_2=\frac{Q_2}{\sin\varphi_2}`,
    r`S_2\approx\frac{106}{\sin(23.073918^\circ)}`,
    r`\approx270.464492\,\mathrm{kVA}`,
    r`S_2=\frac{\textcolor{#1d4e89}{Q_2}}{\sin(\cos^{-1}(\textcolor{#087066}{PF_2}))}`,
    r`S_2=\frac{\textcolor{#1d4e89}{106}}{\sin(\cos^{-1}(\textcolor{#087066}{0.92}))}`
  ], book + "6 · משולש ההספקים אחרי חיבור הקבלים",
    step("מזהים מה נתון אחרי הקיזוז",
      "הניצב האנכי הוא ההספק התגובתי שנשאר, 106 קילו־ואר. היתר הוא ההספק המדומה שמחפשים. מקדם ההספק נותן את הזווית בקוסינוס הפוך.<svg role=\"img\" aria-label=\"משולשי ההספקים לפני ואחרי הפיצוי. הבסיס הפעיל משותף. ההספק התגובתי יורד מ־181 ל־106 קילו־ואר\" viewBox=\"0 0 300 185\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18 150H197V20L18 150\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M18 150L197 74M197 74V150\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M209 20h5v54h-5\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"197\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><text x=\"103\" y=\"174\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P = 248.83 kW</text><text x=\"79\" y=\"81\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S₁</text><text x=\"130\" y=\"118\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S₂</text><text x=\"249\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">75 kvar</text><text x=\"244\" y=\"117\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">106 kvar</text></svg>",
      r`\varphi_2=\cos^{-1}(0.92)\approx23.074^\circ`),
    step("מבודדים את היתר",
      "סינוס הוא הניצב שמול הזווית חלקי היתר. כופלים ביתר ומחלקים בסינוס. במחשבון אפשר להציב את הקוסינוס ההפוך ישירות כדי לשמור על הדיוק.",
      r`\sin\varphi_2=Q_2/S_2`,
      r`S_2=\frac{106}{\sin(\cos^{-1}0.92)}\approx270.46\,\mathrm{kVA}`));

  add(1, [
    r`Q_1=Q_2+Q_C`,
    r`Q_1=106+75=181\,\mathrm{kvar}`,
    r`P=S_2\cos\varphi_2`,
    r`P\approx270.464492\cdot0.92`,
    r`\approx248.827333\,\mathrm{kW}`,
    r`\underline S_2=P+jQ_2`,
    r`\approx(248.827333+j106)\,\mathrm{kVA}`,
    r`\underline S_1=P+iQ_1`,
    r`\begin{aligned}\underline S_1&=\textcolor{#1d4e89}{S_2}\cdot \textcolor{#087066}{PF_2}\\&\quad{}+(\textcolor{#733b94}{Q_2}+\textcolor{#994910}{Q_C})i\end{aligned}`,
    r`\begin{aligned}\underline S_1&=\textcolor{#1d4e89}{270.464492}\cdot \textcolor{#087066}{0.92}\\&\quad{}+(\textcolor{#733b94}{106}+\textcolor{#994910}{75})i\end{aligned}`
  ], book + "6 ו־16 · חזרה מהמצב המפוצה לעומס המקורי",
    step("מה נשאר קבוע?",
      "בהזנחת הפסדי הסוללה המפעל ממשיך לצרוך אותו הספק פעיל. במשולש זה הבסיס המשותף לשני המצבים.<svg role=\"img\" aria-label=\"משולשי ההספקים לפני ואחרי הפיצוי. הבסיס הפעיל משותף. ההספק התגובתי יורד מ־181 ל־106 קילו־ואר\" viewBox=\"0 0 300 185\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18 150H197V20L18 150\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M18 150L197 74M197 74V150\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M209 20h5v54h-5\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"197\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><text x=\"103\" y=\"174\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P = 248.83 kW</text><text x=\"79\" y=\"81\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S₁</text><text x=\"130\" y=\"118\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S₂</text><text x=\"249\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">75 kvar</text><text x=\"244\" y=\"117\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">106 kvar</text></svg>",
      r`P=S_2\cos\varphi_2\approx248.82733\,kW`),
    step("למה מוסיפים את הקבלים בחישוב לאחור?",
      "אחרי החיבור הקבלים מספקים 75 קילו־ואר מתוך הצריכה התגובתית. הרשת מספקת את היתרה. כדי לשחזר את הצריכה המקורית מחזירים את ה־75.",
      r`Q_2=Q_1-Q_C`,
      r`Q_1=106+75=181\,\mathrm{kvar}`),
    step("רושמים מספר מרוכב",
      "החלק הממשי הוא ההספק הפעיל. החלק המדומה חיובי כי העומס המקורי השראי. הקו מתחת לאות מסמן ששומרים את שני הרכיבים.",
      r`\underline S_1\approx(248.82733+181i)\,\mathrm{kVA}`));

  add(1, [
    r`\varphi_1=\tan^{-1}\left(\frac{Q_1}{P}\right)`,
    r`\varphi_1\approx\tan^{-1}\left(\frac{181}{248.827333}\right)`,
    r`\approx36.032594^\circ`,
    r`\cos\varphi_1\approx\cos(36.032594^\circ)`,
    r`\approx0.808682488`,
    r`PF_1=\cos(\textcolor{#1d4e89}{\varphi_1})`,
    r`PF_1=\cos(\textcolor{#1d4e89}{36.032594^\circ})`
  ], book + "6 · מקדם ההספק לפני הקיזוז",
    step("לוקחים את הזווית של המצב הראשון",
      "הזווית מתקבלת מההספק המרוכב המקורי במחשבון. אפשר לראות זאת גם מחלוקת הניצב שמול הזווית בניצב שלידה.",
      r`\tan\varphi_1=181/248.82733`,
      r`\varphi_1\approx36.032594^\circ`),
    step("מוצאים את היחס בין הבסיס ליתר",
      "במצב מעלות לוחצים על קוסינוס של הזווית. ההספק התגובתי חיובי ולכן המקדם מפגר. הוא קטן מ־0.92, כמצופה לפני השיפור.",
      r`PF_1=P/S_1=\cos\varphi_1\approx0.809`));

  add(1, [
    r`S_1=\sqrt{\textcolor{#1d4e89}{P}^2+\textcolor{#087066}{Q_1}^2}`,
    r`S_1=\sqrt{\textcolor{#1d4e89}{248.827333}^2+\textcolor{#087066}{181}^2}`
  ], book + "6 · גודל ההספק המרוכב",
    step("משתמשים בפיתגורס",
      "ההספק הפעיל וההספק התגובתי הם רכיבים מאונכים. ריבוע היתר הוא סכום הריבועים.<svg role=\"img\" aria-label=\"משולשי ההספקים לפני ואחרי הפיצוי. הבסיס הפעיל משותף. ההספק התגובתי יורד מ־181 ל־106 קילו־ואר\" viewBox=\"0 0 300 185\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18 150H197V20L18 150\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M18 150L197 74M197 74V150\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M209 20h5v54h-5\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"197\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><text x=\"103\" y=\"174\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P = 248.83 kW</text><text x=\"79\" y=\"81\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S₁</text><text x=\"130\" y=\"118\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S₂</text><text x=\"249\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">75 kvar</text><text x=\"244\" y=\"117\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">106 kvar</text></svg>",
      r`S_1^2=P^2+Q_1^2`),
    step("לוקחים גודל חיובי",
      "גם בתצוגה קוטבית זה המספר שלפני סימן הזווית. לפני הקיזוז היתר ארוך יותר כי הניצב התגובתי גדול יותר.",
      r`S_1\approx\sqrt{248.827333^2+181^2}`,
      r`\approx307.69\,\mathrm{kVA}`));

  add(1, [
    r`Q'_C=Q_C\left(\frac{U'}{U_n}\right)^2`,
    r`75=Q_C\left(\frac{400}{480}\right)^2`,
    r`Q_C=\frac{75}{(400/480)^2}`,
    r`=75\left(\frac{480}{400}\right)^2=108\,\mathrm{kvar}`,
    r`Q'_C=108\left(\frac{400}{480}\right)^2=75\,\mathrm{kvar}`,
    r`Q_n=\textcolor{#1d4e89}{Q_C}\left(\frac{\textcolor{#087066}{U_n}}{\textcolor{#733b94}{U}}\right)^2`,
    r`Q_n=\textcolor{#1d4e89}{75}\left(\frac{\textcolor{#087066}{480}}{\textcolor{#733b94}{400}}\right)^2`
  ], book + "16 · השפעת מתח העבודה על הספק הסוללה",
    step("למה המתח בריבוע?",
      "בקיבול, בתדר ובצורת חיבור קבועים, זרם הקבל יחסי למתח. ההספק התגובתי הוא מכפלת המתח בזרם, כך שהמתח מופיע פעמיים. הגורמים המשותפים מצטמצמים ביחס.",
      r`I=\omega CU,\quad Q\propto U^2`,
      r`\frac{Q_n}{Q_C}=\left(\frac{U_n}{U}\right)^2`),
    step("איזה מתח במונה?",
      "מחפשים מה צריך להיות כתוב על הסוללה ב־480 וולט כדי שתספק 75 קילו־ואר ב־400 וולט. בודקים גם בכיוון ההפוך.",
      r`Q_n=75(480/400)^2=108\,\mathrm{kvar}`,
      r`108(400/480)^2=75\,\mathrm{kvar}`));

  add(1, [
    r`S_2\approx270.464492\cdot1000\,\mathrm{VA}`,
    r`\approx270464.492\,\mathrm{VA}`,
    r`I_2=\frac{S_2}{\sqrt3\cdot U}`,
    r`I_2\approx\frac{270464.492}{\sqrt3\cdot400}`,
    r`\approx390.38\,\mathrm{A}`,
    r`250<390.38\le400\,\mathrm A`,
    r`I_2=\frac{1000\cdot \textcolor{#1d4e89}{S_2}}{\sqrt3\cdot \textcolor{#087066}{U_L}}`,
    r`I_2=\frac{1000\cdot \textcolor{#1d4e89}{270.464492}}{\sqrt3\cdot \textcolor{#087066}{400}}`
  ], book + "3 ו־6 · זרם הקו אחרי הקיזוז",
    step("עוברים ממופע אחד לשלושה",
      "בעומס מאוזן כופלים בשלושה את מכפלת מתח המופע בזרם הקו. מציבים מתח מופע שקול ומצמצמים.",
      r`S=3\frac{U_L}{\sqrt3}I=\sqrt3 U_L I`),
    step("מחלקים במתח ובשורש שלוש",
      "ההספק כבר מדומה. ממירים אותו לוולט־אמפר בכפל באלף. ברשימה בעמ׳ 2 הדרגה הראשונה שמספיקה לזרם העבודה היא 400 אמפר.",
      r`I_2=\frac{270464.492}{\sqrt3\cdot400}\approx390.38\,A`));

  add(1, [
    r`S_1\approx307.694722\cdot1000\,\mathrm{VA}`,
    r`\approx307694.722\,\mathrm{VA}`,
    r`I_1=\frac{S_1}{\sqrt3\cdot U}`,
    r`I_1\approx\frac{307694.722}{\sqrt3\cdot400}`,
    r`\approx444.12\,\mathrm{A}`,
    r`400<444.12\le500\,\mathrm A`,
    r`I_1=\frac{1000\cdot \textcolor{#1d4e89}{S_1}}{\sqrt3\cdot \textcolor{#087066}{U_L}}`,
    r`I_1=\frac{1000\cdot \textcolor{#1d4e89}{307.694722}}{\sqrt3\cdot \textcolor{#087066}{400}}`
  ], book + "3 ו־6 · השוואה לזרם שלפני חיבור הסוללה",
    step("משחזרים את הזרם המקורי",
      "המתח נשאר 400 וולט. מציבים את ההספק המדומה הגדול יותר מסעיף ג׳ באותו קשר תלת־מופעי.",
      r`I_1=\frac{1000S_1}{\sqrt3 U_L}\approx444.12\,A`),
    step("משווים לדרגות שבשאלון",
      "לפני השיפור נדרשו לפחות 500 אמפר לפי הרשימה. אחריו זרם העבודה קטן, ולכן מפסק שהתאים קודם מבחינת הזרם אינו דורש הגדלה מסיבה זו.",
      r`390.38<400<444.12<500`));

  add(1, [
    r`S_1=\frac{P}{\cos\varphi_1}`,
    r`S_1\approx\frac{248.827333}{0.808682488}`,
    r`\approx307.694722\,\mathrm{kVA}`
  ], book + '6 · דרך הכיתה לשחזור היתר',
    step('מתחילים במצב שאחרי החיבור','המפעל עדיין מבצע אותה עבודה. כופלים את ההספק המדומה החדש במקדם החדש כדי למצוא את הבסיס המשותף.',
      r`P=S_2\cos\varphi_2\approx248.827333\,\mathrm{kW}`),
    step('חוזרים לזווית המקורית','מחלקים את אותו בסיס במקדם הישן. הקוסינוס הישן קטן יותר ולכן היתר הישן ארוך יותר.',
      r`S_1=P/\cos\varphi_1\approx307.69\,\mathrm{kVA}`));

  add(2, [
    r`P_{\rm off}=(\textcolor{#1d4e89}{n_A P_A}+\textcolor{#087066}{n_B P_B})\cdot \textcolor{#733b94}{k}`,
    r`P_{\rm off}=(\textcolor{#1d4e89}{10\cdot8}+\textcolor{#087066}{6\cdot9})\cdot \textcolor{#733b94}{0.78}`
  ], "שאלון 90624, עמ׳ 3 · שתי שורות המשרדים בטבלת העומסים",
    step("סופרים קודם כל סוג בנפרד",
      "עשרה משרדים מהסוג הראשון צורכים שמונה קילוואט כל אחד. שישה מהסוג השני צורכים תשעה כל אחד.",
      r`P_{inst}=10\cdot8+6\cdot9=134\,kW`),
    step("למה מותר להוציא את המקדם החוצה?",
      "לשני הסוגים אותו מקדם בו־זמניות, ולכן אפשר לכפול בו את הסכום פעם אחת. ללוח הציבורי מקדם משלו והוא יתווסף בנפרד.",
      r`P_{off}=134\cdot0.78=104.52\,kW`));

  add(2, [
    r`\underline S=\frac{P}{PF}\angle\cos^{-1}(PF)`
  ], book + "6 · כתיבת הספק מרוכב בגודל ובזווית",
    step("מוצאים את הגודל",
      "מקדם ההספק הוא ההספק הפעיל חלקי המדומה. מחלקים את ההספק הפעיל במקדם כדי למצוא את גודל ההספק המדומה.",
      r`PF=P/\lvert S\rvert,\quad\lvert S\rvert=P/PF`),
    step("מצמידים לגודל את הזווית המתאימה",
      "מניחים עומסים השראיים, ולכן בוחרים זווית חיובית בקוסינוס הפוך. במצב מעלות אפשר להקליד את הביטוי המלא ישירות אחרי סימן הזווית. הערכים בקו״א.",
      r`\varphi=\cos^{-1}(PF)`,
      r`\underline S_{off}\approx116.133\angle25.842^\circ`,
      r`\underline S_{pub}\approx35.294\angle31.788^\circ`));

  add(2, [
    r`\begin{aligned}\underline S_\Sigma&=\textcolor{#1d4e89}{\underline S_{\rm off}}\\&\quad{}+\textcolor{#087066}{\underline S_{\rm pub}}\end{aligned}`,
    r`\begin{aligned}\underline S_\Sigma&=\textcolor{#1d4e89}{\left(\frac{104.52}{0.90}\angle\cos^{-1}(0.90)\right)}\\&\quad{}+\textcolor{#087066}{\left(\frac{30}{0.85}\angle\cos^{-1}(0.85)\right)}\end{aligned}`
  ], book + "3–4 ו־6 · חיבור עומסים בעלי זוויות שונות",
    step("אילו צרכנים פועלים בשלב הזה?",
      "בסעיף א׳ עדיין אין עמדות טעינה. מחברים את המשרדים ואת הלוח הציבורי בלבד. בתצוגה מלבנית רואים איך כל קבוצה תורמת לשני הרכיבים בקו״א.",
      r`\underline S_{off}\approx104.52+50.62135i`,
      r`\underline S_{pub}\approx30+18.59233i`),
    step("מחברים רכיב לרכיב",
      "מסכמים את ההספקים הפעילים ואת התגובתיים לחוד. כדי לקבל את הגודל במחשבון לוחצים <bdi dir=\"ltr\">SHIFT → 2 → 3 → =</bdi> אחרי חיבור המספרים המרוכבים.",
      r`\underline S_\Sigma\approx134.52+69.21368i`,
      r`\lvert S_\Sigma\rvert\approx151.281735\,\mathrm{kVA}`));

  add(2, [
    r`I=\frac{1000\cdot \textcolor{#1d4e89}{\lvert S_\Sigma\rvert}}{\sqrt3\cdot \textcolor{#087066}{U_L}}`,
    r`I=\frac{1000\cdot \textcolor{#1d4e89}{151.281735}}{\sqrt3\cdot \textcolor{#087066}{400}}`
  ], book + "3 ו־6 · חיבור תלת־מופעי מאוזן",
    step("מבודדים את הזרם",
      "ההספק המדומה הכולל שווה לשורש שלוש כפול מתח הקו כפול זרם הקו. ההספק כבר כולל את הרכיב התגובתי.",
      r`\lvert S_\Sigma\rvert=\sqrt3 U_L I`),
    step("מתאימים יחידות ובוחרים דרגה",
      "מציבים וולט־אמפר ו־400 וולט בין המופעים. 200 אמפר קטן מדי. הדרגה הבאה ברשימה בעמ׳ 3 היא 250 אמפר לכל מופע.",
      r`I=\frac{151281.735}{\sqrt3\cdot400}\approx218.36\,A`));

  add(2, [
    r`\begin{aligned}W&=\textcolor{#1d4e89}{\underline S_{\rm off}\,t_{\rm off}}\\&\quad{}+\textcolor{#087066}{\underline S_{\rm pub}\,t_{\rm pub}}\\&\quad{}+\textcolor{#733b94}{P_{\rm EV}\,t_{\rm EV}}\end{aligned}`,
    r`\begin{aligned}W&=\textcolor{#1d4e89}{\left(\frac{104.52}{0.90}\angle\cos^{-1}(0.90)\right)\cdot15}\\&\quad{}+\textcolor{#087066}{\left(\frac{30}{0.85}\angle\cos^{-1}(0.85)\right)\cdot24}\\&\quad{}+\textcolor{#733b94}{88\cdot7}\end{aligned}`
  ], book + "20 · אנרגיה פעילה ותגובתית ביממה",
    step("מכפילים כל קבוצה בשעות שלה",
      "מניחים שכל קבוצה צורכת את הספק הביקוש בשעות הפעילות. למשרדים 15 שעות, לציבורי 24 ולעמדות 7 שעות בהספק מלא. ארבע עמדות של 22 קילוואט מוסיפות רק רכיב פעיל כי המקדם שלהן אחת.",
      r`W_P=104.52\cdot15+30\cdot24+88\cdot7`,
      r`W_P=2903.8\,\mathrm{kWh}`),
    step("חוזרים על הפעולה ברכיב התגובתי",
      "משתמשים בערכים המלאים מהסעיף הקודם. אפשר לסכם את שתי השורות בהקלדה מרוכבת אחת. החלק הממשי נותן אנרגיה פעילה והמדומה נותן אנרגיה תגובתית.",
      r`W_Q\approx50.62135\cdot15+18.59233\cdot24`,
      r`W_Q\approx1205.53612\,\mathrm{kvarh}`));

  add(2, [
    r`PF_{\rm day}=\cos(\textcolor{#1d4e89}{\varphi_{\rm day}})`,
    r`PF_{\rm day}=\cos(\textcolor{#1d4e89}{22.54618^\circ})`
  ], book + "20 · מקדם הספק ממוצע לפי אנרגיות",
    step("מוצאים את הזווית של היממה",
      "כל קבוצה עבדה מספר שעות שונה. משתמשים ביחס בין שתי האנרגיות המצטברות. זו גם הזווית שמופיעה בהמרת הסכום לצורה קוטבית.",
      r`\tan\varphi_{day}=W_Q/W_P`,
      r`\varphi_{day}\approx\tan^{-1}(1205.53612/2903.8)`),
    step("חוזרים למקדם הספק",
      "מחשבים קוסינוס במעלות. המקדם מפגר כי האנרגיה התגובתית הכוללת השראית.",
      r`PF_{day}\approx\cos22.54618^\circ\approx0.924`));

  add(2, [
    r`Q_C=\frac{\begin{gathered}\textcolor{#1d4e89}{W_Q}\\{}-\textcolor{#087066}{W_P}\tan(\cos^{-1}(\textcolor{#733b94}{PF_{\rm target}}))\end{gathered}}{\textcolor{#994910}{t_C}}`,
    r`Q_C=\frac{\begin{gathered}\textcolor{#1d4e89}{1205.53612}\\{}-\textcolor{#087066}{2903.8}\tan(\cos^{-1}(\textcolor{#733b94}{0.94}))\end{gathered}}{\textcolor{#994910}{24}}`
  ], book + "16 ו־20 · חישוב פיצוי לפי יעד יממתי",
    step("כמה אנרגיה תגובתית צריכה להישאר?",
      "האנרגיה הפעילה נשמרת. ביעד מפגר של 0.94 נשאר רכיב תגובתי חיובי. מוצאים אותו בעזרת טנגנס של זווית היעד.",
      r`W'_Q=W_P\tan(\cos^{-1}0.94)`,
      r`W'_Q\approx1053.94\,\mathrm{kvarh}`),
    step("מוצאים מה הסוללה צריכה לספק",
      "מחסרים מהכמות המקורית את הכמות הרצויה. ההפרש הוא אנרגיה לאורך היממה.",
      r`W_C=W_Q-W'_Q\approx151.60\,\mathrm{kvarh}`),
    step("למה מחלקים ב־24?",
      "מניחים שהסוללה מחוברת בעוצמה קבועה כל היממה. אם משך החיבור שונה, מציבים אותו במכנה. זהו יעד יומי, ובשעות עומס קל יש לבדוק פיצוי יתר.",
      r`Q_C=W_C/t_C\approx151.60/24\approx6.32\,\mathrm{kvar}`));

  add(2, [
    r`PF=\frac{\textcolor{#1d4e89}{W_P}}{\sqrt{\textcolor{#1d4e89}{W_P}^2+\textcolor{#087066}{W'_Q}^2}}`,
    r`PF=\frac{\textcolor{#1d4e89}{2903.8}}{\sqrt{\textcolor{#1d4e89}{2903.8}^2+\textcolor{#087066}{1053.94}^2}}`,
    r`PF\simeq0.94`
  ], book + "20 · בדיקת מקדם ההספק אחרי הקיזוז",
    step("מחסרים את תרומת הסוללה",
      "מכפילים את ההספק המחושב לפני עיגול ב־24 שעות ומחסרים מהאנרגיה התגובתית המקורית. האנרגיה הפעילה נשארת 2903.8 קוט״ש.",
      r`W'_Q=W_Q-24Q_C\approx1053.94\,\mathrm{kvarh}`),
    step("למה מופיע שורש?",
      "הקוסינוס הוא הניצב הפעיל חלקי היתר במשולש. מוצאים את היתר לפי פיתגורס. אפשר גם לחשב את הזווית מטנגנס ולקחת קוסינוס.",
      r`PF=\cos\left(\tan^{-1}\frac{W'_Q}{W_P}\right)`,
      r`=\frac{W_P}{\sqrt{W_P^2+(W'_Q)^2}}\approx0.94`));

  add(2, [
    r`I_b=\frac{\textcolor{#1d4e89}{n}\cdot \textcolor{#087066}{P}}{\sqrt3\cdot \textcolor{#733b94}{U_L}\cdot \textcolor{#994910}{PF}}`,
    r`I_b=\frac{\textcolor{#1d4e89}{4}\cdot \textcolor{#087066}{22000}}{\sqrt3\cdot \textcolor{#733b94}{400}\cdot \textcolor{#994910}{1}}`
  ], book + "6 · זרם ההזנה של לוח הטעינה",
    step("מחשבים את ההספק בו־זמנית",
      "הכבל מזין ארבע עמדות. לצורך בחירתו מניחים שכולן יכולות לפעול יחד במלוא ההספק. שבע שעות הפעילות קובעות אנרגיה יומית בלבד.",
      r`P_\Sigma=4\cdot22000=88000\,W`),
    step("מבודדים זרם מהספק פעיל",
      "בעמדות מקדם ההספק שווה לאחת. ברשימה 125 אמפר נמוך מעט מהדרוש ולכן עוברים ל־160 אמפר.",
      r`P_\Sigma=\sqrt3 U_L I_b PF`,
      r`I_b=\frac{88000}{\sqrt3\cdot400\cdot1}\approx127.02\,A`));

  add(2, [
    r`I_z\ge\frac{\textcolor{#1d4e89}{I_n}}{\textcolor{#087066}{C}}`,
    r`I_z\ge\frac{\textcolor{#1d4e89}{160}}{\textcolor{#087066}{0.84}}`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 6(א) עמ׳ 372–373, שיטה ו׳ עמ׳ 397, טבלה 1 עמ׳ 380 וטבלה 70.4 עמ׳ 386",
    step("מזהים את תנאי ההתקנה",
      "כבל רב־גידי בתעלה על קיר מתאים לשיטה ו׳. בידוד PVC רגיל מתאים ל־70 מעלות. בטבלה 1 מצליבים אוויר ב־45 מעלות עם עמודת 70 ומקבלים 0.84."),
    step("למה מחלקים כשנכנסים לטבלה?",
      "הטבלה מציגה זרם לפני הפחתה. אחרי הכפל במקדם צריך להישאר לפחות זרם המפסק. מחלקים במקדם החיובי ולכן סימן האי־שוויון נשמר.",
      r`I_n\le I'_z=C I_z`,
      r`I_z\ge160/0.84\approx190.48\,A`),
    step("קוראים את השורה המתאימה",
      "בטבלה 70.4 בעמודת נחושת תלת־מופעית מחפשים את הזרם הראשון שמגיע לסף. 168 קטן מדי. ליד 194 אמפר קוראים 120 ממ״ר."));

  add(2, [
    r`I'_z=\textcolor{#1d4e89}{I_z}\cdot \textcolor{#087066}{C}`,
    r`I'_z=\textcolor{#1d4e89}{194}\cdot \textcolor{#087066}{0.84}`,
    r`I'_z=162.96\ \mathrm A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 6(א)(3) עמ׳ 372, טבלה 1 עמ׳ 380 וטבלה 70.4 עמ׳ 386",
    step("חוזרים מתנאי הטבלה לתנאי האתר",
      "עכשיו החתך ידוע ולכן כופלים את זרם הטבלה במקדם הטמפרטורה. עבור 120 ממ״ר נחושת תלת־מופעי קוראים 194 אמפר.",
      r`I'_z=194\cdot0.84=162.96\,A`),
    step("בודקים גם את השורה הקודמת",
      "בחתך 95 ממ״ר מופיעים 168 אמפר לפני ההפחתה. אחרי התיקון מתקבל ערך נמוך מכוונון של 160 אמפר.",
      r`168\cdot0.84=141.12\,A`));

  add(2, [
    r`\textcolor{#1d4e89}{I_b}\le \textcolor{#087066}{I_n}\le \textcolor{#733b94}{I'_z}`,
    r`\textcolor{#1d4e89}{127.02}\le \textcolor{#087066}{160}\le \textcolor{#733b94}{162.96}`
  ], rules,
    step("מה אומר כל צד של התנאי?",
      "המפסק צריך לאפשר את זרם העבודה. הזרם שלפיו מכוונת ההגנה צריך להיות לכל היותר הזרם שמותר לכבל לשאת בתנאי ההתקנה.<svg role=\"img\" aria-label=\"שני החתכים נושאים זרם עבודה של 127 אמפר. רק הגבול של 120 ממ״ר מעל כוונון המפסק של 160 אמפר\" viewBox=\"0 0 300 133\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 103H279M90 32V105M222 32V105\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20 84H234\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20 51H147\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"147\" cy=\"51\" r=\"4\" fill=\"#19334f\"/><circle cx=\"234\" cy=\"84\" r=\"4\" fill=\"#19334f\"/><text x=\"90\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">127.02 A</text><text x=\"222\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">160 A</text><text x=\"54\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">95 mm²</text><text x=\"154\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">141.12</text><text x=\"52\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">120 mm²</text><text x=\"263\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">162.96</text><text x=\"151\" y=\"125\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">I (A)</text></svg>",
      r`I_b\le I_n,\qquad I_n\le I'_z`),
    step("בודקים את שני החתכים",
      "בשניהם זרם העבודה נמוך מהגבול. רק ב־120 ממ״ר גם הכוונון של 160 אמפר נמצא בתחום. המספרים באמפר.",
      r`120\,mm^2:\quad127.02\le160\le162.96`,
      r`95\,mm^2:\quad160>141.12`));

  add(2, [
    r`1.3\cdot \textcolor{#1d4e89}{I_n}\le1.45\cdot \textcolor{#087066}{I'_z}`,
    r`1.3\cdot \textcolor{#1d4e89}{160}\le1.45\cdot \textcolor{#087066}{162.96}`,
    r`208\le236.29\ \mathrm A`
  ], rules,
    step("למה מופיעים שני מקדמים שונים?",
      "התקנה משווה את זרם הבדיקה הגבוה של המבטח לגבול התלוי בכבל. בעמ׳ 373 משתמשים לדוגמה בשורת מפסק אוטומטי הניתן לכוונון. בהנחה זו מקדם המפסק הוא 1.3.",
      r`I_2=1.3I_n=1.3\cdot160=208\,A`),
    step("בודקים את צד הכבל",
      "כאן משתמשים במקדם 1.45 ובזרם המתוקן. התנאי מתקיים. בבחירת דגם יש להתאים את שורת המבטח לסוגו.",
      r`I_2\le1.45I'_z`,
      r`208\le1.45\cdot162.96\approx236.29\,A`));

  add(2, [
    r`127.02\le130\le141.12`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 6(א) עמ׳ 372–373, טבלה 70.4 עמ׳ 386 · חלופת כוונון בלבד",
    step("מה משתנה בדוגמה?",
      "רק אם המפסק מאפשר כוונון מתאים בוחנים לדוגמה 130 אמפר. הזרם בעמדות וטמפרטורת הסביבה נשארים זהים.",
      r`I_b\approx127.02\,A`),
    step("משווים לשתי שורות בטבלה",
      "70 ממ״ר קטן אפילו לזרם העבודה. 95 ממ״ר מתאים לתנאי הראשון בכוונון החלופי. בתשובה הראשית הכוונון הוא 160 אמפר.",
      r`140\cdot0.84=117.60\,A`,
      r`127.02\le130\le168\cdot0.84=141.12`));

  add(2, [
    r`1.3\cdot130\le1.45\cdot141.12`
  ], rules,
    step("מחשבים שימוט לפי הכוונון החלופי",
      "מניחים מפסק אוטומטי שניתן לכוון ל־130 אמפר. לפי השורה המתאימה בטבלת השימוט כופלים את הכוונון ב־1.3.",
      r`I_2=1.3\cdot130=169\,A`),
    step("משווים לגבול של 95 ממ״ר",
      "כופלים את הזרם המתוקן של הכבל ב־1.45. גם התנאי השני מתקיים בדוגמה זו.",
      r`1.45\cdot141.12=204.624\,A`,
      r`169\le204.624`));

  add(3, [
    r`S_G=\frac{\textcolor{#1d4e89}{P_G}}{\textcolor{#087066}{\cos\varphi}}`,
    r`S_G=\frac{\textcolor{#1d4e89}{80}}{\textcolor{#087066}{0.8}}`,
    r`S_G=100\ \mathrm{MVA}`
  ], book + "6 · הספק נקוב של גנרטור אחד",
    step("מזהים את סוג ההספק",
      "באיור 3 נתונים 80 מגה־ואט לכל גנרטור. זהו ההספק הפעיל. מקדם ההספק הוא היחס בין הפעיל למדומה.",
      r`\cos\varphi=P_n/S_n`),
    step("מבודדים את המדומה",
      "כופלים בהספק המדומה ומחלקים במקדם. כל גנרטור נמצא במסלול אחר לקצר, ולכן מחשבים תחילה כל אחד לחוד.",
      r`S_G=P_n/\cos\varphi=80/0.8=100\,\mathrm{MVA}`));

  add(3, [
    r`I_n=\frac{S_n}{\sqrt3 U_L}`
  ], book + "3 ו־6 · זרם נקוב במערכת מאוזנת",
    step("מתחילים ממופע אחד",
      "כופלים את הספק המופע השקול בשלושה ומציבים מתח מופע שווה למתח הקו חלקי שורש שלוש.",
      r`S_n=3\frac{U_L}{\sqrt3}I_n=\sqrt3 U_L I_n`),
    step("מחלקים במה שכופל את הזרם",
      "בוחרים את ההספק הנקוב של הרכיב ואת מתח הקו בצד שבו מחשבים. מגה־וולט־אמפר חלקי קילו־וולט נותן קילו־אמפר.",
      r`I_n=S_n/(\sqrt3 U_L)`));

  add(3, [
    r`I_{n,G}=\frac{100}{\sqrt3\cdot15}`,
    r`I_{n,G}\approx3.84900\,\mathrm{kA}`
  ], book + "6 ו־12 · זרם נקוב של כל גנרטור",
    step("קוראים את נתוני הגנרטור",
      "אחרי חלוקה במקדם ההספק קיבלנו 100 מגה־וולט־אמפר. הגנרטור מחובר לפסים של 15 ק״ו.",
      r`I_{n,G}=\frac{80/0.8}{\sqrt3\cdot15}`),
    step("למה משתמשים דווקא בזרם הזה?",
      "אחוז מתח הקצר מתייחס למפל המתח בעכבה בזרם נקוב. שני הגנרטורים זהים ולכן אותו זרם נקוב משמש לשניהם.",
      r`I_{n,G}\approx3.84900\,kA`));

  add(3, [
    r`I_{n,T}=\frac{160}{\sqrt3\cdot15}`,
    r`I_{n,T}\approx6.15840\,\mathrm{kA}`
  ], book + "6 ו־12 · זרם נקוב של כל שנאי בצד הנמוך",
    step("לכל רכיב בוחרים את ההספק שלו",
      "לשני השנאים נתון ישירות הספק מדומה של 160 מגה־וולט־אמפר. מחשבים בצד 15 ק״ו כדי לחבר בהמשך את ההיגבים באותו צד.",
      r`I_{n,T}=\frac{160}{\sqrt3\cdot15}\approx6.15840\,kA`),
    step("מדוע מתקבל אותו זרם בשנאים שונים?",
      "ההספק והמתח הנקובים זהים. ההבדל באחוז מתח הקצר ישפיע על ההיגב שנחשב בעזרת הזרם הזה."));

  add(3, [
    r`U_{ph}=\frac{15}{\sqrt3}\approx8.66025\,\mathrm{kV}`
  ], book + "3 ו־11 · מתח מופע במעגל השקול לקצר מאוזן",
    step("מזהים את מתח הקו",
      "15 ק״ו באיור הוא המתח בין שני קווים. בחישוב קצר תלת־מופעי מאוזן אפשר להסתפק במעגל שקול של מופע אחד בכוכב.",
      r`U_L=\sqrt3 U_{ph}`),
    step("מבודדים מתח מופע",
      "מחלקים בשורש שלוש. זהו מתח המעגל השקול גם כשאחד מצדי השנאי מחובר במשולש.",
      r`U_{ph}=15/\sqrt3\approx8.66025\,kV`));

  add(3, [
    r`X=\frac{(u_k\%/100)\,U_{ph}}{I_n}`
  ], book + "12 · משמעות אחוז מתח הקצר וחוק אוהם",
    step("הופכים אחוז למתח ממשי",
      "לדוגמה, שמונה אחוזים פירושם שבזרם נקוב נופלים על עכבת הרכיב שמונה חלקי מאה ממתח המופע הנקוב.",
      r`U_{k,ph}=\frac{u_k\%}{100}U_{ph}`),
    step("מחלקים בזרם הנקוב",
      "לפי חוק אוהם, עכבה שווה למתח שעליה חלקי הזרם דרכה. בשאלה מזניחים התנגדות, ולכן משתמשים בגודל העכבה כהיגב השראי.",
      r`X\approx\lvert Z\rvert=U_{k,ph}/I_n`));

  add(3, [
    r`X_{G}\approx\frac{8\cdot8.66025}{100\cdot3.84900}`,
    r`X_{G}\approx 0.18\,\Omega`
  ], book + "12 · חוק אוהם לגנרטור, איור 3",
    step("מוצאים את המתח שעל ההיגב",
      "לכל גנרטור נתון מתח קצר של שמונה אחוזים. כופלים במתח המופע בצד 15 ק״ו.",
      r`U_{k,G}=\frac{8\cdot15}{100\cdot\sqrt3}\approx0.69282\,kV`),
    step("מחלקים בזרם הגנרטור",
      "קילו־וולט חלקי קילו־אמפר נותן אוהם. מציבים את הזרם המלא שנשמר במחשבון.",
      r`X_G\approx0.69282/3.84900\approx0.18\,\Omega`));

  add(3, [
    r`X_{T1}\approx\frac{8\cdot8.66025}{100\cdot6.15840}`,
    r`X_{T1}\approx 0.1125\,\Omega`
  ], book + "12 · חוק אוהם לשנאי הראשון",
    step("למה התוצאה שונה מהגנרטור?",
      "גם כאן נתונים שמונה אחוזים באותו מתח. המפל זהה, אבל לשנאי הספק נקוב גדול יותר ולכן גם זרם נקוב גדול יותר.",
      r`U_{k,T1}=\frac{8\cdot15}{100\cdot\sqrt3}\approx0.69282\,kV`),
    step("מחלקים בזרם של השנאי",
      "אותו מתח חלקי זרם גדול יותר נותן היגב קטן יותר.",
      r`X_{T1}\approx0.69282/6.15840\approx0.1125\,\Omega`));

  add(3, [
    r`X_{T2}\approx\frac{8.5\cdot8.66025}{100\cdot6.15840}`,
    r`X_{T2}\approx 0.11953125\,\Omega`
  ], book + "12 · חוק אוהם לשנאי השני",
    step("מחליפים את אחוז מתח הקצר",
      "לשנאי העליון באיור נתונים 8.5 אחוזים. הזרם הנקוב נשאר כמו בשנאי הראשון כי הדירוג זהה.",
      r`U_{k,T2}=\frac{8.5\cdot15}{100\cdot\sqrt3}\approx0.73612\,kV`),
    step("מחלקים בזרם הנקוב",
      "בחישוב שומרים את הערכים המלאים של מתח המופע והזרם. בהצבה הם מוצגים בעיגול.",
      r`X_{T2}=\frac{U_{k,T2}}{I_{n,T}}`,
      r`X_{T2}\approx\frac{0.73612}{6.15840}`,
      r`X_{T2}=0.11953125\,\Omega`));

  add(3, [
    r`X=\frac{u_k\%}{100}\cdot\frac{U_L/\sqrt3}{S_n/(\sqrt3 U_L)}`
  ], book + "6 ו־12 · פיתוח נוסחת ההיגב מעמ׳ 12",
    step("מתחילים בחוק אוהם",
      "מפל המתח הוא אחוז ממתח מופע. מחלקים בזרם הנקוב ומציבים במקומו את הביטוי מההספק המדומה.",
      r`X=\frac{u_k\%}{100}\frac{U_L/\sqrt3}{I_n}`,
      r`I_n=\frac{S_n}{\sqrt3 U_L}`),
    step("למה מופיע מתח בריבוע?",
      "חילוק בשבר הופך לכפל בהופכי. שני גורמי שורש שלוש מצטמצמים. נשאר מתח קו כפול מתח קו.",
      r`\frac{U_L}{\sqrt3}\cdot\frac{\sqrt3 U_L}{S_n}=\frac{U_L^2}{S_n}`));

  add(3, [
    r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,
    r`X_{G}=\frac{\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{15}^2}{100\cdot\textcolor{#733b94}{100}}`,
    r`X_{G}=0.18\ \Omega`
  ], book + "12 · היגב של גנרטור אחד בצד של 15 ק״ו",
    step("מה מציבים בנוסחת הגנרטור?",
      "באיור מתח הקצר הוא 8%. בהזנחת ההתנגדות כל האחוז שייך להיגב. מציבים 8 במונה ו־100 במכנה.",
      r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`),
    step("למה יש פעמיים 100 במכנה?",
      "הגורם הראשון שייך לאחוזים. השני הוא ההספק המדומה של גנרטור אחד במגה־וולט־אמפר. המתח בקילו־וולט והתוצאה באוהם.",
      r`S_G=\frac{\textcolor{#1d4e89}{80}}{\textcolor{#087066}{0.8}}`,
      r`S_G=100\ \mathrm{MVA}`,
      r`X_{G}=\frac{\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{15}^2}{100\cdot\textcolor{#733b94}{100}}`,
      r`X_{G}=0.18\ \Omega`));

  add(3, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`
  ], book + "12 · גודל עכבת שנאי אחד",
    step("מחפשים את השורה עם מתח הקצר הכולל",
      "מציבים את מתח הקצר באחוזים, את מתח הקו בצד החישוב ואת ההספק הנקוב של אותו שנאי.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("איך עוברים מעכבה להיגב?",
      "בנוסחה הזאת מדובר בגודל העכבה. בשאלה מזניחים את ההתנגדות, ולכן ההיגב שווה לגודל הזה.",
      r`X_{TR}=Z_{TR}`));

  add(3, [
    r`X_{T1}=\frac{\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{15}^2}{100\cdot\textcolor{#733b94}{160}}`,
    r`X_{T1}=0.1125\ \Omega`
  ], book + "12 · היגב השנאי T1 בצד של 15 ק״ו",
    step("קוראים את הנתונים ליד השנאי",
      "לשנאי T1 מתח קצר של 8% והספק של 160 מגה־וולט־אמפר. מציבים את מתח הקו בצד של A.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מציבים את האחוז פעם אחת",
      "במונה מציבים 8. במכנה משאירים 100 וכופלים אותו בהספק הנקוב של השנאי. בהזנחת ההתנגדות גודל העכבה שווה להיגב.",
      r`X_{T1}=\frac{\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{15}^2}{100\cdot\textcolor{#733b94}{160}}`,
      r`X_{T1}=0.1125\ \Omega`));

  add(3, [
    r`X_{T2}=\frac{\textcolor{#1d4e89}{8.5}\cdot\textcolor{#087066}{15}^2}{100\cdot\textcolor{#733b94}{160}}`,
    r`X_{T2}=0.11953125\ \Omega`
  ], book + "12 · היגב השנאי T2 בצד של 15 ק״ו",
    step("קוראים את הנתונים ליד השנאי",
      "לשנאי T2 מתח קצר של 8.5% והספק של 160 מגה־וולט־אמפר. מציבים את מתח הקו בצד של A.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מציבים את האחוז פעם אחת",
      "במונה מציבים 8.5. במכנה משאירים 100 וכופלים אותו בהספק הנקוב של השנאי. בהזנחת ההתנגדות גודל העכבה שווה להיגב.",
      r`X_{T2}=\frac{\textcolor{#1d4e89}{8.5}\cdot\textcolor{#087066}{15}^2}{100\cdot\textcolor{#733b94}{160}}`,
      r`X_{T2}=0.11953125\ \Omega`));

  add(3, [
    r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`
  ], book + "11 · זרם קצר תמידי, שורת זרם קצר מקסימלי",
    step("איזה מתח מציבים?",
      "לפי שיטת הקורס מחשבים את הזרם המרבי. מקדם המתח מגדיל את מתח הקו בעשרה אחוזים. החלוקה בשורש שלוש נותנת את מתח המופע לחישוב הקצר.",
      r`U_{ph,\max}=\frac{1.1\cdot U_n}{\sqrt3}`),
    step("מה מציבים במכנה?",
      "בכל מסלול מציבים את גודל העכבה שלו באותו צד של השנאים. בהזנחת ההתנגדויות זהו סכום ההיגבים. המקדם כבר כלול במתח של כל מסלול.",
      r`I_{kmax}=\frac{U_{ph,\max}}{Z_k}`));

  add(3, [
    r`I_{2A}=\frac{1.1\cdot15}{\sqrt3\cdot0.18}`,
    r`I_{2A}\approx52.923775\,\mathrm{kA}`,
    r`X_1=X_{G1}+X_{T1}+X_{T2}`,
    r`X_1=0.18\,{+}\,0.1125\,{+}\,0.11953125`,
    r`X_1=0.41203125\,\Omega`,
    r`I_{1A}=\frac{1.1\cdot15}{\sqrt3\cdot0.41203125}`,
    r`I_{1A}\approx23.120284\,\mathrm{kA}`,
    r`I_{A,\max}=I_{2A}+I_{1A}`,
    r`I_{A,\max}\approx52.923775+23.120284`,
    r`I_{A,\max}\approx76.04406\,\mathrm{kA}`,
    r`\begin{aligned}I_{A,\max}&=\textcolor{#1d4e89}{\frac{1.1\cdot U_A}{\sqrt3(X_{G1}+X_{T1}+X_{T2})}}\\[4pt]&+\textcolor{#087066}{\frac{1.1\cdot U_A}{\sqrt3 X_{G2}}}\end{aligned}`,
    r`\begin{aligned}I_{A,\max}&=\textcolor{#1d4e89}{\frac{1.1\cdot 15}{\sqrt3\cdot0.41203125}}\\[4pt]&+\textcolor{#087066}{\frac{1.1\cdot 15}{\sqrt3\cdot0.18}}\end{aligned}`
  ], book + "11–13 · תרומות לקצר בנקודה A, מקשר פתוח באיור 3",
    step("עוקבים מכל גנרטור עד לקצר",
      "הגנרטור העליון מחובר ישירות לפס התקול. מהגנרטור התחתון צריך לעבור בשני השנאים דרך הצד הגבוה. כל ההיגבים כבר מיוחסים ל־15 ק״ו.<svg role=\"img\" aria-label=\"המקשר פתוח. מהגנרטור השני מגיעים ישירות לקצר בנקודה A. מהראשון עוברים בשני השנאים\" viewBox=\"0 0 300 132\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M32 32H263V96\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 96H263\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M112 81v30h20V81ZM191 81v30h20V81Z\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"#19334f\"/><circle cx=\"32\" cy=\"96\" r=\"4\" fill=\"#19334f\"/><circle cx=\"263\" cy=\"32\" r=\"4\" fill=\"#19334f\"/><text x=\"31\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G₂</text><text x=\"31\" y=\"84\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G₁</text><text x=\"263\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"122\" y=\"72\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">T₁</text><text x=\"201\" y=\"72\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">T₂</text><text x=\"161\" y=\"125\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">400 kV</text><text x=\"145\" y=\"20\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">15 kV</text></svg>"),
    step("מפעילים חוק אוהם בכל מסלול",
      "מחברים בטור רק את ההיגבים שעל אותו מסלול. בשני המסלולים מציבים במונה את מתח הקו של צד A כפול 1.1. קילו־וולט חלקי אוהם נותן קילו־אמפר.",
      r`X_1=0.18\,{+}\,0.1125\,{+}\,0.11953125`,
      r`I_{1A}=\frac{1.1\cdot15}{\sqrt3\cdot0.41203125}\approx23.12\,kA`,
      r`I_{2A}=\frac{1.1\cdot15}{\sqrt3\cdot0.18}\approx52.92\,kA`),
    step("למה אפשר לחבר גדלים?",
      "מניחים מקורות מסונכרנים, שנאים בעלי אותה קבוצת חיבורים ומסלולים השראיים ללא התנגדות. לכן התרומות באותה זווית. מסכמים לפני עיגול.",
      r`I_{A,\max}\approx76.04406\,kA`));

  add(3, [
    r`X_B=X_A\left(\frac{400}{15}\right)^2`
  ], book + "13 · שיקוף עכבה לצד 400 ק״ו",
    step("מה קורה למתח ולזרם?",
      "במעבר לצד הגבוה המתח גדל פי יחס המתחים. בשנאי אידיאלי ההספק נשמר, ולכן הזרם קטן באותו יחס.",
      r`a=400/15,\quad U_B=aU_A,\quad I'_A=I_A/a`),
    step("מחלקים מתח בזרם",
      "גורם אחד מגיע מהמתח והשני מחלוקת הזרם. לכן כופלים בריבוע היחס. כל ההיגבים חייבים להיות מיוחסים לאותו צד לפני חיבורם.",
      r`X_B=\frac{aU_A}{I_A/a}=a^2 X_A`));

  add(3, [
    r`X_{G,B}=0.18\left(\frac{400}{15}\right)^2=128\,\Omega`,
    r`X_{G,B}=\frac{\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{400}^2}{100\cdot\textcolor{#733b94}{100}}`,
    r`X_{G,B}=128\ \Omega`
  ], book + "12–13 · היגב הגנרטור כפי שנראה מצד 400 ק״ו",
    step("משקפים את ההיגב שמצאנו",
      "המתח גדל והזרם קטן באותו יחס. בחוק אוהם היחס מופיע בריבוע. הגנרטור עצמו מחובר ל־15 ק״ו.",
      r`X_{G,B}=0.18(400/15)^2=128\,\Omega`),
    step("בודקים ישירות לפי ההספק",
      "אפשר להתחיל ממתח הצד הגבוה ומאותו דירוג של 100 מגה־וולט־אמפר. ההצבה כבר כוללת את השיקוף ולכן מסיימים כאן.",
      r`\frac{8\cdot400^2}{100\cdot100}=128\,\Omega`));

  add(3, [
    r`X_{T1,B}=0.1125\left(\frac{400}{15}\right)^2=80\,\Omega`,
    r`X_{T1,B}=\frac{\textcolor{#1d4e89}{8}\cdot\textcolor{#087066}{400}^2}{100\cdot\textcolor{#733b94}{160}}`,
    r`X_{T1,B}=80\ \Omega`
  ], book + "12–13 · היגב השנאי הראשון מצד 400 ק״ו",
    step("מעבירים לצד שבו נמצא הקצר",
      "כופלים את ההיגב מצד 15 ק״ו בריבוע יחס המתחים, משום שהמתח והזרם משתנים ביחסים הפוכים.",
      r`X_{T1,B}=0.1125(400/15)^2=80\,\Omega`),
    step("בודקים בעזרת אחוז מתח הקצר",
      "עכבת הבסיס בצד הגבוה היא מתח הקו בריבוע חלקי הספק השנאי. לוקחים ממנה שמונה אחוזים.",
      r`Z_b=400^2/160=1000\,\Omega`,
      r`X_{T1,B}=\frac{8\cdot400^2}{100\cdot160}=80\,\Omega`));

  add(3, [
    r`X_{T2,B}=0.11953125\left(\frac{400}{15}\right)^2=85\,\Omega`,
    r`X_{T2,B}=\frac{\textcolor{#1d4e89}{8.5}\cdot\textcolor{#087066}{400}^2}{100\cdot\textcolor{#733b94}{160}}`,
    r`X_{T2,B}=85\ \Omega`
  ], book + "12–13 · היגב השנאי השני מצד 400 ק״ו",
    step("משקפים באותו יחס",
      "גם השנאי השני מחבר בין אותן רמות מתח. כופלים בריבוע היחס כמו בשנאי הראשון.",
      r`X_{T2,B}=0.11953125(400/15)^2`,
      r`=85\,\Omega`),
    step("בודקים בעזרת אחוז מתח הקצר",
      "הבסיס נשאר אלף אוהם כי לשנאים אותו דירוג. הפעם לוקחים 8.5 אחוזים.",
      r`\frac{8.5\cdot400^2}{100\cdot160}=85\,\Omega`));

  add(3, [
    r`\begin{aligned}I_{B,\max}&=\textcolor{#1d4e89}{\frac{1.1\cdot U_B}{\sqrt3(X_{G1}+X_{T1})}}\\[4pt]&+\textcolor{#087066}{\frac{1.1\cdot U_B}{\sqrt3(X_{G2}+X_{T2})}}\end{aligned}`,
    r`\begin{aligned}I_{B,\max}&=\textcolor{#1d4e89}{\frac{1.1\cdot 400}{\sqrt3(128+80)}}\\[4pt]&+\textcolor{#087066}{\frac{1.1\cdot 400}{\sqrt3(128+85)}}\end{aligned}`
  ], book + "11–13 · תרומות לקצר בנקודה B, איור 3",
    step("סופרים את השנאים עד מקום הקצר",
      "כעת הקצר בצד 400 ק״ו והמקשר עדיין פתוח. כל גנרטור מגיע לנקודה דרך השנאי שלו בלבד. בכל דרך מחברים את שני ההיגבים בטור.<svg role=\"img\" aria-label=\"המקשר פתוח. כל גנרטור מזין את נקודה B דרך שנאי אחד משלו\" viewBox=\"0 0 300 126\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M29 36H259V66\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M29 96H259V66\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M127 26v20h22V26ZM127 86v20h22V86Z\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"29\" cy=\"36\" r=\"4\" fill=\"#19334f\"/><circle cx=\"29\" cy=\"96\" r=\"4\" fill=\"#19334f\"/><circle cx=\"259\" cy=\"66\" r=\"4\" fill=\"#19334f\"/><text x=\"29\" y=\"25\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G₂</text><text x=\"29\" y=\"84\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G₁</text><text x=\"276\" y=\"70\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"138\" y=\"19\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">T₂</text><text x=\"138\" y=\"79\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">T₁</text><text x=\"211\" y=\"71\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">400 kV</text></svg>",
      r`X_1=128+80=208\,\Omega`,
      r`X_2=128+85=213\,\Omega`),
    step("מחשבים שני זרמים ומחברים",
      "בשני השברים מציבים את המתח השלוב בצד הגבוה כפול 1.1. המסלול בעל ההיגב הקטן יותר תורם מעט יותר זרם.",
      r`I_{1B}=\frac{1.1\cdot400}{\sqrt3\cdot208}\approx1.221318\,kA`,
      r`I_{2B}=\frac{1.1\cdot400}{\sqrt3\cdot213}\approx1.192648\,kA`,
      r`I_{B,\max}\approx2.413966\,kA`));

  add(3, [
    r`I_{1B}=\frac{1.1\cdot400}{\sqrt3(128+80)}`,
    r`I_{2B}=\frac{1.1\cdot400}{\sqrt3(128+85)}`,
    r`I_{B,\max}\approx1.221318+1.192648`
  ], book + "11–13 · זרם קצר מרבי בנקודה B",
    step("למה המונה זהה?",
      "שני הגנרטורים מזינים את אותו פס. כל ההיגבים כבר משוקפים לצד 400 ק״ו. בשיטת הקורס מתח המופע לחישוב הזרם המרבי הוא המתח השלוב כפול 1.1 חלקי שורש שלוש.",
      r`U_{ph,\max}=\frac{1.1\cdot400}{\sqrt3}\,\mathrm{kV}`),
    step("מחברים את התרומות",
      "שתי התרומות באותה זווית ושתיהן כבר כוללות את מקדם המתח. לכן מחברים אותן ישירות.",
      r`I_{B,\max}=I_{1B}+I_{2B}`,
      r`I_{B,\max}\approx2.413966\,kA`));

  add(3, [
    r`i_{\rm peak}=\sqrt2\cdot \textcolor{#1d4e89}{K_{\rm sh}}\cdot \textcolor{#087066}{I_{A,\max}}`,
    r`i_{\rm peak}=\sqrt2\cdot \textcolor{#1d4e89}{2}\cdot \textcolor{#087066}{76.04406}`
  ], book + "13–14 · זרם הלם לבדיקת העמידות הדינמית של הפס",
    step("חוזרים לנקודה הנכונה",
      "הפס העליון נמצא בצד 15 ק״ו ליד A. הזרם המרבי שמצאנו שם הוא ערך יעיל שכבר כולל את מקדם המתח. לשיא של סינוס כופלים בשורש שתיים.",
      r`i_{ac,peak}=\sqrt2 I_{A,\max}`),
    step("למה כופלים גם בשתיים?",
      "בתחילת קצר יכול להתווסף רכיב חולף. במודל ללא התנגדות לוקחים את הגבול העליון של מקדם ההלם, שתיים. משווים את התוצאה לדירוג השיא של הפס.",
      r`i_{peak}=\sqrt2\cdot2\cdot76.04406`,
      r`\approx215.1\,kA`));

  add(3, [
    r`S_1=\frac{S_T}{\dfrac{S_{1n}}{U_{K1\%}}+\dfrac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,
    r`S_1=\frac{S_T}{\dfrac{160}{8}+\dfrac{160}{8.5}}\cdot\frac{160}{8}`,
    r`S_1\approx0.5151515\ldots\, S_T`,
    r`p_1=\frac{S_1}{S_T}\cdot100`,
    r`p_1\simeq51.52\%`
  ], book + "21 · שנאים במקביל בעלי מתחי קצר שונים",
    step("מזהים את השנאי המבוקש",
      "מחשבים את החלק של T1. מחוץ לשבר הגדול כופלים בהספק הנקוב של T1 חלקי מתח הקצר שלו באחוזים.",
      r`S_1=\frac{S_T}{\dfrac{S_{1n}}{U_{K1\%}}+\dfrac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`),
    step("משאירים את העומס הכולל באותיות",
      "העומס הכולל אינו נתון. כשמחלקים בו את ההספק של T1 נשאר החלק היחסי של השנאי. כופלים ב־100 לקבלת אחוזים.",
      r`S_1=\frac{S_T}{\dfrac{160}{8}+\dfrac{160}{8.5}}\cdot\frac{160}{8}`,
      r`S_1\approx0.5151515\ldots\, S_T`,
      r`p_1=\frac{S_1}{S_T}\cdot100`,
      r`p_1\simeq51.52\%`));

  add(3, [
    r`p_2=100\%-p_1`,
    r`p_2\approx100\%-51.52\%`,
    r`p_2\simeq48.48\%`
  ], book + "21 · יתרת העומס לשנאי השני",
    step("שני השנאים נושאים יחד את כל העומס",
      "אחרי שמוצאים את חלקו של T1 לפי נוסחת החלוקה בעמ׳ 21, מחסרים אותו ממאה אחוזים.",
      r`p_2=100\%-p_1`,
      r`p_2\approx100\%-51.52\%`,
      r`p_2\simeq48.48\%`),
    step("בודקים את הסכום",
      "לשנאי הראשון מתח קצר קטן יותר באותו הספק נקוב, ולכן חלקו עולה מעט על חצי.",
      r`51.52\%+48.48\%=100\%`));

  add(4, [
    r`U_{ph}=\frac{\textcolor{#1d4e89}{U_L}}{\sqrt3}`,
    r`U_{ph}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3}`,
    r`U_{ph}\simeq230.94011\ \mathrm V`
  ], book + "3 · מתח מופע בכוכב עם אפס מחובר",
    step("מה מודדים בין שני קווים?",
      "מתח הקו הוא הפרש של שני מתחי מופע שווים בגודלם בזווית של 120 מעלות ביניהם. לפי משפט הקוסינוסים ריבוע ההפרש שווה לשלוש פעמים ריבוע מתח המופע.",
      r`U_L^2=2U_{ph}^2(1-\cos120^\circ)`,
      r`U_L=\sqrt3 U_{ph}`),
    step("מחלקים בשורש שלוש",
      "במצב התקין כל עומס מחובר בין מופע לאפס. שלושת מתחי הענפים שווים בגודל גם כשהעכבות שונות.",
      r`U_{ph}=400/\sqrt3\approx230.94011\,V`));

  add(4, [
    r`I_k=U_k/Z_k`
  ], book + "3 · חוק אוהם לעומסים בכוכב",
    step("בוחרים בכל פעם שורה אחת בטבלת העכבות",
      "האינדקס מסמן את מספר המופע. כל עוד האפס מחובר, ידוע גם גודל המתח על העומס וגם כיוון המתח ביחס למופע הראשון.",
      r`U_k=Z_k I_k`),
    step("מבודדים את הזרם",
      "מחלקים בעכבה של אותו ענף עם הסימן המקורי. במחשבון מקיפים את כל העכבה בסוגריים. את הצמוד נצטרך רק לחישוב ההספק.",
      r`I_k=U_k/Z_k`));

  add(4, [
    r`I_1=\frac{230.94011\mathopen{\angle}\underline{\quad 0^\circ\,}}{\textcolor{#087066}{8+5i}}`,
    r`I_1\approx 24.47960\mathopen{\angle}\underline{\quad -32.00538^\circ\,}\,\mathrm A`
  ], book + "3 · זרם במופע הראשון",
    step("בוחרים זווית ייחוס",
      "למתח הראשון נותנים זווית אפס. לעכבה חלק השראי חיובי. אפשר להכניס אותה ישירות בצורה מלבנית למחשבון.",
      r`Z_1=8+5i\approx9.434\angle32.005^\circ`),
    step("בחילוק מחסרים זוויות",
      "מחלקים את הגדלים ומחסרים מזווית המתח את זווית העכבה. לכן הזרם מפגר אחרי המתח.",
      r`\lvert I_1\rvert\approx230.94/9.434\approx24.48\,A`,
      r`\angle I_1\approx0^\circ-32.005^\circ`));

  add(4, [
    r`I_2=\frac{230.94011\mathopen{\angle}\underline{\quad -120^\circ\,}}{\textcolor{#733b94}{15+10i}}`,
    r`I_2\approx 12.81025\mathopen{\angle}\underline{\quad -153.69007^\circ\,}\,\mathrm A`
  ], book + "3 · זרם במופע השני",
    step("מפרידים בין שתי זוויות",
      "בסדר מופעים רגיל המתח השני מפגר ב־120 מעלות אחרי הראשון. לעכבה יש זווית משלה הנקבעת לפי שני הרכיבים שבטבלה.",
      r`Z_2=15+10i\approx18.028\angle33.690^\circ`),
    step("מחלקים מתח בעכבה",
      "מחסרים עוד כ־33.69 מעלות מזווית המתח השני. שומרים את הזווית השלילית לצורך חיבור הזרמים.",
      r`\lvert I_2\rvert\approx230.94/18.028\approx12.81\,A`,
      r`\angle I_2\approx-120^\circ-33.690^\circ`));

  add(4, [
    r`I_3=\frac{230.94011\mathopen{\angle}\underline{\quad 120^\circ\,}}{\textcolor{#994910}{14-3i}}`,
    r`I_3\approx 16.12956\mathopen{\angle}\underline{\quad 132.09476^\circ\,}\,\mathrm A`
  ], book + "3 · זרם במופע הקיבולי",
    step("מאיפה פלוס 120 מעלות?",
      "המופע השלישי נמצא עוד 120 מעלות אחרי השני. מינוס 240 מעלות ופלוס 120 מעלות מייצגים אותו כיוון. לעכבה זווית שלילית בגלל ההיגב הקיבולי.",
      r`Z_3=14-3i\approx14.318\angle-12.095^\circ`),
    step("מחסרים זווית שלילית",
      "הזרם מקדים את המתח שלו, כמצופה מעומס קיבולי.",
      r`\angle I_3\approx120^\circ-(-12.095^\circ)`,
      r`I_3\approx16.12956\angle132.09476^\circ\,A`));

  add(4, [
    r`\underline S_k=\frac{U_k I_k^*}{1000}`
  ], book + "3–4 · הספק מרוכב של ענף",
    step("למה מצמידים את הזרם?",
      "זווית ההספק היא זווית המתח פחות זווית הזרם. בכפל זוויות מתחברות. הצמוד הופך את סימן הזווית של הזרם וכך מתקבל ההפרש הרצוי.",
      r`I=\lvert I\rvert\angle\beta,\quad I^*=\lvert I\rvert\angle(-\beta)`,
      r`\angle(UI^*)=\angle U-\beta`),
    step("מתאימים יחידות",
      "מתח בוולט כפול זרם באמפר נותן וולט־אמפר. מחלקים באלף לקבלת קו״א. מחשבים כל ענף בנפרד כי הזרמים שונים.",
      r`\underline S_k=U_k I_k^*/1000`));

  add(4, [
    r`\underline S_1=\frac{\begin{gathered}(230.94011\mathopen{\angle}\underline{\quad 0^\circ\,})\\{}\cdot(24.47960\mathopen{\angle}\underline{\quad +32.00538^\circ\,})\end{gathered}}{1000}`,
    r`\underline S_1\approx \textcolor{#087066}{4.79401+2.99625i}\,\mathrm{kVA}`
  ], book + "3–4 · ההספק של הענף הראשון",
    step("הופכים את זווית הזרם",
      "הזווית השלילית הופכת לחיובית בצמוד. זווית המתח נשארת אפס.",
      r`\varphi_1\approx0^\circ+32.00538^\circ`),
    step("עוברים לרכיבים",
      "כופלים גדלים ומחלקים באלף. בתצוגה מלבנית הקוסינוס נותן את הרכיב הפעיל והסינוס את התגובתי.",
      r`\lvert S_1\rvert\approx230.94\cdot24.4796/1000`,
      r`P_1=\lvert S_1\rvert\cos\varphi_1\approx4.79401\,kW`,
      r`Q_1=\lvert S_1\rvert\sin\varphi_1\approx2.99625\,\mathrm{kvar}`));

  add(4, [
    r`\underline S_2=\frac{\begin{gathered}(230.94011\mathopen{\angle}\underline{\quad -120^\circ\,})\\{}\cdot(12.81025\mathopen{\angle}\underline{\quad +153.69007^\circ\,})\end{gathered}}{1000}`,
    r`\underline S_2\approx \textcolor{#733b94}{2.46154+1.64103i}\,\mathrm{kVA}`
  ], book + "3–4 · ההספק של הענף השני",
    step("שומרים את זווית המתח",
      "המתח נשאר במינוס 120 מעלות. בצמוד הזרם מחליפים מינוס בפלוס. בחיבור נשארת הזווית שבין המתח לזרם באותו מופע.",
      r`\varphi_2\approx-120^\circ+153.69007^\circ`),
    step("ממירים לתצוגה מלבנית",
      "מכפלת הגדלים חלקי אלף נותנת קו״א. הזווית שנותרה חיובית, ולכן הרכיב התגובתי חיובי.",
      r`\lvert S_2\rvert\approx230.94\cdot12.81025/1000`,
      r`\underline S_2\approx(2.46154+1.64103i)\,\mathrm{kVA}`));

  add(4, [
    r`\underline S_3=\frac{\begin{gathered}(230.94011\mathopen{\angle}\underline{\quad 120^\circ\,})\\{}\cdot(16.12956\mathopen{\angle}\underline{\quad -132.09476^\circ\,})\end{gathered}}{1000}`,
    r`\underline S_3\approx \textcolor{#994910}{3.64228-0.78049i}\,\mathrm{kVA}`
  ], book + "3–4 · ההספק של הענף השלישי",
    step("עוקבים אחרי הסימן של הצמוד",
      "לזרם זווית חיובית של כ־132 מעלות. בכפל עם הצמוד מתקבלת זווית הספק שלילית.",
      r`\varphi_3\approx120^\circ-132.09476^\circ`),
    step("למה מופיע מינוס בחלק המדומה?",
      "הסינוס של הזווית שלילי ולכן הענף הקיבולי מקטין את ההספק התגובתי הכולל. הרכיב הפעיל נשאר חיובי.",
      r`\lvert S_3\rvert\approx230.94\cdot16.12956/1000`,
      r`\underline S_3\approx(3.64228-0.78049i)\,\mathrm{kVA}`));

  add(4, [
    r`\underline S=\underline S_1+\underline S_2+\underline S_3`,
    r`P\approx4.79401+2.46154+3.64228`,
    r`Q\approx2.99625+1.64103-0.78049`,
    r`\underline S\approx10.89782+3.85679i\ \mathrm{kVA}`
  ], book + "3–4 · הספק כולל בעומס לא מאוזן",
    step("מחברים את ההספקים הפעילים",
      "כל ענף צורך הספק פעיל אחר. החלק הממשי של הסכום הוא סכום שלושת החלקים הממשיים. משתמשים בערכים לפני עיגול.",
      r`P=P_1+P_2+P_3\approx10.89782\,kW`),
    step("מחברים את ההספקים התגובתיים עם הסימנים",
      "שני הענפים הראשונים השראיים והשלישי קיבולי. הסכום נשאר חיובי. אחרי החיבור אפשר למצוא את הזווית המשותפת.",
      r`Q=Q_1+Q_2+Q_3\approx3.85679\,\mathrm{kvar}`,
      r`\underline S=P+iQ`));

  add(4, [
    r`\underline S\approx11.56016\mathopen{\angle}\underline{\quad 19.48912^\circ\,}\,\mathrm{kVA}`
  ], book + "6 · מעבר מגודל ממשי ומדומה לתצוגה קוטבית",
    step("מוצאים את אורך היתר",
      "ההספק הפעיל וההספק התגובתי הם ניצבים במשולש. מפעילים פיתגורס על הסכומים שחישבנו.",
      r`\lvert S\rvert=\sqrt{P^2+Q^2}\approx11.56016\,\mathrm{kVA}`),
    step("מוצאים את זווית הסכום",
      "כאן שני הרכיבים חיוביים, ולכן אפשר לקחת טנגנס הפוך של היחס. ההמרה הקוטבית במחשבון מבצעת את שתי הפעולות יחד.",
      r`\varphi\approx\tan^{-1}(3.85679/10.89782)`,
      r`\approx19.48912^\circ`));

  add(4, [
    r`\underline S_k=U_k I_k^*=\frac{|U_k|^2}{Z_k^*}`
  ], book + "3–4 · פיתוח הקיצור מחוק אוהם ומצמוד הזרם",
    step("מציבים את הזרם בתוך נוסחת ההספק",
      "כשמצמידים מנה מצמידים את המונה ואת המכנה. לכן גם העכבה מופיעה עם כוכבית.",
      r`I_k=U_k/Z_k,\quad I_k^*=U_k^*/Z_k^*`,
      r`\underline S_k=U_k I_k^*=\frac{U_k U_k^*}{Z_k^*}`),
    step("למה המתח בריבוע?",
      "למתח ולצמוד שלו זוויות הפוכות. בכפל הן מתאפסות והגדלים מוכפלים. כאן התוצאה בוולט־אמפר.",
      r`U_k U_k^*=\lvert U_k\rvert^2`));

  add(4, [
    r`\underline S=\frac{\textcolor{#1d4e89}{U_L^2}}{3\cdot1000}\left(\begin{gathered}\frac1{\textcolor{#087066}{Z_1^*}}\\[2pt]{}+\frac1{\textcolor{#733b94}{Z_2^*}}\\[2pt]{}+\frac1{\textcolor{#994910}{Z_3^*}}\end{gathered}\right)`,
    r`\underline S=\frac{\textcolor{#1d4e89}{400^2}}{3\cdot1000}\left(\begin{gathered}\frac1{\textcolor{#087066}{8-5i}}\\[2pt]{}+\frac1{\textcolor{#733b94}{15-10i}}\\[2pt]{}+\frac1{\textcolor{#994910}{14+3i}}\end{gathered}\right)`
  ], book + "3–4 · הוצאת גורם משותף בהקלדה אחת",
    step("מתחילים מענף יחיד",
      "לפי חוק אוהם מציבים מתח חלקי עכבה במקום הזרם בנוסחת ההספק. אחרי הצמדה מתקבל ריבוע גודל המתח חלקי העכבה הצמודה.",
      r`U_k I_k^*=U_k\frac{U_k^*}{Z_k^*}=\frac{\lvert U_k\rvert^2}{Z_k^*}`),
    step("מאיפה השלוש והאלף במכנה?",
      "לכל הענפים אותו גודל מתח כשהאפס מחובר. ריבוע מתח המופע נותן את השלוש. ההמרה לקו״א נותנת את האלף. את שני הגורמים מוציאים מחוץ לסכום.",
      r`\lvert U_k\rvert^2=(400/\sqrt3)^2=400^2/3`,
      r`\underline S=\frac{400^2}{3000}\sum_{k=1}^3\frac1{Z_k^*}`),
    step("בודקים את הסימנים",
      "בהצבה העכבות כבר צמודות. בשני הענפים הראשונים הפלוס הופך למינוס ובשלישי המינוס הופך לפלוס.",
      r`Z_1^*=8-5i,\quad Z_2^*=15-10i`,
      r`Z_3^*=14+3i`));

  add(4, [
    r`PF=\cos(\textcolor{#1d4e89}{\varphi})`,
    r`PF=\cos(\textcolor{#1d4e89}{19.48912^\circ})`
  ], book + "6 · מקדם ההספק של הבית",
    step("בוחרים את הזווית של הבית כולו",
      "מקדם ההספק הוא היחס בין הניצב הפעיל ליתר במשולש ההספק הכולל. לכן לוקחים קוסינוס של זווית הסכום.",
      r`PF=\frac{P}{\lvert S\rvert}=\cos\varphi`),
    step("בודקים גם בחלוקה",
      "מקבלים אותה תוצאה משני המספרים שחישבנו. הסכום התגובתי חיובי ולכן המקדם מפגר.",
      r`\frac{10.89782}{11.56016}\approx\cos19.48912^\circ\approx0.943`));

  add(4, [
    r`I_N=I_1+I_2+I_3`,
    r`\begin{aligned}I_N&=\textcolor{#1d4e89}{\dfrac{U_1}{Z_1}}\\[4pt]&+\textcolor{#087066}{\dfrac{U_2}{Z_2}}\\[4pt]&+\textcolor{#733b94}{\dfrac{U_3}{Z_3}}\end{aligned}`,
    r`\begin{aligned}I_N&=\textcolor{#1d4e89}{\dfrac{230.94011\mathopen{\angle}\underline{\quad 0^\circ\,}}{8+5i}}\\[4pt]&+\textcolor{#087066}{\dfrac{230.94011\mathopen{\angle}\underline{\quad -120^\circ\,}}{15+10i}}\\[4pt]&+\textcolor{#733b94}{\dfrac{230.94011\mathopen{\angle}\underline{\quad 120^\circ\,}}{14-3i}}\end{aligned}`
  ], book + "3 · חוק הזרמים בנקודת הכוכב לפני הנתק",
    step("מגדירים כיוון חזרה",
      "שלושת זרמי המופעים נכנסים לצומת. זרם האפס יוצא ממנו ולכן שווה לסכום המרוכב שלהם. משתמשים בזרמי העבודה שלפני הנתק לפי ההנחיה בעמ׳ 5.",
      r`I_N=I_1+I_2+I_3,\qquad I_k=U_k/Z_k`),
    step("מחברים עם הזוויות",
      "אפשר להקליד את שלושת השברים יחד או לחבר את התוצאות מסעיף ב׳. בתצוגה מלבנית מתקבלים באמפר הערכים הבאים.",
      r`I_1\approx20.75866-12.97416i`,
      r`I_2\approx-11.48323-5.67784i`,
      r`I_3\approx-10.81259+11.96873i`),
    step("שומרים את שני רכיבי התוצאה",
      "הזרמים מקזזים זה את זה חלקית. בהמשך נחסר מתחים מרוכבים ולכן חשובה גם הזווית.",
      r`I_N\approx(-1.537161-6.683277i)\,A`));

  add(4, [
    r`U_N\approx R_E I_N`,
    r`U_N\approx3(-1.537161-6.683277i)`,
    r`U_N\approx(-4.61148-20.04983i)\,\mathrm V`
  ], "איור 4, עמ׳ 5, סעיף ג׳ · חוק אוהם במסלול האדמה לפי קירוב השאלה",
    step("אילו התנגדויות נמצאות בדרך חזרה?",
      "לאחר הנתק, במודל שבאיור אותו זרם עובר בהארקת היסוד ובהארקת השיטה. מחברים את ההתנגדויות בטור.<svg role=\"img\" aria-label=\"המתח על העומס נמדד בין המופע השלישי לאפס הבית. מהאפס הביתי חוזרים לאפס השנאי דרך התנגדויות של אוהם אחד ושני אוהם בטור\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 24H115M165 24H265V105H215M170 105H125M80 105H33\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M115 13h50v22h-50ZM170 94h45v22h-45ZM80 94h45v22H80Z\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M250 77H60l8 -5m-8 5 8 5\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"33\" cy=\"24\" r=\"4\" fill=\"#19334f\"/><circle cx=\"265\" cy=\"24\" r=\"4\" fill=\"#19334f\"/><circle cx=\"33\" cy=\"105\" r=\"4\" fill=\"#19334f\"/><text x=\"32\" y=\"47\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">U₃</text><text x=\"140\" y=\"29\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₃</text><text x=\"264\" y=\"16\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N</text><text x=\"149\" y=\"67\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Iₙ</text><text x=\"192\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1 Ω</text><text x=\"102\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2 Ω</text><text x=\"33\" y=\"129\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N₀</text><text x=\"145\" y=\"141\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R = 3 Ω</text></svg>",
      r`R_E=1+2=3\,\Omega`),
    step("מחשבים את הסטת האפס",
      "כנדרש בשאלון, מקרבים את הזרם לזרם האפס שלפני הנתק. בחוק אוהם כופלים את שני רכיבי הזרם בשלוש. המתח מתייחס לאפס של השנאי.",
      r`U_N\approx3(-1.537161-6.683277i)`,
      r`\approx(-4.61148-20.04983i)\,V`));

  add(4, [
    r`\begin{aligned}U_{Z3}&=\textcolor{#1d4e89}{U_3}\\&\quad{}-\textcolor{#087066}{R_E}\cdot \textcolor{#733b94}{I_N}\end{aligned}`,
    r`\begin{aligned}U_{Z3}&=\textcolor{#1d4e89}{230.94011\mathopen{\angle}\underline{\quad 120^\circ\,}}\\&\quad{}-\textcolor{#087066}{(1+2)}\cdot \textcolor{#733b94}{(-1.537161-6.683277i)}\end{aligned}`
  ], book + "4 · מתח בין שני קצות העומס. הקירוב לפי סעיף ג׳ בעמ׳ 5 בשאלון",
    step("מסמנים את שני קצות העומס",
      "קצה אחד מחובר למופע השלישי והשני לאפס של הבית. ביחס לאפס השנאי, המתח בקצה השני השתנה. המתח על העומס הוא ההפרש ביניהם.<svg role=\"img\" aria-label=\"המתח על העומס נמדד בין המופע השלישי לאפס הבית. מהאפס הביתי חוזרים לאפס השנאי דרך התנגדויות של אוהם אחד ושני אוהם בטור\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 24H115M165 24H265V105H215M170 105H125M80 105H33\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M115 13h50v22h-50ZM170 94h45v22h-45ZM80 94h45v22H80Z\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M250 77H60l8 -5m-8 5 8 5\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"33\" cy=\"24\" r=\"4\" fill=\"#19334f\"/><circle cx=\"265\" cy=\"24\" r=\"4\" fill=\"#19334f\"/><circle cx=\"33\" cy=\"105\" r=\"4\" fill=\"#19334f\"/><text x=\"32\" y=\"47\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">U₃</text><text x=\"140\" y=\"29\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₃</text><text x=\"264\" y=\"16\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N</text><text x=\"149\" y=\"67\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Iₙ</text><text x=\"192\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1 Ω</text><text x=\"102\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2 Ω</text><text x=\"33\" y=\"129\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N₀</text><text x=\"145\" y=\"141\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R = 3 Ω</text></svg>",
      r`U_{Z3}=U_3-U_N,\quad U_N\approx R_E I_N`),
    step("מחסרים מספרים מרוכבים",
      "ממירים לתצוגה מלבנית כדי לראות את הסימנים. בשני הרכיבים של מתח האפס מופיע מינוס, ולכן החיסור מוסיף בכל רכיב. הערכים בוולט.",
      r`U_3\approx-115.47005+200i`,
      r`U_N\approx-4.61148-20.04983i`,
      r`U_{Z3}\approx-110.85857+220.04983i`),
    step("לוקחים גודל רק בסוף",
      "חיסור של גדלי המתחים לבדם היה מאבד את הכיוון. התוצאה מתייחסת לקירוב הזרמים שהשאלון מבקש.",
      r`\lvert U_{Z3}\rvert\approx246.4\,V`));

  add(4, [
    r`U_N=\frac{\textcolor{#1d4e89}{I_N}}{\begin{gathered}\frac1{R_E}\\{}+\frac1{\textcolor{#087066}{Z_1}}+\frac1{\textcolor{#733b94}{Z_2}}\\{}+\frac1{\textcolor{#994910}{Z_3}}\end{gathered}}`,
    r`U_N=\frac{\textcolor{#1d4e89}{-1.537161-6.683277i}}{\begin{gathered}\frac1{3}\\{}+\frac1{\textcolor{#087066}{8+5i}}+\frac1{\textcolor{#733b94}{15+10i}}\\{}+\frac1{\textcolor{#994910}{14-3i}}\end{gathered}}`
  ], book + "4 · הרחבה לפי משפט מילמן, כולל מסלול האדמה",
    step("מאפשרים לזרמים להשתנות",
      "זו בדיקת הרחבה לעכבות קבועות. בכל ענף מחסרים את מתח האפס ממתח המקור ומחלקים בעכבה. לפי חוק הזרמים הסכום חוזר דרך מסלול האדמה.",
      r`\sum_{k=1}^3\frac{U_k-U_N}{Z_k}=\frac{U_N}{R_E}`),
    step("אוספים את כל האיברים עם מתח האפס",
      "פותחים את המונים ומעבירים אגף. הסכום שנותר משמאל הוא בדיוק זרם האפס שחושב לפני הנתק. הוא משמש כאן כמונה.",
      r`\sum_k\frac{U_k}{Z_k}=U_N\left(\frac1{R_E}+\sum_k\frac1{Z_k}\right)`),
    step("מחלקים בסכום המוליכויות המרוכבות",
      "כל ענף מוסיף את ההופכי של עכבתו. גם האדמה היא ענף ולכן מופיע אחד חלקי שלוש. לאחר מציאת מתח האפס חוזרים לאותו חיסור מתחים.",
      r`U_N\approx(-1.16603-12.58696i)\,V`,
      r`\lvert U_3-U_N\rvert\approx241.37\,V`),
    step("מדוע התוצאה שונה?",
      "כאן המתח החדש משנה גם את הזרמים. בתשובת הבחינה משתמשים בזרמי העבודה המקוריים לפי ההנחיה ומקבלים כ־246.4 וולט."));

  add(4, [
    r`I_\Delta=|I_1+I_2+I_3-I_N|=0`
  ], "איור 4, עמ׳ 5, סעיף ד׳ · חוק הזרמים דרך טבעת מפסק המגן",
    step("סופרים רק את המוליכים שעוברים בטבעת",
      "שלושת המופעים מוליכים זרם לעומסים. האפס מחזיר אותו בכיוון ההפוך. ללא זליגה סכום הזרמים הנכנסים שווה לזרם החוזר גם אם העומסים שונים.",
      r`I_1+I_2+I_3=I_N`),
    step("איפה מתחיל המסלול דרך האדמה?",
      "לפי מיקום המפסק בהמחשה, הזרם כבר חזר דרך האפס שבטבעת לפני שעבר דרך ההארקות. לכן ההפרש מתאפס. עדיין ייתכן מתח מגע מסוכן.",
      r`I_\Delta=\lvert I_N-I_N\rvert=0`));

  add(5, [
    r`Q_A=\textcolor{#1d4e89}{P_A}\cdot\tan(\cos^{-1} \textcolor{#087066}{PF_A})`,
    r`Q_A=\textcolor{#1d4e89}{77}\cdot\tan(\cos^{-1} \textcolor{#087066}{0.5})`
  ], book + "6 ו־16 · משולש ההספקים של העומס בנקודה A",
    step("מוצאים את הזווית",
      "נתון מקדם הספק של חצי. במחשבון במצב מעלות משתמשים בקוסינוס הפוך. הניצב ליד הזווית הוא ההספק הפעיל והניצב שמולה הוא התגובתי.",
      r`\varphi_A=\cos^{-1}(0.5)=60^\circ`,
      r`\tan\varphi_A=Q_A/P_A`),
    step("מבודדים את הניצב שמול הזווית",
      "כופלים בהספק הפעיל. באיור כתוב השראתי ולכן הרכיב התגובתי חיובי.",
      r`Q_A=77\tan60^\circ\approx133.36791\,\mathrm{kvar}`));

  add(5, [
    r`P_B=\frac{\textcolor{#1d4e89}{Q_B}}{\tan(\cos^{-1} \textcolor{#087066}{PF_B})}`,
    r`P_B=\frac{\textcolor{#1d4e89}{15}}{\tan(\cos^{-1} \textcolor{#087066}{0.936})}`
  ], book + "6 ו־16 · בנקודה B נתון ההספק התגובתי",
    step("שמים לב ליחידה באיור",
      "15 נתון בקילו־ואר, ולכן הוא הניצב שמול הזווית. הפעם מחפשים את הניצב שלידה, כלומר את ההספק הפעיל.",
      r`\tan\varphi_B=\frac{15}{P_B}`),
    step("מעבירים את הנעלם מהמכנה",
      "כופלים בהספק הפעיל ומחלקים בטנגנס. במחשבון אפשר להכניס את הקוסינוס ההפוך בתוך הטנגנס.",
      r`P_B\tan\varphi_B=15`,
      r`P_B=\frac{15}{\tan(\cos^{-1}0.936)}\approx39.88636\,kW`));

  add(5, [
    r`Q_C=-\textcolor{#1d4e89}{P_C}\cdot\tan(\cos^{-1} \textcolor{#087066}{PF_C})`,
    r`Q_C=-\textcolor{#1d4e89}{50}\cdot\tan(\cos^{-1} \textcolor{#087066}{0.89})`
  ], book + "6 ו־16 · סימן העומס הקיבולי בנקודה C",
    step("מוצאים קודם את הגודל",
      "הטנגנס נותן את היחס בין גודל ההספק התגובתי לפעיל. מקדם ההספק לבדו אינו קובע את הסימן.",
      r`\lvert Q_C\rvert=50\tan(\cos^{-1}0.89)`,
      r`\approx25.61576\,\mathrm{kvar}`),
    step("קוראים את סוג העומס",
      "באיור העומס קיבולי. כשצריכה השראית מסומנת בפלוס, כותבים את הרכיב הקיבולי במינוס. שומרים אותו כך לאורך כל החישוב.",
      r`S_C\approx(50-25.61576i)\,\mathrm{kVA}`));

  add(5, [
    r`Q_D=\textcolor{#1d4e89}{P_D}\cdot\tan(\cos^{-1} \textcolor{#087066}{PF_D})`,
    r`Q_D=\textcolor{#1d4e89}{47}\cdot\tan(\cos^{-1} \textcolor{#087066}{0.85})`
  ], book + "6 ו־16 · הספק תגובתי בנקודה D",
    step("מתחילים ממקדם ההספק",
      "לפי האיור העומס השראי ולכן הזווית חיובית. מחשבים אותה בקוסינוס הפוך.",
      r`\varphi_D=\cos^{-1}(0.85)\approx31.79^\circ`),
    step("מכפילים בהספק הפעיל",
      "הטנגנס הוא היחס בין התגובתי לפעיל. כופלים ב־47 קילוואט ומקבלים את הרכיב שיצורף לחלק המדומה.",
      r`Q_D=P_D\tan\varphi_D`,
      r`Q_D\approx29.12798\,\mathrm{kvar}`));

  add(5, [
    r`L=l_{GA}+l_{AB}+l_{BC}+l_{CD}+l_{DG}`,
    r`L=30+132+70+52+60=344\ \mathrm m`
  ], "איור 5, עמ׳ 6 · היקף הרשת",
    step("פותחים את הטבעת במקור",
      "מתקדמים מהמקור דרך ארבע הנקודות עד שחוזרים לאותו מקור. שני הסימונים של המקור בשרטוט הם אותה נקודה. המרחקים במטרים והשרטוט סכמתי.<svg role=\"img\" aria-label=\"המקור בשני הקצוות זהה. מהנקודה הראשונה ימינה עוברים 314 מטר עד המקור. האורכים במטרים\" viewBox=\"0 0 300 112\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M16 34H284\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M70 69v10h214V69\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"70\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"135\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"185\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"230\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"284\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><text x=\"16\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"70\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"135\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"185\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"230\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"284\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"43\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30</text><text x=\"102\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">132</text><text x=\"160\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">70</text><text x=\"207\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">52</text><text x=\"257\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"176\" y=\"102\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">314 m</text></svg>"),
    step("סופרים כל קטע פעם אחת",
      "הקו נסגר בחזרה מהנקודה האחרונה למקור. גם הקטע הזה נכלל במכנה של נוסחת החלוקה.",
      r`L=30+132+70+52+60=344\,m`));

  add(5, [
    r`S_{GA}=\frac{\begin{aligned}&\textcolor{#1d4e89}{d_A S_A}\\&{}+\textcolor{#087066}{d_B S_B}\\&{}+\textcolor{#733b94}{d_C S_C}\\&{}+\textcolor{#994910}{d_D S_D}\end{aligned}}{L}`,
    r`S_{GA}=\frac{\begin{aligned}&\textcolor{#1d4e89}{314(77+133.36791i)}\\&{}+\textcolor{#087066}{182(39.88636+15i)}\\&{}+\textcolor{#733b94}{112(50-25.61576i)}\\&{}+\textcolor{#994910}{60(47+29.12798i)}\end{aligned}}{344}`
  ], book + "8 · הזנה משני קצוות שווי מתח, לפי איור 5",
    step("מבודדים לרגע את העומס הראשון",
      "המרחק מהמקור דרך שמאל הוא 30 מטר ודרך ימין 314 מטר. המתח בשני הקצוות זהה ולכן גם המפל עד הצרכן זהה. העכבה למטר משותפת לשני המסלולים ומצטמצמת.<svg role=\"img\" aria-label=\"המקור בשני הקצוות זהה. מהנקודה הראשונה ימינה עוברים 314 מטר עד המקור. האורכים במטרים\" viewBox=\"0 0 300 112\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M16 34H284\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M70 69v10h214V69\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"70\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"135\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"185\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"230\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><circle cx=\"284\" cy=\"34\" r=\"4\" fill=\"#19334f\"/><text x=\"16\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"70\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"135\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"185\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"230\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"284\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"43\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30</text><text x=\"102\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">132</text><text x=\"160\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">70</text><text x=\"207\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">52</text><text x=\"257\" y=\"59\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"176\" y=\"102\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">314 m</text></svg>",
      r`30I_l=314I_r,\quad I_r=I_A-I_l`),
    step("למה משתמשים במרחק הנגדי?",
      "מציבים את הזרם מימין במשוואת המפלים. מתקבל שהדרך הקצרה מספקת את רוב הזרם. חוזרים על החישוב עבור כל עומס לחוד.",
      r`30I_l=314(I_A-I_l)`,
      r`I_l=\frac{314}{344}I_A`),
    step("עוברים להספקים ומחברים",
      "בקירוב מתח נקוב ובהזנחת הפסדים, כפל הזרמים הצמודים באותו מתח משאיר את המשקלים הממשיים ללא שינוי. לכל עומס סופרים את המרחק ימינה עד המקור.",
      r`d_A=314,\ d_B=182,\ d_C=112,\ d_D=60`,
      r`S_{GA}=\sum_k\frac{d_k}{344}S_k`));

  add(5, [
    r`\begin{aligned}S_{AB}&=\textcolor{#1d4e89}{S_{GA}}\\&\quad{}-\textcolor{#087066}{S_A}\end{aligned}`,
    r`\begin{aligned}S_{AB}&=\textcolor{#1d4e89}{(115.86430+126.41348i)}\\&\quad{}-\textcolor{#087066}{(77+133.36791i)}\end{aligned}`
  ], "איור 5, עמ׳ 6 · מאזן בצומת A",
    step("עוקבים אחרי החץ הנכנס",
      "בהזנחת הפסדים, ההספק שמגיע מהמקור מתחלק בין הצרכן המקומי לבין הקטע הבא.",
      r`S_{GA}=S_A+S_{AB}`),
    step("מחסרים כל רכיב בנפרד",
      "מחסרים מהחלק הפעיל 77 ומהתגובתי כ־133.37. הסימן השלילי של התגובתי מציין שרכיב זה זורם בניגוד לחץ שבחרנו.",
      r`P_{AB}\approx115.86430-77=38.86430`,
      r`Q_{AB}\approx126.41348-133.36791`,
      r`Q_{AB}\approx-6.95443\,\mathrm{kvar}`));

  add(5, [
    r`\begin{aligned}S_{CB}&=\textcolor{#087066}{S_B}\\&\quad{}-\textcolor{#1d4e89}{S_{AB}}\end{aligned}`,
    r`\begin{aligned}S_{CB}&=\textcolor{#087066}{(39.88636+15i)}\\&\quad{}-\textcolor{#1d4e89}{(38.86430-6.95443i)}\end{aligned}`
  ], "איור 5, עמ׳ 6 · הזנה משני הכיוונים בצומת B",
    step("בוחרים חץ שנכנס מימין",
      "העומס בנקודה מקבל חלק מצד A ואת היתרה מצד C. לכן שני ההספקים הנכנסים מסתכמים להספק הצרכן.",
      r`S_{AB}+S_{CB}=S_B`),
    step("מחסרים את מה שכבר הגיע",
      "בחלק התגובתי מחסרים מספר שלילי ולכן מתקבלת תוספת. אילו בחרנו חץ הפוך שני הסימנים היו מתהפכים.",
      r`P_{CB}\approx39.88636-38.86430=1.02206`,
      r`Q_{CB}\approx15-(-6.95443)=21.95443`));

  add(5, [
    r`\begin{aligned}S_{DC}&=\textcolor{#1d4e89}{S_{CB}}\\&\quad{}+\textcolor{#087066}{S_C}\end{aligned}`,
    r`\begin{aligned}S_{DC}&=\textcolor{#1d4e89}{(1.02206+21.95443i)}\\&\quad{}+\textcolor{#087066}{(50-25.61576i)}\end{aligned}`
  ], "איור 5, עמ׳ 6 · מאזן בצומת C",
    step("מתקדמים מהצרכן בחזרה למקור",
      "הקטע שמגיע מצד D צריך להזין גם את הצרכן המקומי וגם את מה שממשיך לכיוון B. מחברים את שתי התרומות.",
      r`S_{DC}=S_C+S_{CB}`),
    step("שומרים על הסימן הקיבולי",
      "מוסיפים 50 לחלק הפעיל. ברכיב התגובתי התרומה הקיבולית גדולה מהדרישה בהמשך, ולכן הסכום שלילי.",
      r`P_{DC}\approx50+1.02206=51.02206`,
      r`Q_{DC}\approx-25.61576+21.95443`,
      r`Q_{DC}\approx-3.66133\,\mathrm{kvar}`));

  add(5, [
    r`\begin{aligned}S_{GD}&=\textcolor{#1d4e89}{S_{DC}}\\&\quad{}+\textcolor{#087066}{S_D}\end{aligned}`,
    r`\begin{aligned}S_{GD}&=\textcolor{#1d4e89}{(51.02206-3.66133i)}\\&\quad{}+\textcolor{#087066}{(47+29.12798i)}\end{aligned}`
  ], "איור 5, עמ׳ 6 · ההספק ביציאה השנייה מהמקור",
    step("מוסיפים את העומס האחרון",
      "ההספק שיוצא מהמקור לצד D מתחלק בין העומס המקומי לבין ההמשך לכיוון C. מחברים מספרים מרוכבים עם הסימנים.",
      r`S_{GD}=S_D+S_{DC}`,
      r`S_{GD}\approx(98.02206+25.46665i)\,\mathrm{kVA}`),
    step("בודקים את מאזן הטבעת",
      "בהזנחת הפסדים, שתי היציאות מהמקור צריכות לספק יחד בדיוק את ארבעת הצרכנים. הבדיקה חלה על שני הרכיבים.",
      r`S_{GA}+S_{GD}=S_A+S_B+S_C+S_D`));

  add(5, [
    r`\Delta U_{\rm lim}=\frac{\textcolor{#1d4e89}{p}}{100}\cdot \textcolor{#087066}{U_n}`,
    r`\Delta U_{\rm lim}=\frac{\textcolor{#1d4e89}{2}}{100}\cdot \textcolor{#087066}{690}`
  ], "שאלון 90624, עמ׳ 6, סעיף ב׳ · מגבלה של שני אחוזים",
    step("מזהים את מתח הייחוס",
      "האחוז הוא החלק של מפל המתח מתוך מתח הקו הנקוב. כאן הייחוס הוא 690 וולט.",
      r`\frac{\Delta U_{\lim}}{690}=\frac2{100}`),
    step("ממירים לוולט",
      "כופלים ב־690. אפשר כבר למצוא את המתח הנמוך ביותר שמותר לפי תנאי התרגיל.",
      r`\Delta U_{\lim}=0.02\cdot690=13.8\,V`,
      r`690-13.8=676.2\,V`));

  add(5, [
    r`\begin{aligned}M_P+iM_Q&=\textcolor{#1d4e89}{l_{GA}S_{GA}}\\&\quad{}+\textcolor{#087066}{l_{AB}S_{AB}}\end{aligned}`,
    r`\begin{aligned}M_P+iM_Q&=\textcolor{#1d4e89}{30(115.86430+126.41348i)}\\&\quad{}+\textcolor{#087066}{132(38.86430-6.95443i)}\end{aligned}`,
    r`M_P\simeq8606.02\ \mathrm{kW\cdot m}`,
    r`M_Q\simeq2874.42\ \mathrm{kvar\cdot m}`
  ], book + "6–7 · סכומי מכפלות אורך בהספק עד B",
    step("בוחרים מסלול אחד מהמקור",
      "במסלול שעובר בנקודה A עוברים 30 מטר עד A ועוד 132 מטר עד B. אחרי הצרכן הראשון משתנה ההספק הזורם, לכן מכפילים כל אורך בהספק של הקטע שלו.",
      r`M=30S_{GA}+132S_{AB}`),
    step("מפרידים את החלק הפעיל",
      "מכפילים כל אורך בחלק הממשי ומחברים. היחידה היא קילוואט כפול מטר.",
      r`M_P\approx30\cdot115.86430+132\cdot38.86430`,
      r`M_P\approx8606.02`),
    step("מפרידים את החלק התגובתי",
      "כאן הקטע השני תורם במינוס. היחידה היא קילו־ואר כפול מטר. שני הסכומים נכנסים לנוסחת המפל.",
      r`M_Q\approx30\cdot126.41348-132\cdot6.95443`,
      r`M_Q\approx2874.42`));

  add(5, [
    r`\Delta U=\frac{1}{U_n}\left(\frac{1000 M_P}{\gamma A}+x_0 M_Q\right)`
  ], book + "6–7 · פיתוח מפל המתח לפי הספקי הקטעים",
    step("מתחילים בקטע תלת־מופעי אחד",
      "בקירוב מפל אורכי, מציבים את ההספק הפעיל והתגובתי במקום רכיבי הזרם. כאן ההספקים תחילה בוואט ובוואר.",
      r`P=\sqrt3 UI\cos\varphi,\quad Q=\sqrt3 UI\sin\varphi`,
      r`\Delta U\approx\frac{PR+QX}{U}`),
    step("למה אלף מופיע רק ליד החלק הפעיל?",
      "מרחקי השאלה במטרים. ממירים את שני ההספקים מאלפים ליחידות בכפל באלף. ההיגב נתון לאלף מטר ולכן מחלקים אותו באלף. בחלק התגובתי שני הגורמים מצטמצמים.",
      r`R=\frac{l}{\gamma A},\quad X=\frac{x_0 l}{1000}`),
    step("סוכמים לאורך המסלול",
      "בחתך אחיד מוציאים את הגורמים המשותפים. בכל סכום שומרים את הסימן של ההספק בכיוון ההליכה.",
      r`M_P=\sum lP_{kW},\quad M_Q=\sum lQ_{kvar}`,
      r`\Delta U\approx\frac{1000M_P/(\gamma A)+x_0M_Q}{U_n}`));

  add(5, [
    r`A_{\min}=\frac{1000\cdot \textcolor{#1d4e89}{M_P}}{\textcolor{#087066}{\gamma}\left(\textcolor{#733b94}{U_n\Delta U_{\rm lim}}-\textcolor{#994910}{x_0 M_Q}\right)}`,
    r`A_{\min}=\frac{1000\cdot \textcolor{#1d4e89}{8606.02}}{\textcolor{#087066}{58}\left(\textcolor{#733b94}{690\cdot13.8}-\textcolor{#994910}{0.12\cdot2874.42}\right)}`
  ], book + "7 · בידוד החתך לפי מפל מרבי",
    step("מציבים את המפל המותר",
      "כופלים במתח הקו ומעבירים את תרומת ההיגב לצד השני. המוליכות 58 נובעת מההתנגדות הסגולית הנתונה בשאלון. כאן ההפרש חיובי.",
      r`\frac{1000M_P}{58A}=U_n\Delta U_{\lim}-x_0M_Q`,
      r`D=690\cdot13.8-0.12\cdot2874.42`),
    step("מוציאים את החתך מהמכנה",
      "כופלים בחתך ומחלקים ב־58 ובהפרש שחישבנו. המינוס נוצר בהעברת אגף. הסימן של העומס הקיבולי כבר כלול בסכום.",
      r`58AD=1000M_P`,
      r`A_{\min}=\frac{1000M_P}{58D}\approx16.17\,mm^2`),
    step("למה עולים ל־25 ממ״ר?",
      "16 ממ״ר קטן אפילו לפני העיגול. בבדיקה חוזרת מתקבל בו מפל של כ־13.94 וולט, מעל 13.8. הבחירה ב־25 ממ״ר מתייחסת למפל המתח בלבד."));

  add(5, [
    r`\Delta U=\frac{\dfrac{1000\cdot \textcolor{#1d4e89}{M_P}}{58\cdot \textcolor{#087066}{A}}+\textcolor{#733b94}{x_0 M_Q}}{\textcolor{#994910}{U_n}}`,
    r`\Delta U=\frac{\dfrac{1000\cdot \textcolor{#1d4e89}{8606.02}}{58\cdot \textcolor{#087066}{25}}+\textcolor{#733b94}{0.12\cdot2874.42}}{\textcolor{#994910}{690}}`
  ], book + "7 · בדיקת מפל המתח אחרי בחירת החתך",
    step("מציבים את החתך המסחרי",
      "כעת השטח ידוע. מחשבים את שני חלקי המפל עד B לפי מכפלות האורך בהספק שכבר חושבו.",
      r`D_P=\frac{1000\cdot8606.02}{58\cdot25\cdot690}\approx8.602\,V`,
      r`D_Q=\frac{0.12\cdot2874.42}{690}\approx0.500\,V`),
    step("מחברים עם הסימנים",
      "הסכום התגובתי במסלול חיובי גם אחרי הקיזוז הקיבולי. לכן הוא מגדיל מעט את המפל. בשימוש בערכים המלאים מתקבלת התוצאה הבאה.",
      r`\Delta U_{GB}=D_P+D_Q\approx9.1016\,V`));

  add(5, [
    r`U_B=\textcolor{#1d4e89}{U_n}-\textcolor{#087066}{\Delta U_{GB}}`,
    r`U_B=\textcolor{#1d4e89}{690}-\textcolor{#087066}{9.1016}`
  ], book + "6–7 · המתח הנמוך ביותר בטבעת",
    step("משווים את המתח בכל נקודה",
      "מחסרים בכל מסלול את מפלי הקטעים ממתח ההזנה. אחרי בחירת החתך מקבלים בוולט את הערכים הבאים בשלוש הנקודות האחרות.",
      r`U_A\approx685.87,\quad U_D\approx683.86`,
      r`U_C\approx681.24`),
    step("בודקים את הנקודה שמוזנת משני הצדדים",
      "שני המסלולים מביאים לאותו מפל מצטבר בקירוב. מחסרים אותו פעם אחת ממתח המקור. זה הערך הנמוך מבין הארבעה.",
      r`U_B\approx690-9.1016\approx680.90\,V`));

  add(5, [
    r`\Delta U_{\%}=\frac{\textcolor{#1d4e89}{\Delta U_{GB}}}{\textcolor{#087066}{U_n}}\cdot100`,
    r`\Delta U_{\%}=\frac{\textcolor{#1d4e89}{9.1016}}{\textcolor{#087066}{690}}\cdot100`
  ], book + "6–7 · מעבר מוולט לאחוזים",
    step("מחלקים במתח הנקוב",
      "המפל חושב בוולט. מחלקים ב־690 וולט כדי למצוא איזה חלק ממתח הייחוס אבד בדרך. היחידות מצטמצמות.",
      r`r=9.1016/690\approx0.01319`),
    step("כופלים במאה",
      "מתקבל אחוז המפל בחתך שנבחר. הוא נמוך מהגבול שהוגדר בשאלון.",
      r`\Delta U_{\%}=100r\approx1.32\%<2\%`));

  add(5, [
    r`\Delta U=\frac{\textcolor{#1d4e89}{l}}{690}\left(\frac{1000\cdot \textcolor{#087066}{P}}{58\cdot25}+0.12\cdot \textcolor{#733b94}{Q}\right)`,
    r`\Delta U=\frac{\textcolor{#1d4e89}{30}}{690}\left(\frac{1000\cdot \textcolor{#087066}{115.8643}}{58\cdot25}+0.12\cdot \textcolor{#733b94}{126.4135}\right)`
  ], book + "7 · מפל בקטע יחיד בחתך 25 ממ״ר",
    step("מוציאים את אורך הקטע כגורם משותף",
      "בקטע אחד כל הספק מוכפל באותו אורך. מציבים מוליכות 58, שטח 25 ומתח קו 690. ההספק הפעיל בקילוואט והתגובתי בקילו־ואר.",
      r`M_P=lP,\qquad M_Q=lQ`,
      r`\Delta U\approx\frac{l}{690}\left(\frac{1000P}{58\cdot25}+0.12Q\right)`),
    step("מציבים לפי החץ",
      "בקטע הראשון האורך 30 מטר ושני הרכיבים חיוביים. בקטע שאחריו הרכיב התגובתי שלילי. מחברים את שני המפלים כדי להגיע עד B.",
      r`\Delta U_{GA}\approx4.134\,V`,
      r`\Delta U_{AB}\approx4.968\,V`,
      r`\Delta U_{GB}\approx9.102\,V`));

  add(6, [
    r`\begin{aligned}C&=\textcolor{#1d4e89}{l_1}\cdot \textcolor{#087066}{c_1}\\&\quad{}+\textcolor{#733b94}{l_2}\cdot \textcolor{#994910}{c_2}\end{aligned}`,
    r`\begin{aligned}C&=\textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{7.2\cdot10^{-9}}\\&\quad{}+\textcolor{#733b94}{36}\cdot \textcolor{#994910}{0.22\cdot10^{-6}}\end{aligned}`
  ], book + "22 · קיבול של מופע אחד כלפי האדמה, לפי איור 6",
    step("מכפילים כל אורך בקיבול המתאים לו",
      "הנתונים בשאלה הם לפאזה אחת ולקילומטר אחד. ממירים למיקרו־פאראד ומכפילים באורכי הקווים בקילומטרים.",
      r`C_{air}=50\cdot0.0072=0.36\,\mu F`,
      r`C_{cable}=36\cdot0.22=7.92\,\mu F`),
    step("למה מחברים?",
      "במודל המרוכז שני הקיבולים מחוברים בין אותו מופע לאדמה ולכן הם במקביל. זה כבר הקיבול של כל אורכי הרשת למופע אחד.",
      r`C=0.36+7.92=8.28\,\mu F`,
      r`C=8.28\cdot10^{-6}\,F`));

  add(6, [
    r`I_C=2\pi\cdot \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C}\cdot\frac{\textcolor{#733b94}{U_n}}{\sqrt3}`,
    r`I_C=2\pi\cdot \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{8.28\cdot10^{-6}}\cdot\frac{\textcolor{#733b94}{24000}}{\sqrt3}`
  ], book + "22 · הזרם הקיבולי במופע תקין",
    step("מתחילים בחוק אוהם לקבל",
      "ההיגב הקיבולי קטן ככל שהתדירות או הקיבול גדלים. מחלקים את המתח בהיגב. חילוק בשבר נותן כפל בהופכי.",
      r`X_C=\frac1{2\pi f C},\quad I_C=\frac{U_{ph}}{X_C}`),
    step("איזה מתח רואה הקבל?",
      "ברשת התקינה והמאוזנת המתח בין המופע לאדמה שווה למתח המופע. מניחים 50 הרץ ומציבים פאראד וּוולט. זה הזרם הקיבולי במוליך הראשוני של שנאי המדידה.",
      r`U_{ph}=24000/\sqrt3\,V`,
      r`I_C=2\pi f C U_{ph}\approx36.04382\,A`));

  add(6, [
    r`I_{CT2}=3\cdot \textcolor{#1d4e89}{I_C}`,
    r`I_{CT2}=3\cdot \textcolor{#1d4e89}{36.04382}`
  ], book + "22 · תקלה ישירה במופע השני ללא סליל",
    step("מה משתנה בזמן התקלה?",
      "מתח המופע התקול כלפי האדמה יורד לאפס. כל אחד משני המופעים הבריאים נמצא כעת במתח קו כלפי האדמה. לכן הזרם הקיבולי בכל אחד גדל פי שורש שלוש.",
      r`I_h=\sqrt3 I_C`),
    step("מאיפה מגיע הגורם שלוש?",
      "שני זרמים שווים בהפרש זווית של 60 מעלות חוזרים דרך מקום התקלה. הרכיבים הניצבים לחוצה הזווית מתקזזים. הרכיבים שלאורכו מתחברים.<svg role=\"img\" aria-label=\"שני זרמים של 62.43 אמפר בזווית של 60 מעלות זה לזה. הסכום הוא האלכסון בכיוון חוצה הזווית\" viewBox=\"0 0 300 174\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M37 87L148 23L141 32M148 23L137 24M37 87L148 151L141 142M148 151L137 150\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M37 87H259l-10 -6m10 6 -10 6\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M87 58Q103 87 87 116\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"37\" cy=\"87\" r=\"4\" fill=\"#19334f\"/><text x=\"181\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">62.43 A</text><text x=\"181\" y=\"157\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">62.43 A</text><text x=\"113\" y=\"79\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30°</text><text x=\"113\" y=\"105\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30°</text><text x=\"214\" y=\"78\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">108.13 A</text></svg>",
      r`I_F=2I_h\cos30^\circ=\sqrt3 I_h`,
      r`I_F=\sqrt3\cdot\sqrt3 I_C=3I_C`),
    step("מה מודדים במופע השני?",
      "בהזנחת זרמי העומס וללא סליל, גודל הזרם החוזר במופע התקול שווה לסכום הווקטורי הזה.",
      r`I_{CT2}\approx3\cdot36.04382=108.13146\,A`));

  add(6, [
    r`I_F=\left|\textcolor{#1d4e89}{I_1}+\textcolor{#087066}{I_3}\right|`,
    r`I_F=\left|\textcolor{#1d4e89}{62.42973}+\textcolor{#087066}{62.42973\mathopen{\angle}\underline{\quad 60^\circ\,}}\right|`
  ], book + "22 · סכום וקטורי של שני הזרמים הבריאים",
    step("למה הזווית היא 60 מעלות?",
      "אחרי ההצמדה של המופע השני לאדמה, שני המתחים הבריאים כלפי האדמה הם הפרשי מתח היוצאים מאותו קודקוד במשולש מתחי הקו. הזווית ביניהם 60 מעלות. שני הזרמים הקיבוליים מקדימים את המתחים באותו רבע סיבוב ולכן ההפרש נשמר.<svg role=\"img\" aria-label=\"שני זרמים של 62.43 אמפר בזווית של 60 מעלות זה לזה. הסכום הוא האלכסון בכיוון חוצה הזווית\" viewBox=\"0 0 300 174\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M37 87L148 23L141 32M148 23L137 24M37 87L148 151L141 142M148 151L137 150\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M37 87H259l-10 -6m10 6 -10 6\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M87 58Q103 87 87 116\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"37\" cy=\"87\" r=\"4\" fill=\"#19334f\"/><text x=\"181\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">62.43 A</text><text x=\"181\" y=\"157\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">62.43 A</text><text x=\"113\" y=\"79\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30°</text><text x=\"113\" y=\"105\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30°</text><text x=\"214\" y=\"78\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">108.13 A</text></svg>"),
    step("בוחרים ייחוס נוח במחשבון",
      "מחפשים רק את גודל הסכום. מותר לסובב את שני הזרמים יחד כך שהראשון יהיה בזווית אפס. מספר חיובי ללא סימן זווית מייצג בדיוק זאת.",
      r`I_1=62.42973\angle0^\circ\,A`,
      r`I_3=62.42973\angle60^\circ\,A`),
    step("מחברים לפני שלוקחים גודל",
      "בתצוגה קוטבית לוקחים את המספר שלפני הזווית. חיבור שני הגדלים ישירות היה נותן ערך גבוה מדי.",
      r`I_F=\lvert I_1+I_3\rvert\approx108.13\,A`));

  add(6, [
    r`I_{CT1}=\sqrt3\cdot \textcolor{#1d4e89}{I_C}`,
    r`I_{CT1}=\sqrt3\cdot \textcolor{#1d4e89}{36.04382}`
  ], book + "22 · קריאת שנאי הזרם במופע הבריא",
    step("משווים מתח לפני התקלה ואחריה",
      "כשהמופע השני נוגע באדמה, מתח המופע הראשון כלפי האדמה הוא המתח בין הראשון לשני. זה מתח קו מלא.",
      r`U_{1E}=24000\,V=\sqrt3 U_{ph}`),
    step("הקיבול והתדר נשארים קבועים",
      "לכן זרם הטעינה באותו מופע גדל ביחס שבו גדל המתח. שנאי המדידה הראשון מקיף מוליך יחיד.",
      r`\frac{I_{CT1}}{I_C}=\frac{2\pi f C U_{1E}}{2\pi f C U_{ph}}=\sqrt3`,
      r`I_{CT1}\approx\sqrt3\cdot36.04382\approx62.43\,A`));

  add(6, [
    r`I_{CT1}=2\pi\cdot \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C}\cdot \textcolor{#733b94}{U_{1E}}`,
    r`I_{CT1}=2\pi\cdot \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{8.28\cdot10^{-6}}\cdot \textcolor{#733b94}{24000}`
  ], book + "22 · השפעת סליל הכיבוי על המופע הבריא",
    step("בודקים מה מחובר לנקודת הכוכב",
      "הסליל מוסיף זרם בענף ההארקה. במודל האידיאלי, כל עוד המופע השני צמוד לאדמה, המתח על קיבול המופע הראשון נשאר 24 ק״ו.",
      r`I_{CT1}=U_{1E}/X_C,\quad X_C=1/(2\pi fC)`),
    step("מחשבים את הזרם שעובר בטבעת הראשונה",
      "הקיבול, המתח והתדר לא השתנו. הסליל יכול לקזז את הזרם בנקודת התקלה ובו בזמן להשאיר את זרם הטעינה במופע הבריא כפי שהיה.",
      r`I_{CT1}=2\pi f C U_{1E}\approx62.43\,A`));

  add(6, [
    r`\omega=2\pi f`
  ], book + "22 · תדירות זוויתית",
    step("ממירים סיבובים לרדיאנים",
      "הרץ אחד הוא מחזור בשנייה. מחזור שלם הוא שני פאי רדיאנים. לכן כופלים את מספר המחזורים בשנייה בשני פאי.",
      r`\omega=2\pi f`),
    step("מציבים את תדר הרשת שהונח",
      "אותה תדירות מופיעה בהיגב הקבל ובהיגב הסליל. בחישוב שומרים את פאי במחשבון.",
      r`\omega=2\pi\cdot50=100\pi\,\mathrm{rad/s}`));

  add(6, [
    r`\frac{U_{ph}}{\omega L}=3\omega C U_{ph}`,
    r`1=3\omega^2 C L`
  ], book + "22 · תנאי לפיצוי מלא של זרם התקלה",
    step("משווים שני גדלים מנוגדים בכיוון",
      "זרם הקבל מקדים וזרם הסליל מפגר ביחס לאותו מתח. כדי שיתקזזו במקום התקלה, זרם הסליל צריך להשתוות בגודל לזרם הקיבולי הכולל שחושב בסעיף ב׳.",
      r`I_L=\frac{U_{ph}}{\omega L},\quad I_{C,total}=3\omega C U_{ph}`),
    step("מצמצמים את המתח",
      "מחלקים את שני האגפים במתח המופע ומכפילים בהיגב הסליל. גורם תדירות אחד מגיע מהקבלים והשני מהסליל.",
      r`\frac1{\omega L}=3\omega C`,
      r`1=3\omega^2CL`));

  add(6, [
    r`L=\frac{1}{3(2\pi\cdot \textcolor{#1d4e89}{f})^2\cdot \textcolor{#087066}{C}}`,
    r`L=\frac{1}{3(2\pi\cdot \textcolor{#1d4e89}{50})^2\cdot \textcolor{#087066}{8.28\cdot10^{-6}}}`
  ], book + "22 · בידוד ההשראות של סליל הכיבוי",
    step("מתחילים מהשוואת הזרמים",
      "מחלקים את מתח המופע בהיגב הסליל ומשווים לזרם הקיבולי הכולל. אחרי צמצום מתח המופע וכפל בהיגב מתקבל הקשר הבא.",
      r`1=3\omega^2CL`),
    step("מחלקים בכל מה שכופל את ההשראות",
      "מציבים את הקיבול של מופע אחד בפאראד. האורכים כבר נכללו בו. מעלים בריבוע את כל הביטוי של התדירות הזוויתית.",
      r`L=\frac1{3\omega^2 C}=\frac1{3(2\pi f)^2 C}`,
      r`L\approx0.407895\,H\approx408\,mH`));

  add(6, [
    r`I_L=\frac{\textcolor{#1d4e89}{U_n}/\sqrt3}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{L}}`,
    r`I_L=\frac{\textcolor{#1d4e89}{24000}/\sqrt3}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.407895}}`
  ], book + "22 · בדיקה חוזרת בעזרת זרם הסליל",
    step("מוצאים את ההיגב באוהם",
      "הסליל מחובר בין נקודת הכוכב לאדמה. בתקלה ישירה, בהזנחת מפלי הקווים, גודל המתח עליו שווה למתח מופע.",
      r`X_L=2\pi fL\approx128.14\,\Omega`),
    step("מפעילים חוק אוהם ומשווים",
      "מחלקים את מתח המופע בהיגב. מקבלים את אותו גודל שחושב לזרם התקלה לפני הפיצוי. במודל ללא הפסדים הכיוונים מנוגדים והיתרה במקום התקלה מתאפסת.",
      r`I_L=\frac{24000/\sqrt3}{X_L}\approx108.13\,A`,
      r`\lvert I_{C,total}-I_L\rvert\approx0`));

  add(7, [
    r`t=\frac{\textcolor{#1d4e89}{J}}{\textcolor{#087066}{I}^2}`,
    r`t=\frac{\textcolor{#1d4e89}{30}}{\textcolor{#087066}{1}^2}`
  ], "שאלון 90624, עמ׳ 8, סעיף ג׳ · בדיקת היחידה המודפסת מול הגרף",
    step("מה מייצגת האות כאן?",
      "בשאלה מסמנים כך את גבול מכפלת ריבוע הזרם בזמן. עבור זרם יעיל קבוע אפשר להוציא את הריבוע מחוץ לאינטגרל. מחלקים בריבוע הזרם כדי למצוא זמן.",
      r`J=I^2t,\quad t=J/I^2`),
    step("מה מתקבל אם קוראים את היחידה כלשונה?",
      "אם מעלים את כל הקילו־אמפר בריבוע, מציבים גם את הזרם בקילו־אמפר. מתקבלות 30 שניות. זו בדיקת היחידה בלבד.",
      r`t=\frac{30\,(\mathrm{kA})^2s}{(1\,\mathrm{kA})^2}=30\,s`),
    step("למה עוצרים ובודקים?",
      "באותו זרם הקו האדום נמצא בין 10 ל־100 אלפיות השנייה. חישוב לפי החומר והחתך נותן כ־30 אלפיות השנייה. אין לראות ב־30 שניות זמן עמידה מתאים למוליך הזה."));

  add(7, [
    r`t=\left(\frac{\textcolor{#1d4e89}{k}\cdot \textcolor{#087066}{S}}{\textcolor{#733b94}{I}}\right)^2`,
    r`t=\left(\frac{\textcolor{#1d4e89}{115}\cdot \textcolor{#087066}{1.5}}{\textcolor{#733b94}{1000}}\right)^2`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10(א)–(ב), עמ׳ 375–376 · אומדן תרמי",
    step("קוראים את מקדם המוליך",
      "בטבלה בעמ׳ 376 בוחרים שורת נחושת ועמודת בידוד 70 מעלות עבור PVC רגיל. מקבלים 115. כופלים בחתך בממ״ר ומעלים את המכפלה בריבוע.",
      r`J_{lim}=(kS)^2=(115\cdot1.5)^2`,
      r`=29756.25\,\mathrm{A^2s}`),
    step("מחלקים בריבוע הזרם באמפר",
      "בזרם יעיל קבוע זמן ההגעה לגבול הוא הגבול התרמי חלקי ריבוע הזרם. התוצאה תואמת בקירוב את העקומה האדומה.",
      r`t=\frac{(kS)^2}{I^2}=\left(\frac{kS}{I}\right)^2`,
      r`t=\frac{29756.25}{1000^2}\approx0.02976\,s`),
    step("מה נדרש בבדיקת הגנה?",
      "זה אומדן לזמן העמידה של המוליך. בתחום הניתוק הקצר מעשירית שנייה בודקים את ערך המעבר של המפסק לפי תקנה 10(ב)."));

  add(7, [
    r`30\ (\mathrm{kA})^2\mathrm{s}=30\,000\,000\ \mathrm{A^2s}`
  ], "שאלון 90624, עמ׳ 8 · המרת קילו־אמפר בריבוע לאמפר בריבוע",
    step("בודקים על מה חלה החזקה",
      "כשיחידת הזרם כולה בריבוע, גם האלף שבתוכה בריבוע. מכפילים את גורם ההמרה בעצמו.",
      r`(1\,\mathrm{kA})^2=(1000\,A)^2=10^6\,A^2`),
    step("מחזירים את המקדם ואת השנייה",
      "כך מתקבלים שלושים מיליון ביחידות אמפר בריבוע כפול שנייה. זה ההסבר לפער מול הערך של כשלושים אלף שמתאים לגרף.",
      r`30\cdot10^6=30000000`));

  add(7, [
    r`30\cdot10^3\ \mathrm{A^2s}=30\,000\ \mathrm{A^2s}`,
    r`t\approx\frac{30000}{1000^2}=0.030\,\mathrm s`,
    r`0.030\,\mathrm s=30\,\mathrm{ms}`
  ], "שאלון 90624, עמ׳ 8 · הערך המתאים בקירוב לגרף ולחתך",
    step("משווים לגבול המחושב",
      "מהחומר ומהחתך מתקבל ערך קרוב לשלושים אלף אמפר בריבוע כפול שנייה. זה פירוש אפשרי לכוונת השאלה על סמך הגרף. הוא שונה מקריאת היחידה המודפסת כלשונה.",
      r`(115\cdot1.5)^2\approx30\cdot10^3`),
    step("משתמשים באמפר בשני הצדדים",
      "קילו־אמפר אחד הוא אלף אמפר. מחלקים בריבוע של אלף וממירים שניות לאלפיות השנייה בכפל באלף.",
      r`t\approx30000/1000^2=0.030\,s`,
      r`0.030\cdot1000=30\,ms`));

  add(7, [
    r`\int i^2(t)\,dt\ \lt\ k^2S^2`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10(ב), עמ׳ 376 · בדיקת הולם החום",
    step("למה מופיע אינטגרל?",
      "במהלך ניתוק הזרם הרגעי משתנה. מחלקים את הזמן למרווחים קצרים ומחברים את ריבוע הזרם בכל מרווח כפול משכו. האינטגרל מסמן את הסכום הזה עד תום הניתוק.",
      r`J_{pass}=\int_0^{t_{cut}}i^2(t)\,dt`),
    step("למה מופיע סימן קטן ממש?",
      "לפי הנוסח המודפס בתקנה 10(ב), בזמן קצר מעשירית שנייה או במפסק מגביל זרם קצר, ערך המעבר של המבטח צריך להיות קטן מגבול המוליך. בודקים את נתון היצרן לזרם הקצר הצפוי באותן יחידות.",
      r`J_{pass}<k^2S^2`,
      r`J_{pass}<29756.25\,\mathrm{A^2s}`));

  add(8, [
    r`\Phi=\textcolor{#1d4e89}{\eta}\cdot \textcolor{#087066}{P}`,
    r`\Phi=\textcolor{#1d4e89}{140}\cdot \textcolor{#087066}{135}`
  ], book + "19 · יעילות אורית של גוף אחד",
    step("קוראים את היחידה",
      "140 לומן לוואט פירושם שכל ואט של הספק פעיל נותן 140 לומן. ההספק כבר נתון בוואט, ולכן אפשר להשתמש בו ישירות.",
      r`\eta=\Phi/P,\quad\Phi=\eta P`),
    step("מתאימים את השטף לגרף",
      "כופלים ב־135 ואט לגוף אחד. ציר העוצמה בעקום מתייחס לאלף לומן ולכן מחלקים את השטף באלף.",
      r`\Phi=140\cdot135=18900\,lm`,
      r`\Phi=18.9\,klm`));

  add(8, [
    r`I_0=\textcolor{#1d4e89}{i_0}\cdot \textcolor{#087066}{\Phi_{\rm klm}}`,
    r`I_0=\textcolor{#1d4e89}{275}\cdot \textcolor{#087066}{18.9}`
  ], "איור 8ב בשאלון, עמ׳ 9 · המרת קריאה מהעקום לקנדלה",
    step("איפה קוראים את הערך הראשון?",
      "ממש מתחת לגוף הזווית מהאנך היא אפס. עוקבים מהמרכז כלפי מטה עד הקו הרציף. באיור קוראים בערך 275 קנדלה לכל אלף לומן.",
      r`i_0\approx275\,\mathrm{cd/klm}`),
    step("מכפילים במספר אלפי הלומן",
      "הגוף מפיק 18.9 אלפי לומן. היחידה של אלפי הלומן מצטמצמת ונשארת עוצמת אור בכיוון האנכי.",
      r`I_0\approx275\cdot18.9=5197.5\,cd`));

  add(8, [
    r`h=\sqrt{\frac{\textcolor{#1d4e89}{i_0}\cdot \textcolor{#087066}{\Phi_{\rm klm}}}{\textcolor{#733b94}{E_0}}}`,
    r`h=\sqrt{\frac{\textcolor{#1d4e89}{275}\cdot \textcolor{#087066}{18.9}}{\textcolor{#733b94}{108}}}`
  ], book + "19 · הצבה מתחת לגוף יחיד",
    step("מפשטים את נוסחת ההארה האופקית",
      "בנקודה שמתחת לגוף הזווית היא אפס, המרחק שווה לגובה והקוסינוס שווה לאחת. המדידה בשאלה מתייחסת לעמוד בודד.",
      r`E_0=\frac{I_0\cos^3 0^\circ}{h^2}=\frac{I_0}{h^2}`),
    step("מבודדים את הגובה",
      "כופלים בריבוע הגובה, מחלקים בהארה ולוקחים את השורש החיובי. את הגובה המלא שומרים לשאר הנקודות.",
      r`h^2=\frac{I_0}{E_0},\quad I_0=i_0\Phi_{klm}`,
      r`h\approx\sqrt{5197.5/108}\approx6.94\,m`));

  add(8, [
    r`\alpha_A=\tan^{-1}\left(\frac{\sqrt{\textcolor{#1d4e89}{x}^2+\textcolor{#087066}{y}^2}}{\textcolor{#733b94}{h}}\right)`,
    r`\alpha_A=\tan^{-1}\left(\frac{\sqrt{\textcolor{#1d4e89}{10}^2+\textcolor{#087066}{5}^2}}{\textcolor{#733b94}{6.93722}}\right)`
  ], "איור 8א בשאלון, עמ׳ 9 · שני משולשים למציאת הזווית במרכז",
    step("במבט על מוצאים מרחק אופקי",
      "מכל פינה למרכז עוברים חצי אורך וחצי רוחב. אלה שני ניצבים במישור המגרש.<svg role=\"img\" aria-label=\"מבט על. הנקודה A במרכז והנקודה B באמצע הצלע העליונה. מהפינה התחתונה עוברים עשרה מטרים לאורך ועשרה לרוחב עד B\" viewBox=\"0 0 300 174\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M40 39H256V147H40Z\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 39L148 93\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 147L148 39\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"256\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"40\" cy=\"147\" r=\"4\" fill=\"#19334f\"/><circle cx=\"256\" cy=\"147\" r=\"4\" fill=\"#19334f\"/><circle cx=\"148\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"148\" cy=\"93\" r=\"4\" fill=\"#19334f\"/><text x=\"148\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"26\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2</text><text x=\"26\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">3</text><text x=\"272\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1</text><text x=\"272\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">4</text><text x=\"148\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"148\" y=\"168\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">20 m</text><text x=\"276\" y=\"99\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">10 m</text></svg>",
      r`d_A=\sqrt{10^2+5^2}\approx11.18\,m`),
    step("במבט צד מוצאים זווית מהאנך",
      "הגובה ליד הזווית והמרחק האופקי מולה. מחלקים מרחק בגובה ומשתמשים בטנגנס הפוך במצב מעלות.<svg role=\"img\" aria-label=\"זווית ההארה נמדדת בראש העמוד בין האנך לבין הקרן. הגובה ליד הזווית, המרחק האופקי מולה והקרן היא היתר\" viewBox=\"0 0 300 169\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M48 17V137H258M48 124H61V137\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M48 17L258 137\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M48 58Q72 57 83 37\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"48\" cy=\"17\" r=\"4\" fill=\"#19334f\"/><circle cx=\"258\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><text x=\"25\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">h</text><text x=\"156\" y=\"158\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">d</text><text x=\"167\" y=\"70\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">r</text><text x=\"89\" y=\"72\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">α</text></svg>",
      r`\tan\alpha_A=d_A/h`,
      r`\alpha_A=\tan^{-1}(d_A/h)\approx58.18^\circ`));

  add(8, [
    r`E_A=\textcolor{#1d4e89}{n}\cdot\frac{\textcolor{#087066}{I_\alpha}\cdot\cos^3(\textcolor{#733b94}{\alpha})}{\textcolor{#994910}{h}^2}`,
    r`E_A=\textcolor{#1d4e89}{4}\cdot\frac{\textcolor{#087066}{(260\cdot18.9)}\cdot\cos^3(\textcolor{#733b94}{58.18^\circ})}{\textcolor{#994910}{6.93722}^2}`
  ], book + "19 · הארה במישור אופקי לפי איור 8ב",
    step("מאיפה מגיע הקוסינוס הראשון?",
      "לאורך הקרן ההארה קטנה לפי ריבוע המרחק האמיתי מהגוף. הפגיעה האלכסונית במישור האופקי מוסיפה גורם קוסינוס אחד.<svg role=\"img\" aria-label=\"זווית ההארה נמדדת בראש העמוד בין האנך לבין הקרן. הגובה ליד הזווית, המרחק האופקי מולה והקרן היא היתר\" viewBox=\"0 0 300 169\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M48 17V137H258M48 124H61V137\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M48 17L258 137\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M48 58Q72 57 83 37\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"48\" cy=\"17\" r=\"4\" fill=\"#19334f\"/><circle cx=\"258\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><text x=\"25\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">h</text><text x=\"156\" y=\"158\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">d</text><text x=\"167\" y=\"70\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">r</text><text x=\"89\" y=\"72\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">α</text></svg>",
      r`E_1=\frac{I_\alpha\cos\alpha}{r^2}`),
    step("מאיפה מגיעה החזקה השלישית?",
      "מחליפים את אורך הקרן בגובה חלקי קוסינוס. המרחק במכנה בריבוע ולכן מתקבלים עוד שני גורמי קוסינוס במונה.",
      r`\cos\alpha=h/r,\quad r=h/\cos\alpha`,
      r`E_1=\frac{I_\alpha\cos^3\alpha}{h^2}`),
    step("למה מכפילים בארבע?",
      "המרכז במרחק שווה מכל הפינות. בהנחת אותו עקום רציף לכל הכיוונים קוראים כ־260 בזווית שמצאנו ומכפילים בשטף באלפי לומן. ארבע התרומות שוות.",
      r`I_\alpha\approx260\cdot18.9\,cd`,
      r`E_A=4E_1\approx4\cdot14.965\approx59.9\,lx`));

  add(8, [
    r`\alpha_{12}=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{d_{12}}}{\textcolor{#087066}{h}}\right)`,
    r`\alpha_{12}=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{10}}{\textcolor{#087066}{6.93722}}\right)`
  ], "איור 8א בשאלון, עמ׳ 9 · המרחק מעמודים 1 ו־2",
    step("מוצאים את אמצע הצלע הארוכה",
      "הנקודה B נמצאת על אותה צלע כמו שני העמודים העליונים בתוכנית. המרחק לכל אחד מהם הוא חצי מ־20 מטר.<svg role=\"img\" aria-label=\"מבט על. הנקודה A במרכז והנקודה B באמצע הצלע העליונה. מהפינה התחתונה עוברים עשרה מטרים לאורך ועשרה לרוחב עד B\" viewBox=\"0 0 300 174\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M40 39H256V147H40Z\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 39L148 93\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 147L148 39\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"256\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"40\" cy=\"147\" r=\"4\" fill=\"#19334f\"/><circle cx=\"256\" cy=\"147\" r=\"4\" fill=\"#19334f\"/><circle cx=\"148\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"148\" cy=\"93\" r=\"4\" fill=\"#19334f\"/><text x=\"148\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"26\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2</text><text x=\"26\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">3</text><text x=\"272\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1</text><text x=\"272\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">4</text><text x=\"148\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"148\" y=\"168\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">20 m</text><text x=\"276\" y=\"99\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">10 m</text></svg>",
      r`d_{12}=20/2=10\,m`),
    step("עוברים לזווית ליד ראש העמוד",
      "במבט צד הניצב מול הזווית הוא המרחק האופקי. הניצב שלידה הוא הגובה. בעקום הרציף קוראים בזווית הזאת כ־270 קנדלה לאלף לומן.",
      r`\alpha_{12}=\tan^{-1}(10/h)\approx55.25^\circ`));

  add(8, [
    r`\alpha_{34}=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{d_{34}}}{\textcolor{#087066}{h}}\right)`,
    r`\alpha_{34}=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{\sqrt{10^2+10^2}}}{\textcolor{#087066}{6.93722}}\right)`
  ], "איור 8א בשאלון, עמ׳ 9 · המרחק מעמודים 3 ו־4",
    step("מוצאים את האלכסון במבט על",
      "כדי להגיע מהפינות הנגדיות אל B עוברים חצי אורך ואת מלוא הרוחב. שני המרחקים שווים במקרה הזה לעשרה מטרים.<svg role=\"img\" aria-label=\"מבט על. הנקודה A במרכז והנקודה B באמצע הצלע העליונה. מהפינה התחתונה עוברים עשרה מטרים לאורך ועשרה לרוחב עד B\" viewBox=\"0 0 300 174\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M40 39H256V147H40Z\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 39L148 93\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M40 147L148 39\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"256\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"40\" cy=\"147\" r=\"4\" fill=\"#19334f\"/><circle cx=\"256\" cy=\"147\" r=\"4\" fill=\"#19334f\"/><circle cx=\"148\" cy=\"39\" r=\"4\" fill=\"#19334f\"/><circle cx=\"148\" cy=\"93\" r=\"4\" fill=\"#19334f\"/><text x=\"148\" y=\"26\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"26\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2</text><text x=\"26\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">3</text><text x=\"272\" y=\"43\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1</text><text x=\"272\" y=\"151\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">4</text><text x=\"148\" y=\"86\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"148\" y=\"168\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">20 m</text><text x=\"276\" y=\"99\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">10 m</text></svg>",
      r`d_{34}=\sqrt{10^2+10^2}\approx14.14\,m`),
    step("מחשבים את הזווית מהאנך",
      "הגובה נשאר זהה והמרחק האופקי גדל, לכן גם הזווית גדלה. בזווית הזאת קוראים בקו הרציף כ־260 קנדלה לאלף לומן.",
      r`\alpha_{34}=\tan^{-1}(d_{34}/h)\approx63.87^\circ`));

  add(8, [
    r`E_B=\frac{2\cdot \textcolor{#087066}{\Phi_{\rm klm}}\left(\begin{aligned}&\textcolor{#1d4e89}{i_{12}\cos^3(\alpha_{12})}\\&{}+\textcolor{#733b94}{i_{34}\cos^3(\alpha_{34})}\end{aligned}\right)}{\textcolor{#994910}{h}^2}`,
    r`E_B=\frac{2\cdot \textcolor{#087066}{18.9}\left(\begin{aligned}&\textcolor{#1d4e89}{270\cos^3(55.25^\circ)}\\&{}+\textcolor{#733b94}{260\cos^3(63.87^\circ)}\end{aligned}\right)}{\textcolor{#994910}{6.93722}^2}`
  ], book + "19 · חיבור הארות משני זוגות לפי איורים 8א–ב",
    step("מחשבים את התרומה של כל זוג",
      "לכל זוג שני עמודים באותו מרחק מהנקודה. כופלים בשתיים את תרומת הגוף הבודד לפי הזווית והקריאה של אותו זוג. כאן השטף באלפי לומן.",
      r`E_{12}=\frac{2\cdot270\Phi_{klm}\cos^3\alpha_{12}}{h^2}`,
      r`E_{34}=\frac{2\cdot260\Phi_{klm}\cos^3\alpha_{34}}{h^2}`),
    step("מוציאים את הגורמים המשותפים",
      "בשני הביטויים יש אותו שטף, אותו גובה ואותו גורם שתיים. מוציאים אותם מחוץ לסוגריים ומחברים את ההארות. הזוג הרחוק תורם פחות בגלל המרחק וזווית הפגיעה.",
      r`E_{12}\approx39.27\,lx,\quad E_{34}\approx17.44\,lx`,
      r`E_B=E_{12}+E_{34}\approx56.7\,lx`),
    step("עד כמה התוצאה מדויקת?",
      "הקריאות מהגרף משוערות. החישוב מניח שהקו הרציף מתאים לכיוונים הנבדקים. אם כיוון ההתקנה ידוע, בוחרים את מישור המדידה המתאים לכל קרן."));

  return papers;
}
