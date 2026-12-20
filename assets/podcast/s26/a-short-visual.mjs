import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,1783*700/1785]];
const rects={intro:[2,9,691,219],data:[4,30,691,200],network:[7,253,681,187],A:[10,264,114,161],B:[187,270,104,151],C:[436,264,220,171],cables:[263,331,186,57],a:[4,496,690,40],b:[4,548,690,24],c:[4,574,690,41],d:[4,619,690,49],dist:[4,668,690,23]};
export const marksFor=id=>[[0,highlight(rects[id]||rects.network)]];
function paper(id,images){const [x,y,w,h]=rects[id]||rects.network;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-8),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+8,h+16)],highlight([x,y,w,h]));}
function fuse(x,y,c){return line(x-28,y,x+28,y,c,3)+box(x-15,y-9,30,18,'#16344a',c,2);}
function chain(scene,t){
 const target=scene==='pathA'?0:scene==='pathB'?1:scene==='pathC'?2:-1;
 let o=text(75,49,'22 kV',sky,26)+text(311,49,'400 V',sky,26)+text(646,49,'400 V',sky,26)+line(30,157,675,157,dim,4)+line(88,108,88,208,sky,5)+line(310,108,310,208,sky,5)+line(645,108,645,208,sky,5)+fuse(122,157,gold)+fuse(269,157,gold);
 o+=`<circle cx="180" cy="157" r="31" stroke="${sky}" stroke-width="4" fill="none"/><circle cx="213" cy="157" r="31" stroke="${sky}" stroke-width="4" fill="none"/>`;
 [88,310,645].forEach((x,i)=>o+=text(x,246,['A','B','C'][i],sky,32));o+=text(195,103,'1.6 MVA',pale,25)+text(477,92,'6 × 85 m',gold,27);
 if(scene==='parallel'||scene==='six'||target===2){for(let i=0;i<6;i++){let y=125+i*13;o+=path(`M310 157L326 ${y}H627L645 157`,scene==='pathC'?mint:sky,2);}}
 if(target>=0){const x=[88,310,645][target];o+=flow(`M30 157H${x}`,t,mint)+path(`M${x} 157l-10 14 13 4-10 17 13 4-12 28`,pink,4)+ground(x,224)+text(x,290,'Ik',pink,28);}
 if(scene==='parallel')o+=text(360,350,'1,385.64 A ÷ 6',mint,36);
 if(scene==='work'||scene==='six')o+=text(360,350,scene==='six'?'Ib = 230.94 A לכל כבל':'I = 1385.64 A',mint,36);
 if(target>=0)o+=text(360,360,['רשת בלבד','רשת + שנאי','רשת + שנאי + כבלים'][target],mint,31);
 if(scene==='network')o+=text(360,360,'שלוש נקודות לבדיקת קצר',mint,32);
 return o;
}
function tray(scene,t){
 let o=box(35,74,650,166,'#3e3b34',gold)+text(360,47,'90°C · 50°C',gold,29);
 for(let i=0;i<6;i++){let x=88+i*108;o+=dot(x,158,'#122b3f',43)+`<circle cx="${x}" cy="158" r="42" stroke="${sky}" stroke-width="3" fill="none"/>`;[0,1,2].forEach(j=>o+=dot(...polar(x,158,18,j*120+90),gold,9));}
 for(let i=0;i<12;i++)o+=line(35+i*55,250,35+i*55+20,250,dim,6);
 if(scene==='conditions')o+=text(360,326,'35°C → 50°C',mint,34)+text(360,384,'שישה כבלים יחד',pale,27);
 else if(scene==='temperature')o+=text(360,319,'סביבה 50°C · בידוד 90°C',sky,30)+text(360,386,'C₁ = ?',mint,34);
 else if(scene==='group')o+=text(360,319,'שורה 4 · שישה כבלים',sky,30)+text(360,386,'C₄ = ?',mint,34);
 else if(scene==='product')o+=text(360,330,'C₁ × C₄ = 0.85 × 0.73',mint,36);
 else if(scene==='divide')o+=text(360,330,'Iz ≥ Ib / (C₁ × C₄)',mint,36);
 else if(scene==='kt')o+=text(360,330,'C₁ = 0.85',mint,41);
 else if(scene==='kg')o+=text(360,330,'C₄ = 0.73',mint,41);
 else if(scene==='threshold')o+=text(360,330,'230.94 / 0.6205 = 372.18 A',mint,32);
 else o+=text(360,330,'6 כבלים · שכבה אחת',mint,34);
 return o;
}
function zboard(scene,t){const stages={grid:[0,.4],transformer:[0,6],rt:[.9375,5.926],zb:[.9375,6.326],zc:[2.594,7.417],cable:[1.657,1.091]};const [R,X]=stages[scene],origin=[152,343],scale=35,x=origin[0]+R*scale,y=origin[1]-X*scale;let o=line(50,343,678,343,dim,3)+line(152,43,152,400,dim,3)+text(653,373,'R',sky,25)+text(129,44,'jX',sky,25)+line(...origin,x,343,sky,5)+line(x,343,x,y,mint,5)+arrow(...origin,x,y,gold,t,.5,6)+text(475,95,'R = '+R.toFixed(3)+' mΩ',sky,28)+text(475,143,'X = '+X.toFixed(3)+' mΩ',mint,28)+text(475,192,'|Z| = '+Math.hypot(R,X).toFixed(3)+' mΩ',gold,27);return o;}
function peak(scene,t){const pts=[];for(let i=0;i<=200;i++){const sec=i*.00065;const v=45.72*(Math.exp(-sec/(7.417/2.594/(2*Math.PI*50)))-Math.cos(2*Math.PI*50*sec));pts.push([55+i*3.05,236-v*1.9]);}return line(55,236,668,236,dim,3)+line(55,47,55,386,dim,3)+text(68,35,'i(t)',sky,25)+path('M'+pts.map(p=>p.join(' ')).join('L'),mint,4)+text(434,48,scene==='peak'?'Ish ≈ 61.72 kA':scene==='peak-product'?'√2 × 1.35 × 32.33 kA':'Ish = ?',gold,29)+text(360,402,'גל סכמתי · ערך שיא, לא ערך יעיל',pale,25);}
function busbars(scene,t){let o=text(360,40,'פסי צבירה · קצר תלת־מופעי',sky,30);const X=[190,360,530];for(let i=0;i<3;i++){const x=X[i];o+=box(x-30,95,60,240,'#b18b4b',gold,3)+arrow(x,122,x,286,sky,t,i*.25,6)+text(x,82,'L'+(i+1),pale,25);}
 o+=line(190,353,360,353,mint,3)+line(190,346,190,362,mint,3)+line(360,346,360,362,mint,3)+text(275,384,'15 cm',mint,25)+line(574,95,574,335,sky,3)+line(567,95,581,95,sky,3)+line(567,335,581,335,sky,3)+text(625,373,'100 cm',sky,23);
 if(scene!=='bus')o+=arrow(165,213,84,213,pink,t,.4,9)+arrow(555,213,636,213,pink,t,.7,9)+text(360,420,'F ≈ 447 kgf/m',mint,29);return o;}
export function drawShort(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(['network','pathA','pathB','pathC','work','six','parallel'].includes(scene))return chain(scene,t);
 if(['tray','conditions','temperature','kt','group','kg','product','divide','threshold'].includes(scene))return tray(scene,t);
 if(scene==='transformer')return box(116,77,488,260,'#16384a',sky)+text(360,151,'uk = 6%',gold,37)+text(360,217,'|ZT| = 6 mΩ',mint,39)+text(360,292,'לפני הפרדת R ו־X',pale,29);
 if(scene==='loss-parts'||scene==='resistance'){
  const known=scene==='resistance';
  return text(360,44,'רכיבי העכבה הטורית של השנאי',pale,28)+
   arrow(144,337,188,337,sky,t)+arrow(188,337,188,87,mint,t,.45)+arrow(144,337,188,87,gold,t,.9)+
   text(450,141,'|Z| = 6 mΩ',gold,31)+text(450,218,known?'R = 0.9375 mΩ':'R = ?',sky,31)+
   text(450,295,'X = ?',mint,31)+
   text(360,400,known?'X² = |Z|² − R²':'הפסדי נחושת קובעים את ההתנגדות',pale,27);
 }
 if(['grid','rt','zb','zc','cable'].includes(scene))return zboard(scene,t);
 if(scene==='small')return bars([['120 mm²','332 A',332,pink],['דרישת טבלה','372.18 A',372.18,gold]],t,400);
 if(scene==='table')return bars([['120 mm²','206.01 A',206.01,pink],['150 mm²','237.65 A',237.65,mint],['Ib','230.94 A',230.94,gold]],t,250);
 if(scene==='ia')return bars([['Ik A','11.55 kA',11.55,mint],['דוגמה','12.5 kA · 22 kV',12.5,gold]],t,12.5);
 if(scene==='ib')return bars([['Ik B','39.72 kA',39.72,mint],['דוגמה','50 kA · 400 V',50,gold]],t,50);
 if(scene==='ic')return bars([['B','39.72 kA',39.72,sky],['C','32.33 kA',32.33,mint],['דוגמה C','36 kA · 400 V',36,gold]],t,40);
 if(scene==='ksh')return line(105,215,615,215,dim,5)+dot(105,215,sky,10)+dot(615,215,sky,10)+dot(360,215,mint,13)+text(105,172,'0.30',sky,30)+text(615,172,'0.40',sky,30)+text(360,172,'0.35',mint,32)+text(105,268,'1.4',sky,31)+text(615,268,'1.3',sky,31)+text(360,268,'1.35',mint,35)+text(360,360,'אינטרפולציה בין שתי שורות',pale,28);
 if(['peak','peak-shape','peak-product'].includes(scene))return peak(scene,t);
 if(scene==='bus'||scene==='force')return busbars(scene,t);
 return text(360,55,'סיכום · מעומס רגיל לקצר',mint,32)+text(360,130,'150 mm² Cu',sky,35)+text(360,205,'A: 11.55 · B: 39.72 · C: 32.33 kA',gold,27)+text(360,295,'Ish = 61.72 kA',pale,35)+text(360,383,'447 kgf/m',mint,36);
}
