export function register(link){
 const id='2023-summer-a-6',r=String.raw;
 const polar=r`\overline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(id,'whySum formula',6,polar,'ההספק המרוכב מתואר על ידי גודל וזווית. עוברים לרכיב פעיל ולרכיב תגובתי לפני חיבור עומסים. משתמשים רק במנה שהמכנה שלה שונה מאפס.');
 link(id,'conjugate',6,r`\overline S=\overline U\cdot\overline I^{*}`,'הכוכבית מציינת צמוד מרוכב של הזרם. בכל מופע משתמשים במתח ובזרם של אותו מופע. טבלת השאלה כבר מציגה את ההספק החשמלי לצרכן.');
 link(id,'angle one two four five liftPF six seven',6,polar,'מוצאים את הזווית בעזרת קוסינוס הפוך של מקדם ההספק. מחלקים את ההספק הפעיל לאחר בו־זמניות בקוסינוס ומצמידים לגודל את הזווית.');
 link(id,'three zero branch',6,polar,'בשורת התאורה הזווית אפס. רק המנה עם ההספק הפעיל מוגדרת, מפני שסינוס אפס הוא אפס.');
 link(id,'sumQ',6,polar,'מהשוואת שתי המנות מתקבל לכל עומס עם סינוס שונה מאפס שההספק התגובתי שווה להספק הפעיל כפול טנגנס הזווית. לתאורה מוסיפים אפס.');
 link(id,'combine calculator result',6,polar,'כל שורה היא וקטור. לאחר חיבור הרכיבים בנפרד מוצאים את האורך והזווית בעזרת פיתגורס או במצב מרוכבים.');
 link(id,'volts line rearrange',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת סימטרית, מתח המופע הוא המתח השלוב חלקי שורש שלוש. מחליפים אותו בסכום שלושת ההספקים מעמוד 4.');
 link(id,'whyRoot',4,r`\begin{aligned}S={}&U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}\\&+U_{phC}\cdot I_{phC}^{*}\end{aligned}`,'שלוש מכפלות, ובכל אחת צמוד הזרם. בעומס מאוזן המכפלות זהות, ולכן גודל הסכום הוא פי שלושה מגודל מכפלה אחת.');
 link(id,'imax apparent ib operating',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'כבר חושב הספק מדומה מרבי לכל האגף. משתמשים במנה הימנית, מציבים בוולט־אמפר ובוולט, ומקבלים את זרם העבודה באמפר.');
}
