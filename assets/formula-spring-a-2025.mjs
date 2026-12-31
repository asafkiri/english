import { addSpringA25Networks } from './formula-spring-a-2025-networks.mjs?v=star5';
import { addSpringA25LightingEconomics } from './formula-spring-a-2025-lighting-economics.mjs?v=pva1';
import { addSpringA25Faults } from './formula-spring-a-2025-faults.mjs?v=ship2';

// This paper is the regular 90624 version. Do not reuse its numbers in the reform paper.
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

  function capacitorProof(p, q, target, goal, needed, context) {
    return card(book + '6 ו־16 · משולש ההספקים ושיפור מקדם הספק',
      step('מפרידים בין ההספק הפעיל לתגובתי',
        'הקבלים מספקים הספק תגובתי בכיוון המנוגד לעומס ההשראתי. במודל זה ההספק הפעיל של העומס נשאר קבוע. לפני הפיצוי Q1 שווה ל־P כפול טנגנס הזווית הישנה; אחרי הפיצוי רוצים Q2 המתאים לזווית היעד.',
        r`Q_1=P\tan\varphi_1,\qquad Q_2=P\tan\varphi_2`) +
      step('מחסרים את היעד מהעומס המקורי',
        'הקבלים צריכים לספק את ההפרש. מוציאים את P כגורם משותף, או משתמשים ישירות ב־Q1 שכבר חושב. את זווית היעד מוצאים מקוסינוס הפוך של מקדם ההספק המבוקש.',
        r`Q_c=Q_1-Q_2=P(\tan\varphi_1-\tan\varphi_2)`,
        r`Q_c=Q_1-P\tan(\arccos PF_2)`) +
      step('מציבים את נתוני הסעיף',
        context + ' שומרים את ערכי הביניים המלאים; הערכים כאן מוצגים במספר ספרות לצורך הקריאה.',
        r`P=`+p+r`\,\mathrm{kW},\qquad Q_1\approx`+q+r`\,\mathrm{kvar}`,
        r`Q_2=`+p+r`\tan(\arccos`+target+r`)\approx`+goal+r`\,\mathrm{kvar}`,
        r`Q_c\approx`+needed+r`\,\mathrm{kvar}`) +
      step('מעגלים לפי מטרת הבחירה',
        'כשמבקשים מקדם הספק שלפחות שווה ליעד, בוחרים הספק דרגות שאינו קטן מן הדרישה לפני עיגול. לאחר בחירה בודקים את מקדם ההספק בפועל. הקטנת Q מגדילה את היחס P חלקי גודל S כל עוד נשארים בצד ההשראתי.',
        r`PF_{\mathrm{after}}=\frac{P}{\sqrt{P^2+(Q_1-Q_c)^2}}`));
  }

  // Question 6: the two transformer loads, shared supply and thermal duty.

  add([[6, r`|S|=\sqrt3\cdot\textcolor{#1d4e89}{U}\cdot\textcolor{#087066}{I}`]],
    card(book + '3 ו־6 · הספק מדומה תלת־מופעי; טבלת לוחות שנאי 1 בשאלה 6',
      step('מתחילים מההספק של מופע אחד',
        'הפתרון מניח שכל לוח מאוזן. ההספק המדומה הכולל הוא שלוש פעמים ההספק של מופע אחד במעגל השקול. כאשר U הוא המתח השלוב, המתח המופעי הוא U חלקי שורש שלוש.',
        r`|S|=3U_fI,\qquad U_f=\frac U{\sqrt3}`) +
      step('מצמצמים ומציבים קילו־וולט',
        'שלוש חלקי שורש שלוש שווה לשורש שלוש. כאן 400 וולט נכתבים כ־0.4 קילו־וולט; כפל באמפר נותן קילו־וולט־אמפר. זהו גודל ההספק, ולחלוקתו ל־P ו־Q דרוש גם מקדם ההספק.',
        r`|S|=3\frac U{\sqrt3}I=\sqrt3 UI`,
        r`|S_1|=\sqrt3\cdot0.4\cdot350\approx242.487113\,\mathrm{kVA}`)));

  add([[6, r`\varphi=\cos^{-1}(\textcolor{#733b94}{\mathrm{PF}})`]],
    card(book + '6 · מקדם הספק וזווית משולש ההספקים',
      step('הופכים את פעולת הקוסינוס',
        'מקדם ההספק הוא קוסינוס הזווית בין המתח לזרם, במודל הסינוסי. כדי למצוא זווית מפעילים arccos. הסימון cos⁻¹ כאן הוא קוסינוס הפוך, ולא אחד חלקי הקוסינוס.',
        r`PF=\cos\varphi\quad\Longrightarrow\quad\varphi=\arccos(PF)`) +
      step('קובעים סימן לפי אופי העומס',
        'שלושת הלוחות נתונים כהשראתיים, לכן זווית ההספק חיובית ו־Q חיובי. במחשבון DEG לוחצים SHIFT ואז cos. זווית ההספק היא ההפרש בין זווית המתח לזווית הזרם.',
        r`\varphi_1=\arccos0.75\approx41.409622^\circ`,
        r`\varphi_2=\arccos0.79\approx37.814489^\circ,\qquad\varphi_3=\arccos0.93\approx21.565185^\circ`)));

  add([[6, r`\underline S=|S|\angle\varphi=P+jQ`]],
    card(book + '3–4 ו־6 · הצגות קוטבית ומלבנית של הספק מרוכב',
      step('אותו הספק בשתי צורות',
        'בצורה קוטבית נותנים גודל וזווית. בצורה מלבנית נותנים רכיב אופקי P ורכיב מאונך Q. מתוך המשולש, קוסינוס הזווית הוא P חלקי גודל S וסינוס הזווית הוא Q חלקי גודל S.',
        r`\cos\varphi=\frac P{|S|},\qquad\sin\varphi=\frac Q{|S|}`,
        r`P=|S|\cos\varphi,\qquad Q=|S|\sin\varphi`) +
      step('מחברים את הרכיבים',
        'מוציאים את גודל ההספק כגורם משותף. הסימון j הוא היחידה המדומה; במחשבון היא מסומנת i. בעומס השראתי מופיע Q חיובי. במחשבון אפשר להקליד גודל וזווית וללחוץ SHIFT, 2, 4 לקבלת שני הרכיבים.',
        r`\underline S=P+jQ=|S|(\cos\varphi+j\sin\varphi)=|S|\angle\varphi`)));

  const boards = [
    [r`\underline S_1=(\sqrt3\cdot\textcolor{#1d4e89}{0.4}\cdot\textcolor{#087066}{350})\angle\cos^{-1}(\textcolor{#733b94}{0.75})`,
      '1','350','0.75','242.487113','41.409622','181.865335','160.390149'],
    [r`\underline S_2=(\sqrt3\cdot\textcolor{#1d4e89}{0.4}\cdot\textcolor{#087066}{330})\angle\cos^{-1}(\textcolor{#733b94}{0.79})`,
      '2','330','0.79','228.630707','37.814489','180.618258','140.175051'],
    [r`\underline S_3=(\sqrt3\cdot\textcolor{#1d4e89}{0.4}\cdot\textcolor{#087066}{450})\angle\cos^{-1}(\textcolor{#733b94}{0.93})`,
      '3','450','0.93','311.769145','21.565185','289.945305','114.593717']
  ];
  for (const [equation, number, amps, pf, apparent, angle, active, reactive] of boards) {
    add([[6, equation]], card(book + '3–4 ו־6 · הספק תלת־מופעי; שאלה 6, לוח ' + number,
      step('מוצאים גודל וזווית מהנתונים של הלוח',
        'משתמשים במתח 0.4 קילו־וולט, בזרם הלוח באמפר ובמקדם ההספק שלו. ההספק מתקבל בקילו־וולט־אמפר. הזווית חיובית כי הלוח השראתי.',
        r`|S|=\sqrt3\cdot0.4\cdot`+amps+r`\approx`+apparent+r`\,\mathrm{kVA}`,
        r`\varphi=\arccos`+pf+r`\approx`+angle+r`{}^\circ`) +
      step('עוברים לרכיבים כדי לחבר עם שאר הלוחות',
        'קוסינוס מחלץ את הרכיב הפעיל וסינוס את התגובתי. אפשר לקבל את שניהם בהמרה אחת במחשבון, או לחשב אותם בנפרד. שומרים ספרות ביניים בחיבור הבא.',
        r`P=|S|\cos\varphi\approx`+active+r`\,\mathrm{kW}`,
        r`Q=|S|\sin\varphi\approx`+reactive+r`\,\mathrm{kvar}`,
        r`\underline S\approx`+active+'+j'+reactive+r`\,\mathrm{kVA}`)));
  }

  add([
    [6, r`\underline S_{T1}=\underline S_1+\underline S_2+\underline S_3`],
    [6, r`P_{T1}\approx181.8653+180.6183+289.9453`],
    [6, r`Q_{T1}\approx160.3901+140.1751+114.5937`],
    [6, r`\underline S_{T1}\approx652.4289+j415.1589\ \mathrm{kVA}`]
  ], card(book + '3–4 ו־6 · חיבור הספקים; שאלה 6, שלושת לוחות שנאי 1',
    step('מחברים ממשי עם ממשי ומדומה עם מדומה',
      'בהנחת פעולה בו־זמנית, ההספק הכולל הוא סכום הספקי הלוחות. פותחים את הסוגריים ומרכזים רכיבי P בנפרד ורכיבי Q בנפרד. אין לחבר את הגדלים הקוטביים בלי הזוויות.',
      r`\underline S_{T1}=(P_1+jQ_1)+(P_2+jQ_2)+(P_3+jQ_3)`,
      r`\underline S_{T1}=(P_1+P_2+P_3)+j(Q_1+Q_2+Q_3)`) +
    step('מציבים לפני עיגול',
      'הפסדי השנאי וזרם המגנוט מוזנחים בחישוב הביקוש, כפי שנקבע בפתרון. המספרים המוצגים כאן מקוצרים, אך הסכום חושב מערכי הלוחות המלאים.',
      r`P_{T1}\approx181.865335+180.618258+289.945305\approx652.428898\,\mathrm{kW}`,
      r`Q_{T1}\approx160.390149+140.175051+114.593717\approx415.158917\,\mathrm{kvar}`) +
    step('רק אחרי החיבור עוברים לגודל',
      'עכשיו משתמשים בפיתגורס. חיבור ישיר של זרמי הלוחות 350, 330 ו־450 היה מתעלם מהבדלי מקדמי ההספק.',
      r`|S_{T1}|=\sqrt{P_{T1}^2+Q_{T1}^2}\approx773.317783\,\mathrm{kVA}`,
      r`\varphi_{T1}=\arctan\frac{Q_{T1}}{P_{T1}}\approx32.469748^\circ`)));

  add([
    [6, r`|S_{T2}|=\textcolor{#1d4e89}{\beta}\cdot\textcolor{#087066}{S_n}=\textcolor{#1d4e89}{0.6}\cdot\textcolor{#087066}{800}=480\ \mathrm{kVA}`],
    [6, r`\underline S_{T2}=480\angle\cos^{-1}(0.9)`]
  ], card('הגדרת מקדם ההעמסה β · נתוני שנאי 2 בשאלה 6; ' + book + '6 · משולש ההספקים',
    step('מבדילים בין העמסה למקדם הספק',
      'בטא היא היחס בין ההספק המדומה בעומס לבין ההספק הנקוב של השנאי. 0.6 אומר 60 אחוז מהדירוג 800 קילו־וולט־אמפר. מקדם ההספק 0.9 הוא נתון אחר שקובע את החלוקה לפעיל ולתגובתי.',
      r`\beta=\frac{|S_{T2}|}{S_{n2}}\quad\Longrightarrow\quad |S_{T2}|=\beta S_{n2}`,
      r`|S_{T2}|=0.6\cdot800=480\,\mathrm{kVA}`) +
    step('מוצאים את רכיבי ההספק',
      'כיוון מקדם ההספק של שנאי 2 אינו מצוין. הפתרון מניח עומס השראתי ומסמן Q חיובי. זו הנחה ולא נתון שנוסף לשאלון. אילו העומס היה קיבולי, סימן Q שלו היה שלילי והתוצאה הכוללת הייתה משתנה.',
      r`\varphi_{T2}=\arccos0.9\approx25.841933^\circ`,
      r`P_{T2}=480\cdot0.9=432\,\mathrm{kW}`,
      r`Q_{T2}=480\sqrt{1-0.9^2}\approx209.227149\,\mathrm{kvar}`,
      r`\underline S_{T2}\approx432+j209.227149\,\mathrm{kVA}`)));

  add([
    [6, r`\underline S_\Sigma=\textcolor{#1d4e89}{\underline S_{T1}}+\textcolor{#087066}{\underline S_{T2}}`],
    [6, r`\begin{aligned}\underline S_\Sigma&\approx \textcolor{#1d4e89}{(652.4289+j415.1589)}\\&\quad+\textcolor{#087066}{(432+j209.2271)}\end{aligned}`]
  ], card(book + '3–4 ו־6 · מאזן הספקים מרוכבים; שאלה 6, המפסק המשותף בצד 12.6 קילו־וולט',
    step('בודקים אילו עומסים עוברים דרך המפסק',
      'המפסק במתח הגבוה מזין את שני השנאים. שנאי 1 מזין 400 וולט ושנאי 2 מזין 6.9 קילו־וולט. אי אפשר לחבר ישירות זרמים בצדי מתח שונים; מחברים את ההספקים שכל צד צורך.',
      r`P_\Sigma=P_{T1}+P_{T2},\qquad Q_\Sigma=Q_{T1}+Q_{T2}`) +
    step('מחשבים רכיבים ואז גודל',
      'בהזנחת הפסדי השנאים ההספק המועבר נשמר. מחברים את הרכיבים ומוצאים את גודל הסכום. את זרם המפסק מחשבים לאחר מכן במתח 12.6 קילו־וולט.',
      r`P_\Sigma\approx652.428898+432=1084.428898\,\mathrm{kW}`,
      r`Q_\Sigma\approx415.158917+209.227149=624.386066\,\mathrm{kvar}`,
      r`|S_\Sigma|=\sqrt{P_\Sigma^2+Q_\Sigma^2}\approx1251.336883\,\mathrm{kVA}`,
      r`\varphi_\Sigma=\arctan\frac{Q_\Sigma}{P_\Sigma}\approx29.932223^\circ`)));

  add([
    [6, r`I_B=\frac{\textcolor{#1d4e89}{|S_\Sigma|}}{\sqrt3\cdot\textcolor{#087066}{U}}`],
    [6, r`I_B\approx\frac{\textcolor{#1d4e89}{1251.337}}{\sqrt3\cdot\textcolor{#087066}{12.6}}\approx57.34\ \mathrm A`]
  ], card(book + '3 ו־6 · זרם מתוך הספק תלת־מופעי; שאלה 6א׳',
    step('מבודדים זרם בנקודת ההזנה המשותפת',
      'ההספק במונה הוא הסכום של שני השנאים. המתח במכנה הוא מתח הקו במקום המפסק, 12.6 קילו־וולט. מחלקים את נוסחת ההספק בשורש שלוש ובמתח.',
      r`|S_\Sigma|=\sqrt3 UI_B\quad\Longrightarrow\quad I_B=\frac{|S_\Sigma|}{\sqrt3 U}`) +
    step('מציבים ביחידות תואמות ובוחרים מהרשימה',
      'קילו־וולט־אמפר חלקי קילו־וולט נותן אמפר. 50 אמפר קטן מדי והדירוג הבא ברשימה הוא 63 אמפר. זו בחירת הזרם הנקוב לפי הביקוש; כושר ניתוק ותיאום הגנות הם בדיקות נוספות.',
      r`I_B\approx\frac{1251.336883100}{\sqrt3\cdot12.6}=57.338070\,\mathrm A`,
      r`50<57.338070\le63\,\mathrm A`)));

  add([
    [6, r`I_B=\frac{\textcolor{#1d4e89}{|S_{T1}|}}{\sqrt3\cdot\textcolor{#087066}{U}}`],
    [6, r`I_B\approx\frac{\textcolor{#1d4e89}{773.318}}{\sqrt3\cdot\textcolor{#087066}{0.4}}\approx1116.19\ \mathrm A`]
  ], card(book + '3 ו־6 · זרם מתוך הספק תלת־מופעי; שאלה 6ב׳',
    step('מחליפים גם הספק וגם מתח',
      'פסי 400 וולט מוזנים משנאי 1 בלבד. לכן במונה משתמשים בסכום שלושת הלוחות שלו, ובמכנה ב־0.4 קילו־וולט. לא מציבים את הסכום של שני השנאים.',
      r`I_{B,LV}=\frac{|S_{T1}|}{\sqrt3 U_{LV}}`) +
    step('בוחרים דירוג לפי העומס המחושב',
      'הזרם גדול ביחס לצד המתח הגבוה מפני שהמתח כאן נמוך בהרבה. 1,000 אמפר אינו מספיק, ולכן בוחרים 1,250. דירוג השנאי 1,600 קילו־וולט־אמפר הוא קיבולת מרבית נקובה, ואינו העומס שנמסר בטבלה.',
      r`I_{B,LV}\approx\frac{773.317783034}{\sqrt3\cdot0.4}=1116.188076\,\mathrm A`,
      r`1000<1116.188076\le1250\,\mathrm A`)));

  add([
    [6, r`S_k=\sqrt3\,U\,I_{k3}`],
    [6, r`I_{k3}=\frac{\textcolor{#1d4e89}{S_k}}{\sqrt3\cdot\textcolor{#087066}{U}}=\frac{\textcolor{#1d4e89}{200}}{\sqrt3\cdot\textcolor{#087066}{12.6}}\approx9.1643\ \mathrm{kA}`]
  ], card(book + '12 · הספק קצר של הרשת; שאלה 6ג׳',
    step('מפרשים את הספק הקצר',
      'הספק קצר הוא דרך לתאר את עוצמת הרשת באמצעות המתח הנקוב וזרם הקצר התלת־מופעי. הוא אינו ההספק הפעיל שהמפעל צורך. מתחילים מהקשר התלת־מופעי ומבודדים את הזרם.',
      r`S_k=\sqrt3 UI_{k3}\quad\Longrightarrow\quad I_{k3}=\frac{S_k}{\sqrt3 U}`) +
    step('בודקים את הקידומות',
      'מגה־וולט־אמפר חלקי קילו־וולט נותן קילו־אמפר, כי מיליון חלקי אלף משאיר אלף אמפר. אפשר להציב גם את שניהם ביחידות בסיס ולקבל אמפר.',
      r`I_{k3}=\frac{200}{\sqrt3\cdot12.6}\approx9.164289987\,\mathrm{kA}`,
      r`I_{k3}=\frac{200\cdot10^6}{\sqrt3\cdot12600}\approx9164.289987\,\mathrm A`) +
    step('מגדירים את גבול המידע',
      'התקלה המתוארת בסעיף היא ממופע לגוף השנאי, וזרמה תלוי בשיטת הארקת המקור ובמסלול החזרה. הנתונים אינם מוכיחים שזרם זה שווה לזרם קצר תלת־מופעי. ההמשך משתמש בשוויון כאומדן מפורש בלבד; בלעדיו אין זרם הארקה מספרי מאומת.')));

  add([
    [6, r`k\cdot A\ge \textcolor{#1d4e89}{I_E}\sqrt{\textcolor{#087066}{t}}`],
    [6, r`\textcolor{#1d4e89}{9.1643}\sqrt{\textcolor{#087066}{0.5}}\approx6.480\ \mathrm{kA}\sqrt{\mathrm s}`],
    [6, r`I_E^2t\approx9164.3^2\cdot0.5`],
    [6, r`I_E^2t\approx41.99\cdot10^6\ \mathrm{A^2s}`]
  ], card(book + '14 · קשר העמידות התרמית, המופיע בפרק פסי צבירה; שאלה 6ג׳ · זמן ניתוק 0.5 שנייה',
    step('מתחילים מקשר החימום',
      'במודל התרמי החתך וקבוע החומר צריכים לשאת את זרם התקלה לאורך זמן הניתוק. הנוסחאון מציג את החתך כשורש של זרם בריבוע כפול זמן חלקי קבוע בריבוע. לדרישת עמידות מחליפים שוויון באי־שוויון.',
      r`A\ge\sqrt{\frac{I_E^2t}{k^2}}`) +
    step('מוציאים גורמים מהשורש',
      'I_E הוא גודל חיובי של זרם, ו־k חיובי. לכן שורש I_E בריבוע הוא I_E, ושורש k בריבוע הוא k. כופלים ב־k ומקבלים דרישה למכפלת החתך בקבוע.',
      r`A\ge\frac{I_E\sqrt t}{k}\quad\Longrightarrow\quad kA\ge I_E\sqrt t`) +
    step('מציבים רק באומדן שהוגדר בפתרון',
      'מניחים לצורך המספר שזרם ההארקה שווה ל־9.164289987 קילו־אמפר. זמן הניתוק הוא חצי שנייה. התוצאה מודדת עמידות תרמית ולא זרם רציף.',
      r`I_E\sqrt t\approx9.164289987\sqrt{0.5}=6.480131595\,\mathrm{kA}\sqrt{\mathrm s}`) +
    step('מראים את הצורה השקולה בריבוע',
      'העלאה בריבוע של I כפול שורש t נותנת I²t. זרם של 6.480 קילו־אמפר למשך שנייה אחת נותן אותו עומס תרמי בקירוב זה. כשמשתמשים באמפר ולא בקילו־אמפר מופיע גורם של מיליון בריבוע הזרם.',
      r`(I_E\sqrt t)^2=I_E^2t`,
      r`I_E^2t\approx9164.289987^2\cdot0.5=41.992105484\cdot10^6\,\mathrm{A^2s}`)));

  add([
    [6, r`A_{\min}=\frac{I_E\sqrt t}{k}`],
    [6, r`A_{\min}\approx\frac{9164.3\sqrt{0.5}}{143}\approx45.32\ \mathrm{mm^2}`]
  ], card(book + '14 · בידוד החתך בקשר התרמי; ' + cableRules + ' · טבלת k, נחושת ובידוד 90 מעלות, עמ׳ 376, להדגמת יחידות בלבד',
    step('מבודדים חתך מן הדרישה התרמית',
      'מחלקים את שני האגפים ב־k החיובי. יחידת הקבוע היא אמפר כפול שורש שנייה לממ״ר. לכן I כפול שורש הזמן חלקי k נותן ממ״ר, בתנאי שהזרם מוצב באמפר.',
      r`kA\ge I_E\sqrt t\quad\Longrightarrow\quad A\ge\frac{I_E\sqrt t}{k}`,
      r`\frac{\mathrm A\sqrt{\mathrm s}}{\mathrm A\sqrt{\mathrm s}/\mathrm{mm^2}}=\mathrm{mm^2}`) +
    step('מחשבים את הדוגמה, בלי להפוך אותה לבחירת מוליך',
      '143 נלקח מטבלת מתח נמוך רק כדי להדגים את החשבון. בהנחת זרם ההארקה של הפתרון מתקבלים כ־45.32 ממ״ר. בשאלה המוליך קשור לתקלה במתח גבוה; סוגו, תנאי הטמפרטורה שלו וזרם התקלה דרכו אינם ידועים. לכן המספר אינו חתך שאושר להתקנה ואינו מסקנה מחייבת מן הנתונים.',
      r`A_{\min,\mathrm{example}}=\frac{9164.289987\sqrt{0.5}}{143}\approx45.315606\,\mathrm{mm^2}`)));

  add([
    [6, r`Q_c=P(\tan\varphi_1-\tan\varphi_2)`],
    [6, r`Q_c=\textcolor{#1d4e89}{Q_\Sigma}-\textcolor{#087066}{P_\Sigma}\tan(\cos^{-1}(\textcolor{#733b94}{\mathrm{PF}_2}))`],
    [6, r`Q_c\approx\textcolor{#1d4e89}{624.386}-\textcolor{#087066}{1084.4289}\tan(\cos^{-1}(\textcolor{#733b94}{0.94}))`],
    [6, r`Q_c\approx624.386-393.595\approx230.79\ \mathrm{kvar}`]
  ], capacitorProof('1084.428898195','624.386066280','0.94','393.595132373','230.790933907',
    'בשאלה 6 מתקנים את מקדם ההספק של שני השנאים יחד, בהנחה שגם עומס שנאי 2 השראתי ובהזנחת ההפסדים כפי שהוצהר. לקיזוז מרכזי משותף נקודת החיבור היא בצד 12.6 קילו־וולט; הסוללה צריכה להתאים למתח במקום חיבורה.'));

  addSpringA25Networks({...helpers, add});
  addSpringA25LightingEconomics({...helpers, add});
  addSpringA25Faults({...helpers, add});
  return papers;
}
