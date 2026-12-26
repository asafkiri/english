// Orthographic view around OP. The same point on the work surface is used
// in the ceiling plan and the section. Drawing coordinates, not exam data.
import {B,C,G,O,P,PG,S,V,W,box,dot,label,line,path,ramp} from '../busbars/ink.mjs';

const {cos,sin,hypot,PI,sqrt}=Math;
const grid=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const layer=(a,s)=>a>0?'<g opacity="'+a+'">'+s+'</g>':'';
const stroke=(a,b,c,w=3,dash)=>line(...a,...b,c,w,dash);
const panel=(s,c)=>box(20,367,680,53,PG,12)+label(360,402,s,27,c);
const point=(a,color)=>dot(...a,11,color,W,3);

// Coordinates u along OP and v across it make OP the axis of rotation.
// Tilting the plane while rolling the camera keeps both ends in view.
function camera(progress) {
  const tilt=progress*PI/2, pitch=sin(tilt), roll=.6*(1-pitch), c=sqrt(1-roll*roll);
  const ox=193-68*pitch, oy=86+216*pitch;
  return (x,y,z=0)=>{
    const u=.8*x+.6*y, v=(.8*y-.6*x)*cos(tilt)-z*pitch;
    return [ox+c*u-roll*v,oy+roll*u+c*v];
  };
}

function surface(project) {
  const side=(x,y,a,b)=>stroke(project(x,y),project(a,b),'#cee0eb',1.4);
  const outline=[[-92,-36],[428,-36],[428,268],[-92,268]].map(p=>project(...p));
  return '<svg x="25" y="46" width="670" height="311" viewBox="25 46 670 311" overflow="hidden">'+
    path('M'+outline.join('L')+'Z','#93b2c4',2,'#edf5fb')+
    grid(12,i=>side(-80+i*44,-36,-80+i*44,268))+
    grid(7,i=>side(-92,-20+44*i,428,-20+44*i))+'</svg>';
}

// The plan stays as a small reference while the new triangle is formed.
export function planReference() {
  return box(463,52,228,175,P,15)+label(577,84,'מבט על',26,S)+
    path('M506 110H634V206',B,3,'none','7 6')+
    path('M618 110V126H634',B,2.2)+line(506,110,634,206,G,5)+
    point([506,110],B)+point([634,206],V)+label(482,119,'O',25,B)+
    label(658,215,'P',25,V)+label(549,187,'ℓ',31,G);
}

export function plan(scene,p,t) {
  const turn=scene==='turn', first=scene==='plan', legs=scene==='planXY';
  const angle=turn?ramp(p,.07,.76):0, view=camera(angle);
  const a=view(0,0),b=view(320,240),corner=view(320,0),source=view(0,0,224);
  const [x,y]=a,[X,Y]=b, dx=X-x,dy=Y-y,d=hypot(dx,dy);
  const q=first?ramp(p,.10,.48):1;
  const reveal=ramp(angle,.12,.24), drop=1-ramp(angle,.01,.16);
  const focus=legs?ramp(p,.32,.55):1;
  const plane=surface(view)+layer(drop*(first?.22:1),
    stroke(a,corner,B,4,'9 6')+stroke(corner,b,B,4,'9 6')+
    path('M'+view(299,0)+'L'+view(299,21)+'L'+view(320,21),B,2.5)+
    (legs?line(x,y,x+320*ramp(p,.02,.4),y,B,6)+line(513,86,513,86+240*focus,B,6):'')+
    box(315,65,76,43,W)+label(353,96,'Δx',29,B)+
    box(528,185,72,43,W)+label(564,216,'Δy',29,B));
  const section=layer(reveal,
    path('M'+source+'L'+a+'L'+b+'Z','none',0,'#fff3d5')+
    stroke(source,a,B,4,'8 6')+stroke(source,b,'#ffce64',8)+
    stroke(source,b,O,3.4)+
    box(source[0]-30,source[1]-12,60,15,C,6)+
    box(source[0]-22,source[1]-4,44,7,'#ffd44a',3)+
    label(x-44,(source[1]+y)/2+8,'h',31,B)+
    label(source[0]+.59*(X-source[0]),source[1]+.59*(Y-source[1])-23,'r',31,O)+
    path('M'+view(0,0,20)+'L'+view(16,12,20)+'L'+view(16,12),B,2.6));
  const f=(t/2.7)%1;
  const title=first?'מבט על · מההיטל אל הסרגל':legs?'שני מרחקים ניצבים על השולחן':
    !turn?'האלכסון של מישור העבודה':angle<.7?'מסתכלים על אותו קטע מהצד':'מבט צד · הקרן היא היתר החדש';
  const note=first?'שתי הנקודות נמצאות על השולחן':legs?'מודדים בנפרד לאורך ולרוחב':
    !turn?'פיתגורס נותן את אורך הקטע הירוק':angle<.48?'עקבו אחרי הקטע הירוק בין שתי הנקודות':'האלכסון הירוק הפך לבסיס באותו אורך';
  return label(360,33,title,28,C)+layer(1-ramp(angle,.75,.25),plane)+
    layer(ramp(angle,.7,.3),box(45,302,624,13,'#d6e4ed',3)+line(45,302,669,302,C,3))+
    section+layer(ramp(angle,.52,.33),planReference())+
    line(x,y,x+dx*q,y+dy*q,G,6)+dot(x+dx*f*q,y+dy*f*q,6,G,W,2)+
    point(a,B)+point(b,V)+label(x-28,y+8,'O',27,B)+label(X+28,Y+8,'P',27,V)+
    layer(q,label(x+dx/2-34*dy/d,y+dy/2+34*dx/d+9,'ℓ',34,G))+
    panel(note,G);
}
