// Coordinates in these helpers are pixels in the original scans. Keep the scan
// in the question bank so both reading modes use the same source and scale.
import {paperAdd,step,form,tag,t,wire,dot,vec,box,svg,ink,blue,green,red,muted,dash} from './concepts-summer-2026.mjs';
const all=(xs,draw)=>xs.map(draw).join('');
const ring=(x,y,r=6,c=red)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
const guide=d=>wire(d,muted,1.6,dash);
const outline=(x,y,w,h,c=red)=>box(x,y,w,h,'none',c,1);
const sketch=(h,label,art)=>svg(h,label,art.replace(/#[a-f0-9]{6}/gi,'#171717'));
const row=(y,s,c=ink)=>tag(12,y,336,s,c);
const calc=(label,note,...lines)=>step(label,60*lines.length-6,all(lines,(s,i)=>
 (i?vec(180,i*60-14,180,i*60-1,muted):'')+row(i*60+8,s,i===lines.length-1?green:blue)),note);
const pair=(label,note,a,b,c)=>step(label,133,tag(5,10,170,a,blue)+tag(185,10,170,b,green)+vec(90,52,142,77)+vec(270,52,218,77,green)+row(88,c),note);
const scans={
 'spring-a':{2:[1,1745,2609],10:[8,1659,1424]},
 'spring-b':{5:[4,1050,1277],6:[6,1754,1786]},
 'summer-a':{8:[7,1500,1937]},
 'summer-b':{3:[2,1093,1546],9:[8,1081,1483]}
};
export function review(map,session,name){
 const key='2026-'+session;
 const put=paperAdd(map,key,name);
 const items=n=>map.get(key+'-'+n);
 function crop(page,left,top,width,height,x,y,w){
  const [q,W,H]=scans[session][page],h=w*height/width;
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px;height:${h}px;max-width:none;margin:0;border:none;border-radius:0;overflow:hidden" viewBox="${left} ${top} ${width} ${height}" overflow="hidden"><image href="content/exams/2026/originals/${session}/q${q}-p${page}.webp" width="${W}" height="${H}"/></svg>`;
 }
 // Mark the intersection itself. The rounded value used in a worked example
 // can differ slightly from the position at the centre of a thick curve.
 function rays(page,frame,origin,readings){
  const [left,top,width,height]=frame,k=336/width;
  const X=x=>12+(x-left)*k,Y=y=>36+(y-top)*k;
  const [x,y]=origin,h=height*k;
  return readings.map(([label,u,v,value,note])=>step(label,h+98,
   t(180,22,'עמ׳ '+page+' בשאלון · '+label)+crop(page,...frame,12,36,336)+
   guide('M'+X(x)+' '+Y(y)+'V'+(36+h-4))+
   wire('M'+X(x)+' '+Y(y)+'L'+X(u)+' '+Y(v),blue,2.6)+dot(X(x),Y(y),blue)+ring(X(u),Y(v))+
   row(h+45,value,green),note));
 }
 function trip(page,frame,target,time,amps){
  const [l,u,w,h]=frame,k=270/w,x=72+(target[0]-l)*k,y=12+(target[1]-u)*k,end=12+h*k;
  const chart=crop(page,...frame,72,12,270)+t(34,y+5,time)+vec(63,y,x-11,y,blue)+ring(x,y);
  return [
   step('מהזמן אל השפה הימנית',end+30,chart,'זהו קטע מוגדל מהאופיין המקורי בעמ׳ '+page+'. מחפשים זרם שמספיק גם למפסק האיטי בתחום. הולכים בגובה הזמן הנתון עד השפה הימנית המסומנת בעיגול.'),
   step('מהחיתוך אל ציר הזרם',end+57,chart+vec(x,y+11,x,end,green)+t(x,end+29,amps,green),'יורדים אנכית וקוראים בקירוב בסולם לוגריתמי. בין 1 ל־10 קילו־אמפר הקווים הקטנים מסמנים 2, 3 וכן הלאה במרווחים שהולכים ומצטמצמים. לפני הצבה בנוסחת החתך ממירים לאמפר.')
  ];
 }
 return {put,items,crop,rays,trip,step,calc,pair,form,all,guide,outline,sketch,row,tag,t,wire,dot,vec,blue,green,red,muted,ink,ring};
}
