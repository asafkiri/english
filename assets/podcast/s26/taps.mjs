import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,lens,highlight} from './board.mjs';
import rows from './times3.mjs?v=booklet2';
export {rows};
export const sections=[[0,'פתיחה'],[53,'א׳'],[434,'ב׳'],[674,'ג׳'],[780,'סיכום']];
export const sizes=[[670,813]];
export function marks(s){
 const r=s<38?[136,300,98,160]:s<43?[185,399,250,63]:s<95?[286,666,262,25]:s<107?[430,410,188,162]:s<120?[207,410,403,162]:s<149?[120,389,120,181]:s<179?[130,61,395,30]:s<186?[371,93,275,29]:s<236?[80,90,580,69]:s<268?[322,620,326,23]:s<344?[376,185,95,27]:s<434?[124,400,490,166]:s<458?[349,736,213,24]:s<546?[106,211,542,31]:s<674?[256,262,376,35]:[16,760,623,45];
 return [[0,highlight(r)+(s>=53&&s<674?highlight([22,s<434?690:714,603,22]):'')]];
}
function comparison(s){
 return text(360,50,'חומר הקטע האחרון',gold)+['CD','B min','D (−2)'].map((l,i)=>text(135+222*i,127,l,sky)).join('')+
 [['נחושת','410.35 V','405.03 V'],['חמרן',s>=635?'411.40 V':'?',s>=640?'403.98 V':'?']].map((r,j)=>box(20,155+112*j,680,98)+r.map((l,i)=>text(135+222*i,218+112*j,l,j?mint:gold,34)).join('')).join('');
}
export function draw(s,t,images){
 if(!s)return lens(images[0],670,813,[81,295,560,285]);
 if(s<53)return lens(images[0],670,813,[63,279,590,324],s?marks(s)[0][1]:'');
 if(s>=620&&s<674||s===780||s===790)return comparison(s);
 if(s>=674){
 const ratio=s===740?1:s===749?1.025:1/1.025;
 return text(360,48,s===740?'זרם קבוע':s===749?'עכבה קבועה':s<709?'המתח עולה · מה יקרה לזרם?':'הספק ומקדם הספק קבועים',gold)+
 [1.025,ratio,ratio**2].map((v,i)=>{
 const x=130+230*i,h=192*(1+(v-1)*lerp(t));
 return (i===0||s>=709&&i===1||s>=724?box(x-57,330-h,114,h,i?mint:sky)+text(x,330-h-16,(100*v).toFixed(2)+'%',pale,28):text(x,240,'?',gold,48))+text(x,385,['מתח','זרם','הפסדים'][i]);
 }).join('')+line(29,138,694,138,gold,3,'stroke-dasharray="9 7"')+text(61,117,'100%',gold,21);
 }
 if(s>=546){
 const n=s<589?0:s<607?-1:-2,v=22*(1+n*.025);
 return text(360,46,'בורר בצד הראשוני',gold)+[-2,-1,0,1,2].map((k,i)=>dot(96+132*i,113,k===n?mint:dim,12)+text(96+132*i,91,k,pale,26)).join('')+
 arrow(360,193,360+n*132,124,mint,t)+text(360,228,'22.32 kV  ÷  '+v.toFixed(2)+' kV  ×  400 V',sky)+text(360,292,'U₀ = '+(400*22.32/v).toFixed(2)+' V')+
 (s>=600?text(360,375,n===-1?'D  ·  394.08 V  <  400 V':'D  ·  405.03 V  >  400 V',n===-1?pink:mint,39):'');
 }
 if(s>=458){
 return text(360,48,'המעגל השקול בצד המשני',gold)+path('M56 159H242l15 -20 25 40 25 -40 25 40 15 -20H400q20 -54 40 0q20 -54 40 0q20 -54 40 0H660',sky)+path('M152 159V205l-16 15 32 25 -32 25 16 15V332M56 332H660',s===487?gold:dim)+text(293,109,'Rₜ',mint)+text(459,109,'jXₜ',sky)+text(78,255,'P Fe',gold,25)+text(87,133,'U₀')+text(646,124,'B')+arrow(227,236,584,236,mint,t)+text(419,289,s<523?'Iₙ = 1443.38 A':'I = 1000 A',mint)+text(360,397,s>=530?'ΔUₜ = 11.796 V':s>=510?'Xₜ ≈ 9.446 mΩ':s>=494?'Zₜ = 9.6 mΩ':s>=479?'Rₜ = 1.712 mΩ':'10.7 kW  ·  1.1 kW',gold);
 }
 if(s>=391&&s<434){
 return text(360,52,'מתח קווי בעומס · נחושת בקטע האחרון',gold)+[410.348,402.747,400].map((v,i)=>{
 const x=110+i*245,y=310-(v-400)*15;
 return text(x,379,'BCD'[i])+dot(x,y)+((i===2||s>=405||i===1&&s>=400)?text(x,y-30,v.toFixed(2)+' V',mint):'')+
 (i<2&&s>=(i?400:405)?s===425?arrow(x,y,x+245,i?310:269,gold,t):arrow(x+245,i?310:269,x,y,sky,t):'');
 }).join('');
 }
 if(s>=344&&s<391||s>=236&&s<268){
 return text(360,47,'הזרם מפגר אחרי המתח',gold)+vec(105,214,490,0,sky,t)+text(628,208,'U',sky)+vec(105,214,274,-34.92,mint,t)+text(355,394,'I',mint)+(s>=344?vec(330,371,192,55.08,gold,t,.6)+text(503,303,'jXI',gold)+line(440,212,440,120,gold,3)+text(306,104,'RI cos φ + XI sin φ',gold):text(412,283,'φ ≈ 34.92°',pale));
 }
 if(s>=434)return lens(images[0],670,813,[75,165,590,225],highlight([268,260,362,36]));
 if(s>=186&&s<236||s>=268){
 return lens(images[0],670,813,[56,42,609,201],marks(s)[0][1])+text(360,393,s<268?'BC  ·  Al       CD  ·  Cu':s<310?'200 m = 0.2 km     100 m = 0.1 km':s<329?'R   ·   6.127 mΩ      3.655 mΩ':'X   ·   4 mΩ      4 mΩ',mint);
 }
 if(s>=149)return text(360,56,s<179?'BC   ·   4 × (4 × 240)':'CD   ·   2 × (4 × 240)',gold,38)+Array.from({length:s<179?4:2},(_,i)=>{
 const x=(s<179?99:273)+174*i;
 return dot(x,201,dim,82)+dot(x,201,'#102539',74)+[0,1,2,3].map(j=>dot(x-30+60*(j%2),171+60*(j>>1),!j&&s>=173?mint:sky,26*lerp(t,i*.18))).join('');
 }).join('')+text(360,365,s<173?'ארבעה גידים בכל כבל':'בירוק · גיד אחד מכל כבל',mint);
 return text(360,51,s<95?'חישוב מתח מהקצה למקור':'זרמים מהמקור אל הצרכנים',gold)+path('M33 161H641',dim)+[170,405,641].map((x,i)=>text(x,133,'BCD'[i])+dot(x,161)+arrow(x,161,x,307,sky,t)+text(x,360,(i?300:400)+' A',sky)+
 (s<95?(i?arrow(x,161,x-224,161,gold,t):''):s>=[134,113,102][i]?flow('M'+(i?x-225:33)+' 161H'+x,t)+text(x-(i?117:75),119,[1000,600,300][i]+' A',mint,26):'')).join('');
}
