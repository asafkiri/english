import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,1536*700/1760]];
const rects={intro:[5,8,690,188],data:[5,30,690,150],network:[85,219,555,233],A:[87,243,81,84],B:[209,235,72,112],T:[264,219,108,218],C:[359,232,68,114],D:[465,241,166,90],S2:[365,302,230,64],a:[5,502,690,23],b:[5,528,690,23],c:[5,551,690,50]};
export const marksFor=id=>[[0,highlight(rects[id]||rects.network)]];
function paper(id,images){const [x,y,w,h]=rects[id]||rects.network;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-8),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+8,h+16)],highlight([x,y,w,h]));}
function tx(x,y,c){return `<circle cx="${x-16}" cy="${y}" r="25" stroke="${c}" stroke-width="4" fill="none"/><circle cx="${x+16}" cy="${y}" r="25" stroke="${c}" stroke-width="4" fill="none"/>`;}
function network(scene,t){
 let o=line(40,178,172,178,dim,5)+line(172,97,172,259,sky,5)+line(385,97,385,259,sky,5)+line(172,97,240,97,dim,4)+line(172,259,240,259,dim,4)+tx(281,97,sky)+tx(281,259,sky)+line(322,97,385,97,dim,4)+line(322,259,385,259,dim,4)+line(385,178,662,178,dim,5)+line(385,236,475,236,dim,5)+line(475,236,475,330,dim,5)+line(662,178,662,239,dim,5);
 const names=[['A',40,151],['B',172,75],['C',385,75],['D',662,151]];names.forEach(([s,x,y])=>o+=text(x,y,s,sky,27));
 o+=text(77,112,'163 kV',mint,24)+text(107,165,'1%',pale,22)+text(281,57,'T1',sky,25)+text(281,220,'T2',sky,25)+text(526,165,'10 km',pale,24)+text(572,269,'S₁ = 10+j3',gold,25)+text(472,359,'S₂ = 30+j9',mint,25)+text(281,366,'161/22 kV',sky,24)+text(281,395,'35 MVA · uk=10%',pale,23);
 if(['cd','rx','drop','answer-a'].includes(scene)){
  o+=arrow(391,178,658,178,gold,t,0,7)+text(542,115,scene==='rx'?'R=2.3 Ω · X=3.5 Ω':scene==='answer-a'?'ΔU = 1.523 kV':scene==='drop'?'ΔU = ?':'רק S₁',gold,26);
 }else if(['parallel','sum','half','same','zt','drop-t'].includes(scene)){
  o+=arrow(180,97,238,97,mint,t,0,5)+arrow(323,97,380,97,mint,t,.2,5)+arrow(180,259,238,259,mint,t,.4,5)+arrow(323,259,380,259,mint,t,.6,5)+text(282,143,scene==='sum'?'ΣS = 40+j12':scene==='half'||scene==='same'?'20+j6 MVA':scene==='zt'?'Z = 1.383 Ω':scene==='drop-t'?'ΔU = 0.377 kV':'שנאים זהים',mint,25);
  if(scene==='half'||scene==='same')o+=text(282,307,'20+j6 MVA',mint,25);
 }else if(['back','back-c','back-t'].includes(scene)){
  o+=arrow(658,355,389,355,gold,t,0,5)+text(571,322,'22 kV',gold,26)+text(519,396,'+ 1.523',gold,23);
  if(scene!=='back')o+=text(383,132,'23.523',mint,25);
  if(scene==='back-t')o+=text(282,174,'23.900 kV',gold,29);
 }else if(scene==='ub'||scene==='u0')o+=arrow(41,178,170,178,gold,t)+text(159,307,'161.37 kV',gold,23)+(scene==='u0'?text(282,174,'U₀ = ?',mint,31):'');
 else o+=arrow(44,178,170,178,mint,t,0,5)+arrow(390,178,657,178,gold,t,.6,5)+arrow(475,241,475,327,mint,t,1,5);
 return o;
}
function turns(scene,t){
 const n=scene==='tap3'?3:scene==='tap4'?4:scene==='tap0'?0:4;const k=1-.025*n;
 let o=box(85,72,550,250,'#16384a',dim)+box(305,95,110,204,'#28475d',dim);
 const turns=40-n;
 for(let i=0;i<40;i++){let y=105+i*4.9;o+=line(160,y,280,y,i<turns?gold:dim,i<turns?2.7:1.6);}
 for(let i=0;i<12;i++){let y=115+i*16;o+=line(440,y,555,y,sky,5);}
 o+=text(218,48,'ראשוני',gold,30)+text(499,48,'משני',sky,30)+text(219,348,(k*100).toFixed(1)+'% N₁',gold,29)+text(497,348,'N₂ קבוע',sky,29);
 return o+text(360,399,scene==='tap0'?'יחס 161/22':scene==='tap3'?'3 × 2.5%':scene==='tap4'?'4 × 2.5%':'פחות ליפופים בראשוני → יותר מתח במשני',mint,26);
}
function compare(n,t){const U0=161.37*22/161/(1-.025*n),dt=.10*22**2/35*6/22,dc=33.5/22,U=[U0,U0-dt,U0-dt-dc],X=[156,360,565],y=v=>350-(v-20)*52;let o=line(48,y(22),680,y(22),pink,3,'stroke-dasharray="8 8"')+text(62,y(22)-14,'22 kV',pink,23)+text(360,45,n+' דרגות',gold,35);for(let i=0;i<3;i++){if(i)o+=arrow(X[i-1],y(U[i-1]),X[i],y(U[i]),mint,t,i*.4,4);o+=dot(X[i],y(U[i]),i===2?(U[i]>=22?mint:pink):sky,10)+text(X[i],y(U[i])-20,U[i].toFixed(3),pale,27)+text(X[i],389,['U₀','C','D'][i],sky,25);}return o+text(565, y(U[2])+39,U[2]>=22?'מעל היעד':'מתחת ליעד',U[2]>=22?mint:pink,24);}
function backwards(scene,t){
 const active=scene==='back'?1:scene==='back-c'?2:3;
 let o=text(360,45,'חוזרים מהצרכן אל המקור',mint,31)+line(110,207,610,207,dim,4);
 const parts=[['D','22.000 kV',610],['C','23.523 kV',360],['U₀','23.900 kV',110]];
 for(let i=0;i<active;i++){const [label,value,x]=parts[i];o+=dot(x,207,i===0?gold:mint,12)+text(x,178,label,sky,32)+text(x,267,value,pale,29);if(i)o+=arrow(parts[i-1][2]-15,207,x+15,207,gold,t,i*.5,6)+text((parts[i-1][2]+x)/2,135,i===1?'+1.523 kV':'+0.377 kV',gold,24);}
 return o+text(360,382,'מוסיפים את המפלים · לא מחסרים',mint,28);
}
export function drawTaps(scene,t,images){
 if(['back','back-c','back-t'].includes(scene))return backwards(scene,t);
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(scene.startsWith('tap'))return turns(scene,t);
 if(scene.startsWith('check'))return compare(+scene.at(-1),t);
 if(scene==='pq')return text(360,56,'S₁ = 10+j3 MVA',gold,38)+bars([['P','10 MW',10,sky],['Q','3 MVAr',3,mint]],t,10).replace(/^/,'<g transform="translate(0 95) scale(1 .72)">')+'</g>';
 if(scene==='zt-parts'||scene==='zt-triangle'){
  const approx=scene==='zt-triangle',theta=approx?Math.PI/2:(36+25*lerp(t,0,4))*Math.PI/180;
  const x=109+254*Math.cos(theta),y=335-254*Math.sin(theta);
  const tri=line(109,335,x,335,sky,6)+line(x,335,x,y,mint,6)+arrow(109,335,x,y,gold,60,0,4);
  const labels=approx?'בקירוב ההיגבי':'המחשה בלבד · הזווית אינה נתונה';
  return tri+text(360,43,labels,pale,26)+text(500,120,'|Z| ≈ 1.383 Ω',gold,35)+text(500,211,approx?'R ≈ 0':'R = ?',sky,34)+text(500,302,approx?'X ≈ 1.383 Ω':'X = ?',mint,34)+text(360,403,approx?'Z ≈ jX':'Z = R + jX',pale,28);
 }
 if(scene==='both')return bars([['דרגה 0','20.151 kV',20.151,pink],['דרגה 3','21.939 kV',21.939,pink],['דרגה 4','22.601 kV',22.601,mint],['יעד','22.000 kV',22,gold]],t,25);
 if(scene==='summary')return text(360,59,'סיכום · מפל מתח ושנאים',mint,32)+text(360,156,'ΔUCD = 1.523 kV',gold,37)+text(360,250,'ΔUT = 0.377 kV',sky,37)+text(360,340,'4 צעדים → 22.60 kV',mint,37);
 return network(scene,t);
}
