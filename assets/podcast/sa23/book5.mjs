export function register(link){
 const id='2023-summer-a-5',r=String.raw;
 const phase=r`U_{\rm line}=\sqrt3\cdot U_{ph}`;
 const cap=r`I_C=\frac{U_{ph}}{X_C},\qquad B=\frac1{X_C}=\omega\cdot C_0\cdot l`;
 const fault=r`\begin{gathered}I_{Ck,\rm healthy}=\sqrt3\cdot I_C\\ I_{CK}=3\cdot I_C\end{gathered}`;
 const coil=r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`;
 const tune=r`\begin{gathered}I_L=I_{CK}\\ L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\\ L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}\end{gathered}`;
 link(id,'line normal uPhase save resting',3,phase,'ברשת סימטרית מחלקים את שני האגפים בשורש שלוש. משתמשים בצד המשני של השנאי, שמתחו השלוב 33 קילו־וולט.');
 link(id,'capEq partial sum long sumC',22,cap,'בעבור שני סוגי קווים מחליפים את המכפלה של קיבול לקילומטר באורך בסכום המכפלות למופע אחד. לאחר ההרחבה משתנה רק האורך התת־קרקעי.');
 link(id,'capacitor sus bCap omegaC sub point whyZero one healthyCT',22,cap,'מכפילים את מתח המופע בסוספטנס הקיבולי. מציבים שני פאי כפול התדר במקום אומגה וממירים מיקרו־פאראד לפאראד לפני ההצבה.');
 link(id,'sumZero',22,r`I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A`,'במצב תקין זהו סכום וקטורי של שלושת המופעים. שנאי הזרם שבאיור מקיף מופע אחד בלבד.');
 link(id,'starUp rise healthy still answerD stress',3,phase,'בקצר ישיר המופע הפגוע בפוטנציאל האדמה. כלפי האדמה מתקבל במופע בריא הפרש מתחים בין שני מופעים.');
 link(id,'difference',3,r`\begin{gathered}U_{AB}=U_A-U_B\quad (\angle30^\circ)\\U_{BC}=U_B-U_C\quad(\angle-90^\circ)\\U_{CA}=U_C-U_A\quad(\angle150^\circ)\end{gathered}`,'מזהים את A עם המופע הראשון ואת B עם השני. בזמן המגע הפוטנציאל של המופע השני הוא פוטנציאל האדמה.');
 link(id,'root three why angle project factor base',22,fault,'האינדקס healthy מציין מופע בריא. הזרם בכל אחד משני המופעים הבריאים גדל פי שורש שלוש. את הסכום בנקודת התקלה מוצאים לפי הזווית של 60 מעלות בין הווקטורים.');
 link(id,'reactL inductor old ampL check',22,coil,'מבודדים את זרם הסליל על ידי חלוקת מתח המופע בכל המכפלה שבאגף הימני. בבדיקה מציבים את השראות הסליל הנוסף.');
 link(id,'oppose under',22,r`\begin{gathered}I_{CK}=3\cdot I_C\\ X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\\I_L=I_{CK}\end{gathered}`,'השורה האחרונה היא תנאי לקיזוז מלא. כשאינו מתקיים מחסרים בין הגדלים כי שתי התרומות הפוכות במודל חסר הפסדים.');
 link(id,'tune target same omega denominator solve calculate eq which all zeroNow limit',22,tune,'שתי נוסחאות ההשראות מתייחסות לסליל השקול. מציבים את הקיבול החדש למופע במקום המכפלה של קיבול לאורך באורך הקו. תנאי השוויון נוגע לזרמים בנקודת התקלה.');
 link(id,'verify',22,r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\ B=\frac1{X_C}=\omega\cdot C_0\cdot l\\ I_{CK}=3\cdot I_C\end{gathered}`,'מציבים את הקיבול לאחר ההגדלה ואת מתח המופע במצב תקין. התרומה הקיבולית בתקלה גדולה פי שלושה מזרם הטעינה החדש של מופע אחד.');
}
