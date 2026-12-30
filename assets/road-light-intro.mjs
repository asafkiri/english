import {summerA26} from './concepts-summer-a-2026.mjs?v=road26a7';
import {opticsMarkup} from './road-optics.mjs?v=1';
import {circuitMarkup} from './road-circuit.mjs?v=road26a7';

export const exercises=[{id:'2026-summer-a-7',number:7,name:'קיץ 2026 · מועד א׳ · שאלה 7'}];
const concepts=summerA26.get(exercises[0].id);
const outline=[
  ['start','א','קריאת הגרף','באיזה כיוון מסתכלים מתחת לפנס?',
    'הכיוון קובע על איזה קו נלך. המרחק מהמרכז עד לעקום האדום קובע את הקריאה.'],
  ['read','א','עוצמת האור','איך הופכים את הקריאה בגרף לקנדלה?',
    'עכשיו יש לנו עוצמת אור בקנדלה והארה מבוקשת בלוקס. אפשר למצוא את הגובה.'],
  ['height','א','גובה העמוד','באיזה גובה נקבל את ההארה המבוקשת?'],
  ['ground','ב','מבט על','מה המרחק מכל בסיס עמוד לנקודה A?',
    'מצאנו שני מרחקים על הכביש. כל אחד מהם יהיה הבסיס של משולש במבט מהצד.'],
  ['angles','ב','מבט צד','מאיפה מודדים את זווית קרן האור?',
    'נחזור לגרף עם כל זווית בנפרד. בשני המקרים משתמשים בגובה שמצאנו בסעיף א׳.'],
  ['near','ב','עמוד 1','כמה אור מגיע מהפנס הקרוב?',
    'שומרים את תרומת עמוד 1 בלוקס. לעמוד 2 יש זווית משלו, ולכן נקרא שוב את העקום.'],
  ['far','ב','עמוד 2 וסכום','איך מוצאים את ההארה הכוללת בנקודה A?'],
  ['circuits','ג','חלוקת העמודים','איזה מעגל יקבע את החתך המשותף?',
    'במעגל השלישי כל חמשת הקטעים שווים באורכם. הזרם משתנה אחרי כל פנס.'],
  ['current','ג','זרם של פנס','כמה אמפר צורך גוף אחד?',
    'יש לנו זרם של גוף אחד. כדי למצוא את הזרם בכל קטע נספור כמה גופים הוא מזין.'],
  ['segments','ג','זרמי הקטעים','מה קורה לזרם אחרי כל הסתעפות?',
    'עמודת הזרמים תשמש לחישוב מפל המתח. עמודת הריבועים תשמש לחישוב ההפסדים.'],
  ['voltage','ג','מפל מתח','איזה חתך ישמור על מגבלת המתח?',
    'זהו החתך המזערי לפי מפל המתח בלבד. נשמור אותו ונחשב את הדרישה לפי חימום המוליכים.'],
  ['losses','ג','הפסדי הספק','איך מגבלת ההפסדים משפיעה על החתך?',
    'קיבלנו שתי דרישות לאותו גיד. נבחר חתך תקני ונבדוק את שתי התוצאות באחוזים.'],
  ['choose','ג','בחירה ובדיקה','איזה חתך מקיים את שני התנאים?']
];
export const chapters=outline.map(([key,letter,topic,title,summary])=>({
  ...exercises[0],key,letter,title,summary,prefix:letter+'׳ · '+topic,nextLabel:'המשך · '+topic,goal:''
}));
export const checks={
  start:['מאיזה גוף מחשבים את ההארה בסעיף א׳?','רק מהגוף שמעל הנקודה','משני הגופים',0,'בסעיף א׳ כתוב להתעלם מתרומת העמוד הנוסף. בסעיף ב׳ נחשב מה מגיע משניהם.'],
  read:['ליד הגרף כתוב <bdi>cd/klm</bdi>. למה מתייחסת הקריאה?','לכל שטף הפנס','לאלף לומן',1,'האות k מציינת אלף. צריך לדעת כמה אלפי לומן מפיק פנס אחד.'],
  height:['מגדילים את הגובה פי שניים ומשאירים את אותו פנס. מה יקרה להארה ממש מתחתיו?','תרד לחצי','תרד לרבע',1,'הגובה מופיע בריבוע במכנה. הכפלת הגובה מגדילה את המכנה פי ארבעה.'],
  ground:['איזה מרחק מייצגים עשרת המטרים באיור?','בין B ל־A','מעמוד 1 עד A',0,'המידה כתובה לאורך השפה הנגדית של הכביש. מבסיס עמוד 1 צריך לחצות גם את רוחב הכביש.'],
  angles:['מה נמצא מול הזווית שבין הקרן לאנך?','גובה העמוד','המרחק על הכביש',1,'הגובה צמוד לזווית שבראש העמוד. לכן בטנגנס מחלקים את המרחק האופקי בגובה.'],
  near:['אם שני הפנסים זהים, אפשר להשתמש בקריאה של אפס מעלות גם ב־A?','צריך קריאה חדשה','אפשר',0,'העוצמה תלויה בכיוון הקרן. אל A האור מגיע באלכסון.'],
  far:['מה נחבר כדי לקבל את ההארה על הכביש בנקודה A?','קריאות מהגרף','הארות בלוקס',1,'מחשבים לכל פנס את השפעת הזווית שלו. רק אחר כך מחברים את שתי התרומות באותה נקודה.'],
  circuits:['בחלוקה חוזרת של העמודים לשלושה מעגלים, מי בא אחרי עמוד 3 באותו מעגל?','עמוד 6','עמוד 4',0,'עמוד 4 חוזר למעגל 1 ועמוד 5 למעגל 2. רק בעמוד 6 מגיעים שוב למעגל 3.'],
  current:['איזה נתון דרוש לחישוב זרם העבודה של הגוף?','שטף האור בלומן','ההספק בוואט',1,'הספק פעיל, מתח ומקדם הספק מאפשרים לחשב את הזרם החשמלי של הפנס.'],
  segments:['עברנו את ההסתעפות לעמוד 3. כמה פנסים מוזנים דרך הקטע הבא במעגל שלו?','ארבעה','חמישה',0,'הפנס הראשון כבר קיבל את הזרם שלו. בקטע הבא עוברים הזרמים לעמודים 6, 9, 12 ו־15.'],
  voltage:['מהו מתח הייחוס לשלושת האחוזים?','400 וולט','230 וולט',1,'בשאלה נתונים מעגלים חד־מופעיים. כל גוף מחובר בין מופע לאפס.'],
  losses:['בקטע אחד עובר פי חמישה זרם מהאחרון. כשהתנגדות הקטעים זהה, פי כמה גדול הספק ההפסדים שלו?','פי 25','פי 5',0,'הספק ההפסדים תלוי בריבוע הזרם. לכן כופלים חמש בחמש.'],
  choose:['לפי איזו דרישה בוחרים חתך משותף?','לפי הממוצע','לפי הגדולה יותר',1,'שתי הדרישות הן גבולות תחתונים. חתך שנמצא ביניהן יעבור רק אחת מהבדיקות.']
};

const t=String.raw;
const paper='מה״ט · שאלון 90624 · קיץ 2026 מועד א׳';
const page=paper+' · עמ׳ 7',plan=page+' · איור א׳',graph=paper+' · עמ׳ 8 · איור ב׳';
const book=n=>'נוסחאון מה״ט · פברואר 2026 · עמ׳ '+n;
const light=book('19 · תאורת חוץ, רמת הארה בנקודה מסוימת');
const angles=book('19 · מבט מהצד')+' · הגדרת טנגנס';
const wiring=page+' · סעיף ג׳ · החלוקה המחזורית היא הנחת הפתרון';
const volts=book('7 · חישוב שטח חתך אחיד, חד־מופעי, לפי זרמי הקטעים');
const heat=book('9 · שטח חתך אחיד, חד־מופעי, לפי זרמי הקטעים');
const intensity=t`I_\gamma=i_\gamma\cdot\frac{\Phi}{1000}`;
const step=(view,label,note,math=[],source=page)=>({view,label,note,math,source});
const nums=s=>s.match(/\d+(?:\.\d+)?/g).map(Number);
const result=s=>parseFloat(s.split('=').at(-1));

// Read the same three worked parts used by the exam, topic and solution views.
// Keep original rounded substitutions for display and full precision for comparisons.
function readRoad(parts){
  const block=letter=>(prefix,len=1)=>{
    const lines=parts[letter].lines;
    const i=lines.findIndex(s=>s.startsWith(prefix));
    if(i===-1||i+len>lines.length)throw Error('Missing road lighting formula '+prefix);
    return lines.slice(i,i+len).map(line=>line.replaceAll('&amp;','&').replaceAll('&lt;','<'));
  };
  const a=block('א'),b=block('ב'),c=block('ג');
  const eq={
    flux:a(t`\Phi/`),axis:a('I_0='),point:a('E_P=',3),isolate:a('75h^2=',2),height:a('h='),
    r1:b('r_1='),r2:b('r_2='),tan:b(t`\tan`),g1:b(t`\gamma_1=`),g2:b(t`\gamma_2=`),
    light1:b('I_1='),light2:b('I_2='),lux1:b('E_1=',2),lux2:b('E_2=',2),sum:b('E_A='),
    illumination:b('E_P='),current:c('I_{ph}=',3),active:c('I_a=',3),react:c(t`\Delta U_{a\%}=`,2),
    sumU:c('5+4+',4),sumP:c('5^2+4^2',4),load:c(t`P_\Sigma=`,3),
    areaU:[...c(t`A=\frac{200\cdot\rho}{\Delta U`),...c('A_U',2)],
    areaP:[...c(t`A=\frac{200\cdot\rho}{\Delta P`),...c('A_P',2)],
    limitU:c(t`\Delta U_{\%}=`,3),limitP:c(t`\Delta P_{\%}=`,3),
    checkU:c(t`\Delta U=`,6),checkP:c(t`\Delta P=`,5),
    other:c(t`\sum_{1}^{5} I_{ai}\cdot l_i=`,2)
  };
  const [flows,sections]=[...parts.ג.node.querySelectorAll('table')].filter(table=>
    !table.closest('.formula-proof,.concept-card,.number-source,.formula-source')
  ).map(table=>[...table.querySelectorAll('tbody tr')].map(tr=>[...tr.cells].map(cell=>parseFloat(cell.textContent.trim()))));
  const segments=flows.map(([pole,n,square])=>({pole,n,square}));
  const loads=segments.length,poles=segments.at(-1).pole,circuits=sections.length;
  const trial=sections[0].at(-1),area=sections.at(-1).at(-1);
  const [,offset,,width]=nums(eq.r1[0]),[,spacing]=nums(eq.r2[0]);
  const E=parseFloat(eq.point[1]),[,flux]=nums(eq.flux[0]);
  const [,j0,klm,I0]=nums(eq.axis[0]),[,j1,,I1]=nums(eq.light1[0]),[,j2,,I2]=nums(eq.light2[0]);
  const [watts,voltage,pf]=nums(eq.current[1]),current=watts/(voltage*pf);
  const [dropPct,pctU]=nums(eq.checkU.at(-1)),[lossPct,pctP]=nums(eq.checkP.at(-1));
  const drop=nums(eq.checkU[3]).at(-1),loss=nums(eq.checkP[2]).at(-1);
  const length=spacing*circuits,k=nums(eq.areaU[1])[2];
  const sumU=result(eq.sumU[0]),sumP=result(eq.sumP[0]),load=loads*watts;
  const momentU=current*pf*length*sumU,momentP=current**2*length*sumP;
  const trialU=200/(k*trial*voltage)*momentU;
  const trialP=200/(k*trial*load)*momentP;
  const data={E,flux,klm,j0,I0,h:result(eq.height[0]),spacing,width,offset,
    r1:result(eq.r1[0]),r2:result(eq.r2[0]),g1:result(eq.g1[0]),g2:result(eq.g2[0]),
    j1,j2,I1,I2,E1:nums(eq.lux1[1])[0],E2:nums(eq.lux2[1])[0],EA:result(eq.sum[0]),
    poles,circuits,step:length,loads,volts:voltage,watts,pf,current,k,load,
    limitU:result(eq.limitU.at(-1)),limitP:result(eq.limitP.at(-1)),pctU,pctP,sumU,sumP,momentU,momentP,
    areaU:nums(eq.areaU.at(-1)).at(-2),areaP:nums(eq.areaP.at(-1)).at(-2),area,drop,loss,dropPct,lossPct,trial,trialU,trialP,segments};
  if(!Object.entries(data).every(([key,value])=>key==='segments'||Number.isFinite(value))
    ||!flows.flat().every(Number.isFinite)||segments.length*circuits!==poles)throw Error('Invalid road lighting data');
  return {eq,data,sections};
}

function heightSteps(key,q,d){
  switch(key){
    case 'start':return [
      step('scanUnder','מסמנים איפה נדרשים 75 לוקס','מתחילים מסעיף א׳. מחפשים את גובה הפנס שייתן את ההארה המבוקשת על הכביש ממש מתחתיו. בשלב הזה מתעלמים מהפנס השכן.',[
        t`E_P=${d.E}\,\mathrm{lx},\qquad h=\ ?`
      ],page+' · סעיף א׳'),
      step('under','מורידים אנך מהפנס','הקרן יורדת ישר אל בסיס העמוד. לכן הזווית בינה לבין האנך היא אפס. הנקודה B מסומנת מעבר לכביש ותשמש אותנו בסעיף ב׳.',[
        t`\alpha=0^\circ`
      ],light),
      step('scanCurve','מוצאים את הוראת הקריאה','באיור ב׳ יש שטח צהוב שקו אדום מקיף אותו. נעקוב אחרי הקרן עד שהיא פוגשת את הקו האדום.'),
      step('polarScale','מוצאים את מרכז הגרף','כל קווי הזוויות נפגשים בראשית. מצאו את הכיוון שיורד ממנה ישר למטה. המעלות מסמנות כיוונים והקשתות מסמנות עוצמה לכל אלף לומן. הסימון 8 m בצד שייך לרוחב הכביש.',[],graph),
      step('bank00','קוראים את המרווח בין שתי קשתות','בכיוון אפס מעלות הקריאה מתחילה באפס במרכז. מגיעים ל־150 בקשת הראשונה ול־300 בשנייה. גם בכיוונים האחרים שומרים על אותו מרווח.',[
        t`300-150=150\,\mathrm{cd/klm}`
      ],graph)
    ];
    case 'read':return [
      step('polar0','מסמנים את החיתוך על העקום המקורי','עקבו אחרי הקו הכחול מהמרכז כלפי מטה. העיגול הקטן מסמן את הפגישה עם הקו האדום, מעט לפני הקשת של 300.',[],graph),
      step('bank01','איך הגענו דווקא ל־275?','בהגדלה חילקנו את המרווח בין הקשתות לשישה חלקים כדי לאמוד את הקריאה. החיתוך רחוק בערך חלק אחד מהקשת של 300. נסמן את הקריאה היחסית באות i קטנה.',[
        t`\frac{300-150}{6}=25`,t`i_0\approx300-25=${d.j0}\,\mathrm{cd/klm}`
      ],graph+' · אומדן מהשרטוט'),
      step('curve0','בודקים את הכיוון בתרשים המוגדל','בחרו ״מתחת לגוף״. אם עוברים לעמודים 1 ו־2 רואים שהקרן מסתובבת ושהקריאה משתנה. כרגע צריך רק את הכיוון האנכי.',[],graph+' · המחשת הפתרון המשותף'),
      step('scanFlux','מאתרים את שטף האור של פנס אחד','האות Φ מסמנת את שטף האור בלומן. נשתמש בו כדי להתאים את הקריאה מהגרף לפנס שבשאלה. את הנתון בוואט נשמור לסעיף ג׳.',[
        t`\Phi=${d.flux}\,\mathrm{lm}`
      ]),
      step('scaleFlux','ממירים לומן לקילו־לומן','כל קילו־לומן הוא אלף לומן. מחלקים באלף כדי לדעת כמה יחידות של אלף לומן מפיק הפנס.',[
        t`1\,\mathrm{klm}=1000\,\mathrm{lm}`,...q.flux,t`\Phi=${d.klm}\,\mathrm{klm}`
      ],graph+' · יחידת הסולם והשטף בעמ׳ 7'),
      step('bank02','עוברים לעוצמת האור בקנדלה','כופלים את הקריאה לכל אלף לומן במספר אלפי הלומן. קילו־לומן מצטמצם מול קילו־לומן. נשארת עוצמת האור בכיוון שבחרנו, המסומנת באות I גדולה.',[
        intensity,...q.axis
      ],graph+' · התאמה לשטף הפנס')
    ];
    case 'height':return [
      step('heightEq','פותחים בעמ׳ 19 תחת ״תאורת חוץ״','בנוסחאון הזווית מסומנת α ובגרף היא מסומנת γ. זו אותה זווית מהאנך. מציבים את עוצמת האור בקנדלה. כאן הקוסינוס שווה לאחת.',[
        ...q.point.slice(0,2),t`\cos 0^\circ=1`,q.point[2]
      ],light),
      step('heightSq','מבודדים קודם את ריבוע הגובה','כופלים את שני האגפים בריבוע הגובה כדי להוציא אותו מהמכנה. עכשיו מחלקים את שני האגפים ב־75. התוצאה עדיין במטרים רבועים.',[
        q.point[2],...q.isolate,t`h^2\approx${(d.I0/d.E).toFixed(4)}\,\mathrm{m^2}`
      ],light+' · בידוד הנעלם'),
      step('height','מוציאים שורש ושומרים את הגובה','בחרו את השורש החיובי כי מחפשים גובה. במחשבון שמרו את התוצאה המלאה לסעיף ב׳. סטייה קטנה בקריאת הגרף אפשרית. למשל, קריאה של 270 הייתה נותנת כ־9.88 מטר.',[
        ...q.height,t`h\approx${Math.sqrt(d.I0/d.E).toFixed(6)}\,\mathrm{m}`
      ],light+' · הצבה לפי הקריאה המקורבת')
    ];
  }
}

function geometrySteps(key,q,d){
  if(key==='ground')return [
    step('scanPoint','עוברים לקצה השני של הכביש','עכשיו שני הפנסים מאירים את אותה נקודה. כדי לדעת באיזה כיוון לקרוא את הגרף לכל אחד מהם, צריך למקם את A ביחס לכל עמוד.',[],page+' · סעיף ב׳'),
    step('plan','ממקמים את B ואת A','הנקודה B נמצאת מול עמוד 1. משם זזים עשרה מטרים לאורך שפת הכביש לכיוון עמוד 2. עובדים לפי המידות הכתובות כי האיור אינו בקנה מידה.',[],plan),
    step('lengths','מוצאים את המרחק שנותר לאורך הכביש','המרחק בין העמודים הוא 30 מטר. מורידים את עשרת המטרים שכבר עברנו מ־B ל־A. לשני המרחקים לאורך הכביש מצטרף אותו רוחב של שמונה מטרים.',[
      t`${d.spacing}-${d.offset}=${d.spacing-d.offset}\,\mathrm m`
    ],plan),
    step('map1','מהבסיס של עמוד 1 עד A','מסתכלים מלמעלה. יש תנועה של 10 מטרים לאורך הכביש ושל 8 מטרים לרוחבו. במחשבון אפשר לקבל את אורך האלכסון ישירות כגודל של מספר מרוכב. השורש בפתרון נותן אותו אורך.',[
      t`r_1=|${d.offset}+j${d.width}|`,...q.r1
    ],plan+' · מרחק אופקי לעמוד 1'),
    step('map2','מהבסיס של עמוד 2 עד A','כאן זזים שמאלה לאורך הכביש. הסימן משתנה לפי כיוון הציר, אבל למרחק דרוש רק הגודל. בשני המקרים רוחב הכביש נשאר שמונה מטרים.',[
      t`r_2=|-${d.spacing-d.offset}+j${d.width}|`,...q.r2
    ],plan+' · מרחק אופקי לעמוד 2'),
    step('bank10','שומרים שני אלכסונים על הכביש','שני הקווים הכחולים מונחים על האספלט. בכל מבט מהצד נסובב את כיוון ההסתכלות לאורך אחד הקווים, ורק אז נוסיף את גובה הפנס.',[
      t`r_1\approx${d.r1}\,\mathrm m,\quad r_2\approx${d.r2}\,\mathrm m`
    ],plan)
  ];
  return [
    step('side1','בונים משולש אנכי לעמוד הראשון','האלכסון שמצאנו במבט על הוא עכשיו הבסיס האופקי. בנוסחאון הוא מסומן באות l ובפתרון באות r. הזווית בראש העמוד, לכן הבסיס מולה והגובה צמוד אליה.',[
      t`\tan\alpha=\frac{l}{h}`,...q.tan
    ],angles),
    step('bank11','מוצאים את הזווית במעלות','ודאו שהמחשבון במצב DEG. כדי לחזור מיחס בין אורכים לזווית השתמשו בטנגנס הפוך. ברוב המחשבונים לוחצים <bdi>SHIFT → tan</bdi> ואז מציבים את היחס.',[
      t`\gamma_1=\tan^{-1}\!\left(\frac{r_1}{h}\right)`,...q.g1
    ],angles),
    step('side2','מחליפים רק את הבסיס','במבט מהצד של עמוד 2 הבסיס ארוך יותר. הגובה נשאר זהה. עוד לפני ההצבה אפשר לצפות שהקרן תתרחק יותר מהאנך.',[
      t`r_2>r_1\quad\Rightarrow\quad\gamma_2>\gamma_1`
    ],angles),
    step('bank12','מוצאים את הזווית לעמוד השני','מחלקים את המרחק השני באותו גובה ששמרנו. גם הזווית השנייה נמדדת מלמעלה, בין העמוד לקרן. שמרו את הזוויות במחשבון להמשך.',[
      t`\gamma_2=\tan^{-1}\!\left(\frac{r_2}{h}\right)`,...q.g2
    ],angles)
  ];
}

// Use the measured alternative from the bank only after both main contributions.
function readingNote(d){
  const alt=concepts[3].states[2];
  const j=Number(alt.art.match(/(\d+)\s*cd\/klm/)[1]);
  const h=Math.sqrt(d.I0/d.E);
  const second=j*d.klm*Math.cos(Math.atan2(Math.hypot(d.spacing-d.offset,d.width),h))**3/h**2;
  const first=d.I1*Math.cos(Math.atan2(Math.hypot(d.offset,d.width),h))**3/h**2;
  return `<details class="nt-supplement road-reading"><summary>קראתם ${j} במקום ${d.j2} בגרף?</summary>
    <div class="road-alt">${alt.art}</div><p>${alt.note}</p>
    <p>עם הקריאה הזו מתקבלים מהפנס השני כ־${second.toFixed(2)} לוקס וביחד כ־${(first+second).toFixed(2)} לוקס. אם עיגלתם ללוקס שלם, שני האומדנים נותנים אותה תשובה.</p></details>`;
}
function raySteps(key,q,d){
  const near=key==='near',i=near?1:2;
  const [dir,cut]=near?['בין 45° ל־60°','450 ל־600']:['בין 60° ל־75°','300 ל־450'];
  const reading=d['j'+i],angle=d['g'+i].toFixed(2);
  const steps=[
    step('polar'+i,'מסמנים את הקרן באיור ב׳',`יוצאים מהמרכז בזווית ${angle}° מהאנך, ${dir}. עוצרים בגבול האדום. כדי לקרוא עוצמה עוקבים אחרי קשת באותו רדיוס עד לסולם המספרים.`,[],graph),
    step('curve'+i,'אומדים את העוצמה לפי הקשתות',`במצב ״מעמוד ${i}״ החיתוך קרוב לאמצע בין ${cut}. ${near?'השוו לכיוון האנכי. אותו פנס מפיק עוצמה שונה בכיוון הזה.':'ליד הזווית הזו העקום משתנה מהר. נשתמש בקריאה המקורבת של הפתרון ונבדוק בסוף את השפעתה.'}`,[
      t`i_{${i}}\approx${reading}\,\mathrm{cd/klm}`
    ],graph+' · קריאה מקורבת'),
    step('light'+i,'ממירים לקנדלה עבור עמוד '+i,'לשני הפנסים אותו שטף אור. משתמשים שוב ב־27.1 קילו־לומן, הפעם עם הקריאה שמתאימה לכיוון הנקודה A.',[
      intensity,...q['light'+i]
    ],graph+' · השטף נתון בעמ׳ 7'),
    step('lux'+i,'כמה לוקס תורם עמוד '+i+' בנקודה A?',near?
      'מציבים את העוצמה והזווית של עמוד 1. מחשבים קוסינוס ורק אז מעלים את התוצאה בשלישית. במכנה מופיע ריבוע הגובה האנכי.':
      'מציבים את ערכי עמוד 2. ההצבה מוצגת בקירוב. שימוש בערכים השמורים נותן 7.58 לוקס. הקלדה מחדש של 65.17° ושל 9.968 מטר תיתן 7.57 לוקס.',[
      ...q.illumination,...q['lux'+i]
    ],light)
  ];
  if(!near)steps.push({...step('bank13','מחברים את ההארות בנקודה A','הפנס הרחוק תורם פחות כי עוצמת האור לכיוון A קטנה יותר והקרן נטויה יותר. שתי התוצאות כבר בלוקס על אותו משטח, לכן אפשר לחבר אותן.',[
    t`E_A=E_1+E_2`,...q.sum
  ],light+' · סכום התרומות'),more:readingNote(d)});
  return steps;
}

function feedSteps(key,q,d){
  switch(key){
    case 'circuits':return [
      step('scanPoles','עוברים מתאורה להזנת הכבלים','בסעיף ג׳ יש 15 עמודי תאורה ושלושה מעגלים חד־מופעיים. השאלה מציינת את מקום המרכזייה, אבל אינה קובעת באיזה סדר העמודים מחוברים.',[],page+' · סעיף ג׳'),
      step('cycle','כותבים במפורש את הנחת החלוקה','נניח שמעגלים 1, 2 ו־3 מזינים עמודים לפי הסדר וחוזרים על אותו סדר עד סוף הכביש. לכל מעגל אפס נפרד. נחשב חתך אחיד לכל המעגלים.',[
        t`\frac{${d.poles}}{${d.circuits}}=${d.loads}`
      ],wiring),
      step('route1','מעגל 1 מתחיל בעמוד הראשון','המרכזייה ממוקמת 30 מטר לפני עמוד 1. אחריו מגיעים לעמוד 4 באותו מעגל. לכן בין שני פנסים של המעגל יש שלושה מרווחים.',[
        t`d_1=${d.spacing}\,\mathrm m`,t`3\cdot${d.spacing}=${d.step}\,\mathrm m`
      ],wiring),
      step('route2','מעגל 2 מתחיל בעמוד השני','מהמרכזייה עוברים שני מרווחים עד הפנס הראשון במעגל 2. ארבעת הקטעים הבאים עדיין באורך 90 מטר כל אחד. המספרים באיור הם מרחקים מצטברים מהמרכזייה.',[
        t`d_2=2\cdot${d.spacing}=${2*d.spacing}\,\mathrm m`
      ],wiring),
      step('route3','מעגל 3 מתחיל בעמוד השלישי','הפנס הראשון של מעגל 3 נמצא שלושה מרווחים אחרי המרכזייה. כאן גם הקטע הראשון שווה באורכו לכל קטע אחר. מ־90 עד 180 עוברים עוד 90 מטר.',[
        t`d_3=3\cdot${d.spacing}=${d.step}\,\mathrm m`,
        t`l_1=l_2=l_3=l_4=l_5=${d.step}\,\mathrm m`
      ],wiring),
      step('longest','למה דווקא מעגל 3 קובע?','בכל מעגל הקטע הראשון נושא זרם של חמישה פנסים. במעגל 3 הקטע הזה ארוך יותר וכל ההמשך זהה. לכן לאותו חתך נקבל בו את מפל המתח וההפסד הגדולים ביותר.',[
        t`d_1<d_2<d_3`
      ],wiring)
    ];
    case 'current':return [
      step('scanLoad','מחליפים את משמעות הסימון I','בתאורה האות I סימנה עוצמת אור בקנדלה. מעכשיו היא מסמנת זרם באמפר. לצורך החישוב לוקחים את ההספק הפעיל ואת מקדם ההספק של פנס יחיד.',[
        t`P=${d.watts}\,\mathrm W,\qquad \cos\varphi=${d.pf}`
      ]),
      step('lampPower','מזהים מעגל חד־מופעי','מתח ההזנה אינו מצוין. נניח 230 וולט בין המופע לאפס. בשורת הזרם בפאזה נבחר בביטוי עם ההספק הפעיל ומקדם ההספק של הפנס.',[
        t`U=${d.volts}\,\mathrm V`,q.current[0]
      ],book('3 · זרם בפאזה אחת')),
      step('lampCurrent','מוצאים זרם עבודה של גוף אחד','מכניסים למחשבון את כל המכפלה שבמכנה בתוך סוגריים. שומרים את הזרם המלא. כשנסמן 5I נתכוון לחמישה זרמים כאלה.',q.current,book('3 · זרם בפאזה אחת')),
      step('scanCu','מעתיקים את נתון הנחושת מהשאלה','כאן ההתנגדות הסגולית ניתנה במפורש ולכן מציבים 1/58. בשורה האחרונה גם מתירים להזניח את ההיגב ההשראי. נשאר לחשב את המפל הפעיל.',[
        t`\rho=\frac{1}{${d.k}}\,\frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}`,t`X_0\approx 0`
      ],page+' · סוף סעיף ג׳'),
      step('returnPath','למה מופיע הגורם 200?','במעגל חד־מופעי עם אפס נפרד הזרם עובר במופע וחוזר באפס. בנוסחאות לחישוב החתך כבר כלולים שני המוליכים והמעבר לאחוזים. מציבים את אורך הקטע פעם אחת.',[
        q.areaU[0],q.areaP[0],t`200=2\cdot100`
      ],book('7 ו־9 · שטח חתך אחיד במעגל חד־מופעי'))
    ];
    case 'segments':return [
      step('bank20','מסמנים רק את עמודי מעגל 3','המספר שמתחת לכל נקודה הוא מספר העמוד בכביש. מעל הקטע מופיע הזרם שהוא נושא. נבנה את שתי שורות הטבלה יחד, קטע אחרי קטע.',[],wiring),
      ...d.segments.map(({pole,n,square},i)=>{
        const from=i?'מעמוד '+d.segments[i-1].pole:'מהמרכזייה';
        const notes=[
          'כל חמשת הפנסים מקבלים מתח דרך הקטע הראשון. רושמים את הזרם שלו ומעלים את כל המכפלה בריבוע בשביל הפסדי החום.',
          'בעמוד 3 הסתעף זרם של פנס אחד. דרך הקטע הזה נשארים ארבעה זרמים זהים, אחד לכל פנס בהמשך.',
          'הזרם לעמוד 6 כבר הסתעף. נשארו עמודים 9, 12 ו־15. ספרו אותם בציור ובדקו את עמודת הריבוע.',
          'נשארו רק עמודים 12 ו־15. הזרם כפול מזרם פנס אחד, ולכן ריבוע הזרם גדול פי ארבעה.',
          'זה הקטע האחרון. הוא מזין רק את עמוד 15. עכשיו רואים את כל חמשת הזרמים ולכל אחד ריבוע משלו.'
        ];
        return step('path'+(i+1),from+' עד עמוד '+pole,notes[i],[
          t`I_{${i+1}}=${n}I\approx${(n*d.current).toFixed(4)}\,\mathrm A`,
          t`I_{${i+1}}^2=(${n}I)^2=${square}I^2`
        ],wiring+' · טבלת הזרמים בסעיף ג׳');
      })
    ];
  }
}

function sizingSteps(key,q,d){
  if(key==='voltage')return [
    step('scanDrop','איזה מפל מתח פעיל מותר?','בסעיף ג׳ מותר להזניח את ההיגב ההשראי. לכן מפל המתח הריאקטיבי אפס וכל שלושת האחוזים זמינים למפל הפעיל. בנוסחת החתך נציב את המספר 3.',[
      t`\Delta U_{\%}\le ${d.pctU}\%`,...q.react
    ],book('6 · סעיף 2.1, מפל מתח אקטיבי')+' · נתוני סעיף ג׳ בשאלון'),
    step('limitU','כמה וולטים הם שלושה אחוזים?','מחשבים גם את הגבול בוולטים כדי שנוכל לבדוק את התוצאה. בנוסחה הישירה לשטח החתך נשתמש בגבול באחוזים.',q.limitU,book('6 · סעיף 2.1, מפל מתח באחוזים')),
    step('bank21','מוצאים את הרכיב הפעיל של זרם הפנס','כל פנס צורך אותו זרם באותו מקדם הספק. מכפילים את זרם הפנס בקוסינוס הזווית. בקטע הראשון עובר פי חמישה מהרכיב הפעיל הזה, בשני פי ארבעה וכן הלאה.',[
      ...q.active,q.sumU[0]
    ],book('6 · חלק אקטיבי של הזרם')),
    step('momentU','כופלים את הרכיב הפעיל באורך כל קטע','הסימן Σ מורה לחבר את חמש המכפלות. כאן כל אורך הוא 90 מטר, ורק מספר הפנסים שמקבלים זרם דרך הקטע משתנה.',[
      q.areaU[0],...q.sumU.slice(1)
    ],volts),
    step('sectionU','מציבים בנוסחת החתך לפי מפל מתח','בשורה של רשת חד־מופעית נבחר בנוסחה עם זרמים. מציבים את ההתנגדות הסגולית הנתונה בשאלה, את המגבלה באחוזים, את המתח ואת הסכום שחישבנו. התוצאה היא שטח חתך של מוליך אחד.',q.areaU,volts)
  ];
  return [
    step('scanLoss','מהו הספק העומס של מעגל אחד?','מפרשים את המגבלה ביחס להספק הפעיל של חמשת הפנסים במעגל הנבדק. בקטע הראשון עובר הרכיב הפעיל של זרם כל החמישה. אפשר לבדוק את התוצאה גם בחיבור הספקי הפנסים.',q.load,book('9 · הספק כללי ברשת חד־מופעית')),
    step('limitP','כמה ואט מותר לאבד בחימום?','כופלים את הספק העומס בשני אחוזים. נשתמש בגבול בוואט לבדיקה. בנוסחת החתך נציב את המספר 2 עבור מגבלת ההפסדים באחוזים.',q.limitP,book('9 · הפסדי הספק באחוזים')),
    step('bank22','מחברים את הריבועים של מקדמי הזרמים','כל קטע מתחמם לפי ריבוע הזרם המלא בתוכו. מעלים כל מקדם בריבוע בנפרד ורק אז מחברים. אם נעלה את הסכום 15 בריבוע נקבל גם מכפלות בין זרמים בקטעים שונים.',[
      q.areaP[0],q.sumP[0]
    ],heat),
    step('momentP','מכפילים את ריבוע הזרם באורך הקטע','הריבוע חל על הזרם בלבד. אורך כל קטע הוא 90 מטר. לכן אפשר להוציא את אורך הקטע ואת ריבוע זרם הפנס מחוץ לסכום.',q.sumP.slice(1),heat),
    step('sectionP','מציבים בנוסחת החתך לפי הפסדים','במכנה מציבים 2 ואת ההספק הפעיל של חמשת הפנסים. בסכום משתמשים בריבוע הזרם המלא. מקדם ההספק כבר נכלל בחישוב זרם הפנס.',q.areaP,heat)
  ];
}

// The optional table is another interpretation of part C, kept out of the main path.
function differentSections(q,sections,tex){
  const formula=eq=>`<div class="nt-equation" dir="ltr">${tex(eq,true)}</div>`;
  return `<details class="worked-check nt-supplement"><summary>מה משתנה אם לכל מעגל מותר חתך משלו?</summary>
    <p>באותה חלוקה מחזורית רק אורך הקטע הראשון d משתנה. מציבים 30, 60 או 90 מטר. בקטע הראשון יש חמישה זרמי פנס. בארבעת הקטעים האחרים סכום המקדמים הוא 10 וסכום הריבועים הוא 30.</p>
    ${q.other.map(formula).join('')}
    <table class="en-grid"><thead><tr><th scope="col">מעגל</th><th scope="col">לפי מתח</th><th scope="col">לפי הפסדים</th><th scope="col">תקני</th></tr></thead>
    <tbody>${sections.map(([n,u,p,choice])=>`<tr><th scope="row">${n}</th><td>${u}</td><td>${p}</td><td class="en-hit">${choice}</td></tr>`).join('')}</tbody></table>
    <p>כל החתכים בממ״ר. הטבלה מתייחסת לשתי המגבלות שבשאלה. שינוי בסדר החיבורים מחייב לספור מחדש את הזרמים והמרחקים.</p></details>`;
}
function choiceSteps(q,d,sections,tex){
  return [
    step('compare','מציבים את הדרישות זו לצד זו','שתי הדרישות הן באותן יחידות. כאן הפסדי ההספק מחייבים חתך גדול יותר. שומרים את הערך לפני עיגול כשבוחרים מהטבלה.',[
      t`A\ge\max(A_U,A_P)`,t`\max(${d.areaU},${d.areaP})=${d.areaP}\,\mathrm{mm^2}`
    ],book('7 ו־9 · השוואת מגבלות החתך')),
    step('trial6','מדוע 6 ממ״ר אינם מספיקים?','בודקים בשורות זרמי הקטעים באחוזים. בשתי הנוסחאות נציב 6 עבור שטח החתך ואת הסכום המתאים של כל קטעי הקו. שתי התוצאות חורגות מהגבולות.',[
      t`\Delta U_{\%}=\Delta U_{a\%}+\Delta U_{r\%}`,
      t`\Delta U_{a\%}=\frac{200\cdot\rho}{A\cdot U_n}\cdot\sum_{1}^{n} I_{ai}\cdot l_i`,
      t`\Delta U_{\%}\approx\frac{200\cdot(1/${d.k})}{${d.trial}\cdot${d.volts}}\cdot${d.momentU.toFixed(6)}+0`,
      t`\approx${d.trialU.toFixed(2)}\%>${d.pctU}\%`,
      t`\Delta P_{\%}=\frac{200\cdot\rho}{A\cdot P_\Sigma}\cdot\sum_{1}^{n} I_i^2\cdot l_i`,
      t`\Delta P_{\%}\approx\frac{200\cdot(1/${d.k})}{${d.trial}\cdot${d.load}}\cdot${d.momentP.toFixed(6)}`,
      t`\approx${d.trialP.toFixed(2)}\%>${d.pctP}\%`
    ],book('7 ו־9 · מפל מתח והפסדי הספק באחוזים, חד־מופעי, זרמי קטעים')),
    step('choose10','עולים לחתך התקני הבא','בעמודת שטח החתך בטבלה רואים שהשורה הבאה אחרי 6 היא 10 ממ״ר. משתמשים כאן ברשימת החתכים בלבד. השאלה אינה מפרטת שיטת התקנה לבדיקת העמסה.',[
      t`${d.trial}<${d.areaP}<${d.area}`,t`A=${d.area}\,\mathrm{mm^2}`
    ],'תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך) · עמ׳ 394 · טבלה 90.6, עמודת שטח חתך בלבד'),
    step('checkU','בדיקת המתח בחתך הנבחר','מציבים 10 ממ״ר בנוסחת המפל. לקבלת אחוזים מחלקים את המפל בוולטים במתח ההזנה וכופלים במאה.',[
      ...q.checkU.slice(0,4),q.limitU[0],...q.checkU.slice(4)
    ],book('7 · מפל מתח בוולטים, חד־מופעי, זרמי קטעים ועמ׳ 6 · מעבר לאחוזים')),
    step('checkP','בדיקת ההספק באותו חתך','מחשבים את הפסדי המופע והאפס באותו מעגל. למעבר לאחוזים המכנה הוא ההספק הפעיל הכולל של חמשת הפנסים.',[
      ...q.checkP.slice(0,3),q.limitP[0],...q.checkP.slice(3)
    ],book('9 · הפסדי הספק של קו, חד־מופעי, זרמי קטעים')),
    {...step('summary','מסכמים את הבחירה ואת ההנחות','שתי הבדיקות עברו במעגל המחמיר. התשובה מניחה חלוקה מחזורית, 230 וולט ואפס נפרד לכל מעגל. בחרנו חתך אחיד לפי שני תנאי התרגיל. תכנון לביצוע דורש גם בדיקת העמסה והתאמת ההגנה.',[
      t`${d.dropPct}\%<${d.pctU}\%,\qquad ${d.lossPct}\%<${d.pctP}\%`
    ],wiring),more:differentSections(q,sections,tex)}
  ];
}

export function lessonRows(chapter,parts,tex=eq=>eq){
  const {eq,data,sections}=readRoad(parts);
  const {key,letter,summary}=chapter;
  let rows;
  if(letter==='א')rows=heightSteps(key,eq,data);
  else if(letter==='ב')rows=['ground','angles'].includes(key)?geometrySteps(key,eq,data):raySteps(key,eq,data);
  else if(key==='choose')rows=choiceSteps(eq,data,sections,tex);
  else if(['voltage','losses'].includes(key))rows=sizingSteps(key,eq,data);
  else rows=feedSteps(key,eq,data);
  // The player retrieves the final answer from the shared question at section boundaries.
  if(summary)rows.at(-1).result=summary;
  return {rows:rows.map(r=>({...r,data})),reference:''};
}

// [section, figure, layer] in the bank's existing interactive solution.
export const figures={
  curve0:['א',0,0],curve1:['א',0,1],curve2:['א',0,2],
  map1:['ב',0,0],map2:['ב',0,1],side1:['ב',1,0],side2:['ב',1,1],
  route1:['ג',0,0],route2:['ג',0,1],route3:['ג',0,2]
};
export function visualMarkup(row,images,chapter){
  const bank=/^bank(\d)(\d)$/.exec(row.view);
  if(bank)return concepts[bank[1]].states[bank[2]].art;
  return chapter.letter==='ג'&&!row.view.startsWith('scan')?circuitMarkup(row):opticsMarkup(row,images);
}
function renderVisual(scene,row,{root,parts,chapter,animate,setupDiagramViews}){
  const {view}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(figures[view]){
    const [letter,index,layer]=figures[view];
    const figure=parts[letter].node.querySelectorAll('figure[data-study-view]')[index].cloneNode(true);
    figure.classList.add('nt-shared-figure');
    figure.classList.remove('study-started');
    figure.dataset.studyView='v'+layer;
    setupDiagramViews(figure);
    scene.append(figure);
    return;
  }
  scene.innerHTML=visualMarkup(row,root.querySelectorAll('.bank-page img'),chapter);
  if(view.startsWith('scan'))return;
  const svg=scene.querySelector('svg');
  svg.classList.add('en-drawing');
  if(/^polar\d$/.test(view)){
    const ray=svg.querySelector('path[stroke="#205ca3"]');
    ray?.setAttribute('pathLength','1');
    ray?.classList.add('en-line');
  }
}
