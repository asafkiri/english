import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#16344a';
function drop(t){
 // The highlighted interval is exactly one of 25 equal parts of the line voltage.
 let s=text(360,45,'מגבלת המפל בשאלה',pale,34)
  +text(360,108,'400 V',sky,43);
 for(let i=0;i<25;i++)s+=box(35+26*i,139,22,52,i===24?gold:sky,'none',4);
 return s+line(670,203,670,238,gold,4)+line(670,238,670-256*lerp(t,0,1.25),238,gold,4)
   +text(360,251,'4%',gold,39)
   +box(36,301,648,95,panel,mint)+text(360,363,'400 × 4 ÷ 100 = 16 V',mint,41);
}

function parts(t){
 return text(360,39,'שני רכיבים למפל המתח',pale,33)
  +box(12,70,338,207,panel,sky)+box(370,70,338,207,panel,gold)
  +text(181,126,'P × ℓ',sky,37)+text(539,126,'Q × ℓ',gold,37)
  +text(181,186,'התנגדות הנחושת',pale,29)+text(539,186,'היגב הקו',pale,29)
  +text(181,239,'תלויה בחתך',sky,31)+text(539,239,'נתון לכל קילומטר',gold,31)
  +arrow(181,289,299,347,sky,t)+arrow(539,289,421,347,gold,t,.65)
  +text(360,405,'ΔU = ΔUₐ + ΔUᵣ',mint,38);
}

function route(t){
 // Segment arrows follow the summation path, not the sign of Q.
 let s=text(360,40,'O → A → B → C',gold,35)
  +path('M87 198V87H633V330H87V198',dim,5)
  +arrow(87,215,87,316,mint,t,0)+arrow(103,330,617,330,mint,t,1.2)+arrow(633,315,633,100,mint,t,2.4)
  +text(360,141,'הספק עיוור בכל קטע',pale,28);
 for(const [id,x,y] of [['O',87,198],['A',87,330],['B',633,330],['C',633,87],['D',87,87]]){
  const c=id==='D'?dim:id==='C'?gold:mint;
  s+=dot(x,y,c,11)+text(x<360?46:674,y+11,id,c,31);
 }
 return s+text(207,227,'15 m',sky,30)+text(207,277,'+11.593 kvar',mint,30)
   +text(513,227,'30 m',sky,30)+text(513,277,'+37.036 kvar',mint,30)
   +text(236,389,'300 m',sky,30)+text(451,389,'−3.526 kvar',pink,30);
}

function convert(t,metres){
 let s=text(360,43,'היגב ליחידת אורך',pale,34)
  +text(360,107,'0.1 Ω/km',sky,44)
  +line(56,147,664,147,dim,6)+line(56,147,56+608*lerp(t,0,1.25),147,sky,7)
  +text(360,217,'1 km = 1000 m',pale,34);
 for(let i=0;i<=10;i++)s+=line(56+i*60.8,131,56+i*60.8,162,sky,4);
 return s+arrow(360,237,360,303,gold,t,.6)
  +text(467,281,'÷ 1000',gold,33)
  +box(91,317,538,92,panel,mint)
  +text(360,376,metres?'0.0001 Ω/m':'0.1 ÷ 1000',mint,44);
}

function reactive(t){
 // Signed drops use the same scale and a common origin.
 let s=text(360,44,'תרומת ההיגב בכל קטע בוולט',pale,32)
  +line(308,72,308,308,pale,3);
 for(const [i,[id,u]] of [['OA',.04348],['AB',-.26446],['BC',.27777]].entries()){
  const y=105+i*83,c=u<0?pink:mint;
  s+=text(46,y+10,id,sky,29)
   +box(85,y-19,446,38,panel,'none',5)
   +line(308,y-26,308,y+26,pale,3)
   +line(308,y,308+u*753*lerp(t,i*.4,.7),y,c,17)
   +text(619,y+11,(u<0?'−':'+')+Math.abs(u).toFixed(5),c,30);
 }
 return s+box(94,332,532,76,panel,gold)+text(360,384,'ΔUᵣ ≈ 0.0568 V',gold,38);
}

function allowed(t){
 return text(360,46,'מה נשאר למפל על ההתנגדות?',pale,32)
  +box(16,91,302,110,panel,sky)+box(402,91,302,110,panel,gold)
  +text(167,132,'המפל המרבי',pale,27)+text(553,132,'רכיב ההיגב',pale,27)
  +text(167,181,'16 V',sky,38)+text(360,174,'−',pale,51)+text(553,181,'0.0568 V',gold,38)
  +arrow(167,216,280,281,sky,t,0)+arrow(553,216,440,281,gold,t,.2)
  +box(91,292,538,110,panel,mint)+text(360,363,'ΔUₐ ≈ 15.9432 V',mint,42);
}

function area(t,answer){
 // With ρ = 1/58, all three factors divide the sum in the numerator.
 let s=text(360,41,'סכום מכפלות ההספק הפעיל באורך',pale,31)
  +text(408,100,'19,917,081.42 W·m',pale,38)
  +text(51,143,'A ≈',mint,38)+line(105,129,702,129,pale,4)
  +text(272,189,'×',pale,36)+text(454,189,'×',pale,36);
 for(const [i,[x,n,label,unit,c]] of [
  [183,'58','מוליכות','m/(Ω·mm²)',sky],
  [363,'400','מתח קווי','V',gold],
  [567,'15.9432','מפל התנגדותי','V',mint]
 ].entries()){
  const w=i===2?201:130;
  s+=box(x-w/2,145,w,65,i===1?'#503a18':panel,c)
   +text(x,191,n,c,41)
   +line(x,211,x,211+26*lerp(t,i*.58,.6),c,4)
   +text(x,271,label,c,28)+text(x,309,unit,pale,28);
 }
 return s+box(35,337,650,78,panel,answer?mint:gold)
  +text(360,388,answer?'A ≈ 53.85 mm²':'58 × 400 × 15.9432',answer?mint:gold,40);
}

function size(t){
 const x=29+662*(53.85-45)/30;
 return text(360,50,'מחתך מחושב לחתך מסחרי',pale,33)
  +text(x,125,'53.85 mm²',gold,34)
  +line(29,205,691,205,dim,7)
  +line(x,205,x+662*(70-53.85)/30*lerp(t,.35,1.8),205,mint,8)
  +line(x,149,x,233,gold,5)+dot(x,205,gold,9)
  +dot(139,205,pink,13)+text(139,278,'50 mm²',pink,36)+text(139,329,'קטן מהנדרש',pink,28)
  +dot(581,205,mint,13)+text(581,278,'70 mm²',mint,36)+text(581,329,'החתך שנבחר',mint,28)
  +text(360,406,'אותו חתך לכל אורך הטבעת',pale,31);
}

export function ringArea(t,id){
 switch(id){
  case 'drop': return drop(t);
  case 'parts': return parts(t);
  case 'xr': return route(t);
  case 'unitsX': case 'perMeter': return convert(t,id==='perMeter');
  case 'xResult': return reactive(t);
  case 'derive': case 'allowed': return allowed(t);
  case 'area': case 'answer': return area(t,id==='answer');
  case 'size': return size(t);
 }
}
