import {dualFeedPrecision as digits} from './formula-summer-a-2026-networks.mjs?v=dual1';
import {renderVisual} from './dual-feed-visuals.mjs?v=1';

export const exercises=[{id:'2026-summer-a-2',number:2,name:'קיץ 2026 · מועד א׳ · שאלה 2'}];
const outline=[
  ['start','א','הקו','מי מזין את הצרכן בקצה E?'],
  ['loads','א','צרכנים','איך מוצאים זרם מנתונים ביחידות שונות?'],
  ['currents','א','קטעים','למה מתחילים מהקצה הימני?'],
  ['reactive','א','היגב','כמה מהמפל המותר נובע מההיגב?'],
  ['density','א','צפיפות','איך מוצאים צפיפות אחת לכל הקו?'],
  ['areas','א','חתכים','כמה ממ״ר דרושים בכל קטע?'],
  ['standard','ב','בחירה','איך עוברים לחתכים תקניים?'],
  ['verify','ב','בדיקת מפל','האם הקו עומד במגבלת המתח?'],
  ['heat','ב','הפסדים','אילו קטעים מתחממים בדרך עד C?'],
  ['ends','ג','שני מקורות','מה משנה סגירת המפסק?'],
  ['right','ג','הזנה מימין','כמה זרם מספק המקור הימני?'],
  ['correct','ג','הזרמים','איך משתנה הזרם בכל קטע?'],
  ['minimum','ד','מפל מרבי','איפה מתקבל עכשיו המתח הנמוך ביותר?']
];
export const chapters=outline.map(([key,letter,topic,title])=>({
  ...exercises[0],key,letter,title,prefix:letter+'׳ · '+topic,nextLabel:'המשך · '+topic,goal:''
}));
export const checks={
  start:['האם הצרכן E מקבל עכשיו חשמל?','כן, מ־A','לא',0,'המפסק נמצא מימין להסתעפות של E. אפשר להגיע מ־A עד החץ היורד ב־E בלי לעבור במפסק.'],
  loads:['באיזה נתון אפשר להשתמש ישר כגודל זרם?','50 A','41.5 kVA',0,'אמפר היא יחידת זרם. קילו־וולט־אמפר היא יחידת הספק מדומה.'],
  currents:['דרך DE עובר גם זרם הצרכן D?','כן','לא',1,'ההסתעפות לצרכן D נמצאת לפני הכניסה לקטע DE.'],
  reactive:['על איזה מרחק חלה המגבלה בשאלה?','כל הדרך מ־A עד E','כל קטע בנפרד',0,'המתח יורד לאורך הקו. כל הקטעים יחד צריכים לעמוד במגבלה.'],
  density:['באיזה מקדם הספק משתמשים עבור AB?','של צרכן B','של כל הזרם ב־AB',1,'ב־AB עוברים הזרמים לכל ארבעת הצרכנים. משתמשים בזווית של הסכום המרוכב.'],
  areas:['בצפיפות קבועה, מה יקרה לחתך אם הזרם יוכפל?','יוכפל','יישאר קבוע',0,'כל ממ״ר נושא אותו מספר אמפר. כדי להעביר זרם כפול צריך שטח כפול.'],
  standard:['איזה חתך ייכנס לחישוב ההתנגדות?','המחושב','התקני שנבחר',1,'אחרי הבחירה מחשבים את תכונות המוליך שבחרנו לכל קטע.'],
  verify:['מה השתנה בעקבות העיגול כלפי מעלה?','ההתנגדויות','אורכי הקטעים',0,'החתך גדל במכנה של נוסחת ההתנגדות, לכן ההתנגדות קטנה. ההיגב ליחידת אורך נתון בנפרד.'],
  heat:['הזרם לצרכן E משפיע על החימום עד C?','כן','לא',0,'כדי להגיע ל־E ממקור A עוברים גם ב־AB וב־BC. את החימום בשני הקטעים הבאים משאירים מחוץ לסכום.'],
  ends:['מה שומרים מסעיף ב׳ אחרי סגירת המפסק?','את זרמי הקטעים','את החתכים התקניים',1,'המוליכים נשארים במקומם. המקור שנוסף משנה את חלוקת הזרם.'],
  right:['האם אפשר לשקלל לפי מטרים בלבד?','כן','לא',1,'אותו אורך עם חתך שונה נותן התנגדות שונה. זו הסיבה להשתמש בהתנגדות של כל קטע.'],
  correct:['איך מחסרים את ההזנה מימין?','מחסרים גדלים','מחסרים מרוכבים',1,'הזוויות שונות. הקלידו כל זרם בסוגריים כולל הרכיב המדומה שלו.'],
  minimum:['אם המתח ב־E חזר למתח המקור, מה קורה באמצע?','ייתכן מפל','גם שם המפל אפס',0,'בדרך מ־A המתח יכול לרדת ואחר כך לעלות בחזרה. צריך לאתר את הנקודה הנמוכה בדרך.']
};

const t=String.raw;
const scan='מה״ט · שאלון 90624 · עמ׳ 3 · איור 2';
const book=p=>'נוסחאון מה״ט · פברואר 2026 · עמ׳ '+p;
const supply=book('6 ו־20 · סעיף 7, קשר הספק–זרם');
const volts=book('7 · תלת־פאזית, זרמי קטעים');
const density=book('10 · סעיף 2.4, רשת תלת־מופעית');
const resistance=book('9 · סעיף 2.2, התנגדות מוליך');
const heat=book('9–10 · הפסדי הספק בחתכים שונים');
const dual=book('8 · התאמה לשני מקורות ולחתכים שונים');
const row=(view,label,note,math=[],source=scan,data)=>({view,label,note,math,source,data});
function finish(rows,summary){
  // At the end of the actual exam section the player clones its bank answer.
  if(summary) rows.at(-1).result=summary;
  return {rows,reference:''};
}

const line=(part,prefix)=>{
  const eq=part.lines.find(x=>x.startsWith(prefix));
  if(!eq)throw Error('Missing dual-feed expression '+prefix);
  return eq;
};
const table=(part,index=0)=>{
  const body=part.node.querySelectorAll('table tbody')[index];
  return Object.fromEntries([...body.rows].map(r=>{
    const [name,...data]=[...r.cells].map(c=>c.textContent.replace(/\s/g,'').replaceAll('−','-'));
    return [name,data];
  }));
};
function components(s){
  const [,re,im]=s.match(/^(-?[\d.]+)([+-]j[\d.]+)$/);
  return [+re,Number(im.replace('j',''))];
}
// Extra digits come from the formula cards. A bank edit always takes
// precedence over stale examples, including the inputs to the animations.
function precise(rect,example){
  const shown=components(rect);
  return shown.every((v,i)=>v===+example[i].toFixed(2))?example:shown;
}
const complex=([a,b],n=5)=>a.toFixed(n)+(b<0?'-j':'+j')+Math.abs(b).toFixed(n);
const pair=([re,im])=>({re,im});
const angle=(r,deg)=>t`${r}\angle ${deg}^\circ`;
const segments=['AB','BC','CD','DE'];
const twoLines=terms=>[terms.slice(0,2).join('+'),t`\quad+${terms.slice(2).join('+')}`];
const real=s=>s.match(/^-?[\d.]+/)[0];

// The only numeric source is the rendered exam card. Keep the calculator's
// displayed rounding separate from the answer already computed in the bank.
export function readNetwork({א:a,ב:b,ג:c,ד:d}){
  const demand=table(a),open=table(a,1),areas=table(a,2),chosen=table(b);
  const weighted=table(c),after=table(c,1),drop=table(d);
  const [,fraction,u,limit]=line(a,t`\Delta U_{lim}`).match(/=([\d.]+)\\cdot(\d+)=(\d+)/);
  const [,xm,moment]=line(a,t`\Delta U_X`).match(/\\cdot([\d.]+)\\cdot(\d+)/);
  const [,x,active]=line(a,t`\Delta U_R=`).match(/-([\d.]+)=([\d.]+)/);
  const [,conductivity,weightedLength]=line(a,'J=').match(/\(1\/(\d+)\)([\d.]+)/);
  const [,sumRI,sumR]=c.lines.find(s=>/^H=\\frac\{\d/.test(s)).match(/\\frac\{([^}]+)\}\{([\d.]+)\}/);
  const h=line(c,'=').split('\\')[0].slice(1);
  const loads=Object.entries(demand).map(([name,[rect]])=>{
    const formula=line(a,'I_'+name+'=');
    const [,value,sign,pf]=formula.match(/(\d+)\\angle\(([-]?)\\cos\^\{-1\}([\d.]+)\)/);
    const theta=(Math.acos(+pf)*180/Math.PI*(sign?-1:1)).toFixed(2);
    return {name,rect,value,pf,theta,formula,vector:components(rect)};
  });
  const wires=segments.map(name=>{
    const [l,standard]=chosen[name][0].split('/');
    const [old,amps]=open[name],[rect,polar]=after[name];
    const [,mag,deg]=polar.match(/^([\d.]+)∠(-?[\d.]+)°$/);
    const [step,total]=drop[name[1]];
    return {name,l,standard,R:chosen[name][1],area:areas[name][1],old,amps,ri:weighted[name][0],
      rect,mag,deg,step,total,vector:precise(old,digits.open[name]),closed:components(rect)};
  });
  const dc=+x/+u*100;
  const currentDensity=a.lines.find(s=>s.endsWith('A/mm^2')).match(/=([\d.]+)/)[1];
  const [,ua,ur,actual]=line(b,t`\Delta U=`).match(/=([\d.]+)\+([\d.]+)\\approx([\d.]+)/);
  const percent=line(b,'100').match(/\\approx([\d.]+)/)[1];
  const pct=+fraction*100;
  const values=[0,...wires.map(w=>+w.total)];
  return {loads,wires,u,limit,pct,x0:Number(xm)*1000,moment,x,active,dc:dc.toFixed(4),
    da:(pct-dc).toFixed(4),conductivity,weightedLength,j:currentDensity,sumRI,sumR,h,
    ua,ur,actual,percent,values};
}

const mm=t`\ \mathrm{mm}^2`,amp=t`\ \mathrm A`,v=t`\ \mathrm V`;
const refCurrents=book('6 · זרמי צרכנים וזרמי קטעים');
const segment=(w,value,label,note,math,source)=>row('segment',label,note,math,source,{name:w.name,value});
const section=(w,standard)=>({name:w.name,area:+w.area,standard:standard?+w.standard:undefined});

function loadRows({loads,u}){
  return loads.flatMap(({name,value,theta,rect,pf,vector,formula},i)=>{
    const given=i===0,apparent=i===3;
    const symbol=given?'I':apparent?'S':'P',unit=given?'A':apparent?'VA':'W';
    const mag=given?value:t`\frac{${value}}{\sqrt3\cdot ${u}${apparent?'':'\\cdot '+pf}}`;
    const data=given?[t`I_B=${value}${amp}`]:[
      t`${symbol}_${name}=${+value/1000}\ \mathrm{k${unit}}`,
      t`=${+value/1000}\cdot1000=${value}\ \mathrm{${unit}}`];
    const direction=theta.startsWith('-')?'-':'+';
    return [
      row('scan'+name,[
        'B · הזרם נתון באמפר','C · נתון הספק פעיל','D · שומרים את המקדם הנתון','E · נתון הספק מדומה'
      ][i],[
        'החץ היורד מתאר צרכן אחד. יש לנו גודל זרם. הסימון L אומר שהזרם מפגר אחרי המתח, ולכן הזווית שלילית.',
        'האות C ליד המקדם אומרת שהצרכן קיבולי. הזרם מקדים. ממירים תחילה את ההספק מקילוואט לוואט.',
        'גם כאן הזרם מקדים. הקלידו את מקדם ההספק כמו שנדפס. עיגול הזווית מראש ישנה את הרכיב המדומה.',
        'ב־kVA כבר נתון גודל ההספק המדומה. ממירים ל־VA. מקדם ההספק ישמש כאן רק למציאת הזווית.'
      ][i],[...data,t`\theta_${name}=${direction}\cos^{-1}(${pf})\approx ${theta}^\circ`],scan+' · '+book('6')),
      row('phasor','זרם הצרכן '+name,[
        'החץ יורד מתחת לציר הממשי. במחשבון עובדים במצב מרוכב ובמעלות. האות i בתצוגה היא j בפתרון.',
        'בהספק פעיל מחלקים גם במקדם ההספק. הכניסו את כל המכנה בסוגריים. במחשבון מתאים עוברים להצגה מלבנית בלחיצה על <bdi>SHIFT → 2 → 4 → =</bdi>.',
        'הציבו באותה נוסחת הספק פעיל. החץ מצביע למעלה גם כאן. שמרו את התוצאה המרוכבת כדי לצרף אותה בהמשך לזרם של E.',
        'העומס השראי ולכן החץ יורד. בנוסחה של S מחלקים בשורש שלוש ובמתח הקווי. כל ארבעת הזרמים מתייחסים לאותו מתח ייחוס.'
      ][i],[
        ...(given?[t`\overline I=I\angle(\pm\varphi)=I_a\pm jI_r`,formula.replace("I_B",t`\overline I_B`)]:[apparent?t`I_E=\frac{S_E}{\sqrt3\cdot U_n}`:t`I_${name}=\frac{P_${name}}{\sqrt3\cdot U_n\cdot\cos\varphi_${name}}`,
          t`\overline I_${name}\approx ${angle(mag,theta)}`]),
        t`\overline I_${name}\approx (${rect})${amp}`
      ],given?refCurrents:supply,{name,...pair(vector)})
    ];
  });
}

function currentRows({loads,wires},a){
  const downstream=['כל ארבעת הצרכנים','הצרכנים C, D ו־E','הצרכנים D ו־E','רק הצרכן E'];
  const views=['bank02','path','bank01','bank00'];
  return wires.map((w,i)=>{
    const name=w.name,next=wires[i+1],load=loads[i];
    const route=row(views[i],name+' · '+downstream[i],[
      'בין המקור הראשון ל־B עדיין לא הסתעף שום צרכן. נוסיף את B לזרם שממשיך ל־C.',
      'דמיינו חתך בכבל בין B ל־C. הצרכן B כבר הסתעף. כל החצים הירוקים מימין לחתך עדיין מקבלים זרם דרך BC.',
      'הזרם ב־CD מגיע ל־D ומתפצל. חלק יורד לצרכן D והיתר ממשיך ב־DE. לכן בדרך חזרה על הדף מחברים את שני הזרמים.',
      'מתחילים מהקצה שבו ידוע בדיוק מה עובר בכבל. ב־DE עובר הזרם שמצאנו עבור E. את החישובים נבנה מימין לשמאל, גם כשאספקת החשמל מגיעה משמאל.'
    ][i],[line(a,'I_{'+name+'}=').replaceAll('I_',t`\overline I_`),
      ...(!next?[t`\overline I_{DE}\approx(${w.old})${amp}`,t`I_{DE}\approx ${w.amps}${amp}`]:[])
    ],refCurrents,{name,value:'I(C) + I(CD)'});
    if(!next)return [route];
    return [route,row('sum','חיבור מרוכב בקטע '+name,[
      'החץ הירוק מחבר את נקודת ההתחלה לסוף. בזרם הזה נשתמש לחישוב החתך הראשון. שימו לב להבדל בין I עם אינדקס B לבין I עם אינדקס AB.',
      'הרכיב הקיבולי ב־C מקזז כמעט את כל הרכיב ההשראי ב־CD. לכן החץ הירוק כמעט אופקי. השאירו את הסימן של השארית.',
      'החץ האדום מתחיל בקצה הכחול. מחברים את הזרמים עם הזוויות שלהם ורק אז קוראים גודל. להצגה קוטבית בדגם מתאים לחצו <bdi>SHIFT → 2 → 3 → =</bdi>.'
    ][i],[t`\overline I_{${name}}\approx (${complex(next.vector,4)})`,t`\quad+(${load.rect})`,
      t`\approx(${w.old})${amp}`,t`I_{${name}}\approx ${w.amps}${amp}`],
      refCurrents,{name,add:load.vector,previous:next.vector})];
  }).reverse().flat();
}

function lossWatts(b){
  return line(b,t`\Delta P_{AC}=`).match(/\\approx([\d.]+)/)[1];
}

export function lessonRows(chapter,parts){
  const net=readNetwork(parts);
  const {א:a,ב:b,ג:c,ד:d}=parts;
  const {wires,u,limit,pct,x0,moment,x,active,dc,da,conductivity,weightedLength,j,sumRI,sumR,h,ua,actual,percent,values}=net;
  const right=precise(h,digits.right);
  const densityValue=+j===+digits.density.toFixed(3)?digits.density:j;
  const budget={limit:+limit,x:+x,r:+active,pct,da,dc};
  const rho=t`\frac{1}{${conductivity}}`;
  const current=t`\overline I`;
  const sigma=t`\sum_{i=1}^{4}`;
  const maxDrop=t`\Delta U_{a\%}`;
  const q=t`\Delta U_{r\%}`;
  switch(chapter.key){
    case 'start':return finish([
      row('scanOpen','עקבו אחרי הקו מ־A ימינה','המפסק CB1 פתוח. מצאו את החץ היורד ב־E ואת הרווח במפסק מימינו.'),
      row('scanUnits','מה נתון למוליכים?','האות היוונית רו מציינת התנגדות סגולית. משתמשים בערך שבשאלה. ההיגב נתון לקילומטר והאורכים באיור במטרים.',
        [t`\rho=${rho}\ \frac{\Omega\cdot\mathrm{mm}^2}{\mathrm m}`,t`X_0=${x0}\ \Omega/\mathrm{km}`],scan+' · נתוני המוליכים'),
      row('scanLimit','מה מחפשים בסעיף א׳?','צפיפות אחידה פירושה אותו מספר אמפר לכל ממ״ר. כדי למצוא את החתכים נצטרך קודם את הזרם בכל קטע ואת המפל המותר לכל הדרך.',
        [t`U_n=${u}${v}`,t`\Delta U_{\%}=${pct}\%`],scan+' · סעיף א׳'),
      row('scanOpen','אות אחת לצרכן, שתיים לקטע','קו מעל האות I מציין זרם מרוכב, עם גודל וזווית. נחשב לפי המתח הקווי הנקוב ונשמור את הערכים המלאים במחשבון. על המסך חלק מהמספרים מעוגלים.',
        [t`${current}_B,\ ${current}_C,\ ${current}_D,\ ${current}_E`,t`${current}_{AB},\ ${current}_{BC},\ ${current}_{CD},\ ${current}_{DE}`],refCurrents)
    ],'בשלב הראשון מסתכלים על החצים היורדים אל הצרכנים.');
    case 'loads':return finish(loadRows(net),'שמרנו ארבעה זרמי צרכנים. כעת מחברים אותם לפי המסלול.');
    case 'currents':return finish(currentRows(net,a),'לכל קטע שמרו את הזרם המרוכב ואת גודלו באמפר.');
    case 'reactive':return finish([
      row('scanLimit','ממירים את האחוזים לוולטים','הציבו את האחוז הנתון כמספר וחלקו במאה. זהו ההפרש המרבי המותר בין המתח בתחילת הדרך למתח הנמוך ביותר.',
        [t`\Delta U_{\%}=\frac{\Delta U}{U}\cdot100`,t`\Delta U=\frac{${pct}\cdot ${u}}{100}=${limit}${v}`],book('6 · סעיף 2.1')),
      segment(wires[0],'Im = '+wires[0].vector[1].toFixed(2)+' A','איזה סימן מציבים בטבלה?','בהערה בתחתית עמ׳ 7 הופכים פעם אחת את סימן הרכיב המדומה של זרם הקטע. לדוגמה ב־AB הוא שלילי, ולכן תרומתו למפל חיובית. בפתרון המלא הרכיב המדומה נקרא b.',
        [t`${current}_{AB}\approx(${wires[0].old})${amp}`,t`I_{r,AB}\approx-(${wires[0].vector[1].toFixed(2)})= ${(-wires[0].vector[1]).toFixed(2)}${amp}`],volts),
      row('scanOpen','מצמידים לכל זרם את אורך הקטע שלו','נשתמש בשורת זרמי הקטעים. כופלים כל רכיב תגובתי אחרי שינוי הסימן באורך שלו ומחברים. האות הקטנה ℓ מציינת אורך במטרים.',
        [t`${sigma} I_{ri}\cdot l_i\approx`, ...twoLines(wires.map(w=>t`${w.l}\cdot(${(-w.vector[1]).toFixed(2)})`)),t`\approx ${moment}\ \mathrm{A\cdot m}`],volts),
      row('scanUnits','המפל הריאקטיבי בוולטים','בטבלה מופיע 1000 במכנה כדי להתאים בין קילומטר למטר. מציבים את ההיגב כפי שניתן בשאלה. בפתרון המלא המפל הזה מסומן באינדקס X.',
        [t`\Delta U_r=\frac{\sqrt3\cdot X_0}{1000}\cdot${sigma}I_{ri}\cdot l_i`,
         t`\Delta U_r\approx\frac{\sqrt3\cdot ${x0}}{1000}\cdot ${moment}`,t`\Delta U_r\approx ${x}${v}`],volts),
      row('bank10','כמה וולט נשארו להתנגדות?','הפס הצר הוא התרומה שכבר מצאנו. השאר שייך לרכיב האקטיבי, שמסומן באינדקס a בנוסחאון ובאינדקס R בפתרון המלא.',
        [t`\Delta U=\Delta U_a+\Delta U_r`,t`\Delta U_a\approx ${limit}-${x}=${active}${v}`],volts),
      row('budget','חוזרים לאחוזים לקראת עמ׳ 10','את אחוז ההיגב מחשבים מתוך המתח הנקוב. מחסרים אחוזים מאחוזים. החלק הכחול הוא מה שנציב בנוסחת הצפיפות.',
        [t`${q}=\frac{\Delta U_r}{U_n}\cdot100`,t`${q}\approx\frac{${x}}{${u}}\cdot100=${dc}\%`,
          t`${maxDrop}=\Delta U_{\%}-${q}`,t`${maxDrop}\approx ${pct}-${dc}=${da}\%`],book('6 · סעיף 2.1'),budget)
    ],'מצאנו את המפל האקטיבי המותר גם באחוזים וגם בוולטים.');

    case 'density':return finish([
      row('bank02','אותו מספר אמפר לכל ממ״ר','פתחו את שורת הרשת התלת־מופעית בסעיף 2.4. כאן j מסמן צפיפות זרם. בתוך מספר מרוכב לאותה אות יש תפקיד אחר. בפתרון המלא מסמנים את הצפיפות באות הגדולה J.',
        [t`j=\frac{${maxDrop}\cdot U_n}{\sqrt3\cdot100\cdot\rho\cdot\sum(l_i\cdot\cos\varphi_i)}`],density),
      segment(wires[0],wires[0].old+' A','איך מוצאים את הקוסינוס של הקטע?','בעמ׳ 6 הרכיב הפעיל שווה לגודל הזרם כפול הקוסינוס. לכן אפשר לחלק את הרכיב הממשי בגודל שכבר שמרנו. שני המספרים נלקחים מאותה שורה של זרם הקטע.',
        [t`I_{ai}=I_i\cdot\cos\varphi_i`,t`\cos\varphi_{AB}=\frac{I_{a,AB}}{I_{AB}}\approx\frac{${real(wires[0].old)}}{${wires[0].amps}}`],book('6 · החלק האקטיבי של הזרם')),
      row('scanOpen','מכפילים כל אורך בקוסינוס המתאים','לפי הסדר משמאל לימין, הציבו ארבעה איברים במכנה. בכל שבר מופיע הרכיב הממשי למעלה וגודל הזרם למטה. השאירו את הערכים המלאים במחשבון.',
        [t`\sum(l_i\cdot\cos\varphi_i)\approx`,...twoLines(wires.map(w=>t`${w.l}\cdot\frac{${real(w.old)}}{${w.amps}}`)),t`\approx ${weightedLength}\ \mathrm m`],density),
      row('scanUnits','מציבים את כל המכנה בסוגריים','הציבו את המפל האקטיבי באחוזים, לכן 100 נשאר במכנה. עבור רו השתמשו בשבר מהשאלה. שמרו את התוצאה המלאה כדי לחשב את החתכים.',
        [t`j\approx\frac{${da}\cdot ${u}}{\sqrt3\cdot100\cdot${rho}\cdot ${weightedLength}}`,t`j\approx ${j}\ \mathrm{A/mm^2}`],density)
    ],'את הצפיפות שומרים פעם אחת. בכל קטע ישתנה רק גודל הזרם במונה.');
    case 'areas':return finish(wires.map((w,i)=>
      row('section','החתך המחושב של '+w.name,[
        'בעמ׳ 10 שטח החתך הוא A עם אינדקס הקטע. בפתרון המלא הוא מסומן F. מחלקים את גודל הזרם בצפיפות ששמרתם. בהצבה מופיעות עוד ספרות מהערכים השמורים.',
        'אחרי ההסתעפות ב־B גודל הזרם קטן. באותה צפיפות נדרש כעת פחות שטח מוליך. עדיין שומרים את החתך המחושב.',
        'השתמשו בגודל של סכום הזרמים אל D ואל E. גם הרכיב המדומה משפיע על הגודל.',
        'בקצה נשאר רק הצרכן E. בדקו שסדר החתכים שקיבלתם זהה לסדר הגדלים של זרמי הקטעים.'
      ][i],[t`A_{${w.name}}=\frac{I_{${w.name}}}{j}`,t`\approx\frac{${Math.hypot(...w.vector).toFixed(5)}}{${densityValue}}\approx ${w.area}${mm}`],
      density,section(w,false))));
    case 'standard':return finish(wires.map((w,i)=>
      row('section',w.name+' · בחירה וחישוב התנגדות',[
        'לפי קריטריון המפל בוחרים את החתך התקני הקרוב מלמעלה. בהתנגדות של מוליך אחד נכנס החתך שבחרנו. הקו המקווקו מסמן את החתך המחושב.',
        'החתך התקני הקטן הבא, 25 ממ״ר, נמוך מהדרוש. רשמו את ההתנגדות של BC בנפרד, כי היא תיכנס להפסדים עד C.',
        'התקבל אותו חתך תקני כמו ב־BC, אבל כאן הקטע ארוך יותר. בדקו שגם ההתנגדות גדלה.',
        'את הבחירה כאן עושים לפי המפל שהתבקש בתרגיל. לבחירת כבל במתקן בפועל נדרשות בדיקות נוספות, ובהן יכולת העמסה והגנה.'
      ][i],[t`${w.area}${mm}\ \longrightarrow\ ${w.standard}${mm}`,
        t`R_{${w.name}}=\frac{\rho\cdot l_{${w.name}}}{A_{${w.name}}}`,
        t`=${rho}\cdot\frac{${w.l}}{${w.standard}}\approx ${w.R}\ \Omega`],
      resistance,section(w,true))),'שומרים את ארבע ההתנגדויות. הן ישמשו גם אחרי סגירת המפסק.');
    case 'verify':return finish([
      ...wires.map((w,i)=>segment(w,real(w.ri)+' V','התרומה של '+w.name+' למפל הפעיל',[
        'הצפיפות השתנתה מעט בעקבות הבחירה התקנית. נבדוק את המפל החדש בעזרת ההתנגדות והרכיב הממשי של הזרם בכל קטע. מתחילים במוליך אחד.',
        'ב־BC הזרם כמעט ממשי. הציבו את הרכיב הממשי בלבד. את ההיגב נחזיר בסוף.',
        'למרות החתך הזהה בשני הקטעים, כל קטע מקבל איבר משלו בסכום לפי ההתנגדות והזרם שלו.',
        'הגענו לקצה. במצב הפתוח כל התרומות כאן חיוביות, ולכן המפל המצטבר הגדול ביותר מתקבל ב־E.'
      ][i],[t`R_{${w.name}}\cdot I_{a,${w.name}}\approx ${w.R}\cdot ${real(w.old)}`,t`\approx ${real(w.ri)}${v}`],volts)),
      row('scanOpen','מחברים ועוברים למתח קווי','מכפילים את סכום המפלים הפעילים למופע בשורש שלוש. אורכי הקטעים, ההיגב ליחידת אורך וזרמי הצרכנים נשארו כפי שהיו. משתמשים שוב במפל הריאקטיבי מסעיף א׳.',
        [t`\Delta U_a=\sqrt3\cdot${sigma} R_i\cdot I_{ai}`,line(b,t`\Delta U_R=`).replace('_R','_a'),b.lines.find(s=>s.trimStart().startsWith('\\quad')).replace(')=',')\\approx ')],volts),
      row('bank11','בדיקת המגבלה לאחר הבחירה','מחברים את שני החלקים בוולטים. מחלקים במתח הנקוב וכופלים במאה. העמודה של המפל בפועל קצרה מהעמודה של הגבול המותר.',
        [line(b,t`\Delta U=`),t`\Delta U_{\%}=\frac{\Delta U}{U_n}\cdot100`,
          t`\approx\frac{${actual}}{${u}}\cdot100\approx ${percent}\%<${pct}\%`],book('6–7 · סעיף 2.1 ומפל מתח בוולטים'))
    ],'הבחירה עומדת בדרישת המפל. לחישוב החימום חוזרים לגודל הזרם כולו.');
    case 'heat':return finish([
      row('scanRoute','מסמנים את הדרך מ־A עד C','כאן AC הוא שם המסלול בין שתי נקודות. מסמנים בעיפרון את AB ואת BC. הצרכנים שמעבר ל־C כבר כלולים בזרמים שמצאנו.'),
      row('scanRoute','מה נכנס בריבוע?','לחימום משתמשים בגודל הזרם המלא. הגורם 3 סופר את שלושת המופעים. כששטחי החתך שונים מחשבים לכל קטע בנפרד, כפי שרואים גם בראש עמ׳ 10.',
        [t`\Delta P=3\cdot I^2\cdot R`,t`\Delta P=3\cdot\rho\cdot\sum_i\frac{I_i^2\cdot l_i}{A_i}`],heat),
      ...wires.slice(0,2).map((w,i)=>{
        const k=b.lines.findIndex(s=>s.startsWith(t`\Delta P_{${w.name}}=`));
        const answer=b.lines[k+1];
        const fullLoss=t`\Delta P_{${w.name}}\approx3\cdot ${Math.hypot(...w.vector).toFixed(5)}^2\cdot\frac{${w.l}}{${conductivity}\cdot ${w.standard}}`;
        return segment(w,answer.match(/[\d.]+/)[0]+' W','הפסד ההספק ב־'+w.name,
          i?'גם כאן לוקחים את גודל הזרם לפני הסגירה. השוו את שני ההפסדים. ב־BC גם הזרם וגם ההתנגדות קטנים יותר.':'בקטע הראשון זורם הזרם של כל הצרכנים. הציבו את הגודל בריבוע ואת ההתנגדות לפי החתך התקני.',
          [fullLoss,answer],heat);
      }),
      row('scanRoute','מחברים את ההפסדים עד C','שני האיברים חיוביים. לקבלת קילוואט מחלקים את ההפסד בוואט באלף. אין בשאלה זמן עבודה ולכן התשובה היא בהספק.',
        [line(b,t`\Delta P_{AC}=`).split('\\approx')[0],t`\approx ${lossWatts(b)}\ \mathrm W`,
         t`\Delta P_{AC}\approx\frac{${lossWatts(b)}}{1000}\approx ${(+lossWatts(b)/1000).toFixed(2)}\ \mathrm{kW}`],heat)
    ]);

    case 'ends':return finish([
      row('scanClosed','מחברים את המקור הימני','סעיף ג׳ מתיר להזניח את ההיגב. מעכשיו משתמשים בהתנגדויות מסעיף ב׳. סמנו על הדף את הכיוון החיובי של כל ארבעת זרמי הקטעים מ־A ל־E.',[],scan+' · סעיף ג׳'),
      row('scanClosed','שני מקורות באותו מתח','באיור רשומים שני מתחים שווים בגודלם. מניחים שגם הזוויות שוות. בעמ׳ 8 הזרם המשלים הנובע מהפרש מתחי המקורות מסומן באפס תחתי. הוא מתאפס כאן.',
        [t`I_0=\frac{U_{\mathrm{high}}-U_{\mathrm{low}}}{\sqrt3\cdot Z_\Sigma}`,t`I_0=\frac{${u}-${u}}{\sqrt3\cdot R_\Sigma}=0${amp}`],book('8 · זרם משלים ברשת תלת־מופעית')),
      row('bank20','אז מהו H?','זהו סימון עזר בפתרון המלא לזרם שהמקור בימין מספק לצרכנים. כיוון ההזנה מימין מנוגד לכיוון שבחרנו. כדי לעדכן את זרמי הקטעים נחסר מהם את H.',
        [line(c,'I_{new}')],dual),
      row('bank20','למה מחסרים אותו זרם בכל קטע?','בדקו את B. הצרכן לוקח את ההפרש בין מה שנכנס ל־B למה שיוצא ממנו. אם מחסרים H משני הזרמים, ההפרש נשאר בדיוק כפי שהיה. אותו הסבר תקף גם ל־C ול־D.',
        [t`\overline I_B=\overline I_{AB}-\overline I_{BC}`,t`(\overline I_{AB}-H)-(\overline I_{BC}-H)`,t`= \overline I_{AB}-\overline I_{BC}`],dual),
      row('scanClosed','ממה מוצאים את H?','מתח הקצה השמאלי שווה למתח הקצה הימני. לכן מפלי המתח המרוכבים עם הסימנים שלהם מסתכמים לאפס. מציבים בכל קטע את הזרם הישן פחות H ומוציאים את H המשותף.',
        [line(c,t`\sum R`),t`\sum R I_{\mathrm{open}}=H\cdot\sum R`,line(c,t`H=\frac{\sum`)],dual)
    ],'במונה יהיו ארבע מכפלות של התנגדות בזרם מרוכב. במכנה ארבע התנגדויות.');
    case 'right':return finish([
      row('scanClosed','באיזו שורה בעמ׳ 8 נעזרים?','בראש העמוד משקללים לפי עכבות. המעבר לאורכים בלבד מתאים למוליכים מאותו חומר ובחתך אחיד. כאן החתכים שונים, ולכן מתאימים את השיטה ומשאירים את ההתנגדויות. הסימון H שייך לפתרון שלנו.',
        [line(c,t`H=\frac{\sum`)],dual),
      row('bank20','המכנה · כל הדרך בין המקורות','חברו את כל ארבע ההתנגדויות של מוליך אחד. בהפסדי ההספק ספרנו שלושה מופעים. כאן מחשבים את חלוקת הזרם במופע אחד.',
        [t`R_\Sigma=R_{AB}+R_{BC}+R_{CD}+R_{DE}`,...twoLines(wires.map(w=>w.R)).map((s,i)=>i?s:t`\approx ${s}`),t`R_\Sigma\approx ${sumR}\ \Omega`],dual),
      ...wires.map((w,i)=>segment(w,w.ri+' V','המונה · קטע '+w.name,[
        'חוזרים לזרם מסעיף א׳, כשהמקור הימני עוד היה מנותק. מכפילים את ההתנגדות במספר המרוכב כולו. החלק הממשי מוכר מבדיקת המפל.',
        'ב־BC הרכיב המדומה קטן. השאירו אותו בסוגריים עם הסימן שלו. גם הוא משתתף בחלוקת הזרם בין המקורות.',
        'לקטע CD התנגדות משלו, גם אם בחרנו עבורו אותו חתך כמו ב־BC. שלפו את ההתנגדות לפי שם הקטע.',
        'לפני הסגירה הזרם ב־DE היה כל זרם הצרכן E. לכן גם הצרכן שבקצה הימני נכלל בחישוב ההזנה מימין.'
      ][i],[t`R_{${w.name}}\cdot\overline I_{${w.name}}`,t`\approx ${w.R}\cdot(${w.old})`,t`\approx(${w.ri})${v}`],dual)),
      row('bank20','מחברים את המונה ומחלקים במכנה','חברו את ארבע המכפלות השמורות. במחשבון הכניסו את המונה כולו בסוגריים לפני החלוקה. וולט חלקי אוהם נותן אמפר. שמרו את הזרם המרוכב שהתקבל.',
        [t`\sum R I_{\mathrm{open}}\approx`, ...wires.map((w,i)=>t`${i?'+':''}(${w.ri})`),
          t`\approx (${sumRI})${v}`,t`H\approx\frac{${sumRI}}{${sumR}}`,t`H\approx(${h})${amp}`],dual)
    ],'המקור הימני מספק גם את הצרכן המקומי ב־E.');
    case 'correct':return finish([
      ...wires.flatMap((w,i)=>[
        row('subtract',w.name+' · מחסרים את H',[
          'מהזרם הישן בכחול הולכים בכיוון הפוך ל־H, באדום. הירוק הוא הזרם החדש. המינוס הופך גם את סימן החלק המדומה של H. מציבים את הערכים השמורים עם הספרות הנוספות כדי למנוע טעות עיגול.',
          'כאן הזרם הישן כמעט אופקי. אחרי החיסור הרכיב הממשי קטן מאוד אבל הרכיב המדומה גדול וחיובי.',
          'החץ הירוק מסתיים משמאל לציר האנכי. המשמעות היא שהרכיב הממשי של הזרם החליף סימן. נשארים בכיוון הייחוס שקבענו.',
          'שני הרכיבים של התוצאה שליליים. שמרו עליהם בהמרה לזווית, כדי שהמחשבון ימקם את החץ ברביע הנכון.'
        ][i],[t`\overline I'_{${w.name}}=\overline I_{${w.name}}-H`,
          t`\approx(${complex(w.vector)})`,t`\quad-(${complex(right)})`,t`\approx(${w.rect})${amp}`],dual,{name:w.name,old:w.vector,h:right}),
        row('split',w.name+' · גודל וזווית',[
          'גרש מסמן זרם אחרי הסגירה. עברו להצגה קוטבית במחשבון, למשל <bdi>SHIFT → 2 → 3 → =</bdi> בדגם מתאים. רשמו גם את הזווית ביחס לכיוון הייחוס.',
          'החץ על הקו מתאר את כיוון ההספק הפעיל. הרכיב הממשי החיובי ב־BC קטן, אך גודל הזרם כולל גם את הרכיב המדומה.',
          'לפי כיוון הייחוס מ־C ל־D הרכיב הממשי שלילי. ההספק הפעיל בקטע הזה מגיע מ־D אל C. גודל הזרם נשאר חיובי.',
          'גם כאן ההספק הפעיל מגיע מימין. הזווית השלילית מתארת את הזרם ביחס לציר שבחרנו מלכתחילה.'
        ][i],[t`\overline I'_{${w.name}}\approx(${w.rect})${amp}`,t`\approx ${angle(w.mag,w.deg)}${amp}`],
        dual,{name:w.name,...pair(w.closed)})
      ]),
      row('bank21','בודקים את מאזן הזרמים ב־E','חברו את זרם המקור הימני לזרם החתום ב־DE. התוצאה צריכה להיות זרם הצרכן המקומי שחישבנו בסעיף א׳. זו בדיקה לשני הסימנים בחיסור.',
        [t`H+\overline I'_{DE}=\overline I_E`,t`\approx(${complex(right)})`,t`\quad+(${complex(precise(wires[3].rect,digits.closedDE))})`,t`\approx(${complex(wires[3].vector)})${amp}`],dual)
    ]);
    case 'minimum':return finish([
      row('toggleOpen','משווים באותם תנאים','בסעיף ד׳ מבקשים נימוק. נבדוק אותו גם במספרים, בהמשך לקירוב ללא היגב של סעיף ג׳. בחרו ״פתוח״. מלוא ההספק מגיע מצד A והמתח יורד עד E.',
        [t`\Delta U_{\mathrm{open,max}}\approx ${ua}${v}`],scan+' · סעיף ד׳'),
      row('bank11','למה קיבלנו קודם מספר אחר?','בבדיקת החתכים בסעיף ב׳ כללנו גם את תרומת ההיגב. לצורך ההשוואה עכשיו משאירים בשני המצבים את התרומה הפעילה בלבד.',
        [t`\Delta U_{\mathrm{open}}\approx ${ua}+${x}\approx ${actual}${v}`,t`\Delta U_{\mathrm{open},X=0}\approx ${ua}${v}`],volts),
      row('bank21','לאן מגיע ההספק הפעיל מכל צד?','לאחר הסגירה ההספק מגיע משמאל עד C וגם מימין עד C. הזרם הפעיל בדרך מ־A קטן, והמתח מתחיל לעלות אחרי C. לכן המפל המרבי קטן. זה הנימוק המבוקש.',
        [line(d,t`\Delta U_k`)],volts),
      ...wires.map((w,i)=>{
        const re=i===1?line(d,t`\Delta U_{BC}=`).split('\\cdot').at(-1):real(w.rect);
        const term=w.step.startsWith('-')?'('+w.step+')':w.step;
        const addends=i===1 && digits.toC.every((n,k)=>n.toFixed(3)===wires[k].step)
          ?digits.toC.join('+'):values[i]+'+'+term;
        return row('drop','בדיקה מספרית · עד '+w.name[1],[
          'מתחילים ב־A עם מפל אפס. בהזנחת ההיגב רק החלק הממשי נכנס למפל המתח. מחשבים את התרומה של AB ואת המפל המצטבר ב־B.',
          'זרם BC כמעט מדומה. לכן הוא מוסיף רק מפל קטן בדרך ל־C. מחברים במחשבון את הערכים השמורים לפני עיגול.',
          'הרכיב הממשי ב־CD שלילי. מחברים את התרומה השלילית למפל הקודם. המפל המצטבר קטן והמתח עולה.',
          'ב־E מחובר המקור הימני. המפל המצטבר חוזר לאפס, כפי שנדרש כשמתחי שני המקורות שווים.'
        ][i],[t`\Delta U_{${w.name}}\approx\sqrt3\cdot ${w.R}\cdot(${re})`,t`\approx ${w.step}${v}`,
          t`\Delta U_{A\to ${w.name[1]}}\approx ${addends}`,t`\approx ${w.total}${v}`],volts,{index:i+1,values});
      }),
      row('bank30','איך מבדילים בין B ל־C?','שני המתחים קרובים מאוד. כשמתקדמים מ־B ל־C עדיין מפסידים מעט מתח. מ־C ל־D המתח כבר עולה. לכן דווקא C היא הנקודה הנמוכה.',
        [line(d,'U_{C}')],volts),
      row('bank31','מפל מרבי הוא מתח מזערי','כאן מוצג המתח עצמו. שימו לב להגדלת הציר האנכי. ב־C המתח הקווי הנמוך ביותר, ולכן ההפרש בינו לבין מתח המקור הוא הגדול ביותר.',
        [t`\Delta U_{\max}=U_n-U_{\min}`],volts),
      row('toggleClosed','בדקו בעצמכם בגרף','החליפו בין ״פתוח״ ל״סגור״. חפשו בכל פעם את הנקודה הנמוכה ואת המפל הרשום לידה. בשני המצבים הקו זהה, אך עם שני מקורות כל צד מספק חלק מהעומס.',
        [t`${values[2]}${v}<${ua}${v}`],scan+' · סעיף ד׳ והגרף מהפתרון המלא')
    ]);
    default:throw Error('Unknown dual-feed chapter');
  }
}

export async function openDualFeedLesson(article,launch,tex,setupDiagramViews){
  if(!article.isConnected||article.dataset.examQuestion!==exercises[0].id)return;
  const {openGuidedLesson}=await import('./neutral-intro.mjs?v=star1');
  return openGuidedLesson(article,launch,tex,new Map(),setupDiagramViews,{
    exercises,chapters,checks,lessonRows,renderVisual,questionNumber:exercises[0].number,
    className:'energy lighting dual-feed-lesson'
  });
}
