export function register(link){
 const r=String.raw,paper='2024-spring-b-4';
 link(paper,'book',6,r`\rho_{\rm Cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו הערך הכללי בעמוד 6. בשאלה 4 נתון במפורש ערך אחר, אחד חלקי 58, והוא הקובע בתרגיל.');
 link(paper,'constraint full',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'מבודדים את המפל בוולטים באמצעות כפל במתח וחלוקה במאה.');
 link(paper,'formula ic ie',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'זרם במופע אחד. בצומת C נתון ההספק המדומה ובצומת E נתון ההספק הפעיל. החישוב לפי 230 וולט נקוב.');
 link(paper,'acos minus lag lead ib ibR icR id idR ieR',6,r`\begin{gathered}\overline I=I\angle{\pm\varphi^\circ}=I_a\pm jI_r\\ I_a=I\cdot\cos\varphi^\circ\\ I_r=I\cdot\sin\varphi^\circ\end{gathered}`,'מוצאים את הזווית באמצעות קוסינוס הפוך. כשמתח הייחוס בזווית אפס הזרם ההשראי בזווית שלילית והקיבולי בחיובית.');
 link(paper,'reverseSign percent two',7,r`\Delta U_{r\%}=\frac{2\cdot X_0}{10\cdot U_n}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,'בטבלת האחוזים בוחרים חד־מופעי, זרמי קטעים, מפל ריאקטיבי. לפי ההערה בתחתית העמוד הופכים את סימן הרכיב המדומה פעם אחת.');
 link(paper,'reactSub react',7,r`\Delta U_r=\frac{2\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,'בטבלת הוולטים משתמשים בהיגב באוהם לקילומטר ובאורך במטרים. בפתרון כבר חילקנו את ההיגב באלף.');
 link(paper,'active',6,r`\Delta U_{a\%}=\Delta U_{\%}-\Delta U_{r\%}`,'אפשר לחסר גם בוולטים כששני המפלים באותן יחידות. כאן האינדקס r בנוסחאון מציין מפל ריאקטיבי.');
 link(paper,'minimum ki root factor areas',10,r`\begin{gathered}K_I=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n}\cdot\sum_{1}^{n}\sqrt{I_{ai}}\cdot l_i\\ A_i=K_I\cdot\sqrt{I_{ai}}\end{gathered}`,'טבלת מינימום חומר, שורה חד־מופעית, זרמי קטעים. האורך מחוץ לשורש. בהצבה בוולטים מחליפים את מכפלת האחוזים במתח במאה כפול המפל הפעיל בוולטים.');
 link(paper,'test case ok stop included addU sumU resultU',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{2\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i\\\Delta U_r=\frac{2\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i\end{gathered}`,'טבלת המפל בוולטים, שורת זרמי קטעים בחד־מופעי. כששטחי החתך שונים מחשבים כל מפל עם החתך שלו. עד C יש שני קטעים בלבד.');
 link(paper,'heat',9,r`\Delta P=2\cdot I^2\cdot R=2\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'מחשבים את ההפסד בשני מוליכי הקטע. ההתנגדות בנוסחה היא למוליך אחד.');
 link(paper,'losses square lossSub split resultB',10,r`\Delta P=2\cdot\rho\cdot\sum_{1}^{n}\frac{I_i^2\cdot l_i}{A_i}`,'חתכים לא אחידים ברשת חד־מופעית. מציבים את ריבוע גודל הזרם בכל קטע, כולל תרומת הרכיב התגובתי.');
 link(paper,'single',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'נשתמש בגודל ההספק המדומה של צרכן ב׳ כפול מקדם ההספק למציאת ההספק הפעיל.');
 link(paper,'target qStep qValue summary',16,r`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,'זווית 1 היא הקיימת וזווית 2 היא הרצויה. מקדם ההספק עולה מ־0.70 ל־0.95.');
 link(paper,'three singleCap isolate convert calcC nominal larger limitC',16,r`\begin{gathered}Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C\\ C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}\end{gathered}`,'הביטויים המודפסים מתייחסים לשלושה ענפים זהים. את ההספק הכולל מחלקים בשלוש לקבלת הספק ענף יחיד, ומבודדים את הקיבול עבור אותו ענף.');
 link(paper,'local',16,r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'הקיבול והתדר קבועים. השוואת המתח המקומי לנקוב מסבירה מדוע בהזנה במתח נמוך יותר נצטרך להגדיל קיבול.');
 link(paper,'equation why peak negativeLog flip subR maxR recalc high limits',16,r`\begin{gathered}R=-\frac{t}{C\cdot\ln\left(\frac{U_C}{U_0}\right)}\\ U_0=\sqrt2\cdot U_{ph}\end{gathered}`,'הזמן בשניות, הקיבול בפאראד וההתנגדות באוהם. מתח הקבל הסופי הוא 50 וולט. בהנחת ניתוק בשיא הנקוב מתח ההתחלה הוא 325.27 וולט.');
}
