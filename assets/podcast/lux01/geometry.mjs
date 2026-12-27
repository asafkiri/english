// Clock values refer to the uninterrupted narration. All poses are functions of time.
const tex = String.raw;
const tangent = tex`\tan\alpha=\frac{\ell}{h}`;
const inverse = tex`\alpha=\tan^{-1}\!\left(\frac{\ell}{h}\right)`;
const normalized = tex`I_\alpha=I_{\mathrm{rel},\alpha}\cdot\frac{\phi_{\mathrm{lm}}}{1000}`;
export const rows = [
  [290.7,'מהפנס אל הסדק במדרכה','נקודת הבדיקה P נמצאת בסדק. נעקוב אחרי קרן אחת שמגיעה אליה מהפנס.'],
  [298.4,'איך מציירים מרחב על דף?','נפריד בין אורך, רוחב וגובה. במבט מלמעלה רואים את המרחקים על הקרקע. בחתך מהצד נוסיף את הגובה.'],
  [304.95,'מבט על • המדרכה','כשמביטים ישר מלמעלה, הפנס מסתיר את הנקודה שנמצאת בדיוק מתחתיו.'],
  [310.2,'היטל הפנס על המדרכה','נוריד קו אנכי ממרכז הפנס עד המדרכה. נקודת המפגש O היא ההיטל. שימו לב להבדל בין ההיטל לבסיס העמוד.'],
  [316.4,'שתי נקודות על הקרקע','מחפשים את המרחק הישר מההיטל O אל הסדק P. שתי הנקודות נמצאות באותו גובה.'],
  [320.4,'המרחק האופקי','האורך ℓ נמדד על המדרכה. גם כשהקו אלכסוני בשרטוט, כולו נמצא במישור אופקי.'],
  [324.15,'לאורך ולרוחב','שני ההפרשים נמדדים בכיוונים מאונכים זה לזה. חיבור אורכיהם ייתן מסלול עם פנייה.'],
  [326.85,'היתר במבט על','הקטע הישר מול הזווית הישרה הוא היתר. לכן נוכל למצוא את אורכו בעזרת משפט פיתגורס.',tex`\ell^2=(\Delta x)^2+(\Delta y)^2`],
  [333.2,'שורש של כל הסכום','מעלים בריבוע כל אחד משני ההפרשים, מחברים ורק אז מוציאים שורש. כשמודדים במטרים, גם התוצאה במטרים.',tex`\ell=\sqrt{(\Delta x)^2+(\Delta y)^2}`],
  [339,'לאן נעלם הגובה?','במבט על, הפנס וההיטל שלו נראים באותו מקום. כדי לראות את הגובה נצטרך לשנות את כיוון המבט.'],
  [343.2,'מדמיינים לוח זכוכית','נעמיד לוח שקוף לאורך הקו הכחול. הפנס, ההיטל והסדק נמצאים כולם במישור של הלוח.'],
  [348.8,'שלוש נקודות באותו חתך','מהפנס יורדים אנכית אל ההיטל O ומשם ממשיכים על המדרכה עד הסדק P.'],
  [355.8,'מסתכלים ישר אל הלוח','נסובב את המבט עד שהלוח פונה אלינו. הקטע הכחול נשאר אותו קטע לאורך כל הסיבוב.'],
  [359.85,'משולש חדש בחתך האנכי','הזווית הישרה נמצאת כעת בנקודת ההיטל O, בין האנך למדרכה.'],
  [363.3,'מה קרה ליתר הקודם?','במבט על, המרחק הכחול היה היתר שבין שתי הנקודות על הקרקע.'],
  [367.45,'אותו אורך בתפקיד חדש','בחתך האנכי ℓ הוא אחד הניצבים. הוא נוגע בזווית הישרה בבסיס האנך.'],
  [374.1,'הניצב האנכי','הגובה h הוא הפרש הגבהים בין הפנס לבין המישור האופקי שבו נמצאת הנקודה P.'],
  [378.55,'מהפנס ישירות לסדק','קרן האור עוברת באלכסון. היא מחברת את קודקוד המשולש עם הסדק במדרכה.'],
  [383.5,'אורך הקרן','הסימון r מציין כאן את המרחק הישר מהפנס לסדק. זהו היתר של המשולש האנכי.',tex`r^2=h^2+\ell^2\quad\Rightarrow\quad r=\sqrt{h^2+\ell^2}`],
  [388,'כיוון הקרן','הקודקוד של זווית ההארה נמצא בפנס. נתחיל למדוד ממנו כלפי מטה.'],
  [392.85,'מאיפה מודדים את אלפא?','זווית α נמדדת מהאנך היורד מהפנס עד לקרן שפונה אל הסדק. מדידה מהקרקע תיתן את הזווית המשלימה ל־90 מעלות.',undefined,19],
  [402.6,'מה קורה כשמתרחקים?','גובה הפנס נשאר קבוע. ככל שנקודת הבדיקה רחוקה יותר מההיטל, הקרן נוטה יותר הצדה והזווית גדלה.'],
  [407.95,'מהמרחקים אל הזווית','נזהה את שני הניצבים ביחס לזווית המסומנת ליד הפנס.'],
  [412.3,'מול הזווית ולידה','הקטע הכחול נמצא מול α. הגובה הירוק הוא הניצב שליד α. הקטע הכתום הוא היתר.'],
  [418.6,'טנגנס • מול חלקי ליד','שני הניצבים ידועים. טנגנס מקשר ישירות בינם לבין הזווית, גם בלי לחשב את אורך הקרן.',tangent],
  [426.6,'קיבלנו יחס. איפה הזווית?','שני האורכים נמדדו באותן יחידות ולכן היחידות מצטמצמות. תוצאת החילוק היא מספר שעדיין צריך להמיר לזווית.',tangent],
  [434.3,'הפעולה ההפוכה לטנגנס','הפעולה ההפוכה מקבלת את היחס ומחזירה זווית. הסימון כאן מציין ארקטנגנס. טעות נפוצה היא לחשב את ההופכי של הטנגנס.',inverse],
  [437.1,'בודקים מצב מעלות','חפשו בתצוגת המחשבון את הסימון DEG, כדי לקבל את הזווית במעלות כמו בגרף הפיזור.',inverse],
  [440.45,'במחשבון • SHIFT ואחריו tan','במחשבון שבו הפעולה ההפוכה מסומנת מעל מקש הטנגנס, לוחצים תחילה על SHIFT ואז על tan.',inverse],
  [446.1,'מכניסים את כל המנה','בתוך הסוגריים מחלקים את המרחק האופקי בגובה. סוגרים את הסוגריים ומקבלים את α במעלות.',inverse],
  [453.9,'מהזווית אל גרף הפיזור','נחפש בקטלוג את עקום פיזור האור של הפנס במישור המתאים. הגרף שמוצג כאן נועד להמחשה בלבד.'],
  [458.7,'קווים וקשתות','הקווים הישרים מציינים כיוונים. כל קשת מייצגת ערך קבוע בסקאלה. הקו הצהוב הוא עקום הפיזור.'],
  [461.4,'אפס מעלות • ישר למטה','מתחילים במרכז הגרף ומזהים את הכיוון האנכי כלפי מטה, כמו האנך מהפנס אל המדרכה.'],
  [463.25,'מסובבים את המחוג','סוטים מהאנך באותה זווית α שמצאנו בחתך. הצד בגרף צריך להתאים לכיוון הנקודה ביחס לפנס.'],
  [465.5,'היכן פוגשים את העקום?','עוקבים אחר הכיוון שנבחר עד למפגש עם העקום של המישור המתאים.'],
  [467.75,'קוראים לפי הקשתות','עוקבים בקשת שמרכזה בפנס עד לסקאלה. כאן המפגש בין 200 ל־300, ולכן אומדים ערך ביניים.'],
  [469.7,'כבר קיבלנו קנדלות?','לפני ההצבה בנוסחה בודקים מהי יחידת המידה שרשומה בגרף.'],
  [473,'גרף מוחלט • קנדלה','אם הסקאלה בקנדלה, הערך שקראנו הוא כבר עוצמת האור בכיוון שנבחר. אין להכפיל שוב בשטף.'],
  [476.45,'גרף מנורמל • קנדלה לקילולומן','בגרף כזה הערך שקראנו מתייחס לשטף של אלף לומן. כדי לקבל קנדלות נצטרך לדעת לאיזה שטף מתאים הגרף.'],
  [479.2,'כמה לומן בקילולומן?','קילולומן אחד שווה לאלף לומן. הסימון במכנה מזכיר לנו שהגרף מציג עוצמה לכל קילולומן.'],
  [480.95,'הקריאה מתייחסת לאלף לומן','בגרף מנורמל מכפילים את הקריאה בכיוון α בשטף המתאים לגרף, כשהשטף מבוטא בקילולומן.',normalized],
  [483.35,'מתחילים בקריאה מהגרף','נשמור את הקריאה בכיוון הנבחר בקנדלה לקילולומן.',normalized],
  [485.8,'מכפילים בשטף ומחלקים באלף','כאשר השטף נתון בלומן, מחלקים אותו באלף כדי להמיר לקילולומן. שימו לב ליחידות.',normalized],
  [490.45,'התוצאה היא בקנדלה','יחידת הקילולומן במכנה מצטמצמת עם יחידת השטף. כעת יש לנו את עוצמת האור לכיוון הסדק.',tex`\frac{\mathrm{cd}}{\mathrm{klm}}\cdot\mathrm{klm}=\mathrm{cd}`]
];
const ink='#143555',green='#008374',gold='#d77b0c',blue='#2366b7',red='#b02745',yellow='#ffcf44';
const progress=(t,d=1.7,start=0)=>{
  const a=Math.max(0,Math.min(1,(t-start)/d));
  return a*a*(3-2*a);
};
const round=n=>Math.round(100*n)/100;
const xy=([x,y])=>round(x)+' '+round(y);
const mix=([x,y],[X,Y],p)=>[x+(X-x)*p,y+(Y-y)*p];
const poly=(points,color,w=4,fill='none',attrs='')=>'<path d="M'+points.map(xy).join('L')+'" stroke="'+color+'" stroke-width="'+w+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round" '+attrs+'/>';
const box=(x,y,w,h,c,r=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const dot=([x,y],r,c)=>'<circle cx="'+round(x)+'" cy="'+round(y)+'" r="'+r+'" fill="'+c+'"/>';
const label=(x,y,word,color=ink,size=26,outline='')=>'<text x="'+round(x)+'" y="'+round(y)+'" fill="'+color+'" text-anchor="middle" font-size="'+size+'" font-weight="bold" direction="'+(/[א-ת]/.test(word)?'rtl':'ltr')+'" '+(outline?'style="paint-order:stroke" stroke-width="7" stroke-linejoin="round" stroke="'+outline+'"':'')+'>'+word+'</text>';
const group=(s,o=1,transform='')=>o<=0?'':'<g opacity="'+round(o)+'" transform="'+transform+'">'+s+'</g>';
const trace=(a,b,p,c,w=8)=>p>0?poly([a,mix(a,b,p)],c,w)+(p<1?dot(mix(a,b,p),10,c):''):'';
const ring=(p,c)=>dot(p,13,'white')+dot(p,9,c);
const rad=a=>a*Math.PI/180;
const sweep=([x,y],r,a,b,n=30)=>Array.from({length:n+1},(_,j)=>{
  const t=a+(b-a)*j/n;
  return [x+r*Math.sin(t),y+r*Math.cos(t)];
});
const strips=(s,c=ink)=>box(13,354,694,48,c,14)+label(360,386,s,'white',25);

// A single orthographic camera follows the same points from plan to section.
// Lengths are drawing units. The polar chart below uses exactly this angle.
const dx=300,dy=160,h=224,l=Math.hypot(dx,dy),alpha=Math.atan2(l,h);
const guide='stroke-dasharray="9 7"';
const pin=(p,c,k)=>k>=1?'':dot(mix(...p,k),12,'white')+dot(mix(...p,k),8,c);
const captions=[
  'קרן אחת מהפנס לסדק','אורך, רוחב וגובה','מבט על','מורידים אנך מהפנס','ההיטל והסדק','מרחק ישר על המדרכה',
  'שני כיוונים מאונכים','היתר מול הזווית הישרה','פיתגורס במישור האופקי','הגובה מוסתר במבט על','מישור אנכי דרך הקו הכחול',
  'הפנס, ההיטל והסדק','מסובבים את המבט','חתך אנכי','אותו קטע בשני המבטים','היתר הפך לניצב','הגובה מעל המדרכה',
  'הקרן מחברת את הפנס לסדק','היתר בחתך האנכי','קודקוד הזווית בפנס','מודדים מהאנך אל הקרן','נקודה רחוקה יותר, זווית גדולה יותר',
  'מזהים את הניצבים','מול הזווית ולידה','טנגנס של אלפא','המנה היא יחס בין אורכים','מהיחס לזווית','מצב מעלות','מפעילים את הפונקציה ההפוכה','מציבים את כל המנה בסוגריים'
];
function geometry(i,t){
  const time=rows[i][0]+t;
  const p=(start,d=1)=>progress(time,d,start);
  const side=p(355.8,3.9);
  const lift=1-p(305,3.9)+p(310.2,1.55)-p(314.4,2.1)+p(343.3,3.8);
  const yaw=Math.atan2(dy,dx)*side;
  const tilt=.82*lift+(Math.PI/2-.82)*side;
  const co=Math.cos(yaw),si=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
  const scale=1.16-.24*lift+.17*side;
  const map=([x,y,z=0])=>[360+((x-dx/2)*co+(y-dy/2)*si)*scale,170+(((y-dy/2)*co-(x-dx/2)*si)*ct+(h/2-z)*st)*scale];
  const A=map([0,0]),B=map([dx,0]),P=map([dx,dy]),F=map([0,0,h]);
  const path=(pts,c,w,f,attrs)=>poly(pts.map(map),c,w,f,attrs);
  const ground=(y1,y2,c)=>path([[-600,y1],[900,y1],[900,y2],[-600,y2]],'none',0,c);
  let pavement=ground(-600,-38,'#41596e')+ground(-38,620,'#dce5ec');
  for(let y=-38;y<=500;y+=65)pavement+=path([[-600,y],[900,y]],'#b1c4d3',2);
  for(let x=-400;x<820;x+=96)pavement+=path([[x,-38],[x,620]],'#b1c4d3',2);
  pavement+=ground(-48,-38,'#9fbbcd')+path([[-600,-102],[900,-102]],'#eff5f9',6,'none','stroke-dasharray="56 38"');
  pavement+=path([[258,189],[276,174],[281,179],[300,160],[305,144],[327,147],[339,123]],ink,5)+path([[305,144],[296,126],[304,115]],ink,3);
  let s=group(pavement,1-progress(side,.75));
  const full=1-p(305.2,2.9);
  const [x,y]=F;
  // The arm offsets the pole base from the vertical projection of the source.
  const foot=map([-54,0]),arm=map([-54,0,h]);
  if(side>0)s+=group(poly([[56,A[1]],[664,A[1]]],'#9ebacd',9),side);
  if(full>0)s+=group(poly([F,map([222,221]),map([405,169]),F],'none',0,'#fff6bc')+poly([F,P],gold,4),.65*full);
  s+=group(poly([foot,arm,F],ink,11)+poly([[foot[0]-15,foot[1]],[foot[0]+15,foot[1]]],ink,6)+poly([arm,F],'#738ca6',5),Math.min(1,2*lift));
  const lamp=box(x-25,y-16,50,18,ink,8)+box(x-18,y-6,36,9,yellow,4);
  s+=group(lamp,1-p(314.4,1.7)+p(343.3,2));
  if(i<3){
    s+=group(label(x+73,y+3,'פנס',ink,26,'white'),full);
    s+=group(label(P[0]+74,P[1]+9,'סדק',ink,27,'white'),p(293.7));
    s+=group(pin([F,P],gold,p(295.4,2.2)),p(295.2,.25));
  }
  if(i===1){
    s+=trace(A,B,p(298.6),blue,5)+trace(B,P,p(299.6),blue,5)+trace(A,F,p(300.6),green,5);
  }
  if(i===3){
    const tip=mix(F,A,p(311.7,1.55));
    s+=poly([F,tip],green,5,'none',guide)+dot(tip,8,green);
  }
  const glass=p(345.85,2.85);
  if(glass>0){
    const point=(u,z)=>map([dx*u,dy*u,z]);
    const panel=[[ -.07,0],[1.07,0],[1.07,h+18],[-.07,h+18],[-.07,0]].map(([u,z])=>point(u,z+(h+18-z)*(1-glass)));
    const shine=[[-.05,0],[.03,0],[.5,h+18],[.42,h+18]].map(([u,z])=>point(u,z+(h+18-z)*(1-glass)));
    s+=group(poly(panel,'#338faa',3,'#aae6ef')+poly(shine,'none',0,'white'),.63*(1-p(358.9,.95)));
    s+=group(poly([F,A,P,F],ink,3,'none',guide),p(351.1,1.4));
    s+=trace(F,A,p(351.2,1.55),green,7);
  }
  const plan=p(324.15,1.3)*(1-side);
  if(plan>0){
    s+=group(trace(A,B,p(324.15,1.3),green,6)+trace(B,P,p(325.45,1.35),green,6),1-side);
    s+=group(path([[dx-22,0],[dx-22,22],[dx,22]],green,3),p(326.4,.65)*(1-side));
    s+=group(label(360,B[1]-14,'Δx',green,30,'white'),plan*(1-p(343.3)));
    s+=group(label(B[0]+46,170,'Δy',green,30,'white'),p(325.6)*(1-p(343.3)));
    if(i===8){
      s+=pin([A,B],green,p(333.3,1.55));
      if(time>=334.9)s+=pin([B,P],green,p(334.9,1.6));
      if(time>=336.6)s+=pin([A,P],blue,p(336.6,1.8));
    }
  }
  s+=trace(A,P,p(320.4,2.4),blue,8);
  if(i===11)s+=pin([A,P],blue,p(353,2.1));
  if(i===7)s+=pin([A,P],blue,progress(t,2.7));
  s+=group(label(360-42*(1-side),(A[1]+P[1])/2+39,'ℓ',blue,34,'white'),p(322.4));
  s+=group(ring(A,green)+label(A[0]-32,A[1]+30,'O',green,25,'white'),p(312.9));
  s+=group(ring(P,ink)+label(P[0]+32,P[1]+30,'P',ink,25,'white'),p(293.7));
  if(i===9){
    // Seen from above, the lamp and its projection occupy the same point.
    const k=p(339.2,1.45);
    s+=group(poly(sweep(A,31,0,2*Math.PI*k),gold,5)+lamp,k*(1-p(342.1,1)));
  }
  if(i===3||i===4)s+=group(label(A[0]+59,A[1]+6,'היטל',green,24,'white'),p(313.1)*(1-p(318.7)));
  if(side>0)s+=group(poly([[A[0],A[1]-25],[A[0]+25,A[1]-25],[A[0]+25,A[1]]],ink,3),side);
  return s+strips(captions[i]);
}

function section(i,t){
  const time=rows[i][0]+t;
  const p=(start,d=1)=>progress(time,d,start);
  const A=[174.7,292.08],F=[A[0],47.92];
  const extend=p(402.1,1.05)-p(403.8,2.9);
  const P=[545.3-222*extend,A[1]];
  const angle=Math.atan2(P[0]-F[0],A[1]-F[1]);
  const light=p(378.6,3.1),spread=angle*p(398.8,2.9);
  const calc=p(426.6,1.3);
  const small=Math.max(25,Math.ceil(20/(1-.31*calc)));
  const [x,y]=F;
  let s=poly([[56,A[1]],[664,A[1]]],'#9ebacd',9)+poly([[116,A[1]],[116,y],F],ink,11)+poly([[101,A[1]],[131,A[1]]],ink,6);
  s+=poly([F,A,P,F],ink,3,'#e1f1fa',guide);
  s+=group(poly([F,A,P],'none',0,'#ffedbf'),light);
  if(spread>0){
    s+=poly([F,...sweep(F,82,0,spread),F],'none',0,'#b0d7fc')+poly(sweep(F,82,0,spread),blue,5);
    const pointer=[x+Math.tan(spread)*(A[1]-y),A[1]];
    if(spread<angle)s+=poly([F,pointer],blue,4,'none',guide)+dot(pointer,7,blue);
    s+=label(x+122*Math.sin(spread/2),y+122*Math.cos(spread/2)+9,'α',ink,32,'white');
  }
  s+=trace(F,A,1,green,7)+trace(A,P,1,blue,8)+trace(F,P,light,gold,i>=22?4:8);
  s+=poly([[A[0],A[1]-25],[A[0]+25,A[1]-25],[A[0]+25,A[1]]],ink,3);
  s+=box(x-25,y-16,50,18,ink,8)+box(x-18,y-6,36,9,yellow,4);
  s+=ring(A,green)+label(A[0]-32,A[1]+30,'O',green,small)+ring(P,ink)+label(P[0]+32,P[1]+30,'P',ink,small);
  s+=label((P[0]+x)/2,A[1]+39,'ℓ',blue,34);
  s+=group(label(69,180,'h',green,33),p(374.1));
  s+=group(label((x+P[0])/2+40,158,'r','#a35300',33,'white'),p(383.8));
  if(i===13){
    const corner=sweep(A,49,Math.PI,Math.PI-p(360,1.9)*Math.PI/2);
    s+=group(poly(corner,gold,5)+dot(corner.at(-1),7,gold)+label(x+83,A[1]-52,'90°',ink,27),p(359.9,.65)*(1-p(362.35,.9)));
  }
  if(i===14){
    const D=[498,31],E=[641,31],G=[641,110];
    s+=group(poly([D,E,G],green,5)+poly([G,D],blue,7)+label(536,102,'ℓ',blue,29)+label(573,146,'מבט על',ink,23),p(363.3)*(1-p(367.2)));
  }
  if(i===15)s+=pin([A,P],blue,p(367.5,2.55));
  if(i===16)s+=pin([F,A],green,p(374.3,2.5));
  if(i===18)s+=pin([F,P],gold,p(384.2,2.65));
  if(i===19||i===20){
    s+=group(poly(sweep(F,27,0,2*Math.PI),blue,4)+label(312,43,'קודקוד',blue,25),p(388.2)*(1-p(396.8)));
    if(time>=395.3)s+=pin([F,A],green,p(395.3,2.4));
  }
  if(i===21)s+=group(poly([[323,292],[323,145]],'#7a9cb7',2,'none',guide)+poly([F,[323,292]],'#7a9cb7',3,'none',guide),p(403.8)*(1-p(407.3)));
  if(i===22){
    // Follow the two known legs from the target to the angle at the source.
    s+=pin([P,A],blue,p(408,1.75));
    if(time>=409.75)s+=pin([A,F],green,p(409.75,1.4));
    s+=group(poly(sweep(F,82,0,angle*p(411.15,1)),ink,6),p(411.15,.4)*(1-p(411.95,.35)));
  }
  if(i===23){
    s+=pin([A,P],blue,p(412.6,1.6));
    if(time>=414.1)s+=pin([F,A],green,p(414.1,1.6));
  }
  s+=group(label(441,330,'מול',blue,Math.max(27,small)),p(415.6));
  s+=group(label(69,218,'ליד',green,Math.max(27,small)),p(416.7));
  if(i===24||i===25){
    s+=group(box(461,34,242,136,'white')+label(540,112,'tan α =',ink,30)+poly([[606,103],[678,103]],ink,3),p(419.1)*(1-calc));
    s+=group(label(642,87,'ℓ',blue,34),p(421.9)*(1-calc))+group(label(642,142,'h',green,33),p(423.3)*(1-calc));
  }
  if(calc>0){
    s=group(s,1,'translate('+(-22*calc)+' '+(32*calc)+') scale('+(1-.31*calc)+')')+group(keys(time),calc);
  }
  return s+strips(captions[i]);
}
function keys(time){
  let s=box(403,19,305,313,ink,25)+box(418,35,275,123,'#deefe8');
  if(time>=437.6)s+=group(box(430,46,78,34,green,7)+label(469,71,'DEG','white',24),progress(time,.8,437.6));
  const reveal=progress(time,1,434.3)*(1-progress(time,.6,436.95));
  s+=group(poly([[497,138],[614,138]],green,4)+label(554,74,'ארקטנגנס',green,23),reveal);
  const screen=time<441?(time<434.8?'ℓ ÷ h':'tan⁻¹(ℓ ÷ h)'):time<442.4?'SHIFT':time<447.2?'tan⁻¹(   )':time<448?'tan⁻¹(ℓ':time<448.6?'tan⁻¹(ℓ ÷':time<449.3?'tan⁻¹(ℓ ÷ h':time<450?'tan⁻¹(ℓ ÷ h)':'α  (°)';
  s+=label(555,129,screen,ink,35);
  const keys=[['SHIFT',441,442.4],['tan',442.4,445.6],['ℓ',447.2,448],['÷',448,448.6],['h',448.6,449.3],[')',449.3,450],['=',450,451.4]];
  s+=label(620,187,'tan⁻¹',yellow,23);
  keys.forEach(([word,start,end],j)=>{
    const w=j<2?132:47,x=j<2?418+j*142:419+(j-2)*56,y=j<2?195:259;
    const on=time>=start&&time<end;
    s+=box(x,y+(on?4:0),w,53,on?yellow:'#f2f7fc',10)+label(x+w/2,y+(on?40:35),word,ink,26);
  });
  return s;
}

// A schematic lower hemisphere, with the same approximate shape as the
// class illustration. Grid radius and the reading cursor share one scale.
const hub=[259,92],unit=.75;
const position=(angle,r)=>[hub[0]+r*unit*Math.sin(angle),hub[1]+r*unit*Math.cos(angle)];
const samples=[275,275,274,273,273,272,270,268,267,265,263,261,256,240,205,150,95,45,0];
const curve=poly([...samples.slice(1).reverse(),...samples].map((r,i)=>position(rad(5*(i-18)),r)),yellow,6,'#f3b51b26');
const index=alpha/rad(5),left=Math.floor(index);
const value=samples[left]+(samples[left+1]-samples[left])*(index-left);
function polar(i,t){
  const time=rows[i][0]+t;
  const p=(start,d=1)=>progress(time,d,start);
  let s=box(9,10,502,386,ink,20);
  for(let a=-90;a<=90;a+=15)s+=poly([hub,position(rad(a),300)],'#64839e',2);
  for(const r of [100,200,300]){
    s+=poly(sweep(hub,r*unit,-Math.PI/2,Math.PI/2,60),'#8da4ba',2);
    s+=label(259-r*unit,79,String(r),'white',23);
  }
  for(const a of [0,30,60])s+=label(...position(rad(a),340).map((v,i)=>v+8*i),a+'°',a===0?'#69e9d2':'white',24);
  s+=group(curve,p(454.6,1.4))+label(355,53,'עקום להמחשה',yellow,24);
  if(i===31){
    for(let a=0;a<=75;a+=15)s+=group(poly([hub,position(rad(a),300)],'white',3),p(458.7+a*.011,.3)*(1-p(459.9,.5)));
    for(const r of [100,200,300])s+=group(poly(sweep(hub,r*unit,-Math.PI/2,Math.PI/2,60),'#70f4d0',3),p(459.9+r*.002,.3));
  }
  if(i>=32){
    const turn=p(463.25,1.9);
    s+=poly([hub,position(0,300)],'#6fe8de',4,'none',guide);
    s+=group(poly(sweep(hub,62,0,turn*alpha),'white',3)+label(302,177,'α','white',27,ink),turn);
    s+=trace(hub,position(turn*alpha,300),p(461.4,1.65),'white',4);
  }
  if(i>=34){
    const end=position(alpha,value*p(465.5,1.95));
    s+=trace(hub,end,1,'#70f4d0',7)+ring(end,green);
    const k=p(467.75,1.7);
    if(k>0)s+=poly(sweep(hub,value*unit,alpha,alpha-(alpha+Math.PI/2)*k,70),'#70f4d0',4,'none','stroke-dasharray="8 6"');
  }
  s+=ring(hub,blue);
  if(i<36){
    const pair=[['מהפנס','אל הגרף'],['קווים','וקשתות'],['אנך','0°'],['כיוון הקרן','α'],['מגיעים','לעקום'],['קריאה בין','200 – 300']][i-30];
    return s+label(612,178,pair[0],ink,26)+label(612,225,pair[1],green,28);
  }
  const normal=i>=38;
  s+=box(520,39,191,115,'white')+label(615,78,'יחידת הגרף',ink,24)+label(615,125,i===36?'?':normal?'cd/klm':'cd',green,32);
  if(i===36)s+=trace([544,143],[682,143],progress(t,1.45),green,4);
  if(i===37)s+=group(label(615,235,'קוראים',ink,26)+label(615,273,'ישירות',ink,26),progress(t,1.25));
  if(i===38){
    s+=trace([613,135],[673,135],p(476.6,1.1),blue,4);
    s+=group(trace([644,136],[618,175],p(477.7,1.35),blue,4),p(477.7,.4));
  }
  if(i===38||i===39||i===40){
    s+=group(label(615,206,'קילולומן',ink,24)+label(615,244,'1 klm',blue,31),p(479.2,1.25));
    s+=group(label(615,285,'=',ink,28)+label(615,328,'1,000 lm',blue,30),p(480.95,1.35));
  }
  if(i>=41){
    const k=p(485.8,1.55);
    s+=pin([position(alpha,value),[570,130]],green,p(483.4,1.6));
    s+=group(label(615,193,'×',ink,33)+box(520,205,191,100,'white')+label(615,239,'Φ (lm)',blue,28),k);
    s+=group(poly([[554,250],[677,250]],ink,3)+label(615,289,'1,000',blue,28),p(488.85,1));
    if(i===43){
      s+=box(520,205,191,100,'white')+label(615,264,'klm',blue,33);
      s+=group(poly([[608,131],[668,99]],red,4)+poly([[580,270],[650,239]],red,4),progress(t,.45));
      s+=group(box(520,318,191,65,green)+label(615,361,'cd','white',32),progress(t,.6,.55));
    }
  }
  return s;
}
export function render(i,t){
  // Recap scenes can run longer than their original cue. Hold the final pose.
  t=Math.min(t,(rows[i+1]?.[0]??493)-rows[i][0]);
  return i<13?geometry(i,t):i<30?section(i,t):polar(i,t);
}
