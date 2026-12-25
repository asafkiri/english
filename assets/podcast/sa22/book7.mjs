export function register(link){
 const id='2022-summer-a-7',r=String.raw;
 link(id,'given power apparent convert calc ib',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'זרם מרבי תלת־מופעי. בשנאי בעומס מלא ההספק המדומה המרבי הוא הנקוב, והמתח הוא המתח השלוב בצד הלוח.');
 link(id,'zt ztSet ztValue',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'מבחינים בין העכבה המרוכבת לגודלה. בשתי השורות האחרונות מציבים גודל. ללא נתוני הפסדי נחושת מקרבים את הרכיב הפעיל לאפס.');
 link(id,'rho',6,r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'החזקה מינוס אחת מסמנת אחד חלקי 57. שומרים את השבר במחשבון.');
 link(id,'rhoL rOne parallelR precision',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'מזהים משני אגפי נוסחת ההפסדים את ההתנגדות למוליך יחיד. מתחשבים במספר המוליכים המקבילים באותו מופע.');
 link(id,'reactance sum z twice once zs',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l\qquad X_l=x_0\cdot l\end{gathered}`,'מציבים את האורך בקילומטרים כשנתון היגב לקילומטר. עבור כבלים זהים במקביל מחלקים כל רכיב במספר הכבלים.');
 link(id,'maximum factorMax denominator units expected diff',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'בקצר התלת־מופעי משתמשים במתח שלוב ובעכבה למופע עד ללוח. כושר ההפסקה נקבע בנפרד.');
 link(id,'minimum ln factorMin minValue',11,r`\begin{gathered}I_{K1ph(L-N)}=\frac{U_{ph}}{Z_L+Z_N}\\I_{kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}\end{gathered}`,'במודל השאלה כוללים את עכבת השנאי פעם אחת ואת שני מוליכי הלולאה. קצר מזערי משמש לבדיקת זמן הניתוק.');
}
