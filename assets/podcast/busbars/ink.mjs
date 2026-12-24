// SVG primitives for the white lesson board. Motion always follows media time.
export const C='#132e45', S='#456075', B='#165fa7', G='#077a69', O='#b64920', V='#6a49a2', A='#bd652f',
  P='#f1f5f8', PB='#e9f2fc', PG='#e3f4ef', PO='#fff0e3', W='#fff';
const round = v => Math.round(v*10)/10;
export const box = (x,y,w,h,fill=P,r=12,stroke='none',sw=2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export const path = (d,color=C,width=3,fill='none',dash='none') =>
  `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
export const line = (x,y,X,Y,color=C,width=3,dash='none') => path(`M${x} ${y}L${X} ${Y}`,color,width,'none',dash);
export const dot = (x,y,r=6,fill=C,stroke='none',sw=2) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
export function arrow(x,y,X,Y,color=B,width=4,headLength=14,both=false) {
  const a = Math.atan2(Y-y,X-x), len = Math.min(headLength,Math.hypot(Y-y,X-x)/(both?2:1));
  const u = len*Math.cos(a), v = len*Math.sin(a);
  const head = (q,r,k) => path(`M${q} ${r}L${round(q-k*u+v*.46)} ${round(r-k*v-u*.46)}L${round(q-k*u-v*.46)} ${round(r-k*v+u*.46)}Z`,color,1,color);
  return line(round(x+u*.75*both),round(y+v*.75*both),round(X-u*.75),round(Y-v*.75),color,width)+head(X,Y,1)+(both?head(x,y,-1):'');
}
export function label(x,y,text,size=28,color=C,weight=700) {
  const safe=String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return `<text x="${x}" y="${y}" font-family="Rubik,Arial,sans-serif" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="middle" direction="${/[א-ת]/.test(safe)?'rtl':'ltr'}">${safe}</text>`;
}
export const dim = (x,X,y,text,color=B) => arrow(x,y,X,y,color,2.5,12,true)+line(x,y-11,x,y+11,color,2)+line(X,y-11,X,y+11,color,2)+label((x+X)/2,y-13,text,25,color);
export function bar(x,y,w,h=22) {
  const hi='#f9c47c', lo='#ab4922', vertical=h>w, b=round(.18*Math.min(w,h));
  return box(x,y,w,h,'#dd8d51',3,'#994321',1.7)+(vertical?
    box(x+2,y+2,b,h-4,hi,1)+box(x+w-b-1,y+1,b,h-2,lo,1):
    box(x+2,y+2,w-4,b,hi,1)+box(x+1,y+h-b-1,w-2,b,lo,1));
}
export function support(x,y,scale=1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">`+box(-28,58,56,8,S,2)+
    path('M-13 4H13L19 58H-19Z',S,2,'#d5e3ec')+[14,28,42].map(y=>box(-24,y,48,6,'#7894a7',2)).join('')+box(-21,0,42,7,C,2)+'</g>';
}
export const flow = (d,t,color=B,width=5,rate=55) =>
  `<g stroke-dashoffset="${round(-rate*t%36)}">${path(d,color,width,'none','14 22')}</g>`;
export function ramp(t,delay=0,duration=1) {
  const p=Math.max(0, Math.min(1,(t-delay)/duration));
  return p*p*(3-2*p);
}
export const wave=(t,period=3)=>.5-.5*Math.cos(2*Math.PI*t/period);
