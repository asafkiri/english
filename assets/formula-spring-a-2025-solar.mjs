// Spring A 2025 Q9. Both scans have the same load profile and bank target.
// Part E asks for the production interval in 97162 and the entire day in 90624.
export function addSolarDay({add, book, card, step}, paper) {
  const r = String.raw;
  const reform = paper === '97162';
  const solar = [
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`|S_i|=\frac{\textcolor{#1d4e89}{P_i}}{\textcolor{#087066}{\cos\varphi_i}}`,
    r`|S_1|=\frac{135}{0.82}\approx164.63\ \mathrm{kVA}`,
    r`|S_2|=\frac{230}{0.92}=250\ \mathrm{kVA}`,
    r`|S_3|=\frac{230}{0.84}\approx273.81\ \mathrm{kVA}`,
    r`|S_4|=\frac{135}{0.86}\approx156.98\ \mathrm{kVA}`,
    r`|S|_{\max}\approx273.81\ \mathrm{kVA}`,
    r`\begin{gathered}t_1=6-0=6\ \mathrm h,\quad t_2=16-6=10\ \mathrm h\\t_3=18-16=2\ \mathrm h,\quad t_4=24-18=6\ \mathrm h\end{gathered}`,
    r`t=6+10+2+6=24\ \mathrm h`,
    r`W_{ya}=\sum P_i\cdot t_i`,
    r`\begin{gathered}W_{ya}=135\cdot6+230\cdot10\\{}+230\cdot2+135\cdot6\end{gathered}`,
    r`W_{ya}=810+2300+460+810`,
    r`W_{ya}=4380\ \mathrm{kWh}`,
    r`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`,
    null, // Same booklet formula as row 0.
    r`\frac{P_i}{\cos\varphi_i}=\frac{Q_i}{\sin\varphi_i}`,
    r`\begin{gathered}\frac{P_i}{\cos\varphi_i}\cdot\sin\varphi_i=Q_i\\Q_i=P_i\cdot\frac{\sin\varphi_i}{\cos\varphi_i}=P_i\cdot\tan\varphi_i\end{gathered}`,
    r`\varphi_i=\cos^{-1}(\mathrm{PF}_i)`,
    r`\begin{gathered}\varphi_1=\cos^{-1}(0.82)\approx34.9152^\circ\\Q_1=135\cdot\tan(\cos^{-1}(0.82))\\Q_1\approx94.230580\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_2=230\cdot\tan(\cos^{-1}(0.92))\\Q_2\approx97.979590\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_3=230\cdot\tan(\cos^{-1}(0.84))\\Q_3\approx148.565323\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_4=135\cdot\tan(\cos^{-1}(0.86))\\Q_4\approx80.104296\ \mathrm{kvar}\end{gathered}`,
    r`W_{yr}=\sum Q_i\cdot t_i`,
    r`\begin{gathered}W_{yr}\approx94.230580\cdot6+97.979590\cdot10\\{}+148.565323\cdot2+80.104296\cdot6\end{gathered}`,
    r`\begin{gathered}W_{yr}\approx565.383478+979.795897\\{}+297.130647+480.625775\end{gathered}`,
    r`W_{yr}\approx2322.935797\ \mathrm{kvarh}`,
    null, // Same booklet formula as row 13.
    r`\tan\varphi_{AV}\approx\frac{2322.935797}{4380}\approx0.53035064`,
    r`\varphi_{AV}\approx\tan^{-1}(0.53035064)\approx27.9393^\circ`,
    r`\cos\varphi_{AV}\approx\cos(27.9393^\circ)\approx0.8834`,
    r`P_{AV}=\frac{W_{ya}}{t}`,
    r`P_{AV}=\frac{4380}{24}=182.5\ \mathrm{kW}`,
    r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,
    r`\begin{gathered}\tan\varphi_{\text{קיים}}=\tan\varphi_{AV}\\\approx\frac{2322.935797}{4380}\approx0.53035064\end{gathered}`,
    r`\begin{gathered}\varphi_{\text{רצוי}}=\cos^{-1}(0.92)\approx23.0739^\circ\\\tan\varphi_{\text{רצוי}}=\tan(\cos^{-1}(0.92))\\\approx0.42599822\end{gathered}`,
    r`\begin{gathered}Q_C\approx182.5\cdot(0.53035064\\{}-0.42599822)\end{gathered}`,
    r`Q_C\approx19.044317\ \mathrm{kvar}\approx19.04\ \mathrm{kvar}`,
    r`\begin{gathered}\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}\\W_{yr,\text{רצוי}}=W_{ya}\cdot\tan\varphi_{\text{רצוי}}\\\approx4380\cdot0.42599822\\\approx1865.872187\ \mathrm{kvarh}\end{gathered}`,
    r`\begin{gathered}\Delta W_{yr}\approx2322.935797-1865.872187\\\approx457.063610\ \mathrm{kvarh}\end{gathered}`,
    r`\begin{gathered}W_{yr}=\sum Q_i\cdot t_i\\\Delta W_{yr}=Q_C\cdot t_c\\Q_C=\frac{\Delta W_{yr}}{t_c}\approx\frac{457.063610}{24}\\\approx19.044317\ \mathrm{kvar}\end{gathered}`,
  ];
  const grid = [
    r`\begin{gathered}P_{2,\mathrm{grid}}=P_2-P_{\mathrm{PV}}\\=230-110=120\ \mathrm{kW}\end{gathered}`,
    r`\begin{gathered}\varphi_{\mathrm{PV}}=\cos^{-1}(1)=0^\circ\\Q_{\mathrm{PV}}=110\cdot\tan(0^\circ)=0\ \mathrm{kvar}\end{gathered}`,
  ];
  if (reform) solar.push(
    ...grid,
    r`\begin{gathered}Q_{2,\mathrm{grid}}=Q_2-Q_{\mathrm{PV}}\\\approx97.979590-0\\=97.979590\ \mathrm{kvar}\end{gathered}`,
    null, // Same booklet formula as row 0.
    r`\begin{gathered}|S|\cdot\cos\varphi=P\\|S|\cdot\sin\varphi=Q\end{gathered}`,
    r`\begin{gathered}P^2+Q^2=|S|^2(\cos^2\varphi+\sin^2\varphi)\\P^2+Q^2=|S|^2\\|S|=\sqrt{P^2+Q^2}\end{gathered}`,
    r`\begin{gathered}|S_{2,\mathrm{grid}}|\approx\sqrt{120^2+97.979590^2}\\\approx154.919334\ \mathrm{kVA}\end{gathered}`,
    r`\begin{gathered}\cos\varphi_{2,\mathrm{grid}}=\frac{P_{2,\mathrm{grid}}}{|S_{2,\mathrm{grid}}|}\\\approx\frac{120}{154.919334}\approx0.7746\end{gathered}`,
    r`\begin{gathered}\tan\varphi_{2,\mathrm{grid}}=\frac{Q_{2,\mathrm{grid}}}{P_{2,\mathrm{grid}}}\\\varphi_{2,\mathrm{grid}}\approx\tan^{-1}\!\left(\frac{97.979590}{120}\right)\\\approx39.2315^\circ\end{gathered}`,
    r`\cos\varphi_{2,\mathrm{grid}}\approx\cos(39.2315^\circ)\approx0.7746`,
  );
  else solar.push(
    r`\begin{gathered}Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})\\Q_{C,2}=230\cdot(\tan(\cos^{-1}(0.92))\\{}-\tan(\cos^{-1}(0.92)))=0\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}Q_{2,\mathrm{net}}=Q_2-Q_C\\\approx97.979590-19.044317\\\approx78.935273\ \mathrm{kvar}\end{gathered}`,
    r`\begin{gathered}\tan\varphi_{2,\mathrm{net}}=\frac{Q_{2,\mathrm{net}}}{P_2}\approx\frac{78.935273}{230}\\\cos\varphi_{2,\mathrm{net}}\approx\cos\!\left(\tan^{-1}\frac{78.935273}{230}\right)\\\approx0.9458\end{gathered}`,
    ...grid,
    null, // Same booklet formula as row 9.
    r`\begin{gathered}t_{\mathrm{PV}}=16-6=10\ \mathrm h\\W_{ya,\mathrm{PV}}=110\cdot10=1100\ \mathrm{kWh}\end{gathered}`,
    r`\begin{gathered}W_{ya,\mathrm{grid}}=W_{ya}-W_{ya,\mathrm{PV}}\\=4380-1100=3280\ \mathrm{kWh}\end{gathered}`,
    r`\begin{gathered}W_{ya}=\sum P_i\cdot t_i\\W_{ya,\mathrm{grid}}=135\cdot6+120\cdot10\\{}+230\cdot2+135\cdot6=3280\ \mathrm{kWh}\end{gathered}`,
    r`\begin{gathered}W_{yr}=\sum Q_i\cdot t_i\\W_{yr,\mathrm{PV}}=0\cdot10=0\ \mathrm{kvarh}\\W_{yr,\mathrm{grid}}=W_{yr}-W_{yr,\mathrm{PV}}\\\approx2322.935797-0\\=2322.935797\ \mathrm{kvarh}\end{gathered}`,
    null, // Same booklet formula as row 13.
    r`\begin{gathered}\tan\varphi_{AV,\mathrm{grid}}\approx\frac{2322.935797}{3280}\\\approx0.70821213\end{gathered}`,
    r`\begin{gathered}\varphi_{AV,\mathrm{grid}}\approx\tan^{-1}(0.70821213)\\\approx35.3066^\circ\end{gathered}`,
    r`\cos\varphi_{AV,\mathrm{grid}}\approx\cos(35.3066^\circ)\approx0.8161`,
  );
  const f = i=>solar[i];
  const q9 = (indices,source,...steps) =>
    add(indices.map(i=>[9,f(i)]),card(source,steps.join('')));
  const power=book+'6, הספקים בהצגה קוטבית';
  const energy=book+'20, אנרגיה ומקדם הספק ממוצע';
  const pv='שאלון '+paper+', אביב 2025 מועד א׳, עמ׳ 10, גרפים א׳ ו־ב׳';
  q9([0,1,2,3,4,5,6],power,
    step('איך קוראים את הנוסחה?', 'בצורה הקוטבית שתי המנות מייצגות את אותו גודל לפני סימן הזווית. בגרף א׳ נתונים ההספק הפעיל ומקדם ההספק בכל מקטע ולכן בוחרים במנה הראשונה. אם רוצים את הרכיב התגובתי בסעיף ג׳ משווים את המנות.',f(0),f(1)),
    step('כיצד מחשבים לכל מקטע?', 'ההספק הפעיל כבר כולל את כל המופעים. מחלקים במקדם ההספק שבאותה מדרגה. אין צורך בזרם או במתח כדי לחשב את התוצאה בקילו־וולט־אמפר.',f(2),f(3),f(4),f(5)),
    step('למה השיא נמשך שעתיים בלבד?', 'בשעה 16:00 ההספק הפעיל נשאר 230 קילוואט אך המחלק יורד. זו המנה הגדולה ביותר, בלי קשר למשך המדרגה.',f(6)));
  q9([7,8,9,10,11,12],energy,
    step('איך יודעים מהו הזמן?', 'הציר האופקי בגרף א׳ מציג שעות. לכל מדרגה מחסרים את שעת ההתחלה משעת הסיום ומוודאים שהסכום הוא 24 שעות.',f(7),f(8)),
    step('מה מייצג הסכום?', 'הנוסחאון מסמן אנרגיה שנתית. כאן תקופת הסיכום היא יממה. כופלים כל הספק פעיל בשעות הפעולה באותה מדרגה. מסכמים את השטחים ביחידות קוט״ש.'+(reform?'':' בגרף ב׳ משתמשים באותה נוסחה פעם להספקי הממיר ופעם להספקים מהרשת.'),f(9),f(10),f(11),f(12)));
  q9([13,27,28,29],energy,
    step('איזו אנרגיה במונה?', 'האות r מציינת אנרגיה תגובתית והאות a מציינת אנרגיה פעילה. משתמשים באנרגיות מאותה יממה ומאותה נקודת מדידה.'+(reform?'':' לכן בסעיף ה׳ שתי האנרגיות הן מצד הרשת בלבד.'),f(13),f(27)),
    step('איך עוברים מטנגנס לקוסינוס?', 'הטנגנס הוא יחס בין הניצבים. במצב מעלות מפעילים טנגנס הפוך כדי לקבל את הזווית ורק אז מחשבים את הקוסינוס שלה.',f(28),f(29)));
  q9([15,16,17,18,19,20,21],power,
    step('למה אפשר להשוות?', 'לכל מדרגה בגרף א׳ שני השברים לפני סימן הזווית שווים. כופלים את שני האגפים בסינוס הזווית כדי לבודד את ההספק התגובתי. היחס בין סינוס לקוסינוס הוא טנגנס.',f(0),f(15),f(16)),
    step('כיצד מוצאים את הזווית?', 'במעלות מפעילים קוסינוס הפוך על מקדם ההספק מתוך גרף א׳. מפעילים טנגנס על הזווית השמורה וכופלים בהספק הפעיל של המדרגה. בכל המקטעים התוצאה חיובית כי העומס השראתי.',f(17),f(18),f(19),f(20),f(21)));
  q9([22,23,24,25],energy,
    step('מה ההבדל בין הספק לאנרגיה?', 'הגובה בכל מקטע כאן הוא ההספק התגובתי שחושב בעזרת עמ׳ 6. מכפלתו במשך המקטע בשעות נותנת את האנרגיה התגובתית בקילו־ואר־שעה.',f(22),f(23)),
    step('למה שומרים את כל הספרות?', 'האנרגיות משמשות לחישוב היחס היומי וגם לגודל סוללת הקבלים. כדי שהעיגולים לא יצטברו, סוכמים את התוצאות השמורות במחשבון.',f(24),f(25)));
  q9([30,31],book+'20, הספק ממוצע',
    step('מדוע לוקחים ממוצע?', 'היעד יומי. מניחים סוללה קבועה לכל אותה יממה, ומשתמשים בהספק שייתן את האנרגיה הפעילה היומית אם יפעל ברצף.',f(30)),
    step('איך בודקים?', 'מחלקים את התוצאה של סעיף ב׳ ב־24. בחזרה, הספק ממוצע כפול 24 שעות צריך להחזיר את האנרגיה מסעיף ב׳.',f(31)));
  q9([32,33,34,35,36],book+'16, הספק הקבל, ועמ׳ 20, ערכים ממוצעים',
    step('מה מציבים במקום ההספק?', 'עבור סוללה קבועה המחוברת 24 שעות נשתמש בממוצע לאותה יממה. זו הנחת חישוב כי זמן החיבור אינו נתון בשאלה.',f(30),f(31),f(32)),
    step('איזה טנגנס מופיע ראשון?', 'הטנגנס הקיים כבר ידוע מסעיף ג׳. כדי למצוא את הטנגנס הרצוי מקלידים קוסינוס הפוך של 0.92 ואז טנגנס. שניהם חסרי יחידות.',f(13),f(33),f(34)),
    step('למה מחסרים?', 'הקבלים מספקים חלק מההספק התגובתי שהרשת סיפקה לפני החיבור. מפחיתים את הטנגנס הרצוי מהקיים וכופלים בהספק הפעיל הממוצע. התוצאה בקילו־ואר.',f(35),f(36)));
  q9([37,38,39],energy,
    step('איך מוצאים את האנרגיה התגובתית הרצויה?', 'כופלים את שני האגפים של נוסחת הטנגנס באנרגיה הפעילה. הצבה בטנגנס הרצוי נותנת את האנרגיה התגובתית שהרשת תספק אחרי התיקון.',f(37)),
    step('מה נותן ההפרש?', 'האנרגיה לפני התיקון פחות האנרגיה הרצויה היא תרומת הקבלים. מחלקים במשך החיבור המשוער ומקבלים אותה תוצאה כמו בהצבה הישירה בעמ׳ 16.',f(38),f(39)));
  if (!reform) q9([40,41,42],book+'16, הספק הקבל, ועמ׳ 6, רכיבי ההספק',
    step('האם נדרש פיצוי בשעות האלה לבדן?', 'במקטע השני מקדם ההספק כבר 0.92. שני הטנגנסים שווים ולכן אין צורך בקבל כדי לעמוד ביעד במקטע זה בלבד.',f(40)),
    step('מה קורה בפועל בחיבור רצוף?', 'מחסרים את תרומת הסוללה מההספק התגובתי הנדרש לעומס. היתרה חיובית. מוצאים את יחס הניצבים מהקשר בסעיף ג׳ בחלוקת שני האגפים בהספק הפעיל. הקוסינוס עולה מעל היעד, אך העומס נשאר השראתי.',f(41),f(0),f(15),f(16),f(42)));
  q9(reform ? [40,41] : [43,44],pv+' וסעיף ה׳, '+power,
    step('של מי מקדם ההספק?', 'לפי גרף א׳ מקדם ההספק של העומס בשעות הייצור הוא 0.92. הממיר עובד במקדם הספק 1 ומספק 110 מתוך 230 קילוואט.',grid[0]),
    step('למה הממיר מספק הספק פעיל בלבד?', 'הזווית של הממיר היא אפס. משתמשים בקשר שפיתחנו בסעיף ג׳. טנגנס אפס שווה אפס, לכן ההספק התגובתי של הממיר אפס. אין להציב אפס במכנה של המנה השנייה בנוסחת המקור.',f(0),f(16),grid[1]));
  if (reform) {
    q9([42],pv+' וסעיף ה׳, '+power,
      step('איזה מקטע קוראים?', 'סימן השאלה בגרף ב׳ מתייחס לשעות 06:00–16:00. ההספק התגובתי של המפעל מוכר מהמדרגה השנייה בסעיף ג׳. המפעל ממשיך לצרוך את אותו הספק תגובתי.',f(0),f(16),f(19)),
      step('מה מספקת הרשת?', 'הממיר פועל במקדם הספק 1 והקבלים מנותקים, כך שכל ההספק התגובתי מגיע מהרשת.',f(41),f(42)));
    q9([44,45,46,47],power,
      step('איך מוצאים את הגודל כשלא יודעים את הזווית?', 'כופלים את שני האגפים בקוסינוס עבור המנה הראשונה ובסינוס עבור השנייה. מעלים בריבוע ומחברים. סכום ריבועי הסינוס והקוסינוס הוא אחת, וכך נותר ריבוע ההספק המדומה.',f(0),f(44),f(45)),
      step('מה נמדד ברשת?', 'מחשבים את הגודל מההספק הפעיל שהרשת מספקת ומההספק התגובתי של המפעל כולו. מחלקים את שני האגפים במשוואת ההספק הפעיל בגודל שהתקבל כדי לבודד את הקוסינוס.',f(40),f(42),f(46),f(47)));
    q9([48,49],power,
      step('איך בודקים את מקדם ההספק?', 'מחלקים את שני אגפי הקשר שפיתחנו בסעיף ג׳ בהספק הפעיל. נשתמש בהספקים מהרשת בשעות 06:00–16:00 בלבד.',f(0),f(15),f(16)),
      step('מה מקלידים במחשבון?', 'מפעילים טנגנס הפוך על המנה ואז קוסינוס על הזווית במעלות.',f(48),f(49)));
    return;
  }
  q9([46,47,48],energy+' וכן '+pv,
    step('כמה אנרגיה מייצרים?', 'הממיר מייצר במשך עשר שעות ביום. הייצור נמוך מהצריכה לאורך המקטע הזה ולכן כולו מקזז רכישה מהרשת.',f(9),f(46)),
    step('כמה קונים מהרשת?', 'מחסרים את הייצור מצריכת המפעל. לאימות אפשר לחבר ישירות את השטחים שמייצגים הספק פעיל מהרשת. רק המשטח השני משתנה.',f(47),f(48)));
  q9([49,51,52,53],energy,
    step('למה הטנגנס גדל?', 'הקבלים מנותקים והממיר אינו מספק הספק תגובתי. לכן המונה נשאר כפי שהיה בסעיף ג׳, בעוד שבמכנה מופיעה רק האנרגיה הפעילה שהרשת סיפקה בפועל.',f(49),f(13),f(51)),
    step('איזה מקדם הספק ביקשו?', 'מחשבים את הקוסינוס של הזווית היומית מצד הרשת. בשאלון 90624 סוכמים את כל היממה, כולל שעות שבהן הממיר אינו מייצר.',f(52),f(53)));
}
