// Independent reconstructions from the dimensioned exercises. Coordinates are
// internal, with +Y up. Only show inputs that the student actually needs.
import {helpers} from './commands.mjs?v=lesson1b';
const {builder,view,line,rectangle,mid}=helpers;
const circle=(c,r)=>({type:'circle',c,r,color:'wall'});
const idle='Command:', methods=['Center, Radius','Center, Diameter','2-Point','3-Point','Tan, Tan, Radius','Tan, Tan, Tan'];
const names={end:'Endpoint · קצה',mid:'Midpoint · אמצע קטע',center:'Center · מרכז מעגל',geometric:'Geometric Center · מרכז המסגרת',quadrant:'Quadrant · נקודת רבע',intersection:'Intersection · חיתוך',tangent:'Tangent · בחירת עצם להשקה'};
const position=['שמאל למעלה','אמצע למעלה','ימין למעלה','שמאל למטה','אמצע למטה','ימין למטה'];
const specs={
 seven:['שבעת המעגלים','ex-circles',[35,35,185]],
 diamond:['מעוין ומעגל R18','osnap',[30,30,156]],
 move:['הזזה בין מסגרות','move-copy',[145,75,380]],
 copy:['העתקה בין מסגרות','move-copy',[145,75,380]],
 grid:['מריבוע אחד לשישה','array',[165,120,565]],
 'snap-a':['הצמדות א · קווים ומעוין','snap-boards',[165,120,565]],
 'snap-b':['הצמדות ב · מעגלים וקווים','snap-boards',[165,120,565]],
 corners:['מעגל בכל פינה','class-row',[25,25,175]],
 vertices:['מעגל בכל קודקוד','class-row',[30,25,177]],
 quarters:['מרכז משותף ונקודות רבע','class-row',[0,-7,278]],
 tri80:['שלושה מעגלים משיקים','homework',[40,35,177]],
 circum:['מעגל חוסם משולש','homework',[30,18,175]],
 sides:['צלע בתור קוטר','homework',[30,12,219]],
 pendant:['שני מרכזים במרחק 75','homework',[40,10,335]],
 flower:['שמונה מעגלים סביב ריבוע','homework',[40,40,416]]
};
export function construction(id){
 if(!Object.hasOwn(specs,id))return null;
 const [name,lesson,box]=specs[id],r=builder('מתחילים','start',view(...box)),s=r.state;
 Object.assign(s,{grid:false,dynamic:true,osnap:true,ortho:false});
 const chapter=(id,name)=>r.chapters.push({id,name,at:r.frames.length});
 const done=()=>Object.assign(s,{tool:'',prompt:idle,modified:true});
 const mark=key=>({recent:[key]});
 const point=(p,snap,where)=>[p,snap,where];
 function hit([p,snap,where],prompt,extra={},note=''){
   s.prompt=prompt;
   r.click(p,where,(snap?names[snap]+'. ':'')+note+(prompt===idle?'':' '+(snap==='tangent'?'בוחרים על העצם בצד שבו רוצים את המעגל.':snap?'לוחצים כשמופיע הסימון המתאים.':'לוחצים פעם אחת.')),{snap,...extra});
 }
 function input(value,p,note,commit,preview={}){
   r.type(value,'מקלידים '+value,note,()=>{
     const [result,extra]=commit();
     return {title:'מאשרים ב־Enter',note:result,extra:{dynamicText:'',inputFocus:'',...extra}};
   },{point:p,dynamicText:String(value),inputFocus:'dynamic',...preview});
 }
 function menu(tool,rows,i,prompt,note){
   s.tool=tool;
   r.frame('פותחים את החץ של '+tool,'בלשונית Home בקבוצת '+(tool==='Circle'?'Draw':'Modify')+' לוחצים על החץ הקטן ליד הסמל.',{target:'tool',mouse:'left',dropdown:true});
   s.prompt=prompt;
   r.frame('בוחרים '+rows[i],note,{target:'panel',mouse:'left',panel:{title:tool,rows,active:i}});
 }
 function square(n){
   r.pick('Rectangle','Draw','יוצרים מסגרת סגורה אחת כדי שאפשר יהיה להיצמד למרכזה.','Specify first corner point:');
   hit([[0,0],null,'בוחרים מקום לפינה השמאלית התחתונה'],'Specify other corner point:');
   input('@'+n+','+n,[n,n],'המרחק ימינה והמרחק למעלה נמדדים מהפינה שבחרנו.',()=>{
     done();return ['המסגרת מוכנה. אורך כל צלע '+n+'.',mark(r.put(rectangle([0,0],[n,n])))];
   },{preview:[rectangle([0,0],[n,n])]});
 }
 const next='Specify next point or [Close/Undo]:';
 function begin(a){
   r.pick('Line','Draw','מתחילים קו חדש.','Specify first point:');
   hit(a,'Specify next point:');
 }
 function close(a,b){
   input('C',a,'בוחרים Close כדי לחזור בדיוק לנקודה הראשונה.',()=>{done();return ['הצורה נסגרה והפקודה הסתיימה.',mark(r.put(line(a,b)))];});
 }
 function path(points,closed=false){
   begin(points[0]);let key;
   for(let i=1;i<points.length;i++){
     const a=points[i-1][0],b=points[i][0];
     r.frame('מכוונים אל הנקודה הבאה',points[i][2]+'. מחכים לסימון '+names[points[i][1]]+'.',{point:b,guide:line(a,b),snap:points[i][1]});
     key=r.put(line(a,b));hit(points[i],next,mark(key),'הקטע נוסף.');
   }
   if(closed)close(points.at(-1)[0],points[0][0]);
   else r.end('Enter','Enter ריק מסיים את הקו','הקטע נשאר. אפשר להתחיל פקודה חדשה.',{point:points.at(-1)[0]});
   return key;
 }
 function ortho(on){
   if(s.ortho===on)return;
   s.ortho=on;r.frame(on?'מפעילים יישור עם F8':'משחררים יישור עם F8','בודקים את סמל הזווית בשורת המצב. לוחצים רק אם צריך לשנות מצב.',{target:'status',keys:'F8'});
 }
 function distance(a,b,n,direction){
   ortho(true);begin(a);let key;
   r.frame('מכוונים '+direction,'מזיזים את העכבר בלי לחיצה. הכיוון קובע לאיזה צד יימדד האורך.',{point:b,guide:line(a[0],b)});
   input(n,b,'מקלידים את האורך כשהעכבר מכוון '+direction+'.',()=>{key=r.put(line(a[0],b));s.prompt=next;return ['הקצה החדש נמצא במרחק '+n+' מנקודת ההתחלה.',mark(key)];},{guide:line(a[0],b)});
   r.end('Enter','מסיימים את Line ב־Enter ריק','אפשר כעת להשתמש בקצה הקטע.',{point:b});ortho(false);return key;
 }
 function erase(key){
   const {a,b}=r.drawing.get(key),p=mid(a,mid(a,b));
   r.click(p,'בוחרים רק את קו העזר','לוחצים על הקטע הרחק מהחיתוכים. בודקים שרק הוא מסומן.',{selected:[key],grips:true});
   r.drawing.delete(key);r.frame('מוחקים ב־Delete','הקו הזמני נעלם. שאר השרטוט נשמר.',{keys:'Delete',point:p});
 }
 function round(method,c,rad,points){
   const tangent=method>=4,manual=[0,1,4].includes(method),diameter=method===1;
   const ask=i=>method<2?'Specify center point for circle:':(method===4?'Specify point on object for '+['first','second'][i]+' tangent of circle:':'Specify '+['first','second','third'][i]+' point on circle:'+(tangent?' TAN':''));
   menu('Circle',methods,method,ask(0),['בוחרים מרכז ואז מזינים רדיוס.','בוחרים מרכז ואז מזינים קוטר מלא.','שתי הנקודות הן הקצוות של קוטר אחד.','ההיקף יעבור דרך שלוש נקודות שונות.','בוחרים שני עצמים ואחר כך מזינים רדיוס.','בוחרים שלושה עצמים. התוכנה מוצאת גם את הרדיוס.'][method]);
   let key;
   const add=()=>{done();key=r.put(circle(c,rad));return mark(key);};
   points.forEach((p,i)=>{
     if(['center','geometric'].includes(p[1]))r.frame('מאתרים את סימן המרכז','מרחפים על '+(p[1]==='center'?'היקף המעגל':'צלע המסגרת הסגורה')+' כדי לחשוף את הסימון. עוברים אליו בלי ללחוץ.',{point:p[0],snap:p[1]});
     if(i+1<points.length)hit(p,ask(i+1));
     else if(manual)hit(p,diameter?'Specify diameter of circle:':'Specify radius of circle:');
     else hit(p,idle,add(),'המעגל הושלם בלחיצה הזאת. אין צורך ב־Enter. הרדיוס לבדיקה הוא '+Number(rad.toFixed(2))+'.');
   });
   if(manual)input(diameter?rad*2:rad,points.at(-1)[0],diameter?'זה הקוטר כולו. הרדיוס יהיה חצי ממנו.':'מזינים את הרדיוס ביחידות השרטוט.',()=>['נוסף מעגל ברדיוס '+rad+'. הפקודה הסתיימה.',add()]);
   return key;
 }
 const radius=(p,n)=>round(0,p[0],n,[p]);
 const diameter=(a,b)=>round(2,mid(a[0],b[0]),Math.hypot(a[0][0]-b[0][0],a[0][1]-b[0][1])/2,[a,b]);
 const tan=(p,label)=>point(p,'tangent',label);
 function transfer(key,base,targets,move=false){
   const original=r.drawing.get(key),[x,y]=original.c,d=original.r/Math.sqrt(2);
   r.pick(move?'Move':'Copy','Modify','בוחרים מה ישתנה. נקודת הבסיס תיבחר בהמשך.','Select objects:');
   r.click([x+d,y+d],'לוחצים על היקף המעגל בלבד','בודקים שרק המעגל מסומן.',{selected:[key]});
   s.prompt='Specify base point:';
   r.frame('מאשרים את הבחירה ב־Enter','עכשיו בוחרים מאיפה למדוד את ההעברה.',{keys:'Enter',selected:[key]});
   hit(base,'Specify second point:',{selected:[key]},'זאת נקודת הבסיס.');
   for(const target of targets){
     const from=base[0],to=target[0],c=[x+to[0]-from[0],y+to[1]-from[1]],shape=circle(c,original.r);
     r.frame('מכוונים אל היעד',target[2]+'. הקו המקווקו מראה היכן יונח המעגל.',{point:to,guide:line(from,to),preview:[shape],snap:target[1],selected:[key]});
     if(move)r.drawing.delete(key);
     const added=r.put(shape);if(move)done();
     hit(target,move?idle:'Specify second point or [Exit/Undo]:',{recent:[added],motion:{type:'move',from,to}},move?'המקור עבר ליעד והפקודה הסתיימה.':'המקור נשמר. במצב Multiple אפשר לבחור יעד נוסף.');
   }
   if(!move)r.end('Esc','מסיימים את Copy עם Esc','כל העותקים שאישרנו נשארים.',{point:targets.at(-1)[0]});
 }
 const geo=p=>point(p,'geometric','מרכז הריבוע'),corner=(p,label)=>point(p,'end',label),q=(p,label)=>point(p,'quadrant',label);
 const center=p=>point(p,'center','מרכז המעגל'),free=point([0,0],null,'בוחרים נקודה פנויה');
 const midpoint=(p,label)=>point(p,'mid',label);
 let check='';
 r.frame(name,'זהו פתרון מודרך לפי השרטוט. מתחילים עם F3 ו־F12 פעילים ועם F8 כבוי. אם כמה הצמדות מתחרות, בוחרים את הרצויה ב־Shift וקליק ימני. אפשר לדלג לחלק הרצוי בתפריט השלבים.');
 function grid(){
   s.camera=view(30,30,162);square(60);chapter('array','כמות ומרווחים');
   menu('Array',['Rectangular Array','Path Array','Polar Array'],0,'Select objects:','בוחרים מערך מלבני כדי לסדר את הריבועים בשורות ובעמודות.');
   const key=[...r.drawing.keys()][0];
   r.click([30,60],'בוחרים צלע של המסגרת','כל המלבן מסומן כי יצרנו אותו ב־Rectangle.',{selected:[key]});
   const values=[4,90,3,90,1],labels=['Columns','Between (columns)','Rows','Between (rows)','Levels'];
   const fields=i=>({arrayFields:[...values],activeField:i,tab:'Array Creation',tool:'Array'});
   function fill(){
     r.drawing.clear();
     for(let i=0;i<values[0];i++)for(let j=0;j<values[2];j++){
       const x=i*values[1],y=j*values[3];r.put(rectangle([x,y],[x+60,y+60]),'box-'+i+j);
     }
   }
   s.camera=view(165,120,565);fill();s.prompt='Array Creation';
   r.frame('Enter פותח תצוגה מקדימה','המערך משכפל את המסגרת בפעולה אחת. כאן מתחילים בארבע עמודות ושלוש שורות כמו במצב הביניים בהקלטה. אצלכם ייתכנו ערכים אחרים.',{keys:'Enter',...fields(-1)});
   for(const [i,n,why] of [[0,3,'סופרים גם את הריבוע הראשון.'],[2,2,'רוצים שתי שורות בסך הכול.'],[1,90,'אופקית, עוברים צלע של 60 ועוד רווח של 30.'],[3,90,'גם לגובה מודדים בין שתי פינות תואמות.']]){
     const field=labels[i];
     r.frame('בוחרים את הערך בשדה '+field,'בלשונית Array Creation מסמנים את המספר הקיים להחלפה. '+why,{...fields(i),target:'tool',mouse:'left'});
     values[i]=n;
     r.frame('מקלידים '+n,why,{keys:String(n),...fields(i),target:'tool'});
     fill();
     r.frame('מאשרים ב־Enter',field+' = '+n+'. '+why,{keys:'Enter',...fields(i),target:'tool'});
   }
   r.frame('בודקים את התוצאה','משאירים Levels על 1. המרחק בין העמודה הראשונה לאחרונה הוא 180 ובין השורות 90. מוסיפים עוד צלע כדי לקבל את המידה החיצונית.',{...fields(4)});
   done();s.camera=view(120,75,362);
   r.frame('לוחצים על Close Array','שש המסגרות מוכנות. אם סימון הבחירה נשאר, Esc מנקה אותו.',{...fields(5),target:'tool',mouse:'left'});
   check='רוחב כולל 240, גובה 150 ורווח נקי 30 בשני הכיוונים.';
 }
 function boxParts(i,kind){
   const x=id==='diamond'?0:i%3*90,y=i<3?90:0,P=(u,v)=>[x+u,y+v],o=P(30,30);
   const [t,b,l,h]=[midpoint(P(30,60),'אמצע למעלה'),midpoint(P(30,0),'אמצע למטה'),midpoint(P(0,30),'אמצע משמאל'),midpoint(P(60,30),'אמצע מימין')];
   const diamond=()=>path([t,h,b,l],true);
   const cross=()=>{path([t,b]);path([l,h]);};
   const diagonal=()=>{path([corner(P(0,0),'הפינה השמאלית התחתונה'),corner(P(60,60),'הפינה הימנית העליונה')]);path([corner(P(0,60),'הפינה השמאלית העליונה'),corner(P(60,0),'הפינה הימנית התחתונה')]);};
   const inner=()=>{
     const a=midpoint(P(15,45),'אמצע האלכסון הקצר משמאל למעלה'),z=midpoint(P(45,15),'אמצע האלכסון הקצר מימין למטה');
     path([a,z]);path([midpoint(P(45,45),'אמצע האלכסון הקצר מימין למעלה'),midpoint(P(15,15),'אמצע האלכסון הקצר משמאל למטה')]);
   };
   const west=q(P(15,30),'שמאל המעגל'),east=q(P(45,30),'ימין המעגל');
   const sides=n=>{path([l,q(P(30-n,30),'שמאל המעגל')]);path([q(P(30+n,30),'ימין המעגל'),h]);};
   if(kind==='a'){
     if(i===0){diagonal();cross();}
     else if(i===1){diamond();cross();}
     else if(i===2){diamond();diagonal();}
     else if(i===3){diamond();path([t,b]);}
     else if(i===4){diamond();path([t,b]);radius(geo(o),18);}
     else {diamond();inner();}
   }else if(i===0){radius(geo(o),27);radius(center(o),15);}
   else if(i===1){radius(geo(o),15);path([l,t,h]);sides(15);}
   else if(i===2){radius(geo(o),15);path([west,east]);path([q(P(30,45),'ראש המעגל'),q(P(30,15),'תחתית המעגל')]);}
   else if(i===3){
     diamond();inner();
     for(const a of [t,h,b,l]){
       const key=path([a,point(o,'intersection','מפגש שני הקווים הפנימיים')]);
       radius(midpoint(mid(a[0],o),'אמצע קו העזר בתוך המעוין הקטן'),6);erase(key);
     }
   }else if(i===4){
     radius(geo(o),18);path([q(P(30,48),'ראש המעגל'),q(P(30,12),'תחתית המעגל')]);sides(18);
   }else{
     for(const [a,end,dir] of [[t,P(30,48),'למטה'],[b,P(30,12),'למעלה'],[l,P(12,30),'ימינה'],[h,P(48,30),'שמאלה']]){
       const key=distance(a,end,12,dir);
       diameter(a,corner(end,'הקצה הפנימי של קו העזר באורך 12'));erase(key);
     }
     path([q(P(12,30),'ימין המעגל השמאלי'),q(P(48,30),'שמאל המעגל הימני')]);
     path([q(P(30,12),'ראש המעגל התחתון'),q(P(30,48),'תחתית המעגל העליון')]);
   }
 }
 if(id==='grid'||id.startsWith('snap-')){
   grid();
   if(id!=='grid'){
     const kind=id.at(-1);
     for(let i=0;i<6;i++){
       chapter('box-'+(i+1),position[i]);s.camera=view(i%3*90+30,i<3?120:30,162);
       r.frame(position[i],'מתמקדים במסגרת הזאת. בשטח השרטוט נותרו כל שש המסגרות. מוסיפים קווים ומעגלים כעצמים נפרדים.');
       boxParts(i,kind);
     }
     check=kind==='a'?'בדקו את שני הריבועים הימניים. למעלה האלכסונים מגיעים לפינות המסגרת. למטה הם נעצרים באמצעי צלעות המעוין.':'בדקו היכן הקווים מסתיימים. בימני העליון הם בתוך המעגל. בימני התחתון הם מחברים ארבעה מעגלים ונעצרים בהיקפים.';
   }
 }else if(id==='diamond'){
   square(60);chapter('inside','חיבור אמצעים ומעגל');boxParts(4,'a');check='המעוין נוגע בארבעת אמצעי הצלעות. הקו האנכי חוצה את מעגל R18.';
 }else if(id==='seven'){
   square(70);chapter('c1','1 · מרכז ורדיוס');radius(geo([35,35]),35);
   chapter('c2','2 · קו עזר וקוטר');
   const key=distance(midpoint([35,0],'אמצע הצלע התחתונה'),[35,25],25,'למעלה');
   round(1,[35,25],25,[corner([35,25],'הקצה העליון של קו העזר')]);erase(key);
   chapter('c3','3 · שתי נקודות');
   diameter(q([35,50],'ראש המעגל שקוטרו 50'),q([35,70],'ראש המעגל הגדול'));
   for(const right of [true,false]){
     s.camera=view(right?59:11,11,70);
     const x=right?65:5,side=right?'ימין':'שמאל';
     chapter(right?'c4':'c5','למטה מ'+side+' · שני משיקים ורדיוס');
     round(4,[x,5],5,[tan([x,0],'הצלע התחתונה בצד '+side),tan([right?70:0,5],'הצלע בצד '+side+' קרוב לתחתית')]);
   }
   for(const right of [true,false]){
     s.camera=view(right?59:11,59,70);
     const n=35*(3-2*Math.SQRT2),x=right?70-n:n,side=right?'ימין':'שמאל',d=35/Math.SQRT2;
     chapter(right?'c6':'c7','למעלה מ'+side+' · שלושה משיקים');
     round(5,[x,70-n],n,[tan([x,70],'הצלע העליונה בצד '+side),tan([right?70:0,70-n],'הצלע בצד '+side+' קרוב לראש המסגרת'),tan([35+(right?d:-d),35+d],'היקף מעגל R35 מול הפינה')]);
   }
   check='שבעה מעגלים ומסגרת אחת. מעגל 3 בקוטר 20. בשתי הפינות העליונות התקבל רדיוס כ־6.01 ללא הקלדה.';
 }else if(id==='copy'||id==='move'){
   r.put(rectangle([0,0],[120,150]));r.put(rectangle([170,0],[290,150]));
   const key=r.put(circle([52,98],30));
   r.frames[0].scene=[...r.drawing.values()];
   r.frame('פותחים דוגמה מוכנה','שתי מסגרות זהות ומעגל אחד. המידות כאן להמחשה. שימו לב למרחק של המעגל מהפינה השמאלית התחתונה.');
   transfer(key,corner([0,0],'A · הפינה השמאלית התחתונה במסגרת הראשונה'),[corner([170,0],'B · אותה פינה במסגרת השנייה')],id==='move');
   check=id==='move'?'נשאר מעגל אחד במסגרת הימנית. שתי המסגרות נשארו במקומן.':'עכשיו יש שני מעגלים באותו מיקום יחסי. שתי המסגרות נשארו במקומן.';
 }
 if(['vertices','tri80','circum','sides'].includes(id)){
   const n=id==='tri80'?80:60,h=n*Math.sqrt(3)/2,A=[0,0],B=[n,0],C=[n/2,h];
   const a=corner(A,'קודקוד שמאלי'),b=corner(B,'קודקוד ימני'),c=corner(C,'קודקוד עליון');
   r.frame('מתחילים במשולש שווה־צלעות','בפתרון הזה מניחים ששלוש הצלעות שוות. אורך הצלע '+n+'. הזווית הפנימית 60°, ולכן כיוון הצלע העולה שמאלה הוא 120° מהאופק ימינה.');
   begin(free);
   for(const [u,v,angle] of [[A,B,0],[B,C,120]]){
     input('@'+n+'<'+angle,v,'אחרי הסימן @ כותבים אורך, אחריו < ואז את כיוון הקו במעלות.',()=>{s.prompt=next;return ['הצלע נוספה. ממשיכים מהקצה החדש.',mark(r.put(line(u,v)))];},{guide:line(u,v)});
   }
   close(C,A);chapter('circles','בניית המעגלים');
   if(id==='vertices'){transfer(radius(a,8),center(A),[b,c]);check='שלושה מעגלים זהים. כל קודקוד נמצא במרכז מעגל.';}
   if(id==='circum'){round(3,[n/2,h/3],n/Math.sqrt(3),[a,b,c]);check='כל שלושת הקודקודים על ההיקף. הרדיוס כ־34.64 ונקבע אוטומטית.';}
   if(id==='sides'){diameter(a,b);diameter(b,c);diameter(c,a);check='שלושה מעגלים ברדיוס 30. המרכז של כל מעגל באמצע צלע אחרת.';}
   if(id==='tri80'){
     const d=10*Math.sqrt(3),side=(x,y,label)=>tan([x,y],label);
     round(4,[d,10],10,[side(d,0,'הבסיס ליד שמאל'),side(d/2,15,'הצלע השמאלית ליד הבסיס')]);
     round(4,[80-d,10],10,[side(80-d,0,'הבסיס ליד ימין'),side(80-d/2,15,'הצלע הימנית ליד הבסיס')]);
     round(4,[40,h-20],10,[side(40-d/2,h-15,'הצלע השמאלית ליד הראש'),side(40+d/2,h-15,'הצלע הימנית ליד הראש')]);
     check='כל מעגל נמצא בתוך המשולש ונוגע בשתי צלעות. אם יצא בחוץ, מבטלים ומנסים שוב קרוב יותר לאזור ההשקה הרצוי.';
   }
 }
 if(id==='quarters'){
   radius(free,50);radius(center([0,0]),30);chapter('quadrants','נקודות רבע');
   radius(q([30,0],'ימין המעגל הפנימי'),10);radius(q([0,-50],'תחתית המעגל החיצוני'),15);
   check='שני המעגלים הגדולים חולקים מרכז. מרכז R10 על היקף R30 ומרכז R15 על היקף R50.';
 }
 if(id==='corners'||id==='flower'){
   const flower=id==='flower',n=flower?80:50;
   square(n);
   if(flower){
     chapter('midpoints','ארבעת אמצעי הצלעות');
     const key=radius(midpoint([40,0],'אמצע למטה'),40);
     transfer(key,center([40,0]),[midpoint([80,40],'אמצע מימין'),midpoint([40,80],'אמצע למעלה'),midpoint([0,40],'אמצע משמאל')]);
   }else radius(geo([25,25]),20);
   chapter('corners','ארבע הפינות');
   const key=radius(corner([0,0],'הפינה השמאלית התחתונה'),flower?50:10);
   transfer(key,center([0,0]),[corner([n,0],'ימין למטה'),corner([n,n],'ימין למעלה'),corner([0,n],'שמאל למעלה')]);
   check=flower?'ארבעה מעגלי R40 עוברים במרכז הריבוע. ארבעת מעגלי R50 ממורכזים בפינות.':'ארבעה מעגלי R10 בפינות ומעגל R20 במרכז. המסגרת נשארה יחידה.';
 }
 if(id==='pendant'){
   square(80);radius(geo([40,40]),40);
   path([midpoint([0,40],'אמצע משמאל'),midpoint([80,40],'אמצע מימין')]);
   path([midpoint([40,80],'אמצע למעלה'),midpoint([40,40],'אמצע הקו האופקי')]);
   chapter('lower','75 בין המרכזים');
   distance(center([40,40]),[40,-35],75,'למטה');
   radius(corner([40,-35],'קצה הקו שמתחת לריבוע'),25);
   path([q([15,-35],'שמאל מעגל R25'),q([65,-35],'ימין מעגל R25')]);
   path([center([40,-35]),q([40,-60],'תחתית מעגל R25')]);
   chapter('tangent','שתי השקות ברדיוס 10');s.camera=view(40,-13,150);
   for(const sign of [1,-1]){
     const dx=sign*Math.sqrt(35**2-25**2),side=sign===1?'ימין':'שמאל';
     round(4,[40+dx,-10],10,[tan([40+dx,0],'הצלע התחתונה בצד '+side),tan([40+dx*25/35,-35+25*25/35],'החלק העליון של היקף R25 בצד '+side)]);
   }
   check='מרכז המעגל התחתון נמצא 35 מתחת לצלע. כל מעגל קטן נוגע בצלע ובמעגל התחתון. קו ה־75 נשאר כחלק מהציר.';
 }
 chapter('finish','בדיקת התוצאה');
 if(id==='seven'||id==='pendant')s.camera=view(...box);
 if(id==='grid'||id.startsWith('snap-'))s.camera=view(120,75,362);
 r.frame('משווים לשרטוט היעד',check);
 return {frames:r.frames,chapters:r.chapters,info:{id,name,lesson,goal:r.frames.at(-1).scene}};
}

// Shared geometry for the player reference and the printable exercise sheets.
export function sketch(shapes,recent=[]){
 const xs=[],ys=[];
 const items=shapes.map(g=>{
   let tag;
   if(g.type==='circle'){
     const [x,y]=g.c;xs.push(x-g.r,x+g.r);ys.push(-y-g.r,-y+g.r);
     tag='circle cx="'+x+'" cy="'+(-y)+'" r="'+g.r+'"';
   }else{
     const [x,y]=g.a,[u,v]=g.b;xs.push(x,u);ys.push(-y,-v);
     tag=g.type==='rect'?'rect x="'+Math.min(x,u)+'" y="'+(-Math.max(y,v))+'" width="'+Math.abs(u-x)+'" height="'+Math.abs(v-y)+'"':
       'line x1="'+x+'" y1="'+(-y)+'" x2="'+u+'" y2="'+(-v)+'"';
   }
   const active=recent.includes(g.id);
   return '<'+tag+' fill="none" stroke="'+(active?'#08745b':'#425970')+'" stroke-width="'+(active?3.4:1.45)+'" vector-effect="non-scaling-stroke"/>';
 });
 const left=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-left,h=Math.max(...ys)-top,p=Math.max(w,h)*.045;
 return {box:[left-p,top-p,w+2*p,h+2*p].join(' '),body:items.join('')};
}
export function constructionSketch(svg,goal,frame){
 const {box,body}=sketch(goal,frame.recent);
 svg.setAttribute('viewBox',box);svg.setAttribute('aria-label','השרטוט המלא להשוואה');svg.innerHTML=body;
}
