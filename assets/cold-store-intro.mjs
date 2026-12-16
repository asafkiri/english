import {
  exercises as classExercises, chapters as classChapters, checks as classChecks,
  lessonRows as classRows
} from './load-intro.mjs?v=cold1';
import {renderVisual as classVisual,table} from './load-visuals.mjs?v=cold1';
import {summerA26} from './concepts-summer-a-2026.mjs?v=review26';

// The exam and class routes both use the same four worked parts from lesson 4.
const exercise=classExercises.find(e=>e.id==='2026-summer-a-5');
export const exercises=[{...exercise,number:5,name:'קיץ 2026 · מועד א׳ · שאלה 5'}];
const original=Object.fromEntries(classChapters
  .filter(c=>c.id===exercise.id&&!c.theory).map(c=>[c.letter,c]));
const concept=summerA26.get(exercise.id);
const outline=[
  ['start','א','מדחסים','איך קוראים שורה בטבלת העומסים?','loads compressors angle reactive',
    'בכל שורה מוצאים קודם את P בעזרת מקדם הבו־זמניות, ואז את Q בעזרת מקדם ההספק.'],
  ['groups','א','שאר העומסים','מה משתנה בכל שורה?','pump fan light',
    'יש לנו ארבעה זוגות של הספק פעיל והספק היגבי. עכשיו נחבר כל עמודה בנפרד.'],
  ['total','א','חיבור הספקים','כמה הספק המחסן צריך היום?','sumP sumQ vector',
    'המספר שלפני הזווית הוא גודל ההספק המדומה הנוכחי. עכשיו נוסיף עתודה.'],
  ['choose','א','בחירת שנאי','איזה דירוג מספיק גם אחרי ההרחבה?','bank00 grow choose bank01'],
  ['rating','ב','זרם נקוב','לפי איזה הספק בוחרים את הכבלים?','rating va transformer',
    'קיבלנו את הזרם של מופע אחד. כל הכבלים של אותו מופע צריכים לשאת אותו יחד.'],
  ['tables','ב','טבלאות הזרם','איך עוברים מתיאור המגש לזרם בכבל?','tray base temp',
    'תיקנו את הזרם לפי טמפרטורת האוויר. נשאר לחשב את השפעת הכבלים הצמודים.'],
  ['pair','ב','שתי קבוצות','איך סופרים קבוצות על המגש?','pair lookup2 two bank10',
    'שני כבלים למופע אינם מספיקים. בניסיון הבא נעדכן גם את מקדם הקיבוץ.'],
  ['trio','ב','שלוש קבוצות','כמה נושא כל כבל אחרי החלוקה?','trio lookup3 three split bank11'],
  ['contractor','ג','הצעת הקבלן','האם שני כבלי NYY יספיקו?','proposal pvcBase pvcTemp pvc bank12'],
  ['loops','ד','קריאת המדידות','למה מתקבלים זרמים שונים באותו מתח?','measure units neutral earth',
    'מתח המופע משותף לשני החישובים. ההבדל בזרם נובע מעכבת הדרך חזרה למקור.'],
  ['paths','ד','שיטת ההגנה','איך יודעים אם הזרם חוזר דרך האדמה?','bank20 bank21 bank23 ratio bank22',
    'המדידות מתאימות להארקת הגנה TT. כדי לזהות את השיטה בוודאות צריך לאמת את החיבורים.'],
  ['verify','ד','בדיקת הנתונים','האם העמודה השלישית מתאימה למתח הרשת?','bank30 lineUnits lineFault bank31']
];
export const chapters=outline.map(([key,letter,topic,title,steps,summary])=>({
  ...exercises[0],key,letter,title,prefix:letter+'׳ · '+topic,nextLabel:'המשך · '+topic,
  goal:'',views:steps.split(' '),summary
}));
const checkFor=letter=>classChecks[original[letter].key];
export const checks={
  start:checkFor('א'),
  groups:['במשאבות מופיעים שני מקדמים. איזה מהם קובע את הזווית?','0.80','0.82',1,'0.82 נמצא בעמודת מקדם ההספק. ב־0.80 כבר השתמשנו כשחישבנו כמה מההספק יפעל יחד.'],
  total:['לכל קבוצה זווית אחרת. מה מחברים בשורה של P?','את הרכיבים הפעילים','את גדלי ההספקים המדומים',0,'כל הרכיבים הפעילים נמצאים על אותו ציר אופקי. את הרכיבים ההיגביים נחבר על הציר האנכי.'],
  choose:['לכמה אחוזים מההספק הנוכחי נגיע אחרי תוספת של עשרה אחוזים?','10%','110%',1,'העומס הקיים הוא מאה אחוז. השנאי צריך לשאת אותו וגם את התוספת העתידית.'],
  rating:checkFor('ב'),
  tables:['הכבל חד־גידי. באיזו עמודת נחושת נבחר?','תלת־מופעי','חד־מופעי',0,'עמודת הטבלה נקבעת לפי המעגל. כאן שלושה כבלים חד־גידיים משמשים יחד לשלושת המופעים.'],
  pair:['יש על המגש שישה כבלי מופע, שניים מכל מופע. כמה קבוצות נספור?','שש','שתיים',1,'בכל קבוצה כבל אחד מכל מופע. אפשר לספור כמה פעמים מופיע L1 על המגש.'],
  trio:['כשנוסף כבל שלישי לכל מופע, מה עושים עם מקדם הקיבוץ?','קוראים עמודה חדשה','שומרים את המקדם הקודם',0,'עוד קבוצה צמודה משנה את פיזור החום של כל הכבלים. חוזרים לשורה 4 ובוחרים את עמודה 3.'],
  contractor:checkFor('ג'),
  loops:checkFor('ד'),
  paths:['בשרטוט TT, מה מחבר בין שתי האלקטרודות במסלול התקלה?','מוליך האפס','הקרקע',1,'האלקטרודה המקומית ואלקטרודת המקור נפרדות. הזרם עובר ביניהן דרך האדמה.'],
  verify:['איזה מתח אמור להתקבל מהמכפלה של זרם הלולאה בעכבה בין שני מופעים?','400 וולט','כ־231 וולט',0,'בשתי העמודות הראשונות בדקנו מתח מופעי. בעמודה השלישית שני קצות הלולאה הם שני מופעים שונים.']
};

const source='שאלון 90624 · קיץ 2026 א׳ · עמ׳ 6';
const book='תקנות העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך · ';
const group=book+'טבלה 4, שורה 4 והערות 1–3 · עמ׳ 382';
const protection='תקנות הארקות ואמצעי הגנה בפני חישמול במתח עד 1000 וולט · ';
const definition=protection+'תקנה 1 · עמ׳ 112–115';
const earth=protection+'תקנה 1 עמ׳ 112–115 ותקנה 49 עמ׳ 141';
const angles=original.א.reference;
const volts='נוסחאון מה״ט · פברואר 2026 · עמ׳ 3 · מתח מופעי ומתח שלוב';
const refs={
  compressors:source, sumP:angles, sumQ:angles, tray:book+'שיטה ט״ו עמ׳ 398 · תקנה 6(ג) עמ׳ 373',
  base:book+'טבלה 90.8 · עמ׳ 396 · תקנה 6(ג) עמ׳ 373',
  pvcBase:book+'תקנה 6(ג) עמ׳ 373 · טבלה 70.8 עמ׳ 389',
  pvc:book+'טבלה 70.8 עמ׳ 389 · טבלה 1 עמ׳ 380 · טבלה 4 עמ׳ 382',
  units:source, ratio:earth, lineFault:source+' · '+volts,
  bank00:angles, bank01:source, bank10:group, bank11:book+'תקנה 8(א) · עמ׳ 374–375',
  bank12:book+'טבלה 70.8 עמ׳ 389', bank20:definition, bank21:definition, bank22:earth,
  bank23:definition, bank30:source+' · '+volts, bank31:source+' · '+volts
};
const t=String.raw;
const notes={
  loads:'נבחר שנאי שיספיק לכל המחסן. התחילו במדחסים. בשורה העליונה רואים כמות והספק ליחידה. בשורה התחתונה מופיעים שני מקדמים עם תפקידים שונים.',
  compressors:'האות n היא כמות המדחסים, P₁ הוא ההספק החשמלי של מדחס אחד ו־k הוא מקדם הבו־זמניות. כפל הכמות בהספק היחידה נותן את ההספק המותקן. כפל ב־k נותן את הדרישה הצפויה, השקולה כאן לשישה מדחסים.',
  angle:'הסימון pf הוא מקדם ההספק, כלומר קוסינוס הזווית φ. ודאו שהמחשבון במעלות. לחצו <bdi dir="ltr">SHIFT → cos</bdi> כדי לקבל את הזווית מתוך הקוסינוס. שמרו את הערך המלא.',
  reactive:'בנוסחאון מחלקים את ההספק הפעיל P בקוסינוס ואת ההספק ההיגבי Q בסינוס. שני השברים נותנים את גודל ההספק המדומה S. לכן היחס בין הגובה Q לבסיס P הוא טנגנס הזווית. נניח שהעומסים השראיים, ולכן Q חיובי.',
  vector:'הקלידו את הסכום במצב מרוכבים ובמעלות. במחשבון i ממלא את התפקיד של j. בדגם המתאים עברו להצגה קוטבית בעזרת <bdi dir="ltr">SHIFT → 2 → 3 → =</bdi>. הגודל שלפני הזווית נמדד בקילו־וולט־אמפר.',
  tray:'בשיטה ט״ו חפשו כבלים חד־גידיים על מגש מחורר. צורת ההתקנה קובעת את סיומת הטבלה. בידוד XLPE בכבל N2XY מתאים לטמפרטורת מוליך של 90 מעלות. טמפרטורת האוויר, 45 מעלות, תשמש רק לתיקון.',
  base:'בטבלה 90.8 עברו לשורת 185 ממ״ר ולעמודת נחושת במעגל תלת־מופעי. קראנו את זרם הבסיס של כבל אחד, המסומן <bdi dir="ltr">I<sub>z</sub></bdi>. הוא מתייחס לאוויר בטמפרטורה של 35 מעלות.',
  temp:'הגרש מסמן זרם מותר אחרי תיקון. C הוא מכפלת המקדמים המתאימים. נתחיל בטמפרטורה בלבד, בשורת אוויר 45 ובעמודת בידוד 90. בדפוס זו טבלה 1. הסימון C₁ הוא תוספת בכתב יד, ובפתרון הוא נקרא <bdi dir="ltr">k<sub>T</sub></bdi>.',
  two:'האות n היא מספר הכבלים במקביל באותו מופע. הסימן Σ מציין את הכושר הכולל שלהם. כופלים את זרם הבסיס בתיקוני הטמפרטורה והקיבוץ פעם אחת כל אחד, ואז במספר הכבלים. הפס נעצר לפני קו הדרישה.',
  bank10:'לפני הקיבוץ כל כבל כבר מוגבל בגלל האוויר החם. גם אם נסיר רק את הפחתת הקיבוץ, שני כבלים עדיין לא יגיעו לזרם הדרוש. לכן ננסה שלושה.',
  bank11:'בציור שלוש קבוצות. בכל אחת יש כבל אחד מכל מופע. התשובה המבוקשת היא מספר הכבלים במופע אחד. תשעת הכבלים שבציור כוללים רק את שלושת המופעים.',
  bank12:'בדיקת היגיון מהירה. אפילו לפני הפחתות, שני כבלי NYY בחתך שהנחנו אינם מגיעים לזרם הדרוש. אם ישתנה החתך, צריך לקרוא שורה חדשה ולבדוק שוב.',
  bank22:'העכבה הגבוהה דרך PE מתאימה לחזרה דרך הקרקע. גם פגם בחיבור מתכתי עלול לגרום לכך. הערך שנמדד שייך ללולאה כולה ואינו התנגדות האלקטרודה לבדה, ולכן אי אפשר לאשר באמצעותו את תקינות ההגנה.',
  bank30:'נבדוק בכיוון ההפוך. כופלים את זרם התקלה הנתון בעכבת הלולאה הנתונה. קילו מכפיל באלף ומילי מחלק באלף, לכן המכפלה בתרשים מתקבלת בוולט. הערכים קרובים למתח המופע.',
  bank31:'בין שני מופעים מצפים למתח השלוב. כאן המכפלה קרובה שוב למתח המופע, והפער גדול מכדי להסביר אותו בעיגול. במבחן מציינים את אי־ההתאמה ומנמקים את שיטת ההגנה בעזרת שתי הלולאות הראשונות.'
};

function lookup(view,eq){
  // Only the relevant row and columns, following the factors in the worked part.
  const factors=[eq.two,eq.three].map(([line])=>line.replace(/\\textcolor\{[^}]+\}\{([^}]+)\}/g,'$1').match(/\\cdot([\d.]+)=/)[1]);
  const n=view==='lookup2'?2:3;
  const factor=factors[n-2];
  return {
    view,label:'שורה 4 · עמודה '+n,source:group,
    drawing:table(['קבוצות',2,3],[['מגש מחורר',...factors]],0,n-1),
    note:n===2?
      'מניחים שכבה אחת של קבוצות צמודות בעומסים דומים. בשורת המגש קוראים את מקדם הקיבוץ לפי מספר הקבוצות. בטבלה 4 נוסף בכתב יד הסימון C₄. לפי הערה 2, אם המרווח האופקי גדול מפעמיים הקוטר החיצוני, אין צורך בהפחתה הזאת.':
      'המגש והאוויר נשארו כפי שהיו. עוברים רק בעמודות, כי מספר הקבוצות השתנה. המקדם החדש חל על כל שלושת הכבלים של המופע.',
    math:[t`k_g=${factor}`]
  };
}

function fromConcept(view,eq){
  const state=concept[view[4]].states[view[5]];
  const row={view,label:state.label,note:notes[view]||state.note,source:refs[view],drawing:state.art,math:[]};
  if(view==='bank10'||view==='bank12'){
    // Show the upper bound from the solution before grouping or before both corrections.
    const hot=view==='bank10';
    const first=hot?eq.temp[0].split('=').at(-1):eq.pvcOne[0].split('=')[1];
    const value=parseFloat(first);
    const limit=parseFloat(eq.transformer.at(-1).split('=').at(-1));
    row.math=[t`2\cdot${value}=${2*value}\,\mathrm A < ${limit}\,\mathrm A`];
  }
  return row;
}

export function lessonRows(chapter,parts,host){
  const base=classRows(original[chapter.letter],parts,host).rows;
  const {eq}=base[0];
  const rows=chapter.views.map(view=>{
    if(view.startsWith('bank'))return fromConcept(view,eq);
    if(view.startsWith('lookup'))return lookup(view,eq);
    const r=base.find(step=>step.view===view);
    if(!r)throw Error('Missing cold store step '+view);
    const row={...r,note:notes[view]||r.note,source:refs[view]||r.source||original[chapter.letter].reference};
    if(view==='reactive')row.math=[t`\underline S=\frac{P}{\cos\varphi}\angle\varphi=\frac{Q}{\sin\varphi}\angle\varphi`,...row.math];
    if(view==='temp'){row.source+=' · תקנה 6(א)(3) עמ׳ 372';row.math=[t`I'_z=I_z\cdot C`,...row.math];}
    if(view==='three')row.math=[...eq.parallel,...row.math];
    if(view==='lineUnits')row.note+=' בטבלה נתונה עכבת הלולאה השלמה. שני המוליכים כבר כלולים בה, ולכן אין להכפיל את העכבה בשתיים.';
    return row;
  });
  // Only the end of an exam part should reveal its answer from the shared bank.
  if(chapter.summary)rows.at(-1).result=chapter.summary;
  return {rows,reference:''};
}

export function renderVisual(scene,row,context){
  if(!row.drawing)return classVisual(scene,row,{...context,chapter:original[context.chapter.letter]});
  scene.dataset.view=row.view;
  scene.classList.toggle('en-run',context.animate);
  scene.innerHTML=row.drawing;
  const svg=scene.querySelector('svg');
  if(svg)svg.classList.add('cold-concept');
}

export async function openColdStoreLesson(article,launch,tex,setupDiagramViews){
  if(!article.isConnected||article.dataset.examQuestion!==exercise.id)return;
  const {openGuidedLesson}=await import('./neutral-intro.mjs?v=loads4');
  return openGuidedLesson(article,launch,tex,new Map(),setupDiagramViews,{
    exercises,chapters,checks,lessonRows,renderVisual,questionNumber:exercises[0].number,
    className:'energy loads cold-store-lesson'
  });
}
