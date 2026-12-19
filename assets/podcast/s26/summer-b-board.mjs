import {summerB26} from '../../concepts-summer-b-2026.mjs?v=review26';
import {readParts} from '../../neutral-chapters.mjs';
import {box,text,lerp,mint,sky,gold,pale,pink,highlight,lens} from './board.mjs';

export const sections=[['intro','פתיחה'],['a','א׳'],['b','ב׳'],['c','ג׳'],['d','ד׳'],['summary','סיכום']];
export const cue=(start,id,title,caption,view,mark,formula=null,page=null)=>
 [start,id,title,caption,formula,page,view,mark];

// Keep the exact geometry of the worked answer. The original figure remains
// interactive in the bank. Only the copy on the board is revealed by time.
export function prepare(card){
 const parts=readParts(card.querySelector('.worked-example'));
 const vectors={};
 const drawing=parts.ג.node.querySelector('figure[data-study-view] svg');
 for(const group of drawing.querySelectorAll('g[data-layer]')){
  const key=group.dataset.layer;
  const paths=[...group.querySelectorAll('path')];
  if(paths.length!==3)continue;
  vectors[key]=paths.map((path,i)=>{
   const step=drawing.cloneNode(true);
   for(const layer of step.querySelectorAll('g[data-layer]')){
    if(layer.dataset.layer!==key){layer.remove();continue;}
    layer.removeAttribute('hidden');
    [...layer.querySelectorAll('path')].forEach((el,j)=>{
     if(j>i)el.remove();
     if(j===i)el.setAttribute('data-trace','');
    });
    [...layer.querySelectorAll('text')].forEach((el,j)=>{
     if(key==='v0'?j>i:i===0||(j===1&&i===1))el.remove();
    });
   }
   step.classList.remove('dia');
   return step.outerHTML;
  });
 }
 return {parts,vectors};
}
const palette={'#17334f':pale,'#205ca3':sky,'#00735d':mint,'#aa3320':pink,'#bd3721':pink,'#e4efff':'#234866','#dff4ed':'#20554e','#526981':'#95aec3','#e6effa':'#183347','#c57b15':gold,'--text':pale,'--blue':sky,'--teal':mint,'--muted':gold};
function fit(art,t){
 const f=lerp(t,0,1.6);
 return art.replace('<svg ','<svg width="720" height="430" preserveAspectRatio="xMidYMid meet" ')
  .replace(/#[0-9a-f]{6}/g,x=>palette[x]||x)
  .replace(/var\((--\w+)\)/g,(s,k)=>palette[k]||s)
  .replaceAll('fill="white"','fill="#142d40"')
  .replaceAll('stroke="white"','stroke="#527290"')
  .replace(/data-trace(="")?/g,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-f)+'"');
}

export function cards(items,t){
 const dy=400/items.length;
 return items.map(([label,value],i)=>{
  const y=15+i*dy,c=[sky,mint,gold,pink][i];
  return box(20,y,680,dy-10,'#183347')+box(684,y+10,6,(dy-30)*lerp(t,i*.3),c)
   +text(360,y+dy*.37,label,pale,26)+text(360,y+dy*.78,value,c,32);
 }).join('');
}

export function board(n,rows,sizes,areas,diagram,custom){
 const byId=new Map(rows.map(r=>[r[1],r]));
 const art=(i,j)=>summerB26.get('2026-summer-b-'+n)[i].states[j].art;
 const region=id=>areas[byId.get(id)[7]];
 const marks=id=>[[0,highlight(region(id))]];
 function draw(id,t,images,model){
  const [,,title,,,,view]=byId.get(id);
  if(view==='scan'){
   const [x,y,w,h]=region(id),[W,H]=sizes[0];
   const r=[Math.max(0,x-12),Math.max(0,y-16),Math.min(W-x+12,w+24),Math.min(H-y+16,h+32)];
   // Crop in the scan’s own ratio so the next question line never leaks into the lens.
   const scale=Math.min(720/r[2],430/r[3]),sw=r[2]*scale,sh=r[3]*scale;
   return lens(images[0],W,H,r,highlight(region(id))).replace('width="720" height="430"',
    'x="'+(720-sw)/2+'" y="'+(430-sh)/2+'" width="'+sw+'" height="'+sh+'"');
  }
  if(custom[view])return custom[view](t,id,model);
  if(/^v\d-\d$/.test(view))return fit(model.vectors[view.slice(0,2)][+view[3]-1],t);
  const match=/^bank(\d)(\d)$/.exec(view);
  let svg=match?art(+match[1],+match[2]):diagram(view,title,model?.parts,art);
  if(view==='bank51'||view==='bank52'){
   // Follow the real photometric curve on the shared scan.
   svg=svg.replace(/<path (?=[^>]*stroke="#205ca3")/g,'<path data-trace ');
  }
  return fit(svg,t);
 }
 return {draw,marks};
}
