import {renderVisual} from './fault-chain-visuals.mjs?v=1';

export const exercises=[{id:'2026-summer-a-3',number:3,name:'קיץ 2026 · מועד א׳ · שאלה 3'}];
const outline=[
  ['start','א','המסלול','איפה הקצר שעליו שואלים?'],
  ['source','א','המקור','איך הופכים זרם נתון לעכבת מקור?'],
  ['ab','א','שני כבלים','מה מתחלק בשניים בדרך ל־B?'],
  ['bc','א','חיבור עכבות','איך מחברים את כל הדרך עד C?'],
  ['current','א','זרם הקצר','כמה זורם בכל גיד של אותו מופע?'],
  ['rule','ב','התקנה','מה בודקים מול כושר ההפסקה?'],
  ['boardA','ב','לוח A','לאילו מפסקים מגיע הקצר הגדול ביותר?'],
  ['boardB','ב','לוח B','אילו עכבות מגבילות קצר ליד B?'],
  ['boardC','ב','לוח C','איך מסכמים את הבדיקה לכל מפסק?'],
  ['ratio','ג','מקדם ההלם','איך קוראים בין שתי עמודות בטבלה?'],
  ['peak','ג','זרם ההלם','איזה זרם מפעיל את כוח השיא?'],
  ['force','ג','הכוח','איזה מרחק מציבים בכל מקום?'],
  ['section','ג','חתך הפס','איזו מידה מעלים בריבוע?'],
  ['stress','ג','כפיפה','האם המאמץ קטן מהמותר גם במתח המרבי?']
];
export const chapters=outline.map(([key,letter,topic,title])=>({
  ...exercises[0],key,letter,title,prefix:letter+'׳ · '+topic,nextLabel:'המשך · '+topic,goal:''
}));
export const checks={
  start:['ליד A מצויר ברק. היכן מבקשים לחשב את הקצר בסעיף א׳?','בפסי A','בפסי C',1,'סוף הסעיף קובע שהקצר בפסי C. הזרם במוצא השנאי הוא נתון שממנו מתחילים.'],
  source:['המתח בזווית אפס והזרם מפגר אחריו. מה סימן זווית העכבה?','חיובי','שלילי',0,'בחילוק מחסרים את זווית המכנה. חיסור של זווית שלילית נותן כאן זווית חיובית.'],
  ab:['כמה גידים של אותו מופע מגיעים במקביל מ־A ל־B?','ארבעה','שניים',1,'יש שני כבלים ובכל אחד גיד אחד למופע שבחרנו. הספרה 4 מתארת את כלל הגידים בכבל.'],
  bc:['כבר מצאנו את העכבה עד B. מה נוסיף לה?','רק את קטע BC','שוב את המקור ואת BC',0,'העכבה עד B כבר כוללת את המקור ואת שני הכבלים השקולים בקטע הראשון.'],
  current:['מה קורה לזרם הקצר כשנוספת עכבת הכבלים בדרך ל־C?','הוא קטן','הוא גדל',0,'המתח נשאר קבוע ובמסלול הזה גודל העכבה גדל. בחילוק נקבל זרם קטן יותר.'],
  rule:['האם מספיק לבדוק את כל המפסקים לפי הקצר בסוף הקו?','כן','לא',1,'קצר קרוב יותר למקור עובר דרך פחות עכבה. כל מפסק נבדק מול הקצר המרבי שיכול לעבור דרכו.'],
  boardA:['קצר מיד אחרי מפסק היציאה מ־A לכיוון B. האם כל הכבל עד B מגביל אותו?','לא','כן',0,'הקצר בתחילת הכבל. הזרם מגיע למפסק לפני שהוא עובר לאורך הכבל.'],
  boardB:['האם מפסק הכניסה ל־B רואה רק חצי מזרם הקצר בלוח?','כן','לא',1,'שני הכבלים מתחברים לפני המפסק. הוא מעביר את סכום הזרמים.'],
  boardC:['איזה ערך משווים לכושר ההפסקה בלוח C?','זרם יעיל מרבי','זרם שיא',0,'את זרם השיא נצטרך לכוח המכני בסעיף ג׳. כאן משווים שני ערכים יעילים.'],
  ratio:['באיזו עכבה משתמשים כדי לבחור מקדם הלם לפסי C?','בכבל BC בלבד','בכל העכבה עד C',1,'על השיא משפיעים ההתנגדות וההיגב בכל הדרך שהזרם עובר בה.'],
  peak:['מה מכניסים לנוסחת הכוח?','זרם ההלם','זרם הקצר המתמיד',0,'הכוח הגדול ביותר קשור לשיא הזרם. מתחשבים גם בשיא הסינוס וגם ברכיב הזמני.'],
  force:['אם נרחיק רק את מרכזי הפסים זה מזה, מה יקרה לכוח?','יגדל','יקטן',1,'מרחק המרכזים נמצא במכנה. הגדלתו מקטינה את הכוח כשיתר הנתונים קבועים.'],
  section:['הפס עומד והכוח פועל לרוחב. מה נכנס בריבוע בנוסחת הפס המאונך?','הרוחב הצר','הגובה',0,'בשרטוט בעמ׳ 14 המידה האופקית מסומנת באות b. בנוסחת ההתקנה המאונכת היא בריבוע.'],
  stress:['אם הזרם גדל פי 1.1 והמידות קבועות, פי כמה גדל המאמץ?','פי 1.1','פי 1.21',1,'הכוח תלוי בריבוע הזרם והמאמץ גדל באותו יחס כמו הכוח.']
};

const t=String.raw;
const scan='מה״ט · שאלון 90624 · עמ׳ 4 · איור 3';
const book=p=>'נוסחאון מה״ט · פברואר 2026 · עמ׳ '+p;
const short=book('11 · זרם קצר תמידי, קצר תלת־מופעי');
const maximum=book('11 · זרם קצר מקסימלי');
const cable=book('9 ו־13 · התנגדות מוליך ועכבת קו הולכה');
const shock=book('13 · זרם הלם וטבלת מקדם הלם');
const bar=book('14 · פסי צבירה');
const law='תקנות החשמל (העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך), התשע״ד–2014 · תקנה 9(ב) · עמ׳ 375 בספר חוק ותקנות החשמל';
const mOhm=t`\,\mathrm{m}\Omega`,kA=t`\,\mathrm{kA}`,stressUnit=t`\,\mathrm{kgf/cm^2}`;
const row=(view,label,note,math=[],source=scan,data)=>({view,label,note,math,source,data});
function finish(rows,summary){
  if(summary) rows.at(-1).result=summary;
  return {rows,reference:''};
}

const compact=s=>s.replaceAll('−','-').replace(/\s/g,'');
const nums=s=>compact(s).match(/\d+(?:\.\d+)?/g).map(Number);
const last=s=>nums(s).at(-1);
const rect=([r,x])=>t`${r}+j${x}`;
const ph=(v,deg)=>t`${v}\angle ${deg}^\circ`;
const line=(part,prefix)=>part.lines.find(s=>s.startsWith(prefix));
const after=(part,prefix,index=1)=>part.lines[part.lines.indexOf(line(part,prefix))+index];

// Use the shared worked expressions and the local-fault table. Keep the
// digits supplied for the peak calculation, even when the display rounds.
export function readChain({א:a,ב:b,ג:c}){
  const u=line(a,'U_f='),[volts,,phase]=nums(u);
  const [[zaPolar,zaRect],[,icPolar]]=a.calc;
  const [z,angle]=nums(zaPolar),za=nums(zaRect);
  const [total,deg]=compact(icPolar).split('∠').map(parseFloat);
  const segments=['AB','BC'].map(key=>{
    const r=line(a,'R_{'+key+'}='),x=line(a,'X_{'+key+'}=');
    const [scale,length,rho,...rest]=nums(r);
    const [area,R]=rest.slice(-2),n=rest.length===3?rest[0]:1,x0=nums(x)[0],X=last(x);
    return {r,x,scale,length,rho,n,area,x0,R,X,extra:[R,X],
      oneR:scale*length/(rho*area),oneX:x0*length};
  });
  const zb=nums(after(a,'Z_B=',2)),zc=nums(after(a,'Z_C=',2));
  const limit=last(b.node.querySelector('summary').textContent);
  const table=[...b.node.querySelectorAll('table tbody')[0].rows].map(tr=>
    [...tr.cells].map(td=>td.textContent.trim()));
  const boards=Object.fromEntries(table.flatMap(([title,value],i)=>{
    if(!title.startsWith('כניסה'))return [];
    const name=title.match(/[ABC]/)[0];
    const [factor,nominal,maximum]=nums(value);
    const end=table.findIndex(([text],j)=>j>i&&text.startsWith('כניסה'));
    return [[name,{name,factor,nominal,maximum,limit,places:table.slice(i,end<0?undefined:end).map(r=>r[0])}]];
  }));
  const ratio=last(line(c,'R_C/')),peakLine=after(c,'I_{sh}='),
    [,k,rms,peak]=nums(peakLine),forceLine=after(c,'F='),
    [,,,l,,d,force]=nums(forceLine),[bWidth,,h]=nums(line(c,'W=').split('=')[2]),
    maxLine=c.lines.at(-1),[sigma,,,actual,allowed]=nums(maxLine);
  return {u,volts,phase,za,z,angle,total,deg,zb,zc,segments,boards,ratio,k,rms,peak,
    peakLine,l,d,force,bWidth,h,maxLine,sigma,actual,allowed};
}

export function lessonRows(chapter,parts){
  const {א:a,ב:b,ג:c}=parts;
  const {u,volts,phase,za,z,angle,total,deg,zb,zc,segments:[ab,bc],boards:{A,B,C},
    ratio,k,rms,peak,peakLine,l,d,force,bWidth,h,maxLine,sigma,actual,allowed}=readChain(parts);
  const sourceI={name:'I(A)',label:A.nominal+' kA',deg:-angle};
  const sourceZ={name:'Z(A)',label:z+' mΩ',deg:angle};
  const addB={name:'B',start:za,extra:ab.extra},addC={name:'C',start:zb,extra:bc.extra};
  const factor=A.factor;
  const split={total,each:+(rms/ab.n).toFixed(2)};
  const atC={name:'I(C)',label:total+' kA',deg};
  const scale={lower:1,upper:1.2,left:1.06,right:1.04,ratio};
  const fraction=(ratio-scale.lower)/(scale.upper-scale.lower);
  const lookup={...scale,k:+(scale.left+fraction*(scale.right-scale.left)).toFixed(3)};
  const g={l,d,force},p={rms,k,peak};
  const compare=(board,explanation)=>{
    const {name,nominal,maximum:value,limit}=board;
    return row('compare','קצר מרבי בלוח '+name,explanation,[
      t`I_{k\max,${name}}=${factor}\cdot ${nominal}\approx ${value}${kA}`,
      t`${limit}${kA}${limit>value?'>':'<'}${value}${kA}`
    ],maximum+' · תקנה 9(ב)',{...board,ceiling:A.maximum});
  };
  const places=(board,note)=>row('scan'+board.name,'מסמנים כל מפסק בלוח '+board.name,
    '<b>'+board.places.join(' · ')+'</b><br>'+note,
    [],scan+' · סעיף ב׳ וטבלת המפסקים בפתרון');
  switch(chapter.key){
    case 'start':return finish([
      row('scanFault','קודם קוראים את סוף סעיף א׳','עקבו באצבע מהשנאי דרך A ו־B עד לפסים האדומים. השאלה מבקשת את הזרם במוליכים בזמן קצר תלת־מופעי מתמיד.'),
      row('scanSource','מה נתון ומה מחפשים?','הזרם הנתון חושב במוצא השנאי במתח הנקוב. בפתרון מניחים שלוח A צמוד אליו כי אין נתון לעכבה ביניהם. נחפש את הזרם בקצה המסלול כשכל מפסקי ההזנה בדרך סגורים.',
        [t`U_n=${volts}\,\mathrm V`,t`I_{kA}=${ph(A.nominal,-angle)}${kA}`,t`I_{kC}=\ ?`]),
      row('bank00','עובדים על מופע אחד','בקצר תלת־מופעי סימטרי שלושת זרמי המופעים שווים בגודלם. לכל מופע יש שני מסלולים בקטע הראשון ואחד בשני. אין זרם חוזר באפס, ולכן לוקחים את האורך בכיוון אחד.',[],short),
      row('bank01','מכינים מקום לשלוש עכבות בדף','עכבה היא היחס בין המתח לזרם. כדי לדעת כמה זרם יזרום עד C נחבר את עכבת המקור ואת העכבה השקולה של כל קטע.',
        [t`Z_C=Z_A+Z_{AB}+Z_{BC}`],cable)
    ],'נתחיל מהעכבה שהייתה במעגל עוד לפני שהוספנו את הכבלים.');
    case 'source':return finish([
      row('phasor','בוחרים את מתח המופע ככיוון האפס','החץ הכחול מייצג את הזרם הנתון במוצא השנאי. סימן המינוס בזווית אומר שהזרם מפגר אחרי המתח.',
        [t`I_{kA}=${ph(A.nominal,-angle)}${kA}`],scan,sourceI),
      row('scanSource','ממתח בין מופעים למתח של מופע','בנוסחאון מציבים מתח קווי עם שורש שלוש במכנה. נחשב בנפרד את מתח המופע שמסומן בפתרון באות U עם אינדקס f.',
        [t`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,t`U_f=\frac{U_n}{\sqrt3}`,u],short),
      row('phasor','מבודדים את העכבה','כופלים את שני האגפים בעכבה ומחלקים בזרם. במחשבון עובדים במצב מרוכבים ובמעלות. וולט חלקי קילו־אמפר נותן מיליאוהם.',
        [t`I_{kA}\cdot Z_A=U_f`,t`Z_A=\frac{U_f}{I_{kA}}`,
          t`Z_A=\frac{${ph(phase,0)}}{${ph(A.nominal,-angle)}}`],short,sourceI),
      row('phasor','למה החץ עכשיו מעל הציר?','מחלקים גדלים ומחסרים זוויות. חיסור של מספר שלילי הופך לחיבור. החץ מראה כעת את העכבה במישור המרוכב.',
        [t`0^\circ-(-${angle}^\circ)=${angle}^\circ`,t`Z_A\approx ${ph(z,angle)}${mOhm}`],short,sourceZ),
      row('phasor','שומרים את התוצאה לחיבור','עברו להצגה מלבנית. בדגמים מתאימים <bdi dir="ltr">SHIFT → 2 → 4 → =</bdi>. האות i במחשבון היא j בפתרון. האיבר הממשי הוא ההתנגדות והאיבר עם j מייצג את ההיגב.',
        [t`Z_A=R_A+jX_A`,t`Z_A\approx ${rect(za)}${mOhm}`],cable,sourceZ)
    ],'שמרו בזיכרון המחשבון את הערך המלא. נשתמש בו בחיבור העכבות.');
    case 'ab':return finish([
      row('scanAB','קוראים את הסימון מבחוץ פנימה','המספר שלפני הסוגריים סופר כבלים. בתוך הסוגריים מופיעים מספר הגידים בכל כבל וחתך של גיד אחד.',
        [t`${ab.n}\times(4\times ${ab.area}\,\mathrm{mm^2}),\quad l=${ab.length}\,\mathrm m`]),
      row('scanMetal','שני נתונים שונים לנחושת ולקו','את ההתנגדות הסגולית ρ מציבים עם אורך במטרים וחתך בממ״ר. ההיגב ליחידת אורך נתון לכל קילומטר. נחשב תחילה גיד אחד.',
        [t`\rho=\frac{1}{${ab.rho}}\frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,t`x_0=${ab.x0}\,\frac{\Omega}{\mathrm{km}}`]),
      row('scanAB','התנגדות של גיד אחד','בנוסחאון A הוא שטח החתך. בפתרון קוראים לו F כדי להבדיל בינו לבין שם הלוח. מציבים את אורך הגיד פעם אחת.',
        [t`R_1=\frac{\rho\cdot l}{A}`,t`R_1=\frac{(1/${ab.rho})\cdot ${ab.length}}{${ab.area}}`,t`R_1\approx ${(ab.oneR/ab.scale).toFixed(8)}\,\Omega`],cable),
      row('bank00','עוברים למיליאוהם','כדי לחבר בהמשך את הכבל לעכבת המקור צריך ששניהם יהיו באותה יחידה. כופלים באלף פעם אחת.',
        [t`1\,\Omega=1000${mOhm}`,t`R_1=\frac{1000\cdot ${ab.length}}{${ab.rho}\cdot ${ab.area}}\approx ${ab.oneR.toFixed(5)}${mOhm}`],cable),
      row('parallel','מחלקים במספר הכבלים הזהים','בין A ל־B אותו מתח על שני המסלולים והזרמים מצטרפים. ההתנגדות השקולה שווה למחצית ההתנגדות של גיד אחד.',
        [t`R_{AB}=\frac{R_1}{${ab.n}}`,ab.r+mOhm],cable,{component:'R',one:+ab.oneR.toFixed(5),pair:ab.R}),
      row('scanMetal','מתאימים גם את יחידת ההיגב','ממירים גם את האוהם במונה וגם את הקילומטר במכנה. לכן הערך המספרי נשאר זהה. כעת נציב את האורך במטרים.',
        [t`${ab.x0}\frac{\Omega}{\mathrm{km}}=${ab.x0}\frac{1000\,\mathrm{m}\Omega}{1000\,\mathrm m}`,t`x_0=${ab.x0}\frac{\mathrm{m}\Omega}{\mathrm m}`],cable),
      row('parallel','גם ההיגב מתחלק בשניים','קודם מחשבים את ההיגב של מסלול אחד. שני מסלולים זהים במקביל מקטינים באותו יחס את שני חלקי העכבה.',
        [t`X_l=x_0\cdot l`,t`X_1=${ab.x0}\cdot ${ab.length}=${+ab.oneX.toFixed(3)}${mOhm}`,t`X_{AB}=\frac{X_1}{${ab.n}}=\frac{${+ab.oneX.toFixed(3)}}{${ab.n}}=${ab.X}${mOhm}`],cable,{component:'X',one:+ab.oneX.toFixed(3),pair:ab.X}),
      row('bank01','עוברים לכבל השקול','כותבים מספר מרוכב אחד לקטע כולו. כבר הבאנו בחשבון את שני הכבלים. מכאן מוסיפים את העכבה הזו פעם אחת.',
        [t`Z_l=R_l+jX_l`,t`Z_{AB}=${rect(ab.extra)}${mOhm}`],cable)
    ],'כעת אפשר לחבר את עכבת המקור עם העכבה השקולה של הקטע הראשון.');
    case 'bc':return finish([
      row('add','עוצרים רגע בלוח B','במחשבון חברו את שני המספרים המרוכבים בסוגריים. החץ הראשון הוא עכבת המקור. מקצהו מוסיפים את עכבת הכבלים עד B.',
        [line(a,'Z_B='),t`(${rect(za)})+(${rect(ab.extra)})`,t`Z_B${after(a,'Z_B=',2)}`],cable,addB),
      row('scanBC','מזהים מה השתנה בכבל הבא','בין B ל־C אין מכפיל חיצוני. יש רק כבל אחד, ולכן גיד אחד לכל מופע. המספר 4 עדיין מציין את כלל הגידים.',
        [t`n=${bc.n},\quad l=${bc.length}\,\mathrm m,\quad A=${bc.area}\,\mathrm{mm}^2`]),
      row('scanBC','התנגדות הגיד בקטע BC','הגיד קצר יותר אך גם דק יותר. כאן אין מסלול מקביל. המירו את האוהם למיליאוהם כמו בקטע הקודם.',
        [t`R_{BC}=\frac{(1/${bc.rho})\cdot ${bc.length}}{${bc.area}}\,\Omega`,bc.r+mOhm],cable),
      row('scanBC','ההיגב ועכבת הקטע','משתמשים בהיגב למטר שכבר המרנו. מכפילים באורך וכותבים את ההיגב ליד j.',
        [t`X_l=x_0\cdot l`,bc.x+mOhm,t`Z_{BC}=${rect(bc.extra)}${mOhm}`],cable),
      row('add','מחברים את הקטע האחרון','החץ הראשון כאן כבר כולל את המקור ואת AB. הוסיפו לו את BC במחשבון. שמרו את המספר המרוכב גם לסעיף ג׳.',
        [line(a,'Z_C='),t`(${rect(zb)})+(${rect(bc.extra)})`,t`Z_C${after(a,'Z_C=',2)}`],cable,addC)
    ],'יש לנו עכבה עד B ועכבה עד C. לכל נקודת קצר בוחרים את העכבה שמגיעה עד אליה.');
    case 'current':return finish([
      row('scanFault','חוזרים לנקודת הקצר שביקשו','הזרם הנתון בשאלה שייך למוצא השנאי. עכשיו נשתמש בנוסחת הקצר עם מלוא העכבה עד C.',
        [t`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,t`I_{kC}=\frac{${volts}}{\sqrt3\cdot(${rect(zc)})}`],short),
      row('add','כל העכבה בתוך הסוגריים','השתמשו במתח המופע שחישבנו. הקלידו במצב מרוכבים <bdi dir="ltr">'+a.calc[1][0]+'</bdi>. אם שמרתם את העכבה, עדיף להשתמש בערך השמור.',
        [line(a,'I_{kC}='),t`\frac{\mathrm V}{\mathrm{m}\Omega}=\mathrm{kA}`],short,addC),
      row('phasor','קוראים את גודל הזרם','עברו להצגה קוטבית. בדגמים מתאימים <bdi dir="ltr">SHIFT → 2 → 3 → =</bdi>. המספר שמשמאל לזווית הוא עוצמת הזרם המבוקשת. הזווית השלילית מראה פיגור.',
        [t`I_{kC}\approx ${ph(total,deg)}${kA}`,t`${total}${kA}<${A.nominal}${kA}`],short,atC),
      row('split','עוקבים אחרי אותו מופע משמאל לימין','בכל כבל של AB זורמת מחצית מהזרם של אותו מופע. ב־B שני הזרמים מתחברים, ובגיד המופע היחיד של BC זורם הזרם במלואו. אין חלוקה נוספת בשלושה.',
        [t`|I_{AB,1}|=|I_{AB,2}|=\frac{${rms}}{${ab.n}}\approx ${split.each}${kA}`,t`|I_{BC}|=|I_{kC}|\approx ${total}${kA}`],scan+' · סעיף א׳',split)
    ]);

    case 'rule':return finish([
      row('scanLimit','משנים את מקום התקלה','בסעיף א׳ הייתה תקלה אחת ב־C. עכשיו מדמיינים בכל פעם קצר מיד אחרי מפסק אחר, גם ביציאות הצדדיות. הדירוג בשאלה משותף לכולם.',
        [t`${A.limit}${kA}`]),
      row('bank10','קוראים את תקנה 9(ב)','כושר ההפסקה צריך להיות <b>גדול</b> מזרם הקצר המרבי הצפוי לעבור במפסק. הגרף הראשון מציג זרמים במתח נקוב. עוד צריך להתחשב במתח המרבי.',
        [],law),
      row('scanLimit','האם אפשר להסתמך על מפסק במעלה המעגל?','לחריג בתקנה דרושים שני תנאים יחד. מבטח מתאים במעלה המעגל יפעל קודם, והחלש יעמוד בזרם עד אז בלי לגרום נזק. אין בשאלה נתונים שמוכיחים זאת, ולכן בודקים כל מפסק בפני עצמו.',
        [],law+'(1)–(2)'),
      row('bank11','מפעילים את מקדם המתח פעם אחת','בשאלה נתון זרם שחושב לפי מתח נקוב. בנוסחת הזרם המרבי רק המתח במונה גדל. באותה עכבה אפשר לכן לכפול את גודל הזרם הקודם במקדם המתח.',
        [t`I_{k\max}=\frac{${factor}\cdot U_n}{\sqrt3\cdot Z_k}`,t`|I_{k\max}|=${factor}\cdot |I_{K3ph}|`],maximum)
    ],'כושר ההפסקה הוא נתון של הציוד. את הזרם המרבי הצפוי נחשב בנפרד בכל לוח.');
    case 'boardA':return finish([
      row('toggleA','בודקים קצר סמוך למקור','בחרו A באיור. הכבלים המוליכים ללוחות האחרים נמצאים אחרי נקודת הקצר. לפי הנחת ההצמדה לשנאי אפשר להשתמש ישירות בזרם הנתון.',
        [t`|I_{kA}|=${A.nominal}${kA}`],scan+' · מוצא השנאי'),
      compare(A,'כבר במתח הנקוב הזרם גדול מהדירוג. חישוב המקסימום מראה מה נדרש בבדיקה לפי התקנה.'),
      places(A,'בכל אחת מהיציאות ייתכן קצר בצמוד למפסק שלה. אותו דירוג אינו מספיק למפסק הכניסה ולכל ארבע היציאות.')
    ],'בלוח A כל חמשת המפסקים נכשלים בבדיקת כושר ההפסקה העצמאי.');
    case 'boardB':return finish([
      row('toggleB','מזיזים את נקודת הקצר ל־B','עד B הזרם עובר בעכבת המקור ובשני הכבלים המקבילים. בכבל היוצא ל־C הוא עדיין לא עבר. קחו את העכבה ששמרנו ב־B.',
        [t`Z_B=${rect(zb)}${mOhm}`],cable),
      row('add','מוצאים את הזרם במתח נקוב ב־B','חלקו את מתח המופע בכל העכבה שבסוגריים. מהתוצאה המרוכבת לוקחים רק את הגודל להשוואה. שני הכבלים כבר מיוצגים בעכבה השקולה.',
        [t`I_{kB}=\frac{U_n}{\sqrt3\cdot Z_B}`,line(b,'I_{kB}='),line(b,t`\lvert`)],short,addB),
      compare(B,'העכבה הנוספת של AB הקטינה את זרם הקצר. כעת הדירוג הנתון גדול מהזרם המרבי הצפוי.'),
      places(B,'הספרה 4 נראית מעל היציאה לכיוון C. מזהים אותה לפי מקומה בשרטוט. הכניסה ושלוש היציאות עומדות בדרישה.')
    ],'בלוח B בדקנו את ארבעת המפסקים מול הקצר המקומי.');
    case 'boardC':return finish([
      row('toggleC','משתמשים בתוצאה מסעיף א׳','ב־C כל המסלול מגביל את הזרם. קחו את גודל הזרם מסעיף א׳ עם הספרות ששמרתם. זרם הגיד בכבל מקביל יחיד קטן ממנו ואינו מתאים לבדיקה כאן.',
        [t`|I_{kC}|\approx ${C.nominal}${kA}`],short),
      compare(C,'מכפילים את הזרם במתח הנקוב פעם אחת. שומרים את שני הערכים להמשך בדיקת הפסים.'),
      places(C,'המפסק בכניסה ושלוש היציאות עומדים בבדיקה. כל יציאה נבדקת לתקלה ממש אחריה גם אם היא לא השתתפה בקצר של סעיף א׳.'),
      row('bank11','מסכמים לפי מיקום','השוו כל עמודה לקו הדירוג. ליד A העכבה קטנה ולכן הקצר גדול במיוחד. עד B ועד C נוספות עכבות והזרם קטן. ציינו בתשובה גם את מספר התקנה.',
        [t`A:\quad ${A.maximum}>${A.limit}${kA}`,t`B:\quad ${B.maximum}<${B.limit}${kA}`,t`C:\quad ${C.maximum}<${C.limit}${kA}`],law)
    ]);
    case 'ratio':return finish([
      row('add','בוחרים את העכבה במקום הפסים','פסי הצבירה נמצאים ב־C. מהמספר המרוכב השמור קוראים את R משמאל לסימן החיבור ואת X כמקדם של j. היחידות זהות ולכן היחס חסר יחידות.',
        [t`Z_C=${rect(zc)}${mOhm}`],cable,addC),
      row('ratio','קוראים את השורה העליונה','בטבלה בתחתית עמ׳ 13 מחלקים התנגדות בהיגב, בסדר הזה. מצאו את שני הערכים שסוגרים על התוצאה.',
        [line(c,'R_C/'),t`${scale.lower}<${ratio}<${scale.upper}`],shock,{...lookup,stage:'bracket'}),
      row('ratio','יורדים לאותה עמודה בשורה התחתונה','מתחת ל־1 קוראים 1.06 ומתחת ל־1.2 קוראים 1.04. אנחנו קרובים מאוד לעמודה השנייה. נחשב איזה חלק מהמרווח עברנו.',
        [t`\frac{${ratio}-1}{1.2-1}\approx ${+fraction.toFixed(2)}`],shock,{...lookup,stage:'bracket'}),
      row('ratio','עוברים את אותו חלק גם בשורת המקדם','המקדם יורד, לכן ההפרש בסוגריים שלילי. בפתרון מעגלים את התוצאה כלפי מעלה למאית כדי להחמיר מעט בבדיקת הכוח. זו בחירת עיגול.',
        [t`K_{sh}\approx 1.06+${+fraction.toFixed(2)}\cdot(1.04-1.06)`,t`K_{sh}\approx ${lookup.k}\quad\Longrightarrow\quad ${k}`],shock+' · אינטרפולציה ועיגול לפי הפתרון',{...lookup,stage:'interpolate'})
    ],'המקדם שמציבים בחישוב ההלם הוא '+k+'. אין להחליף אותו במקדם המתח.');
    case 'peak':return finish([
      row('scanBars','עוברים מהפסקת הזרם לכוח על הפסים','בסעיף הזה בודקים אם הפסים יתכופפו מעבר למותר. הרגע הקריטי הוא שיא הזרם בתחילת הקצר. נתחיל באותו קצר ב־C שחישבנו בסעיף א׳.',[],scan+' · סעיף ג׳'),
      row('phasor','חוזרים לערך היעיל','בגרף הזרם בעמ׳ 11 רואים שרכיב זמני מצטרף לסינוס. תחילה ממירים את הערך היעיל לשיא הסינוס. לחישוב הגודל אין צורך בזווית.',
        [t`|I_{kC}|\approx ${rms}${kA}`,t`\sqrt2\cdot ${rms}\approx ${(Math.SQRT2*rms).toFixed(2)}${kA}`],book('11 · רכיב מחזורי ורכיב ישר זמני'),atC),
      row('peak','מוסיפים את השפעת הרכיב הזמני','בנוסחאון הזרם הכולל מסומן באות K עם Σ. בשאלה אין תרומת מנועים נוספת. כופלים בשורש שתיים ובמקדם ההלם. בסימון המקוצר של הפתרון שיא זה נקרא <bdi>I<sub>sh</sub></bdi>.',
        [t`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,t`I_{K\Sigma}=|I_{kC}|`,t`I_{sh}${peakLine}`],shock,p),
      row('peak','שומרים גם את השיא במתח המרבי','אותה עכבה ואותו מקדם הלם. מגדילים את השיא הנקוב פעם אחת לפי מקדם המתח. אם מתחילים מהזרם המרבי של סעיף ב׳, מקדם המתח כבר כלול בו.',
        [t`I_{sh,\max}=${factor}\cdot I_{sh}`,t`I_{sh,\max}\approx ${factor}\cdot ${peak}\approx ${(factor*k*Math.SQRT2*rms).toFixed(2)}${kA}`],book('11 ו־13 · מקדם מתח וזרם הלם'),{...p,rms:C.maximum,peak:+(factor*k*Math.SQRT2*rms).toFixed(2)})
    ],'נחשב תחילה עם השיא במתח הנקוב, ובסוף נבדוק את המאמץ גם במתח המרבי.');
    case 'force':return finish([
      row('bank30','המרחק לרוחב בין פסים','במבט על החתכים מודדים ממרכז פס אחד למרכז הפס הסמוך. המרווח הזה מסומן d ונמצא במכנה.',
        [t`d=${d}\,\mathrm{cm}`],bar+' · שיטות התקנה'),
      row('bank31','המרחק לאורך אותו פס','שני מבודדים תומכים בפס. האורך החופשי ביניהם מסומן באות הקטנה l. ככל שהקטע ארוך יותר פועל עליו כוח כולל גדול יותר.',
        [t`l=${l}\,\mathrm{cm}`],bar+' · מרחק בין מבודדים'),
      row('toggleLength','מחליפים בין שני המבטים','עברו מ״לאורך הפס״ ל״חתך״ וחזרה. בכל מבט מצאו את המרחק המתאים. בנוסחה הזו F מסמן כוח, ובסעיף א׳ אותה אות שימשה בפתרון לשטח חתך.',
        [t`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot 100}`],bar+' · כוח על הפס'),
      row('force','מציבים שיא בקילו־אמפר ומידות בס״מ','מציבים את זרם ההלם במתח הנקוב, מעלים רק אותו בריבוע ומשאירים את 100 במכנה. היחידה המתקבלת היא קילוגרם־כוח. שמרו את התוצאה המלאה במחשבון.',
        [t`F_{3ph}=\frac{1.76\cdot ${peak}^2\cdot ${l}}{${d}\cdot 100}`,t`F_{3ph}\approx ${force}\,\mathrm{kgf}`],bar+' · כוח בין שתי תמיכות',g)
    ],'מצאנו כוח. כדי לדעת אם הפס מתאים צריך להביא בחשבון גם את צורת החתך.');
    case 'section':return finish([
      row('scanBars','מתרגמים את מידות הפס לסנטימטרים','בפתרון מפרשים את מידות החתך כמילימטרים. הפס מותקן במאונך. המידה הארוכה היא גובה h והקצרה היא רוחב b. מחלקים כל מידה בעשר.',
        [t`h=\frac{${10*h}}{10}=${h}\,\mathrm{cm}`,t`b=\frac{${10*bWidth}}{10}=${bWidth}\,\mathrm{cm}`],scan+' · סעיף ג׳'),
      row('toggleCross','מסתכלים בכיוון הכוח','עברו למבט ״חתך״. הכוח פועל אופקית על הפס העומד. לפי השרטוט בעמ׳ 14 המידה האופקית b נכנסת בריבוע. W נקרא מומנט ההתנגדות של החתך ומבטא את התנגדותו לכפיפה.',
        [t`W=\frac{b^2\cdot h}{6}`],bar+' · התקנה במצב מאונך'),
      row('bank21','להמחשה בלבד, מה יקרה אם נשכיב את הפס?','כשהפס שוכב המידה הארוכה היא בכיוון הכוח. שטח החתך נשאר זהה, אך מומנט ההתנגדות גדל. זו הסיבה שכיוון ההתקנה משנה את התשובה.',
        [t`W_{\mathrm{horizontal}}=\frac{h^2\cdot b}{6}=\frac{${h}^2\cdot ${bWidth}}{6}=${h*h*bWidth/6}\,\mathrm{cm^3}`],bar+' · השוואה להתקנה במצב מאוזן'),
      row('bank20','חוזרים למצב המבוקש בשאלה','הפס עומד. מציבים את הרוחב הצר בריבוע ואת הגובה בחזקה ראשונה. התוצאה בסמ״ק כי כפלנו שלוש מידות אורך.',
        [line(c,'W=')],bar+' · התקנה במצב מאונך')
    ],'לחישוב הכפיפה משתמשים בחתך המאונך שבשאלה.');
    case 'stress':return finish([
      row('scanStress','מזהים את הערך המותר','המספר בשאלה הוא גבול המאמץ לנחושת בתרגיל. נשווה אליו את מאמץ הכפיפה המחושב. בפתרון מציינים במפורש קילוגרם־כוח לסמ״ר.',
        [t`\sigma_{\max}=${allowed}${stressUnit}`],scan+' · סעיף ג׳'),
      row('force','מכוח למאמץ כפיפה','כופלים את הכוח במרחק בין המבודדים ומחלקים ב־12 ובמומנט ההתנגדות. האורך מופיע שוב כי כוח על קטע ארוך יותר גם מכופף אותו יותר. הערכים בהצבה מוצגים בעיגול.',
        [t`\sigma=\frac{F\cdot l}{12\cdot W}`,t`\sigma=${line(c,t`\sigma=`).split('=').at(-1)}`,t`\sigma\approx ${sigma}${stressUnit}`],bar+' · מאמץ כפיפה',g),
      row('bank32','בודקים גם את המתח המרבי','התחלנו מהזרם במתח הנקוב. הכוח תלוי בריבוע זרם ההלם ולכן המאמץ גדל פי ריבוע מקדם המתח. אם כבר הצבתם בנוסחת הכוח את השיא המרבי, דלגו על ההכפלה הזו.',
        [t`\sigma_{1.1U_n}=\sigma_{U_n}\cdot ${factor}^2`,maxLine],book('11 ו־14 · בדיקת כפיפה במתח מרבי')),
      row('stress','משווים באותן יחידות','גם במתח המרבי המאמץ המחושב קטן מהמותר. הפסים עומדים בבדיקת הכפיפה. לבדיקת התחממות בזמן קצר נדרש גם זמן ניתוק המבטח, שאינו נתון בשאלה.',
        [t`${actual}${stressUnit}<${allowed}${stressUnit}`],bar+' · כפיפה לעומת עמידות תרמית',{actual,limit:allowed})
    ]);
    default:throw Error('Unknown fault chain chapter');
  }
}

export async function openFaultChainLesson(article,launch,tex,setupDiagramViews){
  if(!article.isConnected||article.dataset.examQuestion!==exercises[0].id)return;
  const {openGuidedLesson}=await import('./neutral-intro.mjs?v=star1');
  return openGuidedLesson(article,launch,tex,new Map(),setupDiagramViews,{
    exercises,chapters,checks,lessonRows,renderVisual,questionNumber:exercises[0].number,
    className:'energy lighting fault-chain-lesson'
  });
}
