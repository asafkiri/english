export function register(link){
 const id='2023-summer-a-2',r=String.raw;
 const loss=r`\Delta P=2\cdot I^2\cdot R=2\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
 const polar=r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const active=r`W_{ya}=\sum P_i\cdot t_i`;
 const reactive=r`W_{yr}=\sum Q_i\cdot t_i`;
 const ratio=r`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`;
 link(id,'lineR unitR single bothWire closer',13,r`\begin{gathered}Z_l=R_l+jX_l\\ R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,'בוחרים את שורת ההתנגדות של קו ההולכה. לשני המוליכים אותו אורך ואותה התנגדות לקילומטר. מחברים את ההתנגדויות לקבלת הלולאה.');
 link(id,'coeff ohm drop',6,r`\Delta U=2\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'זוהי נוסחת קאפ למעגל חד־מופעי. בזרם ישר יציב משתמשים ישירות בחוק אוהם לכל אחד משני המוליכים. המקדם שתיים מתאים לשתי התנגדויות שוות.');
 link(id,'heat wattsLaw graph slope two',9,loss,'בעמ׳ 9 מופיע הביטוי לשני מוליכים שווים. לכל מוליך בנפרד לוקחים מחצית מההפסד. מציבים את ההתנגדות הנתונה לקילומטר כפול המרחק. הביטוי עם האורך בריבוע הוא מהשאלון.');
 link(id,'toEnergy sumW multiply loss dynamic',20,active,'בעמ׳ 20 מסכמים מכפלות של הספק בזמן. משתמשים באותו עיקרון למשך הנסיעה ומציבים את הספק ההפסד בכל פרק זמן. אין לכפול שוב במספר המקטעים אם הזמן כבר כולל את כולם.');
 link(id,'siteLoad sumDay kwh mwh active',20,active,'מתאימים את תקופת הסכימה ליממה. לתחנות נתון הספק ומכפילים בשעות הפעילות. לרכבת נתונה אנרגיה לנסיעה בכיוון אחד.');
 link(id,'polar react unity trainQ qsite angle entry qresult twenty',6,polar,'שני ביטויי גודל ההספק המדומה שווים. מכפילים בסינוס ומקבלים את ההספק הפעיל כפול סינוס חלקי קוסינוס. במקדם יחידה מציבים סינוס אפס במכפלה וכך נמנעים מחלוקה באפס.');
 link(id,'only qtime accuracy qr qM',20,reactive,'משתמשים בהספק תגובתי של תחנה אחת ללא עיגול, בעשרים תחנות ובשש עשרה שעות פעילות. הרכבות אינן תורמות לאנרגיה התגובתית.');
 link(id,'balance combine ratioDay tan atan cos answer',20,ratio,'המונה והמכנה מתייחסים לאותה תקופה ובאותה קידומת גודל. מחשבים טנגנס הפוך של המנה ואז קוסינוס של הזווית. שומרים על אותו מצב זוויתי במחשבון.');
}
