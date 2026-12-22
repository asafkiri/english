export function register(link){
 const id='2023-spring-b-7',r=String.raw;
 const z=r`\begin{gathered} Z_l=R_l+jX_l \\ R_l=r_0\cdot l,\qquad X_l=x_0\cdot l \end{gathered}`;
 const ground=r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`;
 link(id,'complex wrong perp react pyth',13,z,'בראש העמוד מופיעה עכבת קו במבנה מרוכב. מיישמים את אותו מבנה על המדידה של הלולאה כולה. אין צורך למצוא אורך או פרמטרים לקילומטר.');
 link(id,'convert ohm root zMagnitude',13,z,'הגודל הוא אורך הווקטור במישור המרוכב. מחלקים את שני הרכיבים באלף כדי לעבוד באוהם לפני שמפעילים את משפט פיתגורס.');
 link(id,'phase phaseCalc',3,r`U_{\rm line}=\sqrt3\cdot U_{\rm ph}`,'בשורת המתחים השלובים במערכת סימטרית מחלקים את שני האגפים בשורש שלוש. כך מוצאים את מתח המופע מהמתח שבכותרת הגרף.');
 link(id,'ground sumZ full insert enter amps answerC sameFault',11,ground,'הנוסחה לקצר חד־מופעי לאדמה נמצאת בתחתית העמוד. במכנה עכבת מסלול המופע והמקור יחד עם עכבת החזרה. סכומן כבר נמדד בלוח.');
 link(id,'factor whyTime',11,ground,'בשורה לאדמה משתמשים במתח המופע. מקדם 1.1 שייך לשורת זרם הקצר המרבי, חישוב אחר מהנדרש כאן.');
 link(id,'reduced',11,ground,'בדיקת רגישות נוספת בלבד. מציבים 90 אחוז ממתח המופע באותה לולאת תקלה. בשורת המינימום המודפסת מופיע מוליך אפס, ולכן לא מעתיקים את המכנה של אותה שורה.');
}
