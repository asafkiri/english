import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// The unabridged formula for each cue is supplied by booklet-steps.mjs.
// Here the marks show what is being multiplied, accumulated or subtracted.
const panel='#153147',green='#104f4c',amber='#614422',rose='#603344';
const sub=s=>'<tspan baseline-shift="-23%" font-size="72%">'+s+'</tspan>';
const head=s=>text(360,40,s,pale,31);
const foot=(s,c=pale)=>box(8,374,704,51,panel)+text(360,410,s,c,28);
const dashed='stroke-dasharray="8 9"';

function transfer(t,id){
 const energy=id==='mapCost',price=id==='adapt';
 let g=head(energy?'אותה יחידת אנרגיה בשני המקרים':price?'היכן מוצאים את מחיר ההשקעה?':'החזר השקעה · מנוסחאון מה״ט לבית')
   +box(15,67,275,290,panel,sky)+box(430,67,275,290,panel,gold)
   +text(152,112,'סוללת קבלים',sky,30)+text(568,112,'מערכת סולארית',gold,29);
 if(energy||price){
  g+=text(152,180,price?'B':'ΔW',sky,40)+text(568,180,price?'B':'W',gold,40)
    +text(152,241,price?'מחיר הסוללה':'צמצום הפסדים',pale,27)
    +text(568,241,price?'מחיר נתון בשאלה':'כיסוי או זיכוי',pale,27)
    +text(152,312,price?'₪':'kWh',mint,33)+text(568,312,price?'₪':'kWh',mint,33);
 }else{
  // Three capacitors in parallel, and a photovoltaic panel on its stand.
  g+=line(73,149,231,149,sky,5)+line(73,254,231,254,sky,5);
  for(const x of [73,152,231])g+=path('M'+x+' 149V190m-22 0h44m-44 21h44m-22 0v43',sky,5);
  const y=263-102*lerp(t,.4,3.6);
  g+=dot(643,y,gold,21)
    +path('M558 239V266H519M558 266H602',pale,6)
    +'<path d="M469 238L497 165H604L576 238Z" fill="#165379" stroke="'+sky+'" stroke-width="5"/>'
    +path('M533 165L505 238M569 165L541 238M484 201H590',sky,3)
    +text(152,321,'עמ׳ 16 ו־17',pale,29)+text(568,321,'סעיף ה׳',pale,29);
 }
 return g+arrow(306,210,411,210,mint,t,(energy||price) ? .35 : 5.7,6)
  +foot(energy?'גם החיסכון במקור נמדד בקוט״ש':price?'בשאלה נתונה ההשקעה כולה':'מתי החיסכון המצטבר מכסה את העלות?',mint);
}

// The width is time at the stated load. Only the shaded difference
// between the two loss levels is energy saved.
function lossArea(t){
 const w=478*lerp(t,3.35,1.8);
 return head('הפסדי הספק בקו לפני השיפור ואחריו')
  +line(128,74,128,301,dim,4)+line(128,301,649,301,dim,4)
  +box(128,115,w,108,green,'none',0)
  +text(63,88,'kW',pale,26)
  +text(66,126,'ΔP₁',pink,31)+line(128,115,128+478*lerp(t,.5,1.2),115,pink,6)
  +text(66,235,'ΔP₂',sky,31)+line(128,223,128+478*lerp(t,2,1.25),223,sky,6)
  +text(665,124,'לפני',pink,26)+text(665,232,'אחרי',sky,26)
  +line(606,115,606,301,dim,3,dashed)+line(128,301,128+w,301,mint,6)
  +text(367,350,'t  (h)',pale,28)
  +(w>340?text(367,182,'ΔW  (kWh)',mint,34):'')
  +foot('השטח בין הקווים מייצג את החיסכון באנרגיה',mint);
}

function units(t,capital){
 const unit=capital?'kVAr':'kWh',c=capital?gold:mint;
 // The price is the first factor for capacitors and the second for energy.
 const price=capital?165:555,qty=720-price;
 let g=head(capital?'עלות סוללת הקבלים':'שווי האנרגיה שנחסכה בשנה');
 for(const x of [165,555]){
  const priced=x===price;
  const label=priced?'מחיר ליחידה':capital?'הספק תגובתי':'אנרגיה שנחסכה';
  g+=box(x-142,76,284,172,panel,dim)+text(x,116,label,pale,28)
   +text(x,174,priced?(capital?'b':'M'):capital?'Q'+sub('C'):'ΔW',c,36)
   +text(x,226,priced?'₪ / '+unit:unit,pale,29);
 }
 const k=lerp(t,1.4,.78);
 for(const x of [price+26,qty])if(k)g+=line(x-43,232,x-43+86*k,232-33*k,pink,5);
 return g+text(360,180,'×',pale,42)
   +arrow(165,254,277,298,c,t,1.68,5)+arrow(555,254,443,298,c,t,1.68,5)
   +box(270,276,180,75,capital?amber:green,c)
   +text(360,323,(capital?'B':'C'+sub('W'))+'  (₪)',c,34)
   +foot('אחרי צמצום היחידות נשארים שקלים',c);
}

// Equal increments, not compound interest. The three columns after
// year zero are schematic examples and use no household amounts.
function accumulated(t,charge){
 const h=charge?39:63,base=charge?84:0,c=charge?pink:mint;
 let g=head(charge?'עלות ההשקעה לאורך השנים':'חיסכון מצטבר לאורך השנים')
   +text(360,89,charge?'בכל שנה מוסיפים ריבית ופחת':'בכל שנה מצטרף אותו סכום',c,27)
   +line(31,307,689,307,dim,4);
 for(let i=0;i<4;i++){
  const x=49+166*i;
  if(charge)g+=box(x,307-base,124,base,amber,gold,4)+text(x+62,277,'B',gold,32);
  for(let j=1;j<=i;j++){
   const k=lerp(t,charge?3.7+i*.94:i*.62,.76);
   const a=h*lerp(k,(j-1)/i,1/i);
   if(a>1)g+=box(x,307-base-(j-1)*h-a,124,a-1,charge?rose:green,c,3);
  }
  g+=text(x+62,349,i?'שנה '+i:'התחלה',pale,26);
 }
 return g+foot(charge?'האחוז מחושב תמיד מההשקעה המקורית':'דוגמה להצטברות בשלוש השנים הראשונות',charge?gold:mint);
}

// At equality the bars have equal lengths. Taking the same strip from
// each side leaves cumulative net savings and the initial investment.
function balance(t,id){
 const original=id==='balance',expand=id==='expand',collect=id==='collect';
 const cut=collect?lerp(t,.46,1.56):0;
 const gap=expand?12*(lerp(t,.03,.85)-lerp(t,1.3,.85)):0;
 const left=collect||expand?1:lerp(t,0,original?1.7:2.4);
 const right=collect||expand?1:lerp(t,original?1.4:3,original?2:4.35);
 let g=head(original?'נקודת האיזון בסוללת הקבלים':collect?'מחסרים את החיוב משני האגפים':
   expand?'מפרידים בין המחיר לחיובים':'נקודת האיזון במערכת הסולארית')
   +text(168,95,original?'C'+sub('Wn'):'חיסכון מצטבר',mint,31)
   +text(550,95,original?'C'+sub('Qn'):'עלות מצטברת',gold,31);
 const saved=collect?119:207*left,paid=Math.min(119,207*right);
 const fee=Math.max(0,207*right-119)*(1-cut);
 if(saved>0)g+=box(26,332-saved,284,saved,green,mint,6);
 if(paid>0)g+=box(408,332-paid,284,paid,amber,gold,6);
 if(fee>0)g+=box(408,213-fee-gap,284,fee,rose,pink,6);
 if(collect&&fee>0)g+=box(26,213-fee,284,fee,rose,pink,6);
 if(collect||saved>125)g+=text(168,collect?281:244,collect?'חיסכון נטו':'חיסכון לפני חיובים',mint,27);
 if(paid>85)g+=text(550,281,'השקעה ראשונית',gold,27);
 if(fee>63&&cut<.2)g+=text(550,179-gap,'ריבית ופחת',pink,27);
 if(collect&&cut<.2)g+=text(168,179,'ריבית ופחת',pink,27);
 if(right===1)g+=text(359,250+40*cut,'=',pale,44);
 return g+foot(collect?'בכל שנה נשאר החיסכון פחות החיוב':expand?'ההשקעה משולמת פעם אחת':'משווים את הסכומים באותו מועד');
}

function solve(t){
 const k=lerp(t,.65,1.6);
 let g=head('כמה שנים של חיסכון נטו דרושות?')
  +text(69,209,'n',mint,49)+text(139,209,'=',pale,43)
  +box(260,74,350,83,amber,gold)+text(435,127,'השקעה בשקלים',gold,30)
  +line(183,193,183+506*k,193,pale,5)
  +box(183,221,228,99,green,mint)+text(297,261,'חיסכון שנתי',mint,26)
  +text(297,299,'לפני חיובים',mint,26)
  +text(436,281,'−',pale,38)
  +box(461,221,228,99,rose,pink)+text(575,261,'ריבית ופחת',pink,26)
  +text(575,299,'לשנה',pink,26);
 for(const [x,y,w,d,c] of [[260,167,350,1,gold],[183,339,228,4,mint],[461,339,228,6.5,pink]])
  g+=line(x,y,x+w*lerp(t,d,1.7),y,c,5);
 return g+foot('יש זמן החזר חיובי רק אם המכנה חיובי',mint);
}

// The only quantitative time plot. Both branches use the same scales.
// Compare cumulative savings AFTER the annual charge with a fixed target.
function crossing(t,id){
 const positive=['yearsDone','assumptions','paySum'].includes(id);
 const both=id==='paySum',outlay=50000,charge=outlay*5/100;
 const annual=positive?1060*12*.60-charge:0;
 const x=n=>111+46*n,y=v=>260-v*.0029;
 const n=12*lerp(t,0,id==='assumptions'?1.65:3);
 let g=head(both?'שני פירושים לעלות הייצור':'חיסכון מצטבר אחרי ריבית ופחת')
   +text(64,82,'₪',pale,29)+line(111,67,111,351,dim,4)
   +line(111,260,681,260,dim,4)+text(84,268,'0',pale,25)
   +line(111,y(outlay),670,y(outlay),gold,4,dashed)
   +text(57,124,'50,000',gold,24)+text(222,97,'השקעה',gold,26)
   +text(659,299,'שנים',pale,24);
 for(const yr of [3,6,12])g+=line(x(yr),255,x(yr),265,dim,4)+text(x(yr),248,yr+'',pale,24);
 if(positive){
  const when=outlay/annual;
  g+=line(x(0),y(0),x(n),y(n*annual),mint,7)
    +text(234,169,'זיכוי מלא',mint,26);
  if(n>=when)g+=line(x(when),y(outlay),x(when),260,mint,4,dashed)
    +dot(x(when),y(outlay),mint,10)+text(x(when),299,when.toFixed(2),mint,31);
 }
 if(!positive||both)g+=line(x(0),y(0),x(n),y(-n*charge),pink,7)
   +text(268,344,both?'עלות ייצור נוספת':'גירעון שנתי של 2,500 ש״ח',pink,25);
 const msg={negative:'החיוב השנתי מגדיל את הגירעון',never:'הגירעון גדל ואין נקודת החזר',
   yearsDone:'בנקודת החיתוך החיסכון מכסה את ההשקעה',
   assumptions:'בהנחת כיסוי מלא וחיסכון של 60 אג׳ לקוט״ש',
   paySum:'התוצאה תלויה בכיסוי ובפירוש התעריף'};
 return g+foot(msg[id],positive?mint:pink);
}

export function pay(t,id){
 if(['invest','mapCost','adapt'].includes(id))return transfer(t,id);
 if(id==='save')return lossArea(t);
 if(id==='capital'||id==='annualCost')return units(t,id==='capital');
 if(id==='savings'||id==='charge')return accumulated(t,id==='charge');
 if(['balance','new','expand','collect'].includes(id))return balance(t,id);
 if(id==='solve')return solve(t);
 return crossing(t,id);
}
