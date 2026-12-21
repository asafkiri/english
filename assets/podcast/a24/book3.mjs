export function register(link){
 const r=String.raw;
 const add=(keys,page,tex,note)=>link('2024-spring-a-3',keys,page,tex,note);
 const p=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const percent=r`\begin{aligned}\Delta U_\%&=\Delta U_{a\%}+\Delta U_{r\%}\\\Delta U_{a\%}&=\frac{100\cdot\rho}{A\cdot U_n^2}\sum_{i=1}^{n}P_i\cdot l_i\\\Delta U_{r\%}&=\frac{X_0}{10\cdot U_n^2}\sum_{i=1}^{n}Q_i\cdot l_i\end{aligned}`;
 const volts=r`\begin{aligned}\Delta U&=\Delta U_a+\Delta U_r\\\Delta U_a&=\frac{\rho}{A\cdot U_n}\sum_{i=1}^{n}P_i\cdot l_i\\\Delta U_r&=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^{n}Q_i\cdot l_i\end{aligned}`;
 const area=r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\sum_{i=1}^{n}P_i\cdot l_i`;
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const heat=r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
 const total=r`\Delta P=\frac{\rho}{A\cdot U_n^2}\sum_{i=1}^{n}S_i^2\cdot l_i`;
 add('book givenP givenQ missing axes divide Q P angle nest round Adata signA subA valueA sA Bdata subB valueB inductC',6,p,'משווים את שני הביטויים לגודל ההספק המדומה. כפל בסינוס נותן את ההספק ההיגבי וחלוקה בקוסינוס יוצרת את הטנגנס. הסימון c בפתרון הוא מקדם ההספק.');
 add('conjugate',6,r`S=U\cdot I^*`,'הכוכבית מסמנת צמוד מרוכב. כופלים את מתח המופע בצמוד של הזרם שלו כדי לקבל את ההספק המרוכב באותו מופע.');
 add('capSign capP capSub cancel capValue hidden',6,p,'לצרכן קיבולי בוחרים זווית שלילית. בידוד ההספק הפעיל נותן את ההספק ההיגבי חלקי טנגנס הזווית. שני המספרים שליליים ולכן המנה חיובית.');
 add('rho',6,r`\rho_{\rm Al}=34^{-1}\ \frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'ההתנגדות הסגולית לאלומיניום מופיעה גם בשאלה, לצד מגבלת מפל המתח.');
 add('split aRoom bRoom',6,r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`,'ממגבלת חמשת האחוזים מחסירים את המפל ההיגבי של אותו מסלול, באחוזים.');
 add('units checked',6,r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,'כדי לחזור לוולטים מכפילים את האחוז הנתון במתח השלוב ומחלקים במאה.');
 add('table react ten reduce aRcalc aR twoQ bR',7,percent,'טבלת מפל מתח באחוזים, שורת הספקי קטעים ברשת תלת־מופעית. ההיגב באוהם לק״מ, האורכים במטרים, ההספקים בוואט ובוַאר והמתח בוולט.');
 add('thousand unitFix checkA voltsB',7,volts,'טבלת מפל מתח בוולטים, שורת הספקי קטעים ברשת תלת־מופעית. במעבר לאורך בק״מ האלף במכנה של הרכיב ההיגבי מצטמצם. הרכיב הפעיל דורש אורך במטרים.');
 add('width widthA minA bSub minB',7,area,'חתך אחיד תלת־מופעי לפי הספק פעיל. בהמרת האחוז הפעיל לוולטים מציבים מאה כפול המפל הפעיל בוולט חלקי המתח הנקוב. כך מתקבלת הצורה שבפתרון המשותף.');
 add('current ampSub ampK resultI ratioU ratioI transmission',20,current,'מיישמים את נוסחת הזרם התלת־מופעי לעומס הנתון. ההספק הוא של שלושת המופעים יחד והמתח שלוב. היחס בין הזרמים הפוך ליחס המתחים כשההספק ומקדם ההספק נשמרים.');
 add('heat phases res length subLoss heatW heatKW squared squareI quarter newLoss longLines',9,heat,'שיקול הפסדי הספק, רשת תלת־מופעית. כל אחד משלושת המוליכים תורם את ריבוע הזרם כפול התנגדות מוליך אחד. באותה התנגדות יחס ההפסדים הוא ריבוע יחס הזרמים.');
 add('totalRule sumRule pythagoras origSum origTotal altSum altTotal difference choose decision recapRoad',9,total,'טבלת הפסדי הספק של קו, רשת תלת־מופעית לפי הספקי קטעים. ריבוע הגודל הוא סכום ריבועי הרכיב הפעיל והרכיב ההיגבי. סוכמים בנפרד לכל מצב מתגים.');
 add('energy duration savedP saved rate kWh hour',16,r`\Delta W=(\Delta P_1-\Delta P_2)\cdot t`,'הנוסחה לחיסכון באנרגיה מפרק הקבלים חלה גם על שינוי מתח. משתמשים בהפרש ההפסדים בקילוואט ובזמן בשעות כדי לקבל קוט״ש.');
}
