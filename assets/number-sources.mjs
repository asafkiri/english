import { springB21Guide } from './number-sources/spring-b-2021.mjs?v=shok21';
import { summerA18Guide } from './number-sources/summer-a-2018.mjs?v=mahat13';
import { summerBGuide } from './number-sources/summer-b-2025.mjs?v=coil7earth';
import { summerAGuide } from './number-sources/summer-a-2025.mjs?v=court8live';
import { springBGuide } from './number-sources/spring-b-2025.mjs?v=ct7b';
import { springGuide } from './number-sources/spring-2025.mjs?v=rsolar9';

// Both versions use the same circuit. Keep each edition's displayed precision
// while retaining the intermediate values needed to reproduce its results.
const page3 = 'נוסחאון מה״ט, פברואר 2026, עמ׳ 3';
const page4 = 'נוסחאון מה״ט, פברואר 2026, עמ׳ 4';
const page6 = 'נוסחאון מה״ט, פברואר 2026, עמ׳ 6';
const given = 'השאלה המקורית · עמ׳ 6';
const angles = ['0°', '−120°', '+120°'];
const z = ['2.5 + j3.5', '0.75 + j1.6', '5.5 − j6.3'];
const currents = ['31.2081 − j43.6914', '−130.2170 + j11.1296', '−27.0959 + j5.3265'];
const conjugates = ['31.2081 + j43.6914', '−130.2170 − j11.1296', '−27.0959 − j5.3265'];
const powers = ['7.207 + j10.090', '12.810 + j27.329', '4.194 − j4.804'];
const sub = ['₁','₂','₃'];

export function explanations(reform) {
  const p = reform ? '24.2115' : '24.212', q = reform ? '32.6145' : '32.615';
  const angle = reform ? '53.41' : '53.411';
  const sum = reform ? '−126.105 − j27.235' : '−126.1047 − j27.2353';
  const rounding = reform ? 'שומרים במחשבון את הספרות המלאות של כל ענף עד לסיום החיבור. חיבור המספרים המעוגלים על המסך עשוי לתת הפרש קטן.' : 'שומרים במחשבון את הערכים המלאים של הענפים ומעגלים רק את הסכום. לכן מוצגות כאן ספרות נוספות של ערכי הביניים.';
  const cards = {};
  const add = (id, label, source, why, lines = [], links = [], crop) => {
    cards[id] = { label, source, why, lines, links, crop };
  };
  add('line','400 V',given,'בשורה הראשונה נתון המתח הנקוב של הרשת. זה המתח בין שתי פאזות. כדי למצוא את המתח בין פאזה לאפס נחלק בשורש שלוש.',[],[], 'line');
  add('root','√3',page3,'שני מתחי מופע שווים בגודלם ומופרדים ב־120°. המתח בין הפאזות הוא ההפרש הווקטורי שלהם. לכן גודלו פי שורש שלוש ממתח המופע. כאן מחפשים מתח מופע ולכן מחלקים.',
    ['U_L = √3 × U_ph','U_ph = U_L ÷ √3'],['angles']);
  add('phase','230.94 V','סעיף ב׳ · מתח מופע','כל עומס מחובר בין פאזה לאפס. כשהאפס מחובר, מחלקים את המתח שבין הפאזות בשורש שלוש. בכל שלושת הענפים מתקבל אותו גודל מתח, בזוויות שונות.',
    ['U_ph = U_L ÷ √3','400 ÷ √3 ≈ 230.9401077 V ≈ 230.9401 V'],['line','root']);
  add('openA','230.94 V','סעיף ד׳ · נתק בנקודה A','הנתק מנתק את הענף הראשון בלבד. הענף השני עדיין מחובר בין הפאזה השנייה לאפס ולכן נשאר עליו מתח המופע.',
    ['|U₂| = 400 ÷ √3 ≈ 230.94 V'],['phase'],'openA');
  add('angles','0°, −120°, +120°',page3,'מחלקים סיבוב שלם לשלושה חלקים שווים. בוחרים את הפאזה הראשונה ככיוון הייחוס. בסדר המופעים שבפתרון השנייה מפגרת ב־120° והשלישית מקדימה ב־120°.',
    ['360° ÷ 3 = 120°','−240° + 360° = +120°']);
  add('halfTurn','180°','סעיף ב׳ · כיוון הזרם','היפוך חץ הייחוס מכפיל את הזרם במינוס אחת. זה מסובב את הווקטור בחצי סיבוב ושומר על הגודל שלו.',['−167.81° + 180° = 12.19°'],['neutral']);
  add('earth','0.5 Ω',given,'זה הערך של הארקת היסוד בצד ימין של האיור. בסעיף א׳ משווים את האלקטרודה המקומית לבדה לגבול המותר. שתי ההארקות קיבלו במקרה אותו ערך.',[],[],'earth');
  add('sourceEarth','0.5 Ω',given,'בצד שמאל מסומנת הארקת השיטה של השנאי. בצד ימין מופיעה הארקה נפרדת של המתקן, ולה אותו ערך.',[],['earth'],'sourceEarth');
  add('limit','5 Ω','ספר חוק ותקנות החשמל · עמ׳ 141','בתקנות הארקות ואמצעי הגנה בפני חישמול, תקנה 49(1), נקבע הגבול להתנגדות האלקטרודה המקומית כלפי המסה הכללית של האדמה בשיטת TT. תקנה 49(2) דורשת גם בדיקת עכבת לולאת התקלה לפי תקנה 42.',
    ['R_A ≤ 5 Ω','0.5 Ω < 5 Ω'],['earth']);
  if (reform) add('kilo','1,000','סעיף ג׳ · המרת יחידות','מכפלת וולט באמפר נותנת וולט־אמפר. כדי להציג את התוצאה בקילו־וולט־אמפר מחלקים באלף. אפשר לחלק כבר את המתח לפני הכפל.',
    ['1 kVA = 1,000 VA','230.94 V ÷ 1,000 = 0.23094 kV']);
  else add('kilo','1,000','סעיף ג׳ · המרת יחידות','מכפלה של וולט באמפר מתקבלת בוולט־אמפר. מחלקים את הסכום באלף. שורות המחשבון מראות גם את ההמרה לכל ענף בנפרד לשם בדיקה.',
    ['1 kVA = 1,000 VA','1 kW = 1,000 W','1 kvar = 1,000 var']);
  for (let i=0; i<3; i++) {
    const n = sub[i], branch = i+1;
    const fullCurrent = ['31.20812266 − j43.69137172','−130.21698651 + j11.12957122','−27.09587212 + j5.32654648'][i];
    const fullConjugate = fullCurrent.replace(/[−+] j/,sign=>sign==='− j'?'+ j':'− j');
    const voltAmperes = ['7207.20721 + j10090.09009','12810.24820 + j27328.52949','4194.07111 − j4804.11782'][i];
    const intermediate = ['31.208123 − j43.691372','−130.216987 + j11.129571','−27.095872 + j5.326546'][i];
    const current = reform ? intermediate : currents[i];
    const conjugate = reform ? ['31.208123 + j43.691372','−130.216987 − j11.129571','−27.095872 − j5.326546'][i] : conjugates[i];
    const power = reform ? ['7.207207 + j10.090090','12.810248 + j27.328529','4.194071 − j4.804118'][i] : powers[i];
    const voltage = '(400 ÷ √3)';
    add('z'+i,'Z'+n+' = '+z[i]+' Ω',given+' · שורה '+branch+' בטבלה',
      'מעתיקים את שני החלקים מאותה שורה. המספר הראשון הוא ההתנגדות. המקדם של j הוא ההיגב. '+(i===2?'כאן סימן המינוס מציין עומס קיבולי.':'כאן סימן הפלוס מציין עומס השראי.')+' במחשבון מקלידים i במקום j.',[],[],'z'+i);
    add('i'+i,'I'+n+' ≈ '+current+' A','סעיף ב׳ · זרם בענף '+branch,
      'לפי חוק אוהם מחלקים את מתח המופע בעכבה מאותה שורה בטבלה. שני המספרים בתוצאה הם החלק הממשי והחלק המדומה של אותו זרם.'+(reform?' מציבים את המנה 400 חלקי שורש שלוש ושומרים את הזרם המלא במחשבון לפני עיגול.':''),
      ['I'+n+' = U'+n+' ÷ Z'+n,'('+voltage+' ∠ '+angles[i]+')','÷ ('+z[i]+')',
        'I'+n+' ≈ '+fullCurrent+' A',...(!reform ? ['≈ '+intermediate+' A'] : []),
        'I'+n+' ≈ '+current+' A'],['phase','angles','z'+i]);
    add('conj'+i,'I'+n+'* ≈ '+conjugate+' A','סעיף ג׳ · הצמוד של הזרם',
      'הזרם מגיע מסעיף ב׳. בחישוב ההספק משתמשים בצמוד שלו, ולכן הופכים רק את סימן החלק המדומה. אם משתמשים בפעולת הצמוד במחשבון, מזינים את הזרם המקורי כדי לא להפוך פעמיים.'+(reform?' מפעילים את הצמוד על ערך הזרם השמור לפני עיגול. שש הספרות כאן הן לתצוגה.':''),
      ['I'+n+' ≈ '+current+' A','I'+n+'* ≈ '+conjugate+' A',
        'I'+n+'* ≈ '+fullConjugate+' A'],['i'+i]);
    if (reform) add('s'+i,'S'+n+' ≈ '+power+' kVA',page6+' · הספק ענף '+branch,
      'כופלים את מתח הענף בצמוד של הזרם ומחלקים באלף. המספר הראשון הוא ההספק הפעיל בקילוואט. המקדם של j הוא ההספק התגובתי בקילו־ואר.'+(i===2?' הסימן השלילי בענף הקיבולי מקטין את הסכום התגובתי.':'') + ' מתח המופע מחושב כ־400 חלקי שורש שלוש. את הצמוד ואת ההספק מחשבים מן הערכים השמורים לפני עיגול. conj מסמן את פעולת הצמוד.',
      ['S = U × I*','U'+n+' = ('+voltage+' ∠ '+angles[i]+') V','I'+n+'* = conj(U'+n+' ÷ Z'+n+')','S'+n+' ≈ ('+voltAmperes+') VA','≈ ('+power+') kVA'],['phase','angles','conj'+i,'kilo']);
    else add('s'+i,'S'+n+' ≈ '+power+' kVA',page6+' · הספק ענף '+branch,
      'כופלים את מתח המופע בצמוד הזרם השמור. הרכיב הממשי בוואט והמקדם של j בוואר. לשם בדיקה ממירים גם את הענף לקילו־וולט־אמפר.'+(i===2?' הרכיב העיוור שלילי כי העומס קיבולי.':''),
      ['S = U × I*','S'+n+' ≈ ('+voltage+' ∠ '+angles[i]+')','× ('+fullConjugate+')','≈ ('+voltAmperes+') VA','≈ ('+power+') kVA'],['phase','angles','conj'+i,'kilo']);
  }
  add('sum','Iₙ','סעיף ב׳ · חיבור הזרמים','בכיוון החזרה לשנאי מחברים את שלושת הזרמים עם הסימנים. מחברים ממשי עם ממשי ומדומה עם מדומה. '+rounding,
    reform ? ['Iₙ = I₁ + I₂ + I₃','31.208123 − 130.216987 − 27.095872','≈ −126.104736 ≈ −126.1047','≈ −126.105','−43.691372 + 11.129571 + 5.326546','≈ −27.235254 ≈ −27.2353','≈ −27.235','Iₙ ≈ '+sum+' A'] :
    ['Iₙ = I₁ + I₂ + I₃','31.208123 − 130.216987 − 27.095872','≈ −126.104736','−43.691372 + 11.129571 + 5.326546','≈ −27.235254','Iₙ ≈ '+sum+' A'],['i0','i1','i2']);
  add('neutral','129.01 ∠ −167.81° A','סעיף ב׳ · גודל וזווית','זה אותו זרם בשתי צורות כתיבה. במחשבון במצב מרוכבים ומעלות ממירים את הסכום להצגה עם זווית. המספר הראשון הוא הגודל באמפר והשני הוא הכיוון ביחס לפאזה הראשונה.',
    ['Iₙ ≈ '+sum+' A','SHIFT → 2 → 3 → =','Iₙ ≈ 129.01 ∠ −167.81° A'],['sum','angles']);
  add('p',p+' kW','סעיף ג׳ · ההספק הפעיל','לוקחים מכל ענף את החלק הממשי של ההספק ומחברים. '+rounding,
    reform ? ['P = P₁ + P₂ + P₃','P ≈ 7.207207 + 12.810248 + 4.194071','≈ 24.211526514 kW','≈ 24.211527 kW ≈ 24.21153 kW','P ≈ '+p+' kW'] :
    ['P = P₁ + P₂ + P₃','≈ (7207.20721 + 12810.24820','+ 4194.07111) W','≈ 24.211526514 kW','≈ 24.211527 kW ≈ 24.21153 kW','P ≈ '+p+' kW'],['s0','s1','s2']);
  add('q',q+' kvar','סעיף ג׳ · ההספק התגובתי','מחברים את המקדמים של j. הענף השלישי קיבולי, ולכן מחסרים את התרומה שלו. '+rounding,
    reform ? ['Q = Q₁ + Q₂ + Q₃','Q ≈ 10.090090 + 27.328529 − 4.804118','≈ 32.614502 kvar ≈ 32.61450 kvar','Q ≈ '+q+' kvar'] :
    ['Q = Q₁ + Q₂ + Q₃','≈ (10090.09009 + 27328.52949','− 4804.11782) var','≈ 32.614501765 kvar','≈ 32.614502 kvar ≈ 32.61450 kvar','Q ≈ '+q+' kvar'],['s0','s1','s2']);
  add('total','40.619 kVA','סעיף ג׳ · גודל ההספק הכולל','מציבים את ההספק הפעיל והתגובתי במשולש ההספקים. היתר הוא גודל ההספק המרוכב. במחשבון אפשר לקבל יחד את הגודל ואת הזווית במעלות.',
    reform?['P ≈ '+p+' kW, Q ≈ '+q+' kvar','|S| = √(P² + Q²)','√(24.211526514² + 32.614501765²)','≈ 40.619007146 kVA','24.211527 + 32.614502i','SHIFT → 2 → 3 → =','40.619 ∠ 53.411° kVA','≈ 40.619 ∠ '+angle+'° kVA']:
    ['P ≈ '+p+' kW, Q ≈ '+q+' kvar','|S| = √(P² + Q²)','משתמשים בערכים השמורים לפני עיגול','√(24.2115265143² + 32.6145017651²)','≈ 40.619007146 kVA','24.2115265143 + 32.6145017651i','SHIFT → 2 → 3 → =','40.619 ∠ '+angle+'° kVA'],['p','q']);
  add('pf','0.596',page6+' · מקדם ההספק','מחלקים את ההספק הפעיל בגודל ההספק הכולל. היחידות מצטמצמות. התוצאה בין אפס לאחד, וההספק התגובתי החיובי מציין אופי השראי.',
    ['S = (P ÷ cos φ) ∠ φ°','  = (Q ÷ sin φ) ∠ φ°','|S| = P ÷ cos φ','cos φ = P ÷ |S|','≈ 24.211526514 ÷ 40.619007146','≈ 0.596063966… ≈ 0.596'],['p','total']);
  add('openB','0 A','סעיף ה׳ · נתק בנקודה B','מוליך האפס פתוח ולכן אין בו זרם. בהנחת השאלה אין זליגה. הזרמים בשלוש הפאזות משתנים וסכומם כעת אפס. לכן גם זרם ההפרש אפס. הזרם בכל פאזה יכול להיות שונה מאפס.',
    ['Iₙ = 0 A','I₁ + I₂ + I₃ = 0','IΔ = 0 A'],[],'openB');
  if (reform) {
    add('y','ΣY',page4,'הופכים כל עכבה כדי לקבל מתירות בסימנס. מחברים את שלוש התוצאות עם הסימנים ומעגלים בסוף.',
      ['Y = 1 ÷ Z','Y₁ ≈ 0.13514 − j0.18919','Y₂ ≈ 0.24019 − j0.51241','Y₃ ≈ 0.07864 + j0.09008','ΣY ≈ 0.45397 − j0.61152 S'],['z0','z1','z2']);
    add('shift','Uₙ',page4,'כשהאפס נפתח, נקודת הכוכב צפה. לפי משפט מילמן מחלקים את סכום מתחי המקור חלקי העכבות בסכום המתירויות. המונה שווה מספרית לסכום שחישבנו לפני הנתק בסעיף ב׳. במוליך המנותק עצמו אין זרם.',
      ['Uₙ = Σ(U ÷ Z) ÷ ΣY','≈ (−126.105 − j27.235) ÷','(0.45397 − j0.61152)','Uₙ ≈ −69.98 − j154.26 V'],['sum','y']);
    ['338.2','64.5','357.2'].forEach((v,i)=>add('float'+i,v+' V','סעיף ה׳ · מתח על עומס '+(i+1),
      'מחסרים ממתח הפאזה את מתח נקודת הכוכב הצפה. מבצעים את החיסור במספרים מרוכבים ואז לוקחים את הגודל בוולטים.',
      ['U'+sub[i]+' ≈ 230.94 ∠ '+angles[i]+' V','Uₙ ≈ −69.98 − j154.26 V','|U'+sub[i]+' − Uₙ| ≈ '+v+' V'],['phase','angles','shift']));
  }
  {
    add('yFull','ΣY',page4+' · המכנה במשפט מילמן','מחלקים אחד בכל עכבה שלמה בסוגריים. כל מנה היא מתירות בסימנס. מחברים את שלוש המתירויות עם הסימנים המקוריים.',
      ['ΣY = 1 ÷ Z₁ + 1 ÷ Z₂ + 1 ÷ Z₃',...z.map((v,i)=>(i?'+ ':'')+'1 ÷ ('+v+')'),'≈ (0.453966 − j0.611522) S'],['z0','z1','z2']);
    add('displace','Uₙ',page4+' · מתח הכוכב הצף','אחרי הנתק מחלקים את המונה של מילמן בסכום המתירויות. במונה מופיעות אותן מנות שחושבו לפני הנתק. במוליך המנותק אין זרם.',
      ['M = U₁ ÷ Z₁ + U₂ ÷ Z₂ + U₃ ÷ Z₃','ΣY = 1 ÷ Z₁ + 1 ÷ Z₂ + 1 ÷ Z₃','Uₙ = M ÷ ΣY','≈ (−126.104736 − j27.235254)','÷ (0.453966 − j0.611522)','≈ (−69.98142 − j154.26355) V'],['sum','yFull']);
    add('rectPhase','מתחי המקור',page3+' · ייחוס למופע הראשון','כל מתח מקור נשמר גם לאחר הנתק. כדי לחסר את מתח הכוכב עוברים תחילה לצורה מלבנית.',
      ['U₁ ≈ 230.94011 V','U₂ = (400 ÷ √3) ∠ −120°','SHIFT → 2 → 4 → =','U₂ ≈ (−115.47005 − j200) V','U₃ ≈ (−115.47005 + j200) V'],['phase','angles']);
    const sourceV = ['230.94011','−115.47005 − j200','−115.47005 + j200'];
    const loadV = ['300.92153 + j154.26355','−45.48863 − j45.73645','−45.48863 + j354.26355'];
    const loadI = ['69.8501 − j36.0847','−34.3618 + j12.3233','−35.4882 + j23.7614'];
    ['338.16','64.51','357.17'].forEach((m,i)=>{
      const n=sub[i];
      add('v'+i,m+' V',page4+' · המונה בשורת זרם '+(i+1),'מחסרים ממתח המקור את מתח הכוכב כולו. המספר הראשון בתצוגה הקוטבית הוא גודל המתח על העומס.',
        ['U′'+n+' = U'+n+' − Uₙ','≈ ('+sourceV[i]+')','− (−69.98142 − j154.26355)','≈ ('+loadV[i]+') V','SHIFT → 2 → 3 → =','|U′'+n+'| ≈ '+m+' V'],['rectPhase','displace']);
      add('shiftI'+i,'I′'+n,page4+' · שורת זרם '+(i+1),'כעת המתח בנקודת הכוכב שונה מאפס. מחלקים בעכבה את המתח המרוכב שעל העומס. בהיעדר זליגה סכום שלושת הזרמים החדשים הוא אפס.',
        ['I′'+n+' = (U'+n+' − Uₙ) ÷ Z'+n,'≈ ('+loadV[i]+')','÷ ('+z[i]+')','≈ ('+loadI[i]+') A'],['v'+i,'z'+i,'openB']);
    });
  }
  return cards;
}

// Coordinates in the existing exam scan at width 800. Only the top margin
// differs between the two editions. Each inset uses that edition's own scan.
function inset(scan, key, reform) {
  const offset = reform ? 30 : 0;
  const crops = {
    line: [[22,61,425,45],[45,70,56,27]],
    earth: [[465,446,246,100],[548,479,117,51]],
    sourceEarth: [[177,448,239,95],[246,470,121,55]],
    openA: [[265,305,378,152],[374,311,36,45]],
    openB: [[268,308,374,150],[376,402,37,47]],
    ...Object.fromEntries([0,1,2].map(i=>['z'+i,[[267,123,252,122],[283,176+20*i,220,19]]]))
  };
  // Other questions mark a rectangle in their own scan, scaled to width 480.
  const custom = Array.isArray(key);
  const width = custom ? 480 : 800;
  const height = width * Number(scan.getAttribute('height')) / Number(scan.getAttribute('width'));
  const [a,b,c,d] = custom ? key : crops[key][1];
  const paddedWidth = Math.min(width,c+105), top = Math.max(0,b-24);
  const [x,y,w,h] = custom ? [
    Math.max(0,Math.min(width-paddedWidth,a-52)), top,
    paddedWidth, Math.min(height-top,d+48)
  ] : crops[key][0];
  const dy = custom ? 0 : offset;
  const ns = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs) {
    const node = document.createElementNS(ns,tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    return node;
  }
  const view = svg('svg',{viewBox:[x,y-dy,w,h].join(' '),'aria-hidden':'true',class:'origin-scan'});
  view.append(svg('image',{href:scan.src,width,height,preserveAspectRatio:'none'}),
    svg('rect',{x:a,y:b-dy,width:c,height:d,rx:2,fill:'#ffd747','fill-opacity':.32,stroke:'#bd5900','stroke-width':1.6}));
  return view;
}

const values = new Map();
for (const [id,numbers] of Object.entries({
  line:'400', phase:'230.94 230.9401', angles:'120', halfTurn:'180', kilo:'1000 1,000',
  z0:'2.5 3.5', z1:'0.75 1.6', z2:'5.5 6.3',
  i0:'31.208 31.2081 43.691 43.6914 31.208123 43.691372', i1:'130.217 130.2170 11.130 11.1296 130.216987 11.129571',
  i2:'27.096 27.0959 5.327 5.3265 27.095872 5.326546', sum:'126.105 126.1047 126.1048 27.235 27.2353',
  neutral:'129.01 167.81', s0:'7.207 10.090', s1:'12.810 27.329', s2:'4.194 4.804',
  p:'24.211 24.2115 24.212', q:'32.615 32.6145', total:'40.619 53.411 53.412 53.41', pf:'0.596',
  y:'0.45397 0.61152', shift:'69.98 154.26', float0:'338.2', float1:'64.5', float2:'357.2'
})) for (const n of numbers.split(' ')) values.set(n,id);

function commonLookup(n,part,{root=false,sourceEarth=false,degree=false}={}) {
  if (n==='0.5') return sourceEarth ? 'sourceEarth' : 'earth';
  if (n==='5' && (part===0 || part===-1)) return 'limit';
  if (n==='3' && root) return 'root';
  if (n==='0') return part===4 ? 'openB' : degree ? 'angles' : null;
  if (n==='230.94' && (part===3 || part===-1)) return 'openA';
  const id = values.get(n);
  if (part===2 && /^i[012]$/.test(id)) return 'conj'+id[1];
  return id;
}

// Both editions now include the expanded VA and floating-star check.
// Repeated components are linked to the branch in the displayed equation.
const expandedValues = new Map();
for (const [id,numbers] of Object.entries({
  phase:'230.9401077', halfTurn:'12.19',
  i0:'31.20812266 43.69137172', i1:'130.21698651 11.12957122', i2:'27.09587212 5.32654648',
  sum:'126.104736 27.235254', s0:'7207.20721 10090.09009', s1:'12810.24820 27328.52949', s2:'4194.07111 4804.11782',
  p:'24.211526514 24.211527 24.21153', q:'32.614502 32.61450', total:'40.619007146', pf:'0.596063966',
  yFull:'0.453966 0.611522', displace:'69.98142 154.26355', rectPhase:'230.94011 115.47005 200',
  v0:'300.92153 338.16', v1:'45.73645 64.51', v2:'354.26355 357.17',
  shiftI0:'69.8501 36.0847', shiftI1:'34.3618 12.3233', shiftI2:'35.4882 23.7614'
})) for (const n of numbers.split(' ')) expandedValues.set(n,id);

export function lookup(n,part,context={}) {
  if (n==='0' && context.degree) return 'angles';
  if (n==='45.48863') return context.text?.includes('354.26355') ? 'v2' : 'v1';
  const id = expandedValues.get(n);
  if (id) return part===2 && /^i[012]$/.test(id) ? 'conj'+id[1] : id;
  return commonLookup(n,part,context);
}

const reformValues = new Map();
for (const [id,numbers] of Object.entries({
  s0:'7.207207 10.090090', s1:'12.810248 27.328529', s2:'4.194071 4.804118'
})) for (const n of numbers.split(' ')) reformValues.set(n,id);

function lookupReform(n,part,context={}) {
  return reformValues.get(n) || lookup(n,part,context);
}

function element(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
}
function button(cls,text) {
  const b = element('button',cls,text);
  b.type = 'button';
  return b;
}

// Match the written and calculator notation in the explanation as well.
function phasorLine(text) {
  const line = element('div');
  const match = text.match(/([0-9.]+) ∠ ([+−]?[0-9.]+°)/);
  if (!match) { line.textContent = text; return line; }
  const value = element('span','phasor',match[1]);
  const angle = element('span','phase-angle');
  angle.append(element('span','','∠'),match[2]);
  value.append(angle);
  line.append(text.slice(0,match.index),value,text.slice(match.index+match[0].length));
  return line;
}

function makeViewer(article, cards, scan, reform, pilot) {
  const dialog = element('dialog','origin-dialog');
  dialog.setAttribute('aria-labelledby','origin-title');
  const bar = element('div','origin-bar');
  const close = button('origin-close','סגירה ×');
  const back = button('origin-back','חזרה להסבר הקודם');
  const body = element('div','origin-body');
  const title = element('h2');
  title.id = 'origin-title';
  title.tabIndex = -1;
  const trail = [];
  bar.append(close,back);
  dialog.append(bar,body);
  article.append(dialog);
  close.onclick = ()=>dialog.close();
  back.onclick = ()=>{ trail.pop(); show(trail.pop()); };
  dialog.onclose = ()=>{ trail.length = 0; };
  dialog.onclick = event=>{
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  };
  function show(id) {
    const {source,label,why,lines,links,crop} = cards[id];
    if (trail.includes(id)) trail.splice(trail.indexOf(id));
    trail.push(id);
    back.hidden = trail.length < 2;
    title.replaceChildren(element('bdi','',label));
    title.firstChild.dir = 'ltr';
    body.replaceChildren(element('div','origin-source',source),title);
    if (crop) body.append(inset(article.querySelectorAll('.bank-page img')[cards[id].scanIndex ?? 0] || scan,crop,reform));
    if (id==='angles' && pilot) {
      const diagram = element('div','origin-phases');
      diagram.innerHTML = '<svg viewBox="0 0 286 147" dir="ltr" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M132 74H209m-10 -5 10 5 -10 5"/><path d="M132 74L95 138m0 -12 0 12 10 -6"/><path d="M132 74L95 10m0 12 0 -12 10 6"/></g><g fill="currentColor" font-size="16"><text x="218" y="79">L1 · 0°</text><text x="4" y="136">L2 · −120°</text><text x="4" y="22">L3 · +120°</text></g></svg>';
      body.append(diagram);
    }
    if (id==='total' && pilot && cards.p && cards.q) {
      const triangle = element('div','origin-phases');
      triangle.innerHTML = '<svg viewBox="0 0 285 179" dir="ltr" aria-hidden="true"><path d="M44 147H142V15Z" fill="var(--blue-bg)" stroke="currentColor" stroke-width="2.4"/><path d="M131 147V136H142" stroke="currentColor" fill="none"/><g fill="currentColor" font-size="15"><text x="93" y="169" text-anchor="middle">P = '+cards.p.label+'</text><text x="150" y="87">Q = '+cards.q.label+'</text><text transform="translate(81 73) rotate(-53.4)" text-anchor="middle">|S| = 40.619 kVA</text></g></svg>';
      body.append(triangle);
    }
    body.append(element('p','',why));
    if (lines.length) {
      const calc = element('div','origin-lines');
      calc.dir = 'ltr';
      for (const line of lines) calc.append(phasorLine(line));
      body.append(calc);
    }
    if (links.length) {
      const more = element('div','origin-links');
      more.append(element('strong','','מאיפה הגיעו הנתונים?'));
      for (const link of links) {
        const b = button('btn ghost',cards[link].label);
        b.dir = 'ltr';
        b.onclick = ()=>show(link);
        more.append(b);
      }
      body.append(more);
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({preventScroll:true});
  }
  return show;
}

// Keep the original MathML intact for screen readers. In the visual copy
// expose only the new buttons, so the formula is still read exactly once.
function exposeButtons(node) {
  for (const child of [...node.childNodes]) {
    if (child.nodeType===3) {
      if (!child.textContent.trim()) continue;
      const span = element('span','',child.textContent);
      span.setAttribute('aria-hidden','true');
      child.replaceWith(span);
    } else if (!child.matches('button')) {
      if (child.querySelector('button')) exposeButtons(child);
      else child.setAttribute('aria-hidden','true');
    }
  }
}

export function guideFor(qid) {
  const summer25 = /^2025-summer-b-([123457])$/.exec(qid);
  if (summer25) {
    const number = Number(summer25[1]);
    return {...summerBGuide(number), number, reform:false};
  }
  const spring21 = /^2021-spring-b-([1-8])$/.exec(qid);
  if (spring21) {
    const number = Number(spring21[1]);
    return {...springB21Guide(number), number, reform:false};
  }
  const summer18 = /^2018-summer-a-([1-8])$/.exec(qid);
  if (summer18) {
    const number = Number(summer18[1]);
    return {...summerA18Guide(number), number, reform:false};
  }
  const summer = /^2025-summer-a-([1-8])$/.exec(qid);
  if (summer) {
    const number = Number(summer[1]);
    return {...summerAGuide(number), number, reform:false};
  }
  const match = /^2025-spring-([ab])(-reform)?-([1-9])$/.exec(qid);
  if (!match) return null;
  const reform = !!match[2], number = Number(match[3]);
  if (match[1] === 'b') return {...springBGuide(number,reform), reform, number};
  return number === 5 ? {cards: explanations(reform), resolve: reform ? lookupReform : lookup, reform, number}
    : {...springGuide(number, reform), reform, number};
}

export function attachNumberSources(article, qid) {
  const solution = article.querySelector('.worked-example');
  const scan = article.querySelector('.bank-page img');
  if (!solution || !scan || solution.querySelector('.origin-tip')) return;
  const guide = guideFor(qid);
  if (!guide) return;
  const {cards,resolve,reform} = guide;
  const pilot = resolve === lookup || resolve === lookupReform;
  const show = makeViewer(article,cards,scan,reform,pilot);
  const parts = [...solution.querySelectorAll('.worked-part')];
  // KaTeX may put the last digit under an exponent or a degree sign
  // in a separate span. Keep the number together without moving the script.
  for (const sup of solution.querySelectorAll('.katex-html .msupsub')) {
    const last = sup.previousElementSibling?.firstChild;
    const prefix = sup.parentElement.previousElementSibling?.lastChild;
    const digits = prefix?.data?.match(/\d+(?:\.\d*)?$/)?.[0];
    if (digits && prefix.parentElement.matches('.mord') && /^\d$/.test(last?.data)) {
      prefix.data = prefix.data.slice(0,-digits.length);
      last.data = digits + last.data;
    }
  }
  // A thin space in a grouped amount (e.g. 12 720) becomes three
  // separate KaTeX spans. Join only recognized amounts in the visual copy.
  for (const gap of solution.querySelectorAll('.katex-html .mspace')) {
    const left = gap.previousElementSibling, right = gap.nextElementSibling;
    if (!left?.matches('.mord') || !right?.matches('.mord') ||
        left.children.length || right.children.length || gap.textContent ||
        !/^\d{1,3}$/.test(left.textContent) || !/^\d{3}$/.test(right.textContent) ||
        !resolve(left.textContent + right.textContent, parts.indexOf(gap.closest('.worked-part')), {math:true})) continue;
    left.textContent += '\u2009' + right.textContent;
    gap.remove();
    right.remove();
  }
  const walker = document.createTreeWalker(solution,NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const formulas = new Set();
  for (const node of nodes) {
    const el = node.parentElement;
    if (el.closest('svg,figure,kbd,button,label,select,output,[contenteditable],summary,h3,h4,sub,sup,a,.formula-help,.concept-help,.calc-help,.worked-ref,.katex-mathml,.msupsub')) continue;
    let part = parts.indexOf(el.closest('.worked-part'));
    if (!pilot && part < 0) {
      const row = el.closest('.worked-final > div');
      if (row) part = [...row.parentElement.querySelectorAll(':scope > div')].indexOf(row);
    }
    if (part<0 && !el.closest('.worked-final')) continue;
    const math = el.closest('.katex-html');
    const degreeBase = el.nextElementSibling?.matches('.msupsub');
    const fragment = document.createDocumentFragment();
    let start = 0;
    for (const match of node.data.matchAll(/(?:\d{1,3}(?:[,\u2009]\d{3})+|\d+)(?:\.\d+)?/g)) {
      const n = match[0];
      const root = el.closest('.sqrt');
      const id = resolve(pilot ? n : n.replace(/[,\u2009]/g,''),part,{
        text: math?.closest('.katex')?.querySelector('annotation')?.textContent
          || el.closest('tr,p,.worked-result,.worked-final > div,.worked-entry,.calc-press')?.textContent || node.data,
        before:node.data.slice(0,match.index), after:node.data.slice(match.index+n.length),
        math:!!math, cell:el.closest('td,th')?.textContent,
        root:root?.textContent.replace(/\u200b/g,'').trim()==='3' || node.data[match.index-1]==='√',
        sourceEarth:el.closest('tr')?.textContent.includes('הארקת שיטה'),
        degree:degreeBase || node.data[match.index+n.length]==='°' || node.data.includes('∠(0)')
      });
      if (!cards[id]) continue;
      const b = button('origin-number',n);
      b.dataset.origin = id;
      b.setAttribute('aria-haspopup','dialog');
      b.setAttribute('aria-label','מאיפה הגיע '+n+'? '+cards[id].label);
      if (root && id==='root') root.classList.add('origin-root');
      fragment.append(node.data.slice(start,match.index),b);
      start = match.index+n.length;
      if (math) formulas.add(math);
    }
    if (start) {
      fragment.append(node.data.slice(start));
      node.replaceWith(fragment);
    }
  }
  for (const math of formulas) {
    exposeButtons(math);
    math.removeAttribute('aria-hidden');
  }
  if (!solution.querySelector('.origin-number')) return;
  const tip = element('p','origin-tip');
  tip.append(element('strong','','מאיפה הגיע המספר?'),' לחצו על מספר עם קו מקווקו כדי לראות את המקור או את החישוב.');
  solution.prepend(tip);
  solution.addEventListener('click',event=>{
    const b = event.target.closest('[data-origin]') || event.target.closest('.origin-root')?.querySelector('[data-origin]');
    if (b) show(b.dataset.origin);
  });
}
