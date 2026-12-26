// Shared close-ups. The mechanisms use one contact assembly, viewed from the
// side. Latch travel and time are exaggerated. No timer runs outside media time.
import {B,C,G,O,P,PB,PG,PO,S,V,W,arrow,box,dot,flow,label,line,path,ramp,wave} from '../busbars/ink.mjs';

const repeat=(count,make)=>Array.from({length:count},(_,i)=>make(i)).join('');
const group=(s,transform,opacity=1)=>'<g transform="'+transform+'" opacity="'+opacity+'">'+s+'</g>';
const alpha=(s,p)=>group(s,'translate(0)',p);
const deg=(a,x,y,body)=>group(body,'rotate('+a+' '+x+' '+y+')');
const steel='#bfd0dc', grey='#8ea5b7', gold='#ffd88d', brass='#a75b2a', burnt='#7d381e';
function gradient(id,colours) {
  return '<linearGradient id="pc-'+id+'" x1="0" y1="0" x2="0" y2="1">'+
    colours.map((c,i)=>'<stop offset="'+i/(colours.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
}
const paint=name=>'url(#pc-'+name+')';
const metal=paint('metal'),copper=paint('copper'),body=paint('body');
function surfaces(){
  return '<defs>'+gradient('metal',['#8199ac','#fbffff','#bdcedc','#698197','#d5e3eb'])+
    gradient('copper',['#99401e','#ffbb70','#ffdf98','#d77836','#9e431d','#de8b44'])+
    gradient('body',['#f8fcff','#ecf2f6','#d8e4ec'])+'</defs>';
}
const bolt=(x,y,r=11)=>dot(x,y,r+2,S)+dot(x,y,r,metal,C,1.5)+line(x-r*.6,y+r*.6,x+r*.6,y-r*.6,S,3);
const halo=(x,y,r,t,c)=>dot(x,y,r+4*wave(t,1.8),'none',c,3);
const footer=(text,color=G,fill=PG)=>box(15,343,690,56,fill,12)+label(360,380,text,27,color);

// The upper layer is on the longer arc. Both edges follow the same local
// normal, keeping the bonded interface closed through the entire bend.
function bimetal(p,t,k){
  const q=1-.045*p, h=96*p;
  const curve=d=>{
    const point=i=>{
      const u=i/24, slope=2*h*u/(243*q), offset=d/Math.sqrt(1+slope*slope);
      return [Math.round((89+243*q*u-offset*slope)*10)/10,Math.round((122+h*u*u+offset)*10)/10];
    };
    return Array.from({length:25},(_,i)=>point(i).join(' '));
  };
  const band=(a,b,c)=>path('M'+curve(a).join('L')+'L'+curve(b).reverse().join('L')+'Z',C,1.5,c);
  const x=89+243*q;
  let out=path('M96 122H347',grey,2,'none','7 8')+
    band(-14,0,copper)+band(0,14,'#3776a6')+
    path('M'+curve(5).join('L'),'#83b8e0',3)+
    box(54,88,46,69,metal,6,C,2.4)+bolt(77,122,13);
  if(k==='stretch'){
    const a=ramp(t,.15,3.9);
    out+=box(65,194,132+73*a,11,copper,2)+box(65,212,132+23*a,11,B,2)+
      line(197,184,197,235,S,2,'4 4')+label(168,264,'אילו היו נפרדות',24,C);
  }else if(k==='strip'||k==='layers'){
    out+=arrow(165,80,165,103,O,3,10)+arrow(165,180,165,146,B,3,10)+
      label(181,223,'שכבות צמודות',25,C);
  }else{
    out+=repeat(4,i=>{
      const u=(t*.42+i*.32)%1;
      return alpha(path('M'+(127+i*34)+' '+(226-34*u)+'q-12 -9 0 -18t0 -18',O,4),Math.sin(u*Math.PI)*(.34+.66*p));
    })+label(166,270,'התחממות',24,O);
    if(h>39)out+=arrow(354,123,354,122+h-3,O,3.5,12);
  }
  return out+halo(x-2,122+h,16,t,O);
}

function solenoid(p,t,field,released){
  const x=43+73*p;
  let out=box(116,119,177,94,'#b8c7d0',13,S,3)+
    box(x,149,221,35,metal,5,C,2)+box(x+202,154,24,25,metal,3,C,2)+bolt(x+17,166);
  if(field && !released)out+=repeat(3,i=>{
    const h=84+i*22;
    const loop='M96 166C53 '+(166-h)+' 366 '+(166-h)+' 315 166C366 '+(166+h)+' 53 '+(166+h)+' 96 166Z';
    // Envelope of the field; no moving dots that could be mistaken for current.
    return alpha(path(loop,V,2.6),.43+.4*wave(t,1.9));
  });
  out+=repeat(10,i=>{
    const d='M'+(121+17*i)+' 117q-8 47 10 98';
    return path(d,burnt,15)+path(d,copper,11);
  })+arrow(51+70*p,254,144+70*p,254,V,4,13)+label(148,294,'ליבה נעה',25,V);
  return out+halo(x+220,166,14,t,V);
}

function spring(x1,y1,x2,y2){
  const d=Math.hypot(x2-x1,y2-y1);
  const coil='M0 0V6'+repeat(14,i=>'L'+(i%2?10:-10)+' '+(6+(d-12)*(i+.5)/14))+'L0 '+(d-6)+'V'+d;
  return group(path(coil,S,4),'translate('+x1+' '+y1+') rotate('+(-Math.atan2(x2-x1,y2-y1)*180/Math.PI)+')');
}
function contacts(p,open,t,magnetic){
  const a=-.62*open, x=475+80*Math.cos(a), y=183+80*Math.sin(a);
  const yLatch=228+14*p;
  let s=box(390,63,283,194,W,20,steel,2)+
    box(407,174,69,19,copper,3,brass)+box(606,187,56,18,copper,3,brass)+
    box(604,181,23,9,metal,2,S)+bolt(422,183)+bolt(650,196)+
    spring(546,83,x,y)+bolt(546,83,7)+
    // Trip bar, coupling and the retaining pawl under the moving contact.
    box(293,yLatch,66,14,metal,3,S,2)+
    path('M355 '+(yLatch+7)+'H439L495 '+(210+20*p),S,8)+
    box(488,193+20*p,24,22,metal,4,S,2)+bolt(439,yLatch+7,6);
  if(magnetic)s+=path('M342 166H'+(345+14*p)+'V'+(yLatch+7),S,8)+
    box(341+14*p,139,13,53,metal,4,C,2);
  s+=deg(a*180/Math.PI,475,183,box(467,169,154,15,copper,5,brass,2)+
    box(605,179,20,6,metal,2,S,2)+dot(555,183,5,S))+
    bolt(475,183,12);
  if(!open)s+=flow('M433 181H608V194H636',t,G,4);
  if(open>.3)s+=arrow(619,168,619,181-72*open,O,3.5,11)+halo(614,184,14,t,O);
  return s+label(543,296,open>.3?'המגעים נפרדו':'מגעים סגורים',26,open>.3?O:G)+
    label(348,300,p>.65?'שוחרר':'תפס',24,p>.65?O:S)+
    line(347,271,347,yLatch+16,S,2);
}

const notes={
  thermal:'הזרם מחמם שתי שכבות מתכת מחוברות',
  strip:'הקצה השמאלי קבוע והקצה הימני חופשי',
  layers:'שתי השכבות מחוברות לכל אורכן',
  stretch:'בחימום חופשי כל שכבה הייתה מתארכת אחרת',
  bend:'השכבה שמתארכת יותר בצד החיצוני של הקשת',
  latch:'הפס משחרר את התפס והקפיץ פותח את המגעים',
  release:'הקפיץ פותח את המגעים לאחר שחרור התפס',
  gradual:'הפס זקוק לזמן כדי לצבור חום ולהתכופף',
  slow:'התגובה התרמית דורשת זמן לחימום הפס',
  magnet:'זרם בסליל יוצר שדה מגנטי',
  coil:'הליבה יכולה לנוע בתוך הסליל',
  field:'השדה המגנטי מפעיל כוח על הליבה',
  weak:'זרם קטן עלול שלא להספיק לשחרור המגנטי',
  plunger:'הליבה משחררת את התפס והמגעים נפרדים',
  pull:'גם פתיחה מהירה אורכת זמן',
  fast:'בקצר גדול השחרור המגנטי יכול להקדים את הפס'
};
export function cutaway(k,t,lesson){
  const magnet=['magnet','coil','field','weak','plunger','pull','fast'].includes(k);
  const colour=magnet?V:O;
  const trip=['latch','release','pull','plunger'].includes(k);
  const start={latch:1.52,release:2.32,pull:1.14,plunger:4.59}[k];
  const unlock=trip?ramp(t,start,.19):0;
  const open=trip?ramp(t,start+.17,.38):0;
  const heat={
    thermal:.05*ramp(t,0,2.7),strip:.05,stretch:.05,layers:.05+.04*ramp(t,.1,4.5),
    bend:.09+.7*ramp(t,.3,4.3),latch:.79+.21*ramp(t,0,1.52),
    release:.79+.21*ramp(t,0,2.32),gradual:.08+.62*ramp(t,0,4.1),slow:.11+.21*ramp(t,.2,4.5)
  };
  const movement={magnet:.04*ramp(t,0,2.3),field:.04+.52*ramp(t,.35,3.5),weak:.05,
    coil:0,pull:.56+.44*ramp(t,.05,1.07),plunger:ramp(t,1.85,2.7),fast:.14*ramp(t,.22,2.4)};
  const heading=magnet?'סליל וליבה':'פס דו־מתכתי';
  const status=trip?(magnet?'בהילוך אטי':'בהילוך מהיר'):'מנגנון הפתיחה';
  const name=lesson===4?'מא״ז':'מפסק';
  return surfaces()+box(16,18,689,313,grey,25)+box(12,12,688,313,body,25,S,2)+
    bolt(34,33,8)+bolt(677,33,8)+bolt(34,305,8)+bolt(677,305,8)+
    label(196,48,heading,28,colour)+label(534,48,trip?status:'חתך '+name,27,C)+
    (magnet?solenoid(movement[k],t,k!=='coil'&&k!=='magnet',open):bimetal(heat[k],t,k))+
    contacts(unlock,open,t,magnet)+footer(notes[k],colour,magnet?'#f1ebfb':PO);
}

// Axonometric cable end. The long axis stays fixed while the insulation and
// outer sheath pull back, leaving the ends of the strands in the same place.
export function peeledCable(mode,t,single=false){
  const al=mode==='pvc', plain=mode==='layers', reveal=single?mode==='copper':plain;
  const f=reveal?ramp(t,.18,single?3.5:2.8):1;
  const shell=222+149*(1-f), jacket=434+82*(1-f);
  const hue=single?B:al?V:G;
  const radius=single?75:96;
  const ellipse=(x,y,r,fill,stroke=C,sw=2)=>
    '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(.41*r)+'" ry="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const skin=(x,y,r,len,material,face,edge)=>
    path('M'+x+' '+(y-r)+'h'+len+'v'+(2*r)+'h-'+len+'a'+(.41*r)+' '+r+' 0 0 1 0 -'+(2*r)+'Z',edge,2,material)+
    ellipse(x+len,y,r,face,edge);
  const metalColor=al?S:brass;
  const core=(y,offset,end)=>{
    const x=jacket+offset,rad=single?53:34, r=single?33:21;
    return skin(shell+3,y,rad,x-shell-3,paint('jacket'),al?'#dabdee':single?'#aed9fa':'#8ce0c5',hue)+
      skin(x,y,r,end-x,al?metal:copper,al?'#587183':'#813419',metalColor)+
      repeat(3,i=>line(x+4,y+(i-1)*.51*r,end-.4*r,y+(i-1)*.51*r,metalColor,1.3))+
      repeat(7,i=>{
        const a=i*Math.PI/3,d=i?.595*r:0;
        return ellipse(end+.41*d*Math.cos(a),y+d*Math.sin(a),r*.275,al?'#edf7fc':gold,al?S:brass,1);
      })+
      (mode==='cable'?flow('M'+(x+12)+' '+y+'H'+(end-19),t,'#fff2a6',4):'');
  };
  const caption=plain?'שלושה גידים בתוך מעטה משותף':single?
    mode==='copper'?'חתך בכבל חד־גידי':'בוחרים לפי המוליך, הבידוד ושיטת ההתקנה':
    al?'NAYY  ·  70 °C':'N2XY  ·  90 °C';
  const tag=(x,y,x2,y2,i,color,name)=>{
    const a=Math.floor(t/1.5)%3===i;
    return line(x,y,x2,y2,W,7)+line(x,y,x2,y2,color,3)+dot(x,y,6,color,W,2)+
      (a?halo(x,y,11,t,color):'')+label(x2,y2+(y2<y?-13:28),name,26,color);
  };
  const coreName=plain?'מוליך מתכתי':al?'מוליך אלומיניום':'מוליך נחושת';
  const jacketName=plain||single?'בידוד הגיד':al?'בידוד הגיד · PVC':'בידוד הגיד · XLPE';
  const outerName=plain||single?'מעטה חיצוני':'מעטה · PVC';
  return surfaces()+'<defs>'+gradient('shell',['#2a425a','#526c80','#172c43','#27435f'])+
    gradient('jacket',al?['#694c87','#bea6e0','#7554a9','#513478']:single?
      ['#2c6495','#77bee9','#2469a1','#133f66']:['#0b6959','#5abbab','#098575','#05574d'])+'</defs>'+
    box(12,10,696,315,'#f6f9fb',20)+
    ellipse(shell,176,radius+3,'#d3e3eb','none')+
    skin(62,176,radius,shell-62,paint('shell'),'#d1dce3',C)+
    ellipse(shell,176,radius-12,'#f5f7f4',grey)+
    (single?core(176,0,643):core(133,-5,637)+core(220,-30,592)+core(179,44,660))+
    tag(118,132,115,61,2,C,outerName)+tag((shell+jacket)/2,single?194:230,337,279,1,hue,jacketName)+
    tag(573,single?166:124,565,62,0,metalColor,coreName)+
    (single||plain?footer(caption,hue,single?PB:PG):
      box(15,343,690,56,P,12)+label(507,380,'טמפרטורת מוליך מרבית',25,C)+label(181,381,caption,31,hue));
}
