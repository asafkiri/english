import {arrow,box,dim,dot,gold,ground,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const bg='#091827',panel='#152f46',steel='#59728b',quiet='#acbfd1';
const within=(x,y,k,s)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
const fade=(k,s)=>'<g opacity="'+k+'">'+s+'</g>';
const ring=(x,y,r,c,w=4,fill=bg)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const note=(s,c)=>box(12,369,696,53,panel)+text(360,405,s,c,29);
const trail=(d,t,c,delay=0)=>path(d,c,7,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,1.4))+'"');

function warning(x,y,k){
 return within(x,y,k,path('M0 -44L48 40H-48Z',pink,6)
  +'<path d="M2 -23L-16 8H-2L-6 30L17 -4H3L11 -23Z" fill="'+pink+'"/>');
}
function risks(t){
 const shield=path('M0 -25Q10 -19 22 -18V-3Q22 12 0 25Q-22 12 -22 -3V-18Q-10 -19 0 -25Z',gold,4)
  +path('M4 -19L-4 -2H5L-2 12',gold,3);
 const heat=[-15,0,15].map(x=>path('M'+x+' 20c-13-16 13-24 0-40',gold,4)).join('');
 return [[warning(0,0,.51),'חשמול'],[shield,'נזק לבידוד'],[heat,'התחממות']].map(([icon,label],i)=>
  fade(lerp(t,.35*i,.6),within(659,122+87*i,1,icon)+text(541,132+87*i,label,pale,27))).join('');
}

// A positive primary reference goes into the window. The front of each
// secondary turn runs down the lower limb. Place its return behind the core.
function winding(t,closed,instant){
 const wire=closed?mint:gold;
 const core='M155 201H282Q327 201 327 156V110Q327 65 282 65H155Q110 65 110 110V156Q110 201 155 201Z';
 const lead='M89 248V229H132M292 229H349V248';
 let back=path(lead,wire,6),front='';
 for(let i=0;i<5;i++){
  const x=132+32*i;
  back+=path('M'+x+' 229c12 0 4-56 16-56',wire,6);
  const turn='M'+(x+16)+' 173c12 0 4 56 16 56';
  front+=line(x+22,187,x+26,215,bg,11)+path(turn,wire,6);
 }
 let s=back+path(core,steel,29)+path(core,'#395068',15);
 // Source, load and return keep the primary circuit complete in both views.
 const p='M44 138H406V24H44V138';
 s+=path(p,dim,5)+trail(p,t,sky)
  +ring(44,81,24,sky,4,panel)+path('M29 81q7.5-18 15 0t15 0',sky,4)
  +box(393,52,26,58,panel,sky,2)+text(406,175,'עומס',sky,26)
  +direction(218,138,76,instant,sky)+text(218,116,'זרם ראשוני',sky,26)
  +path('M327 110V156',steel,29)+path('M327 110V156','#395068',15)+front;
 return s;
}

// A slowed-down AC cycle, with the same instantaneous sign for the entire
// drawing. Vector lengths show approximate balance, not a calibrated scale.
function direction(x,y,r,instant,c){
 const k=Math.min(1,Math.abs(instant)*r/23);
 return k<.001?'':within(x,y,k,arrow(0,0,instant*r/k,0,c,60,0,8));
}
function effects(instant,closed){
 const axis=(y,c)=>line(485,y,675,y,steel,3)+dot(580,y,c,6);
 return text(580,100,'השפעה בליבה',pale,28)
  +text(580,153,'Nₚ Iₚ',sky,34)+axis(184,sky)+direction(580,184,91,-instant,sky)
  +text(580,259,closed?'Nₛ Iₛ':'Nₛ Iₛ = 0',closed?mint:pink,34)
  +axis(291,closed?mint:pink)+(closed?direction(580,291,89,instant,mint):'');
}

function ct(t,id){
 const closed=id==='normal'||id==='balance',c=closed?mint:pink;
 const gap=id==='open'?19+34*lerp(t,0,.75):53;
 const leads='M349 '+(closed?248:248+gap)+'V320H89V248';
 const instant=Math.cos(t*Math.PI/3);
 let s=winding(t,closed,instant)+path(leads,closed?mint:quiet,5);
 if(closed)s+=trail(leads,t,mint,.9)+direction(302,320,38,-instant,mint);
 else s+=ring(349,248+gap,7,pink,4)+warning(397,288,.4);
 s+=ring(89,248,7,closed?mint:gold,4)+ring(349,248,7,c,4)
  +text(48,257,'S₂',pale,25)+text(392,249,'S₁',pale,25)
  +ring(219,320,34,closed?mint:quiet,5,panel)+text(219,332,'A',closed?mint:quiet,36)
  +text(219,269,closed?'מד זרם':'Iₛ = 0',c,29)
  +box(451,12,258,342,panel)
  +text(580,51,closed?'משני סגור':id==='danger'?'סיכונים':'משני פתוח',c,32)
  +line(475,68,685,68,steel,2);
 if(closed||id==='open'){
  s+=effects(instant,closed);
 }else if(id==='danger'){
  s+=risks(t);
 }else if(id==='five'){
  s+=text(580,120,'זרם משני נקוב',pale,28)
   +fade(lerp(t,0,.6),text(580,195,'5 A',gold,61))
   +warning(580,273,.91);
 }else{
  s+=warning(580,153,.8+.35*lerp(t,0,.7))
   +text(580,270,'הראשוני נושא זרם',pale,26)+text(580,322,'Iₚ ≠ 0',sky,34);
 }
 const captions={
  c:'אסור לפתוח את המשני כשהראשוני נושא זרם',
  balance:'השפעות הזרמים בליבה כמעט מאזנות זו את זו',
  normal:'המעגל המשני נסגר דרך מד הזרם',
  open:'הזרם במשני מתאפס והזרם בראשוני ממשיך',
  danger:'מתח גבוה בהדקים עלול לסכן אדם וציוד',
  five:'דירוג הזרם אינו מגביל את מתח ההדקים'
 };
 return s+note(captions[id]||'בין הדקי המשני עלול להתפתח מתח מסוכן',c);
}

// Single-line overview. Each horizontal symbol represents a measurement
// location for each phase. The third is on the neutral resistor lead only.
// The icons identify CTs; their secondary circuits are shown in ct().
function sensor(x,y,c,t,delay,vertical=false){
 const pulse=lerp(t,delay,.8);
 const coil='M-15 40c4 0 1-20 5-20s1 20 5 20s1-20 5-20s1 20 5 20s1-20 5-20s1 20 5 20';
 return '<g transform="translate('+x+' '+y+') rotate('+(vertical?90:0)+')">'
  +path('M-23 0V-15Q-23 -30 -8 -30H8Q23 -30 23 -15V15Q23 30 8 30H-8Q-23 30 -23 15Z',c,13)
  +line(-34,0,23,0,sky,5)+line(23,-12,23,12,c,13)+path(coil,bg,7)+path(coil,c,3)
  +fade(4*pulse*(1-pulse),ring(0,0,42+10*pulse,c,3,'none'))+'</g>';
}
function meters(t,id){
 const formula=['formula','apparent','setHigh','setLow'].includes(id),roles=id==='roles',map=id==='map';
 const phase=map?quiet:gold,neutral=formula||map?quiet:mint;
 const heading=formula?'10 MVA':'שנאי הספק';
 const p='M47 143H273',s='M441 143H668';
 const n='M389 195V378';
 let g=path(p,dim,5)+path(s,dim,5)+trail(p,t,sky)+trail(s,t,sky,.9)
  +ring(47,143,33,sky)+path('M27 143q10-24 20 0t20 0',sky,4)
  +ring(668,143,33,sky)+text(668,155,'M',sky,34)
  +text(47,84,'רשת',pale,26)+text(664,84,'מנועים',pale,26)
  +ring(325,143,52,sky,5,'none')+ring(389,143,52,pale,5,'none')
  +text(357,49,heading,pale,31)
  +path(n,sky,5)+dot(389,195,pale,6)+text(422,224,'N',pale,26)
  +box(375,235,28,55,panel,pale,2)+text(428,273,'R',pale,25)
  +ground(389,378);
 [172,546].forEach((x,i)=>{
  g+=sensor(x,143,phase,t,i*.7)
   +text(x,84,formula?(i?'7.2 kV':'22 kV'):(i?'צד משני':'צד ראשוני'),sky,27)
   +text(x,225,'זרם מופע',phase,28);
  if(roles)g+=text(x,261,'בפעולה רגילה',pale,25);
  if(formula)g+=text(x,261,i?'I₂ = ?':'I₁ = ?',pale,27);
 });
 g+=sensor(389,332,neutral,t,1.5,true)
  +text(568,333,'זרם בנגד ההארקה',neutral,28)
  +text(568,374,roles?'בעת תקלה לאדמה':'מדידה נפרדת',pale,25)
  +box(22,302,284,91,panel)
  +text(164,340,map?'הזנה תלת־מופעית':'שנאי זרם בכל מופע',pale,27)
  +text(164,377,map?'תרשים חד־קווי':'בשני צדי השנאי',phase,25);
 return g;
}
export const ctOperation={ct,meters};
