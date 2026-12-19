import {summerB26} from '../../concepts-summer-b-2026.mjs?v=review26';
import {highlight,lens,pale,sky,mint,gold,pink,lerp,box} from './board.mjs';
export {cue,cards} from './summer-b-board.mjs';
const colors={'#17334f':pale,'#205ca3':sky,'#00735d':mint,'#aa3320':pink,'#bd3721':pink,'#e4efff':'#234866','#dff4ed':'#20554e','#526981':'#95aec3','#e6effa':'#183347','#c57b15':gold,'--text':pale,'--blue':sky,'--teal':mint,'--muted':gold};
export const region=(p,area,...marks)=>({p,area,marks,scale:1,art:''});
export const scanRegion=(p,raw,scale=1)=>({p,...raw,scale});
function fit(art,t){
 const hasScan=art.includes('<image ');
 if(hasScan)return art.replace('<svg ','<svg width="720" height="430" preserveAspectRatio="xMidYMid meet" ').replace(/(<svg[^>]*>)/,'$1<rect width="100%" height="100%" rx="8" fill="#f8fbff"/>');
 return art.replace('<svg ','<svg width="720" height="430" preserveAspectRatio="xMidYMid meet" ')
  .replace(/#[0-9a-f]{6}/g,x=>colors[x]||x)
  .replace(/var\((--\w+)\)/g,(s,k)=>colors[k]||s)
  .replaceAll('fill="white"','fill="#142d40"').replaceAll('stroke="white"','stroke="#527290"')
  .replace(/data-trace(="")?/g,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,0,1.6))+'"');
}
export function board(n,rows,sizes,regions,custom){
 const byId=new Map(rows.map(r=>[r[1],r]));
 const get=id=>regions[byId.get(id)[7]];
 const ms=r=>r.marks.length?r.marks:[r.area];
 const marks=id=>{const r=get(id);return [[r.p,ms(r).map(a=>highlight(a.map(v=>v/r.scale))).join('')]]};
 function draw(id,t,images,model){
  const r=get(id),view=byId.get(id)[6];
  if(view==='scan'){
   const [W,H]=sizes[r.p].map(v=>v*r.scale);
   const [,,w,h]=r.area,scale=Math.min(720/w,430/h),sw=w*scale,sh=h*scale;
   return lens(images[r.p]||'scan.webp',W,H,r.area,r.art+ms(r).map(highlight).join('')).replace('width="720" height="430"', 'x="'+(720-sw)/2+'" y="'+(430-sh)/2+'" width="'+sw+'" height="'+sh+'"');
  }
  if(custom[view])return custom[view](t,id,model);
  const m=/^bank(\d)(\d)$/.exec(view);
  return fit(summerB26.get('2026-summer-b-'+n)[+m[1]].states[+m[2]].art,t);
 }
 return {marks,draw};
}
