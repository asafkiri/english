import { addSpringA25Networks } from './formula-spring-a-2025-networks.mjs?v=rphase7';
import { addSpringA25LightingEconomics } from './formula-spring-a-2025-lighting-economics.mjs?v=rcourt8';
import { addSpringA25Faults } from './formula-spring-a-2025-faults.mjs?v=ship2';

// Use only verified matching data when sharing steps with the reform paper.
export function springA25Proofs(helpers) {
  const {key, book, card, step} = helpers;
  const r = String.raw, papers = new Map();
  function add(lines, proof) {
    for (const [number, tex] of lines) {
      const id = '2025-spring-a-' + number;
      if (!papers.has(id)) papers.set(id, new Map());
      const entries = papers.get(id);
      if (entries.has(key(tex))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(tex), proof);
    }
  }
  const cableRules = 'ספר חוק ותקנות החשמל · תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך)';
  const plantRows = [
    r`P=\textcolor{#1d4e89}{n}\cdot\textcolor{#087066}{P_{unit}}\cdot\textcolor{#733b94}{k}`,
    r`P_M=\textcolor{#1d4e89}{4}\cdot\textcolor{#087066}{100}\cdot\textcolor{#733b94}{0.7}=280\ \mathrm{kW}`,
    r`P_L=\textcolor{#1d4e89}{1}\cdot\textcolor{#087066}{50}\cdot\textcolor{#733b94}{1}=50\ \mathrm{kW}`,
    r`P_E=\textcolor{#1d4e89}{1}\cdot\textcolor{#087066}{30}\cdot\textcolor{#733b94}{0.75}=22.5\ \mathrm{kW}`,
    r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\Q=P\cdot\frac{\sin\varphi}{\cos\varphi}=P\cdot\tan\varphi\\\varphi=\cos^{-1}(\mathrm{PF})\end{gathered}`,
    r`\begin{gathered}Q_M=280\cdot\tan(\cos^{-1}0.8)\\=280\cdot0.75=210\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_E=22.5\cdot\tan(\cos^{-1}0.87)\\\approx12.75134\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}S=P+jQ\\S\approx(352.5+j222.75134)\ \mathrm{kVA}\end{gathered}`,
    r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`,
    r`I_B\approx\frac{416982.5}{\sqrt{3}\cdot400}\approx601.86\ \mathrm A`,
    r`\begin{gathered}I'_z=I_z\cdot C\\C=C_2\cdot C_3\cdot C_5\\I'_{z,\Sigma}=n\cdot I_z\cdot C_2\cdot C_3\cdot C_5\end{gathered}`,
    r`I'_{z,4}=4\cdot286\cdot0.91\cdot1\cdot0.60`,
    r`I'_{z,4}=624.624\ \mathrm A<630\ \mathrm A`,
    r`\begin{gathered}I_n\le n\cdot I_z\cdot C_2\cdot C_3\cdot C_5\\I_{z,\min}=\frac{I_n}{n\cdot C_2\cdot C_3\cdot C_5}\end{gathered}`,
    r`\begin{gathered}I_{z,\min}=\frac{630}{5\cdot0.91\cdot1\cdot0.55}\\\approx251.75\ \mathrm A\end{gathered}`,
    r`\begin{gathered}I'_{z,\Sigma}=5\cdot253\cdot0.91\cdot1\cdot0.55\\=633.1325\ \mathrm A\end{gathered}`,
    r`I_b\le I_n\le I'_{z,\Sigma}`,
    r`601.86\le630\le633.13\ \mathrm A`,
    r`I_2\le1.45\cdot I'_{z,\Sigma}`,
    r`\begin{gathered}I_2=1.3\cdot630=819\ \mathrm A\\1.45\cdot I'_{z,\Sigma}=1.45\cdot633.1325\\\approx918.04\ \mathrm A\\819\ \mathrm A<918.04\ \mathrm A\end{gathered}`,
    r`\begin{gathered}\rho_{AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}\\A=5\cdot240=1200\ \mathrm{mm}^2\end{gathered}`,
    r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`,
    r`\begin{gathered}X_0=0\\\Delta U_r\approx\frac{0}{1000\cdot400}\cdot(222751.34\cdot200)\\=0\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_a=\frac{1/34}{1200\cdot400}\cdot(352500\cdot200)\\\Delta U=\Delta U_a+0\approx4.31985\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_\%=\frac{\Delta U}{U}\cdot100\\\Delta U_\%\approx\frac{4.31985}{400}\cdot100\\\approx1.08\%<2\%\end{gathered}`,
    r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,
    r`\begin{gathered}\varphi_1\approx\tan^{-1}\left(\frac{222.75134}{352.5}\right)\approx32.28956^\circ\\\varphi_2=\cos^{-1}(0.93)\approx21.56519^\circ\end{gathered}`,
    r`\begin{gathered}Q_c\approx352.5\cdot\big(\tan(32.28956^\circ)\\{}-\tan(21.56519^\circ)\big)\end{gathered}`,
    r`\begin{gathered}Q_c\approx222.751337623-139.316914456\\\approx83.43442\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_{n,M}=\frac{P_M^{(1)}}{\sqrt{3}\cdot U_n\cdot\cos\varphi_M}\end{gathered}`,
    r`I_{n,M}=\frac{100000}{\sqrt{3}\cdot400\cdot0.8}\approx180.42\ \mathrm A`,
    r`\begin{gathered}I_{start}=7.2\cdot I_{n,M}\\\approx7.2\cdot180.421959\approx1299.04\ \mathrm A\end{gathered}`,
    r`I_{start}^2\cdot t\le (I^2t)_{max}`,
    r`t_{max}=\frac{(I^2t)_{max}}{I_{start}^2}`,
    r`\begin{gathered}t_{max}=\frac{44\cdot10^6}{1687500}\\\approx26.074\ \mathrm s\end{gathered}`,
  ];
  function explainPlant(indices, source, ...steps) {
    add(indices.map(i => [4, plantRows[i]]), card(source, steps.join('')));
  }

  explainPlant([0, 1, 2, 3], 'שאלון 90624 · עמ׳ 5 · שאלה 4 · טבלת העומסים',
    step('מבדילים בין הספק מותקן לביקוש',
      'הקשר נובע מהגדרת מקדם ההתלכדות בטבלה. מספר הצרכנים n כפול ההספק החשמלי ליחידה הוא ההספק המותקן. כפל במקדם k נותן את הביקוש של הקבוצה. אין צורך להמיר הספק מכני לחשמלי.',
      r`P_{installed}=n\cdot P_{unit}`, plantRows[0]),
    step('מציבים בנפרד לכל שורה',
      'למנועים מקדם 0.7, לתאורה 1 ולציוד הנוסף 0.75. שימו לב להבדל בין מקדם ההתלכדות לבין מקדם ההספק שבעמודה הסמוכה.',
      plantRows[1], plantRows[2], plantRows[3]),
    step('מחברים רכיבים פעילים',
      'כל ההספקים כבר בקילוואט. אין כפל נוסף בהתלכדות אחרי החיבור.',
      r`P=280+50+22.5=352.5\ \mathrm{kW}`));

  explainPlant([4, 5, 6], book + '6 · נוסחאות כלליות, הספקים',
    step('משווים גדלים',
      'בשני הביטויים הקוטביים זווית זהה. למנועים ולציוד הנוסף יש זווית פיגור שאינה אפס. משווים את הגדלים וכופלים בסינוס הזווית כדי לבודד את ההספק התגובתי.',
      r`S=\frac P{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`, r`\frac P{\cos\varphi}=\frac Q{\sin\varphi}`, r`Q=P\cdot\frac{\sin\varphi}{\cos\varphi}`),
    step('מזהים את הטנגנס',
      'סינוס חלקי קוסינוס הוא טנגנס. מקדם ההספק הוא הקוסינוס, לכן מוצאים את הזווית בקוסינוס הפוך. זהו פיתוח משורת ההספקים.',
      r`Q=P\cdot\tan\varphi`, r`\varphi=\cos^{-1}(\mathrm{PF})`),
    step('מציבים את הביקוש אחרי התלכדות',
      'בעומסים המפגרים הסימן חיובי. בתאורה הזווית אפס ולכן מציבים ישירות בטנגנס וכך נמנעים מחלוקה בסינוס אפס.',
      plantRows[5], r`Q_L=50\cdot\tan(0^\circ)=0`, plantRows[6]),
    step('מחברים רכיבים תגובתיים',
      'משתמשים בתוצאות השמורות לפני עיגול.',
      r`Q\approx210+0+12.751337623`, r`\approx222.751337623\ \mathrm{kvar}`));

  explainPlant([7], book + '6 · הספקים ומעבר מכתיב קוטבי לכתיב מלבני',
    step('מתאימים כל הספק לציר שלו',
      'שני השברים הם גודלו של אותו הספק מרוכב. כופלים בקוסינוס לקבלת הרכיב האופקי ובסינוס לקבלת האנכי.',
      r`S=\frac P{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`, r`P=|S|\cos\varphi,\qquad Q=|S|\sin\varphi`, plantRows[7]),
    step('מוצאים גודל וזווית',
      'משפט פיתגורס נותן את אורך היתר. הטנגנס הוא היחס בין הניצבים. שני הרכיבים חיוביים ולכן הזווית ברביע הראשון.',
      r`|S|=\sqrt{P^2+Q^2}`, r`\approx\sqrt{352.5^2+222.75134^2}`, r`\approx416.9825\ \mathrm{kVA}`, r`\varphi=\tan^{-1}(Q/P)\approx32.28956^\circ`));

  explainPlant([8, 9], book + '20 · סעיף 7, זרם בעומס מרבי ברשת תלת־מופעית',
    step('בוחרים את השבר המתאים',
      'זרם העבודה של המפעל הוא הזרם בביקוש שחושב בטבלה. ברשת מאוזנת מציבים את ההספק המדומה הכולל בשבר הימני. מקדם ההספק כבר מגולם בהספק המדומה.',
      plantRows[8]),
    step('מתאימים את היחידות',
      'המתח הקווי בוולט ולכן ממירים לוולט־אמפר בכפל באלף. מקישים את כל המכנה בסוגריים.',
      r`416.9825\ \mathrm{kVA}=416982.5\ \mathrm{VA}`, plantRows[9]),
    step('בוחרים מפסק מהרשימה',
      'לפי תקנה 6(א)(1), עמ׳ 372 בספר הבחינה, הכוונון לא יפחת מזרם העבודה. 630 היא הדרגה הראשונה ברשימת השאלה שמגיעה לזרם הנדרש. נבדוק את הצד השני של התנאי בבחירת הכבלים.',
      r`I_b\le I_n\le I'_z`, r`500<601.86\le630\ \mathrm A`));

  explainPlant([10, 11, 12], cableRules + ' · תקנה 6(א), (ג), עמ׳ 372–374, ותקנה 8(א), עמ׳ 374–375',
    step('מזהים כבל אחד',
      'שיטה ל״א בעמ׳ 400 ובידוד XLPE מפנים לטבלה 90.6 בעמ׳ 394. בעמודת אלומיניום תלת־מופעי בשורת החתך הגדול מוצאים 286 אמפר. נתון זה הוא לכבל יחיד בתנאי הייחוס.',
      r`300\ \mathrm{mm}^2\ \Rightarrow I_z=286\ \mathrm A`),
    step('מתקנים לפי תנאי ההתקנה',
      'בטבלה 2 בעמ׳ 381 חוצים שורת קרקע של 40 מעלות עם עמודת בידוד 90 מעלות. מטבלה 3 באותו עמוד לוקחים את המקדם להתנגדות תרמית סגולית 2.5. בטבלה 5 בעמ׳ 382 קוראים בשורת ארבעה כבלים בעמודה של מרחק אפס.',
      r`C_2=0.91,\quad C_3=1,\quad C_5=0.60`),
    step('מחברים את כושרי ההעמסה',
      'מיישמים את תקנה 6 לכבל אחד. מכפילים במספר הכבלים הזהים המקבילים בהנחת חלוקת זרם שווה. שוויון בחומר, בחתך, באורך, באביזרי החיבור ובאופן התקנתם נדרש לפי תקנה 8(א). בחישוב מתחשבים בטמפרטורת הבידוד הנמוכה ביותר.',
      plantRows[10], plantRows[11], plantRows[12]),
    step('בודקים את שני גבולות הזרם',
      'העמסה מעל זרם העבודה לבדה אינה מספיקה. גם כוונון המפסק צריך להיות בתחום. בשורת חמישה כבלים המקדם משתנה. בחתך הגדול הם עוברים את הסף.',
      plantRows[16], r`5\cdot286\cdot0.91\cdot1\cdot0.55`, r`=715.715\ \mathrm A>630\ \mathrm A`));

  explainPlant([13, 14], cableRules + ' · תקנה 6(א), עמ׳ 372, טבלאות 2–3 ו־5 בעמ׳ 381–382 וטבלה 90.6 בעמ׳ 394',
    step('מתחילים מהתנאי לכושר ההעמסה',
      'ערך הטבלה לפני תיקון הוא הנעלם. הסימון Σ מתייחס לכל הכבלים יחד, בהנחת חלוקה שווה.',
      plantRows[16], plantRows[10]),
    step('מחלקים במכפלה חיובית',
      'מחלקים את שני האגפים במספר הכבלים ובכל המקדמים. כיוון האי־שוויון נשמר. מקבלים את ערך הסף הנדרש בטבלה לכבל אחד.',
      plantRows[13], plantRows[14]),
    step('קוראים את הטבלה מלמעלה למטה',
      'טבלה 90.6, עמודת אלומיניום במעגל תלת־מופעי. הערך 219 קטן מהסף. 253 הוא הראשון שמגיע אליו.',
      r`185\ \mathrm{mm}^2\ \Rightarrow219\ \mathrm A`, r`240\ \mathrm{mm}^2\ \Rightarrow253\ \mathrm A`));

  explainPlant([15, 16, 17], cableRules + ' · תקנה 6(א), עמ׳ 372–373, תקנה 8(א), עמ׳ 374–375 וטבלאות 2, 3, 5, 90.6',
    step('מוודאים שחתך קטן יותר אינו אפשרי',
      'בשורת 185 ממ״ר, עמ׳ 394, מותר להעמיס 219 אמפר. בעמ׳ 382 המקדם לחמישה צמודים הוא 0.55 ולשישה 0.50. שישה הם המספר הגדול ביותר בטבלה 5.',
      plantRows[10], r`5\cdot219\cdot0.91\cdot1\cdot0.55\approx548.05\ \mathrm A`, r`6\cdot219\cdot0.91\cdot1\cdot0.50=597.87\ \mathrm A`),
    step('בודקים את הבחירה',
      'חמישה כבלים בחתך 240 ממ״ר למופע מאפשרים יחד זרם גבוה מכוונון המפסק. ארבעה כבלים לא הספיקו גם בחתך הגדול ביותר. בהשוואה מוצגים הערכים המעוגלים.',
      plantRows[15], plantRows[16], plantRows[17]));

  explainPlant([18, 19], cableRules + ' · תקנה 6(א)(2), עמ׳ 372–373, טבלת ערכי זרם הבדיקה',
    step('קוראים את השורה של המפסק',
      'מניחים מפסק אוטומטי הניתן לכוונון. זרם הבדיקה שלו הוא פי 1.3 מהכוונון. לפי התקנה משווים אותו לגבול של פי 1.45 מהכושר המתוקן.',
      plantRows[18], r`I_2=1.3\cdot I_n`),
    step('בודקים את שני הצדדים',
      'בצד שמאל משתמשים בזרם המפסק ובצד ימין בזרם המותר של חמשת הכבלים לאחר התיקון. הכבלים עומדים גם בתנאי הזה.',
      plantRows[19]));

  explainPlant([20, 21, 22, 23], book + '6, ערך ההתנגדות הסגולית לאלומיניום, ועמ׳ 7, מפל מתח בוולטים, תלת־פאזית, הספקי קטעים',
    step('מציבים חתך למופע',
      'בכל אחד מחמשת הכבלים עובר גיד אחד של כל מופע. למציאת המפל מחברים רק את שטחי הגידים של אותו מופע. 34 בחזקת מינוס אחת פירושו אחד חלקי 34.',
      plantRows[20]),
    step('בוחרים את השורה התחתונה בטבלה העליונה',
      'לוקחים את שתי העמודות באותה שורה. בכל סכום יש קטע אחד. מציבים את אורך הקטע במטרים, את ההספק הפעיל בוואט ואת התגובתי בוואר.',
      plantRows[21], r`P=352.5\cdot1000=352500\ \mathrm W`, r`Q\approx222.75134\cdot1000\ \mathrm{var}`),
    step('מאפסים את היגב הקו',
      'לפי ההוראה בסעיף ב׳ מציבים אפס בהיגב הסגולי. גם כשההספק התגובתי גדול מאפס, התרומה ההיגבית מתאפסת.',
      plantRows[22]),
    step('מציבים את ההספק והאורך',
      'המפעל כולו ניזון בקצה הקטע. מכפילים את ההספק הפעיל ב־200 מטר פעם אחת. מחברים את שתי התרומות לקבלת המפל הכולל בוולט.',
      plantRows[23]));

  explainPlant([24], book + '6 · סעיף 2.1, מפל מתח באחוזים, ומגבלת סעיף ב׳ בשאלה',
    step('ממירים וולט לאחוזים',
      'מחלקים את מפל המתח במתח הקווי הנקוב וכופלים במאה. תוצאת הביניים נשמרת במחשבון במלואה.',
      plantRows[24]),
    step('בודקים באותן יחידות',
      'אפשר לבדוק גם בוולט. כופלים במתח הנקוב ומחלקים במאה. המפל קטן מהגבול.',
      r`\Delta U_{max}=\frac{2}{100}\cdot400=8\ \mathrm V`, r`4.31985\ \mathrm V<8\ \mathrm V`));

  explainPlant([25, 26, 27, 28], book + '16 · סעיף 5, הספק הקבל. עמ׳ 6 · הספקים',
    step('מתחילים בהפרש הטנגנסים',
      'הקבלים מפחיתים את ההספק התגובתי שהרשת מספקת. ההספק הפעיל נשאר קבוע. נציב את הזווית הקיימת ראשונה ואת הרצויה שנייה.',
      plantRows[25]),
    step('מזהים את הזוויות',
      'הזווית הקיימת נמצאה בהמרה לקוטבי בסעיף א׳. לפי עמ׳ 6 היחס בין הניצבים נותן את הטנגנס שלה. הקוסינוס של הזווית הרצויה נתון בסעיף ג׳. כל החישוב במעלות.',
      r`S=\frac P{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`, r`\tan\varphi_1=Q/P,\qquad\cos\varphi_2=0.93`, plantRows[26]),
    step('מציבים בלי לעגל את הזוויות במחשבון',
      'מכפלת ההספק הפעיל בטנגנס הזווית הקיימת נותנת את ההספק התגובתי הקיים. המכפלה השנייה נותנת את מה שיישאר לרשת. ההפרש נדרש מהקבלים.',
      plantRows[27], plantRows[28]),
    step('בוחרים מעל הסף',
      'מהתוצאה המלאה מעגלים כלפי מעלה. בבחירה של 84 קילו־ואר, מפחיתים מהרכיב התגובתי הקיים ובודקים את הקוסינוס החדש דרך אורך היתר.',
      r`Q'\approx222.75134-84\approx138.75134\ \mathrm{kvar}`, r`|S'|\approx\sqrt{352.5^2+138.75134^2}`, r`\approx378.82474\ \mathrm{kVA}`, r`\cos\varphi'\approx352.5/378.82474\approx0.93051`));

  explainPlant([29, 30, 31], book + '20 · סעיף 7, זרם ברשת תלת־מופעית. שאלון 90624, עמ׳ 5, שאלה 4ד׳',
    step('עוברים ממפעל למנוע יחיד',
      'מציבים בשבר הראשון של אותה נוסחה את נקודת העבודה הנקובה של מנוע אחד. ההספק הפעיל הוא הספק חשמלי, מקדם ההספק 0.8 והמתח הקווי 400 וולט.',
      plantRows[29]),
    step('ממירים ומציבים',
      'ממירים קילוואט לוואט. מקדם ההתלכדות מתייחס לביקוש המשותף ואינו מקטין את הזרם הנקוב של מנוע יחיד.',
      r`100\ \mathrm{kW}=100000\ \mathrm W`, plantRows[30]),
    step('עוברים להתנעה ישירה',
      'מכפיל ההתנעה נתון בסעיף ד׳. משתמשים בזרם המלא שבזיכרון המחשבון.',
      plantRows[31]));

  explainPlant([32, 33, 34], 'שאלון 90624 · עמ׳ 5 · שאלה 4 · סעיף ד׳, מגבלת ריבוע הזרם כפול הזמן',
    step('מפרשים את היחידה שבשאלה',
      'החישוב מניח זרם התנעה קבוע. את הסימון 44MA²sec מפרשים לצורך השאלה כ־44 מיליון יחידות של אמפר בריבוע כפול שנייה. זו מגבלה על מכפלת ריבוע הזרם בזמן. רק בכפל בהתנגדות מתקבל חום בג׳אול.',
      plantRows[32], r`(I^2t)_{max}=44\cdot10^6\ \mathrm{A^2s}`),
    step('מציבים את הזרם השמור לפני עיגול',
      'מחלקים בריבוע הזרם. המחלק חיובי ולכן כיוון האי־שוויון נשמר. בגבול המרבי מתקבל שוויון.',
      r`t\le\frac{(I^2t)_{max}}{I_{start}^2}`, plantRows[33], r`I_{start}^2=\left(7.2\cdot\frac{100000}{\sqrt3\cdot400\cdot0.8}\right)^2`, r`=1687500\ \mathrm{A}^2`, plantRows[34]),
    step('בודקים את שתי השניות השלמות הסמוכות',
      'משך של 26 שניות עומד בגבול. ב־27 שניות המכפלה כבר גדולה מהמותר.',
      r`I_{start}^2\cdot26=43.875\cdot10^6<44\cdot10^6\ \mathrm{A^2s}`, r`I_{start}^2\cdot27=45.5625\cdot10^6>44\cdot10^6\ \mathrm{A^2s}`));

  transformerProofs({...helpers, add, cableRules}, '90624');
  addSpringA25Networks({...helpers, add});
  addSpringA25LightingEconomics({...helpers, add});
  addSpringA25Faults({...helpers, add});
  return papers;
}

// The two Spring A papers give the same transformer data on p. 7.
// Reuse the equations, with the source label of the paper actually opened.
export function transformerProofs({book, card, step, add, cableRules}, paper) {
  const r = String.raw;
  const stationRows = [
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_{max}\cdot\sqrt3\cdot U_n=S_{max}\\|S|=\sqrt3\cdot\textcolor{#1d4e89}{U_n}\cdot\textcolor{#087066}{I}\end{gathered}`,
    r`\begin{gathered}\cos\varphi=\mathrm{PF}\\\varphi=\cos^{-1}(\textcolor{#733b94}{\mathrm{PF}})\end{gathered}`,
    r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\\underline S=|S|\angle\varphi^\circ=P+jQ\end{gathered}`,
    r`\begin{gathered}|S_1|=\sqrt3\cdot\textcolor{#1d4e89}{0.4}\cdot\textcolor{#087066}{350}\\\approx242.48711\ \mathrm{kVA}\\\underline S_1=|S_1|\angle\cos^{-1}(\textcolor{#733b94}{0.75})\end{gathered}`,
    r`\begin{gathered}|S_2|=\sqrt3\cdot\textcolor{#1d4e89}{0.4}\cdot\textcolor{#087066}{330}\\\approx228.63071\ \mathrm{kVA}\\\underline S_2=|S_2|\angle\cos^{-1}(\textcolor{#733b94}{0.79})\end{gathered}`,
    r`\begin{gathered}|S_3|=\sqrt3\cdot\textcolor{#1d4e89}{0.4}\cdot\textcolor{#087066}{450}\\\approx311.76915\ \mathrm{kVA}\\\underline S_3=|S_3|\angle\cos^{-1}(\textcolor{#733b94}{0.93})\end{gathered}`,
    r`\underline S_{T1}=\underline S_1+\underline S_2+\underline S_3`,
    r`P_{T1}\approx181.8653+180.6183+289.9453`,
    r`Q_{T1}\approx160.3901+140.1751+114.5937`,
    r`\begin{gathered}\underline S_{T1}\approx(652.4289+j415.1589)\ \mathrm{kVA}\\|S_{T1}|=\sqrt{P_{T1}^2+Q_{T1}^2}\\\approx773.318\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}\beta_2=\frac{|S_{T2}|}{S_{n2}}\\|S_{T2}|=\textcolor{#1d4e89}{\beta_2}\cdot\textcolor{#087066}{S_{n2}}\\=\textcolor{#1d4e89}{0.6}\cdot\textcolor{#087066}{800}=480\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\\underline S_{T2}=480\angle\cos^{-1}(0.9)\end{gathered}`,
    r`\underline S_\Sigma=\textcolor{#1d4e89}{\underline S_{T1}}+\textcolor{#087066}{\underline S_{T2}}`,
    r`\begin{aligned}\underline S_\Sigma&\approx \textcolor{#1d4e89}{(652.4289+j415.1589)}\\&\quad+\textcolor{#087066}{(432+j209.2271)}\end{aligned}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_B=\frac{|S_\Sigma|}{\sqrt3\cdot U_n}\end{gathered}`,
    r`I_B\approx\frac{\textcolor{#1d4e89}{1251.337}}{\sqrt3\cdot\textcolor{#087066}{12.6}}\approx57.34\ \mathrm A`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_B=\frac{|S_{T1}|}{\sqrt3\cdot U_n}\end{gathered}`,
    r`I_B\approx\frac{\textcolor{#1d4e89}{773.318}}{\sqrt3\cdot\textcolor{#087066}{0.4}}\approx1116.19\ \mathrm A`,
    r`S_K=\sqrt3\cdot U_K\cdot I_K`,
    r`\begin{gathered}I_{K3}=\frac{S_K}{\sqrt3\cdot U_K}\\=\frac{\textcolor{#1d4e89}{200}}{\sqrt3\cdot\textcolor{#087066}{12.6}}\approx9.1643\ \mathrm{kA}\end{gathered}`,
    r`\begin{gathered}A=\sqrt{\frac{I_K^2\cdot t}{k^2}}\\k^2A_{\min}^2=I_E^2\cdot t\\kA_{\min}=\sqrt{I_E^2\cdot t}=I_E\sqrt t\end{gathered}`,
    r`\begin{gathered}kA\ge I_E\sqrt t\\I_E\sqrt t\approx\textcolor{#1d4e89}{9.1643}\sqrt{\textcolor{#087066}{0.5}}\\\approx6.480\ \mathrm{kA}\sqrt{\mathrm s}\end{gathered}`,
    r`\begin{gathered}(I_E\sqrt{t})^2=I_E^2\cdot t\\I_E^2\cdot t\approx9164.3^2\cdot0.5\end{gathered}`,
    r`I_E^2\cdot t\approx41.99\cdot10^6\ \mathrm{A^2s}`,
    r`\begin{gathered}A=\sqrt{\frac{I_K^2\cdot t}{k^2}}\\A_{\min}=\frac{I_E\sqrt t}{k}\end{gathered}`,
    r`A_{\min}\approx\frac{9164.3\sqrt{0.5}}{143}\approx45.32\ \mathrm{mm^2}`,
    r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,
    r`\begin{gathered}\varphi_{\text{קיים}}\approx\cos^{-1}\!\left(\frac{1084.4289}{1251.337}\right)\\\approx29.932223^\circ\\\varphi_{\text{רצוי}}=\cos^{-1}(0.94)\approx19.948444^\circ\end{gathered}`,
    r`\begin{gathered}Q_c\approx\textcolor{#1d4e89}{1084.4289}\cdot\bigl(\tan\textcolor{#087066}{29.932223^\circ}\\{}-\tan\textcolor{#733b94}{19.948444^\circ}\bigr)\end{gathered}`,
    r`Q_c\approx230.790934\ \mathrm{kvar}\approx230.79\ \mathrm{kvar}`,
    r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}\\Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,
    r`\begin{gathered}R_1=\frac{15400\cdot400^2}{1600000^2}\\=0.0009625\ \Omega\\R_2=\frac{10200\cdot6900^2}{800000^2}\\=0.758784375\ \Omega\end{gathered}`,
    r`\begin{gathered}Z_1=\frac{5.4\cdot400^2}{100\cdot1600000}=0.0054\ \Omega\\Z_2=\frac{7.4\cdot6900^2}{100\cdot800000}=4.403925\ \Omega\end{gathered}`,
    r`\begin{gathered}X_1=\sqrt{0.0054^2-0.0009625^2}\\\approx0.005313529\ \Omega\\X_2=\sqrt{4.403925^2-0.758784375^2}\\\approx4.3380643\ \Omega\end{gathered}`,
    r`\begin{gathered}\beta=\frac{|S|}{S_n}\\\beta_1\approx\frac{773.318}{1600}\approx0.483324\\\beta_2=0.6\end{gathered}`,
    r`\begin{gathered}\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}\\\Delta P_T\approx\beta^2\Delta P_{CU}\end{gathered}`,
    r`\begin{gathered}\Delta P_{T1}\approx0.483324^2\cdot15.4\\\approx3.59747\ \mathrm{kW}\\\Delta P_{T2}\approx0.6^2\cdot10.2=3.672\ \mathrm{kW}\\\Delta P_\Sigma\approx7.26947\ \mathrm{kW}\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_1\approx\frac{773.318}{\sqrt3\cdot0.4}\approx1116.1881\ \mathrm A\\I_2=\frac{480}{\sqrt3\cdot6.9}\approx40.1635\ \mathrm A\end{gathered}`,
    r`\begin{gathered}\Delta Q_L=3\times I^2\times x_0\times L\\x_0\cdot L\ \longrightarrow\ X_{TR}\\\Delta Q_{TR}=3\cdot I^2\cdot X_{TR}\end{gathered}`,
    r`\begin{gathered}\Delta Q_1\approx\frac{3\cdot1116.1881^2\cdot0.005313529}{1000}\\\approx19.85999\ \mathrm{kvar}\\\Delta Q_2\approx\frac{3\cdot40.1635^2\cdot4.3380643}{1000}\\\approx20.99328\ \mathrm{kvar}\\\Delta Q_\Sigma\approx40.85327\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}P'\approx1084.4289+7.26947\\\approx1091.6984\ \mathrm{kW}\\Q'\approx624.38607+40.85327\\\approx665.23934\ \mathrm{kvar}\\|S'|=\sqrt{(P')^2+(Q')^2}\\\approx1278.41648\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I'_B\approx\frac{1278.41648}{\sqrt3\cdot12.6}\approx58.58\ \mathrm A\end{gathered}`,
    r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\\varphi'_{\text{קיים}}\approx\cos^{-1}\!\left(\frac{1091.6984}{1278.41648}\right)\\\approx31.356536^\circ\end{gathered}`,
    r`\begin{gathered}Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})\\Q'_c\approx1091.6984\cdot\bigl(\tan31.356536^\circ\\{}-\tan19.948444^\circ\bigr)\end{gathered}`,
    r`Q'_c\approx269.005742\ \mathrm{kvar}\approx269.01\ \mathrm{kvar}`,
  ];
  function station(indices, source, ...steps) {
    add(indices.map(i => [6, stationRows[i]]), card(source, steps.join('')));
  }
  const fullCurrent = r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`;
  const polarPower = r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
  const thermalArea = r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`;
  const boardSource = book + '20, סעיף 7, ועמ׳ 6, הספקים · שאלון ' + paper + ', עמ׳ 7';
  station([0], boardSource,
    step('בוחרים את האגף המתאים',
      'בשורה של עמ׳ 20 מופיעים גם הספק פעיל וגם הספק מדומה. השתמשו בנקודת העבודה שבשאלה כעומס החישוב. כאן נתונים המתח השלוב וזרם הקו, ולכן מבודדים את גודל ההספק המדומה מהאגף הימני.',
      fullCurrent),
    step('כופלים בשורש שלוש ובמתח',
      'הכפל בשני האגפים מבטל את המכנה של ההספק המדומה. ההנחה היא שכל לוח מאוזן. כפל של מתח בקילו־וולט בזרם באמפר נותן הספק בקילו־וולט־אמפר.',
      r`I_{max}\cdot\sqrt3\cdot U_n=S_{max}`,
      r`400\ \mathrm V=0.4\ \mathrm{kV}`,
      r`|S_1|=\sqrt3\cdot0.4\cdot350\approx242.48711\ \mathrm{kVA}`));
  station([1,2], book + '6, נוסחאות כלליות להספק · מקדמי ההספק בטבלת הלוחות, עמ׳ 7 בשאלון',
    step('מתחילים משורת ההספקים',
      'הצורה הקוטבית מתארת את ההספק באמצעות גודל וזווית. משווים את הגודל למנה שבאגף הראשון. מתקבל היחס בין ההספק הפעיל לבין גודל ההספק המדומה. זהו מקדם ההספק.',
      polarPower, r`|S|=\frac{P}{\cos\varphi}\quad\Rightarrow\quad \cos\varphi=\frac{P}{|S|}`, stationRows[1]),
    step('מוצאים את הזווית ואת הרכיבים',
      'במצב מעלות מקישים SHIFT ואז cos על מקדם ההספק. זו פעולה הפוכה לקוסינוס. בלוח השראתי הזרם מפגר והזווית של ההספק חיובית. כפל בגודל ההספק נותן את ההיטלים.',
      r`\varphi_1=\cos^{-1}(0.75)\approx41.40962^\circ`,
      r`P=|S|\cos\varphi,\qquad Q=|S|\sin\varphi`,
      r`\underline S=|S|\angle\varphi^\circ=P+jQ`));
  const boards = [
    ['350','0.75','41.40962','181.865335','160.390149'],
    ['330','0.79','37.81449','180.618258','140.175051'],
    ['450','0.93','21.56519','289.945305','114.593717']
  ];
  boards.forEach(([amps,pf,angle,active,reactive],i) => {
    station([i+3], boardSource + ' · לוח ' + (i+1),
      step('קוראים את הזרם ואת מקדם ההספק מאותה שורה',
        'זרם הלוח הוא ' + amps + ' אמפר במתח שלוב של 0.4 קילו־וולט. מבודדים את ההספק המדומה באגף הימני. את הזווית מחשבים באמצעות מקדם ההספק ' + pf + ' של אותו לוח.',
        stationRows[0], r`\varphi=\cos^{-1}(`+pf+r`)\approx`+angle+r`^\circ`,stationRows[i+3]),
      step('ממירים לרכיבים לפני החיבור',
        'משווים את הגודל בכל אגף ומבודדים את הרכיבים. במחשבון אפשר להמיר את המספר הקוטבי ישירות לצורתו המלבנית. החלק הממשי הוא ההספק הפעיל. המקדם של i הוא ההספק התגובתי.',
        polarPower, r`P=|S|\cos\varphi\approx`+active+r`\ \mathrm{kW}`,
        r`Q=|S|\sin\varphi\approx`+reactive+r`\ \mathrm{kvar}`));
  });
  station([6,7,8,9], book + '6 · המרה לצורה מלבנית ומאזן הספקים של שלושת הלוחות',
    step('מחברים באותן יחידות',
      'שורת ההספקים נותנת לכל לוח גודל וזווית. ממירים את שלוש התוצאות לצורה מלבנית. מאזן ההספקים מחייב לחבר את שלושת ההספקים הפעילים בנפרד ואת שלושת ההספקים התגובתיים בנפרד.',
      polarPower,stationRows[6],r`\underline S_{T1}=\sum P_i+j\sum Q_i`),
    step('מסכמים מהערכים השמורים',
      'מקדמי ההספק שונים, ולכן גם הזוויות שונות. מחברים לפני העיגול. רק אחרי החיבור מחשבים את אורך היתר במשולש ההספקים.',
      stationRows[7],stationRows[8],stationRows[9],r`\varphi_{T1}\approx32.469748^\circ`));
  station([10,11], 'שאלון ' + paper + ', עמ׳ 7 · הגדרת העמסה במתח נקוב · ' + book + '6, שורת ההספקים',
    step('שני מקדמים עם תפקיד שונה',
      'מקדם ההעמסה β הוא יחס העומס המדומה להספק הנקוב במתח נקוב. כופלים בהספק הנקוב כדי לקבל את העומס. זהו שימוש בהגדרה. נוסחאות ההעמסה המיטבית בעמ׳ 21 עוסקות בבעיה אחרת.',
      stationRows[10]),
    step('מקדם ההספק קובע את הזווית',
      'הכיוון של עומס שנאי 2 לא צוין. מניחים עומס השראתי. אם היה קיבולי היה צריך להציב זווית שלילית. בהנחה שבחרנו רכיב Q חיובי.',
      stationRows[11],r`\varphi_{T2}=\cos^{-1}(0.9)\approx25.84193^\circ`,
      r`P_{T2}=480\cdot0.9=432\ \mathrm{kW}`,
      r`Q_{T2}=480\sin\varphi_{T2}\approx209.227149\ \mathrm{kvar}`));
  station([12,13], book + '6 · הספק מרוכב ומאזן של שני הענפים לפני קיזוז',
    step('בוחרים את שני הענפים',
      'המשניים פועלים במתחים שונים. המפסק בכניסה מזין את שניהם. בהזנחת צריכת השנאים עצמם מחברים את ההספקים המרוכבים של שני העומסים. חיבור זרמי המשניים אינו נותן את זרם הכניסה.',
      polarPower,stationRows[12],stationRows[13]),
    step('מוצאים את הגודל והזווית',
      'במחשבון הופכים את הסכום לתצוגה קוטבית. את הגודל אפשר לחשב גם לפי פיתגורס. את הזווית שומרים לקיזוז.',
      r`\begin{gathered}P_\Sigma\approx652.428898+432\\\approx1084.428898\ \mathrm{kW}\end{gathered}`,
      r`\begin{gathered}Q_\Sigma\approx415.158917+209.227149\\\approx624.386066\ \mathrm{kvar}\end{gathered}`,
      r`|S_\Sigma|=\sqrt{P_\Sigma^2+Q_\Sigma^2}\approx1251.336883\ \mathrm{kVA}`,
      r`\varphi_{\Sigma}\approx29.932223^\circ`));
  for (const [index, side, note, choice] of [
    [14,'במתח הגבוה','המפסק נמצא לפני ההתפצלות. מציבים את סכום שני העומסים במתח של 12.6 קילו־וולט.','50<57.34<63'],
    [16,'במתח הנמוך','המפסק מזין רק את לוחות שנאי 1. מציבים את גודל ההספק שלהם ואת המתח 0.4 קילו־וולט.','1000<1116.19<1250']
  ]) {
    station([index,index+1], book + '20, סעיף 7 · רשימת המפסקים בעמ׳ 7 בשאלון',
      step('מזהים מה עובר במפסק '+side, note+' בוחרים באגף הימני בנוסחה. כשמציבים את גודל ההספק המדומה אין לחלק שוב במקדם ההספק.',
        stationRows[index]),
      step('מציבים ובוחרים דירוג',
        'קילו־וולט־אמפר חלקי קילו־וולט נותנים אמפר. מחפשים ברשימה את הדירוג הראשון שאינו קטן מזרם העבודה. בחירה לפי הזרם בלבד אינה בדיקה של כושר ניתוק או תיאום הגנות.',
        stationRows[index+1],choice+r`\quad[\mathrm A]`));
  }
  station([18,19], book + '12, הספק קצר של מערכת ההזנה, ועמ׳ 11, סוגי קצר',
    step('מתרגמים את נתון הרשת לזרם קצר תלת־מופעי',
      'נשתמש במתח השלוב של נקודת הכניסה. מחלקים בשורש שלוש ובמתח. החלוקה של מגה־וולט־אמפר בקילו־וולט נותנת קילו־אמפר. בשאלה אין קביעה שהספק הקצר הנתון הוא ערך מרבי.',
      stationRows[18],stationRows[19]),
    step('מבחינים בין קצר תלת־מופעי לבין קצר לאדמה',
      'בשורה האחרונה בעמ׳ 11 מונה השבר הוא מתח המופע. במכנה מופיעות עכבת המופע ועכבת האדמה. משטר הארקת המקור ומסלול החזרה לא נמסרו. הנתונים אינם מוכיחים שזרם המוליך שווה לזרם הקצר התלת־מופעי. זו הנחת חישוב לצורך אומדן מפורש בלבד.',
      r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,r`I_E\approx I_{K3}\approx9164.289987\ \mathrm A`),
    step('למה לא מכפילים שוב במקדם מתח?',
      'המקדם 1.1 בעמ׳ 11 משמש לחישוב זרם קצר מרבי מעכבת קצר וממתח נקוב. כאן נתון הספק קצר. משתמשים ישירות בקשר שבעמ׳ 12. אין הצדקה להניח שנתון המפעל דורש מקדם מתח נוסף.',
      r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,stationRows[18]));
  station([20,21,22,23], book + '14 · עמידות בהלם תרמי מפרק פסי צבירה · שאלון ' + paper + ', סעיף ג׳',
    step('מתחילים בנוסחת החתך המלאה',
      'מיישמים את המודל התרמי שבפרק פסי צבירה עבור זרם יעיל קבוע. מציבים במקום זרם הקצר את זרם התקלה המשוער במוליך ההארקה. החתך בגבול העמידות הוא החתך המזערי של המודל.',
      thermalArea,r`A_{\min}=\sqrt{\frac{I_E^2\cdot t}{k^2}}`),
    step('מבודדים את מכפלת החתך בקבוע',
      'מעלים את שני האגפים בריבוע וכופלים בריבוע קבוע החומר. שני הגורמים חיוביים ולכן לוקחים את השורש החיובי. כדי לעמוד בדרישה החתך צריך להיות לפחות החתך המזערי.',
      r`A_{\min}^2=\frac{I_E^2\cdot t}{k^2}`,
      r`k^2A_{\min}^2=I_E^2\cdot t`,
      r`kA_{\min}=\sqrt{I_E^2\cdot t}=I_E\sqrt t`,stationRows[21]),
    step('בודקים את הממדים',
      'שטח חתך בממ״ר מחייב יחידה של אמפר כפול שורש שנייה לממ״ר עבור k. במקרא בעמ׳ 14 מופיע מעריך שלילי לשנייה. לפי הנוסחה עצמה השנייה נמצאת במונה תחת השורש.',
      r`[k]=\frac{\mathrm A\cdot\sqrt{\mathrm s}}{\mathrm{mm}^2}`),
    step('בודקים את החימום בדרך שקולה',
      'במשך חצי שנייה הזרם המשוער הוא 9.1643 קילו־אמפר. במשך שנייה אחת 6.4801 קילו־אמפר נותנים אותו שטח בגרף ריבוע הזרם מול הזמן. מכפלת ריבוע הזרם בזמן אינה אנרגיה בג׳אול.',
      stationRows[22],stationRows[23],r`9.1643^2\cdot0.5\approx6.4801^2\cdot1\quad[\mathrm{kA^2s}]`));
  station([24,25], book + '14 · ' + cableRules + ' · תקנה 10(א), עמ׳ 375–376, להדגמת יחידות בלבד',
    step('קוראים את טבלת k בעמ׳ 376',
      'בדוגמה בלבד קוראים את הערך בשורת נחושת, עמודת בידוד 90 מעלות. טמפרטורת ההתחלה 90 מעלות וטמפרטורת הסיום 250 מעלות. מציבים באמפר כי אלה יחידות הקבוע.',
      stationRows[24], r`k=143\ \frac{\mathrm A\cdot\sqrt{\mathrm s}}{\mathrm{mm}^2}`),
    step('שומרים על גבולות הדוגמה',
      'הטבלה מתייחסת למתח נמוך ואילו התקלה המתוארת בשאלה היא במתח גבוה. עבור מוליך ההארקה חסרים החומר, תנאי הטמפרטורה והזרם בפועל. הערך המתקבל אינו חתך שאושר להתקנה.',
      stationRows[25]));
  station([26,27,28,29], book + '16, שיפור מקדם הספק, ועמ׳ 6, שורת ההספקים · העומסים בלבד',
    step('קוראים את הנוסחה ישירות',
      'P הוא סכום ההספקים הפעילים של שני העומסים לפני הקיזוז. הקבל מפחית את ההספק התגובתי המגיע מהרשת. במודל זה ההספק הפעיל קבוע. הזווית הקיימת היא הזווית של הסכום המרוכב שמצאנו בסעיף א׳.',
      stationRows[26]),
    step('מזהים את שתי הזוויות',
      'אפשר להשתמש ישירות בזווית השמורה. אם שמרנו רק את הגודל וההספק הפעיל, משווים את הגדלים בשורת ההספקים של עמ׳ 6 ומבודדים קוסינוס. זווית היעד מתקבלת מקוסינוס הפוך של 0.94 במצב מעלות.',
      polarPower,r`|S|=\frac{P}{\cos\varphi}\quad\Rightarrow\quad\cos\varphi=\frac{P}{|S|}`,stationRows[27]),
    step('מציבים את שתי הזוויות',
      'מחשבים טנגנס של הזווית הקיימת פחות טנגנס של זווית היעד. מכפילים את כל ההפרש בהספק הפעיל השמור לפני עיגול. בהזנה זו הסוללה המשותפת מותקנת בצד 12.6 קילו־וולט. שני המשניים נפרדים.',
      stationRows[28],stationRows[29]));
  station([30,31,32,33],book + '12, עכבות השנאי · הרחבה לשני השנאים',
    step('מייחסים למתח המשני של כל שנאי',
      'ההפסד בנחושת נתון בקילוואט. עוברים לוואט, וולט ווולט־אמפר לפני ההצבה. מסמנים ב־Z את העכבה המרוכבת בשורה הראשונה ואת גודלה בנוסחה עם אחוז מתח הקצר.',
      stationRows[30]),
    step('מציבים פעם לשנאי 1 ופעם לשנאי 2',
      'ההתנגדות מחושבת מהפסד הנחושת הנקוב. בגודל העכבה מציבים את אחוז מתח הקצר פעם אחת בלבד. בכל החישובים משתמשים במתח המשני של אותו שנאי.',
      stationRows[31],stationRows[32]),
    step('מפרידים את החלק ההיגבי',
      'במשולש העכבות ההתנגדות וההיגב ניצבים. לפי הנוסחה המודפסת מחסרים את ריבוע ההתנגדות מריבוע גודל העכבה ומוציאים שורש.',stationRows[33]));
  station([34,35,36],book + '24, פרמטרים של שנאי · נתוני שנאים בעמ׳ 7 בשאלון',
    step('מתחילים משורת הפסדי השנאי',
      'הנוסחה כוללת הפסדי ברזל והפסדים התלויים בהעמסה. בהיעדר נתוני ריקם מזניחים את האיבר הקבוע במודל בלבד. מקדם ההעמסה של שנאי 1 מחושב לפי העומס בסעיף א׳. בשנאי 2 הוא נתון.',
      stationRows[35],stationRows[34]),
    step('שומרים על אותו בסיס הספק',
      'שני נתוני הפסדי הנחושת ניתנים בקילוואט. לכן מחברים ישירות את ההפסדים המשוקללים בריבועי מקדמי ההעמסה. שומרים ספרות מלאות בתוצאות הביניים.',stationRows[36]));
  station([37,38,39],book + '20, זרמי המשניים · עמ׳ 23, היגב הקו, ועמ׳ 12, היגב השנאי',
    step('לכל צד זרם והיגב משלו',
      'הזרמים מחושבים לפי מתחי המשניים שבעזרתם חישבנו את העכבות. בצד הראשון המתח הוא 0.4 קילו־וולט ובצד השני 6.9 קילו־וולט.',stationRows[37]),
    step('משתמשים במודל של היגב טורי',
      'הנוסחה בעמ׳ 23 עוסקת בקו. ההיגב למופע הוא ההיגב ליחידת אורך כפול האורך. מחליפים את המכפלה בהיגב למופע של השנאי, המתקבל בעמ׳ 12. זו התאמת מעגל התמורה.',
      r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,stationRows[38]),
    step('ממירים לקילוואר',
      'זרם באמפר בריבוע כפול היגב באוהם נותן ואר. הכפל בשלוש סוכם את המופעים. החלוקה באלף מעבירה לקילוואר לפני החיבור.',stationRows[39]));
  station([40,41],book + '20, שורת הזרם התלת־מופעי · הרחבה לסעיף א׳',
    step('מוסיפים את צריכת הענפים הטוריים',
      'מוסיפים לעומסים פעם אחת את ההספקים שחישבנו. רכיבי הנחושת מצטרפים ל־P וההיגבים ל־Q. מחשבים את גודל הסכום לפי פיתגורס.',stationRows[40]),
    step('חוזרים לצד המתח הגבוה',
      'המתח בהזנה המשותפת הוא 12.6 קילו־וולט. גם הזרם החדש גבוה מ־50 אמפר ונמוך מ־63 אמפר. בוחרים באותו מפסק מהרשימה לפי העומס.',stationRows[41]));
  station([42,43,44],book + '6 ו־16 · קיזוז בכניסה כולל הרכיבים הטוריים',
    step('מעדכנים את העומס לפני הקיזוז',
      'לפי האגף הראשון של שורת ההספקים מקדם ההספק הוא היחס בין ההספק הפעיל לגודל ההספק המדומה. משתמשים בשני הערכים החדשים בכניסה, כולל הרכיבים הטוריים.',stationRows[42]),
    step('שומרים על אותה זווית יעד',
      'מחשבים לפי שורת הקיזוז בעמ׳ 16 עם ההספק הפעיל והזווית החדשים. זו תוצאה חלופית במקום חישוב העומסים בלבד. העברת הקיזוז למשני תשנה את זרם השנאי ותצריך חישוב חוזר.',
      stationRows[43],stationRows[44]));
}
