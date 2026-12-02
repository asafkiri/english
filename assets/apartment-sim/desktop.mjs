const course = 'Shared (Y:)　›　תיקיית הקורס';
const installation = 'C:\\Program Files\\Autodesk\\AutoCAD 2021';
const fonts = [['FONTS','folder'],['FONTS_Hebrew','folder'],['@extfont2','font'],['AAC_FIX','font'],['AAC_HEB','font'],['AAC_NUMS','font']];
const folders = {
  drives: ['This PC', [['Local Disk (C:)','drive'],['Shared (Y:)','drive'],['Private (Z:)','drive']]],
  shared: ['Shared (Y:)', [['תיקיית הקורס','folder']]],
  course: [course, [['BLOCKS','folder'],['Fonts','folder'],['01.12','DWG'],['EL','plot'],['טמפלט חשמל.bak','BAK'],['טמפלט חשמל','DWG'],['קובץ דוגמאות לבלוקים חשמל','DWG']]],
  source: [course+'　›　Fonts', fonts],
  install: [installation, [['Fonts','folder']]],
  destination: [installation+'\\Fonts', fonts]
};
const shape = {
  pc:'<rect x="2" y="3" width="20" height="14" rx="1.5" fill="#b9deef"/><path d="M7 21h10m-5-4v4"/>',
  app:'<rect x="2" y="2" width="20" height="20" rx="2" fill="#fbf7f3"/><path d="m6 18 5-13h3l4 13m-10-4h8" stroke="#b62333" stroke-width="3"/>',
  drive:'<path d="M4 6h16l2 10v4H2v-4z" fill="#c1d0d7"/><path d="M2 16h20m-6 2h3"/>',
  folder:'<path d="M2 6h8l2 2h10v12H2z" fill="#f5cc64"/>',
  file:'<path d="M5 2h10l4 5v15H5z" fill="#fff"/><path d="M14 2v6h5m-11 5h8m-8 4h6"/>'
};
function icon(type){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#425569" stroke-width="1.4">'+(shape[type]||shape.file)+'</g></svg>';
}
function entry(label,type,choice){
  const kind={folder:'File folder',font:'AutoCAD SHX',DWG:'DWG File',BAK:'BAK File',plot:'Plot style'};
  return '<div class="win-item" '+(label===choice?'data-win-target':'')+'>'+icon(type)+'<bdi>'+label+'</bdi><small>'+(kind[type]||'')+'</small></div>';
}
function context(label,choice){
  return '<div class="win-menu" '+(label===choice?'data-win-target':'')+'>'+label+'</div>';
}
function dialog(state,choice){
  const selected=label=>'<div class="win-option" '+(label===choice?'data-win-target':'')+'>'+label+'</div>';
  if(state==='copying')return '<aside class="win-alert"><strong>0% complete</strong><p>Copying 865 items from Fonts to Fonts</p><progress value="0" max="100"></progress></aside>';
  if(state==='replace')return '<aside class="win-alert"><strong>Replace or Skip Files</strong><p>The destination has 863 files with the same names</p>'+selected('Replace the files in the destination')+selected('Skip these files')+'</aside>';
  if(state==='permission'||state==='continue')return '<aside class="win-alert"><strong>Destination Folder Access Denied</strong><p>You’ll need to provide administrator permission to copy to this folder.</p><div class="win-check" '+(state==='permission'?'data-win-target':'')+'>'+(state==='continue'?'☑':'☐')+' Do this for all current items</div>'+selected('Continue')+'</aside>';
  return '';
}
export function drawDesktop(host,frame){
  const {desktop:state,choice}=frame;
  const desktop=state==='desktop'||state==='shortcut';
  let contents='';
  if(desktop){
    contents='<div class="win-icons">'+entry('This PC','pc',choice)+entry('AutoCAD 2021','app',choice)+'</div>';
    if(state==='shortcut')contents+=context('Open file location',choice);
  }else{
    const [path,rows]=folders[state]||folders.destination;
    contents='<div class="win-explorer"><header>File Explorer</header><div class="win-address">↑　 ▣　 <bdi>'+path+'</bdi></div><div class="win-list '+(state==='source'?'win-selection':'')+'">'+rows.map(([name,type])=>entry(name,type,choice)).join('')+'</div>';
    if(state==='destination')contents+='<div class="win-blank" data-win-target></div>';
    if(state==='paste')contents+=context('Paste',choice);
    contents+='<footer>'+(state==='source'?'390 items selected':'')+'</footer></div>'+dialog(state,choice);
  }
  host.innerHTML='<div class="win-desktop" dir="ltr">'+contents+'<div class="win-taskbar" aria-hidden="true">⊞　 ▣</div></div>';
}
