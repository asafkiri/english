// Questionnaire 90624, Summer B 2023. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function summerB23Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2023-summer-b-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`\underline S_1=\textcolor{#1d4e89}{S_1}\angle\cos^{-1}(\textcolor{#087066}{\cos\varphi_1})`,
    r`\underline S_1=\textcolor{#1d4e89}{250}\angle\cos^{-1}(\textcolor{#087066}{0.85})`
  ], book + "3, 6 · הספק של לוח אחד",
    step("מה נותנת הטבלה?",
      "הגודל כבר נתון בקילו־וולט־אמפר. מקדם ההספק הוא הקוסינוס של הזווית בין המתח לזרם. במחשבון במעלות מוצאים את הזווית בעזרת קוסינוס הפוך.",
      r`\varphi_1=\cos^{-1}(0.85)\approx31.79^\circ`),
    step("איך מציבים את הזווית?",
      "העומס השראי ולכן זווית ההספק חיובית. במעבר לצורה מלבנית קוראים את ההספק הפעיל ואת ההספק ההיגבי.",
      r`\underline S_1=250\angle31.79^\circ`,
      r`\approx212.5+j131.70\,\mathrm{kVA}`));

  add(1, [
    r`\underline S_\Sigma=\textcolor{#1d4e89}{P_\Sigma}+j\textcolor{#087066}{Q_\Sigma}`,
    r`\underline S_\Sigma=\textcolor{#1d4e89}{1888.1}+j\textcolor{#087066}{1061.96}`
  ], book + "6 · חמשת הלוחות",
    step("מחברים את הרכיבים הפעילים",
      "בכל שורה כופלים את גודל ההספק במקדם ההספק שלה. כל חמשת הלוחות מוזנים גם כשקו הזנה אחד מושבת.",
      r`P_\Sigma=\sum S_k\cos\varphi_k=1888.1\,\mathrm{kW}`),
    step("מחברים את הרכיבים ההיגביים",
      "כל העומסים בטבלה השראיים. מחברים אותם בסימן חיובי. רק בסוף מוצאים את גודל הסכום.",
      r`Q_\Sigma=\sum S_k\sin\varphi_k\approx1061.96\,\mathrm{kvar}`,
      r`\lvert\underline S_\Sigma\rvert=\sqrt{P_\Sigma^2+Q_\Sigma^2}`));

  add(1, [
    r`I_H=\frac{\textcolor{#1d4e89}{S_\Sigma}}{\sqrt3\cdot\textcolor{#087066}{U_H}}`,
    r`I_H=\frac{\textcolor{#1d4e89}{2166.26}}{\sqrt3\cdot\textcolor{#087066}{22}}`,
    r`I_H\approx56.85\ \mathrm A`
  ], book + "3, 20 · זרם הקו במתח גבוה לפי העומסים",
    step("למה שורש שלוש?",
      "בהזנה מאוזנת ההספק הכולל הוא פי שלושה מההספק למופע. מחליפים את מתח המופע במתח שלוב חלקי שורש שלוש.",
      r`S=3(U_H/\sqrt3)I_H=\sqrt3 U_H I_H`),
    step("מבודדים את הזרם",
      "כל קו צריך להזין את כל העומס לבדו. בשלב הזה מזניחים את צריכת השנאים. קילו־וולט־אמפר חלקי קילו־וולט נותן אמפר.",
      r`I_H=\frac{2166.26}{\sqrt3\cdot22}\approx56.85\,\mathrm A`));

  add(1, [
    r`\beta=\frac{\textcolor{#1d4e89}{S_\Sigma}}{2\cdot\textcolor{#087066}{S_n}}`,
    r`\beta=\frac{\textcolor{#1d4e89}{2166.26}}{2\cdot\textcolor{#087066}{1250}}`,
    r`\beta\approx0.86650`
  ], book + "21 · העמסה של שנאי יחיד",
    step("כמה עובר בכל שנאי?",
      "בחישוב הזה מניחים ששני שנאים זהים פעילים ומתחלקים שווה בשווה בעומס.",
      r`S_T=S_\Sigma/2`),
    step("משווים להספק הנקוב",
      "מחלקים את העומס של שנאי אחד בדירוג שלו. באותו מתח זה גם היחס בין זרם העבודה לזרם הנקוב.",
      r`\beta=\frac{2166.26/2}{1250}\approx0.8665`));

  add(1, [
    r`x=\sqrt{\left(\frac{\textcolor{#1d4e89}{u_{k\%}}}{100}\right)^2-\left(\frac{\textcolor{#087066}{P_{\rm Cu}}}{\textcolor{#733b94}{S_n}}\right)^2}`,
    r`x=\sqrt{\left(\frac{\textcolor{#1d4e89}{6.2}}{100}\right)^2-\left(\frac{\textcolor{#087066}{8.6}}{\textcolor{#733b94}{1250}}\right)^2}`,
    r`x\approx0.061617`
  ], book + "12, 21 · החלק ההיגבי של מתח הקצר",
    step("מפרידים התנגדות מהיגב",
      "הפסדי הנחושת בזרם נקוב הם הספק פעיל. בחלוקה בהספק הנקוב הם נותנים את הרכיב ההתנגדותי היחסי. את מתח הקצר ממירים מאחוזים לשבר.",
      r`r=\frac{3I_n^2R_T}{S_n}=\frac{8.6}{1250}`,
      r`z=6.2/100=0.062`),
    step("משתמשים בפיתגורס",
      "הגודל הכולל הוא היתר. מחסרים את ריבוע הרכיב ההתנגדותי ומוציאים שורש. התוצאה היא יחס ללא יחידות.",
      r`z^2=r^2+x^2`,
      r`x=\sqrt{0.062^2-0.00688^2}\approx0.061617`));

  add(1, [
    r`P_H=\textcolor{#1d4e89}{P_\Sigma}+2(\textcolor{#087066}{P_0}+\textcolor{#733b94}{P_{\rm Cu}}\cdot\textcolor{#994910}{\beta}^2)`,
    r`P_H=\textcolor{#1d4e89}{1888.1}+2(\textcolor{#087066}{1.2}+\textcolor{#733b94}{8.6}\cdot\textcolor{#994910}{0.86650}^2)`,
    r`P_H\approx1903.41\ \mathrm{kW}`
  ], book + "9, 21 · הספק פעיל בצד הכניסה",
    step("מה צורך שנאי אחד?",
      "במתח קבוע מניחים שהפסדי הריקם קבועים. הפסדי הנחושת תלויים בריבוע הזרם ולכן כופלים אותם בריבוע ההעמסה. הנתונים הומרו לקילוואט.",
      r`\Delta P_T=1.2+8.6\beta^2`),
    step("מוסיפים לצריכת הלוחות",
      "שני השנאים הפעילים צורכים כל אחד את ההפסד שחושב.",
      r`P_H=1888.1+2\Delta P_T\approx1903.41\,\mathrm{kW}`));

  add(1, [
    r`Q_H=\textcolor{#1d4e89}{Q_\Sigma}+2\cdot\textcolor{#087066}{S_n}\cdot\textcolor{#733b94}{x}\cdot\textcolor{#994910}{\beta}^2`,
    r`Q_H=\textcolor{#1d4e89}{1061.96}+2\cdot\textcolor{#087066}{1250}\cdot\textcolor{#733b94}{0.061617}\cdot\textcolor{#994910}{0.86650}^2`,
    r`Q_H\approx1177.62\ \mathrm{kvar}`
  ], book + "12, 21 · ההספק ההיגבי של השנאים",
    step("מה מייצג הרכיב היחסי?",
      "בהעמסה נקובה כופלים אותו בהספק הנקוב כדי לקבל את ההספק ההיגבי של היגב הפיזור. בעומס חלקי הוא קטן לפי ריבוע הזרם.",
      r`Q_{X,n}=3I_n^2X_T=xS_n`,
      r`Q_X=\beta^2xS_n`),
    step("מוסיפים את שני השנאים",
      "בהיעדר נתוני זרם ריקם מזניחים את ההספק ההיגבי של המגנוט. לכן זו הערכה בקילו־ואר.",
      r`Q_H=1061.96+2Q_X\approx1177.62`));

  add(1, [
    r`I_H=\frac{\sqrt{\textcolor{#1d4e89}{P_H}^2+\textcolor{#087066}{Q_H}^2}}{\sqrt3\cdot\textcolor{#733b94}{U_H}}`,
    r`I_H=\frac{\sqrt{\textcolor{#1d4e89}{1903.41}^2+\textcolor{#087066}{1177.62}^2}}{\sqrt3\cdot\textcolor{#733b94}{22}}`,
    r`I_H\approx58.74\ \mathrm A`
  ], book + "6, 20 · זרם כולל צריכת השנאים",
    step("מעדכנים את משולש ההספק",
      "משתמשים בשני הרכיבים בצד הכניסה. מוצאים את היתר בקילו־וולט־אמפר.",
      r`S_H=\sqrt{1903.41^2+1177.62^2}`),
    step("מחלקים במתח ובשורש שלוש",
      "המתח עדיין 22 קילו־וולט. הזרם גדל מעט כי הקו מספק גם את צריכת השנאים.",
      r`I_H=S_H/(\sqrt3\cdot22)\approx58.74\,\mathrm A`));

  add(1, [
    r`X_g=\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_k}}\cdot1000`,
    r`X_g=\frac{\textcolor{#1d4e89}{400}^2}{\textcolor{#087066}{250\cdot10^6}}\cdot1000`,
    r`X_g=0.640\ \mathrm{m\Omega}`
  ], book + "3, 12 · עכבת רשת מיוחסת לצד 400 וולט",
    step("מוצאים זרם מהספק הקצר",
      "מחשבים הכול באותו צד של השנאי. ההספק תלת־מופעי והמתח שלוב.",
      r`I_k=\frac{250\cdot10^6}{\sqrt3\cdot400}`),
    step("מחלקים לפי חוק אוהם",
      "מחלקים את מתח המופע בזרם. שני השורשים מצטמצמים ומתקבל מתח בריבוע. מזניחים את התנגדות הרשת.",
      r`X_g=\frac{U/\sqrt3}{I_k}=\frac{U^2}{S_k}`,
      r`0.000640\,\Omega=0.640\,\mathrm{m\Omega}`));

  add(1, [
    r`Z_T=\frac{\textcolor{#1d4e89}{u_{k\%}}}{100}\cdot\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}\cdot1000`,
    r`Z_T=\frac{\textcolor{#1d4e89}{6.2}}{100}\cdot\frac{\textcolor{#087066}{400}^2}{\textcolor{#733b94}{1.25\cdot10^6}}\cdot1000`,
    r`Z_T=7.936\ \mathrm{m\Omega}`
  ], book + "3, 12 · גודל עכבת שנאי אחד",
    step("מוצאים זרם נקוב",
      "בניסוי קצר מספיקים 6.2 אחוזים מהמתח הנקוב כדי להזרים את הזרם הנקוב.",
      r`I_n=\frac{1.25\cdot10^6}{\sqrt3\cdot400}\approx1804.22\,\mathrm A`,
      r`U_{k,ph}=0.062\cdot400/\sqrt3`),
    step("משתמשים בחוק אוהם",
      "מחלקים את מתח הקצר למופע בזרם הנקוב. הכפל באלף ממיר מאוהם למילי־אוהם.",
      r`Z_T=\frac{U_{k,ph}}{I_n}=0.062\frac{U^2}{S_n}`,
      r`Z_T=0.007936\,\Omega=7.936\,\mathrm{m\Omega}`));

  add(1, [
    r`R_T=\frac{\textcolor{#1d4e89}{P_{\rm Cu}}\cdot\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}^2}\cdot1000`,
    r`R_T=\frac{\textcolor{#1d4e89}{8600}\cdot\textcolor{#087066}{400}^2}{\textcolor{#733b94}{(1.25\cdot10^6)}^2}\cdot1000`,
    r`R_T=0.88064\ \mathrm{m\Omega}`
  ], book + "9, 12 · התנגדות השנאי",
    step("מתחילים מהפסדי הנחושת",
      "הנתון 8600 ואט כולל שלושה מופעים בזרם נקוב. מבודדים התנגדות של מופע אחד.",
      r`\Delta P_{Cu}=3I_n^2R_T`,
      r`R_T=\frac{8600}{3\cdot1804.22^2}\,\Omega`),
    step("למה ההספק במכנה בריבוע?",
      "מציבים את הזרם הנקוב בריבוע. הגורם שלוש מצטמצם. בסוף ממירים למילי־אוהם.",
      r`3I_n^2=S_n^2/U^2`,
      r`R_T=\frac{\Delta P_{Cu}U^2}{S_n^2}=0.88064\,\mathrm{m\Omega}`));

  add(1, [
    r`X_T=\sqrt{\textcolor{#1d4e89}{Z_T}^2-\textcolor{#087066}{R_T}^2}`,
    r`X_T=\sqrt{\textcolor{#1d4e89}{7.936}^2-\textcolor{#087066}{0.88064}^2}`,
    r`X_T\approx7.88699\ \mathrm{m\Omega}`
  ], book + "12 · משולש העכבה",
    step("מהו היתר?",
      "ההתנגדות וההיגב ניצבים זה לזה במישור המרוכב. הגודל שנמצא מניסוי הקצר הוא היתר.",
      r`Z_T^2=R_T^2+X_T^2`),
    step("מבודדים את ההיגב",
      "מחסרים את ריבוע ההתנגדות. בוחרים בשורש החיובי כי ההיגב השראי. כל הערכים במילי־אוהם.",
      r`X_T=\sqrt{7.936^2-0.88064^2}\approx7.887`));

  add(1, [
    r`\underline Z_k=j\textcolor{#1d4e89}{X_g}+\frac{\textcolor{#087066}{R_T}+j\textcolor{#733b94}{X_T}}{2}`,
    r`\underline Z_k=j\textcolor{#1d4e89}{0.640}+\frac{\textcolor{#087066}{0.88064}+j\textcolor{#733b94}{7.88699}}{2}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 2 · הנחת מקור משותף, סעיף ב׳",
    step("מה מחובר במקביל?",
      "שני השנאים זהים. הזרם מתחלק ביניהם ולכן העכבה השקולה שלהם היא מחצית מעכבת שנאי יחיד.",
      r`\underline Z_{T,\parallel}=\frac{\underline Z_T^2}{2\underline Z_T}=\frac{\underline Z_T}{2}`),
    step("למה היגב הרשת נשאר שלם?",
      "במודל הזה כל הזרם עובר ברשת המשותפת לפני הפיצול. מוסיפים אותה פעם אחת בטור. היחידות מילי־אוהם.",
      r`\underline Z_k=j0.640+\frac{0.88064+j7.88699}{2}`));

  add(1, [
    r`\underline I_{k,\max}=\frac{1.1\cdot\textcolor{#1d4e89}{U}}{\sqrt3\cdot\textcolor{#087066}{\underline Z_k}}`,
    r`\underline I_{k,\max}=\frac{1.1\cdot\textcolor{#1d4e89}{400}}{\sqrt3\cdot\textcolor{#087066}{(0.44032+j4.583495)}}`
  ], book + "11 · קצר תלת־מופעי מרבי",
    step("בוחרים מתח למופע",
      "מחשבים במתח מוגדל לפי מקדם 1.1. את מתח הקו מחלקים בשורש שלוש.",
      r`U_{ph,\max}=1.1\cdot400/\sqrt3`),
    step("מחלקים בעכבת המסלול",
      "במחשבון מרוכב מציבים את כל העכבה בסוגריים. לכושר ההפסקה משתמשים בגודל הזרם. וולט חלקי מילי־אוהם נותן קילו־אמפר.",
      r`\underline I_k=\frac{U_{ph,\max}}{0.44032+j4.583495}`,
      r`\lvert I_k\rvert\approx55.17\,\mathrm{kA}`));

  add(1, [
    r`\underline Z_k=\frac{\textcolor{#1d4e89}{R_T}+j\textcolor{#087066}{X_T}+j\textcolor{#733b94}{X_g}}{2}`,
    r`\underline Z_k=\frac{\textcolor{#1d4e89}{0.88064}+j\textcolor{#087066}{7.88699}+j\textcolor{#733b94}{0.640}}{2}`,
    r`\underline Z_k\approx0.44032+j4.26349\ \mathrm{m\Omega}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 2 · חלופת שני מקורות עצמאיים, סעיף ב׳",
    step("מה משתנה במסלול?",
      "רק אם לכל ענף מקור עצמאי בעל אותו הספק קצר, כל ענף כולל גם שנאי וגם עכבת רשת משלו.",
      r`\underline Z_{\rm branch}=R_T+jX_T+jX_g`),
    step("שני ענפים שווים במקביל",
      "כאן כל הסכום מתחלק בשתיים. העכבה במילי־אוהם קטנה יותר ולכן זרם הקצר גדל.",
      r`\underline Z_k=\underline Z_{\rm branch}/2`,
      r`\approx0.44032+j4.26349`));

  add(1, [
    r`Q_{400}=\textcolor{#1d4e89}{P_4}\left[\tan(\textcolor{#087066}{\varphi_1})-\tan(\textcolor{#733b94}{\varphi_2})\right]`,
    r`Q_{400}=\textcolor{#1d4e89}{752}\left[\tan(\textcolor{#087066}{\cos^{-1}0.80})-\tan(\textcolor{#733b94}{\cos^{-1}0.94})\right]`
  ], book + "16 · קיזוז מקומי בלוח 4",
    step("כמה הלוח צורך לפני הקיזוז?",
      "מהטבלה מוצאים הספק פעיל. במשולש ההספק הטנגנס הוא היחס בין ההספק ההיגבי לפעיל.",
      r`P_4=940\cdot0.80=752\,\mathrm{kW}`,
      r`Q_1=752\tan(\cos^{-1}0.80)=564\,\mathrm{kvar}`),
    step("כמה צריכה הרשת לספק אחריו?",
      "ההספק הפעיל נשאר קבוע. מציבים את מקדם ההספק הרצוי ומחסרים את היעד מהצריכה המקורית.",
      r`Q_2=752\tan(\cos^{-1}0.94)`,
      r`Q_{400}=Q_1-Q_2\approx291.06\,\mathrm{kvar}`));

  add(1, [
    r`Q_n=\textcolor{#1d4e89}{Q_{400}}\left(\frac{\textcolor{#087066}{U_n}}{\textcolor{#733b94}{U}}\right)^2`,
    r`Q_n=\textcolor{#1d4e89}{291.06045}\left(\frac{\textcolor{#087066}{440}}{\textcolor{#733b94}{400}}\right)^2`
  ], book + "16 · דירוג הקבל ב־440 וולט",
    step("למה היחס בריבוע?",
      "בקבל הזרם יחסי למתח. כפל הזרם במתח נותן תלות ריבועית במתח כאשר התדר והקיבול קבועים.",
      r`I_C=\omega CU,\qquad Q_C=UI_C`,
      r`Q_n/Q_{400}=(440/400)^2`),
    step("איזה מתח במונה?",
      "מחפשים את הדירוג במתח הגבוה יותר. לכן על הלוחית יופיע ערך גדול מהקיזוז בפועל ב־400 וולט.",
      r`Q_n=291.06045(440/400)^2`,
      r`\approx352.18\,\mathrm{kvar}`));

  add(2, [
    r`P_{\rm pumps}=\textcolor{#1d4e89}{n}\cdot\textcolor{#087066}{P_1}\cdot\textcolor{#733b94}{k}`,
    r`P_{\rm pumps}=\textcolor{#1d4e89}{40}\cdot\textcolor{#087066}{0.55}\cdot\textcolor{#733b94}{0.8}`,
    r`P_{\rm pumps}=17.6\ \mathrm{kW}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · הספק המשאבות",
    step("מתאימים יחידות",
      "550 ואט הם 0.55 קילוואט. אם כל המשאבות פועלות יחד בהספק הנתון, זה הסכום.",
      r`P_{\rm installed}=40\cdot0.55=22\,\mathrm{kW}`),
    step("מיישמים את מקדם ההתלכדות",
      "לפי השאלה מביאים בחשבון שמונים אחוזים מהסכום בביקוש המרבי.",
      r`P_{\rm pumps}=22\cdot0.8=17.6\,\mathrm{kW}`));

  add(2, [
    r`Q=\textcolor{#1d4e89}{P}\tan(\cos^{-1}(\textcolor{#087066}{\cos\varphi}))`,
    r`Q_{\rm pumps}=\textcolor{#1d4e89}{17.6}\tan(\cos^{-1}(\textcolor{#087066}{0.84}))`,
    r`Q_{\rm shop}=\textcolor{#1d4e89}{22}\tan(\cos^{-1}(\textcolor{#087066}{0.94}))\approx7.98493\ \mathrm{kvar}`
  ], book + "6 · משולש ההספק של המשאבות והחנות",
    step("מוצאים זווית ואז טנגנס",
      "מקדם ההספק הוא הקוסינוס של הזווית. הטנגנס של אותה זווית שווה לניצב ההיגבי חלקי הניצב הפעיל.",
      r`\varphi=\cos^{-1}c,\qquad\tan\varphi=Q/P`),
    step("כופלים בהספק הפעיל של כל קבוצה",
      "למשאבות משתמשים בביקוש אחרי ההתלכדות. לחנות לוקחים את הנתון הישיר. התוצאות בקילו־ואר בהנחת עומסים השראיים.",
      r`Q_p=17.6\tan(\cos^{-1}0.84)\approx11.37`,
      r`Q_s=22\tan(\cos^{-1}0.94)\approx7.98`));

  add(2, [
    r`S_{\rm EV}=\textcolor{#1d4e89}{n_f S_f k_f}+\textcolor{#087066}{n_s S_s k_s}`,
    r`S_{\rm EV}=\textcolor{#1d4e89}{10\cdot192\cdot0.3}+\textcolor{#087066}{7\cdot22\cdot0.4}`,
    r`S_{\rm EV}=576+61.6=637.6\ \mathrm{kVA}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · שתי שורות טבלת הטעינה",
    step("מחשבים כל סוג בנפרד",
      "לוקחים כמות כפול הספק מדומה לעמדה כפול מקדם בו־זמניות של אותה שורה. היחידות קילו־וולט־אמפר.",
      r`S_f=10\cdot192\cdot0.3=576`,
      r`S_s=7\cdot22\cdot0.4=61.6`),
    step("למה אפשר לחבר כאן גדלים?",
      "לשני סוגי העמדות אותו מקדם הספק השראי. וקטורי ההספק מצביעים לאותו כיוון.",
      r`S_{\rm EV}=576+61.6=637.6\,\mathrm{kVA}`));

  add(2, [
    r`\underline S_{\rm EV}=\textcolor{#1d4e89}{S_{\rm EV}}\angle\cos^{-1}(\textcolor{#087066}{\cos\varphi})`,
    r`\underline S_{\rm EV}=\textcolor{#1d4e89}{637.6}\angle\cos^{-1}(\textcolor{#087066}{0.95})`
  ], book + "3, 6 · הצגה מרוכבת של עמדות הטעינה",
    step("עוברים מגודל לזווית",
      "העמדות השראיות. במחשבון במעלות לוקחים זווית חיובית להספק.",
      r`\varphi=\cos^{-1}0.95\approx18.195^\circ`),
    step("מפרידים פעיל והיגבי",
      "ממירים את ההצגה הקוטבית למלבנית כדי לחבר לעומסים שזוויתם שונה.",
      r`P=637.6\cdot0.95=605.72\,\mathrm{kW}`,
      r`Q=637.6\sin\varphi\approx199.09\,\mathrm{kvar}`));

  add(2, [
    r`\underline S_\Sigma=\textcolor{#1d4e89}{P_\Sigma}+j\textcolor{#087066}{Q_\Sigma}`,
    r`\underline S_\Sigma=\textcolor{#1d4e89}{645.32}+j\textcolor{#087066}{218.44395}`
  ], book + "6 · דרישת התחנה כולה",
    step("מחברים לפי רכיבים",
      "בכל סכום כוללים את המשאבות, החנות והטעינה, כל אחת פעם אחת.",
      r`P=17.6+22+605.72=645.32`,
      r`Q\approx11.36848+7.98493+199.09054`),
    step("מוצאים את הגודל",
      "ההספק הפעיל וההיגבי ניצבים ולכן משתמשים בפיתגורס.",
      r`\underline S=P+jQ`,
      r`\lvert\underline S\rvert=\sqrt{P^2+Q^2}\approx681.29\,\mathrm{kVA}`));

  add(2, [
    r`W_{\rm day}=\textcolor{#1d4e89}{P_\Sigma}\cdot\textcolor{#087066}{t}`,
    r`W_{\rm day}=\textcolor{#1d4e89}{645.32}\cdot\textcolor{#087066}{24}`,
    r`W_{\rm day}=15\,487.68\ \mathrm{kWh}`
  ], book + "20 · אנרגיה פעילה ביממה",
    step("למה כופלים בזמן?",
      "קילוואט הוא הספק. במשך שעה אחת בעומס קבוע צורכים אותו מספר בקילוואט־שעה. בעומס משתנה מחברים את האנרגיה בכל פרק זמן.",
      r`W=\sum_k P_k t_k`),
    step("מה מניחים כאן?",
      "אין עקומת עומס יומית. אם כל התחנה צורכת את ההספק המחושב במשך 24 שעות שקולות, מתקבל האומדן הבא.",
      r`W=645.32\cdot24=15487.68\,\mathrm{kWh}`));

  add(2, [
    r`W_{S,\rm station}=\textcolor{#1d4e89}{S_\Sigma}\cdot\textcolor{#087066}{t}`,
    r`W_{S,\rm station}=\textcolor{#1d4e89}{681.28970}\cdot\textcolor{#087066}{24}`,
    r`W_{S,\rm station}\approx16\,350.95\ \mathrm{kVAh}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · יחידות התעריף בסעיף ד׳",
    step("באיזה הספק משתמשים?",
      "בשאלון המחיר נקוב ליחידת הספק מדומה כפול זמן. לכל התחנה לוקחים את גודל ההספק הכולל.",
      r`\lvert S_\Sigma\rvert=\sqrt{645.32^2+218.44395^2}`),
    step("כופלים בשעות השקולות",
      "זו הכמות היומית של כל התחנה ביחידות התעריף, בהנחת העומס שבפתרון.",
      r`W_{S,\rm station}=681.28970\cdot24`,
      r`\approx16350.95\,\mathrm{kVAh}`));

  add(2, [
    r`W_{S,\rm EV}=\textcolor{#1d4e89}{S_{\rm EV}}\cdot\textcolor{#087066}{t}`,
    r`W_{S,\rm EV}=\textcolor{#1d4e89}{637.6}\cdot\textcolor{#087066}{24}`,
    r`W_{S,\rm EV}=15\,302.4\ \mathrm{kVAh}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · כמות הטעינה הנמכרת",
    step("על מה מתקבל הרווח?",
      "רק על המכירה בעמדות. מחברים טעינה מהירה ואיטית לפי הביקוש שלהן.",
      r`S_{\rm EV}=576+61.6`),
    step("עוברים ליום",
      "מכפילים במספר השעות השקולות. אם בפועל העמדות פעילות פחות, מציבים כאן את הזמן המתאים.",
      r`W_{S,\rm EV}=637.6\cdot24`,
      r`=15302.4\,\mathrm{kVAh}`));

  add(2, [
    r`g=(1+\textcolor{#1d4e89}{r})^{\textcolor{#087066}{n}}`,
    r`g=(1+\textcolor{#1d4e89}{0.08})^{\textcolor{#087066}{6}}`,
    r`g\approx1.586874`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · גידול שנתי לאורך שש שנים",
    step("למה כופלים ב־1.08?",
      "כל שנה מתחילה במלוא הביקוש של השנה הקודמת ומוסיפה שמונה אחוזים ממנו.",
      r`S_1=S_0+0.08S_0=1.08S_0`),
    step("למה חזקה שישית?",
      "גם בשנה השנייה כופלים את התוצאה הקודמת. חוזרים על הפעולה שש פעמים.",
      r`S_2=1.08^2 S_0`,
      r`g=S_6/S_0=1.08^6\approx1.586874`));

  add(2, [
    r`\begin{aligned}\underline S_6&=\textcolor{#1d4e89}{\underline S_{\rm fixed}}\\&\quad+\textcolor{#087066}{\underline S_{\rm EV}}\cdot\textcolor{#733b94}{g}\end{aligned}`,
    r`\begin{aligned}\underline S_6&=\textcolor{#1d4e89}{(39.60+j19.35341)}\\&\quad+\textcolor{#087066}{(605.72+j199.09054)}\cdot\textcolor{#733b94}{1.08^6}\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · מה גדל בסעיף ג׳",
    step("מפרידים את הצריכה הקבועה",
      "הגידול מתייחס לטעינה. מניחים שהחנות והמשאבות נשארות באותו עומס ושמקדם ההספק של העמדות נשמר.",
      r`\underline S_{\rm fixed}=39.60+j19.35341`),
    step("מגדילים את שני רכיבי הטעינה",
      "כופלים בסוגריים את כל ההספק המרוכב של העמדות. מוסיפים את החלק הקבוע ורק אז מחשבים גודל.",
      r`\underline S_6=\underline S_{\rm fixed}+1.08^6\underline S_{\rm EV}`,
      r`\lvert S_6\rvert\approx1055.47\,\mathrm{kVA}`));

  add(2, [
    r`I_6=\frac{\textcolor{#1d4e89}{S_6}}{\sqrt3\cdot\textcolor{#087066}{U_L}}`,
    r`I_6=\frac{\textcolor{#1d4e89}{1055.47}}{\sqrt3\cdot\textcolor{#087066}{0.4}}`,
    r`I_6\approx1523.44\ \mathrm A`
  ], book + "3, 20 · זרם החיבור העתידי",
    step("מבודדים זרם מהספק תלת־מופעי",
      "מניחים חיבור מאוזן במתח שלוב של 400 וולט. מקדם ההספק כבר נכלל בחישוב ההספק המדומה.",
      r`S_6=\sqrt3 U_L I_6`),
    step("מתאימים יחידות",
      "מחלקים קילו־וולט־אמפר בקילו־וולט לקבלת אמפר. בחירת דרגת חיבור תלויה בדרגות הזמינות.",
      r`I_6=\frac{1055.47}{\sqrt3\cdot0.4}\approx1523.44\,\mathrm A`));

  add(2, [
    r`B=\textcolor{#1d4e89}{n_f C_f}+\textcolor{#087066}{n_s C_s}+\textcolor{#733b94}{C_{\rm grid}}`,
    r`B=\textcolor{#1d4e89}{10\cdot10\,000}+\textcolor{#087066}{7\cdot5\,000}+\textcolor{#733b94}{6\,000}`,
    r`B=141\,000\ \text{₪}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · עלות ההשקעה הראשונית",
    step("מחשבים עלות התקנה",
      "כופלים את מספר העמדות במחיר ליחידה בשקלים. משלמים על כל העמדות המותקנות גם אם רק חלקן פועלות יחד.",
      r`B_f=10\cdot10000,\qquad B_s=7\cdot5000`),
    step("מוסיפים הגדלת חיבור פעם אחת",
      "זו הוצאה משותפת לכל התחנה.",
      r`B=100000+35000+6000=141000`));

  add(2, [
    r`0.4\cdot0.05=0.02\ \text{₪}/\mathrm{kVAh}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · רווח ליחידת טעינה",
    step("ממירים אחוז לשבר",
      "לפי פירוש התעריף בפתרון בסיס החישוב הוא 0.40 ש״ח ליחידת חיוב.",
      r`5\%=5/100=0.05`),
    step("כופלים במחיר",
      "מקבלים שתי אגורות רווח לכל קילו־וולט־אמפר־שעה שנמכר בעמדות.",
      r`m=0.40\cdot0.05=0.02`));

  add(2, [
    r`G=\textcolor{#1d4e89}{W_{S,\rm EV}}\cdot\textcolor{#087066}{N}\cdot\textcolor{#733b94}{m}`,
    r`G=\textcolor{#1d4e89}{15\,302.4}\cdot\textcolor{#087066}{365}\cdot\textcolor{#733b94}{0.02}`,
    r`G=111\,707.52\ \text{₪}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · רווח שנתי מהטעינה לפני ההוצאה השנתית",
    step("כמה נמכר בשנה?",
      "כופלים את הכמות היומית של העמדות בלבד ב־365 ימים, בהנחת מכירות קבועות.",
      r`W_{\rm year}=15302.4\cdot365`),
    step("כופלים ברווח ליחידה",
      "התוצאה בשקלים לשנה, לפני הפחתת הריבית והפחת שבשאלה.",
      r`G=W_{\rm year}\cdot0.02=111707.52`));

  add(2, [
    r`T=\frac{\textcolor{#1d4e89}{B}}{\textcolor{#087066}{G}-\textcolor{#733b94}{k}\cdot\textcolor{#1d4e89}{B}}`,
    r`T=\frac{\textcolor{#1d4e89}{141\,000}}{\textcolor{#087066}{111\,707.52}-\textcolor{#733b94}{0.10}\cdot\textcolor{#1d4e89}{141\,000}}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · זמן החזר פשוט לפי הנחות סעיף ד׳",
    step("כמה נשאר בכל שנה?",
      "הריבית והפחת יחד הם עשרה אחוזים מההשקעה לפי השאלון. מחסרים אותם פעם אחת מהרווח השנתי במודל הלימודי.",
      r`kB=0.10\cdot141000=14100`,
      r`G-kB=97607.52`),
    step("מתי הסכום המצטבר מכסה את ההשקעה?",
      "מניחים סכום שנתי קבוע ללא היוון. משווים את המכפלה להשקעה, מחלקים ברווח השנתי וממירים משנים לחודשים.",
      r`T(G-kB)=B`,
      r`T=141000/97607.52\approx1.445`,
      r`12T\approx17.3`));

  add(2, [
    r`\frac{14\,100}{637.6\cdot365\cdot0.02}\approx3.03`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 3 · מספר שעות הטעינה הדרוש לכיסוי ההוצאה השנתית",
    step("מציבים זמן יומי לא ידוע",
      "בכל שעה שקולה העמדות מוכרות כמות המתאימה למלוא הביקוש המחושב. כופלים במספר הימים וברווח ליחידה.",
      r`G(t)=637.6t\cdot365\cdot0.02`),
    step("משווים להוצאה השנתית",
      "מחלקים בכל מה שכופל את הזמן. בדיוק בסף אין יתרה להחזר ההשקעה. דרוש מספר שעות גדול ממנו.",
      r`t=\frac{14100}{637.6\cdot365\cdot0.02}\approx3.03`));

  add(2, [
    r`I_{LN}=\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{Z_{LN}}}`,
    r`I_{LN}=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{40}}`,
    r`I_{LN}=5.75\ \mathrm{kA}`
  ], book + "11 · חוק אוהם ללולאה בין מופע לאפס",
    step("בוחרים עמודה בטבלת המדידות",
      "מתח הלולאה הוא מתח מופעי. בעמודה של האפס נמדדו 40 מילי־אוהם.",
      r`Z_{LN}=0.040\,\Omega`),
    step("מחלקים מתח בעכבה",
      "מקבלים את זרם התקלה הצפוי בטבלה. בחלוקה ישירה במילי־אוהם התוצאה בקילו־אמפר.",
      r`I_{LN}=230/0.040=5750\,\mathrm A`));

  add(2, [
    r`I_{LPE}=\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{Z_{LPE}}}`,
    r`I_{LPE}=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{530}}`,
    r`I_{LPE}\approx0.434\ \mathrm{kA}`
  ], book + "11 · חוק אוהם ללולאה דרך מוליך ההגנה",
    step("מה השתנה במדידה?",
      "המתח עדיין מופעי. מסלול החזרה דרך מוליך ההגנה מציג עכבה גבוהה בהרבה לפי העמודה המתאימה.",
      r`Z_{LPE}=530\,\mathrm{m\Omega}=0.530\,\Omega`),
    step("לכן זרם התקלה קטן",
      "מחלקים את אותו מתח בעכבה החדשה. ההבדל בין המדידות הוא רמז לשיטת ההגנה. לזיהוי ודאי דרושה בדיקת החיבורים.",
      r`I_{LPE}=230/0.530\approx434\,\mathrm A`));

  add(3, [
    r`S_A=\textcolor{#1d4e89}{P_A}+\textcolor{#1d4e89}{P_A}\tan(\cos^{-1}\textcolor{#087066}{PF_A})\,i`,
    r`S_A=\textcolor{#1d4e89}{325}+\textcolor{#1d4e89}{325}\tan(\cos^{-1}\textcolor{#087066}{0.89})\,i`
  ], book + "6 · הספק מרוכב של כל אצטדיון",
    step("מוצאים את הרכיב החסר",
      "נתון ההספק הפעיל. במשולש ההספק הטנגנס הוא הרכיב ההיגבי חלקי הפעיל.",
      r`\varphi=\cos^{-1}PF,\qquad Q=P\tan\varphi`),
    step("מה הסימן?",
      "באצטדיון A העומס השראי ולכן מוסיפים רכיב מדומה חיובי. באצטדיון C הוא קיבולי ולכן מציבים רכיב מדומה שלילי.",
      r`\underline S_A=325+i\,325\tan(\cos^{-1}0.89)`,
      r`\approx325+166.5024i\,\mathrm{kVA}`));

  add(3, [
    r`S_{OA}=\frac{\begin{gathered}\textcolor{#1d4e89}{d_A S_A}\\{}+\textcolor{#087066}{d_B S_B}\\{}+\textcolor{#733b94}{d_C S_C}\\{}+\textcolor{#994910}{d_D S_D}\end{gathered}}{L}`,
    r`S_{OA}=\frac{\begin{gathered}\textcolor{#1d4e89}{4.35(325+166.5024i)}\\{}+\textcolor{#087066}{1.85(560+654.7125i)}\\{}+\textcolor{#733b94}{1.05(280-224.6388i)}\\{}+\textcolor{#994910}{0.20(854+1138.6667i)}\end{gathered}}{4.90}`
  ], book + "8 · הזנה משני קצוות באותו מתח",
    step("פורסים את הטבעת על קו",
      "שני קצות הקו הם אותה נקודת הזנה. לדוגמה, אל A יש דרך קצרה משמאל ודרך ארוכה מימין. <svg viewBox=\"0 0 300 108\" style=\"width:100%;direction:ltr\" role=\"img\" aria-label=\"הטבעת פרוסה. משמאל עד A יש 0.55 קילומטר ומימין עד A יש 4.35 קילומטר\"><path d=\"M16 46H284\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M46 56V68H284V56\" stroke=\"#17877e\" stroke-width=\"2\" fill=\"none\"/><g fill=\"currentColor\" text-anchor=\"middle\" font-size=\"14\"><text x=\"16\" y=\"31\">O</text><text x=\"46\" y=\"31\">A</text><text x=\"183\" y=\"31\">B</text><text x=\"227\" y=\"31\">C</text><text x=\"266\" y=\"31\">D</text><text x=\"287\" y=\"31\">O</text><text x=\"25\" y=\"86\">0.55</text><text x=\"165\" y=\"90\">4.35 km</text><circle cx=\"16\" cy=\"46\" r=\"4\"/><circle cx=\"46\" cy=\"46\" r=\"4\"/><circle cx=\"183\" cy=\"46\" r=\"4\"/><circle cx=\"227\" cy=\"46\" r=\"4\"/><circle cx=\"266\" cy=\"46\" r=\"4\"/><circle cx=\"284\" cy=\"46\" r=\"4\"/></g></svg>",
      r`L=0.55+2.50+0.80+0.85+0.20=4.90`),
    step("למה המרחק הנגדי במונה?",
      "לעומס יחיד מפלי המתח בשתי הדרכים שווים. העכבה אחידה לקילומטר ולכן הזרם כפול האורך שווה בשני הצדדים. מציבים את הזרם מימין כהפרש ומבודדים את הזרם משמאל.",
      r`I_L l_L=(I-I_L)l_R`,
      r`I_L=I\frac{l_R}{l_L+l_R}`),
    step("חוזרים לכל העומסים",
      "במתח משותף אותו יחס ממשי חל גם על ההספק המרוכב. לכן מצד A מגיע החלק של העומס שלו שמתקבל מחלוקת 4.35 ב־4.90. חוזרים על הפעולה לכל צומת ומחברים.",
      r`S_{OA}=\sum_k S_k\frac{d_{k,\rm right}}{4.90}`));

  add(3, [
    r`S_\Sigma=S_A+S_B+S_C+S_D`,
    r`S_\Sigma\simeq2019+1735.243i`
  ], book + "6, 8 · מאזן ההספק בטבעת",
    step("כל עומס נספר פעם אחת",
      "בשלב חלוקת ההספק מזניחים הפסדים. מחברים את ההספקים הפעילים של ארבעת האצטדיונים בקילוואט.",
      r`P_\Sigma=325+560+280+854=2019`),
    step("שומרים על סימן העומס הקיבולי",
      "ברכיב ההיגבי מחסרים את תרומת C. הסכום בקילו־ואר הוא החלק המדומה של ההספק הכולל.",
      r`Q_A+Q_B\approx821.2149`,
      r`Q_C+Q_D\approx914.0279`,
      r`Q_\Sigma\approx1735.243`));

  add(3, [
    r`\begin{aligned}S_{AB}&=\textcolor{#1d4e89}{S_{OA}}\\&\quad{}-\textcolor{#087066}{S_{A}}\end{aligned}`,
    r`\begin{aligned}S_{AB}&=\textcolor{#1d4e89}{(594.8061+393.3401i)}\\&\quad{}-\textcolor{#087066}{(325+166.5024i)}\end{aligned}`,
    r`S_{AB}\simeq 269.81+226.84i`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 4 · מאזן בצומת A",
    step("מה ממשיך אחרי A?",
      "מה שמגיע מהמקור מתחלק לצריכה ב־A ולזרימה הלאה ל־B. מעבירים את הצריכה המקומית לאגף השני.",
      r`S_{OA}=S_A+S_{AB}`),
    step("מחסרים רכיב מרכיב",
      "החלק הפעיל וההיגבי שנותרו חיוביים. שניהם זורמים לכיוון B.",
      r`P_{AB}=594.8061-325`,
      r`Q_{AB}=393.3401-166.5024`));

  add(3, [
    r`\begin{aligned}S_{OD}&=\textcolor{#1d4e89}{S_{\Sigma}}\\&\quad{}-\textcolor{#087066}{S_{OA}}\end{aligned}`,
    r`\begin{aligned}S_{OD}&=\textcolor{#1d4e89}{(2019+1735.2428i)}\\&\quad{}-\textcolor{#087066}{(594.8061+393.3401i)}\end{aligned}`,
    r`S_{OD}\simeq 1424.19+1341.90i`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 4 · שני הכיוונים ביציאה מהמקור",
    step("לאן יוצא ההספק?",
      "המקור מזין את הטבעת משני צדדיה. בהזנחת הפסדים הסכום הוא דרישת ארבעת הצרכנים.",
      r`S_\Sigma=S_{OA}+S_{OD}`),
    step("מבודדים את היציאה השנייה",
      "מחסרים את מה שכבר יצא לכיוון A. משתמשים בהספק המרוכב עם שני רכיביו.",
      r`P_{OD}=2019-594.8061`,
      r`Q_{OD}=1735.2428-393.3401`));

  add(3, [
    r`\begin{aligned}S_{DC}&=\textcolor{#1d4e89}{S_{OD}}\\&\quad{}-\textcolor{#087066}{S_{D}}\end{aligned}`,
    r`\begin{aligned}S_{DC}&=\textcolor{#1d4e89}{(1424.1939+1341.9028i)}\\&\quad{}-\textcolor{#087066}{(854+1138.6667i)}\end{aligned}`,
    r`S_{DC}\simeq 570.19+203.24i`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 4 · מאזן בצומת D",
    step("מתקדמים מכיוון D",
      "החלק שנצרך באצטדיון D יורד מהזרימה שהגיעה אליו. השאר ממשיך לכיוון C.",
      r`S_{DC}=S_{OD}-S_D`),
    step("מחסרים בנפרד",
      "גם ההספק הפעיל וגם ההיגבי של D חיוביים.",
      r`P_{DC}=1424.1939-854`,
      r`Q_{DC}=1341.9028-1138.6667`));

  add(3, [
    r`\begin{aligned}S_{CB}&=\textcolor{#1d4e89}{S_{DC}}\\&\quad{}-\textcolor{#087066}{S_{C}}\end{aligned}`,
    r`\begin{aligned}S_{CB}&=\textcolor{#1d4e89}{(570.1939+203.2361i)}\\&\quad{}-\textcolor{#087066}{(280-224.6388i)}\end{aligned}`,
    r`S_{CB}\simeq 290.19+427.87i`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 4 · מאזן בצומת הקיבולי C",
    step("למה הרכיב ההיגבי גדל?",
      "מחסרים את הצריכה המקומית. הרכיב ההיגבי שלה שלילי, ולכן חיסורו הופך לחיבור.",
      r`P_{CB}=570.1939-280`,
      r`Q_{CB}=203.2361-(-224.6388)`),
    step("בדיקה בצומת B",
      "הזרימות משני הכיוונים נפגשות כאן. הסכום צריך לשחזר את העומס של B.",
      r`S_{AB}+S_{CB}\approx560+654.71i`));

  add(3, [
    r`\Delta U_{\max}=\frac{\textcolor{#1d4e89}{\Delta U_{\%}}}{100}\cdot \textcolor{#087066}{U_n}`,
    r`\Delta U_{\max}=\frac{\textcolor{#1d4e89}{3}}{100}\cdot \textcolor{#087066}{3300}`,
    r`\Delta U_{\max}=99\ \mathrm V`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 4 · מגבלת המפל בסעיף ב׳",
    step("ממירים לקנה מידה אחד",
      "המתח הנקוב נתון בקילו־וולט. רוצים את המפל בוולט.",
      r`3.3\,\mathrm{kV}=3300\,\mathrm V`),
    step("לוקחים שלושה אחוזים",
      "אחוז הוא חלק ממאה. הגבול מתייחס לכל הדרך עד הנקודה הנבדקת.",
      r`\Delta U_{\max}=(3/100)\cdot3300=99\,\mathrm V`));

  add(3, [
    r`\begin{aligned}M&=\textcolor{#1d4e89}{\ell_{OA}S_{OA}}\\&\quad{}+\textcolor{#087066}{\ell_{AB}S_{AB}}\end{aligned}`,
    r`\begin{aligned}M&=\textcolor{#1d4e89}{0.55(594.8061+393.3401i)}\\&\quad{}+\textcolor{#087066}{2.50(269.8061+226.8376i)}\end{aligned}`
  ], book + "7–8 · הדרך לנקודת המתח הנמוך",
    step("למה עוצרים ב־B?",
      "משני הכיוונים זורמים אליה גם הספק פעיל וגם הספק היגבי חיוביים. לכן המתח יורד עד אליה. אפשר להגיע דרך A או דרך D.",
      r`O\to A\to B`),
    step("למה מכפילים באורך?",
      "ההתנגדות וההיגב גדלים עם אורך הקטע. מסכמים לאורך דרך אחת את ההספק שעובר בכל קטע כפול אורכו. החלק הממשי והמדומה ישמשו בנפרד.",
      r`M=0.55S_{OA}+2.50S_{AB}`,
      r`M\approx1001.659+783.431i`));

  add(3, [
    r`\Delta U=\frac{1000\rho M_P}{F U}+\frac{x_0 M_Q}{U}`
  ], book + "6–7 · מעבר ממפל בקטע לסכום לאורך הקו",
    step("מתחילים ממפל תלת־מופעי",
      "בכל קטע מציבים את ההספק הפעיל וההיגבי שעוברים בו. האורך כאן בקילומטרים. ממירים למטרים רק בחישוב ההתנגדות.",
      r`\Delta U\simeq\sum\frac{PR+QX}{U}`,
      r`R=\frac{1000\rho l}{F},\qquad X=x_0l`),
    step("מוציאים גורמים משותפים",
      "החתך, החומר וההיגב לקילומטר אחידים. מה שנשאר בסכומים הוא הספק כפול אורך. קילוואט וקילו־ואר עם קילו־וולט נותנים מפל בוולט.",
      r`M_P=\sum Pl,\qquad M_Q=\sum Ql`,
      r`\Delta U\simeq\frac{1000\rho M_P/F+x_0M_Q}{U}`));

  add(3, [
    r`F_{\min}=\frac{1000\,\textcolor{#1d4e89}{M_P}}{58\left(\textcolor{#087066}{U}\cdot \textcolor{#733b94}{\Delta U_{\max}}-\textcolor{#994910}{x_0 M_Q}\right)}`,
    r`F_{\min}=\frac{1000\,\textcolor{#1d4e89}{1001.659}}{58\left(\textcolor{#087066}{3.3}\cdot \textcolor{#733b94}{99}-\textcolor{#994910}{0.12\cdot783.431}\right)}`,
    r`F_{\min}\simeq74.22\ \mathrm{mm^2}`
  ], book + "7 · בידוד שטח החתך",
    step("מציבים את המפל המרבי",
      "בחתך המזערי מגיעים בדיוק לגבול במודל החישוב. כופלים במתח ומחסרים את האיבר ההיגבי משני האגפים.",
      r`U\Delta U_{\max}=\frac{1000M_P}{58F}+x_0M_Q`,
      r`D=3.3\cdot99-0.12\cdot783.431`),
    step("מוציאים את החתך מהמכנה",
      "כופלים בחתך ומחלקים ביתרה. בוחרים חתך מסחרי כלפי מעלה כדי שהמפל יישאר בגבול.",
      r`FD=1000M_P/58`,
      r`F_{\min}=\frac{1000\cdot1001.659}{58D}\approx74.22\,\mathrm{mm^2}`));

  add(3, [
    r`\Delta U_B=\frac{\frac{1000\,\textcolor{#1d4e89}{M_P}}{58\cdot \textcolor{#087066}{F}}+0.12\cdot \textcolor{#733b94}{M_Q}}{\textcolor{#994910}{U}}`,
    r`\Delta U_B=\frac{\frac{1000\,\textcolor{#1d4e89}{1001.659}}{58\cdot \textcolor{#087066}{95}}+0.12\cdot \textcolor{#733b94}{783.431}}{\textcolor{#994910}{3.3}}`,
    r`83.58\ \mathrm V&lt;99\ \mathrm V`
  ], book + "7 · בדיקה אחרי בחירת חתך מסחרי",
    step("מציבים את החתך שנבחר",
      "החתך 95 ממ״ר גדול מהדרוש בחישוב. מחשבים את שני חלקי המפל בדרך ל־B.",
      r`\Delta U_R=\frac{1000\cdot1001.659}{58\cdot95\cdot3.3}`,
      r`\Delta U_X=\frac{0.12\cdot783.431}{3.3}`),
    step("משווים לאותו גבול",
      "הגדלת החתך הקטינה את החלק ההתנגדותי. ההיגב לקילומטר נשאר קבוע בשאלה.",
      r`\Delta U_R+\Delta U_X\approx83.58\,\mathrm V<99\,\mathrm V`));

  add(3, [
    r`|I_{OA}|=\left|\frac{\textcolor{#1d4e89}{S_{OA}}}{\sqrt3\cdot \textcolor{#087066}{U}}\right|`,
    r`|I_{OA}|=\left|\frac{\textcolor{#1d4e89}{594.8061+393.3401i}}{\sqrt3\cdot \textcolor{#087066}{3.3}}\right|`
  ], book + "3, 20 · גודל זרם בכל קטע",
    step("מוצאים גודל של הספק מרוכב",
      "לחימום חשוב גודל הזרם. משתמשים בגודל ההספק ולכן צמוד מרוכב לא ישנה את התוצאה.",
      r`\lvert S_{OA}\rvert=\sqrt{594.8061^2+393.3401^2}`),
    step("מבודדים זרם",
      "מחלקים בגורם התלת־מופעי ובמתח השלוב. חוזרים עם ההספק המתאים לכל קטע.",
      r`\lvert I_{OA}\rvert=\frac{\lvert S_{OA}\rvert}{\sqrt3\cdot3.3}\approx124.76\,\mathrm A`));

  add(3, [
    r`\Delta P=\frac{3\left(\begin{gathered}\textcolor{#1d4e89}{I_{OA}^2\ell_{OA}}\\{}+\textcolor{#087066}{I_{AB}^2\ell_{AB}}\\{}+\textcolor{#733b94}{I_{OD}^2\ell_{OD}}\\{}+\textcolor{#994910}{I_{DC}^2\ell_{DC}}\\{}+I_{CB}^2\ell_{CB}\end{gathered}\right)}{58\cdot F\cdot1000}`,
    r`\Delta P=\frac{3\left(\begin{gathered}\textcolor{#1d4e89}{124.7600^2\cdot550}\\{}+\textcolor{#087066}{61.6701^2\cdot2500}\\{}+\textcolor{#733b94}{342.3496^2\cdot200}\\{}+\textcolor{#994910}{105.9055^2\cdot850}\\{}+90.4516^2\cdot800\end{gathered}\right)}{58\cdot95\cdot1000}`
  ], book + "9 · הפסדי ההולכה בטבעת כולה",
    step("מה מתחמם בכל קטע?",
      "מכפילים את ריבוע גודל הזרם בהתנגדות למופע ובשלוש. הפעם מציבים את האורך במטרים.",
      r`R_k=\frac{l_{k,m}}{58\cdot95}`,
      r`\Delta P_k=3I_k^2R_k`),
    step("למה מחברים את שני המסלולים?",
      "כל חמשת הקטעים נושאים זרם ומתחממים. סופרים כל קטע פעם אחת ומחלקים באלף כדי להמיר ואט לקילוואט.",
      r`\Delta P_{\rm kW}=\frac{\sum\Delta P_k}{1000}\approx31.35`));

  add(3, [
    r`\begin{aligned}M&=\textcolor{#1d4e89}{\ell_{OD}S_{OD}}\\&\quad{}+\textcolor{#087066}{\ell_{DC}S_{DC}}\\&\quad{}+\textcolor{#733b94}{\ell_{CB}S_{CB}}\end{aligned}`,
    r`\begin{aligned}M&=\textcolor{#1d4e89}{0.20(1694+1568.740i)}\\&\quad{}+\textcolor{#087066}{0.85(840+430.074i)}\\&\quad{}+\textcolor{#733b94}{0.80(560+654.713i)}\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 4 · אחרי פתיחת המתג בין A ל־B",
    step("עוקבים אחרי ההזנה היחידה ל־B",
      "הקטע הראשון מזין את D, את C ואת B. אחרי כל צומת נשארים רק הצרכנים שבהמשך. A מוזן בנפרד.",
      r`S_{OD}=S_D+S_C+S_B`,
      r`S_{DC}=S_C+S_B,\quad S_{CB}=S_B`),
    step("מחשבים מחדש לפי הקטעים",
      "כופלים כל הספק חדש באורך הקטע שלו. הפתיחה שינתה את הזרימה גם בקטעים שנשארו מחוברים.",
      r`M=0.20S_{OD}+0.85S_{DC}+0.80S_B`,
      r`M\approx1500.8+1203.08i`));

  add(3, [
    r`U_B=3300-\frac{\frac{1000\,\textcolor{#1d4e89}{M_P}}{58\cdot \textcolor{#087066}{F}}+0.12\cdot \textcolor{#733b94}{M_Q}}{\textcolor{#994910}{U}}`,
    r`U_B=3300-\frac{\frac{1000\,\textcolor{#1d4e89}{1500.8}}{58\cdot \textcolor{#087066}{95}}+0.12\cdot \textcolor{#733b94}{1203.08}}{\textcolor{#994910}{3.3}}`
  ], book + "7 · המתח ב־B כשהמתג פתוח",
    step("משאירים את הכבל שנבחר",
      "מציבים את הסכומים החדשים במסלול העובר ב־D ואת החתך הקיים. המפל מתקבל בוולט.",
      r`\Delta U_R=\frac{1000\cdot1500.8}{58\cdot95\cdot3.3}`,
      r`\Delta U_X=\frac{0.12\cdot1203.08}{3.3}`),
    step("מחסרים ממתח המקור",
      "המפל גדל לכ־126.29 וולט ועובר את גבול 99 הוולט שנבדק במצב הסגור. זה מסביר את הירידה במתח בנקודה B.",
      r`U_B=3300-\Delta U_R-\Delta U_X`,
      r`\approx3173.71\,\mathrm V`));

  add(4, [
    r`U_{ph}=\frac{\textcolor{#1d4e89}{U_L}}{\sqrt3}`,
    r`U_{ph}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3}`,
    r`U_{ph}\simeq230.9401\ \mathrm V`
  ], book + "3 · מתח מופע בכוכב",
    step("בין אילו נקודות מחובר העומס?",
      "כל ענף מחובר בין מופע לאפס. המתח הנתון הוא בין שני מופעים שזוויותיהם נבדלות ב־120 מעלות. גודל ההפרש ביניהם מתקבל ממשפט הקוסינוסים.",
      r`U_L^2=2U_{ph}^2(1-\cos120^\circ)=3U_{ph}^2`),
    step("מוציאים שורש",
      "מוליך האפס מחובר, ולכן זה המתח על כל ענף מחובר גם כשהעומסים שונים.",
      r`U_{ph}=400/\sqrt3\approx230.94\,\mathrm V`));

  add(4, [
    r`\begin{aligned}I_N&=\textcolor{#1d4e89}{\dfrac{U_1}{Z_1}}\\&\quad{}+\textcolor{#087066}{\dfrac{U_2}{Z_2}}\\&\quad{}+\textcolor{#733b94}{\dfrac{U_3}{Z_3}}\end{aligned}`,
    r`\begin{aligned}I_N&=\textcolor{#1d4e89}{\dfrac{230.9401\mathopen{\angle}\underline{\quad 0^\circ\,}}{2+2i}}\\&\quad{}+\textcolor{#087066}{\dfrac{230.9401\mathopen{\angle}\underline{\quad -120^\circ\,}}{1+25i}}\\&\quad{}+\textcolor{#733b94}{\dfrac{230.9401\mathopen{\angle}\underline{\quad 120^\circ\,}}{2.4-16i}}\end{aligned}`
  ], book + "3 · חוק הזרמים בנקודת הכוכב",
    step("חוק אוהם לכל ענף",
      "בוחרים את המתח הראשון כייחוס. שלושת מתחי המופע שווים בגודל ושונים בזווית. מחלקים כל מתח בעכבה של אותו ענף.",
      r`\underline U_1=230.94\angle0^\circ`,
      r`\underline U_2=230.94\angle-120^\circ`,
      r`\underline U_3=230.94\angle120^\circ`,
      r`\underline I_k=\underline U_k/Z_k`),
    step("מחברים עם הזוויות",
      "מגדירים את זרם האפס בכיוון החזרה לשנאי. הוא שווה לסכום הזרמים שנכנסים לצומת. מכיוון שהעומסים שונים הזרמים אינם מבטלים זה את זה.",
      r`\underline I_N=\underline I_1+\underline I_2+\underline I_3`,
      r`\approx68.98\angle-58.27^\circ\,\mathrm A`));

  add(4, [
    r`\begin{aligned}\underline I_1&=\frac{230.9401\angle0^\circ}{2+2i}\\[4pt]&\approx81.64966\angle-45^\circ\,\mathrm A\end{aligned}`
  ], book + "3 · חוק אוהם לעומס הראשון",
    step("ממירים את העכבה לצורה קוטבית",
      "ההתנגדות וההיגב שווים וחיוביים, לכן הזווית 45 מעלות.",
      r`Z_1=2+2i=\sqrt8\angle45^\circ\,\Omega`),
    step("מחלקים גדלים ומחסרים זוויות",
      "מתח המופע הראשון בזווית אפס. העומס השראי ולכן הזרם מפגר אחריו.",
      r`\underline I_1=\frac{230.9401}{\sqrt8}\angle(0^\circ-45^\circ)`,
      r`\approx81.64966\angle-45^\circ\,\mathrm A`));

  add(4, [
    r`\begin{aligned}\underline S_1&=\frac{\underline U_1\underline I_1^*}{1000}\\[4pt]&\approx\frac{230.9401\angle0^\circ\cdot81.64966\angle45^\circ}{1000}\\[4pt]&\approx13.33333+13.33333i\ \mathrm{kVA}\end{aligned}`
  ], book + "3–4 · צמוד הזרם בהספק מרוכב",
    step("למה מחליפים סימן?",
      "זווית ההספק היא זווית המתח פחות זווית הזרם. בכפל מספרים מרוכבים הזוויות מתחברות. לקיחת צמוד לזרם הופכת את החיבור לחיסור.",
      r`\underline S=\underline U\underline I^*`,
      r`\angle S=0^\circ-(-45^\circ)=45^\circ`),
    step("האם גודל הזרם משתנה?",
      "הצמוד שומר על הגודל. כופלים וולט באמפר ומחלקים באלף. במחשבון עוברים לתצוגה מלבנית.",
      r`\underline S_1\approx18.8562\angle45^\circ\,\mathrm{kVA}`,
      r`\approx13.3333+13.3333i\,\mathrm{kVA}`));

  add(4, [
    r`\underline U\left(\frac{\underline U}{Z}\right)^*=\frac{\underline U\underline U^*}{Z^*}=\frac{U_{ph}^2}{Z^*}`
  ], book + "3–4 · פיתוח הנוסחה בעזרת חוק אוהם",
    step("מציבים במקום הזרם",
      "כשמצמידים מנה מצמידים גם את המונה וגם את המכנה.",
      r`\underline I=\underline U/Z`,
      r`\underline I^*=\underline U^*/Z^*`),
    step("מכפילים במתח",
      "למתח ולצמוד שלו גדלים שווים וזוויות הפוכות. הזוויות מסתכמות לאפס ונשאר גודל בריבוע. במכנה נשארת העכבה הצמודה.",
      r`\underline U\underline U^*=U_{ph}^2`,
      r`\underline S=\underline U\underline I^*=\frac{U_{ph}^2}{Z^*}`));

  add(4, [
    r`S_1=\frac{\textcolor{#1d4e89}{U_{ph}}^2}{1000\cdot \textcolor{#087066}{Z_1^{*}}}`,
    r`S_1=\frac{\textcolor{#1d4e89}{(400/\sqrt3)}^2}{1000\cdot \textcolor{#087066}{(2-2i)}}`
  ], book + "3–4 · בדיקה בעזרת העכבה הראשונה",
    step("חוזרים לחוק אוהם",
      "מציבים מתח חלקי עכבה במקום הזרם בנוסחת ההספק. הצמוד הופך את הסימן של החלק המדומה בלבד.",
      r`\underline U(\underline U/Z_1)^*=U_{ph}^2/Z_1^*`,
      r`Z_1^*=2-2i`),
    step("משווים לדרך עם הזרם",
      "מחלקים באלף כדי לקבל קילו־וולט־אמפר. מתקבלת אותה תוצאה שהתקבלה דרך הזרם בזווית מינוס 45 מעלות.",
      r`\frac{(400/\sqrt3)^2}{1000(2-2i)}\approx13.3333+13.3333i`));

  add(4, [
    r`S_2=\frac{\textcolor{#1d4e89}{U_{ph}}^2}{1000\cdot \textcolor{#087066}{Z_2^{*}}}`,
    r`S_2=\frac{\textcolor{#1d4e89}{(400/\sqrt3)}^2}{1000\cdot \textcolor{#087066}{(1-25i)}}`
  ], book + "3–4 · ההספק בענף השני",
    step("לאן נעלמה זווית המתח?",
      "מציבים את הזרם מחוק אוהם. במכפלת המתח בצמוד שלו מינוס 120 ופלוס 120 מתבטלות.",
      r`\underline S_2=\underline U_2(\underline U_2/Z_2)^*`,
      r`=U_{ph}^2/Z_2^*`),
    step("מצמידים את העכבה",
      "החלק המדומה במכנה נעשה שלילי. אחרי החלוקה מתקבל רכיב היגבי חיובי, כצפוי לעומס השראי. התוצאה בקילו־וולט־אמפר.",
      r`Z_2^*=1-25i`,
      r`\frac{(400/\sqrt3)^2}{1000(1-25i)}\approx0.0852+2.1299i`));

  add(4, [
    r`S_3=\frac{\textcolor{#1d4e89}{U_{ph}}^2}{1000\cdot \textcolor{#087066}{Z_3^{*}}}`,
    r`S_3=\frac{\textcolor{#1d4e89}{(400/\sqrt3)}^2}{1000\cdot \textcolor{#087066}{(2.4+16i)}}`
  ], book + "3–4 · ההספק בענף הקיבולי",
    step("מה עושה הצמוד למינוס?",
      "מציבים מתח חלקי עכבה במקום הזרם. הצמוד של העכבה השלישית הופך את מינוס 16 לפלוס 16.",
      r`\underline S_3=\underline U_3(\underline U_3/Z_3)^*`,
      r`Z_3=2.4-16i,\quad Z_3^*=2.4+16i`),
    step("בודקים את הסימן אחרי החלוקה",
      "המתח כפול הצמוד שלו נותן גודל בריבוע. אחרי חלוקה בעכבה הצמודה ובאלף מתקבל רכיב היגבי שלילי בקילו־ואר. זה מתאים לקבל.",
      r`\frac{(400/\sqrt3)^2}{1000(2.4+16i)}`,
      r`\approx0.4890-3.2600i\,\mathrm{kVA}`));

  add(4, [
    r`\begin{aligned}S_\Sigma&=\textcolor{#1d4e89}{S_1}\\&\quad{}+\textcolor{#087066}{S_2}\\&\quad{}+\textcolor{#733b94}{S_3}\end{aligned}`,
    r`\begin{aligned}S_\Sigma&=\textcolor{#1d4e89}{(13.33333+13.33333i)}\\&\quad{}+\textcolor{#087066}{(0.08520+2.12993i)}\\&\quad{}+\textcolor{#733b94}{(0.48900-3.25998i)}\end{aligned}`
  ], book + "3, 6 · סכום שלושה עומסים שונים",
    step("מחברים את הרכיבים הפעילים",
      "כבר חישבנו כל ענף בנפרד. לכן סוכמים את שלוש התוצאות פעם אחת כל אחת.",
      r`P=13.33333+0.08520+0.48900`),
    step("מחברים את הרכיבים ההיגביים",
      "הענף השלישי קיבולי ולכן מקטין את הסכום. משתמשים בערכים המלאים לפני עיגול.",
      r`Q\approx13.33333+2.12993-3.25998`,
      r`\underline S_\Sigma\approx13.9075+12.2033i\,\mathrm{kVA}`));

  add(4, [
    r`PF=\cos(\textcolor{#1d4e89}{\varphi_\Sigma})`,
    r`PF=\cos(\textcolor{#1d4e89}{41.2656^\circ})`
  ], book + "6 · מקדם ההספק לפי משולש ההספק הכולל",
    step("מאיפה הזווית?",
      "ממירים את סכום ההספקים לצורה קוטבית במחשבון. אפשר גם לחשב את הזווית מטנגנס כי שני הרכיבים חיוביים.",
      r`\varphi_\Sigma=\tan^{-1}(Q_\Sigma/P_\Sigma)\approx41.2656^\circ`),
    step("לוקחים קוסינוס",
      "במשולש זה היחס בין הרכיב הפעיל לגודל הסכום. הרכיב ההיגבי חיובי ולכן התוצאה השראית.",
      r`PF=\frac{P_\Sigma}{\lvert\underline S_\Sigma\rvert}=\cos\varphi_\Sigma\approx0.752`));

  add(4, [
    r`|U_{Z_2}|=\frac{\textcolor{#1d4e89}{U_L}}{\sqrt3}`,
    r`|U_{Z_2}|=\frac{\textcolor{#1d4e89}{400}}{\sqrt3}`
  ], book + "3 · ניתוק המופע הראשון בלבד באיור 4",
    step("אילו חיבורים נשארו?",
      "העומס השני נשאר מחובר למופע השני ולמוליך האפס. בהזנחת עכבת המוליכים נקודת הכוכב נשארת בפוטנציאל האפס.",
      r`\underline U_{Z_2}=\underline U_{L2,N}`),
    step("לכן גודל המתח נשמר",
      "הניתוק מפסיק את הזרם בענף הראשון בלבד. על הענף השני נשאר מתח מופעי.",
      r`\lvert U_{Z_2}\rvert=400/\sqrt3\approx230.94\,\mathrm V`));

  add(4, [
    r`\begin{aligned}S_{\rm left}&=\textcolor{#1d4e89}{S_1}\\&\quad{}+\textcolor{#087066}{S_3}\end{aligned}`,
    r`\begin{aligned}S_{\rm left}&=\textcolor{#1d4e89}{(13.33333+13.33333i)}\\&\quad{}+\textcolor{#087066}{(0.48900-3.25998i)}\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 5 · בדיקת ניתוק המופע השני",
    step("מי נשאר מחובר?",
      "האפס עדיין מחובר. לכן ההספקים של הענפים שנשארו זהים לאלה שמצאנו קודם. מסירים מהסכום את הענף שנותק.",
      r`\underline S_{\rm left}=\underline S_1+\underline S_3`,
      r`\approx13.8223+10.0734i`),
    step("איך יודעים איזה ניתוק עדיף?",
      "מחשבים את הקוסינוס של זווית הסכום בכל אפשרות. התוצאות לפי מספר המופע שנותק מראות שהשנייה הכי קרובה לאחת.",
      r`PF_1\approx0.453,\quad PF_2\approx0.808`,
      r`PF_3\approx0.655`));

  add(5, [
    r`U_{NE}=\frac{U_L}{\sqrt3}`
  ], book + "3 · מתח בין נקודת הכוכב לאדמה",
    step("מזהים את שתי הנקודות",
      "בתקלה ישירה במופע השלישי הוא בפוטנציאל האדמה. לכן גודל המתח מהאפס לאדמה שווה לגודל המתח מהאפס למופע הפגוע.",
      r`\lvert U_{NE}\rvert=\lvert U_{N,L3}\rvert`),
    step("משתמשים בצד הגנרטור",
      "מניחים עכבת גנרטור זניחה כפי שניתן בשאלה. ממירים את המתח השלוב של הגנרטור למתח מופעי.",
      r`U_{NE}=15000/\sqrt3\approx8660.25\,\mathrm V`));

  add(5, [
    r`I_R=\frac{\textcolor{#1d4e89}{U_R}}{R}`,
    r`I_R=\frac{\textcolor{#1d4e89}{\dfrac{U_L}{100\sqrt3}}}{R}`,
    r`I_R=\frac{U_L}{100\sqrt3\,R}`
  ], book + "3, 21 · זרם בצד הנגד",
    step("מעבירים קודם את המתח",
      "באיור ליפוף הנגד הוא הצד הנמוך של שנאי העזר. מגדירים את היחס כמתח הגבוה חלקי הנמוך. המתח על הנגד קטן פי מאה.",
      r`a=100,\quad U_R=U_{NE}/a=\frac{U_L}{100\sqrt3}`),
    step("חוק אוהם לנגד",
      "חלוקה נוספת בהתנגדות מכניסה אותה למכנה. בנגד טהור הזרם והמתח באותו מופע.",
      r`I_R=\frac{U_R}{R}=\frac{U_L}{100\sqrt3 R}`),
    step("הצבה בסעיף ב׳",
      "כאשר הנגד הוא 20 אוהם מציבים את המתח בצד הנמוך.",
      r`I_R=86.60254/20\approx4.33\,\mathrm A`));

  add(5, [
    r`U_R=\frac{\textcolor{#1d4e89}{U_L}}{\textcolor{#087066}{a}\sqrt3}`,
    r`U_R=\frac{\textcolor{#1d4e89}{15000}}{\textcolor{#087066}{100}\sqrt3}`
  ], book + "3, 21 · מתח על הנגד",
    step("שתי חלוקות שונות",
      "מחלקים בשורש שלוש למעבר ממתח שלוב למופעי. זה המתח על הצד הגבוה של שנאי העזר בזמן התקלה.",
      r`U_{NE}=15000/\sqrt3`),
    step("מעבירים לצד הנמוך",
      "כאן משתמשים ביחס של שנאי העזר ליד הנגד. השנאי הראשי שמעלה ל־161 קילו־וולט אינו במסלול הזה.",
      r`U_R=U_{NE}/100\approx86.60\,\mathrm V`));

  add(5, [
    r`I_R=\frac{\textcolor{#1d4e89}{86.60254}}{\textcolor{#087066}{20}}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 6 · נגד של 20 אוהם בסעיף ב׳",
    step("בוחרים מתח וזרם באותו צד",
      "הנגד מחובר לליפוף הנמוך. מחלקים את המתח שעליו בהתנגדות הנתונה.",
      r`I_R=86.60254/20\approx4.33\,\mathrm A`),
    step("בדיקת צד השנאי",
      "רק אם רוצים את זרם נקודת הכוכב מחלקים את זרם הנגד ביחס ההשנאה. זאת תוצאה אחרת.",
      r`I_N=I_R/100\approx0.0433\,\mathrm A`));

  add(5, [
    r`|U_{L2,E}|=|U_{L2,L3}|=U_L`,
    r`|U_{L2,E}|=15\ \mathrm{kV}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 6 · מתח מופע תקין ביחס לאדמה",
    step("איפה האדמה בזמן התקלה?",
      "המופע השלישי מחובר ישירות לאדמה בנקודה A. לכן המדידה בין המופע השני לאדמה שקולה למדידה בין שני מופעים.",
      r`\underline U_{L2,E}=\underline U_{L2,L3}`),
    step("מה הגודל?",
      "זה מתח שלוב מלא בצד הגנרטור. בהשוואה למצב התקין, מתח המופע הבריא לאדמה גדל פי שורש שלוש.",
      r`\lvert U_{L2,E}\rvert=\sqrt3\cdot8.660254=15\,\mathrm{kV}`));

  add(5, [
    r`U_{L2,E}=\textcolor{#1d4e89}{U_{L2,N}}-\textcolor{#087066}{U_{L3,N}}`,
    r`U_{L2,E}=\textcolor{#1d4e89}{(8.660254\mathopen{\angle}\underline{\quad 120^\circ\,})}-\textcolor{#087066}{8.660254}`
  ], book + "3 · חיסור מתחים עם זוויות",
    step("בוחרים ייחוס משותף",
      "לפי הייחוס שבפתרון המופע השלישי בזווית אפס. המופע השני מקדים אותו ב־120 מעלות. שני הגדלים בקילו־וולט.",
      r`\underline U_{L3,N}=8.660254\angle0^\circ`,
      r`\underline U_{L2,N}=8.660254\angle120^\circ`),
    step("מחסרים במחשבון מרוכב",
      "המתח בין שתי נקודות הוא הפרש הפוטנציאלים שלהן. המופע השלישי בפוטנציאל האדמה בזמן התקלה.",
      r`\underline U_{L2,E}=\underline U_{L2,N}-\underline U_{L3,N}`,
      r`=15\angle150^\circ\,\mathrm{kV}`));

  add(5, [
    r`I_N=\frac{\textcolor{#1d4e89}{0.5}\cdot \textcolor{#087066}{S_n}}{\sqrt3\cdot \textcolor{#733b94}{U_L}}`,
    r`I_N=\frac{\textcolor{#1d4e89}{0.5}\cdot \textcolor{#087066}{20\cdot10^6}}{\sqrt3\cdot \textcolor{#733b94}{15000}}`
  ], book + "20 · יעד הזרם בצד הגנרטור",
    step("מתחילים מהזרם הנקוב",
      "משתמשים בהספק התלת־מופעי של הגנרטור ובמתח השלוב שלו. ממירים לוולט־אמפר ולוולט.",
      r`I_n=\frac{20\cdot10^6}{\sqrt3\cdot15000}\approx769.80\,\mathrm A`),
    step("לוקחים חצי",
      "זה היעד שנקבע בסעיף ד׳ לזרם בצד נקודת הכוכב. כדי לחשב את הנגד צריך להעביר את הזרם לצד השני.",
      r`I_N=0.5I_n\approx384.90\,\mathrm A`));

  add(5, [
    r`R=\frac{U_R}{I_R}=\frac{U_{NE}/a}{a I_N}`,
    r`R=\frac{\textcolor{#1d4e89}{U_L}}{\sqrt3\cdot \textcolor{#087066}{a}^2\cdot \textcolor{#733b94}{I_N}}`,
    r`R=\frac{\textcolor{#1d4e89}{15000}}{\sqrt3\cdot \textcolor{#087066}{100}^2\cdot \textcolor{#733b94}{384.90018}}`
  ], book + "13, 21 · למה מחלקים ביחס ההשנאה בריבוע",
    step("מעבירים כל גודל לחוד",
      "בשנאי עזר אידאלי המתח בצד הנגד קטן פי מאה. כדי לשמור על ההספק הזרם גדל פי מאה.",
      r`U_R=8660.254/100\approx86.60\,\mathrm V`,
      r`I_R=100\cdot384.90018\approx38490\,\mathrm A`),
    step("עכשיו חוק אוהם",
      "מחלקים מתח קטן יותר בזרם גדול יותר. לכן יחס ההשנאה נכנס פעמיים למכנה. זה חישוב לפי מודל השאלה.",
      r`R=\frac{U_{NE}/a}{aI_N}=\frac{U_{NE}}{a^2I_N}`,
      r`R\approx86.60/38490=0.00225\,\Omega`));

  add(5, [
    r`R_{\rm ref}=100^2\cdot0.00225=22.5\ \Omega`
  ], book + "13 · בדיקת שיקוף לצד הגנרטור",
    step("איזו התנגדות רואה הגנרטור?",
      "מחלקים מתח בזרם של אותו צד. זה גם הערך שמתקבל כשמשקפים את הנגד דרך שנאי העזר.",
      r`R_{\rm ref}=8660.254/384.90018=22.5\,\Omega`),
    step("משווים לנגד שבאיור",
      "בחזרה לצד הגבוה כופלים בריבוע היחס. הנגד הפיזי בצד הנמוך נשאר 2.25 מילי־אוהם במודל השאלה.",
      r`100^2\cdot0.00225=22.5\,\Omega`));

  add(6, [
    r`P=\textcolor{#1d4e89}{n}\cdot \textcolor{#087066}{P_u}\cdot \textcolor{#733b94}{k}`,
    r`P=\textcolor{#1d4e89}{4}\cdot \textcolor{#087066}{8}\cdot \textcolor{#733b94}{0.85}`,
    r`P=27.2\ \mathrm{kW}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 7 · טבלת הצרכנים, שורת המעליות",
    step("מחשבים כמה מותקן",
      "כופלים את מספר המעליות בהספק הפעיל ליחידה. היחידות קילוואט.",
      r`P_{\rm installed}=4\cdot8=32`),
    step("מיישמים בו־זמניות פעם אחת",
      "בטבלה יש שני ערכים של 0.85 בשורה הזאת. כאן לוקחים את המקדם בעמודת בו־זמניות. מקדם ההספק משמש בהמשך למציאת הזווית.",
      r`P=32\cdot0.85=27.2\,\mathrm{kW}`));

  add(6, [
    r`P_{0.95}=100+92+48+36=276\ \mathrm{kW}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 7 · איחוד ארבע שורות עם מקדם הספק 0.95",
    step("קוראים כמות, הספק ובו־זמניות",
      "בשלוש המחלקות משתמשים במקדם 0.5. בבתי התקע משתמשים ב־0.1. כל הערכים בקילוואט.",
      r`4\cdot50\cdot0.5=100,\quad4\cdot46\cdot0.5=92`,
      r`6\cdot16\cdot0.5=48,\quad100\cdot3.6\cdot0.1=36`),
    step("למה אפשר לאחד?",
      "בהנחת עומסים השראיים לכל הארבעה אותה זווית הספק. לכן אפשר לחשב את ההספק המרוכב פעם אחת עבור הסכום.",
      r`P_{0.95}=100+92+48+36=276`));

  add(6, [
    r`S_{0.95}=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{PF}}\angle\cos^{-1}(\textcolor{#087066}{PF})`,
    r`S_{0.95}=\frac{\textcolor{#1d4e89}{276}}{\textcolor{#087066}{0.95}}\angle\cos^{-1}(\textcolor{#087066}{0.95})`
  ], book + "6 · מעבר מהספק פעיל להספק מרוכב",
    step("מוצאים גודל",
      "במשולש ההספק הקוסינוס הוא ההספק הפעיל חלקי היתר. מבודדים את היתר.",
      r`PF=P/S,\qquad S=276/0.95`),
    step("מוסיפים זווית",
      "לפי הנחת העומס ההשראי הזווית חיובית. במחשבון במעלות מקלידים גודל וזווית.",
      r`\varphi=\cos^{-1}0.95\approx18.195^\circ`,
      r`\underline S_{0.95}\approx290.53\angle18.195^\circ\,\mathrm{kVA}`));

  add(6, [
    r`\begin{aligned}S_\Sigma&=\textcolor{#1d4e89}{S_{0.95}}\\&\quad{}+\textcolor{#087066}{S_{0.87}}\\&\quad{}+\textcolor{#733b94}{S_{0.85}}\\&\quad{}+\textcolor{#994910}{S_{1}}\end{aligned}`,
    r`\begin{aligned}S_\Sigma&=\textcolor{#1d4e89}{\left(\frac{276}{0.95}\angle\cos^{-1}(0.95)\right)}\\&\quad{}+\textcolor{#087066}{\left(\frac{180}{0.87}\angle\cos^{-1}(0.87)\right)}\\&\quad{}+\textcolor{#733b94}{\left(\frac{27.2}{0.85}\angle\cos^{-1}(0.85)\right)}\\&\quad{}+\textcolor{#994910}{5}\end{aligned}`,
    r`S_\Sigma\simeq488.2+209.5846i`
  ], book + "3, 6 · סכום קבוצות הצרכנים",
    step("מי נשאר מחוץ לקבוצת 0.95?",
      "המיזוג צורך 180 קילוואט, המעליות 27.2 והתאורה 5. לתאורה מקדם הספק אחד ולכן אין לה רכיב היגבי.",
      r`P_\Sigma=276+180+27.2+5=488.2`),
    step("למה מחברים כמספרים מרוכבים?",
      "לכל קבוצה זווית שונה. מחברים את הרכיבים הפעילים בנפרד מההיגביים או מחברים ישירות במצב מרוכב.",
      r`Q_\Sigma=\sum P_k\tan(\cos^{-1}c_k)`,
      r`\approx209.5846\,\mathrm{kvar}`,
      r`\lvert S_\Sigma\rvert=\sqrt{P_\Sigma^2+Q_\Sigma^2}`));

  add(6, [
    r`I_B=\frac{1000\cdot \textcolor{#1d4e89}{\lvert S_\Sigma\rvert}}{\sqrt3\cdot \textcolor{#087066}{U_L}}`,
    r`I_B=\frac{1000\cdot \textcolor{#1d4e89}{531.2861}}{\sqrt3\cdot \textcolor{#087066}{400}}`
  ], book + "3, 20 · זרם העבודה",
    step("מבודדים זרם קו",
      "בהזנה מאוזנת משתמשים בגודל ההספק של כל המפעל ובמתח השלוב.",
      r`S=\sqrt3 U_L I_B`),
    step("למה כופלים באלף?",
      "המתח הוצב בוולט. ממירים את ההספק מקילו־וולט־אמפר לוולט־אמפר כדי לקבל אמפר.",
      r`I_B=\frac{531.2861\cdot1000}{\sqrt3\cdot400}\approx766.85\,\mathrm A`));

  add(6, [
    r`630&lt;766.85\leq\boxed{800}`
  ], rules + " · הבחירה מתוך רשימת הזרמים בשאלון בעמ׳ 7",
    step("מחפשים את הדרגה הקטנה שמספיקה לעומס",
      "המפסק צריך לאפשר את זרם העבודה. הדרגה 630 אמפר נמוכה מדי.",
      r`630<766.85`),
    step("עולים לדרגה הבאה",
      "ברשימה מופיעים 800 אמפר. זו בחירה לפי הביקוש. בהמשך בודקים גם התאמה לכושר ההעמסה של הכבלים.",
      r`I_B\le I_n,\quad766.85\le800`));

  add(6, [
    r`Z_{\max}=\frac{\textcolor{#1d4e89}{U_0}}{\textcolor{#087066}{I_{5s}}}`,
    r`Z_{\max}=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{4300}}`
  ], "תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט), תקנה 42(א), עמ׳ 137–138 · אופיין הנתיך בשאלון, עמ׳ 7",
    step("קוראים את הגבול הימני",
      "יוצאים מחמש שניות בציר האנכי, נעים ימינה עד הקצה הימני של התחום המקווקו ויורדים לציר הזרם הלוגריתמי. כך לוקחים בחשבון את צד הניתוק האיטי. הקריאה מקורבת.",
      r`I_{5s}\approx4.3\,\mathrm{kA}=4300\,\mathrm A`),
    step("מבודדים עכבה בחוק אוהם",
      "ככל שהעכבה גדלה זרם התקלה קטן. הגבול מתקבל כאשר הזרם שווה בדיוק לזרם שנקרא מהאופיין.",
      r`I_f=U_0/Z\ge I_{5s}`,
      r`Z_{\max}\approx230/4300\approx0.0535\,\Omega`));

  add(6, [
    r`I'_z=6\cdot \textcolor{#1d4e89}{I_z}\cdot \textcolor{#087066}{K_T}\cdot \textcolor{#733b94}{K_\rho}\cdot \textcolor{#994910}{K_g}`
  ], rules + " · תקנה 8(א), עמ׳ 374–375 · שיטה ל״א בעמ׳ 400",
    step("מתחילים בכבל יחיד",
      "בטבלה 90.6 בעמ׳ 394, שורת 240 ממ״ר ועמודת אלומיניום תלת־מופעי, קוראים 253 אמפר. בטבלאות 2 ו־3 בעמ׳ 381 לוקחים 0.91 לקרקע ב־40 מעלות ובידוד 90, וכן 1.00 להתנגדות תרמית 2.5.",
      r`I'_{z,1}=253\cdot0.91\cdot1.00\cdot K_g`),
    step("מתי כופלים בשש?",
      "בהנחת שישה כבלים זהים במקביל שמתחלקים בזרם בשווה לפי תנאי השאלה. בטבלה 5 בעמ׳ 382 נשארים בשורת שישה כבלים ומשנים רק את עמודת המרווח.",
      r`I'_z=6 I'_{z,1}=1381.38K_g`));

  add(6, [
    r`I'_z=6\cdot \textcolor{#1d4e89}{253}\cdot \textcolor{#087066}{0.91}\cdot \textcolor{#733b94}{1.00}\cdot \textcolor{#994910}{0.50}`
  ], rules + " · טבלה 5 בעמ׳ 382, שישה כבלים צמודים",
    step("לוקחים את העמודה ללא רווח",
      "בקבורה ישירה עם מעטפות נוגעות מקדם הקיבוץ בשורת שישה כבלים הוא 0.50. מכפילים בו את הזרם אחרי תיקוני הקרקע.",
      r`I'_z=6\cdot253\cdot0.91\cdot1\cdot0.50`),
    step("משווים לביקוש",
      "הכושר הכולל באמפר נמוך אפילו מזרם העבודה. לכן הסידור הצמוד אינו מספיק בתרגיל.",
      r`690.69<766.85`));

  add(6, [
    r`I'_z=6\cdot \textcolor{#1d4e89}{253}\cdot \textcolor{#087066}{0.91}\cdot \textcolor{#733b94}{1.00}\cdot \textcolor{#994910}{0.60}`
  ], rules + " · טבלה 5 בעמ׳ 382, מרווח 12.5 ס״מ",
    step("משנים רק את המרווח",
      "נשארים בשורת שישה כבלים. בעמודת 12.5 ס״מ בין המעטפות קוראים 0.60. מקדמי הקרקע והחתך נשארים זהים.",
      r`I'_z=6\cdot253\cdot0.91\cdot1\cdot0.60`),
    step("בודקים מול המפסק",
      "כושר ההעמסה המתוקן באמפר גבוה מכוונון המפסק. ממשיכים גם לבדיקת זרם הבדיקה הגבוה.",
      r`828.828>800`));

  add(6, [
    r`\textcolor{#1d4e89}{I_B}\le \textcolor{#087066}{I_n}\le \textcolor{#733b94}{I'_z}`,
    r`\textcolor{#1d4e89}{766.85}\le \textcolor{#087066}{800}\le \textcolor{#733b94}{828.83}`
  ], rules + " · התנאי הראשון",
    step("בודקים את הגבול התחתון",
      "הכוונון צריך להספיק לזרם העבודה של המפעל.",
      r`I_B\le I_n,\qquad766.85\le800`),
    step("בודקים את הגבול העליון",
      "הכוונון חייב להתאים גם לכושר ההעמסה המתוקן. כאן מציבים את התוצאה למרווח 12.5 ס״מ, באמפר.",
      r`I_n\le I'_z,\qquad800\le828.828`));

  add(6, [
    r`1.3\cdot \textcolor{#1d4e89}{I_n}\le1.45\cdot \textcolor{#087066}{I'_z}`,
    r`1.3\cdot \textcolor{#1d4e89}{800}\le1.45\cdot \textcolor{#087066}{828.828}`,
    r`1040\le1201.80\ \mathrm A`
  ], rules + " · טבלת זרם הבדיקה הגבוה בעמ׳ 373",
    step("מאיפה מגיע 1.3?",
      "בהנחת מפסק אוטומטי הניתן לכוונון קוראים בשורה המתאימה בטבלה את המקדם של זרם הבדיקה הגבוה.",
      r`I_2=1.3 I_n=1.3\cdot800=1040\,\mathrm A`),
    step("למה יש גם 1.45?",
      "זה המקדם בצד הכבלים בתנאי השני של התקנה. כופלים בו את כושר ההעמסה אחרי התיקונים ומשווים באמפר.",
      r`I_2\le1.45 I'_z`,
      r`1040\le1.45\cdot828.828\approx1201.80`));

  add(6, [
    r`I'_z\ge\frac{1.6\cdot \textcolor{#1d4e89}{I_n}}{1.45}`,
    r`I'_z\ge\frac{1.6\cdot \textcolor{#1d4e89}{800}}{1.45}`,
    r`I'_z\ge882.76\ \mathrm A`
  ], rules + " · דוגמה חלופית לנתיך מעל 25 אמפר, טבלה בעמ׳ 373",
    step("מה משתנה אם נתיך מגן מעומס יתר?",
      "לדוגמה בלבד מניחים נתיך של 800 אמפר. בשורת נתיך מעל 25 אמפר מקדם זרם הבדיקה הגבוה הוא 1.6. דירוג הנתיך באיור לא נמסר.",
      r`I_2=1.6 I_n\le1.45 I'_z`),
    step("מבודדים את כושר ההעמסה",
      "מחלקים את שני האגפים ב־1.45. כעת הכושר שהתקבל במרווח 12.5 ס״מ נמוך מהדרוש בחלופה הזאת.",
      r`I'_z\ge\frac{1.6\cdot800}{1.45}\approx882.76\,\mathrm A`));

  add(6, [
    r`I'_z=6\cdot \textcolor{#1d4e89}{253}\cdot \textcolor{#087066}{0.91}\cdot \textcolor{#733b94}{1.00}\cdot \textcolor{#994910}{0.70}`
  ], rules + " · טבלה 5 בעמ׳ 382, מרווח 25 ס״מ",
    step("עוברים עמודה בטבלת הקיבוץ",
      "בשורת שישה כבלים ובעמודת 25 ס״מ בין המעטפות מתקבל 0.70. מכפילים באותו בסיס של ששת הכבלים.",
      r`I'_z=6\cdot253\cdot0.91\cdot1\cdot0.70`),
    step("בודקים את החלופה",
      "התוצאה באמפר מספיקה גם בדוגמת הנתיך. בדיקת השאלה מוגבלת להעמסת יתר.",
      r`966.97>882.76`));

  add(7, [
    r`\begin{aligned}Z_r&=\textcolor{#1d4e89}{L(r_0+x_0i)}\\&\quad{}+i\,\textcolor{#087066}{\frac{u_{k,T}\%}{100}}\frac{\textcolor{#733b94}{U}^2}{\textcolor{#994910}{S_T}}\end{aligned}`,
    r`\begin{aligned}Z_r&=\textcolor{#1d4e89}{1.5(0.2+0.4i)}\\&\quad{}+i\,\textcolor{#087066}{\frac{14}{100}}\frac{\textcolor{#733b94}{33}^2}{\textcolor{#994910}{45}}\end{aligned}`
  ], book + "12–13 · ענף הרשת עד A לפי ההבהרה בעמ׳ 10 בשאלון",
    step("מחברים את הקו לשנאי הראשי",
      "הספק הקצר של הרשת שלפני השנאי נחשב אינסופי ולכן עכבתה זניחה. בקו כופלים את שני הרכיבים באורך בקילומטרים.",
      r`Z_{\rm line}=1.5(0.2+0.4i)=0.3+0.6i\,\Omega`),
    step("מוצאים היגב דרך זרם נקוב",
      "בצד 33 קילו־וולט מחלקים את מתח הקצר למופע בזרם הנקוב בקילו־אמפר. מזניחים התנגדות שנאי ומוסיפים את ההיגב בטור לקו.",
      r`I_n=45/(\sqrt3\cdot33)`,
      r`X_T=\frac{0.14\cdot33/\sqrt3}{I_n}=3.388\,\Omega`,
      r`Z_r=0.3+(0.6+3.388)i`));

  add(7, [
    r`Z_G=i\,\frac{\textcolor{#1d4e89}{u_{k,G}\%}}{100}\cdot\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_G}}`,
    r`Z_G=i\,\frac{\textcolor{#1d4e89}{14}}{100}\cdot\frac{\textcolor{#087066}{33}^2}{\textcolor{#733b94}{5}}`,
    r`Z_G=30.492i\ \Omega`
  ], book + "12 · ענף הגנרטור",
    step("מוצאים את זרם הגנרטור הנקוב",
      "הדירוג באיור הוא 5 מגה־וולט־אמפר. מתח הקצר היחסי נתון על בסיס הדירוג הזה. אין צורך להכפיל במקדם ההספק.",
      r`I_n=\frac{5}{\sqrt3\cdot33}\,\mathrm{kA}`),
    step("חוק אוהם למופע",
      "מחלקים 14 אחוז ממתח המופע בזרם הנקוב. במודל השאלה מייצגים את העכבה כהיגב בלבד.",
      r`X_G=\frac{0.14\cdot33/\sqrt3}{I_n}=0.14\frac{33^2}{5}`,
      r`Z_G=30.492i\,\Omega`));

  add(7, [
    r`Z_A=\frac{\textcolor{#1d4e89}{Z_r}\cdot \textcolor{#087066}{Z_G}}{\textcolor{#1d4e89}{Z_r}+\textcolor{#087066}{Z_G}}`,
    r`Z_A=\frac{\textcolor{#1d4e89}{(0.3+3.988i)}\cdot \textcolor{#087066}{30.492i}}{\textcolor{#1d4e89}{(0.3+3.988i)}+\textcolor{#087066}{30.492i}}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 8 · שני מקורות מזינים את הקצר ב־A",
    step("למה במקביל?",
      "בסעיף א׳ הגנרטור מחובר. בחישוב העכבה השקולה מביטים מנקודת הקצר אל שני ענפי ההזנה. הזרמים שלהם מצטרפים.",
      r`I=U_{ph}/Z_r+U_{ph}/Z_G`),
    step("מחלקים במתח ומאחדים מכנים",
      "אחרי היפוך מתקבל מכפלת העכבות חלקי סכומן. במחשבון שומרים גם את הזווית.",
      r`1/Z_A=1/Z_r+1/Z_G`,
      r`Z_A=\frac{Z_rZ_G}{Z_r+Z_G}`,
      r`\approx3.53657\angle86.19649^\circ\,\Omega`));

  add(7, [
    r`I_{k,\max}=\frac{1.1\cdot \textcolor{#1d4e89}{U_n}}{\sqrt3\cdot \textcolor{#087066}{\lvert Z_A\rvert}}`,
    r`I_{k,\max}=\frac{1.1\cdot \textcolor{#1d4e89}{33}}{\sqrt3\cdot \textcolor{#087066}{3.536574}}`
  ], book + "11 · זרם קצר מקסימלי ב־A",
    step("מתח למופע אחד",
      "בקצר תלת־מופעי סימטרי מחשבים מופע אחד. לפי שיטת הקורס מציבים מקדם מתח 1.1 כשאין הנחיה אחרת.",
      r`U_{ph,\max}=\frac{1.1\cdot33}{\sqrt3}\,\mathrm{kV}`),
    step("חוק אוהם",
      "מחלקים בגודל העכבה השקולה של שני הענפים. מתקבל הזרם היעיל של הרכיב המחזורי. את הפסגה מחשבים בהמשך.",
      r`I_{k,\max}=\frac{1.1\cdot33}{\sqrt3\cdot3.536574}\approx5.926\,\mathrm{kA}`));

  add(7, [
    r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,
    r`\tau_A=\frac{\textcolor{#1d4e89}{3.5287841}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.23459875}}`
  ], book + "11, 13 · קבוע הזמן בנקודה A",
    step("מתחילים בקבוע הזמן",
      "בשורת קבוע הזמן בעמ׳ 11 מציבים את ההיגב ואת ההתנגדות של אותה נקודת קצר. בעמ׳ 13 ההיגב מסומן באות X עם אינדקס L.",
      r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`),
    step("מציבים את נתוני הנקודה",
      "כופלים את התדר בשתיים ובפאי לקבלת התדירות הזוויתית. ההיגב וההתנגדות באותן יחידות, וקבוע הזמן בשניות.",
      r`\tau_A=\frac{\textcolor{#1d4e89}{3.5287841}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.23459875}}`,
      r`\tau_A\approx0.0478795\,\mathrm s`));

  add(7, [
    r`\begin{aligned}K_{shok}=\Bigg[&\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\&+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\Bigg]\end{aligned}`,
    r`0.01\cdot(2\pi\cdot50)\cdot\frac{360}{2\pi}=180^\circ`,
    r`\begin{aligned}K_{shok}&=\sin(180^\circ-86.19649^\circ)\\&\quad+\sin(86.19649^\circ)\cdot e^{-\frac{0.01}{0.0478795}}\\&\approx 1.80752\end{aligned}`
  ], book + "13 · מקדם ההלם אחרי חצי מחזור",
    step("מה מציבים בכל איבר?",
      "בהנחת תחילת קצר במעבר המתח באפס, האיבר הראשון מתאר את הסינוס אחרי חצי מחזור. האיבר השני הוא מה שנשאר מהרכיב הדועך.",
      r`\begin{aligned}K_{shok}=\Bigg[&\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\&+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\Bigg]\end{aligned}`),
    step("ממירים למעלות",
      "מציבים את התדירות הזוויתית לפי תדר הרשת. שני האיברים כוללים את זווית העכבה של אותה נקודה.",
      r`0.01\cdot(2\pi\cdot50)\cdot\frac{360}{2\pi}=180^\circ`,
      r`\begin{aligned}K_{shok}&=\sin(180^\circ-86.19649^\circ)\\&\quad+\sin(86.19649^\circ)\cdot e^{-\frac{0.01}{0.0478795}}\\&\approx 1.80752\end{aligned}`));

  add(7, [
    r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,
    r`\begin{gathered}I_{shok}\approx\sqrt2\cdot\textcolor{#1d4e89}{5.926022}\cdot\textcolor{#087066}{1.80752}\\I_{shok}\approx 15.1482\,\mathrm{kA}\end{gathered}`
  ], book + "13 · זרם ההלם בנקודה A",
    step("איזה זרם נכנס לנוסחה?",
      "זה הזרם האפקטיבי הכולל בנקודת הקצר. מקדם המתח 1.1 כבר נכלל בו.",
      r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`),
    step("מהזרם היעיל לשיא",
      "שורש שתיים ממיר את הערך היעיל לשיא הסינוס. מקדם ההלם מביא בחשבון גם את הרכיב הדועך.",
      r`I_{shok}\approx\sqrt2\cdot\textcolor{#1d4e89}{5.926022}\cdot\textcolor{#087066}{1.80752}`,
      r`I_{shok}\approx 15.15\,\mathrm{kA}`));

  add(7, [
    r`X_1=\frac{\textcolor{#1d4e89}{u_{k1}\%}}{100}\cdot\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}`,
    r`X_1=\frac{\textcolor{#1d4e89}{8}}{100}\cdot\frac{\textcolor{#087066}{0.4}^2}{\textcolor{#733b94}{1.6}}`,
    r`X_1=0.008\ \Omega`
  ], book + "12 · היגב שנאי 1 בצד 400 וולט",
    step("מוצאים את הזרם הנקוב",
      "דירוג השנאי 1.6 מגה־וולט־אמפר. שני השנאים בעלי אותו דירוג ולכן אותו זרם נקוב.",
      r`I_n=\frac{1600000}{\sqrt3\cdot400}\approx2309.40\,\mathrm A`),
    step("מפעילים חוק אוהם בניסוי קצר",
      "בשנאי הראשון נדרשים שמונה אחוזים ממתח המופע כדי להזרים זרם נקוב. מזניחים התנגדות.",
      r`X_1=\frac{0.08\cdot400/\sqrt3}{I_n}`,
      r`=0.08\frac{0.4^2}{1.6}=0.008\,\Omega`));

  add(7, [
    r`X_2=\frac{\textcolor{#1d4e89}{u_{k2}\%}}{100}\cdot\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}`,
    r`X_2=\frac{\textcolor{#1d4e89}{7}}{100}\cdot\frac{\textcolor{#087066}{0.4}^2}{\textcolor{#733b94}{1.6}}`,
    r`X_2=0.007\ \Omega`
  ], book + "12 · היגב שנאי 2 בצד 400 וולט",
    step("מה נשאר זהה?",
      "המתח וההספק הנקובים שווים לאלה של השנאי הראשון ולכן גם הזרם הנקוב שווה.",
      r`I_n=1600000/(\sqrt3\cdot400)`),
    step("מה משתנה?",
      "כאן מתח הקצר הוא שבעה אחוזים. מחלקים את מתח הקצר למופע בזרם הנקוב. לכן ההיגב קטן ביחס שבע לשמונה.",
      r`X_2=\frac{0.07\cdot400/\sqrt3}{I_n}=0.007\,\Omega`));

  add(7, [
    r`|\Delta U_{ph}|=I\,|X_1-X_2|`,
    r`|\Delta U_{ph}|=\frac{\textcolor{#1d4e89}{\beta}\cdot \textcolor{#087066}{S_n}}{\sqrt3\cdot \textcolor{#733b94}{U_L}}\cdot \textcolor{#994910}{\lvert X_1-X_2\rvert}`,
    r`\begin{aligned}|\Delta U_{ph}|&=\frac{\textcolor{#1d4e89}{0.74}\cdot \textcolor{#087066}{1600000}}{\sqrt3\cdot \textcolor{#733b94}{400}}\\&\cdot \textcolor{#994910}{(0.008-0.007)}\end{aligned}`
  ], book + "12, 21 · מתח בין הדקי אותה פאזה במקשר פתוח",
    step("מוצאים את זרם העבודה",
      "שני השנאים מועמסים באותו שיעור ובאותו מקדם הספק. בקירוב השאלה הזרמים שווים גם בזווית.",
      r`I=0.74\frac{1600000}{\sqrt3\cdot400}\approx1709\,\mathrm A`),
    step("מחסרים שני מתחי יציאה",
      "לשני השנאים אותו מתח ריקם. כשמחסרים הוא מתבטל ונשאר הפרש מפלי המתח על ההיגבים.",
      r`\underline U_1=\underline U_0-iX_1\underline I`,
      r`\underline U_2=\underline U_0-iX_2\underline I`),
    step("לוקחים את גודל ההפרש",
      "כפל במספר המדומה מסובב את הווקטור בלי לשנות את גודלו. כאן מודדים ישירות בין שני הדקים של אותו מופע.",
      r`\lvert\Delta U_{ph}\rvert=1709\lvert0.008-0.007\rvert`,
      r`\approx1.71\,\mathrm V`));

  add(7, [
    r`\sqrt3\cdot1.709\simeq2.96\ \mathrm V`
  ], book + "3 · השוואה בין וקטורים של מתחים שלובים",
    step("מה מודדים בחלופה הזאת?",
      "לוקחים בכל פס את המתח בין שני מופעים ומשווים את שני הווקטורים. זה שקול לחיסור שני הפרשי מופע שווים בגודל ובמרחק 120 מעלות זה מזה.",
      r`\Delta\underline U_{12}=\Delta\underline U_1-\Delta\underline U_2`),
    step("עוברים לגודל שלוב",
      "במערכת סימטרית חיסור כזה מכפיל את הגודל בשורש שלוש. למדידה על הדק של המקשר עצמו נשארים עם הפרש מופע יחיד.",
      r`\lvert\Delta U_{12}\rvert=\sqrt3\cdot1.709\approx2.96\,\mathrm V`));

  add(7, [
    r`\begin{aligned}\Delta U_{TR}&=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\[5pt]&=\sqrt3\cdot I\cdot\left(\begin{aligned}&R_{TR}\cdot\cos(\varphi)\\&+X_{TR}\cdot\sin(\varphi)\end{aligned}\right)\end{aligned}`,
    r`\varphi=\cos^{-1}(0.93)\approx21.5652^\circ`,
    r`\begin{aligned}\Delta U_{T1}&\approx\sqrt3\cdot1708.96\\&\cdot\left(\begin{aligned}&0\cdot0.93\\&+0.008\cdot\sin(21.5652^\circ)\end{aligned}\right)\\&\approx 8.70381\,\mathrm V\end{aligned}`,
    r`\begin{aligned}\Delta U_{T2}&\approx\sqrt3\cdot1708.96\\&\cdot\left(\begin{aligned}&0\cdot0.93\\&+0.007\cdot\sin(21.5652^\circ)\end{aligned}\right)\\&\approx 7.61583\,\mathrm V\end{aligned}`,
    r`\begin{aligned}U_{BB2}-U_{BB1}&\approx\Delta U_{T1}-\Delta U_{T2}\\&\approx8.70381-7.61583\\&\approx1.09\,\mathrm V\end{aligned}`
  ], book + "21 · הבדל בין שתי קריאות של מתח שלוב",
    step("היכן מחברים את מכשיר המדידה?",
      "מודדים בין שני מופעים ב־BB1 ושוב בין שני מופעים ב־BB2. בוחרים בביטוי עם הזרם המשותף בקירוב לשני הענפים.",
      r`\begin{aligned}\Delta U_{TR}&=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\[5pt]&=\sqrt3\cdot I\cdot\left(\begin{aligned}&R_{TR}\cdot\cos(\varphi)\\&+X_{TR}\cdot\sin(\varphi)\end{aligned}\right)\end{aligned}`),
    step("מחשבים לכל שנאי בנפרד",
      "הזרם הוא זרם העבודה של שנאי אחד. בהזנחת התנגדות, ההיגב הוא שקובע כמה מהמתח נופל בכל ענף.",
      r`\varphi=\cos^{-1}(0.93)\approx21.5652^\circ`,
      r`\begin{aligned}\Delta U_{T1}&\approx\sqrt3\cdot1708.96\\&\cdot\left(\begin{aligned}&0\cdot0.93\\&+0.008\cdot\sin(21.5652^\circ)\end{aligned}\right)\\&\approx 8.70381\,\mathrm V\end{aligned}`,
      r`\begin{aligned}\Delta U_{T2}&\approx\sqrt3\cdot1708.96\\&\cdot\left(\begin{aligned}&0\cdot0.93\\&+0.007\cdot\sin(21.5652^\circ)\end{aligned}\right)\\&\approx 7.61583\,\mathrm V\end{aligned}`),
    step("מחסרים לפני עיגול",
      "המפל ב־T1 גדול יותר ולכן קריאת המתח של BB1 נמוכה יותר. למדידה בין הדקי אותו מופע דרוש הפרש וקטורי, שערכו כאן 1.71 וולט.",
      r`\begin{aligned}U_{BB2}-U_{BB1}&\approx\Delta U_{T1}-\Delta U_{T2}\\&\approx8.70381-7.61583\\&\approx1.09\,\mathrm V\end{aligned}`));

  add(7, [
    r`1.71\ \mathrm V&lt;10\ \mathrm V`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 8 · תנאי ההשוואה בסעיף ג׳",
    step("בוחרים את המדידה המתאימה",
      "השאלה מציבה גבול בין פאזות זהות משני צדי המקשר. לכן לוקחים את ההפרש למופע שחושב בסעיף ב׳.",
      r`U_{\rm gap}\approx1709\cdot0.001=1.709\,\mathrm V`),
    step("משווים לגבול הנתון",
      "זה תנאי של התרגיל. לשני השנאים גם אותו יחס השנאה ואותה קבוצת חיבורים. הפתרון מניח התאמה בסדר המופעים ובקוטביות.",
      r`1.709\,\mathrm V<10\,\mathrm V`));

  add(7, [
    r`S_2=\textcolor{#1d4e89}{S_\Sigma}\frac{\textcolor{#087066}{X_1}}{\textcolor{#087066}{X_1}+\textcolor{#733b94}{X_2}}`,
    r`S_2=\textcolor{#1d4e89}{2.368}\frac{\textcolor{#087066}{0.008}}{\textcolor{#087066}{0.008}+\textcolor{#733b94}{0.007}}`,
    r`S_2\simeq1.263\ \mathrm{MVA}&lt;1.6\ \mathrm{MVA}`
  ], book + "21 · חלוקת עומס בין שנאים במקביל",
    step("למה ההיגב הראשון במונה של השני?",
      "בהנחת מתחי ריקם שווים והיגבים בלבד, המפלים שווים. מציבים את הזרם הראשון כסכום פחות הזרם השני ומבודדים.",
      r`X_1(I_\Sigma-I_2)=X_2 I_2`,
      r`\frac{I_2}{I_\Sigma}=\frac{X_1}{X_1+X_2}`),
    step("אותו יחס חל על ההספק",
      "המתח משותף וחלוקת הזרם כאן ביחס ממשי. השנאי עם ההיגב הקטן נושא יותר. גם הוא נשאר מתחת לדירוג בעומס שבשאלה.",
      r`S_\Sigma=2\cdot0.74\cdot1.6=2.368\,\mathrm{MVA}`,
      r`S_2=2.368\frac{0.008}{0.015}\approx1.263\,\mathrm{MVA}`));

  add(7, [
    r`Z_B\,[\mathrm{m\Omega}]=10^3\!\left(\begin{gathered}\textcolor{#1d4e89}{Z_A}\left(\frac{0.4}{33}\right)^2\\{}+i\frac{\textcolor{#087066}{X_1}\cdot \textcolor{#733b94}{X_2}}{\textcolor{#087066}{X_1}+\textcolor{#733b94}{X_2}}\end{gathered}\right)`,
    r`Z_B\,[\mathrm{m\Omega}]=10^3\!\left(\begin{gathered}\textcolor{#1d4e89}{(0.234599+3.528784i)}\left(\frac{0.4}{33}\right)^2\\{}+i\frac{\textcolor{#087066}{0.008}\cdot \textcolor{#733b94}{0.007}}{\textcolor{#087066}{0.008}+\textcolor{#733b94}{0.007}}\end{gathered}\right)`
  ], book + "12–13 · מסלול קצר ב־B כששני המפסקים מחוברים",
    step("מעבירים את המקורות לצד 400 וולט",
      "יחס המתחים מקטין את המתח ומגדיל את הזרם ביחס הפוך. לכן העכבה, שהיא מתח חלקי זרם, משתנה בריבוע היחס.",
      r`a=0.4/33,\quad Z'_A=\frac{aU}{I/a}=a^2Z_A`),
    step("מחברים את שני השנאים במקביל",
      "כשהמקשר סגור שני השנאים מזינים את B מאותו פס גבוה. העכבה שלפניהם משותפת ומתווספת פעם אחת בטור.",
      r`X_\parallel=\frac{0.008\cdot0.007}{0.008+0.007}`,
      r`Z_B=Z'_A+iX_\parallel`),
    step("ממירים למילי־אוהם",
      "כופלים את כל הסכום באלף. שומרים את שני הרכיבים לחישוב קבוע הזמן.",
      r`Z_B\approx0.034468+4.251796i\,\mathrm{m\Omega}`));

  add(7, [
    r`I_{k,\max}=\frac{1.1\cdot \textcolor{#1d4e89}{U_n}}{\sqrt3\cdot \textcolor{#087066}{\lvert Z_B\rvert}}`,
    r`I_{k,\max}=\frac{1.1\cdot \textcolor{#1d4e89}{400}}{\sqrt3\cdot \textcolor{#087066}{4.251935}}`
  ], book + "11 · הזרם המרבי בפס הנמוך",
    step("מוצאים את גודל העכבה",
      "לוקחים את אורך הווקטור אחרי השיקוף והחיבור.",
      r`\lvert Z_B\rvert=\sqrt{R_B^2+X_B^2}\approx4.251935\,\mathrm{m\Omega}`),
    step("מחלקים את המתח המרבי למופע בעכבה",
      "כאן מבקשים במפורש זרם מרבי ולכן מציבים מקדם 1.1. וולט חלקי מילי־אוהם נותן קילו־אמפר.",
      r`I_{k,\max}=\frac{1.1\cdot400/\sqrt3}{4.251935}\approx59.75\,\mathrm{kA}`));

  add(7, [
    r`\tau_B=\frac{\textcolor{#1d4e89}{X_B}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{R_B}}`,
    r`\tau_B=\frac{\textcolor{#1d4e89}{4.2517956}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.0344682}}`
  ], book + "13 · קבוע הזמן בנקודה B",
    step("למה מחשבים מחדש?",
      "מסלול הקצר כולל כעת גם את שנאי החלוקה. קבוע הזמן נקבע לפי היחס בין ההשראות להתנגדות של כל המסלול החדש.",
      r`\tau_B=L_B/R_B,\quad L_B=X_B/(2\pi f)`),
    step("מציבים באותן יחידות",
      "שני הרכיבים במילי־אוהם ולכן גורמי ההמרה מצטמצמים. התוצאה בשניות.",
      r`\tau_B=\frac{4.2517956}{2\pi\cdot50\cdot0.0344682}`,
      r`\approx0.39265\,\mathrm s`));

  add(7, [
    r`\delta=90^\circ-89.535529^\circ=0.464471^\circ`
  ], book + "11 · זווית הזרם בתחילת הקצר ב־B",
    step("מוצאים את זווית העכבה",
      "ממירים את העכבה המרוכבת לצורה קוטבית. שני הרכיבים חיוביים ולכן אפשר גם להשתמש בטנגנס הפוך.",
      r`\varphi_B=\tan^{-1}(X_B/R_B)\approx89.535529^\circ`),
    step("למה מחסרים?",
      "בחוק אוהם מחלקים מתח בעכבה. בחלוקה מחסרים זוויות. שומרים את הספרות כי ההפרש קטן.",
      r`\delta=90^\circ-\varphi_B\approx0.464471^\circ`));

  add(7, [
    r`i(t)=\sqrt2\,I_k\left[\begin{gathered}\sin(360^\circ ft+\delta)\\{}-\sin\delta\,e^{-t/\tau_B}\end{gathered}\right]`
  ], book + "11 · שני רכיבים של הזרם הרגעי",
    step("מתחילים מהסינוס",
      "הזרם הנתון יעיל ולכן מכפילים בשורש שתיים. לזווית ההתחלה מוסיפים את התקדמות הזווית בזמן שחלף.",
      r`i_s(t)=\sqrt2 I_k\sin(360^\circ ft+\delta)`),
    step("למה מחסרים איבר דועך?",
      "במודל מניחים זרם אפס ברגע תחילת התקלה. הרכיב הנוסף צריך לבטל בדיוק את ערך הסינוס באותו רגע. אחר כך הוא דועך.",
      r`i_a(t)=-i_s(0)e^{-t/\tau_B}`,
      r`i(t)=i_s(t)+i_a(t)`));

  add(7, [
    r`\begin{aligned}i(t)&=-\sqrt2\cdot \textcolor{#1d4e89}{I_{k,\max}}\sin(\textcolor{#087066}{\delta})\\&\quad{}\cdot\left(1+e^{-\textcolor{#733b94}{t}/\textcolor{#994910}{\tau_B}}\right)\end{aligned}`,
    r`\begin{aligned}i(t)&=-\sqrt2\cdot \textcolor{#1d4e89}{59.74553}\sin(\textcolor{#087066}{0.464471^\circ})\\&\quad{}\cdot\left(1+e^{-\textcolor{#733b94}{0.01}/\textcolor{#994910}{0.392649}}\right)\end{aligned}`
  ], book + "11 · הצבה אחרי חצי מחזור",
    step("מה קרה לסינוס?",
      "בתדר 50 הרץ, אחרי מאית שנייה הזווית התקדמה בחצי סיבוב. לכן הסינוס מחליף סימן.",
      r`360^\circ\cdot50\cdot0.01=180^\circ`,
      r`\sin(180^\circ+\delta)=-\sin\delta`),
    step("מוציאים גורם משותף",
      "כעת לשני האיברים אותו סימן. מוציאים מינוס סינוס מחוץ לסוגריים. בתוך הסוגריים נשאר חיבור.",
      r`i=-\sqrt2 I_k\sin\delta\,(1+e^{-t/\tau_B})`),
    step("מציבים ושומרים על הדיוק בזווית",
      "בהמשך לחישוב במתח המרבי מתקבל זרם שלילי ברגע הזה. השאלה מבקשת גודל ולכן לוקחים ערך מוחלט בסוף.",
      r`i(0.01)\approx-1.35265\,\mathrm{kA}`,
      r`\lvert i(0.01)\rvert\approx1.35\,\mathrm{kA}`));

  add(8, [
    r`\Phi_{\rm klm}=\frac{\textcolor{#1d4e89}{P}\cdot \textcolor{#087066}{\eta_E}}{1000}`,
    r`\Phi_{\rm klm}=\frac{\textcolor{#1d4e89}{200}\cdot \textcolor{#087066}{150}}{1000}`,
    r`\Phi=30{,}000\ \mathrm{lm}=30\ \mathrm{klm}`
  ], book + "19 · מהספק חשמלי לשטף אור",
    step("מה פירוש 150 לומן לוואט?",
      "כל ואט חשמלי נותן 150 לומן לפי נתוני הגוף. מבודדים את השטף בהגדרת היעילות האורית.",
      r`\eta_E=\Phi/P`,
      r`\Phi=200\cdot150=30000\,\mathrm{lm}`),
    step("למה מחלקים באלף?",
      "נתון העוצמה בשאלה מתייחס לכל אלף לומן. ממירים את השטף לאותה יחידה.",
      r`30000\,\mathrm{lm}=30\,\mathrm{klm}`));

  add(8, [
    r`I_{\max}=\textcolor{#1d4e89}{I_{\rm rel}}\cdot \textcolor{#087066}{\Phi_{\rm klm}}`,
    r`I_{\max}=\textcolor{#1d4e89}{300}\cdot \textcolor{#087066}{30}`,
    r`I_{\max}=9000\ \mathrm{cd}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 9 · העוצמה היחסית של גוף התאורה",
    step("קוראים את היחידות",
      "הנתון הוא 300 קנדלה לכל קילו־לומן. לכן הוא מתאר עוצמה ביחס לשטף. הגוף פולט 30 יחידות של אלף לומן.",
      r`I_{\rm rel}=I_{\max}/\Phi_{\rm klm}`),
    step("מבודדים עוצמה",
      "כופלים בשטף בקילו־לומן. זו העוצמה המרבית בכיוון האנך, שבו הקוסינוס שווה לאחת.",
      r`I_{\max}=300\cdot30=9000\,\mathrm{cd}`));

  add(8, [
    r`E(d)=\frac{I_\alpha\cos^3\alpha}{h^2}\,,\quad I_\alpha=I_{\max}\cos\alpha`,
    r`\cos\alpha=\frac{h}{\sqrt{h^2+d^2}}`
  ], book + "19 · הארה על הכביש מגוף יחיד",
    step("מה המרחק שהאור עובר?",
      "הזווית נמדדת מהאנך. המרחק האופקי והגובה הם הניצבים. המרחק מהפנס לנקודה הוא היתר. <svg viewBox=\"0 0 276 146\" role=\"img\" aria-label=\"חתך של פנס בגובה עשרה מטרים. הזווית אלפא בין האנך לקרן, המרחק האופקי d ואורך הקרן r\" style=\"width:100%;direction:ltr\"><path d=\"M66 16V119H238 M66 107H78V119\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M66 16L238 119 M66 50A34 34 0 0 0 95 34\" stroke=\"#bf7d14\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"66\" cy=\"16\" r=\"6\" fill=\"#bf7d14\"/><circle cx=\"238\" cy=\"119\" r=\"4\" fill=\"#168579\"/><g fill=\"currentColor\" font-size=\"16\"><text x=\"12\" y=\"72\">10 m</text><text x=\"87\" y=\"60\">α</text><text x=\"158\" y=\"59\">r</text><text x=\"150\" y=\"139\">d</text></g></svg>",
      r`r=\sqrt{h^2+d^2},\qquad\cos\alpha=h/r`),
    step("למה מופיעה חזקה שלישית?",
      "ההארה נחלשת לפי ריבוע המרחק. כופלים גם בקוסינוס בגלל זווית הפגיעה בכביש. מציבים את המרחק בעזרת הגובה.",
      r`E=\frac{I_\alpha\cos\alpha}{r^2},\qquad r=\frac{h}{\cos\alpha}`,
      r`E=\frac{I_\alpha\cos^3\alpha}{h^2}`));

  add(8, [
    r`E(d)=\frac{I_{\max}}{h^2}\left(\frac{h}{\sqrt{h^2+d^2}}\right)^4`,
    r`E(d)=\frac{\textcolor{#1d4e89}{I_{\max}}\cdot \textcolor{#087066}{h}^2}{(\textcolor{#087066}{h}^2+d^2)^2}`,
    r`E(d)=\frac{\textcolor{#1d4e89}{9000}\cdot \textcolor{#087066}{10}^2}{(\textcolor{#087066}{10}^2+d^2)^2}`,
    r`E(d)=\frac{900000}{(100+d^2)^2}`
  ], book + "19 · הארה נקודתית עם חוק למברט הנתון בשאלה",
    step("מאיפה מגיע הקוסינוס הרביעי?",
      "שלושה גורמי קוסינוס כבר כלולים בנוסחת ההארה על מישור אופקי. בשאלה הזאת גם עוצמת הפנס עצמו משתנה עם הזווית, ומוסיפה עוד גורם אחד.",
      r`I_\alpha=I_{\max}\cos\alpha`,
      r`E=\frac{I_{\max}\cos^4\alpha}{h^2}`),
    step("מחליפים את הזווית במרחק",
      "מעלים את המנה כולה בחזקה רביעית. במכנה השורש בחזקה רביעית הופך לריבוע. במונה מצמצמים שתי חזקות של הגובה.",
      r`\cos^4\alpha=\frac{h^4}{(h^2+d^2)^2}`,
      r`E=\frac{I_{\max}h^2}{(h^2+d^2)^2}`),
    step("מציבים פעם אחת את נתוני הפנס",
      "המרחק האופקי במטרים הוא המשתנה היחיד. התוצאה בלוקס.",
      r`E(d)=\frac{9000\cdot10^2}{(10^2+d^2)^2}`));

  add(8, [
    r`\begin{aligned}&2\cdot\frac{900000}{(100+\textcolor{#1d4e89}{d_{\rm near}}^2)^2}\\[6pt]&+\frac{900000}{(100+\textcolor{#087066}{d_{\rm far}}^2)^2}=\textcolor{#733b94}{E_A}\end{aligned}`,
    r`\begin{aligned}&2\cdot\frac{900000}{(100+\textcolor{#1d4e89}{\left(\frac{X}{2}\right)}^2)^2}\\[6pt]&+\frac{900000}{(100+\textcolor{#087066}{\left(\frac{3X}{2}\right)}^2)^2}=\textcolor{#733b94}{45}\end{aligned}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 9 · מרחקי שלושת הפנסים מנקודה A",
    step("מסמנים את אמצע המרווח",
      "שני הפנסים הקרובים במרחק חצי מרווח כל אחד. הפנס השלישי רחוק בעוד מרווח שלם. אלה מרחקים אופקיים. הגובה כבר נכלל בנוסחת ההארה. <svg viewBox=\"0 0 300 105\" role=\"img\" aria-label=\"שלושה פנסים במרווחים שווים. נקודה A נמצאת באמצע בין הפנס השני לשלישי\" style=\"width:100%;direction:ltr\"><path d=\"M22 32H278 M22 44V83H214V44 M150 44V56H278V44\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"/><g fill=\"#c78318\"><circle cx=\"22\" cy=\"32\" r=\"6\"/><circle cx=\"150\" cy=\"32\" r=\"6\"/><circle cx=\"278\" cy=\"32\" r=\"6\"/></g><circle cx=\"214\" cy=\"32\" r=\"5\" fill=\"#168579\"/><g font-size=\"15\" fill=\"currentColor\" text-anchor=\"middle\"><text x=\"214\" y=\"20\">A</text><text x=\"180\" y=\"51\">L/2</text><text x=\"246\" y=\"51\">L/2</text><text x=\"118\" y=\"78\">3L/2</text></g></svg>",
      r`d_{\rm near}=L/2,\quad d_{\rm far}=L+L/2`),
    step("מחברים הארות באותה נקודה",
      "מקלידים במחשבון את המרווח בתור X. מחפשים את השורש החיובי שנותן 45 לוקס משלושת הפנסים יחד.",
      r`2E(X/2)+E(3X/2)=45`,
      r`X=L\approx20.19502\,\mathrm m`),
    step("בודקים את התוצאה",
      "הפנס הרחוק מוסיף מעט אור. לכן אפשר להרחיק מעט את העמודים בהשוואה לחישוב עם שני פנסים בלבד.",
      r`2\cdot22.0655+0.8691\approx45\,\mathrm{lx}`));

  add(8, [
    r`d_{\rm side}^2=\textcolor{#1d4e89}{L}^2+\textcolor{#087066}{d_{\rm mid}}^2`,
    r`d_{\rm side}^2=\textcolor{#1d4e89}{20.19502}^2+\textcolor{#087066}{7.5}^2`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 9 · מרחק במבט על מאחד הפנסים הצדדיים אל B",
    step("מהם שני הניצבים?",
      "הנקודה באמצע רוחב הכביש מול הפנס האמצעי. מהפנס הצדדי עוברים מרווח אחד לאורך הרחוב וחצי רוחב לרוחב הרחוב.",
      r`d_{\rm mid}=15/2=7.5\,\mathrm m`),
    step("משתמשים בפיתגורס במישור הכביש",
      "מחפשים מרחק אופקי בלבד. הגובה נכנס בשלב חישוב ההארה. אפשר להשאיר מרחק בריבוע כי כך הוא מופיע בהצבה הבאה.",
      r`d_{\rm side}^2=L^2+7.5^2`));

  add(8, [
    r`\begin{aligned}E_B&=\frac{900000}{(100+\textcolor{#1d4e89}{d_{\rm mid}^2})^2}\\&\quad{}+2\cdot\frac{900000}{(100+\textcolor{#087066}{d_{\rm side}^2})^2}\end{aligned}`,
    r`\begin{aligned}E_B&=\frac{900000}{(100+\textcolor{#1d4e89}{7.5^2})^2}\\&\quad{}+2\cdot\frac{900000}{(100+\textcolor{#087066}{20.19502^2+7.5^2})^2}\end{aligned}`,
    r`36.864+2\cdot2.82844\simeq42.52\ \mathrm{lx}`
  ], "שאלון 90624, קיץ 2023 מועד ב׳, עמ׳ 9 · סכום ההארות בנקודה B",
    step("מה תורם הפנס האמצעי?",
      "המרחק האופקי אליו הוא חצי רוחב הכביש. מציבים בנוסחה לגוף אחד.",
      r`E_{\rm mid}=\frac{900000}{(100+7.5^2)^2}=36.864`),
    step("מה תורמים הפנסים הצדדיים?",
      "שני הפנסים באותו מרחק ולכן כל אחד תורם אותו מספר לוקס. מחברים את שלוש התרומות.",
      r`E_{\rm side}=\frac{900000}{(100+L^2+7.5^2)^2}`,
      r`\approx2.82844\,\mathrm{lx}`,
      r`E_B=E_{\rm mid}+2E_{\rm side}\approx42.52\,\mathrm{lx}`));

  add(8, [
    r`\eta_E=\frac{\textcolor{#1d4e89}{\Phi}}{\textcolor{#087066}{P}}`,
    r`\eta_E=\frac{\textcolor{#1d4e89}{30000}}{\textcolor{#087066}{200}}`,
    r`\eta_E=150\ \mathrm{lm/W}`
  ], book + "19 · נצילות אורית בלומן לוואט",
    step("מה מודדים?",
      "שואלים כמה אור פולט גוף התאורה לכל ואט חשמלי שהוא צורך. במונה שמים את כל השטף הנפלט ובמכנה את ההספק החשמלי.",
      r`\eta_E=\Phi_{\rm emitted}/P`),
    step("בודקים את היחידות",
      "חילוק לומן בוואט מחזיר בדיוק את הנתון שממנו התחלנו. היחידה נשארת לומן לוואט.",
      r`\eta_E=30000/200=150\,\mathrm{lm/W}`));

  add(8, [
    r`\eta_{\%}=\frac{\Phi_{\rm road}}{\Phi_{\rm emitted}}\cdot100`
  ], book + "18–19 · נצילות ההארה של השטח הרצוי",
    step("איזה חלק מהאור מגיע לכביש?",
      "מחלקים את השטף המועיל בשטף הכולל שנפלט מאותם גופים. בשני המקומות היחידה לומן ולכן היא מצטמצמת.",
      r`u=\frac{\Phi_{\rm road}}{\Phi_{\rm emitted}}`),
    step("איך מקבלים אחוזים?",
      "כופלים את היחס במאה. זווית הפיזור, הכיוון, הגובה ורוחב הכביש משפיעים על השטף המועיל. שתי מדידות נקודתיות בלוקס לבדן אינן נותנות את השטף על כל השטח.",
      r`\eta_{\%}=100u`));

  return papers;
}
