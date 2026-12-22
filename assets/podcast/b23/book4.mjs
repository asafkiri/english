export function register(link){
 const id='2023-spring-b-4',r=String.raw;
 const phase=r`U_{\rm line}=\sqrt3\cdot U_{\rm ph}`;
 const ohm=r`\begin{gathered}\overline I_{l1}=\overline I_{phA}=\dfrac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}\\
 \overline I_{l2}=\overline I_{phB}=\dfrac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B^\circ}\\
 \overline I_{l3}=\overline I_{phC}=\dfrac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C^\circ}\end{gathered}`;
 const power=r`\begin{gathered}S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}\\{}+U_{phC}\cdot I_{phC}^{*}\end{gathered}`;
 const neutral=r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`;
 link(id,'relation solveU rounded',3,phase,'סעיף 1.1. המתחים של המקור סימטריים. האפס מחובר ולכן כל עומס מקבל את מתח המופע שלו למרות ההבדל בעכבות.');
 link(id,'ohm divide inductive three leading second rotate lag2 keypad',3,ohm,'האותיות A, B, C מתאימות כאן לעומסים 1, 2, 3 לפי סדר המופעים. בחלוקה קוטבית מחלקים גדלים ומחסרים את זווית העכבה מזווית המתח.');
 link(id,'toPower whyStar',6,r`S=U\cdot I^*`,'הכוכבית משנה את סימן זווית הזרם בלבד. כך מתקבל בהכפלה הפרש הזוויות. החלוקה באלף בהצבה ממירה וולט־אמפר לקילו־וולט־אמפר.');
 link(id,'formula secondPower firstPower thirdPower average addP addQ sum',4,power,'שורת ההספק המלאה עם הצמודים, במהדורת פברואר. בסעיף 1.1 בעמוד 3 מופיע גם הפירוט הזוויתי לכוכב עם אפס. כאן האפס מחובר ולכן אין צורך לחשב הסטה.');
 link(id,'angle cos pf',6,r`S=\dfrac P{\cos\varphi}\angle\varphi^\circ=\dfrac Q{\sin\varphi}\angle\varphi^\circ`,'מהצגת ההספק בקואורדינטות קוטביות קוראים את הזווית. מקדם ההספק הוא הקוסינוס שלה, או בחלוקה ישירה ההספק הפעיל חלקי גודל ההספק המדומה.');
 link(id,'ratio lines wind ratioSub',21,r`K=\dfrac{U_1}{U_2}`,'השורה בעמוד 21 מתייחסת ליחס המתחים הנקובים בדרגה אפס. לקבלת יחס הליפופים משווים בין מתחי סלילים, ובצד הכוכב עוברים למתח מופע לפי עמ׳ 3.');
 link(id,'coils',3,phase,'בכוכב מחלקים את המתח השלוב בשורש שלוש. במשולש כל סליל נמצא בין שני קווים ומקבל את המתח השלוב כולו, לפי איור עמ׳ 5.');
 link(id,'diff bar phaseShift peaks sub abs lineResult',5,r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`,'החצים במשולש קובעים את סדר החיסור. לפי איור השאלה שני הסלילים הנפגשים בקו הראשון מתאימים לענפים 1 ו־2. זרמי הסלילים בצד הגבוה מתקבלים בחלוקה ביחס הליפופים.');
 link(id,'return ninety before',3,neutral,'לפי חץ החזרה בנוסחאון מחברים את הזרמים המרוכבים. בנקודה A זרם המופע הראשון מתאפס. לחישוב הזרם השיורי בטבעת מגדירים כיוון אחיד והאפס מקבל סימן הפוך.');
 link(id,'pathZ loopZ allZ grow less',11,r`I_{K1ph(L-GND)}=\dfrac{U_{ph}}{Z_L+Z_E}`,'השורה האחרונה בעמוד 11. עכבת מוליכי המופע והשנאי מסומנת ZL, ועכבת האדמה מסומנת ZE. בפתרון המשותף המכנה כולו הוא עכבת הלולאה.');
}
