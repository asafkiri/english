// Lesson 7 · Part 4. Seconds in the original recording. Repeated phases keep
// the picture and its clock running while the speakers rephrase an idea.
import { breaker } from './equipment.mjs';

const math = String.raw;
export const chapters = [
  [0,'למה נחוץ זרם תקלה גדול?'],
  [90,'חשמול והתחשמלות'],
  [195,'גודל הזרם, הזמן והמסלול'],
  [294,'חוק אוהם והתנגדות הגוף'],
  [366,'איך הזרם חוזר למקור?'],
  [432,'שתי הארקות ושני מוליכים'],
  [518,'השוואת פוטנציאלים'],
  [612,'עכבת לולאת התקלה'],
  [673,'המנגנון התרמי והמגנטי'],
  [740,'מה מזהה מפסק הפחת?'],
  [826,'שלוש שאלות על כל תקלה'],
  [861,'מחשבה על הבית החכם']
];

export const cues = [
  [0,'reviewPanel','ready','מה קורה מאחורי הקיר?','דמיינו מעגל ביתי. תקלה משנה בבת אחת את הזרם שעובר במוליך.'],
  [11,'reviewPanel','surge','זרם תקלה של 230 אמפר','בדוגמה שבפתיחה הזרם מזנק. מה יקרה אם ימשיך לזרום במוליך?'],
  [25,'reviewPanel','surge','הסיכון וההגנה','זרם כזה עלול לחמם את הכבל. איך דווקא הגודל שלו יכול לעזור לנו?'],
  [42,'reviewPanel','trip','כשהמפסק מגיב','זרם תקלה גדול דיו בלולאה עשוי להפעיל את מנגנון הניתוק המהיר של המפסק.'],
  [58,'reviewPanel','trip','מה מקור ההגנה בבית?','כדי להבין מה הפעיל את המפסק, נעקוב אחרי המוליכים שמחברים אותו למעגל.'],
  [73,'earth','normal','מהמקור למכשיר ובחזרה','במצב תקין הזרם עובר דרך העומס וחוזר למקור. מה משתנה כשהבידוד נפגע?'],

  [90,'appliance','normal','חשמול או התחשמלות?','נבדיל בין מה שקורה למעטפת המתכת של מכונת הכביסה לבין מה שקורה לאדם.'],
  [107,'appliance','normal','במצב תקין','הבידוד מפריד בין מוליך הפאזה לבין המעטפת. חום ורעידות עלולים לפגוע בו.'],
  [130,'appliance','fault','חשמול המעטפת','הבידוד נפגע. מוליך הפאזה נוגע במתכת ומעלה את המתח שלה ביחס לסביבה.'],
  [147,'appliance','fault','עוד אין מגע עם אדם','המעטפת כבר עלולה לסכן את מי שייגע בה, גם אם המכונה נראית כרגיל.'],
  [162,'appliance','touch','התחשמלות האדם','במגע עם המעטפת עלול להיסגר מסלול דרך הגוף. עכשיו זורם זרם גם באדם.'],
  [178,'appliance','pe','מה משתנה עם מוליך הגנה?','מוליך ההגנה מספק מסלול לזרם התקלה עוד לפני שמישהו נוגע במכונה.'],

  [195,'reviewBody','factors','מה קובע את חומרת הפגיעה?','נסתכל על שלושה גורמים מרכזיים במגע חשמלי. כל אחד מהם משנה את הסיכון.'],
  [210,'reviewBody','current','כמה זרם עובר בגוף?','המתח בין נקודות המגע ועכבת המסלול דרך הגוף קובעים יחד את גודל הזרם.'],
  [222,'reviewBody','time','כמה זמן נמשך המגע?','ככל שהזרם נמשך, הסיכון גדל. חמש השניות שהוזכרו אינן זמן מגע בטוח.'],
  [240,'reviewBody','path','באיזו דרך עובר הזרם?','שימו לב לשתי נקודות המגע. מסלול בין יד לרגל עלול לעבור דרך בית החזה.'],
  [259,'reviewBody','heart','מה קורה באזור החזה?','מלבד חימום וכוויות, זרם דרך החזה עלול לשבש את קצב הלב ולגרום לפרפור חדרים.'],
  [279,'reviewBody','hand','למה קשה לעזוב?','כיווץ שרירים בלתי רצוני עלול למנוע שחרור של היד ולהאריך את משך המגע.'],

  [294,'reviewBody','ohm','חוק אוהם בגוף האדם','לצורך החישוב הפשוט נתאר את הגוף כנגד. מתח המגע בדוגמה הוא 50 וולט.',math`I=\frac{U}{R}`],
  [306,'reviewBody','value','נניח התנגדות של 2,500 אוהם','מחלקים את מתח המגע בהתנגדות שבדוגמה. את התוצאה באמפר נכפיל באלף.',math`I=\frac{50}{2500}=0.02\,\mathrm{A}`],
  [317,'reviewBody','value','גם 20 מיליאמפר עלולים לסכן','זהו הזרם שחישבנו דרך הגוף בתנאי הדוגמה. ההשפעה תלויה גם בזמן ובמסלול.',math`0.02\,\mathrm{A}=20\,\mathrm{mA}`],
  [328,'reviewBody','dry','האם ההתנגדות קבועה?','הערך שהצבנו הוא הנחה לצורך התרגיל. מצב העור ותנאי המגע משפיעים על ההתנגדות.'],
  [342,'reviewBody','wet','מה משתנה כשהעור רטוב?','רטיבות עלולה להקטין את ההתנגדות. באותו מתח מגע, הקטנת המכנה מגדילה את הזרם.',math`R\downarrow\quad\Rightarrow\quad I=\frac{U}{R}\uparrow`],
  [356,'reviewBody','wet','מתח לבדו אינו מבטיח בטיחות','שני אנשים שנחשפים לאותו מתח עלולים להיפגע באופן שונה, בהתאם לתנאי המגע.'],

  [366,'earth','body','איך מגינים על האדם?','בתרשים האדם משלים את המסלול למקור. איך מספקים לזרם התקלה דרך אחרת?'],
  [384,'earth','tt','האם הזרם נעלם באדמה?','עקבו אחרי המסלול שמתחת למבנה. בשיטת TT האדמה היא חלק מלולאה סגורה.'],
  [401,'earth','tt','גם באדמה יש דרך חזרה','זרם התקלה עובר באדמה מאלקטרודת המתקן אל אלקטרודת המקור.'],
  [415,'earth','tt','עד לנקודת הכוכב','ממוליך ההגנה של המכונה ועד לאפס של השנאי, כל קטע משתתף בסגירת הלולאה.'],

  [432,'earth','source','הארקת שיטה','בצד המקור מחברים את נקודת הכוכב של השנאי לאדמה. זו נקודת הייחוס של הרשת.'],
  [452,'earth','local','הארקת הגנה במתקן','בצד הצרכן בשיטת TT מוליך ההגנה מחבר את המעטפת לאלקטרודה המקומית.'],
  [466,'earth','electrodes','לכל חיבור תפקיד משלו','בשרטוט רואים שתי אלקטרודות. אחת שייכת למקור והשנייה למתקן הצרכן.'],
  [478,'earth','normal','מוליך האפס במעגל חד־מופעי','בפעולה רגילה זרם העבודה חוזר דרך מוליך האפס. גם עליו עשוי להופיע מתח.'],
  [497,'earth','normal','מוליך ההגנה','מוליך ההגנה אינו מיועד לזרם העבודה. בעת תקלה הוא חלק ממסלול החזרה למקור.'],
  [508,'earth','tt','למה מבחינים בין המוליכים?','בשיטת TT האפס ומוליך ההגנה נפרדים. ערבוב התפקידים עלול לסכן את הנוגע במעטפת.'],

  [518,'reviewBond','bar','פס השוואת פוטנציאלים','מה קובע אם יעבור זרם בגוף כשנוגעים בשני חלקי מתכת שונים באותו זמן?'],
  [530,'reviewCars','same','שתי מכוניות באותה מהירות','שתיהן נוסעות באותו כיוון, כל אחת במאה קמ״ש. המרחק ביניהן נשאר קבוע.'],
  [542,'reviewCars','stop','אחת המכוניות עוצרת','כעת המרחק משתנה. ההפרש בין המהירויות הוא מאה קמ״ש.'],
  [551,'reviewBond','delta','הפרש בין שתי נקודות','כמו ההפרש בין המהירויות, המתח בין שתי נקודות הוא ההפרש בין הפוטנציאלים שלהן.',math`U_{AB}=V_A-V_B`],
  [568,'reviewBond','delta','שני חלקי מתכת במקלחת','אם יש ביניהם מתח, מגע בשניהם בו־זמנית עלול לסגור מסלול דרך הגוף.'],
  [581,'reviewBond','equal','מה עושה פס ההשוואה?','חיבור החלקים המוליכים המתאימים לפס משותף מצמצם את הפרש הפוטנציאלים ביניהם.'],
  [592,'reviewBond','equal','אותו פוטנציאל בשתי הנקודות','בדוגמה האידאלית המתח ביניהן אפס. ביחס לנקודה אחרת עדיין עלול להיות מתח מסוכן.',math`U_{AB}=50-50=0\,\mathrm{V}`],
  [603,'reviewBond','equal','הגנות שמשלימות זו את זו','השוואת פוטנציאלים מצמצמת מתח מגע. עדיין צריך אמצעי ניתוק מתאים.'],

  [612,'earth','ttReview','מסלול לולאת התקלה','מתחילים בשנאי ועוקבים אחרי הפאזה דרך הלוח עד לנקודת התקלה במכונה.'],
  [630,'earth','ttReview','מהמעטפת בחזרה לשנאי','מוליך ההגנה, אלקטרודת המתקן, האדמה והארקת השיטה משלימים את הדרך חזרה.'],
  [642,'earth','ttReview','עכבת הלולאה כולה','במתח נתון, ככל שעכבת המסלול קטנה, זרם התקלה הצפוי גדל.',math`I_f=\frac{U_0}{|Z_s|}`],
  [655,'reviewPanel','surge','מאיפה קיבלנו 230 אמפר?','בדוגמה המספרית מניחים עכבת לולאה של אוהם אחד ומתח של 230 וולט.',math`I_f=\frac{230}{1}=230\,\mathrm{A}`],

  [673,'reviewTrip','pair','שני מנגנונים במפסק','במפסק תרמי־מגנטי כל מנגנון יכול לשחרר את המגעים ולנתק את המעגל.'],
  [683,'reviewTrip','heat','המנגנון התרמי','בעומס יתר ממושך פס דו־מתכתי מתחמם ומתכופף. הכיפוף מפעיל את מנגנון הניתוק.'],
  [692,'reviewTrip','magnet','המנגנון המגנטי','זרם גבוה דיו מפעיל את האלקטרומגנט במהירות. הסף תלוי באופיין של המפסק.'],
  [702,'reviewTrip','low','ומה אם עכבת הלולאה גבוהה?','זרם התקלה עלול להיות קטן מכדי להפעיל את המנגנון המגנטי. הניתוק עלול להתעכב.'],
  [721,'reviewTrip','small','אמפר מול מיליאמפר','זרם מסוכן לאדם עשוי להיות אלפית מהזרם הנקוב של המא״ז בדוגמה.',math`20\,\mathrm{mA}=0.02\,\mathrm{A}`],

  [740,'rcd','balance:10:10','מה בודק מפסק הפחת?','במעגל חד־מופעי הפחת משווה בין הזרם שיוצא בפאזה לזרם שחוזר באפס.'],
  [758,'rcd','balance:10:10','עשרה אמפר לכל כיוון','כאשר הזרמים שווים בכיוונים מנוגדים, השדות בליבה מתקזזים. אין זרם שיורי.'],
  [771,'rcd','leak:10:9.97','חלק מהזרם חוזר בדרך אחרת','דרך החיישן יוצאים עשרה אמפר וחוזרים רק 9.97 אמפר. מה גודל ההפרש?',math`I_\Delta=10-9.97=0.03\,\mathrm{A}`],
  [788,'rcd','trip:10:9.97','ההפרש מפעיל את הפחת','בדוגמה זרם שיורי של 30 מיליאמפר מפעיל את הניתוק ומקצר את משך החשיפה.',math`0.03\,\mathrm{A}=30\,\mathrm{mA}`],
  [798,'rcd','trip:10:9.97','דיוק · רגישות הפחת וזמן הניתוק','אין זמן ניתוק קבוע של 30 מילישניות. הזמן תלוי בסוג הפחת ובגודל הזרם השיורי.',math`I_{\Delta n}=30\,\mathrm{mA}`],
  [810,'rcd','touch','מתי הפחת עלול לא לנתק?','במגע בין פאזה לאפס כל הזרם עלול לחזור דרך החיישן. פחת רגיל גם אינו מגן מזרם יתר.'],

  [826,'earth','tt','איך ההגנות עובדות יחד?','הארקה, השוואת פוטנציאלים ואמצעי ניתוק משלימים זה את זה.'],
  [841,'earth','tt','שלוש שאלות לבדיקת ההבנה','היכן התקלה? באיזו דרך הזרם חוזר למקור? איזה אמצעי אמור לנתק את המעגל?'],

  [861,'reviewPanel','ready','מה המפסק יודע על הסביבה?','מנגנוני ההגנה שתיארנו מגיבים לתנאים חשמליים מוגדרים. הם אינם מזהים מי נוגע במכשיר.'],
  [884,'reviewSmart','sensor','מחשבה לעתיד','דמיינו בית שבו חיישנים מדווחים ללוח גם על תנאי הסביבה, למשל רטיבות.'],
  [900,'reviewSmart','sensor','האם אפשר להתריע מראש?','הקשר בין מידע מחיישנים לחיזוי סכנה הוא רעיון לדיון בלבד. הגנות החשמל עדיין נדרשות.'],
  [923,'reviewPanel','trip','חזרה למפסק שבפתיחה','כשהמפסק מנתק, חזרו למסלול הזרם ושאלו מה השתנה במעגל ואיזו הגנה זיהתה את השינוי.'],
  [944,'reviewPanel','trip','המבט הבא בלוח החשמל','מאחורי כל ניתוק עומד עיקרון פיזיקלי. גם בבית חכם חשוב להבין איזה זרם מפעיל כל הגנה.']
];

// Illustrations are pure functions of the recording's clock. All meter
// movements are qualitative unless a value is given in the example.
const teal='#54efda', amber='#ffbf56', coral='#ff8063', ink='#091827',
  white='#f3fafc', silver='#bad2df', steel='#577588', dark='#213d52';
const clamp=n=>Math.min(1,Math.max(0,n));
const r=n=>Math.round(n*10)/10;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
const line=(d,c,w=4,attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none" ${attrs}/>`;
const shape=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const box=(x,y,w,h,b,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}"/>`;
const disc=(x,y,b,c)=>`<circle cx="${x}" cy="${y}" r="${b}" fill="${c}"/>`;
const label=(x,y,s,c=white,n=32)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-size="${n}" font-weight="700" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}">${s}</text>`;
const draw=(d,t,c,w=6)=>line(d,c,w,`pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-clamp(t)}"`);
const dash=(d,t,c,w=4)=>line(d,c,w,`stroke-dasharray="5 23" stroke-dashoffset="${-r(28*t)}"`);
const pulse=t=>r(6+3*Math.sin(2.6*t));
const bolt=(x,y)=>disc(x,y,13,ink)+disc(x,y,11,silver)+line(`M${x-5} ${y+5}l10 -10`,steel,4);

// The three-pole breaker is also used in lesson 8. Cache both resting poses.
const closed=breaker(0,'review'), opened=breaker(1,'review');
function panel(p,t){
  const u=p==='trip'?clamp((t-1.2)*2):0, live=p!=='ready';
  const magnitude=live?(1-u)*(p==='surge'?clamp(t/.8):1):0;
  const color=u===1?teal:live?coral:silver;
  const lever=u===0?closed:u===1?opened:breaker(u,'review');
  const rot=r(-63+126*magnitude);
  return box(18,19,308,390,24,dark)+box(26,27,292,374,19,'#122b3e')
    +repeat(3,i=>line(`M${100+i*71} 27v75M${88+i*71} 304v96`,['#ac6746','#c48855','#a95b35'][i],17))
    +group(16,28,lever)
    +label(517,73,live?'זרם התקלה':'מפסק זרם',silver)
    +line('M377 208A151 151 0 0 1 657 208',dark,30)
    +repeat(15,i=>`<g transform="rotate(${-63+i*9} 517 265)">${line('M517 100V119',i>11?coral:steel,i%2?3:5)}</g>`)
    +`<g transform="rotate(${rot} 517 265)">${shape('M508 267L517 128L526 267Z',color)}</g>`
    +disc(517,265,17,steel)+disc(517,265,9,color)
    +label(517,338,live?u===1?'0 A':magnitude===1?'230 A':'…':'מוכן לפעולה',color,live?51:34)
    +label(517,389,u===1?'המגעים נפתחו':live?'דוגמה לחישוב':'המגעים סגורים',silver,29);
}

function body(p,t){
  const route='M37 95L99 148L149 116Q181 104 221 142L224 228L255 360L278 393';
  const pulseColor=p==='heart'||p==='hand'?coral:amber;
  const focus=p==='heart'?[206,143]:p==='hand'?[50,95]:null;
  const fig=shape('M139 113Q181 87 229 113L217 210L236 249H144L156 210Z','#36586b')
    +line('M184 77V120M151 130L97 157L54 94M221 130L286 177L304 242','#36586b',36)
    +line('M165 230L151 300L141 372M213 230L238 300L255 372','#36586b',46)
    +line('M141 376H115M255 376H280','#36586b',33)
    +disc(184,57,38,'#7096ac')+disc(54,93,20,'#7096ac')+disc(304,241,20,'#7096ac')
    +line('M75 395H320',steel,5)+line('M32 37V130',steel,9)
    +shape('M207 164C155 127 193 108 207 130C223 104 254 131 207 164Z',p==='heart'?coral:'#b65d52')
    +line(route,ink,12)+draw(route,p==='path'?t/3:1,pulseColor,7)
    +(p==='path'&&t<3?'':dash(route,t,white))
    +disc(37,95,8,pulseColor)+disc(278,393,8,pulseColor)
    +(focus?`<circle cx="${focus[0]}" cy="${focus[1]}" r="${26+pulse(t)}" fill="none" stroke="${coral}" stroke-width="4"/>`:'');
  if (['dry','wet'].includes(p)){
    // Two relative bars, reciprocal lengths at a constant voltage. These
    // illustrate the direction of the change, not a body resistance model.
    const a=p==='dry'?1:1-.5*clamp(t/3);
    const bar=(y,name,k,c)=>label(525,y,name,c)+box(378,y+19,294,28,12,dark)+box(378,y+19,r(294*k),28,12,c);
    return fig+label(525,70,'מתח מגע קבוע')
      +bar(147,'התנגדות הגוף',a,amber)+bar(260,'הזרם בגוף',.5/a,coral)
      +label(525,382,p==='dry'?'עור יבש':'רטיבות במגע',silver);
  }
  if (['ohm','value'].includes(p)){
    const given=p==='value';
    return fig+label(524,59,'מודל חישוב פשוט',silver)
      +line('M406 120H640M406 333H640M436 120V178L422 190L450 207L422 224L450 241L436 255V333',amber,6)
      +disc(436,120,9,amber)+disc(436,333,9,amber)
      +label(532,109,'50 V',amber,36)+label(555,228,given?'2,500 Ω':'R',white,36)
      +line('M661 150v146m-12 -14l12 14l12 -14',silver)
      +label(523,391,given?'20 mA':'I = ?',coral,42);
  }
  const index=['factors','current','time','path','heart','hand'].indexOf(p);
  const k=Math.min(3,index);
  return fig+repeat(3,i=>{
    const y=100+118*i, c=!k||k===i+1?teal:steel;
    let icon='';
    if(i===0) icon=line('M-30 0Q-15 -40 0 0T30 0',c,5);
    if(i===1) icon=disc(0,0,27,c)+disc(0,0,22,ink)+line('M0 -16V0H10',c,4,`transform="rotate(${r(k===2?t*44:36)} 0 0)"`);
    if(i===2) icon=line('M-21 -16L0 10L21 -16',c,5)+disc(-21,-16,7,c)+disc(21,-16,7,c);
    return group(415,y,icon)+label(574,y+9,['גודל הזרם','משך המגע','מסלול הזרם'][i],c,33);
  });
}

function cars(p,t){
  const stop=p==='stop', spread=stop?clamp(t/3)*167:0;
  const car=(x,y,c)=>group(r(x),y,
    box(-48,-34,28,68,8,ink)+box(22,-34,28,68,8,ink)
    +box(-65,-29,130,58,15,c)+box(-39,-27,75,54,13,'#203749')
    +shape('M-28 -18H13L20 -23L29 -23L33 -18V18L26 22L13 18H-28Z','#7194a8')
    +box(-27,-21,44,42,5,c)+box(54,-21,8,12,4,white)+box(54,9,8,12,4,white)
    +box(-62,-19,6,10,3,coral)+box(-62,9,6,10,3,coral));
  const a=295+spread,b=295-spread;
  return box(22,37,676,248,16,'#244154')
    +line('M46 57H675M46 265H675',steel)
    +line('M46 161H675',silver,5,`stroke-dasharray="30 28" stroke-dashoffset="${stop?-r(spread):r(-112*t)}"`)
    +car(a,109,teal)+car(b,212,amber)
    +line(`M${r(a+75)} 109h56l-14 -14m14 14l-14 14`,teal)
    +(stop?'':line(`M${b+75} 212h56l-14 -14m14 14l-14 14`,amber))
    +label(94,120,'100',white,36)+label(172,120,'קמ״ש',silver,28)
    +label(545,223,stop?'0':'100',white,36)+label(623,223,'קמ״ש',silver,28)
    +label(360,338,'הפרש המהירויות',silver)
    +label(360,397,stop?'100 − 0 = 100 km/h':'100 − 100 = 0 km/h',stop?amber:teal,39);
}

function bond(p,t){
  const joined=p!=='delta', equal=p==='equal', bar=p==='bar';
  const pipe=(x,letter)=>group(x,0,
    line('M0 233V114Q0 87 26 87H62',steel,37)
    +line('M-4 233V113Q-4 83 23 83H62',silver,17)
    +line('M-8 233V113Q-8 79 23 79H62',white,5)
    +box(53,63,17,47,4,steel)+box(54,70,15,14,2,silver)
    +box(-27,161,54,32,4,'#bd743e')+box(-27,162,54,9,3,'#ffc882')
    +disc(0,177,10,dark)+disc(0,177,7,amber)
    +label(0,51,letter,white,35));
  const copper=box(72,301,570,54,8,'#8a4228')+box(72,299,570,45,6,'#df8546')
    +box(72,300,570,8,4,'#ffca82')+repeat(6,i=>bolt(110+100*i,322));
  const wires='M110 177V317M610 177V317';
  const meter=line('M111 177L204 177L238 132H312M610 177L516 177L481 132H408',silver,4)
    +disc(360,132,66,steel)+disc(360,132,58,ink)
    +label(360,143,equal?'0 V':'ΔV',equal?teal:coral,38)
    +label(360,239,equal?'הפרש אפס':'הפרש פוטנציאלים',equal?teal:coral,30);
  return pipe(110,'A')+pipe(610,'B')
    +(joined?line(wires,'#399f87',14)+line(wires,'#f7db6b',6,`stroke-dasharray="12 12"`):'')
    +(bar?'':meter)
    +(equal?label(221,51,'50 V',teal,32)+label(501,51,'50 V',teal,32):'')
    +(joined?copper+draw('M110 177V322H610V177',t/3,teal,4)+label(360,403,'פס השוואת פוטנציאלים',silver)
      :line('M110 277H610',steel,4,`stroke-dasharray="8 16"`)
      +draw('M110 277H610',t/3,coral,4)+line('M126 261L110 277L126 293M594 261L610 277L594 293',coral,4)
      +label(360,366,'שתי נקודות מגע',silver));
}

function trip(p,t){
  if(p==='small'){
    // Same linear scale. A pointer makes the 1/1000 mark visible on mobile.
    const tiny=r(600/1000);
    return label(360,56,'הזרם הנקוב של המא״ז',silver)
      +box(60,83,600,40,6,dark)+box(60,83,600*clamp(t/1.2),40,6,teal)
      +label(360,168,'20 A',teal,38)
      +label(360,255,'הזרם בגוף בדוגמה',silver)
      +box(60,282,600,40,6,dark)+box(60,282,tiny,40,0,coral)
      +line('M60 334V377H240M52 345L60 334L68 345',coral,4)
      +label(360,388,'0.02 A',coral,38);
  }
  const heat=p==='heat', mag=p==='magnet', low=p==='low';
  const bend=heat?clamp(t/4):0, plunger=mag?clamp(t/.7):0;
  const kick=clamp((Math.max(bend,plunger)-.84)/.16);
  const tint=heat?amber:mag?teal:low?coral:silver;
  const swing=`M312 125L${r(410-kick*26)} ${r(125-kick*68)}`;
  const strip=`M100 277Q95 187 ${r(115+70*bend)} 150`;
  const rod=r(-23*plunger);
  return label(360,44,kick===1?'המגעים נפתחו':'המגעים סגורים',kick===1?teal:white)
    +line('M90 125H312M410 125H630',steel,10)+line(swing,tint,8)
    +disc(312,125,11,silver)+disc(410,125,11,silver)
    +line('M190 237L359 191L487 236',steel,5,`stroke-dasharray="8 10"`)
    +line('M359 190V145',steel,4,`stroke-dasharray="8 10"`)
    +disc(359,190,10,steel)
    +box(75,270,69,17,4,steel)+line(strip,heat?coral:steel,20)
    +line(strip,heat?amber:silver,9,`transform="translate(5 0)"`)
    +box(174,152,24,90,5,'#5a8199')
    +box(507+rod,199,169,30,7,silver)
    +box(484,179,16,69,5,steel)
    +repeat(7,i=>line(`M${533+i*17} 181l13 65`,mag?amber:'#a9653f',11))
    +label(143,330,'פס דו־מתכתי',heat?amber:silver,29)+label(576,330,'אלקטרומגנט',mag?teal:silver,29)
    +label(360,396,low?'מתחת לסף המגנטי':heat?'התחממות וכיפוף':mag?'תנועת הליבה':'שתי דרכים לניתוק',tint,30);
}

function smart(t){
  const path='M172 206H472V161H537';
  return line('M53 174L350 30L663 174M91 157V359H632V157',steel,11)
    +line('M344 76V168M344 249V359M344 275H632',dark,6)
    +line(path,dark,8)+dash(path,t,teal,7)
    +disc(172,206,57,dark)
    +shape('M172 162C153 187 143 197 143 214A29 29 0 0 0 201 214C201 198 190 185 172 162Z','#72bcf5')
    +line('M155 210q-1 14 14 18',white,5)
    +label(202,316,'חיישן לחות',silver)
    +disc(350,206,42,ink)+disc(350,206,37,teal)+disc(350,206,33,ink)+label(350,220,'?',teal,44)
    +box(516,131,101,122,8,silver)+box(526,144,81,97,4,dark)
    +repeat(3,i=>box(531+25*i,153,19,76,3,white)+box(532+25*i,170,17,23,3,amber))
    +label(492,325,'לוח חשמל',silver)+label(360,409,'רעיון לדיון',teal,29);
}

export function extra(kind,phase,t){
  switch(kind){
    case 'reviewPanel': return panel(phase,t);
    case 'reviewBody': return body(phase,t);
    case 'reviewCars': return cars(phase,t);
    case 'reviewBond': return bond(phase,t);
    case 'reviewTrip': return trip(phase,t);
    case 'reviewSmart': return smart(t);
  }
}
