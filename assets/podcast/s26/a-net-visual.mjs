import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,lens,highlight,polar} from './board.mjs';
export const sizes=[[700,1518*700/1882]];
const nodeX=[48,198,349,500,650], names=['A','B','C','D','E'], lengths=[65,30,20,75], load=['45.955−j45.969','79.386−j51.278','53.261−j37.176'];
const ranges={intro:[4,8,691,126],data:[4,8,691,126],network:[2,145,674,150],a1:[10,362,680,53],a2:[10,416,680,48],a3:[12,466,679,45],b:[12,511,680,22],c:[12,535,680,24],B:[133,229,82,68],C:[289,229,79,68],D:[442,229,79,68],E:[558,155,113,57],A:[4,152,113,57]};
export function mark(id){return highlight(ranges[id]||ranges.network);}
export const marksFor=id=>[[0,mark(id)]];
export function paper(id,images){const r=ranges[id]||ranges.network;const [x,y,w,h]=r;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-7),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+7,h+14)],mark(id));}
function backbone(stage,t){
 let o=line(nodeX[0],172,nodeX[4],172,dim,6);
 names.forEach((name,i)=>{const x=nodeX[i];o+=dot(x,172,sky,8)+text(x,146,name,sky,28);if(i<4)o+=text((x+nodeX[i+1])/2,112,lengths[i]+' m',pale,23);});
 const measuring=stage.startsWith('dist')||stage==='term1';
 const mode=stage==='equal'||stage==='map'||measuring||stage.startsWith('source'), disconnected=stage.startsWith('balance')||stage==='resistance'||stage==='voltage';
 o+=text(66,205,'400 V',mint,27)+text(650,205,mode?'400 V':'405 V',mint,27);
 for(let i=1;i<=3;i++){
  const x=nodeX[i],c=[gold,sky,mint][i-1];
  if(disconnected)o+=line(x,172,x,203,dim,3)+line(x,203,x+19,224,pink,3)+line(x,239,x,270,dim,3)+text(x,303,'מנותק',pale,25);
  else o+=arrow(x,172,x,250,c,t,i*.15,4)+text(x,280,['65 A','55 kW','45 kVA'][i-1],c,25)+text(x,310,['0.707','0.84','0.82'][i-1],pale,23);
 }
 if(stage==='map'){
  ['U₁','A','B','C','U₂'].forEach((s,i)=>{
   const x=nodeX[i];
   o+=text(x,39,s,gold,29)+arrow(x,52,x,118,gold,t,.1*i,3);
  });
  o+=text(360,387,'למעלה סימוני הנוסחאון · למטה סימוני השאלה',gold,26);
 }else if(measuring){
  const j=+stage.at(-1),x=nodeX[j],end=nodeX[4],dist=[0,125,95,75];
  o+=line(x,64,x+(end-x)*lerp(t,0,.7),64,mint,6)+line(x,55,x,76,mint,3)+line(end,55,end,76,mint,3)+text((x+end)/2,43,dist[j]+' m',mint,30);
  if(stage!=='dist1')for(let i=1;i<=j;i++){
   const c=i===j?mint:pale;
   o+=text(135+(i-1)*220,376,(i>1?'+ ':'')+dist[i]+' × I<tspan dy="7" font-size="21">'+names[i]+'</tspan>',c,31);
  }
 }else if(disconnected){
  const title={
   'balance-setup':'I₀ = ?',resistance:'RΣ ≈ 0.06667 Ω',voltage:'405 − 400 = 5 V',
   balance:'I₀ ≈ 43.30 A','balance-signed':'I₀ ≈ 43.30 A'
  }[stage]||'I₀ = ?';
  o+=arrow(640,75,55,75,pink,t,0,6)+text(350,44,title,gold,32);
  if(stage==='balance-signed'){
   o+=text(350,355,'כיוון הייחוס ימינה',sky,26)+arrow(145,390,248,390,sky,t,.4,4)+text(420,400,'−I₀ ≈ −43.30 A',pale,31);
  }else o+=text(350,376,'E → A',pink,34);
 }else if(mode){
  o+=arrow(55,65,246,65,mint,t)+arrow(643,65,419,65,mint,t,.65)+text(350,35,'הזנה משני קצוות',mint,28);
  if(stage==='sourceA')o+=line(48,373,650,373,mint,5)+line(48,363,48,383,mint,4)+line(650,363,650,383,mint,4)+text(349,355,'190 m',mint,30);
  if(stage==='sourceA-result'||stage==='sourceE-result'){
   const fromA=stage==='sourceA-result';
   o+=text(350,382,fromA?'A → B  ·  90.95 − j70.56 A':'E → D  ·  87.65 − j63.87 A',mint,32);
  }
 }else{
  const amps=['47.65 − j70.56','1.69 − j24.59','−77.69 + j26.69','−130.95 + j63.87'];
  const max=stage.startsWith('seg')?+stage.at(-1)+1:4;
  o+=text(350,36,'כיוון ההספק הפעיל',pale,28);
  for(let i=0;i<max;i++){
   const a=nodeX[i]+9,b=nodeX[i+1]-9,rev=i>=2;
   o+=arrow(rev?b:a,75,rev?a:b,75,rev?gold:mint,t,i===max-1?0:-2,5);
  }
  const j=max-1;
  o+=box(32,336,656,76,'#173c4b',j<2?mint:gold)
   +text(134,382,'I<tspan dy="7" font-size="24">'+names[j]+names[j+1]+'</tspan>',sky,34)+text(438,385,amps[j]+' A',pale,32);
 }
 return o;
}
function phasor(stage,t){
 const index=+stage[2],cos=[.707,.84,.82][index],a=-Math.acos(cos)*180/Math.PI;
 const I=[65,55000/(Math.sqrt(3)*400*cos),45000/(Math.sqrt(3)*400)][index];
 const [x,y]=polar(246,148,I*2.8,a),setup=stage.endsWith('-setup');
 let o=line(65,148,650,148,dim,3)+line(246,34,246,355,dim,3)
  +text(651,133,'Re',sky,23)+text(282,45,'Im',sky,23)
  +text(474,63,names[index+1]+' · '+(setup?'I = ?':Number(I.toFixed(3))+' A'),gold,31)
  +text(474,111,setup?'cos φ = '+cos:a.toFixed(2)+'°',pale,28);
 if(!setup)o+=arrow(246,148,x,y,gold,t);
 if(stage.endsWith('r')){
  o+=line(x,148,x,y,mint,3,'stroke-dasharray="9 8"')+line(246,y,x,y,sky,3,'stroke-dasharray="9 8"')
   +text(360,399,load[index]+' A',mint,31);
 }
 return o;
}

// The x coordinates follow cumulative distance. Keep B and C at their true
// heights, using separate callouts so their 31 mV difference stays legible.
function profile(k,t,numeric){
 const U=[400,398.118,398.087,399.031,405];
 const x=[0,65,95,115,190].map(d=>58+602*d/190);
 const y=U.map(v=>335-(v-398)*35);
 let o=line(58,362,686,362,dim,2)+line(58,72,58,362,dim,2)
  +text(58,47,'V',sky,26);
 const caption=['A → E','AB','BC','CD','DE'][k];
 if(k===0)o+=text(360,46,'מתח לאורך הקו',pale,29);
 else if(k===4&&numeric)o+=text(345,44,'C · 398.09 V',mint,32);
 else o+=text(287,45,caption,k<=2?mint:gold,31)+text(422,45,k<=2?'ירידה':'עלייה',pale,29);
 for(let i=0;i<5;i++){
  const c=i===2&&k>=3?pink:i>k?dim:sky;
  o+=text(x[i],404,names[i],c,29);
  if(i>k)continue;
  if(i>0){
   const progress=i===k?lerp(t,0,1):1;
   const u=x[i-1]+(x[i]-x[i-1])*progress,v=y[i-1]+(y[i]-y[i-1])*progress;
   o+=line(x[i-1],y[i-1],u,v,i<=2?mint:gold,6);
   if(progress<1){o+=dot(u,v,pale,7);continue;}
  }
  o+=line(x[i],y[i]+9,x[i],361,dim,2,'stroke-dasharray="5 6"')+dot(x[i],y[i],c,8);
  if(i===0||i===4)o+=text(i===0?97:645,y[i]-22,U[i],pale,27);
  else if(numeric){
   const tx=[0,214,330,428][i],ty=[0,242,165,110][i];
   o+=line(tx,ty+12,x[i],y[i]-14,c,2)+text(tx,ty,U[i].toFixed(3),i===2?pink:pale,27);
  }
 }
 return o;
}

function heating(rule,t){
 let out=text(360,45,rule?'הפסד שווה בשלושת המופעים':'קטע BC · חימום המוליך',pale,30);
 for(const [i,name] of (rule?['L1','L2','L3']:['BC']).entries()){
  const y=rule?120+83*i:195;
  out+=text(65,y+9,name,sky,27)+flow('M123 '+y+'H581',t,sky)+text(645,y+9,'R',gold,28);
  for(const x of [225,352,479])out+=arrow(x,y-5,x,y-45,pink,t,i*.34,4);
 }
 if(!rule)return out+text(360,291,'1.69 − j24.59 A',pale,30)+text(360,376,'|I| ≈ 24.65 A',mint,36);
 return out+text(318,379,'ΔP = 3 · I² · R = 3 · I² ·',mint,34)
  +text(566,353,'ρ · l',mint,32)+line(518,365,614,365,mint,3)+text(566,403,'A',mint,32);
}

function magnitude(t,setup){
 const x=160,y=102,u=x+1.694*10,v=y+24.588*10;
 let out=text(360,48,'BC',sky,32)+line(55,y,661,y,dim,3)+line(x,67,x,381,dim,3);
 out+=text(634,88,'Re',sky,24)+text(127,371,'Im',sky,24)
  +text(365,89,'1.69 A',mint,27)+arrow(x,y,u,y,mint,t,0,4);
 if(!setup)out+=line(u,y,u,v,sky,3,'stroke-dasharray="7 5"')
  +arrow(x,y,u,v,gold,t,.4,6)+text(411,212,'−j24.59 A',sky,30)+text(411,325,'|I| ≈ 24.65 A',gold,34);
 else out+=text(393,259,'|I| = ?',gold,36);
 return out;
}

function losses(stage,t){
 const data=[['AB','495.96 W',495.96,sky],['BC','19.18 W',19.18,mint],['CD','142.07 W',142.07,sky],['DE','1,675.85 W',1675.85,gold]];
 const active=stage==='lossall'?data.length:Number(stage.at(-1));
 return data.map(([name,value,p,c],i)=>{
  const y=44+i*100,known=i<=active;
  return text(48,y,name,known?c:dim,31,'start')+text(669,y,known?value:'?',known?pale:dim,31,'end')
   +box(48,y+16,621,24,'#18334b')
   +(known?box(48,y+16,621*p/1675.85*(i===active?lerp(t,0,.95):1),24,c):'');
 }).join('');
}

export function drawNet(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(scene.startsWith('ph'))return phasor(scene,t);
 if(scene.startsWith('prof'))return profile(+scene.at(-1),t,true);
 if(scene.startsWith('trend'))return profile(+scene.at(-1),t,false);
 if(scene==='loss-heat'||scene==='loss-rule')return heating(scene==='loss-rule',t);
 if(scene==='loss-setup'||scene==='loss-magnitude')return magnitude(t,scene==='loss-setup');
 if(scene.startsWith('loss'))return losses(scene,t);
 if(scene==='summary')return text(360,60,'הזנה דו־צדדית',mint,33)+text(360,144,'I₀ ≈ 43.30 A  ·  E → A',gold,34)+text(360,250,'Umin ≈ 398.09 V · C',mint,36)+text(360,352,'ΔP ≈ 2.33 kW',sky,38);
 return backbone(scene,t);
}
