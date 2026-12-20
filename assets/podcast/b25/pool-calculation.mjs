import {box,dot,gold,lerp,line,mint,pale,sky,text,cards as stack} from './board.mjs';

const lists={
 prepare:[['דף ההמחשה','איור 8 · תוכנית הבריכה'],['נוסחאון מה״ט · פברואר 2026','עמ׳ 19 · תאורת חוץ'],['מחשבון מדעי','מצב מעלות']],
 method:[['מבקשים הארה בנקודה','בוחרים את הגופים המתאימים'],['מבט על','מרחק אופקי עד הנקודה'],['מבט מהצד','זווית מהאנך והצבה בנוסחה']],
 end:[['שטף והספק של גוף אחד','33,356 lm   •   333.56 W'],['הארה בשפה מגופים 5 ו־6','99.57 lx'],['השטח שמחוץ למים','אזור 1'],['מאחורי אשנב אטום','שלוש חלופות לפי תקנה 2(2)']]
};
// The first item is the current operation, followed by the keys in input order.
// The timestamps are offsets within the spoken cue, never wall-clock delays.
const steps={
 degrees:['DEG','מצב מעלות',['MODE','DEG'],[1,4]],
 tanKeys:['tan⁻¹(6 ÷ 6)','הזווית הראשונה',['SHIFT','TAN','6','÷','6',')','='],[1.4,3.1,5.5,6.3,6.9,8,11]],
 diagonalKeys:['√(6² + 7²)','אלכסון במבט על',['√','6','x²','+','7','x²','='],[1,4.9,5.5,6.2,6.6,6.9,7.5]],
 farKeys:['tan⁻¹(Ans ÷ 6)','האלכסון שמור במחשבון',['SHIFT','TAN','Ans','÷','6',')','='],[.1,.6,3,6.4,7.2,8,12]],
 numerator:['200 × 6²','מונה',['200','×','6','x²','='],[3.7,4.8,5.2,5.6,6]],
 parentheses:['7200 ÷ ( … + … )','מכנה אחד לשתי התרומות',['÷','(','קרובים','+','רחוקים',')'],[0,.6,1.6,2.4,3,4]],
 powerKey:['(cos(45°))³','מעלים את ערך הקוסינוס בחזקה',['cos','45',')','xʸ','3'],[1,2.3,4.8,6.6,7.6]],
 quotient:['7200 ÷ Ans','לאחר חישוב המכנה כולו',['7200','÷','Ans','='],[.6,1.4,2.2,3.8]],
 fluxKeys:['Ans × 2 × π','עוצמה כפול זווית מרחבית',['Ans','×','2','×','π'],[.2,1.4,2,2.5,2.9]],
 powerKeys:['33356 ÷ 100','שטף אור חלקי נצילות אורית',['33356','÷','100','='],[.4,2.8,3.5,6]],
 dbKeys:['√(6² + 1.5²)','אלכסון עד שפת הבריכה',['√','6','x²','+','1.5','x²','='],[.7,1,1.5,1.9,2.4,3.5,4.2]],
 angleBKeys:['tan⁻¹(Ans ÷ 6)','זווית מהאנך עד הקרן',['SHIFT','TAN','Ans','÷','6',')','='],[.2,.6,1.5,3,4.5,5.5,6.7]],
 numeric:['2 × 5308.78','גופים 5 ו־6',['2','×','5308.78'],[4.6,6,6.5]],
 cosB:['× (cos(45.86825°))³','סוגרים לפני החזקה',['×','(','cos','45.86825',')',')','xʸ','3'],[0,1,2,3.3,6.6,8.3,10.3,10.7]],
 heightB:['÷ 6²','מחלקים בריבוע הגובה',['÷','6','x²','='],[.3,1.2,1.6,2.6]]
};
function keys(t,id){
 const [display,label,tokens,times]=steps[id];
 const widths=tokens.map(k=>Math.max(68,k.length*16+20));
 let x=(720-widths.reduce((a,b)=>a+b,0)-8*(widths.length-1))/2;
 const current=times.findLastIndex(s=>s<=t);
 let s=text(360,55,label,pale,31)+box(22,87,676,132,'#122e40',sky)+text(360,169,display,mint,43);
 for(const [i,k] of tokens.entries()){
  const c=i===current?gold:i<current?mint:pale;
  s+=box(x,260,widths[i],75,i===current?'#584421':'#1c3851',c,10)+text(x+widths[i]/2,308,k,c,26);
  x+=widths[i]+8;
 }
 return s+text(360,396,id==='degrees'?'חפשו את הסימון על הצג':'סדר ההקלדה משמאל לימין',sky,26);
}

const outcome={
 sum:'E = E₃ + E₄ + E₁ + E₂ + E₅ + E₆',all:'200 lx',multiply:'200 × 6² = 7200',factor:'7200 = I × ( … + … )',
 divide:'I = 7200 ÷ ( … + … )',firstTerm:'2 × (cos(45°))³',secondTerm:'4 × (cos(56.94427°))³',
 denominator:'0.707107 + 0.649136 ≈ 1.356243',calc:'I ≈ 5308.78 cd',verify:'104.27 + 95.73 = 200 lx'
};
function combine(t,id){
 const check=id==='verify', den=id==='denominator';
 let s='';
 for(const [i,group] of [[3,4],[1,2,5,6]].entries()){
  const x=i?532:188, muted=i?id==='firstTerm':id==='secondTerm';
  const c=muted?'#92a1b2':i?gold:mint;
  s+=box(x-161,16,322,243,'#142c41',c)
    +text(x,56,i?'ארבעה רחוקים':'שניים קרובים',c,28);
  for(const [j,n] of group.entries()){
   const u=x+(j-(group.length-1)/2)*72;
   s+=dot(u,104,c,24)+text(u,113,String(n),'#102334',26);
   const f=lerp(t,i*.35,.8);
   s+=line(u,133,u+(x-u)*f,133+52*f,c,4);
  }
  s+=dot(x,185,c,5)+text(x,232,check?(i?'95.73 lx':'104.27 lx'):den?(i?'0.649136':'0.707107'):i?'56.94427°':'45°',c,29);
 }
 s+=text(360,304,check?'בדיקה בנקודה A':den?'סכום המקדמים':id==='calc'?'עוצמה לגוף אחד':'מחברים את התרומות במרכז',pale,26);
 return s+text(360,377,outcome[id],gold,outcome[id].length>25?31:37);
}
export const calculationArt={cards:(t,id)=>stack(lists[id],t),keys,combine};
