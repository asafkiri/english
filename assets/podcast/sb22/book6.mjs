export function register(link){
 const r=String.raw;
 const book=(ids,p,tex,d)=>link('2022-summer-b-6',ids,p,tex,d);
 book('complex split withZ',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'בעמוד עכבות הרכיבים מפרידים את העכבה המרוכבת להתנגדות ולהיגב ביחס לאותו צד של השנאי.');
 book('zLaw zInput va calcZ saveZ',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'כאן הסימון מציין את גודל העכבה. משתמשים במתח נקוב במשני בוולט ובהספק הנקוב בוולט־אמפר.');
 book('rLaw rInput saveR',24,r`R_T=\Delta P_{\rm cu}\frac{U_n^2}{S_n^2}=\frac{U_{a\%}\times U_n^2}{100\times S_n}`,'בטבלת פרמטרים של שנאי משתמשים בשוויון הראשון. הפסדי העומס הנקובים בוואט מופיעים בדף השנאי.');
 book('x xKey xVal',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'מציבים את גודל העכבה ואת ההתנגדות באוהם לפני עיגול, ומוציאים שורש חיובי של הפרש הריבועים.');
 book('imax ratedI secondary iKey iResult sameS different',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'משתמשים בהספק התלת־מופעי ובמתח השלוב באותו צד שאנו בודקים. בכתיב עם הספק מדומה אין כפל נוסף במקדם ההספק.');
 book('dropT sinKey tInput tResult sameDrop',21,r`\begin{aligned}
 \Delta U_{TR}&=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\
 &=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))
 \end{aligned}`,'מתחת לאיור של בחירת דרגות השנאי נבחר הביטוי לפי זרם. כאן המתח B בנוסחאון שייך למשני של שנאי יחיד.');
 book('tap',21,r`K=\frac{U_1}{U_2}`,'מתחי הראשוני והמשני הנקובים באותן יחידות מגדירים את יחס ההשנאה בדרגת אפס.');
 book('threshold ratio solve smaller tap5 kA divideA passA testA bestA sameB sameTap ratioB subB failB avoid down kB calcB passB margin rounded risk return sumA sumC stuck high',21,r`K_x=\frac{U_1\cdot\left(1\pm\frac{n\cdot a\%}{100}\right)}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`,'ביחס השנאה משתנה n הוא מספר הדרגות ו־a% הוא הצעד באחוזים. בנוסחה בלבד A ו־B מציינים את הכניסה והיציאה של אותו שנאי.');
 book('lineLaw lineInput three lineResult parts old new subtract cancel saving isolate subC typeC xc checkC project saved angle sumLine idle',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'בשורת קאפ התלת־מופעית מציבים את ההתנגדות ואת ההיגב למופע של כל הקטע. בחיבור קבל בטור מחסרים מההיגב ההשראי את גודל היגב הקבל.');
 book('relative',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'להמחשת השפעת העיגול מודדים את ההפרש ביחס למתח הכניסה המדויק בתחנה השנייה.');
 book('heatLine',23,r`\Delta P_L=3\times I^2\times R_0\times L`,'במפל ההספק הפעיל משתמשים בהתנגדות לקילומטר ובאורכו של הקטע בקילומטרים.');
 book('ohm voltKey uCap singleV',22,r`I_C=\frac{U_{ph}}{X_C}`,'מיישמים את הקשר בין גודל הזרם, המתח וההיגב לקבל יחיד. בחיבור הטורי המתח המבוקש הוא בין הדקי הקבל והזרם הוא זרם הקו.');
 book('powerC perLength distributed lumped replace single qKey qResult sumD',23,r`\Delta Q_L=3\times I^2\times x_0\times L`,'נוסחת ההספק התגובתי בקו מבוססת על ההיגב הכולל למופע. לגודל הספק הקבלים מציבים במקום מכפלת ההיגב באורך את גודל ההיגב של קבל יחיד.');
 book('capacitance',22,r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,'בשורת מניחות הקו מופיע הקיבול הכולל כמכפלה באורך. לקבל מרוכז משתמשים בקיבול היחיד ומציבים שני פאי כפול התדר במקום אומגה.');
}
