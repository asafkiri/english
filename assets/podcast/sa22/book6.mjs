export function register(link){
 const r=String.raw;
 const book=(ids,p,tex,detail)=>link('2022-summer-a-6',ids,p,tex,detail);
 const power=r`\overline S=\frac P{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`;
 book('polar realPart imagPart equal timesSin tangent qLaw arc gAangle gAq gBp gBq gDp gDq',6,power,'בשורת ההספקים משווים את הגדלים ומכפילים בסינוס הזווית. היחס סינוס חלקי קוסינוס הוא הטנגנס. כאשר הזווית אפס משתמשים ישירות בצלע הפעילה.');
 book('pyth sVal divide pfVal shrink fixedShape verify outcome',6,power,'גודל ההספק המדומה הוא אורך היתר במשולש. מבודדים את הקוסינוס מהביטוי הראשון בחלוקת ההספק הפעיל בגודל ההספק המדומה.');
 book('formula qCap powerIn resultQ spread supplyLocal need',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'בשורת הספק הקבל בתחילת הפרק, זווית 1 היא הקיימת בשיא וזווית 2 מתאימה למקדם ההספק הרצוי. משתמשים בהספק הפעיל של השיא.');
 book('iLaw q20 ten',16,r`I_C=\frac Q{\sqrt3\cdot U}`,'מציבים את ההספק התגובתי של כל הדרגה בוואר ומתח שלוב בוולט. התוצאה היא זרם הקו באמפר.');
 const cap=r`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}`;
 book('cLaw c20 cd required',16,cap,'המכנה כולל שלוש צלעות. בנוסחה זו משתמשים במתח על קבל אחד, 400 וולט במשולש או 400 חלקי שורש שלוש בכוכב.');
 book('allBranches',16,r`\begin{gathered}I_C=\frac Q{\sqrt3\cdot U}\\`+cap+r`\end{gathered}`,'מחשבים לכל גודל דרגה את זרם הקו ואת הקיבול של אחת משלוש צלעות המשולש. כפל במיליון ממיר פאראד למיקרופאראד.');
 book('rLaw rEq ratio log reverse limit20 picked times',16,r`R=-\frac t{C\cdot\ln\!\left(\frac{U_C}{U_0}\right)}`,'נגד במקביל לקבל יחיד. מציבים זמן בשניות, קיבול בפאראד ומתחי סיום והתחלה בוולט. לבדיקת הזמן בפועל מבודדים את הזמן ומציבים את הנגד הנבחר.');
 book('uStart',16,r`U_0=\sqrt2\cdot U_{ph}`,'הערך המחמיר בתחילת הפריקה הוא מתח השיא בין הדקי הקבל. במשולש המתח האפקטיבי על הצלע הוא 400 וולט.');
 book('delta star squared pick',16,r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,'בנוסחה להספק הסוללה המתח הוא על צלע אחת. המהדורה מציינת 230 וולט בכוכב בקירוב ו־400 וולט במשולש. לחישוב מדויק בכוכב מחלקים את המתח השלוב בשורש שלוש.');
}
