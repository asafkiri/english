import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight} from './board.mjs';
import rows from './times4.mjs?v=booklet2';
export {rows};
export const sections=[[0,'פתיחה'],[104,'א׳'],[394,'ב׳'],[625,'ג׳'],[831,'ד׳'],[927,'סיכום']];
export const sizes=[[670,843],[670,815]];
export function marks(s){
 if(s===96||s>=755&&s<808){
  const x=s>=790?310:327;
  return [[1,(s<765?highlight([83,110,506,635]):'')+(s>=765?line(x,744,x,345,'#cd6900',3)+line(104,411,582,411,'#007962',3,'stroke-dasharray="6 3"'):'')+(s>=780?highlight([334,540,179,42]):'')]];
 }
 const r=s<25?[186,460,173,72]:s<57?[280,528,148,62]:s<67?[235,583,204,29]:s<96?[261,600,54,239]:s<264?[222,52,439,33]:s<284?[285,408,80,36]:s<394?[260,600,53,235]:s<625?[6,85,656,51]:s<710?[131,130,530,25]:s<831?[181,461,248,130]:[254,529,156,224];
 return [[0,highlight(r)+(s>=104&&s<927?highlight(s<394?[53,177,592,71]:s<625?[47,249,599,24]:s<831?[23,275,622,66]:[19,343,630,47]):'')]];
}
function panel(s,t){
 let out=path('M360 8V159M78 159H643',dim,10)+text(482,39,'L0 · 95 mm²',sky,26);
 const fault=s>=841&&s<864||s===963,open=fault&&s>=855&&t>1.5;
 out+=flow('M360 8V159',t)+box(301,60,118,68,'#163445',mint)+text(360,106,'CB0')+text(551,93,'250 A',sky)+text(552,132,'Ir = 200 A',gold,26);
 for(let i=0;i<3;i++){
 const x=115+i*245,active=!i||s>=82;
 const c=open&&!i?dim:fault&&!i?pink:active?mint:dim;
 out+=path('M'+x+' 159V363',dim)+(!open||i?flow('M360 159H'+x+'V'+(fault&&!i?301:363),t,c):'')+box(x-58,197,116,61,'#172d42',c)+text(x,238,'CB'+(i+1),c)+dot(x,363,'#244155',40)+text(x,373,'M'+(i+1),c)+text(x+63,303,'L'+(i+1),sky,25);
 }
 if(fault)out+=path('M127 269L99 303H130L103 334',gold,7);
 return out;
}
function selectivity(s,t){
 const band=(x,y,c,id)=>path('M'+x+' '+y+'q35 138 177 165h136',c,32)+text(x+140,y+98,id,c);
 return path('M84 39V365H668',sky)+text(55,48,'t')+text(660,402,'I')+
 (s>=875?band(136,146,mint,'CB1'):'')+(s>=880?band(294,41,gold,'CB0'):'')+
 (s>=887?line(391,364,391,365-320*lerp(t),pale,4,'stroke-dasharray="9 6"')+text(391,401,'Iₖ'):'')+
 (s>=898?dot(391,295,pink)+dot(391,205,pink)+arrow(391,289,391,214,pink,t)+text(543,273,'Δt > 0',pink):'')+text(560,47,'עקרוני בלבד',sky,24);
}
export function draw(s,t,images){
 if(s===96||s>=755&&s<808)return lens(images[1],670,815,s<765?[10,89,600,720]:[14,320,560,491],marks(s)[0][1]);
 if(s<15)return lens(images[0],670,843,[165,450,307,391]);
 if(s===42||s===49)return lens(images[0],670,843,[85,48,585,175],highlight([131,130,530,25]));
 if(s<67||s===104||s===126||s===264||s===394||s===625||s===831)return lens(images[0],670,843,s<67?[155,448,315,174]:s===264?[80,367,548,110]:s<625?[5,24,660,251]:[5,244,660,170],marks(s)[0][1]);
 if(s<104||s>=808&&s<864||s>=963)return panel(s,t);
 if(s>=864&&s<927)return selectivity(s,t);
 if(s>=145&&s<=193)return text(360,48,'מאזן ההספק במנוע',gold)+arrow(32,198,268,198,sky,t,0,26)+box(273,133,167,129,'#18354b',pale)+text(356,210,'84%')+arrow(442,198,685,198,mint,t,.4,22)+arrow(356,263,356,360,pink,t,.6,6)+text(141,145,s<181?'P in':'38.10 kW',sky)+text(562,145,'32 kW',mint)+text(360,405,s<181?'הפסדים':'6.10 kW',pink);
 if(s<394||s===927){
 if(s>=324||s===927)return bars([['Motor','67.88 A',68,sky],['CB1','80 A',80,mint],['Start','441.24 A',441,gold],...(s>=353?[[ 'D80 · example','800 A',800,pink]]:[])],t,s>=353?800:460);
 return s<249?lens(images[0],670,843,[196,24,474,110],highlight([223,56,433,29])):bars([['Ib','67.88 A',67.88,sky],['CB1','80 A',80,gold],['Motor · Ir','≈ 68 A',68,mint]],t,85);
 }
 if(s<424||s===459||s===471||s===483){
 return text(360,52,'שלושה כבלים צמודים על מגש רשת',gold)+path('M55 178V298H665V178',dim,12)+[180,360,540].map((x,i)=>dot(x,204,dim,90)+dot(x,204,'#122836',80)+text(x,215,'L'+(i+1))+arrow(x,118,x,113-42*lerp(t),pink,t)).join('')+text(360,374,s===483?'C₄ = 0.82':s===471?'C₁ = 0.85':'50°C    ·    Cu    ·    90°C',mint,38);
 }
 if(s<625||s===945){
 if(s>=581&&s<610){
  const left=s>=590?'116 A':'I₂',right=s>=599?'123.30 A':'1.45 × Iz′';
  if(s<599)return text(360,61,'זרם הבדיקה של המא״ז מול גבול הכבל',gold,29)+
   [left,right].map((value,i)=>{
    const x=157+406*i,c=i?mint:sky;
    return text(x,142,i?'צד הכבל':'צד המבטח',c,28)+arrow(x,163,x,221,c,t,.35*i)+
     box(x-125,237,250,85,'#183448',c)+text(x,291,value,c,31);
   }).join('')+text(360,292,'≤',gold,44)+text(360,391,s===581?'I₂ ≤ 1.45 × Iz′':'116 A ≤ 1.45 × 85.03 A',pale,28);
  return bars([['I₂',left,116,sky],['1.45 × Iz′',right,123.30,mint]],t,130);
 }
 if(s<540){
  const data=[['Ib','67.88 A',67.88,sky],['In','80 A',80,mint]];
  if(s>=493)data.push(['Iz × 0.697','≥ 80 A',80,gold]);
  if(s>=514)data.push(['Iz min','114.78 A',114.78,pale]);
  return bars(data,t,130);
 }
 return bars([['16 mm²','96 A → 66.91 A',66.91,pink],['In','80 A',80,gold],...(s>=560?[['25 mm²','122 A → 85.03 A',85.03,mint]]:[])],t,100);
 }
 if(s===638)return lens(images[0],670,843,[13,235,650,137],highlight([249,274,49,25]));
 if(s<710||s===954)return bars([['3 × Ib','203.65 A',203.65,pink],['Ir','200 A',200,gold],['In','250 A',250,sky],...(s>=690&&s<710?[['Iz′ · L0','243.1 A',243.1,mint]]:[])],t,250);
 return s<731?lens(images[0],670,843,[115,438,376,212],marks(s)[0][1]):bars([['(kS / Ik)²','46.14 s',46.14,sky],['t max','5 s',5,gold]],t,47);
}
