import {renderVisual} from './buried-cable-visuals.mjs?v=1';

export const exercises=[{id:'2026-summer-a-6',number:6,name:'קיץ 2026 · מועד א׳ · שאלה 6'}];
const outline=[
  ['start','א','קריאת השאלה','איך קוראים את גודל החיבור?',
    'נבחר כמה כבלים דרושים ומה החתך של כל גיד. אחר כך נבדוק את מפל המתח.'],
  ['method','א','דרך ההתקנה','איך מוצאים את הטבלה הנכונה?',
    'קראנו את זרם הבסיס ואת שני מקדמי הקרקע. מקדם הקיבוץ תלוי במספר הכבלים שננסה.'],
  ['three','א','שלושה כבלים','האם שלושה כבלים בחתך הגדול בטבלה יספיקו?',
    'אפילו בחתך הגדול בטבלה הזרם המותר קטן מהנדרש. ננסה ארבעה כבלים.'],
  ['choose','א','בחירת חתך','מהו החתך הקטן ביותר שמתאים לארבעה כבלים?',
    'תנאי ההעמסה מתקיים. הבחירה תושלם רק אחרי בדיקת מפל המתח.'],
  ['limit','א','המפל המותר','מהם המתח, הזרם והאורך שנציב?',
    'נעבוד עם מסלול אחד. עכשיו נמצא את ההתנגדות וההיגב שלו לקילומטר.'],
  ['hot','א','התנגדות הגיד','איזו טמפרטורה שייכת לנחושת?',
    'נשתמש בהתנגדות החמה לבדיקת המפל ונשמור את שני ערכי ההתנגדות לחישוב ההפסדים.'],
  ['drop','א','בדיקת המפל','כמה וולטים אובדים בדרך ללוח?'],
  ['resistance','ב','מופע שקול','איך מחליפים ארבעה גידים בהתנגדות אחת?',
    'מצאנו התנגדות שקולה למופע בכל טמפרטורה. כעת נשתמש בזרם המלא של אותו מופע.'],
  ['loss','ב','הפסדי הספק','כמה הספק הופך לחום בשלושת המופעים?'],
  ['purchase','ג','מחיר הכבלים','על כמה מטרים משלמים וכמה מייחסים לשנה אחת?',
    'הריבית והפחת הם החלק הקבוע. נחשב בנפרד כמה עולה האנרגיה שאבדה בחימום.'],
  ['time','ג','שעות ותעריף','באיזה זמן כופלים את הספק ההפסדים?',
    'יש לנו שעות בשנה ושקלים לקוט״ש. כעת נחזור להספקי ההפסדים מסעיף ב׳.'],
  ['energy','ג','מחיר ההפסדים','איך עוברים מקילוואט לקוט״ש ומשם לשקלים?',
    'לכל טמפרטורה קיבלנו חשבון אנרגיה משלה. בכל תרחיש נוסיף פעם אחת את החלק הקבוע.'],
  ['compare','ג','סיכום שנתי','מה משתנה בעלות השנתית כשהנחושת מתחממת?']
];
export const chapters=outline.map(([key,letter,topic,title,summary])=>({
  ...exercises[0],key,letter,title,prefix:letter+'׳ · '+topic,nextLabel:'המשך · '+topic,goal:'',summary
}));
export const checks={
  start:['איזה זרם צריך להעביר במופע L1 בעומס מלא?','800 אמפר','2,400 אמפר',0,'המספר 3 מציין שלושה מופעים. בכל אחד מהם עוברים 800 אמפר בעומס מלא.'],
  method:['בכבל ארבעה גידים. באיזו עמודה קוראים את הזרם?','חד־מופעי','תלת־מופעי',1,'סופרים את המופעים המועמסים. בהנחת עומס מאוזן גיד האפס כמעט אינו נושא זרם.'],
  three:['מה קובע את המרחק בטבלת הקיבוץ?','הרווח בין הכבלים','המרחק מהשנאי ללוח',0,'המילה ״צמודים״ אומרת שהמעטפות נוגעות זו בזו. המרחק בין המעטפות הוא אפס.'],
  choose:['מוסיפים כבל רביעי. מה חוזרים לקרוא בטבלה 5?','טמפרטורת הקרקע','מקדם קיבוץ לארבעה',1,'כבל נוסף משנה את פיזור החום. גם שלושת הכבלים הקודמים מושפעים מהתוספת.'],
  limit:['מה משותף לארבעת המסלולים במקביל?','מפל המתח','מלוא זרם החיבור',0,'כל המסלולים מתחילים באותם הדקים ומסתיימים באותם הדקים. לכן די לחשב את המפל לאורך מסלול אחד.'],
  hot:['מה מייצג הנתון 35 מעלות?','טמפרטורת הנחושת','טמפרטורת הקרקע',1,'הקרקע מקיפה את הכבל. טמפרטורת הגיד תלויה גם בחימום עקב הזרם ואינה נתונה.'],
  drop:['למה צריך גם את סינוס הזווית?','לחישוב תרומת ההיגב','לחלוקת הזרם בכבלים',0,'בנוסחת המפל ההתנגדות מוכפלת בקוסינוס וההיגב בסינוס.'],
  resistance:['אם נציב 800 אמפר, לאיזו התנגדות נצמיד את הזרם?','לגיד אחד','לשקולה של המופע',1,'800 אמפר מתחלקים בין כל גידי אותו מופע. ההתנגדות השקולה כוללת את כולם.'],
  loss:['הזרם כבר ידוע. האם צריך לכפול אותו שוב במקדם ההספק?','כן','לא',1,'החימום תלוי בריבוע הזרם האפקטיבי כולו. גם הרכיב ההיגבי של הזרם תורם לחימום.'],
  purchase:['מהו האורך לחיוב כשקונים ארבעה כבלים של 150 מטר?','600 מטר','150 מטר',0,'הספק מוכר כל אחד מארבעת הכבלים בשלמותו. מחיר המטר כבר כולל את הגידים שבתוכו.'],
  time:['באיזה הספק משתמשים לחישוב האנרגיה שאבדה?','בהספק המתקן','בהספק ההפסדים',1,'מבקשים את מחיר החימום בכבלים. ההספק הדרוש כבר חושב בסעיף ב׳.'],
  energy:['מה מקבלים כשכופלים קילוואט בשעות?','אנרגיה בקוט״ש','עלות בשקלים',0,'רק אחרי שמצאנו את כמות האנרגיה אפשר לכפול אותה במחיר לקוט״ש.'],
  compare:['מה נשאר קבוע כשמשנים רק את טמפרטורת הנחושת?','מחיר ההפסדים','הריבית והפחת',1,'הכבלים שנרכשו זהים בשני החישובים. מה שמשתנה הוא התנגדות הגיד, ולכן גם החימום.']
};

const t=String.raw;
const scan='מה״ט · שאלון 90624 · קיץ 2026 א׳ · עמ׳ 7';
const law=ref=>'תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך) · '+ref;
const form=ref=>'נוסחאון מה״ט · פברואר 2026 · עמ׳ '+ref;
const baseTable=law('עמ׳ 394 · טבלה 90.6, נחושת, תלת־מופעי');
const group=law('עמ׳ 382 · טבלה 5, כבלים במישרין באדמה, רווח אפס');
const capacity=law('תקנה 6(א)(3) עמ׳ 372, תקנות 6(ג) ו־8(א) עמ׳ 373–375');
const voltage=form('6 · סעיף 2.1, מפל מתח ברשת תלת־מופעית');
const heat=form('9 · סעיף 2.2, הפסדי הספק ברשת תלת־מופעית');
const year=form('20 · סעיף 7, עלות שנתית של הפסדי אנרגיה');
const warm='חוברת כבלים · דף 42, שקופית 166 · שינוי התנגדות עם הטמפרטורה';
const numeric=s=>s.match(/\d+(?:\.\d+)?/g).map(Number);
const last=s=>numeric(s).at(-1);
const money=v=>v.toLocaleString('en-US');
const row=(view,label,note,math=[],source=scan)=>({view,label,note,math,source});

// Match the substitutions by their formula, independently of the surrounding prose.
// The shared parts already omit annotations from formula proofs and concept popups.
function readCable(parts){
  const block=(letter,start,n=1)=>{
    const lines=parts[letter].lines;
    const i=lines.findIndex(eq=>eq.startsWith(start));
    if(i<0||i+n>lines.length)throw Error('Missing cable formula '+start);
    return lines.slice(i,i+n);
  };
  const a=(key,n)=>block('א',key,n),b=(key,n)=>block('ב',key,n),c=(key,n)=>block('ג',key,n);
  const [factors,ratings]=[...parts.א.node.querySelectorAll('table')].filter(el=>
    !el.closest('.formula-proof,.concept-card,.number-source,.formula-source')
  ).map(table=>[...table.querySelectorAll('tbody tr')].map(tr=>[...tr.cells].map(td=>td.textContent.trim())));
  const [kt,krho,kg3,kg4]=factors.map(r=>Number(r[2]));
  const [,soil,insulation]=numeric(factors[0][1]);
  const thermal=last(factors[1][1]);
  const [[small,low,capSmall],[area,base,cap4]]=ratings.map(r=>r.map(s=>parseFloat(s)));
  const eq={
    three:a("I'_{z,",3),target:a(t`I_z\ge`,2),split:a(t`I_{\rm cable}`),
    limit:a(t`\Delta U_{lim}`),r20:a('r_{20}'),kR:a('k_R='),r90:a('r_{90}',2),
    sin:a(t`\sin\varphi`),g:a('g=',3),drop:a(t`\Delta U\approx`,3),percent:a(t`100\cdot`),
    single:b('R_{20,1}',2),R20:b('R_{20}',2),R90:b('R_{90}'),
    heat:b(t`\Delta P=`),p20:b(t`\Delta P_{20}=`,2),p90:b(t`\Delta P_{90}=`,2),
    check:b(t`\Delta P_{20,1}`,3),length:c('L_{buy}'),buy:c('K='),fixed:c('C_{fixed}'),
    time:c('t='),energy:c(t`\Delta W=`),total:c('C_{year}'),
    e20:c(t`\Delta W_{20}`,2),e90:c(t`\Delta W_{90}`,2),total20:c('C_{20}',2),total90:c('C_{90}',2)
  };
  const [amps,count,each]=numeric(eq.split[0]);
  const [fraction,volts,limit]=numeric(eq.limit[0]);
  const [,length,metres]=numeric(eq.length[0]);
  const [,price,purchase]=numeric(eq.buy[0]);
  const [annualRate,,fixed]=numeric(eq.fixed[0]);
  const [,pf,x]=numeric(eq.g[1]);
  const [,alpha,,,kR]=numeric(eq.kR[0]);
  const [,,conductivity]=numeric(eq.r20[0]);
  const km=numeric(eq.drop[1]).at(-2);
  const angle=Math.acos(pf), sin=Math.sin(angle);
  const r20=1000/(conductivity*area), r90=r20*kR;
  const total20=last(eq.total20[1]),total90=last(eq.total90[1]);
  const data={amps,count,each,volts,pct:100*fraction,limit,km,length,metres,soil,insulation,thermal,kt,krho,kg3,kg4,
    area,base,small,low,cap3:numeric(eq.three[2])[0],cap4,capSmall,target:last(eq.target[1]),conductivity,
    pf,x,alpha,kR,sin,angle:angle*180/Math.PI,r20,r90,real:r90*pf,reactive:x*sin,g:last(eq.g[2]),
    drop:last(eq.drop[2]),percent:numeric(eq.percent[0]).at(-2),
    single:last(eq.single[1]),R20:last(eq.R20[1]),R90:last(eq.R90[0]),
    p20:last(eq.p20[1]),p90:last(eq.p90[1]),pSingle:last(eq.check[1]),
    price,purchase,fixed,rate:100*annualRate,hours:last(eq.time[0]),tariff:last(eq.total[0]),
    e20:last(eq.e20[1]),e90:last(eq.e90[1]),bill20:total20-fixed,bill90:total90-fixed,total20,total90
  };
  if(!Object.values(data).every(Number.isFinite))throw Error('Invalid cable table or units');
  return {eq,data};
}

function sizing(key,q,d){
  const {amps,area,base,low,small,kt,krho,kg3,kg4,each,count}=d;
  switch(key){
    case 'start':return [
      row('scanSupply','מתחילים מגודל החיבור','השנאי מזין את הלוח הראשי. בסעיף א׳ צריך לבחור את הכבלים ביניהם. נעקוב אחרי מופע אחד ונבדוק כמה זרם צריך להעביר בו.'),
      row('phases','כל מופע נושא את זרם החיבור','נניח עומס תלת־מופעי מאוזן. בכל כבל יהיו שלושה גידי מופע וגיד אפס. זרם האפס זניח במודל הזה.',[t`I_{L1}=I_{L2}=I_{L3}=${amps}\,A`]),
      row('scanLength','מודדים מהשנאי עד ללוח','כל כבל עובר את כל המרחק. כשמוסיפים כבל במקביל יוצרים מסלול נוסף באותו אורך.',[t`l=${d.length}\,m`]),
      row('scanInstall','מסמנים מה משפיע על החימום','מחפשים כבל נחושת רב־גידי מסוג N2XY. סוג הבידוד ודרך ההטמנה יכוונו אותנו לטבלת הזרם המתאימה.'),
      row('scanTests','שתי בדיקות לאותו חתך','קודם בודקים שהכבלים יכולים לשאת את הזרם בלי להתחמם מעבר למותר. אחר כך בודקים כמה מהמתח אובד בדרך. אם אחת הבדיקות נכשלת חוזרים לבחירה.',[],scan+' · סעיף א׳')
    ];
    case 'method':return [
      row('ground','מאתרים את שיטה ל״א','המעטפת נוגעת באדמה ישירות. בשורה ל״א עוקבים אחרי ההפניה לבידוד 90 מעלות ומגיעים לטבלה 90.6.',[],law('עמ׳ 400 · שיטה ל״א והערה 4')),
      row('tableBase','קוראים זרם בסיס לכבל אחד','כדי לבדוק מהו מספר הכבלים הקטן ביותר בטבלה, מתחילים בחתך הגדול ביותר שלה. קוראים בשורת החתך ובעמודת נחושת תלת־מופעית. הזרם הזה עדיין לפני תיקון.',[
        t`A=${area}\,\mathrm{mm^2}\ \Rightarrow\ I_z=${base}\,A`
      ],baseTable),
      row('soilTemp','מתקנים לפי טמפרטורת הקרקע','טבלת ההעמסה מתייחסת לקרקע ב־30 מעלות. בטבלה 2 מצליבים את שורת 35 מעלות בקרקע עם עמודת בידוד 90 מעלות. כשהקרקע חמה יותר הכבל מתקרר פחות.',[
        t`k_T=${kt}`
      ],law('תקנה 6(ג) עמ׳ 373–374 · טבלה 2 עמ׳ 381')),
      row('soilK','בודקים את פיזור החום באדמה','ההתנגדות התרמית של הקרקע אינה נתונה. מניחים את ערך הייחוס. בטבלה 3 קוראים מולו מקדם 1. משאירים אותו בהצבה כדי לראות שכל התיקונים נבדקו.',[
        t`\rho_{\rm soil}=${d.thermal}\,\mathrm{K\,m/W}`,t`k_\rho=${krho.toFixed(2)}`
      ],law('תקנה 6(ג) עמ׳ 373–374 · טבלה 3 עמ׳ 381'))
    ];
    case 'three':return [
      row('scanTouch','למה מתחילים משלושה כבלים?','אפילו שני כבלים בחתך הגדול ביותר אינם מגיעים לזרם החיבור לפני ההפחתות. ננסה שלושה. הכבלים צמודים ולכן גם מחממים זה את זה.',[
        t`2\cdot${base}=${2*base}\,A<${amps}\,A`
      ],baseTable),
      row('grouping3','רווח אפס, שלושה כבלים','בטבלה 5 יורדים לשורה של שלושה כבלים רב־גידיים ומתקדמים לעמודת רווח אפס. סופרים מעטפות שלמות. כל כבל כולל את שלושת המופעים.',[
        t`n=3,\quad k_g=${kg3}`
      ],group),
      row('capacity3','מתקנים את הזרם ואז מחברים','מכפלת המקדמים היא C. הסימון Σ מציין את הסכום למופע. מכפילים בה את זרם הבסיס לכבל. בהנחת חלוקה שווה מחברים את הכושר של שלושת הכבלים באותו מופע.',[
        t`I'_z=I_z\cdot C`,t`C=k_T\cdot k_\rho\cdot k_g`,...q.three
      ],capacity),
      row('bank00','בודקים גם מנקודת המבט של גיד אחד','מחלקים את הזרם שצריך להעביר בשלוש ומשווים למה שמותר לכל גיד מופע. רואים את הפער גם בלי לחבר את הזרמים.',[
        t`I_{\rm cable}=\frac{${amps}}{3}\approx${(amps/3).toFixed(2)}\,A`,
        t`I'_z=${base}\cdot${kt}\cdot${krho}\cdot${kg3}`,
        t`\approx${(base*kt*krho*kg3).toFixed(2)}\,A`
      ],capacity)
    ];
    case 'choose':return [
      row('grouping4','עוברים לשורה של ארבעה','הרווח בין המעטפות נשאר אפס. נשארים באותה עמודה וקוראים את המקדם החדש. הוא קטן יותר כי קשה יותר לפזר את החום.',[
        t`n=${count},\quad k_g=${kg4.toFixed(2)}`
      ],group),
      row('target','איזה זרם בסיס לחפש בטבלה?','הזרם בכל גיד מופע יורד ל־200 אמפר. הזרם הכולל למופע מסומן <bdi>I<sub>b</sub></bdi>. כדי לחזור לזרם הטבלאי מחלקים במקדמי התיקון. מחפשים שורה שמספיקה גם לפני עיגול התוצאה.',[
        ...q.split,t`I_z\ge\frac{I_b}{n\cdot k_T\cdot k_\rho\cdot k_g}`,...q.target
      ],capacity),
      row('section','מחפשים את השורה הראשונה שמספיקה','בטבלה משווים זרם לזרם. 326 אמפר מתחת לסף. 368 אמפר מעליו. חוזרים באותה שורה לעמודת החתך וקוראים את שטח הגיד.',[
        t`${low}<${d.target}<${base}\,A`,t`A=${area}\,\mathrm{mm^2}`
      ],baseTable),
      row('bank02','מציבים את שתי השורות ובודקים','הקו המקווקו הוא הדרישה לכל מופע בהזנה. רק החתך הגדול עובר אותה לאחר כל התיקונים.',[
        ...[[small,low,d.capSmall],[area,base,d.cap4]].flatMap(([section,iz,cap])=>[
          t`I'_{z,\Sigma}(${section})=${count}\cdot${iz}\cdot${kt}\cdot${krho}\cdot${kg4.toFixed(2)}`,
          t`\approx${cap.toFixed(2)}\,A${cap<amps?'<':'>'}${amps}\,A`
        ])
      ],capacity),
      row('bank01','מבדילים בין כבלים לגידים','המספר החיצוני מונה כבלים. בפנים מציינים ארבעה גידים בכל כבל. למשל, בכל מעטפת יש גיד L1 אחד. מניחים כבלים זהים בחומר, בחתך, באורך ובתנאי ההתקנה והחיבור כך שהזרם מתחלק שווה בשווה.',[
        t`${count}\times(\mathrm{N2XY}\ 4\times${area}\,\mathrm{mm^2\ Cu})`,
        t`I'_z=${base}\cdot${kt}\cdot${krho}\cdot${kg4.toFixed(2)}`,
        t`=${(base*kt*krho*kg4).toFixed(3)}\,A>${each}\,A`
      ],law('תקנה 8(א) · עמ׳ 374–375 · מוליכים במקביל'))
    ];
  }
}

function voltageRows(key,q,d){
  switch(key){
    case 'limit':return [
      row('scanLimit','מוצאים את המגבלה בנוסח השאלה','החברה קבעה את המפל המרבי לקטע מהשנאי ללוח. נשתמש בחמישה אחוזים עבור הקטע הזה.',[t`\Delta U_{\%,\rm lim}=${d.pct}\%`]),
      row('limit','הופכים אחוזים לוולטים','בשאלה כתוב מתח נמוך. לצורך החישוב מניחים מתח קווי של 400 וולט. מחלקים את מספר האחוזים במאה וכופלים במתח הקווי.',[
        t`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,t`\Delta U_{\rm lim}=\frac{${d.pct}}{100}\cdot${d.volts}`,...q.limit
      ],voltage),
      row('km','מתאימים את יחידת האורך','ההתנגדות וההיגב שנציב בהמשך ניתנים לקילומטר. לכן נחלק את מספר המטרים באלף.',[
        t`1\,\mathrm{km}=1000\,\mathrm{m}`,t`l=\frac{${d.length}}{1000}=${d.km}\,\mathrm{km}`
      ],form('6–7 · יחידות אורך והיגב הקו')),
      row('bank10','עוקבים אחרי מסלול אחד','הקצוות משותפים לכל הכבלים. נחשב מפל בגיד של כבל אחד, בזרם שנושא אותו גיד. המרחק הוא חד־כיווני. בנוסחה תלת־מופעית כבר מופיע שורש שלוש.',[
        ...q.split,t`l=${d.km}\,\mathrm{km}`
      ],voltage)
    ];
    case 'hot':return [
      row('res20','כמה התנגדות יש בקילומטר נחושת?','האות r מציינת התנגדות לקילומטר. בנוסחאון מופיע 1/57 לנחושת. נמשיך עם הנחת המאגר 1/58 ב־20 מעלות כדי לעקוב אחרי אותו פתרון. בסוף השיעור אפשר לפתוח השוואה לנוסחאון.',[
        t`\rho_{20}=\frac{1}{${d.conductivity}}\,\frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}`,
        t`r_{20}=\frac{\rho_{20}\cdot1000}{A}`,...q.r20
      ],form('6 · התנגדות סגולית')+' · הנחת המאגר לפי NBS Circular 31, מהדורה 4, עמ׳ 10'),
      row('scanTemp','שלוש טמפרטורות בתפקידים שונים','20 מעלות הן נקודת הייחוס לנחושת. 35 מעלות הן טמפרטורת הקרקע. 90 מעלות הן הגבול לפי הבידוד. נבדוק מה קורה בגבול הזה כי טמפרטורת העבודה בפועל חסרה.'),
      row('warmR','מחשבים בכמה ההתנגדות גדלה','במודל הליניארי α מתאר את השינוי היחסי למעלה אחת. כופלים בהפרש הטמפרטורות ומוסיפים 1 כדי לשמור גם את ההתנגדות המקורית.',[
        t`\alpha=${d.alpha}\,/{}^\circ\mathrm C`,t`k_R=1+\alpha(\theta-20)`,...q.kR
      ],warm+' · α לפי NBS Circular 31, מהדורה 4, עמ׳ 10'),
      row('hotR','מעדכנים את ההתנגדות בלבד','כופלים את ההתנגדות במקדם שמצאנו. שומרים במחשבון את הערך המלא. המקדם הזה שונה ממקדם הקרקע ששימש לבדיקת העמסה.',[
        t`r_{90}=r_{20}\cdot k_R`,...q.r90
      ],warm)
    ];
    case 'drop':return [
      row('scanCos','מזהים את שני חלקי המפל','נניח עומס השראי. בנוסחאון מחברים את תרומת התנגדות הקו ואת תרומת ההיגב. שתיהן תלויות בזווית שבין המתח לזרם. מקדם ההספק הנתון הוא הקוסינוס של הזווית הזאת.',[
        t`\Delta U=\sqrt3\cdot I\cdot(R_L\cos\varphi+X_L\sin\varphi)`,
        t`\cos\varphi=${d.pf}`
      ],voltage),
      row('triangle','מוצאים את הסינוס במחשבון','במצב מעלות משתמשים בקוסינוס הפוך למציאת הזווית. אפשר להכניס אותו ישר בתוך סינוס, וכך לשמור את הדיוק.',[
        t`\varphi=\cos^{-1}(${d.pf})\approx${d.angle.toFixed(2)}^\circ`,
        t`\sin(\cos^{-1}(${d.pf}))\approx${d.sin.toFixed(4)}`
      ],form('6 · רכיבי הזרם לפי זווית העומס')),
      row('dropR','תחילה התרומה של ההתנגדות','התנגדות הקטע שווה להתנגדות לקילומטר כפול האורך בקילומטרים. נשאיר את האורך לסוף כי הוא משותף לשתי התרומות.',[
        t`R_L=r_{90}\cdot l`,t`r_{90}\cos\varphi\approx${d.r90.toFixed(5)}\cdot${d.pf}`,
        t`\approx${d.real.toFixed(5)}\,\Omega/\mathrm{km}`
      ],voltage),
      row('dropX','מוסיפים את תרומת ההיגב','אין בשאלה נתון יצרן. נניח לכל כבל היגב של 0.08 אוהם לקילומטר. במכפלה הזו משתמשים בסינוס שחישבנו.',[
        t`X_L=x\cdot l`,t`x\sin\varphi\approx${d.x}\cdot${d.sin.toFixed(4)}`,
        t`\approx${d.reactive.toFixed(5)}\,\Omega/\mathrm{km}`
      ],voltage+' · אומדן לפי Schneider Electric, מדריך התקנות חשמל, מפל מתח במצב מתמיד'),
      row('dropSum','מחברים לפני שמכפילים באורך','האות g בפתרון היא שם קצר לסכום שבסוגריים לכל קילומטר. מקור שני המספרים הוא שתי המכפלות שחישבנו.',q.g,voltage),
      row('dropVolts','מציבים בנוסחה התלת־מופעית','מוציאים את האורך מחוץ לסוגריים ומציבים 200 אמפר כי חישבנו את נתוני כבל אחד. המפל משותף לכל המסלולים במקביל.',[
        t`\Delta U=\sqrt3\cdot I_{\rm cable}\cdot l`,
        t`\phantom{\Delta U=}\cdot(r_{90}\cos\varphi+x\sin\varphi)`,...q.drop
      ],voltage),
      row('dropPercent','משווים למגבלה ומסיימים את הבחירה','המפל קטן מ־20 וולט. גם בדיקת ההעמסה עברה. זו בחירה לתרגיל לפי ההנחות. לתכנון בפועל חסרים נתוני יצרן, בדיקת מוליך ההגנה ותיאום מלא עם המבטח.',[
        t`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,...q.percent
      ],voltage)
    ];
  }
}

function losses(key,q,d){
  if(key==='resistance')return [
    row('scanLoss','ממפל מתח עוברים לחימום','סעיף ב׳ מבקש הספק שאובד בחום כשהמתקן צורך את מלוא זרם החיבור. נחשב את ההפסדים בכל הכבלים יחד. מתחילים בגיד אחד של L1.',[],scan+' · סעיף ב׳'),
    row('singleR','מחשבים התנגדות לאורך הגיד','כעת R גדולה היא התנגדות הגיד לכל המסלול באוהם. נציב אורך במטרים כי זו יחידת האורך שבה נתונה ההתנגדות הסגולית. האות F בפתרון מסמנת את אותו שטח חתך שמסומן A בנוסחאון.',[
      t`R_1=\frac{\rho\cdot l}{A}`,...q.single
    ],form('6 ו־9 · התנגדות מוליך')),
    row('bank11','מחליפים את ארבעת גידי L1 בגיד שקול','גידים זהים במקביל מתנהגים כמו גיד אחד עם שטח חתך גדול פי ארבעה. ההתנגדות קטנה פי ארבעה. הגיד השקול נושא את כל זרם המופע.',[
      t`R_{20}=\frac{R_{20,1}}{${d.count}}`,...q.R20,t`I=${d.amps}\,A`
    ],heat),
    row('parallelHot','מחשבים גם את הערך החם','אותו מקדם טמפרטורה חל על כל הגידים. מכפילים בו את ההתנגדות השקולה פעם אחת. נשמור את שני הערכים להשוואה.',[
      t`R_{90}=k_R\cdot R_{20}`,...q.R90
    ],warm)
  ];
  return [
    row('heat20','מחשבים את הפסדי ההספק ב־20 מעלות','בכל מופע מתקבל אותו חימום, ולכן כופלים בשלוש. ארבעת המקבילים כבר כלולים בהתנגדות השקולה. משתמשים בזרם הכולל למופע ובריבוע שלו.',[
      t`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
      t`1\,\mathrm{kW}=1000\,\mathrm W`,...q.p20
    ],heat),
    row('heat90','מחליפים רק את ההתנגדות','זרם העומס נשאר קבוע. כשהנחושת חמה יותר התנגדותה עולה ולכן גם החימום עולה. בהיעדר טמפרטורת עבודה נציג גם את תרחיש הגבול.',[
      ...q.heat,...q.p90
    ],heat),
    row('compareLoss','בדיקה דרך כבל בודד ב־20 מעלות','נבדוק את התוצאה עם הזרם של כבל אחד והתנגדות של גיד יחיד. תחילה כוללים שלושה מופעים בכבל, ואז מחברים את ההפסדים של ארבעת הכבלים.',[
      t`\Delta P_{20,1}=3\cdot I_{\rm cable}^2\cdot R_{20,1}`,...q.check
    ],heat+' · בדיקת התוצאה')
  ];
}

function costs(key,q,d,parts){
  const bill=temp=>[
    t`C_W=\Delta W\cdot M`,
    t`C_{W,${temp}}\approx${d['e'+temp]}\cdot${d.tariff.toFixed(2)}`,
    t`\approx${d['bill'+temp]}\,\mathrm{NIS}`
  ];
  switch(key){
    case 'purchase':return [
      row('scanPrice','מה קונים תמורת מחיר המטר?','נפרש את המחיר כמחיר בשקלים (NIS) למטר של כבל רב־גידי שלם, כולל כל ארבעת הגידים במעטפת. לפי השאלה מזניחים את עלות העבודה.',[t`${d.price}\ \mathrm{NIS/m}`],scan+' · סעיף ג׳'),
      row('bank12','מחברים אורכים לקנייה','כל אחד מהכבלים מגיע מהשנאי עד ללוח. לכן קונים ארבעה אורכים שלמים. אין צורך להכפיל גם במספר הגידים.',[
        t`L_{\rm buy}=n\cdot l`,...q.length
      ],scan+' · סעיף ג׳ ובחירת הכבלים בסעיף א׳'),
      row('buy','מוצאים את ההשקעה ברכישה','כופלים את כל המטרים במחיר למטר. בפתרון K הוא מחיר הרכישה בשקלים. בנוסחאון הסימון K% מתייחס לשיעור הריבית והפחת השנתי.',q.buy,scan+' · סעיף ג׳'),
      row('scanRate','איזה חלק מהרכישה שייך לשנה אחת?','הריבית והפחת ניתנו יחד בשיעור שנתי אחד. מחלקים את מספר האחוזים במאה. משתמשים בשיעור הזה פעם אחת בלבד.',[
        t`\frac{${d.rate}}{100}=${(d.rate/100).toFixed(2)}`
      ],scan+' · סעיף ג׳'),
      row('fixed','מחשבים את ההוצאה הקבועה','כופלים את ההשקעה בשיעור השנתי. גם אם המתקן יעבוד פחות שעות, חלק זה יישאר קבוע במודל של השאלה.',[
        t`C_{\rm fixed}=K\cdot\frac{${d.rate}}{100}`,...q.fixed
      ],form('20 · הגדרת אחוז הריבית והפחת השנתי')+' · סעיף ג׳')
    ];
    case 'time':return [
      row('scanYear','קוראים את ההנחה שבסוף השאלה','המתקן עובד בעומס מלא כל השנה. בכל תרחיש טמפרטורה נניח התנגדות קבועה, ולכן הספק ההפסדים שחישבנו מתקיים בכל שעה.',[],scan+' · השורה האחרונה'),
      row('year','מזהים את זמן ההפסדים','בנוסחאון זמן ההפסדים מסומן <bdi>T<sub>max</sub></bdi>. הזמן <bdi>T<sub>V</sub></bdi> מתאר ניצול עומס. בעומס קבוע ומלא שניהם שווים לשעות השנה. בעומס משתנה משקל הזרם בחישוב ההפסדים הוא בריבוע.',[
        t`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}`,
        t`T_V=\frac{W_{ya}}{P_{\max}}`,...q.time,
        t`T_{\max}=\frac{${d.amps}^2\cdot${d.hours}}{${d.amps}^2}=${d.hours}\,h`
      ],year),
      row('scanTariff','מזהים את מחיר יחידת האנרגיה','המחשבון צריך לקבל מחיר לקוט״ש באותה יחידת כסף כמו מחיר הכבלים. בשאלה האנרגיה מתומחרת באגורות. הרכישה בשקלים.',[],scan+' · סעיף ג׳'),
      row('tariff','ממירים אגורות לשקלים','בשקל אחד יש מאה אגורות. לכן מחלקים במאה. בנוסחאון התעריף לקוט״ש מסומן באות M.',[
        t`M=\frac{${d.tariff*100}}{100}=${d.tariff.toFixed(2)}\ \mathrm{NIS/kWh}`
      ],year)
    ];
    case 'energy':return [
      row('energy20','מחשבים כמה קוט״ש אבדו ב־20 מעלות','בנוסחת האנרגיה השנתית מחליפים את החלק שלפני זמן ההפסדים בהספק מסעיף ב׳. כופלים את הערך המלא בקילוואט במספר השעות. שטח המלבן הוא האנרגיה.',[
        t`\Delta W=3\cdot I_{\max}^2\cdot\rho\cdot\frac{l}{A}\cdot T_{\max}`,
        t`t=T_{\max}`,...q.energy,...q.e20
      ],year),
      row('bill20','מחשבים את מחיר החימום בשקלים','כופלים את האנרגיה שאבדה בחצי שקל לקוט״ש. הסכום שמתקבל הוא עלות ההפסדים בלבד לשנה. מעגלים את הסכום בסוף.',bill(20),year),
      row('bank20','מוסיפים את החלק הקבוע','בכחול מופיעות ההוצאות על ריבית ופחת. בירוק מופיע המחיר של האנרגיה שאבדה. מחברים בשקלים לשנה.',[
        t`C_{\rm year}=C_{\rm fixed}+C_W`,...q.total,...q.total20
      ],year+' · עם נתוני סעיף ג׳'),
      row('energy90','כעת מניחים שהמוליך בגבול הבידוד','שומרים על אותו מספר שעות. מציבים את ההספק שחישבנו לנחושת ב־90 מעלות. המלבן גבוה יותר ולכן גם השטח שלו גדול יותר.',[
        t`\Delta W_{90}=\Delta P_{90}\cdot T_{\max}`,...q.e90
      ],year),
      row('bill90','כמה עולה החימום בתרחיש החם?','המחיר לכל קוט״ש נשאר זהה. העלות עולה כי בכל אחת משעות השנה הולכת לאיבוד יותר אנרגיה.',bill(90),year),
      row('bank21','מחברים את ההוצאות בתרחיש החם','מצרפים לעלות האנרגיה בתרחיש החם את החלק הקבוע ברכישה. שני התרחישים מתארים את אותה מערכת בטמפרטורות שונות. אין לחבר ביניהם.',q.total90,year+' · עם נתוני סעיף ג׳')
    ];
    case 'compare':{
      const comparison=parts.ג.node.querySelector('[data-copper-reference]');
      return [
        row('toggle20','מזהים מה קבוע ומה משתנה','בגרף של סעיף ג׳ התחילו בייחוס 20 מעלות. החליפו בין הטמפרטורות ועקבו אחרי אורך הפס הירוק. הכפתורים בגרף משנים רק את התצוגה.',[
          t`C_{20}=${d.fixed}+${d.bill20}=${d.total20}\,\mathrm{NIS}`
        ],year+' · גרף סעיף ג׳'),
        {...row('toggle90','מסכמים לפי הנחות החישוב',`בתרחיש 90 מעלות ההוצאה גבוהה בכ־${money(d.total90-d.total20)} ש״ח לשנה. זו תוצאה של התנגדות גבוהה יותר באותו זרם. טמפרטורת הגיד בפועל חסרה, לכן אין עלות תפעול יחידה שאפשר להסיק מהנתונים.`,[
          t`C_{90}=${d.fixed}+${d.bill90}=${d.total90}\,\mathrm{NIS}`
        ],year+' · גרף סעיף ג׳'),more:comparison?.outerHTML}
      ];
    }
  }
}

export function lessonRows(chapter,parts){
  const {eq,data}=readCable(parts);
  const rows=(sizing(chapter.key,eq,data)??voltageRows(chapter.key,eq,data)??
    (chapter.letter==='ב'?losses(chapter.key,eq,data):costs(chapter.key,eq,data,parts)))
    .map(step=>({...step,data}));
  // At the end of each part the player clones the original worked answer.
  if(chapter.summary)rows.at(-1).result=chapter.summary;
  return {rows,reference:''};
}
export async function openBuriedCableLesson(article,launch,tex,setupDiagramViews){
  if(!article.isConnected||article.dataset.examQuestion!==exercises[0].id)return;
  const {openGuidedLesson}=await import('./neutral-intro.mjs?v=loads4');
  return openGuidedLesson(article,launch,tex,new Map(),setupDiagramViews,{
    exercises,chapters,checks,lessonRows,renderVisual,questionNumber:exercises[0].number,
    className:'energy loads buried-cable-lesson'
  });
}
