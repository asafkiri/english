// The same three copper bars are viewed end-on and from the side.
// x runs along a bar, z across the phases. All coordinates are illustrative.
import {label,box,path,line,dot,dim,arrow,ramp,flow,B,C,G,O,PB,PG,S,W} from './ink.mjs';

const n=v=>Math.round(v*10)/10;
const poly=(points,fill,stroke='#894325',width=1.5)=>
  path('M'+points.map(([x,y])=>n(x)+' '+n(y)).join('L')+'Z',stroke,width,fill);
const seq=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const frame=(angle,tilt,scale,base=191)=>{
  const sin=Math.sin(angle), cos=Math.cos(angle);
  return (x,y,z)=>[360+scale*(x*sin+z*cos),base+scale*(y*Math.cos(tilt)+(x*cos-z*sin)*Math.sin(tilt))];
};
const caption=msg=>box(18,342,684,56,PG,12)+label(360,379,msg,27,G);
function post(x,y,scale){
  // Insulating ribs, flanges and the metal fixing are separate from the bar.
  const rib=(j)=>path('M-21 '+(18+13*j)+'h42l-4 6h-34Z','#44667e',1.6,'#85adbf')+
   line(-18,19+13*j,14,19+13*j,'#cfecf3',2);
  return '<g transform="translate('+n(x)+' '+n(y)+') scale('+n(scale)+')">'+
   box(-29,59,58,8,'#314e65',2)+box(-24,55,48,5,'#91adbf',1)+
   path('M-13 6H13L16 55H-16Z',S,1.7,'#adc7d3')+line(-7,12,-9,54,'#e3f6fa',5)+
   seq(3,rib)+box(-20,5,40,7,'#526976',2)+box(-16,0,32,6,'#bdd0d8',1)+'</g>';
}
function solid(project,z,span,bend,scale,mid,energized,seconds,cut=false){
  const stationary=x=>Math.abs(x)>=span?0:bend*(1-(x/span)**2)**2;
  const p=(x,y,d=0)=>project(x,y,z+d+stationary(x));
  const points=[-266,...Array.from({length:21},(_,j)=>span*(j/10-1)),266];
  const surface=(y,d)=>points.map(x=>p(x,y,d));
  const stroke=pts=>'M'+pts.map(v=>v.map(n).join(' ')).join('L');
  let out='';
  for(const x of mid===null?[-span,span]:[-span,mid,span]){
    const [u,v]=p(x,23);
    out+=post(u,v,scale);
  }
  const upper=surface(-23,-10), far=surface(-23,10);
  out+=poly([...upper,...surface(23,-10).reverse()],'#c86c38');
  out+=path(stroke(surface(-17,-10)),'#ee9f5a',3);
  out+=path(stroke(surface(19,-10)),'#9e4f27',2);
  out+=poly([...upper,...far.reverse()],'#ffbd76');
  out+=poly([p(266,-23,-10),p(266,-23,10),p(266,23,10),p(266,23,-10)],cut?'#a7dfd4':'#f49952',cut?G:'#804020',cut?3:1.8);
  for(const x of mid===null?[-span,span]:[-span,mid,span]){
    const [u,v]=p(x,-23);
    out+=dot(n(u),n(v),5.2*scale,'#ebf1f4',S,1.5)+line(n(u-3),n(v+1),n(u+3),n(v-1),S,1.5);
  }
  if(energized)out+=flow(stroke(surface(0,-10)),seconds,B,5);
  return out;
}

const viewNames=['mechanics','views','front','compare','centres','side','span','shift'];
export function spatial(row,t){
 const s=row.scene, stopped=t>=60;
 const view=row.page===5&&viewNames.includes(s);
 const intro=row.part===0&&['intro','solid','bend','gap','both','beam','coupled','pair'].includes(s);
 const vibrating=row.part===2&&['shake','growing','resonance','natural','free','shorter','result','vibration'].includes(s);
 const cabinet=row.part===2&&['cabinet','forces','anchors','safety'].includes(s);
 if(!(view||intro||vibrating||cabinet))return null;
 const swivel=Math.PI/2;
 let angle=.99,tilt=.39,spread=105,scale=.96,mid=null,span=208,move=0,one=false;
 let title='שלושה פסים על מבודדים',message='לכל מופע פס משלו';
 if(view){
   let rot=0;
   if(s==='mechanics')rot=.65;
   if(s==='views')rot=.65*(1-ramp(t,.3,5.4));
   if(s==='side')rot=ramp(t,.65,6);
   if(s==='span'||s==='shift')rot=1;
   tilt=.36*Math.sin(rot*Math.PI); angle=swivel*rot;
   scale=1.08-.24*Math.sin(rot*Math.PI);
   mid=s==='shift'?-89*ramp(t,1,4.5):0;
   spread=157-47*Math.sin(rot*Math.PI);
   one=rot>.98;
   title=rot<.02?'מבט על קצות הפסים':one?'מבט מהצד על הפס האמצעי':'אותם פסים מזווית אחרת';
   message=one?'לאורך הפס מודדים בין מרכזי התמיכות':rot>.02?'הפס האמצעי נשאר במרכז בזמן הסיבוב':'לרוחב מודדים בין מרכזי פסים סמוכים';
   if(s==='shift')message='אותה תמיכה מקצרת מפתח אחד ומאריכה את השני';
   if(s==='mechanics'||s==='views')message='מסתכלים על קצות הפסים כדי לזהות את המרווח';
   if(s==='compare')message='המרחק לאורך הפס יתגלה בסיבוב המבט';
 } else if(vibrating){
   one=true;angle=1.33;tilt=.79;scale=1.08;
   const shorten=['shorter','result'].includes(s)?ramp(t,.65,4.8):0;
   span=216-67*shorten;
   const free=['natural','free'].includes(s);
   const u=stopped?1.9:t;
   const amp=free?78*Math.exp(-.18*u):s==='shake'?31:shorten?53*(span/216)**2:18+57*ramp(u,.3,5);
   // A time-expanded mode shape with fixed ends. The phase stays continuous.
   move=stopped?55:amp*Math.cos(2.9*u+1.1*Math.max(0,u-1.8)*shorten);
   title=free?'תנודה אחרי שחרור':s==='shorter'||s==='result'?'מפתח קצר יותר, תנודה מהירה יותר':'תנודה בין שני מבודדים';
   message=free?'התנועה הולכת ודועכת':'התנועה מואטת ומוגדלת להמחשה';
 } else if(cabinet){
   scale=.84;
   title=s==='anchors'?'נקודות הקיבוע של הפסים':'בתוך לוח התלת־מופע';
   move=s==='forces'?(stopped?42:44*ramp(t,0,2)*Math.sin(t*2.7)):0;
   message=s==='forces'?'הכפיפה בזמן קצר מוצגת בהגדלה':'המבודדים תומכים בנחושת ומפרידים אותה מהשלדה';
 } else {
   one=!['bend','coupled','pair'].includes(s);
   if(one){angle=1.19;scale=1.09;tilt=.55}
   if(s==='gap')span=215-78*ramp(t,1,4.5);
   if(['bend','beam','coupled'].includes(s))move=(one?96:53)*ramp(t,s==='beam'?3:.4,2)*(stopped?1:.85+.15*Math.sin(2*t));
   title=one?'פס נחושת על שני מבודדים':'כוחות בין הפסים בזמן קצר';
   message=move?'הכפיפה מוגדלת, נקודות הקיבוע נשארות במקומן':'פס מוליך זרם ונשען על מבודדים';
   if(s==='gap')message='מקרבים את התומכים ומקצרים את המפתח';
   if(s==='solid')message='החתך המאונך לכיוון הזרם מסומן בירוק';
   if(s==='pair'){title='זרם וכפיפה';message='בודקים את החתך ואת חוזק התמיכות'}
 }
 const proj=frame(angle,tilt,scale,view?182:vibrating?190:cabinet?178:171);
 let out=box(12,8,696,325,'#f3f7fb',15)+label(360,47,title,29,C);
 if(cabinet)out+=box(28,62,664,260,'#d6e4ed',6,S,3)+box(45,74,630,235,'#f5f9fc',3)+seq(4,i=>dot(i%2?683:37,i<2?70:314,4,C));
 if(vibrating){
    const [x,y]=proj(-span,0,0),[X,Y]=proj(span,0,0);
    out+=line(x,y,X,Y,S,2,'7 7')+dim(x,X,88,'ℓ',B);
 }
 for(const k of (one?[0]:[1,0,-1])){
   const delta=k===0?move:k===1?-move*.15:0;
   const alpha=view&&k!==0?1-ramp(angle/swivel,.57,.41):1;
   if(alpha<=0)continue;
   out+='<g opacity="'+alpha+'">'+solid(proj,k*spread,span,delta,scale,mid,
     k===0&&['intro','both','solid','coupled'].includes(s),t,s==='solid'||(view&&angle<.08&&k===0))+'</g>';
 }
 if(view&&angle<.1){
    const gap=spread*scale;
    for(const k of [-1,0,1]){
      const x=360+k*gap;
      out+=line(x,115,x,220,B,2,'6 5')+dot(x,182,5,B)+label(x,311,'L'+(k+2),25,S);
    }
    out+=dim(360-gap,360,112,'d',B)+dim(360,360+gap,112,'d',B);
 } else if(view&&one){
   const x=360-span*scale,X=720-x,Y=360+mid*scale;
   out+=dim(x,Y,117,s==='shift'?'ℓ₁':'ℓ',G)+dim(Y,X,117,s==='shift'?'ℓ₂':'ℓ',B);
   for(const u of [x,Y,X])out+=line(u,130,u,212,S,2,'6 5');
   if(s==='shift')out+=arrow(360,302,Y,302,O,4);
 } else if(s==='solid'){
    const [x,y]=proj(266,0,0);
    out+=line(x,y-25,x,118,G,3)+label(x,101,'A',31,G);
 } else if(s==='gap') {
    const [x]=proj(-span,0,0);
    out+=dim(x,720-x,88,'ℓ',B);
 } else if(move){
    const [x,y]=proj(0,0,move);
    const dir=move>0?-1:1;
    out+=arrow(x-dir*17,y-dir*73,x-dir*5,y-dir*25,O,5,15);
 }
 return out+caption(message);
}
