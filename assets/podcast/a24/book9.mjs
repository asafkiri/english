export function register(link){
 const r=String.raw,paper='2024-spring-a-9';
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 const intensity=r`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`,eta=r`\eta_E=\frac{\phi}{P}`;
 const short=r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`;
 const conductor=r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`;
 link(paper,'point numerator denominator lux intensity h2 alpha cosFull again',19,point,
  'בציור שבעמ׳ 19 האות P מציינת את נקודת המדידה והזווית נמדדת ביחס לאנך. המרחק האופקי מסומן כאן באות d.');
 link(paper,'e2 e2Sub e2Cube e2Den e2Answer e5',19,point,
  'מציבים את הגובה חלקי אורך הקרן במקום הקוסינוס. שומרים את כל השבר בסוגריים בחזקה שלישית. המרחק האופקי לעמוד 2 או 5 הוא חצי רוחב המגרש.');
 link(paper,'e1 e1Answer cube tilt weaker',19,point,
  'הקרן מהפינה ארוכה יותר. ריבוע המרחק האופקי הוא סכום ריבועי שני המרחקים על הקרקע. רק בחתך הצד מוסיפים את ריבוע הגובה.');
 link(paper,'allSix twice four add answerA specific luxA summary',19,point,
  'מחשבים את תרומת כל פנס בנפרד ומחברים בנקודה A. הסימטריה מאפשרת לחשב רק פנס קרוב אחד ופנס פינתי אחד ולכפול לפי מספרם.');
 link(paper,'cd page19 intensityEq fluxEq fluxSub flux candela lumen',19,intensity,
  'השטף מתקבל מהכפלת עוצמת האור בזווית המרחבית בהנחת פיזור אחיד בתחום הנדון. הזווית המרחבית נמדדת בסטרדיאנים.');
 link(paper,'sphere divide twoPi',19,r`\omega_{\rm sphere}=4\pi\ \mathrm{sr}`,
  'הנתון בסוגריים בנוסחאון מתייחס לכדור שלם. החצייה נובעת מהנחת הפיזור לחצי כדור בלבד.');
 link(paper,'eff transfer eta solveP watt',19,eta,
  'היעילות האורית נמדדת בלומן לוואט. כששטף האור ידוע, מבודדים את ההספק באמצעות כפל בהספק וחלוקה ביעילות.');
 link(paper,'powerSub power lampEnd',19,intensity+'\\qquad '+eta,
  'עבור פנס אחד מכפילים את העוצמה בזווית המרחבית כדי לקבל את השטף ומחלקים אותו ביעילות האורית כדי לקבל את ההספק.');
 link(paper,'short groundShort uph zlze zf terms rl re rb',11,short,
  'נבחרה שורת קצר חד־מופעי לאדמה בתחתית עמ׳ 11. במכנה מופיעה עכבת הלולאה. בצד המופע בנוסחאון נכללים גם שנאים. בפירוט מפרידים את המקור מהכבל כדי למנות כל רכיב פעם אחת.');
 link(paper,'partial subtotal sourceZ assemble answerD earthEnd',11,short,
  'במודל הפתרון עכבת המופע כוללת את הכבל והמקור. במסלול החזרה נכללות האלקטרודה המקומית והארקת השיטה. התנגדות אלקטרודת המרכזייה אינה מזוהה כהתנגדות הארקת השיטה.');
 link(paper,'rebuild replace sumE answerE allCurrent joinedEnd',11,short,
  'רק רכיב האלקטרודה המקומית במכנה משתנה עם הגישור. עכבת המופע, עכבת המקור והארקת השיטה נשארות כפי שהיו.');
 link(paper,'zLine ignore',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,
  'בראש עמ׳ 13 משתמשים באורך בקילומטרים ובערכים לקילומטר. בשאלה מזניחים את ההיגב, ואת ההתנגדות מחשבים בעזרת התנגדות סגולית ואורך במטרים.');
 link(paper,'copper unitR inverse',6,r`\rho_{\rm Cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,
  'הקבוע לנחושת מופיע בעמ׳ 6 לצד הקבוע לאלומיניום. חזקה שלילית אחת נותנת את ההופכי של המוליכות הסגולית.');
 link(paper,'resistance resEq resKeys area multiply resultR rConfirm sameR whyCable',8,conductor,
  'לוקחים מעמ׳ 8 את הקשר להתנגדות מוליך בחתך אחיד בלבד. סכום אורכי קטעי המופע הוא 235 מטר. ההופכי של 57 לקוח מעמ׳ 6.');
}
