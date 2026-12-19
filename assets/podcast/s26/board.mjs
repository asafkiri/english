// Coordinate system of the shared 720 × 430 narration board.
export const mint='#59efd2', sky='#88c4ff', gold='#ffcf73', pink='#ff9d9d', pale='#ecf6ff', dim='#62809d';
export const lerp=(t,d=0,span=1.5)=>Math.max(0,Math.min(1,(t-d)/span));
export function text(x,y,value,c=pale,size=31,anchor='middle'){
  const dir=/[א-ת]/.test(value)?'rtl':'ltr';
  return `<text x="${x}" y="${y}" direction="${dir}" text-anchor="${anchor}" fill="${c}" font-weight="650" font-size="${size}">${value}</text>`;
}
export const dot=(x,y,c=mint,r=8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
export const path=(d,c=pale,w=5,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" ${more}/>`;
export const line=(x,y,u,v,c,w,extra)=>path('M'+x+' '+y+'L'+u+' '+v,c,w,extra);
export const box=(x,y,w,h,c='#152f46',stroke='none',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
export function arrow(x,y,u,v,c,t=60,delay=0,w=7){
  const k=lerp(t,delay,1.15),X=x+k*(u-x),Y=y+k*(v-y);
  if(!k)return '';
  return line(x,y,X,Y,c,w)+`<path transform="translate(${X} ${Y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="M2 0L-17 -10V10Z" fill="${c}"/>`;
}
export function flow(d,t,c=mint){
  return path(d,c,9)+path(d,'white',5,'stroke-dasharray="7 52" stroke-dashoffset="'+(-t*68%59)+'"');
}
export const polar=(x,y,r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
export const vec=(x,y,r,deg,c,t,d)=>arrow(x,y,...polar(x,y,r,deg),c,t,d);
export function bars(data,t,max){
  let out='',step=390/data.length;
  data.forEach(([label,value,amount,color],i)=>{
    const y=18+i*step;
    out+=text(34,y+31,label,color,32,/[א-ת]/.test(label)?'end':'start')+text(678,y+31,value,pale,32,/[א-ת]/.test(value)?'start':'end')
      +box(36,y+54,640,24)+box(36,y+54,640*amount/max*lerp(t,.28*i,1.4),24,color);
  });
  return out;
}
export const ground=(x,y)=>path(`M${x-28} ${y}h56m-44 11h32m-23 11h14`,sky,4);
export const lens=(source,pageWidth,pageHeight,[x,y,w,h],marks='')=>
  `<svg width="720" height="430" viewBox="${x} ${y} ${w} ${h}" overflow="hidden"><image width="${pageWidth}" height="${pageHeight}" href="${source}" preserveAspectRatio="none"/>${marks}</svg>`;
export const highlight=([x,y,w,h])=>box(x,y,w,h,'#ffc30033','#be6900',5);
