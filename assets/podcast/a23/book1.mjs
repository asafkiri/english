export function register(link){
 const paper='2023-spring-a-1',r=String.raw;
 const book=(phases,page,tex,detail)=>link(paper,phases,page,tex,detail);
 const polar=r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const compensation=r`Q_C=P\cdot\left(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}}\right)`;
 book('polar cos sin data missing phi sub answerA remember finalA recallA',6,polar,'שתי הצורות מתארות אותו הספק מרוכב. במצב 2 נתון ההספק התגובתי. את גודל ההספק המדומה נקבל משבר הסינוס.');
 book('p pCalc pValue',6,polar,'במצב 2 ידועים היתר ומקדם ההספק. כופלים את שניהם ומקבלים את הבסיס המשותף לשני המצבים.');
 book('comp difference remove restore oldQ',16,compensation,'טנגנס הזווית הוא גובה המשולש חלקי הבסיס. מכפלת כל טנגנס בבסיס מחזירה את ההספק התגובתי המתאים.');
 book('previous geom tanInput cos1 lag pf1 recallB',6,polar,'חלוקת הסינוס בקוסינוס נותנת טנגנס. מחלקים את ההספק התגובתי בהספק הפעיל, מוצאים זווית ולוקחים קוסינוס.');
 book('beforeS beforeCalc verify answerC memory complexPolar pair recallC',6,polar,'משתמשים במקדם לפני הקיזוז ללא עיגול. בכתיב מלבני גודל ההספק הוא אורך היתר של שני הניצבים.');
 book('relation prime actual nominal square subPlate rated check tooSmall recallD',16,r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'הגרש מציין את מצב העבודה בפועל. כל מנת המתחים עולה בריבוע. לשחזור ערך הלוחית מחלקים את ההספק בפועל במנה בריבוע.');
 book('lineRel',3,r`U_{\mathrm{line}}=\sqrt3\cdot U_{\mathrm{ph}}`,'400 וולט הוא כבר המתח השלוב, בין שני קווים. נשתמש בו ישירות בנוסחת הזרם.');
 book('fullCurrent denominator convert pre preI post postI',20,current,'ברשת מאוזנת ההספק המדומה הכולל מחולק בשורש שלוש כפול המתח השלוב. ממירים לקילו־וולט־אמפר או לוולט־אמפר בהתאם למתח. כאן מציבים וולט־אמפר ו־400 וולט.');
}
