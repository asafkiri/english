// The motor, its timebase and the original formula strips are shared by both chapters.
import {protection} from './protection06.mjs';
import {B,C,G,O,P,PG,S,V,W,arrow,box,dot,label,line,path,ramp,wave} from './busbars/ink.mjs';
const {cos,sin,PI,hypot}=Math;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const alpha=(a,d)=>a>0?'<g opacity="'+a+'">'+d+'</g>':'';
const group=(x,y,d,k=1,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+k+')">'+d+'</g>';
const oval=(x,y,a,b,fill,stroke='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const badge=(x,y,w,text,c=G,bg=PG)=>box(x-w/2,y-24,w,46,bg,11)+label(x,y+8,text,26,c);
const message=(y,text,c=G)=>badge(360,y,684,text,c);
const pointer=(x,y,X,Y,t,c=B)=>dot(x+(X-x)*(t%1),y+(Y-y)*(t%1),6,c,W,1.6);
const powerTag=(x,y,suffix,color)=>label(x,y,'P',28,color).replace('P</text>',
  'P<tspan dy="6" font-size="20">'+suffix+'</tspan><tspan dy="-6">  [kW]</tspan></text>');
// Same normalized geometry for the source-current gauge and both triangles.
// The displayed proportions are illustrative, not nameplate data.
const active=285, reactive=169, remaining=65;
const currentRatio=q=>hypot(active,q)/hypot(active,reactive);
const copper='#d57b39', steel='#6e94a6', pale='#d7e6ec', orange='#ffefe3';
const defs=`<defs>
 <linearGradient id="motor06-iron" x1="0" y1="0" x2="0" y2="1">
  <stop stop-color="#7594a5"/><stop offset=".22" stop-color="#eaf4f7"/><stop offset=".47" stop-color="#afc7d2"/><stop offset="1" stop-color="#527287"/>
 </linearGradient>
 <linearGradient id="motor06-casing">
  <stop stop-color="#19384e"/><stop offset=".6" stop-color="#33657f"/><stop offset="1" stop-color="#173b57"/>
 </linearGradient>
 <linearGradient id="motor06-can">
  <stop stop-color="#7498aa"/><stop offset=".34" stop-color="#ecf4f7"/><stop offset=".72" stop-color="#bad2dd"/><stop offset="1" stop-color="#7b9cae"/>
 </linearGradient>
</defs>`;
const iron='url(#motor06-iron)';
const base=box(-109,71,210,11,C,3)+box(-92,54,31,22,S,4)+box(53,54,31,22,S,4)+
  box(-122,-58,64,116,C,22)+oval(-100,0,28,58,steel,C,3)+
  box(-96,-70,178,140,'url(#motor06-casing)',15,C,2)+
  box(-49,-92,80,24,S,4,C,3)+box(-53,-96,88,8,pale,2,C,2)+
  repeat(4,i=>[-1,1].map(sign=>line(-84,sign*(48+i*6),74,sign*(48+i*6),steel,2)).join(''))+
  oval(79,0,33,69,'url(#motor06-iron)',C,3)+oval(79,0,22,50,S,C,2)+
  oval(79,0,14,31,steel,C,2)+box(-103,-43,169,86,'#13293a',9,'#4f7e96',3)+
  repeat(12,i=>[-1,1].map(sign=>oval(-90+13*i,sign*31,6,10,copper,'#f2af65',1.8)).join(''));

// Adjacent marks on the rotor and on the visible shaft use one angle.
function motor(x,y,k,clock,field=false) {
  const a=clock*2.14;
  const rotor=box(-94,-19,151,38,iron,8,C,2)+
    repeat(7,i=>{
      const theta=a+i*2*PI/7;
      return cos(theta)>0?line(-90,17*sin(theta),51,17*sin(theta),C,2.6):'';
    });
  const axle=box(80,-12,80,24,iron,2,C,2)+oval(160,0,8,12,pale,C,2)+
    (cos(a)>0?line(84,9*sin(a),156,9*sin(a),G,4):'')+
    oval(162,0,15,34,'#3d7f82',C,3)+oval(171,0,15,34,PG,C,2)+
    repeat(5,i=>line(171,0,171+12*cos(a+i*2*PI/5),27*sin(a+i*2*PI/5),i?S:G,i?2.4:4))+
    dot(171,0,5,C)+dot(171+11*cos(a),26*sin(a),5,O,W,1.3);
  const flux=field?repeat(3,i=>{
    const rx=33+14*i,ry=(28+9*i)*(.55+.45*wave(clock,3.7));
    return oval(-22,0,rx,ry,'none','#91f8df',2.8);
  }):'';
  return group(x,y,base+rotor+axle+flux,k);
}
function heat(x,y,t) {
  return repeat(4,i=>{
    const a=x+22*i, b=y+6*sin(t*3+i), v=6*cos(t*3+i);
    return path('M'+a+' '+b+'q'+v+' 7 0 14t0 14',O,4);
  });
}
function drive(row,t,p) {
  const clock=row.start+t, field=row.start===230.81;
  const activeIn=row.start===95.84,loss=row.start===107.5;
  const inPower=row.start===144.26,eff=row.h>300, outPower=row.start===83.72;
  const title=field?'השדה נבנה ודועך בליפופים':outPower?'הספק נקוב בציר המנוע':
    loss?'רק חלק מהספק הכניסה מגיע לציר':eff?'מה נכנס למנוע ומה יוצא ממנו?':'אותו מנוע · אותה עבודה בציר';
  const flow=field?.5-.5*cos(clock*PI/1.85):(clock/1.7)%1;
  const arrowColor=field?V:B;
  const direction=field&&sin(clock*PI/1.85)<0;
  const intake=arrow(direction?224:34,157,direction?34:224,157,arrowColor,9,19)+
    dot(45+161*flow,157,7,arrowColor,W,2);
  const caption=field?'אנרגיה נאגרת בשדה וחוזרת למקור':loss?'חיכוך וחימום הליפופים גורמים להפסדים':
    activeIn?'הספק הכניסה כולל גם את ההפסדים':eff?(inPower?'מחלקים את הספק הציר בנצילות':'משווים את הספק הציר להספק הכניסה'):
    outPower?'הנתון בקילוואט מתאר כאן את היציאה':'חשמל נכנס משמאל · הציר מסתובב מימין';
  const balance=eff||loss;
  const length=balance?484*ramp(p,.01,.26):0;
  return label(360,33,title,28,C)+
    box(14,52,692,201,P,15)+
    label(123,104,field?'אנרגיית שדה':'כניסה חשמלית',25,arrowColor)+
    intake+(field?label(124,207,'Q  [VAr]',28,arrowColor):powerTag(124,207,'in',arrowColor))+
    motor(325,156,.91,clock,field)+
    label(592,104,'יציאה מכנית',25,G)+arrow(507,157,681,157,G,8,19)+
    pointer(517,157,664,157,clock*.59,G)+powerTag(594,207,'out',G)+
    (activeIn?box(28,68,192,168,'none',12,B,4):outPower?box(499,68,194,168,'none',12,G,4):'')+
    (balance?
      heat(280,231,clock)+box(115,275,484,19,'#d4e3ec',4)+
      box(115,275,Math.min(377,length),19,G,4)+box(492,275,Math.max(0,length-377),19,O,4)+
      label(305,325,'הספק בציר',24,G)+label(548,325,'הפסדים',24,O):
      field?label(360,291,direction?'השדה מחזיר אנרגיה':'השדה אוגר אנרגיה',26,V):
      label(360,291,'הפסדים במנוע',25,O)+heat(281,230,clock))+
    message(balance?366:340,caption,loss?O:G);
}

// The active and reactive sides are orthogonal. During compensation the
// horizontal component stays constant and the vertical component shrinks.
function triangle(row,t,p,compensated=false) {
  const start=row.start, clock=start+t;
  const k=compensated?(start===503.63||start===57.16||start===1286.45?1:ramp(p,.12,.59)):0;
  const x=65,y=241,w=active,h=reactive-(reactive-remaining)*k,X=x+w,Y=y-h;
  const angle=Math.atan2(h,w), emphasis=start===170.46?1:start===182.78?2:start===189.42?3:0;
  const title=compensated?'אותו הספק פעיל · פחות הספק תגובתי מהרשת':
    start===206.59?'מקדם הספק · הבסיס ביחס ליתר':'משולש ההספקים של המנוע';
  const a=start===158.34?ramp(p,.02,.2):1,b=start===158.34?ramp(p,.26,.2):1;
  const z=start===158.34?ramp(p,.5,.2):1;
  const f=(clock*.38)%1,draw=(x,y,X,Y,color,i,r)=>
    line(x,y,x+(X-x)*r,y+(Y-y)*r,color,i===emphasis?9:5)+
    (i===emphasis||!emphasis?pointer(x,y,x+(X-x)*r,y+(Y-y)*r,f,color):'');
  const correction=compensated?
    path('M65 241L350 72V241',S,2.8,'none','8 6')+
    label(391,73,'Q₁',23,S)+
    alpha(k,arrow(370,72,370,Y,O,4,12)+label(409,(72+Y)/2+7,'Q',25,O).replace('Q</text>',
      'Q<tspan dy="5" font-size="18">C</tspan></text>')):'';
  const side=compensated?
    label(568,96,'לפני הקיזוז',24,S)+box(472,111,192,20,S,4)+
    label(568,184,'זרם ההזנה',25,G)+box(472,199,192*currentRatio(h),20,G,4)+
    label(567,263,'במתח קבוע',24,C):
    motor(535,135,.57,clock,start===182.78||start===220.99)+
    label(544,243,'Q  [VAr]',27,O)+label(546,277,'הספק תגובתי',24,S);
  const statement=compensated?'מקצרים את הגובה והיתר מתקצר איתו':
    start===220.99?'אנרגיה שחוזרת מהשדה שונה מהפסד חום':
    start===250.19?'הזווית בין הזרם למתח קובעת את מקדם ההספק':
    start===243.82?'גם הרכיב התגובתי מעמיס את כבל ההזנה':
    start===206.59?'מקדם ההספק שונה מנצילות המנוע':
    'מחברים רכיבים ניצבים בעזרת פיתגורס';
  return label(360,34,title,27,C)+
    alpha(.12*z,path('M65 241L350 '+Y+'V241Z','none',0,'#59aae0'))+correction+
    draw(x,y,X,y,B,1,a)+draw(X,y,X,Y,O,2,b)+draw(x,y,X,Y,compensated?G:C,3,z)+
    alpha(b,path('M330 241V221H350',S,2))+
    alpha(z,path('M132 241A67 67 0 0 0 '+[x+67*cos(angle),y-67*sin(angle)],G,3)+
      label(173,Math.min(y-4,y+6-55*sin(angle)),'φ',23,G))+
    label(209,280,'P  [W]',27,B)+
    alpha(z,compensated?label(148,122,'|S|  [VA]',26,G):group(187,214-h*.48,label(0,0,'|S|  [VA]',25,C),1,-angle*180/PI))+
    (compensated?label(393,222,'Q₂',23,G):'')+side+message(324,statement);
}

function bank(x,y,connected,k=1) {
  const shell=box(-61,-40,122,87,connected?'#e1f5ee':'#e8eef2',9,connected?G:S,3);
  const cans=repeat(3,i=>group(-38+i*38,1,
    line(-7,-31,-7,-19,C,4)+line(7,-31,7,-19,C,4)+
    box(-15,-19,30,52,'url(#motor06-can)',4,C,1.6)+
    oval(0,-18,15,5,iron,C,1.5)+box(-13,1,26,10,connected?G:S,1)));
  return group(x,y,shell+cans,k);
}
function contact(x,y,angle) {
  return line(x,y,x+29*sin(angle),y+29*cos(angle),C,5)+dot(x,y,5,W,C,3)+dot(x,y+29,5,W,C,3);
}
function grid() {
  return box(21,78,73,73,'#e3eef4',9,C,3)+path('M33 115Q45 80 57 115T81 115',B,4)+
    label(58,184,'רשת',24,C);
}
function feeder(row,t,p) {
  const clock=row.start+t, late=row.p===10, start=row.start;
  const connecting=late?start===652.34:start===484.48||start===1266.1;
  const k=connecting?ramp(p,.3,.19):!late&&(start===508.48||start===57.16||start===1273.45)?1:
    start===24.2?ramp(p,.20,.15):0;
  const closed=k===1, flow=closed?currentRatio(remaining):1;
  const header=start===652.34?'הבקר מפעיל את המגען':start===640.69?'משנה הזרם נמצא לפני הפיצול':'הבקר מקבל מדידות זרם ומתח';
  const gauge=(x,v,color,at)=>box(x,63,175,15,pale,5)+box(x,63,175*v,15,color,5)+
    (at?line(x+175,58,x+175,83,C,2,'4 3'):'');
  const gaugeLines=late?'':label(204,39,'זרם מהזינה',27,G)+label(451,39,'זרם למנוע',27,B)+
    gauge(113,flow,G,closed)+gauge(364,1,B,false);
  const bus=grid()+line(94,115,330,115,G,10*flow)+line(330,115,566,115,B,10)+
    // Indicators reverse together instead of implying a DC current.
    dot(103+213*wave(clock,2.6),115,7,W,G,2)+dot(345+195*wave(clock,2.6),115,7,W,B,2)+
    motor(604,115,.51,clock)+label(628,199,'מנוע',25,B)+
    line(330,115,330,162,C,5)+dot(330,115,9,C,W,2)+
    line(330,191,330,230,closed?G:S,5)+contact(330,162,.84*(1-k))+
    bank(330,264,closed)+label(330,340,'סוללת קבלים',24,C);
  const controller=late?
    label(360,34,header,28,C)+
    oval(172,115,21,36,'none',V,6)+label(171,63,'CT',25,V)+
    path('M172 151V214',V,3,'none','7 5')+
    path('M216 115V218',V,3,'none','7 5')+dot(216,115,5,V)+
    box(202,149,28,37,W,4,V,2)+label(216,176,'F',22,V)+
    box(44,209,191,100,'#efeafa',9,V,3)+
    label(96,240,'בקר',24,V)+label(172,240,'I',24,V)+label(215,240,'U',24,V)+
    label(139,287,'cos φ',29,C)+
    path('M235 259H252V177H266',V,3,'none','6 5')+
    box(266,158,37,37,closed?'#dbc5fd':W,4,V,3)+
    line(303,177,330,177,S,2,'4 5')+
    label(438,172,'מגען',23,V)+
    label(281,146,'סליל',20,V)+
    (connecting?pointer(252,259,252,177,Math.min(1,p/.35),V):
      pointer(172,151,172,209,(t*.52)%1,V)):
    label(210,161,closed?'הזרם קטן':'לפני הקיזוז',24,G)+
    label(471,161,'ללא שינוי',24,B)+
    line(326,192,236,243,S,2,'6 5')+label(155,254,closed?'מגען סגור':'מגען פתוח',24,C);
  const note=late?(connecting?'פקודת הבקר סוגרת את מגעי הכוח':'משנה הזרם מודד את זרם הרשת'):(closed?
    'זרם הזינה קטן ועבודת המנוע נשמרת':'הסתעפות הקבלים נמצאת לפני המנוע');
  return (late?'':gaugeLines)+bus+controller+
    (closed&&!late?label(525,246,'קיזוז מקומי',25,G)+
       arrow(408,251,408,187,G,3,9)+dot(408,191+54*wave(clock,2.3),6,G,W,2):'')+
    message(384,note);
}
function stages(t,p) {
  return label(360,35,'כל דרגה מתחברת בנפרד',28,C)+
    path('M360 52V82M134 82H586',G,6)+
    [134,360,586].map((x,i)=>{
      const k=i===2?0:i===0?1:ramp(p,.1,.4), on=k===1;
      return line(x,82,x,122,C,5)+line(x,151,x,201,on?G:S,5)+
        contact(x,122,(1-k)*.87)+bank(x,240,on)+dot(x,82,7,C)+
        label(x,328,on?'מחוברת':'מנותקת',24,on?G:S);
    }).join('')+message(382,'הקו המשותף מזין את הדרגות המחוברות');
}
function connections(start,t) {
  function branch(a,b,active) {
    const [x,y]=a, [X,Y]=b, z=hypot(X-x,Y-y)/2;
    const c=active?O:S,w=active?5:3;
    return group((x+X)/2,(y+Y)/2,
      line(-z,0,-7,0,c,w)+line(7,0,z,0,c,w)+line(-7,-15,-7,15,c,w)+line(7,-15,7,15,c,w),
      1,Math.atan2(Y-y,X-x)*180/PI);
  }
  function layout(x,star) {
    const chosen=start===520.5||star===(start===535.2);
    const a=[x,100],b=[x-109,252],c=[x+109,252],n=[x,200];
    const lead=star?n:c;
    return box(x-166,8,332,305,chosen?'#fff5e7':P,14)+
      label(x,40,star?'כוכב':'משולש',28,chosen?O:C)+
      branch(a,lead,chosen)+branch(b,star?n:a,false)+branch(c,star?n:b,false)+
      [a,b,c].map(pt=>dot(...pt,7,C,W,2)).join('')+
      label(x,81,'L₁',24,C)+label(x-109,290,'L₂',24,C)+label(x+109,290,'L₃',24,C)+
      (star?dot(...n,7,C,W,2)+label(x+70,200,'מרכז',22,S):'')+
      (chosen?[a,lead].map(pt=>dot(...pt,12+5*wave(t,2.2),'none',O,3)).join(''):'');
  }
  return layout(181,false)+layout(539,true);
}

// Copy the original printed equation strip verbatim from the corresponding
// page. It is kept separate from the changing drawing while the audio plays.
function picture(row,seconds,span,art) {
  const p=Math.min(1,seconds/span), end=row.y+row.h;
  let drawing,h,cut;
  if(row.p===1) {
    drawing=drive(row,seconds,p); h=row.h>300||row.start===107.5?399:371; cut=425;
  }else if(row.p===2) {
    drawing=triangle(row,seconds,p); h=354; cut=400;
  }else if(row.p===6&&row.y===380) {
    drawing=triangle(row,seconds,p,true); h=354;cut=634;
  }else if(row.p===6||row.p===10) {
    drawing=feeder(row,seconds,p); h=415;
    if(row.h===470) {
      drawing+=group(55,h,triangle(row,seconds,p,true),.85);
      h+=302;
    }
  }else if(row.p===7) {
    drawing=stages(seconds,p); h=413;
  }else {
    drawing=connections(row.start,seconds); h=320;cut=411;
  }
  let formula='';
  if(cut&&end-cut>20) {
    const extra=(end-cut)*720/636;
    formula='<svg x="0" y="'+h+'" width="720" height="'+extra+'" viewBox="22 '+cut+' 636 '+(end-cut)+'" overflow="hidden">'+art+'</svg>';
    h+=extra;
  }
  return {drawing,formula,height:h};
}

export function driveLesson(base,rows,pages) {
  const use=row=>row.scene||row.p===6||row.start<659.61&&([1,6,7,10].includes(row.p)||([2,8].includes(row.p)&&row.y<200));
  const scene=(i,t)=>{
    const row=rows[i];
    if(row.scene)return {drawing:protection(row,t,motor),formula:"",height:432};
    return picture(row,t,rows[i+1].start-row.start,pages[row.p-1].art);
  };
  function paint(svg,i,t,first,reduced) {
    const row=rows[i];
    if(!use(row))return base.paint(svg,i,t,first,reduced);
    const {drawing,formula,height}=scene(i,reduced?(rows[i+1]?.start??1326.98)-row.start:t);
    if(first) {
      const panel=svg.closest('.pod-art');
      panel.querySelector('.pod-caption').classList.toggle('is-precision',/^(דיוק|הבהרה|תיקון|חשוב|זהירות)/.test(row.note));
      const button=panel.querySelector('.class-sheet');
      button.dataset.page=row.p;
      button.title=pages[row.p-1].title;
      svg.setAttribute('viewBox','0 0 720 '+height);
      svg.style.aspectRatio='720 / '+height;
      // Keep the original vector formulas mounted through animation ticks.
      svg.innerHTML=defs+'<g class="motor06-live"></g>'+formula;
    }
    svg.querySelector('.motor06-live').innerHTML=drawing;
  }
  function commonScene(kind,i,t=0) {
    if(!use(rows[i]))return base.commonScene(kind,i,t);
    const {drawing,formula}=scene(i,t);
    return defs+drawing+formula;
  }
  return {...base,paint,commonScene};
}
