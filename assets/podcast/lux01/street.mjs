// Side view, plan and inverse construction share the same horizontal receiving plane.
// The page-19 equation is the starting point for the two derivations.
const tex = String.raw;
const point = tex`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
const byRay = tex`E_P=\frac{I_\alpha\cdot\cos\alpha}{r^2}`;
const cube = tex`(\cos\alpha)^3=\frac{E_P\cdot h^2}{I_\alpha}`;
const script = [
  [558.41,'given','מה כבר ידוע לנו?', 'מודדים את הגובה במאונך למדרכה. לפי הזווית קוראים מהגרף את עוצמת האור בכיוון הנקודה.'],
  [564.10,'point','כמה אור מגיע לנקודה?', 'הנקודה הכחולה היא המקום שבו רוצים לדעת את רמת ההארה בלוקס.'],
  [568.08,'formula','הארה על משטח אופקי', 'הנוסחה מקשרת בין עוצמת האור בכיוון הקרן לבין ההארה שהפנס יוצר בנקודה.',point,19],
  [573.10,'top','במונה • עוצמה וכיוון','מחשבים את הקוסינוס של הזווית ורק אז מעלים את התוצאה בחזקה שלישית.',point,19],
  [580.74,'height','במכנה • הגובה בריבוע','הגובה נמדד ממקור האור עד מישור המדרכה, במטרים.',point,19],
  [588.34,'distance','הקרן עוברת באלכסון','הקרן עוברת דרך ארוכה מהגובה. מה יקרה אם נשתמש באורך שלה במקום בגובה?',point,19],
  [592.44,'why','מאיפה הגיעו שלושה גורמים?', 'נפריד בין שני דברים. כמה רחוק האור עובר ובאיזו זווית הוא פוגע במדרכה.',point,19],
  [597.99,'ray','אותו חישוב לפי אורך הקרן','זו דרך שקולה לחשב הארה. כשמשתמשים במרחק האלכסוני נדרש גורם קוסינוס אחד בלבד.',byRay],
  [604.77,'tilt','פגיעה אלכסונית מפזרת את האור','הקו הכחול ניצב לקרן. על המדרכה אותה אלומה צרה נפרשת לרוחב גדול יותר, ולכן ההארה פוחתת.',byRay],
  [610.29,'spread','גם המרחק משפיע','ככל שהמרחק גדל, אותה אלומה מכסה שטח גדול יותר. לכן מחלקים בריבוע המרחק.',byRay],
  [615.45,'ratio','חוזרים למשולש','הגובה הוא הניצב שליד הזווית. מחלקים אותו באורך הקרן, שהוא היתר, כדי לקבל את הקוסינוס.',tex`\cos\alpha=\frac{h}{r}`],
  [619.88,'solve','מבודדים את אורך הקרן','מכפילים באורך הקרן ומחלקים בקוסינוס. כעת האורך כתוב בעזרת הגובה והזווית.',tex`r\cdot\cos\alpha=h\quad\Rightarrow\quad r=\frac{h}{\cos\alpha}`],
  [623.34,'sub','מציבים במקום המרחק','מעלים בריבוע את השבר כולו. גם הגובה וגם הקוסינוס עולים בריבוע.',tex`E_P=\frac{I_\alpha\cdot\cos\alpha}{\left(\frac{h}{\cos\alpha}\right)^2}`],
  [627.52,'flip','חילוק בשבר הופך לכפל בהופכי','הופכים רק את השבר שמחלקים בו. הריבוע של הקוסינוס עובר למעלה והגובה בריבוע נשאר למטה.',tex`E_P=I_\alpha\cdot\cos\alpha\cdot\frac{(\cos\alpha)^2}{h^2}`],
  [632.87,'combine','גורם אחד ועוד שניים','גורם אחד מהפגיעה האלכסונית ושניים מהחלפת המרחק בגובה. שלושתם מוכפלים זה בזה.',tex`\cos\alpha\cdot (\cos\alpha)^2=(\cos\alpha)^3`],
  [637.28,'complete','בחזרה לנוסחת מה״ט','קיבלנו בדיוק את הצורה שבנוסחאון, עם הגובה בריבוע במכנה.',point,19],
  [641.84,'match','איזה מרחק מתאים לכל חזקה?', 'עם אורך הקרן משתמשים בקוסינוס אחד. עם הגובה משתמשים בקוסינוס בשלישית. כל זוג מתאר את אותה ההארה.',point,19],
  [650.04,'pair','מפנס אחד לשניים','עכשיו שני פנסים מאירים נקודה אחת. כל קרן יוצרת משולש משלה.'],
  [654.51,'candela','האם מספיק לחבר קנדלות?', 'עוצמות האור לבדן אינן מספרות כמה אור יגיע לנקודה. צריך להביא בחשבון את המרחק ואת הזווית.'],
  [663.17,'angles','לכל פנס זווית משלו','בוחרים לכל פנס את העוצמה המתאימה לכיוון שלו. היא עשויה להשתנות גם כששני הפנסים מאותו דגם.'],
  [670.95,'separate','מחשבים כל תרומה בנפרד','פעם אחת מציבים את נתוני הפנס השמאלי ופעם נוספת את נתוני הימני. כל תוצאה מתקבלת בלוקס.',point,19],
  [677.28,'sum','מחברים לוקס באותה נקודה','זהו עקרון הסופרפוזיציה. מחברים את ההארות שכל פנס יוצר באותה נקודה על אותו מישור.',tex`E_{P,\mathrm{total}}=E_{P,1}+E_{P,2}`],
  [681.51,'mirror','מתי אפשר לכפול בשתיים?', 'בדוגמה שני פנסים זהים בגובה שווה ומכוונים באופן סימטרי. בנקודת האמצע התרומות שוות.',tex`E_{P,1}=E_{P,2}\;\Rightarrow\;E_{P,\mathrm{total}}=2E_{P,1}`],
  [686.14,'plan','עוברים למבט על','מסתכלים מלמעלה. העיגולים הם היטלי הפנסים על שפת הכביש. גובה העמוד אינו נראה כאן.'],
  [692.18,'pitch','המרווח בין עמודים סמוכים','מודדים לאורך אותה שפה, ממרכז היטל אחד למרכז הבא. המרחק המלא מסומן באות גדולה.'],
  [696.65,'middle','נקודה על שפת הכביש','הנקודה נמצאת בדיוק באמצע, על הקו בין שני העמודים. כל אחד מהם רחוק ממנה בחצי המרווח.',tex`l_A=\frac{L}{2}`],
  [704.75,'across','נקודה במרכז הכביש','מנקודת האמצע שעל השפה מתקדמים בניצב עד מרכז הכביש. עברנו חצי מרוחב הכביש.'],
  [713.42,'pyth','פיתגורס במבט על','האלכסון האדום שוכב כולו במישור הכביש. רק עכשיו אפשר לעבור למבט צד ולצרף את הגובה.',tex`l_B=\sqrt{\left(\frac{L}{2}\right)^2+\left(\frac{b}{2}\right)^2}`],
  [716.38,'zoom','מה עם העמודים הבאים?', 'הזוג הקרוב נשאר באמצע. מימין ומשמאל מתגלים העמודים הבאים באותה שורה.'],
  [722.83,'far','בודקים גם את הזוג הרחוק','במרווחים שווים ההפרש לאורך הרחוב הוא מרווח וחצי לכל צד. מוסיפים גם את ההפרש לרוחב.',tex`l_{\mathrm{far}}=\sqrt{\left(\frac{3L}{2}\right)^2+\left(\frac{b}{2}\right)^2}`],
  [727.94,'all','סימטריה בין זוגות','אם כל זוג סימטרי, מחשבים פנס קרוב ופנס רחוק ומכפילים כל תרומה בשתיים. כוללים את הפנסים שבשאלה.'],
  [731.25,'target','מתחילים מהארה מבוקשת','בדוגמה מבקשים לקבל 15 לוקס בנקודה. היכן נציב פנס יחיד כדי להשיג את ההארה המבוקשת?'],
  [742.19,'assume','דוגמה להמחשת החישוב ההפוך','נניח לצורך ההדגמה בלבד גובה של 5 מטרים ועוצמת אור קבועה של 3,000 קנדלה. הנעלם הוא הזווית.',point,19],
  [749.01,'multiply','כופלים בגובה בריבוע','כופלים את שני אגפי המשוואה באותו גורם. כך מתבטל המכנה.',tex`E_P\cdot h^2=I_\alpha\cdot(\cos\alpha)^3`],
  [752.15,'divide','מחלקים בעוצמת האור','מחשבים את השבר כולו. מה שהתקבל הוא הקוסינוס בחזקה שלישית, עדיין אין לנו זווית.',cube],
  [756.89,'power','איך מבטלים חזקה שלישית?', 'מחפשים מספר שכאשר כופלים אותו בעצמו שלוש פעמים מקבלים את תוצאת השבר.',cube],
  [764.06,'root','שורש שלישי של כל המנה','עוטפים את השבר כולו בשורש שלישי. במחשבון אפשר גם להשתמש בתוצאת החישוב הקודם.',tex`\cos\alpha=\sqrt[3]{\frac{E_P\cdot h^2}{I_\alpha}}`],
  [767.28,'third','אותה פעולה בחזקת שליש','במחשבון מקלידים שליש בסוגריים בתור המעריך. מקבלים את הקוסינוס.',tex`\cos\alpha=\left(\frac{E_P\cdot h^2}{I_\alpha}\right)^{1/3}`],
  [774.22,'check','בדיקה לפני חישוב הזווית','במקרה הזה מצפים לערך בין אפס לאחת. תוצאה גדולה מאחת מעידה שהיעד אינו אפשרי בהנחות האלה.'],
  [778.08,'inverse','מחשבים זווית במעלות','בוחרים מצב מעלות ומפעילים קוסינוס הפוך על התוצאה. זו פעולת ארקוסינוס.',tex`\alpha=\arccos(0.5)=60^\circ`],
  [782.80,'offset','מהזווית למרחק על הקרקע','המרחק האופקי הוא הניצב שמול הזווית. הגובה הוא הניצב שלידה.',tex`\tan\alpha=\frac{l}{h}\quad\Rightarrow\quad l=h\cdot\tan\alpha`],
  [787.28,'result','מיקום הפנס בדוגמה','המרחק מתקבל במטרים ונמדד על הקרקע בין היטל הפנס לנקודה הנדרשת.',tex`l=5\cdot\tan 60^\circ\approx 8.66\,\mathrm{m}`],
  [791.65,'constant','ההנחה שאפשרה את החישוב','הקו האופקי מסמן עוצמה קבועה בתחום הזוויות הנבדק. זו הנחה לצורך הדוגמה בלבד.'],
  [796.77,'curve','מה משתנה כשהעוצמה תלויה בזווית?', 'בגרף משתנה קוראים לכל זווית את העוצמה שלה, מחשבים הארה ומשווים ליעד. בודקים אילו זוויות מתאימות.',point,19]
];
export const rows = script.map(([start,,...rest])=>[start,...rest]);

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
  const tilt=key==='tilt', spread=key==='spread';
  const x=120,y=66,b=303,h=b-y,px=tilt||spread?344:397,dx=px-x;
  const a=atan2(dx,h),r=hypot(dx,h),f=reveal(t);
  const hi=['height','ratio','solve'].includes(key);
  const slant=['distance','ray','spread','ratio','solve','match'].includes(key);
  const rise=key==='given'?reveal(t,1.15,1.25):1;
  let s=box(22,b,419,24,'#c9d7e4',7)+line(22,b,441,b,dim,3);
  for(let u=53;u<440;u+=53)s+=line(u,b+5,u,b+20,'#f2f7fc',3);
  s+=fill(`M${x} ${y}L${x} ${b}H${px}Z`,'#ffedbd',rise*.68);
  if(tilt||spread){
    // Same narrow bundle cut first perpendicular to the ray, then by the pavement.
    const q=tilt ? .142 : .112, lo=x+h*Math.tan(a-q), hi=x+h*Math.tan(a+q);
    s+=fill(`M${x} ${y} L${lo} ${b} H${hi}Z`,gold,.8)
      +line(x,y,lo,b,amber,2)+line(x,y,hi,b,amber,2);
    const slice=(k,c,z=1)=>{
      const u=x+dx*k,v=y+h*k,w=r*k*Math.tan(q);
      return trace(u-w*cos(a),v+w*sin(a),u+w*cos(a),v-w*sin(a),c,z,8);
    };
    if(tilt)s+=slice(1,blue,reveal(t,0,1.5))+trace(lo,b,hi,b,teal,reveal(t,1.8,1.75),9);
    else s+=slice(.46,blue)+slice(.46+.46*f,teal);
  } else {
    s+=wedge(x,y,dx,h,72,key==='top'?f:rise)
      +fade(label(x+43,y+99,'α',blue,30),rise);
  }
  s+=line(x,y,x,b,dim,3,'8 9')+path(`M${x+19} ${b}v-19h-19`,dim,3);
  s+=dimLine(54,y,54,b,hi?teal:ink,hi||key==='given'?f:1)
    +label(31,193,'h',hi?teal:ink,30);
  const beam=slant?teal:amber;
  s+=trace(x,y,px,b,beam,slant?f:rise,slant?7:5)
    +lamp(x,y,b)+(tilt||spread?dot(px,b,4,ink):ring(px,b,blue)+label(px,342,'P',blue,27));
  if(!tilt&&!spread)s+=fade(label(289,166,slant?'r':'Iα',slant?teal:'#995800',31),rise);
  if(key==='point')s+=fade(dot(px,b,15+(1-f)*34,blue),.22);
  let description='';
  const row=(slot,v,c=ink,n=26,k=1)=>fade(rowText(579,92+78*slot,v,c,n),k);
  const product=(delay=0)=>row(0,'cos α',blue)+row(1,'×  cos α',teal,26,reveal(t,delay,1))+row(2,'×  cos α',teal,26,reveal(t,delay+.85,1));
  switch(key){
    case 'given':s+=row(0,'גובה  h')+row(1,'זווית  α',blue,26,rise)+row(2,'עוצמה  Iα',amber,26,reveal(t,3,1));description='נתוני הפנס והכיוון לנקודה';break;
    case 'point':s+=row(0,'מה נמדוד?',ink)+row(1,'Eₚ = ?   lx',blue,32,f);description='רמת ההארה על המדרכה';break;
    case 'formula':case 'top':case 'height':case 'complete': {
      const top=key==='top', bottom=key==='height';
      s+=box(452,62,250,211,paper)+label(577,107,'הארה בנקודה',ink,27)
        +box(462,128,230,54,top?'#ffedbd':sky)+label(577,164,'Iα · (cos α)³',top?'#945000':ink,30)
        +trace(474,190,681,190,ink,key==='formula'||key==='complete'?f:1,3)
        +box(462,201,230,54,bottom?pale:sky)+label(577,238,'h²',bottom?teal:ink,33);
      description=top?'העוצמה בכיוון הנקודה והזווית':bottom?'הגובה האנכי נמדד במטרים':'פנס אחד מעל משטח אופקי';break;
    }
    case 'distance':s+=row(0,'גובה אנכי  h')+row(1,'אורך הקרן  r',teal,26,f)+row(2,'r > h',blue,30,f);description='שני אורכים באותו משולש';break;
    case 'why':s+=product();description='למה מכפילים שלוש פעמים?';break;
    case 'ray':s+=row(0,'לפי הקרן',teal)+row(1,'cos α',blue,30,f)+row(2,'÷  r²',teal,30,f);description='אורך הקרן וקוסינוס אחד';break;
    case 'tilt':s+=row(0,'ניצב לקרן',blue)+row(1,'על המדרכה',teal,26,reveal(t,1.8))+row(2,'cos α',ink,29,reveal(t,2.7));description='חתכים של אותה אלומת אור';break;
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
    case 'match':s+=row(0,'שני זוגות נכונים')+row(1,'r²    ↔    cos α',teal,26,f)+row(2,'h²    ↔    (cos α)³',blue,25,reveal(t,1.7));description='בוחרים שורה אחת בשלמותה';break;
  }
  return s+caption(description);
}

function pair(key,t){
  const f=reveal(t), spacing=key==='mirror'?reveal(t,0,2.05):0;
  const x=275+85*spacing, b=272, y=84;
  const second=key==='pair'?reveal(t,1.6):1;
  let s=box(20,b,680,24,'#c9d7e4',7)+line(22,b,698,b,dim,3);
  for(const [i,u,c] of [[1,96,teal],[2,624,blue]]){
    const d=x-u, dir=Math.sign(d), a=atan2(d,b-y), z=i===1?f:reveal(t,1.45);
    const approach=['pair','separate'].includes(key)?z:1;
    const sector=key==='angles'?z:1;
    s+=fade(fill(`M${u} ${y}L${u} ${b}H${x}Z`,c,.08)
     +(i===1?lamp(u,y,b):'<g transform="translate(720 0) scale(-1 1)">'+lamp(720-u,y,b)+'</g>')+line(u,y,u,b,dim,3,'7 8')
     +wedge(u,y,d,b-y,61,sector)
     +fade(label(u+90*sin(a/2),y+90*cos(a/2)+12,i===1?'α₁':'α₂',c,26),sector)
     +trace(u,y,x,b,c,approach,6)
     +rowText(u+dir*55,39,'פנס '+i,c)
     +label((u+x)/2+dir*32,162,i===1?'I₁':'I₂',c,28),i===1?1:second);
  }
  s+=ring(x,b,ink)+label(x,b+45,'P',ink,28);
  if(['separate','sum','mirror'].includes(key)){
    s+=fade(rowText(141,319,'Eₚ₁   [lx]',teal),key==='separate'?f:1)+fade(rowText(579,319,'Eₚ₂   [lx]',blue),key==='separate'?reveal(t,2):1);
  }
  if(key==='candela') {
    s+=fade(box(276,18,168,46,'#ffe7cb')+label(360,50,'I₁ + I₂   ≠   Eₚ',ink,24),reveal(t,.25,1.5));
    s+=fade(label(360,113,'cd     ≠     lx',red,29),reveal(t,3.4,1.6));
  }
  if(key==='sum') {
    s+=trace(268,323,326,323,teal,f,4)+trace(452,323,394,323,blue,f,4)
      +fade(label(360,335,'+',ink,38),reveal(t,.85));
  }
  const text={pair:'שתי קרניים מגיעות לאותה נקודה',candela:'קנדלה מתארת את המקור בכיוון מסוים',angles:'הזוויות תלויות במיקום הנקודה',separate:'מחשבים שתי תרומות בלוקס',sum:'Eₚ   =   Eₚ₁   +   Eₚ₂',mirror:'באמצע • שתי תרומות שוות'};
  return s+caption(text[key]);
}

function plan(key,t) {
  const f=reveal(t);
  const wide=['zoom','far','all'].includes(key);
  const zoom=wide?(key==='zoom'?f:1):0;
  const scale=1-.46*zoom;
  const half=160*scale, b=192*scale, top=191-b/2;
  const left=360-half,right=360+half;
  const across=['across','pyth','zoom','far','all'].includes(key);
  const by=top+(across?b/2*(key==='across'?reveal(t,.35,2):1):0);
  const far=key==='all'||key==='far';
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
    s+=fade(label(360,42,'העמודים הבאים באותה שפה',ink,27),zoom);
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
        if(wide)s+=trace(right,top,360,by,'#ff9a8d',zoom,7);
      }
    }
    s+=ring(360,top,teal)+label(360,top-15,'A',teal,26);
    if(across)s+=fade(ring(360,by,blue)+label(360,by+38,'B',paper,27),key==='across'?reveal(t,1.2):1);
  }
  if(far) {
    s+=trace(360-3*half,top,360,191,'#87e8d7',key==='far'?f:1)
      +trace(360+3*half,top,360,191,'#87e8d7',key==='far'?reveal(t,1.3):1);
    s+=dimLine(360-3*half,80,360,80,teal)+box(192,60,78,42,sky)+label(231,89,'3L/2',teal,25)+ring(360,191,blue);
  }
  for(const j of [-3,-1,1,3]){
    const x=360+j*half;
    if(x>33&&x<687)s+=dot(x,top,16,ink)+dot(x,top,10,gold)+dot(x,top,4,paper);
  }
  const text={plan:'מבט על • שני פנסים בשפת הכביש',pitch:'מרווח מלא בין שני פנסים',middle:'שני חצאים של אותו מרווח',across:'חצי מהמרווח וחצי מרוחב הכביש',pyth:'באדום • המרחק האופקי לנקודה',zoom:'מרחיבים את שדה הראייה',far:'בטורקיז • מהעמודים הרחוקים',all:'כל זוג נבדק בנפרד'};
  if(wide){
    const emphasize=key==='all'?reveal(t,0,.9):0;
    const remote=key==='all'?reveal(t,1,.9):0;
    s+=fade(label(360,303,'זוג קרוב',red,25)+(far?label(135,303,'זוג רחוק',teal,25)+label(585,303,'זוג רחוק',teal,25):''),zoom);
    if(emphasize)s+=fade(dimLine(left,266,right,266,red),emphasize);
    for(const x of [360-3*half,360+3*half])s+=fade(line(x,top-18,x,top-34,teal),remote);
  }
  return s+caption(text[key]);
}

function calculator(key,t){
  const f=reveal(t),h=152,x=100,y=117,b=y+h;
  const angle=PI/3;
  const offset=h*Math.tan(angle);
  const px=x+offset;
  const solved=['inverse','offset','result'].includes(key);
  const target=key==='target';
  const header=target?'יעד ההארה הנתון':'דוגמה • עוצמת אור קבועה';
  let s=box(20,14,680,55,ink)+label(360,51,header,paper,27);
  const lx=key==='target'?fade(rowText(345,326,'15 lx',blue,32),reveal(t,3.5)):label(px-11,313,'15 lx',blue,26);
  const poleX=key==='target'?x+105*(1-reveal(t,5.4,3.9)):x;
  s+=line(26,b,379,b,dim,5)
    +fill(`M${poleX} ${y}V${b}H${px}Z`,'#ffedbd',.92)
    +line(poleX,y,poleX,b,ink,2,'6 6')
    +wedge(poleX,y,px-poleX,h,54,key==='inverse'?f:1)
    +line(poleX,y,px,b,amber,5)
    +lamp(poleX,y,b)
    +fade(label(poleX+34,y+80,solved?'60°':'α ?',blue,27),key==='inverse'?f:1)
    +ring(px,b,blue)+lx;
  if(!target)s+=label(poleX-68,y+84,'5 m',ink,24)+label((poleX+px)/2+36,y+38,'3000 cd',ink,25);
  if(key==='offset'||key==='result')s+=trace(poleX,b,px,b,teal,key==='offset'?f:1)
      +label((poleX+px)/2,313,key==='result'?'8.66 m':'l',teal,30);
  if(target){
    s+=box(413,111,283,146,paper)+label(554,161,'מיקום הפנס',ink,29)
      +dimLine(461,205,645,205,blue,reveal(t,3))+box(520,174,65,59,paper)+label(552,215,'?',blue,38);
    return s+caption('משנים את מיקום הפנס, הנקודה נשארת קבועה');
  }
  const screen=(expr,value,extra='')=>box(393,95,307,228,ink,24)+box(405,109,283,109,'#e8f7fb')
    +label(546,148,expr,ink,29)+fade(label(546,200,value,teal,35),f)
    +label(546,281,extra,paper,26);
  let text;
  switch(key){
    case 'assume':s+=screen('Eₚ = 15 lx','α = ?','DEG');text='הגובה והעוצמה הם הנחות להדגמה';break;
    case 'multiply':s+=screen('15 × 5²','375','Eₚ × h²');text='כפל • מסלקים את המכנה';break;
    case 'divide':s+=screen('375 ÷ 3000','0.125','(cos α)³');text='חילוק • מבודדים את החזקה השלישית';break;
    case 'power':s+=screen('? × ? × ?','0.125','(cos α)³');text='שלושה גורמים שווים';break;
    case 'root':s+=screen('∛0.125','0.5','cos α');text='השורש השלישי מבטל את החזקה';break;
    case 'third':s+=screen('0.125 ^ (1 ÷ 3)','0.5','cos α');text='מחשבים את כל המנה לפני ההעלאה בחזקה';break;
    case 'check': {
      s+=box(396,104,300,196,paper)+label(546,149,'cos α = 0.5',blue,30)+line(435,218,656,218,teal,6);
      for(let j=0;j<=2;++j) s+=line(435+j*110.5,207,435+j*110.5,229,ink,4)+label(435+j*110.5,269,String(j/2));
      s+=ring(435+110.5*f,218,blue);text='הערך נמצא בתחום המתאים';break;
    }
    case 'inverse':s+=screen('cos⁻¹(0.5)','60°','DEG   SHIFT   COS');text='קוסינוס הפוך נותן זווית';break;
    case 'offset':s+=screen('tan 60°','l / 5','DEG');text='המרחק האופקי חלקי הגובה';break;
    case 'result':s+=screen('5 × tan 60°','8.660254…','DEG');text='המרחק על הקרקע • במטרים';break;
  }
  return s+caption(text);
}

// An illustrative, non-manufacturer curve. Same h and target as in the calculator.
function distribution(key,t){
  const constant=key==='constant';
  const intensity=a=>constant?3000:3000-1800*sin(a)**2;
  // Find the point where this example curve produces the target on a horizontal plane.
  let lo=0,hi=PI/2;
  for(let n=0;n<28;n++){
    const trial=(lo+hi)/2;
    if(intensity(trial)*cos(trial)**3/25>15)lo=trial;
    else hi=trial;
  }
  const angle=(lo+hi)/2;
  const a=angle*reveal(t,0,constant?2.5:5.1);
  const I=intensity(a),lx=I*cos(a)**3/25;
  const X=a=>70+365*a/(PI/2),Y=i=>297-i*.064;
  let curve='M70 105';
  for(let j=1;j<=90;j++){
    const q=j*PI/180;
    curve+='L'+X(q)+' '+Y(intensity(q));
  }
  let s=label(235,43,'עוצמת האור לפי הזווית',ink,28)
    +path('M70 72V297H447',dim,4)+label(34,86,'cd',ink,23)
    +path(curve,blue,6)+line(X(a),297,X(a),Y(I),teal,4,'5 7')
    +line(70,Y(I),X(a),Y(I),teal,3,'5 7')+ring(X(a),Y(I),teal);
  for(let j=0;j<=90;j+=30)s+=label(X(j*PI/180),333,j+'°',ink,24);
  s+=box(470,37,232,289,paper)+label(586,86,(a*180/PI).toFixed(1)+'°',ink,31)
    +label(586,142,Math.round(I)+' cd',blue,29)
    +line(497,173,675,173,'#ccdae7',3)
    +label(586,222,lx.toFixed(1)+' lx',teal,31)
    +label(586,283,'יעד של 15 לוקס',ink,24);
  return s+caption(constant?'דוגמה • עוצמה קבועה בכל הכיוונים':'עקומה להמחשה • חיפוש הזווית המתאימה');
}
export function render(i,t){
  const [at,key]=script[i];
  if(at<650)return elevation(key,t);
  if(at<686)return pair(key,t);
  if(at<731)return plan(key,t);
  if(at<791)return calculator(key,t);
  return distribution(key,t);
}
