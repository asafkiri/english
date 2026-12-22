export function register(link){
 const id='2023-summer-b-2',r=String.raw;
 const power=r`\overline S=\frac P{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`;
 const balance=r`\begin{gathered}C_{Wn}=\Delta W\cdot M\cdot n,\quad B=b\cdot Q_C\\ C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)\\ C_{Wn}=C_{Qn}\end{gathered}`;
 link(id,'components known react ratio tan degrees degResult angle qPump shopQ',6,power,'כאשר ההספק הפעיל נתון, מכפילים בסינוס ומחלקים בקוסינוס של אותה זווית. המנה היא טנגנס. שומרים את כל ספרות הזווית.');
 link(id,'evAngle evParts',6,power,'הזווית משותפת לעמדות המהירות והאיטיות. מכפילים את גודל הסכום בקוסינוס ובסינוס כדי להפריד לרכיב פעיל ולרכיב היגבי.');
 link(id,'active reactive combined magnitude answerA fixed',6,power,'מחברים את רכיבי ההספק הפעיל בנפרד מהרכיבים ההיגביים. אורך הווקטור מתקבל לפי משפט פיתגורס.');
 link(id,'sum constant wh',20,r`W_{ya}=\sum P_i\cdot t_i`,'בנוסחאון הסכום שנתי. כאן מחליפים את פרק המדידה ביממה אחת. בהנחת עומס קבוע נותרת מכפלה אחת.');
 link(id,'util utilDay',20,r`T_V=\frac{W_{ya}}{P_{\max}}`,'זהו זמן ניצול העומס המרבי. בנוסחאון מתייחסים לשנה. בשיעור בודקים יממה אחת. זמן ההפסדים המרביים הוא גודל אחר.');
 link(id,'current subI required',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים את ההספק המדומה הכולל של התחנה לאחר שש שנים. מתח שלוב 0.4 קילו־וולט הוא הנחת חישוב.');
 link(id,'balance balanceEq rearrange payback solve',17,balance,'הנוסחאון מתאר השקעה בקבלים. מיישמים את עקרון השוויון על עמדות הטעינה על ידי החלפת מחיר ההקמה בהשקעה הכוללת והחיסכון השנתי ברווח השנתי ממכירות. את שיעור הריבית והפחת מחלקים במאה פעם אחת.');
 link(id,'short neutral lnResult',11,r`I_{K1ph(L-N)}=\frac{U_{ph}}{Z_L+Z_N}`,'בין מופע לאפס המכנה הוא סכום עכבות ההלוך והחזור שכבר נמדד. מתח המופע בקירוב 230 וולט.');
 link(id,'soil peResult',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'בטבלה נתונה עכבת הלולאה כולה. מציבים את הסכום הנתון פעם אחת. את זרם הטבלה משחזרים לפי מתח המופע הנקוב.');
}
