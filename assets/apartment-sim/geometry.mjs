// Shared by the live drawing and the before/after preview on a guide page.
const escapeText=value=>String(value).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
const pos=p=>p[0]+' '+(-p[1]);
function svg(tag,attrs,body=''){return '<'+tag+' '+attrs+'>'+body+'</'+tag+'>';}
function shape(s,color,width=1.6) {
  const att='fill="none" vector-effect="non-scaling-stroke" stroke="'+color+'" stroke-width="'+width+'"';
  if(s.type==='node')return '<g transform="translate('+pos(s.a)+')"><circle r="2.8" '+att+'/><path d="M-4 0H4M0 -4V4" '+att+'/></g>';
  if(s.type==='dim')return dimension(s,color);
  if(s.type==='block')return s.parts.map(part=>shape(part,color,width)).join('');
  const {a,b}=s;
  if(s.type==='circle')return svg('circle','cx="'+s.c[0]+'" cy="'+(-s.c[1])+'" r="'+s.r+'" '+att);
  if(s.type==='text')return svg('text','transform="translate('+pos(a)+') rotate('+(-(s.angle||0))+')" direction="ltr" unicode-bidi="isolate" text-anchor="start" font-family="Arial" font-size="'+(s.size||18)+'" fill="'+color+'"',escapeText(s.text));
  if(s.type==='rect')return svg('rect','x="'+Math.min(a[0],b[0])+'" y="'+(-Math.max(a[1],b[1]))+'" width="'+Math.abs(b[0]-a[0])+'" height="'+Math.abs(b[1]-a[1])+'" '+att);
  if(s.type==='arc'){
    const radius=Math.hypot(a[0]-s.c[0],a[1]-s.c[1]);
    return svg('path','d="M'+pos(a)+' A'+radius+' '+radius+' 0 '+(s.large?1:0)+' '+(s.cw?1:0)+' '+pos(b)+'" '+att);
  }
  return svg('path','d="M'+pos(a)+' L'+pos(b)+'" '+att);
}
function dimension(s,color) {
  const {a,b,at}=s,h=s.orientation==='h';
  const p=h?[a[0],at]:[at,a[1]], q=h?[b[0],at]:[at,b[1]];
  const distance=Math.abs(h?q[0]-p[0]:q[1]-p[1]);
  let lines='M'+pos(a)+' L'+pos(p)+' L'+pos(q)+' L'+pos(b);
  for(const pt of [p,q])lines+=' M'+(pt[0]-3)+' '+(-pt[1]+4)+' l6 -8';
  const x=(p[0]+q[0])/2-(h?0:5),y=-(p[1]+q[1])/2-(h?Math.max(5,(s.labelSize||0)*.2):0);
  return svg('path','d="'+lines+'" fill="none" stroke="'+color+'" vector-effect="non-scaling-stroke" stroke-width="1"')+
    svg('text','x="'+x+'" y="'+y+'" transform="rotate('+(h?0:-90)+' '+x+' '+y+')" fill="'+color+'" font-family="Arial" font-size="'+(s.labelSize||(distance<=20?10:15))+'" text-anchor="middle" paint-order="stroke" stroke="#152331" stroke-width="2"',distance);
}
export {escapeText, pos, svg, shape};
