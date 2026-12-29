// Questionnaire 90624, Summer A 2022. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function summerA22Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2022-summer-a-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`\Phi_{\rm klm}=\frac{\textcolor{#1d4e89}{P}\cdot \textcolor{#087066}{\eta}}{1000}`,
    r`\Phi_{\rm klm}=\frac{\textcolor{#1d4e89}{150}\cdot \textcolor{#087066}{140}}{1000}`
  ], book + "19 · שטף אור ויעילות אורית",
    step("מה נותן כל ואט?",
      "היעילות כאן נמדדת בלומן לוואט. כופלים בהספק של פנס אחד כדי לקבל את שטף האור שלו.",
      r`\eta=\frac{\Phi}{P}\Rightarrow\Phi=P\eta`,
      r`\Phi=150\cdot140=21000\,\mathrm{lm}`),
    step("למה מחלקים באלף?",
      "הגרף נותן עוצמת אור לכל אלף לומן. לכן מכפילים את קריאת הגרף ב־21.",
      r`21000/1000=21\,\mathrm{klm}`));

  add(1, [
    r`H=\sqrt{\frac{\textcolor{#1d4e89}{i_0}\cdot \textcolor{#087066}{\Phi_{\rm klm}}}{\textcolor{#733b94}{E_0}}}`,
    r`H=\sqrt{\frac{\textcolor{#1d4e89}{250}\cdot \textcolor{#087066}{21}}{\textcolor{#733b94}{94}}}`
  ], book + "19 · הארה בנקודה שמתחת לפנס",
    step("מה מגיע ישר למטה?",
      "בזווית אפס הקריאה מהגרף היא בקירוב 250 קנדלה לכל אלף לומן. המרחק לנקודה שווה לגובה והקוסינוס שווה לאחת.",
      r`I_0=250\cdot21=5250\,\mathrm{cd}`,
      r`E_0=I_0/H^2`),
    step("מבודדים את הגובה",
      "כופלים בריבוע הגובה, מחלקים בהארה הנתונה ולוקחים את השורש החיובי כי מדובר באורך.",
      r`H^2=\frac{I_0}{E_0}`,
      r`H=\sqrt{5250/94}\approx7.47\,\mathrm m`));

  add(1, [
    r`\alpha_{1,2}=\tan^{-1}\left(\frac{\sqrt{\textcolor{#1d4e89}{S}^2+\textcolor{#087066}{(A/2)}^2}}{\textcolor{#733b94}{H}}\right)`,
    r`\alpha_{1,2}=\tan^{-1}\left(\frac{\sqrt{\textcolor{#1d4e89}{15}^2+\textcolor{#087066}{6}^2}}{\textcolor{#733b94}{7.47336}}\right)`
  ], "איור שאלה 1 · פיתגורס וטנגנס",
    step("קודם מסתכלים מלמעלה",
      "לשני הפנסים הרחוקים אותו מרחק אופקי מהנקודה. ההפרשים בשני כיוונים ניצבים הם 15 מטר וחצי מהרוחב, כלומר 6 מטר.",
      r`d=\sqrt{15^2+6^2}\approx16.16\,\mathrm m`),
    step("עכשיו מסתכלים מהצד",
      "הגרף מודד זווית מהאנך. לכן המרחק האופקי מול הזווית והגובה צמוד לה. במחשבון בוחרים מעלות ולוחצים על טנגנס הפוך.<svg role=\"img\" aria-label=\"הזווית נמדדת מהאנך. הגובה צמוד לה ואורך קרן האור הוא היתר\" viewBox=\"0 0 300 165\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M64 15V133H259 M64 120H77V133\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M64 15L259 133 M64 58Q85 58 100 37\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"64\" cy=\"15\" r=\"4\" fill=\"#19334f\"/><circle cx=\"259\" cy=\"133\" r=\"4\" fill=\"#19334f\"/><text x=\"44\" y=\"80\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">H</text><text x=\"170\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">r</text><text x=\"161\" y=\"155\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">d</text><text x=\"86\" y=\"74\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">α</text></svg>",
      r`\tan\alpha=d/H`,
      r`\alpha=\tan^{-1}(d/H)\approx65.175^\circ`));

  add(1, [
    r`\alpha_3=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{A/2}}{\textcolor{#087066}{H}}\right)`,
    r`\alpha_3=\tan^{-1}\left(\frac{\textcolor{#1d4e89}{6}}{\textcolor{#087066}{7.47336}}\right)`
  ], "איור שאלה 1 · זווית הפנס הקרוב",
    step("מה השתנה בפנס השלישי?",
      "במבט על נשאר רק חצי הרוחב. הגובה זהה לשלושת הפנסים.<svg role=\"img\" aria-label=\"הזווית נמדדת מהאנך. הגובה צמוד לה ואורך קרן האור הוא היתר\" viewBox=\"0 0 300 165\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M64 15V133H259 M64 120H77V133\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M64 15L259 133 M64 58Q85 58 100 37\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"64\" cy=\"15\" r=\"4\" fill=\"#19334f\"/><circle cx=\"259\" cy=\"133\" r=\"4\" fill=\"#19334f\"/><text x=\"44\" y=\"80\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">H</text><text x=\"170\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">r</text><text x=\"161\" y=\"155\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">d</text><text x=\"86\" y=\"74\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">α</text></svg>",
      r`d_3=12/2=6\,\mathrm m`),
    step("מוצאים את הזווית במעלות",
      "מחלקים את הניצב שמול הזווית בגובה ומפעילים טנגנס הפוך. כצפוי הזווית קטנה יותר מזו של שני הפנסים הרחוקים.",
      r`\alpha_3=\tan^{-1}\frac6{7.47336}`,
      r`\alpha_3\approx38.759^\circ`));

  add(1, [
    r`E=\frac{I_\alpha\cos\alpha}{r^2},\quad r=\frac{H}{\cos\alpha}`
  ], book + "19 · חוק המרחק והיטל על משטח אופקי",
    step("למה מחלקים בריבוע המרחק?",
      "במרחק כפול אותה אלומת אור מתפרסת על שטח גדול פי ארבעה. כשמשטח הקליטה ניצב לקרן מתקבלת ההארה הבאה.",
      r`E_\perp=I_\alpha/r^2`),
    step("מה עושה ההטיה?",
      "במישור אופקי כופלים בקוסינוס הזווית מהאנך. במשולש הקרן הגובה הוא הניצב הצמוד והקרן היא היתר.<svg role=\"img\" aria-label=\"הזווית נמדדת מהאנך. הגובה צמוד לה ואורך קרן האור הוא היתר\" viewBox=\"0 0 300 165\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M64 15V133H259 M64 120H77V133\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M64 15L259 133 M64 58Q85 58 100 37\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"64\" cy=\"15\" r=\"4\" fill=\"#19334f\"/><circle cx=\"259\" cy=\"133\" r=\"4\" fill=\"#19334f\"/><text x=\"44\" y=\"80\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">H</text><text x=\"170\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">r</text><text x=\"161\" y=\"155\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">d</text><text x=\"86\" y=\"74\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">α</text></svg>",
      r`E=E_\perp\cos\alpha`,
      r`\cos\alpha=H/r`));

  add(1, [
    r`E=\frac{I_\alpha\cos^3\alpha}{H^2}`
  ], book + "19 · ההארה במישור אופקי",
    step("מחליפים מרחק בגובה",
      "לפי המשולש אורך הקרן גדול מהגובה כאשר הפנס מאיר באלכסון.<svg role=\"img\" aria-label=\"הזווית נמדדת מהאנך. הגובה צמוד לה ואורך קרן האור הוא היתר\" viewBox=\"0 0 300 165\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M64 15V133H259 M64 120H77V133\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M64 15L259 133 M64 58Q85 58 100 37\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"64\" cy=\"15\" r=\"4\" fill=\"#19334f\"/><circle cx=\"259\" cy=\"133\" r=\"4\" fill=\"#19334f\"/><text x=\"44\" y=\"80\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">H</text><text x=\"170\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">r</text><text x=\"161\" y=\"155\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">d</text><text x=\"86\" y=\"74\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">α</text></svg>",
      r`r=H/\cos\alpha`,
      r`\frac1{r^2}=\frac{\cos^2\alpha}{H^2}`),
    step("מאיפה החזקה השלישית?",
      "שני גורמי קוסינוס הגיעו מהמרחק בריבוע. ההטיה של המשטח מוסיפה גורם שלישי.",
      r`E=I_\alpha\cos\alpha\cdot\frac{\cos^2\alpha}{H^2}`,
      r`E=\frac{I_\alpha\cos^3\alpha}{H^2}`));

  add(1, [
    r`E_O=\frac{\textcolor{#1d4e89}{\Phi_{\rm klm}}}{\textcolor{#087066}{H}^2}\left(\begin{gathered}2\cdot \textcolor{#733b94}{i_1\cos^3\alpha_1}\\{}+\textcolor{#994910}{i_3\cos^3\alpha_3}\end{gathered}\right)`,
    r`E_O=\frac{\textcolor{#1d4e89}{21}}{\textcolor{#087066}{7.47336}^2}\left(\begin{gathered}2\cdot \textcolor{#733b94}{550\cos^3(65.175^\circ)}\\{}+\textcolor{#994910}{310\cos^3(38.759^\circ)}\end{gathered}\right)`
  ], book + "19 · חיבור הארות וקריאת העקום בשאלה 1",
    step("מחשבים כל כיוון בנפרד",
      "קריאות העקום הן בקירוב 550 לשני הרחוקים ו־310 לקרוב. ממירים כל קריאה לקנדלה בעזרת שטף של 21 אלף לומן. הזוויות במעלות.",
      r`E_i=\frac{21i_\alpha\cos^3\alpha}{H^2}`),
    step("למה מופיע שתיים?",
      "שני הרחוקים תורמים אותה הארה בדיוק. לקרוב זווית שונה. אפשר להוציא את השטף ואת ריבוע הגובה מחוץ לסוגריים כי הם משותפים.",
      r`E_O=2E_1+E_3\approx85.9\,\mathrm{lx}`));

  add(2, [
    r`L=70+80+60+50+90=350\ \mathrm m`
  ], "איור שאלה 2 · המסלול בין המקורות",
    step("עוברים לאורך הקו",
      "מונים כל קטע פעם אחת בסדר הנקודות. האות כאן מציינת אורך.",
      r`L=70+80+60+50+90`),
    step("מטר או קילומטר?",
      "למוליכות הנתונה מציבים מטרים. ההיגב נתון לכל קילומטר ולכן מחלקים באלף.",
      r`350\,\mathrm m=0.350\,\mathrm{km}`));

  add(2, [
    r`I_0=\frac{\textcolor{#1d4e89}{U_F}-\textcolor{#087066}{U_A}}{\sqrt3\left(\textcolor{#733b94}{\frac{L}{\gamma S}}+j\textcolor{#994910}{x_0 L_{\rm km}}\right)}`,
    r`I_0=\frac{\textcolor{#1d4e89}{404}-\textcolor{#087066}{400}}{\sqrt3\left(\textcolor{#733b94}{\frac{350}{34\cdot50}}+j\textcolor{#994910}{0.3\cdot0.35}\right)}`
  ], book + "6 ו־8 · זרם השוואה",
    step("מה דוחף זרם גם בלי עומסים?",
      "מתחי המקורות באותה זווית. ההפרש השלוב הוא ארבעה וולט לטובת F. מחשבים מעגל למופע אחד ולכן מחלקים בשורש שלוש.",
      r`\Delta U_\phi=(404-400)/\sqrt3`),
    step("מה עובר הזרם בדרך?",
      "כל הקטעים בטור. להתנגדות משתמשים במטרים ולהיגב בקילומטרים.",
      r`R=\frac{350}{34\cdot50},\quad X=0.3\cdot0.35`),
    step("חוק אוהם בכיוון מימין לשמאל",
      "מחלקים בעכבה המרוכבת ושומרים גם את הזווית. במחשבון הסימון i ממלא את תפקיד האות j.",
      r`I_0=\frac{\Delta U_\phi}{R+jX}`,
      r`I_0\approx8.902-j4.540\,\mathrm A`));

  add(2, [
    r`I_B=\textcolor{#1d4e89}{I}\angle(-\cos^{-1}\textcolor{#087066}{\mathrm{PF}})`,
    r`I_B=\textcolor{#1d4e89}{65}\angle(-\cos^{-1}\textcolor{#087066}{0.707})`
  ], book + "3–4 ו־6 · זרם בעומס B",
    step("הגודל כבר נתון",
      "צריך להשלים רק את הזווית. מפעילים קוסינוס הפוך במעלות על מקדם ההספק.",
      r`\varphi=\cos^{-1}(0.707)`),
    step("מדוע מינוס?",
      "העומס השראי ולכן הזרם מפגר אחרי המתח שנבחר בזווית אפס. למעבר לצורה מלבנית מחשבים את שני הרכיבים או ממירים במחשבון.",
      r`I_B=65\angle(-45.009^\circ)`,
      r`I_B\approx45.955-j45.969\,\mathrm A`));

  add(2, [
    r`I_C=\frac{\textcolor{#1d4e89}{P}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\mathrm{PF}}}\angle(-\cos^{-1}\textcolor{#733b94}{\mathrm{PF}})`,
    r`I_C=\frac{\textcolor{#1d4e89}{60000}}{\sqrt3\cdot \textcolor{#087066}{400}\cdot \textcolor{#733b94}{0.85}}\angle(-\cos^{-1}\textcolor{#733b94}{0.85})`
  ], book + "3–4 ו־6 · זרם מהספק פעיל",
    step("מתחילים בוואטים",
      "הספק פעיל כולל את מקדם ההספק. מחלקים בכל הגורמים שליד הזרם. בשלב ההזנות השוות משתמשים ב־400 וולט.",
      r`P=\sqrt3 UI\cos\varphi`,
      r`I=\frac{60000}{\sqrt3\cdot400\cdot0.85}`),
    step("מוסיפים את הפיגור",
      "לעומס השראי נותנים זווית שלילית. שומרים את הזרם כמספר מרוכב לצורך החיבור בהמשך.",
      r`I_C\approx101.89\angle(-31.79^\circ)`,
      r`I_C\approx86.603-j53.671\,\mathrm A`));

  add(2, [
    r`I_D=\frac{\textcolor{#1d4e89}{S}}{\sqrt3\cdot \textcolor{#087066}{U}}\angle\cos^{-1}(\textcolor{#733b94}{\mathrm{PF}})`,
    r`I_D=\frac{\textcolor{#1d4e89}{50000}}{\sqrt3\cdot \textcolor{#087066}{400}}\angle\cos^{-1}(\textcolor{#733b94}{0.65})`
  ], book + "3–4 ו־6 · זרם מהספק מדומה",
    step("מה כבר כלול בנתון?",
      "כאן נתונים קילו־וולט־אמפר. ההספק המדומה קובע ישירות את גודל הזרם. מקדם ההספק דרוש לזווית.",
      r`S=\sqrt3 UI`,
      r`I=\frac{50000}{\sqrt3\cdot400}`),
    step("למה הפעם פלוס?",
      "העומס קיבולי ולכן הזרם מקדים את המתח. גם הרכיב המדומה שלו חיובי.",
      r`I_D\approx72.17\angle49.46^\circ`,
      r`I_D\approx46.910+j54.844\,\mathrm A`));

  add(2, [
    r`I_E=\textcolor{#1d4e89}{I}\angle(-\cos^{-1}\textcolor{#087066}{\mathrm{PF}})`,
    r`I_E=\textcolor{#1d4e89}{80}\angle(-\cos^{-1}\textcolor{#087066}{0.90})`
  ], book + "3–4 ו־6 · הזרם בנקודה E",
    step("מתחילים מהגודל הנתון",
      "80 אמפר הוא גודל הזרם. מקדם ההספק נותן את הזווית דרך קוסינוס הפוך.",
      r`\varphi=\cos^{-1}(0.9)\approx25.84^\circ`),
    step("מסמנים כיוון",
      "הזרם מפגר משום שהעומס השראי. החלק הממשי מתקבל מכפל ב־0.9 והחלק המדומה שלילי.",
      r`I_E=80\angle(-25.84^\circ)`,
      r`I_E\approx72-j34.871\,\mathrm A`));

  add(2, [
    r`I_{AB}=\frac{\begin{gathered}\textcolor{#1d4e89}{d_{BF} I_B}\\{}+\textcolor{#087066}{d_{CF} I_C}\\{}+\textcolor{#733b94}{d_{DF} I_D}\\{}+\textcolor{#994910}{d_{EF} I_E}\end{gathered}}{L}`,
    r`I_{AB}=\frac{\begin{gathered}\textcolor{#1d4e89}{280(45.955-45.9689i)}\\{}+\textcolor{#087066}{200(86.6025-53.6714i)}\\{}+\textcolor{#733b94}{140(46.9097+54.8435i)}\\{}+\textcolor{#994910}{90(72-34.8712i)}\end{gathered}}{350}`
  ], book + "8 · חלוקת עומס בין מקורות שווי מתח",
    step("למה משתמשים במרחק הנגדי?",
      "נדמיין שרק העומס בנקודה B מחובר. משני הצדדים מגיעים אליו באותו מתח ולכן מפלי המתח שווים. העכבה למטר זהה ומצטמצמת.<svg role=\"img\" aria-label=\"העומס בנקודה ב קרוב למקור השמאלי. החלק שמספק מקור זה נקבע לפי המרחק עד המקור הימני\" viewBox=\"0 0 300 100\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M22 38H74\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M74 38H278\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M74 38V80M68 72L74 80L80 72\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"22\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"74\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><circle cx=\"278\" cy=\"38\" r=\"4\" fill=\"#19334f\"/><text x=\"22\" y=\"25\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">A</text><text x=\"74\" y=\"25\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">B</text><text x=\"276\" y=\"25\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">F</text><text x=\"41\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">70</text><text x=\"178\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">280</text><text x=\"99\" y=\"89\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Iᴮ</text></svg>",
      r`70I_A=280I_F`,
      r`I_F=I_B-I_A`),
    step("מבודדים את תרומת הצד השמאלי",
      "מעבירים את האיברים של זרם A לאותו צד. ככל שהעומס קרוב יותר לשמאל, החלק שמגיע משמאל גדל.",
      r`350I_A=280I_B`,
      r`I_A=\frac{280}{350}I_B`),
    step("חוזרים על זה לכל עומס",
      "המרחקים עד F הם 280, 200, 140 ו־90 מטר. מכפילים כל זרם מרוכב בחלק המתאים ומחברים. בשלב הזה ההזנות שוות.",
      r`I_{AB,400}=\sum_m\frac{d_{mF}}{350}I_m`,
      r`I_{AB,400}\approx123.53-j54.47\,\mathrm A`));

  add(2, [
    r`I_{BC}=\textcolor{#1d4e89}{I_{AB}}-\textcolor{#087066}{I_B}`,
    r`\begin{aligned}I_{BC}&=\textcolor{#1d4e89}{(123.5293-54.4740i)}\\&\quad{}-\textcolor{#087066}{(45.955-45.9689i)}\end{aligned}`
  ], "חוק הזרמים של קירכהוף בצומת B · שלב ההזנות השוות",
    step("לאן הולך הזרם הנכנס?",
      "חלקו יוצא לעומס B והיתרה ממשיכה לקטע הבא. כל הזרמים באותה מערכת ייחוס.",
      r`I_{AB}=I_B+I_{BC}`),
    step("מחסרים מספר מרוכב שלם",
      "שמים את זרם העומס בסוגריים. חיסור החלק המדומה השלילי מוסיף אותו בחזרה.",
      r`I_{BC}=I_{AB}-I_B`,
      r`I_{BC}\approx77.574-j8.505\,\mathrm A`));

  add(2, [
    r`\begin{aligned}I_{AB}&=\textcolor{#1d4e89}{I_{AB,400}}\\&\quad{}-\textcolor{#087066}{I_0}\end{aligned}`,
    r`\begin{aligned}I_{AB}&=\textcolor{#1d4e89}{(123.5293-54.4740i)}\\&\quad{}-\textcolor{#087066}{(8.90175-4.53989i)}\end{aligned}`
  ], book + "8 · החזרת הפרש המתחים",
    step("בוחרים כיוון אחד לכל הקטעים",
      "הכיוון החיובי הוא משמאל לימין. זרם ההשוואה הוגדר מימין לשמאל ולכן הוא נכנס בחיסור בכל קטע.",
      r`I=I_{400}-I_0`),
    step("מה קורה לסימן של החלק המדומה?",
      "מחסרים גם אותו. למשל בקטע הראשון מתקבל מינוס 54.474 ועוד 4.540. חוזרים באותה דרך גם בקטע הבא.",
      r`I_{AB}\approx114.628-j49.934`,
      r`I_{BC}\approx68.673-j3.965`));

  add(2, [
    r`\begin{aligned}U_C&=\textcolor{#1d4e89}{U_A}-\sqrt3\cdot \textcolor{#087066}{z}\\&\quad{}\cdot\left(\begin{gathered}\textcolor{#733b94}{L_{AB}I_{AB}}\\{}+\textcolor{#994910}{L_{BC}I_{BC}}\end{gathered}\right)\end{aligned}`,
    r`\begin{aligned}U_C&=\textcolor{#1d4e89}{400}-\sqrt3\cdot \textcolor{#087066}{\left(\frac{1}{34\cdot50}+0.0003i\right)}\\&\quad{}\cdot\left(\begin{gathered}\textcolor{#733b94}{70(114.6276-49.9341i)}\\{}+\textcolor{#994910}{80(68.6726-3.9652i)}\end{gathered}\right)\end{aligned}`
  ], book + "6–8 · מתח בנקודה C",
    step("מתקדמים מ־A עד C",
      "בכל קטע מפל המתח למופע הוא הזרם באותו קטע כפול העכבה שלו. ההיגב למטר מתקבל בחלוקה באלף.",
      r`z=\frac1{34\cdot50}+j\frac{0.3}{1000}`,
      r`\Delta U_\phi=z(70I_{AB}+80I_{BC})`),
    step("למה כופלים בשורש שלוש?",
      "מתח ההתחלה שלוב. ברשת המאוזנת מחזירים גם את המפל לאותו בסיס ובאותו ייחוס זוויתי. מחסרים כמספרים מרוכבים ורק בסוף לוקחים גודל.",
      r`U_C=400-\sqrt3\,\Delta U_\phi`,
      r`\lvert U_C\rvert\approx384.26\,\mathrm V`));

  add(3, [
    r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\S_K=\sqrt3\cdot U_K\cdot I_K\\I_{kA}=\frac{400}{\sqrt3\cdot24}\approx9.6225\ \mathrm{kA}\end{gathered}`
  ], book + "3 ו־12 · זרם הקצר בנקודה A",
    step("מה אומר הספק הקצר?",
      "הוא מתאר את זרם הקצר התלת־מופעי באמצעות המתח השלוב. כאן 400 הוא הספק קצר במגה־וולט־אמפר.",
      r`X_s=\frac{U_n^2}{S_k}`,
      r`S_K=\sqrt3\cdot U_K\cdot I_K`,
      r`S_k=\sqrt3 U_A I_{kA}`),
    step("מבודדים זרם",
      "מחלקים במתח ובשורש שלוש. מגה־וולט־אמפר חלקי קילו־וולט נותנים קילו־אמפר.",
      r`I_{kA}=\frac{400}{\sqrt3\cdot24}`,
      r`\approx9.6225\,\mathrm{kA}`));

  add(3, [
    r`U_{A,\phi}=\frac{24}{\sqrt3}\approx13.8564\ \mathrm{kV}`,
    r`X_s\simeq\frac{U_{A,\phi}}{I_{kA}}=\frac{13.8564}{9.6225}\approx1.44\ \Omega`
  ], book + "3 ו־12 · חוק אוהם למופע אחד",
    step("באיזה מתח משתמשים?",
      "העכבה המבוקשת היא של מופע אחד. מחלקים את המתח שבין שני קווים בשורש שלוש.",
      r`U_\phi=24/\sqrt3\,\mathrm{kV}`),
    step("מחלקים בזרם הקצר",
      "קילו־וולט חלקי קילו־אמפר נותנים אוהם. בהזנחת התנגדות המקור, כל העכבה היגבית ולכן מוסיפים j כשמחברים אותה לקו.",
      r`X_s\simeq13.8564/9.6225\approx1.44\,\Omega`,
      r`Z_s\simeq j1.44\,\Omega`));

  add(3, [
    r`X_s=\frac{\textcolor{#1d4e89}{U_A}^2}{\textcolor{#087066}{S_k}}`,
    r`X_s=\frac{\textcolor{#1d4e89}{24}^2}{\textcolor{#087066}{400}}`,
    r`X_s=1.44\ \Omega`
  ], book + "12 · פיתוח עכבת המקור מחוק אוהם",
    step("מתחילים מזרם הקצר",
      "ההספק הנתון הוא לכל שלושת המופעים. מחשבים ממנו זרם קו ומחלקים את מתח המופע בזרם.",
      r`I_{kA}=\frac{S_k}{\sqrt3 U_A}`,
      r`X_s\simeq\frac{U_A/\sqrt3}{I_{kA}}`),
    step("למה המתח בריבוע?",
      "חלוקה בשבר היא כפל בהופכי. שני גורמי שורש שלוש מצטמצמים ונשארים שני גורמי מתח במונה.",
      r`X_s=\frac{U_A}{\sqrt3}\frac{\sqrt3 U_A}{S_k}`,
      r`X_s=\frac{24^2}{400}=1.44\,\Omega`));

  add(3, [
    r`I_{kB}=\frac{1.1\cdot\textcolor{#1d4e89}{U_A}}{\sqrt3\left(j\textcolor{#087066}{X_s}+\textcolor{#733b94}{L_1}\cdot \textcolor{#994910}{(r_0+jx_0)}\right)}`,
    r`I_{kB}=\frac{1.1\cdot\textcolor{#1d4e89}{24}}{\sqrt3\left(j\textcolor{#087066}{1.44}+\textcolor{#733b94}{8}\cdot \textcolor{#994910}{(0.2+0.3i)}\right)}`
  ], book + "11–13 · קצר תלת־מופעי ב־B",
    step("אילו עכבות בדרך לקצר?",
      "מהמקור עד B עוברים גם שמונה קילומטר של קו. כופלים באורך ומחברים בטור לעכבת המקור.",
      r`Z_B=j1.44+8(0.2+j0.3)`,
      r`Z_B=1.6+j3.84\,\Omega`),
    step("חוק אוהם למופע",
      "בשיטת הקורס מניחים ש־24 ק״ו הוא מתח הבסיס לחישוב ב־B. כופלים ב־1.1 ומחלקים בשורש שלוש ובעכבה כולה. לזרם היעיל המבוקש לוקחים גודל.",
      r`I_{kB}=\frac{1.1\cdot24/\sqrt3}{1.6+j3.84}`,
      r`\lvert I_{kB}\rvert\approx3.664\,\mathrm{kA}`));

  add(3, [
    r`Z'_B=1000\cdot \textcolor{#1d4e89}{Z_B}\left(\frac{\textcolor{#087066}{U_2}}{\textcolor{#733b94}{U_1}}\right)^2`,
    r`Z'_B=1000\cdot \textcolor{#1d4e89}{(1.6+3.84i)}\left(\frac{\textcolor{#087066}{0.4}}{\textcolor{#733b94}{22}}\right)^2`
  ], book + "13 ו־21 · שיקוף עכבה",
    step("מדוע יחס המתחים מופיע פעמיים?",
      "במעבר לצד הנמוך המתח מוכפל ביחס הליפופים והזרם מחולק בו. כשמחלקים מתח בזרם מתקבל ריבוע היחס.",
      r`a=0.4/22,\quad U'=aU,\quad I'=I/a`,
      r`Z'=\frac{aU}{I/a}=a^2 Z`),
    step("למה כופלים באלף?",
      "משקפים לפי היחס הנקוב של השנאי. ממירים את שני רכיבי העכבה מאוהם למילי־אוהם כדי לחבר אותם בהמשך.",
      r`Z'_B=1000a^2(1.6+j3.84)`,
      r`\approx(0.529+j1.269)\,\mathrm{m\Omega}`));

  add(3, [
    r`U_{D,0}=\textcolor{#1d4e89}{U_A}\cdot\frac{\textcolor{#087066}{U_2}}{\textcolor{#733b94}{U_1}}`,
    r`U_{D,0}=\textcolor{#1d4e89}{24000}\cdot\frac{\textcolor{#087066}{0.4}}{\textcolor{#733b94}{22}}`,
    r`U_{D,0}\approx436.36\ \mathrm V`
  ], book + "21 · חלופת יחס השנאה קבוע",
    step("מה נשאר קבוע?",
      "אם יחס הליפופים נשאר כפי שנקוב על השנאי, גם מתח הריקם המשני משתנה ביחס ישר למתח הראשוני. בריקם מזניחים את מפלי המתח.",
      r`U_{D,0}/U_A=0.4/22`),
    step("למה מתקבל יותר מ־400 וולט?",
      "מזינים ב־24 קילו־וולט במקום הערך הנקוב 22. זו החלופה המוצגת בנפרד. בחישוב הראשי ב־D משתמשים במקדם 1.1 על 400 וולט נקובים, כלומר ב־440 וולט.",
      r`U_{D,0}=400\frac{24}{22}\approx436.36\,\mathrm V`));

  add(3, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`Z_{TR}=\frac{4.4\cdot400^2}{100\cdot400}=17.6\,\mathrm{m\Omega}`
  ], book + "12 · גודל העכבה של שנאי יחיד",
    step("מה מסמנים הגדלים?",
      "בניסוי קצר בודקים איזה אחוז מהמתח הנקוב דרוש כדי להעביר זרם נקוב. מכניסים את המספר שבאחוזים למונה. המכנה כבר כולל חלוקה במאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("למה מופיע 400 גם במכנה?",
      "במונה מציבים את המתח המשני בוולט. במכנה מציבים הספק של שנאי אחד בקו״א. השימוש בקו״א נותן תוצאה במיליאוהם.",
      r`Z_{TR}=\frac{4.4\cdot400^2}{100\cdot400}=17.6\,\mathrm{m\Omega}`,
      r`\frac{4.4\cdot400^2}{100\cdot400000}=0.0176\,\Omega`));

  add(3, [
    r`R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}`,
    r`R_{TR}=\frac{1.2\cdot400^2}{100\cdot400}=4.8\,\mathrm{m\Omega}`
  ], book + "12 · רכיב מתח הקצר הפעיל",
    step("איזה סימון מתאים לגודל הנתון?",
      "בפתרון מפרשים את הסימון שבאיור כרכיב ההתנגדותי. בעמ׳ 12 מסמנים אותו באות a. הסימון עם r בנוסחאון שמור לרכיב ההיגבי.",
      r`u_r=1.2\%\ \longrightarrow\ U_{a\%}=1.2`,
      r`R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מדוע מציבים 1.2?",
      "את האחוז מחלקים במאה פעם אחת, בתוך הנוסחה. שומרים על אותן יחידות מתח והספק.",
      r`R_{TR}=\frac{1.2\cdot400^2}{100\cdot400}=4.8\,\mathrm{m\Omega}`));

  add(3, [
    r`\begin{gathered}X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\X_{TR}=\sqrt{17.6^2-4.8^2}\\\approx16.93281\,\mathrm{m\Omega}\end{gathered}`
  ], book + "12 · היגב לפי משולש העכבות",
    step("למה מחסרים ריבועים?",
      "הרכיב הממשי והרכיב המדומה ניצבים. גודל העכבה הוא היתר, לכן ההיגב מתקבל משורש הפרש הריבועים.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`),
    step("מה מציבים בשורש?",
      "מחסרים את ריבוע ההתנגדות מריבוע גודל העכבה. שומרים את התוצאה המלאה לשלב הבא.",
      r`X_{TR}=\sqrt{17.6^2-4.8^2}`,
      r`\approx16.93281\,\mathrm{m\Omega}`));

  add(3, [
    r`Z_{TR}=R_{TR}+jX_{TR}`,
    r`Z_{TR}\approx(4.8+j16.93281)\,\mathrm{m\Omega}`
  ], book + "12 · הרכבת העכבה המרוכבת",
    step("היכן משתמשים בגודל והיכן ברכיבים?",
      "בשבר עם מתח הקצר חישבנו גודל. בסכום המרוכב משתמשים בשני הרכיבים שמצאנו. ברכיב המדומה ההיגב חיובי כי השנאי השראי.",
      r`Z_{TR}=R_{TR}+jX_{TR}`),
    step("בדיקת הגודל",
      "מחשבים את אורך הווקטור. מקבלים בחזרה את גודל העכבה שהתקבל מהנתון 4.4%.",
      r`Z_{TR}\approx(4.8+j16.93281)\,\mathrm{m\Omega}`,
      r`\sqrt{4.8^2+16.93281^2}\approx17.6\,\mathrm{m\Omega}`));

  add(3, [
    r`Z_L=\frac{1000\cdot \textcolor{#1d4e89}{L_{\rm m}}}{57\cdot \textcolor{#087066}{S}}+j\cdot1000\cdot \textcolor{#733b94}{x_0}\cdot \textcolor{#994910}{L_{\rm km}}`,
    r`\begin{aligned}Z_L&=\frac{1000\cdot \textcolor{#1d4e89}{50}}{57\cdot \textcolor{#087066}{150}}\\&+j\cdot1000\cdot \textcolor{#733b94}{0.1}\cdot \textcolor{#994910}{0.05}\end{aligned}`
  ], book + "6 ו־13 · כבל אחד",
    step("התנגדות לפי אורך וחתך",
      "מחלקים את האורך במטרים במוליכות הנחושת ובחתך של מוליך אחד. הכפל באלף ממיר למילי־אוהם.",
      r`R_L=\frac{1000\cdot50}{57\cdot150}\approx5.848`),
    step("היגב לפי אורך בקילומטרים",
      "חמישים מטר הם 0.05 קילומטר. מכפילים בהיגב ליחידת אורך וממירים גם אותו למילי־אוהם.",
      r`X_L=1000\cdot0.1\cdot0.05=5`,
      r`Z_L=(5.848+j5)\,\mathrm{m\Omega}`));

  add(3, [
    r`\begin{aligned}Z_D&=\textcolor{#1d4e89}{Z'_B}\\&\quad{}+\frac{\textcolor{#087066}{Z_T}}{2}\\&\quad{}+\frac{\textcolor{#733b94}{Z_L}}{2}\end{aligned}`,
    r`\begin{aligned}Z_D&=\textcolor{#1d4e89}{(0.52893+1.26942i)}\\&\quad{}+\frac{\textcolor{#087066}{4.8+16.93281i}}{2}\\&\quad{}+\frac{\textcolor{#733b94}{5.84795+5i}}{2}\end{aligned}`
  ], "חוק אוהם וחיבור עכבות · איור שאלה 3",
    step("מה משותף לשני המסלולים?",
      "עד הפיצול כל הזרם עובר בעכבת הרשת המשוקפת. אחריו לכל מסלול אותה עכבה, ולכן כל אחד מעביר חצי מהזרם.<svg role=\"img\" aria-label=\"עכבת המקור משותפת. אחריה שני מסלולים זהים שבכל אחד שנאי וכבל\" viewBox=\"0 0 300 120\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10 60H32V47H91V73H32V60M91 60H116V25H145M116 60V95H145M258 25H275V95H258M275 60H295\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M145 12H185V38H145ZM185 25H212M145 82H185V108H145ZM185 95H212\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M212 12H258V38H212ZM212 82H258V108H212Z\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"116\" cy=\"60\" r=\"4\" fill=\"#19334f\"/><circle cx=\"275\" cy=\"60\" r=\"4\" fill=\"#19334f\"/><text x=\"61\" y=\"65\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Z′B</text><text x=\"165\" y=\"30\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">T</text><text x=\"165\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">T</text><text x=\"235\" y=\"30\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L</text><text x=\"235\" y=\"100\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">L</text><text x=\"288\" y=\"48\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">D</text></svg>",
      r`Z_b=Z_T+Z_L`),
    step("מדוע מחלקים בשתיים?",
      "המתח על שני הענפים זהה והזרמים מתחברים. לכן העכבה השקולה שלהם היא מחצית מעכבת ענף אחד. מוסיפים את החלק המשותף פעם אחת.",
      r`Z_{\parallel}=\frac{U}{2U/Z_b}=\frac{Z_b}2`,
      r`Z_D=Z'_B+Z_{\parallel}`));

  add(3, [
    r`I_{kD}=\frac{1.1\cdot\textcolor{#1d4e89}{U_D}}{\sqrt3\cdot \textcolor{#087066}{Z_D}}`,
    r`I_{kD}=\frac{1.1\cdot\textcolor{#1d4e89}{400}}{\sqrt3\cdot \textcolor{#087066}{(5.85290+12.23583i)}}`
  ], book + "11 · קצר בנקודה D",
    step("מחלקים בעכבה השקולה",
      "מכפילים 400 וולט במקדם המתח המרבי 1.1 ומעבירים למתח מופע. חלוקה במילי־אוהם נותנת ישירות קילו־אמפר.",
      r`I_{kD}=\frac{1.1\cdot400/\sqrt3}{5.85290+j12.23583}`),
    step("מה אומרת הזווית?",
      "העכבה השראית, ולכן בחלוקה בה מתקבלת זווית זרם שלילית. בנוסחת הזמן מחסרים את זווית העכבה החיובית פעם אחת.",
      r`I_{kD}\approx18.7291\angle(-64.436^\circ)`));

  add(3, [
    r`i_{\rm AC}=\textcolor{#1d4e89}{\sqrt2 I_k}\sin(\textcolor{#087066}{360ft}+\textcolor{#733b94}{\alpha}-\textcolor{#994910}{\varphi_k})`,
    r`\begin{aligned}i_{\rm AC}(t)&\approx26.487\\&\sin((18t+25.564)^\circ)\end{aligned}`
  ], book + "11 · מהערך היעיל לזרם רגעי",
    step("מה קובע את גובה הגל?",
      "מכפילים את הגודל היעיל בשורש שתיים לקבלת השיא. זווית ההתחלה של הזרם מתקבלת מזווית המתח פחות זווית העכבה.",
      r`\hat I=\sqrt2 I_k\approx26.487\,\mathrm{kA}`,
      r`\theta_0=90^\circ-64.436^\circ`),
    step("מדוע פעם 360 ופעם 18?",
      "מחזור שלם הוא 360 מעלות. בתדר 50 הרץ עוברים 18,000 מעלות בשנייה, כלומר 18 במילישנייה. בביטוי עם 18 מציבים זמן במילישניות.",
      r`\theta=360ft_{\rm s}+\theta_0`,
      r`\theta=18t_{\rm ms}+25.564^\circ`));

  add(3, [
    r`\begin{aligned}i_{\rm AC}&=\textcolor{#1d4e89}{\sqrt2\cdot18.7291}\\&{}\cdot\sin(\textcolor{#087066}{270^\circ}+\textcolor{#733b94}{90^\circ}-\textcolor{#994910}{64.436^\circ})\end{aligned}`
  ], book + "11 · הצבה אחרי 15 מילישניות",
    step("כמה התקדם הגל?",
      "מחזור נמשך 20 מילישניות. עברו שלושה רבעים ממנו. מכוונים את המחשבון למעלות.",
      r`360^\circ\cdot15/20=270^\circ`),
    step("מוסיפים את הזווית ההתחלתית",
      "מקבלים זווית ברביע הרביעי, ולכן הגיוני שהזרם הרגעי שלילי אף שגודל הזרם היעיל חיובי.",
      r`\theta=270^\circ+90^\circ-64.436^\circ`,
      r`i=26.487\sin\theta\approx-23.89\,\mathrm{kA}`));

  add(3, [
    r`\tau=\frac{\textcolor{#1d4e89}{X}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{R}}`,
    r`\tau=\frac{\textcolor{#1d4e89}{12.23583}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{5.85290}}`
  ], book + "11 ו־13 · קבוע הזמן של מעגל השראי",
    step("מתחילים מההשראות",
      "במעגל התנגדות וסליל בטור קבוע הזמן הוא ההשראות חלקי ההתנגדות. מהגדרת ההיגב מבודדים את ההשראות.",
      r`\tau=L/R,\quad X=2\pi f L`,
      r`L=X/(2\pi f)`),
    step("מציבים באותן יחידות",
      "שני רכיבי העכבה במילי־אוהם ולכן ההמרה מצטמצמת. התדר בהרץ נותן זמן בשניות.",
      r`\tau=\frac{12.23583}{2\pi\cdot50\cdot5.85290}`,
      r`\tau\approx0.00665445\,\mathrm s`));

  add(3, [
    r`i_{\rm DC}=-\sqrt2\cdot \textcolor{#1d4e89}{I_k}\sin(\textcolor{#087066}{\alpha}-\textcolor{#733b94}{\varphi_k})\,e^{-\textcolor{#994910}{\dfrac{t}{\tau}}}`,
    r`i_{\rm DC}(t)\approx-11.429\,e^{-t/6.65445}`
  ], book + "11 · תנאי ההתחלה של הרכיב הדועך",
    step("מדוע יש מינוס?",
      "במודל מזניחים את הזרם שקדם לקצר. זרם בסליל רציף, ולכן ברגע הראשון הרכיב הדועך חייב לבטל את הרכיב המחזורי.",
      r`i_{DC}(0)=-i_{AC}(0)`,
      r`=-26.487\sin25.564^\circ`),
    step("איך הזרם משתנה?",
      "מכפילים את הערך ההתחלתי בגורם דעיכה. ברגע אפס הגורם שווה לאחת, ואחר כך הוא הולך וקטן.",
      r`i_{DC}(t)=i_{DC}(0)e^{-t/\tau}`));

  add(3, [
    r`\begin{aligned}i_{\rm DC}&=-\sqrt2\cdot \textcolor{#1d4e89}{18.7291}\\&{}\cdot\sin(\textcolor{#087066}{90^\circ}-\textcolor{#733b94}{64.436^\circ})\\&{}\cdot e^{-\textcolor{#994910}{\dfrac{15}{6.65445}}}\end{aligned}`
  ], book + "11 · הרכיב הדועך לאחר 15 מילישניות",
    step("שומרים על יחידות זמן זהות",
      "המעריך הוא יחס בין זמנים. שני הערכים במילישניות ולכן אפשר לחלק ישירות.",
      r`e^{-15/6.65445}\approx0.105`),
    step("מה נותר מהזרם?",
      "נשארים כעשרה אחוזים מהערך ההתחלתי. הסימן נשמר כי הפונקציה המעריכית חיובית.",
      r`i_{DC}\approx-11.429\cdot0.105`,
      r`\approx-1.20\,\mathrm{kA}`));

  add(3, [
    r`W=\frac{\textcolor{#1d4e89}{b}^2\cdot \textcolor{#087066}{h}}{6}`,
    r`W=\frac{\textcolor{#1d4e89}{1}^2\cdot \textcolor{#087066}{8}}{6}`,
    r`W=\tfrac{8}{6}\ \mathrm{cm^3}`
  ], book + "14–15 · מודול החתך",
    step("איזו מידה מעלים בריבוע?",
      "בכיוון הכפיפה שבאיור המידה בכיוון הכוח היא העובי, סנטימטר אחד. הגובה שמונה סנטימטרים. המרחק מהמרכז לסיב החיצוני הוא חצי העובי.",
      r`J=hb^3/12,\quad y=b/2`),
    step("מחלקים במרחק לסיב החיצוני",
      "חלוקה בחצי העובי מבטלת חזקה אחת של העובי ומחליפה את 12 ב־6.",
      r`W=J/y=hb^2/6`,
      r`W=8/6\,\mathrm{cm^3}`));

  add(3, [
    r`r=\frac{\textcolor{#1d4e89}{R}}{\textcolor{#087066}{X}}`,
    r`r=\frac{\textcolor{#1d4e89}{5.85290}}{\textcolor{#087066}{12.23583}}`,
    r`r\approx0.47834`
  ], book + "13 · הכניסה לטבלת מקדם ההלם",
    step("איזו עכבה לוקחים?",
      "לצורך הכוח על הפסים ב־D לוקחים את כל המסלול עד D. קוראים את הרכיב הממשי ואת ההיגב באותן יחידות.",
      r`R=5.85290,\quad X=12.23583`),
    step("מה מחפשים בטבלה?",
      "מחלקים התנגדות בהיגב לפי כותרת הטבלה. היחידות מצטמצמות. התוצאה בין 0.4 ל־0.5 ולכן משתמשים בשתי שורות.",
      r`r=R/X\approx0.47834`));

  add(3, [
    r`K=\textcolor{#1d4e89}{K_1}+\frac{\textcolor{#087066}{r}-0.4}{0.5-0.4}(\textcolor{#733b94}{K_2}-\textcolor{#1d4e89}{K_1})`,
    r`K=\textcolor{#1d4e89}{1.3}+\frac{\textcolor{#087066}{0.47834}-0.4}{0.5-0.4}(\textcolor{#733b94}{1.2}-\textcolor{#1d4e89}{1.3})`
  ], book + "13 · אינטרפולציה בטבלת מקדם ההלם",
    step("כמה התקדמנו בין השורות?",
      "מחסרים את תחילת הקטע ומחלקים ברוחבו. הגענו לכ־78 אחוזים מהדרך לשורה השנייה.",
      r`p=\frac{0.47834-0.4}{0.5-0.4}=0.7834`),
    step("מתקדמים באותו חלק גם במקדם",
      "המקדם יורד מ־1.3 ל־1.2. לכן ההפרש שלילי והתוצאה קרובה יותר ל־1.2.",
      r`K=1.3+p(1.2-1.3)`,
      r`K\approx1.22166`));

  add(3, [
    r`I_{\rm shock}=\sqrt2\cdot \textcolor{#1d4e89}{K}\cdot \textcolor{#087066}{I_k}`,
    r`I_{\rm shock}=\sqrt2\cdot \textcolor{#1d4e89}{1.22166}\cdot \textcolor{#087066}{18.7291}`,
    r`I_{\rm shock}\approx32.358\ \mathrm{kA}`
  ], book + "13 · זרם הלם",
    step("מה נותן שורש שתיים?",
      "הזרם שחושב ב־D הוא ערך יעיל. שורש שתיים מעביר לשיא של הרכיב המחזורי.",
      r`\hat I=\sqrt2\cdot18.7291`),
    step("מה מוסיף מקדם ההלם?",
      "המקדם מהטבלה מביא בחשבון את השיא המוגדל בגלל הרכיב הדועך. זה הערך לחישוב הכוח המרבי על הפסים.",
      r`I_{\rm shock}=1.22166\hat I`,
      r`\approx32.358\,\mathrm{kA}`));

  add(3, [
    r`\ell_{\max}=\sqrt{\frac{12\cdot \textcolor{#1d4e89}{\sigma}\cdot \textcolor{#087066}{W}\cdot \textcolor{#733b94}{d}\cdot100}{1.76\cdot \textcolor{#994910}{I_{\rm shock}}^2}}`,
    r`\ell_{\max}=\sqrt{\frac{12\cdot \textcolor{#1d4e89}{1300}\cdot \textcolor{#087066}{\tfrac86}\cdot \textcolor{#733b94}{15}\cdot100}{1.76\cdot \textcolor{#994910}{32.358}^2}}`
  ], book + "14 · מרחק מרבי לפי מאמץ כפיפה",
    step("מבדילים בין המרחקים",
      "המרחק בין פסים סמוכים הוא 15 ס״מ. המפתח בין מבודדים לאורך הפס הוא הנעלם. בנוסחת הנוסחאון מציבים זרם שיא בקילו־אמפר ואורכים בס״מ.",
      r`F=\frac{1.76 I_{\rm shock}^2\ell}{100d}`),
    step("למה מוציאים שורש?",
      "המפתח מופיע גם בכוח וגם בזרוע הכפיפה. מציבים את הכוח במשוואת המאמץ ומשווים לגבול המותר.",
      r`\sigma=\frac{F\ell}{12W}`,
      r`\ell^2=\frac{12W\sigma\cdot100d}{1.76 I_{\rm shock}^2}`),
    step("בוחרים את השורש החיובי",
      "מציבים מאמץ 1300 ומודול חתך שמונה חלקי שש. אם בוחרים סנטימטרים שלמים מעגלים כלפי מטה ובודקים גם תהודה.",
      r`\ell_{\max}\approx130.12\,\mathrm{cm}`));

  add(3, [
    r`J=\frac{\textcolor{#1d4e89}{b}^3\cdot \textcolor{#087066}{h}}{12}`,
    r`J=\frac{\textcolor{#1d4e89}{1}^3\cdot \textcolor{#087066}{8}}{12}`,
    r`J=\tfrac{8}{12}\ \mathrm{cm^4}`
  ], book + "15 · מומנט ההתמד של שטח החתך",
    step("איזו מידה בחזקה שלישית?",
      "לכפיפה בכיוון העובי לוקחים את נוסחת המלבן שבה העובי בחזקה שלישית. משתמשים בסנטימטרים.",
      r`J=hb^3/12`),
    step("בדיקה מול מודול החתך",
      "אפשר לחזור ממודול החתך שכבר נמצא על ידי כפל בחצי העובי. ל־J יחידות אורך בחזקה רביעית.",
      r`J=Wb/2=\frac86\frac12=\frac8{12}\,\mathrm{cm^4}`));

  add(3, [
    r`G=\textcolor{#1d4e89}{\rho_{\rm Cu}}\cdot \textcolor{#087066}{b}\cdot \textcolor{#733b94}{h}`,
    r`G=\textcolor{#1d4e89}{0.0089}\cdot \textcolor{#087066}{1}\cdot \textcolor{#733b94}{8}`,
    r`G=0.0712\ \mathrm{kg/cm}`
  ], book + "15 · מסה ליחידת אורך",
    step("לוקחים סנטימטר אחד של פס",
      "שטח המלבן הוא שמונה סמ״ר. בקטע שאורכו סנטימטר אחד יש שמונה סמ״ק נחושת.",
      r`A=bh=1\cdot8`),
    step("כופלים בצפיפות",
      "כל סמ״ק נחושת שוקל כ־0.0089 ק״ג. כך מקבלים את המסה לכל סנטימטר אורך הנדרשת בנוסחת התדר.",
      r`G=\rho A=0.0089\cdot8`,
      r`G=0.0712\,\mathrm{kg/cm}`));

  add(3, [
    r`f_0=\frac{112}{\textcolor{#1d4e89}{\ell}^2}\sqrt{\frac{\textcolor{#087066}{E}\cdot \textcolor{#733b94}{J}}{\textcolor{#994910}{G}}}`,
    r`f_0=\frac{112}{\textcolor{#1d4e89}{130}^2}\sqrt{\frac{\textcolor{#087066}{1.15\cdot10^6}\cdot \textcolor{#733b94}{\tfrac{8}{12}}}{\textcolor{#994910}{0.0712}}}`
  ], book + "15 · בדיקת תהודה",
    step("מה קובע את התדר העצמי?",
      "משתמשים בנוסחת התנודות שבנוסחאון. פס קשיח יותר רוטט מהר יותר. הגדלת המסה או המפתח מורידה את התדר. המקדם 112 מתאים למודל וליחידות הרשומות שם.",
      r`f_0=\frac{112}{\ell^2}\sqrt{\frac{EJ}{G}}`),
    step("בודקים את המפתח שנבחר",
      "מציבים 130 ס״מ ואת מודול האלסטיות הנתון בשאלה. משווים לתחומים סביב 50 ו־100 הרץ, עשרה אחוזים לכל צד. התוצאה מחוץ לשניהם.",
      r`f_0\approx21.75\,\mathrm{Hz}`));

  add(5, [
    r`\ell=60/5=12\,\mathrm{km}`,
    r`C=\textcolor{#1d4e89}{C_0}\textcolor{#087066}{\ell}=\textcolor{#1d4e89}{0.21}\cdot\textcolor{#087066}{12}=2.52\,\mu\mathrm F`
  ], book + "22 · קיבול לאדמה של מופע בקו אחד",
    step("מה האורך ששייך לקו אחד?",
      "השאלה נותנת את האורך הכולל של חמישה קווים זהים. מחלקים בחמש כדי לחשב תחילה את זרם הטעינה בכל קו.",
      r`\ell=60/5=12\,\mathrm{km}`),
    step("מחברים קיבולים לאורך הקו",
      "במודל המרוכז כל קילומטר מוסיף קיבול במקביל בין אותו מופע לאדמה. הנתון כבר מתייחס למופע אחד.",
      r`C=C_0\ell=0.21\cdot12`,
      r`C=2.52\,\mu\mathrm F`));

  add(5, [
    r`U_{ph}=24000/\sqrt3=13856.4\,\mathrm V`
  ], book + "3 ו־22 · מתח הקבל בשגרה",
    step("בין אילו נקודות מחובר הקיבול?",
      "בין מוליך מופע לאדמה. בשגרה מאוזנת נקודת הכוכב בפוטנציאל האדמה והקבל רואה מתח מופע."),
    step("עוברים ממתח שלוב למתח מופע",
      "הפרש שני מתחי מופע בזווית של 120 מעלות גדול פי שורש שלוש ממתח מופע יחיד.",
      r`U_\phi=\frac{24000}{\sqrt3}\approx13856.4\,\mathrm V`));

  add(5, [
    r`I_c=2\pi fCU_{ph}`,
    r`=2\pi\cdot50\cdot2.52\cdot10^{-6}\cdot13856.4`,
    r`=10.97\,\mathrm A`
  ], book + "22 · זרם טעינה בשגרה",
    step("מתחילים מחוק אוהם לקבל",
      "מחלקים את המתח בגודל ההיגב הקיבולי. חלוקה בשבר מכניסה את התדר ואת הקיבול למונה.",
      r`X_C=\frac1{2\pi f C}`,
      r`I_C=U/X_C=2\pi f CU`),
    step("מציבים למופע אחד בקו אחד",
      "ממירים מיקרופאראד לפאראד ומציבים מתח מופע בוולט. מתקבל אותו גודל בכל מופע, עם זוויות שונות.",
      r`C=2.52\cdot10^{-6}\,\mathrm F`,
      r`I_C\approx10.97\,\mathrm A`));

  add(5, [
    r`I_{cR}=I_{cS}\ \text{(RMS)}`,
    r`=2\pi\cdot50\cdot2.52\cdot10^{-6}\cdot24000`,
    r`=19.00\,\mathrm A,\qquad I_{cT}=0`
  ], book + "22–23 · תקלה ישירה במופע T",
    step("מה קרה למתח כל קבל?",
      "מופע T נמצא בפוטנציאל האדמה ולכן המתח והזרם בקיבול שלו אפס. כל מופע בריא רואה כעת את המתח בינו לבין T.",
      r`U_{TE}=0`,
      r`\lvert U_{RE}\rvert=\lvert U_{SE}\rvert=24000\,\mathrm V`),
    step("מה קורה לזרם?",
      "הקיבול והתדר נשארו קבועים. המתח גדל פי שורש שלוש וכך גם גודל זרם הטעינה. השוויון בין הזרמים מתייחס לגודל בלבד.",
      r`I_{\rm healthy}=\sqrt3 I_{\rm normal}`,
      r`\approx19.00\,\mathrm A`));

  add(5, [
    r`I_{C,line}=2\cdot19.00\cos30^\circ=32.91\,\mathrm A`
  ], book + "22 · חיבור שני זרמים בזווית",
    step("מדוע אי אפשר פשוט להכפיל בשתיים?",
      "שני מתחי הקו נמדדים כלפי אותו מופע תקול ולכן הזווית ביניהם 60 מעלות. שני הזרמים מקדימים אותם באותה מידה, כך שהזווית נשמרת. השרטוט מציג את הכיוונים.<svg role=\"img\" aria-label=\"שני זרמים שווים בהפרש שישים מעלות. הסכום בכיוון שלושים מעלות\" viewBox=\"0 0 300 166\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M24 144H153L144 139M153 144L144 149\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M24 144L88 33L78 39M88 33L88 44\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M24 144L217 33L206 33M217 33L212 43\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"144\" r=\"4\" fill=\"#19334f\"/><text x=\"111\" y=\"23\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R  60°</text><text x=\"179\" y=\"150\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S  0°</text><text x=\"245\" y=\"25\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Σ  30°</text></svg>"),
    step("מקרינים על חוצה הזווית",
      "כל חץ יוצר זווית של 30 מעלות עם כיוון הסכום. הרכיבים הניצבים מבטלים זה את זה והרכיבים לאורך הכיוון מתחברים.",
      r`I_{\rm line}=2\cdot19\cos30^\circ`,
      r`\approx32.91\,\mathrm A`));

  add(5, [
    r`I_{C,\Sigma}=5\cdot32.91=164.55\,\mathrm A`
  ], book + "22 · תרומת כל הקווים",
    step("מה כבר נספר?",
      "ב־32.91 אמפר כבר נכללו שני המופעים הבריאים בקו אחד. המופע התקול תורם אפס דרך הקיבול שלו."),
    step("מדוע כאן אפשר לכפול בחמש?",
      "כל הקווים מחוברים לאותם פסים וזהים. זרמי הסכום שלהם באותה זווית ולכן הגדלים מצטרפים ישירות.",
      r`I_{C,\Sigma}=5\cdot32.91\approx164.55\,\mathrm A`));

  add(5, [
    r`I_L=164.55+10=174.55\,\mathrm A`
  ], book + "22 · כוונון סליל כיבוי",
    step("מתי הזרמים מבטלים זה את זה?",
      "זרם הסליל הפוך בכיוונו לסכום הזרמים הקיבוליים. בשוויון גדלים מתקבל פיצוי מלא במודל האידיאלי.",
      r`I_{L,\rm res}=164.55\,\mathrm A`),
    step("למה מוסיפים עשרה?",
      "מבקשים שיישאר זרם בעל אופי השראי. לכן גודל זרם הסליל צריך לעבור את הגודל הקיבולי בעשרה אמפר.",
      r`I_L-164.55=10`,
      r`I_L=174.55\,\mathrm A`));

  add(5, [
    r`X_L=\frac{U_{ph}}{I_L}=\frac{13856.4}{174.55}=79.38\,\Omega`,
    r`L=\frac{X_L}{2\pi f}=\frac{79.38}{2\pi\cdot50}=0.253\,\mathrm H`
  ], book + "22 · מחוק אוהם להשראות",
    step("מה המתח על הסליל?",
      "הסליל מחובר בין הכוכב לאדמה. בקצר ישיר הסטת הכוכב שווה בגודלה למתח מופע. מחלקים בזרם הסליל המלא.",
      r`X_L=\frac{13856.4}{174.55}\approx79.38\,\Omega`),
    step("מבודדים את ההשראות",
      "מחלקים את ההיגב בתדירות הזוויתית. היחידה המתקבלת היא הנרי.",
      r`X_L=2\pi f L`,
      r`L=\frac{79.38}{2\pi\cdot50}\approx0.253\,\mathrm H`));

  add(5, [
    r`U_{NE}=-U_{TN}=13.856\mathopen{\angle}\underline{\quad -60^\circ\,}`
  ], "איור שאלה 5 · מתח הכוכב ביחס לאדמה",
    step("מתחילים מהמופע המקוצר",
      "נסמן אדמה באות E וכוכב באות N. מחברים מתחים לאורך הדרך מ־T דרך הכוכב לאדמה.",
      r`0=U_{TE}=U_{TN}+U_{NE}`),
    step("מה עושה סימן המינוס לזווית?",
      "היפוך החץ מוסיף 180 מעלות. בייחוס שבו R בזווית אפס, המופע T בזווית 120 מעלות. 300 מעלות שקולות למינוס 60.",
      r`U_{NE}=-U_{TN}`,
      r`=13.856\angle(-60^\circ)\,\mathrm{kV}`));

  add(5, [
    r`U_{RE}=U_{RN}-U_{TN}`,
    r`U_{SE}=U_{SN}-U_{TN},\qquad U_{TE}=0`
  ], "חוק המתחים של קירכהוף · שאלה 5",
    step("מחליפים נקודת ייחוס",
      "מוסיפים לכל מתח ביחס לכוכב את אותה הסטה של הכוכב ביחס לאדמה. ההסטה שווה למתח T ביחס לכוכב בסימן הפוך.",
      r`U_{RE}=U_{RN}+U_{NE}`,
      r`U_{RE}=U_{RN}-U_{TN}`),
    step("חוזרים על הפעולה בכל מופע",
      "מחסרים חצים שלמים במחשבון במצב מרוכב. עבור T מחסרים את אותו חץ מעצמו. בשני המופעים הבריאים מתקבלים מתחי קו בקילו־וולט.",
      r`U_{RE}=24\angle(-30^\circ)`,
      r`U_{SE}=24\angle(-90^\circ)`));

  add(5, [
    r`I_{cR}\approx95\mathopen{\angle}\underline{\quad 60^\circ\,},\quad I_{cS}\approx95\mathopen{\angle}\underline{\quad 0^\circ\,}`,
    r`I_{C,\Sigma}=164.55\mathopen{\angle}\underline{\quad 30^\circ\,}`
  ], book + "22 · זוויות הזרמים הקיבוליים",
    step("למה הזוויות משתנות?",
      "זרם קבל מקדים את המתח עליו ב־90 מעלות. מוסיפים 90 לכל אחת מזוויות המתח. בחמישה קווים מתקבלים כ־95 אמפר לכל מופע בריא.",
      r`I_R\approx95\angle60^\circ`,
      r`I_S\approx95\angle0^\circ`),
    step("מחברים במחשבון במצב מרוכב",
      "שני החצים שווים בגודלם. הסכום נמצא על חוצה הזווית, ב־30 מעלות. שומרים את הגודל המלא לפני העיגול.<svg role=\"img\" aria-label=\"שני זרמים שווים בהפרש שישים מעלות. הסכום בכיוון שלושים מעלות\" viewBox=\"0 0 300 166\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M24 144H153L144 139M153 144L144 149\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M24 144L88 33L78 39M88 33L88 44\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M24 144L217 33L206 33M217 33L212 43\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"144\" r=\"4\" fill=\"#19334f\"/><text x=\"111\" y=\"23\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R  60°</text><text x=\"179\" y=\"150\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S  0°</text><text x=\"245\" y=\"25\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Σ  30°</text></svg>",
      r`I_R+I_S\approx164.55\angle30^\circ`));

  add(5, [
    r`I_L=174.55\mathopen{\angle}\underline{\quad -150^\circ\,}`
  ], book + "22 · כיוון הזרם בסליל ובקצר",
    step("הסליל מפגר אחרי המתח",
      "מתח הכוכב ביחס לאדמה בזווית מינוס 60 מעלות. מפחיתים 90 מעלות לזרם הסליל. הכיוון הפוך בדיוק לסכום הקיבולי.",
      r`I_L=174.55\angle(-150^\circ)`),
    step("סוגרים את מאזן הזרמים באדמה",
      "הסכום משאיר עשרה אמפר בכיוון הסליל. אם גם חץ הקצר מוגדר מהרשת לאדמה הוא חייב לבטל את הסכום ולכן כיוונו הפוך.",
      r`I_f=-(I_L+I_{C,\Sigma})`,
      r`I_f=10\angle30^\circ\,\mathrm A`));

  add(6, [
    r`P=nP_1`
  ], "טבלת הצרכנים בשאלה 6, עמ׳ 7 · הספק מותקן",
    step("מה מייצג כל מספר?",
      "הטבלה נותנת מספר צרכנים והספק פעיל ליחידה. בקבוצה של צרכנים זהים מחברים אותו הספק שוב ושוב.",
      r`P=P_1+\cdots+P_1=nP_1`),
    step("דוגמה מהטבלה",
      "בקבוצה הראשונה יש 15 יחידות של 10 קילוואט. גורם ההפעלה בשיא ייכנס רק בסעיף הבא.",
      r`P_A=15\cdot10=150\,\mathrm{kW}`));

  add(6, [
    r`\varphi=\arccos(PF)`,
    r`Q=P\tan\varphi`
  ], book + "6 · משולש ההספקים",
    step("איך עוברים ממקדם הספק לזווית?",
      "במודל הסינוסי הקוסינוס הוא היחס בין הניצב האופקי ליתר. מפעילים קוסינוס הפוך במעלות כדי לחזור לזווית.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`PF=P/S=\cos\varphi`,
      r`\varphi=\cos^{-1}(PF)`),
    step("למה דווקא טנגנס?",
      "הנתון הוא הניצב האופקי ומחפשים את האנכי. טנגנס מקשר ישירות בין שניהם. כופלים בהספק הפעיל.",
      r`\tan\varphi=Q/P`,
      r`Q=P\tan\varphi`));

  add(6, [
    r`P_A=15\times10=\textcolor{#1d4e89}{150}\ \mathrm{kW}`
  ], "טבלת הצרכנים בשאלה 6, עמ׳ 7 · קבוצה A",
    step("קוראים את השורה",
      "יש 15 יחידות. לכל אחת הספק פעיל של 10 קילוואט. בשלב המותקן סופרים את כולן.",
      r`P=nP_1`),
    step("כופלים בכמות",
      "התוצאה כבר בקילוואט. מקדם ההספק יעזור לחשב את הרכיב ההיגבי בשלב הבא.",
      r`P_A=15\cdot10=150\,\mathrm{kW}`));

  add(6, [
    r`\varphi_A=\arccos 0.82`,
    r`Q_A=\textcolor{#1d4e89}{150}\tan 34.9152^\circ`,
    r`Q_A\approx104.70\ \mathrm{kvar}`
  ], book + "6 · ההספק ההיגבי בקבוצה A",
    step("מוצאים את הזווית",
      "מכוונים למעלות ולוחצים על קוסינוס הפוך עם מקדם ההספק מהשורה של הקבוצה. ממשיכים עם הערך המלא במחשבון.",
      r`\varphi_A=\cos^{-1}(0.82)\approx34.9152^\circ`),
    step("מוצאים את הניצב האנכי",
      "הטנגנס שווה ליחס בין ההספק ההיגבי לפעיל. כופלים בהספק הפעיל של כל הקבוצה כדי לקבל את הרכיב ההיגבי שלה.",
      r`Q_A=150\tan\varphi_A`,
      r`Q_A\approx104.70\,\mathrm{kvar}`));

  add(6, [
    r`P_B=20\times5=100\ \mathrm{kW}`
  ], "טבלת הצרכנים בשאלה 6, עמ׳ 7 · קבוצה B",
    step("קוראים את השורה",
      "יש 20 יחידות. לכל אחת הספק פעיל של 5 קילוואט. בשלב המותקן סופרים את כולן.",
      r`P=nP_1`),
    step("כופלים בכמות",
      "התוצאה כבר בקילוואט. מקדם ההספק יעזור לחשב את הרכיב ההיגבי בשלב הבא.",
      r`P_B=20\cdot5=100\,\mathrm{kW}`));

  add(6, [
    r`\varphi_B=\arccos 0.75`,
    r`Q_B=100\tan 41.4096^\circ`,
    r`Q_B\approx88.19\ \mathrm{kvar}`
  ], book + "6 · ההספק ההיגבי בקבוצה B",
    step("מוצאים את הזווית",
      "מכוונים למעלות ולוחצים על קוסינוס הפוך עם מקדם ההספק מהשורה של הקבוצה. ממשיכים עם הערך המלא במחשבון.",
      r`\varphi_B=\cos^{-1}(0.75)\approx41.4096^\circ`),
    step("מוצאים את הניצב האנכי",
      "הטנגנס שווה ליחס בין ההספק ההיגבי לפעיל. כופלים בהספק הפעיל של כל הקבוצה כדי לקבל את הרכיב ההיגבי שלה.",
      r`Q_B=100\tan\varphi_B`,
      r`Q_B\approx88.19\,\mathrm{kvar}`));

  add(6, [
    r`P_C=5\times4=20\ \mathrm{kW}`
  ], "טבלת הצרכנים בשאלה 6, עמ׳ 7 · קבוצה C",
    step("קוראים את השורה",
      "יש 5 יחידות. לכל אחת הספק פעיל של 4 קילוואט. בשלב המותקן סופרים את כולן.",
      r`P=nP_1`),
    step("כופלים בכמות",
      "התוצאה כבר בקילוואט. מקדם ההספק יעזור לחשב את הרכיב ההיגבי בשלב הבא.",
      r`P_C=5\cdot4=20\,\mathrm{kW}`));

  add(6, [
    r`\varphi_C=\arccos 1`,
    r`Q_C=20\tan 0^\circ`,
    r`Q_C=0\ \mathrm{kvar}`
  ], book + "6 · ההספק ההיגבי בקבוצה C",
    step("מוצאים את הזווית",
      "מכוונים למעלות ולוחצים על קוסינוס הפוך עם מקדם ההספק מהשורה של הקבוצה. ממשיכים עם הערך המלא במחשבון.",
      r`\varphi_C=\cos^{-1}(1)=0^\circ`),
    step("למה מתקבל אפס?",
      "הזווית אפס, ולכן גם הטנגנס אפס. הקבוצה מוסיפה הספק פעיל בלבד.",
      r`Q_C=20\tan\varphi_C`,
      r`Q_C=0\,\mathrm{kvar}`));

  add(6, [
    r`P_D=10\times7.5=75\ \mathrm{kW}`
  ], "טבלת הצרכנים בשאלה 6, עמ׳ 7 · קבוצה D",
    step("קוראים את השורה",
      "יש 10 יחידות. לכל אחת הספק פעיל של 7 קילוואט. בשלב המותקן סופרים את כולן.",
      r`P=nP_1`),
    step("כופלים בכמות",
      "התוצאה כבר בקילוואט. מקדם ההספק יעזור לחשב את הרכיב ההיגבי בשלב הבא.",
      r`P_D=10\cdot7=70\,\mathrm{kW}`));

  add(6, [
    r`\varphi_D=\arccos 0.80`,
    r`Q_D=75\tan 36.8699^\circ`,
    r`Q_D\approx56.25\ \mathrm{kvar}`
  ], book + "6 · ההספק ההיגבי בקבוצה D",
    step("מוצאים את הזווית",
      "מכוונים למעלות ולוחצים על קוסינוס הפוך עם מקדם ההספק מהשורה של הקבוצה. ממשיכים עם הערך המלא במחשבון.",
      r`\varphi_D=\cos^{-1}(0.8)\approx36.8699^\circ`),
    step("מוצאים את הניצב האנכי",
      "הטנגנס שווה ליחס בין ההספק ההיגבי לפעיל. כופלים בהספק הפעיל של כל הקבוצה כדי לקבל את הרכיב ההיגבי שלה.",
      r`Q_D=70\tan\varphi_D`,
      r`Q_D\approx52.50\,\mathrm{kvar}`));

  add(6, [
    r`P_\Sigma=\textcolor{#1d4e89}{150}+100+20+75`,
    r`P_\Sigma=345\ \mathrm{kW}`
  ], "טבלת הצרכנים בשאלה 6 · הספק פעיל מותקן",
    step("מה מחברים?",
      "כל קבוצה כבר כוללת את מספר הצרכנים שלה. מחברים רק את הרכיבים הפעילים באותה יחידה.",
      r`P_\Sigma=P_A+P_B+P_C+P_D`),
    step("מציבים מכל קבוצה פעם אחת",
      "זה הסכום המותקן לפני החלת שיעור ההפעלה בשיא.",
      r`P_\Sigma=150+100+20+75`,
      r`=345\,\mathrm{kW}`));

  add(6, [
    r`Q_\Sigma=104.70+88.19+0+56.25`,
    r`Q_\Sigma\approx249.14\ \mathrm{kvar}`
  ], book + "6 · חיבור הספקים היגביים",
    step("מה הסימן של כל קבוצה?",
      "העומסים ההשראיים תורמים רכיב חיובי. הקבוצה שמקדם ההספק שלה אחת תורמת אפס לרכיב הזה.",
      r`Q_\Sigma=\sum_i P_i\tan\varphi_i`),
    step("מחברים באותן יחידות",
      "שומרים את ערכי הביניים המלאים. המספרים הרשומים כאן מעוגלים לקריאה.",
      r`Q_\Sigma\approx104.70+88.19+0+56.25`,
      r`\approx249.14\,\mathrm{kvar}`));

  add(6, [
    r`\underline S_\Sigma=P_\Sigma+jQ_\Sigma`,
    r`|S_\Sigma|\approx425.55\ \mathrm{kVA}`
  ], book + "6 · הספק מרוכב וגודלו",
    step("למה מופיעה האות j?",
      "היא מסמנת את הכיוון האנכי של ההספק ההיגבי. במחשבון מזינים את המספר עם האות i.<svg role=\"img\" aria-label=\"במשולש ההספקים ההספק הפעיל אופקי, ההספק ההיגבי אנכי וההספק המדומה הוא היתר\" viewBox=\"0 0 300 152\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M33 121H230V23M216 121V107H230\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M33 121L230 23M85 121Q85 107 80 98\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"131\" y=\"143\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">P</text><text x=\"251\" y=\"77\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">Q</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">S</text><text x=\"103\" y=\"110\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">φ</text></svg>",
      r`\underline S=345+j249.14`),
    step("מה נותן הגודל במחשבון?",
      "הוא אורך היתר לפי פיתגורס. כך מקבלים את ההספק המדומה של כל הצרכנים יחד.",
      r`\lvert S\rvert=\sqrt{345^2+249.14^2}`,
      r`\approx425.55\,\mathrm{kVA}`));

  add(6, [
    r`PF=\cos(35.83^\circ)\approx0.811`
  ], book + "6 · מקדם ההספק הכולל",
    step("מאיפה באה הזווית?",
      "ממירים את סכום ההספקים לצורה קוטבית או לוקחים טנגנס הפוך של היחס בין שני הסכומים.",
      r`\varphi=\tan^{-1}(249.14/345)\approx35.83^\circ`),
    step("לוקחים קוסינוס",
      "אפשר לבדוק ישירות בחלוקת ההספק הפעיל בגודל המדומה. כך כל קבוצה משפיעה לפי העומס שלה.",
      r`PF=P/\lvert S\rvert\approx345/425.55`));

  add(6, [
    r`P=120+80+16+60=\textcolor{#1d4e89}{276}\ \mathrm{kW}`,
    r`Q_1=83.76+70.55+0+45`,
    r`Q_1\approx199.31\ \mathrm{kvar}`
  ], "שאלה 6 סעיף ב׳ · הנחת חלוקה יחסית של העומס",
    step("מה ידוע על השיא?",
      "נתון שיעור של 80 אחוזים. בהיעדר פירוט מי פועל מניחים אותו שיעור בכל קבוצה. לכן אפשר לכפול גם את הסכומים באותו גורם.",
      r`P=0.8\cdot345=276\,\mathrm{kW}`),
    step("מה קורה לרכיב ההיגבי?",
      "באותו הרכב עומסים הוא קטן באותו יחס. אם הרכב הצרכנים משתנה יש לחשב מחדש לפי הקבוצות הפעילות.",
      r`Q_1=0.8Q_\Sigma\approx199.31\,\mathrm{kvar}`));

  add(6, [
    r`Q_2=P\tan(\arccos PF_2)`,
    r`Q_2=\textcolor{#1d4e89}{276}\tan(\arccos\textcolor{#087066}{0.92})`,
    r`Q_2\approx117.58\ \mathrm{kvar}`
  ], book + "6 ו־16 · מה יישאר לרשת אחרי השיפור",
    step("מה נשאר קבוע?",
      "במודל מזניחים את הפסדי הקבלים ולכן ההספק הפעיל בשיא נשאר 276 קילוואט. מקדם היעד קובע זווית חדשה.",
      r`\varphi_2=\cos^{-1}(0.92)`),
    step("מהו הגובה החדש במשולש?",
      "כופלים את ההספק הפעיל בטנגנס של הזווית הרצויה. זה הרכיב ההיגבי שמותר להשאיר לרשת בנקודת היעד.",
      r`Q_2=276\tan\varphi_2`,
      r`\approx117.58\,\mathrm{kvar}`));

  add(6, [
    r`Q_{\rm bank}=Q_1-Q_2`,
    r`Q_{\rm bank}=199.3139-117.5755`,
    r`Q_{\rm bank}\approx81.74\ \mathrm{kvar}`
  ], book + "16 · גודל הפיצוי הדרוש",
    step("מה מספקים הקבלים?",
      "הם מקטינים את הרכיב ההיגבי שהרשת צריכה לספק. מסמנים את גודל הפיצוי במספר חיובי ומחסרים אותו מהדרישה ההשראית.",
      r`Q_2=Q_1-Q_{\rm bank}`),
    step("מעבירים אגפים",
      "מחסרים את מה שרוצים להשאיר ממה שיש היום. זו גם נוסחת הפרש הטנגנסים אחרי הוצאת ההספק הפעיל כגורם משותף.",
      r`Q_{\rm bank}=P(\tan\varphi_1-\tan\varphi_2)`,
      r`\approx81.74\,\mathrm{kvar}`));

  add(6, [
    r`4\times20=80<81.74\ \mathrm{kvar}`
  ], "שאלה 6 סעיף ג׳ · גדלי הדרגות המוצעים",
    step("בודקים את המקרה הכי גדול בארבע דרגות",
      "כל דרגה יכולה לספק לכל היותר 20 קילו־ואר מבין הגדלים הנתונים. גם אם נבחר ארבע כאלה נגיע רק ל־80.",
      r`4\cdot20=80`),
    step("מה זה מוכיח?",
      "היעד גדול מ־80. במסגרת האפשרויות הנתונות חייבים לפחות חמש דרגות. עכשיו מחפשים צירוף שעובר את היעד בהפרש קטן.",
      r`80<81.74<82.5`));

  add(6, [
    r`Q_{\rm inst}=2\times20+2\times15+12.5`,
    r`Q_{\rm inst}=\textcolor{#087066}{82.5}\ \mathrm{kvar}`
  ], "שאלה 6 סעיף ג׳ · בחירת חמש דרגות",
    step("כמה חסר אחרי ארבע הדרגות שנבחרו?",
      "שתי דרגות של 20 ושתיים של 15 נותנות יחד 70. מחסרים מהיעד כדי לדעת כמה דרוש מהחמישית.",
      r`81.74-70=11.74\,\mathrm{kvar}`),
    step("משלימים בגודל זמין",
      "דרגה של 12.5 מספיקה. זו בחירה אפשרית. בהמשך בודקים מה יקרה כשכל החמש מחוברות בשיא.",
      r`70+12.5=82.5\,\mathrm{kvar}`));

  add(6, [
    r`Q_{\rm net}=199.3139-\textcolor{#087066}{82.5}`,
    r`Q_{\rm net}\approx116.81\ \mathrm{kvar}`
  ], book + "16 · ההספק ההיגבי בפועל",
    step("מה השתנה אחרי בחירת הדרגות?",
      "הבנק שנבחר מספק 82.5 קילו־ואר. מחסרים את הערך שנבחר מהדרישה בשיא.",
      r`Q_{\rm net}=Q_1-Q_{\rm inst}`),
    step("בודקים את הסימן",
      "נשאר ערך חיובי ולכן בשיא הרשת עדיין רואה עומס השראי. בעומס חלקי הבקר יכול לנתק דרגות.",
      r`199.3139-82.5\approx116.81`));

  add(6, [
    r`PF=\frac{\textcolor{#1d4e89}{276}}{\sqrt{\textcolor{#1d4e89}{276}^2+116.81^2}}\approx0.9209`
  ], book + "6 ו־16 · בדיקת מקדם ההספק החדש",
    step("בונים מחדש את המשולש",
      "הניצב האופקי נשאר 276. האנכי ירד לכ־116.81. מוצאים את היתר בפיתגורס.",
      r`S_{\rm new}=\sqrt{276^2+116.81^2}`),
    step("בודקים את היעד",
      "מחלקים את הניצב האופקי ביתר. התוצאה מעט מעל היעד ועדיין השראית.",
      r`PF=276/S_{\rm new}\approx0.9209`));

  add(6, [
    r`I=\frac{Q}{\sqrt3\,U}`
  ], book + "16 · זרם הקו של דרגה",
    step("מה הקשר להספק המדומה?",
      "לקבל אידיאלי אין רכיב הספק פעיל. גודל ההספק ההיגבי של הדרגה שווה לגודל המדומה שלה.",
      r`Q=\sqrt3 U I`),
    step("מבודדים את זרם הקו",
      "משתמשים במתח השלוב ובהספק התלת־מופעי בוואר. התוצאה היא הזרם במוליך שמזין את הדרגה.",
      r`I=\frac{Q}{\sqrt3 U}`));

  add(6, [
    r`C_\Delta=\frac{Q}{3\cdot2\pi f U^2}`,
    r`Q=3\cdot2\pi f C U_{\rm leg}^2`
  ], book + "16 · קיבול של צלע אחת",
    step("מתחילים מקבל יחיד",
      "זרם הקבל הוא מתח הצלע חלקי ההיגב. כופלים שוב במתח כדי לקבל את גודל ההספק ההיגבי. מכאן מגיע ריבוע המתח.",
      r`I_c=2\pi f C U_{\rm leg}`,
      r`Q_c=U_{\rm leg}I_c`),
    step("מדוע יש שלוש במכנה?",
      "בדרגה יש שלוש צלעות שוות. מחברים את ההספקים ומבודדים את הקיבול של אחת מהן. במשולש כל צלע מקבלת 400 וולט.",
      r`Q=3\cdot2\pi f C U_{\rm leg}^2`,
      r`C=\frac{Q}{3\cdot2\pi f U_{\rm leg}^2}`));

  add(6, [
    r`U_0=\sqrt2\times\textcolor{#1d4e89}{400}\approx565.69\ \mathrm V`
  ], book + "16 · המתח ברגע הניתוק",
    step("מה מייצג 400 וולט?",
      "זה הערך היעיל על צלע במשולש. ברגע הניתוק המתח יכול להיות בשיא הסינוס. לשם בדיקת פריקה בוחרים את המקרה הזה.",
      r`U_{\rm rms}=\hat U/\sqrt2`),
    step("מבודדים את השיא",
      "הכפל בשורש שתיים מעביר מערך יעיל לשיא באותה צלע.",
      r`U_0=400\sqrt2\approx565.69\,\mathrm V`));

  add(6, [
    r`U(t)=U_0 e^{-t/(RC_\Delta)}`
  ], book + "16 · הבסיס לנוסחת נגד הפריקה",
    step("מה מרוקן את הקבל?",
      "לאחר הניתוק הזרם דרך הנגד הוא המתח חלקי ההתנגדות. ככל שהמתח קטן גם הזרם קטן ולכן הירידה הולכת ומאטה.<svg role=\"img\" aria-label=\"המתח דועך מהשיא עד חמישים וולט. נקודת החיתוך קובעת את זמן הפריקה\" viewBox=\"0 0 300 158\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M72 10V127H290\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M72 19C98 75 119 94 157 108C175 113 195 116 219 117.45S263 122 287 123\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M72 117.45H219V127\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"219\" cy=\"117.45\" r=\"4\" fill=\"#19334f\"/><text x=\"34\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">566 V</text><text x=\"39\" y=\"121\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50 V</text><text x=\"219\" y=\"146\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">t₅₀</text><text x=\"282\" y=\"146\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">t</text></svg>",
      r`I=U/R,\qquad \tau=RC_\Delta`),
    step("למה מופיע מעריך שלילי?",
      "בכל פרק זמן השווה לקבוע הזמן נשאר אותו חלק מהמתח הקודם, בערך 37 אחוזים. ברגע אפס כל המתח עדיין על הקבל.",
      r`U(t)=U_0 e^{-t/\tau}`));

  add(6, [
    r`\ln\frac{U_0}{U(t)}=\frac{t}{RC_\Delta}`,
    r`t=RC_\Delta\ln\frac{U_0}{U(t)}`
  ], book + "16 · הוצאת הזמן מהמעריך",
    step("מחלקים במתח ההתחלתי",
      "הלוגריתם הטבעי מבטל את הפעולה המעריכית. במחשבון משתמשים במקש ln.",
      r`U(t)/U_0=e^{-t/(RC_\Delta)}`,
      r`\ln[U(t)/U_0]=-t/(RC_\Delta)`),
    step("למה היחס התהפך?",
      "מינוס לפני לוגריתם הופך את השבר שבתוכו. כופלים בקבוע הזמן ומקבלים זמן חיובי כי מתח ההתחלה גדול ממתח הסיום.",
      r`t=RC_\Delta\ln[U_0/U(t)]`));

  add(6, [
    r`R_{\max}=\frac{t}{C_\Delta\ln(U_0/U_{\rm end})}`
  ], book + "16 · נגד פריקה. תקנות מעגלים סופיים עד 1,000 וולט, תקנה 47, עמ׳ 193",
    step("מתחילים מזמן ההגעה ליעד",
      "בתרגיל בודקים ירידה ל־50 וולט בתוך דקה. הגבול מתקבל כשהמתח מגיע ליעד בדיוק בסוף הזמן.<svg role=\"img\" aria-label=\"המתח דועך מהשיא עד חמישים וולט. נקודת החיתוך קובעת את זמן הפריקה\" viewBox=\"0 0 300 158\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M72 10V127H290\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M72 19C98 75 119 94 157 108C175 113 195 116 219 117.45S263 122 287 123\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M72 117.45H219V127\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"219\" cy=\"117.45\" r=\"4\" fill=\"#19334f\"/><text x=\"34\" y=\"24\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">566 V</text><text x=\"39\" y=\"121\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50 V</text><text x=\"219\" y=\"146\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">t₅₀</text><text x=\"282\" y=\"146\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">t</text></svg>",
      r`t=RC_\Delta\ln(U_0/U_{\rm end})`),
    step("מבודדים התנגדות",
      "מחלקים בקיבול ובלוגריתם. ככל שהנגד גדול יותר הפריקה אטית יותר. לכן בוחרים ערך שאינו עולה על הגבול.",
      r`R_{\max}=\frac{60}{C_\Delta\ln(U_0/50)}`));

  add(6, [
    r`\ln(565.69/50)\approx2.4260`
  ], book + "16 · הגורם המשותף לשלוש בדיקות הפריקה",
    step("מדוע המספר חוזר?",
      "בכל הדרגות אותו מתח התחלתי ואותו יעד. מחלקים וולט בוולט ומקבלים יחס חסר יחידות.",
      r`U_0/U_{\rm end}=400\sqrt2/50`),
    step("מה מקלידים במחשבון?",
      "לוחצים ln ומכניסים את כל המנה לסוגריים. התוצאה אומרת שנדרשים בערך 2.426 קבועי זמן כדי להגיע ליעד.",
      r`\ln(400\sqrt2/50)\approx2.4260`));

  add(6, [
    r`I=\frac{20{,}000}{\sqrt3\times\textcolor{#1d4e89}{400}}\approx 28.87\ \mathrm A`
  ], book + "16 · זרם קו של דרגת 20 קילו־ואר",
    step("ממירים לוואר",
      "לוקחים דרגה אחת, גם אם מותקנות כמה דרגות באותו גודל. כופלים את הנתון באלף.",
      r`Q=20\cdot1000=20000\,\mathrm{var}`),
    step("מחלקים במתח ובשורש שלוש",
      "ההספק ההיגבי של הדרגה האידיאלית שווה בגודלו להספק המדומה. זה זרם הקו לצורך חישוב הענף.",
      r`I=\frac{20000}{\sqrt3\cdot400}\approx28.87\,\mathrm A`));

  add(6, [
    r`C_{\Delta,20}=\frac{20{,}000}{3\times2\pi\times50\times\textcolor{#1d4e89}{400}^2}`,
    r`C_{\Delta,20}\approx132.63\ \mu\mathrm F`
  ], book + "16 · קבל בצלע של דרגת 20 קילו־ואר",
    step("מחלקים את ההספק לשלוש צלעות",
      "כל קבל במשולש מקבל את המתח השלוב המלא. כל אחד מספק שליש מההספק ההיגבי של הדרגה.",
      r`Q_c=20000/3`),
    step("מבודדים את הקיבול",
      "מחלקים בתדירות הזוויתית ובריבוע המתח. התוצאה בפאראד. כופלים במיליון כדי להציג במיקרופאראד.",
      r`C_\Delta=\frac{20000/3}{2\pi\cdot50\cdot400^2}`,
      r`C_\Delta\approx132.63\,\mu\mathrm F`));

  add(6, [
    r`R_{\max}=\frac{60}{132.63\times10^{-6}\times2.4260}`,
    r`R_{\max}\approx186.47\ \mathrm{k\Omega}`
  ], book + "16 · גבול ההתנגדות עבור דרגת 20 קילו־ואר",
    step("משתמשים בקיבול של קבל אחד",
      "לכל קבל מחובר נגד משלו במקביל. ממירים את קיבול הצלע לפאראד. המספר המוצג מעוגל.",
      r`C_\Delta\approx132.63\cdot10^{-6}\,\mathrm F`),
    step("מחשבים את הגבול לדקה",
      "מחלקים 60 שניות בקיבול ובגורם הפריקה. ממירים מאוהם לקילו־אוהם. הבחירה בדוגמה היא 180 קילו־אוהם, מתחת לגבול.",
      r`R_{\max}=\frac{60}{C_\Delta\cdot2.4260}`,
      r`\approx186.47\,\mathrm{k\Omega}`));

  add(6, [
    r`t_{50,20}=R C_\Delta\ln(U_0/50)`,
    r`t_{50,20}=180\times 132.63\times10^{-3}\times2.4260`,
    r`t_{50,20}\approx57.92\ \mathrm s`
  ], book + "16 · זמן הפריקה של דרגת 20 קילו־ואר",
    step("מציבים את הנגד שנבחר בפועל",
      "מכפלת קילו־אוהם במיקרופאראד נותנת אלפית שנייה. מכאן גורם ההמרה בחישוב קבוע הזמן.",
      r`\tau\approx180\cdot132.63\cdot10^{-3}\,\mathrm s`),
    step("כמה זמן עד 50 וולט?",
      "כופלים בלוגריתם של יחס המתחים. הזמן קטן מדקה לפי הערכים הנקובים. בשתי הדרגות הגדולות מתקבל אותו זמן כי מכפלת ההתנגדות בקיבול זהה.",
      r`t_{50}=\tau\ln(400\sqrt2/50)`,
      r`\approx57.92\,\mathrm s`));

  add(6, [
    r`P_R=\frac{\textcolor{#1d4e89}{400}^2}{180\times10^3}\approx0.89\ \mathrm W`
  ], "חוק אוהם והספק בנגד · דרגת 20 קילו־ואר",
    step("באיזה מתח משתמשים לחימום?",
      "כשהדרגה מחוברת, על הנגד שבמקביל לקבל יש 400 וולט יעילים. מציבים את זרם הנגד בנוסחת ההספק.",
      r`I_R=U/R,\quad P_R=UI_R`),
    step("מחשבים לנגד יחיד",
      "ממירים את ההתנגדות לאוהם. מתקבל ההספק הממוצע שמתפתח בנגד אחד בזמן החיבור. בחירת הדירוג בדוגמה משאירה מרווח.",
      r`P_R=\frac{400^2}{180\cdot1000}\approx0.89\,\mathrm W`));

  add(6, [
    r`I=\frac{15{,}000}{\sqrt3\times\textcolor{#1d4e89}{400}}\approx 21.65\ \mathrm A`
  ], book + "16 · זרם קו של דרגת 15 קילו־ואר",
    step("ממירים לוואר",
      "לוקחים דרגה אחת, גם אם מותקנות כמה דרגות באותו גודל. כופלים את הנתון באלף.",
      r`Q=15\cdot1000=15000\,\mathrm{var}`),
    step("מחלקים במתח ובשורש שלוש",
      "ההספק ההיגבי של הדרגה האידיאלית שווה בגודלו להספק המדומה. זה זרם הקו לצורך חישוב הענף.",
      r`I=\frac{15000}{\sqrt3\cdot400}\approx21.65\,\mathrm A`));

  add(6, [
    r`C_\Delta=\frac{15{,}000}{3\times2\pi\times50\times\textcolor{#1d4e89}{400}^2}`,
    r`C_\Delta\approx99.47\ \mu\mathrm F`
  ], book + "16 · קבל בצלע של דרגת 15 קילו־ואר",
    step("מחלקים את ההספק לשלוש צלעות",
      "כל קבל במשולש מקבל את המתח השלוב המלא. כל אחד מספק שליש מההספק ההיגבי של הדרגה.",
      r`Q_c=15000/3`),
    step("מבודדים את הקיבול",
      "מחלקים בתדירות הזוויתית ובריבוע המתח. התוצאה בפאראד. כופלים במיליון כדי להציג במיקרופאראד.",
      r`C_\Delta=\frac{15000/3}{2\pi\cdot50\cdot400^2}`,
      r`C_\Delta\approx99.47\,\mu\mathrm F`));

  add(6, [
    r`R_{\max}=\frac{60}{99.47\times10^{-6}\times2.4260}`,
    r`R_{\max}\approx248.63\ \mathrm{k\Omega}`
  ], book + "16 · גבול ההתנגדות עבור דרגת 15 קילו־ואר",
    step("משתמשים בקיבול של קבל אחד",
      "לכל קבל מחובר נגד משלו במקביל. ממירים את קיבול הצלע לפאראד. המספר המוצג מעוגל.",
      r`C_\Delta\approx99.47\cdot10^{-6}\,\mathrm F`),
    step("מחשבים את הגבול לדקה",
      "מחלקים 60 שניות בקיבול ובגורם הפריקה. ממירים מאוהם לקילו־אוהם. הבחירה בדוגמה היא 240 קילו־אוהם, מתחת לגבול.",
      r`R_{\max}=\frac{60}{C_\Delta\cdot2.4260}`,
      r`\approx248.63\,\mathrm{k\Omega}`));

  add(6, [
    r`t_{50,15}=R C_\Delta\ln(U_0/50)`,
    r`t_{50,15}=240\times 99.47\times10^{-3}\times2.4260`,
    r`t_{50,15}\approx57.92\ \mathrm s`
  ], book + "16 · זמן הפריקה של דרגת 15 קילו־ואר",
    step("מציבים את הנגד שנבחר בפועל",
      "מכפלת קילו־אוהם במיקרופאראד נותנת אלפית שנייה. מכאן גורם ההמרה בחישוב קבוע הזמן.",
      r`\tau\approx240\cdot99.47\cdot10^{-3}\,\mathrm s`),
    step("כמה זמן עד 50 וולט?",
      "כופלים בלוגריתם של יחס המתחים. הזמן קטן מדקה לפי הערכים הנקובים. בשתי הדרגות הגדולות מתקבל אותו זמן כי מכפלת ההתנגדות בקיבול זהה.",
      r`t_{50}=\tau\ln(400\sqrt2/50)`,
      r`\approx57.92\,\mathrm s`));

  add(6, [
    r`P_R=\frac{\textcolor{#1d4e89}{400}^2}{240\times10^3}\approx0.67\ \mathrm W`
  ], "חוק אוהם והספק בנגד · דרגת 15 קילו־ואר",
    step("באיזה מתח משתמשים לחימום?",
      "כשהדרגה מחוברת, על הנגד שבמקביל לקבל יש 400 וולט יעילים. מציבים את זרם הנגד בנוסחת ההספק.",
      r`I_R=U/R,\quad P_R=UI_R`),
    step("מחשבים לנגד יחיד",
      "ממירים את ההתנגדות לאוהם. מתקבל ההספק הממוצע שמתפתח בנגד אחד בזמן החיבור. בחירת הדירוג בדוגמה משאירה מרווח.",
      r`P_R=\frac{400^2}{240\cdot1000}\approx0.67\,\mathrm W`));

  add(6, [
    r`I=\frac{12{,}500}{\sqrt3\times\textcolor{#1d4e89}{400}}\approx 18.04\ \mathrm A`
  ], book + "16 · זרם קו של דרגת 12.5 קילו־ואר",
    step("ממירים לוואר",
      "לוקחים דרגה אחת, גם אם מותקנות כמה דרגות באותו גודל. כופלים את הנתון באלף.",
      r`Q=12.5\cdot1000=12500\,\mathrm{var}`),
    step("מחלקים במתח ובשורש שלוש",
      "ההספק ההיגבי של הדרגה האידיאלית שווה בגודלו להספק המדומה. זה זרם הקו לצורך חישוב הענף.",
      r`I=\frac{12500}{\sqrt3\cdot400}\approx18.04\,\mathrm A`));

  add(6, [
    r`C_\Delta=\frac{12{,}500}{3\times2\pi\times50\times\textcolor{#1d4e89}{400}^2}`,
    r`C_\Delta\approx82.89\ \mu\mathrm F`
  ], book + "16 · קבל בצלע של דרגת 12.5 קילו־ואר",
    step("מחלקים את ההספק לשלוש צלעות",
      "כל קבל במשולש מקבל את המתח השלוב המלא. כל אחד מספק שליש מההספק ההיגבי של הדרגה.",
      r`Q_c=12500/3`),
    step("מבודדים את הקיבול",
      "מחלקים בתדירות הזוויתית ובריבוע המתח. התוצאה בפאראד. כופלים במיליון כדי להציג במיקרופאראד.",
      r`C_\Delta=\frac{12500/3}{2\pi\cdot50\cdot400^2}`,
      r`C_\Delta\approx82.89\,\mu\mathrm F`));

  add(6, [
    r`R_{\max}=\frac{60}{82.89\times10^{-6}\times2.4260}`,
    r`R_{\max}\approx298.36\ \mathrm{k\Omega}`
  ], book + "16 · גבול ההתנגדות עבור דרגת 12.5 קילו־ואר",
    step("משתמשים בקיבול של קבל אחד",
      "לכל קבל מחובר נגד משלו במקביל. ממירים את קיבול הצלע לפאראד. המספר המוצג מעוגל.",
      r`C_\Delta\approx82.89\cdot10^{-6}\,\mathrm F`),
    step("מחשבים את הגבול לדקה",
      "מחלקים 60 שניות בקיבול ובגורם הפריקה. ממירים מאוהם לקילו־אוהם. הבחירה בדוגמה היא 270 קילו־אוהם, מתחת לגבול.",
      r`R_{\max}=\frac{60}{C_\Delta\cdot2.4260}`,
      r`\approx298.36\,\mathrm{k\Omega}`));

  add(6, [
    r`t_{50,12.5}=R C_\Delta\ln(U_0/50)`,
    r`t_{50,12.5}=270\times 82.89\times10^{-3}\times2.4260`,
    r`t_{50,12.5}\approx54.30\ \mathrm s`
  ], book + "16 · זמן הפריקה של דרגת 12.5 קילו־ואר",
    step("מציבים את הנגד שנבחר בפועל",
      "מכפלת קילו־אוהם במיקרופאראד נותנת אלפית שנייה. מכאן גורם ההמרה בחישוב קבוע הזמן.",
      r`\tau\approx270\cdot82.89\cdot10^{-3}\,\mathrm s`),
    step("כמה זמן עד 50 וולט?",
      "כופלים בלוגריתם של יחס המתחים. הזמן קטן מדקה לפי הערכים הנקובים.",
      r`t_{50}=\tau\ln(400\sqrt2/50)`,
      r`\approx54.30\,\mathrm s`));

  add(6, [
    r`P_R=\frac{\textcolor{#1d4e89}{400}^2}{270\times10^3}\approx0.59\ \mathrm W`
  ], "חוק אוהם והספק בנגד · דרגת 12.5 קילו־ואר",
    step("באיזה מתח משתמשים לחימום?",
      "כשהדרגה מחוברת, על הנגד שבמקביל לקבל יש 400 וולט יעילים. מציבים את זרם הנגד בנוסחת ההספק.",
      r`I_R=U/R,\quad P_R=UI_R`),
    step("מחשבים לנגד יחיד",
      "ממירים את ההתנגדות לאוהם. מתקבל ההספק הממוצע שמתפתח בנגד אחד בזמן החיבור. בחירת הדירוג בדוגמה משאירה מרווח.",
      r`P_R=\frac{400^2}{270\cdot1000}\approx0.59\,\mathrm W`));

  add(6, [
    r`52\times0.95=49.4<50\ \mathrm A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 90.7 עמ׳ 395, טבלה 1 עמ׳ 380 וטבלה 4 הערה 2 עמ׳ 382",
    step("בודקים חתך של 6 ממ״ר",
      "לפי הנחות הדוגמה קוראים בעמודת נחושת תלת־מופעית 52 אמפר. באוויר של 40 מעלות ובידוד 90 המקדם 0.95. המרווח שהונח מאפשר מקדם קיבוץ אחת.",
      r`I'_z=52\cdot0.95=49.4\,\mathrm A`),
    step("למה עלו לחתך הבא?",
      "בדוגמה בחרו שהזרם המתוקן יספיק גם לדירוג המבטח של 50 אמפר. החתך הבא בטבלה עומד ביעד הזה. החלופה לפי זרם הקבל מוסברת בהמשך.",
      r`72\cdot0.95=68.4\,\mathrm A`));

  add(6, [
    r`31\times0.95=29.45<32\ \mathrm A`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 90.7 עמ׳ 395, טבלה 1 עמ׳ 380 וטבלה 4 הערה 2 עמ׳ 382",
    step("בודקים חתך של 2.5 ממ״ר",
      "בעמודת נחושת תלת־מופעית קוראים 31 אמפר. לפי הנחות החום והמרווח בדוגמה כופלים ב־0.95 ובאחת.",
      r`I'_z=31\cdot0.95=29.45\,\mathrm A`),
    step("משווים ליעד הבחירה בדוגמה",
      "עבור מבטח 32 אמפר נבחר כאן חתך שיכול לשאת גם את דירוג המבטח. ב־4 ממ״ר קוראים 40 אמפר לפני תיקון. בהמשך נבדקת חלופה לפי זרם הקבל.",
      r`40\cdot0.95=38\,\mathrm A`));

  add(6, [
    r`2.5\ \mathrm{mm^2}:\ 29.45>28.87>21.65\ \mathrm A`
  ], "תקנות מעגלים סופיים עד 1,000 וולט, תקנה 46(ב), עמ׳ 193. תקנות העמסה והגנה, טבלה 90.7 עמ׳ 395",
    step("מה משווים בחלופה הזאת?",
      "בודקים את העמסת המוליך לפי זרם הקבל. ל־2.5 ממ״ר בנחושת תלת־מופעית מתקבלים בתנאי הדוגמה 29.45 אמפר לאחר תיקון.",
      r`31\cdot0.95=29.45`),
    step("למה שני זרמים בשורה אחת?",
      "אלה שני ענפים נפרדים. כל זרם נמוך מהזרם המותר למוליך שלו. עדיין צריך לבדוק הגנה בקצר בעזרת נתוני התקלה והמבטח.",
      r`28.87<29.45,\quad21.65<29.45`));

  add(6, [
    r`1.5\ \mathrm{mm^2}:\ 22\times0.95=20.9\ \mathrm A`,
    r`20.9>18.04\ \mathrm A`
  ], "תקנות מעגלים סופיים עד 1,000 וולט, תקנה 46(ב), עמ׳ 193. תקנות העמסה והגנה, טבלה 90.7 עמ׳ 395",
    step("בודקים את הדרגה הקטנה",
      "בחלופה לפי זרם הקבל בודקים חתך של 1.5 ממ״ר. בשורת החתך ובעמודת נחושת תלת־מופעית קוראים 22 אמפר ומתקנים לפי הנחות הדוגמה.",
      r`22\cdot0.95=20.9\,\mathrm A`),
    step("משווים לזרם הענף",
      "התוצאה מספיקה לזרם העבודה של דרגת 12.5 קילו־ואר. בדיקה זו לבדה אינה קובעת שהמוליך מוגן בקצר.",
      r`18.04<20.9`));

  add(6, [
    r`U_\Delta=\textcolor{#1d4e89}{400}\ \mathrm V`,
    r`U_Y=\textcolor{#1d4e89}{400}/\sqrt3\approx230.94\ \mathrm V`
  ], book + "16 · מתח על קבל בכוכב ובמשולש",
    step("משולש",
      "כל צלע מחברת ישירות שני מוליכי מופע. לכן הקבל רואה את מלוא המתח השלוב.",
      r`U_\Delta=400\,\mathrm V`),
    step("כוכב מאוזן",
      "כל קבל מחובר בין מופע למרכז הכוכב. המתח השלוב הוא הפרש של שני מתחי מופע בזווית 120 מעלות ולכן גדול מהם פי שורש שלוש.",
      r`U_Y=400/\sqrt3\approx230.94\,\mathrm V`));

  add(6, [
    r`C_\Delta=\frac{20{,}000}{3\times2\pi\times50\times\textcolor{#1d4e89}{400}^2}`,
    r`C_\Delta\approx132.63\ \mu\mathrm F`
  ], book + "16 · נקודת ההשוואה במשולש",
    step("שומרים על דרגה של 20 קילו־ואר",
      "שלושה קבלים זהים חולקים את ההספק. כל אחד נמצא בין שני מופעים ומקבל 400 וולט.",
      r`Q_c=20000/3`),
    step("מחשבים קיבול לצלע",
      "מחלקים את הספק הצלע בתדירות הזוויתית ובריבוע מתח הצלע. זה הערך שאליו משווים את הכוכב.",
      r`C_\Delta=\frac{20000/3}{2\pi\cdot50\cdot400^2}`,
      r`\approx132.63\,\mu\mathrm F`));

  add(6, [
    r`C_Y=\frac{20{,}000}{3\times2\pi\times50\times(\textcolor{#1d4e89}{400}/\sqrt3)^2}`,
    r`C_Y\approx397.89\ \mu\mathrm F=3C_\Delta`
  ], book + "16 · שמירת אותו הספק בכוכב",
    step("מה קטן פי שלושה?",
      "בכוכב המתח קטן פי שורש שלוש. בנוסחת ההספק המתח מופיע בריבוע ולכן גורם המתח קטן פי שלושה.",
      r`U_Y^2=U_\Delta^2/3`),
    step("איך מפצים על הירידה?",
      "כדי לשמור על אותו הספק באותו תדר מגדילים את הקיבול בכל ענף פי שלושה.",
      r`C_Y U_Y^2=C_\Delta U_\Delta^2`,
      r`C_Y=3C_\Delta\approx397.89\,\mu\mathrm F`));

  add(6, [
    r`Q_Y=20/3\approx6.67\ \mathrm{kvar}`
  ], book + "16 · חיבור אותם קבלים בכוכב",
    step("מה נשאר קבוע הפעם?",
      "הקיבול והתדר קבועים. בחלוקת ההספקים הם מצטמצמים ונשאר רק יחס המתחים בריבוע.",
      r`\frac{Q_Y}{Q_\Delta}=\left(\frac{U_Y}{U_\Delta}\right)^2`),
    step("מחשבים את ההספק החדש",
      "המתח קטן פי שורש שלוש ולכן ההספק קטן פי שלושה. זה ההספק של הדרגה כולה.",
      r`Q_Y=20/3\approx6.67\,\mathrm{kvar}`));

  add(7, [
    r`I_b=I_n=\frac{S_n}{\sqrt3 U_n}=\frac{800000}{\sqrt3\cdot400}`,
    r`=1154.70\,\mathrm A`
  ], book + "20 · זרם השנאי בעומס נקוב",
    step("למה משתמשים בהספק המדומה?",
      "השנאי מדורג ב־800 קו״א. זה כבר ההספק המדומה של שלושת המופעים. בחישוב לעומס מלא זרם התכנון הוא הזרם הנקוב.",
      r`S_n=\sqrt3 U_n I_n`),
    step("מבודדים זרם בצד 400 וולט",
      "ממירים קו״א לוולט־אמפר ומחלקים בשורש שלוש ובמתח השלוב. זה הזרם הכולל בכל מופע לפני החלוקה לכבלים.",
      r`I_n=\frac{800000}{\sqrt3\cdot400}\approx1154.70\,\mathrm A`));

  add(7, [
    r`I'_z=n I_z C_1 C_4`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), שיטה י״ד עמ׳ 398, טבלאות 90.7, 1 ו־4 בעמ׳ 395, 380 ו־382",
    step("מתחילים בכבל אחד",
      "במגש מחורר, בשורת 150 ממ״ר ובעמודת נחושת תלת־מופעית בטבלה 90.7, קוראים 383 אמפר. לאוויר 40 מעלות ובידוד 90 טבלה 1 נותנת 0.95.",
      r`I'_{\rm one}=383\cdot0.95\cdot C_4`),
    step("עוברים לכל הכבלים",
      "מניחים כבלים זהים וצמודים בשכבה אחת עם חלוקה שווה. בכל ניסיון קוראים מחדש את מקדם הקיבוץ בטבלה 4, שורה 4, בעמודת מספר הכבלים.",
      r`I'_z=nI'_{\rm one}`));

  add(7, [
    r`3\cdot383\cdot0.95=1091.55<1154.70`,
    r`4\cdot383\cdot0.95\cdot\textcolor{#1d4e89}{0.77}=1120.66`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 4 עמ׳ 382 וטבלה 90.7 עמ׳ 395",
    step("למה מדלגים על מקדם הקיבוץ בשלושה?",
      "גם בגבול המיטיב שבו המקדם אחת, שלושה כבלים אינם מגיעים לזרם התכנון. קיבוץ רק יקטין את הזרם המותר.",
      r`3\cdot383\cdot0.95=1091.55`),
    step("ומה עם ארבעה?",
      "בשורה 4 למגש מחורר ובעמודת ארבעה צמודים המקדם 0.77. הזרם המותר הכולל עדיין קטן מ־1154.70 אמפר.",
      r`4\cdot383\cdot0.95\cdot0.77`,
      r`\approx1120.66\,\mathrm A`));

  add(7, [
    r`5\cdot383\cdot0.95\cdot\textcolor{#087066}{0.75}=1364.44`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), טבלה 4 עמ׳ 382 ותקנה 8 עמ׳ 374–375",
    step("מה משתנה בכבל החמישי?",
      "בעמודת חמישה כבלים בשורה 4 המקדם יורד ל־0.75. כל כבל יכול לשאת מעט פחות, אבל יש עוד מסלול זרם.",
      r`I'_{\rm one}=383\cdot0.95\cdot0.75`,
      r`=272.8875\,\mathrm A`),
    step("בודקים גם בכיוון ההפוך",
      "בהנחת חלוקה שווה כל כבל נושא כחמישית מזרם התכנון, פחות מהזרם המותר. חמישה הם המספר הראשון שעובר בהנחות האלה.",
      r`1154.70/5\approx230.94\,\mathrm A`,
      r`5\cdot272.8875=1364.4375\,\mathrm A`));

  add(7, [
    r`I_b\le I_r\le I'_z`,
    r`1154.70\le1250\le1364.44`
  ], rules,
    step("מהו הגבול התחתון?",
      "כוונון ההגנה לעומס יתר צריך להספיק לזרם העבודה המתוכנן. כאן זה זרם השנאי בעומס מלא.",
      r`I_b\le I_r`),
    step("מהו הגבול העליון?",
      "הכוונון צריך להיות לכל היותר הזרם המותר אחרי תיקוני ההעמסה. 1250 אמפר נמצא בין הגבולות אם הכוונון זמין. נותר לבדוק את זרם ההפעלה ואת תנאי מיקום ההגנה.",
      r`1154.70\le1250\le1364.44`));

  add(7, [
    r`I_2=1.3\cdot1250=1625\,\mathrm A`
  ], rules,
    step("מה ההבדל בין שני הזרמים?",
      "הכוונון הוא 1250 אמפר. בתנאי השני משתמשים בזרם שמבטיח פעולה בזמן המוסכם לפי סוג המבטח. למפסק שבחישוב נלקח המקדם 1.3.",
      r`I_2=1.3I_r`),
    step("מציבים את הכוונון",
      "זה הערך שמשווים לגבול החימום של הכבלים בבדיקת עומס יתר.",
      r`I_2=1.3\cdot1250=1625\,\mathrm A`));

  add(7, [
    r`\begin{aligned}1.45I'_z&=1.45\cdot1364.4375\\&\approx1978.43\,\mathrm A\end{aligned}`,
    r`1625<1978.43`
  ], rules,
    step("מאיפה מגיע 1.45?",
      "זה המקדם בתנאי השני בתקנה. כופלים בו את הזרם המותר המתוקן של הכבלים. משתמשים בערך לפני עיגול.",
      r`I_2\le1.45I'_z`,
      r`1.45\cdot1364.4375\approx1978.43`),
    step("בודקים את המפסק",
      "זרם ההפעלה המחושב נמוך מהגבול. להסתמכות על מפסק בסוף הקו צריך לקיים גם את תנאי המיקום בתקנה 6(ז), עמ׳ 374.",
      r`1625<1978.43`));

  add(7, [
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`Z_{TR}=\frac{6\cdot400^2}{100\cdot800000}=0.012\,\Omega`
  ], book + "12 · מתח הקצר לפי דף ההבהרות בעמ׳ 12 בשאלון",
    step("מה מסמנים הגדלים?",
      "בניסוי קצר בודקים איזה אחוז מהמתח הנקוב דרוש כדי להעביר זרם נקוב. מכניסים את המספר שבאחוזים למונה. המכנה כבר כולל חלוקה במאה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`),
    step("מה עושים כשפרטי השאלה סותרים את השרטוט?",
      "דף ההבהרות קובע שמתח הקצר הוא 6%. משתמשים במתח המשני בוולט ובהספק הנקוב בוולט־אמפר ומקבלים אוהם.",
      r`Z_{TR}=\frac{6\cdot400^2}{100\cdot800000}=0.012\,\Omega`));

  add(7, [
    r`\begin{gathered}X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\X_{TR}\approx\sqrt{0.012^2-0^2}\\=0.012\,\Omega=12\,\mathrm{m\Omega}\end{gathered}`
  ], book + "12 · מעבר מגודל העכבה להיגב",
    step("מה נותר אם מזניחים התנגדות?",
      "גודל העכבה הוא היתר במשולש העכבות. כאשר ההתנגדות זניחה, אורך הניצב ההיגבי שווה בקירוב לגודל העכבה.",
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
      r`R_{TR}\approx0\ \Rightarrow\ X_{TR}\approx Z_{TR}`),
    step("איך מחברים לכבל?",
      "ממירים את תוצאת השנאי למיליאוהם. את ההיגב מחברים להיגב הכבל, ורק אז מחשבים את גודל העכבה הכוללת.",
      r`X_{TR}\approx\sqrt{0.012^2-0^2}`,
      r`0.012\,\Omega=12\,\mathrm{m\Omega}`));

  add(7, [
    r`R_c=\frac{\rho L}{nA}\cdot1000=\frac{\tfrac{1}{57}\cdot40\cdot1000}{5\cdot150}`,
    r`\approx0.936\,\mathrm{m}\Omega`
  ], book + "6 ו־13 · התנגדות כבלים במקביל",
    step("מחשבים מוליך בכיוון אחד",
      "כופלים את ההתנגדות הסגולית באורך במטרים ומחלקים בחתך בממ״ר. לכל כבל מוליך אחד של המופע הנבדק.",
      r`R_1=\rho L/A`),
    step("מחלקים בחמישה",
      "חמישה מוליכים זהים במקביל שקולים לחתך גדול פי חמישה. הכפל באלף ממיר מאוהם למילי־אוהם.",
      r`R_c=1000\frac{\tfrac{1}{57}\cdot40}{5\cdot150}`,
      r`\approx0.936\,\mathrm{m\Omega}`));

  add(7, [
    r`\begin{aligned}X_c&=\frac{0.12\cdot0.040}{5}\cdot1000\\&=0.960\,\mathrm{m}\Omega\end{aligned}`
  ], book + "13 · היגב הכבלים",
    step("מתאימים יחידות לאורך",
      "ההיגב נתון באוהם לקילומטר. ארבעים מטר הם 0.040 קילומטר. מחשבים כבל יחיד.",
      r`X_1=0.12\cdot0.040\,\Omega`),
    step("מחלקים במספר המסלולים",
      "במודל של חמישה מסלולים זהים מזניחים צימוד הדדי. ממירים למילי־אוהם.",
      r`X_c=1000X_1/5=0.960\,\mathrm{m\Omega}`));

  add(7, [
    r`Z_C=\sqrt{0.936^2+(12+0.960)^2}`,
    r`=12.994\,\mathrm{m}\Omega`
  ], book + "11–13 · העכבה עד הלוח בקצר תלת־מופעי",
    step("מחברים רכיבים מאותו סוג",
      "בהנחת מקור קשיח והתנגדות שנאי זניחה, ההתנגדות באה מהכבל. ההיגב כולל את השנאי ואת הכבל בטור, במילי־אוהם.",
      r`R\approx0.936,\quad X=12+0.960`),
    step("מוצאים גודל בפיתגורס",
      "הרכיב הממשי והמדומה ניצבים זה לזה. מחברים את הריבועים ואז מוציאים שורש.",
      r`Z_C=\sqrt{R^2+X^2}\approx12.994\,\mathrm{m\Omega}`));

  add(7, [
    r`I_{k,\max}=\frac{1.1U}{\sqrt3 Z_C}=\frac{1.1\cdot400}{\sqrt3\cdot12.994}`,
    r`=19.55\,\mathrm{kA}`
  ], book + "11 · קצר מרבי. תקנות העמסה והגנה, תקנה 9(ב), עמ׳ 375",
    step("מדוע מגדילים את המתח?",
      "לבדיקת כושר הפסקה מחפשים זרם גבוה. בחישוב הבחינה לוקחים מקדם מתח מרבי 1.1 וממירים ממתח שלוב למתח מופע.",
      r`U_{\phi,\max}=1.1\cdot400/\sqrt3`),
    step("חוק אוהם עד הלוח",
      "מחלקים בעכבה למופע עד נקודת התקלה. וולט חלקי מילי־אוהם נותנים קילו־אמפר. הערך שייך למיקום הלוח ולהנחות המקור שבפתרון.",
      r`I_{k,\max}=U_{\phi,\max}/Z_C`,
      r`\approx19.55\,\mathrm{kA}`));

  add(7, [
    r`R_s=2\cdot0.93567\ldots\approx1.871\,\mathrm{m}\Omega`,
    r`X_s=12+2\cdot0.960=13.92\,\mathrm{m}\Omega`
  ], book + "11–13 · לולאת קצר בין מופע לאפס",
    step("למה הכבל נספר פעמיים?",
      "הזרם יוצא במופע וחוזר באפס. מניחים אותה עכבה בשני הכיוונים. מכפילים את ערך ההתנגדות המלא ורק בסוף מעגלים במילי־אוהם.",
      r`R_s=2R_c\approx1.871`),
    step("ומה עם השנאי?",
      "עכבת המקור השקולה של השנאי כבר מתייחסת למופע ומופיעה פעם אחת. רק היגב הכבל מוכפל.",
      r`X_s=12+2\cdot0.960=13.92`));

  add(7, [
    r`Z_s=\sqrt{1.871^2+13.92^2}=14.045\,\mathrm{m}\Omega`,
    r`I_{k,\min}=\frac{0.9\cdot400/\sqrt3}{14.045}=14.8\,\mathrm{kA}`
  ], book + "11 · אומדן קצר מזערי",
    step("מחשבים את גודל עכבת הלולאה",
      "מחברים בפיתגורס את ההתנגדות וההיגב של המסלול המלא. כל הערכים במילי־אוהם.",
      r`Z_s=\sqrt{R_s^2+X_s^2}\approx14.045`),
    step("למה הפעם 0.9?",
      "לבדיקת זמן הניתוק מחפשים זרם קטן. במודל הבחינה מציבים מתח מופע מופחת ומחלקים בעכבת הלולאה. בפועל גם חימום המוליכים ועכבת המקור משפיעים.",
      r`I_{k,\min}=\frac{0.9\cdot400/\sqrt3}{Z_s}`,
      r`\approx14.8\,\mathrm{kA}`));

  add(7, [
    r`I_{one}=14800/5=2960\,\mathrm A`
  ], "חוק הזרמים של קירכהוף · חלוקה שווה בין כבלים זהים",
    step("איזה זרם רואה הנתיך?",
      "הנתיך המשותף רואה את כל זרם התקלה. לכן קוראים את האופיין שלו ב־14.8 קילו־אמפר.",
      r`I_F=\sum_{m=1}^{5}I_m`),
    step("איזה זרם מחמם מוליך יחיד?",
      "בהנחת עכבות שוות כל מוליך נושא חמישית. ממירים לאמפר כדי להציב בנוסחת העמידות של חתך יחיד.",
      r`I_{\rm one}\approx14800/5=2960\,\mathrm A`));

  add(7, [
    r`t_{th}=(kS/I_{one})^2`,
    r`=(143\cdot150/2960)^2=52.5\,\mathrm s`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10 וטבלת k, עמ׳ 375–376",
    step("מתחילים מגבול החימום",
      "בבדיקה התרמית משווים את מכפלת ריבוע הזרם בזמן לגבול של מוליך אחד. בטבלת המקדם בוחרים נחושת ובידוד 90 מעלות ומקבלים 143.",
      r`I^2t=(kS)^2`),
    step("מבודדים את הזמן",
      "מחלקים בריבוע הזרם של אותו מוליך. 52.5 שניות היא תוצאת הביטוי בלבד. בבדיקת הניתוק חלה גם מגבלת חמש שניות.",
      r`t_{\rm th}=\left(\frac{143\cdot150}{2960}\right)^2`,
      r`\approx52.5\,\mathrm s`));

  add(7, [
    r`0.3<\min(5,52.5)=5\,\mathrm s`
  ], "תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 10, עמ׳ 375–376 ואופיין הנתיך בשאלון",
    step("מה קוראים מהגרף?",
      "לפי ההבהרה משתמשים בעקומה האמצעית לנתיך 1250 אמפר. עולים מהזרם הכולל 14.8 קילו־אמפר עד העקומה ופונים לציר הזמן. הקריאה מקורבת.",
      r`t_F\approx0.3\,\mathrm s`),
    step("למה לוקחים את הקטן?",
      "צריך לעמוד גם בגבול החימום וגם במגבלת הזמן. כאן חמש שניות הן הגבול הקובע. הבדיקה מתייחסת לזרם שנבדק. בקצרים מהירים נדרשת גם בדיקת אנרגיית המעבר לפי תקנה 10(ב).",
      r`0.3<\min(5,52.5)=5`));

  add(7, [
    r`I_{2,F}=1.6\cdot1250=2000\,\mathrm A`,
    r`2000>1.45I'_z\approx1978.43\,\mathrm A`
  ], rules,
    step("מה משתנה כשבודקים את הנתיך?",
      "בבדיקת עומס יתר לנתיך בדירוג הזה משתמשים במקדם 1.6. הזרם המותר בכבלים נשאר כפי שחושב למפסק.",
      r`I_{2,F}=1.6\cdot1250=2000\,\mathrm A`),
    step("בודקים את התנאי השני",
      "זרם ההפעלה גדול מהגבול. לכן הנתיך לבדו אינו מספיק לעומס יתר בהנחות השאלה, גם אם זמן הניתוק בקצר שנבדק מתאים.",
      r`2000>1.45\cdot1364.4375`));

  add(8, [
    r`U_{ph}=400/\sqrt3=230.94\,\mathrm V`
  ], book + "3 · מתח מופע. הבהרת התקלה בעמ׳ 12 בשאלון",
    step("מה סוג התקלה?",
      "מופע אחד נוגע בגוף המתכתי. מסלול החזרה הוא דרך האדמה לנקודת הכוכב. לכן המתח המניע את הלולאה הוא מתח מופע."),
    step("מאיפה מגיע שורש שלוש?",
      "המתח השלוב הוא הפרש בין שני מתחי מופע שווים בהפרש זווית של 120 מעלות. גודלו פי שורש שלוש מגודל מתח מופע אחד.",
      r`U_\phi=400/\sqrt3\approx230.94\,\mathrm V`));

  add(8, [
    r`U_{R_0}=U_{ph}-\textcolor{#1d4e89}{U_t}=230.94-\textcolor{#1d4e89}{50}`,
    r`=180.94\,\mathrm V`
  ], "חוק המתחים של קירכהוף · מודל התקלה בשאלה 8",
    step("מהו מתח המגע במודל?",
      "מזניחים את שאר העכבות ואת זרם האדם. הגוף מחובר להארקה המקומית ולכן המתח עליה הוא מתח המגע ביחס לאדמה רחוקה.<svg role=\"img\" aria-label=\"במודל השאלה שני נגדי ההארקה בטור. אותו זרם עובר בשניהם\" viewBox=\"0 0 300 106\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M13 47H47M119 47H178M250 47H287M149 47V59M135 59H163M140 64H158M145 69H153\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M47 32H119V62H47Z\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M178 32H250V62H178Z\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"149\" cy=\"47\" r=\"4\" fill=\"#19334f\"/><text x=\"83\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50 V</text><text x=\"214\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">180.94 V</text><text x=\"83\" y=\"52\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">RG</text><text x=\"214\" y=\"52\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R₀ = 5 Ω</text><text x=\"147\" y=\"94\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50 + 180.94 = 230.94 V</text></svg>",
      r`U_\phi=U_t+U_{R_0}`),
    step("למה מחסרים 50?",
      "מחפשים את המקרה הגבולי שבו מתח המגע מגיע בדיוק לערך שבשאלה. יתר מתח המופע נופל על הארקת המקור.",
      r`U_{R_0}=230.94-50=180.94\,\mathrm V`));

  add(8, [
    r`I_f=\frac{U_{R_0}}{\textcolor{#087066}{R_0}}=\frac{180.94}{\textcolor{#087066}{5}}=36.188\,\mathrm A`
  ], "חוק אוהם · הארקת המקור בשאלה 8",
    step("מתחילים מההתנגדות הידועה",
      "על הארקת המקור, שערכה חמישה אוהם, נותרו כ־180.94 וולט. מחלקים את המתח על אותה התנגדות בערכה.",
      r`I_f=U_{R_0}/R_0`),
    step("למה זה גם זרם התקלה?",
      "במודל שתי ההארקות בטור ואין הסתעפות. אותו זרם עובר גם בהתנגדות המקומית שאותה מחפשים.",
      r`I_f\approx180.94/5=36.188\,\mathrm A`));

  add(8, [
    r`R_{G,\max}=\frac{\textcolor{#1d4e89}{U_t}}{I_f}=\frac{\textcolor{#1d4e89}{50}}{36.188}\approx1.382\,\Omega`
  ], "חוק אוהם · גבול מתח המגע בשאלה 8",
    step("עוברים להארקה המקומית",
      "כעת יודעים את הזרם המשותף. על ההארקה המקומית מציבים את מתח המגע הגבולי ומחלקים באותו זרם.<svg role=\"img\" aria-label=\"במודל השאלה שני נגדי ההארקה בטור. אותו זרם עובר בשניהם\" viewBox=\"0 0 300 106\" direction=\"ltr\" style=\"display:block;width:100%;max-width:330px;height:auto;background:white;margin:.65em auto\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M13 47H47M119 47H178M250 47H287M149 47V59M135 59H163M140 64H158M145 69H153\" fill=\"none\" stroke=\"#213d59\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M47 32H119V62H47Z\" fill=\"none\" stroke=\"#007465\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M178 32H250V62H178Z\" fill=\"none\" stroke=\"#a04613\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"149\" cy=\"47\" r=\"4\" fill=\"#19334f\"/><text x=\"83\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50 V</text><text x=\"214\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">180.94 V</text><text x=\"83\" y=\"52\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">RG</text><text x=\"214\" y=\"52\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">R₀ = 5 Ω</text><text x=\"147\" y=\"94\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-size=\"16\" fill=\"#132f49\">50 + 180.94 = 230.94 V</text></svg>",
      r`R_G=U_t/I_f\approx50/36.188`),
    step("למה זו התנגדות מרבית?",
      "ככל שההתנגדות המקומית גדלה, חלק גדול יותר ממתח המופע נופל עליה. התוצאה היא גבול מתמטי לפי השאלה. בדיקת הגנה מלאה כוללת גם את תנאי הניתוק.",
      r`R_{G,\max}\approx1.382\,\Omega`));

  add(8, [
    r`I_f=\frac{230.94}{5+R_G},\qquad U_t=I_fR_G`
  ], "מחלק מתח בשתי התנגדויות בטור · בדיקת שאלה 8",
    step("בודקים מהכיוון ההפוך",
      "מחברים את שתי התנגדויות ההארקה בטור ומחלקים בהן את מתח המופע. מכפילים את הזרם בהתנגדות המקומית בלבד.",
      r`I_f=\frac{U_\phi}{5+R_G}`,
      r`U_t=U_\phi\frac{R_G}{5+R_G}`),
    step("מציבים בחזרה",
      "עבור הערך שחושב מקבלים בקירוב 50 וולט. שומרים את התוצאה המלאה כשבודקים גבול כי עיגול כלפי מעלה עלול לעבור אותו.",
      r`230.94\frac{1.382}{5+1.382}\approx50\,\mathrm V`));

  return papers;
}
