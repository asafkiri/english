// Reviewed explanations for questions 1–3 of Spring 2026 B.
// The caller restricts each original equation to its own stable question ID.
export function addSpringB26Networks({add, book, card, step}) {
  const r = String.raw;
  const split = '<svg role="img" aria-label="עומס B מרוחק 30 מטר ממקור A ו־140 מטר ממקור E. חלקו של מקור A נקבע לפי המרחק הנגדי, 140 מתוך 170 מטר." viewBox="0 0 320 126" style="display:block;width:100%;max-width:21rem;margin:.7rem auto" fill="currentColor" text-anchor="middle" font-size="16">' +
    '<path d="M28 42H292M28 60V73H78V60" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<path d="M78 60V73H292V60M78 42H292" fill="none" stroke="var(--teal)" stroke-width="3"/>' +
    '<circle cx="28" cy="42" r="4"/><circle cx="78" cy="42" r="4"/><circle cx="292" cy="42" r="4"/>' +
    '<text direction="ltr" x="28" y="26">A</text><text direction="ltr" x="78" y="26">B</text><text direction="ltr" x="292" y="26">E</text>' +
    '<text direction="ltr" x="53" y="96">30 m</text><text direction="ltr" x="185" y="96">140 m</text>' +
    '<text direction="ltr" x="160" y="120">B → E = 140 m</text></svg>';

  add([
    [1, r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`],
    [1, r`\rho=\frac1{58}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`]
  ], card(book + '6 · נחושת, מול נתון מפורש בשאלון עמ׳ 2',
    step('התנגדות סגולית',
      'בשאלון נתון במפורש 1 חלקי 58. זה הערך שנציב בכל הסעיפים.',
      r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`) +
    step('למה מופיע גם 57?',
      'בשורה הראשונה מוצג הערך הכללי בנוסחאון להשוואה. בשורה השנייה מופיע נתון השאלה, שגובר עליו.',
      r`\rho=\frac1{58}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`)));

  add([
    [1, r`U_{line}=\sqrt3\cdot U_{ph}`],
    [1, r`U_{ph}=\frac{U_{line}}{\sqrt3}=\frac{400}{\sqrt3}\approx230.94\,\mathrm V`]
  ], card(book + '3 · כוכב סימטרי, מתחים שלובים',
    step('איזה מתח נתון?',
      'המתח הנקוב 400 וולט הוא המתח בין שני מופעים. בייצוג כוכב מאוזן מתח המופע קטן ממנו פי שורש שלוש.',
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
    step('מחלקים את שני האגפים בשורש שלוש',
      'בנוסחה התלת־מופעית הבאה מציבים ישירות את המתח השלוב 400 וולט.',
      r`U_{ph}=\frac{U_{line}}{\sqrt3}=\frac{400}{\sqrt3}\approx230.94\,\mathrm V`)));

  add([
    [1, r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [1, r`P_B=20\cdot1000=20000\,\mathrm W`]
  ], card(book + '20 · זרם תלת־מופעי לפי ההספק',
    step('בוחרים את השבר לפי הנתון',
      'הנוסחאון מציג את הקשר בעומס מרבי. כאן משתמשים באותו קשר בנקודת העבודה הנתונה לכל צרכן. אין נתון על שיא שנתי.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`) +
    step('מכינים את ההצבה',
      'ב־B נתון הספק פעיל בקילוואט, לכן ממירים לוואט ומציבים עם מקדם ההספק. ב־D נתון הספק מדומה ולכן אפשר להשתמש ישירות בשבר הימני.',
      r`P_B=20\cdot1000=20000\,\mathrm W`)));

  add([
    [1, r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`],
    [1, r`\lvert S_B\rvert=\frac{20000}{0.8}=25000\,\mathrm{VA}`]
  ], card(book + '6 · הספק מרוכב',
    step('קושרים את שני השברים בעמ׳ 20',
      'לפי עמ׳ 6 קוראים את הגודל לפני סימן הזווית. משתמשים בשבר עם ההספק הפעיל כי זה הנתון ב־B.',
      r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`) +
    step('למה מחלקים ב־0.8?',
      'ההספק הפעיל הוא 80 אחוז מגודל ההספק המדומה. ההצבה בשני השברים בעמ׳ 20 נותנת אותו זרם.',
      r`\lvert S_B\rvert=\frac{20000}{0.8}=25000\,\mathrm{VA}`)));

  add([
    [1, r`I_B=\frac{20000}{\sqrt3\cdot400\cdot0.8}`],
    [1, r`I_B=\frac{25000}{\sqrt3\cdot400}`],
    [1, r`I_B\approx36.08439\,\mathrm A`]
  ], card(book + '20 · גודל זרם B',
    step('מציבים לפי ההספק הפעיל',
      'כותבים בסוגריים את כל המכנה. המתח השלוב כבר נמצא בנוסחה עם הגורם שורש שלוש.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`I_B=\frac{20000}{\sqrt3\cdot400\cdot0.8}`) +
    step('בדיקה לפי ההספק המדומה',
      'עם 25,000 וולט־אמפר מציבים בשבר הימני. מקדם ההספק כבר הובא בחשבון.',
      r`I_B=\frac{25000}{\sqrt3\cdot400}`,
      r`I_B\approx36.08439\,\mathrm A`)));

  add([
    [1, r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`],
    [1, r`I_a=I\cdot\cos\varphi^\circ`],
    [1, r`I_r=I\cdot\sin\varphi^\circ`]
  ], card(book + '6 · נוסחאות כלליות, זרמים',
    step('מהיכן בא הסימן?',
      'מתח המופע הוא הייחוס. בעומס השראי L הזרם מפגר, ולכן לוקחים מינוס. בעומס קיבולי C הזרם מקדים, ולכן לוקחים פלוס.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`) +
    step('ממירים רכיבים',
      'הקוסינוס נותן את הרכיב הפעיל והסינוס נותן את גודל הרכיב ההיגבי. את הסימן מציבים פעם אחת לפי סוג העומס.',
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`I_r=I\cdot\sin\varphi^\circ`)));

  add([
    [1, r`\varphi_B=\cos^{-1}(0.8)\approx 36.86990^\circ`],
    [1, r`\overline I_B\approx 36.08439\angle(- 36.86990^\circ)`],
    [1, r`I_{aB}\approx 36.08439\cdot 0.8\approx 28.86751\,\mathrm A`],
    [1, r`I_{rB}\approx 36.08439\cdot\sin 36.86990^\circ\approx 21.65064\,\mathrm A`],
    [1, r`\overline I_B\approx(28.87 - j21.65)\,\mathrm A`]
  ], card(book + '6 · רכיבי הזרם ב־B',
    step('מחלצים את גודל הזווית',
      'משתמשים בגודל הזרם שחושב לפי 20 קילוואט. מפעילים קוסינוס הפוך במצב מעלות על 0.8.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`I_r=I\cdot\sin\varphi^\circ`,
      r`\varphi_B=\cos^{-1}(0.8)\approx 36.86990^\circ`,
      r`\overline I_B\approx 36.08439\angle(- 36.86990^\circ)`) +
    step('מציבים את הרכיבים',
      'הצרכן השראי. כותבים מינוס לפני j. שומרים את התוצאה המלאה להמשך.',
      r`I_{aB}\approx 36.08439\cdot 0.8\approx 28.86751\,\mathrm A`,
      r`I_{rB}\approx 36.08439\cdot\sin 36.86990^\circ\approx 21.65064\,\mathrm A`,
      r`\overline I_B\approx(28.87 - j21.65)\,\mathrm A`)));

  add([
    [1, r`S_D=40\cdot1000=40000\,\mathrm{VA}`],
    [1, r`I_D=\frac{40000}{\sqrt3\cdot400}`],
    [1, r`I_D\approx57.73503\,\mathrm A`]
  ], card(book + '20 · גודל זרם D',
    step('קוראים את היחידות',
      'ב־D נתון גודל הספק מדומה. ממירים קילו־וולט־אמפר לוולט־אמפר.',
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`S_D=40\cdot1000=40000\,\mathrm{VA}`) +
    step('משתמשים בשבר הימני',
      'מקדם ההספק 0.87 ישמש למציאת הזווית בלבד. בעיגול לשתי ספרות גודל הזרם הוא 57.74 אמפר.',
      r`I_D=\frac{40000}{\sqrt3\cdot400}`,
      r`I_D\approx57.73503\,\mathrm A`)));

  add([
    [1, r`\varphi_D=\cos^{-1}(0.87)\approx 29.54136^\circ`],
    [1, r`\overline I_D\approx 57.73503\angle(- 29.54136^\circ)`],
    [1, r`I_{aD}\approx 57.73503\cdot 0.87\approx 50.22947\,\mathrm A`],
    [1, r`I_{rD}\approx 57.73503\cdot\sin 29.54136^\circ\approx 28.46635\,\mathrm A`],
    [1, r`\overline I_D\approx(50.23 - j28.47)\,\mathrm A`]
  ], card(book + '6 · רכיבי הזרם ב־D',
    step('מחלצים את גודל הזווית',
      'מקדם ההספק נדרש בשלב הזה. מפעילים קוסינוס הפוך במצב מעלות על 0.87.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`I_r=I\cdot\sin\varphi^\circ`,
      r`\varphi_D=\cos^{-1}(0.87)\approx 29.54136^\circ`,
      r`\overline I_D\approx 57.73503\angle(- 29.54136^\circ)`) +
    step('מציבים את הרכיבים',
      'הצרכן השראי. כותבים מינוס לפני j. שומרים את התוצאה המלאה להמשך.',
      r`I_{aD}\approx 57.73503\cdot 0.87\approx 50.22947\,\mathrm A`,
      r`I_{rD}\approx 57.73503\cdot\sin 29.54136^\circ\approx 28.46635\,\mathrm A`,
      r`\overline I_D\approx(50.23 - j28.47)\,\mathrm A`)));

  add([
    [1, r`\varphi_G=\cos^{-1}(0.707)\approx 45.00865^\circ`],
    [1, r`\overline I_G\approx 10\angle(+ 45.00865^\circ)`],
    [1, r`I_{aG}\approx 10\cdot 0.707\approx 7.07000\,\mathrm A`],
    [1, r`I_{rG}\approx 10\cdot\sin 45.00865^\circ\approx 7.07214\,\mathrm A`],
    [1, r`\overline I_G\approx(7.07 + j7.07)\,\mathrm A`]
  ], card(book + '6 · רכיבי הזרם ב־G',
    step('מחלצים את גודל הזווית',
      'נתון זרם של 10 אמפר. לזווית שומרים את הערך לפי 0.707. מפעילים קוסינוס הפוך במצב מעלות על 0.707.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`I_r=I\cdot\sin\varphi^\circ`,
      r`\varphi_G=\cos^{-1}(0.707)\approx 45.00865^\circ`,
      r`\overline I_G\approx 10\angle(+ 45.00865^\circ)`) +
    step('מציבים את הרכיבים',
      'רק הצרכן G קיבולי ולכן רכיבו המדומה חיובי. שומרים את התוצאה המלאה להמשך.',
      r`I_{aG}\approx 10\cdot 0.707\approx 7.07000\,\mathrm A`,
      r`I_{rG}\approx 10\cdot\sin 45.00865^\circ\approx 7.07214\,\mathrm A`,
      r`\overline I_G\approx(7.07 + j7.07)\,\mathrm A`)));

  add([
    [1, r`\varphi_H=\cos^{-1}(0.85)\approx 31.78833^\circ`],
    [1, r`\overline I_H\approx 15\angle(- 31.78833^\circ)`],
    [1, r`I_{aH}\approx 15\cdot 0.85\approx 12.75000\,\mathrm A`],
    [1, r`I_{rH}\approx 15\cdot\sin 31.78833^\circ\approx 7.90174\,\mathrm A`],
    [1, r`\overline I_H\approx(12.75 - j7.90)\,\mathrm A`]
  ], card(book + '6 · רכיבי הזרם ב־H',
    step('מחלצים את גודל הזווית',
      'נתון זרם של 15 אמפר. הצרכן נמצא בקצה הענף. מפעילים קוסינוס הפוך במצב מעלות על 0.85.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`I_r=I\cdot\sin\varphi^\circ`,
      r`\varphi_H=\cos^{-1}(0.85)\approx 31.78833^\circ`,
      r`\overline I_H\approx 15\angle(- 31.78833^\circ)`) +
    step('מציבים את הרכיבים',
      'הצרכן השראי. כותבים מינוס לפני j. שומרים את התוצאה המלאה להמשך.',
      r`I_{aH}\approx 15\cdot 0.85\approx 12.75000\,\mathrm A`,
      r`I_{rH}\approx 15\cdot\sin 31.78833^\circ\approx 7.90174\,\mathrm A`,
      r`\overline I_H\approx(12.75 - j7.90)\,\mathrm A`)));

  add([
    [1, r`\overline I_{GH}=\overline I_H\approx(12.75-j7.90174)\,\mathrm A`],
    [1, r`\overline I_{CG}=\overline I_G+\overline I_{GH}`],
    [1, r`\begin{aligned}\overline I_{CG}&\approx(7.07+j7.07214)\\&\quad+(12.75-j7.90174)\end{aligned}`],
    [1, r`\overline I_{CG}\approx(19.82-j0.82960)\,\mathrm A`]
  ], card(book + '8 · זרמים ברשת, יישום חוק הזרמים של קירכהוף',
    step('מתחילים ב־H',
      'אחרי G נשאר רק הצרכן H. לפני הפיצול ב־G זורם סכום זרמי שני הצרכנים.',
      r`\overline I_{GH}=\overline I_H\approx(12.75-j7.90174)\,\mathrm A`,
      r`\overline I_{CG}=\overline I_G+\overline I_{GH}`) +
    step('מחברים לפי רכיבים',
      'החלקים הממשיים מתחברים. החלק המדומה של G חיובי ושל H שלילי ולכן הם כמעט מתקזזים. זהו העומס השקול בנקודה C.',
      r`\begin{aligned}\overline I_{CG}&\approx(7.07+j7.07214)\\&\quad+(12.75-j7.90174)\end{aligned}`,
      r`\overline I_{CG}\approx(19.82-j0.82960)\,\mathrm A`)));

  add([
    [1, r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`],
    [1, r`\sum l_i=30+25+35+80=170\,\mathrm m`],
    [1, r`l_{BE}=25+35+80=140\,\mathrm m`],
    [1, r`l_{CE}=35+80=115\,\mathrm m`],
    [1, r`l_{DE}=80\,\mathrm m`]
  ], card(book + '8 · שני מקורות, חומר וחתך אחידים',
    step('מתאימים את האותיות לשרטוט',
      'המקורות U₁ ו־U₂ בנוסחאון הם A ו־E כאן. שלושת העומסים המסומנים שם A, B, C הם כאן B, הענף ב־C ו־D בהתאמה.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`) +
    step('למה מודדים עד E?',
      'לתרומה של מקור A משתמשים במרחק הנגדי עד E. למשל ב־B המקדם הוא 140 חלקי 170. במכנה יש רק את הקו בין המקורות. את הענף כבר ייצגנו באמצעות הזרם ב־CG.',
      r`\sum l_i=30+25+35+80=170\,\mathrm m`,
      r`l_{BE}=25+35+80=140\,\mathrm m`,
      r`l_{CE}=35+80=115\,\mathrm m`,
      r`l_{DE}=80\,\mathrm m`), split));

  add([
    [1, r`\overline I_{AB}=\frac{\begin{gathered}\overline I_B\cdot(25+35+80)\\{}+\overline I_{CG}\cdot(35+80)\\{}+\overline I_D\cdot80\end{gathered}}{30+25+35+80}+I_0`],
    [1, r`\overline I_{AB}\approx\frac{\begin{gathered}(28.86751\!-\!j21.65064)\!\cdot\! 140\\{}+(19.82\!-\!j0.82960)\!\cdot\! 115\\{}+(50.22947\!-\!j28.46635)\!\cdot\! 80\end{gathered}}{170}+I_0`],
    [1, r`\overline I_{AB}\approx\frac{10339.10976-j5403.80182}{170}+I_0`],
    [1, r`\overline I_{AB}\approx(60.81829-j31.78707)+I_0`]
  ], card(book + '8 · הצבה בנוסחה לפי אורכים',
    step('למה בוחרים פלוס?',
      'המתח ב־A גבוה מב־E. הזרם המשלים מצטרף לזרם שמספק A בכיוון שבחרנו.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
      r`\overline I_{AB}=\frac{\begin{gathered}\overline I_B\cdot(25+35+80)\\{}+\overline I_{CG}\cdot(35+80)\\{}+\overline I_D\cdot80\end{gathered}}{30+25+35+80}+I_0`) +
    step('מחשבים תחילה את השבר',
      'במחשבון מקיפים כל זרם מרוכב בסוגריים, מכפילים במרחקו עד E, מחברים ומחלקים את הסכום ב־170. התוצאה היא תרומת העומסים באמפר. את הזרם המשלים מוסיפים פעם אחת.',
      r`\overline I_{AB}\approx\frac{\begin{gathered}(28.86751\!-\!j21.65064)\!\cdot\! 140\\{}+(19.82\!-\!j0.82960)\!\cdot\! 115\\{}+(50.22947\!-\!j28.46635)\!\cdot\! 80\end{gathered}}{170}+I_0`,
      r`\overline I_{AB}\approx\frac{10339.10976-j5403.80182}{170}+I_0`,
      r`\overline I_{AB}\approx(60.81829-j31.78707)+I_0`), split));

  add([
    [1, r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`],
    [1, r`R_\Sigma=\frac{1/58}{16}\cdot(30+25+35+80)`],
    [1, r`R_\Sigma=\frac{170}{58\cdot16}\,\Omega\approx0.183190\,\Omega`]
  ], card(book + '8 · התנגדות הקו',
    step('מחשבים התנגדות למופע אחד',
      'A במכנה מסמן שטח חתך. בקו הראשי שטח החתך הוא 16 ממ״ר לכל אורכו.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`) +
    step('שומרים את השבר',
      'רק 170 המטרים בין A ל־E משתתפים בזרם המשלים. אין להוסיף את ההסתעפות.',
      r`R_\Sigma=\frac{1/58}{16}\cdot(30+25+35+80)`,
      r`R_\Sigma=\frac{170}{58\cdot16}\,\Omega\approx0.183190\,\Omega`)));

  add([
    [1, r`X_\Sigma=X_0\cdot\sum l_i`],
    [1, r`X_\Sigma=0\cdot170=0\,\Omega`],
    [1, r`Z_\Sigma=R_\Sigma+jX_\Sigma`],
    [1, r`Z_\Sigma=\left(\frac{170}{58\cdot16}+j0\right)\Omega`]
  ], card(book + '8 · היגב ועכבה',
    step('מתרגמים את הנתון',
      'היגב המוליכים זניח ולכן מציבים אפס.',
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`X_\Sigma=0\cdot170=0\,\Omega`) +
    step('מוסיפים את החלק המדומה',
      'העכבה כאן ממשית. עדיין יש זרמים מדומים שמקורם בעומסים.',
      r`Z_\Sigma=R_\Sigma+jX_\Sigma`,
      r`Z_\Sigma=\left(\frac{170}{58\cdot16}+j0\right)\Omega`)));

  add([
    [1, r`\begin{aligned}I_0&=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+\!Z_{AB}\!+\!Z_{BC}\!+\!Z_{CU2})}\\&=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{aligned}`],
    [1, r`U_{high}-U_{low}=402-400=2\,\mathrm V`],
    [1, r`I_0=\frac{402-400}{\sqrt3\cdot\frac{170}{58\cdot16}}`],
    [1, r`I_0\approx6.30331\,\mathrm A`]
  ], card(book + '8 · זרם משלים ברשת תלת־פאזית',
    step('איזה מתח גבוה יותר?',
      'מציבים 402 פחות 400 במונה. הגורם שורש שלוש במכנה כבר מתאים את הפרש המתחים השלובים לחישוב למופע.',
      r`\begin{aligned}I_0&=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+\!Z_{AB}\!+\!Z_{BC}\!+\!Z_{CU2})}\\&=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{aligned}`,
      r`U_{high}-U_{low}=402-400=2\,\mathrm V`) +
    step('קובעים את הכיוון',
      'הזרם המשלים זורם מ־A ל־E. בהנחת מקורות באותו מופע וכשהיגב הקו זניח כל התרומה ממשית.',
      r`I_0=\frac{402-400}{\sqrt3\cdot\frac{170}{58\cdot16}}`,
      r`I_0\approx6.30331\,\mathrm A`)));

  add([
    [1, r`\begin{aligned}\overline I_{AB}&\approx(60.81829-j31.78707)\\&\quad+6.30331\end{aligned}`],
    [1, r`\overline I_{AB}\approx(67.12-j31.79)\,\mathrm A`]
  ], card(book + '8 · זרם המקור הראשון',
    step('חוזרים לנוסחת האורכים',
      'מציבים את הזרם המשלים במקום הסימון שנשאר ליד השבר.',
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
      r`\begin{aligned}\overline I_{AB}&\approx(60.81829-j31.78707)\\&\quad+6.30331\end{aligned}`) +
    step('מחברים פעם אחת',
      'הרכיב הממשי גדל. הרכיב המדומה נשאר כפי שהיה.',
      r`\overline I_{AB}\approx(67.12-j31.79)\,\mathrm A`)));

  add([
    [1, r`\overline I_{BC}=\overline I_{AB}-\overline I_{B}`],
    [1, r`\begin{aligned}\overline I_{BC}&\approx(67.12160-j31.78707)\\&\quad-(28.86751-j21.65064)\end{aligned}`],
    [1, r`\overline I_{BC}\approx(38.25-j10.14)\,\mathrm A`]
  ], card(book + '8 · זרמים ברשת, יישום חוק הזרמים של קירכהוף',
    step('מאזן בצומת B',
      'מהזרם בקטע AB מחסרים את הזרם של הצרכן B.',
      r`\overline I_{BC}=\overline I_{AB}-\overline I_{B}`) +
    step('מחסרים סוגריים',
      'מחסרים ממשי מממשי ומדומה ממדומה. כשמחסרים רכיב מדומה שלילי מקבלים תוספת חיובית.',
      r`\begin{aligned}\overline I_{BC}&\approx(67.12160-j31.78707)\\&\quad-(28.86751-j21.65064)\end{aligned}`,
      r`\overline I_{BC}\approx(38.25-j10.14)\,\mathrm A`)));

  add([
    [1, r`\overline I_{CD}=\overline I_{BC}-\overline I_{CG}`],
    [1, r`\begin{aligned}\overline I_{CD}&\approx(38.25409-j10.13643)\\&\quad-(19.82-j0.82960)\end{aligned}`],
    [1, r`\overline I_{CD}\approx(18.43-j9.31)\,\mathrm A`]
  ], card(book + '8 · זרמים ברשת, יישום חוק הזרמים של קירכהוף',
    step('מאזן בצומת C',
      'מהזרם בקטע BC מחסרים את הזרם בענף CG.',
      r`\overline I_{CD}=\overline I_{BC}-\overline I_{CG}`) +
    step('מחסרים סוגריים',
      'מחסרים ממשי מממשי ומדומה ממדומה. כשמחסרים רכיב מדומה שלילי מקבלים תוספת חיובית.',
      r`\begin{aligned}\overline I_{CD}&\approx(38.25409-j10.13643)\\&\quad-(19.82-j0.82960)\end{aligned}`,
      r`\overline I_{CD}\approx(18.43-j9.31)\,\mathrm A`)));

  add([
    [1, r`\overline I_{DE}=\overline I_{CD}-\overline I_{D}`],
    [1, r`\begin{aligned}\overline I_{DE}&\approx(18.43409-j9.30683)\\&\quad-(50.22947-j28.46635)\end{aligned}`],
    [1, r`\overline I_{DE}\approx(-31.80+j19.16)\,\mathrm A`]
  ], card(book + '8 · זרמים ברשת, יישום חוק הזרמים של קירכהוף',
    step('מאזן בצומת D',
      'מהזרם בקטע CD מחסרים את הזרם של הצרכן D.',
      r`\overline I_{DE}=\overline I_{CD}-\overline I_{D}`) +
    step('מחסרים סוגריים',
      'מחסרים ממשי מממשי ומדומה ממדומה. התוצאה השלילית ברכיב הפעיל מראה שההזנה בפועל מגיעה מ־E.',
      r`\begin{aligned}\overline I_{DE}&\approx(18.43409-j9.30683)\\&\quad-(50.22947-j28.46635)\end{aligned}`,
      r`\overline I_{DE}\approx(-31.80+j19.16)\,\mathrm A`)));

  add([
    [1, r`I_{U1}+I_{U2}=I_A+I_B+I_C`],
    [1, r`\overline I_{ED}=-\overline I_{DE}`],
    [1, r`\overline I_{ED}\approx(31.79539-j19.15952)\,\mathrm A`],
    [1, r`\overline I_{CD}+\overline I_{ED}=\overline I_D`],
    [1, r`\begin{aligned}\overline I_D&\approx(18.43409-j9.30683)\\&\quad+(31.79539-j19.15952)\\&\approx(50.23-j28.47)\,\mathrm A\end{aligned}`],
    [1, r`\overline I_{AB}+\overline I_{ED}=\overline I_B+\overline I_{CG}+\overline I_D`],
    [1, r`\overline I_{\rm sum}\approx(98.91699-j50.94659)\,\mathrm A`]
  ], card(book + '8 · זרמים ברשת',
    step('הופכים את חץ הקטע האחרון',
      'בעמ׳ 8 שני זרמי המקורות פונים פנימה. לכן הופכים את סימני שני הרכיבים של DE ומקבלים ED.',
      r`I_{U1}+I_{U2}=I_A+I_B+I_C`,
      r`\overline I_{ED}=-\overline I_{DE}`,
      r`\overline I_{ED}\approx(31.79539-j19.15952)\,\mathrm A`) +
    step('בדיקה מקומית ובדיקה כוללת',
      'בצומת D שני הזרמים הנכנסים נותנים את זרם הצרכן. ברשת כולה סכום שני זרמי המקורות שווה לסכום שלושת זרמי העומסים, כשהענף נספר פעם אחת.',
      r`\overline I_{CD}+\overline I_{ED}=\overline I_D`,
      r`\begin{aligned}\overline I_D&\approx(18.43409-j9.30683)\\&\quad+(31.79539-j19.15952)\\&\approx(50.23-j28.47)\,\mathrm A\end{aligned}`,
      r`\overline I_{AB}+\overline I_{ED}=\overline I_B+\overline I_{CG}+\overline I_D`,
      r`\overline I_{\rm sum}\approx(98.91699-j50.94659)\,\mathrm A`)));

  add([
    [1, r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`],
    [1, r`X_L=0\quad\Rightarrow\quad X_L\cdot\sin\varphi=0`]
  ], card(book + '6 · סעיף 2.1, קטע תלת־מופעי',
    step('מזהים את רכיבי המפל',
      'בקירוב מפל אורכי וכשהיגב הקו זניח, רק הרכיב הפעיל של הזרם תורם למפל.',
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`) +
    step('מציבים את היגב הקו',
      'איפוס ההיגב מאפס את האיבר עם הסינוס. נשתמש בטבלה בעמ׳ 7 שמציגה את המפל ישירות בעזרת זרמי הקטעים ואורכיהם.',
      r`X_L=0\quad\Rightarrow\quad X_L\cdot\sin\varphi=0`)));

  add([
    [1, r`\Delta U=\Delta U_a+\Delta U_r`],
    [1, r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`],
    [1, r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`],
    [1, r`\Delta U_r=\frac{\sqrt3\cdot0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i=0`]
  ], card(book + '7 · מפל מתח בוולטים, תלת־פאזית, זרמי קטעים',
    step('בוחרים בטבלה העליונה',
      'בוחרים בשורת זרמי קטעים ברשת תלת־פאזית. לוקחים את שני הטורים בוולטים ומשתמשים באורכים במטרים.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`) +
    step('מחשבים את המפל ההיגבי',
      'לפי הנתון מזניחים את היגב המוליכים ליחידת אורך. גם כשהזרם מרוכב, תרומת ההיגב למפל כאן היא אפס.',
      r`\Delta U_r=\frac{\sqrt3\cdot0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i=0`)));

  add([
    [1, r`I_{a,AB}\approx74.26794\cdot\cos\varphi_{AB}`],
    [1, r`I_{a,AB}=\operatorname{Re}(\overline I_{AB})\approx67.12160\,\mathrm A`]
  ], card(book + '6 · חלק אקטיבי של הזרם',
    step('מוצאים את ההיטל',
      'בזרם המלבני המספר שלפני החלק המדומה הוא כבר גודל הזרם כפול קוסינוס הזווית שלו, עם הסימן המתאים לכיוון הייחוס.',
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`I_r=I\cdot\sin\varphi^\circ`,
      r`I_{a,AB}\approx74.26794\cdot\cos\varphi_{AB}`) +
    step('מדגימים בקטע AB',
      'לכן לוקחים 67.12160 אמפר ישירות מסעיף א׳. כפל נוסף במקדם ההספק היה מכניס אותו פעמיים.',
      r`I_{a,AB}=\operatorname{Re}(\overline I_{AB})\approx67.12160\,\mathrm A`)));

  add([
    [1, r`\begin{aligned}\Delta U_{AB}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 67.12160\cdot 30+0\end{aligned}`],
    [1, r`\Delta U_{AB}\approx 3.758341\,\mathrm V`],
    [1, r`U_B=U_A-\Delta U_{AB}`],
    [1, r`\begin{aligned}U_B&\approx 402-3.758341\\&\approx 398.241659\,\mathrm V\end{aligned}`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('מציבים לקטע AB',
      'בקטע זה האורך 30 מטר והחתך 16 ממ״ר. הסכום כולל איבר אחד. לאיבר הפעיל מוסיפים אפס כי היגב המוליכים זניח.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{AB}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 67.12160\cdot 30+0\end{aligned}`,
      r`\Delta U_{AB}\approx 3.758341\,\mathrm V`) +
    step('מוצאים את המתח ב־B',
      'מחסרים את המפל מהמתח ב־A. שומרים את המתח לפני עיגול לחישוב הקטע הבא.',
      r`U_B=U_A-\Delta U_{AB}`,
      r`\begin{aligned}U_B&\approx 402-3.758341\\&\approx 398.241659\,\mathrm V\end{aligned}`)));

  add([
    [1, r`\begin{aligned}\Delta U_{BC}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 38.25409\cdot 25+0\end{aligned}`],
    [1, r`\Delta U_{BC}\approx 1.784968\,\mathrm V`],
    [1, r`U_C=U_B-\Delta U_{BC}`],
    [1, r`\begin{aligned}U_C&\approx 398.241659-1.784968\\&\approx 396.456691\,\mathrm V\end{aligned}`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('מציבים לקטע BC',
      'בקטע זה האורך 25 מטר והחתך 16 ממ״ר. הסכום כולל איבר אחד. לאיבר הפעיל מוסיפים אפס כי היגב המוליכים זניח.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{BC}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 38.25409\cdot 25+0\end{aligned}`,
      r`\Delta U_{BC}\approx 1.784968\,\mathrm V`) +
    step('מוצאים את המתח ב־C',
      'מחסרים את המפל מהמתח ב־B. שומרים את המתח לפני עיגול לחישוב הקטע הבא.',
      r`U_C=U_B-\Delta U_{BC}`,
      r`\begin{aligned}U_C&\approx 398.241659-1.784968\\&\approx 396.456691\,\mathrm V\end{aligned}`)));

  add([
    [1, r`\begin{aligned}\Delta U_{CD}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 18.43409\cdot 35+0\end{aligned}`],
    [1, r`\Delta U_{CD}\approx 1.204210\,\mathrm V`],
    [1, r`U_D=U_C-\Delta U_{CD}`],
    [1, r`\begin{aligned}U_D&\approx 396.456691-1.204210\\&\approx 395.252480\,\mathrm V\end{aligned}`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('מציבים לקטע CD',
      'בקטע זה האורך 35 מטר והחתך 16 ממ״ר. הסכום כולל איבר אחד. לאיבר הפעיל מוסיפים אפס כי היגב המוליכים זניח.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{CD}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 18.43409\cdot 35+0\end{aligned}`,
      r`\Delta U_{CD}\approx 1.204210\,\mathrm V`) +
    step('מוצאים את המתח ב־D',
      'מחסרים את המפל מהמתח ב־C. שומרים את המתח לפני עיגול לחישוב הקטע הבא.',
      r`U_D=U_C-\Delta U_{CD}`,
      r`\begin{aligned}U_D&\approx 396.456691-1.204210\\&\approx 395.252480\,\mathrm V\end{aligned}`)));

  add([
    [1, r`\begin{aligned}\Delta U_{ED}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 31.79539\cdot 80+0\end{aligned}`],
    [1, r`\Delta U_{ED}\approx 4.747520\,\mathrm V`],
    [1, r`U_D=U_E-\Delta U_{ED}`],
    [1, r`\begin{aligned}U_D&\approx 400-4.747520\\&\approx 395.252480\,\mathrm V\end{aligned}`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('מציבים לקטע ED',
      'בקטע זה האורך 80 מטר והחתך 16 ממ״ר. הסכום כולל איבר אחד. לאיבר הפעיל מוסיפים אפס כי היגב המוליכים זניח.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{ED}&\approx\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot 31.79539\cdot 80+0\end{aligned}`,
      r`\Delta U_{ED}\approx 4.747520\,\mathrm V`) +
    step('מוצאים את המתח ב־D',
      'מחסרים את המפל מהמתח ב־E. מחשבים מ־E שמאלה, ולכן לוקחים את הרכיב הפעיל החיובי של ED. שני החישובים מגיעים לאותו מתח ב־D.',
      r`U_D=U_E-\Delta U_{ED}`,
      r`\begin{aligned}U_D&\approx 400-4.747520\\&\approx 395.252480\,\mathrm V\end{aligned}`)));

  add([
    [1, r`\begin{aligned}\Delta U_{CG}&\approx\frac{\sqrt3\cdot(1/58)}{6}\\&\quad\cdot 19.82000\cdot 20+0\end{aligned}`],
    [1, r`\Delta U_{CG}\approx 1.972945\,\mathrm V`],
    [1, r`U_G=U_C-\Delta U_{CG}`],
    [1, r`\begin{aligned}U_G&\approx 396.456691-1.972945\\&\approx 394.483745\,\mathrm V\end{aligned}`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('מציבים לקטע CG',
      'בקטע זה האורך 20 מטר והחתך 6 ממ״ר. הסכום כולל איבר אחד. לאיבר הפעיל מוסיפים אפס כי היגב המוליכים זניח.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{CG}&\approx\frac{\sqrt3\cdot(1/58)}{6}\\&\quad\cdot 19.82000\cdot 20+0\end{aligned}`,
      r`\Delta U_{CG}\approx 1.972945\,\mathrm V`) +
    step('מוצאים את המתח ב־G',
      'מחסרים את המפל מהמתח ב־C. נקודת המוצא לענף היא C. כאן החתך משתנה ל־6 ממ״ר.',
      r`U_G=U_C-\Delta U_{CG}`,
      r`\begin{aligned}U_G&\approx 396.456691-1.972945\\&\approx 394.483745\,\mathrm V\end{aligned}`)));

  add([
    [1, r`\begin{aligned}\Delta U_{GH}&\approx\frac{\sqrt3\cdot(1/58)}{6}\\&\quad\cdot 12.75000\cdot 50+0\end{aligned}`],
    [1, r`\Delta U_{GH}\approx 3.172938\,\mathrm V`],
    [1, r`U_H=U_G-\Delta U_{GH}`],
    [1, r`\begin{aligned}U_H&\approx 394.483745-3.172938\\&\approx 391.310807\,\mathrm V\end{aligned}`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('מציבים לקטע GH',
      'בקטע זה האורך 50 מטר והחתך 6 ממ״ר. הסכום כולל איבר אחד. לאיבר הפעיל מוסיפים אפס כי היגב המוליכים זניח.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{GH}&\approx\frac{\sqrt3\cdot(1/58)}{6}\\&\quad\cdot 12.75000\cdot 50+0\end{aligned}`,
      r`\Delta U_{GH}\approx 3.172938\,\mathrm V`) +
    step('מוצאים את המתח ב־H',
      'מחסרים את המפל מהמתח ב־G. כאן עובר רק הזרם של H.',
      r`U_H=U_G-\Delta U_{GH}`,
      r`\begin{aligned}U_H&\approx 394.483745-3.172938\\&\approx 391.310807\,\mathrm V\end{aligned}`)));

  add([
    [1, r`\begin{aligned}\Delta U_{CH}&=\frac{\sqrt3\cdot(1/58)}{6}\\&\quad\cdot(19.82\cdot20+12.75\cdot50)+0\\&\approx5.145883\,\mathrm V\end{aligned}`],
    [1, r`U_H\approx396.456691-5.145883`],
    [1, r`U_H\approx391.31\,\mathrm V<395.25\,\mathrm V\approx U_D`]
  ], card(book + '7 · מפל מתח בוולטים, זרמי קטעים',
    step('בודקים את כל הענף בהצבה אחת',
      'אפשר לסכם את שני הקטעים שמתחילים ב־C כי שטח החתך אחיד. לכל קטע מצמידים את הזרם הפעיל שלו.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U_{CH}&=\frac{\sqrt3\cdot(1/58)}{6}\\&\quad\cdot(19.82\cdot20+12.75\cdot50)+0\\&\approx5.145883\,\mathrm V\end{aligned}`) +
    step('משווים בין שני המסלולים',
      'המתח ב־D הוא הקטן ביותר בקו הראשי. בקצה הענף H המתח נמוך ממנו בכ־3.94 וולט.',
      r`U_H\approx396.456691-5.145883`,
      r`U_H\approx391.31\,\mathrm V<395.25\,\mathrm V\approx U_D`)));

  add([
    [1, r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`],
    [1, r`\lvert\overline I\rvert^2=I_a^2+I_r^2`],
    [1, r`\lvert\overline I_{CG}\rvert^2\approx19.82^2+(-0.82960)^2`],
    [1, r`\lvert\overline I_{CG}\rvert^2\approx393.52064\,\mathrm{A}^2`],
    [1, r`\lvert\overline I_{GH}\rvert^2=15^2=225\,\mathrm{A}^2`]
  ], card(book + '9 · סעיף 2.2, תלת־מופעית',
    step('למה מכפילים בשלוש?',
      'ההתנגדות היא של מוליך אחד וההפסד המבוקש הוא של שלושת המופעים יחד. כל הזרם תורם לחימום.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`) +
    step('ריבוע הגודל לפי פיתגורס',
      'הרכיבים מאונכים זה לזה. אפשר לחשב במחשבון Abs של המספר המרוכב כולו ואז להעלות בריבוע. ב־GH הגודל נתון ישירות.',
      r`\lvert\overline I\rvert^2=I_a^2+I_r^2`,
      r`\lvert\overline I_{CG}\rvert^2\approx19.82^2+(-0.82960)^2`,
      r`\lvert\overline I_{CG}\rvert^2\approx393.52064\,\mathrm{A}^2`,
      r`\lvert\overline I_{GH}\rvert^2=15^2=225\,\mathrm{A}^2`)));

  add([
    [1, r`\Delta P_{CG}\approx3\cdot393.52064\cdot\frac{(1/58)\cdot20}{6}`],
    [1, r`\Delta P_{CG}\approx67.85\,\mathrm W`]
  ], card(book + '9 · הפסד בקטע תלת־מופעי',
    step('קטע CG',
      'בין C ל־G עוברים זרמי שני הצרכנים יחד. אורך הקטע 20 מטר ושטח החתך 6 ממ״ר.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`\Delta P_{CG}\approx3\cdot393.52064\cdot\frac{(1/58)\cdot20}{6}`) +
    step('מציבים את הריבוע פעם אחת',
      'המספר 393.52064 הוא כבר ריבוע הגודל באמפר בריבוע.',
      r`\Delta P_{CG}\approx67.85\,\mathrm W`)));

  add([
    [1, r`\Delta P_{GH}=3\cdot15^2\cdot\frac{(1/58)\cdot50}{6}`],
    [1, r`\Delta P_{GH}\approx96.98\,\mathrm W`]
  ], card(book + '9 · הפסד בקטע תלת־מופעי',
    step('קטע GH',
      'בין G ל־H הגודל הוא 15 אמפר והאורך 50 מטר. שטח החתך עדיין 6 ממ״ר.',
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`\Delta P_{GH}=3\cdot15^2\cdot\frac{(1/58)\cdot50}{6}`) +
    step('משווים בין הקטעים',
      'הקטע ארוך פי 2.5 ולכן התנגדותו גדולה פי 2.5. כאן תוספת האורך גוברת על הירידה בריבוע הזרם.',
      r`\Delta P_{GH}\approx96.98\,\mathrm W`)));

  add([
    [1, r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`],
    [1, r`\begin{aligned}\Delta P_{CGH}&\approx\frac{3\cdot(1/58)}{6}\\&\quad\cdot(393.52064\cdot20+15^2\cdot50)\end{aligned}`],
    [1, r`\Delta P_{CGH}\approx164.83\,\mathrm W`],
    [1, r`\Delta P_{CGH}=\Delta P_{CG}+\Delta P_{GH}`],
    [1, r`\Delta P_{CGH}\approx67.85+96.98=164.83\,\mathrm W`]
  ], card(book + '9 · הפסדי הספק של קו, תלת־פאזית, זרמי קטעים',
    step('קוראים בעמודת הוואטים',
      'בשני הקטעים אותו חומר ואותו חתך. בוחרים בשורת זרמי קטעים ומציבים שני איברים בסכום. לכל קטע מצמידים את ריבוע גודל הזרם שלו ואת אורכו.',
      r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,
      r`\begin{aligned}\Delta P_{CGH}&\approx\frac{3\cdot(1/58)}{6}\\&\quad\cdot(393.52064\cdot20+15^2\cdot50)\end{aligned}`,
      r`\Delta P_{CGH}\approx164.83\,\mathrm W`) +
    step('בודקים את הסכום',
      'אפשר לחבר את שני ההפסדים שחישבנו בנפרד. התוצאה כבר כוללת את שלושת המופעים. שימוש בזרם אחד לכל 70 המטרים היה מתעלם מהפיצול ב־G.',
      r`\Delta P_{CGH}=\Delta P_{CG}+\Delta P_{GH}`,
      r`\Delta P_{CGH}\approx67.85+96.98=164.83\,\mathrm W`)));

  add([
    [1, r`\begin{aligned}\Delta U'_{CH}&=\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot(19.82\cdot20+12.75\cdot50)+0\\&\approx1.929706\,\mathrm V\end{aligned}`],
    [1, r`U'_H\approx396.456691-1.929706`],
    [1, r`U'_H\approx394.53\,\mathrm V`]
  ], card(book + '7 · הרחבה לשיעור, מפל מתח בוולטים',
    step('מה יקרה אם נגדיל את חתך הענף?',
      'זוהי בדיקת הבנה נפרדת. משנים את חתך הענף בלבד ל־16 ממ״ר ומשאירים את הזרמים קבועים. המתח ב־C נשמר.',
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
      r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
      r`\begin{aligned}\Delta U'_{CH}&=\frac{\sqrt3\cdot(1/58)}{16}\\&\quad\cdot(19.82\cdot20+12.75\cdot50)+0\\&\approx1.929706\,\mathrm V\end{aligned}`) +
    step('בודקים את המתח החדש',
      'המפל קטן והמתח ב־H עולה. הוא עדיין נמוך מהמתח ב־D. בתשובת הבחינה משתמשים בחתך הנתון של 6 ממ״ר.',
      r`U'_H\approx396.456691-1.929706`,
      r`U'_H\approx394.53\,\mathrm V`)));

  add([
    [2, r`\Delta Q_C=\sqrt3\times I_c\times U`],
    [2, r`U=24\,\mathrm{kV}=24000\,\mathrm V`],
    [2, r`\Delta Q_C=750\,\mathrm{kVAr}=750000\,\mathrm{VAr}`],
    [2, r`I_c=\frac{\Delta Q_C}{\sqrt3\times U}`],
    [2, r`I_c=\frac{750000}{\sqrt3\times24000}`],
    [2, r`I_c\approx18.042196\,\mathrm A`],
    [2, r`I_c\approx18.0422\,\mathrm A`]
  ], card(book + "23 · הספק קיבולי של הקו, לפי המדידה בנקודה A בשאלה 2",
    step("מה נמדד כשהעומס מנותק?",
      "בסעיף א׳ מייחסים את גודל ההספק ההיגבי שנמדד ב־A לטעינת קיבולי הקו במצב תקין. הספק הטעינה כולל את שלושת המופעים. המתח בנוסחה הוא המתח השלוב בצד הקו.",
      r`\Delta Q_C=\sqrt3\times I_c\times U`) +
    step("באילו יחידות מציבים?",
      "לפי עמ׳ 2 בשאלון, הקו מחובר לצד של 24 קילו־וולט. כופלים באלף כדי לעבור לוולט. כך ממירים גם את הקריאה של 750 קילו־ואר לוואר.",
      r`U=24\,\mathrm{kV}=24000\,\mathrm V`,
      r`\Delta Q_C=750\,\mathrm{kVAr}=750000\,\mathrm{VAr}`) +
    step("איך מקבלים זרם של מופע אחד?",
      "מחלקים את שני האגפים במכפלה של שורש שלוש והמתח השלוב. במחשבון מקיפים את כל המכנה בסוגריים ושומרים את הזרם המלא לפני עיגול.",
      r`I_c=\frac{\Delta Q_C}{\sqrt3\times U}`,
      r`I_c=\frac{750000}{\sqrt3\times24000}`,
      r`I_c\approx18.042196\,\mathrm A`,
      r`I_c\approx18.0422\,\mathrm A`)));

  add([
    [2, r`U_{line}=\sqrt3\cdot U_{ph}`],
    [2, r`U_{ph}=\frac{U_{line}}{\sqrt3}`],
    [2, r`U_{ph}=\frac{24000}{\sqrt3}\approx13856.406\,\mathrm V`]
  ], card(book + "3 · מתח שלוב ומתח מופעי במערכת סימטרית",
    step("בין אילו נקודות נמדד המתח?",
      "בצד המשני של השנאי החיבור הוא כוכב. הערך 24 קילו־וולט מציין את גודל המתח בין שני מופעים. מתח מופעי נמדד בין מוליך אחד לנקודת הכוכב.",
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
    step("למה מחלקים בשורש שלוש?",
      "מחלקים את שני האגפים בשורש שלוש כדי להשאיר את המתח המופעי לבדו. זה גם הגורם הראשון בנוסחת זרם הטעינה בעמ׳ 23.",
      r`U_{ph}=\frac{U_{line}}{\sqrt3}`,
      r`U_{ph}=\frac{24000}{\sqrt3}\approx13856.406\,\mathrm V`)));

  add([
    [2, r`\omega=2\pi\cdot f`],
    [2, r`\omega=2\pi\cdot50\approx314.159265\,\mathrm{rad/s}`]
  ], card(book + "22 · הקשר בין תדר לתדירות זוויתית בשורת היגב הסליל",
    step("היכן מופיעה התדירות הזוויתית?",
      "בשורת היגב הסליל משווים את שני הביטויים האחרונים. בשניהם מופיעה אותה השראות ולכן מחלקים בה את שני האגפים. הקשר בין התדר לתדירות הזוויתית תקף גם לקיבול הקו.",
      r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,
      r`\omega\cdot L_P=2\pi\cdot f\cdot L_P`,
      r`\omega=2\pi\cdot f`) +
    step("מהו התדר הנתון?",
      "לפי השאלה יש 50 מחזורים בשנייה. כל מחזור הוא סיבוב שלם של שני פאי רדיאנים, ולכן התוצאה נמדדת ברדיאנים לשנייה.",
      r`\omega=2\pi\cdot50\approx314.159265\,\mathrm{rad/s}`)));

  add([
    [2, r`C_0=0.2\,\mu\mathrm{F/km}`],
    [2, r`C_0=0.2\cdot10^{-6}\,\mathrm{F/km}`]
  ], card(book + "23 · יחידות הקיבול בטבלת פרמטרי הקו",
    step("מה משמעות הנתון?",
      "לפי הטבלה בעמ׳ 23, הקיבול ליחידת אורך נמדד במיקרו־פרד לקילומטר. בשאלה הוא נתון עבור מופע אחד בקילומטר אחד של קו.",
      r`C_0=0.2\,\mu\mathrm{F/km}`,
      r`C_0=0.2\cdot10^{-6}\,\mathrm{F/km}`) +
    step("איפה מתבצעת ההמרה לפרד?",
      "בנוסחת זרם הטעינה המודפסת כבר מופיע הגורם עשר בחזקת מינוס שש. מציבים בה את המספר 0.2 כפי שניתן בשאלה. המרה נוספת תקטין את הקיבול פי מיליון בטעות.",
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`)));

  add([
    [2, r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`],
    [2, r`L_{AB}=\frac{I_c}{(U/\sqrt3)\times C_0\times\omega\times10^{-6}}`],
    [2, r`L_{AB}\approx\frac{18.042196}{(24000/\sqrt3)\times0.2\times2\pi\times50\times10^{-6}}`],
    [2, r`L_{AB}\approx20.723300\,\mathrm{km}`]
  ], card(book + "23 · זרם הטעינה של הקו לפי האורך בקילומטרים",
    step("איזו נוסחה מכילה את האורך?",
      "בנוסחאון האות L מציינת כאן את אורך הקו. בשאלה זה האורך של הקטע שבין A ל־B. הזרם משמאל הוא זרם הטעינה למופע במצב תקין שחישבנו מהמדידה.",
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`) +
    step("איך מבודדים את האורך?",
      "מחלקים את שני האגפים בכל הגורמים שמכפילים את האורך. מציבים את המתח השלוב בוולט ואת הקיבול במיקרו־פרד לקילומטר. הגורם עשר בחזקת מינוס שש נשאר במכנה.",
      r`L_{AB}=\frac{I_c}{(U/\sqrt3)\times C_0\times\omega\times10^{-6}}`) +
    step("מה מקלידים במחשבון?",
      "מקיפים את כל המכנה בסוגריים. במקום התדירות הזוויתית מציבים שני פאי כפול 50. משתמשים בזרם השמור במחשבון כדי לדחות את העיגול לסוף.",
      r`L_{AB}\approx\frac{18.042196}{(24000/\sqrt3)\!\times\!0.2\!\times\!2\pi\!\times\!50\!\times\!10^{-6}}`,
      r`L_{AB}\approx20.723300\,\mathrm{km}`)));

  add([
    [2, r`C=C_0\cdot L_{AB}`],
    [2, r`C\approx0.2\cdot20.723300`],
    [2, r`C\approx4.14466\,\mu\mathrm F`],
    [2, r`L_{AB}\approx20.72\,\mathrm{km}`]
  ], card(book + "23 · בדיקת אורך הקו בעזרת הקיבול ליחידת אורך",
    step("מה מייצגת המכפלה בקיבול לקילומטר?",
      "בנוסחת זרם הטעינה מזהים את שני הגורמים שקובעים את הקיבול הכולל של מופע אחד. כשכופלים מיקרו־פרד לקילומטר בקילומטרים נשארים מיקרו־פרד.",
      r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
      r`C=C_0\cdot L_{AB}`) +
    step("האם סדר הגודל מתאים?",
      "לקו של 20 ק״מ מצפים לקיבול של 4 מיקרו־פרד למופע. האורך המחושב קצת גדול יותר ולכן גם הקיבול קצת גדול יותר. מעגלים את אורך הקו לשתי ספרות אחרי הנקודה.",
      r`C\approx0.2\cdot20.723300`,
      r`C\approx4.14466\,\mu\mathrm F`,
      r`L_{AB}\approx20.72\,\mathrm{km}`)));

  add([
    [2, r`U_{TE}=U_{TN}+U_{NE}=0`],
    [2, r`U_{NE}=-U_{TN}`],
    [2, r`|U_{NE}|=U_{ph}=\frac{24000}{\sqrt3}`],
    [2, r`|U_{NE}|\approx13856.406\,\mathrm V`],
    [2, r`\angle U_{NE}=-150^\circ+180^\circ=30^\circ`],
    [2, r`U_{NE}\approx13.856406\angle30^\circ\,\mathrm{kV}`]
  ], card(book + "3 · מתח מופעי בחיבור כוכב והקצר בסעיף ב׳, עמ׳ 2 בשאלון",
    step("איך מוצאים את מתח הכוכב ביחס לאדמה?",
      "נסמן את הכוכב באות N ואת האדמה באות E. בקצר ישיר בין המופע T לאדמה המתח ביניהם אפס. בדרך ממופע T לאדמה דרך הכוכב, שני הפרשי המתחים חייבים להסתכם באפס.",
      r`U_{TE}=U_{TN}+U_{NE}=0`,
      r`U_{NE}=-U_{TN}`) +
    step("מה גודל המתח על הסליל?",
      "הסליל מחובר בין הכוכב לאדמה. גודל המתח עליו שווה לגודל מתח המופע ביחס לכוכב. מחלקים את המתח השלוב בשורש שלוש לפי הנוסחה בכוכב.",
      r`U_{line}=\sqrt3\cdot U_{ph}`,
      r`|U_{NE}|=U_{ph}=\frac{24000}{\sqrt3}`,
      r`|U_{NE}|\approx13856.406\,\mathrm V`) +
    step("מה עושה סימן המינוס לזווית?",
      "לפי הסינוס השלישי בשאלון הזווית של T היא מינוס 150 מעלות. כפל במינוס אחת הופך את כיוון החץ, כלומר מוסיף 180 מעלות לזווית ושומר על הגודל. לשרטוט מחלקים את המתח באלף ומקבלים קילו־וולט.",
      r`\angle U_{NE}=-150^\circ+180^\circ=30^\circ`,
      r`U_{NE}\approx13.856406\angle30^\circ\,\mathrm{kV}`)));

  add([
    [2, r`I_{CK}=3\cdot I_C`],
    [2, r`I_C=I_c\approx18.0422\,\mathrm A`],
    [2, r`I_{CK}\approx3\cdot18.042196`],
    [2, r`I_{CK}\approx54.1266\,\mathrm A`]
  ], card(book + "22 · הזרם בפאזה המקוצרת לפני קיזוז",
    step("איזה זרם מציבים?",
      "בעמ׳ 23 האינדקס של זרם הטעינה הוא האות c הקטנה ובעמ׳ 22 הוא C גדולה. בשני העמודים זהו הזרם במופע אחד במצב תקין. מציבים את הערך שנשמר בסעיף א׳.",
      r`I_{CK}=3\cdot I_C`,
      r`I_C=I_c\approx18.0422\,\mathrm A`) +
    step("מה מתקבל מהכפל בשלוש?",
      "מקבלים את גודל סכום הזרמים הקיבוליים בזמן הקצר. בסעיף ג׳ בודקים את הסכום גם בעזרת חצי הזרמים בשני המופעים הבריאים. כדי לדעת מה עובר בפועל בנקודת הקצר צריך לכלול גם את הסליל.",
      r`I_{CK}\approx3\cdot18.042196`,
      r`I_{CK}\approx54.1266\,\mathrm A`)));

  add([
    [2, r`I_L=I_{CK}`],
    [2, r`I_L-I_{CK}=\frac{10}{100}\cdot I_{CK}`],
    [2, r`I_L=\left(1+\frac{10}{100}\right)\cdot I_{CK}`],
    [2, r`I_L\approx1.10\cdot54.126588`],
    [2, r`I_L\approx59.5392\,\mathrm A`]
  ], card(book + "22 · קיזוז מלא ונתון קיזוז היתר בסעיף ב׳",
    step("מהו זרם הייחוס?",
      "בקיזוז מלא זרם הסליל והזרם הקיבולי שווים בגודלם והפוכים בכיוונם. זה המצב שממנו מודדים את אחוז הקיזוז.",
      r`I_{CK}=3\cdot I_C`,
      r`I_{CK}\approx3\cdot18.042196`,
      r`I_{CK}\approx54.1266\,\mathrm A`,
      r`I_L=I_{CK}`) +
    step("מה פירוש פיצוי יתר של 10%?",
      "סעיף ב׳ דורש שזרם הסליל יעלה בעשרה אחוזים על הגודל הקיבולי. כותבים את ההפרש בין הגדלים. מוסיפים את הזרם הקיבולי לשני האגפים ומוציאים אותו כגורם משותף.",
      r`I_L-I_{CK}=\frac{10}{100}\cdot I_{CK}`,
      r`I_L=\left(1+\frac{10}{100}\right)\cdot I_{CK}`) +
    step("למה כופלים ב־1.10?",
      "זרם הסליל כולל את כל הזרם הדרוש לקיזוז מלא ועוד עשירית ממנו. הסכום הוא 110 אחוזים. רק העודף נשאר בנקודת התקלה במודל ללא הפסדים.",
      r`I_L\approx1.10\cdot54.126588`,
      r`I_L\approx59.5392\,\mathrm A`)));

  add([
    [2, r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`],
    [2, r`L_P\approx\frac{13856.406}{2\pi\cdot50\cdot59.539247}`],
    [2, r`L_P\approx0.740794\,\mathrm H`],
    [2, r`L_P\approx0.741\,\mathrm H`]
  ], card(book + "22 · השראות סליל הכיבוי לפי זרם הסליל",
    step("איזו שורה מתאימה לקיזוז יתר?",
      "בוחרים את הנוסחה שבה זרם הסליל מופיע במכנה. השורה האחרונה בעמוד מבוססת על קיזוז מלא. כאן חישבנו בסעיף ב׳ את זרם הסליל הדרוש כדי לקבל קיזוז יתר של 10 אחוזים.",
      r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`) +
    step("מה נכנס למונה ולמכנה?",
      "במונה מציבים את גודל המתח בין הכוכב לאדמה בוולט. במכנה כופלים שני פאי בתדר בהרץ ובזרם הסליל באמפר. משתמשים בתוצאות השמורות לפני עיגול ומקיפים את כל המכנה בסוגריים.",
      r`|U_{NE}|=U_{ph}=\frac{24000}{\sqrt3}`,
      r`I_L\approx1.10\cdot54.126588`,
      r`L_P\approx\frac{13856.406}{2\pi\cdot50\cdot59.539247}`) +
    step("באילו יחידות מתקבלת התוצאה?",
      "התוצאה בהנרי. מעגלים לשלוש ספרות אחרי הנקודה רק בשורת התשובה.",
      r`L_P\approx0.740794\,\mathrm H`,
      r`L_P\approx0.741\,\mathrm H`)));

  add([
    [2, r`\underline I_T+\underline I_{CK}+\underline I_L=0`],
    [2, r`\angle I_{CK}=30^\circ+90^\circ=120^\circ`],
    [2, r`\underline I_{CK}\approx54.1266\angle120^\circ\,\mathrm A`],
    [2, r`\angle I_L=30^\circ-90^\circ=-60^\circ`],
    [2, r`\underline I_L\approx59.5392\angle(-60^\circ)\,\mathrm A`]
  ], card(book + "22 · זרמי הקצר, בתוספת כיווני הייחוס וחוק הזרמים של קירכהוף",
    step("מהו כיוון החצים?",
      "באיור השאלה אין חץ לזרם התקלה. בפתרון בוחרים אותו ממופע T לאדמה. גם זרם הסליל וסכום זרמי הקבלים מוגדרים כלפי האדמה. לפי חוק הזרמים, סכום שלושת הזרמים המרוכבים הוא אפס.",
      r`\underline I_T+\underline I_{CK}+\underline I_L=0`) +
    step("מהי זווית הזרם הקיבולי הכולל?",
      "מתחי שלושת המופעים ביחס לכוכב מסתכמים באפס. לכן סכום מתחי המופעים כלפי האדמה הוא שלוש פעמים מתח הכוכב לאדמה. כשהקיבולים שווים, סכום זרמי הקבלים מקדים מתח זה ב־90 מעלות.",
      r`U_{RN}+U_{SN}+U_{TN}=0`,
      r`U_{RE}+U_{SE}+U_{TE}=3U_{NE}`,
      r`I_{CK}=3\cdot I_C`,
      r`\angle I_{CK}=30^\circ+90^\circ=120^\circ`,
      r`\underline I_{CK}\approx54.1266\angle120^\circ\,\mathrm A`) +
    step("ומהי זווית זרם הסליל?",
      "זרם בסליל אידיאלי מפגר אחרי המתח עליו ב־90 מעלות. לכן הזרמים מנוגדים בכיוון. השוויון בין הגדלים מתקיים בקיזוז מלא. כאן מוסיפים 10 אחוזים לפי סעיף ב׳.",
      r`I_L=I_{CK}`,
      r`I_L-I_{CK}=\frac{10}{100}\cdot I_{CK}`,
      r`I_L=\left(1+\frac{10}{100}\right)\cdot I_{CK}`,
      r`I_L\approx1.10\cdot54.126588`,
      r`\angle I_L=30^\circ-90^\circ=-60^\circ`,
      r`\underline I_L\approx59.5392\angle(-60^\circ)\,\mathrm A`)));

  add([
    [2, r`\underline I_T=-(\underline I_{CK}+\underline I_L)`],
    [2, r`\underline I_L\approx-59.5392\angle120^\circ\,\mathrm A`],
    [2, r`\underline I_T\approx-(54.126588-59.539247)\angle120^\circ`],
    [2, r`\underline I_T\approx5.4127\angle120^\circ\,\mathrm A`],
    [2, r`\underline I_T\approx5.41\angle120^\circ\,\mathrm A`]
  ], card("חוק הזרמים של קירכהוף · הזרם ממופע T לאדמה בסעיף ב׳, עמ׳ 2 בשאלון",
    step("למה יש סימן מינוס לפני הסכום?",
      "כל שלושת הזרמים הוגדרו כלפי האדמה. מחסרים את סכום זרמי הקבלים ואת זרם הסליל משני האגפים כדי להשאיר את זרם התקלה לבדו.",
      r`\underline I_T+\underline I_{CK}+\underline I_L=0`,
      r`\underline I_T=-(\underline I_{CK}+\underline I_L)`) +
    step("איך מחברים שני חצים מנוגדים?",
      "חץ הסליל בזווית מינוס 60 מעלות. בכיוון ההפוך, אחרי חצי סיבוב, הזווית היא 120 מעלות. כשכותבים את שניהם לאורך אותו ציר, מקדם הסליל שלילי. גודל הזרם עצמו חיובי.",
      r`\underline I_{CK}\approx54.1266\angle120^\circ\,\mathrm A`,
      r`\underline I_L\approx59.5392\angle(-60^\circ)\,\mathrm A`,
      r`\underline I_L\approx-59.5392\angle120^\circ\,\mathrm A`) +
    step("לאיזה כיוון פונה זרם התקלה?",
      "הסליל מפצה ביתר, ולכן המספר בתוך הסוגריים שלילי. סימן המינוס שמחוץ לסוגריים מחזיר את החץ לכיוון 120 מעלות. אם בוחרים חץ מהאדמה אל T נקבל אותו גודל בזווית מינוס 60 מעלות.",
      r`\underline I_T\approx-(54.126588-59.539247)\angle120^\circ`,
      r`\underline I_T\approx5.4127\angle120^\circ\,\mathrm A`,
      r`\underline I_T\approx5.41\angle120^\circ\,\mathrm A`)));

  add([
    [2, r`|I_T|=I_L-I_{CK}`],
    [2, r`|I_T|\approx59.539247-54.126588`],
    [2, r`|I_T|\approx0.10\cdot54.126588\approx5.41\,\mathrm A`]
  ], card(book + "22 · בדיקת גודל הזרם השיורי לפי קיזוז יתר של 10% בסעיף ב׳",
    step("מדוע אפשר לחסר גדלים?",
      "משווים קודם לתנאי הקיזוז המלא. בסעיף ב׳ זרם הסליל גדול יותר. במודל ללא הפסדים הזוויות נבדלות ב־180 מעלות, ולכן גודל השארית הוא ההפרש בין הגדלים.",
      r`I_L=I_{CK}`,
      r`I_L-I_{CK}=\frac{10}{100}\cdot I_{CK}`,
      r`|I_T|=I_L-I_{CK}`) +
    step("איך בודקים את התוצאה?",
      "מחשבים את ההפרש בעזרת הערכים השמורים לפני עיגול. בודקים שמקבלים בדיוק עשירית מהזרם הקיבולי לפני קיזוז.",
      r`|I_T|\approx59.539247-54.126588`,
      r`|I_T|\approx0.10\cdot54.126588\approx5.41\,\mathrm A`)));

  add([
    [2, r`U_{RN}\approx13.856406\angle90^\circ\,\mathrm{kV}`],
    [2, r`U_{SN}\approx13.856406\angle(-30^\circ)\,\mathrm{kV}`],
    [2, r`U_{TN}\approx13.856406\angle(-150^\circ)\,\mathrm{kV}`]
  ], card(book + "3 · מתחי המופעים וזוויות הסינוסים בעמ׳ 2 בשאלון",
    step("מהו האורך המשותף של החצים?",
      "מחלקים את המתח השלוב בשורש שלוש. כדי לשרטט בקילו־וולט מחלקים את התוצאה בוולט באלף.",
      r`U_{line}=\sqrt3\cdot U_{ph}`,
      r`U_{ph}=\frac{U_{line}}{\sqrt3}`,
      r`U_{ph}=\frac{24000}{\sqrt3}\approx13856.406\,\mathrm V`) +
    step("מדוע המופע הראשון בזווית 90 מעלות?",
      "שומרים על ייחוס הסינוס של השאלה. האותיות A, B ו־C בנוסחאון מתאימות לפי הסדר למופעים R, S ו־T. ביחס לאיור שבעמ׳ 3 מסובבים את כל החצים ב־90 מעלות נגד כיוון השעון. ההפרש בין מופעים נשאר 120 מעלות.",
      r`U_{RN}\approx13.856406\angle90^\circ\,\mathrm{kV}`,
      r`U_{SN}\approx13.856406\angle(-30^\circ)\,\mathrm{kV}`,
      r`U_{TN}\approx13.856406\angle(-150^\circ)\,\mathrm{kV}`)));

  add([
    [2, r`U_{CA}=U_C-U_A\qquad(\angle150^\circ)`],
    [2, r`U_{RE}=U_{RN}-U_{TN}=-U_{CA}`],
    [2, r`\angle U_{RE}=150^\circ+90^\circ-180^\circ=60^\circ`],
    [2, r`U_{RE}=U_{RN}+U_{NE}`],
    [2, r`U_{RE}\approx13.8564\angle90^\circ+13.8564\angle30^\circ`],
    [2, r`U_{RE}\approx(12+j20.784610)\,\mathrm{kV}`],
    [2, r`U_{RE}=24\angle60^\circ\,\mathrm{kV}`]
  ], card(book + "3 · מתח שלוב בין המופע השלישי לראשון והיפוך סדר החיסור",
    step("מהו סדר החיסור?",
      "האותיות A, B ו־C בעמ׳ 3 מתאימות למופעים R, S ו־T. בעקבות הקצר האדמה E נמצאת בפוטנציאל המופע T. בנוסחאון מחסרים את הראשון מהשלישי. כאן דרוש הראשון פחות השלישי, ולכן הופכים את הסימן.",
      r`U_{CA}=U_C-U_A\qquad(\angle150^\circ)`,
      r`U_{RE}=U_{RN}-U_{TN}=-U_{CA}`) +
    step("למה מוסיפים 90 מעלות ומחסרים 180?",
      "הזוויות בשאלה מסובבות ב־90 מעלות נגד כיוון השעון ביחס לנוסחאון. נוסף על כך הפכנו את כיוון החיסור, השקול לחצי סיבוב. גודל המתח נשאר 24 קילו־וולט.",
      r`\angle U_{RE}=150^\circ+90^\circ-180^\circ=60^\circ`) +
    step("איך בודקים במחשבון?",
      "במצב מרוכבים ובמעלות מחברים בקילו־וולט את מתח המופע ואת מתח הכוכב לאדמה. בחיבור ידני מחברים בנפרד את הרכיבים הממשיים והמדומים. משתמשים בערכים השמורים לפני עיגול.",
      r`U_{NE}=-U_{TN}`,
      r`U_{RE}=U_{RN}+U_{NE}`,
      r`U_{RE}\approx13.8564\angle90^\circ+13.8564\angle30^\circ`,
      r`U_{RE}\approx(12+j20.784610)\,\mathrm{kV}`,
      r`U_{RE}=24\angle60^\circ\,\mathrm{kV}`)));

  add([
    [2, r`U_{BC}=U_B-U_C\qquad(\angle{-90^\circ})`],
    [2, r`U_{SE}=U_{SN}-U_{TN}=U_{BC}`],
    [2, r`\angle U_{SE}=-90^\circ+90^\circ=0^\circ`],
    [2, r`U_{SE}=U_{SN}+U_{NE}`],
    [2, r`U_{SE}\approx13.8564\angle(-30^\circ)+13.8564\angle30^\circ`],
    [2, r`U_{SE}=(24+j0)\,\mathrm{kV}=24\angle0^\circ\,\mathrm{kV}`]
  ], card(book + "3 · מתח שלוב בין המופע השני לשלישי",
    step("מה מחסרים כאן?",
      "האותיות A, B ו־C בנוסחאון מתאימות למופעים R, S ו־T. בגלל הקצר, המתח בין S לאדמה הוא המתח בין S ל־T. בשורה המודפסת מחסרים את השלישי מהשני, בדיוק בסדר הנדרש.",
      r`U_{BC}=U_B-U_C\qquad(\angle{-90^\circ})`,
      r`U_{SE}=U_{SN}-U_{TN}=U_{BC}`) +
    step("מהי הזווית בשאלה?",
      "גם הפעם מוסיפים 90 מעלות לזווית בנוסחאון כדי להתאים לייחוס הסינוס בשאלון. סדר החיסור נשמר ולכן זהו השינוי היחיד.",
      r`\angle U_{SE}=-90^\circ+90^\circ=0^\circ`) +
    step("מדוע הרכיב המדומה מתאפס?",
      "בחיבור מתח המופע ומתח הכוכב לאדמה בקילו־וולט מקבלים שני חצים באותו אורך, בזוויות סימטריות סביב הציר הממשי. הרכיבים המדומים מבטלים זה את זה ושני הרכיבים הממשיים מתחברים.",
      r`U_{NE}=-U_{TN}`,
      r`U_{SE}=U_{SN}+U_{NE}`,
      r`U_{SE}\approx13.8564\angle(-30^\circ)+13.8564\angle30^\circ`,
      r`U_{SE}=(24+j0)\,\mathrm{kV}=24\angle0^\circ\,\mathrm{kV}`)));

  add([
    [2, r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`],
    [2, r`I_{Ck,\text{תקינות}}\approx\sqrt3\cdot18.042196`],
    [2, r`|I_{CR}|=|I_{CS}|=31.25\,\mathrm A`]
  ], card(book + "22 · הזרם בפאזות התקינות במצב תקלה",
    step("מה השתנה בזמן הקצר?",
      "בכל מופע בריא המתח על הקיבול לאדמה עלה ממתח מופעי למתח שלוב. התדר והקיבול קבועים, ולכן הזרם גדל באותו יחס של שורש שלוש.",
      r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`) +
    step("באיזה זרם משתמשים?",
      "מציבים את זרם הטעינה התקין למופע אחד מסעיף א׳. התוצאה מתארת כל אחד משני המופעים הבריאים בנפרד. את שני הזרמים מחברים לפי הזוויות שלהם.",
      r`I_C=I_c\approx18.0422\,\mathrm A`,
      r`I_{Ck,\text{תקינות}}\approx\sqrt3\cdot18.042196`,
      r`|I_{CR}|=|I_{CS}|=31.25\,\mathrm A`)));

  add([
    [2, r`\angle I_{CR}=60^\circ+90^\circ=150^\circ`],
    [2, r`\underline I_{CR}=31.25\angle150^\circ\,\mathrm A`],
    [2, r`\angle I_{CS}=0^\circ+90^\circ=90^\circ`],
    [2, r`\underline I_{CS}=31.25\angle90^\circ\,\mathrm A`],
    [2, r`U_{TE}=0\quad\Rightarrow\quad I_{CT}=0`]
  ], card(book + "22 · זרמי המופעים הבריאים והקדמת הזרם בקבל",
    step("איך קובעים את זווית הזרם במופע R?",
      "הנוסחה המודפסת נותנת את הגודל. בקבל אידיאלי הזרם מקדים את המתח ב־90 מעלות, לכן מוסיפים 90 מעלות לזווית המתח של R לאדמה.",
      r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,
      r`I_{Ck,\text{תקינות}}\approx\sqrt3\cdot18.042196`,
      r`|I_{CR}|=|I_{CS}|=31.25\,\mathrm A`,
      r`\angle I_{CR}=60^\circ+90^\circ=150^\circ`,
      r`\underline I_{CR}=31.25\angle150^\circ\,\mathrm A`) +
    step("ומה מתקבל במופעים S ו־T?",
      "המתח של S לאדמה בזווית אפס. מסובבים את חץ המתח ברבע סיבוב נגד כיוון השעון. בקיבול של T אין זרם כי המתח עליו אפס. דרך הקצר עצמו יכול לזרום זרם.",
      r`\angle I_{CS}=0^\circ+90^\circ=90^\circ`,
      r`\underline I_{CS}=31.25\angle90^\circ\,\mathrm A`,
      r`U_{TE}=0\quad\Rightarrow\quad I_{CT}=0`)));

  add([
    [2, r`\underline I_{CK}=\underline I_{CR}+\underline I_{CS}`],
    [2, r`\underline I_{CK}=31.25\angle150^\circ+31.25\angle90^\circ`],
    [2, r`\underline I_{CK}\approx(-27.063294+j46.875)\,\mathrm A`]
  ], card(book + "22 · בדיקת הזרם בפאזה המקוצרת באמצעות חיבור מרוכב",
    step("איזה גודל נרצה לקבל?",
      "לפי הנוסחאון, הזרם הקיבולי הכולל בזמן התקלה הוא פי שלושה מזרם הטעינה התקין למופע. נבדוק את הגודל ואת הכיוון באמצעות הזרמים משני המופעים הבריאים.",
      r`I_{CK}=3\cdot I_C`,
      r`I_{CK}\approx3\cdot18.042196`,
      r`I_{CK}\approx54.1266\,\mathrm A`) +
    step("איך מחברים חצים בזוויות שונות?",
      "במחשבון בוחרים מצב מרוכבים ומעלות. בחיבור ידני כופלים כל גודל בקוסינוס הזווית לקבלת הרכיב הממשי ובסינוס לקבלת הרכיב המדומה, ואז מחברים רכיבים מתאימים.",
      r`\underline I_{CK}=\underline I_{CR}+\underline I_{CS}`,
      r`\underline I_{CK}=31.25\angle150^\circ+31.25\angle90^\circ`,
      r`\underline I_{CR}\approx(-27.063294+j15.625)\,\mathrm A`,
      r`\underline I_{CS}=j31.25\,\mathrm A`,
      r`\underline I_{CK}\approx(-27.063294+j46.875)\,\mathrm A`) +
    step("לאן פונה הסכום?",
      "שני החצים שווים באורכם ולכן הסכום חוצה את הזווית בין 90 ל־150 מעלות. גודלו תואם לחישוב לפי הנוסחאון. להשלמת הדיאגרמה מצרפים את זרם הסליל ואת זרם התקלה לפי חוק הזרמים.",
      r`\underline I_{CK}\approx54.1266\angle120^\circ\,\mathrm A`,
      r`\underline I_T+\underline I_{CK}+\underline I_L=0`)));

  // Q3 uses two documented readings of CD. Match each line to the correct case.
  function explain3(source, ...steps) {
    const lines = steps.flatMap(([, , ...math]) => math.map(tex => [3, tex]));
    add(lines, card(source, steps.map(args => step(...args)).join('')));
  }

  explain3("איור לשאלה 3, עמ׳ 3 בשאלון · חוק הזרמים של קירכהוף",
    ["מתחילים בצרכן האחרון",
      "אחרי CD נשאר רק הצרכן ב־D. בצומת C מצרפים לזרם הזה את הזרם של הצרכן המקומי.",
      r`I_{CD}=I_D=300\,\mathrm A`,
      r`I_{BC}=I_C+I_{CD}=300+300=600\,\mathrm A`],
    ["מוסיפים את העומס המקומי ב־B",
      "ביציאה מהשנאי עוברים כל שלושת הזרמים. הסכום מתאים לסימון 1,000 אמפר בשרטוט. זה זרם העומס שבו מחשבים את מפל השנאי.",
      r`I_{TR}=I_B+I_{BC}=400+600=1000\,\mathrm A`]);

  explain3("נתוני הכבלים בעמ׳ 3 בשאלון · חתך כולל למופע",
    ["בקטע BC",
      "ארבעה כבלים במקביל נותנים ארבעה גידים לאותו מופע. המספר 4 שבתוך הסוגריים מתאר את מספר הגידים בכל כבל.",
      r`A_{BC}=4\cdot240=960\,\mathrm{mm^2}`],
    ["בקטע CD",
      "כאן יש רק שני כבלים במקביל. בהצבה עם השטח הכולל אין לחלק שוב במספר הכבלים.",
      r`A_{CD}=2\cdot240=480\,\mathrm{mm^2}`]);

  explain3(book + "6 · התנגדות סגולית של נחושת וחמרן",
    ["מזהים חומר",
      "החזקה מינוס אחת מציינת את המספר ההופכי. עבור הנחושת ב־CD מציבים אחד חלקי 57.",
      r`\rho_{cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,
      r`\rho_{cu}=\frac{1}{57}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`],
    ["מצליבים עם הנתון",
      "אחד חלקי 34 מתאים לחמרן. משתמשים בו ב־BC על סמך ההנחה שהוסברה בתחילת הפתרון.",
      r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,
      r`\rho_{AL}=\frac{1}{34}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`]);

  explain3("נתוני השאלון בעמ׳ 3 · טריגונומטריה לקראת נוסחת קנאפ בעמ׳ 6 בנוסחאון מה״ט, פברואר 2026",
    ["מה ידוע?",
      "מקדם ההספק הוא הקוסינוס של הזווית. כדי לקבל את הזווית עצמה מפעילים את הפעולה ההפוכה.",
      r`\varphi=\cos^{-1}(0.82)\approx34.9152^\circ`],
    ["למה צריך גם סינוס?",
      "מפל המתח על ההיגב תלוי בסינוס הזווית. בעומס השראי מוסיפים את תרומתו. לחישוב במחשבון השתמשו ב־Ans בלי להקליד את הזווית המעוגלת.",
      r`\sin\varphi=\sin(\cos^{-1}(0.82))`,
      r`\sin\varphi\approx0.57236352`]);

  explain3(book + "8 · התנגדות כוללת בחתך אחיד, ועמ׳ 6 · חומרי המוליכים",
    ["איך מציבים את האורך?",
      "ההתנגדות הסגולית נתונה למטר. ב־BC אורך הקטע 200 מטר והחתך השקול הוא 960 ממ״ר.",
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`R_{BC}=\frac{1/34}{4\cdot240}\cdot200`,
      r`R_{BC}\approx0.00612745\,\Omega`],
    ["מה משתנה ב־CD?",
      "האורך והחתך קטנים באותו יחס. ההבדל בהתנגדות בין הקטעים כאן נובע מהחלפת החמרן בנחושת.",
      r`R_{CD}=\frac{1/57}{2\cdot240}\cdot100`,
      r`R_{CD}\approx0.00365497\,\Omega`]);

  explain3(book + "13 · קו הולכה, היגב ליחידת אורך",
    ["מחשבים לכבל אחד",
      "כל כבל ב־BC הוא באורך 0.2 ק״מ, וכל כבל ב־CD באורך 0.1 ק״מ. את הנתון 0.08 מכפילים באורך בקילומטרים.",
      r`X_l=x_0\cdot l`,
      r`l_{BC}=\frac{200}{1000}=0.2\,\mathrm{km}`,
      r`l_{CD}=\frac{100}{1000}=0.1\,\mathrm{km}`],
    ["עוברים לכבלים במקביל",
      "מחלקים בארבע או בשתיים בהתאם לקטע. האורך ומספר הכבלים קטנים שניהם בחצי ולכן לשני הקטעים אותו היגב.",
      r`X_{BC}=\frac{0.08\cdot0.2}{4}`,
      r`X_{CD}=\frac{0.08\cdot0.1}{2}`,
      r`X_{BC}=X_{CD}=0.004\,\Omega`]);

  explain3(book + "6 · סעיף 2.1, נוסחת קנאפ לרשת תלת־מופעית בעומס השראי",
    ["מתחילים ב־CD",
      "זורמים כאן 300 אמפר. מכפילים את ההתנגדות בקוסינוס ואת ההיגב בסינוס. אין להכפיל בשתיים עבור דרך חזרה ברשת תלת־מופעית.",
      r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
      r`\begin{aligned}\Delta U_{CD}&=\sqrt3\cdot300\cdot(0.00365497\cdot0.82\\&\quad+0.004\cdot0.57236352)\end{aligned}`,
      r`\Delta U_{CD}\approx2.747\,\mathrm V`],
    ["עוברים ל־BC",
      "כאן הזרם 600 אמפר. מציבים את התנגדות החמרן. המפל גדול יותר גם מפני שהזרם גבוה יותר וגם מפני שהתנגדות הקטע גבוהה יותר.",
      r`\begin{aligned}\Delta U_{BC}&=\sqrt3\cdot600\cdot(0.00612745\cdot0.82\\&\quad+0.004\cdot0.57236352)\end{aligned}`,
      r`\Delta U_{BC}\approx7.601\,\mathrm V`]);

  explain3("איור לשאלה 3 בעמ׳ 3 · חיבור מפלי המתח שחושבו לפי עמ׳ 6 בנוסחאון מה״ט, פברואר 2026",
    ["מ־D אל C",
      "בין D ל־C עובר רק קטע CD. כדי שבסופו יהיו 400 וולט, בתחילתו צריך לפצות על המפל בו.",
      r`U_C=U_D+\Delta U_{CD}`,
      r`U_C\approx400+2.747=402.747\,\mathrm V`],
    ["מ־C אל B",
      "מוסיפים את המפל של BC. עוצרים בהדקי המשני בעומס. את המפל הפנימי של השנאי נוסיף רק בסעיף ב׳.",
      r`U_B=U_C+\Delta U_{BC}`,
      r`U_{B,\min}\approx402.747+7.601=410.348\,\mathrm V`,
      r`U_{B,\min}\approx410.35\,\mathrm V`]);

  explain3(book + "8 ו־6 · חישוב חוזר עם חמרן בשני הקטעים",
    ["מחליפים את ההתנגדות",
      "אם לפי ההבהרה שני הקטעים עשויים חמרן, גם ב־CD מציבים אחד חלקי 34. כעת ההתנגדות זהה לזו של BC.",
      r`R_{CD,Al}=\frac{1/34}{2\cdot240}\cdot100\approx0.00612745\,\Omega`],
    ["מוסיפים את המפל המעודכן",
      "עבור אותו חומר המפל בקטע האחרון הוא מחצית המפל ב־BC כי זורם בו חצי מהזרם. חוזרים מ־D אל B עם המפל המעודכן.",
      r`\begin{aligned}\Delta U_{CD,Al}&=\sqrt3\cdot300\cdot(0.00612745\cdot0.82\\&\quad+0.004\cdot0.57236352)\end{aligned}`,
      r`\Delta U_{CD,Al}\approx3.800\,\mathrm V`,
      r`U_{B,\min}\approx400+3.800+7.601`,
      r`U_{B,\min}\approx411.40\,\mathrm V`]);

  explain3(book + "12 · שנאי, התנגדות טורית לפי הפסדי הנחושת",
    ["משווים יחידות",
      "מכפילים את הערכים בקילו באלף. במכנה מעלים בריבוע את כל ההספק הנקוב לאחר ההמרה.",
      r`S_n=1000\,\mathrm{kVA}=10^6\,\mathrm{VA}`,
      r`\Delta P_{cu}=10.7\,\mathrm{kW}=10700\,\mathrm W`],
    ["מציבים בצד המשני",
      "מכניסים 10,700 ואט ואת ריבוע המתח הנקוב. הנוסחה משתמשת בהספק הנקוב של השנאי גם כאשר בפועל הוא בעומס חלקי.",
      r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
      r`R_{TR}=\frac{10700\cdot400^2}{(10^6)^2}`,
      r`R_{TR}=0.001712\,\Omega`]);

  explain3(book + "12 · שנאי, גודל עכבת הקצר וההיגב",
    ["מה מציבים עבור מתח הקצר?",
      "את 6 מחלקים במאה פעם אחת בלבד. התוצאה היא גודל העכבה באוהם, בצד המתח הנמוך.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
      r`Z_{TR}=\frac{6\cdot400^2}{100\cdot10^6}=0.0096\,\Omega`],
    ["מפרידים את ההיגב",
      "גודל העכבה הוא היתר במשולש הרכיבים. במחשבון מוציאים שורש מכל ההפרש של שני הריבועים. ההיגב קטן במקצת מגודל העכבה.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
      r`X_{TR}=\sqrt{0.0096^2-0.001712^2}`,
      r`X_{TR}\approx0.00944611\,\Omega`]);

  explain3(book + "21 · סעיף 8, מפל מתח בשנאי",
    ["איזה זרם מתאים?",
      "השנאי מזין את שלושת הצרכנים. מציבים את סכום זרמי העומס שחישבנו בסעיף א׳. הזרם הנקוב שייך לתנאי הדירוג של השנאי.",
      r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))\end{gathered}`],
    ["מחשבים במתח הנמוך",
      "את ההתנגדות וההיגב חישבנו בצד המשני. מציבים באוהם ואת הזרם באמפר, וכך מתקבל מפל מתח שלוב בוולטים.",
      r`\begin{aligned}\Delta U_{TR}&=\sqrt3\cdot1000\cdot(0.001712\cdot0.82\\&\quad+0.00944611\cdot0.57236352)\end{aligned}`,
      r`\Delta U_{TR}\approx11.796\,\mathrm V`]);

  explain3(book + "21 · סעיף 8, יחס השנאה משתנה",
    ["מה קבוע ומה משתנה?",
      "מתח ההזנה בפועל בנקודה A הוא 22,320 וולט. המתח הנקוב בראשוני בדרגה אפס הוא 22,000 וולט ובמשני 400 וולט. גודל כל צעד הוא 2.5%.",
      r`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`],
    ["מחשבים את הסף",
      "מוסיפים את מפל השנאי למתח הדרוש ב־B. אם מתח הריקם נמוך מהסכום, המתח בצרכן האחרון יֵרד מתחת לדרישה.",
      r`U_0=U_B+\Delta U_{TR}`,
      r`U_{0,\min}\approx410.348+11.796`,
      r`U_{0,\min}\approx422.144\,\mathrm V`]);

  explain3(book + "21 · סעיף 8, הצבה ובידוד מתח המשני",
    ["איפה מתח הדרגה?",
      "באגף השמאלי של נוסחת היחס, מתח הדרגה הנקוב מופיע במונה. המתח שהרשת מספקת בפועל נשאר קבוע.",
      r`K_x=\frac{22000\cdot(1+\frac{n\cdot2.5}{100})}{400}=\frac{22320}{U_0}`],
    ["מבודדים את מתח הריקם",
      "מכפילים את השוויון במכנה הימני ומחלקים ביחס ההשנאה. ככל שמקטינים את מספר הליפופים הפעילים בראשוני היחס קטן, ולכן מתח המשני עולה.",
      r`K_x\cdot U_0=22320`,
      r`U_0=\frac{22320}{K_x}`,
      r`U_B=U_0-\Delta U_{TR}`,
      r`U_D=U_B-\Delta U_{BC}-\Delta U_{CD}`]);

  explain3(book + "21 · בדיקת דרגה מינוס אחת במתח הזנה של 22.32 קילו־וולט",
    ["מחשבים את יחס ההשנאה",
      "מתח הדרגה הנקוב קטן בצעד אחד של 2.5%. מחלקים אותו במתח הנקוב במשני כדי למצוא את היחס.",
      r`K_x(-1)=\frac{22000\cdot(1-\frac{1\cdot2.5}{100})}{400}`,
      r`K_x(-1)=\frac{21450}{400}=53.625`],
    ["האם היעד מתקיים?",
      "ב־B מתקבלים כ־404.43 וולט, אבל גם בכבלים יש מפל. בודקים את המתח ב־D ומקבלים פחות מ־400 וולט.",
      r`U_0(-1)=\frac{22320}{53.625}\approx416.224\,\mathrm V`,
      r`U_B(-1)\approx416.224-11.796=404.428\,\mathrm V`,
      r`U_D(-1)\approx404.428-7.601-2.747`,
      r`U_D(-1)\approx394.08\,\mathrm V`]);

  explain3(book + "21 · בדיקת דרגה מינוס שתיים",
    ["שני צעדים של 2.5%",
      "מפחיתים בסך הכול 5% מהמתח הנקוב של הראשוני. המתח 20,900 וולט הוא ערך הדרגה. בנקודה A עדיין מסופקים 22,320 וולט.",
      r`K_x(-2)=\frac{22000\cdot(1-\frac{2\cdot2.5}{100})}{400}`,
      r`K_x(-2)=\frac{20900}{400}=52.25`],
    ["בודקים את המתח בעומס",
      "מתח הריקם גבוה מהסף הדרוש. מחסרים את כל המפלים ומוודאים שגם ב־D נותרו יותר מ־400 וולט.",
      r`U_0(-2)=\frac{22320}{52.25}\approx427.177\,\mathrm V`,
      r`U_B(-2)\approx427.177-11.796=415.381\,\mathrm V`,
      r`U_D(-2)\approx415.381-7.601-2.747`,
      r`U_D(-2)\approx405.03\,\mathrm V`]);

  explain3(book + "21 ו־6 · בדיקת הדרגות עם שני קטעי חמרן",
    ["מעדכנים את הסף",
      "המפל בכבלים גדל. לכן נדרש מתח ריקם גבוה מעט יותר. דרגה מינוס אחת עדיין אינה מספיקה.",
      r`U_{0,\min,Al}\approx411.401+11.796=423.197\,\mathrm V`,
      r`U_D(-1)\approx404.428-7.601-3.800`,
      r`U_D(-1)\approx393.03\,\mathrm V`],
    ["בודקים דרגה מינוס שתיים",
      "גם לאחר הפחתת המפל הגדול יותר בקטע האחרון נותר מתח גבוה מ־400 וולט.",
      r`U_D(-2)\approx415.381-7.601-3.800`,
      r`U_D(-2)\approx403.98\,\mathrm V`]);

  explain3(book + "9 · הספק פעיל ברשת תלת־מופעית, ועמ׳ 6 · רכיב הזרם הפעיל",
    ["מבינים את הקשר",
      "בכניסה לקו ההספק הכולל תלוי במתח השלוב וברכיב הפעיל של הזרם. כשההספק נשמר, עלייה במתח גוררת ירידה ברכיב הפעיל.",
      r`P_\Sigma=P_{l1}=\sqrt3\cdot U\cdot I_{a1}`],
    ["עוברים לזרם המלא",
      "מקדם ההספק קבוע, לכן גם גודל הזרם קטן באותו יחס. לפי נתון השאלה מוסיפים למתח המקורי 2.5 אחוזים מערכו.",
      r`I_a=I\cdot\cos\varphi^\circ`,
      r`U_2=U_1\cdot(1+\frac{2.5}{100})=1.025\cdot U_1`]);

  explain3(book + "20 · זרם בעומס מרבי",
    ["מציבים לפני ואחרי",
      "במצב הראשון משתמשים במתח המקורי. במצב השני המתח במכנה מוכפל ב־1.025. ההספק ומקדם ההספק נשארים ללא שינוי.",
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`I_1=\frac{P}{\sqrt3\cdot U_1\cdot\cos\varphi}`,
      r`I_2=\frac{P}{\sqrt3\cdot1.025\cdot U_1\cdot\cos\varphi}`],
    ["מחלקים את הזרמים",
      "מחלקים את הביטוי השני בראשון ומצמצמים את הגורמים המשותפים. בכל קטע הזרם החדש הוא כ־97.56 אחוזים מהזרם המקורי.",
      r`\frac{I_2}{I_1}=\frac{P}{\sqrt3\cdot1.025\cdot U_1\cdot\cos\varphi}\cdot\frac{\sqrt3\cdot U_1\cdot\cos\varphi}{P}`,
      r`\frac{I_2}{I_1}=\frac{1}{1.025}\approx0.97561`]);

  explain3(book + "9 · הפסדי הספק בקו תלת־מופעי",
    ["מחלקים הפסד חדש בישן",
      "שלוש הפאזות ואותה התנגדות מופיעות במונה ובמכנה. לאחר הצמצום נשאר יחס הזרמים בריבוע.",
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`\frac{\Delta P_2}{\Delta P_1}=\frac{3\cdot I_2^2\cdot R}{3\cdot I_1^2\cdot R}=\left(\frac{I_2}{I_1}\right)^2`],
    ["מבדילים בין מה שנשאר לבין מה שנחסך",
      "היחס שקיבלנו אומר שנותרו כ־95.18 אחוזים מההפסדים המקוריים. כדי למצוא את השינוי באחוזים מחסרים אחת מהיחס ומכפילים במאה. סימן שלילי מציין ירידה.",
      r`\frac{\Delta P_2}{\Delta P_1}=\left(\frac{1}{1.025}\right)^2\approx0.951814`,
      r`(0.951814-1)\cdot100\%\approx-4.82\%`]);

  explain3(book + "9 · הפסדי הספק כאשר הזרם נשמר",
    ["זרם קבוע",
      "אם הזרם נשאר קבוע, מציבים את אותו זרם גם אחרי שינוי המתח.",
      r`I_2=I_1`],
    ["אין שינוי בהפסדים",
      "ביחס ההפסדים מקבלים אותו ביטוי במונה ובמכנה. היחס הוא אחת ולכן השינוי הוא אפס.",
      r`\frac{\Delta P_2}{\Delta P_1}=\frac{3\cdot I_1^2\cdot R}{3\cdot I_1^2\cdot R}=1`,
      r`(1-1)\cdot100\%=0\%`]);

  explain3(book + "3 · זרם מופע בעומס מאוזן, ועמ׳ 9 · הפסדי הספק",
    ["הרחבה לעכבת עומס קבועה",
      "בוחרים בביטוי הימני של נוסחת הזרם. באותו חיבור, מתח המופע גדל באותו יחס כמו המתח השלוב. כשהעכבה נשמרת, גם הזרם גדל באותו יחס.",
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`\frac{I_2}{I_1}=\frac{1.025\cdot U_{ph}/Z_{ph}}{U_{ph}/Z_{ph}}=1.025`],
    ["בודקים את כיוון השינוי",
      "מציבים את יחס הזרמים בריבוע כמו בשלב הקודם. כאן יחס ההפסדים גדול מאחת ולכן ההפסדים גדלים.",
      r`\frac{\Delta P_2}{\Delta P_1}=(1.025)^2=1.050625`,
      r`(1.050625-1)\cdot100\%\approx+5.06\%`]);
}
