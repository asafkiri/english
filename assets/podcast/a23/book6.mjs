export function register(link){
 const r=String.raw,id='2023-spring-a-6';
 const add=(ids,page,tex,detail)=>link(id,ids,page,tex,detail);
 const normal=r`I_C=\frac{U_{ph}}{X_C},\qquad B=\frac1{X_C}=\omega\cdot C_0\cdot l`;
 const fault=r`\begin{gathered} I_{CK}=3\cdot I_C\\I_{Ck,\rm healthy}=\sqrt3\cdot I_C\end{gathered}`;
 const full=r`\begin{gathered}I_L=I_{CK}\\L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\\L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}\end{gathered}`;
 add('charge',22,r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\\underline I_{CR}+\underline I_{CS}+\underline I_{CT}=0\,\mathrm A\end{gathered}`,'הסכום הווקטורי מתאפס במצב סימטרי. כל אחד מהמוליכים נושא זרם טעינה.');
 add('starLaw divide why volts rise',3,r`U_{\rm line}=\sqrt3\cdot U_{ph}`,'מתח הרשת הנקוב 24 קילו־וולט הוא מתח שלוב. תחת מגע ישיר באדמה המופעים הבריאים רואים מתח שלוב כלפי האדמה.');
 add('difference',3,r`\begin{gathered}U_{AB}=U_A-U_B\quad(\angle30^\circ)\\U_{BC}=U_B-U_C\quad(\angle-90^\circ)\\U_{CA}=U_C-U_A\quad(\angle150^\circ)\end{gathered}`,'יחסו את שלושת המופעים לאותה נקודת אפס וחסרו את מתח המופע השני מהראשון.');
 add('book react inverse per length overhead underground whyMore compute total convert',22,normal,'לכל קטע מכפילים קיבול לקילומטר באורך הקטע. שני הקטעים מחוברים במקביל מבחינת הקיבול כלפי האדמה.');
 add('formula sub pause amp save zero proportion fix keep normalAgain ra rd',22,normal,'התדר הוא הנחת חישוב. מציבים את סכום שתי התרומות במקום המכפלה בקו אחיד. בזמן התקלה משתמשים במתח בפועל בין המופע לאדמה.');
 add('triple times sum rootLaw rootCalc readOne compare rb rc',22,fault,'המקדם שלוש מתייחס למופע הפגוע ללא סליל. שורש שלוש מתייחס לכל אחד מהמופעים הבריאים בזמן המגע.');
 add('subtract goal tune ideal',22,r`I_L=I_{CK}`,'לקיזוז מלא דרושים גדלים שווים וכיוונים מנוגדים בנקודת התקלה.');
 add('reactL',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'המתח על הסליל במגע מתכתי ישיר הוא מתח המופע.');
 add('voltage other denom warning omega calc result milli re',22,full,'בשורה האחרונה מציבים את הקיבול הכולל של מופע אחד במקום קיבול אחיד כפול אורך. כל התדירות הזוויתית עולה בריבוע.');
}
