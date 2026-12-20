import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,ground,lens,highlight} from './board.mjs';
import rows from './times6.mjs?v=booklet1';
export {rows};
export const sections=[[0,'פתיחה'],[109,'א׳'],[276,'ב׳'],[657,'ג׳'],[1087,'סיכום']];
export const sizes=[[670,682]];
const table=s=>highlight([85,519,109,24])+highlight([121,542,36,18])+(s>=451?highlight([13,637,520,16]):'')+(s>=466?highlight([121,636,36,18]):'');
export function marks(s){
 const r=s<68?[255,44,202,26]:s<109?[111,73,546,26]:s<276?[33,176,607,68]:s<336?[20,246,625,26]:s<433?[275,101,379,31]:s<493?[239,130,420,29]:s<577?[104,71,557,28]:s<657?[28,247,612,25]:s<715?[388,72,95,26]:s<760?[13,364,599,24]:s<877?[15,315,556,49]:[26,340,97,25];
 return [[0,highlight(r)+(s>=441&&s<=466||s===1054?table(s):'')]];
}
function layout(s,t){
 const circuits=s>=794&&s<826;
 let out=box(90,49,540,300,'#122c42',sky,2)+text(360,36,'45 m',sky,27)+text(43,207,'25 m',sky,24);
 for(let i=0;i<45;i++){
  const a=i%9,b=Math.floor(i/9),x=120+60*a,y=79+60*b,j=(a+b)%3;
  if(s===192&&i||s===201&&i||s===794&&b)continue;
  const c=circuits?(s===815&&!j||s===809&&j?dim:[mint,gold,sky][j]):gold;
  if(s>=139&&s<=213)out+=box(x-30,y-30,60,60,'none',dim,1);
  if(s===192||s===201)out+=box(90,49,60,60,'#ffcc5522',gold,0);
  if(circuits)out+=dot(x,y,c,21)+text(x,y+9,j+1,'#071826',26);
  else if(s>=47)out+=dot(x,y,c,10*lerp(t,i*.037,.38));
 }
 if(s===201||s===207||s===222||s===239){
  const end=s===201?120:s===207?180:630;
  out+=line(90,119,end,119,mint,4)+[90,120,180,240,300,360,420,480,540,600,630].filter(x=>x<=end).map(x=>line(x,111,x,127,mint,3)).join('');
 }
 return out+text(360,403,circuits?(s===815?'מעגל 1 כבוי':'1   ·   2   ·   3      ×      15'):s===213?'1 : 500':s<139?'45 × 25 m':s<192?'9 × 5 = 45':s===201?'2.5 m':s===253?'2.5 + 4 × 5 + 2.5 = 25 m':'2.5 + 8 × 5 + 2.5 = 45 m',mint,30);
}
function side(s,t){
 const dark=s===1116;
 return path('M88 372V36H624V372Z',dark?dim:sky)+line(341,36,341,54,sky)+box(278,54,126,13,gold)+
 path('M340 68L145 328H534Z',gold,2,'fill-opacity=".18" style="fill:#ffcf73"')+
 (s>=370||s<336?path('M154 372V328H531V372',pale,7):'')+
 text(50,210,'6.5',sky,26)+text(519,73,'0.35 m',sky,25)+text(538,361,'0.85 m',sky,23)+
 (s>=376&&s<493?arrow(205,68,205,327,mint,t)+text(343,216,'5.30 m',mint,36):
 arrow(340,81,340,310,gold,t)+text(455,277,s===297?'500 lx':'Φ',gold,33)+(!dark?path('M302 72L88 187L266 325',sky,4,'stroke-dasharray="8 10"'):''))+
 text(360,414,dark?'פחות החזרה אל השולחן':'חתך צד · מידות במטרים',pale,25);
}
function beam(t){
 return dot(360,98,gold,13)+line(82,98,638,98,sky)+path('M135 98A225 225 0 0 0 585 98',sky,4)+
 Array.from({length:11},(_,i)=>vec(360,98,223,-15*(i+1),gold,t,i*.12)).join('')+text(360,61,'Φ₀ ≈ 30,525 lm',gold)+text(360,391,'Ω = 2π sr',mint,38);
}
function board(s,t){
 const c=[mint,sky,gold];
 let out=text(130,45,'400 V',sky)+line(360,10,360,128,sky)+box(265,35,190,63,'#183850',sky)+text(360,78,s===991?'3Φ':'3 × 25 A',sky)+line(102,128,618,128,pale);
 if(s===991||s===998)return out;
 for(let i=0;i<3;i++){
 const x=133+i*227;
 out+=flow('M'+x+' 128V262',t,c[i])+box(x-74,166,148,54,'#183850',c[i])+text(x,202,'L'+(i+1)+' · 20 A',c[i],26)+
 path('M'+(x-41)+' 333V262H'+(x+41)+'V333',c[i],4)+line(x-76,333,x+76,333,sky,3)+text(x-90,340,'N',sky,21)+
 [-41,41].map(d=>dot(x+d,294,c[i],22)+text(x+d,304,'×','#142738')).join('')+text(x,378,'15 × 250 W',c[i],26);
 }
 return out+text(360,420,'Cu 2.5 mm²   ·   PE',mint,23);
}
export function draw(s,t,images){
 if(s===0)return lens(images[0],670,682,[68,30,598,143],marks(s)[0][1]);
 if(s===68||s===276||s===297||s===308)return side(s,t);
 if(s<276||s>=785&&s<=815||s===1087)return layout(s,t);
 if(s>=433&&s<=466||s===1054)return lens(images[0],670,682,[2,448,654,231],s===433?'':table(s))+box(0,0,720,91,'#081725','none',0)+text(360,58,s>=466?'Rₖ ≈ 3    ·    η = 63%':'תקרה 50%   ·   קירות 30%',gold,35);
 if(s>=577&&s<657||s===1091)return beam(t);
 if(s>=493&&s<577){
 const data=[['E × A','562,500 lm',562500,sky]];
 if(s>=542)data.push(['Φ T','1,373,626 lm',1373626,gold]);
 if(s>=563)data.push(['Φ T / 45','30,525 lm',30525,mint]);
 if(s===518||s===534){
  return text(360,47,'משטח העבודה',pale,27)+box(93,76,534,75,'#17344d',sky)+text(360,124,'E × A = 562,500 lm',sky,30)+
   arrow(360,167,360,281,gold,t)+text(229,228,'× 100',gold,30)+
   text(472,228,s===518?'÷ (k × η%)':'÷ (0.65 × 63)',mint,26)+
   text(360,347,'Φ T = ?',mint,36)+text(360,405,'שטף האור הדרוש לכל האולם',pale,25);
 }
 return bars(data,t,1373626);
 }
 if(s<577||s>=1105)return side(s,t);
 if(s===657||s===670)return lens(images[0],670,682,[6,226,639,248],highlight([22,316,551,48]));
 if(s<746)return bars([['LED','250 W',250,mint],['Φ / η','250.2 W',250.2,gold],['LED','300 W',300,sky]],t,300);
 if(s===760)return text(360,68,'שטח בית המלאכה',sky)+text(360,191,'1125 m² > 40 m²',gold,52)+text(360,321,'לפחות שני מעגלי מאור',mint,38);
 if(s<785||s===1044||s===1064)return text(360,55,'אותו הספק כולל',gold)+[3,9].map((k,i)=>text(360,112+i*156,i?'חלופת המאגר':'דרך המרצה',sky,27)+Array.from({length:k},(_,j)=>box(62+j*600/k,136+i*156,600/k-6,47,[mint,sky,gold][j%3])).join('')+text(360,221+i*156,k+' × '+45/k+' × 250 W = 11.25 kW',pale,28)).join('');
 if(s===877||s===974)return text(360,48,'טבלה 90.3 · נחושת',gold)+['ממ״ר','חד־מופעי','תלת־מופעי'].map((label,i)=>text(135+220*i,116,label,sky)).join('')+[[1.5,22,19],[2.5,30,27],[4,40,36]].map((r,j)=>r.map((v,i)=>box(43+220*i,140+j*87,184,71,j===1&&(i===0||i===(s===877?1:2))?'#16645a':'#152f46')+text(135+220*i,189+j*87,v+(i?' A':''))).join('')).join('');
 if(s>=850&&s<914||s>=968&&s<991){
 const main=s>=968;
 return bars([['Ib',main?'16.91 A':'16.98 A',17,sky],['In',main?'25 A':'20 A',main?25:20,gold],['Iz′',main?'27 A':'30 A',main?27:30,mint]],t,30);
 }
 return board(s,t);
}
