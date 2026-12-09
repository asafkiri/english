// Dimensioned reconstructions for the second drawing lesson. All positions use
// AutoCAD coordinates. The reference and the moving canvas share exact shapes.
import {helpers} from './commands.mjs?v=lesson1b';
import {shape} from './geometry.mjs';
const {builder,line,rectangle,mid}=helpers;
const idle='Command:',next='Specify next point or [Close/Undo]:',select='Select objects:';
const arc=(c,a,b,cw=false,large=false)=>({type:'arc',c,a,b,cw,large,color:'wall'});
const circle=(c,r)=>({type:'circle',c,r,color:'wall'});
const at=(p,snap='end',name='')=>({p,snap,name});
const free=p=>at(p,null,'נקודה פנויה באזור העבודה');
const middle=p=>at(p,'mid'),cross=p=>at(p,'intersection'),center=p=>at(p,'center'),quarter=p=>at(p,'quadrant');
const snapNames={end:'Endpoint · קצה',mid:'Midpoint · אמצע',intersection:'Intersection · חיתוך',center:'Center · מרכז',quadrant:'Quadrant · נקודת רבע'};
const plus=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const dir=([x,y])=>x>0?'ימינה':x<0?'שמאלה':y>0?'למעלה':'למטה';
const camera=([x,y,u,v],margin=1.25)=>{const w=Math.max(u-x,(v-y)*1.85)*margin;return [(x+u)/2,(y+v)/2,w,w/1.85];};
const moveShape=(s,fn)=>({...s,...Object.fromEntries(['a','b','c'].filter(k=>s[k]).map(k=>[k,fn(s[k])])),...(s.parts?{parts:s.parts.map(g=>moveShape(g,fn))}:{})});
const shifted=(s,x,y=0)=>moveShape(s,p=>plus(p,[x,y]));
const arcs=['3-Point','Start, Center, End','Start, Center, Angle','Start, Center, Length','Start, End, Angle','Start, End, Direction','Start, End, Radius','Center, Start, End','Center, Start, Angle','Center, Start, Length','Continue'];
const methods=['Center, Radius','Center, Diameter','2-Point','3-Point','Tan, Tan, Radius','Tan, Tan, Tan'];
const arrays=['Rectangular Array','Path Array','Polar Array'];
const exercises={
 'p9-circles':['p9-circles','ארבעה מעגלים וקווים',[-50,-50,250,250]],
 'p9-frame':['p9-frame','מסגרת, מעוין וחמישה מעגלים',[0,0,300,200]],
 fans:['fans','שתי מניפות לפי זוויות',[-35,-30,35,40]],
 head:['head','ראש מעוגל וחור',[0,0,40,60]],
 'p11-row':['p11-row','מקשת ממשיכה לחמש יחידות',[0,0,1080,400]],
 'p11-loops':['p11-loops','ארבע לולאות סביב מרכז',[-400,-400,400,400]],
 pluses:['pluses','ארבעה פלוסים',[-10,0,125,30]],
 'i-shapes':['i-shapes','שמונה צורות בעזרת Fit',[0,0,140,50]],
 'two-u':['two-u','שתי קשתות וקו משותף',[0,-25,100,45]],
 armchair:['armchair','כורסה',[0,-8,101,69]],
 'sofa-2':['sofas','ספה לשניים',[0,-8,167,69]],
 'sofa-3':['sofas','ספה לשלושה',[0,-8,233,69]],
 cushions:['cushions','ספה עם כריות',[-13,0,139,88]]
};
const doors=[[70,-1,1,180],[60,1,1,90],[80,-1,-1,270],[90,1,-1,0]];
doors.forEach(([n,x,y],i)=>{
 const end=x*n;
 exercises['door-'+(i+1)]=['doors','דלת '+(i+1)+' · כנף '+n,[Math.min(0,end)-5,y>0?-10:-n,Math.max(0,end)+5,y>0?n:10]];
});
export function secondSketch(svg,goal,f,bounds){
 const [x,y,u,v]=bounds,p=Math.max(u-x,v-y)*.055;
 svg.setAttribute('viewBox',[x-p,-v-p,u-x+2*p,v-y+2*p].join(' '));
 svg.setAttribute('aria-label','השרטוט הגמור להשוואה');
 svg.innerHTML=goal.map(g=>f.recent?.includes(g.id)?shape(g,'#08745b',3):shape(g,'#435972',1.35)).join('');
}
export function secondLesson(id){
 if(!Object.hasOwn(exercises,id))return null;
 const [lesson,name,bounds]=exercises[id],wide=camera(bounds,1.32);
 const r=builder('הכנה','start',wide),s=r.state,D=r.drawing;
 Object.assign(s,{grid:false,ortho:true,osnap:true,tracking:true,dynamic:false});
 const part=(id,name,box)=>{r.chapters.push({id,name,at:r.frames.length});if(box)s.camera=camera(box);};
 const end=()=>Object.assign(s,{prompt:idle,tool:'',modified:true});
 const mark=(...recent)=>({recent});
 function hit(a,title,detail,prompt,extra={}){
   s.prompt=prompt;
   r.click(a.p,title,[a.name,snapNames[a.snap],detail].filter(Boolean).join(' · '),{snap:a.snap,...extra});
 }
 function mode(on){
   if(s.ortho===on)return;
   s.ortho=on;if(on)s.polar=false;
   r.frame(on?'מפעילים יישור':'משחררים יישור','בודקים את סמל הזווית בתחתית המסך. לוחצים על F8 רק אם צריך לשנות את המצב.',{target:'status',keys:'F8'});
 }
 function menu(tool,rows,i,prompt,note){
   s.tool=tool;
   r.frame('פותחים את החץ של '+tool,'בלשונית Home מחפשים את '+tool+' בקבוצת '+(tool==='Array'?'Modify':'Draw')+' ולוחצים על החץ שליד הסמל.',{target:'tool',mouse:'left',dropdown:true});
   s.prompt=prompt;
   r.frame('בוחרים '+rows[i],note,{panel:{title:tool,rows,active:i},target:'panel',mouse:'left'});
 }
 function option(label,prompt,note){
   r.frame('לוחצים על '+label,'בשורת הפקודה למטה בוחרים '+label+'. '+note,{mouse:'left',target:'prompt',option:label,nextPrompt:prompt});
   s.prompt=prompt;
 }
 function input(value,why,prompt,commit,extra={}){
   r.type(value,'מקלידים '+value,why,()=>{
     s.prompt=prompt;const change=commit?.()||{};
     return {title:'מאשרים '+value+' ב־Enter',note:change.note||'הערך נקלט. ממשיכים לפי הבקשה בתחתית המסך.',extra:change.extra};
   },extra);
 }
 function startLine(a){
   r.pick('Line','Draw','בוחרים את סמל הקו האלכסוני.','Specify first point:');
   hit(a,'קובעים את נקודת ההתחלה','לחיצה שמאלית אחת. עדיין אין קטע חדש.','Specify next point:');
 }
 function finishLine(p){
   r.end('Enter','מסיימים את Line ב־Enter ריק','הקטע האחרון כבר אושר. עכשיו מסיימים את רצף הקווים.',{point:p});
 }
 function aimLine(a,b){
   r.frame('מכוונים לנקודה הבאה',(b.name||snapNames[b.snap])+'. מחכים לסימון לפני שלוחצים.',{point:b.p,snap:b.snap,guide:line(a,b.p)});
   const key=r.put(line(a,b.p));hit(b,'לוחצים על הנקודה','נוסף קטע אחד.',next,mark(key));return key;
 }
 function join(points,close=false){
   startLine(points[0]);const keys=[];
   if(close)points=[...points,at(points[0].p,'end','חזרה לנקודת ההתחלה')];
   for(let i=1;i<points.length;i++)keys.push(aimLine(points[i-1].p,points[i]));
   finishLine(points.at(-1).p);return keys;
 }
 function run(a,deltas,close=false){
   mode(true);startLine(a);let p=a.p;const keys=[];
   for(const delta of deltas){
     const b=plus(p,delta),d=dir(delta),n=Math.hypot(...delta);
     r.frame('מכוונים '+d,'מזיזים את העכבר בלי ללחוץ. היישור שומר על קו ישר.',{point:b,guide:line(p,b)});
     input(n,'משאירים את העכבר בכיוון שבחרנו. זו מידת הקטע '+d+'.',next,()=>{
       const key=r.put(line(p,b));keys.push(key);
       return {note:'נוסף קו באורך '+n+' '+d+'. הפקודה עדיין פעילה.',extra:mark(key)};
     },{point:b,guide:line(p,b)});
     p=b;
   }
   if(close){keys.push(aimLine(p,at(a.p,'end','סוגרים על נקודת ההתחלה')));p=a.p;}
   finishLine(p);return keys;
 }
 const box=(a,w,h)=>run(a,[[w,0],[0,h],[-w,0]],true);
 function erase(keys,locations){
   const selected=[];
   keys.forEach((k,i)=>{
     const g=D.get(k);selected.push(k);
     r.click(locations?.[i]||mid(g.a,g.b),'מסמנים את קו העזר','לוחצים על הקטע במקום פנוי. בודקים שרק קווי העזר מסומנים.',{selected:[...selected],grips:true});
   });
   keys.forEach(k=>D.delete(k));r.frame('מוחקים ב־Delete','נקודות הקצה של החלקים שנבנו נשארות במקומן.',{keys:'Delete'});
 }
 function ring(a,n){
   menu('Circle',methods,0,'Specify center point for circle:','בוחרים מרכז ואז מקלידים רדיוס.');
   if(a.snap==='center'){
     const g=[...D.values()].find(g=>g.c&&g.c.every((v,i)=>v===a.p[i]));
     const radius=g.r??Math.hypot(g.a[0]-g.c[0],g.a[1]-g.c[1]);
     r.frame('מגלים את המרכז','מרחפים ליד החלק העליון של ההיקף עד להופעת סימן המרכז. עוברים אליו בלי ללחוץ.',{point:plus(a.p,[0,radius]),trackingPoints:[a.p]});
   }
   hit(a,'לוחצים במרכז הרצוי','כעת התוכנה מבקשת רדיוס.','Specify radius of circle:');
   input(n,'זו המידה מהמרכז להיקף. הקוטר יהיה '+2*n+'.',idle,()=>{end();return {note:'נוצר המעגל. הפקודה הסתיימה.',extra:mark(r.put(circle(a.p,n)))};},{point:a.p});
 }
 function offset(n){
   r.pick('Offset','Modify','הסמל מציג שני קווים מקבילים. קובעים את המרחק פעם אחת.','Specify offset distance:');
   input(n,'המרחק הזה ישמש לכל ההעתקות עד סיום הפקודה.','Select object to offset:');
 }
 function parallel(k,p,side,g,why){
   hit(at(p,null),'בוחרים את המקור',why,'Specify point on side to offset:',{selected:[k]});
   r.frame('מכוונים לצד ההעתקה','מזיזים את העכבר ובודקים היכן יופיע המקביל.',{point:side,selected:[k],preview:[g]});
   const key=r.put(g);
   hit(at(side,null),'לוחצים בצד הרצוי','המרחק כבר נקבע. הלחיצה קובעת רק את הצד. אפשר לבחור את המקור הבא.','Select object to offset:',mark(key));
   return key;
 }
 const offEnd=()=>r.end('Enter','מסיימים את Offset','קווי המקור והעותקים נשארים.');
 function arcStart(a){
   menu('Arc',arcs,1,'Specify start point of arc:','הסדר הוא התחלה, מרכז וסוף. הקשת מתקדמת נגד כיוון השעון.');
   hit(a,'Start · תחילת הקשת','לוחצים בקצה שממנו יוצאים.','Specify center point of arc:');
 }
 function arcEnd(a,c,b){
   const g=arc(c,a,b.p);
   r.frame('מכוונים לסיום הקשת','בודקים שהקשת הזמנית עוברת בצד הרצוי לפני הלחיצה האחרונה.',{point:b.p,snap:b.snap,preview:[g]});
   const key=r.put(g);end();
   hit(b,'End · קובעים את כיוון הסיום','הקשת נבנתה. הרדיוס נקבע כבר לפי המרחק מהמרכז להתחלה.',idle,mark(key));return key;
 }
 function arcViaCenter(a,c,b){
   arcStart(at(a));hit(at(c),'Center · בוחרים את המרכז','לוחצים בקצה שסימנו מראש.','Specify end point of arc:');
   return arcEnd(a,c,b);
 }
 function confirmSelection(keys){
   s.prompt='Specify base point:';
   r.frame('מאשרים את הבחירה ב־Enter','בודקים שכל החלקים הנחוצים מסומנים.',{keys:'Enter',selected:keys});
 }
 function windowSelect(keys,bounds){
   const [x,y,u,v]=bounds,a=[x,y],b=[u,v];
   hit(at(a,null),'פותחים חלון בחירה','לוחצים בשטח פנוי משמאל ולמטה.','Specify opposite corner:');
   r.frame('מקיפים את כל הצורה','מזיזים ימינה ולמעלה. בחלון הכחול נבחר רק מה שנכנס כולו.',{point:b,crossing:[a,b]});
   hit(at(b,null),'סוגרים את החלון','לחיצה שנייה בשטח פנוי. בודקים שנבחרו '+keys.length+' חלקים.',select,{selected:keys,crossing:[a,b]});
 }
 const arraySource=(keys,polar=false)=>{
   menu('Array',arrays,polar?2:0,select,polar?'משכפלים סביב נקודה.':'מסדרים בשורות ובעמודות.');
   windowSelect(keys,selectionBox(keys));
   r.frame('מאשרים את הבחירה ב־Enter',polar?'בשלב הבא בוחרים את מרכז הסיבוב.':'נפתחת לשונית Array Creation. ערכי הפתיחה משתנים בין קבצים.',{keys:'Enter',selected:keys,prompt:polar?'Specify center point of array:':'Array Creation'});
 };
 function selectionBox(keys){
   const pts=[];
   for(const k of keys){const g=D.get(k);pts.push(g.a,g.b);if(g.c){const n=g.r??Math.hypot(g.a[0]-g.c[0],g.a[1]-g.c[1]);pts.push(plus(g.c,[n,n]),plus(g.c,[-n,-n]));}}
   const xs=pts.filter(Boolean).map(p=>p[0]),ys=pts.filter(Boolean).map(p=>p[1]),d=(Math.max(...ys)-Math.min(...ys))*.055;
   // The loop consists only of upper semicircles. Its full circle bounds also fit.
   return [Math.min(...xs)-d,Math.min(...ys)-d,Math.max(...xs)+d,Math.max(...ys)+d];
 }
 function row(keys,count,step){
   arraySource(keys);const original=keys.map(k=>D.get(k));
   const values=[2,Math.round(step*1.1),1,step,1],field=i=>({arrayFields:[...values],activeField:i,tab:'Array Creation',tool:'Array'});
   function fill(){
     for(const k of [...D.keys()])if(k.startsWith('array-'))D.delete(k);
     for(let i=1;i<values[0];i++)original.forEach((g,j)=>r.put(shifted(g,i*values[1]),'array-'+i+'-'+j));
   }
   s.camera=wide;s.prompt='Array Creation';fill();
   r.frame('בודקים את התצוגה המקדימה','בדוגמה מופיעות שתי עמודות בשורה אחת. אצלכם ייתכנו ערכי פתיחה אחרים. משאירים Levels על 1.',field(0));
   for(const [i,n,label,why] of [[2,1,'Rows','כל היחידות באותה שורה.'],[0,count,'Columns','סופרים גם את המקור.'],[1,step,'Between','זה המרחק בין נקודות תואמות בשתי יחידות סמוכות.']]){
     r.frame('בוחרים '+label,'בסרגל העליון מסמנים את הערך הקיים. אם הוא מתאים אפשר להשאיר אותו. '+why,{...field(i),target:'tool',mouse:'left'});
     values[i]=n;r.frame('מקלידים '+n,why,{...field(i),keys:String(n)});
     fill();r.frame('מאשרים ב־Enter',label+' = '+n+'. '+why,{...field(i),keys:'Enter',recent:[...D.keys()].filter(k=>k.startsWith('array-'))});
   }
   r.frame('לוחצים על Close Array','בודקים את מספר היחידות ואת המרחק ביניהן וסוגרים את עריכת המערך.',{...field(5),target:'tool',mouse:'left'});end();
 }
 let check='';
 r.frame(name,'פותרים לפי מידות דף התרגול. מתחילים במקום פנוי ב־Model. ההצמדות פעילות (F3). קוראים את הבקשה בתחתית המסך. אפשר לבחור שלב בתפריט ולחזור פעולה אחת בכל פעם.');
 function snapSetting(label){
   const rows=['Endpoint','Midpoint','Center','Geometric Center','Node','Quadrant','Intersection','Extension','Insertion','Perpendicular','Tangent','Nearest','Apparent Intersection','Parallel'];
   r.frame('בודקים את ההצמדות','פותחים את החץ הקטן ליד Object Snap בסרגל התחתון. F3 מפעיל או מכבה את ההצמדות שסומנו.',{target:'status',statusId:'osnap',statusArrow:true,mouse:'left'});
   r.frame('מוודאים ש־'+label+' מסומן','אם חסר סימן ליד האפשרות, לוחצים עליה פעם אחת. אם היא כבר מסומנת סוגרים את התפריט ב־Esc.',{target:'panel',panel:{title:'Object Snap',rows,active:rows.indexOf(label)}});
 }
 const O=[0,0],step=(i,title,view)=>part('s'+i,title,view);
 const connect=(a,b)=>join([a,b]);
 const polygon=(points,snap)=>join(points.map(p=>snap(p)),true);
 if(id==='p9-circles'){
   step(1,'ריבוע');const edges=box(free(O),200,200);
   step(2,'ארבעה מעגלים');for(const k of edges)ring(at(D.get(k).a),50);
   step(3,'שמונה מקבילים');offset(50);
   edges.forEach((k,i)=>{
     const {a,b}=D.get(k);
     for(const n of [-50,50]){
       const d=i%2?[n,0]:[0,n];
       parallel(k,mid(a,b),plus(mid(a,b),d),line(plus(a,d),plus(b,d)),'בוחרים שוב בצלע המקורית של הריבוע. יוצרים מקביל מכל צד.');
     }
   });offEnd();
   step(4,'חיבור נקודות רבע');mode(false);snapSetting('Quadrant');
   for(const v of [0,200])for(const d of [-50,50])connect(quarter([0,v+d]),quarter([200,v-d]));
   for(const v of [0,200])for(const d of [-50,50])connect(quarter([v+d,0]),quarter([v-d,200]));
   step(5,'מרכז הריבוע');snapSetting('Intersection');
   for(const x of [50,150])connect(cross([x,50]),cross([200-x,150]));
   connect(middle([50,100]),middle([150,100]));connect(middle([100,50]),middle([100,150]));
   check='ארבעה זוגות של אלכסונים מחברים נקודות רבע. בריבוע האמצעי, שצלעו 100, ארבעת הקווים נפגשים באותה נקודה.';
 }else if(id==='p9-frame'){
   step(1,'מסגרת');const k=box(free(O),300,200);
   step(2,'שני קווי עזר');offset(30);
   const guides=[parallel(k[3],[0,90],[45,90],line([30,0],[30,200]),'הצלע השמאלית פנימה.'),
     parallel(k[0],[200,0],[200,36],line([0,30],[300,30]),'הצלע התחתונה פנימה.')];offEnd();
   step(3,'המלבן הפנימי');const inner=box(cross([30,30]),150,140);
   step(4,'מחיקת העזר');erase(guides,[[30,190],[270,30]]);
   const corners=keys=>keys.map(key=>D.get(key).a);
   step(5,'חיבור הפינות');mode(false);corners(k).forEach((p,i)=>connect(at(p),at(corners(inner)[i])));
   step(6,'מעוין');polygon([[30,100],[105,170],[180,100],[105,30]],middle);
   step(7,'מלבן קטן');const small=[[67.5,65],[142.5,65],[142.5,135],[67.5,135]];polygon(small,middle);
   step(8,'קווים פנימיים');small.forEach((p,i)=>connect(at(corners(inner)[i]),at(p)));
   connect(middle([105,65]),middle([105,135]));connect(middle([67.5,100]),middle([142.5,100]));
   step(9,'קוטרים');for(const [p,d] of [[[30,100],[-30,0]],[[105,170],[0,30]],[[105,30],[0,-30]],[[180,100],[120,0]]])run(middle(p),[d]);
   step(10,'חמישה מעגלים');for(const p of [[15,100],[105,185],[105,15]])ring(middle(p),15);
   ring(middle([240,100]),60);ring(center([240,100]),10);
   check='המעגל הגדול משיק למלבן ולמסגרת. המעגל הפנימי חולק איתו מרכז. השתמשנו בסימון R10 שבדף, גם אם בציור הוא נראה גדול יותר.';
 }else if(id.startsWith('door-')){
   const [n,x,y,angle]=doors[Number(id.slice(-1))-1],tip=[0,n*y],far=[x*n,0];
   step(1,'הכנף');run(free(O),[tip,[5*x,0],[0,-n*y]],true);
   step(2,'קו ברוחב הפתח');const guide=run(at(O),[far]);
   for(const [i,p,d] of [[3,O,-x],[4,far,x]]){
     step(i,i===3?'המשקוף ליד הציר':'המשקוף הרחוק');
     run(at(p),[[5*d,0]]);run(at(p),[[0,-10*y],[5*d,0]]);
   }
   step(5,'קשת הפתיחה');mode(false);
   const [a,b]=x*y<0?[tip,far]:[far,tip];
   menu('Arc',arcs,5,'Specify start point of arc:','הסדר הוא התחלה, סוף וכיוון המשיק בהתחלה.');
   hit(at(a),'תחילת הקשת',a===tip?'הקצה החופשי של הכנף בצד הציר.':'קצה קו העזר ליד המשקוף הרחוק.','Specify end point of arc:');
   hit(at(b),'סוף הקשת',b===tip?'הקצה החופשי של הכנף בצד הציר.':'קצה קו העזר ליד המשקוף הרחוק.','Specify tangent direction for the start point of arc:');
   const d=['ימינה','למעלה','שמאלה','למטה'][angle/90];
   input(angle,'המשיק יוצא '+d+'. לפי זוויות ברירת המחדל זה כיוון של '+angle+' מעלות. זווית הפתיחה עצמה היא רבע סיבוב.',idle,()=>{end();return {note:'בודקים שהקשת מסתובבת סביב הציר.',extra:mark(r.put(arc(O,a,b)))}} ,{point:a});
   step(6,'ניקוי הפתח');erase(guide);
   check='הפתח פנוי. עובי הכנף 5 ורדיוס הקשת '+n+'. אם הקשת פונה החוצה, בודקים מאיזה קצה התחלנו ומה כיוון המשיק שם.';
 }else if(id==='fans'){
   step(1,'כיוון ושתי קרניים עליונות');mode(false);s.polar=true;
   r.frame('מפעילים Polar Tracking','בודקים את הסמל בתחתית. אם הוא כבוי לוחצים F10.',{keys:'F10',target:'status',statusId:'polar'});
   const settings=['90°','45°','30°','22.5°','18°','15°','10°','5°','Polar Tracking Settings…'];
   for(const i of [6,8]){
     r.frame('פותחים את החץ של Polar','לוחצים על החץ הקטן שליד סמל המעקב הזוויתי למטה.',{target:'status',statusId:'polar',statusArrow:true,mouse:'left'});
     r.frame('בוחרים '+settings[i],i===6?'מדרגה של עשר מעלות תופסת את כל ארבעת הכיוונים.':'בודקים מאין נמדדת הזווית.',{panel:{title:'Polar Tracking',rows:settings,active:i},target:'panel',mouse:'left'});
   }
   for(const i of [0,2])r.frame(i?'מאשרים את ההגדרה':'בודקים ש־Absolute מסומן','הזוויות נמדדות מציר X החיובי, ימינה, נגד כיוון השעון.',{panel:{title:'Polar Angle Measurement',rows:['Absolute','Relative to last segment','OK'],active:i},target:'panel',mouse:'left'});
   s.dynamic=true;
   r.frame('מציגים את המידה ליד העכבר','בהדגמה של הזוויות הקלט הדינמי פעיל. אם רוצים להציג אותו והוא כבוי, לוחצים F12 פעם אחת.',{keys:'F12'});
   const tips=[];
   for(const deg of [30,150,250,310]){
     if(deg===250)step(2,'שתי קרניים תחתונות');
     const n=deg<180?40:30,t=deg*Math.PI/180,p=[n*Math.cos(t),n*Math.sin(t)];
     startLine(tips.length?at(O):free(O));tips.push(p);
     const extra={point:p,guide:line(O,p),dynamicText:'Polar  '+deg+'°'};
     r.frame('מרחפים עד שמופיע '+deg+'°','מחכים לקו המעקב הירוק בכיוון המתאים. עדיין אין צורך בלחיצה.',extra);
     input(n,'כבר קבענו כיוון של '+deg+'°. מקלידים רק את האורך.',next,()=>({extra:{...mark(r.put(line(O,p))),dynamicText:'',inputFocus:''},note:'נוספה קרן אחת בכיוון '+deg+' מעלות.'}),{...extra,dynamicText:String(n),inputFocus:'dynamic'});finishLine(p);
   }
   step(3,'קשת עליונה');arcViaCenter(tips[0],O,at(tips[1]));
   step(4,'קשת תחתונה');arcViaCenter(tips[2],O,at(tips[3]));
   check='הקשת העליונה משתרעת על 120° ברדיוס 40. התחתונה משתרעת על 60° ברדיוס 30. שתיהן חולקות מרכז.';
 }else if(id==='head'){
   step(1,'בסיס ודפנות');run(free([0,40]),[[0,-40],[40,0],[0,40]]);
   step(2,'איתור המרכז בלי קו עזר');mode(false);snapSetting('Midpoint');
   r.frame('בודקים מעקב הצמדות','סמל Object Snap Tracking צריך להיות פעיל. F11 משנה את המצב רק אם צריך. מסמנים גם Midpoint ו־Endpoint בהצמדות.',{target:'status',statusId:'tracking'});
   arcStart(at([40,40]));
   const c=[20,40],guide=line([20,0],c);
   r.frame('מרחפים מעל אמצע הבסיס','ממתינים למשולש ולסימון המעקב. משאירים את העכבר בלי לחיצה.',{point:[20,0],snap:'mid'});
   r.frame('מרחפים מעל ראש הדופן השמאלית','גם כאן ממתינים לסימון בלי ללחוץ. כעת שמורים גובה הראש ומיקום האמצע.',{point:[0,40],snap:'end',trackingPoints:[[20,0]]});
   r.frame('מחפשים את מפגש שני מסלולי המעקב','נעים למעלה מאמצע הבסיס עד שפוגשים גם את המסלול האופקי מהקצה השמאלי.',{point:c,guide,trackingPoints:[[20,0],[0,40]],preview:[line([0,40],c)]});
   hit(at(c,null),'לוחצים רק במפגש','המרכז במרחק 20 מכל דופן ובגובה 40. קווי המעקב זמניים.','Specify end point of arc:',{guide,trackingPoints:[[20,0],[0,40]],preview:[line([0,40],c)]});
   step(3,'סיום הקשת');arcEnd([40,40],c,at([0,40]));
   step(4,'החור');ring(center(c),15);
   check='לראש רדיוס 20 ולחור רדיוס 15. נשאר עובי 5 בראש ומשני הצדדים. הגובה הכולל 60.';
 }else if(id==='p11-row'){
   step(1,'יחידת המקור',[0,0,200,400]);run(free([100,200]),[[0,-200],[-100,0],[0,300]]);
   step(2,'קשת המשיקה לקטע האחרון');menu('Arc',arcs,10,'Specify end point of arc:','בוחרים Continue מיד אחרי Line. הקשת ממשיכה את כיוון הקטע האחרון מראש הדופן השמאלית.');
   end();hit(at([100,200]),'לוחצים בראש הדופן הקצרה','מתקבלת קשת של שלושה רבעי מעגל.',idle,mark(r.put(arc([100,300],[0,300],[100,200],true,true))));
   step(3,'מעגל פנימי');ring(center([100,300]),50);
   step(4,'שכפול בשורה');row([...D.keys()],5,220);
   check='רוחב יחידה 200. המרחק בין התחלות הוא 220 ולכן הרווח 20. חמש יחידות וארבעה רווחים תופסים 1080.';

 }else if(id==='p11-loops'){
   step(1,'קו מרכזי',[-200,0,200,400]);let [k]=run(free(O),[[0,200]]);
   step(2,'ארבעה קווים במרווח 50');offset(50);
   for(let x=50;x<=200;x+=50)k=parallel(k,[x-50,100],[x,100],line([x,0],[x,200]),'בוחרים את הקו הימני ביותר שנוצר עד עכשיו.');
   offEnd();step(3,'חצי מעגל שמאלה');
   k=arcViaCenter([50,200],[0,200],at([-50,200],null,'מכוונים שמאלה באותו גובה. די בנקודה בכיוון הזה גם בלי הצמדה'));
   step(4,'הגדלת הקשתות');offset(50);
   for(let n=100;n<=200;n+=50)k=parallel(k,[0,150+n],[0,200+n],arc([0,200],[n,200],[-n,200]),'בוחרים בקשת החיצונית. הרדיוס הבא יהיה '+n+'.');
   offEnd();step(5,'סיבוב סביב בסיס הקו הראשון');const keys=[...D.keys()];arraySource(keys,true);
   s.camera=wide;s.tab='Array Creation';
   hit(at(O),'מרכז הסיבוב','לוחצים בתחתית הקו הראשון. מרכז הקשת נמצא מעליו ומשמש למטרה אחרת.','Array Creation',{polarFields:[6,360,true],activeField:0});
   const values=[6,360,true],field=i=>({polarFields:[...values],activeField:i});
   function populate(){
     for(const k of [...D.keys()])if(k.startsWith('turn-'))D.delete(k);
     for(let i=1;i<values[0];i++){
       const angle=i*values[1]*Math.PI/180/values[0],c=Math.cos(angle),t=Math.sin(angle);
       const clean=n=>Math.round(n*1e8)/1e8;
       for(const k of keys)r.put(moveShape(D.get(k),([x,y])=>[clean(x*c-y*t),clean(x*t+y*c)]),'turn-'+i+'-'+k);
     }
   }
   populate();r.frame('תצוגה מקדימה של המערך','כאן ערך הפתיחה הוא שש יחידות. נעדכן אותו לארבע.',field(0));
   for(const [i,n,title] of [[0,4,'Items'],[1,360,'Fill Angle']]){
     r.frame('בוחרים '+title,'מסמנים את המספר בלשונית המערך.',{...field(i),target:'tool',mouse:'left'});
     values[i]=n;r.frame('מקלידים '+n,i?'זה הסיבוב הכולל במעלות.':'המקור כלול בספירה.',{...field(i),keys:String(n)});
     populate();r.frame('מאשרים ב־Enter','ארבע יחידות בהפרש רבע סיבוב.',{...field(i),keys:'Enter'});
   }
   r.frame('בודקים ש־Rotate Items פעיל','כל עותק צריך להסתובב עם המיקום שלו. אם הכפתור כבוי מפעילים אותו.',{...field(2),target:'tool'});
   r.frame('סוגרים ב־Close Array','בודקים שהצורה נסגרת בארבעת הכיוונים.',{...field(3),target:'tool',mouse:'left'});s.tab='Home';
   check='המרחק מהמרכז לשיא הקשת החיצונית הוא 400. לכן הרוחב והגובה הם 800 כל אחד.';
 }else if(id==='pluses'){
   step(1,'שנים עשר קטעים',[-10,0,20,30]);
   run(free(O),[[10,0],[0,10],[10,0],[0,10],[-10,0],[0,10],[-10,0],[0,-10],[-10,0],[0,-10],[10,0]],true);
   step(2,'ארבע עמודות');row([...D.keys()],4,35);check='רוחב פלוס 30. בין שני פלוסים סמוכים נשארות 5 יחידות. הרוחב הכולל הוא 135.';
 }else if(id==='i-shapes'){
   step(1,'פרופיל אחד',[0,0,10,50]);
   const keys=run(free(O),[[10,0],[0,5],[-3,0],[0,40],[3,0],[0,5],[-10,0],[0,-5],[3,0],[0,-40],[-3,0]],true);
   step(2,'פיזור לפי אורך כולל');r.pick('Copy','Modify','משתמשים באפשרות Array בתוך Copy.',select);
   windowSelect(keys,selectionBox(keys));confirmSelection(keys);
   hit(at(O),'נקודת הבסיס','לוחצים בפינה השמאלית התחתונה.','Specify second point or [Array]:');
   option('Array','Enter number of items to array:','קובעים כמה יחידות יהיו בסך הכול.');
   input(8,'כולל המקור. יהיו שבעה מרווחים.','Specify second point or [Fit]:');
   option('Fit','Specify second point of array:','כך קובעים את מקומו של העותק האחרון.');
   s.camera=wide;
   r.frame('מכוונים ימינה','שומרים על קו אופקי עם Ortho. המרחק עד אותה פינה בפרופיל האחרון הוא 130.',{point:[130,0],guide:line(O,[130,0])});
   input(130,'התוכנה תחלק את המרחק לשבעה חלקים שווים. אין צורך לעגל.', 'Specify second point or [Exit/Undo]:',()=>{
     const copies=[];for(let i=1;i<=7;i++)for(const k of keys)copies.push(r.put(shifted(D.get(k),130*i/7)));
     return {note:'כל העותקים נוצרים יחד עם אישור Fit.',extra:mark(...copies)};
   },{point:[130,0]});exitCopy();
   check='בין נקודות בסיס סמוכות יש כ־18.57 יחידות. מוסיפים למרחק 130 את רוחב הפרופיל האחרון, 10, ומקבלים רוחב כולל 140.';
 }else if(id==='two-u'){
   step(1,'מסגרת שמאל');const [,shared]=run(free([0,20]),[[50,0],[0,-20]]),[left]=run(at([0,20]),[[0,-20]]);
   step(2,'מרכז שמאל');const a=run(middle([25,20]),[[0,-20]]);
   step(3,'קשת תחתונה');const lower=arcViaCenter(O,[25,0],at([50,0]));erase(a);
   function inset(key,L,R,x,y,sign){
     offset(10);
     for(const n of [15,5])key=parallel(key,[x,y+sign*(n+10)],[x,y+sign*n],arc([x,y],[x+sign*n,y],[x-sign*n,y]),'בוחרים את הקשת הפנימית ביותר ומתקדמים לכיוון המרכז.');
     for(const [k,d] of [[L,-1],[R,1]]){
       let source=k;
       for(const n of [15,5]){
         const u=x+d*n;
         source=parallel(source,[u+d*10,10],[u,10],line([u,0],[u,20]),'בוחרים רגל אחת ומתקדמים פנימה אל מרכז הצורה.');
       }
     }offEnd();
   }
   step(4,'שני מקבילים לכל חלק');inset(lower,left,shared,25,0,-1);
   step(5,'מסגרת ימין ומרכז');const [,right]=run(at([50,0]),[[50,0],[0,20]]),b=run(middle([75,0]),[[0,20]]);
   step(6,'קשת עליונה');const upper=arcViaCenter([100,20],[75,20],at([50,20]));erase(b);
   step(7,'מקבילים מימין');inset(upper,shared,right,75,20,1);
   check='בכל צד שלוש קשתות ברדיוסים 25, 15 ו־5. באמצע נשאר קו משותף אחד בלבד.';
 }else furniture();
 part('finish','בדיקת התוצאה');s.camera=wide;end();r.frame('משווים לשרטוט היעד',check);
 return {frames:r.frames,chapters:r.chapters,info:{id,name,lesson,number:2,goal:r.frames.at(-1).scene,bounds}};

 function exitCopy(){r.end('Esc','מסיימים את ההעתקה','אם Copy עדיין מחכה למיקום נוסף לוחצים Esc. העותקים שאושרו נשמרים.');}
 function copy(keys,picks,base,dx){
   mode(true);r.pick('Copy','Modify','מסמנים את כל החלקים שיזוזו יחד בעותק.',select);
   keys.forEach((k,i)=>hit(at(picks[i],null),'מוסיפים לבחירה','לחיצה אחת על צלע מסמנת את כל המתאר הסגור.',select,{selected:keys.slice(0,i+1)}));
   confirmSelection(keys);hit(at(base),'בוחרים נקודת בסיס','הנקודה המסומנת תעבור באותו גובה ימינה.','Specify second point or [Array]:');
   const to=plus(base,[dx,0]);
   r.frame('מכוונים ימינה','שומרים על Ortho ומזיזים את העכבר בלי ללחוץ.',{point:to,preview:keys.map(k=>shifted(D.get(k),dx)),guide:line(base,to)});
   input(dx,'זה המרחק בין אותה נקודה במקור ובעותק.','Specify second point or [Exit/Undo]:',()=>({note:'המקור נשאר במקומו. בודקים את המרווח לפני היציאה.',extra:{...mark(...keys.map(k=>r.put(shifted(D.get(k),dx)))),motion:{type:'move',from:base,to}}}),{point:to});exitCopy();
 }
 function rect(a,w,h){
   r.pick('Rectangle','Draw','הסמל הוא מסגרת מלבנית. מתקבל מתאר סגור אחד.','Specify first corner or [Chamfer/Elevation/Fillet/Thickness/Width]:');
   option('Fillet','Specify fillet radius for rectangles:','מאפסים עיגול שנשמר ממלבן קודם.');
   input(0,'מתחילים בפינות ישרות.','Specify first corner:');
   hit(a,'פינת ההתחלה','זו הפינה שממנה מודדים את שתי המידות.','Specify other corner or [Area/Dimensions/Rotation]:');
   option('Dimensions','Specify length for rectangles:','קובעים שתי מידות ואז בוחרים כיוון.');
   input(w,'אורך אופקי.','Specify width for rectangles:');input(Math.abs(h),'מידה אנכית חיובית. את הצד נבחר בעכבר.','Specify other corner point:');
   const p=a.p,b=plus(p,[w,h]),g=rectangle(p,b),q=mid(p,b);
   r.frame('מכוונים ימינה ו'+(h>0?'למעלה':'למטה'),'מסתכלים על המסגרת הזמנית. המידות כבר קבועות.',{point:q,preview:[g]});
   const k=r.put(g);end();hit(at(q,null),'לוחצים בצד המתאים','המלבן נשמר כיחידה אחת.',idle,mark(k));return k;
 }
 function furniture(){
   const fp='Select first object or [Undo/Polyline/Radius/Trim/Multiple]:';
   function radius(n){option('Radius','Specify fillet radius:','קובעים את רדיוס הפינה הבאה.');input(n,'רדיוס העיגול ביחידות השרטוט.',fp);}
   function fillet(n,multiple=true){
     r.pick('Fillet','Modify','סמל פינה מעוגלת. אם רואים Chamfer פותחים את החץ ובוחרים Fillet.',fp);
     option('Trim','Enter Trim mode option [Trim/No trim]:','קובעים מה יקרה לקווים מעבר לקשת.');
     option('Trim',fp,'הקצוות יתקצרו עד לנקודות ההשקה.');radius(n);
     if(multiple)option('Multiple',fp,'אפשר להמשיך לפינה הבאה באותה פקודה.');
   }
   function pair(k,p,q,change){
     hit(at(p,null),'בוחרים את הצלע הראשונה','לוחצים על הצלע סמוך לקצה שרוצים לעגל.','Select second object:',{selected:[k]});
     const keys=change();hit(at(q,null),'בוחרים את הצלע השנייה','בודקים את הקשת שהתקבלה לפני שממשיכים.',fp,mark(...keys));
   }
   function done(){r.end('Enter','מסיימים את Fillet','יוצאים ממצב Multiple אחרי אישור הפינה האחרונה.');}
   if(id==='cushions'){
     step(1,'כרית גדולה',[-17,-3,68,92]);const big=rect(free(O),63,64);
     step(2,'שני זוגות של קווי עזר',[-6,61,17,82]);const top=run(at([0,64]),[[0,14],[1.5,0]]);s.camera=camera([-17,-5,8,11]);const left=run(at(O),[[-13,0],[0,3]]);
     step(3,'רדיוס שונה למעלה ולמטה',[-17,-3,68,92]);fillet(4);
     const radii=[0,0,0,0];
     for(const [i,x,y] of [[0,0,64],[1,63,64],[2,63,0],[3,0,0]]){
       if(i===2)radius(6);
       pair(big,[x,y?54:10],[x?53:10,y],()=>{radii[i]=y?4:6;r.put(rounded(D.get(big),radii),big);return [big];});
     }done();
     function all(k,n,p){
       fillet(n,false);option('Polyline','Select 2D polyline:','למלבן הזה ארבע פינות באותו רדיוס. אפשר לעגל את כולן בלחיצה אחת.');
       r.put(rounded(D.get(k),[n,n,n,n]),k);end();
       hit(at(p,null),'לוחצים על צלע אחת','כל פינות המלבן מתעגלות יחד באותה פקודה.',idle,mark(k));
     }
     step(4,'שתי כריות צרות');const low=rect(at([1.5,78]),60,-14);all(low,4,[61.5,71]);
     const high=rect(at([1.5,78]),60,10);all(high,4,[32,88]);
     step(5,'ידית שמאל',[-6,61,17,82]);erase(top);s.camera=camera([-17,-3,68,92]);const arm=rect(at([-13,3]),13,77);erase(left);all(arm,6,[-13,40]);
     step(6,'העתקת שלוש הכריות',bounds);copy([big,low,high],[[25,0],[61.5,71],[31,88]],[6,0],63);
     step(7,'העתקת הידית');copy([arm],[[-13,42]],[-13,9],139);
     check='שתי כריות ברוחב 63 ושתי ידיות ברוחב 13 נותנות 152. הגובה 88. תחתית הידית גבוהה ב־3 מתחתית הכרית.';
     return;
   }
   const n=id==='armchair'?1:id==='sofa-2'?2:3,w=101+66*(n-1);
   step(1,'מסגרת פתוחה');const outer=run(free(O),[[0,69],[w,0],[0,-69]]);
   step(2,'עובי 16');const [helper,...inner]=run(at(O),[[16,0],[0,53],[w-32,0],[0,-53]]);
   step(3,'ניקוי קו העזר');erase([helper]);
   function topCorners([left,top,right],x,y,n){
     for(const [side,k,u] of [[1,left,x],[-1,right,w-x]]){
       const a=[u,y-n],b=[u+side*n,y],c=[b[0],a[1]];
       pair(k,[u,y-10],[u+side*12,y],()=>{
         const horizontal=D.get(top);r.put(side===1?line([u,0],a):line(a,[u,0]),k);
         r.put(side===1?line(b,horizontal.b):line(horizontal.a,b),top);
         return [k,top,r.put(arc(c,side===1?b:a,side===1?a:b))];
       });
     }
   }
   step(4,'עיגול חיצוני');fillet(19);topCorners(outer,0,69,19);
   step(5,'עיגול פנימי');radius(3);topCorners(inner,16,53,3);
   step(6,'קצוות הידיות');
   for(const [k,x,d] of [[outer[0],0,1],[outer[2],w,-1]]){
     const c=x+d*8;
     pair(k,[x,6],[x+d*16,6],()=>[r.put(arc([c,0],[c-8,0],[c+8,0]))]);
     r.frames.at(-1).detail='הקווים מקבילים וביניהם 16. כאן Fillet מתאים חצי מעגל ברדיוס 8 אוטומטית.';
   }done();
   step(7,'מיקום המושב',[11,-5,40,16]);const g=run(at([16,0]),[[3,0],[0,3]]);s.camera=camera([11,-5,86,54]);const seat=rect(at([19,3]),63,47);
   step(8,'מחיקת קווי העזר',[11,-5,40,16]);erase(g);s.camera=wide;
   if(n>1){step(9,'הוספת מושבים');if(n===2)copy([seat],[[45,3]],[19,3],66);else row([seat],3,66);}
   check='רוחב המסגרת '+w+' והגובה 77 כולל הקשת התחתונה. רוחב כל מושב 63, עומקו 47 והרווח עד המסגרת הפנימית 3.';
 }
}
// Rectangles remain a single selectable polyline after rounding individual vertices.
// Radii run clockwise from the top left. Store endpoints for the selection bounds.
function rounded(g,[a,b,c,d]){
 const x=Math.min(g.a[0],g.b[0]),u=Math.max(g.a[0],g.b[0]),y=Math.min(g.a[1],g.b[1]),v=Math.max(g.a[1],g.b[1]);
 const parts=[line([x+a,v],[u-b,v]),line([u,v-b],[u,y+c]),line([u-c,y],[x+d,y]),line([x,y+d],[x,v-a])];
 if(a)parts.push(arc([x+a,v-a],[x+a,v],[x,v-a]));
 if(b)parts.push(arc([u-b,v-b],[u,v-b],[u-b,v]));
 if(c)parts.push(arc([u-c,y+c],[u-c,y],[u,y+c]));
 if(d)parts.push(arc([x+d,y+d],[x,y+d],[x+d,y]));
 return {...g,type:'block',parts};
}
