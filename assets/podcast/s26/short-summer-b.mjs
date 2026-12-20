import {cue as r,board,cards} from './summer-b-board.mjs';
import {line,box,path,text,arrow,dot,lerp,sky,pale,mint,gold,pink,dim} from './board.mjs';
export {sections} from './summer-b-board.mjs';
export const sizes=[[1021,1366]];
const shortImpedance={r:2.1,x:8.3075}; // סעיף א׳, שורה 13 בפתרון המשותף
const areas={intro:[99,65,899,35],table:[22,120,900,401],g:[22,229,898,85],t1:[22,312,898,104],t3:[22,413,898,55],line:[22,468,898,51],diagram:[35,582,900,350],sw:[696,638,100,88],C:[373,711,186,60],D:[371,839,213,58],a:[268,1024,731,80],b:[338,1108,659,112],c:[109,1227,890,33],d:[104,1268,896,81]};
export const rows=[
 r(0,'intro','קיץ 2026 ב׳ · שאלה 4','מפסק G2 פתוח, אבל הקו A–B עדיין מחובר. נעקוב אחרי מסלולי הקצר.','open','diagram'),
 r(28.6,'paths','שני מסלולים ממקור אחד','G1 מזין את C דרך הקו הישיר וגם דרך A–B–C.','open','sw'),
 r(56.2,'gen','נתוני הגנרטורים','כל גנרטור: 6 kV, 10 MW, מקדם הספק 0.8 ומתח קצר 12%.','scan','g'),
 r(78.4,'transformers','שני שנאים זהים','T1 ו־T2: 6/13.2 kV, הספק 5 MVA ומתח קצר 10%.','scan','t1'),
 r(98,'t3','שנאי T3 והקו','T3: 13.2/0.4 kV, הספק 2.5 MVA ומתח קצר 8%. עכבת הקו לקילומטר נתונה.','scan','t3'),
 r(118,'line','עכבת קו ליחידת אורך','ההתנגדות היא 0.2 Ω לק״מ וההיגב 0.3 Ω לק״מ.','scan','line'),
 r(127.5,'ps','פעיל ומדומה','לצורך עכבת הגנרטור אנחנו צריכים הספק מדומה ב־VA ולא MW.','power','g'),
 r(154.6,'s','ההספק המדומה של הגנרטור','מחלקים 10 מגה־וואט במקדם ההספק 0.8.','power','g','0'),
 r(180,'a','א׳ · קצר תלת־מופעי ב־C','המפסק פתוח; נקודת הקצר k1 ברשת 13.2 קילו־וולט.','scan','a'),
 r(212.2,'parallel','קווים מקבילים','דרך ישירה 15 ק״מ ודרך עוקפת A–B–C באורך 35 ק״מ. שניהם מחוברים גם כש־SW פתוח.','bank01','C','10'),
 r(237.5,'fault-side','ייחוס העכבות לנקודת הקצר','נקודת הקצר C נמצאת בצד 13.2 קילו־וולט. נייחס לצד זה את כל העכבות.','open','C'),
 r(247.9,'xg','היגב הגנרטור במתח 6 kV','מחשבים באמצעות מתח הקצר היחסי, ריבוע המתח השלוב וההספק המדומה.','impGen','g',String.raw`X_G=\frac{12}{100}\frac{6000^2}{12.5\cdot10^6}=0.3456\ \Omega`,'12'),
 r(262.2,'reflect','מעבירים את ההיגב לצד המתח הגבוה','כופלים בריבוע יחס המתחים. כעת גם הגנרטור וגם השנאי מיוחסים ל־13.2 kV.','reflect','t1','5','12'),
 r(279,'xt1','היגב השנאי T1','אותה נוסחה, עם נתוני השנאי ומתח 13.2 kV.','impGen','t1',String.raw`X_{T1}=\frac{10}{100}\frac{13200^2}{5\cdot10^6}=3.4848\ \Omega`,'12'),
 r(291,'source','העכבה הטורית והשקולה','מחברים את היגבי המקור; אורך הקווים השקול הוא 10.5 ק״מ. מכפילים בעכבה לק״מ.','stack','diagram','9:11'),
 r(319.9,'zk','עכבת הקצר','חיבור מרוכב של הקו והמקור. במחשבון עוברים לגודל העכבה לקבלת 8.5688 אוהם.','stack','C','12:14','12'),
 r(334,'ik','זרם קצר צפוי מרבי','משתמשים במתח שלוב ובמקדם 1.1. הזרם כ־978.33 אמפר הוא ערך יעיל.','effective','a','15:16','11'),
 r(349.2,'decay','למה זרם ההלם גבוה יותר?','סכום של רכיב מחזורי ורכיב אפריודי דועך. השיא הרגעי שונה מהערך היעיל.','wave','a'),
 r(377.6,'k','המקדם K מטבלת זרם ההלם','יחס R/X הוא 0.2528; מבצעים אינטרפולציה בין 0.2 לבין 0.3.','interpolate','a','17:19','13'),
 r(404.8,'shock','זרם ההלם','מכפילים את הערך היעיל בשורש שתיים וב־K. תוצאה בקירוב: 2002 אמפר שיא.','rms','a','20:21','13'),
 r(423,'b','ב׳ · זרם רגעי לאחר 15 מילישניות','זווית התחלת הקצר 45°; נדרשת סכימה של שני רכיבי הזרם ברגע הנתון, לא גודל RMS.','scan','b'),
 r(434.5,'time','מאיפה מגיעה זווית העכבה?','ממירים 15 מילישניות ל־0.015 שניות. במשולש העכבה ההיגב מול הזווית וההתנגדות צמודה אליה. הטנגנס הוא הניצב שמול הזווית חלקי הניצב הצמוד.','angle','b','22:23'),
 r(462.8,'phi','איך עוברים מיחס למעלות?','מחלקים את ההיגב 8.3075 בהתנגדות 2.1 ומקבלים 3.956 בקירוב. זה הטנגנס של הזווית. טנגנס הפוך במצב מעלות נותן 75.81°.','angle','b','22:23'),
 r(483.6,'tau','קבוע הזמן והפרש הזוויות','לחישוב קבוע הזמן מחלקים את היחס בתדירות הזוויתית. לחישוב הפרש הזוויות מחסרים מ־45° את זווית העכבה שמצאנו.','angle','b','24:25','11'),
 r(492.1,'periodic','הרכיב המחזורי ברגע המבוקש','מציבים ω = 2πf ומצמצמים את 2π. מחשבים את הסינוס במצב מעלות (DEG).','periodic','b','26:31','11'),
 r(507.4,'aperiodic','הרכיב האפריודי','המעריך כולל את היחס בין הזמן לבין קבוע הזמן. הרכיב ברגע הזה חיובי: כ־215.3 A.','aperiodic','b','32:34','11'),
 r(520.5,'instant','מחברים עם הסימנים','הרכיב המחזורי שלילי; הרכיב הדועך חיובי. מתקבל זרם רגעי של כ־−972.9 A.','sumwave','b','35','11'),
 r(535,'zero','בדיקת היגיון בזמן אפס','בעת הופעת הקצר הרכיבים מתבטלים זה מול זה במודל שבו הזרם לפני הקצר מוזנח.','zerowave','b','36:37'),
 r(551.1,'answer-b','ב׳ · הזרם לאחר 15 מילישניות','הסימן השלילי מתאר את כיוון הזרם ברגע המבוקש. הזרם הרגעי הוא בקירוב מינוס 973 אמפר.','sumwave','b','35','11'),
 r(555.6,'c','ג׳ · קצר ב־D במתח נמוך','המפסק עדיין פתוח. צריך להוסיף את השנאי T3, ואז להעביר את הזרם לצד 400 וולט.','scan','c'),
 r(573.2,'xt3','מוסיפים את היגב T3','העכבה מיוחסת עדיין לצד 13.2 kV. מוסיפים בטור כ־5.576 אוהם.','bank20','t3','38:42','12'),
 r(590,'zd','עכבת הקצר עד D','גודל העכבה כ־14.041 אוהם. זרם הקצר בצד המתח הגבוה הוא כ־597.04 A.','down','D','43:45','11'),
 r(603.1,'ratio','יחס השנאה 33','מתח יורד פי 33, וזרם עולה פי 33 בשנאי אידיאלי.','down','D','46','21'),
 r(624.5,'id','הזרם בנקודת D','כופלים 597.04 ב־33 ומקבלים 19.70 kA.','bank21','D','47:48','11'),
 r(645.2,'breaker','זרם צפוי לעומת דירוג מפסק','בנתוני המצב הפתוח, 25 kA היא דוגמה לכושר ניתוק מעל הזרם הצפוי. יש לבדוק את המתח ואת דירוגי הציוד המתאימים.','rating','c',null,'§375ב'),
 r(665,'d','ד׳ · סוגרים את SW','כעת שני הצדדים מזינים קצר ב־C.','scan','d'),
 r(674.9,'symmetric','שני מקורות זהים וסימטריים','בהנחת מקורות מסונכרנים וזהים כפי שבשאלה, A ו־B באותו פוטנציאל.','closed','diagram'),
 r(696.2,'zeroab','אין זרם בקו המקשר A–B','הקצר מוזן משני מסלולים זהים, כל אחד עם המקור והשנאי שלו וקו 15 ק״מ.','bank30','C','49:50'),
 r(726,'halve','שתי עכבות זהות במקביל','העכבה השקולה היא חצי מעכבת מסלול אחד.','bank31','C','51:52'),
 r(737,'ikclosed','זרם הקצר עם שני המקורות','מציבים את העכבה השקולה ומקבלים כ־1657.93 אמפר.','closed','d','53:54','11'),
 r(748.4,'summary','סיכום ארבעת הסעיפים','שני מצבי מפסק ושתי נקודות קצר: שימו לב גם לערך רגעי לעומת ערך יעיל.','summary','diagram'),
 r(771.8,'extension','הרחבה · קצר D עם SW סגור','לא נדרש בסעיף ד׳. אם בודקים גם מצב זה, מוסיפים את T3 לעכבה השקולה של שני המקורות.','closedDown','D',String.raw`Z_D=1.5+j(4.82875+5.5757)\ \Omega`),
 r(787,'extresult','כושר ניתוק נבחן בכל מצבי ההזנה','באותן הנחות חישוב, מתקבל ב־D כ־26.3 kA, ולכן 25 kA לא מספיק למצב זה. זו הרחבה לימודית ולא בחירת ציוד להתקנה.','ratingClosed','D',String.raw`I_{k,D}=33\frac{1.1\cdot13200}{\sqrt3\,|Z_D|}\approx26.3\ \mathrm{kA}`),
 r(799.1,'rules','סוף · מה לזכור?','מעבירים עכבות לצד מתח משותף, בודקים את מסלולי ההזנה ומבחינים בין זרם קצר צפוי (ערך יעיל), זרם רגעי וכושר ניתוק.','rules','diagram')
];
// Break the shared solution's long expressions without changing their terms.
export function layoutLine(line,index){
 // Tighten only the products in the handbook formula on the recording board.
 if(index===26)return line.replaceAll('\\cdot','\\!\\cdot\\!');
 if(index!==22&&index!==24)return line;
 const [left,...right]=line.split('=');
 if(right.length!==2)return line;
 return '\\begin{aligned}'+left+'&='+right[0]+'\\\\&='+right[1]+'\\end{aligned}';
}
export const notes=['א׳ · Iₖ≈978.33 A RMS · iₕ≈2002 A שיא','ב׳ · i(15ms)≈−972.9 A','ג׳ · Iₖ,D≈19.70 kA · SW פתוח','ד׳ · Iₖ,C≈1657.93 A · SW סגור'];
export const quizzes={parallel:['SW פתוח. האם גם הקו A–B מנותק?','לא','כן','SW מנתק רק את ענף G2.'],shock:['978.33 A מתארים…','ערך יעיל','זרם שיא','זרם ההלם מחושב בנפרד.'],instant:['מדוע הזרם הרגעי שלילי?','כיוון ביחס לייחוס ברגע זה','הזרם אינו קיים','הערך הרגעי משתנה עם הזמן.'],zeroab:['מהו הזרם ב־A–B כאשר המקורות זהים ומסונכרנים?','אפס','כל זרם הקצר','שני קצות הקו באותו פוטנציאל.']};
function network(mode,t){
 const closed=mode==='closed'||mode==='closedDown',down=mode==='down'||mode==='closedDown';
 const A=[177,140],B=[543,140],C=[360,275],D=[360,394];
 let out=box(74,22,206,60,'#183347',sky)+text(177,61,'G1 · T1',sky,28)+box(440,22,206,60,'#183347',closed?mint:dim)+text(543,61,'G2 · T2',closed?mint:dim,28)
  +line(177,82,...A,sky,6)+line(543,82,543,99,closed?mint:dim,5)+line(543,116,...B,dim,5)
  +line(543,99,closed?543:575,116,closed?mint:pink,5)
  +line(...A,...B,dim,5)+line(...A,...C,dim,6)+line(...B,...C,dim,6)
  +arrow(190,150,342,262,sky,t,0,8);
 if(closed)out+=arrow(530,150,378,262,mint,t,.4,8)+text(360,126,'I = 0',gold,27);
 else out+=arrow(201,140,519,140,gold,t,.4,7)+arrow(530,150,378,262,gold,t,.8,7)+text(360,126,'20 km',gold,24);
 for(const [name,[x,y]] of Object.entries({A,B,C,D})){if(name==='D'&&!down)continue;out+=dot(x,y,'#183347',23)+text(x,y+9,name,pale,27);}
 out+=text(230,223,'15 km',sky,23)+text(490,223,'15 km',closed?mint:gold,23);
 if(down)out+=arrow(360,298,360,370,gold,t,1,7)+box(281,313,158,46,'#183347',gold)+text(360,343,'T3 · 33:1',pale,24)+text(490,404,'k2',pink,30);
 else out+=text(408,285,'k1',pink,32);
 out+=text(360,down?424:360,down?'400 V':'13.2 kV',pale,25);
 return out;
}
function wave(kind,t){
 const x0=94,w=566,base=215,h=.078,xx=m=>x0+m*w/40;
 const pi=m=>1383.567*Math.sin(2*Math.PI*50*m/1000-30.814*Math.PI/180);
 const dc=m=>708.731*Math.exp(-m/12.592);
 const funcs=[[pi,sky],[dc,gold],[m=>pi(m)+dc(m),mint]];
 let out=line(x0,55,x0,375,dim,2)+line(x0,base,660,base,dim,2)+text(40,47,'A',pale,23)+text(690,423,'ms',pale,21);
 for(const a of [-2000,-1000,0,1000,2000]){const y=base-a*h;out+=line(x0-5,y,x0+5,y,dim,2)+text(x0-10,y+6,String(a),pale,19,'end');}
 for(const m of [0,10,15,20,30,40])out+=line(xx(m),base-4,xx(m),base+5,dim,2)+text(xx(m),398,String(m),pale,20);
 const sel=kind==='periodic'?[0]:kind==='aperiodic'?[1]:[0,1,2];
 for(const i of sel){
  const [fn,c]=funcs[i],last=Math.min(160,Math.floor(160*lerp(t,i*.18,1.4)));
  let d='';for(let j=0;j<=last;j++){const m=j/4;d+=(j?'L':'M')+xx(m)+' '+(base-fn(m)*h);}
  out+=path(d,c,i===2?5:3);
 }
 if(kind!=='wave'){
  const m=kind==='zerowave'?0:15,x=xx(m);
  out+=line(x,58,x,370,pink,2,'stroke-dasharray="5 5"');
  for(const i of sel)out+=dot(x,base-funcs[i][0](m)*h,funcs[i][1],6);
 }
 const labels=kind==='periodic'?['מחזורי','−1188.3 A',sky]:kind==='aperiodic'?['דועך','+215.3 A',gold]:kind==='sumwave'?['סכום','−972.9 A',mint]:kind==='zerowave'?['בזמן אפס','0 A',mint]:['כחול: מחזורי','זהב: דועך',gold];
 return out+box(110,5,500,37,'#183347')+text(245,31,labels[0],kind==='wave'?sky:pale,24)+text(470,31,labels[1],labels[2],24)+(kind==='wave'?text(360,66,'ירוק: סכום',mint,23):'');
}
function stack(t){return box(70,35,580,90,'#183347',sky)+text(360,72,'גנרטור + שנאי (צד 13.2 kV)',pale,27)+text(360,108,'j5.1575 Ω',sky,29)+arrow(360,128,360,169,gold,t)+box(70,170,580,90,'#183347',gold)+text(360,205,'שני הקווים במקביל',pale,27)+text(360,243,'2.1 + j3.15 Ω',gold,29)+arrow(360,263,360,303,mint,t,.5)+box(70,305,580,90,'#183347',mint)+text(360,341,'עכבה כוללת',pale,27)+text(360,379,shortImpedance.r+' + j'+shortImpedance.x+' Ω',mint,30);}
// A right triangle in the complex plane, in a single scale for R and X.
function impedanceAngle(t){
 const {r,x}=shortImpedance,angle=Math.atan2(x,r),degrees=(angle*180/Math.PI).toFixed(2);
 const ox=65,oy=344,scale=30,rx=ox+r*scale,xy=oy-x*scale;
 const arcR=48,ax=ox+arcR*Math.cos(angle),ay=oy-arcR*Math.sin(angle);
 return text(360,37,'זווית העכבה מהציר הממשי',pale,31)
  +line(ox,oy,319,oy,dim,2)+line(ox,oy,ox,70,dim,2,'stroke-dasharray="5 6"')
  +line(ox,oy,rx,oy,sky,7)+line(rx,oy,rx,xy,mint,7)
  +path('M'+(rx-15)+' '+oy+'v-15h15',pale,2)
  +arrow(ox,oy,rx,xy,gold,t,0,5)
  +path('M'+(ox+arcR)+' '+oy+' A'+arcR+' '+arcR+' 0 0 0 '+ax+' '+ay,gold,3)
  +text(ox+26,oy-21,'φ',gold,26)+text(rx+18,xy-13,'Z',gold,29)
  +text(121,377,'R = '+r+' Ω',sky,26)
  +text(237,207,'X = '+x+' Ω',mint,26)
  +text(225,237,'ניצב מול',mint,24)+text(121,405,'ניצב ליד',sky,24)
  +line(332,62,332,410,dim,2)
  +text(519,86,'טנגנס = מול / ליד',pale,28)
  +text(519,130,'tan φ = X / R',gold,34)
  +text(519,172,'tan φ ≈ '+(x/r).toFixed(3),pale,28)
  +text(519,214,'φ = tan⁻¹(X / R)',gold,32)
  +text(519,260,'φ = tan⁻¹('+x+' / '+r+')',gold,27)
  +box(354,280,330,57,'#183347',mint)
  +text(519,320,'φ ≈ '+degrees+'°',mint,36)
  +text(519,367,'SHIFT → TAN · DEG',pale,27)
  +text(519,404,'לא הופכים את המונה והמכנה',pale,24);
}
function interpolate(t){let x=140+(560-140)*.528;return line(140,340,600,340,dim,2)+line(140,89,560,310,sky,5)+line(x,89+221*.528,x,340,gold,3,'stroke-dasharray="6 5"')+dot(x,89+221*.528,gold,9)+text(140,72,'1.5',sky,28)+text(560,291,'1.4',sky,28)+text(140,375,'0.2',pale,25)+text(560,375,'0.3',pale,25)+text(x,405,'0.2528',gold,25)+text(x+90,153,'K = 1.4472',gold,30);}
export const {marks,draw}=board(4,rows,sizes,areas,null,{
 open:t=>network('open',t),closed:t=>network('closed',t),down:t=>network('down',t),closedDown:t=>network('closedDown',t),
 power:t=>cards([['הספק פעיל','10 MW'],['מקדם הספק','0.8'],['הספק מדומה','12.5 MVA']],t),
 impGen:(t,id)=>cards(id==='xt1'?[['T1 · מתח קצר','10%'],['צד 13.2 kV','5 MVA'],['היגב','3.4848 Ω']]:[['G1 · מתח קצר','12%'],['צד 6 kV','12.5 MVA'],['היגב','0.3456 Ω']],t),
 reflect:t=>cards([['צד הגנרטור','0.3456 Ω'],['יחס מתחים בריבוע','(13.2 / 6)²'],['צד מתח גבוה','1.6727 Ω']],t),stack,
 effective:t=>cards([['מתח נקוב','13.2 kV'],['גודל עכבת הקצר','8.5688 Ω'],['זרם קצר יעיל','978.33 A']],t),
 rms:t=>cards([['הזרם היעיל','978.33 A'],['מקדם הלם','√2 × 1.4472'],['שיא זרם ההלם','2002 A']],t),
 angle:impedanceAngle,wave:t=>wave('wave',t),periodic:t=>wave('periodic',t),aperiodic:t=>wave('aperiodic',t),sumwave:t=>wave('sumwave',t),zerowave:t=>wave('zerowave',t),interpolate,
 rating:t=>cards([['זרם קצר חזוי · SW פתוח','19.70 kA'],['דוגמת דירוג לבדיקה','25 kA']],t),
 ratingClosed:t=>cards([['זרם קצר חזוי · SW סגור','26.3 kA'],['דירוג 25 kA','לא מספיק במצב זה']],t),
 summary:t=>cards([['א׳ · יעיל ושיא','978.33 A / 2002 A'],['ב׳ · רגעי','−972.9 A'],['ג׳ · במתח נמוך','19.70 kA'],['ד׳ · שני מקורות','1657.93 A']],t),
 rules:t=>cards([['עכבות','צד מתח משותף'],['מסלולי קצר','כל מצבי ההזנה'],['זרם צפוי','לעומת דירוג ציוד']],t)
});
