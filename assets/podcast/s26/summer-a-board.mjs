// The scans and equations remain in the common exercise bank. Reuse its
// verified diagrams, recoloured for the listening board, with timed arrows.
import {summerA26} from '../../concepts-summer-a-2026.mjs?v=cu800';
import {mint,sky,gold,pink,pale,dim,text,line,box,path,dot,arrow,flow,vec,polar,lens,highlight,lerp} from './board.mjs';
export const row=(...v)=>v;
export const law=(topic,detail)=>({topic,detail});
export const loading='העמסה והגנה על מוליכים מבודדים וכבלים במתח נמוך';
export const protection='הארקות ואמצעי הגנה בפני חישמול עד 1,000 וולט';
const palette={'#17334f':pale,'#205ca3':sky,'#00735d':mint,'#aa3320':pink,'#e4efff':'#234866','#dff4ed':'#20554e','#526981':dim,'#eef4fb':'#19384e','#754629':gold,'#dce2e9':'#314c64'};
function art(n,c,s){
 const a=summerA26.get('2026-summer-a-'+n)[c].states[s].art;
 return a.replace('<svg ','<svg width="720" height="430" preserveAspectRatio="xMidYMid meet" ').replace(/#[0-9a-f]{6}/g,x=>palette[x]||x).replace(/fill="white"/g,'fill="#142d40"');
}
export const labels=(items,t)=>items.map(([label,value,color=mint],i)=>{
 const step=Math.min(130,400/items.length),y=(430-items.length*step)/2+i*step+37;
 return box(36,y-26,648,Math.min(87,step-10),'#183347')+text(360,y+2,label,pale,25)+text(360,y+41,value,color,34);
}).join('');
export function compare(items,limit,max,t,unit='A',caption=''){
 const dy=(caption?285:335)/items.length,start=155,span=475;
 let o=text(360,38,caption||'השוואת ערכים',pale,30);
 items.forEach(([name,v],i)=>{let y=64+i*dy,c=v>limit?pink:mint;o+=text(135,y+25,name,pale,25,'end')+box(start,y+6,span,30,'#234054')+box(start,y+6,span*v/max*lerp(t,.2*i),30,c)+text(Math.min(start+span*v/max+13,635),y+55,v+' '+unit,c,24,'middle');});
 if(limit)o+=line(start+span*limit/max,57,start+span*limit/max,365,gold,3,'stroke-dasharray="7 7"')+text(start+span*limit/max,401,limit+' '+unit,gold,27);
 return o;
}
export function network3(mode,t){
 let base=box(18,160,100,80,'#183a54',sky)+text(68,192,'מקור',sky,24)+text(68,220,'Zₐ',gold,24)+line(118,200,195,200,sky,5);
 for(const [x,k] of [[195,'A'],[420,'B'],[665,'C']])base+=line(x,82,x,318,pale,4)+text(x,58,k,pale,30);
 for(const y of [110,270])base+=line(195,y,420,y,dim,4)+box(256,y-19,104,38,'#183347',sky)+text(308,y+8,'70 m',sky,24);
 base+=line(420,200,665,200,dim,5)+box(494,181,98,38,'#183347',sky)+text(543,208,'30 m',sky,25);
 if(mode==='paths'||mode==='finish')base+=arrow(118,200,195,200,mint,t)+[110,270].map(y=>arrow(196,y,418,y,mint,t,.4)).join('')+arrow(420,200,665,200,gold,t,.9)+path('M650 325l15 -29 -3 25 17 -5 -20 33',pink,5);
 if(mode==='finish')base+=text(308,345,'6.02 kA × 2',mint,28)+text(550,270,'12.04 kA',gold,25);
 return base;
}
export function phasors4(mode,t){
 const x=80,y=270,scale=23;let o=line(35,y,690,y,dim,2)+line(x,36,x,380,dim,2)+text(673,y+26,'Re',dim,20)+text(x+24,55,'Im',dim,20);
 if(mode==='current'){
 const a=[262.43,-176.35],b=[-.62,15.79],k=1.1,u=x+a[0]*k,yy=105;
 return line(40,yy,680,yy,dim,2)+line(x,32,x,406,dim,2)+arrow(x,yy,u,yy-a[1]*k,sky,t)+arrow(u,yy-a[1]*k,u+b[0]*k,yy-(a[1]+b[1])*k,mint,t,.8)+arrow(x,yy,u+b[0]*k,yy-(a[1]+b[1])*k,gold,t,1.5)+text(265,343,'Iᵣ 316.18 A',sky,26)+text(530,254,'I꜀ 15.80 A',mint,24)+text(350,390,'Iₛ 307.12 A',gold,30);
 }
 const U=[22,0],d1=[1.220,.912],d2=[1.147,.935],p=[x+U[0]*scale,y],q=[p[0]+d1[0]*scale,p[1]-d1[1]*scale],r=[q[0]+d2[0]*scale,q[1]-d2[1]*scale];
 o+=arrow(x,y,...p,sky,t,0,5)+text(345,y+37,'Uᵣ = 22 kV',sky,28);
 if(mode!=='load')o+=arrow(...p,...q,mint,t,.6,5)+text(492,172,'ΔUᵣ = 1.220 + j0.912',mint,23)+line(520,182,...q,mint,2);
 if(mode==='sum')o+=arrow(...q,...r,gold,t,1.25,5)+text(475,95,'ΔUₛ = 1.147 + j0.935',gold,23)+line(550,110,...r,gold,2)+arrow(x,y,...r,pink,t,2,4)+text(350,377,'Uₛ = 24.44 kV ∠ 4.34°',pink,30);
 return o;
}
export function power5(k,t){
 const data=[['מדחסים',270,174.40],['משאבות',120,83.761],['מאווררים',43.2,32.4],['תאורה',5,1.643]];
 let o=text(250,50,'P (kW)',mint,28)+text(550,50,'Q (kvar)',gold,28);
 data.slice(0,k).forEach(([name,p,q],i)=>{let y=75+75*i;o+=text(76,y+25,name,pale,23)+box(155,y,250,30,'#1d3a4e')+box(155,y,250*p/270*lerp(t,.15*i),30,mint)+text(282,y+57,p.toString(),mint,23)+box(455,y,225,30,'#1d3a4e')+box(455,y,225*q/175*lerp(t,.15*i),30,gold)+text(566,y+57,q.toFixed(2),gold,23);});
 return o;
}
export function current6(t,stage){
 let o=text(115,45,'800 A',gold,30)+line(90,175,170,175,gold,5)+line(170,70,170,300,dim,5)+line(594,70,594,300,dim,5);
 for(let i=0;i<4;i++){const y=75+i*75;o+=line(170,y,594,y,dim,5)+box(300,y-21,158,42,'#14364d',sky)+text(379,y+8,'300 mm²',sky,25)+arrow(180,y,580,y,mint,t,.2*i,5)+text(220,y-10,'200 A',mint,21);}
 o+=line(594,175,680,175,gold,5)+text(360,392,stage==='length'?'4 × 150 m = 600 m':'Rₑ = R / 4',gold,30);
 return o;
}
export function poles7(t,phase){
 let o=line(53,120,677,120,dim,5)+box(20,85,38,70,'#18394c',gold)+text(39,70,'לוח',gold,20);
 for(let i=0;i<15;i++){let x=78+i*41,c=[sky,mint,gold][i%3];o+=line(x,120,x,180,c,3)+dot(x,180,c,9)+text(x,208,String(i+1),c,18);}
 const indices=[2,5,8,11,14];for(const [i,k] of indices.entries()){const x=78+k*41,prev=i?78+indices[i-1]*41:55;o+=arrow(prev,260,x,260,gold,t,i*.25,4)+text((prev+x)/2,249,(5-i)+'I',gold,i===0?22:20)+line(x,180,x,260,dim,2,'stroke-dasharray="5 5"');}
 return o+text(360,321,'90 m לכל קטע במעגל הרחוק',pale,26)+text(360,379,phase==='squared'?'5² + 4² + 3² + 2² + 1² = 55':'5 + 4 + 3 + 2 + 1 = 15',gold,32);
}
export function make(n,rows,sizes,ranges,custom={}){
 const byId=new Map(rows.map(r=>[r[1],r]));
 function position(key){return ranges[key]||ranges.intro;}
 function marks(id){const [p,...rect]=position(byId.get(id)?.[7]);return [[p,highlight(rect)]];}
 function draw(id,t,images){
 const r=byId.get(id)||rows[0],s=r[6]||'paper';
 if(custom[s])return custom[s](t,images,r);
 if(/^art\d+\.\d+$/.test(s)){const [c,k]=s.slice(3).split('.').map(Number);return art(n,c,k);}
 const [p,x,y,w,h]=position(r[7]);const [W,H]=sizes[p];return lens(images[p],W,H,[Math.max(0,x-6),Math.max(0,y-6),Math.min(W-x+6,w+12),Math.min(H-y+6,h+12)],highlight([x,y,w,h]));
 }
 return {marks,draw};
}
