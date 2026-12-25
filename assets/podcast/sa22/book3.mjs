// February 2026, 90624. The active component u_r in the paper is interpreted
// as U_a% in the booklet; U_r% in the booklet means the reactive component.
export function register(link){
 const book=(keys,p,tex,why)=>link('2022-summer-a-3',keys,p,tex,why),r=String.raw;
 book('feed convert sourceKey sourceX factor inductive',12,r`X_s=\frac{U_n^2}{S_k}`,'בשורת ההזנה מציבים את מתח הקו ואת הספק הקצר של המקור הנתון בנקודה A. התאמת יחידות לאוהם דורשת וולט ווולט־אמפר או קילו־וולט ומגה־וולט־אמפר.');
 book('lineBook lineR seriesLine series addX zB',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l\\X_l=x_0\cdot l\end{gathered}`,'הנתונים לקילומטר כפול האורך בקילומטרים נותנים את רכיבי העכבה באוהם. במעבר לעכבה עד פס B מצרפים בטור גם את היגב ההזנה.');
 book('choice',11,r`\begin{gathered}I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}\\I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}\end{gathered}`,'השורה הראשונה היא לקצר תלת־מופעי במתח הבסיס. לפי שיטת הקורס משתמשים בשורה השנייה לחישוב מרבי.');
 book('maximum basis general insert mode brackets display lowI currentD summary',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'לחישוב מרבי מציבים את מקדם המתח פעם אחת. בחישוב מרוכב שומרים גם את זווית הזרם. להצגת הגודל בלבד לוקחים ערך מוחלט.');
 book('nominal',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'בחישוב החלופי מתייחסים ל־24 קילו־וולט כמתח בפועל ללא הגדלה נוספת.');
 book('rated alternativeV noLoad',21,r`K=\frac{U_1}{U_2}`,'ליחס הנקוב בדרגה אפס משתמשים במתחי השנאי 22 ו־0.4 קילו־וולט. בחלופת הריקם מחלקים את מתח ההזנה ביחס זה.');
 book('reflect square transfer idea reflected',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מציבים את המתח הנקוב בצד הקצר במונה ואת המתח הנקוב של הצד המקורי במכנה. כופלים בריבוע היחס. הכפלה באלף נועדה להמיר את התוצאה למיליאוהם בלבד.');
 book('notation mapping',12,r`\begin{gathered}R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'בשורות אלו a מסמנת את הרכיב הפעיל ואילו r מסמנת את הרכיב ההיגבי. לפי פתרון השאלה, הנתון 1.2% שבאיור מתאים לשורה הראשונה.');
 book('part triangle transformer',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\ Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\ R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\ X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'בשבר ובשורש משתמשים בגודל העכבה. את הרכיבים מצרפים למספר מרוכב בשורה הראשונה. ערכי האחוזים הם 4.4 לכלל העכבה ו־1.2 לחלק הפעיל.');
 book('wire',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'משוויון הביטויים ברשת תלת־מופעית מתקבלת התנגדות מוליך יחיד. לנחושת מציבים לפי עמ׳ 6 התנגדות סגולית של 1 חלקי 57. להיגב לפי עמ׳ 13 כופלים היגב לקילומטר באורך בקילומטרים.');
 book('instant fullAC omega degrees advance quadrant calculateAC negative zero backB',11,r`i_p=I_K\cdot\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'הרכיב המחזורי מסומן בפתרון גם AC. ממירים את מכפלת הזמן בתדירות הזוויתית למעלות לפני חיבור זווית ההתחלה והחסרת זווית העכבה.');
 book('origin sumAC',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}\end{aligned}`,'זו שורת זרם הקצר הרגעי המלא. בזמן אפס שני האיברים מבטלים זה את זה. בשאלה נדרשת תשובה נפרדת לכל רכיב.');
 book('timeConst',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'האות L כאן מסמנת השראות. יש לחלק את היחס בין ההיגב להתנגדות בתדירות הזוויתית כדי לקבל זמן בשניות.');
 book('cancel decay exponent expKey sameUnit seconds resultC only backC',11,r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`,'הרכיב הדועך מסומן בפתרון גם DC. הזמן נכנס לחזקה בלבד. הזוויות שבסינוס הן הזוויות בתחילת הקצר.');
 book('shock peak graph graphI',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'משתמשים בזרם היעיל המרבי המחושב ב־D. בתרגיל אין תרומת מנועים נתונה. מקדם ההלם נקרא לפי היחס בין רכיבי העכבה.');
 book('rx interp kValue',13,r`\begin{array}{c|cc}\frac{R_k}{X_k}&0.4&0.5\\ \hline K_{sh}&1.3&1.2\end{array}`,'אלה שתי העמודות התוחמות בטבלה בתחתית עמ׳ 13. האינטרפולציה היא חישוב ביניים בין הערכים המודפסים.');
 book('moment',14,r`W=\frac{b^2\cdot h}{6}\quad[\mathrm{cm^3}]`,'בשורת הפסים המאונכים העובי b הוא המידה שבריבוע. מציבים את שתי מידות החתך בסנטימטרים.');
 book('stress insertLength maxLength round backD graphFix',14,r`l_{\max}=\sqrt{\frac{\sigma_{\max}\cdot12\cdot W\cdot d\cdot100}{1.76\cdot I_{sh}^2}}`,'המרווח d נמדד בין מרכזי הפסים בסנטימטרים. זרם ההלם בקילו־אמפר. מקבלים את גבול המרחק בין שני מבודדים לאורך הפס בסנטימטרים.');
 book('inertia',15,r`J=\frac{b^3\cdot h}{12}\quad[\mathrm{cm^4}]`,'לפס מאונך מעלים את העובי בחזקה שלישית. זהו מומנט ההתמד הדרוש לבדיקת תהודה.');
 book('mass',15,r`\begin{gathered}G=g_0\cdot h\cdot b\\g_{0cu}=8.9\cdot10^{-3}\ \mathrm{\tfrac{kg}{cm^3}}\end{gathered}`,'כופלים את צפיפות הנחושת בשטח החתך בסמ״ר. מתקבלת מסה לכל סנטימטר של הפס.');
 book('young resonance frequency scope thought',15,r`f_0=\frac{112}{l^2}\cdot\sqrt{\frac{E\cdot J}{G}}`,'את המרחק הנבחר מציבים בסנטימטרים. משווים לתחום של עשרה אחוזים סביב 50 הרץ ולתחום של עשרה אחוזים סביב 100 הרץ. בוחרים את מודול הגמישות הנתון בשאלון.');
}
