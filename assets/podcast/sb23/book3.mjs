export function register(link){
 const id='2023-summer-b-3',r=String.raw;
 const powers=r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^*\end{gathered}`;
 link(id,'book pAngle qAngle star isolate tangent inverse sign lead negative bStart bTan bCos bArgs bClose bResult allLoads',6,powers,'משווים את הגדלים, כופלים בסינוס ומחלקים בקוסינוס. בזווית הספק שלילית גם הטנגנס שלילי. המכפלה בצמוד מתייחסת למופע אחד.');
 const share=a=>r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`.replaceAll('Z_',a+'_');
 link(id,'twoFeeds impedances adapt',8,share('Z'),'בנוסחאון שלושה צרכנים. לכל זרם מתאימה סכימת העכבות עד למקור הנגדי. בשאלה יש להוסיף את הצרכן הרביעי ואת הקטע האחרון.');
 link(id,'circulation same',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`,'שני הקצוות מחוברים לאותו מקור ולכן אין הפרש בין מתחיהם. זרם העומסים ממשיך לזרום.');
 link(id,'four weights opposite dA distances grouping numerator divide splitParts',8,share('l'),'בקו אחיד מחליפים עכבות באורכים. כיוון שהמשקלים ממשיים, הצמדה וכפל במתח המשותף מעבירים את המשקלול מזרמים להספקים מרוכבים.');
 link(id,'sum toD toB toC fromC checkP checkQ',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'מאזן הזרמים המודפס מורחב לארבעה עומסים. בקירוב מתח אחיד וללא הפסדי קו עורכים מאזן מקביל להספקים בכל צומת.');
 const pct=r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`;
 link(id,'bound maximum percent openPercent',6,pct,'המתח שבמכנה הוא המתח השלוב של המקור. כדי למצוא גבול בוולטים כופלים את האחוז במתח ומחלקים במאה.');
 const drop=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`;
 link(id,'path moment values metres vars react allowance active area areaSub areaResult proof check70 check95 newMoment newDrop voltage',7,drop,'שורת הספקי קטעים ברשת תלת־מופעית. בנוסחאון האורך במטרים, ההספקים בוואט ובוואר והמתח בוולט. בפתרון המשותף החתך מסומן F והמכפלות בקילו־ואט וק״מ מותאמות ביחידות.');
 link(id,'rho given',6,r`\rho_{\rm Cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך הייחוס בחוברת. בשאלה הזאת משתמשים בערך המפורש 1 חלקי 58.');
 link(id,'current magnitude abs calc outside',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בשוויון הימני לכל קטע. גודל ההספק המדומה בקילו־וולט־אמפר חלקי שורש שלוש והמתח השלוב בקילו־וולט נותן אמפר.');
 link(id,'lossBook sumLoss finalLoss recapLoss',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,'הפסדי הספק של קו לפי זרמי קטעים, תלת־פאזי. כופלים כל זרם בריבוע באורך הקטע במטרים. התוצאה בוואט ולכן מחלקים באלף לקילוואט.');
 link(id,'squared single odLoss',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'זהו ההפסד בקטע אחד בשלושת המופעים. ההתנגדות נקבעת לפי אורך מוליך אחד באותו קטע.');
}
