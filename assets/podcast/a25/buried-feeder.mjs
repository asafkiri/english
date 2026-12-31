import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// 90624, spring A 2025, Q4. A single stroke represents all three phases.
// Moving markers follow the reference direction, not instantaneous AC polarity.
const ink='#0e2235',panel='#18374f',silver='#d7e4f0',dash='stroke-dasharray="8 7"';
const has=(id,keys)=>keys.split(' ').includes(id);
const sub=s=>'<tspan baseline-shift="-22%" font-size="74%">'+s+'</tspan>';
const ist='I'+sub('start'),ist2='I²'+sub('start');
const footer=(value,c=pale)=>box(9,365,702,58,panel)+text(360,403,value,c,29);
const ring=(x,y,r,c,w=4)=>dot(x,y,c,r)+dot(x,y,ink,r-w);
const travel=(d,t,c,w=8)=>path(d,c,w)+path(d,'white',w*.54,'stroke-dasharray="5 39" stroke-dashoffset="'+(-t*76%44)+'"');
const phaseMark=(x,y)=>path('M'+x+' '+(y+13)+'l12 -26m-1 26l12 -26m-1 26l12 -26',pale,4);

function motor(x,y,t,c,r=47){
 const a=t*2.6;
 return ring(x,y,r,c,5)+text(x,y+12,'M',c,36)
  +dot(x+(r-11)*Math.cos(a),y+(r-11)*Math.sin(a),c,5);
}
function loads(t){
 return motor(142,257,t,sky)
  +ring(360,257,47,gold,5)+path('M329 226l62 62m0 -62l-62 62',gold,5)
  +box(533,212,90,90,ink,mint)+path('M550 237h56m-56 18h56',mint,6)+dot(599,283,mint,7);
}
function plant(t,id){
 const overview=has(id,'case map intro'),known=has(id,'a distance wireCurrent ib rating backPlant');
 const ib=has(id,'ib rating backPlant');
 let s=text(360,35,'זינה תלת־מופעית למפעל',pale,30)
  +box(16,65,155,84,panel,sky)+text(94,117,overview?'רשת':'400 V',sky,31)
  +travel('M171 107H236M314 107H578V158',t,sky)+phaseMark(181,107)
  +line(236,107,314,107,gold,7)+dot(236,107,pale)+dot(314,107,pale)
  +text(275,82,'מפסק',gold,25)
  +text(456,82,ib?'601.86 A':known?'200 m':'קו הזנה',sky,27)
  +path('M482 95l14 12l-14 12',sky,6)+line(142,158,578,158,pale,7);
 for(const [x,label,c] of [[142,'מנועים',sky],[360,'תאורה',gold],[578,'ציוד נוסף',mint]]){
  s+=travel('M'+x+' 158V211',t,c)+dot(x,158,pale,7)+path('M'+(x-10)+' 179l10 10l10 -10',c,5)
   +text(x,343,label,c,30);
 }
 return s+loads(t)+footer(ib?'זרם הקו לפני הקיזוז':id==='supply'?'המתח הנקוב נמדד בין שני מופעים':'תרשים חד־קווי של שלוש קבוצות העומס');
}

// The drawing shows only the three phase cores. Pale centres are aluminium.
// Insulation rings are diagram colours, not an identification code.
function cable(x,y,r,highlight=false){
 let s=dot(x,y,silver,r)+dot(x,y,'#0c1d30',r-2.8);
 for(let i=0;i<3;i++){
  const a=i*2*Math.PI/3,u=x+r*.475*Math.sin(a),v=y-r*.475*Math.cos(a);
  s+=dot(u,v,highlight?dim:sky,.365*r)+dot(u,v,ink,.295*r)
   +dot(u,v,highlight&&!i?mint:silver,.225*r);
 }
 return s;
}
const positions=(n,r)=>Array.from({length:n},(_,i)=>360+(2*i-n+1)*r);
function trench(t,id){
 const five=has(id,'fifth reverse newC minSub min lastCable');
 const intro=has(id,'intro warming'),four=intro||has(id,'fourC fourSub biggest');
 const touch=has(id,'groupC burial');
 const factors=has(id,'temp soilC resC groupC parallel')||(four&&!intro)||five;
 const r=five?60:four?72:81,centres=positions(five?5:four?4:3,r);
 const title=five?'חמישה כבלים צמודים':four?'ארבעה כבלים צמודים':'חתך לדוגמה בקרקע';
 let s=text(360,38,title,pale,30)+box(9,91,702,332,'#493a30','none',12)+line(15,91,705,91,gold,4);
 for(let j=0;j<22;j++)s+=line(24+j*31,108,37+j*31,95,'#957454',3);
 // Heat moves into the adjacent soil. Overlapping rings illustrate mutual heating.
 for(const x of centres){
  for(const offset of [0,.5]){
   const k=(t*.39+offset)%1;
   s+='<circle cx="'+x+'" cy="230" r="'+(r+42*k)+'" fill="none" stroke="#ff9f66" stroke-width="8" opacity="'+(.78*(1-k))+'"/>';
  }
 }
 if(factors)s+=text(157,77,'40 °C',gold,25)+text(557,77,'2.5 K·m/W',gold,25);
 for(const x of centres)s+=cable(x,230,r);
 if(touch){
  const x=centres[0]+r;
  s+=text(x,151,'0',gold,29)+arrow(x,163,x,222,gold,t,0,5)+dot(x,230,gold,7);
 }
 const detail=has(id,'fourC fourSub')?'C₅ = 0.60':has(id,'newC minSub min')?'C₅ = 0.55':
  touch?'המרווח בין המעטפות הוא אפס':has(id,'intro warming')?'פינוי חום מהמוליכים אל הקרקע':
  id==='parallel'?'אותו חתך ואותו אורך בכל כבל':'Al    ·    XLPE';
 return s+text(360,361,detail,gold,28)+text(360,404,'מוצגים גידי המופעים בלבד',pale,26);
}

// Zoom in on the top of the scale. The two candidate ratings are
// separated by only a few amperes from the 630 A breaker setting.
function compare(t,n,example=false){
 const six=n===6,r=six?35:43,lo=six?590:600;
 const x=v=>46+(v-lo)*628/(640-lo);
 let s=positions(n,r).map(u=>cable(u,51,r)).join('')
  +text(83,six?42:61,n+' ×',pale,30)+text(642,six?42:59,(n===4?'300':six?'185':'240')+' mm²',pale,27)
  +(six?text(80,80,'C₅ = 0.50',sky,25)+text(642,80,'219 A',sky,25):'');
 const breaker=['כוונון המפסק',630,gold],demand=['זרם העבודה',601.86,sky];
 const low=['כושר ההעמסה',six?597.87:624.624,pink],high=['כושר ההעמסה',633.13,mint];
 const items=six?[low,demand,breaker]:n===5?[demand,breaker,high]:example?[low,['עומס לדוגמה',628,pale],breaker]:[demand,low,breaker];
 items.forEach(([name,v,c],i)=>{
  const y=129+i*81,u=x(lo+(v-lo)*lerp(t,.18*i,1.15));
  s+=text(46,y,name,c,27,'end')+text(674,y,v+' A',c,28,'end')
   +box(46,y+13,628,18,panel)+box(46,y+13,u-46,18,c)+dot(u,y+22,c,10);
 });
 s+=line(x(630),115,x(630),361,gold,3,dash)+line(46,357,674,357,dim,3);
 for(let v=lo;v<=640;v+=10)
  s+=line(x(v),349,x(v),369,dim,3)+text(x(v),403,v+' A',v===630?gold:pale,24);
 return s;
}
function five(t,id){
 if(id==='picked'){
  let s=text(360,38,'חמישה כבלים במקביל',pale,30);
  for(const x of positions(5,64)){
   s+=cable(x,162,64)+text(x,277,'240',sky,28)
    +arrow(x,295,x,350,mint,t,(x-104)/850,5);
  }
  return s+text(360,84,'חתך לכל מופע בממ״ר',sky,27)+footer('5 × 240 mm²',mint);
 }
 if(id!=='area')return compare(t,5);
 // Pick exactly one conductor of the *same* phase in each multicore cable.
 let s=text(360,37,'מחברים את שטחי החתך של אותו מופע',pale,29);
 for(const x of positions(5,64)){
  const k=lerp(t,(x-104)/390,.34),c=k===1?mint:dim;
  s+=cable(x,186,64,k===1)+text(x,297,'240',c,28)
   +line(x,90,x,90+k*51,c,4)+dot(x,90,c,6);
 }
 return s+line(104,90,616,90,mint,4)+text(360,75,'L1',mint,27)
  +text(360,342,'A   ·   mm²',pale,26)+footer('5 × 240 = 1200 mm²',mint);
}

function factory(x,y,c){
 return path('M'+(x-48)+' '+(y+35)+'v-57l32 18v-18l32 18v-38h24l8 77Z',c,5)
  +path('M'+(x-32)+' '+(y+16)+'h8m16 0h8m16 0h8',c,7);
}
function grid(x,y){
 return ring(x,y,39,sky)+path('M'+(x-24)+' '+y+'q12 -29 24 0t24 0',sky,5);
}
function drop(t,id){
 if(id==='route')return plant(t,id);
 const noX=has(id,'zero cancel only rhoSub numeratorDrop');
 const result=has(id,'volts percentLaw percent limit verified');
 const pct=has(id,'percent limit verified'),max=has(id,'limit verified');
 const reactive=has(id,'reactive zero cancel'),showQ=reactive||id==='sumdrop';
 const u=lerp(t,0,1.65),endX=82+551*u;
 const label=id==='numeratorDrop'?'P = 352500 W':showQ?'Q ≈ 222.75 kvar':'P = 352.5 kW';
 let s=text(80,36,'רשת',sky,28)+text(633,36,'מפעל',mint,28)+text(357,36,'200 m',pale,29)
  +grid(82,93)+factory(633,93,mint)+travel('M121 93H585',t,sky)+phaseMark(162,93)
  +path('M483 81l14 12l-14 12',sky,6)+text(360,77,label,showQ?gold:sky,25);
 if(id==='routeB'||id==='distanceB'){
  return s+arrow(265,122,179,192,sky,t)+arrow(456,122,541,192,gold,t,.5)
   +box(32,205,294,132,panel,sky)+box(394,205,294,132,panel,gold)
   +text(179,251,'העמסה',sky,29)+text(179,306,'630 A',pale,31)
   +text(541,251,'מפל מתח',gold,29)+text(541,306,'2%',pale,31)
   +footer('שתי בדיקות לאותה הזנה');
 }
 if(!result){
  const active=has(id,'active lengths only rhoSub numeratorDrop');
  const zero=has(id,'cancel only rhoSub numeratorDrop');
  const arg=id==='rhoSub'?'1200 mm²':id==='numeratorDrop'?'352500 W':'P × l';
  s+=text(360,176,'תרומות למפל המתח',pale,28)
   +box(45,203,264,91,panel,active?sky:dim)+box(411,203,264,91,panel,reactive?gold:dim)
   +text(177,active?241:261,'ΔUₐ',sky,30)+(active?text(177,278,arg,pale,25):'')+text(360,262,'+',pale,38)
   +text(543,reactive&&!zero?241:261,zero?'0 V':'ΔUᵣ',gold,30)
   +(reactive&&!zero?text(543,278,'Q × l',pale,25):'');
  if(!reactive)s+=arrow(177,302,177,352,sky,t,0,6);
  if(!active)s+=arrow(543,302,543,352,gold,t,0,6);
  return s+footer(noX?'X₀ = 0    ·    Q ≠ 0':'מקטע אחד מנקודת החיבור עד המפעל');
 }
 const dy=4.31985294/8*174;
 return s+line(82,155,82,329,dim,4)+line(82,329,655,329,dim,4)
   +line(82,155,655,155,gold,3,dash)+text(363,185,max?'2%  =  8 V':'2%',gold,25)
   +text(48,338,'0',pale,24)+line(633,155,633,329,dim,3,dash)
   +line(82,329,endX,329-u*dy,mint,6)+dot(endX,329-u*dy,mint,9)
   +text(538,224,pct?'1.08%':'4.31985 V',mint,27)
   +footer('מפל המתח המצטבר לאורך ההזנה');
}

// The feeder is a single three-phase circuit. P and Q arrows annotate
// the power transported on it, not additional conductors. The green
// arrow measures reactive support at the plant end of the feeder.
function cdGrid(t,id){
 const opening=id==='offline',closing=id==='localCap';
 const disconnected=has(id,'whyCap magnetic returns');
 const k=opening?1-lerp(t,.12,.75):closing?lerp(t,.12,.75):disconnected?0:1;
 const on=k===1,c=on?mint:dim,angle=(1-k)*.83;
 const chosen=has(id,'chooseCap subtractCap afterCap pfCheck factory summary reduced challenge');
 const known=has(id,'afterCap pfCheck factory summary reduced challenge');
 const q=on?known?'Q′₂ ≈ 138.75 kvar':chosen?'Q′₂':'Q₂':'Q₁ ≈ 222.75 kvar';
 let s=text(79,40,'רשת',sky,28)+text(631,40,'מפעל',mint,28)
  +grid(79,118)+factory(631,118,gold)+travel('M118 118H583',t,sky)+phaseMark(131,118)
  +text(353,36,'P = 352.5 kW',sky,28)+arrow(151,67,552,67,sky,t,0,7)
  +arrow(151,160,448,160,gold,t,.2,on?7:11)+text(296,206,q,gold,27)
  +text(298,105,'200 m',pale,24)+dot(492,118,pale,7);
 // A separate shunt branch. No animated stroke crosses an open switch.
 s+=path('M492 118V180M492 230V270',c,6)
   +line(492,180,492-50*Math.sin(angle),180+50*Math.cos(angle),on?mint:pink,6)
   +ring(492,180,7,pale,3)+ring(492,230,7,pale,3)
   +box(396,270,290,76,panel,c)+text(570,318,'סוללת קבלים',on?mint:pale,28)
   +path('M410 308h21m0 -18v36m13 -36v36m0 -18h21',c,5)
   +text(300,312,on?'מחוברת':k?'במעבר':'מנותקת',on?mint:pink,28);
 if(on)s+=arrow(541,258,541,139,mint,t,closing?.95:0,7)
  +text(627,214,chosen?'84 kvar':'Q'+sub('C'),mint,27);
 const detail=id==='reduced'?'I′ ≈ 546.79 A':id==='returns'?'I ≈ 601.86 A':
  id==='challenge'?'ומה קורה כשמנתקים את הסוללה?':on?'הקבלים מספקים חלק מההספק העיוור':'הרשת מספקת את כל ההספק העיוור';
 return s+footer(detail,on?mint:pale);
}
function cdMotor(t,id){
 const direct=id==='direct';
 let s=text(360,37,'הזרם בענף של מנוע יחיד',pale,30)
  +grid(62,128)+travel('M101 128H160',t,sky)+phaseMark(113,128)
  +text(80,78,'400 V',sky,26)+line(160,128,620,128,dim,6);
 for(let i=0;i<4;i++){
  const x=160+i*153,c=i?dim:gold;
  s+=(i?line(x,128,x,227,c,5):travel('M160 128V227',t,c,direct?13:8))
   +dot(x,128,pale,7)+motor(x,274,i?0:t,c)+text(x,100,'M'+(i+1),c,27);
 }
 s+=path('M147 182l13 13l13 -13',gold,6)
   +text(255,192,direct?ist:'Iₙ',gold,29);
 return s+footer(direct?'התנעה ישירה של המנוע הנבדק':'100 kW   ·   cos φ = 0.8',gold);
}
function cdCurrent(t,id){
 const w=589;
 let s=text(360,42,'זרם נקוב לעומת זרם התנעה',pale,30);
 for(const [i,label,value,c] of [[0,'זרם נקוב','180.42 A',sky],[1,'זרם התנעה','1299.04 A',gold]]){
  const y=110+i*138;
  s+=text(67,y,label,c,29,'end')+text(651,y,value,c,29,'end')
   +box(66,y+22,w,43,panel)+box(66,y+22,w*(i?1:1/7.2)*lerp(t,.4*i,1.25),43,c);
 }
 for(let i=1;i<=7;i++)s+=line(66+i*w/7.2,264,66+i*w/7.2,319,ink,4);
 return s+footer(id==='square'?'(7.2 × Iₙ)²':ist+' = 7.2 × Iₙ');
}
function cdRamp(t,id){
 const u=100+505*lerp(t,.1,2.8);
 const trial=id==='try26'?26:id==='try27'?27:0;
 const label=trial?ist2+' × '+trial+' s = ?':
  id==='integral'?'השטח גדל עם הזמן':'הנחה לתרגיל · זרם התנעה קבוע';
 return text(360,37,'שטח מתחת לגרף הזרם בריבוע',pale,29)
  +box(100,131,u-100,188,'#21504e','none',0)
  +arrow(100,319,100,71,pale,60,0,4)+arrow(100,319,684,319,pale,60,0,4)
  +text(54,86,'I²',pale,28)+text(665,355,'t',pale,28)
  +line(100,131,609,131,dim,3,dash)+line(100,131,u,131,mint,6)
  +text(230,111,ist2,mint,26)+line(u,131,u,319,gold,4,dash)+dot(u,131,gold)
  +text(352,241,ist2+' × t',pale,36)+footer(label);
}

// I²t in millions of A²·s. A zoom near the limit distinguishes the
// point at 26 s from the intersection only 0.074 s later.
function heat(t,id){
 if(id==='try26'||id==='try27')return cdRamp(t,id);
 const rate=1.6875,limit=44,cut=limit/rate;
 const zoom=id!=='time',over=id==='check27',end=over?27:zoom?26:cut;
 const x=v=>zoom?92+211*(v-24.5):92+20.7*v;
 const y=v=>zoom?307-(v-41)*39:307-v*5.13;
 const start=zoom?24.5:0,u=start+(end-start)*lerp(t,0,2.4);
 const c=over?pink:mint;
 let s=text(202,36,'I²t  (10⁶ A²·s)',pale,26)+text(535,36,zoom?'הגדלה סמוך לסף':'הצטברות עד הסף',pale,26)
  +box(92,y(limit),590,307-y(limit),'#14343f','none',0)
  +box(92,61,590,y(limit)-61,'#362735','none',0)
  +text(209,zoom?172:118,'סף הפעולה',gold,25)
  +line(92,61,92,307,dim,4)+line(92,307,682,307,dim,4)
  +line(92,y(limit),682,y(limit),gold,4,dash)+text(53,y(limit)+8,'44',gold,26)
  +text(53,315,zoom?'41':'0',pale,24)+text(665,346,'t (s)',pale,24);
 for(const v of zoom?[25,26,27]:[0,5,10,15,20,25])
  s+=line(x(v),305,x(v),317,pale,3)+text(x(v),346,String(v),pale,24);
 const hit=Math.min(cut,u);
 s+=line(x(cut),y(limit),x(cut),307,gold,3,dash)
  +line(x(start),y(rate*start),x(hit),y(rate*hit),mint,6)
  +(u>cut?line(x(cut),y(limit),x(u),y(rate*u),pink,6,dash):'')
  +dot(x(u),y(rate*u),u>cut?pink:mint,8);
 const value=id==='check26'?'26 s    ·    43.875 &lt; 44':over?'27 s    ·    45.5625 &gt; 44':
  id==='seconds'?'26 שניות שלמות':'t ≈ 26.074 s';
 return s+footer(value,c);
}
export const feederArt={
 plant,trench,four:t=>compare(t,4),overload:t=>compare(t,4,true),five,six:t=>compare(t,6),drop,
 cdGrid,cdMotor,cdCurrent,cdRamp,heat
};
