// February 2026, pp. 3, 11–13 and 22. Keep the two sine arguments distinct.
export function register(link){
 const r=String.raw,paper='2024-spring-b-8';
 const max=r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
 const tx=r`\begin{gathered}Z_{\rm TR}=R_{\rm TR}+jX_{\rm TR}\\R_{\rm TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{\rm TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`;
 const wire=r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`;
 const full=r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\sqrt2\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad{}-\sqrt2\cdot I_K\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}\end{aligned}`;
 const ac=r`i_p=I_K\sqrt2\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`;
 const dc=r`i_a=-\sqrt2\cdot I_K\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}`;
 link(paper,'source capacity',12,r`S_K=\sqrt3\cdot U_K\cdot I_K`,'הספק הקצר נתון באיור. מסימון ההספק מזהים איזו עכבה הוא מתאר.');
 link(paper,'grid gridSub gridValue gridAssume gridZ',12,r`X_s=\frac{U_n^2}{S_k}`,'מייחסים את המקור לצד של 33 קילו־וולט. משתמשים במתח הנקוב וברשת השראית לפי הנחת הפתרון.');
 link(paper,'tx txR txX pair percent txRsub txXsub txAnswer',12,tx,'נתוני השנאי הראשון נותנים ישירות אחוז מתח קצר פעיל ואחוז היגבי. מציבים כל אחוז בנוסחה המתאימה ורק אז מחברים את הרכיבים.');
 link(paper,'tx2 tx2Sub tx2Value',12,tx,'עוברים למתח הנקוב של הצד הנמוך. שני המכנים כוללים את מקדם האחוזים ואת הספק השנאי השני.');
 link(paper,'complex phase real reactive line lineUnits lineSub lineAnswer',13,wire,'ההתנגדות נתונה לקילומטר. כדי לקבל היגב לקילומטר כופלים את ההשראות לקילומטר בתדירות הזוויתית.');
 link(paper,'omega',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'בנוסחאון זו שורת סליל פטרסן. עבור הקו משתמשים בתלות ההיגב בהשראות בלבד. במקום השראות הסליל מציבים את השראות הקו כולו.');
 link(paper,'maxA factor variation hard ten subA magnitudeA resultA',11,max,'מציבים את המתח השלוב הנקוב בפס השני ואת עכבת המסלול עד אליו. המונה כבר כולל את מקדם המתח המרבי.');
 link(paper,'reflect storedZ square milli milliZ',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מתח היעד בנקודת הקצר חלקי המתח שאליו מיוחסת העכבה המקורית. שניהם באותה יחידה. הכפל באלף בהמשך ממיר אוהם למילי־אוהם.');
 link(paper,'lineB lineBSub lineBValue',13,wire,'עובדים במטרים ובמילי־אוהם. לפני הכפל באורך ממירים את ההשראות למיליהנרי למטר ומחשבים את ההיגב למטר.');
 link(paper,'maxB subB resultB rms choice',11,max,'זרם הקצר המרבי בצד הנמוך הוא ערך יעיל. הוא משמש גם כנתון בנוסחת השיא ובחישוב הרגעי.');
 link(paper,'table ratio ratioSub roundFix between factorShock',13,r`\begin{array}{c|cc}R_k/X_k&0.5&0.6\\ \hline K_{sh}&1.2&1.2\end{array}`,'קטע מטבלת מקדם ההלם. מאתרים את היחס בין שתי העמודות וקוראים את המקדם בשורה התחתונה.');
 link(paper,'slow',13,r`\tau=\frac{L}{R}=\frac{X_L}{\omega\cdot R}`,'בתדר קבוע, ככל שיחס ההתנגדות להיגב קטן יותר כך קבוע הזמן גדול יותר.');
 link(paper,'shockEq shockSub resultC mechanical compare',13,r`I_{\rm shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{\rm shok}`,'אין נתון על תרומת מנועים. מציבים את הזרם היעיל המרבי מסעיף ב׳ ואת מקדם ההלם שקראנו בטבלה. בפתרון הוא מסומן באות קאפה.');
 link(paper,'instant split raise advance instantSub resultD altBeta alternative central twice sum',11,full,'מציבים את זווית מתח המופע הנבדק בתור אלפא. בפתרון בטא היא אלפא פחות זווית העכבה. תטא היא התקדמות המופע במעלות. רק הסינוס הראשון כולל אותה.');
 link(paper,'ac convert degrees acSub acValue',11,ac,'אומגה היא שני פאי כפול התדר. כופלים בזמן בשניות ובגורם ההמרה למעלות לפני חיבור זווית ההתחלה.');
 link(paper,'decay dc exponent beta dcSub dcValue',11,dc,'המינוס נמצא לפני כל המכפלה. הסינוס מחושב ברגע ההתחלה והזמן המשתנה מופיע בחזקה של e. מציבים את הזמן ואת קבוע הזמן באותן יחידות.');
 link(paper,'order subtract alpha twoAngles',3,r`\begin{gathered}U_{phA}\angle0^\circ,\quad U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'בסדר מופעים חיובי המופע השני מפגר ב־120 מעלות אחרי הראשון. הסימונים A ו־B בנוסחאון מתארים כאן מופעים ולא נקודות קצר.');
 link(paper,'howFast tau tauSub tauValue',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'כדי לקבל שניות מציבים את התדר בהרץ בתדירות הזוויתית. הכפל באלף בהצבה נועד להצגת התוצאה במילישניות.');
 link(paper,'voltageChoice',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'זו שורת קצר תלת־מופעי במתח נקוב. ההבדל מהשורה של הזרם המרבי הוא מקדם המתח במונה.');
}
