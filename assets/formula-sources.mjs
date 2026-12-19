import { springB21Proofs } from './formula-spring-b-2021.mjs?v=shok21';
import { summerA18Proofs } from './formula-summer-a-2018.mjs?v=hp736';
import { springA22Proofs } from './formula-spring-a-2022.mjs?v=max1';
import { springB22Proofs } from './formula-spring-b-2022.mjs?v=max1';
import { summerA22Proofs } from './formula-summer-a-2022.mjs?v=max1';
import { summerB22Proofs } from './formula-summer-b-2022.mjs?v=hp736';
import { springA23Proofs } from './formula-spring-a-2023.mjs?v=station11';
import { springB23Proofs } from './formula-spring-b-2023.mjs?v=max1';
import { summerA23Proofs } from './formula-summer-a-2023.mjs?v=demand3';
import { summerB23Proofs } from './formula-summer-b-2023.mjs?v=max1';
import { springA24Proofs } from './formula-spring-a-2024.mjs?v=max1';
import { springB24Proofs } from './formula-spring-b-2024.mjs?v=spring24B2';
import { summerA24Proofs } from './formula-summer-a-2024.mjs?v=demand3';
import { summerAR24Proofs } from './formula-summer-a-reform-2024.mjs?v=reform24a';
import { summerB24Proofs } from './formula-summer-b-2024.mjs?v=max1';
import { summerB24ReformProofs } from './formula-summer-b-reform-2024.mjs?v=max1';
import { springA25ReformProofs } from './formula-spring-a-reform-2025.mjs?v=max1';
import { springA25Proofs } from './formula-spring-a-2025.mjs?v=max1';
import { summerB26Proofs } from './formula-summer-b-2026.mjs?v=ip1';
import { summerA26Proofs } from './formula-summer-a-2026.mjs?v=max1';
import { springB26Proofs } from './formula-spring-b-2026.mjs?v=booklet1';
import { spring26Proofs } from './formula-spring-a-2026.mjs?v=max1';
import { summerBProofs } from './formula-summer-b-2025.mjs?v=max1';
import { summerAProofs } from "./formula-summer-a-2025.mjs?v=review25";
import { springBProofs } from './formula-spring-b-2025.mjs?v=hp736';
import { enableFormulaWindows } from './formula-window.mjs';

// Reviewed derivations only. The same steps serve the app and the no-JS reading pages.
const raw = String.raw;
const book = 'נוסחאון מה״ט, פברואר 2026, עמ׳ ';
const rules = 'תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), תקנה 6(א), עמ׳ 372–373';
const regular = '2025-spring-b-4', reform = '2025-spring-b-reform-4';
const eq = t => '<div class="tex-block">'+t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</div>';
const step = (heading, text, ...math) => '<li><strong>'+heading+'</strong><p>'+text+'</p>'+math.map(eq).join('')+'</li>';
const more = (title, body) => '<details class="formula-more"><summary>'+title+'</summary>'+body+'</details>';
const card = (source, steps, extra='') => '<div class="formula-proof"><div class="formula-ref">'+source+'</div><ol>'+steps+'</ol>'+extra+'</div>';

function voltageDrop(id) {
  const example = id===regular || id===reform;
  const alt = id===reform;
  const n = alt ? 3 : 4;
  const divisor = example ? n+raw`\cdot ` : '';
  const numbers = !example ? '' : step('בודקים את שני החלקים בשאלה',
    'המתח בין המופעים הוא 400 וולט. מציבים הספק פעיל בוואט והספק תגובתי בוואר. בחישוב ההתנגדות וההיגב כבר הבאנו בחשבון את '+n+' הכבלים במקביל, ולכן משתמשים בהספק של כל הקו. הערכים של ההתנגדות וההיגב מבוססים על הנחות הדוגמה. שומרים את כל הספרות עד לסיום החישוב.',
    raw`R=\frac{0.022\cdot `+(alt?'60':'80')+'}{'+n+raw`\cdot95}\approx0.004632\,\Omega`,
    raw`X=0.0016\,\Omega`,
    alt ? raw`\Delta U_a=\frac{276600\,R}{400}\approx3.2027\,V` : raw`\Delta U_a=\frac{276200\,R}{400}\approx3.1981\,V`,
    alt ? raw`\Delta U_r=\frac{125645\,X}{400}\approx0.5026\,V` : raw`\Delta U_r=\frac{126371\,X}{400}\approx0.5055\,V`,
    alt ? raw`\Delta U\approx3.7053\,V\approx3.71\,V` : raw`\Delta U\approx3.7036\,V\approx3.704\,V`);
  return card(book+'7 · ״מפל מתח בוולטים״ · תלת־פאזית · הספקי קטעים',
    step('קוראים את שתי העמודות באותה שורה',
      'בעמודה האקטיבית משתמשים בהספק הפעיל ובהתנגדות. בעמודה הריאקטיבית משתמשים בהספק התגובתי ובהיגב. מעל הטבלה כתוב שמחברים את שני המפלים.',
      raw`\Delta U_a=\frac{\rho}{A\,U_n}\sum_i P_i\,l_i`,
      raw`\Delta U_r=\frac{x_0}{1000\,U_n}\sum_i Q_i\,l_i`,
      raw`\Delta U=\Delta U_a+\Delta U_r`)+
    step('למה נעלם סימן הסכום?',
      'הסימן Σ מורה לחבר את התרומות של קטעי הקו. כשמחשבים קטע אחד נשאר איבר אחד בכל סכום. בשורה הבאה שני הסימונים של המתח מתייחסים לאותו מתח בין מופעים.',
      raw`\sum_i P_i l_i=P\,l`,raw`\sum_i Q_i l_i=Q\,l`,raw`U_n=U_L`)+
    step('מזהים את ההתנגדות ואת ההיגב',
      'למוליך אחד מקבלים את הביטויים הבאים. מחלקים את האורך במטרים באלף כי ההיגב נתון לקילומטר.'+
      (example?' כאן יש '+n+' מסלולים זהים במקביל. בחישוב משתמשים בערך השקול לכל מופע, ולכן מחלקים כל אחד משני הביטויים ב־'+n+'.':' בפיתוח למטה מוצג מסלול אחד. כשיש מסלולים במקביל מציבים בנוסחה המתקבלת את הערכים השקולים למופע.'),
      raw`R_1=\frac{\rho\,l}{A}\qquad X_1=\frac{x_0\,l}{1000}`,
      ...(example?['R=R_1/'+n+raw`\qquad X=X_1/`+n]:[]))+
    step('מחליפים כל ביטוי בסימון הקצר שלו',
      'מסדרים את הכפל כך שההספק והמתח יופיעו יחד. הסוגר שמתחת לכל ביטוי מראה מה מחליפים באות אחת.',
      raw`\Delta U_a=\frac{P}{U_L}\cdot\underbrace{\frac{\rho\,l}{`+divisor+raw`A}}_{R}=\frac{P\,R}{U_L}`,
      raw`\Delta U_r=\frac{Q}{U_L}\cdot\underbrace{\frac{x_0\,l}{`+divisor+raw`1000}}_{X}=\frac{Q\,X}{U_L}`)+
    step('מחברים שברים עם אותו מכנה',
      'שני החלקים מחולקים באותו מתח קווי. מחברים את המונים ומשאירים את המכנה פעם אחת. זהו הקירוב למפל המתח בקו תלת־מופעי מאוזן.',
      raw`\Delta U\approx\frac{P\,R}{U_L}+\frac{Q\,X}{U_L}`,
      raw`\boxed{\Delta U\approx\frac{P\,R+Q\,X}{U_L}}`)+numbers,
    more('למה לפעמים יש 2 או שורש 3 בנוסחה?',
      '<p>בעמ׳ 7, בשורות ״זרמי קטעים״, משווים את החלק האקטיבי עבור מסלול אחד. בחד־מופעי הזרם עובר בשני מוליכים, הלוך וחזור. בתלת־מופעי מאוזן מחשבים את ההפרש בין שתי פאזות בהפרש של 120 מעלות, ולכן מופיע שורש שלוש.</p>'+
      '<b>חד־מופעי, שני מוליכים זהים</b>'+eq(raw`\Delta U_a=\frac{2\rho I_a l}{A}`)+
      '<b>תלת־מופעי מאוזן</b>'+eq(raw`\Delta U_a=\frac{\sqrt3\,\rho I_a l}{A}=\sqrt3\,I_aR`)+
      '<p>כאן הזרם הפעיל הוא הרכיב שבכיוון המתח. כשעוברים להספק הכולל, שורש שלוש כבר נמצא בתוך ההספק ומצטמצם בהצבה.</p>'+
      eq(raw`I_a=I\cos\varphi`)+eq(raw`P=\sqrt3\,U_L I_a`)+eq(raw`I_a=\frac{P}{\sqrt3\,U_L}`)+
      eq(raw`\Delta U_a=\sqrt3\cdot\frac{P}{\sqrt3\,U_L}\cdot R=\frac{PR}{U_L}`)+
      '<p>אותו צמצום קורה גם בחלק הריאקטיבי. כשהתרומה שלו משמעותית צריך לכלול גם אותה.</p>'+
      eq(raw`Q=\sqrt3\,U_L I_r`)+eq(raw`\Delta U_r=\sqrt3\,I_r X=\frac{QX}{U_L}`)+
      '<small>'+book+'3, 6–7. עכבת הקו מופיעה גם בעמ׳ 13.</small>'));
}

const load = card('הגדרת מקדם בו־זמניות · נתוני קבוצת הצרכנים בשאלה',
  step('כמה היו צורכים אילו כולם פעלו יחד?','מכפילים את מספר הצרכנים בהספק של צרכן אחד.',raw`P_{\rm installed}=nP_1`)+
  step('איזה חלק פועל באותו זמן?','מכפילים במקדם הבו־זמניות של הקבוצה. למשל, מקדם של חצי נותן מחצית מההספק המותקן.',raw`P=k\cdot(nP_1)`));
const reactive = card(book+'6 · הספקים ומשולש ההספקים',
  step('מוצאים את הזווית','מקדם ההספק הוא הקוסינוס של הזווית במשולש ההספקים. כדי לחזור לזווית משתמשים בקוסינוס הפוך.',raw`\mathrm{PF}=\cos\varphi`,raw`\varphi=\cos^{-1}(\mathrm{PF})`)+
  step('למה דווקא טנגנס?','הניצב שמול הזווית הוא ההספק התגובתי. הניצב שלידה הוא ההספק הפעיל. טנגנס הוא היחס ביניהם.',raw`\tan\varphi=\frac{Q}{P}`)+
  step('מבודדים את ההספק התגובתי','כופלים בהספק הפעיל ומציבים את הזווית. הביטוי עם קוסינוס הפוך נותן את הגודל. בעומס השראתי הסימן חיובי ובעומס קיבולי שלילי.',raw`Q=P\tan\varphi`,raw`Q=P\tan(\cos^{-1}\mathrm{PF})`));
const power = card(book+'3 ו־6 · הספק מרוכב',
  step('שני רכיבים מאונכים','ההספק הפעיל נמצא בציר האופקי. ההספק התגובתי נמצא בציר האנכי, ולכן מסמנים אותו בעזרת היחידה המדומה.',raw`\underline S=P+jQ`)+
  step('איך מוצאים את הגודל?','מחברים בנפרד את כל ההספקים הפעילים ואת כל התגובתיים עם הסימנים שלהם. גודל ההספק המדומה הוא אורך היתר במשולש, לפי פיתגורס.',raw`|S|^2=P^2+Q^2`,raw`|S|=\sqrt{P^2+Q^2}`));
const current = card(book+'3 · הספק למופע והקשר בין מתח מופעי למתח קווי',
  step('מתחילים ממופע אחד','נייצג את המערכת המאוזנת בכוכב. בכל מופע גודל ההספק המדומה הוא מתח המופע כפול זרם הקו. בשלושה מופעים מכפילים בשלוש.',raw`|S|=3U_{ph}I`)+
  step('עוברים למתח בין המופעים','מציבים את מתח המופע באמצעות מתח הקו. שלוש חלקי שורש שלוש שווה לשורש שלוש.',raw`U_{ph}=\frac{U_L}{\sqrt3}`,raw`|S|=3\frac{U_L}{\sqrt3}I=\sqrt3\,U_L I`)+
  step('מבודדים את הזרם','מחלקים את שני האגפים באותו גורם. כדי לקבל אמפר מציבים את ההספק בוולט־אמפר ואת המתח בוולט. אם ההספק נתון בקילו־וולט־אמפר מכפילים אותו באלף.',raw`I=\frac{|S|}{\sqrt3\,U_L}`));
const percent = card(book+'6 · מפל מתח באחוזים',
  step('איזה חלק מהמתח אבד בקו?','מחלקים את מפל המתח במתח הייחוס. שני המתחים נמדדים בוולט ולכן היחידות מצטמצמות.',raw`\frac{\Delta U}{U_L}`)+
  step('ממירים לאחוזים','כופלים במאה. בכיוון ההפוך, כדי לקבל את המפל המותר בוולטים, מחלקים במאה וכופלים במתח הקו.',raw`\Delta U_{\%}=\frac{\Delta U}{U_L}\cdot100`,raw`\Delta U_{\rm lim}=U_L\frac{\Delta U_{\%,\rm lim}}{100}`));
const resistance = card(book+'6–7 · התנגדות סגולית ומפל מתח אקטיבי',
  step('מתחילים ממוליך אחד','מעמ׳ 7 אפשר לזהות את התנגדות המוליך בגורם שמכפיל את הזרם הפעיל. קו ארוך יותר מתנגד יותר לזרם. חתך גדול יותר מקטין את ההתנגדות.',raw`R_1=\frac{\rho L}{A}`)+
  step('מחברים מסלולים זהים במקביל','שטחי החתך של אותו מופע מצטרפים. מכפילים את החתך של מוליך אחד במספר המסלולים. מודדים את אורך המסלול במטרים. כאן נסמן את מספר המסלולים באות n ואת שטח החתך באות A.',raw`A_{\rm total}=nA`,raw`R=\frac{\rho L}{nA}`));
const reactance = card(book+'13 · קו הולכה, וגם עמ׳ 7 · מפל מתח ריאקטיבי',
  step('מתאימים את יחידת האורך','ההיגב ליחידת אורך נתון באוהם לקילומטר. ממירים מטרים לקילומטרים וכופלים בהיגב לקילומטר.',raw`L_{\rm km}=\frac{L_{\rm m}}{1000}`,raw`X_1=x_0 L_{\rm km}`)+
  step('עוברים לכל המסלולים','נסמן את מספר המסלולים באות n. בקירוב של התרגיל המסלולים זהים, הזרם מתחלק שווה בשווה ומזניחים השפעה הדדית. לכן מחלקים במספר המסלולים המקבילים.',raw`X=\frac{X_1}{n}=\frac{x_0 L_{\rm km}}{n}`));
function cable(id) {
  const [n,t,g] = id===regular ? ['n','C_1','C_4'] : ['m','C_T','C_g'];
  const factors = [n,t,g].join(raw`\cdot `);
  return card(rules+' · מוליכים במקביל בתקנה 8(א), עמ׳ 374–375',
    step('מה נותנת טבלת ההעמסה?','טבלה 90.4 בעמ׳ 392 נותנת זרם מותר לכבל אחד בתנאי הייחוס. כדי להתאים אותו לטמפרטורה ולקיבוץ מכפילים בשני המקדמים. הם נלקחים מטבלה 1 בעמ׳ 380 ומטבלה 4 בעמ׳ 382.',"I'_{z,1}=I_z"+t+g)+
    step('כמה יכול לשאת כל הקו?','כאשר הזרם מתחלק שווה בשווה בין כבלים זהים, כופלים במספר הכבלים שבאותה הזנה.',"I'_z=I_z"+raw`\cdot `+factors)+
    step('איך חוזרים לערך שצריך לחפש בטבלה?','הזרם המותר לאחר התיקון צריך להספיק לכיוון המבטח. מחלקים את שני האגפים במספר הכבלים ובמקדמים. כולם חיוביים ולכן כיוון האי־שוויון נשמר.',"I_n\\le I'_z",raw`I_n\le I_z\cdot `+factors,raw`I_z\ge\frac{I_n}{`+factors+'}'));
}
const protection = card(rules,
  step('בודקים שהמבטח מתאים גם לעומס וגם לקו','זרם העבודה צריך להיות לכל היותר הזרם הנקוב של המבטח או הערך שכוון בו. ערך זה צריך להיות לכל היותר הזרם המותר בקו אחרי התיקונים.',raw`I_b\le I_n\le I'_z`)+
  step('בודקים גם את זרם השימוט','המקדם 1.45 מופיע בתנאי השני בתקנה. את זרם השימוט מוצאים בנפרד לפי סוג המבטח בטבלה בעמ׳ 373.',raw`I_2\le1.45 I'_z`));
const trip = card(rules,
  step('קוראים את השורה של המפסק','בטבלה בעמ׳ 373 בוחרים בשורה של מפסק אוטומטי הניתן לכוונון. עבורו מחשבים את זרם השימוט לפי הכיוון שנבחר.',raw`I_2=1.3 I_n`)+
  step('משווים לגבול שבתקנה','המקדם 1.45 מגיע מתנאי ההגנה בעמ׳ 372. כופלים אותו בזרם המותר לאחר התיקונים. שני המקדמים מתייחסים לזרמים שונים.',raw`I_2\le1.45 I'_z`,raw`1.3 I_n\le1.45 I'_z`));
const area = card(book+'7 · בידוד שטח החתך מתוך מגבלת מפל המתח בתרגיל',
  step('מציבים את ההתנגדות','המפל צריך להיות קטן מארבעה וולט. מציבים את התנגדות המסלולים המקבילים וכופלים במתח החיובי.',raw`\frac{PR+QX}{U}<4`,raw`\frac{P\rho L}{ma}+QX<4U`)+
  step('משאירים את החתך לבד','מחסרים את תרומת ההיגב. כאן האגף הימני חיובי, ולכן אפשר לכפול בחתך ולחלק בגורם שנשאר.',raw`\frac{P\rho L}{ma}<4U-QX`,raw`P\rho L<ma(4U-QX)`,raw`a>\frac{P\rho L}{m(4U-QX)}`));
const contact = card('הסקה מתרשים שתי ההזנות בשאלה · סעיף ג׳',
  step('עוקבים אחרי הזרם כשהזנה אחת פועלת','בכל רגע רק מגען אחד מחובר ללוח. כל מגען צריך להיות מסוגל להעביר לבדו את כל זרם העבודה בתנאי השימוש המתאימים.',raw`I_{e,K1}\ge I_b`,raw`I_{e,K2}\ge I_b`));
const phase = card(book+'3 · מתחים שלובים במערכת סימטרית',
  step('למה שורש שלוש?','מתח בין שתי פאזות הוא הפרש של שני וקטורים שווים בגודלם בזווית של 120 מעלות. לפי משפט הקוסינוסים מתקבל פי שלושה בריבוע המתח.',raw`U_L^2=2U_{ph}^2(1-\cos120^\circ)`,raw`U_L^2=3U_{ph}^2`)+
  step('מוציאים שורש ומחלקים','עובדים עם גודל המתח ולכן לוקחים את השורש החיובי.',raw`U_L=\sqrt3\,U_{ph}`,raw`U_{ph}=\frac{U_L}{\sqrt3}`));

// Ignore only presentation differences in the bank's TeX. Restrict worked
// numbers, component choices and nonstandard symbols to the matching paper.
function key(tex) {
  return tex.replace(/\\textcolor\{#[\da-f]{6}\}\{((?:[^{}]|\{[^{}]*\})*)\}/gi,'$1')
    .replace(/\\(?:cdot|,)|\s/g,'').replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&');
}
const springB = springBProofs({key, book, rules, card, step, phase, current, percent, voltageDrop});
const summerA = summerAProofs({key, book, rules, card, step, current, phase});
const summerB = summerBProofs({key, book, rules, card, step, current, phase, percent});

const spring26 = spring26Proofs({key, book, rules, card, step, phase, more, voltageDrop});
const springB26 = springB26Proofs({key, book, rules, card, step, phase, current, percent, more, voltageDrop});
const summerA26 = summerA26Proofs({key, book, rules, card, step, phase, current, percent, more, voltageDrop});
const summerB26 = summerB26Proofs({key, book, rules, card, step, phase, current, percent, more, voltageDrop});
const springA25 = springA25Proofs({key, book, rules, card, step, phase, current, percent, more, voltageDrop});
const springA25Reform = springA25ReformProofs({key, book, rules, card, step, phase, current, percent, more, voltageDrop});
const springB21 = springB21Proofs({key, card, step});
const summerA18 = summerA18Proofs({key, card, step});
const springA22 = springA22Proofs({key, book, rules, card, step});
const springB22 = springB22Proofs({key, book, rules, card, step});
const summerA22 = summerA22Proofs({key, book, rules, card, step});
const summerB22 = summerB22Proofs({key, book, rules, card, step});
const springA23 = springA23Proofs({key, book, rules, card, step});
const springB23 = springB23Proofs({key, book, rules, card, step});
const summerA23 = summerA23Proofs({key, book, rules, card, step});
const summerB23 = summerB23Proofs({key, book, rules, card, step});
const springA24 = springA24Proofs({key, book, rules, card, step});
const springB24 = springB24Proofs({key, book, rules, card, step});
const summerA24 = summerA24Proofs({key, book, rules, card, step});
const summerAR24 = summerAR24Proofs({key, book, rules, card, step});
const summerB24 = summerB24Proofs({key, book, rules, card, step});
const summerB24Reform = summerB24ReformProofs({key, book, rules, card, step, phase, current, percent, more, voltageDrop});

function proof(tex,id) {
  const k=key(tex);
  const reviewed = springB.get(id)?.get(k) ?? summerA.get(id)?.get(k) ?? summerB.get(id)?.get(k) ?? spring26.get(id)?.get(k) ?? springB26.get(id)?.get(k) ?? summerA26.get(id)?.get(k) ?? summerB26.get(id)?.get(k) ?? springA25.get(id)?.get(k) ?? springA25Reform.get(id)?.get(k) ?? summerB24Reform.get(id)?.get(k) ?? summerB24.get(id)?.get(k) ?? summerAR24.get(id)?.get(k) ?? summerA24.get(id)?.get(k) ?? springB24.get(id)?.get(k) ?? springA24.get(id)?.get(k) ?? summerB23.get(id)?.get(k) ?? summerA23.get(id)?.get(k) ?? springB23.get(id)?.get(k) ?? springA23.get(id)?.get(k) ?? summerB22.get(id)?.get(k) ?? summerA22.get(id)?.get(k) ?? springB22.get(id)?.get(k) ?? springA22.get(id)?.get(k) ?? springB21.get(id)?.get(k) ?? summerA18.get(id)?.get(k);
  if (reviewed) return reviewed;
  const local=id===regular || id===reform;
  if (/^\\DeltaU(?:_\{(?:AB|CD)\})?(?:\\approx|\\simeq|=)\\frac\{P(?:_\{AB\})?R\+Q(?:_\{AB\})?X\}\{U(?:_[Ln])?\}$/.test(k)) return voltageDrop(id);
  if (/^P=nP_(?:1|u|\{(?:unit|\\rmunit)\})k$/.test(k)) return load;
  if (/^Q=P\\tan(?:\(\\cos\^\{-1\}(?:\\mathrm\{PF\}|c|\\cos\\varphi)\)|\\varphi)$/.test(k)) return reactive;
  if (/^I_[bBn]=\\frac\{(?:\|S(?:_\\Sigma)?\||S_n|S)\}\{\\sqrt3U(?:_[Ln])?\}$/.test(k)) return current;
  if (/^U_(?:\{ph\}|f)=\\frac\{U(?:_L)?\}\{\\sqrt3\}$/.test(k)) return phase;
  if (/^I_[bB]\\leI_n\\leI(?:_z\^\\prime|'_z)$/.test(k)) return protection;
  if (k.startsWith(raw`R=\frac{\rhol}{nF}=`)) return resistance;
  if (k.startsWith(raw`X=\frac{x_0l_{km}}{n}=`)) return reactance;
  if (!local) return '';
  if (k.startsWith(raw`P=nP_{\rmunit}k=`)) return load;
  if (k==='S=P+jQ' || k===raw`S=\sqrt{P_\Sigma^2+Q_\Sigma^2}`) return power;
  if (k.startsWith(raw`I_b=\frac{S}{\sqrt3U}=`)) return current;
  if ((k.startsWith('I_{z,') && k.includes(raw`\frac{I_n}`)) || k.startsWith(raw`I_z^\prime=n`) || (id===reform && k.startsWith(raw`I_z^\prime=3224`))) return cable(id);
  if (k.startsWith('I_2=1.3I_n')) return trip;
  if (k.startsWith(raw`\DeltaU_{\rmlimit}`) || /^\\DeltaU_\{\\%\}=/.test(k)) return percent;
  if (k.startsWith(raw`R=\frac{\rho`)) return resistance;
  if (k.startsWith(raw`X=\frac{x_0`)) return reactance;
  if (k.startsWith(raw`a>\frac{P\rho`)) return area;
  if (k.startsWith('I_{e,K1}') && k.includes(raw`\geI`)) return contact;
  return '';
}

export function formulaHelp(tex,id,summaryMath='') {
  const body=proof(tex,id);
  return body ? '<details class="formula-help"><summary>'+summaryMath+
    '<span class="formula-label">מאיפה הגיעה הנוסחה?</span></summary>'+body+'</details>' : '';
}

// Static pages work with JavaScript disabled. The formula itself is the disclosure.
export function readingFormulas(html,id) {
  return html.replace(/<div class="tex-block">([^<]+)<\/div>/g, (all,tex) =>
    formulaHelp(tex,id,'<span class="tex-block">'+tex+'</span>') || all);
}

// In the app, keep the original math outside the summary so a number can
// still open its own dialog without toggling the formula. Run before KaTeX.
export function attachFormulaSources(container,id) {
  for (const line of container.querySelectorAll('.bank-answer .tex-block')) {
    if (line.closest('.formula-help,.formula-row,.formula-window') || line.nextElementSibling?.matches('.formula-help')) continue;
    const html=formulaHelp(line.textContent,id);
    if (!html) continue;
    line.insertAdjacentHTML('afterend',html);
  }
  enableFormulaWindows(container);
}
