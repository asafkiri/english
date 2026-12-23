import {workedStep,workedHelp} from './worked-step.mjs';
import {workedLines} from '../fault-work.mjs?v=6';
import {openQuestion} from '../private-question.mjs?v=4';
import {locate} from './player.mjs?v=12';

const sections=[[0,'פתיחה'],[175,'א׳'],[590,'ב׳'],[764,'ג׳'],[902,'סיכום']];
// Media seconds, heading, explanation, shared calculation or short identity, reference.
const script=[
[0,'רשת עם שתי הזנות','אביב 2026 · מועד ב׳ · שאלה 1. הכינו דף, מחשבון ונוסחאון.'],
[24,'מתחילים משמאל','עקבו אחרי הקו העליון. הצומת C מוביל לענף נוסף.'],
[33,'שני מקורות בקצות הקו','רשמו ליד כל מקור את המתח השלוב שלו.'],
[64,'מסמנים את אורכי הקטעים','כל מרחק שייך לקטע שבין שתי נקודות סמוכות.'],
[81,'חתך אחיד בקו הראשי','בכל ארבעת הקטעים שטח החתך זהה.'],
[92,'מסתעפים בנקודה C','ממשיכים דרך G עד H.'],
[109,'שינוי חתך','בענף התחתון אותו אורך של מוליך יוצר התנגדות גדולה יותר.'],
[128,'מה נתון ומה מניחים?','מזניחים היגב. בפתרון מניחים עומסים מאוזנים ומקורות באותו מופע.','U_n=400\\,V,\\quad X≈0'],
[140,'הערך המפורש בשאלה קובע','משתמשים בנתון שבשאלון גם אם בנוסחאון מופיע ערך אופייני אחר.','\\rho=1/58\\;Ω⋅mm^2/m'],
[156,'איזה מתח מציבים?','זרמי הצרכנים קבועים לפי המתח הנקוב. ההפרש בין ההזנות ייצור זרם השוואה.','402-400=2\\,V'],
[175,'א׳ · שישה זרמי קטעים','רושמים כל זרם כמספר מרוכב עם כיוון ייחוס.','I=a+jb'],
[188,'בוחרים כיוונים חיוביים','ימינה בקו הראשי ולמטה בענף. נשמור על הכיוונים גם אם נקבל רכיב שלילי.'],
[202,'מתח שלוב ומתח מופע','בחיבור כוכב מחלקים את המתח השלוב בשורש שלוש.','U_{ph}=U/\\sqrt3',3],
[211,'מהספק מדומה לזרם','מציבים הספק תלת־מופעי בוולט־אמפר ומתח שלוב בוולט.','|I|=S/(\\sqrt3 U)',6],
[225,'B · נתון הספק פעיל','ממירים קילוואט לוואט. מקדם ההספק דרוש כדי למצוא את ההספק המדומה.','20\\,kW=20000\\,W'],
[237,'למה מחלקים ב־0.8?','מקדם ההספק הוא היחס בין ההספק הפעיל למדומה. 20 קילוואט הם 80% מההספק המדומה, לכן מחלקים ב־0.8 ומקבלים 25 קו״א.','S_B=P_B/0.8=25000\\,VA',6],
[251,'כל המכנה בסוגריים','שורש שלוש, המתח ומקדם ההספק נמצאים יחד במכנה.','I_B=',6],
[266,'הזרם ב־B מפגר','קוסינוס הפוך של 0.8 במצב מעלות נותן 36.87°. את מתח המופע קובעים כייחוס של 0°. הזרם מפגר אחריו ולכן זווית הזרם היא מינוס 36.87°.','-\\cos^{-1}(0.8)≈-36.87°'],
[280,'B · מעבר לרכיבים','במחשבון האות i מייצגת את j. שמרו את המספר המלא בזיכרון.','@B'],
[291,'D · נתון הספק מדומה','מקדם ההספק קובע את הזווית בלבד.','40\\,kVA=40000\\,VA'],
[303,'D · גודל הזרם','בעיגול לשתי ספרות מתקבל 57.74 אמפר.','I_D=',6],
[312,'D · עומס השראי','גם כאן הזרם מפגר אחרי המתח.','-\\cos^{-1}(0.87)≈-29.54°'],
[320,'D · רושמים את הרכיבים','הרכיב המדומה שלילי.','@D'],
[328,'G · עומס קיבולי','הגודל נתון באמפר. הפעם הזרם מקדים את המתח.','10∠(+\\cos^{-1}0.707)≈10∠45°'],
[347,'G · מעל הציר','הרכיב המדומה חיובי ויקזז חלק מהרכיב ההשראי.','@G'],
[353,'H · חוזרים לעומס השראי','שימו לב לסימן המינוס לפני הזווית.','15∠(-\\cos^{-1}0.85)≈15∠-31.79°'],
[365,'H · מתחת לציר','זהו גם הזרם בקטע האחרון של הענף.','@H'],
[377,'מתחילים בקצה הענף','רק הצרכן H מוזן דרך GH.','I_{GH}='],
[386,'מה עובר לפני הפיצול?','דרך CG עובר הזרם של שני הצרכנים יחד.','I_{CG}='],
[395,'מדוע הסכום קטן מ־25 אמפר?','מצמידים את זנב הווקטור השני לראש הראשון. הרכיבים המדומים כמעט מתקזזים.','=(7.07'],
[407,'זרם הענף השקול','החץ הזהוב מחבר את נקודת ההתחלה לסוף.','I_{CG}=19.82-j0.83'],
[423,'מחליפים את הענף בעומס אחד','בחישוב הקו הראשי סופרים את הזרם היוצא מ־C פעם אחת בלבד.','I_{CG}='],
[437,'שני מקורות וחתך אחיד','מסכמים רק את הקטעים שבין המקורות.','L=30',8],
[449,'המרחק הנגדי','לתרומה של A מודדים מכל עומס עד E. ככל שהעומס קרוב ל־A, המשקל גדל.','L_{BE}=',8],
[466,'המרחק מ־C עד E','הענף מופיע כעומס מרוכז ב־C.','L_{CE}=',8],
[469,'המרחק מ־D עד E','נותר רק הקטע האחרון.','L_{DE}=',8],
[478,'תרומת העומסים מצד A','מקיפים את כל המונה בסוגריים ומחלקים באורך הכולל.','I_{A,*}=\\frac',8],
[490,'הזרם לפני ההשוואה','זו תרומת העומסים אילו מתחי הקצוות היו שווים.','I_{A,*}=(',8],
[497,'זרם השוואה','הפרש המתחים מניע זרם נוסף מ־A לכיוון E.','(402-400)/\\sqrt3',8],
[507,'התנגדות הקו למופע','משתמשים בחתך הקו הראשי לכל אורכו.','R_{AE}=',8],
[514,'תוספת ממשית בלבד','היגב הקו זניח ולכן התוספת בכיוון המתח.','I_0=',8],
[520,'הזרם היוצא מ־A','מחברים את זרם ההשוואה פעם אחת.','I_{AB}='],
[531,'ב־B מחסרים את העומס המקומי','מחסרים מספר מרוכב שלם בסוגריים.','I_{BC}='],
[537,'מה נשאר ב־BC?','חיסור רכיב מדומה שלילי מקטין כאן את גודל הרכיב המדומה.','I_{BC}=38.25-j10.14'],
[540,'ב־C מחסרים את זרם הענף','היתרה ממשיכה לכיוון D.','I_{CD}=I_{BC}-I_{CG}=18.43-j9.31'],
[543,'ב־D מחסרים את זרם הצרכן','עדיין משתמשים בכיוון החיובי ימינה.','I_{DE}='],
[550,'רכיב ממשי שלילי','ההספק הפעיל מגיע מ־E אל D. בהיפוך כיוון הייחוס הופכים את שני הסימנים.','I_{DE}≈-31.80+j19.16'],
[570,'ששת זרמי הקטעים באמפר','הרשימה שומרת על חצי הייחוס המקוריים.'],
[578,'בדיקה בצומת D','שתי ההזנות יחד מספקות את זרם הצרכן.','I_{CD}-I_{DE}=I_D'],
[590,'ב׳ · היכן המתח מזערי?','נבדוק את מפגש ההזנות D וגם את קצה הענף H.'],
[604,'מפל מתח תלת־מופעי','בנוסחאון עמ׳ 6 סעיף 2.1 ובעמ׳ 7 בשורת תלת־מופעי משתמשים במפל האורכי.','\\Delta U=',7],
[627,'למה רק הרכיב הממשי?','כשההיגב זניח, ההיטל על ציר המתח כבר כולל את מקדם ההספק.','\\operatorname{Re}(I)=|I|\\cos\\varphi',6],
[655,'מסלול ראשון · הקו הראשי','לכל קטע מציבים אורך וזרם משלו, בחתך 16 ממ״ר.','\\Delta U_{AB}=',7],
[666,'המתח ב־B','מחסרים את המפל ממתח ההזנה.','U_B='],
[671,'שומרים את המתח ב־C','שומרים את התוצאה לפני עיגול. ממנה נצא גם לענף התחתון.','U_C='],
[682,'מפגש ההזנות ב־D','זו הנקודה הנמוכה בקו הראשי.','U_D='],
[693,'מסלול שני · חוזרים ל־C','מחליפים את החתך ל־6 ממ״ר ומתחילים מהמתח השמור.','U_C='],
[702,'מ־C ל־G','מציבים את הרכיב הממשי של זרם הענף.','\\sqrt3⋅20⋅19.82/(58⋅6)≈1.973\\,V'],
[709,'המתח ב־G','כבר כאן המתח נמוך מזה שב־D.','U_G='],
[716,'מ־G עד H','בקטע האחרון נשאר רק הזרם של H.','\\sqrt3⋅50⋅12.75/(58⋅6)≈3.173\\,V'],
[724,'המתח בקצה הענף','מחסרים את המפל האחרון מהמתח ב־G.','U_H='],
[731,'משווים את שני המסלולים','המינימום של הרשת כולה ב־H. זהו מתח בין מופעים.','U_H≈391.31\\,V<U_D≈395.25\\,V'],
[764,'ג׳ · הפסדי הספק בענף','אחרי הפיצול ב־G הזרם משתנה. מחשבים כל קטע בנפרד.','R=L/',9],
[785,'חימום בשלושה מופעים','מכפילים בשלוש כי ההתנגדות מחושבת למוליך אחד.','\\Delta P=3R',9],
[802,'הפעם כל הזרם מחמם','לוקחים במחשבון את הגודל באמצעות Abs ומעלים בריבוע.','|I|^2=\\operatorname{Re}(I)^2+\\operatorname{Im}(I)^2',9],
[828,'CG · ריבוע גודל הזרם','גם הרכיב המדומה משתתף בחימום.','\\lvert I_{CG}'],
[836,'CG · אורך 20 מטר','מכפילים בהתנגדות של הקטע ובשלושה מופעים.','\\Delta P_{CG}',9],
[844,'GH · הגודל נתון','הגודל הוא 15 אמפר גם כשהזווית שונה מאפס.','15^2=225\\,A^2'],
[856,'GH · אורך 50 מטר','החתך זהה, אבל ההתנגדות גדולה פי 2.5.','\\Delta P_{GH}',9],
[864,'הפסד כולל בענף','שתי התוצאות כבר כוללות את שלושת המופעים.','\\Delta P=67'],
[886,'למה ב־GH ההפסד גדול יותר?','כאן הגידול באורך גובר על הירידה בריבוע הזרם.','50/20=2.5'],
[902,'א׳ · בדקו את ששת הזרמים','מרחקים מהקצה הנגדי ותוספת זרם ההשוואה.'],
[919,'ב׳ · בדקו גם את קצה הענף','המינימום ב־H ולא במפגש ההזנות.','U_H='],
[933,'ג׳ · שני קטעים, שני זרמים','משתמשים בגודל הזרם המלא בכל קטע בנפרד.','\\Delta P=67'],
[949,'למחשבה · הגדלת חתך הענף','בזרמים קבועים, הגדלת החתך ל־16 ממ״ר מקטינה את המפל אך H עדיין נמוכה מ־D.','396.457-(1.973+3.173)⋅6/16≈394.53\\,V'],
[964,'בדיקה עצמית','נסו לשחזר את המסלולים על דף ולבדוק את התוצאות בפתרון המלא.']
];
// Align the slide boundaries to pauses in this recording. Phase IDs stay stable.
const starts=[0, 24.02, 32.96, 63.38, 80.28, 91.9, 107.93, 126.9, 139.87, 155.59, 175.22, 187.51, 201.38, 211.13, 224.17, 236.85, 251.25, 266.61, 283.95, 290.68, 302.69, 311.77, 321, 327.69, 348.2, 353.37, 365.13, 375.83, 386.6, 394.57, 406.95, 422.98, 436.56, 449.93, 466.16, 469.63, 478.6, 490.15, 496.83, 507.79, 513.93, 519.19, 530.33, 536.95, 541.4, 542.57, 550.19, 570.6, 578.14, 589.91, 604.47, 626.35, 654.46, 666.8, 671.29, 682.62, 692.51, 702.59, 708.26, 716.17, 724.36, 730.43, 763.91, 785.54, 802.18, 828.32, 836.25, 844.23, 855.9, 863.43, 886.21, 902.25, 919.11, 933.27, 948.76, 963.83];
const at=phase=>starts[script.findIndex(row=>row[0]===phase)];
const mint='#5debd2',gold='#ffd079',blue='#87bcff',white='#f5faff';
const label=(x,y,v,c=white,size=32)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="bold" fill="${c}">${v}</text>`;
const line=(x,y,u,v,c,w=6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
function arrow(x,y,u,v,c,t){
 const k=Math.min(1,.13+t/1.3),X=x+(u-x)*k,Y=y+(v-y)*k;
 return line(x,y,X,Y,c,8)+`<path transform="translate(${X} ${Y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="M0 0L-22 -12V12Z" fill="${c}"/>`;
}
const nodes={A:[54,100],B:[196,100],C:[330,100],D:[476,100],E:[656,100],G:[330,238],H:[330,366]};
const edges=['AB','BC','CD','DE','CG','GH'];
function route(s){
 if(s<175)return '';
 if(s<225)return '012345';
 if(s<377)return '';
 if(s<386)return '5';
 if(s<437)return '4';
 if(s<449)return '0123';
 if(s<466)return '123';
 if(s<469)return '23';
 if(s<478)return '3';
 if(s<520)return '0123';
 if(s<531)return '0';
 if(s<540)return '1';
 if(s<543)return '2';
 if(s<570)return '3';
 if(s<590)return '23';
 if(s<655)return '2345';
 if(s<671)return '0';
 if(s<682)return '01';
 if(s<693)return '012';
 if(s<702)return '01';
 if(s<716)return '4';
 if(s<828)return '45';
 if(s<844)return '4';
 if(s<864)return '5';
 return '45';
}
function vector(s,t){
 const n=s<291?'B':s<328?'D':s<353?'G':'H';
 const [a,b,v]=({B:[28.87,-21.65,'20 kW   ·   0.8 L'],D:[50.23,-28.47,'40 kVA   ·   0.87 L'],G:[7.07,7.07,'10 A   ·   0.707 C'],H:[12.75,-7.90,'15 A   ·   0.85 L']})[n];
 // The receiver's data precede the polar-to-rectangular conversion.
 const components=[280,320,347,365,627,802].includes(s);
 const sum=s>=395&&s<423,projection=s===627,heat=s===802;
 const grid=line(66,222,670,222,'#526980',3)+line(130,56,130,395,'#526980',3)+label(661,207,'Re',white,27)+label(88,75,'j',white);
 if(sum){if(s===407)t+=4;return grid+arrow(130,222,295,57,mint,t)+arrow(295,57,592,241,blue,Math.max(0,t-1.3))+arrow(130,222,592,241,gold,Math.max(0,t-2.6))+label(204,95,'G',mint)+label(490,116,'H',blue)+label(360,312,'CG = G + H',gold)+label(360,381,'+7.07 − 7.90 = −0.83',white);}
 const x=projection||heat?67.12:a,y=projection||heat?-31.79:b,k=Math.min(410/x,151/Math.abs(y)),X=130+k*x,Y=222-k*y;
 return grid+label(390,38,projection||heat?'AB   ·   67.12 − j31.79':n+'   ·   '+v,gold)+
 line(X,Y,X,222,blue,4)+arrow(130,222,X,Y,heat?gold:mint,t)+arrow(130,222,X,222,projection?gold:blue,t)+label((130+X)/2,y>0?267:202,components?x:'Re I',blue)+label(X+74,(222+Y)/2,components?(y>0?'+':'')+y:'Im I',mint,27);
}
function diagram(s,t,answers,volts,losses,src){
 if(s===0||s===24||s===140)return `<svg x="0" y="0" width="720" height="430" preserveAspectRatio="xMidYMid meet" viewBox="${s===140?'0 78 800 410':'85 192 715 380'}"><image href="${src}" width="800" height="581" clip-path="inset(0)"/>${s===140?'<rect x="95" y="144" width="120" height="40" stroke="#c27800" stroke-width="4" fill="#fcba242e"/>':''}</svg>`;
 if((s>=225&&s<377)||(s>=395&&s<423)||s===627||s===802)return vector(s,t);
 if(s===570||s===902)return answers.map((v,i)=>label(360,54+67*i,v,i%2?white:mint,37)).join('');
 if(s>=828&&s<902||s===933){
  return ['CG','GH'].map((name,i)=>{
   const y=65+i*155,shown=s>=(i?856:836);
   return label(110,y,name,i?gold:mint)+label(335,y,i?'50 m':'20 m')+label(573,y,shown?losses[i]+' W':'?',gold)+line(50,y+55,660,y+55,'#263e52',29)+(shown?line(50,y+55,50+6*losses[i]*(s>=(i?864:844)?1:Math.min(1,.12+t/1.4)),y+55,i?gold:mint,29):'');
  }).join('')+(s>=864?label(360,396,'Σ   '+losses[2]+' W',gold,42):'');
 }
 const time=s+t, path=route(s);
 let art='';
 edges.forEach(([a,b],i)=>{
   const [x,y]=nodes[a],[u,v]=nodes[b],start=[46,49,52,54,94,101][i];
   if(time<start)return;
   const k=Math.min(1,(time-start)/1.4),active=path.includes(i),rev=i===3&&s>=550&&s<655;
   art+=line(x,y,x+(u-x)*k,y+(v-y)*k,active?'#28726e':'#7591ac',i<4?12:6);
   if(active){
    const c=rev?gold:mint;
    art+=rev?arrow(u-14,v,x+18,y,c,t):arrow(x,y,u-(i<4?18:0),v-(i>=4?18:0),c,t);
    const f=(t*.62)%1,r=rev?1-f:f;
    art+=`<circle cx="${x+(u-x)*r}" cy="${y+(v-y)*r}" r="7" fill="white"/>`;
   }
   if(time>=[68,72,75,78,96,103][i])art+=label(i<4?(x+u)/2:410,i<4?150:(y+v)/2+17,[30,25,35,80,20,50][i]+' m',active?gold:white,29);
 });
 Object.entries(nodes).forEach(([n,[x,y]],i)=>{
  if(time<[33,47,50,53,55,96,103][i])return;
  const voltage=s>=655&&s<764||s===919||s===949;
  const on=voltage&&s>=[0,666,671,682,0,709,724][i];
  art+=`<circle cx="${x}" cy="${y}" r="10" fill="${on?gold:white}"/>`+label(i<5?x:x-36,i<5?78:y+10,n,on?gold:white);
  if(on||n==='A'||n==='E')art+=label(i<5?x:178,i<5?32:y+12,(s===949&&n==='H'?'394.53':s===949&&n==='G'?'395.72':volts[n])+' V',on?gold:blue,26);
 });
 if(time>=81&&s<655)art+=label(141,210,'16 mm²',blue);
 if(time>=109)art+=label(554,306,s===949?'16 mm²':'6 mm²',gold);
 if(s>=449&&s<478)art+=label(533,392,s<466?'BE = 140 m':s<469?'CE = 115 m':'DE = 80 m',mint);
 if(s>=520&&s<570)art+=label(150,320,'I'+edges[Number(path)],mint,40);
 return art;
}
function mark(viewer,s){
 const pages=viewer?.querySelector('.fi-pages');
 if(!pages)return;
 const section=locate(sections,s);
 const rect=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#ffc33938" stroke="#c17a00" stroke-width="2"/>`;
 const points={A:[172,310],B:[278,310],C:[382,310],D:[520,310],E:[742,310],G:[382,359],H:[382,447]};
 let focus=section>0&&section<4?rect(8,486+(section-1)*28,760,26):'';
 if(s>=225&&s<377)focus+=rect(...(s<291?[189,338,110,60]:s<328?[521,342,120,56]:s<353?[405,360,119,55]:[435,416,115,55]));
 else if(s===140)focus+=rect(96,143,118,42);
 else if(s<175)focus+=rect(119,273,665,202);
 else edges.forEach(([a,b],i)=>{if(route(s).includes(i))focus+=line(...points[a],...points[b],'#01899288',9)});
 pages.style.position='relative';
 pages.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 800 581" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${focus}</svg>`);
 const overlay=pages.lastElementChild,button=document.createElement('button');
 button.textContent='הסתר סימון';
 button.onclick=()=>{overlay.style.display=overlay.style.display?'':'none';button.textContent=overlay.style.display?'הצג סימון':'הסתר סימון'};
 viewer.querySelector('[data-close]').before(button);
}
export function networkLesson(card){
 const lines=workedLines(card.querySelector('.worked-example')).map(l=>l.replace(/\\textcolor\{#\w+\}/g,''));
 const conversions=[...card.querySelectorAll('.worked-example .calc-conversion')].map(e=>e.querySelector('bdi:last-child')?.textContent.replace('i','j'));
 const answers=[...card.querySelectorAll('.worked-final strong:first-of-type .worked-answer-text bdi')].slice(0,6).map(el=>el.textContent);
 const result=prefix=>lines.find(l=>l.startsWith(prefix))?.split('=').at(-1).match(/[\d.]+/)?.[0];
 const volts={A:402,E:400};
 for(const n of 'BCDGH')volts[n]=result('U_'+n+'=');
 const losses=['_{CG}','_{GH}','=67'].map(id=>result('\\Delta P'+id));
 const src=card.querySelector('.bank-page img').src;
 return {sections:sections.map(([s,h])=>[at(s),h]),chapters:script.map(([s,h])=>[at(s),h]),
 cues:script.map(([s,h,d,f,page])=>[at(s),'network26',s,h,d,f,page?{page,topic:page===8?'שני מקורות מתח':page===9?'הפסדי הספק':page===3?'חיבור כוכב':page===7?'מפל מתח':'רשתות חלוקה',detail:page===8?'חתך אחיד בקו הראשי':page===9?'סעיף 2.2':'רשת תלת־מופעית'}:null]),
 formulaHelp:workedHelp(card,lines,f=>lines.findIndex(line=>line.startsWith(f))),
 lessonFormula(f){
  if(!f)return;
  if(f.startsWith('@'))return 'I_'+f[1]+'='+conversions['BDGH'.indexOf(f[1])];
  const index=lines.findIndex(l=>l.startsWith(f));
  return index<0?f:workedStep(lines,index);
 },
 commonScene:(_,s,t)=>diagram(s,card.querySelector('#network-listening audio')?.paused && s>=175?Math.max(4,t):t,answers,volts,losses,src)};
}
export function controls(box,article,track,site={}){
 const audio=box.querySelector('audio'),stage=audio.parentElement;
 const skipSeconds=site.examSkipSeconds ?? 10;
 const timeline=examTimeline(audio,site.examSeekLabel);
 const row=document.createElement('div');
 row.className='exam-narration-controls';
 row.setAttribute('role','group');
 row.setAttribute('aria-label','ניווט בשיעור המוקלט');
 stage.append(timeline,row);
 const button=(name,action)=>{
  const b=document.createElement('button');
  b.type='button';b.className='btn';b.textContent=name;b.onclick=action;
  row.append(b);
  return b;
 };
 const index=()=>locate(track.cues,audio.currentTime);
 // Use the same media clock as the drawing, including when paused or at 2×.
 function skip(delta){
  audio.currentTime=Math.max(0,Math.min(audio.duration,audio.currentTime+delta));
 }
 const back=button('אחורה '+skipSeconds+' שניות',()=>skip(-skipSeconds));
 const toggle=button('הפעל',()=>{
  if(!audio.paused && !audio.ended)return audio.pause();
  if(audio.ended)audio.currentTime=0;
  return audio.play().catch(sync);
 });
 const forward=button('קדימה '+skipSeconds+' שניות',()=>skip(skipSeconds));
 const paper=button('השאלה המלאה',()=>{audio.pause();(track.markPaper ?? mark)(openQuestion(stage,article,paper),track.cues[index()][2])});
 paper.setAttribute('aria-haspopup','dialog');
 // The question viewer, quizzes and system media controls can also pause playback.
 function sync(){
  const playing=!audio.paused && !audio.ended;
  toggle.textContent=playing?'עצור':audio.currentTime>0 && !audio.ended?'המשך':'הפעל';
  toggle.setAttribute('data-playing',String(playing));
  back.disabled=forward.disabled=!canSeek(audio);
 }
 for(const event of ['loadedmetadata','durationchange','play','pause','seeking','seeked','ended','emptied','error']){
  audio.addEventListener(event,sync);
 }
 sync();
 // Leave the browser player available until the alternative controls are ready.
 audio.controls=false;
 track.review?.(stage,audio,track,index);
}

function canSeek(audio){
 return !audio.error && Number.isFinite(audio.duration) && audio.duration>0;
}

function examTimeline(audio,label){
 const bar=document.createElement('div');
 bar.className='ls-times exam-timeline';
 bar.dir='ltr';
 const elapsed=document.createElement('span'),total=document.createElement('span');
 const slider=document.createElement('input');
 slider.type='range';
 slider.min='0';
 slider.step='1';
 slider.setAttribute('aria-label',label || 'מיקום בהקלטה');
 bar.append(elapsed,slider,total);
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 let previewing=false;
 function paint(t){
  const duration=slider.disabled?0:audio.duration;
  const seconds=Math.min(duration,Math.max(0,t));
  elapsed.textContent=clock(seconds);
  total.textContent=duration?clock(duration):'--:--';
  slider.setAttribute('aria-valuetext',elapsed.textContent+' מתוך '+total.textContent);
  slider.style.setProperty('--done',(duration?100*seconds/duration:0)+'%');
 }
 function follow(){
  if(previewing)return;
  const t=slider.disabled?0:audio.currentTime;
  slider.value=String(t);
  paint(t);
 }
 function reset(){
  previewing=false;
  slider.disabled=!canSeek(audio);
  slider.max=slider.disabled?'1':String(Math.ceil(audio.duration));
  follow();
 }
 // Preview under the finger. Seek just once on release, even for a long drag.
 slider.oninput=()=>{
  previewing=true;
  paint(Number(slider.value));
 };
 // Touch WebKit can deliver input and release without a change event.
 slider.onpointerup=slider.ontouchend=slider.onchange=()=>{
  if(!previewing)return;
  previewing=false;
  if(canSeek(audio))audio.currentTime=Math.min(audio.duration,Number(slider.value));
  follow();
 };
 slider.onpointercancel=slider.ontouchcancel=slider.onblur=reset;
 for(const event of ['timeupdate','seeking','seeked','ended','play','pause'])audio.addEventListener(event,follow);
 for(const event of ['loadedmetadata','durationchange','emptied','error'])audio.addEventListener(event,reset);
 reset();
 return bar;
}
