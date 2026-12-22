export function register(link){
 const id='2023-spring-b-1',r=String.raw;
 const power=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const knap=r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
 const pct=r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`;
 link(id,'original isolate sub convert kva newPower newS',20,power,'משתמשים בשוויון עם ההספק המדומה. כופלים בשורש שלוש ובמתח השלוב כדי לבודד את ההספק.');
 link(id,'startP power oldP newI current',20,power,'הפעם משתמשים באגף המכיל את ההספק הפעיל. מחשבים אותו לפני הפיצוי ומציבים שוב עם מקדם ההספק החדש.');
 link(id,'knapp amp mix whole first second volts xHalf',6,knap,'רשת תלת־מופעית בעומס השראי. מכפילים את שני האיברים גם יחד בזרם הקו ובשורש שלוש.');
 link(id,'resistance area rhoCu rValue',6,r`\rho_{\rm Cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'מציבים את נתון הנחושת בקשר בין התנגדות, אורך ושטח חתך. בשני ענפים זהים ההתנגדות השקולה היא מחצית.');
 link(id,'fraction percent alt',6,r`\begin{gathered}`+knap+r`\\`+pct+r`\end{gathered}`,'תחילה מחשבים את המפל בוולט. מחלקים אותו במתח השלוב ומכפילים במאה.');
 link(id,'xSub xValue halve',13,r`X_l=x_0\cdot l`,'מכפילים את ההיגב ליחידת אורך באורך באותן יחידות. בחלופה שבה זהו היגב של כל ענף מחלקים את התוצאה בשניים.');
 link(id,'alternative',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i\\\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i\end{gathered}`,'בטבלת מפל מתח בוולטים בוחרים רשת תלת־פאזית ושיטת זרמי קטעים. כאן יש קטע שקול אחד באורך 50 מטר.');
}
