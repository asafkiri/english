// The round and square fields have different geometry. Both verified cable routes
// carry 200 W over 90 m + 10 m, with the same single-phase data in part D.
export function addPoleFeed({add, book, card, step}) {
  const r = String.raw;
  const eq = [
    r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,
    r`\Delta U_{\max}=\frac{2}{100}\cdot230=4.60\,\mathrm V`,
    r`\Delta U_{r\%}=\frac{2\cdot X_0}{10\cdot U_n^2}\sum_{1}^{n}Q_i\cdot l_i`,
    r`X_0=0\ \Rightarrow\ \Delta U_{r\%}=0`,
    r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}=2-0=2`,
    r`A=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`,
    r`\sum_{1}^{n}P_i\cdot l_i=200\cdot(90+10)`,
    r`A=\frac{200\cdot(1/58)}{2\cdot230^2}\cdot(\textcolor{#087066}{200}\cdot\textcolor{#1d4e89}{100})`,
    r`A\approx0.65185\,\mathrm{mm^2}\approx0.652\,\mathrm{mm^2}`,
    r`\Delta U_\%=\Delta U_{a\%}+\Delta U_{r\%}`,
    r`\Delta U_{a\%}=\frac{200\cdot\rho}{A\cdot U_n^2}\sum_{1}^{n}P_i\cdot l_i`,
    r`\begin{aligned}\Delta U_\%&=\frac{200\cdot(1/58)}{\textcolor{#087066}{1.5}\cdot230^2}\\&\cdot(200\cdot100)+0\end{aligned}`,
    r`\Delta U_\%\approx0.86913\%<2\%`,
    r`\Delta U\approx\frac{0.86913}{100}\cdot230\approx2.00\,\mathrm V`
  ];
  const bind = (indices, proof) => add(indices.map(i => [8, eq[i]]), proof);

  bind([0, 1], card(book + '6 · סעיף 2.1 · מפל מתח באחוזים',
    step('מזהים את מתח הייחוס',
      'אחוז המפל נמדד מתוך 230 וולט. השאלה מתירה שני אחוזים.',
      eq[0]) +
    step('מבודדים את המפל בוולט',
      'כופלים את שני האגפים במתח ומחלקים במאה. בנוסחת החתך נשתמש ישירות באחוזים.',
      r`\Delta U=\frac{\Delta U_\%}{100}\cdot U`, eq[1])));

  bind([2, 3, 4], card(book + '7 · מפל המתח באחוזים, חד־פאזית, הספקי קטעים · עמ׳ 6, סעיף 2.1',
    step('מאתרים את העמודה ההיגבית',
      'ההיגב ליחידת אורך מופיע במונה. לפי סעיף ד׳ מזניחים אותו, כך שכל האיבר מתאפס גם כשההספק התגובתי אינו ידוע.',
      eq[2], eq[3]) +
    step('מוצאים את המפל המותר בחלק הפעיל',
      'בעמוד 6 מחסרים את האחוז ההיגבי מהאחוז הכולל. במכנה של נוסחת החתך נציב את המספר 2.',
      eq[9], eq[4])));

  bind([5, 6, 7, 8], card(book + '7 · חישוב שטח חתך אחיד, חד־מופעי לפי הספקי קטעים',
    step('בוחרים את השורה לפי ההספק',
      'המקדם 200 מורכב מ־2 עבור המופע והאפס ומ־100 עבור האחוזים. שטח החתך הוא שטחו של גיד אחד.',
      eq[5]) +
    step('מחברים את מכפלות ההספק באורך',
      'שני קטעי הכבל מזינים את כל ארבע הנורות. בשניהם עוברים 200 ואט ולכן אפשר להוציא את ההספק מחוץ לסוגריים.',
      r`P=4\cdot50=200\,\mathrm W`,
      r`\sum_{1}^{n}P_i\cdot l_i=200\cdot90+200\cdot10`, eq[6]) +
    step('מציבים את נתוני הסעיף',
      'ההתנגדות הסגולית הנתונה היא 1/58. במכנה מעלים בריבוע רק את המתח. משווים את התוצאה לחתך המזערי של המעגל ובודקים העמסה.',
      eq[7], eq[8])));

  bind([9, 10, 11, 12, 13], card(book + '7 · מפל המתח באחוזים, חד־פאזית, הספקי קטעים · עמ׳ 6, סעיף 2.1',
    step('מציבים את שטח החתך שנבחר',
      'במקום לבודד חתך מחשבים כעת את אחוז המפל. הרכיב ההיגבי נשאר אפס, ובמכנה מציבים 1.5 ממ״ר.',
      eq[9], eq[10], eq[11]) +
    step('משווים למגבלה של שני אחוזים',
      'החתך שנבחר גדול מהחתך המחושב, ולכן המפל קטן מהמותר. ממירים את התוצאה לוולט לפי ההגדרה.',
      eq[12], eq[0], eq[13])));
}
