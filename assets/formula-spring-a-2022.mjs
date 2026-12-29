// Questionnaire 90624, Spring A 2022. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function springA22Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2022-spring-a-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`I=\frac{\textcolor{#1d4e89}{P}}{U\textcolor{#087066}{\cos\varphi}}`
  ], book + "5–6 · הספק של ענף אחד במשולש",
    step("איזה מתח רואה הצרכן?",
      "כל צלע מחוברת בין שני קווים. לכן כל צרכן מקבל 400 וולט. מחשבים בנפרד את ההספק החד־מופעי בכל צלע.",
      r`P=UI\cos\varphi`),
    step("איך מבודדים זרם?",
      "מחלקים את שני האגפים במתח ובמקדם ההספק.",
      r`I=\frac{P}{U\cos\varphi}`));

  add(1, [
    r`I_{12}=\frac{2000}{400\cdot1}=5\,A`,
    r`I_{23}=\frac{1200}{400\cdot1}=3\,A`
  ], book + "5–6 · שני הענפים ההתנגדותיים",
    step("למה אפשר לחלק ישירות במתח?",
      "בשתי השורות הראשונות המקדם הוא אחת. הזרם בכל נגד באותה זווית כמו המתח שלו.",
      r`I=P/400`),
    step("מציבים כל שורה בנפרד",
      "בוחרים את מתח 12 כייחוס. בסדר המופעים הנתון מתח 23 מפגר ב־120 מעלות.",
      r`I_{12}=5\angle0^\circ\,A`,
      r`I_{23}=3\angle-120^\circ\,A`));

  add(1, [
    r`I_{31}=\frac{\textcolor{#1d4e89}{1600}}{400\cdot\textcolor{#087066}{0.89}}=4.4944\,A`
  ], book + "6 · זרם הענף ההשראתי",
    step("איזה הספק נתון?",
      "ההספק הפעיל הוא רק חלק מהמדומה. מחלקים במקדם כדי לקבל את כל ההספק המדומה.",
      r`S=1600/0.89`),
    step("מה גודל הזרם?",
      "מחלקים במתח שעל הצלע. חוק ההספק נותן כאן את הגודל. את הזווית מוצאים בנפרד.",
      r`I_{31}=S/400\approx4.4944\,A`));

  add(1, [
    r`\varphi_{31}=\cos^{-1}(0.89)=27.13^\circ`,
    r`\theta_{31}=120^\circ-27.13^\circ=92.87^\circ`
  ], book + "5–6 · זווית ביחס למתח 12",
    step("משחזרים את הזווית",
      "במצב מעלות מפעילים קוסינוס הפוך על מקדם ההספק. זו הזווית בין המתח לזרם באותה צלע.",
      r` \varphi=\arccos(0.89)\approx27.13^\circ`),
    step("למה מחסרים?",
      "מתח 31 מקדים את הייחוס ב־120 מעלות. העומס השראתי ולכן הזרם מפגר אחרי המתח שלו.",
      r`I_{31}\approx4.4944\angle92.87^\circ\,A`));

  add(1, [
    r`I_1+I_{31}=I_{12}`,
    r`I_1=\textcolor{#1d4e89}{I_{12}}-\textcolor{#087066}{I_{31}}`
  ], "איור 1 בשאלון · חוק הזרמים של קירכהוף",
    step("עוקבים אחרי המספרים",
      "זרם 31 נכנס לצומת 1 וזרם 12 יוצא ממנה. גם זרם הקו מוגדר כנכנס.",
      r`I_1+I_{31}=I_{12}`),
    step("מבודדים את הנעלם",
      "מחסרים את הזרם הנכנס מהענף השלישי משני האגפים. בכל שורה מחסרים מספרים מרוכבים.",
      r`I_1=I_{12}-I_{31}`));

  add(1, [
    r`=\textcolor{#1d4e89}{5}-(\textcolor{#087066}{-0.2253+j4.4887})`,
    r`=5.2253-j4.4887`
  ], "איור 1 · חיסור זרמים מרוכבים",
    step("עוברים לרכיבים",
      "במחשבון במצב מרוכב ומעלות ממירים את זרם 31 לצורה מלבנית. הקוסינוס נותן את החלק הממשי והסינוס את המדומה.",
      r`I_{31}\approx-0.2253+j4.4887`),
    step("פותחים סוגריים",
      "המינוס משנה את שני הסימנים. בחזרה לגודל וזווית מתקבל זרם הקו.",
      r`I_1=5+0.2253-j4.4887`,
      r`I_1\approx6.89\angle-40.66^\circ\,A`));

  add(1, [
    r`I_2=I_{23}-I_{12}`,
    r`=(-1.5-j2.5981)-5`
  ], "איור 1 · מאזן בצומת 2",
    step("איזה ענף יוצא?",
      "זרם 23 יוצא וזרם 12 נכנס. במצב מרוכב מחסרים את הזרם הנכנס מהיוצא.",
      r`I_2=3\angle(-120^\circ)-5`),
    step("למה הזווית שלילית?",
      "שני הרכיבים שליליים. המחשבון במצב קוטבי שומר על הרביע הנכון.",
      r`I_2\approx-6.5-j2.5981`,
      r`I_2\approx7\angle-158.21^\circ\,A`));

  add(1, [
    r`I_3=I_{31}-I_{23}`,
    r`=(-0.2253+j4.4887)`,
    r`\quad-(-1.5-j2.5981)`
  ], "איור 1 · מאזן בצומת 3",
    step("איזה ענף נכנס?",
      "זרם 23 מגיע לצומת. זרם 31 עוזב אותה. לכן מחסרים את כל הסוגריים של 23.",
      r`I_3=I_{31}-I_{23}`,
      r`I_3\approx1.2747+j7.0868`),
    step("בדיקה של שלושת הקווים",
      "אין מוליך אפס לעומס. בחיבור שלושת הזרמים כל זרם ענף מופיע פעם בחיוב ופעם בשלילה.",
      r`I_3\approx7.20\angle79.80^\circ\,A`,
      r`I_1+I_2+I_3=0`));

  add(1, [
    r`P=2000+1200+1600=4800\,W`
  ], book + "6 · סכימת הספקים",
    step("מה נתון בטבלה?",
      "כל שורה נותנת הספק פעיל של צרכן אחד בוואט. שלוש השורות יחד מכסות את המשולש.",
      r`P=P_{12}+P_{23}+P_{31}`),
    step("ממירים לקילוואט",
      "מחלקים באלף. אין צורך בכפל נוסף בשלוש.",
      r`P=4800\,W=4.8\,kW`));

  add(1, [
    r`Q_{31}=P_{31}\tan\varphi_{31}`,
    r`=1600\tan(\cos^{-1}0.89)=819.70\,var`
  ], book + "6 · משולש ההספקים",
    step("איפה נוצר הספק היגבי?",
      "רק בצלע 31 יש זווית שונה מאפס. במשולש מחלקים את הניצב האנכי באופקי.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`\tan\varphi=Q/P`),
    step("כופלים בהספק הפעיל של הצלע",
      "משתמשים בזווית שבין הזרם למתח שלה. לעומס השראתי סימן חיובי.",
      r`Q=1600\tan(\arccos0.89)`,
      r`Q\approx819.70\,var`));

  add(1, [
    r`\underline S=P+jQ=4800+j819.70\,VA`
  ], book + "6 · הספק מרוכב",
    step("מחברים לפי סוג",
      "החלק הממשי הוא סכום ההספקים הפעילים. החלק המדומה הוא סכום ההספקים ההיגביים.",
      r`\underline S=P+jQ`),
    step("מוצאים את גודל ההספק המדומה",
      "הרכיבים ניצבים ולכן מפעילים פיתגורס.",
      r`\lvert S\rvert=\sqrt{4800^2+819.70^2}`,
      r`\lvert S\rvert\approx4.87\,kVA`));

  add(1, [
    r`R=U^2/P`,
    r`R_{12}=\frac{400}{5}=80\,\Omega`,
    r`R_{23}=\frac{400}{3}\approx133.33\,\Omega`
  ], book + "5–6 · חוק אוהם לפני הניתוק",
    step("מתחילים בזרמים שכבר מצאנו",
      "לפני הניתוק על כל נגד יש 400 וולט. מחלקים בזרם שלו כדי לזהות את ההתנגדות הקבועה.",
      r`R_{12}=400/5=80\,\Omega`,
      r`R_{23}=400/3\approx133.33\,\Omega`),
    step("מאיפה הגיע ריבוע המתח?",
      "בנגד אפשר להחליף את הזרם בהספק חלקי מתח. חלוקה בשבר היא כפל בהופכי.",
      r`R=\frac U I=\frac{U}{P/U}=\frac{U^2}P`));

  add(1, [
    r`R_{12}=400^2/2000=80\,\Omega`,
    r`R_{23}=400^2/1200=133.33\,\Omega`
  ], book + "6 · התנגדות מהנתונים המקוריים",
    step("באיזה מצב נמדד ההספק?",
      "הטבלה מתארת את העומסים כשההזנה שלמה. משתמשים במתח המקורי לזיהוי הנגדים.",
      r`R=U^2/P`),
    step("איזה נגד גדול יותר?",
      "באותו מתח, הזרם הקטן יותר מתאים להתנגדות גדולה יותר. מניחים שההתנגדויות נשארות קבועות אחרי הניתוק.",
      r`R_{12}=160000/2000`,
      r`R_{23}=160000/1200`));

  add(1, [
    r`k=\frac{R_{12}}{R_{12}+R_{23}}`,
    r`=\frac{80}{80+133.33}=0.375`
  ], "איור 1 · מחלק מתח אחרי ניתוק קו 2",
    step("למה שני הנגדים בטור?",
      "לנקודה 2 אין עוד הזנה ישירה. אותו זרם עובר בשני הנגדים. הענף השלישי מחובר על פני שניהם.<svg role=\"img\" aria-label=\"מוליך 2 פתוח. בין 1 ל־3 שני נגדים בטור ובמקביל להם הענף השלישי\" viewBox=\"0 0 300 136\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 74H52V63H102V85H52V74M102 74H198V63H248V85H198V74M248 74H280M20 74V113H115V102H185V124H115V113M185 113H280V74\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 74V46M150 46L168 24M150 15V23\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><circle cx=\"280\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><text x=\"20\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1</text><text x=\"280\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">3</text><text x=\"137\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2</text><text x=\"78\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">80 Ω</text><text x=\"222\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">133.33 Ω</text><text x=\"150\" y=\"119\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₃₁</text></svg>",
      r`U_{12}=I_s R_{12}`,
      r`U_{13}=I_s(R_{12}+R_{23})`),
    step("מחלקים את המתחים",
      "הזרם המשותף מצטמצם. במונה נשאר הנגד שעליו מחפשים את המתח.",
      r`k=\frac{U_{12}}{U_{13}}=\frac{80}{80+400/3}`,
      r`k=0.375`));

  add(1, [
    r`V_1=400/\sqrt3=230.94\mathopen{\angle}\underline{\quad 0^\circ\,}\,V`,
    r`V_3=230.94\mathopen{\angle}\underline{\quad 120^\circ\,}\,V`
  ], book + "5 · מעבר לייחוס של האדמה",
    step("מה משתנה בבחירת הייחוס?",
      "נוח להציב את מתח מופע 1 לאדמה בזווית אפס. נקודת הכוכב של המקור מוארקת.",
      r`V_1=\frac{400}{\sqrt3}\angle0^\circ`),
    step("איפה מופע 3?",
      "בסדר מופעים רגיל מופע 2 מפגר ב־120 מעלות ומופע 3 מקדים ב־120 מעלות. הגודל זהה.",
      r`V_3=230.94\angle120^\circ`));

  add(1, [
    r`U_{13}=V_1-V_3=400\mathopen{\angle}\underline{\quad -30^\circ\,}\,V`
  ], book + "5 · הפרש מתחים",
    step("מה פירוש הסדר 13?",
      "מודדים את הפוטנציאל של 1 ביחס ל־3. במחשבון במצב מרוכב מחסרים לפי הסדר הזה.",
      r`V_3\approx-115.47+j200`,
      r`U_{13}=V_1-V_3`),
    step("ממירים לגודל וזווית",
      "החלק המדומה שלילי. הגודל חוזר למתח השלוב הנתון.",
      r`U_{13}\approx346.41-j200`,
      r`U_{13}=400\angle-30^\circ\,V`));

  add(1, [
    r`I_s=\frac{U_{13}}{R_{12}+R_{23}}`,
    r`=1.875\mathopen{\angle}\underline{\quad -30^\circ\,}\,A`,
    r`U_{12}^{new}=80 I_s`
  ], "איור 1 · חוק אוהם במסלול שנותר",
    step("מהו המתח על כל המסלול?",
      "שני הקצוות מחוברים לקווים 1 ו־3. מחלקים את המתח ביניהם בסכום ההתנגדויות.<svg role=\"img\" aria-label=\"מוליך 2 פתוח. בין 1 ל־3 שני נגדים בטור ובמקביל להם הענף השלישי\" viewBox=\"0 0 300 136\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20 74H52V63H102V85H52V74M102 74H198V63H248V85H198V74M248 74H280M20 74V113H115V102H185V124H115V113M185 113H280V74\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 74V46M150 46L168 24M150 15V23\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><circle cx=\"280\" cy=\"74\" r=\"4\" fill=\"#19334f\"/><text x=\"20\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">1</text><text x=\"280\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">3</text><text x=\"137\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2</text><text x=\"78\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">80 Ω</text><text x=\"222\" y=\"51\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">133.33 Ω</text><text x=\"150\" y=\"119\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z₃₁</text></svg>",
      r`I_s=\frac{400\angle-30^\circ}{80+400/3}`),
    step("מה נופל על הנגד הראשון?",
      "כופלים את הזרם ב־80 אוהם. כפל במספר חיובי משאיר את הזווית ללא שינוי.",
      r`I_s=1.875\angle-30^\circ\,A`,
      r`U_{12}=150\angle-30^\circ\,V`));

  add(1, [
    r`U_{12}^{new}=0.375U_{13}`,
    r`=150\mathopen{\angle}\underline{\quad -30^\circ\,}\,V`
  ], "איור 1 · המתח בין 1 לנקודה הצפה",
    step("איזה חלק מהמתח נופל על הנגד הראשון?",
      "מצאנו שהוא מהווה 37.5 אחוז מההתנגדות בטור. אותו חלק מהמתח נופל עליו.",
      r`U_{12}=0.375U_{13}`),
    step("מה קורה לזווית?",
      "שני הנגדים ממשיים ולכן היחס חיובי וממשי. רק הגודל משתנה.",
      r`U_{12}=150\angle-30^\circ\,V`));

  add(1, [
    r`V_{2}=V_1-U_{12}^{new}`,
    r`=230.94-(129.90-j75)`,
    r`=101.04+j75\,V`
  ], "איור 1 · פוטנציאל הנקודה הצפה",
    step("למה מחסרים ממתח מופע 1?",
      "בהגדרה המתח על הנגד הוא הפוטנציאל בתחילתו פחות הפוטנציאל בסופו.",
      r`U_{12}=V_1-V_2`,
      r`V_2=V_1-U_{12}`),
    step("שומרים את הזווית בחיסור",
      "ממירים את המפל לרכיבים. חיסור החלק המדומה השלילי נותן תוספת חיובית.",
      r`U_{12}\approx129.904-j75`,
      r`V_2\approx101.036+j75\,V`));

  add(1, [
    r`\lvert V_2\rvert=\sqrt{101.0363^2+75^2}`,
    r`\approx125.83\,V`
  ], "איור 1 · גודל מתח ביחס לאדמה",
    step("מה מודדים?",
      "150 וולט הם המתח בין שתי נקודות במשולש. מול האדמה מצאנו שני רכיבים של מתח הנקודה השנייה.",
      r`V_2\approx101.036+j75`),
    step("מהו הגודל?",
      "במחשבון ממירים לקוטבי או מפעילים פיתגורס. קוראים את המספר שלפני סימן הזווית.",
      r`\lvert V_2\rvert\approx125.83\,V`));

  add(2, [
    r`P_{in}=\frac{P_{out}}{\textcolor{#1d4e89}{\eta}}=\frac{18000}{\textcolor{#1d4e89}{0.85}}=21176.47\,W`
  ], book + "3, 6 · נצילות המשאבה",
    step("איזה הספק נתון?",
      "18 קילוואט הם ההספק המועיל. הנצילות אומרת איזה חלק מההספק הנכנס מגיע לציר.",
      r`\eta=P_{out}/P_{in}`),
    step("מבודדים את ההספק החשמלי",
      "כופלים בהספק הכניסה ומחלקים בנצילות. בגלל ההפסדים התוצאה גדולה מ־18 קילוואט.",
      r`P_{in}=18000/0.85\approx21176.47\,W`));

  add(2, [
    r`I_b=\frac{P_{in}}{\sqrt3 U_L\textcolor{#087066}{\cos\varphi}}`,
    r`=\frac{21176.47}{\sqrt3\cdot400\cdot\textcolor{#087066}{0.83}}=36.83\,A`
  ], book + "6 · הספק תלת־מופעי מאוזן",
    step("מאיפה השורש?",
      "מחברים שלושה הספקי מופע ומציבים מתח מופע כשבר של המתח השלוב במעגל כוכב שקול.",
      r`P=3U_{ph}I_b\cos\varphi`,
      r`3U_{ph}=\sqrt3 U_L`),
    step("איזה זרם קובע?",
      "מחלקים את הספק הכניסה במקדם של הזרם. ברשימת השאלה 32 קטן מדי ו־40 הוא הדירוג הבא למעגל המשאבה.",
      r`I_b=\frac{21176.47}{\sqrt3\cdot400\cdot0.83}`,
      r`I_b\approx36.83\,A`));

  add(2, [
    r`I'_z=I_z C_2 C_3 C_5`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 6(ד) עמ׳ 374 וטבלאות 2, 3, 5 בעמ׳ 381–382",
    step("מה משנה את זרם הטבלה?",
      "קרקע ב־30 מעלות ובידוד 90 מעלות נותנים מקדם אחת. גם ההתנגדות התרמית הנתונה היא ערך הייחוס.",
      r`C_2=C_3=1`),
    step("איפה פינוי החום קשה יותר?",
      "בקטע הצמוד סופרים את המשאבה ועוד שני מעגלים. בשורת שלושה מעגלים ובעמודת מגע מקבלים את מקדם הקיבוץ. הקטע הזה מגביל את הכבל כולו.",
      r`C_5=0.65`,
      r`I'_z=0.65 I_z`));

  add(2, [
    r`I_z\ge\frac{\textcolor{#1d4e89}{I_n}}{\textcolor{#087066}{C}}=\frac{\textcolor{#1d4e89}{40}}{\textcolor{#087066}{1\cdot1\cdot0.65}}=61.54\,A`
  ], rules,
    step("מאיזה תנאי מתחילים?",
      "הזרם המותר אחרי התיקון צריך לכסות את דירוג המא״ז.",
      r`I'_z\ge I_n`,
      r`0.65 I_z\ge40`),
    step("למה לחלק?",
      "מחפשים ערך לפני ההפחתה. מחלקים בשבר חיובי ולכן כיוון האי־שוויון נשמר.",
      r`I_z\ge40/0.65\approx61.54\,A`));

  add(2, [
    r`I'_{z,10}=57\cdot0.65=37.05\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), שיטה ל״א עמ׳ 400 וטבלה 90.6 עמ׳ 394",
    step("איזו עמודה?",
      "כבל רב־גידי קבור ישירות עם כיסוי מגן. בעמודת נחושת תלת־מופעית ובשורת 10 ממ״ר קוראים 57 אמפר.",
      r`I'_z=57\cdot0.65=37.05\,A`),
    step("למה לפסול למרות שהמשאבה פועלת?",
      "הזרם המותר גבוה מזרם העבודה אבל נמוך מדירוג המא״ז. ההגנה שנבחרה מאפשרת עומס גדול מדי לכבל.",
      r`36.83<37.05<40`));

  add(2, [
    r`I'_{z,16}=73\cdot0.65=47.45\,A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 90.6 עמ׳ 394 וטבלה 5 עמ׳ 382",
    step("עולים שורה בחתך",
      "באותה עמודת נחושת תלת־מופעית קוראים 73 אמפר עבור 16 ממ״ר.",
      r`I_z=73\,A`),
    step("מחזירים לתנאי ההתקנה",
      "כופלים במקדם הקיבוץ. הזרם המותר כעת גבוה מ־40 אמפר. נשאר לבדוק גם מפל מתח.",
      r`I'_z=73\cdot0.65=47.45\,A`));

  add(2, [
    r`I_b\le I_n\le I'_z`,
    r`36.83\le40\le47.45\,A`
  ], rules,
    step("מה נמצא באמצע?",
      "דירוג המא״ז צריך להספיק לעבודה רגילה. מצד שני הוא מוגבל ביכולת הכבל בתוואי.",
      r`I_b\le I_n\le I'_z`),
    step("מציבים משמאל לימין",
      "זרם המשאבה, דירוג המא״ז ויכולת הכבל לאחר הפחתה, כולם באמפר.",
      r`36.83\le40\le47.45`));

  add(2, [
    r`I_2=1.45 I_n\le1.45 I'_z`,
    r`1.45\cdot40=58\,A`,
    r`1.45\cdot47.45=68.80\,A>58\,A`
  ], rules,
    step("מה פירוש זרם בדיקה?",
      "בשורת מא״ז בטבלה מופיע מקדם 1.45. כופלים בו את הדירוג כדי למצוא את זרם הבדיקה המוסכם לעומס יתר.",
      r`I_2=1.45\cdot40=58\,A`),
    step("מול מה משווים?",
      "הגבול בצד הכבל מחושב לפי הזרם המתוקן. במקרה הזה אותו מקדם מופיע בשני האגפים ולכן התנאי מתקיים.",
      r`1.45I'_z\approx68.80\,A`,
      r`58\le68.80`));

  add(2, [
    r`R=\frac{l}{\gamma A}=\frac{50}{57\cdot16}=0.05482\,\Omega`
  ], book + "6 · התנגדות מוליך",
    step("איך האורך והחתך משפיעים?",
      "האורך מגדיל את ההתנגדות והחתך מקטין אותה. ההתנגדות הסגולית היא ההופכי של המוליכות.",
      r`R=\rho l/A,\quad\rho=1/\gamma`),
    step("איזה אורך מציבים?",
      "מחשבים מוליך אחד. משתמשים ב־50 מטר ובמוליכות הנחושת שבנוסחאון. המעבר למתח שלוב נעשה בהמשך.",
      r`R=\frac{50}{57\cdot16}\approx0.05482\,\Omega`));

  add(2, [
    r`X=x_0l=0.1\cdot0.050=0.005\,\Omega`
  ], "שאלה 2 · היגב ליחידת אורך",
    step("מתאימים יחידות",
      "ההיגב נתון באוהם לקילומטר. מחלקים את האורך במטרים באלף.",
      r`l=0.05\,km`),
    step("כופלים באורך",
      "יחידת הקילומטר מצטמצמת ונשארים אוהם למוליך.",
      r`X=0.1\cdot0.05=0.005\,\Omega`));

  add(2, [
    r`\sin\varphi=\sqrt{1-0.83^2}=0.55776`
  ], "זהות טריגונומטרית · עומס השראתי",
    step("נתון רק קוסינוס",
      "סכום ריבועי הסינוס והקוסינוס הוא אחת. מחסרים את ריבוע הקוסינוס.",
      r`\sin^2\varphi=1-\cos^2\varphi`),
    step("מוציאים שורש",
      "בהנחת משאבה השראתית בוחרים את הסימן החיובי.",
      r`\sin\varphi=\sqrt{1-0.83^2}`));

  add(2, [
    r`\Delta U\approx\sqrt3 I_b(\textcolor{#1d4e89}{R}\cos\varphi+\textcolor{#087066}{X}\sin\varphi)`,
    r`=\sqrt3\cdot36.826\cdot(`,
    r`\textcolor{#1d4e89}{0.05482}\cdot0.83+\textcolor{#087066}{0.005}\cdot0.55776)`
  ], book + "6–7 · מפל מתח שלוב",
    step("איזה חלק מהמפל מקטין את גודל המתח?",
      "בקירוב למפל קטן לוקחים את ההיטל בכיוון מתח המופע. הזרם מפגר בזווית העומס ומפל ההיגב מקדים את הזרם ברבע מחזור.",
      r`\Delta V_R=I_bR\cos\varphi`,
      r`\Delta V_X=I_bX\sin\varphi`),
    step("עוברים ממפל במופע למפל שלוב",
      "מחברים את שני ההיטלים וכופלים בשורש שלוש לקבלת מפל שלוב. משתמשים בזרם העבודה.",
      r`\Delta U\approx\sqrt3(\Delta V_R+\Delta V_X)`,
      r`\Delta U\approx3.08\,V`));

  add(2, [
    r`=3.08\,V<0.02\cdot400=8\,V`,
    r`\Delta U\%=100\cdot3.08/400=0.77\%`
  ], "שאלה 2 סעיף ב׳ · גבול מפל מתח",
    step("כמה וולט מותרים בשאלה?",
      "שני אחוזים פירושם שתי מאיות מהמתח הנקוב.",
      r`400\cdot2/100=8\,V`),
    step("בודקים גם באחוזים",
      "מחלקים את המפל באותו מתח שלוב וכופלים במאה. בשתי הבדיקות הכבל מתאים.",
      r`100\cdot3.08/400\approx0.77`));

  add(2, [
    r`I_{k,min}^2 t\le(KS)^2`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10 עמ׳ 375–376",
    step("מה מחמם את המוליך?",
      "הספק החימום יחסי לריבוע הזרם. במשך קצר מכפילים בזמן ומניחים שפינוי החום זניח.",
      r`W=I^2Rt`),
    step("מה הכבל מסוגל לספוג?",
      "התקנה מבטאת את הגבול באמצעות חומר המוליך, הבידוד והחתך. משווים את הולם החום לגבול הזה.",
      r`I^2t\le(KS)^2`));

  add(2, [
    r`t\le\left(\frac{KS}{I_{k,min}}\right)^2`,
    r`t_{lim}=\left(\frac{2288}{I_{k,min}}\right)^2\,s`,
    r`KS=143\cdot16=2288\,A\sqrt{s}`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10 וטבלת ערכי K בעמ׳ 375–376",
    step("מבודדים את הזמן",
      "מחלקים בריבוע זרם הקצר המזערי. זרם קטן עלול לעכב את הניתוק.",
      r`t\le\frac{(KS)^2}{I_{k,min}^2}`),
    step("מה אפשר להציב?",
      "לנחושת ובידוד 90 מעלות קוראים 143. החתך הוא 16 ממ״ר. חסר זרם קצר ולכן אין זמן מספרי.",
      r`KS=143\cdot16=2288`,
      r`t_{lim}=(2288/I_{k,min})^2`),
    step("מה עוד בודקים?",
      "מגבילים גם לחמש שניות ומשווים לאופיין המבטח. בניתוק מהיר מאוד או בהגבלת זרם בודקים את אנרגיית המעבר כמפורט בתקנה."));

  add(2, [
    r`I_{\Delta n}=0.5\,A`
  ], "תקנות מיתקני חשמל בחצרים חקלאיים · תקנה 3(א)(1) בנוסח הבחינה, עמ׳ 394 במהדורת 2014",
    step("מאיפה חצי אמפר?",
      "זה הגבול שנקבע אז לרגישות מפסק המגן בכניסה. כאן מדגימים את שתי החלופות בערך המרבי.",
      r`I_{\Delta n}\le0.5\,A`),
    step("על איזה מתקן מדובר?",
      "זהו פתרון לבחינת 2022. בתיקון תשפ״ה השתנו הדרישות לפי ייעוד המעגל. פירוט התחולה מופיע בסוף הסעיף."));

  add(2, [
    r`I_f\ge10I_{\Delta n}=10\cdot0.5=5\,A`
  ], "תקנות חצרים חקלאיים · תקנה 3(א)(1) בנוסח 2022, עמ׳ 394 במהדורת 2014",
    step("חלופת זרם התקלה",
      "לפי חלופה זו נדרש לפחות פי עשרה מזרם ההפעלה הנקוב של מפסק המגן.",
      r`I_f\ge10I_{\Delta n}`),
    step("מציבים את רגישות הדוגמה",
      "התוצאה היא סף לזרם התקלה בחלופה הזאת. תנאי הארקת ההגנה נבדקים בנפרד.",
      r`I_f\ge10\cdot0.5=5\,A`));

  add(2, [
    r`R_A\le\frac{24}{I_{\Delta n}}=\frac{24}{0.5}=48\,\Omega`
  ], "תקנות חצרים חקלאיים 3(א)(1) בנוסח הבחינה ותקנות הארקות 49 עמ׳ 141",
    step("חלופת התנגדות האלקטרודה",
      "כופלים התנגדות ברגישות המגן לקבלת מתח. מחלקים ברגישות כדי לבודד התנגדות.",
      r`R_A I_{\Delta n}\le24\,V`,
      r`R_A\le24/0.5=48\,\Omega`),
    step("למה אי אפשר להסתפק ב־48 אוהם?",
      "באיור יש הארקת הגנה נפרדת בשיטת TT. גם אם בוחרים בחלופה הזאת חלים תנאי השיטה, כולל גבול האלקטרודה ובדיקת הלולאה.",
      r`R_A\le5\,\Omega`));

  add(3, [
    r`\underline S=S\angle\varphi=P+jQ`,
    r`\varphi=\cos^{-1}(\mathrm{PF})`,
    r`P=S\cos\varphi,\quad Q=S\sin\varphi`
  ], book + "6 · משולש ההספקים",
    step("מה נותנת כל שורה?",
      "ההספק המדומה הוא היתר. מקדם ההספק הוא היחס בין הניצב האופקי ליתר. משחזרים את הזווית בקוסינוס הפוך.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`\varphi=\arccos(P/S)`),
    step("מפרקים לשני רכיבים",
      "היטל אופקי נותן הספק פעיל ואנכי נותן הספק היגבי. במחשבון אפשר להמיר ישירות מגודל וזווית.",
      r`P=S\cos\varphi,\quad Q=S\sin\varphi`,
      r`\underline S=P+jQ`));

  add(3, [
    r`P=59.5+45+20.75+56`,
    r`=181.25\,kW`
  ], book + "6 · סכום ההספקים הפעילים",
    step("מחשבים כל לוח",
      "כופלים את ההספק המדומה במקדם שבאותה שורה בטבלה. היחידה המתקבלת היא קילוואט.",
      r`70\cdot0.85=59.5,\quad50\cdot0.9=45`,
      r`25\cdot0.83=20.75,\quad70\cdot0.8=56`),
    step("מחברים את הרכיבים האופקיים",
      "כל הלוחות צורכים הספק פעיל. גם אחרי הקיזוז הסכום נשאר זהה בהזנחת הפסדים.",
      r`P=181.25\,kW`));

  add(3, [
    r`Q_1\approx36.8748+21.7945`,
    r`+13.9441+42=114.6134\,kvar`
  ], book + "6 · סכום ההספקים ההיגביים",
    step("איך מחשבים בלי למצוא זווית?",
      "מפיתגורס במשולש ההספקים מחסרים את ריבוע הניצב הידוע מריבוע היתר. כל הלוחות השראתיים ולכן לוקחים שורש חיובי.",
      r`Q=\sqrt{S^2-P^2}`,
      r`Q_{L1}=\sqrt{70^2-59.5^2}`),
    step("מחברים את ארבעת הלוחות",
      "הסימון 1 בתוצאה מציין את מצב המפעל לפני הקיזוז. מחברים את הרכיבים האנכיים ביחידות קילו־ואר.",
      r`36.8748+21.7945+13.9441+42`,
      r`\approx114.6134`));

  add(3, [
    r`Q_2=P\tan(\cos^{-1}0.93)`,
    r`=181.25\tan(\cos^{-1}0.93)`,
    r`=71.6346\,kvar`
  ], book + "6, 16 · יעד הקיזוז",
    step("מה נשאר קבוע?",
      "העומסים עדיין צורכים אותו הספק פעיל. מקדם היעד קובע את הזווית החדשה.",
      r`\varphi_2=\arccos(0.93)`),
    step("מה מותר למשוך מהרשת?",
      "הטנגנס הוא גובה חלקי בסיס במשולש. כופלים בבסיס כדי לקבל את הגובה החדש.",
      r`Q_2=P\tan\varphi_2`,
      r`Q_2\approx71.6346\,kvar`));

  add(3, [
    r`Q_C=\textcolor{#1d4e89}{Q_1}-\textcolor{#087066}{Q_2}`,
    r`=\textcolor{#1d4e89}{114.6134}-\textcolor{#087066}{71.6346}=42.9788\,kvar`,
    r`Q_{grid}+Q_C=Q_1,\qquad Q_{grid}=Q_2`
  ], book + "16 · מאזן הספק היגבי",
    step("מי מספק את הדרישה?",
      "העומסים צורכים יחד את הכמות המקורית. חלק מגיע מהרשת וחלק מסוללת הקבלים. כאן גודל הקיזוז מסומן כחיובי.",
      r`Q_1=Q_2+Q_C`),
    step("מחסרים את החלק שיישאר לרשת",
      "התוצאה היא מה שהסוללה צריכה לספק בפועל על פסי 400 וולט.",
      r`Q_C=114.6134-71.6346`,
      r`Q_C\approx42.9788\,kvar`));

  add(3, [
    r`Q_C=Q_n\left(\frac{U}{U_n}\right)^2`
  ], book + "16 · השפעת מתח העבודה על קבל",
    step("מה קורה לזרם?",
      "בתדר ובקיבול קבועים ההיגב קבוע. הזרם גדל ביחס ישר למתח שעל הקבל.",
      r`I=U/X_C`),
    step("למה בריבוע?",
      "כופלים מתח בזרם ומקבלים מתח בריבוע חלקי היגב. באותו חיבור היחס נשמר גם לכל הסוללה.",
      r`Q=UI=U^2/X_C`,
      r`\frac{Q_C}{Q_n}=\left(\frac{U}{U_n}\right)^2`));

  add(3, [
    r`Q_n=Q_C\left(\frac{\textcolor{#1d4e89}{U_n}}{\textcolor{#087066}{U}}\right)^2`,
    r`=42.9788\left(\frac{\textcolor{#1d4e89}{440}}{\textcolor{#087066}{400}}\right)^2`,
    r`\approx52.00433\,kvar`
  ], book + "16 · דירוג ב־440 וולט",
    step("איך הופכים את היחס?",
      "מחלקים בריבוע יחס המתחים. חלוקה בשבר הופכת אותו ולכן המתח הנקוב עובר למונה.",
      r`Q_n=Q_C(440/400)^2`),
    step("בדיקת כיוון",
      "ב־400 וולט הסוללה מספקת פחות מדירוגה. לכן המספר שעל הלוחית צריך להיות גדול מהקיזוז הדרוש. משתמשים בערך המלא לפני עיגול.",
      r`Q_n\approx52.00433\,kvar`));

  add(3, [
    r`S_2=P/\cos\varphi_2`,
    r`=181.25/0.93=194.89\,kVA`
  ], book + "6 · הספק מדומה אחרי הקיזוז",
    step("מה השנאי מספק?",
      "מקדם ההספק הוא היחס בין ההספק הפעיל למדומה.",
      r`0.93=P/S_2`),
    step("מחליפים בין המכנה למקדם",
      "כופלים בהספק המדומה ומחלקים במקדם. התוצאה גדולה מההספק הפעיל.",
      r`S_2=181.25/0.93\approx194.89\,kVA`));

  add(3, [
    r`\beta_2=S_2/S_n=194.89/800`,
    r`=0.2436=24.36\%`
  ], book + "21 · העמסת שנאי",
    step("מה נחשב עומס מלא?",
      "הדירוג הוא 800 קו״א. משווים אליו הספק מדומה באותן יחידות.",
      r`\beta_2=S_2/S_n`),
    step("עוברים לאחוזים",
      "כופלים את השבר במאה. אחרי הקיזוז השנאי מספק קצת פחות מרבע מהדירוג.",
      r`100\cdot194.89/800\approx24.36`));

  add(3, [
    r`S_1=\sqrt{181.25^2+114.6134^2}`,
    r`=214.45\,kVA`,
    r`\beta_1=214.45/800=26.81\%`
  ], book + "6, 21 · העמסה לפני הקיזוז",
    step("למה מפעילים פיתגורס?",
      "לפני הקיזוז השנאי מספק את שני רכיבי ההספק במלואם. מחברים כל סוג בנפרד ורק אז מוצאים את היתר.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`S_1=\sqrt{P^2+Q_1^2}\approx214.45\,kVA`),
    step("משווים לאותו שנאי",
      "ההספק ההיגבי גדול יותר ולכן גם ההעמסה גדולה יותר.",
      r`\beta_1=214.45/800\approx26.81\%`));

  add(3, [
    r`\beta^2 P_{Cu,n}=P_0`
  ], book + "21 · תנאי לנצילות מרבית",
    step("איך משתנים ההפסדים?",
      "בקירוב מתח קבוע, הפסדי הריקם קבועים והפסדי הנחושת גדלים כריבוע הזרם. הזרם יחסי להעמסה.",
      r`P_{loss}=P_0+\beta^2 P_{Cu,n}`),
    step("למה משווים אותם?",
      "במקדם הספק קבוע התפוקה גדלה ביחס להעמסה. למזעור ההפסדים ביחס לתפוקה מחלקים בהעמסה. מכפלת שני האיברים קבועה, ולכן סכומם מזערי כשהם שווים.",
      r`P_0/\beta+\beta P_{Cu,n}`,
      r`\frac{P_0}{\beta}=\beta P_{Cu,n}`));

  add(3, [
    r`\beta_{opt}=\sqrt{\frac{P_0}{P_{Cu,n}}}`,
    r`\;=\sqrt{1200/8600}=37.35\%`,
    r`S_{opt}=\beta_{opt} S_n\approx298.83\,kVA`
  ], book + "21 · העמסה מיטבית",
    step("מבודדים את ריבוע ההעמסה",
      "מחלקים בהפסדי הנחושת הנקובים ומוציאים שורש חיובי. שני ההפסדים נתונים בוואט.",
      r`\beta_{opt}^2=1200/8600`,
      r`\beta_{opt}\approx37.35\%`),
    step("מתרגמים להספק מדומה",
      "כופלים בדירוג השנאי לפני עיגול. בפועל ההעמסה נמוכה מהנקודה הזאת גם לפני הקיזוז וגם אחריו.",
      r`S_{opt}=800\sqrt{1200/8600}`,
      r`S_{opt}\approx298.83\,kVA`));

  add(3, [
    r`P_{Cu,2}=0.2436^2\cdot8600\approx510\,W`
  ], book + "21 · הפסדי נחושת בפועל",
    step("למה מעלים בריבוע?",
      "התנגדות הליפופים קבועה במודל. לפי חוק ג׳אול, כשהזרם יורד לחלק מהזרם הנקוב ההפסדים יורדים לריבוע החלק הזה.",
      r`P_{Cu}/P_{Cu,n}=(I/I_n)^2`),
    step("בודקים מול הפסדי הריקם",
      "מציבים העמסה כשבר. התוצאה קטנה מ־1200 ואט ולכן אין שוויון הפסדים.",
      r`P_{Cu,2}\approx0.2436^2\cdot8600`,
      r`P_{Cu,2}\approx510\,W`));

  add(3, [
    r`U_0=400/\sqrt3=230.94\,V`
  ], book + "5, 11 · מתח לולאת תקלה",
    step("בין אילו נקודות התקלה?",
      "מופע נוגע בגוף המתכתי. הלולאה נסגרת חזרה לנקודת האפס של המקור. המתח המניע הוא מתח מופע.",
      r`U_0=U_L/\sqrt3`),
    step("מציבים את מתח הרשת הנמוכה",
      "400 וולט הם המתח בין שני מופעים.",
      r`U_0\approx230.94\,V`));

  add(3, [
    r`Z_{s,max}=\frac{\textcolor{#1d4e89}{U_0}}{\textcolor{#087066}{I_a}}\approx\frac{\textcolor{#1d4e89}{230.94}}{\textcolor{#087066}{340}}`,
    r`=0.679\,\Omega`
  ], "איור 3 בעמ׳ 4 בשאלון · תקנות לוחות 8(ג)(1) עמ׳ 204 ותקנות הארקות 42(א) עמ׳ 137–138",
    step("איזה זרם קוראים?",
      "ללוח המתכתי בודקים את המפסק המזין. מתקדמים מקו חמש שניות עד הגבול הימני של הרצועה ויורדים לציר הזרם הלוגריתמי. 40 אמפר הם הדירוג בלבד.",
      r`I_a\approx340\,A`),
    step("למה זה גבול עליון?",
      "לפי חוק אוהם עכבה גדולה יותר מקטינה את זרם התקלה. כדי להגיע לפחות לזרם ההפעלה מגבילים את העכבה. הדיוק תלוי בקריאת הגרף.",
      r`U_0/Z_s\ge I_a`,
      r`Z_{s,max}\approx230.94/340\approx0.679\,\Omega`));

  add(4, [
    r`Q=P\tan\varphi`,
    r`\varphi=\cos^{-1}(\mathrm{PF})`
  ], book + "6 · משולש ההספקים",
    step("מוצאים את גודל הזווית",
      "מפעילים קוסינוס הפוך על מקדם ההספק. את סימן ההספק ההיגבי קובעים לפי סוג העומס.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`\lvert\varphi\rvert=\arccos(PF)`),
    step("מוצאים את הגובה",
      "טנגנס הזווית החתומה הוא היחס בין גובה המשולש לבסיסו. כופלים בהספק הפעיל.",
      r`\tan\varphi=Q/P`));

  add(4, [
    r`Q_A=22\tan(\cos^{-1}0.6)=29.333`,
    r`Q_D=36\tan(\cos^{-1}0.6)=48`
  ], book + "6 · העומסים ההשראתיים",
    step("מה משותף לשניהם?",
      "מקדם ההספק הוא 0.6 השראתי. הסינוס הוא 0.8 ולכן הטנגנס חיובי ושווה לארבעה שלישים.",
      r`\tan\varphi=0.8/0.6`),
    step("כופלים כל הספק באותו יחס",
      "ההספקים הפעילים שונים ולכן מתקבלות שתי תוצאות שונות בקילו־ואר.",
      r`Q_A=22\cdot4/3\approx29.333`,
      r`Q_D=36\cdot4/3=48`));

  add(4, [
    r`Q_B=30\tan(0^\circ)=0`
  ], book + "6 · עומס במקדם יחידה",
    step("מה הזווית?",
      "קוסינוס של אפס הוא אחת. בנקודה הזאת אין רכיב היגבי.",
      r`\varphi_B=\arccos(1)=0`),
    step("מה עדיין זורם?",
      "העומס צורך 30 קילוואט. במעבר דרכו מחסרים רק את ההספק הפעיל.",
      r`Q_B=30\tan0^\circ=0`));

  add(4, [
    r`Q_C=-35\tan(\cos^{-1}0.8)=-26.25`
  ], book + "6 · הסימן של העומס הקיבולי",
    step("מחשבים גודל",
      "מקדם 0.8 נותן סינוס בגודל 0.6. מחלקים לקבלת גודל הטנגנס.",
      r`\lvert\tan\varphi_C\rvert=0.6/0.8=0.75`),
    step("קוראים את סוג העומס באיור",
      "בנקודה C רשום קיבולי. לכן ההספק ההיגבי שלילי וההספק הפעיל נשאר חיובי.",
      r`Q_C=-35\cdot0.75=-26.25\,kvar`));

  add(4, [
    r`L=36+60+40+35+40=211\,m`
  ], "איור 4 בשאלון · היקף הטבעת",
    step("פורשים את המסלול",
      "מתחילים במקור, עוברים בכל הצרכנים וחוזרים לאותו מקור. כל קטע מופיע פעם אחת.<svg role=\"img\" aria-label=\"פורשים את הטבעת. שני הקצוות הם אותו מקור. המרחק מ־A לקצה הימני הוא 175 מטר\" viewBox=\"0 0 300 104\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 48H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M61 68V77H285V68\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"61\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"138\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"189\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"234\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"61\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"138\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"189\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"234\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"285\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"38\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">36</text><text x=\"99\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"164\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"211\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">35</text><text x=\"259\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"172\" y=\"98\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">175 m</text></svg>"),
    step("מחברים במטרים",
      "האורך הזה יהיה המכנה בחלוקת התרומה של כל צרכן בין שני הכיוונים.",
      r`L=36+60+40+35+40=211`));

  add(4, [
    r`36 I_s=175 I_l`,
    r`I_l=I_A-I_s`
  ], book + "8 · שני מסלולים לאותו עומס",
    step("מבודדים את התרומה של A",
      "בדרך הקצרה יש 36 מטר ובארוכה 175. העכבה למטר אחידה. המפל בין אותם קצוות שווה בשני המסלולים, ולכן מחלקים בעכבה המשותפת למטר.<svg role=\"img\" aria-label=\"פורשים את הטבעת. שני הקצוות הם אותו מקור. המרחק מ־A לקצה הימני הוא 175 מטר\" viewBox=\"0 0 300 104\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 48H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M61 68V77H285V68\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"61\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"138\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"189\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"234\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"61\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"138\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"189\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"234\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"285\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"38\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">36</text><text x=\"99\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"164\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"211\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">35</text><text x=\"259\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"172\" y=\"98\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">175 m</text></svg>",
      r`36I_s=175I_l`),
    step("מאזן בצומת",
      "שני הזרמים יחד מזינים את העומס. מחסרים את זרם המסלול הקצר ומקבלים את זרם המסלול הארוך.",
      r`I_A=I_s+I_l`,
      r`I_l=I_A-I_s`));

  add(4, [
    r`211 I_s=175 I_A`,
    r`I_s=\frac{175}{211}I_A`,
    r`P_{GA}=\frac{\sum P_i\textcolor{#1d4e89}{d_i}}{L}`
  ], book + "8 · מדוע משתמשים במרחק הנגדי",
    step("מציבים את הזרם החסר",
      "פותחים סוגריים ומוסיפים לשני האגפים את האיבר עם הזרם בדרך הקצרה.",
      r`36I_s=175(I_A-I_s)`,
      r`(36+175)I_s=175I_A`),
    step("מחלקים בהיקף",
      "הדרך הקצרה מספקת את רוב הזרם. במתח משותף אותו יחס ממשי חל גם על שני רכיבי ההספק. מחברים תרומות מכל העומסים.",
      r`I_s=\frac{175}{211}I_A`,
      r`P_{GA}=\frac{\sum_i P_i d_i}{211}`));

  add(4, [
    r`211P_{GA}=22\cdot\textcolor{#1d4e89}{175}+30\cdot\textcolor{#1d4e89}{115}`,
    r`\quad+35\cdot\textcolor{#1d4e89}{75}+36\cdot\textcolor{#1d4e89}{40}`,
    r`P_{GA}=11365/211=53.863\,kW`
  ], book + "8 · הספק פעיל מהקצה השמאלי",
    step("איך מקבלים את המשקלים?",
      "מתחילים מימין וצוברים אורכים עד כל עומס. ל־D מקבלים 40, ל־C כבר 75, ל־B עוד 40 ול־A עוד 60.<svg role=\"img\" aria-label=\"פורשים את הטבעת. שני הקצוות הם אותו מקור. המרחק מ־A לקצה הימני הוא 175 מטר\" viewBox=\"0 0 300 104\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 48H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M61 68V77H285V68\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"61\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"138\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"189\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"234\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"61\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"138\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"189\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"234\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"285\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"38\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">36</text><text x=\"99\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"164\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"211\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">35</text><text x=\"259\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"172\" y=\"98\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">175 m</text></svg>"),
    step("כופלים כל עומס במרחק שלו",
      "מחברים את המכפלות ומחלקים באורך הטבעת. יחידת המטר מצטמצמת.",
      r`22\cdot175+30\cdot115=7300`,
      r`35\cdot75+36\cdot40=4065`,
      r`P_{GA}=11365/211\approx53.863\,kW`));

  add(4, [
    r`Q_{GA}=\frac{\sum Q_i\textcolor{#1d4e89}{d_i}}{L}`,
    r`211Q_{GA}=29.333\cdot\textcolor{#1d4e89}{175}+0\cdot\textcolor{#1d4e89}{115}`,
    r`\quad-26.25\cdot\textcolor{#1d4e89}{75}+48\cdot\textcolor{#1d4e89}{40}`,
    r`Q_{GA}\approx5084.58/211=24.098\,kvar`
  ], book + "8 · הספק היגבי מהקצה השמאלי",
    step("למה אותם מרחקים?",
      "החלוקה לשני המסלולים נקבעת לפי האורכים בקו אחיד. גם לכל רכיב היגבי נותנים את אותו משקל עם הסימן שלו.",
      r`Q_{GA}=\sum_i Q_i d_i/L`),
    step("מציבים לפי הסדר",
      "ב־B התרומה אפס. ב־C היא שלילית. שומרים את השבר של A עד סוף החישוב.",
      r`(88/3)\cdot175-26.25\cdot75`,
      r`{}+48\cdot40\approx5084.58`,
      r`Q_{GA}\approx24.09755\,kvar`));

  add(4, [
    r`P_{AB}=53.86256-22=31.86256`,
    r`Q_{AB}=24.09755-29.33333`,
    r`=-5.23578`
  ], "איור 4 · מאזן בנקודה A",
    step("מה נשאר אחרי הצרכן?",
      "מההספק שמגיע מ־G מחסרים את מה שנצרך ב־A. עושים זאת בנפרד לכל רכיב.",
      r`P_{AB}=P_{GA}-22`,
      r`Q_{AB}=Q_{GA}-88/3`),
    step("מה אומר המינוס?",
      "ל־A מגיע מימין חלק מההספק ההיגבי. משאירים את הסימן השלילי כי כיוון החישוב שנבחר הוא ימינה.",
      r`Q_{AB}\approx-5.23578\,kvar`));

  add(4, [
    r`P_{BC}=31.86256-30=1.86256`,
    r`Q_{BC}=Q_{AB}-0=-5.23578`
  ], "איור 4 · מאזן בנקודה B",
    step("מה נגרע?",
      "הצרכן ב־B לוקח 30 קילוואט. מחסרים אותם מההספק שעבר בקטע הקודם.",
      r`P_{BC}=31.86256-30`),
    step("מה ממשיך ללא שינוי?",
      "מקדם ההספק ב־B הוא אחת. אין צריכה היגבית ולכן הערך השלילי ממשיך לקטע הבא.",
      r`Q_{BC}=Q_{AB}-0`));

  add(4, [
    r`Q_{CD}=-5.23578-(-26.25)`,
    r`=21.01422`
  ], "איור 4 · מאזן בנקודה C",
    step("למה שני מינוסים?",
      "הראשון שייך לפעולת החיסור בצומת. השני שייך לערך השלילי של הצרכן הקיבולי.",
      r`Q_{CD}=Q_{BC}-Q_C`),
    step("פותחים סוגריים",
      "חיסור מספר שלילי שקול לחיבור גודלו. הסימן החדש מראה שכיוון ההספק ההיגבי השתנה.",
      r`Q_{CD}=-5.23578+26.25`,
      r`Q_{CD}=21.01422\,kvar`));

  add(4, [
    r`M_P=\sum_i P_i l_i,\quad M_Q=\sum_i Q_i l_i`
  ], book + "7 · סכומי מכפלות לקטעי קו",
    step("למה כופלים באורך?",
      "ההתנגדות וההיגב גדלים עם אורך הקטע. לכן תרומת הקטע למפל תלויה גם בהספק שעובר בו וגם באורכו."),
    step("מה מחברים?",
      "לכל קטע לוקחים את ההספק הזורם בו עם הסימן. האותיות כאן הן שמות קצרים לשני סכומים בנוסחאון.",
      r`M_P=\sum P_i l_i`,
      r`M_Q=\sum Q_i l_i`));

  add(4, [
    r`M_P\approx1000(53.86256\cdot36`,
    r`+31.86256\cdot60+1.86256\cdot40)`,
    r`\approx3925308\,W\,m`
  ], book + "7 · הסכום הפעיל עד C",
    step("אילו קטעים עוברים?",
      "בדרך משמאל עוברים בקטעים שאורכיהם 36, 60 ו־40 מטר. בכל צומת ההספק הפעיל שנותר קטן.<svg role=\"img\" aria-label=\"פורשים את הטבעת. שני הקצוות הם אותו מקור. המרחק מ־A לקצה הימני הוא 175 מטר\" viewBox=\"0 0 300 104\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 48H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M61 68V77H285V68\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"61\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"138\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"189\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"234\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"61\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"138\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"189\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"234\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"285\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"38\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">36</text><text x=\"99\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"164\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"211\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">35</text><text x=\"259\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"172\" y=\"98\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">175 m</text></svg>",
      r`53.86256\cdot36+31.86256\cdot60`,
      r`{}+1.86256\cdot40\approx3925.31`),
    step("מאיפה האלף?",
      "הערכים היו בקילוואט. עוברים לוואט לפני הצבה במפל מתח, ושומרים ספרות ביניים.",
      r`M_P\approx3925308\,W\,m`));

  add(4, [
    r`M_Q\approx1000(24.09755\cdot36`,
    r`-5.23578\cdot60-5.23578\cdot40)`,
    r`\approx343934\,var\,m`
  ], book + "7 · הסכום ההיגבי עד C",
    step("שומרים על הכיוון",
      "אחרי A הזרימה ההיגבית הפוכה. ב־B אין שינוי ולכן אפשר לאחד את שני האורכים האחרונים.",
      r`24.09755\cdot36`,
      r`{}-5.23578(60+40)\approx343.93`),
    step("מתאימים יחידות",
      "מכפילים באלף למעבר מקילו־ואר לוואר. אף ששני קטעים תורמים בסימן שלילי, הסכום חיובי.",
      r`M_Q\approx343934\,var\,m`));

  add(4, [
    r`x_0=0.1/1000=0.0001\,\Omega/m`
  ], "נתוני שאלה 4 · המרת יחידות",
    step("באיזו יחידה האורכים?",
      "כל האורכים במטרים. הנתון מתאים לאלף מטרים.",
      r`1\,km=1000\,m`),
    step("מחלקים באלף",
      "כך אפשר לכפול כל אורך במטרים ולקבל היגב באוהם.",
      r`x_0=0.1/1000=0.0001\,\Omega/m`));

  add(4, [
    r`\Delta U=\frac{\rho M_P}{A U}+\frac{x_0 M_Q}{U}`
  ], book + "6–7 · פיתוח מפל המתח",
    step("מתחילים בקטע אחד",
      "מכפילים ומחלקים את נוסחת המפל התלת־מופעי במתח השלוב. המכפלות עם קוסינוס וסינוס הן ההספק הפעיל וההיגבי.",
      r`\Delta U_i\approx(R_iP_i+X_iQ_i)/U`),
    step("מציבים עכבה לפי אורך",
      "מוציאים את הגדלים הקבועים מחוץ לסכום. נשארות מכפלות הספק באורך.",
      r`R_i=\rho l_i/A,\quad X_i=x_0 l_i`,
      r`\Delta U\approx\frac{\rho M_P}{AU}+\frac{x_0M_Q}{U}`));

  add(4, [
    r`\Delta U_{max}=0.03\cdot400=12\,V`,
    r`\Delta U_X=\frac{0.0001\cdot343934}{400}=0.086\,V`,
    r`\Delta U_{R,max}=12-0.086=11.914\,V`
  ], book + "7 · הפרדת רכיבי מפל המתח",
    step("מה הגבול הכולל?",
      "השאלה מתירה שלושה אחוזים מ־400 וולט. את חלק ההיגב כבר אפשר לחשב כי ההיגב למטר נתון.",
      r`0.03\cdot400=12\,V`,
      r`\Delta U_X=0.0001M_Q/400`),
    step("כמה נשאר להתנגדות?",
      "מחסרים את הרכיב ההיגבי עם הסימן שלו. עד C הוא חיובי ולכן מקטין את המפל שנותר.",
      r`12-0.086=11.914\,V`));

  add(4, [
    r`A_{min,C}=\frac{\textcolor{#1d4e89}{\rho} M_P}{U\textcolor{#087066}{\Delta U_{R,max}}}`,
    r`=\frac{\textcolor{#1d4e89}{(1/58)}\cdot3925308}{400\cdot\textcolor{#087066}{11.914}}`,
    r`=14.2013\,mm^2`
  ], book + "7 · בידוד החתך הדרוש עד C",
    step("מציבים את המפל המותר על ההתנגדות",
      "בחתך המזערי מנצלים את מלוא המפל. כופלים בשטח ומחלקים במפל ובמתח.",
      r`\Delta U_R=\frac{\rho M_P}{AU}`,
      r`A=\frac{\rho M_P}{U\Delta U_R}`),
    step("איזו נחושת מציבים?",
      "בשאלה נתונה במפורש התנגדות סגולית של אחת חלקי 58. מציבים את הסכום בוואט־מטר ואת המפל ללא עיגול ביניים.",
      r`A_{min,C}\approx14.2013\,mm^2`));

  add(4, [
    r`A_{min}=\frac{\rho M_P}{12U-x_0M_Q}`
  ], book + "7 · אותה בדיקה בכל נקודה",
    step("כופלים את משוואת המפל במתח",
      "בגבול מציבים 12 וולט. מחסרים את תרומת ההיגב משני האגפים.",
      r`12U=\rho M_P/A+x_0M_Q`),
    step("מבודדים את החתך",
      "מחלקים בהפרש שנותר, שהוא חיובי בנקודות השאלה. החתך האחיד חייב להספיק לדרישה הגדולה ביותר.",
      r`A_{min}=\frac{\rho M_P}{12U-x_0M_Q}`));

  add(4, [
    r`M_{P,D}=69137.44\cdot40`,
    r`M_{Q,D}=26985.78\cdot40`
  ], "איור 4 · הזנה ישירה מימין אל D",
    step("כמה מגיע מימין?",
      "מסך העומסים מחסרים את ההזנה משמאל. מתקבלים הספקים בכיוון מ־G אל D בקילוואט ובקילו־ואר.",
      r`123-53.86256=69.13744`,
      r`51.08333-24.09755=26.98578`),
    step("למה כופלים ב־40?",
      "יש רק קטע אחד עד D מימין. ממירים את ההספקים ליחידות בסיס וכופלים באורכו.<svg role=\"img\" aria-label=\"פורשים את הטבעת. שני הקצוות הם אותו מקור. המרחק מ־A לקצה הימני הוא 175 מטר\" viewBox=\"0 0 300 104\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 48H285\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M61 68V77H285V68\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"61\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"138\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"189\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"234\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><circle cx=\"285\" cy=\"48\" r=\"4\" fill=\"#19334f\"/><text x=\"15\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"61\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"138\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"189\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">C</text><text x=\"234\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text><text x=\"285\" y=\"28\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">G</text><text x=\"38\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">36</text><text x=\"99\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">60</text><text x=\"164\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"211\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">35</text><text x=\"259\" y=\"64\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">40</text><text x=\"172\" y=\"98\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">175 m</text></svg>",
      r`M_{P,D}=1000P_{GD}\cdot40`,
      r`M_{Q,D}=1000Q_{GD}\cdot40`));

  add(4, [
    r`A_{min,D}\approx10.16\,mm^2`,
    r`A_{min,D}=\frac{\rho M_{P,D}}{12U-x_0 M_{Q,D}}`
  ], book + "7 · בדיקת החתך בכיוון D",
    step("מציבים את הסכומים של D בלבד",
      "משתמשים באותו גבול של 12 וולט. שני הסכומים בכיוון מהמקור חיוביים.",
      r`M_{P,D}\approx2765498\,W\,m`,
      r`M_{Q,D}\approx1079431\,var\,m`),
    step("משווים בין הנקודות",
      "מחלקים את הסכום הפעיל ב־58 ובמכנה שנותר מהמפל. הדרישה כאן קטנה מהדרישה ב־C.",
      r`A_D\approx\frac{2765498/58}{4800-107.94}`,
      r`A_D\approx10.16\,mm^2`));

  add(4, [
    r`\Delta U_{10}=\frac{3925308}{58\cdot10\cdot400}+0.086`,
    r`=17.01\,V>12\,V`
  ], book + "7 · בדיקת 10 ממ״ר",
    step("למה לבדוק את החתך הקטן?",
      "הוא סמוך לסף המחושב ברשימת החתכים. מציבים אותו במכנה של הרכיב ההתנגדותי.",
      r` \Delta U_R=\frac{3925308}{58\cdot10\cdot400}`),
    step("מחברים את ההיגב",
      "מתקבל מפל גדול מהמותר. צריך לעלות לחתך הבא.",
      r`\Delta U_R+0.086\approx17.01\,V`));

  add(4, [
    r`\Delta U_{16}=\frac{3925308}{58\cdot16\cdot400}+0.086`,
    r`=10.66\,V<12\,V`
  ], book + "7 · בדיקת 16 ממ״ר",
    step("מה משתנה?",
      "החתך גדל ולכן ההתנגדות קטנה. לפי הנתון בשאלה ההיגב למטר נשאר קבוע.",
      r` \Delta U_R=\frac{3925308}{58\cdot16\cdot400}`),
    step("מחברים את ההיגב",
      "המפל הכולל קטן מ־12 וולט בנקודה המגבילה. זה החתך המסחרי הראשון שעומד בדרישת המפל.",
      r`\Delta U_C\approx10.6606\,V`));

  add(4, [
    r`U_C=U_G-\Delta U_C`,
    r`=400-10.66=389.34\,V`,
    r`\Delta U_C\%=100\cdot10.66/400`,
    r`\approx2.67\%<3\%`
  ], book + "6–7 · המתח הסופי",
    step("למה מחסרים?",
      "המפל מוגדר כמתח המקור פחות המתח בנקודת היעד. מציבים את המפל של החתך המסחרי.",
      r`U_C=400-10.6606\approx389.34\,V`),
    step("בודקים את דרישת השאלה",
      "מחלקים את המפל במתח הנקוב ומכפילים במאה. התוצאה נמוכה משלושה אחוזים.",
      r`100\cdot10.6606/400\approx2.67`));

  add(4, [
    r`M_P/1000=69.13744\cdot40`,
    r`+33.13744\cdot35\approx3925.31`
  ], "איור 4 · בדיקה מימין דרך D",
    step("כמה ממשיך אל C?",
      "מתוך ההזנה מימין מחסרים את 36 הקילוואט שנצרכים ב־D.",
      r`P_{DC}=69.13744-36`),
    step("בודקים את שני האורכים",
      "כופלים את ההזנה ב־40 ואת היתרה ב־35. מתקבל אותו סכום בקילוואט־מטר כמו משמאל.",
      r`M_P/1000\approx3925.31`));

  add(4, [
    r`M_Q/1000=26.98578\cdot40`,
    r`-21.01422\cdot35\approx343.93`
  ], "איור 4 · בדיקת הסימן מימין",
    step("למה מופיע מינוס?",
      "העומס ב־D צורך 48 קילו־ואר. בכיוון מ־D אל C נשאר ערך שלילי כי חלק מההזנה מגיע מ־C.",
      r`Q_{DC}=Q_{GD}-48`),
    step("בודקים סגירה",
      "כופלים את שני הערכים החתומים באורכים ומחברים. מתקבל אותו סכום כמו משמאל ולכן גם אותו מתח.",
      r`M_Q/1000\approx343.93`));

  add(5, [
    r`U_{ph}=\frac{6900}{\sqrt3}=3983.72\,V`
  ], book + "5, 22 · תקלה בין מופע לאדמה",
    step("איזה צד של השנאי?",
      "התקלה בצד המנועים. המתח הנקוב שם הוא 6.9 קילו־וולט בין קווים.<svg role=\"img\" aria-label=\"המרחק מהמרכז למופע מייצג מתח מופע. אחרי מגע של מופע 1 באדמה מודדים ממנו למופע 2\" viewBox=\"0 0 300 172\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M150 97L150 17M150 97L81 137M150 97L219 137\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 17L81 137\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"97\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"17\" r=\"4\" fill=\"#19334f\"/><circle cx=\"81\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><circle cx=\"219\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><text x=\"169\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L1</text><text x=\"69\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L2</text><text x=\"232\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L3</text><text x=\"171\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N</text><text x=\"184\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Uph</text><text x=\"82\" y=\"73\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">UL</text></svg>"),
    step("מה מזין את הלולאה?",
      "במודל השאלה משתמשים במתח של ליפוף מופע אחד. ממירים לוולטים ומחלקים בשורש שלוש.",
      r`U_{ph}=6900/\sqrt3\approx3983.72\,V`));

  add(5, [
    r`Z_{min}=\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{I_{lim}}}=\frac{\textcolor{#1d4e89}{3983.72}}{\textcolor{#087066}{15}}`,
    r`=265.5811\,\Omega`
  ], book + "22 · הגבלת זרם בחוק אוהם",
    step("מה התנאי?",
      "רוצים לכל היותר 15 אמפר. כשהמתח קבוע זרם קטן יותר דורש עכבה גדולה יותר.",
      r`I_f=U_{ph}/Z\le15`),
    step("מבודדים את העכבה הכוללת",
      "כופלים בגודל העכבה ומחלקים ב־15. התוצאה כוללת גם את השנאי.",
      r`Z\ge3983.72/15\approx265.5811\,\Omega`));

  add(5, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`Z_{TR}=\frac{8.8\cdot6900^2}{100\cdot6\,000\,000}`
  ], book + "12 · גודל העכבה של השנאי",
    step("מה מסמנים הגדלים?",
      "בניסוי קצר בודקים איזה אחוז מהמתח הנקוב דרוש כדי להעביר זרם נקוב. מכניסים את המספר שבאחוזים למונה. המכנה כבר כולל חלוקה במאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("למה משתמשים במתח השלוב?",
      "זאת שורת השנאי בעמ׳ 12. התקלה בצד המנועים, לכן משתמשים במתח השלוב הנקוב בצד הזה. ההספק הוא של כל השנאי.",
      r`U_n=6.9\cdot10^3\,\mathrm V`,
      r`S_n=6\cdot10^6\,\mathrm{VA}`,
      r`Z_{TR}=\frac{8.8\cdot6900^2}{100\cdot6\,000\,000}`,
      r`=0.69828\,\Omega`));

  add(5, [
    r`=0.69828\,\Omega`
  ], book + "12 · בדיקת התוצאה בעזרת ניסוי קצר",
    step("מה התקבל מהנתונים?",
      "האחוז הוא יחס בין שני מתחים, ולכן אין לו יחידות. וולט בריבוע חלקי וולט־אמפר נותן אוהם.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
      r`Z_{TR}=\frac{8.8\cdot6900^2}{100\cdot6\,000\,000}`,
      r`=0.69828\,\Omega`),
    step("איך בודקים בחוק אוהם?",
      "מחלקים את מתח הניסוי למופע בזרם הנקוב. שני גורמי שורש שלוש מצטמצמים, והביטוי חוזר לנוסחה שהצבנו בה.",
      r`I_n=\frac{6\,000\,000}{\sqrt3\cdot6900}`,
      r`\frac{0.088\cdot6900/\sqrt3}{I_n}=0.69828\,\Omega`));

  add(5, [
    r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
    r`\begin{gathered}X_{TR}=\sqrt{0.69828^2-0^2}\\=0.69828\,\Omega\end{gathered}`
  ], book + "12 · היגב השנאי בלולאת התקלה",
    step("מה נותר אם מזניחים התנגדות?",
      "גודל העכבה הוא היתר במשולש העכבות. כאשר ההתנגדות זניחה, אורך הניצב ההיגבי שווה בקירוב לגודל העכבה.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
      r`R_{TR}\approx0\ \Rightarrow\ X_{TR}\approx Z_{TR}`),
    step("איזה איבר מציבים בעמ׳ 22?",
      "לפי ההזנחות של סעיף ב׳ זהו ההיגב היחיד שנותר במסלול הקצר. גודל ההתנגדות של נגד ההארקה עדיין אינו ידוע.",
      r`\begin{gathered}X_{TR}=\sqrt{0.69828^2-0^2}\\=0.69828\,\Omega\end{gathered}`,
      r`X=X_{TR}=0.69828\,\Omega`));

  add(5, [
    r`Z^2=R^2+X_T^2`
  ], book + "22 · משולש העכבות",
    step("מה בטור?",
      "במודל הנתון יש נגד בנקודת הכוכב והיגב של השנאי. העכבה המרוכבת היא סכומם.",
      r`\underline Z=R+jX_T`),
    step("למה ריבועים?",
      "הרכיב הממשי והמדומה ניצבים. גודל העכבה הוא היתר במשולש ישר זווית.",
      r`Z^2=R^2+X_T^2`));

  add(5, [
    r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`,
    r`\begin{gathered}R_{min}=\sqrt{\left(\frac{6900}{15\sqrt3}\right)^2-0.69828^2}\\\approx\sqrt{265.5811^2-0.69828^2}\end{gathered}`,
    r`=265.5802\,\Omega`
  ], book + "22 · ההתנגדות המזערית",
    step("מבודדים את הנגד",
      "מתח המופע חלקי זרם הגבול הוא גודל העכבה הנדרש. מציבים את כל המנה בריבוע ואת ההיגב מהשנאי בלבד.",
      r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`,
      r`Z_{min}=\frac{U_{ph}}{I_k}`,
      r`R^2=Z_{min}^2-X_T^2`),
    step("למה התוצאה קרובה לעכבה כולה?",
      "ההיגב קטן מאוהם אחד מול מאות אוהם. לכן הנגד מספק כמעט את כל ההגבלה.",
      r`R_{min}=\sqrt{265.5811^2-0.6983^2}`,
      r`R_{min}\approx265.5802\,\Omega`));

  add(5, [
    r`\begin{gathered}R=266\,\Omega\\I_f=\frac{3983.72}{\sqrt{266^2+0.69828^2}}\end{gathered}`,
    r`\approx14.9763\,A`
  ], "חוק אוהם · בדיקת העיגול",
    step("למה מעגלים למעלה?",
      "התקבלה התנגדות מזערית. בבחירה באוהמים שלמים לוקחים 266 ומחשבים שוב את גודל העכבה.",
      r`Z=\sqrt{266^2+0.6983^2}`),
    step("בודקים את הדרישה המקורית",
      "מחלקים את מתח המופע בעכבה המעודכנת. הזרם קטן מעט מהגבול.",
      r`I_f=3983.72/Z\approx14.9763\,A`));

  add(5, [
    r`P_R=I_f^2 R`
  ], book + "6 · הספק פעיל בנגד",
    step("מה המתח על הנגד?",
      "אותו זרם תקלה עובר בנגד. לפי חוק אוהם המתח עליו שווה לזרם כפול ההתנגדות.",
      r`U_R=I_fR`),
    step("מציבים בהספק",
      "בנגד המתח והזרם באותה זווית. כופלים מתח בזרם אפקטיבי ומקבלים זרם בריבוע.",
      r`P_R=U_R I_f=I_f^2R`));

  add(5, [
    r`=15^2\cdot265.5802`,
    r`=59755.55\,W\approx59.76\,kW`
  ], "שאלה 5 סעיף ג׳ · הספק בזמן התקלה",
    step("באיזה זרם משתמשים?",
      "בהתנגדות הגבול מתקבלים 15 אמפר. הזרם הנקוב של השנאי שימש רק למציאת ההיגב.",
      r`P_R=225\cdot265.5802\,W`),
    step("ממירים לקילוואט",
      "מחלקים באלף. אם מציבים נגד של 266 אוהם צריך לעדכן גם את הזרם, ואז מתקבלים כ־59.66 קילוואט.",
      r`P_R\approx59.76\,kW`));

  add(5, [
    r`U_R=15\cdot265.58\approx3984\,V`
  ], "שאלה 5 סעיף ד׳ · הסטת נקודת הכוכב",
    step("איפה מחובר הנגד?",
      "בין נקודת הכוכב לאדמה. המתח עליו הוא גם גודל המתח בין שתי הנקודות הללו.",
      r`U_R=I_f R`),
    step("כמה זזה נקודת האפס?",
      "בגבול הזרם מתקבל כמעט מתח מופע שלם. המפל על היגב השנאי קטן ביחס אליו.",
      r`U_R\approx3984\,V`,
      r`I_fX_T\approx10.47\,V`));

  add(5, [
    r`U_{healthy}\approx\sqrt3\cdot3984\approx6900\,V`
  ], book + "5, 22 · מתח המופעים הבריאים",
    step("מאיפה מודדים עכשיו?",
      "במגע מלא מופע 1 קרוב לפוטנציאל האדמה. לכן מודדים בקירוב מהקצה שלו לקצה של מופע בריא.<svg role=\"img\" aria-label=\"המרחק מהמרכז למופע מייצג מתח מופע. אחרי מגע של מופע 1 באדמה מודדים ממנו למופע 2\" viewBox=\"0 0 300 172\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M150 97L150 17M150 97L81 137M150 97L219 137\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 17L81 137\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"97\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"17\" r=\"4\" fill=\"#19334f\"/><circle cx=\"81\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><circle cx=\"219\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><text x=\"169\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L1</text><text x=\"69\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L2</text><text x=\"232\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L3</text><text x=\"171\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N</text><text x=\"184\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Uph</text><text x=\"82\" y=\"73\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">UL</text></svg>"),
    step("למה שורש שלוש?",
      "בין שני קצות המופעים מתקבל הפרש של שני מתחים בזווית 120 מעלות. גודלו הוא המתח השלוב.",
      r`\lvert V_2-V_1\rvert=\sqrt3 U_{ph}`,
      r`U_{healthy}\approx6.9\,kV`));

  add(6, [
    r`C_{air}=45\cdot8\cdot10^{-9}\,F=0.36\,\mu F`
  ], book + "22 · קיבול הרשת העילית",
    step("מה הנתון לקילומטר?",
      "לכל מופע נתונים שמונה ננו־פאראד לכל קילומטר. כופלים באורך המצטבר.",
      r`45\cdot8=360\,nF`),
    step("עוברים למיקרו־פאראד",
      "אלף ננו־פאראד הם מיקרו־פאראד אחד.",
      r`360\,nF=0.36\,\mu F`));

  add(6, [
    r`C_{cable}=30\cdot0.17\cdot10^{-6}\,F`,
    r`=5.10\,\mu F`
  ], book + "22 · קיבול הכבלים",
    step("קוראים את החזקה",
      "עשר בחזקת מינוס שש פאראד הוא מיקרו־פאראד. לכן הנתון הוא 0.17 מיקרו־פאראד לקילומטר למופע."),
    step("כופלים באורך התת־קרקעי",
      "כל 30 הקילומטרים תורמים לקיבול של אותו מופע.",
      r`C_{cable}=30\cdot0.17=5.10\,\mu F`));

  add(6, [
    r`C=\textcolor{#1d4e89}{0.36}+\textcolor{#087066}{5.10}=5.46\,\mu F`
  ], book + "22 · קיבול שקול למופע",
    step("למה מחברים?",
      "בקירוב מתח אחיד כל הקיבולים של אותו מופע מחוברים בינו לבין האדמה. קבלים במקביל מסתכמים.",
      r`C=C_{air}+C_{cable}`),
    step("למה אין כפל בשלוש?",
      "בסעיף א׳ בודקים רכיב זרם במוליך אחד. שני הנתונים כבר מתייחסים למופע אחד.",
      r`C=5.46\cdot10^{-6}\,F`));

  add(6, [
    r`U_{ph}=33000/\sqrt3=19052.56\,V`
  ], book + "5, 22 · מתח הקיבול במצב תקין",
    step("היכן נמצא הקיבול?",
      "בין מופע לאדמה. במצב מאוזן ותקין נקודת הכוכב קרובה לפוטנציאל האדמה.",
      r`U_C=U_L/\sqrt3`),
    step("ממירים לוולטים",
      "המתח השלוב הוא 33 אלף וולט. המתח על קיבול מופע יחיד קטן יותר.",
      r`U_C\approx19052.56\,V`));

  add(6, [
    r`X_C=\frac{1}{2\pi f C}`,
    r`=\frac{1}{2\pi\cdot50\cdot5.46\cdot10^{-6}}`,
    r`=582.99\,\Omega`
  ], book + "22 · היגב קיבולי",
    step("מתחילים בזרם טעינה",
      "בנוסחאון זרם הטעינה למופע שווה לתדירות הזוויתית כפול הקיבול והמתח. מחלקים מתח בזרם לקבלת גודל ההיגב.",
      r`I_C=2\pi f C U_{ph}`,
      r`X_C=\frac{U_{ph}}{I_C}=\frac1{2\pi f C}`),
    step("מציבים בפאראד",
      "מניחים תדר רשת של 50 הרץ. הקידומת מיקרו מחייבת את החזקה השלילית.",
      r`X_C=\frac1{100\pi\cdot5.46\cdot10^{-6}}`,
      r`X_C\approx582.99\,\Omega`));

  add(6, [
    r`I_C=U_{ph}/X_C\approx32.68\,A`
  ], book + "22 · מה מודד CT1",
    step("איפה נמצא שנאי הזרם?",
      "באיור הוא במופע הראשון לפני הסתעפות הקווים. לכן עוברים בו זרמי הטעינה של כל הקווים באותו מופע.",
      r`I_C=U_{ph}/X_C`),
    step("באיזה צד מתקבלת התוצאה?",
      "זה הרכיב הקיבולי בצד הראשוני. כדי לתרגם לזרם משני צריך יחס השנאה שלא ניתן.",
      r`I_C\approx19052.56/582.99`,
      r`I_C\approx32.68\,A`));

  add(6, [
    r`I_h=\sqrt3 I_C=\sqrt3\cdot32.681=56.61\,A`
  ], book + "22 · זרם בכל מופע בריא בזמן תקלה",
    step("מה משתנה במגע לאדמה?",
      "המתח על קיבול המופע התקול כמעט מתאפס. כל מופע בריא רואה ביחס לאדמה בקירוב מתח שלוב.<svg role=\"img\" aria-label=\"המרחק מהמרכז למופע מייצג מתח מופע. אחרי מגע של מופע 1 באדמה מודדים ממנו למופע 2\" viewBox=\"0 0 300 172\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M150 97L150 17M150 97L81 137M150 97L219 137\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 17L81 137\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"97\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"17\" r=\"4\" fill=\"#19334f\"/><circle cx=\"81\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><circle cx=\"219\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><text x=\"169\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L1</text><text x=\"69\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L2</text><text x=\"232\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L3</text><text x=\"171\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N</text><text x=\"184\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Uph</text><text x=\"82\" y=\"73\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">UL</text></svg>",
      r`U_h\approx\sqrt3 U_{ph}`),
    step("למה גם הזרם גדל?",
      "ההיגב נשאר קבוע. לפי חוק אוהם הגדלת המתח מגדילה באותו יחס את זרם הטעינה.",
      r`I_h=U_h/X_C\approx\sqrt3 I_C`,
      r`I_h\approx56.61\,A`));

  add(6, [
    r`I_{\parallel}=I_h\cos(60^\circ/2)`,
    r`\approx49.02\,A`,
    r`I_{C,f}=2I_h\cos30^\circ`
  ], book + "22 · חיבור שני זרמי הטעינה",
    step("למה דווקא 30 מעלות?",
      "שני המתחים נמדדים מאותו קודקוד במשולש המתחים ולכן הזווית ביניהם היא 60 מעלות. שני זרמי הקבלים מקדימים באותה זווית, כך שהמרווח נשמר.<svg role=\"img\" aria-label=\"שני זרמים בנטייה של שלושים מעלות מכל צד. ההיטלים האנכיים מבטלים זה את זה\" viewBox=\"0 0 300 174\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M37 87L153 20L141 21M153 20L147 32M37 87L153 154L141 153M153 154L147 142\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M37 87H269L257 80M269 87L257 94\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M153 20V154\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"174\" y=\"23\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Ih</text><text x=\"174\" y=\"157\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Ih</text><text x=\"104\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30°</text><text x=\"104\" y=\"111\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">30°</text><text x=\"224\" y=\"75\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">2 Ih cos 30°</text></svg>"),
    step("מקרינים על חוצה הזווית",
      "ההיטלים לצדדים מתבטלים. לאורך חוצה הזווית כל חץ תורם אותו גודל, ולכן כופלים בשתיים.",
      r`I_{\parallel}=I_h\cos30^\circ\approx49.02\,A`,
      r`I_{C,f}=2I_{\parallel}`));

  add(6, [
    r`=2\sqrt3 I_C\cdot\frac{\sqrt3}{2}=3I_C`,
    r`=3\cdot32.681=98.04\,A`
  ], book + "22 · מדוע מתקבל פי שלושה",
    step("מחליפים שני גורמים",
      "כל זרם בריא גדל פי שורש שלוש. הקוסינוס של 30 מעלות הוא שורש שלוש חלקי שתיים.",
      r`I_{C,f}=2\sqrt3 I_C\frac{\sqrt3}{2}`),
    step("מצמצמים",
      "הגורם שתיים מצטמצם ושורש שלוש כפול עצמו נותן שלוש. מתקבל הרכיב הקיבולי לפני הקיזוז של סליל הכיבוי.",
      r`I_{C,f}=3I_C\approx98.04\,A`));

  add(6, [
    r`U_{ins,f}\approx\sqrt3 U_{ph}`,
    r`=\sqrt3\cdot19.053\approx33\,kV`
  ], book + "5, 22 · מתח על מבדד בריא",
    step("בין מה למה נמצא המבדד?",
      "בין המוליך לעמוד המוארק. בתקלה מלאה העמוד קרוב לפוטנציאל המופע התקול. המבדד הבריא נחשף להפרש בין מופעים.<svg role=\"img\" aria-label=\"המרחק מהמרכז למופע מייצג מתח מופע. אחרי מגע של מופע 1 באדמה מודדים ממנו למופע 2\" viewBox=\"0 0 300 172\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M150 97L150 17M150 97L81 137M150 97L219 137\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M150 17L81 137\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"97\" r=\"4\" fill=\"#19334f\"/><circle cx=\"150\" cy=\"17\" r=\"4\" fill=\"#19334f\"/><circle cx=\"81\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><circle cx=\"219\" cy=\"137\" r=\"4\" fill=\"#19334f\"/><text x=\"169\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L1</text><text x=\"69\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L2</text><text x=\"232\" y=\"159\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L3</text><text x=\"171\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">N</text><text x=\"184\" y=\"61\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Uph</text><text x=\"82\" y=\"73\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">UL</text></svg>"),
    step("מה צריך להביא בחשבון?",
      "המתח הזמני מגיע בקירוב למתח השלוב גם כשסליל הכיבוי מקטין את זרם התקלה. בחירת דגם מחייבת גם נתוני עמידה ומשך.",
      r`U_{ins,f}\approx\sqrt3\cdot19.053\,kV`,
      r`U_{ins,f}\approx33\,kV`));

  add(7, [
    r`U_{ph}=400/\sqrt3=230.94\,V`
  ], book + "5, 11 · מתח ההזנה לקצר",
    step("איזה מתח נתון?",
      "נקודה A נמצאת על פסי 400 וולט. הפתרון מניח קצר תלת־מופעי סימטרי ולכן מחשב מעגל שקול למופע אחד.",
      r`U_{ph}=U_L/\sqrt3`),
    step("מתאימים את העכבות",
      "משתמשים במתח המופע בצד התקלה ומעבירים גם את כל העכבות לאותו צד.",
      r`U_{ph}=400/\sqrt3\approx230.94\,V`));

  add(7, [
    r`I_n=S_n/(\sqrt3 U_L)`,
    r`I_{n,a}=\frac{30\cdot10^6}{\sqrt3\cdot400}=43301.27\,A`,
    r`I_{n,b}=\frac{630000}{\sqrt3\cdot400}=909.33\,A`
  ], book + "6, 12 · זרם נקוב בבסיס משותף",
    step("מתחילים בהספק הנקוב",
      "מבודדים את זרם הקו בקשר התלת־מופעי. המתח במכנה הוא המתח השלוב.",
      r`S_n=\sqrt3 U_L I_n`,
      r`I_n=S_n/(\sqrt3 U_L)`),
    step("למה 400 וולט גם בשנאי הגדול?",
      "מייחסים את המערכת לצד התקלה. לשנאי הגדול מתקבל זרם שקול לצורך החישוב. לשנאי הקטן זה גם הזרם הנקוב בצד הנמוך.",
      r`I_{n,a}=\frac{30\cdot10^6}{400\sqrt3}`,
      r`I_{n,b}=\frac{630000}{400\sqrt3}`));

  add(7, [
    r`U_{R,b}=0.015\cdot230.94\approx3.464\,V`,
    r`U_{X,b}=0.04\cdot230.94\approx9.238\,V`
  ], book + "12 · משמעות אחוזי מתח הקצר",
    step("מה מציין כל אחוז?",
      "באיור יש ערך נפרד למפל על ההתנגדות ולמפל על ההיגב בזרם נקוב. מחלקים כל אחוז במאה.",
      r`1.5/100=0.015,\quad4/100=0.04`),
    step("מוצאים את המתחים בוולטים",
      "כופלים במתח המופע של אותו צד. אלה שני רכיבים ניצבים של מתח הניסוי.",
      r`U_{R,b}=0.015U_{ph}\approx3.464\,V`,
      r`U_{X,b}=0.04U_{ph}\approx9.238\,V`));

  add(7, [
    r`R_b=U_{R,b}/I_{n,b}`,
    r`X_b=U_{X,b}/I_{n,b}`
  ], book + "12 · חוק אוהם לכל רכיב",
    step("איזה זרם עובר בשני הרכיבים?",
      "בניסוי הקצר זורם הזרם הנקוב. במעגל השקול ההתנגדות וההיגב בטור ולכן הזרם משותף.",
      r`U_{R,b}=I_{n,b}R_b`,
      r`U_{X,b}=I_{n,b}X_b`),
    step("מחלקים בזרם שמצאנו",
      "המתחים בוולטים והזרם באמפר. התוצאה הראשונה מתקבלת באוהם.",
      r`R_b\approx3.464/909.33`,
      r`X_b\approx9.238/909.33`));

  add(7, [
    r`R_a=\frac{\textcolor{#1d4e89}{0.02}\cdot230.94}{43301.27}\cdot1000=0.1067`,
    r`X_a=\frac{\textcolor{#087066}{0.14}\cdot230.94}{43301.27}\cdot1000=0.7467`
  ], book + "12 · עכבת השנאי המשותף",
    step("מוצאים את רכיבי המתח",
      "בשנאי הגדול נתונים 2% להתנגדות ו־14% להיגב. כופלים במתח המופע המיוחס לצד התקלה.",
      r`U_{R,a}\approx4.619\,V`,
      r`U_{X,a}\approx32.332\,V`),
    step("מחלקים בזרם השקול",
      "לפי חוק אוהם מחלקים כל רכיב ב־43301.27 אמפר. כופלים באלף למעבר מאוהם למיליאוהם.",
      r`R_a\approx0.1067\,m\Omega`,
      r`X_a\approx0.7467\,m\Omega`));

  add(7, [
    r`R_b=\frac{\textcolor{#1d4e89}{0.015}\cdot230.94}{909.33}\cdot1000=3.8095`,
    r`X_b=\frac{\textcolor{#087066}{0.04}\cdot230.94}{909.33}\cdot1000=10.1587`
  ], book + "12 · עכבת השנאי הקטן",
    step("מציבים בחוק אוהם",
      "מחלקים את מתח ההתנגדות ואת מתח ההיגב בזרם של השנאי הקטן. הנתון של 4% מתאר כבר את הרכיב ההיגבי.",
      r`R_b\approx3.4641/909.33`,
      r`X_b\approx9.2376/909.33`),
    step("למה כופלים באלף?",
      "אוהם אחד שווה לאלף מיליאוהם. עוברים לאותה יחידה שבה נשתמש גם לקו.",
      r`R_b\approx3.8095\,m\Omega`,
      r`X_b\approx10.1587\,m\Omega`));

  add(7, [
    r`Z_L=20(0.2+j0.4)=4+j8\,\Omega`
  ], "איור 7 · עכבת קו במתח 22 ק״ו",
    step("מה נתון לקילומטר?",
      "בכל קילומטר יש התנגדות של 0.2 והיגב של 0.4 אוהם. ההיגב מסומן ברכיב המדומה.",
      r`z_0=0.2+j0.4`),
    step("למה רק 20 קילומטר?",
      "כשהמקשר פתוח רק המסלול התחתון מזין את A. כופלים את שני הרכיבים באורך קו אחד.",
      r`Z_L=20z_0=4+j8\,\Omega`));

  add(7, [
    r`Z_L^\prime=(4+j8)\left(\frac{0.4}{22}\right)^2\,\Omega`,
    r`=(1.3223+j2.6446)\,m\Omega`
  ], book + "13 · שיקוף עכבה",
    step("למה יחס המתחים בריבוע?",
      "בהעברה לצד הנמוך המתח מוכפל ביחס המתחים והזרם מחולק בו. בחוק אוהם שני הגורמים מצטברים לריבוע.",
      r`a=0.4/22`,
      r`Z'_L=\frac{aU}{I/a}=a^2Z_L`),
    step("מעבירים את שני הרכיבים",
      "משתמשים באותה יחידת מתח במונה ובמכנה. בסוף כופלים באלף לקבלת מיליאוהם.",
      r`R'_L\approx1.3223\,m\Omega`,
      r`X'_L\approx2.6446\,m\Omega`));

  add(7, [
    r`R_k=0.1067+1.3223+3.8095`,
    r`=5.2385\,m\Omega`,
    r`X_k=0.7467+2.6446+10.1587`,
    r`=13.5500\,m\Omega`
  ], book + "11–13 · חיבור בטור כשהמקשר פתוח",
    step("מי מזין את התקלה?",
      "הזרם עובר בשנאי הגדול, בקו התחתון ובשנאי הקטן התחתון. אותו זרם עובר בכולם ולכן העכבות מסתכמות.",
      r`Z_k=Z_a+Z'_L+Z_b`),
    step("מחברים רכיבים מאותו סוג",
      "מחברים את שלוש ההתנגדויות בנפרד ואת שלושת ערכי ההיגב בנפרד. כל המספרים כעת במיליאוהם.",
      r`R_k=R_a+R'_L+R_b`,
      r`X_k=X_a+X'_L+X_b`));

  add(7, [
    r`\lvert Z_k\rvert=\sqrt{R_k^2+X_k^2}\approx14.5274\,m\Omega`
  ], book + "11–12 · גודל עכבת הקצר",
    step("למה לא לחבר את הגדלים?",
      "מפל ההתנגדות בכיוון הזרם ומפל ההיגב ניצב לו. גודל העכבה הוא המרחק מראשית הצירים.",
      r`\lvert Z_k\rvert^2=R_k^2+X_k^2`),
    step("מוציאים שורש",
      "אפשר גם להמיר במחשבון את הסכום המרוכב לקוטבי ולקרוא את הגודל.",
      r`\sqrt{5.2385^2+13.5500^2}`,
      r`\approx14.5274\,m\Omega`));

  add(7, [
    r`I_{k,max}=\frac{1.1\cdot U_n}{\sqrt3\cdot\lvert Z_k\rvert}`,
    r`=\frac{1.1\cdot400}{\sqrt3\cdot14.5274}`
  ], book + "11 · זרם קצר אפקטיבי",
    step("חוזרים לחוק אוהם",
      "מחלקים מתח של מופע אחד בגודל העכבה של אותו מופע. העכבה חושבה בצד 400 וולט.",
      r`I_{k,max}=1.1U_{ph}/\lvert Z_k\rvert`),
    step("למה התשובה בקילו־אמפר?",
      "חלוקה במיליאוהם שקולה לחלוקה באלפית אוהם. לכן המספר המתקבל בוולטים חלקי מיליאוהם הוא בקילו־אמפר.",
      r`1.1\cdot230.94/14.5274\approx17.487`));

  add(7, [
    r`I_{k,max}\approx17.487\,kA`
  ], book + "11 · בדיקה במתח מרבי",
    step("איזה מתח בודקים?",
      "לפי שיטת הקורס מציבים 1.1 כשאין הוראה אחרת. העכבה נשארת קבועה.",
      r`U_{max}=1.1U_{ph}`),
    step("מה קורה לזרם?",
      "לפי חוק אוהם גם הזרם האפקטיבי גדל בעשרה אחוזים. זה עדיין ערך אפקטיבי.",
      r`I_{k,max}\approx17.487\,kA`));

  add(7, [
    r`r=R_k/X_k=5.2385/13.5500=0.3866`
  ], book + "13 · כניסה לטבלת מקדם ההלם",
    step("מה מחלקים במה?",
      "בראש הטבלה מופיע יחס ההתנגדות להיגב. משתמשים בסכומים של כל מסלול התקלה.",
      r`r=R_k/X_k`),
    step("בודקים סדר גודל",
      "שני הרכיבים במיליאוהם והיחידות מצטמצמות. ההתנגדות קטנה מההיגב ולכן היחס קטן מאחת.",
      r`r\approx5.2385/13.5500\approx0.3866`));

  add(7, [
    r`K=1.4+\frac{0.3866-0.3}{0.4-0.3}(1.3-1.4)`,
    r`\approx1.3134`
  ], book + "13 · אינטרפולציה בטבלת מקדם ההלם",
    step("בין אילו עמודות נמצאים?",
      "ביחס 0.3 קוראים 1.4 וביחס 0.4 קוראים 1.3. מחשבים איזה חלק מהמרווח עברנו.",
      r`f=\frac{0.3866-0.3}{0.4-0.3}=0.866`),
    step("נעים באותו חלק בין המקדמים",
      "המקדם יורד בעשירית לאורך כל המרווח. מחסרים 86.6 אחוז מהירידה הזאת מהערך הראשון.",
      r`K=1.4-0.866\cdot0.1=1.3134`));

  add(7, [
    r`i_p=\sqrt2\cdot\textcolor{#1d4e89}{K}\cdot\textcolor{#087066}{I_{k,max}}`,
    r`=\sqrt2\cdot\textcolor{#1d4e89}{1.3134}\cdot\textcolor{#087066}{17.48656}`,
    r`\approx32.48\,kA`
  ], book + "13 · זרם פסגה",
    step("מאיפה שורש שתיים?",
      "הזרם שחושב בחוק אוהם הוא אפקטיבי. לשיא של הרכיב הסינוסי כופלים בשורש שתיים.",
      r`i_{sin}=\sqrt2 I_{k,max}`),
    step("מאיפה המקדם הנוסף?",
      "הרכיב הדועך עלול להגדיל את הפסגה הראשונה. מכפילים במקדם ההלם שקראנו בטבלה.",
      r`i_p=K i_{sin}\approx32.48\,kA`));

  add(7, [
    r`i_p\approx32480\,A`
  ], book + "11, 13 · פסגה במתח מרבי",
    step("מה נשאר קבוע?",
      "יחס ההתנגדות להיגב קבוע ולכן גם מקדם ההלם קבוע. רק זרם הקצר האפקטיבי גדל.",
      r`i_p=\sqrt2 K I_{k,max}`),
    step("כופלים פעם אחת",
      "הערך האפקטיבי כבר כולל 1.1. כעת מכפילים רק בשורש שתיים ובמקדם ההלם.",
      r`\sqrt2\cdot1.3134\cdot17.48656\approx32.48\,kA`));

  add(7, [
    r`I_{th,1s}\ge I_{k,max}\sqrt{t/(1\,s)}`,
    r`t=1\,s\ \Rightarrow\ I_{th,1s}\ge I_{k,max}`
  ], book + "14 · עמידות תרמית לשנייה",
    step("מה משווים?",
      "בקירוב זרם אפקטיבי קבוע, החימום יחסי לריבוע הזרם כפול הזמן. דירוג הפס לשנייה צריך לכסות את החשיפה הזאת.",
      r`I_{th,1s}^2\cdot1s\ge I_k^2t`),
    step("מחלקים ומוציאים שורש",
      "בשאלה גם התקלה נמשכת שנייה. יחס הזמנים שווה לאחת ולכן משווים ישירות לזרם האפקטיבי.",
      r`I_{th,1s}\ge I_k\sqrt{t/(1s)}`,
      r`I_{th,1s}\ge I_k`));

  add(7, [
    r`I_{th,1s}\ge17.487\,kA`,
    r`17.48656^2\cdot1\approx306\,kA^2s`
  ], book + "14 · השוואת הולם החום",
    step("באיזה זרם משתמשים?",
      "לבדיקת חימום במשך שנייה משתמשים בזרם האפקטיבי. מעלים אותו בריבוע וכופלים בזמן.",
      r`J=I_k^2 t`),
    step("בודקים את הולם החום",
      "היחידה היא קילו־אמפר בריבוע כפול שנייה. העלאת המתח בעשרה אחוזים מגדילה את החימום פי 1.21.",
      r`I_{th,1s}\ge17.487\,kA`,
      r`17.48656^2\cdot1\approx306`));

  add(7, [
    r`Z_{closed}=Z_a+\frac{Z_L^\prime+Z_b}{2}`
  ], "איור 7 · סגירת המקשר",
    step("מה באמת במקביל?",
      "אחרי השנאי הגדול יש שני מסלולים זהים. בכל אחד קו ושנאי קטן בטור. כשהמקשר נסגר שניהם מגיעים לנקודה A.<svg role=\"img\" aria-label=\"אחרי השנאי המשותף הזרם מתפצל לשני ענפים זהים ונפגש שוב כשהמקשר סגור\" viewBox=\"0 0 300 140\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 70H26V54H81V86H26V70M81 70H109V31H131V15H210V47H131V31M210 31H249V70H289\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M109 70V109H131V93H210V125H131V109M210 109H249V70\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"109\" cy=\"70\" r=\"4\" fill=\"#19334f\"/><circle cx=\"249\" cy=\"70\" r=\"4\" fill=\"#19334f\"/><text x=\"53\" y=\"75\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Zₐ</text><text x=\"170\" y=\"37\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L + Tc</text><text x=\"170\" y=\"115\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L + Tb</text><text x=\"285\" y=\"57\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text></svg>",
      r`Z_d=Z'_L+Z_b`),
    step("למה רק חלק נחלק בשתיים?",
      "שני ענפים זהים חולקים את הזרם שווה בשווה. בשנאי המשותף עובר כל הזרם ולכן עכבתו נשארת במלואה.",
      r`Z_d\parallel Z_d=Z_d/2`,
      r`Z_{closed}=Z_a+Z_d/2`));

  add(7, [
    r`R=0.1067+\frac{1.3223+3.8095}{2}`,
    r`=2.6726`,
    r`X=0.7467+\frac{2.6446+10.1587}{2}`,
    r`=7.1483`
  ], "איור 7 · שני רכיבים במקשר סגור",
    step("מחשבים את ההתנגדות",
      "מחברים את התנגדות הקו והשנאי הקטן, מחלקים בשתיים ומוסיפים את השנאי המשותף.",
      r`R=R_a+(R'_L+R_b)/2`),
    step("חוזרים על הפעולה להיגב",
      "גם כאן רק הענפים המקבילים נחלקים בשתיים. שתי התוצאות במיליאוהם.",
      r`X=X_a+(X'_L+X_b)/2`,
      r`Z_{closed}\approx2.6726+j7.1483`));

  add(7, [
    r`\lvert Z_{closed}\rvert=\sqrt{R^2+X^2}\approx7.6316\,m\Omega`,
    r`I_{k,max}^\prime=\frac{1.1\cdot400}{\sqrt3\cdot7.6316}`,
    r`I_{k,max}^\prime\approx33.287\,kA`
  ], book + "11–12 · זרם אחרי הסגירה",
    step("מוצאים את הגודל החדש",
      "מפעילים פיתגורס על הסכומים אחרי חיבור הענפים. העכבה קטנה ולכן הזרם צפוי לגדול.",
      r`\sqrt{2.6726^2+7.1483^2}`,
      r`\approx7.6316\,m\Omega`),
    step("מחלקים את אותו מתח בעכבה החדשה",
      "זה הזרם הכולל בנקודת הקצר. לבדיקת המתח המרבי כופלים פעם אחת ב־1.1.",
      r`I'_{k,max}=\frac{1.1\cdot400}{\sqrt3\cdot7.6316}`,
      r`I'_{k,max}\approx33.287\,kA`));

  add(7, [
    r`\frac{I_{k,max}^\prime}{I_{k,max}}=\frac{33.287}{17.487}\approx1.904`,
    r`\frac{(I^\prime)^2t}{I^2t}=1.90358^2\approx3.62`
  ], book + "14 · השפעת הסגירה על חימום הפס",
    step("משווים באותו מתח ובאותו זמן",
      "מחלקים את הזרם אחרי הסגירה בזרם לפניה. בגלל השנאי המשותף הזרם גדל בקצת פחות מפי שניים.",
      r`r_I=33.28707/17.48656\approx1.90358`),
    step("למה החימום גדל יותר?",
      "ביחס בין שני ערכי הולם החום הזמן מצטמצם. נשאר ריבוע יחס הזרמים. דירוג הזרם לשנייה גדל ביחס הישיר.",
      r`J'/J=r_I^2\approx3.62`));

  add(7, [
    r`R/X=2.6726/7.1483=0.374`,
    r`K^\prime\approx1.326`
  ], book + "13 · קריאה חוזרת בטבלת ההלם",
    step("למה לחשב שוב?",
      "הענפים נחלקו בשתיים והשנאי המשותף נשאר שלם. יחס ההתנגדות להיגב השתנה.",
      r`r'=2.6726/7.1483\approx0.374`),
    step("שוב בין אותן עמודות",
      "עברנו כ־74 אחוז מהמרווח מ־0.3 עד 0.4. עוברים אותו חלק מ־1.4 לכיוון 1.3.",
      r`K'\approx1.4-0.74\cdot0.1=1.326`));

  add(7, [
    r`i_p^\prime=\sqrt2\cdot K^\prime\cdot I_{k,max}^\prime`,
    r`=\sqrt2\cdot1.32613\cdot33.287`,
    r`i_p^\prime\approx62.43\,kA`
  ], book + "11, 13 · פסגה אחרי סגירת המקשר",
    step("מציבים את שני הערכים המעודכנים",
      "משתמשים בזרם האפקטיבי החדש ובמקדם החדש. זה הערך לבדיקת הפסגה במתח המרבי.",
      r`i'_p=\sqrt2 K'I'_{k,max}\approx62.43\,kA`),
    step("משווים לדירוג המתאים",
      "מקדם המתח כבר נכלל בזרם האפקטיבי. את העמידות התרמית לשנייה בודקים בנפרד לפי הזרם האפקטיבי.",
      r`i'_p\approx62.43\,kA`));

  add(8, [
    r`t=365\cdot24=8760\,h`
  ], book + "20 · זמן המיצוע",
    step("איזו תקופה מתאר המונה?",
      "שתי האנרגיות הן שנתיות. מניחים שנה רגילה והמפעל פועל כל היממה.",
      r`t=365\cdot24=8760\,h`),
    step("למה זה מתאים גם ליממה ממוצעת?",
      "אפשר לחלק כל אנרגיה ב־365 ואז ב־24. מתקבלת אותה חלוקה בדיוק.",
      r`(W/365)/24=W/8760`));

  add(8, [
    r`P=\frac{W_P}{t}=\frac{0.87\cdot10^6}{8760}=99.315\,kW`,
    r`Q=\frac{W_Q}{t}=\frac{0.55\cdot10^6}{8760}=62.785\,kvar`
  ], book + "20 · מעבר מאנרגיה להספק",
    step("למה מחלקים בזמן?",
      "אנרגיה היא סכום של הספק כפול משך פעולתו. הספק ממוצע קבוע היה צובר אותה אנרגיה באותו זמן.",
      r`W=P_{avg}t`),
    step("מחשבים כל מונה בנפרד",
      "השעות מצטמצמות. מהמונה הפעיל מתקבלים קילוואט ומהמונה ההיגבי קילו־ואר.",
      r`P=870000/8760\approx99.315`,
      r`Q=550000/8760\approx62.785`));

  add(8, [
    r`\tan\varphi=Q/P=W_Q/W_P`,
    r`=0.55/0.87=0.63218`
  ], book + "20 · מקדם הספק לפי אנרגיות",
    step("מאיפה הטנגנס?",
      "במשולש ההספקים היחס בין הגובה לבסיס הוא טנגנס הזווית.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`\tan\varphi=Q/P`),
    step("לאן נעלם הזמן?",
      "שני המונים מתארים אותה שנה. בחלוקת שני הממוצעים השעות מצטמצמות וגם גורם המיליון מצטמצם.",
      r`\frac{W_Q/t}{W_P/t}=\frac{W_Q}{W_P}`,
      r`0.55/0.87\approx0.63218`));

  add(8, [
    r`\cos\varphi=\cos(\tan^{-1}0.63218)`,
    r`=0.8453`
  ], book + "6, 20 · מעבר מטנגנס לקוסינוס",
    step("משחזרים את הזווית",
      "במחשבון במצב מעלות מפעילים טנגנס הפוך על יחס האנרגיות.",
      r`\varphi=\arctan(0.55/0.87)`),
    step("מוצאים את המקדם",
      "מפעילים קוסינוס על הזווית שהתקבלה. זה המקדם לפי האנרגיות המצטברות. אפשר לבדוק גם בפיתגורס.",
      r`PF=\frac{0.87}{\sqrt{0.87^2+0.55^2}}\approx0.8453`));

  add(8, [
    r`k=\tan(\cos^{-1}0.92)=0.4260`
  ], book + "16 · יעד 0.92 השראתי",
    step("מה ידוע?",
      "היעד הוא קוסינוס הזווית. כדי לקבל יחס בין שני ההספקים משחזרים קודם את הזווית.",
      r`\varphi_2=\arccos(0.92)`),
    step("מה פירוש המקדם החדש בחישוב?",
      "לוקחים טנגנס. לכל קילוואט שהרשת מספקת, ביעד יישארו כ־0.426 קילו־ואר השראתיים.",
      r`k=\tan\varphi_2\approx0.425998`));

  add(8, [
    r`Q_{grid}=Pk=99.315\cdot0.4260`,
    r`=42.308\,kvar`
  ], book + "16 · כמה הספק היגבי יישאר לרשת",
    step("מתחילים ביחס המבוקש",
      "לפני התקנת המערכת הסולארית כל ההספק הפעיל מגיע מהרשת. הקבלים מקטינים את החלק ההיגבי.",
      r`Q_{grid}/P=k`),
    step("כופלים בהספק הפעיל",
      "התוצאה מתארת את חלק הרשת אחרי הקיזוז. כדי למצוא את גודל הסוללה צריך עוד חיסור.",
      r`Q_{grid}=Pk\approx42.308\,kvar`));

  add(8, [
    r`Q_C=\textcolor{#1d4e89}{Q}-\textcolor{#087066}{Q_{grid}}`,
    r`=\textcolor{#1d4e89}{62.785}-\textcolor{#087066}{42.308}=20.477\,kvar`
  ], book + "16 · הספק הסוללה",
    step("מחלקים את הדרישה בין שני מקורות",
      "העומס עדיין זקוק לאותו הספק היגבי. הרשת מספקת חלק והקבלים משלימים את היתרה.",
      r`Q=Q_{grid}+Q_C`),
    step("מבודדים את חלק הקבלים",
      "מחסרים מהדרישה המקורית את מה שרוצים להשאיר לרשת. זה הקיזוז לעומס הממוצע במתח העבודה.",
      r`Q_C=62.785-42.308`,
      r`Q_C\approx20.48\,kvar`));

  add(8, [
    r`P_{grid}=P-P_{PV}`
  ], "שאלה 8 סעיף ג׳ · מאזן בנקודת החיבור",
    step("מי מספק הספק פעיל?",
      "בזמן ייצור חלק מהעומס מוזן מקומית. מניחים אותו עומס והמשך יבוא מהרשת.",
      r`P=P_{grid}+P_{PV}`),
    step("מה משתנה במונה?",
      "מחסרים את הייצור המקומי מהצריכה. מקדם ההספק של המערכת הוא אחת ולכן היא אינה מספקת הספק היגבי.",
      r`P_{grid}=P-P_{PV}`,
      r`Q_{PV}=0`));

  add(8, [
    r`Q_{C,new}=Q-(P-P_{PV})k`,
    r`=62.785-(99.315-P_{PV})\cdot0.426`
  ], book + "16 · התאמת הקיזוז לייצור המקומי",
    step("על איזה הספק חל היעד?",
      "בודקים את היחס בנקודת החיבור. כופלים בטנגנס היעד רק את ההספק הפעיל שמגיע מהרשת.",
      r`Q_{grid,new}=k(P-P_{PV})`),
    step("כמה הקבלים צריכים להשלים?",
      "הדרישה ההיגבית של העומס קבועה בהשוואה הזאת. ככל שהרשת מספקת פחות, הסוללה צריכה להשלים יותר.",
      r`Q_{C,new}=Q-k(P-P_{PV})`));

  add(8, [
    r`\approx20.477+0.426P_{PV}`,
    r`Q_{C,new}-Q_C=kP_{PV}`
  ], book + "16 · למה הקיזוז גדל",
    step("פותחים סוגריים",
      "המינוס שמחוץ לסוגריים הופך את סימן הייצור המקומי לחיובי. שני האיברים הראשונים הם בדיוק הקיזוז הקודם.",
      r`Q_{C,new}=Q-kP+kP_{PV}`,
      r`Q_C=Q-kP`),
    step("בודקים בדוגמה",
      "מחסרים את שתי המשוואות. בייצור של 25 קילוואט נדרשת התוספת הבאה, כל עוד העומס קבוע ויש יבוא. לקביעת דירוג בפועל דרוש פרופיל לאורך היום.",
      r`\Delta Q_C=kP_{PV}`,
      r`0.426\cdot25=10.65\,kvar`));

  return papers;
}
