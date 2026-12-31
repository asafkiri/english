import {box,dot,gold,lerp,lens,line,mint,pale,path,pink,sky,text} from './board.mjs';

const dash='stroke-dasharray="11 9"';
const card=(y,name,label,c)=>box(392,y,316,132,'#15324a',c)+text(550,y+52,name,c,30)+text(550,y+102,label,pale,30);

// Draw on the exam image in its native 1706 × 2471 coordinates. The two
// minor ticks behind 100 A are 200 and 300 A, on a logarithmic scale.
export function graph(id,t,img){
 const curves=id==='curves'||id==='fuse',first=id==='curves',found=id==='limit';
 let marks='',side='';
 if(curves){
  const one='M639 1333Q653 1496 774 1714V2102H1091';
  const two='M705 1333Q767 1721 911 2074';
  for(const [d,c,f] of [[one,'#0b669a',first?lerp(t,0,3):1],[two,'#ae4603',first?0:lerp(t,0,2)]]){
   if(f)marks+=path(d,c,10,'pathLength="1" stroke-dasharray="'+f+' 2"');
  }
  side=card(40,'עקומה 1','מא״ז הבית C40',sky)
     +(first?text(550,277,'מקטע אנכי',sky,30):card(230,'עקומה 2','נתיך חברת החשמל',gold));
 }else{
  const x=758,y=1651,k=found?1:lerp(t,7,3.6);
  marks+=line(696,2135,696,2135-432*(found?1:lerp(t,1,3)),'#0065a0',6,dash)
    +dot(696,2135,'#0065a0',10)
    +path('M729 1651a29 29 0 1 0 58 0a29 29 0 1 0 -58 0','#b62d17',7)
    +line(x,y,x,y+(2135-y)*k,'#b62d17',7,dash)
    +dot(x,y+(2135-y)*k,'#b62d17',10);
  side=text(548,53,'גבול החפיפה',gold,32)
    +text(548,112,'ציר הזרם לוגריתמי',pale,26)
    +line(409,243,687,243,pale,4);
  for(let i=1;i<=10;i++){
   const u=409+278*Math.log10(i),c=i===2?pink:i===1?sky:pale;
   side+=line(u,229,u,256,c,i<3?6:3);
   if(i===1||i===10)side+=text(u+(i===1?21:-25),293,i===1?'100':'1000',c,25);
   if(i===2)side+=text(u,201,found?'200 A':'?',c,32)+line(u,211,u,235,c,4);
  }
  side+=text(548,378,found?'I ≈ 200 A':'השנתה הבאה',gold,32);
 }
 return lens(img,1706,2471,curves?[449,1312,740,866]:[478,1393,704,829],marks)
   .replace('width="720"','width="380"')+side;
}

// Fixed scales with one point travelling on I=230/Z. The result stays
// hidden until the narrator has substituted the nominal phase voltage.
export function relation(t,id){
 const known=!['formula','inverse','nominal'].includes(id);
 const z=id==='check'?1.15-.15*lerp(t,.25,2.1):
   id==='inverse'?1.6-.9*lerp(t,0,6):1.15;
 const X=v=>81+(v-.65)*529,Y=i=>376-.85*i;
 const m=X(1.15),n=Y(200),x=X(z),y=Y(230/z);
 let g=text(369,40,id==='separate'?'זמן הניתוק נבדק בנפרד':'עכבה קטנה מגדילה את הזרם',pale,30)
   +line(75,60,75,376,pale,3)+line(75,376,664,376,pale,3)
   +text(40,86,'I',sky,32)+text(681,385,'Z',sky,32)
   +line(75,n,643,n,gold,3,dash)+text(560,n-13,'200 A',gold,29)
   +line(m,n,m,376,gold,4,dash)+text(m,413,known?'1.15 Ω':'?',gold,29)
   +path(Array.from({length:101},(_,i)=>(i?'L':'M')+X(.65+i/100)+' '+Y(230/(.65+i/100))).join(''),sky,6)
   +dot(m,n,gold,10)+dot(x,y,id==='check'?pink:mint,12);
 if(id==='check')g+=text(485,105,Math.round(230/z)+' A',pink,34)+text(182,335,z.toFixed(2)+' Ω',pink,31);
 if(id==='fix'||id==='separate')g+=line(m,376,X(1.65),376,mint,9)
    +text(498,339,'סלקטיביות בלבד',mint,27);
 return g;
}
