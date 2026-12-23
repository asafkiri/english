export function register(link){
 const paper='2023-spring-a-2',r=String.raw;
 const book=(phases,page,tex,detail)=>link(paper,phases,page,tex,detail);
 const polar=r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const compensation=r`Q_C=P\cdot\left(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}}\right)`;
 const voltage=r`U_{\mathrm{line}}=\sqrt3\cdot U_{\mathrm{ph}}`;
 const energies=r`\begin{aligned}W_{ya}&=\sum P_i\cdot t_i\\W_{yr}&=\sum Q_i\cdot t_i\end{aligned}`;
 const mean=r`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`;
 book('pf polar polarP polarQ',6,polar,'מחברים הספקים מרוכבים לפי הזווית של כל קבוצה. ההספק הפעיל הוא ההיטל האופקי של וקטור ההספק.');
 book('voltage line',3,voltage,'במערכת תלת־מופעית מאוזנת המתח השלוב גדול פי שורש שלוש מהמתח המופעי. כאן מניחים מתח שלוב של 400 וולט.');
 book('reactive tangent angle officeQ publicQ sumQ',6,polar,'משווים את שני השברים, כופלים בסינוס הזווית ומקבלים את ההספק הפעיל כפול טנגנס הזווית. עושים זאת לכל קבוצה בנפרד.');
 book('complex resultS angles',6,polar,'מחברים בנפרד את הרכיבים הפעילים והתגובתיים. במצב מעלות ממירים את הסכום לכתיב קוטבי.');
 book('current amp ampResult',20,current,'הזרם המרבי לכל מופע בבניין לפני השיפוץ מחושב לפי סך ההספק המדומה בוולט־אמפר והמתח השלוב בוולט.');
 book('ib ibSub ibResult',20,current,'לחישוב זרם העבודה המרבי של כבל הטעינה משתמשים בשבר הראשון. מציבים רק את ארבע העמדות, בהספק כולל של 88 אלף ואט.');
 book('one zero',6,polar,'בזווית אפס משתמשים בשבר עם הקוסינוס. את הרכיב התגובתי מוצאים מהכפלת הגודל בסינוס הזווית. נמנעים מחלוקה באפס.');
 book('evEnergy sum wa wr parts activeSum reactiveSum qAnswer',20,energies,'בנוסחאון הסכומים הם לשנה. בשאלה נבחר חלון של יממה אחת, ולכן נסמן את הסכומים היומיים באות הקטנה d.');
 book('tanMean ratio arctan answerB pfTarget recapB',20,mean,'מציבים את הסכומים לאותה יממה. לוקחים טנגנס הפוך של המנה ולאחריו קוסינוס של הזווית.');
 book('meanP',20,r`P_{AV}=\frac{W_{ya}}{t}`,'כאן חלון המדידה הוא יממה. המציב אנרגיה יומית חייב לחלק ב־24 שעות כדי לקבל הספק ממוצע.');
 book('cap capEnergy capDiff capW capCalc answerC recapC',16,compensation,'מיישמים את הקשר על הממוצע היומי. בכפל בשעות מתקבלת אנרגיה תגובתית. מחלקים את אנרגיית הקיזוז בזמן החיבור כדי לקבל הספק.');
 book('capTime verify',20,energies,'עבור סוללה בהספק קבוע נשארת בסכום הקיזוז מכפלה של ההספק התגובתי בשעות החיבור. מבודדים את ההספק באמצעות חלוקה בזמן.');
}
