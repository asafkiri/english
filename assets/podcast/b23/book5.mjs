export function register(link){
 const r=String.raw,id='2023-spring-b-5';
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(id,'sign typing tanC Qtheta minus Qanswer SC allLoads',6,power,'משווים את הגדלים ומכפילים בסינוס הזווית. בעומס קיבולי הזווית שלילית ובהשראי חיובית.');
 const supply=r`\overline I_{U1}=\frac{\begin{gathered}
  \overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\
  {}+\overline I_B\cdot(l_{BC}+l_{CU2})\\
  {}+\overline I_C\cdot(l_{CU2})
 \end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`.replaceAll('\n','');
 link(id,'feeding weights totalLength extend four why conjugate powers dA dB dC dD allSub resOA weightA oppositeEnd',8,supply,'שורת האורכים לחומר ולחתך אחידים. בנוסחאון שלושה צרכנים. לשאלה הזאת מוסיפים צרכן רביעי, מעדכנים את כל המרחקים ומציבים אפס בזרם המשלים.');
 link(id,'extra diff zero',8,r`\begin{aligned}I_0&=\frac{U_{\rm high}-U_{\rm low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\&=\frac{U_{\rm high}-U_{\rm low}}{\sqrt3\cdot Z_\Sigma}\end{aligned}`,'שורת רשת תלת־מופעית. בהפרש מתחים אפס המונה מתאפס, ללא תלות במספר הקטעים.');
 link(id,'complex',6,r`S=U\cdot I^*`,'הכוכבית מציינת צמוד מרוכב של הזרם. נסכום שלושה מופעים מאוזנים במתח מופע משותף בקירוב.');
 link(id,'limit budget budgetV',6,r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,'כופלים במתח הנקוב ומחלקים במאה כדי להמיר אחוזים לוולט.');
 link(id,'defaultRho',6,r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך כללי לנחושת מהנוסחאון בלבד. בסעיף ב׳ של השאלון ניתן במפורש ערך אחר, אחד חלקי 58.');
 const volts=r`\begin{aligned}\Delta U&=\Delta U_a+\Delta U_r\\
 \Delta U_a&=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i\\
 \Delta U_r&=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{aligned}`.replaceAll('\n','');
 link(id,'moments verify checkAll largest nodeC check minimum',7,volts,'בטבלת הוולטים בוחרים תלת־מופעית, הספקי קטעים. בכל מסלול משתמשים בהספקי הקטעים בכיוון ההתקדמות מהמקור.');
 link(id,'reactive reactance reactiveSub convert reactiveValue',7,r`\Delta U_{r\%}=\frac{X_0}{10\cdot U_n^2}\cdot\sum_{1}^{n}Q_i\cdot l_i`,'הטבלה התחתונה, שורה אחרונה ועמודה שמאלית. מציבים היגב באוהם לקילומטר, הספק היגבי בוואר, מתח בוולט ואורך במטרים.');
 link(id,'activeLeft',6,r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`,'מהמגבלה הכוללת באחוזים מנכים את החלק ההיגבי. שומרים את ההפרש לפני עיגול.');
 link(id,'section numerator denominator numerical rawArea',7,r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`,'בחלק העליון של העמוד, רשת תלת־מופעית לפי הספקים. מציבים את היתרה הפעילה באחוזים, הספקים בוואט ואורכים במטרים.');
 link(id,'rounding correction',7,r`\begin{aligned}\Delta U_\%&=\Delta U_{a\%}+\Delta U_{r\%}\\\Delta U_{a\%}&=\frac{100\cdot\rho}{A\cdot U_n^2}\cdot\sum_1^n P_i\cdot l_i\end{aligned}`,'הטבלה התחתונה, שורה אחרונה. אחרי בחירת החתך מציבים את השטח המסחרי כדי לבדוק את המפל הפעיל בפועל.');
 link(id,'abs sizeAB',6,power,'בשני הביטויים גודל ההספק הוא אורך היתר במשולש שהניצבים שלו הם הספק פעיל והספק היגבי.');
 link(id,'current currentSub',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'בשאלה אין חישוב שנתי. מציבים את ההספק המדומה שעובר בקטע המבוקש כדי למצוא את הזרם באותו מצב.');
 link(id,'heat triple resistance lossSub watts resultLoss direct lossAgain',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'השורה העליונה משמאל. זרם קו באמפר, התנגדות מוליך יחיד באוהם והפסד כולל בוואט. אורך המוליך הוא אורך הקטע המבוקש.');
}
