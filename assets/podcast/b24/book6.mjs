// February 2026, printed pages. Every adaptation uses the phase-to-earth loop.
export function register(link){
 const paper='2024-spring-b-6',r=String.raw;
 link(paper,'book ref e1 three e2 ePart',3,r`\begin{gathered}U_{phA}\angle0^\circ,\quad U_{phB}\angle-120^\circ\\ U_{phC}\angle120^\circ\end{gathered}`,
  'בסדר מופעים חיובי, הראשון משמש ייחוס והשני מפגר אחריו ב־120 מעלות. אלה מתחי המקור ביחס לכוכב.');
 link(paper,'linePh phaseDiv phaseAns',3,r`U_{line}=\sqrt3\cdot U_{ph}`,
  'המתח בין מופעים נתון בצד המשני. מחלקים בשורש שלוש כדי למצוא את המתח בין המופע לכוכב.');
 link(paper,'perKm xKm',6,r`r_0\ \left[\frac{\Omega}{\mathrm{km}}\right],\qquad x_0\ \left[\frac{\Omega}{\mathrm{km}}\right]`,
  'במקרא של עמוד 6 מופיעות יחידות ההתנגדות וההיגב ליחידת אורך. נוסחאות הקו מופיעות בעמוד 13.');
 const fault=r`I_{K1ph(L-\mathrm{GND})}=\frac{U_{ph}}{Z_L+Z_E}`;
 link(paper,'ohm p11 parts reject high',11,fault,
  'קצר חד־מופעי לאדמה. עכבת המופע כוללת את השנאי והכבל. בחזרה דרך האדמה נכלול במודל את האלקטרודה ואת נגד הכוכב. לחישוב גודל הזרם נשתמש בגודל הסכום המרוכב במכנה.');
 link(paper,'phasorI divide keyI ifAns',11,fault,
  'משתמשים במתח המופע הראשון כייחוס בזווית אפס. הפעם מחלקים במספר המרוכב עצמו, כדי לקבל גם את זווית זרם התקלה.');
 link(paper,'grid',12,r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\S_k=\sqrt3\cdot U_K\cdot I_K\end{gathered}`,
  'בעמוד 12 מותר להניח שהיגב המקור זניח כאשר הספק הקצר של רשת ההזנה אינו נתון. הספק השנאי הנקוב אינו הספק הקצר של הרשת.');
 link(paper,'noR',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,
  'אין נתון על החלק הפעיל. לפי ההערה בתחתית העמוד מייצגים את עכבת השנאי כהיגבית בלבד.');
 link(paper,'txZ pureX xtr txSub txAns',12,r`\begin{gathered}Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,
  'מתח הקצר הנתון הוא כולל, ולכן מחשבים קודם את גודל העכבה. בהיעדר נתוני החלק הפעיל מניחים אותו אפס ומקבלים היגב השווה לגודל העכבה.');
 link(paper,'p13 distanceKm rLine rAns xLine xAns once',13,r`\begin{gathered}Z_l=R_l+jX_l\\ R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,
  'נשתמש באורך בקילומטרים פעם אחת. המופע מוביל אל המשאבה והזרם חוזר דרך האדמה.');
 link(paper,'p20 nom sn un input nominal half lim save',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,
  'מציבים את ההספק המדומה הנקוב ואת המתח השלוב בצד המשני למציאת הזרם הנקוב. רק לאחר מכן מחילים את מגבלת המחצית שבשאלה.');
 const resistance=r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`;
 link(paper,'p22 root right z zMin pythagoras',22,resistance,
  'מציבים את זרם הגבול במקום זרם הקצר ואת סכום ההיגבים במקום ההיגב. במודל המורחב של השאלה השורש נותן את סך ההתנגדות הנדרש במסלול.');
 link(paper,'residual enter sq subtractR solve boundary recapR',22,resistance,
  'מהתוצאה של השורש מחסרים את התנגדות הכבל ואת התנגדות האלקטרודה. כך מבודדים את נגד הכוכב לבדו.');
}
