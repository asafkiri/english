// Spring A 97162 Q1, table B. Keep the two readings of the tariff
// separate and show only amounts available at each point in the audio.
import {arrow,box,dim,dot,gold,lerp,line,mint,pale,pink,sky,text} from './board.mjs';
import {pay as shared} from '../a25/solar-balance.mjs';

const panel='#153147',green='#104f4c',amber='#614422',rose='#603344';
const head=s=>text(360,40,s,pale,31);
const foot=(s,c=pale)=>box(8,370,704,54,panel)+text(360,407,s,c,28);
const dashed='stroke-dasharray="8 9"';
const month=1060,year=month*12,B=50000,rate=5,charge=B*rate/100;
const price=.60,gross=year*price,net=gross-charge;
const num=n=>n.toLocaleString('en-US');

function calendar(t,id){
 const single=id==='month',annual=id==='year';
 let g=head(single?'צריכת הבית בחודש מייצג':'צריכה שנתית לפי טבלה ב׳');
 for(let i=0;i<12;i++){
  const x=34+166*(i%4),y=67+96*Math.floor(i/4);
  const k=annual?1:single?(i?0:lerp(t,0,.56)):lerp(t,i*.22,.47);
  g+=box(x,y,151,86,panel,dim);
  if(!k)continue;
  g+=box(x,y,151*k,86,green,mint)+text(x+75,y+30,'חודש '+(i+1),pale,24);
  if(k>.72)g+=text(x+75,y+67,num(month),mint,30);
 }
 return g+foot(annual?num(year)+' kWh':single?num(month)+' kWh':'אותה צריכה בקוט״ש בכל אחד מ־12 החודשים',mint);
}

// These bars illustrate the equality, without implying a known payback time.
function balance(t,id){
 const remove=id==='collect',expand=id==='expand';
 const k=lerp(t,.15,1.75),gap=expand?10*lerp(t,0,.65):0;
 const base=remove||expand?1:k,extra=remove?1-k:base;
 const h=119*base,a=80*extra;
 let g=head(remove?'מפחיתים את החיוב משני הצדדים':expand?'מפרידים בין ההשקעה לחיוב השנתי':'מתי החיסכון מכסה את העלות?')
  +text(168,95,'חיסכון מצטבר',mint,30)+text(551,95,'עלות מצטברת',gold,30)
  +box(24,337-h-(remove?0:a),288,h+(remove?0:a),green,mint,5)
  +box(407,337-h,288,h,amber,gold,5)
  +box(407,337-h-a-gap,288,a,rose,pink,5);
 if(remove)g+=box(24,337-h-a,288,a,rose,pink,5);
 if(a>59){
  g+=text(551,307-h-gap,'ריבית ופחת',pink,28);
  if(remove)g+=text(168,307-h,'ריבית ופחת',pink,28);
 }
 if(base>.77)g+=text(168,287,remove?'חיסכון נטו':'ΔW × M × n',mint,30)
  +text(551,287,'B = '+num(B)+' ₪',gold,29)+text(360,285,'=',pale,43);
 return g+foot(remove?'נותר החיסכון השנתי נטו כפול מספר השנים':
  id==='equal'?'משווים את הסכומים באותו מועד':
  'בכל שנה מחייבים 5% מההשקעה המקורית');
}

function tariff(t,id){
 const zero=id==='zero';
 let g=head('מחיר לקוט״ש לפי כותרות הטבלה');
 for(const [i,[label,c]] of [['קנייה מהרשת',mint],['ייצור עצמי',pink]].entries()){
  const x=36+i*362;
  g+=text(x+140,113,label,c,30)+box(x,147,282,88,panel,dim)
   +box(x,147,282*lerp(t,i*.43,1.16),88,i?rose:green,c)
   +text(x+141,204,price.toFixed(2)+' ₪',pale,36)
   +arrow(x+141,246,332+i*56,313,c,t,.45,6);
 }
 return g+text(358,204,'−',pale,43)
  +foot(zero?'M = 0 ₪ / kWh':'כמה נשאר לאחר הפחתת עלות הייצור?',zero?gold:pale);
}

function fee(t,id){
 const h=lerp(t,0,1.4);
 let g=head('ריבית ופחת בכל שנה')+text(360,108,'B = '+num(B)+' ₪',gold,35);
 // One twentieth of the initial outlay, charged each year.
 for(let i=0;i<20;i++)g+=box(42+32*i,145,29,86,i===0?rose:amber,i===0?pink:gold,4);
 g+=arrow(57,239,57+136*h,298,pink,t,0,6)+text(267,317,rate+'%',pink,38);
 if(id==='fee')g+=text(495,317,num(charge)+' ₪',pink,36);
 return g+foot('האחוז חל על ההשקעה הראשונית');
}

function offset(t,id){
 const show=id==='gross';
 let g=head('תרחיש חלופי · כיסוי מלא של הצריכה')
  +text(360,102,'צריכה שנתית',sky,30)+box(48,122,624,67,panel,sky)
  +text(360,166,num(year)+' kWh',sky,32)
  +text(360,246,'אנרגיה שמקבלים עליה זיכוי',mint,29)
  +box(48,266,624,67,panel,dim)+box(48,266,624*lerp(t,0,1.72),67,green,mint)
  +text(360,310,'ΔW = '+num(year)+' kWh',mint,32);
 return g+foot(show?'0.60 ₪ / kWh  →  '+num(gross)+' ₪':'מניחים שאין עלות ייצור נוספת לקוט״ש',gold);
}

function plot(t,id){
 const final=id!=='never';
 const x=n=>113+n*46,y=v=>258-.0029*v,n=12*lerp(t,0,2.2);
 let g=head('חיסכון מצטבר בשקלים אחרי ריבית ופחת')
  +line(x(0),70,x(0),353,dim,4)+line(x(0),y(0),688,y(0),dim,4)
  +text(57,124,num(B),gold,25)+text(220,97,'השקעה',gold,27)
  +line(x(0),y(B),683,y(B),gold,4,dashed)+text(80,267,'0',pale,27)
  +line(x(0),y(0),x(n),y(-charge*n),pink,7)
  +text(207,345,'−'+num(charge)+' ₪',pink,28)+text(312,345,'לשנה',pink,28)
  +text(657,296,'שנים',pale,26);
 if(final){
  const when=B/net;
  g+=line(x(0),y(0),x(n),y(n*net),mint,7)
   +text(194,166,'+'+num(net)+' ₪',mint,28)+text(300,166,'לשנה',mint,28);
  if(n>=when)g+=dot(x(when),y(B),mint,10)+line(x(when),y(B),x(when),y(0),mint,4,dashed)
   +text(x(when),299,when.toFixed(2),mint,31);
 }
 return g+foot(final?'רק בתרחיש הכיסוי המלא מתקבל כאן החזר':'לפי הכותרות נוצר גירעון ואין החזר',final?mint:pink);
}

export function pay(t,id){
 switch(id){
  case 'month':case 'months':case 'year':return calendar(t,id);
  case 'save':return shared(t,'annualCost');
  case 'equal':case 'balance':case 'expand':case 'collect':return balance(t,id);
  case 'fraction':return shared(t,'solve');
  case 'literal':case 'zero':return tariff(t,id);
  case 'minus':case 'fee':return fee(t,id);
  case 'assume':case 'gross':return offset(t,id);
  case 'never':case 'answer':case 'confirm':case 'end':return plot(t,id);
 }
}
