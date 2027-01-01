import { transformerProofs } from './formula-spring-a-2025.mjs?v=rcourt8';
import { addSpringA25ReformNetworks } from './formula-spring-a-reform-2025-networks.mjs?v=rphase7';
import { addSpringA25ReformLightingEconomics } from './formula-spring-a-reform-2025-lighting-economics.mjs?v=rcourt8';
import { addSpringA25ReformFaults } from './formula-spring-a-reform-2025-faults.mjs?v=quarry2';

// Questionnaire 97162: reviewed against the reform paper, not the regular 90624 version.
export function springA25ReformProofs(helpers) {
  const {key, book, card, step} = helpers;
  const r = String.raw, papers = new Map();
  function add(lines, proof) {
    for (const [number, tex] of lines) {
      const id = '2025-spring-a-reform-' + number;
      if (!papers.has(id)) papers.set(id, new Map());
      const entries = papers.get(id);
      if (entries.has(key(tex))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(tex), proof);
    }
  }
  const cableRules = 'ספר חוק ותקנות החשמל · תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך)';
  const powerTriangle = '<svg role="img" aria-label="משולש הספקי שאלה 4: הספק פעיל 352.5 קילוואט, הספק עיוור 237.7513 קילו־ואר, והספק מדומה 425.1846 קילו־וולט־אמפר." viewBox="0 0 330 210" style="display:block;width:100%;max-width:22rem;margin:.8rem auto" fill="currentColor" font-size="14" text-anchor="middle">' +
    '<path d="M35 160H238V23M225 160V147H238" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<path d="M35 160L238 23" fill="none" stroke="var(--teal)" stroke-width="3"/>' +
    '<path d="M73 160A38 38 0 0 0 66.5 138.8" fill="none" stroke="currentColor"/>' +
    '<text direction="ltr" x="137" y="186">P = 352.5 kW</text>' +
    '<text direction="ltr" x="281" y="80">Q</text><text direction="ltr" x="281" y="101">237.7513</text><text direction="ltr" x="281" y="121">kvar</text>' +
    '<text direction="ltr" x="117" y="53">|S| = 425.1846 kVA</text><text direction="ltr" x="101" y="148">34.00°</text></svg>';

  // 97162 · page 5. The generator is sized by active load at successive starts.
  const factoryRows = [
    r`P=\textcolor{#1d4e89}{n}\cdot\textcolor{#087066}{P_{unit}}\cdot\textcolor{#733b94}{k}`,
    r`P_\Sigma=300+30+22.5=352.5\ \mathrm{kW}`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`\begin{gathered}\frac{P}{\cos\varphi}=\frac{Q}{\sin\varphi}\\Q=P\cdot\frac{\sin\varphi}{\cos\varphi}=P\cdot\tan\varphi\\\varphi=\cos^{-1}(\mathrm{PF})\end{gathered}`,
    r`\begin{gathered}Q_M=300\cdot\tan(\cos^{-1}0.8)\\=300\cdot0.75=225\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_E=22.5\cdot\tan(\cos^{-1}0.87)\\\approx12.75134\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_\Sigma=Q_M+Q_L+Q_E\\\approx225+0+12.75134\\\approx237.75134\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}S=P+jQ\\S_\Sigma\approx(352.5+j237.75134)\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}|S_\Sigma|=\sqrt{P_\Sigma^2+Q_\Sigma^2}\\\approx\sqrt{352.5^2+237.75134^2}\\\approx425.1846\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}\varphi_1=\tan^{-1}\left(\frac{Q_\Sigma}{P_\Sigma}\right)\\\approx\tan^{-1}\left(\frac{237.75134}{352.5}\right)\approx33.99856^\circ\end{gathered}`,
    r`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`,
    r`I_b\approx\frac{425.1846\cdot1000}{\sqrt3\cdot400}\approx613.70\ \mathrm A`,
    r`\begin{gathered}I_b\le I_n\le I'_z\\I_2\le1.45\cdot I'_z\\I'_z=I_z\cdot C\end{gathered}`,
    r`500\ \mathrm A<613.70\ \mathrm A\le630\ \mathrm A`,
    r`\begin{gathered}I'_z=I_z\cdot C\\C=C_2\cdot C_3\cdot C_5\\I'_{z,\Sigma}=n\cdot I_z\cdot C_2\cdot C_3\cdot C_5\end{gathered}`,
    r`I'_{z,4}=4\cdot286\cdot0.91\cdot1\cdot0.60`,
    r`I'_{z,4}=624.624\ \mathrm A<630\ \mathrm A`,
    r`\begin{gathered}I_n\le n\cdot I_z\cdot C_2\cdot C_3\cdot C_5\\I_{z,\min}=\frac{I_n}{n\cdot C_2\cdot C_3\cdot C_5}\end{gathered}`,
    r`\begin{gathered}I_{z,\min}=\frac{630}{5\cdot0.91\cdot1\cdot0.55}\\\approx251.75\ \mathrm A\end{gathered}`,
    r`\begin{gathered}I'_{z,\Sigma}=5\cdot253\cdot0.91\cdot1\cdot0.55\\=633.1325\ \mathrm A\end{gathered}`,
    r`I_b\le I_n\le I'_{z,\Sigma}`,
    r`613.70\le630\le633.13\ \mathrm A`,
    r`I_2\le1.45\cdot I'_{z,\Sigma}`,
    r`\begin{gathered}I_2=1.3\cdot630=819\ \mathrm A\\1.45\cdot I'_{z,\Sigma}=1.45\cdot633.1325\\\approx918.04\ \mathrm A\\819\ \mathrm A<918.04\ \mathrm A\end{gathered}`,
    r`\begin{gathered}\rho_{AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}\\A=5\cdot240=1200\ \mathrm{mm}^2\end{gathered}`,
    r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`,
    r`\begin{gathered}X_0=0\\\Delta U_r\approx\frac{0}{1000\cdot400}\cdot(237751.34\cdot200)\\=0\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_a=\frac{1/34}{1200\cdot400}\cdot(352500\cdot200)\\\Delta U=\Delta U_a+0\approx4.31985\ \mathrm V\end{gathered}`,
    r`\begin{gathered}\Delta U_\%=\frac{\Delta U}{U}\cdot100\\\Delta U_\%\approx\frac{4.31985}{400}\cdot100\\\approx1.08\%<2\%\end{gathered}`,
    r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,
    r`\begin{gathered}\varphi_1\approx33.99856^\circ\\\varphi_2=\cos^{-1}(0.93)\approx21.56519^\circ\end{gathered}`,
    r`\begin{gathered}Q_c\approx352.5\cdot\big(\tan(33.99856^\circ)\\{}-\tan(21.56519^\circ)\big)\end{gathered}`,
    r`\begin{gathered}Q_c\approx237.751337623-139.316914456\\\approx98.43442\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_{n,M}=\frac{P_M^{(1)}}{\sqrt{3}\cdot U_n\cdot\cos\varphi_M}\end{gathered}`,
    r`I_{n,M}=\frac{100000}{\sqrt{3}\cdot400\cdot0.8}\approx180.42\ \mathrm A`,
    r`\begin{gathered}I_{start}=3\cdot I_{n,M}\\\approx3\cdot180.421959\approx541.27\ \mathrm A\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_{start}=\frac{S_{start}}{\sqrt{3}\cdot U_n}\\S_{start}=\sqrt{3}\cdot U_n\cdot I_{start}\end{gathered}`,
    r`\begin{gathered}S_{start}\approx\sqrt{3}\cdot400\cdot541.265877\\\approx375000\ \mathrm{VA}=375\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\|S_{start}|=\frac{P_{start}}{\cos\varphi_{start}}\end{gathered}`,
    r`P_{start}=S_{start}\textcolor{#087066}{\cos\varphi_{start}}`,
    r`P_{start}=375\cdot\textcolor{#087066}{0.8}=300\ \mathrm{kW}`,
    r`P_{other}=30+30\cdot0.75=52.5\ \mathrm{kW}`,
    r`P_G=\textcolor{#1d4e89}{2P_n}+\textcolor{#087066}{P_{start}}+\textcolor{#733b94}{P_{other}}`,
    r`P_G=\textcolor{#1d4e89}{2\cdot100}+\textcolor{#087066}{300}+\textcolor{#733b94}{52.5}=552.5\ \mathrm{kW}`,
    r`\begin{gathered}P_{G,\mathrm{full}}=2\cdot100+300+30+30\\=560\ \mathrm{kW}\end{gathered}`,
  ];
  function explainFactory(indices, source, ...steps) {
    add(indices.map(i => [4, factoryRows[i]]), card(source, steps.join('')));
  }
  explainFactory([0, 1], 'שאלון 97162 · עמ׳ 5 · שאלה 4, טבלת העומסים',
    step('קוראים את ההספק החשמלי',
      'הספק ליחידה כפול מספר הצרכנים n הוא הספק הקבוצה המותקן. המקדם k קובע איזה חלק ממנו מביאים בחשבון בביקוש המשותף. כל ההספקים בטבלה כבר חשמליים.',
      r`P_{installed}=n\cdot P_{unit}`, factoryRows[0]),
    step('כופלים במקדם של כל שורה',
      'למנועים ולציוד הנוסף מקדם התלכדות 0.75. התאורה פועלת במלואה. מחברים את הביקושים בקילוואט.',
      r`P_M=4\cdot100\cdot0.75=300\ \mathrm{kW}`,
      r`P_L=1\cdot30\cdot1=30\ \mathrm{kW}`,
      r`P_E=1\cdot30\cdot0.75=22.5\ \mathrm{kW}`, factoryRows[1]));

  explainFactory([2, 3, 4, 5, 6], book + '6 · נוסחאות כלליות, שורת ההספקים',
    step('משווים את הגדלים של אותו הספק',
      'בשני האגפים רואים אותה זווית. למנועים ולציוד הנוסף יש פיגור ולכן סינוס הזווית שונה מאפס. נשווה את המקדמים שלפני הזווית.',
      factoryRows[2]),
    step('מבודדים את Q',
      'כופלים את שני השברים בסינוס. היחס בין הסינוס לקוסינוס הוא הטנגנס. את הזווית מוצאים ממקדם ההספק בעזרת קוסינוס הפוך במצב מעלות.',
      factoryRows[3]),
    step('מציבים לכל קבוצה',
      'לתאורה זווית אפס. מציבים אותה ישירות בטנגנס כדי להימנע מחלוקה בסינוס אפס. את שני ההספקים התגובתיים בפיגור מחברים בסימן חיובי.',
      factoryRows[4], r`Q_L=30\cdot\tan 0^\circ=0`, factoryRows[5], factoryRows[6]));

  explainFactory([7, 8, 9], book + '6 · שורת ההספקים והמרה בין הצגה קוטבית למלבנית',
    step('מזהים שני רכיבים של אותו הספק',
      'כפל הגודל בקוסינוס נותן את הרכיב הממשי P. כפל בסינוס נותן את הרכיב המדומה Q. במחשבון האות i מייצגת את j.',
      factoryRows[2], r`P=|S|\cos\varphi,\qquad Q=|S|\sin\varphi`, factoryRows[7]),
    step('מוצאים את אורך היתר ואת הזווית',
      'הצירים מאונכים. אורך היתר לפי פיתגורס הוא ההספק המדומה. שני הרכיבים חיוביים ולכן טנגנס הפוך של Q חלקי P נותן את הזווית ברביע הראשון.' + powerTriangle,
      factoryRows[8], factoryRows[9]));

  explainFactory([10, 11], book + '20 · סעיף 7, זרם מרבי ברשת תלת־מופעית',
    step('בוחרים את השבר לפי ההספק הנתון',
      'הביקוש המרבי של המפעל קובע את זרם העבודה. ברשת מאוזנת משתמשים במתח הקווי. בשבר הימני מציבים את גודל ההספק המדומה שכבר כולל את ההשפעה של מקדם ההספק.',
      factoryRows[10]),
    step('ממירים קילו־וולט־אמפר לוולט־אמפר',
      'כופלים באלף כי המתח נתון בוולט. שומרים את הערך המלא עד לקבלת הזרם באמפר.',
      r`425.1846\ \mathrm{kVA}=425184.6\ \mathrm{VA}`, factoryRows[11]));

  explainFactory([12, 13], cableRules + ' · תקנה 6(א), עמ׳ 372–373. רשימת המפסקים בסעיף א׳',
    step('קוראים את תנאי ההגנה',
      'זרם העבודה צריך להיות לכל היותר זרם המפסק או הכוונון. הכבל צריך לשאת את הזרם שנבחר לאחר תיקון לתנאי ההתקנה. בודקים גם את זרם הבדיקה של המפסק.',
      factoryRows[12]),
    step('בודקים שני דירוגים סמוכים',
      '500 אמפר נמוך מזרם העבודה. 630 הוא הדירוג הראשון ברשימה שמספיק. נבחר אותו גם ככוונון לצורך בדיקת הכבלים בסעיף ב׳.',
      factoryRows[13]));

  explainFactory([14, 15, 16], cableRules + ' · תקנה 6(א) ו־6(ג), עמ׳ 372–374. תקנה 8(א), עמ׳ 374–375',
    step('קוראים בעמודת אלומיניום תלת־מופעי',
      'לפי שיטה ל״א בעמ׳ 400 הכבלים טמונים ישירות באדמה. בידוד XLPE מתאים ל־90 מעלות. בשורה האחרונה בטבלה 90.6 בעמ׳ 394 מקבלים 286 אמפר לכבל יחיד בחתך 300 ממ״ר.'),
    step('מתקנים את כושר ההעמסה',
      'בטבלה 2 בעמ׳ 381, שורת קרקע של 40 מעלות ועמודת בידוד של 90 מעלות נותנות 0.91. בטבלה 3 באותו עמוד, בעמודת ההתנגדות התרמית 2.5, המקדם הוא 1. בטבלה 5 בעמ׳ 382 קוראים בעמודת הצמודים את השורה לפי כמות הכבלים.',
      factoryRows[14]),
    step('משווים לכוונון המפסק',
      'מניחים כבלים זהים וחלוקת זרם שווה ביניהם. לארבעה כבלים מקדם הקיבוץ הוא 0.60. ההעמסה המותרת גבוהה מזרם העבודה, אך נמוכה מכוונון המפסק.',
      factoryRows[15], factoryRows[16]));

  explainFactory([17, 18], cableRules + ' · תקנה 6(א), עמ׳ 372. טבלה 5 בעמ׳ 382 וטבלה 90.6 בעמ׳ 394',
    step('עוברים לחמישה כבלים',
      'חוזרים לטבלה 5. בשורת חמישה כבלים ובעמודת הצמודים מקדם הקיבוץ הוא 0.55. לפי תקנה 6 מספיקה העמסה מתוקנת ששווה לכוונון המפסק או גדולה ממנו.',
      factoryRows[12], factoryRows[14]),
    step('מחלקים במכפלה חיובית',
      'מחלקים את כוונון המפסק במספר הכבלים ובמקדמים. מקבלים סף להשוואה עם זרם של כבל יחיד בטבלה, לפני התיקון.',
      factoryRows[17], factoryRows[18]),
    step('עולים לטור המתאים בטבלה',
      'בטור אלומיניום תלת־מופעי מחפשים את הזרם הראשון שמגיע לסף. 219 אמפר בשורת 185 ממ״ר נמוך מדי. בשורת 240 ממ״ר קוראים 253 אמפר.',
      r`219<251.748252\le253\ \mathrm A`));

  explainFactory([19, 20, 21], cableRules + ' · תקנות 6(א), 8(א), עמ׳ 372–375. טבלאות 2, 3, 5 ו־90.6, עמ׳ 381–382 ו־394',
    step('בודקים אם כבל נוסף יאפשר חתך קטן יותר',
      'בחתך 185 ממ״ר מקבלים 219 אמפר לפני תיקון. המקדם לשישה כבלים צמודים הוא 0.50. גם שישה כבלים בחתך הזה נותנים פחות מ־630 אמפר. זה המספר הגדול ביותר בטבלה 5.',
      factoryRows[14], r`5\cdot219\cdot0.91\cdot1\cdot0.55\approx548.05\ \mathrm A`, r`6\cdot219\cdot0.91\cdot1\cdot0.50=597.87\ \mathrm A`),
    step('בודקים חמישה כבלים בחתך הנבחר',
      'לכל מוליך מופע בחתך 240 ממ״ר מותר זרם טבלאי של 253 אמפר. בהנחת הגנה משותפת נדרשים חומר, חתך ואורך שווים, אביזרי חיבור ואופן התקנה זהים. ההעמסה תיקבע לפי הבידוד שעומד בטמפרטורה הנמוכה ביותר.',
      factoryRows[19], factoryRows[20], factoryRows[21]));

  explainFactory([22, 23], cableRules + ' · תקנה 6(א)(2), עמ׳ 372–373, טבלת זרמי הבדיקה',
    step('קוראים את השורה לפי סוג המפסק',
      'נניח מפסק אוטומטי ניתן לכוונון. בשורה האחרונה בעמ׳ 373 זרם הבדיקה שלו הוא פי 1.3 מהכוונון. למפסק מדגם אחר בודקים את הנתון המתאים לו.',
      factoryRows[22], r`I_2=1.3\cdot I_n`),
    step('מחשבים את הגבול',
      'באגף ימין כופלים את כושר ההעמסה המתוקן של חמשת הכבלים ב־1.45. זרם הבדיקה של המפסק נמוך מהגבול.',
      factoryRows[23]));

  explainFactory([24, 25, 26, 27], book + '6 · התנגדות סגולית לאלומיניום. עמ׳ 7 · מפל מתח בוולטים, תלת־פאזית, הספקי קטעים',
    step('מחברים חתכים של אותו מופע',
      'בכל כבל יש גיד אחד לכל מופע. לחישוב מפל המתח מחברים חמישה שטחי חתך. ההתנגדות הסגולית של האלומיניום היא אחד חלקי 34 ביחידות שבנוסחאון.',
      factoryRows[24]),
    step('מציבים בשורה התחתונה של הטבלה העליונה',
      'מציבים את שני המפלים של אותו קטע. כאן n מציין את מספר הקטעים. יש רק קטע אחד, מהחיבור ועד המפעל, ולכן בכל סכום יש רק מכפלה אחת.',
      factoryRows[25], r`P=352.5\cdot1000=352500\ \mathrm W`, r`Q\approx237.75134\cdot1000\ \mathrm{var}`),
    step('מיישמים את ההוראה להזניח את ההיגב',
      'ההספק התגובתי של המפעל נשאר במכפלה. היגב הקו הוא זה שמאפס את המפל ההיגבי בקירוב המבוקש. כעת משתמשים בהספק הפעיל בוואט ובמרחק 200 מטר למפל הפעיל.',
      factoryRows[26], factoryRows[27]));

  explainFactory([28], book + '6 · סעיף 2.1, מפל מתח באחוזים, ומגבלת סעיף ב׳ בשאלה',
    step('ממירים את המפל לאחוזים',
      'מחלקים את התוצאה השמורה במתח הקווי הנקוב וכופלים במאה.',
      factoryRows[28]),
    step('בודקים גם בוולטים',
      'כופלים את הגבול באחוזים במתח הקווי ומחלקים במאה. המפל שחישבנו קטן מהמותר בשאלה.',
      r`\Delta U_{max}=\frac{2}{100}\cdot400=8\ \mathrm V`, r`4.31985\ \mathrm V<8\ \mathrm V`));

  explainFactory([29, 30, 31, 32], book + '16 · סעיף 5, הספק הקבל. עמ׳ 6 · הספקים',
    step('מציבים את הזווית הקיימת לפני הזווית הרצויה',
      'הקבלים מפחיתים את ההספק התגובתי שהרשת מספקת. ההספק הפעיל קבוע. מחשבים את ההפרש בין שני הטנגנסים.',
      factoryRows[29]),
    step('מוצאים את שתי הזוויות במעלות',
      'הזווית הראשונה היא זו של ההספק המרוכב בסעיף א׳. השנייה מתקבלת מהקוסינוס המבוקש בסעיף ג׳.',
      factoryRows[2], factoryRows[9], factoryRows[30]),
    step('מחשבים בהספקים לפני עיגול',
      'מכפלת ההספק הפעיל בטנגנס הראשון נותנת את ההספק התגובתי הקיים. המכפלה השנייה היא ההספק התגובתי שנשאר לרשת בנקודת היעד.',
      factoryRows[31], factoryRows[32]),
    step('בודקים את דוגמת הבחירה',
      'הסף נמצא מעל 98.43 קילו־ואר. עבור 100 קילו־ואר ב־400 וולט מחסרים את תרומת הקבלים מהרכיב התגובתי ומוצאים מחדש את הזווית. הקוסינוס החדש גבוה מ־0.93.',
      r`Q'\approx237.75134-100=137.75134\ \mathrm{kvar}`,
      r`\varphi'\approx\tan^{-1}(137.75134/352.5)`, r`\varphi'\approx21.34476^\circ`,
      r`\cos\varphi'\approx0.9314`));

  explainFactory([33, 34, 35], book + '20 · סעיף 7, הזרם ברשת תלת־מופעית. שאלון 97162, עמ׳ 5, שאלה 4ד׳',
    step('מחשבים עבור מנוע אחד',
      'ההספק הפעיל ומקדם ההספק נתונים ולכן משתמשים בשבר הראשון בהספק של מנוע בודד. מקדם ההתלכדות חל על הביקוש המשותף, כך שבחישוב למנוע יחיד מציבים את ההספק הנקוב המלא.',
      factoryRows[33], r`100\ \mathrm{kW}=100000\ \mathrm W`, factoryRows[34]),
    step('מכפילים בנתון מהשאלה',
      'זרם ההתנעה גדול פי שלושה מהזרם הנקוב. כופלים את התוצאה השמורה לפני העיגול.',
      factoryRows[35]));

  explainFactory([36, 37], book + '20 · סעיף 7, השבר עם ההספק המדומה',
    step('מבודדים את ההספק המדומה',
      'מציבים את זרם ההתנעה ואת ההספק המדומה בזמן ההתנעה. כדי לבודד את ההספק כופלים את שני אגפי המשוואה בשורש שלוש ובמתח הקווי.',
      factoryRows[36]),
    step('משתמשים בזרם המלא וממירים יחידות',
      'בהנחה שהמתח נשאר 400 וולט בזמן ההתנעה מקבלים וולט־אמפר. מחלקים באלף לקבלת קילו־וולט־אמפר. כעת יש לברר מהו מקדם ההספק בזמן ההתנעה.',
      factoryRows[37]));

  explainFactory([38, 39, 40], book + '6 · הספקים. שאלה 4 · מקדם ההספק בזמן ההתנעה לא נמסר',
    step('משתמשים בגודל ההספק',
      'בשבר עם ההספק הפעיל רואים שהגודל שווה להספק הפעיל חלקי מקדם ההספק. כופלים את שני האגפים בקוסינוס. בשורה הבאה S מציין גודל.',
      factoryRows[38], factoryRows[39]),
    step('מפרידים בין נתון להנחה',
      'מקדם ההספק 0.8 נתון במצב עבודה. זו תשובה מותנית בהנחה שהמקדם נשאר זהה בהתנעה. אם יימסר ערך אחר מציבים אותו במקום 0.8.',
      factoryRows[40]));

  explainFactory([41, 42, 43, 44], 'שאלון 97162 · עמ׳ 5 · טבלת הצרכנים וסעיף ד׳, התנעה בזה אחר זה',
    step('מזהים מה פועל בהתנעה השלישית',
      'שני מנועים כבר עובדים, השלישי מתניע. נשתמש בביקוש התאורה והציוד הנוסף מהטבלה ונחבר הספקים פעילים.',
      factoryRows[41], factoryRows[42]),
    step('משאירים את מקדם ההספק בהתנעה גלוי',
      'בהנחת מתח קבוע מציבים את ההספק המדומה של המנוע המתניע. גודל ההספק הפעיל שלו תלוי במקדם ההספק בהתנעה.',
      factoryRows[38], factoryRows[39],
      r`P_G=2\cdot100+375PF_{\mathrm{start}}+52.5`, r`P_G=252.5+375PF_{\mathrm{start}}\ \mathrm{kW}`),
    step('מחשבים את שתי החלופות',
      'נניח מקדם הספק 0.8 גם בהתנעה. בהנחת התלכדות לציוד הנוסף מוסיפים 22.5 קילוואט מלבד התאורה. בחלופה של מלוא הציוד מוסיפים 30 קילוואט מלבד התאורה.',
      factoryRows[40], factoryRows[43], factoryRows[44]));

  transformerProofs({...helpers, add, cableRules}, '97162');

  // Q6: the recording also evaluates the same reactance in percent.
  const percentRows = [
    r`\begin{gathered}R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}\\R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\\frac{\Delta P_{cu}}{S_n}=\frac{U_{a\%}}{100}\\U_{a\%}=100\cdot\frac{\Delta P_{cu}}{S_n}\end{gathered}`,
    r`\begin{gathered}Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\U_{r\%}=\sqrt{U_{k\%}^2-U_{a\%}^2}\end{gathered}`,
    r`\begin{gathered}I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}\\I_n=\frac{S_n}{\sqrt3\cdot U_n}\\3I_n^2=\frac{S_n^2}{U_n^2}\end{gathered}`,
    r`\begin{gathered}\Delta Q_L=3\times I^2\times x_0\times L\\\Delta Q_n=3I_n^2 X_{TR}\\=\frac{S_n^2}{U_n^2}\cdot\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\\=\frac{U_{r\%}\cdot S_n}{100}\end{gathered}`,
    r`\begin{gathered}I=\beta I_n\\\Delta Q=3(\beta I_n)^2 X_{TR}\\=\beta^2\cdot3I_n^2 X_{TR}\\=\beta^2\Delta Q_n\end{gathered}`,
    r`\begin{gathered}U_{a1\%}=100\cdot\frac{15.4}{1600}=0.9625\\U_{r1\%}=\sqrt{5.4^2-0.9625^2}\\\approx5.313529\end{gathered}`,
    r`\begin{gathered}\Delta Q_{n1}\approx\frac{5.313529\cdot1600}{100}\\\approx85.01647\ \mathrm{kvar}\\\Delta Q_1\approx0.483324^2\cdot85.01647\\\approx19.85999\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}U_{a2\%}=100\cdot\frac{10.2}{800}=1.275\\U_{r2\%}=\sqrt{7.4^2-1.275^2}\\\approx7.289333\end{gathered}`,
    r`\begin{gathered}\Delta Q_{n2}\approx\frac{7.289333\cdot800}{100}\\\approx58.31466\ \mathrm{kvar}\\\Delta Q_2\approx0.6^2\cdot58.31466\\\approx20.99328\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}3I_n^2 Z_{TR}=\frac{S_n^2}{U_n^2}\cdot\frac{U_{k\%}U_n^2}{100\cdot S_n}\\=\frac{U_{k\%}S_n}{100}\\\Delta Q_n=\sqrt{(3I_n^2 Z_{TR})^2-\Delta P_{cu}^2}\end{gathered}`,
    r`\begin{gathered}\frac{5.4\cdot1600}{100}=86.4\ \mathrm{kVA}\\\Delta Q_{n1}=\sqrt{86.4^2-15.4^2}\\\approx85.01647\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}\frac{7.4\cdot800}{100}=59.2\ \mathrm{kVA}\\\Delta Q_{n2}=\sqrt{59.2^2-10.2^2}\\\approx58.31466\ \mathrm{kvar}\end{gathered}`
  ];
  function derived(indices, pages, ...steps) {
    add(indices.map(i => [6, percentRows[i]]), card(book + pages + ' · שאלון 97162, עמ׳ 7, נתוני השנאים', steps.join('')));
  }
  derived([0,1], '12',
    step('מתאימים את אותיות האחוזים לשורות בנוסחאון',
      'בעמ׳ 12 מקדם ההתנגדות מסומן באות a ומקדם ההיגב באות r. משווים את שתי השורות של ההתנגדות. מחלקים בריבוע המתח וכופלים בהספק הנקוב.',
      percentRows[0]),
    step('מחלקים את שלושת צדי המשולש באותו גורם',
      'בכל אחת מהצלעות מופיע ריבוע המתח חלקי מאה פעמים ההספק הנקוב. מחלקים בו את משוואת ההיגב. אחוז מתח הקצר הנתון הוא היתר.',
      percentRows[1]));
  derived([2,3,4], '20, 23, 12 ו־24',
    step('מציבים זרם נקוב',
      'בשורת הזרם מעמ׳ 20 מציבים את ההספק הנקוב במתח נקוב. מעלים בריבוע וכופלים בשלוש. הזרם וההיגב מיוחסים לאותו צד של השנאי.',percentRows[2]),
    step('משתמשים בהיגב למופע',
      'בשורת ההספק התגובתי בקו מעמ׳ 23 מחליפים את מכפלת ההיגב ליחידת אורך באורך הקו בהיגב השנאי מעמ׳ 12. ריבוע המתח מצטמצם.',
      percentRows[1],percentRows[3]),
    step('מחליפים את הזרם בעומס חלקי',
      'במתח קבוע יחס הזרמים שווה ליחס ההספקים המדומים. כפל הזרם בבטא משנה את ריבוע הזרם פי בטא בריבוע. בעמ׳ 24 מופיעה הנוסחה להפסד הפעיל. כאן פיתחנו את התלות של הרכיב התגובתי מההיגב.',percentRows[4]));
  for(const i of [5,7]) {
    derived([i,i+1], '12, 20 ו־23',
      step('מפרידים בין רכיבי אחוז מתח הקצר',
        'מציבים את הפסד הנחושת בקילוואט ואת ההספק הנקוב בקילו־וולט־אמפר. אחרי חישוב הרכיב הפעיל, מחסרים את ריבועו מריבוע אחוז מתח הקצר ומוציאים שורש.',
        percentRows[0],percentRows[1],percentRows[i]),
      step('מציבים את ההעמסה של שנאי ' + (i===5?'1':'2'),
        'כופלים את אחוז ההיגב בהספק הנקוב ומחלקים במאה. רק אז מכפילים בריבוע מקדם ההעמסה המתאים.',
        percentRows[2],percentRows[3],percentRows[4],percentRows[i+1]));
  }
  derived([9,10,11], '12, 20 ו־23',
    step('מתחילים מעכבה טורית וזרם נקוב',
      'משתמשים בגודל העכבה מעמ׳ 12 ובזרם מעמ׳ 20. מכפילים את ההתנגדות, ההיגב וגודל העכבה באותו גורם. תוצאת הכפל של גודל העכבה היא היתר במשולש ההספקים של הענף הטורי.',
      percentRows[1],percentRows[2],percentRows[3],percentRows[9]),
    step('מבודדים את הצלע התגובתית',
      'הצלע הפעילה היא הפסד הנחושת בעומס נקוב. מחסרים את הריבוע שלה מריבוע היתר ומוציאים שורש. בודקים כל שנאי בנפרד לפני הכפל בריבוע ההעמסה.',percentRows[10],percentRows[11]));

  addSpringA25ReformNetworks({...helpers, add});
  addSpringA25ReformLightingEconomics({...helpers, add});
  addSpringA25ReformFaults({...helpers, add});
  return papers;
}
