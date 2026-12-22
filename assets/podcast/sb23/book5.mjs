export function register(link){
 const id='2023-summer-b-5',r=String.raw;
 const ratio=r`K=\frac{U_1}{U_2}`;
 const star=r`U_{line}=\sqrt3\cdot U_{ph}`;
 const ohm=r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`;
 link(id,'direction k ratio label lower both precision ans divide scaleVolts voltageCost',21,ratio,'צד 1 הוא הליפוף שבין הכוכב לאדמה וצד 2 הוא הליפוף שעליו הנגד. לכן K שווה למאה. בפתרון הכתוב אותו יחס מסומן באות a.');
 link(id,'idealPower inverse currentScale reverse',21,ratio,'יחס המתחים מופיע בנוסחאון. את יחס הזרמים מסיקים משימור ההספק בשנאי אידאלי. הגודל של זרם הנגד גדול פי מאה מגודל זרם הכוכב.');
 link(id,'book relation isolateU primary twoSteps enter size before rise factor',3,star,'במערכת הסימטרית של הגנרטור מחלקים את המתח השלוב בשורש שלוש. בקצר הישיר גודל המתח בין הכוכב לאדמה שווה למתח מופע אחד.');
 link(id,'ohm insert answerA fixed amps scaleOhm ohmD checkI aRecap',3,ohm,'לוקחים את יחסי המתח והעכבה באגף הימני ומיישמים אותם על הנגד. מתח הנגד מתקבל מחלוקת מתח המופע ביחס ההשנאה. בנגד טהור העכבה שווה להתנגדות.');
 link(id,'between difference bc notation subtract answerC cRecap',3,r`\begin{gathered}U_{AB}=U_A-U_B\quad(\angle30^\circ)\\U_{BC}=U_B-U_C\quad(\angle-90^\circ)\\U_{CA}=U_C-U_A\quad(\angle150^\circ)\end{gathered}`,'בוחרים בשורה האמצעית. המופע השלישי מחובר לאדמה ולכן המתח של המופע השני לאדמה הוא ההפרש בין המופע השני לשלישי.');
 link(id,'angles polar',3,r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'בוחרים את המופע הראשון כייחוס, כפי שמוצג בנוסחאון. בבדיקה הכתובה המופע השלישי נבחר כייחוס. סיבוב המערכת כולה שומר על גודל ההפרש.');
 link(id,'bookI givenS target half',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בשוויון הימני עבור תנאי העבודה הנקובים. רק לאחר שמחשבים זרם נקוב מחלקים בשתיים לפי דרישת השאלה.');
 link(id,'resBook root x zeroX replacement evaluate',22,r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`,'סעיף 9, הארקה דרך נגד. מציבים את מתח המופע ואת זרם היעד בצד הכוכב. כאשר מזניחים את עכבת הגנרטור ומניחים שנאי אידאלי, ההיגב הטורי במודל מתאפס.');
 link(id,'reflect square isolate squareEnd substitute testR',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'בשיקוף הנגד אל הכוכב יחס המתחים הוא מאה. כדי לחזור מההתנגדות השקולה לנגד המותקן מחלקים במאה בריבוע.');
}
