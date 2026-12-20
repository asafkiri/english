import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,1518*700/1882]];
const nodeX=[48,198,349,500,650], names=['A','B','C','D','E'], lengths=[65,30,20,75], load=['45.96−j45.97','79.39−j51.28','53.26−j37.18'];
const ranges={intro:[4,8,691,126],data:[4,8,691,126],network:[2,145,674,150],a1:[10,362,680,53],a2:[10,416,680,48],a3:[12,466,679,45],b:[12,511,680,22],c:[12,535,680,24],B:[133,229,82,68],C:[289,229,79,68],D:[442,229,79,68],E:[558,155,113,57],A:[4,152,113,57]};
export function mark(id){return highlight(ranges[id]||ranges.network);}
export const marksFor=id=>[[0,mark(id)]];
export function paper(id,images){const r=ranges[id]||ranges.network;const [x,y,w,h]=r;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-7),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+7,h+14)],mark(id));}
function backbone(stage,t){
 let o=line(nodeX[0],172,nodeX[4],172,dim,6);
 names.forEach((name,i)=>{const x=nodeX[i];o+=dot(x,172,sky,8)+text(x,146,name,sky,28);if(i<4)o+=text((x+nodeX[i+1])/2,112,lengths[i]+' m',pale,23);});
 const measuring=stage.startsWith('dist')||stage==='term1';
 const mode=stage==='equal'||stage==='map'||measuring||stage.startsWith('source'), disconnected=stage==='balance'||stage==='resistance'||stage==='voltage';
 o+=text(66,205,'400 V',mint,27)+text(650,205,mode?'400 V':'405 V',mint,27);
 for(let i=1;i<=3;i++){
  const x=nodeX[i],c=[gold,sky,mint][i-1];
  if(disconnected)o+=line(x,172,x,203,dim,3)+line(x,203,x+19,224,pink,3)+line(x,239,x,270,dim,3)+text(x,297,'מנותק',dim,20);
  else o+=arrow(x,172,x,250,c,t,i*.15,4)+text(x,280,['65 A','55 kW','45 kVA'][i-1],c,22)+text(x,307,['0.707','0.84','0.82'][i-1],pale,19);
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
   o+=text(nodeX[i],376,(i>1?'+ ':'')+dist[i]+' × I<tspan dy="7" font-size="21">'+names[i]+'</tspan>',c,31);
  }
 }else if(disconnected){
  o+=arrow(640,83,55,83,pink,t,0,6)+text(360,46,stage==='balance'?'I₀ = −43.30 A':stage==='resistance'?'R = 0.06667 Ω':'ΔVf = −2.887 V',gold,30);
 }else if(mode){
  o+=arrow(55,65,246,65,mint,t)+arrow(643,65,419,65,mint,t,.65)+text(360,35,'הזנה משני קצוות',mint,28);
  if(stage==='sourceA')o+=line(48,373,650,373,mint,5)+line(48,363,48,383,mint,4)+line(650,363,650,383,mint,4)+text(349,355,'190 m',mint,30);
 }else{
  const c=['47.65−j70.56','1.69−j24.59','−77.69+j26.69','−130.95+j63.87'];
  const max=stage.startsWith('seg')?+stage.at(-1)+1:4;
  for(let i=0;i<max;i++){
   const a=nodeX[i]+9,b=nodeX[i+1]-9,rev=i>=2;
   o+=arrow(rev?b:a,80,rev?a:b,80,i<2?mint:gold,t,i*.25,5);
   if(i===max-1||max===4){const xx=90+i*175;o+=box(xx-79,345,158,53,'#173c4b',i<2?mint:gold)+text(xx,364,names[i]+names[i+1],sky,19)+text(xx,388,c[i],pale,18);}
  }
 }
 return o;
}
function phasor(index,t,showRect){
 const I=[65,94.507,64.952][index],cos=[.707,.84,.82][index],a=-Math.acos(cos)*180/Math.PI,r=I*2.8;
 const [x,y]=polar(284,160,r,a);
 let o=line(65,160,650,160,dim,3)+line(284,34,284,400,dim,3)+text(651,145,'Re',sky,23)+text(304,45,'Im',sky,23)+arrow(284,160,x,y,gold,t)+text(507,88,['B','C','D'][index]+' · '+I+' A',gold,31)+text(476,127,a.toFixed(2)+'°',pale,26);
 if(showRect)o+=line(x,160,x,y,mint,3,'stroke-dasharray="9 8"')+line(284,y,x,y,sky,3,'stroke-dasharray="9 8"')+text((284+x)/2,y+42,load[index]+' A',mint,27);
 return o;
}
function profile(k,t){const U=[400,398.118,398.087,399.031,405],x=[62,260,351,412,650],y=U.map(v=>350-(v-397.7)*37);let o=line(50,360,684,360,dim,2)+line(50,60,50,360,dim,2)+text(47,37,'V',sky,26);for(let i=0;i<5;i++){if(i>k)break;if(i)o+=line(x[i-1],y[i-1],x[i],y[i],i<=2?mint:gold,5);o+=dot(x[i],y[i],i===2?pink:sky,8)+text(x[i],391,names[i],sky,26)+text(x[i] +(i===1?-26:i===2?26:0),y[i]-21,U[i].toFixed(2),i===2?pink:pale,25);}if(k===4)o+=text(353,50,'C · 398.09 V',mint,34);return o;}
export function drawNet(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(scene.startsWith('ph'))return phasor(+scene[2],t,scene.endsWith('r'));
 if(scene.startsWith('prof'))return profile(+scene.at(-1),t);
 if(scene==='loss-heat'||scene==='loss-rule'){
  const rule=scene==='loss-rule';
  return text(360,42,rule?'אותו הפסד בכל מופע':'קטע BC · כל הזרם מחמם את המוליך',pale,28)+
   (rule?['L1','L2','L3']:['BC']).map((name,i)=>{
    const y=rule?105+90*i:187;
    return text(65,y+9,name,sky,26)+flow('M123 '+y+'H581',t,sky)+
     text(642,y+9,'R',gold,25)+[225,352,479].map(x=>arrow(x,y-5,x,y-45,pink,t,i*.34,4)).join('');
   }).join('')+text(360,384,rule?'ΔP = 3 |I|² R':'|I| ≈ 24.65 A',mint,35);
 }
 if(scene.startsWith('loss')){const vals=[['AB','495.96 W',495.96,sky],['BC','19.18 W',19.18,mint],['CD','142.07 W',142.07,sky],['DE','1,675.85 W',1675.85,gold]];return bars(scene==='lossall'?vals:[vals[+scene.at(-1)]],t,1675.85)+(scene==='lossall'?'':text(360,225,'ΔP = 3 |I|² R',mint,36));}
 if(scene==='summary')return text(360,60,'הזנה דו־צדדית',mint,33)+text(360,144,'I₀ = 43.30 A   E → A',gold,34)+text(360,250,'Umin = 398.09 V · C',mint,36)+text(360,352,'ΔP = 2.33 kW',sky,38);
 return backbone(scene,t);
}
