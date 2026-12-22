export function register(link){
 const id='2023-spring-b-3',r=String.raw;
 link(id,'lineEq lineSub lineValue',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'ברשת סימטרית מכפילים את המתח המופעי בשורש שלוש כדי לקבל מתח שלוב.');
 link(id,'turn factor k direction goal up larger old next linear again',21,r`K=\frac{U_1}{U_2}`,'היחס מוגדר לפי המתח הראשוני חלקי המתח המשני. שני המתחים צריכים להיות באותה יחידה.');
 link(id,'assume scale after wrong recap',21,r`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`,'טבלת הדרגות כבר מציינת את מתח הראשוני לאחר השינוי. בקירוב שבפתרון משווים את שני היחסים ומזניחים את השינוי במפל.');
 link(id,'gridX strong weaker effect',12,r`X_S=\frac{U_n^2}{S_k}`,'אם נתון הספק הקצר, מציבים באותו מפלס מתח. בהיעדרו הנוסחאון מאפשר הזנחת היגב המקור.');
 link(id,'rho',6,r`\rho_{Al}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'ההתנגדות הסגולית של אלומיניום היא אחד חלקי 34 ביחידות הנתונות.');
 link(id,'dataCu',6,r`\rho_{Cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'משתמשים בשורת הנחושת לכבל שבין השנאי לבין הפס הראשון.');
 link(id,'method xH xVal complex mode enter zCu xCu four share low branchZ segment',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,'מכפילים כל נתון ליחידת אורך באורך המוליך. בענפים זהים במקביל מחלקים את עכבת הענף כולו במספר הענפים.');
 link(id,'rH milli high rCu',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum_i l_i`,'לוקחים את הקשר להתנגדות בחתך אחיד עבור קטע אחד. כופלים באלף רק להמרת אוהם למילי־אוהם.');
 link(id,'refer square double scaleZ multiply save reflected squareAgain squared',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'כאן מייחסים את הכבל למתח הנמוך. היחס הוא 400 חלקי 22,000 ומעלים רק אותו בריבוע.');
 link(id,'power',6,r`S=U\cdot I^*`,'הכוכבית מסמנת צמוד מרוכב. בהסבר משתמשים בגודל ההספק למופע בשנאי אידיאלי.');
 link(id,'tr rt rtValue xt xtValue zT',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'המתח בוולט וההספק בקילו־וולט־אמפר. התוצאה במילי־אוהם. האחוז הפעיל הוא 1.5 וההיגבי הוא 6.');
 link(id,'si',24,r`\begin{gathered}R_T=\Delta P_{Cu}\frac{U_n^2}{S_n^2}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_T=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'בעמוד זה טבלת היחידות מציינת וולט־אמפר ואוהם. משתמשים באגף המבוסס על האחוז הנתון.');
 link(id,'ik',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'לזרם תלת־מופעי במתח נקוב משתמשים במתח השלוב ובגודל העכבה עד נקודת הקצר.');
 link(id,'max once subA absKey answerA ib terminal endB',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'לפי הנחת המצב המרבי שבפתרון, מגדילים את המתח בעשרה אחוזים. משתמשים בגודל העכבה השקולה.');
 link(id,'ratio real table interval inside interpolate coeff',13,r`\begin{array}{c|cc}R_k/X_k&1&1.2\\K_{shok}&1.06&1.04\end{array}`,'אלה שתי העמודות הסמוכות ליחס שחושב. האינטרפולציה היא שלב חישוב בין נתוני הטבלה.');
 link(id,'shock shot unit scalar kilo rating mechanical',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'זהו שיא רגעי. מציבים את הזרם היעיל ואת המקדם שנמצא בטבלה לאותה נקודת קצר.');
 link(id,'apparent generation genValue sign',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים את גודל ההספק לדירוג השנאי. מחלוקת הרכיבים מתקבל הקשר בין ההספק ההיגבי לפעיל.');
}
