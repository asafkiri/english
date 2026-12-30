import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,lens,highlight,polar} from './board.mjs';
export const sizes=[[700,1783*700/1785]];
const rects={intro:[2,9,691,219],data:[4,30,691,200],network:[7,253,681,187],A:[10,264,114,161],B:[187,270,104,151],C:[436,264,220,171],cables:[263,331,186,57],a:[4,496,690,40],b:[4,548,690,24],c:[4,574,690,41],d:[4,619,690,49],dist:[4,668,690,23]};
export const marksFor=id=>[[0,highlight(rects[id]||rects.network)]];
function paper(id,images){const [x,y,w,h]=rects[id]||rects.network;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-8),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+8,h+16)],highlight([x,y,w,h]));}
function fuse(x,y,c){return line(x-28,y,x+28,y,c,3)+box(x-15,y-9,30,18,'#16344a',c,2);}

// All impedances below are in milliohms on the 400 V side, except za in ohms.
const root3=Math.sqrt(3), load=.6*1600, work=load/(root3*.4);
const za=22000**2/400e6,xs=1e3*400**2/400e6,zt=1e3*6*400**2/(100*1600e3);
const rt=1e3*15000*400**2/(1600e3)**2,xt=Math.sqrt(zt**2-rt**2),xb=xs+xt;
const rl=1e3*85/(57*150),xl=1e3*.077*.085,rc=rt+rl/6,xc=xb+xl/6;
const ia=1.1*22/(root3*za),ib=1.1*400/(root3*Math.hypot(rt,xb)),ic=1.1*400/(root3*Math.hypot(rc,xc));
const ratio=rc/xc,fraction=(ratio-.30)/(.40-.30),k=1.40+fraction*(1.30-1.40);
const peakK=k*Math.SQRT2*ic,force=1.76*peakK**2*100/(15*100);
const amps=x=>x.toFixed(2)+' A',ka=x=>x.toFixed(2)+' kA';
function chain(scene,t){
 const target=['pathA','pathB','pathC'].indexOf(scene);
 const parallel=scene==='parallel'||scene==='six'||target===2;
 const end=target===-1?2:target,coords=[81,310,648];
 let o=text(81,48,'22 kV',sky,29)+text(310,48,'400 V',sky,29)+text(648,48,'400 V',sky,29);
 o+=line(27,159,310,159,dim,5);
 if(parallel){
  for(let i=0;i<6;i++){
   const y=104+i*22;
   o+=flow('M310 '+y+'H648',t,i%2?sky:mint);
  }
 }else o+=line(310,159,648,159,dim,5);
 if(end>=1)o+=flow('M27 159H310',t,sky);
 else o+=flow('M27 159H81',t,sky);
 if(end===2&&!parallel)o+=flow('M310 159H648',t,sky);
 for(const [i,x] of coords.entries()){
  o+=line(x,90,x,228,i>end?dim:sky,7)+text(x,271,'ABC'[i],i===target?pink:i>end?sky:pale,34);
 }
 const active=end>0?gold:dim;
 o+=fuse(118,159,active)+fuse(270,159,active)+text(195,97,'1.6 MVA',pale,26);
 for(const x of [178,209])o+='<circle cx="'+x+'" cy="159" r="30" stroke="'+(end?mint:dim)+'" stroke-width="4" fill="none"/>';
 o+=text(479,79,parallel?'6 × 85 m':'85 m',gold,28);
 if(target>=0){
  const x=coords[target];
  o+=path('M'+(x+31)+' 121l-38 42h24l-32 40',pink,9)+text(360,374,['רשת בלבד','רשת ושנאי','רשת, שנאי ושישה כבלים במקביל'][target],mint,32);
 }else if(scene==='network')o+=text(360,370,'שלוש נקודות לבדיקת קצר',pale,31);
 else if(scene==='load')o+=barsAtLoad(t);
 else if(scene==='work-setup'||scene==='work')
  o+=text(360,330,'960 kVA     ·     0.4 kV',sky,31)+text(360,394,'I = '+(scene==='work'?amps(work):'?'),mint,35);
 else o+=text(360,333,amps(work)+' ÷ 6',gold,32)+text(360,394,scene==='six'?'Ib ≈ '+amps(work/6):'Ib = ?',mint,36);
 return o;
}
function barsAtLoad(t){
 return box(64,305,592,27,'#1e405a')+box(64,305,592*.6*lerp(t),27,mint)
  +text(198,389,'60%  ·  960 kVA',mint,32)+text(542,389,'100%  ·  1600 kVA',sky,30);
}
function tray(scene,t){
 const heat=['conditions','temperature','kt'].includes(scene);
 const spacing=86+19*(1-lerp(t)),start=360-2.5*spacing;
 let o=text(360,43,heat?'סביבה 50°C · בידוד 90°C':'שישה כבלים בשכבה אחת',pale,32)
   +path('M38 132v76h644v-76',gold,6);
 for(let i=0;i<6;i++){
  const x=start+i*spacing;
  o+=dot(x,162,heat?'#503432':'#18344b',42)+box(x-42,120,84,84,'none',heat?pink:sky,42);
  for(let j=0;j<3;j++)o+=dot(...polar(x,162,20,j*120+90),gold,10);
 }
 for(let i=0;i<11;i++)o+=line(51+i*58,219,82+i*58,219,gold,4);
 const lines={
  tray:['שיטת התקנה י״ד','90°C   →   90.7'],
  conditions:['35°C    →    50°C','מתקנים לטמפרטורה ולקיבוץ'],
  temperature:['טבלה 1 · שורה 50°C · עמודה 90°C','C₁ = ?'],
  kt:['טבלה 1 · שורה 50°C · עמודה 90°C','C₁ = 0.85'],
  group:['טבלה 4 · שורה 4 · עמודה 6','C₄ = ?'],
  kg:['טבלה 4 · שורה 4 · עמודה 6','C₄ = 0.73'],
  product:['C₁ × C₄ = 0.85 × 0.73','c = 0.6205'],
  divide:['Ib ≤ I′z = Iz × c','Iz ≥ Ib / c'],
  threshold:['230.94 A ÷ 0.6205','Iz ≥ 372.18 A']
 };
 const [a,b]=lines[scene];
 return o+text(360,310,a,sky,31)+text(360,390,b,mint,36);
}

function transformer(scene,t){
 const known=scene==='transformer';
 return text(360,44,'גודל עכבת השנאי',pale,32)
  +[['6%',112],['400 V',360],['1600 kVA',608]].map(([value,x],i)=>
   box(x-93,84,186,78,'#123044',sky)+text(x,134,value,sky,30)+arrow(x,169,360+(i-1)*120,254,gold,t,i*.3,5)).join('')
  +box(143,268,434,102,'#16384a',mint)+text(360,332,known?'|ZTR| = 6 mΩ':'|ZTR| = ?',mint,37);
}
function vectorBoard(scene,t){
 const datasets={
  grid:['הרשת בצד המתח הנמוך',0,xs],
  'loss-parts':['הפסדי הנחושת קובעים את ההתנגדות',rt,xt],
  resistance:['רכיבי עכבת השנאי',rt,xt],
  rt:['רכיבי עכבת השנאי',rt,xt],
  zb:['חיבור בטור עד פס B',rt,xb],
  'cable-r':['כבל יחיד באורך 85 מטר',rl,xl],
  'cable-one':['עכבת כבל יחיד',rl,xl],
  cable:['שישה כבלים זהים במקביל',rl/6,xl/6],
  zc:['חיבור בטור עד פס C',rc,xc]
 };
 const [title,r,x]=datasets[scene],length=Math.hypot(r,x);
 const scale=scene==='cable'?Math.min(237/rl,244/xl):Math.min(237/r,244/x);
 const partial=scene==='loss-parts'||scene==='resistance',rOnly=scene==='cable-r';
 const fmt=value=>Number(value.toFixed(6))+' mΩ';
 let o=text(360,46,title,pale,31)+line(36,340,330,340,dim,3)+line(74,371,74,84,dim,3)
  +text(324,375,'R',sky,25)+text(38,101,'jX',mint,25);
 function triangle(rx,xx,scale,color,delay){
  const u=74+scale*rx,v=340-scale*xx;
  return (rx?arrow(74,340,u,340,color||sky,t,delay,5):'')
   +(rOnly?'':arrow(u,340,u,v,color||mint,t,delay+.35,5))
   +(rx&&!rOnly?arrow(74,340,u,v,color||gold,t,delay+.75,5):'');
 }
 if(scene==='cable'){
  o+=triangle(rl,xl,scale,dim,0)+text(360,415,'Zeq = Zℓ ÷ 6',pale,27);
 }else if(scene==='zc'){
  o+=arrow(74,340,74+scale*rt,340-scale*xb,dim,t,0,4)
    +arrow(74+scale*rt,340-scale*xb,74+scale*r,340-scale*x,dim,t,.35,4);
 }
 o+=triangle(r,x,scale,null,(scene==='cable'||scene==='zc') ? .8 : 0);
 o+=text(520,139,'R = '+(scene==='loss-parts'?'?':fmt(r)),sky,30);
 o+=text(520,227,'X = '+(partial||rOnly?'?':fmt(x)),mint,30);
 o+=text(520,315,'|Z| = '+(rOnly?'?':fmt(length)),gold,29);
 return o;
}
function rating(scene,t){
 const a=scene==='high-nominal'||scene.startsWith('ia'),b=scene.startsWith('ib');
 const rated=scene.length===2,setup=scene.endsWith('-setup'),nominal=scene==='high-nominal';
 const [current,point,value,voltage]=a?[ia,'A',12.5,'22 kV']:b?[ib,'B',50,'400 V']:[ic,'C',36,'400 V'];
 const rows=[];
 if(a)rows.push(['A · Un',ka(ia/1.1),ia/1.1,sky]);
 if(!a&&!b)rows.push(['B · max',ka(ib),ib,sky]);
 if(!nominal)rows.push([point+' · max',setup?'?':ka(current),setup?0:current,mint]);
 if(rated)rows.push(['דוגמה '+point,value+' kA · '+voltage,value,gold]);
 if(rows.length===1&&!a){
  const result=setup?'?':ka(current);
  return text(360,53,'זרם הקצר המרבי בפס B',pale,33)+line(74,190,646,190,dim,6)
   +text(360,139,'1.1 × 400 V',sky,39)+text(360,258,'√3 × '+Math.hypot(rt,xb).toFixed(6)+' mΩ',mint,34)
   +arrow(360,279,360,344,gold,t)+text(360,403,'Ik,max = '+result,gold,34);
 }
 return bars(rows,t,a?12.5:b?50:40);
}
function interpolate(scene,t){
 const result=scene==='ksh',x=108+504*fraction,y=106+155*fraction;
 let o=text(360,38,'מקדם ההלם בפס C',pale,31)+line(108,106,612,261,sky,5);
 for(const [u,v,rx,coef] of [[108,106,'0.30','1.40'],[612,261,'0.40','1.30']]){
  o+=dot(u,v,sky,8)+text(u,v-23,coef,sky,28)+line(u,v+11,u,293,dim,3,'stroke-dasharray="7 9"')+text(u,331,rx,pale,28);
 }
 o+=line(53,293,671,293,dim,4)+text(675,277,'R/X',pale,24)
   +text(x,331,ratio.toFixed(6),mint,31)+arrow(x,288,x,y,mint,t,0,5)+dot(x,y,mint,9)
   +text(x,y-51,result?'Ksh ≈ '+k.toFixed(6):'Ksh = ?',gold,30)
   +text(360,401,result?'Ksh ≈ 1.35':'0.30 &lt; R/X &lt; 0.40',mint,31);
 return o;
}

// A schematic waveform locates the first crest. The numerical estimate comes
// from the table, not from reading the ordinate or assuming a precise crest time.
function peak(scene,t){
 const points=[],omega=100*Math.PI,tau=xc/(rc*omega),angle=Math.atan2(xc,rc);
 const n=Math.floor(250*lerp(t,0,3));
 let crest=0;
 for(let i=0;i<=250;i++){
  const time=i*.0002;
  const value=Math.SQRT2*ic*(Math.sin(omega*time-angle)+Math.sin(angle)*Math.exp(-time/tau));
  points.push([57+i*2.45,234-value*2.45]);
  if(value>crest)crest=value;
 }
 const index=points.findIndex(([,y])=>y===234-crest*2.45);
 const label={'peak-shape':'Ish = ?','peak-product':'Ksh ≈ 1.35','peak':'Ish ≈ '+ka(1.35*Math.SQRT2*ic),'peak-full':'Ish ≈ '+ka(peakK)}[scene];
 const curve=to=>'M'+points.slice(0,to+1).map(p=>p.join(' ')).join('L');
 const [u,v]=points[index];
 return line(57,234,685,234,dim,3)+line(57,63,57,367,dim,3)
  +text(56,42,'i(t)',sky,28)+text(684,270,'t',sky,29)
  +path(curve(250),dim,3)+path(curve(n),mint,5)
  +(n>=index?dot(u,v,gold,9)+line(u,v+13,u,234,gold,3,'stroke-dasharray="5 7"'):'')
  +text(451,57,label,gold,33)+text(360,409,'גל להמחשה · שיא ראשון',pale,29);
}
function busbars(scene,t){
 const drawing=scene==='bus',result=scene==='force';
 const centers=[150,310,470];
 let o=text(360,39,result?'F ≈ '+Math.round(force)+' kgf/m':'פסי צבירה · קטע ייחוס של מטר',result?pink:pale,32);
 centers.forEach((x,i)=>{
  o+=box(x-27,90,54,222,'#644226',gold,4)+text(x,77,'L'+(i+1),pale,26)
    +line(x,90,x,348,dim,2,'stroke-dasharray="7 6"');
 });
 for(const x of [150,310])o+=arrow(x+80,342,x,342,mint,t,0,4)+arrow(x+80,342,x+160,342,mint,t,0,4);
 o+=text(230,384,'15 cm',mint,29)+text(390,384,'15 cm',mint,29)
  +path('M508 90H572M508 312H572',sky,3)+arrow(561,201,561,90,sky,t,.4,4)+arrow(561,201,561,312,sky,t,.4,4)
  +text(636,210,'100 cm',sky,28);
 if(!drawing){
  // Illustrative force on the central bar at one instant, normal to its axis.
  o+=arrow(278,203,191,203,pink,t,.6,9)+text(233,178,result?'F':'F = ?',pink,30);
 }
 return o;
}
export function drawShort(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(['network','pathA','pathB','pathC','load','work-setup','work','six','parallel'].includes(scene))return chain(scene,t);
 if(['tray','conditions','temperature','kt','group','kg','product','divide','threshold'].includes(scene))return tray(scene,t);
 if(['tx-data','transformer'].includes(scene))return transformer(scene,t);
 if(['grid','rt','loss-parts','resistance','zb','zc','cable-r','cable-one','cable'].includes(scene))return vectorBoard(scene,t);
 if(scene==='small')return bars([['120 mm²','332 A',332,pink],['דרישת טבלה','372.18 A',372.18,gold]],t,400);
 if(scene==='table')return bars([['120 mm²','206.01 A',206.006,pink],['150 mm²','237.65 A',237.6515,mint],['Ib','230.94 A',work/6,gold]],t,250);
 if(scene==='high-nominal'||/^i[abc](-setup|-result)?$/.test(scene))return rating(scene,t);
 if(scene==='ratio'||scene==='ksh')return interpolate(scene,t);
 if(scene.startsWith('peak'))return peak(scene,t);
 if(['bus','force-setup','force'].includes(scene))return busbars(scene,t);
 return text(360,44,'זרמי קצר מרביים',sky,32)
  +barsSummary(t)
  +text(360,335,'150 mm² Cu   ·   Ish ≈ '+ka(peakK),gold,32)
  +text(360,399,'F ≈ '+Math.round(force)+' kgf/m',mint,35);
}
function barsSummary(t){
 return [ia,ib,ic].map((value,i)=>{
  const y=90+i*74;
  return text(49,y+12,'ABC'[i],sky,32)+box(94,y-15,379,26)+box(94,y-15,379*value/40*lerp(t,.27*i),26,mint)
   +text(583,y+11,ka(value),pale,30);
 }).join('');
}
