import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,vec,bars,ground} from './board.mjs';
import {reading,excerpt} from './coil-paper.mjs';
import {faultScene} from './coil-fault.mjs?v=coilb2';
import rows from './times2.mjs?v=coilb2';
export {marks,sizes} from './coil-paper.mjs';
export {rows};
export const originalLines=new Set([0,7,8,15,25,30,34,39,60,67,73]);
// Only adjust spacing or line breaks. The source and substitutions stay in the bank.
export function layoutLine(line,index){
 if(index===17)return line.replace(/\\times/g,'\\!\\times\\!');
 if([50,64,71,82].includes(index))return line.replace('\\approx','\\\\\\approx ').replace(/^([^=]+)=/,'$1\\\\=');
 return line;
}
export const sections=[[0,'פתיחה'],[184,'א׳'],[390,'ב׳'],[662,'ג׳'],[894,'ד׳'],[999,'סיכום']];

// Draw successive components by cue, not by adding elapsed time to an ID.
// A paused frame finishes only the component being described.
function network(s,t,src){
 const data=s>=87&&s<=107;
 let out='';
 if(s===64)out=excerpt(src,[761,173,900,64],s);
 if(s===87||s===92||s===94||s===241)out=excerpt(src,[28,100,609,68],s);
 if(s===98||s===104||s===107||s===149)out=excerpt(src,[382,345,815,73],s);
 if(s===114||s===121||s===76)return excerpt(src,[312,869,945,365],s,12)
  +text(360,369,s===114?'A ⟶ B   ·   Lᴀʙ   [km]':s===121?'N ⟶ E   ·   Lₚ   [H]':'הסליל מחובר בענף נפרד מהקו',gold,36);
 out+=path('M26 131V203 M26 167H78 M214 167H250',dim)+[123,169].map(x=>
  `<circle cx="${x}" cy="167" r="46" fill="none" stroke="${pale}" stroke-width="5"/>`).join('')
  +path('M169 139V167L147 187 M169 167L191 187',pale,4);
 if(s>=33)out+=line(250,128,250,206,sky)+text(250,246,'A',sky,34);
 if(s>=35)out+=line(250,167,s===949?474:250+391*(s===35?lerp(t,0,2.4):1),167,pale);
 if(s>=38)out+=line(641,128,641,206,sky)+text(641,246,'B',sky,34);
 if(s>=38&&s<184)out+=arrow(641,167,704,167,pale);
 if(s>=40)out+=path('M270 183l22 -32m-6 32l22 -32m-6 32l22 -32',s===40?gold:pale,5);
 if(s>=49)out+=dot(169,167,gold)+text(114,255,'N',gold);
 if(s>=54)out+=path('M169 167V249M169 347V377',gold)+ground(169,377)+text(108,395,'E',sky);
 if(s>=64)out+=path('M169 249'+'c42 0 42 24.5 0 24.5'.repeat(4),gold,6)+text(105,312,'Lₚ',gold);
 if(s<87)return out+text(464,357,s<33?'שנאי':s<40?'קו הזנה':s<49?'שלושה מופעים':s<54?'נקודת הכוכב':s<64?'חיבור לאדמה':'סליל כיבוי',mint,34);
 if(data||s===149||s===241){
  const values={87:'160 / 24 kV',92:'45 MVA',94:'50 Hz',98:'R₀ = 0.2 Ω/km',104:'X₀ = 0.1 Ω/km',107:'C₀ = 0.2 μF/km',149:'R₀  ,  X₀',241:'U = 24 kV'};
  return out+text(458,321,values[s],mint,40)+text(458,390,s===241?'מתח שלוב בצד הקו':s===149?'מזניחים במודל':s<98?'נתוני השנאי':'נתונים לקילומטר',pale,30);
 }
 if(s===133)return out+text(461,300,'ערכים יעילים',sky,34)+text(461,376,'RMS',mint,39);
 // Model one phase of a cable as distributed capacitance to earth.
 const short=s===949;
 if(short)out+=line(525,167,641,167,dim,5)+dot(525,167,dim)+line(474,167,517,129,pink,5)+dot(474,167,gold);
 for(let i=0;i<4;i++){
  const x=[349,426,543,605][i], connected=!short||i<2;
  const a=connected?(s===236?lerp(t,i*.68,.38):1):.28;
  const charge=12+11*Math.sin(t*2.6);
  out+='<g opacity="'+a+'">'+path('M'+x+' 167V273m-24 0h48m-48 24h48m-24 0V377',sky,4)
   +ground(x,377)+dot(x,167,sky,6)
   +(connected?flow('M'+x+' 174V267',1.7*Math.sin(t*2.6))
     +box(x-23,273-charge,46,charge,mint,'none',1):'')+'</g>';
 }
 const label=s===236?'C = C₀ × Lᴀʙ':s===941?'Lᴀʙ':short?'הקיבול הכולל קטן':s===999?'750 kvar':s>=361?'20.72 km':'קו פתוח בקצה';
 return out+text(444,95,label,gold,35);
}

function angles(s,t,src){
 if(s===170)return text(360,66,'הגדרות המחשבון',gold,34)+['CMPLX','DEG'].map((k,i)=>
  box(56+322*i,118,286,105,'#112b42',mint)+text(199+322*i,188,k,mint,41)
  +text(199+322*i,286,i?'מעלות':'מרוכבים',pale,34)).join('')+text(360,390,'שומרים את התוצאה המלאה',sky,31);
 const phases=[[160,'R',90,mint,350,431],[162,'S',-30,sky,795,398],[164,'T',-150,gold,1208,436]];
 // Keep each sine expression at a readable scale before drawing its vector.
 if(s===155)return excerpt(src,[117,171,645,62],s,5,686)
  +phases.map((p,i)=>excerpt(src,[p[4],247,p[5],88],s,82+i*115,p[5]*1.2)).join('');
 const current=phases.find(p=>p[0]===s);
 let out=excerpt(src,[current[4],247,current[5],88],s,5,476);
 out+=line(86,281,634,281,dim,3)+dot(360,281,pale,5);
 for(const [id,name,a,c] of phases){
  if(id>s)continue;
  out+=vec(360,281,118,a,c,s===id?t:60)+text(id===160?444:id===162?526:188,id===160?178:391,name+'  '+a+'°',c,32);
 }
 return out;
}

function charging(s,t,src){
 // The original givens remain accessible on the calculation board.
 const printed=s===314?[430,101,207,66]:s===322?[27,100,158,69]:s===328?[904,345,292,72]:null;
 if(printed)return excerpt(src,printed,s,16,372)+text(360,273,s===314?'U = 24,000 V':s===322?'f = 50 Hz':'μF ⟶ F',gold,45)
   +text(360,379,s===314?'הנתון הוא מתח שלוב':s===322?'תדירות זוויתית':'המרה אחת בלבד',pale,34);
 const length=s>=297, done=s>=361;
 const unknown=length?'Lᴀʙ':'Iᴄ';
 const value=length?(done?'20.7233 km':'?'):(s>=287?'18.0422 A':'?');
 let out=text(360,56,length?'מהזרם לאורך הקו':'מההספק לזרם הטעינה',gold,35)
  +line(93,175,627,175,sky,5)+dot(93,175,mint)+dot(627,175,mint)
  +text(93,146,'A',sky)+text(627,146,'B',sky)
  +text(360,138,unknown+' = '+value,done||s===287?mint:pale,39);
 for(let i=0;i<4;i++){
  const x=159+i*134;
  out+=path('M'+x+' 175v69m-26 0h52m-52 21h52m-26 0v47',sky,4)+ground(x,312)
   +dot(x,175,sky,6)+flow('M'+x+' 181V238',Math.sin(t*2.6)*1.5);
 }
 out+=flow('M93 175H561',Math.sin(t*2.6)*1.5);
 const footer=s===248?'750 kvar   ·   24 kV':s===268?'750 000 var   ·   24 000 V':s<297?'U = 24,000 V':s===340?'Iᴄ ≈ 18.0422 A':s===346?'C₀ = 0.2 μF/km   ·   f = 50 Hz':s===368?'C = C₀ × Lᴀʙ':s===375?'C ≈ 4.14466 μF':s===384?'Lᴀʙ ≈ 20.72 km':'C₀ = 0.2 μF/km';
 return out+text(360,404,footer,gold,33);
}

function tradeoffs(s,t,src){
 if(s===941||s===949)return network(s,t,src);
 if(s===957)return bars([['R, S   ·   N','13.86 kV',13.86,sky],['R, S   ·   E','24 kV',24,gold],['T   ·   E','0 V',0,pink]],t,24);
 if(s===919){
  const wave=(a,c)=>path(Array.from({length:151},(_,i)=>(i?'L':'M')+(58+i*4)+' '+(217-a*Math.sin(i*Math.PI/75))).join(''),c);
  return line(48,217,677,217,dim,3)+wave(142,dim)+wave(14.2,mint)
   +text(360,47,'מעבר הזרם באפס',mint,32)+dot(58+600*(t%4/4),217-14.2*Math.sin(t*Math.PI/2),gold,10)
   +text(360,407,'54.13 A  ⟶  5.41 A',pale,33);
 }
 if(s===930)return text(360,48,'איזה קו תקול?',pale,36)+line(87,94,87,368,sky,6)
  +[0,1,2].map(i=>{
    const y=130+100*i;
    return line(87,y,587,y,dim,6)+dot(87,y,sky)+text(637,y+10,['1','2','3'][i],pale)
     +(i===1?flow('M87 230H456V281',t,pink)+ground(456,281)+text(331,214,'5.41 A',pink):'');
   }).join('');
 if(s===907)return bars([['לפני קיזוז','54.13 A',54.13,sky],['אחרי קיזוז','5.41 A',5.41,mint]],t,55);
 const benefits=s===979||s===1028;
 const top=benefits?'יתרונות':'חסרונות';
 const labels=s===1028?['הקטנת זרם התקלה וכיבוי קשת','קושי באיתור, כוונון ובידוד']:benefits?['הקטנת זרם התקלה','סיוע בכיבוי קשת חולפת']:['איתור התקלה','כוונון הסליל','בידוד למתח מוגדל'];
 return text(360,52,s===1028?'יתרונות וחסרונות':top,gold,36)+labels.map((v,i)=>{
  const y=91+i*105,c=(s===1028?i===0:benefits)?mint:sky;
  return box(36,y,648,87,'#132d43',c)+text(360,y+56,v,c,31);
 }).join('');
}
export function draw(s,t,images){
 const src=images[0];
 if(s<26||s>=184&&s<217||s>=390&&s<403||s===662||s===668||s===894||s===899)return reading(s,t,src);
 if(s>=155&&s<184)return angles(s,t,src);
 if(s<248||s===999||s===1005)return network(s,t,src);
 if(s<390)return charging(s,t,src);
 if(s===672)return line(360,32,360,402,dim,3)+text(180,71,'kV',mint,37)+text(540,71,'A',gold,37)
  +vec(80,306,193,60,mint,t)+vec(80,306,193,0,sky,t,.5)+vec(540,235,134,120,mint,t,1)+vec(540,235,147,-60,gold,t,1.4);
 if(s<894)return faultScene(s,t);
 if(s===1010||s===1033)return faultScene(416,t);
 if(s===1014)return faultScene(550,t);
 if(s===1018||s===1049)return faultScene(648,t);
 if(s===1021)return faultScene(876,t);
 return tradeoffs(s,t,src);
}
