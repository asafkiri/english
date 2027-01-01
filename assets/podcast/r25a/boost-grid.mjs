import {network,compare} from '../a25/feeder-capacitor.mjs';
import {box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// Both papers show the same feeder. Keep its switches and physical wiring
// in the common drawing. The expanded traces below isolate ONE load per row.
const views={
 route:'supply',lengths:'supply',a:'supply',loads:'supply',segments:'cb',
 full:'oneA',active:'oneA',react:'oneR',capnew:'b',solve:'capDelta',capflow:'capPath',
 capend:'capCBend',genflow:'genStart',genab:'genAB',genbc:'genBC',
 genfull:'genDrop',gena:'genA',genr:'genR',genv:'genTarget',genround:'genTarget'
};
const panel='#19364f',bg='#0e2235';
const footer=(label,c)=>box(7,369,706,56,panel)+text(360,406,label,c,29);
const dash='stroke-dasharray="7 7"';
const trace=(x,y,u,c,t)=>{
 const k=lerp(t,0,1.25),tip=x+k*(u-x),tail=tip-16*Math.sign(u-x);
 if(k===0)return '';
 return line(x,y,tip,y,c,7)+line(x,y,tip,y,pale,3,'stroke-dasharray="4 35" stroke-dashoffset="'+(-t*68%39)+'"')
  +(Math.abs(tip-x)<18?'':path('M'+tail+' '+(y-10)+'L'+tip+' '+y+'L'+tail+' '+(y+10),c,5));
};
function paths(t,id){
 const gen=id==='genwhy',local=id==='local',xs=[62,222,424,646],start=gen?xs[0]:xs[3];
 const hi=gen||local?gold:sky;
 let s=text(360,38,gen?'הגנרטור מזין את שלושת הצרכנים':'עוקבים אחרי כל צרכן בנפרד',pale,32);
 // Shade the part of each route that lies on the measurement path.
 const lo=gen?xs[0]:xs[2],end=gen?xs[2]:xs[3];
 s+=box(lo-14,59,end-lo+28,291,panel,gen?mint:sky,14);
 for(const [i,x] of xs.entries()){
  if(i)s+=line(xs[i-1],94,x,94,dim,6);
 }
 for(const [i,x] of xs.entries()){
  s+=line(x,118,x,344,dim,3,dash)+dot(x,94,bg,22)+text(x,105,'ABCD'[i],pale,30);
 }
 if(!gen)s+=text((lo+end)/2,83,'D → C',sky,29);
 for(let i=1;i<4;i++){
  const y=92+73*i,x=xs[i],focus=i===3?gen||local:!gen&&!local;
  const c=focus?hi:dim,k=Math.max(0,t-.37*(i-1));
  const label='I<tspan baseline-shift="-20%" font-size="75%">'+'ABCD'[i]+'</tspan>';
  const labelX=gen?start+60:start-60;
  if(start===x){
   // D is tapped before DC. No horizontal line represents this load.
   s+=line(x,y-25,x,y+13,c,6)+path('M'+(x-10)+' '+(y+4)+'l10 11 10 -11',c,5)
    +dot(x,y-24+32*(k%1),pale,4);
  }else{
   s+=line(start,y,x,y,dim,2,dash)+trace(start,y,x,c,k)+dot(start,y,c,6);
  }
  s+=box(labelX-29,y-23,58,46,bg,c)+text(labelX,y+8,label,focus?hi:pale,28);
 }
 if(gen)s+=text(535,146,'A → B → C',mint,28)+text(535,183,'יעד המתח',mint,27)+line(477,201,428,201,mint,4)+path('M440 192l-12 9 12 9',mint,4);
 return s+footer(gen?'זרם D עובר גם בשני הקטעים הראשונים':
   local?'הצרכן בנקודה D מקבל זרם ישירות מהרשת':'בקטע DC עוברים הזרמים של B ושל C',hi);
}

// Only current-carrying spans get a heat trace. The markers are
// qualitative: they show where to include I²R, not a temperature scale.
function heat(t,id){
 const all=id==='loss',zero=id==='zero';
 const xs=[68,222,439,651];
 let s=network(t,id==='dc'?'capPath':id==='cbLoss'?'capCB':all?'heat':'capLoss');
 for(const [j,x] of xs.entries()){
  if(!j)continue;
  const m=(xs[j-1]+x)/2;
  if(j===1&&zero){
   s+=box(m-52,192,104,46,panel,pink)+text(m,224,'0 A',pink,29);
  }
  if(j===1||!all&&!(id==='dc'&&j===3||id==='cbLoss'&&j===2))continue;
  const waves=id==='cbLoss'?[-71,-52,52,71]:[-23,0,23];
  for(const dx of waves){
   const bend=6*Math.sin(4*t+dx);
   s+=path('M'+(m+dx)+' 225q'+bend+' -7 0 -14t0 -14',pink,4);
  }
 }
 return s;
}
export function grid(t,id){
 if(id==='compare'||id==='summary')return compare(t,id);
 if(['combine','local','genwhy'].includes(id))return paths(t,id);
 if(['loss','zero','dc','cbLoss'].includes(id))return heat(t,id);
 const scene=network(t,views[id]||id);
 if(id==='lengths'||id==='loads'){
  const loads=id==='loads';
  return scene+(loads?[222,439,651]:[145,330,545]).map((x,i)=>{
   const k=lerp(t,i*.6,.55),w=loads?124:108;
   return '<g opacity="'+k+'">'+box(x-w/2,loads?306:124,w,42,'none',gold,11)+'</g>';
  }).join('');
 }
 return scene;
}
