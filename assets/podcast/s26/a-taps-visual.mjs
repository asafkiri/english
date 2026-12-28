import {mint,sky,gold,pale,dim,lerp,text,dot,path,line,box,arrow,flow,lens,highlight} from './board.mjs';
import {power} from './a-taps-power.mjs';
import {sharing} from './a-taps-sharing.mjs';
import {regulation} from './a-taps-regulation.mjs';

export const sizes=[[700,1536*700/1760]];
const rects={
 network:[85,219,555,233],A:[87,243,81,84],B:[210,233,81,120],T:[211,216,171,225],
 C:[355,230,54,115],D:[466,242,157,84],S2:[365,303,213,66],rx:[225,157,466,29],
 CD:[358,247,180,44],rated:[258,355,127,88],step:[464,104,227,29],
 a:[82,502,592,28],b:[326,530,347,24],c:[38,555,637,50]
};
export const marksFor=id=>[[0,highlight(rects[id])]];
function paper(id,images){
 const [x,y,w,h]=rects[id];
 // Keep the surrounding drawing or the adjacent lines visible for context.
 const crop={a:[61,460,628,96],b:[200,478,495,119],c:[15,505,680,105],
  D:[348,215,294,160],A:[72,212,248,148],rated:[202,288,277,166],T:[143,200,404,249],
  rx:[191,94,509,126]}[id]||[x-5,y-8,w+10,h+16];
 return lens(images[0],...sizes[0],crop,highlight(rects[id]));
}
const ink='#113049';
function endVoltage(scene,t){
 const slope=scene==='slope'||scene==='recap-drop';
 const k=slope?lerp(t,0,1.65):0;
 const y=142+108*k;
 const v=scene==='recap-drop'?'≈ 20.48 kV':'? kV';
 let out=text(360,42,'מה יימדד בשני קצות הקו?',pale,31)
    +line(105,142,610,142,dim,3,'stroke-dasharray="9 10"')
    +flow('M105 142L610 '+y,t,sky);
 for(const [x,h,label,value,c] of [[105,142,'C','22 kV',mint],[610,y,'D',v,gold]]){
  out+=dot(x,h,c,11)+text(x,h-28,label,c,31)+line(x,h+13,x,h+36,c,4)
    +box(x-94,h+36,188,70,ink,c)+text(x,h+82,value,c,value.length>9?25:31);
 }
 out+=text(356,112,'10 km',sky,29);
 if(slope)out+=arrow(493,141,493,141+82*k,gold,t,0,4)+text(426,264,'ΔU',gold,31);
 return out+text(360,404,'דוגמה · מכוונים את המתח ביציאה מהשנאים',pale,26);
}

function route(scene,t){
 const meter=['meter','split-question','total-i'].includes(scene);
 const local=['network','route','branch','junction','split-question'].includes(scene);
 const col=local?mint:dim;
 let out=text(360,42,meter?'מד זרם במופע אחד של הקו':scene==='branch'?'הסתעפות לצרכן המקומי':local?'מהמקור לשני הצרכנים':'בקטע הנבדק עובר זרם הצרכן הראשון',pale,30);
 out+=flow('M22 188H126',t,sky)+line(126,126,126,260,sky,7)+line(350,126,350,260,mint,7);
 for(const [i,y] of [130,256].entries()){
  out+=flow('M126 '+y+'H196',t,sky)+flow('M280 '+y+'H350',t,mint);
  for(const x of [223,253])out+='<circle cx="'+x+'" cy="'+y+'" r="27" fill="none" stroke="'+sky+'" stroke-width="5"/>';
  out+=text(238,y+(i?62:-42),i?'T₂':'T₁',sky,29);
 }
 out+=text(36,163,'A',sky)+text(126,101,'B',sky)+text(350,101,'C',mint)+text(648,101,'D',gold)
   +flow('M350 130H648V211',t,gold)+arrow(648,211,648,230,gold,60,0,6)
   +text(570,272,'S₁ = 10 + j3',gold,30)
   +(local?flow('M350 256H403V317',t,col):path('M350 256H403V317',dim,5))
   +arrow(403,317,403,336,col,60,0,5)+text(477,377,'S₂ = 30 + j9',col,30)
   +text(141,380,'MVA',pale,26);
 for(const y of [130,256])out+=dot(350,y,mint,10);
 if(meter){
  out+=dot(497,130,gold,39)+dot(497,130,ink,34)+text(497,142,'A',gold,34)
    +text(491,211,scene==='total-i'?'273.987 A':scene==='split-question'?'I₁  ÷  2  ?':'I = I₁',gold,32);
 }else out+=text(505,102,'10 km',gold,28)+arrow(419,166,589,166,gold,t,0,5);
 if(scene==='junction'||scene==='branch')out+=arrow(363,279,363,334,mint,t,.15,5);
 return out;
}

function units(scene,t){
 const xPart=scene.startsWith('x'),done=!scene.endsWith('-input');
 const c=xPart?mint:sky;
 let out=text(360,44,xPart?'היגב לאורך כל הקו':'התנגדות לאורך כל הקו',pale,31)
  +text(360,113,xPart?'X₀ = 0.35 Ω/km':'R₀ = 0.23 Ω/km',c,37)
  +line(60,208,660,208,dim,5)+text(53,175,'C',gold)+text(667,175,'D',gold);
 for(let i=0;i<10;i++){
  const w=56*lerp(t,i*.16,.29);
  out+=box(62+i*60,187,56,42,ink,dim,5)+box(62+i*60,187,w,42,c,'none',5);
 }
 out+=text(360,272,'10 × 1 km',pale,29);
 return out+text(360,367,(xPart?'0.35 × 10':'0.23 × 10')+(done?(xPart?' = 3.5 Ω':' = 2.3 Ω'):' = ?'),c,40);
}

function pages(id,t){
 if(id==='plan'){
  let out='';
  for(const [i,x] of [22,374].entries()){
   const c=i?mint:sky;
   out+=box(x,45,323,336,ink,c,18)+text(x+161,105,i?'נוסחאון מה״ט':'שאלון 90624',c,31)
     +text(x+161,192,'6',pale,68)+line(x+44,219,x+276,219,c,3)
     +text(x+161,278,i?'סעיף 2.1':'איור 5',c,31)
     +text(x+161,336,i?'נוסחת קנאפ':'רשת ונתונים',pale,28);
  }
  return out+arrow(193,9,193,42,sky,t,0,5)+arrow(535,9,535,42,mint,t,.7,5);
 }
 return box(44,17,632,396,'#f5f9ff',sky,12)+text(360,76,'עמוד 6 בנוסחאון','#163850',35)
  +text(360,131,'סעיף 2.1 · למטה מימין','#284461',30)+line(73,166,647,166,dim,2)
  +text(476,230,'רשת חד־מופעית','#46596d',28)+text(162,230,'2 · I','#46596d',31)
  +box(67,273,586*lerp(t,.3,1.45),94,'#a4efdb','none',10)
  +text(476,331,'רשת תלת־מופעית','#045853',30)+text(162,331,'√3 · I','#045853',32);
}

const stages=['formula','term-i','term-r','term-x','place-i','place-r','place-x','calculate'];
function terms(scene,t){
 const stage=stages.indexOf(scene),focus=stage===0||stage===7?-1:(stage-1)%3;
 let out=text(360,49,'נוסחת קנאפ · רשת תלת־מופעית',pale,31)
   +text(132,111,'ΔU =',pale,34)+text(223,194,'· (',pale,40)+text(454,193,'+',pale,35)+text(689,195,')',pale,40);
 const data=[
   [111,181,'√3 · I','√3 × 273.987','זרם הקו',gold],
   [341,185,'Rʟ · cos φ','2.3 × 10/√109','התנגדות',sky],
   [572,185,'Xʟ · sin φ','3.5 × 3/√109','היגב',mint]
 ];
 for(const [j,[x,w,part,value,label,c]] of data.entries()){
  const accent=focus===j||focus<0?c:pale;
  out+=box(x-w/2,142,w,80,ink,accent)+text(x,192,part,accent,29);
  if(stage>=4+j)out+=arrow(x,231,x,274,c,stage===4+j?t:60,0,5)+text(x,313,value,c,26);
  else if(stage>=1+j)out+=arrow(x,231,x,274,c,stage===1+j?t:60,0,5)+text(x,313,label,c,27);
 }
 return out+path('M247 350v11h415v-11',dim,3)+text(456,405,'מחברים בתוך הסוגריים',pale,25);
}
function result(scene,t){
 const kv=scene==='answer-a';
 return text(360,51,'מפל המתח לאורך עשרה קילומטרים',pale,30)
   +text(80,129,'C',mint)+text(640,129,'D',gold)+flow('M80 158H640',t,sky)
   +dot(80,158,mint,11)+dot(640,158,gold,11)+text(360,124,'ΔU',gold,35)
   +text(360,239,'≈ 1522.727 V',gold,41)+arrow(360,260,360,332,mint,t,0,5)
   +text(443,303,'÷ 1000',pale,29)+text(360,392,kv?'≈ 1.523 kV':'? kV',mint,41);
}

export function drawTaps(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(['target','end-point','slope','recap-drop'].includes(scene))return endVoltage(scene,t);
 if(['route','network','cd','branch','junction','meter','only','split-question','total-i'].includes(scene))return route(scene,t);
 if(['r-input','x-input','r','x'].includes(scene))return units(scene,t);
 if(scene==='plan'||scene==='locate')return pages(scene,t);
 if(stages.includes(scene))return terms(scene,t);
 if(scene==='volts'||scene==='answer-a')return result(scene,t);
 return power(scene,t)||sharing(scene,t)||regulation(scene,t);
}
