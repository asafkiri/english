export function register(link){
 const r=String.raw, paper='2024-spring-b-2';
 const peak=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const energy=r`\begin{gathered}W_{ya}=\sum_i P_i\cdot t_i\\ T_V=\frac{W_{ya}}{P_{\max}}\end{gathered}`;
 const lossTime=r`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`;
 const loss=r`\Delta W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}`;
 const heat=r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(paper,'full denom parentheses equal value avoidPeak',20,peak,'הספק פעיל בשיא חלקי שורש שלוש, המתח השלוב ומקדם ההספק. בהנחת 400 וולט תלת־מופעי מציבים 350 אלף ואט.');
 link(paper,'hours energy sunHours loadHours generated annualPV tv',20,energy,'סכום מכפלות ההספק בשעות נותן אנרגיה. כופלים את זמן הניצול השקול בהספק המרבי וחוזרים לאנרגיה השנתית.');
 link(paper,'heat gradient still phases area',9,heat,'ההתנגדות היא למופע אחד. הגורם שלוש מתייחס לשלושת המופעים, ושטח החתך השקול מביא בחשבון את מספר הגידים במקביל לכל מופע.');
 link(paper,'triangle magnetic last',6,power,'היחס בין ההספק ההיגבי לפעיל מתקבל מחלוקת הסינוס בקוסינוס. בהספקי שלושת המופעים יחד נשמרת אותה זווית בהנחת איזון.');
 link(paper,'ir deg mult amp end',6,r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\ I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`,'מחשבים את גודל הרכיב ההיגבי באמצעות הסינוס. עבור העומס ההשראי הרכיב המדומה בזרם שלילי ביחס למתח.');
 link(paper,'tmax noSun together quiet sum avoidMean',20,lossTime,'הזרם בכל מצב הוא זרם הקו אחרי החיבור. אין להשתמש כאן בקיצור לפי ההספקים הפעילים כי מקדם ההספק בקו משתנה בין המצבים.');
 link(paper,'lossFull units',20,loss,'האורך בנוסחה זו בקילומטרים, הזרם באמפר, החתך בממ״ר והזמן בשעות. נקבל קוט״ש. עבור שלושה כבלים זהים מחברים את החתכים לכל מופע.');
 link(paper,'parallelR resistivity',6,r`\rho_{\rm Cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך הייחוס לנחושת. בהצבה בהתנגדות של עמ׳ 9 משתמשים באורך במטרים ובחתך המשותף לשלושת הגידים במקביל.');
 link(paper,'sub lossAnswer',20,r`\begin{gathered}`+lossTime+r`\\`+loss+r`\end{gathered}`,'מציבים את הביטוי לזמן ההפסדים בנוסחת האנרגיה. כשמשתמשים בהתנגדות באוהם עם אורך במטרים מקבלים ואט־שעה ומחלקים באלף.');
}
