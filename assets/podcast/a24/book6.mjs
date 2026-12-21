// Printed formulae, February 2026. Keep C₀ in µF/km on page 23, F/km on page 22.
export function register(link){
 const p='2024-spring-a-6',r=String.raw;
 const phase=r`U_{line}=\sqrt3\cdot U_{ph}`;
 const line=r`\begin{gathered}U_{AB}=U_A-U_B\quad(\angle30^\circ)\\U_{BC}=U_B-U_C\quad(\angle-90^\circ)\\U_{CA}=U_C-U_A\quad(\angle150^\circ)\end{gathered}`;
 const lineC=r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`;
 const cap=r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\B=\frac1{X_C}=\omega\cdot C_0\cdot l\end{gathered}`;
 const fault=r`\begin{gathered}I_{Ck,\rm healthy}=\sqrt3\cdot I_C\\I_{CK}=3\cdot I_C\end{gathered}`;
 const coil=r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`;
 const balance=r`\begin{gathered}I_{CK}=3\cdot I_C,\qquad I_L=I_{CK}\\X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\end{gathered}`;
 const resistance=r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`;
 link(p,'book relationU isolate convert voltsKey volts save',3,phase,'סעיף 1.1. שלושים ושלושה קילו־וולט הוא המתח בין המופעים. מחלקים בשורש שלוש לקבלת מתח המופע ביחס לכוכב. במצב מאוזן זה גם מתח המופע ביחס לאדמה.');
 link(p,'jump nShift rmsSub rms',3,phase,'כאשר מופע 2 נוגע באדמה, המרחק מהכוכב לאדמה הוא מתח מופע. מהאדמה למופע בריא מודדים צלע שלמה, כלומר מתח שלוב.');
 link(p,'p3 minus same vanish back hv',3,line,'השורה הראשונה היא ההפרש בין המופעים הראשון והשני. אם לכל אחד משני המתחים נוספה אותה הסטה, היא נגרעת בחיסור. ההיסט של שלושים מעלות כאן מתייחס למתח השלוב לעומת מתח המופע במקור סימטרי.');
 link(p,'air buried addC airSub buriedSub sumC',23,lineC,'בטבלה הקיבול ליחידת אורך במיקרו־פאראד לקילומטר. לכן כופלים באורך בקילומטרים. לשני סוגי קווים מחליפים את מכפלת הקיבול באורך בסכום שתי המכפלות.');
 link(p,'perKm',22,cap,'בעמוד זה הקיבול ליחידת אורך בפאראד לקילומטר. כאשר המתח משותף מחברים את ערכי המנחות של שני הקטעים, ולכן גם את מכפלות הקיבול באורך.');
 link(p,'omega omegaAns',22,coil,'בשוויון האחרון רואים שהתדירות הזוויתית היא שניים כפול פאי כפול התדר. זהו אותו גורם שמופיע במנחות הקו ובזרם הקיבולי בעמוד 23.');
 link(p,'page23 current factor once saved apply primary',23,lineC,'כופלים את מתח המופע בתדירות הזוויתית ובקיבול הכולל בפאראד. המקדם עשר בחזקת מינוס שש ממיר ממיקרו־פאראד לפאראד פעם אחת בלבד.');
 link(p,'cancelC zero',22,r`I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A`,'זהו סכום וקטורי של זרמי שלושת המופעים במצב תקין ומאוזן. כאן האינדקס האחרון הוא סימון המופע, ואין הכוונה לשנאי המדידה.');
 link(p,'healthyI mult each',22,fault,'בשורה הראשונה המילה healthy מייצגת את הכיתוב ״תקינות״ בנוסחאון, כלומר כל אחד מהמופעים הבריאים בזמן התקלה. השורה השנייה לתרומה הקיבולית השקולה במקום התקלה לפני פיצוי בסליל.');
 link(p,'triple roots threeKeys capFault',22,fault,'להצבה בשורה השנייה משתמשים בזרם הקיבולי הראשוני של מופע בודד במצב תקין. גורם שלוש כבר כולל את השינוי במתח ואת חיבור הזרמים הווקטורי.');
 link(p,'coilU induct xlSub xl coilI coilKey il',22,coil,'השראות הסליל נתונה בהנרי. מחשבים את ההיגב בעזרת השוויון האחרון ואז מבודדים את הזרם לפי השוויון הראשון. המתח במונה הוא מתח המופע.');
 link(p,'subtract netKeys net partial',22,balance,'שוויון זרם הסליל לזרם הקיבולי הכולל הוא תנאי לקיזוז מלא בלבד. בסליל הנתון התנאי אינו מתקיים. מחסרים את הזרמים המנוגדים ובודקים איזו תרומה גדולה יותר.');
 link(p,'p21 factoryK kAns lvKey lv lineRatio noExtra',21,r`K=\frac{U_1}{U_2}`,'יחס השנאה בדרגה אפס. במונה המתח הראשוני הנקוב ובמכנה המשני הנקוב. נתון במפורש יחס של מתחים שלובים, כך שאין צורך בגורם נוסף של שורש שלוש.');
 link(p,'p20 rated rateKey in halfKey threshold',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים הספק מדומה נקוב במקום הספק שיא כדי לקבל את הזרם הנקוב. את מחצית הזרם לוקחים לפי סעיף ה׳ בשאלון.');
 link(p,'zTr ukSquare subZ zAns xt',12,r`\begin{gathered}Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'נתון אחוז מתח הקצר הכולל. מחשבים את גודל העכבה ורק לאחר הזנחת ההתנגדות מזהים את הגודל עם ההיגב.');
 link(p,'assumeR',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'לפי ההערה בתחתית עמוד 12, בהיעדר נתוני החלק הפעיל מניחים שהעכבה היא היגבית בלבד.');
 link(p,'p22 formulaR squareZ minusX sqrtZ put putX entryR rMin',22,resistance,'משתמשים בנוסחה להארקה דרך נגד בהגבלת הזרם בתחנה. מציבים את מחצית הזרם הנקוב כזרם הגבול ואת היגב השנאי כהיגב מעגל הקצר. התנגדות קטנה יותר תגרום לחריגה.');
 link(p,'sameCable extraC newC again newHealthy',23,lineC,'לקיבול הקודם מוסיפים שלושים קילומטר כפול הקיבול לקילומטר של הרשת התת־קרקעית. מחשבים את הזרם במופע בודד לפני התקלה.');
 link(p,'newFault cf',22,fault,'נשתמש בשורה השנייה עם זרם המופע התקין ברשת המוארכת. כעת אין סליל פיצוי. בחלופה נצרף לזרם הקיבולי את זרם הנגד בחיבור וקטורי.');
}
