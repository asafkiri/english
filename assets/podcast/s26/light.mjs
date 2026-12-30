import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,ground,lens,highlight} from './board.mjs';
import rows from './times6.mjs?v=shop26b';
export {rows};
export const originalLines=new Set([10,13,14,17,20,22,31,44,54,56]);
export const sections=[[0,'פתיחה'],[109,'א׳'],[276,'ב׳'],[657,'ג׳'],[1087,'סיכום']];
export const sizes=[[670,682]];
const table=s=>highlight([85,519,109,24])+highlight([121,542,36,18])+(s>=451?highlight([13,637,520,16]):'')+(s>=466?highlight([121,636,36,18]):'');
export function marks(s){
 const r=s===0?[599,5,63,25]:s===657?[34,272,595,47]:s===670?[21,317,547,24]:s===680?[34,342,533,24]:s<68?[255,44,202,26]:s<109?[111,73,546,26]:s<276?[33,176,607,68]:s<336?[20,246,625,26]:s<433?[275,101,379,31]:s<493?[239,130,420,29]:s<577?[104,71,557,28]:s<657?[28,247,612,25]:s<715?[388,72,95,26]:s<760?[13,364,599,24]:s<877?[15,315,556,49]:[26,340,97,25];
 return [[0,highlight(r)+(s>=441&&s<=466||s===1054||s===1088?table(s):'')]];
}
function layout(s,t){
 const circuits=s>=794&&s<826;
 let out=box(90,49,540,300,'#122c42',sky,2)+text(360,36,'45 m',sky,27)+text(43,207,'25 m',sky,24);
 for(let i=0;i<45;i++){
  const a=i%9,b=Math.floor(i/9),x=120+60*a,y=79+60*b,j=(a+b)%3;
  if([192,201,205].includes(s)&&i||s===794&&b||s===803&&b>1+Math.floor(t*1.2))continue;
  const c=circuits?(s===815&&!j||s===809&&j?dim:[mint,gold,sky][j]):gold;
  if(s>=139&&s<=154){
   const u=lerp(t,.024*i,.55);
   out+=box(x-30,y-30,60*u,60*u,'none',dim,1);
   if(i===22)out+=box(x-30,y-30,60,60,'#634720',gold,1);
   out+=dot(x,y,gold,8*u);
   continue;
  }
  if(s>=163&&s<=213)out+=box(x-30,y-30,60,60,'none',dim,1);
  if(s===192||s===201||s===205)out+=box(90,49,60,60,'#ffcc5522',gold,0);
  if(circuits){
   const r=s===794?lerp(t,i*.43,.4):1;
   if(r)out+=dot(x,y,c,21*r)+(r>.6?text(x,y+9,j+1,'#071826',26):'');
   if(s===809&&!j)out+='<circle cx="'+x+'" cy="'+y+'" r="26" fill="none" stroke="'+mint+'" stroke-width="2.5"/>';
  }
  else if(s>=47)out+=dot(x,y,c,s===47?10*lerp(t,i*.037,.38):10);
 }
 if([201,205,207,222,231,239].includes(s)){
  const end=s===201||s===205?120:s===207?180:630;
  out+=line(90,119,end,119,mint,4)+[90,120,180,240,300,360,420,480,540,600,630].filter(x=>x<=end).map(x=>line(x,111,x,127,mint,3)).join('');
 }
 if(s===550||s===554||s===558){
   const ring=lerp(t,.1,1.5);
   out+=path('M332 199a28 28 0 1 1 56 0a28 28 0 1 1 -56 0',mint,5,'stroke-dasharray="'+(s===550?0:s===554?176*ring:176)+' 180"');
   return out+text(360,403,s===550?'45 גופים זהים':s===554?'מסמנים גוף אחד מתוך 45':'φ₀ = φT / 45',mint,28);
 }
 if(s===253)out+=line(654,49,654,349,mint,4)+[49,79,139,199,259,319,349].map(y=>line(646,y,663,y,mint,4)).join('');
 const caption=circuits?(s===815?'מעגל 1 כבוי':s===794?'מסמנים את השורה הראשונה':s===809?'מאתרים את כל הגופים במעגל הראשון':'15 גופים בכל מעגל'):
  s===213?'1 : 500':s<139?'45 × 25 m':s===139?'45 תאים בשטח שווה':s===151?'25 m²':s===154?'מרחק בין מרכזים שווה לצלע התא':s===163||s===169?'5 m × 5 m':
  s===171?'45 / 5 = 9':s===180?'25 / 5 = 5':s===186?'9 × 5 = 45':s===192?'מרכז התא':s===201?'חצי צלע עד הקיר':s===205?'2.5 m':
  s===207?'5 m':s===222?'כמה מרווחים בין תשעה מרכזים?':s===231?'תשעה מרכזים, שמונה מרווחים':s===253?'2.5 + 4 × 5 + 2.5 = 25 m':
  s===239?'2.5 + 8 × 5 + 2.5 = 45 m':'9 × 5 = 45';
 return out+text(360,403,caption,mint,29);
}
function side(s,t){
 const dark=s===1116;
 if(s===351)return path('M88 372V36H624V372Z',sky)+arrow(352,46,352,357,mint,t)+text(456,212,'6.5 m',mint,34)+text(173,80,'תקרה',sky,26)+text(174,352,'רצפה',sky,26);
 return path('M88 372V36H624V372Z',dark?dim:sky)+line(341,36,341,54,sky)+box(278,54,126,13,gold)+
 (s===365?'':path('M340 68L145 328H534Z',gold,2,'fill-opacity=".18" style="fill:#ffcf73"'))+
 (s>=370||s<336?path('M154 372V328H531V372',pale,7):'')+
 text(50,210,'6.5',sky,26)+(s>=365?text(519,73,'0.35 m',sky,25):'')+(s>=370?text(481,361,'0.85 m',sky,23):'')+
 (s===365?arrow(446,38,446,70,mint,t,0,3):s>=376&&s<493?arrow(205,68,205,327,mint,t)+text(343,216,s===376?'h′':'5.30 m',mint,36):
 arrow(340,81,340,310,gold,t)+text(455,277,[68,284,297].includes(s)?'500 lx':'Φ',gold,33)+(!dark?path('M302 72L88 187L266 325',sky,4,'stroke-dasharray="8 10"'):''))+
 text(360,414,dark?'פחות החזרה אל השולחן':'חתך צד · מידות במטרים',pale,25);
}
function beam(s,t){
 if(s===598)return dot(360,211,sky,147)+dot(360,211,'#152f46',143)+
  path('M215 211a145 42 0 0 0 290 0',sky,3)+path('M215 211a145 42 0 0 1 290 0',sky,3,'stroke-dasharray="8 10"')+
  Array.from({length:12},(_,i)=>vec(360,211,136,i*30,gold,t,i*.14)).join('')+
  dot(360,211,gold,10)+text(360,40,'כדור מלא',pale,28)+text(360,407,'ω = 4π sr',mint,33);
 return dot(360,98,gold,13)+line(82,98,638,98,sky)+path('M135 98A225 225 0 0 0 585 98',sky,4)+
 Array.from({length:11},(_,i)=>vec(360,98,223,-15*(i+1),gold,t,i*.12)).join('')+text(360,61,'φ₀ ≈ 30,525 lm',gold)+text(360,391,s<598?'פיזור אחיד כלפי מטה':s===606?'חצי מהכדור':'ω = 2π sr',mint,31);
}
function sheet(t){
 let out='';
 for(let i=0;i<3;i++){
  const x=18+i*232,k=lerp(t,.9*i,1.15);
  out+=box(x,63,218,280,'#173349',i===0?mint:i===1?gold:sky)+text(x+109,388,['מבט על','חתך צד','לוח תאורה'][i],pale,25);
  let detail='';
  if(i===0){
   detail=box(x+16,151,186,104,'none',mint,0);
   for(let j=0;j<45;j++)detail+=dot(x+27+20.5*(j%9),162+20.5*Math.floor(j/9),gold,3.7);
  }else if(i===1){
   detail=path('M'+(x+21)+' 289V120h176v169Z',pale,3)+line(x+109,120,x+109,142,sky,3)+box(x+78,140,62,8,gold)+
    line(x+40,263,x+178,263,pale,4)+path('M'+(x+51)+' 260l58 -109 58 109',gold,3);
  }else{
   detail=line(x+109,95,x+109,180,sky,4)+box(x+69,116,80,35,'#1e4660',sky,4)+line(x+40,180,x+178,180,sky,4);
   for(const p of [49,109,169])detail+=line(x+p,180,x+p,279,mint,3)+box(x+p-18,205,36,28,'#1e4660',mint,4)+dot(x+p,279,gold,12);
  }
  out+='<g opacity="'+(.35+.65*k)+'">'+detail+'</g>';
 }
 return out;
}
function divide(s,t){
 const split=s===774||s===785||s===787;
 let out=text(360,50,split?'שלושה מעגלים, אחד לכל מופע':'45 גופי תאורה זהים',pale,29);
 for(let j=0;j<45;j++){
  const i=j%3,k=Math.floor(j/3),c=split?[mint,sky,gold][i]:gold;
  out+=dot(80+40*k,114+i*74,c,13*lerp(t,k*.058,.44));
 }
 if(split)for(let i=0;i<3;i++)out+=text(36,122+i*74,'L'+(i+1),[mint,sky,gold][i],23);
 return out+text(360,349,split?(s===774?'45 ÷ 3':s===785?'45 ÷ 3 = ?':'45 ÷ 3 = 15'):s===746?'45 × 250 W':'45 × 250 W = 11,250 W',mint,34)+text(360,405,s===753||split?'11.25 kW':'',pale,28);
}
function currents(s,t){
 const main=s>=914,compare=s===950;
 let out=text(360,45,main?'מזין תלת־מופעי מאוזן':'ענף תאורה אחד',pale,29);
 if(!main){
  out+=text(56,124,'L1',gold,25)+text(55,300,'N',sky,25)+line(89,116,664,116,gold,5)+line(89,291,664,291,sky,5);
  for(const x of [170,290,410,530,650])out+=line(x,116,x,291,mint,4)+dot(x,204,gold,23)+text(x,214,'×','#0e2436',30);
  return out+arrow(111,138,111,270,sky,t,0,4)+text(364,350,'230 V   ·   15 × 250 W',sky,30)+text(360,398,'כל סמל מייצג שלושה גופים במקביל',mint,24);
 }
 for(let i=0;i<3;i++){
  const y=105+87*i,c=[mint,sky,gold][i];
  out+=text(42,y+8,'L'+(i+1),c,24)+flow('M82 '+y+'H412',t,c)+box(412,y-28,284,56,'#173448',c)+text(554,y+9,'15 × 250 W',c,26);
 }
 if(compare)return out+text(360,376,'400 / √3 ≈ 230.94 V',pale,31);
 return out+arrow(175,116,175,180,pale,t,0,4)+text(277,158,'400 V',pale,26)+text(360,376,s===943?'I = 16.91 A':'11,250 W',pale,31);
}
function board(s,t){
 const c=[mint,sky,gold],intro=s===991,main=s===998,bus=s===1005;
 let out=text(112,45,'400 V',sky,26)+line(360,5,360,119,sky)+
   text(578,43,'L1 · L2 · L3 · N · PE',mint,21);
 if(intro)return out+arrow(360,115,360,245,mint,t)+text(360,315,'הזנה תלת־מופעית',mint,31);
 out+=box(256,34,208,60,'#183850',sky)+text(360,75,'3 × 25 A',sky);
 if(main)return out+text(360,224,'מא״ז ראשי תלת־קוטבי',mint,30);
 out+=line(72,119,648,119,pale,4);
 if(bus){
  for(let i=0;i<5;i++){
   const color=[...c,sky,mint][i];
   out+=text(101,181+48*i,['L1','L2','L3','N','PE'][i],color,24)+line(145,171+48*i,145+443*lerp(t,i*.2,.53),171+48*i,color,6);
  }
  return out;
 }
 for(let i=0;i<3;i++){
  const x=133+i*227;
  out+=flow('M'+x+' 119V238',t,c[i])+box(x-74,146,148,54,'#183850',c[i])+text(x,182,'L'+(i+1)+' · 20 A',c[i],26);
  if(s===1011)continue;
  out+=path('M'+(x-41)+' 321V238H'+(x+41)+'V321',c[i],4)+line(x-76,321,x+76,321,sky,3)+text(x-91,328,'N',sky,21)+
    [-41,41].map(d=>dot(x+d,280,c[i],21)+text(x+d,290,'×','#142738')).join('')+
    text(x,371,'15 × 250 W',c[i],25);
  if(s===1019||s===1022||s===1096){
   out+=path('M'+(x+50)+' 254h18v51h-18',mint,3)+line(x+68,280,x+87,280,mint,3)+line(x+87,280,x+87,239,mint,3)+text(x+87,229,'PE',mint,20);
  }
 }
 return out+text(360,417,s===1011?'ענף נפרד לכל מופע':'Cu 2.5 mm²   ·   L · N · PE',mint,23);
}
function roomIndex(s,t){
 const h=lerp(t,0,1.2);
 const w=lerp(t,.3,1.2);
 let out=box(80,74,360,200,'#122c42',sky,0)+text(260,50,'b = 45 m',sky,26)
  +line(80,74,80+360*h,74,sky,7)+line(80,74,80,74+200*w,gold,7)
  +line(440,74,440,74+200*w,gold,7)+text(260,182,'2 × a',gold,31)
  +text(260,224,'a = 25 m',gold,25)
  +line(492,75,688,75,sky,3)+box(555,87,70,10,gold)
  +line(492,274,688,274,pale,4)+arrow(511,98,511,273,mint,t,.6,4)
  +text(607,177,'h′',mint,28)+text(607,215,'5.30 m',mint,26);
 return out+text(260,329,'מבט על',pale,23)+text(590,329,'חתך צד',pale,23)
  +text(360,398,s===388?'שני רוחבים ואורך אחד':s===410?'2 × 25 + 45 = 95 m':s===420?'6 × 5.30 = 31.80 m':'95 ÷ 31.80 ≈ 2.9874',mint,29);
}
function totalFlux(s,t){
 const values=s>=510;
 const numerator=values?['500','25','45','100']:['E','a','b','100'];
 const denominator=s>=534?['0.65','63']:['k','η%'];
 let out=text(360,47,'הארה כפול שטח, עם ניצולת באחוזים',pale,26)+text(58,198,'φT =',pale,30)
  +line(113,186,678,186,pale,4);
 for(const [j,terms] of [numerator,denominator].entries()){
  const y=j?261:111;
  for(const [i,value] of terms.entries()){
   const x=396+(i-(terms.length-1)/2)*140;
   const percent=j===0?i===3:i===1;
   const color=percent?gold:j?mint:sky;
   const delay=s===510&&!j?i*.85:s===534&&j?i*1.6:0;
   const done=lerp(t,delay,.48);
   out+=(i?text(x-70,y+10,'×',pale,28):'')+
     box(x-47,y-35,94,70,'#16344b',color)+
     '<g opacity="'+(.1+.9*done)+'">'+text(x,y+11,value,color,31)+'</g>';
  }
 }
 return out+text(360,355,s===493?'מחפשים את השטף הכולל של כל הגופים':s===510?'500 × 25 × 45 = 562,500 lm':s===518?'63% = 63 / 100':'(500 × 25 × 45 × 100) ÷ (0.65 × 63)',gold,28);
}
export function draw(s,t,images){
 if(s===0)return lens(images[0],670,682,[12,27,652,143],marks(s)[0][1]);
 if(s===22||s===90||s===1139)return sheet(t);
 if(s===109||s===276){
  const crop=s===109?[23,169,620,74]:[11,240,637,35];
  const top=s===109?161:196;
  return lens(images[0],670,682,crop,marks(s)[0][1])+box(0,0,720,top,'#132e46','none',0)+box(0,430-top,720,top,'#132e46','none',0)+
   text(360,94,s===109?'סעיף א׳ · מיקום גופי התאורה':'סעיף ב׳ · עוצמת האור',gold,30)+
   text(360,361,s===109?'מרחק בין מרכזים ומרחק מהקירות':'חלוקת אור בחצי הכדור התחתון',mint,26);
 }
 if(s===68||s===70||s===284||s===297||s===308)return side(s,t);
 if(s===317||s===326){
  const power=s===326;
  const rays=Array.from({length:7},(_,i)=>vec(360,137,180,-30-i*20,i===2&&!power?mint:gold,t,.14*i)).join('');
  return box(288,109,144,24,gold)+rays+(power?arrow(360,12,360,101,sky,t)+text(436,72,'P [W]',sky,27):
   text(360,67,'עוצמת האור בכיוון מסוים',mint,29)+text(527,275,'I [cd]',mint,27))+
   text(360,389,power?'הספק חשמלי בכניסה לגוף':'1 cd = 1 lm / sr',pale,28);
 }
 if(s<276||s>=794&&s<=815||s===1087||s===550||s===554||s===558)return layout(s,t);
 if(s>=433&&s<=466||s===1054||s===1088)return lens(images[0],670,682,[2,448,654,231],s===433?'':table(s))+box(0,0,720,91,'#081725','none',0)+text(360,58,s>=466?'Rₖ ≈ 3    ·    η = 63%':'תקרה 50%   ·   קירות 30%',gold,35);
 if(s>=577&&s<657||s===1091)return beam(s,t);
 if(s>=493&&s<577){
  if(s<542)return totalFlux(s,t);
  const data=[['E × A','562,500 lm',562500,sky],['φT','1,373,626 lm',1373626,gold]];
  if(s===563)data.push(['φ₀','30,525 lm',30525,mint]);
  return bars(data,t,1373626);
 }
 if(s>=388&&s<=427)return roomIndex(s,t);
 if(s<577||s>=1105)return side(s,t);
 if(s===657||s===670||s===680)return lens(images[0],670,682,[6,259,635,136],marks(s)[0][1])+
  box(0,0,720,143,'#132e46','none',0)+box(0,300,720,130,'#132e46','none',0)+
  text(360,88,'סעיף ג׳ · הספק ולוח תאורה',gold,31)+text(360,375,s===657?'הספק כולל, מבטח ראשי ומעגל סופי':s===670?'מקדם הספק והזנה תלת־מופעית':'מעגלים חד־מופעיים ומוליכי נחושת',mint,27);
 if(s===686||s===693||s===700||s===704)return box(276,140,168,31,gold)+arrow(360,52,360,124,sky,t)+text(287,89,'P',sky,29)+
   [222,360,498].map(x=>arrow(360,177,x,293,gold,t,.3,4)).join('')+text(360,338,'φ₀ ≈ 30,525 lm',gold,29)+text(360,391,'ηE = 122 lm/W',mint,29);
 if(s<746)return bars([['LED','250 W',250,mint],['φ₀ / ηE','250.2 W',250.2,gold],['LED','300 W',300,sky]],t,300);
 if(s===760||s===769)return text(360,68,'שטח בית המלאכה',sky)+text(360,191,'1125 m² > 40 m²',gold,52)+text(360,321,s===760?'תקנה 13 · מעגלים למאור':'לפחות שני מעגלי מאור',mint,38);
 if(s===746||s===751||s===753||s===774||s===785||s===787)return divide(s,t);
 if(s===1044)return layout(261,t);
 if(s===1064)return text(360,55,'אותו הספק כולל',gold)+[3,9].map((k,i)=>text(360,112+i*156,i?'חלופת המאגר':'דרך המרצה',sky,27)+Array.from({length:k},(_,j)=>box(62+j*600/k,136+i*156,600/k-6,47,[mint,sky,gold][j%3])).join('')+text(360,221+i*156,k+' × '+45/k+' × 250 W = 11.25 kW',pale,28)).join('');
 if(s===877||s===974)return text(360,48,'טבלה 90.3 · נחושת',gold)+['ממ״ר','חד־מופעי','תלת־מופעי'].map((label,i)=>text(135+220*i,116,label,sky)).join('')+[[1.5,22,19],[2.5,30,27],[4,40,36]].map((r,j)=>r.map((v,i)=>box(43+220*i,140+j*87,184,71,j===1&&(i===0||i===(s===877?1:2))?'#16645a':'#152f46')+text(135+220*i,189+j*87,v+(i?' A':''))).join('')).join('');
 if(s===826||s===834||s===841||s===847||s===914||s===929||s===936||s===943||s===950)return currents(s,t);
 if(s>=850&&s<914||s>=968&&s<991){
 const main=s>=968;
 return bars([['Ib',main?'16.91 A':'16.98 A',main?16.91:16.98,sky],['In',main?'25 A':'20 A',main?25:20,gold],['I′z',s===968||s<877?'?':main?'27 A':'30 A',s===968||s<877?0:main?27:30,mint]],t,30);
 }
 return board(s,t);
}
