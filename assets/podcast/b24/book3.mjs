export function register(link){
 const r=String.raw,paper='2024-spring-b-3';
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const phasor=r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\ I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`;
 const complexPower=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const equal=r`\begin{aligned}I_0&=\frac{U_{\rm high}-U_{\rm low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\&=\frac{U_{\rm high}-U_{\rm low}}{\sqrt3\cdot Z_\Sigma}\end{aligned}`;
 const imp=r`\begin{gathered}R_\Sigma=\frac{\rho}{A}\cdot\sum l_i,\qquad X_\Sigma=X_0\cdot\sum l_i\\ Z_\Sigma=R_\Sigma+jX_\Sigma\end{gathered}`;
 const split=r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})+\overline I_C\cdot l_{CU2}\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`;
 const drop=r`\begin{aligned}\Delta U&=\Delta U_a+\Delta U_r\\\Delta U_a&=\frac{\sqrt3\cdot\rho}{A}\sum_{i=1}^n I_{ai}\cdot l_i\\\Delta U_r&=\frac{\sqrt3\cdot X_0}{1000}\sum_{i=1}^n I_{ri}\cdot l_i\end{aligned}`;
 const heat=r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
 const total=r`\Delta P=3\cdot\rho\cdot\sum_{i=1}^n\frac{I_i^2\cdot l_i}{A_i}`;
 link(paper,'complex parts lag imag angleB Bpolar resultB angleD resultD two firstF secondF combineF cfValue pythagoras',6,phasor,'מפרקים את הזרם לציר ממשי ולציר מדומה. עומס השראי מפגר אחרי מתח המופע ולכן בציר המדומה משתמשים בסימן מינוס.');
 link(paper,'current Bkeys Dkeys Dpolar',20,current,'הקשר בין גודל ההספק המדומה לזרם במערכת מאוזנת מיושם לכל צרכן במתח הנקוב. לזווית משתמשים בסימני הזרמים של עמ׳ 6.');
 link(paper,'S sin cos',6,complexPower,'בטופס נתונים 95 קילו־ואר בצומת הראשון ו־156 קילוואט בצומת האחרון. לשם חישוב גודל ההספק המדומה בוחרים סינוס לראשון וקוסינוס לאחרון.');
 link(paper,'compare pressure eq eqFormula diff eqResult eqSign',8,equal,'הנוסחאון מחשב את הגודל מהמתח הגבוה לנמוך. בתרגיל כיוון הייחוס הפוך ולכן אפשר להציב מראש מתח שמאל פחות מתח ימין ולהוסיף את התוצאה החתומה.');
 link(paper,'impedance lineR totalL resistance trunk',8,imp,'מחברים רק את הקטעים בין המקורות. ההיגב במוליכים זניח, וההתנגדות הסגולית היא אחד חלקי 58 לפי נתון הבחינה.');
 link(paper,'moments BE CE distD momentAB entry ABresult',8,split,'המקורות בנוסחאון הם A ו־E בשאלה. שלוש נקודות המשיכה בנוסחאון הן B, C ו־D בשאלה. ב־C מציבים את הזרם לכל הענף. סימן זרם ההשוואה נקבע ביחס לכיוון הייחוס.');
 link(paper,'check balance',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'הזרמים היוצאים משני המקורות מסתכמים לשלושת זרמי העומס. הופכים את סימן הזרם בקטע הימני כדי למדוד אותו מהמקור פנימה.');
 link(paper,'formula active reactive noX single startB dropAB Uab subAB Ub reverse reverseSub oppose upstream rise Uc finalCD Ud stepE Ue turn branchData branchDrop calcF minF after',7,drop,'טבלת מפל מתח בוולטים, רשת תלת־מופעית לפי זרמי קטעים. רק אחרי הצבת ההיגב הזניח נשאר הרכיב הפעיל. לכל קטע מציבים את חתכו ואת זרמו הממשי עם הסימן.');
 link(paper,'narrower power cFlow lossAB lossABnum valAB valBC valCD valDE lastCF valCF',9,heat,'ההתנגדות למופע היא מכפלת ההתנגדות הסגולית באורך חלקי החתך. ריבוע גודל הזרם כולל את סכום ריבועי שני הרכיבים.');
 link(paper,'unequal total watts answer',10,total,'רשת תלת־מופעית עם חתכים שונים. לכל אחד מחמשת הזרמים מציבים אורך וחתך משלו. סכום ההפסדים מתקבל בוואט.');
}
