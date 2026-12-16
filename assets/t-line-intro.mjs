import {tLinePrecision as digits} from './formula-summer-a-2026-networks.mjs?v=tline1';
import {renderVisual} from './t-line-visuals.mjs?v=1';

export const exercises=[{id:'2026-summer-a-4',number:4,name:'קיץ 2026 · מועד א׳ · שאלה 4'}];
const outline=[
  ['start','א','קריאת השאלה','מה ידוע בכל צד של הכבל?'],
  ['series','א','העכבה','למה מציבים פעם 15 ופעם 15,000?'],
  ['center','א','הקבל','מה מסמנים במרכז מעגל T?'],
  ['load','ב','העומס','איך מקבלים זרם עם גודל וזווית?'],
  ['right','ב','חצי ימני','למה מוסיפים את מפל המתח?'],
  ['cap','ב','זרם הקבל','מאיזה מתח מחשבים את זרם הקבל?'],
  ['junction','ב','חיבור זרמים','איך חיבור זרם יכול להקטין את הגודל?'],
  ['left','ב','חצי שמאלי','מה המתח בתחילת הקו?'],
  ['factor','ב','מקדם הספק','איזו זווית מכניסים לקוסינוס?'],
  ['origin','ג','הייחוס','מה קורה ל־30 מעלות במעבר למתח קווי?'],
  ['drawing','ג','השרטוט','איך משרטטים את דיאגרמת המתחים על הדף?'],
  ['power','ד','הספק מדומה','איזה מתח ואיזה זרם לוקחים להספק המקור?'],
  ['balance','ד','בדיקת היגיון','אם העומס צורך 10 מגוואט, מה מספק המקור?']
];
export const chapters=outline.map(([key,letter,topic,title])=>({
  ...exercises[0],key,letter,title,prefix:letter+'׳ · '+topic,nextLabel:'המשך · '+topic,goal:''
}));
export const checks={
  start:['איפה נתון מתח של 22 קילו־וולט?','בתחילת הקו','בעומס',1,'בסעיף ג׳ כתוב במפורש שזה מתח העומס. בסעיף ב׳ מבקשים למצוא את מתח תחילת הקו.'],
  series:['המוליכות נתונה במטרים. איזה אורך נציב בנוסחת ההתנגדות?','15,000 מטר','15 מטר',0,'בכל קילומטר אלף מטר. את נתוני ההיגב והקיבול לקילומטר נכפיל באורך בקילומטרים.'],
  center:['כמה מהקיבול הכולל שייך לענף האמצעי במודל T?','חצי','הכול',1,'כל הקיבול מרוכז בענף יחיד. רק העכבה שבטור מתחלקת לשני חצאים.'],
  load:['בחישוב זרם הקו עם שורש שלוש במכנה, איזה מתח מציבים?','קווי','מופעי',0,'ההספק שנמסר הוא של כל שלושת המופעים. בנוסחה הזו מציבים את המתח בין שני מופעים.'],
  right:['הולכים מהעומס נגד חץ הזרם. מה עושים למפל המתח?','מחסרים','מוסיפים',1,'המפל בכיוון הזרם שווה למתח האמצע פחות מתח העומס. בידוד מתח האמצע נותן חיבור.'],
  cap:['איזה מתח נמצא ישירות על הקבל?','מתח המופע באמצע','מתח המופע בעומס',0,'הקבל מחובר בין נקודת האמצע לנקודת הייחוס. בין האמצע לעומס נמצא חצי מעכבת הקו.'],
  junction:['שני זרמי הענפים בכיוונים זוויתיים שונים. מה מחברים?','את הגדלים בלבד','את הווקטורים',1,'הכיוון קובע אם רכיב אחד מחזק את השני או מקזז אותו. במחשבון מחברים את שני המספרים המרוכבים.'],
  left:['העכבות בשני חצאי הקו זהות. האם גם מפלי המתח בהכרח זהים?','כן','לא',1,'במרכז מסתעף זרם אל הקבל. כל עכבה מוכפלת בזרם שעובר בה.'],
  factor:['בין אילו שני חצים מודדים את זווית ההספק במקור?','מתח וזרם במקור','מתח בעומס וזרם במקור',0,'מודדים את הזווית בין מתח המופע לזרם של אותו מופע באותה נקודה.'],
  origin:['כשמסובבים את שני וקטורי המתח יחד, מה קורה לזווית ביניהם?','גדלה ב־30°','נשמרת',1,'שתי הזוויות משתנות באותו גודל ובאותו כיוון. ההפרש ביניהן נשאר קבוע.'],
  drawing:['מאיפה מתחילים לצייר את המפל הראשון?','מקצה מתח העומס','מהראשית',0,'מחברים וקטורים ראש לזנב. רק החץ המסכם של מתח המקור יתחיל שוב בראשית.'],
  power:['צריך להכפיל במקדם ההספק כדי לקבל הספק מדומה?','כן','לא',1,'מכפלת המתח הקווי, זרם הקו ושורש שלוש כבר נותנת את גודל ההספק המדומה. כפל נוסף בקוסינוס היה נותן הספק פעיל.'],
  balance:['מה צפוי להספק הפעיל של המקור בכבל עם התנגדות?','גדול מהספק העומס','שווה להספק העומס',0,'המקור מספק גם את האנרגיה שהופכת לחום במוליכים. הקבל האידאלי אינו צורך הספק פעיל.']
};
const scan='מה״ט · שאלון 90624 · עמ׳ 5 · שאלה 4';
const book=p=>'נוסחאון מה״ט · פברואר 2026 · עמ׳ '+p;
const model=book('23 · סעיף 9.1, מעגל תמורה T משמאל');
const cable=book('9, 13 ו־23 · התנגדות ועכבת קו למופע');
const phase=book('3 · מתחי מופע ומתחים שלובים');
const amps=book('6 ו־20 · זרם ברשת תלת־מופעית, סעיף 7');
const shunt=book('22–23 · מוליכות קיבולית וזרם הקבל');
const power=book('4, 6 ו־20 · הספק תלת־מופעי');
const t=String.raw;
const row=(view,label,note,math=[],source=scan,data)=>({view,label,note,math,source,data});
function finish(rows,summary){
  // When a section finishes, the player appends its shared bank result.
  if(summary)rows.at(-1).result=summary;
  return {rows,reference:''};
}
const numbers=s=>s.match(/\d+(?:\.\d+)?/g).map(Number);
const last=s=>numbers(s).at(-1);
const compact=s=>s.replaceAll('−','-').replace(/\s/g,'');
const ph=(v,deg)=>t`${v}\angle ${deg}^\circ`;
const polar=s=>compact(s).split('∠').map(parseFloat);
const rect=([r,x])=>r+(x<0?'-j':'+j')+Math.abs(x);
const ang=([r,x])=>Math.atan2(x,r)*180/Math.PI;
const mag=v=>Math.hypot(...v);
const line=(part,prefix,n=0)=>{
  const i=part.lines.findIndex(x=>x.startsWith(prefix));
  if(i<0||!part.lines[i+n])throw Error('Missing T-line expression '+prefix);
  return part.lines[i+n];
};
// A later correction in the worked answer wins if the extra digits no longer agree.
const precise=(shown,value,n=2)=>Number(value.toFixed(n))===Math.abs(shown)?Math.sign(shown)*value:shown;
function pair(s,values,n){
  const [,real,sign,imag]=compact(s).match(/(-?\d+(?:\.\d+)?)([+-])j?(\d+(?:\.\d+)?)/);
  return [precise(+real,values[0],n),precise(Number(sign+imag),values[1],n)];
}
export function readTLine({א:a,ב:b,ג:c,ד:d}){
  const [metres,gamma,area,shownR]=numbers(line(a,'R='));
  const [km,x0,x]=numbers(line(a,'X=')),[,c0,cap]=numbers(line(a,'C='));
  const [shownHalf,xh]=numbers(line(a,'Z_h=',1));
  const [,freq]=numbers(line(a,'Y=',1));
  const y=precise(last(line(a,'Y=',2)),digits.y,8);
  const r=precise(shownR,digits.r,3),rh=precise(shownHalf,digits.rh,5);
  const vr=precise(last(line(b,'V_r=')),digits.vr,2);
  const volts=numbers(line(b,'V_r='))[0],kv=numbers(line(c,'U_r='))[0];
  const mw=numbers(line(b,t`\lvert I_r`,1))[0],pf=numbers(line(b,t`\varphi_r=`)).at(-2);
  const [[irPolar,irRect],[isRect,isPolar],[vsRect,vsPolar]]=b.calc;
  const ir=pair(irRect,digits.ir),is=pair(isRect,digits.is),vs=pair(vsRect,digits.vs);
  const dr=pair(line(b,'Z_h I_r=',2),digits.dr),vm=pair(line(b,'Z_h I_r=',4),digits.vm);
  const ic=pair(line(b,'I_c=',2),digits.ic),ds=pair(line(b,'Z_h I_s=',2),digits.ds);
  const [uLag,uDeg]=numbers(line(c,'U_s=',2));
  const right=pair(line(c,t`\Delta U_r`,1),digits.urDrop,3);
  const left=pair(line(c,t`\Delta U_s`,1),digits.usDrop,3);
  const us=pair(line(c,'U_s=',1),digits.us,3);
  const [p,q]=numbers(line(d,t`\underline S_s`,3)),s=last(line(d,'S_s=',2));
  const [lead,leadI]=numbers(line(b,'I_r=',4));
  const altPF=last(line(b,t`\cos(`)),altS=last(line(b,t`\lvert S_s`));
  const loss=last(line(d,'P_{loss}',2))/1000;
  const apparent=precise(s,mag([precise(p,digits.s[0],3),precise(q,digits.s[1],3)]));
  return {metres,gamma,area,r,rh,xh,km,x0,x,c0,cap,freq,y,vr,volts,kv,mw,pf,ir,is,vs,dr,vm,ic,ds,
    irPolar:polar(irPolar),isPolar:polar(isPolar),vsPolar:polar(vsPolar),
    uLag,uDeg,right,left,us,p,q,s,lead,leadI,altPF,altS,loss,apparent};
}

export function lessonRows(chapter,parts){
  const {א:a,ב:b,ג:c,ד:d}=parts;
  const {metres,gamma,area,r,rh,xh,km,x0,x,c0,cap,freq,y,vr,volts,kv,mw,pf,ir,is,vs,dr,vm,ic,ds,
    irPolar,isPolar,vsPolar,uLag,uDeg,right,left,us,p,q,s,lead,leadI,altPF,altS,loss,apparent}=readTLine(parts);
  const series=stage=>({stage,r,x,c:cap,y});
  const phaseV={name:'Vr',mag:vr,deg:0,ref:'Vr',unit:'V'};
  const phaseI={name:'Ir',mag:mag(ir),deg:ang(ir),ref:'Vr',unit:'A'};
  const capI={name:'Ic',mag:mag(ic),deg:ang(vm)+90,ref:'Vm',refDeg:ang(vm),unit:'A'};
  const sourceI={name:'Is',mag:mag(is),deg:ang(is),ref:'Vr',unit:'A'};
  const sourceV={name:'Vs',mag:mag(vs),deg:ang(vs),ref:'Vr',refMag:vr,unit:'V'};
  const incR=stage=>({name:'Vm',start:[vr,0],extra:dr,unit:'V',stage});
  const incS=stage=>({name:'Vs',start:vm,extra:ds,unit:'V',stage});
  const currents=stage=>({name:'Is',start:ir,extra:ic,unit:'A',stage});
  const picture=stage=>({r:kv,right,left,stage});
  const triangle=stage=>({p,q,s,stage});
  const delta=ang(us);
  const ratio=1/2; // Example graph-paper scale in centimetres per kV.
  const branch=key=>line(b,key);
  const rotate=stage=>({stage,deg:delta,ratio:mag(vs)/vr});
  switch(chapter.key){
    case 'start':return finish([
      row('scanDemand','מקיפים את שלושת נתוני העומס','סמנו על הדף את ההספק הפעיל הכולל, את המתח הקווי ואת מקדם ההספק. שלושתם מתארים את קצה הכבל שמקבל את ההספק.',
        [t`P_r=${mw}\,\mathrm{MW},\quad U_r=${kv}\,\mathrm{kV}`,t`\cos\varphi_r=${pf}`]),
      row('scanOrigin','מוצאים בסעיף ג׳ את הרמז לסעיף ב׳','בסוגריים בסעיף ג׳ כתוב במפורש ״עומס״. לכן מציבים את המתח הנתון בצד המקבל. בהמשך נצטרך למצוא את המתח שהמקור מספק כדי לקבל אותו בקצה הכבל.',
        [line(c,'U_r=')]),
      row('scanTask','מה צריך להופיע בשרטוט?','בסעיף א׳ מבקשים מעגל תמורה עם ערכים. נצייר מופע אחד ברשת סימטרית. צריך לחשב את ההתנגדות R, ההיגב X והקיבול C של אותו מופע לכל אורך הכבל.'),
      row('bank00','מבט מקדים על הכבל','בכל קטע קטן של הכבל יש עכבה לאורך המוליך וקיבול כלפי נקודת הייחוס. החלוקה באיור נועדה להמחיש את הפיזור. את ערך הקיבול שמופיע בתחתית נחשב בהמשך.',[],model),
      row('bank01','מכינים שרטוט ריק במחברת','סמנו משמאל את המקור s, מימין את העומס r וביניהם את נקודת האמצע m. ציירו עכבה מכל צד וקבל שיורד מהאמצע לנקודת הייחוס. החיבור נראה כמו האות T.',
        [],model)
    ],'ברגע שנמלא את הערכים, נוכל להתחיל לחשב מהצד הימני של השרטוט.');
    case 'series':return finish([
      row('scanLength','רושמים את אותו אורך בשתי יחידות','האורך שייך לכל הקו. נשתמש במטרים למוליכות הנתונה ובקילומטרים לנתונים שמופיעים ליחידת קילומטר.',
        [t`l=${km}\,\mathrm{km}`,t`l=${km}\cdot 1000=${metres}\,\mathrm m`]),
      row('scanMaterial','מבחינים בין מוליכות להתנגדות סגולית','השאלה מציינת פלדה ונותנת מוליכות γ במפורש. נשתמש בערך המספרי שניתן. בנוסחאון מופיעה ההתנגדות הסגולית ρ, שהיא ההופכי של המוליכות.',
        [t`\gamma=${gamma}\,\frac{\mathrm m}{\Omega\cdot\mathrm{mm^2}}`,t`\rho=\frac{1}{\gamma}=\frac{1}{${gamma}}\,\frac{\Omega\cdot\mathrm{mm^2}}{\mathrm m}`],book('6 ו־9 · התנגדות סגולית והתנגדות מוליך')),
      row('series','מחשבים התנגדות לכל האורך','האות A בנוסחאון והאות F בפתרון מסמנות כאן את שטח החתך של גיד אחד בממ״ר. מציבים מטרים כדי שיחידות האורך יצטמצמו.',
        [t`R=\frac{\rho\cdot l}{A}`,line(a,'R='),t`R\approx ${r}\,\Omega`],cable,series('r')),
      row('scanX','עוברים להיגב','לכל קילומטר יש היגב נתון. האינדקס אפס מסמן ערך ליחידת אורך. כופלים במספר הקילומטרים.',
        [t`x_0=${x0}\,\frac{\Omega}{\mathrm{km}}`,t`X_l=x_0\cdot l`,line(a,'X=')],cable),
      row('series','מחברים התנגדות והיגב לעכבה','כותבים את ההיגב עם j חיובי כי הוא השראי. במחשבון מרוכבים מסמנים את אותה יחידה מדומה באות i. שמרו את המספר המרוכב במלוא הדיוק.',
        [t`Z_l=R_l+jX_l`,t`Z_l\approx(${r}+j${x})\,\Omega`],cable,series('x')),
      row('series','מחלקים כל רכיב בשניים','בשרטוט בעמ׳ 23 מופיעה אותה עכבה בכל צד. הסימון h בפתרון מציין חצי קו. מחלקים גם את החלק הממשי וגם את המדומה.',
        [t`Z_h=\frac{R}{2}+j\frac{X}{2}`,t`R_h=\frac{${r}}{2}\approx ${rh}\,\Omega`,t`X_h=\frac{${x}}{2}=${xh}\,\Omega`,t`Z_h${line(a,'Z_h=',1)}`],model,series('split'))
    ],'כתבו את העכבה שקיבלתם פעם אחת בכל צד של נקודת האמצע.');
    case 'center':return finish([
      row('scanC','מאתרים את הקיבול לכל קילומטר','הקיבול נתון במיקרופאראד לקילומטר. כופלים אותו במספר הקילומטרים כדי לקבל את הקיבול למופע אחד.',
        [t`C_0=${c0}\,\frac{\mu\mathrm F}{\mathrm{km}}`,t`C=C_0\cdot L`,line(a,'C=')],model),
      row('series','מסמנים את הקבל האחד','כל הקיבול מתחבר בנקודת m. כתבו ליד הקבל את הערך המלא. הקו התחתון מסמן את נקודת האפס שלפיה מודדים את מתח המופע.',
        [t`C=${cap}\,\mu\mathrm F`],model,series('c')),
      row('series','ממירים לפאראד','כדי להשתמש בתדר בהרץ ממירים את הקיבול ליחידות בסיס. הקידומת מיקרו פירושה מיליונית.',
        [t`1\,\mu\mathrm F=10^{-6}\,\mathrm F`,t`C=${cap}\cdot10^{-6}\,\mathrm F`],shunt,series('c')),
      row('bank11','איך נחשב בהמשך את הזרם בקבל?','בעמ׳ 22 מופיע B, הרכיב הקיבולי של המוליכות. בפתרון נשתמש במוליכות מרוכבת Y. הכפל ב־j מבטא שהזרם מקדים את המתח על הקבל ברבע מחזור.',
        [t`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,t`\omega=2\pi f,\qquad Y=jB`,line(a,'Y=')],shunt),
      row('series','מפרידים בין נתון להנחה','התדר חסר בשאלה. לפי ההנחה בפתרון המשותף נשתמש ב־<bdi>'+freq+' Hz</bdi>. יחידת המוליכות היא סימנס. שמרו את Y כדי לכפול אותו בהמשך במתח האמצע.',
        [line(a,'Y='),line(a,'Y=',1),line(a,'Y=',2)],shunt,series('y')),
      row('toggleRight','בודקים את השרטוט שהכנתם','השוו לאיור המלא. שתי העכבות צריכות להיות זהות, והקבל מחובר ביניהן. לחצו על שלושת המצבים כדי לראות היכן נשתמש בכל אחד מהזרמים.',
        [],model)
    ]);
    case 'load':return finish([
      row('scanExact','למה עובדים במספרים מרוכבים?','בסעיף ב׳ מבקשים חישוב מדויק לפי מודל T. לאורך הקו משתנים גם גודל המתח וגם הזווית שלו. עבדו במצב מרוכבים ובמעלות. שמרו את התוצאות במחשבון, כי המספרים המוצגים מעוגלים.'),
      row('scanDemand','מכינים את נתוני העומס להצבה','ממירים קילו־וולט לוולט ומגוואט לוואט, כל אחד בנפרד. האינדקס r מציין את הצד המקבל.',
        [t`U_r=${kv}\cdot10^3=${volts}\,\mathrm V`,t`P_r=${mw}\cdot10^6\,\mathrm W`]),
      row('phasor','בוחרים את מתח המופע בעומס כייחוס','U מסמן כאן מתח בין שני מופעים, ו־V מתח של מופע אחד ביחס לנקודת הכוכב. במעגל T למופע נשתמש ב־V. מניחים אותו אופקית בזווית אפס.',
        [t`U_{\mathrm{line}}=\sqrt3\cdot U_{\mathrm{ph}}`,branch('V_r=')],phase,phaseV),
      row('scanDemand','מוצאים את גודל זרם הקו','בעמ׳ 20 מופיע קשר הזרם וההספק עבור עומס מרבי. כאן משתמשים באותו קשר לעומס הנתון. מציבים מתח קווי כי ההספק הוא של שלושת המופעים יחד.',
        [t`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}`,branch(t`\lvert I_r`),line(b,t`\lvert I_r`,1)],amps),
      row('phasor','איך מחליטים על סימן הזווית?','קוסינוס הפוך במעלות נותן את גודל הזווית. השאלה אינה מציינת אם הזרם מפגר או מקדים. לפי הנחת העומס ההשראי הוא מפגר, ולכן חץ הזרם פונה מתחת לציר.',
        [branch(t`\varphi_r=`),t`I_r=${ph(irPolar[0],irPolar[1].toFixed(2))}\,\mathrm A`],book('6 · זרם בהצגה קוטבית'),phaseI),
      row('phasor','עוברים להצגה נוחה לחיבור','בדגמים מתאימים לחצו <bdi dir="ltr">SHIFT → 2 → 4 → =</bdi>. זה אותו זרם בשתי צורות. כאן האינדקס r מציין את זרם העומס כולו, כולל הרכיב הממשי והמדומה.',
        [t`I_r\approx(${rect(ir.map(v=>+v.toFixed(2)))})\,\mathrm A`],book('6 · הצגה מלבנית של זרם'),phaseI)
    ],'שמרו את מתח המופע ואת הזרם המרוכב בעומס. שניהם דרושים כדי להגיע לאמצע.');
    case 'right':return finish([
      row('bank10','מזהים את כיוון הזרם ואת כיוון החישוב','הזרם בחצי הימני נע מ־m אל r. אנחנו יודעים את המתח ב־r ורוצים למצוא אותו ב־m, ולכן מחשבים מימין לשמאל.',[],model),
      row('add','מבודדים את מתח האמצע','לפי חוק אוהם המתח בתחילת החצי הימני פחות המתח בסופו הוא המפל על העכבה. מוסיפים את מתח העומס לשני האגפים.',
        [t`V_m-V_r=Z_h I_r`,branch('V_m=')],model+' · חוק המתחים',incR('base')),
      row('add','מחשבים רק את המפל הימני','במחשבון הכניסו כל מספר מרוכב בסוגריים וכפלו ביניהם. משתמשים בזרם עצמו. הכוכבית של הצמוד תופיע רק בבדיקת ההספק.',
        [branch('Z_h I_r='),line(b,'Z_h I_r=',1),line(b,'Z_h I_r=',2)],model+' · חוק אוהם',incR('offset')),
      row('add','מניחים את חץ המפל בקצה מתח העומס','חברו במחשבון את מתח העומס השמור לתוצאת הכפל. החץ מהראשית לקצה החדש מייצג את מתח האמצע. אם מחברים את הערכים המעוגלים שעל הדף, עלול להיווצר פער של מאית וולט.',
        [t`V_m\approx ${vr}+(${rect(dr)})`,t`V_m\approx(${rect(vm)})\,\mathrm V`],model+' · חיבור וקטורי',incR('sum')),
      row('phasor','עוצרים בנקודת m','כעת אנחנו יודעים מה המתח על הקבל. במחשבון אפשר להציג אותו גם כגודל וזווית. החץ נוטה מעט למעלה, בניגוד למתח העומס האופקי.',
        [t`V_m\approx ${ph(mag(vm).toFixed(2),ang(vm).toFixed(2))}\,\mathrm V`],model,{name:'Vm',mag:mag(vm),deg:ang(vm),unit:'V',ref:'Vr',refMag:vr})
    ],'שמרו את מתח האמצע המרוכב. ממנו נמצא את זרם הקבל, ובהמשך גם את מתח המקור.');
    case 'cap':return finish([
      row('toggleCap','מסתכלים על שני הדקים של הקבל','בחרו ״הקבל״. הדק אחד נמצא באמצע הקו והאחר בקו הייחוס. לכן המתח על הקבל הוא בדיוק מתח המופע שחישבנו בנקודה m.',
        [t`V_C=V_m`],model),
      row('series','מזהים את הנוסחה בעמ׳ 23','בנוסחת גודל הזרם, מתח קווי חלקי שורש שלוש הוא מתח המופע במקום הקבל. כאן זהו גודל מתח האמצע. הקיבול הכולל שהמרנו כבר כולל את האורך ואת ההמרה ממיקרופאראד.',
        [t`I_c=\frac{U}{\sqrt3}\cdot C_0\cdot\omega\cdot10^{-6}\cdot L`,t`|I_c|=|V_m|\cdot\omega C`],shunt,series('y')),
      row('phasor','שומרים גם את הכיוון של זרם הקבל','בכתיב מרוכב הכפל ב־j מסובב ב־90° קדימה ביחס למתח האמצע. לכן זווית הזרם גדולה כאן מעט מ־90° ביחס לציר האופקי.',
        [t`\angle I_c=\angle V_m+90^\circ`,t`\angle I_c\approx ${ang(vm).toFixed(2)}^\circ+90^\circ=${capI.deg.toFixed(2)}^\circ`],shunt,capI),
      row('phasor','כופלים במוליכות ששמרנו','הקלידו את Y כפול כל מתח האמצע בסוגריים. החץ נמצא מעט משמאל לציר האנכי ולכן הרכיב הממשי קטן ושלילי. זו בדיקת סימן טובה.',
        [branch('I_c='),line(b,'I_c=',1),line(b,'I_c=',2)],shunt,capI)
    ],'יש לנו עכשיו שני זרמי ענפים באותו ייחוס. אפשר לחבר אותם.');
    case 'junction':return finish([
      row('bank11','מחפשים את החץ שנכנס לצומת','משמאל נכנס זרם המקור. חלקו ממשיך לעומס והיתר זורם אל הקבל. לפי חוק הזרמים הסכום המרוכב של שני הזרמים היוצאים שווה לזרם הנכנס.',
        [branch('I_s=')],model+' · חוק הזרמים'),
      row('add','מתחילים מחץ זרם העומס','החץ הכחול נוטה למטה בגלל העומס ההשראי. קחו את המספר המרוכב השמור, עם סימן המינוס של הרכיב המדומה.',
        [t`I_r\approx(${rect(ir)})\,\mathrm A`],amps,currents('base')),
      row('add','מוסיפים את חץ הקבל בקצה החץ הכחול','בהגדלה רואים שהקבל מחזיר את קצה החץ כלפי מעלה וקצת שמאלה. במחשבון לחצו על חיבור והוסיפו את זרם הקבל כולו בסוגריים.',
        [branch('I_s='),line(b,'I_s=',1),line(b,'I_s=',2)],model+' · חיבור במחשבון',currents('offset')),
      row('add','מציירים את הסכום מהראשית','החץ האדום מסתיים בקצה חץ הקבל. הוא קצר מעט מחץ העומס כי חלק מהרכיב ההשראי התקזז. החיבור מתבצע עם הערכים השמורים לפני עיגול.',
        [t`I_s${line(b,'I_s=',3)}`],model+' · סכום זרמי הענפים',currents('sum')),
      row('phasor','קוראים את הזרם בתחילת הקו','עברו לקוטבי. בדגמים מתאימים <bdi dir="ltr">SHIFT → 2 → 3 → =</bdi>. הגודל עונה על חלק מסעיף ב׳. הזווית נמדדת כאן ביחס למתח העומס.',
        [t`I_s\approx ${ph(...isPolar)}\,\mathrm A`,t`${isPolar[0]}\,\mathrm A<${irPolar[0]}\,\mathrm A`],book('6 · זרם קווי במרוכבים'),sourceI)
    ],'בחצי השמאלי נשתמש בזרם המקור השמור עם הזווית שלו.');
    case 'left':return finish([
      row('toggleLeft','מתקדמים מנקודת האמצע למקור','בחרו ״אל המקור״. אנחנו שוב הולכים נגד כיוון הזרם. החצי השמאלי נושא את זרם המקור שמצאנו אחרי חיבור הענפים.',
        [branch('V_s=')],model),
      row('add','מתחילים מהמתח שכבר מצאנו באמצע','העכבה נשארה זהה לזו שבצד ימין. נקודת המוצא של החישוב השתנתה. קחו את המתח השמור של m כולל הזווית שלו.',
        [t`V_m\approx(${rect(vm)})\,\mathrm V`],model,incS('base')),
      row('add','מחשבים את המפל השמאלי בנפרד','במחשבון כופלים את עכבת חצי הקו בזרם המקור. השוו למפל בחצי הימני שחישבנו עם זרם העומס.',
        [branch('Z_h I_s='),line(b,'Z_h I_s=',1),line(b,'Z_h I_s=',2)],model+' · חוק אוהם',incS('offset')),
      row('add','מחברים את המפל למתח האמצע','חברו את שני המספרים המרוכבים בזיכרון המחשבון. מוצגות כאן עוד ספרות כדי שתראו כיצד מתקבל העיגול בסוף החיבור.',
        [t`V_s\approx(${rect(vm)})`,t`\quad+(${rect(ds)})`,t`V_s\approx(${rect(vs.map(v=>+v.toFixed(2)))})\,\mathrm V`],model+' · חוק המתחים',incS('sum')),
      row('phasor','קוראים את מתח המופע במקור','עברו להצגה קוטבית ושמרו את הזווית. הפעם גם המתח במקור נוטה ביחס לציר האפס. כרגע זה עדיין מתח של מופע אחד.',
        [t`V_s\approx ${ph(...vsPolar)}\,\mathrm V`],phase,sourceV),
      row('turn','מחזירים את התוצאה למתח קווי','מכפילים את גודל מתח המופע בשורש שלוש. לאחר מכן מחלקים באלף כדי להציג קילו־וולט. את שינוי ייחוס הזווית נראה בסעיף ג׳.',
        [t`|U_s|=\sqrt3\cdot |V_s|`,branch(t`\lvert U_s`),line(b,t`\lvert U_s`,1),
          t`\frac{${last(line(b,t`\lvert U_s`,1))}}{1000}\approx ${uLag}\,\mathrm{kV}`],phase,rotate('phase'))
    ],'מצאנו את מתח הקו ואת הזרם בתחילתו. נשאר לקבוע את מקדם ההספק של המקור.');
    case 'factor':return finish([
      row('bank20','בודקים מהו קו האפס בשרטוט','הזווית של זרם המקור נמדדה מציר מתח המופע בעומס. כדי למצוא את מקדם ההספק בתחילת הקו צריך להוסיף לאותו ציור את מתח המופע במקור.',
        [t`\angle I_s\approx ${ang(is).toFixed(4)}^\circ`],book('6 · זווית הזרם ביחס למתח')),
      row('bank21','מחסרים את זווית הזרם מזווית המתח','המתח נמצא מעל הציר והזרם מתחתיו. הכניסו את הזווית השלילית בסוגריים. חיסור מספר שלילי הופך לחיבור.',
        [t`\varphi_s=\angle V_s-\angle I_s`,branch(t`\varphi_s=`)],power),
      row('phasor','קובעים גם את אופי המקדם','מפעילים קוסינוס במעלות על הזווית בין החצים. זרם המקור מפגר אחרי המתח שלו, ולכן מציינים ליד התוצאה ״מפגר״.',
        [branch(t`\cos\varphi_s=`)],power,{...sourceI,ref:'Vs',refDeg:ang(vs)}),
      {...row('compare','מה היה משתנה אילו העומס היה קיבולי?','הנתון על מקדם ההספק לבדו מתאים גם לזרם מקדים. במקרה זה זווית זרם העומס חיובית וצריך לחזור על חישוב שני החצאים. בהמשך נשארים עם ההנחה ההשראית.',
        [],scan+' · השוואת שתי ההנחות שבפתרון',{load:kv,lag:uLag,lead}),
        more:'<details><summary>תוצאות החלופה הקיבולית</summary><p>בעומס מציבים <bdi dir="ltr">'+irPolar[0]+' ∠ +'+Math.abs(irPolar[1]).toFixed(2)+'° A</bdi>. מחשבים מחדש את מתח האמצע, זרם הקבל, זרם המקור ומתח המקור, בסדר הזה.</p><p>בתחילת הקו מתקבלים <bdi>'+lead+' kV</bdi> ו־<bdi>'+leadI.toFixed(2)+' A</bdi>. מקדם ההספק הוא '+altPF+' מקדים וההספק המדומה <bdi>'+altS+' MVA</bdi>. בפתרון המלא של סעיף ב׳ מופיעות גם תוצאות הביניים.</p></details>'}
    ]);
    case 'origin':return finish([
      row('scanOrigin','קוראים איזה חץ צריך להיות אופקי','בסעיף ג׳ מבקשים דיאגרמת מתחים עם מתח העומס הקווי בזווית אפס. עד עכשיו עבדנו עם מתח המופע בעומס בזווית אפס.',
        [line(c,'U_r=')]),
      row('turn','מסתכלים על שני מתחי המופע','כחול מציין את העומס וירוק את המקור. הזווית בין החצים קטנה. נעקוב אחריה בזמן החלפת הייחוס.',
        [t`\angle V_r=0^\circ,\qquad\angle V_s\approx ${uDeg}^\circ`],phase,rotate('phase')),
      row('turn','עוברים ממתח מופע למתח בין מופעים','בסדר מופעים חיובי המתח בין a ל־b מקדים את מתח המופע a בשלושים מעלות. גם חץ המקור וגם חץ העומס מסתובבים יחד. גודלו של כל מתח מוכפל בשורש שלוש.',
        [t`U_{AB}=U_A-U_B`,t`\angle U_r=0^\circ+30^\circ=30^\circ`,t`\angle U_s\approx ${uDeg}^\circ+30^\circ=${(30+uDeg).toFixed(2)}^\circ`],phase,rotate('line')),
      row('turn','מסובבים בחזרה לפי הייחוס שביקשו','כדי שמתח העומס הקווי יימצא על ציר האפס מחסרים שלושים מעלות משתי הזוויות. לכן הפרש הזוויות נשמר. שינוי הייחוס שומר גם על אורך החצים.',
        [t`\angle U_r=30^\circ-30^\circ=0^\circ`,t`\angle U_s\approx ${(30+uDeg).toFixed(2)}^\circ-30^\circ=${uDeg}^\circ`],phase+' · ייחוס סעיף ג׳',rotate('reset'))
    ],'בדף נתחיל בחץ עומס אופקי. מעליו יסתיים חץ המקור בזווית קטנה וחיובית.');
    case 'drawing':return finish([
      row('diagram','בוחרים קנה מידה ומסמנים את העומס','לדוגמה, קבעו שכל סנטימטר בדף מייצג שני קילו־וולט. סמנו ראשית ומשם שרטטו ימינה את מתח העומס. שמרו מקום בקצה לשני המפלים.',
        [line(c,'U_r='),t`l_r=\frac{${kv}}{2}=${kv*ratio}\,\mathrm{cm}`],scan+' · קנה מידה מוצע',picture('r')),
      row('diagram','מתאימים את המפל הימני ליחידות השרטוט','המפל שחישבנו הוא מופעי בוולט. מכפילים את כל הווקטור בשורש שלוש ועוברים לקילו־וולט בחלוקה באלף. שני המפלים עוברים אותו שינוי ייחוס כמו מתח העומס.',
        [t`\Delta V_r=Z_h I_r`,line(c,t`\Delta U_r`),line(c,t`\Delta U_r`,1)],phase+' · מפל בחצי הימני',picture('right')),
      row('diagram','מגיעים מהעומס אל האמצע','המירו את המפל לקוטבי במחשבון. מקצה חץ העומס ציירו את המפל בזווית המוצגת ביחס לקו אופקי ימינה. נקודת הסיום מייצגת את מתח האמצע הקווי.',
        [t`\Delta U_r\approx ${ph(mag(right).toFixed(3),ang(right).toFixed(2))}\,\mathrm{kV}`,t`l_{\Delta r}\approx\frac{${mag(right).toFixed(3)}}{2}\approx ${(mag(right)*ratio).toFixed(2)}\,\mathrm{cm}`],model+' · שרטוט בקנה המידה שנבחר',picture('right')),
      row('diagram','מתאימים את המפל השמאלי','בחצי השני השתמשנו בזרם המקור. לוקחים את המפל שלו, מעבירים למתח קווי בקילו־וולט וממירים להצגה קוטבית.',
        [t`\Delta V_s=Z_h I_s`,line(c,t`\Delta U_s`),line(c,t`\Delta U_s`,1),t`\Delta U_s\approx ${ph(mag(left).toFixed(3),ang(left).toFixed(2))}\,\mathrm{kV}`],phase+' · מפל בחצי השמאלי',picture('left')),
      row('toggleZoom','מתחילים את החץ השני בקצה הראשון','בחרו ״הגדלת הקצה״. שרטטו מנקודת האמצע את המפל השמאלי. גם את הזווית שלו מודדים ביחס לקו אופקי ימינה. אין להוסיף לה את זווית החץ הקודם.',
        [t`l_{\Delta s}\approx\frac{${mag(left).toFixed(3)}}{2}\approx ${(mag(left)*ratio).toFixed(2)}\,\mathrm{cm}`],scan+' · סעיף ג׳, תקריב מהפתרון'),
      row('diagram','מותחים חץ מהראשית לנקודה האחרונה','זהו מתח המקור. במחשבון מחברים את הווקטורים בקנה מידה חשמלי, בקילו־וולט. השתמשו במפלים השמורים כדי למנוע הפרש בספרה האחרונה.',
        [line(c,'U_s='),t`=${kv}+(${rect(right)})`,t`\quad+(${rect(left)})`,line(c,'U_s=',1)],model+' · חיבור וקטורי',picture('sum')),
      row('toggleWhole','בודקים את השרטוט המלא','בחרו ״כל הקו״ והשוו לשרטוט שלכם. חץ המקור ארוך מעט מחץ העומס, נוטה כלפי מעלה וגודלו תואם לתוצאת סעיף ב׳. בתקריב אפשר לראות את שני המפלים בנפרד.',
        [t`U_s${line(c,'U_s=',2)}`,t`l_s\approx\frac{${uLag}}{2}=${(uLag*ratio).toFixed(2)}\,\mathrm{cm}`],scan+' · סעיף ג׳, דיאגרמה מהפתרון')
    ]);
    case 'power':return finish([
      row('scanPower','מסמנים את המילים ״בתחילת הקו״','ההספק המבוקש הוא ההספק המדומה שמוסר המקור. נצטרך את המתח הקווי ואת הזרם שחישבנו באותו צד של הקו.'),
      row('bank12','מזהים את שני הגדלים משמאל','בעמ׳ 20 מופיע הקשר בין זרם תלת־מופעי להספק מדומה. כופלים את שני האגפים במכנה. בפתרון מסמנים את צד המקור באינדקס s.',
        [t`I_{\max}=\frac{S_{\max}}{\sqrt3\cdot U_n}`,line(d,'S_s=')],power),
      row('phasor','מציבים גדלים עם הספרות השמורות','כדי למצוא את גודל ההספק המדומה מספיקים גדלי המתח והזרם. הצבה של קילו־וולט ואמפר מחזירה קילו־וולט־אמפר.',
        [line(d,'S_s='),line(d,'S_s=',1),t`\approx ${numbers(line(d,'S_s=',2))[0]}\,\mathrm{kVA}`],power,{...sourceI,ref:'Vs',refDeg:ang(vs)}),
      row('triangle','ממירים למגה־וולט־אמפר','מחלקים באלף ורק בסוף מעגלים לשתי ספרות. היתר האדום הוא גודל ההספק המדומה. הניצב האופקי מתאר הספק פעיל והאנכי מתאר הספק תגובתי.',
        [t`1\,\mathrm{MVA}=1000\,\mathrm{kVA}`,t`|S_s|\approx\frac{${numbers(line(d,'S_s=',2))[0]}}{1000}\approx ${s.toFixed(2)}\,\mathrm{MVA}`],power,triangle('s'))
    ],'זו התשובה המבוקשת. נבדוק מדוע היא הגיונית ביחס להספק הפעיל שקיבל העומס.');
    case 'balance':return finish([
      row('triangle','מבחינים בין הספק פעיל למדומה','כדי להשוות למגוואט שנתון בעומס צריך תחילה למצוא את ההספק הפעיל במקור. מכפילים את גודל ההספק המדומה במקדם של המקור, עם הערכים השמורים.',
        [t`P_s=|S_s|\cos\varphi_s`,t`P_s\approx ${apparent.toFixed(6)}\cdot ${last(branch(t`\cos\varphi_s=`))}`,t`P_s\approx ${p}\,\mathrm{MW}`],book('6 · הספק פעיל ומקדם הספק'),triangle('p')),
      row('triangle','מה מייצג הגובה של המשולש?','הניצב האנכי הוא ההספק התגובתי. העומס השקול שהמקור מזין הוא השראי, ולכן הרכיב הזה חיובי. משתמשים בזווית ההספק במקור מהחישוב בסעיף ב׳.',
        [t`Q_s=|S_s|\sin\varphi_s`,t`Q_s\approx ${apparent.toFixed(6)}\sin(${last(branch(t`\varphi_s=`))}^\circ)`,t`Q_s\approx ${q}\,\mathrm{MVAr}`],book('6 · הספק תגובתי'),triangle('q')),
      {...row('triangle','חוזרים להספק המדומה','הצגה קוטבית של ההספק המרוכב מחזירה את אותו גודל שקיבלנו בסעיף ד׳. אם עובדים ישירות עם המופעים, חשוב לדעת מתי מצמידים את הזרם.',
        [t`\underline S_s=P_s+jQ_s`,t`\underline S_s${line(d,t`\underline S_s`,3)}`,t`|S_s|\approx ${s.toFixed(2)}\,\mathrm{MVA}`],book('4 ו־6 · הספק מרוכב וצמוד הזרם'),triangle('s')),
        more:'<details><summary>למה יש כוכבית על הזרם בנוסחאון?</summary><p>בעמ׳ 4 כל איבר הוא מתח מופע כפול הזרם הצמוד של אותו מופע. במערכת מאוזנת שלושת האיברים שווים. הצמוד הופך את סימן זווית הזרם, ולכן בכפל מתקבל הפרש הזוויות הדרוש.</p><p>במחשבון משתמשים במתח המופעי ובזרם מאותו ייחוס. מחליפים רק את סימן הרכיב המדומה של הזרם.</p><p dir="ltr"><bdi>Sₛ = 3 × Vₛ × Iₛ*</bdi></p><p dir="ltr">3 × ('+b.calc[2][0]+')<br>× ('+b.calc[1][0].replace(/[−-]/,'+')+')</p><p>בכפל של עכבה בזרם לחישוב מפל מתח משתמשים בזרם המקורי.</p></details>'},
      row('loss','בודקים לאן הלך ההפרש','מחסרים הספק פעיל מהספק פעיל. במודל הזה ההפרש מתבזבז בחימום שני חצאי הקו. הקבל האידאלי אינו צורך הספק פעיל.',
        [t`\Delta P_L=P_s-P_r`,t`\Delta P_L\approx ${p}-${mw}=${loss}\,\mathrm{MW}`,t`${loss}\,\mathrm{MW}=${Math.round(loss*1000)}\,\mathrm{kW}`],book('9 ו־23 · הפסדי הספק פעיל'),{load:mw,source:p,loss}),
      row('loss','בדיקת החימום בשני החצאים','מציבים בכל חצי את גודל הזרם שלו. מחברים את ההפסדים בוואט ומחלקים באלף. התוצאה תואמת להפרש שמצאנו.',
        [t`\Delta P=3\cdot I^2\cdot R`,t`\Delta P_r=3\cdot ${rh}\cdot ${irPolar[0]}^2`,t`\Delta P_s=3\cdot ${rh}\cdot ${isPolar[0]}^2`,
          t`\frac{\Delta P_r+\Delta P_s}{1000}${line(d,'P_{loss}',2)}`],book('9 ו־23 · הפסדים בשני חצאי הקו'),{load:mw,source:p,loss})
    ]);
    default:throw Error('Unknown T line chapter');
  }
}

export async function openTLineLesson(article,launch,tex,setupDiagramViews){
  if(!article.isConnected||article.dataset.examQuestion!==exercises[0].id)return;
  const {openGuidedLesson}=await import('./neutral-intro.mjs?v=star1');
  return openGuidedLesson(article,launch,tex,new Map(),setupDiagramViews,{
    exercises,chapters,checks,lessonRows,renderVisual,questionNumber:exercises[0].number,
    className:'energy lighting t-line-lesson'
  });
}
