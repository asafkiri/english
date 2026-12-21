// February 2026, question 7. The K_sh values are read from the table on p. 13.
export function register(link){
 const r=String.raw,paper='2024-spring-b-7';
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const total=r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad+U_{phC}\cdot I_{phC}^*\end{aligned}`;
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const peak=r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`;
 const force=r`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`;
 const moment=r`W=\frac{b^2\cdot h}{6}\quad[\mathrm{cm}^3]`;
 const distance=r`l_{\max}=\sqrt{\frac{\sigma_{\max}\cdot12\cdot W\cdot d\cdot100}{1.76\cdot I_{sh}^2}}`;
 const thermal=r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`;
 const frequency=r`f_0=\frac{112}{l^2}\cdot\sqrt{\frac{E\cdot J}{G}}`;
 link(paper,'lag pf needQ group bookS cos sin tan derive',6,power,
 'במשולש ההספק, הרכיב הפעיל הוא גודל ההספק המדומה כפול הקוסינוס, וההיגבי מתקבל בכפל בסינוס. כשמקדם ההספק אחת משתמשים במכפלה בסינוס ישירות ונמנעים מחלוקה באפס.');
 link(paper,'cap noCap',16,r`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,
 'הזווית הראשונה היא הקיימת והשנייה הרצויה. זהו קשר להשוואה בלבד, משום שבשאלה מבקשים לחשב את העומס הקיים לפני קיזוז כלשהו.');
 link(paper,'given inverseCos degrees tanKey closeCos oneQ merge sumQ qTotal',6,power,
 'מבודדים את הזווית מהמקדם הנתון. מבטאים את ההספק ההיגבי כמכפלת ההספק הפעיל בטנגנס של אותה זווית. מחברים רק לאחר חישוב התרומה של כל קבוצה.');
 link(paper,'qKnown sLength sSub sTotal',6,power,
 'ההספק הפעיל וההספק ההיגבי הם רכיבים מאונכים של ההספק המרוכב. מכאן אפשר להשתמש במשפט פיתגורס לגודל ההספק המדומה.');
 link(paper,'fullS phases phB phC balanced conj',4,total,
 'בכל מופע כופלים את המתח בצמוד המרוכב של הזרם. בהנחת איזון המכפלות שוות. המתח של המופע הראשון משמש ייחוס לזוויות בפתרון המשותף.');
 link(paper,'lineV',3,r`U_{line}=\sqrt3\cdot U_{ph}`,
 'מציבים מתח שלוב חלקי שורש שלוש במקום מתח המופע בסכום שלוש המכפלות השוות.');
 link(paper,'lineI place units cancel keep ib reviewLine',20,current,
 'הזרם המרבי בעומס המאוזן מסומן בשאלה כזרם העבודה. מתח הרשת במכנה הוא שלוב. שימוש בגודל ההספק המדומה כולל כבר את השפעת מקדם ההספק.');
 link(paper,'impedance',13,r`Z_l=R_l+jX_l`,'גם במדידה של לולאה יש רכיב התנגדות ורכיב היגב. שניהם נתונים במילי־אוהם.');
 link(paper,'loopSum',11,r`I_{K1ph(L-N)}=\frac{U_{ph}}{Z_L+Z_N}`,
 'המכנה מראה מה נכלל בלולאת מופע ואפס. לא מחשבים זרם קצר חד־מופעי בשאלה זו.');
 link(paper,'shortCircuit unknown',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,
 'זהו הקשר לקצר תלת־מופעי. לחישוב הזרם המרבי נשתמש בשורה הבאה בנוסחאון, עם מקדם המתח.');
 link(paper,'ikBook ikFormula factor ikSub ikAlt ikValue',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,
 'העכבה למופע מוערכת כמחצית הלולאה בהנחת מקור זניח ותרומות שוות. מחלקים בגודל העכבה לקבלת גודל הזרם. בוולט ובאוהם מקבלים אמפר.');
 link(paper,'thermal square balance root enterI time divide close answerC flash heatTime recapHeat',14,thermal,
 'הזרם היעיל באמפר והזמן בשניות. מקדם החומר התרמי נלקח מהעמודה השמאלית בטבלת הבחינה. שטח החתך מתקבל בממ״ר.');
 link(paper,'force push deflect',14,r`\begin{gathered}`+force+r`\\\sigma=\frac{F\cdot l}{12\cdot W}\end{gathered}`,
 'מרחק המופעים במכנה של הכוח. מרחק התומכים במונה של הכוח ובמונה של מאמץ הכפיפה. זרם השיא בקילו־אמפר.');
 link(paper,'w wRule wForce toCm insertW answerW moment',14,moment,
 'בשורת ההתקנה המאונכת, העובי בכיוון הכוח עולה בריבוע. שתי המידות בסנטימטרים.');
 link(paper,'instant tableK peakRule peakEq kilo peakSub peakValue blast recapPeak',13,peak,
 'מקדם ההלם מתקבל מטבלת היחס בין התנגדות להיגב. נשתמש בזרם הקצר היעיל הכולל בקילו־אמפר כדי לקבל גם את השיא בקילו־אמפר.');
 link(paper,'ratio ratioValue bracket between startK fraction delta insertK kFound',13,
 r`\begin{array}{c|cc}R_k/X_k&0.2&0.3\\ \hline K_{sh}&1.5&1.4\end{array}`,
 'אלה שתי עמודות סמוכות מהטבלה בתחתית העמוד. הערך שביניהן מחושב באינטרפולציה ליניארית, ואינו ערך מודפס נוסף.');
 link(paper,'correction',14,r`\begin{gathered}`+thermal+r`\\`+force+r`\end{gathered}`,
 'המקדמים מופיעים בנוסחאות שונות. המקדם התרמי הוא 176 לפי השאלה. המספר 1.76 מופיע בנוסחת הכוח.');
 link(paper,'lFormula numerator denom top bottom sqrtL answerL chosen',14,distance,
 'המאמץ המרבי נתון בטבלת השאלה. מציבים את זרם השיא בקילו־אמפר, את מומנט ההתנגדות בסמ״ק ואת המרחק בין מרכזי הפסים בס״מ. התוצאה היא מפתח מרבי בס״מ.');
 link(paper,'extra drive vibration bands outside',15,r`50\,\mathrm{Hz}\pm10\%,\qquad100\,\mathrm{Hz}\pm10\%`,
 'בודקים שהתדר העצמי נמצא מחוץ לשני התחומים. בחירת מרחק אחר בין התומכים משנה את התדר.');
 link(paper,'inertia subJ',15,r`J=\frac{b^3\cdot h}{12}\quad[\mathrm{cm}^4]`,
 'בהתקנה מאונכת מעלים את העובי בחזקה שלישית ומחלקים ב־12. כל המידות בסנטימטרים.');
 link(paper,'gMass',15,r`\begin{gathered}G=g_0\cdot h\cdot b\\ g_{0Cu}=8.9\cdot10^{-3}\,\mathrm{kg/cm^3}\end{gathered}`,
 'ערך הצפיפות הוא לנחושת. מכפלתו בשטח החתך בסמ״ר נותנת את המסה לסנטימטר אורך.');
 link(paper,'subF answerF',15,frequency,
 'לנחושת מודול האלסטיות הוא 1.1 כפול עשר בחזקת שש לפי יחידות העמוד. מציבים את המרחק הנבחר בפועל בסנטימטרים.');
}
