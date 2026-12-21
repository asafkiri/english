export function register(link){
 const r=String.raw,paper='2024-spring-b-5';
 const shift=r`\overline U_N=\frac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac1{Z_A}+\dfrac1{Z_B}+\dfrac1{Z_C}}`;
 const branch=[
  r`I_{l1}=I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}`,
  r`I_{l2}=I_{phB}=\frac{\overline U_{phB}-\overline U_N}{Z_B}`,
  r`I_{l3}=I_{phC}=\frac{\overline U_{phC}-\overline U_N}{Z_C}`
 ];
 const all=r`\begin{gathered}`+branch.join(r`\\`)+r`\end{gathered}`;
 const loads=r`\begin{gathered}
 \overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}\\
 \overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B^\circ}\\
 \overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C^\circ}
 \end{gathered}`.replaceAll('\n','');
 link(paper,'sequence voltage2 close opposite',3,r`\begin{gathered}U_{phA}\angle0^\circ,\qquad U_{phB}\angle-120^\circ\\ U_{phC}\angle120^\circ\end{gathered}`,'האותיות מסמנות את סדר המופעים. המופע הראשון הוא הייחוס. האותיות על מוליכי האפס והארקת השיטה באיור הבחינה מזהות נקודות אחרות.');
 link(paper,'sign phi2',6,r`\overline I=I\angle{\pm\varphi^\circ}=I_a\pm jI_r`,'הסימן תלוי באופי העומס. ההנחה כאן היא פיגור של כל זרם ביחס למתח שלו.');
 link(paper,'lineV divide angle120 phaseV',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'היחס מתקיים במערכת מתחים סימטרית. מחלקים את המתח השלוב בשורש שלוש למציאת מתח המופע במקור.');
 link(paper,'whyRoot pair constant shared',3,r`\begin{aligned}U_{AB}&=U_A-U_B&& (\angle30^\circ)\\U_{BC}&=U_B-U_C&& (\angle-90^\circ)\\U_{CA}&=U_C-U_A&& (\angle150^\circ)\end{aligned}`,'לוקחים את השורה השנייה בין המופע השני לשלישי. החץ מתחיל בקצה הווקטור שמחסרים ומסתיים בקצה הווקטור הראשון בהפרש.');
 link(paper,'complex asterisk mirror conj2 product angleS',6,r`S=U\cdot I^*`,'בהספק של כל ענף כופלים את מתח הענף בצמוד של הזרם שלו. במכפלה הזוויות מתחברות לאחר שהפכנו את סימן זווית הזרם כולה.');
 link(paper,'current2',3,r`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B^\circ}`,'בחילוק מספרים בהצגה קוטבית מחסרים את זווית המכנה מזווית המונה.');
 link(paper,'reactive factor',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'ההספק הפעיל הוא הרכיב הממשי וההספק ההיגבי הוא הרכיב המדומה. מבודדים את הקוסינוס בעזרת גודל ההספק המדומה.');
 link(paper,'sumS insert totalP totalQ',4,r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad{}+U_{phC}\cdot I_{phC}^*\end{aligned}`,'הנוסחה להוספת הספקי שלושת הענפים. כאן משתמשים במתחי הענפים לפני הנתק לפי עמוד 3 ושומרים את הצמוד של כל זרם.');
 link(paper,'comp formulaQ qSub qResult',16,r`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,'זווית 1 מתארת את המצב הנמדד של הלוח כולו וזווית 2 את היעד. אלה אינן זוויות שני המופעים הראשונים.');
 link(paper,'sumI actual subI rect magnitude answerB',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'הכיוון הוא מכוכב הצרכן אל המקור. מחברים את הזרמים במלוא זוויותיהם. שתי צורות ההצגה, מלבנית וקוטבית, מתארות אותו זרם.');
 link(paper,'ohm impedance',3,loads,'מבודדים את העכבה בכל מנה בעזרת המתח והזרם המקוריים. החסרת זווית הזרם מזווית המתח משאירה את זווית הפיגור החיובית.');
 link(paper,'star numerator denominator admittance old understand units ans size keep moved dropU around',4,shift,'המופעים בנוסחאון מקבילים למופעים 1, 2 ו־3 בשאלון. המתח המחושב הוא של כוכב הצרכן ביחס למקור. מחלקים מספרים מרוכבים עם זוויותיהם.');
 link(paper,'node newI multiply cancelZ min expand erase',4,all,'אחרי הנתק הזרמים החדשים מסתכמים לאפס. המונה בכל שורה הוא מתח העומס בין המופע לכוכב הצרכן.');
 for(const [i,ids] of ['one','signs two','three'].entries())link(paper,ids,4,branch[i],'כפל שני האגפים בעכבת הענף מחזיר את המתח על העומס. מחסרים את ההסטה כווקטור ורק בסוף לוקחים גודל.');
}
