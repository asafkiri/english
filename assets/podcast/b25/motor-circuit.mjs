import {arrow,box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#152f46',quiet='#a4bcd1',dash='stroke-dasharray="7 7"';
const note=(s,c=pale)=>box(8,375,704,50,panel)+text(360,410,s,c,29);
const tag=(x,y,w,s,c=pale)=>box(x,y,w,51,panel,c,9)+text(x+w/2,y+36,s,c,29);
const phases=['L1','L2','L3'];
const label=(i,end)=>'UVW'[i]+end;
function trace(d,t,c,delay=0,span=1.2){
 const k=lerp(t,delay,span);
 return k?path(d,c,8,'pathLength="1" stroke-dasharray="'+k+' 2"'):'';
}
function pin(x,y,c,t,delay=0){
 const k=lerp(t,delay,.6);
 return dot(x,y,c,8)+'<circle cx="'+x+'" cy="'+y+'" fill="none" r="'+(10+7*k)+'" stroke="'+c+'" stroke-width="3" opacity="'+k+'"/>';
}
function status(y,d,moving=''){
 const states=[[16,'K1',true],[250,'KY',y],[484,'KΔ',d]];
 return states.map(([x,key,on])=>box(x,8,220,48,panel,on?mint:quiet,9)+
   text(x+56,42,key,on?mint:quiet,30)+text(x+152,42,moving===key?(on?'נסגר':'נפתח'):on?'סגור':'פתוח',on?mint:quiet,29)).join('');
}

// A single stroke stands for three power conductors. The two sets of
// three leads terminate on opposite ends of the motor windings.
// PE runs directly to the motor enclosure, outside the switching circuit.
function singleLine(t,id){
 const early=id==='a',pe=id==='pe',feed=id==='feed';
 const caption={a:'מסמנים את הדרך מלוח המשנה למנוע',feeder:'מפסק המזין בלוח מגן על קו ההזנה',
   main:'מגען הקו מחבר את שלושת המופעים',overload:'הגנת המנוע בקו נפרדת ממפסק המזין',
   feed:'הגנת המנוע מפני קצר ועומס יתר נמצאת בקו',pe:'מוליך ההגנה רציף עד גוף המנוע'};
 let g=text(360,37,'מעגל הכוח בתרשים חד־קווי',pale,31);
 if(early){
  const wire='M108 188H250M467 188H609';
  return g+path(wire,quiet)+trace(wire,t,sky,0,2)+tag(14,162,133,'לוח',sky)+tag(225,162,270,'מתנע כוכב־משולש',gold)
   +dot(623,188,mint,68)+dot(623,188,panel,63)+text(623,199,'M 3~',mint,34)
   +text(192,132,'3~',sky,30)+text(360,304,'מתחילים במפסק המזין',pale,31)+note(caption.a);
 }
 const focuses=id==='feeder'?0:id==='main'?2:id==='overload'?1:-1;
 const wire='M73 91H603V300',ends='M603 147H310V249H353V300',star='M310 249H126V147';
 g+=path(wire,pale)+path(ends,gold)+path(star,sky)+line(83,147,169,147,sky,7)
   +dot(603,147,pale)+dot(310,249,gold)
   +text(39,101,'לוח',pale,28)+path('M78 105l11-28m0 28l11-28m0 28l11-28',pale,3);
 if(!pe)g+=trace('M116 91H603V147',t,mint,0,2.4);
 const blocks=[[126,112,'QF'],[268,168,'הגנת מנוע'],[473,104,'K1']];
 for(const [i,[x,w,name]] of blocks.entries()){
  const active=focuses===i||feed||pe;
  g+=tag(x,65,w,name,active?mint:quiet);
  if(active&&!pe)g+=line(x,119,x+w*lerp(t,i*.7,.6),119,mint,4);
 }
 g+=tag(40,173,165,'KY · כוכב',sky)+tag(221,173,178,'KΔ · משולש',gold)
   +text(469,278,'U1  V1  W1',pale,27)+text(240,278,'U2  V2  W2',gold,27)
   +box(171,300,516,63,panel,mint,16)+text(429,341,'מנוע תלת־מופעי עם שישה הדקים',pale,29)
   +dot(353,300,gold,7)+dot(603,300,pale,7);
 if(pe){
  const earth='M35 333H171';
  g+=text(83,309,'PE',mint,30)+path(earth,mint,9)
    +path(earth,gold,6,'stroke-dasharray="15 15" opacity="'+lerp(t,0,.85)+'"')
    +pin(171,333,mint,t,1.45);
 }
 return g+note(caption[id]||caption.feed,pe?mint:pale);
}

const coil='a12 17 0 0 1 24 0'.repeat(4);
function windings(t){
 let g=text(360,40,'שני הדקים לכל ליפוף');
 for(let i=0;i<3;i++){
  const y=103+110*i,c=[sky,mint,gold][i],d='M175 '+y+'H312'+coil+'H545',delay=i*1.55;
  g+=path(d,quiet,5)+trace(d,t,c,delay,1.4)+pin(175,y,c,t,delay)+pin(545,y,c,t,delay+1.2)
    +text(113,y+10,label(i,1),c,33)+text(607,y+10,label(i,2),c,33);
 }
 return g+note('הקצוות של אותו ליפוף נושאים אותה אות');
}

// In star show an instant in the balanced AC cycle when L1 supplies
// both other phases. During the gap all three poles of KY are open,
// while K1 still feeds the three winding starts.
function star(t,id){
 const gap=id==='pause',phase=id==='ph'||id==='volts';
 const opening=gap?lerp(t,0,.65):id==='star'?1-lerp(t,0,.65):0;
 const current=!gap&&opening===0;
 const xs=[124,360,596],caption=gap?'הזרם נפסק אך ייתכן מתח בהדקים':phase?'המתח על ליפוף אחד הוא מתח מופעי':'כוכב · כיווני הזרמים ברגע אחד במחזור';
 let g=status(!gap,false,(gap?opening<1:opening>0)?'KY':'')+line(124,342,596,342,gap?quiet:mint,6);
 for(const [i,x] of xs.entries()){
  const c=gap?pink:phase&&i!==0?quiet:i?mint:sky;
  const branch='M'+x+' 111V153'+'a15 12 0 0 0 0 24'.repeat(4)+'V282';
  const blade='M'+x+' 282L'+(x+39*opening)+' '+(342-16*opening);
  g+=text(x,94,phases[i],pale,29)+path(branch,c,5)+path(blade,gap?quiet:mint,5)
    +dot(x,137,c,7)+dot(x,264,c,7)+dot(x,282,c,6)+dot(x,342,gap?quiet:mint,7)
    +text(x-54,147,label(i,1),c,29)+text(x-54,273,label(i,2),c,29);
  if(current&&!phase){
   const travel=i?1.1:0;
   g+=path(branch,pale,4,'stroke-dasharray="5 33" stroke-dashoffset="'+((i?1:-1)*t*48%38)+'"')
     +arrow(x+58,i?251:145,x+58,i?145:251,c,t,.65+travel,6);
  }
 }
 if(current&&!phase){
  g+=trace('M124 282V342H596V282',t,mint,1.6,1.55)+trace('M360 342V282',t,mint,2.32,.5)
    +arrow(180,342,302,342,mint,t,1.45,5)+arrow(413,342,535,342,mint,t,2,5);
 }
 if(phase)g+=path('M165 137H190V264H165',gold,4)+trace('M165 137H190V264H165',t,gold)
   +text(231,213,'Uₚₕ',gold,32);
 return g+note(caption,gap?pink:phase?gold:mint);
}

// U2↔V1, V2↔W1, W2↔U1. Each contact is drawn between its own winding
// end and the start of the next winding. The arrows show one instant
// with zero V-branch current, not a single loop around the triangle.
function delta(t,id){
 const nodes=[[360,131],[153,337],[567,337]],colors=[sky,mint,gold];
 const labels=[[275,154,150,265],[228,314,473,314],[570,277,463,175]];
 const open=id==='run'?1-lerp(t,0,.75):0;
 let g=status(false,true,open?'KΔ':'')+path('M360 76V131M45 337H153M675 337H567',pale)
   +text(314,103,'L1')+text(79,312,'L2')+text(640,312,'L3');
 for(let i=0;i<3;i++){
  const [x,y]=nodes[i],[u,v]=nodes[(i+1)%3],c=colors[i],[x1,y1,x2,y2]=labels[i];
  const length=Math.hypot(u-x,v-y),angle=Math.atan2(v-y,u-x)*180/Math.PI;
  const d='M0 0H'+(length/2-48)+coil+'H'+(length-68);
  g+='<g transform="translate('+x+' '+y+') rotate('+angle+')">'
    +path(d,c,5)+line(length-68,0,length-10*open,29*open,c,6)
    +dot(41,0,c,7)+dot(length-68,0,c,7);
  if(id==='link')g+=trace('M'+(length-68)+' 0H'+length,t,mint,i*.9,.65);
  g+='</g>'+text(x1,y1,label(i,1),c,29)+text(x2,y2,label(i,2),c,29);
 }
 if(!open&&id!=='link'){
  g+=arrow(360,75,360,118,pale,t,.75,5)+arrow(135,337,57,337,pale,t,2,5)+arrow(585,337,663,337,pale,t,2,5)
    +arrow(344,215,275,285,sky,t,1.05,6)+arrow(376,215,445,285,gold,t,1.05,6);
 }
 for(const [i,[x,y]] of nodes.entries())g+=pin(x,y,pale,t,id==='link'?((i+2)%3)*.9+.55:.8);
 return g+note(id==='link'?'כל סוף ליפוף מתחבר לתחילת הליפוף הבא':'משולש · ברגע המוצג הזרם בליפוף V אפס',mint);
}

// The motor protection in this example is a three-pole device in the
// line. This is a detail of the supply before the split to KY and KΔ.
function protection(t){
 const k=lerp(t,.5,.8);
 let g=text(360,38,'ניתוק משותף של שלושת המופעים',pale,31)
    +text(162,104,'QF',sky)+text(591,104,'K1',sky)+text(366,104,'הגנת מנוע',gold,28)
    +box(258,120,217,221,panel,gold);
 for(let i=0;i<3;i++){
  const y=174+i*68;
  g+=text(45,y+10,phases[i],sky,28)+line(78,y,300,y,sky)+line(431,y,677,y,k?quiet:mint)
    +dot(300,y,gold)+dot(431,y,gold)+line(300,y,431-9*k,y-41*k,gold,6)
    +dot(124,y,sky,6)+path('M191 '+(y-9)+'l18 18m0-18l-18 18',sky,4)
    +dot(554,y,sky,6)+dot(628,y,sky,6);
 }
 return g+line(365-4.5*k,174-20.5*k,365-4.5*k,310-20.5*k,gold,4,dash)
    +note('הגנה מעומס יתר למנוע והגנה מקצר למוליכים');
}

// Example in the running state. Only the cross-interlock portion of
// the control circuit is shown, not the timer or the start/stop circuit.
function interlock(t,id){
 const c=id==='electrical'?quiet:gold;
 const active=id==='mechanical'?quiet:mint;
 let g=text(360,37,'חיגור מכני בין המגענים',c,30)
   +tag(45,61,215,'KY פתוח',quiet)+tag(460,61,215,'KΔ סגור',mint)
   +line(260,87,460,87,c,4,dash)
   +box(333,67,54,40,panel,c,7)+trace('M373 78L347 96M347 78L373 96',t,c,0,.65)
   +text(360,154,'חיגור חשמלי · מגעי עזר סגורים במנוחה',active,29);
 for(let i=0;i<2;i++){
  const y=241+i*97,ink=i?active:quiet;
  g+=line(73,y,210,y,ink)+line(315,y,639,y,ink)
   +line(210,y,315-(i?0:8),y-(i?0:32),i?active:pink,5)+dot(210,y,ink,6)+dot(315,y,ink,6)
   +text(262,y-44,i?'KY':'KΔ',i?active:pink,27)
   +tag(432,y-26,172,i?'סליל KΔ':'סליל KY',ink);
  if(i)g+=trace('M73 338H429',t,active,.7,1.25);
 }
 return g+note('מגע העזר של המשולש חוסם את סליל הכוכב',pale);
}

export function motorCircuit(t,id){
 if(id==='wind')return windings(t);
 if(['star','ph','volts','pause','pathsY'].includes(id))return star(t,id);
 if(['run','link','pathsDelta'].includes(id))return delta(t,id);
 if(['lock','mechanical','electrical'].includes(id))return interlock(t,id);
 if(id==='regs')return protection(t);
 return singleLine(t,id);
}
