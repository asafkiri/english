// Equivalent circuit for a single phase. Only the four branch impedances
// collapse into one. The incoming and outgoing conductors never change scale.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow} from './board.mjs';
const ink='#17344c';
const group=(content,k)=>`<g opacity="${k}">${content}</g>`;
const micro=(x,y,w,label,c)=>box(x-w/2,y-24,w,48,ink,c,8)+text(x,y+10,label,c,29);
const reading=(x,y,title,value,c)=>text(x,y,title,pale,26)+text(x,y+49,value,c,34);
function network(id,t){
  const collapse=id==='equivalent'?lerp(t,.45,2.4):+['whole','total-i','not-rating','quarter','once','remember-i','remember-four'].includes(id);
  const show=['total-i','not-rating','where-four','quarter','once','remember-i','remember-four'].includes(id);
  const n=1-collapse;
  const y=191,u=170,v=550;
  let out=text(360,40,show?'I = 435.47 A':'115 m',gold,37);
  out+=box(9,139,95,106,ink,sky)+text(56,183,'רשת',sky,25)+text(56,221,'400 V',pale,26)
     +box(616,139,95,106,ink,mint)+text(663,202,'לוח',mint,30);
  out+=flow('M104 191H170',t,gold)+flow('M550 191H616',t,gold)
    +path('M128 177l21 14-21 14 M572 177l21 14-21 14',gold,5);
  for(const x of [u,v])out+=line(x,y-90*n,x,y+90*n,sky,6);
  for(let j=0;n>0&&j<4;j++){
    const cy=y+(j-1.5)*60*n;
    out+=group(flow('M170 '+cy+'H550',t,sky)+dot(u,cy,sky,7)+dot(v,cy,sky,7)
     + (collapse<.18?group(micro(360,cy,196,id==='branches'?'I / 4':'R₁  +  jX₁',pale),1-collapse/.18):''),n);
  }
  if(collapse)out+=group(flow('M170 191H550',t,mint),collapse);
  if(collapse>.7)out+=group(micro(360,191,210,'Rʟ  +  jXʟ',mint)
    +text(360,124,'קו שקול אחד',mint,29)
    +text(360,275,id==='not-rating'?'דירוג המפסק הוא 500 אמפר':'Rʟ = R₁ / 4  │  Xʟ = X₁ / 4',pale,31),lerp(collapse,.7,.3));
  if(id==='once'||id==='remember-four')return out+micro(230,360,238,'I = 435.47 A',mint)+micro(511,360,170,'I / 4',pink)+line(448,385,571,335,pink,6);
  const msg={voltage:'ארבעה מסלולים באותו אורך','which-i':'איזה זרם נכנס לפני הפיצול?',branches:'בכל מסלול רבע מזרם הקו',equivalent:'אותו מפל מתח בין שני הקצוות',whole:'זרם הלוח כולו עובר בקו השקול','total-i':'זרם העבודה מסעיף א׳','not-rating':'במפל המתח משתמשים בזרם העבודה','where-four':'כמה מסלולים חולקים את הזרם?',quarter:'החלוקה בארבע כבר נכללה בעכבה','remember-i':'זרם הלוח לפני הקיזוז'};
  return out+text(360,369,msg[id],mint,31);
}

function formula(id,t){
  if(id==='locate'||id==='book'){
    // A navigation aid, with the exact printed equation in the player's math area.
    const k=lerp(t,.4,1.5);
    return box(42,14,636,400,'#eff6fc',sky,15)+text(360,68,'עמוד 6   ·   סעיף 2.1','#143853',34)
      +text(360,115,'חישוב שטח חתך לפי מפל מתח מותר','#214361',27)
      +line(77,140,643,140,dim,2)+text(360,186,'הגורם בתחילת כל שורה','#214361',27)
      +text(490,251,'רשת חד־מופעית',dim,28)+text(190,251,'2 × I',dim,28)
      +box(62,287,596*k,82,'#b7efdf','none',12)
      +text(490,340,'רשת תלת־מופעית','#045950',30)+text(190,340,'√3 × I','#075750',29);
  }
  const right=id==='terms', left=id==='formula';
  let out=text(360,52,'נוסחת קנאפ · רשת תלת־מופעית',gold,31);
  out+=micro(110,183,156,'√3 · I',left?gold:pale)+text(211,193,'×',pale,32)
    +micro(344,183,174,'Rʟ · cos φ',sky)+text(458,194,'+',pale,37)+micro(576,183,174,'Xʟ · sin φ',mint)
    +text(239,196,'(',gold,48)+text(684,196,')',gold,48);
  out+=arrow(110,214,110,267,gold,left?t:60,0,4)+text(110,305,'זרם הקו',gold,27);
  if(right)out+=arrow(344,214,344,267,sky,t,0,4)+text(344,305,'התנגדות',sky,27)+arrow(576,214,576,267,mint,t,2.2,4)+text(576,305,'היגב',mint,27);
  return out+text(360,390,right?'מחברים את שני האיברים בסוגריים':'כופלים את כל הסוגריים בזרם ובשורש שלוש',pale,27);
}
const components={
 rho:['Al','ρ = 1 / 34','Ω · mm² / m'],length:['l = 115 m','A = 185 mm²','R₁ = ρ · l / A'],
 'r-one':['R₁','115 ÷ (34 × 185)','Ω'],'r-value':['R₁','0.018283 Ω','מסלול אחד'],
 r:['R₁ = 0.018283 Ω','Rʟ ≈ 0.00457075 Ω','÷ 4'],
 'x-unit':['x₀ = 0.1 Ω/km','X₁ = x₀ · l','Ω/km × km = Ω'],km:['115 m','0.115 km','÷ 1000'],
 'x-one':['X₁','0.1 × 0.115','0.0115 Ω'], x:['X₁ = 0.0115 Ω','Xʟ = 0.002875 Ω','÷ 4']
};
function component(id,t){
  const [a,b,c]=components[id],eq=id==='r'||id==='x',convert=eq||id==='km';
  const col=['x-unit','km','x-one','x'].includes(id)?mint:sky;
  let out=text(360,51,a,col,34);
  const d=eq?1-lerp(t,.2,1.7):0;
  for(let i=0;i<(eq?4:1);i++){
    const y=169+(i-1.5)*50*d;
    out+=line(60,169,60,y,col,5)+line(660,169,660,y,col,5)
      +flow('M60 '+y+'H660',t,col)+dot(60,y,pale)+dot(660,y,pale);
  }
  if(!convert)out+=path('M60 115V87M60 101H660M660 87V115',dim,3)+text(360,146,'115 m',pale,27);
  else out+=micro(360,169,165,c,gold);
  out+=text(360,316,b,col,38);
  return out+text(360,387,eq?'ארבעת המסלולים יחד':convert?'אורך כל מסלול בקילומטרים':c,pale,29);
}

function calc(id,t){
  const i=['deg','keys','cos','sin','close'].indexOf(id);
  if(id==='phi')return reading(180,73,'זרם כולל','435.47 A',gold)+reading(540,73,'זווית הלוח','33.872°',gold)
    +line(52,185,668,185,dim,3)+reading(188,274,'התנגדות שקולה','4.571 mΩ',sky)+reading(532,274,'היגב שקול','2.875 mΩ',mint);
  const seq=[['√3',' × ','435.47',' × ('],['0.004571',' × ','cos(','33.872°)'],['+ 0.002875',' × ','sin(','33.872°)']];
  const times=[[0,1,1.55,4.6],[0,2.2,3,4.4],[0,2.7,3.5,4.8]];
  let out=box(20,17,680,285,'#102b41',dim)+micro(92,57,106,'DEG',gold)+text(420,66,'דיוק מלא בזיכרון המחשבון',pale,24);
  if(!i)out+=text(360,170,'φ ≈ 33.872°',mint,40)+text(360,244,'מציבים זווית במעלות',pale,29);
  for(let j=0;j<Math.min(3,i);j++){
    const s=seq[j].filter((_,a)=>i>j+1||t>=times[j][a]).join('');
    out+=text(59+(j?35:0),133+j*65,s+(j===2&&i===4?' )':''),[gold,sky,mint][j],32,'start');
  }
  ['DEG','√','×','(','cos','+','sin',')','='].forEach((key,j)=>{
    const active=j===[0,t<1?1:t<4.6?2:3,t<3?2:4,t<2.7?5:6,t<1?7:8][i],x=59+j*75;
    out+=box(x-34,334,68,64,active?mint:ink)+text(x,375,key,active?'#102b41':pale,25);
  });
  return out;
}

function compare(id,t){
  const hasPercent=['result','limit','answer-b'].includes(id),limit=['limit','answer-b'].includes(id);
  const a=limit?'4.07 V':hasPercent?'1.02%':'4.07 V',b=limit?'12 V':'3%';
  let out=reading(175,50,'מפל מחושב',a,mint)+reading(547,50,'גבול בשאלה',b,gold);
  if(id==='drop'||id==='units')return out+text(360,216,'?',gold,53)+text(360,318,'איזו המרה תאפשר להשוות?',pale,31);
  if(!hasPercent)return out+arrow(174,120,174,205,sky,t)+micro(360,241,563,id==='ans'?'Ans  ÷  400  ×  100  =':'ΔU% = (ΔU / U) × 100',sky)
    +text(360,364,'מתח הייחוס הוא 400 וולט',pale,31);
  out+=box(60,199,600,47,ink)+box(60,199,600*4.071/12*lerp(t,0,1),47,mint)+line(660,165,660,261,gold,5)
    +text(60,180,'0',pale,25)+text(646,144,'3%',gold,26)+text(262,287,'1.02%',mint,26);
  return out+text(360,366,limit?'4.07 V &lt; 12 V':'1.02% &lt; 3%',mint,39);
}
export function lineScene(id,t){
  if(['voltage','which-i','branches','equivalent','whole','total-i','not-rating','where-four','quarter','once','remember-i','remember-four'].includes(id))return network(id,t);
  if(['book','locate','formula','terms'].includes(id))return formula(id,t);
  if(Object.hasOwn(components,id))return component(id,t);
  if(['phi','deg','keys','cos','sin','close'].includes(id))return calc(id,t);
  if(['drop','units','pct','ans','result','limit','answer-b'].includes(id))return compare(id,t);
  return '';
}
