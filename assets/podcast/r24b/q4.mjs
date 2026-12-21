import {build,keys,box,dot,text,path,line,arrow,flow,lerp,sky,pale,pink,mint,dim,gold} from './board.mjs';

// 97162, printed page 5. Both 12 km lines end at A. Only L4 ends at B.
const regions={
 title:[729,11,80,29],hz:[245,39,230,30],scheme:[25,212,760,303],source:[28,334,99,35],
 t1:[107,99,694,27],percent:[213,99,225,27],t2:[14,131,794,30],cu:[319,132,112,29],
 fe:[204,132,121,29],uk:[123,132,87,29],parallel:[235,257,121,146],line:[253,264,89,38],
 high:[28,252,352,212],pointA:[334,250,50,69],low:[343,219,441,228],cb:[463,302,96,77],
 outgoing:[550,215,231,233],last:[556,217,178,110],distance:[628,248,66,22],data:[615,217,95,36],
 motor:[690,236,93,93],a:[354,589,454,30],b:[357,619,451,28],c:[249,648,559,31],
 d:[31,681,777,62],angle:[31,681,114,31],time:[293,715,198,27],e:[22,743,786,59]
};
const has=(id,list)=>list.split(' ').includes(id);
const bolt=(x,y,t)=>dot(x,y,'#ff755f42',20+6*Math.sin(4*t))+path('M'+(x+9)+' '+(y-22)+'l-18 23h18l-18 22',gold,6);
const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="4" fill="none"/>`;
const wire=(d,t,active,c=sky)=>active?flow(d,t,c):path(d,dim,4);
function grid(t,id){
 const step={sourceResult:0,sourceSub:0,sourceZ:0,powerK:0,source:0,first:1,pair:2,second:3,breaker:4}[id]??5;
 const stop=has(id,'a sideA baseA rememberA twoLines collect add nominal maximum voltage answerA')?2:has(id,'moveCB b near sumCB magCB')?4:step;
 const fault=has(id,'a sideA baseA rememberA twoLines collect add nominal maximum voltage answerA moveCB b near sumCB magCB far c upper');
 const p1=stop>=1?sky:dim,p2=stop>=2?mint:dim,p3=stop>=3?gold:dim,p4=stop>=4?sky:dim,p5=stop>=5?mint:dim;
 let s=text(82,50,'161 kV',sky,27)+text(268,50,'22 kV',p2,27)+text(557,50,'400 V',p4,27)
  +dot(39,194,'#19384e',29)+text(39,205,'∼',sky,32)+flow('M68 194H87',t,sky)
  +ring(112,194,25,p1)+ring(140,194,25,p1)+text(126,140,'T1',p1,29)
  +wire('M165 194H196',t,stop>=1)+line(196,112,196,280,p2,7)
  +line(338,105,338,312,p2,7)+path('M338 312H421V330',dim)+arrow(421,325,421,352,dim)
  +text(189,314,'BB1',p2,23)+text(311,350,'BB2',p2,23)
  +wire('M338 194H369',t,stop>=3,gold)+ring(394,194,25,p3)+ring(422,194,25,p3)+text(408,140,'T2',p3,29)
  +wire('M447 194H521',t,stop>=4)+box(461,170,57,47,'#173448',p4)+text(489,202,'CB2',p4,22)
  +wire('M521 194H547',t,stop>=5)+line(547,103,547,302,p5,7)+text(541,338,'BB3',p5,23)
  +wire('M547 127H653',t,stop>=5,mint)+path('M653 127H662M547 278H681V304',dim)
  +arrow(681,301,681,330,dim)+ring(687,127,25,p5)+text(687,136,'M',p5,24)
  +text(653,93,'B',p5,24)+text(592,106,'CB4',p5,23)+text(611,166,'L4',p5,24)
  +text(589,260,'CB3',dim,23)+text(642,260,'L3',dim,24)+text(361,106,'A',p2,27);
 for(const [i,y] of [141,247].entries()){
  s+=wire('M196 '+y+'H338',t,stop>=2,mint)+text(266,y-15,'L'+(i+1)+' · 12 km',p2,22);
 }
 if(fault)s+=bolt(...(stop===2?[338,141]:stop===4?[525,194]:[653,127]),t);
 const caption=['350 MVA','161 / 22 kV','L1 ∥ L2','22 / 0.4 kV','CB2  ·  400 V','L4  ·  230 m'][stop];
 return s+text(360,404,caption,pale,29);
}
// Keep CB2 on the shared feeder, upstream of both branch switches.
function feeder(t,id){
 const near=has(id,'intro local whyNear shortWay duty maxCB almost prospective'),back=has(id,'motorMissing missingB motors reverse contribution');
 let s=text(360,44,'400 V',pale,29)+box(17,165,96,72,'#162f45',sky)+text(65,211,'T2',sky)
  +flow('M113 201H273',t,sky)+box(143,164,102,74,'#192f44',sky)+text(194,211,'CB2',sky,30)
  +wire('M273 201H311V112H608',t,!near,mint)+path('M311 201V313H649V338',dim)
  +line(311,91,311,338,near?dim:mint,8)+text(311,72,'BB3',pale,24)
  +text(398,96,'CB4',near?dim:mint,26)+text(544,96,'L4',near?dim:mint,26)
  +text(511,167,'230 m',near?dim:mint,28)+text(391,296,'CB3',dim,25)+text(527,296,'L3',dim,25)
  +arrow(649,336,649,360,dim)+text(612,75,'B',pale,26)+line(608,112,634,112,dim,5)
  +ring(669,112,35,back?gold:pale)+text(669,121,'M',pale,28);
 if(back){
  s+=arrow(663,171,610,171,gold,t)+text(511,232,'Iₛₜ = ?',gold,30);
 }else s+=near?bolt(269,201,t):bolt(608,112,t);
 const note=back?'תרומת המנוע אינה ידועה':near?'קצר ביציאת המפסק':'קצר בקצה הקו';
 return s+text(360,400,note,near?pink:back?gold:mint,30);
}
function distance(t,id){
 const end=has(id,'gap risk compare again economize'),k=end?1:lerp(t,0,5);
 const current=x=>440/(Math.sqrt(3)*Math.hypot(.973558+.07*x,6.138331+2*Math.PI*50*.33*x/1000));
 const x=230*k;
 let s=path('M76 68V350H664',dim,4)+text(68,41,'kA',sky,25)+text(668,389,'m',sky,24)
  +text(91,390,'CB2',sky,24)+text(602,390,'B',mint,25);
 const points=Array.from({length:101},(_,i)=>[84+510*k*i/100,350-6*current(i*x/100)]);
 s+=path('M'+points.join('L'),mint,6)+dot(...points[100],gold,9)
  +line(points[100][0],points[100][1]+12,points[100][0],350,gold,3,'stroke-dasharray="5 8"')
  +text(442,76,'ℓ = '+x.toFixed(0)+' m',gold,28)+text(449,127,'I = '+(x<1?'41':current(x).toFixed(2))+' kA',mint,29);
 if(end)s+=text(190,82,'≈ 41 kA',pink,24)+dot(84,104,pink,8)+line(84,104,84+510*lerp(t,0,3),104,pink,2,'stroke-dasharray="6 10"');
 return s;
}
function parallel(t,id){
 const half=has(id,'pairRule half halfAnswer');
 let s=path('M39 192H121M605 192H680',pale,5)+line(121,74,121,301,mint,7)+line(605,74,605,301,mint,7)
  +text(121,45,'BB1',pale,25)+text(605,45,'BB2',pale,25);
 for(const [i,y] of [106,272].entries()){
  s+=wire('M121 '+y+'H605',t,i===0||half,mint)+box(247,y-32,229,64,'#122d43',i&&!half?dim:mint)
   +text(362,y+9,'L'+(i+1)+'  ·  12 km',i&&!half?dim:mint,28);
 }
 return s+text(358,386,half?'Z₁ = Z₂    →    Z₁ ∥ Z₂ = Z₁ / 2':'r₀ = 0.18 Ω/km   ·   L₀ = 1.3 mH/km',gold,29);
}
function vector(t,id){
 const second=has(id,'t2Size loss copperRt copperSub xt2 iron'),a=has(id,'sumA sumValue magA magValue remember'),b=has(id,'polarB angleB ratio shock');
 const [R,X,unit]=second?[.5632,4.444458,'mΩ']:a?[1.241333,5.123966,'Ω']:b?[17.07356,29.98302,'mΩ']:[.161333,1.290667,'Ω'];
 const x=105+268*R/X;
 let s=path('M70 35V342H337',dim,3)+text(65,25,'X',pale,23)+text(351,350,'R',pale,24)
  +arrow(105,342,x,342,sky,t,0,5)+arrow(x,342,x,74,mint,t,.32,5)+arrow(105,342,x,74,gold,t,.68,4)
  +text(490,67,second?'T2':a?'A':b?'B':'T1',pale,29)+text(490,397,unit,pale,25);
 const showR=second?has(id,'copperSub xt2 iron'):!has(id,'firstData firstZ firstR firstX active pct');
 const showX=second?has(id,'xt2 iron'):showR;
 s+=text(490,154,showR?'R = '+R.toFixed(5):'R = ?',sky,29)
  +text(490,225,showX?'X = '+X.toFixed(5):'X = ?',mint,29);
 const value=second?'4.48':b?'34.50345':a&&has(id,'magValue remember')?'5.27219':'√(R² + X²)';
 return s+text(490,302,'|Z| = '+value,gold,28);
}
function scale(t,id){
 const k=lerp(t,0,3);
 let s=text(170,49,'22 kV',sky,32)+text(555,49,'0.4 kV',mint,32)
   +ring(328,145,63,sky)+ring(392,145,63,mint)+flow('M63 145H265',t,sky)+flow('M455 145H655',t,mint)
   +text(360,250,'T2',pale,29)+text(161,218,'Zₐ',sky,27)+text(562,218,'Z′ₐ',mint,27)
   +box(42,293,633,31,'#21374c')+box(42,293,633*(1-k+k/3025),31,gold);
 return s+text(360,391,has(id,'square transformed')?'Z′ₐ = Zₐ / 3025':'Z′ₐ = Zₐ × (0.4 / 22)²',gold,31);
}
function rating(t,id){
 const compare=has(id,'example finalChoice dutyCheck'),h=compare?2:1;
 let s=text(360,45,'CB2  ·  400 V',pale,31);
 for(let i=0;i<h;i++){
  const y=131+i*127,c=i?mint:pink;
  s+=text(121,y,(i?50:40)+' kA',c,29)+box(48,y+21,615,29,'#21374c')+box(48,y+21,(i?570:456)*lerp(t,i*.4),29,c);
 }
 return s+line(514,86,514,338,gold,4,'stroke-dasharray="6 6"')+text(483,390,'Iₖ ≈ 40.874 kA',gold,30);
}
function units(t,id){
 const metric=has(id,'units metre');
 return flow('M55 182H665',t,sky)+dot(55,182,sky,12)+dot(665,182,mint,12)
  +text(61,136,'CB4',sky,27)+text(659,136,'B',mint,28)+text(360,71,'L4  ·  230 m = 0.23 km',pale,29)
  +text(360,263,'r₀ = 0.07 mΩ/m    ×    230 m',metric?gold:sky,28)
  +text(360,341,'L₀ = 0.33 mH/km    ×    0.23 km',metric?sky:gold,28);
}
function table(t,id){
 const answer=has(id,'coefficient factors');
 const p=lerp(t,0,1.7),x=240+180*.6944;
 let s=text(360,43,'Rₖ / Xₖ ≈ 0.569',gold,28);
 for(const [i,c] of [[0,'0.5'],[1,'0.6'],[2,'Rₖ / Xₖ']]){
  const xx=150+i*180;
  s+=box(xx,114,174,90,'#183448',sky)+text(xx+87,170,c,sky,30)
    +box(xx,211,174,90,'#153d39',mint)+text(xx+87,267,i===2?'Kₛₕ':answer?'1.2':'?',mint,30);
 }
 s+=arrow(x,55,x,109,gold,t)+line(240,89,240+180*p,89,gold,3);
 if(answer)s+=arrow(240,309,318,369,mint,t)+arrow(418,309,344,369,mint,t)+text(331,409,'1.2',mint,32);
 return s;
}
// Two components at the very same time. The shock estimate is a different case.
const phi=-25.34104312*Math.PI/180,amplitude=Math.SQRT2*7.36257225;
const ac=ms=>amplitude*Math.sin(Math.PI*ms/10+phi);
const dc=ms=>-amplitude*Math.sin(phi)*Math.exp(-ms/5.5898667);
function wave(t,id){
 const onlyAc=has(id,'sinus acPart'),onlyDc=has(id,'decay minus sign inertia tau tauNumber'),total=has(id,'instant resultD totalWave answerD sample timeAngle sampleTime');
 const phase=lerp(t,0,3.2);
 const ms=has(id,'answerD sampleTime timeAngle sample resultD instant')?10:20*phase;
 let s=path('M62 55V371M62 217H675',dim,3)+text(46,34,'kA',pale,23)
    +text(64,406,'0',pale,25)+text(357,406,'10 ms',gold,26)+text(650,406,'20 ms',pale,25)
    +line(357,58,357,372,gold,3,'stroke-dasharray="6 7"');
 function draw(fn,color,label,x){
  const X=62+29.5*ms,Y=217-12*fn(ms);
  return path(Array.from({length:141},(_,i)=>(i?'L':'M')+(62+i*590/140)+' '+(217-12*fn(i/7))).join(''),color,4)
    +dot(X,Y,color,8)+text(x,35,label,color,24);
 }
 if(!onlyDc)s+=draw(ac,sky,'מחזורי',189);
 if(!onlyAc)s+=draw(dc,mint,'דועך',356);
 if(total)s+=draw(u=>ac(u)+dc(u),pink,'סכום',532);
 if(has(id,'answerD resultD'))s+=text(518,114,'+5.20 kA',pink,30)+arrow(437,116,370,149,pink,t);
 else s+=line(62,358,62+295*phase,358,gold,5);
 return s;
}
function angle(t,id){
 const k=lerp(t,0,2.6),alpha=35,theta=alpha-k*60.341;
 const ray=(deg,color,r)=>arrow(213,212,213+r*Math.cos(deg*Math.PI/180),212-r*Math.sin(deg*Math.PI/180),color);
 return path('M23 212H400M213 20V403',dim,3)+ring(213,212,169,dim)+ray(alpha,sky,169)
  +ray(theta,gold,169)+text(537,102,'α = 35°',sky,31)
  +text(537,183,'φₖ = 60.341°',pale,28)+text(537,267,'δ = '+theta.toFixed(3)+'°',gold,28)
  +(id==='negative'?text(523,348,'sin(δ) ≈ −0.428',pink,26):'');
}
function earth(t,id){
 const single=has(id,'e earthPath out backPE equal double halfFault ratioEarth qualify approximation');
 let s=box(28,84,116,254,'#162d42',sky)+text(86,220,'T2',pale,30)+text(582,60,'B',pale,31)
  +flow('M144 113H580',t,sky)+text(347,90,'L4  ·  ZL',sky,27)+bolt(580,113,t);
 if(single)s+=flow('M580 113V312H144',t,mint)+text(353,289,'PE  ·  ZE',mint,27)+arrow(420,312,296,312,mint,t)
   +text(369,401,'ZL + ZE',mint,30);
 else s+=flow('M580 113V211H144M580 211V312H144',t,sky)+text(353,401,'שלושה מופעים במגע בנקודה אחת',pale,28);
 return s;
}
const art={grid,feeder,distance,parallel,vector,scale,rating,units,table,wave,angle,earth,
 setup:t=>keys(t,['MODE  →  CMPLX','SHIFT  →  MODE  →  DEG','i  =  √(−1)'],'CMPLX   ·   DEG'),
 calcA:t=>keys(t,['5.2721852…   →   Ans','1.1 × 22 ÷ (√3 × Ans)','=' ],'kV ÷ Ω  →  kA'),
 calcB:t=>keys(t,['17.07356 + 29.98302 i','SHIFT  →  2  →  3','=' ],'34.50345 ∠ 60.341° mΩ'),
 exp:t=>keys(t,['MODE  →  COMP    ·    DEG','SHIFT  →  ln','(−) 0.01 ÷ 0.00558987'],'e^(−t / τ) ≈ 0.16714'),
 recap:t=>keys(t,['CMPLX  →  R + iX','SHIFT  →  2  →  3  →  =','COMP  ·  DEG  →  SHIFT  →  ln'],'Z  ·  φₖ  ·  e^(−t / τ)')};
export const {rows,sections,notes,quizzes,marks,sizes,draw,layoutLine:wrapBankLine}=build(4,regions,String.raw`
0|intro|feeder|cb|||שני קצרים באותה רשת|מתחילים ממש ביציאה של המפסק הראשי. אילו עכבות נמצאות לפני התקלה?
5.7|local|feeder|cb|I_{k,CB2}\approx41\,\mathrm{kA}||כמעט 41 קילו־אמפר|זה סדר הגודל של הזרם הצפוי ליד המפסק, מצד הרשת.
8.9|far|feeder|motor|||עוברים להדקי המנוע|עד נקודה B עוברים עוד 230 מטר בקו העליון.
12.8|gap|distance|last|I_{k,B}\approx7.36\,\mathrm{kA}||בקצה הקו נשארים כ־7.36 קילו־אמפר|שני הערכים מתארים זרמים יעילים של קצר תלת־מופעי.
20.5|risk|distance|cb|||דיוק בטיחותי · גם בקצה הקו זה זרם גדול|כדי לדעת אם הציוד יעמוד בקצר צריך לבדוק גם את משך התקלה ואת נתוני הציוד.
29.8|same|grid|scheme|||מקור משותף, נקודות תקלה שונות|בכל פעם נעקוב מהרשת עד למקום הקצר שנבחר.
39.4|path|feeder|low|||מה משתנה בין שתי הנקודות?|ליד המפסק הזרם אינו עובר בקו הארוך. בקצר ליד המנוע הקו חלק מהמסלול.
46.2|length|distance|last|I_{k,\max}=\frac{1.1\cdot400}{\sqrt3\cdot\lvert Z(\ell)\rvert}|11|כל מטר מוסיף עכבה|על הציר האופקי רואים את המרחק לאורך הקו. ככל שהמרחק גדל הזרם הצפוי קטן.
55.3|route|grid|scheme|||שלוש תחנות בחישוב|מתקדמים עד A, ממשיכים למפסק ומשם לקצה הקו. בכל מעבר בודקים באיזה מתח עובדים.
66.5|paper|scan|title|||קיץ 2024 מועד ב׳ רפורמה · שאלון 97162|שאלה 4 בעמוד 5. את האיור המלא אפשר לפתוח בכל שלב בכפתור השאלה המלאה.
76.3|plan|grid|scheme|||איזה זרם מחפשים בכל סעיף?|נבדיל בין הזרם היעיל, הפסגה והערך ברגע נתון, ונבדוק מה משתנה בתקלה לאדמה.
84.8|sources|grid|b|||שני מקורות לתרגיל|נוסחאון מה״ט פברואר 2026 לחישובי הקצר וספר התקנות לבדיקת כושר ההפסקה.
94.5|read|grid|a||11|מהנוסחאון להצבה|תחילה מזהים את המתח השלוב ואת עכבת המסלול. רק אז מציבים מספרים.
105.2|assumptions|grid|high|||אילו נתונים נדרשים?|נבחין בין נתונים שקוראים באיור ובין הנחות שנדרשות כדי לחשב את תרומת הרשת.
113.1|calculator|setup|hz|||מכינים מחשבון|בוחרים מעלות ומצב מספרים מרוכבים. במחשבון היחידה המדומה מסומנת בדרך כלל באות i ובנוסחאון באות j.
127.2|paperMap|scan|scheme|||מזהים את הרכיבים משמאל לימין|האיור המקורי נמצא בעמוד 5 בשאלון. נעקוב אחרי הפסים, השנאים והענפים.
133.6|source|grid|source|S_k=350\,\mathrm{MVA}||הרשת המזינה|הספק הקצר נתון בקצה השמאלי. זהו נתון על הרשת המזינה.
138.7|first|grid|t1|S_{n1}=45\,\mathrm{MVA}||השנאי הראשון|המתח השלוב יורד מ־161 ל־22 קילו־וולט.
145.4|pair|grid|parallel|\ell_1=\ell_2=12\,\mathrm{km}||שני קווים מקבילים|שני הקווים מחברים את אותם פסי צבירה. כל אחד מהם באורך 12 ק״מ.
153.6|second|grid|t2|S_{n2}=2.5\,\mathrm{MVA}||השנאי השני|לפני השנאי נמצאת A. בצדו השני המתח השלוב הוא 400 וולט.
158.5|breaker|grid|cb|||מאתרים את המפסק הראשי|המפסק שמסומן CB2 נמצא בין השנאי השני לפסי הצבירה של המתח הנמוך.
161.8|outgoing|grid|last|\ell_4=230\,\mathrm{m}||מגיעים לנקודה B|אחרי הפיצול עוברים דרך מפסק היציאה העליון וקו L4 עד להדקי המנוע.
169.6|model|grid|parallel|||הנחות החישוב|שני קווי המתח הגבוה מחוברים. נזניח את העכבות הפנימיות של המפסקים והפסים.
181.1|motorMissing|feeder|motor||13|מה חסר לגבי המנוע?|בקצר בהדקיו מנוע מסתובב עשוי לתרום זרם. אין נתוני התנעה או עכבת מנוע בשאלה.
187.3|networkOnly|feeder|last|||מחשבים את תרומת הרשת בלבד|זהו גבול החישוב בכל התוצאות. אין להסיק שתרומת המנוע בהכרח אפס.
193.4|sideA|grid|pointA|||עוצרים לפני השנאי השני|הקצר הראשון הוא על פסי המתח הגבוה, אחרי שני הקווים המקבילים.
201.6|a|grid|a||11|סעיף א׳ · קצר תלת־מופעי ב־A|מתחילים מהמתח בנקודת הקצר ובונים את העכבה הכוללת עד אליה.
206.9|baseA|grid|high|Z_A=Z_s+Z_{T1}+Z_{1\parallel2}||כל העכבות בצד 22 קילו־וולט|מחברים עכבות מרוכבות. לכל רכיב מתחשבים גם בהתנגדות וגם בהיגב הרלוונטיים.
216.5|sourceZ|grid|source||12|מהזנת הרשת להיגב|מתייחסים לרשת כאל מקור בעל היגב השראי. משתמשים במתח הנקוב של הצד שאליו משקפים.
226.5|powerK|grid|source||12|מהו הספק קצר?|מכפלת המתח השלוב, הזרם ושורש שלוש נותנת הספק תלת־מופעי.
232.4|givenK|scan|source|S_k=350\,\mathrm{MVA}|12|הספק הקצר כבר נתון|אין צורך לחפש את זרם הקצר של רשת ההזנה כדי לקבל את ההספק.
240.4|sourceSub|grid|source|X_s=\frac{22^2}{350}\,\Omega|12|מציבים קילו־וולט ומגה־וולט־אמפר|ריבוע קילו־וולט חלקי מגה־וולט־אמפר נותן אוהם.
246.9|sourceResult|grid|source|Z_s=j1.382857\,\Omega|12|העכבה של רשת ההזנה|בהנחת היגב טהור הרכיב הממשי אפס. שומרים את התוצאה כרכיב מדומה חיובי.
254.4|firstZ|vector|t1||12|מפרידים בין הרכיבים של T1|החץ האופקי מסמן התנגדות, האנכי היגב והאלכסון את העכבה הכוללת.
265.2|firstR|vector|percent||12|התנגדות השנאי הראשון|הסימון עם האות a מציין את החלק הפעיל של מתח הקצר.
273.7|firstX|vector|percent||12|היגב השנאי הראשון|הסימון עם האות r מציין את החלק ההיגבי. כאן נתונים שני הניצבים בנפרד.
279.3|firstData|scan|percent|U_{a\%}=1.5,\quad U_{r\%}=12|12|קוראים את שני האחוזים|12 אחוזים כאן הם רכיב ההיגב בלבד. את מתח הקצר הכולל נפגוש בשנאי השני.
287.4|pct|vector|t1|\begin{gathered}R_{T1}=\frac{1.5\cdot22^2}{100\cdot45}\\X_{T1}=\frac{12\cdot22^2}{100\cdot45}\end{gathered}|12|ממירים אחוזים פעם אחת|מחלקים ב־100 בשתי השורות. את שני הרכיבים כותבים באוהם.
292.2|firstResult|vector|t1|Z_{T1}\approx(0.161333+j1.290667)\,\Omega|12|שומרים את העכבה המרוכבת|לסכום ייכנסו החלק הממשי והחלק המדומה בנפרד.
300.6|twoLines|grid|parallel|||מה משותף לשני הקווים?|שני הקצוות של כל אחד מחוברים לאותם פסים. לכן נחשב עכבה שקולה במקביל.
307.2|pairRule|parallel|parallel|Z_{1\parallel2}=\frac{Z_1Z_2}{Z_1+Z_2}||שני נתיבים זהים|במקביל המתח זהה בכל ענף. גם ההתנגדות וגם ההיגב השקולים הם מחצית מערכם לקו יחיד.
317.5|lineRule|parallel|line||13|קודם מחשבים קו יחיד|כופלים את ההתנגדות ואת ההיגב ליחידת אורך באורכו של קו אחד.
326.1|rline|parallel|parallel|R_1=0.18\cdot12=2.16\,\Omega|13|מוצאים התנגדות לאורך 12 ק״מ|ההתנגדות נתונה באוהם לקילומטר. את ההיגב נחשב מההשראות.
332.8|coil|parallel|line|L_0=1.3\,\mathrm{mH/km}=0.0013\,\mathrm{H/km}|22|מהשראות להיגב|משתמשים בקשר הכללי לסליל. לקו מציבים את ההשראות ליחידת אורך.
344.2|frequency|parallel|hz|0:2|22|מציבים את תדר הרשת|התקבל היגב לקילומטר. יש להכפיל אותו ב־12 לקבלת היגב הקו כולו.
348.7|wholeLine|parallel|parallel|Z_1=(2.16+j4.900885)\,\Omega|13|עכבת קו אחד|החלק המדומה הוא ההיגב לקילומטר כפול אורך הקו.
351.5|half|parallel|parallel|Z_{1\parallel2}=\frac{Z_1Z_2}{Z_1+Z_2}=\frac{Z_1}{2}||רק זוג הקווים מתחלק בשתיים|הרשת והשנאי הראשון משותפים לשני הענפים.
354.7|halfAnswer|parallel|parallel|Z_{1\parallel2}\approx(1.08+j2.450442)\,\Omega||העכבה השקולה של שני הקווים|החלוקה חלה על המספר המרוכב כולו.
360.2|collect|grid|high|3||מחברים בטור עד A|בפתרון המשותף האחוזים כבר הומרו לשברים עשרוניים. השנאי הראשון והרשת מופיעים פעם אחת.
363.3|add|grid|high|4||מחברים ממשי לממשי ומדומה למדומה|כל האיברים באוהם, בצד 22 קילו־וולט.
366.9|sumValue|vector|pointA|Z_A\approx(1.241333+j5.123966)\,\Omega||העכבה בנקודה A|שומרים את המספר המרוכב המלא לשיקוף בסעיף ב׳.
374.8|magA|vector|pointA|\lvert Z_A\rvert=\sqrt{1.241333^2+5.123966^2}||מחשבים את אורך הווקטור|כדי למצוא רק את גודל הזרם אפשר לחלק בגודל העכבה.
379.1|magValue|vector|pointA|\lvert Z_A\rvert\approx5.27219\,\Omega||גודל העכבה|אפשר לשמור את הגודל במחשבון, ובנפרד לרשום את שני הרכיבים.
382.4|nominal|grid|a||11|שתי שורות שונות בנוסחאון|בשורה הראשונה משווים לזרם במתח הנקוב. בשורה הבאה מוצאים את הזרם המרבי.
391.3|maximum|grid|a|5|11|לפי שיטת הקורס בוחרים בזרם המרבי|כופלים את המתח השלוב ב־1.1 פעם אחת בלבד.
398.2|voltage|grid|a|1.1\cdot22=24.2\,\mathrm{kV}|11|מגדילים את המתח במונה בעשרה אחוזים|את העכבות ואת יחס המתחים ממשיכים לחשב במתח הנקוב.
405.2|ans|calcA|a|\lvert I_{k,A}\rvert=\frac{1.1\cdot22}{\sqrt3\cdot5.2721852}|11|הקלדה כשהגודל נשמר במחשבון|מקיפים בסוגריים את המכפלה של שורש שלוש בתשובה הקודמת.
411.2|complexA|calcA|a|6|11|אפשר להציב גם את העכבה המרוכבת|זו ההצבה שבפתרון המלא. בשתי השיטות מתקבל אותו גודל של זרם.
416.65|answerA|grid|a|\lvert I_{k,A}\rvert\approx2.65\,\mathrm{kA}|11|תשובה א׳ · זרם הקצר המרבי|כ־2.65 קילו־אמפר מההזנה בנקודה A, בצד 22 קילו־וולט.
420.3|rememberA|grid|pointA|Z_A\approx(1.241333+j5.123966)\,\Omega||מה מעבירים לסעיף הבא?|שומרים את העכבה בצורת מלבן כדי לחבר בהמשך את התנגדות השנאי ואת ההיגב שלו.
428.3|moveCB|grid|cb|||עוברים אל המפסק|כעת מוסיפים את השנאי השני. הקצר נמצא ביציאת המפסק, לפני קווי החלוקה.
434.5|b|grid|b|||סעיף ב׳ · כושר הניתוק של CB2|נחשב את הזרם הצפוי ב־400 וולט ואחר כך נבדוק איזה דירוג מתאים.
438.6|reflect|scale|t2||13|שיקוף עכבה דרך שנאי|במונה מציבים את המתח בנקודת הקצר החדשה ובמכנה את מתח הבסיס של העכבה הקודמת.
450.3|convert|scale|low|7:8|13|מ־22 קילו־וולט ל־0.4 קילו־וולט|מעלים את כל יחס המתחים בריבוע. כפל באלף ממיר מאוהם למילי־אוהם.
458.2|square|scale|t2|\left(\frac{0.4}{22}\right)^2=\frac{1}{55^2}=\frac1{3025}|13|המתח קטן פי 55|באותן יחידות עכבה, שני הרכיבים קטנים פי 3,025.
467.6|transformed|scale|t2|Z'_A\approx(0.41036+j1.69387)\,\mathrm{m\Omega}|13|כל מה שנמצא עד A, בצד הנמוך|העכבה המשוקפת עדיין אינה כוללת את השנאי השני.
473.7|baseT|scan|t2|9:11|12|מוסיפים את השנאי השני|כדי לעבוד במילי־אוהם מכינים את עכבת הבסיס לפי 0.4 קילו־וולט ו־2.5 מגה־וולט־אמפר.
479.8|loss|scan|cu|\Delta P_{\rm Cu}=22\,\mathrm{kW}|12|קוראים את הפסדי הנחושת|ההפסד מספק את הנתון החסר לפיצול העכבה להתנגדות ולהיגב.
484.4|t2Size|vector|uk|12:14|12|שבעה אחוזים מייצגים את כל העכבה|הנתון נותן את אורך היתר. עדיין חסרים הניצבים.
488.7|copperRt|vector|cu|15|12|איך מקבלים את הניצב האופקי?|הפסדי הנחושת הם ההספק הפעיל שאובד בהתנגדות הליפופים.
494.5|copperSub|vector|cu|16:17|12|מציבים את הפסדי הנחושת|הספק השנאי הוא 2,500 קילו־וולט־אמפר. החלק היחסי מוכפל בעכבת הבסיס.
502.2|xt2|vector|uk|18:19|12|מחלצים את הניצב האנכי|מחסרים את ריבוע ההתנגדות מריבוע גודל העכבה ומוציאים שורש. התקבל היגב של כ־4.44446 מילי־אוהם.
509.1|iron|scan|fe|\Delta P_{\rm Fe}=4.8\,\mathrm{kW}|24|מדוע אין כאן הפסדי ברזל?|הם שייכים לענף המקביל של השנאי. מזניחים ענף זה בקירוב הקצר.
513.3|sumCB|grid|cb|20:21||מחברים את העכבה המשוקפת והשנאי|מוסיפים את שני המספרים המרוכבים באותן יחידות.
518.4|magCB|grid|cb|\begin{gathered}Z_{CB2}\approx(0.97356+j6.13833)\,\mathrm{m\Omega}\\\lvert Z_{CB2}\rvert\approx6.21506\,\mathrm{m\Omega}\end{gathered}||עכבה קטנה בצד הנמוך|נשמור את הרכיבים לסעיף ג׳. כעת נציב את העכבה במכנה של נוסחת הקצר.
523.1|maxCB|feeder|cb|22:23|11|זרם קצר ממש ביציאת המפסק|וולט חלקי מילי־אוהם נותן קילו־אמפר. הקו שאורכו 230 מטר טרם נכלל.
528|almost|feeder|cb|\lvert I_{k,CB2}\rvert\approx41\,\mathrm{kA}|11|זרם צפוי של כמעט 41 קילו־אמפר|כעת נבדוק מה נדרש מנתוני המפסק עצמו.
530.45|prospective|feeder|cb|\lvert I_{k,CB2}\rvert\approx40.874\,\mathrm{kA}|11|זהו הזרם הצפוי לעבור במפסק|הערך חושב לפי הרשת. כושר ההפסקה הוא נתון נפרד של הציוד במתח העבודה.
534.8|law|rating|b|I_{cu}>\lvert I_{k,\max}\rvert|§375ב|עמ׳ 375 · כושר הפסקה בבחירה ישירה|לפי תקנה 9(ב) משווים לזרם הקצר המרבי הצפוי לעבור במבטח. אין כאן נתוני הגנת גיבוי.
545.8|tooSmall|rating|b|40\,\mathrm{kA}<40.874\,\mathrm{kA}|§375ב|למה דירוג 40 קילו־אמפר אינו מספיק?|הדירוג נמוך מהזרם שחישבנו. אין לעגל את הזרם כלפי מטה בבחירת ציוד.
555.7|choose|rating|cb|I_{cu}>40.874\,\mathrm{kA}|§375ב|קוראים את הדירוג במתח העבודה|בוחנים את כושר ההפסקה ב־400 וולט, בנפרד מזרם העבודה הרציף.
559.7|example|rating|b|50\,\mathrm{kA}>40.874\,\mathrm{kA}|§375ב|תשובה ב׳ · דוגמה לדירוג מתאים|50 קילו־אמפר ב־400 וולט עובר את בדיקת כושר ההפסקה לפי נתוני התרגיל.
562.8|endCable|feeder|motor|||מה קורה בקצה הקו?|לקצר בהדקי המנוע יש מסלול ארוך יותר מאשר לקצר ביציאת המפסק.
566.5|c|grid|c||13|סעיף ג׳ · פסגת זרם הקצר ב־B|נמצא תחילה זרם יעיל בקצה הקו ואז נעבור לפסגה בעזרת מקדם ההלם.
572.1|upper|grid|last||13|מוסיפים רק את הענף העליון|קו L3 יוצא לצרכן אחר. כאן אין שני קווים מקבילים כמו בדרך ל־A.
575.6|units|units|data|230\,\mathrm{m}=0.23\,\mathrm{km}|13|בודקים את היחידה ליד כל נתון|ההתנגדות נתונה למטר, ואילו ההשראות לקילומטר.
581.1|metre|units|data|R_4=0.07\cdot230=16.1\,\mathrm{m\Omega}|13|בהתנגדות מציבים 230 מטר|מילי־אוהם למטר כפול מטרים נותן מילי־אוהם.
585.8|km|units|data|\begin{gathered}X_4=2\pi\cdot50\cdot0.33\cdot0.23\\\approx23.84469\,\mathrm{m\Omega}\end{gathered}|22|בהשראות מציבים 0.23 ק״מ|מיליהנרי כפול תדירות זוויתית נותן מילי־אוהם.
590|sumB|feeder|last|24:25|13|מצרפים את הקו לעכבת המפסק|מחברים את כל הרכיבים הממשיים ואת כל הרכיבים המדומים בנפרד.
592.6|polarB|calcB|motor|Z_B\approx(17.07356+j29.98302)\,\mathrm{m\Omega}||עוברים מהצגה מלבנית להצגה קוטבית|מקבלים את גודל העכבה ואת זוויתה החיובית. זווית הזרם ביחס למתח תהיה שלילית.
596.4|rms|feeder|motor|26:27|11|חוזרים לשורת הזרם המרבי|המתח עדיין 400 וולט. הפעם המכנה כולל את כל עכבת קו המנוע.
598.85|rmsB|feeder|motor|I_{k,B}\approx7.36257\angle{-60.341^\circ}\,\mathrm{kA}|11|הזרם היעיל בקצה הקו|שומרים את הגודל ואת זווית העכבה לסעיף ד׳.
602.2|missingB|feeder|motor||13|דיוק · חסרים נתוני המנוע|הנוסחאון מוסיף זרם התנעה לקצר בהדקי מנוע. כאן ניתן לאמוד רק את התרומה מצד הרשת.
609.7|shock|vector|c||13|איך עוברים לפסגה?|מחפשים את מקדם ההלם בתחתית עמ׳ 13 לפי רכיבי העכבה הכוללת.
614.2|ratio|vector|motor|\frac{R_K}{X_K}=\frac{17.07356}{29.98302}|13|התנגדות חלקי היגב|נשתמש ביחס של המסלול כולו עד B. אין להפוך את המונה והמכנה.
618.6|ratioResult|table|c|\frac{R_K}{X_K}\approx0.56944|13|מאתרים את היחס בשורה העליונה|קוראים את שתי העמודות שמשני צדי היחס המחושב.
622.6|columns|table|c|0.5<0.56944<0.6|13|יורדים באותן עמודות|קודם מוצאים את 0.5 ואת 0.6 בשורת היחס. בשורה שמתחת קוראים את מקדם ההלם.
627.4|coefficient|table|c|K_{\rm shok}=1.2|13|אותו מקדם בשני הקצוות|בשתי העמודות מופיע 1.2 ולכן אין צורך באינטרפולציה.
633.7|factors|table|c|28|13|מקדם ההלם שייך למעבר לפסגה|1.2 הוא המקדם הנקרא מהטבלה. הזרם היעיל כבר חושב במתח מוגדל.
637.5|once|feeder|motor|26|11|מקדם המתח כבר בפנים|הכפל ב־1.1 בוצע פעם אחת בחישוב הזרם היעיל. אין לחזור עליו בחישוב ההלם.
642.6|peakSub|feeder|c|28:29|13|מציבים את הזרם היעיל ומקדם ההלם|מכפילים בשורש שתיים ובמקדם 1.2 את גודל הזרם האפקטיבי שהתקבל.
650.86|answerC|feeder|c|I_{\rm shok}\approx12.4947\,\mathrm{kA}|13|תשובה ג׳ · כ־12.49 קילו־אמפר בפסגה|זהו אומדן הלם לפי הטבלה מצד הרשת בלבד.
655.5|d|wave|d||11|סעיף ד׳ · הזרם ברגע נתון|את הפסגה מהסעיף הקודם מחליפים כעת בערך הזרם בנקודת זמן מסוימת.
659.5|startAngle|angle|angle|\alpha=\varphi_U=35^\circ|11|זווית המתח בתחילת הקצר|מדובר במופע הראשון. הזווית הנתונה מתארת מתי ביחס לגל המתח התחיל הקצר.
664.6|sampleTime|wave|time|t=0.01\,\mathrm{s}=10\,\mathrm{ms}|11|מסמנים את רגע הדגימה|הקו המקווקו עומד על עשר אלפיות השנייה מתחילת הקצר.
670.5|totalWave|wave|d||11|המשוואה המלאה של הזרם הרגעי|מחברים את הערכים באותו זמן, עם הסימן של כל אחד מהם.
676.8|acPart|wave|d||11|בכחול הרכיב המחזורי|סינוס שמשרעתו שורש שתיים כפול הזרם היעיל.
679.8|decay|wave|d||11|בירוק הרכיב הדועך|הוא משלים את הרכיב המחזורי כך שהזרם הכולל מתחיל מאפס.
684.4|sinus|wave|d||11|קוראים את האיבר המחזורי|הכפל ב־360 חלקי שתי פאי ממיר את הזווית למעלות. מחברים את זווית המתח ומחסרים את זווית העכבה.
696.1|minus|wave|d||11|שומרים את סימן המינוס לפני האיבר הדועך|גם במעריך של החזקה מופיע מינוס. תפקידו להקטין את גודל הרכיב עם הזמן.
704.9|sign|wave|d||11|מדוע הרכיב הדועך חיובי כאן?|בודקים את הסימן של הסינוס לפני שמחברים את שני הרכיבים.
716.3|delta|angle|angle|30|11|דיוק · שומרים את הזווית המלאה|בקריינות הזווית מעוגלת ל־60 מעלות. לחישוב נשתמש ב־60.341 מעלות.
725.7|negative|angle|angle|\sin(-25.341^\circ)\approx-0.428005|11|הסינוס שלילי|המחשבון במצב מעלות. זווית שלילית קטנה מ־90 מעלות בגודלה נותנת כאן סינוס שלילי.
729.4|positive|wave|d|{-}\sin(-25.341^\circ)\approx+0.428005|11|מינוס כפול מינוס נותן פלוס|הסימן מחוץ לסינוס הופך את האיבר לחיובי. המעריך נשאר שלילי.
737.6|inertia|wave|d|i_a(0)=-i_p(0)|11|הזרם בסליל אינו קופץ|במודל הזה בתחילת הקצר שני הרכיבים מבטלים זה את זה. בהמשך הרכיב הירוק הולך ודועך.
748|tau|wave|d|32|11|מחשבים את קבוע הזמן|מציבים את ההיגב ואת ההתנגדות באותן יחידות, ואת התדר בהרץ.
751|tauNumber|wave|hz|33:34|11|כמה מהר הרכיב דועך?|קבוע הזמן כ־5.59 אלפיות השנייה. נשתמש בשניות גם בקבוע הזמן וגם ברגע הדגימה.
753.8|timeAngle|wave|time|31|11|חצי מחזור ב־50 הרץ|מחזור שלם אורך 20 אלפיות השנייה. אחרי 10 אלפיות התקדמנו ב־180 מעלות.
759|sample|wave|time|i_p=\sqrt2\cdot7.36257\cdot\sin(180^\circ-25.341^\circ)|11|מחשבים כל רכיב בנפרד|ברגע המסומן הרכיב המחזורי חיובי ושווה לכ־4.4565 קילו־אמפר.
763.1|exponent|exp|time|\begin{gathered}i_a=-\sqrt2\cdot7.36257\cdot\sin(-25.341^\circ)\\{}\cdot e^{-0.01/0.00558987}\approx0.7448\,\mathrm{kA}\end{gathered}|11|הקלדת המעריך|במצב חישוב רגיל במעלות לוחצים על מקש ההחלפה ואז על הלוגריתם הטבעי. מקלידים מעריך שלילי.
767.2|instant|wave|time|36|11|מציבים את הזרם היעיל|בשני הרכיבים מציבים 7.36257 קילו־אמפר. אין להציב את פסגת ההלם.
773.91|answerD|wave|d|i_k(0.01)\approx4.4565+0.7448=+5.2013\,\mathrm{kA}|11|תשובה ד׳ · זרם רגעי חיובי|כ־5.20 קילו־אמפר בכיוון שהוגדר מהרשת אל B. שני הרכיבים חושבו באותו רגע.
778.3|e|earth|e||11|סעיף ה׳ · קצר תלת־מופעי מול קצר לאדמה|מבקשים יחס בקירוב בשני סוגי קצר באותה נקודה. לא נדרש חישוב מספרי.
789.4|earthPath|earth|e||11|קצר חד־מופעי לאדמה|במונה מתח מופע. במכנה עכבת מסלול המופע בתוספת עכבת החזרה.
795.1|balanced|earth|c||11|בקצר תלת־מופעי מאוזן|במעגל השקול למופע אחד סופרים מוליך מופע אחד. הזרם נסגר דרך המופעים האחרים.
798.1|backPE|earth|e||11|בקצר לגוף דרך מוליך הגנה|הזרם עובר במוליך המופע וחוזר במסלול ההגנה. במודל הזה שתי העכבות בטור.
801.9|equal|earth|e|A_{PE}=A_L|11|איזו הנחה נדרשת מלבד החתך?|נניח שגם החומר והאורך זהים ושעכבת החזרה דומה לעכבת המופע.
806.7|double|earth|e|Z_L+Z_E\approx2Z_L|11|כאשר הקו קובע את רוב העכבה|עכבת מסלול התקלה לאדמה גדולה בקירוב פי שניים מעכבת הקו בחישוב המאוזן.
810.7|ratioEarth|earth|e|\frac{\lvert I_{K3ph}\rvert}{\lvert I_{K1ph(L-GND)}\rvert}\approx2|11|תשובה ה׳ · יחס של כשניים לאחד|באותו מתח מופע, הכפלת העכבה מקטינה בקירוב את הזרם למחציתו.
814.6|qualify|earth|e||11|דיוק · זהו קירוב בלבד|חתך זהה לבדו אינו מבטיח את היחס. העכבות של המקור, השנאים ומסלול ההארקה משפיעות עליו.
825.6|summary|grid|scheme|||סיכום · חוזרים לשאלה שבפתיחה|מה קובע את כושר ההפסקה של המפסק הראשי כשיש כמה מקומות אפשריים לקצר?
830.1|again|distance|motor|\lvert I_{k,B}\rvert\approx7.36\,\mathrm{kA}|11|למה לא להסתפק בזרם שבקצה?|הקו הארוך מגביל את הזרם בקצר ב־B. בודקים גם קצר קרוב למפסק.
839.8|economize|distance|cb|||ניסוי מחשבתי|הזיזו בדמיון את נקודת הקצר אל תחילת הקו. מה יקרה לעכבה בדרך?
845.9|whyNear|feeder|cb|22:23|11|קצר מיד אחרי המפסק|המסלול כבר אינו עובר ב־230 המטרים של קו המנוע. הזרם דרך המפסק גדל.
853.7|duty|feeder|b|\lvert I_{k,CB2}\rvert\approx40.874\,\mathrm{kA}|11|זה המקרה המחמיר בחישוב|המפסק צריך להיות מסוגל להפסיק את זרם הקצר הצפוי לעבור דרכו.
858.3|dutyCheck|rating|b|50\,\mathrm{kA}>40.874\,\mathrm{kA}|§375ב|בוחנים את המפסק לפי מקום התקנתו|הדירוג של 50 קילו־אמפר עובר את בדיקת כושר ההפסקה בתרגיל הזה.
867.8|motors|feeder|motor||13|שאלה למחשבה · מנועים נוספים|כדי לחשב את תרומת המנועים צריך לדעת אילו מנועים פעלו ומהם נתוניהם.
880.1|reverse|feeder|motor||13|מנוע מסתובב עשוי להזין את הקצר לזמן קצר|החץ הכתום מתאר תרומה אפשרית מהצד של המנוע. כיוון הזרם תלוי במקום התקלה.
885.8|contribution|feeder|motor||13|דיוק · הזרם בנקודת התקלה והזרם דרך מפסק|לכל מקור עוקבים אחרי המסלול עד הקצר. רק תרומה שעוברת במפסק מצטרפת לזרם דרכו.
899.3|practice|recap|d|||תרגול חוזר במחשבון|נסו שוב את הסכום המרוכב עד B ואת ההקלדה של האיבר הדועך במעלות. אפשר לחזור ישירות לסעיפים ג׳ וד׳.
`,[
 'בנקודה A מתקבלים כ־2.65 קילו־אמפר בצד 22 קילו־וולט.',
 'ליד CB2 צפויים כ־40.874 קילו־אמפר מצד הרשת. דוגמה לכושר הפסקה גדול יותר היא 50 קילו־אמפר ב־400 וולט.',
 'בנקודה B מתקבלים כ־7.36 קילו־אמפר יעילים וכ־12.49 קילו־אמפר בפסגה מצד הרשת.',
 'אחרי 10 אלפיות השנייה הזרם הרגעי במופע הראשון הוא כ־5.20 קילו־אמפר בכיוון החיובי.',
 'היחס בקירוב שניים לאחד כאשר עכבת הקו דומיננטית ועכבת החזרה דומה לעכבת המופע.'
],{
 baseA:['האם כוללים את השנאי השני בקצר ב־A?','כן','לא','הקצר נמצא לפני השנאי השני במסלול מרשת ההזנה.',1],
 twoLines:['איזו עכבה מתחלקת בשתיים?','עכבת קו יחיד','כל העכבה עד A','רק שני הקווים מחוברים בין אותם שני פסים.'],
 square:['מה קורה לעכבה כשהמתח קטן פי 55?','קטנה פי 55','קטנה פי 3,025','העכבה משתנה לפי ריבוע יחס המתחים.',1],
 tooSmall:['האם 40 קילו־אמפר מספיק בבחירה ישירה?','כן','לא','כושר ההפסקה צריך להיות גדול מהזרם הצפוי במפסק.',1],
 units:['איזה אורך מציבים ליד ההשראות הנתונה לקילומטר?','0.23','230','ממירים מטרים לקילומטרים בחלוקה באלף.'],
 once:['האם כופלים שוב ב־1.1 בחישוב ההלם?','כן','לא','מקדם המתח כבר נכלל בחישוב הזרם היעיל.',1],
 negative:['מה הסימן של הרכיב הדועך כאן?','חיובי','שלילי','הסינוס שלילי, ולפניו סימן מינוס.'],
 qualify:['האם שוויון החתכים לבדו מבטיח יחס מדויק של שניים?','כן','לא','גם המקור, השנאים ומסלול החזרה תורמים לעכבה.',1]
},art);

// Keep the bank's numerical values and group both current terms on a narrow screen.
export function layoutLine(tex){
 if(tex.startsWith('i(t)=')&&tex.includes('\\left[\\begin{aligned}'))
  return tex.replace('\\left[\\begin{aligned}',String.raw`\\{}\cdot\left[\begin{aligned}`);
 return wrapBankLine(tex);
}
