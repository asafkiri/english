// Original scan geometry, bank illustrations and shared player controls.
// Regions are fractions of the verified question image; no copied question text.
import {summerB} from '../../concepts-summer-b-2025.mjs?v=review25';
import {box,text,lerp,pale,sky,mint,gold,pink,dim,line,path,arrow,dot,lens,highlight,ground,vec,polar} from '../s26/board.mjs';
export {box,text,lerp,pale,sky,mint,gold,pink,dim,line,path,arrow,dot,ground,vec,polar};
export const dimensions=[[1709,1142],[1713,2390],[1685,1975],[1706,1607],[1734,2060],[1709,2369],[1709,2400],[1699,1424]];
const regionSets=[
 {data:[.015,.175,.97,.235],power:[.01,.18,.98,.055],env:[.01,.235,.98,.12],loop:[.12,.36,.87,.055],a:[.014,.49,.97,.045],b:[.014,.545,.97,.12],c:[.014,.665,.97,.095],d:[.014,.775,.97,.145],e:[.014,.925,.97,.055]},
 {data:[.015,.025,.97,.105],table:[.14,.16,.73,.18],g1:[.14,.195,.73,.075],g2:[.14,.265,.73,.05],g3:[.14,.312,.73,.03],diagram:[.02,.36,.94,.345],open:[.49,.39,.46,.11],earth:[.055,.49,.24,.205],a:[.015,.726,.97,.03],b:[.015,.758,.97,.055],c:[.015,.812,.97,.05],d:[.015,.862,.97,.072],e:[.015,.94,.97,.052]},
 {data:[.015,.056,.97,.115],diagram:[.10,.22,.80,.52],source:[.45,.225,.42,.186],loadA:[.10,.51,.22,.19],loadB:[.49,.58,.22,.17],loadC:[.71,.42,.18,.22],a:[.015,.82,.97,.027],b:[.015,.85,.97,.055],c:[.015,.91,.97,.025],d:[.015,.94,.97,.055]},
 {data:[.015,.074,.97,.186],table:[.13,.30,.74,.27],homes:[.13,.30,.74,.104],emergency:[.13,.407,.74,.16],motors:[.13,.505,.74,.061],a:[.015,.607,.97,.075],b:[.015,.687,.97,.075],c:[.015,.768,.97,.065],d:[.015,.842,.97,.065],e:[.015,.917,.97,.071]},
 {data:[.015,.06,.97,.199],loads:[.28,.267,.44,.147],tap:[.145,.45,.72,.245],tap5:[.145,.648,.72,.052],a:[.015,.733,.97,.056],b:[.015,.795,.97,.059],c:[.015,.853,.97,.054],d:[.015,.91,.97,.028],e:[.015,.94,.97,.058]},
 {data:[.015,.035,.97,.101],diagram:[.105,.157,.79,.415],top:[.30,.155,.59,.18],bottom:[.30,.385,.59,.171],source:[.102,.337,.214,.10],switch:[.65,.235,.10,.158],bars:[.015,.618,.97,.196],a:[.015,.833,.97,.027],b:[.015,.86,.97,.027],c:[.015,.889,.97,.029],d:[.015,.917,.97,.028],e:[.015,.947,.97,.048]},
 {data:[.015,.04,.97,.19],table:[.015,.238,.96,.158],diagram:[.101,.453,.79,.331],coil:[.105,.57,.25,.21],ct:[.405,.58,.45,.083],a:[.015,.805,.97,.028],b:[.015,.834,.97,.025],c:[.015,.858,.97,.025],d:[.015,.883,.97,.051],e:[.015,.937,.97,.058]},
 {data:[.015,.047,.97,.106],diagram:[.035,.224,.93,.378],nearA:[.13,.26,.36,.25],nearB:[.39,.26,.31,.25],feed:[.44,.224,.52,.145],a:[.015,.70,.97,.06],b:[.015,.765,.97,.025],c:[.015,.80,.97,.026],d:[.015,.851,.97,.035],e:[.015,.897,.97,.089]}
];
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
export function makeTrack(n,rows,notes,quizzes,custom,sections){
 const sizes=[dimensions[n-1]], regions=regionSets[n-1], [W,H]=sizes[0];
 const byId=new Map(rows.map(r=>[r[1],r]));
 const coords=id=>{const a=regions[byId.get(id)[7]];if(!a)throw Error('Missing scan area '+n+' '+id);return a.map((v,i)=>v*(i%2?H:W))};
 const marks=id=>[[0,highlight(coords(id))]];
 const draw=(id,t,images)=>{
  const row=byId.get(id),view=row[6];
  if(view==='scan'){
   const a=coords(id),[x,y,w,h]=a;
   const dw=Math.min(W*.018,x),dh=Math.min(H*.014,y);
   const r=[x-dw,y-dh,Math.min(W-x+dw,w+2*dw),Math.min(H-y+dh,h+2*dh)];
   // Very wide lines: preview the Hebrew beginning at a useful magnification.
   // The full highlighted region remains available in the original-question viewer.
   if(r[2]/r[3]>4.4&&r[2]>W*.55){const width=Math.max(W*.55,r[3]*3);r[0]+=r[2]-width;r[2]=width;}
   const s=Math.min(720/r[2],430/r[3]),sw=r[2]*s,sh=r[3]*s;
   return lens(images[0],W,H,r,highlight(a)).replace('width="720" height="430"','x="'+(720-sw)/2+'" y="'+(430-sh)/2+'" width="'+sw+'" height="'+sh+'"');
  }
  const m=/^b(\d)(\d)$/.exec(view);
  if(m)return fit(summerB.get('2025-summer-b-'+n)[+m[1]].states[+m[2]].art,t);
  if(!custom[view])throw Error('Missing illustration '+n+' '+view);
  return custom[view](t,id);
 };
 return {rows,notes,quizzes,sections:sections||[['intro','פתיחה'],...['a','b','c','d','e'].filter(k=>byId.has(k)).map((k,i)=>[k,'אבגדה'[i]+'׳']),['summary','סיכום']],sizes,marks,draw,
  layoutLine(line,i){
   // Reflow the bank expression for narrow phones without changing its values.
   if(n===2&&i===7)return line.replace(/\\mathopen\{\\angle\}\\underline\{\\quad (.*?)\\,\}/g,'\\angle $1').replace('=','=\\\\').replace('+','\\\\+');
   if(n===3&&i===14)return line.replace('}-(','}\\\\-(');
   if(n===4&&(i===8||i===9))return line.slice(0,line.lastIndexOf('='))+'\\\\'+line.slice(line.lastIndexOf('='));
   if(n===6&&i===39)return line.replace('=j0.45714+','=j0.45714\\\\+');
   if(n===8&&[9,20,21].includes(i))return line.replace('\\approx','\\\\\\approx');
   if(line.length>86&&!line.includes('\\begin{')&&line.includes('\\qquad'))return line.replace('\\qquad','\\\\');
   if(line.length>120&&!line.includes('\\begin{')&&line.lastIndexOf('=')>0){const j=line.lastIndexOf('=');return line.slice(0,j)+'\\\\'+line.slice(j)}
   return line;
  }
 };
}
