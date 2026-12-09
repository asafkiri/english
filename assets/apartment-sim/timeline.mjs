import {fontChapter, fontSteps} from './font-steps.mjs';
// Each frame owns an immutable drawing snapshot. Revisiting a frame never replays a CAD edit.
export const frames = [];
export const chapters = [];
const landmarks=new Map();
function mark(id){landmarks.set(frames.length,id);}
export const overview = [350, 295, 1000, 870];
let drawing = new Map();
export const sourceName = '01.12';
export const templateName = 'טמפלט חשמל';
let documentName = sourceName, templateOpen = false;
let camera = overview, tool = '', prompt = 'Command:', section = '', layer = '0', popup = '', tab = 'Home';
let ink = 'wall', sequence = 0, dynamic = true, osnap = false;
let paletteOptionsOpen = false;
let requestScale = false, ortho = false, windowExercise = false;
const pair = p => p.join(',');
const mid = (a,b) => a.map((v,i) => (v+b[i])/2);
const line = (a,b,color=ink) => ({type:'line',a,b,color});
const rectangle = (a,b,color=ink) => ({type:'rect',a,b,color});
function put(shape, id='element-'+(++sequence)) { drawing.set(id,{...shape,id}); return id; }
let viewNote = '';
function frame(title, detail, extra={}) {
  if(viewNote){
    detail=viewNote+' '+detail;
    viewNote='';
  }
  const choosingBlock=['insertMenu','doors','windows'].includes(popup);
  const frameCamera=choosingBlock && !windowExercise?overview:camera;
  frames.push({landmark:landmarks.get(frames.length),title,detail,section,tool,prompt,layer,popup,tab,camera:frameCamera,dynamic,osnap,documentName,templateOpen,requestScale,ortho,windowExercise,paletteOptionsOpen,scene:[...drawing.values()],...extra});
}
function chapter(name,id) {
  camera=overview; section = name; chapters.push({name,id,at:frames.length, oldViewOffsets:[]});
  popup=''; tool=''; prompt='Command:';
}
function selectTool(name, group, detail, nextPrompt) {
  tool=name; tab=['Linear','Continue'].includes(name)?'Annotate':'Home'; popup=''; prompt=nextPrompt;
  const previous=frames.at(-1);
  if(previous?.endedCommand===name && previous.keys==='Enter' && previous.section===section){
    frame('מפעילים שוב את '+name+' ב־Enter','בשורת Command לוחצים Enter פעם נוספת. '+detail,{keys:'Enter'});
    return;
  }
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
  const endedCommand=tool;
  const key=['Line','Offset','Trim'].includes(tool)?'Enter':'Esc';
  tool=''; popup=''; prompt='Command:';
  frame('מסיימים את '+endedCommand+' ב־'+key,note,{keys:key,endedCommand});
}
function zoom(p,w,h,detail) {
  camera=[...p,w,h];
  foldViewStep(detail);
}
// Previous saves counted camera-only steps in the offset within each chapter.
function foldViewStep(detail) {
  const ch=chapters.at(-1);
  ch.oldViewOffsets.push(frames.length-ch.at+ch.oldViewOffsets.length);
  viewNote=detail;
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
function layerStep(next,color,items) {
  tool='Layers';tab='Home';popup='layers';prompt='Command:';
  frame('פותחים את רשימת השכבות','בלשונית Home, בקבוצת Layers, לוחצים על החץ שליד שם השכבה.'+(layer===next?' אם כבר מופיע '+next+', אפשר להמשיך ישירות להצבת הבלוק.':''),{mouse:'left',target:'tool'});
  layer=next;ink=color;popup='';
  frame('בוחרים שכבה עבור '+items,'בתרגיל הזה בוחרים '+next+' לפני הוספת '+items+'. שם השכבה הפעילה מופיע כעת בסרט העליון.',{mouse:'left',target:'layer',choice:next});
}
chapter('הכרת העמדה');
frame('מתחילים בשרטוט הקירות','בדוגמה שם קובץ העבודה הוא 01.12. אפשר לעבוד בקובץ בשם אחר. יחידת שרטוט אחת היא סנטימטר. בונים בו את הקירות והפתחים, ובהמשך נעתיק אותם לקובץ החשמל שבו מחכות השכבות והצורות המוכנות.');
frame('בוחרים Model בתחתית משמאל','לוחצים על לשונית Model שליד Layout1 ו־Layout2. כאן בונים את הדירה בגודל מלא.',{mouse:'left',target:'modeltab'});
tool='Home';frame('בוחרים בלשונית Home','לוחצים על Home בראש המסך. תחת Draw נמצאים כלי השרטוט, ותחת Modify נמצאים כלי העריכה.',{mouse:'left',target:'tool'});
dynamic=false;tool='';frame('בתרגיל הזה עובדים כשהקלט הדינמי כבוי','בודקים את Dynamic Input בשורת המצב. אם הוא כחול לוחצים F12 פעם אחת. בהדגמה מקלידים בשורת הפקודות, שבה זוג מספרים בלי @ נמדד מראשית הצירים הנוכחית. עובדים במקלדת באנגלית.',{keys:'F12',target:'status'});
frame('מאתרים את שורת הפקודה','בתחתית המסך מופיעה המילה Command. כאן רואים מה התוכנה מבקשת. אם השורה מוסתרת במחשב, Ctrl+9 מחזיר אותה. בכל צעד הקלדה מחכים ל־Enter בצעד הבא.');
chapter('מעטפת הדירה','shell');
frame('מזהים את שכבת העבודה','בשרטוט ההתחלתי עובדים בשכבה 0. בקובץ החשמל יהיו זמינות גם השכבות המוכנות של הקורס.');
rect([0,0],[700,600],'מלבן המעטפת','outer',true);
foldViewStep('אם המלבן קטן מדי או שחלקו מחוץ למסך, לחצו פעמיים על הגלגלת כדי להציג את השרטוט כולו.');
selectTool('Offset','Modify','יוצרים פן מקביל למעטפת, במרחק קבוע.','Specify offset distance');
input(20,'מקלידים את עובי קיר החוץ','עובי הקיר בתרגיל הוא 20 ס״מ.',()=>{prompt='Select object to offset';});
click([350,600],'בוחרים את המלבן החיצוני','לוחצים על הקו העליון של המלבן.',()=>{prompt='Specify point on side to offset';},{selected:['outer']});
click([350,520],'לוחצים בתוך המלבן','הלחיצה בתוך הדירה קובעת לאיזה צד ייווצר הקו המקביל.',()=>{put(rectangle([20,20],[680,580]),'inner');prompt='Select object to offset';},{recent:['inner']});
finish();
selectTool('Explode','Modify','מפרידים את צלעות שני המלבנים כדי לפתוח בכל פן קטע מדויק.','Select objects');
click([350,600],'בוחרים את המעטפת החיצונית','לחיצה אחת על קו החוץ בוחרת את המלבן כולו.',null,{selected:['outer']});
click([350,580],'מוסיפים את המלבן הפנימי','לוחצים על הפן הפנימי ליד מרכז הקיר העליון.',null,{selected:['outer','inner']});
sides('outer',[0,0],[700,600]);
const [bottomFace,rightFace,topFace,leftFace]=sides('inner',[20,20],[680,580]);prompt='Command:';
frame('מאשרים את הבחירה','לוחצים Enter. כעת אפשר לבחור כל קו בנפרד, גם אם המלבנים עדיין נראים שלמים.',{keys:'Enter'});

export const openings=[
  ['כניסה','bottom',260,350],['החלון העליון משמאל','top',100,220],['החלון העליון מימין','top',500,600],
  ['החלון העליון בקיר שמאל','left',340,490],['החלון האמצעי בקיר שמאל','left',160,260],['החלון התחתון בקיר שמאל','left',40,90],
  ['החלון העליון בקיר ימין','right',300,460],['החלון התחתון בקיר ימין','right',50,150]
];
const wallPoint=(side,t,depth)=>({bottom:[t,depth],top:[t,600-depth],left:[depth,t],right:[700-depth,t]})[side];
function trimFace(a,b,label,detail='לוחצים על הקטע הכתום שבין שני קווי העזר.') {
  const axis=a[0]===b[0]?1:0, other=1-axis;
  const segment=[...drawing.values()].find(s=>s.type==='line' && s.a[other]===a[other] && s.b[other]===a[other] && s.a[axis]<=a[axis] && s.b[axis]>=b[axis]);
  if(!segment)throw Error('Missing wall segment '+pair(a));
  click(mid(a,b),'לוחצים בין הגבולות על '+label,detail,()=>{
    drawing.delete(segment.id);
    if(segment.a[axis]<a[axis])put(line(segment.a,a));
    if(b[axis]<segment.b[axis])put(line(b,segment.b));
  },{cut:line(a,b)});
}
function cutOpening([name,side,start,end],innerX) {
  mark('cut-'+(innerX??side)+'-'+start);
  const inside=innerX!==undefined,thickness=inside?10:20;
  const pt=(v,d)=>inside?[innerX+d,v]:wallPoint(side,v,d),width=end-start;
  camera=overview;
  const origin=inside?20:0,base=pt(origin,0),first=pt(start,0),across=pt(start,thickness);
  const horizontal=side==='bottom'||side==='top';
  const along=horizontal?'ימינה':'למעלה';
  const inward=inside||side==='left'?'ימינה':side==='right'?'שמאלה':side==='top'?'למטה':'למעלה';
  const corner=inside?'הקצה התחתון של הפן השמאלי של המחיצה':({
    bottom:'הפינה החיצונית השמאלית התחתונה',top:'הפינה החיצונית השמאלית העליונה',
    left:'הפינה החיצונית השמאלית התחתונה',right:'הפינה החיצונית הימנית התחתונה'
  })[side];
  const distance=start-origin;
  const measure='מתחילים מן '+corner+' ומודדים '+distance+' ס״מ '+along+'. רוחב הפתח '+width+' ס״מ.';
  selectTool('Line','Draw','מסמנים את '+name+'. '+measure,'Specify first point');
  popup='from';frame('פותחים את תפריט ההצמדות הזמניות','מחזיקים Shift ולוחצים לחיצה ימנית באזור השרטוט.',{keys:'Shift',mouse:'right',point:base});
  frame('בוחרים From','האפשרות From מאפשרת למדוד מנקודה קיימת לפני שמתחילים לשרטט.',{choice:'From',mouse:'left'});
  popup='';
  click(base,'בוחרים נקודת מוצא למדידה',corner+' היא נקודת המוצא. לוחצים כשמופיע ריבוע Endpoint.',()=>{prompt='of <Offset>';},{snap:true});
  input(distance,'מכוונים '+along+' ומקלידים '+distance,'מזיזים את העכבר '+along+' עם Ortho פעיל ומקלידים את המרחק. הקו המקווקו מראה את המדידה.',()=>{
    prompt='Specify next point';return {note:'נקודת ההתחלה נקבעה על שפת הקיר. כעת מעבירים קו דרך עובי הקיר.'};
  },{point:first,guide:line(base,first)});
  zoom(pt((start+end)/2,thickness/2),Math.max(230,width+150),Math.max(160,width+65),'מתקרבים לאזור הפתח.');
  let guide;
  input(thickness,'מעבירים קו דרך עובי הקיר','מכוונים '+inward+' ומקלידים '+thickness+' ס״מ, עובי הקיר.',()=>{
    guide=put(line(first,across));return {recent:[guide],note:'הקו מגיע עד הפן השני של הקיר.'};
  },{point:across,guide:line(first,across)});
  finish();
  selectTool('Offset','Modify','יוצרים את הצד השני של הפתח במרחק רוחב הפתח.','Specify offset distance');
  input(width,'מקלידים את רוחב הפתח','רוחב '+name+' הוא '+width+' ס״מ.',()=>{prompt='Select object to offset';});
  click(mid(first,across),'בוחרים את הקו הקצר','לוחצים באמצע הקו החוצה את עובי הקיר.',()=>{prompt='Specify point on side to offset';},{selected:[guide]});
  const second=pt(end,0),opposite=pt(end,thickness);
  const copy=put(line(second,opposite));
  click(mid(second,opposite),'בוחרים את צד ההעתקה','לוחצים '+(horizontal?'מימין לקו':'מעל לקו')+'. שני הקווים הקצרים מסמנים את גבולות הפתח.',()=>{prompt='Select object to offset';},{recent:[copy]});
  finish();
  selectTool('Trim','Modify','במצב Quick לוחצים בין שני קווי העזר על כל אחד משני פני הקיר. במצב Standard מאשרים את כל גבולות החיתוך ב־Enter.','Select object to trim');
  trimFace(pt(start,0),pt(end,0),'הפן החיצוני');
  trimFace(pt(start,thickness),pt(end,thickness),'הפן הפנימי');
  camera=overview;
  finish('יוצאים מ־Trim. רואים פתח פנוי עם דופן קצרה בכל צד.');
}
chapter('מחיצות הפנים','partitions');
zoom([350,300],900,740,'אם קשה להבחין בין שני קווי הקיר, גללו קדימה מעל הקיר הימני.');
function offsetFace(sourceId,delta,description,side){
  const source=drawing.get(sourceId),distance=Math.abs(delta[0]||delta[1]);
  const shift=p=>[p[0]+delta[0],p[1]+delta[1]];
  selectTool('Offset','Modify',description,'Specify offset distance');
  input(distance,'מקלידים '+distance+' ס״מ',description,()=>{prompt='Select object to offset';});
  const center=mid(source.a,source.b);
  click(center,'בוחרים את הקו שממנו מודדים',description,()=>{prompt='Specify point on side to offset';},{selected:[sourceId]});
  const id=put(line(shift(source.a),shift(source.b)));
  click(shift(center),'לוחצים '+side+' לקו','הלחיצה קובעת את הצד. הקו החדש מופיע במרחק '+distance+' ס״מ מהקו שבחרנו.',()=>{prompt='Select object to offset';},{recent:[id]});
  finish();
  return id;
}
function partition(source,placement,side,thickness,thicknessSide,description){
  const first=offsetFace(source,placement,description,side);
  const second=offsetFace(first,thickness,'כעת בוחרים את קו המחיצה החדש כדי להוסיף עובי של 10 ס״מ.',thicknessSide);
  return [first,second];
}
const central=partition(rightFace,[-270,0],'משמאל',[-10,0],'משמאל','בוחרים את הפן הפנימי של קיר החוץ הימני. ממנו מודדים 270 ס״מ שמאלה עד למחיצה המרכזית.');
mark('partition-right');
const right=partition(topFace,[0,-400],'מתחת',[0,-10],'מתחת','מודדים מהפן הפנימי העליון 400 ס״מ למטה עד למחיצה הימנית.');
mark('partition-left');
const left=partition(leftFace,[180,0],'מימין',[-10,0],'משמאל','מודדים מהפן הפנימי השמאלי 180 ס״מ ימינה עד למחיצה.');
mark('partition-upper');
const upper=partition(topFace,[0,-280],'מתחת',[0,-10],'מתחת','מודדים מהפן הפנימי העליון 280 ס״מ למטה עד למחיצה השמאלית העליונה.');
mark('partition-lower');
const lower=partition(bottomFace,[0,100],'מעל',[0,10],'מעל','מודדים מהפן הפנימי התחתון 100 ס״מ למעלה עד למחיצה השמאלית התחתונה.');
function trimPartition(ids,boundaryId,keepStart,boundaryName,boundaryPick,bookmark){
  const boundary=drawing.get(boundaryId);
  const axis=boundary.a[0]===boundary.b[0]?0:1;
  selectTool('Trim','Modify','מקצרים את שני פני המחיצה עד לקיר שאליו היא מתחברת.','Select object to trim or [cuTting edges]');
  input('T','בוחרים את גבול החיתוך','באפשרויות Trim בוחרים Cutting edges כדי לקבוע איזה קיר יעצור את החיתוך.',()=>{prompt='Select cutting edges';});
  click(boundaryPick,'בוחרים את גבול החיתוך','לוחצים על '+boundaryName+'. שני קווי המחיצה יתקצרו עד לקו הזה.',null,{selected:[boundaryId]});
  prompt='Select object to trim';
  frame('מאשרים את הגבול','לוחצים Enter. כעת בוחרים את החלק הבולט בכל אחד משני פני המחיצה.',{keys:'Enter',selected:[boundaryId]});
  for(const id of ids){
    const face=drawing.get(id),cut=[...face.a];
    cut[axis]=boundary.a[axis];
    const tail=keepStart?face.b:face.a;
    // Keep the pick in the adjoining room, past the wall thickness and near the chosen edge.
    const pick=[...cut];
    pick[axis]+=Math.sign(tail[axis]-cut[axis])*Math.min(32,Math.abs(tail[axis]-cut[axis])/2);
    const otherFace=drawing.get(ids.find(other=>other!==id));
    const faceName=axis===0
      ? (face.a[1]>otherFace.a[1]?'הקו האופקי העליון':'הקו האופקי התחתון')
      : (face.a[0]>otherFace.a[0]?'הקו האנכי הימני':'הקו האנכי השמאלי');
    const side=axis===0?(keepStart?'מימין':'משמאל'):(keepStart?'מעל':'מתחת');
    const detail='מאתרים את '+boundaryName+'. לוחצים על '+faceName+' מעט '+side+' לגבול, במקום המסומן בכתום. החלק שבירוק נשאר.';
    click(pick,'מקצרים את '+faceName,detail,()=>{
      drawing.set(id,{...face,a:keepStart?face.a:cut,b:keepStart?cut:face.b});
    },{recent:[id],cut:line(tail,cut),bookmark:id===ids[0]?bookmark:undefined});
  }
  finish();
}
trimPartition(right,central[0],false,'הקו הימני של המחיצה האנכית המרכזית',[410,230]);
trimPartition(left,upper[0],true,'הקו העליון של המחיצה האופקית שמעל החדר הקטן משמאל',[150,300]);
trimPartition(upper,left[0],true,'הקו הימני של המחיצה האנכית הקצרה בצד שמאל של הדירה',[200,240]);
trimPartition(lower,left[1],true,'הקו השמאלי של המחיצה האנכית הקצרה בצד שמאל של הדירה',[190,166],'lower-partition-trim');
// At each junction the adjoining partition faces bound the short piece being removed.
selectTool('Trim','Modify','במצב Quick לוחצים על קטעי הקיר הקצרים שסוגרים את מפגשי המחיצות. מגדילים כל חיבור לפני החיתוך.','Select object to trim');
export const firstJunctionCut=frames.length;
for(const [a,b,location] of [
  [[190,290],[200,290],'בפינה הימנית העליונה של החדר הקטן משמאל, על הקו האופקי התחתון'],
  [[190,290],[190,300],'באותה פינה של החדר הקטן משמאל, על הקו האנכי השמאלי'],
  [[190,120],[190,130],'בקצה הימני של המחיצה האופקית השמאלית התחתונה, על הקו האנכי השמאלי'],
  [[410,170],[410,180],'במפגש המחיצה הימנית עם המחיצה המרכזית, על הקו האנכי הימני של המחיצה המרכזית'],
  [[20,120],[20,130],'בקצה השמאלי של המחיצה האופקית התחתונה, על הפן הפנימי של קיר החוץ'],
  [[20,290],[20,300],'בקצה השמאלי של המחיצה האופקית העליונה, על הפן הפנימי של קיר החוץ'],
  [[680,170],[680,180],'בקצה הימני של המחיצה האופקית הימנית, על הפן הפנימי של קיר החוץ'],
  [[190,20],[200,20],'בתחתית המחיצה האנכית השמאלית, על הפן הפנימי של קיר החוץ התחתון'],
  [[400,20],[410,20],'בתחתית המחיצה המרכזית, על הפן הפנימי של קיר החוץ התחתון'],
  [[400,580],[410,580],'בראש המחיצה המרכזית, על הפן הפנימי של קיר החוץ העליון']
]){
  zoom(mid(a,b),140,110,location+'.');
  trimFace(a,b,'הקו שבתוך החיבור','לוחצים באמצע הקטע הכתום. החיתוך פותח את המפגש בין שני הקירות.');
}
camera=overview;
finish('החיבורים בין הקירות פתוחים לאורך עובי המחיצה.');

chapter('פתח הכניסה','openings');
osnap=true;tool='Object Snap';
frame('מפעילים Object Snap','בשורת המצב למטה לוחצים על Object Snap אם הוא כבוי. כשהוא פעיל הכפתור כחול.',{target:'status',mouse:'left'});
popup='osnap';frame('פותחים את אפשרויות ההצמדה','לוחצים על החץ הזעיר הסמוך לסמל Object Snap בשורה התחתונה.',{target:'status',mouse:'left'});
frame('בודקים ש־Endpoint מסומן','מחפשים ✓ ליד Endpoint בשורה הראשונה. אם חסר סימון, לוחצים פעם אחת. אם כבר מסומן, סוגרים את התפריט בלחיצה מחוץ לו.',{choice:'Endpoint',mouse:'move'});
popup='';tool='';prompt='Command:';
ortho=true;
frame('מוודאים ש־Ortho פעיל','כדי למדוד בקו ישר, בודקים את סמל הזווית בשורת המצב. אם הוא כבוי, לוחצים F8.',{keys:'F8',target:'status'});
cutOpening(openings[0]);
for(const [name,which] of [['פתחים בקיר העליון',[1,2]],['פתחים בקיר השמאלי',[3,4,5]],['פתחים בקיר הימני',[6,7]]]) {
  chapter(name);for(const i of which) cutOpening(openings[i]);
}
chapter('פתחים לדלתות הפנים');
for(const [label,x,y] of [
  ['הדלת התחתונה משמאל',190,30],['הדלת העליונה משמאל',190,190],
  ['הדלת העליונה במחיצה המרכזית',400,190],['הדלת התחתונה במחיצה המרכזית',400,80]
])cutOpening([label,'partition',y,y+80],x);

export const doorNames=['door 100 l','door 100 r','door 70 l','door 80 l','door 80 r','door 90 l','door 90 r','door 70 r'];
export const windowNames=[100,150,200,250,50].map(w=>'win '+w);
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
function orient([x,y],angle){
  if(angle===90)return [-y,x];
  if(angle===-90)return [y,-x];
  return [x,y];
}
function blockPalette(family,first=false){
  const panel=family==='door'?'doors':'windows';
  selectTool('Insert','Block','לוחצים על החץ שמתחת לסמל Insert.','Command:');
  popup='insertMenu';
  frame('פותחים את חלונית הבלוקים','בתפריט שנפתח מתחת ל־Insert אפשר לגלול בין אריחי הדלתות והחלונות. בתרגיל נשתמש באפשרויות ההצבה שבחלונית Blocks. כדי לפתוח אותה לוחצים למטה על Recent Blocks…',{mouse:'left',choice:'Recent Blocks…',bookmark:family==='window'&&first?'insert-gallery':undefined});
  popup=panel;
  frame('עוברים לבלוקים שבשרטוט','בצד שמאל של חלונית Blocks לוחצים על הלשונית האנכית Current Drawing. ברשימה אחת מופיעים הסמלים, הדלתות והחלונות שהוגדרו בקובץ הפתוח.',{mouse:'left',choice:'Current Drawing',bookmark:family==='window'&&first?'current-drawing-blocks':undefined});
  if(first){
    const window=family==='window';
    const locate=window?'גוללים בתוך רשימת האריחים, מעבר לדלתות, עד לשורת החלונות שמתחילים ב־win.':'גוללים עד לאריחים עם כנף וקשת. ליד כל דלת רשומים הרוחב וצד הפתיחה.';
    const opening=!paletteOptionsOpen;
    paletteOptionsOpen=true;
    frame(opening?'פותחים את אפשרויות ההצבה':'מאתרים את הדלתות ברשימה',locate+(opening?' בתחתית החלונית לוחצים על הפס Options כדי לפרוש את ההגדרות.':' מתחת לאריחים רואים את ההגדרות שב־Options.'),{paletteFocus:window?'win 100':'door 80 l',...(opening?{mouse:'left',choice:'Options'}:{})});
    frame('בודקים את נקודת ההכנסה','בשורה הראשונה מתחת ל־Options בודקים שיש סימן ✓ ליד Insertion Point. אם התיבה ריקה, לוחצים עליה. כך בוחרים בשרטוט את נקודת ההצבה.',{mouse:'left',choice:'Insertion Point',paletteFocus:window?'win 100':'door 80 l'});
    if(family==='door')frame('בודקים שהמקדם הוא 1','כשהיחידות של הבלוק ושל התוכנית תואמות, משאירים את ערכי X, Y ו־Z על 1 ואת בקשת המקדם בזמן ההצבה כבויה. כך נשמר הגודל המקורי.',{choice:'Scale'});
    frame('מפעילים בחירת זווית בזמן ההצבה','מסמנים Rotation אם הוא כבוי. אחרי הלחיצה על נקודת ההצבה תופיע בקשה לזווית. להדגמה של פריט אחד בכל פעם משאירים Repeat Placement כבוי.',{mouse:'left',choice:'Rotation'});
  }
}
function pickBlock(name,panel,detail){
  popup=panel;prompt='Select block';
  frame('בוחרים '+(name==='door 70 r'?'doot 70 r':name),detail,{choice:name,mouse:'left'});
  popup='';prompt='Specify insertion point';
}
function insertAt(anchor,angle,makeShapes,detail,report,scaleX=1){
  click(anchor,'מצמידים את נקודת הבסיס לקצה הפתח',detail,()=>{prompt=scaleX===1?'Specify rotation angle':'Specify X scale factor';},{snap:true,preview:makeShapes(0,1)});
  if(scaleX!==1){
    input(scaleX,'מזינים את המקדם לאורך החלון','מחלקים את רוחב הפתח ברוחב הבלוק. 120 חלקי 100 שווה 1.2. מקלידים 1.2 בשדה X.',()=>{
      prompt='Specify Y scale factor';return {preview:makeShapes(0,scaleX),note:'התצוגה המקדימה מתארכת לאורך החלון. כעת קובעים מה יקרה לעומק.'};
    },{point:anchor,preview:makeShapes(0,1)});
    input(1,'משאירים את העומק המקורי','מקלידים 1 עבור Y. אילו השתמשנו גם כאן במקדם 1.2, עומק של 20 ס״מ היה גדל ל־24 ס״מ.',()=>{
      prompt='Specify rotation angle';return {note:'עומק החלון נשאר 20 ס״מ. כעת קובעים את זווית ההצבה.'};
    },{point:anchor,preview:makeShapes(0,scaleX)});
  }
  const angleText=angle===0?'מקלידים 0 כדי לשמור על הכיוון שמוצג בתצוגה המקדימה.':
    angle===90?'מקלידים 90 לרבע סיבוב נגד כיוון השעון סביב הפינה שסומנה.':'מקלידים מינוס 90 לרבע סיבוב עם כיוון השעון סביב הפינה שסומנה.';
  let ids;
  input(angle,'מקלידים את זווית ההצבה',angleText,()=>{
    ids=makeShapes(angle).map(s=>put(s));prompt='Command:';
    return {preview:[],recent:ids,note:report,...(angle?{motion:{type:'rotate',angle,origin:anchor}}:{})};
  },{point:anchor,preview:makeShapes(0)});
  return ids;
}
function measure(a,b,what,note){
  tool='Utilities';tab='Home';popup='utilities';prompt='Command:';
  frame('פותחים את Utilities ואת החץ של Measure','בלשונית Home פותחים את Utilities, בין Groups ל־Clipboard. בחלונית שנפתחת לוחצים על החץ הקטן שמתחת ל־Measure.',{choice:'Measure',mouse:'left',bookmark:frames.some(f=>f.bookmark==='measure-distance')?undefined:'measure-distance'});
  popup='measure';
  frame('בוחרים Distance','ברשימה שמתחת ל־Measure בוחרים Distance, השורה השנייה מתחת ל־Quick. הסמל הוא סרגל שמעליו חץ דו־כיווני.',{choice:'Distance',mouse:'left'});
  popup='';prompt='Specify first point';
  click(a,'לוחצים על הקצה הראשון',what,()=>{prompt='Specify second point';},{snap:true});
  const value=Math.hypot(b[0]-a[0],b[1]-a[1]);
  click(b,'לוחצים על הקצה שמולו',note,()=>{prompt='Distance = '+value.toFixed(4);},{snap:true,guide:line(a,b)});
  finish('לוחצים Esc כדי לחזור לשרטוט.');
}

chapter('העברת הקירות לטמפלט חשמל');
camera=overview;
const wallsToCopy=[...drawing.values()];
const wallIds=wallsToCopy.map(s=>s.id);
frame('מזהים את שרטוט המקור','בלשונית 01.12 רואים את הקירות ואת הפתחים שסיימנו. נפתח לצדה את קובץ החשמל מהכונן המשותף. הוא מכיל את השכבות ואת הגדרות הבלוקים.');
tool='Open';
frame('פותחים את בורר הקבצים','לוחצים על סמל התיקייה הפתוחה בסרגל העליון. אפשר גם להקיש Ctrl+O.',{mouse:'left',target:'tool'});
tool=''; popup='thisPC'; prompt='Select File';
frame('מאתרים את טמפלט החשמל','במכללה לוחצים פעמיים על ״מחשב זה״ (This PC) כדי להגיע לכונן הקורס. אם הטמפלט מופיע כבר בשולחן העבודה, בוחרים אותו ולוחצים Open. ממשיכים בהדמיה עד לזיהוי לשונית היעד.',{mouse:'double-left',choice:'מחשב זה'});
popup='drives';
frame('נכנסים לכונן המשותף','פותחים את Shared (Y:), כונן הקורס בכיתה. במחשב אחר פותחים את התיקייה שבה שמור קובץ הקורס.',{mouse:'double-left',choice:'Shared (Y:)'});
popup='shared';
frame('פותחים את תיקיית הקורס','לוחצים פעמיים על התיקייה שבה נשמר שרטוט החשמל. בהדמיה היא מסומנת „תיקיית הקורס”.',{mouse:'double-left',choice:'תיקיית הקורס'});
popup='courseFiles';
frame('מסמנים את קובץ החשמל','בוחרים טמפלט חשמל.dwg. זה קובץ שרטוט שנפתח בלשונית נוספת.',{mouse:'left',choice:'טמפלט חשמל.dwg'});
frame('לוחצים Open','לוחצים על Open כדי לפתוח את הקובץ לצד שרטוט הקירות.',{mouse:'left',choice:'Open'});
popup='';prompt='Command:';templateOpen=true;documentName=templateName;
frame('מזהים את לשונית היעד','טמפלט חשמל היא עכשיו הלשונית הפעילה. אזור ההדבקה פנוי. הקירות עדיין נמצאים בשרטוט המקור.',{scene:[]});
documentName=sourceName;
frame('חוזרים ללשונית 01.12','לוחצים על שם שרטוט המקור מעל שטח העבודה. רואים שוב את תוכנית הקירות.',{mouse:'left',target:'document'});
frame('בוחרים את הקירות','בהדמיה אלה כל העצמים בשרטוט המקור, ולכן אפשר ללחוץ Ctrl+A. הריבועים הכחולים מסמנים את הקווים שנבחרו. אם יש בשרטוט פריטים נוספים, מסמנים רק את קווי הקירות.',{keys:'Ctrl+A',selected:wallIds,grips:true});
prompt='COPYCLIP';
frame('מעתיקים את הבחירה','מחזיקים Ctrl ולוחצים C. העתק של הקירות נמצא כעת בלוח ההעתקה. הקירות המקוריים נשארים בלשונית 01.12.',{keys:'Ctrl+C',selected:wallIds,grips:true});
documentName=templateName;prompt='Command:';
frame('עוברים ללשונית טמפלט חשמל','לוחצים על שם שרטוט היעד. כעת ההדבקה תתבצע בקובץ החשמל.',{mouse:'left',target:'document',scene:[]});
frame('בוחרים Model בשרטוט היעד','מוודאים שלשונית Model פעילה בתחתית המסך. כאן מציבים את הקירות בגודל מלא.',{mouse:'left',target:'modeltab',scene:[]});
mark('paste-walls');
prompt='PASTECLIP Specify insertion point:';
frame('מדביקים וממתינים לנקודת הצבה','מחזיקים Ctrl ולוחצים V. קווי הקירות מוצגים בתצוגה מקדימה ונעים עם הסמן עד לבחירת נקודה.',{keys:'Ctrl+V',scene:[],preview:wallsToCopy,point:[0,0]});
prompt='Command:';
click([0,0],'לוחצים ומציבים את הקירות','לוחצים בנקודת ההצבה. בהדמיה מציבים את הפינה השמאלית התחתונה בראשית הצירים כדי לשמור על הקואורדינטות בתרגיל. הקירות מופיעים כעת בשרטוט החשמל.',null,{recent:wallIds});
selectTool('Layer Properties','Layers','בודקים אילו שכבות כבר מוגדרות בשרטוט החשמל.','Command:');
popup='manager';
frame('מאתרים את PLAN ברשימת השכבות','בעמודת Name מחפשים את PLAN, ליד תחתית הרשימה. בתרגיל הזה נשייך אליה את קווי התוכנית. הסימון ליד 0 מציין שזו כרגע השכבה הפעילה. בשלב הזה רק מסתכלים.',{bookmark:'template-layers'});
frame('סוגרים את מנהל השכבות','לוחצים על × בפינה השמאלית העליונה של מנהל השכבות וחוזרים לשרטוט כדי לבחור את הקירות שהודבקו.',{mouse:'left',choice:'×'});
popup='';tool='';
frame('בוחרים את הקירות שהודבקו','ב־Model הריק שהודגם, Ctrl+A מסמן את הקירות שהודבקו. אם כבר יש עצמים נוספים, מסמנים רק את הקירות בחלון בחירה. בהמשך משייכים את הבחירה לשכבת הקירות מתוך רשימת השכבות של קובץ החשמל.',{keys:'Ctrl+A',selected:wallIds,grips:true});
tool='Layers';popup='layers';
frame('פותחים את רשימת השכבות','כשהקירות מסומנים לוחצים על החץ של רשימת השכבות בלשונית Home.',{mouse:'left',target:'tool',selected:wallIds});
popup='';layer='PLAN';
frame('משייכים את הבחירה לשכבת הקירות','לוחצים על PLAN ברשימה. כיוון שקווי הקירות מסומנים, הם עוברים לשכבה הזו. אם בתרגיל שלכם הוגדרה שכבה אחרת לקירות, בוחרים אותה.',{mouse:'left',target:'layer',choice:'PLAN',selected:wallIds,bookmark:'assign-walls'});
tool='';layer='0';
frame('מבטלים את סימון הקירות','לוחצים Esc. הקירות הועברו, ואפשר להציב בפתחים דלתות וחלונות מתוך Current Drawing Blocks. בעת השמירה בוחרים Save As ושם עבודה חדש כדי לשמור גם את קובץ הקורס המקורי.',{keys:'Esc'});
chapter('בחירת חלונות מוכנים והצבתם');

layerStep('PLAN','window','החלונות');
for(const [i,[name,side,start,end]] of openings.slice(1).entries()){
  mark('insert-'+side+'-'+start);
  const width=end-start,angle=side==='top'?0:90;
  const anchor=wallPoint(side,start,side==='right'?0:20);
  const at=(distance,depth,rotation=angle)=>plus(anchor,orient([distance,depth],rotation));
  const model=(length,rotation,scaleX=1)=>[
    ...[0,6,14,20].map(depth=>line(at(0,depth,rotation),at(length*scaleX,depth,rotation),'window')),
    ...[0,3,length-3,length].map(x=>line(at(x*scaleX,0,rotation),at(x*scaleX,20,rotation),'window'))
  ];
  const source=width===120?100:width===160?150:width;
  zoom(at(width/2,10),Math.max(340,width+155),Math.max(265,width+100),'מאתרים את '+name+'. לפי מידת הפתח דרוש חלון ברוחב '+width+' ס״מ.');
  blockPalette('window',i===0);
  const scaleX=width===120?width/source:1;
  if(scaleX!==1){
    requestScale=true;
    frame('מבקשים קנה מידה בזמן ההצבה','תחת Options מסמנים את התיבה בשורה השנייה. אם בתפריט שלידה כתוב Uniform Scale, פותחים את החץ ובוחרים Scale. כשהתיבה מסומנת וכבר כתוב Scale, ממשיכים לבחירת החלון.',{mouse:'left',choice:'Scale',bookmark:'window-scale-mode'});
  }else if(requestScale){
    requestScale=false;
    frame('מחזירים את מקדמי ההכנסה ל־1','לפני החלון הבא מכבים את הבקשה Scale ומוודאים שערכי X, Y ו־Z הם 1. החלון הבא מתאים לפתח במידתו המקורית.',{mouse:'left',choice:'Scale'});
  }
  pickBlock('win '+source,'windows',source===width?'לוחצים על האריח עם שני הפרופילים המקבילים. רוחב הבלוק תואם לפתח.':
    'בפתח הזה דרוש רוחב '+width+'. אם קיים אצלכם בלוק במידה הזאת אפשר לבחור בו ישירות. כאן נדגים התאמה של חלון '+source+' שמופיע ברשימה המצולמת.');
  const ids=insertAt(anchor,angle,(r,factor=scaleX)=>model(source,r,factor),'בחלון המודגם נקודת הבסיס היא הפינה השמאלית התחתונה של הבלוק. לוחצים כשהריבוע הירוק מופיע בקצה הקיר המסומן.',
    (source===width||scaleX!==1)?'כל החלון הוצב בבת אחת. שני הקצוות נוגעים בדפנות הפתח.':'רואים חלון של '+source+' ס״מ. נותר רווח של '+(width-source)+' ס״מ בקצה הרחוק.',scaleX);
  if(source!==width && scaleX===1){
    selectTool('Explode','Modify','מפרקים את המופע הזה כדי להתאים את רוחבו. הגדרת החלון המקורית נשמרת ברשימה.','Select objects');
    click(at(source/2,6),'בוחרים את החלון','לוחצים על אחד הפרופילים. כל החלון מודגש.',null,{selected:ids});
    prompt='Command:';frame('מאשרים את הפירוק','לוחצים Enter. מעכשיו אפשר לבחור כל פרופיל בנפרד.',{keys:'Enter'});
    mark('extend-160');
    selectTool('Stretch','Modify','מותחים רק את הקצה הרחוק עד לדופן השנייה של הפתח.','Select objects');
    const endPoint=at(source,0),farCorner=at(source,20);
    const first=[Math.max(endPoint[0],farCorner[0])+9,Math.max(endPoint[1],farCorner[1])+9];
    const other=[Math.min(endPoint[0],farCorner[0])-9,Math.min(endPoint[1],farCorner[1])-9];
    click(first,'מתחילים מסגרת בחירה מימין לקצה','לוחצים בשטח הריק מעל הקצה ומימינו.',()=>{prompt='Specify opposite corner';});
    const selected=[...ids.slice(0,4),...ids.slice(-2)];
    click(other,'סוגרים את הבחירה משמאל','לוחצים משמאל ולמטה. מסגרת הבחירה הירוקה חוצה את ארבעת הפרופילים ומקיפה את הניצב שבקצה הרחוק.',()=>{prompt='Select objects';},{crossing:[first,other],selected});
    prompt='Specify base point';frame('מאשרים את בחירת הקצה','לוחצים Enter. בודקים שהקצה הקרוב של החלון נשאר מחוץ לבחירה.',{keys:'Enter',selected});
    click(endPoint,'לוחצים על קצה החלון הקיים','כשמופיע Endpoint לוחצים על פינת הפרופיל. ממנה נמדדת ההארכה.',()=>{prompt='Specify second point';},{snap:true});
    click(at(width,0),'נצמדים לפינה המתאימה בקיר','מעבירים את הסמן לאורך הפרופיל אל דופן הפתח, ולוחצים בריבוע הירוק. כעת רוחב החלון '+width+' ס״מ.',()=>{
      model(width,angle).forEach((s,i)=>drawing.set(ids[i],{...s,id:ids[i]}));prompt='Command:';
    },{snap:true,recent:selected});
  }
  if(i===0)measure(anchor,at(width,0),'מצמידים את Endpoint לפינה שממנה הצבנו את החלון.','לוחצים על הפינה הרחוקה לאורך אותו פרופיל. הצג צריך להראות '+width+' יחידות, כלומר '+width+' ס״מ בתוכנית.');
}

// The 80 cm block is made from a spare instance in the lesson, outside the seven apartment openings.
function modelWindowWidth(width){
  return [
    ...[0,6,14,20].map(y=>line([0,y],[width,y],'window')),
    ...[0,3,width-3,width].map(x=>line([x,0],[x,20],'window'))
  ];
}
function windowBlock(width,name){
  return {type:'block',name,a:[0,0],b:[width,20],color:'window',parts:modelWindowWidth(width)};
}
function shortenWindow(){
  chapter('קיצור חלון ושמירת בלוק חדש','window-80');
  const plan=drawing;
  drawing=new Map();
  windowExercise=true;
  camera=[60,10,235,140];
  const original=put(windowBlock(120,'win 120'));
  frame('מתחילים עם חלון פנוי ברוחב 120 ס״מ','זהו תרגיל החלון מהשיעור. עובדים על מופע פנוי, מחוץ לפתחי הדירה. מקצרים את צד ימין ליצירת חלון ברוחב 80 ס״מ.');
  selectTool('Explode','Modify','מפרקים את מופע החלון כדי לבחור את קצות הפרופילים בנפרד.','Select objects');
  click([60,6],'בוחרים את מופע החלון','לוחצים על פרופיל אחד. כל הבלוק מסומן יחד.',null,{selected:[original]});
  drawing.delete(original);
  const parts=modelWindowWidth(120).map(part=>put(part));
  prompt='Command:';
  frame('מאשרים את הפירוק','לוחצים Enter. צורת החלון נשארת במקומה, וכעת כל פרופיל ניתן לבחירה בנפרד.',{keys:'Enter'});
  selectTool('Stretch','Modify','בוחרים את הקצה הימני באמצעות חלון בחירה חוצה.','Select objects');
  const first=[129,28],other=[111,-7],right=[...parts.slice(0,4),...parts.slice(-2)];
  click(first,'מתחילים מימין לחלון','לוחצים בשטח הריק מעל הקצה הימני ומימינו.',()=>{prompt='Specify opposite corner';});
  click(other,'גוררים את המסגרת שמאלה ולוחצים','המסגרת הירוקה חוצה את ארבעת הפרופילים ומקיפה את שני הניצבים הימניים. הקצה השמאלי נשאר בחוץ.',()=>{prompt='Select objects';},{crossing:[first,other],selected:right});
  prompt='Specify base point';
  frame('מאשרים את הבחירה','לוחצים Enter. כעת קובעים מאיפה תתחיל ההזזה.',{keys:'Enter',selected:right});
  click([120,0],'בוחרים נקודת בסיס','לוחצים על הפינה הימנית התחתונה של החלון.',()=>{prompt='Specify second point';},{snap:true,selected:right});
  ortho=true;
  frame('מפעילים Ortho אם הוא כבוי','לוחצים F8 כדי להגביל את התנועה לאופקי או לאנכי.',{keys:'F8',target:'status',selected:right});
  frame('מכוונים את הסמן שמאלה','מזיזים את העכבר שמאלה מנקודת הבסיס. כיוון הסמן קובע לאן ינוע הקצה.',{mouse:'move',point:[90,0],selected:right,guide:line([120,0],[90,0])});
  input(40,'מקלידים את מרחק הקיצור','מקלידים 40 כשהסמן פונה שמאלה. הקצה השמאלי נשאר קבוע.',()=>{
    modelWindowWidth(80).forEach((part,i)=>drawing.set(parts[i],{...part,id:parts[i]}));
    prompt='Command:';return {recent:right,note:'רוחב החלון כעת 80 ס״מ. החסרנו 40 מ־120 ועומקו נשאר 20 ס״מ.'};
  },{point:[80,0]});
  measure([0,0],[80,0],'נצמדים לפינה השמאלית התחתונה שנשארה במקומה.','נצמדים לפינה הימנית החדשה. המרחק המוצג הוא 80 ס״מ.');
  selectTool('Create','Block','החלון המקוצר עדיין מורכב מקווים. יוצרים עבורו בלוק בשם חדש.','Command:');
  popup='definition';
  frame('לוחצים בשדה Name','בחלון Block Definition בוחרים בשדה השם.',{choice:'Name',mouse:'left'});
  frame('נותנים לבלוק שם חדש','מקלידים למשל win-80. בשם הזה נוכל למצוא את החלון המקוצר.',{keys:'win-80',blockName:'win-80'});
  const definition={blockName:'win-80'};
  frame('לוחצים על Pick point','תחת Base point לוחצים כדי לבחור בשרטוט את הנקודה שתיאחז בסמן בהצבה.',{...definition,choice:'Pick point',mouse:'left'});
  popup='';
  click([0,0],'בוחרים את הפינה השמאלית התחתונה','כשהריבוע הירוק של Endpoint מופיע, לוחצים על הפינה. בהצבה הבאה היא תיצמד לפתח.',null,{snap:true});
  popup='definition';
  frame('לוחצים על Select objects','תחת Objects בוחרים אילו חלקים ייכללו בבלוק.',{...definition,choice:'Select objects',mouse:'left'});
  popup='';prompt='Select objects';
  click([89,28],'מתחילים מסגרת סביב כל החלון','לוחצים בשטח הריק מעל החלון ומימינו.',()=>{prompt='Specify opposite corner';});
  click([-8,-7],'כוללים את כל הפרופילים','לוחצים מתחת לחלון ומשמאלו. כל חלקי החלון הקצר נמצאים בתוך המסגרת.',()=>{prompt='Select objects';},{crossing:[[89,28],[-8,-7]],selected:parts});
  popup='definition';prompt='Command:';
  const all={...definition,objectCount:parts.length};
  frame('מאשרים את שמונת החלקים','לוחצים Enter. חוזרים לחלון Block Definition עם החלקים שבחרנו.',{...all,keys:'Enter'});
  frame('בוחרים Convert to block','מסמנים את האפשרות שמחליפה את הקווים המסומנים במופע של הבלוק.',{...all,choice:'Convert to block',mouse:'left'});
  frame('מאשרים את הגדרת הבלוק','לוחצים OK לשמירת ההגדרה בשרטוט.',{...all,choice:'OK',mouse:'left'});
  drawing.clear();
  const short=put(windowBlock(80,'win-80'));
  popup='';
  frame('בודקים שהחלון נבחר כיחידה','לחיצה אחת על הפרופיל מסמנת את החלון השלם. בפינה שנבחרה מופיעה נקודת האחיזה.',{point:[40,6],mouse:'left',selected:[short],gripPoints:[[0,0]]});
  blockPalette('window');
  frame('מזהים את שני רוחבי החלון','ב־Current Drawing מופיעים חלון המקור והבלוק החדש win-80. אפשר להשתמש בחלון המקוצר שוב.',{choice:'win-80'});
  drawing=plan;camera=overview;ortho=false;windowExercise=false;
}
shortenWindow();

function placeDoor(width,hinge,angle,hand,label,first=false){
  mark('door-'+hinge.join('-'));
  const sign=hand==='l'?1:-1;
  const anchor=plus(hinge,orient([-5*sign,0],angle));
  const at=(x,y,rotation)=>plus(anchor,orient([(x+5)*sign,y],rotation));
  function model(rotation){
    const pt=(x,y)=>at(x,y,rotation);
    return [rectangle(pt(-5,-10),pt(0,0),'door'),rectangle(pt(width,-10),pt(width+5,0),'door'),
      rectangle(pt(0,0),pt(4,width),'door'),{type:'arc',c:pt(0,0),a:pt(width,0),b:pt(0,width),cw:sign<0,color:'door'}];
  }
  const opposite=at(width+5,0,angle),leafTip=at(0,width,angle);
  zoom(mid(hinge,opposite),320,260,'מאתרים את '+label+' בתוכנית. הפתח ברוחב '+(width+10)+' ס״מ. מזהים באיזה קצה נמצא הציר ולאיזה חדר פונה הקשת.');
  if(first)measure(anchor,opposite,'לוחצים בפינה של הפתח בצד שבו יהיה הציר.','לוחצים בדופן שממול, על אותו פן של הקיר. המרחק הוא '+(width+10)+' ס״מ. לפי הפרט, שני משקופים של 5 ס״מ משאירים '+width+' ס״מ לכנף.');
  blockPalette('door',first && width===80);
  pickBlock('door '+width+' '+hand,'doors','בוחרים כנף '+width+' ס״מ. בתמונה שעל האריח הכנף האנכית נמצאת '+(hand==='l'?'משמאל':'מימין')+' והקשת יוצאת ממנה. הכנף, המשקופים והקשת מגיעים יחד.');
  insertAt(anchor,angle,model,'בדגם המודגם נקודת הבסיס היא פינת המשקוף בצד הציר. מקרבים את העכבר לקצה המסומן בקיר ולוחצים פעם אחת כשמופיע Endpoint.',
    'המשקופים יושבים בשני קצות הפתח. הכנף נפתחת '+(angle===90?'שמאלה':angle===-90?'ימינה':'למעלה, לתוך הדירה')+'. עוקבים אחרי הקשת ובודקים שהדלת נפתחת לתוך החדר המסומן בתוכנית.');
  if(first)measure(hinge,leafTip,'לוחצים על ציר הדלת, במפגש שבין הכנף למשקוף.','לוחצים על הקצה החופשי של אותה צלע. כאן צריכים לקבל '+width+' ס״מ. בבלוק ממקור אחר בודקים את המדידה ואת יחידות ההכנסה, גם אם השם נראה מתאים.');
}
chapter('דלת הכניסה מבלוק מוכן');
layerStep('PLAN','door','הדלתות');
placeDoor(80,[265,20],0,'l','דלת הכניסה',true);
chapter('בחירת ארבע דלתות הפנים וסיבובן');
placeDoor(70,[190,35],90,'l','הדלת השמאלית התחתונה',true);
placeDoor(70,[190,265],90,'r','הדלת השמאלית העליונה');
placeDoor(70,[410,195],-90,'r','הדלת הימנית העליונה');
placeDoor(70,[410,155],-90,'l','הדלת הימנית התחתונה');

function dimensionChain(points,at,orientation,label,resumeAtGrip=false) {
  mark('dim-'+orientation+'-'+at);
  const horizontal=orientation==='h',axis=horizontal?0:1;
  const project=p=>horizontal?[p[0],at]:[at,p[1]];
  const dim=(a,b)=>put({type:'dim',a,b,at,orientation,color:'dim'});
  selectTool('Linear','Dimensions','ממקמים מידה '+(horizontal?'אופקית':'אנכית')+' עבור '+label+'.','Specify first extension line origin');
  click(points[0],'בוחרים את תחילת המידה','מקרבים את הסמן לקצה הראשון של '+label+' ולוחצים עם Endpoint.',()=>{prompt='Specify second extension line origin';},{snap:true});
  click(points[1],'בוחרים את הקצה השני','לוחצים על הקצה המסומן בשרטוט. שתי הנקודות קובעות את המרחק שיימדד.',()=>{prompt='Specify dimension line location';},{snap:true});
  const location=project(mid(points[0],points[1]));
  const firstId=dim(points[0],points[1]);
  click(location,'מציבים את קו המידה','מזיזים את הסמן למיקום שבו יוצג המספר ולוחצים. המידה היא '+Math.abs(points[1][axis]-points[0][axis])+' ס״מ.',()=>{tool='';prompt='Command:';},{recent:[firstId]});
  if(points.length===2)return;
  if(resumeAtGrip){
    const grip=project(points[1]);
    const selection={selected:[firstId],gripPoints:[points[0],points[1],project(points[0]),grip]};
    click(location,'בוחרים את המידה שכבר הוצבה','לוחצים על קו המידה של 100 ס״מ. בקצותיו מופיעות נקודות אחיזה כחולות.',null,selection);
    frame('מרחפים על הריבוע הכחול הימני','מניחים את הסמן על הריבוע שבקצה הימני של קו המידה וממתינים בלי ללחוץ. לידו נפתח תפריט.',{...selection,mouse:'move',point:grip,gripMenu:true});
    frame('בוחרים Continue Dimension','בתפריט שליד הריבוע לוחצים על Continue Dimension. השרשרת תימשך מהקצה הזה.',{...selection,mouse:'left',point:grip,gripMenu:true,target:'gripContinue'});
    prompt='Specify second extension line origin';
  }else{
    selectTool('Continue','Dimensions','ממשיכים מיד מן המידה האחרונה שהצבנו.','Specify second extension line origin');
  }
  for(let i=2;i<points.length;i++){
    const distance=Math.abs(points[i][axis]-points[i-1][axis]);
    click(points[i],'לוחצים על הקצה הבא בשרטוט','נצמדים לקצה הבא של '+label+'. המידה החדשה היא '+distance+' ס״מ וממשיכה על אותו קו.',null,{snap:true,recent:[dim(points[i-1],points[i])]});
    if(resumeAtGrip && i===2)zoom([350,300],1020,900,'רואים את קו המידות ואת יתר קצות הקיר. ממשיכים ללחוץ על קצות הפתחים לפי הסדר.');
  }
  finish('לוחצים Esc כדי לצאת משרשרת המידות.');
}
chapter('מידות החוץ','outside');
zoom([350,300],1020,900,'מחזירים את כל הדירה למסך ומשאירים שוליים מסביב למידות.');
layerStep('dim','dim','המידות');
tab='Annotate';tool='Annotate';
frame('עוברים ללשונית Annotate','לוחצים על הלשונית בחלק העליון. בקבוצת Dimensions בוחרים איך ייראו המספרים וקצות קווי המידה.',{mouse:'left',target:'tool'});
tool='Dimension Style List';popup='styles';
frame('פותחים את רשימת סגנונות המידה','לוחצים על החץ שליד שם הסגנון מעל כלי המידות.',{mouse:'left',target:'tool'});
frame('בוחרים my dim 1-50','לוחצים על סגנון המידה של תבנית הקורס. בשורה שנבחרה מופיעה דוגמה של מספר וקו מידה.',{mouse:'left',choice:'my dim 1-50'});
popup='';
dimensionChain([[0,600],[700,600]],700,'h','הרוחב הכולל');
chapter('המשך מידה קיימת מנקודת אחיזה','dimension-grip');
zoom([126,635],410,205,'מתקרבים לפינה השמאלית העליונה. נציב מידה ראשונה של 100 ס״מ ונמשיך אותה דרך הריבוע שבקצה שלה.');
dimensionChain([0,100,220,500,600,700].map(x=>[x,600]),650,'h','הקיר העליון',true);
chapter('השלמת מידות החוץ');
dimensionChain([0,260,350,700].map(x=>[x,0]),-50,'h','קיר הכניסה');
dimensionChain([[0,600],[0,0]],-100,'v','האורך הכולל');
dimensionChain([600,490,340,260,160,90,40,0].map(y=>[0,y]),-50,'v','הקיר השמאלי');
dimensionChain([600,460,300,150,50,0].map(y=>[700,y]),750,'v','הקיר הימני');
chapter('מידות הפנים ובדיקת התוכנית','inside');
dimensionChain([[20,300],[200,300],[400,270],[410,270],[680,180]],350,'h','החלוקה לרוחב');
dimensionChain([[20,580],[20,300],[20,290],[20,130],[20,120],[20,20]],55,'v','החדרים משמאל');
dimensionChain([[20,580],[200,300],[200,270],[200,190],[200,110],[200,30],[190,20]],235,'v','הפתחים במחיצה השמאלית');
dimensionChain([[400,580],[400,270],[400,190],[400,160],[400,80],[400,20]],345,'v','הפתחים במחיצה המרכזית');
dimensionChain([[680,580],[680,180],[680,170],[680,20]],632,'v','החדרים מימין');
tool='';tab='Home';camera=overview;prompt='Command:';
mark('complete-plan');
frame('התוכנית הושלמה','בודקים חמש דלתות, שבעה חלונות ומעטפת של 700 × 600 ס״מ. בקיר הכניסה מחברים 260, 90 ו־350 ומקבלים 700. כדי לבדוק פעולה שוב אפשר לחזור אחורה או לבחור פרק.');

chapter(fontChapter);
for (const [desktop, choice, title, detail, mouse, keys] of fontSteps) {
  frame(title, detail, {desktop, choice, mouse, keys});
}
