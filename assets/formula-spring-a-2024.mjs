// Questionnaire 90624, Spring A 2024. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function springA24Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2024-spring-a-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`X_g=\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_k}}`,
    r`X_g=\frac{\textcolor{#1d4e89}{400}^2}{\textcolor{#087066}{500000}}`,
    r`=0.320\ \mathrm{m\Omega}`
  ], book + "3, 12 · עכבת הרשת בצד הנמוך",
    step("מתחילים מזרם הקצר",
      "מייחסים את הרשת לצד 400 וולט. ההספק תלת־מופעי ולכן מחשבים זרם לפי המתח השלוב.",
      r`I_k=S_k/(\sqrt3 U)`),
    step("חוק אוהם למופע אחד",
      "מחלקים את מתח המופע בזרם. שני השורשים מצטמצמים. מזניחים התנגדות רשת, ולכן העכבה היא היגבית.",
      r`X_g=\frac{U/\sqrt3}{I_k}=\frac{U^2}{S_k}`,
      r`\frac{400^2}{500\cdot10^6}=0.00032\,\Omega`));

  add(1, [
    r`|Z_T|=\frac{\textcolor{#733b94}{u_k\%}}{100}\cdot\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_n}}`,
    r`|Z_T|=\frac{\textcolor{#733b94}{7.5}}{100}\cdot\frac{\textcolor{#1d4e89}{400}^2}{\textcolor{#087066}{5000}}`,
    r`=2.400\ \mathrm{m\Omega}`
  ], book + "3, 12 · מתח קצר של שנאי",
    step("מוצאים קודם זרם נקוב",
      "בניסוי קצר מספיקים 7.5% מהמתח הנקוב כדי להזרים זרם נקוב.",
      r`I_n=\frac{5\cdot10^6}{\sqrt3\cdot400}`,
      r`U_{k,ph}=0.075\frac{400}{\sqrt3}`),
    step("מחלקים לפי חוק אוהם",
      "מציבים את הזרם ואת מתח הקצר למופע. כך מתקבל ריבוע המתח.",
      r`Z_T^{\rm mag}=\frac{U_{k,ph}}{I_n}`,
      r`=0.075\frac{400^2}{5\cdot10^6}=2.4\,\mathrm{m\Omega}`));

  add(1, [
    r`R_T=\frac{\textcolor{#733b94}{\Delta P_{Cu}}\cdot \textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_n}^2}`,
    r`R_T=\frac{\textcolor{#733b94}{27}\cdot \textcolor{#1d4e89}{400}^2}{\textcolor{#087066}{5000}^2}`,
    r`=0.1728\ \mathrm{m\Omega}`
  ], book + "9, 12 · הפסדי נחושת בזרם נקוב",
    step("איזה הפסד מחמם את הליפופים?",
      "לוקחים את 27 הקילוואט של הנחושת. מחלקים בשלוש כי מבקשים התנגדות של מופע יחיד.",
      r`R_T=\frac{\Delta P_{Cu}}{3I_n^2}`),
    step("מציבים את הזרם הנקוב",
      "בריבוע הזרם מופיע 3 במכנה. הוא מצטמצם עם 3 המופעים.",
      r`I_n^2=\frac{S_n^2}{3U^2}`,
      r`R_T=\frac{27000\cdot400^2}{(5\cdot10^6)^2}=0.1728\,\mathrm{m\Omega}`));

  add(1, [
    r`X_T=\sqrt{\textcolor{#1d4e89}{\lvert Z_T\rvert}^2-\textcolor{#087066}{R_T}^2}`,
    r`X_T=\sqrt{\textcolor{#1d4e89}{2.4}^2-\textcolor{#087066}{0.1728}^2}`,
    r`\approx2.393771\ \mathrm{m\Omega}`
  ], book + "12 · משולש העכבות",
    step("פיתגורס",
      "ההתנגדות על הציר האופקי וההיגב על האנכי. גודל העכבה הוא היתר.",
      r`\lvert Z_T\rvert^2=R_T^2+X_T^2`),
    step("מבודדים את ההיגב",
      "מחסרים את ריבוע ההתנגדות ולוקחים שורש חיובי כי השנאי השראי. כל הערכים במילי־אוהם.",
      r`X_T=\sqrt{2.4^2-0.1728^2}\approx2.394`));

  add(1, [
    r`Z_k=\textcolor{#1d4e89}{R_T}+j(\textcolor{#087066}{X_T}+\textcolor{#733b94}{X_g})`,
    r`Z_k=\textcolor{#1d4e89}{0.1728}+j(\textcolor{#087066}{2.393771}+\textcolor{#733b94}{0.320})`
  ], book + "11–12 · מסלול הקצר",
    step("מי מזין את התקלה?",
      "השנאים אינם עובדים במקביל. הזרם עובר דרך הרשת ודרך שנאי אחד בטור.",
      r`Z_k=Z_g+Z_T`),
    step("מחברים רכיבים תואמים",
      "לרשת יש במודל רק היגב. מוסיפים אותו לחלק המדומה של השנאי, במילי־אוהם.",
      r`Z_k=0.1728+j(2.39377+0.320)`));

  add(1, [
    r`I_{k,\max}=\frac{1.1\cdot \textcolor{#1d4e89}{U}}{\sqrt3\cdot \textcolor{#087066}{\lvert Z_k\rvert}}`,
    r`I_{k,\max}=\frac{1.1\cdot \textcolor{#1d4e89}{400}}{\sqrt3\cdot \textcolor{#087066}{2.719267}}`,
    r`\approx93.42007\ \mathrm{kA}`
  ], book + "11 · זרם קצר מרבי",
    step("מוצאים את גודל העכבה",
      "מחשבים את אורך הווקטור אחרי החיבור בטור.",
      r`\lvert Z_k\rvert=\sqrt{R_k^2+X_k^2}\approx2.71927\,\mathrm{m\Omega}`),
    step("חוק אוהם",
      "לחישוב המרבי משתמשים במקדם מתח 1.1 ובמתח למופע. וולט חלקי מילי־אוהם נותן קילו־אמפר.",
      r`I_{k,\max}=\frac{1.1(400/\sqrt3)}{2.71927}\approx93.42\,\mathrm{kA}`));

  add(1, [
    r`\begin{aligned}\underline S&=\textcolor{#1d4e89}{S_1}\angle\cos^{-1}(\textcolor{#087066}{c_1})\\&\quad{}+\textcolor{#733b94}{S_2}\angle\cos^{-1}(\textcolor{#994910}{c_2})\end{aligned}`,
    r`\begin{aligned}\underline S&=\textcolor{#1d4e89}{1550}\angle\cos^{-1}(\textcolor{#087066}{0.85})\\&\quad{}+\textcolor{#733b94}{1260}\angle\cos^{-1}(\textcolor{#994910}{0.90})\end{aligned}`
  ], book + "3–4, 6 · שני הלוחות של שנאי 1",
    step("מוצאים זווית לכל לוח",
      "שני העומסים השראיים ולכן זוויות ההספק חיוביות. במחשבון עובדים במעלות.",
      r`\varphi=\cos^{-1}c`,
      r`\underline S_1=1550\angle31.79^\circ`,
      r`\underline S_2=1260\angle25.84^\circ`),
    step("מחברים במחשבון כמספרים מרוכבים",
      "שומרים את הזוויות המלאות בחישוב. בתצוגה מלבנית קוראים את ההספק הפעיל ואת ההספק ההיגבי בנפרד.",
      r`\underline S=2451.5+j1365.734\,\mathrm{kVA}`));

  add(1, [
    r`\begin{aligned}Q_{C,400}&=\textcolor{#1d4e89}{Q}\\&\quad{}-\textcolor{#087066}{P}\tan(\cos^{-1}(\textcolor{#733b94}{\cos\varphi_2}))\end{aligned}`,
    r`\begin{aligned}Q_{C,400}&=\textcolor{#1d4e89}{1365.73443}\\&\quad{}-\textcolor{#087066}{2451.5}\tan(\cos^{-1}(\textcolor{#733b94}{0.94}))\end{aligned}`,
    r`\approx475.95875\ \mathrm{kvar}`
  ], book + "16 · קיזוז מרכזי",
    step("כמה הספק היגבי צריך להישאר?",
      "ההספק הפעיל נשאר קבוע. במשולש ההספק הטנגנס הוא היחס בין ההספק ההיגבי לפעיל.",
      r`Q_2=P\tan(\cos^{-1}0.94)`),
    step("מה יספקו הקבלים?",
      "מחסרים את היעד מהצריכה ההתחלתית. זהו גודל הקיזוז במתח העבודה.",
      r`Q_C=1365.734-Q_2\approx475.96\,\mathrm{kvar}`));

  add(1, [
    r`Q_{C,n}=\textcolor{#1d4e89}{Q_{C,400}}\left(\frac{\textcolor{#087066}{U_n}}{\textcolor{#733b94}{U}}\right)^2`,
    r`Q_{C,n}=\textcolor{#1d4e89}{475.95875}\left(\frac{\textcolor{#087066}{480}}{\textcolor{#733b94}{400}}\right)^2`
  ], book + "16 · דירוג סוללת הקבלים",
    step("למה מעלים בריבוע?",
      "בקבל הזרם יחסי למתח, וההספק ההיגבי הוא מתח כפול זרם. באותו תדר וחיבור מתקבל יחס ריבועי.",
      r`I=\omega CU\quad\Rightarrow\quad Q\propto U^2`),
    step("איזה מתח במונה?",
      "מחפשים את הדירוג ב־480 וולט. הוא גבוה מההספק שהסוללה תיתן בפועל ב־400 וולט.",
      r`Q_n=475.95875(480/400)^2`,
      r`\approx685.38\,\mathrm{kvar}`));

  add(1, [
    r`I^2t=\textcolor{#1d4e89}{I_{k,\max}}^2\cdot \textcolor{#087066}{t}`,
    r`I^2t=\textcolor{#1d4e89}{93420}^2\cdot \textcolor{#087066}{1}`,
    r`\approx8.73\cdot10^9\ \mathrm{A^2s}`
  ], book + "14 · עמידה תרמית במשך שנייה",
    step("מתחילים מחימום המוליך",
      "החום בנגד יחסי לריבוע הזרם ולזמן. מפרידים את ההתנגדות ומקבלים את גודל הבדיקה התרמית.",
      r`W=R I^2t`),
    step("שומרים על היחידות",
      "ממירים לאמפר לפני שמעלים בריבוע. משתמשים בזרם האפקטיבי המקורב למשך התקלה.",
      r`93420.07^2\cdot1\approx8.73\cdot10^9\,\mathrm{A^2s}`));

  add(2, [
    r`I_H=\textcolor{#1d4e89}{I_f}\frac{\textcolor{#087066}{U_L}/\sqrt3}{\textcolor{#733b94}{U_H}}`,
    r`I_H=\textcolor{#1d4e89}{5250}\frac{\textcolor{#087066}{0.4}/\sqrt3}{\textcolor{#733b94}{22}}`,
    r`\approx55.11\ \mathrm A`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 3 · יחס ליפופים בחיבור משולש–כוכב",
    step("מה המתח על כל ליפוף?",
      "בכוכב כל ליפוף מקבל מתח מופעי. במשולש כל ליפוף מקבל מתח שלוב.",
      r`U_{w,L}=400/\sqrt3,\quad U_{w,H}=22000`),
    step("מעבירים את זרם התקלה",
      "בשנאי אידאלי יחס הזרמים הפוך ליחס מתחי הליפופים. בתקלה במופע אחד הליפוף המקביל במשולש מזין את שני קוויו באותו גודל זרם.",
      r`I_H=5250\frac{400/\sqrt3}{22000}\approx55.11\,\mathrm A`));

  add(2, [
    r`I_{\rm test}=\textcolor{#1d4e89}{I_f}\frac{\textcolor{#087066}{U_L}}{\textcolor{#733b94}{U_H}}`,
    r`I_{\rm test}=\textcolor{#1d4e89}{5250}\frac{\textcolor{#087066}{0.4}}{\textcolor{#733b94}{22}}`,
    r`\approx95.45\ \mathrm A`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 3 · בדיקת עזר מול אופיין ההתכה",
    step("מאיפה הגיע הערך הגבוה יותר?",
      "לבדיקת רגישות בלבד מעבירים לפי יחס המתחים השלובים, כמו בעומס מאוזן. כך מתקבל זרם גדול פי שורש שלוש מהחישוב לפי ליפוף.",
      r`I_{\rm test}=5250\frac{400}{22000}\approx95.45\,\mathrm A`),
    step("איך קוראים את הגרף?",
      "עולים מהזרם לעקומה וקוראים את הזמן משמאל. גם בזרם הגבוה נקודת ההתכה מעל שתי שניות. בזרם התקלה המחושב ההתכה לא תהיה מוקדמת יותר.",
      r`t_{\rm melt}(95.45\,\mathrm A)>2\,\mathrm s`));

  add(2, [
    r`I_{k3}=\frac2{\sqrt3}\cdot \textcolor{#1d4e89}{I_{k2}}`,
    r`I_{k3}=\frac2{\sqrt3}\cdot \textcolor{#1d4e89}{6.8}`,
    r`\approx7.852\ \mathrm{kA}`
  ], book + "11 · השוואת קצר דו־מופעי ותלת־מופעי",
    step("שני מסלולים של חוק אוהם",
      "בהנחת עכבות שוות, בקצר בין שני קווים יש מתח שלוב ושתי עכבות בטור. בקצר מאוזן מחשבים מופע אחד.",
      r`I_{k2}=\frac{U}{2Z},\quad I_{k3}=\frac{U/\sqrt3}{Z}`),
    step("מחלקים את שתי המשוואות",
      "המתח והעכבה מצטמצמים. ממירים את הזרם שנמדד בין שני קווים לזרם תלת־מופעי באותו מתח. אין להוסיף מקדם 1.1 לנתון המדידה.",
      r`I_{k3}=\frac{2}{\sqrt3}\cdot6.8\approx7.852\,\mathrm{kA}`));

  add(2, [
    r`S_{k3}=\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot\frac2{\sqrt3}\cdot \textcolor{#087066}{I_{k2}}`,
    r`S_{k3}=\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot\frac2{\sqrt3}\cdot \textcolor{#087066}{6.8}`
  ], book + "3, 11 · הספק קצר",
    step("מתחילים מהספק תלת־מופעי",
      "לוקחים מתח שלוב בקילו־וולט וזרם קצר תלת־מופעי בקילו־אמפר.",
      r`S_{k3}=\sqrt3 U I_{k3}`),
    step("מציבים את הקשר למדידה",
      "השורשים מצטמצמים והיחידות נותנות מגה־וולט־אמפר.",
      r`S_{k3}=2 U I_{k2}=2\cdot0.4\cdot6.8=5.44\,\mathrm{MVA}`));

  add(2, [
    r`i_a=-\sqrt2 I_k\sin(\alpha-\varphi_k)e^{-t/\tau}`
  ], book + "11 · רציפות הזרם בתחילת הקצר",
    step("מה ערך הסינוס ברגע ההתחלה?",
      "מציבים זמן אפס ברכיב המחזורי. זווית העכבה נגרעת מזווית המתח.",
      r`i_s(0)=\sqrt2 I_k\sin(\alpha-\varphi_k)`),
    step("למה מופיע מינוס?",
      "במודל מתחילים מזרם אפס. הרכיב הנוסף חייב לבטל בתחילה את הסינוס, ואחר כך הוא דועך לפי קבוע הזמן.",
      r`i_a(0)=-i_s(0)`,
      r`i_a(t)=i_a(0)e^{-t/\tau}`));

  add(2, [
    r`\alpha_+=\textcolor{#1d4e89}{\varphi_k}-90^\circ`,
    r`\alpha_+=\textcolor{#1d4e89}{10.539^\circ}-90^\circ`,
    r`\approx-79.46^\circ\equiv280.54^\circ`
  ], book + "11 · מרב חיובי של הרכיב הדועך",
    step("בודקים את הסימן",
      "לפני הסינוס יש מינוס. כדי לקבל ערך חיובי מרבי הסינוס צריך להיות מינוס אחת. זווית הלולאה מתקבלת מהמדידה.",
      r` \varphi_k=\tan^{-1}(8/43)`,
      r`\alpha-\varphi_k=-90^\circ`),
    step("מוסיפים סיבוב שלם לפי הצורך",
      "שתי הזוויות מציינות אותה נקודה במחזור.",
      r`\alpha=10.539^\circ-90^\circ`,
      r`\approx-79.46^\circ\equiv280.54^\circ`));

  add(2, [
    r`\alpha_- = \textcolor{#1d4e89}{\varphi_k}+90^\circ`,
    r`\alpha_- = \textcolor{#1d4e89}{10.539^\circ}+90^\circ`,
    r`\approx100.54^\circ`
  ], book + "11 · מרב בגודל עם סימן שלילי",
    step("מתי הסינוס שווה לאחת?",
      "הסימן השלילי שלפני הסינוס ייתן אז את הערך השלילי ביותר של הרכיב הדועך.",
      r`\alpha-\varphi_k=90^\circ`),
    step("מוסיפים את זווית הלולאה",
      "זו חצי מחזור אחרי הזווית שנותנת שיא חיובי.",
      r`\alpha=10.539^\circ+90^\circ\approx100.54^\circ`));

  add(2, [
    r`i(t)=\sqrt2\,\textcolor{#1d4e89}{I_k}\sin(360^\circ\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{t})`,
    r`i(t)=\sqrt2\,\textcolor{#1d4e89}{5.25}\sin(360^\circ\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.015})`
  ], book + "11 · זרם רגעי, סעיף ה׳ בעמ׳ 4 בשאלון",
    step("מדוע נשאר רק סינוס?",
      "זווית המתח שווה לזווית העכבה. הפרש הזוויות אפס ולכן גם הרכיב הדועך אפס. מכפילים בשורש שתיים כדי לעבור מערך אפקטיבי לשיא.",
      r`\sin(\alpha-\varphi_k)=0`),
    step("מציבים במעלות",
      "ב־15 אלפיות שנייה עברו שלושה רבעי מחזור. הסינוס שלילי ולכן זה השיא השלילי.",
      r`360^\circ\cdot50\cdot0.015=270^\circ`,
      r`i=-\sqrt2\cdot5.25\approx-7.42\,\mathrm{kA}`));

  add(3, [
    r`\underline S_{A}=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{c}}\angle\cos^{-1}(\textcolor{#087066}{c})`,
    r`\underline S_{A}=\frac{\textcolor{#1d4e89}{1432}}{\textcolor{#087066}{0.84}}\angle\cos^{-1}(\textcolor{#087066}{0.84})`,
    r`\underline S_{B}=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{c}}\angle\cos^{-1}(\textcolor{#087066}{c})`,
    r`\underline S_{B}=\frac{\textcolor{#1d4e89}{395}}{\textcolor{#087066}{0.78}}\angle\cos^{-1}(\textcolor{#087066}{0.78})`,
    r`\underline S_{C,L}=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{c}}\angle\cos^{-1}(\textcolor{#087066}{c})`,
    r`\underline S_{C,L}=\frac{\textcolor{#1d4e89}{1540}}{\textcolor{#087066}{0.60}}\angle\cos^{-1}(\textcolor{#087066}{0.60})`
  ], book + "3, 6 · עומסים השראיים באיור 3",
    step("מוצאים גודל וזווית",
      "מקדם ההספק הוא הקוסינוס של הזווית. מחלקים בו את ההספק הפעיל כדי לקבל גודל. בעומס השראי הזווית של ההספק חיובית.",
      r`S=P/c,\qquad\varphi=\cos^{-1}c`),
    step("מקלידים במצב מרוכב ובמעלות",
      "בכל שורה לוקחים את הנתונים של אותו עומס. אלה שלוש ההצבות לפי הסדר באיור, בקילו־וולט־אמפר.",
      r`\underline S_A=(1432/0.84)\angle32.86^\circ`,
      r`\underline S_B=(395/0.78)\angle38.74^\circ`,
      r`\underline S_{C,L}=(1540/0.60)\angle53.13^\circ`));

  add(3, [
    r`P_{C,\rm cap}=\frac{\textcolor{#1d4e89}{\lvert Q\rvert}}{\tan(\cos^{-1}(\textcolor{#087066}{c}))}`,
    r`P_{C,\rm cap}=\frac{\textcolor{#1d4e89}{465}}{\tan(\cos^{-1}(\textcolor{#087066}{0.25}))}`,
    r`\approx120.062\ \mathrm{kW}`
  ], book + "3 · הצרכן הקיבולי בנקודה C",
    step("מה ידוע במשולש ההספק?",
      "נתון גודל הרכיב ההיגבי. הטנגנס של גודל הזווית הוא הניצב שמול הזווית חלקי הניצב הסמוך.",
      r`\tan\lvert\varphi\rvert=\lvert Q\rvert/P`),
    step("מבודדים את ההספק הפעיל",
      "הצרכן עדיין צורך הספק פעיל. הסימן השלילי שייך רק לרכיב הקיבולי.",
      r`P=465/\tan(\cos^{-1}0.25)`,
      r`\approx120.062\,\mathrm{kW}`));

  add(3, [
    r`\begin{aligned}P_C&=1540+120.062\\[3pt]Q_C&=2053.333-465\end{aligned}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 5 · שני הצרכנים המחוברים ל־C",
    step("פעיל",
      "שניהם צורכים הספק פעיל, ולכן מחברים.",
      r`P_C=1540+120.062`),
    step("היגבי",
      "מחשבים את הרכיב ההשראי ומחסרים את הקיבולי.",
      r`Q_L=1540\tan(\cos^{-1}0.6)`,
      r`Q_C=2053.333-465`));

  add(3, [
    r`\begin{aligned}\underline S_{GC}&=\textcolor{#1d4e89}{\underline S_C}\\&\quad{}+\textcolor{#087066}{\underline S_B}\end{aligned}`,
    r`\begin{aligned}\underline S_{GC}&=\textcolor{#1d4e89}{(1660.062+1588.333i)}\\&\quad{}+\textcolor{#087066}{(395+316.901i)}\end{aligned}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 5 · מסלול ההזנה במצב ההתחלתי",
    step("עוקבים אחרי המפסקים",
      "המפסק בצד A פתוח. ההספק ל־B עובר דרך C ולכן בקטע הראשון זורם ההספק של שני הצמתים, בהזנחת הפסדי ההזנה.",
      r`\underline S_{GC}=\underline S_C+\underline S_B`),
    step("מחברים כל רכיב לחוד",
      "בהמשך הדרך, בקטע האחרון נשאר רק העומס של B.",
      r`P_{GC}=1660.062+395`,
      r`Q_{GC}=1588.333+316.901`));

  add(3, [
    r`\Delta U\simeq\frac{\sum( P R+Q X)}{U}`
  ], book + "6–7 · קירוב מפל מתח שלוב",
    step("מפרידים זרם פעיל והיגבי",
      "בכל קטע מחשבים את רכיב המפל בכיוון המתח.",
      r`\Delta U\simeq\sqrt3(I_aR+I_rX)`),
    step("עוברים להספק ומחברים קטעים",
      "מציבים את הקשרים הבאים. בכל מסלול מסכמים רק את הקטעים שדרכם הוא עובר.",
      r`\sqrt3 I_a=P/U,\quad\sqrt3 I_r=Q/U`,
      r`\Delta U\simeq\frac{\sum(PR+QX)}{U}`));

  add(3, [
    r`R=\frac{1000\,l}{34F}\qquad X=0.12l`
  ], book + "6–7 · יחידות אורך",
    step("התנגדות",
      "ההתנגדות הסגולית מתייחסת למטר. ממירים את האורך מקילומטרים למטרים ומחלקים בחתך.",
      r`R=\rho l_m/F=1000l_{\rm km}/(34F)`),
    step("היגב",
      "ההיגב נתון באוהם לקילומטר ולכן משתמשים ישירות באורך בקילומטרים.",
      r`X=0.12l_{\rm km}`));

  add(3, [
    r`\Delta U_X=\frac{\textcolor{#1d4e89}{x}\cdot \textcolor{#087066}{Q_{GA}}\cdot \textcolor{#733b94}{l_{GA}}}{\textcolor{#994910}{U}}`,
    r`\Delta U_X=\frac{\textcolor{#1d4e89}{0.12}\cdot \textcolor{#087066}{924.981}\cdot \textcolor{#733b94}{1.5}}{\textcolor{#994910}{3.6}}`,
    r`\approx46.249\ \mathrm V`
  ], book + "6–7 · ההיגב בדרך ל־A",
    step("מי עובר בקטע?",
      "במצב המקורי רק הצרכן בנקודה A מוזן מכאן.",
      r`Q_A=1432\tan(\cos^{-1}0.84)`),
    step("מחשבים את החלק ההיגבי במפל",
      "כופלים את ההיגב ליחידת אורך באורך הקטע. קילו־ואר חלקי קילו־וולט כפול אוהם נותן וולט.",
      r`\Delta U_X=\frac{924.981\cdot0.12\cdot1.5}{3.6}`,
      r`\approx46.249\,\mathrm V`));

  add(3, [
    r`F_A\ge\frac{1000\cdot \textcolor{#1d4e89}{P_{GA}}\cdot \textcolor{#087066}{l_{GA}}}{34\cdot \textcolor{#733b94}{U}\cdot(180-\textcolor{#994910}{\Delta U_X})}`,
    r`F_A\ge\frac{1000\cdot \textcolor{#1d4e89}{1432}\cdot \textcolor{#087066}{1.5}}{34\cdot \textcolor{#733b94}{3.6}\cdot(180-\textcolor{#994910}{46.249})}`,
    r`\approx131.21\ \mathrm{mm^2}`
  ], book + "6–7 · בידוד החתך בדרך ל־A",
    step("כמה וולט נשארו להתנגדות?",
      "חמישה אחוזים מהמתח השלוב הם 180 וולט. מחסרים את המפל ההיגבי שכבר חושב.",
      r`D=0.05\cdot3600-46.249`),
    step("מציבים התנגדות ומבודדים חתך",
      "כופלים בחתך ומחלקים במפל שנותר. הגדלת החתך מקטינה את המפל.",
      r`\frac{1000Pl}{34FU}\le D`,
      r`F\ge\frac{1000Pl}{34UD}\approx131.21\,\mathrm{mm^2}`));

  add(3, [
    r`\Delta U_X=\frac{0.12}{3.6}\left[\begin{aligned}&\textcolor{#1d4e89}{Q_{GC}l_{GC}}\\&+\textcolor{#087066}{Q_{CB}l_{CB}}\end{aligned}\right]`,
    r`\Delta U_X=\frac{0.12}{3.6}\left[\begin{aligned}&\textcolor{#1d4e89}{1905.234\cdot1.2}\\&+\textcolor{#087066}{316.901\cdot1.33}\end{aligned}\right]`,
    r`\approx90.25864\ \mathrm V`
  ], book + "6–7 · ההיגב בדרך ל־B",
    step("מחשבים כל קטע עם העומס שעובר בו",
      "עד C עובר גם העומס המקומי. משם והלאה רק B נשאר מחובר.",
      r`M_Q=1905.234\cdot1.2+316.901\cdot1.33`),
    step("ממירים למפל מתח",
      "ההיגב לקילומטר והמתח משותפים ולכן אפשר להוציא אותם מחוץ לסכום.",
      r`\Delta U_X=0.12M_Q/3.6\approx90.26\,\mathrm V`));

  add(3, [
    r`F_B\ge\frac{1000\left[\begin{aligned}&\textcolor{#1d4e89}{P_{GC}l_{GC}}\\&+\textcolor{#087066}{P_{CB}l_{CB}}\end{aligned}\right]}{34\cdot3.6\cdot(180-\textcolor{#733b94}{\Delta U_X})}`,
    r`F_B\ge\frac{1000\left[\begin{aligned}&\textcolor{#1d4e89}{2055.062\cdot1.2}\\&+\textcolor{#087066}{395\cdot1.33}\end{aligned}\right]}{34\cdot3.6\cdot(180-\textcolor{#733b94}{90.25864})}`,
    r`\approx272.34\ \mathrm{mm^2}`
  ], book + "6–7 · בידוד החתך בדרך ל־B",
    step("מחברים הספק כפול אורך",
      "החתך אחיד. כל קטע תורם לפי ההספק הפעיל שעובר בו ולפי אורכו.",
      r`M_P=2055.062\cdot1.2+395\cdot1.33`),
    step("כמה מפל נשאר?",
      "משווים את המפל ההתנגדותי ליתרה מתוך 180 וולט ומבודדים את החתך שבמכנה.",
      r`D=180-90.25864`,
      r`\frac{1000M_P}{34FU}\le D`,
      r`F\ge\frac{1000M_P}{34UD}\approx272.34\,\mathrm{mm^2}`));

  add(3, [
    r`\Delta U_A=\frac{1000\cdot1432\cdot1.5}{34\cdot300\cdot3.6}+46.249`,
    r`\Delta U_A\approx104.75\ \mathrm V`,
    r`\Delta U_B\approx\frac{1000\cdot2991.425}{34\cdot300\cdot3.6}+90.259`,
    r`\Delta U_B\approx171.72\ \mathrm V`
  ], book + "6–7 · בדיקת החתך האחיד",
    step("למה מציבים 300 בשני המסלולים?",
      "בוחרים חתך תקני שמספיק גם למסלול שדורש יותר. מחשבים מחדש את חלק ההתנגדות בכל מסלול.",
      r`\Delta U_R=\frac{1000\sum Pl}{34\cdot300\cdot3.6}`),
    step("מחזירים את חלק ההיגב",
      "בנתוני התרגיל הוא קבוע לקילומטר. שני הסכומים קטנים מהגבול של 180 וולט.",
      r`\Delta U_A\approx58.50+46.25`,
      r`\Delta U_B\approx81.46+90.26`));

  add(3, [
    r`I_{CB}=\frac{\textcolor{#1d4e89}{P_B}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\cos\varphi_B}}`,
    r`I_{CB}=\frac{\textcolor{#1d4e89}{395}}{\sqrt3\cdot \textcolor{#087066}{3.6}\cdot \textcolor{#733b94}{0.78}}`,
    r`\approx81.216\ \mathrm A`
  ], book + "3 · זרם בקטע האחרון",
    step("איזה עומס לוקחים?",
      "רק B מוזן דרך הקטע הזה במצב המקורי. מתחילים מהספק פעיל תלת־מופעי.",
      r`P_B=\sqrt3 U I_{CB}c_B`),
    step("מחלקים בכל הגורמים של הזרם",
      "קילוואט חלקי קילו־וולט נותן אמפר.",
      r`I_{CB}=\frac{395}{\sqrt3\cdot3.6\cdot0.78}\approx81.22\,\mathrm A`));

  add(3, [
    r`\Delta P_{CB}=\frac{3\cdot \textcolor{#1d4e89}{I_{CB}}^2\cdot \textcolor{#087066}{l}}{34\cdot \textcolor{#733b94}{F}}`,
    r`\Delta P_{CB}=\frac{3\cdot \textcolor{#1d4e89}{81.216}^2\cdot \textcolor{#087066}{1330}}{34\cdot \textcolor{#733b94}{300}}`,
    r`\approx2580\ \mathrm W`
  ], book + "9 · חימום שלושת המוליכים",
    step("התנגדות למופע",
      "ממירים את אורך הקטע למטרים ומשתמשים בחתך שנבחר.",
      r`R=1330/(34\cdot300)`),
    step("הפסד בכל המופעים",
      "מוליך אחד מתחמם לפי ריבוע הזרם כפול ההתנגדות. מכפילים בשלוש.",
      r`\Delta P=3\cdot81.216^2R\approx2580\,\mathrm W`));

  add(3, [
    r`\Delta P_{\rm kW}=\frac{(P^2+Q^2)\cdot l}{34\cdot300\cdot3.6^2}`
  ], book + "3, 9 · מעבר מזרם להספק",
    step("מתחילים מהפסדי חום",
      "מוצאים את ריבוע הזרם ממשולש ההספק.",
      r`\Delta P=3I^2R`,
      r`I^2=\frac{P^2+Q^2}{3U^2}`),
    step("מציבים ומצמצמים",
      "הגורם 3 מצטמצם. בהצבת קילומטרים הכפל באלף להמרה למטרים מתקזז בחלוקה באלף מוואט לקילוואט. ההספק בקילו והמתח בקילו־וולט.",
      r`\Delta P_{\rm kW}=\frac{(P^2+Q^2)l_{\rm km}}{34 F U^2}`));

  add(3, [
    r`\Delta P_{GA}=\frac{(\textcolor{#1d4e89}{P}^2+\textcolor{#087066}{Q}^2)\cdot \textcolor{#733b94}{l}}{34\cdot300\cdot3.6^2}`,
    r`=\frac{(\textcolor{#1d4e89}{1432}^2+\textcolor{#087066}{924.981}^2)\cdot \textcolor{#733b94}{1.5}}{34\cdot300\cdot3.6^2}`,
    r`\approx 32.977\ \mathrm{kW}`,
    r`=\frac{(\textcolor{#1d4e89}{1827}^2+\textcolor{#087066}{1241.882}^2)\cdot \textcolor{#733b94}{1.5}}{34\cdot300\cdot3.6^2}`,
    r`\approx 55.376\ \mathrm{kW}`
  ], book + "9 · מה משתנה בקו אל A",
    step("אותו קטע בשני המצבים",
      "אורך הקטע 1.5 ק״מ. מציבים זרם מתוך ההספק בנוסחת החימום.",
      r`\Delta P=3I^2R=\frac{(P^2+Q^2)R}{U^2}`),
    step("בודקים מי מוזן דרכו",
      "בהתחלה רק A. אחרי ההחלפה מוסיפים את B לפני העלאה בריבוע. לכן ההפסד בקטע הזה גדל.",
      r`\underline S_{\rm before}=1432+j924.981`,
      r`\underline S_{\rm after}=1827+j1241.882`));

  add(3, [
    r`\Delta P_{GC}=\frac{(\textcolor{#1d4e89}{P}^2+\textcolor{#087066}{Q}^2)\cdot \textcolor{#733b94}{l}}{34\cdot300\cdot3.6^2}`,
    r`=\frac{(\textcolor{#1d4e89}{2055.062}^2+\textcolor{#087066}{1905.234}^2)\cdot \textcolor{#733b94}{1.2}}{34\cdot300\cdot3.6^2}`,
    r`\approx 71.289\ \mathrm{kW}`,
    r`=\frac{(\textcolor{#1d4e89}{1660.062}^2+\textcolor{#087066}{1588.333}^2)\cdot \textcolor{#733b94}{1.2}}{34\cdot300\cdot3.6^2}`,
    r`\approx 47.918\ \mathrm{kW}`
  ], book + "9 · מה משתנה בקו אל C",
    step("אותו קטע בשני המצבים",
      "האורך 1.2 ק״מ. ההפסד תלוי בריבוע הזרם הכולל בקטע.",
      r`\Delta P=3I^2R=\frac{(P^2+Q^2)R}{U^2}`),
    step("בודקים מי מוזן דרכו",
      "בהתחלה עוברים כאן שני העומסים. אחרי ההחלפה נשאר רק העומס בנקודה C ולכן ההפסד קטן.",
      r`\underline S_{\rm before}=2055.062+j1905.234`,
      r`\underline S_{\rm after}=1660.062+j1588.333`));

  add(3, [
    r`\Delta P_{CB}=\frac{(\textcolor{#1d4e89}{P}^2+\textcolor{#087066}{Q}^2)\cdot \textcolor{#733b94}{l}}{34\cdot300\cdot3.6^2}`,
    r`=\frac{(\textcolor{#1d4e89}{395}^2+\textcolor{#087066}{316.901}^2)\cdot \textcolor{#733b94}{1.33}}{34\cdot300\cdot3.6^2}`,
    r`\approx 2.580\ \mathrm{kW}`,
    r`\Delta P_{AB}=\frac{(\textcolor{#1d4e89}{P}^2+\textcolor{#087066}{Q}^2)\cdot \textcolor{#733b94}{l}}{34\cdot300\cdot3.6^2}`,
    r`=\frac{(\textcolor{#1d4e89}{395}^2+\textcolor{#087066}{316.901}^2)\cdot \textcolor{#733b94}{1.4}}{34\cdot300\cdot3.6^2}`,
    r`\approx 2.716\ \mathrm{kW}`
  ], book + "9 · הקטע האחרון אל B",
    step("מה נשאר קבוע?",
      "בשני המסלולים הקטע האחרון מזין את אותו עומס. הזרם המחושב והחתך זהים.",
      r`I_B=395/(\sqrt3\cdot3.6\cdot0.78)`),
    step("מה משתנה?",
      "דרך C האורך 1330 מטר ודרך A האורך 1400 מטר. ההפסד גדל ביחס ישר לאורך.",
      r`\Delta P=\frac{3I_B^2l_m}{34\cdot300}`,
      r`\frac{\Delta P_{AB}}{\Delta P_{CB}}=\frac{1400}{1330}`));

  add(3, [
    r`32.977+71.289+2.580=106.846`,
    r`55.376+47.918+2.716=106.010`,
    r`106.846-106.010\approx0.84\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 5 · השוואת שני מצבי המפסקים",
    step("סוכמים רק קטעים פעילים",
      "בכל מצב יש שלושה קטעים נושאי זרם. החימום בכל אחד מהם מוסיף להפסד הכולל, בקילוואט.",
      r`D_1\approx32.977+71.289+2.580`,
      r`D_2\approx55.376+47.918+2.716`),
    step("בודקים את ההפרש",
      "ההפסד קטן מעט בהזנה דרך A. מחשבים עם הערכים המלאים ומעגלים בסוף.",
      r`D_1-D_2\approx0.84\,\mathrm{kW}`));

  add(3, [
    r`\Delta P_2=\textcolor{#1d4e89}{\Delta P_1}\left(\frac{\textcolor{#087066}{U_1}}{\textcolor{#733b94}{U_2}}\right)^2`,
    r`\Delta P_2=\textcolor{#1d4e89}{106.8464}\left(\frac{\textcolor{#087066}{3.6}}{\textcolor{#733b94}{7.2}}\right)^2`,
    r`\approx26.712\ \mathrm{kW}`
  ], book + "3, 9 · הכפלת מתח הרשת",
    step("חוזרים למצב המקורי",
      "ההספקים והחתכים נשארים קבועים. הכפלת המתח מחלקת את הזרם בשתיים.",
      r`I=S/(\sqrt3 U),\qquad I_2/I_1=1/2`),
    step("למה ההפסד נהיה רבע?",
      "החימום תלוי בריבוע הזרם. היחס חל על כל קטע ולכן גם על הסכום.",
      r`\frac{\Delta P_2}{\Delta P_1}=(1/2)^2=1/4`));

  add(3, [
    r`\Delta W=(\textcolor{#1d4e89}{\Delta P_1}-\textcolor{#087066}{\Delta P_2})\cdot t`,
    r`\Delta W=(\textcolor{#1d4e89}{106.8464}-\textcolor{#087066}{26.7116})\cdot t`,
    r`\approx80.13\,t\ \mathrm{kWh}`
  ], book + "9 · מהספק לאנרגיה",
    step("כמה חוסכים בכל רגע?",
      "מחסרים את הספק ההפסדים במתח הגבוה מזה שבמצב המקורי.",
      r`P_{\rm saved}\approx106.8464-26.7116`),
    step("לכמה זמן?",
      "בשעות של עומס קבוע כופלים את ההפרש בזמן. משך העבודה לא נתון ולכן משאירים אותו כמשתנה.",
      r`W_{\rm saved}\approx80.13t\,\mathrm{kWh}`));

  add(4, [
    r`I_C=\frac{\textcolor{#1d4e89}{S_C}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I_C=\frac{\textcolor{#1d4e89}{45000}}{\sqrt3\cdot \textcolor{#087066}{400}}`,
    r`\approx64.9519\ \mathrm A`
  ], book + "3 · הלוח בנקודה C",
    step("מה נתון?",
      "הנתון הוא הספק מדומה של שלושה מופעים יחד. מקדם ההספק יידרש לזווית בלבד.",
      r`S_C=\sqrt3 U I_C`),
    step("מבודדים זרם",
      "ממירים מ־45 קילו־וולט־אמפר לוולט־אמפר ומחלקים במתח השלוב ובשורש שלוש.",
      r`I_C=45000/(\sqrt3\cdot400)\approx64.95\,\mathrm A`));

  add(4, [
    r`I_E=\frac{\textcolor{#1d4e89}{P_E}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\cos\varphi_E}}`,
    r`I_E=\frac{\textcolor{#1d4e89}{33000}}{\sqrt3\cdot \textcolor{#087066}{400}\cdot \textcolor{#733b94}{0.89}}`,
    r`\approx53.5184\ \mathrm A`
  ], book + "3 · הלוח בנקודה E",
    step("מה נתון?",
      "כאן נתון הספק פעיל. מחלקים במקדם ההספק כדי לקבל הספק מדומה.",
      r`S_E=P_E/c_E=33000/0.89`),
    step("מוצאים זרם קו",
      "מחלקים במתח השלוב ובשורש שלוש.",
      r`I_E=S_E/(\sqrt3\cdot400)\approx53.52\,\mathrm A`));

  add(4, [
    r`\underline I_B=\textcolor{#1d4e89}{I_B}\angle(-\cos^{-1}(\textcolor{#087066}{c_B}))`,
    r`\underline I_B=\textcolor{#1d4e89}{180}\angle(-\cos^{-1}(\textcolor{#087066}{0.92}))`
  ], book + "3–4 · זווית הזרם בלוח B",
    step("הגודל כבר נתון",
      "מקדם ההספק קובע את גודל הזווית בין המתח לזרם.",
      r`\varphi_B=\cos^{-1}0.92\approx23.07^\circ`),
    step("למה מינוס?",
      "בוחרים את מתח המופע כייחוס. הזרם ההשראי מפגר אחריו. כך אפשר לחבר אותו עם יתר הזרמים במחשבון.",
      r`\underline I_B=180\angle-23.07^\circ\,\mathrm A`));

  add(4, [
    r`\Delta U_X=\sqrt3\,x\left[\begin{aligned}&\textcolor{#1d4e89}{l_{AB}I_{r,AB}}\\&{}+\textcolor{#087066}{l_{BC}I_{r,BC}}\\&{}+\textcolor{#733b94}{l_{CD}I_{r,CD}}\\&{}+\textcolor{#994910}{l_{DE}I_{r,DE}}\end{aligned}\right]`,
    r`\Delta U_X=\sqrt3\cdot0.00008\left[\begin{aligned}&\textcolor{#1d4e89}{45\cdot148.67294}\\&{}+\textcolor{#087066}{55\cdot78.12763}\\&{}+\textcolor{#733b94}{15\cdot40.95153}\\&{}+\textcolor{#994910}{106\cdot24.40229}\end{aligned}\right]`,
    r`\approx1.96598\ \mathrm V`
  ], book + "6–7 · החלק ההיגבי של מפל המתח",
    step("לכל קטע יש זרם משלו",
      "מחברים את הזרמים של הלוחות שאחריו. לוקחים את גודל הרכיב המפגר ומכפילים בהיגב הקטע.",
      r`I_r=I\sin\varphi,\quad X=0.00008l_m`),
    step("מסכמים לאורך הדרך",
      "שורש שלוש מעביר למפל שלוב. לדוגמה, הקטע הראשון נושא את כל העומסים.",
      r`\Delta U_{X,AB}=\sqrt3\cdot45\cdot0.00008\cdot148.673`,
      r`\Delta U_X=\sqrt3\sum XI_r\approx1.966\,\mathrm V`));

  add(4, [
    r`\Delta U_R=\textcolor{#1d4e89}{\Delta U_{\max}}-\textcolor{#087066}{\Delta U_X}`,
    r`\Delta U_R=\textcolor{#1d4e89}{12}-\textcolor{#087066}{1.96598}`,
    r`=10.03402\ \mathrm V`,
    r`\Delta U_R=\frac{\Delta U_R\%\cdot U}{100}`
  ], book + "6–7 · מעבר מאחוזים לוולט",
    step("מה הגבול לכל הקו?",
      "אחוז פירושו חלק ממאה. כופלים את האחוז במתח הייחוס ומחלקים במאה.",
      r`\Delta U_{\max}=400\cdot3/100=12\,\mathrm V`),
    step("מה נשאר לחלק ההתנגדותי?",
      "בקירוב הזה שני רכיבי המפל מתחברים. מחסרים את הרכיב ההיגבי פעם אחת בלבד.",
      r`\Delta U_R=12-1.96598=10.03402\,\mathrm V`,
      r`\Delta U_R\%=100\cdot10.03402/400`));

  add(4, [
    r`J=\frac{\Delta U_R/\rho}{\sqrt3\left[\begin{aligned}&\textcolor{#1d4e89}{l_{AB}\cos\varphi_{AB}}\\&{}+\textcolor{#087066}{l_{BC}\cos\varphi_{BC}}\\&{}+\textcolor{#733b94}{l_{CD}\cos\varphi_{CD}}\\&{}+\textcolor{#994910}{l_{DE}\cos\varphi_{DE}}\end{aligned}\right]}`,
    r`J=\frac{10.03402\cdot58}{\sqrt3\left[\begin{aligned}&\textcolor{#1d4e89}{45\cdot0.905291}\\&{}+\textcolor{#087066}{55\cdot0.888460}\\&{}+\textcolor{#733b94}{15\cdot0.922655}\\&{}+\textcolor{#994910}{106\cdot0.890000}\end{aligned}\right]}`,
    r`\approx1.698842\ \mathrm{A/mm^2}`
  ], book + "10 · צפיפות זרם אחידה",
    step("מזהים זרם חלקי חתך",
      "מציבים התנגדות של מוליך ורכיב זרם פעיל במפל ההתנגדותי. בכל הקטעים היחס בין הזרם לחתך שווה לפי שיטת הבחירה.",
      r`\Delta U_R=\sqrt3\rho\sum l\cos\varphi\frac{I}{F}`,
      r`J=I/F`),
    step("מוציאים את הצפיפות מהסכום",
      "מחלקים בכל מה שכופל אותה. לכל קטע לוקחים את מקדם ההספק של הזרם הכולל בו. חלוקה בהתנגדות הסגולית כאן היא כפל ב־58.",
      r`J=\frac{58\Delta U_R}{\sqrt3\sum l\cos\varphi}`,
      r`\approx1.699\,\mathrm{A/mm^2}`));

  add(4, [
    r`F_{AB}=\frac{\textcolor{#1d4e89}{I_{AB}}}{\textcolor{#087066}{J}}`,
    r`F_{AB}=\frac{\textcolor{#1d4e89}{349.98924}}{\textcolor{#087066}{1.698842}}`,
    r`\approx206.02\ \mathrm{mm^2}`
  ], book + "10 · חתך לכל קטע",
    step("הופכים את הגדרת הצפיפות",
      "כופלים בחתך ומחלקים בצפיפות. מחלקים את הזרם הכולל של הקטע במספר האמפר לכל ממ״ר.",
      r`J=I/F\quad\Rightarrow\quad F=I/J`),
    step("דוגמה מהקטע הראשון",
      "החתך המחושב נמצא בין מידות תקניות. בוחרים כלפי מעלה וחוזרים על הפעולה עם הזרם של כל קטע.",
      r`349.98924/1.698842\approx206.02\,\mathrm{mm^2}`,
      r`F_{AB}=240\,\mathrm{mm^2}`));

  add(4, [
    r`\Delta P=\sum_k\frac{3I_k^2 l_k}{58F_k}`,
    r`\begin{aligned}\Delta P&=\textcolor{#1d4e89}{\frac{3\cdot I_{AB}^2\cdot l_{AB}}{58\cdot F_{AB}}}\\[5pt]&{}+\textcolor{#087066}{\frac{3\cdot I_{BC}^2\cdot l_{BC}}{58\cdot F_{BC}}}\\[5pt]&{}+\textcolor{#733b94}{\frac{3\cdot I_{CD}^2\cdot l_{CD}}{58\cdot F_{CD}}}\\[5pt]&{}+\textcolor{#994910}{\frac{3\cdot I_{DE}^2\cdot l_{DE}}{58\cdot F_{DE}}}\end{aligned}`,
    r`\begin{aligned}\Delta P&=\textcolor{#1d4e89}{\frac{3\cdot 349.98924^2\cdot 45}{58\cdot 240}}\\[5pt]&{}+\textcolor{#087066}{\frac{3\cdot 170.22943^2\cdot 55}{58\cdot 120}}\\[5pt]&{}+\textcolor{#733b94}{\frac{3\cdot 106.19502^2\cdot 15}{58\cdot 70}}\\[5pt]&{}+\textcolor{#994910}{\frac{3\cdot 53.51842^2\cdot 106}{58\cdot 35}}\end{aligned}`
  ], book + "9 · סכום הפסדי ההולכה",
    step("מחשבים חימום בכל קטע",
      "משתמשים בחתך התקני שנבחר ובגודל הזרם הכולל. יש שלושה מוליכי מופע.",
      r`R_k=l_k/(58F_k)`,
      r`\Delta P_k=3I_k^2R_k`),
    step("מחברים את ארבעת ההפסדים",
      "כל קטע מתחמם לפי הזרם שעובר בו. התוצאה בוואט, ולכן מחלקים באלף להצגה בקילוואט.",
      r`\Delta P=\sum_k\Delta P_k\approx2449\,\mathrm W`));

  add(4, [
    r`\begin{aligned}U_C&=\textcolor{#1d4e89}{U_A}-\textcolor{#087066}{\Delta U_{AB}}\\&\quad{}-\textcolor{#733b94}{\Delta U_{BC}}\end{aligned}`,
    r`\begin{aligned}U_C&=\textcolor{#1d4e89}{400}-\textcolor{#087066}{2.70113}\\&\quad{}-\textcolor{#733b94}{2.66549}\end{aligned}`,
    r`\approx394.6334\ \mathrm V`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 6 · הדרך מלוח A ללוח C",
    step("איפה עוצרים?",
      "עד נקודה C עוברים בשני קטעים. הצרכנים שאחריה כבר נכללו בחישוב הזרמים בקטעים האלה.",
      r`\Delta U_{AC}=\Delta U_{AB}+\Delta U_{BC}`),
    step("מחסרים ממתח ההתחלה",
      "המפל הוא ההפרש בין המתח בתחילת הדרך למתח בסופה.",
      r`U_C=400-5.36662\approx394.63\,\mathrm V`));

  add(4, [
    r`\begin{aligned}\Delta U_{AE}&\approx2.70113+2.66549\\[3pt]&\quad{}+0.71212+4.66630\\[3pt]&\approx10.745&lt;12\ \mathrm V\end{aligned}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 6 · בדיקה בקצה הקו",
    step("עוברים עד הלוח האחרון",
      "מחברים את המפלים של ארבעת הקטעים אחרי בחירת החתכים התקניים.",
      r`\Delta U_{AE}=\Delta U_{AC}+\Delta U_{CD}+\Delta U_{DE}`),
    step("בודקים מול הגבול",
      "המפל קטן משלושה אחוזים. התנאי של אחוז אחד בהמשך השאלה מתייחס רק לדרך עד C.",
      r`\Delta U_{AE}\approx10.745\,\mathrm V<12\,\mathrm V`));

  add(4, [
    r`\cos\varphi_A=\frac{\textcolor{#1d4e89}{I_{a,AB}}}{\textcolor{#087066}{I_{AB}}}`,
    r`\cos\varphi_A=\frac{\textcolor{#1d4e89}{316.84196}}{\textcolor{#087066}{349.98924}}`,
    r`\approx0.90529&gt;0.9`
  ], book + "3 · מקדם ההספק בכניסה",
    step("לוקחים את הזרם הראשון בקו",
      "כל הצרכנים מוזנים דרך הקטע הראשון. במשולש הזרם הקוסינוס שווה לניצב הפעיל חלקי היתר.",
      r`I_a=I\cos\varphi`),
    step("בודקים לפני קיזוז",
      "התנאי מתקיים כבר כשהסוללה מנותקת. עדיין צריך לבדוק את מפל המתח ואחר כך לוודא ששני התנאים מתקיימים יחד.",
      r`316.84196/349.98924\approx0.90529>0.9`));

  add(4, [
    r`X_{AC}=\textcolor{#1d4e89}{x}\frac{\textcolor{#087066}{l_{AB}}+\textcolor{#733b94}{l_{BC}}}{1000}`,
    r`X_{AC}=\textcolor{#1d4e89}{0.08}\frac{\textcolor{#087066}{45}+\textcolor{#733b94}{55}}{1000}`,
    r`=0.008\ \Omega`
  ], book + "6–7 · ההיגב עד הסוללה",
    step("עד איפה הקבל משפיע על הזרם בקו?",
      "הקבל בנקודה C ולכן הקיזוז משנה את הזרם שמגיע אליה דרך שני הקטעים הראשונים.",
      r`l_{AC}=45+55=100\,\mathrm m`),
    step("מתאימים יחידות",
      "ההיגב נתון לקילומטר. מאה מטר הם עשירית קילומטר.",
      r`X_{AC}=0.08\cdot0.1=0.008\,\Omega`));

  add(4, [
    r`Q_{C,\min}=\frac{(\textcolor{#1d4e89}{\Delta U_{AC}}-\textcolor{#087066}{\Delta U_{\max}})\cdot \textcolor{#733b94}{U}}{\textcolor{#994910}{X_{AC}}}`,
    r`Q_{C,\min}=\frac{(\textcolor{#1d4e89}{5.366615}-\textcolor{#087066}{4})\cdot \textcolor{#733b94}{400}}{\textcolor{#994910}{0.008}}`,
    r`\approx68330.8\ \mathrm{var}`
  ], book + "6–7, 16 · קיזוז לפי מפל מתח",
    step("בכמה צריך להקטין את המפל?",
      "מותר אחוז אחד עד C. הקבל מקטין את ההספק ההיגבי בכל הדרך אליה. בקירוב המפל, החלק הפעיל נשאר קבוע.",
      r`D=5.366615-0.01\cdot400`,
      r`D=Q_C X_{AC}/U`),
    step("מבודדים את הספק הסוללה",
      "כופלים במתח ומחלקים בהיגב הדרך. שוויון לגבול נותן את ההספק המזערי במודל הזה.",
      r`Q_C=\frac{D\cdot400}{0.008}\approx68.33\,\mathrm{kvar}`));

  add(4, [
    r`I_C^{\rm cap}=\frac{\textcolor{#1d4e89}{Q_C}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I_C^{\rm cap}=\frac{\textcolor{#1d4e89}{68330.8}}{\sqrt3\cdot \textcolor{#087066}{400}}`,
    r`\approx98.627\ \mathrm A`
  ], book + "3, 16 · בדיקה אחרי הקיזוז",
    step("מה הזרם שמספק הקבל?",
      "בקבל אידאלי כל הזרם היגבי. משתמשים במתח הייחוס של קירוב המפל.",
      r`I_{\rm cap}=\frac{68330.8}{\sqrt3\cdot400}\approx98.63\,\mathrm A`),
    step("מחסרים רק מהרכיב ההיגבי",
      "מחשבים מחדש את גודל הזרם ואת מקדם ההספק בכניסה.",
      r`I'_r=148.673-98.627`,
      r`c'=\frac{316.842}{\sqrt{316.842^2+(I'_r)^2}}\approx0.988`));

  add(4, [
    r`Q_n=\textcolor{#1d4e89}{Q_C}\left(\frac{\textcolor{#087066}{U_n}}{\textcolor{#733b94}{U_C}}\right)^2`,
    r`Q_n=\textcolor{#1d4e89}{68.331}\left(\frac{\textcolor{#087066}{400}}{\textcolor{#733b94}{396}}\right)^2`,
    r`\approx69.72\ \mathrm{kvar}`
  ], book + "16 · דירוג הסוללה במתח הנקוב",
    step("באיזה מתח היא עובדת בגבול?",
      "מפל של אחוז אחד משאיר 396 וולט בנקודת החיבור. בקיבול ובתדר קבועים הזרם יחסי למתח, ולכן ההספק יחסי לריבועו.",
      r`U_C=400-4,\qquad Q\propto U^2`),
    step("ממירים לדירוג ב־400 וולט",
      "אם מביאים בחשבון את מתח העבודה הנמוך, צריך דירוג מעט גבוה יותר על התווית כדי לקבל את אותו קיזוז.",
      r`Q_n=68.331(400/396)^2\approx69.72\,\mathrm{kvar}`));

  add(4, [
    r`\Delta U_{AB}=\sqrt3\cdot \textcolor{#1d4e89}{l}\left[\begin{aligned}&\frac{\textcolor{#087066}{I_a}}{58\cdot \textcolor{#733b94}{F}}\\&+0.00008\cdot \textcolor{#994910}{I_r}\end{aligned}\right]`,
    r`\Delta U_{AB}=\sqrt3\cdot \textcolor{#1d4e89}{45}\left[\begin{aligned}&\frac{\textcolor{#087066}{316.84196}}{58\cdot \textcolor{#733b94}{240}}\\&+0.00008\cdot \textcolor{#994910}{148.67294}\end{aligned}\right]`,
    r`\approx 2.70113\ \mathrm V`
  ], book + "6–7 · מפל המתח בקטע AB",
    step("אילו זרמים עוברים כאן?",
      "הקטע מזין את כל ארבעת הלוחות. מחברים את הזרמים כמספרים מרוכבים. במודל השראי לוקחים את הרכיב הממשי ואת גודל הרכיב המדומה.",
      r`\underline I=I_a-jI_r`),
    step("מציבים את אורך הקטע והחתך שנבחר",
      "ההתנגדות מוכפלת בזרם הפעיל וההיגב בזרם ההיגבי. שורש שלוש ממיר למפל שלוב.",
      r`R=\frac{45}{58\cdot240},\quad X=0.00008\cdot45`,
      r`\Delta U\simeq\sqrt3(RI_a+XI_r)\approx2.70113\,\mathrm V`));

  add(4, [
    r`\Delta U_{BC}=\sqrt3\cdot \textcolor{#1d4e89}{l}\left[\begin{aligned}&\frac{\textcolor{#087066}{I_a}}{58\cdot \textcolor{#733b94}{F}}\\&+0.00008\cdot \textcolor{#994910}{I_r}\end{aligned}\right]`,
    r`\Delta U_{BC}=\sqrt3\cdot \textcolor{#1d4e89}{55}\left[\begin{aligned}&\frac{\textcolor{#087066}{151.24196}}{58\cdot \textcolor{#733b94}{120}}\\&+0.00008\cdot \textcolor{#994910}{78.12763}\end{aligned}\right]`,
    r`\approx 2.66549\ \mathrm V`
  ], book + "6–7 · מפל המתח בקטע BC",
    step("אילו זרמים עוברים כאן?",
      "הקטע מזין את הלוחות C, D ו־E. מחברים את הזרמים כמספרים מרוכבים. במודל השראי לוקחים את הרכיב הממשי ואת גודל הרכיב המדומה.",
      r`\underline I=I_a-jI_r`),
    step("מציבים את אורך הקטע והחתך שנבחר",
      "ההתנגדות מוכפלת בזרם הפעיל וההיגב בזרם ההיגבי. שורש שלוש ממיר למפל שלוב.",
      r`R=\frac{55}{58\cdot120},\quad X=0.00008\cdot55`,
      r`\Delta U\simeq\sqrt3(RI_a+XI_r)\approx2.66549\,\mathrm V`));

  add(4, [
    r`\Delta U_{CD}=\sqrt3\cdot \textcolor{#1d4e89}{l}\left[\begin{aligned}&\frac{\textcolor{#087066}{I_a}}{58\cdot \textcolor{#733b94}{F}}\\&+0.00008\cdot \textcolor{#994910}{I_r}\end{aligned}\right]`,
    r`\Delta U_{CD}=\sqrt3\cdot \textcolor{#1d4e89}{15}\left[\begin{aligned}&\frac{\textcolor{#087066}{97.98140}}{58\cdot \textcolor{#733b94}{70}}\\&+0.00008\cdot \textcolor{#994910}{40.95153}\end{aligned}\right]`,
    r`\approx 0.71212\ \mathrm V`
  ], book + "6–7 · מפל המתח בקטע CD",
    step("אילו זרמים עוברים כאן?",
      "הקטע מזין את הלוחות D ו־E. מחברים את הזרמים כמספרים מרוכבים. במודל השראי לוקחים את הרכיב הממשי ואת גודל הרכיב המדומה.",
      r`\underline I=I_a-jI_r`),
    step("מציבים את אורך הקטע והחתך שנבחר",
      "ההתנגדות מוכפלת בזרם הפעיל וההיגב בזרם ההיגבי. שורש שלוש ממיר למפל שלוב.",
      r`R=\frac{15}{58\cdot70},\quad X=0.00008\cdot15`,
      r`\Delta U\simeq\sqrt3(RI_a+XI_r)\approx0.71212\,\mathrm V`));

  add(4, [
    r`\Delta U_{DE}=\sqrt3\cdot \textcolor{#1d4e89}{l}\left[\begin{aligned}&\frac{\textcolor{#087066}{I_a}}{58\cdot \textcolor{#733b94}{F}}\\&+0.00008\cdot \textcolor{#994910}{I_r}\end{aligned}\right]`,
    r`\Delta U_{DE}=\sqrt3\cdot \textcolor{#1d4e89}{106}\left[\begin{aligned}&\frac{\textcolor{#087066}{47.63140}}{58\cdot \textcolor{#733b94}{35}}\\&+0.00008\cdot \textcolor{#994910}{24.40229}\end{aligned}\right]`,
    r`\approx 4.66630\ \mathrm V`
  ], book + "6–7 · מפל המתח בקטע DE",
    step("אילו זרמים עוברים כאן?",
      "הקטע מזין את לוח E בלבד. מחברים את הזרמים כמספרים מרוכבים. במודל השראי לוקחים את הרכיב הממשי ואת גודל הרכיב המדומה.",
      r`\underline I=I_a-jI_r`),
    step("מציבים את אורך הקטע והחתך שנבחר",
      "ההתנגדות מוכפלת בזרם הפעיל וההיגב בזרם ההיגבי. שורש שלוש ממיר למפל שלוב.",
      r`R=\frac{106}{58\cdot35},\quad X=0.00008\cdot106`,
      r`\Delta U\simeq\sqrt3(RI_a+XI_r)\approx4.6663\,\mathrm V`));

  add(5, [
    r`U_{ph}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3}`,
    r`U_{ph}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3}`,
    r`\approx230.9401\ \mathrm V`
  ], book + "3 · מתח על ענף בכוכב",
    step("בין אילו נקודות מחובר העומס?",
      "כל ענף מחובר בין קו לאפס. 400 וולט נמדדים בין שני קווים. במערכת מתח סימטרית ההפרש הווקטורי בין שני מתחי מופע בזווית 120 מעלות גדול פי שורש שלוש.",
      r`U^2=2U_{ph}^2(1-\cos120^\circ)`),
    step("מחלקים בשורש שלוש",
      "מוליך האפס מחובר ולכן זה המתח על כל עומס לפני הנתק.",
      r`U_{ph}=400/\sqrt3\approx230.94\,\mathrm V`));

  add(5, [
    r`I=\frac{P}{U_{ph}c}\angle(\theta-\cos^{-1}c)`,
    r`I_1=\frac{\textcolor{#1d4e89}{P_1}}{U_{ph}\textcolor{#087066}{c_1}}\angle(\textcolor{#733b94}{\theta_1}-\cos^{-1}\textcolor{#087066}{c_1})`,
    r`I_1=\frac{\textcolor{#1d4e89}{5500}}{230.9401\cdot \textcolor{#087066}{0.78}}\angle(\textcolor{#733b94}{0}^\circ-\cos^{-1}\textcolor{#087066}{0.78})`
  ], book + "3–4 · גודל הזרם וזוויתו",
    step("מבודדים את גודל הזרם",
      "כל עומס כאן חד־מופעי. מחלקים את ההספק הפעיל במתח המופע ובמקדם ההספק.",
      r`P=U_{ph}Ic,\qquad I=P/(U_{ph}c)`),
    step("מחסרים את זווית הפיגור",
      "הייחוס הוא מתח המופע הראשון. הזרם ההשראי מפגר אחר המתח שלו.",
      r`\theta_I=\theta_V-\cos^{-1}c`,
      r`\underline I_1=30.533\angle-38.74^\circ\,\mathrm A`));

  add(5, [
    r`I_2=\frac{\textcolor{#1d4e89}{P_2}}{U_{ph}\textcolor{#087066}{c_2}}\angle(\textcolor{#733b94}{\theta_2}-\cos^{-1}\textcolor{#087066}{c_2})`,
    r`I_2=\frac{\textcolor{#1d4e89}{7200}}{230.9401\cdot \textcolor{#087066}{0.84}}\angle(\textcolor{#733b94}{-120}^\circ-\cos^{-1}\textcolor{#087066}{0.84})`
  ], book + "3–4 · הזרם במופע השני",
    step("מוצאים גודל מההספק הפעיל",
      "מחלקים במתח שעל העומס ובמקדם ההספק שלו.",
      r`I_2=7200/(230.9401\cdot0.84)`),
    step("מתחילים מזווית המתח השני",
      "המתח כבר במינוס 120 מעלות. מחסרים ממנו את זווית הפיגור הנוספת.",
      r`\theta_2=-120^\circ-\cos^{-1}0.84`,
      r`\underline I_2\approx37.115\angle-152.86^\circ\,\mathrm A`));

  add(5, [
    r`I_3=\frac{\textcolor{#1d4e89}{P_3}}{U_{ph}\textcolor{#087066}{c_3}}\angle(\textcolor{#733b94}{\theta_3}-\cos^{-1}\textcolor{#087066}{c_3})`,
    r`I_3=\frac{\textcolor{#1d4e89}{8300}}{230.9401\cdot \textcolor{#087066}{0.89}}\angle(\textcolor{#733b94}{120}^\circ-\cos^{-1}\textcolor{#087066}{0.89})`
  ], book + "3–4 · הזרם במופע השלישי",
    step("מוצאים גודל מההספק הפעיל",
      "כאן משתמשים בנתונים של השורה השלישית בטבלה.",
      r`I_3=8300/(230.9401\cdot0.89)`),
    step("מתחילים מזווית המתח השלישי",
      "המתח בזווית חיובית של 120 מעלות. גם אחרי הפחתת זווית הפיגור נשארת זווית חיובית.",
      r`\theta_3=120^\circ-\cos^{-1}0.89`,
      r`\underline I_3\approx40.382\angle92.87^\circ\,\mathrm A`));

  add(5, [
    r`\begin{aligned}I_N&=\textcolor{#1d4e89}{I_1}\\[4pt]&{}+\textcolor{#087066}{I_2}\\[4pt]&{}+\textcolor{#733b94}{I_3}\end{aligned}`,
    r`\begin{aligned}I_N&=\textcolor{#1d4e89}{30.53295\mathopen{\angle}\underline{\quad -38.73942^\circ\,}}\\[4pt]&{}+\textcolor{#087066}{37.11537\mathopen{\angle}\underline{\quad -152.85988^\circ\,}}\\[4pt]&{}+\textcolor{#733b94}{40.38208\mathopen{\angle}\underline{\quad 92.87325^\circ\,}}\end{aligned}`,
    r`I_{N_1\to N_2}\approx12.03\mathopen{\angle}\underline{\quad -20.91^\circ\,}\ \mathrm A`
  ], book + "3–4 · חוק הזרמים בנקודת הכוכב",
    step("לאן חוזר הזרם?",
      "מחברים במחשבון את שלושת הזרמים עם הזוויות שלהם. הסכום שנכנס לצומת העומס חוזר באפס אל המקור.",
      r`\underline I_{N_2\to N_1}=\sum\underline I_k`,
      r`\approx12.03\angle159.09^\circ\,\mathrm A`),
    step("מה קורה אם הופכים חץ?",
      "כפל במינוס אחת מסובב את הווקטור בחצי סיבוב. הגודל נשאר זהה.",
      r`\underline I_{N_1\to N_2}=-\underline I_{N_2\to N_1}`,
      r`\approx12.03\angle-20.91^\circ\,\mathrm A`));

  add(5, [
    r`\begin{aligned}\underline S&=\textcolor{#1d4e89}{\frac{P_1}{c_1}\angle\cos^{-1}(c_1)}\\[4pt]&{}+\textcolor{#087066}{\frac{P_2}{c_2}\angle\cos^{-1}(c_2)}\\[4pt]&{}+\textcolor{#733b94}{\frac{P_3}{c_3}\angle\cos^{-1}(c_3)}\end{aligned}`,
    r`\begin{aligned}\underline S&=\textcolor{#1d4e89}{\frac{5.5}{0.78}\angle\cos^{-1}(0.78)}\\[4pt]&{}+\textcolor{#087066}{\frac{7.2}{0.84}\angle\cos^{-1}(0.84)}\\[4pt]&{}+\textcolor{#733b94}{\frac{8.3}{0.89}\angle\cos^{-1}(0.89)}\end{aligned}`
  ], book + "3–4 · סכום ההספקים המרוכבים",
    step("איזו זווית שייכת להספק?",
      "הספק מרוכב הוא מתח כפול צמוד הזרם. נשאר ההפרש בין זווית המתח לזווית הזרם של אותו ענף.",
      r`\underline S_k=\underline V_k\underline I_k^*`,
      r`=(P_k/c_k)\angle\cos^{-1}c_k`),
    step("מחברים בצורה מרוכבת",
      "בכל ענף ההפרש חיובי כי העומס השראי. זוויות המופעים כבר התבטלו בחיסור.",
      r`\sum\underline S_k\approx21+j13.3155\,\mathrm{kVA}`));

  add(5, [
    r`\mathrm{PF}=\frac{\textcolor{#1d4e89}{P}}{\sqrt{\textcolor{#1d4e89}{P}^2+\textcolor{#087066}{Q}^2}}`,
    r`\mathrm{PF}=\frac{\textcolor{#1d4e89}{21}}{\sqrt{\textcolor{#1d4e89}{21}^2+\textcolor{#087066}{13.315505}^2}}`,
    r`\approx0.84454`
  ], book + "3, 6 · מקדם הספק משותף לפי משולש ההספק",
    step("בונים משולש מהסכומים",
      "לפי הגדרת מקדם ההספק שבפתרון משתמשים בגודל סכום ההספקים המרוכבים.",
      r`\lvert\underline S\rvert=\sqrt{21^2+13.315505^2}`),
    step("לוקחים קוסינוס",
      "מחלקים את הניצב הפעיל ביתר. התוצאה השראית כי הרכיב ההיגבי הכולל חיובי.",
      r`c=21/\lvert\underline S\rvert\approx0.84454`));

  add(5, [
    r`Q_C=\textcolor{#1d4e89}{Q}-\textcolor{#087066}{P}\tan(\cos^{-1}\textcolor{#733b94}{c_{new}})`,
    r`Q_C=\textcolor{#1d4e89}{13.315505}-\textcolor{#087066}{21}\tan(\cos^{-1}\textcolor{#733b94}{0.95})`
  ], book + "16 · קיזוז לפני הנתק",
    step("מחשבים מה צריך להישאר",
      "ההספק הפעיל נשאר 21 קילוואט. הטנגנס קובע את היחס החדש בין ההספק ההיגבי לפעיל.",
      r`Q_{\rm target}=21\tan(\cos^{-1}0.95)`),
    step("הסוללה משלימה את ההפרש",
      "זה ההספק של שלושת הקבלים יחד.",
      r`Q_C=13.315505-Q_{\rm target}`,
      r`\approx6.41314\,\mathrm{kvar}`));

  add(5, [
    r`Y_C=i\frac{\textcolor{#1d4e89}{Q_C}}{3\cdot \textcolor{#087066}{U}^2}`,
    r`Y_C=i\frac{\textcolor{#1d4e89}{6413.138}}{3\cdot \textcolor{#087066}{400}^2}`,
    r`\approx0.013360705i\ \mathrm S`
  ], book + "4, 16 · מוליכות של קבל אחד במשולש",
    step("מוצאים זרם בקבל יחיד",
      "לפני הנתק כל קבל נותן שליש מהקיזוז ומחובר בין שני קווים. בקבל אידאלי גודל ההספק ההיגבי שווה למתח כפול זרם.",
      r`I_C=(Q_C/3)/400`),
    step("מחלקים במתח פעם נוספת",
      "מוליכות היא זרם חלקי מתח. הזרם מקדים בתשעים מעלות ולכן המוליכות מדומה וחיובית.",
      r`Y_C=j\frac{I_C}{400}=j\frac{6413.138}{3\cdot400^2}`));

  add(5, [
    r`\begin{aligned}Z_3&=\frac{\underline V_3}{\underline I_3}\\[4pt]&=\frac{230.9401\angle120^\circ}{40.38208\angle92.87325^\circ}\\[4pt]&\approx5.71888\angle27.12675^\circ\ \Omega\end{aligned}`,
    r`Y_3=\frac{1}{Z_3}\approx\frac{1}{5.71888\angle27.12675^\circ}`,
    r`\approx0.155625-0.07972905i\ \mathrm S`
  ], book + "3–4 · חוק אוהם וצמוד מרוכב",
    step("חוזרים לזרם מסעיף א׳",
      "מחלקים גדלים ומחסרים זוויות. כך מוצאים את העכבה לפני הנתק. מניחים שהיא נשארת קבועה.",
      r`Z_3=\frac{230.9401\angle120^\circ}{40.38208\angle92.87325^\circ}`,
      r`\approx5.71888\angle27.12675^\circ\,\Omega`),
    step("הופכים את העכבה",
      "המונה הוא אחד בזווית אפס. במעבר לצורה מלבנית מתקבל חלק מדומה שלילי.",
      r`Y_3=1/Z_3\approx0.17486\angle-27.12675^\circ`),
    step("למה לפעמים רואים מתח בריבוע?",
      "זו אותה דרך אחרי הצבה. לוקחים צמוד למשוואת ההספק ואז מחלקים בריבוע גודל המתח.",
      r`\underline S^*=\underline V^*\underline I=\lvert V\rvert^2Y`,
      r`Y_3=(P_3-jQ_3)/U_{ph}^2`));

  add(5, [
    r`V_X=\frac{\textcolor{#1d4e89}{Y_C}(\textcolor{#087066}{V_1+V_2})}{\textcolor{#733b94}{Y_3}+2\cdot \textcolor{#1d4e89}{Y_C}}`,
    r`V_X=\frac{\textcolor{#1d4e89}{0.013360705i}(\textcolor{#087066}{115.47005-200i})}{\textcolor{#733b94}{0.155625-0.07972905i}+2\cdot \textcolor{#1d4e89}{0.013360705i}}`
  ], book + "3–4 · משוואת הצומת אחרי הנתק, איור 5",
    step("מה עדיין מחובר לנקודה X?",
      "שני קבלים מחברים אותה למופעים הבריאים. העומס השלישי מחבר אותה לאפס. לכל ענף כותבים זרם לפי הפרש מתחים כפול מוליכות.",
      r`I_1^C=Y_C(V_1-V_X)`,
      r`I_2^C=Y_C(V_2-V_X)`),
    step("משווים זרם נכנס ליוצא",
      "פותחים סוגריים ומעבירים את כל האיברים עם המתח הלא ידוע לאותו אגף.",
      r`I_1^C+I_2^C=Y_3V_X`,
      r`Y_C(V_1+V_2)=(Y_3+2Y_C)V_X`),
    step("מחלקים במקדם של המתח",
      "את המנה מחשבים כמספר מרוכב. מתקבל מתח קטן אך שונה מאפס.",
      r`V_X=\frac{Y_C(V_1+V_2)}{Y_3+2Y_C}`,
      r`\lvert V_X\rvert\approx18.768\,\mathrm V`));

  add(5, [
    r`S'_3=\textcolor{#1d4e89}{S_3}\left(\frac{\textcolor{#087066}{\lvert V_X\rvert}}{\textcolor{#733b94}{U_{ph}}}\right)^2`,
    r`S'_3=\textcolor{#1d4e89}{(8.3+4.252216i)}\left(\frac{\textcolor{#087066}{18.76783}}{\textcolor{#733b94}{230.9401}}\right)^2`,
    r`\approx0.054816+0.028083i\ \mathrm{kVA}`
  ], book + "4 · העומס השלישי בעכבה קבועה",
    step("למה ההספק משתנה בריבוע?",
      "מציבים בחישוב ההספק את הזרם מחוק אוהם. כפל מתח בצמוד שלו נותן את ריבוע הגודל.",
      r`\underline I=Y\underline V`,
      r`\underline S=\underline V\underline I^*=\lvert V\rvert^2Y^*`),
    step("משווים לפני ואחרי",
      "המוליכות קבועה ולכן מצטמצמת. שני רכיבי ההספק קטנים באותו יחס.",
      r`\frac{\underline S'_3}{\underline S_3}=\left(\frac{18.76783}{230.9401}\right)^2\approx0.00660`));

  add(5, [
    r`Q'_C=\textcolor{#1d4e89}{Q_C}\cdot\frac{\textcolor{#087066}{U_{12}}^2+\textcolor{#733b94}{U_{1X}}^2+\textcolor{#994910}{U_{2X}}^2}{3\cdot400^2}`,
    r`Q'_C=\textcolor{#1d4e89}{6.413138}\cdot\frac{\textcolor{#087066}{400}^2+\textcolor{#733b94}{219.036}^2+\textcolor{#994910}{249.378}^2}{3\cdot400^2}`,
    r`\approx3.60961\ \mathrm{kvar}`
  ], book + "16 · הקיזוז בפועל אחרי הנתק",
    step("לכל קבל מתח אחר",
      "לפני הנתק כל קבל נתן שליש מהקיזוז ב־400 וולט. אחרי הנתק מוצאים מתח בין הדקי כל קבל בחיסור מרוכב.",
      r`U_{1X}=\lvert V_1-V_X\rvert,\quad U_{2X}=\lvert V_2-V_X\rvert`),
    step("מחברים שלוש תרומות",
      "הקבל בין המופעים הבריאים עדיין מקבל 400 וולט. לכל קבל כופלים ביחס המתחים בריבוע.",
      r`Q'_k=\frac{Q_C}{3}(U_k/400)^2`,
      r`\sum Q'_k\approx3.610\,\mathrm{kvar}`));

  add(5, [
    r`\begin{aligned}\underline S'&=\textcolor{#1d4e89}{S_1+S_2}\\[4pt]&{}+\textcolor{#087066}{S'_3}\\[4pt]&{}-\textcolor{#733b94}{iQ'_C}\end{aligned}`,
    r`\begin{aligned}\underline S'&=\textcolor{#1d4e89}{(12.7+9.063289i)}\\[4pt]&{}+\textcolor{#087066}{(0.054816+0.028083i)}\\[4pt]&{}-\textcolor{#733b94}{3.60961i}\end{aligned}`
  ], book + "4, 16 · מאזן ההספק אחרי הנתק",
    step("עומסים",
      "שני הראשונים עדיין מקבלים מתח מלא. מוסיפים את ההספק הקטן של השלישי במתח החדש.",
      r`P'=12.7+0.054816`),
    step("קבלים",
      "הקיזוז מקטין רק את הרכיב ההיגבי. מחשבים את המקדם מהסכומים החדשים.",
      r`Q'=9.063289+0.028083-3.60961`,
      r`c'=P'/\sqrt{P'^2+Q'^2}\approx0.919`));

  add(5, [
    r`Q'=\textcolor{#1d4e89}{Q_1+Q_2}-\frac{\textcolor{#087066}{Q_C}}{2}`,
    r`Q'=\textcolor{#1d4e89}{9.063289}-\frac{\textcolor{#087066}{6.413138}}{2}`,
    r`\approx5.85672\ \mathrm{kvar}`
  ], book + "16 · קירוב חלופי בהזנחת הענף השלישי",
    step("מתי נשאר חצי קיזוז?",
      "רק אם מזניחים את העומס השלישי, שני קבלים שווים מחוברים בטור בין המופעים הבריאים. כל אחד מקבל חצי מתח ונותן רבע מהספקו. הקבל הישיר נשאר במתח מלא.",
      r`Q'_C=\frac{Q_C}{3}(1+\tfrac14+\tfrac14)=\frac{Q_C}{2}`),
    step("מחסרים בקירוב הזה בלבד",
      "בהכללת העומס השלישי משתמשים במשוואת הצומת במקום חלוקת מתח שווה.",
      r`Q'=9.063289-6.413138/2`));

  add(5, [
    r`Q'=\textcolor{#1d4e89}{Q_1+Q_2}-\frac23\cdot \textcolor{#087066}{Q_C}`,
    r`Q'=\textcolor{#1d4e89}{9.063289}-\frac23\cdot \textcolor{#087066}{6.413138}`,
    r`\approx4.78786\ \mathrm{kvar}`
  ], book + "16 · כוכב עם מרכז מחובר לאפס",
    step("אילו קבלים מקבלים מתח?",
      "עם אפס מחובר שני קבלים ממשיכים לקבל מתח מופעי מלא. בענף שנותק אין מקור מתח, במודל המצב המתמיד.",
      r`Q'_C=2(Q_C/3)`),
    step("מחשבים את היתרה",
      "מחסרים את שני השלישים מהדרישה ההיגבית של העומסים הפעילים. בכוכב צף אין נקודת אפס קבועה והחישוב שונה.",
      r`Q'=9.063289-2\cdot6.413138/3`));

  add(6, [
    r`C=\textcolor{#1d4e89}{l_1}\cdot \textcolor{#087066}{c_1}+\textcolor{#733b94}{l_2}\cdot \textcolor{#994910}{c_2}`,
    r`C=\textcolor{#1d4e89}{40}\cdot \textcolor{#087066}{0.007}+\textcolor{#733b94}{35}\cdot \textcolor{#994910}{0.22}`,
    r`=0.28+7.70=7.98\ \mathrm{\mu F}`
  ], book + "22–23 · קיבול הרשת למופע",
    step("מתאימים יחידות",
      "ממירים את הנתונים למיקרו־פאראד לקילומטר. כופלים כל סוג קו באורך הכולל שלו.",
      r`C_{\rm air}=40\cdot0.007=0.28`,
      r`C_{\rm cable}=35\cdot0.22=7.70`),
    step("למה מחברים?",
      "הקיבולים בין אותו מופע לאדמה מחוברים במקביל במודל המרוכז. זה הסכום למופע אחד.",
      r`C=0.28+7.70=7.98\,\mathrm{\mu F}`));

  add(6, [
    r`I_C=2\pi \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C}\cdot\frac{\textcolor{#733b94}{U}}{\sqrt3}`,
    r`I_C=2\pi \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{7.98\cdot10^{-6}}\cdot\frac{\textcolor{#733b94}{33000}}{\sqrt3}`,
    r`\approx47.76459\ \mathrm A`
  ], book + "22 · זרם טעינה במצב תקין",
    step("מתח על הקיבול",
      "הקיבול מחובר בין מופע לאדמה. במצב מאוזן הוא מקבל מתח מופעי.",
      r`U_{ph}=33000/\sqrt3`),
    step("חוק אוהם לקבל",
      "מחלקים בהיגב הקיבולי. חלוקה בשבר הופכת לכפל. מציבים קיבול בפאראד ותדר של 50 הרץ כמונח בפתרון.",
      r`X_C=1/(2\pi fC)`,
      r`I_C=U_{ph}/X_C\approx47.76\,\mathrm A`));

  add(6, [
    r`I_{CT}=\textcolor{#1d4e89}{I_C}\frac{\textcolor{#087066}{I_{2n}}}{\textcolor{#733b94}{I_{1n}}}`,
    r`I_{CT}=\textcolor{#1d4e89}{47.76459}\frac{\textcolor{#087066}{5}}{\textcolor{#733b94}{800}}`,
    r`\approx0.29853\ \mathrm A`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 8 · יחס שנאי הזרם CT1",
    step("קוראים את היחס",
      "כאשר בראשוני זורמים 800 אמפר, במשני מתקבלים 5 אמפר במודל אידאלי.",
      r`I_2/I_1=5/800`),
    step("מעבירים את רכיב הטעינה למשני",
      "זה רק הרכיב הקיבולי המבוקש. הזרם בראשוני גדול פי 160.",
      r`I_{2,C}=47.76459/160\approx0.299\,\mathrm A`));

  add(6, [
    r`I_{C,f}=3\cdot \textcolor{#1d4e89}{I_C}`,
    r`I_{C,f}=3\cdot \textcolor{#1d4e89}{47.76459}`,
    r`\approx143.294\ \mathrm A`
  ], book + "22 · זרם קיבולי בתקלה לאדמה",
    step("למה מופיע שלוש?",
      "בתקלה מלאה נקודת האפס זזה במתח נגדי למתח המופע הפגוע. ההיסט הזה מתווסף לשלושת מתחי המופע שסכומם המקורי אפס. במופע הפגוע המתח לאדמה מתאפס.",
      r`V_1+V_2+V_3=0`,
      r`\sum(V_k-V_2)=-3V_2`),
    step("עוברים ממתח לזרם",
      "כופלים את סכום המתחים במוליכות הקיבולית ולוקחים גודל. זה הזרם לפני הפחתת תרומת הסליל.",
      r`I_{C,f}=3\omega C U_{ph}=3I_C`));

  add(6, [
    r`I_L=\frac{\textcolor{#1d4e89}{U}/\sqrt3}{2\pi \textcolor{#087066}{f}\cdot \textcolor{#733b94}{L}}`,
    r`I_L=\frac{\textcolor{#1d4e89}{33000}/\sqrt3}{2\pi \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.5}}`,
    r`\approx121.292\ \mathrm A`
  ], book + "22 · זרם סליל הכיבוי",
    step("איזה מתח פועל על הסליל?",
      "הסליל בין נקודת האפס לאדמה. בתקלה מלאה מופיע עליו בקירוב מתח מופעי.",
      r`U_L=33000/\sqrt3`),
    step("חוק אוהם לסליל",
      "מחשבים היגב בתדר הרשת ומחלקים בו את המתח האפקטיבי.",
      r`X_L=2\pi\cdot50\cdot0.5`,
      r`I_L=U_L/X_L\approx121.292\,\mathrm A`));

  add(6, [
    r`I_f=3\cdot \textcolor{#1d4e89}{I_C}-\frac{\textcolor{#087066}{U}/\sqrt3}{2\pi \textcolor{#733b94}{f}\cdot \textcolor{#994910}{L}}`,
    r`I_f=3\cdot \textcolor{#1d4e89}{47.76459}-\frac{\textcolor{#087066}{33000}/\sqrt3}{2\pi \textcolor{#733b94}{50}\cdot \textcolor{#994910}{0.5}}`
  ], book + "22 · הזרם שנותר בתקלה",
    step("למה מחסרים?",
      "במודל ללא הפסדים זרם קבל מקדים בתשעים מעלות וזרם סליל מפגר בתשעים מעלות ביחס לאותו מתח. לכן תרומותיהם מנוגדות.",
      r`90^\circ-(-90^\circ)=180^\circ`),
    step("מי גדול יותר?",
      "הרכיב הקיבולי גדול יותר. נשאר זרם קיבולי בנקודת התקלה.",
      r`I_f=143.294-121.292\approx22.00\,\mathrm A`));

  add(6, [
    r`U_{L,\rm rms}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3}`,
    r`U_{L,\rm rms}=\frac{\textcolor{#1d4e89}{33}}{\sqrt3}`,
    r`\approx19.0526\ \mathrm{kV}`
  ], book + "22 · מתח יעיל על סליל הכיבוי",
    step("עוקבים אחרי הדקי הסליל",
      "הדק אחד באפס השנאי והשני באדמה. בתקלה מלאה המופע הפגוע נמצא בפוטנציאל האדמה.",
      r`V_{L2,E}=0`),
    step("מה נשאר בין ההדקים?",
      "הפרש הפוטנציאלים בגודל שווה למתח בין האפס למופע הפגוע. הנתון 33 קילו־וולט הוא מתח שלוב.",
      r`U_L=33/\sqrt3\approx19.05\,\mathrm{kV}`));

  add(6, [
    r`\widehat U_L=\sqrt2\cdot \textcolor{#1d4e89}{U_{L,\rm rms}}`,
    r`\widehat U_L=\sqrt2\cdot \textcolor{#1d4e89}{19.0526}`,
    r`\approx26.9444\ \mathrm{kV}`
  ], book + "3, 22 · מעבר מערך יעיל לשיא",
    step("מהו ערך יעיל של סינוס?",
      "הממוצע של סינוס בריבוע במחזור הוא חצי. הוצאת שורש נותנת את הקשר לערך השיא.",
      r`U_{\rm rms}=\widehat U/\sqrt2`),
    step("מבודדים את השיא",
      "זה השיא של הסינוס במודל השאלה.",
      r`\widehat U=\sqrt2\cdot19.0526\approx26.94\,\mathrm{kV}`));

  add(6, [
    r`(V_1+V_N)-(V_2+V_N)=V_1-V_2`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 8 · הפרש בין שני מופעים בזמן תקלה",
    step("שני המתחים זזים יחד",
      "בתיאור ביחס לאדמה מתווסף לשני המופעים אותו מתח של נקודת האפס.",
      r`V_{1E}=V_1+V_N,\quad V_{2E}=V_2+V_N`),
    step("מחסרים",
      "התוספת המשותפת מתבטלת. בהזנחת מפלים המתח השלוב נשמר.",
      r`V_{12}=V_{1E}-V_{2E}=V_1-V_2`));

  add(6, [
    r`U_{12,L}=\textcolor{#1d4e89}{U_{12,H}}\cdot\frac{\textcolor{#087066}{U_{Ln}}}{\textcolor{#733b94}{U_{Hn}}}`,
    r`U_{12,L}=\textcolor{#1d4e89}{33}\cdot\frac{\textcolor{#087066}{0.4}}{\textcolor{#733b94}{33}}`,
    r`=0.4\ \mathrm{kV}=400\ \mathrm V`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 8 · שנאי החלוקה בסעיף ד׳",
    step("בוחרים את השנאי הנכון",
      "כאן מדובר בשנאי החלוקה הנוסף. יחס המתחים שעל לוחיתו מתייחס למתחים שלובים בשני הצדדים.",
      r`U_{L}/U_{H}=0.4/33`),
    step("מעבירים את המתח השלוב שנשמר",
      "אין צורך בגורם נוסף לחיבור הליפופים. הסטת זווית אינה משנה את הגודל המבוקש.",
      r`U_{12,L}=33(0.4/33)=0.4\,\mathrm{kV}`));

  add(6, [
    r`I_{\rm lim}=\frac12\cdot\frac{\textcolor{#1d4e89}{S_n}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I_{\rm lim}=\frac12\cdot\frac{\textcolor{#1d4e89}{45\cdot10^6}}{\sqrt3\cdot \textcolor{#087066}{33000}}`,
    r`\approx393.64791\ \mathrm A`
  ], book + "3, 22 · הגבלת זרם בצד 33 קילו־וולט",
    step("חוזרים לשנאי התחנה",
      "מוצאים את הזרם הנקוב בצד שבו מחובר אמצעי ההארקה.",
      r`I_n=\frac{45\cdot10^6}{\sqrt3\cdot33000}\approx787.30\,\mathrm A`),
    step("לוקחים מחצית",
      "זה הגבול שנקבע בסעיף ה׳ של השאלה.",
      r`I_{\rm lim}=I_n/2\approx393.65\,\mathrm A`));

  add(6, [
    r`X_T=\frac{\textcolor{#1d4e89}{u_k\%}}{100}\cdot\frac{\textcolor{#087066}{U}^2}{\textcolor{#733b94}{S_n}}`,
    r`X_T=\frac{\textcolor{#1d4e89}{12}}{100}\cdot\frac{\textcolor{#087066}{33}^2}{\textcolor{#733b94}{45}}`,
    r`=2.904\ \Omega`
  ], book + "12, 22 · היגב השנאי",
    step("מתח קצר וזרם נקוב",
      "כדי להזרים זרם נקוב בניסוי הקצר נדרשים 12 אחוז ממתח המופע הנקוב.",
      r`U_{k,ph}=0.12U/\sqrt3`,
      r`I_n=S_n/(\sqrt3 U)`),
    step("מחלקים לפי חוק אוהם",
      "מזניחים את התנגדות השנאי. קילו־וולט בריבוע חלקי מגה־וולט־אמפר נותן אוהם.",
      r`X_T\simeq U_{k,ph}/I_n`,
      r`=0.12\cdot33^2/45=2.904\,\Omega`));

  add(6, [
    r`R_{\min}=\sqrt{\left(\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{I_{\rm lim}}}\right)^2-\textcolor{#733b94}{X_T}^2}`,
    r`R_{\min}=\sqrt{\left(\frac{\textcolor{#1d4e89}{19052.559}}{\textcolor{#087066}{393.64791}}\right)^2-\textcolor{#733b94}{2.904}^2}`,
    r`\approx48.3128\ \Omega`
  ], book + "22 · הגבלה בענף ההארקה בתחנה",
    step("איזו עכבה נדרשת?",
      "במודל הענף שבנוסחאון הנגד והיגב השנאי בטור. בגבול הזרם מחלקים מתח מופעי בזרם המותר.",
      r`\lvert Z\rvert=U_{ph}/I_{\rm lim}`),
    step("מבודדים את הנגד בפיתגורס",
      "הזרם הקיבולי של הרשת אינו עובר כולו בענף הזה. בדיקת הזרם הכולל במקום התקלה מופיעה בנפרד.",
      r`\lvert Z\rvert^2=R^2+X_T^2`,
      r`R_{\min}=\sqrt{\lvert Z\rvert^2-X_T^2}\approx48.313\,\Omega`));

  add(6, [
    r`C'=\textcolor{#1d4e89}{C}+\textcolor{#087066}{\Delta l}\cdot \textcolor{#733b94}{c_2}`,
    r`C'=\textcolor{#1d4e89}{7.98}+\textcolor{#087066}{30}\cdot \textcolor{#733b94}{0.22}`,
    r`=14.58\ \mathrm{\mu F}`
  ], book + "22–23 · הארכת הכבל התת־קרקעי",
    step("מה התווסף?",
      "לוקחים את הקיבול לקילומטר של כבל תת־קרקעי וכופלים רק באורך הנוסף.",
      r`\Delta C=30\cdot0.22=6.60\,\mathrm{\mu F}`),
    step("מעדכנים פעם אחת",
      "הקיבול המקורי כולל כבר את כל הקווים הישנים.",
      r`C'=7.98+6.60=14.58\,\mathrm{\mu F}`));

  add(6, [
    r`I'_{C,f}=3\cdot2\pi \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C'}\cdot \textcolor{#733b94}{U_{ph}}`,
    r`I'_{C,f}=3\cdot2\pi \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{14.58\cdot10^{-6}}\cdot \textcolor{#733b94}{19052.559}`,
    r`\approx261.80743\ \mathrm A`
  ], book + "22 · תרומת הקיבול לאחר ההרחבה",
    step("מחשבים מחדש למופע אחד",
      "המתח והתדר נשארו קבועים ולכן הזרם גדל ביחס ישר לקיבול.",
      r`I'_C=2\pi f C' U_{ph}`),
    step("עוברים למצב תקלה",
      "בתקלה מלאה לאדמה הסכום הווקטורי של הזרמים הקיבוליים שווה בגודלו לפי שלושה מזרם הטעינה התקין למופע.",
      r`I'_{C,f}=3I'_C\approx261.81\,\mathrm A`));

  add(6, [
    r`R_{\min}=\frac{\textcolor{#1d4e89}{U_{ph}}}{\sqrt{\textcolor{#087066}{I_{\rm lim}}^2-\textcolor{#733b94}{I'_{C,f}}^2}}`,
    r`R_{\min}=\frac{\textcolor{#1d4e89}{19052.559}}{\sqrt{\textcolor{#087066}{393.64791}^2-\textcolor{#733b94}{261.80743}^2}}`,
    r`\approx64.8123\ \Omega`
  ], book + "22 · חישוב חלופי לזרם הכולל בנקודת התקלה",
    step("מה מגבילים הפעם?",
      "רק אם הגבול חל על סכום הזרמים במקום התקלה, כוללים גם את הקיבול. כאן מזניחים את היגב המקור ולכן זרם הנגד וזרם הקבל ניצבים.",
      r`I_{\rm lim}^2=I_R^2+(I'_{C,f})^2`),
    step("מוצאים את הזרם שמותר לנגד להעביר",
      "מוציאים שורש ורק אז משתמשים בחוק אוהם. זו הערכה בהנחה שונה מהחישוב לענף התחנה.",
      r`I_R=\sqrt{393.648^2-261.807^2}`,
      r`R_{\min}=19052.56/I_R\approx64.81\,\Omega`));

  add(7, [
    r`P=\textcolor{#1d4e89}{n}\cdot \textcolor{#087066}{P_1}\cdot \textcolor{#733b94}{k}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · עמודות הכמות, ההספק ומקדם ההתלכדות",
    step("מוצאים הספק מותקן",
      "כופלים את מספר הצרכנים בהספק הפעיל של צרכן יחיד באותה שורה.",
      r`P_{\rm installed}=nP_1`),
    step("כמה פועל יחד?",
      "כופלים במקדם ההתלכדות פעם אחת לכל קבוצה. לדוגמה, המכשירים הממונעים תורמים מחצית מההספק המותקן בשורה הראשונה.",
      r`P=kP_{\rm installed}`,
      r`15\cdot3\cdot0.5=22.5\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{P}\tan(\cos^{-1} \textcolor{#087066}{c})`
  ], book + "3, 6 · משולש ההספק בכל שורת צרכנים",
    step("קוראים את העמודה האחרונה",
      "מקדם ההספק הוא קוסינוס הזווית. במחשבון מוצאים את הזווית בעזרת קוסינוס הפוך.",
      r`\varphi=\cos^{-1}c`),
    step("מבודדים את הניצב ההיגבי",
      "הטנגנס הוא הניצב שמול הזווית חלקי הניצב הסמוך. לוקחים את ההספק הפעיל שכבר תוקן לפי ההתלכדות.",
      r`\tan\varphi=Q/P\quad\Rightarrow\quad Q=P\tan\varphi`));

  add(7, [
    r`\underline S=\textcolor{#1d4e89}{P}+i\,\textcolor{#087066}{Q}`,
    r`\underline S=\textcolor{#1d4e89}{602.9}+i\,\textcolor{#087066}{290.971}`
  ], book + "3–4 · דרישת המתחם",
    step("מחברים לפי סוג ההספק",
      "סוכמים את שבע השורות פעם אחת. לבחירת ההזנה נבדק מצב שבו אין ייצור מקומי.",
      r`P=\sum P_k=602.9,\quad Q=\sum Q_k\approx290.971`),
    step("עוברים מגודל מרוכב לאורך",
      "הפעיל על הציר הממשי וההיגבי על הציר המדומה. את גודל הסכום מוצאים בפיתגורס.",
      r`\underline S=P+jQ`,
      r`\lvert S\rvert=\sqrt{P^2+Q^2}\approx669.44\,\mathrm{kVA}`));

  add(7, [
    r`I_B=\frac{\textcolor{#1d4e89}{S_{\max}}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I_B=\frac{\textcolor{#1d4e89}{669.442}}{\sqrt3\cdot \textcolor{#087066}{0.4}}`,
    r`\approx966.26\ \mathrm A`
  ], book + "3 · זרם התכנון של המפסק",
    step("מבודדים זרם",
      "מניחים הזנה מאוזנת במתח שלוב של 400 וולט. גודל ההספק המדומה כבר כולל את השפעת מקדם ההספק.",
      r`S=\sqrt3 UI`),
    step("מתאימים יחידות",
      "קילו־וולט־אמפר חלקי קילו־וולט נותן אמפר. מהאפשרויות בשאלה בוחרים 1000 אמפר וממשיכים לבדיקת הכבלים.",
      r`I_B=669.442/(\sqrt3\cdot0.4)\approx966.26\,\mathrm A`));

  add(7, [
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{I_n}}{\textcolor{#087066}{n}\cdot \textcolor{#733b94}{C_2 C_3}\cdot \textcolor{#994910}{C_4}}`,
    r`I_{z,\min}=\frac{\textcolor{#1d4e89}{1000}}{\textcolor{#087066}{7}\cdot \textcolor{#733b94}{1\cdot1}\cdot \textcolor{#994910}{0.54}}`,
    r`\approx264.55\ \mathrm A`
  ], rules + " · טבלאות 2–4 בעמ׳ 381–382",
    step("מתחילים מכושר ההעמסה הדרוש",
      "בשבעה כבלים זהים עם חלוקה שווה כופלים את הערך הטבלאי לכבל במקדם התיקון ובשבע. רוצים להגיע לפחות לדירוג המפסק.",
      r`7 I_z C\ge1000`),
    step("למה מחלקים במקדם?",
      "חוזרים מהזרם המותר בפועל לערך שלפני ההפחתה. בטבלאות 2 ו־3 מתקבל אחד לקרקע ב־30 מעלות, בידוד 90 והתנגדות תרמית 2.5. בהנחת הקיבוץ שבפתרון, בטבלה 4 שורה 1 ועמודת שבעה מתקבל 0.54.",
      r`I_z\ge1000/(7\cdot0.54)\approx264.55\,\mathrm A`));

  add(7, [
    r`I'_{z,\Sigma}=\textcolor{#1d4e89}{n}\cdot \textcolor{#087066}{I_z}\cdot \textcolor{#733b94}{C}`,
    r`I'_{z,\Sigma}=\textcolor{#1d4e89}{7}\cdot \textcolor{#087066}{286}\cdot \textcolor{#733b94}{0.54}`,
    r`=1081.08\ \mathrm A`
  ], rules + " · שיטה ל׳ בעמ׳ 400 וטבלה 90.6 בעמ׳ 394",
    step("קוראים את עמודת אלומיניום תלת־מופעי",
      "לפי שיטת ההתקנה שהונחה ובידוד 90 מעלות, בשורת 240 ממ״ר מתקבלים 253 אמפר ובשורת 300 ממ״ר מתקבלים 286 אמפר לכבל.",
      r`253<264.55<286`),
    step("בודקים בכיוון ההפוך",
      "מתקנים את כושר ההעמסה לכבל אחד ומחברים שבעה כבלים זהים. הבחירה כאן לפי העמסת יתר בלבד.",
      r`I'_{z,\Sigma}=7(286\cdot0.54)=1081.08\,\mathrm A`));

  add(7, [
    r`I_B\le I_n\le I'_{z,\Sigma}`,
    r`966.26\le1000\le1081.08`
  ], rules + " · תנאי זרם העבודה",
    step("הגבול התחתון",
      "דירוג המפסק צריך להספיק לזרם העבודה המחושב.",
      r`I_B\le I_n`),
    step("הגבול העליון",
      "משווים לכושר ההעמסה לאחר תיקונים של כל הכבלים יחד. שני הגבולות מתקיימים באמפר.",
      r`I_n\le I'_{z,\Sigma}`,
      r`966.26\le1000\le1081.08`));

  add(7, [
    r`I_2\le1.45I'_{z,\Sigma}`,
    r`1.3\cdot1000\le1.45\cdot1081.08`,
    r`1300\le1567.57\ \mathrm A`
  ], rules + " · זרם הפעלה מובטח, טבלה בעמ׳ 373",
    step("מאיפה מגיע 1.3?",
      "בשורת המפסק האוטומטי המתאים להנחת הפתרון, זרם ההפעלה המובטח הוא פי 1.3 מהדירוג. סוג המבטח קובע איזה מקדם לקרוא.",
      r`I_2=1.3\cdot1000=1300\,\mathrm A`),
    step("ומהו 1.45?",
      "זה המקדם בצד כושר ההעמסה בתנאי השני בתקנה. מציבים את הזרם המתוקן של כל שבעת הכבלים.",
      r`I_2\le1.45 I'_{z,\Sigma}`,
      r`1300\le1.45\cdot1081.08\approx1567.57`));

  add(7, [
    r`Q_{PV}=\textcolor{#1d4e89}{P_{PV}}\tan(\cos^{-1}\textcolor{#087066}{c})`,
    r`Q_{PV}=\textcolor{#1d4e89}{500}\tan(\cos^{-1}\textcolor{#087066}{0.95})`,
    r`\approx164.342\ \mathrm{kvar}`
  ], book + "3, 6 · רכיב הייצור ההיגבי",
    step("מתחילים מנתוני הממיר",
      "מוצאים את זווית ההספק ממקדם ההספק הנתון.",
      r`\varphi=\cos^{-1}0.95`),
    step("מחשבים גודל ובוחרים סימן במאזן",
      "הטנגנס נותן יחס בין הרכיב ההיגבי לפעיל. בפתרון העיקרי מניחים שהממיר מספק גם הספק היגבי.",
      r`Q_{PV}=500\tan\varphi\approx164.342\,\mathrm{kvar}`));

  add(7, [
    r`\begin{aligned}P&=602.9-500=102.9\ \mathrm{kW}\\[3pt]Q&=290.971-164.342\\[3pt]&=126.629\ \mathrm{kvar}\end{aligned}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · מאזן הספק בייצור מלא",
    step("כמה הספק פעיל מגיע מהרשת?",
      "הייצור המקומי מכסה חלק מהצריכה. הרשת משלימה את ההפרש בקילוואט.",
      r`P=602.9-500=102.9`),
    step("מה קורה לרכיב ההיגבי?",
      "בהנחת אספקה מהממיר מחסרים גם אותו, בקילו־ואר. אם הממיר צורך הספק היגבי הסימן מתהפך.",
      r`Q=290.971-164.342=126.629`));

  add(7, [
    r`R=\frac{1000\cdot \textcolor{#1d4e89}{l}}{\textcolor{#087066}{\gamma}\cdot \textcolor{#733b94}{F}\cdot \textcolor{#994910}{n}}`,
    r`R=\frac{1000\cdot \textcolor{#1d4e89}{50}}{\textcolor{#087066}{34}\cdot \textcolor{#733b94}{300}\cdot \textcolor{#994910}{7}}`,
    r`\approx0.700280\ \mathrm{m\Omega}`
  ], book + "6, 13 · התנגדות שקולה של שבעה כבלים",
    step("מתחילים ממוליך אחד",
      "מציבים אורך במטרים, מוליכות אלומיניום לפי הנחת הפתרון וחתך בממ״ר. זה אורך חד־כיווני בחישוב תלת־מופעי.",
      r`R_1=50/(34\cdot300)\,\Omega`),
    step("שבעה מסלולים שווים במקביל",
      "מחלקים בשבע ומכפילים באלף כדי להציג במילי־אוהם.",
      r`R=1000R_1/7\approx0.70028\,\mathrm{m\Omega}`));

  add(7, [
    r`X=\frac{1000\cdot \textcolor{#1d4e89}{x_0}\cdot \textcolor{#087066}{l_{km}}}{\textcolor{#733b94}{n}}`,
    r`X=\frac{1000\cdot \textcolor{#1d4e89}{0.08}\cdot \textcolor{#087066}{0.05}}{\textcolor{#733b94}{7}}`,
    r`\approx0.571429\ \mathrm{m\Omega}`
  ], book + "13 · היגב שקול בהנחת נתון לכבל",
    step("מתאימים יחידות",
      "האורך 50 מטר, כלומר 0.05 ק״מ. כופלים בהיגב לקילומטר וממירים למילי־אוהם.",
      r`X_1=1000\cdot0.08\cdot0.05=4\,\mathrm{m\Omega}`),
    step("מחלקים פעם אחת בלבד",
      "אם הנתון מתייחס לכבל בודד ומזניחים צימוד הדדי, שבעה מסלולים שווים במקביל מקטינים את ההיגב פי שבעה.",
      r`X=4/7\approx0.57143\,\mathrm{m\Omega}`));

  add(7, [
    r`\Delta U\simeq\frac{\begin{aligned}&\textcolor{#1d4e89}{P R}\\&+\textcolor{#087066}{Q X}\end{aligned}}{\textcolor{#733b94}{U}}`,
    r`\Delta U\simeq\frac{\begin{aligned}&\textcolor{#1d4e89}{102.9\cdot0.700280}\\&+\textcolor{#087066}{126.629\cdot0.571429}\end{aligned}}{\textcolor{#733b94}{400}}`
  ], book + "6–7 · מפל מתח בהנחת היגב לכבל",
    step("מתחילים מרכיבי הזרם",
      "במפל השלוב מחליפים את הזרם הפעיל וההיגבי בהספקי הרשת אחרי הפחתת הייצור.",
      r`\Delta U\simeq\sqrt3(RI_a+XI_r)`,
      r`\sqrt3 I_a=P/U,\quad\sqrt3 I_r=Q/U`),
    step("מציבים עכבה שקולה",
      "גורם האלף של ההספק מתקזז עם המילי של העכבה. מחלקים במתח בוולט.",
      r`\Delta U\simeq\frac{PR+QX}{400}\approx0.361\,\mathrm V`));

  add(7, [
    r`\Delta U\simeq\frac{\textcolor{#1d4e89}{PR}+\textcolor{#087066}{QX}}{\textcolor{#733b94}{U}}`,
    r`\Delta U\simeq\frac{\textcolor{#1d4e89}{102.9\cdot0.700280}+\textcolor{#087066}{126.629\cdot4}}{\textcolor{#733b94}{400}}`,
    r`\approx1.4464\ \mathrm V`
  ], book + "6–7 · חלופה כשההיגב כבר שקול",
    step("מה משתנה בהצבה?",
      "אם הנתון לקילומטר מתאר את כל הקו, ההיגב לאורך 50 מטר כבר כולל את החיבור במקביל.",
      r`X=0.08\cdot0.05=0.004\,\Omega`),
    step("משתמשים באותו מאזן",
      "ההתנגדות וההספקים נשארים כפי שחושבו. מציבים ארבעה מילי־אוהם ברכיב ההיגבי.",
      r`\Delta U\simeq\frac{102.9R+126.629\cdot4}{400}`,
      r`\approx1.446\,\mathrm V`));

  add(7, [
    r`P=\textcolor{#1d4e89}{P_L}-\textcolor{#087066}{k}\cdot \textcolor{#733b94}{P_{PV}}`,
    r`P=\textcolor{#1d4e89}{602.9}-\textcolor{#087066}{0.3}\cdot \textcolor{#733b94}{500}`,
    r`=452.9\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · ייצור חלקי, סעיף ה׳",
    step("על מה פועל מקדם התפוקה?",
      "רק על ייצור המערכת הסולארית. דרישת הצרכנים נשארת כפי שחושבה.",
      r`P_{\rm gen}=0.3\cdot500=150\,\mathrm{kW}`),
    step("מה עובר בקו?",
      "מחסרים את הייצור הנוכחי מהעומס.",
      r`P=602.9-150=452.9\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{Q_L}-\textcolor{#087066}{k}\cdot \textcolor{#733b94}{Q_{PV}}`,
    r`Q=\textcolor{#1d4e89}{290.971}-\textcolor{#087066}{0.3}\cdot \textcolor{#733b94}{164.342}`,
    r`\approx241.6684\ \mathrm{kvar}`
  ], book + "3, 6 · מאזן היגבי בייצור חלקי",
    step("למה גם כאן כופלים ב־0.3?",
      "מניחים שמקדם ההספק של הממיר קבוע. לכן הרכיב ההיגבי קטן באותו יחס כמו הפעיל.",
      r`Q_{\rm gen}/P_{\rm gen}=\tan\varphi`),
    step("מחשבים את השארית לרשת",
      "בהנחת אספקה היגבית מהממיר מחסרים את התרומה המוקטנת.",
      r`Q=290.971-0.3\cdot164.342`,
      r`\approx241.6684\,\mathrm{kvar}`));

  add(7, [
    r`I=\frac{\textcolor{#1d4e89}{\lvert S\rvert}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I=\frac{\textcolor{#1d4e89}{513.344}}{\sqrt3\cdot \textcolor{#087066}{0.4}}`,
    r`\approx740.948\ \mathrm A`
  ], book + "3 · זרם בייצור חלקי",
    step("מחברים רכיבים ניצבים",
      "לוקחים את ההספקים שנשארו לרשת באותו מצב ייצור.",
      r`S=\sqrt{452.9^2+241.6684^2}\approx513.34\,\mathrm{kVA}`),
    step("מוצאים את הזרם הכולל",
      "מחלקים במתח השלוב ובשורש שלוש. משתמשים בהמשך בהתנגדות השקולה של כל הכבלים.",
      r`I=S/(\sqrt3\cdot0.4)\approx740.95\,\mathrm A`));

  add(7, [
    r`\Delta P=3\cdot \textcolor{#1d4e89}{I}^2\cdot \textcolor{#087066}{R}`,
    r`\Delta P=3\cdot \textcolor{#1d4e89}{740.948}^2\cdot \textcolor{#087066}{0.000700280}`,
    r`\approx1153.37\ \mathrm W`
  ], book + "9 · הפסדי חום בקו",
    step("מה מתחמם?",
      "בכל מופע ההפסד הוא ריבוע הזרם כפול ההתנגדות. ממירים את ההתנגדות השקולה ממילי־אוהם לאוהם.",
      r`R=0.70028/1000\,\Omega`),
    step("למה כופלים בשלוש בלבד?",
      "שלושה מופעים נושאים זרם שווה. שבעת הכבלים כבר נכללים בהתנגדות השקולה לכל מופע.",
      r`3\cdot740.948^2 R\approx1153\,\mathrm W`));

  add(7, [
    r`P=\textcolor{#1d4e89}{15}\cdot \textcolor{#087066}{3}\cdot \textcolor{#733b94}{0.5}`,
    r`=22.5\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=15\cdot3=45`),
    step("מיישמים התלכדות",
      "לפי המקדם בשורה הזאת מביאים בחשבון 50 אחוזים מההספק המותקן. בדוגמת הפתיחה ובטבלה משתמשים באותה שורה ראשונה וסופרים אותה פעם אחת בסכום.",
      r`P=45\cdot0.5=22.5\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{22.5}\tan(\cos^{-1} \textcolor{#087066}{0.95})`,
    r`\approx7.3954\ \mathrm{kvar}`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(0.95)\approx18.195^\circ`),
    step("כופלים בטנגנס",
      "במשולש ההספק הטנגנס שווה לרכיב ההיגבי חלקי הפעיל. מציבים את ההספק הפעיל של הקבוצה אחרי התלכדות ושומרים את מלוא דיוק הזווית.",
      r`Q=22.5\tan\varphi\approx7.3954\,\mathrm{kvar}`));

  add(7, [
    r`P=\textcolor{#1d4e89}{10}\cdot \textcolor{#087066}{5}\cdot \textcolor{#733b94}{1}`,
    r`=50\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=10\cdot5=50`),
    step("מיישמים התלכדות",
      "המקדם אחד ולכן כל ההספק המותקן נכלל בחישוב.",
      r`P=50\cdot1=50\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{50}\tan(\cos^{-1} \textcolor{#087066}{0.95})`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(0.95)\approx18.195^\circ`),
    step("כופלים בטנגנס",
      "במשולש ההספק הטנגנס שווה לרכיב ההיגבי חלקי הפעיל. מציבים את ההספק הפעיל של הקבוצה אחרי התלכדות ושומרים את מלוא דיוק הזווית.",
      r`Q=50\tan\varphi\approx16.4342\,\mathrm{kvar}`));

  add(7, [
    r`P=\textcolor{#1d4e89}{1}\cdot \textcolor{#087066}{25}\cdot \textcolor{#733b94}{1}`,
    r`=25\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=1\cdot25=25`),
    step("מיישמים התלכדות",
      "המקדם אחד ולכן כל ההספק המותקן נכלל בחישוב.",
      r`P=25\cdot1=25\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{25}\tan(\cos^{-1} \textcolor{#087066}{1})`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(1)\approx0.000^\circ`),
    step("כופלים בטנגנס",
      "בזווית אפס גם הטנגנס אפס ולכן התאורה בשאלה אינה מוסיפה הספק היגבי.",
      r`Q=25\tan\varphi\approx0.0000\,\mathrm{kvar}`));

  add(7, [
    r`P=\textcolor{#1d4e89}{5}\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{1}`,
    r`=250\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=5\cdot50=250`),
    step("מיישמים התלכדות",
      "המקדם אחד ולכן כל ההספק המותקן נכלל בחישוב.",
      r`P=250\cdot1=250\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{250}\tan(\cos^{-1} \textcolor{#087066}{0.87})`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(0.87)\approx29.541^\circ`),
    step("כופלים בטנגנס",
      "במשולש ההספק הטנגנס שווה לרכיב ההיגבי חלקי הפעיל. מציבים את ההספק הפעיל של הקבוצה אחרי התלכדות ושומרים את מלוא דיוק הזווית.",
      r`Q=250\tan\varphi\approx141.6815\,\mathrm{kvar}`));

  add(7, [
    r`P=\textcolor{#1d4e89}{5}\cdot \textcolor{#087066}{33}\cdot \textcolor{#733b94}{1}`,
    r`=165\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=5\cdot33=165`),
    step("מיישמים התלכדות",
      "המקדם אחד ולכן כל ההספק המותקן נכלל בחישוב.",
      r`P=165\cdot1=165\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{165}\tan(\cos^{-1} \textcolor{#087066}{0.90})`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(0.9)\approx25.842^\circ`),
    step("כופלים בטנגנס",
      "במשולש ההספק הטנגנס שווה לרכיב ההיגבי חלקי הפעיל. מציבים את ההספק הפעיל של הקבוצה אחרי התלכדות ושומרים את מלוא דיוק הזווית.",
      r`Q=165\tan\varphi\approx79.9131\,\mathrm{kvar}`));

  add(7, [
    r`P=\textcolor{#1d4e89}{8}\cdot \textcolor{#087066}{8}\cdot \textcolor{#733b94}{0.85}`,
    r`=54.4\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=8\cdot8=64`),
    step("מיישמים התלכדות",
      "לפי המקדם בשורה הזאת מביאים בחשבון 85 אחוזים מההספק המותקן.",
      r`P=64\cdot0.85=54.4\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{54.4}\tan(\cos^{-1} \textcolor{#087066}{0.85})`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(0.85)\approx31.788^\circ`),
    step("כופלים בטנגנס",
      "במשולש ההספק הטנגנס שווה לרכיב ההיגבי חלקי הפעיל. מציבים את ההספק הפעיל של הקבוצה אחרי התלכדות ושומרים את מלוא דיוק הזווית.",
      r`Q=54.4\tan\varphi\approx33.7141\,\mathrm{kvar}`));

  add(7, [
    r`P=\textcolor{#1d4e89}{100}\cdot \textcolor{#087066}{3.6}\cdot \textcolor{#733b94}{0.1}`,
    r`=36\ \mathrm{kW}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 9 · חישוב השורה לפי נתוני הטבלה",
    step("כמות כפול הספק ליחידה",
      "כך מוצאים את ההספק המותקן של הקבוצה בקילוואט.",
      r`P_{\rm installed}=100\cdot3.6=360`),
    step("מיישמים התלכדות",
      "לפי המקדם בשורה הזאת מביאים בחשבון 10 אחוזים מההספק המותקן.",
      r`P=360\cdot0.1=36\,\mathrm{kW}`));

  add(7, [
    r`Q=\textcolor{#1d4e89}{36}\tan(\cos^{-1} \textcolor{#087066}{0.95})`
  ], book + "3, 6 · הרכיב ההיגבי של הקבוצה",
    step("מוצאים את הזווית",
      "לוקחים את מקדם ההספק מאותה שורה ומשתמשים בקוסינוס הפוך במעלות.",
      r`\varphi=\cos^{-1}(0.95)\approx18.195^\circ`),
    step("כופלים בטנגנס",
      "במשולש ההספק הטנגנס שווה לרכיב ההיגבי חלקי הפעיל. מציבים את ההספק הפעיל של הקבוצה אחרי התלכדות ושומרים את מלוא דיוק הזווית.",
      r`Q=36\tan\varphi\approx11.8326\,\mathrm{kvar}`));

  add(8, [
    r`Z_g=i\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_k}}`,
    r`Z_g=i\frac{\textcolor{#1d4e89}{33}^2}{\textcolor{#087066}{450}}`,
    r`=2.42i\ \Omega`
  ], book + "3, 12 · רשת ההזנה בצד 33 קילו־וולט",
    step("מוצאים זרם מהספק הקצר",
      "מייחסים את הנתונים לצד שבו מחשבים את התקלה. ביחידות מגה־וולט־אמפר וקילו־וולט מתקבל זרם בקילו־אמפר.",
      r`I_k=450/(\sqrt3\cdot33)`),
    step("חוק אוהם למופע",
      "מחלקים מתח מופעי בזרם. שני השורשים מצטמצמים. במודל הרשת מזניחים התנגדות ומציבים את הגודל בחלק המדומה.",
      r`X_g=\frac{33/\sqrt3}{I_k}=\frac{33^2}{450}=2.42\,\Omega`));

  add(8, [
    r`Z_{T1}=\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_n}}\frac{\textcolor{#733b94}{u_a}+i\cdot \textcolor{#994910}{u_r}}{100}`,
    r`Z_{T1}=\frac{\textcolor{#1d4e89}{33}^2}{\textcolor{#087066}{34}}\frac{\textcolor{#733b94}{1.5}+i\cdot \textcolor{#994910}{9.6}}{100}`,
    r`\approx0.480441+3.074824i\ \Omega`
  ], book + "12 · שנאי ראשון",
    step("מוצאים עכבת בסיס",
      "עובדים בצד 33 קילו־וולט. מחשבים זרם נקוב ואז מחלקים בו מתח מופעי.",
      r`I_n=34/(\sqrt3\cdot33)`,
      r`Z_b=(33/\sqrt3)/I_n=33^2/34`),
    step("מה מייצג כל אחוז?",
      "האחוז הפעיל נותן התנגדות והאחוז ההיגבי נותן היגב. מחלקים כל אחוז במאה.",
      r`Z_{T1}=Z_b(0.015+j0.096)`));

  add(8, [
    r`Z_{12}=\textcolor{#1d4e89}{l}\left[\begin{aligned}&\textcolor{#087066}{r_0}\\&+i\,2\pi \textcolor{#733b94}{f}\cdot \textcolor{#994910}{L_0}\end{aligned}\right]`,
    r`Z_{12}=\textcolor{#1d4e89}{12}\left[\begin{aligned}&\textcolor{#087066}{0.02}\\&+i\,2\pi \textcolor{#733b94}{60}\cdot \textcolor{#994910}{1.2\cdot10^{-3}}\end{aligned}\right]`,
    r`\approx0.240+5.428672i\ \Omega`
  ], book + "13 · קו המתח הגבוה בתדר 60 הרץ",
    step("מחשבים לקילומטר",
      "ממירים מיליהנרי להנרי לפני הכפל בתדירות הזוויתית. התדר באיור הוא 60 הרץ.",
      r`x_0=2\pi\cdot60\cdot0.0012`),
    step("כופלים את שני הרכיבים באורך",
      "ההתנגדות וההיגב נתונים או חושבו לקילומטר. כל 12 הקילומטרים בטור.",
      r`Z_{12}=12(0.02+jx_0)\,\Omega`));

  add(8, [
    r`\begin{aligned}Z_A&=\textcolor{#1d4e89}{Z_g}\\[4pt]&{}+\textcolor{#087066}{Z_{T1}}\\[4pt]&{}+\textcolor{#733b94}{Z_{12}}\end{aligned}`,
    r`\begin{aligned}Z_A&=\textcolor{#1d4e89}{2.42i}\\[4pt]&{}+\textcolor{#087066}{(0.480441+3.074824i)}\\[4pt]&{}+\textcolor{#733b94}{(0.240+5.428672i)}\end{aligned}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 10 · מסלול עד נקודה A",
    step("אילו רכיבים נכללים?",
      "עוקבים מהמקור עד הקצר. השנאי השני נמצא מעבר לנקודה. במסלול יש שלוש עכבות בטור שכולן מיוחסות לאותו מתח.",
      r`Z_A=Z_g+Z_{T1}+Z_{12}`),
    step("מחברים לפני שלוקחים גודל",
      "מחברים בנפרד את הרכיבים הממשיים והמדומים באוהם.",
      r`R_A=0.480441+0.240`,
      r`X_A=2.42+3.074824+5.428672`));

  add(8, [
    r`I_{k,\max,A}=\frac{1.1\cdot \textcolor{#1d4e89}{U}}{\sqrt3\cdot \textcolor{#087066}{\lvert Z_A\rvert}}`,
    r`I_{k,\max,A}=\frac{1.1\cdot \textcolor{#1d4e89}{33}}{\sqrt3\cdot \textcolor{#087066}{10.94723}}`
  ], book + "11 · קצר מרבי בנקודה A",
    step("קובעים מתח למופע",
      "מחלקים את המתח השלוב בשורש שלוש ומפעילים את מקדם המתח המרבי.",
      r`U_{\max,ph}=1.1\cdot33/\sqrt3`),
    step("מחלקים בגודל העכבה",
      "קילו־וולט חלקי אוהם נותן קילו־אמפר.",
      r`\lvert Z_A\rvert=\sqrt{R_A^2+X_A^2}\approx10.947\,\Omega`,
      r`I_{k,\max,A}=U_{\max,ph}/\lvert Z_A\rvert`));

  add(8, [
    r`Z'_A=1000\cdot \textcolor{#1d4e89}{Z_A}\left(\frac{\textcolor{#087066}{U_L}}{\textcolor{#733b94}{U_H}}\right)^2`,
    r`Z'_A=1000\cdot \textcolor{#1d4e89}{(0.720441+10.923496i)}\left(\frac{\textcolor{#087066}{0.4}}{\textcolor{#733b94}{33}}\right)^2`
  ], book + "13 · שיקוף עכבה לצד הנמוך",
    step("למה יחס המתחים בריבוע?",
      "במעבר דרך שנאי אידאלי המתח קטן לפי היחס והזרם גדל ביחס הפוך. בחלוקה של מתח בזרם מתקבלים שני גורמים זהים.",
      r`a=0.4/33,\quad U'=aU,\quad I'=I/a`,
      r`Z'=\frac{aU}{I/a}=a^2 Z`),
    step("מה עושה האלף?",
      "רק ממיר מאוהם למילי־אוהם כדי לחבר לעכבות הצד הנמוך. משקפים גם התנגדות וגם היגב.",
      r`Z'_A[\mathrm{m\Omega}]=1000a^2Z_A[\Omega]`));

  add(8, [
    r`Z_{T2}=\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_n}}\frac{\textcolor{#733b94}{u_a}+i\cdot \textcolor{#994910}{u_r}}{100}`,
    r`Z_{T2}=\frac{\textcolor{#1d4e89}{400}^2}{\textcolor{#087066}{2500}}\frac{\textcolor{#733b94}{1}+i\cdot \textcolor{#994910}{6}}{100}`,
    r`=0.640+3.840i\ \mathrm{m\Omega}`
  ], book + "12 · שנאי שני",
    step("מתחילים בזרם נקוב",
      "בצד הנמוך משתמשים ב־400 וולט ובהספק השנאי השני. הזרם כאן בקילו־אמפר.",
      r`I_n=2500/(\sqrt3\cdot400)`,
      r`Z_b=(400/\sqrt3)/I_n=64\,\mathrm{m\Omega}`),
    step("ממירים אחוזים לרכיבי עכבה",
      "אחוז אחד מהבסיס הוא ההתנגדות ושישה אחוזים הם ההיגב.",
      r`Z_{T2}=64(0.01+j0.06)\,\mathrm{m\Omega}`));

  add(8, [
    r`\begin{aligned}Z_{\rm line}&=\textcolor{#1d4e89}{l_m}\cdot \textcolor{#087066}{r_0}\\&\quad{}+i\,2\pi\cdot60\cdot \textcolor{#733b94}{l_{km}}\cdot \textcolor{#994910}{L_0}\end{aligned}`,
    r`\begin{aligned}Z_{\rm line}&=\textcolor{#1d4e89}{250}\cdot \textcolor{#087066}{0.07}\\&\quad{}+i\,2\pi\cdot60\cdot \textcolor{#733b94}{0.25}\cdot \textcolor{#994910}{0.33}\end{aligned}`,
    r`\approx17.50+31.101767i\ \mathrm{m\Omega}`
  ], book + "13 · הקו שמסתיים ב־B",
    step("למה מופיעים שני אורכים?",
      "זה אותו קו. ההתנגדות נתונה במילי־אוהם למטר, ולכן משתמשים ב־250 מטר.",
      r`R=250\cdot0.07=17.5\,\mathrm{m\Omega}`),
    step("ההשראות נתונה לקילומטר",
      "משתמשים ברבע קילומטר. כפל מיליהנרי בתדירות הזוויתית נותן מילי־אוהם.",
      r`X=2\pi\cdot60\cdot0.25\cdot0.33`,
      r`\approx31.10\,\mathrm{m\Omega}`));

  add(8, [
    r`\begin{aligned}Z_B&=\textcolor{#1d4e89}{Z'_A}\\[4pt]&{}+\textcolor{#087066}{Z_{T2}}\\[4pt]&{}+\textcolor{#733b94}{Z_{\rm line}}\end{aligned}`,
    r`\begin{aligned}Z_B&=\textcolor{#1d4e89}{(0.105850+1.604921i)}\\[4pt]&{}+\textcolor{#087066}{(0.640+3.840i)}\\[4pt]&{}+\textcolor{#733b94}{(17.50+31.101767i)}\end{aligned}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 10 · מסלול התקלה אל B",
    step("מה כבר כלול?",
      "העכבה המשוקפת כוללת את הרשת, השנאי הראשון והקו עד A. מוסיפים רק את השנאי השני ואת הקו לנקודה B.",
      r`Z_B=Z'_A+Z_{T2}+Z_{\rm line}`),
    step("מחברים בטור במילי־אוהם",
      "הענף האחר באיור אינו מזין את התקלה. שומרים את הרכיבים בנפרד גם לחישוב זרם ההלם.",
      r`R_B=0.10585+0.64+17.50`,
      r`X_B=1.60492+3.84+31.10177`));

  add(8, [
    r`I_{k,\max,B}=\frac{1.1\cdot \textcolor{#1d4e89}{U}}{\sqrt3\cdot \textcolor{#087066}{\lvert Z_B\rvert}}`,
    r`I_{k,\max,B}=\frac{1.1\cdot \textcolor{#1d4e89}{400}}{\sqrt3\cdot \textcolor{#087066}{40.84815}}`
  ], book + "11 · קצר מרבי בנקודה B",
    step("מוצאים את גודל הסכום",
      "כאן כל העכבות מיוחסות לצד 400 וולט ובמילי־אוהם.",
      r`\lvert Z_B\rvert=\sqrt{R_B^2+X_B^2}\approx40.848`),
    step("מחלקים מתח מופעי בעכבה",
      "עם מקדם המתח המרבי מתקבל הזרם האפקטיבי בקילו־אמפר.",
      r`I_{k,\max,B}=\frac{1.1\cdot400}{\sqrt3\cdot40.848}\approx6.219\,\mathrm{kA}`));

  add(8, [
    r`\frac{R}{X}=\frac{\textcolor{#1d4e89}{R_B}}{\textcolor{#087066}{X_B}}`,
    r`\frac{R}{X}=\frac{\textcolor{#1d4e89}{18.24585}}{\textcolor{#087066}{36.54669}}`,
    r`\approx0.49925\approx0.5`
  ], book + "13 · קריאה בטבלת מקדם ההלם",
    step("מה מחלקים במה?",
      "לוקחים התנגדות חלקי היגב של כל מסלול הקצר. היחידות זהות ומצטמצמות.",
      r`R_B/X_B=18.24585/36.54669\approx0.49925`),
    step("קוראים באותה עמודה",
      "בשורה העליונה בוחרים את היחס הקרוב 0.5. בשורה שמתחתיו קוראים את מקדם ההלם.",
      r`K_{sh}\approx1.2`));

  add(8, [
    r`i_p=\sqrt2\cdot \textcolor{#1d4e89}{I_{k,\max,B}}\cdot \textcolor{#087066}{K_{sh}}`,
    r`i_p=\sqrt2\cdot \textcolor{#1d4e89}{6.21899}\cdot \textcolor{#087066}{1.2}`
  ], book + "13 · זרם הלם",
    step("עוברים מערך יעיל לשיא",
      "שורש שתיים נותן את שיא הרכיב המחזורי.",
      r`i_{\rm peak,ac}=\sqrt2 I_{k,\max,B}`),
    step("מביאים בחשבון את הרכיב הדועך",
      "מקדם ההלם שנקרא מהטבלה מגדיל את השיא. זה אומדן לשיא האפשרי, בנפרד מהזרם ברגע המסוים בסעיף ד׳.",
      r`i_p\approx1.2\sqrt2\cdot6.219\approx10.55\,\mathrm{kA}`));

  add(8, [
    r`\beta=\textcolor{#1d4e89}{\varphi_U}-\textcolor{#087066}{\varphi_k}`,
    r`\beta=\textcolor{#1d4e89}{25^\circ}-\textcolor{#087066}{63.46944^\circ}`,
    r`=-38.46944^\circ`
  ], book + "11 · זווית התחלה של הזרם המחזורי",
    step("מוצאים את זווית העכבה",
      "ההתנגדות וההיגב חיוביים, ולכן הזווית ברביע הראשון.",
      r`\varphi_k=\tan^{-1}(X_B/R_B)\approx63.47^\circ`),
    step("מחסרים מזווית המתח",
      "בחוק אוהם מחלקים וקטור מתח בעכבה. בחלוקה מחסרים זוויות.",
      r`\beta=25^\circ-63.47^\circ\approx-38.47^\circ`));

  add(8, [
    r`\theta=360^\circ\cdot \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{t}`,
    r`\theta=360^\circ\cdot \textcolor{#1d4e89}{60}\cdot \textcolor{#087066}{0.015}`,
    r`=324^\circ`
  ], book + "11 · מעבר מזמן לזווית",
    step("כמה מחזורים עברו?",
      "ממירים מילישניות לשניות. התדר בשאלה הוא 60 מחזורים בשנייה.",
      r`ft=60\cdot0.015=0.9`),
    step("עוברים למעלות",
      "מחזור שלם הוא 360 מעלות. זו התקדמות הזווית, שאליה מוסיפים את זווית ההתחלה.",
      r`\theta=0.9\cdot360^\circ=324^\circ`));

  add(8, [
    r`\tau_{ms}=\frac{1000\cdot \textcolor{#1d4e89}{X}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{R}}`,
    r`\tau_{ms}=\frac{1000\cdot \textcolor{#1d4e89}{36.54669}}{2\pi\cdot \textcolor{#087066}{60}\cdot \textcolor{#733b94}{18.24585}}`,
    r`\approx5.313159\ \mathrm{ms}`
  ], book + "13 · קבוע הזמן של הדעיכה",
    step("מתחילים מהשראות חלקי התנגדות",
      "ההשראות מתקבלת מחלוקת ההיגב בתדירות הזוויתית. היחס בין ההיגב להתנגדות זהה באוהם ובמילי־אוהם.",
      r`\tau=L/R,\quad L=X/(2\pi f)`),
    step("ממירים למילישניות",
      "כופלים באלף כדי להציב בהמשך את הזמן ואת קבוע הזמן באותן יחידות.",
      r`\tau_{\rm ms}=\frac{1000X}{2\pi fR}\approx5.313`));

  add(8, [
    r`i_1=\sqrt2\cdot \textcolor{#1d4e89}{I_k}\left[\begin{aligned}&\sin(\textcolor{#087066}{\theta}+\textcolor{#733b94}{\beta})\\&-\sin(\textcolor{#733b94}{\beta})e^{-t/\textcolor{#994910}{\tau}}\end{aligned}\right]`,
    r`i_1=\sqrt2\cdot \textcolor{#1d4e89}{6.21899}\left[\begin{aligned}&\sin(\textcolor{#087066}{324^\circ}\textcolor{#733b94}{-38.46944^\circ})\\&-\sin(\textcolor{#733b94}{-38.46944^\circ})e^{-15/\textcolor{#994910}{5.313159}}\end{aligned}\right]`
  ], book + "11, 13 · זרם רגעי אחרי 15 מילישניות",
    step("הרכיב המחזורי",
      "מציבים במעלות את הזווית שהתקדמה ואת זווית ההתחלה. הזרמים כאן בקילו־אמפר.",
      r`A=\sqrt2 I_k`,
      r`i_s=A\sin(324^\circ+\beta)\approx-8.474`),
    step("הרכיב הדועך",
      "בתחילת התקלה הוא מבטל את הערך ההתחלתי של הסינוס. כאן זווית ההתחלה שלילית ולכן התרומה חיובית.",
      r`i_a=-A\sin(\beta)e^{-15/5.313}\approx0.325`),
    step("מחברים עם הסימנים",
      "רק אחרי החיבור לוקחים גודל לפי דרישת השאלה.",
      r`i=i_s+i_a\approx-8.149,\quad\lvert i\rvert\approx8.149`));

  add(8, [
    r`\frac{-8.14876}{1.1}\approx-7.408\ \mathrm{kA}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 10 · חלופת מתח נקוב בסעיף ד׳",
    step("מה נשאר קבוע?",
      "עכבת המסלול, התדר וזווית ההתחלה נשמרים. שני רכיבי הזרם הרגעי יחסיים לזרם האפקטיבי ולכן גם למתח.",
      r`I_k\propto U,\qquad i(t)\propto U`),
    step("מסירים את מקדם המתח המרבי",
      "רק אם מפרשים את סעיף ד׳ כחישוב במתח נקוב מחלקים את התוצאה הקודמת ב־1.1.",
      r`i_n=-8.14876/1.1\approx-7.408\,\mathrm{kA}`));

  add(9, [
    r`E=\frac{I\cos^3\alpha}{h^2},\quad \cos\alpha=\frac{h}{\sqrt{h^2+d^2}}`,
    r`E=\frac{\textcolor{#1d4e89}{I}\cdot \textcolor{#087066}{h}}{(\textcolor{#087066}{h}^2+\textcolor{#733b94}{d^2})^{1.5}}`
  ], book + "19 · הארה נקודתית על מישור אופקי",
    step("מציירים חתך מהגוף אל הנקודה",
      "הזווית נמדדת מהאנך. המרחק באוויר הוא היתר במשולש. <svg viewBox=\"0 0 264 145\" role=\"img\" aria-label=\"משולש ישר זווית. גובה h, מרחק אופקי d ומרחק אלכסוני r. הזווית אלפא בין האנך לקרן\" style=\"width:100%;max-width:290px;display:block;direction:ltr\"><path d=\"M46 17V118H219 M46 106H58V118\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M46 17L219 118 M46 47A30 30 0 0 0 72 32\" fill=\"none\" stroke=\"#c78018\" stroke-width=\"2.5\"/><circle cx=\"46\" cy=\"17\" r=\"6\" fill=\"#c78018\"/><circle cx=\"219\" cy=\"118\" r=\"4\" fill=\"#288d8a\"/><g font-size=\"16\" fill=\"currentColor\"><text x=\"25\" y=\"76\">h</text><text x=\"130\" y=\"139\">d</text><text x=\"136\" y=\"57\">r</text><text x=\"61\" y=\"58\">α</text><text x=\"228\" y=\"119\">A</text></g></svg>",
      r`r=\sqrt{h^2+d^2},\qquad\cos\alpha=h/r`),
    step("מאיפה החזקה שלוש?",
      "ריבוע המרחק נותן שתי חזקות. הקוסינוס של זווית הפגיעה מוסיף עוד אחת. אפשר להציב את המרחק או את הזווית ולקבל אותה תוצאה.",
      r`E=\frac{I\cos\alpha}{r^2}=\frac{Ih}{r^3}`,
      r`E=\frac{Ih}{(h^2+d^2)^{3/2}}=\frac{I\cos^3\alpha}{h^2}`));

  add(9, [
    r`E=\frac{\textcolor{#1d4e89}{7500}\cdot \textcolor{#087066}{15}}{(\textcolor{#087066}{15}^2+\textcolor{#733b94}{17.5^2})^{1.5}}`
  ], book + "19 · עמודים 2 ו־5 באיור 9",
    step("מוצאים את המרחק האופקי",
      "שני העמודים מול אמצע המגרש. המרחק לכל אחד מהם במבט על הוא חצי הרוחב.",
      r`d=35/2=17.5\,\mathrm m`),
    step("מוסיפים את הגובה",
      "מציבים את המרחק באוויר בנוסחת ההארה. זו התרומה של עמוד קרוב אחד.",
      r`r^2=15^2+17.5^2`,
      r`E=7500\cdot15/r^3\approx9.188\,\mathrm{lx}`));

  add(9, [
    r`E=\frac{\textcolor{#1d4e89}{7500}\cdot \textcolor{#087066}{15}}{(\textcolor{#087066}{15}^2+\textcolor{#733b94}{(40^2+17.5^2)})^{1.5}}`
  ], book + "19 · ארבעת העמודים הרחוקים באיור 9",
    step("פיתגורס במבט על",
      "ממרכז המגרש מתקדמים 40 מטר לאורך ו־17.5 מטר לרוחב. אלה שני ניצבים אופקיים.",
      r`d^2=40^2+17.5^2`),
    step("פיתגורס בחתך לגובה",
      "מוסיפים את ריבוע גובה הגוף פעם אחת. מתקבלת תרומת עמוד רחוק אחד.",
      r`r^2=d^2+15^2`,
      r`E=7500\cdot15/r^3\approx1.1434\,\mathrm{lx}`));

  add(9, [
    r`E_A=2\cdot \textcolor{#1d4e89}{E_{2}}+4\cdot \textcolor{#087066}{E_{1}}`,
    r`E_A=2\cdot \textcolor{#1d4e89}{9.18764}+4\cdot \textcolor{#087066}{1.14341}`
  ], book + "19 · חיבור ההארות במרכז",
    step("סופרים לפי מרחק",
      "העמודים 2 ו־5 קרובים באותה מידה. העמודים 1, 3, 4 ו־6 רחוקים באותה מידה. כל התרומות מחושבות באותה נקודה.",
      r`E_A=2E_2+4E_1`),
    step("מחברים בלי לחלק במספר הגופים",
      "מחפשים הארה בנקודה אחת מכל הגופים יחד. הסימנים התחתונים מציינים מספרי עמודים.",
      r`E_A\approx2\cdot9.18764+4\cdot1.14341`,
      r`\approx22.95\,\mathrm{lx}`));

  add(9, [
    r`\Phi=I\Omega,\qquad \eta=\frac{\Phi}{P}`,
    r`P=\frac{\textcolor{#1d4e89}{I}\cdot \textcolor{#087066}{\Omega}}{\textcolor{#733b94}{\eta}}`,
    r`P=\frac{\textcolor{#1d4e89}{7500}\cdot \textcolor{#087066}{2\pi}}{\textcolor{#733b94}{150}}`
  ], book + "19 · שטף ויעילות אורית",
    step("למה שני פאי?",
      "מפרשים את הפיזור האחיד כחצי כדור. לכדור שלם זווית מרחבית של ארבעה פאי סטרדיאן. בעוצמה אחידה כופלים בזווית לקבלת לומן.",
      r`\Omega=2\pi,\qquad\Phi=7500\cdot2\pi`),
    step("מלומן לוואט",
      "היעילות אומרת כמה לומן מתקבלים מכל ואט. מחלקים את השטף ביעילות לקבלת הספק של גוף אחד.",
      r`\eta=\Phi/P\quad\Rightarrow\quad P=\Phi/150\approx314\,\mathrm W`));

  add(9, [
    r`R_L=\frac{\textcolor{#1d4e89}{\ell}}{\textcolor{#087066}{\gamma}\cdot \textcolor{#733b94}{A}}`,
    r`R_L=\frac{\textcolor{#1d4e89}{120+35+2\cdot40}}{\textcolor{#087066}{57}\cdot \textcolor{#733b94}{16}}`
  ], book + "6 · התנגדות מוליך המופע עד עמוד 6",
    step("עוקבים אחרי הכבל באיור",
      "הכבל עובר לאורך הצלע העליונה, יורד ברוחב המגרש וחוזר שני מרווחים של 40 מטר. מסלול החזרה החשמלי מחושב בנפרד.",
      r`\ell=120+35+2\cdot40=235\,\mathrm m`),
    step("מציבים מוליכות וחתך",
      "לפי מוליכות הנחושת שהונחה בפתרון וחתך אחיד לכל הדרך, מתקבלת התנגדות מוליך המופע.",
      r`R_L=\frac{\ell}{\gamma A}=\frac{235}{57\cdot16}\approx0.25768\,\Omega`));

  add(9, [
    r`Z_f\simeq \textcolor{#1d4e89}{R_L}+\textcolor{#087066}{R_E}+R_B+Z_s`,
    r`Z_f\simeq \textcolor{#1d4e89}{0.25768}+\textcolor{#087066}{1.5}+R_B+Z_s`,
    r`\simeq1.758\ \Omega+R_B+Z_s`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 11 · לולאת התקלה לפני חיבור העמודים",
    step("עוקבים אחרי מסלול החזרה",
      "במודל הארקת ההגנה הזרם עובר במוליך המופע, באלקטרודת העמוד, דרך האדמה להארקת המקור וחזרה דרך המקור. מחברים את הרכיבים בטור.",
      r`Z_f\simeq R_L+R_E+R_B+Z_s`),
    step("איזה חלק ידוע?",
      "ידועים התנגדות המוליך וערך האלקטרודה המקומית. אין נתון מלא להארקת המקור ולעכבת המקור. לכן הסכום הבא חלקי.",
      r`R_L+R_E\approx0.25768+1.5=1.75768\,\Omega`));

  add(9, [
    r`R_{E,\parallel}=\frac{\textcolor{#1d4e89}{R_E}}{\textcolor{#087066}{n}}`,
    r`R_{E,\parallel}=\frac{\textcolor{#1d4e89}{1.5}}{\textcolor{#087066}{6}}`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 11 · גישור אלקטרודות ששת העמודים",
    step("למה במקביל?",
      "מניחים חיבור בעל התנגדות זניחה וללא השפעה הדדית משמעותית בין האלקטרודות. הזרם מתחלק בין שישה מסלולים לאדמה.",
      r`1/R_{\rm eq}=\sum_{k=1}^{6}1/R_k`),
    step("כל הערכים שווים",
      "סכום המוליכויות גדל פי שישה. הופכים לקבלת התנגדות שקולה.",
      r`R_{\rm eq}=1/(6/1.5)=0.25\,\Omega`));

  add(9, [
    r`Z_f\simeq \textcolor{#1d4e89}{R_L}+\textcolor{#087066}{R_{E,\parallel}}+R_B+Z_s`,
    r`Z_f\simeq \textcolor{#1d4e89}{0.25768}+\textcolor{#087066}{0.25}+R_B+Z_s`,
    r`\simeq0.508\ \Omega+R_B+Z_s`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 11 · לולאת התקלה אחרי הגישור",
    step("מה הוחלף?",
      "במקום אלקטרודה מקומית אחת מציבים את ההתנגדות השקולה של שש האלקטרודות. אורך מוליך המופע נשאר זהה.",
      r`R_L+R_{\rm eq}=0.25768+0.25`),
    step("מחזירים את רכיבי המקור",
      "גם לאחר הגישור אין מספיק נתונים לתוצאה מספרית מלאה. הירידה בחלק הידוע היא 1.25 אוהם.",
      r`Z_f\simeq0.50768\,\Omega+R_B+Z_s`));

  add(9, [
    r`\frac{1}{6/1.5+1/2}\approx0.222\ \Omega`
  ], "שאלון 90624, אביב 2024 מועד א׳, עמ׳ 11 · חלופה להמחשה בלבד באיור 9",
    step("מתי מצרפים עוד ענף?",
      "רק אילו חיברו גם את אלקטרודת המרכזייה שערכה שני אוהם. בגישור העמודים בלבד היא מחוץ לקבוצה.",
      r`G_{\rm eq}=6/1.5+1/2`),
    step("הופכים את סכום המוליכויות",
      "הערך המתקבל מתייחס לקבוצת האלקטרודות המורחבת בלבד.",
      r`R_{\rm eq}=1/4.5\approx0.222\,\Omega`));

  return papers;
}
