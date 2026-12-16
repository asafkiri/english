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

function branches(source, power) {
  const voltage = source.lines.find(s => /^U_(f|\{ph\})=/.test(s));
  const [,line] = voltage.match(/(?:=|\\frac\{)(\d+)(?:\}\{|\/)\\sqrt3/);
  const data = [1,2,3].map((i,k) => {
    const eq = source.lines.find(s => s.startsWith((power ? '' : '\\underline ')+'I_'+i));
    const [entry,value] = source.calc[k];
    const angle = eq.match(/\\quad (-?\d+)\^/)?.[1] || '0';
    const branch = {i, n:sub(i), u:ph((+line/Math.sqrt(3)).toFixed(2),angle),
      voltage:{r:+line/Math.sqrt(3),a:+angle}};
    if (!power) return {...branch, z:eq.match(/\{([\d.]+[+-]j[\d.]+)\}$/)[1], current:asPolar(value)};
    const [,s,theta,pf] = eq.match(/\\frac\{(\d+)\}.*\\angle\((-?\d+)\^.*\}([\d.]+)\)$/);
    return {...branch, s, pf, u:ph((+line/Math.sqrt(3)).toFixed(2),theta),
      voltage:{r:+line/Math.sqrt(3),a:+theta}, current:polar(entry)};
  });
  return {line, data, total:polar(source.calc[3][1])};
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
function currents(b, power, last) {
  const {data,line}=b;
  const visual={currents:data.map(d=>numericPhasor(d.current)),total:numericPhasor(b.total)};
  const rows = [
    row('נתון · המתח בין הפאזות', 'האפס שלם. כל עומס בכוכב נמצא בין פאזה לאפס ולכן צריך את מתח הפאזה. '+mode, ...phase(line)),
    row('בוחרים זווית לכל מתח',angleNote, ...data.map(d=>t`U_${d.i}\approx ${d.u}\,\mathrm V`)),
    ...(power ? [
      row('מהטבלה · הספק לכל ענף', 'המספר בעמודת ההספק הוא גודל. בעמודה הימנית מופיע מקדם ההספק, כלומר קוסינוס הזווית. העומסים השראיים ולכן זווית ההספק חיובית.',
        t`\varphi_k=\cos^{-1}(\mathrm{pf}_k)`),
      row('המרת יחידות', 'ממירים מ־kVA ל־VA בכפל באלף, כדי לחלק בוולטים ולקבל אמפר. כל שורה היא עומס יחיד.',
        ...data.map(d=>t`${d.s/1000}\,\cdot 1000=${d.s}\,\mathrm{VA}`)),
      row('מה מסמנת הכוכבית?', 'בשורת ההספקים כל איבר שייך לפאזה אחת. הקו מעל האות מציין גודל מרוכב. כשמחלקים את ההספק במתח מקבלים את צמוד הזרם. כדי לחזור לזרם הופכים את סימן הזווית של כל המנה.',
        t`\overline S_k=\overline U_k\cdot\overline I_k^*`,
        t`\overline I_k^*=\frac{\overline S_k}{\overline U_k}`,
        t`\overline I_k=\left(\frac{\overline S_k}{\overline U_k}\right)^*`)
    ] : [row('נעלם · זרם בכל ענף', 'בנוסחאון A, B, C מסמנות את הפאזות 1, 2, 3. מציבים בכל שורה את המתח שלה ואת כל העכבה בסוגריים. הסימון j הוא i במחשבון. אין צורך לפרק את העכבה ידנית.',
      t`\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A}`)]),
    ...data.map(({i,n,u,z,current,s,pf,voltage}) => {
      if (!power) return row('ענף '+n+' · מחלקים בעכבה', [
        'מתח הפאזה הראשונה בזווית אפס. הזרם מפגר כי ההיגב חיובי.',
        'במונה זווית של מינוס 120°. שימו לב לסימן שלה גם כשהמכנה מרוכב.',
        'כאן ההיגב שלילי. הזרם מקדים את מתח הפאזה השלישית.'
      ][i-1], t`I_${i}\approx\frac{${u}}{${z}}`,t`I_${i}\approx ${current.tex}\,\mathrm A`);
      const phi=(Math.acos(+pf)*180/Math.PI).toFixed(3);
      return row('ענף '+i+' · מההספק לזרם', [
        'מתח הייחוס בזווית אפס. הזווית של הזרם תהיה שלילית.',
        'בחילוק מחסרים את זווית המתח השלילית. קודם מקבלים זווית חיובית לצמוד הזרם, ואז מחליפים את הסימן.',
        'גם בפאזה השלישית הזרם מפגר אחרי המתח שלו. הזווית ביחס לייחוס עדיין חיובית.'
      ][i-1], t`\varphi_${i}=\cos^{-1}(${pf})\approx ${phi}^\circ`,
      t`\overline I_${i}\approx\left(\frac{${ph(s,phi)}}{${u}}\right)^*`,
      ...(i===2?[t`\angle\overline I_2^*\approx ${phi}^\circ-(${voltage.a}^\circ)\approx ${-current.a}^\circ`]:[]),
      t`\overline I_${i}\approx ${current.tex}\,\mathrm A`);
    }),
    row('חיבור וקטורי · חזרה למקור', 'שלושת הזרמים נכנסים לצומת. החץ של זרם האפס יוצא ממנו לכיוון המקור'+(power?' מ־N₂ ל־N₁':'')+'. בהמחשה מחברים ראש לזנב; החץ מההתחלה לסוף הוא הסכום. מחברים במחשבון עם הזוויות. '+shift,
      t`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,
      sum('I_N',data.map(d=>d.current.tex))),
    row('בדיקה · מה יקרה אם נהפוך את החץ?', 'הגודל נשמר. כפל במינוס אחת מסובב את הווקטור ב־180°. '+(last?'שמרו את הסכום בכיוון המקורי למונה של מילמן בסעיף ה׳.':power?'שמרו את הסכום המקורי לסעיף ב׳.':'להספק נשתמש בכל זרם בנפרד.'),
      t`I_N\approx ${b.total.tex}\,\mathrm A`,
      t`-I_N\approx ${ph(b.total.r,(+b.total.a+180).toFixed(2))}\,\mathrm A`)
  ];
  rows[power?1:0].scene={type:'neutral',stage:'connected',data:{
    phases:data.map(d=>d.voltage),neutral:{r:0,a:0}}};
  // The drawing grows with the three already-calculated branch currents.
  for (let i=0;i<3;i++) rows[(power?5:3)+i].scene={type:'currents',stage:'sum'+(i+1),data:visual};
  rows.at(-2).scene={type:'currents',stage:'result',data:visual};
  rows.at(-1).scene={type:'currents',stage:'reverse',data:visual};
  if (power) {
    rows[0].focus='line';
    rows[4].check=['אחרי חלוקה במתח, על מה מפעילים את הצמוד?', 'על המונה בלבד', 'על כל המנה', 1,
      'המתח עצמו כולל זווית. הצמדה של המונה בלבד תיתן בדרך כלל זווית שגויה.'];
    for (let i=0;i<3;i++) rows[5+i].focus='branch'+(i+1);
    rows.at(-2).math.push(t`\overline I_N\approx ${b.total.tex}\,\mathrm A`);
    const example={...row('הצמדה לעומת היפוך חץ',
      'לחצו על שני הכפתורים. בהצמדה של הזרם הראשון החץ משתקף ביחס לציר הממשי. בהיפוך כיוון של זרם מסובבים את החץ בחצי סיבוב.'),
      vector:{...data[0].current,conjugate:true}, source:page('3–4, 6')};
    rows.splice(6,0,example);
    rows.unshift(focus('return',row('מסמנים את כיוון הזרם באפס',
      'שלושת הענפים נפגשים ב־N₂ מימין. נבחר חץ חזרה מ־N₂ אל N₁. כרגע האפס שלם. הנתק ב־A יגיע בסעיף ב׳.')));
    rows[0].source='עמ׳ 2 בשאלון · החץ נוסף להמחשה';
    for (const item of rows) item.source ??= page(item.scene?.type==='currents' && ['result','reverse'].includes(item.scene.stage) ? '3' : '3, 6');
  }
  return rows;
}
function factor(b,part,last) {
  const [total,converted]=part.calc[3], a=polar(converted);
  const terms=b.data.map((d,k)=>rect(part.calc[k][1]));
  return [
    row('תוצאה קודמת · זרם של כל פאזה','לכל מתח מצמידים את הזרם של אותו עומס. הכוכבית הופכת את סימן הזווית של הזרם בלבד. המתח נשאר בזווית המקורית.',
      t`S=U_{phA}I_{phA}^*+U_{phB}I_{phB}^*+U_{phC}I_{phC}^*`,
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
      t`\cos\varphi_\Sigma=\cos(${a.a}^\circ)`)
  ];
}

function floating(b,part,last) {
  const {lines,calc}=part;
  const neutral=last?asPolar(calc[0][1]):polar(calc[0][1]);
  const visual={phases:b.data.map(d=>d.voltage),neutral:numericPhasor(neutral),
    ...(last?{loadVoltage:numericPhasor(polar(calc[1][1])),loadIndex:0}:{})};
  const rows=[
    scene(row('בודקים את מסלול החזרה',last?
      'מתחילים בקצוות התחתונים של העומסים ועוקבים שמאלה. ב־B המסלול נגמר לפני A. גם עם מגשר האיפוס, אין דרך מהכוכב אל C.':
      'ב־A נפתח רק מוליך האפס. N₁ נשארת מוארקת. N₂ עדיין מחוברת לשלושת העומסים, אבל הפוטנציאל שלה כבר לא נקבע על ידי האפס.',
      t`I_{N}=0\,\mathrm A`),'neutral','cut',visual),
    row('הנחת החישוב · עכבות קבועות',last?
      'בטבלה כבר נתונות העכבות. נשתמש בשלושתן כמו שהן. התנגדויות ההארקה אינן מחוברות לכוכב מעבר לנתק.':
      'העומסים נתונים בהספקים. מוצאים את העכבות לפי המתח והזרם לפני הנתק ושומרים אותן גם אחריו.',
      ...(last?b.data.map(d=>t`Z_${d.i}=${d.z}\,\Omega`):['Z_k=U_k/I_k']))
  ];
  // In the TN-C-S question the original positions of A, B and C are essential.
  // Keep its first cut step on the source scan, before the voltage diagram.
  if (last) delete rows[0].scene;
  if (!last) for (const {i} of b.data) {
    const j=lines.findIndex(s=>s.startsWith('Z_'+i+'='));
    rows.push(row('עכבת ענף '+i,[
      'מחלקים בשני מספרים מרוכבים. המתח במונה והזרם מסעיף א׳ במכנה.',
      'גם למתח וגם לזרם זווית שלילית. חלקו עם הזוויות כפי שהן.',
      'את שלוש התוצאות שומרים למכנה של מילמן. ההיגב חיובי בכל העומסים ההשראיים.'
    ][i-1], lines[j].replace('=',t`\approx`),lines[j+1].replace('=',t`\approx`)));
  }
  rows.push(row('מילמן · מתח הכוכב','בעמ׳ 4 האותיות A, B, C באינדקסים מציינות פאזות 1, 2, 3. הנקודות המסומנות באיור השאלה הן סימון נפרד. הקו מעל אות מציין גודל מרוכב.',millman),
    row('המונה · תוצאה קודמת','כל מנה במונה היא זרם מהמצב שבו האפס היה שלם. לכן אפשר להציב את הסכום ששמרנו בסעיף א׳, אף שבמוליך הפתוח עכשיו הזרם אפס.',
      t`\frac{U_1}{Z_1}+\frac{U_2}{Z_2}+\frac{U_3}{Z_3}`,t`\approx ${b.total.tex}\,\mathrm A`));
  if (!last) {
    const z=b.data.map(d=>lines[lines.findIndex(s=>s.startsWith('Z_'+d.i+'='))+1].match(/^=([\d.]+\+j[\d.]+)/)[1]);
    rows.push(row('המכנה · סכום המוליכויות','מוליכות מרוכבת היא אחת חלקי העכבה. היחידה S כאן היא סימנס. מחברים את שלוש המנות יחד.',
      t`Y_\Sigma=\frac1{Z_1}+\frac1{Z_2}+\frac1{Z_3}`,
      sum('Y_\\Sigma',z.map(v=>t`\frac1{${v}}`)),lines.find(s=>s.endsWith(t`\,S`)).replace('=',t`\approx`)),
    scene(row('מחלקים ועוצרים ב־N₂','בפתרון המלא V הוא אותו מתח שמסומן בנוסחאון U עם אינדקס N. מחלקים אמפר בסימנס ומקבלים וולט. זו כבר התשובה כי N₁ מוארקת. בהמחשה נקודת הכוכב משנה פוטנציאל; המוליכים אינם זזים.',
      t`U_N\approx\frac{${b.total.tex}}{${lines.find(s=>s.endsWith(t`\,S`)).slice(1).split('\\')[0]}}`,t`U_N\approx ${neutral.tex}\,\mathrm V`),'neutral','floating',visual));
    rows[0].focus='cut';
    rows[1].focus='return';
    for (const {i} of b.data) rows[i+1].focus='impedance'+i;
    rows[5].check=['במונה של מילמן נציב את סכום הזרמים מאיזה מצב?', 'לפני הנתק', 'אחרי הנתק', 0,
      'במונה מופיע מתח כל מופע במקור חלקי העכבה שלו. אלו הזרמים מסעיף א׳. אחרי הנתק צריך להפחית ממתח המופע גם את מתח הכוכב.'];
    rows[6].focus='return';
    rows[6].math.splice(1,0,t`=\overline I_1+\overline I_2+\overline I_3`);
    rows.unshift(focus('cut',row('עוקבים אחרי הנתק ב־A',
      'עקבו אחרי הקו התחתון לשני צדי A. משמאל מגיעים ל־N₁ ולאדמה. מימין מגיעים ל־N₂. השאלה מבקשת מתח בין שתי הנקודות האלה.',
      t`U_N=V_{N_2}-V_{N_1}=V_{N_2}-0`)));
    rows[0].source='שאלון 90624 · עמ׳ 2 · איור 1 וסעיף ב׳';
    for (const item of rows) item.source ??= page(item.focus==='return' || item.focus?.startsWith('impedance') ? '3–4' : '4 · סעיף 1.2');
    return rows;
  }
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

function capacitors(b,parts,letter) {
  const c=parts['ג'],d=parts['ד'],e=parts['ה'];
  const find=prefix=>c.lines.find(s=>s.startsWith(prefix));
  const target=find('Q_t=').match(/\\tan\(\\cos\^\{-1\}([\d.]+)/)[1];
  const p=find('P=').split('=').at(-1);
  const [,freq]=find('C=').match(/\\pi\\cdot(\d+)\\cdot/);
  const [,qc]=d.lines.find(s=>s.startsWith('Q_{C')).match(/\\cdot([\d.]+)/);
  const net=e.lines.find(s=>s.startsWith('Q_{net}='));
  const preciseQ=c.lines.find(s=>s.endsWith(t`\,kvar`)).split('=')[1].split('-')[0];
  const targetQ=c.lines.find(s=>s.startsWith('=') && s.includes('tan(')).split('=').at(-1);
  const farads=c.lines.find(s=>s.endsWith(t`\,F`)).slice(1).split('\\')[0];
  const remaining=net.split('=')[2].split('\\')[0];
  const oldAngle=(Math.atan2(+preciseQ,+p)*180/Math.PI).toFixed(4);
  const newAngle=(Math.atan2(+remaining,+p)*180/Math.PI).toFixed(2);
  const visual={lineVoltage:+b.line,p:+p,qLoad:+preciseQ,qStar:+qc,
    qDelta:parseFloat(d.lines.find(s=>s.startsWith('Q_{C')).split('=').at(-1))};
  if (letter==='ד') return [
    scene(row('תוצאה קודמת · קבלים בכוכב','אותם קבלים, אותו תדר ואותו קיבול. נניח לצורך השאלה שהקבלים מתאימים למתח שבמשולש.',
      t`Q_{C,Y}\approx ${qc}\,\mathrm{kvar}`),'capacitors','star',visual),
    scene(row('משווים מתח על קבל אחד','עקבו אחרי C₁. בכוכב הוא בין L₁ ובין נקודת הכוכב. במשולש הוא בין L₁ ל־L₂. בנוסחת הקבלים הסימון U עם אינדקס ph הוא המתח על קבל אחד בכל חיבור.',
      t`U_{ph,Y}=\frac{${b.line}}{\sqrt3}\,\mathrm V`,t`U_{ph,\Delta}=${b.line}\,\mathrm V`),'capacitors','voltage',visual),
    scene(row('מה גדל פי שלושה?', 'בנוסחה של עמ׳ 16 המתח בריבוע. כשמחלקים את ההספקים, הגורמים הקבועים מצטמצמים.',
      t`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`, ...d.lines.slice(0,2)),'capacitors','delta',visual),
    scene(row('מה קורה למקדם ההספק?', 'הסוללה מספקת יותר Q מהעומסים. בהמחשה Q חוצה את האפס ונשאר שלילי. גודלו קטן יותר ממה שנשאר בכוכב, לכן במקרה הזה המקדם גדל והופך למקדים. בסעיף ה׳ נחשב אותו.',
      t`Q_Y\approx ${preciseQ}-${qc}\approx ${targetQ}\,\mathrm{kvar}`,net),'capacitors','over',visual)
  ];
  if (letter==='ה') return [
    scene(row('ממה מחסרים את הסוללה?', 'חוזרים להספק התגובתי המקורי של העומסים. הסוללה במשולש מחליפה את הסוללה בכוכב. אין כאן שתי סוללות.',
      t`Q_{\mathrm{grid}}=Q_\Sigma-Q_{C,\Delta}`,net),'capacitors','over',visual),
    scene(row('מרכיבים הספק מרוכב','ההספק הפעיל של העומסים נשאר קבוע. Q שלילי מעיד על אופי קיבולי. מעבירים את ההספק להצגה פולארית במחשבון.',
      t`S_{\mathrm{grid}}\approx(${p}-j${Math.abs(+remaining)})\,\mathrm{kVA}`,
      t`\varphi_{\mathrm{grid}}\approx ${newAngle}^\circ`),'capacitors','over',visual),
    row('קוסינוס לזווית שקיבלנו','לחצו על כוכב ועל משולש באיור. במשולש הצלע של Q יורדת מתחת לציר. גודלה קטן יותר ולכן הזווית קרובה יותר לאפס. הסימן השלילי של Q מסביר למה מקדם ההספק מקדים.',
      t`\cos\varphi_{\mathrm{grid}}\approx\cos(${newAngle}^\circ)`)
  ];
  return [
    focus('target',row('הנחת הפתרון · חוזרים למצב התקין', 'הנתק הוזכר רק בסעיף ב׳. לפי שיטת הכיתה מניחים שמכאן האפס מחובר. היעד הוא מקדם ההספק של כלל העומסים לפי משולש ההספקים.',
      t`\cos\varphi_2=${target}\qquad f=${freq}\,\mathrm{Hz}`)),
    ...b.data.map(({s,pf,i},index)=>focus('branch'+i,cited('4, 6',row('ההספק המרוכב של L'+sub(i),[
      'זווית ההספק היא ההפרש בין זווית המתח לזווית הזרם. מתחילים בגודל מהטבלה ובזווית הפיגור החיובית של העומס.',
      'למתח של L₂ יש זווית שלילית. ההספק נקבע לפי הפיגור של הזרם ביחס למתח שלו, לכן גם כאן זווית ההספק חיובית.',
      'כל שלושת העומסים השראיים. בדקו שהחלק המדומה חיובי גם כאן. שומרים במחשבון את ההספק המרוכב לחיבור.'
    ][index],t`\overline S_${i}=${s/1000}\angle\cos^{-1}(${pf})`,
    t`\overline S_${i}\approx(${rect(c.calc[index][1])})\,\mathrm{kVA}`)))),

    scene(row('חיבור וקטורי · ההספק הכולל','מחברים ישירות את שלושת ההספקים בקילו־וולט־אמפר, כל אחד עם זווית מקדם ההספק שלו. החלק הממשי הוא P, המקדם של j הוא Q, והזווית היא הזווית הקיימת. שומרים במחשבון את מלוא הדיוק.',
      sum('S_\\Sigma',b.data.map(d=>t`${d.s/1000}\angle\cos^{-1}(${d.pf})`)),
      t`S_\Sigma\approx(${p}+j${preciseQ})\,\mathrm{kVA}`,
      t`P=${p}\,\mathrm{kW}\qquad Q\approx${preciseQ}\,\mathrm{kvar}`,
      t`\varphi_1=\arg S_\Sigma\approx ${oldAngle}^\circ`),'capacitors','before',visual),
    scene(row('נוסחת השיפור · עמ׳ 16','כאן 1 מסמן את המצב הקיים ו־2 את היעד. אלו שני מצבים של הרשת כולה. ההספק הפעיל נשאר קבוע. ההפרש נותן את הפיצוי הדרוש מכל הסוללה.',
      t`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`,
      t`\varphi_2=\cos^{-1}(${target})`,
      t`\begin{aligned}Q_C&\approx ${p}\big[\tan(${oldAngle}^\circ)\\&\qquad-\tan(\cos^{-1}${target})\big]\end{aligned}`,
      t`Q_C\approx ${qc}\,\mathrm{kvar}`),'capacitors','star',visual),
    row('בדיקה · כמה מספק קבל אחד?', 'הסוללה סימטרית. מחלקים את ההספק התגובתי בשלושה כדי לדעת מה חלקו של כל קבל. בהצבה לקיבול נחזור להספק הסוללה כולה.',
      t`Q_{C,1}=\frac{Q_C}{3}\approx\frac{${qc}}3`,
      t`Q_{C,1}\approx ${(+qc/3).toFixed(3)}\,\mathrm{kvar}`),
    row('ממירים לוואר','במכנה נציב וולט והרץ, לכן לפני הצבת הקיבול ממירים את כל הסוללה לוואר.',
      t`${qc}\cdot1000=${(+qc*1000).toFixed(1)}\,\mathrm{var}`),
    scene(row('קבל אחד בכוכב · עמ׳ 16','הגורם 3 במכנה כבר מביא בחשבון שלושה קבלים. בנוסחאון מופיע קירוב של 230 וולט. כאן נשמור את המתח מהנתון המדויק.',
      t`C=\frac{Q_C}{3\cdot 2\pi\cdot f\cdot U_{ph}^2}`,
      t`C\approx\frac{${(+qc*1000).toFixed(1)}}{3\cdot2\pi\cdot ${freq}\cdot (${b.line}/\sqrt3)^2}`,
      t`C\approx ${farads}\,\mathrm F`),'capacitors','star',visual),
    row('מפאראד למיקרופאראד','מכפילים במיליון. זה הקיבול של כל אחד משלושת הקבלים. נשמור אותו קבוע בסעיף הבא.',
      t`1\,\mathrm{F}=10^6\,\mu\mathrm{F}`,t`${farads}\cdot10^6=${+farads*1e6}\,\mu\mathrm{F}`)
  ];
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
      row('מה הפחת מודד?', 'הוא בודק את סכום הזרמים העוברים בטבעת. האפס פתוח. בהנחה שאין זליגה, הזרם שנכנס דרך פאזה אחת חוזר דרך הפאזות האחרות.', ...part.lines),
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
  const reference = ({'2d':page('16'),'2e':page('6, 16')})[key] || part.ref;
  if (['1a','1d','1e','3c','3d'].includes(key)) return {rows:words(key,part),reference};
  const b=branches(parts[number===1?'ב':'א'],number===2);
  if (['1b','2a','3a'].includes(key)) {
    const rows=currents(b,number===2,number===3);
    return {rows,reference:page(number===2?'3, 4, 6':'3')};
  }
  if (['1c','3b'].includes(key)) {
    const rows=factor(b,part,number===3);
    rows[0].vector={...b.data[0].current,conjugate:true};
    return {rows,reference:page('4, 6')};
  }
  if (['2b','3e'].includes(key)) return {rows:floating(b,part,number===3),reference};
  const rows=capacitors(b,parts,letter);
  if (letter==='ג') {
    rows[0].source='שאלון 90624 · עמ׳ 2 · התדר בפתיח והיעד בסעיף ג׳';
    rows.find(r=>r.scene?.stage==='before').source=page('4, 6');
  }
  for (const item of rows) item.source ??= page(letter==='ה'?'6, 16':'16 · סעיף 5');
  return {rows,reference:letter==='ג'?page('4, 6, 16'):reference};
}
