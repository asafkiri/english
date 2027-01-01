import { addPoleFeed } from './formula-spring-a-2025-pole-feed.mjs?v=rcourt8';

// Formula origins for Spring 2025 A reform, questionnaire 97162, Q1/Q8/Q9.
export function addSpringA25ReformLightingEconomics({add, book, card, step}) {
  const r = String.raw;
  const cableRules = 'ספר חוק ותקנות החשמל · תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך';
  // Q1 · 97162, copper feeder, C20 and two readings of the production cost.
  const home = {
    overload: r`\begin{gathered}I_b\le I_n\le I'_z\\I_2\le 1.45\times I'_z\\I'_z=I_z\times c\end{gathered}`,
    factor: r`c=\textcolor{#087066}{0.96}\cdot\textcolor{#733b94}{1}=0.96`,
    threshold: r`\begin{gathered}I_n\le I'_z=I_z\cdot c\\I_z\ge\frac{I_n}{c}\\I_{z,\min}=\frac{I_n}{c}\end{gathered}`,
    minimum: r`I_{z,\min}=\frac{\textcolor{#1d4e89}{63}}{\textcolor{#087066}{0.96}\cdot\textcolor{#733b94}{1}}=65.625\ \mathrm A`,
    small: r`I'_z(10)=57\cdot0.96\cdot1=54.72\ \mathrm A`,
    chosen: r`I'_z(16)=\textcolor{#1d4e89}{73}\cdot\textcolor{#087066}{0.96}\cdot\textcolor{#733b94}{1}=70.08\ \mathrm A`,
    rating: r`I_b\le63\ \mathrm A\le70.08\ \mathrm A`,
    testCurrent: r`\begin{gathered}I_2=1.45\times I_n\\I_2=1.45\times63=91.35\ \mathrm A\end{gathered}`,
    check: r`\begin{gathered}1.45\times I'_z=1.45\times70.08\\=101.616\ \mathrm A\\91.35\ \mathrm A\le101.616\ \mathrm A\end{gathered}`,
    trip: r`I_a=10\cdot I_n=10\cdot\textcolor{#1d4e89}{20}=200\ \mathrm A`,
    fault: r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,
    separate: r`\begin{gathered}Z_s=|Z_L+Z_E|\\\frac{U_{ph}}{Z_s}\ge I_a\\U_{ph}\ge I_a\cdot Z_s\\Z_s\le\frac{U_{ph}}{I_a}\end{gathered}`,
    limit: r`Z_{s,\max}=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{200}}=1.15\ \Omega`,
    verify: r`I_k=\frac{230}{1.15}=200\ \mathrm A`,
    minimumCurrent: r`I_{kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`,
    reduced: r`\begin{gathered}U_{\min}=0.9\cdot230=207\ \mathrm V\\Z_{s,\max}=\frac{U_{\min}}{I_a}\\Z_{s,\max}=\frac{207}{200}=1.035\ \Omega\end{gathered}`,
    demand: r`W_{ya}=\sum P_i\cdot t_i`,
    annual: r`W_{ya}=12\cdot\textcolor{#1d4e89}{1060}=12720\ \mathrm{kWh}`,
    savings: r`C_W=\Delta W\cdot M`,
    zero: r`\begin{gathered}M=0.60-0.60=0\ \mathrm{NIS/kWh}\\C_W=12720\cdot0=0\ \mathrm{NIS/year}\end{gathered}`,
    recovery: r`\begin{gathered}C_{Wn}=\Delta W\cdot M\cdot n\\B=b\cdot Q_C\\C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)\\C_{Wn}=C_{Qn}\end{gathered}`,
    cost: r`\begin{gathered}B=50\cdot1000=50000\ \mathrm{NIS}\\C_a=B\cdot\frac{K\%}{100}\\C_a=50000\cdot\frac{5}{100}=2500\ \mathrm{NIS/year}\end{gathered}`,
    loss: r`\begin{gathered}C_{net}=C_W-C_a\\C_{net}=0-2500=-2500\ \mathrm{NIS/year}\end{gathered}`,
    gross: r`\begin{gathered}\Delta W=W=W_{ya}=12720\ \mathrm{kWh}\\C_W=\textcolor{#1d4e89}{12720}\cdot\textcolor{#087066}{0.60}\\C_W=7632\ \mathrm{NIS/year}\end{gathered}`,
    net: r`\begin{gathered}C_{net}=C_W-C_a\\C_{net}=7632-2500=5132\ \mathrm{NIS/year}\end{gathered}`,
    years: r`\begin{gathered}C_W\cdot n=B\cdot\left(1+\frac{K\%}{100}\cdot n\right)\\C_W\cdot n=B+C_a\cdot n\\(C_W-C_a)\cdot n=B\\n=\frac{B}{C_W-C_a}=\frac{B}{C_{net}}\end{gathered}`,
    period: r`\begin{gathered}n=\frac{50000}{7632-2500}\\n=\frac{\textcolor{#1d4e89}{50000}}{\textcolor{#087066}{5132}}\\n\approx9.7428\ \mathrm{years}\approx9.74\ \mathrm{years}\end{gathered}`
  };
  const explain = (lines, source, ...steps) =>
    add(lines.map(tex => [1, tex]), card(source, steps.join('')));
  const requirements = step('מבחינים בין שלושה זרמים',
    'זרם העבודה של הבית בכל מופע מוגבל בתרגיל ל־63 אמפר. המבטח מגן על המזין, ולכן הזרם הנקוב שלו צריך להיות בין זרם העבודה לזרם המותר בכבל בתנאי ההתקנה.', home.overload);
  const soil = step('בודקים מה משפיע על הכבל בצינור',
    'לפי שיטה ל׳ והערה 4 בעמ׳ 400 אין משתמשים במקדמי טבלה 3 להטמנה ישירה. הכפל באחד מציין שאין תיקון נוסף. בטבלה 2 מצליבים את שורת הקרקע ב־35 מעלות עם עמודת הבידוד ל־90 מעלות.', home.factor);
  explain([home.overload, home.factor, home.threshold, home.minimum],
    cableRules + ' · תקנה 6(א), 6(ג)(4) עמ׳ 372–374 · טבלאות 2–3 עמ׳ 381 · שיטה ל׳ עמ׳ 400', requirements, soil,
    step('מוצאים איזה זרם לחפש בטבלת ההעמסה',
      'מציבים את הזרם המתוקן בתנאי הראשון. מחלקים במקדם חיובי ולכן סימן האי־שוויון נשמר. המעבר לכתיבה עם זרם הטבלה בצד שמאל הופך רק את סדר הקריאה.', home.threshold, home.minimum));
  explain([home.small, home.chosen, home.rating],
    cableRules + ' · תקנה 6(א) עמ׳ 372–373 · טבלה 2 עמ׳ 381 · טבלה 90.6 עמ׳ 394 · שיטה ל׳ עמ׳ 400', requirements, soil,
    step('חוזרים מהטבלה לתנאי ההתקנה',
      'בטבלה 90.6 בוחרים נחושת ומעגל תלת־מופעי. ל־10 ממ״ר קוראים 57 אמפר ול־16 ממ״ר קוראים 73 אמפר. כופלים כל אחד מהם במקדם. רק השורה השנייה נותנת לפחות 63 אמפר.', home.small, home.chosen, home.rating));
  explain([home.testCurrent, home.check], cableRules + ' · תקנה 6(א)(2) עמ׳ 372 ושורת מא״ז בעמ׳ 373', requirements,
    step('איזה ערך מציבים בכל אגף?',
      'בהנחה שהמבטח הוא מא״ז, זרם הבדיקה הגבוה הוא פי 1.45 מהזרם הנקוב של המא״ז. בערך המותר בצד השני משתמשים בכושר ההעמסה המתוקן של הכבל.', home.testCurrent, home.check));

  const tripRule = step('מתי מובטחת הפעלה מגנטית?',
    'באופיין C תחום ההפעלה המגנטית הוא פי 5 עד פי 10 מהזרם הנקוב. לניתוק מיידי משתמשים בגבול העליון. זה זרם הסף לחישוב, ואילו הזרם הצפוי בפועל תלוי בעכבת הלולאה.', home.trip);
  explain([home.trip], 'תקנות התקנת לוחות במתח עד 1,000 וולט · תקנה 8(ג)(2) עמ׳ 204 · קטלוג Eaton 2025 עמ׳ 10',
    step('מזהים את המבטח הקובע בלוח מסוג II',
      'בטבלה א׳ המבטח הגדול ביותר במעגלי היציאה הוא המא״ז של עמדת הטעינה. הזרם הנקוב שלו הוא 20 אמפר. הדירוג של 63 אמפר שייך למפסק הכניסה.'), tripRule);
  const loop = step('עוקבים אחרי מסלול התקלה',
    'הנוסחה בעמ׳ 11 מתייחסת לקצר ממופע לאדמה. באיפוס מסלול החזרה השקול כולל את מוליך ההגנה ואת מוליך PEN. גודל עכבת הלולאה כולה מסומן באות Z עם אינדקס s.', home.fault);
  const isolate = step('מבודדים את עכבת הלולאה',
    'דורשים שזרם התקלה יהיה לפחות זרם ההפעלה. כופלים בעכבה ומחלקים בזרם ההפעלה. שני הגדלים חיוביים. העכבה הגדולה ביותר שמקיימת את התנאי מתקבלת בשוויון.', home.separate);
  explain([home.fault, home.separate, home.limit, home.verify],
    book + '11 · קצר חד־מופעי לאדמה · תקנות הארקות ואמצעי הגנה בפני חישמול, תקנה 42 עמ׳ 137–138 · Eaton 2025 עמ׳ 10',
    loop, tripRule, isolate,
    step('מציבים ובודקים בכיוון ההפוך',
      'זה מתח מופע כלפי אדמה. חלוקת וולט באמפר נותנת אוהם. בהצבה חוזרת מתקבל בדיוק זרם ההפעלה של מא״ז C20.', home.limit, home.verify));
  explain([home.minimumCurrent, home.reduced], book + '11 · זרם קצר מינימלי וקצר חד־מופעי לאדמה',
    step('מזהים את ההבדל בין שני מסלולי החזרה',
      'בשורת הזרם המינימלי שבנוסחאון החזרה דרך האפס. לצורך הרחבה בלבד בודקים את השפעת מקדם המתח 0.9 על התקלה לגוף המוארק.', home.minimumCurrent),
    loop, isolate,
    step('מה היה משתנה במתח מופחת?',
      'הזרם הדרוש נשאר 200 אמפר. במתח נמוך יותר העכבה שמאפשרת את אותו הזרם קטנה יותר. השאלה אינה מחייבת הנחה נוספת זו.', home.reduced));

  const yearly = step('מחברים צריכת אנרגיה',
    'כל מכפלה של הספק בקילוואט בזמן בשעות נותנת אנרגיה בקוט״ש. בטבלה ב׳ נתונה כבר אנרגיה חודשית ולכן סוכמים אותה ישירות עבור 12 חודשים.', home.demand, home.annual);
  const saving = step('מה נותן קוט״ש אחד?',
    'בנוסחאון מחשבים כמה כסף נחסך מהקטנת הפסדי אנרגיה. בתרגיל הזה מציבים את האנרגיה החוסכת רכישה מהרשת או מזכה בשווי זהה, ואת השווי לקוט״ש אחרי הוצאות ייצור ישירות.', home.savings);
  const investment = step('קוראים את מאזן ההחזר המקורי',
    'בעמ׳ 17 ההשקעה היא מחיר יחידה כפול הספק סוללת קבלים. החיסכון המצטבר מושווה לעלות המצטברת אחרי ריבית ופחת. כאן מחיר המערכת הסולארית נתון במישרין ולכן מחליפים את מכפלת המחיר וההספק ב־B.', home.recovery);
  const expense = step('מחשבים את הריבית והפחת יחד',
    'ממירים אלפי שקלים לשקלים. המקדם השנתי באחוזים חל על ההשקעה המקורית. מכפילים בחמש ומחלקים במאה.', home.cost);
  const gross = step('מה מניחים לצורך האומדן?',
    'רק אם המערכת מכסה את כל הצריכה או מזכה בשווי זהה וכל קוט״ש חוסך 60 אגורות ללא עלות ייצור נוספת, מתקבל החיסכון השנתי הזה.', home.gross);
  explain([home.demand, home.annual], book + '20 · סעיף 7 · אנרגיה אקטיבית שנתית', yearly,
    step('מפרידים בין הביקוש לייצור',
      'החישוב נותן את צריכת הבית בתנאי שחודש ממוצע מייצג את השנה. הספק המערכת ומקדם ההתלכדות לבדם אינם קובעים את מספר הקוט״ש שהיא תייצר.'));
  explain([home.savings, home.zero], book + '16 · סעיף 5 · התאמה לשתי עמודות המחיר בטבלה ב׳', saving,
    step('בודקים את המשמעות של מחיר ייצור נוסף',
      'כאשר המחיר שנחסך על קנייה מהרשת שווה לעלות הנוספת של הייצור, לא נשאר חיסכון אפילו לפני חיוב הריבית והפחת.', home.zero));
  explain([home.recovery, home.cost], book + '17 · סעיף 5 · עלות ראשונית, ריבית ופחת', investment, expense);
  explain([home.loss], book + '16–17 · תרחיש חיוב נוסף על הייצור', saving, investment, expense,
    step('בודקים אם אפשר להחזיר את ההשקעה',
      'מהחיסכון האפסי מפחיתים את ההוצאה השנתית. הסכום שלילי, ולכן בתרחיש הזה אין החזר.', home.zero, home.loss));
  explain([home.gross, home.net], book + '16–17, 20 · אומדן בהנחת כיסוי מלא', yearly, saving, gross, investment, expense,
    step('כמה נשאר להחזר ההשקעה?',
      'מפחיתים את החיוב השנתי פעם אחת מהחיסכון השנתי. שני הסכומים נקובים בשקלים לשנה.', home.net));
  explain([home.years, home.period], book + '16–17 · תנאי החזר ההשקעה והתאמה למחיר נתון', saving, investment,
    step('מבודדים את מספר השנים',
      'פותחים סוגריים. מעבירים את ההוצאה השנתית כפול מספר השנים לאגף החיסכון. מוציאים את מספר השנים כגורם משותף ומחלקים בהפרש רק כשהוא חיובי.', home.years),
    step('מציבים את המחיר ואת החיסכון השנתי נטו',
      'בהנחת כיסוי מלא ללא הוצאת ייצור נוספת, מחיר המערכת מחולק בסכום שנותר בכל שנה. במחשבון מקיפים את כל ההפרש בסוגריים.', home.net, home.period));

  addPoleFeed({add, book, card, step, cableRules}, '97162');

  // Q9 daily-energy derivations are followed by the reform-specific 06:00–16:00 calculation.
  add([
    [9, r`|S|=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{\cos\varphi}}`],
    [9, r`|S|_{16-18}=\frac{\textcolor{#1d4e89}{230}}{\textcolor{#087066}{0.84}}\approx273.81\ \mathrm{kVA}`]
  ], card(book + '6 · משולש ההספקים והגדרת מקדם הספק; ארבע המדרגות באיור שאלה 9',
    step('מבודדים את גודל ההספק המדומה',
      'במודל הסינוסי מקדם ההספק הוא היחס בין ההספק הפעיל לגודל ההספק המדומה. כופלים בגודל S ומחלקים במקדם ההספק.',
      r`\cos\varphi=\frac{P}{|S|}`,
      r`|S|\cos\varphi=P`,
      r`|S|=\frac{P}{\cos\varphi}`) +
    step('בודקים כל מדרגה בפני עצמה',
      'ההספקים בגרף הם הספקי המתקן כולו, ולכן אין להכפיל בשלושה. מחלקים כל הספק פעיל במקדם ההספק שלו. קילוואט חלקי מקדם חסר יחידה נותן כאן קילו־וולט־אמפר.',
      r`|S|_{0-6}=\frac{135}{0.82}\approx164.634146\,\mathrm{kVA}`,
      r`|S|_{6-16}=\frac{230}{0.92}=250\,\mathrm{kVA}`,
      r`|S|_{16-18}=\frac{230}{0.84}\approx273.809524\,\mathrm{kVA}`,
      r`|S|_{18-24}=\frac{135}{0.86}\approx156.976744\,\mathrm{kVA}`) +
    step('בוחרים את הערך הגדול',
      'משך המדרגה אינו משנה את ערך השיא עצמו. בשעות 16–18 ההספק הפעיל נשאר 230 קילוואט, אבל מקדם ההספק נמוך מזה שבמדרגה הקודמת, ולכן ההספק המדומה גדל.')));

  add([
    [9, r`W_P=\sum \textcolor{#1d4e89}{P_i}\cdot\textcolor{#087066}{t_i}`],
    [9, r`\begin{aligned}W_P={}&amp;\textcolor{#1d4e89}{135}\cdot\textcolor{#087066}{6}+\textcolor{#1d4e89}{230}\cdot\textcolor{#087066}{10}\\&amp;+\textcolor{#1d4e89}{230}\cdot\textcolor{#087066}{2}+\textcolor{#1d4e89}{135}\cdot\textcolor{#087066}{6}\end{aligned}`],
    [9, r`W_P=4380\ \mathrm{kWh}`]
  ], card(book + '20 · אנרגיה פעילה כסכום הספק כפול זמן',
    step('מוצאים את רוחב כל מדרגה',
      'בקטע שבו ההספק קבוע, האנרגיה היא שטח המלבן מתחת לגרף. רוחב המלבן הוא הפרש שעות הסיום וההתחלה; ארבעת פרקי הזמן מסתכמים ביממה שלמה.',
      r`t_i=t_{\mathrm{end}}-t_{\mathrm{start}}`,
      r`t_i=6,\ 10,\ 2,\ 6\,\mathrm h`,
      r`6+10+2+6=24\,\mathrm h`) +
    step('כופלים ומחברים',
      'קילוואט כפול שעה נותן קוט״ש. הסימן סכום אומר לבצע את אותה פעולה לכל מדרגה ואז לחבר.',
      r`W_P=\sum_iP_it_i`,
      r`\begin{aligned}W_P={}&135\cdot6+230\cdot10\\&+230\cdot2+135\cdot6\end{aligned}`,
      r`W_P=810+2300+460+810`,
      r`W_P=4380\,\mathrm{kWh}`) +
    step('בודקים בדרך קצרה נוספת',
      'המתקן נמצא 12 שעות ברמת 135 קילוואט ו־12 שעות ברמת 230 קילוואט. לכן גם כפל סכום הרמות ב־12 נותן אותה אנרגיה.',
      r`W_P=12(135+230)=4380\,\mathrm{kWh}`)));

  add([[9, r`\varphi=\cos^{-1}(\textcolor{#087066}{\mathrm{PF}})`]],
    card(book + '6 ו־16 · הקשר בין מקדם ההספק לזווית במודל הסינוסי',
      step('קוראים מה מייצג המספר במדרגה',
        'המספר 0.82, לדוגמה, הוא קוסינוס הזווית ולא הזווית עצמה. כדי להגיע לזווית מפעילים את הפונקציה ההפוכה לקוסינוס.',
        r`\mathrm{PF}=\cos\varphi`,
        r`\varphi=\arccos(\mathrm{PF})`) +
      step('משתמשים בזווית של אותה מדרגה',
        'למדרגה הראשונה מציבים 0.82. אפשר להעביר את הזווית ישירות לטנגנס בלי לעגל אותה. במצב מעלות משתמשים ב־SHIFT ואז cos; אין לחשב אחד חלקי 0.82.',
        r`\varphi_1=\arccos(0.82)`,
        r`Q_1=135\tan(\arccos0.82)`)));

  add([
    [9, r`Q=\textcolor{#1d4e89}{P}\tan\varphi,\qquad W_Q=Q\cdot\textcolor{#733b94}{t}`],
    [9, r`W_{Q,1}=\textcolor{#1d4e89}{135}\tan(\cos^{-1}(\textcolor{#087066}{0.82}))\cdot\textcolor{#733b94}{6}`]
  ], card(book + '6 ו־16 · משולש ההספקים; עמ׳ 20 · אנרגיה תגובתית',
    step('מבודדים הספק תגובתי במשולש',
      'טנגנס הזווית הוא ההספק התגובתי חלקי ההספק הפעיל. כופלים ב־P ומקבלים Q. כאשר P בקילוואט, Q מתקבל בקילו־ואר.',
      r`\tan\varphi=\frac QP`,
      r`Q=P\tan\varphi`,
      r`Q_1=135\tan(\arccos0.82)`,
      r`Q_1\approx94.23057965\,\mathrm{kvar}`) +
    step('ממירים הספק לאנרגיה באותו פרק זמן',
      'ההספק התגובתי קבוע במשך שש השעות הראשונות. כופלים בשעות כדי לקבל קילו־ואר־שעה. כל המדרגות השראתיות, לכן סימני התרומות שלהן חיוביים.',
      r`W_{Q,1}=Q_1t_1`,
      r`W_{Q,1}=135\tan(\arccos0.82)\cdot6`,
      r`W_{Q,1}\approx565.3834779\,\mathrm{kvarh}`)));

  add([
    [9, r`\begin{aligned}W_Q&amp;\approx565.38+979.80\\&amp;\quad+297.13+480.63\end{aligned}`],
    [9, r`W_Q\approx2322.94\ \mathrm{kvarh}`]
  ],
    card(book + '20 · סכימת אנרגיה תגובתית; ארבעת פרקי הזמן באיור שאלה 9',
      step('מחשבים כל תרומה עם מקדם ההספק שלה',
        'חוזרים על החישוב לכל מדרגה. גם כששתי מדרגות בעלות אותו P, אין לאחד אותן אם מקדמי ההספק שלהן שונים.',
        r`W_{Q,i}=P_i\tan(\arccos\mathrm{PF}_i)t_i`,
        r`W_{Q,2}=230\tan(\arccos0.92)\cdot10`,
        r`W_{Q,2}\approx979.7958971\,\mathrm{kvarh}`,
        r`W_{Q,3}=230\tan(\arccos0.84)\cdot2`,
        r`W_{Q,3}\approx297.1306469\,\mathrm{kvarh}`,
        r`W_{Q,4}=135\tan(\arccos0.86)\cdot6`,
        r`W_{Q,4}\approx480.6257752\,\mathrm{kvarh}`) +
      step('מחברים לפני עיגול',
        'הסכום נעשה עם הערכים המלאים. המספרים הקצרים בטבלת הפתרון מיועדים לקריאה, ולכן סכימת ערכים שכבר עוגלו עלולה להזיז מעט את הספרות האחרונות.',
        r`W_Q=\sum_iW_{Q,i}`,
        r`W_Q\approx2322.9357971\,\mathrm{kvarh}`)));

  add([
    [9, r`\tan\varphi_{day}=\frac{\textcolor{#087066}{W_Q}}{\textcolor{#1d4e89}{W_P}}\approx\frac{\textcolor{#087066}{2322.94}}{\textcolor{#1d4e89}{4380}}`],
    [9, r`\mathrm{PF}_{day}=\cos\varphi_{day}\approx\cos(27.939^\circ)\approx0.8834`]
  ], card(book + '20 · מקדם הספק ממוצע לפי אנרגיות; פיתוח ממשולש ההספקים',
    step('עוברים להספקים הממוצעים באותה יממה',
      'מחלקים את האנרגיה הפעילה ואת התגובתית באותן 24 שעות. היחס בין ההספקים הממוצעים הוא טנגנס הזווית השקולה.',
      r`P_{\mathrm{av}}=\frac{W_P}{24},\qquad Q_{\mathrm{av}}=\frac{W_Q}{24}`,
      r`\tan\varphi_{\mathrm{day}}=\frac{Q_{\mathrm{av}}}{P_{\mathrm{av}}}`) +
    step('מצמצמים את פרק הזמן המשותף',
      'חלוקה באותן שעות במונה ובמכנה מצטמצמת. זו הסיבה שאפשר להשתמש ישירות באנרגיות. אין לקחת ממוצע חשבוני של ארבעת מקדמי ההספק.',
      r`\tan\varphi_{\mathrm{day}}=\frac{W_Q/24}{W_P/24}=\frac{W_Q}{W_P}`,
      r`\varphi_{\mathrm{day}}=\arctan\!\left(\frac{2322.9357971}{4380}\right)`,
      r`\varphi_{\mathrm{day}}\approx27.939272^\circ`) +
    step('חוזרים מזווית למקדם הספק',
      'לוקחים קוסינוס של הזווית. אפשר לבדוק גם באמצעות פיתגורס במשולש האנרגיות. התוצאה חסרת יחידה.',
      r`\mathrm{PF}_{\mathrm{day}}=\cos\varphi_{\mathrm{day}}`,
      r`\mathrm{PF}_{\mathrm{day}}=\frac{W_P}{\sqrt{W_P^2+W_Q^2}}`,
      r`\mathrm{PF}_{\mathrm{day}}\approx0.88344469`)));

  add([
    [9, r`W_{Q,2}=\textcolor{#1d4e89}{W_P}\tan(\cos^{-1}(\textcolor{#087066}{\mathrm{PF}_2}))`],
    [9, r`W_{Q,2}=\textcolor{#1d4e89}{4380}\tan(\cos^{-1}(\textcolor{#087066}{0.92}))`],
    [9, r`W_{Q,2}\approx1865.87\ \mathrm{kvarh}`]
  ], card(book + '16 ו־20 · שיפור מקדם הספק ושימוש במשולש האנרגיות ליממה',
    step('מגדירים את המצב שאחרי הקיזוז',
      'במודל הקבל האידאלי ההספק הפעיל של העומס אינו משתנה. הקבל מקטין את האנרגיה התגובתית שהרשת מספקת. המטרה בסעיף היא מקדם הספק יומי של 0.92.',
      r`W_{P,2}=W_{P,1}=4380\,\mathrm{kWh}`,
      r`\varphi_2=\arccos(0.92)`) +
    step('מבודדים את האנרגיה התגובתית המותרת',
      'מתחילים מהיחס בין האנרגיות וכופלים באנרגיה הפעילה. מתקבלת האנרגיה התגובתית שצריכה להישאר ברשת לאחר קיזוז.',
      r`\tan\varphi_2=\frac{W_{Q,2}}{W_P}`,
      r`W_{Q,2}=W_P\tan\varphi_2`,
      r`W_{Q,2}=4380\tan(\arccos0.92)`,
      r`W_{Q,2}\approx1865.8721867\,\mathrm{kvarh}`)));

  add([
    [9, r`Q_C=\frac{\textcolor{#1d4e89}{W_{Q,1}}-\textcolor{#087066}{W_{Q,2}}}{\textcolor{#733b94}{t_C}}`],
    [9, r`Q_C\approx\frac{\textcolor{#1d4e89}{2322.94}-\textcolor{#087066}{1865.87}}{\textcolor{#733b94}{24}}\approx19.04\ \mathrm{kvar}`]
  ], card(book + '16 ו־20 · קיזוז אנרגיה תגובתית והגדרת הספק; הנחת סוללה קבועה ל־24 שעות',
    step('מוצאים את האנרגיה שהקבל צריך לספק',
      'הקבל מספק את ההפרש בין האנרגיה התגובתית המקורית לזו שרוצים להשאיר ברשת. כאן הסימון 1 הוא לפני הקיזוז ו־2 אחריו.',
      r`W_{Q,C}=W_{Q,1}-W_{Q,2}`,
      r`W_{Q,C}\approx2322.9357971-1865.8721867`,
      r`W_{Q,C}\approx457.0636104\,\mathrm{kvarh}`) +
    step('מבודדים הספק מתוך אנרגיה',
      'לסוללה קבועה האנרגיה היא ההספק כפול שעות החיבור. מחלקים בשעות ומקבלים קילו־ואר. הפתרון מניח חיבור רציף במשך כל היממה.',
      r`W_{Q,C}=Q_Ct_C`,
      r`Q_C=\frac{W_{Q,C}}{t_C}`,
      r`Q_C=\frac{457.0636104}{24}`,
      r`Q_C\approx19.0443171\,\mathrm{kvar}`) +
    step('מפרשים את היעד ואת זמן החיבור',
      'התוצאה מכוונת למקדם היומי. היא אינה מבטיחה 0.92 בכל מדרגה בפני עצמה. אם משנים את שעות החיבור צריך לחזור למאזן האנרגיה, ולא להשאיר אוטומטית 24 במכנה.')));

  // Reform Q9(e): the grid power factor specifically during PV production.
  add([
    [9, r`Q_L=\textcolor{#1d4e89}{P_L}\tan(\cos^{-1} \textcolor{#087066}{\mathrm{PF}_L})`],
    [9, r`=\textcolor{#1d4e89}{230}\tan(\cos^{-1}\textcolor{#087066}{0.92})`],
    [9, r`\approx97.98\ \mathrm{kvar}`]
  ], card(book + '6 · משולש ההספקים; צריכת המפעל בשעות 06:00–16:00 לפי גרף א׳ בשאלה 9',
    step('בוחרים את המדרגה שנשאלה',
      'בסעיף ה׳ של גרסת הרפורמה מבקשים את מקדם ההספק בשעות 6 עד 16. במדרגה הזאת העומס צורך 230 קילוואט במקדם 0.92 השראתי. אלה נתוני העומס לפני הפחתת הייצור המקומי.',
      r`P_L=230\,\mathrm{kW},\qquad PF_L=0.92`,
      r`\varphi_L=\arccos(PF_L)`) +
    step('מבודדים את הרכיב התגובתי',
      'במשולש ההספקים טנגנס הזווית שווה ל־Q חלקי P. כופלים ב־P ומציבים את הזווית באמצעות קוסינוס הפוך. Q נשאר חיובי לעומס השראתי.',
      r`\tan\varphi_L=\frac{Q_L}{P_L}`,
      r`Q_L=P_L\tan\varphi_L`,
      r`Q_L=230\tan(\arccos0.92)`,
      r`Q_L\approx97.97958971\,\mathrm{kvar}`)));

  add([
    [9, r`P_g=P_L-P_{PV}`],
    [9, r`=\textcolor{#1d4e89}{230}-\textcolor{#087066}{110}=120\ \mathrm{kW}`]
  ], card('מאזן הספק פעיל בין המפעל, הממיר והרשת · גרף ב׳ בשאלה 9, שעות 06:00–16:00',
    step('כותבים מאזן בנקודת החיבור',
      'הצרכנים עדיין דורשים 230 קילוואט. המערכת המקומית מספקת 110 קילוואט מתוכם, והרשת משלימה את היתרה. P_g מסמן משיכה חיובית מהרשת אל המפעל.',
      r`P_L=P_g+P_{PV}`) +
    step('מבודדים את תרומת הרשת',
      'מחסרים את ההספק המקומי משני האגפים. הייצור קטן מהצריכה בשעות האלה, ולכן נותרת משיכה חיובית מהרשת ואין בתרחיש ייצוא.',
      r`P_g=P_L-P_{PV}`,
      r`P_g=230-110=120\,\mathrm{kW}`)));

  add([
    [9, r`Q_g=Q_L-Q_{PV}`],
    [9, r`=97.98-0=97.98\ \mathrm{kvar}`]
  ], card(book + '6 · הספק פעיל ותגובתי; נתון מקדם ההספק של הממיר בשאלה 9',
    step('מוצאים את ההספק התגובתי של הממיר',
      'לפי השאלה הממיר עובד במקדם הספק אחת. לכן הזווית שלו אפס, והוא מספק הספק פעיל ללא הספק תגובתי במודל הנתון.',
      r`PF_{PV}=1\quad\Longrightarrow\quad\varphi_{PV}=0^\circ`,
      r`Q_{PV}=P_{PV}\tan0^\circ=0`) +
    step('כותבים מאזן לרכיב התגובתי בנפרד',
      'הספק הממיר הפעיל אינו נגרע מן Q. מתעלמים מסוללת הקבלים של סעיף ד׳ לפי הוראת השאלה, ולכן כל ההספק התגובתי של הצרכנים עדיין מסופק מהרשת.',
      r`Q_L=Q_g+Q_{PV}`,
      r`Q_g=Q_L-Q_{PV}`,
      r`Q_g\approx97.97958971-0`,
      r`Q_g\approx97.97958971\,\mathrm{kvar}`)));

  const pvTriangle = '<svg role="img" aria-label="משולש הספקי הרשת בשעות הייצור: 120 קילוואט בציר האופקי, כ־97.98 קילו־ואר בציר האנכי והספק מדומה כ־154.92 קילו־וולט־אמפר ביתר." viewBox="0 0 320 195" style="display:block;width:100%;max-width:21rem;margin:.7rem auto" fill="currentColor" font-size="14" text-anchor="middle">' +
    '<path d="M40 150H184V32.4245M170 150V136H184" fill="none" stroke="currentColor" stroke-width="2"/><path d="M40 150L184 32.4245" fill="none" stroke="var(--teal)" stroke-width="3"/>' +
    '<path d="M74 150A34 34 0 0 0 66.336 128.497" fill="none" stroke="currentColor"/><text direction="ltr" x="111" y="178">P = 120 kW</text><text direction="ltr" x="247" y="87">Q = 97.98</text><text direction="ltr" x="247" y="106">kvar</text>' +
    '<text direction="ltr" x="100" y="69">S = 154.92 kVA</text><text direction="ltr" x="105" y="141">39.23°</text></svg>';
  add([
    [9, r`S_g=\sqrt{P_g^2+Q_g^2}`],
    [9, r`=\sqrt{\textcolor{#1d4e89}{120}^2+\textcolor{#087066}{97.98}^2}\approx154.92\ \mathrm{kVA}`],
    [9, r`\cos\varphi_g=\frac{P_g}{S_g}=\frac{\textcolor{#1d4e89}{120}}{154.92}\approx0.7746`]
  ], card(book + '6 · פיתגורס במשולש ההספקים ומקדם הספק; הספקי הרשת בשעות הייצור',
    step('מוצאים את גודל ההספק המדומה',
      'P ו־Q הם רכיבים מאונכים של ההספק המרוכב. לכן הגודל S הוא היתר במשולש, ומתקבל משורש סכום הריבועים. אין לחבר 120 ו־97.98 כחיבור רגיל.' + pvTriangle,
      r`\underline S_g=P_g+jQ_g`,
      r`S_g^2=P_g^2+Q_g^2`,
      r`S_g=\sqrt{P_g^2+Q_g^2}`,
      r`S_g=\sqrt{120^2+97.97958971^2}`,
      r`S_g\approx154.91933385\,\mathrm{kVA}`) +
    step('לוקחים ניצב צמוד חלקי יתר',
      'קוסינוס הזווית במשולש הוא ההספק הפעיל חלקי גודל ההספק המדומה. שניהם מוצגים באלפים, ולכן גורם האלף מצטמצם. התוצאה חסרת יחידה.',
      r`PF_g=\cos\varphi_g=\frac{P_g}{S_g}`,
      r`PF_g=\frac{120}{154.91933385}`,
      r`PF_g\approx0.774596669`) +
    step('מפרשים את התקופה ואת הסימן',
      'היחס הזה מתייחס לשעות 06:00–16:00, שבהן ההספקים קבועים. הכפלת P ו־Q באותן עשר שעות הייתה נותנת אותו יחס לפי אנרגיות; אין לערב כאן את אנרגיות היממה כולה. Q חיובי, ולכן התוצאה השראתית.',
      r`\frac{Q_g\cdot10}{P_g\cdot10}=\frac{Q_g}{P_g}`,
      r`\varphi_g=\arctan\!\left(\frac{Q_g}{P_g}\right)`,
      r`\varphi_g\approx39.231520^\circ`)));
}
