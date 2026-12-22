export function register(link){
 const id='2023-spring-b-8',r=String.raw;
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 const eta=r`\eta_E=\frac{\phi}{P}`;
 const both=r`\begin{gathered}\eta_E=\frac{\phi}{P}\\ E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}\end{gathered}`;
 function mark(ids,tex,detail){link(id,ids,19,tex,detail)}
 mark('flux eff book eta active isolate multiply total',eta,'השטף בלומן מחולק בהספק פעיל בוואט. כופלים בהספק כדי למצוא את השטף הכולל של נורה אחת.');
 mark('cd',r`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`,'לקשר שבתחילת העמוד משתמשים בשטף בתוך זווית מרחבית ובפיזור אחיד בתחומה. בשאלה העוצמה לכיוון נבחר מתקבלת מהעקום, בלי להניח פיזור אחיד על כדור.');
 mark('lux luxUnit',r`E_A=\frac{\phi}{A}`,'זהו קשר בין הארה ממוצעת לשטף הפוגע בשטח. האות A כאן מסמלת שטח. בהמשך A בשאלון היא נקודה ונשתמש בנוסחה להארה בנקודה.');
 mark('convert klm',eta,'ההמרה לאלפי לומן נדרשת בגלל יחידות העקום באיור ב׳. מכפילים את ההספק ביעילות האורית ומחלקים באלף.');
 mark('down hFormula hSolve square cosZero',point,'בנוסחה שבתחתית העמוד הזווית נמדדת מהאנך. רק מתחת לפנס היא אפס ואז הקוסינוס בחזקה שלישית שווה לאחד.');
 mark('normalized intensity hSquare radical enterH heightResult',point,'מעבירים תחילה את הקריאה היחסית לעוצמה בקנדלה לפי יחידות העקום. לבידוד הגובה כופלים בריבוע הגובה, מחלקים בהארה ומוציאים שורש חיובי.');
 mark('shift subAngle alphaA nearTrig nearAngle farTrig farAngle angleAgain opening',point,'בציור שבעמוד 19 המרחק האופקי מסומן באות l והגובה באות h. החישוב בטנגנס הפוך נובע מהמשולש שבציור. כאן מסמנים את המרחק האופקי באות d.');
 mark('midValue unitA numerator cosA unitLux symmetry four answerA lastGraph lastSum',point,'העוצמה בכיוון הקרן מתקבלת מכפל הקריאה בעקום בשטף באלפי לומן. מחשבים הארה מפנס אחד. במרכז מכפילים בארבע בהנחת הקו הרציף לכל הכיוונים.');
 mark('nearEq nearSingle twoNear farSingle twoFar addB sumB answerB',point,'לכל זוג בנקודה B מחשבים תרומת פנס יחיד בזווית המתאימה לו. כופלים כל תרומה בשתיים ומחברים. האות P בנוסחה היא נקודת החישוב.');
 mark('cube spread closeSpread centerSpread',point,'החזקה השלישית חלה על הקוסינוס כולו. התקדמות אופקית מפנס בגובה קבוע מגדילה את הזווית מהאנך ומקטינה את הגורם הזה.');
 mark('sameEta newP fluxNew',eta,'היעילות נשארת קבועה בהנחת הפתרון. לנורה בהספק אחר מחשבים את השטף החדש לפי אותה נוסחה.');
 mark('derive actualNew aPower subP thousand isolateP divide powerKeys powerResult',both,'בשורה העליונה P הוא הספק ובשורה התחתונה הוא סימון של נקודה. כופלים בהספק החדש, מחלקים באלף להתאמה לגרף ומכפילים בקריאה. לבסוף סוכמים ארבע תרומות זהות.');
 mark('proportion proportionValue checkP reason',both,'חלוקת ההארה החדשה בישנה מצמצמת את הגובה, גורם הזווית, מספר הגופים, הקריאה היחסית מהעקום והיעילות כאשר כולם קבועים. נשאר יחס ההספקים.');
}
