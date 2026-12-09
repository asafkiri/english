// Questionnaire 97162, Summer A reform 2024. Match expressions within each question,
// including separate lines for substitutions and results. Never match by position.
export function summerAR24Proofs({key, book, rules, card, step}) {
  const r = String.raw, papers = new Map();
  function add(number, lines, source, ...steps) {
    const id = '2024-summer-a-reform-' + number;
    if (!papers.has(id)) papers.set(id, new Map());
    const entries = papers.get(id);
    const proof = card(source, steps.join(''));
    for (const line of lines) {
      if (entries.has(key(line))) throw new Error('Duplicate formula in ' + id);
      entries.set(key(line), proof);
    }
  }

  add(1, [
    r`U_{\rm ph}=\frac{\textcolor{#1d4e89}{U}}{\sqrt3}`,
    r`U_{\rm ph}=\frac{\textcolor{#1d4e89}{400}}{\sqrt3}`,
    r`\approx230.9401\ \mathrm V`
  ], book + "3 · מתח שלוב ומתח מופע בחיבור כוכב",
    step("למה מחלקים בשורש שלוש?",
      "400 וולט נמדדים בין שני מופעים. זה גודל ההפרש בין שני וקטורי מתח שווי גודל שהזווית ביניהם היא 120 מעלות. לפי משפט הקוסינוסים ריבוע המתח השלוב גדול פי שלושה מריבוע מתח המופע.",
      r`U^2=2E^2(1-\cos120^\circ)=3E^2`),
    step("מבודדים מתח מופע",
      "לוקחים שורש חיובי. זה המתח על כל ענף כשהאפס מחובר באופן אידאלי.",
      r`E=U/\sqrt3=400/\sqrt3\approx230.9401\,V`));

  add(1, [
    r`S=\frac{\textcolor{#1d4e89}{U_{\rm ph}}^2}{1000}\left(\frac{1}{\textcolor{#087066}{Z_1^*}}+\frac{1}{\textcolor{#733b94}{Z_2^*}}+\frac{1}{\textcolor{#994910}{Z_3^*}}\right)`,
    r`S=\frac{\textcolor{#1d4e89}{230.9401}^2}{1000}\left(\frac{1}{\textcolor{#087066}{11-5i}}+\frac{1}{\textcolor{#733b94}{4.5-7i}}+\frac{1}{\textcolor{#994910}{8+2.5i}}\right)`
  ], book + "3–4 · הספק מרוכב. הכוכבית מסמנת צמוד",
    step("מתחילים בחוק אוהם",
      "לכל ענף מוצאים זרם. בהספק כופלים את המתח בצמוד הזרם. לוקחים צמוד לכל המנה ולכן גם סימן ההיגב במכנה מתהפך.",
      r`I_k=E_k/Z_k,\quad I_k^*=E_k^*/Z_k^*`,
      r`S_k=E_k I_k^*=\frac{E_k E_k^*}{Z_k^*}`),
    step("למה הזוויות נעלמות?",
      "זווית המתח וזווית הצמוד שלו מתבטלות בכפל. הגודל בריבוע זהה בשלושת המונים כל עוד האפס מחובר. מוציאים אותו מחוץ לסכום ומחלקים באלף למעבר לקו״א.",
      r`E_k E_k^*=\lvert E_k\rvert^2=400^2/3`,
      r`S=\frac{400^2}{3000}\sum_{k=1}^3\frac1{Z_k^*}`,
      r`Z_1^*=11-5j,\quad Z_2^*=4.5-7j`,
      r`Z_3^*=8+2.5j`,
      r`S\approx13.55752+j5.31960\,\mathrm{kVA}`));

  add(1, [
    r`\mathrm{PF}=\cos(\textcolor{#1d4e89}{\angle S})`,
    r`\mathrm{PF}=\cos(\textcolor{#1d4e89}{21.42367^\circ})`
  ], book + "6 · משולש ההספקים",
    step("מוצאים את זווית הסכום",
      "מחברים את ההספקים המרוכבים לפני חישוב המקדם. במחשבון מציגים את הסכום בגודל ובזווית במצב מעלות.",
      r`S\approx13.55752+j5.31960`,
      r`S\approx14.56380\angle21.42367^\circ`),
    step("מחלקים ניצב ביתר",
      "ההספק הפעיל הוא ההיטל על הציר הממשי. היחס לגודל הכולל הוא קוסינוס הזווית. הרכיב התגובתי חיובי ולכן העומס הכולל השראתי.",
      r`PF=P/\lvert S\rvert=\cos(\angle S)`,
      r`PF\approx13.55752/14.56380\approx0.930905`));

  add(1, [
    r`I_1=\frac{\textcolor{#1d4e89}{E_1}}{\textcolor{#087066}{Z_1}}`,
    r`I_1=\frac{\textcolor{#1d4e89}{230.940108\mathopen{\angle}\underline{\quad 0^\circ\,}}}{\textcolor{#087066}{11+5i}}`,
    r`I_2=\frac{\textcolor{#1d4e89}{E_2}}{\textcolor{#087066}{Z_2}}`,
    r`I_2=\frac{\textcolor{#1d4e89}{230.940108\mathopen{\angle}\underline{\quad -120^\circ\,}}}{\textcolor{#087066}{4.5+7i}}`,
    r`I_3=\frac{\textcolor{#1d4e89}{E_3}}{\textcolor{#087066}{Z_3}}`,
    r`I_3=\frac{\textcolor{#1d4e89}{230.940108\mathopen{\angle}\underline{\quad 120^\circ\,}}}{\textcolor{#087066}{8-2.5i}}`
  ], book + "3 · חוק אוהם בכל מופע לפני הנתק",
    step("מציבים לכל מופע את הזווית שלו",
      "בוחרים את המופע הראשון כייחוס. לפני הנתק מתח נקודת הכוכב אפס. מחלקים בעכבה המקורית של אותו ענף. הצמוד נדרש בחישוב ההספק בלבד.",
      r`I_k=\frac{E_k-0}{Z_k},\quad E=400/\sqrt3`),
    step("מחשבים במצב מרוכב",
      "בחילוק מחלקים גדלים ומחסרים זוויות. מציגים לבסוף בצורה מלבנית כדי לראות מה יתחבר בסכום הזרמים. התוצאות באמפר.",
      r`I_1=\frac{E\angle0^\circ}{11+5j}\approx17.400-j7.909`,
      r`I_2=\frac{E\angle(-120^\circ)}{4.5+7j}\approx-27.720-j1.324`,
      r`I_3=\frac{E\angle120^\circ}{8-2.5j}\approx-20.267+j18.667`));

  add(1, [
    r`I_{\Sigma}=I_1+I_2+I_3`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 2 · איור 1 · חוק הזרמים בצומת",
    step("בוחרים כיוון",
      "שלושת הזרמים מוגדרים לכיוון נקודת הכוכב. לפי חוק הזרמים הזרם החוזר שווה לסכום המרוכב שלהם.",
      r`I_1+I_2+I_3-I_\Sigma=0`),
    step("מחברים בנפרד ממשי ומדומה",
      "העכבות שונות ולכן הזרמים אינם מתבטלים. שומרים את הסכום מלפני הנתק למונה בחישוב הסטת הכוכב.",
      r`I_\Sigma\approx17.400-27.720-20.267`,
      r`{}\quad+j(-7.909-1.324+18.667)`,
      r`I_\Sigma\approx-30.58753+j9.43331\,A`));

  add(1, [
    r`U_{Z3}=\textcolor{#1d4e89}{E_3}-\textcolor{#087066}{V_0}`,
    r`U_{Z3}=\textcolor{#1d4e89}{230.9401\mathopen{\angle}\underline{\quad 120^\circ\,}}-\textcolor{#087066}{0}`,
    r`=230.9401\mathopen{\angle}\underline{\quad 120^\circ\,}\ \mathrm V`
  ], book + "4 · הפרש מתחים בהנחת חזרה אידאלית דרך האדמה",
    step("מזהים את שני ההדקים",
      "ההדק העליון במתח המקור השלישי. התחתון במתח נקודת הכוכב המקומית. שניהם נמדדים ביחס לאפס השנאי.",
      r`U_{Z3}=E_3-V_0`),
    step("למה מחסרים אפס?",
      "גם אחרי נתק במוליך, מסלול אדמה אידאלי שעכבתו אפס מקבע את הכוכב למתח הייחוס. זו הנחת גבול. עכבת האדמה בפועל חסרה בשאלה.",
      r`Z_e\to0\Rightarrow V_0\to0`,
      r`U_{Z3}\approx230.9401\angle120^\circ\,V`));

  add(1, [
    r`V_0=\frac{\textcolor{#1d4e89}{I_1+I_2+I_3}}{\dfrac{1}{\textcolor{#087066}{Z_1}}+\dfrac{1}{\textcolor{#733b94}{Z_2}}+\dfrac{1}{\textcolor{#994910}{Z_3}}+\dfrac{1}{Z_e}}`,
    r`V_0=\frac{\textcolor{#1d4e89}{-30.58753+9.43331i}}{\dfrac{1}{\textcolor{#087066}{11+5i}}+\dfrac{1}{\textcolor{#733b94}{4.5+7i}}+\dfrac{1}{\textcolor{#994910}{8-2.5i}}+0}`
  ], book + "4 · מתח נקודת הכוכב. מוסיפים ענף חזרה דרך האדמה לאיור הכוכב הצף",
    step("כותבים חוק זרמים אחרי הנתק",
      "מכל מופע נכנס זרם לפי הפרש המתחים. דרך האדמה יוצא זרם לפי מתח הכוכב. פותחים את המונים ומרכזים את כל האיברים עם הנעלם בצד אחד.",
      r`\sum_k\frac{E_k-V_0}{Z_k}=\frac{V_0}{Z_e}`,
      r`\sum_k\frac{E_k}{Z_k}=V_0\left(\sum_k\frac1{Z_k}+\frac1{Z_e}\right)`),
    step("מזהים את הזרמים הישנים",
      "כל מנה בצד שמאל שווה לזרם שחושב לפני הנתק. לכן אפשר להשתמש בסכום ששמרנו גם כשהזרמים בפועל השתנו. מחלקים בכל הסוגריים.",
      r`V_0=\frac{I_1+I_2+I_3}{1/Z_1+1/Z_2+1/Z_3+1/Z_e}`),
    step("למה מופיע אפס במכנה?",
      "בחלופת כוכב צף אין מסלול חזרה יעיל. העכבה שואפת לאינסוף ולכן ההופכי שלה שואף לאפס. מחלקים את סכום הזרמים בסכום האדמיטנסים של העומסים.",
      r`1/Z_e\to0`,
      r`V_0\approx-116.89149-j8.75570\,V`));

  add(1, [
    r`U_{Z3}=\textcolor{#1d4e89}{E_3}-(\textcolor{#087066}{V_0})`,
    r`U_{Z3}=\textcolor{#1d4e89}{230.9401\mathopen{\angle}\underline{\quad 120^\circ\,}}-(\textcolor{#087066}{-116.89148-8.75570i})`
  ], book + "4 · מתח ענף כשהכוכב צף",
    step("מחסרים מספרים מרוכבים",
      "הסטת הכוכב משנה את מתח ההדק המשותף. מחסרים את כל המספר בסוגריים, כולל החלק המדומה.",
      r`U_{Z3}=E_3-V_0`,
      r`E_3\approx-115.47005+j200`,
      r`V_0\approx-116.89149-j8.75570`),
    step("קוראים גודל במחשבון",
      "בחלופה זו מתקבל מתח קטן ממתח המופע המקורי. ללא עכבת מסלול האדמה אי אפשר לקבוע ערך יחיד למצב בפועל.",
      r`U_{Z3}\approx1.42144+j208.75570\,V`,
      r`\lvert U_{Z3}\rvert\approx208.76\,V`));

  add(2, [
    r`I'_{z,\Sigma}=\textcolor{#1d4e89}{n}\cdot \textcolor{#087066}{I_z}\cdot \textcolor{#733b94}{C_2\cdot C_3}\cdot \textcolor{#994910}{C_5}`,
    r`I'_{z,\Sigma}=\textcolor{#1d4e89}{2}\cdot \textcolor{#087066}{252}\cdot \textcolor{#733b94}{0.86\cdot1.00}\cdot \textcolor{#994910}{0.75}`,
    r`=325.08\ \mathrm A`
  ], rules + " · תקנה 8(א) עמ׳ 374–375 והתוספות",
    step("קוראים זרם לכבל אחד",
      "הטמנה ישירה בשיטה ל״א בעמ׳ 400 מובילה לטבלה 90.6 בעמ׳ 394. בשורת 150 ממ״ר ובעמודת נחושת תלת־מופעית קוראים את זרם הבסיס.",
      r`I_z=252\,A`),
    step("מתאימים לתנאי ההתקנה",
      "בעמ׳ 381 בטבלה 2 קוראים 45 מעלות בקרקע ובידוד ל־90 מעלות. בטבלה 3 בוחרים התנגדות תרמית 2.5. בטבלה 5 בעמ׳ 382 בוחרים שני מעגלים במרווח אפס. כופלים את מקדמי התיקון.",
      r`I'_{z,1}=I_z C_2 C_3 C_5`,
      r`I'_{z,1}=252\cdot0.86\cdot1\cdot0.75=162.54\,A`),
    step("למה בכל זאת מכפילים בשניים?",
      "ההצמדה כבר הפחיתה את הזרם לכל כבל. שני הכבלים נושאים יחד את העומס בהנחת חלוקה שווה וקיום תנאי המקבילים בתקנה 8.",
      r`I'_{z,\Sigma}=2\cdot162.54=325.08\,A`));

  add(2, [
    r`I_b\le I_n\le I'_{z,\Sigma}`,
    r`250\le325.08\ \mathrm A`
  ], rules + " · תנאי העמסת יתר ורשימת המפסקים בשאלה",
    step("מציבים את הגבול העליון",
      "זרם העבודה צריך להתאים למבטח, והכוונון צריך להתאים לזרם המתוקן של שני הכבלים יחד.",
      r`I_b\le I_n\le I'_{z,\Sigma}=325.08\,A`),
    step("בוחרים מהרשימה הנתונה",
      "לפי הדירוגים בשאלה 400 גבוה מדי והקודם הוא 250. הבחירה מניחה שגם זרם העבודה לא יעלה על 250 אמפר.",
      r`250\le325.08<400`));

  add(2, [
    r`I_2=\textcolor{#1d4e89}{k}\cdot \textcolor{#087066}{I_n}`,
    r`I_2=\textcolor{#1d4e89}{1.3}\cdot \textcolor{#087066}{250}`,
    r`=325\ \mathrm A`,
    r`I_2\le1.45 I'_{z,\Sigma}\approx471.37\ \mathrm A`
  ], rules + " · טבלת זרם הבדיקה בעמ׳ 373",
    step("מאיפה 1.3?",
      "בשורת מפסק אוטומטי הניתן לכוונון קוראים את המכפיל לזרם הבדיקה בעומס יתר. זהו חישוב נפרד מהכוונון המגנטי לקצר.",
      r`I_2=kI_n=1.3\cdot250=325\,A`),
    step("מאיפה 1.45?",
      "זה המקדם בתנאי השני בתקנה. כופלים בו את יכולת הכבלים המתוקנת ומשווים לזרם הבדיקה.",
      r`I_2\le1.45I'_{z,\Sigma}`,
      r`325\le1.45\cdot325.08\approx471.37\,A`));

  add(2, [
    r`S_{\max}=\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I_n}`,
    r`S_{\max}=\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{250}`,
    r`\sqrt3\cdot0.4\cdot325.08\approx225.22\ \mathrm{kVA}`
  ], book + "3, 6, 20 · הספק מדומה תלת־מופעי מאוזן",
    step("עוברים ממופע יחיד לשלושה",
      "כל מופע תורם מתח מופע כפול זרם. מציבים מתח קווי חלקי שורש שלוש ומצמצמים. להספק מדומה מספיקים גדלי המתח והזרם.",
      r`S=3U_f I=3(U/\sqrt3)I=\sqrt3 UI`),
    step("מה מגביל את המפעל?",
      "הכבלים לבדם מאפשרים את הערך הגדול. עם המפסק שנבחר גבול הזרם נמוך יותר. קילו־וולט כפול אמפר נותן קו״א.",
      r`S_{\rm cable}=\sqrt3\cdot0.4\cdot325.08\approx225.22\,\mathrm{kVA}`,
      r`S_{\max}=\sqrt3\cdot0.4\cdot250\approx173.21\,\mathrm{kVA}`));

  add(2, [
    r`U_0=\frac{\textcolor{#1d4e89}{U}}{\sqrt3}`,
    r`U_0=\frac{\textcolor{#1d4e89}{400}}{\sqrt3}`,
    r`\approx230.94\ \mathrm V`
  ], book + "3 · מתח כלפי האדמה ברשת מאוזנת עם אפס מוארק",
    step("מזהים את המתח",
      "מתח הקו הוא הפרש בין שני מתחי מופע בזווית 120 מעלות. לכן גודלו פי שורש שלוש ממתח מופע.",
      r`U=\sqrt3 U_0`),
    step("מבודדים מתח מופע",
      "זה המתח המתאים לבדיקה כלפי האדמה ולחישוב לולאת תקלה חד־מופעית.",
      r`U_0=400/\sqrt3\approx230.94\,V`));

  add(2, [
    r`I_k=\frac{\dfrac{\textcolor{#1d4e89}{U}}{\sqrt3}}{\textcolor{#087066}{Z_s}}`,
    r`I_k=\frac{\dfrac{\textcolor{#1d4e89}{400}}{\sqrt3}}{\textcolor{#087066}{0.33}}`
  ], book + "11 · חוק אוהם בלולאת תקלה חד־מופעית",
    step("איזה מתח מניע את הזרם?",
      "התקלה בין מופע לגוף מוארק. משתמשים במתח מופע. המדידה כבר כוללת את מסלול ההלוך והחזרה.",
      r`U_0=400/\sqrt3,\quad Z_s=0.33\,\Omega`),
    step("מחלקים בעכבת הלולאה",
      "התוצאה מתייחסת לנקודת המדידה ולמתח הנקוב.",
      r`I_k=U_0/Z_s=\frac{400/\sqrt3}{0.33}\approx699.82\,A`));

  add(2, [
    r`m_{\max}=\frac{\textcolor{#1d4e89}{I_k}}{\textcolor{#087066}{I_n}}`,
    r`m_{\max}=\frac{\textcolor{#1d4e89}{699.82}}{\textcolor{#087066}{250}}`,
    r`0.9\cdot699.82\approx629.84\ \mathrm A`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 3 · סעיף ד׳ · מדרגות הכוונון. לבדיקת ניתוק ראו תקנות הארקות ואמצעי הגנה בפני חישמול, תקנה 42(א)(1), עמ׳ 137",
    step("מבודדים את המכפיל",
      "סף ההפעלה הוא כפולה של הזרם הנקוב. כדי שזרם התקלה יגיע לסף, מחלקים בזרם הנקוב ובוחרים מדרגה שאינה עוברת את הגבול.",
      r`mI_n\le I_k\Rightarrow m\le699.82/250\approx2.799`,
      r`2.5\cdot250=625\,A,\quad3\cdot250=750\,A`),
    step("בודקים רגישות לירידת מתח",
      "בעכבה קבועה גם הזרם יורד באותו יחס. ב־90 אחוז מתח נשאר מרווח קטן. זו בדיקת עזר בלבד. בפועל צריך לבדוק גם את האופיין, הסבולות וזמן הניתוק בנקודה המחמירה.",
      r`I'_k=0.9U_0/Z_s\approx629.84\,A>625\,A`));

  add(3, [
    r`I_A=\frac{\textcolor{#1d4e89}{S_L}}{\sqrt3\cdot \textcolor{#087066}{U}}\angle\left(-\cos^{-1}\textcolor{#733b94}{\cos\varphi_L}\right)`,
    r`I_A=\frac{\textcolor{#1d4e89}{150}}{\sqrt3\cdot \textcolor{#087066}{0.4}}\angle\left(-\cos^{-1}\textcolor{#733b94}{0.8}\right)`
  ], book + "3–4, 20 · זרם הצרכן ביחס למתח המופע",
    step("מוצאים גודל",
      "בעומס מאוזן מחלקים הספק תלת־מופעי במתח קווי ובשורש שלוש. קו״א חלקי ק״ו נותן אמפר.",
      r`S_L=\sqrt3 U I_A`,
      r`I_A=150/(\sqrt3\cdot0.4)\approx216.51\,A`),
    step("למה הזווית שלילית?",
      "מניחים צרכן השראתי ומתח מופע בזווית אפס. ההספק מכיל את צמוד הזרם ולכן זווית הזרם הפוכה לזווית ההספק.",
      r`\varphi_L=\cos^{-1}(0.8)\approx36.87^\circ`,
      r`\underline I_A\approx216.51\angle(-36.87^\circ)\,A`));

  add(3, [
    r`S_B=\textcolor{#1d4e89}{S_{PV}\angle\varphi_{PV}}-\textcolor{#087066}{S_L\angle\varphi_L}`,
    r`S_B=\textcolor{#1d4e89}{300\angle\cos^{-1}(0.93)}-\textcolor{#087066}{150\angle\cos^{-1}(0.8)}`
  ], book + "6 · מאזן הספק בצומת B באיור 3",
    step("מפרקים כל הספק לרכיבים",
      "מקדם הספק לבדו אינו קובע את סימן ההספק התגובתי. כאן מניחים שהממיר מספק גם הספק תגובתי והצרכן השראתי. מציגים במחשבון בצורה מלבנית בקו״א.",
      r`S_{PV}=300\angle\cos^{-1}(0.93)\approx279+j110.26786`,
      r`S_L=150\angle\cos^{-1}(0.8)=120+j90`),
    step("מחסרים את הצריכה המקומית",
      "הכיוון החיובי נבחר מהממיר אל השנאי. מה שנשאר אחרי הצרכן עובר לשנאי. מחסרים רכיבים מתאימים.",
      r`S_{PV}=S_B+S_L`,
      r`S_B\approx159+j20.26786\,\mathrm{kVA}`));

  add(3, [
    r`I_B=\frac{\textcolor{#1d4e89}{S_B^*}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I_B=\frac{\textcolor{#1d4e89}{159-20.26786i}}{\sqrt3\cdot \textcolor{#087066}{0.4}}`
  ], book + "3–4 · צמוד הזרם בהספק מרוכב",
    step("מתחילים משלושה מופעים",
      "בייחוס למתח המופע הראשון בזווית אפס, כל מופע תורם אותו הספק. מחליפים מתח מופע במתח קווי חלקי שורש שלוש.",
      r`S_B=3(U/\sqrt3)I_B^*=\sqrt3 UI_B^*`),
    step("לוקחים צמוד לשני האגפים",
      "המתח כאן מספר ממשי ולכן רק החלק המדומה של ההספק מחליף סימן. מחלקים ומציגים בגודל ובזווית.",
      r`I_B=\frac{159-j20.26786}{\sqrt3\cdot0.4}`,
      r`I_B\approx231.35\angle(-7.26^\circ)\,A`));

  add(3, [
    r`X_t\simeq u_k\frac{U_t^2}{S_n}`
  ], book + "12, 24 · עכבת שנאי בצד הגבוה",
    step("מוצאים זרם נקוב",
      "מתח הקצר הוא שישה אחוזים מהמתח הנקוב בדרגה. זה המתח שמביא לזרם נקוב בניסוי קצר.",
      r`I_n=S_n/(\sqrt3 U_t),\quad U_{k,f}=0.06U_t/\sqrt3`),
    step("מפעילים חוק אוהם",
      "מחלקים מתח קצר מופעי בזרם. שורש שלוש מצטמצם. בהזנחת התנגדות מייחסים את כל הגודל להיגב. ממירים 630 קו״א ל־0.63 מגה־וולט־אמפר.",
      r`Z_t=U_{k,f}/I_n=u_k U_t^2/S_n`,
      r`X_t\simeq0.06\cdot22^2/0.63\approx46.095\,\Omega`));

  add(3, [
    r`\widetilde U_C=\textcolor{#1d4e89}{U_t}\left(1-i\,\textcolor{#087066}{u_k}\frac{\textcolor{#733b94}{S_B^*}}{\textcolor{#994910}{S_n}}\right)`,
    r`\widetilde U_C=\textcolor{#1d4e89}{22}\left(1-i\,\textcolor{#087066}{0.06}\frac{\textcolor{#733b94}{159-20.26786i}}{\textcolor{#994910}{630}}\right)`,
    r`\widetilde U_C=U_t-iX_t\frac{S_B^*}{U_t}`
  ], book + "3–4, 12, 24 · מפל מרוכב בשנאי בזמן ייצוא",
    step("מעבירים את הזרם לצד הגבוה",
      "עובדים באותו צד ובייחוס זוויתי מקומי. מניחים שנאי היגבי. בייצוא הזרם זורם אל C ולכן מחסרים את מפל המתח בדרך אליו.",
      r`I'=S_B^*/(\sqrt3 U_t)`,
      r`\widetilde U_C=U_t-\sqrt3 jX_t I'`,
      r`=U_t-jX_t S_B^*/U_t`),
    step("מציבים את ההיגב ומצמצמים",
      "אחד משני גורמי המתח במונה מצטמצם עם המכנה. מוציאים מתח משותף. יחס ההספקים חסר יחידות.",
      r`X_t\simeq u_k U_t^2/S_n`,
      r`\widetilde U_C\simeq U_t(1-ju_k S_B^*/S_n)`,
      r`\widetilde U_C\simeq22(1-j0.06(159-j20.26786)/630)`,
      r`\lvert U_C\rvert\approx21.9601\,\mathrm{kV}`));

  add(3, [
    r`U_C\simeq \textcolor{#1d4e89}{U_t}\left(1-\textcolor{#087066}{u_k}\frac{\textcolor{#733b94}{Q_B}}{\textcolor{#994910}{S_n}}\right)`,
    r`U_C\simeq \textcolor{#1d4e89}{22}\left(1-\textcolor{#087066}{0.06}\frac{\textcolor{#733b94}{20.26786}}{\textcolor{#994910}{630}}\right)`,
    r`\approx21.9575\ \mathrm{kV}`
  ], book + "6–7, 12 · קירוב מפל אורכי בזמן ייצוא",
    step("פותחים את הצמוד",
      "מציבים הספק פעיל פחות היחידה המדומה כפול ההספק התגובתי. כפל שתי היחידות המדומות נותן מינוס אחת.",
      r`-j(P-jQ)=-Q-jP`,
      r`\widetilde U_C/U_t\simeq1-u_k Q/S_n-ju_k P/S_n`),
    step("למה נשאר רק ההספק התגובתי?",
      "כשמפל הרוחב קטן ביחס למתח אפשר לקרב את הגודל לחלק הממשי. כאן ההפרש מהחישוב המרוכב הוא כ־2.6 וולט בלבד.",
      r`U_C\simeq22(1-0.06\cdot20.26786/630)`,
      r`U_C\simeq21.9575\,\mathrm{kV}`));

  add(3, [
    r`\widetilde U_C=\textcolor{#1d4e89}{U_t}\left(1+i\,\textcolor{#087066}{u_k}\frac{\textcolor{#733b94}{S_L^*}}{\textcolor{#994910}{S_n}}\right)`,
    r`\widetilde U_C=\textcolor{#1d4e89}{22}\left(1+i\,\textcolor{#087066}{0.06}\frac{\textcolor{#733b94}{120-90i}}{\textcolor{#994910}{630}}\right)`
  ], book + "12, 21, 24 · בחירת דרגה ללא ייצור לפי טבלת שאלה 3",
    step("למה הסימן התחלף?",
      "כשהממיר מושבת הרשת מזינה את הצרכן. בכיוון הייצוא שהגדרנו ההספק כעת שלילי. כדי לשמור 400 וולט בצד הנמוך מוסיפים את המפל כשחוזרים למקור.",
      r`S_B=-S_L,\quad S_L^*=120-j90`,
      r`\widetilde U_C\simeq U_t(1+ju_k S_L^*/S_n)`),
    step("משווים ליעד ולא למספר הדרגה",
      "מציבים כל מתח מהטבלה באותו ביטוי ובוחרים את הגודל הקרוב ביותר ל־22 ק״ו. בדרגה 3 הסטייה כ־0.190 ק״ו ובדרגה 4 כ־0.365 ק״ו. האחרות רחוקות יותר.",
      r`\lvert U_C\rvert\simeq U_t\lvert1+j0.06(120-j90)/630\rvert`,
      r`U_{C,3}\approx22.190,\quad U_{C,4}\approx21.635\,\mathrm{kV}`));

  add(4, [
    r`S_B=\frac{\textcolor{#1d4e89}{Q_B}}{\tan(\cos^{-1}\textcolor{#087066}{\cos\varphi_B})}+\textcolor{#1d4e89}{Q_B}i`,
    r`S_B=\frac{\textcolor{#1d4e89}{1.85}}{\tan(\cos^{-1}\textcolor{#087066}{0.78})}+\textcolor{#1d4e89}{1.85}i`
  ], book + "6 · משולש ההספקים בצרכן B",
    step("מתחילים מהנתון התגובתי",
      "הניצב שמול הזווית ידוע. טנגנס הוא היחס שלו לניצב הפעיל. מחליפים את הזווית בקוסינוס הפוך של המקדם.",
      r`\tan\varphi_B=Q_B/P_B`,
      r`P_B=\frac{1.85}{\tan(\cos^{-1}(0.78))}\approx2.305924\,\mathrm{MW}`),
    step("כותבים מספר מרוכב",
      "הצרכן השראתי ולכן החלק המדומה חיובי. האות i במחשבון שקולה לאות j כאן.",
      r`S_B=P_B+jQ_B\approx2.305924+j1.85\,\mathrm{MVA}`));

  add(4, [
    r`S_C=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I_C})\angle\cos^{-1}(\textcolor{#733b94}{\cos\varphi_C})`,
    r`S_C=(\sqrt3\cdot \textcolor{#1d4e89}{13.2}\cdot \textcolor{#087066}{0.250})\angle\cos^{-1}(\textcolor{#733b94}{0.7})`
  ], book + "6, 20 · הספק תלת־מופעי בצרכן C",
    step("מוצאים גודל",
      "מכפילים מתח קווי בזרם ובשורש שלוש. מעבירים 250 אמפר לקילו־אמפר כדי לקבל מגה־וולט־אמפר.",
      r`S=\sqrt3\cdot13.2\cdot0.250`),
    step("מוסיפים זווית השראתית",
      "מפעילים קוסינוס הפוך במעלות ומציגים בצורה מלבנית לחיבור בהמשך.",
      r`\varphi_C=\cos^{-1}(0.7)`,
      r`\underline S_C=S\angle\varphi_C\approx4.001037+j4.081875`));

  add(4, [
    r`S_D=\textcolor{#1d4e89}{\lvert S_D\rvert}\angle\sin^{-1}(\textcolor{#087066}{\sin\varphi_D})`,
    r`S_D=\textcolor{#1d4e89}{2.6}\angle\sin^{-1}(\textcolor{#087066}{0.625})`
  ], book + "6 · משולש ההספקים בצרכן D",
    step("קוראים מה נתון",
      "כאן נתון סינוס הזווית. משתמשים בסינוס הפוך ובוחרים זווית חדה וחיובית כי הצרכן צורך הספק פעיל והשראתי.",
      r`\sin\varphi_D=Q_D/\lvert S_D\rvert=0.625`,
      r`\varphi_D=\sin^{-1}(0.625)`),
    step("בודקים את הרכיבים",
      "מכפילים את הגודל בקוסינוס לחלק הפעיל ובסינוס לחלק התגובתי.",
      r`Q_D=2.6\cdot0.625=1.625`,
      r`P_D=2.6\sqrt{1-0.625^2}\approx2.029624`,
      r`S_D\approx2.029624+j1.625\,\mathrm{MVA}`));

  add(4, [
    r`\ell=0.75+0.56+0.75+0.55=2.61\ \mathrm{km}`,
    r`S_{AB}=\frac{\begin{aligned}&amp;\textcolor{#1d4e89}{d_B S_B}\\&amp;{}+\textcolor{#087066}{d_C S_C}\\&amp;{}+\textcolor{#733b94}{d_D S_D}\end{aligned}}{\textcolor{#994910}{\ell}}`,
    r`S_{AB}=\frac{\begin{aligned}&amp;\textcolor{#1d4e89}{1.86(2.305924+1.85i)}\\&amp;{}+\textcolor{#087066}{1.30(4.001037+4.081875i)}\\&amp;{}+\textcolor{#733b94}{0.55(2.029624+1.625i)}\end{aligned}}{\textcolor{#994910}{2.61}}`
  ], book + "8 · הזנה משני קצוות במתח זהה ובחתך אחיד",
    step("פותחים את הטבעת על הנייר",
      "מדמיינים את המקור A בשני הקצוות של מסלול אחד. לשני הקצוות אותו מתח. עכבת הקו לקילומטר אחידה ומזניחים הפסדים בחלוקה הראשונה.",
      r`\ell=0.75+0.56+0.75+0.55=2.61\,\mathrm{km}`),
    step("למה דווקא המרחק הנגדי?",
      "לצרכן יחיד שני מסלולים במקביל. מפלי המתח עד אליו שווים. מצמצמים את העכבה לקילומטר ומחליפים את זרם ימין בהפרש בין הזרם הכולל לזרם שמאל.",
      r`I_L\ell_L=I_R\ell_R=(I-I_L)\ell_R`,
      r`I_L(\ell_L+\ell_R)=I\ell_R`,
      r`I_L=I\frac{\ell_R}{\ell}`),
    step("מחברים את שלוש התרומות",
      "בקירוב מתח אחיד אותו יחס ממשי חל גם על ההספק המרוכב. עבור ההזנה דרך B מודדים מהצד של D. המרחקים בקילומטרים.",
      r`d_B=0.55+0.75+0.56=1.86`,
      r`d_C=0.55+0.75=1.30,\quad d_D=0.55`,
      r`S_{AB}=\frac{1.86S_B+1.30S_C+0.55S_D}{2.61}`,
      r`S_{AB}\approx4.063854+j3.693942\,\mathrm{MVA}`));

  add(4, [
    r`\begin{aligned}S_{BC}&amp;=\textcolor{#1d4e89}{S_{AB}}\\&amp;{}-(\textcolor{#087066}{S_B})\end{aligned}`,
    r`\begin{aligned}S_{BC}&amp;=\textcolor{#1d4e89}{4.063854+3.693942i}\\&amp;{}-(\textcolor{#087066}{2.305924+1.85i})\end{aligned}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 5 · איור 4 · מאזן בצומת B",
    step("עוקבים אחרי החצים",
      "ההספק המגיע מ־A מתחלק בין הצרכן המקומי לבין המשך הקו. בשלב חלוקת העומס מזניחים הפסדים.",
      r`S_{AB}=S_B+S_{BC}`),
    step("מחסרים את הצרכן",
      "מחסרים בנפרד את הרכיב הפעיל ואת התגובתי. התוצאות במגה־וולט־אמפר.",
      r`S_{BC}=S_{AB}-S_B`,
      r`P_{BC}\approx4.063854-2.305924`,
      r`Q_{BC}\approx3.693942-1.85`,
      r`S_{BC}\approx1.757930+j1.843942`));

  add(4, [
    r`\begin{aligned}S_{DC}&amp;=\textcolor{#1d4e89}{S_C}\\&amp;{}-(\textcolor{#087066}{S_{BC}})\end{aligned}`,
    r`\begin{aligned}S_{DC}&amp;=\textcolor{#1d4e89}{4.001037+4.081875i}\\&amp;{}-(\textcolor{#087066}{1.757930+1.843942i})\end{aligned}`,
    r`\begin{aligned}S_{AD}&amp;=\textcolor{#1d4e89}{S_{DC}}\\&amp;{}+(\textcolor{#087066}{S_D})\end{aligned}`,
    r`\begin{aligned}S_{AD}&amp;=\textcolor{#1d4e89}{2.243107+2.237933i}\\&amp;{}+(\textcolor{#087066}{2.029624+1.625i})\end{aligned}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 5 · איור 4 · מאזן בצמתים C ו־D",
    step("משלימים את החסר ב־C",
      "התרומה מכיוון B קטנה מדרישת הצרכן. היתרה מגיעה מכיוון D. שני הרכיבים חיוביים בכיוון שבחרנו.",
      r`S_{BC}+S_{DC}=S_C`,
      r`S_{DC}=S_C-S_{BC}\approx2.243107+j2.237933`),
    step("חוזרים מהצרכן אל המקור",
      "הקטע מ־A אל D נושא גם את מה שממשיך ל־C וגם את הצריכה ב־D. בדיקת הסכום נעשית ללא הפסדים ובמגה־וולט־אמפר.",
      r`S_{AD}=S_{DC}+S_D\approx4.272731+j3.862933`,
      r`S_{AD}+S_{AB}=S_B+S_C+S_D`));

  add(4, [
    r`\begin{aligned}M&amp;=\textcolor{#1d4e89}{\ell_{AB}S_{AB}}\\&amp;\quad{}{}+\textcolor{#087066}{\ell_{BC}S_{BC}}\end{aligned}`,
    r`\begin{aligned}M&amp;=\textcolor{#1d4e89}{0.75(4.063854+3.693942i)}\\&amp;\quad{}{}+\textcolor{#087066}{0.56(1.757930+1.843942i)}\end{aligned}`
  ], book + "7 · סכומי הספק כפול אורך עד נקודת המתח הנמוך",
    step("למה עוצרים ב־C?",
      "ההספק מגיע ל־C משני הכיוונים. בכל קטע בכיוון הזרימה שני רכיבי המפל חיוביים. לכן המתח יורד עד C. מספיק לחשב לאורך מסלול אחד אליו.",
      r`M=\ell_{AB}S_{AB}+\ell_{BC}S_{BC}`),
    step("מה חוסך הסימון?",
      "החלק הממשי מרכז את הסכום הפעיל והמדומה את התגובתי. מציבים אורכים בקילומטרים והספקים במגה־וולט־אמפר.",
      r`M=0.75S_{AB}+0.56S_{BC}`,
      r`\Re M\approx4.032332,\quad\Im M\approx3.80306`));

  add(4, [
    r`\Delta U_R=\textcolor{#1d4e89}{\Delta U_{\max}}-\frac{10^6\cdot \textcolor{#087066}{x}\cdot \textcolor{#733b94}{\operatorname{Im}M}}{\textcolor{#994910}{U}}`,
    r`\Delta U_R=\textcolor{#1d4e89}{132}-\frac{10^6\cdot \textcolor{#087066}{0.12}\cdot \textcolor{#733b94}{3.80306}}{\textcolor{#994910}{13200}}`,
    r`=132-34.57\approx97.43\ \mathrm V`
  ], book + "6–7 · מפל מתח בוולט, תלת־מופעי, עמודה ריאקטיבית",
    step("מחשבים את החלק שאינו תלוי בחתך",
      "ההיגב נתון באוהם לקילומטר ולכן משאירים מרחקים בקילומטרים. ממירים מגה־ואר לוואר ומחלקים במתח בוולט.",
      r`\Delta U_X=\frac{x}{U}\sum_i Q_i\ell_i`,
      r`\Delta U_X\approx\frac{0.12\cdot10^6\cdot3.80306}{13200}\approx34.5733\,V`),
    step("מה נשאר להתנגדות?",
      "הגבול בשאלה הוא אחוז אחד למפל כולו. מחסרים ממנו את החלק ההיגבי לפני בידוד החתך.",
      r`\Delta U_{\max}=0.01\cdot13200=132\,V`,
      r`\Delta U_R=132-\Delta U_X\approx97.4267\,V`));

  add(4, [
    r`F_{\min}=\frac{\textcolor{#1d4e89}{\rho}\cdot10^6\cdot1000\cdot \textcolor{#087066}{\operatorname{Re}M}}{\textcolor{#733b94}{U}\cdot \textcolor{#994910}{\Delta U_R}}`,
    r`F_{\min}=\frac{\textcolor{#1d4e89}{(1/34)}\cdot10^6\cdot1000\cdot \textcolor{#087066}{4.03233}}{\textcolor{#733b94}{13200}\cdot \textcolor{#994910}{97.4267}}`
  ], book + "7 · מפל מתח בוולט, תלת־מופעי, עמודה אקטיבית",
    step("מציבים התנגדות של כל קטע",
      "החתך אחיד ולכן מוציאים אותו מחוץ לסכום. ההתנגדות הסגולית נתונה למטר. ממירים קילומטר למטר ומגה־ואט לוואט.",
      r`R_i=\rho\ell_i/F`,
      r`\Delta U_R=\frac{\rho}{FU}\sum_iP_i\ell_i`,
      r`\sum_iP_i\ell_i=10^6\cdot1000\cdot\Re M`),
    step("מבודדים חתך",
      "כופלים בחתך ומחלקים במפל שנותר להתנגדות. משתמשים בהתנגדות הסגולית 1/34 שניתנה, למרות הכיתוב נחושת בשאלה. עולים לחתך המסחרי הבא.",
      r`F_{\min}=\frac{10^9\Re M}{34U\Delta U_R}`,
      r`F_{\min}\approx\frac{10^9\cdot4.032332}{34\cdot13200\cdot97.4267}\approx92.22\,\mathrm{mm^2}`,
      r`F=95\,\mathrm{mm^2}`));

  add(4, [
    r`U_C=\textcolor{#1d4e89}{U_A}-\left(\frac{10^9\cdot \textcolor{#087066}{\operatorname{Re}M}}{34\cdot \textcolor{#733b94}{F}\cdot \textcolor{#1d4e89}{U_A}}+\textcolor{#994910}{\Delta U_X}\right)`,
    r`U_C=\textcolor{#1d4e89}{13200}-\left(\frac{10^9\cdot \textcolor{#087066}{4.032332}}{34\cdot \textcolor{#733b94}{95}\cdot \textcolor{#1d4e89}{13200}}+\textcolor{#994910}{34.5733}\right)`
  ], book + "6–7 · מתח הקבלה אחרי בחירת החתך",
    step("מחשבים שוב עם החתך שנבחר",
      "רכיב ההתנגדות קטן כשהחתך גדל. ההיגב לקילומטר נתון וקבוע. מציבים את החתך המסחרי במפל הפעיל.",
      r`\Delta U_R=\frac{10^9\Re M}{34FU_A}`,
      r`\Delta U_R\approx\frac{10^9\cdot4.032332}{34\cdot95\cdot13200}`),
    step("מחסרים את שני הרכיבים",
      "המפל בפועל כ־129.15 וולט, קטן מהגבול 132 וולט. שני המסלולים מגיעים לאותה נקודה ולכן משתמשים במפל של מסלול אחד.",
      r`U_C=U_A-(\Delta U_R+\Delta U_X)`,
      r`U_C\approx13200-129.15=13070.85\,V`));

  add(4, [
    r`r=\frac{1000}{34\cdot95}\approx0.309598\ \Omega/\mathrm{km}`,
    r`\Delta U=\frac{1000\cdot \textcolor{#1d4e89}{\ell}\left(\begin{aligned}&amp;\textcolor{#087066}{rP}\\&amp;{}+\textcolor{#733b94}{xQ}\end{aligned}\right)}{\textcolor{#994910}{U}}`,
    r`\Delta U=\frac{1000\cdot \textcolor{#1d4e89}{0.75}\left(\begin{aligned}&amp;\textcolor{#087066}{0.309598\cdot4.063854}\\&amp;{}+\textcolor{#733b94}{0.12\cdot3.693942}\end{aligned}\right)}{\textcolor{#994910}{13.2}}`,
    r`\approx96.67\ \mathrm V`
  ], book + "6–7, 13 · בדיקת מפל בקטע יחיד",
    step("מוצאים התנגדות לקילומטר",
      "מציבים אלף מטר בנוסחת ההתנגדות עם חתך 95 ממ״ר. כעת גם ההתנגדות וגם ההיגב נתונים לאותה יחידת אורך.",
      r`r=1000\rho/F=1000/(34\cdot95)`,
      r`r\approx0.309598\,\Omega/\mathrm{km}`),
    step("מציבים את הספק הקטע",
      "מגה־ואט ומגה־ואר עם קילו־וולט נותנים מפל בקילו־וולט. מכפילים באלף לוולט. הדוגמה מתייחסת לקטע הראשון בלבד.",
      r`\Delta U\simeq1000\ell(rP+xQ)/U`,
      r`\Delta U_{AB}\simeq\frac{750}{13.2}(r\cdot4.063854+0.12\cdot3.693942)`,
      r`\Delta U_{AB}\approx96.67\,V`));

  add(4, [
    r`\Delta P=\frac{1000\left(\begin{aligned}&amp;\textcolor{#1d4e89}{\ell_{AB}\lvert S_{AB}\rvert^2}\\&amp;{}+\textcolor{#087066}{\ell_{BC}\lvert S_{BC}\rvert^2}\\&amp;{}+\textcolor{#733b94}{\ell_{AD}\lvert S_{AD}\rvert^2}\\&amp;{}+\textcolor{#994910}{\ell_{DC}\lvert S_{DC}\rvert^2}\end{aligned}\right)}{\gamma F U^2}`,
    r`\Delta P=\frac{1000\left(\begin{aligned}&amp;\textcolor{#1d4e89}{750\cdot5.491823^2}\\&amp;{}+\textcolor{#087066}{560\cdot2.547634^2}\\&amp;{}+\textcolor{#733b94}{550\cdot5.760077^2}\\&amp;{}+\textcolor{#994910}{750\cdot3.168576^2}\end{aligned}\right)}{34\cdot95\cdot13.2^2}`
  ], book + "9 · סכום הפסדי החום בכל הטבעת",
    step("מציבים זרם באמצעות ההספק",
      "כל שלושת המוליכים מתחממים. בהצבת הזרם בריבוע מתקבלת שלוש במכנה שמצטמצמת עם השלוש במונה. משתמשים בגודל ההספק בכל קטע.",
      r`\Delta P_i=3I_i^2R_i,\quad I_i=\frac{\lvert S_i\rvert}{\sqrt3 U}`,
      r`\Delta P_i=\frac{\lvert S_i\rvert^2\ell_i}{34FU^2}`),
    step("מאיפה האלף?",
      "בהספק במגה־וולט־אמפר ומתח בקילו־וולט הזרם בקילו־אמפר. ריבועו כפול אוהם נותן מגה־ואט. מכפילים באלף לקילוואט ומשתמשים במטרים בהתנגדות. כאן סופרים את כל ארבעת הקטעים פעם אחת.",
      r`\Delta P=\frac{1000\sum_i\ell_i\lvert S_i\rvert^2}{34\cdot95\cdot13.2^2}`,
      r`\Delta P\approx92.45\,\mathrm{kW}`));

  add(4, [
    r`I=\frac{1000\cdot \textcolor{#1d4e89}{\lvert S\rvert}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I=\frac{1000\cdot \textcolor{#1d4e89}{5.491823}}{\sqrt3\cdot \textcolor{#087066}{13.2}}`,
    r`\approx240.205\ \mathrm A`,
    r`\Delta P=\frac{3\cdot \textcolor{#1d4e89}{I}^2}{1000}\cdot\frac{\textcolor{#087066}{\ell}}{34\cdot \textcolor{#733b94}{F}}`,
    r`\Delta P=\frac{3\cdot \textcolor{#1d4e89}{240.205}^2}{1000}\cdot\frac{\textcolor{#087066}{750}}{34\cdot \textcolor{#733b94}{95}}`,
    r`\approx40.1924\ \mathrm{kW}`
  ], book + "9, 20 · בדיקה באמצעות זרם והפסד בקטע AB",
    step("מבודדים זרם",
      "מחלקים את גודל ההספק התלת־מופעי במתח הקווי ובשורש שלוש. ממירים קילו־אמפר לאמפר.",
      r`I_{AB}=\frac{1000\cdot5.491823}{\sqrt3\cdot13.2}\approx240.205\,A`),
    step("מחשבים חימום",
      "כופלים בשלושה מוליכים, בהתנגדות של 750 מטר ובריבוע הזרם. מחלקים באלף למעבר מוואט לקילוואט.",
      r`R_{AB}=750/(34\cdot95)\,\Omega`,
      r`\Delta P_{AB}=\frac{3I_{AB}^2R_{AB}}{1000}\approx40.1924\,\mathrm{kW}`));

  add(5, [
    r`S=\sqrt3\cdot \textcolor{#994910}{U}\left(\begin{aligned}&amp;\textcolor{#1d4e89}{I_1\angle\varphi_1}\\&amp;{}+\textcolor{#087066}{I_2\angle\varphi_2}\\&amp;{}+\textcolor{#733b94}{I_3\angle\varphi_3}\end{aligned}\right)`,
    r`S=\sqrt3\cdot \textcolor{#994910}{0.4}\left(\begin{aligned}&amp;\textcolor{#1d4e89}{240\angle\cos^{-1}(0.75)}\\&amp;{}+\textcolor{#087066}{68\angle\cos^{-1}(0.79)}\\&amp;{}+\textcolor{#733b94}{235\angle\cos^{-1}(0.93)}\end{aligned}\right)`
  ], book + "4, 6, 20 · סכום ההספקים המרוכבים",
    step("למה הזווית חיובית?",
      "בלוח השראתי הזרם מפגר. בהספק משתמשים בצמוד הזרם ולכן זווית ההספק חיובית. המספרים בסוגריים הם גדלי זרם עם זוויות הספק.",
      r`\varphi_k=\cos^{-1}(PF_k)`,
      r`S_k=\sqrt3 U I_k\angle\varphi_k`),
    step("מוציאים מתח משותף",
      "כל הלוחות במתח 0.4 ק״ו. מחברים במצב מרוכב ובמעלות. קילו־וולט כפול אמפר נותן קו״א.",
      r`S_1=\sqrt3\cdot0.4\cdot240\angle\cos^{-1}(0.75)`,
      r`S_2=\sqrt3\cdot0.4\cdot68\angle\cos^{-1}(0.79)`,
      r`S_3=\sqrt3\cdot0.4\cdot235\angle\cos^{-1}(0.93)`,
      r`S=\sum S_k\approx313.34185+j198.70976`));

  add(5, [
    r`\beta=\frac{\textcolor{#1d4e89}{\lvert S\rvert}}{\textcolor{#087066}{S_n}}`,
    r`\beta=\frac{\textcolor{#1d4e89}{371.03730}}{\textcolor{#087066}{800}}`
  ], book + "21, 24 · הגדרת מקדם העמסה במתח נקוב",
    step("לוקחים את גודל הסכום",
      "השנאי נושא את שני רכיבי ההספק. מוצאים את אורך היתר או קוראים את הגודל במחשבון.",
      r`\lvert S\rvert=\sqrt{P^2+Q^2}\approx371.03730\,\mathrm{kVA}`),
    step("מחלקים בדירוג",
      "במתח קבוע היחס בין הזרמים שווה ליחס בין ההספקים המדומים. הדירוג הנתון הוא 800 קו״א.",
      r`\beta=I/I_n=\lvert S\rvert/S_n`,
      r`\beta\approx371.03730/800\approx0.4638`));

  add(5, [
    r`\beta_{\rm opt}=\sqrt{\frac{\textcolor{#1d4e89}{\Delta P_{Fe}}}{\textcolor{#087066}{\Delta P_{Cu,n}}}}`,
    r`\beta_{\rm opt}=\sqrt{\frac{\textcolor{#1d4e89}{1.3}}{\textcolor{#087066}{8}}}`
  ], book + "21, 24 · שיא נצילות ההספק בשנאי יחיד",
    step("למה משווים הפסדים?",
      "במקדם הספק ומתח קבועים התפוקה יחסית להעמסה. כדי למזער הפסד ליחידת תפוקה מחלקים את ההפסדים בהעמסה. מתקבלים שני איברים שמכפלתם קבועה. סכומם מזערי כשהם שווים, כי הריבוע בשורה השנייה אז מתאפס.",
      r`a=1.3/\beta,\quad b=8\beta`,
      r`a+b=2\sqrt{ab}+(\sqrt a-\sqrt b)^2`),
    step("מבודדים את ההעמסה",
      "כופלים בהעמסה ומוציאים שורש חיובי. העומס בפועל גבוה מנקודת השיא.",
      r`1.3/\beta=8\beta\Rightarrow1.3=8\beta^2`,
      r`\beta_{\rm opt}=\sqrt{1.3/8}\approx0.4031<0.4638`));

  add(5, [
    r`\Delta P_{Cu}=\textcolor{#1d4e89}{\beta}^2\cdot \textcolor{#087066}{\Delta P_{Cu,n}}`,
    r`\Delta P_{Cu}=\textcolor{#1d4e89}{0.4638}^2\cdot \textcolor{#087066}{8}`,
    r`\approx1.721\ \mathrm{kW}`
  ], book + "24 · הפסדי השנאי לפי העמסה",
    step("למה בריבוע?",
      "בהנחת התנגדות קבועה הפסדי הנחושת יחסיים לריבוע הזרם. מחלקים בהפסדים בזרם נקוב ומצמצמים התנגדות.",
      r`\frac{\Delta P_{\rm Cu}}{\Delta P_{\rm Cu,n}}=\frac{3I^2R}{3I_n^2R}=\beta^2`),
    step("בודקים את המצב בפועל",
      "כופלים בהפסדים הנקובים. התוצאה גדולה מהפסדי הברזל, כצפוי מעל נקודת הנצילות המרבית.",
      r`\Delta P_{\rm Cu}\approx8(371.03730/800)^2`,
      r`\Delta P_{\rm Cu}\approx1.721\,\mathrm{kW}>1.3\,\mathrm{kW}`));

  add(5, [
    r`Q_c=\textcolor{#1d4e89}{Q}-\textcolor{#087066}{P}\tan(\cos^{-1}\textcolor{#733b94}{\cos\varphi_2})`,
    r`Q_c=\textcolor{#1d4e89}{198.70976}-\textcolor{#087066}{313.34185}\tan(\cos^{-1}\textcolor{#733b94}{0.94})`
  ], book + "6, 16 · פיצוי מרכזי בצד העומסים",
    step("מחשבים מה מותר להשאיר",
      "ההספק הפעיל נשמר. במשולש החדש ההספק התגובתי חלקי הפעיל הוא טנגנס זווית היעד.",
      r`Q_{\rm target}=P\tan(\cos^{-1}(0.94))`),
    step("מחסרים מהמצב המקורי",
      "הקבלים מספקים את ההפרש. כאן כבר ידוע ההספק התגובתי המקורי מסכום הלוחות ולכן אין צורך לחזור לזווית המקורית.",
      r`Q_c=Q-Q_{\rm target}`,
      r`Q_c\approx198.70976-313.34185\tan(\cos^{-1}(0.94))`,
      r`Q_c\approx84.98\,\mathrm{kvar}`));

  add(5, [
    r`I_{\rm req}=1.43\cdot\frac{\textcolor{#1d4e89}{Q_c}}{\sqrt3\cdot \textcolor{#087066}{U}}`,
    r`I_{\rm req}=1.43\cdot\frac{\textcolor{#1d4e89}{85}}{\sqrt3\cdot \textcolor{#087066}{0.4}}`
  ], book + "16 · זרם קבל. תקנות החשמל (מעגלים סופיים הניזונים במתח עד 1,000 וולט), תקנה 46(א), עמ׳ 193",
    step("מוצאים זרם קווי",
      "בסוללה אידאלית כל ההספק תגובתי. מבודדים זרם מהספק תלת־מופעי ומציבים את גודל הסוללה שנבחר בתרגיל.",
      r`\lvert Q_c\rvert=\sqrt3 UI_c`,
      r`I_c=85/(\sqrt3\cdot0.4)\approx122.69\,A`),
    step("מאיפה 1.43?",
      "זהו המכפיל בתקנה למבטח בפני קצר במעגל הזינה לקבל. בסדרת הדירוגים שהונחה בפתרון 160 נמוך מהסף ו־200 הוא הראשון שמספיק. השאלון אינו מספק סדרת דירוגים.",
      r`I_{\rm req}=1.43 I_c\approx175.44\,A`,
      r`160<175.44<200`));

  add(6, [
    r`S_B=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I})\angle\cos^{-1}(\textcolor{#733b94}{\cos\varphi})`,
    r`S_B=(\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{34})\angle\cos^{-1}(\textcolor{#733b94}{0.9})`,
    r`S_D=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I})\angle\cos^{-1}(\textcolor{#733b94}{\cos\varphi})`,
    r`S_D=(\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{100})\angle\cos^{-1}(\textcolor{#733b94}{0.85})`,
    r`S_E=(\sqrt3\cdot \textcolor{#1d4e89}{U}\cdot \textcolor{#087066}{I})\angle\cos^{-1}(\textcolor{#733b94}{\cos\varphi})`,
    r`S_E=(\sqrt3\cdot \textcolor{#1d4e89}{0.4}\cdot \textcolor{#087066}{81})\angle\cos^{-1}(\textcolor{#733b94}{0.89})`
  ], book + "6, 20 · הספק מרוכב של צרכן השראי",
    step("מה נותן הזרם?",
      "מכפילים מתח קווי בזרם קווי ובשורש שלוש. מתח בקילו־וולט וזרם באמפר נותנים קילו־וולט־אמפר.",
      r`S=\sqrt3\cdot0.4 I`),
    step("איך מפרידים להספקים?",
      "הזווית מתקבלת בקוסינוס הפוך. בצרכן השראי ההספק התגובתי חיובי. מציבים לכל צרכן את הזרם ומקדם ההספק שלו.",
      r`P=S\cos\varphi,\quad Q=S\sin\varphi`,
      r`\varphi=\cos^{-1}(\mathrm{PF})`,
      r`(I,\mathrm{PF})=(34,.9),(100,.85),(81,.89)`));

  add(6, [
    r`S_C=\frac{\textcolor{#1d4e89}{P}}{\textcolor{#087066}{\cos\varphi}}\angle(-\cos^{-1}\textcolor{#087066}{\cos\varphi})`,
    r`S_C=\frac{\textcolor{#1d4e89}{27.45}}{\textcolor{#087066}{0.88}}\angle(-\cos^{-1}\textcolor{#087066}{0.88})`
  ], book + "6, 20 · צרכן קיבולי בנקודה C",
    step("נתון הספק פעיל",
      "מחלקים במקדם ההספק כדי לחזור לגודל ההספק המדומה.",
      r`S=P/\cos\varphi=27.45/0.88`),
    step("למה מינוס?",
      "הצרכן קיבולי ולכן בוחרים זווית שלילית. ההספק הפעיל נשאר חיובי והתגובתי מקטין את הסכום בקו.",
      r`\varphi=-\cos^{-1}(0.88)`,
      r`Q=P\tan\varphi`));

  add(6, [
    r`\Delta U_R=\Delta U_{\max}-\frac{x_0}{U}\left(\begin{aligned}&amp;\textcolor{#1d4e89}{\ell_{AB}Q_{AB}}\\&amp;{}+\textcolor{#087066}{\ell_{BC}Q_{BC}}\\&amp;{}+\textcolor{#733b94}{\ell_{CD}Q_{CD}}\\&amp;{}+\textcolor{#994910}{\ell_{DE}Q_{DE}}\end{aligned}\right)`,
    r`\Delta U_R=12-\frac{0.12}{400}\left(\begin{aligned}&amp;\textcolor{#1d4e89}{65\cdot57.536}\\&amp;{}+\textcolor{#087066}{55\cdot47.268}\\&amp;{}+\textcolor{#733b94}{35\cdot62.084}\\&amp;{}+\textcolor{#994910}{60\cdot25.588}\end{aligned}\right)`
  ], book + "6–7 · חלוקת מפל המתח",
    step("מה עובר בכל קטע?",
      "מחברים את ההספקים התגובתיים של כל הצרכנים שאחרי הקטע, עם הסימן. ההמרה מקילו־ואר לוואר מתקזזת עם ההמרה ממטר לקילומטר.",
      r`\Delta U_X=x_0\sum l_iQ_i/U`,
      r`a=65(57.536)+55(47.268)`,
      r`b=35(62.084)+60(25.588)`,
      r`\Delta U_X\simeq0.12(a+b)/400`),
    step("כמה נשאר להתנגדות?",
      "מגבלת שלושה אחוזים כוללת את שני חלקי המפל. מחסרים את החלק ההיגבי לפני בחירת החתך.",
      r`\Delta U_R=0.03(400)-3.01435`,
      r`=8.98565\,V`));

  add(6, [
    r`K_P=\frac{\begin{aligned}&amp;\textcolor{#1d4e89}{\ell_{AB}\sqrt{P_{AB}}}\\&amp;{}+\textcolor{#087066}{\ell_{BC}\sqrt{P_{BC}}}\\&amp;{}+\textcolor{#733b94}{\ell_{CD}\sqrt{P_{CD}}}\\&amp;{}+\textcolor{#994910}{\ell_{DE}\sqrt{P_{DE}}}\end{aligned}}{\gamma U\Delta U_R}`,
    r`K_P=\frac{\begin{aligned}&amp;\textcolor{#1d4e89}{65\sqrt{157485}}\\&amp;{}+\textcolor{#087066}{55\sqrt{136285}}\\&amp;{}+\textcolor{#733b94}{35\sqrt{108835}}\\&amp;{}+\textcolor{#994910}{60\sqrt{49945}}\end{aligned}}{58\cdot400\cdot8.98565}`,
    r`F_{AB}=\textcolor{#1d4e89}{K_P}\sqrt{\textcolor{#087066}{P_{AB}}}`,
    r`F_{AB}=\textcolor{#1d4e89}{0.340844}\sqrt{\textcolor{#087066}{157485}}`,
    r`\approx135.26\ \mathrm{mm^2}`
  ], book + "10 · מינימום חומר מוליך",
    step("למה שורש?",
      "הגדלת חתך חוסכת יותר מפל כשעובר יותר הספק. התועלת לכל תוספת קטנה של חומר יחסית להספק חלקי ריבוע החתך. במינימום היא שווה בכל הקטעים ולכן החתך יחסי לשורש ההספק. מציבים במפל האוהמי ומצמצמים הספק חלקי השורש שלו.",
      r`F_i=K\sqrt{P_i}`,
      r`\Delta U_R=\sum\frac{l_iP_i}{58UF_i}`,
      r`=\frac{\sum l_i\sqrt{P_i}}{58UK}`),
    step("מבודדים את המקדם",
      "משתמשים בוואט ובמטר. כופלים בשורש ההספק של כל קטע ובבחירה השמרנית מעגלים כל חתך כלפי מעלה.",
      r`K=\frac{\sum l_i\sqrt{P_i}}{58(400)(8.98565)}\simeq0.340844`,
      r`F_1=K\sqrt{157485}\simeq135.26`,
      r`135.26\to150\,mm^2`));

  add(6, [
    r`\min\sum_i\ell_i F_i\qquad \Delta U\le12\ \mathrm V`,
    r`(150,\ 120,\ 120,\ 70)\ \mathrm{mm^2}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 7 · השוואת חתכים מסחריים",
    step("מה ממזערים?",
      "נפח מוליך הוא אורך כפול שטח. מספר הפאזות זהה בכל חלופה ולכן די להשוות סכום לפאזה אחת.",
      r`V_1\propto\sum l_i F_i`),
    step("איך חתך קטן יותר אפשרי?",
      "בודקים מחדש את המפל הכולל לכל צירוף. הגדלה בקטע אחד יכולה לפצות על הקטנה באחר. ההשוואה כאן מוגבלת למפל מתח.",
      r`\Delta U_X+\sum\frac{l_iP_i}{58UF_i}\le12\,V`,
      r`65(150)+55(120)+35(120)+60(70)`,
      r`=24750<27900`,
      r`11.86\,V<12\,V`));

  add(6, [
    r`\lvert I_{AB}\rvert=\left|\frac{\textcolor{#1d4e89}{S_{AB}}}{\sqrt3\cdot \textcolor{#087066}{U}}\right|`,
    r`\lvert I_{AB}\rvert=\left|\frac{\textcolor{#1d4e89}{157.485+57.536i}}{\sqrt3\cdot \textcolor{#087066}{0.4}}\right|`
  ], book + "6, 20 · זרם בקטע",
    step("מחברים לפני שמוציאים גודל",
      "מסכמים בנפרד הספק פעיל ותגובתי במורד הקו. הגודל הוא היתר במשולש ההספקים.",
      r`S_i=\sqrt{P_i^2+Q_i^2}`),
    step("מבודדים זרם",
      "מחלקים במתח הקווי ובשורש שלוש. לדוגמה בקטע הראשון משתמשים בכל העומסים.",
      r`I_i=S_i/(\sqrt3 U)`,
      r`I_1=\frac{\sqrt{157.485^2+57.536^2}}{\sqrt3\cdot0.4}\simeq242\,A`));

  add(6, [
    r`\Delta P=\frac{3}{\gamma}\left(\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{I_{AB}^2\ell_{AB}}{F_{AB}}}\\&amp;{}+\textcolor{#087066}{\frac{I_{BC}^2\ell_{BC}}{F_{BC}}}\\&amp;{}+\textcolor{#733b94}{\frac{I_{CD}^2\ell_{CD}}{F_{CD}}}\\&amp;{}+\textcolor{#994910}{\frac{I_{DE}^2\ell_{DE}}{F_{DE}}}\end{aligned}\right)`,
    r`\Delta P=\frac{3}{58}\left(\begin{aligned}&amp;\textcolor{#1d4e89}{\frac{242.006^2\cdot65}{150}}\\&amp;{}+\textcolor{#087066}{\frac{208.206^2\cdot55}{150}}\\&amp;{}+\textcolor{#733b94}{\frac{180.852^2\cdot35}{120}}\\&amp;{}+\textcolor{#994910}{\frac{81^2\cdot60}{95}}\end{aligned}\right)`
  ], book + "9 · הפסדי הספק בקו",
    step("מתחילים במוליך אחד",
      "התנגדות המוליך תלויה באורך ובחתך. ההספק שהופך לחום הוא הזרם בריבוע כפול ההתנגדות.",
      r`R_i=l_i/(58F_i)`,
      r`p_i=I_i^2 R_i`),
    step("מחברים את הקטעים",
      "כופלים בשלוש פאזות ומחלקים באלף לקבלת קילוואט. הקטנת החתכים מגדילה את ההפסד באותם זרמים.",
      r`\Delta P=\frac3{1000}\sum\frac{I_i^2l_i}{58F_i}`,
      r`2.843\,kW\ \to\ 3.125\,kW`));

  add(6, [
    r`r=\frac{1000}{\textcolor{#1d4e89}{\gamma}\cdot \textcolor{#087066}{F}}`,
    r`r=\frac{1000}{\textcolor{#1d4e89}{58}\cdot \textcolor{#087066}{150}}`,
    r`\approx0.114943\ \Omega/\mathrm{km}`,
    r`U_C=U_A-\frac{\begin{aligned}&amp;\textcolor{#1d4e89}{\ell_{AB}rP_{AB}}\\&amp;{}+\textcolor{#087066}{\ell_{AB}xQ_{AB}}\\&amp;{}+\textcolor{#733b94}{\ell_{BC}rP_{BC}}\\&amp;{}+\textcolor{#994910}{\ell_{BC}xQ_{BC}}\end{aligned}}{U_{\rm kV}}`,
    r`U_C=400-\frac{\begin{aligned}&amp;\textcolor{#1d4e89}{0.065\cdot0.114943\cdot157.485}\\&amp;{}+\textcolor{#087066}{0.065\cdot0.12\cdot57.536}\\&amp;{}+\textcolor{#733b94}{0.055\cdot0.114943\cdot136.285}\\&amp;{}+\textcolor{#994910}{0.055\cdot0.12\cdot47.268}\end{aligned}}{0.4}`
  ], book + "6–7, 13 · מתח בנקודה C",
    step("עוצרים בנקודה המבוקשת",
      "רק המפלים בקטעים עד C נגרעים ממתח ההזנה. העומסים שאחריה כבר נכללים בהספק העובר בקטעים האלה.",
      r`U_C=400-\Delta U_{AB}-\Delta U_{BC}`),
    step("איך מחשבים כל מפל?",
      "ממירים התנגדות לקילומטר. עם אורך בק״מ, הספקים בקילו ומתח בקילו־וולט מקבלים וולט. בחלופה משתנה חתך הקטע השני.",
      r`r=1000/(58F)`,
      r`r_{150}=0.114943\,\Omega/km`,
      r`\Delta U_i=l_i(r_iP_i+0.12Q_i)/0.4`));

  add(6, [
    r`Q_c=\textcolor{#1d4e89}{P_E}\left[\begin{aligned}&amp;\tan(\cos^{-1}(\textcolor{#087066}{\cos\varphi_1}))\\&amp;{}-\tan(\cos^{-1}(\textcolor{#733b94}{\cos\varphi_2}))\end{aligned}\right]`,
    r`Q_c=\textcolor{#1d4e89}{49.9454}\left[\begin{aligned}&amp;\tan(\cos^{-1}(\textcolor{#087066}{0.89}))\\&amp;{}-\tan(\cos^{-1}(\textcolor{#733b94}{0.93}))\end{aligned}\right]`
  ], book + "16 · פיצוי לצרכן ד בלבד",
    step("מה נשאר קבוע?",
      "ההספק הפעיל נשאר קבוע. ממשולש ההספקים מחשבים כמה הספק תגובתי נדרש לפני ואחרי השיפור.",
      r`Q=P\tan\varphi`),
    step("הקבל מספק את ההפרש",
      "משתמשים בהספק של הצרכן בקצה בלבד. ממירים מקילו־ואר לוואר.",
      r`a=\tan(\cos^{-1}0.89)`,
      r`b=\tan(\cos^{-1}0.93)`,
      r`Q_c=49945.4(a-b)\simeq5848\,var`));

  add(6, [
    r`C_\Delta=\frac{\textcolor{#1d4e89}{Q_c}}{3\cdot2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{U}^2}`,
    r`C_\Delta=\frac{\textcolor{#1d4e89}{5848.1}}{3\cdot2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{400}^2}`,
    r`\approx38.7814\ \mu\mathrm F`
  ], book + "16 · קיבול לכל ענף במשולש",
    step("איזה מתח רואה הקבל?",
      "כל ענף מחובר בין שתי פאזות. מכפילים בשלושה ענפים שווים.",
      r`I_C=\omega CU`,
      r`Q_c=3UI_C=3\omega CU^2`),
    step("מבודדים קיבול",
      "מציבים בוואר ובוולט ומכפילים במיליון למיקרו־פאראד.",
      r`C=\frac{5848.13}{3(2\pi\cdot50)400^2}`,
      r`=38.78\,\mu F`));

  add(6, [
    r`R_{\max}=\frac{\textcolor{#1d4e89}{t}}{\textcolor{#087066}{C_\Delta}\ln\left(\dfrac{\sqrt2\cdot \textcolor{#733b94}{U}}{\textcolor{#994910}{U_f}}\right)}`,
    r`R_{\max}=\frac{\textcolor{#1d4e89}{60}}{\textcolor{#087066}{38.7814\cdot10^{-6}}\ln\left(\dfrac{\sqrt2\cdot \textcolor{#733b94}{400}}{\textcolor{#994910}{50}}\right)}`
  ], book + "16 · פריקה. תקנות החשמל (מעגלים סופיים הניזונים במתח עד 1,000 וולט), תקנה 47(א)–(ג), עמ׳ 193",
    step("מתחילים בשיא",
      "בניתוק בשיא המתח ההתחלתי הוא שורש שתיים כפול המתח היעיל. מחלקים בו ולוקחים לוגריתם טבעי.",
      r`u=U_0e^{-t/(RC)}`,
      r`\ln(U_0/u)=t/(RC)`),
    step("למה זה גבול עליון?",
      "נגד גדול מאט את הפריקה. מציבים את גבול המתח והזמן ובוחרים ערך נמוך יותר בדוגמה.",
      r`R_{\max}=\frac{60}{C\ln(400\sqrt2/50)}`,
      r`\simeq638\,k\Omega>620\,k\Omega`));

  add(7, [
    r`Z_A=i\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#087066}{S_k}}+\frac{\textcolor{#1d4e89}{U}^2}{\textcolor{#733b94}{S_n}}(\textcolor{#994910}{u_a+i u_r})`,
    r`Z_A=i\frac{\textcolor{#1d4e89}{3.6}^2}{\textcolor{#087066}{350}}+\frac{\textcolor{#1d4e89}{3.6}^2}{\textcolor{#733b94}{2.5}}(\textcolor{#994910}{0.015+0.06i})`
  ], book + "12 · עכבות בצד 3.6 ק״ו",
    step("מתחילים בזרם הנקוב",
      "מוצאים זרם מההספק התלת־מופעי. לפי חוק אוהם מחלקים מתח מופע בזרם. כך מתקבל הביטוי המקוצר.",
      r`I_n=S_n/(\sqrt3 U)`,
      r`Z_b=\frac{U/\sqrt3}{I_n}=\frac{U^2}{S_n}`),
    step("מחברים בטור",
      "לרשת מציבים הספק קצר ומניחים היגב בלבד. לשנאי הראשון מכפילים את עכבת הבסיס ברכיבים היחסיים. השנאי השני אינו מקור הזנה נוסף.",
      r`Z_g=j\,3.6^2/350`,
      r`Z_T=(3.6^2/2.5)(0.015+j0.06)`,
      r`Z_A=0.07776+j0.348069\,\Omega`));

  add(7, [
    r`I_{gA}=\frac{1.1\cdot \textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_A})}`,
    r`I_{gA}=\frac{1.1\cdot \textcolor{#1d4e89}{3.6}}{\sqrt3\cdot(\textcolor{#087066}{0.07776+0.348069i})}`
  ], book + "11–12 · תרומת הרשת בנקודה A",
    step("מקור שקול למופע אחד",
      "מקדם המתח לחישוב המרבי בפתרון הוא 1.1. מחלקים מתח שלוב בשורש שלוש.",
      r`E=1.1(3.6)/\sqrt3`),
    step("חוק אוהם במספרים מרוכבים",
      "מחלקים גדלים ומחסרים זוויות. קילו־וולט חלקי אוהם נותן קילו־אמפר.",
      r`I_g=E/(0.07776+j0.348069)`,
      r`=6.41053\angle-77.407^\circ\,kA`));

  add(7, [
    r`X_M=\frac{\textcolor{#1d4e89}{U}}{\sqrt3\cdot \textcolor{#087066}{I_{st}}}`,
    r`X_M=\frac{\textcolor{#1d4e89}{3.6}}{\sqrt3\cdot \textcolor{#087066}{1.045408}}`,
    r`\approx1.98818\ \Omega`,
    r`J=5.5\cdot\frac{\textcolor{#1d4e89}{P_n}}{\sqrt3\cdot \textcolor{#087066}{U}\cdot \textcolor{#733b94}{\eta}\cdot \textcolor{#994910}{\cos\varphi}}`,
    r`J=5.5\cdot\frac{\textcolor{#1d4e89}{0.8}}{\sqrt3\cdot \textcolor{#087066}{3.6}\cdot \textcolor{#733b94}{0.9}\cdot \textcolor{#994910}{0.75}}`
  ], book + "6, 13, 20 · המנוע כמקור בזמן קצר",
    step("מהו הזרם הנקוב?",
      "ההספק הנתון הוא מכני. מחלקים בנצילות לקבלת הספק חשמלי ואז במקדם ההספק ובמתח התלת־מופעי.",
      r`I_n=\frac{0.8}{0.9(0.75)\sqrt3(3.6)}`,
      r`=0.190074\,kA`),
    step("חוק אוהם למנוע",
      "מקרבים את זרם הקצר ההתחלתי לזרם ההתנעה. בהזנחת התנגדות המנוע העכבה מדומה והזרם מפגר בתשעים מעלות.",
      r`J=5.5I_n=1.045408\,kA`,
      r`X_m=(3.6/\sqrt3)/J=1.98818\,\Omega`));

  add(7, [
    r`I_{kA}=\textcolor{#1d4e89}{I_{gA}}+\frac{\textcolor{#087066}{U}/\sqrt3}{\textcolor{#733b94}{Z_{\ell}}+i\textcolor{#994910}{X_M}}`,
    r`I_{kA}=\textcolor{#1d4e89}{6.41053\mathopen{\angle}\underline{\quad -77.407^\circ\,}}+\frac{\textcolor{#087066}{3.6}/\sqrt3}{\textcolor{#733b94}{0.025+0.010i}+i\textcolor{#994910}{1.98818}}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 8 · שני מסלולי הזנה לקצר בנקודה A",
    step("מה נמצא בדרך מהמנוע?",
      "כדי להגיע מנקודה B לקצר בנקודה A זרם המנוע עובר גם בקו. מחברים את העכבות בטור.",
      r`Z=0.025+j(0.010+1.98818)`,
      r`I_m=(3.6/\sqrt3)/Z`),
    step("מחברים זרמים עם הזוויות",
      "שתי התרומות מגיעות לאותה נקודה. מחברים במצב מרוכב ורק בסוף מוצאים גודל.",
      r`I_A=6.41053\angle-77.407^\circ+I_m`,
      r`\lvert I_A\rvert\simeq7.431\,kA`));

  add(7, [
    r`Z_B=\textcolor{#1d4e89}{Z_A}+\textcolor{#087066}{\ell}(\textcolor{#733b94}{r+i x})`,
    r`Z_B=\textcolor{#1d4e89}{0.07776+0.348069i}+\textcolor{#087066}{0.1}(\textcolor{#733b94}{0.25+0.1i})`,
    r`=0.10276+0.358069i\ \Omega`,
    r`I_g=\frac{1.1\cdot \textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_B})}`,
    r`I_g=\frac{1.1\cdot \textcolor{#1d4e89}{3.6}}{\sqrt3\cdot(\textcolor{#087066}{0.10276+0.358069i})}`
  ], book + "11–13 · מסלול הרשת לקצר בנקודה B",
    step("מה השתנה?",
      "הקצר עבר לקצה הקו. מוסיפים את עכבת הקו לעכבת הרשת והשנאי.",
      r`Z_B=Z_A+0.025+j0.010`,
      r`=0.10276+j0.358069\,\Omega`),
    step("מחלקים מתח מופע בעכבה",
      "שומרים את שני הרכיבים להמשך החיבור עם המנוע.",
      r`I_g=(1.1\cdot3.6/\sqrt3)/Z_B`,
      r`=1.69299-j5.89924\,kA`,
      r`\lvert I_g\rvert=6.13737\,kA`));

  add(7, [
    r`I_{kB}=\textcolor{#1d4e89}{I_g}-i\textcolor{#087066}{J}`,
    r`I_{kB}=\textcolor{#1d4e89}{1.69299-5.89924i}-\textcolor{#087066}{1.045408}i`,
    r`I_{kB}=\frac{1.1\cdot \textcolor{#1d4e89}{U}}{\sqrt3\cdot(\textcolor{#087066}{Z_B})}-i\textcolor{#733b94}{J}`,
    r`I_{kB}=\frac{1.1\cdot \textcolor{#1d4e89}{3.6}}{\sqrt3\cdot(\textcolor{#087066}{0.10276+0.358069i})}-i\textcolor{#733b94}{1.045408}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 8 · סכום התרומות בנקודה B",
    step("המנוע מחובר בנקודת הקצר",
      "אין קו נוסף בינו לבין הקצר. בהנחת היגב בלבד תרומתו כולה על הציר המדומה.",
      r`I_m=-j1.045408\,kA`),
    step("מחברים רכיב לרכיב",
      "הרכיב הממשי נשאר קבוע. במחשבון מחברים במצב מרוכב ואז עוברים לתצוגה קוטבית במעלות.",
      r`I_B=1.69299-j(5.89924+1.045408)`,
      r`\simeq7.14804\angle-76.30^\circ\,kA`));

  add(7, [
    r`\tau=\frac{\textcolor{#1d4e89}{X}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{R}}`,
    r`\tau=\frac{\textcolor{#1d4e89}{0.358069}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{0.10276}}`,
    r`\approx0.01109155\ \mathrm s`
  ], book + "13 · קבוע הזמן של ענף הרשת",
    step("מאיפה השראות?",
      "מחלקים את ההיגב בתדירות הזוויתית. משתמשים בעכבת מסלול הרשת עד B.",
      r`X=\omega L,\quad L=X/(2\pi f)`),
    step("כמה מהר הרכיב דועך?",
      "במעגל טורי מחלקים את ההשראות בהתנגדות. אחרי קבוע זמן אחד נשארים כ־37 אחוז מהערך ההתחלתי.",
      r`\tau=L/R=\frac{0.358069}{2\pi(50)(0.10276)}`,
      r`=0.01109155\,s`));

  add(7, [
    r`i_a=-\sqrt2\cdot \textcolor{#1d4e89}{I_g}\sin(\textcolor{#087066}{\alpha_3}-\textcolor{#733b94}{\varphi_k})e^{-\textcolor{#994910}{\frac{t}{\tau}}}`,
    r`i_a=-\sqrt2\cdot \textcolor{#1d4e89}{6.13737}\sin(\textcolor{#087066}{135^\circ}-\textcolor{#733b94}{73.987^\circ})e^{-\textcolor{#994910}{\frac{0.01}{0.01109155}}}`
  ], book + "11, 13 · הרכיב הדועך של הרשת בלבד",
    step("מדוע סימן שלילי?",
      "בהנחת זרם התחלתי אפס, הרכיב הדועך מבטל ברגע הקצר את הערך הרגעי של הרכיב המחזורי. עוברים מערך יעיל לשיא ומפחיתים את זווית העכבה.",
      r`i_0=-\sqrt2(6.13737)\sin(\alpha_3-73.987^\circ)`,
      r`i(t)=i_0e^{-t/\tau}`),
    step("לאיזה מופע שייכת הזווית?",
      "אם 15 מעלות מתייחסות למופע הראשון בסדר הרגיל מוסיפים 120 למופע השלישי. אם הזווית כבר מתייחסת לשלישי מציבים אותה ישירות. ההבדל משנה גם את הסימן.",
      r`t=0.010\,s,\quad\tau=0.01109155\,s`,
      r`135^\circ\Rightarrow-3.082\,kA`,
      r`15^\circ\Rightarrow+3.020\,kA`));

  add(7, [
    r`T=\frac{7.14804}{2}=3.57402\ \mathrm{kA}`,
    r`\left|\frac{\textcolor{#1d4e89}{E}}{\textcolor{#087066}{R}+iX}-i\textcolor{#733b94}{J}\right|=\textcolor{#994910}{T}`,
    r`\left|\frac{\textcolor{#1d4e89}{2.286307}}{\textcolor{#087066}{0.10276}+iX}-i\textcolor{#733b94}{1.045408}\right|=\textcolor{#994910}{3.57402}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 8 · יעד הקטנת זרם הקצר",
    step("חוצים את הגודל הכולל",
      "הסליל נמצא במסלול הרשת. המנוע נשאר מחובר ישירות לנקודה B ולכן תרומתו קבועה.",
      r`T=7.14804/2=3.57402\,kA`,
      r`I_m=-jJ,\quad J=1.045408\,kA`),
    step("מה הנעלם?",
      "ההיגב הכולל בענף הרשת כולל את הסליל החדש. דורשים שגודל הסכום המרוכב ישתווה ליעד.",
      r`E=1.1(3.6)/\sqrt3=2.286307`,
      r`R=0.10276,\quad X=X_B+X_L`,
      r`\left\lvert\frac{E}{R+jX}-jJ\right\rvert=T`));

  add(7, [
    r`\begin{aligned}&amp;(\textcolor{#1d4e89}{E}+\textcolor{#087066}{J}X)^2\\&amp;{}+(\textcolor{#087066}{J}\cdot \textcolor{#733b94}{R})^2\\&amp;{}-\textcolor{#994910}{T}^2(\textcolor{#733b94}{R}^2+X^2)=0\end{aligned}`,
    r`\begin{aligned}&amp;(\textcolor{#1d4e89}{2.286307}+\textcolor{#087066}{1.045408}X)^2\\&amp;{}+(\textcolor{#087066}{1.045408}\cdot \textcolor{#733b94}{0.10276})^2\\&amp;{}-\textcolor{#994910}{3.57402}^2(\textcolor{#733b94}{0.10276}^2+X^2)=0\end{aligned}`,
    r`|E+JX-iJR|=T|R+iX|`,
    r`(E+JX)^2+(JR)^2=T^2(R^2+X^2)`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 8 · מעבר ממשוואה מרוכבת למשוואה ריבועית",
    step("מאחדים מכנים",
      "במונה מתקבל פלוס כי היחידה המדומה בריבוע שווה למינוס אחת. מעלים את הגדלים בריבוע לפי פיתגורס.",
      r`E-jJ(R+jX)=E+JX-jJR`,
      r`(E+JX)^2+(JR)^2=T^2(R^2+X^2)`),
    step("אוספים לפי חזקות ההיגב",
      "מסמנים את הפרש הריבועים כדי לראות את המקדמים. מציבים את היעד, זרם המנוע, המתח וההתנגדות. בוחרים שורש שמגדיל את ההיגב כי מוסיפים סליל.",
      r`a=T^2-J^2`,
      r`aX^2-2EJX+aR^2-E^2=0`,
      r`X\simeq0.896586\,\Omega`));

  add(7, [
    r`X_L=0.896586-0.358069=0.538517\ \Omega`,
    r`L=\frac{\textcolor{#1d4e89}{X_L}}{2\pi\cdot \textcolor{#087066}{f}}`,
    r`L=\frac{\textcolor{#1d4e89}{0.538517}}{2\pi\cdot \textcolor{#087066}{50}}`
  ], book + "22 · מההיגב הכולל להשראות הסליל",
    step("מחסרים את הקיים",
      "השורש שמצאנו כולל גם את ההיגב שהיה לפני הוספת הסליל.",
      r`X_L=0.896586-0.358069`,
      r`=0.538517\,\Omega`),
    step("מבודדים השראות",
      "מחלקים בתדירות הזוויתית ומכפילים באלף למילי־הנרי.",
      r`X_L=2\pi fL`,
      r`L=\frac{0.538517}{2\pi(50)}\simeq1.714\,mH`));

  add(8, [
    r`C=\textcolor{#1d4e89}{c_a}\cdot \textcolor{#087066}{\ell_a}+\textcolor{#733b94}{c_b}\cdot \textcolor{#994910}{\ell_b}`,
    r`C=\textcolor{#1d4e89}{8}\cdot \textcolor{#087066}{26}+\textcolor{#733b94}{150}\cdot \textcolor{#994910}{21}`,
    r`=3358\ \mathrm{nF}=3.358\ \mu\mathrm F`,
    r`C_2=\textcolor{#1d4e89}{c_a}\cdot \textcolor{#087066}{\ell_a}+\textcolor{#733b94}{c_b}\cdot \textcolor{#994910}{\ell_b}`,
    r`C_2=\textcolor{#1d4e89}{8}\cdot \textcolor{#087066}{4}+\textcolor{#733b94}{150}\cdot \textcolor{#994910}{3}`,
    r`=482\ \mathrm{nF}`
  ], book + "22 · קיבול לאדמה של מופע אחד",
    step("למה מחברים?",
      "כל קטע מוסיף קיבול במקביל לאדמה. כופלים קיבול לקילומטר באורך מאותו סוג. החישוב הוא למופע אחד.",
      r`l_a=8+4+9+5=26\,km`,
      r`l_b=3+3+4+11=21\,km`,
      r`C=8(26)+150(21)=3358\,nF`),
    step("מתי לוקחים רק חלק?",
      "עבור מעגל 2 משתמשים רק באורכים שלו באותה שיטה.",
      r`C_2=8(4)+150(3)=482\,nF`));

  add(8, [
    r`I_{\rm normal}=2\pi\cdot \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C}\cdot\frac{\textcolor{#733b94}{U}}{\sqrt3}`,
    r`I_{\rm normal}=2\pi\cdot \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{3358\cdot10^{-9}}\cdot\frac{\textcolor{#733b94}{33000}}{\sqrt3}`
  ], book + "22 · זרם קיבולי במצב תקין",
    step("איזה מתח מציבים?",
      "הקיבול מחובר בין מופע לאדמה. במצב המאוזן המתח עליו הוא מתח המופע.",
      r`U_f=33000/\sqrt3`),
    step("חוק אוהם לקבל",
      "חלוקה בהיגב הקיבולי שקולה לכפל בתדירות הזוויתית ובקיבול בפאראד.",
      r`X_C=1/(2\pi f C)`,
      r`I=U_f/X_C=2\pi f C U_f`,
      r`=2\pi(50)(3358\cdot10^{-9})U_f`,
      r`=20.09944\,A`));

  add(8, [
    r`I_{\rm healthy}=\sqrt3\cdot \textcolor{#1d4e89}{I_{\rm normal}}`,
    r`I_{\rm healthy}=\sqrt3\cdot \textcolor{#1d4e89}{20.09944}`,
    r`\approx34.81\ \mathrm A`
  ], book + "22 · מתח המופעים הבריאים",
    step("מה השתנה בזמן התקלה?",
      "במגע מלא של המופע השני באדמה הוא נעשה נקודת הייחוס. המתח לאדמה של כל מופע בריא הוא כעת המתח בינו לבין המופע התקול.",
      r`U_{\rm healthy}=33000=\sqrt3 U_f`),
    step("הקיבול והתדר נשארו קבועים",
      "הזרם יחסי למתח ולכן גדל באותו יחס.",
      r`I_{\rm healthy}=\sqrt3(20.09944)`,
      r`\simeq34.81\,A`));

  add(8, [
    r`I_{C,\rm fault}=3\cdot \textcolor{#1d4e89}{I_{\rm normal}}`,
    r`I_{C,\rm fault}=3\cdot \textcolor{#1d4e89}{20.09944}`,
    r`\approx60.30\ \mathrm A`
  ], book + "22 · סכום שני הזרמים הקיבוליים",
    step("למה מופיע גורם שלוש?",
      "שני מתחי הקו נמדדים ביחס לאותו מופע תקול ולכן ביניהם שישים מעלות. שני הזרמים מקדימים במידה שווה. רכיביהם לאורך חוצה הזווית מצטרפים והניצבים מתבטלים.",
      r`I_C=2I_{\rm healthy}\cos30^\circ`),
    step("מציבים את זרם המופע הבריא",
      "מתקבלים שני גורמים של שורש שלוש. זה הרכיב הקיבולי לפני קיזוז זרם הסליל.",
      r`I_C=\sqrt3\cdot\sqrt3 I_{\rm normal}`,
      r`=3(20.09944)\simeq60.30\,A`));

  add(8, [
    r`I_{\Sigma2}=\textcolor{#1d4e89}{I_{C,\rm fault}}\cdot\frac{\textcolor{#087066}{C_2}}{\textcolor{#733b94}{C}}`,
    r`I_{\Sigma2}=\textcolor{#1d4e89}{60.2983}\cdot\frac{\textcolor{#087066}{482}}{\textcolor{#733b94}{3358}}`,
    r`I_{\Sigma2}=3\cdot2\pi\cdot \textcolor{#1d4e89}{f}\cdot \textcolor{#087066}{C_2}\frac{\textcolor{#733b94}{U}}{\sqrt3}`,
    r`I_{\Sigma2}=3\cdot2\pi\cdot \textcolor{#1d4e89}{50}\cdot \textcolor{#087066}{482\cdot10^{-9}}\frac{\textcolor{#733b94}{33000}}{\sqrt3}`
  ], book + "22 · הזרם השיורי במעגל הבריא",
    step("מה מודד השנאי המסכם?",
      "זרמים מאוזנים מתבטלים בסכום המופעים. במעגל הבריא נשארת תרומת הקיבול שלו לתקלה מחוץ לו.",
      r`I_{\Sigma2}=3\omega C_2 U_f`,
      r`I_C=3\omega C U_f`),
    step("מחלקים משוואה במשוואה",
      "המתח והתדר משותפים ומצטמצמים. ביחס הקיבולים אפשר להשאיר את שניהם בננו־פאראד.",
      r`I_{\Sigma2}/I_C=C_2/C`,
      r`I_{\Sigma2}=60.2983(482/3358)`,
      r`\simeq8.66\,A`));

  add(8, [
    r`L=\frac{\dfrac{\textcolor{#1d4e89}{U}}{\sqrt3}}{2\pi\cdot \textcolor{#087066}{f}\cdot \textcolor{#733b94}{I_{C,\rm fault}}}`,
    r`L=\frac{\dfrac{\textcolor{#1d4e89}{33000}}{\sqrt3}}{2\pi\cdot \textcolor{#087066}{50}\cdot \textcolor{#733b94}{60.2983}}`,
    r`L=\frac{1}{3(2\pi\cdot \textcolor{#1d4e89}{f})^2\cdot \textcolor{#087066}{C}}`,
    r`L=\frac{1}{3(2\pi\cdot \textcolor{#1d4e89}{50})^2\cdot \textcolor{#087066}{3.358\cdot10^{-6}}}`,
    r`\approx1.006\ \mathrm H`
  ], book + "22 · כיוון סליל פטרסן",
    step("איזה זרם צריך לקזז?",
      "בתקלה מלאה מתח נקודת האפס ביחס לאדמה שווה בגודלו למתח המופע. זרם הסליל מנוגד לזרם הקיבולי. בכיוון מלא משווים גדלים.",
      r`I_L=U_f/(\omega L)=I_C`,
      r`L=\frac{33000/\sqrt3}{2\pi(50)(60.2983)}`),
    step("למה המתח נעלם?",
      "מציבים את הזרם הקיבולי ומצמצמים את מתח המופע. מעבר התקלה למעגל אחר משאיר את הכיוון זהה כל עוד אותם מעגלים מחוברים.",
      r`L=\frac{U_f}{\omega(3\omega C U_f)}`,
      r`=\frac1{3\omega^2 C}\simeq1.006\,H`));

  add(9, [
    r`E=\frac{I\cos^3\alpha}{h^2}`,
    r`d=\sqrt{h^2+x^2+y^2},\qquad\cos\alpha=\frac{h}{d}`,
    r`E=\frac{Ih}{(h^2+x^2+y^2)^{3/2}}`
  ], book + "19 · הארה על משטח אופקי",
    step("מאיפה החזקה השלישית?",
      "המרחק האלכסוני מופיע בריבוע בגלל התפשטות האור. הפגיעה האלכסונית מוסיפה קוסינוס אחד. כשמחליפים את המרחק בגובה חלקי קוסינוס מתקבלים עוד שניים.",
      r`E=I\cos\alpha/d^2,\quad d=h/\cos\alpha`,
      r`E=I\cos^3\alpha/h^2`),
    step("איך מציבים מרחקים מהתוכנית?",
      "לפי פיתגורס מחשבים את האלכסון בשלושה ממדים. שורש בחזקה שלוש הוא חזקה של שלוש חצאים.",
      r`d^2=h^2+x^2+y^2`,
      r`E=\frac{Ih}{d^3}=\frac{Ih}{(h^2+x^2+y^2)^{3/2}}`));

  add(9, [
    r`E_A=2\left(\begin{aligned}&amp;\frac{\textcolor{#1d4e89}{I}\cdot \textcolor{#087066}{h}}{(\textcolor{#087066}{h}^2+x^2+\textcolor{#733b94}{y_1}^2)^{3/2}}\\[4pt]&amp;{}+\frac{\textcolor{#1d4e89}{I}\cdot \textcolor{#087066}{h}}{(\textcolor{#087066}{h}^2+x^2+\textcolor{#994910}{y_2}^2)^{3/2}}\end{aligned}\right)`,
    r`E_A=2\left(\begin{aligned}&amp;\frac{\textcolor{#1d4e89}{5500}\cdot \textcolor{#087066}{5}}{(\textcolor{#087066}{5}^2+3.5^2+\textcolor{#733b94}{2.5}^2)^{3/2}}\\[4pt]&amp;{}+\frac{\textcolor{#1d4e89}{5500}\cdot \textcolor{#087066}{5}}{(\textcolor{#087066}{5}^2+3.5^2+\textcolor{#994910}{7.5}^2)^{3/2}}\end{aligned}\right)`
  ], book + "19 · ארבעה גופים בשני זוגות",
    step("כמה תורם כל גוף?",
      "הגובה מעל הבמה הוא חמישה מטרים. המרחק לרוחב זהה ובכיוון השני יש שני מרחקים שונים.",
      r`E(y)=\frac{5500(5)}{(5^2+3.5^2+y^2)^{3/2}}`,
      r`E(2.5)\simeq95.85148`,
      r`E(7.5)\simeq30.41692`),
    step("למה כופלים בשתיים?",
      "לכל גוף יש גוף סימטרי במרחק זהה מהנקודה. מחברים את ההארות של ארבעתם.",
      r`E_A=2[E(2.5)+E(7.5)]`,
      r`\simeq252.5368\,lx`));

  add(9, [
    r`\Phi=\textcolor{#1d4e89}{I}\cdot \textcolor{#087066}{\Omega}`,
    r`\Phi=\textcolor{#1d4e89}{5500}\cdot \textcolor{#087066}{2\pi}`,
    r`\approx34557.52\ \mathrm{lm}`
  ], book + "19 · מעוצמת אור לשטף",
    step("מהו תחום ההארה?",
      "כדור שלם מקיף זווית מרחבית של ארבעה פאי סטרדיאן. כאן האור מתפזר באופן אחיד בחצי כדור.",
      r`\Omega=4\pi/2=2\pi\,sr`),
    step("כופלים בזווית המרחבית",
      "בעוצמה אחידה השטף לכל סטרדיאן קבוע. לכן אפשר לכפול ישירות לקבלת השטף של גוף אחד.",
      r`I=\Phi/\Omega`,
      r`\Phi=5500(2\pi)=34557.52\,lm`));

  add(9, [
    r`P_1=\frac{\textcolor{#1d4e89}{\Phi}}{\textcolor{#087066}{\eta_{\rm lum}}}`,
    r`P_1=\frac{\textcolor{#1d4e89}{34557.52}}{\textcolor{#087066}{175}}`
  ], book + "19 · משטף להספק חשמלי",
    step("מה פירוש הנתון?",
      "כל ואט מספק 175 לומן. מחלקים את השטף במספר הלומנים לוואט.",
      r`\eta_{\rm lum}=\Phi/P_1`,
      r`P_1=34557.52/175\simeq197.47\,W`),
    step("כמה גופים פועלים?",
      "לארבעת הגופים המקוריים מכפילים בארבע לפני עיגול.",
      r`P=4P_1\simeq789.89\,W`));

  add(9, [
    r`E_{\rm add}=(3-1)\textcolor{#1d4e89}{E_A}`,
    r`E_{\rm add}=(3-1)\textcolor{#1d4e89}{252.5368}`,
    r`=505.0736\ \mathrm{lx}`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 10 · תוספת ההארה הנדרשת",
    step("מה היעד?",
      "ההארה הכוללת צריכה להיות פי שלושה מהמצב ההתחלתי. הגופים הקיימים ממשיכים להאיר.",
      r`E_A+E_{\rm add}=3E_A`),
    step("מחסרים את הקיים",
      "הגוף הנוסף צריך לספק רק את ההפרש.",
      r`E_{\rm add}=2E_A=2(252.5368)`,
      r`=505.0736\,lx`));

  add(9, [
    r`E_{\rm add}=\frac{Ih}{(h^2+r^2)^{3/2}}`,
    r`r=\sqrt{\left(\frac{\textcolor{#1d4e89}{I}\cdot \textcolor{#087066}{h}}{\textcolor{#733b94}{E_{\rm add}}}\right)^{2/3}-\textcolor{#087066}{h}^2}`,
    r`r=\sqrt{\left(\frac{\textcolor{#1d4e89}{5500}\cdot \textcolor{#087066}{2.5}}{\textcolor{#733b94}{505.0736}}\right)^{2/3}-\textcolor{#087066}{2.5}^2}`
  ], book + "19 · בידוד המרחק האופקי",
    step("איך מבטלים את החזקה?",
      "הגובה נמדד מעל הבמה. מעבירים את המכנה אגף ומעלים את שני האגפים בחזקה ההופכית. מכפלת החזקות שווה לאחת.",
      r`h=3.5-1=2.5\,m`,
      r`(h^2+r^2)^{3/2}=Ih/E_{\rm add}`,
      r`h^2+r^2=(Ih/E_{\rm add})^{2/3}`),
    step("מחסרים ורק אז מוציאים שורש",
      "לוקחים את השורש החיובי כי מחפשים מרחק. במחשבון מקיפים את המעריך כולו בסוגריים.",
      r`r^2=\left(\frac{5500(2.5)}{505.0736}\right)^{2/3}-2.5^2`,
      r`r\simeq1.67322\,m`));

  add(9, [
    r`L=\textcolor{#1d4e89}{d_A}-\textcolor{#087066}{r}`,
    r`L=\textcolor{#1d4e89}{12.5}-\textcolor{#087066}{1.67322}`,
    r`\approx10.83\ \mathrm m`
  ], "שאלון 97162, קיץ 2024 מועד א׳, עמ׳ 10 · קריאת המידה מהקיר בשרטוט",
    step("מאיזה קיר מודדים?",
      "הנקודה נמצאת במרחק שניים וחצי מטרים מהקיר הנגדי. כדי למדוד מהקיר התחתון מחסרים מהאורך הכולל.",
      r`d_A=15-2.5=12.5\,m`),
    step("למה מחסרים שוב?",
      "לפי מיקום הגוף בשרטוט הוא בין הקיר התחתון לנקודה. המרחק מהקיר ועוד המרחק לנקודה משלימים יחד את המרחק שחישבנו.",
      r`L+r=d_A`,
      r`L=12.5-1.67322\simeq10.83\,m`));

  add(9, [
    r`I=\frac{\mathrm d\Phi}{\mathrm d\Omega},\qquad1\ \mathrm{cd}=1\ \mathrm{lm/sr}`,
    r`E=\frac{\mathrm d\Phi}{\mathrm dA},\qquad1\ \mathrm{lx}=1\ \mathrm{lm/m^2}`
  ], book + "19 · ההבדל בין קנדלה ללוקס",
    step("מה יוצא מהמקור בכיוון מסוים?",
      "מחלקים את השטף שיוצא לתחום זוויתי קטן בגודל הזווית המרחבית. האות הקטנה לפני הסימן מציינת חלק זעיר.",
      r`I=\frac{d\Phi}{d\Omega},\quad cd=lm/sr`),
    step("מה מגיע לבמה?",
      "מחלקים את השטף שמתקבל על חלק קטן מהמשטח בשטחו. לכן אותה מנורה יכולה לתת הארה שונה בנקודות שונות.",
      r`E=\frac{d\Phi}{dA},\quad lx=lm/m^2`));

  return papers;
}
