// The timestamps refer to the supplied recording, before any central audio edit.
// Page 19 uses vertical height h. The distance r follows the ray, ℓ lies on the road.
const tex=String.raw;
const point=tex`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
const byRay=tex`E_P=\frac{I_\alpha\cdot\cos\alpha}{r^2}`;
const cube=tex`(\cos\alpha)^3=\frac{E_P\cdot h^2}{I_\alpha}`;
const script=[
  [493,'given','מה מדדנו עד עכשיו?', 'הגובה נמדד במטרים. לפי הזווית מהאנך קוראים מהעקום את עוצמת האור בקנדלה בכיוון הנקודה.'],
  [497.15,'point','מה יקרא מד ההארה?', 'על משטח אופקי בנקודה המסומנת נמדוד הארה בלוקס. נחשב את תרומתו של הפנס.'],
  [499.25,'formula','הארה בנקודה על משטח אופקי','בנוסחאון מה״ט, פברואר 2026, עמ׳ 19, המרחק שבמכנה הוא הגובה האנכי מעל המשטח.',point,19],
  [508.35,'read','איך קוראים את הנוסחה?', 'עקבו אחרי הצבעים. העוצמה שייכת לכיוון הקרן, והגובה הוא המרחק האנכי עד המדרכה.',point,19],
  [513.35,'ep','הנעלם • הארה בנקודה','האות הקטנה מציינת באיזו נקודה על המדרכה מחשבים את ההארה.',point,19],
  [518.04,'intensity','במונה • עוצמת האור בכיוון הקרן','קוראים את העוצמה בכיוון הנקודה, גם אם עוצמת האור המרבית של הפנס גדולה יותר.',point,19],
  [521.80,'top','במונה • קוסינוס בשלישית','מחשבים קוסינוס של הזווית ואז מעלים את התוצאה בחזקה שלישית.',point,19],
  [524.95,'height','במכנה • הגובה בריבוע','מודדים את הפרש הגבהים במטרים ומעלים אותו בריבוע. אורך הקרן האלכסונית מסומן בנפרד.',point,19],
  [528.35,'why','למה דווקא בחזקה שלישית?', 'נפרק את החזקה למכפלה של שלושה גורמים זהים ונבדוק מהיכן מגיע כל אחד מהם.',point,19],
  [537.56,'factors','שני דברים משתנים כשהקרן נוטה','מסלול האור מתארך. גם צורת הכתם על המשטח משתנה.',point,19],
  [541.43,'distance','השפעת המרחק','נגדיל את המרחק לאורך אותו כיוון. עוצמת המקור בכיוון הזה קבועה, וההארה על המשטח הניצב לקרן פוחתת.'],
  [545.42,'spread','חוק ריבוע המרחק','במרחק כפול רוחב האלומה כפול. אותו שטף נפרש על שטח גדול פי ארבעה ולכן ההארה הניצבת קטנה פי ארבעה.',tex`E_\perp=\frac{I_\alpha}{r^2}`],
  [549.56,'ratio','אורך הקרן הוא היתר','הגובה הוא הניצב שליד הזווית. הקוסינוס הוא היחס בין הגובה ליתר.',tex`\cos\alpha=\frac{h}{r}`],
  [552.93,'solve','מבטאים את היתר בעזרת הגובה','כופלים באורך הקרן ומחלקים בקוסינוס. כך מוצאים את המרחק האלכסוני.',tex`r\cdot\cos\alpha=h\quad\Rightarrow\quad r=\frac{h}{\cos\alpha}`],
  [555.35,'sub','בריבוע מעלים את כל השבר','הגובה והקוסינוס עולים שניהם בריבוע. בחוק ריבוע המרחק מחלקים בתוצאה הזאת.',tex`r^2=\left(\frac{h}{\cos\alpha}\right)^2=\frac{h^2}{(\cos\alpha)^2}`],
  [558.60,'flip','שני גורמי קוסינוס מהמרחק','חילוק בשבר שקול לכפל בהופכי שלו. לכן ריבוע הקוסינוס עובר למונה.',tex`\frac{1}{r^2}=\frac{1}{h^2/(\cos\alpha)^2}=\frac{(\cos\alpha)^2}{h^2}`],
  [563.45,'missing','ומהו הגורם השלישי?', 'עד כאן בדקנו חתך שניצב לקרן. המדרכה אופקית, ולכן הקרן עשויה לפגוע בה באלכסון.',byRay],
  [566.65,'tilt','פגיעה אלכסונית מותחת את הכתם','באלומה צרה וקרובה למקבילה, חתך עגול ניצב לקרן יוצר כתם אליפטי על המדרכה. בדקו מה השתנה בציר האופקי.',byRay],
  [573.60,'area','אותו שטף על שטח גדול יותר','שטח הכתם גדל פי אחד חלקי קוסינוס הזווית. לכן ההארה על המדרכה קטנה באותו יחס.',tex`E_P=E_\perp\cdot\cos\alpha`],
  [578.25,'combine','גורם מהפגיעה ושניים מהמרחק','מכפילים את שלושת גורמי הקוסינוס. עכשיו ברור למה עם הגובה במכנה מקבלים חזקה שלישית.',tex`E_P=I_\alpha\cdot\cos\alpha\cdot\frac{(\cos\alpha)^2}{h^2}`],
  [581.19,'complete','חזרנו לנוסחת מה״ט','עם הגובה במכנה משתמשים בקוסינוס בשלישית. עם אורך הקרן במכנה משתמשים בקוסינוס אחד.',point,19],
  [583.53,'pair','שני פנסים מאירים אותה נקודה','מכל פנס יוצאת קרן בכיוון אחר. נקודת הבדיקה ומישור המדידה משותפים.'],
  [586.56,'candela','האם אפשר לחבר קנדלות?', 'הקנדלה מתארת עוצמת אור בכיוון מסוים. כדי להגיע ללוקס בנקודה עלינו להתחשב גם במרחק ובזווית.'],
  [593.61,'separate','מחשבים לכל פנס בנפרד','מציבים לכל פנס את הגובה שלו, את הזווית שלו ואת עוצמת האור בכיוון הנקודה. כל תרומה מתקבלת בלוקס.',point,19],
  [598.52,'sum','מחברים את ההארות בלוקס','מחברים את התרומות של כל הפנסים הנכללים בחישוב באותה נקודה על אותו מישור.',tex`E_{P,\mathrm{total}}=E_{P,1}+E_{P,2}`],
  [601.66,'mirror','מתי אפשר לכפול בשתיים?', 'מזיזים את הנקודה לאמצע. בגבהים שווים ובזוויות שוות נותר לבדוק שעוצמות האור לשני הכיוונים שוות.',tex`E_{P,1}=E_{P,2}\;\Rightarrow\;E_{P,\mathrm{total}}=2E_{P,1}`],
  [608.4,'equal','הכפלה היא קיצור לחיבור','כשהתרומות שוות מחשבים פנס אחד וכופלים במספר הפנסים השווים. גם כאן מחברים לוקס.',tex`E_{P,\mathrm{total}}=n\cdot E_{P,1}`],
  [612.01,'plan','מבט על • שורת פנסים','העיגולים מסמנים את היטלי הפנסים. רוחב הכביש נמדד בין השפות. גובה הפנסים אינו נראה במבט הזה.'],
  [614.63,'pitch','המרווח בין עמודים סמוכים','בשרטוט הפנסים נמצאים מעל שפת הכביש. מודדים את המרווח לאורך השפה, מהיטל להיטל.'],
  [618.20,'middle','באמצע בין העמודים על השפה','הנקודה שעל קו הפנסים רחוקה מכל פנס בחצי מרווח. רק כאן המרחק האופקי שווה לחצי המרווח.',tex`\ell_A=\frac{L}{2}`],
  [621.83,'across','עוברים למרכז הכביש','מהנקודה שעל השפה מתקדמים בניצב חצי מרוחב הכביש. נוצר משולש ישר זווית במישור הכביש.'],
  [626.05,'pyth','פיתגורס במבט על','היתר כאן הוא מרחק אופקי. כדי למצוא את זווית הקרן נשלב אותו עם הגובה במבט צד.',tex`\ell_B=\sqrt{\left(\frac{L}{2}\right)^2+\left(\frac{b}{2}\right)^2}`],
  [629.25,'zoom','אילו פנסים כוללים?', 'בודקים את נתוני השאלה. בכיתה חישבו בנקודה שעל השפה את תרומות שני העמודים הקרובים.'],
  [631.60,'far','שיטת הכיתה בנקודה שבמרכז הכביש','בדוגמת הכיתה שומרים על אותו מרווח ומוסיפים עמוד רחוק אחד. בודקים את תרומתו בנפרד.',tex`\ell_{\mathrm{far}}=\sqrt{\left(\frac{3L}{2}\right)^2+\left(\frac{b}{2}\right)^2}`],
  [635.36,'target','הבעיה ההפוכה • מה המרווח המרבי?', 'כעת נתונה ההארה הדרושה במרכז הכביש. בחישוב ההפוך נדגים שני פנסים סימטריים ורקע קבוע בלבד.'],
  [641.25,'limit','מחפשים את הגבול בנקודת הבדיקה','כשהעוצמה קבועה, הגדלת המרווח מפחיתה את ההארה. אם העוצמה תלויה בזווית בודקים את העקום לכל זווית מועמדת.',point,19],
  [647.40,'subtract','מה נדרש משני הפנסים יחד?', 'מהיעד בלוקס מפחיתים רק תרומת רקע ידועה וקבועה. בלי רקע, שני הפנסים מספקים את מלוא היעד.',tex`E_{\mathrm{pair}}=E_{\mathrm{target}}-E_{\mathrm{bg}}`],
  [651.05,'divide','כמה יספק פנס אחד?', 'מחלקים בשתיים רק כשהתרומות שוות. את ההארה הנדרשת מפנס יחיד מציבים בנוסחה.',tex`E_P=\frac{E_{\mathrm{target}}-E_{\mathrm{bg}}}{2}`],
  [653.77,'isolate','מבודדים את החזקה','כשעוצמת האור נתונה וקבועה, כופלים בגובה בריבוע ומחלקים בעוצמת האור.',tex`\begin{aligned}${point}\\ E_P\cdot h^2=I_\alpha\cdot(\cos\alpha)^3\end{aligned}`,19],
  [657.03,'power','עדיין לא קיבלנו קוסינוס','המנה שווה לקוסינוס בשלישית. ערך מעל אחת פירושו שהיעד אינו אפשרי בגובה ובעוצמה הנתונים.',cube],
  [661.70,'root','שורש שלישי של המנה כולה','מחשבים את כל המנה ומוציאים שורש שלישי. במחשבון אפשר להעלות את התוצאה בחזקת שליש בסוגריים.',tex`\cos\alpha=\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}`],
  [666.65,'third','כעת בידינו הקוסינוס','פעולת השורש השלישי מבטלת את החזקה השלישית. השלב הבא הוא מציאת הזווית.',tex`\cos\alpha=\left(\frac{E_P\cdot h^2}{I_\alpha}\right)^{1/3}`],
  [669.46,'inverse','קוסינוס הפוך במצב מעלות','מפעילים קוסינוס הפוך על תוצאת השורש. מקבלים את הזווית בין הקרן לאנך.',tex`\alpha=\arccos\!\left(\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}\right)`],
  [672.03,'offset','מבט צד • המרחק האופקי','הטנגנס הוא היחס בין הניצב שמול הזווית ובין הגובה. את המרחק שמצאנו מעבירים למבט על.',tex`\tan\alpha=\frac{\ell}{h}\quad\Rightarrow\quad \ell=h\cdot\tan\alpha`],
  [674.32,'correct','מה מכפילים בשתיים?', 'במרכז הכביש מוצאים בפיתגורס את הרכיב לאורך הרחוב ומכפילים אותו בשתיים. על קו הפנסים המרחק האופקי כולו הוא חצי המרווח.',tex`\begin{aligned}A:\quad &L=2\ell_A\\ B:\quad &L=2\sqrt{\ell_B^2-(b/2)^2}\end{aligned}`]
];
export const rows=script.map(([start,,...rest])=>[start,...rest]);
const ink='#143555', blue='#2366b7', teal='#008374', amber='#d77b0c', gold='#ffd878', red='#b4393c', dim='#63778a';
const sky='#f2f7fc', paper='#fff', pale='#def6ef';
const {sin,cos,atan2,PI,hypot}=Math;
function reveal(t,delay=0,duration=1.65){
  const f=Math.max(0,Math.min(1,(t-delay)/duration));
  return f*f*(3-2*f);
}
const box=(x,y,w,h,c=paper,r=15)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,s,c=ink,n=26)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" font-size="${n}" font-weight="700" fill="${c}">${s}</text>`;
const path=(d,c,w=4,dash='')=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-dasharray="${dash||'none'}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line=(x,y,u,v,...args)=>path(`M${x} ${y}L${u} ${v}`,...args);
const fill=(d,c,opacity=1)=>`<path d="${d}" fill="${c}" opacity="${opacity}"/>`;
const fade=(s,opacity)=>`<g opacity="${opacity}">${s}</g>`;
const ring=(x,y,c)=>dot(x,y,14,paper)+dot(x,y,10,c);
function trace(x,y,u,v,c,f,w=6){
  const px=x+(u-x)*f, py=y+(v-y)*f;
  return line(x,y,px,py,c,w)+(f>0&&f<1?ring(px,py,c):'');
}
function dimLine(x,y,u,v,c,f=1) {
  const w=x===u?9:0,h=y===v?9:0;
  return line(x-w,y-h,x+w,y+h,c,3)+trace(x,y,u,v,c,f,3)+fade(line(u-w,v-h,u+w,v+h,c,3),f);
}
function lamp(x,y,base){
  return box(x-31,y+9,11,base-y-9,dim,5)+box(x-39,base-10,28,11,ink,2)
    +path(`M${x-26} ${y+30}v-44h25v8`,ink,7)
    +dot(x,y,13,gold)+box(x-21,y-13,42,14,ink,7)+box(x-16,y-2,32,5,amber,2);
}
function wedge(x,y,dx,h,r,f=1) {
  const a=atan2(dx,h)*f;
  const u=x+r*sin(a),v=y+r*cos(a);
  const d=`M${x} ${y+r} A${r} ${r} 0 0 ${dx<0?1:0} ${u} ${v}`;
  return fill(d+` L${x} ${y}Z`,'#b4d7f7',.85)+path(d,blue,4);
}
const rowText=(x,y,s,c=ink,n=26)=>box(x-123,y-37,246,56,paper)+label(x,y,s,c,n);
const caption=(s,c=ink)=>box(24,351,672,49,c,16)+label(360,384,s,paper,26);
function elevation(key,t){
  const spread=key==='spread';
  const x=120,y=66,b=303,h=b-y,px=spread?344:397,dx=px-x;
  const a=atan2(dx,h),r=hypot(dx,h),f=reveal(t);
  const hi=['height','ratio','solve'].includes(key);
  const slant=['distance','spread','ratio','solve','sub','flip'].includes(key);
  const rise=key==='given'?reveal(t,1.65,1):1;
  let s=box(22,b,419,24,'#c9d7e4',7)+line(22,b,441,b,dim,3);
  for(let u=53;u<440;u+=53)s+=line(u,b+5,u,b+20,'#f2f7fc',3);
  s+=fill(`M${x} ${y}L${x} ${b}H${px}Z`,'#ffedbd',rise*.68);
  if(spread){
    // Same narrow bundle cut first perpendicular to the ray, then by the pavement.
    const q=.112, lo=x+h*Math.tan(a-q), hi=x+h*Math.tan(a+q);
    s+=fill(`M${x} ${y} L${lo} ${b} H${hi}Z`,gold,.8)
      +line(x,y,lo,b,amber,2)+line(x,y,hi,b,amber,2);
    const slice=(k,c,z=1)=>{
      const u=x+dx*k,v=y+h*k,w=r*k*Math.tan(q);
      return trace(u-w*cos(a),v+w*sin(a),u+w*cos(a),v-w*sin(a),c,z,8);
    };
    s+=slice(.46,blue)+slice(.46+.46*f,teal);
  } else {
    s+=wedge(x,y,dx,h,72,key==='top'?(.2+.8*f):rise)
      +fade(label(x+43,y+99,'α',blue,30),rise);
  }
  s+=line(x,y,x,b,dim,3,'8 9')+path(`M${x+19} ${b}v-19h-19`,dim,3);
  s+=dimLine(54,y,54,b,hi?teal:ink,hi||key==='given'?f:1)
    +label(31,193,'h',hi?teal:ink,30);
  const beam=slant?teal:amber;
  s+=trace(x,y,px,b,beam,key==='distance'?f:rise,slant?7:5)
    +lamp(x,y,b)+(spread?dot(px,b,4,ink):ring(px,b,blue)+label(px,342,'P',blue,27));
  if(!spread)s+=fade(label(289,166,slant?'r':'Iα',slant?teal:'#995800',31),rise);
  if(key==='point'||key==='ep')s+=fade(dot(px,b,15+(1-f)*35,blue),.22);
  if(key==='intensity'||key==='read'){
    const phase=reveal(t,.15,key==='read'?3.55:2.6);
    s+=trace(x,y,px,b,'#ad5800',phase,5)+lamp(x,y,b);
  }
  let description='';
  const row=(slot,v,c=ink,n=26,k=1)=>fade(rowText(579,92+78*slot,v,c,n),k);
  const product=(delay=0)=>row(0,'cos α',blue)+row(1,'×  cos α',teal,27,reveal(t,delay,1))+row(2,'×  cos α',teal,27,reveal(t,delay+1,1));
  switch(key){
    case 'given':s+=row(0,'גובה  h')+row(1,'זווית  α',blue,26,rise)+row(2,'עוצמה  Iα',amber,26,reveal(t,3,1));description='נתוני הפנס והכיוון לנקודה';break;
    case 'point':s+=row(0,'מה נמדוד?',ink)+row(1,'Eₚ = ?   lx',blue,32,f);description='רמת ההארה על המדרכה';break;
    case 'formula':case 'read':case 'ep':case 'intensity':case 'top':case 'height':case 'complete': {
      const first=key==='formula', rd=key==='read', tick=first?reveal(t,.8,5):f;
      const stage=rd?(t<1?'ep':t<2.2?'intensity':t<3.6?'top':'height'):key;
      const mark=(v,u,z,w,h,c)=>stage===v?fade(box(u,z,w,h,c,10),rd?1:reveal(t,0,.55)):'';
      s+=box(448,32,259,272)+mark('ep',460,48,235,57,'#dbeaff')
        +label(577,88,'Eₚ    [ lx ]',blue,34)
        +mark('intensity',460,117,60,60,'#ffedbd')+mark('top',538,117,158,60,'#dbeaff')
        +label(489,158,'Iα','#975100',32)+label(529,158,'·',ink,32)+label(618,158,'(cos α)³',blue,31)
        +trace(468,189,686,189,ink,key==='ep'?reveal(t,2,1.2):tick,4)
        +mark('height',461,206,233,68,pale)+label(577,252,'h²',teal,38);
      description=({ep:'מבקשים הארה בלוקס',intensity:'העוצמה בקנדלה בכיוון הנקודה',top:'קודם קוסינוס ואז חזקה שלישית',height:'הגובה האנכי במטרים'})[stage]||'פנס אחד מעל משטח אופקי';
      if(first)s+=fade(line(462,291,462+230*reveal(t,1,6.6),291,teal,5),1-reveal(t,6.7,1.5));
      break;
    }
    case 'factors':s+=row(0,'מרחק',teal,28,f)+row(1,'זווית פגיעה',blue,27,reveal(t,1.6))+row(2,'(cos α)³',ink,29,reveal(t,2.1));description='שתי תופעות באותה נוסחה';break;
    case 'missing':s+=row(0,'(cos α)²',teal,29)+row(1,'×  ?',blue,30,f)+row(2,'(cos α)³',ink,29,reveal(t,1.1));description='נותר להסביר גורם אחד';break;
    case 'distance':s+=row(0,'גובה אנכי  h')+row(1,'אורך הקרן  r',teal,26,f)+row(2,'r > h',blue,30,f);description='שני אורכים באותו משולש';break;
    case 'why':s+=product(1.9)+fade(line(460,296,698,296,blue,5),reveal(t,4.6,2.1));description='למה מכפילים שלוש פעמים?';break;
    case 'spread':s+=row(0,'קרוב לפנס',blue)+row(1,'רחוק מהפנס',teal,26,f)+row(2,'1 / r²',ink,30,f);description='מרחק כפול • שטח חתך גדול פי ארבעה';break;
    case 'ratio':case 'solve':s+=row(0,'ניצב ליד הזווית')+row(1,'חלקי היתר',teal,26,f)+row(2,key==='solve'?'r = h / cos α':'cos α = h / r',blue,26,f);description='יחס בין הגובה לאורך הקרן';break;
    case 'sub':s+=row(0,'במקום r²')+row(1,'( h / cos α )²',blue,28,f)+row(2,'h² / (cos α)²',teal,28,reveal(t,1.4));description='מעלים בריבוע את המונה ואת המכנה';break;
    case 'flip': {
      const u=reveal(t,.5,2.2);
      s+=box(454,52,248,232,paper)+label(578,97,u>.5?'כפל בהופכי':'חילוק בשבר')
       +fade(line(490,193,666,193,ink,3),Math.abs(2*u-1)**2)
       +label(578-77*sin(PI*u),157+90*u,'h²',teal,30)
       +label(578+48*sin(PI*u),247-90*u,'(cos α)²',blue,28);
      description='המחלק מתהפך ועוברים לכפל';break;
    }
    case 'combine':s+=product();description='מכפלה של שלושה גורמים זהים';break;
  }
  return s+caption(description);
}

function pair(key,t){
  const f=reveal(t), spacing=key==='equal'?1:key==='mirror'?reveal(t,.5,3.7):0;
  const x=275+85*spacing, b=272, y=84;
  const second=key==='pair'?reveal(t,1.6):1;
  let s=box(20,b,680,24,'#c9d7e4',7)+line(22,b,698,b,dim,3);
  for(const [i,u,c] of [[1,96,teal],[2,624,blue]]){
    const d=x-u, dir=Math.sign(d), a=atan2(d,b-y), z=i===1?f:reveal(t,1.45);
    const approach=['pair','separate'].includes(key)?z:1;
    const sector=key==='separate'?z:1;
    s+=fade(fill(`M${u} ${y}L${u} ${b}H${x}Z`,c,.08)
     +(i===1?lamp(u,y,b):'<g transform="translate(720 0) scale(-1 1)">'+lamp(720-u,y,b)+'</g>')+line(u,y,u,b,dim,3,'7 8')
     +wedge(u,y,d,b-y,61,sector)
     +fade(label(u+90*sin(a/2),y+90*cos(a/2)+12,i===1?'α₁':'α₂',c,26),sector)
     +trace(u,y,x,b,c,approach,6)
     +rowText(u+dir*55,39,'פנס '+i,c)
     +label((u+x)/2+dir*32,162,i===1?'I₁':'I₂',c,28),i===1?1:second);
  }
  s+=ring(x,b,ink)+label(x,b+45,'P',ink,28);
  if(['separate','sum','mirror','equal'].includes(key)){
    s+=fade(rowText(141,319,'Eₚ₁   [lx]',teal),key==='separate'?f:1)+fade(rowText(579,319,'Eₚ₂   [lx]',blue),key==='separate'?reveal(t,2):1);
  }
  if(key==='mirror'||key==='equal'){
    const step=(delay)=>key==='equal'?1:reveal(t,delay,.8);
    s+=fade(line(360,147,360,248,dim,3,'7 8'),step(3))
      +fade(label(360,39,'h₁ = h₂',teal,26),step(3.45))
      +fade(label(360,82,'α₁ = α₂',blue,26),step(4.35))
      +fade(label(360,126,'I₁ = I₂',ink,26),step(5.4))
      +fade(box(282,157,156,45)+label(360,188,'Eₚ₁ = Eₚ₂',ink,25),key==='equal'?f:0);
  }
  if(key==='candela') {
    s+=fade(box(276,18,168,46,'#ffe7cb')+label(360,50,'I₁ + I₂   ≠   Eₚ',ink,24),reveal(t,.25,1.5));
    s+=fade(label(360,113,'cd     ≠     lx',red,29),reveal(t,3.4,1.6));
  }
  if(key==='sum') {
    s+=trace(268,323,326,323,teal,f,4)+trace(452,323,394,323,blue,f,4)
      +fade(label(360,335,'+',ink,38),reveal(t,.85));
  }
  const text={pair:'שתי קרניים מגיעות לאותה נקודה',candela:'קנדלה מתארת את המקור בכיוון מסוים',angles:'הזוויות תלויות במיקום הנקודה',separate:'מחשבים שתי תרומות בלוקס',sum:'Eₚ   =   Eₚ₁   +   Eₚ₂',mirror:'בודקים גובה, זווית ועוצמה בכיוון הנקודה',equal:'Eₚ₁   +   Eₚ₂   =   2 × Eₚ₁'};
  return s+caption(text[key]);
}

function plan(key,t) {
  const f=reveal(t);
  const wide=['zoom','far'].includes(key);
  const zoom=wide?(key==='zoom'?f:1):0;
  const scale=1-.46*zoom;
  const half=160*scale, b=192*scale, top=191-b/2;
  const left=360-half,right=360+half;
  const across=['across','pyth','zoom','far'].includes(key);
  const by=top+(across?b/2*(key==='across'?reveal(t,.35,2):1):0);
  const far=key==='far';
  let s=box(18,top-26,684,b+52,'#cedbe9',7)+box(18,top,684,b,'#435c73',0)
   +line(24,191,wide?694:639,191,'#c7d2de',3,'27 22');
  if(!wide){
    s+=dimLine(659,top,659,top+b,paper,key==='plan'?f:1)+label(683,200,'b',paper,30);
    if(key!=='plan'){
      s+=dimLine(left,37,right,37,ink,key==='pitch'?f:1)
        +line(left,46,left,top,dim,2,'5 8')+line(right,46,right,top,dim,2,'5 8');
      s+=box(332,9,56,51,sky)+label(360,44,'L',ink,28);
    }
  }else {
    s+=fade(label(360,38,'העמוד הבא באותה שפה',ink,27),zoom);
  }
  if(!['plan','pitch'].includes(key)){
    s+=trace(left,top,360,top,gold,key==='middle'?f:1,6)
      +trace(right,top,360,top,gold,key==='middle'?reveal(t,1.5):1,6);
    if(!wide)s+=label((left+360)/2,top-10,'L/2',ink)+label((right+360)/2,top-10,'L/2',ink);
    if(across){
      s+=line(360,top,360,by,gold,5);
      if(!wide) s+=fade(path(`M343 ${top}v17h17`,paper,3)
        +label(393,top+49,'b/2',paper,25),key==='across'?reveal(t,1.75):1);
      if(key!=='across'){
        s+=trace(left,top,360,by,'#ff9a8d',key==='pyth'?f:1,7);
        if(wide)s+=trace(right,top,360,by,'#ff9a8d',zoom,7);else s+=fade(label(235,166,'ℓ',paper,31),f);
      }
    }
    s+=ring(360,top,teal)+label(360,top-15,'A',teal,26);
    if(across)s+=fade(ring(360,by,blue)+label(360,by+38,'B',paper,27),key==='across'?reveal(t,1.2):1);
  }
  if(far) {
    s+=trace(360-3*half,top,360,191,'#87e8d7',f);
    s+=dimLine(360-3*half,80,360,80,teal)+box(192,60,78,42,sky)+label(231,89,'3L/2',teal,25)+ring(360,191,blue);
  }
  for(const j of [-3,-1,1,3]){
    const x=360+j*half;
    if(x>33&&x<687&&j<3)s+=dot(x,top,16,ink)+dot(x,top,10,gold)+dot(x,top,4,paper);
  }
  const text={plan:'מבט על • שני פנסים בשפת הכביש',pitch:'מרווח מלא בין שני פנסים',middle:'שני חצאים של אותו מרווח',across:'חצי מהמרווח וחצי מרוחב הכביש',pyth:'באדום • המרחק האופקי לנקודה',zoom:'מרחיבים את שדה הראייה',far:'בטורקיז • התרומה מהעמוד הרחוק',all:'כל זוג נבדק בנפרד'};
  if(wide){
    s+=fade(label(360,305,'זוג קרוב',red,26)+(far?label(135,305,'עמוד רחוק',teal,25):''),zoom);
  }
  return s+caption(text[key]);
}
// Two matched sections of a narrow parallel bundle, at constant received flux.
function footprint(key,t){
  const a=.865*(key==='tilt'?reveal(t,.55,4.8):1), u=Math.tan(a), w=49/cos(a);
  const x=276-145*u, y=124;
  let s=box(16,16,395,321)+box(424,16,280,321)
    +label(212,56,'מבט צד',ink,28)+label(564,56,'הכתם מלמעלה',ink,27)
    +line(28,269,397,269,dim,5)+line(276,96,276,269,dim,3,'6 8')
    +fill(`M${x-w} ${y}H${x+w}L${276+w} 269H${276-w}Z`,gold,.62);
  for(let j=-2;j<=2;j++)s+=line(x+w*j/2,y,276+w*j/2,269,amber,3);
  s+=line(276-w,269,276+w,269,teal,9)
    +line(x+25*u-49*cos(a),149+49*sin(a),x+25*u+49*cos(a),149-49*sin(a),blue,7)
    +label(212,316,'חתך ניצב לקרניים',blue,25)
    +`<ellipse cx="564" cy="174" rx="${w*1.2}" ry="58.8" fill="#def6ef" stroke="${teal}" stroke-width="5"/>
      <circle cx="564" cy="174" r="58.8" fill="none" stroke="${blue}" stroke-width="4" stroke-dasharray="7 6"/>`
    +dimLine(564-w*1.2,174,564+w*1.2,174,teal)+label(564,300,'על המדרכה',teal,27);
  if(key==='area')s+=fade(label(564,97,'1 / cos α',teal,27),reveal(t,0,2.3));
  return s+caption(key==='area'?'שטח גדול יותר • פחות לוקס':'אותה אלומה • זווית פגיעה משתנה');
}
function inverse(key,t){
  const f=reveal(t,0,1.5);
  if(['target','limit','subtract','divide'].includes(key)){
    const q=key==='target'?reveal(t,.5,4.9):key==='limit'?1-.48*reveal(t,.5,4.7):.52;
    const d=115+170*q, y=92, b=249;
    let s=dimLine(360-d,37,360+d,37,ink)+box(308,10,104,49,sky)+label(360,45,'L = ?',ink,30)
      +line(20,b,700,b,dim,5);
    for (const j of [-1,1]){
      const x=360+j*d, c=j===-1?teal:blue;
      s+=fill(`M${x} ${y}V${b}H360Z`,c,.10)+line(x,y,x,b,dim,3,'6 7')
        +wedge(x,y,360-x,b-y,63)+line(x,y,360,b,c,6)
        +(j===-1?lamp(x,y,b):'<g transform="translate(720 0) scale(-1 1)">'+lamp(720-x,y,b)+'</g>');
    }
    s+=ring(360,b,ink)+label(360,143,'יעד בלוקס',ink,28);
    const split=key==='divide', bg=key==='subtract'||split, w=bg?105:0;
    if(bg){
      const half=(510-w)/2;
      s+=box(105+52*(split?1:f),277,half,56,teal,6)+box(105+half+52*(split?1:f),277,half,56,split?blue:teal,6)
        +fade(box(615-w,277-45*f,w,56,'#b9690f',6),split?0:1-f)
        +fade(label(615-w/2,315-45*f,'רקע',paper,25),split?0:1-f)
        +fade(label(157+half/2,315,'פנס אחד',paper,27)+label(157+half*1.5,315,'פנס שני',paper,27),split?f:0)
        +fade(label(105+half+52*(split?1:f),315,'שני הפנסים יחד',paper,26),split?1-f:1);
    } else s+=dimLine(360-d,b+50,360,b+50,teal)+dimLine(360,b+50,360+d,b+50,blue)
      +box(290,277,140,50,sky)+label(360,312,'L / 2',ink,28);
    return s+caption(({target:'מבט לאורך הרחוב • הנקודה נשארת באמצע',limit:'העוצמה קבועה • המרווח קובע את ההארה',subtract:'מפחיתים את תרומת הרקע הקבועה',divide:'מחלקים את היתרה בין שני פנסים שווים'})[key]);
  }
  const x=101,y=73,b=279,p=333;
  const z=key==='inverse'?reveal(t,0,1.5):1;
  let s=box(16,17,355,320)+line(35,b,354,b,dim,5)
    +fill(`M${x} ${y}V${b}H${p}Z`,gold,.42)+wedge(x,y,p-x,b-y,64,z)
    +line(x,y,p,b,amber,6)+line(x,y,x,b,dim,3,'6 7')+lamp(x,y,b)
    +label(x+39,y+91,'α',blue,32)+label(44,192,'h',teal,30)
    +label(267,159,'Iα',ink,30)+ring(p,b,blue)+label(p,321,'P',blue,26);
  // Trace the relevant side as each algebraic operation is performed.
  if(key==='isolate')s+=dimLine(51,y,51,b,teal,f)+box(21,157,44,48)+label(44,192,'h',teal,30);
  if(key==='power')s+=trace(x,y,p,b,'#b86d0d',reveal(t,0,2.5),6)+lamp(x,y,b)+ring(p,b,blue);
  if(key==='root'||key==='third'){
    const k=key==='root'?reveal(t,.1,3.8):1;
    s+=path(`M${x} ${y+65} A65 65 0 0 0 ${x+65*sin(k*atan2(p-x,b-y))} ${y+65*cos(k*atan2(p-x,b-y))}`,teal,6);
  }
  const screen=(a,b,c)=>box(383,17,322,320,ink,22)+box(398,34,292,183,'#eaf6ff')
    +label(544,97,a,ink,30)+fade(label(544,177,b,teal,32),f)
    +fade(label(544,134,'=',blue,33),f)+label(544,286,c,paper,26);
  if(key==='offset')s+=trace(x,b,p,b,teal,f,7)+label(217,319,'ℓ',teal,33);
  const [a,v,c,title]=({
    isolate:['Eₚ × h²','Iα × (cos α)³','× h²','כופלים בשני האגפים ומבטלים את המכנה'],
    power:['(Eₚ × h²) / Iα','(cos α)³','÷ Iα','החזקה חלה על הקוסינוס כולו'],
    root:['∛((Eₚ × h²) / Iα)','cos α','Ans ^ (1 ÷ 3)','מוציאים שורש שלישי מכל המנה'],
    third:['Ans ^ (1 ÷ 3)','cos α','DEG','קיבלנו את הקוסינוס של הזווית'],
    inverse:['cos⁻¹(Ans)','α','DEG   SHIFT   COS','קוסינוס הפוך נותן את הזווית במעלות'],
    offset:['h × tan α','ℓ','DEG   TAN','המרחק האופקי נמדד במטרים']
  })[key];
  return s+screen(a,v,c)+caption(title);
}
function spacing(t){
  const f=reveal(t,0,1.4);
  return box(18,15,684,53,paper)+label(402,51,'על קו הפנסים בלבד',ink,26)
    +box(18,84,684,242,'#39536d',10)+line(33,205,687,205,'#a6bdd0',3,'20 16')
    +fill('M114 84H360V205Z',gold,.17)+line(114,84,360,205,'#ffad91',6)
    +line(360,84,360,205,paper,5)+path('M339 84v21h21',paper,3)
    +line(114,84,360,84,gold,7)+trace(360,84,606,84,gold,f,7)
    +ring(114,84,ink)+ring(606,84,ink)+ring(360,84,teal)+ring(360,205,blue)
    +label(108,48,'L = 2ℓ',teal,28)+label(386,128,'A',gold,26)
    +label(230,122,'L/2',gold,27)+label(491,122,'L/2',gold,27)
    +label(188,190,'ℓ',paper,31)+label(411,158,'b/2',paper,28)
    +label(360,249,'B',paper,27)+label(360,301,'L = 2 × √(ℓ² − (b/2)²)',gold,32)
    +caption('במרכז הכביש מכפילים רק את הרכיב לאורך הרחוב');
}
export function render(i,t){
  const [at,key]=script[i];
  if(key==='correct')return spacing(t);
  if(key==='tilt'||key==='area')return footprint(key,t);
  if(at<583.53)return elevation(key,t);
  if(at<612.01)return pair(key,t);
  if(at<635.36)return plan(key,t);
  return inverse(key,t);
}
