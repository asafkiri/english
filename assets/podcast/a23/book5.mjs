export function register(link){
 const r=String.raw;
 const book=(phases,page,tex,detail)=>link('2023-spring-a-5',phases,page,tex,detail);
 const polar=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 book('polar ratio tan multiply divide degrees first inputA degA qa sa lead inputC qc inputB pb qd returnC',6,polar,'משווים את הגדלים בשני הכתיבים ומקבלים את היחס בין ההספק התגובתי לפעיל. הזווית שלילית בעומס קיבולי.');
 book('conjugate convert',6,r`S=U\cdot I^*`,'הכוכבית מציינת צמוד מרוכב. במערכת תלת־מופעית מאוזנת סוכמים שלוש תרומות מופע ומבטאים את המתח בעזרת המתח השלוב.');
 book('percent volts budget toPercent activePct exceed pctEnd',6,r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,'מתח הייחוס הוא 690 וולט. המפל המרבי הנתון הוא שני אחוזים מהמתח הזה.');
 book('rho',6,r`\rho_{\rm Cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך הטבלה. בתרגיל מופיע נתון מפורש של אחד חלקי 58 ובו משתמשים.');
 book('choose sumDrops known sequence activeRoom available tooHigh raise falls noRule',7,r`\Delta U=\Delta U_a+\Delta U_r`,'חיבור אלגברי של שני רכיבי המפל בוולטים. כשיש מגבלה על הסכום מחסרים את המפל התגובתי כדי למצוא את המפל הפעיל המותר.');
 book('actLaw actSum smallAct smallVal',7,r`\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot\ell_i`,'בטבלת מפל המתח בוולטים בוחרים בשורת הספקי הקטעים לרשת תלת־פאזית. מציבים הספק פעיל בוואט ואורך במטרים.');
 book('reactLaw reactSum kilo cancel base inputs abPath reactSub signedQ reactValue',7,r`\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot\ell_i`,'בטבלה לרשת תלת־פאזית לפי הספקי קטעים מציבים ואר ומטרים. האלף במכנה שייך להמרה מאוהם לקילומטר לאוהם למטר.');
 book('sectionLaw sigmaP areaKey minimum',7,r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot\ell_i`,'בראש העמוד תחת חישוב שטח חתך אחיד בוחרים ברשת תלת־מופעית. מציבים את המפל הפעיל בלבד באחוזים.');
 book('sectionU pathA firstDrop secondDrop thirdDrop fourthDrop fifthDrop',7,r`\begin{aligned}\Delta U&=\Delta U_a+\Delta U_r\\\Delta U_a&=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot\ell_i\\\Delta U_r&=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot\ell_i\end{aligned}`,'בבדיקת המתח בכל צומת מציבים עבור קטע אחד בכל פעם. הסכומים כוללים אז איבר יחיד.');
 book('uniform formulaI momentsI denom why short long resist most full share loads4 gaSum multiplyAll pMoment dA dB dC dD storeP partP qMoment firstResult',8,r`\overline{I_{U1}}=\frac{\begin{aligned}&\overline I_A\cdot(\ell_{AB}+\ell_{BC}+\ell_{CU2})\\&+\overline I_B\cdot(\ell_{BC}+\ell_{CU2})\\&+\overline I_C\cdot(\ell_{CU2})\end{aligned}}{\ell_{U1A}+\ell_{AB}+\ell_{BC}+\ell_{CU2}}\pm I_0`,'השורה לחומר ולחתך אחידים מציגה שלושה עומסים. מתאימים את סכומי האורכים לארבעה עומסים ומוסיפים גם את תרומת D.');
 book('extra extraLaw exchange equal zero',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`,'נוסחת הזרם המשלים ברשת תלת־פאזית. בטבעת שני הקצוות זהים ולכן הפרש המתחים מתאפס.');
 book('balance addEnds testEnds',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'לארבעת הצרכנים מוסיפים את הזרם של D. באותו קירוב של מתח אחיד מתקבלת גם בדיקת מאזן ההספקים המרוכבים.');
}
