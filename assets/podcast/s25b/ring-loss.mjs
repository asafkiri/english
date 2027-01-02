// Summer B 2025 Q3 · parts ב and ד. t is local to this cue, also after seeking.
import {mint,sky,gold,pink,pale,dim,text,box,dot,line,path,lerp,arrow,flow} from '../s26/board.mjs';

const violet='#c6aeff',ink='#091d2e',tile='#15334b',grey='#bdd1e6';
const title=s=>text(360,42,s,pale,33);
const note=(s,c=mint)=>box(10,360,700,62,tile)+text(360,402,s,c,31);
const grow=(x,y,w,h,c,t,d=0)=>box(x,y,w*lerp(t,d,.85),h,c,'none',5);
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const pulse=t=>.5+.5*Math.sin(3*t);
const border=(x,y,r,c,w=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const parts=[
 ['OA','113.5234','150',sky,1933134.91],
 ['AB','10.4423','35',sky,3816.45],
 ['OC','268.8777','55',mint,3976236.46],
 ['CB','105.1794','25',mint,276567.50]
];
const nodes={O:[182,104,gold],A:[44,236,sky],B:[221,311,mint],C:[311,176,violet]};

// Both paths feed B. The small branch at the source never traverses the loop.
function network(t,focus='',local=false){
 let s='';
 for(const [id,,,c] of parts){
  const [x,y]=nodes[id[0]],[u,v]=nodes[id[1]],k=focus===id;
  if(k)s+=line(x,y,u,v,gold,18);
  s+=flow(`M${x} ${y}L${u} ${v}`,t,c);
  const a=Math.atan2(v-y,u-x);
  s+=`<g transform="translate(${(x+u)/2} ${(y+v)/2}) rotate(${a*180/Math.PI})">${path('M-10 -12L7 0L-10 12',c,7)}</g>`;
 }
 if(local){
  s+=arrow(182,104,233,77,pink,t)+text(292,85,'46 kVA',pink,27);
 }
 for(const [id,[x,y,c]] of Object.entries(nodes)){
  if(focus===id)s+=border(x,y,30+pulse(t)*5,c);
  s+=dot(x,y,c,24)+text(x,y+10,id,ink,29);
 }
 return s;
}

function triangle(t,stage){
 const active=stage==='active',reactive=stage==='reactive',apparent=stage==='apparent';
 const c=active?mint:reactive?violet:apparent?gold:pale;
 const cap=active?'הספק פעיל · עבודה וחום':reactive?'הספק תגובתי · אנרגיה הלוך ושוב':apparent?'הספק מדומה · היתר במשולש':'משולש ההספקים של עומס השראתי';
 let s=title(cap)+path('M110 294H492V82Z',dim,3,'stroke-dasharray="8 9"');
 s+=arrow(110,294,492,294,mint,active?t:60)+text(300,338,'P  ·  kW',mint,34);
 if(!active)s+=arrow(492,294,492,82,violet,reactive?t:60)+text(597,195,'Q  ·  kvar',violet,32)+path('M467 294v-25h25',grey,3);
 if(apparent||stage==='triangle'){
  s+=arrow(110,294,492,82,gold,apparent?t:60)
   +`<g transform="translate(268 173) rotate(-29)">${text(0,0,'S  ·  kVA',gold,34)}</g>`
   +path('M185 294A75 75 0 0 0 175.6 257.6',sky,5)+text(215,274,'φ',sky,33);
 }
 if(reactive)s+=dot(492,280-180*pulse(t),pale,8);
 if(stage==='triangle')s+=dot(115+365*pulse(t),294,pale,8);
 return s+note(active?'משווים את ההפסד להספק הפעיל':reactive?'גם זרם תגובתי מחמם את הקו':apparent?'היתר משלב את שני רכיבי ההספק':'הבסיס במשולש הוא ההספק הפעיל',c);
}

const powers=['loads','a','b','bCalc','bResult','c','cCalc','cResult','add','total','bound','limit'];
function loads(t,stage){
 const step=powers.indexOf(stage),focus=step<1||step>=8?'':step<2?'A':step<5?'B':'C';
 const final=step>=8;
 let s=title(step===0?'אילו עומסים מקבלים זרם דרך הטבעת?':step<10?'מחברים הספקים פעילים בלבד':'מגבלת ההפסד ביחס להספק העומסים');
 if(!final)s+=network(t,focus,step===0);
 const rows=[
  ['A',sky,'60 kW','60,000 W',60000],
  ['B',mint,'80 kVA',step===3?'80 × 0.78 kW':'62,400 W',62400],
  ['C',violet,'50 kvar',step===6?'50 ÷ tan φ  kW':'103,237.08 W',103237.08]
 ];
 rows.forEach(([label,c,given,result,w],i)=>{
  const y=66+94*i,on=focus===label;
  if(!final){
   s+=box(357,y,349,81,tile,on?gold:'none')+text(393,y+51,label,c,32)
    +text(555,y+51,step>=[1,3,6][i]?result:given,pale,31);
   if(on)s+=grow(370,y+70,322,5,c,t);
  }else{
   s+=text(50,y+43,label,c,34)+box(89,y+16,319,28,tile)
    +grow(89,y+16,319*w/103237.08,28,c,t,.19*i)+text(565,y+43,result,pale,33);
  }
 });
 return s+note([
   'העומס ליד המקור מחובר אליו ישירות',
   '60 kW × 1,000 = 60,000 W',
   'הנתון הוא הספק מדומה',
   'cos φ = 0.78',
   '62.4 kW × 1,000 = 62,400 W',
   'הנתון הוא הספק תגובתי',
   'φ = cos⁻¹(0.9) ≈ 25.84193°',
   '103.23708 kW ≈ 103,237.08 W',
   '(60 + 62.4 + 103.23708) kW',
   'PΣ ≈ 225,637.08 W',
   'ΔPₘₐₓ ≈ (1.5 ÷ 100) × 225,637.08 W',
   'ΔPₘₐₓ ≈ 3,384.56 W'
 ][step],step>=10?gold:mint);
}

function heat(t,stage){
 const three=stage==='phases',base=stage==='base';
 let s=title(three?'שלושה מוליכים נושאים זרם שווה בגודלו':'מעבר זרם במוליך מחמם את הנחושת');
 if(base){
  s+=text(360,106,'ההפסד המותר',gold,32)
   +box(60,141,600,50,tile)+grow(60,141,600*.015,50,gold,t)
   +arrow(141,105,65,132,gold,t)+text(185,111,'1.5%',gold,30)
   +text(360,240,'ההספק הפעיל של צרכני הטבעת',sky,31)
   +text(360,316,'100%',sky,42);
  return s+note('איזה הספק מציבים במכנה?',gold);
 }
 const n=three?3:1;
 s+=repeat(n,i=>{
  const y=three?128+i*91:226;
  let out=box(107,y-18,500,36,'#955225','#edab6d',17)+flow(`M120 ${y}H594`,t,sky)
   +text(58,y+11,three?['L₁','L₂','L₃'][i]:'I',sky,33);
  out+=repeat(6,j=>{
   const x=155+j*81,dy=(three?11:36)*(1+pulse(t-j*.3));
   return path(`M${x} ${y-26}q-14 -9 0 -19t0 ${-dy}`,pink,5);
  });
  return out;
 });
 if(!three)s+=text(360,309,'ההספק שאבד בקו הופך לחום',pink,32);
 return s+note(three?'ΔP = 3 × I² × R = 3 × I² × ρ × l ÷ A':'ככל שהזרם גדל, ההפסד גדל בריבוע',gold);
}

function segments(t,stage){
 const same=stage==='same',product=stage==='products';
 const selected=Math.floor(t/1.9)%4;
 let s=title(same?'חלוקת הזרם נשארת כמו בסעיף א׳':product?'לכל קטע מציבים את הזרם והאורך שלו':'ארבעה קטעים בעלי חתך אחיד')
  +network(t,parts[selected][0]);
 parts.forEach(([id,i,l,c],j)=>{
  const y=61+j*73;
  s+=box(354,y,353,63,tile,selected===j?gold:'none')
   +text(392,y+42,id,c,29)+text(563,y+42,product?i+'² × '+l:same?i+' A':l+' m',pale,29);
 });
 return s+note(same?'כל ההתנגדויות משתנות באותו יחס':product?'I² × l    [A²·m]':'בכל קטע זורם זרם אחר');
}

function phasor(t){
 // OA as in part A. Down is the negative imaginary direction.
 const x=84,y=112,u=406,v=y+322*61.0681/95.6987;
 return title('החימום נקבע לפי גודל הזרם כולו')
  +arrow(x,y,u,y,sky,t)+text(244,92,'95.6987 A',sky,30)
  +arrow(u,y,u,v,violet,t,.4)+text(554,228,'−j61.0681 A',violet,31)
  +arrow(x,y,u,v,gold,t,.8)+path(`M${u-20} ${y}v20h20`,grey,3)
  +dot(x,y,pale,7)
  +dot(x+(u-x)*lerp(t,.8,1.15)*pulse(t*.4),y+(v-y)*lerp(t,.8,1.15)*pulse(t*.4),pale,7)
  +`<g transform="translate(211 233) rotate(32.54)">${text(0,0,'113.5234 A',gold,32)}</g>`
  +note('OA    |I|² ≈ 95.6987² + 61.0681²  [A²]',gold);
}

const totals=['sum','rho','divide','minimum'];
function moments(t,stage){
 const step=totals.indexOf(stage);
 let s=title('תרומת כל קטע לסכום המכפלות');
 parts.forEach(([id,,,c,m],i)=>{
  const y=77+i*57;
  s+=text(60,y+22,id,c,29)+box(113,y,542,24,tile)
    +grow(113,y,542*m/3976236.46,24,c,t,.14*i);
 });
 s+=text(360,338,'Σ I²l  ≈  6,189,755.32 A²·m',pale,33);
 return s+note(['מחברים את ארבע המכפלות','3 × (1/58) × 6,189,755.32','3 × (1/58) × 6,189,755.32 ÷ 3,384.56','Aₘᵢₙ ≈ 94.59 mm²'][step],gold);
}

function commercial(t,stage){
 const done=['verify','percent'].includes(stage),pct=stage==='percent';
 const cross=stage==='standard',min=94.5943;
 const s=title(cross?'עולים לחתך המסחרי הבא':'בודקים את ההפסד בחתך שנבחר');
 if(cross){
  const x=a=>58+21*(a-70);
  return s+line(x(70),216,x(100),216,dim,7)
   +grow(x(min),209,x(100)-x(min),14,mint,t)
   +dot(x(70),216,pink,12)+dot(x(95),216,mint,12)
   +text(80,269,'70',pink,33)+text(x(95),269,'95',mint,33)
   +arrow(x(min),143,x(min),200,gold,t)+text(x(min),114,'94.59',gold,34)
   +text(318,181,'חתך קטן מדי',pink,31)+text(360,324,'mm²',grey,30)
   +note('70 &lt; 94.59 &lt; 95 mm²');
 }
 const cap=3384.56,old=3370.10;
 return s+text(147,107,'גבול מותר',gold,32)+text(539,107,'3,384.56 W',gold,34)
  +grow(44,134,632,30,gold,t)
  +text(147,221,'95 mm²',sky,33)+text(539,221,done?'3,370.10 W':'? W',done?mint:grey,34)
  +box(44,247,632,30,tile)+(done?grow(44,247,632*old/cap,30,mint,t,.15):'')
  +text(360,332,pct?'1.494% &lt; 1.5%':done?'3,370.10 W &lt; 3,384.56 W':'3 × (1/58) × 6,189,755.32 ÷ 95',pale,32)
  +note(done?'החתך עומד במגבלת ההפסד':'מחשבים שוב עם החתך המסחרי');
}

function outside(t,stage){
 const alt=stage==='alt';
 return title('העומס המקומי מחובר ישירות למקור')
  +network(t,'O',true)+box(354,66,352,273,tile)
  +text(530,116,'46 kVA',pink,34)
  +text(530,174,alt?'46 × 0.95 = 43.7 kW':'cos φ = 0.95',pale,30)
  +grow(380,201,300,4,dim,t)
  +text(530,256,alt?'בסיס חלופי':'זרמי הקטעים',sky,31)
  +text(530,308,alt?'269.337 kW':'נשארים זהים',sky,32)
  +note(alt?'70 &lt; 79.25 &lt; 95 mm²':'הזרם הזה אינו עובר בטבעת');
}

const sizing=['wider','inverse','multiply','newArea'];
function wider(t,stage){
 const i=sizing.indexOf(stage),r=75,k=lerp(t,.18,1.6);
 const copper=(x,y,r)=>dot(x,y,'#eeac76',r)+border(x,y,r,'#995531',6)+border(x,y,r-7,'#ffcf92',3);
 return title(i===1?'ככל שהחתך גדל, ההתנגדות קטנה':'מגדילים את החתך של כל קטע באותו יחס')
  +copper(156,185,r)+copper(564,185,r*Math.sqrt(1+.3*k))
  +border(564,185,r,ink,2)
  +text(156,195,'A',ink,37)+text(564,195,'A′',ink,37)
  +text(360,150,'+30%',gold,38)+arrow(268,184,448,184,gold,t)
  +text(156,324,'95 mm²',sky,35)+text(564,324,i===3?'123.5 mm²':'? mm²',mint,35)
  +note(['מה יקרה להפסדי ההספק?','ΔP = 3 × I² × R = 3 × I² × ρ × l ÷ A','95 × (1 + 30 ÷ 100) = 95 × 1.30','95 × 1.30 = 123.5 mm²'][i]);
}

const losses=['newCheck','newLoss','compare','diff','saving','ratio','left','complement'];
function compare(t,stage){
 const i=losses.indexOf(stage),result=stage==='saving'||stage==='complement',fraction=i>=5;
 const w=632,newW=w/1.3;
 const value=i===0?'? W':i===5?'? %':fraction?'76.92%':'2,592.39 W';
 return title(fraction?'כמה מההפסד המקורי נשאר?':i<2?'מחשבים את ההפסד בחתך המוגדל':'משווים את ההפסדים באותם זרמים')
  +text(149,105,'95 mm²',sky,32)+text(543,105,fraction?'100%':'3,370.10 W',sky,34)
  +grow(44,127,w,31,sky,t)
  +text(149,226,'123.5 mm²',mint,32)+text(543,226,value,mint,34)
  +box(44,248,w,31,tile)+(i?grow(44,248,newW,31,mint,t,.12):'')
  +(i>=3?grow(44+newW,248,w-newW,31,gold,t,.97):'')
  +text(360,331,[
   '3 × (1/58) × 6,189,755.32 ÷ 123.5','ΔP ≈ 2,592.39 W',
   'ההפרש בין ההפסדים הוא החיסכון','(3,370.10 − 2,592.39) ÷ 3,370.10 × 100',
   '(3,370.10 − 2,592.39) ÷ 3,370.10 × 100','95 ÷ 123.5 = 1 ÷ 1.30','1 ÷ 1.30 × 100 ≈ 76.92%',
   '100% − 76.92% = 23.08%'
  ][i],pale,30)
  +note([
   'מחליפים במכנה רק את שטח החתך','החתך גדול יותר וההפסד קטן יותר',
   'בסיס ההשוואה הוא ההפסד המקורי','איזה אחוז מההפסד המקורי נחסך?',
   'הפסדי ההספק קטנו בכ־23.08%','הגורמים הקבועים מצטמצמים','את החיסכון מוצאים בהשלמה למאה אחוז',
   'הפסדי ההספק קטנו בכ־23.08%'
  ][i],result?gold:mint);
}

export function lossScene(t,stage){
 if(['heat','phases','base'].includes(stage))return heat(t,stage);
 if(['active','reactive','apparent','triangle'].includes(stage))return triangle(t,stage);
 if(powers.includes(stage))return loads(t,stage);
 if(['uniform','products','same'].includes(stage))return segments(t,stage);
 if(stage==='current')return phasor(t);
 if(totals.includes(stage))return moments(t,stage);
 if(['standard','check','verify','percent'].includes(stage))return commercial(t,stage);
 if(['outside','alt'].includes(stage))return outside(t,stage);
 if(sizing.includes(stage))return wider(t,stage);
 if(losses.includes(stage))return compare(t,stage);
 return '';
}
