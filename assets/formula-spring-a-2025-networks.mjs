// Verified formula origins for Spring 2025 A, regular questionnaire 90624, Q3/Q5/Q7.
export function addSpringA25Networks({add, book, card, step, more}) {
  const r = String.raw;

  // Q3: radial three-phase network, local compensation and emergency supply.
  const rows = [
    r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ\\I_r=I\cdot\sin\varphi^\circ\end{gathered}`,
    r`\begin{gathered}\cos\varphi=\mathrm{PF}\\\varphi=\cos^{-1}(\mathrm{PF})\\\overline I=I\angle(-\varphi)=I_a-jI_r\end{gathered}`,
    r`\begin{gathered}\overline I_B=77\angle(-\cos^{-1}(0.92))\\\approx77\angle(-23.07392^\circ)\ \mathrm A\end{gathered}`,
    r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`,
    r`\begin{gathered}I_C=\frac{60000}{\sqrt{3}\cdot400\cdot0.707}\\I_C\approx122.493\ \mathrm A\\\overline I_C=I_C\angle(-\cos^{-1}(0.707))\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_D=\frac{25000}{\sqrt{3}\cdot400}\approx36.0844\ \mathrm A\\\overline I_D=I_D\angle(-\cos^{-1}(0.94))\end{gathered}`,
    r`\begin{gathered}I_{BA}=0\ \mathrm A\\\overline I_{CB}=\overline I_B\\\overline I_{DC}=\overline I_{CB}+\overline I_C=\overline I_B+\overline I_C\end{gathered}`,
    r`\begin{gathered}\overline I_{DC}\approx(70.84-j30.17771)\\+(86.60254-j86.62870)\end{gathered}`,
    r`\overline I_{DC}\approx(157.44254-j116.80641)\ \mathrm A`,
    r`\begin{gathered}U_C=U_D-\Delta U_{DC}\ge410\ \mathrm V\\\Delta U_{max}=U_D-U_{C,min}\\=419-410=9\ \mathrm V\end{gathered}`,
    r`\begin{gathered}R_\Sigma=\frac{\rho}{A}\cdot\sum l_i\\R_{DC}=\frac{1/58}{70}\cdot110\approx0.027094\ \Omega\end{gathered}`,
    r`\begin{gathered}X_\Sigma=X_0\cdot\sum l_i\\X_{DC}=0.12\cdot0.110=0.0132\ \Omega\end{gathered}`,
    r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\sqrt{3}\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i\\\Delta U_r=\frac{\sqrt{3}\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i\end{gathered}`,
    r`\begin{gathered}\Delta U_a\approx\frac{\sqrt{3}\cdot(1/58)}{70}\cdot157.44254\cdot110\\\approx7.388382\ \mathrm V\\\Delta U_r\approx\frac{\sqrt{3}\cdot0.12}{1000}\cdot116.80641\cdot110\\\approx2.670553\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_{old}\approx7.388382+2.670553\\\approx10.05894\ \mathrm V\\U_C\approx419-10.05894\approx408.94\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_r=\frac{\sqrt{3}\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i\\\Delta U_{r,old}=\sqrt{3}\cdot X_{DC}\cdot I_r\\\Delta U_{r,new}=\sqrt{3}\cdot X_{DC}\cdot(I_r-I_{cap})\end{gathered}`,
    r`\begin{gathered}\Delta U_{old}-\Delta U_{max}=\Delta U_{r,old}-\Delta U_{r,new}\\=\sqrt{3}\cdot X_{DC}\cdot I_{cap}\\I_{cap}=\frac{\Delta U_{old}-\Delta U_{max}}{\sqrt{3}\cdot X_{DC}}\end{gathered}`,
    r`\begin{gathered}I_{cap}\approx\frac{10.058935691-9}{\sqrt{3}\cdot0.0132}\\I_{cap}\approx46.3164\ \mathrm A\end{gathered}`,
    r`\begin{gathered}I_C=\frac{Q}{\sqrt{3}\cdot U}\\I_{cap}\cdot\sqrt{3}\cdot U_n=Q_c\end{gathered}`,
    r`\begin{gathered}Q_c\approx46.316425\cdot\sqrt{3}\cdot400\\\approx32088.96\ \mathrm{var}\\\approx32.089\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}\overline I_{cap}=I_{cap}\angle90^\circ=jI_{cap}\\\overline I'_{DC}=\overline I_{DC}+\overline I_{cap}\end{gathered}`,
    r`\begin{gathered}\overline I'_{DC}\approx(157.44254-j116.80641)\\+j46.316425\end{gathered}`,
    r`\overline I'_{DC}\approx(157.44254-j70.48999)\ \mathrm A`,
    r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,
    r`\begin{gathered}\Delta P\approx\frac{3\cdot(1/58)}{70}\cdot\\\big(172.502150183^2\cdot110\\+77^2\cdot53+0^2\cdot25\big)\end{gathered}`,
    r`\begin{gathered}\Delta P\approx2418.67175+232.19483+0\\\approx2650.87\ \mathrm W\approx2.651\ \mathrm{kW}\end{gathered}`,
    r`\overline I_{AB}=\overline I_B+\overline I_C+\overline I_D`,
    r`\begin{gathered}\overline I_{BC}=\overline I_C+\overline I_D\\\overline I_{CD}=\overline I_D\end{gathered}`,
    r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\sqrt{3}\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i\\\Delta U_r=\frac{\sqrt{3}\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i\end{gathered}`,
    r`\begin{gathered}\Delta U_{a,AB}\approx\frac{\sqrt{3}\cdot(1/58)}{70}\cdot191.36187\cdot25\\\Delta U_{r,AB}\approx\frac{\sqrt{3}\cdot0.12}{1000}\cdot129.11748\cdot25\\\Delta U_{AB}\approx2.040939+0.670914\\\approx2.711853\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_{a,BC}\approx\frac{\sqrt{3}\cdot(1/58)}{70}\cdot120.52187\cdot53\\\Delta U_{r,BC}\approx\frac{\sqrt{3}\cdot0.12}{1000}\cdot98.93977\cdot53\\\Delta U_{BC}\approx2.725062+1.089905\\\approx3.814967\ \mathrm V\end{gathered}`,
    r`\begin{gathered}U_C=U_A-\Delta U_{AB}-\Delta U_{BC}\\U_{A,min}=U_{C,min}+\Delta U_{AB}+\Delta U_{BC}\end{gathered}`,
    r`\begin{gathered}U_{A,min}\approx410+2.711853+3.814967\\\approx416.52682\ \mathrm V\approx416.53\ \mathrm V\end{gathered}`,
  ];
  function explain(indices, source, ...steps) {
    add(indices.map(i => [3, rows[i]]), card(book + source, steps.join('')));
  }

  explain([0, 1, 2], '6 · זרמי קטעים ורכיבי זרם. נתוני הצרכן B באיור',
    step('מזהים את החלק הממשי והחלק המדומה',
      'ביחס למתח שזוויתו אפס, הרכיב הפעיל נמצא על הציר האופקי והרכיב התגובתי על הציר האנכי. זווית של עומס השראתי שלילית כי הזרם מפגר אחרי המתח.',
      rows[0]),
    step('מוצאים את הזווית ממקדם ההספק',
      'מפעילים קוסינוס הפוך במצב מעלות. מינוס אחד בחזקת הפונקציה מציין פעולה הפוכה. המינוס שלפני הזווית מציין את הפיגור.',
      rows[1], rows[2]),
    step('בודקים את רכיבי B',
      'כפל בקוסינוס נותן את הרכיב הפעיל. כפל בסינוס נותן את גודל הרכיב המפגר. מחברים בסימן מינוס לפני היחידה המדומה.',
      r`I_{aB}=77\cdot0.92=70.84\ \mathrm A`, r`I_{rB}\approx77\cdot\sin23.07392^\circ\approx30.1777\ \mathrm A`));

  explain([3, 4], '20 · סעיף 7, זרם ברשת תלת־מופעית. עמ׳ 6, רכיבי הזרם',
    step('מתאימים את הנוסחה לעומס C',
      'הנוסחה מופיעה עבור מצב עומס מרבי. הקשר בין ההספק התלת־מופעי לזרם הקו חל גם בנקודת העבודה הנתונה. עבור הספק פעיל משתמשים בביטוי הראשון. מתח הקו בחישוב הוא המתח השלוב הנקוב.',
      rows[3]),
    step('ממירים את ההספק ומציבים',
      'כופלים 60 קילוואט באלף כדי לקבל ואט. מחלקים בכל המכנה כולל מקדם ההספק. לזווית מציבים את מקדם ההספק בפעולת הקוסינוס ההפוך.',
      rows[4]),
    step('ממירים לצורה מלבנית',
      'לפי עמ׳ 6 מכפילים את התוצאה הלא מעוגלת בקוסינוס ובסינוס בהתאמה. לצרכן השראתי בוחרים מינוס.',
      rows[0], r`\overline I_C\approx(86.60254-j86.62870)\ \mathrm A`));

  explain([5], '20 · סעיף 7, הקשר בין הספק מדומה לזרם. עמ׳ 6, רכיבי זרם',
    step('משתמשים בהספק המדומה',
      'הפעם נתון הספק מדומה של 25 קילו־וולט־אמפר. מציבים 25,000 וולט־אמפר בביטוי הימני. אין חלוקה נוספת במקדם ההספק.',
      rows[5]),
    step('מוצאים את רכיבי הזרם',
      'המקדם 0.94 קובע את הזווית של הצרכן D. הזרם נכלל בקטעים הראשונים בהזנה מהגנרטור.',
      rows[0], r`\overline I_D\approx36.0844\angle(-19.94844^\circ)\ \mathrm A`, r`\overline I_D\approx(33.91933-j12.31107)\ \mathrm A`));

  explain([6, 7, 8], '6 · מבנה הרשת, זרמים וחוק הזרמים של קירכהוף. רק SW1 סגור',
    step('מתחילים בקצה שאין בו הזנה',
      'אין צרכן בנקודה A והגנרטור מנותק. הזרם בקטע CB הוא בדיוק זרם הצרכן B. בנקודה C נפגשים זרם ההזנה של B וזרם הצרכן C.',
      rows[6]),
    step('מחברים לפי רכיבים',
      'בנקודה D הצרכן המקומי מקבל אספקה ישירות מהרשת. הוא אינו נכלל בזרם DC. מחברים ממשי לממשי ומדומה למדומה וממירים לקוטבי.',
      rows[7], rows[8], r`\overline I_{DC}\approx196.04\angle(-36.57^\circ)\ \mathrm A`));

  explain([9], '7 · הגדרת מפל מתח בוולטים ונתוני סעיף ב׳',
    step('מזהים את מתחי הקצה',
      'מתח המקור נתון ב־D והדרישה היא למתח המזערי ב־C. אלה מתחי קו. רק הקטע DC נמצא ביניהם.',
      r`\Delta U_{DC}=U_D-U_C`),
    step('מגבילים את המפל',
      'במתח הקבלה הנמוך ביותר המותר מתקבל המפל הגבוה ביותר המותר. מחסרים את 410 מ־419.',
      rows[9]));

  explain([10, 11], '8 · התנגדות והיגב מצטברים. נתוני המוליכים בגוף השאלה',
    step('מחשבים התנגדות של מוליך אחד',
      'במכנה מציבים 70 ממ״ר. לרשת נחושת זו נתונה התנגדות סגולית מפורשת של אחד חלקי 58. משתמשים בה ובאורך במטרים.',
      rows[10]),
    step('מתאימים את יחידת האורך להיגב',
      'ההיגב הסגולי נתון לכל קילומטר. מחלקים את מספר המטרים באלף פעם אחת. בהצבה בטבלת עמ׳ 7 משתמשים במטרים כי החלוקה באלף כבר כלולה בטבלה.',
      rows[11]));

  explain([12], '6–7 · טבלת מפל מתח בוולטים, תלת־פאזית לפי זרמי קטעים',
    step('קוראים את נוסחת הקטע מעמ׳ 6',
      'בקו תלת־מופעי מאוזן המפל מורכב מתרומת ההתנגדות ומתרומת ההיגב. הקוסינוס והסינוס נותנים את רכיבי הזרם.',
      r`\Delta U=\sqrt{3}\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`, rows[0]),
    step('משתמשים ישירות בטבלת עמ׳ 7',
      'בוחרים את שורת זרמי הקטעים, בעמודות המפל הפעיל והתגובתי. בכל עמודה סוכמים על פני הקטעים במסלול עד היעד. לפי ההערה בתחתית העמוד הופכים את הסימן של מקדם היחידה המדומה עבור המפל התגובתי.',
      rows[12]));

  explain([13, 14], '7 · טבלת מפל מתח בוולטים, תלת־פאזית לפי זרמי קטעים',
    step('מציבים בקטע DC',
      'בכל סכום יש מכפלה אחת. מקדם היחידה המדומה הוא שלילי, ולכן בהצבה התגובתית משתמשים ברכיב חיובי. האורך בשתי העמודות במטרים.',
      rows[12], rows[13]),
    step('בודקים את המתח לפני חיבור הקבלים',
      'מחברים את שני המפלים ומחסרים מהמתח בפועל ב־D. ב־C מתקבל מתח נמוך מסף הדרישה.',
      rows[14]));

  explain([15, 16, 17], '7–8 · המפל התגובתי בטבלת מפל מתח בוולטים והיגב הקטע',
    step('מבודדים את הרכיב המשתנה',
      'להיגב הכולל של קטע DC כופלים את ההיגב לקילומטר באורך בקילומטרים. עם הסוללה זרם הפיגור קטן בגודל זרם הקבל. הרכיב הפעיל אינו משתנה.',
      rows[11], rows[15]),
    step('מחסרים בין המצבים',
      'בסוללה המזערית המפל החדש הוא המפל המרבי המותר. מוציאים את השורש וההיגב כגורם משותף. ההפרש בין הזרם המפגר לפני ואחרי הוא זרם הקבל.',
      r`I_r-(I_r-I_{cap})=I_{cap}`, rows[16]),
    step('מציבים את עודף המפל',
      'במחשבון משתמשים במפל המקורי השמור ללא עיגול. מחלקים את ההפרש במכפלה במכנה. וולט חלקי אוהם נותן אמפר.',
      rows[17]));

  explain([18, 19], '16 · זרם בקבל תלת־מופעי',
    step('מבודדים הספק מתוך נוסחת הזרם',
      'במקור מסמן C קבל. בחישוב נסמן את זרם הסוללה בנפרד מזרם הצרכן בנקודה C. כופלים את שני האגפים במכנה.',
      rows[18]),
    step('מציבים מתח נקוב וזרם קו',
      'נשארים בקירוב המתח הנקוב שבו חושבו זרמי העומסים. התוצאה היא הספק תגובתי של שלושת המופעים יחד. מחלקים באלף לקבלת קילו־ואר.',
      rows[19]));

  explain([20, 21, 22], '6 · רכיבי הזרם וחוק הזרמים של קירכהוף בצומת C',
    step('נותנים לקבל את הסימן הנכון',
      'לזרם הקבל זווית חיובית של תשעים מעלות. הקוסינוס אפס והסינוס אחד, לכן הזרם מתווסף רק לחלק המדומה.',
      rows[0], rows[20]),
    step('מעדכנים את זרם הקטע הארוך',
      'זרם הקבל מצטרף לזרמים הישנים בקטע DC. הסימנים המנוגדים מקטינים את הרכיב התגובתי המפגר. ממירים לקוטבי ולוקחים את הגודל שלפני הזווית.',
      rows[21], rows[22], r`|I'_{DC}|\approx172.502150183\ \mathrm A`));

  explain([23, 24, 25], '9 · הפסדי הספק של קו, עמודת ואט, תלת־פאזית לפי זרמי קטעים',
    step('בוחרים בטבלת ההפסד הכולל',
      'שטח החתך אחיד. כופלים בכל קטע את ריבוע גודל הזרם באורך, מחברים ומכפילים בגורם המשותף. הזרם ב־BA אפס.',
      rows[23], rows[24]),
    step('סוכמים לפני עיגול',
      'הקטע הארוך נושא זרם גדול יותר ולכן עיקר ההפסד בו. מעגלים רק את הסכום הסופי. לקילוואט מחלקים באלף.',
      rows[25]));

  explain([26, 27], '6 · מבנה אופייני של רשת ואיור השאלה. רק SW3 סגור',
    step('מתחילים הפעם בצד A',
      'הקבלים מנותקים. כל זרם שהגנרטור מספק לשלושת הצרכנים חייב לעבור בקטע AB. מחברים את רכיבי שלושתם.',
      rows[26], r`\overline I_{AB}\approx(191.36187-j129.11748)\ \mathrm A`),
    step('מורידים את זרם הצרכן שכבר הסתעף',
      'בקטע BC נשארים הזרמים של C ושל D. הצרכן D מקבל זרם גם אם יעד בדיקת המתח הוא C.',
      rows[27], r`\overline I_{BC}\approx(120.52187-j98.93977)\ \mathrm A`));

  explain([29, 30], '7 · טבלת מפל מתח בוולטים, תלת־פאזית לפי זרמי קטעים',
    step('מתאימים זרם לאורך',
      'לכל מכפלה בטבלה מציבים את הזרם העובר בקטע ואת אורך הקטע עצמו. הערת הסימן בתחתית העמוד חלה על שני הקטעים ההשראתיים.',
      rows[28]),
    step('מציבים את הקטע הראשון',
      'זהו קטע באורך 25 מטר המזין את שלושת הצרכנים. מחברים את החלק הפעיל ואת החלק התגובתי.',
      rows[29]),
    step('מציבים את הקטע השני',
      'בקטע בן 53 המטרים עוברים רק זרמי שני הצרכנים הנותרים. האורך הרב יותר מגדיל את המפל.',
      rows[30]));

  explain([31, 32], '7 · מפל מתח בוולטים ודרישת המינימום בסעיף ד׳',
    step('מציבים את הגבול בנקודת היעד',
      'מחסרים ממתח המקור את המפלים עד C. כשהמתח ב־C מגיע בדיוק לסף, מתקבל מתח המקור המזערי. מוסיפים את שני המפלים לשני האגפים.',
      rows[31]),
    step('בודקים את התוצאה',
      'מוסיפים למתח הדרוש את שני המפלים בלבד. מתח המקור גבוה ממתח היעד. אם הכוונון אפשרי רק בוולטים שלמים מעגלים כלפי מעלה.',
      rows[32], r`417-2.711853-3.814967\gt410\ \mathrm V`));

  // Q5: rows 0–19 answer the five parts. Rows 20–29 are the optional
  // neutral-displacement check using the same impedances after opening B.
  const star = [
    r`R_A\le5\ \Omega`,
    r`0.5\ \Omega<5\ \Omega\quad\checkmark`,
    r`\begin{gathered}U_{line}=\sqrt3\cdot U_{ph}\\U_{ph}=\frac{U_{line}}{\sqrt3}=\frac{400}{\sqrt3}\approx230.9401\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\overline{I_{l1}}=\overline{I_{phA}}=\frac{U_{phA}\angle 0^\circ}{Z_A\angle\varphi_A^\circ}\\\overline{I_{l2}}=\overline{I_{phB}}=\frac{U_{phB}\angle -120^\circ}{Z_B\angle\varphi_B^\circ}\\\overline{I_{l3}}=\overline{I_{phC}}=\frac{U_{phC}\angle 120^\circ}{Z_C\angle\varphi_C^\circ}\end{gathered}`,
    r`\overline I_1=\frac{\textcolor{#1d4e89}{(400/\sqrt3)\angle 0^\circ}}{\textcolor{#087066}{2.5+j3.5}}`,
    r`\overline I_2=\frac{\textcolor{#1d4e89}{(400/\sqrt3)\angle -120^\circ}}{\textcolor{#087066}{0.75+j1.6}}`,
    r`\overline I_3=\frac{\textcolor{#1d4e89}{(400/\sqrt3)\angle 120^\circ}}{\textcolor{#087066}{5.5-j6.3}}`,
    r`\overline{I_N}=\overline{I_{phA}}+\overline{I_{phB}}+\overline{I_{phC}}`,
    r`\begin{gathered}\overline I_N\approx(31.208123-j43.691372)\\+(-130.216987+j11.129571)\\+(-27.095872+j5.326546)\end{gathered}`,
    r`\overline I_N\approx(-126.1047-j27.2353)\ \mathrm A`,
    r`\begin{gathered}\overline{S_\Sigma}=U_{phA}\angle0^\circ\cdot I_{phA}^*\angle\varphi_A\\+U_{phB}\angle{-120^\circ}\cdot I_{phB}^*\angle\varphi_B\\+U_{phC}\angle120^\circ\cdot I_{phC}^*\angle\varphi_C\\S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^*\end{gathered}`,
    r`\begin{gathered}\overline S_1\approx\left(\frac{400}{\sqrt3}\angle 0^\circ\right)\\\cdot(31.20812266+j43.69137172)\\\approx(7207.20721+j10090.09009)\ \mathrm{VA}\end{gathered}`,
    r`\begin{gathered}\overline S_2\approx\left(\frac{400}{\sqrt3}\angle -120^\circ\right)\\\cdot(-130.21698651-j11.12957122)\\\approx(12810.24820+j27328.52949)\ \mathrm{VA}\end{gathered}`,
    r`\begin{gathered}\overline S_3\approx\left(\frac{400}{\sqrt3}\angle 120^\circ\right)\\\cdot(-27.09587212-j5.32654648)\\\approx(4194.07111-j4804.11782)\ \mathrm{VA}\end{gathered}`,
    r`\begin{gathered}P_\Sigma=P_1+P_2+P_3\\\approx(7207.20721+12810.24820\\+4194.07111)\ \mathrm W\\\approx24.21153\ \mathrm{kW}\end{gathered}`,
    r`\begin{gathered}Q_\Sigma=Q_1+Q_2+Q_3\\\approx(10090.09009+27328.52949\\-4804.11782)\ \mathrm{var}\\\approx32.61450\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\|\overline S_\Sigma|=\frac{P_\Sigma}{\cos\varphi_\Sigma}\\\cos\varphi_\Sigma=\frac{P_\Sigma}{|\overline S_\Sigma|}\\\approx\frac{24.211526514}{40.619007146}\approx0.596\end{gathered}`,
    r`\begin{gathered}U_{line}=\sqrt3\cdot U_{ph}\\|\overline U_{Z_2}|=U_{ph}=\frac{U_{line}}{\sqrt3}\\=\frac{400}{\sqrt3}\approx230.94\ \mathrm V\end{gathered}`,
    r`\overline I'_N=0\ \mathrm A`,
    r`\begin{gathered}\overline I'_1+\overline I'_2+\overline I'_3=0\\I_\Delta=\left|\overline I'_1+\overline I'_2+\overline I'_3-\overline I'_N\right|=0\ \mathrm A\end{gathered}`,
    r`\overline{U_N}=\dfrac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac{1}{\overline{Z_A}}+\dfrac{1}{\overline{Z_B}}+\dfrac{1}{\overline{Z_C}}}`,
    r`\begin{gathered}M=\frac{(400/\sqrt3)\angle0^\circ}{2.5+j3.5}+\frac{(400/\sqrt3)\angle{-120^\circ}}{0.75+j1.6}\\+\frac{(400/\sqrt3)\angle120^\circ}{5.5-j6.3}\\\approx(-126.104736-j27.235254)\ \mathrm A\end{gathered}`,
    r`\begin{gathered}Y_\Sigma=\frac{1}{2.5+j3.5}+\frac{1}{0.75+j1.6}\\+\frac{1}{5.5-j6.3}\\\approx(0.453966-j0.611522)\ \mathrm S\end{gathered}`,
    r`\begin{gathered}\overline U_N=\frac{M}{Y_\Sigma}\\\approx\frac{-126.104736-j27.235254}{0.453966-j0.611522}\\\approx(-69.98142-j154.26355)\ \mathrm V\end{gathered}`,
    r`\begin{gathered}I_{l1}=I_{phA}=\frac{\overline{U_{phA}}-\overline{U_N}}{Z_A}\\\overline U'_{Z_1}=\overline U_{phA}-\overline U_N\\\approx 230.94011\\-(-69.98142-j154.26355)\\\approx (300.92153+j154.26355)\ \mathrm V\\|\overline U'_{Z_1}|\approx 338.16\ \mathrm V\end{gathered}`,
    r`\begin{gathered}I_{l2}=I_{phB}=\frac{\overline{U_{phB}}-\overline{U_N}}{Z_B}\\\overline U'_{Z_2}=\overline U_{phB}-\overline U_N\\\approx (-115.47005-j200)\\-(-69.98142-j154.26355)\\\approx (-45.48863-j45.73645)\ \mathrm V\\|\overline U'_{Z_2}|\approx 64.51\ \mathrm V\end{gathered}`,
    r`\begin{gathered}I_{l3}=I_{phC}=\frac{\overline{U_{phC}}-\overline{U_N}}{Z_C}\\\overline U'_{Z_3}=\overline U_{phC}-\overline U_N\\\approx (-115.47005+j200)\\-(-69.98142-j154.26355)\\\approx (-45.48863+j354.26355)\ \mathrm V\\|\overline U'_{Z_3}|\approx 357.17\ \mathrm V\end{gathered}`,
    r`\begin{gathered}I_{l1}=I_{phA}=\frac{\overline{U_{phA}}-\overline{U_N}}{Z_A}\\\overline I'_1\approx\frac{300.92153+j154.26355}{2.5+j3.5}\\\approx(69.8501-j36.0847)\ \mathrm A\end{gathered}`,
    r`\begin{gathered}I_{l2}=I_{phB}=\frac{\overline{U_{phB}}-\overline{U_N}}{Z_B}\\\overline I'_2\approx\frac{-45.48863-j45.73645}{0.75+j1.6}\\\approx(-34.3618+j12.3233)\ \mathrm A\end{gathered}`,
    r`\begin{gathered}I_{l3}=I_{phC}=\frac{\overline{U_{phC}}-\overline{U_N}}{Z_C}\\\overline I'_3\approx\frac{-45.48863+j354.26355}{5.5-j6.3}\\\approx(-35.4882+j23.7614)\ \mathrm A\end{gathered}`,
  ];
  function starProof(indices, source, ...steps) {
    add(indices.map(i => [5, star[i]]), card(source, steps.join('')));
  }
  const earth = 'תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1000 וולט)';
  const withN = book + '3 · סעיף 1.1 · כוכב עם מוליך אפס';
  const withoutN = book + '4 · סעיף 1.2 · כוכב ללא מוליך אפס';
  const singlePower = book + '6 · הספקים';
  const powerLaw = r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
  const sourceV = r`U_{line}=\sqrt3\cdot U_{ph}`;
  starProof([0,1], earth+' · תקנה 1 בעמ׳ 113, איור 2 בתוספת בעמ׳ 152, תקנה 49 בעמ׳ 141 ותקנה 42 בעמ׳ 137–138',
    step('מזהים את האלקטרודה הנבדקת',
      'נקודת הכוכב של השנאי מחוברת להארקת השיטה משמאל. הגוף המתכתי של המתקן מחובר בנפרד להארקת היסוד מימין. לא מסומן גשר איפוס. זו הארקת הגנה TT.'),
    step('קוראים את תקנה 49(1) בספר הבחינה',
      'הגבול מתייחס להתנגדות האלקטרודה המקומית ביחס למסה הכללית של האדמה. מכנים אותה כאן RA. את שתי התנגדויות ההארקה אין לחבר לשם ההשוואה.',
      star[0], r`R_A=0.5\ \Omega`, star[1]),
    step('בודקים מה עוד דרוש',
      'תקנה 49(2) מפנה לדרישת עכבת לולאת התקלה בתקנה 42. צריך להכיר גם את המבטח ואת שאר העכבות במסלול התקלה כדי לבדוק את הניתוק. התנגדות האלקטרודה לבדה אינה מספיקה.'));

  starProof([2], withN+' · מתחים שלובים במערכת סימטרית',
    step('מתח בין שני מופעים לעומת מתח בענף',
      '400 וולט הוא גודל המתח בין שני מופעים של המקור. המופעים שווים בגודלם וההפרש הזוויתי ביניהם הוא 120 מעלות. עומס שמחובר לאפס מקבל מתח מופע.',
      sourceV),
    step('מחלקים בשורש שלוש',
      'הנוסחה מתארת את מקור המתח הסימטרי. העומסים יכולים להיות שונים. מציבים את המתח השלוב ושומרים את המנה המדויקת.',
      star[2]),
    step('משייכים לכל מופע את זוויתו',
      'מופע A הוא L1, מופע B הוא L2 ומופע C הוא L3. האותיות A ו־B על מוליכי האיור בבחינה מסמנות בנפרד את נקודות הנתק.',
      r`U_{phA}\angle0^\circ`, r`U_{phB}\angle{-120^\circ}`, r`U_{phC}\angle120^\circ`));

  starProof([3], withN+' · שלוש שורות הזרמים',
    step('קוראים שורה אחת לכל מופע',
      'בחיבור כוכב זרם הקו נכנס לאותו ענף. לכן זרם הקו וזרם הענף שווים. זווית המונה נקבעת על פי מופע המקור ואילו המכנה הוא העכבה המלאה של אותו ענף.',
      star[3]),
    step('מציבים ישירות את העכבה מהטבלה',
      'העכבה נתונה בצורה מלבנית. הסימן של ההיגב כלול בה. אין להוסיף למספר המרוכב זווית נוספת. במחשבון משתמשים באות i במקום j.',
      r`Z_A\angle\varphi_A^\circ=2.5+j3.5\ \Omega`,
      r`Z_B\angle\varphi_B^\circ=0.75+j1.6\ \Omega`,
      r`Z_C\angle\varphi_C^\circ=5.5-j6.3\ \Omega`));

  const branches = [
    ['A', '0', '31.20812266-j43.69137172', '31.20812266+j43.69137172',
      'החלק הממשי חיובי והחלק המדומה שלילי. בענף השראי הזרם מפגר אחרי מתח הענף, שכאן זוויתו אפס.',
      'הצמוד הופך את החלק המדומה של הזרם לחיובי. המתח הראשון הוא ממשי וחיובי, ולכן מתקבלים הספק פעיל והספק עיוור חיוביים.'],
    ['B', '-120', '-130.21698651+j11.12957122', '-130.21698651-j11.12957122',
      'במונה מכניסים תחילה את סימן הזווית ורק אחריו את הסימן השלילי של 120 מעלות. אין לשנות את סימן ההיגב החיובי במכנה.',
      'הצמוד שומר על החלק הממשי השלילי ומחליף רק את סימן החלק המדומה. למתח משאירים את הזווית מינוס 120 מעלות.'],
    ['C', '120', '-27.09587212+j5.32654648', '-27.09587212-j5.32654648',
      'במונה הזווית חיובית. במכנה ההיגב שלילי, לכן הזרם מקדים את מתח הענף השלישי.',
      'בעומס הקיבולי הזרם מקדים את המתח. לאחר ההצמדה והכפל מתקבל הספק עיוור שלילי, אף שההספק הפעיל חיובי.']
  ];
  branches.forEach(([letter,angle,current,conjugate,note,sign],i) => {
    const n=i+1;
    const currentRow = r`\overline{I_{l`+n+r`}}=\overline{I_{ph`+letter+r`}}=\frac{U_{ph`+letter+r`}\angle `+angle+r`^\circ}{Z_`+letter+r`\angle\varphi_`+letter+r`^\circ}`;
    const currentResult = r`\overline I_`+n+r`\approx(`+current+r`)\ \mathrm A`;
    starProof([4+i], withN+' · זרם המופע '+letter+' ועכבת שורה '+n+' בטבלת השאלה',
      step('מתאימים את מתח המופע לעומס',
        'בשורת המופע מחלקים את מתח המקור המתאים בעכבת הענף. את גודל המתח מציבים כמנה מסעיף ב׳.',
        currentRow, star[4+i]),
      step('מקבלים רכיב ממשי ורכיב מדומה',
        note+' במחשבון במצב מרוכבים ומעלות בוחרים פלט מלבני באמצעות SHIFT, אחריו 2, אחריו 4 ושווה.',
        currentResult));
    starProof([11+i], withN+' · מכפלה '+n+' בשורת סכום ההספקים. '+singlePower,
      step('בוחרים במכפלה של המתח בצמוד הזרם',
        'משורת הסכום בעמוד 3 לוקחים את האיבר המתאים למופע '+letter+'. בעמוד 6 מופיעה המכפלה לענף יחיד.',
        powerLaw, r`S=U\cdot I^*`),
      step('מחשבים את צמוד הזרם',
        sign,currentResult,r`\overline I_`+n+r`^*\approx(`+conjugate+r`)\ \mathrm A`),
      step('מציבים ומחשבים בוולט־אמפר',
        'כופלים את המספרים המרוכבים עם הסימנים שלהם. לשם מעבר לקילו־וולט־אמפר מחלקים את שני הרכיבים באלף. משתמשים בערכים המלאים לפני העיגול.',
        star[11+i]));
  });

  starProof([7,8,9], withN+' · חץ הזרם באפס ושורת הסכום',
    step('בוחרים את כיוון חץ הייחוס',
      'שלושת זרמי המופעים נכנסים לצומת. זרם האפס מוגדר מהעומסים אל השנאי ולכן הוא שווה לסכום המרוכב של הזרמים הנכנסים.',
      star[7]),
    step('מחברים את רכיבי הזרמים בנפרד',
      'שומרים כל סימן של חיבור או חיסור. סכום הרכיבים הממשיים הוא הרכיב האופקי וסכום הרכיבים המדומים הוא הרכיב האנכי. החישוב מתבצע לפני עיגול.',
      star[8], star[9]),
    step('ממירים לגודל ולזווית',
      'במחשבון בוחרים פלט קוטבי. הגודל הוא אורך החץ. כאשר שני הרכיבים שליליים החץ ברביע השלישי. טנגנס הפוך של היחס לבדו מחזיר את זווית העזר, ולכן בחישוב ידני מחסרים חצי סיבוב.',
      r`|\overline I_N|\approx\sqrt{126.104736^2+27.235254^2}`,
      r`\alpha\approx\tan^{-1}\left(\frac{-27.235254}{-126.104736}\right)\approx12.19^\circ`,
      r`\angle\overline I_N\approx12.19^\circ-180^\circ=-167.81^\circ`,
      r`\overline I_N\approx129.01\angle{-167.81^\circ}\ \mathrm A`));
  starProof([10], withN+' · הספקי המופעים. '+singlePower,
    step('מציבים לכל ענף את הצמד המתאים',
      'בעמוד 3 הכוכבית מסמנת את צמוד הזרם של המופע כולו. בעמוד 6 אפשר לבחור ישירות בשורה האחרונה לכל אחד מהאיברים. האותיות A, B, C בשורת הסכום תואמות לזרמים 1, 2, 3.',
      star[10]),
    step('מצמידים פעם אחת בלבד',
      'הצמוד משאיר את החלק הממשי והופך את סימן החלק המדומה של הזרם. זה שקול להפיכת סימן זווית הזרם. למתח אין כוכבית.',
      r`\overline I=a+jb,\qquad\overline I^*=a-jb`,
      r`\overline S_\Sigma=\overline U_1\overline I_1^*+\overline U_2\overline I_2^*+\overline U_3\overline I_3^*`));
  starProof([14,15], withN+' · סכום ההספקים והמרת יחידות',
    step('משתמשים בשורת הסכום',
      'התוצאה של כל מכפלה היא הספק מרוכב. החלק הממשי הוא ההספק הפעיל, והמקדם של j הוא ההספק העיוור.',
      star[10],r`\overline S_\Sigma=P_\Sigma+jQ_\Sigma`),
    step('מפרידים את שני הסכומים',
      'שומרים על הסימן השלילי של תרומת הענף השלישי להספק העיוור. מחלקים את הסכום בוואט באלף כדי לעבור לקילוואט, ובאותו אופן עוברים מוואר לקילו־ואר.',
      star[14],star[15]),
    step('שומרים את התוצאה המלאה עד סוף החישוב',
      'ההספק העיוור הכולל חיובי מפני שהתרומה הקיבולית קטנה מסכום שתי התרומות ההשראתיות.',
      r`\begin{gathered}\overline S_\Sigma\approx(24.211526514\\+j32.614501765)\ \mathrm{kVA}\end{gathered}`));
  starProof([16], singlePower+' · גודל וזווית לפי סכום ההספקים מעמ׳ 3',
    step('מוצאים את גודל הסכום',
      'ממירים את התוצאה המרוכבת לתצוגה קוטבית. הגודל הוא היתר במשולש ההספקים. אין לחבר את אורכי שלושת הווקטורים לחוד.',
      r`|\overline S_\Sigma|=\sqrt{P_\Sigma^2+Q_\Sigma^2}`,
      r`\approx\sqrt{24.211526514^2+32.614501765^2}`,
      r`\overline S_\Sigma\approx40.619007146\angle53.41148^\circ\ \mathrm{kVA}`),
    step('מבודדים את הקוסינוס',
      'לוקחים את הגודל של השוויון הראשון. כופלים בקוסינוס ומחלקים בגודל ההספק הכולל. המונה והמכנה שניהם באלפים, לכן המנה חסרת יחידות.',
      star[16]),
    step('בודקים את אופי העומס',
      'קוסינוס זווית ההספק הכוללת נותן את אותו ערך. סימן ההספק העיוור חיובי, לכן המקדם מפגר.',
      r`\cos(53.41148^\circ)\approx0.596`));
  starProof([17],withN+' · סעיף ד׳, נתק ב־A בלבד',
    step('בודקים את שני ההדקים',
      'L1 פתוח. לעומס Z₂ יש חיבור בלתי מופרע למופע L2 ולאפס של השנאי דרך B. בהזנחת מפלי מתח בחיווט, מוליך האפס מקבע את פוטנציאל נקודת הכוכב.',
      r`\overline I_1=0,\qquad \overline U_{Z_2}=\overline U_{phB}`),
    step('מחשבים את הגודל בלבד',
      'משתמשים שוב בשורת המתחים של המקור הסימטרי ומחלקים בשורש שלוש. זווית המופע השני אינה משנה את גודל המתח.',
      star[17]));
  starProof([18,19], earth+' · תקנה 1 בעמ׳ 116, הגדרת מפסק מגן. '+withoutN,
    step('מבחינים בין זרם באפס לזרם הפרש',
      'מפעילים את חוק הזרמים על ארבעת המוליכים העוברים בטבעת. חץ הזרם באפס מנוגד לכיוון חצי המופעים. כשהאפס מחובר, הזרם החוזר בו מבטל את סכום זרמי המופעים בהיעדר זליגה.',
      star[7], r`I_\Delta=\left|\overline I_1+\overline I_2+\overline I_3-\overline I_N\right|=0`),
    step('פותחים רק את מוליך האפס ב־B',
      'גרש מציין ערכים חדשים. דרך הנתק אין זרם. בהיעדר זליגה לאדמה נשארו בצומת שלושה ענפים בלבד, ולכן סכום הזרמים החדשים חייב להיות אפס.',
      star[18], star[19]),
    step('מסבירים מדוע נשאר סיכון',
      'מפסק מגן רגיל מגיב לזרם הפרש. עם אפס מנותק מתח נקודת הכוכב עשוי להשתנות בלי שיזרום זרם מחוץ לטבעת. בהרחבה מחשבים את מתחי העומסים לפי עמ׳ 4.'));

  starProof([20,21,22,23],withoutN+' · מתח נקודת הכוכב ביחס לאפס המקור',
    step('מזהים את המונה ואת המכנה',
      'זו הצבה ישירה בשורת מתח נקודת הכוכב. האות N מציינת כאן את הנקודה המשותפת לעומסים לאחר פתיחת האפס. העכבות נשארות כבטבלת השאלה.',
      star[20]),
    step('מציבים את מתחי המקור במונה',
      'כל שבר הוא המתח של מופע המקור חלקי עכבת הענף. אלו המנות שחושבו בסעיף ב׳. מותר להשתמש בערך השמור של הסכום אף שכעת מוליך האפס פתוח.',
      star[21]),
    step('מחברים את המתירויות במכנה',
      'כל שבר הוא אחד חלקי עכבה שלמה בסוגריים. מתקבלת מתירות בסימנס. האות S ביחידת המידה כאן מציינת סימנס.',
      star[22]),
    step('מחלקים אמפר בסימנס ומקבלים וולט',
      'מחלקים את שני המספרים המרוכבים כיחידות שלמות. שומרים את המתח המרוכב עם שני הסימנים לחישוב הפרשי המתחים.',
      star[23]));
  for(let i=0;i<3;i++) {
    starProof([24+i,27+i], withoutN+' · שורה '+(i+1)+' תחת ״מציאת הזרמים״',
      step('מתח המקור לעומת מתח הכוכב',
        'התוצאה השמורה של מתח הכוכב משותפת לשלושת הענפים. היא מייצגת את המתח בהדק התחתון ביחס לאפס השנאי.',
        star[23]),
      step('מחשבים את ההפרש במונה',
        'ממירים את מתח המופע לצורה מלבנית. מחסרים את המתח המרוכב כולו, כולל החלק המדומה שלו. מכיוון ששני רכיביו שליליים מתקבל חיבור של הערכים המוחלטים לרכיבים המתאימים במתח המופע.',
        star[24+i]),
      step('מחלקים את ההפרש בעכבה',
        'הגודל בוולטים משמש להשוואה למתח המקורי. לחישוב הזרם חוזרים למספר המרוכב לפני לקיחת הגודל. כך שומרים על הזווית בחיבור זרמי המופעים.',
        star[27+i]),
      step('בודקים את זרם ההפרש',
        'אחרי חיבור שלושת הזרמים החדשים מתקבל אפס בהיעדר זליגה. אם מחברים ערכים מעוגלים יכולה להישאר שארית זעירה.',
        star[19]));
  }

  // Q7: isolated source neutral, distributed capacitance and instrument transformers.
  add([
    [7, r`C=\textcolor{#1d4e89}{C_{0,a}\ell_a}+\textcolor{#087066}{C_{0,b}\ell_b}`],
    [7, r`C=\textcolor{#1d4e89}{0.009\cdot38}+\textcolor{#087066}{0.170\cdot20}`],
    [7, r`C=0.342+3.400=3.742\ \mathrm{\mu F}`]
  ], card(book + '22 · קיבול רשת כלפי האדמה; נתוני אורכים וקיבולים בשאלה 7',
    step('מסכמים קווים מאותו סוג',
      'C₀ הוא קיבול של מופע אחד לאדמה לכל קילומטר. לקווים עיליים ולכבלים קיבולים שונים, ולכן מחברים תחילה את האורכים בכל קבוצה.',
      r`\ell_a=3+23+12=38\,\mathrm{km}`,
      r`\ell_b=12+4+4=20\,\mathrm{km}`) +
    step('ממירים את שני הנתונים לאותה יחידה',
      'בקו העילי הנתון 0.009 כפול עשר בחזקת מינוס שש פאראד לקילומטר הוא 0.009 מיקרופאראד לקילומטר. בכבל 170 ננופאראד הם 0.170 מיקרופאראד.',
      r`C_{0,a}=0.009\,\mu\mathrm F/\mathrm{km}`,
      r`C_{0,b}=170\,\mathrm{nF}/\mathrm{km}`,
      r`C_{0,b}=0.170\,\mu\mathrm F/\mathrm{km}`) +
    step('מחברים את הקיבולים של אותו מופע',
      'במודל הנתון כל קיבולי L2 כלפי האדמה מצטרפים במקביל. כופלים כל קיבול לקילומטר באורך המתאים ומחברים. אין מכפילים בשלוש, משום שכאן מחפשים את הקיבול של L2 בלבד.',
      r`C=C_{0,a}\ell_a+C_{0,b}\ell_b`,
      r`C=0.009\cdot38+0.170\cdot20`,
      r`C=3.742\,\mu\mathrm F=3.742\cdot10^{-6}\,\mathrm F`)));

  add([
    [7, r`X_C=\frac{1}{2\pi\cdot\textcolor{#1d4e89}{f}\cdot\textcolor{#087066}{C}}`],
    [7, r`X_C=\frac{1}{2\pi\cdot\textcolor{#1d4e89}{50}\cdot\textcolor{#087066}{3.742\cdot10^{-6}}}`],
    [7, r`X_C\approx850.641\ \Omega`]
  ], card(book + '22 · מתירות קיבולית והיגב קיבולי של רשת',
    step('מתחילים מקשר הזרם והמתח בקבל',
      'הזרם בקבל שווה לקיבול כפול קצב שינוי המתח. במצב סינוסי הנגזרת שקולה לכפל ב־jω, כאשר ω שווה 2πf. לכן זרם הקבל מקדים למתח בתשעים מעלות.',
      r`i_C(t)=C\frac{du_C(t)}{dt}`,
      r`\underline I_C=j\omega C\underline U_C`,
      r`\omega=2\pi f`) +
    step('מוצאים עכבה וגודל היגב',
      'עכבה היא מתח חלקי זרם. אחד חלקי j הוא מינוס j, ולכן העכבה הקיבולית היא מדומה ושלילית. XC מסמן כאן את גודל ההיגב, שהוא חיובי.',
      r`\underline Z_C=\frac{\underline U_C}{\underline I_C}=\frac1{j\omega C}`,
      r`\underline Z_C=-jX_C,\qquad X_C=\frac1{\omega C}`,
      r`X_C=\frac1{2\pi fC}`) +
    step('מציבים תדר בהרץ וקיבול בפאראד',
      'את 3.742 המיקרופאראד חייבים להמיר לפאראד לפני ההצבה. תוצאת היחידות היא אוהם.',
      r`X_C=\frac1{2\pi\cdot50\cdot3.742\cdot10^{-6}}`,
      r`X_C\approx850.64106409\,\Omega`)));

  add([[7, r`U_{ph}=\frac{20000}{\sqrt3}\approx11547\ \mathrm V`]],
    card(book + '3 ו־22 · מתח מופע במערכת סימטרית עם נקודת אפס מבודדת',
      step('בוחרים את צד השנאי שמזין את הקווים',
        'הרשת יוצאת מצד 20 קילו־וולט של שנאי ההספק. זהו מתח שלוב, בין שני מופעים. במצב התקין, עם קיבולים סימטריים כלפי האדמה, פוטנציאל האדמה נמצא בפוטנציאל נקודת הכוכב במודל הנתון, אף שאין ביניהם חיבור מתכתי.',
        r`U_L=20\,\mathrm{kV}=20000\,\mathrm V`,
        r`U_L=\sqrt3\,U_{ph}`) +
      step('מבודדים את מתח המופע לאדמה',
        'כל קיבול מחובר בין מופע אחד לאדמה. לכן מתחו התקין הוא מתח המופע.',
        r`U_{ph}=\frac{U_L}{\sqrt3}`,
        r`U_{ph}=\frac{20000}{\sqrt3}\approx11547.00538379\,\mathrm V`)));

  add([[7, r`I_{C2}=\frac{\textcolor{#1d4e89}{U_{ph}}}{\textcolor{#087066}{X_C}}=\frac{\textcolor{#1d4e89}{20000/\sqrt3}}{\textcolor{#087066}{850.641}}\approx13.57\ \mathrm A`]],
    card(book + '22 · זרם קיבולי במצב תקין',
      step('מחלקים את גודל המתח בגודל העכבה',
        'חוק אוהם המרוכב נותן זרם שגודלו מתח הקבל חלקי XC. הקבל הוא הקיבול הכולל של L2 לאדמה, ולכן אין גורם נוסף של שלוש.',
        r`\underline I_{C2}=\frac{\underline U_{L2-E}}{-jX_C}`,
        r`|I_{C2}|=\frac{U_{ph}}{X_C}`) +
      step('מציבים את מתח המופע וההיגב המלא',
        'אפשר לבדוק את התוצאה גם ישירות מן הנוסחה I=ωCU. וולט חלקי אוהם נותן אמפר.',
        r`|I_{C2}|=\frac{20000/\sqrt3}{850.64106409}`,
        r`|I_{C2}|\approx13.57447444\,\mathrm A`,
        r`|I_{C2}|=2\pi fC\frac{U_L}{\sqrt3}`)));

  add([
    [7, r`I_{C2,f}=\frac{\textcolor{#1d4e89}{U_{L2-E}}}{\textcolor{#087066}{X_C}}`],
    [7, r`I_{C2,f}\approx\frac{\textcolor{#1d4e89}{20000}}{\textcolor{#087066}{850.641}}\approx23.51\ \mathrm A`]
  ], card(book + '22 · זרם קיבולי במופע בריא בזמן קצר מופע–אדמה',
    step('הקצר קובע את פוטנציאל האדמה',
      'בקצר הישיר בין L3 לאדמה, פוטנציאל האדמה משתווה לפוטנציאל L3. לכן המתח שעל הקיבול של L2 הוא כעת ההפרש בין L2 ל־L3, כלומר מתח שלוב.',
      r`\underline V_E=\underline V_{L3}`,
      r`\underline U_{L2-E}=\underline V_{L2}-\underline V_{L3}`,
      r`|U_{L2-E}|=U_L=20000\,\mathrm V`) +
    step('הקיבול וההיגב אינם משתנים',
      'תדר הרשת וערך הקיבול נשארו זהים. המתח גדל פי שורש שלוש, ולכן גודל הזרם הקיבולי גדל באותו יחס.',
      r`I_{C2,f}=\frac{U_L}{X_C}`,
      r`I_{C2,f}=\sqrt3\,I_{C2}`,
      r`I_{C2,f}=\frac{20000}{850.64106409}`,
      r`I_{C2,f}\approx23.51167942\,\mathrm A`)));

  add([
    [7, r`I_f=3\cdot\textcolor{#1d4e89}{I_{C,normal}}`],
    [7, r`I_f\approx3\cdot\textcolor{#1d4e89}{13.57447}\approx40.72\ \mathrm A`]
  ], card(book + '22 · זרם התקלה הקיבולי במקום הקצר; פיתוח מחיבור פאזורים',
    step('שני המופעים הבריאים תורמים זרם',
      'המתח על הקיבול של L3 הוא אפס. הזרמים הקיבוליים של L1 ושל L2 מגיעים דרך האדמה למקום הקצר וחוזרים במוליך L3. כל אחד מהם שווה בגודלו ל־√3 פעמים הזרם התקין של מופע אחד.',
      r`I_h=\sqrt3\,I_{C,\rm normal}`,
      r`I_f=|\underline I_{C1,f}+\underline I_{C2,f}|`) +
    step('מחברים שני וקטורים בהפרש של שישים מעלות',
      'המתחים L1–L3 ו־L2–L3 הם שתי צלעות היוצאות מאותה פינה של משולש המתחים; הזווית ביניהם שישים מעלות. זרמי הקבלים מקדימים את שניהם באותה זווית, ולכן גם ביניהם שישים מעלות. כל זרם תורם לכיוון האמצע Ih כפול cos של שלושים מעלות; הרכיבים הניצבים מתבטלים.',
      r`I_f=2I_h\cos30^\circ`,
      r`I_f=\sqrt3\,I_h`,
      r`I_f=\sqrt3(\sqrt3\,I_{C,\rm normal})`,
      r`I_f=3I_{C,\rm normal}`) +
    step('מציבים את הזרם התקין לפני עיגול',
      'אין לחבר 23.51 ועוד 23.51 כחיבור מספרים רגיל. אלה זרמים בזוויות שונות. חיבור הפאזורים נותן כ־40.72 אמפר במקום התקלה.',
      r`I_f=3\cdot13.57447444`,
      r`I_f\approx40.72342333\,\mathrm A`)));

  add([
    [7, r`\underline I_3=-(\underline I_1+\underline I_2)`],
    [7, r`I_{CT\Sigma}=|\underline I_1+\underline I_2+\underline I_3|=0`]
  ], card('חוק הזרמים ומיקום שנאי הזרם בשרטוט שאלה 7; ' + book + '22 · מסלול זרמי הקיבול',
    step('מגדירים את גבול המדידה',
      'הטבעת באיור מקיפה את כל שלושת מוליכי היציאה מהשנאי, לפני כל הסתעפות. כל קיבולי הרשת ומקום התקלה נמצאים בהמשך הקווים. נקודת הכוכב של המקור אינה מחוברת לאדמה.',
      r`\underline I_\Sigma=\underline I_1+\underline I_2+\underline I_3`) +
    step('עוקבים גם אחרי זרם החזרה',
      'מגדירים את כל שלושת החצים דרך הטבעת מן המקור לרשת. זרמי שני המופעים הבריאים יוצאים אל קיבולי הרשת, ואילו סכומם חוזר דרך L3 בתוך אותה טבעת. לכן לפאזור זרם החזרה יש סימן הפוך.',
      r`\underline I_3=-(\underline I_1+\underline I_2)`,
      r`\underline I_\Sigma=\underline I_1+\underline I_2-(\underline I_1+\underline I_2)`,
      r`\underline I_\Sigma=0`) +
    step('מפרידים בין זרם התקלה לזרם ההפרש',
      'במקום הקצר עוברים כ־40.72 אמפר, אבל בטבעת זו אין סכום זרמים שיוצר שטף נטו. לכן שנאי הזרם המסכם האידאלי נותן אפס. המסקנה נשענת על מיקום הטבעת ועל כך שאין בצד המקור מסלול הארקה מחוץ לה; בטבעת המקיפה יציאה אחרת יש לבדוק מחדש את מסלולי הזרם.',
      r`I_{CT\Sigma}=|\underline I_\Sigma|=0`)));

  add([[7, r`U_{AN}=|V_{L3}-V_E|=0\ \mathrm V`]],
    card('זיהוי הדקי שנאי המדידה והקצר הישיר בשרטוט שאלה 7',
      step('מזהים את שני קצות הסליל',
        'בשנאי המתח השמאלי ההדק A מחובר ל־L3 וההדק N מחובר לאדמה. N הוא כאן שם ההדק של שנאי המדידה, ולא חיבור של נקודת הכוכב המבודדת בשנאי ההספק.',
        r`\underline U_{AN}=\underline V_{L3}-\underline V_E`) +
      step('מציבים את התנאי שמכתיב הקצר',
        'הקצר הישיר מחבר את L3 לאדמה, ולכן שני קצות הסליל נמצאים באותו פוטנציאל. הפרש הפוטנציאלים ביניהם אפס.',
        r`\underline V_{L3}=\underline V_E`,
        r`U_{AN}=|\underline V_{L3}-\underline V_E|=0\,\mathrm V`)));

  add([[7, r`k_U=\frac{U_{1n}}{U_{2n}}=\frac{20/\sqrt3}{0.11/\sqrt3}=\frac{20}{0.11}\approx181.818`]],
    card(book + '21 · יחס מתחים של שנאי אידאלי; יחס שנאי המדידה נתון בשאלה 7',
      step('קושרים את היחס לליפופי השנאי',
        'בשנאי אידאלי שני הסלילים מקושרים לאותו שטף מגנטי. המתח בכל סליל יחסי למספר ליפופיו, ולכן היחס בין מתח הראשוני למשני קבוע. יחס המתחים הנקובים נותן את אותו יחס.',
        r`k_U=\frac{N_1}{N_2}=\frac{U_1}{U_2}`,
        r`k_U=\frac{U_{1n}}{U_{2n}}`) +
      step('מצמצמים רק אחרי השוואת היחידות',
        'הנתונים 20 חלקי שורש שלוש ו־0.11 חלקי שורש שלוש הם שניהם בקילו־וולט. יחידת המתח ושורש שלוש מצטמצמים, ולכן היחס חסר יחידות.',
        r`k_U=\frac{(20/\sqrt3)\,\mathrm{kV}}{(0.11/\sqrt3)\,\mathrm{kV}}`,
        r`k_U=\frac{20}{0.11}\approx181.81818182`)));

  add([[7, r`V_2=\frac{\textcolor{#1d4e89}{U_{1}}}{\textcolor{#087066}{k_U}}=\frac{\textcolor{#1d4e89}{20000}}{\textcolor{#087066}{20/0.11}}=110\ \mathrm V`]],
    card(book + '21–22 · יחס ההשנאה ומתח מופע בריא בזמן תקלה',
      step('מבודדים את מתח המשני',
        'יחס ההשנאה הוא ראשוני חלקי משני. כופלים במתח המשני ומחלקים ביחס כדי לקבל את מתח המשני שאותו מודד V2.',
        r`k_U=\frac{U_1}{U_2}`,
        r`k_U U_2=U_1`,
        r`U_2=\frac{U_1}{k_U}`) +
      step('מציבים את מתח הראשוני בזמן התקלה',
        'השנאי האמצעי מחובר בין L2 לאדמה. בזמן קצר L3 לאדמה מופיעים עליו 20,000 וולט. מציבים מתח זה בוולט; היחס kU חסר יחידות, ולכן גם התוצאה בוולט.',
        r`V_2=\frac{20000}{20/0.11}`,
        r`V_2=110\,\mathrm V`) +
      step('בודקים את היחס למצב התקין',
        'במצב התקין הראשוני קיבל מתח מופע, ולכן המשני קיבל 110 חלקי שורש שלוש וולט. העלייה פי שורש שלוש מתאימה בדיוק לעלייה במתח המופע הבריא לאדמה.',
        r`V_{2,\rm normal}=\frac{110}{\sqrt3}\approx63.5085\,\mathrm V`,
        r`V_{2,\rm fault}=\sqrt3\,V_{2,\rm normal}=110\,\mathrm V`)));
}
