export function register(link){
 const r=String.raw;
 const book=(ids,page,tex,detail)=>link('2022-summer-b-1',ids,page,tex,detail);
 const line=r`U_{\rm line}=\sqrt{3}\cdot U_{\rm ph}`;
 const charge=r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`;
 const reactive=r`\Delta Q_C=\sqrt3\times I_c\times U`;
 const pair=r`\begin{gathered}`+charge+r`\\`+reactive+r`\end{gathered}`;
 const model=r`\frac{R}{2}+j\frac{X}{2}\qquad C\qquad\frac{R}{2}+j\frac{X}{2}`;
 const current=r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`;
 book('charging',23,pair,'שתי השורות בעמ׳ 23 משתמשות במתח שלוב בוולט. בטבלת היחידות הקיבול ליחידת אורך נקוב במיקרו־פאראד לקילומטר והאורך בקילומטרים.');
 book('ic micro convert',23,charge,'הגורם עשר בחזקת מינוס שש ממיר מיקרו־פאראד לפאראד. אם ממירים את הקיבול מראש לפאראד משמיטים את גורם ההמרה מההצבה.');
 book('qc verify amps',23,reactive,'זה גודל ההספק העיוור בשלושת המופעים יחד. כדי למצוא את הזרם מחלקים את הגודל הזה בשורש שלוש כפול המתח השלוב.');
 book('insert cancel square rearrange once inputs length',23,pair,'מציבים את כל הביטוי הראשון בשני. שורש שלוש במכנה מצטמצם מול הגורם במונה. המתח מופיע פעמיים ולכן נשאר ריבוע המתח. כאשר הקיבול כבר בפאראד לקילומטר ההמרה נכללת בערכו.');
 book('phaseU reference va entry',3,line,'מבודדים את מתח המופע. הכניסה נתונה במתח שלוב של 400 קילו־וולט. מתח המופע בזינה הוא הייחוס לזוויות.');
 book('params series total',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,'בראש עמ׳ 13 מופיעות עכבת הקו ושתי שורות לרכיביה. האות הקטנה של האורך מתאימה לאות הגדולה בשרטוט השאלה.');
 book('scheme split half leftHalf rightHalf equivalent',23,model,'אלה סימוני הרכיבים בשרטוט מעגל התמורה מסוג T. בכל צד מופיעה מחצית העכבה הטורית. באמצע מחברים את מלוא הקיבול אל הייחוס.');
 book('leg whole capValue shunt iC cancelI',23,charge,'מכאן מזהים את הקיבול הכולל למופע מתוך הקיבול לקילומטר כפול האורך. בעומס משתמשים במתח המרוכב בנקודת האמצע. ההכפלה ביחידה המדומה מבטאת הקדמה של רבע מחזור.');
 book('noLeak',23,r`G_L=0`,'מתחת למעגלי התמורה מצוין שמוליכות הקו זניחה. כאן ניתנה במפורש הנחיה להזניח קורונה.');
 book('lag negativeI calcI degree complex loadI compare iAnswer',6,current,'הזווית נמדדת ביחס למתח המופע בזינה. זרם מפגר ביחס לייחוס מקבל חלק מדומה שלילי. כאשר ידועים שני הרכיבים, ממירים את כל הסכום לקוטבי.');
 book('left drop1 product modes bracket polarM middle still',23,model,'המקור הוא שרטוט מעגל T. מחוק אוהם מפל המתח הוא מכפלת הזרם בעכבה של החצי הראשון. מחוק המתחים מחסרים את המפל ממתח המופע בכניסה.');
 book('right drop2 times2 receive save none',23,model,'במחצית השנייה משתמשים בזרם שעבר אחרי הפיצול. לפי חוק אוהם כופלים אותו בחצי העכבה, ולפי חוק המתחים מפחיתים את המפל מהמתח בנקודת האמצע.');
 book('lineB voltage uAnswer',3,line,'זהו יחס בין גדלים במערכת מאוזנת. כופלים את גודל מתח המופע בקצה בשורש שלוש. את זווית מתח המופע המקורית שומרים לחישוב מקדם ההספק.');
 book('angleB conjugate power pfAnswer',6,r`\begin{gathered}S=U\cdot I^{*}\\ S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\end{gathered}`,'הצמוד המרוכב הופך את סימן זווית הזרם. לכן זווית ההספק שווה לזווית מתח המופע פחות זווית הזרם באותו קצה. הקוסינוס שלה הוא מקדם ההספק.');
}
