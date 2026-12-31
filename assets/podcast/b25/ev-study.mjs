import {arrow,box,dot,gold,lerp,line,mint,pale,path,sky,text} from './board.mjs';

function charging(t,share){
 const fill=share?1:lerp(t,0,1.6);
 let s=box(51,91,143,220,'#173956',sky,22)+box(74,118,96,65,'#091827')
  +path('M130 129l-21 25h26l-18 18',gold,7)
  +path('M194 146h19v120q0 24-25 24h-38v-46',sky,8)
  +dot(150,235,pale,11)+line(32,315,216,315,sky,7)
  +text(126,363,'עמדת טעינה',sky,28)
  +text(469,68,'המעגל הסופי של העמדה',pale,31)
  +text(469,135,'22 kW',gold,49)
  +box(259,162,420,34)+box(259,162,420*fill,34,gold);
 if(share){
  s+=text(469,264,'תרומת העמדה לביקוש בבית',pale,30)
   +text(469,323,'22 × 0.2 = 4.4 kW',mint,39)
   +box(259,349,420,34)+box(259,349,84*lerp(t,0,1.4),34,mint);
  for(let i=1;i<5;i++)for(const y of [162,349])s+=line(259+84*i,y,259+84*i,y+34,'#091827',4);
 }
 return s;
}

function installation(t){
 let s=text(360,49,'שיטה ל׳  ·  כבל רב־גידי בצינור באדמה',pale,34)
  +box(18,96,684,314,'#352c2b')+line(18,96,702,96,gold,4);
 for(let i=0;i<18;i++)s+=line(38+i*37,99,26+i*37,114,'#906f53',3);
 s+=dot(198,257,sky,129)+dot(198,257,'#091827',114)+dot(198,257,'#49637a',95);
 for(let i=0;i<5;i++){
  const a=2*Math.PI*i/5,x=198+54*Math.sin(a),y=257-54*Math.cos(a);
  s+=dot(x,y,pale,28)+dot(x,y,'#c66f39',18)+dot(x-3,y-3,'#ffa96a',11);
 }
 return s+text(518,172,'גידי נחושת',gold,32)+arrow(402,165,258,235,gold,t,0,4)
  +text(518,233,'XLPE  ·  90 °C',pale,33)+arrow(518,255,518,306,sky,t,.8)
  +box(369,321,298,65,'#123e42',mint)+text(518,365,'טבלה 90.6',mint,35);
}

function correction(t,temp){
 const color=temp?gold:sky;
 return text(360,49,temp?'טבלה 2  ·  טמפרטורת הקרקע':'טבלה 3  ·  התנגדות תרמית סגולית',pale,34)
  +box(348,91,349,126,'#17354e',color)
  +text(522,138,temp?'טמפרטורת הקרקע':'נתון הקרקע',pale,31)
  +text(522,193,temp?'40 °C':'2.5 K·m/W',color,41)
  +box(23,91,281,126,'#17354e',sky)
  +text(163,138,temp?'בידוד הכבל':'שיטת ההתקנה',pale,30)
  +text(163,193,temp?'XLPE  ·  90 °C':'צינור באדמה',sky,33)
  +arrow(523,229,449,286,color,t,0)+arrow(163,229,255,286,sky,t,.4)
  +box(189,299,342,100,'#123e42',mint)
  +text(360,365,temp?'C₂ = 0.91':'C₃ = 1',mint,49);
}

function rating(t,id){
 const ten=id==='ten',correct=ten||id==='soilSix';
 let s=text(360,46,'טבלה 90.6  ·  נחושת  ·  תלת־מופעי',pale,33)
  +box(28,72,664,66,'#17354e')+text(548,116,'זרם דרוש בטבלה',sky,30)
  +text(216,117,'I<tspan dy="8" font-size="25">z</tspan><tspan dy="-8"> ≥ 43.96 A</tspan>',gold,37)
  +text(523,184,'שטח חתך',pale,30)+text(195,184,'זרם טבלאי',pale,30);
 const row=(y,area,value,active)=>{
  const c=active?mint:sky;
  return box(28,y,664,61,active?'#123e42':'#17354e')
   +text(523,y+43,area+' mm²',c,35)+arrow(405,y+30,312,y+30,c,active?t:60,0,5)
   +text(195,y+43,value+' A',c,35);
 };
 if(id!=='table')s+=row(200,6,43,!ten);
 if(ten)s+=row(271,10,57,true);
 if(correct)s+=text(360,397,(ten?'57':'43')+' × 0.91 × 1',gold,41);
 return s;
}

const consumers=[
 ['other','דוד','1 × 3 × 1',3],
 ['oven','תנור','1 × 3 × 1',3],
 ['wash','מכונת כביסה','1 × 2 × 1',2],
 ['air','מזגן','1 × 5 × 1',5],
 ['ev','עמדת טעינה','1 × 22 × 0.2',4.4],
 ['last','בתי תקע','15 × 2.5 × 0.1',3.75],
 ['light','תאורה','10 × 0.2 × 1',2]
];
function demand(t,id){
 const sum=id==='sum',n=sum?consumers.length:consumers.findIndex(([key])=>key===id);
 let s=text(573,35,'צרכן',sky,28)+text(303,35,'כמות × הספק × מקדם',sky,27)+text(79,35,'kW',sky,29);
 consumers.forEach(([,name,formula,value],i)=>{
  const y=47+45*i,active=i===n,c=active?gold:pale;
  s+=box(16,y,688,42,active?'#443925':i%2?'#152f46':'#10273c','none',6)
   +text(573,y+31,name,i<=n?c:sky,28);
  if(i<=n)s+=text(303,y+31,formula,c,29)+text(79,y+31,value,active?gold:mint,30)
   +box(25,y+38,108*value/5*(active?lerp(t,0,.85):1),4,active?gold:mint);
 });
 if(sum)s+=box(16,370,688,55,'#123e42',mint)+text(507,408,'סך הביקוש בבית',pale,31)
  +text(175,408,'23.15 kW',mint,36);
 return s;
}

export function evStudy(t,id){
 if(id==='split'||id==='share')return charging(t,id==='share');
 if(id==='route')return installation(t);
 if(id==='temp'||id==='soil')return correction(t,id==='temp');
 if(['table','six','soilSix','ten'].includes(id))return rating(t,id);
 return demand(t,id);
}
