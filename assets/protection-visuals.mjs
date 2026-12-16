import {summerA26} from './concepts-summer-a-2026.mjs?v=buried1';
import {diagramMarkup} from './protection-diagrams.mjs?v=1';
import {scanMarkup} from './protection-scans.mjs?v=1';
import {box,t,svg,wire,dot,arrow,earth,ink,green,muted,blue,red,mint,pale,dash}
  from './concepts-summer-2026.mjs';

const shared=summerA26.get('2026-summer-a-8');
const line=(path,c=blue,w=3)=>wire(path,c,w,'class="en-line" pathLength="1"');
const tag=(x,y,w,txt,c=blue)=>box(x-w/2,y-19,w,33,c===green?mint:pale,'none',6)+t(x,y+4,txt,c);

// Both meters share their left lead. Only the second measuring point moves.
function touch(remote){
  const end=remote?306:190,col=remote?red:green;
  return svg(252,remote?'הגוף והצנרת באותו מתח. ביחס לאדמה מרוחקת יש הפרש.':'הגוף והצנרת באותו מתח בדוגמה ולכן ההפרש ביניהם אפס.',
    t(180,23,'דוגמה בלבד · אותו מבנה')+
    box(19,111,208,104,'#eff5f7',muted,8)+
    box(36,132,58,46,'white',ink,4)+dot(65,142,green)+wire('M48 158H82M48 166H82',muted)+
    wire('M143 142H201V168',muted,10)+dot(190,142,green)+
    wire('M65 178V201H153V142',green,4)+dot(153,142,green)+
    wire('M254 134V215',muted,1.5,dash)+earth(306,172)+dot(306,172,green)+
    t(65,237,'גוף')+t(177,237,'צינור')+t(305,237,'אדמה')+
    line('M65 142V58H'+end+'V'+(remote?172:142),col)+
    box((65+end)/2-43,39,86,38,'white',col)+t((65+end)/2,64,remote?'80 V':'0 V',col)+
    t(38,101,'80 V',muted)+t(161,101,'80 V',muted)+t(280,101,'0 V',muted));
}
function feeders(){
  const board=(x,title)=>box(x,31,78,105,pale,blue,6)+t(x+39,57,title)+
    [0,1,2].map(i=>box(x+12+19*i,74,14,34,'white',ink,2)+wire('M'+(x+15+i*19)+' 87h8',blue,5)).join('');
  return svg(191,'מלוח ללוח עובר קו. מהלוח למנורה יוצא מעגל סופי.',
    board(9,'ראשי')+board(145,'משני')+
    line('M87 82H135')+arrow(136,82,0,blue)+
    line('M223 82H279',green)+arrow(279,82,0,green)+
    '<circle cx="313" cy="82" r="24" fill="#fff2bd" stroke="#8a5905" stroke-width="2"/>'+
    wire('M297 66l32 32M297 98l32 -32','#8a5905')+t(313,132,'פנס')+
    tag(109,167,68,'קו')+tag(262,167,108,'מעגל סופי',green));
}
function wall(){
  const pipe=(x,cover)=>box(x,42,150,93,'#eaeff4',muted,4)+
    '<circle cx="'+(x+75)+'" cy="88" r="30" stroke="#526981" fill="white" stroke-width="5"/>'+
    [0,1,2].map(i=>'<circle cx="'+(x+75+[0,-12,12][i])+'" cy="'+(i?97:77)+'" r="9" stroke="'+
      [blue,'#77451f',green][i]+'" fill="#d18945" stroke-width="5"/>').join('')+
    (cover?wire('M'+(x+35)+' 43h80','white',6)+line('M'+(x+30)+' 42h90',blue,6)+
      wire('M'+(x+75)+' 38v-9',blue,2)+arrow(x+75,28,-90,blue):'');
  return svg(221,'מוליכים בתוך צינור במבט חתך. בהתקנה חשיפה ניתן להסיר מכסה לצורך טיפול.',
    pipe(10,false)+pipe(200,true)+t(85,25,'קיר')+t(231,23,'מכסה',blue)+
    tag(85,166,128,'סמויה')+tag(275,166,128,'חשיפה')+
    t(180,208,'הטבעת האפורה היא דופן המובל',muted));
}
function resistor(){
  return svg(207,'נגד בין נקודת הכוכב לאדמה. בקצר יכול להתפתח מתח על הנגד.',
    wire('M180 53L136 19M180 53L224 19M180 53H119')+dot(180,53)+t(209,60,'N')+
    line('M180 53V87M180 146V175',blue)+box(168,87,24,59,pale,blue,0)+
    t(137,125,'R',blue)+earth(180,175)+wire('M219 55H241V175H219',muted,2)+
    t(294,106,'מתח בין')+t(294,130,'אפס לאדמה')+t(100,181,'אדמה',green));
}
function colors(){
  return svg(180,'לפי כלל הזיהוי, אפס בכחול והגנה בשילוב של צהוב וירוק.',
    t(180,24,'זיהוי רגיל של המוליכים')+t(41,69,'N',blue)+line('M77 63H223',blue,13)+t(291,69,'אפס',blue)+
    t(41,132,'PE',green)+wire('M77 126H223','#f6c92f',15)+
    Array.from({length:9},(_,i)=>wire('M'+(78+i*17)+' 131l9 -10',green,6)).join('')+t(291,132,'הגנה',green));
}
function ends(){
  return svg(180,'מקרה לבדיקה. סימון מקומי קצר בצד אחד אינו מקיים את תנאי הזיהוי.',
    t(180,23,'האם הסימון מספיק?')+
    box(101,64,158,48,'#eef2f6',muted,7)+t(180,94,'מעטפת הכבל')+
    wire('M22 88H101M259 88H338',blue,12)+wire('M38 88h21','#f6c92f',16)+
    wire('M37 93l8 -10M51 93l8 -10',green,5)+
    line('M21 108v10h73v-10M266 108v10h73v-10',red,2)+
    t(61,151,'סימון חלקי',red)+t(301,151,'בלי סימון',red));
}
function scale(view,d){
  const change=view==='change',diff=d.next-d.old;
  const stations=[d.lower,d.old,d.next];
  return svg(175,'הפרש בין דרגות סמוכות בלוחית. '+(change?'מתקדמים לדרגה גבוהה יותר בראשוני.':'הדרגה הנוכחית במרכז.'),
    t(180,22,'דרגות הראשוני בוולט')+wire('M44 89H316',muted,2)+
    stations.map((u,i)=>{
      const x=52+i*128,c=i===1?blue:change&&i===2?green:muted;
      return dot(x,89,c)+t(x,64,u.toLocaleString('en-US'),c);
    }).join('')+t(180,122,'היום',blue)+
    (change?line('M180 89H300',green,4)+arrow(301,89,0,green)+t(306,122,'חדשה',green):
      line('M52 98v12h60v23M308 98v12h-60v23',muted,2))+
    tag(180,153,155,change?'× '+d.factor:diff+' V',change?green:blue));
}
export const figures={partial:['ד',0],tuned:['ד',1],oldBridge:['ו',0],newBridge:['ו',1]};
export function visualMarkup(row,images){
  const {view,data}=row;
  const bank=/^bank(\d)(\d)$/.exec(view);
  if(bank)return shared[bank[1]].states[bank[2]].art;
  const scan=scanMarkup(view,images);
  if(scan)return scan;
  switch(view){
    case 'local':case 'remote':return touch(view==='remote');
    case 'feed':return feeders();
    case 'wall':return wall();
    case 'resistor':return resistor();
    case 'colors':return colors();
    case 'ends':return ends();
    case 'stepSize':case 'change':return scale(view,data);
    default:return diagramMarkup(view,data);
  }
}
export function renderVisual(scene,row,{root,parts,animate,setupDiagramViews}){
  const {view}=row;
  scene.dataset.view=view;
  scene.classList.toggle('en-run',animate);
  if(figures[view]){
    const [letter,index]=figures[view];
    const copy=parts[letter].node.querySelector('figure[data-study-view]').cloneNode(true);
    copy.classList.add('nt-shared-figure');
    copy.classList.remove('study-started');
    copy.dataset.studyView='v'+index;
    setupDiagramViews(copy);
    scene.append(copy);
    return;
  }
  scene.innerHTML=visualMarkup(row,root.querySelectorAll('.bank-page img'));
  if(!scene.querySelector('.nt-scan'))scene.querySelector('svg').classList.add('en-drawing');
}
