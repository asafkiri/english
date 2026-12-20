import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text,vec} from './board.mjs';
import {photometry} from '../photometry.mjs';
import {solidangle} from '../solidangle.mjs';

const sub=value=>'<tspan baseline-shift="sub" font-size="70%">'+value+'</tspan>';
function fixture(x,y,c=gold){
 return box(x-39,y-23,78,21,'#425870',pale,5)+line(x-32,y,x+32,y,c,7);
}
function fan(x,y,r,t,c=gold){
 return Array.from({length:9},(_,i)=>vec(x,y,r,-(10+20*i),c,t,i*.06)).join('');
}

const captions={
 sketch:'מבט מהצד • לפי איור הנוסחאון',
 formula:'רמת הארה בנקודה על משטח אופקי',
 p:'נקודת המדידה על הרצפה',
 candle:'עוצמת האור בכיוון הנקודה',
 cosine:'הזווית בין האנך לקרן האור',
 h2:'במכנה מציבים את ריבוע הגובה',
 center:'נקודת המדידה במרכז הבריכה',
 knownHeight:'מהתקרה עד מישור המדידה'
};

// Page 19 denotes the horizontal projection by l. The solution calls it d.
function geometry(t,id){
 const center=id==='center'||id==='knownHeight', height=id==='h2'||id==='knownHeight';
 const shade=id==='candle'?gold:sky;
 let art=text(360,43,captions[id],pale,31)
  +line(63,81,646,81,dim,4)+line(63,340,646,340,dim,5)
  +line(174,103,174,340,mint,height?7:4)
  +path('M174 322H192V340',pale,3)+line(174,340,487,340,sky,4)
  +text(95,240,id==='knownHeight'?'h = 6 m':'h',mint,height?31:30)
  +text(330,392,'ℓ = d',sky,32)
  +arrow(174,103,487,340,shade,t,0,id==='candle'?9:5)
  +fixture(174,103);
 const sweep=Math.atan2(313,237)*lerp(t,.1,.8);
 const c=id==='cosine'?pink:pale;
 art+=path('M174 176 A73 73 0 0 0 '+(174+73*Math.sin(sweep))+' '+(103+73*Math.cos(sweep)),c,id==='cosine'?8:4)
  +text(225,220,'α',c,34);
 if(id==='candle')art+=text(389,197,'I'+sub('α'),gold,40);
 if(id==='h2')art+=text(541,193,'h²',mint,47);
 if(id==='p'||center)art+='<circle cx="487" cy="340" r="'+(37-15*lerp(t))+'" fill="none" stroke="'+gold+'" stroke-width="4"/>';
 return art+dot(487,340,gold,10)+text(558,305,center?'P = A':'P',gold,32);
}

// Elevation relative to the centreline through B. Each path terminates at B.
function contributions(t,id){
 const half=id==='halfB', answer=id==='lux'||half;
 let art=text(360,44,half?'שתי תרומות שוות':'הארה משני הגופים הקרובים',pale,31)
  +line(58,104,662,104,dim,4)+line(58,344,662,344,dim,5);
 for(const [i,x] of [140,580].entries()){
  art+=fixture(x,126)+text(x,88,String(i+5),pale,28)
   +arrow(x,126,360,344,gold,t,.22*i,6);
  if(half)art+=text(x,292,'≈ 49.79 lx',mint,28);
 }
 return art+dot(360,344,gold,11)+text(360,302,'B',gold,31)
  +text(360,399,'E'+sub('B')+(answer?' ≈ 99.57 lx':' = ?'),mint,33);
}

function beam(t,id){
 if(['calcB','lux','halfB'].includes(id))return contributions(t,id);
 if(id==='uniform')return text(360,45,'אותה עוצמת אור לכל כיוון בתחום המואר',pale,30)
   +path('M126 105A234 234 0 0 0 594 105',dim,3)
   +fan(360,105,218,t)+fixture(360,105)+text(360,398,'I'+sub('α')+' = I',mint,35);
 if(id==='direct')return text(360,47,'בחישוב סופרים רק אור ישיר',pale,32)
   +line(60,91,660,91,dim,5)+line(60,335,660,335,sky,5)
   +[128,244,360,476,592].map((x,i)=>arrow(360,114,x,335,gold,t,.12*i,5)).join('')
   +fixture(360,114)+text(360,393,'מישור המדידה',sky,29);
 return geometry(t,id);
}

function sphere(t,id){
 if(id==='flux'||id==='omega')return solidangle('cone',t)
  +(id==='omega'?text(560,397,'סטרדיאן',mint,29)+text(438,397,'sr',mint,29):'');
 if(id==='globe')return solidangle('whole',t);
 if(id==='solid')return solidangle('halve',t);
 if(id==='hemi')return text(360,48,'פיזור אחיד בחצי המרחב התחתון',pale,32)
   +path('M105 130A255 255 0 0 0 615 130',mint,4)
   +'<ellipse cx="360" cy="130" rx="255" ry="53" fill="none" stroke="'+sky+'" stroke-width="3"/>'
   +fan(360,130,232,t)+fixture(360,130);
 const message={toFlux:'Φ = I · 2π',one:'גוף תאורה אחד בלבד',answer:'Φ ≈ 33,356 lm'};
 return solidangle('half',t)+text(560,343,message[id],gold,id==='one'?27:32);
}

const phases={cd:'candela',lm:'lumen',lx:'lux',watts:'watts'};
function units(t,id){
 if(phases[id])return photometry(phases[id],t);
 if(id==='units'){
  return text(360,49,'מה מודדת כל יחידה?',pale,34)
    +[['עוצמת אור','cd',gold],['שטף אור','lm',mint],['רמת הארה','lx',pink],['הספק חשמלי','W',sky]]
    .map(([label,unit,c],i)=>{
     const x=185+350*(i%2), y=80+169*Math.floor(i/2);
     return box(x-159,y,318,150)+text(x,y+49,label,pale,30)+text(x,y+110,unit,c,42)
       +line(x-120,y+132,x-120+240*lerp(t,.16*i),y+132,c,4);
    }).join('');
 }
 if(id==='single'||id==='six'){
  const six=id==='six';
  return text(360,47,'ההספק המבוקש • גוף אחד',pale,32)
   +box(20,78,110,151,'#1c4544',mint)
   +Array.from({length:6},(_,i)=>{
    const x=75+114*i;
    return fixture(x,126,i?dim:gold)+(i?'':[-24,0,24].map(a=>vec(x,126,77,a-90,gold,t)).join(''));
   }).join('')
   +text(360,293,'P ≈ 333.56 W',mint,41)
   +(six?text(360,354,'להשוואה בלבד • ששת הגופים יחד',pale,27)+text(360,403,'6P ≈ 2,001 W',sky,30):'');
 }
 const example=id==='efficiency', result=id==='watt';
 const watts=example?'1 W':result?'333.56 W':'P = ?';
 const lumens=example?'100 lm':'33,356 lm';
 const eta='η'+sub('E');
 return text(360,48,example?'שטף האור שמקבלים מכל ואט':'נצילות אורית של גוף אחד',pale,32)
  +text(584,113,'הספק חשמלי',sky,28)+text(584,161,watts,sky,32)
  +arrow(655,213,411,213,sky,t,0,7)
  +fixture(360,213)+fan(360,213,80,t-.4)
  +text(129,113,'שטף אור',gold,28)+text(129,161,lumens,gold,32)
  +arrow(309,213,69,213,gold,t,.5,7)
  +text(360,343,eta+' = 100 lm/W',mint,33)
  +text(360,400,id==='eta'?eta+' = Φ / P':example?'1 W  →  100 lm':'P = Φ / '+eta,pale,32);
}
export const lightArt={beam,sphere,units};
