export function register(link){
 const r=String.raw,id='2024-spring-a-1';
 link(id,'linePhase phase half value',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'בקשר למערכת סימטרית בכוכב מחלקים מתח שלוב בשורש שלוש לקבלת מתח מופע.');
 link(id,'lineAgain current regular',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'השורה במתח נקוב משמשת להשוואה. לבחירת כושר ניתוק נעבור לשורת הזרם המרבי.');
 link(id,'supply xs insertX resultX high',12,r`X_S=\frac{U_n^2}{S_k}`,'מציבים מתח שלוב בוולט של הצד שאליו מתייחסים והספק קצר בקילו־וולט־אמפר. מקבלים מילי־אוהם.');
 link(id,'reflect ratioZ mapBack',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'המתח בנקודת הקצר במונה והמתח בהדקי הרכיב במכנה. במקרה זה משקפים את היגב הרשת.');
 link(id,'tx total addR addX subZ imag polar resultZ',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_S=\frac{U_n^2}{S_k}\end{gathered}`,'עכבת השנאי מחוברת בטור להיגב הרשת. מוסיפים את היגב הרשת לרכיב המדומה ומחשבים את הגודל לפי פיתגורס.');
 link(id,'zt where subT once denom resultT',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'הסימון בשורה הזאת מציין גודל. המתח בוולט וההספק הנקוב בקילו־וולט־אמפר. את האחוז מחלקים במאה פעם אחת.');
 link(id,'real copper subR resultR',12,r`R_{TR}=\frac{\Delta P_{Cu}\cdot U_n^2}{S_n^2}`,'מציבים הפסדי נחושת בקילוואט, מתח בוולט והספק נקוב בקילו־וולט־אמפר. התוצאה במילי־אוהם.');
 link(id,'xt radical resultXT',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'ההיגב הוא הניצב החסר. מפחיתים את ריבוע הניצב הידוע מריבוע היתר ומוציאים שורש.');
 link(id,'max factor worst subI aEnd recA finish',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'במכנה מציבים את גודל העכבה הכוללת. וולט חלקי מילי־אוהם נותן קילו־אמפר.');
 link(id,'complex threePh starI angleI',4,r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^{*}\\&\quad+U_{phB}\cdot I_{phB}^{*}\\&\quad+U_{phC}\cdot I_{phC}^{*}\end{aligned}`,'במהדורת פברואר כל זרם מופיע עם צמוד מרוכב. בלוחות השאלה הספקי שלושת המופעים כבר נמסרו יחד.');
 link(id,'triangle parts degrees angleOne p1 ansP1 q1 ansQ1 p2 ansP2 q2 subQ2 ansQ2 sum different activeTotal reactiveTotal',6,r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^\ast\end{gathered}`,'הגודל של ההספק המדומה מוכפל בקוסינוס לקבלת ההספק הפעיל ובסינוס לקבלת ההספק העיוור. בחיבור שני לוחות מחברים את הרכיבים בנפרד.');
 link(id,'compensate tan present desired calcQ combined resultQ',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'מציבים את ההספק הפעיל הכולל. הטנגנס הקיים הוא יחס הסכומים של העומסים. מכיוון שאנו מחשבים את הפיצוי בפועל, נסמן אותו בתג בשלב הבא.');
 link(id,'voltage nameplate realQ wanted divide invert rating percent recheck recB',16,r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'התג מסמן הספק ברשת המפעל, במתח 400 וולט. כדי למצוא את הספק הלוחית מחלקים בריבוע היחס שבנוסחה.');
 link(id,'area multiply fixed rms timeProduct heatAnswer',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'הזרם היעיל באמפר והזמן בשניות. מעלים בריבוע וכופלים בריבוע מקדם החומר כדי לבודד את המכפלה התרמית.');
 link(id,'currentEnd',13,r`I_{K\Sigma}=I_k+I_{st}`,'השורה בתחתית העמוד עוסקת בתרומת התנעה בחישוב זרם ההלם כשיש מנוע בהדקי הקצר. בתרגיל אין נתון מספרי של זרם התנעה.');
}
