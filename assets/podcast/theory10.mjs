// Start times refer to the final AAC edit, including the short introductory question.
// Each cue reconstructs its own frame on seek or replay, including paused and reduced motion.
import {waveScene} from './instant-wave.mjs';
import {angleScene} from './instant-angles.mjs';

const sum='i_k=i_p+i_a';
const ac='i_p=I_K\\cdot\\sqrt{2}\\cdot\\sin\\left(\\omega t\\cdot\\frac{360}{2\\pi}+\\alpha-\\varphi_K\\right)';
const dc='i_a=-\\sqrt{2}\\cdot I_K\\cdot\\sin(\\alpha-\\varphi_K)\\cdot e^{-\\frac{t}{\\tau}}';
const tau='\\tau=\\frac{L}{R}=\\frac{X_K}{\\omega R_K}';
const tint=(formula,part,color='#72c2ff')=>formula.replace(part,'\\textcolor{'+color+'}{'+part+'}');
const stack=(a,b)=>'\\begin{gathered}'+a+'\\\\[2pt]'+b+'\\end{gathered}';
const scale='הערכים בגרף מוצגים ביחס לשיא של הרכיב המחזורי.';
const phaseRef='U_{phA}\\angle 0^\\circ,\\quad U_{phB}\\angle -120^\\circ,\\quad U_{phC}\\angle 120^\\circ';
const angleIds=new Set(['phases','alpha','given','askL2','toL2','toL3','phi','difference']);
const orange='#ffb567', green='#5ee4be';

// Start, scene, heading, short caption, formula, printed page (default 11).
const rows=[
  [0,'intro','מה הזרם ברגע מסוים?','הסמן עובר דרך שני הרכיבים ודרך הסכום שלהם באותו רגע.',sum],
  [5.7,'overview','שלושה גרפים על ציר זמן משותף',scale+' כל מרווח מסמן מחזור אחד.',sum],
  [9.17,'periodic','כחול · הרכיב המחזורי','הגל חוזר על עצמו בכל מחזור ומשנה סימן פעמיים.',tint(sum,'i_p')],
  [14.65,'offset','כתום · הרכיב הישר הזמני','בדוגמה הרכיב מתחיל חיובי ודועך לכיוון האפס. סימנו תלוי בזווית ההתחלה.',tint(sum,'i_a',orange)],
  [24.01,'total','ירוק · הזרם הרגעי','מחברים את הערכים הכחול והכתום באותו זמן. הסכום מחושב לפני העיגול.',tint(sum,'i_k',green)],
  [28.86,'init','רגע הקצר','מניחים שלפני התקלה הזרם היה אפס. ההשראות שומרת על רציפות הזרם.',sum],
  [34.8,'balance','אותו גודל וסימנים הפוכים','הרכיב הזמני מבטל בדיוק את הערך ההתחלתי של הרכיב המחזורי.','i_a(0)=-i_p(0)'],
  [41.36,'cancelled','למה הסכום מתחיל באפס?','המינוס נשאר בחישוב. שני הערכים מבטלים זה את זה.','i_k(0)=i_p(0)+i_a(0)=0'],
  [44.17,'compare','ההפרש בין הגלים הולך וקטן','הקטע הכתום מראה את ההפרש בין הזרם הכולל לרכיב המחזורי.',sum],
  [51.22,'coil','מה תפקיד ההשראות?','במעגל עם השראות ומתח סופי הזרם בסליל משתנה ברציפות. הרכיב הזמני מאפשר לזרם להתחיל מערכו הקודם.'],
  [60.83,'rms','מה מציבים בנוסחה הכחולה?','הקו המקווקו מסמן את הערך היעיל של זרם הקצר המתמיד באמפר.',tint(ac,'I_K',orange)],
  [67.76,'peak','ערך יעיל ושיא הסינוס','החץ הירוק מגיע לשיא הרכיב המחזורי. השיא של הזרם הכולל תלוי גם ברכיב הדועך.',ac],
  [70.96,'amplitude','משרעת הגל הכחול','כופלים את הערך היעיל בשורש שתיים. כך מתקבל גובה השיא של הסינוס.',tint(ac,'I_K\\cdot\\sqrt{2}',green)],
  [77.35,'omega','הזווית שהגל עבר','סיבוב מלא הוא מחזור אחד. התדר בהרץ, הזמן בשניות ואומגה ברדיאנים לשנייה.',stack(tint(ac,'\\omega t',green),'\\omega=2\\pi f')],
  [85.36,'rad','אותו סיבוב בשתי יחידות','מכפלת אומגה בזמן מתקבלת ברדיאנים. רבע סיבוב שווה לתשעים מעלות.',tint(ac,'\\omega t',green)],
  [89.14,'degrees','המרה למעלות במצב DEG','גורם ההמרה חל על מכפלת אומגה בזמן בלבד. שתי הזוויות האחרות מוצבות במעלות.',tint(ac,'\\frac{360}{2\\pi}',green)],
  [98.02,'minus','כתום · מאיפה הגיע המינוס?','בסינוס של הרכיב הזמני נשאר הפרש הזוויות ברגע הקצר.',tint(dc,'-',orange)],
  [105.65,'flip','הופכים את סימן ערך ההתחלה','מציבים זמן אפס בסינוס הכחול. ערך הרכיב הכתום מתחיל בסימן ההפוך.',tint(dc,'-\\sqrt{2}\\cdot I_K\\cdot\\sin(\\alpha-\\varphi_K)',orange)],
  [112.43,'decay','הגורם שמקטין את הרכיב הזמני','בתחילת הקצר גורם הדעיכה שווה לאחת. הוא קטן כאשר הזמן גדל. הזמן וקבוע הזמן באותן יחידות.',tint(dc,'e^{-\\frac{t}{\\tau}}',orange)],
  [121.74,'ratio','ממה מורכב קבוע הזמן?','מגדילים את ההשראות כשההתנגדות קבועה. קבוע הזמן גדל והדעיכה איטית יותר.',tint(tau,'\\frac{L}{R}',orange)],
  [127.37,'tau','מה נשאר אחרי קבוע זמן אחד?','עוקבים אחרי הרכיב הישר בלבד. בתום קבוע זמן אחד נשארים כ־37% מגודלו ההתחלתי.',tau],
  [135.02,'percent','למה דווקא 37%?','כשהזמן שווה לטאו, היחס ביניהם שווה לאחד. המינוס במעריך נשמר.',stack(dc,'t=\\tau\\quad\\Rightarrow\\quad e^{-1}\\approx 0.368')],
  [148.2,'phases','לאיזו פאזה שייכת הזווית?','בסדר מופעים חיובי, כאשר הפאזה הראשונה היא הייחוס, השנייה מפגרת ב־120° והשלישית מקדימה ב־120°.',phaseRef,3],
  [152.02,'alpha','אלפא · זווית המתח ברגע הקצר','החצים מסתובבים יחד. קוראים את זווית המתח של הפאזה שבה מחשבים את הזרם.',tint(ac,'\\alpha',green)],
  [161.8,'given','כשהזווית נתונה ישירות לפאזה המבוקשת','את אותה אלפא מציבים בשני הרכיבים. אין צורך לעבור שוב בין הפאזות.',stack(tint(ac,'\\alpha',green),tint(dc,'\\alpha',green))],
  [165.76,'askL2','נתונה הזווית של הפאזה הראשונה','כאן הייחוס שונה. יודעים את זווית המתח של הפאזה הראשונה ומחפשים את זווית השנייה.',phaseRef,3],
  [171.66,'toL2','מהראשונה לשנייה בסדר חיובי','נעים עם כיוון השעון ומחסרים מאה ועשרים מעלות פעם אחת.','\\alpha_2=\\alpha_1-120^\\circ',3],
  [178.75,'toL3','מהראשונה לשלישית','חוזרים לפאזה הראשונה ומוסיפים מאה ועשרים מעלות נגד כיוון השעון.','\\alpha_3=\\alpha_1+120^\\circ',3],
  [183.12,'phi','זווית המתח וזווית העכבה','אלפא נמדדת מציר הייחוס. זווית עכבת הקצר נמדדת בין המתח לזרם המחזורי של אותה פאזה.',tint(ac,'\\varphi_K',green)],
  [192.04,'difference','הפרש הזוויות נשמר','כשמשנים ייחוס מזיזים את שני החצים יחד. ההפרש נשאר זהה.','\\varphi_K=\\angle U-\\angle I_p'],
  [196.63,'join','חוזרים לרגע המבוקש','מחברים את שני הערכים שעל הסמן. '+scale,sum],
  [202.78,'signed','קודם מחברים עם הסימנים','בדוגמה הזרם המחזורי שלילי והרכיב הישר חיובי. הסכום עדיין שלילי.',sum],
  [205.31,'magnitude','מתי לוקחים ערך מוחלט?','רק כשמבקשים את גודל הזרם לוקחים ערך מוחלט של הסכום. בזרם הרגעי שומרים את הסימן.','\\left|i_k\\right|=\\left|i_p+i_a\\right|']
];
export const duration=210.31;
export const framesPerSecond=20;
export const sections=[[0,'רכיבים'],[60.83,'סינוס'],[98.02,'דעיכה'],[148.2,'זוויות'],[196.63,'סכום']];
export const chapters=rows.map(([start,,title])=>[start,title]);
export const cues=rows.map(([start,id,title,note,formula,page=11],i)=>
  [start,'instant',i,title,note,formula,{page,detail:''}]);
export function commonScene(kind,i,seconds) {
  const [start,id]=rows[i];
  const span=(rows[i+1]?.[0]??duration)-start;
  const p=Math.max(0,Math.min(1,seconds/span));
  return angleIds.has(id)?angleScene(id,p):waveScene(id,p);
}
export function onCue(panel,phase) {
  const svg=panel.querySelector('.pod-drawing');
  svg.setAttribute('viewBox','0 0 720 430');
  svg.style.backgroundColor='#0a1c2c';
  panel.querySelector('.pod-caption').classList.toggle('is-precision',rows[phase][1]==='magnitude');
}
