export function register(link){
 const r=String.raw,id='2023-spring-b-6';
 const sum=r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`;
 const resistor=r`R=\sqrt{\left(\dfrac{U_{ph}}{I_k}\right)^2-X^2}`;
 const coil=r`X_L=\dfrac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`;
 const rate=r`I_{\max}=\dfrac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\dfrac{S_{\max}}{\sqrt3\cdot U_n}`;
 const capacitive=r`\begin{gathered}I_C=\dfrac{U_{ph}}{X_C}\\ B=\dfrac1{X_C}=\omega\cdot C_0\cdot l\end{gathered}`;
 const charge=r`I_c=\dfrac U{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`;
 const short=r`\begin{gathered}I_{Ck,\rm healthy}=\sqrt3\cdot I_C\\I_{CK}=3\cdot I_C\end{gathered}`;
 const offset=r`\begin{gathered}I_L=I_{CK}\\L_P=\dfrac{U_{ph}}{2\pi\cdot f\cdot I_L}\\L_P=\dfrac1{3\cdot\omega^2\cdot C_0\cdot l}\end{gathered}`;
 link(id,'sumCT outsideCase angles close',3,sum,'בעמוד 3 מופיע סכום זרמי המופעים עם כיוון חזרה מוגדר באפס. אצלנו שלושת המופעים עוברים בטבעת וענף הכוכב נשאר מחוץ לה. לכן גודל הסכום שווה לגודל זרם החזרה.');
 link(id,'phase convert phaseValue',3,r`U_{\rm line}=\sqrt3\cdot U_{ph}`,'מבודדים את מתח המופע במקור הסימטרי. בקצר ישיר לאדמה ובהזנחת עכבות הטור זה גם גודל המתח בין נקודת הכוכב לאדמה.');
 link(id,'book radical unknown square plus rootZ isolate numerator denom simple rValue seen answer rFault',22,resistor,'בנוסחת ההארקה דרך נגד מבודדים את הזרם לפני ההצבה. ההיגב הטורי של מעגל הקצר מוזנח כאן. הזרם המתקבל הוא הרכיב דרך הנגד, גם כאשר בקווים קיימת תרומה קיבולית.');
 link(id,'rating rated condition subS va mva small first answerA',20,rate,'השוויון האחרון קושר בין הספק מדומה תלת־מופעי, מתח שלוב וזרם קו. בשימוש עבור השנאי מציבים את ההספק הנקוב ואת הזרם הנקוב במקום הערכים המרביים. השוואת הזרם הנקוב לזרם הנגד נותנת סף תחתון.');
 link(id,'zero answerZero',22,r`I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A`,'השורה במצב תקין מתייחסת לסכום הווקטורי של זרמי הקיבול. גם זרמי עומס מאוזנים מתאפסים בסכום. האות T כאן היא שם של מופע.');
 link(id,'length cValue',22,capacitive,'בעמוד 22 הקיבול ליחידת אורך נתון בפאראד לקילומטר. עבור שני סוגי הקווים מחברים את שתי מכפלות הקיבול באורך לפני ההכפלה בתדירות הזוויתית.');
 link(id,'nano micro addC normalC',23,charge,'בעמוד 23 מציבים קיבול במיקרו־פאראד לקילומטר ואורך בקילומטרים. גורם עשר בחזקת מינוס שש ממיר לפאראד פעם אחת בלבד. למופע אחד מחברים את שתי מכפלות הקיבול באורך.');
 link(id,'healthyFault triple capResult remembered',22,short,'בשורה הראשונה הסימון healthy מייצג את הכיתוב ״תקינות״ בנוסחאון. בזמן קצר לאדמה זרם כל מופע בריא הוא פי שורש שלוש מזרם הטעינה למופע במצב תקין. בשורה השנייה מופיעה התרומה הקיבולית הכוללת בקצר.');
 link(id,'right root resultF',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'בוחרים את זרם הנגד כייחוס ממשי ואת הזרם הקיבולי כרכיב מדומה חיובי. גודל הזרם במקום התקלה מתקבל משורש סכום ריבועי שני הרכיבים הניצבים.');
 link(id,'react xl whyL okL okAns lOK',22,coil,'מחשבים את ההיגב לפי השוויון האחרון. במצב תקין אין להניח שמתח מופע נופל על הסליל. מציבים את מתח הכוכב כלפי האדמה, שהוא אפס ברשת המאוזנת.');
 link(id,'isolateL actualL subL keys resultL readL lag lFault',22,coil,'בקצר ישיר לאדמה גודל המתח על הסליל שווה למתח המופע. מבודדים את הזרם מהשוויון הראשון ומציבים את כל המכפלה של שניים, פאי, התדר וההשראות במכנה.');
 link(id,'full tuned newL',22,offset,'שוויון בין גדלי זרם הסליל וזרם הקצר הקיבולי מתקיים רק בקיזוז מלא. בחישוב ההשוואה מציבים את הקיבול המצטבר בפאראד לכל מופע ואת התדירות הזוויתית ברדיאנים לשנייה.');
}
