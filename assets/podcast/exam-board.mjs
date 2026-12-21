// The 2025 papers use the same scans, controls and bank artwork conventions.
import {box,text,lerp,pale,sky,mint,gold,pink,line,lens,highlight} from './s26/board.mjs';
function fit(svg,t){
 // Keep the bank's original white palette so the small Hebrew labels remain legible.
 return svg.replace('<svg ','<svg width="720" height="430" preserveAspectRatio="xMidYMid meet" ')
   .replace(/(<svg[^>]*>)/,'$1<rect width="100%" height="100%" rx="6" fill="#f7fbff"/>')
   .replace(/data-trace(="")?/g,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t))+'"');
}
export function cards(items,t){
 const dy=400/items.length;
 return items.map(([label,value],i)=>{const y=13+i*dy,c=[sky,mint,gold,pink,sky][i%5];return box(16,y,688,dy-8,'#183347')+box(683,y+9,6,(dy-26)*lerp(t,i*.25),c)+text(360,y+dy*.34,label,pale,items.length>4?22:26)+text(360,y+dy*.74,value,c,items.length>4?25:32)}).join('');
}
export function bars(items,t,max= Math.max(...items.map(x=>x[1])),threshold=null){
 const dy=390/items.length;
 let out=items.map(([label,value,unit,c=sky],i)=>{const y=15+i*dy;return text(32,y+27,label,pale,26,/[א-ת]/.test(label)?'end':'start')+text(688,y+27,value+' '+unit,c,26,/[א-ת]/.test(unit)?'start':'end')+box(32,y+43,656,22,'#183347')+box(32,y+43,656*value/max*lerp(t,i*.25),22,c)}).join('');
 if(threshold!==null){const x=32+656*threshold/max;out+=line(x,42,x,397,gold,3,'stroke-dasharray="7 7"')+text(x,425,String(threshold),gold,21)}
 return out;
}
export function row(at,id,view,region,formula,reference,title,caption){return [at,id,title,caption,formula||null,reference||null,view,region]}
export function parse(raw,refs={}){
 return raw.trim().split('\n').filter(l=>l.trim()).map(l=>{
  const fields=l.split('|');
  if(fields.length!==8) throw new Error('Incorrect number of cue fields: '+l);
  const [s,id,view,region,f,ref,title,caption]=fields;
  if(!caption)throw new Error('Incomplete narrated cue: '+l);
  return row(Number(s),id,view,region,f,refs[ref]||ref,title,caption);
 });
}
export function makeTrack({dimensions,regionSets,art,layoutLine,cropWide=true},n,rows,notes,quizzes,custom,sections){
 // A continuation scan can have a different aspect ratio than the first page.
 const size=dimensions[n-1],sizes=Array.isArray(size[0])?size:[size],regions=regionSets[n-1];
 const byId=new Map(rows.map(r=>[r[1],r]));
 const coords=id=>{
  const a=regions[byId.get(id)[7]];
  if(!a)throw Error('Missing scan area '+n+' '+id);
  const page=a.length===5?a[0]:0,[W,H]=sizes[page];
  return [page,a.slice(-4).map((v,i)=>v*(i%2?H:W))];
 };
 const marks=id=>{const [page,rect]=coords(id);return [[page,highlight(rect)]]};
 const draw=(id,t,images)=>{
  const row=byId.get(id),view=row[6];
  if(view==='scan'){
   const [page,a]=coords(id),[W,H]=sizes[page],[x,y,w,h]=a;
   const dw=Math.min(W*.018,x),dh=Math.min(H*.014,y);
   const r=[x-dw,y-dh,Math.min(W-x+dw,w+2*dw),Math.min(H-y+dh,h+2*dh)];
   // Very wide lines: preview the Hebrew beginning at a useful magnification.
   // The full highlighted region remains available in the original-question viewer.
   if(cropWide&&r[2]/r[3]>4.4&&r[2]>W*.55){const width=Math.max(W*.55,r[3]*3);r[0]+=r[2]-width;r[2]=width;}
   const s=Math.min(720/r[2],430/r[3]),sw=r[2]*s,sh=r[3]*s;
   return lens(images[page],W,H,r,highlight(a)).replace('width="720" height="430"','x="'+(720-sw)/2+'" y="'+(430-sh)/2+'" width="'+sw+'" height="'+sh+'"');
  }
  const m=/^b(\d)(\d)$/.exec(view);
  if(m)return fit(art(n)[+m[1]].states[+m[2]].art,t);
  if(!custom[view])throw Error('Missing illustration '+n+' '+view);
  return custom[view](t,id);
 };
 return {rows,notes,quizzes,sections:sections||[['intro','פתיחה'],...[...'abcdef'].flatMap((k,i)=>byId.has(k)?[[k,'אבגדהו'[i]+'׳']]:[]),['summary','סיכום']],sizes,marks,draw,
  layoutLine
 };
}
