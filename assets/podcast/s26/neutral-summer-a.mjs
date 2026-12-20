import {readParts,chapters,lessonRows} from '../../neutral-chapters.mjs';
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,2368*700/1734]];
const ranges={intro:[65,74,624,91],data:[85,133,604,33],table:[98,208,589,177],b1:[98,281,589,35],b2:[98,315,589,35],b3:[98,349,589,35],network:[75,462,584,240],a:[325,770,338,27],b:[92,794,572,27],c:[98,818,566,49],d:[8,870,658,47],e:[173,923,491,25]};
const cut=()=>path('M316 595l18 20m0 -20l-18 20','#bd3531',4);
function marking(k){
 if(k==='return'||k==='cut')return path(k==='cut'?'M625 490V606H338 M311 606H105V679':'M625 490V606H105V679','#0c9b83',6,'opacity=".65"')+(k==='cut'?cut():arrow(450,606,392,606,'#067a65'));
 return highlight(ranges[k]||ranges.network);
}
export const sections=[['intro','פתיחה'],['ask-a','א׳'],['ask-b','ב׳'],['ask-c','ג׳'],['ask-d','ד׳'],['ask-e','ה׳'],['summary','סיכום']];
const r=(t,id,h,d,f,page,scene,mark)=>[t,id,h,d,f,page,scene,mark];
export const rows=[
r(0,'intro','קיץ 2026 א׳ · שאלה 1','נתק במוליך האפס: הזרם בו מתאפס, אבל האם גם מתח N₂ מתאפס?',null,null,'paper:network','cut'),
r(26.6,'goal','כוכב לא מאוזן','שלושה עומסים השראיים שונים. נבדוק את זרם האפס, ואז את המתח בנקודת הכוכב.',null,null,'circuit','network'),
r(54.2,'plan','מכינים את הדף','שלושה חלקים: חיבור זרמים, משפט מילמן ומשולש הספקים.',null,null,'overview','intro'),
r(93.1,'calculator','מצב מחשבון','נבחר מצב מספרים מרוכבים ונגדיר זוויות במעלות.',null,null,'calculator','intro'),
r(106.5,'imaginary','היחידה המדומה','האות i במחשבון מסמנת את אותה יחידה מדומה שאנחנו מסמנים באות j בחשמל.',null,null,'calculator','intro'),
r(112.9,'polar-keys','הצגה לפי גודל וזווית','בדגם המתאים בוחרים המרה להצגה קוטבית. סדר המקשים תלוי בדגם המחשבון.',null,null,'calculator','intro'),
r(122,'data','נתוני הרשת','400 וולט בין פאזות, 50 הרץ. העומסים מחוברים בכוכב והעכבה של הרשת זניחה.',null,null,'paper:data','data'),
r(142,'table','נתוני שלושת העומסים','55, 80, 35 קו״א; מקדמי הספק 0.8, 0.84, 0.75 בהתאמה. כל העומסים השראיים.',null,null,'paper:table','table'),
r(160,'nodes','N₁ ו־N₂','N₁ מוארקת במקור. N₂ היא נקודת חיבור העומסים.',null,null,'circuit','network'),
r(169,'ask-a','א׳ · זרם האפס','מחפשים גודל וזווית של זרם החזרה מ־N₂ אל N₁.',null,null,'paper:a','a'),
r(182,'return','מסלולי הזרמים','שלושה זרמים מגיעים לנקודת העומס; הסכום המרוכב חוזר דרך האפס.',null,null,'return','return'),
r(196.3,'voltage','מתח מופעי','הנתון הוא מתח שלוב. כל ענף בכוכב מחובר ממתח מופעי לאפס.','0','3','circuit','data'),
r(212,'angles','בוחרים ייחוס','מתח L₁ בזווית אפס. L₂ במינוס 120°, L₃ בפלוס 120°.','1','3','phases','network'),
r(226.2,'formula','מהספק מדומה לזרם','מחלקים הספק של ענף אחד במתח המופעי שלו. מחשבים זווית פיגור ביחס למתח שלו.','2','6','phases','table'),
r(255.6,'current1','ענף L₁','ממירים 55 קו״א ל־55,000 ו״א; מחסרים את זווית הפיגור מהייחוס.','3','6','i0','b1'),
r(269,'current1-result','זרם ראשון','238.16 אמפר, בזווית מינוס 36.87°.','I_1=238.16\\angle -36.87^\\circ\\,A',null,'i0','b1'),
r(282.6,'current2','ענף L₂','מתח הענף בזווית מינוס 120°. מחסרים גם ממנה את זווית הפיגור.','4','6','i1','b2'),
r(299,'current3','ענף L₃','קוסינוס הפוך של 0.75 נותן פיגור של 41.41°. מודדים אותו ביחס למתח המופע השלישי שנמצא ב־120°. מחסרים ומקבלים זווית זרם של 78.59°.','5','6','i2','b3'),
r(310.2,'lag','האם זווית חיובית פירושה קיבוליות?','לא. הזרם השלישי ב־78.59° מפגר אחרי המתח שלו שב־120°.','I_3=151.55\\angle78.59^\\circ\\,A',null,'i2','b3'),
r(338.2,'sum','מחברים מספרים מרוכבים','וקטור מתחיל בקצה קודמו. לא מחברים גדלים בלבד.','6:7','4','sum','return'),
r(350,'answer-a','תשובה א׳ · זרם האפס','שומרים את הסכום במחשבון לסעיף הבא.','I_N=175.83\\angle -119.94^\\circ\\,A',null,'sum','return'),
r(363.8,'ask-b','ב׳ · נתק בנקודה A','מוליך האפס פתוח. N₁ נשארת מוארקת; N₂ צפה.','I_N=0\\,A',null,'paper:b','b'),
r(372,'break','מסלול החזרה נפתח','אין זרם במוליך האפס. שלושת העומסים עדיין מחוברים זה לזה בצד ימין.',null,null,'cut','cut'),
r(380,'impedance','מודל עכבות קבועות','משתמשים במתח ובזרם לפני הנתק כדי לחשב את עכבת כל עומס.','8','3','circuit','network'),
r(387,'z1','עכבות הענפים','מחלקים את מתח כל ענף בזרם המרוכב שלו.','9:10','3','i0','b1'),
r(391,'z2','עכבה שנייה','שומרים את הרכיב הממשי והמדומה.','11:12','3','i1','b2'),
r(396,'z3','עכבה שלישית','שלוש העכבות נשארות קבועות במודל השאלה.','13:14','3','i2','b3'),
r(400,'millman','משפט מילמן','נוסחת מתח נקודת הכוכב: סכום זרמים מהמצב הקודם חלקי סכום המוליכויות.','15:16','4','floating','cut'),
r(415.5,'numerator','המונה כבר חושב','כל מנה Vₖ/Zₖ היא זרם הענף לפני הנתק. נשתמש בזרם האפס שמצאנו.','6:7','4','sum','return'),
r(429,'denominator','סכום מוליכויות','הופכים כל עכבה בנפרד, מחברים בסימנס.','17:18','4','floating','cut'),
r(439.5,'neutral','מתח נקודת הכוכב','מחלקים אמפר בסימנס ומקבלים וולט.','19:20','4','floating','cut'),
r(452,'shift','מתחי העומסים משתנים','מחשבים כל מתח עומס מההפרש בין מתח המופע למתח N₂. גודל המתח שונה מענף לענף.',null,null,'shift','cut'),
r(469,'answer-b','תשובה ב׳ · אפס צף','הזרם במוליך הפתוח אפס, אך המתח ביחס לאדמה אינו אפס.','U_N=55.25\\angle -84.03^\\circ\\,V',null,'floating','cut'),
r(494.2,'ask-c','ג׳ · פיצוי מקדם הספק','מניחים שמוליך האפס חזר להיות מחובר. היעד 0.93 והקבלים בכוכב.',null,null,'paper:c','c'),
r(511,'conjugate','הספק מרוכב וצמוד','הצמוד הופך את סימן זווית הזרם; בעומס השראי Q חיובי.','\\overline S=\\overline U\\,\\overline I^*','4','power','table'),
r(530,'power','ההספק הפעיל והתגובתי','החלק הממשי הוא P בקילוואט. החלק המדומה הוא Q בקילו־ואר.','21:23','6','power','table'),
r(546,'target','ההספק התגובתי ביעד','P נשאר קבוע. משתמשים בטנגנס הזווית המתאימה למקדם 0.93.','24:25','16','target','c'),
r(558,'compensation','הספק הסוללה','הקבלים מספקים את ההפרש בין Q המקורי לבין Q הרצוי.','26:27','16','target','c'),
r(569.5,'per-cap','קבל יחיד בכוכב','45.23 קוור הוא ההספק של הסוללה כולה. בחיבור כוכב מאוזן מחלקים אותו בשלושה קבלים זהים. בחישוב הקיבול של אחד מהם מציבים את מתח המופע.','Q_{C,1}=45.23/3\\approx15.08\\,kvar','16','star','c'),
r(586,'cap-formula','נוסחת הקיבול','ממירים קילו־ואר לוואר; בכוכב מציבים את המתח המופעי.','28:29','16','star','c'),
r(607,'answer-c','תשובה ג׳ · קיבול לכל קבל','0.000900 פאראד הם כ־900 מיקרופאראד.','30','16','star','c'),
r(623.8,'ask-d','ד׳ · מעבר למשולש','אותם קבלים ואותו תדר. רק צורת החיבור משתנה.',null,null,'paper:d','d'),
r(635,'connections','מתח על כל קבל','בכוכב כל קבל רואה מתח מופעי. במשולש כל קבל בין שני מופעים.',null,null,'connections','d'),
r(647.7,'ratio','ההספק גדל פי 3','מתח הקבל גדל פי שורש 3, ובנוסחה המתח בריבוע.','31:32','16','delta','d'),
r(675.2,'over','פיצוי יתר','הקבלים מספקים 135.70 kvar, יותר מ־99.56 kvar של העומסים.','33','16','over','d'),
r(700,'compare','השוואת זוויות','גודל Q לאחר המעבר קטן מגודל Q בכוכב. הזווית קרובה יותר לאפס, אך מתחת לציר.',null,null,'over','d'),
r(723,'answer-d','תשובה ד׳ · מקדם ההספק עולה','במקרה הזה פיצוי היתר מקטין את גודל Q ולכן מעלה את מקדם ההספק. האופי הופך קיבולי.',null,null,'over','d'),
r(732.7,'ask-e','ה׳ · המקדם החדש','משתמשים ב־P המקורי וב־Q לאחר החלפת החיבור.','33','16','over','e'),
r(748,'s-new','הספק מרוכב חדש','137.45−j36.14 קו״א, בגודל כ־142.12 קו״א ובזווית מינוס 14.73°.','S=137.45-j36.14\\,kVA',null,'over','e'),
r(762.6,'pf','הקוסינוס אינו מגלה את הכיוון','ערך הקוסינוס זהה לזווית חיובית ושלילית; הסימן של Q קובע אם מקדים או מפגר.','34:35','6','over','e'),
r(781,'answer-e','תשובה ה׳ · 0.967 מקדים','חובה לציין את האופי הקיבולי לצד תוצאת מקדם ההספק.','\\mathrm{pf}=0.967',null,'over','e'),
r(792.3,'summary','סיכום חמשת הסעיפים','זרם אפס, מתח כוכב צף, קיבול בכוכב, פיצוי יתר ומקדם חדש.',null,null,'summary','network'),
r(843,'extension','הרחבה · סליל כיבוי','בניגוד לנתק מקרי במוליך אפס, ברשת מתאימה אפשר לתכנן הארקת נקודת כוכב באמצעות סליל כיבוי. לא כלל לכל רשת מתח גבוה.',null,null,'extension','network')
];
export const notes=['175.83 A ∠−119.94° · N₂ אל N₁','55.25 V ∠−84.03° · עכבות קבועות','45.23 kvar · 900 μF לקבל אחד','135.70 kvar · פיצוי יתר','0.967 מקדים'];
export const quizzes={lag:['מהו האופי של העומס השלישי?','השראי','קיבולי','הזרם 78.59° מפגר אחרי המתח שלו 120°.'],numerator:['איזה זרם מציבים במונה מילמן?','לפני הנתק','אחרי הנתק','המונה הוא סכום מתחי המקור חלקי העכבות.'], 'per-cap':['מהו הספק קבל אחד?','שליש הסוללה','כל הסוללה','שלושה קבלים זהים מחלקים ביניהם את ההספק.'],ratio:['פי כמה גדל Q באותם קבלים?','שלושה','שורש שלושה','Q תלוי בריבוע המתח.'],pf:['איך יודעים שהמקדם מקדים?','Q שלילי','הקוסינוס שלילי','הקוסינוס חיובי בשני המצבים; Q שלילי מעיד על אופי קיבולי.']};
export const prepare=card=>modelForParts(readParts(card));
export function modelForParts(parts){
 const all=chapters.filter(c=>c.id==='2026-summer-a-1').flatMap(c=>lessonRows(c,parts).rows);
 return {currents:all.find(r=>r.scene?.type==='currents').scene.data, phases:all.find(r=>r.scene?.type==='neutral'&&r.scene.stage==='floating').scene.data, cap:all.find(r=>r.scene?.type==='capacitors').scene.data};
}
const colors=[gold,sky,mint],letters=['L₁','L₂','L₃'];
const byId=new Map(rows.map(row=>[row[1],row]));
export const marks=id=>[[0,marking(byId.get(id)?.[7]||'network')]];
const paper=(key,mark,images)=>{const [x,y,w,h]=ranges[key]||ranges.network;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-5),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+5,h+10)],marking(mark));};
const axes=(x=350,y=213)=>line(40,y,680,y,dim,2)+line(x,30,x,400,dim,2)+text(667,y-13,'Re',sky,20)+text(x+22,38,'Im',sky,20);
function circuit(mode,t,m){
 const disconnected=mode==='cut'||mode==='extension';let o='';
 for(let i=0;i<3;i++){const y=95+i*75,c=colors[i];o+=line(80,y,620,y,dim,4)+box(500,y-18,75,36,'#183b50',c)+text(537,y+8,'Z'+(i+1),c,22)+text(220,y-17,letters[i],c,24)+arrow(150,y,470,y,c,t,.25*i,5);}
 o+=line(80,95,80,359,sky,4)+line(620,95,620,320,mint,4)+text(80,65,'N₁',sky,29)+text(620,65,'N₂',mint,29)+ground(80,359);
 if(disconnected){o+=line(80,320,316,320,sky,4)+line(400,320,620,320,mint,4)+path('M330 306l40 28m0 -28l-40 28',pink,6)+text(351,300,'A',pink,27)+text(351,385,mode==='extension'?'הארקת שיטה מתוכננת ≠ נתק':'Iₙ = 0 A',pink,29);}
 else{o+=line(80,320,620,320,mint,5)+arrow(550,320,155,320,mint,t,.7,6)+text(351,375,mode==='return'?'Iₙ = I₁ + I₂ + I₃':'מסלול חזרה תקין',mint,30);}
 return o;
}
function current(index,t,m){
 const {currents}=m.currents,v=m.phases.phases[index],i=currents[index],x=355,y=210;let o=axes(x,y)+vec(x,y,145,v.a,dim,t)+vec(x,y,i.r*.43,i.a,colors[index],t,.33)+text(360,35,letters[index]+' · '+i.r.toFixed(2)+' A',colors[index],32)+text(360,398,'∠ '+i.a.toFixed(2)+'°',pale,28);
 return o;
}
function sum(t,m,known){
 const {currents,total}=m.currents;let x=337,y=105,o=axes(x,y);currents.forEach((i,j)=>{const [u,v]=polar(x,y,i.r*.78,i.a);o+=arrow(x,y,u,v,colors[j],t,j*.7,6)+text(u+16,v-10,'I'+(j+1),colors[j],24);x=u;y=v;});o+=arrow(337,105,x,y,pink,t,2,7)+text(360,383,known?'Iₙ = '+total.r.toFixed(2)+' A  ∠ '+total.a.toFixed(2)+'°':'Iₙ = I₁ + I₂ + I₃',pink,28);return o;
}
function floating(t,m,show,known){const {phases,neutral}=m.phases,x=350,y=209,scale=.65;let o=axes(x,y);const [nx,ny]=polar(x,y,neutral.r*scale*lerp(t,0,1.6),neutral.a);phases.forEach((v,j)=>{const [u,w]=polar(x,y,v.r*scale,v.a);o+=vec(x,y,v.r*scale,v.a,dim,t)+dot(u,w,colors[j])+text(u+(j===0?18:-27),w-14,letters[j],colors[j],23);if(show){const mag=Math.hypot((u-nx)/scale,(w-ny)/scale);o+=arrow(nx,ny,u,w,colors[j],t,.8+j*.18,5)+text((nx+u)/2+(j===0?20:-36),(ny+w)/2+(j===0?-24:-8),mag.toFixed(1)+' V',colors[j],22);}});o+=arrow(x,y,nx,ny,pink,t,0,6)+dot(nx,ny,pink,7)+text(nx+18,ny+26,'N₂',pink,25)+text(360,397,known?'Uₙ = '+neutral.r.toFixed(2)+' V':'Uₙ = ?',pink,30);return o;}
function connection(cx,cy,delta,c,m){const pts=[[cx,cy-85],[cx-90,cy+70],[cx+90,cy+70]], ends=delta?[pts[1],pts[2],pts[0]]:[[cx,cy],[cx,cy],[cx,cy]];let o='';pts.forEach(([x,y],i)=>{const [u,v]=ends[i],a=Math.atan2(v-y,u-x),mx=(x+u)/2,my=(y+v)/2;const c1=[mx-9*Math.cos(a),my-9*Math.sin(a)],c2=[mx+9*Math.cos(a),my+9*Math.sin(a)];for(const [px,py] of [c1,c2])o+=line(px-15*Math.sin(a),py+15*Math.cos(a),px+15*Math.sin(a),py-15*Math.cos(a),c,4);o+=line(x,y,...c1,c,4)+line(...c2,u,v,c,4)+dot(x,y,c,5)+text(x,y-14,letters[i],pale,20);});if(!delta)o+=dot(cx,cy,sky,6);return o;}
function power(mode,t,m){const {p,qLoad,qStar,qDelta,lineVoltage}=m.cap,q1=qLoad-qStar,q2=qLoad-qDelta,s=2,x=84,y=242,u=x+p*s;let o=line(40,y,680,y,dim,3)+line(x,42,x,385,dim,3)+arrow(x,y,u,y,mint,t)+text((x+u)/2,y+72,p.toFixed(2)+' kW',mint,25);
 const q=mode==='power'?qLoad:mode==='over'?q2:q1;const yq=y-q*s*lerp(t,.3,1.5);
 o+=line(u,y,u,y-qLoad*s,dim,4,'stroke-dasharray="8 8"')+line(x,y,u,y-qLoad*s,dim,3,'stroke-dasharray="8 8"')+arrow(u,y,u,yq,q<0?pink:gold,t,.4,7)+line(x,y,u,yq,q<0?pink:gold,5)+text(u+15,yq+(q<0?29:-13),q.toFixed(2)+' kvar',q<0?pink:gold,24,'start');
 if(mode==='over')o+=line(x,y,u,y-q1*s,sky,4,'stroke-dasharray="7 7"')+text(505,131,q1.toFixed(2)+' kvar',sky,24);
 if(mode!=='power')o+=text(360,402,mode==='over'?'פיצוי יתר · מקדים':'קבלים מקטינים את Q',mode==='over'?pink:mint,28);
 return o;}
function calculator(id,t){
 const setup=id==='calculator',polar=id==='polar-keys';
 let o=box(105,30,510,370,'#183347',dim)+box(133,54,454,137,'#0e2538');
 for(const [x,key,delay] of [[244,'CMPLX',6.5],[476,'DEG',10.4]]){
  const c=setup&&t<delay?dim:mint;
  o+=text(x,99,key,c,31)+line(x-71,113,x-71+142*(setup?lerp(t,delay,.6):1),113,c,4);
 }
 o+=text(360,162,setup?'מצב מרוכבים ומעלות':polar?'a + bi  →  r ∠ θ':'i = j',gold,31);
 if(!polar)return o+text(360,255,setup?'מספרים מרוכבים':'במחשבון',sky,28)+text(360,303,setup?'CMPLX':'a + bi',pale,31)+text(360,364,setup?'מעלות · DEG':'בחשמל  a + bj',mint,27);
 ['SHIFT','2','3'].forEach((key,i)=>{
  const x=211+i*149,c=t>=3.7+i*.65?mint:dim;
  o+=box(x-61,232,122,76,'#0e2538',c)+text(x,281,key,c,29);
  if(i)o+=arrow(x-86,270,x-64,270,c,t,3+i*.65,3);
 });
 return o+text(360,366,'גודל וזווית במעלות',pale,28);
}
export function draw(id,t,images,m){
 const row=byId.get(id),s=row?.[6]||'summary';
 if(s.startsWith('paper:'))return paper(s.slice(6),row[7],images);
 if(['circuit','return','cut','extension'].includes(s))return circuit(s,t,m);
 if(s==='calculator')return calculator(id,t);
 if(s==='phases'){let o=axes();m.phases.phases.forEach((v,j)=>{const [x,y]=polar(350,213,155,v.a);o+=vec(350,213,155,v.a,colors[j],t,j*.4)+text(x+(j===0?35:-29),y-12,letters[j],colors[j],26);});return o;}
 if(/^i[0-2]$/.test(s))return current(+s[1],t,m);
 if(s==='sum')return sum(t,m,id!=='sum');
 if(s==='floating'||s==='shift')return floating(t,m,s==='shift',id!=='millman'&&id!=='denominator');
 if(['power','target','over'].includes(s))return power(s,t,m);
 if(['star','delta','connections'].includes(s)){const {lineVoltage,qStar,qDelta}=m.cap,delta=s==='delta';if(s==='connections')return connection(188,208,false,mint,m)+connection(532,208,true,gold,m)+text(188,65,'כוכב',mint,33)+text(532,65,'משולש',gold,33)+text(188,354,(lineVoltage/Math.sqrt(3)).toFixed(2)+' V',mint,31)+text(532,354,lineVoltage+' V',gold,31);return connection(360,205,delta,delta?gold:mint,m)+text(360,57,delta?'משולש':'כוכב',delta?gold:mint,34)+text(360,342,(delta?lineVoltage:(lineVoltage/Math.sqrt(3)).toFixed(2))+' V',pale,28)+text(360,392,(delta?qDelta:qStar).toFixed(2)+' kvar',delta?gold:mint,31);}
 if(s==='overview')return text(360,76,'זרם האפס',mint,34)+text(360,210,'משפט מילמן',gold,34)+text(360,350,'משולש הספקים',sky,34)+arrow(360,103,360,172,dim,t)+arrow(360,235,360,305,dim,t,.4);
 return text(360,65,'Iₙ = '+m.currents.total.r.toFixed(2)+' A',mint,35)+text(360,146,'Uₙ = '+m.phases.neutral.r.toFixed(2)+' V',sky,35)+text(360,227,'C ≈ 900 μF',gold,35)+text(360,308,'QΔ = '+m.cap.qDelta.toFixed(2)+' kvar',pink,35)+text(360,389,'PF = 0.967 · מקדים',mint,32);
}
