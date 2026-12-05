// The lower edge has two different Model controls: the drawing tab on the left and
// model/paper space among the drafting aids on the right. Preserve their positions.
import {dynamicInputGlyph} from './dynamic-input-icon.mjs';
const controls = [
  ['model','MODEL','Model Space','מרחב המודל שבו משרטטים את הדירה בגודל מלא.'],
  ['grid','M3 4h18v16H3z M9 4v16m6-16v16M3 9h18m-18 5h18','Grid Display · F7','מציג ומסתיר את רשת הרקע.'],
  ['snap','M4 5h2m3 0h2m3 0h2m3 0h2M4 11h2m3 0h2m3 0h2m3 0h2M4 17h2m3 0h2m3 0h2m3 0h2','Snap Mode · F9','מגביל את תנועת הסמן למרווחים קבועים.'],
  ['dyn',dynamicInputGlyph,'Dynamic Input · F12','מציג ליד הסמן שדות להזנת פקודות ומידות. F12 מפעיל ומכבה; לחיצה ימנית על הכפתור פותחת את ההגדרות.'],
  ['ortho','M4 3v17h17 M4 15h5v5','Ortho Mode · F8','מגביל את כיוון התנועה לאופקי או לאנכי.'],
  ['polar','M19 8a8 8 0 1 0 1 7 M12 12l9-8','Polar Tracking · F10','עוקב אחרי כיוונים בזוויות מוגדרות.'],
  ['iso','M3 19l9-14 9 14m-17-7 14 7','Isometric Drafting','בוחר מישור עבודה לשרטוט איזומטרי.'],
  ['tracking','M2 19l7-6m3-2 9-8 M3 4v4m-2-2h4m11 13h6','Object Snap Tracking · F11','עוזר ליישר נקודה חדשה ביחס לנקודות הצמדה.'],
  ['osnap','M3 3h16v16H3z M9 9h12v12H9z','Object Snap · F3','מצמיד לנקודות מדויקות. בתפריט שליד הכפתור אפשר לסמן Endpoint.'],
  ['lw','M2 5h19m-19 6h19 M2 17h19m-19 2h19','Lineweight','משנה את תצוגת עובי הקווים על המסך.'],
  ['tp','M3 3h12v12H3z M9 9h12v12H9z M10 12l2-2m-2 5 5-5','Transparency','מציג שקיפות של עצמים בשרטוט.'],
  ['anno','M4 18l8-14 8 14z M8 14h8m-4-6v9','Annotation Visibility','קובע אילו עצמים בעלי קנה מידה להערות יוצגו.'],
  ['auto','M4 19l8-14 6 11 M8 15h7m5 0v8m-4-4h8','AutoScale','שולט בהוספת קנה מידה לעצמים מסוג Annotative.'],
  ['scale','1:1','Annotation Scale','קנה המידה הנוכחי להערות.'],
  ['workspace','M10 3h4l1 3 3-1 2 3-2 3 2 3-2 3-3-1-1 3h-4l-1-3-3 1-2-3 2-3-2-3 2-3 3 1z M15 11a3 3 0 1 0-6 0 3 3 0 0 0 6 0','Workspace Switching','בוחר סביבת עבודה, למשל Drafting & Annotation.'],
  ['annotate','M3 12h18M12 3v18','Annotation Monitor','מציג התראה ליד הערה או מידה שאיבדה שיוך.'],
  ['isolate','M3 13h7v7H3z M15 4l5 8H10z M21 17a3 3 0 1 0 .1 0','Isolate Objects','מבודד או מסתיר זמנית עצמים נבחרים.'],
  ['clean','M3 4h18v15H3z M7 15l9-8m-4 0h4v4','Clean Screen · Ctrl+0','מגדיל את אזור השרטוט באמצעות הסתרת רכיבי ממשק.'],
  ['custom','M3 5h18M3 12h18M3 19h18','Customization','בוחר אילו כפתורים יופיעו בשורת המצב.']
];
const get=id=>document.getElementById(id);
let frame,selected='osnap';
function statusSvg(large=false){
  let x=535;
  const cells=controls.map(([id,draw,label])=>{
    const word=id==='model'||id==='scale';
    const wide=word?(id==='model'?62:44):31;
    const arrow=['snap','polar','tracking','osnap','scale','workspace'].includes(id);
    const lit=frame.statusId===id||(id==='ortho'&&frame.keys==='F8')||(id==='osnap'&&frame.tool==='Object Snap')||(id==='dyn'&&frame.target==='status'&&frame.keys==='F12');
    const on=({grid:frame.grid!==false,tracking:frame.tracking!==false,anno:true,snap:frame.snapMode,polar:frame.polar})[id]||id==='osnap'&&frame.osnap||id==='ortho'&&frame.ortho||id==='dyn'&&frame.dynamic;
    const current=x;x+=wide+(arrow?9:0);
    const focus=id==='dyn'&&frame.inputComparison;
    const fill=focus?(on?'#147ac4':'#414851'):lit?'#735e36':on?'#39749d':'#334456';
    const glyphColor=focus?'white':lit?'#ffd27b':'#d7e9f4';
    const detail=word?'<text x="6" y="21" fill="white" font-size="15">'+(id==='model'&&frame.layout?'PAPER':draw)+'</text>':id==='dyn'?'<g transform="translate(4 4)" color="'+glyphColor+'">'+draw+'</g>':'<path transform="translate(4 4)" d="'+draw+'" fill="none" stroke="'+glyphColor+'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<g transform="translate('+current+' 0)" '+(large?'role="button" tabindex="0" data-help="'+id+'" aria-label="'+label+'"':'')+'><title>'+label+'</title><rect data-status="'+id+'" x="0.7" y="1.3" width="'+(wide+(arrow?9:0)-1.5)+'" height="28" rx="2" fill="'+fill+'" stroke="'+(focus?'#ffcf56':lit?'#ffda80':large&&selected===id?'#b1e6f3':'#526373')+'" stroke-width="'+(focus||lit?3:1)+'"/>'+detail+(arrow?'<path data-status-arrow="'+id+'" d="M'+(wide-1)+' 12h7l-3.5 4z" fill="#cddae7"/>':'')+'</g>';
  }).join('');
  const coords=(frame.point||[]).join(', ');
  return '<svg viewBox="0 0 '+(x+2)+' 32" xmlns="http://www.w3.org/2000/svg" aria-label="לשוניות המודל והגיליונות, רשת, הצמדות, קנה מידה והגדרות" font-family="Segoe UI,Arial,sans-serif"><rect width="100%" height="32" fill="#273748"/><path d="M7 9h16m-16 5h16m-16 5h16" stroke="#c7d3dd" stroke-width="2"/><rect data-aim="layouttab" x="109" y="2" width="68" height="25" fill="'+(frame.layout?'#4b6179':'none')+'" stroke="'+(frame.target==='layouttab'?'#ffd381':'none')+'" stroke-width="2"/><path data-aim="modeltab"  d="M37 2h74l-7 27H30z" fill="'+(frame.layout?'none':'#4b6179')+'" stroke="'+(frame.target==='modeltab'?'#ffd381':'none')+'" stroke-width="2"/><g fill="#f3f6fa" font-size="15"><text x="44" y="21" font-weight="700">Model</text><text x="117" y="21">Layout1</text><text x="190" y="21">Layout2</text><text x="267" y="22" font-size="21">+</text></g><path d="M177 6l-4 20m79-20-4 20" stroke="#748699"/><text x="510" y="21" text-anchor="end" font-size="12" fill="#a6bdca">'+coords+'</text>'+cells+'</svg>';
}
const detailDialog=get('statusDialog');
export function updateStatus(f){
  frame=f;
  get('cadStatus').innerHTML=statusSvg();
  if(f.inputComparison){
    // Magnify the actual status strip, keeping the adjacent Snap and Ortho icons.
    const svg=get('cadStatus').firstElementChild.cloneNode(true);
    const cell=svg.querySelector('[data-status="dyn"]').parentNode;
    const x=Number(cell.getAttribute('transform').match(/[0-9]+/)[0]);
    svg.setAttribute('viewBox',(x-40)+' -2 102 36');
    get('dynStrip').replaceChildren(svg);
  }
  if(detailDialog.open)refreshDetail();
}
function refreshDetail(){
  get('statusLarge').innerHTML=statusSvg(true);
  const [, ,label,exp]=controls.find(row=>row[0]===selected);
  get('statusInfo').textContent=label+' — '+exp;
}
function inspect(){
  selected=frame.inputComparison?'dyn':frame.statusId||(frame.keys==='F8'?'ortho':frame.target==='status'&&frame.keys==='F12'?'dyn':frame.tool==='Object Snap'?'osnap':selected);
  refreshDetail();detailDialog.showModal();
  get('statusLarge').querySelector('[data-help="'+selected+'"]').scrollIntoView({block:'nearest',inline:'center'});
}
get('inspectStatus').addEventListener('click',inspect);
get('cadStatus').addEventListener('click',inspect);
get('statusClose').onclick=()=>detailDialog.close();
detailDialog.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key.startsWith('Arrow'))e.stopPropagation();});
function choose(e){
  const button=e.target.closest('[data-help]');if(!button)return;
  selected=button.dataset.help;refreshDetail();get('statusLarge').querySelector('[data-help="'+selected+'"]').focus({preventScroll:true});
}
get('statusLarge').onclick=choose;
get('statusLarge').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(e);}};
