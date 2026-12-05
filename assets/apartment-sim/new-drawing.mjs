// Original vector illustrations for opening and saving drawings. The yellow outline
// and the pointer anchor share coordinates in both the player and the zoom view.
import {original} from './save-example.mjs';
const symbols = {
  wrench: 'M14 3a6 6 0 0 0-7 8l-5 5 4 4 5-5a6 6 0 0 0 8-7l-4 4-4-4z',
  sheets: 'M3 7V2h15v4 M6 10V5h15v14h-3 M2 9h14v13H2z M5 13h8m-8 4h5',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0m-2 5 7 7',
  cross: 'M5 5l14 14M19 5 5 19'
};
function icon(name, x, y, size, color) {
  return `<path transform="translate(${x} ${y}) scale(${size/24})" d="${symbols[name]}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function box(x,y,w,h,fill,stroke='none',radius=3) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
}
function label(x,y,text,size=16,color='currentColor',weight=400,anchor='start') {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${text}</text>`;
}
function focus(x,y,w,h,aimX,aimY) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="#172f48" stroke-width="5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="#ffcb48" stroke-width="3"/>
    <rect class="chosen" x="${aimX}" y="${aimY}" width="1" height="1" fill="transparent"/>`;
}
function down(x,y) {
  return `<path d="M${x-5} ${y-2}h10l-5 6z" fill="#263c54"/>`;
}
const actions = [
  ['New','page'],['Open','folder'],['Save','save'],['Save As','edit'],
  ['Import','import'],['Export','export'],['Publish','publish'],['Print','print'],
  ['Drawing Utilities','wrench'],['Close','close']
];
function commandIcon(name,x,y){
  const file='<path d="M3 4h23l9 9v22H3z" fill="#f8fbff"/><path d="M26 4v10h9" stroke="#839bc2" fill="#dfeafa"/>';
  const disk='<path d="M1 2h34v34H5l-4-4z" fill="#f4f8fe"/><path d="M8 2h18v14H8zM9 26h19v10H9z" fill="#c1d2e9" stroke="#7085a2"/><path d="M14 29v5" stroke="#415577"/>';
  const arrow='<path d="M0 9h12V5l10 8-10 8v-4H0z" fill="#52cef4" stroke="#2179a4"/>';
  const art={
    page:file,folder:'<path fill="#f1f6ff" d="M1 5h13l4 5h14v5H9L1 34zM10 17h29l-8 17H3z"/>',
    save:disk,edit:disk+'<path d="M18 36l2-8 13-13 6 6-13 13z" fill="#ffc97e" stroke="#567491"/>',
    import:file+arrow,export:file+'<g transform="translate(18 12)">'+arrow+'</g>',
    publish:file+arrow+'<path fill="#fff" stroke="#657b9e" d="M12 24h27l-8 9H5z"/>',
    print:'<path fill="#f2f7ff" d="M7 2h24v10H7zM1 13h36v16H1z"/><path fill="#a8d9f5" stroke="#517194" d="M7 23h24v13H7z"/>',
    wrench:file+icon('wrench',10,12,23,'#526887'),
    close:file+box(21,21,16,16,'#d35b89')+icon('cross',21,21,16,'white')
  };
  return '<g transform="translate('+x+' '+y+')">'+art[name]+'</g>';
}
function application(drawing) {
  const rows=actions.map(([name,symbol],i)=>{
    const y=90+i*51;
    return commandIcon(symbol,22,y+6)+
      (name==='Drawing Utilities'?label(68,y+21,'Drawing',14)+label(68,y+38,'Utilities',14):label(68,y+31,name,15))+
      (name==='Save'?'':'<path d="M157 '+(y+21)+'l5 5-5 5z" fill="white"/>');
  }).join('');
  const choices=drawing
    ? label(197,81,'Create a new drawing',16,'white',700)+box(197,96,274,1,'#8caacc')+
      box(193,105,282,66,'#315484')+glyph('dwg',202,115,40)+
      label(250,125,'Drawing',16,'white',700)+label(250,145,'Start a new drawing with a selected',14)+
      label(250,163,'drawing template file.',14)+commandIcon('page',206,195)+icon('sheets',219,190,24,'#e4b752')+
      label(250,200,'Sheet Set',16,'white',600)+label(250,219,'Create a sheet set data file that',14)+
      label(250,237,'manages drawing layouts, file paths,',14)+label(250,255,'and project data.',14)+focus(193,105,282,66,446,122)
    : glyph('history',193,49,25)+label(223,68,'Recent Documents',16)+label(198,103,'By Ordered List  ▾     ☰  ▾',15)+
      ['Drawing1.dwg','Practice.dwg'].map((file,i)=>glyph('dwg',199,130+33*i,22)+
        label(225,147+33*i,file,15)+label(460,147+33*i,'⋮',20)).join('')+focus(4,90,169,51,142,117);
  return `<svg viewBox="0 0 494 655" preserveAspectRatio="xMinYMin meet" role="img" aria-label="${drawing?'New — Drawing':'A — New'}" font-family="Segoe UI,Arial,sans-serif" color="white">
    ${box(1,1,492,653,'#314975','#1e304b',0)}
    ${box(179,41,305,566,'#3d5d8d','#243957',0)}
    ${glyph('history',110,52,25)}${glyph('folder',140,52,24)}
    ${box(179,9,305,24,'#425f97','#263f6d',0)}${label(183,26,'Search Commands',14,'#d0def4')}${icon('search',461,11,19,'white')}
    ${drawing?box(4,90,169,51,'#182d51','none',0):''}${rows}${choices}
    ${box(12,395,158,1,'#8caacc')}${box(12,547,158,1,'#8caacc')}
    ${box(253,615,57,26,'none','#8caacc',0)}${label(258,633,'Options',13)}
    ${box(320,615,164,26,'none','#8caacc',0)}${label(324,633,'Exit Autodesk AutoCAD 2026',12)}
  </svg>`;
}
const templates = [
  'SheetSets','acad - Named Plot Styles','acad - Named Plot Styles3D','acad','acad3D',
  'acadISO - Named Plot Styles','acadISO - Named Plot Styles3D','acadiso','acadiso3D',
  'Tutorial-iArch','Tutorial-iMfg','Tutorial-mArch','Tutorial-mMfg'
];
// Both Windows file dialogs use the same geometry. Keep the Open menu outside
// the window frame and reserve space for it even before it opens.
function glyph(kind,x,y,size){
  const page='<path d="M5 1h13l8 8v22H5z" fill="#fff" stroke="#58728e"/><path d="M18 1v8h8" fill="#c8daec" stroke="#58728e"/>';
  const folder='<path fill="#e6a043" d="M1 5h12l3 4h15v18H1z"/><path fill="#ffc966" d="M1 11h30v15H1z"/><path fill="#efac4a" d="M2 14h28v12H2z"/>';
  const art={
    app:'<path fill="#bc1145" d="M3 1h21l5 5v25H3z"/><path fill="#f23668" d="M3 1h5v26l-5 4z"/><path fill="#620924" d="M8 24h21v7H8z"/>'+label(17,20,'A',20,'white',700,'middle')+label(18,30,'CAD',6,'white',700,'middle'),
    history:'<circle cx="9" cy="9" r="8" fill="white" stroke="#788eac"/><path d="M9 3v6h5" stroke="#263950" fill="none"/><g transform="translate(10 2) scale(.8)">'+page+'</g><path fill="#087be3" d="M4 11h19v20l-9-8-10 8z"/><circle cx="17" cy="16" r="2" fill="white"/>',
    docs:'<path d="M1 4h10l3 3h17v20H1z" fill="#376598"/><path d="M1 9h29v17H1z" fill="#679ad1"/><path d="M6 16h17m-17 4h17m-17 3h17" stroke="#fff"/><path fill="#fff" d="M15 10h7v4h-7z"/>',
    desktop:'<path fill="#005bb7" d="M1 3h30v24H1z"/><path fill="#058fe5" d="M2 4h28v21H2z"/><path fill="#14c4f0" d="M2 4h28v4L2 22z"/><path d="M1 27h30" stroke="#123e7c"/>',
    cloud:'<path fill="#0366c9" d="M1 5h11l3 3h16v20H1z"/><path fill="#129bea" d="M1 10h29v17H1z"/><path fill="white" d="M10 23a4 4 0 0 1 0-8 6 6 0 0 1 11 0 4 4 0 1 1 1 8z"/><path fill="#bbddff" d="M12 23l8-8 3 1-7 7z"/>',
    folder, up:folder+'<path fill="#166ac3" d="M19 29l7-11 6 11h-4v3h-6v-3z"/>',
    create:folder+'<path stroke="#239356" stroke-width="3" d="M19 25h13m-6-6v13"/>',
    dwg:page+'<path fill="#096cba" d="M6 4h11v6h8v18H6z"/><path d="M7 12h9l7 6m-13-9v12" stroke="#a6efff" fill="none" stroke-width="2"/><path fill="#f4c248" d="M6 19l19 4v7H6z"/>'+label(15,29,'DWG',6,'#152d48',700,'middle'),
    dwt:page+box(2,15,27,14,'#72223f','none',0)+label(15,26,'DWT',10,'white',700,'middle')
  };
  return '<g transform="translate('+x+' '+y+') scale('+size/32+')">'+art[kind]+'</g>';
}
function comboArrow(x,y){
  return '<path d="M'+(x-4)+' '+(y-2)+'l4 4 4-4" fill="none" stroke="#647283"/>';
}
function fileWindow({title,location,files,preview,nameField,fileType,buttons}){
  const places=[['History','history'],['Documents','docs'],['Desktop','desktop'],['OneDrive','cloud']];
  const rail=places.map(([name,symbol],i)=>glyph(symbol,59,90+i*72,36)+
    label(77,147+i*72,name,15,'#13253b',400,'middle')).join('');
  return '<g font-family="Segoe UI, Tahoma, Arial, sans-serif" color="#121922">'+
    box(1,1,738,603,'#f2f2f2','#8b97a6',7)+
    box(2,2,736,34,'#f0f6fc','none',6)+glyph('app',9,7,21)+label(36,24,title,16)+icon('cross',710,8,20,'#1e2731')+
    box(160,44,286,24,'white','#adb4ba',0)+location+comboArrow(435,56)+
    '<path d="M476 53h-9v-5l-10 8 10 8v-5h9z" fill="#8597b1"/>'+
    glyph('up',484,45,21)+icon('cross',511,44,23,'#c13f46')+glyph('create',542,45,21)+
    label(609,62,'Views',14)+down(661,56)+label(679,62,'Tools',14)+down(723,56)+
    box(8,80,138,511,'#d7e8f9','#98aec3',0)+rail+
    box(159,80,289,394,'white','#e2e2e2',0)+label(166,100,'שם',15)+
    '<path d="M333 90l4-4 4 4" stroke="#768397" fill="none"/>'+files+
    box(185,480,76,3,'#929eae','none',1)+preview+
    label(160,542,'File name:',14)+box(247,524,391,24,'white','#adb4ba',0)+
    nameField+comboArrow(628,536)+label(160,580,'Files of type:',14)+
    box(247,562,391,24,'white','#adb4ba',0)+label(252,579,fileType,14)+comboArrow(628,574)+
    box(644,562,85,24,'#fafafa','#c4c4c4',2)+label(686,579,'Cancel',14,'currentColor',400,'middle')+
    buttons+'</g>';
}
function templatePicker(metric) {
  const files=templates.map((name,i)=>{
    const y=106+i*22;
    return (name==='acadiso'?box(161,y,285,22,'#e0ebf7','#bbd1e8',0):'')+
      glyph(i?'dwt':'folder',164,y,21)+label(186,y+16,name,15);
  }).join('');
  const options=metric
    ? box(644,550,279,80,'#fafafa','#a5a5a5',4)+
      label(682,569,'Open',15)+label(682,594,'Open with no Template - Imperial',15)+
      box(648,603,271,24,'#e6f1fb')+label(682,620,'Open with no Template - Metric',15)+
      focus(648,603,271,24,664,616)
    : focus(711,522,19,28,724,540);
  const windowBody=fileWindow({
    title:'Select template',
    location:label(100,62,'Look in:',14)+glyph('folder',164,46,20)+label(185,61,'Template',14),
    files,preview:box(459,89,270,336,'none','#e1e1e1',0)+box(464,78,59,19,'#f2f2f2')+
      label(466,95,'Preview',14)+box(459,119,270,156,'#202b41','none',0),
    nameField:(metric?'':box(251,527,49,18,'#0078d4','none',0))+label(252,541,'acadiso',14,metric?'currentColor':'white'),
    fileType:'Drawing Template (*.dwt)',
    buttons:box(644,524,66,24,'#fafafa','#82a9cc',2)+label(677,541,'Open',14,'currentColor',400,'middle')+
      box(711,524,18,24,'#fafafa','#82a9cc',2)+down(720,536)+options
  });
  return `<svg viewBox="-2 -2 930 638" role="img" aria-label="${metric?'Open with no Template - Metric':'Select template — החץ ליד Open'}">${windowBody}</svg>`;
}

export function saveDrawingDiagram(stage,filename) {
  const files=['BLOCKS','Fonts',original+'.dwg'].map((name,i)=>{
    const y=106+i*24;
    return glyph(i<2?'folder':'dwg',165,y,21)+label(188,y+16,name,15);
  }).join('');
  const preview=box(459,89,270,222,'none','#d4d4d4',0)+box(464,79,56,19,'#f2f2f2')+
    label(466,95,'Preview',14)+box(459,326,270,148,'none','#d4d4d4',0)+box(464,316,56,19,'#f2f2f2')+
    label(466,331,'Options',14)+box(472,357,15,15,'#fcfcfc','#858585',2)+
    label(491,369,'Update sheet and view',14)+label(491,386,'thumbnails now',14);
  const selected=stage==='select';
  const nameField=(selected?box(251,527,64,18,'#0078d4','none',0):'')+
    `<text data-save-name="" x="252" y="541" font-size="14" fill="${selected?'white':'#151515'}">${filename}</text>`;
  let highlight=focus(247,523,391,26,447,539), target='File name';
  if(stage==='desktop'){
    highlight=focus(32,230,90,67,109,266);
    target='Desktop';
  }else if(stage==='confirm'){
    highlight=focus(643,523,87,26,716,539);
    target='Save';
  }
  const windowBody=fileWindow({
    title:'Save Drawing As',
    location:label(99,62,'Save in:',14)+glyph('desktop',164,46,20)+label(187,61,'שולחן העבודה',14),
    files,preview,nameField,fileType:'AutoCAD 2018 Drawing (*.dwg)',
    buttons:box(644,524,85,24,'#fafafa','#c4c4c4',2)+label(686,541,'Save',14,'currentColor',400,'middle')+highlight
  });
  return `<svg viewBox="-3 -3 746 611" role="img" aria-label="Save Drawing As — ${target}">${windowBody}</svg>`;
}
export function newDrawingDiagram(stage) {
  return stage==='application'||stage==='drawing' ? application(stage==='drawing') : templatePicker(stage==='metric');
}
