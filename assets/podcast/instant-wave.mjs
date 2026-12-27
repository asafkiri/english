// The classroom example and all the moving traces share the same RL model.
// t in periods, current in units of peak periodic current. No wall-clock timers.
import { waveAt } from '../instant-current.mjs?v=1';
const paper='#0a1c2c', white='#f3f8ff', blue='#72c2ff', gold='#ffb567', green='#5ee4be';
const ink='#102b40', gray='#b8cede', rule='#345066';
const colors=[blue,gold,green], turn=2*Math.PI;
const fix=n=>+n.toFixed(2);
const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=t=>clamp(t)**2*(3-2*clamp(t));
const txt=(x,y,value,color=white,size=28,weight=600)=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="middle" direction="'+(/[א-ת]/.test(value)?'rtl':'ltr')+'" unicode-bidi="isolate">'+value+'</text>';
const line=(x,y,u,v,c=rule,w=2,dash='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(dash||'none')+'" fill="none" stroke-linecap="round"/>';
const rect=(x,y,w,h,fill=ink,r=16)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
const dot=(x,y,c,r=8)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+paper+'" stroke-width="3" fill="'+c+'"/>';
const path=(d,c,w=5,opacity=1)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" opacity="'+opacity+'" stroke-linecap="round" stroke-linejoin="round"/>';
const plot=(x,span,y,f,n=150)=>Array.from({length:n+1},(_,i)=>(i?'L':'M')+fix(x+span*i/n)+' '+fix(y+f(i/n))).join('');
const arrow=(x,y,u,v,c,w=5)=>{
  const a=Math.atan2(v-y,u-x), dx=14*Math.cos(a),dy=14*Math.sin(a);
  return line(x,y,u-dx*.5,v-dy*.5,c,w)+'<polygon points="'+u+','+v+' '+(u-dx+.6*dy)+','+(v-dy-.6*dx)+' '+(u-dx-.6*dy)+','+(v-dy+.6*dx)+'" fill="'+c+'"/>';
};
const number=v=>Math.abs(v)<.005?'0.00':(v<0?'−':'+')+Math.abs(v).toFixed(2);
const background=rect(0,0,720,430,paper,0);
const base=[82,200,320], x=t=>166+168*t, y=(v,i)=>base[i]-45*v;
const traces=base.map((z,i)=>plot(x(0),504,z,p=>-45*waveAt(3*p)[i],240));
const names=['מחזורי','זמני','סכום'];
function stack(t,focus=-1,visible=3,progress=1) {
  let s='';
  for (let i=0;i<3;i++){
    const z=base[i],color=colors[i];
    s+=rect(12,z-57,696,112,i===focus?'#163951':'#0e2538');
    for(let k=0;k<=3;k++)s+=line(x(k),z-48,x(k),z+48,rule,2,'4 6');
    s+=line(150,z,687,z,'#506981');
    if(i>=visible)continue;
    const alpha=focus<0||focus===i?1:.43;
    s+=txt(80,z-8,names[i],color,28)+txt(80,z+31,number(waveAt(t)[i]),white,29);
    s+=path(traces[i],color,4.8,alpha);
    if(focus===i && progress<1)s+=rect(x(3*progress),z-51,504*(1-progress),102,'#163951',0);
  }
  s+=line(x(t),16,x(t),377,white,2.5,'6 5');
  for(let i=0;i<visible;i++)s+=dot(x(t),y(waveAt(t)[i],i),colors[i],9);
  for(let i=0;i<=3;i++)s+=txt(x(i),411,['0','T','2T','3T'][i],gray,25);
  return s+txt(73,410,'זמן',gray,25);
}
function compare(p) {
  const t=3*p;
  let s=txt(215,46,'הרכיב המחזורי',blue)+txt(513,46,'הזרם הכולל',green);
  s+=line(52,226,677,226,'#54718a')+line(52,79,52,360,'#54718a');
  for(let i=1;i<=3;i++)s+=line(52+i*204,79,52+i*204,360,rule,2,'5 7')+txt(52+i*204,395,i===1?'T':i+'T',gray);
  const X=52+204*t, Y=i=>226-104*waveAt(t)[i];
  for(const i of [0,2]){
    const d=plot(52,612,226,z=>-104*waveAt(3*z)[i],240);
    s+=path(d,colors[i],i===0?9:4.5,.28);
    if(p>.001)s+=path(plot(52,612*p,226,z=>-104*waveAt(t*z)[i],220),colors[i],i===0?9:4.5);
  }
  return s+line(X,Y(0),X,Y(2),gold,6)+dot(X,Y(0),blue,10)+dot(X,Y(2),green,7)+txt(60,395,'0',gray);
}
function cancel(p,mode) {
  const a=waveAt(0)[1];
  const k=mode==='flip'?smooth(p*1.5):1;
  const label=mode==='flip'?'סימן הפוך לערך ההתחלתי':mode==='cancelled'?'הסכום ברגע הקצר':mode==='init'?'ברגע הופעת הקצר':'שני הרכיבים באותו רגע';
  let s=txt(360,48,label,white,33);
  const height=106*a;
  const z=228;
  s+=line(48,z,672,z,gray)+txt(32,z+8,'0',gray,23);
  const h=[-height,height,0];
  const names=['iₚ(0)','iₐ(0)','iₖ(0)'];
  for(let i=0;i<3;i++){
    if(i===2&&k<1)continue;
    if(i===1&&k<1)s+='<g opacity="'+k+'">';
    const x=139+219*i;
    s+=rect(x-79,72,158,272,ink);
    s+=line(x-75,z,x+75,z,'#58778d',2);
    const v=h[i];
    if(Math.abs(v)>1)s+=rect(x-24,Math.min(z,z-v),48,Math.abs(v),colors[i],7);
    s+=txt(x,108,names[i],colors[i],31)+dot(x,z-v,colors[i],8)+txt(x,394,number(v/106),colors[i],35);
    if(i===1&&k<1)s+='</g>';
  }
  s+=txt(248,388,'+',white,33);
  if(k===1)s+=txt(467,388,'=',white,33);
  else s+=dot(139+219*k,z+height*(1-2*k),white,8);
  if(mode==='init')s+=line(139,z,139,z+height*smooth(p),white,3);
  if(mode==='balance')s+=line(139,z,139,z+height*smooth(p),white,3)+line(358,z,358,z-height*smooth(p),white,3);
  if(k===1)s+='<circle cx="577" cy="228" r="'+(12+16*smooth(p))+'" fill="none" stroke="'+green+'" stroke-width="3"/>';
  return s;
}
function coil(p){
  let s=txt(360,46,'השראות ורציפות הזרם',white,32);
  for(let j=0;j<3;j++){
    const a=clamp((p-.1*j)*1.7);
    s+='<ellipse cx="360" cy="151" rx="'+(133+j*58)+'" ry="'+(25+j*20)+'" fill="none" stroke="'+blue+'" stroke-dasharray="11 8" stroke-dashoffset="'+fix(-p*85)+'" stroke-width="3" opacity="'+a*.62+'"/>';
  }
  let d='M75 160H235';
  for(let i=0;i<5;i++)d+='c0 -56 50 -56 50 0';
  s+=path(d+'H645',gold,8)+arrow(89,131,176,131,green)+txt(126,114,'i',green);
  s+=line(59,338,663,338,gray)+line(198,245,198,385,rule,3,'6 6');
  s+=txt(122,302,'לפני הקצר',gray,24)+txt(196,408,'t = 0',gray,23)+line(60,338,198,338,green,5);
  const q=smooth(p*1.2);
  return s+path(plot(198,452*q,338,z=>-65*waveAt(z*q)[2]),green,6)+dot(198+452*q,338-65*waveAt(q)[2],green);
}
function height(p,id){
  let s=txt(232,45,'הרכיב המחזורי',blue,30)+txt(553,45,'ערך יעיל',gold,29);
  const z=228, y0=z-130, rms=z-130/Math.SQRT2;
  const t=id==='rms'?p:id==='peak'?.25:smooth(p);
  s+=line(57,z,680,z,gray)+line(57,70,57,375,gray);
  const sine=plot(57,592,z,q=>-130*Math.sin(turn*q));
  s+=path(sine,blue,5,id==='rms'?.48:1);
  s+=line(57,rms,650,rms,gold,3,'10 8')+txt(675,rms+8,'Iᴋ',gold,25);
  if(id==='peak'||id==='amplitude'){
    const u=id==='peak'?smooth(p*1.65):1;
    s+=arrow(205,z,205,z-(z-rms)-(rms-y0)*u,green,6)+txt(204,81,'משרעת',green,26);
    s+=arrow(553,z,553,rms,gold,5)+txt(553,271,'Iᴋ',gold,28);
  }
  const xx=57+592*t,yy=z-130*Math.sin(turn*t);
  s+=line(xx,z,xx,yy,blue,3)+dot(xx,yy,blue,9);
  return s+txt(364,404,id==='rms'?'Iᴋ  •  RMS':'√2 × Iᴋ',white,31);
}
function dial(p,id){
  const delta=id==='omega'?turn*p:id==='degrees'?turn*(.25+.75*p):turn*.25*p;
  const cx=162,cy=204,r=121,x=cx+r*Math.cos(delta),y=cy-r*Math.sin(delta);
  let s=txt(163,38,'סיבוב',white,29)+txt(515,38,'גל סינוס',white,29);
  s+='<circle cx="162" cy="204" r="121" fill="none" stroke="'+rule+'" stroke-width="4"/>';
  s+=line(22,cy,302,cy,gray)+line(cx,67,cx,343,gray);
  const q=delta/turn;
  s+=line(340,cy,692,cy,gray)+line(340,65,340,343,gray);
  s+=path(plot(340,338,cy,z=>-r*Math.sin(turn*z)),blue,4,.32);
  if(q>0)s+=path(plot(340,338*q,cy,z=>-r*Math.sin(delta*z)),blue,5);
  s+=line(x,y,340+338*q,y,gold,2.6,'6 6')+arrow(cx,cy,x,y,green,6)+dot(x,y,green)+dot(340+338*q,y,blue);
  s+=txt(160,396,(2*q).toFixed(2)+'π rad',gold,32)+txt(520,396,Math.round(q*360)+'°',gold,32)+txt(340,396,'=',white,32);
  return s;
}
function decay(p,id){
  const v=id==='decay'?4*p:id==='tau'?Math.min(1,p*1.22):1;
  const x=t=>105+137*t, y=t=>331-211*Math.exp(-t);
  let s=txt(360,43,'גודל הרכיב הישר ביחס לערך ההתחלתי',white,30);
  s+=line(x(0),94,x(0),331,gray)+line(x(0),331,680,331,gray);
  for(let n=0;n<=4;n++){
    s+=line(x(n),105,x(n),331,rule,2,'5 6');
    if(id!=='ratio')s+=txt(x(n),372,['0','τ','2τ','3τ','4τ'][n],n===1?gold:gray,28);
  }
  s+=txt(51,129,'100%',gray,25)+txt(53,y(1)+8,'37%',gold,26)+txt(56,340,'0',gray,24);
  if(id!=='ratio')s+=line(x(0),y(1),x(1),y(1),gold,2.5,'6 6')+line(x(1),y(1),x(1),331,gold,2.5,'6 6');
  if(id==='ratio'){
    const k=1+smooth(p);
    s+=txt(x(0),372,'0',gray)+txt(x(k),372,'τ',gold,31)+txt(629,372,'זמן',gray);
    s+=line(x(0),y(1),x(k),y(1),gold,2.5,'6 6');
    s+=path(plot(x(0),548,331,q=>-211*Math.exp(-4*q)),gray,3,.7);
    s+=path(plot(x(0),548,331,q=>-211*Math.exp(-4*q/k)),gold,5);
    s+=dot(x(k),y(1),gold)+line(x(k),y(1),x(k),331,gold,3);
    s+=txt(506,124,'τ = L / R',gold,35)+txt(505,171,'R קבוע',gray,26);
  } else {
    s+=path(plot(x(0),548,331,q=>-211*Math.exp(-4*q)),gold,5);
    s+=line(x(v),331,x(v),y(v),green,3)+dot(x(v),y(v),green,10);
    s+=rect(361,91,311,94,ink);
    s+=txt(516,133,(Math.exp(-v)*100).toFixed(1)+'%',green,37)+txt(516,168,v===1?'t = τ':'t = '+v.toFixed(2)+'τ',gray,26);
    if(id==='percent')s+='<circle cx="'+x(v)+'" cy="'+y(v)+'" r="'+(14+14*smooth(p))+'" fill="none" stroke="'+green+'" stroke-width="3"/>';
  }
  return s;
}
function sum(p,id){
  // One instant when the signed total is negative, so the final absolute value is visible.
  const t=.94, [,,k]=waveAt(t), magnitude=id==='magnitude';
  let s=txt(360,45,'באותו רגע על הגל',white,32);
  const z=156;
  for(const i of [0,1,2]){
    const d=plot(45,624,z,q=>-70*waveAt(1.25*q)[i]);
    s+=path(d,colors[i],i===2?6:4,i===2?1:.84);
  }
  const cursor=45+624*(id==='join'?t*smooth(p):t)/1.25;
  s+=line(cursor,61,cursor,241,white,2,'6 6');
  const values=waveAt((cursor-45)/624*1.25);
  values.forEach((v,i)=>{s+=dot(cursor,z-70*v,colors[i])});
  if(!magnitude){
    const terms=[number(values[0]),' + ',number(values[1]),'≈',number(values[2])];
    const xx=[114,234,353,472,595];
    s+=txt(114,301,'iₚ',blue,31)+txt(353,301,'iₐ',gold,31)+txt(595,301,'iₖ',green,31);
    if(id==='signed'){
      const i=2*Math.min(2,Math.floor(p*3));
      s+=line(xx[i]-46,384,xx[i]+46,384,colors[i/2],5);
    }
    terms.forEach((v,i)=>{s+=txt(xx[i],363,v,[blue,gray,gold,gray,green][i],i%2?33:38)});
  } else {
    s+=rect(40,262,275,141)+rect(401,262,276,141);
    s+=txt(178,311,'זרם עם סימן',gray,26)+txt(178,372,number(k),green,42);
    s+=arrow(329,335,388,335,white);
    s+='<g opacity="'+(.28+.72*smooth(p*2))+'">'+txt(539,311,'גודל הזרם',gray,26)+txt(539,372,Math.abs(k).toFixed(2),white,42)+'</g>';
  }
  return s;
}
export function waveScene(id,p){
  const t=clamp(p);
  let s;
  switch(id){
    case 'intro': s=stack(.47*smooth(t));break;
    case 'overview': s=stack(0,Math.min(2,Math.floor(3*t)));break;
    case 'periodic': s=stack(3*t,0,1,t);break;
    case 'offset': s=stack(3*t,1,2,t);break;
    case 'total': s=stack(3*t,2,3,t);break;
    case 'init':case 'balance':case 'cancelled':case 'flip':s=cancel(t,id);break;
    case 'compare':s=compare(t);break;
    case 'coil':s=coil(t);break;
    case 'rms':case 'peak':case 'amplitude':s=height(t,id);break;
    case 'omega':case 'rad':case 'degrees':s=dial(t,id);break;
    case 'minus':{
      const focus=Math.min(2,Math.floor(3*t));
      s=stack(0,focus);
      const r=13+7*Math.sin(Math.PI*t*3)**2;
      s+='<circle cx="'+x(0)+'" cy="'+y(waveAt(0)[focus],focus)+'" r="'+r+'" fill="none" stroke="'+colors[focus]+'" stroke-width="3"/>';
      break;
    }
    case 'ratio':case 'decay':case 'tau':case 'percent':s=decay(t,id);break;
    case 'join':case 'signed':case 'magnitude':s=sum(t,id);break;
    default:throw Error('Unknown wave cue '+id);
  }
  return background+s;
}
