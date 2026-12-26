// Outdoor lighting, from the two views of a field to the polar diagram.
// Source times are in the uninterrupted recording. Each row is independently seekable.
const tex = String.raw;
const tangent = tex`\tan\alpha=\frac{\ell}{h}`;
const inverse = tex`\alpha=\tan^{-1}\!\left(\frac{\ell}{h}\right)`;
const point = tex`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
const absolute = tex`I_\alpha=I_{\mathrm{rel},\alpha}\cdot\Phi_{\mathrm{klm}}`;
export const rows = [
  [296.99,'מהפנס אל הדשא','נבחר נקודה על הדשא. כדי לדעת באיזה כיוון הפנס מאיר עליה, נתחיל ממה שרואים מלמעלה.'],
  [303.12,'מבט על • מגרש כדורגל','הפנס בפינת המגרש. נקודת הבדיקה P היא מרכז המגרש.'],
  [310.63,'מהיכן מודדים את המרחק?','נקודת ההתחלה היא ההיטל של הפנס על הדשא. איפה בדיוק מסמנים אותו?'],
  [317.3,'חוט אנכי מסמן את ההיטל','מדמיינים חוט תלוי מהפנס. המקום שבו קצה החוט פוגש את הדשא הוא ההיטל.'],
  [321.45,'שני מרחקים על הדשא','מודדים מההיטל עד המרכז בשני כיוונים מאונכים. Δx לאורך המגרש ו־Δy לרוחבו.'],
  [328,'אפשר פשוט לחבר?','הסכום נותן את אורכה של הליכה עם פנייה. אנחנו מחפשים את המרחק הישר בין שתי הנקודות.'],
  [335.07,'הקו הישר בין שתי הנקודות','הקו הכחול הוא המרחק האופקי ℓ. קרן האור עצמה מתחילה למעלה בפנס.'],
  [343.72,'פיתגורס על הדשא','שני ההפרשים הם ניצבים במשולש ישר זווית. האלכסון על הדשא הוא היתר.',tex`\ell^2=(\Delta x)^2+(\Delta y)^2`],
  [346.5,'שורש של כל הסכום','כשמודדים במטרים, מעלים כל הפרש בריבוע ומחברים. השורש מחזיר את התוצאה למטרים.',tex`\ell=\sqrt{(\Delta x)^2+(\Delta y)^2}`],
  [353,'איפה הגובה?','עד כאן כל המשולש מונח על הדשא. כדי לראות גם את הגובה נסובב את המבט סביב הקו הכחול.'],
  [359.48,'עוברים למבט מהצד','מיישרים את האלכסון מול העיניים. שתי הנקודות שבקצותיו נשארות באותו מקום במגרש.'],
  [363.93,'אותו קו בתפקיד חדש','הקו הכחול היה היתר במבט על. בחתך האנכי הוא הניצב האופקי, ואורכו נשאר בדיוק ℓ.'],
  [372.2,'הגובה הוא הניצב השני','הגובה h נמדד אנכית מגוף התאורה עד המשטח המואר. כאן המשטח הוא הדשא.'],
  [377.15,'היתר החדש הוא הקרן','הקרן מחברת ישירות את הפנס עם P. האורך שלה הוא r, המרחק האלכסוני במרחב.'],
  [383.16,'פיתגורס במבט מהצד','הפעם הגובה והמרחק על הדשא הם הניצבים. היתר ארוך מכל אחד מהם.',tex`r^2=h^2+\ell^2\quad\Rightarrow\quad r=\sqrt{h^2+\ell^2}`],
  [390.64,'מאיפה מודדים את אלפא?','מתחילים בפנס. מהאנך שיורד ממנו מסובבים את המבט לכיוון הקרן. זו הזווית α.',undefined,19],
  [397.8,'איך מבדילים בין הצלעות?','קודם בוחרים את הזווית שעליה מדברים. המילים ״מול״ ו״ליד״ תלויות בבחירה.'],
  [405.64,'מסמנים את הזווית למעלה','נדמיין אצבע שמצביעה על הקודקוד של הזווית α, ליד הפנס.'],
  [409.86,'מול • המרחק על הדשא','הצלע הכחולה לא מגיעה עד הקודקוד המסומן. לכן היא הניצב שמול הזווית.'],
  [415.58,'ליד • גובה הפנס','הגובה הוא הניצב שנוגע בקודקוד המסומן. הצלע הכתומה נוגעת בו גם היא, אבל היא היתר.'],
  [421.8,'סינוס • מול חלקי יתר','מזהים את הניצב שמול הזווית ומחלקים באורך הקרן.',tex`\sin\alpha=\frac{\ell}{r}`],
  [426.9,'קוסינוס • ליד חלקי יתר','הפעם לוקחים את הניצב שליד הזווית. במכנה נשאר אורך הקרן.',tex`\cos\alpha=\frac{h}{r}`],
  [431,'טנגנס • מול חלקי ליד','היחס בין המרחק על הדשא לגובה הפנס הוא הטנגנס של הזווית.',tangent],
  [435.05,'למה נוח לבחור בטנגנס?','את שני הניצבים כבר מצאנו. אפשר להגיע מהם ישר לזווית בלי לחשב קודם את אורך הקרן.',tangent],
  [440,'קיבלנו יחס. איפה הזווית?','שני האורכים נמדדו במטרים ולכן היחידות מצטמצמות. כדי למצוא את הזווית דרושה פעולה הפוכה.',tangent],
  [446.96,'בודקים מצב מעלות','חפשו את הסימון DEG בתצוגה. כך תתקבל זווית במעלות, כמו על גרף פיזור האור.'],
  [456.4,'מחזירים את היחס לזווית','הפעולה ההפוכה לטנגנס מקבלת את היחס ומחזירה את הזווית במעלות.',inverse],
  [462.33,'במחשבון • תחילה SHIFT ואז tan','במחשבון עם מקש SHIFT מפעילים את הפונקציה ההפוכה של tan. מכניסים את המנה כולה בסוגריים.',inverse],
  [466.28,'איפה נמצאת החזקה השלישית?','שימו לב לסוגריים במונה של נוסחת ההארה. החזקה חלה על תוצאת הקוסינוס.',point,19],
  [472.05,'טעות נפוצה • חזקה מוקדמת','אם מעלים את הזווית בחזקה לפני הלחיצה על קוסינוס, מחשבים ביטוי אחר.'],
  [478.62,'קודם קוסינוס ואז חזקה','מחשבים את הקוסינוס של הזווית במעלות, סוגרים את הסוגריים ורק אז מעלים את התוצאה בחזקה שלישית.',tex`(\cos\alpha)^3=\cos\alpha\cdot\cos\alpha\cdot\cos\alpha`],
  [485.88,'מהזווית אל הגרף','הזווית שמצאנו קובעת את כיוון הקרן. עכשיו צריך למצוא את עוצמת האור בכיוון הזה.'],
  [489.1,'עקום פיזור האור','הקו הצהוב מראה איך עוצמת האור משתנה לפי הכיוון. זהו גרף להמחשה.'],
  [495.08,'מרכז הסיבוב','כמו במחוג של שעון, קצה אחד נשאר קבוע במרכז. מכאן מתחילה קריאת הגרף.'],
  [500.8,'אפס מעלות • ישר למטה','מזהים את האנך של הפנס בגרף. זהו הכיוון אל הנקודה שמתחת לפנס.'],
  [503.53,'מסובבים את המחוג','מסובבים מהאנך עד לזווית α, כמו שסובבנו את הקרן בחתך האנכי.'],
  [507.16,'יוצאים מהמרכז עד לעקום','מתקדמים לאורך כיוון הזווית שבחרנו ועוצרים בנקודת המפגש עם העקום הצהוב.'],
  [512.79,'קוראים בעזרת הקשתות','כל קשת מחברת נקודות במרחק שווה מהמרכז. אם המפגש נמצא בין שתי קשתות, אומדים ערך ביניים.'],
  [518.53,'מה היחידה בגרף?','מצאו את יחידת הסקאלה לפני שתציבו את הקריאה בנוסחת ההארה.'],
  [522.03,'קנדלה • קריאה ישירה','אם הסקאלה בקנדלה, הקריאה בכיוון שבחרנו כבר נותנת את עוצמת האור באותו כיוון.'],
  [527.15,'קנדלה לכל קילולומן','אם הסקאלה היא בקנדלה לכל קילולומן, הקריאה מתארת עוצמת אור לכל אלף לומן.'],
  [538.52,'מלומן לקילולומן','מחלקים את מספר הלומנים באלף כדי לקבל את השטף בקילולומן.',tex`\Phi_{\mathrm{klm}}=\frac{\Phi_{\mathrm{lm}}}{1000}`],
  [545.8,'מתאימים לשטף של הפנס','כופלים את קריאת הגרף המנורמל בכיוון α בשטף המתאים לגרף, בקילולומן.',absolute],
  [553.47,'בודקים מה נשאר','הקילולומן במכנה מצטמצם עם הקילולומן בשטף. נשארת יחידת העוצמה הדרושה לנו, קנדלה.',tex`\frac{\mathrm{cd}}{\mathrm{klm}}\cdot\mathrm{klm}=\mathrm{cd}`]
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

// The 10 : 5 : 6.94 proportions from the first field keep the same angle in
// the plan, vertical section and polar reading. Rotate the camera around
// the centre of the field, first to face the diagonal and then to eye level.
const dx=250,dy=125,h=173.5,l=Math.hypot(dx,dy),alpha=Math.atan2(l,h);
function pitch(i,t) {
  const lift=i===0?1-.4*progress(t,4,1):i===1?.6*(1-progress(t,2)):i===3?progress(t,1.1):i===4?1-progress(t,1):0;
  const rotation=i===10?progress(t,3.8):i>10?1:0;
  const side=i===11?progress(t,4.7):i>11?1:0;
  const yaw=Math.atan2(dy,dx)*rotation;
  const tilt=rad(47)*lift+Math.PI/2*side;
  const co=Math.cos(yaw),si=Math.sin(yaw);
  // Fit the field as the two far corners swing past the viewing axis.
  const extent=(dy*co+dx*si)*Math.cos(tilt);
  const scale=Math.min(1+.2*side,(148-97*side)/Math.max(1,extent));
  const map=([x,y,z=0])=>[360+140*side+((x-dx)*co+(y-dy)*si)*scale,195+lift*64+97*side+(((y-dy)*co-(x-dx)*si)*Math.cos(tilt)-z*Math.sin(tilt))*scale];
  const A=map([0,0]),B=map([dx,0]),P=map([dx,dy]),F=map([0,0,h]);
  let marks='';
  const patch=(pts,c,w,f)=>poly(pts.map(map),c,w,f);
  for(let j=0;j<10;j++)marks+=patch([[50*j,0],[50*j+50,0],[50*j+50,250],[50*j,250]],'none',0,j%2?'#c8ebd9':'#b6e3cd');
  for(const p of [
    [[0,0],[500,0],[500,250],[0,250],[0,0]],[[250,0],[250,250]],
    [[0,58],[73,58],[73,192],[0,192]],[[0,93],[26,93],[26,157],[0,157]],
    [[500,58],[427,58],[427,192],[500,192]],[[500,93],[474,93],[474,157],[500,157]],
    sweep([250,125],39,0,2*Math.PI,48)
  ])marks+=patch(p,'white',3);
  let s=group(marks,1-progress(side,.65));
  if(side>0)s+=group(poly([[74,292],[659,292]],'#93bdae',8),side);
  if(lift>0||side>0){
    const [x,y]=F;
    s+=group(poly([[x-34,A[1]],[x-34,y-11],[x,y-11]],ink,7)+box(x-20,y-16,40,16,ink,6)+box(x-15,y-5,30,7,yellow,3)+poly([[x-49,A[1]],[x-19,A[1]]],ink,6),Math.min(1,2*(lift+side)));
  }
  if(i===3){
    const tip=mix(F,A,progress(t,1.85,1.24));
    s+=group(poly([F,tip],green,5,'none','stroke-dasharray="10 8"')+dot(tip,9,green),progress(t,.25,1.1));
    s+=group(label(A[0]+76,A[1]-17,'היטל',green,27,'white'),progress(t,.55,2.6));
  }
  if(i===10||i===11) s+=group(poly([A,B,P],green,4,'none','stroke-dasharray="10 8"'),1-side);
  if(i>=4&&i<=9){
    const X=i===4?progress(t,1.45,.76):1,Y=i===4?progress(t,1.65,3.55):1;
    s+=trace(A,B,X,green,6)+trace(B,P,Y,green,6);
    s+=group(label(235,54,'Δx',green,28),X)+group(label(396,141,'Δy',green,28,'white'),Y);
    s+=group(poly([[340,70],[340,90],[360,90]],green,3),Y);
    if(i===5){
      const k=progress(t,3.9);
      const pos=k<2/3?mix(A,B,1.5*k):mix(B,P,3*k-2);
      s+=dot(pos,14,'white')+dot(pos,10,red);
      s+=group(label(522,172,'פנייה',red,27,'white')+label(522,212,'90°',red,29,'white'),progress(t,.55,2));
    }
  }
  if(i>=6) {
    const dist=i===6?progress(t,2.6):1;
    s+=trace(A,P,dist,blue,8);
    s+=group(label((A[0]+P[0])/2-16*(1-rotation),(A[1]+P[1])/2+39,'ℓ',blue,34,'white'),dist);
  }
  if(i===7||i===8||i===9){
    // Highlight the two legs in the same order as the spoken sum.
    const active=i===8?(t<3.3?0:1):2;
    const [from,to]=[[A,B],[B,P],[A,P]][active];
    const start=active===1?3.3:0;
    const q=progress(t,i===7?1.85:1.45,start);
    s+=poly([from,mix(from,to,q)],active===2?'#163d7c':'#005749',8);
  }
  if(i>=1){
    const begin=i===1?progress(t,.5,3.75):1,finish=i===1?progress(t,.5,5.5):1;
    if(i<=2)s+=group(label(110,33,'פנס',ink),begin);
    s+=group(ring(A,i<=2?gold:green),begin);
    s+=group(ring(P,ink)+label(P[0]+29,P[1]+29,'P',ink,27,'white'),finish);
  }
  if(i===2)s+=poly(sweep(A,23,0,2*Math.PI*progress(t,1.2),42),gold,4);
  const legend=['ממקמים את הפנס בפינת המגרש','מבט על','היטל הפנס על הקרקע','מהפנס בקו אנכי אל הדשא','שני ניצבים על הקרקע','מסלול עם פנייה','המרחק הישר על הקרקע','היתר במשולש האופקי','שני הניצבים נותנים את האלכסון','המגרש מלמעלה','מסובבים את המבט עד שהאלכסון אופקי','היתר הופך לניצב בחתך'];
  return s+strips(legend[i]);
}

function sideView(i,t){
  const A=[164,292],P=[164+1.2*l,292],F=[164,292-1.2*h];
  const focus=i===18?[blue]:i===19?[green]:i===20?[blue,gold]:i===21?[green,gold]:i>=22&&i<=27?[blue,green]:null;
  const width=c=>focus&&!focus.includes(c)?3:8;
  const edge=(a,b,c,p=1)=>trace(a,b,p,c,width(c));
  const calc=i>=24&&i<=30;
  let s=poly([[74,292],[659,292]],'#93bdae',8)+poly([[130,292],[130,73],[164,73]],ink,7)+box(144,68,40,16,ink,6)+box(149,79,30,7,yellow,3);
  const ht=i===12?progress(t,2,1.6):1,rt=i===13?progress(t,2.6):i>13?1:0;
  s+=group(poly([F,A,P],'none',0,'#fae2a6'),rt*.62);
  s+=edge(A,P,blue)+edge(A,F,green,ht)+edge(F,P,gold,rt);
  s+=poly([[164,271],[185,271],[185,292]],ink,3)+ring(A,green)+ring(P,ink);
  s+=group(label(93,192,'h',green,33),ht)+label(315,331,'ℓ',blue,34);
  s+=group(label(350,159,'r','#a35300',34),rt)+label(536,303,'P',ink,27);
  if(i>=15){
    const k=i===15?progress(t,2.4,2.25):1;
    s+=poly([F,...sweep(F,77,0,alpha*k),F],'none',0,'#b7dcff');
    s+=poly(sweep(F,77,0,alpha*k),blue,5);
    s+=group(label(214,188,'α',ink,32),k);
    if(i===15&&k<1)s+=trace(F,sweep(F,Math.hypot(h,l)*1.2*Math.cos(alpha)/Math.cos(alpha*k),0,alpha*k).at(-1),1,gold,5);
    if(i===17){
      const a=progress(t,1.4,1.2);
      s+=group(dot(F,21,'#ffd48d')+dot(F,10,ink)+poly([[164,82],[207,38],[261,38]],ink,3)+label(307,46,'כאן',ink,26),a);
    }
  }
  if([14,16,18,19,31].includes(i)){
    const [from,to,c]=i===18?[A,P,blue]:i===19?[F,A,green]:[F,P,gold];
    const p=progress(t,2.25,i===14?1:0);
    if(p<1)s+=dot(mix(from,to,p),12,'white')+dot(mix(from,to,p),8,c);
  }
  if(i>=18&&i<=23){
    s+=label(380,331,'מול',blue,27);
    if(i>=19)s+=label(92,226,'ליד',green,27);
    if(i>19||(i===19&&t>3.4))s+=label(399,159,'יתר','#a35300',27);
  }
  if(i>=20&&i<=23){
    const [num,den,fn]=i===20?['ℓ','r','sin']:i===21?['h','r','cos']:['ℓ','h','tan'];
    const col={h:green,r:'#a35300','ℓ':blue};
    s+=box(458,43,241,135,'white')+label(539,119,fn+' α =',ink,31);
    s+=group(label(636,94,num,col[num],33)+poly([[601,109],[671,109]],ink,3),progress(t,.6));
    s+=group(label(636,149,den,col[den],33),progress(t,.6,.9));
  }
  if(calc){
    const a=i===24?progress(t,1.3):1;
    s=group(s,1,'translate('+(-52*a)+' '+(36*a)+') scale('+(1-.23*a)+')')+group(keys(i,t),a);
  }
  const legend=['ניצבים מאונכים זה לזה','הקרן נטויה ביחס לאנך','היתר מול הזווית הישרה','מודדים את הזווית מהאנך','מחפשים את הצלעות ביחס לאלפא','מוצאים את הקודקוד','הניצב הכחול מול אלפא','הניצב הירוק ליד אלפא','סינוס של אלפא','קוסינוס של אלפא','טנגנס של אלפא','שני הניצבים ידועים','המנה היא מספר','מצב מעלות','הפעולה ההפוכה לטנגנס','מהיחס לזווית במעלות','מה מעלים בחזקה?','טעות • חזקה על הזווית','נכון • חזקה על תוצאת הקוסינוס','הזווית מסמנת את כיוון הקרן'];
  return s+strips(legend[i-12],i===29?red:ink);
}
function keys(i,t){
  const mode=i>25||i===25&&t>1.6;
  const wrong=i===29,power=i>=28;
  const state=(i<=25||i===26&&t<1.45)?'ℓ / h':i===27&&t<1.7?t<.72?'SHIFT':'tan⁻¹(   )':i<28?'tan⁻¹(ℓ / h)':wrong?'cos(α³)':i===30&&t<3.1?'cos(α)':'(cos α)³';
  let s=box(429,47,265,248,ink,24)+box(444,64,235,116,'#e1f0e8');
  if(mode)s+=box(457,73,75,35,green,7)+label(495,99,'DEG','white',24);
  s+=label(562,151,state,wrong?red:ink,34);
  const keys=power?['cos','x³']:['SHIFT','tan'];
  const active=i===27?(t<.7?0:t<1.75?1:-1):i===30?(t<3.1?0:1):-1;
  keys.forEach((k,n)=>{
    const on=n===active;
    s+=box(444+n*121,199,113,75,on?yellow:'#f2f7fc')+label(500+n*121,246,k,ink,27);
  });
  if(i===28)s+=trace([610,109],[589,123],progress(t,1.4,1),gold,5);
  if(wrong)s+=trace([471,162],[645,114],progress(t,1.1,1.7),red,5);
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
  const ringProgress=i===37?progress(t,2.5):i>37?1:0;
  let s=box(9,10,502,386,ink,20);
  for(let a=-90;a<=90;a+=15)s+=poly([hub,position(rad(a),300)],'#64839e',2);
  for(const r of [100,200,300]){
    s+=poly(sweep(hub,r*unit,-Math.PI/2,Math.PI/2,60),'#8da4ba',2);
    s+=label(259-r*unit,79,String(r),'white',23);
  }
  for(const a of [0,30,60])s+=label(...position(rad(a),340).map((v,i)=>v+8*i),a+'°',a===0?'#69e9d2':'white',24);
  s+=group(curve,i===32?progress(t,1):1)+label(355,53,'עקום להמחשה',yellow,24);
  const pivot=i===33?progress(t,1.2):i>33?1:0;
  if(i>=34){
    const turn=i===35?progress(t,2.6):i>35?1:0;
    s+=poly([hub,position(0,300)],'#6fe8de',4,'none','stroke-dasharray="9 8"');
    s+=group(poly(sweep(hub,62,0,turn*alpha),'white',3)+label(302,177,'α','white',27,ink),turn);
    s+=trace(hub,position(turn*alpha,300),i===34?progress(t,1.6):1,'white',4);
  }
  if(i>=36){
    const k=i===36?progress(t,2.35):1;
    const end=position(alpha,value*k);
    s+=trace(hub,end,1,'#70f4d0',7)+ring(end,'#008374');
    if(ringProgress>0)s+=poly(sweep(hub,value*unit,alpha,alpha-(alpha+Math.PI/2)*ringProgress,70),'#70f4d0',4,'none','stroke-dasharray="8 6"');
  }
  if(i===33)s+=group(dot(hub,28,'#ffffff55'),pivot);
  s+=ring(hub,blue);
  if(i<38){
    const labels=[['קו צהוב','עוצמת אור'],['המרכז','ציר הסיבוב'],['אנך','0°'],['כיוון הקרן','α'],['מגיעים','לעקום'],['קריאה בין','200 – 300']];
    const pair=labels[i-32];
    return s+label(612,178,pair[0],ink,26)+label(612,225,pair[1],green,28);
  }
  const normal=i>=40;
  s+=box(520,39,191,115,'white')+label(615,78,'יחידת הגרף',ink,24)+label(615,125,i===38?'?':normal?'cd/klm':'cd',green,32);
  if(i===38)s+=trace([544,143],[682,143],progress(t,1.45),green,4);
  if(i===39)s+=group(label(615,235,'קוראים',ink,26)+label(615,273,'ישירות',ink,26),progress(t,1.25));
  if(i===40){
    s+=label(615,206,'קילולומן',ink,24)+label(615,244,'1 klm',blue,31);
    s+=group(label(615,285,'=',ink,28)+label(615,328,'1,000 lm',blue,30),progress(t,1.3,.6));
  }
  if(i===41){
    s+=label(615,198,'lm',ink,29);
    s+=group(box(530,216,170,59,blue)+label(615,255,'÷ 1,000','white',29),progress(t,1,1.7));
    s+=group(label(615,327,'klm',blue,32),progress(t,1,3.6));
  }
  if(i>=42){
    s+=group(label(615,194,'×',ink,33)+box(520,211,191,88,'white')+label(615,242,'שטף',ink,24)+label(615,281,'klm',blue,30),i===42?progress(t,1,3.8):1);
    if(i===43){
      s+=group(poly([[608,131],[668,99]],red,4)+poly([[580,285],[650,252]],red,4),progress(t,.65));
      s+=group(box(520,318,191,65,green)+label(615,361,'cd','white',32),progress(t,.75,1));
    }
  }
  return s;
}
export function render(i,t){
  return i<12?pitch(i,t):i<32?sideView(i,t):polar(i,t);
}
