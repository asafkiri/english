export function register(link){
 const id='2023-summer-b-1',r=String.raw;
 const polar=r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const imax=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const ik=r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
 const xc=r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`;
 const corr=r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
 link(id,'complex star conjugate lag reverse positive',6,r`\overline S=\overline U\cdot\overline I^{*}`,'למופע יחיד מכפילים מתח בצמוד הזרם. במערכת תלת־מופעית מחברים את שלוש המכפלות כבעמ׳ 4. בטבלה כבר נתון ההספק הכולל ללוח.');
 link(id,'rectangle example angle p1 q1 every totals sumP sumQ',6,polar,'מבודדים את ההספק הפעיל בכפל בקוסינוס הזווית ואת ההספק ההיגבי בכפל בסינוס שלה. כך מקבלים שני רכיבים לכל לוח.');
 link(id,'hypot size inlet newS',6,polar,'הגדלים שהתקבלו מהקוסינוס ומהסינוס הם ניצבים במשולש. מפעילים את משפט פיתגורס על סכומי הניצבים.');
 link(id,'max useS subI loadA repeat newI',20,imax,'מציבים באגף הימני את גודל הסכום המרוכב ואת המתח השלוב במתח הגבוה. כל חיבור נושא את מלוא הביקוש.');
 link(id,'split share beta',21,r`S_1=\frac{S_T}{\frac{S_{1n}}{U_{K1\%}}+\frac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,'לשני שנאים זהים כל אחד מהאיברים במכנה שווה לכופל מימין. רק אחרי החלוקה מחלקים את העומס של אחד מהם בהספק הנקוב לקבלת מקדם העמסה.');
 link(id,'iron',24,r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`,'הפסדי ריקם נחשבים קבועים במתח קבוע. הפסדי הנחושת גדלים עם ריבוע הזרם. כופלים את התוצאה במספר השנאים הפעילים.');
 link(id,'reactance',12,xc,'מחלקים את כל העכבות במתח הנקוב בריבוע חלקי ההספק הנקוב. מתקבלים מתח הקצר כשבר עשרוני והפסדי הנחושת חלקי ההספק הנקוב.');
 link(id,'mag',24,r`Y_T=\frac{I_0}{U_{ph}}=\frac{i_{0\%}\cdot S_n}{100\cdot U_n^2},\qquad B_T=\sqrt{Y_T^2-G_T^2}`,'לא נתון זרם הריקם. לכן זהו אומדן ללא ההספק ההיגבי בענף המגנוט.');
 link(id,'omit',12,r`X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'עבור כל שנאי כופלים שלוש פעמים את ריבוע זרם המופע בהיגב. בהצבת זרם ההעמסה מתקבל ההספק הנקוב כפול ההיגב היחסי וריבוע מקדם ההעמסה.');
 link(id,'reflect',13,r`Z_k'=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מתח נקודת הקצר במונה. בחישוב הישיר נשתמש כבר במתח המשני ולכן אין לשקף שוב.');
 link(id,'grid',12,r`X_s=\frac{U_n^2}{S_k}`,'המתח הוא מתח הצד הנמוך. משתמשים בוולט ובוולט־אמפר לקבלת אוהם ומכפילים באלף לקבלת מיליאוהם.');
 link(id,'zt',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מציבים 6.2 באחוזים כי המאה כבר במכנה. התוצאה מתייחסת לשנאי יחיד.');
 link(id,'rt',12,r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,'מציבים את הפסדי הנחושת הנקובים בוואט. הספק השנאי בוולט־אמפר מועלה בריבוע.');
 link(id,'xt',12,xc,'כל האיברים באותן יחידות. ההיגב מתקבל מהפרש הריבועים.');
 link(id,'combine zmag both lower',12,r`\underline Z_{TR}=R_{TR}+jX_{TR}`,'מחברים רכיבים מרוכבים לפי המסלול. שני ענפים זהים במקביל נותנים מחצית מעכבת הענף ורק אז מחשבים את הגודל.');
 link(id,'standard',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'זהו זרם הקצר לפי המתח הנקוב. בשורה הבאה בנוסחאון מופיעה הנוסחה לחישוב הזרם המרבי.');
 link(id,'maximum factor assumption apply numerator current alternate faultEnd',11,ik,'לזרם מרבי מכפילים את המתח הנקוב ב־1.1 פעם אחת. הצבת וולט ומיליאוהם נותנת קילו־אמפר.');
 link(id,'fourLoad',6,polar,'מבודדים את ההספק הפעיל באמצעות הכפלת גודל ההספק המדומה במקדם ההספק של לוח 4.');
 link(id,'tangents oldpf worked actual',16,corr,'לוקחים את ההספק הפעיל של לוח 4. מחשבים את הזוויות בקוסינוס הפוך ומחסרים את הטנגנס הרצוי מהקיים.');
 link(id,'adjust whyAdjust fraction higher isolate plate rating resultC efficient',16,r`Q_C'=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'המתח עם גרש הוא מתח הרשת. כדי לקבל את ההספק הנקוב מחלקים את ההספק בפועל ביחס המתחים בריבוע.');
 link(id,'square',16,r`Q_C=3\cdot U_{ph}^{2}\cdot\omega\cdot C`,'בהשוואה באותו חיבור, תדר וקיבול משתנה רק ריבוע המתח על כל קבל.');
}
