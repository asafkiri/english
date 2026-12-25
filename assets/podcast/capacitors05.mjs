// The classroom recording used to cover two papers. Only the 2019 problem
// belongs here. Resolve each worked line from its card, also used in the lesson.
import {extra as feeder} from './compensation.mjs';
import {markPaper as highlight,crop} from './pf05/paper.mjs';
import {compensation,bank,resistor,peak,steps} from './pf05/formulas.mjs';

const paper = {id:'2019-summer-a-6',title:'קיץ 2019 מועד א׳',label:'שאלה 6'};
const printed = {printed:true,topic:'תקנות החשמל (מעגלים סופיים)',detail:'תקנה 47(ב) · עמ׳ 193'};
const raw = String.raw;
const origin = (tex,detail='') => ({tex,page:16,detail});
const r = origin(resistor), q = origin(bank), p = origin(compensation);
const sections = [[0,'נתונים'],[37.79,'א׳'],[63.07,'ב׳'],[294.7,'ג׳'],[375.8,'ד׳']];

export function exercise(base) {
  const old = new Map(base.cues.map(row => [row[0],row]));
  const rows = [];
  function add(t,kind,phase,title,note,source,book,ref) {
    rows.push({t,kind,phase,title,note,source,book,ref});
  }
  function scan(t,phase,title,note) {
    add(t,'scan',phase,title,note);
  }
  function use(t,id,book,source,title,note,ref) {
    const [,kind,phase,heading,description,formula] = old.get(id);
    add(t,kind,phase,title ?? heading,note ?? description,source ?? formula,book,ref);
  }
  scan(0,'intro','קיץ 2019 מועד א׳ · שאלה 6','בתצלום השאלה נזהה את נתוני המפעל, את חיבור הסוללה ואת נתוני הפריקה.');
  scan(5.9,'mainScan','איפה חיברו את הסוללה?','החיבור בלוח הראשי קובע באיזה קטע של הקו יקטן הזרם.');
  scan(10.45,'pfScan','מקדם ההספק לפני השיפור ואחריו','המצב הקיים הוא 0.78 והיעד הוא 0.92. בשני המצבים העומס הכולל השראי.');
  scan(15.12,'deltaScan','שלושה קבלים במשולש','החיבור הפנימי יקבע איזה מתח נציב עבור קבל אחד.');
  scan(18.1,'ohm','נגד פריקה בכל ענף','ההתנגדות הנתונה היא של נגד אחד, במקביל לקבל אחד.');
  scan(24.15,'time','זמן הפריקה הנתון','חמש הדקות הן נתון בשאלה. בהמשך נבדיל ביניהן לבין דרישת התקנות.');
  scan(28.08,'endScan','מ־566 וולט ל־50 וולט','המתח ההתחלתי מופיע במכנה של יחס המתחים, ומתח הסיום במונה.');
  scan(33.45,'delta','מתח ההזנה בזמן העבודה','400 וולט הוא המתח היעיל בין שני קווים.');
  scan(35.95,'frequency','תדר הרשת','בכל שנייה מתרחשים 50 מחזורים. בהמשך נתרגם את התדר לתדירות זוויתית.');
  scan(37.79,'a','סעיף א׳ · שלוש שיטות לקיזוז','מזהים את שיטת הקיזוז לפי מקום חיבור הקבלים ביחס לצרכנים.');
  add(39.7,'feeder','motor','קיזוז יחידני','מצמידים קבל לצרכן יחיד ומחברים אותו במקביל אליו. הקיזוז מקטין את הזרם כבר בקו ההזנה למנוע.');
  add(48.77,'feeder','group','קיזוז קבוצתי','סוללה בלוח משנה מפצה על כמה צרכנים. הירידה בזרם מורגשת בקו המזין את הלוח.');
  add(56.93,'feeder','main','תשובה לסעיף א׳ · קיזוז מרכזי','בשאלה הסוללה מחוברת בלוח הראשי. ״משולש״ מתאר כיצד מחוברים הקבלים בתוך הסוללה.');
  scan(63.07,'b','סעיף ב׳ · הספק סוללת הקבלים','חסרים גם הקיבול של קבל יחיד וגם ההספק הפעיל של המפעל.');
  use(66.3,317);
  use(73.55,300,p);
  use(79.2,317,null,null,'מתחילים בנתוני הפריקה','זמן הפריקה, ההתנגדות ושני המתחים מאפשרים לחשב את הקיבול החסר.');
  use(86.2,332);
  add(93.2,'decay','isolate','רגע הניתוק','בניתוק סמוך לשיא, המתח ההתחלתי על הקבל יכול להיות גדול מהמתח היעיל של הרשת.',null,origin(peak));
  use(98.25,332,null,null,'מטען נשאר על הקבל','המתח על הקבל המנותק מסוכן. אין להסיק ממצב המפסק שהקבל כבר פרוק.');
  use(104.5,345);
  use(111.4,365,null,null,null,'חמש הדקות הן נתון בשאלה. תקנה 47(ב), עמ׳ 193, דורשת ירידה ל־50 וולט לכל היותר בתוך דקה.',printed);
  use(116.7,371);
  use(124.15,377);
  use(131.9,385,r,raw`R\cdot C=-\frac{t}{\ln(U_C/U_0)}`);
  use(135.1,388,r);
  use(140.65,394,r);
  use(145.08,398,r,['time','ohm']);
  use(149.2,402,r,['ends','cap:0'],'יחס המתחים בלוגריתם','מציבים 50 חלקי 566. היחס קטן מאחת, ולכן הלוגריתם שלילי והקיבול חיובי.');
  use(156.82,409,r,['cap:0','cap']);
  use(162.2,414,r,['cap','micro:0']);
  use(166.8,419,r,['micro:0','micro']);
  use(171.9,425,r,['cap','micro']);
  use(181.3,433);
  use(189.7,440,q,'bank:2019:omega');
  use(196.4,451,q,'bank:2019:delta');
  use(205.55,464);
  scan(212.3,'endScan','מאיפה הגיעו 566 וולט?','השאלה נותנת את מתח ההתחלה של הפריקה. את הספק הסוללה נחשב במתח העבודה.');
  add(219.3,'decay','isolate','שיא הגל ורגע הניתוק','כשהמתח הרגעי בשיא, ערכו הוא המתח היעיל כפול שורש שתיים.',null,origin(peak));
  use(225.5,478,origin(peak));
  use(232.22,490,q,'bank:2019:delta',null,'הסוללה מספקת הספק היגבי בזמן העבודה. בחישוב משתמשים במתח היעיל על כל קבל.');
  scan(240.56,'delta','מחפשים את נתון הזינה','לצורך חישוב הפיצוי קוראים בשאלה את המתח בין קווי ההזנה.');
  use(245.9,490,q,'bank:2019:delta','חוזרים לגל בזמן העבודה','הנקודה נעה עם הגל. רמת המתח היעיל קבועה גם כשהמתח הרגעי משתנה.');
  use(253.2,510,q);
  use(263.15,521,q,['delta','omega']);
  use(270.42,510,q,['cap','delta'],'שני הנתונים להצבה','שומרים את הקיבול בפאראד. במשולש המתח היעיל על כל קבל הוא 400 וולט.');
  use(277.35,534,q,['bank:1','bank:2','bank']);
  use(283.35,540.5,q,['kvar:0','kvar']);
  scan(294.7,'c','סעיף ג׳ · ההספק הפעיל במפעל','הפיצוי שחישבנו הוא ההפרש בין ההספקים ההיגביים לפני השיפור ואחריו.');
  use(298.28,550,p);
  use(305.23,569,p,'bank:2019:difference','מזהים את הנעלם בנוסחה','בסעיף הקודם מצאנו את גודל הפיצוי. את הזוויות נחשב משני מקדמי ההספק.');
  use(312.7,569,p);
  use(324.63,582,p,['initial:0','initial']);
  use(327.55,586,p,['target:0','target']);
  use(335.43,601,p,['initial','target'],'לפני החיסור שומרים את הטנגנסים','במחשבון במצב מעלות מחשבים לכל מקדם קוסינוס הפוך ואחריו טנגנס. שומרים כל תוצאה בזיכרון.');
  use(345.4,601,p,['solveP','power:0']);
  use(355.35,614,p,['power:0','power']);
  use(365.4,625);
  scan(375.8,'d','סעיף ד׳ · האם להמשיך להוסיף קבלים?','בסעיף הזה מסבירים כיצד עודף הספק קיבולי עלול להשפיע על מנוע השראה.');
  use(379.4,634);
  use(390.5,649);
  scan(404.15,'excess','פיצוי יתר','כשהדרישה ההשראית יורדת, סוללה קבועה עלולה לספק יותר מהנדרש.');
  use(411.05,665);
  use(422.52,681,null,null,null,'הרחבה לימודית · באותה מכונה, בהזנחת מפלי מתח פנימיים, השטף בקירוב יחסי למתח חלקי התדר.');
  use(433.05,694);
  use(445.27,703);
  use(457.36,716);
  use(467.4,729,null,null,'תשובה לסעיף ד׳ · סכנת התחממות','מתח יתר בתדר קבוע עלול להביא לרוויה, להגדיל את זרם המגנוט ואת ההפסדים ולחמם את המנוע.');

  const section = t => sections.findLastIndex(([start]) => t >= start);
  return {
    sections,
    chapters:rows.map(row => [row.t,row.title]),
    cues:rows.map(({t,title,note,source,ref},i) => [t,'exercise05',i,title,note,source,
      ref ?? {paper,topic:'קיץ 2019 א׳ · שאלה 6',detail:section(t) ? 'סעיף '+sections[section(t)][1] : 'נתונים'}]),
    bookletStep:i => rows[i].book,
    lessonFormula(source,lesson) {
      if (!Array.isArray(source)) return base.lessonFormula(source,lesson);
      const lines = source.map(key => base.lessonFormula('bank:2019:'+key,lesson));
      return lines.every(Boolean) ? steps(...lines) : undefined;
    },
    onCue(panel,i) {
      const original = rows[i].kind === 'scan';
      panel.querySelector('.pod-drawing').setAttribute('viewBox',original ? '0 0 720 410' : '0 0 720 430');
    },
    markPaper(viewer,index,i) {
      const row = rows[i];
      highlight(viewer,Math.max(0,index-1),row.kind === 'scan' ? row.phase : 'abcd'[index-1]);
    },
    commonScene(_,i,seconds) {
      const {kind,phase} = rows[i];
      if (kind === 'scan') return crop(phase,seconds);
      if (kind === 'feeder') return feeder(kind,phase,seconds);
      return base.commonScene(kind,phase,seconds) ?? base.extra(kind,phase,seconds);
    }
  };
}
