export function register(link){
 const id='2023-summer-b-6',r=String.raw;
 const s=r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^{*}\end{gathered}`;
 link(id,'pf direction groupP source polar reactive conjugate',6,s,'בעמ׳ 6 תחת הספקים מחלקים את ההספק הפעיל במקדם ההספק ומצמידים את הזווית. אפשר לאחד קבוצות מראש כשהזוויות זהות, כולל הסימן שלהן.');
 link(id,'s rect angle qCalc keep',6,s,'מבודדים את ההספק ההיגבי משוויון הגדלים. מחלקים את ההספק הפעיל בקוסינוס הזווית, ואת התוצאה כופלים בסינוס שלה. מחברים בנפרד רכיבים ממשיים ומדומים.');
 link(id,'lighting zero noQ',6,s,'כאשר מקדם ההספק אחד הזווית אפס, ההספק ההיגבי אפס והביטוי עם חלוקה בסינוס אינו מוגדר. משתמשים בביטוי עם הקוסינוס.');
 link(id,'norm subNorm result',6,s,'את גודל הסכום המרוכב מוצאים ממשפט פיתגורס על הסכומים של שני הרכיבים הניצבים. זהו פיתוח מתוך הצורה הקוטבית.');
 link(id,'bookI which voltage kilo enterI bracket current',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'האגף הימני מתאים לגודל ההספק המדומה שכבר חישבנו. מציבים בוולט־אמפר ומחלקים במכפלה של שורש שלוש והמתח השלוב בוולט.');
 link(id,'phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת סימטרית מחלקים את המתח השלוב בשורש שלוש. בתקנה 42(א)(2) לתקנות ההארקות (עמ׳ 137) מופיע מתח נומינלי של 230 וולט לאדמה.');
 link(id,'loopForm isolate readZ limit',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'שורה תחתונה בטבלת זרם קצר תמידי. עכבת הלולאה היא סכום עכבות המופע והחזרה דרך האדמה. מבודדים אותה ומציבים את הזרם הנדרש להפעלה בתוך חמש שניות.');
}
