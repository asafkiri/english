export function register(link){
 const id='2023-summer-b-4',r=String.raw;
 const ref=(phases,tex,detail)=>link(id,phases,3,tex,detail);
 ref('book line phase root exact remains fixed phaseTwo answerD recapD',r`U_{line}=\sqrt3\cdot U_{ph}`,'מתחי המקור סימטריים. מחלקים את שני האגפים בשורש שלוש כדי לבודד את גודל המתח בין מופע לאפס.');
 ref('first second third',r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'האותיות A, B ו־C בנוסחאון מתאימות למופעים 1, 2 ו־3 בהתאמה. הנקודה המסומנת A בשאלון היא מקום הנתק.');
 const currents=r`\begin{gathered}\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A}\\\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B}\\\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C}\end{gathered}`;
 ref('ohm parentheses negative subtract keep iOne iTwo iThree',currents,'חיבור כוכב עם מוליך אפס, סעיף 1.1. מחלקים את מתח המופע בעכבה המרוכבת שלו. אפשר להקליד את העכבה כנתינתה בצורה מלבנית.');
 ref('balanced sumI convert xy node neutral polar return finalI recapI',r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'כיוון הייחוס של זרם האפס הוא מנקודת הכוכב של העומס לשנאי. סכום הזרמים הוא וקטורי ולכן מתחשבים בזוויות.');
 const sumPower=r`\begin{aligned}\overline S_\Sigma={}&U_{phA}\angle0^\circ\cdot I^*_{phA}\angle\varphi_A\\&{}+U_{phB}\angle-120^\circ\cdot I^*_{phB}\angle\varphi_B\\&{}+U_{phC}\angle120^\circ\cdot I^*_{phC}\angle\varphi_C\end{aligned}`;
 ref('powerBook valid zOne zTwo zThree total add both compare remove firstOff thirdOff secondOff left right',sumPower,'בכל איבר מצמידים את פאזור הזרם כולו. כופלים במתח של אותו מופע ומחברים את ההספקים המרוכבים. ניתוק ענף מאפס את האיבר שלו בלבד.');
 link(id,'pageFour',4,r`\overline S_\Sigma=\overline U_{phA}\cdot I_{phA}^*+\overline U_{phB}\cdot I_{phB}^*+\overline U_{phC}\cdot I_{phC}^*`,'זהו הסימון של מכפלות המתח בצמוד הזרם. בשאלה האפס מחובר ולכן המתח לכל איבר נלקח מעמוד 3.');
 link(id,'conjugate mirror fixedU example impedance',6,r`S=U\cdot I^*`,'הכוכבית הופכת את סימן הזווית של הזרם בלבד. בהצבה של חוק אוהם מקבלים במונה מתח כפול הצמוד שלו ובמכנה את צמוד העכבה.');
 link(id,'angle cos weight vector ratio smallPF ideal finalPF recapPF',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`,'מהשוויון הראשון מקבלים מקדם הספק השווה להספק הפעיל חלקי גודל ההספק המרוכב. מחשבים את הזווית של הסכום ורק אז את הקוסינוס.');
}
