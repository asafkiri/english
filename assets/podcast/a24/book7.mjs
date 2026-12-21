export function register(link){
 const r=String.raw,paper='2024-spring-a-7';
 const complex=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const three=r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad+U_{phC}\cdot I_{phC}^*\end{aligned}`;
 const loss=r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
 const z=r`\begin{gathered}Z_l=R_l+jX_l\\ R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`;
 const drop=r`\begin{aligned}\Delta U&=\Delta U_a+\Delta U_r\\\Delta U_a&=\frac{\rho}{A\cdot U_n}\cdot\sum_{i=1}^n P_i\cdot l_i\\\Delta U_r&=\frac{X_0}{1000\cdot U_n}\cdot\sum_{i=1}^n Q_i\cdot l_i\end{aligned}`;
 link(paper,'powerFactor active foam whole',6,complex,'אורך היתר הוא גודל ההספק המדומה. הכפלה בקוסינוס מחזירה את הרכיב הפעיל. הכפלה בסינוס מחזירה את הרכיב העיוור.');
 link(paper,'conj',6,r`S=U\cdot I^*`,'זהו הקשר הכללי להספק מרוכב. הכוכבית הופכת את סימן הזווית של הזרם לפני ההכפלה.');
 link(paper,'three component',4,three,'בשורה האחרונה מופיעים שלושה זרמים צמודים. חיבור תרומות הצרכנים בתרגיל נעשה בנפרד מן הסכימה על פני המופעים.');
 link(paper,'where derive motorCos degrees shift phi',6,complex,'לוקחים את הקוסינוס ההפוך של מקדם ההספק. הזווית מחושבת במעלות. מן השוויון בין הגדלים מקבלים את ההספק הפעיל חלקי הקוסינוס, כפול הסינוס.');
 link(paper,'react motorQ poolCalc poolQ noAngle none airCalc airQ fireQ liftQ socketQ',6,complex,'מקבלים את ההספק העיוור מכפל גודל ההספק המדומה בסינוס הזווית. היחס בין סינוס לקוסינוס שווה לטנגנס. בזווית אפס ההספק העיוור אפס ואין מחלקים בסינוס.');
 link(paper,'sumQ lengths pythag root answerA newS',6,complex,'מסכמים בנפרד את הרכיבים הממשיים ואת המדומים. גודל הווקטור השקול מתקבל ממשפט פיתגורס על המשולש החדש.');
 link(paper,'voltage',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'ברשת מאוזנת גודל המתח השלוב הוא שורש שלוש פעמים גודל מתח המופע. הונח מתח שלוב של 400 וולט.');
 link(paper,'maxI plug parens ib',20,current,'משתמשים באגף הימני עם שיא ההספק המדומה ועם המתח השלוב בקילו־וולט. כך מתקבל זרם העבודה באמפר.');
 link(paper,'assumption pvCalc pvQ',6,complex,'מיישמים את הקשר על הממיר עם מקדם הספק 0.95. ההנחה שהוא מספק הספק עיוור לעומס קובעת את סימן התרומה במאזן.');
 link(paper,'impedance xOne xSplit xNet wholeX',13,z,'האורך בקילומטרים. אם ההיגב נתון לכבל יחיד, כופלים באורך ומחלקים בשבעה נתיבים מקבילים זהים בהזנחת צימוד הדדי. ערך שקול לקו אינו דורש חלוקה נוספת.');
 link(paper,'rSym resistance aTotal',9,loss,'משווים בין שני הביטויים להפסד ומזהים את ההתנגדות. שטח החתך השקול למופע הוא סכום החתכים של שבעת מוליכי האלומיניום הזהים במקביל.');
 link(paper,'rSub',6,r`\rho_{AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'ההתנגדות הסגולית היא אחד חלקי המוליכות. לכן מציבים 34 במכנה כאשר האורך במטרים והשטח בממ״ר.');
 link(paper,'fullDrop dropP dropQ single delta1 answerD secondU answerD2',7,drop,'בטבלת מפל מתח בוולטים בוחרים את שורת הספקי הקטעים ברשת תלת־מופעית. כאן יש קטע יחיד. מכניסים את האורך להתנגדות ולהיגב ואז מוציאים את המתח כמכנה משותף.');
 link(paper,'newI answerI more',20,current,'משתמשים באותו קשר בין הספק לזרם, הפעם עם ההספק שנותר לרשת לספק אחרי קיזוז הייצור המקומי בכל מצב.');
 link(paper,'heatFormula ans verify answerE back recap square',9,loss,'הזרם באמפר וההתנגדות באוהם נותנים הפסדי הספק בוואט. המקדם שלוש סופר מופעים. מספר הכבלים כבר נכלל בהתנגדות השקולה.');
}
