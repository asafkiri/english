import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,ground,lens,highlight} from './board.mjs';
import rows from './times2.mjs?v=booklet1';
export {rows};
export const sections=[[0,'פתיחה'],[184,'א׳'],[390,'ב׳'],[662,'ג׳'],[894,'ד׳'],[999,'סיכום']];
export const sizes=[[670,494]];
export function marks(s){
 const part=s<184?null:s<390?[387,193,246,22]:s<662?[36,218,598,48]:s<894?[8,266,628,24]:s<999?[150,291,484,25]:null;
 const data=s<49?[129,352,367,89]:s<87?[178,370,63,115]:s<98?[13,37,260,32]:s<114?[144,136,339,30]:s<155?[186,351,188,134]:s<184?[131,97,523,35]:s<297?[101,166,226,28]:s<390?[361,135,120,31]:s<455?[464,96,192,35]:s<662?[177,372,69,113]:s<894?[130,97,514,34]:[169,357,79,128];
 return [[0,highlight(data)+(part?highlight(part):'')]];
}
function network(s,t){
 let o=path('M20 144H70 M206 144H236',dim)+[115,164].map(x=>`<circle cx="${x}" cy="144" r="49" fill="none" stroke="${pale}" stroke-width="5"/>`).join('')+path('M164 117V144L142 163 M164 144L185 163',pale,4);
 const at=s+t;
 if(at>=31)o+=line(236,102,236,183,sky)+text(236,220,'A',sky);
 if(at>=35)o+=line(236,144,236+406*lerp(at,35,3),144,pale);
 if(at>=38)o+=line(642,102,642,183,sky)+text(642,220,'B',sky);
 if(s>=40)o+=path('M274 158l19 -28m-5 28l19 -28m-5 28l19 -28',pale,4);
 if(s>=49)o+=dot(164,144,gold)+text(115,223,'N',gold)+path('M164 144V221M164 323V365',gold)+ground(164,365)+text(104,384,'E',sky);
 if(s>=64)o+=path('M164 221'+ 'c42 0 42 25.5 0 25.5'.repeat(4),gold,7)+text(111,286,'Lₚ',gold);
 if(s>=87)o+=text(173,43,'160 / 24 kV',mint)+text(483,43,'45 MVA  ·  50 Hz',sky);
 if(s>=98&&s<155)o+=text(469,107,'Lᴀʙ  [km]',gold)+text(475,259,'R₀ = 0.2 Ω/km',s===133?dim:pale)+text(475,311,'X₀ = 0.1 Ω/km',s===133?dim:pale)+text(475,365,'C₀ = 0.2 μF/km',mint);
 if(s>=184&&s<390||s===999||s===941){
  o+=text(430,106,s>=361&&s!==941?'20.72 km':'750 kvar',gold);
  const count=s===941?4-Math.min(2,Math.floor(t/1.7)):s===236?Math.min(4,1+Math.floor(t/1.6)):4;
  for(let i=0;i<count;i++){
   const x=302+i*86,amp=12+12*Math.sin(t*2.6);
   o+=path(`M${x} 144V261m-25 0h50m-50 23h50m-25 0V365`,sky,4)+ground(x,365)+box(x-24,261-amp,48,amp,mint,'none',1);
  }
  if(s===941)o+=line(304+count*86,144,642,144,dim,9);
  o+=flow('M236 144H302V250',Math.sin(t*2.6)*1.5);
 }
 return o;
}
function fault(s,t){
 const detailed=s>=790&&s<=807;
 let o=text(103,42,'N',gold)+text(628,42,'T',pink)+line(113,63,612,63,dim,4)+dot(275,63,pale,36)+dot(275,63,'#102539',32)+text(275,75,'∿',sky,37)+dot(113,63,gold)+dot(612,63,pink);
 o+=path('M113 63V143'+'c46 0 46 32 0 32'.repeat(4)+'V359',gold)+line(64,359,662,359,sky)+ground(360,359)+text(360,417,'E',sky);
 o+=text(63,214,'Lₚ',gold)+path('M430 63V190m-33 0h66m-66 25h66m-33 0V359',dim)+text(426,272,'Cᴛ',sky);
 if(s>=405)o+=arrow(612,67,612,356,pink,t)+text(661,209,'Iᴛ',pink);
 if(s>=416)o+=text(518,115,'0 V',pink)+text(435,317,'Iᴄᴛ = 0',sky,27);
 if(s>=425||s===64)o+=flow('M113 63V141',t,gold)+text(243,212,'Uɴᴇ',gold);
 if(detailed||s>=560)o+=text(242,287,s<623?'Iᴛ = ?':'5.41 A',pink);
 if(s>=560&&s<575)o+=arrow(321,168,321,351,mint,t)+text(323,142,'Iᴄ',mint)+arrow(113,278,113,353,gold,t);
 return o;
}
function volts(s,t){
 if(s<184)return line(120,227,655,227,dim,3)+vec(352,227,148,90,mint,t)+vec(352,227,148,-30,sky,t,.65)+vec(352,227,148,-150,gold,t,1.3)+text(352,54,'R  +90°',mint)+text(542,350,'S  −30°',sky)+text(162,350,'T  −150°',gold);
 if(s<662){
  return line(65,211,676,211,dim,3)+vec(358,211,223,-150,pink)+text(190,381,'Uᴛɴ  −150°',pink)+vec(358,211,223,30,gold,t)+text(519,68,'Uɴᴇ  +30°',gold)+text(356,269,'180°',pale,30);
 }
 const full=s>=734;
 let o=dot(162,340,sky)+text(148,389,'E = T',sky)+line(162,340,631,340,dim,3);
 if(s>=694)o+=arrow(162,340,323,247,gold,s===694?t:60)+text(361,219,'N',gold)+text(201,250,'30°',gold);
 if(s>=706)o+=arrow(323,247,323,61,mint,s===706?t:60)+text(323,39,'R',mint);
 if(s>=714)o+=arrow(323,247,484,340,sky,s===714?t:60)+text(502,385,'S',sky);
 if(s>=721)o+=arrow(316,236,155,329,pink,s===721?t:60);
 if(full)o+=arrow(162,340,323,61,mint,s===734?t:60)+arrow(162,340,484,340,sky,s===734?t:60)+text(142,146,'24 ∠60°',mint)+text(568,307,'24 ∠0°',sky);
 return o+text(603,77,'kV',pale,30);
}
function currents(s,t){
 const complete=s<662||s>=839,early=s>=759&&s<822;
 const x=351,y=207,k=early?4.3:3.45;
 let o=line(78,y,660,y,dim,3)+dot(x,y,pale,5);
 if(s<662)o+=vec(x,y,136,30,pale)+text(548,126,'Uɴᴇ  30°',pale,27);
 if(s===759||s===768)return o+vec(x,y,31.25*k,0,sky,t)+text(356,321,s===759?'ω C U':'31.25 A',gold,38);
 if(s>=759){
  o+=vec(x,y,31.25*k,150,sky,t)+text(131,123,'R  150°',sky);
  if(s>=782)o+=vec(x,y,31.25*k,90,sky,t)+text(449,70,'S  90°',sky);
  if(early)return o+text(361,343,s<768?'ω C U':'31.25 A',gold,40);
  o+=path('M257.63 153.1V45.3L351 99.2',dim,3,'stroke-dasharray="7 7"');
 }
 if(s!==822)o+=vec(x,y,54.13*k,120,mint,t)+text(163,48,'Iᴄ  120°',mint,29);
 if(complete&&s!==575)o+=vec(x,y,59.54*k,-60,gold,t)+text(562,381,'Iʟ  −60°',gold);
 if(s>=597&&s!==822&&s!==831&&s!==839)o+=vec(x,y,5.41*k,120,pink,t,0,5)+line(337,192,187,269,pink,2)+text(166,313,s<623?'Iᴛ = ?':'Iᴛ  5.41 A',pink);
 return o;
}
export function draw(s,t,images){
 if(!s)return lens(images[0],670,494,[107,341,412,149],highlight([183,410,55,73]));
 if(s===155||s===170||s>=425&&s<456||s>=681&&s<759||s===859)return volts(s,t);
 if(s===662)return box(25,24,321,382)+box(374,24,321,382)+text(186,83,'kV',mint)+text(534,83,'A',gold)+vec(112,312,184,60,mint,t)+vec(112,312,184,0,sky,t)+vec(534,210,114,120,mint,t)+vec(534,210,126,-60,gold,t);
 if(s<390||s===941||s===999)return network(s,t);
 if(s>=575&&s<648||s>=759&&s<886&&![790,807,859].includes(s)||s===1021)return currents(s,t);
 if(s===957||s===987)return bars([['R, S   ·   N','13.86 kV',13.86,sky],['R, S   ·   E','24 kV',24,gold],['T   ·   E','0 V',0,pink]],t,24);
 if(s>=456&&s<560||s===648||s===907||s===930||s===979||s===1010){
  if(s===456)return [0,1,2].map(i=>{
   const y=80+104*i;
   return text(117,y+10,'18.04 A',sky,27)+arrow(201,y,467,y,mint,t,i*.3);
  }).join('')+path('M495 80H523V288H495',sky,4)+text(609,191,'Iᴄ = ?',gold,26)+text(360,388,'Iᴄ = 3 × 18.04 A',pale,30);
  const data=[['3 × 18.04 A','54.13 A',54.13,mint]];
  if(s>=497)data.push(['110%','59.54 A',59.54,gold]);
  if(s>=648)data.push(['10%','5.41 A',5.41,pink]);
  return bars(data,t,60);
 }
 if(s===919){
  const wave=(a,c)=>path(Array.from({length:151},(_,i)=>(i?'L':'M')+(58+i*4)+' '+(211-a*Math.sin(i*Math.PI/75))).join(''),c);
  return line(48,211,677,211,dim,3)+wave(153,dim)+wave(15,mint)+text(360,55,'Iᴛ  ·  5.41 A',mint)+dot(358,211,gold,10)+text(360,279,'i = 0',gold);
 }
 return fault(s,t);
}
