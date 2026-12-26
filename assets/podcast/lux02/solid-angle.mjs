// Project a small circle ON a sphere, not a flat slice of a disc.
// All directions in a cone with axis n and half-angle beta intersect the
// sphere in a cap. Rotating n moves the patch and rays together.
import {B,C,G,O,PG,S,V,W,box,dot,label,line,path,ramp} from '../busbars/ink.mjs';

const {PI,sin,cos}=Math;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const layer=(a,s)=>'<g opacity="'+a+'">'+s+'</g>';
const strip=(s,c=G)=>box(13,368,694,54,PG,12)+label(360,404,s,27,c);
const oval=(x,y,a,b,fill,stroke='none',w=2)=>
  '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const point=(x,y,r,theta)=>[x+r*cos(theta),y+r*sin(theta)];
const shell=`<defs>
  <radialGradient id="lx2-sky" cx="34%" cy="27%" r="74%">
    <stop stop-color="#ffffff"/><stop offset=".8" stop-color="#d6ecf9"/><stop offset="1" stop-color="#bdd9eb"/>
  </radialGradient>
</defs>`;
function globe(x,y,r) {
  return dot(x,y,r,'url(#lx2-sky)','#6ba0c2',2.6)+
    [.32,.78].map(k=>oval(x,y,r*k,r,'none','#8ab6ce',1.5)).join('')+
    [-.7,0,.7].map(k=>oval(x,y+k*r*.97,r*Math.sqrt(1-k*k),.19*r*Math.sqrt(1-k*k),'none','#8ab6ce',1.7)).join('');
}
function source(x,y) {
  return dot(x,y,16,'#fff2b9',O,2)+dot(x,y,9,'#f5bc3d')+dot(x-3,y-3,4,W);
}
function ray(x,y,a,b,u,color=O) {
  return line(x,y,a,b,color,2.4)+dot(x+(a-x)*u,y+(b-y)*u,4.4,color,W,1.5);
}
function bundle(x,y,r,t,half=false) {
  // The ending rays are distributed on the surface, including out-of-plane directions.
  return repeat(20,i=>{
    const angle=(i+.5)*PI/(half?20:10), depth=i%3===1?.58:1;
    return ray(x,y,...point(x,y,r*depth,angle),(t*.42+.16*i)%1,depth<1?'#d8984c':O);
  });
}
function cap(x,y,r,theta,beta,t) {
  const phi=1.02; // inclination from the camera, keeping the whole cap visible
  const edge=a=>{
    const u=sin(phi)*cos(beta)+cos(phi)*sin(beta)*cos(a), v=sin(beta)*sin(a);
    return [x+r*(u*cos(theta)-v*sin(theta)),y+r*(u*sin(theta)+v*cos(theta))];
  };
  const rim=Array.from({length:36},(_,i)=>edge(i*PI/18));
  const curve='M'+rim.join('L')+'Z';
  return layer(.23,path('M'+[x,y]+'L'+edge(-1.8)+'L'+edge(1.8)+'Z','none',0,'#fba333'))+
    repeat(7,i=>ray(x,y,...edge(2*PI*i/7),(t*.38+.1*i)%1))+
    layer(.64,path(curve,V,3,'#ae8bff'))+
    dot(...edge(t*1.6),6,V,W,2);
}
function pair(t) {
  const full=globe(192,195,123)+bundle(192,195,123,t)+source(192,195);
  const half=globe(528,195,123)+layer(.89,box(400,66,256,129,W,0))+
    oval(528,195,123,23,'#d3ebe6',G)+bundle(528,195,123,t,true)+source(528,195);
  return shell+label(360,35,'אותו שטף מתפזר באחידות',28)+full+half+
    label(528,146,'חצי כדור',27,G)+
    label(192,351,'4π sr',27,B)+label(528,351,'2π sr',27,G)+
    strip('בחצי מתחום הכיוונים העוצמה כפולה');
}
export function sphere(scene,p,t) {
  if(scene==='scatter')return pair(t);
  const half=scene==='hemi'||scene==='hood';
  const whole=['bulb','all','fullSphere'].includes(scene);
  const many=scene==='directions', x=203,y=200,r=143;
  const head=many?'השטף הכולל מתפזר בכיוונים שונים':half?'מאירים את כל החצי התחתון':
    whole?'מקור האור במרכז הכדור':'מהו תחום הכיוונים של האלומה?';
  let drawing=shell+label(360,34,head,28,C)+globe(x,y,r);
  if(whole||half||many) {
    if(half) {
      const amount=scene==='hood'?ramp(p,0,.52):1;
      drawing+=layer(.93*amount,box(54,49,299,151,W,0))+
        layer(amount,oval(x,y,r,27,'#caeae3',G,3)+path('M162 196Q203 150 244 196Z',C,3,C))+
        layer(1-amount,bundle(x,y,r,t));
    }
    drawing+=layer(scene==='hood'?ramp(p,0,.52):1,bundle(x,y,r,t,half))+source(x,y);
    drawing+=label(525,134,many?'כל השטף יחד':half?'חצי מעטפת':'מעטפת שלמה',28,C)+
      label(525,213,many?'φ  [lm]':half?'2π sr':'4π sr',43,many?O:half?G:B)+
      label(525,279,many?'נמדד בלומן':'זווית מרחבית',27,S);
    return drawing+strip(many?'כדי לבדוק נקודה נבחר כיוון אחד':
      half?'האלומה ממלאת את כל חצי המרחב התחתון':'מכאן אפשר לצאת לכל כיוון במרחב');
  }
  const theta=scene==='direction'?1.28-.55*ramp(p,.06,.76):.73;
  const beta=scene==='angle'?.24+.17*ramp(p,.05,.78):scene==='direction'?.24:.41;
  drawing+=cap(x,y,r,theta,beta,t)+source(x,y);
  if(scene==='direction')return drawing+
    label(520,138,'שטף באלומה',28,C)+line(407,166,634,166,C,3)+
    label(520,208,'זווית מרחבית',28,V)+label(520,297,'I  [cd]',35,O)+
    strip('בפיזור אחיד · אותה עוצמה בכל כיוון באלומה');
  const [a,b]=point(x,y,r,-.64);
  return drawing+line(x,y,a,b,B,4)+dot(a,b,6,B,W,2)+
    label(243,145,'r',32,B)+line(a,b,395,b,B,2.5)+
    label(520,b+9,'רדיוס הכדור',26,B)+
    line(284,282,380,282,V,3)+label(536,290,'שטח על המעטפת',26,V)+
    label(520,210,'ω  [sr]',36,C)+
    strip(scene==='sterad'?'יחידת הזווית המרחבית היא סטרדיאן':
      scene==='globe'?'מחלקים את השטח הסגול בריבוע הרדיוס':
      'ככל שהאלומה רחבה יותר, הכתם גדל');
}
