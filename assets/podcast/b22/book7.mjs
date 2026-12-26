export function register(link){
 const r=String.raw;
 const book=(ids,p,tex,detail)=>link('2022-spring-b-7',ids,p,tex,detail);
 book('power rated book plug enter ratedA scale',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'מציבים את נתוני השנאי בעומס נקוב בשוויון הימני. המתח הוא המתח השלוב בצד המשאבות. מגה פירושו מיליון.');
 book('coil tune tuning',22,r`\begin{gathered}I_L=I_{CK}\\ X_L=\frac{U_{ph}}{I_L}=\omega L_P=2\pi f L_P\end{gathered}`,'בכוונון מלא הסליל מפצה על זרם התקלה הקיבולי. בשאלה זו מתארים את השיטה ואין צורך לבחור השראות.');
 book('one divide emf',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'בחיבור כוכב מחלקים את המתח השלוב בשורש שלוש כדי לקבל מתח מופע.');
 book('ohm z drop times en',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'מיישמים את חוק אוהם שבאגף הימני. ללולאה כולה מבודדים את גודל העכבה. למציאת המתח על הנגד כופלים את הזרם רק בהתנגדות הנגד.');
 book('uk tx',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'בוחרים את מתח צד המשאבות בוולט ואת הספק השנאי בוולט־אמפר. אחוז מתח הקצר מוצב בצורת 8.8 עקב החלוקה במאה.');
 book('xt',12,r`X_{TR}=\sqrt{Z_{TR}^{2}-R_{TR}^{2}}`,'ההתנגדות האוהמית של השנאי זניחה לפי סעיף ב׳. היגב השנאי שווה לכן לגודל עכבתו.');
 book('resistor trap subtract axes pyth full square radical min round down up check sumB',22,r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`,'הארקה דרך נגד. המנה כולה בריבוע. הזרם שבנוסחה הוא זרם הגבול שהגדרנו. ההיגב בטור הוא היגב השנאי. בעיגול בודקים שהזרם לא חורג.');
 book('complex denom tan phi lag delay parallel',3,r`\bar I_{L1}=\bar I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}`,'מיישמים את חוק אוהם המרוכב על לולאת התקלה. עכבתה היא סכום הנגד וההיגב המרוכב. גודל הזרם מתקבל בחילוק הגדלים וזוויתו בחיסור הזוויות.');
 book('second add xy rect angleD sumD',3,r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'זוויות מתחי המופעים ביחס לכוכב. למופע השני מציבים מינוס 120 מעלות. את החיבור למתח הסטת הכוכב מפתחים לפי הגדרת הפרש הפוטנציאלים.');
}
