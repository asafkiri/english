// Summer A 2025, Q2. Keep every reveal stateless on seek and pause.
// Vectors use [real, imaginary] in the source reference frame (L1 at 0°).
import {text,path,dot,box,line,arrow,lerp,flow,polar,sky,pale,mint,gold,pink,dim} from '../s26/board.mjs';

const bg='#0e2235',panel='#18374f',purple='#c4abff',phase=[sky,gold,pink];
const dash='stroke-dasharray="8 8"';
const head=s=>text(360,37,s,pale,32);
const foot=(s,c=pale)=>box(8,368,704,56,panel)+text(360,407,s,c,30);
const circle=(x,y,r,fill,c,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const trace=(d,c,t,delay=0,span=1.25,w=6)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,span))+'"');
const ground=(x,y,c)=>path('M'+(x-25)+' '+y+'h50m-43 10h36m-28 10h20',c,4);
const cross=(x,y,c=pink)=>path('M'+(x-11)+' '+(y-11)+'l22 22m0-22l-22 22',c,6);
const plus=([a,b],[c,d])=>[a+c,b+d];
const minus=([a,b],[c,d])=>[a-c,b-d];
const product=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const conj=([a,b])=>[a,-b];
const div=([a,b],n)=>[a/n,b/n];
const sum=v=>v.reduce(plus,[0,0]);
const norm=([a,b])=>Math.hypot(a,b);
const inv=z=>div(conj(z),norm(z)**2);
const angle=([a,b])=>Math.atan2(b,a)*180/Math.PI;
const n=(v,d=2)=>v.toFixed(d).replace('-','−');
const pair=([a,b],d=2)=>n(a,d)+(b<0?' − j':' + j')+n(Math.abs(b),d);
const idx=['₁','₂','₃'];
const uph=400/Math.sqrt(3),angles=[0,-120,120];
const E=angles.map(a=>polar(0,0,uph,-a)),Z=[[4,5],[6,2],[3,-4]],Y=Z.map(inv);
const I=E.map((v,i)=>product(v,Y[i])),IN=sum(I);
const S=E.map((v,i)=>div(product(v,conj(I[i])),1000)),tot=sum(S);
const shift=product(IN,inv(sum(Y))),u1=minus(E[0],shift);
const xy=(x,y,k,[a,b])=>[x+k*a,y-k*b];

// The LV windings have a common point at left. All four active conductors
// pass through the same current transformer. C is on a separate bar.
// Dashed soil path in the wrong B-C example is not a wire or a PE connection.
function circuit(t,id){
 const opening=id==='broken'||id==='paths',bypass=id==='bc'||id==='leak';
 const ab=id==='ab',ac=id==='ac'||opening,wrong=bypass||ab;
 const points=!['site','source','neutral','imbalance'].includes(id);
 const ret=['neutral','imbalance','rcd','ac','leak','ab'].includes(id);
 const pathLoop=id==='paths';
 const captions={
  site:['שלושה עומסים חד־מופעיים','שלושת הקצוות נפגשים בכוכב'],
  source:['המתח בין שני מופעים','מתח שלוב בין הקווים'],
  neutral:['האפס מחובר לכוכב העומסים','כיוון הייחוס באפס הוא חזרה למקור'],
  imbalance:['הזרמים אינם מתאזנים','Iₙ ≈ '+n(norm(IN))+' A'],
  points:['הנקודות ביחס לפחת','מקור משמאל · עומסים מימין'],
  rcd:['מה עובר דרך טבעת הפחת?','שלושת המופעים והאפס עוברים בטבעת'],
  bc:['חיבור שגוי אחרי הפחת','B ↔ C'],
  leak:['זרם עלול לעקוף את הפחת','נתיב אפשרי דרך האדמה'],
  ab:['חיבור שגוי בין שני צדי הפחת','המעקף מדלג על קוטב האפס'],
  ac:['המגשר בצד המקור של הפחת','A ↔ C'],
  broken:['נתק באפס אחרי הפחת','אין זרם דרך הנתק'],
  paths:['לולאה בין שני מופעים','הזרם יכול לעבור בין ענפים דרך הכוכב']
 };
 const [title,caption]=captions[id];
 let out=head(title);
 // x = 290 is the measuring toroid. Phase order and load order match the scan.
 out+='<ellipse cx="290" cy="178" rx="35" ry="129" stroke="'+(points?purple:dim)+'" fill="'+panel+'" stroke-width="4"/>';
 out+=text(290,224,'פחת',pale,27);
 const left=39,pm=70,step=51,ny=274;
 out+=line(left,pm,left,ny,dim,5);
 for(let j=0;j<3;j++){
  const y=pm+j*step,x=642-99*j,c=phase[j],active=ret||(pathLoop&&j<2);
  out+=line(left,y,113,y,dim,5)+dot(left,y,pale,5);
  out+=circle(76,y,18,bg,c,3)+path('M64 '+y+'q6-14 12 0t12 0',c,3);
  const d=pathLoop&&j===1?'M'+x+' 274V'+y+'H94':'M94 '+y+'H'+x+'V274';
  out+=active?flow(d,t,c):path(d,c,5);
  out+=text(115,y-9,'L'+(j+1),c,25);
  if(active)out+=pathLoop&&j===1?arrow(393,y,341,y,c,60,0,4):arrow(341,y,393,y,c,60,0,4);
  out+=box(x-14,186,28,60,bg,c,2)+text(x+39,225,'Z'+idx[j],c,29);
 }
 // Only the wire at B is broken. The star of the three loads stays intact.
 if(opening)out+=path('M39 274H352M404 274H642',pale,5)+cross(378,274)+dot(352,274,pink,6)+dot(404,274,pink,6);
 else out+=line(39,ny,642,ny,pale,5);
 if(ret)out+=flow('M642 274H39',t,mint)+arrow(243,ny,203,ny,mint,60,0,6);
 if(pathLoop)out+=flow('M642 274H543',t,mint)+arrow(625,274,567,274,mint,60,0,5);
 out+=text(75,259,'N',pale,30)+dot(left,ny,pale,6);
 for(const x of [444,543,642])out+=dot(x,ny,opening?gold:mint,7);
 if(id==='source'){
  out+=path('M460 77v37m-7-29l7-8 7 8m-14 21l7 8 7-8',mint,4)
   +text(542,106,'400 V',mint,30);
 }
 if(!points){
  out+=trace('M444 274H642',mint,t,.1,1.7,6)+text(543,330,'כוכב העומסים',mint,30);
  if(ret)out+=text(136,328,'Iₙ',mint,33)+arrow(234,318,171,318,mint,t,0,5);
  return out+foot(caption,id==='imbalance'?mint:pale);
 }
 const label=(x,y,value,c=pale)=>text(x,y,value,c,30);
 const actual=ac?gold:dim;
 out+=line(39,274,39,329,dim,5)+ground(39,329,pale)
  +line(167,309,463,309,actual,11)+line(424,309,424,329,dim,5)+ground(424,329,pale)
  +label(173,255,'A',ac?gold:pale)+label(378,255,'B',opening||bypass?pink:pale)
  +label(474,346,'C',ac?gold:pale)+text(607,345,'פס ההשוואה',pale,29);
 if(id==='points'){
  for(const [j,[x,y]] of [[378,274],[173,274],[449,309]].entries()){
   const f=lerp(t,j*.65,.65);
   if(f)out+=circle(x,y,10+f*6,'none',purple,4);
  }
 }
 if(ac)out+=trace('M173 274V309',gold,opening?60:t,0,.8,9)+trace('M173 309H449',pale,t,.7,1.2,3);
 if(bypass)out+=trace('M378 274V309H449',pink,t,0,1,9);
 if(id==='leak')out+=flow('M378 274V309H424V329',t,pink)+flow('M39 329V274',t,pink)
    +path('M424 329V352H39V329',pink,6,'stroke-dasharray="13 11" stroke-dashoffset="'+(-t*50%24)+'"')
    +arrow(254,352,207,352,pink,60,0,4);
 if(ab)out+=flow('M378 274V291H173V274',t,pink)+arrow(326,291,267,291,pink,60,0,4);
 out+=dot(173,274,ac?gold:pale,7)+dot(449,309,ac?gold:pale,7);
 if(!opening)out+=dot(378,274,bypass?pink:pale,7);
 if(ac||bypass)out+=dot(ac?173:378,309,ac?gold:pink,7);
 if(wrong)out+=cross(104,322);
 return out+foot(caption,wrong?pink:ac?gold:pale);
}

function impedance(t,id){
 const active=Number(id.slice(1))-1;
 let out=head('עכבת כל עומס לפי הטבלה');
 for(let j=0;j<3;j++){
  const [r,x]=Z[j],on=j===active,y=94+j*96,c=phase[j];
  out+=box(15,y-39,690,86,panel,on?c:'none')+text(69,y+16,'Z'+idx[j],c,35)
   +text(168,y+16,r,pale,35)+text(268,y+16,(x<0?'−':'+')+' j'+Math.abs(x),on?gold:pale,36)
   +text(354,y+16,'Ω',pale,30);
  if(id==='loads')out+=trace('M125 '+(y+31)+'h245',c,t,j*.5,.65,4);
  if(on){
   out+=trace('M220 '+(y+31)+'h97',gold,t,0,.75,6)+arrow(396,y+4,470,y+4,gold,t,.2,5)
    +text(578,y+16,x<0?'קיבולי':'השראתי',gold,32);
  }
 }
 return out+foot(active>=0?'סימן ההיגב קובע את אופי העומס':'התנגדות והיגב ביחידות אוהם');
}

// Voltage arrows share one scale. A line voltage joins two phase tips.
function phases(t,id){
 const stage=['star','phase','e1','e2','e3','phasors'].indexOf(id),x=305,y=213;
 let out=head(stage<=1?'שלושה מתחים ביחס לאפס':'זוויות מתחי המקור');
 for(let j=0;j<3;j++){
  const [u,v]=xy(x,y,.65,E[j]),on=stage>=j+2;
  out+=arrow(x,y,u,v,phase[j],t,j*.15,7)
   +text([564,153,153][j],[224,352,91][j],'E'+idx[j]+(on?'   '+(j===2?'+':'')+n(angles[j],0)+'°':''),phase[j],31);
 }
 if(stage<=1)out+=trace('M230 83V343',mint,t,.7,1.5,4)
  +text(131,225,'400 V',mint,32)+dot(230,83,mint,6)+dot(230,343,mint,6);
 return out+dot(x,y,pale,7)+text(x+16,y-23,'N',pale,30)
  +foot(stage?'|E₁| = |E₂| = |E₃| ≈ '+n(uph,4)+' V':'בין קצות שני חצים מתקבל מתח שלוב');
}

// Rotate a single branch into its own frame for the lag/lead decision.
// The rectangular current below still uses L1 as the common reference.
function branch(t,id){
 const i=Number(id.slice(-1))-1,c=phase[i],phi=-angle(Z[i]),cap=phi>0;
 const numeric=id.startsWith('i'),x=numeric?184:50,y=207,a=numeric?angles[i]:0;
 const volt=polar(x,y,numeric?139:246,a),tip=polar(x,y,numeric?130:179,a+phi);
 const vLabel=numeric?[[332,186],[135,352],[78,95]][i]:[327,217];
 const iLabel=numeric?[[320,322],[47,302],[41,168]][i]:[tip[0]+34,tip[1]+(cap?27:2)];
 let out=head(numeric?'ייחוס משותף · המתח הראשון ימינה':'כיוון הזרם ביחס למתח באותו ענף')
  +line(x,65,x,350,dim,2)+line(numeric?14:x,y,339,y,dim,2)
  +arrow(x,y,...volt,c,t,0,7)+text(...vLabel,'E'+idx[i],c,33)
  +arrow(x,y,...tip,mint,t,.4,7)+dot(x,y,pale,6)
  +text(...iLabel,'I'+idx[i],mint,32)
  +box(366,67,340,277,panel)+text(536,123,'Z'+idx[i]+' = '+pair(Z[i],0)+' Ω',c,33)
  +text(536,189,cap?'היגב שלילי':'היגב חיובי',pale,32)
  +text(536,244,cap?'הזרם מקדים':'הזרם מפגר',mint,32)
  +text(536,309,cap?'עומס קיבולי':'עומס השראתי',c,30);
 const end=polar(x,y,96,a+phi*lerp(t,.5));
 out+=path('M'+polar(x,y,96,a).join(' ')+'A96 96 0 0 '+(cap?0:1)+' '+end.join(' '),gold,4);
 return out+foot(numeric?'I'+idx[i]+' ≈ '+pair(I[i],5)+' A':'מיישרים את מתח הענף ימינה להשוואת הכיוונים');
}

function vectors(t,id){
 const x=414,y=75,scale=5.1;
 let out=head('סכום וקטורי של זרמי שלושת המופעים');
 let last=[x,y],v=[0,0];
 for(let j=0;j<3;j++){
  v=plus(v,I[j]);
  const end=xy(x,y,scale,v);
  out+=arrow(...last,...end,phase[j],t,.6*j,7)+text(...[[526,137],[502,314],[285,280]][j],'I'+idx[j],phase[j],34);
  last=end;
 }
 const answer=['rect','reuse','mag','arg'].includes(id);
 out+=dot(x,y,pale,7)+arrow(x,y,...last,mint,t,1.5,8)+text(193,199,'Iₙ',mint,34)
  +text(282,119,'התחלה',pale,28)+text(93,325,'סוף',pale,28);
 if(answer)out+=line(x,y,last[0],y,dim,3,dash)+line(last[0],y,...last,dim,3,dash);
 const values={vectors:'מחברים את החצים ראש לזנב',rect:'Iₙ ≈ '+pair(IN,5)+' A',
  mag:'|Iₙ| ≈ '+n(norm(IN))+' A',arg:'Iₙ ≈ '+n(norm(IN))+' ∠ '+n(angle(IN))+'° A',
  reuse:'Σ(E / Z) ≈ '+pair(IN,5)+' A'};
 return out+foot(values[id],answer?mint:pale);
}

function conjugate(t,id){
 const j=id==='conjugate'?0:+id.slice(-1)-1,c=phase[j];
 const x=184,y=209,k=2.98,[u,v]=xy(x,y,k,I[j]),w=2*y-v;
 const arc=v<y?1:-1;
 const start=v<y?109:282;
 return head('צמוד הזרם · שיקוף ביחס לציר הממשי')
  +line(15,y,350,y,dim,2)+line(x,64,x,354,dim,2)
  +text(327,194,'Re',dim,26)+text(149,85,'Im',dim,26)
  +line(u,v,u,w,pale,3,dash)+dot(x,y,pale,6)
  +arrow(x,y,u,v,c,t,0,6)+arrow(x,y,u,w,mint,t,.6,6)
  +dot(u,v+(w-v)*lerp(t,.3,1.7),gold,6)
  +box(366,62,343,293,panel)
  +text(537,start,'I'+idx[j]+' (A)',c,33)+text(537,start+47,pair(I[j],5),c,29)
  +text(537,start+arc*173,'I'+idx[j]+'* (A)',mint,33)
  +text(537,start+arc*173+47,pair(conj(I[j]),5),mint,29)
  +line(398,213,676,213,dim,2,dash)
  +foot('רק סימן הרכיב המדומה בזרם מתהפך');
}

function powers(t,id){
 const stage=['powers','s1','s2','s3'].indexOf(id);
 let out=head('כל מתח מוכפל בצמוד של הזרם שלו');
 const compact=stage>0;
 for(let j=0;j<3;j++){
  const x=124+j*236,c=phase[j],show=j<stage;
  out+=box(x-109,64,218,281,panel,stage===j+1?c:'none')
   +text(x,117,'E'+idx[j]+' × I'+idx[j]+'*',c,34)+arrow(x,136,x,200,c,t,j*.27,6);
  if(show){
   out+=text(x,248,n(S[j][0],5)+' kW',pale,29)
    +text(x,309,(S[j][1]>0?'+':'')+n(S[j][1],5)+' kvar',c,29);
  }else out+=text(x,274,'P'+idx[j]+' + jQ'+idx[j],pale,30);
 }
 return out+foot(compact?'הספק פעיל למעלה ותגובתי למטה':'שלושת ההספקים מתחברים עם הסימנים');
}

function watts(t){
 let out=head('הספק פעיל · שלוש תרומות חיוביות'),x=36;
 for(let j=0;j<3;j++){
  const c=phase[j],w=S[j][0]*33;
  out+=text(x+w/2,119,'P'+idx[j]+' (kW)',c,32)
   +text(x+w/2,176,n(S[j][0],5),pale,33)
   +box(x,207,w-3,54,panel,'none',5)+box(x,207,(w-3)*lerp(t,j*.43),54,c,'none',5);
  x+=w;
 }
 return out+path('M36 284v24H683v-24',mint,5)+foot('ΣP ≈ '+n(tot[0],5)+' kW',mint);
}

function compensation(t,id){
 const y=339,k=28,y1=y-k*S[0][1],y2=y1-k*S[1][1],y3=y-k*tot[1];
 let out=head('הספק תגובתי · חיבור עם סימנים')
  +line(24,y,694,y,pale,3)+text(47,320,'0',pale,26)
  +arrow(91,y,91,y1,sky,t,0,9)+arrow(91,y1,91,y2,gold,t,.45,9)
  +text(203,254,'+'+n(S[0][1],5),sky,33)+text(203,138,'+'+n(S[1][1],5),gold,33)
  +line(91,y2,310,y2,dim,3,dash)+arrow(310,y2,310,y3,pink,t,1,9)
  +text(430,202,n(S[2][1],5),pink,34)
  +line(310,y3,594,y3,dim,3,dash)+arrow(594,y,594,y3,mint,t,1.8,8)
  +text(594,298,id==='reactive'?'+'+n(tot[1],5):'?',mint,32)
  +text(608,112,'kvar',pale,29);
 return out+foot(id==='reactive'?'השארית חיובית · אופי השראתי':'שני חצים עולים וחץ אחד יורד');
}

function powerTriangle(t,id){
 const x=63,y=295,k=29,w=k*tot[0],h=k*tot[1],c=angle(tot),finish=id==='pf';
 return head('זווית ההספק המרוכב הכולל')
  +line(x,92,x,331,dim,3)+line(x,y,685,y,dim,3)
  +arrow(x,y,x+w,y,sky,t,0,6)+arrow(x+w,y,x+w,y-h,gold,t,.4,5)
  +arrow(x,y,x+w,y-h,mint,t,.85,5)+text(337,343,n(tot[0],5)+' kW',sky,30)
  +text(523,104,'Q ≈ '+n(tot[1],5)+' kvar',gold,30)
  +path('M563 126L631 160V255',gold,3,dash)
  +text(325,251,'S',mint,33)+text(195,150,'φ ≈ '+n(c,5)+'°',pale,32)
  +path('M167 165L237 205V275',pale,2,dash)
  +foot(finish?'cos φ ≈ '+n(tot[0]/norm(tot),5):'ההספק התגובתי קטן ביחס להספק הפעיל',finish?mint:pale);
}

function contrast(t){
 let out=head('שני סכומים שונים')+box(10,60,342,290,panel)+box(366,60,344,290,panel)
  +text(181,103,'זרם האפס',pale,30)+text(538,103,'הספק תגובתי',pale,30);
 let v=[0,0],p=[235,137];
 const q0=267;
 for(let j=0;j<3;j++){
  v=plus(v,I[j]);
  const end=xy(235,137,2.45,v);
  out+=arrow(...p,...end,phase[j],t,j*.4,6);
  p=end;
 }
 return out+arrow(235,137,...p,mint,t,1.3,6)
  +line(406,q0,663,q0,dim,3)+arrow(454,q0,454,q0-91,sky,t)+arrow(454,q0-91,454,q0-128,gold,t,.4)
  +line(454,q0-128,545,q0-128,dim,3,dash)+arrow(545,q0-128,545,q0-9,pink,t,.8)
  +line(545,q0-9,615,q0-9,mint,4)+dot(615,q0-9,mint,6)
  +text(181,326,n(norm(IN))+' A',mint,33)
  +text(538,326,'+'+n(tot[1],5)+' kvar',mint,32)
  +foot('cos φ ≈ '+n(tot[0]/norm(tot),5)+'     ·     Iₙ ≠ 0');
}

// Conceptual source/load comparison. Only IT here has an earthed enclosure
// on an isolated supply. The live conductors stay separate from the case.
function protection(t,id){
 const grounded=id==='system'||id==='protect',showBody=id==='it'||grounded;
 const [title,caption]={
  system:['הארקת שיטה · נקודה במקור','חיבור נקודת האפס של המקור לאדמה'],
  protect:['הארקת הגנה · הגוף המתכתי','דוגמה לחיבור גוף מוליך להארקה'],
  ban:['בוחנים את מקור הזינה','אין חיבור הארקת שיטה במקור'],
  it:['זינה צפה','ציוד מסוג I · גוף מוארק ומקור מבודד'],
  separate:['הפרד מגן','הצד המשני מופרד מהאדמה'],
  elv:['מתח נמוך מאוד כשיטת הגנה','אין הארקת שיטה במעגל המוגן']
 }[id];
 const secondary=id==='separate'||id==='elv';
 let out=head(title)
  +text(146,96,secondary?'שנאי':'מקור',pale,30)+text(562,96,showBody?'גוף מתכתי':'עומס',pale,30)
  +box(468,114,190,169,panel,showBody?mint:dim,13);
 if(secondary){
  const coil='q-33 13 0 26'.repeat(4);
  out+=path('M77 135'+coil,sky,4)+path('M167 135'+coil.replaceAll('-33','33'),sky,4)
   +path('M115 126V249M131 126V249',pale,5)+path('M23 135H77M23 239H77',dim,6);
 }else{
  out+=path('M167 135V239',sky,5)+circle(167,187,32,bg,sky)+path('M145 187q11-26 22 0t22 0',sky,4);
 }
 out+=path('M167 135H564V159M564 218V239H167',sky,6)
  +box(545,159,38,59,bg,pale,2)+dot(167,239,sky,7)
  +trace('M191 135H564V158',gold,t,0,1.4,5)
  +trace('M564 218V239H185',gold,t,.9,1.4,5)
  +line(40,356,680,356,dim,2,dash);
 if(grounded){
  out+=line(167,239,167,319,dim,5)+ground(167,319,sky)
   +text(94,256,'N',sky,31);
  if(id==='system')out+=trace('M167 239V319',gold,t,.3,.9,8)+arrow(298,296,192,296,gold,t);
 }else out+=line(167,247,167,319,dim,3,dash)+cross(167,292);
 if(showBody){
  out+=dot(563,283,mint,6)+line(563,283,563,319,mint,5)+ground(563,319,mint);
  if(id!=='system')out+=arrow(413,305,535,305,mint,t)+text(376,331,'PE',mint,28);
 }
 return out+foot(caption,id==='protect'?mint:gold);
}

function three(t){
 let out=head('איסור הארקת שיטה · תקנה 6');
 for(let j=0;j<3;j++){
  const y=96+j*103;
  out+=box(13,y-39,694,92,panel)+text(650,y+18,'('+(j+1)+')',phase[j],31)
   +text(430,y+17,['זינה צפה','הפרד מגן','מתח נמוך מאוד'][j],pale,33)
   +path('M41 '+(y-10)+'h156m-78 0v37',dim,4,dash)
   +dot(119,y-10,phase[j],6)+ground(119,y+27,dim)
   +trace('M141 '+(y-3)+'l-44 26m44 0l-44-26',pink,t,j*.45,.7,5);
 }
 return out+foot('האיסור מתייחס לנקודה פעילה במקור');
}

function stripe(t,id){
 const ends=id==='stripe',blue='#428aff';
 let out=head('מוליך האיפוס בין שתי הנקודות')
  +dot(57,218,pale,14)+dot(665,218,pale,14)
  +text(57,164,'A',pale,36)+text(665,164,'C',pale,36)
  +line(70,218,650,218,'#efb176',24)+line(121,218,595,218,blue,69)
  +text(360,118,'בידוד כחול',sky,33)+arrow(360,133,360,173,sky,t);
 if(ends){
  for(const x of [93,565]){
   out+=box(x,183,61,70,'#1e9b5c','none',4);
   for(const d of [11,37])out+=box(x+d,183,14,70,'#fff451','none',0);
   out+=arrow(x+31,327,x+31,264,gold,t,.25);
  }
  out+=text(360,326,'צהוב־ירוק',gold,33);
 }
 return out+foot(ends?'סימון נוסף בכל אחד משני הקצוות':'צבע הבידוד לאורך המוליך');
}

// Draw every voltage as tip potential minus tail potential. A dashed radius
// starts at the source N. Load arrows start at N′, translating together.
function displacement(t,id){
 const fixed=id==='balanced',move=id==='float',focus=id==='load';
 const x=371,y=210,k=.66,amount=fixed?0:move?lerp(t,0,2.6):1;
 const [u,v]=xy(x,y,k,shift.map(z=>z*amount));
 const titles={balanced:'עכבות שוות ומקור סימטרי',float:'נקודת הכוכב משתחררת',shift:'מתח הכוכב הצף ביחס לאפס המקור',load:'החץ מהכוכב הצף אל המופע הראשון'};
 let out=head(titles[id]);
 for(let j=0;j<3;j++){
  const p=xy(x,y,k,E[j]);
  out+=line(x,y,...p,dim,4,dash)+dot(...p,phase[j],7)
   +text(...[[569,220],[347,350],[347,88]][j],'L'+(j+1),phase[j],31);
  if(id!=='shift'&&(!focus||!j))out+=arrow(u,v,...p,phase[j],move?60:t,j*.2,6);
 }
 if(!fixed){
  if(amount>.05)out+=arrow(x,y,u,v,mint,move?60:t,0,6);
  out+=dot(u,v,mint,7)+text(205,300,'N′',mint,33)
   +line(230,291,u-12,v,dim,3,dash);
 }
 out+=dot(x,y,pale,6)+text(x+19,y-19,'N',pale,30);
 if(focus)out+=text(506,307,'UZ₁',sky,32)+arrow(477,289,455,251,sky,t,.4,4);
 const captions={balanced:'הכוכב נשאר במרכז גם ללא מוליך אפס',float:'קצות המופעים נשארים במקומם',
  shift:'UN ≈ '+pair(shift,3)+' V',load:'UZ₁ = E₁ − UN'};
 return out+foot(captions[id],id==='shift'?mint:pale);
}

function fraction(t,id){
 const current=id==='millman',answer=id==='admittance';
 let out=head(current?'המונה · סכום שלושה זרמים':'המכנה · סכום שלוש מוליכויות מרוכבות');
 for(let j=0;j<3;j++){
  const x=118+j*241,c=phase[j];
  out+=box(x-93,66,186,156,panel,c)
   +text(x,127,current?'E'+idx[j]:'1',c,38)
   +line(x-65,144,x+65,144,pale,3)+text(x,193,'Z'+idx[j],c,37)
   +arrow(x,239,x+(1-j)*143,302,c,t,.35*j,6);
  if(j<2)out+=text(x+120,156,'+',pale,38);
 }
 out+=text(360,349,current?'I₁ + I₂ + I₃':'Y₁ + Y₂ + Y₃',mint,32);
 return out+foot(current?'משתמשים בסכום שחושב לפני הנתק':answer?'ΣY ≈ '+pair(sum(Y),6)+' S':'כל איבר נמדד בסימנס',answer?mint:pale);
}

function axes(t,id){
 const x=59,y=297,k=1.43,X=x+u1[0]*k,Y=y-u1[1]*k;
 const magnitude=id!=='axes',polarV=id==='angleV';
 let out=head('מתח העומס הראשון במישור המרוכב')
  +line(x,350,x,65,dim,3)+line(30,y,663,y,dim,3)
  +text(662,331,'Re',pale,28)+text(104,87,'Im',pale,28)
  +arrow(x,y,X,y,sky,t,0,6)+arrow(X,y,X,Y,gold,t,.35,6)+arrow(x,y,X,Y,mint,t,.7,7)
  +text(338,347,'+'+n(u1[0],3)+' V',sky,30)
  +text(546,85,'+j'+n(u1[1],3)+' V',gold,30)
  +text(295,173,'UZ₁',mint,36);
 if(polarV)out+=path('M166 297A107 107 0 0 0 '+polar(x,y,107,angle(u1)).join(' '),pale,4)
  +text(232,283,n(angle(u1))+'°',pale,29);
 const c=magnitude?n(norm(u1))+(polarV?' ∠ '+n(angle(u1))+'°':'')+' V':'שני הרכיבים חיוביים · רביע ראשון';
 return out+foot(c,mint);
}

function risk(t){
 let out=head('מתח על העומס הראשון');
 for(const [j,value] of [uph,norm(u1)].entries()){
  const y=125+j*130,c=j?pink:sky;
  out+=text(150,y,j?'אחרי הנתק':'לפני הנתק',pale,34)
   +text(563,y,n(value)+' V',c,36)
   +box(31,y+20,658,39,panel)+box(31,y+20,658*value/400*lerp(t,j*.42),39,c);
 }
 return out+line(31+658*uph/400,134,31+658*uph/400,334,pale,3,dash)
  +foot('מתח היתר מסכן את הציוד',pink);
}

const views=(draw,names)=>Object.fromEntries(names.split(' ').map(id=>[id,t=>draw(t,id)]));
export const art={
 ...views(circuit,'site source neutral imbalance points rcd bc leak ab ac broken paths'),
 ...views(impedance,'loads z1 z2 z3'),
 ...views(phases,'star phase e1 e2 e3 phasors'),
 ...views(branch,'branch1 branch2 branch3 i1 i2 i3'),
 ...views(vectors,'vectors rect mag arg reuse'),
 ...views(conjugate,'conjugate conj2 conj3'),
 ...views(powers,'powers s1 s2 s3'),
 ...views(compensation,'compensation reactive'),
 ...views(powerTriangle,'theta pf'),
 ...views(protection,'system protect ban it separate elv'),
 ...views(stripe,'blue stripe'),
 ...views(displacement,'float shift load balanced'),
 ...views(fraction,'millman denom admittance'),
 ...views(axes,'axes polarV angleV'),
 watts,contrast,three,risk
};
