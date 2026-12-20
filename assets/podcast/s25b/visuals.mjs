// Extra animations for processes not already illustrated by the common exam bank.
import {box,text,line,path,arrow,dot,ground,vec,polar,lerp,sky,mint,gold,pink,pale,dim,cards,bars} from './board.mjs?v=2';
const label=(x,y,s,c=pale,size=24)=>text(x,y,s,c,size);
const node=(x,y,s,c=sky)=>dot(x,y,c,22)+label(x,y+8,s,'#142d40',24);
const panel=(x,y,w,h,s,c=sky)=>box(x,y,w,h,'#183347',c)+label(x+w/2,y+h/2+8,s,c);
const wire=(x,y,u,v)=>line(x,y,u,v,dim,5);
export function farmLoop(t,id){
 const fault=id==='e'||id==='loop'||id==='faultCurrent'||id==='alternate';
 const three=id==='alternate'||!fault;
 let out=panel(28,90,150,180,'מקור')+panel(554,90,138,180,fault?'לוח הרפת':'עומס');
 const ys=three?[115,180,245]:[122,242];
 for(let i=0;i<ys.length;i++){
  const y=ys[i],c=[sky,mint,gold][i];out+=wire(178,y,554,y)+arrow(i===1&&!three?540:190,y,i===1&&!three?186:540,y,c,t,.3*i)+label(360,y-17,three?'L'+(i+1):i?'PE · 0.43860 Ω':'L · 0.43860 Ω',c);
 }
 if(fault&&!three)out+=path('M620 122V242',pink,8)+label(620,296,'קצר לגוף',pink)+label(360,330,'מסלול הלוך וחזור',gold,30);
 else out+=label(360,330,three&&fault?'קצר תלת־מופעי · מודל נוסף':'שלושה מופעים מאוזנים',gold,28);
 return out+label(360,382,'150 m',pale,33);
}
export function bond(t){
 return box(30,40,660,310,'#183347')+panel(62,77,175,85,'גוף מתכתי')+panel(478,77,175,85,'עמוד מתכת')+wire(149,162,149,272)+wire(565,162,565,272)+line(149,272,565,272,mint,7)+arrow(149,272,565,272,mint,t)+ground(360,272)+label(360,204,'השוואת פוטנציאלים',mint,30)+label(360,386,'הפחתת הפרש מתח נגיש',gold,27);
}
export function rcd(t){
 return panel(28,125,125,118,'מקור')+panel(566,125,125,118,'עומס')+wire(153,150,566,150)+wire(153,217,566,217)+box(273,92,180,184,'none',gold)+label(363,80,'פחת',gold,30)+arrow(165,150,550,150,sky,t)+arrow(550,217,165,217,mint,t,.4)+path('M627 243V322',pink,5)+ground(627,322)+arrow(627,243,627,317,pink,t,.8)+label(350,366,'הפרש זרמים → זיהוי זליגה',pale,27);
}
export function crossFeed(t){
 return panel(35,50,250,100,'לוח מבנה א׳')+panel(435,50,250,100,'לוח מבנה ב׳')+panel(435,272,250,90,'שקע במבנה ב׳',pink)+wire(560,150,560,272)+path('M160 150V220H560V272',pink,6)+arrow(160,220,550,220,pink,t)+label(360,200,'הזנה ממתקן אחר',pink,25)+label(360,406,'ניתוק לוח ב׳ אינו מנתק את הקו הזר',gold,25);
}
export function ring(t,id){
 const ns={O:[360,57],A:[105,230],B:[360,354],C:[620,230]};
 // Each stage follows the recording, even after a seek directly into a cue.
 const stage={split:0,oaResult:1,abValues:1,abResult:2,cb:2,cbResult:3,oc:3,ocResult:4,b:4}[id];
 const flow=stage!==undefined||['ab','loss','heat','c','low','left','right','equal','summary'].includes(id);
 const edges=[['O','A','150 m','113.52 A',sky],['A','B','35 m','10.44 A',sky],['O','C','55 m','268.88 A',mint],['C','B','25 m','105.18 A',mint]];
 let out='';
 edges.forEach(([a,b,L,I,c],i)=>{
  let [x,y]=ns[a],[u,v]=ns[b],X=(x+u)/2,Y=(y+v)/2;
  out+=wire(x,y,u,v);
  const order=[0,1,3,2][i];
  const known=stage===undefined||order<stage;
  const pending=({split:0,abValues:1,cb:3,oc:2})[id]===i;
  const active=stage!==undefined?known||pending:id==='left'?i<2:id==='right'?i>=2:id==='ab'?i===1:flow;
  if(active)out+=arrow(x+.12*(u-x),y+.12*(v-y),x+.84*(u-x),y+.84*(v-y),c,t,.22*i);
  out+=box(X-60,Y-25,120,36,'#142d40')+label(X,Y,pending?'I'+a+b+' = ?':active?I:L,active?c:pale,23);
 });
 for(const [n,[x,y]] of Object.entries(ns))out+=node(x,y,n,n==='B'&&['low','left','right','equal'].includes(id)?gold:sky);
 out+=label(360,395,stage!==undefined&&stage<4?'חישוב לפי כיוון הזרם בכל קטע':id==='low'||id==='equal'?'B · 395.39 V':flow?'שני מסלולים נפגשים ב־B':'מתח מקור O: 400 V',gold,29);
 return out;
}
export function unroll(t){
 const xs=[50,232,360,490,670],names=['O','A','B','C','O'],len=['150','35','25','55'];
 let s='';
 for(let i=0;i<4;i++)s+=wire(xs[i],160,xs[i+1],160)+label((xs[i]+xs[i+1])/2,143,len[i]+' m',sky,24);
 for(let i=0;i<5;i++)s+=node(xs[i],160,names[i]);
 for(let i=1;i<4;i++)s+=arrow(xs[i],188,xs[i],240,gold,t,.2*i);
 const marks=[115,80,55];
 for(let i=1;i<4;i++){const y=275+(i-1)*49;s+=line(xs[i],y,670,y,i%2?mint:sky,4)+label((xs[i]+670)/2,y-9,marks[i-1]+' m',pale,22);}
 return s+label(360,49,'אורך הטבעת 265 m',gold,31);
}
export function triangle(t,id){
 const x=90,y=340,dx=520,dy=id==='cap'?155:245;
 return line(x,y,x+dx,y,sky,6)+line(x+dx,y,x+dx,y-dy,mint,6)+arrow(x,y,x+dx,y-dy,gold,t)+label(360,380,'P · kW',sky,29)+label(642,230,'Q',mint,31)+label(340,160,'S · kVA',gold,31)+(id==='cap'?line(x+dx,y-dy,x+dx,y-245,pink,4,'stroke-dasharray="6 5"')+label(586,77,'Qc',pink):'');
}
export function generatorRoom(t,id){
 let out=box(30,25,660,370,'none',dim,4)+box(220,122,280,186,'#183347',sky)+label(360,220,'גנרטור',sky,31);
 if(id==='c'||id==='clearance'||id==='room'){
  out+=line(48,214,216,214,gold,4)+arrow(216,214,48,214,gold,t)+label(134,190,'≥ 1 m',gold,25)+label(360,367,'גישה להפעלה ולתחזוקה',pale,26);
 }else{
  out+=path('M50 65H670',mint,13)+box(54,39,612,53,'none',mint)+label(360,110,'צינור מוגן · בידוד מתאים',mint,24)+path('M224 93V113 M360 93V113 M496 93V113',pink,3,'stroke-dasharray="5 5"')+label(360,363,'מניעת דליפה ועיבוי',gold,27);
 }
 return out;
}
export function pump(t){
 return panel(28,155,146,106,'הזנת חירום')+wire(174,209,286,209)+box(286,145,138,128,'#e7bc43','#ffde82')+label(355,197,'מפסק','#382d10',27)+label(355,232,'קצר בלבד','#382d10',22)+wire(424,209,555,209)+arrow(424,209,555,209,mint,t)+panel(555,155,137,106,'משאבה')+label(360,85,'תפקוד בחירום: 90 דקות',gold,30)+label(360,365,'סימון צהוב · ללא הגנת עומס יתר',pale,25);
}
export function impedance(t,id){
 const closed=['parallel','closed','high','peak2','eff2'].includes(id);
 let o=panel(20,170,135,80,'רשת')+wire(155,210,204,210)+panel(204,170,115,80,'Xs')+path('M319 210H350V105H383M350 210V315H383',dim,5)+panel(383,65,165,80,'Z₁')+panel(383,275,165,80,'Z₂')+wire(548,105,635,105)+wire(548,315,635,315)+dot(635,105,pink,10)+label(650,74,'A',pink,28);
 o+=closed?line(635,105,635,315,mint,7):path('M635 105V176l26 60M635 254V315',dim,5);
 o+=arrow(320,210,345,210,sky,t)+arrow(550,105,623,105,sky,t,.4);
 if(closed)o+=arrow(550,315,635,315,mint,t,.6)+arrow(635,315,635,116,mint,t,.9);
 return o+label(360,401,closed?'Xs + (Z₁ ∥ Z₂)':'Xs + Z₁',gold,32);
}
export function busForce(t,id){
 const d=50*lerp(t);
 let out=box(180,75,350,40,'#c47e41')+box(180,270,350,40,'#c47e41');
 for(const x of [205,505])out+=box(x-12,45,24,105,dim)+box(x-12,240,24,105,dim);
 out+=arrow(355,74,355,20,pink,t)+arrow(355,311,355,380,pink,t)+label(575,199,'d = 5 cm',gold,23)+line(552,116,552,270,gold,3)+label(355,168,'ℓ = 45 cm',pale,28);
 return out+label(355,215,id==='stress'?'σ ≈ 2,002 kgf/cm²':'F ≈ 534 kgf',mint,28);
}
export function coilNet(t,id){
 const fault=['c','coil','residual','ct','other','meter'].includes(id);
 let o=panel(22,144,142,100,'שנאי')+wire(164,195,235,195)+line(235,60,235,355,dim,6);
 for(const [i,y] of [65,195,325].entries()){
  const c=fault&&i===1?pink:sky;
  o+=wire(235,y,680,y)+panel(330,y-26,124,52,'CT'+(i+1),c)+arrow(455,y,655,y,c,t,.3*i)+label(570,y-18,'מעגל '+(i+1),pale,23);
 }
 if(fault)o+=path('M670 195l-18 25h20l-18 25',pink,5)+label(630,269,'5 A',pink,25);
 o+=path('M92 245v24q-17 8 0 16q17 8 0 16q-17 8 0 16v22',mint,5)+ground(92,339)+label(115,385,'סליל',mint,26);
 return o;
}
export function insulation(t){
 let o=line(60,70,660,70,sky,5)+line(60,330,660,330,dim,5);
 for(let i=0;i<5;i++){let x=100+130*i;o+=line(x,70,x,140,dim,4)+box(x-12,140,24,103,'#183347',gold,0)+line(x,243,x,330,dim,4)+arrow(x,98,x,136,mint,t,i*.3);}
 return o+ground(360,330)+label(360,30,'14 ק״מ · נתיבי זליגה במקביל',gold,28)+label(360,380,'I_R,1 = I_R / 14',pale,28);
}
export function lightGeometry(t,id){
 const a=['angle','mid','below','side','alpha','r','span'].includes(id);
 const B=!a;
 let out=line(70,295,650,295,dim,4)+line(70,100,650,100,dim,4);
 const pos=[145,360,575],px=a?360:468,py=295;
 for(const [i,x] of pos.entries()){
  out+=dot(x,100,gold,17)+label(x,77,'עמוד '+(i+1),pale,22)+arrow(x,100,px,py,i===1?mint:gold,t,.32*i,4);
 }
 out+=dot(px,py,sky,14)+label(px,333,a?'A':'B',sky,30)+label(360,388,a?'A מול העמוד האמצעי':'B באמצע בין שני עמודים',pale,27)+label(47,202,'6 m',sky,23);
 return out;
}

export function singleTransformer(t,id){
 const fault=id==='c'||id==='ik'||id==='xs';
 let o=panel(22,145,145,105,'רשת')+wire(167,197,226,197)+panel(226,145,135,105,fault?'Xₛ':'רשת')+wire(361,197,408,197)+panel(408,145,145,105,'Rₜ + jXₜ')+wire(553,197,677,197)+arrow(565,197,671,197,sky,t)+node(677,197,'B',fault?pink:mint);
 return o+label(360,305,fault?'Xₛ + Zₜ':'עכבת השנאי בצד 400 V',gold,30);
}
