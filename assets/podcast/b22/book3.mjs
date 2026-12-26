// Original formulas from the February 2026 booklet, followed by their application.
export function register(link){
 const book=(keys,p,tex,detail)=>link('2022-spring-b-3',keys,p,tex,detail);
 book('raw percent formulaG genNumerator genBase genBracket genAnswer singleLine original shared',12,String.raw`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'משתמשים באחוז ההיגבי של הגנרטור עם המתח השלוב הנקוב שלו וההספק המדומה בוולט־אמפר. בחלוקה במאה מציבים 14 במונה.');
 book('react transformer sameSide xOne addA secondX addB sumB',12,String.raw`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'נתון שהרכיב הפעיל זניח. מציבים את מתח צד הקצר ואת ההספק הנקוב של השנאי במסלול הנבחר. להיגב הטורי מוסיפים את היגב הגנרטור המשוקף.');
 book('base whySquare ratioRule square reflected flowA reflectB ratioB small milli',13,String.raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מציבים את מתח צד הקצר במונה ואת מתח הגנרטור במכנה. ההיגב מוכפל בריבוע היחס. את שני המתחים מבטאים באותה יחידה.');
 book('short ratedA nominalB',11,String.raw`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'במודל הקצר התלת־מופעי במתח נקוב לוקחים את המתח השלוב בצד הקצר ואת גודל העכבה לאותו צד.');
 book('variation boost resultA firstReview highB resultB difference tiny voltsB returnFault twice contrast backA secondReview',11,String.raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'החישוב המרבי משתמש פעם אחת במקדם 1.1 לפי שיטת הקורס. בפתרון המשותף מופיע מתח המופע, שהוא המתח השלוב חלקי שורש שלוש.');
 book('work workInsert load',20,String.raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בביטוי עם ההספק המדומה של השנאי השני. מתח הקו הוא 720 וולט וזרם העבודה מתייחס לכל קבוצת פסים במופע.');
 book('heat time once insert material thermalKey thermal test steady perBar backD',14,String.raw`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'ריבוע זרם הקצר מוכפל בזמן בשניות. במכנה מעלים את מקדם החומר הנתון, 155, בריבוע. השורש חל על השבר כולו והשטח בממ״ר.');
}
