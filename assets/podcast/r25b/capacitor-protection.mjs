import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// One 40 kvar bank at line voltage, not the entire 200 kvar installation.
const current=40000/(Math.sqrt(3)*400);
const rated=current.toFixed(2)+' A',scaled=(1.43*current).toFixed(2)+' A';
const ic='I<tspan dy="6" font-size="72%">C</tspan><tspan dy="-6"> </tspan>';
const navy='#0c2032',panel='#152f46',quiet='#aec3d8';

// A boxed bank is a complete three-phase load. Its capacitor marking is a
// pictogram only: the question does not specify the internal connection.
function bank(x,y,c){
 return box(x-59,y,118,156,navy,c)
  +line(x-30,y+29,x+30,y+29,c,6)+line(x-30,y+44,x+30,y+44,c,6)
  +text(x,y+94,'40',c,36)+text(x,y+132,'kvar',pale,28);
}
function overview(t,all){
 let g=text(360,39,'לוח ראשי תלת־מופעי · תרשים חד־קווי',pale,30)
  +text(360,86,'400 V',sky,32)+line(30,107,690,107,sky,8);
 for(let i=0;i<5;i++){
  const x=88+136*i,active=all||i===2,c=active?(all?mint:gold):dim;
  const f=lerp(t,all?.35*i:0,.85);
  g+=line(x,107,x,199,dim,5)+line(x,107,x,107+92*f,c,7)
    +dot(x,107,c,8)+bank(x,199,c);
  if(active)g+=dot(x,111+83*f,pale,5);
 }
 return g+(all?text(360,410,'5 × 40 = 200 kvar',mint,36)
   :text(360,407,'מחשבים את הזרם בענף המודגש בלבד',gold,29));
}

// Three instantaneous currents at the same scale and 120° spacing. The
// changing arrows show direction, the answer below is the RMS line current.
export function branches(t,id){
 if(id==='banks'||id==='single'||id==='c')return overview(t,id==='banks');
 const answer=id==='current';
 let g=text(360,41,'זרם הקו של סוללה אחת',pale,32)
  +box(480,78,218,256,panel,gold)+text(589,143,'סוללה',pale,31)
  +text(589,210,'40 kvar',gold,37)+text(589,265,'3~',pale,35)
  +line(165,96,165,124,quiet,3)+line(165,176,165,206,quiet,3)
  +text(165,162,'400 V',pale,30);
 for(let i=0;i<3;i++){
  const y=96+110*i,c=[sky,gold,mint][i];
  const u=Math.cos(t*1.6-i*2*Math.PI/3);
  g+=text(42,y+10,'L'+(i+1),c,31)+line(85,y,480,y,c,6)
    +dot(480,y,c,9)+dot(85,y,c,7);
  if(Math.abs(u)>.1)g+=arrow(341-98*u,y,341+98*u,y,pale,60,0,8);
 }
 return g+text(483,403,'זרם יעיל בקו',pale,30)
   +text(213,404,ic+(answer?' ≈ '+rated:' = ?'),answer?mint:gold,37);
}

// Detailed view of the highlighted feeder. The protection, switching device
// and conductors carry the same load current but have different sizing rules.
export function capacitor(t,id){
 const wire=id==='conductor',fuse=id==='fuse';
 const chosen=wire?2:fuse?0:1;
 const rows=['מבטח בפני קצר','מפסק או מגען','מוליכי הזינה'];
 const colors=rows.map((_,i)=>i===chosen?(wire?mint:gold):quiet);
 const [fc,sc,wc]=colors,accent=colors[chosen];
 const rule=wire?'תקנה 46(ב)':fuse?'תקנה 46(א)':'תקנה 44';
 const details=wire?['מותר להתאים את','החתך לזרם הקבל']:
  fuse?['ערך זה או הדירוג','התקני הקרוב מעליו']:
       ['חריג לציוד שהיצרן','ייעד לחיבור קבלים'];
 let g=text(360,37,'ענף יחיד · תרשים חד־קווי',pale,30)
  +box(14,65+91*chosen,326,80,panel,accent)
  +line(30,54,113,54,sky,7)+path('M72 54V158H88V170M56 222V234H72V343',dim,5)
  +box(58,79,28,52,navy,fc,2)+line(72,77,72,133,fc,5)
  +line(88,170,56,222,sc,7)+dot(88,170,sc,8)+dot(56,222,sc,8)
  +line(72,244,72,343,wc,6)+box(17,343,317,69,navy,sky)
  +text(86,388,'סוללה',pale,28)+text(224,388,'40 kvar',sky,31);
 for(let i=0;i<3;i++){
  g+=text(218,115+91*i,rows[i],colors[i],28)
    +line(55,287+12*i,89,270+12*i,wc,4);
 }
 const start=365,end=697,p=lerp(t,0,1.4),level=wire?1:1.43;
 const value=wire?ic+' ≈ '+rated:'1.43 × '+ic+' ≈ '+scaled;
 const mark=start+(end-start)/1.5;
 g+=box(350,65,359,347,panel,accent)+text(530,110,rule,accent,32)
  +text(530,156,wire?'זרם לבחירת החתך':fuse?'דירוג המבטח':'דירוג מזערי',pale,27)
  +text(530,208,value,accent,30)
  +box(start,232,end-start,20,'#30485b')
  +box(start,232,(end-start)*level/1.5*p,20,accent)
  +line(mark,223,mark,263,pale,4)+text(mark,291,ic,pale,25)
  +text(530,347,details[0],pale,28)+text(530,385,details[1],pale,28);
 return g;
}

// Reproduce the copper columns of table 90.3 (printed p. 392), in the
// same right-to-left order. Reveal the two candidate ratings in sequence.
function table(t){
 const rows=[[1.5,22,19],[2.5,30,27],[4,40,36]];
 let g=text(360,36,'טבלה 90.3 · נחושת',pale,32)
  +text(181,83,'בידוד 90°C',sky,28)+text(538,83,'סביבה 35°C',sky,28);
 const cols=[587,360,133];
 for(const [i,label] of ['חתך בממ״ר','חד־מופעי','תלת־מופעי'].entries()){
  const x=cols[i],c=i===2?mint:pale;
  g+=box(x-110,108,220,228,i===2?'#0e4144':panel,i===2?mint:dim)
   +text(x,148,label,c,28)+line(x-96,165,x+96,165,c,2);
  for(const [j,row] of rows.entries())g+=text(x,206+53*j,row[i]+(i?' A':''),c,29);
 }
 return g+arrow(52,183,52,312,gold,t,.15,6)
  +text(360,398,'מחפשים שורה שמספיקה לזרם הסוללה',mint,29);
}

export function wires(t,id){
 if(id==='table')return table(t);
 const ten=id==='ten';
 let g=text(360,38,'נחושת · תלת־מופעי · טבלה 90.3',pale,30)
   +text(455,92,'זרם הסוללה',gold,27)+text(258,92,rated,gold,31);
 for(const [i,area,amps,c] of [[0,6,46,pink],[1,10,63,mint]]){
  const x=181+358*i,show=!i||ten;
  const y=197,r=Math.sqrt(area)*18;
  const f=i===0&&ten?1:lerp(t,0,1.25);
  g+=box(x-157,111,314,244,panel,show?c:dim);
  if(!show){
   g+=text(x,212,'השורה הבאה',quiet,29)+text(x,281,'?',quiet,43);
   continue;
  }
  g+=dot(x,y,quiet,r+9)+dot(x,y,'#edaa6d',r)
   +text(x,y+9,area+' mm²',navy,26)+text(x,303,amps+' A',c,32)
   +box(x-125,319,250,18,'#355369')+box(x-125,319,250*amps/70*f,18,c);
  const mark=x-125+250*current/70;
  g+=line(mark,311,mark,345,gold,5);
 }
 return g+text(360,407,ten?'החתך המזערי בתנאי הטבלה הוא 10 ממ״ר':'הזרם הדרוש גדול מהזרם המותר',ten?mint:pink,30);
}
