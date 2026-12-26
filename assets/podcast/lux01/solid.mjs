// Outdoor lighting. The receiver, driver and stroboscope are explanatory models,
// not specified products. The wheel is sampled without flashing any pixels.
const tex=String.raw;
const solid=tex`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`;
const efficacy=tex`\eta_E=\frac{\phi}{P}`;
const point=tex`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`;
const atZero=tex`E_P=\frac{I_0}{h^2}`;
const rowsSphere=[
 [805.15,'פנס גינה • לכל הכיוונים','דמיינו מקור אור קטן. כל קרן שיוצאת ממנו מצביעה לכיוון אחר.'],
 [809.76,'זווית מרחבית','אלומה תופסת אוסף כיוונים במרחב. את הזווית המרחבית מודדים בסטרדיאנים.'],
 [815.38,'עוטפים את המקור בכדור','מרכז הכדור הוא מקור האור. הרדיוס הוא המרחק מהמקור לכל נקודה על המעטפת.'],
 [820.91,'איזה חלק מהמעטפת מואר?','שטח הכתם על המעטפת הכדורית מסומן באות A. מחלקים את השטח המעוקל בריבוע הרדיוס.',tex`\omega=\frac{A}{r^2}`],
 [826.21,'מהשטף לעוצמת האור','סופרים רק את הלומנים בתוך האלומה ומחלקים בזווית המרחבית שלה. זו העוצמה הממוצעת בתחום.',solid,19],
 [832.44,'לומן לכל סטרדיאן','אם הפיזור אחיד בתחום, העוצמה בכל כיוון בו שווה לממוצע. אחרת נדרשת עקומת הפיזור.',solid+tex`\quad \frac{\mathrm{lm}}{\mathrm{sr}}=\mathrm{cd}`,19],
 [836.14,'כל הכיוונים יחד','מעטפת כדור שלם משתרעת על ארבעה פאי סטרדיאנים.',tex`\omega=\frac{4\pi r^2}{r^2}=4\pi\ \mathrm{sr}`,19],
 [844.41,'רק חצי הכדור התחתון','הגבול עובר במישור דרך המקור. מתחתיו נשאר חצי משטח המעטפת.',tex`\omega=\frac{2\pi r^2}{r^2}=2\pi\ \mathrm{sr}`,19],
 [848.05,'מתי מחלקים בשני פאי?','רק בפיזור אחיד על פני כל חצי הכדור נקבל כך את העוצמה בכל כיוון למטה. השטף כאן הוא השטף כלפי מטה.',solid+tex`=\frac{\phi}{2\pi}`,19],
 [857.72,'מה אם האלומה צרה?','הכתם תופס רק חלק מחצי הכדור. חלוקה בשני פאי תכלול גם כיוונים חשוכים ותיתן ממוצע אחר.',solid,19]
];
const rowsLED=[
 [863.61,'שתי נורות בגוונים שונים','לשתי הנורות יכול להיות אותו שטף אור למרות הבדל הגוון. הצבעים באיור להמחשה.'],
 [867.09,'לבן קר מול לבן חם','המספר בקלווין מציין טמפרטורת צבע. ערך גבוה יותר כאן מתאר גוון קר יותר.'],
 [873.52,'מה יראה מד ההארה?','מנתון הגוון לבדו אי אפשר לדעת. למדידת ההארה בנקודה צריך מד לוקס.'],
 [882.37,'אותו שטף בפחות ואט','בדוגמה, פנס יעיל יותר מפיק אותו מספר לומנים בהספק קטן יותר. משווים את כל גוף התאורה.',efficacy,19],
 [889.58,'מה קורה בתוך גוף התאורה?','הדרייבר מספק זרם מתאים ללדים. החום עובר מהלוח אל גוף הקירור ומשם לסביבה.'],
 [894.65,'למה צריך לפנות חום?','כשפינוי החום נפגע, הטמפרטורה עלולה לעלות, השטף עלול לרדת וחיי הרכיבים עלולים להתקצר.']
];
const rowsShell=[
 [900.38,'מול מה המעטפת מגינה?','אבק, מים ומכה הם שלושה סוגי חשיפה שונים. בודקים בדף הנתונים אילו בדיקות עבר גוף התאורה.'],
 [912.01,'שתי ספרות אחרי האותיות','כל ספרה בקוד מתארת הגנה אחרת. זוהי דוגמה לקריאה במפרט. את הדרגות הדרושות בוחרים לפי תנאי המקום.'],
 [918.84,'הספרה הראשונה • מוצקים','היא מתייחסת לחדירת גופים מוצקים, לרבות אבק, וגם להגנה מפני גישה לחלקים מסוכנים.'],
 [922.87,'הספרה השנייה • מים','קוראים את דרגת ההגנה מפני חדירת מים מזיקה בתנאי הבדיקה המוגדרים.'],
 [924.88,'מה לגבי מכה?','דרגת הגנה מפני מים ואבק אינה קובעת את עמידות המעטפת בפגיעה מכנית.'],
 [930.44,'עמידות בפגיעה מכנית','לקוד העמידות במכה יש בדיקה נפרדת. הוא מתאר פגיעה באנרגיה מוגדרת ואינו מנבא מתי גוף התאורה יישבר.']
];
const rowsWheel=[
 [937.45,'למה הגלגל נראה עומד?','עקבו אחרי הסימון הכתום. הגלגל מסתובב, אבל בכל דגימה הסימון חוזר לאותו מקום.'],
 [950.78,'האפקט הסטרובוסקופי','תנודות בזרם יכולות לגרום לשינויים מחזוריים באור. באיור מציגים את התזמון בהילוך איטי, בלי הבהובים.'],
 [957.30,'מה רואים בין הדגימות?','בשורה העליונה רואים את התנועה עצמה. בשורה התחתונה רואים רק את הרגעים המוארים ביותר.'],
 [961.99,'סיבוב שלם בין שתי דגימות','בדוגמה כל שיא של אור מגיע אחרי סיבוב מלא. השוו את מיקום הסימון ברגע הראשון ובשיא הבא.'],
 [970.19,'סכנה • תנועה שנראית קפואה','מראה הגלגל אינו הוכחה שהמכונה נעצרה. אין להתקרב לחלקים נעים גם כשהם נראים דוממים.']
];
const rowsMath=[
 [979.72,'חוזרים אל הנקודה שמתחת לפנס','זווית הקרן נמדדת מהאנך. עקבו אחריה בזמן שנקודת הבדיקה מתקרבת להיטל הפנס.',point,19],
 [989.08,'כשהקרן חופפת לאנך','המרחק האופקי מתאפס. גובה הפנס נשאר קבוע ולכן הזווית שווה לאפס.',point,19],
 [994.80,'מה נשאר מהקוסינוס?','קוסינוס של אפס מעלות הוא אחת. גם אחרי העלאה בחזקה שלישית נשארת אחת.',tex`E_P=\frac{I_0\cdot(\cos 0^\circ)^3}{h^2}=\frac{I_0\cdot1^3}{h^2}`,19],
 [1000.30,'הארה ישירות מתחת לפנס','כעת משתמשים בעוצמת האור בכיוון האנכי ומחלקים בריבוע הגובה מעל המשטח.',atZero,19],
 [1007.44,'מה הגובה הדרוש?','עכשיו ההארה המבוקשת נתונה. מחפשים את הגובה שבו הפנס ייתן אותה מתחתיו.',atZero,19],
 [1012.28,'מבודדים את ריבוע הגובה','כופלים את שני האגפים בריבוע הגובה ומחלקים בהארה המבוקשת, בהנחה שהיא חיובית.',tex`E_P\cdot h^2=I_0\quad\Rightarrow\quad h^2=\frac{I_0}{E_P}`,19],
 [1014.86,'שורש ריבועי • הגובה במטרים','לוקחים את השורש החיובי כי הגובה הוא מרחק. בודקים שעוצמת האור היא בכיוון אפס מעלות.',tex`h^2=\frac{I_0}{E_P}\quad\Rightarrow\quad h=\sqrt{\frac{I_0}{E_P}}`,19],
 [1020.60,'איזו חזקה מבטלים?','כדי לבודד קוסינוס בחזקה שלישית מוציאים שורש שלישי. כדי לבודד גובה בריבוע מוציאים שורש ריבועי.',point,19],
 [1028,'מה קורה אם משנים רק הספק?','היחס תקף כשהנצילות האורית, צורת הפיזור והגאומטריה נשמרות וכל ההארה הנבדקת מגיעה מהמקור המשתנה.',efficacy,19],
 [1033.10,'ההארה גדלה באותו יחס','בהנחות האלה השטף והעוצמה גדלים ביחס להספק. מכפילים את ההספק הישן ביחס בין היעד להארה הקיימת.',tex`P_{\mathrm{new}}=P_{\mathrm{old}}\cdot\frac{E_{\mathrm{target}}}{E_{\mathrm{old}}}`,19]
];
const rowsSummary=[
 [1043.77,'חזרה לסדק במדרכה','בוחרים את הסדק כנקודת הבדיקה ובודקים את תרומתו של כל פנס בנפרד.'],
 [1049.40,'קודם מודדים על הקרקע','מסמנים את ההיטל של מקור האור. משני ההפרשים במבט העל מקבלים את המרחק האופקי לסדק.',tex`\ell=\sqrt{(\Delta x)^2+(\Delta y)^2}`],
 [1053.84,'עוברים למבט צד','משווים בין המרחק האופקי לגובה. למציאת הזווית במעלות בוחרים במחשבון מצב מעלות.',tex`\alpha=\arctan\left(\frac{\ell}{h}\right)`],
 [1057.55,'קוראים את עקומת הפיזור','בגרף מנורמל בקנדלה לקילולומן מכפילים את הקריאה בשטף בקילולומן. בגרף בקנדלה קוראים ישירות.',tex`I_\alpha=I_{\mathrm{rel},\alpha}\cdot\Phi_{\mathrm{klm}}`],
 [1060.20,'תרומה של פנס אחד','מעלים בחזקה שלישית את ערך הקוסינוס. את הגובה מציבים במטרים ומעלים בריבוע.',point,19],
 [1063.07,'אותה נקודה • כמה פנסים','לכל פנס מחשבים זווית ועוצמה מתאימות. מחברים את תרומות ההארה בלוקס באותה נקודה.',tex`E_{P,\mathrm{total}}=E_{P,1}+E_{P,2}+\ldots`],
 [1067.25,'כשזזים לאורך המדרכה','המרחק והזווית משתנים. צורת האלומה נשארת קבועה, אבל כעת קוראים כיוון אחר על אותה עקומה.'],
 [1072.80,'מה מספרים הלומנים?','הלומנים מתארים את השטף הכולל. ההארה המקומית תלויה גם בגובה, במרחק ובפיזור האור.'],
 [1079.88,'מה משתנה אחרי הגשם?','שכבת מים על המדרכה יכולה ליצור השתקפות בולטת. המשטח הרטוב אינו בהכרח מראה מושלמת.'],
 [1087.84,'הדרך מהמשטח אל העין','מיקום הפנס והסדק לא השתנה. בהחזרה דמוית מראה זווית ההחזרה שווה לזווית הפגיעה ביחס לאנך.'],
 [1093.75,'מהפנס למדרכה ומהמדרכה לעין','הארה בלוקס מתארת את האור שמגיע למשטח. מה שנראה לעין תלוי גם באור שמוחזר ממנו.']
];
export const rows=[...rowsSphere,...rowsLED,...rowsShell,...rowsWheel,...rowsMath,...rowsSummary];
export const recap=rows.length-rowsSummary.length;


const ink='#143555', teal='#008374', blue='#2366b7', amber='#bc6500', red='#b33b29';
const lineBlue='#8babc7', sun='#ffd16e';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const fade=(p,s)=>p>0?'<g opacity="'+p+'">'+s+'</g>':'';
const eased=(t,d=2.2,wait=0)=>{ const u=Math.min(1,Math.max(0,(t-wait)/d));return u*u*(3-2*u); };
const path=(d,c=ink,w=4,fill='none',extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+fill+'" '+extra+'/>';
const oval=(x,y,a,b,fill,c='none',w=3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,fill,c,w)=>oval(x,y,r,r,fill,c,w);
const box=(x,y,w,h,fill,c='none',r=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="3"/>';
const label=(x,y,s,c=ink,size=26)=>'<text x="'+x+'" y="'+y+'" direction="'+(/[א-ת]/.test(s)?'rtl':'ltr')+'" font-size="'+size+'" font-weight="bold" text-anchor="middle" fill="'+c+'">'+s+'</text>';
const polar=(r,degrees)=>[Math.cos(degrees*Math.PI/180)*r,Math.sin(degrees*Math.PI/180)*r];
const group=(x,y,body,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
function glow(x,y) {
  return dot(x,y,34,'#ffe39e77')+dot(x,y,21,sun,amber)+dot(x-5,y-5,8,'#fff9de');
}

function sphere(n,t) {
  // Orthographic projection of the equator and a spherical cap. The vertical
  // axis tips toward the viewer, so the front half of each rim bends upward.
  const r=161, sin=.43, cos=Math.sqrt(1-sin*sin), q=eased(t);
  const rim=(y,a)=>oval(0,y,a,sin*a,'none',lineBlue,2);
  const globe=dot(0,0,r,'url(#lux01-glass)',blue)+rim(0,r)+oval(0,0,63,r,'none',lineBlue,2)
      +many(2,i=>rim((i?1:-1)*r*.56*cos,r*Math.sqrt(1-.56**2)));
  let s='<defs><radialGradient id="lux01-glass" cx="35%" cy="27%" r="72%"><stop stop-color="white"/><stop offset=".76" stop-color="#dcf1fc"/><stop offset="1" stop-color="#adcee4"/></radialGradient></defs>';
  if(n>=2)s+=fade(n===2?q:1,globe);
  function rays(count,from,step,length) {
    return many(count,i=>{
      const a=from+step*i, [x,y]=polar(length,a);
      return path('M0 0L'+x+' '+y,amber,3)+dot(x,y,4,amber);
    });
  }
  if(n===0) {
    s+=path('M-10 0V141H10V0',ink,3,'#8eabc0')+oval(0,148,54,11,'#b1cad9')+dot(0,0,49,'#ffecbb',ink,4);
    s+=rays(15,112.5,22.5,55+99*q);
  } else if(n<=5||n===9) {
    const a=r*.43, y=r*cos*Math.sqrt(1-.43**2), b=a*sin;
    const patch=oval(0,y,a,b,'#ffc253',amber);
    s+=fade(n===3?.28+.72*q:1,path('M0 0 L'+(-a)+' '+y+'A'+a+' '+b+' 0 0 0 '+a+' '+y+'Z',amber,3,'#ffd47077')+patch);
    const reach=[1, .15+.85*q,1,1, .25+.75*q,.3+.7*q,.8,1,1,.85+.15*q][n];
    s+=many(5,i=>{
      const x=(i-2)*a*.45, yp=y-b*Math.sqrt(1-(x/a)**2);
      return path('M0 0L'+(x*reach)+' '+(yp*reach),amber,2);
    });
    if(n>=2&&n<=5) {
      const [rx,ry]=polar(r*(n===2?.22+.78*q:1),-38);
      s+=path('M0 0L'+rx+' '+ry,blue)+dot(rx,ry,5,blue)+dot(49,-67,15,'#fff')+label(49,-58,'r',blue,30);
      if(n===3) s+=label(0,y+10,'A',ink,28);
    }
  } else {
    const e=r*sin, hemi='M-'+r+' 0 A'+r+' '+r+' 0 0 0 '+r+' 0 A'+r+' '+e+' 0 0 0 -'+r+' 0Z';
    s+=fade(n<=7?.2+.8*q:1,n===6?dot(0,0,r,'#ffd97888',amber):path(hemi,amber,3,'#ffcd68a0'));
    s+=rays(n===6?16:9,0,22.5,r*(n===8?.2+.8*q:1));
  }
  s+=glow(0,0);
  const [what,unit,hint]=[
    ['מקור נקודתי','360°','חתך במישור אחד'],
    ['זווית מרחבית','ω  [sr]','כל כיווני האלומה'],
    ['רדיוס הכדור','r  [m]','מהמרכז למעטפת'],
    ['שטח הכתם','A  [m²]','על פני הכדור'],
    ['שטף באלומה','φ  [lm]','בתוך הזווית בלבד'],
    ['עוצמת אור','1 lm / sr = 1 cd','פיזור אחיד באלומה'],
    ['כדור שלם','4π sr','כל המרחב'],
    ['חצי כדור','2π sr','המחצית התחתונה'],
    ['פיזור אחיד','ω = 2π sr','כל הכיוונים למטה'],
    ['אלומה צרה','ω < 2π sr','רק חלק מהכיוונים']
  ][n];
  return group(207,200,s)+box(409,98,288,205,'white')+label(553,149,what)+
    label(553,213,unit.replace('<','&lt;'),n===9?red:teal,n===5?28:35)+label(553,267,hint,blue,24);
}

function lamp(x,y,k=1) {
  return group(x,y,box(-110,-48,220,48,ink)+many(10,i=>box(-91+i*19,-69,10,25,blue,'none',3))+
    box(-105,-12,210,20,'white',ink)+many(6,i=>box(-84+i*30,-8,18,12,sun,'none',3)),k);
}

function led(n,t) {
  const q=eased(t);
  if(n<=2){
    return many(2,i=>{
      const x=i?530:190, col=i?'#ffd781':'#a9d9ff', power=i?3000:6000;
      const beam=path('M-63 0L-132 155H132L63 0Z','none',0,col)+oval(0,155,132,19,col);
      return group(x,137,
        fade(n===0?eased(t,2,i*.4):1,beam)+lamp(0,0,.75)+label(0,-80,i?'לבן חם':'לבן קר',i?amber:blue,29)+
        fade(n===0?0:n===1?eased(t,1.1,i*2.4):1,label(0,77,power+' K',ink,32))+path('M-144 175H144',ink,4)+
        (n===2?fade(q,box(-57,118,114,56,ink)+oval(0,117,23,8,'white',ink)+label(0,157,'? lx','white')):''));
    })+label(360,372,n===2?'ההארה תלויה גם בפיזור ובמרחק':n===1?'גוון האור בקלווין':'איזה משטח מקבל יותר אור?',teal,26);
  }
  if(n===3) {
    return label(360,53,'דוגמה • אותו שטף משני גופים',ink,28)+
      many(2,i=>group(0,91+137*i,
        label(100,52,i?'גוף ב׳':'גוף א׳')+
        box(174,0,i?164:328,44,blue)+label(242,31,i?'10 W':'20 W','white')+
        box(174,51,333,44,teal)+label(265,82,'1,000 lm','white')+
        fade(i?q:1,label(603,57,i?'100 lm/W':'50 lm/W',ink,26))))+
      fade(q,label(360,381,'אותו שטף במחצית ההספק',teal,25));
  }
  const heat=n===4, fins=many(9,i=>box(144+i*53,133,24,78,heat?blue:'rgb('+Math.round(70+137*q)+',98,68)',ink,6));
  return fins+box(100,199,496,65,'#a1bfda',ink)+box(121,219,178,48,ink)+label(210,252,'דרייבר','white',24)+
    path('M300 246H452V280',teal,6)+
    box(118,279,460,18,teal)+many(8,i=>box(138+54*i,295,40,23,sun,amber,5))+
    fade(heat?q:0,many(4,i=>group(153+130*i,119-38*q,
      path('M0 0q-10 -17 0 -32t0 -32m-12 14 12 -14 12 14',red,5))))+
    label(352,367,'לוח הלדים',ink,27)+
    (heat?'':box(102,50,496,64,'#ffede4',red)+label(350,92,'חום מצטבר בגוף התאורה',red,27));
}


function housing(n,t){
  const hit=n>=4, q=eased(t,hit?1.5:2);
  let s=box(60,42,300,319,'#e4edf5')+lamp(207,251,1.08)
    +path('M119 264Q207 351 295 264',blue,4,'#b2ddf8');
  if(n<3) s+=many(14,i=>dot(91+14*i,67+(i%3)*17+58*q,3+i%4,amber));
  if(n===3)s+=many(3,i=>path('M80 '+(98+i*10)+'l'+175*q+' '+(61*q),blue,3));
  if(n===0||n===1)s+=many(5,i=>group(115+47*i,64+(i%2)*26+66*q,path('M0 -19Q-21 10 0 11Q21 10 0 -19',blue,2,'#4e9bd1')));
  if(hit)s+=group(260-48*q,71+90*q,path('M-31 -32L-7 -56L25 -21L4 -1Z',ink,3,lineBlue)+path('M9 -38L50 -81',ink,15)+
    fade(q,path('M-30 -10l-19 1M-36 -20l-19 -4M8 11l19 4',red,5)));
  const code=n===0?'?':n===4?'IP ?':n===5?'IK':'IP';
  s+=label(430,156,code,ink,47);
  if(!hit&&n>0){
    for(let i=0;i<2;i++) {
      const x=480+i*103,active=n===i+2;
      s+=box(x,86,89,104,active?teal:'white',active?teal:lineBlue)+label(x+45,151,i?'5':'6',active?'white':ink,33);
    }
    s+=label(578,224,'דוגמה בלבד',blue,24);
  }
  if(n===0)s+=label(555,155,'אבק או מים',blue,29);
  if(hit)s+=path('M490 142H558',n===4?red:teal)+dot(604,142,31,'white',n===4?red:teal)+label(604,154,n===4?'×':'✓',n===4?red:teal,36);
  return s+label(529,282,['בדיקה נפרדת למכות','הגנת המעטפת','אטום לאבק','הגנה מסילוני מים','דרוש קוד נפרד','פגיעה מכנית'][n],ink,26)
      +label(529,325,n===5?'IEC 62262':n>0&&n<4?'IEC 60529':'',teal,24);
}

function wheel(x,y,angle,r){
  return group(x,y,'<g transform="rotate('+angle+')">'+dot(0,0,100,'#d9e8f1',ink,9)+
    many(6,i=>'<g transform="rotate('+i*60+')">'+path('M0 0V-86',lineBlue,14)+'</g>')+
    dot(0,0,22,ink)+dot(0,-79,15,'#ed8210','white',4)+'</g>',r/104);
}
function sampling(n,t){
  // Three time samples spaced one full turn apart; no flashing animation.
  const q=eased(t,Math.min(rowsWheel[n+1]?.[0]-rowsWheel[n][0]||6,6)*.84);
  if(n===4) {
    return wheel(205,209,720*q,148)+path('M512 47L579 150H445Z',ink,5,sun)+
      label(512,132,'!',ink,56)+label(516,217,'סכנה',red,37)+
      label(516,272,'הגלגל עדיין בתנועה',ink,26)+label(516,317,'אין להתקרב אליו',red,26);
  }
  if(n===0){
    return label(189,54,'תנועה אמיתית',teal,29)+label(524,54,'מה שנראה לעין',blue,29)+
      wheel(189,211,720*q,116)+wheel(524,211,0,116)+dot(189,123,24,'none',amber)+dot(524,123,24,'none',amber)+
      label(360,379,'איפה הסימון אחרי סיבוב שלם?',ink,26);
  }
  let s=label(84,67,'מיקום',ink,24)+label(84,96,'בפועל',ink,24)+label(84,191,'עוצמת',blue,24)+
    label(84,220,'האור',blue,24)+label(84,301,'מה',ink,24)+label(84,331,'שרואים',ink,24);
  const left=183, right=663;
  s+=path('M149 228H699',lineBlue,2);
  const curve=many(129,i=>(i?'L':'M')+(left+(right-left)*i/128)+' '+(222-66*Math.pow(Math.cos(Math.PI*i/64),10)));
  s+=path(curve,blue,4);
  for(let j=0;j<9;j++){
    const x=left+60*j;
    if(!(j%4))s+=path('M'+x+' 108v144',amber,3,'none','stroke-dasharray="6 6"')+wheel(x,310,0,50);
    if(j%2===0) s+=wheel(x,65,j*90,41);
    else s+=dot(x,65,4,lineBlue);
  }
  s+=path('M'+(left+(right-left)*q)+' 134v105',teal,4);
  s+=label(387,392,['','הקו הירוק מסמן את הזמן','בכל שיא רואים אותה תמונה','הסימון שב למקומו בכל שיא'][n],ink,25);
  return s;
}

function vertical(n,t){
  const q=eased(t,n===0?5:2.5);
  if(n>=8) return power(n,q);
  if(n===7){
    return many(2,i=>{
      const c=i?teal:blue, x=i?527:192;
      return box(x-152,30,304,350,'white')+
        label(x,81,i?'חיפוש הגובה':'חיפוש הקוסינוס',ink,26)+
        label(x,153,i?'h²':'(cos α)³',c,39)+
        path('M'+x+' 186v'+(56*q),c,5)+fade(q,path('M'+(x-13)+' 228l13 14 13 -14',c,5))+
        fade(q,label(x,301,i?'√':'∛',c,50)+label(x,345,i?'שורש ריבועי':'שורש שלישי',ink,25));
    });
  }
  const run=n===0?231*(1-.67*q):n===1?231*.33*(1-q):0;
  const h=n===4?182+65*q:247;
  const x=210+run,y=326-h;
  const angle=Math.atan2(run,h),endX=210+82*Math.sin(angle),endY=y+82*Math.cos(angle);
  let s=path('M97 326V42H210V'+y,ink,12)+path('M45 326H674',ink,6)+box(50,331,620,19,'#bacddf','none',3)+
    path('M210 '+y+'V326',blue,3,'none','stroke-dasharray="7 7"')+
    path('M210 '+y+'L'+x+' 326',amber,7)+lamp(210,y,.42)+
    path('M142 '+y+'h24m-12 0V326m-12 0h24',blue,4)+label(131,(326+y)/2+9,'h',blue,32)+
    dot(x,326,12,teal,'white')+label(x,389,'P',teal,29);
  if(run>2)s+=path('M210 '+(y+82)+'A82 82 0 0 0 '+endX+' '+endY,teal,5)+path('M'+endX+' '+endY+' L318 128',teal,2)+label(336,137,'α',teal,29);
  const cx=n<=1?548:505;
  const stages=[
    ['הנקודה מתקרבת','α ↓'],['הקרן אנכית','α = 0°'],['הגורם הזוויתי','(cos 0°)³ = 1'],
    ['הארה בנקודה','Eₚ  [lx]'],['מה מחפשים?','h  [m]'],['כפל ואז חילוק','h² = I₀ / Eₚ'],['גובה חיובי','h = √(I₀ / Eₚ)']
  ];
  s+=box(cx-144,83,288,155,'white')+label(cx,140,stages[n][0],ink,26)+fade(n===1?q:1,label(cx,199,stages[n][1],teal,33));
  if(n>=2) s+=oval(x,326,29,18,'none',teal,4);
  if(n===3) s+=fade(q,box(242,277,91,41,ink)+oval(287,276,23,8,'white',ink)+label(287,307,'lx','white'));
  if(n===2||n===5||n===6) s+=fade(q,label(cx,285,['','','חזקה שלישית','','','יחידות של מ״ר','מרחק במטרים'][n],blue,24));
  return s;
}

function power(n,q){
  const vals=['P','φ','Iα','Eₚ'];
  return label(360,48,'דוגמה • הגדלת ההספק באותו פנס',ink,28)+
    many(4,i=>{
      const y=89+i*68;
      const p=n===8?eased(q,.48,i*.17):1;
      return label(84,y+29,vals[i],i===0?blue:ink,28)+
        box(144,y,293,39,'#bdd7eb','none',5)+box(437,y,p*146.5,39,teal,'none',4)+
        fade(p,label(645,y+29,'×1.5',teal,26))+
        (n===9&&(i===0||i===3)?fade(q,box(137,y-7,454,53,'none',blue,8)):'');
    })+path('M437 76V345',blue,3,'none','stroke-dasharray="6 7"')+
    label(360,388,n===8?'אותה נצילות, אותה אלומה ואותו גובה':'תוספת של חצי להספק ולהארה',teal,25);
}

const parts=[[rowsSphere,sphere],[rowsLED,led],[rowsShell,housing],[rowsWheel,sampling],[rowsMath,vertical]];
export function render(i,t){
  for(const [sequence,draw] of parts){
    if(i<sequence.length)return draw(i,t);
    i-=sequence.length;
  }
  // The recap repeats the initial pavement scene in the parent track.
  return '';
}
