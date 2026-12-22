export function register(link){
 const id='2023-summer-b-7',r=String.raw;
 const transformer=r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\ Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n},\quad X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`;
 const maximum=r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
 const tau=r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`;
 const shock=r`\begin{aligned}I_{shok}&=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}\\ K_{shok}&=\left[\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\right.\\&\quad\left.{}+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\right]\end{aligned}`;
 const instantaneous=r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad{}-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}\end{aligned}`;
 link(id,'gridOnly',12,r`X_s=\frac{U_n^2}{S_k}`,'כאשר הספק הקצר של הרשת שואף לאינסוף, היגב המקור שואף לאפס.');
 link(id,'omit transformer trSub trVal seriesA xt xt1 x1 xt2 x2',12,transformer,'הביטוי עם מתח הקצר נותן את גודל העכבה. בהזנחת ההתנגדות גודלה שווה להיגב והעכבה המרוכבת מדומה.');
 link(id,'lineR rVal lineX lineZ',13,r`\begin{gathered}Z_l=R_l+jX_l\\ R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`,'כופלים כל רכיב ליחידת אורך באורך הקו בקילומטרים.');
 link(id,'genZ genSub genVal',12,r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'בהיעדר נתוני התנגדות משתמשים במתח הקצר הנתון בקירוב כרכיב ההיגבי.');
 link(id,'imax factor iaSub unitsA aI maxB subB guess bI',11,maximum,'העכבה במכנה היא גודל העכבה השקולה בנקודת התקלה. לזרם מרבי משתמשים במקדם 1.1 פעם אחת.');
 link(id,'tau omega ta timeB tb',11,tau,'מציבים את שני הרכיבים של אותה עכבה ובאותן יחידות. אומגה שווה לשתיים פאי כפול התדר.');
 link(id,'peak comp multiply peakResult',13,shock,'קירוב פסגה אחרי חצי מחזור בתדר 50 הרץ. שומרים את זווית העכבה המחושבת.');
 link(id,'compare instantEq deg decay half periodic delta ip ia graph signed',11,instantaneous,'זווית ההתחלה היא זווית המתח ברגע הקצר. זווית העכבה נגרעת ממנה בשני האיברים.');
 link(id,'loadI amps trans mental',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים בהספק המדומה את מקדם ההעמסה כפול ההספק הנקוב.');
 link(id,'longitudinal drops',21,r`\begin{aligned}\Delta U_{TR}&=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\&=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos\varphi+X_{TR}\cdot\sin\varphi)\end{aligned}`,'מפל מתח שלוב על פני שנאי יחיד. זו בדיקת השוואה בלבד.');
 link(id,'group',21,r`K=\frac{U_1}{U_2}`,'לשני השנאים אותם מתחים נקובים ואותה קבוצת חיבורים.');
 link(id,'share ratio first second',21,r`S_1=\frac{S_T}{\frac{S_{1n}}{U_{K1\%}}+\frac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,'לחישוב חלקו של השנאי השני מחליפים את הגורם האחרון בנתוני השנאי השני.');
 link(id,'reflect reflected parB all1 recapB',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מתח נקודת הקצר במונה. מתח הצד שבו חושבה עכבת המקור במכנה.');
}
