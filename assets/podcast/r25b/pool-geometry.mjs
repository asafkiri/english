import {arrow,box,dot,gold,line,mint,pale,sky,text} from './board.mjs';
import {planArt} from '../b25/pool-plan.mjs';

// The reform paper has an elliptical basin and B on its upper edge.
// Only the vertical cross-section at A is common to the two papers.
const stages={assumptions:'heightOnly',side:'far',tan:'far',angle1:'tan',first:'alpha1',angle2:'far',second:'alpha2'};
function plan(t,id){
 const start=id==='group', far=id==='far', given=id==='y', diagonal=id==='diag';
 const x=200,y=222,m=19,dx=6*m,dy=7*m;
 const lights=[-dy,0,dy].flatMap(v=>[[x-dx,y+v],[x+dx,y+v]]);
 let out=text(537,64,'מבט על',pale)
  +'<ellipse cx="200" cy="222" rx="84" ry="161.5" fill="#154968" stroke="'+sky+'" stroke-width="3"/>'
  +line(44,22.5,356,22.5,pale,4)
  +line(x,22.5,x,383.5,sky,2,'stroke-dasharray="6 7"');
 lights.forEach(([u,v],i)=>{
  const middle=v===y;
  if(start||far&&!middle)out+=arrow(x,y,u,v,middle?mint:gold,t,i*.12,4);
 });
 if(!start){
  out+=arrow(x,y,x+dx,y,sky,t)+arrow(x+dx,y,x+dx,y-dy,gold,t,.35);
  if(diagonal)out+=arrow(x,y,x+dx,y-dy,mint,t,.9);
 }
 lights.forEach(([u,v],i)=>{
  const c=v===y?start?mint:'#7796af':gold;
  out+=dot(u,v,c,18)+text(u,v+8,i+1,'#031726',24);
 });
 let labels=start?['3, 4','1, 2, 5, 6']:['x = 6 m',far?'y = ?':'y = 7 m'];
 let headings=start?['מול המרכז','בשורות הקצה']:['לרוחב','לאורך'];
 if(diagonal){headings.push('האלכסון');labels.push('d₂ = ?')}
 if(given){headings.push('מהקיר עד השורה');labels.push('3.5 m')}
 return out+dot(x,y,pale,17)+text(x,y+9,'A','#081c2a',25)+labels.map((value,i)=>{
  const py=94+103*i;
  return box(386,py,306,94)+text(539,py+32,headings[i],pale,24)+text(539,py+73,value,[start?mint:sky,gold,mint][i],29);
 }).join('');
}
export const poolGeometry={plan,section:(t,id)=>planArt.section(t,stages[id])};
