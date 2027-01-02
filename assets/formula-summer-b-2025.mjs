// Match the original equation within its own question, before KaTeX rendering.
export function summerBProofs({key, book, rules, card, step, current, phase}) {
  const r = String.raw, papers = new Map();
  function add(lines, proof) {
    for (const [number, tex] of lines) {
      const id = '2025-summer-b-' + number;
      if (!papers.has(id)) papers.set(id, new Map());
      const entries = papers.get(id);
      if (entries.has(key(tex))) throw new Error('Duplicate formula in '+id);
      entries.set(key(tex),proof);
    }
  }

  // Keep dimensions and symbols left-to-right inside the Hebrew explanation.
  function diagram(label, base, accent, labels, points=[]) {
    return '<svg role="img" aria-label="'+label+'" viewBox="0 0 320 164" style="display:block;width:100%;max-width:21rem;margin:.7rem auto" fill="currentColor" text-anchor="middle" font-size="16">'+
      '<path d="'+base+'" fill="none" stroke="currentColor" stroke-width="2"/>'+
      '<path d="'+accent+'" fill="none" stroke="var(--teal)" stroke-width="3"/>'+
      points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4"/>').join('')+
      labels.map(([x,y,t])=>'<text direction="ltr" x="'+x+'" y="'+y+'">'+t+'</text>').join('')+'</svg>';
  }
  const neutral=diagram('שני זרמים שווים בזווית של 120 מעלות. האלכסון הוא הסכום באותו גודל.',
    'M116 34H232l-10 -5m10 5l-10 5M116 34L58 134l1 -11m-1 11l10 -6M58 134H174L232 34M143 34A27 27 0 0 1 102.5 57.4',
    'M116 34L174 134l-10 -6m10 6l-1 -11',
    [[179,23,'I<tspan dy="4" font-size="12">A</tspan>'],[66,83,'I<tspan dy="4" font-size="12">B</tspan>'],[183,98,'I<tspan dy="4" font-size="12">N</tspan>'],[173,61,'120°'],[174,155,'−60°']],[[116,34]]);
  const ring=diagram('פורשים את הטבעת בין שני עותקים של אותה נקודת הזנה. מימין לנקודה הראשונה נשארים 115 מטר.',
    'M14 54H306','M179 76V92H306V76M179 54H306',
    [[14,34,'O'],[179,34,'A'],[218,34,'B'],[245,34,'C'],[306,34,'O'],[94,80,'150'],[199,78,'35'],[232,78,'25'],[275,78,'55'],[242,116,'115 m'],[155,151,'150 + 35 + 25 + 55 = 265 m']],
    [[14,54],[179,54],[218,54],[245,54],[306,54]]);
  const triangle=diagram('ההתנגדות וההיגב מאונכים זה לזה. גודל העכבה הוא היתר.',
    'M47 131H259V22M247 131V119H259','M47 131L259 22',
    [[153,153,'R'],[278,80,'X'],[126,68,'|Z|']]);
  const compensation=diagram('שתי אפשרויות לזרם הסליל. חמישה אמפר מתחת לזרם הקיבולי או חמישה מעליו.',
    'M28 79H292M50 72V86M160 72V86M270 72V86',
    'M160 54H50l9 -5m-9 5l9 5M160 54H270l-9 -5m9 5l-9 5',
    [[105,39,'−5 A'],[215,39,'+5 A'],[50,110,'61.44'],[160,110,'66.44'],[270,110,'71.44'],[160,138,'3 × Ic (A)']],[[160,79]]);
  const light=diagram('מבט מהצד. הזווית נמדדת מהאנך. המרחק האופקי מול הזווית.',
    'M56 19V132H267M56 120H68V132','M56 19L267 132M56 60A41 41 0 0 0 92.1 38.4',
    [[32,80,'h'],[155,154,'r'],[173,62,'d'],[88,70,'α']],[[56,19],[267,132]]);
  const plan=diagram('מבט מלמעלה. הנקודה הראשונה מול העמוד האמצעי והשנייה מול אמצע המרווח הבא. האלכסון המסומן הוא מרחק על הקרקע.',
    'M32 35H288M32 35V125H288M160 35V125M223 35V125M148 125V113H160',
    'M32 35L160 125',
    [[32,23,'1'],[160,23,'2'],[288,23,'3'],[97,26,'L'],[224,26,'L'],[189,65,'L/2'],[56,98,'6 m'],[110,69,'r'],[160,148,'A'],[223,148,'B']],
    [[32,35],[160,35],[288,35],[160,125],[223,125]]);

  const barn=[
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`S_{\max}=65\ \mathrm{kVA}=65000\ \mathrm{VA}`,
    r`I_b=\frac{65000}{\sqrt3\cdot400}`,
    r`I_b\approx93.82\ \mathrm A`,
    r`I_b\le I_n\le I'_z`,
    r`I_2\le1.45\cdot I'_z`,
    r`I'_z=I_z\cdot c`,
    r`I_n=100\ \mathrm A`,
    r`c=0.70`,
    r`I_n\le I_z\cdot c`,
    r`\frac{I_n}{c}\le I_z`,
    r`I_z\ge\frac{I_n}{c}`,
    r`I_{z,\min}=\frac{100}{0.70}`,
    r`I_{z,\min}\approx142.86\ \mathrm A`,
    r`I'_{z,50}=134\cdot0.70`,
    r`I'_{z,50}=93.80\ \mathrm A`,
    r`93.80<93.8194<100\quad[\mathrm A]`,
    r`I'_{z,70}=166\cdot0.70`,
    r`I'_{z,70}=116.20\ \mathrm A`,
    r`93.82\le100\le116.20\quad[\mathrm A]`,
    r`I_2=1.3\cdot I_n`,
    r`I_2=1.3\cdot100=130\ \mathrm A`,
    r`1.45\cdot I'_z=1.45\cdot116.20`,
    r`1.45\cdot I'_z=168.49\ \mathrm A`,
    r`130\le168.49\quad[\mathrm A]`,
    null, // Row 25 repeats the original expression in row 0.
    r`S_{\max}=12\ \mathrm{kVA}=12000\ \mathrm{VA}`,
    r`I_b=\frac{12000}{\sqrt3\cdot400}`,
    r`I_b\approx17.32\ \mathrm A`,
    r`\rho_{cu}=57^{-1}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,
    r`R_\Sigma=\frac{\rho}{A}\sum l_i`,
    r`R_L=\frac{1/57}{6}\cdot150`,
    r`R_L\approx0.43860\ \Omega`,
    r`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`,
    r`\begin{aligned}\Delta U&=\sqrt3\cdot\frac{12000}{\sqrt3\cdot400}\\ &\quad\cdot\left(\frac{150}{57\cdot6}\cdot\cos30^\circ+0\cdot\sin30^\circ\right)\end{aligned}`,
    r`\Delta U\approx11.395071\ \mathrm V`,
    r`\Delta U\approx11.40\ \mathrm V`,
    r`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,
    r`\Delta U_{\%}\approx\frac{11.395071}{400}\cdot100`,
    r`\Delta U_{\%}\approx2.85\%`,
    r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,
    r`U_{line}=\sqrt3\cdot U_{ph}`,
    r`U_{ph}=\frac{400}{\sqrt3}`,
    r`U_{ph}\approx230.94\ \mathrm V`,
    r`Z_l=R_l+jX_l`,
    r`Z_l=\frac{150}{57\cdot6}+j0\ \Omega`,
    r`Z_L+Z_E=Z_0+Z_{l,L}+Z_{l,PE}`,
    r`Z_L+Z_E=1.7\angle17^\circ+\frac{150}{57\cdot6}+\frac{150}{57\cdot6}`,
    r`Z_L+Z_E\approx(2.50291+j0.49703)\ \Omega`,
    r`Z_L+Z_E\approx2.55178\angle11.23^\circ\ \Omega`,
    r`I_{K1ph(L-GND)}=\frac{400/\sqrt3}{1.7\angle17^\circ+2\cdot\frac{150}{57\cdot6}}`,
    r`I_{K1ph(L-GND)}\approx90.50\angle(-11.23^\circ)\ \mathrm A`,
    r`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,
    r`Z_k=Z_{\mathrm{source}}+Z_l`,
    r`Z_k=1.7\angle17^\circ+\frac{150}{57\cdot6}`,
    r`Z_k\approx2.12331\angle13.54^\circ\ \Omega`,
    r`I_{k\max}=\frac{1.1\cdot400}{\sqrt3\cdot\left(1.7\angle17^\circ+\frac{150}{57\cdot6}\right)}`,
    r`I_{k\max}\approx119.64\angle(-13.54^\circ)\ \mathrm A`
  ];
  const explainBarn=(indices,ref,...parts)=>add(indices.map(i=>[1,barn[i]]),card(ref,parts.join('')));
  const choosePower = step('איזה שבר מתאים לנתון?',
    'בעומס תלת־מופעי מאוזן לוקחים כאן את העומס הנתון כעומס המרבי לתכנון. הזרם שמתקבל הוא זרם העבודה של הקו. בשבר הראשון משתמשים בהספק פעיל. כשההספק המדומה כבר נתון, מציבים ישירות את גודלו בשבר האחרון.',barn[0]);
  const allFarm = step('איזה זרם מגיע אל הלוח הראשי?',
    'הספק החווה כבר כולל את הרפת. כופלים באלף כדי לעבור מקילו־וולט־אמפר לוולט־אמפר ומחלקים במכפלה של שורש שלוש במתח השלוב בוולטים. שומרים את כל הספרות להשוואה עם כושר ההעמסה.',barn[1],barn[2],barn[3]);
  const justBarn = step('כמה זרם זורם בקו לרפת?',
    'לקו הזה נתון הספק משלו. כופלים באלף ומחלקים במכנה כולו. שומרים את התוצאה במחשבון למפל המתח. 25 אמפר הוא דירוג המא״ז ואינו זרם העבודה שחישבנו.',barn[26],barn[27],barn[28]);
  // Both feeders open the same original chain. Substitutions stay with their feeder.
  explainBarn([0],book+'20',choosePower,allFarm,justBarn);
  explainBarn([1,2,3],book+'20',choosePower,allFarm);
  explainBarn([26,27,28],book+'20',choosePower,justBarn);

  const protect=step('מה בודקים מול המפסק?',
    'זרם העבודה צריך להיות קטן מכוונון המפסק או שווה לו. הכוונון מוגבל מלמעלה על ידי הזרם המותר בתנאי ההתקנה. בודקים בנפרד גם את זרם הבדיקה הגבוה של המפסק.',barn[4],barn[5],barn[6]);
  explainBarn([4,5,6,7],rules,protect,
    step('מה נבחר בדוגמה?',
      'לחווה מתקבלים כ־93.82 אמפר. בוחרים לדוגמה מפסק אוטומטי מתכוונן ומכוונים ל־100 אמפר. עדיין נותר להוכיח ששני התנאים מתקיימים בחתך שנבחר.',barn[7]));
  const cableRule=rules+' · תקנה 6(ג) בעמ׳ 373–374, טבלאות 2–3 בעמ׳ 381, שיטה ל׳ והערה (4) בעמ׳ 400';
  const factor=step('אילו מקדמים מתאימים לכבל בצינור באדמה?',
    'בשיטה ל׳ קוראים בטבלה 2 בשורת הקרקע ב־60 מעלות ובעמודת הבידוד ל־90 מעלות. בטבלה 3 מופיע 1.10 בהתנגדות תרמית סגולית של 1.5 קלווין־מטר לוואט. הערה (4) בשורה ל״א מחריגה את שיטה ל׳ מהתיקון הזה. נשאר מקדם הטמפרטורה בלבד.',barn[8]);
  explainBarn([8,9,10,11,12,13],cableRule,protect,factor,
    step('איך חוזרים לזרם שבטבלה?',
      'מציבים בתנאי הימני את המכפלה של זרם הטבלה במקדם. מחלקים את שני האגפים במקדם החיובי ולכן כיוון האי־שוויון נשמר. כותבים את אותו תנאי עם זרם הטבלה בצד שמאל.',barn[9],barn[10],barn[11]),
    step('איפה עוצרים בחיפוש?',
      'מציבים את הכוונון באמפר ומחלקים במקדם. מחפשים את השורה הראשונה שבה הזרם בטבלה גדול מן המנה המלאה או שווה לה.',barn[12],barn[13]));
  explainBarn([14,15,16,17,18,19],cableRule+' · טבלה 90.6 בעמ׳ 394',protect,factor,
    step('מדוע 50 ממ״ר נכשל?',
      'בעמודת נחושת במעגל תלת־מופעי קוראים 134 אמפר. מכפילים במקדם ומקבלים פחות מזרם העבודה עצמו. אם נעגל מוקדם לעשירית אמפר נפספס את ההפרש.',barn[14],barn[15],barn[16]),
    step('מה קורה בחתך הבא?',
      'בשורת 70 ממ״ר קוראים 166 אמפר. מכפילים באותו מקדם. עכשיו הכוונון נמצא בין זרם העבודה לזרם המותר המתוקן. נשאר לבדוק את התנאי השני.',barn[17],barn[18],barn[19]));
  explainBarn([20,21,22,23,24],rules,
    step('למה יש שני מקדמים שונים?',
      'מתחילים בתנאי לזרם הבדיקה הגבוה. בשורה של מפסק אוטומטי מתכוונן בטבלת התקנה, היחס בין זרם הבדיקה הגבוה לבין הכוונון הוא 1.3.',barn[5],barn[20],barn[21]),
    step('מהו הגבול בצד הכבל?',
      'את 1.45 כופלים בזרם המותר אחרי תיקון עבור 70 ממ״ר. משווים באמפר. זרם הבדיקה של המפסק אינו עובר את הגבול וגם התנאי השני מתקיים.',barn[22],barn[23],barn[24]));

  explainBarn([29,30,31,32],book+'6 ו־8',
    step('מה מציבים עבור נחושת?',
      'בשורת הנחושת בעמוד 6 ההתנגדות הסגולית מופיעה בחזקה מינוס אחת. מקלידים אחד חלקי 57. בעמוד 8 מופיע הסכום לרשת עם חתך קבוע.',barn[29],barn[30]),
    step('למה האורך הוא 150 מטר?',
      'כאן יש קטע יחיד. מחלקים בשטח החתך של גיד אחד בממ״ר וכופלים באורכו במטרים. מקבלים התנגדות אחת באוהם. שומרים את השבר המלא להמשך.',barn[31],barn[32]));
  explainBarn([33,34,35,36],book+'6 · מפל מתח בקו תלת־מופעי',
    step('איזה זרם ואיזו זווית שייכים לקטע הזה?',
      'מציבים את זרם העבודה של הרפת ואת התנגדות הגיד. מכוונים את המחשבון למעלות ומשתמשים בזווית הרפת, 30 מעלות. לפי הוראת השאלה מציבים אפס בהיגב הכבל.',barn[33],barn[34]),
    step('מה נשמר במחשבון?',
      'מחשבים תחילה את שני האיברים בסוגריים. כופלים את הסכום בזרם ובשורש שלוש. את המפל המלא שומרים לחישוב האחוזים. מעגלים רק את התשובה בוולטים.',barn[35],barn[36]));
  explainBarn([37,38,39],book+'6',
    step('איזה מתח הוא מאה אחוז?',
      'מפל המתח התלת־מופעי מחושב בין המופעים, ולכן מחלקים את המפל השמור במתח השלוב של 400 וולט.',barn[37],barn[38]),
    step('מה מתאר האחוז?',
      'היחידות וולט חלקי וולט מצטמצמות. הכפל במאה נותן את המפל באחוזים בקטע מהלוח הראשי עד לוח הרפת בלבד.',barn[39]));

  const lineFault=step('מה נתון ומה מוסיפים למדידה?',
    'עכבת הלולאה בלוח הראשי כוללת את מסלול התקלה עד הלוח. לחישוב תקלה לגוף ברפת מניחים חזרה מתכתית במוליך ההגנה. מוסיפים למסלול את שני הגידים שבהמשך. במונה נדרש מתח מופע.',barn[40]);
  explainBarn([41,42,43],book+'3',
    step('בין אילו נקודות נמדד המתח?',
      '400 וולט הוא המתח בין שני מופעים. ברשת מאוזנת הוא גדול פי שורש שלוש ממתח המופע. מחלקים את שני האגפים בשורש שלוש.',barn[41]),
    step('מה מציבים במונה של זרם התקלה?',
      'מחלקים 400 בשורש שלוש. שומרים את הערך שבמחשבון ובוחרים את המתח הזה כייחוס בזווית אפס.',barn[42],barn[43]));
  const core=step('מהי עכבת גיד בודד?',
    'בעמוד 13 מפרידים בין התנגדות להיגב. שומרים בסעיף ה׳ על ההנחה מסעיף ד׳ שהיגב הכבל זניח. כך כל גיד תורם התנגדות ממשית בלבד. לעכבה שנמדדה בלוח הראשי עדיין יש זווית.',barn[44],barn[45]);
  const loopSum=step('איך מחברים עכבות בטור?',
    'כותבים את המדידה ואת שתי התוספות. במצב מרוכב ובמעלות מקלידים את המדידה בזווית 17 מעלות ומוסיפים את שתי ההתנגדויות. החלק הממשי גדל והחלק המדומה נשאר קבוע.',barn[46],barn[47]);
  const polar=step('איך בודקים את החיבור?',
    'מציגים את הסכום במלבני ואז בקוטבי, בלי להקליד מחדש את הספרות המעוגלות. הזווית קטנה כי הוספנו רק התנגדות.',barn[48],barn[49]);
  explainBarn([44,45,46,47,48,49],book+'11 ו־13',lineFault,core,loopSum,polar);
  explainBarn([40,50,51],book+'11 · מתח מופע בעמ׳ 3 ועכבת קו בעמ׳ 13',lineFault,
    step('מהו מתח המופע?', 'מחלקים את המתח השלוב בשורש שלוש ומשתמשים במתח הנקוב.',barn[41],barn[42],barn[43]),
    loopSum,polar,step('מה משמעות הסימן השלילי?',
      'מחלקים את מתח המופע בכל עכבת הלולאה. בחילוק מחסרים את זווית המכנה מזווית המונה. המונה בזווית אפס ולכן הזרם מפגר אחרי המתח בזווית העכבה.',barn[50],barn[51]));
  explainBarn([52,53,54,55,56,57],book+'11 ו־13 · תרחיש נוסף בלבד',
    step('מה חסר כדי לחשב קצר תלת־מופעי מרבי?',
      'הנוסחה דורשת עכבה שקולה למופע. עכבת הלולאה שנמדדה אינה מספקת את הנתון הזה. להמחשה בלבד מניחים שעכבת המקור למופע שווה מספרית למדידה.',barn[52]),
    step('מדוע כאן מוסיפים גיד אחד?',
      'בקצר סימטרי מחשבים מופע מייצג. אין חזרה דרך מוליך ההגנה. מוסיפים לעכבת המקור שהנחנו את עכבת גיד המופע בלבד.',barn[44],barn[45],barn[53],barn[54],barn[55]),
    step('למה התוצאה מותנית?',
      'כופלים את המתח השלוב במקדם המתח 1.1 פעם אחת ומחלקים בכל המכנה. התוצאה תלויה בהנחת עכבת המקור ואינה הזרם בתקלה לגוף.',barn[56],barn[57]));

  const homes=[
    r`P_{\rm group}=k\cdot\sum_i n_i P_i`,
    r`P_1=0.3\cdot(2.5+3+2+1.5)`,
    r`P_1=0.3\cdot9=2.7\ \mathrm{kW}`,
    r`P_2=0.2\cdot(1\cdot11+15\cdot1)`,
    r`P_2=0.2\cdot26=5.2\ \mathrm{kW}`,
    r`P_3=1\cdot(10\cdot0.1)=1\ \mathrm{kW}`,
    r`P_{ph}=2.7+5.2+1=8.9\ \mathrm{kW}`,
    r`P_{ph}=8.9\cdot1000=8900\ \mathrm W`,
    r`U_{line}=\sqrt3\cdot U_{ph}`,
    r`U_{ph}=\frac{400}{\sqrt3}\approx230.94\ \mathrm V`,
    r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
    r`I_{ph}=\frac{8900}{230\cdot0.95}`,
    r`I_{ph}\approx40.7323\ \mathrm A`,
    r`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`,
    r`\overline I_{N,A}=\overline I_{phA}+0+0`,
    r`|I_{N,A}|\approx40.73\ \mathrm A`,
    r`I_{ph}=\frac{8900}{(400/\sqrt3)\cdot0.95}\approx40.57\ \mathrm A`,
    null,
    r`\begin{aligned}\overline I_N&\approx40.7323\angle0^\circ\\&\quad+40.7323\angle(-120^\circ)+0\end{aligned}`,
    r`\overline I_N\approx40.73\angle(-60^\circ)\ \mathrm A`,
    r`I_b\le I_n\le I'_z`,
    r`I_2\le1.45\cdot I'_z`,
    r`I'_z=I_z\cdot c`,
    r`I_{b,N}\approx40.7323\ \mathrm A`,
    r`k_{N,\min}=\frac{|I_N|}{I_{\rm base}}`,
    r`k_{N,\min}\approx\frac{40.7323}{50}\approx0.81465`,
    r`100\cdot k_{N,\min}\approx81.5\%`,
    r`40.7323\le41\le I'_{z,N}\quad[\mathrm A]`,
    r`\begin{aligned}\overline I_N&\approx(40.7323\angle0^\circ\\&\quad+40.7323\angle0^\circ)+0+0\end{aligned}`,
    r`|I_N|\approx81.46\ \mathrm A`,
    r`I_{l1}=I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}`,
    r`I_{phA}\cdot Z_A=\overline U_{phA}-\overline U_N`,
    r`0\cdot Z_A=230\angle0^\circ-\overline U_N`,
    r`\overline U_N=230\angle0^\circ-0`,
    r`|U_{N,PE}|\approx230\ \mathrm V`,
    r`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`,
    r`Z_L+Z_E=7\angle0^\circ\ \Omega`,
    r`I_{K1ph(L-GND)}=\frac{230\angle0^\circ}{7\angle0^\circ}`,
    r`I_{K1ph(L-GND)}=\frac{230}{7}\angle(0^\circ-0^\circ)`,
    r`I_{K1ph(L-GND)}\approx32.86\angle0^\circ\ \mathrm A`,
    r`|I_f|\ge10\cdot I_{\Delta n}`,
    r`I_{\Delta n}\le\frac{|I_f|}{10}`,
    r`\frac{230/7}{10}=\frac{23}{7}\ \mathrm A\approx3.286\ \mathrm A`,
    r`30\ \mathrm{mA}=0.030\ \mathrm A`,
    r`10\cdot0.030=0.30\ \mathrm A<32.86\ \mathrm A`,
    r`R_E\le\frac{U}{I_{\Delta n}}`
  ];
  const explainHomes=(indices,ref,...parts)=>add(indices.map(i=>[2,homes[i]]),card(ref,parts.join('')));
  const demandRef='שאלה 2 · טבלת הצרכנים במבנה בודד, עמודות הכמות, ההספק ומקדם ההתלכדות';
  const demandRule=step('מה מסכמים בתוך כל קבוצה?',
    'זו דרך לכתוב את הוראות הטבלה. בכל שורה כופלים את מספר הצרכנים בהספק ליחידה בקילוואט. סימן הסכום מורה לחבר את המכפלות בשורות שחולקות אותו תא של מקדם ההתלכדות.',homes[0]);
  explainHomes([0],demandRef,demandRule,
    step('מה עושה מקדם ההתלכדות?',
      'הוא קובע איזה חלק מההספק המותקן צפוי לפעול יחד. מכפילים בו את סכום הקבוצה פעם אחת. לדוגמה, מקדם של 0.3 פירושו שלושים אחוז. את מקדם ההספק הממוצע שומרים לחישוב הזרם.'));
  explainHomes([1,2],demandRef,demandRule,
    step('מה משותף לארבע השורות הראשונות?',
      'יש דוד אחד, תנור אחד, מכונת כביסה אחת ומזגן אחד. מכפלה באחת משאירה את ההספק של כל מכשיר כפי שהוא. מחברים את ארבעת ההספקים בסוגריים ומקבלים 9 קילוואט מותקנים.',homes[1]),
    step('כמה צפוי לפעול יחד?',
      'כופלים את הסכום ב־0.3. התוצאה בקילוואט היא התרומה של ארבעת המכשירים לביקוש במבנה אחד.',homes[2]));
  explainHomes([3,4],demandRef,demandRule,
    step('למה מופיע הכפל בחמש עשרה?',
      'בטבלה רשומה עמדת טעינה אחת של 11 קילוואט. בכל אחד מחמישה עשר בתי התקע מניחים עומס של קילוואט אחד. מבצעים את שתי המכפלות ומחברים בתוך הסוגריים.',homes[3]),
    step('על אילו שורות חל המקדם?',
      'התא של 0.2 משותף לטעינה ולבתי התקע. מכפילים בו את מלוא 26 הקילוואט המותקנים בקבוצה.',homes[4]));
  explainHomes([5],demandRef,demandRule,
    step('מה פירוש המקדם בשורת התאורה?',
      'מכפילים עשרה גופי תאורה ב־0.1 קילוואט לגוף. המקדם הוא אחת ולכן מלוא ההספק של התאורה נכלל בביקוש.',homes[5]));
  explainHomes([6,7],demandRef,demandRule,
    step('כמה פעמים משתמשים בטבלה?',
      'בסעיף א׳ מחפשים את הזרם במבנה א׳ בלבד. מחברים את שלוש התוצאות אחרי ההתלכדות. כל ההספק הזה מוזן במופע אחד.',homes[2],homes[4],homes[5],homes[6]),
    step('למה להמיר לוואט?',
      'כשמציבים מתח בוולטים ורוצים לקבל זרם באמפר, מציבים הספק פעיל בוואט. בכל קילוואט יש אלף ואט.',homes[7]));

  const voltageRef=book+'3 · מתח מופע וזרם במופע. מתח מופע נומינלי מופיע גם בחיבור כוכב בעמ׳ 16';
  const homesVoltage=step('איזה מתח מקבל מבנה בודד?',
    '400 וולט הוא המתח בין שני מופעים. כל מבנה מחובר בין מופע לאפס. ברשת מאוזנת מחלקים את שני אגפי הקשר בשורש שלוש כדי לבודד את מתח המופע.',homes[8],homes[9]);
  explainHomes([8,9],voltageRef,homesVoltage,
    step('מדוע מופיעים שני ערכים?',
      'במחשבון מחלקים 400 בשורש שלוש. המנה היא כ־230.94 וולט. בשיעור משתמשים במתח המופע הנומינלי המקובל של 230 וולט. עיגול המנה לוולט שלם היה נותן 231 וולט.'));
  const homesCurrent=step('באיזה שבר משתמשים?',
    'הנוסחאון נותן שלוש דרכים לחישוב זרם במופע. כאן ידועים ההספק הפעיל ומקדם ההספק, לכן בוחרים בשבר הראשון. האות U בשבר הזה היא המתח על הצרכן החד־מופעי.',homes[10]);
  const homesSubstitute=step('מה מקלידים?',
    'בשיעור בוחרים במתח הנומינלי של 230 וולט. מחלקים את ההספק בוואט במכפלה שבסוגריים. מקלידים <bdi dir="ltr">8900 ÷ (230 × 0.95) =</bdi>. הערך 0.95 בטבלה הוא כבר הקוסינוס. שומרים את התוצאה המלאה להמשך.',homes[11],homes[12]);
  explainHomes([10,11,12],voltageRef,homesCurrent,homesVoltage,homesSubstitute);
  explainHomes([16],voltageRef,homesCurrent,homesVoltage,
    step('איך בודקים את הדרך השנייה?',
      'מחליפים רק את המתח במנה המלאה. מקלידים <bdi dir="ltr">8900 ÷ ((400 ÷ √3) × 0.95) =</bdi>. מתח גבוה מעט יותר באותו הספק מקטין מעט את הזרם. גם כאן זה גודל הזרם שחוזר באפס של המבנה.',homes[16]));

  const neutralRef=book+'3 · זרם האפס והפרש הזוויות בין המופעים';
  const sumCurrents=step('מה פירוש הקו שמעל כל זרם?',
    'כל זרם מתואר בגודל ובזווית. בוחרים את כיוון הייחוס של זרם האפס בחזרה למקור ומחברים את זרמי המופעים שנכנסים לקטע הנבדק. אם מופע אינו מזין עומס בקטע הזה, מציבים עבורו אפס.',homes[13]);
  // Both parts use the same sum from p. 3. Only a specific substitution should resolve the wiring.
  explainHomes([13],neutralRef,sumCurrents,
    step('על איזה קטע מסתכלים?',
      'בסעיף א׳ בודקים רק את הענף של מבנה א׳ אחרי הפיצול. בסעיף ב׳ חוזרים לקטע המשותף לפני הפיצול ומביאים בחשבון גם את מבנה ב׳. זיהוי המופעים קובע באילו איברים להציב את הזרמים.'));
  explainHomes([14,15],neutralRef,sumCurrents,homesCurrent,homesSubstitute,
    step('לאן חוזר הזרם בענף א׳?',
      'למבנה נכנסים מופע אחד ואפס. בהעדר זליגה, האפס הוא מסלול החזרה היחיד. שני המופעים האחרים אינם משתתפים בענף הזה ולכן גודל הזרם באפס שווה לגודל זרם המופע.',homes[14],homes[15]));
  explainHomes([18,19],neutralRef,sumCurrents,
    step('איך קובעים את הזוויות?',
      'נניח שני מבנים זהים על מופעים שונים, עם אותה זווית הסטה ביחס למתח בכל מבנה ובלי הרמוניות משמעותיות. לוקחים את הזרם הראשון כייחוס בזווית אפס. בסדר המופעים שבחרנו הזרם השני מפגר אחריו ב־120 מעלות. במופע השלישי אין עומס.',homes[18]),
    step('איך מחברים במחשבון?',
      'בוחרים מצב מרוכב <bdi dir="ltr">CMPLX</bdi> ומעלות <bdi dir="ltr">DEG</bdi>. מקלידים את הזרם הראשון כמספר ממשי חיובי. לוחצים על חיבור, פותחים סוגריים ומקלידים את אותו גודל. לוחצים על מקש הזווית <bdi dir="ltr">∠</bdi> ואז <bdi dir="ltr">(−) 120</bdi> במקש הסימן השלילי. סוגרים סוגריים ומציגים את הסכום בצורה קוטבית <bdi dir="ltr">r∠θ</bdi>.'),
    step('איך בודקים את התוצאה באיור?',
      'משלימים מקבילית. האלכסון היוצא מהראשית חוצה את הזווית בין החצים השווים. הוא פונה 60 מעלות מתחת לזרם הראשון, ואורכו כאורך כל חץ. לכוונון לוקחים את הגודל באמפר.'+neutral,homes[19]));
  explainHomes([28,29],neutralRef+' · תרחיש חלופי',sumCurrents,
    step('מה ישתנה אם שני המבנים יקבלו אותו מופע?',
      'בהנחת עומסים זהים, שני הזרמים באותה זווית. מחברים את שניהם בתוך האיבר הראשון של הנוסחה. שני המופעים האחרים נשארים ללא עומס.',homes[28]),
    step('האם מפסק של 50 אמפר עדיין מתאים?',
      'כופלים את הזרם השמור של מבנה אחד בשתיים. גם במופע המשותף וגם באפס הזרם חורג מ־50 אמפר. נדרשת בחינה מחדש של החלוקה למופעים, המפסק והמוליכים.',homes[29]));

  const neutralRules=rules+' · תקנה 3 בעמ׳ 372 ותקנה 12(2) בעמ׳ 377 · זרם האפס לפי '+book+'3';
  const neutralLoad=step('איזה זרם צריך לשאת מוליך האפס?',
    'בחיבור לשני מופעים שונים בתנאים שהנחנו, לוקחים את גודל הסכום הווקטורי לפני העיגול. זה זרם העבודה הצפוי באפס המשותף.',homes[19],homes[23]);
  const neutralTrip=step('מה מגביל את הכוונון?',
    'תקנה 3(ג) דורשת חתך שימנע התחממות יתר של האפס. בשאלה נתבקשנו לכוונן הגנת עומס יתר. הכוונון צריך להיות לפחות זרם העבודה ולכל היותר הזרם המותר במוליך בתנאי ההתקנה.',homes[20]);
  const neutralCheck=step('מה עוד דרוש לבחירה?',
    'כופלים את הזרם המותר מהטבלה במקדם התיקון המשוקלל. בטבלה בעמ׳ 373 בשורה של מפסק אוטומטי הניתן לכוונון, זרם הבדיקה הגבוה הוא פי 1.3 מהכוונון. משווים אותו לגבול של פי 1.45 מהזרם המותר המתוקן. נתוני המוליך ותנאי ההתקנה חסרים. לפי תקנה 12(2), מבטח במוליך האפס חייב להפסיק בו־זמנית גם את מוליכי המופעים.',homes[21],homes[22]);
  explainHomes([20,21,22,23],neutralRules,neutralLoad,neutralTrip,neutralCheck);
  const fraction=step('מה מייצג מאה אחוז?',
    'בשאלה נקבע מפסק מתכוונן בעל ארבעה קטבים. בסיס הכוונון באמפר חסר. לצורך הדוגמה נניח בסיס של 50 אמפר. החלק המזערי לפי העומס הוא היחס בין זרם העבודה באפס לבסיס שבחרנו.',homes[24]);
  const percentSetting=step('איך עוברים מיחס לאחוזים?',
    'מחלקים את גודל הזרם השמור ב־50. יחידות האמפר מצטמצמות. כופלים את המנה במאה ומעגלים את התצוגה לעשירית האחוז. הערך הזה תלוי בבסיס הכוונון.',homes[25],homes[26]);
  explainHomes([24,25,26],neutralRules+' · הגדרה של אחוז הכוונון',neutralLoad,neutralTrip,fraction,percentSetting);
  explainHomes([27],neutralRules,neutralLoad,neutralTrip,
    step('איזו דרגה אפשר לבדוק?',
      'אם המפסק מאפשר כוונון באמפרים שלמים, 41 היא הדרגה הראשונה שאינה נמוכה מזרם העבודה. אם יש רק דרגות של 50% ושל 100% מבסיס של 50 אמפר, הדרגה הנמוכה נותנת 25 אמפר בלבד. אפשר לשקול את הדרגה המלאה רק אם המוליך מתאים ל־50 אמפר ושאר תנאי ההגנה מתקיימים.',homes[27]),neutralCheck);

  const openRef=book+'4 · סעיף 1.2, מציאת הזרמים אחרי ניתוק האפס. בשאלה 2 הנתק בענף א׳ בלבד';
  const openN=step('איזו נקודה איבדה את החיבור לאפס המקור?',
    'הנתק בנקודה A נמצא אחרי הפיצול למבנים. פס האפס במבנה א׳ נשאר מחובר למופע דרך צרכן בעל עכבה סופית. משתמשים בשורת הזרם של ענף אחד. מתח האפס בנוסחה הוא מתח הפס המקומי ביחס לאפס המקור.',homes[30]);
  const noReturn=step('מדוע מציבים זרם אפס?',
    'כופלים את שני האגפים בעכבת הצרכן. בהעדר דרך חזרה חלופית ובמדידה אידיאלית אין מעגל סגור. הזרם מתאפס, ואת מתח המופע של מבנה א׳ בוחרים כעת כייחוס בזווית אפס.',homes[31],homes[32]);
  const openVoltage=step('לאיזה מתח מגיע הפס?',
    'המכפלה של אפס בעכבה סופית היא אפס. מוסיפים את מתח הפס לשני האגפים ומחסרים את המפל האפסי על הצרכן. הפס מגיע למתח המופע.',homes[33]);
  explainHomes([30,31,32],openRef,openN,noReturn);
  explainHomes([33,34],openRef,openN,noReturn,openVoltage,
    step('מה יראה מד מתח בעל התנגדות גבוהה?',
      'אם הארקת המתקן קרובה לפוטנציאל אפס המקור, המד יראה בקירוב את גודל מתח המופע. גם כשהצרכן חדל לעבוד, הפס עלול להיות מסוכן למגע. בלי צרכן מחובר אין די נתונים לקביעת מתח הפס. ענף ב׳ שומר על מסלול החזרה שלו.',homes[34]));

  const faultRef=book+'11 · קצר חד־מופעי לאדמה. עכבת הלולאה נמדדה במבנה א׳ בסעיף ד׳';
  const faultPath=step('באיזה מעגל מתרחשת התקלה?',
    'חוזרים לאפס תקין. בתקלה ממופע לגוף מתכתי מוארק, הזרם עובר במופע וחוזר דרך מוליך ההגנה, ההארקה המקומית, האדמה והארקת המקור. מחלקים את מתח המופע בעכבת המסלול כולו.',homes[35]);
  const measuredLoop=step('מה כוללים שבעת האוהם?',
    'המדידה בסעיף ד׳ כבר כוללת את מסלול ההלוך והחזרה. לכן מציבים אותה במקום כל הסכום במכנה. הסימן הצמוד לספרה 7 מציין זווית, ואחריו כתוב אפס מעלות.',homes[36]);
  const dividePolar=step('איך מחלקים בצורה קוטבית?',
    'מציבים את מתח המופע הנומינלי בזווית אפס. מחלקים את הגדלים ומחסרים מזווית המונה את זווית המכנה. שתי הזוויות הן אפס ולכן מספיק להקליד <bdi dir="ltr">230 ÷ 7 =</bdi>. שומרים את המנה המלאה לבדיקת הפחת.',homes[37],homes[38],homes[39]);
  explainHomes([35,36],faultRef,faultPath,measuredLoop);
  explainHomes([37,38,39],faultRef,faultPath,measuredLoop,dividePolar,
    step('מול איזה כוונון משווים?',
      'זרם התקלה קטן מכוונון המופע של 50 אמפר בדוגמה, ולכן אין לסמוך על הגנת זרם היתר לניתוק התקלה הזאת. כוונון האפס מסעיף ב׳ נועד לעומס במוליך האפס. זרם התקלה כאן חוזר באדמה.'));

  const tripRef='תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1,000 וולט), תקנות 68–71, עמ׳ 146–147';
  const loopRule=step('מתי בודקים את היחס של פי עשרה?',
    'כשהשימוש במפסק מגן כהגנה בלעדית מותר לפי תקנה 68, חלופת הלולאה בתקנה 70 דורשת זרם תקלה צפוי של לפחות פי עשרה מזרם ההפעלה הנומינלי של מפסק המגן. בודקים גם את תנאי ההתקנה והניתוק בתקנות 69 ו־71.',homes[40]);
  const tripLimit=step('איך מוצאים את הגבול העליון?',
    'מחלקים את שני האגפים בעשר. המספר חיובי ולכן כיוון האי־שוויון נשמר. כותבים את זרם ההפעלה בצד שמאל כך שרואים מיד שהוא מוגבל מלמעלה.',homes[41]);
  explainHomes([40,41],tripRef,loopRule,tripLimit);
  explainHomes([42],tripRef+' · זרם התקלה לפי '+book+'11',faultPath,measuredLoop,dividePolar,loopRule,tripLimit,
    step('מה משמעות התוצאה?',
      'מחלקים בעשר את המנה השמורה. הגבול המדויק הוא 23 חלקי 7 אמפר. הערך העשרוני מעוגל לתצוגה בלבד. בבחירה אין לעגל את הגבול כלפי מעלה. בדיקת הלולאה לבדה אינה קובעת את רגישות הפחת הנדרשת למעגלים הסופיים.',homes[42]));
  explainHomes([43,44],tripRef+' · תקנות החשמל (התקנת לוחות במתח עד 1,000 וולט), תקנה 29(ד), עמ׳ 211',loopRule,
    step('מדוע בודקים 30 מיליאמפר?',
      'בלוח במתקן דירתי נדרשת הגנה לכל מעגל סופי בזרם דלף של עד 30 מיליאמפר. מחלקים באלף כדי לעבור ממיליאמפר לאמפר. אם אותו מפסק משמש גם להגנה בלעדית, תקנה 69 קובעת זרם הפעלה נומינלי של 0.03 אמפר לפחות.',homes[43]),
    step('האם בדיקת הלולאה מתקיימת?',
      'כופלים את זרם ההפעלה בעשר ומשווים באמפר לזרם התקלה שחישבנו. הזרם הצפוי גדול מהנדרש. עדיין צריך להוכיח שהשימוש בהגנה בלעדית מותר ויתר תנאיה מתקיימים.',homes[44]));
  explainHomes([45],tripRef+' · תקנה 70, חלופת האלקטרודה המקומית',
    step('מהו הגבול לפי האלקטרודה?',
      'בתחילת עמ׳ 147 מופיעה נוסחה לערך המרבי. מחלקים את המתח שקובעת התקנה בזרם ההפעלה של מפסק המגן באמפר. במתקן בעל סכנה מוגברת כמפורט בתקנה משתמשים ב־24 וולט, ובמתקנים אחרים ב־50 וולט. התוצאה באוהם.',homes[45]),
    step('איזו התנגדות משווים לגבול הזה?',
      'כאן נדרשת התנגדות האלקטרודה המקומית של המתקן כלפי המסה הכללית של האדמה. באיור 2 אותו סימון מופיע ליד הארקת השיטה בשנאי. גם שבעת האוהם שנמדדו שייכים ללולאה כולה. חסרה מדידה נפרדת של האלקטרודה המקומית כדי להכריע לפי חלופה זו.'));

  const grid=[
    r`\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r`,
    r`I_a=I\cdot\cos\varphi^\circ`,
    r`I_r=I\cdot\sin\varphi^\circ`,
    r`\mathrm{PF}=\cos\varphi\quad\Rightarrow\quad\varphi=\cos^{-1}(\mathrm{PF})`,
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`I_A=\frac{60000}{\sqrt3\cdot400\cdot0.84}`,
    r`I_A\approx103.09826\ \mathrm A`,
    r`\varphi_A=\cos^{-1}(0.84)\approx32.85988^\circ`,
    r`\overline I_A\approx103.09826\angle(-32.85988^\circ)\ \mathrm A`,
    r`\overline I_A\approx86.6025-j55.9397\ \mathrm A`,
    r`I_B=\frac{80000}{\sqrt3\cdot400}`,
    r`I_B\approx115.47005\ \mathrm A`,
    r`\varphi_B=\cos^{-1}(0.78)\approx38.73942^\circ`,
    r`\overline I_B\approx115.47005\angle(-38.73942^\circ)\ \mathrm A`,
    r`\overline I_B\approx90.0666-j72.2588\ \mathrm A`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`\varphi_C=\cos^{-1}(0.9)\approx25.84193^\circ`,
    r`S_C=\frac{50000}{\sin(\cos^{-1}(0.9))}\approx114707.87\ \mathrm{VA}`,
    r`I_C=\frac{50000/\sin(\cos^{-1}(0.9))}{\sqrt3\cdot400}`,
    r`I_C\approx165.56654\ \mathrm A`,
    r`\overline I_C\approx165.56654\angle(-25.84193^\circ)\ \mathrm A`,
    r`\overline I_C\approx149.0099-j72.1688\ \mathrm A`,
    r`U_1=U_2\quad\Rightarrow\quad I_0=0\ \mathrm A`,
    r`\overline I_{U1}=\frac{\begin{gathered}\overline I_A\cdot(l_{AB}+l_{BC}+l_{CU2})\\{}+\overline I_B\cdot(l_{BC}+l_{CU2})\\{}+\overline I_C\cdot(l_{CU2})\end{gathered}}{l_{U1A}+l_{AB}+l_{BC}+l_{CU2}}\pm I_0`,
    r`l_{\Sigma}=150+35+25+55=265\ \mathrm m`,
    r`d_A=35+25+55=115\ \mathrm m`,
    r`d_B=25+55=80\ \mathrm m`,
    r`d_C=55\ \mathrm m`,
    r`\overline I_{OA}=\frac{\overline I_A\cdot115+\overline I_B\cdot80+\overline I_C\cdot55}{150+35+25+55}+0`,
    r`\overline I_{OA}\approx\frac{\begin{gathered}(86.6025\!-\!j55.9397)\!\cdot\!115\\{}+(90.0666\!-\!j72.2588)\!\cdot\!80\\{}+(149.0099\!-\!j72.1688)\!\cdot\!55\end{gathered}}{265}+0`,
    r`\overline I_{OA}\approx95.6987-j61.0681\ \mathrm A`,
    r`\overline I_{OA}\approx113.52\angle(-32.54^\circ)\ \mathrm A`,
    r`\overline I_{OA}=\overline I_A+\overline I_{AB}`,
    r`\overline I_{AB}=\overline I_{OA}-\overline I_A`,
    r`\begin{aligned}\overline I_{AB}&\approx(95.6987-j61.0681)\\&\quad-(86.6025-j55.9397)\end{aligned}`,
    r`\overline I_{AB}\approx9.0962-j5.1284\ \mathrm A`,
    r`\overline I_{AB}\approx10.44\angle(-29.41^\circ)\ \mathrm A`,
    r`\overline I_{AB}+\overline I_{CB}=\overline I_B`,
    r`\overline I_{CB}=\overline I_B-\overline I_{AB}`,
    r`\begin{aligned}\overline I_{CB}&\approx(90.0666-j72.2588)\\&\quad-(9.0962-j5.1284)\end{aligned}`,
    r`\overline I_{CB}\approx80.9704-j67.1304\ \mathrm A`,
    r`\overline I_{CB}\approx105.18\angle(-39.66^\circ)\ \mathrm A`,
    r`\overline I_{OC}=\overline I_C+\overline I_{CB}`,
    r`\begin{aligned}\overline I_{OC}&\approx(149.0099-j72.1688)\\&\quad+(80.9704-j67.1304)\end{aligned}`,
    r`\overline I_{OC}\approx229.9803-j139.2992\ \mathrm A`,
    r`\overline I_{OC}\approx268.88\angle(-31.20^\circ)\ \mathrm A`,
    r`I_{U1}+I_{U2}=I_A+I_B+I_C`,
    r`\overline I_{OA}+\overline I_{OC}\approx325.6791-j200.3673\ \mathrm A`,
    r`\overline I_A+\overline I_B+\overline I_C\approx325.6791-j200.3673\ \mathrm A`,
    null,
    r`P_A=60\ \mathrm{kW}`,
    r`P=S\cdot\cos\varphi=\frac{Q}{\sin\varphi}\cdot\cos\varphi`,
    r`P_B=80\cdot0.78=62.4\ \mathrm{kW}`,
    r`P_C=\frac{50}{\sin(\cos^{-1}(0.9))}\cdot0.9`,
    r`P_C=\frac{50}{\tan(\cos^{-1}(0.9))}\approx103.237\ \mathrm{kW}`,
    r`\begin{aligned}P_\Sigma&\approx60+62.4+103.237\\&\approx225.637\ \mathrm{kW}\end{aligned}`,
    r`P_\Sigma\approx225637.08\ \mathrm W`,
    r`\Delta P_{\%}=\frac{\Delta P}{P_\Sigma}\cdot100`,
    r`\Delta P_{\max}=\frac{1.5}{100}\cdot P_\Sigma\approx3384.56\ \mathrm W`,
    r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
    r`A=\frac{300\cdot\rho}{\Delta P_{\%}\cdot P_\Sigma}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,
    r`\begin{aligned}\sum_{1}^{4} I_i^2\cdot l_i&\approx113.5234^2\cdot150\\&\quad+10.4423^2\cdot35\\&\quad+268.8777^2\cdot55\\&\quad+105.1794^2\cdot25\end{aligned}`,
    r`\sum_{1}^{4}I_i^2\cdot l_i\approx6189755.32\ \mathrm{A^2\,m}`,
    r`\begin{aligned}A_{\min}&\approx\frac{300\cdot(1/58)}{1.5\cdot225637.08}\cdot6189755.32\\&\approx\frac{3\cdot(1/58)}{3384.56}\cdot6189755.32\end{aligned}`,
    r`A_{\min}\approx94.59\ \mathrm{mm^2}`,
    r`A=95\ \mathrm{mm^2}`,
    r`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n}I_i^2\cdot l_i`,
    r`\Delta P_{95}\approx\frac{3\cdot(1/58)}{95}\cdot6189755.32`,
    r`\Delta P_{95}\approx3370.10\ \mathrm W`,
    r`\begin{aligned}\Delta P_{\%}&\approx\frac{3370.10}{225637.08}\cdot100\\&\approx1.494\%<1.5\%\end{aligned}`,
    r`\begin{aligned}\Delta P_{70}&\approx\frac{3\cdot(1/58)}{70}\cdot6189755.32\\&\approx4573.71\ \mathrm W\end{aligned}`,
    r`P_O=46\cdot0.95=43.7\ \mathrm{kW}`,
    r`P'_\Sigma\approx225.637+43.7=269.337\ \mathrm{kW}`,
    r`\begin{aligned}A'_{\min}&\approx\frac{300\cdot(1/58)}{1.5\cdot269337.08}\cdot6189755.32\\&\approx79.25\ \mathrm{mm^2}\end{aligned}`,
    r`\Delta U=\Delta U_a+\Delta U_r`,
    r`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot\sum_{1}^{n}I_{ri}\cdot l_i`,
    r`X_0\approx0\quad\Rightarrow\quad\Delta U_r\approx0`,
    r`\Delta U_a=\frac{\sqrt3\cdot\rho}{A}\cdot\sum_{1}^{n}I_{ai}\cdot l_i`,
    r`\Delta U_{OAB}\approx\frac{\sqrt3\!\cdot\!(1/58)}{95}\!\cdot\!\left[\begin{gathered}95.6987\!\cdot\!150\\{}+9.0962\!\cdot\!35\end{gathered}\right]`,
    r`\Delta U_{OAB}\approx4.6125\ \mathrm V`,
    r`U_B=U_O-\Delta U_{OAB}`,
    r`U_B\approx400-4.6125\approx395.39\ \mathrm V`,
    r`\Delta U_{OCB}\approx\frac{\sqrt3\!\cdot\!(1/58)}{95}\!\cdot\!\left[\begin{gathered}229.9803\!\cdot\!55\\{}+80.9704\!\cdot\!25\end{gathered}\right]`,
    r`\Delta U_{OCB}\approx4.6125\ \mathrm V`,
    r`\begin{aligned}U_A&\approx400-\frac{\sqrt3\cdot(1/58)}{95}\cdot95.6987\cdot150\\&\approx395.49\ \mathrm V\end{aligned}`,
    r`\begin{aligned}U_C&\approx400-\frac{\sqrt3\cdot(1/58)}{95}\cdot229.9803\cdot55\\&\approx396.02\ \mathrm V\end{aligned}`,
    r`A_{\rm new}=95\cdot(1+30/100)`,
    r`A_{\rm new}=95\cdot1.30=123.5\ \mathrm{mm^2}`,
    null,
    r`\Delta P_{\rm new}\approx\frac{3\cdot(1/58)}{123.5}\cdot6189755.32`,
    r`\Delta P_{\rm new}\approx2592.39\ \mathrm W`,
    r`k=\frac{\Delta P_{\rm old}-\Delta P_{\rm new}}{\Delta P_{\rm old}}\cdot100`,
    r`k\approx\frac{3370.10-2592.39}{3370.10}\cdot100`,
    r`k\approx23.08\%`,
    r`\frac{\Delta P_{\rm new}}{\Delta P_{\rm old}}=\frac{95}{123.5}=\frac1{1.30}`,
    r`\frac1{1.30}\cdot100\approx76.92\%`,
    r`100\%-76.92\%=23.08\%`
  ];
  const ringRef={
    components:book+'6 · נוסחאות כלליות, עמודת הזרמים',
    power:book+'6 · נוסחאות כלליות, עמודת ההספקים',
    line:book+'20 · סעיף 7, הזרם בקו תלת־מופעי',
    lengths:book+'8 · רשת עם שני מקורות מתח, אותו חומר וחתך אחיד',
    check:book+'8 · זרמים ברשת, מאזן בין ההזנות לצרכנים',
    percent:book+'9 · סעיף 2.2, הגדרת אחוז הפסדי ההספק',
    area:book+'9 · סעיף 2.2, שטח חתך אחיד, תלת־מופעי לפי זרמי קטעים',
    heat:book+'9 · הפסדי הספק של קו, תלת־פאזית, זרמי קטעים, עמודת ההפסד בוואט',
    drop:book+'7 · מפל מתח בוולטים, תלת־פאזית, זרמי קטעים'
  };
  // Each card is keyed by the bank expression. A repeated printed formula
  // keeps its general explanation, while substitutions use the relevant path.
  function explainRing(indices,source,...parts) {
    add(indices.map(i=>[3,grid[i]]),card(source,parts.join('')));
  }
  const ringPolar=step('מה נותנת כל צורת כתיבה?',
    'מצד אחד רואים את הגודל ואת הזווית. מצד שני מופיעים הרכיב הפעיל על הציר הממשי והרכיב התגובתי על הציר המדומה. זווית הייחוס היא זווית מתח המופע.',grid[0]);
  const lag=step('איזה סימן בוחרים?',
    'באיור 3 כתוב ליד כל עומס שהוא השראתי. הזרם מפגר אחרי המתח ולכן בוחרים במינוס לפני הזווית וגם לפני הרכיב המדומה. בנוסחאון הסימון הוא j ובמחשבון הוא i.',grid[1],grid[2]);
  const acos=step('מדוע מקלידים קוסינוס הפוך?',
    'מקדם ההספק הנתון הוא קוסינוס הזווית. מפעילים את הפונקציה ההפוכה במצב מעלות כדי לקבל את הזווית החיובית. את סימן הזרם קובעים בנפרד לפי סוג העומס.',grid[3]);
  explainRing([0,1,2],ringRef.components,ringPolar,lag);
  explainRing([3],ringRef.components+' · הגדרת מקדם הספק',ringPolar,acos);
  const lineRule=step('באיזה מתח משתמשים?',
    'הנתונים הם הספקים תלת־מופעיים כוללים. מציבים מתח שלוב של 400 וולט. הסימון max בנוסחאון מתייחס לנקודת העומס המרבי. כאן משתמשים בקשר באותה נקודת עבודה של כל צרכן.',grid[4]);
  explainRing([4],ringRef.line,lineRule,
    step('איזה שבר מתאים?',
      'כשנתון הספק פעיל בוואט נעזרים במקדם ההספק שבמכנה. כשידוע ההספק המדומה בוולט־אמפר משתמשים ישירות בשבר הימני. אם נתון הספק תגובתי יש למצוא קודם את גודל ההספק המדומה בעזרת עמ׳ 6.'));
  explainRing([5,6],ringRef.line+' · צרכן A',lineRule,
    step('מציבים את ההספק הפעיל',
      'באיור נתונים 60 קילוואט ומקדם הספק 0.84. ממירים לוואט בכפל באלף. מקלידים את השורש, המתח ומקדם ההספק כמכפלה אחת בסוגריים במכנה.',grid[5],grid[6]));
  explainRing([10,11],ringRef.line+' · צרכן B',lineRule,
    step('הגודל כבר ידוע בוולט־אמפר',
      'ממירים 80 קילו־וולט־אמפר ל־80,000 וולט־אמפר. מחלקים בשורש שלוש כפול 400. מקדם ההספק של B יידרש כדי למצוא את הזווית.',grid[10],grid[11]));
  for(const [node,v,a,z,w] of [['A',6,7,8,9],['B',11,12,13,14],['C',19,16,20,21]]){
    const source=ringRef.components+' · צרכן '+node;
    explainRing([a],source,acos,step('קוראים את הנתון בצומת '+node,
      'לוקחים את המקדם הרשום ליד החץ של הצרכן, לוחצים על קוסינוס הפוך ומציבים את המקדם בתוך הסוגריים.',grid[a]));
    explainRing([z,w],source+' · גודל הזרם לפי עמ׳ 20',lineRule,ringPolar,
      step('מצרפים את הזווית לגודל',
        'בוחרים את הזווית השלילית כי הצרכן השראתי. מחברים בין הגודל לזווית בסימן ∠. אין זו פעולת כפל.',grid[v],grid[a],grid[z]),lag,
      step('ממירים לכתיבה מלבנית',
        'מכפילים את גודל הזרם בקוסינוס לקבלת החלק הממשי ובסינוס לקבלת גודל החלק המדומה. במחשבון אפשר לבחור ישירות בהמרה לצורה מלבנית.',grid[w]));
  }
  const sRule=step('בוחרים שבר לפי ההספק הנתון',
    'כשיודעים את P משתמשים בקוסינוס. כשנתון Q משתמשים בסינוס. המנה בכל אחד מהשברים היא גודל ההספק המדומה. סימן הזווית מתאר כאן את ההספק המרוכב.',grid[15]);
  explainRing([15],ringRef.power,sRule,
    step('איך מבחינים בין הזוויות?',
      'בהספק של עומס השראתי הזווית חיובית, ובזרם המפגר אחרי המתח היא שלילית. כשמחשבים את גודל זרם הקו בעמ׳ 20 מציבים רק את גודל ההספק המדומה.'));
  const sC=step('מה עושים עם 50 קילו־ואר בנקודה C?',
    'ממירים ל־50,000 ואר ומחלקים בסינוס הזווית. האות S עם אינדקס הצרכן מסמנת כאן את גודל ההספק המדומה בוולט־אמפר. הסינוס קטן מאחד, ולכן המנה גדולה מ־50,000.',grid[16],grid[17]);
  explainRing([17],ringRef.power+' · צרכן C',sRule,sC);
  explainRing([18,19],ringRef.line+' · ההספק המדומה לפי עמ׳ 6',sRule,sC,lineRule,
    step('מציבים במונה של השבר הימני',
      'קודם מחלקים את ההספק התגובתי בסינוס, ואז מחלקים את התוצאה בשורש שלוש כפול המתח. כך שומרים על הדיוק גם בלי להעתיק תוצאה מעוגלת.',grid[18],grid[19]));

  const sameO=step('מהם שני המקורות בשרטוט העזר?',
    'פותחים בדמיון את הטבעת בנקודה O. בשני הקצוות זהו אותו מקור בדיוק. לכן הפרש מתחי המקורות אפס, ואין זרם משלים ביניהם.',grid[22]);
  const wireRule=step('מדוע מותר להציב אורכים?',
    'כל הקטעים מאותו חומר ובאותו חתך. לכן העכבה למטר זהה והיחס בין עכבות שווה ליחס בין אורכים. משתמשים ישירות בשורת האורכים בנוסחאון.',grid[23]);
  explainRing([22],ringRef.lengths,sameO,
    step('איפה נמצא העומס של 46 קו״א?',
      'העומס מסתעף ישירות מן המקור. הזרם אליו אינו עובר בקטעי הטבעת. הוא גם אינו הזרם המשלים שמופיע בסוף הנוסחה.'));
  const opposite=step('למה המרחק הנגדי במונה?',
    'ככל שהדרך מימין ארוכה יותר ביחס לכל הקו, חלק גדול יותר מהזרם יגיע משמאל. בדוגמה של A דרך ימין היא 115 מטר ודרך שמאל 150 מטר. לכן החלק משמאל הוא 115 חלקי 265 והחלק מימין 150 חלקי 265. כל זה מתייחס לתרומה של הצרכן A לבדו.'+ring);
  explainRing([23,24,25,26,27],ringRef.lengths,wireRule,sameO,opposite,
    step('איפה מתחילים לספור?',
      'במכנה סופרים את ארבעת הקטעים. לכל איבר במונה מתחילים בצרכן של אותו איבר ומתקדמים עד O שמימין.',grid[24],grid[25],grid[26],grid[27]));
  const split=step('מכניסים את שלושת זרמי הצרכנים',
    'מכפילים כל זרם מרוכב במרחקו מהקצה הימני, כולל החלק המדומה. מקפידים שהחלוקה באורך הכולל תחול על כל הסכום. היחידה מטר מצטמצמת ונשארים אמפרים.',grid[28],grid[29]);
  explainRing([28,29],ringRef.lengths,wireRule,sameO,opposite,split);
  explainRing([30,31],ringRef.lengths+' · המרה בין הצגות לפי עמ׳ 6',wireRule,sameO,split,ringPolar,
    step('קוראים את הזרם בקטע OA',
      'תחילה רואים את החלק הממשי ואת החלק המדומה. המרה לתצוגה קוטבית במצב מעלות תיתן את הגודל ואת הזווית. אלו שתי הצגות של אותו זרם.',grid[30],grid[31]));
  for(const [node,base,last,explanation,operation] of [
    ['A',32,36,'מהמקור מגיע זרם אחד אל A. חלקו נלקח על ידי הצרכן המקומי, והשאר ממשיך לכיוון B.','מחסרים את זרם הצרכן מכל אגף. בחיסור החלקים המדומים יש מינוס לפני מספר שלילי.'],
    ['B',37,41,'מגדירים את כיוון הזרם החסר מ־C אל B. סכום שני הזרמים המגיעים ל־B שווה לזרם של הצרכן בצומת הזה.','מחסרים משני האגפים את התרומה מכיוון A. הסימן החיובי של החלק הממשי בתוצאה מאשר את כיוון ההספק הפעיל.'],
    ['C',42,45,'הזרם מ־O אל C מספק את הצרכן C וגם את מה שממשיך אל B. שני הזרמים יוצאים מהצומת.','מחברים רכיבים ממשיים בנפרד ומדומים בנפרד. שני החלקים המדומים שליליים, ולכן גם הסכום שלהם שלילי.']
  ]){
    const source='חוק הזרמים של קירכהוף · איור 3, צומת '+node+' · '+ringRef.components;
    const law=step('מי נכנס לצומת ומי יוצא?',explanation,grid[base]);
    const apply=step('מאזנים את הזרמים המרוכבים',operation,...grid.slice(base+1,last-1));
    explainRing(Array.from({length:last-base-1},(_,i)=>base+i),source,law,apply);
    explainRing([last-1,last],source,law,apply,ringPolar,
      step('מוצאים גודל וזווית אחרי החיבור או החיסור',
        'ממירים את התוצאה המלבנית במחשבון לצורה קוטבית. להפסדי החום נשתמש בגודל הזרם ולמפל המתח ברכיב הפעיל שלו.',grid[last-1],grid[last]));
  }
  explainRing([46,47,48],ringRef.check,
    step('מה חייב להשתוות?',
      'שני קצות הטבעת מספקים יחד את הצרכנים שבתוכה. מקור אחד מצויר כאן כשני קצוות. הזרם לצרכן המקומי בנקודת המקור אינו עובר בטבעת.',grid[46]),
    step('איך מבצעים בדיקה מספרית?',
      'מחברים במרוכבים את שני הזרמים היוצאים לקטעי הטבעת. בנפרד מחברים את שלושת זרמי הצרכנים. החלקים הממשיים בשני הסכומים שווים, וכך גם המדומים.',grid[47],grid[48]));
  const getP=step('מבודדים את ההספק הפעיל',
    'לוקחים את הגדלים בשורת ההספקים. כופלים את שני האגפים בקוסינוס הזווית, כך שהקוסינוס במכנה מצטמצם ונשאר P. כאן S מסמן את הגודל בלבד.',grid[51]);
  explainRing([50],'איור 3 · ההספק הפעיל הנתון ב־A',
    step('איזו אות מופיעה ליד הצרכן?', 'ליד A מופיעה האות P עם הספק בקילוואט. לכן אפשר לרשום אותו ישירות.',grid[50]),
    step('מדוע לא לכפול שוב במקדם ההספק?', 'מקדם ההספק משמש להמרה מהספק מדומה לפעיל. ל־A כבר נתון ההספק הפעיל עצמו.'));
  explainRing([51,52],ringRef.power,sRule,getP,
    step('מציבים עבור הצרכן B','80 קילו־וולט־אמפר כפול מקדם ההספק 0.78 נותנים הספק פעיל בקילוואט.',grid[52]));
  explainRing([53,54],ringRef.power,sRule,getP,
    step('האם אפשר להיעזר בטנגנס עבור C?',
      'מוצאים את גודל ההספק המדומה בחלוקה בסינוס ואז מכפילים בקוסינוס. מאחר שטנגנס הוא סינוס חלקי קוסינוס, חלוקה בטנגנס מבצעת את אותן פעולות.',grid[53],grid[54]));
  const sumP=step('איזה הספק מסכמים?',
    'בסיס האחוז שנבחר הוא ההספק הפעיל של A, B ו־C. מוסיפים שלושה הספקים באותה יחידה ומכפילים את הסכום המלא באלף כדי להציב בוואט.',grid[55],grid[56]);
  explainRing([55,56],ringRef.power+' · בסיס החישוב בסעיף ב׳',sRule,getP,
    step('כל צרכן לפי הנתון שלו','ל־A הספק פעיל נתון. ב־B ממירים מהספק מדומה וב־C מנצלים את ההספק התגובתי ואת הזווית.',grid[50],grid[52],grid[54]),sumP);
  const lossPercent=step('מה מציבים במכנה?',
    'יחס ההספק שאבד להספק הפעיל של העומסים מבטא את החלק שאבד. כופלים במאה כדי לעבור לאחוזים. שני ההספקים צריכים להיות באותן יחידות.',grid[57]);
  explainRing([57,58],ringRef.percent,lossPercent,sumP,
    step('מוצאים את ההפסד המרבי בוואט',
      'מציבים את הערך המרבי של 1.5 בשדה האחוזים. כופלים את שני האגפים בהספק הפעיל ומחלקים במאה.',grid[58]));
  const heatRule=step('מה גורם להפסד בקטע יחיד?',
    'ההתנגדות היא ההתנגדות הסגולית כפול האורך חלקי החתך. בכל מופע ההפסד הוא ההתנגדות כפול ריבוע גודל הזרם. בשלושת המופעים המאוזנים מתקבל גורם שלוש.',grid[59]);
  const totalHeat=step('איך עוברים לארבעה קטעים?',
    'בטבלה יש שורה ישירה לחתך אחיד ולזרמי קטעים. המקדם שלוש, ההתנגדות הסגולית והחתך משותפים לכל הקטעים. בחיבור נשארת לכל קטע המכפלה של ריבוע הזרם שלו באורך שלו.',grid[66]);
  explainRing([59,66],ringRef.heat,heatRule,totalHeat);
  const areaRule=step('איזו שורת חתך מתאימה?',
    'החתך אחיד והרשת תלת־מופעית. נתונים אחוז הפסד מרבי והספק פעיל בוואט, וכבר חישבנו זרמים בכל קטע. קוראים את הנוסחה לפי זרמי הקטעים.',grid[60]);
  const squares=step('מדוע מעלים את הגודל בריבוע?',
    'גם החלק הפעיל וגם החלק התגובתי תורמים לחימום. לוקחים את גודל הזרם בכל קטע, מעלים אותו בריבוע ומכפילים באורך של אותו קטע. סדר האיברים כאן הוא OA, AB, OC, CB.',grid[61],grid[62]);
  explainRing([60,61,62],ringRef.area,heatRule,areaRule,squares);
  const areaEval=step('מדוע מופיעים פעם 300 ופעם 3?',
    'בשורה הראשונה מציבים ישירות אחוזים. בשנייה מחלקים את המונה ואת המכנה במאה. כך הגורם 300 הופך ל־3, והמכנה הוא ההפסד המותר בוואט. בשתיהן ערך ההתנגדות הסגולית הוא הנתון בשאלה.',grid[57],grid[58],grid[63],grid[64]);
  explainRing([63,64],ringRef.area,areaRule,squares,areaEval);
  explainRing([65],ringRef.area+' · דוגמה למידות בחתך מסחרי בטבלה 90.6 בעמ׳ 394 בתקנות העמסה והגנה',areaRule,areaEval,
    step('מדוע עולים דווקא ל־95?',
      'בעמודת שטח החתך S אחרי 70 ממ״ר מופיע 95 ממ״ר. זו המידה הראשונה מבין השתיים שאינה קטנה מן השטח המזערי. משווים רק מידות. ערכי הזרם באותה טבלה אינם נתונים לרשת העילית שבשאלה.',grid[65]));
  const heat95=step('מהו ההפסד בפועל בחתך הנבחר?',
    'משתמשים שוב בסכום ששמרנו. מחלקים את שלוש ב־58 בגלל ההתנגדות הסגולית הנתונה, ומחלקים גם בשטח של 95 ממ״ר.',grid[67],grid[68]);
  explainRing([67,68],ringRef.heat,totalHeat,squares,heat95);
  explainRing([69],ringRef.percent,lossPercent,heat95,
    step('איך בודקים את המגבלה?',
      'כופלים את יחס ההפסד להספק הפעיל במאה ומשווים את התוצאה ל־1.5. משאירים מספיק ספרות כי ההפרש קטן.',grid[69]));
  explainRing([70],ringRef.heat,totalHeat,squares,
    step('מדוע אי אפשר לבחור 70 ממ״ר?',
      'הקטנת המכנה מגדילה את ההתנגדות ואת ההפסד. ההפסד שחישבנו חורג מהגבול של 3,384.56 ואט.',grid[70]));
  explainRing([71,72],ringRef.power+' · חלופה לחישוב בסיס האחוזים',sRule,getP,
    step('מתי כוללים את העומס בנקודת המקור?',
      'אם מייחסים את האחוז לכלל ההספק הפעיל של הצרכנים, מצרפים גם 46 קו״א כפול 0.95. תוספת זו משנה רק את בסיס ההשוואה. זרמי הטבעת עצמם לא משתנים.',grid[71],grid[72]));
  explainRing([73],ringRef.area+' · חלופה לחישוב בסיס האחוזים',areaRule,
    step('כיצד יתר הצרכנים משפיעים על התוצאה?',
      'מציבים במכנה את הסכום המעודכן בוואט. מכיוון שבסיס האחוזים גדל, ההפסד המותר בוואט גדל והחתך המזערי קטן. הוא עדיין גדול מ־70 ממ״ר.',grid[71],grid[72],grid[73]));

  const totalDrop=step('מה מחברים בראש טבלת מפל המתח?',
    'המפל האורכי בוולטים מורכב מתרומת ההתנגדות ותרומת ההיגב. כל חישוב מתבצע במסלול אחד מתחילתו ועד נקודת הבדיקה.',grid[74]);
  const negligible=step('איזה נתון מאפס את התרומה הריאקטיבית?',
    'החלוקה באלף מתאימה את האורך להיגב הנקוב לקילומטר. לפי ההערה בתחתית עמ׳ 7 כופלים את הרכיב המדומה במינוס אחת. כאן היגב הקו זניח ולכן הגורם שלפני הסכום מתאפס בקירוב גם אם הזרמים התגובתיים עצמם גדולים.',grid[75],grid[76]);
  const activeDrop=step('למה לוקחים את הרכיב הממשי?',
    'בטבלה שבעמ׳ 7 העמודה האקטיבית מפנה לזרם הפעיל שהוגדר בעמ׳ 6. כאשר הזרם נתון בכתיבה מלבנית קוראים את המספר שלפני האיבר עם j. את הרכיב הזה מכפילים באורך הקטע במטרים.',grid[1],grid[77]);
  explainRing([74,75,76,77],ringRef.drop,totalDrop,negligible,activeDrop);
  const ringFactor=step('במה כופלים ובמה מחלקים?',
    'כופלים בשורש שלוש ובהתנגדות הסגולית. לפי נתוני השאלה, כפל באחד חלקי 58 שקול לחלוקה ב־58. המכנה בנוסחאון הוא שטח החתך, ולכן יש גם חלוקה ב־95.',r`\frac{\sqrt3\cdot(1/58)}{95}=\frac{\sqrt3}{58\cdot95}`);
  const left=step('מ־O אל B דרך A',
    'מכפילים את הרכיב הממשי בקטע OA באורך 150 מטר. מוסיפים את מכפלת הרכיב הממשי בקטע AB באורך 35 מטר. מקפידים על סוגריים סביב שתי המכפלות יחד.',grid[78],grid[79]);
  const right=step('מ־O אל B דרך C',
    'הקטע OC באורך 55 מטר ואחריו CB באורך 25 מטר. השוויון עם המסלול שעובר דרך A הוא בדיקה של אותו הפרש מתחים בין שתי נקודות.',grid[82],grid[83]);
  explainRing([78,79],ringRef.drop,totalDrop,negligible,activeDrop,ringFactor,left);
  explainRing([80,81],ringRef.drop+' · הגדרת הפרש מתח',totalDrop,activeDrop,ringFactor,left,
    step('מדוע מחסרים פעם אחת?',
      'מפל המתח בדרך ל־B הוא מתח המקור פחות המתח ב־B. אחרי שמעבירים אגפים נשאר מתח המקור פחות המפל של מסלול אחד.',grid[80],grid[81]));
  explainRing([82,83],ringRef.drop,totalDrop,negligible,activeDrop,ringFactor,right);
  explainRing([84,85],ringRef.drop+' · השוואת המתחים בצומתי הביניים',activeDrop,ringFactor,
    step('איפה עוצרים את הסכום?',
      'בדרך אל A יש קטע אחד בלבד, ובדרך אל C יש קטע אחד אחר. לכן בכל בדיקה נשארת מכפלה אחת. שתי תוצאות המתח גבוהות מהמתח ב־B.',grid[84],grid[85]));
  const enlarge=step('מה גדל ב־30 אחוז?',
    'שטח החתך המסחרי של כל קטע גדל בשלוש עשיריות מהערך המקורי שלו. משאירים את 95 הממ״ר ומוסיפים שלושים אחוזים מהם.',grid[86],grid[87]);
  explainRing([86,87],'שאלה 3, סעיף ד׳ · הגדרת גידול באחוזים על בסיס החתך שנבחר בסעיף ב׳',enlarge,
    step('מדוע לא לבחור חתך מסחרי חדש?',
      'ההשוואה היא לתוספת מדויקת של 30 אחוז בכל קטע. בחירת מידה אחרת הייתה משנה את השיעור הנתון בשאלה.'));
  const newHeat=step('מה נשאר קבוע?',
    'כל החתכים גדלו באותו יחס, והעומסים נשמרים במודל החישוב. חלוקת הזרמים לפי אורכים בעמ׳ 8 אינה משתנה. כל השינוי מתרכז במכנה של שורת ההפסדים.',grid[89],grid[90]);
  explainRing([89,90],ringRef.heat,totalHeat,enlarge,newHeat);
  const savings=step('איזה אחוז מחשבים כאן?',
    'בשונה ממגבלת ההפסד ביחס להספק הצרכנים בסעיף ב׳, כאן משווים את החיסכון להפסד המקורי. מחסרים חדש מישן ומחלקים בישן. את המנה הופכים לאחוזים בכפל במאה.',grid[91],grid[92],grid[93]);
  explainRing([91,92,93],ringRef.heat+' · הגדרת אחוז ירידה',totalHeat,heat95,newHeat,savings);
  const ratio=step('למה יחס החתכים מתהפך?',
    'מכניסים למונה את ההפסד החדש ולמכנה את ההפסד הישן. שלוש, ההתנגדות הסגולית וסכום המכפלות מצטמצמים. כשמחלקים בשבר כופלים בהופכי שלו, ולכן במונה נותר השטח הישן.',
    r`\frac{\Delta P_{\rm new}}{\Delta P_{\rm old}}=\frac{(3\rho/123.5)\sum_{1}^{n}I_i^2\cdot l_i}{(3\rho/95)\sum_{1}^{n}I_i^2\cdot l_i}`,grid[94]);
  explainRing([94,95,96],ringRef.heat+' · בדיקה ביחס החתכים',totalHeat,enlarge,ratio,
    step('מה נשאר ומה נחסך?',
      'כפל היחס במאה נותן את אחוז ההפסד שנותר. כדי לחשב כמה מההפסד נחסך משלימים למאה אחוז.',grid[95],grid[96]));

  // Question 4. Identical source equations recur in both interpretations of
  // the motor rating, and share one proof per equation in the question map.
  const genset=[
    r`\eta=\frac{P_{\rm shaft}}{P_{\rm in}}`,
    r`P_{\rm shaft}=\eta P_{\rm in}=0.90\cdot15=13.5\,\mathrm{kW}`,
    r`P_D=(50\cdot8+50\cdot9)\cdot0.5=425\,\mathrm{kW}`,
    r`P_F=25\cdot2\cdot0.7=35\,\mathrm{kW}`,
    r`P_M=7\cdot15\cdot1=105\,\mathrm{kW}`,
    r`P_\Sigma=425+35+105=565\,\mathrm{kW}`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`\frac{P}{\cos\varphi}=\frac{Q}{\sin\varphi}`,
    r`Q=P\cdot\frac{\sin\varphi}{\cos\varphi}=P\cdot\tan\varphi`,
    r`\varphi=\cos^{-1}(\mathrm{PF})`,
    r`Q=P\cdot\tan(\cos^{-1}(\mathrm{PF}))`,
    r`\varphi_D=\cos^{-1}(0.95)\approx18.19^\circ`,
    r`Q_D=425\cdot\tan(\cos^{-1}(0.95))\approx139.691\,\mathrm{kvar}`,
    r`Q_F=35\cdot\tan(\cos^{-1}(0.94))\approx12.703\,\mathrm{kvar}`,
    r`Q_M=105\cdot\tan(\cos^{-1}(0.84))\approx67.823\,\mathrm{kvar}`,
    r`Q_\Sigma=Q_D+Q_F+Q_M\approx220.217348\,\mathrm{kvar}`,
    r`\underline S_\Sigma=P_\Sigma+jQ_\Sigma`,
    r`\underline S_\Sigma\approx(565+j220.217348)\,\mathrm{kVA}`,
    r`|S_\Sigma|=\sqrt{P_\Sigma^2+Q_\Sigma^2}`,
    r`|S_\Sigma|=\sqrt{565^2+(220.217348\ldots)^2}`,
    r`|S_\Sigma|\approx606.40\,\mathrm{kVA}`,
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`S_{\max}=606.399769\ldots\cdot1000\,\mathrm{VA}`,
    r`I_b=\frac{606.399769\ldots\cdot1000}{\sqrt3\cdot400}`,
    r`I_b\approx875.26\,\mathrm{A}`,
    r`800\,\mathrm{A}\lt I_b\lt1000\,\mathrm{A}`,
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`I_n=\frac{15000}{\sqrt3\cdot400\cdot0.84}`,
    r`I_n\approx25.77457\,\mathrm{A}`,
    r`I_{\rm start}=7\cdot I_n`,
    r`I_{\rm start}\approx180.42\,\mathrm{A}`,
    r`P=\sqrt3\cdot U\cdot I\cdot\cos\varphi`,
    r`\frac{P_{\rm start}}{P_n}=\frac{U_{\rm start}}{U_n}\cdot\frac{I_{\rm start}}{I_n}\cdot\frac{\cos\varphi_{\rm start}}{\cos\varphi_n}`,
    r`\frac{P_{\rm start}}{P_n}\approx1\cdot7\cdot1=7`,
    r`P_{\rm start}\approx7\cdot15=105\,\mathrm{kW}`,
    r`P_{\rm first}\approx35+7\cdot15=140\,\mathrm{kW}`,
    r`P_4\approx35+(3+7)\cdot15=185\,\mathrm{kW}`,
    r`P_{\rm peak}\approx P_F+6P_{\rm in}+7P_{\rm in}`,
    r`P_{\rm peak}\approx35+6\cdot15+7\cdot15`,
    r`P_{\rm peak}\approx35+90+105=230\,\mathrm{kW}`,
    r`P_{\rm run}=35+7\cdot15=140\,\mathrm{kW}`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`|S|=\frac{P}{\cos\varphi}`,
    r`S_{G,\rm req}=\frac{P_{\rm peak}}{\mathrm{PF}_G}`,
    r`S_{G,\rm req}\approx\frac{230}{0.8}`,
    r`S_{G,\rm req}\approx287.5\,\mathrm{kVA}`,
    r`287.5\cdot0.8=230\,\mathrm{kW}`,
    r`Q_{\rm peak}\approx Q_F+(6+7)\cdot15\cdot\tan(\cos^{-1}(0.84))`,
    r`Q_{\rm peak}\approx138.661\,\mathrm{kvar}`,
    r`Q_{\rm run}=Q_F+7\cdot15\cdot\tan(\cos^{-1}(0.84))\approx80.527\,\mathrm{kvar}`,
    r`|S_{\rm peak}|=\sqrt{P_{\rm peak}^2+Q_{\rm peak}^2}`,
    r`|S_{\rm peak}|\approx\sqrt{230^2+(138.66086\ldots)^2}\approx268.56\,\mathrm{kVA}`,
    r`\max(287.5,268.56)=287.5\,\mathrm{kVA}`,
    r`300\cdot0.8=240\,\mathrm{kW}`,
    r`\eta=\frac{P_{\rm shaft}}{P_{\rm in}}`,
    r`P_{\rm in}=\frac{P_{\rm shaft}}{\eta}`,
    r`P_{\rm in}=\frac{15}{0.90}\approx16.667\,\mathrm{kW}`,
    r`P_\Sigma=425+35+7\cdot\frac{15}{0.90}\approx576.667\,\mathrm{kW}`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`Q_\Sigma=Q_D+Q_F+7\cdot\frac{15}{0.90}\cdot\tan(\cos^{-1}(0.84))`,
    r`Q_\Sigma\approx227.753\,\mathrm{kvar}`,
    r`|S_\Sigma|\approx\sqrt{(576.666\ldots)^2+(227.753\ldots)^2}\approx620.013\,\mathrm{kVA}`,
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`I_b=\frac{620.012900\ldots\cdot1000}{\sqrt3\cdot400}\approx894.91\,\mathrm A`,
    r`I_n=\frac{15000/0.90}{\sqrt3\cdot400\cdot0.84}\approx28.64\,\mathrm A`,
    r`I_{\rm start}=7\cdot I_n\approx200.47\,\mathrm A`,
    r`P_{\rm start}\approx7\cdot\frac{15}{0.90}\approx116.67\,\mathrm{kW}`,
    r`P_{\rm first}\approx35+7\cdot\frac{15}{0.90}\approx151.67\,\mathrm{kW}`,
    r`P_{\rm peak}\approx35+(6+7)\cdot\frac{15}{0.90}\approx251.667\,\mathrm{kW}`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`S_{G,\rm req}\approx\frac{251.666\ldots}{0.80}\approx314.58\,\mathrm{kVA}`,
    r`Q_{\rm peak}\approx Q_F+13\cdot\frac{15}{0.90}\cdot\tan(\cos^{-1}(0.84))`,
    r`Q_{\rm peak}\approx152.656\,\mathrm{kvar}`,
    r`|S_{\rm peak}|\approx\sqrt{(251.666\ldots)^2+(152.656\ldots)^2}\approx294.35\,\mathrm{kVA}`,
    r`6+7=13`,
    r`7\cdot7=49`
  ];
  function explainGenerator(rows,source,...parts) {
    add(rows.map(i=>[4,genset[i]]),card(source,parts.join('')));
  }
  const source4='שאלה 4, סעיף א׳ · ';
  const power4=book+'6 · נוסחאות כלליות, הספקים';
  const amps4=book+'20 · זרם מרבי במערכת תלת־מופעית';
  const motor4=step('באיזה צד של המנוע מופיע הנתון?',
    'הכניסה היא ההספק החשמלי הנצרך. רק חלק ממנו מגיע לציר. מחלקים את ההספק השימושי בכניסה כדי לקבל את הנצילות. בפתרון אורט, עמ׳ 8, החישוב לשבעה מנועים מבוסס על כניסה של 15 קילוואט למנוע.',genset[0]);
  const mechanical4=step('איך משנים את הנעלם?',
    'כופלים בכניסה ומקבלים את ההספק בציר. רק אם ידוע ההספק בציר מחלקים בנצילות כדי לשחזר את הכניסה. בשתי הקריאות הכניסה גדולה מהיציאה.',genset[1],genset[55],genset[56]);
  explainGenerator([0,1,55,56],source4+'הגדרת נצילות מנוע',motor4,mechanical4);

  const groups4=step('מה מחשבים לפני החיבור?',
    'מכפילים כמות בהספק ליחידה, ואז במקדם ההתלכדות של הקבוצה. מקדם משותף לשתי שורות הדירות מאפשר לחבר בתוך הסוגריים. גם הלוחות נכללים בביקוש המשותף.',genset[2],genset[3]);
  explainGenerator([2,3,4,5],source4+'טבלת הצרכנים לבניין אחד',groups4,
    step('מדוע מופיע כאן המספר שבע?',
      'זו כמות המנועים בשורת הטבלה. מקדם ההתלכדות הוא אחת. מחברים את שלוש הקבוצות אחרי ההתלכדות, בלי להכפיל במספר הבניינים.',genset[4],genset[5]));
  explainGenerator([57],source4+'הספק ציר כנתון חלופי',motor4,mechanical4,groups4,
    step('מה מתעדכן בטבלה?','מחליפים רק את הספק הכניסה למנוע. הדירות והלוחות אינם מושפעים מהפירוש של נתון המנוע.',genset[57]));

  const fullPower4=step('מה מייצגים שני השברים?',
    'לשני הביטויים אותה זווית. הראשון מתקבל מחלוקת הניצב הפעיל בקוסינוס והשני מחלוקת הניצב התגובתי בסינוס. שניהם נותנים את אורך היתר.',genset[6]);
  const reactive4=step('מדוע מתקבל טנגנס?',
    'משווים גדלים. מכפילים את שני האגפים בסינוס כדי לבודד את הרכיב התגובתי. סינוס חלקי קוסינוס הוא טנגנס.',genset[7],genset[8]);
  const angle4=step('היכן מציבים את מקדם ההספק?',
    'קוסינוס הפוך מחזיר את הזווית במצב מעלות. מפעילים טנגנס על הזווית המלאה ומכפילים בהספק הפעיל אחרי התלכדות. בעומס מפגר הרכיב התגובתי חיובי.',genset[9],genset[10],genset[11]);
  explainGenerator([6,7,8,9,10,11],power4,fullPower4,reactive4,angle4);
  explainGenerator([12,13,14,15],power4,fullPower4,reactive4,angle4,
    step('איזו שורה שייכת לכל קבוצה?',
      'מציבים עבור כל קבוצה את מקדם ההספק שלה. את שלושת הערכים התגובתיים מחברים לפני עיגול.',genset[12],genset[13],genset[14],genset[15]));
  const norm4=step('איך מקבלים גודל ממספר מרוכב?',
    'ההספק הפעיל מונח על הציר הממשי והתגובתי על הציר המדומה. הצירים מאונכים זה לזה. אורך החץ המרוכב מתקבל ממשפט פיתגורס.',genset[16],genset[18]);
  explainGenerator([16,17,18,19,20],book+'3–4, 6 · הצגה מרוכבת ומשולש ההספקים',fullPower4,norm4,
    step('למה מחברים רכיבים בנפרד?',
      'לקבוצות זוויות שונות. מחברים תחילה את הרכיבים בכל ציר, ורק אז מוצאים את גודל הסכום. הגודל צריך להיות גדול מההספק הפעיל.',genset[17],genset[19],genset[20]));
  explainGenerator([59,60,61],power4+' · חלופת הספק הציר',fullPower4,reactive4,angle4,norm4,
    step('מה השתנה בחלופה?',
      'מחליפים את ההספק החשמלי של שבעת המנועים, אך משאירים את מקדם ההספק שלהם ואת יתר הצרכנים ללא שינוי.',genset[59],genset[60],genset[61]));

  const fullAmps4=step('באיזה שבר נשתמש?',
    'כאשר ידועים הספק פעיל ומקדם הספק משתמשים בשבר הראשון. אם כבר ידוע גודל ההספק המדומה משתמשים בשבר הימני. המתח בשניהם הוא המתח השלוב.',genset[21]);
  const line4=step('מה ממירים לפני החלוקה?',
    'המתח בוולט, לכן מציבים וולט־אמפר. ממירים מקילו־וולט־אמפר על ידי כפל באלף. הזרם שמתקבל הוא הזרם בכל מוליך מופע בעומס מאוזן.',genset[22],genset[23],genset[24]);
  const single4=step('מה מציבים למנוע יחיד?',
    'הספק הכניסה הוא בוואט. מחלקים בשורש שלוש, במתח השלוב ובמקדם ההספק של המנוע. הזרם הנקוב מתייחס למנוע בעבודה רגילה.',genset[27],genset[28]);
  const start4=step('מה מקור מכפיל ההתנעה?',
    'בפתיח נתון יחס בין הזרם בהתנעה לזרם הנקוב של אותו מנוע. מכפילים בשבע את הערך המלא ששמור במחשבון.',genset[29],genset[30]);
  explainGenerator([21],amps4,fullAmps4,line4,single4);
  explainGenerator([22,23,24,25],amps4+' · השוואה לפתרון אורט, עמ׳ 9',fullAmps4,line4,
    step('מדוע בוחרים אלף אמפר למופע?',
      'הזרם המחושב עולה על 800 אמפר. מבין שני הגדלים שמשווים בתרגיל, חיבור של אלף אמפר בכל מופע מכסה אותו.',genset[25]));
  explainGenerator([27,28,29,30],amps4+' · יחס הזרמים בפתיח',fullAmps4,single4,start4);
  explainGenerator([63,64,65],amps4+' · חלופת הספק הציר',fullAmps4,mechanical4,
    step('איך השתנו זרמי הבניין והמנוע?',
      'מציבים בשבר הימני את ההספק המדומה המעודכן לבניין. בשבר הראשון מציבים את הכניסה המעודכנת למנוע יחיד. לבסוף מפעילים את מכפיל ההתנעה על זרם המנוע בלבד.',genset[63],genset[64],genset[65]));

  const ratio4=step('האם הספק ההתנעה תמיד גדל כמו הזרם?',
    'מכפילים במכנה של השבר הראשון כדי לבודד הספק פעיל. כותבים את הקשר להתנעה ולעבודה נקובה ומחלקים זה בזה. הגורם שורש שלוש מצטמצם.',genset[31],genset[32]);
  const estimate4=step('אילו יחסים מניחים כשווים לאחת?',
    'רק אם המתח ומקדם ההספק נשארים קבועים, היחס בין ההספקים שווה ליחס הזרמים. מקדם ההספק בהתנעה אינו נתון ולכן התוצאה היא אומדן.',genset[33],genset[34]);
  explainGenerator([31,32,33,34],amps4+' · פיתוח יחס ההספקים',fullAmps4,ratio4,estimate4);
  const sequence4=step('איך סופרים את המנועים בכל רגע?',
    'בהנחה שאין חפיפה, לפני ההתנעה הרביעית עובדים שלושה מנועים, ולפני השביעית עובדים שישה. רק המנוע המתניע מקבל מכפיל שבע. הלוחות מחוברים בכל המצבים.',genset[35],genset[36],genset[37]);
  explainGenerator([35,36,37,38,39,40],amps4+' · סדר ההתנעה בשאלה 4',fullAmps4,ratio4,estimate4,sequence4,
    step('מתי הדרישה יורדת?',
      'בזמן ההתנעה השביעית העומס כולל לוחות, שישה מנועים עובדים ואחד מתניע. לאחר ההאצה כל השבעה בזרם נקוב.',genset[38],genset[39],genset[40]));
  explainGenerator([66,67,68],amps4+' · חלופת הספק הציר',fullAmps4,ratio4,mechanical4,
    step('היכן נכנסת הנצילות?',
      'בהנחת מתח ומקדם הספק קבועים מכפילים בשבע את הכניסה לאחר חישוב הנצילות. מוסיפים את הלוחות ובשיא גם שישה מנועים עובדים.',genset[66],genset[67],genset[68]));
  const rating4=step('למי שייך מקדם ההספק שבמכנה?',
    'לוקחים את הגודל של הביטוי הראשון ומציבים את מקדם הדירוג של הגנרטור. זו דרישת דירוג לפי ההספק הפעיל שעליו לספק.',genset[42],genset[43]);
  explainGenerator([42,43,44,45,46,53],power4+' · מקדם הגנרטור בסעיף א׳',fullPower4,rating4,
    step('איך בודקים את כיוון החילוק?',
      'מחלקים את השיא במקדם הדירוג. בכפל חזרה צריך לקבל את שיא הקילוואט. הדוגמה של 300 קו״א מצריכה בדיקת יצרן להתנעה.',genset[44],genset[45],genset[46],genset[53]));
  const peak4=step('איזה רכיב תגובתי שייך לזמן השיא?',
    'בהנחת זווית קבועה, בשיא יש למנועים שש ועוד שבע יחידות עומס. בעבודה רגילה יש שבע בלבד. בשני המצבים מוסיפים את הלוחות.',genset[47],genset[48],genset[49]);
  explainGenerator([47,48,49],power4+' · שיא מול עבודה רגילה',fullPower4,reactive4,angle4,peak4);
  explainGenerator([50,51,52],power4+' · בדיקת שני תנאי הדירוג',fullPower4,rating4,peak4,
    step('איזו דרישה קובעת?',
      'מחברים בפיתגורס את שני הרכיבים של אותו רגע. משווים את גודל העומס בשיא לדירוג הנגזר מדרישת ההספק הפעיל ובוחרים את הגדול ביניהם.',genset[50],genset[51],genset[52]));
  explainGenerator([70,71,72,73],power4+' · חלופת הספק הציר',fullPower4,rating4,reactive4,
    step('אילו שני ערכים יש להשוות?',
      'משתמשים בכניסה המתוקנת לכל מנוע בשתי הבדיקות. גם הפעם ההספק הפעיל מחייב דירוג גבוה מגודל ההספק המדומה של העומס בשיא.',genset[68],genset[70],genset[71],genset[72],genset[73]));
  explainGenerator([74,75],source4+'מספר המנועים ומכפיל הזרם',
    step('מהי יחידת הספירה?',
      'כל מנוע עובד תורם יחידה אחת של זרם נקוב. ברגע ההתנעה השביעית שישה עובדים ואחד מתניע בזרם של שבע יחידות.',genset[74]),
    step('מה יקרה ללא דירוג ההתנעות?',
      'לו כל שבעת המנועים היו מתניעים יחד, כל אחד היה תורם שבע יחידות זרם. זהו תרחיש השוואה בלבד.',genset[75]));

  // Question 5. Identical lines in parts B and C share the original proof.
  const factory=[
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`|S|=\frac{P}{\cos\varphi}=\frac{Q}{\sin\varphi}`,
    r`P=|S|\cos\varphi,\quad Q=|S|\sin\varphi`,
    r`\varphi=\cos^{-1}(\mathrm{PF})`,
    r`\underline S=|S|\angle\varphi=P+jQ`,
    r`\varphi_1=\cos^{-1}(0.82)\approx34.91521^\circ`,
    r`P_1=400\cdot0.82=328\,\mathrm{kW}`,
    r`Q_1=400\sin(\cos^{-1}(0.82))\approx228.94541\,\mathrm{kvar}`,
    r`\varphi_2=\cos^{-1}(0.90)\approx25.84193^\circ`,
    r`P_2=210\cdot0.90=189\,\mathrm{kW}`,
    r`Q_2=210\sin(\cos^{-1}(0.90))\approx91.53688\,\mathrm{kvar}`,
    r`\varphi_3=\cos^{-1}(0.78)\approx38.73942^\circ`,
    r`P_3=360\cdot0.78=280.8\,\mathrm{kW}`,
    r`Q_3=360\sin(\cos^{-1}(0.78))\approx225.28062\,\mathrm{kvar}`,
    r`P=P_1+P_2+P_3`,
    r`P=328+189+280.8=797.8\,\mathrm{kW}`,
    r`Q=Q_1+Q_2+Q_3`,
    r`Q\approx228.94541+91.53688+225.28062`,
    r`Q\approx545.762911\,\mathrm{kvar}`,
    r`\underline S_\Sigma=P+jQ`,
    r`|S_\Sigma|=\sqrt{P^2+Q^2}`,
    r`|S_\Sigma|=\sqrt{797.8^2+(545.762911\ldots)^2}`,
    r`|S_\Sigma|\approx966.61367\,\mathrm{kVA}`,
    r`\cos\varphi_{\rm old}=\frac{P}{|S_\Sigma|}`,
    r`\cos\varphi_{\rm old}=\frac{797.8}{966.613674\ldots}\approx0.825356`,
    r`S_n=1600\cdot1000=1600000\,\mathrm{VA}`,
    r`Z_{TR}=R_{TR}+jX_{TR}`,
    r`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,
    r`R_{TR}=\frac{12500\cdot400^2}{1600000^2}=0.00078125\,\Omega`,
    r`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,
    r`|Z_{TR}|=\frac{7.8\cdot400^2}{100\cdot1600000}=0.0078\,\Omega`,
    r`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,
    r`X_{TR}=\sqrt{0.0078^2-0.00078125^2}`,
    r`X_{TR}\approx0.0077607763\,\Omega`,
    r`P=797.8\cdot1000=797800\,\mathrm W`,
    r`Q=545.762911\ldots\cdot1000\,\mathrm{var}`,
    r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))\end{gathered}`,
    r`\Delta U_{TR}=\frac{\begin{gathered}797800\cdot0.00078125\\{}+545762.911\ldots\cdot0.007760776\ldots\end{gathered}}{400}`,
    r`\Delta U_{TR}\approx12.147063\,\mathrm V`,
    r`U_{line}=\sqrt3\cdot U_{ph}`,
    r`U_A=\sqrt3\cdot12380\approx21442.789\,\mathrm V`,
    r`K=\frac{U_1}{U_2}`,
    r`K=\frac{22000}{400}=55`,
    r`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`,
    r`K_x=\frac{21442.788997\ldots}{400+12.147062\ldots}\approx52.027033`,
    r`U_{\rm tap}=K_x\cdot U_2`,
    r`U_{\rm tap}=52.027033\ldots\cdot400\approx20810.81\,\mathrm V`,
    r`a\%=\frac{22000-21450}{22000}\cdot100=2.5\%`,
    r`K_5=\frac{22000\cdot(1-\frac{2\cdot2.5}{100})}{400}=\frac{20900}{400}=52.25`,
    r`K_5\cdot(U_B+\Delta U_{TR})=U_A`,
    r`U_B=\frac{U_A}{K_5}-\Delta U_{TR}`,
    r`U_B\approx\frac{21442.788997\ldots}{52.25}-12.147062\ldots`,
    r`U_B\approx398.24\,\mathrm V`,
    r`U_{B,4}\approx\frac{21442.788997\ldots}{21450/400}-12.147062\ldots`,
    r`U_{B,4}\approx387.72\,\mathrm V`,
    r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`,
    r`\tan\varphi=\frac{\sin\varphi}{\cos\varphi}=\frac{Q/|S|}{P/|S|}=\frac{Q}{P}`,
    r`\tan\varphi_{\rm old}=\frac{545.762911\ldots}{797.8}\approx0.684085`,
    r`\varphi_{\rm target}=\cos^{-1}(0.92)\approx23.07392^\circ`,
    r`\tan\varphi_{\rm target}=\tan(\cos^{-1}(0.92))\approx0.425998`,
    r`Q_C=797.8\cdot\left(\frac{545.762911\ldots}{797.8}-\tan(\cos^{-1}(0.92))\right)`,
    r`Q_C\approx205.90153\,\mathrm{kvar}`,
    r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`,
    r`Q_{C,400}=Q_{C,n}\cdot\left(\frac{400}{440}\right)^2`,
    r`Q_{C,n}=\frac{Q_{C,400}}{(400/440)^2}`,
    r`Q_{C,n}=205.901534\ldots\cdot\left(\frac{440}{400}\right)^2`,
    r`Q_{C,n}\approx249.14\,\mathrm{kvar}`,
    r`Q'_{C,250}=250\cdot\left(\frac{400}{440}\right)^2\approx206.61157\,\mathrm{kvar}`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`|S_{\rm target}|=\frac{797.8}{0.92}\approx867.17391\,\mathrm{kVA}`,
    r`\beta=\frac{|S|}{S_n}`,
    r`\beta_{\rm before}=\frac{966.613674\ldots}{1600}\approx60.41\%`,
    r`\beta_{\rm target}=\frac{867.173913\ldots}{1600}\approx54.20\%`,
    r`Q_{\rm after}=Q-Q'_{C,250}`,
    r`Q_{\rm after}=545.762911\ldots-206.611570\ldots`,
    r`Q_{\rm after}\approx339.15134\,\mathrm{kvar}`,
    r`|S_{\rm after}|=\sqrt{797.8^2+(339.151340\ldots)^2}`,
    r`|S_{\rm after}|\approx866.89588\,\mathrm{kVA}`,
    r`\cos\varphi_{\rm after}=\frac{797.8}{866.89588\ldots}\approx0.92030`,
    r`\beta_{\rm after}=\frac{866.89588\ldots}{1600}\approx54.18\%`,
    r`S_k=250\cdot10^6\,\mathrm{VA}`,
    r`X_s=\frac{U_n^2}{S_k}`,
    r`X_s=\frac{400^2}{250\cdot10^6}=0.00064\,\Omega`,
    r`Z_{TR}=R_{TR}+jX_{TR}`,
    r`Z_{TR}\approx(0.78125+j7.760776)\,\mathrm{m\Omega}`,
    r`Z_k=Z_{TR}+jX_s=R_{TR}+j(X_{TR}+X_s)`,
    r`Z_k\approx(0.78125+j(7.760776+0.64))\,\mathrm{m\Omega}`,
    r`Z_k\approx(0.78125+j8.400776)\,\mathrm{m\Omega}`,
    r`|Z_k|=\sqrt{0.78125^2+(8.400776\ldots)^2}`,
    r`|Z_k|\approx8.437025\,\mathrm{m\Omega}`,
    r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,
    r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`,
    r`I_{kmax}=\frac{1.1\cdot400}{\sqrt3\cdot(0.78125+j8.400776\ldots)}`,
    r`I_{kmax}\approx30.10944\angle(-84.69^\circ)\,\mathrm{kA}`,
    r`|I_{kmax}|=\frac{1.1\cdot400}{\sqrt3\cdot8.437025\ldots}`,
    r`|I_{kmax}|\approx30.11\,\mathrm{kA}`
  ];
  function explainFactory(rows,source,...parts) {
    add(rows.map(i=>[5,factory[i]]),card(book+source,parts.join('')));
  }
  const factoryStep=(title,text,...indices)=>step(title,text,...indices.map(i=>factory[i]));
  const power5='6 · הספקים, נוסחאות כלליות';
  const winding5='12 · עכבת קצר של שנאי';
  const ratio5='21 · ויסות מתח ובחירת דרגת השנאה';
  const capacitor5='16 · שיפור מקדם הספק';
  const fullPower5=factoryStep('מה מקבלים מחלוקה בקוסינוס או בסינוס?',
    'בשני הביטויים מופיע אותו חץ. הזווית נמדדת מהציר הפעיל. לוקחים את גודל החץ ומכפילים כל שבר במכנה שלו כדי לבודד את ההיטל המתאים.',0,1,2);
  const angle5=factoryStep('איך מוצאים את הזווית?',
    'מקדם ההספק הוא הקוסינוס של זווית ההספק. מפעילים קוסינוס הפוך במצב מעלות. בלוחות השראתיים החלק התגובתי חיובי. האות i במחשבון ממלאת את התפקיד של j.',3,4);
  explainFactory([0,1,2,3,4],power5,fullPower5,angle5);
  for (const [n,start] of [[1,5],[2,8],[3,11]]) {
    explainFactory([start,start+1,start+2],power5+' · טבלת העומסים, שורה '+n,fullPower5,angle5,
      factoryStep('מה מציבים עבור לוח '+n+'?',
        'הגודל נתון בקו״א. מציבים את מקדם ההספק מאותה שורה. לחישוב הרכיב התגובתי מכניסים את כל ביטוי הקוסינוס ההפוך בתוך הסינוס כדי לשמור על דיוק הזווית.',start,start+1,start+2));
  }
  const totals5=factoryStep('איך מחברים שלושה עומסים בזוויות שונות?',
    'מחברים רכיבים מאותו סוג. את שלושת הרכיבים הפעילים בקילוואט ואת שלושת התגובתיים בקילו־ואר. המספרים בשורת החיבור מוצגים בקירוב, והסכום מחושב לפני העיגול.',14,15,16,17,18);
  const magnitude5=factoryStep('למה נדרש שורש?',
    'הצירים הממשי והמדומה מאונכים. לפי משפט פיתגורס, ריבוע אורך החץ הוא סכום ריבועי ההיטלים. בוחרים את השורש החיובי.',19,20,21,22);
  explainFactory([14,15,16,17,18],power5,fullPower5,totals5);
  explainFactory([19,20,21,22],power5,fullPower5,totals5,magnitude5);
  explainFactory([23,24],power5,fullPower5,magnitude5,
    factoryStep('איך בודקים את המקדם הכולל?',
      'מחלקים את ההספק הפעיל בגודל הסכום המרוכב. התוצאה נמצאת בין המקדמים של הלוחות. ממוצע חשבוני היה נותן לכל לוח אותו משקל למרות ההספקים השונים.',23,24));
  const impedance5=factoryStep('מהם שני רכיבי העכבה?',
    'ההתנגדות על הציר הממשי וההיגב על הציר המדומה. כדי לחשב באוהם מציבים וולט, ואט וולט־אמפר. ההספק הנקוב הוא 1,600 קו״א, לכן כופלים באלף.',26,25);
  const copper5=factoryStep('אילו הפסדים שייכים להתנגדות?',
    'הפסדי הנחושת הנקובים מייצגים את החימום בליפופים. הפסדי הריקם אינם נתון מתאים למונה. נשתמש במתח המשני הנקוב כדי לקבל את ההתנגדות בצד הנמוך.',27,28);
  const mod5=factoryStep('מה נותן מתח הקצר באחוזים?',
    'בשורה זו האות Z מסמנת את גודל העכבה. המספר 7.8 הוא אחוז. החלוקה במאה כבר כלולה בנוסחה. בהצבה מסמנים את הגודל בקווים אנכיים.',29,30);
  const reactance5=factoryStep('איך מפרידים בין הגודל להיגב?',
    'מתחילים במשולש העכבה. מחסרים את ריבוע ההתנגדות מריבוע היתר ומוציאים שורש. ההיגב המתקבל חיובי וקטן מהיתר.'+triangle,31,32,33);
  explainFactory([25,26,27,28],winding5,impedance5,copper5);
  explainFactory([29,30],winding5,impedance5,mod5);
  explainFactory([31,32,33],winding5,impedance5,copper5,mod5,reactance5);
  const drop5=factoryStep('באיזו צורה של המשוואה משתמשים?',
    'כבר חישבנו את שני ההספקים. נבחר בשבר הראשון. שתי התרומות הן סכום של הספק כפול רכיב העכבה המתאים, חלקי המתח השלוב במשני.',36);
  const evaluateDrop5=factoryStep('למה מחלקים ב־400?',
    'זה מתח היעד בעומס. משתמשים בו כדי לאמוד את המפל לפני בחירת הדרגה. ממירים את הקילוואט לוואט ואת הקילו־ואר לוואר, כי העכבות באוהם.',34,35,37,38);
  explainFactory([34,35,36,37,38],ratio5,drop5,evaluateDrop5);
  const network5=factoryStep('איזה מתח נתון בפתיח?',
    'זה מתח מופעי של הרשת. במערכת מאוזנת מתחי המופע מופרדים ב־120 מעלות. אורך ההפרש בין שניים מהם גדול פי שורש שלוש מאורך כל אחד.',39);
  const primary5=factoryStep('איזה מתח משווים לדרגות?',
    'ממירים את 12.38 הקילו־וולט לוולט ומחשבים מתח בין שני מופעים. חיבור המשולש של הליפוף הראשוני אינו משנה את ההמרה של נתון הרשת.',40);
  explainFactory([39,40],'3 · מתחים שלובים במערכת סימטרית',network5,primary5);
  const middle5=factoryStep('מה קורה בדרגה האמצעית?',
    'יחס ההשנאה הוא המתח הראשוני הנקוב חלקי המתח המשני הנקוב. ממירים את שניהם לוולט. שורה 3 היא נקודת הייחוס, ובה מספר הצעדים מן המרכז הוא אפס.',41,42);
  const ratioFull5=factoryStep('מה מייצגים שני השברים?',
    'משמאל מחשבים את היחס של דרגה מסוימת. מימין מחשבים את היחס הדרוש לפי הרשת בפועל ומתח היעד. המתח המשני בריקם צריך לכלול גם את מה שייפול בעומס.',43);
  const ideal5=factoryStep('איך מתרגמים את היחס למספר בטבלה?',
    'מחלקים את מתח הרשת במתח המשני הדרוש בריקם. אחר כך כופלים את היחס ב־400 וולט נקובים כדי לקבל את המתח שמחפשים בעמודת הראשוני בטבלה.',44,45,46);
  const actual5=factoryStep('מדוע מציבים שתי מדרגות?',
    'בטבלה הערך המבוקש נמוך אף מהערך בשורה האחרונה. דרגה 5 נמוכה בשני צעדים מדרגה 3. כל צעד הוא 550 וולט ביחס ל־22,000 וולט. מציבים את סימן המינוס ואת מרחק השורות.',47,48);
  explainFactory([41,42],ratio5,middle5,ratioFull5);
  explainFactory([43,44,45,46],ratio5,middle5,ratioFull5,ideal5);
  explainFactory([47,48],ratio5+' · טבלת הדרגות, שורות 3–5',middle5,ratioFull5,ideal5,actual5);
  explainFactory([49,50,51,52,53,54],ratio5,ratioFull5,actual5,
    factoryStep('איך מבודדים את מתח היציאה?',
      'כופלים במכנה של השבר הימני. מחלקים את שני האגפים ביחס של הדרגה שנבחרה. כדי להישאר עם המתח בעומס מחסרים את מפל המתח.',49,50),
    factoryStep('איך משווים בין שתי דרגות שכנות?',
      'משאירים את מתח הרשת קבוע ואת המפל בקירוב קבוע. השורה החמישית נותנת מתח קרוב יותר ל־400 וולט. שלוש השורות הראשונות יתנו מתח נמוך אף מזה שבשורה הרביעית.',51,52,53,54));
  const fullCap5=factoryStep('מה הקבל מספק?',
    'הקבל מקטין את הרכיב התגובתי שהרשת נדרשת לספק. בהנחת הספק פעיל קבוע, כופלים אותו בהפרש הטנגנסים. מחסרים את הרצוי מהקיים.',55);
  const tangent5=factoryStep('איך מוצאים את הטנגנס הקיים?',
    'לפי עמ׳ 6, הסינוס שווה לרכיב התגובתי חלקי גודל החץ והקוסינוס שווה לפעיל חלקי אותו גודל. בחילוק המכנה המשותף מצטמצם.',56,57);
  const target5=factoryStep('למה מפעילים שתי פעולות על 0.92?',
    'המקדם הנתון הוא קוסינוס. קוסינוס הפוך מחזיר זווית. הטנגנס של הזווית נותן את היחס בין ההספק התגובתי הרצוי לפעיל.',58,59);
  const compensation5=factoryStep('איזו תפוקה נדרשת במתח העבודה?',
    'מציבים את שני הטנגנסים לפני עיגול. הכפל בקילוואט נותן כאן את הקיזוז המבוקש בקילו־ואר.',60,61);
  explainFactory([55,56,57],capacitor5+' · פיתוח הטנגנס לפי עמ׳ 6',fullCap5,fullPower5,tangent5);
  explainFactory([58,59,60,61],capacitor5+' · פיתוח הטנגנס לפי עמ׳ 6',fullCap5,fullPower5,tangent5,target5,compensation5);
  const voltage5=factoryStep('מה מסמן הגרש?',
    'ההספק עם הגרש מתקבל במתח הרשת. ההספק בלי הגרש הוא הדירוג במתח הנקוב של הסוללה. כשמתח העבודה קטן מהנקוב גם תפוקת הסוללה קטנה מהדירוג.',62,63);
  const nameplate5=factoryStep('מתי הופכים את יחס המתחים?',
    'נתונה התפוקה הדרושה בצד 400 וולט ומבקשים את הדירוג ב־440 וולט. מחלקים בריבוע היחס. חלוקה בשבר שקולה לכפל בהופכי שלו.',64,65,66);
  const choice5=factoryStep('מה קורה אם מעגלים ל־250 קילו־ואר?',
    'זהו דירוג לדוגמה. בשאלה אין רשימת סוללות לבחירה. נציב אותו בנוסחה המקורית ונחשב כמה הוא נותן ב־400 וולט. התפוקה מעט גבוהה מהדרישה.',67);
  explainFactory([62,63,64,65,66,67],capacitor5+' · חיבור במתח השונה מהנקוב',voltage5,nameplate5,choice5);
  const loading5=factoryStep('מהו מקדם ההעמסה?',
    'לפי הגדרת ההעמסה משווים את הספק העומס בקו״א להספק השנאי הנקוב באותן יחידות. כדי להציג את היחס באחוזים כופלים במאה. אין כאן חיפוש נקודה של נצילות מרבית.',70);
  explainFactory([69,70,71,72],power5+' · הגדרת העמסה ונתוני השאלה',fullPower5,
    factoryStep('איזה הספק מדומה מתאים ליעד?',
      'הגודל מתקבל מהשבר הראשון. ההספק הפעיל נשמר ומקדם ההספק הרצוי הוא 0.92.',69),loading5,
    factoryStep('כמה מהשנאי מנוצל?',
      'משווים לאותו דירוג לפני הפיצוי ואחריו. כשפחות הספק תגובתי עובר בשנאי ההעמסה קטנה.',71,72));
  const remaining5=factoryStep('איזה הספק תגובתי נשאר?',
    'מחסרים מן ההספק התגובתי המקורי את תפוקת הסוללה במתח העבודה. מהשנאי עדיין נדרש הספק תגובתי השראתי.',73,74,75);
  explainFactory([73,74,75],capacitor5,voltage5,choice5,remaining5);
  explainFactory([76,77,78,79],power5+' · בדיקת הסוללה לפי עמ׳ 16',fullPower5,voltage5,choice5,remaining5,loading5,
    factoryStep('האם הבחירה משיגה את היעד?',
      'מחשבים את גודל החץ המעודכן. היחס בין ההספק הפעיל לגודל הזה נותן את מקדם ההספק. היחס בין הגודל לדירוג השנאי נותן את ההעמסה.',20,76,77,78,79));
  const source5=factoryStep('איך מייחסים את הרשת לצד הנמוך?',
    'בנוסחה להזנה מציבים את המתח הנקוב בצד המשני של השנאי. הספק הקצר נתון במגה־וולט־אמפר ולכן ממירים לוולט־אמפר בכפל במיליון.',81,80,82);
  const series5=factoryStep('למה מחברים היגבים?',
    'זרם הקצר עובר ברשת ובשנאי בטור. במודל ההזנה הרשת מיוצגת בהיגב בלבד. ממירים את כל הרכיבים למיליאוהם בכפל באלף ומחברים לאורך אותו ציר.',26,84,85,86,87);
  const faultSize5=factoryStep('למה אין מחברים את הגדלים?',
    'רק אחרי חיבור הרכיבים המתאימים מוצאים את אורך החץ השקול בעזרת פיתגורס. התנגדות השנאי מאונכת לסכום ההיגבים.',88,89);
  explainFactory([80,81,82],'12 · הזנה',source5,
    step('מה פירוש התוצאה?','זה היגב הרשת בלבד בצד 400 וולט. להזנה ולשנאי יש תרומות נפרדות לעכבת הקצר.',
      r`X_s=0.00064\cdot1000=0.64\,\mathrm{m\Omega}`));
  explainFactory([84,85,86,87,88,89],'12 · חיבור ההזנה והשנאי בטור',source5,series5,faultSize5);
  const fault5=factoryStep('איזו שורה מתאימה למבוקש?',
    'לפי חוק אוהם מחלקים את מתח המופע בעכבה. בשורה הראשונה משתמשים במתח נקוב. בשאלה מבוקש זרם מרבי ולכן משתמשים בשורה השנייה, הכוללת את מקדם המתח 1.1 פעם אחת.',90,91);
  explainFactory([90,91,92,93,94,95],'11 · זרם קצר תמידי, קצר תלת־מופעי וזרם קצר מקסימלי',fault5,
    factoryStep('איך קוראים את תוצאת המחשבון?',
      'מחלקים במלוא העכבה שבתוך הסוגריים. חלוקת וולט במיליאוהם נותנת קילו־אמפר. גודל הזרם מופיע לפני הזווית. הסימן השלילי נובע מחלוקה בעכבה בעלת זווית חיובית.',92,93),
    factoryStep('איך בודקים בדרך נוספת?',
      'מחשבים את גודל העכבה ואז מחלקים בו. מתקבל אותו זרם אפקטיבי צפוי. את כושר הניתוק של ציוד צריך לבדוק בנפרד.',88,89,94,95));

  // Question 6. Use the same lines for matching and explaining a step
  // across the shared solution, the reading page and the player.
  function explain6(source, ...steps) {
    const equations = steps.flatMap(([, , ...math]) => math);
    add(equations.map(tex => [6, tex]), card(source, steps.map(args => step(...args)).join('')));
  }

  explain6(book + "12 · עכבת שנאי בצד המשני",
    ["מה מבטאת כל שורה?",
      "בראשונה מופיעים הרכיב הפעיל והרכיב המדומה. בשנייה אותו סימון מייצג את גודל העכבה. מציבים את מתח הקצר באחוזים, את מתח הצד המשני בוולטים ואת ההספק הנקוב בוולט־אמפר.",
      r`\begin{gathered}Z_{TR}=R_{TR}+jX_{TR}\\Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}\end{gathered}`],
    ["מתי מותר להזניח את ההתנגדות?",
      "בתחתית העמוד מופיעה הנחיה למקרה שבו אין נתונים על הרכיב הפעיל של השנאי. זה המצב בשאלה. בקירוב הזה העכבה נמצאת כולה על הציר המדומה.",
      r`\begin{gathered}X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}\\Z_{TR}=jX_{TR}\end{gathered}`,
      r`X_{TR}=\sqrt{Z_{TR}^2-0^2}=Z_{TR}`]);

  explain6(book + "12 · הצבה בשורת העכבה של השנאי",
    ["איזה מתח והספק בוחרים?",
      "מציבים 400 וולט ואת ההספק הנקוב של כל שנאי. במונה נרשום את מספר האחוזים כפי שניתן, כי המכנה כולל 100."],
    ["שנאי ראשון",
      "ממירים 630 קו״א ל־630,000 וולט־אמפר. מתח הקצר הוא 6%. שומרים את התוצאה באוהם.",
      r`Z_{TR1}=\frac{6\cdot400^2}{100\cdot630000}`,
      r`Z_{TR1}\approx0.0152381\,\Omega`],
    ["שנאי שני",
      "ממירים 800 קו״א ל־800,000 וולט־אמפר. מציבים 6.5 עבור מתח קצר של 6.5%.",
      r`Z_{TR2}=\frac{6.5\cdot400^2}{100\cdot800000}=0.013\,\Omega`]);

  explain6(book + "12 · מהעכבה באוהם להיגב במיליאוהם",
    ["המרה בשנאי הראשון",
      "בהיעדר נתונים על הרכיב הפעיל ההיגב שווה בקירוב לגודל העכבה. באוהם אחד יש אלף מיליאוהם. כופלים באלף ומסמנים את ההיגב בציר המדומה בעזרת j.",
      r`\begin{gathered}X_{TR1}\approx0.0152381\cdot1000\\=15.2381\,\mathrm{m\Omega}\end{gathered}`,
      r`\overline Z_{TR1}\approx j15.2381\,\mathrm{m\Omega}`],
    ["המרה בשנאי השני",
      "מכפילים באלף גם כאן. באותה שיטה נקבל עכבה מדומה בלבד.",
      r`X_{TR2}=0.013\cdot1000=13\,\mathrm{m\Omega}`,
      r`\overline Z_{TR2}\approx j13\,\mathrm{m\Omega}`]);

  explain6(book + "13 · קו הולכה",
    ["מה מציבים במקום האורך?",
      "ההתנגדות וההיגב נתונים באוהם לקילומטר. לכן נחלק את האורך במטרים באלף. את שני הרכיבים מחשבים בנפרד לפני הרכבת המספר המרוכב.",
      r`\begin{gathered}Z_l=R_l+jX_l\\R_l=r_0\cdot l,\quad X_l=x_0\cdot l\end{gathered}`],
    ["כבל באורך 20 מטר",
      "מציבים 0.020 ק״מ בשני החישובים. כל תוצאה באוהם מוכפלת באלף כדי לעבוד במיליאוהם.",
      r`\begin{gathered}R_{l1}=0.05\cdot0.020=0.001\,\Omega\\=1\,\mathrm{m\Omega}\end{gathered}`,
      r`\begin{gathered}X_{l1}=0.1\cdot0.020=0.002\,\Omega\\=2\,\mathrm{m\Omega}\end{gathered}`,
      r`Z_{l1}=(1+j2)\,\mathrm{m\Omega}`],
    ["כבל באורך 100 מטר",
      "מציבים 0.100 ק״מ. האורך גדול פי חמישה, וכך גם ההתנגדות וההיגב.",
      r`\begin{gathered}R_{l2}=0.05\cdot0.100=0.005\,\Omega\\=5\,\mathrm{m\Omega}\end{gathered}`,
      r`\begin{gathered}X_{l2}=0.1\cdot0.100=0.010\,\Omega\\=10\,\mathrm{m\Omega}\end{gathered}`,
      r`Z_{l2}=(5+j10)\,\mathrm{m\Omega}`]);

  explain6(book + "12–13 · סכום עכבות בטור לפי איור 6",
    ["מה מחברים?",
      "המתח על הענף הוא סכום המפלים על השנאי ועל הכבל שלו. הזרם בשניהם זהה ולכן העכבות מתחברות.",
      r`\begin{gathered}Z_1=\overline Z_{TR1}+Z_{l1}\\ Z_2=\overline Z_{TR2}+Z_{l2}\end{gathered}`],
    ["מה תורם כל רכיב?",
      "בשני הענפים התנגדות הכבל נשמרת במלואה. ההיגב הכולל הוא סכום היגבי הכבל והשנאי. כל הערכים כאן במיליאוהם.",
      r`\begin{gathered}\textcolor{#1d4e89}{Z_1}\approx1+j(2+15.2381)\\=\textcolor{#1d4e89}{1+j17.2381}\ \mathrm{m\Omega}\end{gathered}`,
      r`\begin{gathered}\textcolor{#087066}{Z_2}=5+j(10+13)\\=\textcolor{#087066}{5+j23}\ \mathrm{m\Omega}\end{gathered}`]);

  explain6(book + "20 · זרם ברשת תלת־מופעית",
    ["למה כתוב מקסימום?",
      "השורה בנוסחאון עוסקת בעומס מרבי. הקשר בין זרם להספק תקף גם לעומס המאוזן הנתון כאן. נציב את הנתונים של כל פס במתח שלוב של 400 וולט.",
      r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    ["בפס הראשון נתון הספק מדומה",
      "מציבים את הספק העומס, 520,000 וולט־אמפר, בשבר הימני. הדירוג 630 קו״א מתייחס לשנאי.",
      r`|I_1|=\frac{520000}{\sqrt3\cdot400}\approx750.555\,\mathrm A`],
    ["בפס השני נתון הספק פעיל",
      "מציבים 600,000 ואט בשבר עם P. המכנה כולל את מקדם ההספק 0.9. לכן סוגרים במחשבון את כל המכנה בסוגריים.",
      r`|I_2|=\frac{600000}{\sqrt3\cdot400\cdot0.9}`,
      r`|I_2|\approx962.25\,\mathrm A`]);

  explain6(book + "6 · הצגת הזרם כגודל וזווית",
    ["איזה סימן בוחרים?",
      "המתח הוא הייחוס ושני העומסים השראתיים. הזרם מפגר אחריו ולכן בוחרים במינוס.",
      r`\begin{gathered}\overline I=I\angle\pm\varphi^\circ=I_a\pm jI_r\\I_a=I\cdot\cos\varphi^\circ,\quad I_r=I\cdot\sin\varphi^\circ\end{gathered}`],
    ["מחזירים את הזווית",
      "עובדים במעלות. לוחצים SHIFT ואז COS ומקלידים 0.9. מצמידים לגודל הזרם את הזווית השלילית שהתקבלה.",
      r`-\varphi=-\cos^{-1}(0.9)\approx-25.842^\circ`]);

  explain6(book + "3 · חוק אוהם למופע אחד",
    ["מתחילים בשורת הזרם",
      "בעמוד 3 החוק מוצג בדוגמת הכוכב. לוקחים את הקשר בין זרם, מתח ועכבה מרוכבים. בשקול למופע אחד המתח על עכבת הענף הוא המפל שאנחנו מבקשים.",
      r`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle0^\circ}{Z_A\angle\varphi_A^\circ}`,
      r`\underline I=\frac{\Delta\underline V}{Z}`],
    ["איך מבודדים את המפל?",
      "כופלים את שני האגפים באותה עכבה. בצד ימין העכבה במכנה מצטמצמת עם הכופל. החישוב הוא למופע אחד.",
      r`\underline I\cdot Z=\frac{\Delta\underline V}{Z}\cdot Z`,
      r`\Delta\underline V=\underline I\,Z`],
    ["למה מחלקים באלף?",
      "בשני הענפים מכפילים זרם באמפר בעכבה במיליאוהם. מחלקים באלף כדי לקבל וולטים ושומרים את החלק המדומה.",
      r`\begin{gathered}\Delta\underline V_1=(750.555\angle-25.842^\circ)\\{}\cdot\frac{\textcolor{#1d4e89}{(1+j17.2381)}}{1000}\\\approx(6.315+j11.317)\,\mathrm V\end{gathered}`,
      r`\begin{gathered}\Delta\underline V_2=(962.250\angle-25.842^\circ)\\{}\cdot\frac{\textcolor{#087066}{(5+j23)}}{1000}\\\approx(13.977+j17.821)\,\mathrm V\end{gathered}`]);

  explain6("חוק המתחים · הדקים תואמים במקשר הפתוח באיור 6",
    ["כותבים את מתחי הפסים",
      "יחס ההשנאה וקבוצת החיבורים זהים. במודל הזה המתח הפנימי למופע משותף. מכל צד מפחיתים את המפל בענף שלו.",
      r`\underline V_{BB1}=\underline E-\Delta\underline V_1`,
      r`\underline V_{BB2}=\underline E-\Delta\underline V_2`],
    ["פותחים סוגריים",
      "שני איברי המקור מתבטלים. כשמחסרים את המפל השלילי של הענף השני מתקבל סימן חיובי.",
      r`\begin{gathered}\underline V_{BB1}-\underline V_{BB2}\\=(\underline E-\Delta\underline V_1)-(\underline E-\Delta\underline V_2)\end{gathered}`,
      r`\underline V_{BB1}-\underline V_{BB2}=\textcolor{#087066}{\Delta\underline V_2}-\textcolor{#1d4e89}{\Delta\underline V_1}`]);

  explain6("חיסור מרוכב וערך מוחלט · מד המתח באיור 6",
    ["מחסרים לפי רכיבים",
      "מחסרים את הרכיבים הממשיים זה מזה ואת המדומים זה מזה. 7.662 וולט הם ההפרש ברכיב הממשי בלבד.",
      r`\begin{gathered}=\textcolor{#087066}{(13.977+j17.821)}\\-\textcolor{#1d4e89}{(6.315+j11.317)}\end{gathered}`,
      r`\approx(7.662+j6.504)\,\mathrm V`],
    ["לוקחים את גודל ההפרש",
      "שני הרכיבים ניצבים זה לזה. לפי משפט פיתגורס מחברים את ריבועיהם ומוציאים שורש. זה הערך שמראה מד המתח.",
      r`\begin{gathered}|\underline V_{BB1}-\underline V_{BB2}|\\\approx\sqrt{7.662^2+6.504^2}\end{gathered}`,
      r`\approx10.05\,\mathrm V`]);

  explain6(book + "12 · היגב רשת ההזנה",
    ["באיזה צד של השנאי מחשבים?",
      "כל עכבות הענפים חושבו בצד 400 וולט. נבחר אותו צד גם עבור היגב הרשת.",
      r`X_s=\frac{U_n^2}{S_k}`],
    ["מתאימים את היחידות",
      "הספק הקצר הוא 350 מגה־וולט־אמפר. כופלים במיליון כדי לקבל וולט־אמפר. ההיגב מתקבל באוהם וממירים אותו למיליאוהם.",
      r`X_s=\frac{400^2}{350\cdot10^6}\approx0.00045714\,\Omega`,
      r`\begin{gathered}X_s\approx0.00045714\cdot1000\\=0.45714\,\mathrm{m\Omega}\end{gathered}`]);

  explain6(book + "12–13 · מסלול הקצר עם מקשר פתוח",
    ["מי מזין את הקצר?",
      "רק הענף העליון מגיע לנקודה A. מחברים בטור את עכבת הרשת ואת עכבת הענף העליון. היגב הרשת מצטרף לרכיב המדומה בלבד.",
      r`Z_k=jX_s+Z_1`,
      r`Z_k=j0.45714+\textcolor{#1d4e89}{(1+j17.2381)}`],
    ["איזו עכבה מציבים בזרם הקצר?",
      "מחשבים את הגודל רק אחרי החיבור המרוכב. נשתמש באותו גודל בסעיפים ב׳ וג׳ כי בשניהם המקשר פתוח.",
      r`\begin{gathered}|Z_k|\approx\sqrt{1^2+17.69524^2}\\\approx17.72347\,\mathrm{m\Omega}\end{gathered}`]);

  explain6(book + "11 · זרם קצר דו־מופעי",
    ["מה מסמל הגורם 2?",
      "הזרם עובר במופע אחד וחוזר בשני. בשני המופעים עכבת המסלול זהה. מציבים מתח שלוב בוולטים וגודל עכבה במיליאוהם ומקבלים קילו־אמפר.",
      r`I_{K2ph}=\frac{U_n}{2\cdot Z_K}`,
      r`I_{K2ph}=\frac{400}{2\cdot17.72347}`,
      r`I_{K2ph}\approx11.28\,\mathrm{kA}`],
    ["מה משתנה אם מגדילים את מתח החישוב?",
      "השורה הדו־מופעית כתובה במתח נקוב. להשוואה בלבד אפשר להציב 440 וולט לפי מקדם המתח 1.1 משורת הקצר המרבי. מסלול הזרם נשאר זהה.",
      r`\begin{gathered}I_{k2,\max}=\frac{1.1\cdot400}{2\cdot17.72347}\\\approx12.41\,\mathrm{kA}\end{gathered}`]);

  explain6(book + "11 · קצר תלת־מופעי מרבי",
    ["מה נכנס למונה?",
      "מכפילים את מתח הרשת הנקוב ב־1.1 פעם אחת. במכנה מציבים את גודל העכבה למופע אחד לפי מצב המקשר.",
      r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`],
    ["סעיף ג׳ · מקשר פתוח",
      "הקצר מוזן רק מהענף העליון. משתמשים בעכבה שנמצאה בסעיף ב׳.",
      r`I_{kmax}=\frac{1.1\cdot400}{\sqrt3\cdot17.72347}`,
      r`\approx14.3332\,\mathrm{kA}`],
    ["סעיף ד׳ · מקשר סגור",
      "הענפים במקביל. העכבה השקולה קטנה ולכן הזרם גדל.",
      r`\begin{gathered}I_{kmax}=\frac{1.1\cdot400}{\sqrt3\cdot10.44368}\\\approx24.32\,\mathrm{kA}\end{gathered}`]);

  explain6(book + "13 · קבוע הזמן של מעגל הקצר",
    ["באילו רכיבים משתמשים?",
      "לוקחים מהעכבה השקולה את ההתנגדות ואת ההיגב באותן יחידות. בדיקת היחס במצב הפתוח מראה שהוא קטן מ־0.1 ולכן הוא מחוץ לטבלת מקדם ההלם.",
      r`\frac{R}{X}=\frac{1}{17.69524}=0.05651`,
      r`\tau=\frac LR=\frac{X_L}{\omega\cdot R}`],
    ["סעיף ג׳ · מקשר פתוח",
      "התדר הוא 50 הרץ. במכנה כופלים את התדירות הזוויתית בהתנגדות הענף העליון.",
      r`\begin{aligned}\tau&=\frac{17.69524}{2\pi\cdot50\cdot 1}\\&\approx 0.05632569\,\mathrm s\end{aligned}`],
    ["סעיף ה׳ · מקשר סגור",
      "גם ההתנגדות וגם ההיגב השתנו. משתמשים בתוצאת החיבור במקביל בתוספת עכבת הרשת.",
      r`\begin{aligned}\tau&=\frac{10.3703544}{2\pi\cdot50\cdot 1.23542645}\\&\approx 0.02671941\,\mathrm s\end{aligned}`]);

  explain6(book + "13 · מקדם ההלם בקירוב חצי מחזור",
    ["מזהים את תנאי הקירוב",
      "מניחים שהקצר החל במעבר המתח באפס ומקרבים את זווית העכבה ל־90 מעלות בשני הסינוסים. אחרי חצי מחזור בתדר 50 הרץ הזווית מתקדמת ב־180 מעלות.",
      r`\begin{gathered}K_{shok}=\Big[\sin\left(0.01\omega\cdot\frac{360}{2\pi}-\varphi_K\right)\\{}+\sin(\varphi_K)\cdot e^{-\frac{0.01}{\tau}}\Big]\end{gathered}`,
      r`0.01\cdot(2\pi\cdot50)\cdot\frac{360}{2\pi}=180^\circ`],
    ["מציבים את קבוע הזמן המתאים",
      "בסעיף ג׳ המקשר פתוח. בסעיף ה׳ הוא סגור. קבוע זמן קטן יותר משאיר פחות מהרכיב הדועך אחרי חצי מחזור.",
      r`\begin{aligned}K_{shok}&=\sin(180^\circ-90^\circ)\\&\quad+\sin(90^\circ)\cdot e^{-\frac{0.01}{0.05632569}}\\&\approx 1.83733\end{aligned}`,
      r`\begin{aligned}K_{shok}&=\sin(180^\circ-90^\circ)\\&\quad+\sin(90^\circ)\cdot e^{-\frac{0.01}{0.02671941}}\\&\approx 1.68780\end{aligned}`]);

  explain6(book + "13 · זרם הלם",
    ["מה נכנס לנוסחה?",
      "מציבים את זרם הקצר היעיל המרבי ואת מקדם ההלם מאותו מצב של המקשר. מקדם המתח 1.1 כבר נכלל בזרם הקצר.",
      r`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`],
    ["משווים בין מצבי המקשר",
      "אחרי סגירת המקשר זרם הקצר היעיל גדל במידה שמעלה את הפסגה למרות הירידה במקדם ההלם.",
      r`I_{shok}\approx\sqrt2\cdot\textcolor{#1d4e89}{14.3332}\cdot\textcolor{#087066}{1.83733}`,
      r`I_{shok}\approx37.24\,\mathrm{kA}`,
      r`I_{shok}\approx\sqrt2\cdot\textcolor{#1d4e89}{24.3242}\cdot\textcolor{#087066}{1.68780}`,
      r`I_{shok}\approx58.06\,\mathrm{kA}`]);

  explain6("חיבור במקביל לפי חוק אוהם וחוק הזרמים · איור 6",
    ["המתח משותף",
      "לפי חוק אוהם מעמ׳ 3 כל זרם שווה למתח המשותף חלקי עכבת הענף שלו. סכום שני הזרמים שווה לזרם הכולל. מחלקים את השוויון במתח המשותף.",
      r`\frac{V}{Z_\parallel}=\frac{V}{Z_1}+\frac{V}{Z_2}`,
      r`\frac{1}{Z_\parallel}=\frac{1}{Z_1}+\frac{1}{Z_2}`],
    ["מכנה משותף",
      "מרחיבים כל שבר בעכבה של הענף האחר. אחרי חיבור המונים הופכים את שני האגפים.",
      r`\frac{1}{Z_\parallel}=\frac{Z_1+Z_2}{Z_1 Z_2}`,
      r`Z_\parallel=\frac{Z_1 Z_2}{Z_1+Z_2}`],
    ["מוסיפים את היגב הרשת פעם אחת",
      "עכבת הרשת נמצאת לפני הפיצול. היא מחוברת בטור לעכבה המקבילה. מחשבים במצב מרוכבים, במיליאוהם.",
      r`Z_k=jX_s+\frac{\textcolor{#1d4e89}{Z_1}\,\textcolor{#087066}{Z_2}}{\textcolor{#1d4e89}{Z_1}+\textcolor{#087066}{Z_2}}`,
      r`\begin{gathered}Z_k=j0.45714\\+\frac{\textcolor{#1d4e89}{(1+j17.2381)}\textcolor{#087066}{(5+j23)}}{\textcolor{#1d4e89}{(1+j17.2381)}+\textcolor{#087066}{(5+j23)}}\end{gathered}`]);

  explain6(book + "11 · קצר תלת־מופעי במתח נקוב",
    ["בוחרים את שורת המתח הנקוב",
      "מציבים את המתח השלוב במונה. במכנה מופיע שורש שלוש כדי להתאים את המתח לחישוב למופע אחד.",
      r`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`],
    ["מציבים אחרי סגירת המקשר",
      "גודל העכבה הוא 10.44368 מיליאוהם בקירוב. התוצאה היא זרם יעיל בקילו־אמפר במתח נקוב.",
      r`I_{K3ph}=\frac{400}{\sqrt3\cdot10.44368}`,
      r`I_{K3ph}\approx22.11\,\mathrm{kA}`]);

  explain6(book + "14 · מומנט ההתנגדות של פס מאונך",
    ["איזו מידה מעלים בריבוע?",
      "בשרטוט לפס מאונך העובי מסומן באות b והגובה באות h. בשורה המתאימה מעלים בריבוע רק את העובי.",
      r`W=\frac{b^2\cdot h}{6}`],
    ["מציבים בסנטימטרים",
      "העובי הוא סנטימטר אחד והגובה שישה סנטימטרים. מומנט ההתנגדות W משמש לבדיקת מאמץ הכפיפה.",
      r`W=\frac{1^2\cdot6}{6}=1\,\mathrm{cm^3}`]);

  explain6(book + "15 · מומנט ההתמד של שטח החתך",
    ["איזו מידה מעלים בשלישית?",
      "לוקחים את שורת הפס המאונך בעמ׳ 15. מעלים את העובי בשלישית וכופלים בגובה.",
      r`J=\frac{b^3\cdot h}{12}`],
    ["למה התוצאה בחזקה רביעית?",
      "במונה כופלים סנטימטר בשלישית בסנטימטר. מחלקים ב־12 ומציבים את התוצאה בנוסחת התדר העצמי.",
      r`J=\frac{1^3\cdot6}{12}=0.5\,\mathrm{cm^4}`]);

  explain6(book + "14 · כוח בין פסים ומאמץ כפיפה",
    ["מציבים את זרם השיא",
      "המרחק בין המבודדים הוא 45 ס״מ והמרחק בין מרכזי הפסים הוא 5 ס״מ. מציבים את זרם ההלם בקילו־אמפר לפני עיגול ומעלים אותו בריבוע.",
      r`F_{3ph}=\frac{1.76\cdot I_{sh}^{2}\cdot l}{d\cdot100}`,
      r`\begin{aligned}F&=\frac{1.76\cdot58.059576^2\cdot\textcolor{#1d4e89}{45}}{\textcolor{#087066}{5}\cdot100}\\&\approx533.95\,\mathrm{kgf}\end{aligned}`],
    ["משווים למאמץ המותר",
      "במונה כופלים את הכוח במרחק בין המבודדים. במכנה כופלים את מומנט ההתנגדות ב־12. המאמץ נמוך מהגבול שבטבלה בשאלה.",
      r`\sigma=\frac{F\cdot l}{12\cdot W}`,
      r`\sigma\approx\frac{533.95\cdot\textcolor{#1d4e89}{45}}{12\cdot1}`,
      r`\sigma\approx2002<2500\ \mathrm{kgf/cm^2}`]);

  explain6(book + "13 · השוואה לטבלת מקדם ההלם",
    ["מוצאים את שתי העמודות",
      "היחס בין ההתנגדות להיגב כשהמקשר סגור הוא כ־0.11913. בטבלה, בעמודת 0.10 המקדם הוא 2 ובעמודת 0.15 הוא 1.6."],
    ["מעריכים ערך ביניים",
      "מחשבים איזה חלק עברנו בין העמודות. כופלים אותו בשינוי המקדם ומוסיפים למקדם שבעמודה הראשונה. זו אינטרפולציה ליניארית לצורך השוואה. הפתרון הראשי משתמש בנוסחת ההלם המלאה.",
      r`\begin{aligned}K&=2+(1.6-2)\\&\quad\cdot\frac{0.11913-0.10}{0.15-0.10}\\&\approx1.847\end{aligned}`]);

  explain6(book + "15 · תדר עצמי של פס צבירה",
    ["מסה לסנטימטר אורך",
      "כופלים את צפיפות הנחושת בשטח החתך של הפס. מציבים את הגובה ואת העובי בסנטימטרים.",
      r`G=g_0\cdot h\cdot b`,
      r`G=0.0089\cdot6\cdot1=0.0534\,\mathrm{kg/cm}`],
    ["מציבים בשורת התדר העצמי",
      "מחוץ לשורש מציבים את המרחק בין המבודדים בסנטימטרים ומעלים אותו בריבוע. בתוך השורש כופלים את מודול האלסטיות במומנט ההתמד של שטח החתך ומחלקים במסה ליחידת אורך.",
      r`f_0=\frac{112}{l^2}\cdot\sqrt{\frac{E\cdot J}{G}}`,
      r`\begin{gathered}f_0=\frac{112}{45^2}\cdot\sqrt{\frac{1.1\cdot10^6\cdot0.5}{0.0534}}\\\approx177.5\,\mathrm{Hz}\end{gathered}`]);

  explain6(book + "15 · תחומי תהודה",
    ["מזהים את תדרי המרכז",
      "בודקים את תדר הרשת ואת כפל התדר. לכל אחד משני התדרים מוסיפים ומחסרים עשרה אחוזים מערכו.",
      r`\begin{gathered}100\,\mathrm{Hz}\pm10\%\\50\,\mathrm{Hz}\pm10\%\end{gathered}`],
    ["משווים לתדר העצמי",
      "התדר העצמי שחישבנו, כ־177.5 הרץ, גבוה גם מהגבול העליון של התחום השני.",
      r`100\pm10\ \mathrm{Hz}\quad\Rightarrow\quad90\text{–}110\ \mathrm{Hz}`,
      r`50\pm5\ \mathrm{Hz}\quad\Rightarrow\quad45\text{–}55\ \mathrm{Hz}`]);

  // Question 7. A line repeated later in the same exercise keeps its original proof.
  const coil7=[
    r`I_{CK}=3\cdot I_C`,
    r`I_L=I_{CK}`,
    r`I_f\approx|I_{CK}-I_L|`,
    r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`,
    r`|S|=\frac{P}{\cos\varphi}=\frac{Q}{\sin\varphi}`,
    r`P=|S|\cos\varphi,\quad Q=|S|\sin\varphi`,
    r`|S_L|=9+7+10=26\,\mathrm{MVA}`,
    r`\varphi=\cos^{-1}(0.8)\approx36.8699^\circ`,
    r`\underline S_L=26\angle\cos^{-1}(0.8)`,
    r`P_L=26\cdot0.8=20.8\,\mathrm{MW}`,
    r`Q_L=26\cdot\sin(\cos^{-1}(0.8))=15.6\,\mathrm{Mvar}`,
    r`\underline S_L=(20.8+j15.6)\,\mathrm{MVA}`,
    r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,
    r`U_n=22\,\mathrm{kV}=22000\,\mathrm V`,
    r`I_1=\frac{9\cdot10^6}{\sqrt3\cdot22000}\approx236.18875\,\mathrm A`,
    r`I_2=\frac{7\cdot10^6}{\sqrt3\cdot22000}\approx183.70236\,\mathrm A`,
    r`I_3=\frac{10\cdot10^6}{\sqrt3\cdot22000}\approx262.43194\,\mathrm A`,
    r`\Delta P_L=3\times I^2\times R_0\times L`,
    r`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`,
    r`R_l=r_0\cdot l`,
    r`L_1=3+12=15\,\mathrm{km}`,
    r`L_2=0+14=14\,\mathrm{km}`,
    r`L_3=12+4=16\,\mathrm{km}`,
    r`\Delta P=3R_0\sum_{i=1}^3 I_i^2 L_i`,
    r`\Delta P\approx3\cdot0.15\left(\begin{gathered}236.18875^2\cdot15\\{}+183.70236^2\cdot14\\{}+262.43194^2\cdot16\end{gathered}\right)`,
    r`\Delta P\approx1085020.66\,\mathrm W`,
    r`\Delta P\approx1.08502\,\mathrm{MW}`,
    r`\Delta Q_L=3\times I^2\times x_0\times L`,
    r`X_l=x_0\cdot l`,
    r`Q_X=3x_0\sum_{i=1}^3 I_i^2 L_{i,\rm air}`,
    r`Q_X\approx3\cdot0.4\left(\begin{gathered}236.18875^2\cdot3\\{}+183.70236^2\cdot0\\{}+262.43194^2\cdot12\end{gathered}\right)`,
    r`Q_X\approx1192561.98\,\mathrm{var}`,
    r`Q_X\approx1.19256\,\mathrm{Mvar}`,
    r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,
    r`C=C_{0,\rm cable}L_{\rm cable}+C_{0,\rm air}L_{\rm air}`,
    r`L_{\rm cable}=12+14+4=30\,\mathrm{km}`,
    r`L_{\rm air}=3+0+12=15\,\mathrm{km}`,
    r`C=(0.18\cdot30+0.01\cdot15)\,\mu\mathrm F`,
    r`C=(5.40+0.15)\,\mu\mathrm F=5.55\,\mu\mathrm F`,
    r`C=5.55\cdot10^{-6}\,\mathrm F`,
    r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`,
    r`U_{line}=\sqrt3\cdot U_{ph}`,
    r`U_{ph}=\frac{U_{line}}{\sqrt3},\quad\omega=2\pi f`,
    r`Q_C=3\left(\frac{U_{line}}{\sqrt3}\right)^2\cdot2\pi fC`,
    r`Q_C=2\pi fC U_{line}^2`,
    r`Q_C=2\pi\cdot50\cdot5.55\cdot10^{-6}\cdot22000^2`,
    r`Q_C\approx843894.62\,\mathrm{var}\approx0.84389\,\mathrm{Mvar}`,
    r`P_A=P_L+\Delta P`,
    r`P_A\approx20.8+1.08502=21.88502\,\mathrm{MW}`,
    r`Q_A=Q_L+Q_X-Q_C`,
    r`Q_A\approx15.6+1.19256-0.84389`,
    r`Q_A\approx15.94867\,\mathrm{Mvar}`,
    r`\underline S_A=P_A+jQ_A`,
    r`\underline S_A\approx(21.88502+j15.94867)\,\mathrm{MVA}`,
    r`|S_A|=\sqrt{P_A^2+Q_A^2}`,
    r`|S_A|\approx\sqrt{21.88502^2+15.94867^2}`,
    r`|S_A|\approx27.08\,\mathrm{MVA}`,
    r`\varphi_A=\tan^{-1}\left(\frac{Q_A}{P_A}\right)`,
    r`\varphi_A\approx\tan^{-1}\left(\frac{15.94867}{21.88502}\right)\approx36.08^\circ`,
    r`U_{line}=\sqrt3\cdot U_{ph}`,
    r`U_{ph}=\frac{22000}{\sqrt3}\approx12701.71\,\mathrm V`,
    r`I_C=\frac{U_{ph}}{X_C}`,
    r`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,
    r`I_C=U_{ph}\cdot B=U_{ph}\cdot2\pi fC`,
    r`I_C=\frac{22000}{\sqrt3}\cdot2\pi\cdot50\cdot5.55\cdot10^{-6}`,
    r`I_C\approx22.1465\,\mathrm A`,
    r`\Delta Q_C=\sqrt3\times I_c\times U`,
    r`\Delta Q_C\approx\sqrt3\cdot22.14649\cdot22000`,
    r`\Delta Q_C\approx0.84389\,\mathrm{Mvar}`,
    r`I_{CK}=3\cdot I_C`,
    r`I_{CK}\approx3\cdot22.14649\approx66.4395\,\mathrm A`,
    r`I_f\approx|I_{CK}-I_L|`,
    r`|66.4395-I_L|\approx5\,\mathrm A`,
    r`I_{L,+}=I_{CK}+I_f`,
    r`I_{L,+}\approx66.4395+5=71.4395\,\mathrm A`,
    r`I_{L,-}=I_{CK}-I_f`,
    r`I_{L,-}\approx66.4395-5=61.4395\,\mathrm A`,
    r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`,
    r`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`,
    r`L_+\approx\frac{12701.71}{2\pi\cdot50\cdot71.4395}`,
    r`L_+\approx0.56594\,\mathrm H\approx0.566\,\mathrm H`,
    r`L_-\approx\frac{12701.71}{2\pi\cdot50\cdot61.4395}`,
    r`L_-\approx0.65806\,\mathrm H\approx0.658\,\mathrm H`,
    r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`,
    r`C_2=14\cdot0.18=2.52\,\mu\mathrm F`,
    r`I_{C,2}=\frac{22000}{\sqrt3}\cdot0.18\cdot2\pi\cdot50\cdot10^{-6}\cdot14`,
    r`I_{C,2}\approx10.0557\,\mathrm A`,
    r`I_{CK}=3\cdot I_C`,
    r`I_{CK,2}=3I_{C,2}\approx30.1671\,\mathrm A`,
    r`I_{\rm other}=I_{CK}-I_{CK,2}`,
    r`I_{\rm other}\approx66.4395-30.1671=36.2724\,\mathrm A`,
    r`|I_{\Sigma2}|=|I_L-I_{\rm other}|`,
    r`|I_{\Sigma2,+}|\approx|71.4395-36.2724|\approx35.17\,\mathrm A`,
    r`|I_{\Sigma2,-}|\approx|61.4395-36.2724|\approx25.17\,\mathrm A`,
    r`I_a=I\cdot\cos\varphi^\circ`,
    r`I_r=I\cdot\sin\varphi^\circ`,
    r`\tan|\varphi|=\frac{\sin|\varphi|}{\cos|\varphi|}=\frac{I_{C,2}}{I_R}`,
    r`|\varphi|=\cos^{-1}(0.02)\approx88.854^\circ`,
    r`\tan|\varphi|\approx49.9900`,
    r`I_R=\frac{I_{C,2}}{\tan|\varphi|}`,
    r`I_R\approx\frac{10.0557}{\tan(\cos^{-1}(0.02))}`,
    r`I_R\approx0.2011543\,\mathrm A`,
    r`I_{R,1}=\frac{I_R}{14}`,
    r`I_{R,1}\approx\frac{0.2011543}{14}\approx0.01436816\,\mathrm A`,
    r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`,
    r`I_{R,1}=\frac{U_{ph}}{R_1}`,
    r`R_1=\frac{U_{ph}}{I_{R,1}}`,
    r`R_1\approx\frac{12701.71}{0.01436816}`,
    r`R_1\approx884017\,\Omega\approx0.884\,\mathrm{M\Omega}`,
    r`R_{14}=\frac{R_1}{14}\approx0.06314\,\mathrm{M\Omega}`,
    r`R_{14}\cdot14\,\mathrm{km}\approx0.884\,\mathrm{M\Omega\cdot km}`
  ];
  function coilProof(rows,source,...parts) {
    add(rows.map(i=>[7,coil7[i]]),card(book+source,parts.join('')));
  }
  const coilStep=(title,text,...indices)=>step(title,text,...indices.map(i=>coil7[i]));
  const power7='6 · הספקים, נוסחאות כלליות';
  const line7='23 · פרמטרים של קווי הספק';
  const coilBook='22 · משטר נקודת האפס, הארקה דרך סליל כיבוי';
  const voltage7='3 · מתח שלוב במערכת סימטרית';
  const balanced7=coilStep('מה נותנים שני השברים?',
    'ההספק הפעיל מתקבל מההיטל על הציר הממשי וההספק התגובתי מההיטל על הציר המדומה. משווים גדלים ומכפילים בקוסינוס או בסינוס המתאים.',3,4,5);
  const loads7=coilStep('למה כאן מחברים את הגדלים?',
    'מקדם ההספק מפגר וזהה בכל השורות, ולכן כל שלושת ההספקים מצביעים באותו כיוון. הזווית החיובית של ההספק מתקבלת מקוסינוס הפוך של 0.8.',6,7,8);
  coilProof([3,4,5,6,7,8],power7,balanced7,loads7);
  coilProof([9,10,11],power7,balanced7,loads7,
    coilStep('מהי תוצאת ההמרה לצורה מלבנית?',
      'ההספק התלת־מופעי הכולל הוא באורך 26 מגה־וולט־אמפר. הכפל בקוסינוס נותן את הרכיב הפעיל והכפל בסינוס את הרכיב ההשראי.',9,10,11));
  const current7=coilStep('למה אפשר להשתמש בשבר עם ההספק המדומה?',
    'בנוסחאון מסומנים ערכי עומס מרבי. אותו יחס תקף לזרם הקו של כל עומס תלת־מופעי מאוזן במתח הנתון. מקדם ההספק כלול במעבר מההספק הפעיל למדומה, ולכן בשבר השני אין חלוקה נוספת בקוסינוס.',12);
  const convert7=coilStep('מה מציבים במונה ובמכנה?',
    'כופלים את ההספק שבטבלה במיליון כדי לקבל וולט־אמפר ואת המתח הנקוב באלף כדי לקבל וולטים. מחלקים בשורש שלוש כפול המתח בין המופעים.',13);
  coilProof([12,13],'20 · הזרם התלת־מופעי לפי הספק פעיל או מדומה',current7,convert7);
  for(let n=1;n<=3;n++){
    coilProof([13+n],'20 · זרם קו, שורה '+n+' בטבלת העומסים',current7,convert7,
      coilStep('מהו הזרם במעגל '+n+'?',
        'ההספק בקצה הוא '+[9,7,10][n-1]+' מגה־וולט־אמפר. הצבת כל המכנה בסוגריים נותנת את זרם הקו באמפר. שומרים את הערך המלא לריבוע הזרם.',13+n));
  }
  const watts7=coilStep('למה מופיע גורם שלוש?',
    'בכל מופע נפלט חום לפי ריבוע הזרם כפול ההתנגדות. ברשת מאוזנת סוכמים שלושה מופעים. נתונה התנגדות לקילומטר ולכן אפשר להציב אותה ישירות בנוסחת הקו.',17);
  const lengths7=coilStep('אילו אורכים משפיעים על החימום?',
    'ההתנגדות היא 0.15 אוהם לכל קילומטר גם בכבל וגם בקו עילי. בכל שורה מצרפים את שני סוגי הקטעים לפני הכפל בזרם המתאים.',20,21,22);
  const resistance7=coilStep('מתי נדרש שטח החתך?',
    'הנוסחה התלת־מופעית בעמ׳ 9 מתארת גם את המקרה שבו מחשבים התנגדות מההתנגדות הסגולית ומשטח החתך. כאן כבר נתונה התנגדות לקילומטר, ודי בכפל באורך כפי שמוצג בעמ׳ 13.',18,19);
  coilProof([17],line7,watts7,lengths7);
  coilProof([18],'9 · הפסדי הספק ברשת תלת־מופעית',resistance7,watts7);
  coilProof([19],'13 · התנגדות של קו הולכה',resistance7,lengths7);
  coilProof([20,21,22,23,24,25,26],line7,watts7,lengths7,
    coilStep('איך מחברים את הפסדי המעגלים?',
      'כופלים כל אורך בריבוע הזרם של אותו מעגל. לאחר הסכימה כופלים במקדמים המשותפים. ההספק מתקבל בוואט ומחולק במיליון להצגה במגה־ואט.',23,24,25,26));
  const inductive7=coilStep('מה משמעותו של ההיגב הטורי?',
    'ההיגב ביחידות אוהם הוא מכפלת ההיגב לקילומטר באורך. לכל מופע יש צריכה תגובתית בגודל ריבוע הזרם כפול ההיגב. נוסחת ההספק ההשראי בעמ׳ 23 כבר כוללת את שלושת המופעים של המעגל. הקשר בין היגב לאורך מופיע בעמ׳ 13.',27,28);
  const overhead7=coilStep('למה במעגל השני מוכפל הזרם באפס?',
    'ההיגב ההשראתי של הכבל מוזנח לפי השאלה. במעגל השני אין קטע עילי. במעגל הראשון לוקחים 3 ק״מ ובשלישי 12 ק״מ, כל אחד עם הזרם המתאים לו.',29,30);
  coilProof([27,29,30,31,32],line7,inductive7,overhead7,
    coilStep('כיצד בודקים את הסכום?',
      'שני הקטעים העיליים תורמים בקירוב 0.201 ו־0.992 מגה־ואר. מחלקים את התוצאה ביחידות var במיליון.',31,32));
  coilProof([28],'13 · היגב הקו ליחידת אורך',inductive7,overhead7);
  const capacitance7=coilStep('איך מוצאים את הקיבול?',
    'במניחות הקו המכפלה של הקיבול ליחידת אורך באורך הקו נותנת קיבול למופע. הקטעים מחוברים בקירוב במקביל כלפי האדמה. סוכמים בנפרד את אורכי הכבלים ואת אורכי הקווים העיליים.',33,34);
  const totalC7=coilStep('מה עושים עם שתי קבוצות האורכים?',
    'שני הסוגים נמדדים בקילומטרים. 0.18 הוא קיבול לקילומטר כבל ו־0.01 הוא הקיבול לקילומטר עילי, במיקרו־פאראד. ממירים לפאראד פעם אחת עבור הסכום למופע.',35,36,37,38,39);
  coilProof([33,34,35,36,37,38,39],coilBook,capacitance7,totalC7);
  const voltageStep7=coilStep('מהו המתח על הקיבול למופע?',
    'במצב תקין ומאוזן מתח המופע קטן פי שורש שלוש מהמתח השלוב הנתון. מחלקים את המתח השלוב בשורש שלוש.',41,60);
  const qc7=coilStep('למה מתחילים בנוסחה עם 3?',
    'בכל מופע נמצא הקיבול הכולל של אותו מופע ביחס לאדמה. הנוסחה מחשבת את ההספק הקיבולי של שלושתם יחד. התדירות הזוויתית היא פעמיים פאי כפול התדר.',40,41,42);
  const cancel7=coilStep('מדוע מותר להציב מתח שלוב?',
    'לאחר ההצבה ריבוע של שורש שלוש במכנה מבטל את הכפל בשלוש במונה. בביטוי שהתקבל המתח הוא בין שני מופעים.',43,44);
  coilProof([40,42,43,44,45,46],'16 · הספק וקיבול של סוללת קבלים',qc7,cancel7,
    coilStep('מהו הערך ברשת בשאלה?',
      'מציבים 50 הרץ, קיבול בפאראד ומתח בוולט. מתקבל גודל חיובי. במאזן ההספק התגובתי נחסר אותו מצריכת העומסים והקווים.',45,46));
  coilProof([41,60],voltage7,voltageStep7,
    coilStep('איך המתח המופעי משמש בהמשך?',
      'לזרם הטעינה משתמשים במתח המופעי. בביטוי התלת־מופעי להספק הקיבולי אפשר להציב את המתח השלוב רק אחרי צמצום הגורם שלוש.',40,43,44));
  const balance7=coilStep('מה צריך לספק דרך נקודה A?',
    'מנקודה זו מוזנים שלושת המעגלים. מתחילים ברכיבים הכוללים של העומסים. השנאי נמצא לפני הנקודה ולכן אין כאן תוספת של הפסדי השנאי.',3,11);
  const pa7=coilStep('מה מוסיפים להספק הפעיל?',
    'האנרגיה שנפלטת בחימום המוליכים מגיעה מהמקור. מוסיפים את הפסדי הקווים להספק הפעיל שצורכים העומסים.',17,26,47,48);
  const qa7=coilStep('למה ההספק הקיבולי מופיע בסימן מינוס?',
    'לפי מוסכמת הצרכן היגב השראי צורך הספק תגובתי והקיבול מספק אותו. מצרפים את צריכת הקווים לעומסים ומפחיתים את מה שהקיבול מספק.',32,46,49,50,51);
  const complex7=coilStep('אילו מספרים מציבים בצירים?',
    'החלק הממשי הוא ההספק הפעיל והחלק המדומה הוא ההספק התגובתי השקול. שני הרכיבים חיוביים כאן, ולכן זווית ההספק ברביע הראשון.',52,53);
  coilProof([47,48],power7,balance7,pa7);
  coilProof([49,50,51],power7,balance7,qa7);
  coilProof([52,53],power7,balance7,pa7,qa7,complex7);
  coilProof([54,55,56,57,58],power7,balance7,complex7,
    coilStep('מוצאים את גודל ההספק לפי משפט פיתגורס',
      'מעלים כל רכיב בריבוע, מחברים ומוציאים שורש. התוצאה קטנה מההספק הנקוב של השנאי.',54,55,56),
    coilStep('איך מוצאים את הזווית?',
      'ברביע הראשון מחלקים את הרכיב המדומה ברכיב הממשי ומפעילים טנגנס הפוך במצב מעלות.',57,58));
  const charge7=coilStep('מה הקשר בין הקיבול לזרם?',
    'למופע אחד מחלקים את המתח המופעי בהיגב הקיבולי. הופכי ההיגב הוא מניחות הקו. מכפלת הקיבול לקילומטר באורך כבר נכללה בקיבול הכולל למופע.',61,62,63);
  const chargeValue7=coilStep('כמה זורם במופע אחד במצב תקין?',
    'מציבים את המתח השלוב חלקי שורש שלוש, קיבול בפאראד ותדר בהרץ. התוצאה באמפר משתייכת למופע אחד במצב תקין.',64,65);
  coilProof([61,63,64,65],coilBook,voltageStep7,charge7,chargeValue7);
  coilProof([66,67,68],line7,chargeValue7,
    coilStep('איך בודקים את ההספק הקיבולי בכיוון השני?',
      'משתמשים בזרם הטעינה של מופע אחד ובמתח השלוב. מתקבלת אותה תוצאה שהתקבלה בסעיף ב׳ מהקיבול ומהמתח בריבוע.',66,67,68));
  const triple7=coilStep('מה משתנה בעת התקלה?',
    'במודל מאוזן של קצר ישיר לאדמה בשיטה זו, גודל התרומה הקיבולית במופע התקול הוא פי שלושה מזרם הטעינה הרגיל למופע. הזרמים חושבו בשני מצבי רשת שונים.',0,70);
  const residual7=coilStep('איך מזהים קיזוז מלא?',
    'בכוונון מלא גודל זרם הסליל שווה לגודל התרומה הקיבולית. בקירוב שבו הרכיב הפעיל מוזנח, הזרמים מנוגדים וההפרש ביניהם קובע את הזרם בקשת.',1,2);
  const tuning7=coilStep('למה יש שתי אפשרויות?',
    'נתון גודל היתרה. כדי שהמרחק מהפיצוי המלא יהיה 5 אמפר אפשר להעלות את זרם הסליל או להקטין אותו. מימין פיצוי יתר ומשמאל פיצוי חסר.'+compensation,72);
  const settings7=coilStep('מהם הזרמים בשתי האפשרויות?',
    'בפיצוי יתר מוסיפים את גודל היתרה ומקבלים כ־71.44 אמפר. בפיצוי חסר מחסרים אותו ומקבלים כ־61.44 אמפר.',73,74,75,76);
  coilProof([0,1,2],coilBook,
    coilStep('איזה זרם נמדד במצב תקין?',
      'הסימון הראשון מתייחס למופע אחד כשהרשת תקינה. במעבר לתקלה נשתמש בקשר המפורש המתאר את התרומה הקיבולית במופע המקוצר.',61,0),residual7);
  coilProof([70,72,73,74,75,76],coilBook,triple7,residual7,tuning7,settings7);
  const inductance7=coilStep('איזה זרם מציבים?',
    'ההיגב שווה למתח המופעי חלקי זרם הסליל. מחלקים את ההיגב בתדירות הזוויתית כדי לבודד את ההשראות. הזרם במכנה הוא הזרם בענף סליל הכיבוי.',77,78);
  const inverse7=coilStep('למה ההשראות קטנה כשזרם הסליל גדל?',
    'המתח והתדר קבועים כאן, כך שהזרם וההשראות ביחס הפוך. את כל המכנה מקיפים בסוגריים.',60,78);
  coilProof([77,78],coilBook,inductance7,inverse7);
  coilProof([79,80],coilBook,inductance7,
    coilStep('פיצוי יתר',
      'זרם הסליל עולה ב־5 אמפר מעל התרומה הקיבולית. מציבים את הזרם הגדול מבין שני הפתרונות ומקבלים את ההשראות הקטנה יותר.',74,79,80));
  coilProof([81,82],coilBook,inductance7,
    coilStep('פיצוי חסר',
      'זרם הסליל קטן ב־5 אמפר מהתרומה הקיבולית. מציבים את הזרם הקטן מבין שני הפתרונות ומקבלים את ההשראות הגדולה יותר.',76,81,82));
  const c27=coilStep('מה מציבים עבור מעגל 2?',
    'לפי השורה השנייה יש כאן כבל באורך 14 ק״מ ואין קטע עילי. מציבים 0.18 מיקרו־פאראד לק״מ, כי ההמרה לפאראד כבר כלולה בנוסחה.',83,84);
  const own7=coilStep('איך מתקבל זרם הטעינה?',
    'המתח הוא בין שני מופעים, והנוסחה כוללת את החלוקה בשורש שלוש. הכפל באורך מופיע פעם אחת.',85,86);
  const ownFault7=coilStep('מהי תרומת הקיבול של המעגל הזה בתקלה?',
    'כמו לכל הרשת, כופלים בשלוש את זרם הטעינה של מופע אחד במצב התקין. משתמשים הפעם בזרם הטעינה המתייחס רק למעגל 2.',87,88);
  coilProof([83,84,85,86],line7,c27,own7);
  coilProof([88],coilBook,own7,ownFault7);
  const healthy7=coilStep('מהי תרומת המעגלים הבריאים?',
    'לפי חוק הזרמים מפרידים בין מעגל 2 שבו התקלה לבין שני המעגלים האחרים. מחסרים מהתרומה הקיבולית של כלל הרשת את חלקו של מעגל 2.',0,89,90);
  const meter7=coilStep('מדוע הקריאה שונה מהזרם בקשת?',
    'בכניסה למעגל התקול תרומת הקיבול העצמי שלו עוברת דרך שנאי הזרם בשני כיוונים ומתקזזת בסכום המופעים. נשאר ההפרש בין זרם הסליל לתרומת המעגלים הבריאים.',91);
  coilProof([89,90,91],coilBook+' · מאזן זרמים באיור',ownFault7,healthy7,meter7);
  for(const [i,setting,label] of [[92,74,'יתר'],[93,76,'חסר']]){
    coilProof([i],coilBook+' · חוק הזרמים ונתוני מעגל 2',healthy7,meter7,
      coilStep('מהי הקריאה בפיצוי '+label+'?',
        'מציבים את זרם הסליל המתאים לסעיף ג׳. הערך המוחלט נותן את גודל הזרם המסוכם בצד הראשוני. אין נתון על יחס ההשנאה.',setting,i));
  }
  const leak7=coilStep('איך עוברים מרכיבי הזרם לטנגנס?',
    'רכיב הזליגה הפעיל צמוד לזווית ורכיב הטעינה הקיבולי נמצא מולה. מחלקים את גודל הרכיב התגובתי ברכיב הפעיל, וגורם הזרם המשותף מצטמצם.',94,95,96);
  const tangent7=coilStep('מה עושה מקדם ההספק 0.02?',
    'בריקם הזרם מקדים את המתח. לצורך חישוב גדלים לוקחים את גודל הזווית. בוחרים מעלות ומפעילים קוסינוס הפוך ואחר כך טנגנס.',97,98);
  const active7=coilStep('מדוע מחלקים בטנגנס?',
    'כופלים את שני אגפי השוויון בזרם הפעיל ומחלקים בטנגנס. משתמשים בזרם טעינה של מופע אחד בריקם. ככל שרכיב הזליגה קטן ביחס לרכיב הקיבולי, כך מקדם ההספק קרוב יותר לאפס.',86,99,100,101);
  coilProof([94,95,96,97,98],power7+' · רכיבי זרם',leak7,tangent7);
  coilProof([99,100,101],power7+' · רכיבי זרם וזרם הטעינה מעמ׳ 22',leak7,tangent7,active7);
  const share7=coilStep('איך מוצאים זרם לקילומטר אחד?',
    'בהנחת בידוד אחיד ומתח אחיד לאורך הכבל, 14 מקטעים בני קילומטר אחד מספקים 14 נתיבי זליגה שווים במקביל. לכן מחלקים את זרם הזליגה הכולל ב־14.',102,103);
  coilProof([102,103],power7+' · רכיבי זרם וחלוקה בין ענפים מקבילים',leak7,active7,share7);
  const ohm7=coilStep('מדוע משתמשים במתח המופעי?',
    'נגד הבידוד נמצא בין מופע לאדמה. לוקחים את הביטוי הימני בשורת הזרם בפאזה ומציבים את התנגדות הבידוד כעכבת הענף הפעיל. כופלים בהתנגדות ומחלקים בזרם הענף.',104,105,106);
  const megohm7=coilStep('מה מקבלים אחרי הצבה?',
    'מציבים וולטים ואמפר. מחלקים במיליון כדי לקבל מגה־אוהם. הערך מתייחס לקילומטר אחד ולמופע אחד.',107,108);
  coilProof([104,105,106,107,108],voltage7+' · הזרם בפאזה וחוק אוהם',ohm7,share7,megohm7);
  coilProof([109,110],voltage7+' · חוק אוהם והתנגדויות במקביל',ohm7,megohm7,
    coilStep('מה קורה לכבל ארוך יותר?',
      'כל קילומטר נוסף מוסיף נתיב זליגה במקביל למקטעים הקיימים. ההתנגדות הכוללת קטנה ביחס הפוך לאורך. לבידוד אחיד מכפלת ההתנגדות באורך נשמרת.',109,110));

  add([
    [8, r`\alpha=\tan^{-1}\left(\frac{6}{6}\right)=45^\circ`],
    [8, r`r=h\tan\alpha=6\tan(73.9267^\circ)\approx20.82391\,\mathrm m`],
    [8, r`\alpha=\tan^{-1}\left(\frac{r}{h}\right)=\tan^{-1}\left(\frac{\sqrt{9.9704^2+6^2}}{6}\right)`],
    [8, r`\alpha_{\rm far}=\tan^{-1}\left(\frac{\sqrt{29.9112^2+6^2}}{6}\right)\approx78.8733^\circ`]
  ], card(book + "19 · זווית ההארה ומשולש ישר־זווית במבט מהצד",
    step("מאיפה מודדים את הזווית?",
      "מתחילים באנך שיורד מהפנס לקרקע. הגובה צמוד לזווית והמרחק האופקי נמצא מולה. היחס ביניהם הוא טנגנס. הקו האלכסוני הוא מסלול האור." + light,
      r`\tan\alpha=\frac{r}{h}`) +
    step("אם המרחק ידוע, מוצאים זווית",
      "בוחרים במחשבון מעלות ומפעילים טנגנס הפוך. מול העמוד האמצעי שני הניצבים שווים.",
      r`\alpha=\arctan(r/h)`,
      r`\arctan(6/6)=45^\circ`) +
    step("אם הזווית ידועה, מוצאים מרחק",
      "כופלים בגובה. המרחק שמתקבל נמדד על הקרקע מבסיס העמוד לנקודה המוארת.",
      r`r=h\tan\alpha`,
      r`6\tan(73.9267^\circ)\approx20.82\,\mathrm m`)));

  add([
    [8, r`E=\frac{I_\alpha\cos^3\alpha}{h^2}`],
    [8, r`E_{\rm mid}=\frac{3000\cos^3(45^\circ)}{6^2}\approx29.46278\,\mathrm{lx}`],
    [8, r`E_{\rm near}=\frac{I_\alpha\cos^3\alpha}{h^2}`],
    [8, r`E_{\rm near}=\frac{3000\cos^3(62.7236^\circ)}{6^2}\approx8.0209\,\mathrm{lx}`],
    [8, r`E_{\rm far}=\frac{3000\cos^3(78.8733^\circ)}{6^2}\approx0.5989\,\mathrm{lx}`]
  ], card(book + "19 · הארה נקודתית על משטח אופקי",
    step("מאיפה מגיע הקוסינוס הראשון?",
      "ההארה קטנה עם ריבוע המרחק מהפנס. בפגיעה אלכסונית אותו אור מתפרס על שטח גדול יותר, ולכן כופלים גם בקוסינוס זווית הפגיעה. כאן המרחק הוא אורך הקרן." + light,
      r`E=\frac{I_\alpha\cos\alpha}{d^2}`) +
    step("מאיפה מגיעים עוד שניים?",
      "במשולש שבציור, קוסינוס הוא הגובה חלקי אורך הקרן. מבודדים את אורך הקרן ומעלים בריבוע.",
      r`\cos\alpha=h/d\quad\Rightarrow\quad d=h/\cos\alpha`,
      r`\frac1{d^2}=\frac{\cos^2\alpha}{h^2}`) +
    step("מציבים ומחברים חזקות",
      "קוסינוס אחד בא מזווית הפגיעה ושניים מהמרת המרחק לגובה. ישירות מתחת לפנס הזווית אפס וכל גורמי הקוסינוס שווים לאחת.",
      r`E=I_\alpha\cos\alpha\cdot\frac{\cos^2\alpha}{h^2}`,
      r`E=\frac{I_\alpha\cos^3\alpha}{h^2}`)));

  add([
    [8, r`E_A=E_{\rm mid}+2E_{\rm side}`],
    [8, r`E_{\rm side}=\frac{33-29.46278}{2}\approx1.76861\,\mathrm{lx}`]
  ], card("איור שאלה 8, סעיף א׳ · חיבור הארות באותה נקודה וסימטריה",
    step("למה כופלים בשתיים?",
      "שני העמודים הצדדיים נמצאים באותו מרחק מהנקודה מול העמוד האמצעי. הגופים זהים ולכן כל אחד מהם תורם אותה הארה." + plan,
      r`E_A=E_{\rm mid}+E_{\rm side}+E_{\rm side}`) +
    step("כמה לוקס צריך לקבל מצד אחד?",
      "מחסרים מההארה הכוללת הנתונה את התרומה שכבר חישבנו מהאמצע. מחלקים את היתרה בין שני הצדדים.",
      r`2E_{\rm side}=33-29.46278`,
      r`E_{\rm side}\approx1.76861\,\mathrm{lx}`)));

  add([
    [8, r`\cos^3\alpha=\frac{E_{\rm side}\,h^2}{I_\alpha}`],
    [8, r`\cos\alpha=\sqrt[3]{\frac{1.76861\cdot6^2}{3000}}`],
    [8, r`\alpha=\cos^{-1}\left(\sqrt[3]{\frac{1.76861\cdot6^2}{3000}}\right)`]
  ], card(book + "19 · בידוד הזווית מנוסחת ההארה האופקית",
    step("משאירים את החזקה לבד",
      "כופלים בגובה בריבוע כדי לבטל את המכנה. מחלקים בעוצמת האור של גוף אחד. לכן גם ההארה שמציבים היא התרומה של גוף צדדי אחד.",
      r`E_{\rm side}h^2=I_\alpha\cos^3\alpha`,
      r`\cos^3\alpha=\frac{E_{\rm side}h^2}{I_\alpha}`) +
    step("קודם מוציאים שורש שלישי",
      "החזקה חלה על תוצאת הקוסינוס. השורש השלישי מבטל את החזקה ונותן מספר בין אפס לאחת. אפשר גם להעלות בחזקת שליש.",
      r`\cos\alpha=\sqrt[3]{\frac{1.76861\cdot6^2}{3000}}\approx0.27687`) +
    step("עכשיו מוצאים את הזווית",
      "שומרים את התוצאה במחשבון בלי לעגל. במצב מעלות לוחצים על שיפט ואז על קוסינוס ומפעילים על התוצאה. הפעולה מחזירה את הזווית שהקוסינוס שלה הוא המספר שקיבלנו.",
      r`\alpha=\arccos(\mathrm{Ans})\approx73.93^\circ`)));

  add([
    [8, r`r^2=L^2+6^2`],
    [8, r`L=\sqrt{20.82391^2-6^2}\approx19.94\,\mathrm m`]
  ], card("איור שאלה 8, סעיף א׳ · משפט פיתגורס במבט מלמעלה",
    step("איזה מרחק הוא היתר?",
      "כעת כל המשולש על הקרקע. האלכסון מבסיס עמוד צדדי לנקודה מול האמצעי הוא המרחק שכבר מצאנו. הניצבים הם המרווח בין עמודים ורוחב הטיילת. גם גובה הפנס הוא 6 מטר, אבל הוא מחוץ למישור הציור." + plan,
      r`r^2=L^2+6^2`) +
    step("מבודדים את המרווח",
      "מחסרים את ריבוע הרוחב ולוקחים את השורש החיובי כי מחפשים אורך. המרווח קטן מהאלכסון, כצפוי.",
      r`L^2=r^2-6^2`,
      r`L=\sqrt{20.82391^2-6^2}\approx19.94\,\mathrm m`)));

  add([
    [8, r`x=\frac{L}{2}=\frac{19.9408}{2}=9.9704\,\mathrm m`],
    [8, r`r=\sqrt{x^2+6^2}=\sqrt{9.9704^2+6^2}`],
    [8, r`x_{\rm far}=1.5L=29.9112\,\mathrm m`]
  ], card("איור שאלה 8, סעיף ב׳ · חלוקת המרווח ומשפט פיתגורס",
    step("למה חצי מרווח או מרווח וחצי?",
      "הנקודה השנייה נמצאת מול אמצע הרווח בין עמודים 2 ו־3. לאורך השורה עוברים חצי מרווח מכל אחד מהם. מעמוד 1 צריך לעבור עוד מרווח שלם." + plan,
      r`x_{\rm near}=L/2`,
      r`x_{\rm far}=L+L/2=1.5L`) +
    step("מוסיפים את רוחב הטיילת",
      "המרחק לאורך השורה והרוחב מאונכים זה לזה. משתמשים בפיתגורס כדי למצוא את המרחק על הקרקע לכל עמוד. רק אחר כך משתמשים בגובה כדי לחשב זווית.",
      r`r=\sqrt{x^2+6^2}`,
      r`r_{\rm near}=\sqrt{9.9704^2+6^2},\quad r_{\rm far}=\sqrt{29.9112^2+6^2}`)));

  add([
    [8, r`2E_{\rm near}\approx16.04\,\mathrm{lx}`],
    [8, r`E_B=2E_{\rm near}+E_{\rm far}`]
  ], card("איור שאלה 8, סעיף ב׳ · סכום התרומות משלושת הגופים",
    step("סופרים את שני הקרובים",
      "עמודים 2 ו־3 נמצאים באותו מרחק מהנקודה השנייה. כל אחד מוסיף כ־8 לוקס." + plan,
      r`E_2+E_3=2E_{\rm near}\approx16.04\,\mathrm{lx}`) +
    step("מוסיפים את הרחוק פעם אחת",
      "גם האור מעמוד 1 מגיע לנקודה בזווית גדולה יותר. התרומה קטנה, אבל היא חלק מההארה הכוללת לפי שלושת העמודים באיור.",
      r`E_B=2E_{\rm near}+E_{\rm far}`,
      r`E_B\approx2\cdot8.0209+0.5989\approx16.64\,\mathrm{lx}`)));

  add([
    [8, r`\Phi=I\,\Omega=3000\cdot2\pi\approx18849.56\,\mathrm{lm}`],
    [8, r`P=\frac{\Phi}{\eta_v}=\frac{18849.56}{125}\approx150.80\,\mathrm W`]
  ], card(book + "19 · עוצמת אור, שטף אור ותפוקה אורית",
    step("מדוע כופלים בשני פאי?",
      "קנדלה היא לומן לסטרדיאן. כדור שלם מקיף זווית מרחבית של ארבעה פאי סטרדיאן. כאן מניחים עוצמה אחידה בחצי הכדור התחתון, ולכן מכפילים במחצית הזווית המלאה.",
      r`I=\Phi/\Omega,\qquad\Omega=2\pi\,\mathrm{sr}`,
      r`\Phi=3000\cdot2\pi\approx18849.56\,\mathrm{lm}`) +
    step("כמה ואט דרושים לנורה אחת?",
      "כל ואט נותן 125 לומן לפי הנתון. מחלקים את שטף האור של נורה אחת בתפוקה האורית שלה.",
      r`\eta_v=\Phi/P\quad\Rightarrow\quad P=\Phi/\eta_v`,
      r`P=18849.56/125\approx150.80\,\mathrm W`)));

  add([
    [8, r`I_a=10I_n=10\cdot25=250\,\mathrm A`],
    [8, r`Z_{s,\max}=\frac{U_{\rm ph}}{I_a}=\frac{230}{250}=0.92\,\Omega`],
    [8, r`I_{a,5s}=6.6\cdot25=165\,\mathrm A`],
    [8, r`Z_{s,\max}=\frac{230}{165}\approx1.39\,\Omega`]
  ], card("תקנות החשמל (הארקות ואמצעי הגנה בפני חישמול במתח עד 1000 וולט), תקנה 42 והטבלה בעמ׳ 137–138, תקנה 49 בעמ׳ 141 · אופיין המא״ז לפי ההפניה לחברת החשמל בסוף הסעיף, עמ׳ 3",
    step("למה יש גבול עליון לעכבה?",
      "לפי חוק אוהם, ככל שעכבת לולאת התקלה גדלה, זרם התקלה קטן. דורשים זרם שיספיק לניתוק בזמן הנדרש. כופלים בעכבה ומחלקים בזרם הדרוש לניתוק.",
      r`I_f=\frac{U_{\rm ph}}{Z_s}\ge I_a`,
      r`Z_s\le\frac{U_{\rm ph}}{I_a}`) +
    step("איזה מפסק קובע כאן?",
      "על קו העמודים מגן מא״ז של 25 אמפר באופיין C. המפסק של 63 אמפר נמצא בכניסה. לתקלה בין פאזה לגוף מציבים 230 וולט. בחישוב השמרני משתמשים בקצה העליון של התחום המגנטי, פי עשרה מהזרם הנקוב.",
      r`I_a=10\cdot25=250\,\mathrm A`,
      r`Z_{s,\max}=230/250=0.92\,\Omega`) +
    step("מתי אפשר להציב 6.6?",
      "רק אם אופיין הדגם מבטיח ניתוק בתוך חמש שניות במכפיל הזה. אופיין כזה לא צורף לשאלה. עמודת המא״זים בטבלה בעמ׳ 138 היא לאופיין L. לכן התוצאה הבאה מותנית. בהארקת הגנה בודקים בנפרד גם את האלקטרודה לפי תקנה 49.",
      r`I_{a,5s}=6.6\cdot25=165\,\mathrm A`,
      r`Z_{s,\max}=230/165\approx1.39\,\Omega`)));
  return papers;
}
