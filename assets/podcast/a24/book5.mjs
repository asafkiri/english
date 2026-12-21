export function register(link){
 const r=String.raw;
 const add=(keys,page,tex,note)=>link('2024-spring-a-5',keys,page,tex,note);
 const current=r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`;
 const first=r`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}`;
 const second=r`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle(-120^\circ)}{Z_B\angle\varphi_B^\circ}`;
 const third=r`\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C^\circ}`;
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const cap=r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`;
 add('star relation isolate subU valueU',3,r`U_{\rm line}=\sqrt3\cdot U_{ph}`,'בחיבור כוכב עם אפס ומקור סימטרי מחלקים את המתח השלוב בשורש שלוש. העומסים עצמם אינם חייבים להיות שווים.');
 add('angles sumV',3,r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle(-120^\circ)\\U_{phC}\angle120^\circ\end{gathered}`,'מתחי המופע לפי הסדר בנוסחאון. הזוויות מתייחסות למתח הראשון. בכל חיבור מתח יש לשמור גם על הזווית.');
 add('phaseI given angle',3,current,'בשורה האחרונה של עמ׳ 3 האות U בביטוי הראשון מייצגת את המתח על המופע. האות c בפתרון מסמנת את מקדם ההספק. הפונקציה ההפוכה לקוסינוס מחזירה את זווית העומס.');
 for(const [keys,i,eq] of [['lag phasor i1 result1',1,first],['i2 result2',2,second],['i3 result3 z3 y3',3,third]]){
  add(keys,3,r`\begin{gathered}`+eq+r`\\`+current+r`\end{gathered}`,'זרם הקו שווה לזרם מופע '+i+'. בחלוקת מספרים מרוכבים מחלקים גדלים ומחסירים זוויות. אפשר לבודד את העכבה מהמנה של המתח והזרם ולמצוא את המוליכות באמצעות אחד חלקי העכבה.');
 }
 add('tip1 tip2 tip3 imag rectResult nResult backLead',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'כיוון זרם האפס באיור הנוסחאון הוא מנקודת הכוכב של העומסים אל המקור. לכיוון ההפוך כופלים את הסכום במינוס אחת.');
 add('rect',6,r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`,'המרה מייצוג קוטבי למלבני. כאשר מציבים זווית חתומה בקוסינוס ובסינוס, סימני הרכיבים מתקבלים ישירות.');
 add('sumS conjugate',4,r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*\\&+U_{phB}\cdot I_{phB}^*\\&+U_{phC}\cdot I_{phC}^*\end{aligned}`,'בשורת ההספק בעמ׳ 4 במהדורת פברואר מופיע צמוד לכל זרם. כאן הכוכב עם אפס לפי עמ׳ 3. משתמשים בזהות ההספק הכללית בלבד, בלי חישוב הסטת נקודת כוכב.');
 add('shortcut threeS subS reactive sTotal',6,power,'לכל עומס מציבים את יחס ההספק הפעיל למקדם ההספק ואת זווית העומס. אין להוסיף את ההיסט בין מתחי המופעים. הוא מתבטל בכפל בצמוד הזרם.');
 add('magnitude pfSub pf pfAfter resultAfter simple starResult',6,power,'מבודדים את מקדם ההספק כיחס בין ההספק הפעיל לגודל ההספק המדומה. הגודל מתקבל משורש סכום הריבועים של שני הרכיבים.');
 add('tan develop qcKeys qc',16,r`Q_C=P\cdot(\tan\varphi_{\rm old}-\tan\varphi_{\rm new})`,'הזווית הראשונה היא הקיימת והשנייה הרצויה. המכפלה של ההספק הפעיל בטנגנס הזווית הקיימת היא ההספק ההיגבי שלפני הפיצוי.');
 add('whole store cap yc ycValue halfQ tied twoThirds',16,cap,'מתח המופע בנוסחת הסוללה הוא המתח על קבל יחיד. במשולש זהו המתח השלוב. בחלוקה בשלוש ובריבוע המתח מקבלים את גודל המוליכות של קבל אחד. אחרי שינוי החיבור מחשבים לפי הענפים שנותרו.');
 add('ratio afterZ',3,r`\begin{gathered}\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C^\circ}\\S_{ph}=U_{ph}\cdot I_{ph}^*\end{gathered}`,'מיישמים את חוק אוהם ואת איבר ההספק של הענף השלישי. בעכבה קבועה הצבה של הזרם בהספק נותנת את ריבוע גודל המתח חלקי צמוד העכבה. אחרי הנתק מציבים את מתח הצומת החדש.');
 add('cVolt1 cVolt2',3,r`\begin{gathered}U_{AB}=U_A-U_B\\U_{BC}=U_B-U_C\\U_{CA}=U_C-U_A\end{gathered}`,'מתח בין הדקים מתקבל מהפרש המתחים המרוכבים. אחרי הנתק מחליפים את מתח המופע השלישי במתח X ומחשבים את גודל ההפרש.');
 add('rated changed capTotal',16,r`Q'_C=Q_C\left(\frac{U'}{U_n}\right)^2`,'מפעילים את הנוסחה לכל קבל בנפרד ומסכמים. הספקו ההתחלתי של כל קבל הוא שליש מהספק הסוללה.');
 add('transform',5,r`\begin{aligned}R_{12}&=\frac{R_1\cdot R_2}{R_1+R_2+R_3}\\R_{13}&=\frac{R_1\cdot R_3}{R_1+R_2+R_3}\\R_{23}&=\frac{R_2\cdot R_3}{R_1+R_2+R_3}\end{aligned}`,'המרת משולש לכוכב מוצגת בעמ׳ 5 עם נגדים. בזרם חילופין מחליפים אותם בעכבות. בשלוש עכבות משולש שוות, כל עכבת כוכב היא שליש מהמקורית. מרכז הכוכב צף.');
 add('capStar',16,r`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}`,'ההספק הכולל והתדר קבועים. בכוכב גודל המתח על הקבל הוא המתח השלוב חלקי שורש שלוש, לכן דרוש פי שלושה קיבול לכל קבל.');
}
