export function register(link){
 const id='2023-spring-a-3',r=String.raw;
 const book=(ids,p,tex,why)=>link(id,ids,p,tex,why);
 const imax=r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt{3}\cdot Z_k}`;
 book('nominal',11,r`I_{k3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'בשורת הקצר התלת־מופעי מציבים מתח נקוב. לחישוב המרבי עוברים לשורה הבאה בעמוד.');
 book('allow choice once direct iTwo keyTwo resTwo iOne resOne sumA sumKey resultA bothB iLower fixB secondB totalB backA backB',11,imax,'שורת זרם קצר מקסימלי. מחשבים בנפרד לכל מסלול עם מתח הקו בצד הקצר ועכבת המסלול באותו צד. הסכימה הישירה מתאימה לשני מקורות מסונכרנים ומסלולים היגביים. אין לכפול את הסכום שוב במקדם המתח.');
 book('genS genCalc triangle magnetic',6,r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'למציאת גודל ההספק המדומה של כל גנרטור בוחרים את הביטוי עם ההספק הפעיל ומקדם ההספק.');
 book('genX formulaG percent hundreds numerator denominator xG',12,r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'בעמוד מופיע הרכיב ההיגבי של מתח הקצר באחוזים. בהזנחת ההתנגדות משתמשים בנתון מתח הקצר הכללי. הספק של גנרטור יחיד במגה־וולט־אמפר ומתח בקילו־וולט נותנים אוהם.');
 book('model inductive',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\ X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'בשורש מציבים את גודל עכבת השנאי. בהיעדר נתוני הפסדים מניחים כאן התנגדות זניחה, לכן גודל העכבה בקירוב שווה להיגב.');
 book('oneT oneR twoT digits',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'לכל שנאי 160 מגה־וולט־אמפר. מתחי הקצר באחוזים שונים, לכן מחשבים כל שנאי בנפרד.');
 book('reflect square ratio conserve divide power reflectG largeG reflectOne reflectTwo paren',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מעמידים את מתח הקו בנקודת הקצר במונה ואת מתח הצד שאליו מיוחסת העכבה כעת במכנה. מעלים את כל היחס בריבוע. משקפים פעם אחת.');
 book('crest factors rms plug peak backPeak',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'הזרם בסכום הוא הערך היעיל המרבי שמצאנו בנקודה איי. מכפילים בשורש שתיים ובמקדם ההלם לקבלת ערך השיא.');
 book('factor transient shift decay worst',13,r`\begin{gathered}K_{shok}=\Big[\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\ {}+\sin(\varphi_K)\cdot e^{-0.01/\tau}\Big]\\ \tau=\frac LR=\frac{X_L}{\omega\cdot R}\end{gathered}`,'לזווית הופעת קצר אפס, בזווית עכבה 90 מעלות ובתדר 50 הרץ, הסינוס הראשון שווה לאחת. כשההתנגדות שואפת לאפס, קבוע הזמן שואף לאינסוף ומקדם הדעיכה שואף לאחת. סכום שני האיברים שואף לשתיים.');
 book('force withstand',14,r`F_{3ph}=\frac{1.76\cdot I_{sh}^{2}\cdot l}{d\cdot100}`,'הכוח גדל ביחס לריבוע זרם השיא. השאלה מבקשת דירוג זרם דינמי, ולכן אין צורך בנתוני המידות לחישוב כוח מספרי.');
 book('share weight weights fraction first rest balance backLoad',21,r`S_1=\frac{S_T}{\dfrac{S_{1n}}{U_{K1\%}}+\dfrac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,'השורה האחרונה בעמוד מתייחסת לשני שנאים במקביל עם מתחי קצר שונים. העומס הכולל אינו ידוע. מחלקים את התוצאה בו ומכפילים במאה למציאת חלקו של השנאי הראשון באחוזים.');
}
