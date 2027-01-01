import { addPoleFeed } from './formula-spring-a-2025-pole-feed.mjs?v=rcourt8';
import { addSolarDay } from './formula-spring-a-2025-solar.mjs?v=rsolar9';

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
  addSolarDay({add, book, card, step}, '97162');
}
