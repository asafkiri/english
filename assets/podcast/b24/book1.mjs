export function register(link){
 const r=String.raw,paper='2024-spring-b-1';
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 link(paper,'book lineV same cancel',20,current,'נשתמש בקשר הימני לכל לוח בנקודת העבודה הנתונה. מתח הרשת השלוב זהה לכולם ולכן הספק מדומה וזרם נותנים אותם משקלים יחסיים. ממוצע המיקום הוא חישוב נפרד.');
 link(paper,'watts weights active deriveP insertP resultP',20,current,'משתמשים בשבר הראשון ומכפילים את שני האגפים במכנה. בעומס הנתון הזרם הוא זרם הלוח ומקדם ההספק הוא הערך המתאים בטבלה.');
 link(paper,'gridEq gridSub resultGrid',12,r`X_S=\frac{U_n^2}{S_k}`,'המתח הוא בצד המשני בוולט. הספק הקצר בקילו־וולט־אמפר נותן היגב במילי־אוהם. בפתרון המשותף היגב זה מסומן גם באינדקס g.');
 link(paper,'rEq rSub resultR',12,r`R_{TR}=\frac{\Delta P_{\rm Cu}\cdot U_n^2}{S_n^2}`,'הפסדי הנחושת בקילוואט, המתח בוולט וההספק הנקוב בקילו־וולט־אמפר. התוצאה במילי־אוהם.');
 link(paper,'zt ztSub resultZT',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'זהו גודל עכבת השנאי. במונה נתון מתח הקצר באחוזים. מחלקים במאה פעם אחת.');
 link(paper,'xt radical resultXT',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'גודל העכבה הוא היתר במשולש ישר זווית. משתמשים באותה יחידה לשני הרכיבים.');
 link(paper,'series vector resultZ',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_S=\frac{U_n^2}{S_k}\end{gathered}`,'מוסיפים את היגב הרשת להיגב השנאי. מחשבים את גודל הסכום המרוכב לפי משפט פיתגורס.');
 link(paper,'currentMax withMargin voltageCase subCurrent resultI',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'משתמשים במתח שלוב ובגודל עכבת הקצר. המקדם של המקרה המרבי מופיע רק במונה.');
 link(paper,'area square multiply fixed equate times isolateI thermalResult checkHeat half',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'לפי עמ׳ 14 הזרם באמפר והזמן בשניות בחישוב החתך. משווים שתי הפעלות של אותו פס באותם תנאים תרמיים ולכן בחישוב יחס הזרמים אפשר להשתמש בקילו־אמפר בשני הצדדים.');
 link(paper,'formulaQ inverse angle tanOne target tanTwo qEq qSub resultQ sign',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'משתמשים בהספק הפעיל של לוח 4 ובשתי זוויות שמחלצים באמצעות קוסינוס הפוך. הזווית הראשונה שייכת למצב הקיים והשנייה למצב הרצוי.');
 link(paper,'ic icSub icValue',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'מציבים את ההספק הנקוב של הסוללה שנבחרה בקילו־ואר ואת המתח השלוב בקילו־וולט. הזרם מתקבל באמפר.');
}
