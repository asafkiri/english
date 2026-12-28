// Spring A 2026, Q5. All voltage calculations below are in kV.
// Keep the load and the two drops at nominal voltage through both trials.
import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow} from './board.mjs';

const ink='#122e44',dash='stroke-dasharray="8 9"';
const load=Math.hypot(10,3), current=load/(Math.sqrt(3)*22);
const cable=Math.sqrt(3)*current*(2.3*10/load+3.5*3/load);
const transformer=6*(.10*22**2/35)/22;
const input=163*.99, minimum=22+cable+transformer, limit=input/minimum;
const threshold=(1-limit*22/161)/.025;
function trial(n){
  const u0=input*22/(161*(1-.025*n)),c=u0-transformer;
  return [u0,c,c-cable];
}
const value=(x,y,w,s,color,size=31)=>box(x-w/2,y-32,w,62,ink,color,13)+text(x,y+10,s,color,size);
const winding=(x,y,color)=>[-18,18].map(a=>'<circle cx="'+(x+a)+'" cy="'+y+'" r="30" fill="none" stroke="'+color+'" stroke-width="5"/>').join('');

function inputLine(scene,t){
  const drop=scene!=='ab',name=scene==='ab-name',result=name||scene==='ab-result';
  let svg=text(360,41,'קו ההזנה לראשוני',pale,32)
    +text(121,104,'A',sky,33)+text(599,104,'B',mint,33)
    +flow('M121 142H599',t,sky)+text(360,113,'L₁',pale,28)
    +text(360,190,drop?'−1.63 kV':'−1%',gold,31);
  for(const [x,color] of [[121,sky],[599,mint]]){
    svg+=line(x,116,x,211,color,7)+dot(x,142,color,10);
  }
  svg+=value(121,248,211,'163 kV',sky,34)+value(599,248,211,result?'161.37 kV':'?',mint,34);
  if(name)return svg+line(60,309,660,309,dim,3)
    +text(220,357,'לוחית השנאי',gold,30)+text(220,404,'161 / 22 kV',pale,32)
    +text(503,357,'בכניסה בפועל',mint,30)+text(503,404,'161.37 kV',pale,32);
  return svg+arrow(244,248,475,248,gold,t)
    +text(360,362,result?'163 − 1.63 = 161.37 kV':drop?'163 × 0.01 = 1.63 kV':'מפל של אחוז אחד ממתח המקור',gold,32);
}

// Keep input on the left in both drawings. The two vertical arrows match terminals.
function mapping(t){
  let svg=text(150,46,'כניסה',gold,31)+text(570,46,'יציאה',mint,31);
  for(const [i,y] of [137,326].entries()){
    svg+=text(360,y-49,i?'איור השאלה':'נוסחאון · עמ׳ 21',pale,27)
      +line(150,y,312,y,gold,5)+winding(360,y,sky)+line(408,y,570,y,mint,5)
      +value(150,y,90,i?'B':'A',gold,38)+value(570,y,90,i?'C':'B',mint,38);
  }
  return svg+arrow(150,180,150,282,gold,t)+arrow(570,180,570,282,mint,t,.8)
    +text(360,238,'אותו תפקיד חשמלי',pale,28)
    +text(150,405,'ראשוני',gold,29)+text(570,405,'משני',mint,29);
}

function backward(scene,t){
  const showLine=scene!=='back',showC=showLine&&scene!=='back-line',showT=scene==='back-t';
  let svg=text(360,42,'חישוב המתח הדרוש מהצרכן לאחור',pale,30)
    +path('M120 201H191 M287 201H600',dim,4)+winding(239,201,dim);
  const stages=[
    [600,'D','22.000','אצל הצרכן',true],
    [360,'C',(22+cable).toFixed(3),'בהדקי המשני',showC],
    [120,'U₀',minimum.toFixed(5),'לפני המפל הפנימי',showT]
  ];
  for(const [x,label,v,caption,visible] of stages){
    const col=!visible?dim:x===600?gold:mint;
    svg+=dot(x,201,col,11)+text(x,166,label,col,34)+value(x,272,206,visible?v+' kV':'?',col,x===120?26:29)
      +text(x,347,caption,visible?pale:dim,24);
  }
  if(showLine)svg+=arrow(582,114,377,114,gold,showC?60:t)+text(480,97,'+1.523 kV',gold,27);
  if(showT)svg+=arrow(342,114,137,114,sky,t)+text(240,97,'+0.377 kV',sky,27);
  return svg+text(360,409,showT?'מוסיפים מפל של שנאי אחד':showLine?'מוסיפים את מפל הקו':'מתח היעד הוא הגבול התחתון',pale,28);
}

// Schematic, not a literal winding count. Each selector moves to a winding tap.
// Only the turns below that tap are active. Neither trial is chosen here.
function selector(scene,t){
  const extra=scene==='secondary',fixed=scene==='ratio';
  const step=Math.floor(3*lerp(t,.1,2.7));
  let svg=text(360,38,extra?'הרחבה · מחלף במשני':fixed?'יחס ההשנאה בדרגת האפס':'מחלף הדרגות בראשוני',pale,31)
    +text(190,90,'ראשוני',gold,29)+text(530,90,'משני',sky,29)
    +box(174,125,372,155,'#1e4259',dim,10)+box(224,151,272,103,'#091b2a',dim,5);
  for(const [right,x,color] of [[false,190,gold],[true,530,sky]]){
    const tap=right===extra,dir=right?1:-1;
    const cut=!tap||fixed?0:extra?3-step:step;
    const top=121+15*cut;
    for(let i=0;i<11;i++){
      const y=121+i*15;
      svg+=line(x-61,y,x+61,y,i<cut?dim:color,i<cut?3:7);
    }
    svg+=line(x+dir*61,271,x+dir*138,271,color,5);
    if(tap){
      for(let i=0;i<4;i++)svg+=dot(x+dir*61,121+i*15,i===cut?mint:dim,5);
      svg+=arrow(x+dir*136,126,x+dir*70,top,mint,60,0,6);
    }else svg+=line(x+dir*61,121,x+dir*138,121,color,5);
    svg+=text(x,328,right?(extra?'N₂ ↑':'N₂'):(fixed||extra?'N₁':'N₁ ↓'),color,35);
  }
  if(fixed)return svg+text(360,395,'K = 161 / 22 ≈ 7.31818',mint,32);
  return svg+arrow(349,229,349,226-52*lerp(t,0,2.7),mint,t,0,7)
    +text(405,212,'U₀',mint,33)+text(360,390,extra?'הוספת ליפופים במשני מעלה את המתח':'הפחתת ליפופים בראשוני מעלה את המתח',mint,29);
}

function bound(t){
  const at=k=>64+(k-6.5)*592;
  const target=at(limit),start=at(161/22),p=lerp(t,.2,1.8);
  return text(360,48,'יחס קטן יותר מעלה את מתח היציאה',pale,30)
    +text(360,116,'161.37 ÷ 23.89987',sky,34)
    +line(64,240,656,240,dim,5)+line(64,240,target,240,mint,10)
    +line(target,200,target,269,mint,4)+line(start,214,start,264,gold,4)
    +arrow(start,185,target,185,mint,t,.2,5)+dot(start+(target-start)*p,240,p<1?gold:mint,12)
    +text(target,307,limit.toFixed(5),mint,31)+text(start,307,'7.31818',gold,31)
    +text(target,350,'גבול עליון',mint,27)+text(start,350,'דרגת אפס',gold,27)
    +text(360,409,'Kₓ ≤ 6.75192',pale,32);
}

function steps(t){
  const x=120+480*(threshold-3);
  let svg=text(360,46,'מספר צעדים שלם',pale,32)
    +text(360,117,'n ≥ '+threshold.toFixed(4),gold,40)
    +line(52,250,664,250,dim,6)+arrow(x,250,666,250,mint,t,.3,7);
  for(let j=0;j<=10;j++){
    const pos=120+48*j,major=j===0||j===10;
    svg+=line(pos,major?230:242,pos,major?270:258,major?pale:dim,major?5:2);
  }
  return svg+line(x,206,x,270,gold,4)+dot(x,250,gold,8)
    +text(x,189,'סף מחושב',gold,27)+text(120,317,'3',pale,34)+text(600,317,'4',pale,34)
    +text(360,395,'איזה מספר שלם עומד בדרישה?',mint,30);
}

function forward(scene,t){
  const n=Number(scene.at(-1)),show=scene.startsWith('check');
  const voltages=trial(n),pass=voltages[2]>=22;
  const col=pass?mint:pink;
  let svg=text(360,44,'n = '+n+'      |      '+(100-2.5*n)+'% N₁',gold,35);
  for(const [i,x] of [113,360,607].entries()){
    const color=i===2?(show?col:pale):sky;
    if(i)svg+=arrow(x-228,191,x-20,191,i===1?sky:gold,show?60:t,i===1?0:1.1)
      +text(x-123,110,i===1?'−0.377 kV':'−1.523 kV',i===1?sky:gold,26);
    svg+=text(x,159,['U₀','C','D'][i],color,32)+dot(x,191,color,11)
      +value(x,255,208,scene.startsWith('setup')||(i===2&&!show)?'?':voltages[i].toFixed(i===2?2:3)+' kV',color,30);
  }
  if(!show)return svg+text(360,360,'Uᴅ ≥ 22 kV ?',pale,36);
  return svg+text(360,348,pass?'22.60 kV > 22 kV':'21.94 kV &lt; 22 kV',col,33)
    +text(360,401,pass?'המתח מעל הסף':'חסרים כ־61 וולט',col,29);
}

function compare(t){
  const target=200,scale=665;
  let svg=text(360,43,'המתח אצל הצרכן ביחס ליעד',pale,31)
    +text(target,107,'22 kV',gold,30)+line(target,122,target,355,gold,4,dash);
  for(const [n,y,color] of [[3,176,pink],[4,298,mint]]){
    const u=trial(n)[2],delta=u-22,end=target+scale*delta*lerp(t,n===3?0:.5,1.2);
    svg+=text(72,y+10,'n = '+n,pale,27)+line(target,y,end,y,color,19)
      +dot(end,y,color,11)+text(387,y-30,u.toFixed(2)+' kV',color,30)
      +text(387,y+46,(delta<0?'−':'+')+Math.abs(Math.round(delta*1000))+' V',color,28);
  }
  return svg+text(360,404,'ארבעה צעדים בכל שנאי',mint,32);
}

function summary(t){
  let svg=text(360,44,'שני שנאים במקביל וקו אחד לצרכן',pale,31)
    +text(70,108,'B',sky,31)+text(350,108,'C',sky,31)+text(633,182,'D',gold,31)
    +line(70,135,70,284,sky,6)+line(350,135,350,284,sky,6)
    +flow('M350 210H633V260',t,gold)+text(492,179,'1.523 kV',gold,30)
    +arrow(633,241,633,282,gold,60)+text(598,328,'22.60 kV',mint,35)
    +path('M350 265H414V305',dim,5)+arrow(414,287,414,307,dim)+text(414,347,'S₂',pale,28);
  for(const y of [135,284])svg+=flow('M70 '+y+'H162',t,sky)+winding(210,y,sky)
    +flow('M258 '+y+'H350',t,sky)+text(210,y-45,'377 V',sky,27);
  return svg+text(360,403,'ארבעה צעדים · פחות ליפופים בראשוני',mint,30);
}

export function regulation(scene,t){
  if(scene==='ab'||scene.startsWith('ab-'))return inputLine(scene,t);
  if(scene==='mapping')return mapping(t);
  if(scene.startsWith('back'))return backward(scene,t);
  if(['ratio','minus','secondary'].includes(scene))return selector(scene,t);
  if(scene==='limit')return bound(t);
  if(scene==='threshold')return steps(t);
  if(['setup3','try3','check3','setup4','try4','check4'].includes(scene))return forward(scene,t);
  if(scene==='both')return compare(t);
  if(scene==='summary')return summary(t);
  return '';
}
