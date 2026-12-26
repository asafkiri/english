// Original formulas from the February 2026 booklet, followed by their application.
export function register(link){
 const book=(keys,p,tex,detail)=>link('2022-spring-b-4',keys,p,tex,detail);
 book('book both symbols tan subtract plug solveP answerP pTest extensionP summary',16,String.raw`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,'הזווית הראשונה מתארת את המקדם הקיים והשנייה את הרצוי. מחלקים בהפרש הטנגנסים כולו כדי למצוא את ההספק הפעיל.');
 book('current den order beforeI answerA afterI ratio answerB bReview finish',20,String.raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'המתח הנקוב הוא המתח השלוב. משתמשים בביטוי שכולל את ההספק הפעיל בוואט ומציבים בכל פעם את מקדם ההספק של המצב הנבדק.');
 book('wye divide phase square',3,String.raw`U_{\mathrm{line}}=\sqrt3\cdot U_{ph}`,'בכוכב מאוזן מחלקים את המתח בין שני המופעים בשורש שלוש לקבלת מתח המופע. כשמעלים את המנה בריבוע גם המכנה עולה בריבוע.');
 book('cap capFormula capNumbers valueC',16,String.raw`\begin{gathered}Q_C=3\cdot U_{ph}^{2}\cdot\omega\cdot C\\C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}\end{gathered}`,'מציבים הספק תלת־מופעי של דרגה אחת בוואר ואת מתח המופע של קבל בכוכב. התוצאה בפאראד עבור קבל אחד.');
 book('lower higher adapt equal series cAt xC lAt valueL',22,String.raw`\begin{gathered}B=\frac{1}{X_C}=\omega\cdot C_0\cdot l\\X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\end{gathered}`,'משתמשים בקשרי הרכיבים מהפרק על משטר נקודת האפס. מחליפים את קיבול הקו בקיבול הקבל ואת השראות הסליל בהשראות שבשאלה. תנאי התהודה נובע מהחיבור הטורי.');
 book('seriesI branchI capOnly mult uc coilV ul',3,String.raw`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בענף עיוור טהור משתמשים באגף הימני בלבד. מחלקים את מתח המופע בגודל העכבה. למציאת מתח על רכיב בודד מכפילים את הזרם בגודל ההיגב שלו.');
 book('base changeFormula changeNum answerD dReview',6,String.raw`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'מיישמים את הקשר לשינוי במתח הקבל. מתח הייחוס כאן הוא המתח המקורי על הקבל בכוכב, לפני חיבור הסליל.');
 book('extension',16,String.raw`I_C=\frac{Q}{\sqrt3\cdot U}`,'משתמשים בקשר לענף תלת־מופעי מאוזן ועיוור טהור כדי לחשב את הפיצוי נטו של הדרגה עם הסלילים. מבודדים את ההספק העיוור באמצעות כפל במכנה.');
}
