// Equations are keyed by the recording cue, independent of playback speed.
export function registerSummerA24Reform(link,current){
const r=String.raw;
{
 const paper='2024-summer-a-reform-1';
 link(paper,'between',3,r`\begin{aligned}U_{AB}&=U_A-U_B&&(\angle30^\circ)\\U_{BC}&=U_B-U_C&&(\angle-90^\circ)\\U_{CA}&=U_C-U_A&&(\angle150^\circ)\end{aligned}`,'המתח השלוב הוא הפרש מרוכב בין שני מתחי מופע. הזוויות המוצגות מתאימות לסדר המופעים בעמ׳ 3.');
 link(paper,'lineV root divide keyRoot uValue originalV',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'המקור סימטרי. כל עוד האפס המקומי במתח אפס השנאי, מתח המופע הוא גם המתח על כל צרכן.');
 link(paper,'firstV secondV thirdV angle',3,r`\begin{gathered}U_{phA}\angle0^\circ,\quad U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'באיור מופעים 1, 2 ו־3 מתאימים לפי הסדר למופעים שבנוסחאון. האות A על מוליך הרשת מציינת נקודת נתק.');
 link(paper,'unequal ohm',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'שרשרת הקשרים בין גדלים במופע אחד. העכבות נתונות ולכן נשתמש בקשר האחרון עם הזוויות לכל ענף.');
 const currents=[
  r`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}`,
  r`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B^\circ}`,
  r`\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C^\circ}`
 ];
 link(paper,'otherI',3,r`\begin{gathered}`+currents.join(r`\\`)+r`\end{gathered}`,'לפני הנתק מחלקים כל מתח מופע בעכבה שלו בלי לשנות את סימן ההיגב.');
 for(const [i,ids] of ['firstI','minus secondI','thirdI reviewI'].entries())
  link(paper,ids,3,currents[i],'העכבה נתונה בהצגה מלבנית, שכוללת את הגודל ואת הזווית. אפשר להציב אותה ישירות במכנה.');
 link(paper,'sum iSum save',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'מחברים זרמים מרוכבים. בחרנו את כיוון החזרה מהבית לשנאי ככיוון החיובי.');
 link(paper,'goal products kilo input polarS',3,r`\begin{aligned}\overline S_\Sigma&=U_{phA}\angle0^\circ\cdot I_{phA}^*\angle\varphi_A\\&{}+U_{phB}\angle-120^\circ\cdot I_{phB}^*\angle\varphi_B\\&{}+U_{phC}\angle120^\circ\cdot I_{phC}^*\angle\varphi_C\end{aligned}`,'בכל מכפלה מצמידים את פאזור הזרם כולו. הסכום מתקבל בוולט־אמפר לפני המרה לקילו־וולט־אמפר.');
 link(paper,'stars',4,r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad{}+U_{phC}\cdot I_{phC}^*\end{aligned}`,'גם בשורת ההספק בעמ׳ 4 מופיעים שלושה זרמים צמודים. את זרמי העבודה שלפני הנתק חישבנו לפי עמ׳ 3.');
 link(paper,'conjugate subOhm zConj square sign simplify decrease reviewPower',6,r`S=U\cdot I^*`,'מחשבים את ההספק המרוכב בכל ענף מהמתח שלו ומצמוד הזרם שלו. בחוק אוהם עצמו משתמשים בעכבה המקורית.');
 link(paper,'methods ratio pf cos answerB',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'מהגודל בהצגה הראשונה מבודדים את הקוסינוס. אפשר גם לחשב קוסינוס ישירות מזווית ההספק המרוכב הכולל.');
 link(paper,'starLaw numerator saved denominator evaluate vZero reviewStar',4,r`\overline U_N=\frac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac1{\overline Z_A}+\dfrac1{\overline Z_B}+\dfrac1{\overline Z_C}}`,'הגדלים בשברים מרוכבים. הנוסחה מתאימה להזנחת זרם האדמה. בהרחבה לפי חוק הזרמים מוסיפים במכנה את מוליכות החזרה.');
 const after=[
  r`I_{l1}=I_{phA}=\frac{\overline U_{phA}-\overline U_N}{\overline Z_A}`,
  r`I_{l2}=I_{phB}=\frac{\overline U_{phB}-\overline U_N}{\overline Z_B}`,
  r`I_{l3}=I_{phC}=\frac{\overline U_{phC}-\overline U_N}{\overline Z_C}`
 ];
 link(paper,'difference subtract values magnitude toPolar floatValue firstModel',4,after[2],'המונה בנוסחת הזרם השלישי הוא המתח המבוקש בין הדקי העומס. עוצרים אחרי החיסור, לפני החלוקה בעכבה.');
 link(paper,'directions',4,r`\begin{gathered}`+after.join(r`\\`)+r`\end{gathered}`,'משתמשים בהפרש המתחים בכל ענף. לחישוב במסלול אדמה סופי מוסיפים למשוואת הצומת את זרם האדמה.');
}
{
 const q='2024-summer-a-reform-2';
 link(q,'supply toGround phaseLaw isolatePhase subPhase phaseResult reuse summary phaseAsk',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת סימטרית מחלקים את המתח השלוב בשורש שלוש כדי למצוא את מתח המופע. בהנחת אפס מוארק זהו גם המתח כלפי האדמה.');
 link(q,'complex angle size',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'בנוסחה מופיע ההספק המרוכב. ההספק המדומה המבוקש הוא גודלו. לצורך החישוב נשתמש בנתוני הזרם והמתח.');
 link(q,'current left right isolate fullS noCos calcS precise resultS subCable cableS difference lineAsk lineReply',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'כופלים את שני האגפים במכנה של השבר הימני כדי לבודד את ההספק המדומה המרבי. המתח שלוב והזרם הוא זרם הקו לפני הפיצול.');
 link(q,'lawFault numerator denominator z allLoop rewrite subI calcI faultResult scaled low minimum maximum phaseReply',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'בשורת קצר חד־מופעי לאדמה מחלקים את מתח המופע בעכבת הלולאה כולה. המדידה כוללת את שני הכבלים.');
 link(q,'sensitivity',11,r`I_{Kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`,'זוהי השורה המודפסת לקצר מופע־אפס. בבדיקת העזר הבאה מפחיתים את המתח באותו יחס בנוסחת הקצר לאדמה ומשאירים את עכבת הלולאה הנתונה.');
}
{
 const paper='2024-summer-a-reform-3';
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const total=r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad{}+U_{phC}\cdot I_{phC}^*\end{aligned}`;
 const lineVoltage=r`U_{line}=\sqrt3\cdot U_{ph}`;
 link(paper,'lineU root',3,lineVoltage,'מתח הקו הוא גודל המתח השלוב במערכת הסימטרית. מתח המופע הוא מתח המופע השקול ביחס לנקודת הכוכב.');
 link(paper,'zero',3,r`\begin{gathered}U_{phA}\angle0^\circ,\qquad U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'מתח המופע הראשון בצד הנמוך הוא הייחוס לזוויות הזרמים בנקודות A ו־B.');
 link(paper,'ohm lineC subC recallOut',3,lineVoltage,'מחוק אוהם למופע מחסרים את מכפלת העכבה בזרם המיוחס לצד הגבוה. שורש שלוש ממיר את גודל מתח המופע לגודל המתח השלוב.');
 link(paper,'plus recallIn',3,lineVoltage,'ללא ייצור מתחילים במתח הדרוש לעומס ומוסיפים את מפל השנאי למופע. המתח השלוב הוא גודל מתח המופע כפול שורש שלוש.');
 link(paper,'sumS reduce balanced solveI repeat typeA ruleB divideB altI',4,total,'כל זרם מופיע בצמוד מרוכב. במערכת מאוזנת שלוש המכפלות שוות. מציבים בכל אחת מתח קו חלקי שורש שלוש לפי עמוד 3 ובוחרים את מתח המופע הראשון כייחוס.');
 link(paper,'high ih nightEq',4,total,'מעבירים את המתח והזרם לאותו צד בשנאי. בהנחת איזון וייחוס למתח המופע המועבר מחלקים את ההספק הצמוד בשורש שלוש כפול המתח השלוב באותו צד.');
 link(paper,'parts fullPower qRule arc angleLoad rect pLoad qLoad real pfPV degreesPV degreesL activePV reactivePV',6,power,'גודל ההספק המדומה כפול קוסינוס הזווית נותן את הרכיב הפעיל. כפל בסינוס נותן את הרכיב העיוור. סימן הזווית תלוי בכיוון הרכיב העיוור.');
 link(paper,'balance separate vectors directions diffP diffQ takeAway alternate',6,power,'במאזן ההספק במתקן מחסרים את ההספק המרוכב של הצרכן מזה של הממיר. לקביעת כיוון הייצוא משתמשים ברכיב הפעיל ובודקים בנפרד את סימן ההספק העיוור.');
 link(paper,'star reflect reverse angles minusAngle lag once answerA conjugate angleB',6,r`S=U\cdot I^*`,'זו המכפלה למופע אחד. הפעולה על הזרם הופכת את זוויתו. בתלת־מופעי מסכמים את שלוש המכפלות לפי עמוד 4.');
 link(paper,'neglect reactance zAbs',12,r`\begin{gathered}Z_{\rm TR}=R_{\rm TR}+jX_{\rm TR}\\X_{\rm TR}=\sqrt{Z_{\rm TR}^2-R_{\rm TR}^2}\end{gathered}`,'בתוך השורש מציבים את גודל העכבה. בלי נתונים על הרכיב הפעיל עמוד 12 מנחה להניח עכבה היגבית.');
 link(paper,'zSub zResult altU nightSub five',12,r`Z_{\rm TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מחשבים את גודל העכבה בצד הגבוה לפי מתח הדרגה בוולט וההספק הנקוב בוולט־אמפר. מניחים שהרכיב הפעיל זניח ומכפילים ביחידה המדומה כדי לקבל עכבה מרוכבת.');
 link(paper,'magnitude subA sizeA answerB',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בקשר בין גודל ההספק המדומה לזרם קו במצב העבודה הנתון. את הזווית קובעים בנפרד לפי הצמוד בעמודים 4 ו־6.');
 link(paper,'tapRatio tapData K base',21,r`K=\frac{U_1}{U_2}`,'דרגה 3 בטבלת הבחינה היא הדרגה הנומינלית. מחלקים שני מתחים באותן יחידות.');
 link(paper,'longitudinal minus',21,r`\begin{aligned}\Delta U_{\rm TR}&=\frac{P\cdot R_{\rm TR}+Q\cdot X_{\rm TR}}{U_B}\\&=\sqrt3\cdot I\cdot(R_{\rm TR}\cos\varphi+X_{\rm TR}\sin\varphi)\end{aligned}`,'זו נוסחת המפל האורכי. באומדן שלנו מעבירים הכול לצד הגבוה ומשתמשים במתח הבסיס השלוב שם. האות B בנוסחאון היא סימון כללי ולא נקודת המדידה בבחינה.');
 link(paper,'select',21,r`K_x=\frac{U_1\cdot\left(1\pm\frac{n\cdot a\%}{100}\right)}{U_2}=\frac{U_A}{U_B+\Delta U_{\rm TR}}`,'באגף הראשון המונה הוא מתח הדרגה מהטבלה. בדרגה 3 אין תוספת ליפופים. לבחירת הדרגה השווינו את הגדלים לאחר חישוב המפל המרוכב.');
 link(paper,'winding',24,r`\begin{gathered}R_T=\Delta P_{\rm cu}\frac{U_n^2}{S_n^2}=\frac{U_{a\%}\times U_n^2}{100\times S_n}\\X_T=\frac{U_{r\%}\times U_n^2}{100\times S_n}\\ Z=R_T+jX_T\end{gathered}`,'כאן חסרים נתונים על הפסדי הנחושת ועל רכיבי מתח הקצר בנפרד. בעמוד 12 יש נוסחה למתח הקצר הכולל הנתון בשאלה.');
}
{
 const q='2024-summer-a-reform-4';
 const bifurcation=r`\bar I_{U1}=\frac{\begin{aligned}&\bar I_A(\ell_{AB}+\ell_{BC}+\ell_{CU2})\\&{}+\bar I_B(\ell_{BC}+\ell_{CU2})+\bar I_C\ell_{CU2}\end{aligned}}{\ell_{U1A}+\ell_{AB}+\ell_{BC}+\ell_{CU2}}\pm I_0`;
 const drop=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^n P_i\ell_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^n Q_i\ell_i\end{gathered}`;
 const losses=r`\Delta P=\frac{\rho}{A\cdot U_n^2}\cdot\sum_{i=1}^n S_i^2\cdot\ell_i`;
 link(q,'complex rect tanB enterB valueB partsC valueC enterD valueD inductive',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הערך לפני סימן הזווית הוא הגודל. מחלוקה של הרכיב העיוור ברכיב הפעיל מתקבל טנגנס הזווית.');
 link(q,'conjugate',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}\\{}+U_{phC}\cdot I_{phC}^{*}\end{gathered}`,'בכל מופע משתמשים בזרם הצמוד. במערכת מאוזנת שלושת איברי ההספק שווים.');
 link(q,'magnitude enterC sizeC current',20,current,'משתמשים בקשר התלת־מופעי שבנוסחת זרם השיא של העומס. לוקחים את גודל ההספק ואת המתח השלוב של הקטע.');
 link(q,'open',8,r`U_1=U_2\ \Rightarrow\ I_0=0\,\mathrm A`,'פרסנו את הטבעת סביב מקור יחיד.');
 link(q,'impedances',8,r`\bar I_{U1}=\frac{\begin{aligned}&\bar I_A(Z_{AB}+Z_{BC}+Z_{CU2})\\&{}+\bar I_B(Z_{BC}+Z_{CU2})+\bar I_C Z_{CU2}\end{aligned}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`,'הקצה השמאלי והקצה הימני הם אותו מקור A. שלושת העומסים באיור שבנוסחאון מוזזים אות אחת ביחס לבחינה.');
 link(q,'extra zero',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\,(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\=\frac{U_{high}-U_{low}}{\sqrt3\,Z_\Sigma}\end{gathered}`,'בוחרים את הביטוי לרשת תלת־מופעית. המתח בשני הקצוות זהה.');
 link(q,'uniform weight power distB distC distD divide abValue',8,bifurcation,'חתך וחומר אחידים, ומתח משותף בקירוב. משקלי האורך של שלושת הזרמים חלים גם על ההספקים המרוכבים.');
 link(q,'balance',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'במתח משותף וללא הפסדים אותו מאזן מתקיים בהספקים המרוכבים.');
 link(q,'material decision',6,r`\rho_{Al}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m},\quad\rho_{Cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'משווים את ערכי הייחוס לנוסח השאלה. מציבים את ההתנגדות הסגולית שניתנה במפורש.');
 link(q,'parts route xVal first checkAB other same subC uc state percent',7,drop,'טבלת מפל במתחים, רשת תלת־מופעית לפי הספקי קטעים. מציבים את אורכי הקטעים במטרים ואת ההספקים בוואט ובוואר.');
 link(q,'allowed',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'כדי לקבל וולטים כופלים במתח ומחלקים במאה.');
 link(q,'xPercent xSub',7,r`\Delta U_{r\%}=\frac{X_0}{10\cdot U_n^2}\cdot\sum_{i=1}^n Q_i\ell_i`,'שורה אחרונה בטבלת מפלי המתח באחוזים. משתמשים בשני הקטעים שבין המקור לנקודה C דרך B.');
 link(q,'remaining',6,r`\Delta U_{a\%}=\Delta U_{\%}-\Delta U_{r\%}`,'מחסרים מאחוז המפל המותר את אחוז המפל ההיגבי.');
 link(q,'area areaSub min standard',7,r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{i=1}^nP_i\cdot\ell_i`,'רשת תלת־מופעית, חתך אחיד בשיטת הספקי קטעים. כשממירים את אחוז המפל לוולטים, גורם מתח אחד נשאר במכנה.');
 link(q,'loss cancel sum sumSub lossVal warming',9,losses,'שורת ההספקים ברשת תלת־מופעית, עמודת ואט. מציבים את גודל ההספק המדומה של כל קטע בריבוע ואת אורכו במטרים.');
 link(q,'three square',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot\ell}{A}`,'המקדם שלוש נובע משלושת המופעים. מציבים את הזרם האפקטיבי של הקטע.');
}
{
 const id='2024-summer-a-reform-5';
 const triangle=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const apparent=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const losses=r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`;
 const optimum=r`\beta_{\eta\max}=\sqrt{\frac{\Delta P_{fe}}{\Delta P_{cun}}}`;
 const cap=r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
 link(id,'voltages',21,r`K=\frac{U_1}{U_2}`,'זהו יחס המתחים בדרגה אפס. לחישובי העומס נשתמש במתח השלוב של הצד המשני.');
 link(id,'angles lag negative',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'לעומס השראי בוחרים בסימן מינוס בזווית הזרם ביחס למתח שלו.');
 link(id,'star meaning reflect flip',6,r`S=U\cdot I^*`,'במופע אחד כופלים מתח בצמוד הזרם. כשמתח המופע הוא הייחוס ורכיב הזרם העיוור שלילי, מתקבל הספק עיוור חיובי.');
 link(id,'threePhases balanced group',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`,'בתוך כל לוח מסכמים שלושה מופעים. במערכת מאוזנת שלוש המכפלות שוות. לאחר מכן מסכמים את הספקי הלוחות.');
 link(id,'line derive',3,r`U_{\rm line}=\sqrt3\cdot U_{ph}`,'במערכת מאוזנת מתח המופע הוא המתח השלוב חלקי שורש שלוש. משתמשים בזרם הקו ובמתח המופע של הייצוג השקול בכוכב.');
 link(id,'apparent sKeys polar second third noRound',20,apparent,'מבודדים את גודל ההספק מהשבר הימני. אותו קשר חל בכל נקודת עומס מאוזנת במתח הנקוב. את הזווית מוסיפים לפי מקדם ההספק.');
 link(id,'components general split active pKeys pOne qKeys qOne pair save length magnitude sumValue recall',6,triangle,'בצורה מלבנית הרכיב הממשי הוא ההספק הפעיל והמדומה הוא ההספק העיוור. עוברים בין רכיבים לגודל בעזרת משולש ישר זווית.');
 link(id,'tan reduce pfOld pythAfter testPF oldS newS newLoading',6,triangle,'היחס בין ההספק העיוור לפעיל נותן את טנגנס הזווית. אחרי הקיזוז משתמשים בהספק העיוור שנותר לשנאי לספק.');
 link(id,'heat fixed idle copper squareLoss bothLosses overlap realLoss resultB saveLoss costSaving',24,losses,'האיבר הראשון מתאר את הפסדי הברזל. באיבר השני מציבים 8 קילוואט להפסדי הנחושת בזרם נקוב וכופלים בריבוע ההעמסה.');
 link(id,'optimum equality divide subOpt optimumKeys bestValue bestPercent capacityPeak optimumAgain',21,optimum,'לשנאי יחיד בוחרים בנוסחה של הפסדי הספק. העמסה בשיא הנצילות מתקבלת כשהפסדי הנחושת בפועל שווים להפסדי הברזל.');
 link(id,'law ordering targetAngle existing remember sensitive roundError sub ratioKeys targetKeys closeKeys answerC round bankCheck qLeft compensate remove',16,cap,'טנגנס הזווית הקיימת הוא היחס בין ההספק העיוור לפעיל לפני הקיזוז. לזווית הרצויה לוקחים קוסינוס הפוך של 0.94.');
 link(id,'ic icSub icKeys fraction icResult',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'במונה גודל הספק הסוללה בקילו־ואר. במכנה כופלים את המתח השלוב בקילו־וולט בשורש שלוש. התוצאה באמפר.');
}
{
 const q='2024-summer-a-reform-6';
 const drop=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^n P_i\ell_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^n Q_i\ell_i\end{gathered}`;
 const minimum=r`\begin{gathered}K_P=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{i=1}^n\sqrt{P_i}\cdot\ell_i\\A_i=K_P\cdot\sqrt{P_i}\end{gathered}`;
 const losses=r`\Delta P=3\cdot\rho\cdot\sum_{i=1}^n\frac{I_i^2\cdot\ell_i}{A_i}`;
 link(q,'complex B angle negative enterC C',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הזווית מתארת את ההספק. במשולש של צרכן קיבולי ההיטל על הציר העיוור פונה מטה.');
 link(q,'byI whyKV D E return absolute current only',20,current,'הקשר התלת־מופעי בין גודל ההספק המדומה לגודל הזרם תקף גם לנקודת העבודה כאן. מציבים מתח שלוב.');
 link(q,'percent',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'כדי לעבור מאחוזים לוולטים כופלים במתח ומחלקים במאה.');
 link(q,'components reactive xValue',7,r`\begin{gathered}\Delta U_\%=\Delta U_{a\%}+\Delta U_{r\%}\\\Delta U_{r\%}=\frac{X_0}{10\cdot U_n^2}\cdot\sum_{i=1}^n Q_i\ell_i\end{gathered}`,'שורה תחתונה בטבלת מפלי המתח באחוזים. האורך במטרים, המתח בוולטים וההספק העיוור בוואר.');
 link(q,'xUnits xSub verify path ac voltage result',7,drop,'טבלת מפל בוולטים, רשת תלת־מופעית לפי הספקי קטעים. כשחתכי הקטעים שונים מחשבים כל קטע עם החתך שלו ומחברים.');
 link(q,'remaining',6,r`\Delta U_{a\%}=\Delta U_{\%}-\Delta U_{r\%}`,'המפל הפעיל המותר הוא מה שנותר אחרי הפחתת המפל ההיגבי.');
 link(q,'factor fraction area sum root sub input calculated roundList',10,minimum,'סעיף 2.3, שורת הספקי קטעים ברשת תלת־מופעית. בנוסחה המקורית מציבים את המפל הפעיל באחוזים ואת ההספקים בוואט.');
 link(q,'joule',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot\ell}{A}`,'מחשבים את החימום בשלושה מופעים של קטע אחד.');
 link(q,'trade heatFormula oneLoss separate lossSub lossValue',10,losses,'ברשת תלת־מופעית עם חתכים שונים שומרים על שטח החתך בתוך הסכום. מציבים התנגדות סגולית 1 חלקי 58.');
 link(q,'tangent formula enter diff qc exact',16,r`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,'אינדקס 1 מסמן את הזווית הקיימת ואינדקס 2 את הזווית הרצויה. הפיצוי בנקודה E מקומי.');
 link(q,'bank triangle capacitance symbol farad micro',16,r`\begin{gathered}Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C\\C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}\end{gathered}`,'בחיבור משולש מתח כל צלע הוא המתח השלוב. מציבים את הספק הסוללה בוואר ומקבלים את קיבול כל צלע בפאראד.');
 link(q,'peak',16,r`U_0=\sqrt2\cdot U_{ph}`,'מתח השיא על קבל יחיד במצב שנבחר, בהנחת מתח סינוסואידלי.');
 link(q,'resistor ratio inverse resSub answer commercial backSub safe more slow',16,r`\begin{gathered}R=-\frac{t}{C\cdot\ln\left(\frac{U_C}{U_0}\right)}\\U_0=\sqrt2\cdot U_{ph}\end{gathered}`,'מתח הסיום מסומן בנוסחאון באות C ובפתרון באות f. משתמשים בקיבול של צלע אחת ובזמן בשניות.');
}
{
 const q='2024-summer-a-reform-7';
 const grid=r`X_s=\frac{U_n^2}{S_k}`;
 const tx=r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`;
 const max=r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_K}`;
 const dc=r` i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac t\tau}`;
 link(q,'supply voltage unit ohm pure',12,grid,'בשורת ההזנה משתמשים במתח הנקוב בצד המשני ובהספק הקצר. מניחים עכבת רשת השראית.');
 link(q,'transformer parts percent values upper sumZ',12,tx,'רכיבי מתח הקצר נתונים בנפרד. מציבים כל אחוז עם מכנה 100 פעם אחת ומוסיפים בטור את היגב ההזנה.');
 link(q,'aMax factor denom currentA gridB gridAnswer c original',11,max,'זרם מרבי מהרשת עד נקודת הקצר. בסעיף ג׳ מוסיפים בנפרד את תרומת המנוע לפי עמוד 13.');
 link(q,'rated multiply',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'מיישמים את קשר ההספק והזרם התלת־מופעי עבור העבודה הנקובה. ההספק המכני מחולק בנצילות כדי לקבל את ההספק הפעיל החשמלי.');
 link(q,'startMotor motorB mistaken vector sumKeys sumB eq finish',13,r`I_{K\Sigma}=I_K+I_{st}`,'שורת תרומת המנוע בקצר בהדקים. בחישוב המחזורי מחברים כווקטורים ומניחים תרומה השראית בגודל זרם ההתנעה. לחישוב שיא יש שורה נפרדת.');
 link(q,'lineToA lineK impB',13,r`\begin{gathered}Z_\ell=R_\ell+jX_\ell\\R_\ell=r_0\cdot\ell\\X_\ell=x_0\cdot\ell\end{gathered}`,'נתוני הקו באוהם לקילומטר. מציבים בקילומטרים ומוסיפים רק לענף שעובר בקו בדרך לתקלה.');
 link(q,'wave',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac t\tau}\end{aligned}`,'הביטוי המלא לזרם הקצר הרגעי. נדרש רק האיבר השני, הרכיב הישר הזמני.');
 link(q,'dc sin exp subAngle plug135 negative plug15 positive',11,dc,'בסעיף ד׳ מציבים את זרם הרשת בלבד. הזווית בסינוס היא זווית המתח במופע השלישי פחות זווית העכבה.');
 link(q,'tau tauPlug tauVal',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'קבוע הזמן בשניות. התדירות הזוויתית היא פעמיים פאי כפול תדר הרשת.');
 link(q,'reference rotate first',3,r`U_{phA}\angle0^\circ,\quad U_{phB}\angle-120^\circ,\quad U_{phC}\angle120^\circ`,'בייחוס למופע הראשון המופע השלישי מקדים אותו ב־120 מעלות. מוסיפים את ההפרש רק אם נתנו את זווית הראשון.');
 link(q,'convert',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P `,'מהשורה של סליל הכיבוי משתמשים בקשר הכללי בין היגב והשראות של סליל. כאן זהו משרן טורי אחר, ומציבים רק את תוספת ההיגב.');
}
{
 const q='2024-summer-a-reform-8';
 const charge=r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\ B=\frac{1}{X_C}=\omega\cdot C_0\cdot\ell\end{gathered}`;
 const coil=r`\begin{gathered}X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\\L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\end{gathered}`;
 link(q,'phase line divide phaseV increase volts starShift coilV num',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מערכת סימטרית. המתח הנקוב כאן הוא מתח בין מופעים. למתח המופעי מחלקים בשורש שלוש.');
 link(q,'lineVoltage',3,r`\begin{gathered}U_{AB}=U_A-U_B\\U_{BC}=U_B-U_C\\U_{CA}=U_C-U_A\end{gathered}`,'הפרשי המתחים הם וקטוריים. מכיוון שהמופע השני מקוצר לאדמה, המתח של השלישי לאדמה מתקבל מהיפוך הסדר בשורה השנייה.');
 link(q,'normalLaw charge admittance omega subB bValue inverse reactance current normal micro normalRecap normal2 i2 firstRecap',22,charge,'הזרם הקיבולי במצב תקין. מציבים קיבול למופע בפאראד. לסכום קטעים משתמשים בסכום מכפלות הקיבול ליחידת אורך באורכי הקטעים.');
 link(q,'normalSum',22,r`I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A`,'חיבור וקטורי של שלושת זרמי הטעינה במצב תקין וסימטרי.');
 link(q,'length table row1 v1 row2 v2 row3 v3 row4 v4 all total cap check confirmed method',22,r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot\ell`,'בטבלת הסימונים הקיבול ליחידת אורך הוא בפאראד לקילומטר. במערכת מעורבת מחברים את המכפלות של כל סוגי הקווים לפני הכפל בתדירות הזוויתית.');
 link(q,'transmission units',23,r`I_C=\frac{U}{\sqrt3}\cdot C_0\cdot\omega\cdot10^{-6}\cdot L`,'בשורת קווי התמסורת הקיבול ליחידת אורך במיקרו־פאראד לקילומטר והאורך בקילומטרים. בהמרה מננו־פאראד יש להתאים את החזקה.');
 link(q,'zero',22,charge,'מיישמים את הקשר בין זרם למתח בקבל על המופע שנפגע. מציבים מתח אפס בין המוליך המקוצר לאדמה.');
 link(q,'healthy formula',22,r`I_{Ck,\mathrm{healthy}}=\sqrt3\cdot I_C`,'שורת הזרם במופע התקין במצב תקלה. המתח על כל קיבול בריא עלה ממתח מופע למתח שלוב.');
 link(q,'factor product times answerB only three out2 share frac faultRecap',22,r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\ B=\frac1{X_C}=\omega\cdot C_0\cdot\ell\\I_{CK}=3\cdot I_C\end{gathered}`,'בשורת המופע המקוצר מכפילים בשלוש את הזרם במצב תקין. כדי לבודד את התרומה של מעגל 2 משתמשים בקיבול שלו בלבד.');
 link(q,'full coilI idealAgain',22,r`I_L=I_{CK}`,'תנאי לקיזוז מלא בסליל פטרסן. הגדלים שווים וכיווני התרומות מנוגדים במודל האידאלי.');
 link(q,'reactor inductance den brackets finalCoil harmonics',22,coil,'מחשבים לפי מתח המופע, התדר וזרם הסליל הדרוש לקיזוז של כלל הרשת. ההיגב באוהם וההשראות בהנרי.');
 link(q,'direct squared recheck extra',22,r`L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot\ell}`,'הקיבול המחובר כולו מחליף את מכפלת הקיבול ליחידת אורך באורך. מעלים בריבוע את מלוא התדירות הזוויתית.');
}
{
 const q='2024-summer-a-reform-9';
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 const intensity=r`I_{\alpha\omega}=\frac{\phi}{\omega}`;
 const output=r`\eta_E=\frac{\phi}{P}`;
 link(q,'inverseSquare fourOnly edition book stage subtractH heightH',19,point,'בשרטוט בעמוד 19 הגובה נמדד מהמשטח המואר. הנקודה P בנוסחה היא A על הבמה.');
 link(q,'second legs angle atan angleNear angleFar pointLaw terms',19,point,'מוצאים את זווית הקרן מהאנך באמצעות הניצבים ℓ ו־h. המרחק האופקי כאן נמדד מהיטל גוף התקרה.');
 link(q,'why ellipse projection slant length squared proof',19,point,'כדי להבין את החזקה השלישית מפרידים את השפעת זווית הפגיעה מהשפעת אורך הקרן. אורך הקרן מסומן כאן באות d.');
 link(q,'subNear keyNear nearValue subFar farValue sum sums total memory',19,point,'מחשבים לכל גוף בנפרד לפי הזווית שלו מהאנך. מחברים את כל התרומות באותה נקודה על הבמה.');
 link(q,'derive direct equivalent',19,point,'בפתרון המשותף מציבים את היחס בין הגובה למרחק האלכסוני במקום הקוסינוס. חזקה של שלוש על השורש נותנת חזקה של שלושה חצאים.');
 link(q,'intensity uniform down source lum sourceCd candela',19,intensity,'האות אומגה היא זווית מרחבית. כאן מניחים שעוצמת האור קבועה בכל התחום המואר, ולכן אפשר להשתמש ביחס השטף לזווית המרחבית.');
 link(q,'solid coneAngle fullSphere halfSolid omega',19,r`I_{\alpha\omega}=\frac{\phi}{\omega},\quad\omega_{\rm sphere}=4\pi\,\mathrm{sr}`,'לפי ההערה בשורת הזווית המרחבית, כדור שלם הוא ארבעה פאי סטרדיאנים. בחתך של השאלה מופיע חצי עיגול.');
 link(q,'formulaFlux flux keyPi fluxVal',19,intensity,'כדי למצוא שטף ממקור אחיד כופלים את העוצמה בזווית המרחבית של כל התחום המואר.');
 link(q,'eff consumption efficiency effLaw watts wattsSub single count allPower constant different',19,output,'פי מסמנת את שטף האור מגוף אחד. היעילות האורית היא היחס בין שטף האור להספק החשמלי של אותו גוף.');
 link(q,'linear nonlinear stageNew hNew reverse cubeIsolate cosThird cubeRoot cosResult limit inverse angValue',19,point,'עבור הנייד מציבים את ההארה שהוא מוסיף לבדו ואת גובהו מעל הבמה. באותה נוסחה אפשר לבודד את הזווית.');
 link(q,'altFormula altPlug distanceRule distanceInput distanceValue',19,point,'המרחק האופקי ℓ בשרטוט הנוסחאון נקרא כאן r כדי להבדיל בינו לבין המידה L שמתחילה בקיר.');
 link(q,'units lux analogy',19,r`E_A=\frac{\phi}{A}`,'האות A במכנה היא שטח במטרים רבועים. עבור הארה בנקודה בוחנים שטח קטן סביבה ואת השטף המגיע אליו.');
 link(q,'compare halves angRecap tracking moveHalf powerLaw',19,point,'בהשוואה בין שני מצבים בודקים בנפרד את הגובה ואת זווית הקרן ומביאים בחשבון את שניהם.');
}
}
