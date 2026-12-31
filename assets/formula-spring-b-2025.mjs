import { reformProofs } from './formula-spring-b-reform-2025.mjs?v=fault9';

// Share proofs between the two versions only where the examples also match. Use the stable
// question ID so reordering steps cannot attach a proof to a different formula.
export function springBProofs({key, book, rules, card, step, phase, current, percent, voltageDrop}) {
  const r = String.raw;
  // Label the same sides as the derivation. Use no IDs so a diagram can
  // appear in several disclosures and in the dialog on the same page.
  const sketch = (label, height, shapes) =>
    '<svg role="img" aria-label="'+label+'" viewBox="0 0 300 '+height+'" dir="ltr" '+
    'style="display:block;width:100%;max-width:19rem;margin:.8rem auto;height:auto" '+
    'fill="currentColor" font-size="16" text-anchor="middle">'+shapes+'</svg>';
  const light = sketch('הזווית נמדדת בין הגובה האנכי לקרן האור. המרחק האופקי מול הזווית.',174,
    '<path d="M64 20V140H244" fill="none" stroke="currentColor" stroke-width="2"/>'+
    '<path d="M64 127H77V140M64 58A38 38 0 0 0 95.62 41.08" fill="none" stroke="currentColor"/>'+
    '<path d="M64 20L244 140" stroke="var(--amber)" stroke-width="3"/>'+
    '<circle cx="64" cy="20" r="7" fill="var(--amber)"/><circle cx="244" cy="140" r="4"/>'+
    '<text x="47" y="88">h</text><text x="154" y="161">d</text>'+
    '<text x="164" y="71">r</text><text x="90" y="73">α</text>');
  const impedance = sketch('משולש העכבה. ההתנגדות אופקית, ההיגב ההשראתי אנכי וגודל העכבה הוא היתר.',162,
    '<path d="M42 127H244V23M231 127V114H244" fill="none" stroke="currentColor" stroke-width="2"/>'+
    '<path d="M42 127L244 23" stroke="var(--teal)" stroke-width="3"/>'+
    '<text x="143" y="149">R</text><text x="263" y="81">X</text><text x="131" y="62">|Z|</text>');
  const ring = sketch('הטבעת פרושה משמאל לימין. שני הקצוות הם אותה הזנה. מימין לעומס הראשון נשארים 645 מטר. התרשים סכמטי.',117,
    '<path d="M18 52H65" stroke="currentColor" stroke-width="3"/>'+
    '<path d="M65 52H282M65 73V81H282V73" stroke="var(--teal)" stroke-width="3" fill="none"/>'+
    [18,65,145,172,246,282].map((x,i)=>'<circle cx="'+x+'" cy="52" r="4"/><text x="'+x+'" y="24">'+'OABCDO'[i]+'</text>').join('')+
    '<text direction="ltr" x="41" y="79">15 m</text><text direction="ltr" x="173" y="105" fill="var(--teal)">645 m</text>');

  const byQuestion = new Map();
  function add(lines, proof) {
    for (const [question, tex] of lines) {
      const id = '2025-spring-b-' + question;
      if (!byQuestion.has(id)) byQuestion.set(id, new Map());
      byQuestion.get(id).set(key(tex), proof);
    }
  }

  add([
    [3, r`U_{\rm in}=\sqrt3\,U_{ph}`]
  ], phase);

  add([
    [2, r`\begin{gathered}\Delta U_\%=\frac{\Delta U}{U}\cdot100\\\Delta U_{\max}=U_n\frac{\Delta U_{\%}}{100}\end{gathered}`],
    [2, r`\Delta U_{\max}=400\cdot\frac{4}{100}=16\ \mathrm V`],
    [2, r`\begin{gathered}\Delta U_\%=\frac{\Delta U}{U}\cdot100\\\Delta U_{\%}=\frac{12.321}{400}\cdot100\approx3.08\%<4\%\end{gathered}`]
  ], percent);

  add([
    [2, r`\begin{gathered}\Delta U_a=\frac{P_{AB}\cdot R}{U_n},\quad\Delta U_r=\frac{Q_{AB}\cdot X}{U_n}\\\Delta U_{AB}\approx\frac{P_{AB}R+Q_{AB}X}{U_n}\end{gathered}`],
    [2, r`\Delta U_{AB}\approx\frac{\begin{gathered}61422\cdot0.0738916\\{}+(-3526)\cdot0.03\end{gathered}}{400}`],
    [2, r`\Delta U_{AB}\approx11.082\ \mathrm V`],
    [2, r`\Delta U_{OA}\approx\frac{\begin{gathered}(107422)\cdot0.0036946\\{}+(11593)\cdot0.0015\end{gathered}}{400}`],
    [2, r`\Delta U_{OA}\approx 1.036\ \mathrm V`],
    [2, r`\Delta U_{BC}\approx\frac{\begin{gathered}(-4028)\cdot0.0073892\\{}+(37036)\cdot0.003\end{gathered}}{400}`],
    [2, r`\Delta U_{BC}\approx 0.203\ \mathrm V`],
    [2, r`\Delta U_{CD}\approx\frac{\begin{gathered}(-60562)\cdot0.0738916\\{}+(1999)\cdot0.03\end{gathered}}{400}`],
    [2, r`\Delta U_{CD}\approx -11.038\ \mathrm V`],
    [2, r`\Delta U_{DO}\approx\frac{\begin{gathered}(-116562)\cdot0.0036946\\{}+(-55132)\cdot0.0015\end{gathered}}{400}`],
    [2, r`\Delta U_{DO}\approx -1.283\ \mathrm V`]
  ], voltageDrop('2025-spring-b-2'));

  const maxCurrent = r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
  const chargeSource = book + "20 · זרם מרבי ברשת תלת־מופעית";
  const balanced = step("באיזה שבר משתמשים?",
    "כשנתון הספק פעיל בוואט מציבים בשבר הראשון עם מקדם ההספק. השבר השני מיועד להספק מדומה בוולט־אמפר. בשניהם מציבים מתח קווי של 400 וולט בהנחת איזון.",
    maxCurrent);
  add([
    [1, maxCurrent]
  ], card(chargeSource, balanced +
    step("איזה עומס מחשבים?",
      "במעגל העמדה מחשבים את זרם העבודה בטעינה מלאה. בבדיקת החיבור הראשי משתמשים בסכום הביקושים של כל הבית מטבלה א׳.",
      r`P_{\rm EV}=22\cdot1000=22000\ \mathrm W`,
      r`P_{\rm house}=23.15\cdot1000=23150\ \mathrm W`)));

  add([
    [1, r`I_B=\frac{22000}{\sqrt3\cdot400\cdot0.95}\approx 33.43\ \mathrm A`]
  ], card(chargeSource, balanced +
    step("מציבים את ההספק המלא של העמדה",
      "הכבל צריך לשאת את כל הספק העמדה. ממירים מקילוואט לוואט ומחלקים במכפלה שבמכנה.",
      r`22\cdot1000=22000\ \mathrm W`,
      r`I_B=\frac{22000}{\sqrt3\cdot400\cdot0.95}\approx 33.43\ \mathrm A`)));

  add([
    [1, r`I_B=\frac{23150}{\sqrt3\cdot400\cdot0.95}\approx 35.17\ \mathrm A`]
  ], card(chargeSource, balanced +
    step("בודקים את הביקוש לפי הטבלה",
      "יתר הצרכנים תורמים 18.75 קילוואט. מוסיפים את חלקה של העמדה לפי מקדם ההתלכדות. משווים את הזרם ל־40 אמפר למופע.",
      r`18.75+22\cdot0.2=23.15\ \mathrm{kW}`,
      r`I_B=\frac{23150}{\sqrt3\cdot400\cdot0.95}\approx 35.17\ \mathrm A`)));

  add([
    [1, r`\begin{gathered}P_{\rm full}=23.15-4.4+22\\{}=40.75\ \mathrm{kW}\end{gathered}`]
  ], card("טבלה א׳ בשאלה · תרחיש טעינה מלאה",
    step("מה כבר נכלל בסכום?",
      "בסכום שחושב עם המקדמים נכלל חלק מההספק של העמדה. מפחיתים אותו תחילה.",
      r`23.15-22\cdot0.2=18.75\ \mathrm{kW}`) +
    step("מוסיפים את מלוא ההספק",
      "יתר הצרכנים נשארים באותו ביקוש. כך הספק העמדה נספר פעם אחת.",
      r`18.75+22=40.75\ \mathrm{kW}`)));

  add([
    [1, r`\begin{gathered}I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}\\I_{\rm full}=\frac{40750}{\sqrt3\cdot400\cdot0.95}\\{}\approx61.91\ \mathrm A\end{gathered}`]
  ], card(chargeSource, balanced +
    step("משווים באותו מתח ובאותו מקדם הספק",
      "בטבלה די בחיבור הקיים בהנחת איזון. בתרחיש הנוסף של טעינה מלאה באותו ביקוש של יתר הבית, הזרם גבוה מדירוג החיבור.",
      r`40.75\cdot1000=40750\ \mathrm W`,
      r`I_{\rm full}=\frac{40750}{\sqrt3\cdot400\cdot0.95}\approx61.91\ \mathrm A`)));

  add([
    [1, r`\begin{gathered}I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}\\Z_s=|Z_L+Z_E|\\I_{\rm lim}\cdot Z_{\rm lim}=U_{ph}\\Z_{\rm lim}=\frac{U_{ph}}{I_{\rm lim}}\end{gathered}`],
    [1, r`Z_{\rm lim}\approx\frac{230}{200}=1.15\ \Omega`]
  ], card(book+"11 · קצר חד־מופעי לאדמה · איור 1 בשאלה",
    step("מזהים את הלולאה",
      "במונה מתח המופע. במכנה סכום עכבות המופע והחזרה. להשוואה עם גודל הזרם באיור משתמשים בגודל של סכום העכבות.",
      r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,
      r`Z_s=|Z_L+Z_E|`) +
    step("מבודדים את העכבה בגבול",
      "כופלים בעכבה ומחלקים בזרם. מציבים את מתח המופע מהטבלה וכ־200 אמפר מקריאת האיור. עכבה קטנה יותר תגדיל את הזרם אל אזור החפיפה.",
      r`I_{\rm lim}\cdot Z_{\rm lim}=U_{ph}`,
      r`Z_{\rm lim}=\frac{U_{ph}}{I_{\rm lim}}\approx\frac{230}{200}=1.15\ \Omega`)));

  add([
    [1, r`\begin{gathered}I_z^\prime=I_z\cdot C_2\cdot C_3\\I_n\le I_z^\prime\\I_{z,\min}=\frac{I_n}{C_2\cdot C_3}\end{gathered}`],
    [1, r`I_{z,\min}=\frac{40}{0.91\cdot 1}\approx43.96\ \mathrm A`]
  ], card(rules + " · טבלאות 2 ו־3 בעמ׳ 381",
    step("מתקנים את הזרם מהטבלה",
      "לכבל יחיד באדמה כופלים את זרם הטבלה בשני מקדמים. בטבלה 2 בשורת 40 מעלות ובעמודת בידוד 90 מעלות מתקבל 0.91. בטבלה 3 מחפשים בשורה העליונה את הערך <bdi>2.5 K·m/W</bdi> להתנגדות התרמית הסגולית של הקרקע. מתחתיו קוראים מקדם 1. האותיות של מקדמי התיקון ליד כותרות הטבלאות נוספו בכתב יד.",
      r`I'_z=I_z C_2 C_3`) +
    step("למה מחלקים כשמחפשים חתך?",
      "אחרי ההפחתה הכבל עדיין צריך לשאת את זרם המא״ז. מחלקים בשני המקדמים החיוביים ומקבלים סף לחיפוש בטבלה 90.6 בעמ׳ 394, בעמודת נחושת תלת־מופעית.",
      r`I_n\le I_z C_2 C_3`,
      r`I_z\ge\frac{I_n}{C_2 C_3}`,
      r`I_{z,\min}=\frac{40}{0.91\cdot1}\approx43.96\,A`)));

  add([
    [1, r`I_B\le I_n\le I_z^{\prime}`],
    [1, r`33.43\le40\le51.87\ \mathrm A`]
  ], card(rules + " · תקנה 6(א)(1), עמ׳ 372",
    step("מה בודקים משני הצדדים?",
      "זרם העבודה צריך להתאים למא״ז. גם הזרם הנקוב של המא״ז צריך להתאים לכבל אחרי תיקון תנאי ההתקנה.",
      r`I_B\le I_n\qquad I_n\le I'_z`) +
    step("מצרפים את שני התנאים",
      "בטבלה 90.6 בעמ׳ 394, נחושת תלת־מופעית, שורת 10 ממ״ר נותנת 57 אמפר. מתקנים ומשווים.",
      r`I'_z=57\cdot0.91\cdot1=51.87\,A`,
      r`33.43\le40\le51.87`)));

  add([
    [1, r`\begin{gathered}I_2\le1.45\cdot I_z^\prime\\I_2=1.45\cdot I_n\end{gathered}`],
    [1, r`\begin{gathered}I_2=1.45\cdot40=58\ \mathrm A\\1.45\cdot51.87\approx75.21\ \mathrm A\\58\le75.21\ \mathrm A\end{gathered}`]
  ], card(rules + " · תקנה 6(א)(2) וטבלת זרם הבדיקה בעמ׳ 372–373",
    step("למה מופיע אותו מספר פעמיים?",
      "עבור האגף השמאלי קוראים בשורת מא״ז בטבלה בעמ׳ 373 את המכפיל של הזרם הנקוב. בצד ימין תקנה 6(א)(2) קובעת את הגבול לפי הזרם המותר המתוקן בכבל.",
      r`I_2=1.45I_n`,
      r`I_2\le1.45I'_z`) +
    step("מציבים כל זרם במקום שלו",
      "כאן שני המקדמים שווים ולכן אפשר גם לצמצם אותם. במפסק מסוג אחר צריך לקרוא מחדש את השורה המתאימה.",
      r`1.45\cdot40\le1.45\cdot51.87`,
      r`58\le75.21`)));

  add([
    [1, r`A_{PE}=A_{ph}`],
    [1, r`A_{PE}=10\ \mathrm{mm^2}`]
  ], card("תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1000 וולט), תקנה 25(ד), עמ׳ 130",
    step("בוחרים שורה לפי חתך המופע",
      "מוליך ההגנה נמצא באותו כבל ושני המוליכים מנחושת. בעמודה הימנית של הטבלה בוחרים בשורת נחושת מ־1.5 עד 16 ממ״ר כולל.",
      r`A_{ph}=10\,\mathrm{mm^2}`) +
    step("קוראים את העמודה השמאלית",
      "בשורה הזאת החתך המזערי של מוליך ההגנה שווה לחתך המופע. בחתכים גדולים יותר קוראים את השורה המתאימה מחדש.",
      r`A_{PE,\min}=A_{ph}=10\,\mathrm{mm^2}`)));

  add([
    ['reform-1', r`I_k=\frac{U_{ph}}{Z_s}\quad\Rightarrow\quad Z_s=\frac{U_{ph}}{I_k}`]
  ], card("חוק אוהם · איור 1 בשאלה · קריאה מקורבת של גבול הסלקטיביות",
    step("איזה מתח דוחף את זרם התקלה?",
      "בתקלה בין מופע לגוף משתמשים במתח המופע. מחלקים אותו בגודל עכבת לולאת התקלה.",
      r`I=\frac{U_{ph}}{|Z|}`) +
    step("מבודדים את העכבה בנקודת המפגש",
      "כופלים בעכבה ומחלקים בזרם. באיור קוראים כ־200 אמפר בתחילת החפיפה. עכבה קטנה יותר תגדיל את הזרם. תנאי הניתוק הבטוח דורש בדיקה נפרדת.",
      r`I|Z|=U_{ph}`,
      r`|Z|_{\rm lim}=\frac{230}{200}=1.15\,\Omega`)));

  add([
    ['reform-2', r`\varphi_C=-\cos^{-1}(0.88)=-28.358^\circ`],
    ['reform-2', r`\varphi_D=\cos^{-1}(0.92)=23.074^\circ`],
    ['reform-2', r`P=S\cos\varphi,\quad Q=S\sin\varphi`],
    ['reform-3', r`P=S\cos\varphi,\qquad Q=S\sin\varphi`],
    ['reform-9', r`\varphi=\cos^{-1}(PF),\quad \underline S=P+jQ`],
    ['reform-9', r`P=S\cos\varphi,\quad Q=S\sin\varphi`],
    ['reform-9', r`\underline S_1=360\angle\cos^{-1}(0.85)`],
    [9, r`\underline S=S\angle\cos^{-1}(\cos\varphi)=P+jQ`]
  ], card(book + "3, 6 · משולש ההספקים והצגה קוטבית",
    step("מוצאים את גודל הזווית",
      "ההספק הפעיל הוא הניצב שליד הזווית וגודל ההספק המדומה הוא היתר. מוצאים את הזווית בקוסינוס הפוך כשהמחשבון במצב מעלות.",
      r`\mathrm{PF}=\frac{P}{|S|}=\cos\varphi`,
      r`|\varphi|=\cos^{-1}(\mathrm{PF})`) +
    step("בוחרים סימן לפי סוג העומס",
      "לעומס השראתי זווית חיובית ולעומס קיבולי שלילית. על הציר האופקי מתקבל ההספק הפעיל ועל האנכי התגובתי. הסימן של הזווית קובע את הסימן של הרכיב התגובתי.",
      r`P=|S|\cos\varphi\qquad Q=|S|\sin\varphi`,
      r`\underline S=|S|\angle\varphi=P+jQ`)));

  add([
    [2, r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\\mathrm{PF}=\cos\varphi,\quad|\varphi|=\cos^{-1}(\mathrm{PF})\end{gathered}`],
    [2, r`\begin{gathered}S=P+jQ=|S|\angle\varphi\\P=|S|\cos\varphi,\quad Q=|S|\sin\varphi\end{gathered}`],
    [2, r`S_A\approx 48.4211\angle(\cos^{-1}0.95)\ \mathrm{kVA}`],
    [2, r`S_A\approx 48.4211\mathopen{\angle}\underline{\quad 18.195^\circ\,}\ \mathrm{kVA}`],
    [2, r`|S_B|=77\ \mathrm{kVA}`],
    [2, r`S_B=77.0000\angle(-\cos^{-1}0.85)\ \mathrm{kVA}`],
    [2, r`S_B\approx 77.0000\mathopen{\angle}\underline{\quad -31.788^\circ\,}\ \mathrm{kVA}`],
    [2, r`S_C\approx 66.5108\angle(\cos^{-1}0.85)\ \mathrm{kVA}`],
    [2, r`S_C\approx 66.5108\mathopen{\angle}\underline{\quad 31.788^\circ\,}\ \mathrm{kVA}`],
    [2, r`S_D=80.0000\angle(\cos^{-1}0.7)\ \mathrm{kVA}`],
    [2, r`S_D\approx 80.0000\mathopen{\angle}\underline{\quad 45.573^\circ\,}\ \mathrm{kVA}`]
  ], card(book + "6 · הספקים והזווית של ההספק המרוכב",
    step("מוצאים את גודל ההספק ואת גודל הזווית",
      "לפי הנתון בוחרים את השבר עם ההספק הפעיל או את השבר עם ההספק התגובתי. בעומס B הגודל כבר נתון. מעבירים את המחשבון למעלות ומוצאים את גודל הזווית לפי מקדם ההספק.",
      r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
      r`|\varphi|=\cos^{-1}(\mathrm{PF})`) +
    step("קובעים את הסימן לפי הצרכן",
      "בעומס קיבולי ההספק התגובתי שלילי. מציבים זווית שלילית ב־B וחיובית בשלושת העומסים ההשראתיים. החלק הממשי והמדומה הם ההיטלים על שני הצירים.",
      r`S=|S|\angle\varphi=P+jQ`,
      r`P=|S|\cos\varphi,\quad Q=|S|\sin\varphi`,
      r`\varphi_B=-\cos^{-1}(0.85)\approx-31.788^\circ`,
      r`S_B\approx65.45-j40.5623\ \mathrm{kVA}`)));

  add([
    [2, r`|S_A|=\frac{P_A}{\cos\varphi_A}=\frac{46}{0.95}\ \mathrm{kVA}`],
    [2, r`|S_D|=\frac{P_D}{\cos\varphi_D}=\frac{56}{0.7}\ \mathrm{kVA}`]
  ], card(book + "6 · ההספקים בעומסים A ו־D",
    step("מזהים מה ידוע",
      "נתון ההספק הפעיל. בוחרים בשבר עם הקוסינוס ומסתכלים על גודל ההספק.",
      r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
      r`P=|S|\cos\varphi`) +
    step("מחלקים במקדם ההספק",
      "כשהמקדם קטן מאחת מתקבל גודל גדול יותר מההספק הפעיל. כך אפשר לבדוק את כיוון הפעולה.",
      r`|S|=\frac{P}{\cos\varphi}`,
      r`|S_A|=\frac{46}{0.95}\approx48.42\,\mathrm{kVA}`,
      r`|S_D|=\frac{56}{0.7}=80\,\mathrm{kVA}`)));

  add([
    [2, r`\begin{gathered}I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}\\I_C=\frac{|S_C|}{\sqrt3\cdot U_n}\\|S_C|=\sqrt3\,U_n\,I_C=\sqrt3\cdot0.4\cdot96\ \mathrm{kVA}\end{gathered}`]
  ], card(book + "20 · פרק 7 · הקשר בין הזרם להספק התלת־מופעי",
    step("בוחרים בשבר הימני",
      "מיישמים את הקשר עבור זרם הקו של עומס C. גודל ההספק המדומה כבר כולל את הרכיב התגובתי. כופלים בשורש שלוש ובמתח הקווי.",
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
      r`I_C=\frac{|S_C|}{\sqrt3\cdot U_n}`,
      r`|S_C|=\sqrt3\cdot U_n\cdot I_C`) +
    step("מציבים ביחידות מתאימות",
      "מתח בקילו־וולט כפול זרם באמפר נותן הספק בקילו־וולט־אמפר. לחלופין מציבים 400 וולט ומחלקים את התוצאה באלף.",
      r`400\ \mathrm V=0.4\ \mathrm{kV}`,
      r`|S_C|=\sqrt3\cdot0.4\cdot96\approx66.51\,\mathrm{kVA}`)));

  add([
    [2, r`\begin{gathered}\overline I_{U1}=\frac{\begin{gathered}\overline I_A(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B(l_{BC}+l_{CU2})+\overline I_C l_{CU2}\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0\\I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\\{}=\frac{400-400}{\sqrt3\cdot Z_\Sigma}=0\ \mathrm A\\P_{OA}=\frac{\begin{gathered}P_A l_A+P_B l_B\\{}+P_C l_C+P_D l_D\end{gathered}}{L}\end{gathered}`],
    [2, r`P_{OA}\approx \frac{\begin{gathered}46\cdot645+65.45\cdot345\\{}+56.5341\cdot315+56\cdot15\end{gathered}}{660}`],
    [2, r`P_{OA}\approx 107.422\ \mathrm{kW}`],
    [2, r`Q_{OA}=\frac{\begin{gathered}Q_A l_A+Q_B l_B\\{}+Q_C l_C+Q_D l_D\end{gathered}}{L}`],
    [2, r`Q_{OA}\approx \frac{\begin{gathered}15.1195\cdot645+(-40.5623)\cdot345\\{}+35.0367\cdot315+57.1314\cdot15\end{gathered}}{660}`],
    [2, r`Q_{OA}\approx 11.593\ \mathrm{kvar}`]
  ], card(book + "8 · פיתוח מנוסחת שתי הזנות בחתך אחיד · עמ׳ 4 ו־6 להספק מרוכב",
    step("משתמשים בשורת האורכים מהנוסחאון",
      "בדוגמת המקור יש שלושה עומסים ומוליכים מאותו חומר ובאותו חתך. האורך ליד כל זרם במונה מתחיל בעומס שלו ומסתיים בקצה הנגדי.",
      r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B(l_{BC}+l_{CU2})+\overline I_C l_{CU2}\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
      r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\\{}=\frac{400-400}{\sqrt3\cdot Z_\Sigma}=0\ \mathrm A\end{gathered}`) +
    step("פותחים את הטבעת בנקודת ההזנה",
      "שני הקצוות הם אותה נקודה ולכן מתחיהם שווים וזרם ההשוואה אפס. לעומס אחד יש שני נתיבים. נסמן את הזרם הכולל באות I. הזרם מימין הוא מה שנשאר אחרי שמחסרים את הזרם משמאל. מפל המתח בשני הנתיבים שווה.",
      r`I_{L} Z_{L}=(I-I_{L}) Z_{R}`,
      r`I_L(Z_L+Z_R)=I Z_R`) +
    step("למה משתמשים באורך מהצד השני?",
      "מחלקים בסכום העכבות. האות L באינדקס מסמנת שמאל והאות R מסמנת ימין. כשהעכבה למטר אחידה, היא מופיעה במונה ובמכנה ומצטמצמת. במכנה נשאר האורך הכולל של הטבעת.",
      r`I_L=I\frac{Z_R}{Z_L+Z_R}`,
      r`I_L=I\frac{z\,l_R}{z(l_L+l_R)}=I\frac{l_R}{L}`) +
    step("למה מכפילים את העומס הקרוב דווקא ב־645 מטר?",
      "אורך הטבעת הוא 660 מטר. אל A יש 15 מטר משמאל, לכן נשארים 645 מימין. רוב העומס מוזן בדרך הקצרה. חוזרים על אותה מדידה לכל נקודה." + ring,
      r`l_A=660-15=645`,
      r`l_B=345,\quad l_C=315,\quad l_D=15`) +
    step("עוברים מזרמים להספקים",
      "מניחים מתח אחיד בקירוב ומזניחים הפסדים. כדי לקבל הספק תלת־מופעי כופלים את הצמוד של זרם המופע במתח המופע ובשלוש. הכוכבית מסמנת צמוד מרוכב. יחס האורכים ממשי ולכן נשאר זהה גם אחרי הצמדה. מחברים את תרומות ארבעת העומסים בנפרד לכל רכיב, עם הסימנים שלו.",
      r`S=U\cdot I^*`,
      r`\begin{gathered}S=U_{phA}I^*_{phA}+U_{phB}I^*_{phB}\\{}+U_{phC}I^*_{phC}\end{gathered}`,
      r`\underline S=3\underline U_{ph}\underline I^*`,
      r`P_{OA}=\frac{\sum_i P_i l_i}{L}\qquad Q_{OA}=\frac{\sum_i Q_i l_i}{L}`)));

  add([
    ['reform-2', r`\underline S_{AB}=\underline S_{OA}-\underline S_A`],
    [2, r`S_{AB}=S_{OA}-S_A`],
    [2, r`\begin{gathered}S_{AB}\approx (107.422+11.5934i)\\{}-(46+15.1195i)\end{gathered}`],
    [2, r`S_{AB}\approx61.422-3.526i\ \mathrm{kVA}`],
    [2, r`S_{BC}=S_{AB}-S_B`],
    [2, r`S_{CD}=S_{BC}-S_C`],
    [2, r`S_{DO}=S_{CD}-S_D`]
  ], card("מאזן הספקים בצומת · איור 2 · בהזנחת הפסדי הקו",
    step("עוקבים אחרי החצים",
      "בכל צומת ההספק שמגיע בכיוון המסומן מתחלק לעומס המקומי ולהמשך הקו. לדוגמה בצומת הראשון מתקבל מאזן כזה.",
      r`S_{OA}=S_A+S_{AB}`) +
    step("מחסרים את העומס המקומי",
      "מחסרים בנפרד את הרכיב הפעיל ואת התגובתי. תוצאה שלילית מלמדת שהרכיב זורם הפוך לחץ. בעומס קיבולי מחסרים ערך תגובתי שלילי ולכן הרכיב הזה גדל.",
      r`S_{AB}=S_{OA}-S_A`,
      r`S_{BC}=S_{AB}-S_B`,
      r`S_{CD}=S_{BC}-S_C\qquad S_{DO}=S_{CD}-S_D`)));

  add([
    [2, r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`],
    [2, r`\Delta U_r\approx \frac{0.1}{1000\cdot400}\left(\begin{gathered}11593\cdot15\\{}+(-3526)\cdot300\\{}+37036\cdot30\end{gathered}\right)`],
    [2, r`\Delta U_r\approx0.0568\ \mathrm V`]
  ], card(book + "7 · מפל מתח בוולטים · תלת־מופעי · הספקי קטעים",
    step("בוחרים בשתי העמודות של השורה התחתונה",
      "מחשבים תחילה את החלק הריאקטיבי. הוא תלוי בהיגב ליחידת אורך, בהספקים התגובתיים ובאורכים. בשאלה הוא אינו תלוי בחתך.",
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{1}^{n}P_i\cdot l_i`,
      r`\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{1}^{n}Q_i\cdot l_i`) +
    step("מתאימים את האורכים ואת ההספקים",
      "האורך במטרים וההיגב באוהם לקילומטר, ולכן מחלקים באלף. את ההספקים מעבירים מקילוואר לוואר. עד C כלולים OA, AB ו־BC. לרכיב של AB סימן שלילי.",
      r`Q_{\mathrm{var}}=1000Q_{\mathrm{kvar}}`,
      r`\Delta U_r\approx \frac{0.1}{1000\cdot400}\left(\begin{gathered}11593\cdot15\\{}+(-3526)\cdot300\\{}+37036\cdot30\end{gathered}\right)`,
      r`\Delta U_r\approx0.0568\ \mathrm V`)));

  add([
    [2, r`\Delta U_{a,\rm lim}=\Delta U_{\max}-\Delta U_r`],
    [2, r`\Delta U_{a,\rm lim}\approx16-0.0568=15.9432\ \mathrm V`]
  ], card(book + "7 · מפל מתח בוולטים",
    step("מחברים את התרומות",
      "החלק הפעיל נובע מההתנגדות והחלק התגובתי מההיגב. בגבול המותר הסכום שווה ל־16 וולט.",
      r`\Delta U=\Delta U_a+\Delta U_r`,
      r`\Delta U_{\max}=\Delta U_{a,\rm lim}+\Delta U_r`) +
    step("מחסרים את מה שכבר נוצל",
      "ההיגב תורם כאן מפל חיובי קטן. מה שנשאר הוא הגבול של הרכיב האקטיבי.",
      r`\Delta U_{a,\rm lim}=\Delta U_{\max}-\Delta U_r`,
      r`\Delta U_{a,\rm lim}\approx16-0.0568=15.9432\ \mathrm V`)));

  add([
    [2, r`\begin{gathered}\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{1}^{n}P_i\cdot l_i\\A\cdot U_n\cdot\Delta U_{a,\rm lim}=\rho\sum_{1}^{n}P_i\cdot l_i\\A_{\min}=\frac{\rho\sum_{1}^{n}P_i\cdot l_i}{U_n\cdot\Delta U_{a,\rm lim}}\end{gathered}`],
    [2, r`A_{\min}\approx\frac{\begin{gathered}107422\cdot15+61422\cdot300\\{}+(-4028)\cdot30\end{gathered}}{58\cdot400\cdot15.9432}`],
    [2, r`A_{\min}\approx53.85\ \mathrm{mm^2}`]
  ], card(book + "7 · מפל מתח בוולטים · תלת־מופעי · הספקי קטעים · העמודה האקטיבית",
    step("משאירים את המתח הקווי במכנה",
      "כופלים את נוסחת המפל הפעיל בחתך ובמתח הקווי. כדי להשאיר את החתך לבדו מחלקים במתח הקווי ובמפל הפעיל המותר.",
      r`\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{1}^{n}P_i\cdot l_i`,
      r`A\cdot U_n\cdot\Delta U_{a,\rm lim}=\rho\sum_{1}^{n}P_i\cdot l_i`,
      r`A_{\min}=\frac{\rho\sum_{1}^{n}P_i\cdot l_i}{U_n\cdot\Delta U_{a,\rm lim}}`) +
    step("בודקים את שלושת הגורמים במכנה",
      "הגורם 58 נובע מההתנגדות הסגולית שבשאלה. 400 וולט הוא המתח הקווי ו־15.9432 וולט הוא המפל הפעיל המותר. במונה מציבים ואט ומטרים עם הסימן של כל קטע.",
      r`A_{\min}\approx\frac{\begin{gathered}107422\cdot15+61422\cdot300\\{}+(-4028)\cdot30\end{gathered}}{58\cdot400\cdot15.9432}`,
      r`A_{\min}\approx53.85\ \mathrm{mm^2}`) +
    step("בדיקה באמצעות נוסחת החתך לפי אחוזים",
      "בראש עמ׳ 7, בשורת רשת תלת־מופעית לפי הספקי קטעים, מציבים את המפל הפעיל באחוזים. שם המתח מופיע בריבוע. בחישוב לפי וולטים נשאר במכנה גורם מתח אחד.",
      r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\sum_{1}^{n}P_i\cdot l_i`,
      r`\Delta U_{a\%}=\frac{\Delta U_a}{U_n}\cdot100`,
      r`\Delta U_{a\%}\approx\frac{15.9432}{400}\cdot100=3.9858`,
      r`A_{\min}\approx\frac{100\cdot19917081.42}{58\cdot3.9858\cdot400^2}\approx53.85\ \mathrm{mm^2}`)));

  add([
    [2, r`R=\frac{\rho l}{A}=\frac{300}{58\cdot70}\approx0.07389\ \Omega`],
    [2, r`X=x_0\frac{l}{1000}=0.1\frac{300}{1000}=0.03\ \Omega`],
    [2, r`R=\frac{15}{58\cdot70},\quad X=0.0001\cdot15`],
    [2, r`R=\frac{30}{58\cdot70},\quad X=0.0001\cdot30`],
    [2, r`R=\frac{300}{58\cdot70},\quad X=0.0001\cdot300`],
    [2, r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\quad X_l=x_0\cdot l\\Z_{\rm m\Omega}=1000\frac{l_{\rm m}}{58A}+j\,0.1l_{\rm m}\end{gathered}`],
    [2, r`Z_1=\frac{1000\cdot15}{58\cdot70}+j\,0.1\cdot15`],
    [2, r`Z_1\approx3.69458+j1.5\ \mathrm{m\Omega}`],
    [2, r`Z_2=\frac{1000\cdot645}{58\cdot70}+j\,0.1\cdot645`],
    [2, r`Z_2\approx158.867+j64.5\ \mathrm{m\Omega}`]
  ], card(book + "7, 13 · עכבת קטע אחד · נתוני הנחושת וההיגב בשאלה 2",
    step("מוצאים התנגדות והיגב באוהם",
      "האורך במטרים והחתך בממ״ר. בשאלה נתון במפורש לנחושת אחד חלקי 58. לכן כאן מציבים 58 במכנה, גם אם זכור לכם הערך 57 מעמ׳ 6. את ההיגב לקילומטר כופלים באורך לאחר המרה לקילומטרים.",
      r`Z_l=R_l+jX_l`,
      r`R_l=r_0\cdot l,\quad X_l=x_0\cdot l`,
      r`R=\frac{\rho l}{A}=\frac{l}{58A}`,
      r`X=x_0\frac{l}{1000}=\frac{0.1l}{1000}`,
      r`Z=R+jX`) +
    step("מתי מופיע כפל באלף?",
      "בחישוב מפל מתח משתמשים באוהם. בחישוב הקצר נוח להציג את אותה עכבה במילי־אוהם. כופלים את שני הרכיבים באלף. בהיגב הכפל מצטמצם עם החלוקה הקודמת.",
      r`Z_{\mathrm{m\Omega}}=1000\frac{l}{58A}+j\,0.1l`)));

  add([
    [2, r`U_C=U_n-\Delta U_{O\to C}`],
    [2, r`U_C\approx400-12.321\approx387.68\ \mathrm V`]
  ], card("הגדרת מפל מתח לאורך מסלול · איור 2",
    step("קובעים את כיוון החישוב",
      "מפל בכל קטע הוא מתח ההתחלה פחות מתח הסוף בקירוב הסקלרי של התרגיל. כשמחברים קטעים, מתחי הביניים מצטמצמים.",
      r`\begin{gathered}\Delta U_{O\to C}=(U_O-U_A)\\{}+(U_A-U_B)+(U_B-U_C)\end{gathered}`,
      r`\Delta U_{O\to C}=U_O-U_C`) +
    step("מבודדים את מתח הקצה",
      "מתח המקור הוא 400 וולט. מפל חיובי מקטין את מתח הקצה ומפל שלילי מעלה אותו.",
      r`U_C=U_O-\Delta U_{O\to C}\approx387.68\,V`)));

  add([
    [2, r`\begin{gathered}Z_k=\frac{Z_1\cdotZ_2}{Z_1+Z_2}\\Z_i=z\cdot l_i,\qquad Z_k=z\cdot\frac{l_1l_2}{l_1+l_2}\end{gathered}`],
    [2, r`Z_k\approx\frac{\begin{gathered}(3.69458+1.5i)\\{}\cdot(158.867+64.5i)\end{gathered}}{\begin{gathered}(3.69458+1.5i)\\{}+(158.867+64.5i)\end{gathered}}`]
  ], card("חוק אוהם וחוק הזרמים בצומת · שני נתיבי הטבעת אל הקצר",
    step("שני הנתיבים נמצאים במקביל",
      "שניהם מתחילים באותו מקור ומסתיימים באותה נקודת קצר. לכן המתח זהה והזרמים מתחברים. משאירים את העכבות כמספרים מרוכבים.",
      r`\frac{U}{Z_k}=\frac{U}{Z_1}+\frac{U}{Z_2}`) +
    step("מחלקים במתח ועושים מכנה משותף",
      "מחברים את שני השברים ואז הופכים את שני האגפים. את גודל העכבה מוצאים רק בסוף.",
      r`\frac1{Z_k}=\frac{Z_2+Z_1}{Z_1Z_2}`,
      r`Z_k=\frac{Z_1Z_2}{Z_1+Z_2}`) +
    step("מוציאים עכבה למטר כגורם משותף",
      "לשני הנתיבים אותו חומר ואותו חתך. אם העכבה למטר זהה, אפשר להשוות בין הנקודות לפי אורך שקול בלבד. בנקודות A ו־D המסלול השקול קצר יותר.",
      r`Z_k=\frac{(zl_1)(zl_2)}{zl_1+zl_2}=z\frac{l_1l_2}{l_1+l_2}`,
      r`l_{A,D}=\frac{15\cdot645}{660}\approx14.659\ \mathrm m`,
      r`l_{B,C}=\frac{315\cdot345}{660}\approx164.659\ \mathrm m`)));

  add([
    [2, r`\begin{gathered}I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_k}\\I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}\end{gathered}`],
    [2, r`I_{k,\max}\approx\frac{1.1\cdot400}{\sqrt3\cdot3.89685}\approx65.19\ \mathrm{kA}`]
  ], card(book + "11 · זרם קצר מתמיד · קצר תלת־מופעי וזרם מרבי",
    step("מבחינים בין מתח נקוב למתח מוגדל",
      "מניחים קצר תלת־מופעי מתכתי ומקור אידאלי. בנוסחאות הזרם מציבים את גודל העכבה למופע. השורה הראשונה מתאימה לחישוב במתח נקוב, ובשורה השנייה כבר כלול מקדם המתח.",
      r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_k}`,
      r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`) +
    step("מציבים בכל אחד מזוגות הנקודות",
      "וולט חלקי מילי־אוהם נותן קילו־אמפר. במחשבון כוללים בסוגריים את שורש שלוש ואת גודל העכבה. העכבה הקטנה יותר נותנת את הזרם הגדול יותר.",
      r`I_{k\max,A,D}\approx\frac{1.1\cdot400}{\sqrt3\cdot3.89685}\approx65.19\ \mathrm{kA}`,
      r`I_{k\max,B,C}\approx\frac{1.1\cdot400}{\sqrt3\cdot43.77156}\approx5.80\ \mathrm{kA}`)));

  add([
    ['reform-2', r`I_{k,\max}=\frac{1.1\cdot U_n}{\sqrt3\,|Z_k|}`],
    ['reform-2', r`I_{k,\max}\approx\frac{1.1\cdot400}{\sqrt3\cdot0.020106}`],
    ['reform-3', r`I_{k3,A}=\frac{1.1\cdot U_n}{\sqrt3\,|Z_A|}`],
    ['reform-3', r`I_{k3,\max}=\frac{1.1U_n}{\sqrt3 Z_1}`],
    ['reform-9', r`I_{k,\max}=\frac{1.1U}{\sqrt3\,\lvert Z_\Sigma\rvert}`],
    ['reform-9', r`I_{k,\max}=\frac{1.1\cdot400}{\sqrt3\cdot6.60099}\approx38.48\ \mathrm{kA}`],
    [3, r`I_{k3,A}=\frac{1.1\cdot U_n}{\sqrt3\,|Z_A|}`],
    [3, r`I_{k,\max,B}=\frac{1.1\,U_n}{\sqrt3\,|Z_B|}`],
    [9, r`I_{k,\max}=\frac{1.1\cdotU_n}{\sqrt3\cdot|Z_k|}`],
    [9, r`I_{k,\max}=\frac{1.1\cdot400}{\sqrt3\cdot6.601}\approx38.484\ \mathrm{kA}`]
  ], card(book + "11 · זרם קצר מתמיד · שורות קצר תלת־מופעי וזרם קצר מקסימלי",
    step("מציירים בראש מופע אחד",
      "בקצר תלת־מופעי סימטרי מספיק לחשב מופע אחד. מחלקים את המתח המופעי בגודל העכבה השקולה עד הקצר. מכאן מגיע שורש שלוש במכנה.",
      r`U_{ph}=\frac{U_n}{\sqrt3}`,
      r`I_{k3}=\frac{U_{ph}}{|Z_k|}=\frac{U_n}{\sqrt3\,|Z_k|}`) +
    step("מתי כופלים ב־1.1?",
      "לפי שיטת הקורס, כשאין הוראה אחרת משתמשים בשורת הזרם המרבי בנוסחאון. מכפילים את המתח הנקוב ב־1.1 פעם אחת. ״מתמיד״ מתאר את הזרם לאחר דעיכת הרכיב החולף. רק בחישוב מפורש במתח נקוב מציבים את המתח ללא המקדם.",
      r`I_{k,\max}=\frac{1.1U_n}{\sqrt3\,|Z_k|}`)));

  add([
    ['reform-3', r`U_{k,LL}=\frac{7.5}{100}\cdot400=30\ \mathrm V`],
    ['reform-3', r`U_{k,ph}=\frac{30}{\sqrt3}=17.32\ \mathrm V`],
    ['reform-7', r`U_{k,ph}=\frac{u_k\%}{100}\cdot U_{ph}`],
    ['reform-9', r`U_{k,ph}=\frac{u_k\%}{100}\frac{U}{\sqrt3}=\frac{6}{100}\frac{400}{\sqrt3}`],
    [3, r`U_{k,ph}=\frac{u_k\%}{100}\cdot\frac{U_n}{\sqrt3}`]
  ], card(book + "3, 12 · משמעות מתח הקצר באחוזים",
    step("מה מודדים בבדיקת קצר?",
      "כשצד אחד מקוצר, המתח הדרוש בצד הנבדק להעברת הזרם הנקוב הוא מתח הקצר. האחוז משווה אותו למתח הנקוב של אותו צד.",
      r`u_k\%=100\frac{U_{k,ph}}{U_{ph}}`) +
    step("עוברים לוולטים למופע",
      "מחלקים במאה וכופלים במתח המופע. אם נתון מתח בין מופעים מחלקים אותו תחילה בשורש שלוש.",
      r`U_{ph}=\frac{U_n}{\sqrt3}`,
      r`U_{k,ph}=\frac{u_k\%}{100}U_{ph}`)));

  add([
    ['reform-3', r`Z_T=\frac{U_{k,ph}}{I_n}=\frac{17.32}{1443.38}`],
    ['reform-7', r`Z_T=\frac{U_{k,ph}}{I_{n,2}}=\frac{415.692}{801.88}`],
    ['reform-9', r`Z_T=\frac{U_{k,ph}}{I_n}=\frac{13.856}{2309.40}`],
    [3, r`|Z_T|=\frac{U_{k,ph}}{I_n}`],
    [9, r`|Z_T|=\frac{u_k\%}{100}\cdot\frac{U_2^2}{S_n}`]
  ], card(book + "3, 12 · פיתוח עכבת השנאי בעזרת הזרם הנקוב וחוק אוהם",
    step("מוצאים קודם את הזרם הנקוב",
      "בוחרים צד אחד של השנאי לכל החישוב. ההספק הנקוב הוא של שלושת המופעים יחד והמתח הנקוב הוא בין מופעים.",
      r`I_n=\frac{S_n}{\sqrt3 U_n}`) +
    step("מפעילים את חוק אוהם",
      "מתח הקצר למופע הוא המתח שמזרים את הזרם הנקוב בבדיקת הקצר. מחלקים את מתח הקצר למופע בזרם הנקוב. כבר כאן אפשר להציב מספרים ולסיים.",
      r`U_{k,ph}=\frac{u_k\%}{100}\frac{U_n}{\sqrt3}`,
      r`|Z_T|=\frac{U_{k,ph}}{I_n}`) +
    step("איך מתקבלת השורה הקצרה בנוסחאון?",
      "חלוקה בשבר היא כפל בהופכי. שורשי השלוש מצטמצמים ושני המתחים מוכפלים. כשחסר מידע על הפסדי הנחושת, בקירוב השראתי בלבד מייחסים את כל הגודל להיגב.",
      r`|Z_T|=\frac{u_k\%}{100}\frac{U_n}{\sqrt3}\frac{\sqrt3 U_n}{S_n}`,
      r`|Z_T|=\frac{u_k\%}{100}\frac{U_n^2}{S_n}`)));

  add([
    ['reform-3', r`P_{Cu}=3I_n^2R_T`],
    ['reform-3', r`R_T=\frac{P_{Cu}}{3I_n^2}=\frac{14700}{3\cdot1443.38^2}`],
    ['reform-9', r`P_{Cu}=3I_n^2R_T`],
    ['reform-9', r`R_T=\frac{14\,000}{3\cdot2309.40^2}=0.000875\ \Omega`],
    [3, r`R_T=\frac{P_{Cu}}{3I_n^2}`],
    [9, r`R_T=\frac{P_{Cu,n}\cdotU_2^2}{S_n^2}`]
  ], card(book + "9, 12 · התנגדות השנאי מהפסדי הנחושת הנקובים",
    step("מתחילים בהפסד של מופע אחד",
      "הפסד החום הוא הזרם בריבוע כפול ההתנגדות השקולה למופע. הפסדי הנחושת הנתונים כוללים שלושה מופעים זהים, לכן מחלקים בשלוש ובריבוע הזרם הנקוב.",
      r`P_{Cu,n}=3I_n^2R_T`,
      r`R_T=\frac{P_{Cu,n}}{3I_n^2}`) +
    step("למה לפעמים אין שלוש בנוסחה?",
      "אפשר לעצור בנוסחה הקודמת. אם מציבים את הזרם לפי ההספק המדומה הנקוב, השורש בריבוע נהיה שלוש ומצטמצם. משתמשים במתח הקווי של הצד שאליו מייחסים את ההתנגדות.",
      r`I_n^2=\left(\frac{S_n}{\sqrt3 U_n}\right)^2=\frac{S_n^2}{3U_n^2}`,
      r`R_T=\frac{P_{Cu,n}}{3\cdot S_n^2/(3U_n^2)}=\frac{P_{Cu,n}U_n^2}{S_n^2}`)));

  add([
    ['reform-3', r`X_T=\sqrt{Z_T^2-R_T^2}`],
    ['reform-9', r`X_T=\sqrt{Z_T^2-R_T^2}`],
    ['reform-9', r`\underline Z_T=R_T+jX_T`],
    [3, r`X_T=\sqrt{|Z_T|^2-R_T^2}`],
    [9, r`X_T=\sqrt{|Z_T|^2-R_T^2}`],
    [9, r`Z_T\approx 0.875+j5.93586\ \mathrm{m\Omega}`]
  ], card(book + "12 · רכיבי עכבת שנאי",
    step("בונים משולש עכבה",
      "ההתנגדות היא הניצב האופקי וההיגב הוא הניצב האנכי. הגודל של העכבה הוא היתר. משתמשים באותה יחידה לשניהם." + impedance,
      r`Z_T=R_T+jX_T`,
      r`|Z_T|^2=R_T^2+X_T^2`) +
    step("מבודדים את ההיגב",
      "מחסרים את ההתנגדות בריבוע משני האגפים ומוציאים שורש. בוחרים את השורש החיובי כי היגב השנאי השראתי.",
      r`X_T^2=|Z_T|^2-R_T^2`,
      r`X_T=\sqrt{|Z_T|^2-R_T^2}`)));

  add([
    [3, r`\Delta U_T\approx\sqrt3\,I_n(R_T\cos\varphi+X_T\sin\varphi)`]
  ], card(book + "21 · ויסות מתח בשנאי · השורה הראשונה",
    step("מפרידים את שני חלקי המפל",
      "בקירוב של הנוסחאון המפל הקווי תלוי בהספק הפעיל ובהתנגדות וגם בהספק התגובתי ובהיגב. כאן מניחים עומס השראתי נקוב.",
      r`\Delta U_T\approx\frac{PR_T+QX_T}{U_L}`) +
    step("מציבים הספקים תלת־מופעיים",
      "לשני ההספקים יש גורם משותף. המתח הקווי שבמונה מצטמצם עם המתח שבמכנה. עבור מקדם הספק 0.9 מוצאים את הזווית בקוסינוס הפוך ומקבלים כ־25.84 מעלות.",
      r`P=\sqrt3 U_L I_n\cos\varphi`,
      r`Q=\sqrt3 U_L I_n\sin\varphi`,
      r`\Delta U_T\approx\sqrt3 I_n(R_T\cos\varphi+X_T\sin\varphi)`)));

  add([
    [3, r`U_{\rm tap}=33(1+n\cdot0.025)`],
    [3, r`U_{\rm out}\approx400\frac{U_{\rm in}}{U_{\rm tap}}-\Delta U_T`]
  ], card(book + "21 · יחס השנאה משתנה · נתוני הדרגות בשאלה 3",
    step("מחשבים לאיזה מתח מתאימה הדרגה",
      "כל צעד משנה את מתח הייחוס ב־2.5 אחוזים מהבסיס. מציבים את מספר הדרגה עם הסימן שלה. למשל שתי דרגות למעלה מוסיפות חמישה אחוזים.",
      r`U_{\rm tap}=33+33n\frac{2.5}{100}`,
      r`U_{\rm tap}=33(1+0.025n)\ \mathrm{kV}`) +
    step("מוצאים את המתח לפני המפל",
      "יחס ההשנאה הוא מתח הדרגה בקילו־וולט חלקי 0.4 קילו־וולט. מחלקים את מתח הכניסה הנמדד ביחס וממירים את התוצאה לוולטים.",
      r`K=\frac{U_{\rm tap}}{0.4}`,
      r`U_{0,2}=1000\frac{U_{\rm in}}{K}=400\frac{U_{\rm in}}{U_{\rm tap}}`) +
    step("מחסרים את המפל בעומס",
      "בעמ׳ 21 מתח היציאה והמפל מופיעים יחד במכנה של יחס ההשנאה. מבודדים את מתח היציאה. כעת שני האיברים בוולט.",
      r`U_{\rm out}+\Delta U_T\approx U_{0,2}`,
      r`U_{\rm out}\approx400\frac{U_{\rm in}}{U_{\rm tap}}-\Delta U_T`)));

  add([
    [3, r`X_Q=\frac{U_H^2}{S_k}`]
  ], card(book + "11–12 · עכבת ההזנה מהספק הקצר",
    step("מוצאים את זרם הקצר",
      "מתח הרשת הוא קווי והספק הקצר תלת־מופעי. מניחים שהעכבה של הרשת בעיקר השראתית.",
      r`S_k=\sqrt3 U_H I_k`,
      r`I_k=\frac{S_k}{\sqrt3 U_H}`) +
    step("מחלקים מתח מופעי בזרם",
      "מציבים את הזרם וכופלים בהופכי. זו הסיבה שהמתח מופיע בריבוע. קילו־וולט בריבוע חלקי מגה־וולט־אמפר נותן אוהם.",
      r`X_Q\approx\frac{U_H/\sqrt3}{I_k}`,
      r`X_Q\approx\frac{U_H}{\sqrt3}\frac{\sqrt3 U_H}{S_k}=\frac{U_H^2}{S_k}`)));

  add([
    [3, r`R_H=\frac{l}{\gamma\cdotA}`],
    [3, r`X_H=x_0 l=0.0001\cdot400=0.04\ \Omega`],
    [3, r`R=\frac{1000\,l}{\gamma\cdotA\cdotn}`],
    [3, r`X=\frac{x_0\cdotl}{n}`],
    [3, r`Z_{15}\approx0.30637+0.25i\ \mathrm{m\Omega}`],
    [3, r`Z_{120}\approx19.07790+12i\ \mathrm{m\Omega}`]
  ], card(book + "6–7, 13 · עכבת מוליך אלומיניום והמרת יחידות",
    step("מתחילים במסלול אחד",
      "המוליכות היא ההופכי של ההתנגדות הסגולית. לאלומיניום מציבים כאן 34. את ההיגב ליחידת אורך כופלים באורך באותן יחידות.",
      r`\rho=1/\gamma\qquad R_1=\frac{l}{\gamma A}`,
      r`X_1=x_0 l\qquad Z_1=R_1+jX_1`) +
    step("מתאימים את היחידות",
      "הנתון למטר הוא עשירית מילי־אוהם. בחישוב באוהם מציבים 0.0001. בחישוב במילי־אוהם משאירים 0.1 ומכפילים את ההתנגדות באלף.",
      r`0.1\,\mathrm{m\Omega/m}=0.0001\,\Omega/\mathrm m`) +
    step("כמה מסלולים יש לאותו מופע?",
      "במודל התרגיל מסלולים זהים במקביל מתחלקים בזרם שווה בשווה, לכן מחלקים את שני הרכיבים במספר המסלולים. למוליך יחיד מציבים אחת. במילי־אוהם מקבלים",
      r`R=\frac{1000l}{\gamma A n}\qquad X=\frac{0.1l}{n}`,
      r`Z=R+jX`)));

  add([
    ['reform-3', r`\underline Z_A=jX_s+\underline Z_T+\underline Z_0`],
    ['reform-3', r`R_A=0.002352+0.00030=0.002652`],
    ['reform-3', r`X_A=0.000457+0.011767+0.00120`],
    ['reform-3', r`Z_A=\sqrt{R_A^2+X_A^2}`],
    ['reform-3', r`Z_1=\sqrt{0.004692^2+0.021584^2}`],
    ['reform-9', r`Z_\Sigma=\underline Z_T+Z_g^{\prime}`],
    ['reform-9', r`\lvert Z_\Sigma\rvert=\sqrt{0.87502^2+5.93605^2}`],
    [3, r`Z_H=R_H+j(X_Q+X_H)`],
    [3, r`Z_A=Z_H^\prime+Z_T+Z_{15}`],
    [3, r`Z_B=Z_A+Z_{120}`],
    [9, r`Z_k=Z_T+Z'_Q`]
  ], card(book + "12–13 · חיבור עכבות בטור במסלול הקצר",
    step("עוצרים בנקודת הקצר",
      "כוללים את הרכיבים שבין המקור לתקלה. מביאים את כולם לאותו צד של השנאי ולאותן יחידות. בקטעים שבטור עובר אותו זרם ונפילות המתח מתחברות.",
      r`U=IZ_1+IZ_2=I(Z_1+Z_2)`) +
    step("מחברים רכיבים תואמים",
      "מחלקים בזרם. מחברים התנגדויות לחוד והיגבים לחוד. מוצאים את הגודל רק אחרי החיבור. אם התקלה רחוקה יותר מוסיפים גם את הקטע הבא.",
      r`Z_k=Z_1+Z_2`,
      r`Z_k=(R_1+R_2)+j(X_1+X_2)`,
      r`|Z_k|=\sqrt{(R_1+R_2)^2+(X_1+X_2)^2}`)));

  add([
    ['reform-9', r`Z_g^{\prime}=Z_g\left(\frac{U_L}{U_H}\right)^2`],
    [3, r`Z_H^\prime=Z_H\left(\frac{U_L}{U_H}\right)^2`],
    [9, r`Z'_Q=Z_Q\left(\frac{U_2}{U_1}\right)^2`]
  ], card(book + "13 · שיקוף עכבות",
    step("למה היחס בריבוע?",
      "בשנאי אידאלי המתח משתנה ביחס המתחים והזרם משתנה ביחס ההפוך. נסמן את מתח הצד המבוקש חלקי מתח הצד המקורי באות a. שני המתחים חייבים להיות באותן יחידות.",
      r`a=\frac{U_{\rm target}}{U_{\rm original}}`,
      r`U'=aU\qquad I'=I/a`) +
    step("מציבים בחוק אוהם",
      "מחלקים מתח בזרם. הגורם מופיע פעם אחת מהמתח ופעם נוספת מהחלוקה בזרם. מכפילים בו בריבוע גם את ההתנגדות וגם את ההיגב. בשיקוף לצד הנמוך העכבה קטנה. אם הנתון כבר בצד המבוקש מדלגים על השיקוף.",
      r`Z'=\frac{U'}{I'}=\frac{aU}{I/a}=a^2\frac{U}{I}`,
      r`Z'=Z\left(\frac{U_{\rm target}}{U_{\rm original}}\right)^2`)));

  add([
    [3, r`\frac{R_B}{X_B}\approx\frac{22.89362}{23.00420}\approx1`],
    [3, r`K_{\rm sh}\approx1.06`],
    [3, r`I_{\rm shock}=\sqrt2\cdotI_{k,\max,B}\cdotK_{\rm sh}`]
  ], card(book + "13 · זרם הלם וטבלת מקדם ההלם מתחת לגרף",
    step("מוצאים את העמודה בטבלה",
      "משתמשים בהתנגדות ובהיגב הכוללים עד B באותה יחידה. בשורה העליונה מחפשים יחס קרוב לאחת. מתחתיו בשורת מקדם ההלם קוראים 1.06.",
      r`\frac{R_B}{X_B}=\frac{22.89362}{23.00420}\approx1`,
      r`K_{\rm sh}\approx1.06`) +
    step("עוברים מזרם יעיל לשיא רגעי",
      "שורש שתיים ממיר את הערך היעיל לשיא של רכיב סינוסי. מקדם ההלם מביא בחשבון את תוספת הרכיב החולף. בפתרון מציבים את זרם הקצר היעיל המרבי בנקודה.",
      r`I_{\rm shock}=\sqrt2 I_{k,\max,B}K_{\rm sh}`,
      r`I_{\rm shock}\approx\sqrt2\cdot7.8273\cdot1.06\approx11.73\,\mathrm{kA}`)));

  // 90624, question 5. The load vertex B in the scan is phase A in the booklet.
  const coil5 = r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`;
  const branch5 = r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`;
  const line5 = r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`;
  const power5 = r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
  add([
    [5, r`X_L=2\pi\,f\,L`],
    [5, coil5]
  ], card(book + "22 · היגב סליל כיבוי",
    step("קוראים את שורת המקור",
      "המתח והזרם בשבר שייכים לסליל הכיבוי שבנוסחאון. כאן ידועים התדר וההשראות, ולכן נשתמש באגף האחרון. מתח הענף במשולש מתחלק בין הנגד לסליל.",
      coil5) +
    step("משנים תדר באותו סליל",
      "מחזור שלם הוא שני פאי רדיאנים. מכפילים בתדר ובהשראות בהנרי. כאן 20 מיליהנרי הם 0.020 הנרי.",
      r`X_L(50)=2\pi\cdot50\cdot0.020\approx6.28319\ \Omega`,
      r`X_L(60)=2\pi\cdot60\cdot0.020\approx7.53982\ \Omega`)));

  add([
    [5, r`\begin{gathered}Z=R+jX_L\\|Z|=\sqrt{R^2+X_L^2}\\\varphi_Z=\tan^{-1}\!\left(\frac{X_L}{R}\right)\end{gathered}`],
    [5, branch5],
    [5, r`|I_{ph}|=\frac{400}{8.83227}\approx45.2885\ \mathrm A`]
  ], card(book + "5, 22 · זרם בצלע של משולש ועכבת נגד וסליל בטור",
    step("בוחרים את הקשר למתח ולעכבה",
      "בחיבור משולש מתח הצלע שווה למתח בין שני קווים. נשתמש באגף האחרון. במכנה דרוש גודל העכבה של הצלע כולה.",
      branch5) +
    step("מוצאים את הגודל ואת הזווית",
      "בנגד המתח בכיוון הזרם ובסליל אידאלי הוא מקדים אותו ברבע מחזור. לכן הם ניצבים במשולש העכבה. במצב מעלות לוחצים SHIFT ואז TAN ומקלידים היגב חלקי התנגדות.",
      r`Z=R+jX_L\qquad |Z|=\sqrt{R^2+X_L^2}`,
      r`\varphi_Z=\tan^{-1}(X_L/R)`) +
    step("מחלקים באורך היתר",
      "התנגדות הנגד קבועה. בתדר הגבוה יותר היגב הסליל גדל, לכן זרם הצלע קטן.",
      r`|I_{12,50}|\approx\frac{400}{7.78707}\approx51.3672\ \mathrm A`,
      r`|I_{12,60}|\approx\frac{400}{8.83227}\approx45.2885\ \mathrm A`),impedance));

  add([
    [5, r`\begin{gathered}I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}\\I_{L1}=I_{12}-I_{31}\\|I_{L1}|^2=I_\Delta^2+I_\Delta^2-2I_\Delta^2\cos120^\circ\\|I_{L1}|^2=3I_\Delta^2\\|I_{L1}|=\sqrt3\cdot|I_{12}|\end{gathered}`],
    [5, r`|I_L|=\sqrt3\cdot45.2885\approx78.44\ \mathrm A`]
  ], card(book + "5 · סעיף 1.3, הפרש זרמים במשולש",
    step("מתאימים את כיווני הזרמים לאיור",
      "המופעים בנוסחאון נקראים A, B, C לפי הסדר. בצומת העליון באיור השאלה, המסומן דווקא B, הזרם מענף 31 נכנס והזרם לענף 12 יוצא. בחיסור משתמשים בזוויות הזרמים אחרי החלוקה בעכבה.",
      line5,
      r`I_{L1}+I_{31}=I_{12}\quad\Rightarrow\quad I_{L1}=I_{12}-I_{31}`) +
    step("מחשבים את גודל ההפרש",
      "באיזון כל ענף נושא אותו גודל זרם. הזווית בין שני הזרמים 120 מעלות, ולכן משפט הקוסינוסים נותן גורם שלוש בריבוע הגודל.",
      r`|I_{L1}|^2=I_\Delta^2+I_\Delta^2-2I_\Delta^2\cos120^\circ`,
      r`|I_{L1}|^2=3I_\Delta^2\quad\Rightarrow\quad |I_{L1}|=\sqrt3 I_\Delta`)));

  add([
    ['reform-5', r`I_{\Delta}=\frac{U_L}{Z}=\frac{400}{11.510}=34.7524\ \mathrm A`],
    ['reform-5', r`I_\Delta=400/13.4079=29.8332\ \mathrm A`]
  ], card("חוק אוהם בזרם חילופין · נוסחאון מה״ט, פברואר 2026, עמ׳ 5 ו־22",
    step("מחברים נגד וסליל בטור",
      "בנגד המתח בכיוון הזרם ובסליל אידאלי הוא מקדים אותו ברבע מחזור. לכן כותבים את ההיגב בציר המדומה ומוצאים את הגודל בפיתגורס.",
      r`Z=R+jX_L\qquad |Z|=\sqrt{R^2+X_L^2}`) +
    step("מחלקים את מתח הענף בעכבה",
      "במשולש כל ענף מחובר בין שני קווים ומקבל כאן 400 וולט. אם מבקשים גודל בלבד אפשר לחלק גדלים. לזווית הזרם מחסרים את זווית העכבה מזווית המתח.",
      r`\underline I=\frac{\underline U}{Z}\qquad |I|=\frac{|U|}{|Z|}`)));

  add([
    ['reform-5', r`I_{L1}=\sqrt3 I_{\Delta}`],
    ['reform-5', r`I_{L,60}=\sqrt3\frac{400}{13.4079}=51.67\ \mathrm A`]
  ], card(book + "5 · זרם קו וזרם ענף במשולש מאוזן",
    step("בצומת נפגשים שני זרמי ענפים",
      "לפי כיווני החצים זרם הקו הוא הפרש וקטורי. לשני הענפים אותו גודל והזווית ביניהם 120 מעלות. מסמנים את גודל זרם הענף באות I.",
      r`\underline I_{L1}=\underline I_{12}-\underline I_{31}`,
      r`I=|I_{12}|=|I_{31}|`) +
    step("מאיפה מגיע שורש שלוש?",
      "לפי משפט הקוסינוסים להפרש וקטורים, הקוסינוס של 120 מעלות הוא מינוס חצי. לכן בריבוע מקבלים שלוש פעמים ריבוע זרם הענף.",
      r`|I_L|^2=I^2+I^2-2I^2\cos120^\circ=3I^2`) +
    step("בוחרים את כיוון החישוב",
      "מענף לקו כופלים בשורש שלוש. מקו לליפוף מנוע במשולש מחלקים באותו גורם. הקשר הזה נותן את הגודל בלבד.",
      r`|I_L|=\sqrt3 I\qquad I=\frac{|I_L|}{\sqrt3}`)));

  add([
    [5, r`I_{L1}=\frac{U_{12}}{Z_{12}}-\frac{U_{31}}{Z_{31}}`]
  ], card(book + "3, 5 ו־6 · מתחי הקו וחוק הזרמים בצומת של משולש",
    step("קובעים כיוונים לפני החיסור",
      "בצומת הראשון זרם הקו וזרם הענף שמגיע מ־3 נכנסים. הזרם לכיוון 2 יוצא. מעבירים את הזרם שמגיע מ־3 לאגף השני.",
      line5,
      r`I_{L1}+I_{31}=I_{12}`,
      r`I_{L1}=I_{12}-I_{31}`) +
    step("מחליפים כל זרם במתח חלקי עכבה",
      "מתח קווי הוא הפרש שני מתחי מופע. כשמופע 1 הוא הייחוס, זוויות המופעים לפי הסדר הן אפס, מינוס 120 ופלוס 120 מעלות. מתח הקו מקדים את המופע הראשון בכל זוג ב־30 מעלות. מחסרים את הזרמים כמספרים מרוכבים כדי לשמור גם את הזווית.",
      r`U_{12}=U_{1O}-U_{2O}=400\angle30^\circ`,
      r`U_{31}=U_{3O}-U_{1O}=400\angle150^\circ`,
      r`I_{AB}=\frac{U_{AB}\angle30^\circ}{Z_{AB}\angle\varphi_{AB}^\circ}`,
      r`I_{CA}=\frac{U_{CA}\angle150^\circ}{Z_{CA}\angle\varphi_{CA}^\circ}`,
      r`I_{L1}=\frac{U_{12}}{Z_{12}}-\frac{U_{31}}{Z_{31}}`) +
    step("מחסרים רכיב מרכיב לפי עמ׳ 6",
      "בחילוק הפאזורים מחסרים את זווית העכבה מזווית המתח. לפירוק לרכיבים ביחס לציר המשותף משתמשים בזווית שהתקבלה לכל זרם עם הסימן שלה. גם החלק הממשי השלילי של הזרם השני מחליף סימן בחיסור.",
      r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
      r`I_a=I\cdot\cos\varphi^\circ,\qquad I_r=I\cdot\sin\varphi^\circ`,
      r`I_{12}\approx51.3672\angle(-23.7917^\circ)\ \mathrm A`,
      r`I_{31}\approx51.3672\angle96.2083^\circ\ \mathrm A`,
      r`I_{L1}\approx(47.002-j20.722)-(-5.555+j51.066)`,
      r`I_{L1}\approx52.557-j71.788\ \mathrm A`)));

  add([
    [5, r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\P=|S|\cos\varphi,\qquad Q=|S|\sin\varphi\\\mathrm{PF}=\frac{P}{|S|}=\cos\varphi\end{gathered}`]
  ], card(book + "6 · נוסחאות כלליות, עמודת ההספקים",
    step("מבודדים את הקוסינוס",
      "קוראים את שורת ההספקים. מהשבר הראשון, בכפל בקוסינוס ובחלוקה בגודל ההספק המדומה, מתקבל מקדם ההספק.",
      power5,
      r`P=|S|\cdot\cos\varphi\quad\Rightarrow\quad\cos\varphi=\frac{P}{|S|}`) +
    step("מה הזווית מייצגת?",
      "זו הזווית בין המתח לזרם באותו ענף. מחוק אוהם היא שווה לזווית העכבה. במשולש העכבה ההתנגדות היא הניצב ליד הזווית.",
      r`\varphi=\arg Z=\tan^{-1}(X_L/R)`) +
    step("לוקחים קוסינוס",
      "במשולש ההספקים זה היחס בין ההספק הפעיל לגודל ההספק המדומה. אפשר לבדוק גם באמצעות יחס ההתנגדות לגודל העכבה.",
      r`\mathrm{PF}=\frac{P}{|S|}=\cos\varphi=\frac{R}{\sqrt{R^2+X_L^2}}`)));

  add([
    [5, r`\begin{gathered}U_{BC}=U_B-U_C\qquad(\angle-90^\circ)\\U_{23}=V_2-V_3=400\angle-90^\circ\ \mathrm V\\U_{23}=I_{2B}(Z_{12}+Z_{31})\\I_{2B}=\frac{U_{23}}{Z_{12}+Z_{31}}\end{gathered}`],
    [5, r`U_{2B}=I_{2B}\cdotZ_{12}`]
  ], card(book + "3 · מתח שלוב וחוק אוהם אחרי הנתק לפי איור 5",
    step("עוקבים אחרי המסלול דרך B",
      "אחרי הניתוק אין זרם מקו 1 אל B. לכן הזרם שמגיע מ־2 דרך העכבה הראשונה ממשיך דרך השנייה אל 3. שתיהן בטור ועל שתיהן יחד מופעל המתח הקווי.",
      r`U_{BC}=U_B-U_C\qquad(\angle-90^\circ)`,
      r`U_{23}=I_{2B}(Z_{12}+Z_{31})`,
      r`I_{2B}=\frac{U_{23}}{Z_{12}+Z_{31}}`) +
    step("איזה חלק מהמתח נופל עד B?",
      "כופלים את הזרם בעכבה הראשונה בלבד. כאן העכבות זהות, ולכן כל אחת מקבלת חצי מהמתח באותה זווית.",
      r`U_{2B}=I_{2B}Z_{12}=U_{23}\frac{Z_{12}}{Z_{12}+Z_{31}}`,
      r`U_{2B}=\frac{400\angle(-90^\circ)}2=-j200\,V`)));

  add([
    [5, r`\begin{gathered}U_{line}=\sqrt3\cdot U_{ph}\\U_{ph}=\frac{U_{line}}{\sqrt3}=\frac{400}{\sqrt3}\approx230.94\ \mathrm V\\U_{2O}=U_{ph}\angle-120^\circ\end{gathered}`]
  ], card(book + "3 · מתחי מופע ביחס לנקודת האפס",
    step("עוברים ממתח קווי למופעי",
      "במקור מאוזן המתח בין שני קווים גדול פי שורש שלוש ממתח מופע ביחס לאפס.",
      r`U_{line}=\sqrt3\cdot U_{ph}\qquad U_{ph}=\frac{U_{line}}{\sqrt3}`) +
    step("מאיפה מינוס 120 מעלות?",
      "בוחרים במופע הראשון כייחוס בזווית אפס. בסדר המופעים שבפתרון המופע השני מפגר אחריו בשליש מחזור. הניתוק בצד העומס אינו משנה את מתח המקור הזה.",
      r`360^\circ/3=120^\circ`,
      r`U_{2O}=\frac{400}{\sqrt3}\angle(-120^\circ)`)));

  add([
    [5, r`U_{BO}=U_{2O}-U_{2B}`],
    [5, r`U_{OB}=V_O-V_B=-U_{BO}`]
  ], card("הגדרת הפרש פוטנציאלים · כיווני המתחים בשרטוט של שאלה 5",
    step("קוראים את האותיות לפי הסדר",
      "מתח בין שתי נקודות הוא הפוטנציאל של הראשונה פחות הפוטנציאל של השנייה. כותבים את שני המתחים הידועים מאותה נקודת התחלה.",
      r`U_{2O}=V_2-V_O\qquad U_{2B}=V_2-V_B`) +
    step("מחסרים כדי לבטל את הנקודה המשותפת",
      "הסוגריים משנים את סימן האיבר האחרון. אם הופכים את סדר המדידה גם סימן התוצאה מתהפך.",
      r`U_{2O}-U_{2B}=(V_2-V_O)-(V_2-V_B)`,
      r`U_{BO}=V_B-V_O=U_{2O}-U_{2B}`,
      r`U_{OB}=V_O-V_B=-U_{BO}`) +
    step("בודקים בדרך נוספת בעזרת חוק הזרמים",
      "בוחרים את שני הזרמים כיוצאים מהצומת B שאינה מקבלת זרם מקו 1. כופלים בעכבה המשותפת ומחלקים בשתיים. מתחי המופעים השני והשלישי מעמ׳ 3 סימטריים ביחס לציר הממשי.",
      r`\frac{V_B-V_2}{Z_{12}}+\frac{V_B-V_3}{Z_{31}}=0`,
      r`Z_{12}=Z_{31}\quad\Rightarrow\quad 2V_B=V_2+V_3`,
      r`V_B\approx\frac{(-115.47-j200)+(-115.47+j200)}{2}`,
      r`U_{OB}=0-V_B\approx115.47\angle0^\circ\ \mathrm V`)));

  add([
    [5, maxCurrent],
    [5, r`\begin{gathered}\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}\\\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}\end{gathered}`],
    [5, r`I_{L,\Delta}=I_{L,Y}`],
    [5, r`\Delta P_{\Delta}=\Delta P_Y`]
  ], card(book + "20, 10 ו־9 · השוואת חיבור משולש וכוכב באותו קו הזנה",
    step("מה קובע את זרם הקו?",
      "השאלה קובעת הספק פעיל קבוע. מניחים גם מתח קווי ומקדם הספק שווים. נשתמש בשבר הראשון משורת הזרם המרבי בעמ׳ 20 לכל אחת מנקודות העבודה המאוזנות.",
      maxCurrent,
      r`I_L=\frac{P}{\sqrt3 U_L\cos\varphi}`,
      r`I_{L,\Delta}=I_{L,Y}`) +
    step("מה קובע את החימום בקו?",
      "אותו זרם עובר באותם מוליכי הזנה. לכן הפסדי הקו שווים. החלפת חיבור של אותן עכבות באותו מתח משנה את ההספק, ולכן אינה מקיימת את תנאי ההשוואה.",
      r`\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}`,
      r`n=1,\quad I=I_L,\quad R=\frac{\rho\cdot l}{A}`,
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`\Delta P_\Delta=\Delta P_Y`)));

  const motorBook = (page, section) => "<a href='https://www.matidavid.com/files/elec_machine_files/elec_mach_formla%202025.pdf#page="+page+"' target='_blank' rel='noopener noreferrer'>נוסחאון מה״ט במכונות חשמל והינע, מרץ 2025, עמ׳ "+page+", סעיף "+section+" ↗</a>";
  add([
    [6, r`\begin{gathered}1\ \mathrm{HP}=736\ \mathrm W\\P_{out}=P_2=65\cdot736=47840\ \mathrm W\end{gathered}`],
    [6, r`\begin{gathered}\eta=\frac{P_{out}}{P_{in}},\quad P_{in}=\frac{P_{out}}{\eta}\\P_{out}=P_{in}\cdot\eta\\P_1=P_{in}=\frac{47840}{0.90}\approx53155.56\ \mathrm W\end{gathered}`]
  ], card("הספק מכני וחשמלי · "+motorBook(20,'2.2'),
    step("מה נתון על ציר המנוע?",
      "ההספק המסומן בשאלה בתור P₂ הוא ההספק המכני ביציאה. לפי מוסכמת ההמרה שבנוסחאון מכפילים את מספר כוחות הסוס ב־736 כדי לקבל ואט.",
      r`1\ \mathrm{HP}=736\ \mathrm W`,
      r`P_{out}=P_2=65\cdot736=47840\ \mathrm W`) +
    step("מה נכנס למנוע?",
      "נצילות היא החלק מהספק הכניסה שמגיע לציר. משתמשים ישירות בנוסחה שנותנת את הספק הכניסה. הנצילות קטנה מאחת, ולכן התוצאה גדולה מהספק היציאה.",
      r`\eta=\frac{P_{out}}{P_{in}},\quad P_{in}=\frac{P_{out}}{\eta},\quad P_{out}=P_{in}\cdot\eta`,
      r`\eta=\frac{90}{100}=0.90`,
      r`P_1=P_{in}=\frac{47840}{0.90}\approx53155.56\ \mathrm W`)));

  add([
    [6, maxCurrent]
  ], card(book+"20 · סעיף 7 · זרם הקו בהזנה תלת־מופעית מאוזנת · בדיקה לפי "+motorBook(20,'2.2'),
    balanced +
    step("מה מציבים עבור המנוע?",
      "כאן בודקים את נקודת העומס הנקוב. ההספק הפעיל הנצרך מהרשת הוא הספק הכניסה שחישבנו בעזרת הנצילות. הזרם המבוקש הוא הזרם בכל אחד משלושת מוליכי הקו.",
      r`P_{\max}=P_1=P_{in},\quad I_{\max}=I_n`,
      r`I_n=\frac{47840/0.90}{\sqrt3\cdot400\cdot0.85}\approx90.26\ \mathrm A`) +
    step("איך בודקים במחשבון?",
      "אחרי חילוק הספק הציר בנצילות משאירים את התוצאה במחשבון. מחלקים בכל המכנה יחד, כולל מקדם ההספק. בדיקה בכפל מחזירה את הספק הכניסה החשמלי.",
      r`P_{in}=\sqrt3\,U_{L1}\cdot I_{L1}\cdot\cos\varphi`,
      r`P_{in}\approx53155.56\ \mathrm W`)));

  add([
    [6, r`I_{\rm winding}=\frac{I_n}{\sqrt3}`]
  ], card("תקנות מעגלים סופיים, תקנה 37, עמ׳ 191 · "+book+"5, סעיף 1.3",
    step("מתי מחלקים בשורש שלוש?",
      "התקנה מתירה לתכנן את הקטע מהמתנע למנוע לפי זרם המנוע חלקי שורש שלוש, בתנאי שהמבטח במעלה הזינה מגן גם עליו בפני קצר. בקו מהלוח למתנע משתמשים בזרם המלא.",
      r`I_{\rm winding}=\frac{I_n}{\sqrt3}\approx52.11\ \mathrm A`) +
    step("מדוע זה הזרם בליפוף?",
      "לפי שורת זרם הקו במשולש, בצומת A מחסרים שני זרמי ענפים כווקטורים. במנוע מאוזן יש להם אותו גודל וזווית של 120 מעלות ביניהם.",
      r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`,
      r`|I_{AB}|=|I_{CA}|=I_{\rm winding}`) +
    step("בודקים בעזרת משפט הקוסינוסים",
      "קוסינוס של 120 מעלות הוא מינוס חצי. בהפרש הווקטורי מקבלים שלוש פעמים ריבוע זרם הליפוף. מוציאים שורש חיובי משום שמחשבים גודל.",
      r`I_n^2=I_{\rm winding}^2\cdot(1+1-2\cos120^\circ)`,
      r`I_n^2=3\,I_{\rm winding}^2\quad\Rightarrow\quad I_n=\sqrt3\,I_{\rm winding}`)));

  add([
    [6, r`\begin{gathered}\frac{I_{start}}{I_n}=6.5\\I_{st\,\Delta}=6.5\cdot I_n\\I_{st\,\Delta}=6.5\cdot\frac{47840/0.90}{\sqrt3\cdot400\cdot0.85}\\I_{st\,\Delta}\approx586.71\ \mathrm A\end{gathered}`],
    [6, r`\begin{gathered}I_{st\,Y}=\frac{I_{st\,\Delta}}{3}\\I_{st\,Y}\approx\frac{586.71}{3}\approx195.57\ \mathrm A\end{gathered}`]
  ], card("זרמי התנעה · "+motorBook(28,'2.7')+" · "+book+"3 ו־5",
    step("מפרשים את היחס הנתון",
      "כאן מניחים שהיחס מתייחס להתנעה ישירה במשולש. כופלים בזרם המנוע הנקוב המלא. אם היחס מתייחס כבר לזרם הקו בכוכב, אין לחלק שוב.",
      r`\frac{I_{start}}{I_n}=6.5`,
      r`I_{st\,\Delta}=6.5\cdot I_n\approx586.71\ \mathrm A`) +
    step("מאיפה מגיעה החלוקה בשלוש?",
      "מציבים בנוסחת מתנע כוכב משולש מעמ׳ 28. בהשוואה באותו מתח רשת מניחים שעכבת הליפוף בתחילת ההתנעה זהה בשני החיבורים.",
      r`I_{st\,Y}=\frac{I_{st\,\Delta}}{3}`,
      r`I_{st\,Y}\approx\frac{586.71}{3}\approx195.57\ \mathrm A`) +
    step("בודקים מה השתנה בליפוף ובקו",
      "לפי עמ׳ 3 ו־5, בכוכב מתח הליפוף קטן פי שורש שלוש לעומת משולש. לכן זרם הליפוף קטן באותו יחס. בכוכב זה גם זרם הקו. במשולש מאוזן זרם הקו גדול מזרם הליפוף פי שורש שלוש, כפי שחישבנו בסעיף ב׳.",
      r`U_{line}=\sqrt3\cdot U_{ph}`,
      r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
      r`\frac{I_{ph,Y}}{I_{ph,\Delta}}=\frac{U_{line}/\sqrt3}{U_{line}}=\frac1{\sqrt3}`,
      r`\frac{I_{st\,Y}}{I_{st\,\Delta}}=\frac{I_{ph,Y}}{\sqrt3\cdot I_{ph,\Delta}}=\frac13`)));

  add([
    [6, r`\begin{gathered}I_b\le I_n\le I_z^\prime,\qquad I_z^\prime=I_z\cdot c\\c=C_1\cdot C_4,\qquad I_n\le I_z\cdot c\\I_z\ge\frac{I_n}{c}=\frac{I_n}{C_1\cdot C_4}\end{gathered}`],
    [6, r`\begin{gathered}I_z^\prime=I_z\cdot c=I_z\cdot C_1\cdot C_4\\I^\prime_{z,50}=140\cdot0.91\cdot0.77=98.098\ \mathrm A\end{gathered}`]
  ], card(rules + " · תקנה 6(ג)(4) עמ׳ 374 · טבלאות 1 ו־4 בעמ׳ 380, 382",
    step("מתחילים מהתנאים בתקנה",
      "הזרם המותר המתוקן צריך להספיק לכיוון המפסק. בשורת אוויר ב־45 מעלות ובעמודת בידוד של 90 מעלות בטבלה 1 קוראים 0.91. בהנחת ארבעה כבלים צמודים בשכבה אחת ובעומסים דומים, בטבלה 4 בשורה 4 ובעמודת ארבעה מעגלים קוראים 0.77. סימוני המקדמים לצד הטבלאות הם בכתב יד.",
      r`I_b\le I_n\le I_z^\prime,\qquad I_z^\prime=I_z\cdot c`,
      r`c=C_1\cdot C_4=0.91\cdot0.77=0.7007`) +
    step("מחלקים כדי לבחור חתך",
      "מחלקים את אי־השוויון במקדם החיובי. בשיטה י״ד מעמ׳ 398 משתמשים בטבלה 90.7 בעמ׳ 395. בעמודת אלומיניום תלת־מופעי בוחרים את השורה הראשונה שמכסה את הסף.",
      r`I_n\le I_z\cdot c\quad\Rightarrow\quad I_z\ge\frac{I_n}{c}`,
      r`I_{z,\min}=\frac{100}{0.91\cdot0.77}\approx142.71\ \mathrm A`) +
    step("כופלים כדי לבדוק את החתך",
      "עבור 50 ממ״ר מתקבלים 140 אמפר בטבלה. עבור 70 ממ״ר מתקבלים 180. כופלים במקדמים כדי לבדוק איזה חתך מכסה 100 אמפר בפועל.",
      r`I^\prime_{z,50}=140\cdot0.7007=98.098\ \mathrm A`,
      r`I^\prime_{z,70}=180\cdot0.7007=126.126\ \mathrm A`)));

  add([
    [6, r`I_b\le I_n\le I_z^\prime`],
    [6, r`\begin{gathered}I_2\le1.45\cdot I_z^\prime\\I_2=1.3\cdot I_n\end{gathered}`]
  ], card(rules + " · שני תנאי ההעמסה וטבלת זרם הבדיקה",
    step("בודקים את כיוון המפסק",
      "בתקנה הזרם המסומן באינדקס n הוא כיוון מפסק המזין. הוא צריך להספיק לזרם העבודה ולהיות לכל היותר הזרם שהכבל יכול לשאת אחרי תיקון.",
      r`I_b\le I_n\le I_z^\prime`,
      r`90.26\le100\le126.13\ \mathrm A`) +
    step("למה יש שני מכפילים שונים?",
      "בשורת מפסק אוטומטי הניתן לכוונון בעמ׳ 373 קוראים 1.3 לחישוב זרם הבדיקה. את הגבול לכבל מחשבים לפי 1.45 בתקנה 6(א)(2) בעמ׳ 372, מהזרם המתוקן לפני עיגול.",
      r`I_2\le1.45\cdot I_z^\prime`,
      r`I_2=1.3\cdot I_n=1.3\cdot100=130\ \mathrm A`,
      r`1.45\cdot126.126=182.8827\ \mathrm A`,
      r`130\le182.88\ \mathrm A`)));

  add([
    [6, r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`],
    [6, r`\begin{gathered}\rho_{AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}\\\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}\end{gathered}`],
    [6, r`\begin{gathered}\frac{\Delta P_{\rm Cu}}{\Delta P_{\rm Al}}=\frac{3\cdot I^2\cdot\frac{\rho_{cu}\cdot l}{A}}{3\cdot I^2\cdot\frac{\rho_{AL}\cdot l}{A}}=\frac{\rho_{cu}}{\rho_{AL}}\end{gathered}`]
  ], card(book + "9, סעיף 2.2 ועמ׳ 6 · השוואת הפסדים באותו קו",
    step("משווים באותו זרם ובאותן מידות",
      "בעמ׳ 9 משתמשים בשורה של רשת תלת־מופעית. בכל אחד משלושת המוליכים אותו גודל זרם ואותה התנגדות. בהחלפת חומר המוליכים משתנה ההתנגדות הסגולית.",
      r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      r`\begin{gathered}\rho_{AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}\\\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}\end{gathered}`) +
    step("כותבים יחס ומצמצמים",
      "מחלקים את ההפסד בנחושת בהפסד באלומיניום. הזרם, האורך, החתך ומספר המוליכים זהים ומצטמצמים. מציבים את הערכים מעמ׳ 6. חלוקה בשבר הופכת אותו לכפל בהופכי.",
      r`\begin{gathered}\frac{\Delta P_{\rm Cu}}{\Delta P_{\rm Al}}=\frac{3\cdot I^2\cdot\frac{\rho_{cu}\cdot l}{A}}{3\cdot I^2\cdot\frac{\rho_{AL}\cdot l}{A}}=\frac{\rho_{cu}}{\rho_{AL}}\end{gathered}`,
      r`\frac{1/57}{1/34}=\frac1{57}\cdot\frac{34}{1}=\frac{34}{57}\approx0.59649`) +
    step("מפרידים בין מה שנשאר למה שנחסך",
      "בנחושת נשארים כ־59.65 אחוזים מההפסדים הקודמים. כדי לקבל את אחוז ההפחתה מחסרים את היחס מאחת ומכפילים במאה.",
      r`\frac{34}{57}\cdot100\%\approx59.65\%`,
      r`\left(1-\frac{34}{57}\right)\cdot100\%\approx40.35\%`)));

  add([
    [7, r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\I_{CR}+I_{CS}+I_{CT}=0\ \mathrm A\\B=\frac{1}{X_C}=\omega\cdot C_0\cdot l\end{gathered}`]
  ], card(book+"22 · משטר נקודת האפס · רשת כבלים סימטרית",
    step("מה מתאפס במצב תקין?",
      "לכל כבל יש זרם טעינה. סכום הזרמים הווקטורי הוא שמתאפס. בתדירות ובקיבול לקילומטר קבועים, הארכת הכבל מגדילה את המניחות ואת זרם הטעינה.",
      r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\I_{CR}+I_{CS}+I_{CT}=0\ \mathrm A\\B=\frac{1}{X_C}=\omega\cdot C_0\cdot l\end{gathered}`) +
    step("מה משתנה בקצר מלא לאדמה באפס מבודד?",
      "מתח כל מופע תקין כלפי האדמה עולה למתח הקווי. זרמי הקיבול בשני המופעים התקינים גדלים פי שורש שלוש. סכומם הווקטורי חוזר דרך התקלה.",
      r`\begin{gathered}I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C\\I_{CK}=3\cdot I_C\end{gathered}`) +
    step("למה נדרש כוונון של הסליל?",
      "לקיזוז מלא דרוש זרם השראתי שווה בגודלו לרכיב הקיבולי. שתי השורות האחרונות נותנות את ההשראות לפי זרם או לפי קיבול ואורך. שינוי הקיבול הכולל משפיע על הכוונון.",
      r`\begin{gathered}I_L=I_{CK}\\X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\\L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\\L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}\end{gathered}`)));

  add([
    [7, maxCurrent]
  ], card(book+"20 · זרם בעומס מרבי בשני צדי שנאי ההספק",
    step("איזה הספק נתון?",
      "ההספק המדומה הוא של שלושת המופעים יחד. לכן משתמשים בשבר השני. בכל צד מציבים את אותו הספק נקוב ואת המתח הקווי של הצד הנבדק.",
      maxCurrent,
      r`S_{\max}=S_n=9\ \mathrm{MVA}=9000\ \mathrm{kVA}`) +
    step("למה הזרמים שונים?",
      "קילו־וולט־אמפר חלקי קילו־וולט נותן אמפר. באותו הספק, מתח קטן יותר במכנה נותן זרם גדול יותר. בוחרים מתוך הרשימה בשאלה את דירוג הראשוני הראשון שמכסה את הזרם בכל צד.",
      r`I_{n,1}=\frac{9000}{\sqrt3\cdot33}\approx157.46\ \mathrm A`,r`I_{n,2}=\frac{9000}{\sqrt3\cdot7.2}\approx721.69\ \mathrm A`)));

  const ctSource="יחס שנאי הזרם · <a href='https://download.se.com/doc/SE11879/MV%20technical%20guide.pdf#page=111' target='_blank' rel='noopener noreferrer'>Schneider Electric · MV Technical Guide, עמ׳ 111 ↗</a>";
  add([
    [7, r`\begin{gathered}K_r=\frac{I_{pr}}{I_{sr}}=\frac{N_2}{N_1}\\\frac{I_p}{I_s}=K_r\quad\Rightarrow\quad I_s=\frac{I_p}{K_r}\\I_s=I_p\cdot\frac{I_{sr}}{I_{pr}}\end{gathered}`],
    [7, r`\begin{gathered}K_r=\frac{I_{pr}}{I_{sr}}=\frac{N_2}{N_1}\\K_r=\frac{150}{5}=30\\\frac{I_p}{I_s}=K_r\quad\Rightarrow\quad I_s=\frac{I_p}{K_r}\end{gathered}`]
  ], card(ctSource,
    step("מה מתאר היחס?",
      "מחלקים את הזרם הראשוני הנקוב במשני הנקוב. היחס בין מספרי הכריכות מופיע בסדר ההפוך. במודל אידאלי כל עוד המשני מחובר גם הזרמים בפועל מקיימים יחס זה.",
      r`\begin{gathered}K_r=\frac{I_{pr}}{I_{sr}}=\frac{N_2}{N_1}\\\frac{I_p}{I_s}=K_r\quad\Rightarrow\quad I_s=\frac{I_p}{K_r}\\I_s=I_p\cdot\frac{I_{sr}}{I_{pr}}\end{gathered}`) +
    step("למה לא תמיד נקבל חמישה אמפר?",
      "חמישה אמפר מתקבלים במשני כשבראשוני זורם הזרם הנקוב. מציבים את זרם הקו של כל צד בשנאי הזרם המתאים לו.",
      r`I_{s,1}\approx157.46\cdot\frac{5}{200}\approx3.94\ \mathrm A`,r`I_{s,2}\approx721.69\cdot\frac{5}{750}\approx4.81\ \mathrm A`) +
    step("מה מודד שנאי הזרם הנוסף?",
      "השנאי שבסעיף ה׳ מודד רק את הזרם בענף הנגד. בגבול הזרם ובבחירת נגד של 42 אוהם מקבלים קריאות שונות במקצת.",
      r`K_r=\frac{150}{5}=30`,r`I_s=\frac{100}{30}\approx3.33\ \mathrm A`,r`I_s\approx\frac{98.97}{30}\approx3.30\ \mathrm A`)));

  add([
    [7, r`\begin{gathered}U_{line}=\sqrt3\cdot U_{ph}\\U_{ph}=\frac{U_{line}}{\sqrt3}\end{gathered}`]
  ], card(book+"3 · מערכת סימטרית",
    step("איזה מתח נתון?",
      "המתח הנתון בצד המנועים נמדד בין שני קווים. לקצר של מופע אחד לאדמה נדרש מתח המופע של המקור לפני התקלה.",
      r`U_{line}=\sqrt3\cdot U_{ph}`) +
    step("מבודדים את מתח המופע",
      "מחלקים את שני האגפים בשורש שלוש וממירים קילו־וולט לוולט. שימוש בוולט ובאמפר נותן אוהם בנוסחת הנגד.",
      r`U_{ph}=\frac{U_{line}}{\sqrt3}=\frac{7200}{\sqrt3}\approx4156.92\ \mathrm V`)));

  add([
    [7, r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\S_k\to\infty\quad\Rightarrow\quad X_s\to0\end{gathered}`],
    [7, r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`]
  ], card(book+"12 · הפרדה בין המקור לשנאי ההספק",
    step("מה משמעות הספק קצר אינסופי?",
      "היגב הרשת במעלה השנאי שואף לאפס. הנחת המקור הקשיח אינה מבטלת את עכבת השנאי.",
      r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\S_k\to\infty\quad\Rightarrow\quad X_s\to0\end{gathered}`) +
    step("איזה מתח מעלים בריבוע?",
      "מציבים את המתח הקווי בצד המשני בוולט ואת ההספק התלת־מופעי בוולט־אמפר. מתח הקצר נתון באחוזים והחלוקה במאה מופיעה בנוסחה.",
      r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,r`Z_{TR}=\frac{10\cdot7200^2}{100\cdot9000000}=0.576\ \Omega`) +
    step("כיצד עוברים מגודל העכבה להיגב?",
      "בשורת השורש מציבים את גודל העכבה. כשאין נתוני החלק הפעיל, לפי ההערה בעמ׳ 12 מזניחים אותו ומקבלים עכבה מדומה טהורה.",
      r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\R_{TR}\approx0\quad\Rightarrow\quad Z_{TR}=jX_{TR}\\X\approx X_{TR}\approx0.576\ \Omega\end{gathered}`)));

  add([
    [7, r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`]
  ], card(book+"22 · הארקה דרך נגד",
    step("מה מציבים בנוסחה?",
      "הזרם שבמכנה הוא הגבול המבוקש של 100 אמפר. היגב המסלול הוא בקירוב היגב השנאי. בנגד עצמו אין היגב במודל הזה.",
      r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`,r`R_{\min}=\sqrt{\left(\frac{7200/\sqrt3}{100}\right)^2-0.576^2}`) +
    step("למה זה גבול תחתון?",
      "ההתנגדות וההיגב הם ניצבים במשולש העכבה. הגדלת ההתנגדות מגדילה את גודל העכבה ומקטינה את הזרם בענף. אם בוחרים ערך שלם באוהם, בוחרים בדוגמה 42 אוהם." + impedance,
      r`R_{\min}\approx41.5652\ \Omega\approx41.57\ \Omega`)));

  add([
    [7, r`\begin{gathered}I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}\\Z_L=jX,\quad Z_E=R\\|Z_L+Z_E|=\sqrt{R^2+X^2}\end{gathered}`]
  ], card(book+"11, 22 · בדיקת ענף הנגד בקצר חד־מופעי לאדמה",
    step("מה כולל מסלול הזרם?",
      "במודל המקורב עכבת המופע היא היגב השנאי. עכבת החזרה כוללת את הנגד. מזניחים את עכבות הכבלים, האדמה ומקום התקלה. גודל הסכום המרוכב מתקבל ממשפט פיתגורס.",
      r`\begin{gathered}I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}\\Z_L=jX,\quad Z_E=R\\|Z_L+Z_E|=\sqrt{R^2+X^2}\end{gathered}`) +
    step("מה אפשר לאמת מהנתונים?",
      "בבחירת 42 אוהם הזרם בענף קטן מ־100 אמפר. זרם התקלה הכולל עשוי לכלול גם רכיב קיבולי. אין די נתונים לחישוב הסכום הווקטורי.",
      r`\begin{gathered}I_R=\left|I_{K1ph(L-GND)}\right|\\I_R=\frac{7200/\sqrt3}{\sqrt{42^2+0.576^2}}\approx98.97\ \mathrm A\end{gathered}`)));

  add([
    ['reform-8', r`y=\frac{17}{2}+2-3.5=7\ \mathrm m`],
    ['reform-8', r`y_B=3.5-2=1.5\ \mathrm m`],
    [8, r`x=\frac{8}{2}+(4-2)=6\ \mathrm m`],
    [8, r`y=\frac{17}{2}+2-3.5=7\ \mathrm m`],
    [8, r`y_B=3.5-2=1.5\ \mathrm m`]
  ], card("איור 8 · הפרשי מרחקים במבט על, בהנחת הפריסה הסימטרית שבפתרון",
    step("מודדים לרוחב",
      "ממרכז הבריכה עד השפה עוברים חצי רוחב. מוסיפים את המרחק מהשפה לקיר ומחסרים את המרחק מהקיר לגוף.",
      r`x=8/2+4-2=6\,\mathrm m`) +
    step("מודדים לאורך",
      "ממרכז הבריכה עד השורה הקיצונית עוברים חצי אורך ועוד שני מטרים עד הקיר, וחוזרים 3.5 מטרים. בנקודה B מתחילים בשפה ולכן מספיק הפרש המרחקים מהקיר. שני המרחקים כאן אופקיים.",
      r`y_A=17/2+2-3.5=7\,\mathrm m`,
      r`y_B=|3.5-2|=1.5\,\mathrm m`)));

  add([
    ['reform-8', r`\tan\alpha=\frac{d}{h}`],
    ['reform-8', r`\alpha=\tan^{-1}\left(\frac{d}{h}\right)`],
    ['reform-8', r`\alpha_2=\tan^{-1}\left(\frac{d_2}{h}\right)`],
    ['reform-8', r`\alpha_B=\tan^{-1}\left(\frac{d_B}{h}\right)`],
    [8, r`\tan\alpha=\frac{d}{h}`],
    [8, r`\alpha=\tan^{-1}\left(\frac{d}{h}\right)`],
    [8, r`\alpha_2=\tan^{-1}\left(\frac{d_2}{h}\right)`],
    [8, r`\alpha_B=\tan^{-1}\left(\frac{d_B}{h}\right)`]
  ], card(book + "19 · המשולש בשרטוט ההארה הנקודתית",
    step("מאיפה מודדים את הזווית?",
      "מתחילים בקו האנכי שיורד מהגוף. הגובה הוא הניצב שליד הזווית. המרחק על הרצפה הוא הניצב שמולה. טנגנס הוא הניצב שמול הזווית חלקי הניצב שלידה." + light,
      r`\tan\alpha=\frac{d}{h}`) +
    step("איך חוזרים מהיחס לזווית?",
      "מפעילים טנגנס הפוך על שני האגפים. במחשבון בוחרים מעלות ולוחצים על שיפט ואז על טנגנס. לדוגמה, כששני הניצבים שווים הזווית היא 45 מעלות.",
      r`\alpha=\tan^{-1}(d/h)`,
      r`\tan^{-1}(6/6)=45^\circ`)));

  add([
    ['reform-8', r`d_2=\sqrt{x^2+y^2}`],
    ['reform-8', r`d_B=\sqrt{6^2+1.5^2}\approx6.18466\ \mathrm m`],
    [8, r`d_2=\sqrt{x^2+y^2}`],
    [8, r`d_B=\sqrt{6^2+1.5^2}\approx6.18466\ \mathrm m`]
  ], card("משפט פיתגורס · איור 8 במבט על",
    step("מוצאים מרחק על הרצפה",
      "המרחק לרוחב והמרחק לאורך מאונכים זה לזה. המרחק הישר מהנקודה להיטל הגוף על הרצפה הוא היתר. הגובה ייכנס אחר כך בחישוב זווית הקרן.",
      r`d^2=x^2+y^2\qquad d=\sqrt{x^2+y^2}`) +
    step("מה משתנה כשעוברים נקודה?",
      "המרחק לרוחב נשאר שישה מטרים. בכיוון האורך מציבים שבעה מטרים לגופים הרחוקים מהמרכז או מטר וחצי לשני הגופים שליד נקודה B.",
      r`d_2=\sqrt{6^2+7^2}`,
      r`d_B=\sqrt{6^2+1.5^2}`)));

  add([
    ['reform-8', r`E=\frac{I\cdot(\cos\alpha)^3}{h^2}`],
    [8, r`E=\frac{I\cdot(\cos\alpha)^3}{h^2}`]
  ], card(book + "19 · הארה בנקודה על מישור אופקי · פיתוח החזקה השלישית",
    step("מתחילים מהמרחק האלכסוני",
      "נסמן את אורך קרן האור באות r. לפי חוק ריבוע המרחק ההארה קטנה ביחס לריבוע המרחק. הפגיעה האלכסונית במשטח האופקי מוסיפה גורם קוסינוס אחד." + light,
      r`E=\frac{I_\alpha}{r^2}\cos\alpha`) +
    step("מחליפים את אורך הקרן בגובה",
      "במשולש שבנוסחאון הגובה ליד הזווית ואורך הקרן הוא היתר. כשמעלים בריבוע מתקבלים עוד שני גורמי קוסינוס.",
      r`\cos\alpha=\frac{h}{r}\qquad r=\frac{h}{\cos\alpha}`,
      r`\frac1{r^2}=\frac{\cos^2\alpha}{h^2}`) +
    step("סופרים את שלושת הגורמים",
      "אחד מגיע מזווית הפגיעה ושניים מהחלפת המרחק בגובה. כאן עוצמת האור אחידה בתחום ההארה ולכן אפשר לסמן אותה באותה אות בכל זווית.",
      r`E=\frac{I_\alpha\cos^2\alpha}{h^2}\cos\alpha`,
      r`E=\frac{I\cos^3\alpha}{h^2}`)));

  add([
    ['reform-8', r`E_A=2\cdot\frac{I\cos^3\alpha_1}{h^2}+4\cdot\frac{I\cos^3\alpha_2}{h^2}`],
    ['reform-8', r`I=\frac{E_A h^2}{2\cos^3\alpha_1+4\cos^3\alpha_2}`],
    ['reform-8', r`104.27+95.73=200\ \mathrm{lx}`],
    ['reform-8', r`E_B=2\cdot\frac{I\cos^3(\alpha_B)}{h^2}`],
    [8, r`E_A=2\cdot\frac{I\cos^3\alpha_1}{h^2}+4\cdot\frac{I\cos^3\alpha_2}{h^2}`],
    [8, r`I=\frac{E_A h^2}{2\cos^3\alpha_1+4\cos^3\alpha_2}`],
    [8, r`104.27+95.73=200\ \mathrm{lx}`],
    [8, r`E_B=2\cdot\frac{I\cos^3(\alpha_B)}{h^2}`]
  ], card(book + "19 · חיבור הארות נקודתיות לפי קבוצות הגופים באיור 8",
    step("סופרים כמה גופים תורמים באותה זווית",
      "במרכז יש שני גופים קרובים וארבעה רחוקים. לכל גוף באותה קבוצה אותה תרומה בלוקס. בנקודה B נשאלנו רק על גופים 5 ו־6, ולכן שם סופרים שניים בלבד.",
      r`E_i=\frac{I\cos^3\alpha_i}{h^2}`,
      r`E_A=2E_1+4E_2\qquad E_B=2\frac{I\cos^3\alpha_B}{h^2}`) +
    step("איך מחלצים את עוצמת האור מהמדידה במרכז?",
      "עוצמת האור והגובה זהים לכל הגופים. מוציאים אותם מחוץ לסוגריים ומסמנים את סכום התרומות הזוויתיות באות אחת.",
      r`D=2\cos^3\alpha_1+4\cos^3\alpha_2`,
      r`E_A=\frac{I}{h^2}D`) +
    step("כופלים בגובה בריבוע ומחלקים בסכום",
      "מתקבלת עוצמת האור בקנדלה של גוף אחד. להצבה חוזרת שתי הקבוצות יחד צריכות לתת את המדידה המקורית בלוקס.",
      r`E_A h^2=ID`,
      r`I=\frac{E_Ah^2}{2\cos^3\alpha_1+4\cos^3\alpha_2}`,
      r`104.27+95.73=200\,\mathrm{lx}`)));

  add([
    ['reform-8', r`I=\frac{\Phi}{\Omega}`],
    ['reform-8', r`\Phi=I\cdot\Omega`],
    [8, r`I=\frac{\Phi}{\Omega}`],
    [8, r`\Phi=I\cdot\Omega`]
  ], card(book + "19 · שטף אור, עוצמת אור וזווית מרחבית",
    step("מה מודדים בקנדלה?",
      "כאשר עוצמת האור אחידה בתחום נתון, מחלקים את השטף בלומן בזווית המרחבית בסטרדיאן. כופלים חזרה בזווית כדי למצוא את השטף.",
      r`I=\frac{\Phi}{\Omega}\qquad \Phi=I\Omega`) +
    step("למה דווקא שני פאי?",
      "כדור שלם תופס ארבעה פאי סטרדיאנים. בשאלה האור מתפזר באופן אחיד רק בחצי הכדור התחתון. משתמשים בחצי מהערך ומקבלים את שטף האור של גוף אחד.",
      r`\Omega=\frac{4\pi}{2}=2\pi\,\mathrm{sr}`,
      r`\Phi=2\pi I`)));

  add([
    ['reform-8', r`\eta_E=\frac{\Phi}{P}`],
    ['reform-8', r`P=\frac{\Phi}{\eta_E}`],
    ['reform-8', r`333.56\cdot100=33356\ \mathrm{lm}`],
    [8, r`\eta_E=\frac{\Phi}{P}`],
    [8, r`P=\frac{\Phi}{\eta_E}`]
  ], card(book + "19 · נצילות אורית",
    step("מה פירוש מאה לומן לוואט?",
      "כל ואט חשמלי מפיק כאן מאה לומן. לכן הנצילות האורית היא שטף האור חלקי ההספק החשמלי. לנתון הזה יש יחידות.",
      r`\eta_E=\frac{\Phi}{P}`) +
    step("מבודדים את ההספק",
      "כופלים בהספק ומחלקים בנצילות האורית. לומן חלקי לומן לוואט משאיר ואט. מציבים את השטף של גוף אחד.",
      r`\eta_E P=\Phi\qquad P=\frac{\Phi}{\eta_E}`,
      r`P\approx\frac{33356}{100}=333.56\,W`)));

  add([
    ['reform-9', r`Z_\Sigma=(0.875+j5.93586)+(0.05+j0.6)`],
    ['reform-9', r`\lvert Z_\Sigma\rvert=\sqrt{0.925^2+6.53586^2}`],
    [9, r`|Z_k|=|0.925+j6.53586|\approx6.601\ \mathrm{m\Omega}`]
  ], card("חוק אוהם ומשפט פיתגורס · חלופת הייחוס בסעיף א׳",
    step("מתי משתמשים בחלופה הזאת?",
      "רק אם עכבת הרשת כבר מיוחסת לצד של 400 וולט. במקרה הזה מחברים אותה ישירות לעכבת השנאי. כל הערכים בשורה במילי־אוהם.",
      r`R=0.875+0.05=0.925`,
      r`X\approx5.93586+0.6=6.53586`) +
    step("מוצאים את אורך וקטור העכבה",
      "ההתנגדות וההיגב מאונכים ולכן מחברים ריבועים ומוציאים שורש.",
      r`|Z_k|=\sqrt{R^2+X^2}\approx6.601\,\mathrm{m\Omega}`)));

  add([
    ['reform-9', r`Q_{goal}=P\tan(\cos^{-1}(PF_{goal}))`],
    ['reform-9', r`Q_C=Q-Q_{goal}=592.47-393.45`],
    ['reform-9', r`Q^{\prime}=592.47-5\cdot40=392.47\ \mathrm{kvar}`],
    [9, r`Q_c=P(\tan\varphi_1-\tan\varphi_2)`],
    [9, r`Q_c=Q-P\tan(\cos^{-1}(\mathrm{PF}_{2}))`],
    [9, r`\underline S_2=P+j(Q-Q_c)`]
  ], card(book + "6, 16 · משולש ההספקים ושיפור מקדם ההספק",
    step("מה משתנה כשמוסיפים קבלים?",
      "בקירוב ההספק הפעיל נשאר קבוע. הקבלים מספקים חלק מההספק התגובתי במקום הרשת. מסמנים את גודל הקיזוז בערך חיובי ומחסרים אותו מהעומס ההשראתי.",
      r`Q_2=Q_1-Q_c\qquad Q_c=Q_1-Q_2`,
      r`\underline S_2=P+j(Q_1-Q_c)`) +
    step("כותבים את שני המצבים בעזרת טנגנס",
      "במשולש ההספקים טנגנס הוא התגובתי חלקי הפעיל. מציבים לפני ואחרי ומוציאים את ההספק הפעיל מחוץ לסוגריים.",
      r`Q_1=P\tan\varphi_1\qquad Q_2=P\tan\varphi_2`,
      r`Q_c=P(\tan\varphi_1-\tan\varphi_2)`) +
    step("למה בפתרון מופיע רק טנגנס אחד?",
      "כבר חיברנו בטבלה את ההספק התגובתי לפני התיקון. לכן מציבים אותו ישירות. את זווית היעד מוצאים בקוסינוס הפוך. אחרי בחירת הסוללות מציבים את הקיזוז שנבחר בפועל.",
      r`\varphi_2=\cos^{-1}(0.92)`,
      r`Q_c=Q_1-P\tan\varphi_2\approx199.017\,\mathrm{kvar}`)));

  add([
    [9, r`n=\frac{Q_c}{Q_{\rm unit}}\approx\frac{199.017}{40}\approx4.9754`]
  ], card("נתוני שאלה 9 · סוללות זהות של 40 קילוואר",
    step("כמה נותנות כל הסוללות יחד?",
      "בקיזוז במקביל ההספקים התגובתיים מתחברים. כשהסוללות זהות כופלים את ההספק של אחת בכמות.",
      r`Q_{\rm bank}=nQ_{\rm unit}`) +
    step("מחלקים כדי למצוא כמות",
      "צריך להגיע לפחות לקיזוז המחושב. ארבע סוללות יתנו רק 160 קילוואר. לכן בוחרים חמש ובודקים את המצב אחרי קיזוז של 200 קילוואר.",
      r`n\ge\frac{199.017}{40}\approx4.9754`,
      r`5\cdot40=200\,\mathrm{kvar}`)));

  add([
    ['reform-9', r`I_C=\frac{Q_{unit}}{\sqrt3\,U}=\frac{40\,000}{\sqrt3\cdot400}`],
    [9, r`I_c=\frac{Q_c}{\sqrt3\cdotU}`]
  ], card(book + "16 · זרם קו של סוללת קבלים תלת־מופעית",
    step("למה אין מקדם הספק במכנה?",
      "בסוללה אידאלית ההספק הפעיל אפס. זווית ההספק היא מינוס תשעים מעלות ולכן גודל הסינוס הוא אחת. משתמשים בגודל ההספק התגובתי של הסוללה.",
      r`|Q|=\sqrt3 U_L I_L|\sin\varphi|`,
      r`Q_c=\sqrt3 U_L I_c`) +
    step("מבודדים את זרם הקו",
      "מחלקים במתח הקווי ובשורש שלוש. כאן מחשבים מוליך לסוללה אחת ולכן מציבים 40 אלף ואר.",
      r`I_c=\frac{Q_c}{\sqrt3 U_L}=\frac{40000}{\sqrt3\cdot400}\approx57.74\,A`)));

  add([
    ['reform-9', r`\beta=\frac{S^{\prime}}{S_n}=\frac{1003.53}{1600}=0.6272`],
    [9, r`\beta=\frac{|S_2|}{S_n}\approx\frac{1003.53}{1600}\approx0.6272`]
  ], card(book + "21, 24 · מקדם העמסת שנאי",
    step("איזה חלק מהדירוג מנוצל?",
      "מחלקים את גודל ההספק המדומה שהשנאי מספק כעת בדירוג שלו. אחרי הקיזוז מחשבים את הגודל לפי הרכיב התגובתי שנותר.",
      r`|S_2|=\sqrt{P^2+(Q-Q_c)^2}`,
      r`\beta=\frac{|S_2|}{S_n}`) +
    step("בודקים את היחידות ואת הבסיס",
      "שני ההספקים בקילו־וולט־אמפר ולכן מתקבל יחס ללא יחידות. כאן הבסיס הוא השנאי של 1600. בסעיף ההשוואה בין שני שנאים הבסיס משתנה לדירוג של יחידה אחת.",
      r`\beta\approx1003.53/1600\approx0.6272`)));

  add([
    ['reform-9', r`\beta_*=\sqrt{\frac{N(N+1)P_0}{P_{Cu,n}}}=\sqrt{\frac{1\cdot2\cdot0.8}{7}}`],
    [9, r`\beta=\sqrt{\frac{N(N+1)\cdot\Delta P_{Fe}}{\Delta P_{Cu,n}}}`],
    [9, r`S_{\rm switch}=\beta S_n\approx0.47809\cdot800\approx382.47\ \mathrm{kVA}`]
  ], card(book + "21, 24 · פיתוח נקודת המעבר בין מספרי שנאים",
    step("מגדירים עומס ביחס לשנאי אחד",
      "מחלקים את ההספק הכולל בדירוג של יחידה אחת. כשיש כמה שנאים זהים שחולקים בעומס שווה בשווה, חלק העומס של כל שנאי קטן פי מספר השנאים. נסמן את הפסדי הברזל הקבועים של שנאי אחד באות F ואת הפסדי הנחושת הנקובים שלו באות C.",
      r`\beta=S_{\rm total}/S_n\qquad \beta_{\rm unit}=\beta/N`,
      r`F=\Delta P_{Fe}\qquad C=\Delta P_{Cu,n}`) +
    step("כותבים את סך ההפסדים",
      "הפסדי הנחושת משתנים עם ריבוע הזרם. כופלים את ההפסד של יחידה אחת במספר היחידות ומצמצמים גורם אחד של מספר השנאים.",
      r`P_N=N\left[F+C\left(\frac{\beta}{N}\right)^2\right]`,
      r`P_N=NF+\frac{C\beta^2}{N}`) +
    step("משווים לפני ואחרי חיבור שנאי נוסף",
      "בנקודת המעבר ההפסדים שווים. מעבירים את הפסדי הברזל לצד אחד ואת הפסדי הנחושת לצד השני.",
      r`NF+\frac{C\beta^2}{N}=(N+1)F+\frac{C\beta^2}{N+1}`,
      r`F=C\beta^2\left(\frac1N-\frac1{N+1}\right)`) +
    step("עושים מכנה משותף ומוציאים שורש",
      "במונה נשאר אחד. כופלים במכנה, מחלקים בהפסדי הנחושת הנקובים ובוחרים שורש חיובי כי העומס חיובי.",
      r`\frac1N-\frac1{N+1}=\frac{(N+1)-N}{N(N+1)}`,
      r`\beta^2=\frac{N(N+1)F}{C}`,
      r`\beta=\sqrt{\frac{N(N+1)\Delta P_{Fe}}{\Delta P_{Cu,n}}}`) +
    step("חוזרים להספק",
      "לפני החיבור פועל שנאי אחד ולכן מציבים אחת. מכפילים בדירוג של שנאי אחד. מעל הסף, בהנחות התרגיל, החיסכון בהפסדי הנחושת של שני השנאים גדול מתוספת הפסדי הברזל.",
      r`S_{\rm switch}=\beta S_n`,
      r`S_{\rm switch}=800\sqrt{\frac{2\cdot0.8}{7}}\approx382.47\,\mathrm{kVA}`)));

  add([
    [9, r`P_{loss,1}=0.8+7\left(\frac{382.47}{800}\right)^2\approx2.4\ \mathrm{kW}`],
    [9, r`P_{loss,2}=2\left[0.8+7\left(\frac{382.47/2}{800}\right)^2\right]\approx2.4\ \mathrm{kW}`]
  ], card(book + "24 · הפסדי שנאי כתלות בעומס · בדיקת נקודת המעבר",
    step("מחשבים הפסד לשנאי אחד",
      "במתח קבוע מניחים הפסדי ברזל קבועים. הפסדי הנחושת פרופורציונליים לריבוע הזרם ולכן לריבוע החלק מהעומס הנקוב. מציבים 0.8 ו־7 בקילוואט.",
      r`P_{\rm unit}=0.8+7\left(\frac{S_{\rm unit}}{800}\right)^2`) +
    step("מחלקים את העומס ומחברים הפסדים",
      "בשנאי אחד כל העומס עליו. בשניים זהים כל אחד נושא חצי, אבל סופרים את ההפסד של שניהם. בנקודת המעבר שתי התוצאות שוות בקירוב.",
      r`P_1=0.8+7\left(\frac{S}{800}\right)^2`,
      r`P_2=2\left[0.8+7\left(\frac{S/2}{800}\right)^2\right]`,
      r`P_1\approx P_2\approx2.4\,\mathrm{kW}`)));

  // 90624 · שאלה 4. כל קו מסוגל לשאת את הביקוש. ארבעת הכבלים בהצעה שנבחרה חולקים את הזרם.
  const demand = r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
  const peak = r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
  const threePhase = r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  const relative = r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`;
  const knappRef = book+'6 · סעיף 2.1 · נוסחת קנאפ לרשת השראתית, שורת רשת תלת־מופעית';
  const ampacityRef = rules+' · תקנה 8(א) עמ׳ 374–375 · טבלאות 1, 4 ו־90.4 בעמ׳ 380, 382 ו־392';
  const conductors = book+'8 · רכיבי העכבה בחתך אחיד, ועמ׳ 13 · קו הולכה';

  add([
    [4, r`P=nP_{\rm unit}k=8\cdot3\cdot0.5=12\ \mathrm{kW}`]
  ], card('שאלון 90624 · עמ׳ 5 · טבלה לשאלה 4, שורת המכשירים הממונעים',
    step('מהו ההספק המותקן?', 'כופלים את הכמות בהספק החשמלי ליחידה.',
      r`P_{\rm installed}=nP_{\rm unit}=8\cdot3=24\ \mathrm{kW}`) +
    step('כמה נדרש בו־זמנית?', 'כופלים במקדם הבו־זמניות. מקדם ההספק בעמודה האחרונה ישמש לחישוב ההספק התגובתי.',
      r`P=nP_{\rm unit}k=24\cdot0.5=12\ \mathrm{kW}`)));

  add([
    [4, demand],
    [4, r`P\sin\varphi=Q\cos\varphi`],
    [4, r`Q=P\frac{\sin\varphi}{\cos\varphi}=P\tan\varphi`],
    [4, r`\varphi=\cos^{-1}(\mathrm{PF})`],
    [4, r`Q=P\tan(\cos^{-1}\mathrm{PF})`]
  ], card(book+'6 · נוסחאות כלליות, הספקים',
    step('מתחילים בשורת ההספקים המלאה', 'משווים את הגדלים בשתי צורות הכתיבה של אותו הספק. כופלים במכנים כששניהם שונים מאפס.',
      demand, r`P\sin\varphi=Q\cos\varphi`) +
    step('למה דווקא טנגנס?', 'מחלקים בקוסינוס ומשתמשים בזהות לטנגנס. במצב מעלות מוצאים את הזווית בעזרת קוסינוס הפוך. בתאורה הזווית אפס וההספק התגובתי אפס.',
      r`Q=P\frac{\sin\varphi}{\cos\varphi}=P\tan\varphi`,
      r`\varphi=\cos^{-1}(\mathrm{PF})`,
      r`Q=12\tan(\cos^{-1}0.95)\approx3.94\ \mathrm{kvar}`)));

  add([
    [4, r`P_\Sigma=276.20\ \mathrm{kW}`],
    [4, r`Q_\Sigma\approx126.3714366\ \mathrm{kvar}`],
    [4, r`|S_\Sigma|=\sqrt{P_\Sigma^2+Q_\Sigma^2}`]
  ], card(book+'6 · הספקים · טבלה לשאלה 4 ומשפט פיתגורס',
    step('מחברים את שבע הקבוצות', 'הספק פעיל ותגובתי הם רכיבים מאונכים. מסכמים כל רכיב בנפרד. בהנחה שהעומסים השראתיים התרומות התגובתיות חיוביות או אפס. שומרים את הספרות לפני עיגול.',
      r`P_\Sigma=12+50+5+80+66+27.2+36`,
      r`P_\Sigma=276.20\ \mathrm{kW}`,
      r`Q_\Sigma=\sum_iQ_i\approx126.3714366\ \mathrm{kvar}`) +
    step('מוצאים את היתר', 'גודל ההספק המדומה הוא השורש של סכום הריבועים של שני הניצבים.',
      r`|S_\Sigma|^2=P_\Sigma^2+Q_\Sigma^2`,
      r`|S_\Sigma|\approx\sqrt{276.20^2+126.3714366^2}`,
      r`|S_\Sigma|\approx303.73702\ \mathrm{kVA}`)));

  add([
    [4, r`\cos\varphi=\frac{P_\Sigma}{|S_\Sigma|}\approx\frac{276.20}{303.73702}`],
    [4, r`\sin\varphi=\frac{Q_\Sigma}{|S_\Sigma|}\approx\frac{126.3714366}{303.73702}`]
  ], card(book+'6 · הספקים · יחס הניצבים ליתר',
    step('חוזרים לשורת ההספקים', 'לוקחים את הגדלים ומבודדים את הקוסינוס ואת הסינוס. כאן משתמשים בסכומים של כל הלוח.',
      demand,
      r`P_\Sigma=|S_\Sigma|\cos\varphi`,
      r`Q_\Sigma=|S_\Sigma|\sin\varphi`) +
    step('מחלקים בגודל ההספק המדומה', 'היחסים חסרי יחידות. נשתמש בשניהם בנוסחת קנאפ. בדיקה מהירה היא שסכום הריבועים שלהם שווה לאחת.',
      r`\cos\varphi=\frac{P_\Sigma}{|S_\Sigma|}\approx0.90933926`,
      r`\sin\varphi=\frac{Q_\Sigma}{|S_\Sigma|}\approx0.41605542`)));

  add([
    [4, peak],
    [4, r`I_b=I_{\max}\approx\frac{303.73702\cdot1000}{\sqrt3\cdot400}`],
    [4, r`I_b\approx438.41\ \mathrm A`]
  ], card(book+'20 · פרק 7, השורה הראשונה לרשת תלת־מופעית',
    step('נוסחת זרם העומס המרבי', 'ברשת המאוזנת שבדוגמה משתמשים בביקוש המרבי לאחר בו־זמניות. באגף עם ההספק המדומה כבר נכלל מקדם ההספק.',
      peak) +
    step('מציבים וולט־אמפר ומתח בין המופעים', 'כופלים באלף כדי להמיר מקילו־וולט־אמפר. לפי תקנה 6(ב)(1) בתקנות אתרים רפואיים, עמ׳ 417, כל קו נדרש לשאת בעצמו את מלוא העומס.',
      r`I_b=I_{\max}\approx\frac{303.73702\cdot1000}{\sqrt3\cdot400}`,
      r`I_b\approx438.40663\ \mathrm A\approx438.41\ \mathrm A`)));

  add([
    [4, r`I'_z=I_z\cdot c`],
    [4, r`c=C_T\cdot C_g`],
    [4, r`2\cdot257\cdot0.95\cdot0.80=390.64\ \mathrm A`],
    [4, r`390.64<438.41`]
  ], card(ampacityRef,
    step('מתקנים את זרם הטבלה', 'שיטה ו׳ בעמ׳ 397 מובילה לטבלה 90.4. בעמודת נחושת תלת־מופעית ובשורת 120 ממ״ר קוראים 257 אמפר לכבל. בטבלה 1 קוראים בשורת 40 מעלות ובעמודת בידוד 90 מעלות.',
      r`I'_z=I_z\cdot c`,r`c=C_T\cdot C_g`,r`C_T=0.95`) +
    step('בודקים זוג כבלים', 'בטבלה 4 שורה 1 לשני כבלים צמודים המקדם הוא 0.80. מחברים את הזרמים המותרים אחרי תיקון ומשווים לזרם הביקוש. לזוג אין די כושר העמסה. לארבעה כבלים נחזור לטבלה וניקח 0.65.',
      r`I'_{z,\Sigma}=2\cdot257\cdot0.95\cdot0.80`,
      r`390.64\ \mathrm A<438.41\ \mathrm A`)));

  add([
    [4, r`I_{\mathrm{cable}}=\frac{I_b}{4}\approx\frac{438.40663}{4}\approx109.60\ \mathrm A`]
  ], card('תקנות אתרים רפואיים · תקנה 6(ב)(1), עמ׳ 417 · תקנות העמסה והגנה, תקנה 8(א), עמ׳ 374–375',
    step('אילו קווים עובדים יחד?', 'בכל מצב עבודה יציב קו אחד נושא את מלוא העומס. בתוך הקו הפעיל יש ארבעה מסלולים זהים במקביל לכל מופע. סכום הזרמים בהם שווה לזרם במופע.',
      r`I_b=I_1+I_2+I_3+I_4=4I_{\mathrm{cable}}`) +
    step('מחלקים בארבע', 'בהנחת חלוקה שווה מקבלים את זרם העבודה בכבל אחד. במפל המתח נשתמש בזרם המלא ובעכבה השקולה.',
      r`I_{\mathrm{cable}}=\frac{I_b}{4}\approx109.60\ \mathrm A`)));

  add([
    [4, r`I_b\le I_n\le I_z^\prime`],
    [4, r`I_n\le m\cdot I_z\cdot C_T\cdot C_g`],
    [4, r`I_{z,\rm req}=\frac{I_n}{m C_T C_g}`],
    [4, r`I'_z=224\cdot0.95\cdot0.65=138.32\ \mathrm A`],
    [4, r`I'_{z,\Sigma}=4\cdot138.32=553.28\ \mathrm A`],
    [4, r`438.41\le500\le553.28`]
  ], card(ampacityRef,
    step('איזה זרם נחפש בטבלה?', 'מניחים מפסק אוטומטי מתכוונן עם כוונון עומס של 500 אמפר. לכל כבל מתקנים את זרם הטבלה. לקו כולו כופלים במספר הכבלים הזהים במקביל.',
      r`I_b\le I_n\le I'_{z,\Sigma}`,r`I'_z=I_z\cdot c`,
      r`I_n\le m\cdot I_z\cdot C_T\cdot C_g`) +
    step('מחלקים בשלושה גורמים חיוביים', 'כיוון האי־שוויון נשמר. בטבלה 90.4 בשורת 70 ממ״ר קוראים 186 אמפר. השורה הראשונה שמספיקה היא 95 ממ״ר, ובה 224 אמפר לכבל.',
      r`I_z\ge \frac{I_n}{m C_T C_g}`,
      r`I_{z,\rm req}=\frac{500}{4\cdot0.95\cdot0.65}\approx202.43\ \mathrm A`) +
    step('בודקים את הכיוון ההפוך', 'מחשבים את הזרם המותר לכבל בודד ולרביעייה ומשווים לזרם הביקוש ולכוונון.',
      r`I'_z=224\cdot0.95\cdot0.65=138.32\ \mathrm A`,
      r`I'_{z,\Sigma}=4\cdot138.32=553.28\ \mathrm A`,
      r`438.41\le500\le553.28\quad[\mathrm A]`)));

  add([
    [4, r`I_2\le1.45\cdot I'_z`],
    [4, r`I_2=1.3 I_n=1.3\cdot500=650\ \mathrm A`],
    [4, r`1.45 I'_{z,\Sigma}=1.45\cdot553.28=802.256\ \mathrm A`],
    [4, r`650\le802.256`]
  ], card(rules+' · תנאי ההגנה השני',
    step('מה מכפילים ב־1.3?', 'בטבלה בעמ׳ 373, בשורת מפסק אוטומטי הניתן לכוונון, קוראים את המקדם לזרם השימוט. מכפילים אותו בכוונון שנבחר.',
      r`I_2=1.3I_n=1.3\cdot500=650\ \mathrm A`) +
    step('מה מכפילים ב־1.45?', 'תקנה 6(א) קובעת את גבול ההשוואה לפי הזרם המותר המתוקן. במבטח משותף משווים לזרם המותר בכל ארבעת הכבלים יחד.',
      r`I_2\le1.45 I'_{z,\Sigma}`,
      r`1.45\cdot553.28=802.256\ \mathrm A`,
      r`650\le802.256\quad[\mathrm A]`)));

  add([
    [4, r`\rho_{\mathrm{Cu}}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`],
    [4, r`\rho=0.022\ \Omega\cdot\mathrm{mm^2/m}`],
    [4, r`x_0=0.08\ \Omega/\mathrm{km}`]
  ], card(book+'6 · התנגדות סגולית לנחושת · הנחות הפתרון',
    step('מה מופיע בנוסחאון?', 'חזקה מינוס אחת פירושה אחד חלקי המספר. זהו ערך הייחוס לנחושת.',
      r`\rho_{\mathrm{Cu}}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,
      r`57^{-1}=\frac{1}{57}`) +
    step('מה נבחר לדוגמה?', 'התנגדות סגולית של נחושת חמה והיגב לקילומטר לא נמסרו בשאלון. להלן הנחות הדוגמה. טמפרטורת האוויר לבדה אינה קובעת את טמפרטורת המוליך.',
      r`\rho=0.022\ \Omega\cdot\mathrm{mm^2/m}`,
      r`x_0=0.08\ \Omega/\mathrm{km}`)));

  add([
    [4, r`Z_l=R_l+jX_l`],
    [4, r`R_l=r_0\cdot l\qquad X_l=x_0\cdot l`],
    [4, r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`],
    [4, r`X_\Sigma=X_0\cdot\sum l_i`],
    [4, r`Z_\Sigma=R_\Sigma+jX_\Sigma`],
    [4, r`R_1=\frac{0.022}{95}\cdot80\approx0.01852632\ \Omega`],
    [4, r`80\ \mathrm m=\frac{80}{1000}\ \mathrm{km}=0.080\ \mathrm{km}`],
    [4, r`X_1=0.08\cdot0.080=0.0064\ \Omega`]
  ], card(conductors,
    step('מחשבים את רכיבי העכבה בכבל אחד', 'ברכיבי קו הולכה בעמ׳ 13 מופיעים התנגדות והיגב ליחידת אורך. בעמ׳ 8 ההתנגדות נכתבת בעזרת ההתנגדות הסגולית ושטח החתך.',
      r`Z_l=R_l+jX_l`,r`R_l=r_0\cdot l\quad X_l=x_0\cdot l`,
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,r`Z_\Sigma=R_\Sigma+jX_\Sigma`) +
    step('מתאימים יחידות', 'בכל מסלול קטע יחיד של 80 מטר. במקביל אין מחברים את אורכי המסלולים. להיגב ממירים את האורך לקילומטרים. ערכי ההתנגדות הסגולית וההיגב ליחידת אורך הם הנחות.',
      r`R_1=\frac{0.022}{95}\cdot80\approx0.01852632\ \Omega`,
      r`80\ \mathrm m=\frac{80}{1000}\ \mathrm{km}`,
      r`X_1=0.08\cdot0.080=0.0064\ \Omega`)));

  add([
    [4, r`\frac{1}{Z_L}=\frac{1}{Z_1}+\frac{1}{Z_1}+\frac{1}{Z_1}+\frac{1}{Z_1}=\frac{4}{Z_1}`],
    [4, r`Z_L=\frac{Z_1}{4}=\frac{R_1}{4}+j\frac{X_1}{4}`],
    [4, r`R_L=\frac{R_1}{4}\approx0.00463158\ \Omega`],
    [4, r`X_L=\frac{X_1}{4}=\frac{0.0064}{4}=0.0016\ \Omega`]
  ], card(conductors+' · פיתוח לפי חיבור במקביל',
    step('ארבעה מסלולים זהים', 'לכל מסלול אותה עכבה. במקביל מחברים את ההופכיים של העכבות. מניחים חלוקת זרם שווה והשפעה הדדית זניחה.',
      r`Z_1=R_1+jX_1`,
      r`\frac1{Z_L}=\frac1{Z_1}+\frac1{Z_1}+\frac1{Z_1}+\frac1{Z_1}=\frac4{Z_1}`) +
    step('הופכים ומפרידים לרכיבים', 'החלוקה בארבע חלה על ההתנגדות וגם על ההיגב. עם הרכיבים השקולים האלה משתמשים בזרם הקו כולו.',
      r`Z_L=\frac{Z_1}{4}=\frac{R_1}{4}+j\frac{X_1}{4}`,
      r`R_L=\frac{R_1}{4}\approx0.00463158\ \Omega`,
      r`X_L=\frac{0.0064}{4}=0.0016\ \Omega`)));

  add([
    [4, threePhase]
  ], card(knappRef,
    step('פותחים את השורה התלת־מופעית', 'כופלים את ההתנגדות בקוסינוס ואת ההיגב בסינוס של זווית העומס הכולל. כאן העומס השראתי ולכן התרומות מתחברות בתוך הסוגריים.',
      threePhase) +
    step('איזה זרם מתאים לעכבה השקולה?', 'מחשבים רכיבים שקולים לכל הקו הפעיל. כבר חילקנו את שניהם בארבע, ולכן מציבים את זרם הקו שחישבנו לפי עמ׳ 20. בשני קווי הזינה משתמשים לסירוגין. בחלופת שלושה כבלים נחלק את רכיבי העכבה בשלוש ונשמור על אותו זרם קו.',
      r`R_L=\frac{R_1}{4},\qquad X_L=\frac{X_1}{4}`,
      peak, r`I=I_b\approx438.40663\ \mathrm A`)));

  add([
    [4, r`\begin{gathered}\Delta U\approx\sqrt3\cdot438.40663\\{}\cdot(0.00463158\cdot0.90933926\\{}+0.0016\cdot0.41605542)\end{gathered}`],
    [4, r`\Delta U\approx3.703591\ \mathrm V\approx3.704\ \mathrm V`]
  ], card(knappRef+' · ארבעה כבלים, 95 ממ״ר למופע',
    step('שומרים את הזרם המלא', 'מציבים את הרכיבים השקולים של ארבעת הכבלים ואת הסינוס והקוסינוס ממשולש ההספקים של הלוח כולו.',
      threePhase,
      r`R_L\cos\varphi\approx0.00463158\cdot0.90933926`,
      r`\approx0.00421168\ \Omega`,
      r`X_L\sin\varphi\approx0.0016\cdot0.41605542`,
      r`\approx0.00066569\ \Omega`) +
    step('מחברים ומכפילים', 'כופלים את שני הרכיבים יחד בשורש שלוש ובזרם העבודה. משתמשים במחשבון בערכים השמורים לפני העיגול. האורך כבר כלול ברכיבי העכבה.',
      r`\begin{gathered}\Delta U\approx\sqrt3\cdot438.40663\\{}\cdot(0.00421168+0.00066569)\end{gathered}`,
      r`\Delta U\approx3.703591\ \mathrm V\approx3.704\ \mathrm V`)));

  add([
    [4, relative],
    [4, r`\Delta U_{\rm limit}=\frac{1}{100}\cdot400=4\ \mathrm V`],
    [4, r`\Delta U_{\%}\approx\frac{3.703591}{400}\cdot100`],
    [4, r`U_{\mathrm{end}}\approx400-3.703591\approx396.30\ \mathrm V`]
  ], card(book+'6 · סעיף 2.1 · מפל המתח באחוזים',
    step('מוצאים את הגבול בוולטים', 'מכפילים במתח הקווי ומחלקים במאה. בסעיף א׳ נדרש מפל קטן ממש מאחוז אחד.',
      relative,
      r`\Delta U_{\rm limit}=\frac{1}{100}\cdot400=4\ \mathrm V`) +
    step('משווים את שתי הבחירות', 'בארבעה כבלים בחתך 95 ממ״ר המפל קטן מארבעה וולט. המתח המשוער בקצה שווה למתח בתחילת הקו פחות המפל. בחלופת שלושה כבלים בחתך 120 ממ״ר מציבים באותה נוסחה את המפל החדש.',
      r`\frac{3.703591}{400}\cdot100\approx0.926\%<1\%`,
      r`U_{\mathrm{end}}\approx400-3.703591\approx396.30\ \mathrm V`,
      r`\frac{4.049759}{400}\cdot100`, r`\approx1.01244\%>1\%`)));

  add([
    [4, r`R_L\cos\varphi+X_L\sin\varphi<\frac{4}{\sqrt3\cdot I}`],
    [4, r`R_L<R_{\rm lim}=\frac{4/(\sqrt3\cdot I)-X_L\sin\varphi}{\cos\varphi}`],
    [4, r`R_{\rm lim}\approx\frac{\frac{4}{\sqrt3\cdot438.40663}-0.0016\cdot0.41605542}{0.90933926}`],
    [4, r`R_L=\frac{\rho l}{4A}<R_{\rm lim}`],
    [4, r`A>\frac{\rho l}{4 R_{\rm lim}}=\frac{0.022\cdot80}{4 R_{\rm lim}}`]
  ], card(knappRef+' · פיתוח החתך מתוך דרישת סעיף א׳',
    step('מבודדים את ההתנגדות מנוסחת קנאפ', 'המפל חייב להיות קטן מארבעה וולט. מחלקים בגורם החיובי שמחוץ לסוגריים, מחסרים את תרומת ההיגב ומחלקים בקוסינוס החיובי.',
      threePhase,
      r`R_L\cos\varphi+X_L\sin\varphi<\frac{4}{\sqrt3 I}`,
      r`R_L<R_{\rm lim}=\frac{4/(\sqrt3 I)-X_L\sin\varphi}{\cos\varphi}`,
      r`R_{\rm lim}\approx\frac{\frac4{\sqrt3\cdot438.40663}-0.0016\cdot0.41605542}{0.90933926}`,
      r`R_{\rm lim}\approx0.00506085\ \Omega`) +
    step('עוברים מהתנגדות לחתך', 'מעמ׳ 8 לוקחים את התנגדות המסלול היחיד ומחלקים בארבע. כופלים בחתך החיובי ומחלקים בגבול ההתנגדות החיובי. רק אז כותבים את החתך בצד שמאל. נבחר 95 ממ״ר לאחר בדיקת ההעמסה.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`R_L=\frac{\rho l}{4A}<R_{\rm lim}`,
      r`\rho l<4A R_{\rm lim}`,
      r`A>\frac{\rho l}{4R_{\rm lim}}=\frac{0.022\cdot80}{4R_{\rm lim}}`,
      r`\frac{\rho l}{4R_{\rm lim}}\approx86.942\ \mathrm{mm^2}`)));

  add([
    [4, r`I_{z,\rm req}=\frac{500}{3\cdot0.95\cdot0.70}\approx250.63\ \mathrm A`],
    [4, r`I'_{z,\Sigma}=3\cdot257\cdot0.95\cdot0.70`],
    [4, r`438.41\le500\le512.715`],
    [4, r`1.3\cdot500=650<1.45\cdot512.715`],
    [4, r`1.45\cdot512.715\approx743.44\ \mathrm A`]
  ], card(ampacityRef+' · חלופת שלושה כבלים',
    step('חוזרים לשורת החתך', 'כוונון המפסק נשאר 500 אמפר. כששלושה כבלים צמודים בקו, מקדם הקיבוץ משורה 1 בטבלה 4 הוא 0.70. בטבלה 90.4 בעמודת נחושת תלת־מופעית שורת 120 ממ״ר נותנת 257 אמפר לכבל.',
      r`I_b\le I_n\le I'_{z,\Sigma}`, r`I'_z=I_z\cdot c`,
      r`I_{z,\rm req}=\frac{I_n}{m C_T C_g}`,
      r`=\frac{500}{3\cdot0.95\cdot0.70}\approx250.63\ \mathrm A`,
      r`I'_{z,\Sigma}=3\cdot257\cdot0.95\cdot0.70`,
      r`=512.715\ \mathrm A`) +
    step('בודקים את שני התנאים', 'זרם העבודה נשאר כפי שהיה. כופלים את הכוונון במקדם למפסק מתכוונן מעמ׳ 373 ומשווים לגבול בתנאי השני. ההעמסה אפשרית. עדיין צריך לבדוק את מפל המתח.',
      r`438.41\le500\le512.715\quad[\mathrm A]`,
      r`I_2=1.3I_n\le1.45I'_{z,\Sigma}`,
      r`650\ \mathrm A<1.45\cdot512.715\ \mathrm A\approx743.44\ \mathrm A`)));

  add([
    [4, r`R_L=\frac{0.022\cdot80}{3\cdot120}\approx0.00488889\ \Omega`],
    [4, r`X_L=\frac{0.08\cdot0.080}{3}\approx0.00213333\ \Omega`],
    [4, r`\begin{gathered}\Delta U\approx\sqrt3\cdot438.40663\\{}\cdot(0.00488889\cdot0.90933926\\{}+0.00213333\cdot0.41605542)\end{gathered}`],
    [4, r`\Delta U\approx4.049759\ \mathrm V\approx4.05\ \mathrm V`],
    [4, r`\Delta U_{\%}\approx\frac{4.049759}{400}\cdot100\approx1.01244\%>1\%`]
  ], card(knappRef+' · חלופת שלושה כבלים · עכבת הקו בעמ׳ 8',
    step('מעדכנים את שני הרכיבים', 'בכל מסלול חתך המופע גדל ל־120 ממ״ר. ההיגב לקילומטר נשאר כשהיה. מחלקים את ההתנגדות ואת ההיגב של מסלול אחד בשלוש לפי מספר הכבלים בחלופה.',
      r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,
      r`X_\Sigma=X_0\cdot\sum l_i`,
      r`R_L=\frac{0.022\cdot80}{3\cdot120}\approx0.00488889\ \Omega`,
      r`X_L=\frac{0.08\cdot0.080}{3}\approx0.00213333\ \Omega`) +
    step('שומרים על זרם הביקוש', '500 אמפר הוא כוונון הגנת העומס. הזרם בנוסחה נקבע לפי אותם צרכנים ולכן נשאר כ־438.41 אמפר. בהנחות הפתרון המפל גדול מארבעה וולט והחלופה נפסלת.',
      threePhase,
      r`\begin{gathered}\Delta U\approx\sqrt3\cdot438.40663\\{}\cdot(0.00488889\cdot0.90933926\\{}+0.00213333\cdot0.41605542)\end{gathered}`,
      r`\Delta U\approx4.049759\ \mathrm V\approx4.05\ \mathrm V`,
      relative, r`\frac{4.049759}{400}\cdot100`, r`\approx1.01244\%>1\%`)));

  add([
    [4, r`I_{e,K1},I_{e,K2}\ge I_b`]
  ], card('תקנות החשמל (מיתקני חשמל באתרים רפואיים), תקנה 6(ב)(1), (4)–(5), עמ׳ 417–418 · מסקנה מתרשים ההחלפה',
    step('עוקבים אחרי הזרם כשהזנה אחת פועלת', 'בכל מצב יציב מגען אחד נושא לבדו את מלוא זרם העבודה. לכן בודקים כל אחד מהם בנפרד.',
      r`I_{K1}=I_b,\quad I_{K2}=0`,
      r`I_{K1}=0,\quad I_{K2}=I_b`) +
    step('מציבים את זרם הקו', 'בוחרים לפי הזרם התפעולי בקטגוריית השימוש, במתח ובתנאים המתאימים. 500 אמפר היא בחירה לדוגמה לכל מגען.',
      r`I_{e,K1}\ge I_b,\qquad I_{e,K2}\ge I_b`,
      r`I_b\approx438.41\ \mathrm A`)));

  reformProofs({register:add, book, rules, card, step, phase, current, percent, sketch, impedance});
  return byQuestion;
}
