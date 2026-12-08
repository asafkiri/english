export const ink='#17283b',blue='#1464ac',green='#5df6ae',dark='#202f40',white='#fff';
export const box=(x,y,w,h,f='none',s='#9eacba',a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" ${a}/>`;
export const t=(x,y,v,c=ink,z=16)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" direction="${/[א-ת]/.test(v)?'rtl':'ltr'}">${v}</text>`;
export const line=(d,c=white,w=2,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
export const printIcon=(x,y)=>`<g transform="translate(${x} ${y})">${box(3,0,16,22,white,ink)+box(0,6,22,11,'#bcd6e8',ink)+box(4,12,14,11,white,ink)}</g>`;
export const dot=(x,y,r,c=white,f='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="1.8"/>`;
export const at=(x,y,body,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
export const aim=(x,y)=>`<circle data-ws-target="" cx="${x}" cy="${y}" r="1" fill="transparent"/>`;
export const focus=(x,y,w,h)=>box(x-2,y-2,w+4,h+4,'none','#ffb22e','stroke-width="2.5" rx="2"');
export const svg=(view,body,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view.join(' ')}" font-family="Segoe UI,Arial,sans-serif" direction="ltr" ${extra}>${body}</svg>`;
export const inside=(drawing,x,y,w,h)=>drawing.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
export function windowArt(w,h,body,point,kind='dialog',crop){
  const view=[0,0,w,h];
  const [x,y]=point||[w/2,h/2];
  const cw=Math.min(342,w),ch=Math.min(91,h);
  const close=crop||[Math.max(0,Math.min(w-cw,x-cw/2)),Math.max(0,Math.min(h-ch,y-ch/2)),cw,ch];
  return {kind,view,close,body:body+(point?aim(x,y):'')};
}
