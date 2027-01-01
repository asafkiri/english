import {arrow,box,dim,dot,flow,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';
import {feederArt} from '../a25/buried-feeder.mjs';

// 97162, spring A 2025, question 4. The two papers have the same trench,
// active power and distance. Their working currents and reactive powers differ.
const shared={
 b:['drop','routeB'],groupHeat:['trench','groupC'],fourInput:['trench','fourC'],fiveInput:['trench','newC'],
 area:['five','picked'],areaSum:['five','area'],drop:['drop','active'],zero:['drop','only'],
 plug:['drop','numeratorDrop'],volts:['drop','volts'],percent:['drop','verified']
};
const ink='#0e2235',panel='#18374f',dash='stroke-dasharray="7 9"';
const title=s=>text(360,39,s,pale,31);
const footer=(s,c=mint)=>box(10,364,700,59,panel)+text(360,404,s,c,31);
const sub=s=>'<tspan baseline-shift="-20%" font-size="75%">'+s+'</tspan>';
const ib='I'+sub('b'),inAmp='I'+sub('n'),iz='I′'+sub('z');
const factory=(x,y)=>path('M'+(x-54)+' '+(y+40)+'v-68l38 20v-20l38 20v-39h23l9 87Z',sky,6)
 +path('M'+(x-38)+' '+(y+19)+'h9m20 0h9m20 0h9',sky,7);

// A single line per three-phase cable. White moving marks indicate the
// supply direction. The opening deliberately has no current ratings.
function parallel(t,id){
 const example=id==='total',protect=id==='protect',c=example?mint:sky;
 let s=title(example?'כבלים זהים במקביל':protect?'בודקים גם את המפסק':'ארבעה כבלים במקביל')
  +flow('M18 204H55M133 204H189M526 204H587',t,c)
  +line(55,204,133,204,gold,8)+dot(55,204,pale)+dot(133,204,pale)
  +text(94,146,'מפסק',gold,28)+(example||protect?text(94,276,example?'630 A':inAmp+' = ?',gold,30):'')
  +factory(641,204)+text(639,129,'מפעל',sky,28)
  +(example||protect?text(639,299,example?'613.70 A':ib+' = ?',sky,28):'');
 const ys=example?[92,159,309]:[88,164,240,316];
 for(const x of [189,526])s+=line(x,ys[0],x,ys.at(-1),pale,7);
 for(const [i,y] of ys.entries()){
  s+=flow('M189 '+y+'H526',t,c)+path('M457 '+(y-12)+'l15 12 -15 12',c,5)
   +dot(189,y,pale,7)+dot(526,y,pale,7)
   +box(314,y-24,88,48,ink,c)+text(358,y+10,example?iz:i+1,c,28);
 }
 if(example)s+=text(358,244,'⋮',pale,48);
 return s+footer(example?'כושר ההעמסה של כל הכבלים יחד':protect?'זרם עבודה מול דירוג המפסק':'מדוע לבחון כבל נוסף?',gold);
}

// Cross-section of one cable, showing the three loaded cores only.
// The 90°C label belongs to the insulated conductor, not to the soil.
function trench(t,id){
 const method=id==='method',al=id==='rho';
 let s=title(method?'כבל רב־גידי ישירות באדמה':al?'מוליך אלומיניום':'בידוד המוליך')
  +box(10,89,700,254,'#47382f')+line(12,89,708,89,gold,5);
 for(let i=0;i<21;i++)s+=line(25+33*i,109,39+33*i,94,'#a58766',4);
 s+=dot(202,219,pale,116)+dot(202,219,ink,111);
 for(const [x,y] of [[202,163],[154,247],[250,247]]){
  s+=dot(x,y,method?dim:sky,45)+dot(x,y,ink,34)+dot(x,y,al?mint:'#d0d9e1',27);
 }
 const label=method?'שיטת התקנה':al?'Al':'XLPE';
 const target=method?[322,219]:al?[282,242]:[240,163];
 return s+text(530,174,label,pale,33)
  +text(530,272,method?'ל״א':al?'1/34 Ω·mm²/m':'90 °C',al?mint:gold,al?32:43)
  +arrow(491,211,...target,al?pale:gold,t,0,5)
  +footer(method?'ללא צינור בין הכבל לקרקע':al?'התנגדות סגולית':'טמפרטורה מרבית של המוליך',sky);
}

// Printed pp. 381, 382 and 394. Each excerpt preserves the book's column
// order. Sweep from the selected header and row to the intersection. Only
// a new audio cue can reveal the number, even when paused or seeking.
function table(t,label,head,rows,col,row,answer,hint){
 const w=684/head.length,h=276/(rows.length+1),x=18+col*w,y=64+(row+1)*h;
 const known=answer!==null,choose=row>=0;
 let s=title(label)+box(18,64,684,276,panel,dim);
 s+=box(x,64,w,h*(1+(choose?row+1:rows.length)*lerp(t,.12,1.1)),'#285476','none',7);
 if(choose)s+=box(702-w-(head.length-col-1)*w*lerp(t,.12,1.1),y,w*(1+(head.length-col-1)*lerp(t,.12,1.1)),h,'#275461','none',7);
 for(let i=1;i<head.length;i++)s+=line(18+i*w,64,18+i*w,340,dim,2);
 for(let i=1;i<=rows.length;i++)s+=line(18,64+i*h,702,64+i*h,dim,2);
 if(choose)s+=box(x+3,y+3,w-6,h-6,known?'#174941':ink,known?mint:gold,7);
 [head,...rows].forEach((cols,j)=>cols.forEach((v,i)=>{
  const hit=choose&&j===row+1&&i===col,source=(!j&&i===col)||(choose&&j===row+1&&i===head.length-1);
  const c=hit?(known?mint:gold):source?gold:pale;
  s+=text(18+w*(i+.5),64+h*(j+.5)+11,hit?answer??'?':v,c,hit?36:j?31:28);
 }));
 return s+footer(hint,known?mint:gold);
}
function lookup(t,id){
 const find=id.endsWith('Find');
 if(id.startsWith('temp'))return table(t,'טבלה 2 · טמפרטורת הקרקע',['90 °C','70 °C','קרקע'],
  [['0.96','0.94','35 °C'],['0.91','0.87','40 °C'],['0.86','0.80','45 °C']],0,1,
  find?null:'0.91',find?'עמודת הבידוד ושורת הקרקע':'מקדם הטמפרטורה');
 if(id.startsWith('soil'))return table(t,'טבלה 3 · התנגדות תרמית סגולית',['3.0','2.5','2.0','K·m/W'],
  [['0.96','1.00','1.05','מקדם']],1,0,find?null:'1.00',find?'בוחרים את עמודת הקרקע':'הערך זהה לתנאי הייחוס');
 if(id.startsWith('four')||id.startsWith('five')){
  const five=id.startsWith('five'),rows=[['0.75','0.65','3'],['0.70','0.60','4']];
  if(five)rows.push(['0.65','0.55','5']);
  return table(t,'טבלה 5 · מרווח בסנטימטרים',['a = 12.5','a = 0','מעגלים'],
   rows,1,five?2:1,find?null:five?'0.55':'0.60',five?'חמישה כבלים צמודים':'ארבעה כבלים צמודים');
 }
 if(id==='al')return table(t,'טבלה 90.6 · זרם באמפר לאלומיניום',['תלת־מופעי','חד־מופעי','חתך בממ״ר'],
  [['153','179','95'],['173','205','120'],['⋮','⋮','⋮']],0,-1,null,'ממשיכים לחתך הגדול בטבלה');
 const largest=id.startsWith('largest'),low=id==='rowLow';
 const rows=largest?[['195','232','150'],['⋮','⋮','⋮'],['286','339','300']]:
  [['195','232','150'],['219','259','185'],['253','299','240']];
 if(low)rows.pop();
 return table(t,'טבלה 90.6 · זרם באמפר לאלומיניום',['תלת־מופעי','חד־מופעי','חתך בממ״ר'],rows,0,low?1:2,
  find?null:largest?'286 A':low?'219 A':'253 A',
  largest?'זרם מרבי בטבלה לכבל יחיד':'מחפשים לפחות 251.75 אמפר');
}

function touching(t){
 let s=title('טבלה 5 · המרווח בין הכבלים');
 const gap=125*(1-lerp(t,.2,1.75));
 for(const x of [276-gap/2,444+gap/2]){
  s+=dot(x,224,pale,84)+dot(x,224,panel,80);
  for(const [dx,dy] of [[0,-39],[-36,23],[36,23]])s+=dot(x+dx,224+dy,sky,33)+dot(x+dx,224+dy,ink,28)+dot(x+dx,224+dy,pale,21);
 }
 for(const x of [360-gap/2,360+gap/2])s+=line(x,124,x,225,gold,3,dash);
 return s+line(360-gap/2,124,360+gap/2,124,gold,5)+text(360,100,gap>0?'a':'a = 0',gold,36)
  +footer('מודדים בין המעטפות',gold);
}

// Expanded current scale. The red bar denotes the ampacity limit of the
// four cables, never a predicted trip point or an instantaneous failure.
function compare(t,id){
 const five=['pass','order'].includes(id),amp=five?633.1325:624.624;
 const load=['זרם העבודה',613.70,sky],rated=['המפסק',630,gold];
 const capacity=['כושר ההעמסה',amp,id==='fourValue'?sky:five||id==='failLoad'?mint:pink];
 const data={fourValue:[capacity],failLoad:[load,capacity],fail:[load,capacity,rated],why:[capacity,['עומס לדוגמה',628,pale],rated],
  pass:[capacity],order:[load,rated,capacity]}[id];
 let s=title(five?'5 × 240 mm²':'4 × 300 mm²');
 const x=v=>54+(v-600)*15.3,step=278/data.length;
 for(const [i,[label,v,c]] of data.entries()){
  const y=35+step*(i+.5),u=x(600+(v-600)*lerp(t,i*.18,1.25));
  const value=v===613.70?'613.70':v===633.1325?'633.13':v;
  s+=text(54,y,label,c,29,'end')+text(666,y,value+' A',c,31,'end')
   +box(54,y+14,612,21,panel)+box(54,y+14,u-54,21,c)+dot(u,y+24.5,c,11);
 }
 s+=line(54,329,666,329,dim,4);
 for(let v=600;v<=640;v+=10)s+=line(x(v),320,x(v),339,pale,3)+text(x(v),377,v+' A',v===630?gold:pale,26);
 if(data.length===3)s+=line(x(630),55,x(630),328,gold,3,dash);
 return s;
}
function testCurrent(t){
 let s=title('הנחה · מפסק ניתן לכוונון');
 for(const [i,[label,v,c]] of [['זרם הבדיקה',819,sky],['הגבול המותר',918.04,mint]].entries()){
  const y=94+145*i;
  s+=text(35,y,label,c,30,'end')+text(685,y,v+' A',c,32,'end')+box(35,y+22,650,38,panel)
   +box(35,y+22,650*v/1000*lerp(t,.4*i),38,c);
 }
 return s+footer('I₂ ≤ 1.45 × I′'+sub('z,Σ'));
}
function required(t){
 return title('סף הזרם בטבלה לכבל יחיד')
  +box(210,66,300,59,panel,gold)+text(360,107,'630 A',gold,35)
  +Array.from({length:5},(_,i)=>{
   const x=84+138*i;
   return arrow(360,129,x,238,sky,t,i*.14,5)+box(x-64,248,128,77,panel,sky)+text(x,298,'126 A',sky,30);
  }).join('')+footer('126 A ÷ (0.91 × 1 × 0.55) ≈ 251.75 A');
}
// The capacitor is a shunt at the factory, downstream of the 630 A breaker.
function backup(t,id){
 const on=id==='beforeBack',k=on?0:id==='back'?lerp(t,0,.77):1,c=on?mint:dim;
 let s=title(on?'הקבלים מקטינים את זרם הקו':'כשסוללת הקבלים מתנתקת')
  +text(117,109,'מפסק ראשי',gold,27)+text(637,109,'מפעל',sky,28)
  +flow('M20 180H78M157 180H587',t,sky)
  +line(78,180,157,180,gold,8)+dot(78,180,pale)+dot(157,180,pale)+factory(641,180)
  +text(117,259,'630 A',gold,34)+dot(443,180,pale)
  +path('M443 180V217M443 263V290',c,6)
  +line(443,217,443-46*Math.sin(.9*k),217+46*Math.cos(.9*k),on?mint:pink,6)
  +dot(443,217,pale,6)+dot(443,263,pale,6)
  +box(299,290,288,54,panel,c)+text(443,327,'סוללת קבלים',on?mint:pale,29)
  +arrow(244,146,534,146,sky,t,0,on?6:10)
  +text(389,117,on?'זרם מוקטן':'613.70 A',sky,30);
 if(on)s+=arrow(499,275,499,198,mint,t,0,6);
 return s+footer(id==='backCheck'?'התאמה מחדש למפסק ולכבלים':on?'מה יקרה בניתוק?':'זרם העבודה חוזר לערכו הקודם',on?gold:mint);
}

export function plantCables(t,stage){
 if(shared[stage]){
  const [view,id]=shared[stage];
  return feederArt[view](t,id);
 }
 if(['intro','protect','total'].includes(stage))return parallel(t,stage);
 if(['method','xlpe','rho'].includes(stage))return trench(t,stage);
 if(stage==='group')return touching(t);
 if(stage==='required')return required(t);
 if(stage==='testI')return testCurrent(t);
 if(['fourValue','failLoad','fail','why','pass','order'].includes(stage))return compare(t,stage);
 if(['beforeBack','back','backCheck'].includes(stage))return backup(t,stage);
 if(['temp','soil','al','largest','four','five','row','rowLow'].includes(stage.replace(/Find$/,'')))return lookup(t,stage);
 throw Error('Unknown 97162 plant cable cue '+stage);
}
