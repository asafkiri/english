import {readParts} from '../../neutral-chapters.mjs';
import {readNetwork} from '../../dual-feed-intro.mjs';
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight} from './board.mjs';
// The booklet panel already displays these source rows above the substitution.
export const originalLines=new Set([0,11,13,18,30,60]);
export const sizes=[[700,1674*700/1734]];
const ranges={intro:[145,8,545,96],data:[358,112,331,35],network:[80,200,569,166],A:[85,205,68,45],B:[166,278,89,49],C:[278,278,86,49],D:[388,283,114,46],E:[510,280,99,48],switch:[550,205,98,43],a:[40,419,650,81],b:[216,502,448,22],c:[10,561,679,78],d:[16,644,650,21]};
const marking=k=>highlight(ranges[k]||ranges.network);
const r=(t,id,h,d,f,page,scene,mark)=>[t,id,h,d,f,page,scene,mark];
export const rows=[
r(0,'intro','קיץ 2026 א׳ · שאלה 2','המפסק CB1 פתוח. האם הצרכן בנקודה E עדיין מוזן?',null,null,'paper:network','switch'),
r(16,'route','עוקבים אחר מסלול ההזנה','המפסק נמצא מימין להסתעפות E. מקור A מזין את כל הצרכנים.',null,null,'open','network'),
r(55.1,'goal','מכינים את דף העבודה','זרמים, חתכים, מפלי מתח והזנה דו־צדדית. עובדים במרוכבים ובמעלות.',null,null,'open','network'),
r(107.1,'data','נתוני הרשת והמוליכים','מתח 400 V; התנגדות סגולית 1/58 Ω·ממ״ר למטר; היגב 0.1 Ω/km.',null,null,'paper:data','data'),
r(136.3,'resistivity','התנגדות סגולית','התנגדות המוליך תלויה בחומר, באורך ובשטח החתך.','R=\\rho\\frac{l}{F}','9','material','data'),
r(164.4,'reactance','היגב הקו','זרם חילופין יוצר שדה מגנטי משתנה. ההיגב תורם למפל המתח.',null,null,'material','data'),
r(192.4,'lengths','בונים את הקו','אורכי הקטעים 60, 25, 35, 45 מטר. כל שם קטע מציין שתי נקודות עוקבות.',null,null,'open','network'),
r(207,'load-b-data','צרכן B','50 אמפר; מקדם הספק 0.8 השראי.',null,null,'paper:B','B'),
r(220.5,'load-c-data','צרכנים C ו־D','הספק פעיל 7.5 ו־10.5 קילוואט. שניהם קיבוליים.',null,null,'paper:C','C'),
r(239,'load-e-data','צרכן E','הספק מדומה 41.5 קו״א, מקדם הספק 0.85 השראי.',null,null,'paper:E','E'),
r(248.3,'three-phase','רשת תלת־מופעית','שלושה קווים מסומנים ליד מקור A; משתמשים במתח השלוב ובשורש 3.','0','20','open','A'),
r(275.6,'ask-a','א׳ · צפיפות זרם אחידה','מבקשים חתך לכל קטע לפי מגבלת מפל מתח של 3% לכל הקו.',null,null,'paper:a','a'),
r(303.1,'distinction','זרם צרכן לעומת זרם קטע','AB מעביר את כל הזרמים הנדרשים לכל ארבעת הצרכנים.',null,null,'distinction','network'),
r(345.5,'formula','המרת הספק לזרם','נתון S: מחלקים בשורש 3 ובמתח. נתון P: מחלקים גם במקדם ההספק.','0','20','open','network'),
r(373.5,'sign','השראי או קיבולי','ייחוס המתח 0°. עומס השראי: זווית שלילית. עומס קיבולי: זווית חיובית.','\\theta=\\pm\\cos^{-1}(\\mathrm{pf})','6','sign','table'),
r(400.7,'ib','B · גודל הזרם כבר נתון','הזרם הנתון הוא 50 אמפר. במצב מעלות קוסינוס הפוך של 0.8 נותן 36.87°. בעומס השראי הזרם מפגר ולכן מציבים זווית שלילית.','1','6','ph0','B'),
r(421.4,'ib-rect','B · הצגה קרטזית','המרה במחשבון: 40−j30 אמפר.','I_B=40-j30\\,A',null,'ph0','B'),
r(432,'ic','C · הספק פעיל','מחלקים 7,500 ואט גם במקדם ההספק 0.6. לקביעת הכיוון מפעילים עליו קוסינוס הפוך ומקבלים 53.13°. הזרם מקדים ולכן מציבים פלוס.','2','20','ph1','C'),
r(451,'ic-rect','C · זרם מקדים','זווית פלוס 53.13°. הזרם המדומה חיובי.','I_C\\approx10.825+j14.434\\,A',null,'ph1','C'),
r(465,'id','D · הספק פעיל וקיבולי','קוסינוס הפוך של 0.707 נותן כ־45.01°. בעומס קיבולי הזרם מקדים ולכן הזווית חיובית. להמשך שומרים את הערך המלא.','3','20','ph2','D'),
r(480.1,'ie','E · הספק מדומה','נתון הספק מדומה של 41,500 וולט־אמפר, ולכן במכנה מספיקים המתח ו־√3. קוסינוס הפוך של 0.85 נותן 31.79°. הזרם מפגר ולכן הסימן שלילי.','4','20','ph3','E'),
r(504.8,'ie-rect','E · זרם מפגר','הזרם בהצגה קרטזית: 50.915−j31.554 A.','I_E\\approx50.915-j31.554\\,A',null,'ph3','E'),
r(520,'from-end','מתחילים מהקצה הימני','לפני סגירת CB1, כל זרם קטע מתקבל מחיבור הזרמים שמעבר לו.',null,null,'open','network'),
r(533.5,'de','קטע DE','רק זרם צרכן E עובר בקטע הזה.','5','6','seg3','E'),
r(543,'cd','קטע CD','מוסיפים את D לזרם DE, במישור המרוכב.','6:8','6','seg2','D'),
r(560.8,'sum-question','מדוע הסכום קטן מ־80 A?','זרם D וזרם E אינם באותה זווית. מחברים רכיבים מרוכבים, לא גדלים.',null,null,'add','network'),
r(587.3,'cancel','קיזוז הרכיבים המדומים','D מקדים; E מפגר. הרכיבים המדומים מקזזים זה את זה חלקית.','I_{CD}\\approx66.07-j16.39\\,A',null,'add','network'),
r(630,'bc','קטע BC','מוסיפים את C לזרם CD.','9','6','seg1','C'),
r(647,'ab','קטע AB','מצרפים את B. גודל הזרם בקטע הראשי כ־121.19 A.','10','6','seg0','B'),
r(660,'current-results','זרמי הקטעים','שומרים את ההצגה המלבנית ואת הגדלים לכל הקטעים.',null,null,'all-open','network'),
r(670.9,'budget','תקציב מפל המתח','3% מתוך 400 V הם 12 V. התקציב משותף להיגב ולהתנגדות.','11:12','6','budget','a'),
r(698.6,'reactive-budget','ההיגב כבר נתון','נפריד לפי קנאפ את תרומת ההיגב מן המפל הכולל כדי למצוא את התקציב להתנגדות.','13:14','6','budget','data'),
r(723.4,'drop-formula','מפל מתח לפי זרמי קטעים','a הוא הרכיב הממשי, b הרכיב המדומה עם סימנו. בעומס השראי b שלילי.','18:19','7','budget','network'),
r(751.9,'minus','למה יש מינוס בנוסחה?','כאשר b שלילי, המכפלה −Xb חיובית ותורמת למפל. כאן כל ארבעת ערכי b שליליים.','15:16','7','sign','network'),
r(776.9,'moment','המרת היגב לקו במטרים','מחלקים 0.1 Ω/km באלף. מכפילים את אורך כל קטע ברכיב המדומה שלו.','19:22','7','all-open','data'),
r(793,'x-drop','תרומת ההיגב','מציבים את סכום האורכים המשוקלל ומקבלים כ־0.686 V.','23:25','7','budget','network'),
r(806.8,'r-drop','תקציב להתנגדות','11.314 V, שהם כ־2.8285% ממתח הרשת.','26:27','6','budget','a'),
r(821,'density','צפיפות זרם אחידה','כל מילימטר רבוע מעביר אותו גודל זרם. הקטעים נבדלים בחתכם.','30:31','10','areas','a'),
r(834.3,'pf-trap','לא משתמשים במקדם של צרכן B','לכל קטע מקדם הספק משלו. הרכיב הממשי חלקי גודל הזרם.','32','6','all-open','B'),
r(863.4,'weighted','סכום אורכים משוקלל','מחשבים את מקדם ההספק לכל קטע בעזרת הזרם שלו, ואז מחברים את המכפלות באורך.','33:36','10','all-open','network'),
r(885,'percent-formula','נוסחת הצפיפות באחוזים','מתח שלוב: 400 V. במונה מכפילים במפל המותר להתנגדות, באחוזים.','30','10','budget','a'),
r(903,'j','תוצאת צפיפות הזרם','מציבים 2.8285 במונה. הערך שבמכנה כולל את ההמרה מאחוזים.','37:38','10','areas','a'),
r(921,'answer-a','תשובה א׳ · חתכים מחושבים','מחלקים את גודל זרם כל קטע ב־J. עדיין לא תקניים.','39','10','areas','a'),
r(948.6,'ask-b','ב׳ · חתכים תקניים והפסדים','בוחרים חתכים ומתבקשים לחשב הפסדי הספק רק בין A ל־C.',null,null,'paper:b','b'),
r(958,'round','בחירת החתכים','עולים לחתך התקני הבא: 50, 35, 35, 25 ממ״ר.',null,null,'standard','b'),
r(976.6,'round-up','למה לא 25 ממ״ר ל־CD?','חתך מחושב 27.87 ממ״ר. עיגול מטה מגדיל התנגדות ועלול לחרוג ממפל המתח המותר.',null,null,'standard','network'),
r(1034.2,'resistance','התנגדויות לאחר הבחירה','R=ρl/F=l/(58F). הכפלת האורך בהתנגדות הסגולית, לא חלוקה בה.','40','9','resistance','network'),
r(1062.8,'verify','בדיקת מפל לאחר העיגול','ההתנגדויות קטנו לאחר הבחירה; ההיגב נשאר לפי הנתון.','41:44','7','verify','network'),
r(1090.3,'heat-path','מסמנים רק A עד C','ההפסדים המבוקשים הם AB ו־BC. לא כוללים CD ו־DE.',null,null,'heat-path','network'),
r(1120,'heat-current','זרם E תורם גם לחימום ב־AB וב־BC','משתמשים בזרם המלא בכל אחד משני הקטעים: כל הצרכנים שמעבר לו משפיעים.',null,null,'heat-path','network'),
r(1146.8,'loss-formula','הפסד בשלושה מופעים','מציבים את גודל הזרם בריבוע, לא את הרכיב הממשי בלבד.','45','9','heat','network'),
r(1154,'loss-ab','הפסד ב־AB','כ־911.55 W.','46:47','9','heat','network'),
r(1162,'loss-bc','הפסד ב־BC','כ־218.60 W.','48:49','9','heat','network'),
r(1171.4,'answer-b','תשובה ב׳ · הפסד עד C','מפל המתח התקין 2.81%; הפסד כולל בשני הקטעים כ־1.13 קילוואט.','50',null,'heat','b'),
r(1197,'ask-c','ג׳ · סוגרים CB1','המקור השני נכנס לפעולה; מתח שני המקורות שווה. מותר להזניח היגב בסעיף זה.',null,null,'paper:c','c'),
r(1213,'closed','כעת שתי הזנות','המקור שבימין מזין את E ויכול להזין גם צרכנים אחרים.',null,null,'closed','switch'),
r(1226.3,'same','מה לא השתנה?','זרמי הצרכנים, אורכי הכבלים והחתכים שנבחרו. חלוקת הזרם בקטעים משתנה.',null,null,'closed','network'),
r(1255.3,'weights','משקל לפי התנגדות ולא לפי מטרים','החתכים שונים, לכן התנגדות למטר אינה זהה בכל הקטעים.',null,'8','resistance','network'),
r(1284.2,'equal','מתחי מקורות שווים','מפל המתח המסוכם בין שני המקורות אפס. בונים משוואה לפי התנגדויות.','52','8','closed','network'),
r(1313.7,'subtract','חיסור זרם קבוע','בכל קטע מחסרים את אותה תרומה מרוכבת H מזרם הקטע לפני הסגירה.','51:53','8','closed','network'),
r(1331,'weighted-h','חישוב H','סכום מכפלות R בזרמי הקטעים הישנים, חלקי סכום ארבע ההתנגדויות.','54:55','8','h','network'),
r(1348,'right-source','H הוא זרם המקור הימני','E מקבל חלק מהזרם. H אינו זרם הקטע DE.','59',null,'closed','E'),
r(1373.1,'new-ab','AB לאחר הסגירה','מחסרים H במרוכבים, לא בגודל בלבד.','56:58',null,'new0','network'),
r(1390,'new-bc','BC לאחר הסגירה','הגודל 22.09 A בקירוב (לפי החישוב), הרכיב המדומה חיובי.',null,null,'new1','network'),
r(1406,'new-cd','CD לאחר הסגירה','גודל 11.60 A; הרכיב הממשי שלילי ולכן ההספק הפעיל מוזן מימין.',null,null,'new2','network'),
r(1417,'new-de','DE לאחר הסגירה','גודל 25.12 A; כיוון הייחוס נשאר משמאל לימין, לכן הרכיב הממשי שלילי.',null,null,'new3','network'),
r(1428.3,'ask-d','ד׳ · האם המפל המרבי קטן?','יש לנמק לפי חלוקת הזרמים והמתח הנמוך ביותר לאחר הסגירה.',null,null,'paper:d','d'),
r(1454.4,'signs','כיווני ההספק הפעיל','AB ו־BC בעלי רכיב ממשי חיובי; CD ו־DE בעלי רכיב ממשי שלילי.',null,null,'closed','network'),
r(1484.3,'valley','המפגש בנקודה C','בהזנחת היגב, מפל מתח מקומי מתבסס על הרכיב הממשי של זרם הקטע.','60:62','6','profile2','network'),
r(1505.2,'profile','גרף המתח · A עד C','ב־A מתח 400 V. ב־B כ־398.49 V; ב־C המתח נמוך ביותר.','63:67','6','profile2','network'),
r(1532.3,'compare','גרף המתח חוזר ל־400 V','מ־C המתח עולה לכיוון המקור הימני. המפל המרבי לאחר הסגירה כ־1.55 V.',null,null,'profile4','network'),
r(1549,'answer-d','תשובה ד׳ · המפל המרבי קטן','לפני הסגירה: 10.54 V ללא היגב; אחריה: 1.55 V ללא היגב. עם היגב לפני הסגירה מתקבלים 11.23 V.',null,null,'compare','d'),
r(1561.9,'summary','סיכום ארבעת הסעיפים','צפיפות אחידה, חתכים תקניים, הפסדי הספק, זרמי חלוקה ומתח מזערי.',null,null,'summary','network'),
r(1621.2,'extension','הרחבה · כשהמקורות אינם שווים','אם מתחי המקורות שונים, מתווסף זרם איזון. חלוקת הזרם ונקודת המתח המזערי עשויות להשתנות.',null,null,'closed','network')
];
export const sections=[['intro','פתיחה'],['ask-a','א׳'],['ask-b','ב׳'],['ask-c','ג׳'],['ask-d','ד׳'],['summary','סיכום']];
export const notes=['J≈2.443 A/mm² · 49.61 / 31.49 / 27.87 / 24.52 ממ״ר','50 / 35 / 35 / 25 ממ״ר · הפסד AC≈1.13 kW','H≈74.86−j23.96 A · זרמים חדשים בארבעת הקטעים','מפל מרבי 1.55 V · U_C≈398.45 V'];
export const quizzes={route:['האם הצרכן E מקבל חשמל כשהמפסק פתוח?','כן, מ־A','לא','אפשר להגיע אליו מ־A בלי לעבור דרך CB1.'],sign:['איזו זווית לעומס קיבולי?','חיובית','שלילית','זרם קיבולי מקדים את מתח הייחוס.'], 'sum-question':['האם מחברים גדלים בלבד?','לא','כן','הרכיבים המדומים יכולים להתקזז.'], 'pf-trap':['באיזה מקדם הספק משתמשים?','של הקטע','של צרכן B','הקטע מעביר את סכום הזרמים של כמה צרכנים.'], 'round-up':['מה בוחרים עבור 27.87 ממ״ר?','35 ממ״ר','25 ממ״ר','עיגול מטה מגדיל התנגדות.'], 'heat-path':['אילו קטעים נכללים בהפסד AC?','AB ו־BC','כל ארבעת הקטעים','AC מגיע רק עד נקודה C.'],weights:['לפי מה משקללים את הזרמים?','התנגדויות','אורכים בלבד','לכל קטע חתך שונה.'], 'right-source':['מה מייצג H?','זרם המקור הימני','זרם DE','חלק מהזרם יוצא לצרכן E לפני DE.'],valley:['איפה המתח הנמוך ביותר אחרי הסגירה?','C','E','E מחובר למקור אידיאלי; ב־C כיוון ההספק הפעיל מתהפך.']};
export const prepare=card=>readNetwork(readParts(card));
const byId=new Map(rows.map(row=>[row[1],row]));
export const marks=id=>[[0,marking(byId.get(id)?.[7]||'network')]];
const paper=(k,mark,images)=>{const [x,y,w,h]=ranges[k]||ranges.network;return lens(images[0],...sizes[0],[Math.max(0,x-5),Math.max(0,y-6),Math.min(700-x+5,w+10),Math.min(sizes[0][1]-y+6,h+12)],marking(mark));};
const xs=[45,207,317,456,605],names=['A','B','C','D','E'],colors=[gold,mint,sky,pink];
const fmt=(n,d=2)=>Number(n).toFixed(d), rect=([a,b])=>fmt(a)+(b<0?'−j':'+j')+fmt(Math.abs(b));
function network(s,t,m){
 const isNew=s==='closed'||s.startsWith('new'),compare=s==='distinction',isSeg=s.startsWith('seg')||s.startsWith('new'),index=isSeg?+s.at(-1):-1;
 let o=line(xs[0],172,xs[4],172,dim,5)+line(xs[4],172,641,172,dim,4)+dot(641,172,sky,6)+dot(667,172,sky,6)+line(641,172,667,isNew?172:155,isNew?mint:pink,4)+text(667,210,'CB1',isNew?mint:pink,18)+text(52,214,m.u+' V',mint,23)+text(663,143,m.u+' V',mint,22);
 for(let i=0;i<5;i++){o+=dot(xs[i],172,sky,6)+text(xs[i],155,names[i],pale,27);if(i===4)continue;const w=m.wires[i],start=xs[i],end=xs[i+1],mid=(start+end)/2,v=isNew?w.closed:w.vector,rev=v[0]<0,sel=compare?i===0:!isSeg||index===i,heat=s==='heat-path'&&i<2;
 o+=text(mid,111,w.l+' m',sky,22);
 if(sel||heat)o+=arrow(rev?end-9:start+9,76,rev?start+9:end-9,76,heat?pink:isNew&&rev?gold:mint,t,i*.16,5);
 if((s==='all-open'||isNew||isSeg)&&sel)o+=text(mid,46,(isNew?fmt(w.mag):fmt(w.amps))+' A',heat?pink:mint,20);
 if(heat)o+=line(start+2,172,end-2,172,pink,9);
 }
 m.loads.forEach((l,i)=>{const x=xs[i+1],c=colors[i];o+=arrow(x,172,x,248,c,t,i*.12,4)+text(x,278,i===0?l.value+' A':(+l.value/1000)+(i===3?' kVA':' kW'),c,22)+text(x,308,'PF '+l.pf,pale,20);});
 if(compare)o+=text((xs[0]+xs[1])/2,46,'IAB',mint,26)+text(360,377,'IAB = IB + IBC',mint,32);
 else if(isSeg)o+=box(125,348,470,57,'#173749',mint)+text(360,384,m.wires[index].name+' · '+rect(isNew?m.wires[index].closed:m.wires[index].vector)+' A',mint,29);
 else o+=text(360,380,s==='heat-path'?'הפסדים רק בשני הקטעים המסומנים':isNew?'הזנה משני מקורות':'הזנה ממקור A בלבד',s==='heat-path'?pink:mint,28);
 return o;
}
function phasor(i,t,m){const l=m.loads[i],x=305,y=214,[a,b]=l.vector,k=2.8,u=x+a*k,v=y-b*k;return line(62,y,670,y,dim,3)+line(x,42,x,403,dim,3)+text(657,y-12,'Re',sky,22)+text(x+23,47,'Im',sky,22)+arrow(x,y,u,v,colors[i],t)+line(u,y,u,v,sky,3,'stroke-dasharray="7 7"')+text(360,40,'I'+l.name+' = '+fmt(Math.hypot(a,b))+' A',colors[i],32)+text(360,390,rect(l.vector)+' A',colors[i],29)+text(545,87,l.theta+'°',pale,24);}
function add(t,m){const a=m.loads[2].vector,b=m.loads[3].vector,x=180,y=218,k=4.7,u=x+a[0]*k,v=y-a[1]*k,w=u+b[0]*k,z=v-b[1]*k;return line(40,y,678,y,dim,3)+line(x,30,x,399,dim,3)+arrow(x,y,u,v,sky,t)+arrow(u,v,w,z,pink,t,.7)+arrow(x,y,w,z,mint,t,1.4)+text(u-10,v-17,'Iᴅ',sky,26)+text(w-22,z+40,'Iᴇ',pink,26)+text(360,360,'Iᴄᴅ = '+m.wires[2].amps+' A',mint,31);}
function budget(t,m,id){
 if(!['x-drop','r-drop','percent-formula'].includes(id)){
  return text(360,65,'מפל מתח מותר',pale,30)+box(45,108,630,68)+box(45,108,630*lerp(t),68,mint)
   +text(360,153,'3% × '+m.u+' V = '+m.limit+' V','#0c2433',30)
   +arrow(320,185,200,272,mint,t,.55)+arrow(400,185,520,272,gold,t,.55)
   +text(200,320,'התנגדות',mint,28)+text(520,320,'היגב',gold,28)
   +text(200,370,'ΔUᵣ = ?',mint,28)+text(520,370,'ΔUₓ = ?',gold,28);
 }
 const limit=+m.limit,frac=+m.x/limit;return text(360,56,'מפל מתח מותר: '+limit+' V',mint,34)+box(45,121,630,62)+box(45,121,630*(1-frac)*lerp(t,0,1.3),62,mint)+box(45+630*(1-frac),121,630*frac*lerp(t,.5,1.1),62,gold)+text(360,164,id==='x-drop'?'ΔUᵣ = ?':m.active+' V', '#0c2433',30)+line(650,188,590,240,gold,3)+text(560,275,m.x+' V',gold,31)+text(560,307,'היגב',gold,25)+text(240,275,id==='x-drop'?'':m.da+'%',mint,32)+text(240,307,'התנגדות',mint,25)+text(360,397,'3% · '+m.u+' V',pale,30);}
function areas(s,t,m,id){const pending=id==='density'||id==='j';const std=s==='standard'||s==='resistance',res=s==='resistance';let o=text(360,44,res?'התנגדות לכל קטע':std?'בחירה תקנית כלפי מעלה':'חתכים לפי צפיפות אחידה',mint,31);m.wires.forEach((w,i)=>{const x=100+i*173,rad=Math.sqrt(Number(std?w.standard:w.area))*6.5*lerp(t,.2*i,1.3);o+=dot(x,161,colors[i],rad)+text(x,264,w.name,sky,28)+text(x,312,pending?'F = ?':(std?w.standard:w.area)+' mm²',pale,24)+text(x,353,res?fmt(w.R,5)+' Ω':std?'← '+w.area:id==='density'?'J = ?':'J = '+m.j,colors[i],22);});return o;}
function profile(s,t,m){const closed=m.values.map(v=>+m.u-v),open=[+m.u];for(const w of m.wires)open.push(open.at(-1)-Math.sqrt(3)*Number(w.R)*w.vector[0]);const compare=s==='compare',count=s==='profile2'?2:4,min=compare?Math.min(...open)-.8:Math.min(...closed)-.35,scale=280/(+m.u-min),Y=u=>350-(u-min)*scale,x=[62,246,324,433,650];let o=line(47,355,684,355,dim,2)+line(47,46,47,355,dim,2)+text(37,36,'V',sky,24);
 if(compare){for(let j=0;j<5;j++){if(j)o+=line(x[j-1],Y(open[j-1]),x[j],Y(open[j]),gold,4,'stroke-dasharray="8 6"');o+=dot(x[j],Y(open[j]),gold,5);}o+=text(360,420,'פתוח: '+fmt(+m.u-open[4])+' V · סגור: '+fmt(Math.max(...m.values))+' V',gold,24);}
 for(let i=0;i<=count;i++){if(i)o+=line(x[i-1],Y(closed[i-1]),x[i],Y(closed[i]),mint,5);o+=dot(x[i],Y(closed[i]),i===2?pink:mint,7)+text(x[i]+(i===1?-22:i===2?20:0),Y(closed[i])-(i===1?35:14),fmt(closed[i]),i===2?pink:pale,24)+text(x[i],380,names[i],sky,25);}
 if(!compare)o+=text(360,30,'מתח מזערי ב־C',mint,30);else o+=text(360,29,'השוואה ללא היגב',mint,29);return o;}
export function draw(id,t,images,m){
 const row=byId.get(id),s=row?.[6]||'summary';
 if(s.startsWith('paper:'))return paper(s.slice(6),row[7],images);
 if(s.startsWith('ph')&&!s.startsWith('profile'))return phasor(+s.at(-1),t,m);
 if(s==='add')return add(t,m);
 if(s==='sign')return line(75,214,650,214,dim,3)+line(280,45,280,390,dim,3)+arrow(280,214,490,90,mint,t)+arrow(280,214,490,340,gold,t,.4)+text(500,75,'קיבולי +j',mint,29)+text(500,375,'השראי −j',gold,29);
 if(s==='material')return text(360,60,'ρ = 1/'+m.conductivity,mint,34)+box(75,104,570,62,'#70512a',gold)+flow('M100 135H620',t,mint)+text(360,224,'X₀ = '+m.x0+' Ω/km',sky,32)+path('M90 300Q150 220 210 300T330 300T450 300T570 300',sky,6)+text(360,398,'השראות והיגב בזרם חילופין',pale,28);
 if(s==='budget')return budget(t,m,id);
 if(['areas','standard','resistance'].includes(s))return areas(s,t,m,id);
 if(s==='verify')return bars([['ΔU R',m.ua+' V',+m.ua,mint],['ΔU X',m.ur+' V',+m.ur,gold]],t,+m.limit)+text(360,408,m.actual+' V · '+m.percent+'% &lt; 3%',mint,31);
 if(s==='heat'){const vals=m.wires.slice(0,2).map(w=>3*(+w.amps)**2*+w.R);return bars(vals.map((v,i)=>[m.wires[i].name,fmt(v,1)+' W',v,colors[i]]),t,Math.max(...vals))+text(360,401,'ΔP AC ≈ '+fmt(vals.reduce((a,b)=>a+b)/1000,2)+' kW',mint,30);}
 if(s==='h')return text(360,65,'Σ R·I = '+m.sumRI,gold,29)+line(100,104,620,104,pale,4)+text(360,155,'Σ R = '+m.sumR+' Ω',sky,30)+text(360,280,'H = '+m.h+' A',mint,36)+text(360,370,'אותו H לכל קטע',pale,31);
 if(s.startsWith('profile')||s==='compare')return profile(s,t,m);
 if(s==='summary')return text(360,64,'J = '+m.j+' A/mm²',mint,34)+text(360,145,m.wires.map(w=>w.standard).join(' / ')+' mm²',sky,34)+text(360,227,'ΔP AC ≈ 1.13 kW',gold,34)+text(360,310,'H = '+m.h+' A',mint,33)+text(360,388,'C · '+fmt(+m.u-m.values[2])+' V',pink,34);
 return network(s,t,m);
}
