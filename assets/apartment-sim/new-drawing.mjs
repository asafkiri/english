// Original vector illustrations for opening and saving drawings. The yellow outline
// and the pointer anchor share coordinates in both the player and the zoom view.
const symbols = {
  page: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 14h8m-4-4v8',
  folder: 'M2 18V5h8l3 3h8v3 M2 19l3-8h17l-3 8z',
  save: 'M3 3h15l3 3v15H3z M7 3v7h10V3 M7 21v-7h10v7',
  edit: 'M3 18V3h16v5 M7 3v6h8V3 M10 18l9-9 3 3-9 9-4 1z',
  import: 'M10 8V2h7l5 5v15H10v-5 M2 12h12m-4-4 4 4-4 4',
  export: 'M14 8V2H2v20h12v-5 M9 12h13m-4-4 4 4-4 4',
  publish: 'M3 11h18v10H3z M12 16V2m-4 4 4-4 4 4',
  print: 'M6 8V2h12v6 M6 18H2V8h20v10h-4 M6 14h12v8H6z M17 11h1',
  wrench: 'M14 3a6 6 0 0 0-7 8l-5 6 4 4 6-6a6 6 0 0 0 8-7l-4 4-4-4z',
  close: 'M5 2h10l4 4v5 M5 2v19h6 M14 14l7 7m0-7-7 7',
  drawing: 'M3 3h18v18H3z M7 16l4-8 6 8z M7 6h2m6 0h2',
  sheets: 'M3 7V2h15v4 M6 10V5h15v14h-3 M2 9h14v13H2z M5 13h8m-8 4h5',
  history: 'M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5 M12 6v6l4 2',
  docs: 'M5 2h10l4 4v16H5z M8 10h8m-8 4h8m-8 4h5',
  desktop: 'M2 3h20v14H2z M12 17v4m-5 0h10',
  cloud: 'M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9z',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0m-2 5 7 7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  back: 'M21 12H3m7-7-7 7 7 7',
  plus: 'M12 3v18M3 12h18',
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
function application(drawing) {
  const rows=actions.map(([name,symbol],i)=>{
    const y=59+i*40;
    return icon(symbol,14,y+7,25,i===0?'#ffdb80':'#9edff3')+
      label(48,y+25,name,15,'white',i===0?700:400)+
      (name==='Save'?'':label(174,y+25,'›',21,'#c1def3'));
  }).join('');
  const choices=drawing
    ? label(211,87,'Create a new drawing',19,'white',700)+
      box(205,107,252,62,'#244e70')+icon('drawing',217,120,32,'#ffdb80')+
      label(260,133,'Drawing',19,'white',700)+label(260,154,'New drawing from a template',13)+
      icon('sheets',217,192,32,'#b6dbea')+label(260,201,'Sheet Set',18,'white',600)+
      label(260,223,'Manage a set of sheets',14)+focus(205,107,252,62,426,119)
    : label(211,87,'Recent Documents',19,'white',700)+label(211,116,'By Ordered List  ▾',15)+
      ['Drawing1.dwg','Practice.dwg'].map((file,i)=>icon('drawing',213,144+40*i,23,'#ffdb80')+
        label(247,162+40*i,file)).join('')+focus(6,59,184,40,156,80);
  return `<svg viewBox="0 0 470 510" preserveAspectRatio="xMinYMin meet" role="img" aria-label="${drawing?'New — Drawing':'A — New'}">
    ${box(1,1,468,508,'#19324d','#85b7d4',9)}
    ${box(197,48,265,415,'#305a83')}
    ${label(17,32,drawing?'A   ›   New':'A',20,'#ffdb80',700)}
    ${box(204,11,252,28,'#254966')}${label(215,31,'Search Commands',15,'#c9def1')}${icon('search',429,15,19,'#c9def1')}
    ${box(6,59,184,40,'#245d80')}${rows}${choices}
    ${label(280,490,'Options',14)}${label(363,490,'Exit AutoCAD',14)}
  </svg>`;
}
const templates = [
  'SheetSets','acad - Named Plot Styles','acad - Named Plot Styles3D','acad','acad3D',
  'acadISO - Named Plot Styles','acadISO - Named Plot Styles3D','acadiso','acadiso3D',
  'Tutorial-iArch','Tutorial-iMfg','Tutorial-mArch','Tutorial-mMfg'
];
function fileWindow({title,shortcut,location,files,preview,nameField,fileType,buttons}){
  const places=[['History','history'],['Documents','docs'],['Desktop','desktop'],['OneDrive','cloud']];
  const rail=places.map(([name,symbol],i)=>icon(symbol,51,113+i*75,32,'#17618b')+
    label(67,165+i*75,name,15,'#193954',500,'middle')).join('');
  return `${box(1,1,681,526,'#f6f9fc','#758da2',8)}
    ${box(1,1,681,41,'#19324d')}
    ${label(17,28,title,21,'white',700)}
    ${label(614,27,shortcut,16,'#ffdb80',600,'end')}${icon('cross',646,11,20,'white')}
    ${box(133,51,278,30,'white','#aebfce')}${location}${down(397,66)}
    ${icon('back',426,56,20,'#58788d')}${icon('up',456,56,20,'#58788d')}
    ${icon('cross',486,56,20,'#b24445')}${icon('folder',518,55,22,'#b26b0d')}${icon('plus',531,65,13,'#087457')}
    ${label(554,72,'Views ▾',14)}${label(617,72,'Tools ▾',14)}
    ${box(12,92,111,422,'#e1edf7')}${rail}
    ${box(133,92,280,340,'white','#c4d1db')}${label(149,114,'שם',15,'#54677b',500)}${files}
    ${label(426,113,'Preview')}${preview}
    ${label(134,466,'File name',15)}${box(228,445,320,29,'white','#aebfce')}
    ${nameField}${down(534,459)}
    ${label(134,505,'Files of type',15)}${box(228,483,320,29,'white','#aebfce')}
    ${label(238,503,fileType,15)}${down(534,497)}
    ${box(559,483,108,29,'white','#aebfce')}${label(587,504,'Cancel')}
    ${buttons}`;
}
function templatePicker(metric) {
  const files=templates.map((name,i)=>{
    const y=125+i*22;
    const mark=i===0?icon('folder',144,y,20,'#b26b0d'):
      box(144,y+2,27,17,'#734968')+label(146,y+15,'DWT',10,'white',700);
    return (name==='acadiso'?box(139,y,270,22,'#d4e9f8'):'')+mark+label(176,y+16,name,15);
  }).join('');
  const options=metric
    ? box(559,477,304,99,'white','#63798a',5)+
      label(572,501,'Open',17)+label(572,531,'Open with no Template - Imperial',17)+
      box(564,540,294,31,'#fff2c4')+label(572,562,'Open with no Template - Metric',17,'#152e48',700)+
      focus(564,540,294,31,843,555)
    : focus(634,443,34,33,662,466);
  const windowBody=fileWindow({
    title:'Select template',shortcut:'A   ›   New   ›   Drawing',
    location:label(62,73,'Look in')+icon('folder',140,54,22,'#b26b0d')+label(170,72,'Template'),
    files,preview:box(425,125,243,154,'#1c2f4b'),
    nameField:label(238,465,'acadiso'),fileType:'Drawing Template (*.dwt)',
    buttons:box(559,445,76,29,'white','#7393ac')+label(578,466,'Open',17)+
      box(635,445,32,29,'#e1edf7','#7393ac')+down(651,460)+options
  });
  return `<svg viewBox="0 0 870 584" role="img" aria-label="${metric?'Open with no Template - Metric':'Select template — החץ ליד Open'}">${windowBody}</svg>`;
}

export function saveDrawingDiagram(stage,filename) {
  const files=['BLOCKS','Fonts','טמפלט חשמל','שיעור 2'].map((name,i)=>{
    const y=128+i*28;
    const mark=i<2?icon('folder',145,y,23,'#b26b0d'):
      box(144,y+2,29,18,'#245e91')+label(146,y+15,'DWG',10,'white',700);
    return mark+label(181,y+17,name);
  }).join('');
  const preview=box(425,125,243,174,'#eef2f7','#c4d1db')+
    label(426,326,'Options')+box(425,338,243,94,'#f6f9fc','#c4d1db')+
    box(440,357,16,16,'white','#7891a7')+label(466,371,'Update sheet and view',15)+
    label(466,391,'thumbnails now',15);
  const selected=stage==='select';
  const nameField=(selected?box(234,448,121,23,'#235e98'):'')+
    `<text data-save-name="" x="238" y="465" font-size="16" fill="${selected?'white':'#223751'}">${filename}</text>`;
  let highlight=focus(227,443,322,33,400,462), target='File name';
  if(stage==='desktop'){
    highlight=focus(20,254,94,67,94,286);
    target='Desktop';
  }else if(stage==='confirm'){
    highlight=focus(558,443,110,33,647,462);
    target='Save';
  }
  const windowBody=fileWindow({
    title:'Save Drawing As',shortcut:'Ctrl + S',
    location:label(62,73,'Save in')+icon('desktop',140,54,22,'#17618b')+label(172,72,'שולחן העבודה'),
    files,preview,nameField,fileType:'AutoCAD 2018 Drawing (*.dwg)',
    buttons:box(559,445,108,29,'white','#7393ac')+label(613,466,'Save',17,'#223751',600,'middle')+highlight
  });
  return `<svg viewBox="-3 -3 690 535" role="img" aria-label="Save Drawing As — ${target}">${windowBody}</svg>`;
}
export function newDrawingDiagram(stage) {
  return stage==='application'||stage==='drawing' ? application(stage==='drawing') : templatePicker(stage==='metric');
}
