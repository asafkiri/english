import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow} from './board.mjs';

const ink='#091827', dash='stroke-dasharray="8 9"';
const beta=Math.sqrt(1*(1+1)*2/14);
const ring=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="5"/>';
function transformer(x,y,color){
  return ring(x-16,y,32,color)+ring(x+16,y,32,color);
}

// Separate switches isolate the second unit at both ends. Their closure
// changes how much of the same plant current flows through each branch.
function split(s,t){
  const on=s>=1049, moving=s===1045, k=on?1:moving?lerp(t,.2,1.2):0;
  const core=s>=1025&&s<1035||s>=1049&&s<1054;
  const winding=s>=1035&&s<1045||s===1061;
  const title=s<1013?'סעיף ג׳ · שני שנאים זהים':s<1023?'מתי כדאי לצרף את השנאי השני?':
    s===1023?'שני סוגי הפסדים בכל שנאי':core?'הפסדי ברזל · בכל ליבה מחוברת':
    winding?'הפסדי נחושת · חימום הליפופים':s===1045?'מחברים את השנאי השני':'חלוקת העומס בין שנאים זהים';
  let out=text(360,37,title,sky,29)+path('M33 189H123M123 109V269M597 109V269M597 189H687',pale,6)+
    text(70,155,'רשת',sky,25)+text(651,155,'מפעל',mint,25);
  for(const [i,y] of [109,269].entries()){
    const active=!i||k===1, col=active?mint:dim;
    out+=path('M123 '+y+'H179M233 '+y+'H312M408 '+y+'H487M541 '+y+'H597',col,4)+
      line(179,y,233,y-(i?38*(1-k):0),col,5)+line(541,y,487,y-(i?38*(1-k):0),col,5);
    for(const x of [179,233,487,541])out+=dot(x,y,col,6);
    if(core&&active)out+=box(344,y-35,32,70,gold+'66',gold,4);
    out+=transformer(360,y,winding&&active?pink:col)+text(360,y+65,'T'+(i+1),active?pale:dim,25);
    if(active){
      const fraction=on ? .5 : 1;
      out+=path('M237 '+y+'H309M411 '+y+'H484',pale,4+6*fraction,
        'stroke-dasharray="7 '+(25/fraction)+'" stroke-dashoffset="'+(-t*56%(7+25/fraction))+'"');
      if(s>=1059)out+=text(259,y-19,'I / 2',mint,26);
      if(core)out+=text(463,y-20,'2 kW',gold,25);
      if(winding)for(const x of [303,417]){
        const top=y-9+5*Math.sin(t*4);
        out+=path('M'+x+' '+top+'q-10-8 0-16t0-16',pink,4);
      }
    }
  }
  const note=s<1023?'22 / 0.4 kV     ·     1,600 kVA':s===1023?'ברזל בליבה · נחושת בליפופים':
    s<1035?'הפסד קבוע במתח ותדר קבועים':s<1045?'ההפסד גדל לפי ריבוע הזרם':
    s<1049?'אותו עומס כולל':s<1054?'שתי ליבות · כפליים הפסדי ברזל':
    s<1059?'כל שנאי מספק חצי מהעומס':s<1061?'שני חצאים של אותו זרם':'רבע מהפסד הנחושת בכל שנאי';
  return out+box(35,354,650,60,'#132c43')+text(360,394,note,core?gold:winding?pink:pale,28);
}

function crossing(s,t){
  const x=b=>83+594*b,y=p=>338-16*p;
  const low=s===1170,high=s===1176;
  const end=s===1065?lerp(t,0,2.4):1;
  let out=text(360,34,low?'מתחת לסף · שנאי אחד':high?'מעל הסף · שני שנאים':'הפסדי הספק באותו עומס כולל',sky,28);
  out+=line(104,69,153,69,gold,6)+text(237,77,'שנאי אחד',gold,24)+
    line(373,69,422,69,mint,6)+text(521,77,'שני שנאים',mint,24);
  out+=path('M83 78V338H689',pale,3)+text(40,54,'kW',pale,23);
  for(const n of [2,4,16])out+=text(48,y(n)+8,n,sky,22)+line(83,y(n),677,y(n),dim,1.5,dash);
  // Horizontal axis is the TOTAL apparent load divided by the rating of
  // a single transformer. Each of two identical units carries half.
  const loss=(n,b)=>n*(2+14*(b/n)**2);
  for(const n of [1,2]){
    const points=Array.from({length:101},(_,i)=>{
      const b=end*i/100;
      return (i?'L':'M')+x(b)+' '+y(loss(n,b));
    });
    out+=path(points.join(''),n===1?gold:mint,6);
  }
  const cx=x(beta),cy=y(loss(1,beta));
  if(end>=beta){
    out+=line(cx,cy,cx,338,pale,3,dash)+dot(cx,cy,pale,8);
    out+=ring(cx,cy,14+3*Math.sin(4*t),pale);
  }
  if(low||high){
    const b=beta+(low?-.32:.35)*lerp(t,0,1.75);
    out+=line(x(b),y(loss(1,b)),x(b),y(loss(2,b)),pale,3);
    for(const n of [1,2])out+=dot(x(b),y(loss(n,b)),n===1?gold:mint,(low?n===1:n===2)?11:6);
  }
  const label=s>=1164?'855.24 kVA':s>=1161?'β × 1,600 kVA':s>=1158?'β × Sₙ':s>=1150?'יחס העמסה':'הפסדים שווים';
  out+=box(106,119,267,61,'#132c43',sky)+text(239,159,label,pale,28);
  if(s>=1164)out+=line(239,181,cx-9,cy-16,sky,2.5,dash);
  return out+text(82,376,'0',sky,25)+text(676,376,'1',sky,25)+
    text(cx,376,s>=1146?'β = 0.53452':'β = ?',pale,28)+text(360,414,'מקדם העמסה ביחס לשנאי יחיד',sky,24);
}

// Follow each factor back to a physical quantity. The two twos in the
// numerator count different things and are deliberately different colours.
function factors(s,t){
  const step=s<1103?0:s<1108?1:s<1114?2:s<1134?3:4;
  const columns=[
    [128,sky,'לפני החיבור','N','1'],
    [360,mint,'אחרי החיבור','N + 1','1 + 1'],
    [592,gold,'ברזל בשנאי','ΔPfe','2 kW']
  ];
  let out=text(360,37,'מה נכנס מתחת לשורש?',pale,30);
  for(const [i,[x,c,label,symbol,value]] of columns.entries()){
    const selected=step===i+1||s===1089||s===1122||s===1141;
    out+=box(x-93,61,186,171,selected?c+'21':'#11283f',selected?c:dim)+
      text(x,96,label,c,24);
    const progress=selected?lerp(t,0,.85):1;
    if(i===2){
      out+=box(x-17,117,34,54,gold+'44',gold,3);
      for(const offset of [-1,1])out+=path('M'+(x+offset*37)+' '+(168-7*Math.sin(4*t))+'q-9-10 0-20t0-20',gold,4);
    }else{
      for(let j=0;j<=i;j++){
        const offset=i?(j?41:-41):0;
        out+='<g transform="translate('+(x+offset)+' 145) scale(.64)" opacity="'+(.3+.7*progress)+'">'+transformer(0,0,c)+'</g>';
      }
    }
    out+=text(x,213,step>i?(i===1&&s>=1122?'2':value):symbol,c,30);
  }
  for(const x of [244,476])out+=text(x,212,'×',pale,33);
  out+=line(36,250,684,250,pale,4);
  const denom=s>=1094;
  if(denom){
    out+=box(135,265,450,66,step===4?'#4a2e3d':'#142e46',step===4?pink:dim)+
      text(432,307,'נחושת בעומס נקוב',pink,25)+text(220,309,s>=1141?'14 kW':'ΔPcu,n',pink,27);
  }
  const note=s<1085?'מקדם ההעמסה לחיבור שנאי נוסף':s<1094?'במונה · מספר השנאים והפסדי הברזל':
    s<1103?'במכנה · הפסדי נחושת של שנאי אחד':s<1108?'סופרים את השנאים שכבר עובדים':
    s<1114?'מצרפים שנאי אחד לשנאי הקיים':s<1122?'משתמשים בהפסדי הברזל של שנאי אחד':
    s<1134?'שני שנאים · שני קילוואט ברזל ליחידה':s<1141?'גם במכנה מציבים בקילוואט':'כל המנה נמצאת מתחת לשורש';
  return out+text(360,389,note,pale,27);
}

function verify(s,t){
  const left=s>=1202,right=s>=1225;
  let out=text(360,36,'בדיקת ההפסדים בנקודת האיזון',sky,29)+
    box(35,62,26,24,gold)+text(135,83,'ברזל',gold,25)+box(226,62,26,24,mint)+text(319,83,'נחושת',mint,25)+
    text(553,84,'855.24 kVA',pale,28);
  const bar=(x,width,fe,cu,start)=>{
    const y=313,scale=26;
    const f=scale*fe*(s===start?lerp(t,0,.8):1);
    const copperStart=start===1202?1205:1229;
    const u=scale*cu*(s<copperStart?0:s===copperStart?lerp(t,0,.85):1);
    let bar=box(x-width/2,y-f,width,f,gold,'none',3)+box(x-width/2,y-f-u,width,u,mint,'none',3);
    if(f>37)bar+=text(x,y-f/2+9,fe+' kW',ink,24);
    if(u>=25)bar+=text(x,y-f-u/2+8,cu+' kW',ink,cu===1?20:25);
    return bar;
  };
  out+=path('M46 315H674',dim,3)+text(182,352,'שנאי אחד',gold,26)+text(531,352,'שני שנאים',mint,26);
  if(left)out+=bar(182,178,2,4,1202);
  else out+=transformer(182,274,gold)+arrow(182,151,182,228,gold,t,0,9)+text(182,136,'β',gold,28);
  if(s>=1210)out+=text(182,141,'6 kW',pale,29);
  if(s<1213){
    out+=text(531,136,'β',mint,28)+path('M531 150V175H457M531 175H604',mint,5);
    for(const x of [457,604])out+=arrow(x,175,x,228,mint,t,0,5)+transformer(x,274,mint);
  }else{
    for(const x of [457,604]){
      if(right)out+=bar(x,120,2,1,1225);
      else out+=transformer(x,274,mint);
      if(s>=1231)out+=text(x,219,'3 kW',pale,25);
      else if(s>=1218&&!right)out+=text(x,219,'β / 2',mint,25);
    }
  }
  if(s>=1234){
    const r=lerp(t,0,1.05);
    out+=line(397,166,397+269*r,166,pale,3)+line(397,166,397,185,pale,3)+line(666,166,666,185,pale,3)+
      text(531,141,'2 × 3 = 6 kW',pale,28);
  }
  const label=s<1197?'הפסד קבוע ועוד הפסד תלוי עומס':s<1202?'β² = 4 / 14':s<1213?'כל העומס על שנאי אחד':
    s<1225?'מחצית הזרם לכל שנאי':s<1234?'סוכמים את הפסדי שתי היחידות':'הפסד כולל שווה בשתי החלופות';
  return out+text(360,408,label,pale,27);
}

export function transformerBoard(s,t){
  if(s<1065)return split(s,t);
  if(s>=1077&&s<1146)return factors(s,t);
  if(s<1189)return crossing(s,t);
  return verify(s,t);
}
