// The apartment is one continuous drawing. These short exercises isolate operations
// that are hard to see at the scale of the whole plan. Coordinates are in cm.
import {helpers} from './drawing-tools.mjs';
const {builder,line,rectangle}=helpers;
const add=([x,y],[u,v])=>[x+u,y+v];
const transform=(g,fn)=>({...g,...Object.fromEntries(['a','b','c'].filter(k=>g[k]).map(k=>[k,fn(g[k])])),
  ...(g.parts?{parts:g.parts.map(part=>transform(part,fn))}:{})});
const shift=(g,d)=>transform(g,p=>add(p,d));
const block=(a,parts,name)=>({type:'block',a,parts,name,color:parts[0].color});
const box=([x,y,u,v])=>{
  const w=Math.max(u-x,(v-y)*1.85)*1.19;
  return [(x+u)/2,(y+v)/2,w,w/1.85];
};
const lines=(pts,color='wall')=>pts.slice(1).map((b,i)=>line(pts[i],b,color));
const idle='Command:',select='Select objects:',base='Specify base point:',second='Specify second point:';
const meta={
 'align-window':['align-window','יישור חלון לפי שני זוגות נקודות',[-225,-60,100,225]],
 'fit-door':['door-placement','סיבוב דלת והצמדת המשקוף לפתח',[-142,-45,133,154]],
 'car-long':['car','מתיחת מכונית ושמירה כבלוק',[-95,-236,485,165]],
 'room-text':['text','גובה, כיוון ומאפיינים של כיתוב',[0,0,420,240]]
};
export function thirdLesson(id, {useRibbon=false}={}){
  if(!Object.hasOwn(meta,id))return null;
  const [lesson,name,bounds]=meta[id],r=builder('הכנה','start',box(bounds)),s=r.state,D=r.drawing;
  Object.assign(s,{grid:false,ortho:false,osnap:true,documentName:'Drawing1'});
  const part=(id,name,view)=>{r.chapters.push({id,name,at:r.frames.length});if(view)s.camera=box(view);};
  const frame=(title,detail,extra={})=>r.frame(title,detail,extra);
  const press=(keys,title,detail,prompt,extra={})=>{s.prompt=prompt;frame(title,detail,{keys,...extra});};
  const hit=(p,title,detail,prompt,extra={})=>{s.prompt=prompt;r.click(p,title,detail,{snap:'end',...extra});};
  function input(value,why,prompt,commit=()=>({}),extra={}){
    r.type(value,'מקלידים '+value,why,()=>{
      s.prompt=prompt;const {note, ...result}=commit();
      return {title:'מאשרים ב־Enter',note:note||'הערך נקלט. קוראים מה התוכנה מבקשת עכשיו.',extra:result};
    },extra);
  }
  function menu(title,rows,active,label,detail,extra={}){
    frame(label,detail,{panel:{title,rows,active},target:'panel',mouse:'left',...extra});
  }
  const end=()=>Object.assign(s,{tool:'',prompt:idle,modified:true});
  function choose(key,p){
    hit(p,'בוחרים את '+D.get(key).name,'לחיצה אחת על קו בוחרת את המופע כולו. בודקים שהקיר נשאר מחוץ לבחירה.',select,{snap:null,selected:[key]});
  }
  function windowPick(a,b,selected,why){
    hit(a,'לחיצה ראשונה בשטח ריק',why,'Specify opposite corner:',{snap:null});
    frame(a[0]>b[0]?'מזיזים שמאלה לחלון ירוק':'מזיזים ימינה לחלון כחול',why,{point:b,crossing:[a,b]});
    hit(b,'סוגרים את מלבן הבחירה','לוחצים בפינה הנגדית ובודקים את החלקים המודגשים לפני האישור.',select,{snap:null,crossing:[a,b],selected});
  }
  if(id==='align-window')align();
  if(id==='fit-door')door();
  if(id==='car-long')car();
  if(id==='room-text')text();
  end();part('finish','בדיקת התוצאה',bounds);
  const checks={
    'align-window':'שני הקצוות יושבים על אותו פן של הקיר. החלון נשאר באורך 150 ובעומק 20. אם קצה אחד מדויק והשני בולט, מודדים את שני האורכים ובודקים אם הפכנו את סדר הקצוות.',
    'fit-door':'הפתח ברוחב 90 כולל שני משקופים של 5 וכנף של 80. הציר נמצא 5 מקצה הפתח. מסתכלים גם על הצד שאליו נפתחת הקשת.',
    'car-long':'כל מכונית היא מופע נפרד. המרחק בין מרכזי הגלגלים גדל בסך הכול ב־100 בדוגמה. קוטר כל גלגל נשאר 68. לחיצה על המרכב צריכה לסמן מכונית שלמה אחת.',
    'room-text':'השורה הראשונה נשארה אופקית בגובה 30. לשורה השנייה גובה 100 וזווית 45°. אפשר לבחור רק אותה ולקרוא את שני הערכים במאפיינים.'
  };
  frame('משווים לשרטוט היעד',checks[id]);
  return {frames:r.frames,chapters:r.chapters,info:{id,name,lesson,number:3,bounds,goal:r.frames.at(-1).scene}};

  function align(){
    // The two ends are on the SAME face of the frame. The opening is in the left wall.
    const a=[-206,70],b=[-56,70],u=[20,0],v=[20,150];
    for(const [y,z] of [[-50,0],[150,213]])r.put(rectangle([0,y],[20,z]));
    r.put(line([20,213],[92,213]));
    const parts=[...[0,6,14,20].map(d=>line([-206,70+d],[-56,70+d],'window')),
      ...[-206,-203,-59,-56].map(x=>line([x,70],[x,90],'window'))];
    const key=r.put(block(a,parts,'בלוק החלון'));
    frame('איזה קצה מתאים לאיזה קצה?','משמאל חלון מוכן באורך 150. מימין הפתח העליון בקיר השמאלי, גם הוא באורך 150. הצלע התחתונה של החלון צריכה להפוך לצלע הימנית בפתח. הנקודות הממוספרות הן סימני עזר בהדמיה.',{pins:[a,u,b,v]});
    part('command','הפעלת ALIGN ובחירה');
    frame('מוודאים שהצמדת הקצה פעילה','בשורת המצב בודקים ש־Object Snap פעיל. בחץ שלידו מסמנים Endpoint אם צריך.',{target:'status',statusId:'osnap',statusArrow:true});
    if(useRibbon){
      frame('פותחים את ההרחבה של Modify','בלשונית Home לוחצים על החץ הקטן לצד שם הקבוצה Modify.',{tool:'Modify',target:'tool',mouse:'left'});
      r.pick('Align','Modify','בוחרים Align בשורה שנפתחה. אם הכפתור חסר, אפשר להקליד AL וללחוץ Enter כפי שנעשה בהקלטה.',select);
    }else input('AL','כך הופעלה הפקודה בהקלטה. מקלידים כשהשרטוט פעיל ומוודאים שמופיע ALIGN. אפשר גם לבחור Align בהרחבה של קבוצת Modify בלשונית Home בגרסה המלאה.',select,
      ()=>({panel:null,note:'מופיעה הבקשה Select objects. בוחרים רק את מה שרוצים להזיז.'}),{panel:{title:'AL',rows:['AL (ALIGN)'],active:0}});
    s.tool='';choose(key,[-121,76]);
    press('Enter','סוגרים את הבחירה','מכאן כל לחיצה מציינת נקודה. מחכים לריבוע הירוק של Endpoint.','Specify first source point:',{selected:[key]});
    part('first','זוג ראשון · משמאל לתחתית הפתח');
    hit(a,'1 · מקור ראשון על החלון','לוחצים בפינה השמאלית התחתונה של החלון החופשי. זו הנקודה שתעבור למקום החדש.','Specify first destination point:',{pins:[a],selected:[key]});
    hit(u,'2 · יעד ראשון על הקיר','לוחצים בקצה התחתון של הפתח, בפן הימני שלו. הקו המקווקו מחבר בין שתי הנקודות שבחרנו.','Specify second source point:',{pins:[a,u],preview:[line(a,u)]});
    part('second','זוג שני · מימין לראש הפתח');
    hit(b,'3 · חוזרים לחלון','לוחצים בפינה הימנית התחתונה של אותו חלון. נשארים על אותו פן כדי לשמור על הכיוון.','Specify second destination point:',{pins:[a,u,b],preview:[line(a,u)]});
    const pairs={pins:[a,u,b,v],preview:[line(a,u),line(b,v)]};
    hit(v,'4 · חוזרים לקיר','לוחצים בקצה העליון של הפתח באותו פן. הזוג השני קובע את הכיוון. משמאל לימין בחלון הופך למלמטה למעלה בקיר.','Specify third source point or <continue>:',pairs);
    part('scale','ממשיכים בלי נקודה שלישית');
    press('Enter','כאן לוחצים Enter ריק','שני הזוגות מספיקים ליישור במישור. כשמופיע third source point משאירים ריק וממשיכים לשאלת הגודל.','Scale objects based on alignment points? [Yes/No] <No>:',pairs);
    frame('קוראים את שאלת הגודל','כאן שני האורכים שווים. נבחר No כדי לשמור על המידות. אם ברירת המחדל בסוגריים היא No אפשר גם לאשר ב־Enter.',pairs);
    r.put(transform(D.get(key),([x,y])=>[u[0]-(y-a[1]),u[1]+x-a[0]]),key);
    frame('לוחצים על No','החלון מסתובב רבע סיבוב נגד כיוון השעון ועובר לפתח. אם בוחרים Yes בפתח שאורכו שונה, כל המידות משתנות באותו יחס, כולל העומק.',{mouse:'left',target:'prompt',option:'No',nextPrompt:idle,recent:[key],motion:{type:'align',from:a,to:u,angle:90}});
    end();part('verify','בדיקת שני הקצוות',[-10,-25,65,185]);
    frame('בודקים גם את הקצה הרחוק','הקצוות 2 ו־4 הם עכשיו קצות החלון. בודקים שאין בליטה מעבר לעובי הקיר. הצלע שהייתה למטה מונחת עכשיו בצד ימין.',{pins:[null,u,null,v],recent:[key]});
  }
  function door(){
    // Start with a left-hand block rotated clockwise away from its final orientation.
    const H=[-113,63],A=[-33,63],F=[-113,-17],J=[-113,68],K=[0,0];
    for(const [x,u] of [[-17,0],[90,128]])r.put(rectangle([x,-20],[u,0]));
    const parts=[rectangle([-123,63],J,'door'),rectangle([-123,-22],F,'door'),rectangle(H,[-33,59],'door'),
      {type:'arc',a:F,b:A,c:H,color:'door'}];
    const key=r.put(block(J,parts,'הדלת'));
    frame('הציר והמשקוף הם שתי נקודות שונות','כאן מתחילים בבלוק שכבר הונח בצד, בכיוון שדורש רבע סיבוב. זה תרגול נוסף לדלת הכניסה. אם הדלת כבר פונה לכיוון הנכון מדלגים להזזה.');
    part('measure','בדיקת רוחב הפתח');
    r.pick('Utilities','Utilities','פותחים את כלי המדידה ובוחרים Measure.','Command:');
    frame('פותחים את החץ מתחת ל־Measure','ברשימה שנפתחת מחפשים את סמל הסרגל.',{popup:'utilities',choice:'Measure',mouse:'left'});
    frame('בוחרים Distance','מודדים בין שני קצות הפתח באותו פן.',{popup:'measure',choice:'Distance',mouse:'left'});
    hit(K,'הקצה השמאלי של הפתח','נצמדים לפינה העליונה.','Specify second point:');
    hit([90,0],'הקצה הימני של הפתח','קוראים 90. מחסרים 5 מכל צד ומקבלים כנף באורך 80. מידת הבדיקה זמנית.','Distance = 90',{preview:[line(K,[90,0])]});
    r.end('Esc','יוצאים מהמדידה','אם כלי המדידה עדיין פעיל מסיימים אותו.');
    part('rotate','סיבוב סביב הציר');
    r.pick('Rotate','Modify','מחפשים חץ מעוגל.',select);choose(key,[-76,63]);
    press('Enter','מאשרים את הדלת','עכשיו בוחרים את מרכז הסיבוב.',base,{selected:[key]});
    hit(H,'לוחצים על הציר','זו הפינה שבה הכנף והמשקוף נפגשים. הציר יישאר במקום לאורך כל הסיבוב.','Specify rotation angle:',{pins:[H]});
    const rotated=transform(D.get(key),([x,y])=>[H[0]-(y-H[1]),H[1]+x-H[0]]);
    input(90,'בכיוון הזוויות הרגיל, 90 מסובב נגד כיוון השעון.',idle,()=>{r.put(rotated,key);return {note:'הכנף מצביעה למעלה. הציר נשאר בנקודה 1.',pins:[H],recent:[key],motion:{type:'rotate',origin:H,angle:90}}},{point:H});
    part('move','הזזה לפי קצה המשקוף');
    r.pick('Move','Modify','מחפשים ארבעה חצים.',select);choose(key,[-113,96]);
    press('Enter','מסיימים לבחור','כעת נצמיד את הקצה החיצוני של המשקוף לפתח.',base,{selected:[key]});
    const j=rotated.a,placed=shift(rotated,[-j[0],-j[1]]);
    hit(j,'נקודת בסיס בקצה המשקוף','לוחצים בפינה החיצונית, 5 משמאל לציר. אם שתי הפינות נראות כנקודה אחת מגדילים בגלגלת.',second,{pins:[j],camera:box([-135,43,-90,88])});
    frame('מכוונים לקצה השמאלי של הפתח','מחכים לריבוע הירוק בפינה העליונה. התצוגה הזמנית מראה האם גם המשקוף הרחוק מתאים.',{point:K,snap:'end',preview:[placed],pins:[j,K]});
    r.put(placed,key);hit(K,'לוחצים להצבה','המשקוף מתחיל בקצה הפתח. הציר נמצא 5 ימינה ממנו. Move מסתיימת בלחיצה הזאת.',idle,{recent:[key],motion:{type:'move',from:j,to:K}});
    part('check','בדיקת כיוון הפתיחה',[-20,-27,125,95]);
    frame('בודקים היכן הקשת מסתיימת','כשהדלת נסגרת, קצה הכנף מגיע לסוף הקשת, 5 לפני הקצה הימני של הפתח. חמש היחידות האחרונות שייכות למשקוף הרחוק. אם הציר צריך לעבור לצד השני, בוחרים בלוק ביד המתאימה או משקפים.',{pins:[[5,0],[85,0]]});
  }
  function car(){
    const single=[-92,-27,490,169],front=[75,34],rear=[327,34];
    s.camera=box(single);
    const parts=[
      ...lines([[0,30],[0,68],[22,82],[89,93],[140,144],[254,144],[309,98],[379,88],[400,68],[400,30],[367,30]]),
      ...lines([[35,30],[0,30]]),line([115,30],[287,30]),
      ...lines([[105,94],[145,134],[250,134],[294,94],[105,94]]),
      line([195,94],[195,134]),line([195,94],[195,34]),line([118,45],[284,45]),
      line([175,84],[187,84]),line([265,84],[277,84]),
      ...lines([[0,66],[19,66],[25,56],[0,56]]),...lines([[400,66],[384,66],[384,54],[400,54]])
    ];
    for(const c of [front,rear]){
      parts.push({type:'arc',c,a:[c[0]+40,30],b:[c[0]-40,30],large:true,color:'wall'});
      for(const radius of [34,20,6])parts.push({type:'circle',c,r:radius,color:'wall'});
    }
    const key=r.put(block([0,30],parts,'המכונית'));
    frame('מאריכים את המרכב ושומרים על הגלגלים','מתחילים במכונית מוכנה במבט צד, כשהחזית משמאל. לתרגול נזיז כל קצה ב־50 ס״מ. המידות והמתאר כאן נבחרו להמחשה. אפשר לתרגל על מכונית אחרת מהספרייה.');
    part('explode','פירוק מופע אחד');
    r.pick('Explode','Modify','בוחרים את הסמל של החלקים הנפרדים.',select);
    hit([205,144],'בוחרים את המכונית','לחיצה על הגג מסמנת גם את הגלגלים. נבחר מופע אחד.',select,{snap:null,selected:[key]});
    D.clear();parts.forEach(g=>r.put(g));end();
    frame('מאשרים פירוק ב־Enter','המראה נשאר זהה. כעת אפשר לבחור קצה של המרכב בלי לבחור את כל הרכב. אם הפירוק חסום בודקים את Allow exploding בהגדרת הבלוק.',{keys:'Enter'});
    function stretch(left){
      const d=left?-50:50,inside=([x])=>left?x<155:x>245;
      const a=left?[155,163]:[436,163],b=left?[-25,-15]:[245,-15];
      const picked=[...D].filter(([,g])=>[g.a,g.b,g.c].filter(Boolean).some(inside)).map(([k])=>k);
      if(left)part('stretch','בחירת החזית');
      r.pick('Stretch','Modify','לוחצים על Stretch מתחת ל־Copy. מתקרבים מספיק כדי לראות את הגלגל כולו.',select);
      if(left)part('crossing','חלון חוצה מימין לשמאל');
      windowPick(a,b,picked,'מתחילים מימין ומסיימים משמאל. מקיפים את כל הגלגל '+(left?'הקדמי':'האחורי')+' ואת קצה המרכב. גבול החלון חוצה את הגג ואת הקו שבין הגלגלים.');
      press('Enter','מאשרים את הבחירה','הגלגל כולו מסומן. בגג רק קצה אחד נמצא בתוך החלון.',base,{selected:picked});
      if(left)part('distance','נקודת בסיס ומרחק');
      const from=left?[75,0]:[327,0],to=add(from,[d,0]);
      hit(from,'לוחצים בנקודת בסיס','כאן נוח להיצמד לתחתית הגלגל. הנקודה משמשת למדידת התזוזה.',second,{snap:'quadrant',selected:picked});
      if(!s.ortho){s.ortho=true;frame('מיישרים את התנועה','אם Ortho כבוי מפעילים אותו ב־F8. בתרגיל מזיזים לאורך האופקי.',{keys:'F8',target:'status'});}
      const changed=picked.map(k=>transform(D.get(k),p=>inside(p)?add(p,[d,0]):p));
      const extra={point:to,preview:changed,guide:line(from,to),selected:picked};
      frame(left?'מכוונים שמאלה':'מכוונים ימינה','מזיזים בלי ללחוץ. רואים כיצד הקצה מתרחק והגלגל נע איתו כיחידה שלמה.',extra);
      input(50,'בדוגמה בחרנו מרחק של 50. הכיוון כבר נקבע בעכבר. אפשר גם לקבוע מרחק חופשי בלחיצה במקום ההקלדה.',idle,()=>{
        changed.forEach((g,i)=>r.put(g,picked[i]));end();
        return {note:'הקצה זז ב־50. בדקו שהגלגל נשאר בתוך בית הגלגל ושהצד הנגדי נשאר במקומו.',selected:[],recent:picked,stretchParts:true};
      },extra);
    }
    stretch(true);part('rear','מתיחת הצד האחורי');stretch(false);
    const keys=[...D.keys()],origin=[25,0];
    part('name','הגדרת בלוק בשם חדש');
    r.pick('Create','Block','לוחצים על Create בלשונית Home. נפתח חלון Block Definition.',idle);
    let blockName='',objectCount=0;
    const dialog=(choice,title,why,extra={})=>frame(title,why,{popup:'definition',blockName,objectCount,choice,mouse:'left',...extra});
    dialog('Name','לוחצים בשדה Name','נותנים שם חדש כדי שהגדרת המכונית הקצרה תישאר זמינה.');
    blockName='car-long';dialog('Name','מקלידים car-long','משאירים את החלון פתוח וממשיכים לבחירת בסיס.',{keys:blockName,mouse:null});
    part('pick','בחירת נקודת בסיס');
    dialog('Pick point','לוחצים על Pick point','הכפתור נמצא תחת Base point. החלון נסגר זמנית.');
    frame('מאתרים את תחתית הגלגל הקדמי','בחץ ליד Object Snap בודקים ש־Quadrant מסומן. מתקרבים להיקף החיצוני ומחכים למעוין הירוק.',{point:origin,snap:'quadrant',camera:box([-21,-12,75,80]),prompt:'Specify insertion base point:'});
    part('base','הצמדה לתחתית הצמיג',[-21,-12,75,80]);
    hit(origin,'לוחצים על נקודת הרבע התחתונה','כאן המופע הבא ייצמד לסמן. בוחרים את המעגל החיצוני של הצמיג.',idle,{snap:'quadrant'});
    part('objects','בחירת כל חלקי המכונית',single);
    dialog('Select objects','לוחצים על Select objects','חזרנו לחלון ההגדרה. מגדירים אילו חלקים ייכנסו לבלוק.');
    windowPick([-70,-15],[470,160],keys,'הפעם רוצים את כל המכונית. מתחילים משמאל למטה ומקיפים אותה כולה בחלון כחול.');
    objectCount=keys.length;
    press('Enter','מאשרים את כל החלקים','חוזרים לחלון ובודקים שמופיע מספר פריטים. המספר תלוי במכונית שבחרתם.',idle,{popup:'definition',blockName,objectCount});
    part('convert','המרת הבחירה למופע');
    dialog('Convert to block','בוחרים Convert to block','כך גם המכונית שעל המסך תהפוך למופע. אם רוצים לפרק אותה שוב בעתיד בודקים גם ש־Allow exploding מסומן.');
    dialog('OK','לוחצים OK','נשמרת הגדרה בתוך השרטוט הנוכחי.');
    const car=block(origin,[...D.values()],blockName);D.clear();const first=r.put(car);end();
    hit([205,144],'בודקים בחירה אחת','לחיצה על הגג מסמנת את כל המכונית. נקודת האחיזה הכחולה נמצאת בתחתית הגלגל הקדמי.',idle,{snap:null,selected:[first],gripPoints:[origin]});
    r.end('Esc','מנקים את הבחירה','ההגדרה נשארת זמינה בשרטוט.');
    part('insert','הצבת מופע נוסף',bounds);
    r.pick('Insert','Block','פותחים את רשימת הבלוקים בלשונית Home.',idle);
    menu('Insert',['Current Drawing','Recent','Libraries'],0,'נכנסים ל־Current Drawing','מחפשים את הבלוק ששמרנו בשרטוט הזה.');
    menu('Current Drawing',['car-long','Insertion Point  ✓','Scale  1','Rotation  ✓'],0,'לוחצים על car-long','משאירים מקדם 1. כאן מבקשים מהתוכנה לבחור מיקום וזווית בעת ההצבה.',{tile:car});
    const dest=[25,-205],copy=shift(car,[0,-205]);
    frame('מזיזים את העכבר למקום פנוי','תחתית הגלגל עוקבת אחרי הסמן. זו בדיקה שנקודת הבסיס נקלטה.',{preview:[copy],point:dest,prompt:'Specify insertion point:'});
    hit(dest,'לוחצים במקום ההצבה','אם נדרשת זווית, נשאיר את הכיוון המקורי.','Specify rotation angle <0>:',{snap:null,preview:[copy]});
    input(0,'אפס מעלות משאיר את המכונית באותו כיוון.',idle,()=>({note:'נוסף מופע שני של אותה הגדרה.',recent:[r.put(copy)]}),{point:dest,preview:[copy]});
  }
  function text(){
    // The shared builder defaults to layer 0. Keep the model and the Properties panel in sync.
    frame('כותבים את אותה מילה פעמיים','משווים גובה וכיוון ואז משנים את השורה השנייה במאפיינים. בהדמיה משתמשים בגופן זמין. בתבנית הקורס צורת האותיות תלויה בגופן המותקן.');
    const a=[38,42],b=[206,49];
    function write(p,h,angle,first){
      r.pick('Text','Annotation','פותחים את החץ שליד האות A בלשונית Home.',idle);
      r.frames.at(-1).dropdown=true;
      menu('Text',['Multiline Text','Single Line'],1,'בוחרים Single Line','בודקים שסגנון הטקסט מאפשר הזנת גובה. אם נקבע בו גובה קבוע התוכנה עשויה לדלג על השאלה הזאת.');
      if(first)part('horizontal','שורה אופקית');
      hit(p,'מציבים את תחילת השורה','לוחצים פעם אחת בשטח פנוי.','Specify height:',{snap:null});
      input(h,'זה גובה האות ביחידות השרטוט.','Specify rotation angle:',nullInput,{point:p});
      input(angle,angle?'רבע סיבוב נגד כיוון השעון.':'שורה אופקית.','Enter text:',nullInput,{point:p});
      const g={type:'text',a:p,size:h,angle,text:'אור',color:'dim'};
      frame('כותבים אור','האותיות מופיעות לצד נקודת ההתחלה.',{keys:'אור',point:p,preview:[g]});
      const k=r.put(g);press('Enter','מסיימים את השורה','כעת אפשר לכתוב שורה נוספת. משאירים אותה ריקה.','Enter text:',{recent:[k]});
      r.end('Enter','יוצאים מהפקודה','Enter בשורה הריקה מסיים את הכתיבה.');return k;
    }
    function nullInput(){return {};}
    part('single','בחירת שורת טקסט');write(a,30,0,true);
    part('vertical','שורה אנכית בגובה 50');const k=write(b,50,90,false);
    part('grip','זיהוי נקודת אחיזה');
    hit([193,70],'בוחרים את השורה האנכית','מחפשים את הריבוע הכחול בתחילתה. אפשר לערוך את הכיתוב גם בלי לכתוב אותו מחדש.',idle,{snap:null,selected:[k],gripPoints:[b]});
    hit(b,'מפעילים את הידית','לוחצים על נקודת האחיזה. היא נעשית פעילה. בדוגמה רק נזהה את המצבים ונצא בלי לשנות את הכיתוב.','** STRETCH **',{snap:null,selected:[k],hotPoint:b});
    for(const mode of ['MOVE','ROTATE'])press('Space','עוברים למצב '+mode,'בודקים את שם המצב בשורת הפקודה. נמנעים מלחיצה על השרטוט בזמן המעבר.','** '+mode+' **',{point:b,selected:[k],hotPoint:b});
    r.end('Esc','יוצאים מעריכת הידית','הכיתוב נשאר אנכי. אם הבחירה התבטלה מסמנים שוב את השורה.');
    part('properties','שינוי גובה וזווית במאפיינים');
    hit([193,70],'מסמנים את השורה השנייה','בודקים שרק היא מסומנת.',idle,{snap:null,selected:[k],gripPoints:[b]});
    const rows=['Text','Layer     dim','Contents     אור','Height     50','Rotation     90°'];
    const panel=i=>({camera:[60,142,600,600/1.85],panel:{dock:true,title:'Properties · Text',rows:[...rows],active:i},selected:[k]});
    frame('פותחים Properties','לוחצים Ctrl+1. כאן מוצגים השדות הדרושים מתוך חלונית המאפיינים המלאה.',{keys:'Ctrl+1',...panel(0)});
    for(const [i,field,value,patch] of [[3,'Height',100,{size:100}],[4,'Rotation',45,{angle:45}]]){
      frame('לוחצים בשדה '+field,i===3?'מחליפים את גובה האות.':'מחליפים את זווית השורה.',{...panel(i),target:'panel',mouse:'left'});
      rows[i]=field+'     '+value+(i===4?'°':'');
      frame('מקלידים '+value,'הערך ישפיע רק על השורה שנבחרה.',{...panel(i),keys:String(value)});
      r.put({...D.get(k),...patch},k);
      frame('מאשרים ב־Enter',i===3?'הגובה הוכפל. השורה עדיין אנכית.':'השורה נוטה כעת בזווית 45°.',{keys:'Enter',...panel(i),recent:[k]});
    }
    frame('סוגרים את המאפיינים','לוחצים שוב Ctrl+1 ומשווים את שתי השורות.',{keys:'Ctrl+1',selected:[k]});
    r.end('Esc','מסיימים את הבחירה','בדקו את הגובה ואת הכיוון של כל שורה בנפרד.');
    for(const f of r.frames)f.layer='dim';
  }
}
