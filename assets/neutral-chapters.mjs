import { workedLines } from './fault-work.mjs?v=6';

// One row per step. Branch data, numerical substitutions and final answers
// come from the worked parts of the same exam card as the original scan.
export const exercises = [
  {id:'2025-spring-a-5', name:'אביב 2025 · מועד א׳ · שאלה 5', goal:'נתחיל בקריאת האיור ונראה איך מקום הנתק משפיע על המתח ועל הפחת.',
    titles:['איך מזהים את שיטת ההגנה?', 'לאן זורם זרם האפס?', 'מה עושים עם הכוכבית?', 'נתק ב־A · מה נשאר על Z₂?', 'נתק ב־B · האם הפחת ינתק?']},
  {id:'2026-summer-a-1', name:'קיץ 2026 · מועד א׳ · שאלה 1', goal:'את זרם האפס שנמצא עכשיו נשמור לסעיף ב׳.',
    titles:['איך מוצאים את זרם האפס מההספקים?', 'מה המתח של N₂ ביחס לאדמה?', 'מה הספק הסוללה ומה הקיבול של קבל אחד?', 'אותם קבלים במשולש · מה משתנה?', 'מה מקדם ההספק החדש?']},
  {id:'2025-summer-a-2', name:'קיץ 2025 · מועד א׳ · שאלה 2', goal:'ננסה לזהות לבד את מסלול החזרה. הפעם נמשיך ממתח הכוכב אל המתח על עומס אחד.',
    titles:['זרם האפס · מה שומרים לסעיף ה׳?', 'מקדם הספק גבוה · האם העומסים מאוזנים?', 'מתי אסורה הארקת שיטה?', 'איפה מגשר האיפוס באיור?', 'נתק ב־B · מהו המתח על Z₁?']}
];
export const chapters = exercises.flatMap((ex,i) => ex.titles.map((title,j) => ({
  ...ex, title, number:i+1, letter:'אבגדה'[j], key:(i+1)+'abcde'[j]
})));

const t = String.raw;
const row = (label, note, ...math) => ({label,note,math});
const focus = (name,entry) => ({...entry,focus:name});
const cited = (pages,entry) => ({...entry,source:page(pages)});
const scene = (entry,type,stage,data) => ({...entry,scene:{type,stage,data}});
const numericPhasor = ({r,a}) => ({r:Number(r),a:Number(a)});
const page = n => 'נוסחאון מה״ט · פברואר 2026 · עמ׳ ' + n;
const ph = (r,a) => t`${r}\angle ${a}^\circ`;
const sub = n => '₀₁₂₃'[n];
const compact = value => value.replaceAll('−','-').replace(/\s/g,'');
const clean = line => line.replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1');
const polar = str => {
  const [,r,a] = compact(str).match(/^([\d.]+)∠(-?[\d.]+)°/);
  return {r,a,tex:ph(r,a)};
};
// Only a change of presentation, from the bank's rectangular form to polar.
function asPolar(str) {
  const [,r,x] = compact(str).match(/^(-?[\d.]+)([-+][\d.]+)i/);
  return polar(Math.hypot(+r,+x).toFixed(2)+'∠'+(Math.atan2(+x,+r)*180/Math.PI).toFixed(2)+'°');
}
function rect(str) {
  const [,r,sign,x] = compact(str).match(/^(-?[\d.]+)([-+])([\d.]+)i/);
  return r+sign+'j'+x;
}
export function readParts(host) {
  const parts = {};
  for (const node of host.querySelectorAll('.worked-part')) {
    const title = node.querySelector('summary').textContent.trim();
    const letter = title.match(/^\d+\.\d+/)?.[0] ?? title[0];
    const calc = [...node.querySelectorAll('.worked-calc .calc-conversion')].map(el =>
      [...el.querySelectorAll(':scope > bdi')].map(b => b.textContent.trim()));
    const answer = node.querySelector('.worked-result');
    parts[letter] = { node, calc, lines:workedLines(node).map(clean),
      answer:answer?.lastElementChild, ref:node.querySelector('.worked-ref')?.textContent };
  }
  return parts;
}

function branches(source, regularStar) {
  // Spring 2025 Q5 starts with the full balanced-source relationship,
  // then isolates the phase voltage and substitutes the line voltage.
  const voltage = source.lines.find(s => regularStar
    ? s.startsWith('\\begin{gathered}U_{line}=')
    : /^U_(f|\{ph\})=/.test(s));
  const [,line] = voltage.match(/(?:=|\\frac\{)(\d+)(?:\}\{|\/)\\sqrt3/);
  const data = [1,2,3].map((i,k) => {
    const eq = source.lines.find(s => s.startsWith((regularStar ? '\\overline ' : '\\underline ')+'I_'+i));
    const [,value] = source.calc[k];
    const angle = eq.match(regularStar ? /\\angle (-?\d+)\^/ : /\\quad (-?\d+)\^/)?.[1] || '0';
    const branch = {i, n:sub(i), u:ph((+line/Math.sqrt(3)).toFixed(2),angle),
      voltage:{r:+line/Math.sqrt(3),a:+angle}};
    return {...branch, z:eq.match(/\{([\d.]+[+-]j[\d.]+)\}$/)[1], current:asPolar(value)};
  });
  return {line, data, total:polar(source.calc[3][1]), shared:regularStar ? source.lines : null};
}
const sum = (symbol,values) => t`\begin{aligned}${symbol}&\approx ${values.join(t`\\&+`)}\end{aligned}`;
const millman = t`\overline U_N=\frac{\frac{\overline U_{phA}}{Z_A}+\frac{\overline U_{phB}}{Z_B}+\frac{\overline U_{phC}}{Z_C}}{\frac1{Z_A}+\frac1{Z_B}+\frac1{Z_C}}`;
const mode = 'עובדים במצב מרוכבים ובמעלות. שומרים את הערכים המלאים במחשבון. המספרים על המסך מעוגלים.';
const shift = 'לגודל וזווית בדגם fx-991ES PLUS אפשר להשתמש ב־<bdi dir="ltr">SHIFT → 2 → 3 → =</bdi>.';
const angleNote = 'בחרנו את L₁ כייחוס ובסדר פאזות חיובי. לכל פאזה זווית משלה. שומרים על סדר הפאזות הזה בכל החישובים.';
const phase = line => [
  t`U_{line}=\sqrt3\cdot U_{ph}`,
  t`U_{ph}=\frac{${line}}{\sqrt3}\approx ${(+line/Math.sqrt(3)).toFixed(2)}\,\mathrm V`
];
function currents(b, last) {
  const {data,line}=b;
  const visual={currents:data.map(d=>numericPhasor(d.current)),total:numericPhasor(b.total)};
  const rows = [
    row('נתון · המתח בין הפאזות', 'האפס שלם. כל עומס בכוכב נמצא בין פאזה לאפס ולכן צריך את מתח הפאזה. '+mode, ...(b.shared ? [b.shared[0]] : phase(line))),
    row('בוחרים זווית לכל מתח',angleNote, ...data.map(d=>t`U_${d.i}\approx ${d.u}\,\mathrm V`)),
    row('נעלם · זרם בכל ענף', 'בנוסחאון A, B, C מסמנות את הפאזות 1, 2, 3. מציבים בכל שורה את המתח שלה ואת כל העכבה בסוגריים. הסימון j הוא i במחשבון. אין צורך לפרק את העכבה ידנית.',
      b.shared ? b.shared[1] : t`\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A}`),
    ...data.map(({i,n,u,z,current}) => {
      return row('ענף '+n+' · מחלקים בעכבה', [
        'מתח הפאזה הראשונה בזווית אפס. הזרם מפגר כי ההיגב חיובי.',
        'במונה זווית של מינוס 120°. שימו לב לסימן שלה גם כשהמכנה מרוכב.',
        'כאן ההיגב שלילי. הזרם מקדים את מתח הפאזה השלישית.'
      ][i-1], t`I_${i}\approx\frac{${u}}{${z}}`,t`I_${i}\approx ${current.tex}\,\mathrm A`);
    }),
    row('חיבור וקטורי · חזרה למקור', 'שלושת הזרמים נכנסים לצומת. החץ של זרם האפס יוצא ממנו לכיוון המקור. בהמחשה מחברים ראש לזנב; החץ מההתחלה לסוף הוא הסכום. מחברים במחשבון עם הזוויות. '+shift,
      b.shared ? b.shared[5] : t`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,
      sum('I_N',data.map(d=>d.current.tex))),
    row('בדיקה · מה יקרה אם נהפוך את החץ?', 'הגודל נשמר. כפל במינוס אחת מסובב את הווקטור ב־180°. '+(last?'שמרו את הסכום בכיוון המקורי למונה של מילמן בסעיף ה׳.':'להספק נשתמש בכל זרם בנפרד.'),
      t`I_N\approx ${b.total.tex}\,\mathrm A`,
      t`-I_N\approx ${ph(b.total.r,(+b.total.a+180).toFixed(2))}\,\mathrm A`)
  ];
  rows[0].scene={type:'neutral',stage:'connected',data:{
    phases:data.map(d=>d.voltage),neutral:{r:0,a:0}}};
  // The drawing grows with the three already-calculated branch currents.
  for (let i=0;i<3;i++) rows[3+i].scene={type:'currents',stage:'sum'+(i+1),data:visual};
  rows.at(-2).scene={type:'currents',stage:'result',data:visual};
  rows.at(-1).scene={type:'currents',stage:'reverse',data:visual};
  return rows;
}
function factor(b,part,last) {
  const [total,converted]=part.calc[3], a=polar(converted);
  const terms=b.data.map((d,k)=>rect(part.calc[k][1]));
  return [
    row('תוצאה קודמת · זרם של כל פאזה','לכל מתח מצמידים את הזרם של אותו עומס. הכוכבית הופכת את סימן הזווית של הזרם בלבד. המתח נשאר בזווית המקורית.',
      b.shared ? part.lines[0] : t`S=U_{phA}I_{phA}^*+U_{phB}I_{phB}^*+U_{phC}I_{phC}^*`,
      t`I_1\approx ${b.data[0].current.tex}\,\mathrm A`, t`I_1^*\approx ${ph(b.data[0].current.r,-b.data[0].current.a)}\,\mathrm A`),
    row('יחידות · מוולט לקילו־וולט','מחלקים את גודל המתח באלף. כך מכפלה באמפר נותנת קילו־וולט־אמפר. הזווית נשמרת.',
      t`\frac{${b.line}/\sqrt3}{1000}\approx ${(+b.line/Math.sqrt(3)/1000).toFixed(6)}\,\mathrm{kV}`),
    ...b.data.map(({i,n,u,current},k)=>row('הספק בענף '+n,[
      'זווית הזרם התהפכה. החלק הממשי הוא P והמקדם של j הוא Q.',
      'המינוס במתח שייך לפאזה השנייה. הופכים רק את הזווית של הזרם.',
      'הענף קיבולי. בדקו שהתקבל Q שלילי.'
    ][k], t`\begin{aligned}S_${i}&\approx\frac{${u}}{1000}\\&\quad\cdot ${ph(current.r,-current.a)}\end{aligned}`,t`S_${i}\approx(${terms[k]})\,\mathrm{kVA}`)),
    row('מחברים את שלושת ההספקים','מבקשים מהמחשבון גודל וזווית של הסכום. נשמר הדיוק של כל ענף.',
      sum('S_\\Sigma',terms.map(v=>'('+v+')')), t`S_\Sigma\approx(${rect(total)})\,\mathrm{kVA}`,t`S_\Sigma\approx ${a.tex}\,\mathrm{kVA}`),
    row('תשובה · קוסינוס הזווית הכוללת', last?'ההספק התגובתי כמעט מתאפס. הזרם באפס מסעיף א׳ עדיין גדול, כי איזון זרמים הוא בדיקה נפרדת.':'נשאר Q חיובי, ולכן המקדם השראי. ממוצע של שלושה מקדמי הספק לא מביא בחשבון את גודל העומסים.',
      b.shared ? part.lines.at(-1) : t`\cos\varphi_\Sigma=\cos(${a.a}^\circ)`)
  ];
}

function floating(b,part) {
  const {calc}=part;
  const neutral=asPolar(calc[0][1]);
  const visual={phases:b.data.map(d=>d.voltage),neutral:numericPhasor(neutral),
    loadVoltage:numericPhasor(polar(calc[1][1])),loadIndex:0};
  const rows=[
    row('בודקים את מסלול החזרה','מתחילים בקצוות התחתונים של העומסים ועוקבים שמאלה. ב־B המסלול נגמר לפני A. גם עם מגשר האיפוס, אין דרך מהכוכב אל C.','I_{N}=0\\,\\mathrm A'),
    row('הנחת החישוב · עכבות קבועות','בטבלה כבר נתונות העכבות. נשתמש בשלושתן כמו שהן. התנגדויות ההארקה אינן מחוברות לכוכב מעבר לנתק.',
      ...b.data.map(d=>'Z_'+d.i+'='+d.z+'\\,\\Omega'))
  ];
  rows.push(row('מילמן · מתח הכוכב','בעמ׳ 4 האותיות A, B, C באינדקסים מציינות פאזות 1, 2, 3. הנקודות המסומנות באיור השאלה הן סימון נפרד. הקו מעל אות מציין גודל מרוכב.',millman),
    row('המונה · תוצאה קודמת','כל מנה במונה היא זרם מהמצב שבו האפס היה שלם. לכן אפשר להציב את הסכום ששמרנו בסעיף א׳, אף שבמוליך הפתוח עכשיו הזרם אפס.',
      t`\frac{U_1}{Z_1}+\frac{U_2}{Z_2}+\frac{U_3}{Z_3}`,t`\approx ${b.total.tex}\,\mathrm A`));
  const un=neutral;
  const loadMeaning={phases:visual.phases,neutral:visual.neutral,loadIndex:visual.loadIndex};
  rows.push(scene(row('המכנה · שלושת העומסים בלבד','מציבים את הסכום ששמרנו מעל סכום שלוש המוליכויות. שימו סוגריים סביב כל עכבה וסביב המכנה כולו.',
    t`U_N\approx\frac{${b.total.tex}}{${b.data.map(d=>t`\frac1{${d.z}}`).join('+')}}`,
    t`U_N\approx ${un.tex}\,\mathrm V`),'neutral','floating',visual),
    scene(row('איזה מתח ביקשו?', 'הקצה העליון של Z₁ מחובר לפאזה הראשונה. הקצה התחתון נמצא במתח הכוכב שחישבנו. מתח העומס הוא הפוטנציאל העליון פחות התחתון. בנוסחאון רואים את ההפרש במונה של זרם הפאזה.',
      t`\overline I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}`,
      t`U_{Z_1}=U_1-U_N`),'neutral','load',loadMeaning),
    scene(row('מחסרים עם הזוויות','משאירים את מתח הכוכב בסוגריים. הזווית בינו לבין מתח הפאזה גדולה מ־90°, ולכן גודל ההפרש יכול להיות גדול ממתח הפאזה עצמו.',
      t`U_{Z_1}\approx ${b.data[0].u}-\left(${un.tex}\right)`,t`U_{Z_1}\approx ${polar(calc[1][1]).tex}\,\mathrm V`),'neutral','load',visual));
  return rows;
}

// Keep the diagrams and the class walkthrough on the same bank entries as the
// printed solution. Each slice below is one complete calculation or check.
function starExercise(parts,letter) {
  const [a,b,c,d,e]=[...'אבגדה'].map(k=>parts[k].lines);
  const value=(lines,re)=>Number(lines.find(s=>re.test(s)).match(re)[1]);
  const polarLine=(lines,prefix)=>{
    const s=lines.find(l=>l.startsWith(prefix)&&l.includes('\\angle'));
    const [,r,a]=s.match(/\\approx\s*([\d.]+)\\angle\{?(-?[\d.]+)\^/);
    return {r:Number(r),a:Number(a)};
  };
  const lineVoltage=value(a,/^U_\{ph\}=\\frac\{(\d+)\}/);
  const phases=[...'ABC'].map(k=>({r:lineVoltage/Math.sqrt(3),a:polarLine(a,'\\overline U_{ph'+k+'}').a}));
  const scan='שאלון 90624 · עמ׳ 2 · איור לשאלה 1';
  const guide=(pages,label,note,...math)=>cited(pages,row(label,note,...math));
  if (letter==='א') {
    const currents=[1,2,3].map(i=>polarLine(a,'\\overline I_'+i+'\\approx'));
    const total=polarLine(a,'\\overline I_N\\approx');
    const visual={currents,total};
    const rows=[
      {...focus('return',row('מסמנים את כיוון הזרם באפס','הזרמים בענפים נפגשים ב־N₂. בוחרים את חץ החזרה מ־N₂ מימין אל N₁ במקור. בשלב הזה האפס שלם.')),source:scan},
      focus('line',guide('3','ממתח שלוב למתח מופעי','המתח הנתון נמדד בין פאזות. כל עומס מחובר בין פאזה לאפס ולכן מחלקים בשורש שלוש. '+mode,...a.slice(0,3))),
      scene(guide('3','בוחרים זווית לכל מתח',angleNote,...a.slice(3,7)),'neutral','connected',{phases,neutral:{r:0,a:0}}),
      guide('3','מהטבלה לגודל הזרם','נתון הספק מדומה לכל ענף. בוחרים בשורת הזרם בפאזה את המנה של ההספק המדומה במתח המופעי. ממירים קילו־וולט־אמפר לוולט־אמפר.',...a.slice(7,9)),
      {...guide('3, 6','מפיגור לזווית הזרם','מוצאים את זווית הפיגור באמצעות קוסינוס הפוך. בכל ענף השראי מחסרים אותה מזווית המתח של אותו ענף.',...a.slice(9,12)),
        check:['מאיזו זווית מחסרים את הפיגור בענף השני?', 'מזווית המתח במופע השני', 'תמיד מאפס', 0,'כל זרם מפגר אחרי המתח שלו. בחרנו במופע הראשון בלבד כייחוס של אפס מעלות.']},
      ...currents.map((v,i)=>focus('branch'+(i+1),scene(guide('3, 6','ענף '+(i+1)+' · גודל, זווית ורכיבים',[
        'במופע הראשון זווית המתח אפס. הפיגור נותן זווית שלילית לזרם. במחשבון ממירים לצורה מלבנית כדי להכין את הסכום.',
        'זווית המתח כבר שלילית. מחסרים ממנה את הפיגור של המופע השני.',
        'גם הזרם השלישי מפגר אחרי המתח שלו. הזווית ביחס לייחוס עדיין חיובית.'
      ][i],...a.slice(12+6*i,18+6*i)),'currents','sum'+(i+1),visual))),
      scene(guide('3','חיבור וקטורי · חזרה למקור','מחברים את הרכיבים הממשיים בנפרד מהמדומים. באיור מצמידים ראש לזנב והחץ מההתחלה לסוף הוא הסכום. '+shift,...a.slice(30)),'currents','result',visual),
      scene(guide('3','בדיקה · מה יקרה אם נהפוך את החץ?','כפל במינוס אחת מסובב את החץ בחצי סיבוב בלי לשנות את גודלו. למונה בסעיף ב׳ נשמור את הסכום המקורי.',
        '-I_N\\approx '+ph(total.r,(total.a+180).toFixed(2))+'\\,\\mathrm A'),'currents','reverse',visual)
    ];
    rows.splice(6,0,{...guide('6','הצמדה לעומת היפוך חץ','בהספק מרוכב משתמשים בצמוד הזרם. לחצו על שני הכפתורים וראו איך ההצמדה משקפת את החץ ביחס לציר הממשי. בהיפוך חץ מסובבים אותו בחצי סיבוב.',c[0]),vector:{...currents[0],conjugate:true}});
    return {rows,reference:page('3, 6')};
  }
  if (letter==='ב') {
    const visual={phases,neutral:polarLine(b,'\\overline U_N\\approx')};
    const rows=[
      {...focus('cut',row('עוקבים אחרי הנתק ב־A','משמאל לנתק מגיעים אל N₁ המוארקת. מימין מגיעים ל־N₂. המתח המבוקש הוא הפוטנציאל של N₂ ביחס לאדמה.', 'U_N=V_{N_2}-V_{N_1}=V_{N_2}-0')),source:scan},
      focus('cut',scene(guide('4','מה מתאפס בנתק?','מוליך האפס פתוח ולכן אין בו זרם. N₂ עדיין מחוברת לעומסים והמתח שלה יכול להשתנות.','I_N=0\\,\\mathrm A'),'neutral','cut',visual)),
      focus('return',guide('3','מבודדים את העכבה','מניחים עכבות קבועות. משתמשים במתח ובזרם מלפני הנתק. בשוויון האחרון בשורת הזרם מכפילים בעכבה ומחלקים בזרם.',...b.slice(0,5))),
      ...phases.map((v,i)=>focus('impedance'+(i+1),guide('3','עכבת ענף '+(i+1),[
        'מחלקים את המתח בזרם מסעיף א׳. בחילוק פאזורי מחסרים את זווית המכנה מזווית המונה.',
        'במונה ובמכנה מופיעות זוויות שליליות. מכניסים כל זווית עם הסימן שלה.',
        'בודקים שההיגב חיובי גם בעומס ההשראי השלישי. שומרים את מלוא הדיוק להמשך.'
      ][i],...b.slice(5+2*i,7+2*i)))),
      {...guide('4 · סעיף 1.2','מילמן · מתח נקודת הכוכב','בוחרים בחיבור כוכב ללא מוליך אפס. האותיות A, B, C בנוסחה מסמנות את שלושת המופעים. באיור השאלה A מסמנת את מקום הנתק.',b[11]),
        check:['באילו זרמים אפשר לבדוק את המונה?', 'לפני הנתק', 'אחרי הנתק', 0,'במונה מחלקים כל מתח מקור בעכבה שלו. אחרי הנתק צריך להפחית מהמתח גם את מתח הכוכב.']},
      focus('return',guide('4','המונה · שלוש מנות באמפר','מציבים את מתחי המקור ואת העכבות. כל מנה שווה לזרם הענף לפני הנתק. משווים את הסכום לתוצאה ששמרנו בסעיף א׳.',...b.slice(12,15))),
      guide('4','המכנה · סכום המוליכויות','מקיפים בסוגריים כל עכבה מרוכבת. מחברים שלוש מוליכויות ביחידות סימנס.',...b.slice(15,18)),
      scene(guide('4','מחלקים ומוצאים את מתח N₂','מקיפים גם את כל המכנה בסוגריים. אמפר חלקי סימנס נותן וולט. מיקום הכוכב באיור מציין פוטנציאל.',...b.slice(18,21)),'neutral','floating',visual)
    ];
    return {rows,reference:page('3–4')};
  }
  const visual={lineVoltage,p:value(c,/^P=.*=([\d.]+)\\,/),qLoad:value(c,/^Q\\approx([\d.]+)\\,/),
    qStar:value(c,/^Q_C\\approx([\d.]+)\\,/),qDelta:value(d,/^Q_\{C\\Delta\}\\approx([\d.]+)\\,\\mathrm\{kvar\}/)};
  const cap=(stage,item)=>scene(item,'capacitors',stage,visual);
  if (letter==='ג') {
    const rows=[
      {...focus('target',row('חוזרים למצב התקין','מניחים שמסעיף ג׳ האפס שוב מחובר. היעד הוא מקדם ההספק של שלושת העומסים יחד. נשתמש בזרמים מסעיף א׳.',c[0])),source:scan+' · סעיף ג׳, '+page('6')},
      ...phases.map((v,i)=>focus('branch'+(i+1),guide('6','ההספק המרוכב של L'+sub(i+1),[
        'מכפילים את מתח הענף בצמוד הזרם שלו. הופכים את סימן זווית הזרם בלבד. מחלקים באלף לקבלת קילו־וולט־אמפר.',
        'שומרים על זווית המתח השלילית והופכים את זווית הזרם לחיובית.',
        'הצמוד הופך את זווית הזרם השלישי לשלילית. שלושת העומסים השראיים ולכן בכל ענף מתקבל הספק תגובתי חיובי.'
      ][i],...c.slice([1,4,6][i],[4,6,8][i])))),
      cap('before',guide('4, 6','מחברים את הספקי שלושת הענפים','מחברים את הרכיבים הממשיים לקבלת ההספק הפעיל ואת המדומים לקבלת ההספק התגובתי. הזווית של הסכום היא הזווית הקיימת.',...c.slice(8,16))),
      guide('16','נוסחת השיפור · שתי זוויות','הזווית הקיימת התקבלה מחיבור ההספקים. את הזווית הרצויה מחשבים מהיעד בסעיף ג׳. ההספק הפעיל נשאר קבוע.',...c.slice(16,19)),
      guide('16','כמה תספק הרשת אחרי הפיצוי?','מחשבים את האיבר השני בנוסחה. התוצאה היא ההספק התגובתי שנותר לרשת לספק בכוכב.',...c.slice(19,21)),
      cap('star',guide('16','הספק הסוללה כולה','מציבים את שתי הזוויות בהפרש הטנגנסים ומכפילים בהספק הפעיל הכולל.',...c.slice(21,23))),
      guide('16','בדיקה · הספק קבל אחד','שלושת הקבלים זהים ולכן כל קבל מספק שליש. בנוסחת הקיבול הבאה נחזור להספק הסוללה כולה.',...c.slice(23,25)),
      cap('star',guide('3, 16','הקיבול לכל ענף בכוכב','הגורם שלוש במכנה כבר מביא בחשבון את כל הקבלים. ממירים את הספק הסוללה לוואר ומציבים את המתח על קבל אחד בכוכב.',...c.slice(25,30))),
      guide('16','מפאראד למיקרופאראד','מכפילים במיליון. שומרים את הקיבול לפני העיגול להמשך.',...c.slice(30))
    ];
    return {rows,reference:page('3, 4, 6, 16')};
  }
  if (letter==='ד') return {reference:page('6, 16'),rows:[
    cap('star',guide('16','תוצאה קודמת · כוכב','אותם קבלים, אותו תדר ואותו קיבול. מניחים לצורך השאלה שהקבלים מתאימים גם למתח במשולש.',c[22],c[29])),
    cap('voltage',guide('16','משווים מתח על קבל אחד','בכוכב הקבל מחובר בין מופע לנקודת הכוכב. במשולש הוא מחובר בין שני מופעים. מציבים את המתח על קבל אחד.',d[0],c[27],d[1])),
    cap('delta',guide('16','הספק הסוללה במשולש','מציבים את הקיבול המקורי ואת המתח השלוב. המתח מופיע בריבוע ולכן ההספק אמור לגדול פי שלושה. בודקים זאת אחרי ההצבה.',...d.slice(2,7))),
    cap('over',guide('6, 16','פיצוי יתר','מחסרים מההספק התגובתי המקורי את הספק הסוללה במשולש. התוצאה שלילית וגודלה קטן יותר מאשר בכוכב. לכן המקדם גדל והופך למקדים.',...d.slice(7)))
  ]};
  return {reference:page('6, 16'),rows:[
    cap('over',guide('6, 16','ההספק לאחר החלפת החיבור','משתמשים בהספק הפעיל הקבוע ובמאזן מסעיף ד׳. מחסרים את הסוללה פעם אחת בלבד.',...d.slice(7,10))),
    cap('over',guide('6','מוצאים את זווית ההספק','כותבים את ההספק בצורה מלבנית וממירים להצגה קוטבית. הזווית שלילית כי ההספק התגובתי של הרשת שלילי.',...e.slice(0,4))),
    guide('6','מקדם ההספק החדש','מחשבים קוסינוס של הזווית. בודקים גם בעזרת ההספק הפעיל חלקי גודל ההספק המדומה. האופי הקיבולי נקבע לפי סימן ההספק התגובתי.',...e.slice(4))
  ]};
}

function words(key,part) {
  switch(key) {
    case '1a': return [
      row('קודם מוצאים את האפס','מצד שמאל, נקודת הכוכב של השנאי יורדת להארקת השיטה. עקבו אחר הקו N ימינה דרך B. הוא מגיע לקצה התחתון של שלושת העומסים.'),
      row('עכשיו מוצאים את הארקת המתקן','מימין יש אלקטרודה מקומית. אין גשר מתכתי בינה לבין האפס במתקן. זו הארקת הגנה TT. שתי ההתנגדויות באיור שייכות לאלקטרודות שונות.'),
      row('נתון מול גבול מותר','השאלה מבקשת את הגבול לאלקטרודה המקומית. בתקנה 49(1) מחפשים את הגבול ומשווים אליו את הנתון הימני בלבד.', ...part.lines),
      row('בדיקת היגיון','תנאי האלקטרודה מתקיים. תקנה 49(2) מפנה גם לתקנה 42 בעניין לולאת התקלה. בלי נתוני הלולאה והמבטח אי אפשר לאשר את התנאי הזה.')
    ];
    case '1d': return [
      row('נתק יחיד · A','עקבו אחרי הפאזה הראשונה. הנתק מפסיק את הזרם ב־Z₁. עכשיו חפשו את שני הקצוות של Z₂.'),
      row('שני הקצוות של Z₂','הקצה העליון מחובר ל־L₂ והתחתון עדיין מגיע דרך B לאפס של השנאי. הכוכב נשאר מקובע למקור.'),
      row('מבקשים גודל בלבד','מזניחים מפלי מתח במוליכים. המתח נשאר מתח פאזה. אין צורך במילמן כשמוליך האפס שלם.', ...part.lines)
    ];
    case '1e': return [
      row('מחזירים את A ופותחים רק את B','מזהים טבעת סביב שלוש הפאזות והאפס. הסימון IΔn הוא הרגישות הנקובה של מפסק המגן, המכונה פחת.'),
      row('מה הפחת מודד?', 'הוא בודק את סכום הזרמים העוברים בטבעת. האפס פתוח. בהנחה שאין זליגה, הזרם שנכנס דרך פאזה אחת חוזר דרך הפאזות האחרות.', ...part.lines.slice(0,2)),
      row('הזרמים השתנו','הסכום של הזרמים החדשים מתאפס. כל זרם בנפרד יכול להיות שונה מאפס. אין לפחת סיבה לנתק בגלל הנתק לבדו, גם אם על אחד העומסים מתפתח מתח יתר.')
    ];
    case '3c': return [
      row('מה בדיוק מאריקים?', 'חפשו משמאל את הקו שיורד מכוכב השנאי לאדמה. זו הארקת שיטה. החיבור מימין מהפס לאדמה שייך להגנת הגופים.'),
      row('עוברים לשאלה העקרונית','השאלה מבקשת את רשימת השיטות בתקנה 6. האיור רק עוזר להבחין בין הארקת השיטה להארקת גופים.'),
      row('איך זוכרים את הרשימה?', 'בזינה צפה המקור מבודד מהאדמה. בהפרד מגן שומרים על ההפרדה בצד המוגן. גם במתח נמוך מאוד המשמש כשיטת הגנה אין להאריק נקודה פעילה במעגל המוגן.')
    ];
    case '3d': return [
      row('קוראים את האותיות', 'השאלה מבקשת לזהות באיור את החיבור של TN-C-S. לפני ההפרדה יש מוליך PEN משותף לתפקידי האפס וההגנה. אחריה הם נפרדים.'),
      row('מאתרים את הפס ואת צד המקור','C נמצאת על פס השוואת הפוטנציאלים. A נמצאת על המוליך מצד המקור לפני הפחת. B נמצאת בצד העומסים.'),
      row('בודקים את הבחירה','הגשר באיור הפתרון הוא בין A ל־C. חיבור בין B ל־C היה יוצר מסלול חזרה מחוץ לטבעת. A ו־B לבדן נמצאות על אותו קו ואינן מחברות לפס.'),
      row('החלק השני של השאלה · הצבע', 'בתקנה 40(א) מתוארים בנפרד צבע הבידוד לכל האורך וסימון הקצוות. תקנה 40(ג) אוסרת חיבור נוסף בין האפס להארקה במבנה. הצבעים בהדגשה על הסריקה נועדו למעקב בלבד.')
    ];
  }
}

export function lessonRows(chapter,parts) {
  const {key,number,letter}=chapter;
  const part=parts[letter];
  if (number===2) return starExercise(parts,letter);
  const reference=part.ref;
  if (['1a','1d','1e','3c','3d'].includes(key)) return {rows:words(key,part),reference};
  const b=branches(parts[number===1?'ב':'א'],number===1);
  if (['1b','3a'].includes(key)) {
    const rows=currents(b,number===3);
    return {rows,reference:page('3')};
  }
  if (['1c','3b'].includes(key)) {
    const rows=factor(b,part,number===3);
    rows[0].vector={...b.data[0].current,conjugate:true};
    return {rows,reference:page(number===1?'3, 6':'4, 6')};
  }
  if (key==='3e') return {rows:floating(b,part),reference};
}
