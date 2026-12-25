export function register(link){
 const book=(ids,p,tex,why)=>link('2022-summer-b-3',ids,p,tex,why),r=String.raw;
 book('ratioBase ideal ratio primary',21,r`K=\frac{U_1}{U_2}`,'יחס מתחי הקו בדרגה הנקובה. בשנאי אידאלי מאוזן המספק אותו הספק מדומה בשני הצדדים יחס זרמי הקו הפוך ליחס המתחים.');
 book('reflect formula power ohm sq lineRef reviewZ',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מציבים במונה את מתח הקו בנקודת הקצר ובמכנה את מתח הרשת שאליו מתייחסת העכבה במצבה המקורי. אותו גורם כופל את החלק הממשי והמדומה.');
 book('source',12,r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\ S_K=\sqrt3\cdot U_K\cdot I_K\end{gathered}`,'בהזנה מציבים וולט ווולט־אמפר לקבלת אוהם. את התוצאה משקפים לפי עמ׳ 13 ומכפילים באלף לקבלת מיליאוהם.');
 book('zx imag resistance reactance',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,'מכפילים את ההתנגדות ואת ההיגב ליחידת אורך באורך של קו אחד בקילומטרים. לכל אחד משני הקווים מתקבלת אותה עכבה.');
 book('inductive t4',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'בשבר ובשורש משתמשים בגודל העכבה. כשאין נתוני הפסדים מזניחים את ההתנגדות לפי ההערה בתחתית העמוד. בשנאי הגדול משקפים לפי עמ׳ 13. בשנאי החלוקה מציבים מלכתחילה 400 וולט.');
 book('nominal without',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\,Z_K}`,'חישוב לפי מתח נקוב. לצורך הזרם המרבי עולים במקדם המתח לפי השורה הנפרדת בנוסחאון.');
 book('maximum whyMax currentKey network openI',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'מקדם המתח נכנס פעם אחת במונה. להצגת מופע הזרם נשתמש בעכבה המרוכבת. לגודל בלבד נוכל להציב את גודל העכבה.');
 book('normalCurrent rating',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'אותו הקשר התלת־מופעי משמש כאן בנתוני העבודה הנקובים של המנוע. מציבים את הספק הכניסה החשמלי לאחר חלוקת הספק הציר בנצילות.');
 book('atMotor',13,r`I_{k\Sigma}=I_k+I_{st}`,'הערת הנוסחאון מתייחסת לקצר בהדקי המנוע. במקרה הנוכחי מתחשבים גם בכבל המפריד בין המנוע לקצר. לכן נחשב את זרם התרומה באמצעות מודל עכבה.');
 book('xm motorI',5,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'משתמשים בשוויון הימני למעגל תמורה למופע. תחילה מעריכים את עכבת המנוע לפי זרם ההתנעה. אחר כך מצרפים את התנגדות הכבל ומחשבים את התרומה בפס.');
 book('wire',6,r`\rho_{Cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'בהנחת נחושת מחשבים התנגדות של מוליך מופע יחיד לפי התנגדות סגולית כפול אורך במטרים חלקי חתך בממ״ר.');
 book('law angles vector coil answerB backB reviewD',5,r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`,'זו שורת זרם הקו הראשון בחיבור משולש. בהנחת סימטריה שני הזרמים שווי גודל והזווית ביניהם 120 מעלות. לכן גודל הפרשם הוא שורש שלוש כפול זרם סליל אחד.');
 book('minimum',11,r`I_{kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`,'הרחבה בלבד. מניחים חזרה בגיד הקטן ומביאים בחשבון את עכבת המקור כחלק מעכבת הלולאה הכוללת. השאלה אינה קובעת את מסלול החזרה.');
}
