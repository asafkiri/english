// The common board uses local media time, including when the user seeks.
import {mint,sky,gold,pale,pink,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight} from './board.mjs';
import {currentScene} from './road-current.mjs';
import {pairScene} from './road-pairs.mjs';
const caption=(x,y,s,c=pale,n=28)=>text(x,y,s,c,n);
const heading=s=>caption(360,42,s,pale,32);
const note=(s,c=mint)=>box(24,349,672,67,'#122e45',c)+caption(360,393,s,c,29);
const fade=(t,start,s)=>'<g opacity="'+lerp(t,start,.48)+'">'+s+'</g>';
const rail='#1a3b54',dark='#0b2235';

function protection(id,t){
 const second=['i2','i2-val'].includes(id), final=['pass','compare','back-ib'].includes(id);
 const val=final?24.57:18.2,known=['iz-val','pass'].includes(id);
 const specs=[['Ib','עבודה','3.29 A',sky],['In','מא״ז',id==='protection'?'?':'6 A',gold],['Iz′','כבל',known?val+' A':'?',mint]];
 let out=heading('מהפנסים אל המבטח והכבל');
 specs.forEach(([symbol,meaning,value,c],j)=>{
  const x=114+246*j;
  out+=box(x-89,82,178,167,dark,c)+caption(x,124,meaning,c,29)+caption(x,169,symbol,pale,31);
  out+=fade(t,j*.33,caption(x,220,value,c,34));
  if(j)out+=fade(t,j*.24,caption(x-123,177,'≤',gold,40));
 });
 if(second)return out+caption(360,309,'I₂ = 1.45 × In',gold,34)+note(id==='i2-val'?'1.45 × 6 = 8.70 A':'I₂ ≤ 1.45 × Iz′');
 if(known)return out+caption(360,312,'8.70 A ≤ '+(final?'35.63':'26.39')+' A',sky,33)+note('שני תנאי ההעמסה מתקיימים');
 return out+caption(360,310,id==='protection'?'איזה דירוג מתאים לזרם הזה?':'3.29 A ≤ 6 A',gold,30)+note(final?'נוודא את החתך של 2.5 ממ״ר':'בחירה לדוגמה לפי זרם העבודה');
}

function conduit(id,t){
 const info=['soil','soil-ref'].includes(id);
 let out=heading('כבל רב־גידי בצינור באדמה')+box(18,100,684,225,'#574332','none',5)+line(18,99,702,99,'#90c194',6);
 for(let j=0;j<17;j++)out+=path('M'+(26+j*41)+' 98l-5 -10m5 10l9 -15','#90c194',3);
 out+=dot(360,212,dim,102)+dot(360,212,dark,88)+dot(360,212,'#354660',73);
 [gold,sky,pink,mint,pale].forEach((c,i)=>{
  const w=i*2*Math.PI/5-1.57,x=360+43*Math.cos(w),y=212+43*Math.sin(w);
  out+=dot(x,y,c,19)+dot(x,y,'#9c522c',12);
 });
 for(let n of [-1,1])for(let j=0;j<3;j++){
  const k=(t*.48+j/3)%1;
  out+='<g opacity="'+(1-.78*k)+'">'+path('M'+(360+n*(117+78*k))+' 169q'+(n*20)+' 40 0 82',gold,3)+'</g>';
 }
 return out+caption(126,173,'קרקע',pale)+caption(126,219,'40°C',gold,36)+caption(592,173,'בידוד',pale)+caption(592,219,'90°C',sky,36)+note(info?'2.5 K·m/W   ·   ערך ייחוס':id==='heat'?'קרקע חמה מקשה על פינוי החום':'שיטה ל׳   ·   טבלה 90.6');
}
function lookup(id,t){
 const temp=id.startsWith('temp'),second=id==='table25';
 const cells=temp?[['קרקע','בידוד 70°C','בידוד 90°C'],['35°C','0.94','0.96'],['40°C','0.87','0.91']]:
  [['חתך','חד־מופעי','תלת־מופעי'],['1.5 mm²','24 A','20 A'],['2.5 mm²','32 A','27 A']];
 const target=temp||second?2:1,select=id!=='table'&&id!=='temp-table';
 let out=heading(temp?'טבלה 2 · מקדם טמפרטורה':'טבלה 90.6 · נחושת');
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  const x=582-222*i,y=78+82*j,f=select&&i===2&&j===target;
  const c=f?gold:i===2?mint:select&&j===target?sky:pale;
  out+=box(x-108,y,216,76,j?dark:rail,i===2?mint:select&&j===target?sky:'none',6);
  if(f)out+=fade(t,.42,box(x-104,y+4,208,68,'#51412a',gold,5));
  out+=caption(x,y+49,cells[j][i],c,f?36:28);
 }
 if(select)out+=line(636,78+target*82+65,636-552*lerp(t,.05,1.2),78+target*82+65,gold,3);
 return out+note(select?temp?'C = 0.91':second?'Iz = 27 A':'Iz = 20 A':temp?'עמ׳ 381 · בוחרים בידוד של 90 מעלות':'עמ׳ 394 · עמודת מעגל תלת־מופעי');
}
function factor(id,t){
 const back=['divide','divide-law','divide-key','threshold'].includes(id);
 const final=id==='correct25',c=back?gold:mint,from=back?'6 A':final?'27 A':id==='factor'?'Iz':'20 A';
 const to=back?(id==='threshold'?'6.593 A':'?'):final?'24.57 A':id==='factor'?'Iz′':'18.2 A';
 let out=heading(back?'איזה ערך נחפש בטבלה?':'כמה מותר אחרי התיקון?');
 for (let j=0;j<2;j++){
  const x=140+440*j;
  out+=caption(x,119,(j===0)===back?'בתנאי הקרקע':'בטבלה',sky)+box(x-108,144,216,102,rail,sky)+fade(t,j?1.05:0,caption(x,210,j?to:from,j?mint:pale,36));
 }
 return out+arrow(260,195,460,195,c,t)+caption(360,164,back?'÷ 0.91':'× 0.91',c,32)+caption(360,303,back?'Iz ≥ In ÷ C':'Iz′ = Iz × C',pale,33)+note(back?'מחלקים כדי לקרוא מהטבלה':'כופלים כדי לחזור לתנאי ההתקנה');
}
function road(id,t){
 const classroom=id==='class',all=['worst','sufficient','total'].includes(id);
 let out=heading(classroom?'שיעור 6 · הזנה ללוח אחד':all?'בדיקה מחמירה · כל העומס בקצה':'הזנה לפנסים לאורך הדרך');
 out+=box(13,165,85,105,rail,sky)+caption(55,228,'לוח',sky,29);
 if(classroom)out+=flow('M98 217H579',t,mint)+box(580,151,123,132,rail,gold)+caption(641,207,'לוח',gold)+caption(641,242,'בקצה',gold);
 else for(let i=1;i<=20;i++){
  const x=98+29*i;
  out+=line(x-29,217,x,217,all?pink:mint,all?10:2+(20-i)*.45);
  const where=all?x+(678-x)*lerp(t,0,id==='worst'?2:.01):x;
  out+=line(where,217,where,154,gold,3)+dot(where,154,gold,8);
  if(!all&&[1,5,10,15,20].includes(i))out+=caption(x,123,i,gold,24);
 }
 const end=classroom?579:678;
 out+=line(98,283,end,283,dim,3)+line(98,268,98,297,dim,3)+line(end,268,end,297,dim,3);
 if(all)out+=fade(t,id==='worst'?1.8:0,caption(550,112,'20 × 100 W',gold,28));
 return out+caption(360,324,classroom?'115 m':'300 m',sky,32)+note(classroom?'אותו זרם לכל אורך הכבל':all?'כל 2,000 הוואט בקצה':'הזרם מתפצל בדרך אל הפנסים');
}
function knapp(id,t){
 const zero=['no-x','root'].includes(id);
 const split=zero?['√3','× I ×','( R × cos φ','+ 0 × sin φ )']:['√3','× I ×','( R × cos φ','+ X × sin φ )'];
 let out=heading('קנאפ · מפל מתח שלוב')+caption(360,105,'ΔU',mint,36);
 split.forEach((s,i)=>{
  const x=[72,166,340,570][i],w=[80,94,224,224][i];
  const c=i===0&&zero?gold:i===3&&zero?pink:i<2?sky:mint;
  out+=box(x-w/2,152,w,92,rail,c)+caption(x,209,s,c,29);
  if(i===3&&zero)out+=line(474,226,474+188*lerp(t,.15),173,pink,5);
 });
 return out+caption(360,309,zero?'X = 0 Ω':'R, X   ·   Ω',gold,32)+note(zero?'ΔU = √3 × I × R × cos φ':'שורש שלוש מכפיל את כל הסוגריים',zero?gold:mint);
}
function currentCheck(id,t){
 if(id==='warning')return bars([['פאזה עמוסה','3.29 A',3.295,sky],['קירוב מאוזן','3.138 A',3.138,gold],['רכיב פעיל','2.887 A',2.887,mint]],t,3.5);
 if(id.startsWith('balanced'))return heading('זרם קו בקירוב מאוזן')+box(35,75,650,161,rail,sky)+caption(360,128,'2,000 W',sky,34)+line(124,151,596,151,pale,3)+caption(360,203,'√3 × 400 × 0.92',gold,36)+fade(t,.28,caption(360,295,'2,000 ÷ (√3 × 400 × 0.92)',pale,32))+note(id==='balanced-val'?'I ≈ 3.138 A':'כל המכנה בסוגריים');
 const k=lerp(t,.12,1.7);
 let out=heading('כופלים את הזרם במקדם ההספק');
 for(let i=0;i<2;i++){
  const y=113+133*i;
  out+=caption(360,y,i?'2.886751 × 1':'3.137773 × 0.92',i?sky:gold,32);
  out+=box(85,y+23,550,28,rail)+box(85,y+23,550*(i?.92:1-.08*k),28,i?sky:gold);
 }
 return out+line(591,132,591,314,pale,2,'stroke-dasharray="6 7"')+note('I × cos φ ≈ 2.887 A');
}
function checkDrop(id,t){
 if(id==='pct'||id==='limit')return heading('מפל המתח המותר')+caption(360,125,'400 V',sky,40)+box(45,166,630,50,rail)+box(45,166,617.4,50,mint)+box(662.4,166,12.6,50,gold)+arrow(570,284,665,223,gold,t)+caption(519,309,'2%',gold,34)+note(id==='limit'?'400 × 2 ÷ 100 = 8 V':'100% = 400 V');
 const stage=id.endsWith('4')?2:id.endsWith('25')?1:0;
 if(id.startsWith('w')){
  let out=heading('כל העומס בקצה · תקרת המפל 2%');
  for(let i=0;i<3;i++){
   let x=205,y=108+91*i,c=i===2?mint:pink;
   out+=caption(102,y+10,['1.5','2.5','4'][i]+' mm²',pale,27)+box(x,y-20,448,40,rail);
   if(i<=stage)out+=box(x,y-20,99*[4.31,2.59,1.62][i]*(i===stage?lerp(t,0,.9):1),40,c)+caption(277,y+10,['4.31%','2.59%','1.62%'][i],dark,26);
  }
  return out+line(403,67,403,329,gold,3,'stroke-dasharray="6 5"')+note(stage===2?'עובר בהחמרה':'חורג בהחמרה',stage===2?mint:pink);
 }
 const r=[40,52,65][stage],v=id.startsWith('v');
 return heading('התנגדות מוליך נחושת')+box(68,122,486,2*r,'#be713e')+dot(554,122+r,pale,r+6)+dot(554,122+r,'#ec9c56',r)+
 line(68,86,554,86,sky,3)+caption(310,77,'300 m',sky)+flow('M100 '+(122+r)+'h348',t,gold)+
 caption(360,303,id==='resist'||id==='rho'?'ρ = 1/58 Ω·mm²/m':['1.5 mm²','2.5 mm²','4 mm²'][stage],gold,33)+
 note(id==='resist'||id==='rho'?'R = ρ × L ÷ A':v?['17.241 V','10.345 V','6.466 V'][stage]:['3.4483 Ω','2.0690 Ω','1.2931 Ω'][stage]);
}
export function cableScene(id,t,images,size){
 if(id==='ask-b'||id==='missing')return lens(images[0],...size,id==='ask-b'?[0,252,700,186]:[2,55,695,156],cableMark(id));
 const early=currentScene(id,t);
 if(early)return early;
 const pair=pairScene(id,t);
 if(pair)return pair;
 if(['protection','in','regulation','range','i2','i2-val','iz-val','pass','compare','back-ib'].includes(id))return protection(id,t);
 if(['heat','thermal','soil','soil-ref'].includes(id))return conduit(id,t);
 if(['temp-table','temp-cell','table','iz','iz-compare','table25'].includes(id))return lookup(id,t);
 if(['factor','divide','divide-law','divide-key','threshold','correct','apply','correct25'].includes(id))return factor(id,t);
 if(['length','length-total','class','branches','worst','sufficient','total'].includes(id))return road(id,t);
 if(['knapp','knapp-i','knapp-rx','no-x','root'].includes(id))return knapp(id,t);
 if(['balanced','balanced-val','cos-product','cos-equal','cos-condition','warning'].includes(id))return currentCheck(id,t);
 if(id==='answer-b')return bars([['1.5 mm²','2.91%',2.91,pink],['2.5 mm²','1.75%',1.75,mint],['גבול','2%',2,gold]],t,3);
 return checkDrop(id,t);
}
export function cableMark(id){
 if(['missing','led','driver','lamp','assume','iph','i-lamp','lamp-key','close-key'].includes(id))return highlight([8,86,670,29]);
 if(['heat','temp-table','temp-cell','soil','soil-ref','factor'].includes(id))return highlight([13,294,655,55]);
 if(['knapp','no-x','root','resist','rho','r15'].includes(id))return highlight([0,256,663,39]);
 if(['table','thermal','table25','iz','counts','cycle','unbalanced','phase-data','split'].includes(id))return highlight([46,396,621,32]);
 if(['pct','limit','budget','drop','choose','phase-percent'].includes(id))return highlight([102,322,320,29]);
 return highlight([5,258,660,167]);
}
