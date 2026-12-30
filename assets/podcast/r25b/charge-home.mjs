import {arrow,box,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#183347', ink='#0d263a', muted='#a5bfd6';

// Five equal lengths make the weight of the EV in table A visible.
function houseLoad(t){
 let g=box(22,17,676,145,panel)+box(22,266,676,145,panel)
  +text(328,62,'כבל העמדה בטעינה מלאה',pale,29)
  +text(328,388,'תרומת העמדה לביקוש הבית',pale,29)
  +text(110,121,'11 kW',sky,34)+text(110,329,'2.2 kW',mint,34);
 // Charging pedestal and hose.
 g+=box(562,41,65,90,ink,sky,8)+line(550,133,640,133,sky,5)
  +path('M599 56l-20 30h27l-19 30',gold,6)
  +path('M627 81Q641 81 641 96V107C641 125 668 125 668 107V65M657 54h22v10h-22ZM662 44v10M674 44v10',sky,4);
 // House and door.
 g+=path('M550 334l58-46 58 46M565 324v62h86v-62M596 386v-39h24v39',mint,6);
 for(let i=0;i<5;i++){
  const x=205+63*i;
  g+=box(x,90,54,33,ink,sky,5)+box(x,298,54,33,ink,muted,5)
    +box(x,90,54*lerp(t,.13*i,.4),33,sky,'none',5);
 }
 return g+arrow(232,147,232,283,mint,t,.7,5)
  +box(205,298,54*lerp(t,1.65,.45),33,mint,'none',5)
  +text(403,198,'מקדם התלכדות',pale,27)+text(403,248,'× 0.2',mint,32);
}

function soil(t,both){
 // Cross-section of one five-core cable inside a buried conduit.
 let g=text(176,51,'צינור בקרקע',pale,27)
  +box(19,82,315,243,'#3d3633','none',6)+line(19,82,334,82,gold,4)
  +dot(176,203,muted,78)+dot(176,203,ink,70)+dot(176,203,'#4c657a',57);
 for(let i=0;i<5;i++){
  const a=2*Math.PI*i/5-Math.PI/2,x=176+33*Math.cos(a),y=203+33*Math.sin(a);
  g+=dot(x,y,[pale,pink,sky,mint,gold][i],16)+dot(x,y,'#994524',8);
 }
 for(const direction of [-1,1]){
  for(let i=-1;i<=1;i++){
   g+=arrow(176+direction*84,203+34*i,176+direction*138,203+67*i,gold,t,.22*(i+1),4);
  }
 }
 g+=text(525,49,'טבלה 2 · טמפרטורה',sky,27)
  +text(525,98,'30°C   /   XLPE 90°C',pale,27)
  +text(525,146,'1.00',sky,34);
 if(!both)return g+text(360,394,'שורת הקרקע ועמודת הבידוד',sky,28);
 return g+line(355,168,695,168,'#3e5e73',2)
  +text(525,211,'טבלה 3 · התנגדות תרמית',mint,25)
  +text(525,257,'1.5 K·m/W',pale,28)+text(525,304,'1.10',mint,34)
  +box(19,347,682,68,panel)+text(360,392,'C = 1.00 × 1.10 = 1.10',pale,32);
}

function copperTable(t){
 // Preserve the right-to-left column order in table 90.6, printed page 394.
 let g=text(360,47,'טבלה 90.6 · מוליכי נחושת',pale,31)
  +box(30,83,660,232,panel,'none',9)
  +box(31,84,218,230*lerp(t,0,.8),'#1c535c','none',4)
  +box(690-660*lerp(t,.55,.9),163,660*lerp(t,.55,.9),74,'#305477','none',5)
  +box(31,163,218,74,'#1b544f',mint,5);
 for(const x of [250,470])g+=line(x,83,x,314,'#668199',2);
 for(const y of [161,238])g+=line(31,y,689,y,'#668199',2);
 const columns=[['תלת־מופעי','20 A','27 A'],['חד־מופעי','24 A','32 A'],['חתך בממ״ר','1.5','2.5']];
 columns.forEach((column,i)=>column.forEach((label,j)=>{
  const color=i===0&&j!==2?mint:j===2?muted:pale;
  g+=text(140+220*i,132+77*j,label,color,j?32:28);
 }));
 return g+text(360,383,'20 A ≥ 18.18 A',mint,35);
}

// Each frame reconstructs the accumulated rows directly, including after a seek.
const consumers=[
 ['דוד חשמלי',1,3,1],['תנור אפייה',1,3,1],['מכונת כביסה',1,2,1],
 ['מזגן מרכזי',1,5,1],['עמדת טעינה',1,11,.2],['בתי תקע',15,2.5,.1],['תאורה',10,.2,1]
];
function demandRows(t,count){
 let total=0;
 let g=text(596,36,'צרכן',sky,25)+text(360,36,'כמות × הספק × מקדם',sky,23)
  +text(108,36,'ביקוש בקילוואט',sky,23);
 for(let i=0;i<consumers.length;i++){
  const [name,n,p,k]=consumers[i],y=52+44*i,active=i===count-1;
  const color=active?mint:pale;
  g+=box(10,y,700,41,active?'#16484b':panel,'none',5)
   +text(596,y+30,name,i<count?color:muted,25);
  if(i>=count)continue;
  const value=n*p*k;
  total+=value;
  g+=text(360,y+30,[n,p,k].join(' × '),color,26)
   +text(60,y+30,value,color,26)+box(113,y+13,87,15,ink,'none',3)
   +box(113,y+13,87*value/5*(active?lerp(t,0,.8):1),15,active?mint:sky,'none',3);
 }
 if(!count)return g+arrow(472,72,87,72,gold,t,0,4)+text(360,405,'מתחילים בשורה הראשונה של טבלה א׳',pale,25);
 return g+text(508,406,count===7?'סך הביקוש בבית':'סכום ביניים',gold,28)
  +text(190,406,Number(total.toFixed(2))+' kW',gold,33);
}

function phaseLimit(t){
 const start=82,scale=15,limit=start+25*scale;
 let g=text(360,44,'זרם בכל מופע בהנחת איזון',pale,29)
  +text(limit,96,'25 A',gold,28);
 for(let i=0;i<3;i++){
  const y=128+72*i,amps=31.83*lerp(t,.2*i,1.55);
  g+=text(43,y+31,'L'+(i+1),pale,28)
   +box(start,y,31.83*scale,41,panel,'none',4)
   +box(start,y,Math.min(25,amps)*scale,41,sky,'none',4)
   +box(limit,y,Math.max(0,amps-25)*scale,41,pink,'none',4)
   +text(637,y+31,'31.83 A',pale,28);
 }
 return g+line(limit,108,limit,332,gold,4,'stroke-dasharray="7 7"')
  +text(360,390,'31.83 A − 25 A = 6.83 A',pink,31);
}

// One representative phase. The load still has its own neutral.
// ZE is the equivalent return impedance, with no earthing system assumed.
function faultPath(t){
 const winding='M85 237V217c-42 0 -42 -32 0 -32c-42 0 -42 -32 0 -32c-42 0 -42 -32 0 -32V106';
 const forward=winding+'H248', fault='M337 106H567L610 134L598 149L660 179';
 const back='M660 179V331H337', returnToSource='M248 331H85V237';
 const trace=(d,c)=>path(d,c,7)+path(d,'white',3,'stroke-dasharray="7 44" stroke-dashoffset="'+(-t*64%51)+'"');
 return text(85,50,'מקור',pale,27)+text(529,49,'מעטפת מתכת',pale,26)
  +box(394,70,266,206,panel,muted,10)
  +path('M85 237H490V106',sky,5)
  +box(471,137,38,69,ink,sky,3)+text(561,205,'עומס',sky,24)
  +text(169,220,'N',sky,26)+text(169,84,'L',gold,26)
  +text(612,98,'תקלה',pink,22)
  +trace(forward,gold)+trace(fault,gold)+dot(490,106,gold)
  +dot(567,106,gold)+trace(back,mint)+trace(returnToSource,mint)
  +dot(660,179,pink,11)+dot(85,237,pale,8)
  +box(248,79,89,54,ink,gold,5)+text(293,116,'Z<tspan dy="5" font-size="20">L</tspan>',gold,28)
  +box(248,304,89,54,ink,mint,5)+text(293,341,'Z<tspan dy="5" font-size="20">E</tspan>',mint,28)
  +path('M181 95l17 11-17 11',gold,5)+path('M474 320l-17 11 17 11',mint,5)
  +text(373,406,'דרך החזרה למקור תלויה בשיטת ההגנה',pale,26);
}

export const homeArt={
 houseLoad,faultPath,soilTemp:t=>soil(t,false),soilFactors:t=>soil(t,true),copperTable,phaseLimit,
 ...Object.fromEntries(Array.from({length:consumers.length+1},(_,count)=>['sum'+count,t=>demandRows(t,count)]))
};
