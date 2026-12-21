export function register(link){
 const r=String.raw,p='2024-spring-a-8';
 const tx=r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`;
 const wire=r`\begin{gathered}Z_l=R_l+jX_l\\ R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`;
 const peak=r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`;
 const instant=r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}\end{aligned}`;
 const dc=r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}`;
 const ac=r`i_p=I_K\cdot\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`;
 link(p,'whyRoot phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת מאוזנת מחלקים את המתח השלוב בשורש שלוש כדי לעבור למתח מופע.');
 link(p,'formulaA numerator denominator factor ampA subA firstAmp answerA checkA zB plugB milli ampB resultB',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'משתמשים במתח השלוב הנקוב בנקודת התקלה. לגודל הזרם מחלקים בגודל העכבה לאותו צד מתח. המקדם 1.1 שייך לקצר מרבי.');
 link(p,'sourceX gridPlug gridBase gridX pure',12,r`X_s=\frac{U_n^2}{S_k}`,'המתח בריבוע מתאים לצד שבו מחשבים. בצד 33 קילו־וולט עם הספק קצר במגה־וולט־אמפר התוצאה באוהם.');
 link(p,'pctOne tx txR txX rOne rDen rFirst xOne xFirst saveOne tx2 tx2Sub tx2Result',12,tx,'האות a מסמנת רכיב פעיל והאות r רכיב היגבי. משתמשים בכל אחוז בנפרד עם המתח וההספק הנקוב של השנאי המתאים.');
 link(p,'convert reflection whySquare scale ratioV units reflectedR reflectedX',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מתח היעד בנקודת הקצר במונה. שני המתחים באותה יחידה. ריבוע היחס מכפיל את כל העכבה המרוכבת.');
 link(p,'rLine resultR allX resultLine sum resA xA lowR lowResult lowXSub lowXZ',13,wire,'אורך הקו מתאים למכנה של הנתון ליחידת אורך. בענף התחתון מציבים מטרים עבור ההתנגדות וקילומטרים עבור ההשראות.');
 link(p,'reactance formulaXL xSub xUnit lowL xFrequency',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_p=2\pi\cdot f\cdot L_p`,'הקשר מודפס בהקשר של סליל פטרסון. כאן משתמשים בחלק ההשראי שלו עם השראות ליחידת אורך בתדר 60 הרץ.');
 link(p,'peakFormula useK resultPeak',13,peak,'מכפילים בשורש שתיים ובמקדם ההלם. כאשר הזרם היעיל בקילו־אמפר גם זרם ההלם בקילו־אמפר.');
 link(p,'sigma motors',13,r`I_{K\Sigma}=I_k+I_{st}`,'השורה בתחתית העמוד מתייחסת לתרומת מנוע. בשאלה אין תרומה נוספת נתונה.');
 link(p,'ratioK ratioSub ratioValue kFound tableUse',13,r`\begin{array}{c|ccc}R_k/X_k&0.4&0.5&0.6\\ \hline K_{sh}&1.3&1.2&1.2\end{array}`,'שלוש עמודות סמוכות מהטבלה המודפסת. בוחרים 0.5 לפי היחס שחושב בתדר השאלה וקוראים 1.2 כאומדן.');
 link(p,'fixed',13,r`\begin{aligned}K_{shok}&=\bigg[\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_k\right)\\&\quad+\sin(\varphi_k)\cdot e^{-0.01/\tau}\bigg]\end{aligned}`,'בהנחות המודפסות זווית ההתחלה אפס וזווית העכבה 90 מעלות. הזמן הקבוע 0.01 שניות מתאים לחצי מחזור של 50 הרץ. בשאלה משתמשים באומדן מהטבלה.');
 link(p,'full sumParts combine combined signed magnitude zero cancel',11,instant,'האות הקטנה p מציינת רכיב מחזורי והאות a רכיב דועך. מציבים את הזרם היעיל מסעיף ב׳ ושומרים את הסימנים עד לחיבור.');
 link(p,'ipFormula progress thetaSub thetaValue sumAngle acSub acResult',11,ac,'אומגה היא שני פאי כפול התדר. אחרי ההמרה למעלות מקבלים 360 כפול התדר כפול הזמן בשניות. מוסיפים את זווית ההתחלה ומחסרים את זווית העכבה.');
 link(p,'iaFormula decay decaySub exponential betaSub betaValue sign positive dcResult',11,dc,'במעריך מחלקים את הזמן בקבוע הזמן באותן יחידות. הסימן השלילי מחוץ לסינוס נשאר גם כשהזווית שלילית.');
 link(p,'tau tauSub tauAnswer',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'מציבים היגב והתנגדות של המסלול כולו באותן יחידות. קבוע הזמן מתקבל בשניות.');
 link(p,'nominal alternative',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'חלופה במתח נקוב. מחלקים את הזרם המרבי במקדם המתח 1.1, ואיתו את שני הרכיבים הרגעיים.');
}
