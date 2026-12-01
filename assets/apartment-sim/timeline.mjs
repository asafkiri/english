// Each frame owns an immutable drawing snapshot. Revisiting a frame never replays a CAD edit.
export const frames = [];
export const chapters = [];
export const overview = [350, 295, 1000, 870];
const drawing = new Map();
let camera = overview, tool = '', prompt = 'Command:', section = '', layer = '0', popup = '', tab = 'Home';
let ink = 'wall', sequence = 0, dynamic = true, osnap = false, available80 = false;
const pair = p => p.join(',');
const mid = (a,b) => a.map((v,i) => (v+b[i])/2);
const line = (a,b,color=ink) => ({type:'line',a,b,color});
const rectangle = (a,b,color=ink) => ({type:'rect',a,b,color});
function put(shape, id='element-'+(++sequence)) { drawing.set(id,{...shape,id}); return id; }
function frame(title, detail, extra={}) {
  frames.push({title,detail,section,tool,prompt,layer,popup,tab,camera,dynamic,osnap,available80,scene:[...drawing.values()],...extra});
}
function chapter(name) {
  section = name; chapters.push({name,at:frames.length});
  popup=''; tool=''; prompt='Command:';
}
function selectTool(name, group, detail, nextPrompt) {
  tool=name; tab=['Linear','Continue'].includes(name)?'Annotate':'Home'; popup=''; prompt=nextPrompt;
  frame('לוחצים על '+name,detail+' בסרט העליון פותחים את '+tab+' ומאתרים את '+name+' בקבוצת '+group+'.',
    {mouse:'left',target:'tool'});
}
function click(p,title,detail,change,extra={}) {
  change?.(); frame(title,detail,{mouse:'left',point:p,...extra});
}
function input(value,title,detail,commit,extra={}) {
  const text=String(value);
  frame(title,detail,{keys:text,typed:text,...extra});
  const changed=commit?.() || {};
  const {guide, ...confirmed}=extra;
  frame('מאשרים ב־Enter',changed.note||'הערך נקלט. בשורת הפקודה רואים מה AutoCAD מבקשת עכשיו.',
    {keys:'Enter',...confirmed,...changed});
}
function coord(p,title,detail,commit,extra={}) {
  input(pair(p),title,detail+' מקלידים קודם X, אחריו פסיק ואז Y.',commit,{point:p,...extra});
}
function finish(note='הפקודה הסתיימה. הקווים שנוצרו נשארים בשרטוט.') {
  tool=''; popup=''; prompt='Command:'; frame('מסיימים ב־Esc',note,{keys:'Esc'});
}
function zoom(p,w,h,detail) {
  const out=w>camera[2]; camera=[...p,w,h];
  frame(out?'מתרחקים עם הגלגלת':'מתקרבים עם הגלגלת',detail,{mouse:out?'wheel-down':'wheel-up',point:p});
}
function path(points,name) {
  selectTool('Line','Draw','משרטטים '+name+'.','Specify first point');
  coord(points[0],'מקלידים את נקודת ההתחלה',name+' מתחיל בנקודה המסומנת.',()=>{prompt='Specify next point';return {note:'נקודת ההתחלה נקבעה. כעת אפשר לחבר אליה קו.'};});
  for(let i=1;i<points.length;i++) {
    const a=points[i-1], b=points[i];
    const len=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);
    const direction=b[0]>a[0]?'ימינה':b[0]<a[0]?'שמאלה':b[1]>a[1]?'למעלה':'למטה';
    coord(b,'מקלידים את קצה הקו',name+' ממשיך '+len+' ס״מ '+direction+'.',
      ()=>({recent:[put(line(a,b))],note:'נוסף הקטע המסומן. הנקודה האחרונה היא ההתחלה של הקטע הבא.'}),{guide:line(a,b)});
  }
  finish();
}
function rect(a,b,name,id,relative=false) {
  selectTool('Rectangle','Draw','מציירים '+name+'.','Specify first corner point');
  coord(a,'קובעים את הפינה הראשונה','זו אחת משתי הפינות הנגדיות של '+name+'.',()=>{prompt='Specify other corner point';return {note:'הפינה הראשונה נקבעה. נשאר לקבוע את הפינה שמולה.'};});
  const value=relative?'@'+pair([b[0]-a[0],b[1]-a[1]]):pair(b);
  input(value,'מקלידים את הפינה הנגדית',relative?'הסימן @ מתחיל מדידה מהפינה שבחרנו. מתקדמים 700 ימינה ו־600 למעלה.':'הפינה האלכסונית קובעת יחד עם הראשונה את הרוחב ואת העובי.',
    ()=>{prompt='Command:';return {recent:[put(rectangle(a,b),id)],note:name+' הושלם. ארבע הצלעות מופיעות כמלבן אחד.'};},{point:b,guide:rectangle(a,b)});
}
function sides(id,a,b) {
  drawing.delete(id);
  const c=[b[0],a[1]], d=[a[0],b[1]];
  return [[a,c],[c,b],[d,b],[a,d]].map(([p,q])=>put(line(p,q)));
}
function layerStep(next,color) {
  tool='Layers';tab='Home';popup='layers';prompt='Command:';
  frame('פותחים את רשימת השכבות','בלשונית Home, בקבוצת Layers, לוחצים על החץ שליד שם השכבה. השמות המוצגים כאן הם שמות לדוגמה.',{mouse:'left',target:'tool'});
  layer=next;ink=color;popup='';frame('בוחרים שכבה עבור '+({Walls:'הקירות',Windows:'החלונות',Doors:'הדלתות',dim:'המידות'}[next]),'ברשימה בוחרים '+next+'. בתבנית הקורס בוחרים את השכבה המקבילה. בשרטוט ריק אפשר להמשיך בשכבה 0. הצבעים בהדמיה עוזרים לעקוב אחר הבנייה.',{mouse:'left',target:'layer',choice:next});
}
chapter('הכרת העמדה');
frame('מתחילים בשרטוט ריק','פותחים שרטוט דו־ממדי חדש במבט Top, בלשונית Model. בתרגיל יחידת שרטוט אחת מייצגת סנטימטר. המסך מציג את אזור הדירה ומרכז את המבט בכל פרט שנבנה.');
popup='new';prompt='Select template';frame('פותחים שרטוט חדש','מחזיקים Ctrl ולוחצים N. נפתח חלון לבחירת תבנית.',{keys:'Ctrl+N'});
frame('בוחרים תבנית לשרטוט','לוחצים פעם אחת על תבנית הקורס אם היא מותקנת. לתרגול בלי קובצי הקורס אפשר לבחור acadiso.dwt, תבנית מטרית.',{mouse:'left',choice:'acadiso.dwt'});
popup='';prompt='Command:';frame('לוחצים Open','נפתח משטח שרטוט ריק. עובדים במבט מלמעלה, כאשר ציר X פונה ימינה וציר Y כלפי מעלה.',{mouse:'left',choice:'Open'});
frame('בוחרים Model בתחתית משמאל','לוחצים על לשונית Model שליד Layout1 ו־Layout2. כאן בונים את הדירה בגודל מלא.',{mouse:'left',target:'modeltab'});
tool='Home';frame('בוחרים בלשונית Home','לוחצים על Home בראש המסך. תחת Draw נמצאים כלי השרטוט, ותחת Modify נמצאים כלי העריכה.',{mouse:'left',target:'tool'});
dynamic=false;tool='';frame('מכבים קלט דינמי אם הוא פעיל','בודקים את Dynamic Input בשורת המצב. אם הוא דולק לוחצים F12 פעם אחת. כך זוג מספרים רגיל נמדד מראשית הצירים. עובדים במקלדת באנגלית.',{keys:'F12',target:'status'});
frame('מאתרים את שורת הפקודה','בתחתית המסך מופיעה המילה Command. כאן רואים מה התוכנה מבקשת. אם השורה מוסתרת במחשב, Ctrl+9 מחזיר אותה. בכל צעד הקלדה מחכים ל־Enter בצעד הבא.');
chapter('מעטפת הדירה');
layerStep('Walls','wall');
rect([0,0],[700,600],'מלבן המעטפת','outer',true);
frame('מציגים את המלבן כולו','לוחצים לחיצה כפולה על גלגלת העכבר כדי לבצע Zoom Extents. כך ארבע הפינות נראות גם אם המלבן חרג מהמבט ההתחלתי.',{mouse:'double-middle'});
selectTool('Offset','Modify','יוצרים פן מקביל למעטפת, במרחק קבוע.','Specify offset distance');
input(20,'מקלידים את עובי קיר החוץ','עובי הקיר בתרגיל הוא 20 ס״מ.',()=>{prompt='Select object to offset';});
click([350,600],'בוחרים את המלבן החיצוני','לוחצים על הקו העליון של המלבן.',()=>{prompt='Specify point on side to offset';},{selected:['outer']});
click([350,520],'לוחצים בתוך המלבן','הלחיצה בתוך הדירה קובעת לאיזה צד ייווצר הקו המקביל.',()=>{put(rectangle([20,20],[680,580]),'inner');prompt='Select object to offset';},{recent:['inner']});
finish();
selectTool('Explode','Modify','מפרידים את צלעות שני המלבנים כדי לפתוח בכל פן קטע מדויק.','Select objects');
click([350,600],'בוחרים את המעטפת החיצונית','לחיצה אחת על קו החוץ בוחרת את המלבן כולו.',null,{selected:['outer']});
click([350,580],'מוסיפים את המלבן הפנימי','לוחצים על הפן הפנימי ליד מרכז הקיר העליון.',null,{selected:['outer','inner']});
sides('outer',[0,0],[700,600]);sides('inner',[20,20],[680,580]);prompt='Command:';
frame('מאשרים את הבחירה','לוחצים Enter. כעת אפשר לבחור כל קו בנפרד, גם אם המלבנים עדיין נראים שלמים.',{keys:'Enter'});

export const openings=[
  ['כניסה','bottom',260,350],['החלון העליון משמאל','top',100,220],['החלון העליון מימין','top',500,600],
  ['החלון העליון בקיר שמאל','left',340,490],['החלון האמצעי בקיר שמאל','left',160,260],['החלון התחתון בקיר שמאל','left',40,90],
  ['החלון העליון בקיר ימין','right',300,460],['החלון התחתון בקיר ימין','right',50,150]
];
const wallPoint=(side,t,depth)=>({bottom:[t,depth],top:[t,600-depth],left:[depth,t],right:[700-depth,t]})[side];
function breakFace(a,b,label) {
  const axis=a[0]===b[0]?1:0, other=1-axis;
  const original=[...drawing.values()].find(s=>s.type==='line' && s.a[other]===a[other] && s.b[other]===a[other] && s.a[axis]<=a[axis] && s.b[axis]>=b[axis]);
  if(!original) throw Error('Missing wall segment '+pair(a));
  selectTool('Break','Modify','פותחים את הרחבת Modify ובוחרים Break. בכל הפעלה מסירים קטע מפן אחד של הקיר.','Select object');
  click(mid(a,b),'בוחרים את '+label,'לוחצים על הקו באמצע הפתח המתוכנן. הקו הנבחר מודגש.',()=>{prompt='Specify second break point or [First point]';},{selected:[original.id]});
  input('F','בוחרים First point','האות F מאפשרת לבחור במדויק היכן ההפסקה מתחילה.',()=>{prompt='Specify first break point';});
  coord(a,'מקלידים את תחילת הפתח','זו נקודת החיתוך הראשונה על '+label+'.',()=>{prompt='Specify second break point';});
  coord(b,'מקלידים את סוף הפתח','זו נקודת החיתוך השנייה על אותו קו.',()=>{
    drawing.delete(original.id);put(line(original.a,a));put(line(b,original.b));prompt='Command:';
    return {note:'הקטע שבין שתי הנקודות הוסר. שאר הקו נשאר במקומו.'};
  },{guide:line(a,b)});
}
function cutOpening([name,side,start,end]) {
  const pt=(v,d)=>wallPoint(side,v,d), width=end-start;
  zoom(pt((start+end)/2,10),Math.max(230,width+150),Math.max(160,width+65),'ממקמים את הסמן על אזור '+name+' ומגלגלים עד שרואים את שני פני הקיר. רוחב הפתח יהיה '+width+' ס״מ.');
  breakFace(pt(start,0),pt(end,0),'הפן החיצוני');
  breakFace(pt(start,20),pt(end,20),'הפן הפנימי');
  for(const t of [start,end]) {
    const a=pt(t,0),b=pt(t,20);
    selectTool('Line','Draw','סוגרים את דופן הקיר בקצה הפתח. משתמשים בהצמדה Endpoint.','Specify first point');
    click(a,'לוחצים בקצה הפן החיצוני','מצביעים על קצה הקו ולוחצים כשהריבוע הירוק של Endpoint מופיע.',()=>{prompt='Specify next point';},{snap:true});
    click(b,'מחברים אל הפן הפנימי','לוחצים על קצה הקו שמולו. נוצר קו קצר לאורך עובי הקיר.',null,{snap:true,recent:[put(line(a,b))]});
    finish();
  }
}
chapter('פתח הכניסה');
osnap=true;tool='Object Snap';
frame('מפעילים Object Snap','בשורת המצב למטה לוחצים על Object Snap אם הוא כבוי. כשהוא פעיל הכפתור כחול.',{target:'status',mouse:'left'});
popup='osnap';frame('פותחים את אפשרויות ההצמדה','לוחצים על החץ הזעיר הסמוך לסמל Object Snap בשורה התחתונה.',{target:'status',mouse:'left'});
frame('מסמנים Endpoint','בוחרים Endpoint, המסומן בריבוע. כשהסמן יתקרב לקצה קו יופיע שם ריבוע הצמדה ירוק.',{choice:'Endpoint',mouse:'left'});
popup='';tool='';prompt='Command:';
cutOpening(openings[0]);
for(const [name,which] of [['פתחים בקיר העליון',[1,2]],['פתחים בקיר השמאלי',[3,4,5]],['פתחים בקיר הימני',[6,7]]]) {
  chapter(name);for(const i of which) cutOpening(openings[i]);
}
chapter('מחיצות הפנים');
zoom([350,300],900,740,'מתרחקים כדי לראות שוב את כל החלוקה הפנימית. המחיצות בעובי 10 ס״מ. משאירים מראש רווח של 80 ס״מ לכל דלת פנים.');
const contours=[
  ['החלק העליון של המחיצה המרכזית',[[400,580],[400,270],[410,270],[410,580]]],
  ['החיבור העליון למחיצה הימנית',[[400,190],[410,190],[410,180],[680,180]]],
  ['החיבור התחתון למחיצה הימנית',[[400,190],[400,160],[410,160],[410,170],[680,170]]],
  ['החלק התחתון של המחיצה המרכזית',[[400,20],[400,80],[410,80],[410,20]]],
  ['המחיצה השמאלית העליונה',[[20,300],[200,300],[200,270],[190,270],[190,290],[20,290]]],
  ['המדרגה בין שני הפתחים משמאל',[[190,190],[200,190],[200,110],[190,110],[190,120],[20,120]]],
  ['הפן השני של המחיצה השמאלית',[[20,130],[190,130],[190,190]]],
  ['קצה המחיצה ליד הקיר התחתון',[[190,20],[190,30],[200,30],[200,20]]]
];
for(const [name,points] of contours) path(points,name);
chapter('מסגרות שבעת החלונות');
layerStep('Windows','window');
for(const [name,side,start,end] of openings.slice(1)) {
  const pt=(v,d)=>wallPoint(side,v,d);
  zoom(pt((start+end)/2,10),Math.max(220,end-start+120),end-start+90,'מגדילים את '+name+'. המרחק בין שתי הדפנות הוא '+(end-start)+' ס״מ. נבנה את הפרופילים בתוך הפתח הקיים.');
  // Existing reveals close both ends of the four rails.
  for(const depth of [0,20,6,14]) {
    const a=pt(start,depth), b=pt(end,depth);
    selectTool('Line','Draw',depth===0||depth===20?'מחברים את קצות הפתח בקו המסגרת.':'מוסיפים קו פרופיל במרחק '+depth+' ס״מ מהפן החיצוני.','Specify first point');
    if(depth===0||depth===20) {
      click(a,'נצמדים לדופן הראשונה','מקרבים את הסמן לנקודה המסומנת. לוחצים כשהריבוע הירוק מופיע.',()=>{prompt='Specify next point';},{snap:true});
      click(b,'לוחצים בדופן שממול','נוצר קו מסגרת לכל רוחב הפתח.',null,{snap:true,recent:[put(line(a,b))]});
    } else {
      coord(a,'מקלידים את תחילת הפרופיל','הנקודה על דופן הפתח, בין שני פני הקיר.',()=>{prompt='Specify next point';});
      coord(b,'מחברים אל הדופן השנייה','שומרים על אותו מרחק מפן הקיר לכל אורך החלון.',()=>({recent:[put(line(a,b))],note:'הפרופיל מקביל למסגרת ומגיע עד לדופן הנגדית.'}),{guide:line(a,b)});
    }
    finish();
  }
}

const bench=[880,110], templates=new Map();
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
function leafGeometry(width) {
  // The arc goes CCW from the closed leaf tip to the open leaf tip, in world coordinates.
  return [rectangle([-5,-10],[0,0],'door'),rectangle([width,-10],[width+5,0],'door'),
    rectangle([0,0],[4,width],'door'),{type:'arc',c:[0,0],a:[width,0],b:[0,width],color:'door'}];
}
function transformed(shapes,origin,angle=0,flip=false) {
  const rad=angle*Math.PI/180, sn=Math.round(Math.sin(rad)),cs=Math.round(Math.cos(rad));
  const map=([x,y])=>plus(origin,[(x*cs-y*sn)*(flip?-1:1),x*sn+y*cs]);
  return shapes.map(shape=>({...shape,a:map(shape.a),b:map(shape.b),
    ...(shape.c?{c:map(shape.c),cw:flip}:{}),color:'door'}));
}
function buildDoor(width,name) {
  zoom(plus(bench,[35,33]),210,154,'ניגשים לשטח ריק מימין לתוכנית. מכינים דלת במידות התרגיל, כך שאפשר לעבוד גם בלי להוריד ספריית בלוקים.');
  const shapes=leafGeometry(width);
  const parts=transformed(shapes,bench), ids=[];
  const names=['המשקוף ליד הציר','המשקוף שמול הציר','כנף הדלת הפתוחה'];
  for(let i=0;i<3;i++) {
    const id=name+'-'+i;rect(parts[i].a,parts[i].b,names[i],id);ids.push(id);
  }
  const arc=parts[3]; tool='Arc';prompt='Command:';popup='arc';
  frame('פותחים את החץ של Arc','בקבוצת Draw לוחצים על החץ הקטן מתחת לסמל הקשת.',{mouse:'left',target:'tool'});
  popup='';prompt='Specify start point of arc';frame('בוחרים Start, Center, End','בוחרים קשת לפי התחלה, מרכז וסוף. אורך הכנף הוא רדיוס הקשת.',{mouse:'left',choice:'Start, Center, End',target:'tool'});
  click(arc.a,'לוחצים על הקצה הסגור','בוחרים את הפינה הפנימית של המשקוף הרחוק. כאן עובר קצה הכנף כשהדלת סגורה.',()=>{prompt='Specify center point';},{snap:true});
  click(arc.c,'לוחצים על הציר','הציר נמצא בפינה שבה הכנף פוגשת את המשקוף הראשון. הקשת תסתובב סביבו.',()=>{prompt='Specify end point';},{snap:true});
  const arcId=put(arc);ids.push(arcId);
  click(arc.b,'לוחצים על קצה הכנף הפתוחה','נשלמת קשת של רבע מעגל. הכנף באורך '+width+' ס״מ, ושני משקופים ברוחב 5 ס״מ משלימים פתח של '+(width+10)+' ס״מ.',()=>{prompt='Command:';},{snap:true,recent:[arcId]});
  popup='block';selectTool('Create','Block','שומרים את ארבעת החלקים כבלוק כדי שיהיה אפשר להציב ולסובב אותם יחד.','Block Definition');
  popup='block';frame('לוחצים בשדה Name','בחלון Block Definition לוחצים בשדה השם.',{mouse:'left',choice:'Name'});
  frame('מקלידים שם לבלוק','המספר בשם מציין את רוחב הפתח כולל שני המשקופים.',{keys:name,typed:name,choice:'Name'});
  popup='';prompt='Specify insertion base point';frame('לוחצים על Pick point','קובעים איזה חלק של הדלת ייצמד לסמן בזמן ההכנסה.',{mouse:'left',choice:'Pick point'});
  click(bench,'קובעים את הציר כנקודת הבסיס','לוחצים על הפינה המסומנת ליד המשקוף הראשון. אותו ציר ישמש גם לסיבוב.',()=>{popup='block';prompt='Block Definition';},{snap:true});
  popup='';prompt='Select objects';frame('לוחצים על Select objects','חוזרים למשטח השרטוט כדי להקיף רק את חלקי הדלת.',{mouse:'left',choice:'Select objects'});
  const from=plus(bench,[-15,-20]), to=plus(bench,[width+15,width+12]);
  click(from,'מתחילים חלון בחירה משמאל לדלת','לוחצים בשטח ריק משמאל ומתחת למשקוף.',()=>{prompt='Specify opposite corner';});
  click(to,'מסיימים מעבר לפינה הימנית העליונה','המלבן הכחול מקיף את הכנף, שני המשקופים והקשת.',null,{guide:rectangle(from,to),selected:ids});
  popup='block';prompt='Block Definition';frame('מאשרים את ארבעת הפריטים','לוחצים Enter כדי לחזור לחלון ההגדרה.',{keys:'Enter',selected:ids});
  frame('בוחרים Delete בחלון ההגדרה','תחת Objects מסמנים Delete. אחרי השמירה יוסר עותק העבודה הזמני. ההגדרה נשמרת בשרטוט הנוכחי.',{mouse:'left',choice:'Delete'});
  for(const id of ids)drawing.delete(id);
  templates.set(name,shapes);if(name==='DOOR80')available80=true;popup='';prompt='Command:';
  frame('לוחצים OK','הבלוק '+name+' זמין כעת ברשימת Current Drawing. אזור העבודה הזמני התפנה.',{mouse:'left',choice:'OK'});
}
chapter('בונים דלת כניסה במידה 90');
layerStep('Doors','door');buildDoor(80,'DOOR90');
function placeDoor(name,hinge,angle,flip,label) {
  const shapes=templates.get(name), width=shapes[2].b[1];
  let ids=[],current;
  const draw=(origin,rotation,mirrored)=>{
    for(const id of ids)drawing.delete(id);
    current=transformed(shapes,origin,rotation,mirrored);
    ids=current.map(s=>put(s));
    return ids.slice();
  };
  zoom(bench,255,228,'מציבים את '+label+' תחילה בשטח הריק מימין לתוכנית, כדי לראות את הכיוון ולכוון את הדלת סביב הציר.');
  selectTool('Insert','Block','פותחים את רשימת הבלוקים של השרטוט הנוכחי.','Current Drawing');
  popup='insert';frame('בודקים את אפשרויות ההצבה','בחלונית Current Drawing בודקים נקודת הכנסה ידנית, מקדם אחיד 1 וזווית 0°. מבטלים Auto-Placement ו־Repeat Placement אם הם מסומנים.',{target:'tool'});
  popup='';prompt='Specify insertion point';frame('בוחרים '+name,'לוחצים על האריח עם שם הבלוק. נקודת הציר נצמדת לסמן.',{mouse:'left',choice:name});
  coord(bench,'מקלידים את מיקום הציר הזמני','מציבים בשטח העבודה הפנוי.',()=>{prompt='Command:';return {recent:draw(bench,0,false),note:'הדלת מופיעה במידה שקבענו. הכנף פתוחה כלפי מעלה.'};});
  function selectLeaf(nextPrompt){
    const leaf=current[2], p=[leaf.a[0],(leaf.a[1]+leaf.b[1])/2];
    if(Math.abs(leaf.b[0]-leaf.a[0])>Math.abs(leaf.b[1]-leaf.a[1])){p[0]=(leaf.a[0]+leaf.b[0])/2;p[1]=leaf.a[1];}
    click(p,'לוחצים על קו הכנף','לחיצה על קו אחד בוחרת את כל הדלת, כי ארבעת הפריטים שייכים לאותו בלוק.',null,{selected:ids.slice()});
    prompt=nextPrompt;frame('מאשרים את הבחירה','לוחצים Enter. עכשיו הפקודה מבקשת נקודה בשרטוט.',{keys:'Enter',selected:ids.slice()});
  }
  if(angle) {
    selectTool('Rotate','Modify','מסובבים את הדלת כך שתתאים לפתח האנכי.','Select objects');selectLeaf('Specify base point');
    click(bench,'לוחצים בדיוק על הציר','זהו מרכז הסיבוב. נקודה זו תישאר במקום והכנף תסתובב סביבה.',()=>{prompt='Specify rotation angle';},{snap:true});
    input(angle,'מקלידים את זווית הסיבוב',angle>0?'90 מעלות מסובבות נגד כיוון השעון.':'מינוס 90 מעלות מסובבות עם כיוון השעון.',()=>{prompt='Command:';return {recent:draw(bench,angle,false),motion:{type:'rotate',origin:bench,angle},note:'קשת הפתיחה והמשקופים הסתובבו יחד סביב הציר.'};},{point:bench});
  }
  if(flip){
    selectTool('Mirror','Modify','הציר כבר נכון בגובה. משקפים סביב קו אנכי כדי לפתוח את הדלת לצד השני.','Select objects');selectLeaf('Specify first point of mirror line');
    click(bench,'קובעים את ראשית קו השיקוף','לוחצים על הציר. קו השיקוף יעבור דרכו.',()=>{prompt='Specify second point of mirror line';},{snap:true});
    coord(plus(bench,[0,90]),'מגדירים ציר שיקוף אנכי','ערך X זהה ל־X של הציר. הנקודה השנייה נמצאת 90 ס״מ מעליו.',()=>{prompt='Erase source objects? [Yes/No]';},{guide:line(bench,plus(bench,[0,90]))});
    input('Y','בוחרים להשאיר את הדלת המשוקפת','מקלידים Y בתשובה לשאלה אם להסיר את העותק המקורי.',()=>{prompt='Command:';return {recent:draw(bench,angle,true),motion:{type:'mirror',origin:bench},note:'נשארה דלת אחת. צד הפתיחה התהפך.'};});
  }
  selectTool('Move','Modify','מעבירים את הדלת מהמשטח הפנוי אל הפתח המדויק בתוכנית.','Select objects');selectLeaf('Specify base point');
  click(bench,'לוחצים על הציר כנקודת בסיס','זה המקום שממנו מרימים את הדלת. קשת הפתיחה נשארת באותו כיוון.',()=>{prompt='Specify second point';},{snap:true});
  camera=[450,280,1260,820];
  coord(hinge,'מקלידים את מיקום הציר בפתח','בפתח של '+(width+10)+' ס״מ משאירים 5 ס״מ למשקוף לפני הציר. ממקמים את '+label+' בנקודה המוצגת.',()=>{prompt='Command:';return {recent:draw(hinge,angle,flip),motion:{type:'move',from:bench,to:hinge},note:'הציר יושב בקצה הפנימי של המשקוף. בודקים שהכנף וקשת הפתיחה נמצאות בתוך החדר המיועד.'};});
  zoom(hinge,240,225,'מגלגלים קדימה מעל הפתח. בודקים את רוחב שני המשקופים ואת כיוון הקשת של '+label+'.');
}
placeDoor('DOOR90',[265,20],0,false,'דלת הכניסה');
chapter('בונים דלת פנים במידה 80');buildDoor(70,'DOOR80');
chapter('הצבה וסיבוב של ארבע דלתות הפנים');
placeDoor('DOOR80',[190,35],90,false,'הדלת השמאלית התחתונה');
placeDoor('DOOR80',[190,265],-90,true,'הדלת השמאלית העליונה');
placeDoor('DOOR80',[410,195],90,true,'הדלת הימנית העליונה');
placeDoor('DOOR80',[410,155],-90,false,'הדלת הימנית התחתונה');

function dimensionChain(points,at,orientation,label) {
  const horizontal=orientation==='h',axis=horizontal?0:1;
  const project=p=>horizontal?[p[0],at]:[at,p[1]];
  const dim=(a,b)=>put({type:'dim',a,b,at,orientation,color:'dim'});
  selectTool('Linear','Dimensions','ממקמים מידה '+(horizontal?'אופקית':'אנכית')+' עבור '+label+'.','Specify first extension line origin');
  coord(points[0],'קובעים מאיפה מודדים','מקלידים את הנקודה הראשונה של '+label+'.',()=>{prompt='Specify second extension line origin';});
  coord(points[1],'קובעים עד איפה מודדים','מקלידים את הנקודה השנייה, על הפן או הקצה המסומן.',()=>{prompt='Specify dimension line location';});
  coord(project(mid(points[0],points[1])),'מציבים את קו המידה','הנקודה הזו קובעת באיזה מרחק מהקיר יופיע המספר.',()=>{prompt='Command:';return {recent:[dim(points[0],points[1])],note:'המידה המתקבלת היא '+Math.abs(points[1][axis]-points[0][axis])+' ס״מ.'};});
  if(points.length===2)return;
  selectTool('Continue','Dimensions','ממשיכים מאותה מידה. סוף כל קטע הוא תחילת הקטע הבא.','Specify second extension line origin');
  for(let i=2;i<points.length;i++){
    coord(points[i],'ממשיכים לקצה הבא','מקלידים את נקודת היעד הבאה בשרשרת '+label+'.',
      ()=>({recent:[dim(points[i-1],points[i])],note:'נוסף קטע של '+Math.abs(points[i][axis]-points[i-1][axis])+' ס״מ, באותו קו כמו המידה הקודמת.'}));
  }
  finish('לוחצים Esc כדי לצאת משרשרת המידות.');
}
chapter('מידות החוץ');
zoom([350,300],1020,900,'מחזירים את כל הדירה למסך ומשאירים שוליים מסביב למידות.');
layerStep('dim','dim');
frame('בוחרים סגנון מידות בתבנית','בתבנית הקורס בוחרים בלשונית Annotate את הסגנון my dim 1-50 ברשימת Dimension Style. בשרטוט חדש משתמשים בסגנון מידה מטרי. המספרים כאן בסנטימטרים.');
dimensionChain([[0,600],[700,600]],700,'h','הרוחב הכולל');
dimensionChain([0,100,220,500,600,700].map(x=>[x,600]),650,'h','הקיר העליון');
dimensionChain([0,260,350,700].map(x=>[x,0]),-50,'h','קיר הכניסה');
dimensionChain([[0,600],[0,0]],-100,'v','האורך הכולל');
dimensionChain([600,490,340,260,160,90,40,0].map(y=>[0,y]),-50,'v','הקיר השמאלי');
dimensionChain([600,460,300,150,50,0].map(y=>[700,y]),750,'v','הקיר הימני');
chapter('מידות הפנים ובדיקת התוכנית');
dimensionChain([[20,300],[200,300],[400,270],[410,270],[680,180]],350,'h','החלוקה לרוחב');
dimensionChain([[20,580],[20,300],[20,290],[20,130],[20,120],[20,20]],55,'v','החדרים משמאל');
dimensionChain([[190,580],[200,300],[200,270],[200,190],[200,110],[200,30],[190,20]],235,'v','הפתחים במחיצה השמאלית');
dimensionChain([[400,580],[400,270],[400,190],[400,160],[400,80],[400,20]],345,'v','הפתחים במחיצה המרכזית');
dimensionChain([[680,580],[680,180],[680,170],[680,20]],632,'v','החדרים מימין');
tool='';tab='Home';camera=overview;prompt='Command:';
frame('התוכנית הושלמה','בודקים חמש דלתות, שבעה חלונות ומעטפת של 700 × 600 ס״מ. בקיר הכניסה מחברים 260, 90 ו־350 ומקבלים 700. כדי לבדוק פעולה שוב אפשר לחזור אחורה או לבחור פרק.');
