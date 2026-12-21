export function register(link){
 const r=String.raw,id='2024-spring-a-2';
 const duo=r`\begin{gathered}I_{K2ph}=\frac{U_n}{2\cdot Z_K}\\I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}\end{gathered}`;
 const instant=r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\sqrt2\sin\left(\omega t\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}\end{aligned}`;
 link(id,'steady numerator denominator',11,r`\begin{gathered}I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}\\I_{K1ph(L-N)}=\frac{U_{ph}}{Z_L+Z_N}\end{gathered}`,'מופע מול אדמה ומופע מול אפס. בכל עמודה בטבלה כבר נמדדה העכבה הכוללת של הלולאה המתאימה.');
 link(id,'phase windSub',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'זהו הקשר בין המתחים הנקובים בכוכב בצד הנמוך. בצד הגבוה כל ליפוף במשולש נמצא בין שני מופעים.');
 link(id,'load windings subH currentH',6,r`S=U\cdot I^\ast`,'הנוסחאון מציג הספק מרוכב עם צמוד הזרם. בהשוואת הגדלים בין הליפופים מניחים שנאי אידיאלי. שוויון מכפלות המתח והזרם בליפופים נגזר מהמודל.');
 link(id,'formulas twoPh threePh fraction derive ratioKey ratioValue same',11,duo,'מחלקים את שורת הקצר התלת־מופעי בשורת הקצר הדו־מופעי באותו מתח ובהנחת עכבות סדר חיובי ושלילי שוות. מתקבל יחס של שתיים חלקי שורש שלוש.');
 link(id,'factor',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'שורה זו נועדה לקצר מרבי. בהמרת מדידת הקצר הדו־מופעי באותו מתח אין להוסיף מקדם זה.');
 link(id,'power subS valueS answerC',12,r`S_K=\sqrt3\cdot U_K\cdot I_K`,'מציבים את המתח השלוב בנקודת התקלה בקילו־וולט ואת הזרם התלת־מופעי בקילו־אמפר. ההספק מתקבל במגה־וולט־אמפר.');
 link(id,'alpha components full zero',11,instant,'הסכום מורכב מסינוס ומרכיב ישר דועך. האות אלפא היא זווית המתח ברגע הופעת הקצר. המחשה בתדר 50 הרץ ובהנחת זרם התחלתי אפס.');
 link(id,'decay exponential positive sign arg plus plusSub plusValue wrap abs minusAngle minusValue gone',11,r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}`,'הרכיב הישר מתחיל בערך מרבי חיובי כאשר הסינוס שווה למינוס אחת. בהפרש זוויות אפס הרכיב מתאפס.');
 link(id,'periodic sine rad convert angleDone checkSin shot signed direction answerE',11,r`i_p=I_K\sqrt2\cdot\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'הזמן בשניות. מכפילים את התדירות הזוויתית בזמן וממירים למעלות. הפרש הזוויות בסעיף ה׳ מתאפס ולכן הזרם הרגעי שווה לרכיב המחזורי.');
 link(id,'omega',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_p=2\pi\cdot f\cdot L_p`,'משווים את שני האגפים האחרונים ומחלקים בהשראות כדי לקבל את הקשר בין התדירות הזוויתית לתדר. אין בסעיף זה צורך לחשב סליל.');
}
