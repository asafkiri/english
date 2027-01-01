// Spring A 2025, 97162, question 2. Keep the orientation of the original
// one-line diagram, including the horizontal tie between BB2 and BB1.
import {arrow,box,dim,dot,flow,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const panel='#17354d',metal='#a6bfd4';
// Rounded to the precision heard in the recording, in transformer order.
const branchKA=['9.6671','38.5649'];
const has=(id,list)=>list.split(' ').includes(id);
const head=(s,c=pale)=>text(360,35,s,c,31);
const foot=(s,c=pale)=>box(9,368,702,56,panel)+text(360,406,s,c,30);
const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5"/>`;
const bolt=(x,y,t)=>`<g transform="translate(${x} ${y})">`
 +ring(0,0,24+7*lerp(t,0,.55),pink)
 +'<path d="M3 -21L-14 4H-3L-7 22L14 -4H3Z" fill="'+pink+'"/></g>';
const trace=(x,y,u,v,c,t)=>flow('M'+x+' '+y+'L'+u+' '+v,t,c);
const focus=(x,y,w,h,c,t)=>box(x,y,w,h,'none',c,16)
 .replace('stroke-width="2"',`stroke-width="4" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-lerp(t,0,1.3)}"`);

// With Q1 closed the source impedance belongs upstream of the split.
// The counterexample has two separate sources and no common node A.
function equivalent(t,id){
 const wrong=id==='wrong',ask=id==='summary',sum=has(id,'sum total');
 const label=wrong?'כך מתקבלים שני מקורות נפרדים':ask?'איפה מתפצלים המסלולים?':
  sum?'עכבה שקולה עד הקצר':'עכבת המקורות משותפת לשני הענפים';
 const c=wrong?pink:mint;
 const supply=y=>ring(47,y,29,c)+path('M28 '+y+'q10 -24 19 0t19 0',c,4)
  +line(76,y,108,y,c,5)+box(108,y-33,125,66,panel,c)
  +text(170,y+11,'jX′ᴀ',c,33);
 let g=head(label,wrong?pink:pale);
 if(!wrong){
  g+=supply(211)+trace(233,211,299,211,c,t)+text(171,151,'מקורות',c,27)
   +text(259,275,'A',mint,33)+line(299,110,299,312,mint,8)+dot(299,211,mint,9);
  if(!ask)g+=arrow(238,211,290,211,c,t);
 }
 for(const [y,z,desc,color] of [[110,'Z₁','TR1 + L',sky],[312,'Z₂','TR2',gold]]){
  const start=wrong?233:299;
  if(wrong)g+=supply(y);
  g+=trace(start,y,395,y,color,t)+arrow(start,y,383,y,color,t,.3,5)
   +box(395,y-32,126,64,panel,color)+text(458,y+12,z,color,33)
   +text(458,y===110?180:261,desc,color,27)
   +flow('M521 '+y+'H591V211',t,color);
 }
 g+=dot(591,211,pale)+trace(591,211,648,211,pale,t)+bolt(678,211,t);
 if(wrong)g+=line(134,191,176,231,pink,7)+line(134,231,176,191,pink,7);
 if(sum)g+=text(655,158,'IΣ',pale,31);
 return g+foot(wrong?'שכפול עכבת המקורות משנה את המעגל':ask?'עקבו מהגנרטורים עד לשני השנאים':
   'המקורות בטור עם שני הענפים שבמקביל',c);
}

function comparison(t){
 let g=head('הזרם במקשר בכל אחד משני הקצרים');
 for(const [i,[fault,branch,value,c]] of [
  ['BB1','I₂',branchKA[1],gold],['BB2','I₁',branchKA[0],sky]
 ].entries()){
  const y=100+137*i;
  g+=text(77,y,fault,pale,33)+text(189,y,branch,c,33)+text(675,y,value+' kA',c,33,'end')
   +box(37,y+21,646,37,panel)+box(37,y+21,646*value/40*lerp(t,i*.25),37,c);
 }
 return g+foot('בוחרים כושר ניתוק לפי הזרם הגדול יותר',gold);
}

const captions={
 intro:'האם כל זרם הקצר עובר במקשר?',paths:'שני ענפים מזינים את אותה נקודת קצר',
 open:'המקשר פתוח בין פסי המתח הנמוך',gen:'שני הגנרטורים מחוברים לאותו פס',
 tr:'כל שנאי מזין פס נפרד',bus:'רק השנאי העליון מחובר לפס התקלה',
 model:'המסלול מהמקורות עד למקום הקצר',a:'הקצר נמצא לפני שני השנאים',
 sources:'שני הגנרטורים מזינים את הקצר',parallel:'שני היגבי הגנרטורים במקביל',
 b:'שני הגנרטורים מזינים את השנאי העליון',level:'משקפים את עכבת המקורות לצד התקלה',
 c:'מוסיפים משרן בטור לשנאי העליון',lower:'המשרן מגביל את הזרם בפס העליון',
 d:'במצב הרגיל המקשר פתוח',dOpen:'במצב הרגיל המקשר פתוח',
 dClosed:'סוגרים את המקשר לצורך הבדיקה',branch:'המשרן נמצא רק בענף העליון',
 divider:'זרם הענף התחתון עובר דרך המקשר',firstDirect:'הענף העליון מזין את הקצר ישירות',
 firstCross:'הענף התחתון מזין את הקצר דרך המקשר',reverse:'כעת הענף העליון מזין דרך המקשר',
 e:'חוזרים למקשר פתוח ומשווים את האיורים'
};

function diagram(t,id){
 const first=has(id,'correct firstSetup firstResult'),second=has(id,'secondSetup secondResult');
 const atA=has(id,'a sources parallel');
 const at2=second||id==='reverse';
 const at1=first||has(id,'intro paths bus b level c lower divider firstDirect firstCross e');
 const closed=first||at2||has(id,'intro paths dClosed branch divider firstDirect firstCross');
 const coil=closed||has(id,'c lower d dOpen e');
 const split=closed&&(at1||at2),fault=atA||at1||at2;
 const upper=at1||at2||has(id,'tr branch dClosed'),lower=split||has(id,'tr branch dClosed');
 const upperColor=upper?sky:metal,lowerColor=lower?gold:metal;
 const through=at2?sky:gold;
 const title=atA?'קצר בפס A':at2?'קצר בפס BB2':at1?'קצר בפס BB1 בנקודה B':
  closed?'שני השנאים במקביל':'משטר עבודה רגיל';
 let g=head(title,atA?mint:pale);
 const active=fault||id==='gen';
 const source=active?mint:metal;
 // When the lower bus is faulted the contribution from TR1 runs down
 // BB1 and back through the tie. The direct contribution never crosses it.
 g+=line(173,93,173,331,source,11)+text(173,76,'A',source,30)
  +line(615,93,615,331,upperColor,11)+text(615,76,'BB1',upperColor,30)
  +line(433,238,433,331,lowerColor,11)+text(433,218,'BB2',lowerColor,30);
 if(atA)g+=trace(173,125,173,181,mint,t)+trace(173,287,173,237,mint,t)
  +arrow(173,133,173,174,mint,t,.2,4)+arrow(173,279,173,244,mint,t,.2,4);
 if(at1&&!closed)g+=trace(173,287,173,125,mint,t)+arrow(173,255,173,183,mint,t,.1,5);
 for(const [y,n,c,live] of [[125,1,upperColor,at1||at2],[287,2,lowerColor,split]]){
  g+=ring(56,y,38,source)+text(56,y+10,'G'+n,source,30)
   +(active?trace(94,y,173,y,source,t)+arrow(97,y,157,y,source,t,0,5):line(94,y,173,y,source,5))
   +dot(173,y,source,7)
   +(live?trace(173,y,239,y,c,t):line(173,y,239,y,c,5))
   +ring(271,y,32,c)+ring(312,y,32,c)+text(291,n===1?76:235,'TR'+n,c,29);
  if(live)g+=arrow(183,y,231,y,c,t,.2,5);
 }
 if(coil){
  // Four turns occupy the only connection in the upper branch.
  const first='M344 125H389',turns='M389 125'+'a14 19 0 0 1 28 0'.repeat(4);
  g+=text(445,74,'משרן',upperColor,27)
   +(at1||at2?flow(first,t,sky)+flow(turns,t,sky)+trace(501,125,615,125,sky,t):
    path(first,upperColor,5)+path(turns,upperColor,5)+line(501,125,615,125,upperColor,5));
 }else g+=at1?trace(344,125,615,125,sky,t):line(344,125,615,125,upperColor,5);
 if(at1||at2)g+=arrow(519,125,594,125,sky,t,.4,5);
 g+=split?trace(344,287,433,287,gold,t)+arrow(350,287,418,287,gold,t,.35,5):
  line(344,287,433,287,lowerColor,5);
 if(split){
  const [start,end]=at2?[615,433]:[433,615];
  g+=trace(start,287,end,287,through,t)
   +arrow(at2?572:476,287,at2?476:572,287,through,t,.55,6)
   +text(526,251,at2?'I₁':'I₂',through,31);
 }else{
  g+=line(433,287,486,287,lowerColor,5)+line(559,287,615,287,upperColor,5)
   +line(486,287,closed?559:545,closed?287:248,closed?mint:pale,6);
 }
 for(const x of [486,559])g+=dot(x,287,closed?(split?through:mint):pale,7);
 g+=text(525,348,closed?'Q1 סגור':'Q1 פתוח',split?through:pale,28);
 if(atA)g+=bolt(173,209,t);
 if(at1){
  g+=trace(615,125,615,181,sky,t)+text(673,218,'B',pink,30);
  g+=arrow(615,133,615,174,sky,t,.6,4);
  if(split)g+=trace(615,287,615,237,gold,t)+arrow(615,279,615,244,gold,t,.7,4);
  g+=bolt(615,209,t);
 }else if(at2){
  g+=trace(615,125,615,287,sky,t)+arrow(615,140,615,245,sky,t,.3,5)
   +bolt(433,287,t);
 }
 if(id==='level')g+=text(99,215,'6.9 kV',mint,27)+text(489,172,'400 V',sky,27);
 if(has(id,'open d dOpen dClosed'))g+=focus(462,229,122,82,closed?mint:gold,t);
 if(id==='model')g+=focus(127,49,92,307,mint,t)+focus(576,49,99,307,sky,t-1.35);
 if(has(id,'tr branch')){
  g+=focus(222,85,coil?293:139,80,sky,t)+focus(222,245,139,82,gold,t-1.35);
  if(id==='branch')g+=text(292,193,'Z₁ = TR1 + L',sky,26)+text(292,355,'Z₂ = TR2',gold,26);
 }
 if(id==='firstDirect'||id==='firstCross'||first||at2){
  const high=id==='firstDirect'||at2;
  g+=focus(216,high?84:245,high?300:152,82,high?sky:gold,t);
  g+=text(288,high?196:355,high?'I₁':'I₂',high?sky:gold,28);
 }
 const result=id==='firstResult'||id==='secondResult';
 if(first||second){
  const label=first?'I₂':'I₁',opposite=first?'Z₁':'Z₂';
  if(result)return g+foot('Q1   ·   |'+label+'| ≈ '+branchKA[first?1:0]+' kA',through);
  return g+box(9,368,702,56,panel)+text(167,407,label,through,33)
   +arrow(207,396,281,396,pale,t,.15,5)+text(374,405,'במונה',pale,28)
   +text(536,407,opposite,first?sky:gold,33);
 }
 return g+foot(captions[id],split?through:pale);
}

export function grid(t,id){
 if(has(id,'eq sum total summary wrong once'))return equivalent(t,id);
 if(id==='rating')return comparison(t);
 return diagram(t,id);
}
