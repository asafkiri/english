export function register(link){
 const paper='2023-summer-a-1',r=String.raw;
 const book=(phases,page,tex,detail)=>link(paper,phases,page,tex,detail);
 book('low xs xsValue',12,r`X_s=\frac{U_n^2}{S_k}`,'מייחסים את היגב הרשת לצד המשני של השנאי. משתמשים במתח שלוב בוולט ובהספק קצר בוולט־אמפר.');
 book('ztr zValue',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מציבים 6.2 כאחוז ואת 1250 קילו־וולט־אמפר ממירים ל־1,250,000 וולט־אמפר.');
 book('loss rtr rValue',12,r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,'הפסדי הנחושת הם 8600 ואט בשנאי הקיים. מעלים בריבוע את מלוא ההספק הנקוב ביחידות וולט־אמפר.');
 book('xtr',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'ההתנגדות וההיגב הם ניצבים והעכבה היא היתר. שתי העכבות מתחת לשורש חייבות להיות באותן יחידות.');
 book('sum modulus magnitude',12,r`\underline Z_{TR}=R_{TR}+jX_{TR}`,'מצרפים לעכבת השנאי את היגב המקור בטור. הגודל מתקבל משורש סכום ריבועי הרכיב הממשי והרכיב המדומה.');
 book('maximum expected factor recapA',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'בשורת זרם הקצר המקסימלי מופיע מקדם 1.1 פעם אחת. מתח בוולט ועכבה באוהם יתנו אמפר.');
 book('thermal energy compareHeat heatSub answerD recapD',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'בנוסחת שטח החתך מציבים את הזרם באמפר. מהשוואת אותו פס בשני זמנים מתקבל תנאי הכיתה לריבוע הזרם כפול הזמן. בהשוואה משתמשים באותן יחידות זרם בשני הצדדים.');
 const polar=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 book('loads components sumP sumQ first l1 l2 l3 l4 both liquid foam before',6,polar,'פותחים את ההספק הקוטבי לרכיב ממשי ולרכיב מדומה. מחברים את הרכיבים התואמים של ארבעת הלוחות, כולם השראתיים.');
 book('newS beta recapC',6,polar,'משתמשים בקשר בין ההספק הפעיל לגודל ההספק המדומה. אחרי חישוב הגודל מחלקים אותו בהספק הנקוב לפי הגדרת מקדם העמסת השנאי.');
 book('compensate target newQ saved corrected',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'המכפלה הראשונה היא ההספק ההיגבי המקורי של המפעל. המכפלה השנייה היא ההספק ההיגבי הנדרש מהרשת אחרי השיפור.');
 book('plate isolate nameplate fraction verifyB recapB',16,r`Q_C'=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'הסימון עם גרש הוא ההספק במתח הרשת. מחלקים בריבוע יחס מתח הרשת למתח הנקוב כדי למצוא את דירוג הסוללה.');
 book('square',16,r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,'באותה סוללה ובאותו חיבור ותדר כל הגורמים נשארים קבועים חוץ מהמתח המופיע בריבוע.');
 book('losses iron cu quadratic',24,r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`,'הפסדי הריקם נחשבים קבועים במתח קבוע. את הפסדי הנחושת הנקובים מכפילים בריבוע מקדם ההעמסה של כל שנאי.');
 book('parallel sub share1 share2 uk uk1 uk2 more verify recapF',21,r`S_1=\frac{S_T}{\dfrac{S_{1n}}{U_{K1\%}}+\dfrac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,'לשנאי הראשון מציבים 5 ולשני 4.7. בחלוקה משתמשים בסך העומס אחרי הקיזוז. את חלקו של השני מוצאים לפי אותה נוסחה בהחלפת המונה החיצוני או בהפרש בהנחת זוויות דומות.');
}
