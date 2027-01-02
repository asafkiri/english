import {registerSummerA24Reform} from './r24a/booklet.mjs';
// Printed notation from the February 2026 booklet, followed by the change of
// variables used in this particular solution. Keys are phase IDs, never times.
import {register as spring22a1} from './a22/book1.mjs';
import {register as spring22a2} from './a22/book2.mjs';
import {register as spring22a3} from './a22/book3.mjs';
import {register as spring22a4} from './a22/book4.mjs';
import {register as spring22a5} from './a22/book5.mjs';
import {register as spring22a6} from './a22/book6.mjs';
import {register as spring22a7} from './a22/book7.mjs';
import {register as spring22a8} from './a22/book8.mjs';
import {register as spring22b1} from './b22/book1.mjs';
import {register as spring22b2} from './b22/book2.mjs';
import {register as spring22b3} from './b22/book3.mjs';
import {register as spring22b4} from './b22/book4.mjs';
import {register as spring22b5} from './b22/book5.mjs';
import {register as spring22b6} from './b22/book6.mjs';
import {register as spring22b7} from './b22/book7.mjs';
import {register as spring22b8} from './b22/book8.mjs';
import {register as summer22a1} from './sa22/book1.mjs';
import {register as summer22b1} from './sb22/book1.mjs';
import {register as summer22a2} from './sa22/book2.mjs';
import {register as summer22b2} from './sb22/book2.mjs';
import {register as summer22a3} from './sa22/book3.mjs';
import {register as summer22b3} from './sb22/book3.mjs';
import {register as summer22a4} from './sa22/book4.mjs';
import {register as summer22b4} from './sb22/book4.mjs';
import {register as summer22a5} from './sa22/book5.mjs';
import {register as summer22b5} from './sb22/book5.mjs';
import {register as summer22a6} from './sa22/book6.mjs';
import {register as summer22b6} from './sb22/book6.mjs';
import {register as summer22a7} from './sa22/book7.mjs';
import {register as summer22b7} from './sb22/book7.mjs';
import {register as summer22a8} from './sa22/book8.mjs';
import {register as summer22b8} from './sb22/book8.mjs';
import {register as spring23a1} from './a23/book1.mjs';
import {register as spring23a2} from './a23/book2.mjs';
import {register as spring23a3} from './a23/book3.mjs';
import {register as spring23a4} from './a23/book4.mjs';
import {register as spring23a5} from './a23/book5.mjs';
import {register as spring23a6} from './a23/book6.mjs';
import {register as spring23a7} from './a23/book7.mjs';
import {register as spring23a8} from './a23/book8.mjs?v=2';
import {register as summer23a1} from './sa23/book1.mjs';
import {register as summer23a2} from './sa23/book2.mjs';
import {register as summer23a3} from './sa23/book3.mjs';
import {register as summer23a4} from './sa23/book4.mjs';
import {register as summer23a5} from './sa23/book5.mjs';
import {register as summer23a6} from './sa23/book6.mjs';
import {register as summer23a7} from './sa23/book7.mjs?v=3';
import {register as summer23a8} from './sa23/book8.mjs';
import {register as summer23b1} from './sb23/book1.mjs';
import {register as summer23b2} from './sb23/book2.mjs';
import {register as summer23b3} from './sb23/book3.mjs';
import {register as summer23b4} from './sb23/book4.mjs';
import {register as summer23b5} from './sb23/book5.mjs';
import {register as summer23b6} from './sb23/book6.mjs?v=2';
import {register as summer23b7} from './sb23/book7.mjs';
import {register as summer23b8} from './sb23/book8.mjs';
import {register as spring23b1} from './b23/book1.mjs';
import {register as spring23b2} from './b23/book2.mjs';
import {register as spring23b3} from './b23/book3.mjs';
import {register as spring23b4} from './b23/book4.mjs';
import {register as spring23b5} from './b23/book5.mjs';
import {register as spring23b6} from './b23/book6.mjs';
import {register as spring23b7} from './b23/book7.mjs';
import {register as spring23b8} from './b23/book8.mjs';
import {register as spring24a1} from './a24/book1.mjs';
import {register as spring24a2} from './a24/book2.mjs';
import {register as spring24a3} from './a24/book3.mjs';
import {register as spring24a4} from './a24/book4.mjs';
import {register as spring24a5} from './a24/book5.mjs';
import {register as spring24a6} from './a24/book6.mjs';
import {register as spring24a7} from './a24/book7.mjs';
import {register as spring24a8} from './a24/book8.mjs';
import {register as spring24a9} from './a24/book9.mjs';
import {register as spring24b1} from './b24/book1.mjs';
import {register as spring24b2} from './b24/book2.mjs';
import {register as spring24b3} from './b24/book3.mjs';
import {register as spring24b4} from './b24/book4.mjs';
import {register as spring24b5} from './b24/book5.mjs';
import {register as spring24b6} from './b24/book6.mjs';
import {register as spring24b7} from './b24/book7.mjs';
import {register as spring24b8} from './b24/book8.mjs';
import {register as spring24b9} from './b24/book9.mjs';
const entries=new Map();
const r=String.raw;
function link(paper,phases,page,tex,detail){
 for(const phase of phases.split(' ')){
  const key=paper+'/'+phase;
  if(entries.has(key))throw new Error('Duplicate booklet step '+key);
  entries.set(key,{page,tex,detail});
 }
}
export const bookletStep=(id,phase)=>entries.get(id+'/'+phase);
export const bookletKeys=()=>entries.keys();

// Summer B 2026 Q4 · display the printed line above the shared worked steps.
link('2026-summer-b-4','s ssub sresult',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'לגודל ההספק המדומה בוחרים בשבר עם ההספק הפעיל.');
link('2026-summer-b-4','xg xgsub xgresult',12,r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'בהזנחת ההתנגדות משתמשים ב־12% כאומדן להיגב באחוזים.');
link('2026-summer-b-4','reflect reflectsub reflectresult extreflect',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'המתח בצד המבוקש מחולק במתח בצד המקורי. מעלים את כל היחס בריבוע.');
link('2026-summer-b-4','xt1 xt1result xt3 xt3sub',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'בוחרים במתח הנקוב בצד החישוב ובהספק הנקוב של השנאי המסוים.');
link('2026-summer-b-4','pure xt3result',12,r`Z_{TR}=jX_{TR}`,'בהזנחת ההתנגדות נשאר רק הרכיב ההשראתי.');
link('2026-summer-b-4','lineR',13,r`R_l=r_0\cdot l`,'ההתנגדות לקילומטר מוכפלת באורך בקילומטרים.');
link('2026-summer-b-4','lineX',13,r`X_l=x_0\cdot l`,'ההיגב לקילומטר מוכפל באורך בקילומטרים.');
link('2026-summer-b-4','lineZ directvalues viavalues',13,r`Z_l=R_l+jX_l`,'מחברים התנגדות והיגב כמספר מרוכב.');
link('2026-summer-b-4','max iksub ik hv hvresult maxclosed ikclosed sumD extcurrent extresult',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'המקדם 1.1 מופיע פעם אחת. במכנה מציבים את גודל העכבה.');
link('2026-summer-b-4','peak peaksub shock',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'מקדם ההלם נקבע מטבלת היחס בין ההתנגדות להיגב באותו עמוד.');
link('2026-summer-b-4','full add instant expression zero atzero cancel answer-b',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}\end{aligned}`,'שני הרכיבים מחושבים באותו זמן. מניחים זרם זניח לפני הקצר.');
link('2026-summer-b-4','periodic omega expand turn periodiccalculate periodicresult',11,r`i_p=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'הזווית שהצטברה ברדיאנים מוכפלת בגורם ההמרה למעלות.');
link('2026-summer-b-4','aperiodic decaycalc aperiodicresult',11,r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`,'שומרים על סימן המינוס ועל היחידות הזהות של הזמן וקבוע הזמן.');
link('2026-summer-b-4','tau tausub',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'כאשר ההיגב ידוע משתמשים בשוויון האחרון. קבוע הזמן מתקבל בשניות.');
link('2026-summer-b-4','ratio ratioresult',21,r`K=\frac{U_1}{U_2}`,'יחס המתחים הנקובים בדרגה אפס.');
link('2026-summer-b-4','convert convert2 id idresult',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מבודדים את גודל ההספק המדומה מתוך השוויון האחרון ומשווים בין שני צדי השנאי האידיאלי.');

// Instantaneous current. The angle in the sine is expressed in degrees.
const tau=r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`;
const fault='2026-spring-b-5';
link(fault,'192 207 216 226',12,r`X_s=\frac{U_n^2}{S_k}`,'מציבים את המתח השלוב בצד הנמוך ואת הספק הקצר של הרשת בוולט־אמפר.');
link(fault,'237 244 254 258',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'במונה מציבים 6. הגורם 100 שבמכנה ממיר אחוזים לשבר.');
link(fault,'261 264',12,r`R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}`,'הרכיב הפעיל של מתח הקצר הוא אחוז אחד. מציבים 1 במונה.');
link(fault,'267 276 285',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'גודל העכבה הוא היתר במשולש העכבות. שני הריבועים נמצאים תחת השורש.');
link(fault,'288 362 367 463 466',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'רכיב ההתנגדות ממשי וההיגב מוכפל ביחידה המדומה.');
link(fault,'81 291 296 303 373 381 452 470 473 1043',13,r`Z_l=R_l+jX_l`,'היגב קו אחד נתון ישירות. התנגדות הקו נמצאת בעזרת נתוני המסלול.');
link(fault,'506 514 527 539 650 1007',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'במכנה מציבים את גודל עכבת המסלול. מקדם המתח מופיע פעם אחת במונה.');
link(fault,'602 610 621 1054',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'לא נתונה תרומת מנועים. משתמשים בזרם היעיל ובמקדם ההלם של המסלול הסגור.');
link(fault,'835 977 989 1021 1079',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}\end{aligned}`,'שני הרכיבים שייכים לאותו מופע ולאותו רגע. מחברים אותם עם הסימנים שלהם.');
link(fault,'869 872 1011',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'מציבים את ההיגב וההתנגדות של אותו מסלול, באותה יחידת מידה.');
link(fault,'840 876 882 888 897 1013',11,r`i_p=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'ממירים את זווית הזמן למעלות לפני חיבור זווית ההתחלה וחיסור זווית העכבה.');
link(fault,'845 904 912 921 935 941 947 960 969 1015',11,r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`,'הסימן שלפני השורש והסימן של המעריך ממלאים תפקידים שונים.');
const zt=r`Z_{TR}=\frac{U_{k\%}\,U_n^2}{100\,S_n}`;
const rt=r`R_{TR}=\frac{\Delta P_{\rm Cu}\,U_n^2}{S_n^2}`;
link('2026-spring-a-6','i-load i-sub i-total',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'כשידוע ההספק המדומה, מציבים אותו בביטוי הימני.');
link('2026-spring-a-6','sk sk-sub sk-result',12,r`S_K=\sqrt3\cdot U_K\cdot I_K`,'כדי למצוא זרם מחלקים את הספק הקצר בשורש שלוש ובמתח השלוב.');
link('2026-spring-a-6','xa grid-z grid-sub grid-result',12,r`X_s=\frac{U_n^2}{S_k}`,'משתמשים במתח הנקוב של הצד שאליו מיוחסת העכבה.');
link('2026-spring-a-6','maximum ia-sub ia-result ikb ib-sub ib-value ikc ic-value',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'במכנה מציבים את גודל עכבת המסלול. מקדם המתח מופיע פעם אחת במונה.');
link('2026-spring-a-6','tx-z tx-sub tx-result',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מציבים 6 במונה לפי מתח הקצר באחוזים. במכנה 100 וההספק הנקוב בוולט־אמפר.');
link('2026-spring-a-6','losses copper rt rt-result',12,r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,'הפסדי הנחושת בוואט. מעלים את מלוא ההספק הנקוב בריבוע.');
link('2026-spring-a-6','xt-setup xt-sub xt',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'שני הערכים באותן יחידות. כל ההפרש מתחת לשורש.');
link('2026-spring-a-6','tx-complex',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'מציבים את ההתנגדות וההיגב בנפרד.');
link('2026-spring-a-6','rc rc-one rc-sub rc-value',8,r`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`,'במוליך אחד יש קטע יחיד באורך 85 מטר, והחתך קבוע.');
link('2026-spring-a-6','xc xc-units xc-value',13,r`X_l=x_0\cdot l`,'ההיגב נתון לקילומטר. מציבים אורך בקילומטרים.');
link('2026-spring-a-6','cable-one parallel-z parallel-sub cable-value',13,r`Z_l=R_l+jX_l`,'מתחילים מעכבת כבל אחד ואז משלבים את המסלולים לפי חוקי החיבור במקביל.');
link('2026-spring-a-6','zb zb-components zb-abs zb-result sum-z sum-components zc',8,r`Z_{\Sigma}=R_{\Sigma}+jX_{\Sigma}`,'סוכמים בנפרד התנגדויות והיגבים לאורך המסלול.');
link('2026-spring-a-6','shock shock-sub shock-round shock-result peak-full recap-peak',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'הזרם היעיל מחושב בנקודת הקצר. מקדם ההלם נלקח מהטבלה באותו עמוד.');
link('2026-spring-a-6','force-formula length force-sub force answer-d',14,r`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,'מציבים זרם הלם בקילו־אמפר ואורכים בסנטימטרים.');
link('2026-spring-b-3','196',6,r`\rho_{cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'בקטע CD מצוינת נחושת בצילום. המעריך מינוס אחת מסמן ערך הופכי.');
link('2026-spring-b-3','205',6,r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'ההתנגדות הסגולית הנתונה בשאלון מתאימה לחמרן. לפיה מניחים את החומר של BC.');
link('2026-spring-b-3','268 282 293 310 314 320 323 625',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'בכל קטע יש אורך אחד במטרים. משתמשים בחתך הכולל של גידי אותו מופע.');
link('2026-spring-b-3','274 300 329 334 336 338',13,r`X_l=x_0\cdot l`,'כופלים באורך בקילומטרים. את ההיגב של כבל יחיד מחלקים במספר הכבלים המקבילים.');
link('2026-spring-b-3','344 360 372 376 379 383 387 631',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'לכל קטע מציבים את הזרם שעובר בו ואת רכיבי העכבה של אותו קטע.');
link('2026-spring-b-3','479',12,r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,'מציבים את הפסדי הנחושת בוואט ואת ההספק הנקוב בוולט־אמפר. המתח הנקוב בצד המשני הוא 400 וולט.');
link('2026-spring-b-3','458 494 503',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מתח הקצר הוא 6%. מציבים 6 במונה כי 100 במכנה.');
link('2026-spring-b-3','510',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'מוציאים שורש מכל ההפרש בין ריבוע גודל העכבה לריבוע ההתנגדות.');
link('2026-spring-b-3','515 523 530',21,r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))\end{gathered}`,'משתמשים בצורה עם זרם העומס בפועל ומקדם ההספק.');
link('2026-spring-b-3','450 536 540 546 558 580 589 593 607 610',21,r`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`,'מתח הדרגה במונה באגף השמאלי. מחלקים את מתח ההזנה בפועל ביחס ההשנאה כדי לקבל את מתח הריקם.');
link('2026-spring-b-3','709',9,r`P_\Sigma=P_{l1}=\sqrt3\cdot U\cdot I_{a1}`,'במערכת תלת־מופעית מאוזנת משתמשים במתח השלוב וברכיב הפעיל של זרם הקו.');
link('2026-spring-b-3','712',6,r`I_a=I\cdot\cos\varphi^\circ`,'מקדם ההספק מקשר בין הרכיב הפעיל לזרם המלא.');
link('2026-spring-b-3','717 720',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים את ההספק הפעיל ואת המתח המתאים לכל מצב ומשווים את הזרמים.');
link('2026-spring-b-3','724 731 736 740 744 754 763 774 799 803',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'מחשבים את היחס בין הפסדי אותם מוליכים בשני מצבים. ההתנגדות נשארת קבועה.');
link('2026-spring-b-3','749',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בעכבה קבועה משתמשים בביטוי הימני. הזרם משתנה ביחס ישר למתח.');
link('2026-spring-a-8','thermal thermal-sub',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'הקשר התרמי בעמ׳ 14 מופיע בפרק פסי צבירה. לכבל משתמשים בתקנה 10(א), עמ׳ 375–376, גם לבחירת מקדם החומר והבידוד. שטח החתך מסומן כאן S.');
const shock=r`I_{\rm shok}=\sqrt2\,I_{K\Sigma}\,K_{\rm shok}`;
// Transformer ratio and correction of the power factor.
const tap=r`K_x=\frac{U_1(1\pm\frac{n\,a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`;
link('2026-summer-a-8','ratio divide calculate selection',21,tap,'בהנחה שמתח ההזנה בפועל קבוע ומזניחים את מפל המתח בשנאי, הגדלת מתח הדרגה הנקוב בצד הראשוני מקטינה את המתח המשני.');
const discharge=r`R=-\frac{t}{C\ln\left(\frac{U_C}{U_0}\right)}`;
link('2026-spring-a-2','log resistor',16,discharge,'בתוך הלוגריתם הטבעי מחלקים את מתח הסיום במתח ההתחלתי. המינוס נשאר לפני השבר.');
link('2026-summer-b-8','formula sub max',16,discharge,'מתח הסיום המסומן בנוסחאון באות C מסומן בפתרון באות f. שניהם מתייחסים ל־50 וולט.');
link('2026-summer-a-1','voltage line phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מתח המקור סימטרי. מבודדים את מתח המופע על ידי חלוקה בשורש שלוש.');
link('2026-summer-a-1','angles',3,r`U_{phA}\angle0^\circ,\ U_{phB}\angle{-120^\circ},\ U_{phC}\angle120^\circ`,'הסדר החיובי מתחיל במופע הראשון בזווית אפס.');
link('2026-summer-a-1','formula current1 current2 current3 impedance z1 z2 z3',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בעמ׳ 3 המנה האמצעית נותנת את גודל הזרם מהספק מדומה. בשוויון האחרון מבודדים את העכבה ומשתמשים גם בזוויות.');
link('2026-summer-a-1','pf-angle lagging angle1 angle2 angle3 lag',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'הפיגור נמדד ביחס למתח של כל ענף. כדי לעבור לייחוס המשותף מחסרים את הפיגור מזווית המופע.');
link('2026-summer-a-1','sum sum-rect answer-a',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'החץ החוזר מ־N2 אל N1 שווה לסכום המרוכב של שלושת זרמי המופעים.');
link('2026-summer-a-1','millman sub-u numerator numerator-sum denominator denominator-value neutral neutral-result meaning answer-b',4,r`\overline U_N=\frac{\frac{U_{phA}}{Z_A}+\frac{U_{phB}}{Z_B}+\frac{U_{phC}}{Z_C}}{\frac1{\overline Z_A}+\frac1{\overline Z_B}+\frac1{\overline Z_C}}`,'סעיף 1.2. במונה ובמכנה מציבים ערכים מרוכבים. כל מנה במונה היא זרם מהמצב התקין.');
link('2026-summer-a-1','shift shift2 shift3',4,r`\begin{aligned}I_{l2}=I_{phB}&=\frac{\overline U_{phB}-\overline U_N}{Z_B}\\ I_{l3}=I_{phC}&=\frac{\overline U_{phC}-\overline U_N}{Z_C}\end{aligned}`,'המונה בנוסחת הזרם נותן את המתח על העומס לאחר הנתק.');
link('2026-summer-a-1','conjugate first-power next-power last-power',6,r`S=U\cdot I^*`,'מצמידים את הזרם בלבד. כופלים וממירים לקילו־וולט־אמפר.');
link('2026-summer-a-1','power pq',4,r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\&\quad+U_{phC}\cdot I_{phC}^*\end{aligned}`,'כל אחד מהאיברים הוא הספק מרוכב של מופע אחד.');
link('2026-summer-a-1','target second-term compensation per-cap',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'בוחרים את הזווית של כלל העומסים ואת הזווית המתאימה ליעד 0.93.');
link('2026-summer-a-1','cap-formula cap-units cap-sub answer-c',16,r`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}`,'במונה הספק הסוללה כולה בוואר. בכוכב מציבים את מתח המופע על כל קבל.');
link('2026-summer-a-1','connections ratio delta-sub delta-answer over compare answer-d ask-e',16,r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,'מציבים מתח שלוב במשולש. את גודל ההספק שמספקת הסוללה מחסרים מזה של העומסים.');
link('2026-summer-a-5','polar equal angle tangent q-keys q-row1',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הזווית זהה בשני האגפים. כאן הסינוס והקוסינוס שונים מאפס, ולכן אפשר להשתמש בשני השברים.');
link('2026-summer-a-1','present new-power s-new pf check-pf answer-e',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'זווית ההספק מתקבלת בהמרה להצגה קוטבית. הקוסינוס קובע את הגודל וסימן Q קובע את האופי.');
const compensation=r`Q_C=P(\tan\varphi_1-\tan\varphi_2)`;
link('2026-spring-b-8','314',16,r`I_C=\frac Q{\sqrt3\,U}`,'מציבים הספק תגובתי בוַאר ומתח שלוב בוולטים לקבלת זרם באמפר.');
link('2026-spring-b-2','248 268 276 287',23,r`\Delta Q_C=\sqrt3\times I_c\times U`,'מציבים את גודל ההספק ההיגבי הכולל ואת המתח השלוב. מחלקים בשורש שלוש ובמתח כדי לקבל זרם למופע אחד.');
link('2026-spring-b-2','297 328 338 340 346 361 941 1005',23,r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,'בנוסחה L הוא אורך הקו בקילומטרים. הקיבול נתון במיקרו־פרד לקילומטר. גורם ההמרה כבר כלול בנוסחה.');
link('2026-spring-b-2','314 434 746 957',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת סימטרית המתח השלוב הוא פי שורש שלוש ממתח המופע.');
link('2026-spring-b-2','465 472 475 949',22,r`I_{CK}=3\cdot I_C`,'כופלים בשלוש את זרם הטעינה של מופע אחד במצב תקין. כך מקבלים את גודל התרומה הקיבולית לפני הקיזוז.');
link('2026-spring-b-2','487 491 497',22,r`I_L=I_{CK}`,'השוויון מתאר קיזוז מלא. בשאלון נדרש זרם סליל גדול בעשרה אחוזים מהערך הזה.');
link('2026-spring-b-2','507 521 531 535 540 550 641 1014',22,r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`,'במונה מתח המופע בוולט. במכנה מכפלת שני פאי, התדר בהרץ וזרם הסליל באמפר.');
link('2026-spring-b-2','734 748',3,r`U_{CA}=U_C-U_A\qquad(\angle150^\circ)`,'המופע הראשון בשאלה בזווית 90°. מוסיפים 90° לזוויות הייחוס שבנוסחאון.');
link('2026-spring-b-2','739 753',3,r`U_{BC}=U_B-U_C\qquad(\angle{-90^\circ})`,'האותיות B ו־C בנוסחאון מתאימות ל־S ול־T. מחסרים את המתח של T מהמתח של S.');
link('2026-spring-b-2','759 768',22,r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,'זרם הקיבול בכל מופע בריא הוא פי שורש שלוש מזרם הטעינה התקין של אותו מופע.');
link('2026-spring-a-4','cap cap-unit factor3 cap-total xc xc-invert xc-sub micro xc-amount',22,r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,'הקיבול נתון לכל קילומטר של מופע יחיד. מחברים את אורכי שלושת הקווים, וממירים ממיקרו־פרד לפרד.');
link('2026-spring-a-4','phase-voltage uph coil-voltage',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מתח הרשת הנתון הוא מתח שלוב. מחלקים בשורש שלוש כדי לקבל מתח מופעי.');
link('2026-spring-a-4','u1 u1-value voltage-diagram',3,r`U_{AB}=U_A-U_B\qquad(\angle30^\circ)`,'המופע השני מחובר לאדמה. מחסרים את המתח שלו מהמתח הראשון.');
link('2026-spring-a-4','u3 u3-value voltage-third',3,r`U_{BC}=U_B-U_C\qquad(\angle{-90^\circ})`,'כדי לעבור מהשני פחות השלישי לשלישי פחות השני הופכים את הסימן.');
link('2026-spring-a-4','ic',22,r`I_C=\frac{U_{ph}}{X_C}`,'במצב תקין מציבים מתח מופעי בוולט והיגב באוהם.');
link('2026-spring-a-4','current-size current-volts current-value lead',22,r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,'בקצר ישיר לאדמה מתח כל מופע בריא גדל פי שורש שלוש. גם הזרם בקיבול שלו גדל באותו יחס.');
link('2026-spring-a-4','size-check compare',22,r`I_{CK}=3\cdot I_C`,'הנוסחה נותנת את גודל זרם הקצר הקיבולי. את הכיוון מוצאים מסכום הפאזורים ומכיוון החץ.');
link('2026-spring-a-4','comp general',22,r`I_L=I_{CK}`,'השוויון מתאר קיזוז מלא. שארית השראית פירושה שתרומת הסליל גדולה יותר.');
link('2026-spring-a-4','inductance-law inductance-sub inductance-result check check-sub answer-c recap-c',22,r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`,'מציבים את המתח המופעי בוולט, את התדר בהרץ ואת זרם הסליל בפועל באמפר.');

// Equivalent hours, costs, and percentages. Do not hide the conversion to a fraction.
link('2026-spring-a-7','peak-unit peak-volts current current-calc current-den current-root current-volts current-eq current-value current-store',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'נתון הספק מדומה. מחלקים קו״א בקילו־וולט ומקבלים אמפר. כל המכפלה של שורש שלוש במתח השלוב נמצאת במכנה.');
link('2026-spring-a-7','square-intro square-check loss-heat loss-square loss-ratio loss-nine compare-square compare-night flatten-heat',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'באותו מתח היחס בין הזרמים הוא כמו היחס בין ההספקים המדומים. בהשוואת אותו קו ההתנגדות ומספר המופעים מצטמצמים. נשאר ריבוע היחס בין הזרמים.');
link('2026-spring-a-7','equivalent loss-form loss-terms loss-open loss-one loss-two loss-three loss-rest loss-den loss-hundred loss-eq loss-total loss-check',20,r`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`,'מעלים בריבוע כל הספק ומכפילים בשעות השנתיות המתאימות. מחברים גם את יום המנוחה במונה. מחלקים את כל הסכום פעם אחת בריבוע הספק השיא.');
link('2026-spring-a-7','rho rho-value rho-metal rho-sag',6,r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'חזקה מינוס אחת מסמנת ערך הופכי. מציבים את השבר השלם כדי לשמור על הדיוק.');
link('2026-spring-a-7','overview balance length kelvin-formula kelvin-root kelvin-i kelvin-100 kelvin-rho kelvin-time kelvin-price kelvin-calc kelvin-close kelvin-value kelvin-percent continuous-area flatten-result',20,r`A=\sqrt{\frac{3\cdot I_{\max}^2\cdot100\cdot\rho\cdot T_{\max}\cdot M}{K\%\cdot x}}`,'בנוסחה המודפסת 100 נשאר במונה. במכנה כותבים את מספר האחוזים 13 כפול מחיר יחידת החתך לקילומטר. השורש מקיף את כל השבר.');
link('2026-spring-a-7','density density-calc density-value load-check answer-a',20,r`j_{ec}=\frac{I_{\max}}{A}`,'מחלקים אמפר בממ״ר. התוצאה מתארת את צפיפות הזרם בנקודת המינימום הכלכלי. כושר העמסה דורש בדיקה נפרדת.');
link('2026-spring-a-7','active active-times active-factor active-one',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'כופלים את שני האגפים במקדם ההספק. כאן ערכו 1, ולכן לדוגמה בהספק מדומה של 1 מגה־וולט־אמפר ההספק הפעיל הוא 1 מגה־ואט.');
link('2026-spring-a-7','energy-day energy-one energy-two energy-three energy-sum energy-daily energy-work energy-multiply energy-year rest-day rest-product rest-value energy-rest rest-year energy-total energy-value convert compare-linear',20,r`W_{ya}=\sum P_i\cdot t_i`,'מכפילים ב־312 ימי עבודה. מוסיפים את הצריכה ב־52 ימי מנוחה, בכל אחד 24 שעות בהספק קבוע.');
link('2026-spring-a-7','tv tv-divide tv-value compare-times',20,r`T_V=\frac{W_{ya}}{P_{\max}}`,'במגה־ואט־שעה חלקי מגה־ואט מקבלים שעות. בעומס חלקי ההפסדים קטנים לפי ריבוע הזרם, ואילו הצריכה קטנה ביחס ישר להספק.');
link('2026-spring-a-7','flatten flatten-mean',20,r`P_{AV}=\frac{W_{ya}}{t}`,'בוחרים אנרגיה וזמן לאותה תקופה. כאן בודקים יום עבודה אחד ולכן מחלקים את אנרגיית היום במספר השעות ביממה.');
link('2026-summer-b-5','annualW terms fixedTotals',20,r`W_{ya}=\sum P_i\cdot t_i`,'מחברים את מכפלות ההספק הפעיל במספר השעות של כל מדרגה.');
link('2026-summer-b-5','tv quotient cancel afterCancel tvcalc tvDen tvSum tvResult energy energyIn loadEnergy together',20,r`T_V=\frac{W_{ya}}{P_{\max}}`,'מחלקים את האנרגיה הפעילה בהספק השיא. בבידוד האנרגיה כופלים את שני האגפים בהספק השיא.');
link('2026-summer-b-5','peakP isolateP common general voltage assume400 peakPower missing',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'כדי לבודד הספק פעיל כופלים במכנה של השבר הראשון.');
link('2026-summer-b-5','heatBook square heatAgain halved quarter checkWatts checkPower watts verifyLoss fixedHeat',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'בביטוי להספק בוואט מציבים אורך במטרים. התנגדות המוליך מופיעה בשני ביטויים שקולים.');
link('2026-summer-b-5','tmax lossNumerator secondSquare heatCalc divideHeat lossTotal heatTime lowShare timesStay unchanged fixedTime',20,r`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`,'כל זרם עולה בריבוע. את כל סכום המכפלות מחלקים בריבוע הזרם המרבי.');
link('2026-summer-b-5','rho reciprocal',6,r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'ההתנגדות הסגולית של חמרן היא המספר ההופכי למוליכות הנתונה.');
link('2026-summer-b-5','lossBook lengthTrap lengthUnit convert annualHeat factors timeChoice substituteLoss checkLoss lossResult independent returnLoss newLoss substituteRoot isolateSquare root numerator denominator rootLength rootTime enter limitI',20,r`\Delta W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}`,'האורך בקילומטרים לפי הגדרת עמוד 20. מציבים 0.200 קילומטר ומקבלים קוט״ש.');
link('2026-summer-b-5','cost purchase',17,r`B=b\cdot Q_C`,'המחיר הכולל נתון בשאלון. הוא מחליף את מכפלת המחיר ליחידה בהספק הסוללה.');
link('2026-summer-b-5','value saving divide savingResult uniform split',16,r`C_W=\Delta W\cdot M`,'מחלקים את יעד החיסכון בתעריף לקוט״ש.');
link('2026-summer-b-5','expense costResult',17,r`C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)`,'מציבים 10 באחוז הריבית והפחת ושנה אחת בתקופת ההחזר.');
link('2026-summer-b-5','cash',17,r`C_{Wn}=\Delta W\cdot M\cdot n`,'מכפילים את החיסכון השנתי באנרגיה בתעריף ובמספר השנים.');
link('2026-summer-b-5','equal',17,r`C_{Wn}=C_{Qn}`,'בגבול ההחזר אחרי שנה החיסכון המצטבר מכסה את ההשקעה ואת הוצאות השנה.');
link('2026-summer-b-5','energySaved savingsSum remaining balance fixedDifference fixedSum equation quadratic constant solve smallRoot largeRoot chosen',16,r`\Delta W=(\Delta P_1-\Delta P_2)\cdot t`,'כאן הסימן ΔW מייצג את החיסכון. מחשבים את הפרש ההפסדים בכל מדרגה ומחברים.');
link('2026-summer-b-5','active before activeSub activeSame newPF pfDivide pfResult fixedCos fixedResult',6,r`I_a=I\cdot\cos\varphi^\circ`,'הרכיב הפעיל נשמר באותו מתח והספק פעיל. אפשר לחלק בזרם החדש כדי לבודד את מקדם ההספק.');
link('2026-summer-b-5','reactive reactiveOld components fixedParts pythagoras difference smallest threshold fixedPeak fixedI',6,r`I_r=I\cdot\sin\varphi^\circ`,'מוצאים את הרכיב ההיגבי בכל מדרגה ומחסרים ממנו את זרם הקבלים.');
link('2026-summer-b-5','capCurrent x',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'במתח ותדר קבועים אותה סוללה מספקת זרם היגבי קבוע.');
const cu800='2026-summer-a-6';
link(cu800,'copper rho',6,r`\rho_{\mathrm{Cu}}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'עמ׳ 6 · נתוני עזר לנחושת. מעריך שלילי פירושו ההופכי של 57.');
link(cu800,'resistance rKeys r20 counted',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'מחשבים התנגדות לגיד באורך 150 מטר. ארבעה גידים זהים במקביל מקטינים את ההתנגדות פי ארבעה.');
link(cu800,'reactance x0 xSingle xEq',8,r`X_\Sigma=X_0\cdot\sum l_i`,'ממירים את האורך לקילומטרים כי ההיגב הסגולי נתון באוהם לק״מ בהנחת החישוב. מחלקים בארבע אחרי חישוב המסלול היחיד.');
link(cu800,'knapp read readI readR readX powerFactor substitute knappKeys drop lengthOnce avoid ans-a trapR wrongR',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'סעיף 2.1 · קנאפ לרשת תלת־מופעית. עם זרם של 800 אמפר משתמשים בהתנגדות ובהיגב של ארבעת הכבלים במקביל.');
link(cu800,'percent percentKeys pct limit referencePct',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'משווים את המפל למתח השלוב. כאן הנחנו מתח של 400 וולט.');
link(cu800,'lossBook lossRead square field react model area coldKeys cold hotLoss hot verify single oneLoss multiply match common recallHeat',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'סעיף 2.2 · ההפסד בשלושת המופעים. מציבים זרם כולל וחתך שקול או זרם של כבל יחיד וחתך גיד יחיד ומחברים את ההפסדים.');
link(cu800,'time tmax constant day year',20,r`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`,'זמן ההפסדים המרבי משקלל ריבועי זרמים. בעומס מלא וקבוע מתקבלות כל שעות השנה.');
link(cu800,'tv',20,r`T_V=\frac{W_{ya}}{P_{\max}}`,'זמן ניצול העומס נקבע לפי האנרגיה הפעילה. כאן העומס קבוע ולכן גם הוא שווה ל־8,760 שעות.');
link(cu800,'original energyLink km units kwh kwhHot',20,r`\Delta W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}`,'האיברים שלפני הזמן נותנים את הפסד ההספק בעומס מלא. עם אורך בקילומטרים מתקבלת כאן אנרגיה בקוט״ש.');
link(cu800,'price costCold costHot',20,r`C_w=\Delta W\cdot M`,'מציבים מחיר בשקלים לקוט״ש. בסוף מוסיפים ריבית ופחת פעם אחת.');
link('2026-summer-b-2','efficacy isolate lampData product flux',19,r`\eta_E=\frac{\phi}{P}`,'הנצילות האורית נתונה בלומן לוואט. כופלים בהספק כדי למצוא את שטף האור של גוף אחד.');
link('2026-summer-b-2','count percent numerator hundred decimal denominator calc partial round',18,r`n=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}\cdot\phi_0}`,'מציבים את הניצולת באחוזים. ה־100 במונה מתאים ל־66 במכנה.');
link('2026-summer-b-2','total total49 total50',18,r`\phi_T=n\cdot\phi_0`,'השטף הכולל הוא סכום השטפים של כל הגופים הזהים.');
link('2026-summer-b-2','reaching maintain average49 below average50 enough result-a',18,r`E=\frac{k\cdot\eta_{\%}\cdot\phi_T}{100\cdot a\cdot b}`,'מציבים שטף כולל בלומן וניצולת באחוזים. התוצאה היא ממוצע על כל השטח.');
link('2026-summer-b-2','lux area',19,r`E_A=\frac{\phi}{A}`,'מחלקים את השטף המגיע למשטח בשטח במטרים רבועים.');
link('2026-summer-b-2','point single oneLight twin pairResult direct absolute absolutePair',19,r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`,'בתרגיל הנקודה P היא A. משתמשים בעוצמת האור בכיוון הקרן ובגובה מעל המישור.');
link('2026-summer-b-2','phaseLaw assume model max maxCurrent choice branchExample',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בהזנה בין מופע לאפס מציבים את ההספק והמתח של אותו מופע. הערכים בדוגמה משמשים לאומדן בלבד.');
link('2026-spring-b-6','297',19,r`E_A=\frac{\phi}{A}`,'מחלקים את שטף האור המגיע למשטח בשטח המשטח במטרים רבועים.');
link('2026-spring-b-6','388 410 420 427',18,r`R_K=\frac{2a+b}{6h'}`,'תאורה ישירה, שרטוט שמאלי. a הוא הרוחב הקצר, b האורך ו־h′ המרחק מן הגוף למישור העבודה.');
link('2026-spring-b-6','493 510 518 534 542',18,r`\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`,'נוסחת תאורת פנים. הניצולת נתונה באחוזים ולכן מציבים 63 במכנה ומשאירים 100 במונה.');
link('2026-spring-b-6','550 554 558 563 644 686',18,r`\phi_T=n\cdot\phi_0`,'לכל 45 הגופים אותו שטף אור. כדי להגיע לגוף אחד מחלקים את שני האגפים במספר הגופים.');
link('2026-spring-b-6','598 606 608',19,r`\omega=4\pi\,\mathrm{sr}`,'הנוסחאון נותן את הזווית המרחבית של כדור שלם. עבור חצי כדור מחלקים אותה בשתיים.');
link('2026-spring-b-6','317 615 623 630 1091',19,r`I_{\alpha0}=\frac{\phi}{\omega}`,'השטף הוא של נורה אחת. בתרגיל מניחים עוצמה אחידה בכל חצי הכדור התחתון.');
link('2026-spring-b-6','693 700 704 707',19,r`\eta_E=\frac{\phi}{P}`,'הנצילות האורית מחברת בין לומן לוואט. מבודדים את ההספק של גוף יחיד.');
link('2026-spring-b-6','834 841 847',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בשוויון הראשון מציבים את ההספק בענף אחד ואת המתח בין המופע לאפס.');
link('2026-spring-b-6','914 929 936 943',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'בחישוב הזרם במזין המאוזן נציב את ההספק הכולל של שלושת הענפים ואת המתח השלוב.');
link('2026-spring-b-6','950',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחלקים את המתח השלוב בשורש שלוש לקבלת מתח המופע במערכת מאוזנת.');
const light=r`E_P=\frac{I_{\alpha}\,(\cos\alpha)^3}{h^2}`;
link('2025-summer-b-8','alpha',19,light,'כופלים בגובה בריבוע ומחלקים בעוצמת האור. נשאר קוסינוס בשלישית.');
link('2026-summer-a-7','lux axis-angle lux-sub height height-root height-result',19,r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`,'מחשבים הארה בנקודה שמתחת לפנס. הזווית נמדדת ביחס לאנך.');
link('2026-summer-a-7','cos3 distance projection compare e1-sub cube e1 e2-sub e2',19,r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`,'מציבים את הזווית ואת העוצמה המתאימה לה, בנפרד לכל פנס.');
link('2026-summer-a-7','lamp lamp-sub lamp-result',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'פנס אחד הוא עומס חד־מופעי. המתח U כאן הוא בין המופע לאפס.');
link('2026-summer-a-7','active',6,r`I_a=I\cdot\cos\varphi^\circ`,'כדי לקבל את הרכיב הפעיל כופלים את זרם הפנס במקדם ההספק.');
link('2026-summer-a-7','linear sum-linear by-u linear-sum f-drop u-result',7,r`A=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n}\cdot\sum_{1}^{n} I_{ai}\cdot l_i`,'חתך אחיד במעגל חד־מופעי לפי זרמים בקטעים. מציבים את המפל הפעיל באחוזים.');
link('2026-summer-a-7','squared squares by-p square-sum f-loss p-result',9,r`A=\frac{200\cdot\rho}{\Delta P_{\%}\cdot P_\Sigma}\cdot\sum_{1}^{n} I_i^2\cdot l_i`,'חתך אחיד במעגל חד־מופעי לפי הפסדי הספק. לכל קטע מציבים את ריבוע הזרם המלא שלו.');
link('2026-summer-a-7','conditions',6,r`\Delta U_{a\%}=\Delta U_{\%}-\Delta U_{r\%}`,'מחסרים את החלק ההיגבי מהמפל המותר.');
link('2026-summer-a-7','limit-u volts check-u',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'אחוז מפל המתח נמדד ביחס למתח ההזנה.');
link('2026-summer-a-7','power power-result',9,r`P_\Sigma=P_{l1}=U\cdot I_{a1}`,'הזרם הפעיל בקטע הראשון הוא סכום הזרמים הפעילים של חמשת הפנסים.');
link('2026-summer-a-7','limit-p watts verified',9,r`\Delta P_{\%}=\frac{\Delta P}{P_\Sigma}\cdot100`,'אחוז ההפסד נמדד ביחס להספק הפעיל של המעגל.');
link('2026-summer-a-7','verify',7,r`\Delta U=\Delta U_a+\Delta U_r`,'מחברים את המפל הפעיל ואת המפל ההיגבי.');
link('2026-summer-a-7','drop-v',7,r`\Delta U_a=\frac{2\cdot\rho}{A}\cdot\sum_{1}^{n} I_{ai}\cdot l_i`,'לבדיקת המפל במעגל חד־מופעי מציבים את החתך שנבחר.');
link('2026-summer-a-7','check-p',9,r`\Delta P=\frac{2\cdot\rho}{A}\cdot\sum_{1}^{n} I_i^2\cdot l_i`,'מחשבים את הפסד ההספק במוליכי המופע והאפס של מעגל אחד.');
link('2026-spring-a-1','cos cube',19,light,'הזווית α מהאנך מסומנת כאן γ. הגובה h מסומן H.');

// Spring B 2026, question 7. Keep the printed equation visible beside each substitution.
link('2026-spring-b-7','267 274 281 286 292 297 300 304 307 311 315 318 341 348',20,r`W_{ya}=\sum P_i\cdot t_i`,'ליום אחד מציבים את שעות העבודה ביום. לשנה מציבים את משכי הפעולה השנתיים.');
link('2026-spring-b-7','976 977 982 991 993 996',17,r`C_{Wn}=C_{Qn}`,'ברגע ההחזר החיסכון המצטבר שווה למחיר ההשקעה.');
link('2026-spring-b-7','419 460 1252 1255 1257 1260 1262 1265 1270 1275 1279 1284 1290 1296 1321 1328 1337 1345 1354 1359',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'להשוואת הספקים משתמשים בגודל. ההספק הפעיל נתון.');
link('2026-spring-b-7','482 487 491 496 522 524 527 534 539 543 548',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הסוללה מתוכננת לפי השיא. הבקר משנה את הפיצוי בכל מדרגה.');
link('2026-spring-b-7','557 560 566 569 575 581',17,r`B=b\cdot Q_C`,'המחיר בשקלים לקילו־ואר מוכפל בהספק הסוללה.');
link('2026-spring-b-7','625 630',6,r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'שטח החתך הנתון מתייחס לגיד בודד.');
link('2026-spring-b-7','637 641 647 649 653 656 660 662 667 674 677 802 806 813 817 827 830 833 836 840 843 848 852 856 860 866',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'ההתנגדות היא למופע אחד. ההפסד בוואט לשלושת המופעים.');
link('2026-spring-b-7','700 703 712 721 725 730 733 743 746 751 756 761 765 771 774 778 782 786 788',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'ההספק קבוע בכל מדרגה. הזרם מחושב עבור אותה מדרגה.');
link('2026-spring-b-7','885 888 893 897 901 905 908 912 916 918 920 927',16,r`\Delta W=(\Delta P_1-\Delta P_2)\cdot t`,'מחסרים את ההפסד אחרי הפיצוי מההפסד לפניו ומכפילים בזמן.');
link('2026-spring-b-7','935 937 942 945',16,r`C_W=\Delta W\cdot M`,'מציבים את החיסכון השנתי בקוט״ש ואת התעריף בשקלים לקוט״ש.');
link('2026-spring-b-7','962 965 968 970',17,r`C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)`,'מזניחים ריבית ופחת ולכן מחיר ההשקעה נשאר קבוע.');
link('2026-spring-b-7','952 957',17,r`C_{Wn}=\Delta W\cdot M\cdot n`,'החיסכון גדל לפי מספר השנים.');
link('2026-spring-b-7','1023 1025 1032 1035 1040 1045 1049 1053 1054 1059 1061 1189 1193 1197 1202 1205 1210 1213 1218 1221 1225 1229 1231 1234',24,r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`,'רק הפסדי הנחושת תלויים בריבוע מקדם ההעמסה.');
link('2026-spring-b-7','1077 1081 1085 1089 1094 1096 1099 1103 1108 1114 1118 1122 1127 1130 1134 1138 1141 1146 1150 1154 1158 1161 1164 1170 1176 1182 1242',21,r`\beta=\sqrt{\frac{N\cdot(N+1)\cdot\Delta P_{fe}}{\Delta P_{cun}}}`,'N הוא מספר השנאים לפני התוספת. אחרי החיבור יהיו שניים.');

// Line and phase quantities, single runs, parallel cables and voltage drop.
const current=r`I_{\max}=\frac{P_{\max}}{\sqrt3\,U_n\cos\varphi}=\frac{S_{\max}}{\sqrt3\,U_n}`;
for(const [id,cues] of [
 ['2026-spring-b-4','193 208 220 241'],
 ['2026-summer-b-3','ib id'],['2026-summer-b-6','ia ib ic']
]){
 link(id,cues,20,current,'משתמשים בקשר התלת־מופעי לעומס שבשאלה. בהספק פעיל מציבים גם מקדם הספק. בהספק מדומה הוא כבר כלול.');
}
link('2026-summer-a-4','load-voltage source-line ref-vector drop-vector source-vector',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'הקשר בין גדלי מתח שלוב ומתח מופע תקף במערכת מאוזנת.');
link('2026-summer-a-4','load-current',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים את ההספק הפעיל ומקדם ההספק של העומס.');
link('2026-summer-a-4','load-angle load-rect',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'אם העומס השראי הזרם מפגר אחרי מתח המופע. בוחרים את הסימן השלילי.');
link('2026-summer-a-4','s',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מבודדים את ההספק המדומה מהשוויון הימני לפי המתח השלוב והזרם בצד המקור.');
link('2026-summer-a-4','admittance admittance-result ic',23,r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,'מציבים את מתח המופע במרכז ואת מלוא הקיבול. הזרם מקדים ב־90°.');
link('2026-summer-a-4','reactance',13,r`X_l=x_0\cdot l`,'ההיגב נתון באוהם לקילומטר, לכן האורך בקילומטרים.');
link('2026-summer-a-4','angle',6,r`S=U\cdot I^*`,'הצמדת הזרם הופכת את סימן זוויתו. זווית ההספק היא הפרש הזוויות באותו קצה.');
link('2026-summer-a-4','resistance',9,r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'מחלקים את שני הביטויים בגורם המשותף ומקבלים את התנגדות המוליך.');
link('2026-summer-a-4','halves',23,r`\frac{R}{2}+j\frac{X}{2}`,'לפי שרטוט T בעמ׳ 23 מחלקים גם את ההתנגדות וגם את ההיגב לשניים.');
link('2026-summer-a-4','complex-power',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`,'שלושת המופעים מאוזנים. כופלים את המכפלה של מתח המופע בזרם הצמוד בשלוש.');
link('2026-summer-a-4','loss',9,r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'בכל חצי מציבים את גודל הזרם בו ואת מחצית התנגדות המוליך.');
link('2026-summer-b-1','reference us',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'הקשר בין גדלי מתח שלוב ומתח מופע תקף במערכת מאוזנת.');
link('2026-summer-b-1','magnitude',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'ההספק המדומה נתון. בוחרים את השוויון הימני עם המתח השלוב בקבלה.');
link('2026-summer-b-1','angle rect',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'אם העומס השראי הזרם מפגר אחרי מתח המופע. בוחרים את הסימן השלילי.');
link('2026-summer-b-1','supply',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מבודדים את ההספק המדומה מהשוויון הימני לפי המתח השלוב והזרם בצד המקור.');
link('2026-summer-b-1','admittance right icr ics',23,r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,'בכל קצה משתמשים במחצית הקיבול ובמתח המופע המקומי. הזרם מקדים ב־90°.');
link('2026-summer-b-1','reactance',13,r`X_l=x_0\cdot l`,'ההיגב נתון באוהם לקילומטר, לכן האורך בקילומטרים.');
link('2026-summer-b-1','axis pf',6,r`S=U\cdot I^*`,'הצמדת הזרם הופכת את סימן זוויתו. זווית ההספק היא הפרש הזוויות באותו קצה.');
link('2026-summer-b-1','resistance section',13,r`R_l=r_0\cdot l`,'מכפילים את ההתנגדות לקילומטר באורך בקילומטרים.');
link('2026-summer-b-1','impedance',13,r`Z_l=R_l+jX_l`,'במודל π מציבים את כל העכבה בענף הטורי.');
link('2026-summer-b-1','active',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משווים את שני השברים ומצמצמים את הגורמים המשותפים. כך מוצאים את ההספק הפעיל.');
link('2026-summer-b-1','heat',9,r`\Delta P =3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'רק זרם הענף הטורי עובר דרך ההתנגדות ומחמם אותה.');
const branch26='2026-spring-b-1';
link(branch26,'140',6,r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'ערך אופייני לנחושת. בשאלון עצמו נתון 1/58.');
link(branch26,'175 245 266 273 280 312 320 328 347 353 365 395 407',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'זווית חיובית לזרם מקדים ושלילית לזרם מפגר ביחס למתח המופע.');
link(branch26,'202',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'בייצוג כוכב מאוזן המתח השלוב גדול פי שורש שלוש ממתח המופע.');
link(branch26,'211',6,r`S=U\cdot I^{*}`,'הכוכבית מציינת את הצמוד המרוכב של הזרם. לגודל זרם הקו נשתמש בעמ׳ 20.');
link(branch26,'215 225 251 262 291 303',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'השבר עם ההספק הפעיל כולל את מקדם ההספק במכנה. משתמשים בקשר בעומס הנתון.');
link(branch26,'237',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הגודל לפני סימן הזווית מתקבל מחלוקת ההספק הפעיל במקדם ההספק.');
link(branch26,'377 386 423 531 537 540 543 550 578',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'מאזן זרמים ברשת. בכל צומת מיישמים את חוק הזרמים עם כיווני החצים שבאיור.');
link(branch26,'437 449 466 469 478 481 490 520 523',8,r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,'העומסים A, B, C בנוסחאון הם B, הענף ב־C ו־D בשאלה. בוחרים פלוס כי A גבוה מ־E.');
link(branch26,'497 503 514',8,r`\begin{aligned}I_0&=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+\!Z_{AB}\!+\!Z_{BC}\!+\!Z_{CU2})}\\&=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{aligned}`,'שורה תלת־פאזית. מציבים 402 פחות 400. הזרם המשלים זורם מ־A לכיוון E.');
link(branch26,'507',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'מחשבים התנגדות למופע בשטח חתך 16 ממ״ר.');
link(branch26,'511',8,r`Z_\Sigma=R_\Sigma+jX_\Sigma`,'ההיגב זניח לפי השאלה, ולכן עכבת הקו ממשית.');
link(branch26,'604',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'סעיף 2.1, מפל אורכי לקטע תלת־מופעי.');
link(branch26,'610 666 671 682 693 709 724 731 753 919',7,r`\Delta U=\Delta U_a+\Delta U_r`,'מפל מתח בוולטים. מחסרים את המפל מהמתח בתחילת כל קטע.');
link(branch26,'615 655 670 678 688 702 716 742 949',7,r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,'רשת תלת־פאזית, זרמי קטעים, מפל מתח אקטיבי. מסכמים באותו חתך.');
link(branch26,'620',7,r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,'ברשת זו היגב המוליכים זניח, ולכן המפל הריאקטיבי מתאפס.');
link(branch26,'627 635',6,r`I_a=I\cdot\cos\varphi^\circ`,'לוקחים את החלק הממשי של הזרם בכיוון החישוב שבחרנו.');
link(branch26,'785 802 828 836 844 856 886',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'סעיף 2.2, הפסד בקטע אחד בתלת־מופעי. מציבים את גודל הזרם כולו.');
link(branch26,'768 864 873 933',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,'טבלת הפסדי הספק של קו. בוחרים תלת־פאזית, זרמי קטעים, עמודת הוואטים.');

const twoSources26='2026-spring-a-3';
link(twoSources26,'phasor-mode calculator angle-b input-b rect-b pf-c rect-c angle-d rect-d lag active',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'הסימן השלילי מתאים לעומס השראי. בוחרים במתח המופע כייחוס.');
link(twoSources26,'load-c magnitude-c load-d magnitude-d',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בקשר בין זרם להספק בנקודת העבודה הנתונה. הסימון max שייך ליישום שבעמוד.');
link(twoSources26,'weights map-ends dist-b opposite term-b dist-c dist-d current-a answer-a1 combine segment-ab ab-val imaginary check-e',8,r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,'באותו חומר וחתך משתמשים בנוסחה לפי אורכים. הזרם המשלים נכנס פעם אחת.');
link(twoSources26,'sum-rule sum-load subtract-a current-e node subtract-b segment-bc segment-cd segment-de reverse',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'מחברים זרמים מרוכבים. יש להתאים את אותיות העומסים לאיור בשאלה.');
link(twoSources26,'copper',6,r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'חזקה שלילית אחת מציינת ערך הופכי. המוליכות היא 57.');
link(twoSources26,'lengths resistance',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'A במכנה הוא שטח החתך בממ״ר. מסמנים אותו גם F.');
link(twoSources26,'reactance-zero',8,r`X_\Sigma=X_0\cdot\sum l_i`,'היגב הקו ליחידת אורך זניח לפי השאלה.');
link(twoSources26,'impedance',8,r`Z_\Sigma=R_\Sigma+jX_\Sigma`,'מצרפים את ההיגב כחלק המדומה של העכבה.');
link(twoSources26,'balance-rule phase-diff denominator balance signed once review-zero',8,r`\begin{aligned}I_0&=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+\!Z_{AB}\!+\!Z_{BC}\!+\!Z_{CU2})}\\&=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{aligned}`,'בשורת הרשת התלת־פאזית מציבים את הגבוה פחות הנמוך. המתח הנתון שלוב.');
link(twoSources26,'drop-formula value-b compare answer-b',7,r`\Delta U=\Delta U_a+\Delta U_r`,'בטבלה העליונה בוחרים רשת תלת־פאזית, זרמי קטעים. יש שני רכיבים למפל.');
link(twoSources26,'watch-sign sign-ab sign-bc sign-cd sign-de keep-digits bc-drop value-d value-e min-drop',7,r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,'עמודת המפל האקטיבי. שטח החתך הוא 50 ממ״ר והאורכים במטרים.');
link(twoSources26,'drop-reactive',7,r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,'עמודת המפל הריאקטיבי. X₀ זניח ולכן גם המפל הזה זניח.');
link(twoSources26,'heat loss-formula square abs section-ab heat-AB heat-BC heat-CD largest-loss',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'בראש העמוד מחשבים את ההפסד בקטע יחיד. ריבוע הזרם הוא ריבוע הגודל.');
link(twoSources26,'whole-line line-sub answer-c check-c',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,'בטבלת הפסדי הספק של קו בוחרים בתלת־פאזית, זרמי קטעים ועמודת הוואטים.');
const drop=r`\Delta U=\sqrt3\,I\,(R_L\cos\varphi+X_L\sin\varphi)`;
{
 const farm='2025-summer-b-1';
 link(farm,'ib ibKeys ibWait ibResult barnI barnResult',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים את ההספק המדומה בוולט־אמפר ישירות בשבר הימני.');
 link(farm,'rKeys resistance',8,r`R_\Sigma=\frac{\rho}{A}\sum l_i`,'לגיד אחד יש קטע אחד באורך 150 מטר. ההתנגדות הסגולית של נחושת בעמ׳ 6.');
 link(farm,'drop dropKeys dropWait volts',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'מציבים את התנגדות הגיד ואת זרם הרפת. לפי סעיף ד׳ מציבים אפס בהיגב הכבל בלבד.');
 link(farm,'pctKeys dropPct',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'מחלקים את מפל המתח במתח הקווי באותן יחידות ומכפילים במאה.');
 link(farm,'pair single',13,r`Z_l=R_l+jX_l`,'לקטע הכבל מציבים את ההתנגדות שחושבה ואת ההיגב שהוזנח.');
 link(farm,'phaseKeys phaseV',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחלקים את שני האגפים בשורש שלוש.');
 link(farm,'measured meter vector addL addPE real complex complexKeys rect polar faultKeys divideKeys waitFault faultCurrent lag',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'עכבת הלולאה כוללת את המדידה בלוח החווה, את גיד המופע ואת גיד ההגנה.');
 link(farm,'zLaw assume independent z3 maxSub maxKeys answer3',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'הרחבה מותנית בעכבת מקור למופע שנקבעה בנפרד. במודל הסימטרי מוסיפים גיד אחד בלבד.');
}
{
 const homes='2025-summer-b-2';
 const neutral=r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`;
 link(homes,'phaseU',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחלקים את שני האגפים בשורש שלוש ומקבלים את מתח המופע ברשת סימטרית.');
 link(homes,'sub current exact',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'משתמשים בשבר הראשון. ההספק בוואט שייך למבנה אחד והמתח במכנה הוא מתח המופע שלו.');
 link(homes,'only ia',3,neutral,'בענף של מבנה א׳ פועל מופע אחד. התרומה של כל אחד משני המופעים האחרים היא אפס.');
 link(homes,'vectors sum',3,neutral,'בהנחת חיבור לשני מופעים שונים מחברים את הזרמים בהפרש זוויות של 120 מעלות. במופע השלישי אין עומס.');
 link(homes,'sameVector over',3,neutral,'אם שני המבנים מחוברים לאותו מופע, שני זרמיהם נכללים באיבר הראשון. שני האיברים האחרים מתאפסים.');
 link(homes,'drop broken subtract potential',4,r`I_{l1}=I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}`,'כופלים את שני האגפים בעכבת הצרכן שנשאר מחובר במבנה א׳. במונה מופיע הפרש המתחים בין שני קצותיו.');
 link(homes,'seven divide argument fault',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'מתח המופע מחולק בעכבת הלולאה המלאה. המדידה במבנה א׳ כבר כוללת את מסלול החזרה דרך האדמה.');
}

{
 const ring='2025-summer-b-3';
 link(ring,'complex parts aSign aPolar aRect bPolar bRect cPolar cRect heatVector heatComponents forms',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'כותבים זרם מפגר בזווית שלילית. בחיבור זרמים משתמשים בשני הרכיבים.');
 link(ring,'realCurrent along readReal',6,r`I_a=I\cdot\cos\varphi^\circ`,'הרכיב הממשי מתאים לציר המתח. לוקחים אותו מתוך הזרם המרוכב של הקטע.');
 link(ring,'sideways',6,r`I_r=I\cdot\sin\varphi^\circ`,'זהו גודל הרכיב התגובתי. בעומס השראתי הוא מופיע בכיוון השלילי של הציר המדומה.');
 link(ring,'aLoad aDenom ampsA aMagnitude bFormula bSub bKeys bMagnitude cFull cKeys cMagnitude',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'זהו זרם הקו בנקודת העבודה. בוחרים את השבר לפי ההספק הנתון ומציבים מתח שלוב בוולט.');
 link(ring,'cFormula cSine cAngle active reactivePower apparentPower powerTriangle givenSB cosB powerB givenQC tanC tanKeys powerC localPower',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הגודל של ההספק המדומה מתקבל משני השברים. בוחרים לפי ההספק הידוע. לחישוב הספק פעיל כופלים את הגודל בקוסינוס הזווית.');
 link(ring,'sameVoltage zeroMeaning',8,r`U_1=U_2\quad\Rightarrow\quad I_0=0\ \mathrm A`,'שני הקצוות הם אותה נקודת הזנה ולכן אין זרם הנובע מהפרש מתח בין המקורות.');
 link(ring,'opposite denominator perimeter leftEnd pathA distanceA pathB distanceB pathC distanceC sharesLeft split oaRect sameSplit',8,r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,'בחתך אחיד מציבים את המרחק לקצה הנגדי במונה ואת מלוא אורך הקו במכנה. שומרים את הזווית של כל צרכן.');
 link(ring,'ringBalance ringCheck feedAgain',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'משווים את הסכומים המרוכבים של הזרמים בקצוות ושל זרמי הצרכנים לאורך הקו.');
 link(ring,'capBase limit boundKeys lossBound checkPct verifiedPct',9,r`\Delta P_{\%}=\frac{\Delta P}{P_\Sigma}\cdot100`,'בוחרים בתור בסיס את ההספק הפעיל של הצרכנים המוזנים דרך הטבעת. להמרה מאחוז לשבר מחלקים במאה.');
 link(ring,'heat threeWires heatCurrent heatVsDrop sameMaterial stillHot heatAgain',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'מציבים את גודל הזרם באמפר בכל קטע. הכפל בשלוש מביא בחשבון את שלושת מוליכי המופע.');
 link(ring,'uniformArea sectionTerms products momentSum copperData section selectUp alternateArea',9,r`A=\frac{300\cdot\rho}{\Delta P_{\%}\cdot P_\Sigma}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,'טבלת הפסדי הספק ברשת תלת־מופעית, שורת זרמי קטעים ועמודת שטח חתך לפי הפסד באחוזים. מציבים 1.5 ישירות ובסיס בוואט.');
 link(ring,'check checkArea checkKeys verify smallerArea allAreas inverse newCheck newKeys newLoss ratio ratioConstants',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,'בטבלת הפסדי ההספק בוחרים את שורת זרמי הקטעים ואת עמודת ההפסד בוואט. החתך משותף לכל הקטעים.');
 link(ring,'components smallDrop',7,r`\Delta U=\Delta U_a+\Delta U_r`,'זהו מפל המתח האורכי. בודקים בנפרד את התרומה הפעילה ואת התרומה התגובתית באותו מסלול.');
 link(ring,'reactiveTerm noReactance',7,r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,'היגב הקו ליחידת אורך זניח לפי הנתון בשאלה.');
 link(ring,'resistive projection leftPath leftTerms factor rhoFactor areaFactor leftKeys drop otherPath rightTerms rightKeys checkDrop parallel profileA profileC dropAgain',7,r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,'בשורת הרשת התלת־מופעית משתמשים באורכים במטרים וברכיבים הממשיים של זרמי הקטעים. כופלים בהתנגדות הסגולית ומחלקים בשטח החתך.');
}
{
 const generator='2025-summer-b-4';
 link(generator,'sideQ sideS sidePhi book bookP bookQ same equal sine ratio tangent phi inverse degrees qdStart qdTan qdCos acos keysP keysTan keysCos keysEnd qd others qfKeys qf qmKeys qm qKeys qSum pq hyp root gridS',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים בין שני הביטויים לגודל ההספק המדומה. מכאן מבודדים את ההספק התגובתי ומחברים בנפרד את הרכיבים של כל קבוצה.');
 link(generator,'genUnit genBook givenG genKeys gen reverse reactive qRun qPeakKeys qPeak sPeakKeys sPeak limiting altDivide altGen',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'בחישוב הדירוג משתמשים במקדם ההספק של הגנרטור. בחישוב העומס בפועל משתמשים במקדם של כל קבוצת צרכנים.');
 link(generator,'gridBook gridBookP gridBookS right va numerator denominator ib round motorBook motorW motorKeys motorIn',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'לזרם הבניין משתמשים בהספק המדומה בוולט־אמפר. לזרם המנוע משתמשים בהספק הפעיל בוואט ובמקדם ההספק שלו.');
 link(generator,'timesP suspect physical constant model factor oneStart',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מבודדים את ההספק הפעיל מהשבר הראשון. יחס ההספקים שווה ליחס הזרמים רק בהנחת מתח ומקדם הספק קבועים.');
}
{
 const factory='2025-summer-b-5';
 link(factory,'book inductive polar phiKeys cos1 rect1 p1 q1 rect2 rect3 pf sNew',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'ממירים כל הספק מרוכב לצורה מלבנית. כשידועים ההספק הפעיל ומקדם ההספק, השבר הראשון נותן את גודל ההספק המדומה.');
 link(factory,'lineActual line lineKeys ua',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת מאוזנת מתח בין מופעים גדול פי שורש שלוש מהמתח בין מופע לאפס.');
 link(factory,'circuit save seriesModel',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'מחברים את הרכיב הממשי ואת הרכיב המדומה של עכבת השנאי באותו צד מתח.');
 link(factory,'series rcopper useCopper rt',12,r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,'להתנגדות הטורית דרושים הפסדי הנחושת בזרם הנקוב. מציבים ואט, וולט וּוולט־אמפר.');
 link(factory,'zBook zKeys z',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מחשבים את גודל העכבה ממתח הקצר באחוזים ומההספק הנקוב.');
 link(factory,'xKeys x',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'מהריבוע של גודל העכבה מחסרים את ריבוע ההתנגדות ומוציאים שורש.');
 link(factory,'xs xsKeys mva convert network',12,r`X_s=\frac{U_n^2}{S_k}`,'להיגב הרשת בצד הנמוך מציבים את המתח בצד הנמוך ואת הספק הקצר של הרשת.');
 link(factory,'drop pr qx divide dropKeys dropResult',21,r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))\end{gathered}`,'משתמשים באגף עם שני רכיבי ההספק, כי הם ידועים מטבלת העומסים. המכנה הוא מתח היעד בצד הנמוך.');
 link(factory,'plan add kBook kx tapKeys primary tap5 recapDrop',21,r`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`,'מימין מחשבים את היחס הנדרש בעומס. משמאל מספר הצעדים נמדד מהדרגה המרכזית.');
 link(factory,'qcBook local gridQ difference cap capKeys capResult recapCap',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הטנגנס הקיים מתקבל מחלוקת ההספק התגובתי הכולל בהספק הפעיל. הטנגנס הרצוי נקבע לפי היעד 0.92.');
 link(factory,'rated less inverse invert open ratio square need reverse actual recapPower recapChoice',16,r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'האגף השמאלי הוא התפוקה במתח העבודה. כשמחפשים את הדירוג מבודדים את ההספק הנקוב.');
 link(factory,'magnitude max',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'המכנה משתמש בגודל העכבה עד נקודת הקצר. לחישוב הזרם המרבי עוברים לביטוי הכולל מקדם מתח.');
 link(factory,'factor meaning current ik recapFactor recapCurrent',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'לחישוב המרבי משתמשים במקדם 1.1. הצבה בוולט ובמיליאוהם נותנת קילו־אמפר.');
}
{
 const coil='2025-summer-b-7';
 link(coil,'bookA healthyPhases advantages recapA',22,r`I_{CK}=3\cdot I_C`,'זרם התקלה הקיבולי שווה לפי שלושה מזרם הטעינה בשגרה של מופע אחד. את קיזוז הסליל מחשבים בנפרד.');
 link(coil,'opposed tune',22,r`I_L=I_{CK}`,'הנוסחה מתארת קיזוז מלא במודל אידיאלי. סטייה ממנו משאירה זרם שיורי.');
 link(coil,'loads angle sum total polar active reactive subtract rectangular magnitude result degrees recapS',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'ההספקים נתונים בגודל ובמקדם הספק. לשילוב עם תרומות הקווים מפרידים בין רכיב פעיל לרכיב היגבי.');
 link(coil,'line apparent units keys1 first second third',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'נשתמש באגף עם ההספק המדומה. במקום ערך מרבי מציבים את נתוני העבודה של כל מעגל בטבלה.');
 link(coil,'losses all square weighted times3 r mw lossP pa recapHeat',23,r`\Delta P_L=3\times I^2\times R_0\times L`,'מחשבים את ההפסד הפעיל בכל מעגל לפי הזרם שלו ואורכו המלא, ומחברים.');
 link(coil,'heat',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'ההתנגדות כאן היא של מוליך מופע אחד. שלושת המופעים כבר כלולים בגורם 3.');
 link(coil,'length',13,r`R_l=r_0\cdot l`,'מכפילים אוהם לקילומטר במספר הקילומטרים כדי לקבל התנגדות באוהם.');
 link(coil,'inductive cable no2 x lossQ recapAir',23,r`\Delta Q_L=3\times I^2\times x_0\times L`,'הזרם שייך למעגל כולו, אך באורך מציבים רק את החלק העילי בגלל הנחת ההזנחה שבשאלה.');
 link(coil,'overhead',13,r`X_l=x_0\cdot l`,'ההיגב לקילומטר מוכפל באורך הקטע העילי של אותו מעגל.');
 link(coil,'cap capLength micro capacitance',22,r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,'לכל סוג מוליך כופלים את הקיבול למופע ליחידת אורך באורך המתאים.');
 link(coil,'qc reduce capKeys lossC opposite sign qa',16,r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,'מציבים את הקיבול המצטבר למופע ואת מתח המופע. התרומה הקיבולית מקטינה את ההספק ההיגבי ההשראי שנדרש מהמקור.');
 link(coil,'split phaseU',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת מאוזנת המתח בין שני מופעים שווה למתח המופע כפול שורש שלוש.');
 link(coil,'book phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מתח המופע לפני התקלה מתקבל מחלוקת המתח השלוב בשורש שלוש.');
 link(coil,'charge chargeKeys chargeValue single',22,r`I_C=\frac{U_{ph}}{X_C}`,'זה זרם הטעינה למופע במתח מופעי רגיל.');
 link(coil,'susceptance increase',22,r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,'מכפילים את המתח בסוספטנס הקיבולי. כשמציבים קיבול כולל אין להכפיל באורך פעם נוספת.');
 link(coil,'earth triple tripleKeys faultCharge residual reject left absolute branches over plus under minus values recapC recapResidual',22,r`I_{CK}=3\cdot I_C`,'הרכיב הקיבולי בתקלה מתייחס לכל הרשת לפני הקיזוז. זרם התקלה השיורי מחושב לפי הפרש הזרמים.');
 link(coil,'inductance opposition',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'משווים את הביטוי להיגב ההשראי באמצעות הזרם לביטוי באמצעות ההשראות.');
 link(coil,'lp overKeys plusL underKeys minusL compare inverse overL underL insight',22,r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`,'במכנה מציבים את זרם הסליל בכוונון הנבדק. זרם שיורי הוא ההפרש אחרי הפיצוי.');
 link(coil,'own ownKeys chargeE',23,r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,'הנוסחה משתמשת בקיבול למופע במיקרופאראד לקילומטר. לכן גורם ההמרה למיליונית כבר כלול.');
 link(coil,'ownTriple ownValue subtractOwn healthy neighbors healthyValue difference overCT ctPlus underCT other meter plusA minusA',22,r`I_{CK}=3\cdot I_C`,'מחשבים את הרכיב הקיבולי של המעגל התקול לבדו. הוא מתקזז בטבעת בראש המעגל.');
 link(coil,'triangle calculator acosKey pfKey',6,r`I_a=I\cdot\cos\varphi^\circ`,'רכיב הזרם הפעיל מקביל למתח. בריקם זה רכיב הזליגה בבידוד.');
 link(coil,'ir tangent tanKey divide leakKeys totalCable current',6,r`I_r=I\cdot\sin\varphi^\circ`,'נשתמש בגדלים. היחס בין גודל הרכיב הקיבולי לרכיב הפעיל הוא הטנגנס של גודל הזווית.');
 link(coil,'voltageE resistance ohmKeys ohm mega checkE recapR',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בוחרים באגף הימני לנתיב הפעיל של הבידוד. מציבים את מתח המופע ואת זרם הזליגה של קילומטר אחד.');
}
const feeders='2026-summer-b-6';
const ring26='2026-summer-b-3';
link(ring26,'subAB subBC checkPath match thickAB thickBC both expandR toD toC toB',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'סעיף 2.1 · קנאפ לרשת תלת־מופעית. בוחרים את זרם הקטע ואת ההתנגדות וההיגב לכל אורכו.');
link(ring26,'rValue r50 rxNew',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i,\qquad X_\Sigma=X_0\cdot\sum l_i`,'כל קטע מחושב בנפרד. מציבים אורך במטרים בהתנגדות ובקילומטרים בהיגב.');
link(ring26,'xValueAB',13,r`Z_l=R_l+jX_l,\quad R_l=r_0\cdot l,\quad X_l=x_0\cdot l`,'נתון היגב לקילומטר. ממירים 85 מטר ל־0.085 קילומטר.');
link(ring26,'lossAB lossBC lossAD lossDC',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'סעיף 2.2 · ההפסד בוואט בקטע תלת־מופעי אחד. מחברים את ארבעת ההפסדים לפני עיגול.');
link(feeders,'target',16,r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הזווית הראשונה מתאימה למקדם ההספק של המפעל לפני הפיצוי. את הזווית הרצויה מחשבים לפי היעד 0.93.');
link(feeders,'dropA dropB dropC finalI',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'סעיף 2.1 · קנאפ לרשת תלת־מופעית. מציבים את זרם העבודה המלא של כל לוח. בקו C משתמשים בהתנגדות ובהיגב השקולים.');
link(feeders,'rxA rxB rxC',8,r`R_\Sigma=\frac{\rho}{A}\sum l_i,\qquad X_\Sigma=X_0\sum l_i`,'מקטע אחד לכל כבל. לנתוני השאלה מציבים מרחק במטרים בהתנגדות ובקילומטרים בהיגב.');
link(feeders,'equiv half',13,r`Z_l=R_l+jX_l`,'בשני כבלים זהים במקביל, ללא צימוד הדדי, שני רכיבי העכבה השקולה נחצים.');
link(feeders,'qEach',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים גדלים וכופלים בסינוס הזווית כדי למצוא את ההספק העיוור.');
link(feeders,'stepCurrent',16,r`I_c=\frac{Q}{\sqrt3\cdot U}`,'הספק של דרגה אחת בוואר ומתח שלוב בוולט.');
link('2026-spring-a-2','total-i',6,drop,'סעיף 2.1 · שורת הרשת התלת־מופעית. מציבים את הזרם הכולל ואת ההתנגדות וההיגב השקולים.');
link('2026-summer-a-2','resistivity',6,r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'בעמ׳ 6 מוצג ערך ייחוס לנחושת. כאן מציבים את הנתון המפורש בשאלה, 1 חלקי 58.');
link('2026-summer-a-2','rated formula calc ic id ie ie-power',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בקשר התלת־מופעי של שורת הזרם המרבי בנקודת העבודה הנתונה. ההספק הכולל של שלושת המופעים הוא P בוואט או S בוולט־אמפר. מקדם ההספק מופיע רק בשבר של P.');
link('2026-summer-a-2','phasors degrees sign ib b-angle ib-rect c-angle ic-rect id-rect ie-rect real-imag',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'בוחרים במחשבון מצב מרוכבים ומעלות. זווית מתח המופע היא אפס. הזרם מפגר בעומס השראי L ומקדים בעומס קיבולי C. קוסינוס הפוך נותן את גודל הזווית.');
link('2026-summer-a-2','budget max-v down-pct',6,r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,'שלושת האחוזים מותרים לכל הדרך מ־A עד E. כופלים את שני האגפים במתח ומחלקים ב־100.');
link('2026-summer-a-2','reactive-budget',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'בכל קטע מציבים את זרם הקטע. ההתנגדות וההיגב הם של מוליך מופע אחד. פותחים את הסוגריים ומזהים את שני רכיבי הזרם.');
link('2026-summer-a-2','separate r-drop verify',7,r`\Delta U=\Delta U_a+\Delta U_r`,'ההיגב ליחידת אורך נתון לפני בחירת החתכים. מחשבים את תרומתו ומחסרים אותה מהמפל המותר.');
link('2026-summer-a-2','drop-formula inductive moment per-metre sub-x x-drop',7,r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,'האורכים במטרים וההיגב באוהם לקילומטר. מציבים 0.1 בנוסחה המלאה. בכל ארבעת הקטעים הרכיב המדומה שלילי.');
link('2026-summer-a-2','minus pf-section',6,r`I_a=I\cdot\cos\varphi,\quad I_r=I\cdot\sin\varphi`,'בעמ׳ 7 מופיעה הוראת סימן למפל הריאקטיבי. אם רושמים את הזרם בצורה a+jb, לתוך טבלת המפל מציבים את b בסימן הפוך פעם אחת. ב־AB לדוגמה מציבים 31.96055 אמפר חיוביים.');
link('2026-summer-a-2','x-percent',7,r`\Delta U_{r\%}=\frac{\sqrt3\cdot X_0}{10\cdot U_n}\cdot\sum_{1}^{n} I_{ri}\cdot l_i`,'משתמשים באותו סכום משוקלל. בטבלת האחוזים גורם ההמרה הוא 10 במכנה. בדיקה חלופית היא חלוקת המפל בוולטים ב־400 וכפל במאה.');
link('2026-summer-a-2','r-percent',6,r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`,'מחסרים אחוזים מאחוזים. בהצבה הבאה משתמשים בערך המספרי של האחוז.');
link('2026-summer-a-2','density pf-trap pf-ab weighted percent-formula j summary',10,r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`,'צפיפות הזרם j נמדדת באמפר לממ״ר. נסמן אותה גם ב־J כדי להבדיל מהיחידה המדומה. במכנה מופיע מקדם ההספק של זרם הקטע כולו.');
link('2026-summer-a-2','divide answer-a area-AB area-BC area-CD area-DE choose-ab choose-bc round-up choose-cd choose-de',10,r`A_i=\frac{I_i}{j}`,'מחלקים את גודל הזרם של כל קטע בצפיפות המשותפת. A בנוסחאון ו־F בטבלת הבחירה מסמנים שטח חתך של מוליך יחיד.');
link('2026-summer-a-2','down resistance ab-bc-r cd-de-r same-r',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'כל קטע בפני עצמו אחיד. לכן בסכום האורכים נשאר באותו חישוב אורך אחד. כופלים באורך ובהתנגדות הסגולית ומחלקים בשטח החתך.');
link('2026-summer-a-2','down-check verify-areas verify-sum',7,r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_1^n I_{ai}\cdot l_i`,'מיישמים את שורת החתך האחיד על כל קטע בנפרד ומחברים. מציבים את הרכיב הפעיל של זרם הקטע. ההיגב נשאר כפי שהיה בסעיף א׳.');
link('2026-summer-a-2','unequal factor answer-b summary-b',10,r`\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}`,'בשורת החתכים השונים לכל קטע מכנה משלו. מציבים שני איברים בלבד ובודקים את סכום ההפסדים.');
link('2026-summer-a-2','loss-formula loss-ab loss-bc',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'המסלול AC כולל רק את AB ואת BC. זרמי הצרכנים שמעבר ל־C כבר נכללים בזרמים האלה. מציבים את גודל הזרם כולו בריבוע וסופרים שלושה מוליכי מופע.');
link('2026-summer-a-2','weights',8,r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(Z_{AB}+Z_{BC}+Z_{CU2})\\{}+\overline I_B\cdot(Z_{BC}+Z_{CU2})\\{}+\overline I_C\cdot(Z_{CU2})\end{gathered}}{Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2}}\pm I_0`,'בשבר המודפס כל זרם צרכן מוכפל בעכבה ממנו עד המקור הנגדי. במכנה נמצאת העכבה של כל הקו. העמוד עוסק בחתך אחיד. כאן נפתח את שיטת העכבות לקטעים בעלי חתכים שונים ונבדוק אותה לפי חוק המתחים.');
link('2026-summer-a-2','z-to-r',8,r`Z_\Sigma=R_\Sigma+jX_\Sigma`,'החתכים שונים ולכן ההתנגדות למטר משתנה. מציבים לכל קטע את התנגדותו מסעיף ב׳. בסכום מופיעות כל ארבע ההתנגדויות פעם אחת.');
link('2026-summer-a-2','equal extension vary shift',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}\!+Z_{AB}\!+Z_{BC}\!+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`,'שני המקורות מסומנים 400 וולט. מניחים שהם שווים גם בזווית. הזרם המשלים בגלל הפרש המתחים מתאפס. המקור הימני עדיין משתתף בהזנת הצרכנים.');
link('2026-summer-a-2','balance',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'מאזן הזרמים בנוסחאון כולל שלושה צרכנים. מוסיפים את E למשוואה בשאלון. זרם המקור השמאלי קטן ב־H לעומת המצב הפתוח. אחרי כל הסתעפות מחסרים את אותו זרם צרכן בשני המצבים ולכן נשאר אותו הפרש.');
link('2026-summer-a-2','signs left-power right-power valley',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'משווים את שני המצבים באותו קירוב של סעיף ג׳, ללא היגב הקו. מציבים אפס רק במקום ההיגב. לפי עמ׳ 6 מכפלת גודל הזרם בקוסינוס היא הרכיב הממשי עם סימנו.');
link('2026-spring-a-1','uph-val reference20',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'לחיבור בין פאזה לאפס מחלקים את המתח השלוב בשורש שלוש.');
link('2026-spring-a-1','i-lamp seven ib ib-val unity ib-use back-ib',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'בביטוי הראשון המתח הוא מתח הפנס. למציאת זרם הפאזה כופלים במספר הפנסים שלה.');
link('2026-spring-a-1','moments sigma power-distance',7,r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`,'בסכום לפי קטעים מחברים את ההספק בכל קטע כפול אורכו. אפשר לאסוף את חלקו של כל פנס לאורך הדרך מהלוח.');
link('2026-spring-a-1','insert-u equals fmin',7,r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`,'רשת תלת־מופעית · חישוב שטח חתך אחיד. מציבים את המפל באחוזים ואת המתח השלוב בוולטים.');
link('2026-spring-a-1','check-v',7,r`\Delta U=\Delta U_a+\Delta U_r`,'בטבלת המפל בוולטים, הרכיב ההיגבי מתאפס לפי נתוני השאלה.');
link('2026-spring-a-1','balanced-pct phase-percent answer-b',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'עבור מפל שלוב מציבים 400 וולט. עבור הפנס הבודד מציבים את מתח המופע.');
link('2026-spring-a-1','lamp20',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum_i\ell_i`,'התנגדות בחתך אחיד. ההתנגדות הסגולית נתונה בשאלון.');
const panels26='2026-summer-a-3';
link(panels26,'nominal source-voltage za phasor units rect rect-x nominal-c nominal-sub nominal-value',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'בידוד העכבה נעשה לפי הזרם שניתן במתח נקוב.');
link(panels26,'ab-data ab-r ab-r-value bc-data bc',8,r`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`,'בחתך אחיד מסכמים את האורכים במסלול יחיד ומציבים את ההתנגדות הסגולית שבשאלה.');
link(panels26,'ab-x ab-one bc-x',13,r`X_l=x_0\cdot l`,'ההיגב ליחידת אורך נתון באוהם לקילומטר. מציבים בקילומטרים.');
link(panels26,'ab ab-pair ab-parallel ab-half ab-equiv bc-why',13,r`Z_l=R_l+jX_l`,'מחברים את רכיבי עכבת כבל אחד לפני חיבור הענפים במקביל.');
link(panels26,'zb zb-sum zb-value zc zc-value zc-mag zc-angle b-check',8,r`Z_{\Sigma}=R_{\Sigma}+jX_{\Sigma}`,'מחברים בנפרד את רכיבי העכבות שבטור עד נקודת התקלה.');
link(panels26,'two-levels course max-c max-result bc-current recap-current a-max a-result b-max b-result c-check c-result',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'מציבים את עכבת המסלול עד ללוח שבודקים. מקדם המתח נכלל פעם אחת.');
link(panels26,'first-wave peak peak-sub peak-result recap-c',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'בקצר בלוח C משתמשים בזרם היעיל המרבי שמצאנו בסעיף א׳.');
link(panels26,'spacing center-spacing supports force denominator force-result',14,r`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,'מציבים את זרם ההלם בקילו־אמפר ואת שני המרחקים בסנטימטרים.');
link(panels26,'resistance-c side-force square-b convert-c w w-sub w-result recap-w',14,r`W=\frac{b^2\cdot h}{6}`,'בפס מאונך בכפיפה אופקית העובי הוא המידה שמעלים בריבוע.');
link(panels26,'stress stress-sub stress-result check-c recap-stress review-c margin',14,r`\sigma=\frac{F\cdot l}{12\cdot W}`,'מציבים את הכוח, את המרחק בין המבודדים ואת מודול החתך בכיוון הכפיפה.');
link(panels26,'phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחלקים את המתח השלוב בשורש שלוש כדי לקבל את מתח המופע.');

// Summer 2025 A. Keep the degree conversion inside the sine, even at 50 Hz.
const a25='2025-summer-a-';
const ip25=r`i_p=I_K\sqrt2\,\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`;
const ia25=r`i_a=-\sqrt2\,I_K\sin(\alpha-\varphi_K)\,e^{-t/\tau}`;
const max25=r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
link(a25+1,'trap heating magnitude ib right fraction numerator ibKey amps',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מסמנים את זרם העבודה ב־Ib. מציבים באגף הימני את גודל ההספק המדומה בוולט־אמפר ואת המתח השלוב בוולט.');
link(a25+1,'whyAngle pf active',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הזווית קובעת את רכיבי ההספק. לצורך זרם הקו גודל ההספק המדומה כבר נתון.');
link(a25+1,'components combine result',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}\end{aligned}`,'הזוויות במעלות. מציבים את הזמן בשניות ומחברים באותו רגע את שני הרכיבים עם הסימנים שלהם.');
link(a25+1,'inductance sum maximize delta substitute sines equation alpha both collect add',11,r`\begin{gathered}i_k=i_p+i_a\\${ip25}\\${ia25}\end{gathered}`,'בשני הרכיבים מציבים אותה זווית התחלה. מחפשים את הסכום החיובי הגדול ביותר בזמן שנקבע.');
link(a25+1,'periodic rotation degrees',11,r`i_p=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'מכפלת התדירות הזוויתית בזמן נמדדת ברדיאנים. השבר המודפס ממיר אותה למעלות.');
link(a25+1,'decay needTau exp minus exponent fractionLeft',11,r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`,'שני הזמנים באותן יחידות. המינוס לפני הסינוס קובע את סימן הרכיב החד־כיווני.');
link(a25+1,'phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחלקים בשורש שלוש כדי לעבור ממתח שלוב למתח מופע.');
link(a25+1,'maxSource rms',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'מקור המקדם הוא בנוסחת קצר תלת־מופעי. כאן מניחים אותו מקדם מתח עבור תקלה לגוף ומציבים את הלולאה שנמדדה.');
link(a25+1,'tau ratio omega tauKey time',11,tau,'מחליפים את היחס בין ההיגב להתנגדות בטנגנס זווית העכבה.');
link(a25+1,'loop assume ikKey before increase slower nom threshold minKey minimum',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'מתח המופע מחולק בעכבת הלולאה כולה. המדידה כוללת את נתיב החזרה.');
link(a25+1,'min',11,r`I_{k\min}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`,'המקור הוא לקצר מופע–אפס. לתרחיש של תקלה לגוף מאמצים רק את מקדם המתח ומשתמשים בלולאה שנמדדה.');

const total25=r`S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}+U_{phC}\cdot I_{phC}^{*}`;
const angle25=r`\underline S=\frac{P}{\cos\varphi}\angle\varphi=\frac{Q}{\sin\varphi}\angle\varphi`;
link(a25+2,'phaseLaw phaseKey phaseOp phase book',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחלקים בשורש שלוש כדי לבודד את מתח המופע.');
link(a25+2,'thirdE',3,r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'זוויות מתחי המקור מתוך המונים במשוואות זרמי הכוכב, לפי סדר המופעים.');
link(a25+2,'currentLaw i1',3,r`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle 0^\circ}{Z_A\angle\varphi_A^\circ}`,'העכבה כבר נתונה בצורה מלבנית. מציבים אותה בשלמותה בסוגריים.');
link(a25+2,'i2',3,r`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle -120^\circ}{Z_B\angle\varphi_B^\circ}`,'העכבה כבר נתונה בצורה מלבנית. מציבים אותה בשלמותה בסוגריים.');
link(a25+2,'i3',3,r`\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle 120^\circ}{Z_C\angle\varphi_C^\circ}`,'העכבה כבר נתונה בצורה מלבנית. מציבים אותה בשלמותה בסוגריים.');
link(a25+2,'why vectorRule add parts rect residual neutralKey magnitude sense neutral cite page3 answerA checkA kcl balanced',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'הסימונים A, B, C בנוסחאון מתארים את המופעים 1, 2, 3. באיור השאלה אלה גם שמות של נקודות חיבור.');
link(a25+2,'powerLaw conjugate active qSigns powerWork qAdd offset reactive complex theta bookB',4,r`\begin{gathered}S\!=\!U_{phA}\cdot I_{phA}^{*}\!+\!U_{phB}\cdot I_{phB}^{*}\\{}+U_{phC}\cdot I_{phC}^{*}\end{gathered}`,'נוסחאון פברואר 2026. בכל מכפלה הכוכבית שייכת לזרם בלבד.');
link(a25+2,'sign1 sign2 sign3 onePower kilo s1 s2 s3',6,r`S=U\cdot I^*`,'הספק מרוכב של ענף אחד. הצמוד הופך את סימן הרכיב המדומה של הזרם.');
link(a25+2,'bookAngle cosKey pf near answer',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משתמשים בזווית של ההספק המרוכב הכולל כדי לחשב את הקוסינוס.');
link(a25+2,'millman fraction denom denInputs ySum identify reuse saved divide shiftKey shift warning reference zero',4,r`\overline U_N=\frac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac1{\overline Z_A}+\dfrac1{\overline Z_B}+\dfrac1{\overline Z_C}}`,'מתח הכוכב הצף ביחס לאפס המקור. מציבים מתחי מופע עם זוויות ועכבות מרוכבות.');
link(a25+2,'across load original sub rectV voltageKey polarV final bookE answerE checkE reason',4,r`\overline I_{l1}=\overline I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}`,'המונה בנוסחת הזרם הוא המתח בין קצות העומס הראשון.');

link(a25+3,'loop unknown',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'עכבת המופע והמקור מצטרפת לעכבת החזרה. התנגדות גיד ההגנה היא רק חלק מהמסלול.');

const thermal25=r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`;
const losses25=r`\Delta P_T=\Delta P_{Fe}+\beta^2\Delta P_{CU}`;
link(a25+4,'method inverse first angleKey sign polar angle rect parts p2 second p3 third p4 fourth newS after demand',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^{\circ}=\frac{Q}{\sin\varphi}\angle\varphi^{\circ}`,'גודל ההספק המדומה מוכפל בקוסינוס לרכיב הפעיל ובסינוס לרכיב התגובתי.');
link(a25+4,'goal keep targetPhi tangent remain subtract minus offset pair1',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'קיים מתייחס לכל ארבעת הלוחות לפני הפיצוי. רצוי מתייחס לאותו עומס אחרי הפיצוי.');
link(a25+4,'voltageLaw square trial lower wrong solve known capKey checkCap nameplate verifyCap checkA pair2',16,r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'הגרש מסמן עבודה בפועל. המתח הנקוב הוא 480 וולט.');
link(a25+4,'pairs opInput operating changeBoth nominal wrongCurrent',16,r`I_c=\frac{Q}{\sqrt3\cdot U}`,'מצמידים לכל הספק את המתח השלוב המתאים לו.');
link(a25+4,'gridX voltsKey mva milli xg',12,r`X_s=\frac{U_n^2}{S_k}`,'מייחסים את היגב הרשת לצד המשני. הספק הקצר מומר לוולט־אמפר.');
link(a25+4,'ratedI ratingKey rated',20,current,'מציבים את ההספק הנקוב של השנאי באגף ההספק המדומה.');
link(a25+4,'zt zInput zval',12,zt,'מציבים את מתח הקצר באחוזים. החלוקה במאה מופיעה במכנה.');
link(a25+4,'r resistance rval',12,rt,'הפסדי הנחושת מתייחסים לכל שלושת המופעים. מציבים ישירות את ההספק והמתח הנקובים.');
link(a25+4,'x xval',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'היתר במשולש הוא גודל העכבה. כל הערכים באותה יחידה.');
link(a25+4,'complexZ zFull open sum1',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'רכיבי ההתנגדות וההיגב מתחברים בנפרד. להיגב מוסיפים את היגב הרשת רק בחישוב הכולל.');
link(a25+4,'max ikKey ik1 maxAgain ik2 openAgain bothAgain',11,max25,'מציבים את גודל העכבה הכוללת של התרחיש הנבדק.');
link(a25+4,'loop',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'עכבת הלולאה אינה מפורטת בשאלה. זרם הקצר התלת־מופעי הוא כאן אומדן לתרגיל בלבד.');
link(a25+4,'thermal areaKey six sixBoth single singleSize singleBoth',14,thermal25,'הקשר בפרק פסי צבירה. למוליך הנתון בוחרים מקדם לפי תקנה 10, עמ׳ 375–376.');
link(a25+4,'formula iron2 copper2 twoKey perTwo loss2 copper3 threeKey perThree loss3 hot zero plusInput addIdle recall',24,losses25,'הנוסחה לשנאי אחד. הפסדי ברזל מתקיימים בכל שנאי מחובר למתח גם כשההעמסה שלו אפס.');

// Summer A · the unloaded nodes A and D are retained in the scan.
const vector25=r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cos\varphi^\circ,\quad I_r=I\sin\varphi^\circ\end{gathered}`;
const lengths25=r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B(l_{BC}+l_{CU2})+\overline I_C l_{CU2}\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`;
const heating25=r`\Delta P=3I^2R=3I^2\frac{\rho\,l}{A}`;
// Switch states · Summer A 2025, Q5. The printed rows match the common solution.
link(a25+5,'sign angleKey angle one angleB polar cAngle vectorC',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'בעומס השראתי זווית הזרם שלילית ביחס למתח המופע.');
link(a25+5,'parts',6,r`\begin{gathered}I_a=I\cdot\cos\varphi^\circ\\I_r=I\cdot\sin\varphi^\circ\end{gathered}`,'הרכיבים מחושבים מזווית העומס החיובית. הסימן נקבע לפי סוג העומס.');
link(a25+5,'two currentKey currentB',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים את ההספק הפעיל של הצרכן ואת מקדם ההספק שלו.');
link(a25+5,'loadC cKey iC',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'ההספק המדומה נתון ולכן משתמשים באגף הימני.');
link(a25+5,'question which drop sub dropA newDrop newActive newSub dropC',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'מכפלת ההיגב בסינוס זניחה לפי השאלה.');
link(a25+5,'resistance rhoGiven resKey resValue bothR',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'מציבים את נתון הנחושת בשאלה ואת האורכים בנתיב הנבדק.');
link(a25+5,'heat both absKey magnitude',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'הפסד בשלושה מופעים לפי גודל הזרם בקטע.');
link(a25+5,'formula common subLoss lossL watts sumOpen three loss lossLeft lossTie lossRight lossTotal cost',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n} I_i^2\cdot l_i`,'טבלת הפסדי קו, תלת־מופעית, זרמי קטעים, עמודת הוואטים.');
link(a25+5,'weights opposite calcL calcNum newL',8,r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,'לכל צרכן מודדים עד קצה ימין.');
link(a25+5,'equal',8,r`U_1=U_2\quad\Rightarrow\quad I_0=0\,\mathrm A`,'בשני הקצוות מופיע אותו מתח של אותו שנאי.');
link(a25+5,'single combine',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'אין הזנה מימין ואין צרכן ב־A. מחברים את הזרמים כווקטורים.');
link(a25+5,'source firstWay jKey density again limitKey limit direct',10,r`A_i=\frac{I_i}{j}`,'משתמשים בגודל הזרם ובצפיפות באמפר לממ״ר.');

const force25=r`F_{3ph}=\frac{1.76\cdot I_{sh}^{2}\cdot l}{d\cdot100}`;
const stress25=r`\sigma=\frac{F\cdot l}{12\cdot W}`;
link(a25+6,'dip terms drop',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'מפל מתח בקו תלת־מופעי עם עומס השראתי. זווית המופע בהתנעה אינה נתונה.');
link(a25+6,'star isolate starVolts',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'בכוכב מחלקים את מתח הקו בשורש שלוש לקבלת המתח על סליל.');
link(a25+6,'delta',5,r`U_{ph}=U_{line}`,'בחיבור משולש הסליל נמצא בין שני קווים.');
link(a25+6,'xs xsDone',12,r`X_s=\frac{U_n^2}{S_k}`,'מציבים את מתח הצד הנמוך. היגב המקור כבר מיוחס לצד זה.');
link(a25+6,'tr',12,r`Z_{\rm TR}=R_{\rm TR}+jX_{\rm TR}`,'ביטוי מרוכב לעכבת השנאי.');
link(a25+6,'percent trDone',12,r`Z_{\rm TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מציבים את אחוז מתח הקצר ואת ההספק הנקוב של השנאי.');
link(a25+6,'reactive',12,r`Z_{\rm TR}=jX_{\rm TR}`,'קירוב בהזנחת התנגדות השנאי.');
link(a25+6,'al',6,r`\begin{gathered}\rho_{AL}=34^{-1}\ \frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}\\\rho_{cu}=57^{-1}\ \frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}\end{gathered}`,'כבל הכניסה מחמרן. כבלי המתח הנמוך מנחושת.');
link(a25+6,'alR alRDone cuR cuRDone lastR lastRDone',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'ההתנגדות הסגולית חלקי שטח החתך כפול האורך. מכפילים באלף כדי לקבל מיליאוהם.');
link(a25+6,'alX alDone cuX cuDone lastX lastDone',8,r`X_\Sigma=X_0\cdot\sum l_i`,'היגב ליחידת אורך כפול אורך הכבל.');
link(a25+6,'compose sumR sumX triangle',8,r`Z_\Sigma=R_\Sigma+jX_\Sigma`,'מחברים את החלקים הממשיים בנפרד מההיגבים. את הגודל מוצאים לפי משפט פיתגורס.');
link(a25+6,'ratio reflect scale reflectedR reflected',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'מציבים במונה את מתח היעד ובמכנה את המתח המקורי. כופלים את שני הרכיבים באותו יחס בריבוע.');
link(a25+6,'max gridInput gridRms',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'לזרם הקצר התלת־מופעי המרבי מציבים את מקדם המתח 1.1 ואת גודל העכבה עד A.');
link(a25+6,'table ratioRX interpolate fraction kDone',13,r`\begin{array}{c|cc}R_k/X_k&0.4&0.5\\K_{sh}&1.3&1.2\end{array}`,'שתי עמודות מטבלת מקדם ההלם. ערך הביניים מתקבל באינטרפולציה קווית.');
link(a25+6,'peak gridPeak factor answerC recapC',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,'ברשת לבדה מציבים את הזרם ממקור הרשת. בנקודה A מציבים את הזרם האפקטיבי הכולל.');
link(a25+6,'rated ratedOne ratedTwo',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'בחישוב בעומס נקוב מציבים את הספק הכניסה החשמלי ואת המתח בין הקווים.');
link(a25+6,'total combined',13,r`I_{k\Sigma}=I_k+I_{st}`,'לזרם הקצר של הרשת מוסיפים את תרומת המנועים הסמוכים לנקודת הקצר.');
link(a25+6,'bending wDone',14,r`W=\frac{b^2\cdot h}{6}`,'לפס מאונך מעלים את עובי הפס בריבוע.');
link(a25+6,'stressGrid force forceResult stressBoth',14,r`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,'הזרם בקילו־אמפר והמרחקים בסנטימטרים. התוצאה בקילוגרם־כוח.');
link(a25+6,'stress sigma stressDone limit failed failedBoth',14,r`\sigma=\frac{F\cdot l}{12\cdot W}`,'המפתח בין המבודדים כפול הכוח, חלקי המכפלה של 12 במודול החתך.');
link(a25+6,'length lengthSub maxLength',14,r`l_{\max}=\sqrt{\frac{\sigma_{\max}\cdot12\cdot W\cdot d\cdot100}{1.76\cdot I_{sh}^2}}`,'נוסחה ישירה למפתח המרבי. מציבים את המאמץ המותר מטבלת השאלה.');
link(a25+6,'inertia inertiaSub inertiaKeep',15,r`J=\frac{b^3\cdot h}{12}`,'למומנט ההתמד של חתך מאונך מעלים את עובי הפס בשלישית.');
link(a25+6,'mass',15,r`G=g_0\cdot h\cdot b`,'צפיפות חומר הפס כפול שטח החתך נותנת מסה ליחידת אורך.');
link(a25+6,'frequency hzDone safeHz',15,r`f_0=\frac{112}{l^2}\cdot\sqrt{\frac{E\cdot J}{G}}`,'בודקים את המפתח הקיים ולא את המפתח המרבי המחושב.');
link(a25+6,'band1',15,r`50\,\mathrm{Hz}\pm10\%`,'בודקים תחילה את התחום סביב תדר הרשת.');
link(a25+6,'bands',15,r`\begin{gathered}100\,\mathrm{Hz}\pm10\%\\50\,\mathrm{Hz}\pm10\%\end{gathered}`,'שני תחומים שיש להתרחק מהם, סביב תדר הרשת וסביב כפל התדר.');
link(a25+6,'compensation degree qOne capacitor1 qTwo capacitor2 answerE recapE',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'ההספק הפעיל הוא הספק הכניסה של כל מנוע. מחסרים את הטנגנס הרצוי מהקיים.');

const susceptance=r`B=\frac1{X_C}=\omega\cdot C_0\cdot l`;
const neutralR=r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`;
 link(a25+7,'polar phi angle active activeDone reactive reactiveDone',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'גודל ההספק הוא אורך היתר. משווים לכל שבר וכופלים במכנה לקבלת הרכיב המתאים.');
 link(a25+7,'current units currentSub denom amps storeI',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים בשבר האחרון את ההספק המדומה של מעגל אחד בנקודת העומס הנתונה.');
 link(a25+7,'losses heat allLengths wattsSub watts',23,r`\Delta P_L=3\times I^2\times R_0\times L`,'בכל הענפים אותו גודל זרם ואותה התנגדות לקילומטר. מחברים את אורכי כולם לצורך חישוב ההפסדים.');
 link(a25+7,'varsLaw whichLine whyAir varsSub vars',23,r`\Delta Q_L=3\times I^2\times x_0\times L`,'נתון שהיגב הכבל זניח. משתמשים באורך הקו העילי בלבד.');
 link(a25+7,'chargeLaw omega angular convert capAir capAirDone capCable capCableDone charge',23,r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,'מחשבים בנפרד לכל סוג קו. הקיבול במיקרופאראד לקילומטר. אומגה היא התדירות הזוויתית לפי הגדרתה.');
 link(a25+7,'qc qcSub qcDone',23,r`\Delta Q_C=\sqrt3\times I_c\times U`,'מציבים זרם טעינה למופע ומתח שלוב בוולט לקבלת גודל ההספק הקיבולי התלת־מופעי.');
 link(a25+7,'star divide phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מבודדים את מתח המופע על ידי חלוקה בשורש שלוש.');
 link(a25+7,'xs',12,r`X_s=\frac{U_n^2}{S_k}`,'בהיעדר הספק קצר למערכת המזינה מתיר הנוסחאון להניח שהיגב המקור אפס.');
 link(a25+7,'plate',12,r`Z_{\rm TR}=R_{\rm TR}+jX_{\rm TR}`,'מבדילים בין העכבה המרוכבת ובין גודלה.');
 link(a25+7,'trLaw trKeys zt',12,r`Z_{\rm TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מתח הקצר הכולל באחוזים מתייחס לנתוני הלוחית.');
 link(a25+7,'xt',12,r`Z_{\rm TR}=jX_{\rm TR}`,'אין נתונים על החלק הפעיל של השנאי. מציגים את העכבה כהיגב השראתי.');
 link(a25+7,'resistor impedance root rnSub rn rnAltSub rnAlt',22,r`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`,'בשורה של הארקה דרך נגד מציבים את זרם הנגד בתקלה הקרובה. הריבוע חל על המנה כולה.');
 link(a25+7,'cableData',13,r`Z_l=R_l+jX_l`,'עכבת הקו היא סכום של התנגדות ושל היגב כפול היחידה המדומה.');
 link(a25+7,'remote r2',13,r`R_l=r_0\cdot l`,'מחשבים את ההתנגדות לאורך מוליך המופע שבמעגל 2.');
 link(a25+7,'x2',13,r`X_l=x_0\cdot l`,'לפי השאלה אפשר להזניח את היגב הכבל.');
 link(a25+7,'faultLaw loop irSub complex ir returned irAltSub irAlt',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'מיישמים על מסלול הנגד בלבד. עכבת המופע כוללת שנאי וכבל. עכבת החזרה מיוצגת על ידי הנגד.');
 link(a25+7,'shift healthy',22,r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,'שורת המופעים התקינים באזור סליל הכיבוי משמשת כאן לאומדן הקיבול בהסטה מלאה.');
 link(a25+7,'triple capacitive ic',22,r`I_{CK}=3\cdot I_C`,'שורת הזרם הקיבולי במופע המקוצר. מציבים את זרם הטעינה למופע במצב תקין.');
 link(a25+7,'residualLaw sigma balanced cancel outside largeRing signed net zero return recallPair recapZero',3,r`\overline{I_N}=\overline{I_{phA}}+\overline{I_{phB}}+\overline{I_{phC}}`,'זרם האפס בכוכב מובא כמקור לחוק הזרמים. בטבעת מסכמים את שלושת זרמי המופע עם כיווניהם וזוויותיהם.');
const pointLight=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
link(a25+8,'flux powerData effData fluxSub fluxTimes lumens',19,r`\eta_E=\frac{\phi}{P}`,'מציבים נצילות והספק של גוף אחד. כופלים את שני האגפים בהספק כדי לבודד את שטף האור.');
link(a25+8,'intensity askHalf lampSub lampKeys lamp pole fourLamps poleValue store four count',19,r`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`,'בפיזור אחיד מחלקים את שטף האור בזווית המרחבית של תחום הפיזור.');
link(a25+8,'globe half',19,r`\omega=4\pi`,'זוהי הזווית המרחבית של כדור שלם בסטרדיאנים. קובעים איזה חלק מכדור שלם מתאים לתחום הפיזור בשאלה.');
link(a25+8,'formula trap cube cos cubePower farUse farKeys far nearUse nearKeys near addA sumA resultA generalB use1 first use2 second use3 third addB sumB resultB wrongAngle once',19,pointLight,'הזווית נמדדת מהאנך. מחשבים לכל עמוד בנפרד ומחברים את התרומות בלוקס.');

// Spring 2025 B · reform, 97162. Keep printed equations separate from the bank's working.
const reform25='2025-spring-b-reform-';
const phase25=r`U_{line}=\sqrt3\cdot U_{ph}`;
const earth25=r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`;
link(reform25+1,'source power va whyCos unitsVA parentheses keystrokes actual calc denominator house answer review recap',20,current,'בוחרים את האגף המתאים לנתונים. מתח שלוב בוולט והספק בוואט או בוולט־אמפר.')
link(reform25+1,'net phase',3,phase25,'במערכת סימטרית מחלקים את המתח השלוב בשורש שלוש.')
link(reform25+1,'formula both invert nominal limit word inverse ratio bound time threshold',11,earth25,'סכום עכבות המסלול הוא עכבת הלולאה הכוללת. משתמשים במתח מופעי.')
const lineZ25=r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`;
const volt25=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`;
const percent25=r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`;
link(reform25+2,'triangle givenA phi tangent qa pb capacitive pc pd',6,angle25,'מפרקים לצירים לפי הקוסינוס והסינוס של זווית ההספק.')
link(reform25+2,'current sc kva',20,current,'מכפילים בשורש שלוש ובמתח כדי לבודד את ההספק המדומה.')
link(reform25+2,'weighted weights oa reactive',8,lengths25,'מוסיפים את הצרכן הרביעי ואת הקטע הנוסף. ההספק מקבל אותם משקלים ממשיים.')
link(reform25+2,'zero equal',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`,'הקצוות שייכים לאותו מקור.')
link(reform25+2,'b budget minimum',6,percent25,'מפל באחוזים מתוך מתח ההזנה.')
link(reform25+2,'rx c resistance root z abs',13,lineZ25,'מכפילים את האורך ביחידות המתאימות לכל נתון.')
link(reform25+2,'drop active inductive units factor ps qs solve plug cutA cutB cutC sizeD critical subStart sub cancel end',7,volt25,'שורה תלת־מופעית לפי הספקי קטעים. הסימן הקיבולי כבר בתוך Q.')
link(reform25+2,'steady',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'זוהי שורת הקצר התלת־מופעי במתח נקוב. לחישוב המרבי עוברים לשורה הבאה.')
link(reform25+2,'max coefficient plugCurrent amps',11,max25,'עכבת הקצר היא גודל העכבה השקולה לשתי הדרכים במקביל.')
link(reform25+3,'source reactive calculator angle first firstQ second secondAngle tangent secondQ third thirdQ',6,angle25,'עבור הספק פעיל נתון מחלקים סינוס בקוסינוס ומקבלים טנגנס.')
link(reform25+3,'r rInput rt',12,rt,'הספק נחושת בוואט, מתח משני בוולט והספק נקוב בוולט־אמפר.')
link(reform25+3,'z zInput zt',12,zt,'הערך 7.5 הוא באחוזים ולכן מחלקים במאה.')
link(reform25+3,'x xInput xResult',12,r`X_{TR}=\sqrt{Z_{TR}^{2}-R_{TR}^{2}}`,'ההיגב הוא ניצב במשולש העכבה.')
link(reform25+3,'fall alt sub dropTotal target',21,r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\{}=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))\end{gathered}`,'מכיוון שחושבו שני ההספקים נוח להשתמש בשבר הראשון.')
link(reform25+3,'ratio supplyRatio ratioInput desired minus oneIdle one twoIdle two nameplate summary',21,tap,'בוחרים את הסימן פעם אחת. הירידה במספר ליפופי הראשוני מקטינה את היחס.')
link(reform25+3,'grid gridInput gridVal',12,r`X_s=\frac{U_n^2}{S_k}`,'הספק הקצר נתון במגה וולט־אמפר.')
link(reform25+3,'cable lineRule line lineVal longest extra lineOne',13,lineZ25,'הנתונים באוהם לקילומטר.')
link(reform25+3,'max maxLine ampSetup divide amps resultSetup result',11,max25,'לקצר תלת־מופעי מרבי מציבים את גודל העכבה בנקודה הנבדקת.')
link(reform25+3,'nominal',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_k}`,'סעיף ב׳ מבקש קצר תלת־מופעי מתמיד. בשורה הראשונה מציבים את המתח הנקוב.')
link(reform25+4,'power reactive copper derive angle calc q unity',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים גדלים ומקבלים טנגנס מחלוקת הסינוס בקוסינוס. בתאורה הזווית אפס.')
link(reform25+4,'ib ibKeys full',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'עמ׳ 20, פרק 7. מציבים הספק מדומה בוולט־אמפר ומתח בין מופעים בוולט.')
link(reform25+4,'drop percent passed altpct recap',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'בסעיף 2.1 משווים את מפל המתח למתח הקווי של 400 וולט.')
link(reform25+4,'knapp formula readI readR readX avoid all substitute volts altfall repeat right',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'עמ׳ 6, סעיף 2.1, קנאפ לרשת תלת־מופעית. עם זרם העבודה הכולל מציבים את ההתנגדות ואת ההיגב השקולים.')
link(reform25+4,'assume parallel',13,lineZ25,'קו הולכה. ההתנגדות וההיגב תלויים באורך ובנתוני הכבל.')
link(reform25+4,'rho',6,r`\rho_{\mathrm{Cu}}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך ייחוס לנחושת. התנגדות סגולית של 0.022 היא הנחת הדוגמה לכבל חם.')
link(reform25+4,'resistance',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'קטע יחיד באורך 60 מטר לכל מוליך.')
link(reform25+4,'react',8,r`X_\Sigma=X_0\cdot\sum l_i`,'נתון ההיגב בדוגמה באוהם לקילומטר. ממירים את האורך לקילומטרים.')
link(reform25+4,'rEq xEq trap double',8,r`\begin{gathered}R_\Sigma=\frac{\rho}{A}\cdot\sum l_i\quad X_\Sigma=X_0\cdot\sum l_i\\Z_\Sigma=R_\Sigma+jX_\Sigma\end{gathered}`,'מחשבים תחילה מסלול אחד. בהנחת כבלים זהים וצימוד זניח מחלקים כל רכיב בשלוש.')
link(reform25+5,'xl coil calc reactance freq',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_p=2\pi\cdot f\cdot L_p`,'בעמוד זה מוצג סליל כיבוי. הקשר האחרון תקף גם לסליל של ענף העומס. מתח הסליל לבדו אינו מתח הענף כולו.')
link(reform25+5,'branch actual current other',5,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'הביטוי האחרון נותן את גודל זרם הענף מתוך המתח והעכבה שלו. במשולש שלם מתח הענף הוא המתח הקווי.')
link(reform25+5,'conjugate',6,r`S=U\cdot I^*`,'בכל ענף כופלים את המתח בצמוד המרוכב של הזרם באותו ענף.')
link(reform25+5,'angles summary',5,r`\begin{gathered}I_{AB}=\frac{U_{AB}\angle30^\circ}{Z_{AB}\angle\varphi_{AB}^\circ}\\I_{CA}=\frac{U_{CA}\angle150^\circ}{Z_{CA}\angle\varphi_{CA}^\circ}\end{gathered}`,'מזהים את שני הענפים הנפגשים בקודקוד הראשון.')
link(reform25+5,'law minus quick vector',5,r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`,'במשוואת החיסור מציבים את זוויות הזרמים שחושבו.')
link(reform25+5,'xy parts',6,vector25,'שומרים את הסימן של כל רכיב.')
link(reform25+5,'rel ratio',6,angle25,'מחלקים את ההספק הפעיל בגודל ההספק המדומה.')
link(reform25+5,'phaseLaw ph',3,phase25,'מחלקים את שני האגפים בשורש שלוש.')
link(reform25+5,'coords',3,r`U_{phA}\angle0^\circ,\quad U_{phB}\angle{-120^\circ},\quad U_{phC}\angle120^\circ`,'מופעים שני ושלישי ביחס לראשון.')
link(reform25+5,'compare constant',20,current,'הנוסחה בעמוד זה מתייחסת להספק החשמלי בכניסה.')
link(reform25+5,'loss',9,heating25,'אלה הפסדים בהתנגדות המוליך, בנפרד מהספק העומס.')
link(reform25+5,'complex',5,r`\begin{gathered}S_\Sigma=U_{AB}\angle30^\circ\cdot I_{AB}^*\\{}+U_{BC}\angle{-90^\circ}\cdot I_{BC}^*\\{}+U_{CA}\angle150^\circ\cdot I_{CA}^*\end{gathered}`,'הכוכבית מציינת צמוד מרוכב.')
link(reform25+5,'target ideal choice first second calc2',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הטנגנס הראשון כפול ההספק הפעיל הוא ההספק ההיגבי הקיים.')
link(reform25+5,'deltaC micro micro60',16,r`\begin{gathered}Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C\\ C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}\end{gathered}`,'מתח המופע של הקבל הוא 400 וולט בחיבור משולש.')
link(reform25+6,'a remain percent verify',6,percent25,'את האחוז מקבלים מחלוקת המפל במתח וכפל במאה.')
link(reform25+6,'work powerLaw angle pb pc pe',6,angle25,'כל לוח מחושב לפי מה שנתון בו. החלק הממשי פעיל והמדומה היגבי.')
link(reform25+6,'base pd amps',20,current,'משתמשים במתח הקווי ובגודל ההספק התלת־מופעי.')
link(reform25+6,'x mx ux check',7,volt25,'לחתכים שונים מחשבים את החלק הפעיל לכל קטע עם החתך שלו לפני החיבור.')
link(reform25+6,'density weighted j',10,r`j=\frac{\Delta U_{a\%}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`,'במונה רק אחוז המפל הפעיל ובמכנה סכום משוקלל של אורכי הקטעים.')
link(reform25+6,'sizes',10,r`A_i=\frac{I_i}{j}`,'מחלקים כל זרם באותה צפיפות.')
link(reform25+6,'b sum',10,r`\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}`,'החתך נמצא בתוך הסכום כי הוא משתנה מקטע לקטע.')
link(reform25+6,'example factor',9,heating25,'מחשבים קטע אחד של רשת תלת־מופעית.')
link(reform25+6,'induct total',23,r`\Delta Q_L=3\times I^2\times X_0\times L`,'מתאימים את יחידת האורך ליחידת ההיגב.')
link(reform25+6,'input target phi goal qc',16,compensation,'ההספק הפעיל במקור כולל את הפסדי הקו.')
link(reform25+6,'e real sub flip rated summary',16,r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,'עם גרש מסומן הערך בפועל. ללא גרש מסומן הערך הנקוב.')
link(reform25+7,'a',22,r`Z=0,\quad Z=R,\quad Z=X_L`,'הסימונים מתארים הארקה ישירה, דרך נגד או דרך סליל. באפס מבודד אין חיבור מכוון לאדמה.')
link(reform25+7,'direct',22,r`Z=0`,'האפס מחובר ישירות לאדמה במודל האידיאלי.')
link(reform25+7,'resistor',22,r`Z=R`,'מתייחסים לעכבה שבין נקודת האפס לאדמה.')
link(reform25+7,'coil',22,r`\begin{gathered}Z=X_L,\qquad I_{CK}=3\cdot I_C\\ I_L=I_{CK}\end{gathered}`,'בכוונון מלא משווים את גודלי הזרמים המנוגדים במודל קיבולי סימטרי.')
link(reform25+7,'cap tune',22,susceptance,'הקיבול הכולל הוא קיבול ליחידת אורך כפול אורך. משתמשים בפאראד לקילומטר ובקילומטרים.')
link(reform25+7,'missing',22,r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\B=\frac1{X_C}=\omega\cdot C_0\cdot l\end{gathered}`,'מציבים את B במקום אחד חלקי ההיגב הקיבולי.')
link(reform25+7,'formula apparent setHigh high setLow low',20,current,'עבור השנאי מציבים את ההספק המדומה הנקוב ואת המתח הקווי בצד הנבדק.')
link(reform25+7,'voltage line phase',3,phase25,'מתח הקו במערכת סימטרית גדול פי שורש שלוש ממתח המופע.')
link(reform25+7,'source summary',12,r`X_s=\frac{U_n^2}{S_k}`,'כאשר הספק הקצר שואף לאינסוף, היגב המקור שואף לאפס.')
link(reform25+7,'trans million sub',12,zt,'מייחסים את עכבת השנאי לצד המנועים. המתח בנוסחה הוא קווי.')
link(reform25+7,'assume',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'בשורש מציבים את גודל העכבה. בהיעדר נתון על הרכיב הפעיל משתמשים בקירוב השראתי.')
link(reform25+7,'z root keys min verify',22,neutralR,'הזרם במודל הטורי נקבע באמצעות המתח המופעי וגודל העכבה.')
link(reform25+8,'point equal add check be lux',19,light,'הגובה הוא המרחק האנכי בין הגוף למישור המדידה. הזווית נמדדת מהאנך.')
link(reform25+8,'flux solid answer',19,r`I_{\alpha0}=\frac{\phi}{\omega}`,'הסימון לזווית מרחבית בנוסחאון הוא אומגה. כאן משתמשים באומגה גדולה לאותה זווית.')
link(reform25+8,'eta watt',19,r`\eta_E=\frac{\phi}{P}`,'מבודדים את ההספק באמצעות כפל בהספק וחלוקה בנצילות האורית.')

link(reform25+9,'max factor highI highResult lowI lowResult',11,max25,'מציבים במכנה את גודל עכבת המסלול למופע, מיוחס לצד הלוח. המקדם 1.1 כבר נמצא במונה.')
link(reform25+9,'components ztotal',12,r`\underline Z_{TR}=R_{TR}+jX_{TR}`,'רכיבי העכבה במילי־אוהם. האות T בפתרון מייצגת את השנאי.')
link(reform25+9,'res rt rtResult',12,rt,'הפסדי הנחושת הנקובים בוואט. המתח הקווי במשני בוולט וההספק הנקוב בוולט־אמפר.')
link(reform25+9,'z zt ztResult',12,zt,'מתח הקצר נתון באחוזים. המספר שש במונה והמאה במכנה.')
link(reform25+9,'x root rootResult',12,r`X_{TR}=\sqrt{Z_{TR}^{2}-R_{TR}^{2}}`,'כל ההפרש מתחת לשורש. שני האיברים באותה יחידת עכבה בריבוע.')
link(reform25+9,'reflect turns high low',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'כאן המתח בנקודת הקצר הוא 400 וולט. המתח במכנה נקבע לפי הצד שאליו מתייחס נתון העכבה.')
link(reform25+9,'polar inverse first tangent example newS snew pfSetup pf',6,angle25,'P ו־Q הם הניצבים במשולש ההספקים. גודל ההספק המדומה הוא היתר.')
link(reform25+9,'comp phi1 phi2 plug qc',16,compensation,'הזווית הראשונה מתארת את המצב הקיים בכל המפעל והשנייה את מקדם ההספק הרצוי.')
link(reform25+9,'ic amps current',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'מחשבים עבור הספק עיוור של יחידה בודדת בוואר ומתח שלוב בוולט.')
link(reform25+9,'lineI ratio same cancel betaSetup beta answerD',20,current,'משתמשים באגף הימני פעם עם ההספק בפועל ופעם עם ההספק הנקוב. בשני המצבים אותו מתח שלוב.')
link(reform25+9,'transition number watts threshold rated limit',21,r`\beta=\sqrt{\frac{N\cdot(N+1)\cdot\Delta P_{fe}}{\Delta P_{cun}}}`,'בוחרים בשורת חיבור שנאי נוסף. ההפסדים מתייחסים לשנאי יחיד והמקדם כפול דירוגו נותן את עומס המעבר הכולל.')
link(reform25+9,'share split',21,r`S_1=\frac{S_T}{\frac{S_{1n}}{U_{K1\%}}+\frac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,'בשורה האחרונה בעמוד, משקלו של כל שנאי נקבע לפי ההספק הנקוב שלו חלקי מתח הקצר באחוזים.')
link(reform25+9,'loss two equal below above',24,losses25,'הנוסחה לשנאי יחיד. לשני שנאים זהים מציבים בכל אחד חצי מההעמסה ומחברים את שני ההפסדים.')

// Summer 2025 B · Q6. The printed expressions are shared by both switch states.
{
 const id='2025-summer-b-6';
 link(id,'transformers txFormula t1 t1va t1ohm milli t2 secondX',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,
  'השורה הראשונה מתארת את העכבה המרוכבת. בשנייה מחשבים את גודלה באוהם לפי מתח הקצר באחוזים, המתח המשני בוולט וההספק הנקוב בוולט־אמפר.');
 link(id,'neglect reactive',12,r`\begin{gathered}X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\Z_{TR}=jX_{TR}\end{gathered}`,
  'השורה השנייה חלה בהיעדר נתונים על הרכיב הפעיל של השנאי. במקרה זה מזניחים את התנגדותו. התנגדות הכבל נשארת בחישוב.');
 link(id,'cable cableUnit length r0 x0 cableZ cableTwo',13,lineZ25,
  'ממירים את אורך הכבל לקילומטרים. כופלים בנפרד בהתנגדות ובהיגב לקילומטר, ואז מחברים את הרכיב הממשי ואת הרכיב המדומה.');
 link(id,'loads s1 amps1 active pf usePf amps',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
  'משתמשים בקשר התלת־מופעי לעומס הנתון. בענף הראשון נתון הספק מדומה. בענף השני נתון הספק פעיל ולכן מציבים במכנה גם את מקדם ההספק.');
 link(id,'angle deg lag lagAngle',6,r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`,
  'מוצאים את הזווית בקוסינוס הפוך במצב מעלות. לעומס השראי בוחרים בסימן מינוס כי הזרם מפגר אחרי המתח.');
 link(id,'ohm cmplx drops topDrop bottomDrop',3,r`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}`,
  'משורת הזרם בדוגמת הכוכב לוקחים את חוק אוהם המרוכב. כופלים בעכבה כדי לבודד את המתח ומיישמים על כל ענף בשקול למופע אחד. חיבור השנאים נשאר כפי שמופיע בשאלה.');
 link(id,'grid xs gridValue gridResult',12,r`X_s=\frac{U_n^2}{S_k}`,
  'מייחסים את היגב הרשת לצד של 400 וולט. ממירים את הספק הקצר לוולט־אמפר כדי לקבל את ההיגב באוהם.');
 link(id,'phasePhase loop sub2 nominal2 units',11,r`I_{K2ph}=\frac{U_n}{2\cdot Z_K}`,
  'בקצר בין שני מופעים הזרם יוצא במופע אחד וחוזר בשני. במכנה מופיעה פעמיים עכבת המסלול למופע. וולט חלקי מיליאוהם נותן קילו־אמפר.');
 link(id,'rated rated3 ratedResult',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,
  'בשורת הקצר התלת־מופעי במתח הנקוב מציבים מתח שלוב וגודל של עכבת מסלול למופע אחד. התוצאה היא זרם יעיל.');
 link(id,'max3 assumption sub3 rms3 high3 closed',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,
  'בשורת זרם הקצר המרבי מכפילים את המתח הנקוב ב־1.1 פעם אחת. לאחר סגירת המקשר מציבים את גודל העכבה השקולה החדשה.');
 link(id,'timeConstant tauFormula tauInput tauOpen tauClosed',13,r`\tau=\frac LR=\frac{X_L}{\omega\cdot R}`,
  'משתמשים בהיגב ובהתנגדות של אותו מעגל ובאותן יחידות. אחרי סגירת המקשר מחשבים שוב את קבוע הזמן בשניות.');
 link(id,'k half phiK sine1 sine2 tau expValue coefficient reapply peak2',13,r`\begin{gathered}K_{shok}=\Big[\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\{}+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\Big]\end{gathered}`,
  'בקירוב המודפס מעל הנוסחה מניחים התחלה במעבר המתח באפס וזווית עכבה של 90°. בתדר 50 הרץ עוברות 180° במאית השנייה. במעריך מציבים את קבוע הזמן שחושב למצב המקשר.');
 link(id,'peakFormula shock peakResult closedInput closedShock closedPeak',13,r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,
  'מציבים את זרם הקצר היעיל הכולל ואת מקדם ההלם מאותו מצב של המקשר. התוצאה היא זרם השיא.');
 link(id,'section w',14,r`W=\frac{b^2\cdot h}{6}`,
  'בשורה של פס מאונך מעלים את העובי בריבוע. מציבים מידות בסנטימטרים ומקבלים את מומנט ההתנגדות בסנטימטרים מעוקבים.');
 link(id,'inertia',15,r`J=\frac{b^3\cdot h}{12}`,
  'בשורה של פס מאונך מעלים את העובי בשלישית. מומנט ההתמד של שטח החתך נמדד בסנטימטרים בחזקה רביעית ומשמש לחישוב התדר העצמי.');
 link(id,'square forceInput force forceResult',14,force25,
  'מציבים את זרם ההלם בקילו־אמפר. המרחק בין המבודדים במונה והמרחק בין מרכזי הפסים במכנה, שניהם בסנטימטרים. הכוח מתקבל בקילוגרם־כוח.');
 link(id,'stress precision',14,stress25,
  'כופלים את הכוח במרחק בין המבודדים ומחלקים במכפלה של 12 במומנט ההתנגדות. משווים את מאמץ הכפיפה לגבול שבטבלה באותן יחידות.');
 link(id,'resonance mass',15,r`G=g_0\cdot h\cdot b`,
  'כופלים את צפיפות הנחושת בשטח החתך. התוצאה היא המסה בקילוגרמים לכל סנטימטר אורך של הפס.');
 link(id,'naturalFormula natural',15,r`f_0=\frac{112}{l^2}\cdot\sqrt{\frac{E\cdot J}{G}}`,
  'מודדים את המרחק בין המבודדים בסנטימטרים ומעלים אותו בריבוע מחוץ לשורש. בתוך השורש מחלקים את מכפלת מודול האלסטיות ומומנט ההתמד במסה ליחידת אורך.');
 link(id,'excitation bands firstBand secondBand',15,r`\begin{gathered}100\,\mathrm{Hz}\pm10\%\\50\,\mathrm{Hz}\pm10\%\end{gathered}`,
  'מוסיפים ומחסרים עשרה אחוזים מכל אחד מתדרי המרכז. בודקים שהתדר העצמי של הפס נמצא מחוץ לשני התחומים.');
}

// Spring B 2025 · 90624
const regular25="2025-spring-b-";
link(regular25+1,'phase',3,phase25,'בחיבור כוכב מחלקים את שני האגפים בשורש שלוש לקבלת המתח המופעי.')
link(regular25+1,'power convert calc amps balanced calcHouse home fullCalc fullI',20,current,'להספק פעיל משתמשים בשבר עם הקוסינוס.')
link(regular25+1,'time',14,thermal25,'קשר תרמי בפרק פסי צבירה. בכבל בודקים גם את הוראות תקנה 10, עמ׳ 375–376.')
link(regular25+1,'formula inverse nominal value word check fix',11,earth25,'המכנה כולל את מסלול ההלוך והחזרה.')
link(regular25+2,'a trig givenA sa deg phi tanA qa sb negative cosB pb cosC pc pd qd',6,angle25,'הציר הממשי הוא ההספק הפעיל. הציר המדומה הוא ההספק העיוור עם סימנו.')
link(regular25+2,'sc solveC kva',20,current,'בזרם קווי מציבים הספק תלת־מופעי כולל ומתח בין מופעים. בוחרים באגף המתאים לנתון.')
link(regular25+2,'rule weights weightsB explain active oa oaResult react',8,lengths25,'מוסיפים את D ואת הקטע האחרון.')
link(regular25+2,'zero',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\cdot(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\{}=\frac{U_{high}-U_{low}}{\sqrt3\cdot Z_\Sigma}\end{gathered}`,'הפרש מתחי הקצוות קובע את זרם האיזון.')
link(regular25+2,'b drop minimum',6,percent25,'מפל באחוזים נמדד ביחס למתח הייחוס. מבודדים וולטים בכפל במתח וחלוקה במאה.')
link(regular25+2,'parts xr xResult allowed derive area answer each add verify',7,volt25,'הספקים בוואט ובוואר, אורכים במטרים.')
link(regular25+2,'rx magnitude impedance',13,lineZ25,'מכפילים כל נתון ליחידת אורך באורך המתאים. מחברים התנגדות והיגב כמרכיבים ניצבים.')
link(regular25+2,'nominal',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_k}`,'שורת הקצר התלת־מופעי במתח נקוב. לחישוב המרבי יש בנוסחאון שורה נפרדת.')
link(regular25+2,'max keystrokes amps far',11,max25,'לזרם קצר מרבי מציבים את גודל העכבה למופע, בנקודת הקצר. מקדם המתח במונה מופיע פעם אחת.')
link(regular25+3,'phase input',3,phase25,'בחיבור כוכב מחלקים את שני האגפים בשורש שלוש לקבלת המתח המופעי.')
link(regular25+3,'r res',12,rt,'הפסדי הנחושת הנקובים בוואט וההספק הנקוב בוולט־אמפר. ריבוע של כל גודל בנפרד.')
link(regular25+3,'z zt',12,zt,'מציבים את המספר הנקוב באחוזים. החלוקה במאה כבר בנוסחה.')
link(regular25+3,'x',12,r`X_{TR}=\sqrt{Z_{TR}^{2}-R_{TR}^{2}}`,'העכבה היא היתר. מחסרים את ריבוע ההתנגדות לפני הוצאת השורש.')
link(regular25+3,'current',20,current,'בזרם קווי מציבים הספק תלת־מופעי כולל ומתח בין מופעים. בוחרים באגף המתאים לנתון.')
link(regular25+3,'drop sub',21,r`\begin{gathered}\Delta U_{TR}=\frac{P R_{TR}+Q X_{TR}}{U_B}\\=\sqrt3 I(R_{TR}\cos\varphi+X_{TR}\sin\varphi)\end{gathered}`,'כאשר ההספקים ידועים משתמשים בשבר הראשון. באגף השני מופיע זרם קווי.')
link(regular25+3,'angle sine',6,angle25,'הציר הממשי הוא ההספק הפעיל. הציר המדומה הוא ההספק העיוור עם סימנו.')
link(regular25+3,'target rated required plus isolate steps tap out',21,tap,'הסימן מתייחס לליפופי הצד הראשוני. משווים את היחס הדרוש לדרגות הזמינות.')
link(regular25+3,'grid',12,r`X_s=\frac{U_n^2}{S_k}`,'המתח במונה קובע לאיזה צד מיוחס ההיגב.')
link(regular25+3,'wire react high feedR feedX single segment',13,lineZ25,'מכפילים כל נתון ליחידת אורך באורך המתאים. מחברים התנגדות והיגב כמרכיבים ניצבים.')
link(regular25+3,'reflect shift',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'יחס המתחים בריבוע. במונה המתח בצד שאליו מעבירים את העכבה.')
link(regular25+3,'series',12,r`\underline Z_{TR}=R_{TR}+jX_{TR}`,'שומרים על הציר הממשי והציר המדומה בנפרד עד חישוב הגודל.')
link(regular25+3,'nominal',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_k}`,'שורת הקצר התלת־מופעי במתח נקוב. לחישוב המרבי יש בנוסחאון שורה נפרדת.')
link(regular25+3,'max amps rms',11,max25,'לזרם קצר מרבי מציבים את גודל העכבה למופע, בנקודת הקצר. מקדם המתח במונה מופיע פעם אחת.')
link(regular25+3,'peak ratioB factor shock',13,shock,'זרם ההלם הוא ערך שיא. את המקדם קוראים לפי יחס ההתנגדות להיגב.')
link(regular25+4,'power pSide qSide derive tan angle calc q unity noDiv',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים גדלים ומקבלים טנגנס מחלוקת הסינוס בקוסינוס. בתאורה הזווית אפס.')
link(regular25+4,'ib lineVoltage ibKeys full',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'עמ׳ 20, פרק 7. מציבים הספק מדומה בוולט־אמפר ומתח בין מופעים בוולט.')
link(regular25+4,'drop pct percent passed limit altpct selected recap',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'בסעיף 2.1 משווים את מפל המתח למתח הקווי של 400 וולט.')
link(regular25+4,'knapp formula row readI readR readX which avoid all sumI again ready substitute volts altfall altV repeat right',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'עמ׳ 6, סעיף 2.1, קנאפ לרשת תלת־מופעית. עם זרם העבודה הכולל מציבים את ההתנגדות ואת ההיגב השקולים.')
link(regular25+4,'assume parallel combine',13,lineZ25,'קו הולכה. ההתנגדות וההיגב תלויים באורך ובנתוני הכבל.')
link(regular25+4,'rho',6,r`\rho_{\mathrm{Cu}}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך ייחוס לנחושת. התנגדות סגולית של 0.022 היא הנחת הדוגמה לכבל חם.')
link(regular25+4,'resistance',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`,'קטע יחיד באורך 80 מטר לכל מוליך.')
link(regular25+4,'react',8,r`X_\Sigma=X_0\cdot\sum l_i`,'נתון ההיגב בדוגמה באוהם לקילומטר. ממירים את האורך לקילומטרים.')
link(regular25+4,'rEq xEq trap grouped double eqEnd',8,r`\begin{gathered}R_\Sigma=\frac{\rho}{A}\cdot\sum l_i\quad X_\Sigma=X_0\cdot\sum l_i\\Z_\Sigma=R_\Sigma+jX_\Sigma\end{gathered}`,'מחשבים תחילה מסלול אחד. בהנחת כבלים זהים וצימוד זניח מחלקים כל רכיב בארבע.')
link(regular25+5,'phase vectors',3,r`U_{phA}\angle0^\circ,\quad U_{phB}\angle{-120^\circ},\quad U_{phC}\angle120^\circ`,'במקור הכוכב מפרידות 120 מעלות בין המופעים.')
link(regular25+5,'xl why plug reactance frequency reactance60',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'היגב סליל. מציבים את ההשראות בהנרי ואת התדר בהרץ.')
link(regular25+5,'law labels division whyNot minus result check',5,r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`,'בשורת החיסור משתמשים בזוויות זרמי הענפים.')
const branch12=r`I_{AB}=\frac{U_{AB}\angle30^\circ}{Z_{AB}\angle\varphi_{AB}^\circ}`,branch31=r`I_{CA}=\frac{U_{CA}\angle150^\circ}{Z_{CA}\angle\varphi_{CA}^\circ}`;
link(regular25+5,'fractions',5,r`\begin{gathered}${branch12}\\${branch31}\end{gathered}`,'בכל מכנה מציבים את זווית העכבה של אותו ענף.')
link(regular25+5,'one',5,branch12,'ענף 12 מתאים לענף AB בנוסחאון.')
link(regular25+5,'two',5,branch31,'ענף 31 מתאים לענף CA בנוסחאון.')
link(regular25+5,'branchSize impedance',5,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'הזרם בפאזה של המשולש הוא זרם הענף.')
link(regular25+5,'full ratio',5,r`U_{AB}\angle30^\circ,\quad U_{BC}\angle{-90^\circ},\quad U_{CA}\angle150^\circ`,'כל צלע במשולש נמצאת בין שני קווים.')
link(regular25+5,'components',6,vector25,'מפרקים כל זרם לרכיב ממשי ולרכיב מדומה.')
link(regular25+5,'power relation relative pf cos60 newpf',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'זווית ההספק היא הפרש הזוויות של המתח והזרם באותו ענף.')
link(regular25+5,'phaseLaw phaseU star',3,phase25,'במקור סימטרי מחלקים את המתח השלוב בשורש שלוש.')
link(regular25+5,'fixed condition current eq',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בהספק של כל העומס ובמתח השלוב.')
link(regular25+5,'loss lossOne',10,r`\Delta P=3\cdot\rho\cdot\sum_1^n\frac{I_i^2\cdot l_i}{A_i}`,'סכום ההפסדים ברשת תלת־מופעית. כאן יש קטע אחד.')
link(regular25+5,'heat',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'הזרם הוא זרם הקו וההתנגדות היא של מוליך אחד.')
link(regular25+6,'ph isolate keyY volts',3,phase25,'בחיבור כוכב מאוזן מחלקים את שני האגפים בשורש שלוש לקבלת המתח המופעי.')
link(regular25+6,'current denominator plug ib',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים הספק כניסה תלת־מופעי כולל ומתח בין מופעים. בוחרים בשבר המתאים להספק הפעיל.')
link(regular25+6,'branch angle',5,r`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`,'לפי חוק הזרמים מחסרים את הפאזורים בכיוונים שסומנו במשולש.')
link(regular25+6,'loss res divide cancel',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'שלושה מוליכים בעלי התנגדות שווה. הזרם בנוסחה הוא זרם הקו האפקטיבי.')
link(regular25+7,'fault leak',22,r`\begin{gathered}I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C\\I_{CK}=3\cdot I_C\end{gathered}`,'במודל הסימטרי השורה הראשונה מתייחסת לכל מופע תקין, והשנייה לסכום הווקטורי בנקודת התקלה.')
link(regular25+7,'ic',22,r`I_C=\frac{U_{ph}}{X_C}`,'זרם טעינה למופע במצב תקין.')
link(regular25+7,'length missing caveat',22,susceptance,'קיבול ליחידת אורך כפול אורך נותן את הקיבול הכולל למופע.')
link(regular25+7,'long',22,r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\B=\frac1{X_C}=\omega\cdot C_0\cdot l\end{gathered}`,'מציבים את B במקום אחד חלקי ההיגב הקיבולי.')
link(regular25+7,'coil',22,r`I_L=I_{CK}`,'בפיצוי מלא זרם הסליל שווה בגודלו לזרם הקיבולי הכולל בתקלה.')
link(regular25+7,'coilL',22,r`\begin{gathered}X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\\L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\\L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}\end{gathered}`,'שתי נוסחאות ישירות להשראות. בוחרים לפי הנתונים.')
link(regular25+7,'voltage phase phaseKeys volts',3,phase25,'במערכת מאוזנת מחלקים את המתח השלוב בשורש שלוש לחישוב מתח המופע.')
link(regular25+7,'formula activePower apparent choose setHigh high setLow low',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'מציבים הספק תלת־מופעי ומתח בין מופעים באותו צד של השנאי.')
link(regular25+7,'network grid ideal',12,r`X_s=\frac{U_n^2}{S_k}`,'המתח במונה קובע לאיזה צד מיוחס ההיגב.')
link(regular25+7,'transformer numerator denominator sub',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'מציבים את המספר הנקוב באחוזים. החלוקה במאה כבר בנוסחה.')
link(regular25+7,'assumption assume',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\Z_{TR}=jX_{TR}\end{gathered}`,'בשורה השנייה משתמשים בגודל העכבה. השורה האחרונה היא קירוב בהיעדר נתוני התנגדות.')
link(regular25+7,'r ratioZ minus meaning rightAngle openRoot keyVolts divide square keys min end',22,neutralR,'ההיגב וההתנגדות ניצבים. שני הריבועים נמצאים מתחת לשורש.')
link(regular25+7,'verify limit recall',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'בדיקה במודל הטורי של ענף הנגד. את הזרם הקיבולי בודקים בנפרד.')
link(regular25+8,'formula p candle cosine h2 sum all multiply factor divide firstTerm secondTerm numerator parentheses powerKey denominator quotient calc verify calcB numeric cosB heightB lux halfB',19,light,'למשטח אופקי מציבים גובה אנכי וזווית בין האנך לקרן. מעלים את הקוסינוס בחזקה שלישית.')
link(regular25+8,'flux omega globe solid toFlux fluxKeys one answer',19,r`I_{\alpha0}=\frac{\phi}{\omega}`,'עוצמה אחידה בתחום הזווית המרחבית. כופלים בזווית בסטרדיאנים לקבלת לומן.')
link(regular25+8,'eta isolatePower power powerKeys watt',19,r`\eta_E=\frac{\phi}{P}`,'נצילות אורית נמדדת בלומן לוואט. מבודדים את ההספק החשמלי של גוף אחד.')
link(regular25+9,'max why highI lowI',11,max25,'לזרם קצר מרבי מציבים את גודל העכבה למופע, בנקודת הקצר. מקדם המתח במונה מופיע פעם אחת.')
link(regular25+9,'parts complex add low',12,r`\underline Z_{TR}=R_{TR}+jX_{TR}`,'שומרים על הציר הממשי והציר המדומה בנפרד עד חישוב הגודל.')
link(regular25+9,'rt res',12,rt,'הפסדי הנחושת הנקובים בוואט וההספק הנקוב בוולט־אמפר. ריבוע של כל גודל בנפרד.')
link(regular25+9,'alt',12,r`R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}`,'החלופה המשתמשת באחוז מתח קצר פעיל. כאן נתונים הפסדי הנחושת ולכן נשתמש בהם.')
link(regular25+9,'altx',12,r`X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'החלופה המשתמשת באחוז מתח קצר היגבי. כאן נתון רק אחוז מתח הקצר הכולל.')
link(regular25+9,'z zt milli',12,zt,'מציבים את המספר הנקוב באחוזים. החלוקה במאה כבר בנוסחה.')
link(regular25+9,'root react',12,r`X_{TR}=\sqrt{Z_{TR}^{2}-R_{TR}^{2}}`,'העכבה היא היתר. מחסרים את ריבוע ההתנגדות לפני הוצאת השורש.')
link(regular25+9,'reflect ratio high',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'יחס המתחים בריבוע. במונה המתח בצד שאליו מעבירים את העכבה.')
link(regular25+9,'s angle first more sum phi1 phi2 new pf',6,angle25,'הציר הממשי הוא ההספק הפעיל. הציר המדומה הוא ההספק העיוור עם סימנו.')
link(regular25+9,'comp qc',16,compensation,'שתי הזוויות מתייחסות לאותו הספק פעיל לפני הקיזוז ואחריו.')
link(regular25+9,'ic',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'מציבים הספק עיוור של סוללה אחת בוואר ומתח שלוב בוולט.')
link(regular25+9,'rated ratioI beta',20,current,'בזרם קווי מציבים הספק תלת־מופעי כולל ומתח בין מופעים. בוחרים באגף המתאים לנתון.')
link(regular25+9,'loss test',24,losses25,'לכל שנאי מחברים הפסד קבוע להפסד נחושת שתלוי בריבוע ההעמסה.')
link(regular25+9,'transition number plug threshold',21,r`\beta=\sqrt{\frac{N\cdot(N+1)\cdot\Delta P_{fe}}{\Delta P_{cun}}}`,'חיבור שנאי נוסף. מספר השנאים לפני החיבור הוא N. שני ההפסדים מתייחסים לשנאי יחיד.')
link(regular25+9,'share',21,r`S_1=\frac{S_T}{\frac{S_{1n}}{U_{K1\%}}+\frac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`,'משקל כל שנאי נקבע לפי ההספק הנקוב חלקי מתח הקצר באחוזים.')

// Spring A 2025 · 97162. Keep each original beside the corresponding substitution.
const reformA25='2025-spring-a-reform-';
link(reformA25+1,'ground z ineq isolate substitute bound reverse double half',11,earth25,'בוחנים את גודל הזרם בלולאה ומבודדים את העכבה המרבית.');
link(reformA25+1,'min minEarth reduced lowInput low',11,r`I_{k\min}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`,'מקור למקדם בלבד. במערכת שבשאלה מסלול החזרה הוא דרך ההגנה והאיפוס.');
link(reformA25+1,'energy month months year',20,r`W_{ya}=\sum P_i\cdot t_i`,'כל מכפלה נותנת אנרגיה. בטבלה כבר נתונה אנרגיה לחודש.');
link(reformA25+1,'save zero gross',16,r`\begin{gathered}\Delta W=(\Delta P_1-\Delta P_2)\cdot t\\C_W=\Delta W\cdot M\end{gathered}`,'חיסכון שנתי מהתקנת קבלים. נעזרים בעקרון המאזן.');
link(reformA25+1,'equal balance expand collect fraction fee calc',17,r`\begin{gathered}C_{Wn}=\Delta W\cdot M\cdot n\\B=b\cdot Q_C\\C_{Qn}=b\cdot Q_C\cdot(1+\frac{K\%}{100}\cdot n)\\C_{Wn}=C_{Qn}\end{gathered}`,'התאמה למערכת סולארית. את עלות ההשקעה בנוסחאון מחליפים ב־50 אלף שקלים.');

const qa2=reformA25+2;
link(qa2,'power alternatives powerInput sn',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'קוראים את השוויון הראשון בשורת ההספקים ולוקחים גודל.');
link(qa2,'xg approx genInput unit generator',12,r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'אחוז המתח ההיגבי שווה כאן בקירוב לאחוז מתח הקצר.');
link(qa2,'parallel divideLaw',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'מיישמים את השוויון הימני על כל ענף במקביל.');
link(qa2,'maximum voltage rmsSetup rms fault polar angleB target targetInput targetResult sumInput total',11,max25,'מייחסים את המתח ואת העכבה לאותו צד של השנאי.');
link(qa2,'instant',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\sqrt2\sin(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K)\\&\quad-\sqrt2 I_K\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}\end{aligned}`,'הזוויות בסינוס במעלות. איור לדוגמה עבור זווית התחלה אפס והתנגדות זניחה.');
link(qa2,'sinSetup sin crest three',11,ip25,'בפסגת הרכיב המחזורי הסינוס שווה לאחת.');
link(qa2,'factor limit shock',13,r`\begin{aligned}K_{shok}=&\left[\sin(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K)\right.\\&\left.{}+\sin(\varphi_K)\cdot e^{-0.01/\tau}\right]\end{aligned}`,'בחצי המחזור הראשון מקבלים את הגבול המחמיר של מקדם ההלם.');
link(qa2,'shockInput shockResult',13,shock,'הזרם בסימון סיגמה כולל את כל התרומות לקצר בנקודה A.');
link(qa2,'motors',13,r`I_{k\Sigma}=I_k+I_{st}`,'בתחתית עמ׳ 13 מתוארת תוספת זרם מנוע בקצר בהדקיו.');
link(qa2,'reflect refInput milli scaled',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'במונה מתח צד הקצר ובמכנה מתח צד הרכיב.');
link(qa2,'zt ztValue',12,zt,'מציבים בצד 400 וולט.');
link(qa2,'cu rtInput rt',12,rt,'משתמשים בהפסדי נחושת בעומס נקוב.');
link(qa2,'triangle xt xtValue react reactValue',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'אותו קשר פיתגורי חל גם על המסלול כולו.');
link(qa2,'add zb',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'מחברים לעכבת השנאי את היגב המקורות המשוקף.');
link(qa2,'henry isolate microInput inductance',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'מהשורה לסליל כיבוי מאמצים רק את הקשר בין היגב להשראות.');
link(qa2,'offset dc start ratioSetup ratioBefore ratioAfter',11,ia25,'בהצבת זמן אפס גורם הדעיכה שווה לאחת.');
link(qa2,'tau tauSetup before timeBefore after timeAfter',11,tau,'התדירות הזוויתית ברדיאנים לשנייה.');

const qa3=reformA25+3,qa4=reformA25+4;
const a6=reformA25+6,a7=reformA25+7,a8=reformA25+8,a9=reformA25+9;

// אביב תשפ״ה · מועד א׳ · שאלון 90624
link('2025-spring-a-1','fault formula denLoop zs volts sub move bound limit inverse large verify tripSum constant half',11,earth25,'לוקחים את גודל סכום העכבות בלולאת התקלה. במתח נקוב משווים את גודל הזרם לסף ההפעלה המיידית.');
link('2025-spring-a-1','reduce sag',11,r`I_{kmin}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`,'במקור הקצר הוא בין מופע לאפס. מכאן נשתמש רק במקדם המתח לבדיקת רגישות.');
link('2025-spring-a-1','power hours times annual',20,r`W_{ya}=\sum P_i\cdot t_i`,'סכום האנרגיות הפעילות לאורך השנה. בטבלה כבר נתונה האנרגיה לחודש.');
link('2025-spring-a-1','save',16,r`\Delta W=(\Delta P_1-\Delta P_2)\cdot t`,'במקור מדובר באנרגיה הנחסכת בעקבות התקנת קבלים.');
link('2025-spring-a-1','annualCost tariff annualSavings gross',16,r`C_W=\Delta W\cdot M`,'החיסכון הכספי השנתי. בשאלה מתאימים את האנרגיה ואת התעריף לתרחיש של המערכת הסולארית.');
link('2025-spring-a-1','savings mapCost',17,r`C_{Wn}=\Delta W\cdot M\cdot n`,'החיסכון הכספי המצטבר כעבור מספר שנים.');
link('2025-spring-a-1','capital adapt',17,r`B=b\cdot Q_C`,'במקור זו עלות סוללת קבלים. בשאלה נתונה העלות הכוללת של מערכת סולארית.');
link('2025-spring-a-1','charge percent feeCalc expense',17,r`C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)`,'שיעור שנתי קבוע מתוך ההשקעה המקורית. במודל הזה אין ריבית דריבית.');
link('2025-spring-a-1','balance new expand collect solve subYears',17,r`\begin{gathered}C_{Wn}=\Delta W\cdot M\cdot n\\B=b\cdot Q_C\\C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)\\C_{Wn}=C_{Qn}\end{gathered}`,'בנוסחאון משווים בין החיסכון המצטבר למחיר ההשקעה המצטבר. מתאימים את שני האגפים לתנאי השאלה.');
link('2025-spring-a-1','replace uLow subLow low',11,earth25,'הבדיקה כאן למופע ואדמה. מפחיתים את מתח המופע ל־90% ומשאירים במכנה את מלוא עכבת לולאת התקלה.');
link('2025-spring-a-1','years',17,r`C_{Wn}=C_{Qn}`,'נקודת האיזון במודל המותאם למערכת סולארית. זמן ההחזר תלוי בחיסכון השנתי נטו.');

link('2025-spring-a-2','powerLine magnitude sn',6,r`S=\frac P{\cos\varphi}\angle\varphi^\circ=\frac Q{\sin\varphi}\angle\varphi^\circ`,'בשורת ההספקים משתמשים בביטוי עם ההספק הפעיל. להיגב הגנרטור נדרש גודל ההספק המדומה.');
link('2025-spring-a-2','conjugate',6,r`S=U\cdot I^*`,'הכוכבית מציינת צמוד מרוכב של הזרם. בכתיב למופע כופלים את מתח המופע בצמוד הזרם המתאים.');
link('2025-spring-a-2','xg assumption enterX single',12,r`X_G=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}`,'בשורת גנרטור מופיע אחוז מתח הקצר ההיגבי. מייחסים לו את מלוא מתח הקצר רק בהזנחת ההתנגדות.');
link('2025-spring-a-2','nominal',11,r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,'קצר תלת־מופעי במתח נקוב. בשלב הבא בוחרים בשורת הזרם המרבי.');
link('2025-spring-a-2','maximum correction apply resultA applyB resultB inverse isolate goalInput goal verify warning sumSetup total backupCalc backupValue reverseBackup',11,r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,'זרם קצר מקסימלי. לחישוב גודל הזרם מציבים את גודל עכבת המסלול בצד התקלה.');
link('2025-spring-a-2','instant',11,r`\begin{gathered}i_k=i_p+i_a\\=I_K\sqrt2\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\{}-\sqrt2 I_K\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}\end{gathered}`,'בשורת הזרם הרגעי מחברים את שני הרכיבים באותו רגע.');
link('2025-spring-a-2','decay',11,r`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}`,'הרכיב הלא־מחזורי תלוי בזווית הופעת הקצר ובקבוע הזמן.');
link('2025-spring-a-2','sine sineResult',11,r`i_p=I_K\sqrt2\sin\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'בשורה זו האות הקטנה מסמנת את הרכיב המחזורי הרגעי.');
link('2025-spring-a-2','shock multiply shockResult',13,r`\begin{gathered}I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}\\I_{k\Sigma}=I_k+I_{st}\end{gathered}`,'זרם הלם ותוספת מנועים. כאן אין תרומת מנועים בחישוב.');
link('2025-spring-a-2','factor exp double',13,r`\begin{gathered}K_{shok}=\Big[\sin\Big(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\Big)\\{}+\sin(\varphi_K)\cdot e^{-0.01/\tau}\Big]\end{gathered}`,'מקדם ההלם בשיא הראשון בקירוב חצי מחזור ב־50 הרץ.');
link('2025-spring-a-2','tau',13,r`\tau=\frac LR=\frac{X_L}{\omega\cdot R}`,'בגבול של התנגדות השואפת לאפס קבוע הזמן גדל. אין להציב אפס במכנה.');
link('2025-spring-a-2','reflect ratio ohm convert milli',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'שיקוף עכבות. במונה המתח בנקודת הקצר ובמכנה המתח בצד המקורי של הרכיב.');
link('2025-spring-a-2','transformer cartesian real imaginary both',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'בשורת העכבה המרוכבת שומרים על הציר הממשי והציר המדומה בנפרד.');
link('2025-spring-a-2','totalZ zInput valueZ',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'בשורת אחוז הקצר הכולל מתקבל גודל עכבת השנאי. משתמשים במתח המשני הנקוב.');
link('2025-spring-a-2','cu resistance resistanceInput valueR',12,r`R_{TR}=\frac{\Delta P_{\rm cu}\cdot U_n^2}{S_n^2}`,'בוחרים בשורת הפסדי הנחושת כי האחוז הפעיל לא נמסר.');
link('2025-spring-a-2','xt valueX magnitudeB reactance targetX targetInput targetValue',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'ההיגב הוא ניצב במשולש. בסעיף ג׳ מיישמים אותו קשר על כל מסלול התקלה.');
link('2025-spring-a-2','heat',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'עמידות בהלם תרמי. לצורך השוואת החימום מתמקדים במכפלה שבמונה, בתנאי זמן וחומר זהים.');
link('2025-spring-a-2','force',14,r`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,'כוח על פס צבירה. זרם ההלם בקילו־אמפר, מרחקי המבדדים והפסים בסנטימטרים והכוח בקילוגרם־כוח.');
link('2025-spring-a-2','drop',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'נוסחת קאפ לרשת תלת־מופעית. מציבים את ההתנגדות וההיגב שנוספו לכל מופע.');
link('2025-spring-a-2','loss',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'בסעיף 2.2 משתמשים בשורה התלת־מופעית. ההתנגדות היא של ליפוף אחד.');
link('2025-spring-a-2','parallel parallelInput equivalentA equivalent divide crossing',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'נוסחת הזרם בפאזה. משתמשים בשבר הימני לכל ענף, משווים מתחים בחיבור מקביל ומחברים את הזרמים לפי חוק קירכהוף.');
link('2025-spring-a-2','omega isolateL inputL valueL micro smallL',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'בסעיף סליל פטרסן מופיע הקשר הכללי בין היגב, תדר והשראות. למשרן הטורי משתמשים בשוויון האחרון. מתח המופע של הרשת אינו המתח על המשרן לבדו.');
link('2025-spring-a-3','bookrho',6,r`\rho_{\rm Cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך העזר המודפס. לשאלה זו נתון במפורש ערך אחר.');
link('2025-spring-a-3','current active apparent pf icRule icSub icAnswer idRule idSub idAnswer',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'בוחרים לפי סוג ההספק הנתון. המתח במכנה הוא המתח הקווי הנקוב.');
link('2025-spring-a-3','complex lag deg bdeg bsub brect icAngle cdeg csub crect drect add activeWork activeSum reactSum joint polar tan mag theta comp capPath new normCalc norm genSave genAdd genFirst genPair genSecond',6,r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`,'בצרכן השראי בוחרים בסימן מינוס. בקבל בוחרים בסימן פלוס. משתמשים בזוויות במעלות.');
link('2025-spring-a-3','before',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'נוסחת קאפ לרשת תלת־מופעית. עוברים בעמ׳ 7 לזרמי הקטעים ולהצבה לפי אורכים.');
link('2025-spring-a-3','full dropA oneA dropR oneR km sign positive subA subR sumDrop totalDrop capEq capDelta isolate capSub capI capcheck check genDrop genA genR both',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n} I_{ai}\cdot l_i\\\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n} I_{ri}\cdot l_i\end{gathered}`,'בטבלה העליונה בוחרים רשת תלת־פאזית וזרמי קטעים. מחליפים את סימן הרכיב המדומה לפי ההערה בתחתית העמוד.');
link('2025-spring-a-3','capQ capMul capVA capResult',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'בשורת זרם בקבל האינדקס C מסמן את הקבל. כופלים את שני האגפים במכנה.');
link('2025-spring-a-3','heat',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'רשת תלת־מופעית. מציבים את גודל הזרם ואת ההתנגדות למוליך אחד.');
link('2025-spring-a-3','capLoss capDC capTerms power powerKW endLoss',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,'הפסדי הספק של קו, רשת תלת־פאזית, זרמי קטעים. קוראים את עמודת הוואט.');
link('2025-spring-a-3','convert',8,r`X_\Sigma=X_0\cdot\sum l_i`,'משתמשים בשורת ההיגב בלבד. כשההיגב נתון לאלף מטר, מציבים אורך בקילומטרים.');
// The two Spring A papers use the same printed equations for this feeder.
// Each recording has its own timestamps and step IDs.
for(const [key,ids] of [
 ['bookrho','bookrho'],
 ['current','current activePower apparent icSub icAnswer idRule idSub idAnswer'],
 ['complex','complex components lag deg bdeg brect cdeg crect ddeg drect add joint tan mag theta comp capPath new normCalc genSave genFirst genSecond'],
 ['full','full oneA dropA active dropR positive km react capEq genDrop genA genR'],
 ['convert','convertX'],
 ['capQ','capQ capMul multiply'],
 ['heat','three'],
 ['capLoss','heat capLoss terms capTerms endLoss']
]){
 const {page,tex,detail}=bookletStep('2025-spring-a-3',key);
 link(qa3,ids,page,tex,detail);
}

{
 const id='2025-spring-a-4';
 const powers=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const maxI=r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`;
 const segments=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`;
 link(id,'pages pf power angle',6,powers,'גודל ההספק המדומה מתקבל מהספק פעיל ומקדם הספק. הזווית נמדדת במעלות.');
 link(id,'law inverse tan motorsQ qm equipmentQ qe',6,powers,'משווים את שני הביטויים לגודל ההספק המדומה. כופלים בסינוס הזווית ומקבלים את ההספק העיוור. המחשבון במצב מעלות.');
 link(id,'lightsQ',6,powers,'בתאורה מקדם ההספק הוא אחד והזווית אפס. כופלים את גודל ההספק המדומה בסינוס אפס כדי להימנע מחלוקה באפס.');
 link(id,'sumq rect hyp powerKeys apparent',6,powers,'מחברים בנפרד הספקים פעילים והספקים עיוורים. במשולש ההספקים שני הסכומים הם הניצבים וגודל ההספק המדומה הוא היתר.');
 link(id,'full current numerator plug ib',20,maxI,'כאן מחשבים את זרם העבודה המרבי של המפעל. מציבים את גודל ההספק המדומה בוולט־אמפר ואת המתח השלוב בוולט.');
 link(id,'voltage sumdrop active lengths reactive',7,segments,'בטבלת מפל המתח בוולטים בוחרים רשת תלת־מופעית ושיטת הספקי קטעים. כאן יש קטע אחד.');
 link(id,'zero cancel only',7,segments,'מזניחים את היגב הכבל בלבד, לפי הוראת סעיף ב׳.');
 link(id,'area rhoSub numeratorDrop plugDrop volts',7,segments,'מציבים חתך כולל למופע, הספק בוואט ואורך במטרים.');
 link(id,'rho',6,r`\rho_{AL}=34^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'בשורת ההתנגדות הסגולית בוחרים אלומיניום. חזקה מינוס אחת פירושה אחד חלקי 34.');
 link(id,'percentLaw percent reverseLimit limit',6,percent25,'מחלקים את מפל המתח בוולטים במתח השלוב הנקוב וכופלים במאה. את האחוז משווים לגבול הנתון בשאלה.');
 link(id,'ruleCap writingCap firstTerm secondTerm diff subCap waitCap qc',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הזווית הראשונה היא הזווית הקיימת והשנייה היא הרצויה. ההפרש בין ההספקים העיוורים הוא הפיצוי הדרוש. הצבה בקילוואט נותנת קילוואר.');
 link(id,'theta capEntry deg',6,powers,'מחלקים את ההספק העיוור בפעיל. הטנגנס ההפוך של היחס נותן את הזווית הקיימת במעלות.');
 link(id,'angleTarget targetKey targetDeg',6,powers,'מקדם ההספק הרצוי הוא הקוסינוס של זווית היעד. משתמשים בקוסינוס הפוך כדי לקבל את הזווית במעלות.');
 link(id,'downCap pfCheck newpf',6,powers,'אחרי הקיזוז ההספק הפעיל נשאר קבוע. את זווית ההספק מחשבים מחדש עם ההספק העיוור שנותר.');
 link(id,'motorCurrent ratedSub rated',20,maxI,'מיישמים את הקשר התלת־מופעי על מנוע יחיד בעומס נקוב. מציבים את ההספק החשמלי שלו ואת מקדם ההספק שלו, ללא מקדם התלכדות.');
 link(id,'afterI reduced',20,maxI,'אחרי הקיזוז מציבים את מקדם ההספק החדש. לזרם שהתקבל יש משמעות כל עוד סוללת הקבלים מחוברת ופועלת.');
}

// Both papers use the same booklet entries. Keep the 97162 cue IDs and
// scan separate, especially for the generator question in part D.
for(const [key,ids,why] of [
 ['pf','pf vector'],
 ['law','law pGiven qGiven equal ratio derive inverse'],
 ['sumq','s'],
 ['full','current activePower apparentPower kilo ibKeys ib'],
 ['voltage','dropLaw dropA lengths zero plug plugPower'],
 ['rho','rho'],
 ['percent','percentLaw'],
 ['ruleCap','qc active difference capKeys sub'],
 ['motorCurrent','startLaw ratedSub'],
 ['full','startVA','השבר הימני קושר את זרם ההתנעה להספק המדומה. כופלים בשורש שלוש ובמתח הקווי.'],
 ['law','missing','לוקחים את הגודל בשבר הראשון ומבודדים את ההספק הפעיל. דרוש מקדם ההספק בזמן ההתנעה.'],
]){
 const {page,tex,detail}=bookletStep('2025-spring-a-4',key);
 link(qa4,ids,page,tex,why??detail);
}
{
 const id='2025-spring-a-5';
 link(id,'lineLaw isolate phaseIn phase both still sameIn same',3,phase25,'מקור תלת־מופעי מאוזן. מחלקים בשורש שלוש כדי לקבל את מתח המופע מהמתח השלוב.');
 for(const [i,cues] of ['one','two example fraction top exit arg minus bottom eng input','three'].entries()){
  const s='ABC'[i],angle=['0','-120','120'][i];
  link(id,cues,3,r`\overline{I_{l`+(i+1)+r`}}=\overline{I_{ph`+s+r`}}=\frac{U_{ph`+s+r`}\angle `+angle+r`^\circ}{Z_`+s+r`\angle\varphi_`+s+r`^\circ}`,'במכנה מציבים את העכבה המרוכבת כולה. בכתיב מלבני הזווית כבר כלולה ברכיבים.');
 }
 link(id,'sum add rect direction signs checkB return',3,r`\overline{I_N}=\overline{I_{phA}}+\overline{I_{phB}}+\overline{I_{phC}}`,'זרם האפס מוגדר בכיוון מהעומסים אל המקור.');
 link(id,'sourceS powerSum pa pb pc preSum units active qSum reactive net cap totalQ',3,r`\begin{aligned}\overline{S_\Sigma}={}&U_{phA}\angle0^\circ\cdot I_{phA}^*\angle\varphi_A\\&+U_{phB}\angle{-120^\circ}\cdot I_{phB}^*\angle\varphi_B\\&+U_{phC}\angle120^\circ\cdot I_{phC}^*\angle\varphi_C\end{aligned}`,'הכוכבית שייכת לזרם. כופלים כל מתח בצמוד של זרם המופע המתאים ומחברים את המכפלות.');
 link(id,'powerlaw real react product conjugate flip voltage kilo size apparent isolatePF dividePF factor lag',6,r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^*\end{gathered}`,'לענף יחיד משתמשים במתח ובצמוד הזרם. את מקדם ההספק של המתקן מחשבים מתוך סכום ההספקים בעמ׳ 3.');
 link(id,'millman numerator denominator recognize reuse valueM admittance invert1 invert2 invert3 sumY divide displace',4,r`\overline{U_N}=\dfrac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac1{\overline{Z_A}}+\dfrac1{\overline{Z_B}}+\dfrac1{\overline{Z_C}}}`,'המתחים במונה הם מתחי המופע ביחס לאפס המקור, כולל הזוויות. במכנה מחברים את הופכי העכבות.');
 // Each load voltage is the numerator of the corresponding current formula.
 const floated=['A','B','C'].map((s,i)=>r`I_{l`+(i+1)+r`}=I_{ph`+s+r`}=\frac{\overline{U_{ph`+s+r`}}-\overline{U_N}}{Z_`+s+'}');
 for(const [i,cues] of ['firstV v1 newAmps','secondV v2 secondI','thirdV v3 thirdI'].entries())
  link(id,cues,4,floated[i],'במונה מקבלים את המתח בין הדקי העומס. מתח המופע ומתח ההזזה נמדדים ביחס לאפס המקור. מחלקים בעכבת הענף לקבלת הזרם החדש.');
 link(id,'subtract prove',4,r`\begin{gathered}`+floated.join(r`\\`)+r`\end{gathered}`,'בכל ענף מציבים את מתח המקור המתאים ומחסרים את אותו מתח הזזה. קוראים את המונה למתח ואת השבר כולו לזרם.');
}
// Same three impedances and equations, separate recording and scan for 97162.
for(const [source,ids] of [
 ['lineLaw','lineLaw isolate phaseIn phase both sameIn still'],
 ['one','one topA bottomA'],['two','two degreesB bottomB example fraction top exit arg minus bottom eng input'],
 ['three','degreesC three topC bottomC'],['sum','currents addition add rect direction signs review return'],
 ['sourceS','powerlaw sumPower pa pb cap preSum totals reactiveTotal'],
 ['conjugate','conjugate size apparentPower isolatePF dividePF pf'],
 ['millman','millman lineM numerator termA termB termC denominator admittance recognize reuse valueM prepareY invert1 invert2 invert3 sumY divide displace'],
 ['subtract','subtract'],['firstV','firstV v1 newAmps'],['secondV','secondV v2 secondI'],['thirdV','thirdV v3 thirdI']
]){
 const {page,tex,detail}=bookletStep('2025-spring-a-5',source);
 link(reformA25+5,ids,page,tex,detail);
}
// 90624 · Spring A, Q6. Keep the basic load model and the additional
// transformer-loss calculation separate, including when seeking directly.
{
 const q='2025-spring-a-6';
 link(q,'current watts apparent isolate firstP secondP thirdP highKeys high reason expanded lvLaw lvKeys low secondary',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'המתח השלוב וההספק התלת־מופעי מתייחסים לאותו צד של השנאי. בזרם נתון כופלים בשורש שלוש ובמתח כדי לקבל את גודל ההספק.');
 link(q,'complex calc boardKeys angles angle2 other',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'כופלים בגורם שבמכנה המתאים כדי לקבל רכיב פעיל או תגובתי. בעומס השראתי זווית ההספק חיובית.');
 link(q,'vectors waves',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'במקרה השראתי הזרם מפגר אחרי המתח. בוחרים בסימן השלילי לכל אחד משלושת הזרמים.');
 link(q,'z',12,r`Z_{TR}=R_{TR}+jX_{TR}`,'הענף הטורי של כל שנאי מורכב מהתנגדות ומהיגב דליפה.');
 link(q,'res',12,r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,'הפסד הנחושת במונה הוא ההפסד בעומס נקוב. מציבים מתח בצד המשני.');
 link(q,'imp',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'אחוז מתח הקצר כתוב במונה. מחלקים במאה פעם אחת.');
 link(q,'react',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'מחשבים לכל שנאי בצד שאליו יוחסו שתי העכבות.');
 link(q,'activeLoss ratioLoss',24,r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`,'אין נתוני ריקם. בהרחבה משמיטים את הפסדי הברזל רק אחרי הצגת הנוסחה המלאה.');
 link(q,'lossLaw',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'השורה בעמ׳ 9 עוסקת בקו תלת־מופעי. כאן לוקחים את ההתנגדות השקולה מעמ׳ 12.');
 link(q,'square varLoss',23,r`\Delta Q_L=3\times I^2\times x_0\times L`,'מקור השורה בקווי תמסורת. במעגל התמורה של השנאי מעמ׳ 12 מציבים את היגב הענף הטורי למופע במקום מכפלת ההיגב ליחידת אורך באורך.');
 link(q,'three solve ik direct given',12,r`S_K=\sqrt3\cdot U_K\cdot I_K`,'משתמשים בהספק הקצר הנתון בנקודת ההזנה ובמתח השלוב באותה נקודה.');
 link(q,'missing',11,earth25,'השורה לקצר חד־מופעי לאדמה מדגימה את התלות בעכבת דרך החזרה.');
 link(q,'max voltage',11,max25,'חישוב זרם קצר מרבי מעכבה וחישוב זרם מהספק קצר נתון הם שני חישובים שונים.');
 link(q,'full material energy root stress summary meaning equivalent table finish',14,thermal25,'קשר העמידות התרמית מפרק פסי צבירה. בתרגיל מציבים במקום זרם הקצר את זרם הגוף המשוער במוליך הנבדק.');
 link(q,'qc law existing wanted subtract degrees tan substitute result extended subExt corrected',16,r`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הזווית הראשונה היא הזווית הקיימת והשנייה היא הרצויה. בשני המודלים יעד מקדם ההספק הוא 0.94.');
}
// 97162 includes the transformer branches first. Link the same printed
// equations as 90624 without depending on the other recording's cue order.
for(const [key,ids] of [
 ['current','current watts apparent inputI multiply isolate s1 s2 s3 ratedI hvLaw hvKeys hv check lvLaw lvKeys lv'],
 ['complex','complex qLaw rect resolve resolveQ pf inverse angle firstSplit p1 one p2 two p3 third angle2 otherAngle p4 otherQ angleLaw checkPF verify'],
 ['vectors','vectors waves bound'],['z','z impedance'],['res','res rValues ua'],
 ['react','react percent percent1 percent2'],['activeLoss','activeLoss beta missingData assumption lossLaw l1p l2p'],
 ['varLoss','varLoss scale rated nom l1 l2'],['three','three uK solve currentKeys ik given'],
 ['missing','earth condition'],['max','max voltage'],['full','full terms square rootLaw rootKeys root summary meaning'],
 ['qc','qc old new oldKeys oldAngle targetKeys newAngle substitute result simple approx']
]){
 const {page,tex,detail}=bookletStep('2025-spring-a-6',key);
 link(a6,ids,page,tex,detail);
}
link(a6,'conj',6,r`S=U\cdot I^*`,'כופלים את מתח המופע בצמוד של זרם אותו מופע.');
{
 const q='2025-spring-a-7';
 link(q,'combine products total B omega omegaSum Bkeys Bvalue inverse Xvalue constant',22,susceptance,'מניחות הקו נמדדת בסימנס. מציבים קיבול לקילומטר בפאראד לקילומטר ואורך בקילומטרים. ברשת מעורבת מחברים את המכפלות של שני הסוגים.');
 link(q,'phase isolate phaseKeys phaseResult rise',3,phase25,'במערכת סימטרית מחלקים את המתח השלוב בשורש שלוש כדי למצוא מתח מופע.');
 link(q,'current xc normal normalValue check',22,r`I_C=\frac{U_{ph}}{X_C}`,'בשגרה מציבים מתח מופע. בבדיקה הנוספת בזמן תקלה מחליפים במונה את מתח השגרה במתח הממשי על הקיבול של המופע הבריא.');
 link(q,'alt microLaw subAlt equalCurrent',23,r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,'בעמ׳ 23 מציבים קיבול לקילומטר במיקרו־פאראד לקילומטר ומתח שלוב בוולט. ברשת מעורבת מחברים את התרומות של כל סוגי הקווים.');
 link(q,'line healthyU difference real',3,r`U_{BC}=U_B-U_C\quad(\angle-90^\circ)`,'בסדר מופעים רגיל ובהתייחס למופע הראשון בזווית אפס, מחסרים את וקטור המתח של L3 מזה של L2.');
 link(q,'rect',3,r`U_{phB}\angle{-120^\circ},\quad U_{phC}\angle120^\circ`,'מודדים את שתי הזוויות ביחס למופע הראשון.');
 link(q,'phasors',3,r`\begin{gathered}U_{phA}\angle0^\circ,\quad U_{phB}\angle{-120^\circ}\\U_{phC}\angle120^\circ\\U_{BC}=U_B-U_C\quad(\angle-90^\circ)\end{gathered}`,'בוחרים את המופע הראשון כייחוס. למופעים השני והשלישי רכיבים ממשיים שווים ורכיבים מדומים הפוכים.');
 link(q,'healthy multiply healthyValue twoHealthy',22,r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,'בשורה של הפאזות התקינות בזמן התקלה מציבים את זרם השגרה של מופע אחד.');
 link(q,'fault faultKeys faultValue',22,r`I_{CK}=3\cdot I_C`,'הזרם במקום הקצר הוא פי שלושה מזרם של מופע אחד בשגרה. קריאת הטבעת תלויה במיקומה.');
 link(q,'definition K fullRatio reciprocal reduced ratioValue secondary sub reading day before',21,r`K=\frac{U_1}{U_2}`,'יחס השנאה בדרגה אפס מחושב מהמתחים הנקובים. בשנאי מדידה אידאלי משתמשים ביחס הנתון בסעיף ה׳ גם לחישוב המתח בפועל.');
}
// 97162 uses L1 for the healthy phase, L2 at A and L1 again at V1.
// Reuse only the printed lines and explanations common to the two exams.
for(const [key,ids] of [
 ['phase','phase isolate phaseKeys phaseResult rise confirm'],
 ['B','B inverseLaw omegaLaw lengthLaw combine products airC cableC total once input omega firstC Bkeys close Bvalue inverse Xvalue unchanged'],
 ['current','current xc normal normalValue sameX divide check'],
 ['alt','alt microLaw subAlt equalCurrent'],['healthy','healthy multiply healthyValue'],
 ['fault','faultLaw faultKeys faultValue projection'],['phasors','phasors calcDiff'],
 ['line','difference real imaginary'],['rect','rect'],
 ['definition','definition secondary ratioData fullRatio reciprocal cancelRoot reduced ratioValue asked isolateU sub read reading day normalKeys before']
]){
 const {page,tex,detail}=bookletStep('2025-spring-a-7',key);
 link(a7,ids,page,tex,detail);
}
link(a7,'line opposite healthyU',3,r`U_{CA}=U_C-U_A\quad(\angle150^\circ)`,'באיור L1 מתאים למופע A ו־L3 למופע C. מחליפים את סדר החיסור למציאת מתח L1 ביחס ל־L3. הגודל נשמר.');
{
 const q='2025-spring-a-8';
 // Same printed equations, separate cues and a different court geometry.
 const shared=(regular,reform,page,tex,detail)=>{
  link(q,regular,page,tex,detail);
  link(a8,reform,page,tex,detail.replace('לפי הרדיוס והגובה','לפי חצי האלכסון והגובה'));
 };
 shared('intensity oneCd single four total','page intensity oneCd numeratorI omega denI numI singleKey single alone times total same uniform counted',19,r`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`,'בשאלה השטף מתפזר באופן אחיד על חצי כדור. מחלקים את השטף בלומן בזווית המרחבית בסטרדיאנים.');
 shared('whole cut halfValue','whole cut bottom divide halfValue hemi',19,r`\omega_{\rm full}=4\pi\ \mathrm{sr}`,'הנתון בעמוד 19 מתייחס לכדור שלם. לפיזור אחיד כלפי מטה בלבד לוקחים מחצית מהזווית.');
 shared('average','average',19,r`E_A=\frac{\phi}{A}`,'נוסחת הממוצע משמשת כאן להבחנה בלבד. שאלה 8 עוסקת בשתי נקודות מדידה.');
 shared('ep full angle replace multiply isolate deg sqrt value check exact trap alpha epB same subB den resultB','ep full angle trap centerE straight direct zero cos one replace multiply isolate sqrt numH denH deg rootKeys positive enter value exact outdoor pointE alpha epB edgeE cubeLaw subB cosine cube open cosKey close third den equals resultB longer once recapO recapB constant end',19,r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`,'במרכז הזווית היא אפס. בשפה מחשבים את הזווית לפי הרדיוס והגובה. עוצמת האור בכיוון המבוקש היא הסכום של ארבע הנורות.');
 shared('effEq move power powerSub watt','effPage effEq symbols move multiplyP divideP power powerSub watt onePower answerC',19,r`\eta_E=\frac{\phi}{P}`,'מבודדים את ההספק של נורה אחת ואז כופלים במספר הנורות לצורך חישוב הכבל.');
 shared('pct allowed volts','pct isolateU allowed volts',6,r`\Delta U_\%=\frac{\Delta U}{U}\cdot100`,'כדי לעבור לוולטים מכפילים במתח הנקוב ומחלקים במאה.');
 shared('terms totalDrop','terms balance totalDrop',7,r`\Delta U_\%=\Delta U_{a\%}+\Delta U_{r\%}`,'בשורת הספקי הקטעים ברשת חד־מופעית מתחשבים בשני רכיבים. הרכיב הפעיל תלוי בהתנגדות והרכיב התגובתי תלוי בהיגב.');
 shared('reactEq react','reactEq omit react',7,r`\Delta U_{r\%}=\frac{2\cdot X_0}{10\cdot U_n^2}\sum_{1}^{n}Q_i\cdot l_i`,'בעמודת המפל הריאקטיבי מציבים אפס בהיגב הכבל לפי סעיף ד׳. הדבר אינו מחייב שמקדם ההספק של הנורות יהיה אחד.');
 shared('active','active back',6,r`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`,'מהמפל הכולל מחסרים את המפל התגובתי לקבלת המפל הפעיל.');
 shared('areaEq trip numerator denominator distance substitute size','areaEq numerator denominator sum moment sameLoad factor hundred trip distance sub firstKey productKey denKey conduct pctKey squareKey areaEnter size thin groundSize up',7,r`A=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`,'ברשת חד־מופעית מציבים 2 באחוזים ואת המרחק החד־כיווני של 100 מטר. המקדם 200 כבר כולל את הדרך חזרה.');
 shared('current ib','current currentSub ib',3,r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,'המעגל חד־מופעי וההספק הפעיל ידוע. מאחר שמקדם ההספק אינו נתון, ההצבה עם אחד היא אומדן.');
 shared('again againSub actual','again againSub verify',7,r`\Delta U_{a\%}=\frac{200\cdot\rho}{A\cdot U_n^2}\sum_{1}^{n}P_i\cdot l_i`,'מציבים מחדש את החתך שנבחר ובודקים את המפל הכולל. הרכיב התגובתי נשאר אפס לפי נתוני השאלה.');
}
{
 const id='2025-spring-a-9';
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const cap=r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
 const active=r`W_{ya}=\sum P_i\cdot t_i`,reactive=r`W_{yr}=\sum Q_i\cdot t_i`;
 const ratio=r`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`;
 // Both forms use the same printed equations but have separate recordings.
 // Only 97162 asks for the grid PF specifically during the production interval.
 const shared=(regular,reform,page,tex,detail)=>{
  link(id,regular,page,tex,detail);
  link(a9,reform,page,tex,detail);
 };
 shared('book polar sin choice voltage size magnitude top firstDiv firstValue lower secondPair divide maximum all cause','book polar p cos polarAngle q sin phase rect real imag sum lengthLaw rootLaw legs direct voltage time choice size exampleKey unit oneKey oneValue twoKey twoValue threeKey threeValue fourKey fourValue why cause larger maximum bottom newS project pyth squareP root hyp pfLaw isolate newCos result hold summary utility closing',6,power,'הזווית מתארת כיוון. אורך הווקטור מתקבל מחלוקת ההספק הפעיל במקדם ההספק.');
 link(id,'complex',6,r`S=U\cdot I^{*}`,'מכפילים את מתח המופע בצמוד המרוכב של זרם המופע. בשאלה נתון ההספק הפעיל הכולל.');
 shared('derive trig inverse enter tanKey firstP inside stillQ','powerLaw derive trig given findAngle inverse firstAngle tangent startQ shiftQ inputQ inside contrib2 contrib3 contrib4 unityQ priorQ netQ angle proof',6,power,'השוואת המנות נותנת את ההספק התגובתי כמכפלה של ההספק הפעיל בטנגנס הזווית.');
 shared('zero unityQ supplyPV','solarLaw pvAngle zero cosBranch multiply avoid localOnly supplyPV',6,power,'בזווית אפס משתמשים במנה עם הקוסינוס. את ההספק התגובתי מחשבים בכפל בסינוס, כדי להימנע מחלוקה באפס.');
 shared('lawCap formulaCap knownP old wantedCalc subCap capAns','lawCap formulaCap knownP old subtract difference place wanted wantedValue subCap units capAns commercial threshold example constantAgain peakAgain',16,cap,'הזווית הראשונה מתארת את המצב הקיים והשנייה את היעד. בסוללה קבועה לאורך יממה מציבים את ההספק הפעיל הממוצע.');
 link(id,'perPeriod atPeak nightFix',16,cap,'לבדיקת כל מקטע בנפרד מציבים את ההספק הפעיל ואת הזווית של אותו מקטע.');
 shared('energy sum readSum w1 w2 w3 w4 timeCheck add total weight gridLaw net1 net2 hoursSun net3 net4 netAdd netResult','energy year daySum sigma readSum sumW w1 w2 w3 w4 activeKeys add double total kwh carry knownW useB',20,active,'בנוסחאון תקופת החישוב היא שנה. בגרף כאן סוכמים רק את מקטעי היממה.');
 shared('threeRows','threeRows',20,r`\begin{gathered}${active}\\${reactive}\\${ratio}\end{gathered}`,'מחשבים אנרגיה פעילה ותגובתית על אותו פרק זמן.');
 shared('reactiveLaw firstRule firstQ nextQ otherQ sumQ totalQ qUnchanged gridQ offset','firstRule contrib1 sumQ totalQ unitQ fixedQ divide check',20,reactive,'כופלים כל הספק תגובתי במשך המקטע שלו בשעות ומחברים את התרומות.');
 shared('ratio nameRatio numerator denominator tanResult recover getAngle resultC oldCalc net gridRatio gridNum gridDen gridTan gridAngle resultE goodbye','ratio nameRatio numerator denominator lawRatio fraction tanResult warning which recover getAngle cosine wait resultC purpose oldValue oldTan target targetRule targetSub targetValue beforeGap gap',20,ratio,'במונה אנרגיה תגובתית ובמכנה אנרגיה פעילה באותה נקודת מדידה. את הזווית מחלצים בטנגנס הפוך.');
 shared('average avgLaw avgDiv meanValue mean dailyGoal last','avgLaw avgDiv mean dailyGoal last',20,r`P_{AV}=\frac{W_{ya}}{t}`,'מחלקים את האנרגיה הפעילה ביממה במספר השעות שלה.');
}

// Summer B 2024 · 90624 · formulas on the printed February 2026 pages.
{
 const paper='2024-summer-b-1';
 link(paper,'powerEq plugIn work',20,r`I_{\max}=\frac{P_{\max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt{3}\cdot U_n}`,'למנוף יחיד בעבודה נקובה זיהינו את זרם העבודה עם זרם העומס המרבי. ההספק הפעיל נתון, ולכן נשתמש בשבר הראשון.');
 link(paper,'joule road heatArea',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'ההספק האובד בשלושת המופעים. ההתנגדות היא של מוליך מופע אחד. השטח במכנה.');
 link(paper,'drop eqDrop check70 check95',6,r`\Delta U=\sqrt{3}\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'רשת תלת־מופעית. בשאלה זו בלבד מזניחים את היגב הכבל ומציבים את זרם ההתנעה. מקדם ההספק בהתנעה הונח כשווה לנתון בשגרה.');
 link(paper,'percent convert limit percent70 percent95',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'המתח השלוב הוא 400 וולט. כופלים את שני האגפים במתח ומחלקים במאה כדי לבודד את המפל בוולט.');
 link(paper,'copper hotR coefficient',6,r`\rho_{\rm Cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'זהו ערך הייחוס לנחושת במודל ב־20 מעלות. תיקון הטמפרטורה הוא הקשר הליניארי עם המקדם מסעיף ב׳.');
 link(paper,'resistance',8,r`R_\Sigma=\frac{\rho}{A}\cdot\sum_{i=1}^{n}l_i`,'בקו יחיד בעל חתך אחיד מציבים את אורך הקטע האחד במטרים ואת ההתנגדות הסגולית של הנחושת החמה.');
 link(paper,'active',6,r`\begin{gathered}I_a=I\cdot\cos\varphi\\\Delta U_{a\%}=\Delta U_{\%}-\Delta U_{r\%}\end{gathered}`,'ברשת תלת־מופעית משתמשים ברכיב הפעיל של זרם הקטע. ללא היגב, כל תקציב המפל זמין לרכיב הפעיל.');
 link(paper,'fullArea formulaArea',7,r`A=\frac{\sqrt{3}\cdot100\cdot\rho}{\Delta U_{a\%}\cdot U_n}\cdot\sum_{i=1}^{n}I_{ai}\cdot l_i`,'ברשת תלת־מופעית עם חתך אחיד משתמשים בנוסחה לפי זרמי הקטעים. כאן יש איבר יחיד בסכום, ו־15 כפול 400 חלקי 100 הם 60 וולט.');
}
{
 const paper='2024-summer-b-2';
 const phasor=r`\underline S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(paper,'sourceP polarForm sourceQ',6,phasor,'הזווית במעלות. כאשר סינוס הזווית הוא אפס משתמשים בביטוי עם ההספק הפעיל.');
 link(paper,'conjugate',6,r`\underline S=\underline U\cdot\underline I^{*}`,'הזרם מוצמד לפני הכפל במתח של המופע. בהספק כולל מחברים את הספקי המופעים.');
 link(paper,'groupD angleD angleP angleE complexIn',6,phasor,'מחלצים את הזווית של כל קבוצה בעזרת קוסינוס הפוך ומחברים את ההספקים המרוכבים.');
 link(paper,'line activeCurrent apparentCurrent amperes resultB',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'הזרם המרבי כאן הוא זרם העבודה של מפלס אחד. המתח הקווי נקוב בוולט ולכן מציבים ואט או וולט־אמפר.');
 link(paper,'thermal bigger',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'הפסדי ההספק בכבל תלת־מופעי. הזרם מתייחס לכבל עצמו וההתנגדות למוליך אחד.');
 link(paper,'payback',16,r`\begin{gathered}\Delta W=(\Delta P_1-\Delta P_2)\cdot t\\ C_W=\Delta W\cdot M\end{gathered}`,'הנוסחאון מדגים חיסכון שנתי בסוללת קבלים. כאן נשתמש בקשר בין כמות אנרגיה, מחיר ליחידה וסכום כספי.');
 link(paper,'cashback',17,r`\begin{gathered}C_{Wn}=\Delta W\cdot M\cdot n\\B=b\cdot Q_C\\C_{Qn}=b\cdot Q_C\cdot\left(1+\frac{K\%}{100}\cdot n\right)\\C_{Wn}=C_{Qn}\end{gathered}`,'הנוסחאות שייכות לסוללת קבלים. לטעינה מיישמים את עקרון השוויון בשורה האחרונה, עם השקעה נתונה וקבועה.');
 link(paper,'yearEnergy',20,r`\begin{gathered}W_{ya}=\sum_i P_i\cdot t_i\\C_w=\Delta W\cdot M\end{gathered}`,'הביטוי השני עוסק בעלות הפסדי אנרגיה. לטעינה מכפילים את האנרגיה הנמכרת בהפרש התעריפים.');
 link(paper,'instant sale answerDay',20,r`W_{ya}=\sum_i P_i\cdot t_i`,'הנוסחאון מסכם אנרגיה פעילה לשנה. אותו חיבור של הספק כפול זמן מתאים גם ליממה.');
}
{
 const paper='2024-summer-b-3';
 const three=r`S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}+U_{phC}\cdot I_{phC}^{*}`;
 const single=r`S=U\cdot I^{*}`;
 link(paper,'full balanced third',4,three,'מניחים עומס מאוזן. שלושת האיברים שווים וכל אחד מתאר שליש מההספק הכולל.');
 link(paper,'divide star current loadSub loadInput loadResult',4,three,'מציבים 240 וולט כמתח מופע בזווית אפס. מחלקים בשלוש ובמתח המופע ואז לוקחים צמוד של שני האגפים.');
 link(paper,'edition conjugate flip converted',6,single,'במכפלה מופיע צמוד הזרם. עבור מתח ייחוס ממשי מקבלים את הזרם מחלוקת צמוד הספק המופע במתח.');
 link(paper,'sign',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'במקרה השראי הזרם מפגר ביחס למתח הייחוס ולכן נבחר הסימן השלילי.');
 link(paper,'vFormula vSub compareModels',4,three,'בפתרון הראשי משתמשים בזרם עומס קבוע שחושב לפי מתח המופע במקור. במצב הראשון רק זרם זה גורם למפל מתח במוליך המופע.');
 link(paper,'constant',4,three,'בהרחבה בלבד מניחים הספק קבוע ומחשבים מחדש את הזרם לפי המתח המקומי. לכן לוקחים צמוד של כל המנה.');
}
{
 const paper='2024-summer-b-4';
 const maximum=r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt{3}\cdot Z_k}`;
 const transformer=r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`;
 const reflected=r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`;
 link(paper,'maximum margin bookMax',11,maximum,'בנוסחה לזרם קצר תלת־מופעי מרבי כופלים את המתח הנקוב השלוב ב־1.1. העכבה היא למופע עד נקודת הקצר.');
 link(paper,'variation',11,r`I_{K3ph}=\frac{U_n}{\sqrt{3}\cdot Z_K}`,'זו הנוסחה במתח הנקוב. לחישוב המרבי עוברים לנוסחה הכוללת את המקדם 1.1 באותו עמוד.');
 link(paper,'maxA subA brackets divideA',11,maximum,'בנקודה A המתח 22 קילו־וולט ועכבת הרשת והשנאי בטור באוהם. הזרם מתקבל בקילו־אמפר.');
 link(paper,'subB ansB',11,maximum,'בנקודה B המתח 400 וולט. במצב רגיל מחברים את עכבת המקור המשוקפת ועכבת הענף הראשון במילי־אוהם.');
 link(paper,'subC',11,maximum,'מוסיפים לעכבה המשותפת את העכבה השקולה של שני הענפים במקביל. המתח 400 וולט והעכבות במילי־אוהם.');
 link(paper,'totalAll',11,maximum,'תחילה מוצאים את הזרם הכולל עם שלושה ענפים במקביל אחרי העכבה המשותפת. אחר כך מחשבים את חלקו של המתג.');
 link(paper,'gridPower',12,r`S_K=\sqrt{3}\cdot U_K\cdot I_K`,'בנוסחה התלת־מופעית מציבים מתח שלוב וזרם קו. הספק הקצר של הרשת כבר נתון באיור.');
 link(paper,'larger',11,maximum,'גם לאחר השיקוף יש להוסיף את עכבת ענף החלוקה. משווים את היחס בין המתח לעכבה בכל נקודה.');
 link(paper,'gridFormula gridSub gridX',12,r`X_s=\frac{U_n^2}{S_k}`,'מתח הפס 22 קילו־וולט. במכנה הספק הקצר של הרשת, 500 מגה־וולט־אמפר. במודל היגבי בלבד כותבים את העכבה כיחידה המדומה כפול ההיגב.');
 link(paper,'transformer txRules txR txX txValue series',12,transformer,'בשנאי הראשי מציבים 2 ו־15 כאחוזים עם 100 במכנה, מתח 22 קילו־וולט והספק נקוב 34 מגה־וולט־אמפר. את היגב הרשת מוסיפים בטור.');
 link(paper,'firstTx branch1 branch2 branch3',12,transformer,'מחשבים בכל ענף את שני הרכיבים בצד של 0.4 קילו־וולט. ממירים מאוהם למילי־אוהם בכפל באלף, ואז מוסיפים את עכבת הקו המשוקפת.');
 link(paper,'reflect coef factor common',13,reflected,'במונה מתח נקודת הקצר, 0.4 קילו־וולט. במכנה מתח הייחוס המקורי, 22 קילו־וולט. הכפל הנוסף באלף הוא להמרת אוהם למילי־אוהם.');
 link(paper,'lineData lineSub',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\quad X_l=x_0\cdot l\\Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2\end{gathered}`,'מכפילים את ההתנגדות וההיגב לקילומטר באורך הקו בקילומטרים. משקפים את שני הרכיבים יחד וממירים למילי־אוהם.');
 link(paper,'thermalRule energy equate limit limitSub limitValue',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'הנוסחה המודפסת עוסקת בשטח חתך. מכאן נובע הקשר התרמי בין ריבוע הזרם לזמן. בפתרון הבחינה מיישמים את הקשר להערכת עמידות המתג לפי הדירוג הנתון.');
}
{
 const paper='2024-summer-b-5';
 const power5=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const capacitor5=r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
 const current5=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 link(paper,'bookS polarP size choose testFour zoomPeak frac answerPeak other1 other3 other4 answerA trap',6,power5,'את גודל ההספק המדומה מחשבים מההספק הפעיל וממקדם ההספק של אותה מדרגה.');
 link(paper,'conjugate',6,r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^*\end{gathered}`,'שתי שורות ההספקים. הכוכבית מסמנת את הצמוד המרוכב של הזרם.');
 link(paper,'individual angle nightQ qInput qAnswer qSecond qThird qFourth',6,power5,'משווים את שני הגדלים ומכפילים בסינוס הזווית כדי לבודד את ההספק העיוור.');
 link(paper,'again complex newS afterFormula squareRoot peakNew verifyOther answerD proofPeak reviewAnswer',6,power5,'היתר מחושב משני הניצבים. אחרי הפיצוי מחליפים את ההספק העיוור המקורי בהפרש בינו לבין הספק הסוללה.');
 link(paper,'activeDay sumP dayOnly area p1 p2 p3 allP answerB',20,r`W_{ya}=\sum P_i\cdot t_i`,'בפתרון מסכמים לתקופה של יממה ומסמנים את האנרגיה הפעילה היומית באות W עם אינדקס P.');
 link(paper,'estimate averageInput mean',20,r`P_{AV}=\frac{W_{ya}}{t}`,'במקום שנה משתמשים ביממה אחת, ולכן מחלקים את האנרגיה היומית ב־24 שעות.');
 link(paper,'average back reverse checked reason',20,r`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`,'לוקחים את האנרגיה העיוורת ואת האנרגיה הפעילה מאותה יממה. לאחר הפיצוי מפחיתים את אנרגיית הקבלים במונה.');
 link(paper,'dailyP',20,r`\begin{gathered}P_{AV}=\frac{W_{ya}}{t}\\\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}\end{gathered}`,'את שני היחסים מחשבים לאותה יממה כדי להתאים את נוסחת הפיצוי ליעד היומי.');
 link(paper,'capLaw combine dailyCap denominator energyMix numerator capInput answerC',16,capacitor5,'ליעד יומי מציבים את ההספק הפעיל הממוצע ואת טנגנס הזווית הממוצעת לפי עמ׳ 20.');
 link(paper,'needQ qArea qSum wq',20,r`W_{yr}=\sum Q_i\cdot t_i`,'כאן הסכום הוא ליממה. בפתרון האינדקס Q מציין את האנרגיה העיוורת.');
 link(paper,'fixedQ keepP cut nightFix',16,capacitor5,'הספק הסוללה הוא ההפרש בין ההספק העיוור לפני הפיצוי ואחריו. הסוללה קבועה, ולכן מחסרים אותו ערך בכל מדרגה.');
 link(paper,'heating heat square',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'הפסדי הספק ברשת תלת־מופעית. אותו זרם אפקטיבי עובר בכל אחד משלושת מוליכי המופע.');
 link(paper,'current imaxP imaxU iInput iAnswer samePF',20,current5,'בסעיף ה׳ בלבד מקדם ההספק אחיד בכל השעות. המתח הנקוב הוא המתח השלוב של הרשת.');
 link(paper,'eqTime whySquare future',20,r`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`,'זהו זמן שקול להפסדים. העומסים נכנסים בריבוע ומשך הפעולה מופיע בחזקה הראשונה.');
 link(paper,'lossTime',20,r`\begin{gathered}T_{\max}=\frac{\sum P_i^2\cdot t_i}{P_{\max}^2}\\T_V=\frac{W_{ya}}{P_{\max}}\end{gathered}`,'במקדם הספק אחיד משתמשים בנוסחה העליונה להפסדים. התחתונה מבטאת זמן ניצול השיא עבור אנרגיה פעילה.');
 link(paper,'dailyT annual yearT fullT tInput tDen',20,r`T_{\max}=\frac{\sum P_i^2\cdot t_i}{P_{\max}^2}`,'הנוסחה מתאימה למקדם הספק אחיד. מכפילים ב־365 כי הנחנו שהגרף היומי חוזר בכל יום בשנה.');
 link(paper,'kelvin kelvinTop kelvinBottom hundred areaInput areaAnswer',20,r`A=\sqrt{\frac{3\cdot I_{\max}^2\cdot100\cdot\rho\cdot T_{\max}\cdot M}{K\%\cdot x}}`,'מציבים את נתוני השאלה, כולל ההתנגדות הסגולית אחת חלקי 37 ושיעור הריבית והפחת באחוזים.');
 link(paper,'standard choices compareCosts',20,r`\begin{gathered}C_W=\Delta W\cdot M\\C_W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}\cdot M\end{gathered}`,'מחשבים את עלות ההפסדים לקילומטר ומוסיפים 10% ממחיר ההקמה לקילומטר עבור כל חתך בנפרד.');
}
{
 const paper='2024-summer-b-6';
 const optimum=r`\beta_{\eta\max}=\sqrt{\frac{\Delta P_{fe}}{\Delta P_{cun}}}`;
 const loss=r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`;
 const s=r`S=U\cdot I^*`;
 const angle=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const amps=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 const cap=r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
 const uRatio=r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`;
 const tr=r`\begin{aligned}Z_{TR}&=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\ R_{TR}&=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}\\ X_{TR}&=\sqrt{Z_{TR}^2-R_{TR}^2}\end{aligned}`;
 link(paper,'noI',24,r`Y_T=\frac{I_0}{U_{ph}}=\frac{I_{0\%}\cdot S_n}{100\cdot U_n^2}`,'שורת מתירות השנאי דורשת את זרם הריקם או את אחוזו.');
 link(paper,'omit',24,r`\begin{gathered}G_T=\frac{\Delta P_{Fe}}{U^2}\\B_T=\sqrt{Y_T^2-G_T^2}\end{gathered}`,'ההפסד הפעיל ידוע. מתירות ענף הריקם חסרה ולכן רכיב המגנוט מוזנח בהנחה.');
 link(paper,'instant formula root ratio place sqrtKey beta',21,optimum,'מקדם העמסה לנצילות מרבית של שנאי אחד מבחינת הפסדי הספק. שני ההפסדים באותן יחידות.');
 link(paper,'equal verify check',24,loss,'בהעמסה המתאימה לנצילות מרבית שני המחוברים בהפסדי השנאי שווים.');
 link(paper,'general conjugate',6,s,'הכוכבית מציינת צמוד מרוכב של הזרם. מחברים את ההספקים של שלושה מופעים מאוזנים.');
 link(paper,'threePhase mode magnitude active second third',20,amps,'קשר הגודל התלת־מופעי בשורת זרם השיא. מעבירים את המכנה לאגף השני ומיישמים לכל לוח בעומס הנתון.');
 link(paper,'polarForm polar rect reactive sumP sumQ',6,angle,'זווית חיובית לעומס השראתי. כפל הגודל בקוסינוס נותן את הרכיב הפעיל, ובסינוס את העיוור.');
 link(paper,'direct slope tangent tValue',16,cap,'הטנגנס הרצוי קובע את יחס ההספקים בצד הגבוה. את הקיזוז בצד הנמוך מוצאים לאחר הכללת השנאי.');
 link(paper,'current',20,amps,'הגודל המדומה לאחר הפיצוי הוא היתר במשולש החדש. המתח הקווי נשאר קבוע.');
 link(paper,'lossChange feedback balancePower unknown highReady after return result',24,loss,'ריבוע ההעמסה נקבע מההספק המדומה שעל השנאי לספק אחרי הפיצוי. רכיב ההיגב מחושב בנפרד מעמ׳ 12.');
 link(paper,'factors impedances qDerive',12,tr,'עכבה, התנגדות והיגב בשנאי. מכפילים כל צלע בשלוש פעמים ריבוע הזרם הנקוב כדי לעבור להספק תלת־מופעי.');
 link(paper,'qFormula qPercent qInput qRated',12,tr,'פיתוח מעכבת השנאי. הגודל הטורי בזרם נקוב הוא מתח הקצר באחוזים כפול ההספק הנקוב חלקי מאה.');
 link(paper,'collect kRule kInput kValue develop expand constant repeat same laterD',24,loss,'פיתוח אלגברי עם היגב השנאי מעמ׳ 12 ויעד הפיצוי מעמ׳ 16. הסימונים K ו־D הוגדרו עבור השאלה.');
 link(paper,'subtract plug ready allNeeded totalLater',16,cap,'בצד הנמוך המכפלה הראשונה היא ביקוש הלוחות העיוור והשנייה היא השארית X שחושבה ממאזן הצד הגבוה.');
 link(paper,'boundary end',6,angle,'מהיחס בין ההספק הפעיל לגודל ההספק המדומה מוצאים את מקדם ההספק בכניסה לשנאי.');
 link(paper,'printed square isolate invert ratedInput nominal ceiling larger returnRated recapRated threshold',16,uRatio,'הגרש מציין את מתח העבודה ואת ההספק בפועל. מבודדים את ההספק הנקוב לפי ריבוע יחס המתחים.');
}
{
 const paper='2024-summer-b-7';
 link(paper,'condition percent lower factorOut floorInput limit floor again unchanged thresholdC',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'האחוז נמדד ממתח הרשת הנקוב. כופלים ב־115 קילו־וולט ומחלקים במאה כדי לקבל את הירידה המותרת.');
 link(paper,'wider metre oneKm inputR rResult gTop gBottom',8,r`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`,'למוליך באורך קילומטר מציבים אלף מטר. אף שערך העזר לאלומיניום בעמ׳ 6 הוא אחד חלקי 34, בשאלה ניתנה התנגדות סגולית של אחד חלקי 37.');
 link(paper,'givenRho',6,r`\rho_{AL}=34^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm{m}}`,'זה ערך העזר הכללי. בשאלה ניתן במפורש אחד חלקי 37 ולכן משתמשים בנתון השאלה.');
 link(paper,'both combine gRule gFull gPlus firstG equalsG verifyG ansG saveG derive printed',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^{n}Q_i\cdot l_i\end{gathered}`,'בטבלת המפל בוולטים בוחרים רשת תלת־מופעית ושורת הספקי קטעים. האורך במטרים וההיגב לקילומטר. בכל ענף יש קטע אחד.');
 link(paper,'pqStart inductiveQ term gAngle arcG pq whatQ tanQ calcQ qValue',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים את שני הביטויים לגודל ההספק המדומה. מכפילים בסינוס הזווית ומקבלים את ההספק העיוור מתוך ההספק הפעיל.');
 link(paper,'receive adapt fixed',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'בקירוב האורכי מחשבים את התרומה של הזרם הפעיל דרך ההתנגדות ואת התרומה של הזרם העיוור דרך ההיגב.');
 link(paper,'isolate unpack denominator mainLine terms subP endP brackets separate branch1 split1 branch2 split2',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^{n}Q_i\cdot l_i\end{gathered}`,'בנוסחאון מופיע המתח הנקוב. כאן מחשבים את הזרם לפי ההספק שמגיע לצומת, לכן בפיתוח משתמשים במתח הקבלה. לכל ענף מניחים אותו מקדם הספק בקבלה.');
 link(paper,'hypotenuse calcS apparent sanity',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'לגודל ההספק המדומה לוקחים את היחס בין ההספק הפעיל למקדם ההספק. היחידות הן מגה־וולט־אמפר.');
 link(paper,'currentRule threePhase current firstI firstInput calcI1 i1 twoI secondInput calcI2 i2second',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot \cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'בעמ׳ 20 הנוסחה רשומה למתח נקוב. כאן מציבים את ההספק והמתח באותו קצה מקבל של הקו. מגה־ואט חלקי קילו־וולט נותן קילו־אמפר.');
 link(paper,'powerLoss square three firstHeat calcH1 loss1 secondHeat calcH2 as2 loss2 far',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'בשורה התלת־מופעית מכפילים בשלוש את הפסד החום במוליך אחד. התנגדות כל מוליך היא ההתנגדות לקילומטר כפול אורך הקו בקילומטרים.');
 link(paper,'thevenin ut',8,r`I_{U1}+I_{U2}=I_A+I_B+I_C`,'בחישוב מתח הריקם של שקול תבנין מסירים את הצרכן. אין צרכנים נוספים, ולכן סכום זרמי שני הקווים אל הצומת הוא אפס.');
 link(paper,'zt equalMaterial shorter',8,r`\begin{gathered}R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i\\X_{\Sigma}=X_0\cdot\sum l_i\\ Z_{\Sigma}=R_{\Sigma}+j X_{\Sigma}\end{gathered}`,'במכפלה של ההיגב לקילומטר משתמשים באורך בקילומטרים. בהתנגדות הסגולית משתמשים במטרים.');
 link(paper,'conjugate sign conjKey',4,r`\begin{aligned}S={}&U_{phA}\cdot I_{phA}^{*}\\&+U_{phB}\cdot I_{phB}^{*}\\&+U_{phC}\cdot I_{phC}^{*}\end{aligned}`,'הכוכבית על זרם כל מופע מציינת צמוד מרוכב. ההספק הפעיל הוא החלק הממשי של הסכום. בהרחבה בלבד מניחים זווית מקור זהה.');
 link(paper,'near cLaw cNumerator cDrop cLength cFactor cSub calcP3 merge comparison compare',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^{n}Q_i\cdot l_i\end{gathered}`,'לאחר סגירת המפסק מוסיפים ענף אחד באותו קירוב. ההפרש בין מתח המקור השלישי למתח הקבלה חיובי, ואורך הקו הוא 15 קילומטרים.');
}
{
 const paper='2024-summer-b-8';
 const phase=r`U_{line}=\sqrt3\cdot U_{ph}`;
 const watts=r`Q_C=3\cdot U_{ph}^{2}\cdot\omega\cdot C`;
 const cap=r`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^{2}}`;
 const lineB=r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`;
 const charging=r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\B=\frac{1}{X_C}=\omega\cdot C_0\cdot l\end{gathered}`;
 const healthy=r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C\end{gathered}`;
 const total=r`\begin{gathered}I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C\\I_{CK}=3\cdot I_C\end{gathered}`;
 const react=r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`;
 const induct=r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`;
 const cancel=r`I_L=I_{CK}`;
 link(paper,'phaseLine phaseOver divideRoot square powerBase before',3,phase,'במצב תקין הקיבול לאדמה רואה מתח מופע. מחלקים את המתח הקווי בשורש שלוש.');
 link(paper,'u23 sixty',3,r`U_{BC}=U_B-U_C\qquad(\angle-90^\circ)`,'המופעים B ו־C מקבילים למופעים השני והשלישי. הקצר קובע את פוטנציאל האדמה בפוטנציאל המופע השלישי.');
 link(paper,'lineRise uFault',3,phase,'בקצר ישיר המתח של המופע הבריא לאדמה הוא מתח קווי. הוא גדול פי שורש שלוש ממתח המופע.');
 link(paper,'numerator',3,phase,'המתח על הסליל בזמן הקצר הוא בגודל מתח מופע, בין נקודת הכוכב למופע התקול.');
 link(paper,'booklet caps inputPower omega isolate',16,watts,'מייחסים את ההספק העיוור שנמדד לשלושה קיבולים שווים. מתח כל קיבול במצב תקין הוא מתח המופע.');
 link(paper,'originalC base fullSub reduce unitFactor origin expression',16,cap,'במקום מתח המופע מציבים את המתח הקווי חלקי שורש שלוש. גורם שלוש מצטמצם רק לאחר העלאה בריבוע.');
 link(paper,'five den twoPi hz uInput squaredKey closeKey farad capValue',16,cap,'ההספק בוואר, התדר בהרץ והמתח בוולטים. התוצאה בפאראד היא קיבול מופע אחד לכל אורך הקו.');
 link(paper,'shorter shortcut checkPower noGeneral cancelU readQ readU',16,watts,'זו מדידת ההספק במצב תקין. הקיבול והתדר נשארים קבועים בזמן התקלה, אך המתח על המופע הבריא משתנה.');
 link(paper,'alternateC alternateValue alternateRatio',16,cap,'בחלופה בלבד מציבים מתח מופע של 22 אלף חלקי שורש שלוש. ההספק והתדר נשארים קבועים.');
 link(paper,'length susceptance deriveLength ratio lenSub lenKey lengthAnswer checkLength variable alternateLength',22,lineB,'הקיבול המצטבר של מופע אחד הוא מכפלת הקיבול לקילומטר באורך. כדי לבודד את האורך מחלקים בקיבול לקילומטר.');
 link(paper,'fixedC nominal',22,charging,'זרם המופע בשגרה הוא מתח המופע כפול ההופכי של ההיגב הקיבולי. מציבים קיבול בפאראד.');
 link(paper,'healthyLaw expand iFormula iSub long calcI iValue iAnswer alternateI alternateAmp',22,healthy,'מכפילים את זרם השגרה בשורש שלוש. לפי שורת הסוספטנס באותו עמוד, ההופכי של ההיגב הוא התדירות הזוויתית כפול הקיבול המצטבר.');
 link(paper,'capacitive sumTwo sumRelation rootSum sumInput sumValue',22,total,'זרם המופע הבריא גדול פי שורש שלוש מזרם השגרה. הסכום הקיבולי בתקלה גדול פי שלוש מזרם השגרה, לפני קיזוז הסליל.');
 link(paper,'ideal full nominalCancel',22,cancel,'התנאי לקיזוז מלא משווה בין גודל זרם הסליל לגודל הזרם הקיבולי הכולל לפני קיזוז.');
 link(paper,'calcK ilSub coilAmp alternateCoil',22,cancel,'הנוסחה המודפסת מתייחסת לקיזוז מלא. סעיף ד׳ מבקש להגדיל את זרם הסליל ב־15 אחוז ולכן מכפילים את הסכום הקיבולי ב־1.15.');
 link(paper,'inductive xl reactance ohm inverseLaw lastCorrection',22,react,'ההיגב של הסליל תלוי בתדר ובהשראות. בזרם חילופין סינוסי זרם הסליל האידאלי מפגר ברבע מחזור אחרי המתח עליו.');
 link(paper,'formulaL denominator lSub openKey typeU exitRoot openDen typeOmega typeIL finish hValue mhValue alternateSub alternateAnswer',22,induct,'במונה מתח המופע. במכנה מציבים את מלוא זרם הסליל אחרי תוספת 15 אחוז, יחד עם התדירות הזוויתית.');
 link(paper,'tuned smaller',22,r`\begin{gathered}I_L=I_{CK}\\L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\\L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}\end{gathered}`,'הביטוי האחרון תקף לקיזוז מלא. להגדלת הזרם פי 1.15 באותו מתח ובאותו תדר מחלקים את ההשראות ב־1.15.');
}
{
 const paper='2024-summer-b-9';
 const total=r`\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`;
 const average=r`E=\frac{k\cdot\eta_{\%}\cdot\phi_T}{100\cdot a\cdot b}`;
 const each=r`\phi_T=n\cdot\phi_0`;
 const efficacy=r`\eta_E=\frac{\phi}{P}`;
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 link(paper,'book total top bottom asFraction noData exampleK examOnly totalFlux',18,total,'בתאורת פנים מציבים נצילות 53 באחוזים. מקדם ההפחתה 1 הוא הנחת פתרון בהיעדר נתון נפרד.');
 link(paper,'inverse checkLoss reverse',18,average,'להארה הממוצעת מחלקים את השטף המנוצל בשטח המסדרון. נצילות באחוזים מופיעה כאן במונה ו־100 במכנה.');
 link(paper,'fourSplit share check',18,each,'השטף של ארבעה גופים זהים הוא ארבע פעמים השטף של גוף יחיד.');
 link(paper,'count',18,r`n=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}\cdot\phi_0}`,'זו השורה למציאת כמות הגופים. בשאלה הכמות כבר נתונה ומחפשים את השטף מכל גוף.');
 link(paper,'oneFlux lampLm fullInput enterTop',18,r`\begin{gathered}\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}\\\phi_T=n\cdot\phi_0\end{gathered}`,'מחלקים את השטף הכולל במספר הגופים. בפתרון מסומן שטף הגוף היחיד באינדקס 1, והנצילות נכתבת כשבר עשרוני.');
 link(paper,'efficacy efficacyLaw isolate watts enterBottom answerA',19,efficacy,'התפוקה האורית היא שטף אור לוואט. מסמנים אותה בפתרון באפסילון ומבודדים את ההספק החשמלי.');
 link(paper,'surfaceSum known reviewAverage',19,r`E_A=\frac{\phi}{A}`,'בשורה זו האות A מסמנת שטח, והשטף הוא השטף שמגיע למשטח.');
 link(paper,'pointLaw readPoint hSquare questionCube oblique distance spread cube long',19,point,'באיור שבנוסחאון הזווית נמדדת מהאנך. הגובה הוא המרחק האנכי מן הגוף למישור המואר.');
 link(paper,'add expand commonFactor anglesInput noDouble direct inputB answerB ratioCheck reviewAngles conclusion',19,point,'האות P בנוסחאון היא נקודת המדידה. כאן זו A. מחשבים תרומה מכל אחד מארבעת הגופים ומחברים את שתי התרומות בכל זוג.');
}

// Summer A 90624. Keep both alternatives as printed, even when only S is known.
{
 const paper='2024-summer-a-1';
 link(paper,'three conjugate',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`,'הכוכבית מציינת את הצמוד המרוכב של הזרם. מחשבים כל מופע עם המתח שלו.');
 const polar=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(paper,'polar cos sin angle motorQ rows',6,polar,'הזווית נקבעת לפי מקדם ההספק. כפל שני האגפים בסינוס הזווית נותן את הרכיב התגובתי.');
 link(paper,'cosineLamp',6,polar,'בזווית אפס משתמשים רק בביטוי עם הקוסינוס. הרכיב התגובתי מתאפס.');
 link(paper,'current active unitsI place keyI answerI',20,current,'לעומס מאוזן מציבים את ההספק של גנרטור אחד ואת המתח בין המופעים. בשבר הימני מקדם ההספק כבר כלול בהספק המדומה.');
 link(paper,'phase line lineSub phaseValue',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת סימטרית מתח המופע מתקבל בחלוקת המתח השלוב בשורש שלוש.');
}

{
 const paper='2024-summer-a-2';
 const phase=r`U_{\mathrm{line}}=\sqrt3\cdot U_{ph}`;
 const apparent=r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
 link(paper,'joule',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'הפסדי הספק בכבל תלת־מופעי מאוזן. כאן השטח הוא חתך מוליך וההתנגדות הסגולית היא של חומר המוליך.');
 link(paper,'line phase lineEq balancedLine',3,phase,'בחיבור כוכב סימטרי מתח המופע הוא המתח השלוב חלקי שורש שלוש.');
 link(paper,'complex conjugate sign balanced',4,r`\begin{aligned}S={}&U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}\\&{}+U_{phC}\cdot I_{phC}^{*}\end{aligned}`,'מצמידים את הזרם בכל מופע. בהנחת איזון שלוש המכפלות המרוכבות שוות. בשלב הבא נשתמש בגודל הסכום.');
 link(paper,'directMax multiply smax equation plug sqrt numerator denominator power answerB',20,apparent,'מבודדים את ההספק המדומה באגף הימני ומציבים את גבול זרם העבודה לפי כוונון המפסק. חלוקה באלף ממירה וולט־אמפר לקילו־וולט־אמפר.');
 link(paper,'checkCable thermalPower',20,apparent,'השוואה בלבד. לחישוב גבול הכבלים ללא מגבלת המפסק מציבים את הזרם המתוקן הכולל.');
 link(paper,'bound estimate bounding plugF calculatorF answerF',3,phase,'יחס המתחים מופיע בעמ׳ 3. האומדן לזרם מתקבל מחוק אוהם במסלול טורי דרך האדמה ובהזנחת יתר עכבות הלולאה.');
}

{
 const paper='2024-summer-a-3';
 const ratio=r`K=\frac{U_1}{U_2}`;
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 const dropTR=r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\{}=\sqrt3\cdot I\cdot(R_{TR}\cos\varphi+X_{TR}\sin\varphi)\end{gathered}`;
 const dropLine=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^{n}Q_i\cdot l_i\end{gathered}`;
 link(paper,'baseRatio ideal sameTap fixedIdeal',21,ratio,'דרגה 3 היא הדרגה האמצעית. מציבים את שני המתחים באותן יחידות. בחישוב מהצד הנמוך לצד הגבוה כופלים ביחס.');
 link(paper,'trApprox',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{\Delta P_{Cu}\cdot U_n^2}{S_n^2}\end{gathered}`,'אין נתון להפסדי נחושת. בהתאם להערה בתחתית העמוד מזניחים את התנגדות השנאי בלבד.');
 link(paper,'complex balanceStart',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}\\{}+U_{phC}\cdot I_{phC}^{*}\end{gathered}`,'הכוכבית מסמנת את הצמוד המרוכב של הזרם בכל מופע. בשאלה נתון כבר ההספק התלת־מופעי הכולל.');
 link(paper,'components polar imaginary rectangle cosP sinQ rect anglePhase pvSub',6,power,'אורך החץ של הממיר הוא 4.5 מגה־וולט־אמפר. כופלים בקוסינוס כדי לקבל את הרכיב הפעיל ובסינוס כדי לקבל את הרכיב העיוור.');
 link(paper,'zEq zBase zRated zPercent zSub zEquivalent xAnswer',12,r`\begin{gathered}Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'כאן האות Z מציינת את גודל העכבה. בהזנחת התנגדות השנאי ההיגב שווה בקירוב לגודל העכבה המיוחסת לצד 22 קילו־וולט.');
 link(paper,'line2 unitLine twoK lineAnswer expandC',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\qquad X_l=x_0\cdot l\end{gathered}`,'ערכי ההתנגדות וההיגב נתונים באוהם לקילומטר. מכפילים באורך הקו הנבחר בקילומטרים.');
 link(paper,'drops',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cos\varphi+X_L\sin\varphi)`,'נוסחת קאפ למערכת תלת־מופעית. כאשר נתונים ההספקים נעזרים בשורה המתאימה בעמ׳ 7.');
 link(paper,'fromTable bothLines lineBase gridKeys',7,dropLine,'בטבלה העליונה בוחרים תלת־פאזית והספקי קטעים. בחוברת האורך במטרים. כאן נתונים שני הערכים לקילומטר ולכן מכפילים כל אחד באורך בקילומטרים לקבלת אוהם.');
 link(paper,'trDrop longitudinal minus divide why factor outside',21,dropTR,'המתח במכנה בנוסחאון הוא מתח הדקי השנאי. בקירוב האורכי משתמשים ב־22 קילו־וולט. כדי להגיע לנקודה B בשאלון מוסיפים למפל השנאי את המפל בקו 2.');
 link(paper,'loadAngle loadRect difference brackets',6,power,'את זווית העומס מוצאים ממקדם ההספק 0.85. כשמחסרים את תרומת הממיר מקפידים לחסר גם את רכיב ההספק העיוור.');
 link(paper,'splitP splitQ',6,power,'במקדם הספק קבוע גם זווית ההספק קבועה. כפל גודל ההספק המדומה ב־0.30 מקטין את שני הרכיבים באותו יחס.');
 link(paper,'tapBook lastFormula choice',21,r`K_x=\frac{U_1\left(1\pm\frac{n\cdot a\%}{100}\right)}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`,'האותיות A ו־B כאן הן הדקי השנאי לפי הנוסחאון. בשאלון ההזנה בצד הנמוך ונתונות דרגות מפורשות. קוראים את יחס המתחים בטבלה ומחסרים את המפלים עד העומס.');
}

{
 const paper='2024-summer-a-4';
 const energy=r`W_{ya}=\sum P_i\cdot t_i`;
 const power=r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
 link(paper,'source rectangular',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*\\{}+U_{phC}\cdot I_{phC}^*\end{gathered}`,'כוכבית מציינת הצמדה של הזרם. את סכום ההספקים המרוכבים נציג באמצעות שני רכיביו.');
 link(paper,'polar other tan phi reactive prepareQ pumpQ shopQ checkQ',6,power,'משווים את הגדלים שבשני השברים ומכפילים בסינוס כדי לבודד את ההספק התגובתי.');
 link(paper,'unity',6,power,'בזווית אפס בוחרים בביטוי עם הקוסינוס. השבר עם הסינוס אינו מוגדר.');
 link(paper,'origin expand daySum example firstTwo sub equiv kwh',20,energy,'בנוסחאון זו אנרגיה פעילה שנתית. כאן מסכמים על פני 24 שעות וכותבים כל הספק כחלק מהספק הייחוס.');
 link(paper,'imax isolate need subI keysI amps sg sgSub sgResult',20,current,'משתמשים באגף המתאים להספק מדומה. כדי למצוא את קיבולת החיבור מכפילים את הזרם הנקוב במכנה.');
 link(paper,'cosGrid activeGrid gridPower',6,power,'מהביטוי הראשון מקבלים את מקדם ההספק כיחס בין ההספק הפעיל לגודל ההספק המדומה.');
 link(paper,'discharge positive morningOut noonOut rushOut sumOut whOut',20,energy,'מציבים בכל פרק את ההספק החסר מעבר לגבול הרשת. שומרים רק הפרשים חיוביים.');
 link(paper,'inMath fill inResult',20,energy,'כאן ההספק בכל פרק הוא ההספק הפנוי לטעינה במהלך שעות הלילה המותרות.');
 link(paper,'ceiling',20,energy,'לבדיקת גבול עליון לוקחים יממה שלמה בהספק פעיל קבוע ומניחים מקדם הספק 1.');
 link(paper,'salesSum salesKwh sold',20,energy,'מסכמים רק את תרומת עמדות הטעינה בכל אחד מששת החלונות.');
}

{
 const paper='2024-summer-a-5';
 link(paper,'grid mva strength gridSub gridX gridHV',12,r`X_s=\frac{U_n^2}{S_k}`,'אותו הספק קצר משמש בשני הצדדים. בוחרים בכל פעם את המתח השלוב בצד החישוב.');
 link(paper,'tx',12,r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'הנתון 5.4 הוא אחוז מתח הקצר הכולל. מחלקים במאה כדי להמיר לשבר.');
 link(paper,'resistance resSub ohmic',12,r`R_{TR}=\frac{\Delta P_{\rm Cu}\cdot U_n^2}{S_n^2}`,'הספק השנאי בריבוע מופיע במכנה. הפסדי הנחושת הם 15.4 קילוואט.');
 link(paper,'triangle coord react',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\end{gathered}`,'בשורה השנייה משתמשים בגודל העכבה. מחברים את היגב הרשת להיגב השנאי מחוץ לשורש.');
 link(paper,'maximum factor ikSub estimate hvDerive',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\,Z_k}`,'משתמשים בגודל העכבה. בקצר לאדמה ערך הזרם התלת־מופעי משמש כאן לאומדן בלבד.');
 link(paper,'size areaFormula subArea',14,r`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`,'קשר החימום מעמוד פסי הצבירה. למוליך נחושת בבידוד PVC משתמשים במקדם מטבלת תקנה 10(א), עמ׳ 376.');
 link(paper,'earth',11,r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,'הזרם החד־מופעי לאדמה דורש גם את עכבת נתיב החזרה. נתון זה חסר.');
 link(paper,'complex angle1 sum',6,r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ\\ I_r=I\cdot\sin\varphi^\circ\end{gathered}`,'כל ארבעת הלוחות השראתיים, לכן בוחרים בסימן המינוס של הרכיב התגובתי.');
 link(paper,'power conj',4,r`\begin{aligned}S&=U_{phA}\cdot I_{phA}^{*}\\&\quad+U_{phB}\cdot I_{phB}^{*}\\&\quad+U_{phC}\cdot I_{phC}^{*}\end{aligned}`,'לכל מתח מופע מצמידים את הזרם של אותו מופע. במערכת מאוזנת מקבלים שלוש מכפלות זהות.');
 link(paper,'star',3,r`U_{\rm line}=\sqrt3\cdot U_{ph}`,'בהספק התלת־מופעי המאוזן מחליפים את מתח המופע במתח שלוב חלקי שורש שלוש.');
 link(paper,'tangent targetC qCalc',16,r`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,'הזווית הראשונה שייכת לעומס הקיים והשנייה ליעד. המכפלה הראשונה היא ההספק העיוור לפני הפיצוי.');
 link(paper,'loss final',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,'משווים את אותו קו בשני מצבי העבודה. הגודל שמשתנה הוא הזרם.');
 link(paper,'ratioI',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בקשר התלת־מופעי לכל אחד משני המצבים באותו הספק פעיל ובאותו מתח.');
}

{
 const paper='2024-summer-a-6';
 const components=r`\begin{gathered}\overline{I}=I\angle{\pm\varphi^\circ}=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`;
 const volts=r`\Delta U=\Delta U_a+\Delta U_r`;
 const reactance=r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{i=1}^n I_{ri}\cdot l_i`;
 const active=r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{i=1}^n I_{ai}\cdot l_i`;
 const percent=r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`;
 const ki=r`K_I=\frac{\sqrt3\cdot100\cdot\rho}{\Delta U_{a\%}\cdot U_n}\cdot\sum_{i=1}^{n}\sqrt{I_{ai}}\cdot l_i`;
 const area=r`A_i=K_I\cdot\sqrt{I_{ai}}`;
 const segmentLoss=r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`;
 const losses=r`\Delta P=3\cdot\rho\cdot\sum_{i=1}^n\frac{I_i^2\cdot l_i}{A_i}`;
 link(paper,'given joule square jouleLaw',9,segmentLoss,'סעיף 2.2 · לכל מוליך התנגדות לפי החומר, האורך והחתך. הכפל בשלוש מתייחס לשלושת המופעים.');
 link(paper,'current loadD',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'את הקשר התלת־מופעי מפעילים בנפרד על כל עומס מאוזן במתח הנקוב.');
 link(paper,'parts currentSign consumers',6,components,'הרכיב הפעיל מקביל למתח והרכיב התגובתי ניצב לו. בחישובי המפל משתמשים בצמוד.');
 link(paper,'conjugate plus',6,r`S=U\cdot I^*`,'הקשר להספק מרוכב מסביר את סימון הצמוד. עבור מתח מופע משתמשים בהספק של מופע אחד.');
 link(paper,'capArrow capResult',6,components,'מציבים זווית שלילית בצמוד של צרכן קיבולי. ההיפוך הנדרש בהערה בתחתית עמ׳ 7 כבר נכלל בסימן.');
 link(paper,'ki numerator kDenom weight denominator voltsKi kInput lengthCalc',10,ki,'סעיף 2.3 · רשת תלת־מופעית, שורת זרמי קטעים. השורש חל על הרכיב הפעיל בלבד.');
 link(paper,'row',10,r`\begin{gathered}`+ki+r`\\`+area+r`\end{gathered}`,'סעיף 2.3 · בעמודה האמצעית מקדם הרשת ובשמאלית שטח חתך של כל קטע.');
 link(paper,'estimate',10,area,'בכל קטע משתמשים במקדם המשותף ובזרם הפעיל שחושב עבורו.');
 link(paper,'convert twelve noZero',6,percent,'סעיף 2.1 · אותה המרה חלה גם על הרכיב הפעיל של מפל המתח.');
 link(paper,'split xFormula xValue',7,reactance,'טבלת מפל מתח בוולטים · רשת תלת־מופעית, זרמי קטעים, עמודת המפל התגובתי. בנוסחת המקור ההיגב לקילומטר.');
 link(paper,'subtract active',7,volts,'החלק הנותר לבחירת החתכים מתקבל מחיסור המפל התגובתי מהמפל המרבי.');
 link(paper,'limits',7,r`\begin{gathered}`+volts+r`\\`+active+r`\end{gathered}`,'נוסחת המפל הפעיל בטבלה היא לחתך אחיד. מפעילים אותה לכל קטע בנפרד ומצרפים את המפל ההיגבי פעם אחת.');
 link(paper,'variable lossFormula expand perArea magnitudes enterLoss roundLoss watt leastLoss moreLoss',10,losses,'ראש עמ׳ 10 · שטחי חתך לא אחידים, רשת תלת־מופעית. מציבים את גודל הזרם בכל קטע באמפר לקבלת הפסד בוואט.');

 link(paper,'pathC prefix',7,volts,'מסכמים את המפל הפעיל ואת המפל התגובתי רק עד נקודת המדידה.');
 link(paper,'startC enterC addC final',7,r`\begin{gathered}`+active+r`\\`+reactance+r`\end{gathered}`,'טבלת מפל מתח בוולטים, שורת זרמי הקטעים ברשת תלת־מופעית. בשני הקטעים עד C יש חתך אחיד.');
 const improve=r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
 const capacitor=r`\begin{gathered}Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C\\C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}\end{gathered}`;
 const resistor=r`R=-\frac{t}{C\cdot\ln\!\left(\frac{U_C}{U_0}\right)}`;
 link(paper,'gapRule formulaQ degrees oneEntry tan1 tan2 checkQ qResult',16,improve,'שיפור מקדם ההספק · זווית 1 מייצגת את המצב הקיים, זווית 2 את המצב הרצוי.');
 link(paper,'assume voltage fromQ cValue chooseTen tenCap',16,capacitor,'הקיבול הוא של ענף אחד. בהנחת משולש המתח על כל ענף הוא המתח השלוב.');
 link(paper,'resistor logRatio questionR fraction negative positive applyR press maxR tenInput tenMax',16,resistor,'נגד פריקה · בנוסחאון המתח הסופי במונה שבתוך הלוגריתם. בהצבה הפוכה המינוס מתבטל.');
 link(paper,'wave',16,r`U_0=\sqrt2\cdot U_{ph}`,'מתח תחילת הפריקה הוא מתח השיא האפשרי בין הדקי הקבל.');
 link(paper,'checkR plugR reduced',16,resistor,'לבדיקה מבודדים את היחס בין המתחים על ידי הפעלת הפונקציה המעריכית ומכפילים במתח ההתחלתי.');
}

{
 const paper='2024-summer-a-7';
 link(paper,'coeff maximum voltage denominator code subA networkSub',11,r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\,Z_k}`,'לגודל הזרם מחלקים בגודל העכבה. כדי לשמור גם את הזווית ב־B משתמשים בעכבה המרוכבת.');
 link(paper,'reference base reflect',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'במונה מתח היעד של השיקוף ובמכנה המתח שאליו מיוחסת העכבה המקורית.');
 link(paper,'supply',12,r`X_s=\frac{U_n^2}{S_k}`,'לרשת נתון הספק קצר של 250 מגה־וולט־אמפר. את המתח מציבים לפי צד החישוב.');
 link(paper,'impedances res given matrix network',12,r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'לשני השנאים נתונים אחוז מתח קצר פעיל ואחוז מתח קצר היגבי בנפרד. משתמשים ישירות בכל אחד מהם.');
 link(paper,'pit',12,r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,'אפשר להשתמש בשורש כאשר נתונים הגודל הכולל והרכיב הפעיל. כאן ההיגב כבר נתון באחוזים.');
 link(paper,'lineZ',13,r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`,'האורך נמדד בקילומטרים ולכן ממירים את 660 המטרים לפני ההכפלה.');
 link(paper,'nominal',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'משתמשים בקשר התלת־מופעי עבור העבודה הנקובה. במונה ההספק החשמלי אחרי החלוקה בנצילות.');
 link(paper,'generator j scalar',13,r`I_{k\Sigma}=I_k+I_{st}`,'הנוסחאון מוסיף זרם התנעה בהקשר של קצר בהדקי מנוע וזרם הלם. כאן הזווית נדרשת, לכן מגדירים את הנחת המנוע ומחברים וקטורים.');
 link(paper,'identity',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'הרכיבים הממשי והמדומה ניצבים. מכאן מתקבל גודל הזרם לפי משפט פיתגורס.');
 link(paper,'full',11,r`\begin{aligned}i_k&=i_p+i_a\\&=I_K\sqrt2\sin\left(\omega t\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\,I_K\sin(\alpha-\varphi_K)e^{-t/\tau}\end{aligned}`,'הרכיב המחזורי והרכיב הישר מסתכמים לזרם הרגעי. השאלה מבקשת את האחרון בלבד.');
 link(paper,'period',11,r`i_p=I_K\sqrt2\sin\left(\omega t\frac{360}{2\pi}+\alpha-\varphi_K\right)`,'זה הרכיב המחזורי. בעבודה במעלות שומרים את ההמרה מראדיאנים למעלות.');
 link(paper,'multiplier exponent isolate insert evaluate puzzle',11,r`i_a=-\sqrt2\,I_K\sin(\alpha-\varphi_K)\cdot e^{-t/\tau}`,'משתמשים בזרם הרשת בלבד ובזווית העכבה החיובית שלה. שומרים על המינוס מחוץ לסינוס.');
 link(paper,'dissipate timeConst tauSub',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'מציבים את רכיבי עכבת מסלול הרשת ב־B ואת התדירות הזוויתית, שני פאי כפול 50.');
}

// 90624, question 8. The incoming phase CT and the outgoing summation
// transformer use different sets of line lengths, under the same phase voltage.
{
 const paper='2024-summer-a-8';
 const line=r`U_{line}=\sqrt3\cdot U_{ph}`;
 const phase=r`\begin{gathered}U_{phA}\angle0^\circ\\U_{phB}\angle{-120^\circ}\\U_{phC}\angle120^\circ\end{gathered}`;
 const normal=r`I_C=\frac{U_{ph}}{X_C}`;
 const sus=r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`;
 const both=r`\begin{gathered}`+normal+r`\\`+sus+r`\end{gathered}`;
 const good=r`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`;
 const fault=r`I_{CK}=3\cdot I_C`;
 const pair=r`\begin{gathered}`+good+r`\\`+fault+r`\end{gathered}`;
 const tune=r`I_L=I_{CK}`;
 const reactance=r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`;
 const coilI=r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`;
 const coilC=r`L_P=\frac{1}{3\cdot\omega^2\cdot C_0\cdot l}`;
 link(paper,'line phaseU uSub voltRoot regularV',3,line,'מתח הקו השלוב נתון. לקבלת מתח המופע במערכת סימטרית מחלקים את שני האגפים בשורש שלוש.');
 link(paper,'shift allThird raiseV',3,r`\begin{gathered}U_{BC}=U_B-U_C\quad(\angle{-90^\circ})\\U_{CA}=U_C-U_A\quad(\angle150^\circ)\end{gathered}`,'מזהים את A, B, C עם המופעים הראשון, השני והשלישי. בקצר ישיר המתח לאדמה נמדד ביחס למופע השלישי. היפוך סדר החיסור שומר על הגודל.');
 link(paper,'phaseAngles',3,phase,'שלושת מתחי המופע בכוכב סימטרי נבדלים ב־120 מעלות. קצות החצים יוצרים משולש שווה צלעות.');
 link(paper,'ringVectors',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'משתמשים בכלל החיבור הווקטורי שבנוסחאון. כאן הטבעת מקיפה את שלושת המוליכים של יציאה 1 ומודדת את הסכום. אין צורך במוליך אפס ביציאה.');
 link(paper,'current collapse',22,normal,'כל קיבול מחובר בין המופע לאדמה. בקצר ישיר המתח על הקיבול של המופע המקוצר שווה לאפס.');
 link(paper,'normalSum answer',22,r`I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A`,'זה סכום וקטורי במערכת סימטרית תקינה. האותיות R, S, T מציינות את שלושת המופעים.');
 link(paper,'sus susFactors vary mix capSub capResult checkA',22,sus,'לכל סוג קו מכפילים את הקיבול לקילומטר באורך בקילומטרים. את הסכום לשני הסוגים ממירים לפאראד לפני הכפל בתדירות הזוויתית.');
 link(paper,'omega',22,reactance,'בשורת ההיגב בעמוד 22 רואים שהתדירות הזוויתית היא שתי פאי כפול התדר. אותו קשר ישמש לחישוב המניחות.');
 link(paper,'combine onePhase timesOmega subA typeA keyU keyRoot keyPi keyF keyC aI aRound recapA',22,both,'כופלים את מתח המופע במניחות. מציבים מתח שלוב חלקי שורש שלוש, תדירות זוויתית וקיבול מצטבר של מופע אחד בכל ארבע היציאות.');
 link(paper,'healthy healthyI sixty',22,good,'בכל מופע בריא בזמן מגע ישיר של המופע השלישי באדמה, הזרם הקיבולי גדול פי שורש שלוש מהזרם הרגיל של אותו מופע.');
 link(paper,'fault choice sumC1 project three',22,pair,'שתי השורות מבחינות בין מופע בריא למופע מקוצר. במעגל 1 מחברים את התרומות של שני המופעים הבריאים עם הפרש הזוויות ביניהם.');
 link(paper,'fromA ans rounding fValue fRound recapB',22,fault,'כופלים בשלוש את זרם הטעינה מסעיף א׳ לפני עיגול. זה הרכיב הקיבולי בלבד, לפני השפעת הסליל.');
 link(paper,'formulaC subC totalC',22,sus,'הפעם מכפלת הקיבול באורך מוחלפת בסכום של שתי מכפלות למעגל הראשון בלבד. האורכים הם 5 ו־11 קילומטרים.');
 link(paper,'absC factor subRing ringU ringF ringNano cI cRound recapC',22,r`\begin{gathered}`+normal+r`\\`+sus+r`\\`+good+r`\end{gathered}`,'לכל מופע בריא במעגל 1 מחשבים לפי קיבול אותו מעגל. חיבור שני החצים בהפרש 60 מעלות נותן פי שלושה מזרם הטעינה הרגיל למופע באותו מעגל.');
 link(paper,'match reverse ideal',22,tune,'הנוסחה משווה גדלים. במודל האידאלי הכיוונים מנוגדים בנקודת התקלה ולכן הרכיבים התגובתיים מתקזזים.');
 link(paper,'xl xlFreq back backSub verifyI',22,reactance,'בקצר ישיר המתח בין הכוכב לאדמה שווה בגודלו למתח המופע. מבודדים את הזרם בעזרת ההיגב ההשראי.');
 link(paper,'fromI',22,coilI,'מחלקים את מתח המופע במכפלת התדירות הזוויתית בזרם הסליל הדרוש. יחידת ההשראות היא הנרי.');
 link(paper,'sameL',22,r`\begin{gathered}`+tune+r`\\`+coilI+r`\\`+coilC+r`\end{gathered}`,'שתי הדרכים שקולות במקרה של קיזוז מלא. בדרך השנייה הקיבול הוא הקיבול של הרשת כולה למופע.');
 link(paper,'fromC useC common fraction denom timesC closeL henry roundL recapD',22,coilC,'במקום הקיבול לקילומטר כפול האורך משתמשים בסך קיבול המופע מסעיף א׳. מעלים בריבוע רק את התדירות הזוויתית.');
}

{
 const paper='2024-summer-a-9';
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 const intensity=r`I_{\alpha0}=\frac{\phi}{\omega}`;
 const power=r`\eta_E=\frac{\phi}{P}`;
 link(paper,'pointPage singleLaw readLaw squareH angle singleCheck',19,point,'הארה בנקודה על מישור אופקי מגוף יחיד. h הוא הפרש הגבהים מעל השולחן. את הזווית מודדים מהאנך.');
 link(paper,'cubeWhy incidence lambert flash inverseSquare slant squareS product cube',19,point,'זו הנוסחה המודפסת בעמ׳ 19. בהסבר הפיזיקלי מסמנים את אורך הקרן באות s כדי לעקוב אחרי גורמי הקוסינוס.');
 link(paper,'combine sum substitute cubeOnly calcA answerA',19,point,'הנוסחה מתארת את ההארה מגוף אחד. בסעיף א׳ ארבעה גופים שווי עוצמה, באותו גובה ובאותה זווית, תורמים לנקודה A.');
 link(paper,'backPage intensityLaw phi isolateFlux fluxInput fluxKeys fluxOne',19,intensity,'בפיזור אחיד כופלים את עוצמת האור בזווית המרחבית כדי לקבל את השטף. הסימונים Φ ו־Ω בפתרון מתאימים לאותיות φ ו־ω בנוסחאון.');
 link(paper,'whole halfSphere',19,r`\omega=4\pi`,'ערך הזווית המרחבית המלאה בסטרדיאנים מופיע בשורת הסימונים של עוצמת האור. בתרגיל מאירים רק בחצי מהמרחב.');
 link(paper,'efficacy fluxPower solvePower rating sameRating inputPower watts',19,power,'האור הנפלט נמדד בלומן וההספק החשמלי בוואט. בשלב ההצבה בודקים גוף אחד, לכן ההספק שלו מסומן באינדקס 1.');
 link(paper,'unknownAngle pointC multiply divideI root acos isolated fractionVars order third inputC fraction cubeKey cosKey angleC',19,point,'מחשבים את תרומת הנייד לבדו. מתחילים בקשר המלא מגוף אחד ומבודדים את הזווית. האות E בהצבה מסמנת את ההארה שהנייד מוסיף.');
 link(paper,'sourceLaw candela definitionCd unitCd',19,intensity,'עוצמת אור היא השטף לכל יחידת זווית מרחבית בכיוון הנבדק. במקרה של פיזור אחיד משתמשים ביחס בין השטף כולו לזווית המתאימה.');
 link(paper,'illuminance area unitLx',19,r`E_A=\frac{\phi}{A}`,'זהו ממוצע על שטח. A שבמכנה מסמנת שטח במטרים רבועים. בשאלון A הוא גם שם נקודת הבדיקה, שבה ההארה מחושבת לפי נוסחת ההארה בנקודה.');
 link(paper,'variableE readingLamp',19,point,'בניסוי ההזזה הגובה והעוצמה קבועים. המרחק האופקי משנה את הזווית ומכאן את ההארה הנקודתית.');
}

// Summer 2024, B, reform 97162.
{
 const paper='2024-summer-b-reform-1';
 link(paper,'book angles',3,r`\begin{gathered}U_{phA}\angle 0^\circ,\quad U_{phB}\angle -120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'במערכת מתחים סימטרית הגדלים שווים. כל מתח מופע נמדד ביחס לנקודת האפס.');
 link(paper,'neutral sum components rectangular magnitude convert current normal recapB',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'מחברים זרמים כמספרים מרוכבים. כיוון הייחוס של זרם האפס הוא חזרה לשנאי.');
 link(paper,'between root sub uValue numerator unchanged pin kept resultD recapD',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מתחי המקור סימטריים והאפס מחובר. מחלקים את המתח השלוב בשורש שלוש.');
 const currents=[
  r`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}`,
  r`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle-120^\circ}{Z_B\angle\varphi_B^\circ}`,
  r`\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle120^\circ}{Z_C\angle\varphi_C^\circ}`
 ];
 link(paper,'ohm math',3,r`\begin{gathered}`+currents.join(r`\\`)+r`\end{gathered}`,'במכנה אפשר להציב את העכבה המלאה בהצגה מלבנית לפי הטבלה בשאלה.');
 for(const [i,ids] of ['iOne','second angleKey denom iTwo','iThree'].entries())
  link(paper,ids,3,currents[i],'בוחרים את זווית המתח של המופע המתאים. העכבה נתונה בצורת התנגדות ועוד היגב מדומה.');
 link(paper,'products round kilo insert offset natural total',3,r`\begin{aligned}\overline S_\Sigma&=U_{phA}\angle0^\circ\cdot I_{phA}^*\angle\varphi_A\\&{}+U_{phB}\angle-120^\circ\cdot I_{phB}^*\angle\varphi_B\\&{}+U_{phC}\angle120^\circ\cdot I_{phC}^*\angle\varphi_C\end{aligned}`,'בכל מכפלה הכוכבית מסמנת הצמדה של פאזור הזרם כולו. מציבים את חוק אוהם בכל ענף בנפרד.');
 link(paper,'starI phaseDiff conjugate derive square zStar negQ',6,r`S=U\cdot I^*`,'הצמדת הזרם מחסירה את זווית הזרם מזווית המתח. מחשבים לכל צרכן ומחברים לפי עמ׳ 3.');
 link(paper,'pq pf hypot fraction factor recapC',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'מהגודל בהצגה הראשונה מבודדים את הקוסינוס. הסימן של ההספק העיוור קובע את אופי העומס.');
 link(paper,'float branches divide correction',4,r`\overline U_N=\frac{\dfrac{\overline U_{phA}}{\overline Z_A}+\dfrac{\overline U_{phB}}{\overline Z_B}+\dfrac{\overline U_{phC}}{\overline Z_C}}{\dfrac1{\overline Z_A}+\dfrac1{\overline Z_B}+\dfrac1{\overline Z_C}}`,'הרחבה לניתוק האפס בלבד. מחסרים את מתח נקודת הכוכב הצפה ממתח המקור של כל מופע.');
}
link('2024-summer-b-reform-2','factorP angles vectorSum book real direction reactive stretch which zero findAngle inverse sumRule houseS publicS parkingS complex rect size angle picture',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'לכל קבוצה ידועים ההספק הפעיל ומקדם ההספק. בוחרים בשבר הראשון עם זווית מתאימה. בטעינה הזווית אפס והשבר השני אינו מוגדר.');
link('2024-summer-b-reform-2','betaPage',24,r`\Delta P_{T}=\Delta P_{fe}+\beta^2\Delta P_{CU}`,'הנוסחה מובאת לזיהוי הסימון בטא בלבד. להגדרת יחס ההעמסה משתמשים בגודל העומס חלקי ההספק הנקוב.');
link('2024-summer-b-reform-2','formulaI denominator subI third sqrt perLine exit current',20,r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,'לוח יחיד במפלס אחד. משתמשים בהספק הפעיל בוואט במונה השבר הראשון ובמתח השלוב בוולט במכנה.');
link('2024-summer-b-reform-2','checkDrop allowed volts reject16',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'המפל באחוזים יחסי למתח השלוב הנתון. למעבר לוולט כופלים במתח ומחלקים במאה.');
link('2024-summer-b-reform-2','totalDrop activeDrop',7,r`\begin{gathered}\Delta U_{\%}=\Delta U_{a\%}+\Delta U_{r\%}\\\Delta U_{a\%}=\frac{100\cdot\rho}{A\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i\\\Delta U_{r\%}=\frac{X_0}{10\cdot U_n^2}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`,'שורה אחרונה בטבלת האחוזים, לפי הספקי קטעים ברשת תלת־מופעית. כשמקדם ההספק אחד, כל מכפלה בטור העיוור היא אפס.');
link('2024-summer-b-reform-2','expression sumPL halfPower halfLength distance path70 plug16 drop16 plug25 drop25 summaryDrop',7,r`\begin{gathered}\Delta U_{\%}=\Delta U_{a\%}+\Delta U_{r\%}\\\Delta U_{a\%}=\frac{100\cdot\rho}{A\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i\end{gathered}`,'מפל פעיל באחוזים ברשת תלת־מופעית לפי הספקי הקטעים. מחשבים לכל כבל בנפרד. בטעינה המפל העיוור אפס.');
link('2024-summer-b-reform-2','copper',6,r`\rho_{\rm Cu}=57^{-1}\,\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,'החזקה מינוס אחת פירושה אחד חלקי 57. שומרים את השבר עד התוצאה.');
link('2024-summer-b-reform-2','volt25',7,r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\cdot\sum_{1}^{n}P_i\cdot l_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\cdot\sum_{1}^{n}Q_i\cdot l_i\end{gathered}`,'ברשת תלת־מופעית עם מקדם הספק אחד נותר המפל הפעיל בלבד. משתמשים במחצית הספק הלוח בכל כבל ובאורך המלא.');
{
 const paper='2024-summer-b-reform-3';
 link(paper,'angles refZero realU spacing',3,r`\begin{gathered}U_{phA}\angle0^\circ,\quad U_{phB}\angle-120^\circ\\U_{phC}\angle120^\circ\end{gathered}`,'מתח המקור בשאלה הוא מתח מופע. בוחרים במופע הראשון כייחוס לזוויות.');
 link(paper,'balanced allPower phaseA phaseB phaseC cancel',3,r`\begin{gathered}\overline S_\Sigma=U_{phA}\angle0^\circ\cdot I_{phA}^{*}\angle\varphi_A\\{}+U_{phB}\angle-120^\circ\cdot I_{phB}^{*}\angle\varphi_B\\{}+U_{phC}\angle120^\circ\cdot I_{phC}^{*}\angle\varphi_C\end{gathered}`,'הכוכבית מציינת את הצמוד המרוכב של כל פאזור הזרם, כולל היפוך הזווית שלו.');
 link(paper,'book single third equal share',4,r`\begin{gathered}S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}\\{}+U_{phC}\cdot I_{phC}^{*}\end{gathered}`,'סכום שלוש המכפלות עם הזרמים הצמודים. הנחת האיזון מאפשרת חלוקה בשלוש.');
 link(paper,'whyStar difference reflect multiply branchPower istar wantReal unstar divideFull substitute ib lag bank1 input1 alternate regulation compensate fuel',6,r`S=U\cdot I^*`,'לענף אחד מציבים את ההספק למופע ואת המתח המתאים. בקירוב הראשי זהו מתח המקור שנבחר בזווית אפס.');
 link(paper,'powerParts',6,r`\begin{gathered}S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ\\S=U\cdot I^*\end{gathered}`,'מכפילים את גודל ההספק המדומה בקוסינוס הזווית לקבלת ההספק הפעיל ובסינוס לקבלת ההספק התגובתי.');
 link(paper,'neutral balancedReturn',3,r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,'בעומס המאוזן סכום הפאזורים של זרמי העומס מתאפס. במוליך ההגנה מחושב זרם הבדיקה בנפרד.');
}
{
 const id='2024-summer-b-reform-4';
 const three=r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`;
 const max=r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
 const earth=r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`;
 const ac=r`I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`;
 const dc=r`\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`;
 const full=r`\begin{aligned}i_k&=i_p+i_a\\&=${ac}\\&\quad{}-${dc}\end{aligned}`;
 link(id,'read a nominal',11,r`\begin{gathered}${three}\\${max}\end{gathered}`,'בשיטת הקורס בוחרים בשורה השנייה לחישוב הזרם המרבי.');
 link(id,'length maximum voltage ans complexA answerA maxCB almost prospective rms rmsB once again whyNear duty',11,max,'המתח שלוב. העכבה כוללת רק את המסלול מהרשת עד לקצר הנבדק.');
 link(id,'sourceZ powerK givenK sourceSub sourceResult',12,r`\begin{gathered}X_s=\frac{U_n^2}{S_k}\\S_K=\sqrt3\cdot U_K\cdot I_K\end{gathered}`,'מייחסים את היגב הרשת לצד המשני של השנאי הראשון.');
 link(id,'firstZ firstR firstX firstData pct firstResult',12,r`\begin{gathered}Z_{\rm TR}=R_{\rm TR}+jX_{\rm TR}\\R_{\rm TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}\\X_{\rm TR}=\frac{U_{r\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`,'בנתוני השנאי הראשון האחוז הפעיל והאחוז ההיגבי ניתנו בנפרד.');
 link(id,'lineRule rline wholeLine upper units metre sumB',13,r`\begin{gathered}Z_l=R_l+jX_l\\ R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`,'לכל כפל בוחרים יחידת אורך שמתאימה לנתון. את ההיגב מההשראות מחשבים לפי עמ׳ 22.');
 link(id,'coil frequency km',22,r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,'בשורת סליל פטרסון מופיע הקשר הכללי בין היגב להשראות. כאן מיישמים אותו על הקו.');
 link(id,'reflect convert square transformed',13,r`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`,'המתח בנקודת הקצר החדשה במונה. את שני המתחים מציבים באותן יחידות.');
 link(id,'baseT t2Size',12,r`Z_{\rm TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,'בפתרון מסמנים את ריבוע המתח חלקי ההספק כעכבת בסיס. במעבר למילי־אוהם כופלים באלף.');
 link(id,'loss copperRt copperSub',12,r`R_{\rm TR}=\frac{\Delta P_{\rm cu}\cdot U_n^2}{S_n^2}`,'מחלקים את הפסדי הנחושת בהספק הנקוב וכופלים בעכבת הבסיס שחישבנו.');
 link(id,'xt2',12,r`X_{\rm TR}=\sqrt{Z_{\rm TR}^2-R_{\rm TR}^2}`,'מתח הקצר הכולל של השנאי השני נתן את גודל העכבה.');
 link(id,'iron',24,r`\begin{gathered}G_T=\frac{\Delta P_{\rm Fe}}{U^2}\\Y=G_T-jB_T,\qquad Z=R_T+jX_T\end{gathered}`,'במעגל התמורה של השנאי מפרידים בין הענף המקביל לעכבה הטורית.');
 link(id,'motorMissing missingB motors reverse contribution',13,r`I_{k\Sigma}=I_k+I_{st}`,'בתחתית העמוד מופיעה ההנחיה לקצר בהדקי מנוע. התרומה הנוספת אינה נתונה.');
 link(id,'c shock ratio ratioResult columns coefficient factors peakSub answerC',13,r`I_{\rm shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{\rm shok}`,'בטבלת מקדם ההלם שבתחתית העמוד, מעל המקדם מופיע היחס בין ההתנגדות להיגב.');
 link(id,'d startAngle sampleTime totalWave instant answerD',11,full,'הזוויות במעלות. מציבים זרם יעיל, זמן וקבוע זמן בשניות.');
 link(id,'acPart sinus timeAngle sample',11,r`i_p=${ac}`,'הרכיב המחזורי מחושב באותו רגע שבו מחשבים את הרכיב הדועך.');
 link(id,'decay minus sign delta negative positive inertia exponent',11,r`i_a=-${dc}`,'שומרים גם על המינוס שמחוץ לסינוס וגם על המינוס במעריך.');
 link(id,'tau tauNumber',11,r`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`,'התדירות הזוויתית היא שתי פאי כפול התדר בהרץ.');
 link(id,'earthPath backPE equal double',11,earth,'במודל החזרה דרך מוליך הגנה, מוסיפים למופע את עכבת החזרה.');
 link(id,'balanced',11,three,'בקצר מאוזן מחשבים לפי המעגל השקול למופע אחד.');
 link(id,'e ratioEarth qualify',11,r`\begin{gathered}${three}\\${earth}\end{gathered}`,'משווים באותו מתח מופע. ההנחה שעכבת הקו דומיננטית נחוצה לקירוב.');
}
link('2024-summer-b-reform-5','changed subtract root square nightNew eveningNew noonNew morningNew morningValue why morningWhy answerE corrected ratios newProfile',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הזווית משתנה אחרי הפיצוי. מציבים את ההפרש בין ההספק העיוור לקיזוז מעמ׳ 16 בניצב האנכי ומחשבים את היתר.');
link('2024-summer-b-reform-5','equal isolate tangent inverse qFirst qType qClose qValue polar polarKeys complex qSecond qThird qFourth',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'משווים את הגדלים בשתי ההצגות, כופלים בסינוס ומקבלים את ההספק העיוור. בהצגה מלבנית קוראים אותו ליד היחידה המדומה.');
link('2024-summer-b-reform-5','cosine work field combine bookPower activeForm reactiveForm size trap firstDiv firstResult secondDiv thirdDiv lastDiv answerA heavy',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'הזווית שייכת לשתי ההצגות. כדי להשוות גדלים מחלקים את ההספק הפעיל במקדם ההספק.');
link('2024-summer-b-reform-5','area sumP daily activeInputs precedence activeResult share',20,r`W_{ya}=\sum P_i\cdot t_i`,'מתאימים את הסכימה ליממה אחת. כל הספק פעיל מוכפל במספר השעות שבהן נצרך.');
link('2024-summer-b-reform-5','mean meanValue replace',20,r`P_{AV}=\frac{W_{ya}}{t}`,'את האנרגיה הפעילה ביממה מחלקים ב־24 שעות.');
link('2024-summer-b-reform-5','mirror sumQ qInputs qLate qResult saved',20,r`W_{yr}=\sum Q_i\cdot t_i`,'מסכמים אנרגיה עיוורת על פני יממה. לסוללה קבועה יש מכפלה אחת של ההספק ב־24 שעות.');
link('2024-summer-b-reform-5','ratio ratioNum notPF angleKey dayPF answerC subRatio check dailyGoal',20,r`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`,'את שתי האנרגיות מחשבים לאותו יום. לפני הקיזוז מציבים את מלוא האנרגיה העיוורת, ואחריו מפחיתים ממנה את תרומת הקבלים.');
link('2024-summer-b-reform-5','law change desired expand simplify whole parentheses qDay',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'ליעד יומי מחליפים את ההספק הפעיל בהספק הממוצע ואת הטנגנס הקיים ביחס האנרגיות לפי עמ׳ 20.');
link('2024-summer-b-reform-6','ratio',21,r`K=\frac{U_1}{U_2}`,'יחס ההשנאה בדרגה אפס מחושב משני המתחים הנקובים כשהם באותן יחידות.');
link('2024-summer-b-reform-6','bestLaw order units root optAnswer percent optValue optKva',21,r`\beta_{\eta\max}=\sqrt{\frac{\Delta P_{fe}}{\Delta P_{cun}}}`,'זו שורת הפסדי ההספק של שנאי אחד. שתי הכמויות מוצבות בקילוואט.');
link('2024-summer-b-reform-6','lossLaw components iron idle copper square cross intersection verify loss dry dryLoss wetLoss copperDrop constant vary effect',24,r`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`,'הפסדי הריקם קבועים בקירוב. הפסדי הקצר הנתונים מתאימים לעומס נקוב ורק אותם מכפילים בריבוע ההעמסה.');
link('2024-summer-b-reform-6','directions differentAngles',6,r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,'לוח השראי מיוצג בזרם מפגר בזווית שלילית ביחס למתח המופע שלו.');
link('2024-summer-b-reform-6','conjugate meaning lag flip',6,r`S=U\cdot I^*`,'מכפילים את מתח המופע בצמוד של הזרם באותו מופע. הצמוד הופך את סימן הזווית.');
link('2024-summer-b-reform-6','beer foam glass degrees angle tangent newS actual actualAnswer',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'מחלקים את ההספק הפעיל במקדם ההספק כדי לקבל את גודל ההספק המדומה. היחס בין העיוור לפעיל הוא טנגנס הזווית.');
link('2024-summer-b-reform-6','combine phaseLaw precision mode input firstInput sum active reactive',4,r`S=U_{phA}\cdot I_{phA}^*+U_{phB}\cdot I_{phB}^*+U_{phC}\cdot I_{phC}^*`,'זו סכימה על פני שלושת המופעים של לוח אחד. בהנחת איזון שלוש התרומות שוות. לאחר מכן מחברים את ההספקים של שלושת הלוחות.');
link('2024-summer-b-reform-6','balanced',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'מחליפים כל מתח מופע במתח השלוב חלקי שורש שלוש בסכום ההספקים של מערכת סימטרית.');
link('2024-summer-b-reform-6','ic denominator icValue alternative newAmp',16,r`I_C=\frac{Q}{\sqrt3\cdot U}`,'מציבים את הספק הסוללה בקילו־ואר ואת המתח השלוב בקילו־וולט ומקבלים אמפר.');
link('2024-summer-b-reform-6','law difference qcSub qcValue minimum base connected',16,r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,'הטנגנס הקיים כפול ההספק הפעיל הוא ההספק העיוור של שלושת הלוחות. מפחיתים ממנו את ההספק העיוור הרצוי.');
link('2024-summer-b-reform-6','buildCost drySub dryAmount wetAmount',20,r`C_w=\Delta W\cdot M`,'מכפילים את הפסדי ההספק מעמ׳ 24 בשעות הפעולה כדי למצוא את האנרגיה. את עלות ההפסדים מוסיפים למחיר הרכישה.');
{
 const q='2024-summer-b-reform-7';
 const split=r`\bar I_{U1}=\frac{\begin{aligned}&\bar I_A(\ell_{AB}+\ell_{BC}+\ell_{CU2})\\&{}+\bar I_B(\ell_{BC}+\ell_{CU2})+\bar I_C\ell_{CU2}\end{aligned}}{\ell_{U1A}+\ell_{AB}+\ell_{BC}+\ell_{CU2}}\pm I_0`;
 const drop=r`\begin{gathered}\Delta U=\Delta U_a+\Delta U_r\\\Delta U_a=\frac{\rho}{A\cdot U_n}\sum_{i=1}^n P_i\ell_i\\\Delta U_r=\frac{X_0}{1000\cdot U_n}\sum_{i=1}^n Q_i\ell_i\end{gathered}`;
 link(q,'complex angleA calcA reactA valueA angleC signC valueC calcD substD valueD review',6,r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,'בצורה מלבנית מציבים את הרכיב הפעיל ואת הרכיב העיוור עם הסימן המתאים לאופי העומס.');
 link(q,'phase',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'במערכת סימטרית המתח השלוב גדול ממתח המופע פי שורש שלוש.');
 link(q,'calcB valueB lookup formula kv firstI allI joule',20,r`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,'מיישמים את הקשר בין גודל ההספק לזרם של קטע ברשת תלת־מופעית מאוזנת בתנאי העומס הנתונים.');
 link(q,'open equal',8,r`U_1=U_2\quad\Rightarrow\quad I_0=0\,\mathrm A`,'פותחים את הטבעת במקור יחיד ולכן המתח זהה בשני הקצוות.');
 link(q,'original four numerator weights factor add divide oaStart ansOA',8,split,'חתך וחומר אחידים. מרחיבים משלושה לארבעה עומסים, ועם מתח אחיד לכל הצרכנים משקלי האורך חלים גם על ההספקים.');
 link(q,'zero',8,r`\begin{gathered}I_0=\frac{U_{high}-U_{low}}{\sqrt3\,(Z_{U1A}+Z_{AB}+Z_{BC}+Z_{CU2})}\\=\frac{U_{high}-U_{low}}{\sqrt3\,Z_\Sigma}\end{gathered}`,'לתרגיל ארבעה עומסים ולכן הסכום כולל חמש עכבות. הפרש מתחי הקצוות אפס.');
 link(q,'drop',6,r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,'רשת תלת־מופעית. בעמוד הבא מופיעה הצורה המתאימה להספקי קטעים.');
 link(q,'low parts scale reactive resistive varV larger verified combine test back',7,drop,'בטבלת המפל בוולטים קוראים את השורה האחרונה, רשת תלת־מופעית והספקי קטעים. כאן שטח החתך מסומן באות F.');
 link(q,'limit varPct check',6,r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,'מציבים את המפל ואת המתח השלוב בוולט.');
 link(q,'left',6,r`\Delta U_{a\%}=\Delta U_{\%}-\Delta U_{r\%}`,'הפרש האחוזים קובע את הגבול לרכיב הפעיל.');
 link(q,'top denom times num area',7,r`A=\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{i=1}^nP_i\cdot\ell_i`,'חתך אחיד לפי הספקים ברשת תלת־מופעית. במסלול הישיר יש איבר יחיד בסכום.');
 link(q,'loss why phases square signHeat big unchanged',9,r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot\ell}{A}`,'מחשבים הפסד בוואט בכל שלושת המופעים של קטע אחד.');
 link(q,'sumHeat sumSub answer kw',9,r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{i=1}^nI_i^2\cdot\ell_i`,'טבלת הפסדי הספק של קו, רשת תלת־מופעית, זרמי קטעים, עמודת ואט. כאן המוליכות הסגולית היא 58.');
}
{
 const q='2024-summer-b-reform-8';
 const charging=r`\begin{gathered}I_C=\frac{U_{ph}}{X_C}\\B=\frac1{X_C}=\omega C_0\cdot\ell\end{gathered}`;
 const coil=r`\begin{gathered}X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P\\L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}\end{gathered}`;
 link(q,'voltage phaseV healthy',3,r`U_{line}=\sqrt3\cdot U_{ph}`,'הקשר בין גדלי המתחים במערכת סימטרית. בקצר ישיר המתח לאדמה במופע בריא הוא המתח בינו לבין המופע שנפגע.');
 link(q,'omega rad reactance inverse smaller fullL fullVal newL substitute answerD',22,coil,'בזמן התקלה מתח המופע מופיע על הסליל. בוחרים את גודל זרם הסליל לפי שיעור הקיזוז הנדרש.');
 link(q,'qcap findC numerator denominator squared result method',16,r`\begin{gathered}Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C\\C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}\end{gathered}`,'שלושת קיבולי הקו במצב תקין מקבלים מתח מופע. ההספק העיוור שייך לשלושתם יחד והקיבול המתקבל שייך למופע אחד.');
 link(q,'conduct length divide prior normal normalI routine',22,charging,'בעמוד זה הקיבול ליחידת אורך נתון בפאראד לקילומטר. מכפילים באורך לקבלת קיבול למופע.');
 link(q,'alternative once',23,r`\begin{gathered}I_C=\frac{U}{\sqrt3}\cdot C_0\cdot\omega\cdot10^{-6}\cdot L\\\Delta Q_C=\sqrt3\cdot I_C\cdot U\end{gathered}`,'כאן האות L מסמנת את אורך הקו בקילומטרים. הקיבול מוצב במיקרו־פאראד לקילומטר.');
 link(q,'cancelNormal',22,r`I_{CR}+I_{CS}+I_{CT}=0\,\mathrm A`,'הזרמים מחוברים כסכום מרוכב במצב תקין וסימטרי.');
 link(q,'l3',22,r`I_C=\frac{U_{ph}}{X_C}`,'זהו הקשר במצב תקין. במקרה התקלה מציבים עבור הקיבול השלישי את המתח החדש עליו, שהוא אפס.');
 link(q,'increase currentH',22,r`I_{Ck,\mathrm{healthy}}=\sqrt3\cdot I_C`,'הזרם בכל מופע תקין בזמן התקלה. הנוסחאון מסמן את המופעים התקינים במלל ליד האינדקס.');
 link(q,'factor faultI verify ic inherit review',22,r`I_{CK}=3\cdot I_C`,'תרומת קיבולי המופעים בנקודת הקצר היא פי שלושה מזרם הטעינה הרגיל של מופע אחד.');
 link(q,'only depends coil tuned full targetI multiply ampL',22,r`I_L=I_{CK}`,'זהו תנאי הקיזוז המלא בלבד. בקיזוז יתר מוסיפים לזרם הסליל את האחוז שניתן בשאלה.');
}
{
 const q='2024-summer-b-reform-9';
 const flux=r`\phi=\frac{E\cdot A\cdot100}{k\cdot\eta}`;
 const point=r`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
 const average=r`E_A=\frac{\phi}{A}`;
 const conversion=r`\eta_E=\frac{\phi}{P}`;
 link(q,'booklet age maintenance fluxLaw fullFlux denominator area',18,flux,'במסגרת בעמ׳ 18 האות A היא שטח הרצפה. כאן k שווה 1 בהיעדר נתון הפחתה, ומציבים את הנצילות באחוזים.');
 link(q,'hundred whole fraction equivalence top bottom large fluxValue',18,r`\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}`,'בשורת תאורת פנים השטח הוא רוחב כפול אורך. להצבה באחוזים נשאר גורם 100 במונה.');
 link(q,'group divideFour each allFlux',18,r`\phi_T=n\cdot\phi_0`,'שטף האור הכולל הוא מספר הגופים הזהים כפול שטף האור של גוף אחד.');
 link(q,'bankPower',18,r`\begin{gathered}\phi_T=\frac{E\cdot a\cdot b\cdot100}{k\cdot\eta_{\%}}\\\phi_T=n\cdot\phi_0\end{gathered}`,'משלבים עם היעילות האורית בעמ׳ 19. בפתרון השטח מסומן S, מספר הנורות N, היעילות האורית K והנצילות העשרונית u.');
 link(q,'halfFlux floorFlux',18,r`E=\frac{k\cdot\eta_{\%}\cdot\phi_T}{100\cdot a\cdot b}`,'השטף שמגיע לרצפה הוא השטף המופק כפול מקדם ההפחתה וכפול הנצילות המומרת לשבר.');
 link(q,'compare hardware oneWatt convert page19 efficacy isolate etaPower oneLamp watt answerA precision',19,conversion,'מחלקים לומן בוואט כדי למצוא יעילות אורית. לחישוב הספק של נורה אחת משתמשים בשטף של נורה אחת.');
 link(q,'twoFacts reverseArea verified reviewMean macro overlap corners',19,average,'האות A במכנה היא שטח במטרים רבועים. מציבים את השטף שמגיע אל אותו שטח.');
 link(q,'rays air focus geometry pointLaw pointRead cosine square order',19,point,'הנקודה P בנוסחאון היא הנקודה A בשאלה. לכל גוף מציבים את עוצמתו בכיוון הנקודה ואת הזווית שלו מהאנך.');
 link(q,'whyCube spread physical distance projection ellipse flashlight product physics whyGap',19,point,'המרחק האלכסוני מסומן כאן באות r. שני גורמי קוסינוס מתקבלים מהמרחק בריבוע וגורם נוסף מזווית הפגיעה.');
 link(q,'alpha hypotenuse vertical slant angleN startNear numeratorN powerN squareN keyN firstLux storeNear angleF flatF inputF farLux sharpLoss',19,point,'בשרטוט שבנוסחאון מציינים את הגובה באות h והזווית מהאנך היא אלפא. מחשבים עבור גוף אחד בכל פעם.');
 link(q,'add sumPairs goSum answerB pointRecap sharp',19,point,'מחברים את ההארה מכל ארבעת הגופים. בכל זוג שני הגופים שווים בתרומתם לנקודה.');
 link(q,'alternate oneHalf derive cosRatio raise expand reduce radius exponent sameResult',19,point,'מחליפים קוסינוס של הזווית ביחס בין הגובה לבין אורך הקרן. בפתרון המשותף אותה זווית מסומנת תטא.');
 link(q,'energyLaw sigma oneInterval energySub wattHours compareUnits',20,r`W_{ya}=\sum P_i\cdot t_i`,'בנוסחאון סוכמים אנרגיה פעילה שנתית. כאן מחשבים פרק זמן אחד של שעתיים. ואט כפול שעה נותן ואט־שעה.');
}

registerSummerA24Reform(link,current);

// Regular spring B, 90624. Each registration follows one recording.
for(const register of [spring22a1, spring22a2, spring22a3, spring22a4, spring22a5, spring22a6, spring22a7, spring22a8]) register(link);
for(const register of [spring22b1, spring22b2, spring22b3, spring22b4, spring22b5, spring22b6, spring22b7, spring22b8]) register(link);
for(const register of [summer22a1, summer22a2, summer22a3, summer22a4, summer22a5, summer22a6, summer22a7, summer22a8]) register(link);
for(const register of [summer22b1, summer22b2, summer22b3, summer22b4, summer22b5, summer22b6, summer22b7, summer22b8]) register(link);
for(const register of [spring23a1, spring23a2, spring23a3, spring23a4, spring23a5, spring23a6, spring23a7, spring23a8]) register(link);
for(const register of [summer23a1, summer23a2, summer23a3, summer23a4, summer23a5, summer23a6, summer23a7, summer23a8]) register(link);
for(const register of [summer23b1, summer23b2, summer23b3, summer23b4, summer23b5, summer23b6, summer23b7, summer23b8]) register(link);
for(const register of [spring23b1, spring23b2, spring23b3, spring23b4, spring23b5, spring23b6, spring23b7, spring23b8]) register(link);
for(const register of [spring24a1, spring24a2, spring24a3, spring24a4, spring24a5, spring24a6, spring24a7, spring24a8, spring24a9]) register(link);
for(const register of [spring24b1, spring24b2, spring24b3, spring24b4, spring24b5, spring24b6, spring24b7, spring24b8, spring24b9]) register(link);
