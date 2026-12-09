// Reconstructed AutoCAD for Windows ribbon. The same artwork drives the overview,
// the mobile group close-up and the scrollable, full-size inspection window.
import {templateLayers} from './layers.mjs?v=template2';
import {disk,diskPencil} from './save-example.mjs';
const blue = '#83d7fa', gold = '#f5bd6e', white = '#e9f0f6', pale = '#b6c9db';
const stroke = (d, c = white, width = 1.5) =>
  '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
const solid = (d, c) => '<path d="'+d+'" fill="'+c+'"/>';
const dot = (x,y,r=1.6,c=blue) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const stack = solid('M2 9l12-7 13 6-12 7z','#c7e7ee')+solid('M2 13l3-2 10 5 10-5 2 2-12 7z',blue)+solid('M2 18l3-2 10 5 10-5 2 2-12 7z','#65b7d8');
const page = solid('M5 3h13l5 5v17H5z','#cadde7')+stroke('M18 3v6h5','#708da1');
const pencil = solid('m7 21 2-6L21 3l4 4-12 12z',gold)+stroke('M7 21l3-2','#e7eef4');
const cube = stroke('M4 8l9-5 10 5v12l-10 5-9-5z M4 8l9 6 10-6 M13 14v11',blue);
const dim = stroke('M3 4v19m22-19v19M3 11h22m-17-3-5 3 5 3m12-6 5 3-5 3')+dot(3,22,1.4)+dot(25,22,1.4);
const glyph = (txt, size=17,c=white) => '<text x="14" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="'+size+'" fill="'+c+'">'+txt+'</text>';
const icons = {
  Line:stroke('M3 25L25 3')+dot(3,25)+dot(25,3),
  Polyline:stroke('M3 22h13c11 0 12-14 0-15')+dot(3,22)+dot(16,7)+dot(16,22),
  Circle:stroke('M26 14a12 12 0 1 1-24 0 12 12 0 0 1 24 0')+dot(14,14)+stroke('M14 14l8-8',blue,1),
  Arc:stroke('M3 25Q4 6 25 3')+dot(3,25)+dot(25,3)+dot(10,11),
  Rectangle:stroke('M3 6h22v16H3z')+dot(3,6)+dot(25,22),
  Ellipse:stroke('M26 14c0 5-5 8-12 8S2 19 2 14s5-8 12-8 12 3 12 8z')+dot(14,14),
  Hatch:stroke('M4 5h20v17H4z M1 17 15 3m-9 20L25 4m-8 19 9-9',blue),
  Move:stroke('M14 2v24M2 14h24 M10 6l4-4 4 4m-8 16 4 4 4-4M6 10l-4 4 4 4m16-8 4 4-4 4'),
  Copy:stroke('M11 14a5 5 0 1 1-10 0 5 5 0 0 1 10 0zm14-6a5 5 0 1 1-10 0 5 5 0 0 1 10 0zm0 13a5 5 0 1 1-10 0 5 5 0 0 1 10 0z',blue)+stroke('m9 12 7-3m-7 8 7 3',pale),
  Stretch:stroke('M4 3h12l7 20H7z M4 24h19 M9 3v18m1-6h10m-3-3 3 3-3 3',blue),
  Rotate:stroke('M17 5a10 10 0 1 0 6 11M16 1l2 5-5 2'),
  Mirror:stroke('M14 2v24',pale,1)+stroke('M2 22 10 7v15z',blue)+stroke('M26 22 18 7v15z'),
  Scale:stroke('M3 9h16v16H3z',blue)+stroke('M13 3h12v12H13z'),
  Trim:stroke('M5 3h19M10 2v24M14 24 23 5',blue)+stroke('M17 6a3 3 0 1 0 0-5 3 3 0 0 0 0 5zm8 1a3 3 0 1 0 0-5 3 3 0 0 0 0 5zm-7-2 7 11m0-11-6 10',white,1),
  Fillet:stroke('M3 25v-7Q3 4 16 4h9',blue,2),
  Array:[0,9,18].flatMap(x=>[0,9].map(y=>stroke('M'+(2+x)+' '+(6+y)+'h6v6h-6z',blue,1.4))).join(''),
  Erase:solid('m5 17 12-13 7 6-12 13H8z',gold)+stroke('M3 25h19M6 16l7 6'),
  Explode:stroke('m2 7 10-6 9 2-10 6z M2 11l9 2v13l-9-4z M15 12l9-6v13l-9 7z',blue),
  Offset:stroke('M4 7h20M5 12h9a5 5 0 0 1 0 10H5a5 5 0 0 1 0-10z',blue),
  Align:stroke('M3 21h20v4H3z M4 5l16 7-2 4L2 9z')+stroke('M5 11v8m-3-3 3 3 3-3M18 15v4m-3-3 3 3 3-3',gold,1.5),
  Break:stroke('m2 23 8-8m8-7 8-7',blue,2)+stroke('m9 11 4 3-1 5 6-7-4-1 2-5',gold),
  Text:glyph('A',28), Dimension:dim, Linear:dim,
  Continue:dim+stroke('M14 4v20m-4-16 4 3-4 3',blue),
  Leader:stroke('M2 22 14 9h10m-17 9-5 4 2-6')+glyph('a',11,blue),
  Table:stroke('M3 4h22v20H3z M3 10h22M3 15h22M3 20h22M11 10v14',blue),
  Layers:stack, 'Layer Properties':stack+solid('M15 14h10v12H15z','#d9e9ef')+stroke('M17 17h6m-6 3h6m-6 3h4','#49839d',1),
  Insert:solid('M9 3h13v12H9z','#5cb7e0')+stroke('M2 12h14v13H2z M12 16a7 7 0 1 1 13 5 7 7 0 0 1-13-5',white),
  'Detect and Convert':stroke('M3 12h13v13H3z M11 5h12v12H11z',blue)+stroke('M20 3v6m-3-3h6 M17 16a5 5 0 1 0 4 8l5 3',white),
  Create:cube+stroke('M21 2v8m-4-4h8',gold,2), Edit:cube+pencil, 'Edit Attributes':cube+glyph('A',14,gold),
  'Match Properties':page+pencil, Color:solid('M4 5h20v19H4z','#7bbbc8')+solid('M4 5h10v9H4z','#f1b869')+solid('M14 14h10v10H14z','#b8b5e4'),
  Group:stroke('M13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 25v-5l6-4 5 4v5z',blue)+stroke('M20 1v7m-3-3h7',gold),
  Measure:solid('M2 11h24v7H2z',gold)+stroke('M5 11v4m4-4v3m4-3v4m4-4v3m4-3v4','#6c5438',1),
  Paste:solid('M5 6h19v20H5z','#cfaa82')+solid('M8 9h13v14H8z','#f5e7cf')+solid('M10 4h8v5h-8z',pale),
  View:solid('M2 5h24v18H2z','#d0e1ef')+solid('M3 6h22v3H3z','#7198b8'),
  New:page, Open:solid('M2 7h9l3 3h11v12H2z',gold)+solid('M3 23l3-10h21l-4 10z','#e8cf91'),
  Save:disk, 'Save As':diskPencil,
  Print:solid('M3 9h22v12H3z','#a1b6c2')+solid('M7 2h14v10H7z M7 18h14v8H7z','#e9eff4'),
  Undo:stroke('M4 11h12q8 0 8 8 M10 4l-7 7 7 6'),
  Redo:stroke('M24 11H12q-8 0-8 8 M18 4l7 7-7 6'),
  Share:solid('m2 13 23-10-6 23-6-10z','#63abdc')+stroke('m13 16 8-9','#cce9f8'),
  NewLayer:stack+stroke('M22 14v12m-6-6h12',gold,2),
  Freeze:stroke('M14 2v24M3 7l22 14M3 21 25 7 M10 4l4 4 4-4m-8 20 4-4 4 4',blue),
  Lock:solid('M6 13h16v13H6z','#e3bb72')+stroke('M9 13V9a5 5 0 0 1 10 0v4',pale,2),
  Bulb:solid('M14 2C3 2 6 14 10 16l1 5h6l1-5C23 12 24 2 14 2z','#f6cc7a')+stroke('M10 22h8m-7 3h6',pale),
  Thaw:dot(14,14,6,'#f5c77b')+stroke('M14 2v3m0 18v3M2 14h3m18 0h3M5 5l3 3m12 12 3 3M5 23l3-3M20 8l3-3',gold),
  Style:glyph('A',22,blue)+pencil, Center:stroke('M14 1v26M1 14h26 M23 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0',blue),
  Cloud:stroke('M7 20c-8 2-8-10-2-10-1-8 9-8 11-4 5-5 12 2 8 7 6 6-3 12-7 8-4 4-8 3-10-1z'),
  Wipeout:stroke('M2 22 7 6l16-1 2 18z',blue)+solid('m4 20 5-12 12-1 2 14z','#bac5d0'),
  Field:page+glyph('ƒ',16,'#365a76'), Multileader:stroke('m2 23 12-14h12M8 24l8-10h8',blue)+stroke('M2 23l5-2m-5 2 1-5'),
  Baseline:dim+stroke('M3 18h15m0-3v8',blue), Centerline:stroke('m3 5 21 6m-23 6 22 6m-20-12 5 1m3 1 5 1m3 1 5 1',blue),
};

const safe = value => String(value??'').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const label=(x,y,str,size=12,anchor='start',color=white) => '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'">'+safe(str)+'</text>';
const box=(x,y,w,h,fill,outline='none',r=0) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+outline+'"/>';
const mark=(name,x,y,size) => '<g transform="translate('+x+' '+y+') scale('+size/28+')">'+icons[name]+'</g>';
const down=(x,y) => solid('m'+x+' '+y+'h6l-3 3.5z','#c3ceda');
const small=(name,x,y,w=23,icon=name,caption='') => ({name,x,y,w,h:20,icon,caption});
const large=(name,x,w,icon=name,lines=[name]) => ({name,x,y:4,w,h:62,icon,lines});
const group=(name,w,tools,extras) => ({name,w,tools,extras});
const sel=(x,y,w,text,icon) => box(x,y,w,18,'#324357','#607184',1)+(icon?mark(icon,x+3,y+2,14):'')+label(x+(icon?21:5),y+13,text,11.5)+down(x+w-10,y+8);
const groupHome=[
  group('Draw',217,[large('Line',1,35),large('Polyline',36,46),large('Circle',82,41),large('Arc',123,38),small('Rectangle',164,4),small('Ellipse',164,25),small('Hatch',164,46)],()=>[12,33,54].map(y=>down(196,y)).join('')),
  group('Modify',232,[
    ...['Move','Copy','Stretch'].map((n,i)=>small(n,3,3+i*21,65,n,n)),
    ...['Rotate','Mirror','Scale'].map((n,i)=>small(n,71,3+i*21,62,n,n)),
    ...['Trim','Fillet','Array'].map((n,i)=>small(n,135,3+i*21,61,n,n)),
    ...['Erase','Explode','Offset'].map((n,i)=>small(n,203,3+i*21)),
  ]),
  group('Annotation',151,[large('Text',1,38),large('Dimension',39,60),small('Linear',101,3),small('Leader',101,24),small('Table',101,45)],()=>[11,32,53].map(y=>down(135,y)).join('')),
  group('Layers',227,[large('Layer Properties',0,62,'Layer Properties',['Layer','Properties']), {name:'Layers',x:65,y:3,w:156,h:21,field:'layer'}],
    () => [['Bulb','Freeze','Lock','Layers','NewLayer','Layer Properties','Match Properties'],['Layers','NewLayer','Thaw','Lock','Freeze','Layers','NewLayer']].map((row,j)=>row.map((i,k)=>mark(i,66+k*21,27+j*20,16)).join('')).join('')),
  group('Block',169,[large('Insert',0,48),large('Detect and Convert',50,81,'Detect and Convert',['Detect and','Convert']),small('Create',135,3),small('Edit',135,25),small('Edit Attributes',135,46)]),
  group('Properties',107,[large('Match Properties',0,46,'Match Properties',['Match','Prop.'])],()=>[4,26,48].map((y,i)=>sel(49,y,55,i===0?'ByLayer':i===1?'━━━━':'━━',i===0?'Color':null)).join('')),
  group('Groups',65,[large('Group',0,62)]),
  group('Utilities',69,[large('Utilities',0,68,'Measure')]),
  group('Clipboard',66,[large('Paste',1,61)]),
  group('View',62,[large('View',0,60)]),
];
const groupAnnotate=[
  group('Text',200,[large('Multiline Text',0,65,'Text',['Multiline','Text']),small('Text Style',69,4,111,'Style','Text Style'),small('Single Line',69,26,118,'Text','Single Line'),small('Text Field',69,47,118,'Field','Field')]),
  group('Dimensions',373,[large('Dimension',2,67),small('Linear',75,3,88,'Linear','Linear'),small('Continue',75,25,88,'Continue','Continue'),small('Baseline',75,47,88,'Baseline','Baseline'),small('Dimension Style',172,27,161,'Style','Dimension Style'),small('Update',172,48,116,'Dimension','Update'),{name:'Dimension Style List',x:172,y:4,w:184,h:18,field:'style'}]),
  group('Centerlines',135,[large('Center Mark',0,64,'Center',['Center','Mark']),large('Centerline',64,69,'Centerline')]),
  group('Leaders',221,[large('Multileader',1,72,'Multileader'),small('Add Leader',75,25,136,'Leader','Add Leader'),small('Align',75,47,136,'Multileader','Align')],()=>sel(75,4,136,'Standard','Leader')),
  group('Tables',146,[large('Table',0,53),small('Table Style',52,25,90,'Table','Table Style'),small('Link',52,46,90,'Field','Data Link')],()=>sel(52,4,88,'Standard')),
  group('Markup',147,[large('Revision Cloud',0,79,'Cloud',['Revision','Cloud']),large('Wipeout',80,66)]),
  group('Annotation Scaling',143,[small('Add Scales',4,4,132,'Scale','Add Scales'),small('Delete Scales',4,25,132,'Erase','Delete Scales'),small('Synchronize',4,46,132,'Rotate','Synchronize')]),
];
// Contextual tabs use the same tool sizes, group close-ups and pointer as Home.
icons.Close=stroke('M4 4l20 20M24 4L4 24','#ed7265',4);
icons.Pick=icons.Hatch+stroke('M19 9v18M10 18h18',gold,2);
icons.Objects=icons.Rectangle+stroke('M17 12l9 10-5 0-2 5z',gold,2);
icons.Polygon=stroke('M14 2L26 11L21 25H7L2 11Z',blue);
function hatchGroups(frame){
  const editing=frame.tab==='Hatch Editor', close='Close '+frame.tab;
  const field=(name,y,value)=>({name,x:8,y,w:222,h:20,field:'property',value});
  return [
    group('Boundaries',218,[large('Pick Points',1,63,'Pick',['Pick','Points']),large('Select Objects',66,69,'Objects',['Select','Objects']),small('Remove',138,6,76,'Erase','Remove'),small('Recreate',138,28,76,'Rectangle','Recreate')]),
    group('Pattern',269,['SOLID','ANSI31','ANSI32','ANSI33','ANGLE'].map((name,i)=>({name,x:4+50*i,y:3,w:48,h:60,field:'pattern',index:i})),()=>down(257,53)),
    group('Properties',241,[field('Pattern Type',2,editing?'User Defined':'Pattern'),field('Angle',23,'0'),field(editing?'Spacing':'Scale',44,frame.spacing||'1')]),
    group('Color',162,[],()=>sel(4,3,153,'ByLayer','Color')+sel(4,25,153,'None')+label(10,59,'Transparency     0')),
    group('Options',245,[large('Associative',1,78,'Group'),large('Annotative',80,74,'Style'),large('Match Properties',155,86,'Match Properties',['Match','Properties'])]),
    group('Close',108,[large(close,1,105,'Close',['Close',frame.tab])])
  ];
}
const editorGroups=[
  group('Open / Save',169,[large('Edit Block',2,75,'Edit',['Edit','Block']),large('Save Block',82,81,'Save',['Save','Block'])]),
  group('Geometric',200,[large('Auto Constrain',0,90,'Group',['Auto','Constrain']),small('Horizontal',94,8,100,'Line','Horizontal'),small('Vertical',94,32,100,'Line','Vertical')]),
  group('Dimensional',162,[large('Linear',1,71,'Linear'),large('Aligned',75,83,'Dimension')]),
  group('Block Authoring',248,[large('Parameters',2,77,'Create'),large('Actions',83,69,'Move'),large('Parameter Sets',157,86,'Layers',['Parameter','Sets'])]),
  group('Visibility',201,[large('Visibility States',2,94,'Layer Properties',['Visibility','States']),small('Visible',97,4,90,'Bulb','Visible')]),
  group('Close',125,[large('Close Block Editor',0,125,'Close',['Close Block','Editor'])])
];
export function ribbonPicture(frame){
  const r=drawings(frame);
  return svg(r.art,ribbonW,r.h,'AutoCAD · '+r.tab);
}


const tabs=['Home','Insert','Annotate','Parametric','View','Manage','Output','Add-ins','Collaborate','Express Tools','Featured Apps'];
const ribbonW=groupHome.reduce((sum,g)=>sum+g.w,0);
const tabWidth=t=>t.length*6.75+23;

const quickTools=['New','Open','Save','Save As','Print','Undo','Redo','Share'];
function topChrome(tab,tool,documentName,frame={}) {
  let art=box(0,0,ribbonW,33,'#202631')+box(0,33,ribbonW,24,'#252c37');
  art+=box(4,3,24,24,'#b92738',undefined,3)+label(16,22,'A',20,'middle')+down(31,14);
  for(const [i,k] of quickTools.entries())art+='<g data-command="'+k+'">'+mark(k,46+i*25,6,18)+'</g>';
  const quick=quickTools.indexOf(tool);
  if(quick>=0)art+=box(44+25*quick,4,22,22,'none','#ffd078',2)+aim(55+25*quick,15,22,22);
  if(tool==='Application')art+=box(3,2,27,27,'none','#ffd078',2)+aim(16,15,24,24);
  art+=label(245,20,'Share',12,'start','#8ac7ef')+label(538,20,(frame.workshop?'Autodesk AutoCAD 2021     ':'AutoCAD   ·   ')+documentName+'.dwg'+(frame.readOnly?' – Read Only':''),13,'middle');
  art+=box(ribbonW-404,5,164,22,'#151c25','#3b4858',2)+label(ribbonW-395,19,'Type a keyword or phrase',10.5,'start','#adbacb');
  art+=stroke('M'+(ribbonW-254)+' 18a5 5 0 1 1 .1 0m2-1 4 4',pale,1.6);
  art+=dot(ribbonW-215,11,3.7,pale)+solid('m'+(ribbonW-222)+' 22q1-13 14 0z',pale)+label(ribbonW-205,20,'Sign In',12);
  art+=label(ribbonW-110,20,'?    ⌄',14)+label(ribbonW-14,21,'−        □        ×',15,'end');
  let x=3;
  const contextual=tab.startsWith('Hatch')||tab==='Array Creation'?tab:frame.editingBlock?'Block Editor':'';
  for(const t of contextual?[...tabs,contextual]:tabs){
    if(t===contextual)art+=box(x,33,tabWidth(t),24,'#447047');
    const w=tabWidth(t);
    if(t===tab){
      art+=box(x,33,w,24,'#3d4d60')+box(x+1,33,w-2,2,tool===t?'#ffd078':'#79b8dc');
    }
    art+=label(x+w/2,50,t,12.5,'middle');
    if(t===tool && t===tab)art+=aim(x+w/2,45,w,24);
    x+=w;
  }
  return art;
}
// A point in the icon's own coordinate system follows ribbon reflow and magnification.
const aim=(x,y,w=.2,h=.2)=>'<rect data-aim="tool" x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" fill="none" pointer-events="none"/>';
function drawTool(t,frame) {
  const {x,y,w,h}=t, active=t.name===frame.tool;
  let body='<g data-command="'+safe(t.name)+'"><title>'+safe(t.name)+'</title>';
  if(active)body+=box(x,y,w,h,frame.target==='tool'?'#594a36':'#3b5068',frame.target==='tool'?'#ffd078':'#7b9ab5',2);
  if(t.field==='property'){
    body+=label(x+6,y+14,t.name,12)+box(x+91,y+1,122,18,active?'#1764a2':'#29394b',active?'#ffcd71':'#687d90')+label(x+99,y+14,t.value,12).replace('<text ',frame.typingSpacing&&t.name==='Spacing'?'<text data-ws-type="" ':'<text ')+down(x+201,y+9);
    if(active)body+=aim(x+128,y+10);
    return body+'</g>';
  }else if(t.field==='pattern'){
    body+=box(x+4,y+4,39,32,t.index?'#253646':'#f0f4fa',pale);
    if(t.index)for(let j=-24;j<38;j+=t.index===1?8:5)body+=stroke('M'+(x+4+Math.max(0,j))+' '+(y+35+Math.min(j,0))+'L'+(x+4+Math.min(38,j+30))+' '+(y+5+Math.max(0,j+30-38)),white,1);
    body+=label(x+24,y+53,t.name,11,'middle');
    if(active)body+=aim(x+24,y+18);
    return body+'</g>';
  }else if(t.field==='style'){
    body+=sel(x,y,w,'my dim 1-50','Dimension');
  }else if(t.field==='layer'){
    const name=frame.layer||'0';
    body+=box(x+2,y+2,w-4,17,'#344457',active?'#ffd078':'#677585',1)+mark('Bulb',x+5,y+2,14)+mark('Thaw',x+22,y+2,14)+mark('Lock',x+39,y+2,14)+box(x+58,y+5,10,10,templateLayers[name]?.[1]||'#f2f5f8')+label(x+74,y+14,name,12)+down(x+w-14,y+9);
  }else if(t.lines){
    body+=mark(t.icon,x+(w-30)/2,y+2,30);
    t.lines.forEach((line,i)=>{body+=label(x+w/2,y+45+i*12,line,11.7,'middle');});
    if(t.lines.length===1)body+=down(x+w/2-3,y+51);
  }else{
    body+=mark(t.icon,x+2,y+2,16);
    if(['Array','Trim','Fillet'].includes(t.name))body+=down(x+w-7,y+9);
    if(t.caption)body+=label(x+23,y+14,t.caption,11.6);
  }
  if(active){
    if(t.field)body+=aim(x+w-11,y+10);
    else if(frame.workshop&&frame.dropdown&&t.name==='Rectangle')body+=aim(199,13);
    else if(frame.dropdown||frame.dropDown)body+=t.lines?aim(x+w/2,y+53):aim(x+w-4,y+10);
    else if(['Insert','Utilities'].includes(t.name) || (t.name==='Arc' && frame.popup==='arc'))body+=aim(x+w/2,y+53);
    else body+=aim(x+(t.lines?w/2:11),y+(t.lines?23:12));
  }
  return body+'</g>';
}
// The contextual tab keeps the drawing visible while editing the array.
// Show the active group at reading size on narrow screens.
function arrayRibbon(frame){
  const [cols,dx,rows,dy,levels]=frame.arrayFields, k=frame.activeField;
  const tab='Array Creation';
  const group=(name,n,gap,start)=>{
    let art=box(0,0,158,88,'#354559')+label(79,83,name,12,'middle');
    [name,'Between','Total'].forEach((title,i)=>{
      const y=3+i*22,selected=k===start+i&&(i===0||i===1&&start!==4);
      const value=[n,gap,(n-1)*gap][i];
      art+=label(6,y+14,title,13)+box(72,y,79,19,selected?'#106aa4':'#202b38',selected?gold:'#63748a')+
        label(78,y+14,String(value),13)+down(140,y+8);
      if(selected)art+=aim(107,y+9,65,17);
    });
    return art;
  };
  const groups=[group('Columns',cols,dx,0),group('Rows',rows,dy,2),group('Levels',levels,1,4),
    box(0,0,100,88,'#354559',k===5?gold:undefined)+stroke('M34 21l10 11 22-24','#88d684',5)+
    label(50,52,'Close Array',13,'middle')+(k===5?aim(50,24,45,30):'')];
  const index=k===5?3:k<0?0:Math.floor(k/2);
  let art=topChrome(tab,'',frame.documentName,frame)+box(0,57,ribbonW,88,'#304055');
  groups.forEach((g,i)=>{art+='<g transform="translate('+(159*i)+' 57)">'+g+'</g>';});
  return {art,h:145,tab,active:{name:tab,art:groups[index],x:index*159,w:index===3?100:158}};
}
function polarRibbon(frame){
  const [items,angle,rotate]=frame.polarFields,k=frame.activeField,tab='Array Creation';
  const groups=['Items','Fill Angle','Rotate Items','Close Array'].map((name,i)=>{
    const active=i===k;
    let content=box(0,0,145,88,'#354559')+label(72,73,name,13,'middle');
    if(i<2)content+=box(17,15,111,26,active?'#106aa4':'#202b38',active?gold:'#63748a')+
      label(72,33,String(i?angle:items),15,'middle');
    else if(i===2)content+=box(52,9,40,38,rotate?'#106aa4':'#202b38')+stroke('M61 30a12 12 0 1 1 18 9 M60 22l1 9 8-4',blue,2);
    else content+=stroke('M56 25l10 11 22-24','#88d684',5);
    return content+(active?aim(72,28,60,24):'');
  });
  let art=topChrome(tab,'',frame.documentName,frame)+box(0,57,ribbonW,88,'#304055');
  groups.forEach((g,i)=>{art+='<g transform="translate('+(146*i)+' 57)">'+g+'</g>';});
  return {art,h:145,tab,active:{name:tab,art:groups[k],x:k*146,w:145}};
}
function drawings(frame) {
  if(frame.polarFields)return polarRibbon(frame);
  if(frame.arrayFields)return arrayRibbon(frame);
  const tab=['Annotate','Hatch Creation','Hatch Editor','Block Editor'].includes(frame.tab)?frame.tab:'Home';
  const groups=tab.startsWith('Hatch')?hatchGroups(frame):tab==='Block Editor'?editorGroups:tab==='Home'?groupHome:groupAnnotate;
  let x=0, active=null, content=topChrome(tab,frame.tool,frame.documentName,frame);
  const extension=tab==='Home'&&['Break','Align'].includes(frame.tool);
  let extensionX=0;
  for(const g of groups){
    const expanded=extension&&g.name==='Modify';
    const selected=expanded||frame.tool===g.name||g.tools.some(t=>t.name===frame.tool);
    const commands=g.tools.map(t=>drawTool(t,frame)).join('');
    const caption=label(g.w/2,83,g.name,11.2,'middle')+down(g.w/2+g.name.length*2.8+6,78)+
      (frame.tool===g.name&&g.name==='Modify'?box(80,69,82,18,'none','#ffd078')+aim(136,80):'');
    const groupArt=box(0,0,g.w,88,'#354559')+box(0,68,g.w,20,selected?'#3c5369':'#303e50')+
      (g.extras?.(frame)||'')+commands+caption+box(g.w-1,2,1,85,'#536478');
    content+='<g transform="translate('+x+' 57)">'+groupArt+'</g>';
    if(selected)active={name:g.name,art:groupArt,w:g.w,x};
    if(expanded)extensionX=x;
    x+=g.w;
  }
  if(!active&&(frame.tool==='Application'||quickTools.includes(frame.tool))){
    active={name:'Quick Access',x:0,w:241,height:33,art:topChrome(tab,frame.tool,'',frame)};
  }
  if(x<ribbonW)content+=box(x,57,ribbonW-x,88,'#354559');
  if(extension){
    const drawer=box(0,0,232,24,'#354559','#65829e')+drawTool(small('Break',4,2,90,'Break','Break'),frame)+drawTool(small('Align',110,2,90,'Align','Align'),frame);
    content+=box(0,145,ribbonW,25,'#273340')+'<g transform="translate('+extensionX+' 145)">'+drawer+'</g>';
    if(active){active.art+='<g transform="translate(0 88)">'+drawer+'</g>';active.height=113;}
  }
  return {art:content,h:extension?170:145,active,tab};
}
function svg(art,w,h,desc) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+safe(desc)+'" font-family="Segoe UI, Arial, sans-serif" direction="ltr">'+art+'</svg>';
}

let ribbonCount=0;
export function mountRibbon(root) {
  const id='cad-ribbon-inspect-'+(++ribbonCount);
  root.classList.add('cad-real-ribbon');
  root.dir='ltr';
  root.innerHTML='<div class="cad-ribbon-overview"></div><div class="cad-ribbon-rail"><div class="cad-ribbon-detail" hidden></div><button type="button" class="cad-ribbon-zoom" aria-haspopup="dialog" aria-controls="'+id+'" dir="rtl"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>הגדלת סרגל הכלים</button></div><dialog id="'+id+'" class="cad-ribbon-dialog" aria-label="הגדלת סרגל הכלים" dir="rtl"><div class="cad-ribbon-dialog-bar"><strong>סרגל הכלים של AutoCAD</strong><button class="cad-ribbon-close" type="button" aria-label="סגירת ההגדלה">סגירה ✕</button></div><div class="cad-ribbon-scroll" dir="ltr" tabindex="0" aria-label="סרגל מוגדל, ניתן לגלול לצדדים"></div><p aria-live="polite">אפשר לגלול לצדדים וללחוץ על סמל כדי לזהות אותו.</p></dialog>';
  const overview=root.querySelector('.cad-ribbon-overview');
  const detail=root.querySelector('.cad-ribbon-detail');
  const zoom=root.querySelector('.cad-ribbon-zoom');
  const dialog=root.querySelector('dialog'),scroller=dialog.querySelector('.cad-ribbon-scroll');
  const description=dialog.querySelector('p');
  scroller.addEventListener('click',e=>{
    const command=e.target.closest('[data-command]');
    if(!command)return;
    scroller.querySelector('.inspected')?.classList.remove('inspected');
    command.classList.add('inspected');
    description.textContent='הכלי שנבחר בסרגל: '+command.dataset.command;
  });
  let latest=null, key='', latestArt='';
  function locate(){
    if(!latest)return;
    const a=latest.active;
    scroller.scrollLeft=a?Math.max(0,(a.x+a.w/2)*1.3-scroller.clientWidth/2):0;
  }
  function close(){if(dialog.open)dialog.close();}
  zoom.addEventListener('click',()=>{
    if(!latest)return;
    scroller.innerHTML=latestArt;
    description.textContent='אפשר לגלול לצדדים וללחוץ על סמל כדי לזהות אותו.';
    dialog.showModal();
    requestAnimationFrame(locate);
  });
  dialog.querySelector('.cad-ribbon-close').addEventListener('click',close);
  dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
  dialog.addEventListener('close',()=>zoom.focus({preventScroll:true}));
  dialog.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return;}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();e.stopPropagation();
      scroller.scrollBy({left:e.key==='ArrowRight'?100:-100});
    }
  });
  return frame=>{
    const next=[frame.tab,frame.tool,frame.target==='tool',frame.dropdown||frame.dropDown,frame.layer,frame.documentName,frame.spacing,frame.typingSpacing,frame.editingBlock,frame.readOnly,frame.arrayFields,frame.polarFields,frame.activeField].join('|');
    if(next===key)return;
    key=next;
    latest=drawings(frame);
    const description=latest.tab+' — '+(latest.active?latest.active.name+' — '+frame.tool:frame.workshop?'AutoCAD 2021':'AutoCAD 2026');
    latestArt=svg(latest.art,ribbonW,latest.h,description);
    overview.innerHTML=latestArt;
    const a=latest.active;
    detail.hidden=!a;
    detail.innerHTML=a?svg(a.art,a.w,a.height||88,'תקריב '+description):'';
    if(dialog.open){scroller.innerHTML=latestArt;locate();}
  };
}
