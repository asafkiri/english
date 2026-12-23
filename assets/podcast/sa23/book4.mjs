export function register(link){
 const paper='2023-summer-a-4',r=String.raw;
 const book=(phases,page,tex,detail)=>link(paper,phases,page,tex,detail);
 book('ref angles',3,r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'הסימונים A, B ו־C מתאימים למופעים 1, 2 ו־3 במקור. נקודה A המצוירת על המוליך התחתון בשאלון היא מקום הנתק.');
 book('formula isolate uph',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'קשר בין גדלי מתחי המקור במערכת סימטרית. הוא אינו קובע מה המתח על כל אחד מהעומסים בכוכב הצף.');
 book('nominal current impedance invert nFirst r1 second r2 keep nThird',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בשורה ״הזרם בפאזה״ מציבים נתונים נקובים. U הוא המתח על עומס יחיד. מהשוויון האחרון מבודדים את גודל העכבה.');
 book('ab line12 loop split drop',3,r`U_{AB}=U_A-U_B\qquad(\angle30^\circ)`,'בין L1 ל־L2 מחשבים הפרש מרוכב. אחרי נתק L3 מחלקים את המתח בין שני נגדים בטור לפי חוק אוהם.');
 const star=r`\overline U_N=\frac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac1{Z_A}+\dfrac1{Z_B}+\dfrac1{Z_C}}`;
 const lines=r`\begin{gathered}I_{l1}=I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}\\I_{l2}=I_{phB}=\frac{\overline U_{phB}-\overline U_N}{Z_B}\\I_{l3}=I_{phC}=\frac{\overline U_{phC}-\overline U_N}{Z_C}\end{gathered}`;
 const power=r`S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}+U_{phC}\cdot I_{phC}^{*}`;
 book('un fraction top bottom kcl memory m y quotient node answerB before recapB',4,star,'סעיף 1.2, מערכת ללא מוליך אפס. כל מנה והופכי מחושבים כמספרים מרוכבים. כיוון המדידה הוא מייחוס N₁ אל נקודת הצרכנים N₂.');
 book('real v1 i1 i2 i3 recapA',4,lines,'זהו זרם הקו בפועל. בכל אחד מהענפים מחסרים תחילה את מתח הכוכב ממתח המקור ורק אז מחלקים בעכבה.');
 book('sum sumP sumQ recapC',4,power,'לפי מהדורת פברואר 2026 הכוכבית מציינת את צמוד הזרם. בסכימה על פי מתחי המקור ההפרש לעומת שימוש במתחי העומסים מתאפס כי סכום הזרמים אפס.');
 book('conjugate ohm squared mistake p1 p2 p3 relation inPhase done',6,r`S=U\cdot I^{*}`,'מציבים את מתח הענף לפי חוק אוהם. הזרם כפול הצמוד שלו נותן ריבוע גודל. זווית ההספק היא זווית המתח פחות זווית הזרם.');
 book('angle apparent unit recapE',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'מקדם ההספק הוא היחס בין ההספק הפעיל לגודל ההספק המדומה. כשהזווית אפס משתמשים בביטוי עם הקוסינוס כדי להימנע מחלוקה באפס.');
}
