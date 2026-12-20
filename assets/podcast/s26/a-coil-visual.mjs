import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,flow,bars,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,2275*700/1725]];
const ranges={intro:[4,8,689,184],data:[3,36,693,165],angles:[217,214,240,105],a:[3,358,689,31],b:[3,389,689,26],c:[3,424,689,70],circuit:[105,520,480,361],switch:[110,563,149,163],fault:[222,691,110,163]};
export const marksFor=id=>[[0,highlight(ranges[id]||ranges.circuit)]];
function paper(id,images){const [x,y,w,h]=ranges[id]||ranges.circuit;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-8),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+8,h+16)],highlight([x,y,w,h]));}
function circuit(scene,t){
 const coil=scene==='coil'||scene==='residual'||scene==='inductance',fault=scene!=='healthy';
 let o=text(98,36,'121/36 kV',sky,25)+dot(100,72,dim,21)+dot(100,96,dim,21)+line(100,117,100,133,sky,4)+dot(100,133,mint,7)+text(76,135,'N',mint,23);
 o+=line(100,133,56,133,dim,4)+line(56,133,56,187,dim,4)+dot(56,187,pale,4)+dot(56,213,pale,4)+line(56,187,coil?56:77,coil?213:208,coil?mint:pink,4)+path('M56 213v12q-24 7 0 15q-24 7 0 15q-24 7 0 15q-24 7 0 15v35',coil?mint:dim,4)+ground(56,320)+text(26,256,'L',coil?mint:dim,25);
 for(let i=0;i<3;i++){
  const y=149+i*35,c=fault&&i===1?pink:sky;
  o+=line(116,y,681,y,c,4)+text(691,y+8,'L'+(i+1),c,22);
  for(let j=0;j<3;j++){
   const x=199+j*152+i*26;
   o+=line(x,y,x,261,c,3)+line(x-10,261,x+10,261,c,4)+line(x-10,271,x+10,271,c,4)+line(x,271,x,326,dim,3)+ground(x,326);
   if(fault&&i!==1)o+=arrow(x,278,x,321,mint,t,j*.3,3);
  }
 }
 if(fault)o+=path('M225 184L239 218 222 213 241 247 224 241 243 287 243 355',pink,4)+ground(243,355)+text(271,368,'K',pink,23);
 for(let j=0;j<3;j++)o+=text(222+j*152,393,'20 km',pale,24);
 return o+text(350,418,coil?'SW · סגור':'SW · פתוח',coil?mint:gold,24);
}
function axes(){return line(58,218,668,218,dim,3)+line(348,28,348,409,dim,3)+text(664,206,'0°',sky,23)+text(377,40,'90°',sky,23)+text(58,205,'180°',sky,23);}
function phasors(scene,t){
 let o=axes(),X=348,Y=218,r=146;
 const V=[0,-120,120];
 if(scene==='axes')return o+text(360,357,'מתח בקילו־וולט · זרם באמפר',gold,27);
 if(scene==='healthy-vector'){V.forEach((a,i)=>{o+=vec(X,Y,r,a,sky,t,i*.3)+text(...polar(X,Y,r+28,a),'E'+(i+1),sky,26)});return o+text(555,376,'20.785 kV',mint,27);}
 if(scene==='lead'){
  const start=30, end=start+90*lerp(t,.5,2.2);
  const [x,y]=polar(X,Y,85,start),[u,v]=polar(X,Y,85,end);
  return o+vec(X,Y,r,start,sky,60)+text(526,143,'U₁g',sky,26)+path(`M${x} ${y}A85 85 0 0 0 ${u} ${v}`,gold,4)+vec(X,Y,106,end,mint,60)+text(360,380,'+90°',gold,34);
 }
 if(scene==='shift'){
  const [x,y]=polar(X,Y,91,-120);
  V.forEach((a,i)=>{const [u,v]=polar(X,Y,91,a);o+=line(X,Y,u,v,dim,3,'stroke-dasharray="8 7"');if(i!==1)o+=arrow(x,y,u,v,sky,t,i*.35,5);});return o+dot(x,y,pink,8)+text(248,337,'L2 = g',pink,23)+text(530,385,'U = E − E₂',gold,31);
 }
 const u=[30,90],i=[120,180];
 if(scene==='conversion'||scene==='ampere'){
  return text(360,46,'מתח כל מופע בריא ביחס לאדמה',sky,31)+box(20,91,230,103,'#173448',sky)+text(135,155,'36 kV',sky,38)+arrow(255,143,412,143,gold,t)+text(334,120,'× 1,000',gold,25)+box(421,91,276,103,'#173448',mint)+text(559,155,'36,000 V',mint,37)+text(360,275,'Xc = 331.57 Ω',pale,34)+text(360,366,scene==='conversion'?'|Ic₁| = |Ic₃| = ?':'|Ic₁| = |Ic₃| = 108.57 A',mint,37);
 }
 if(['volts','volts1','volts3','currents','current1','current3','all'].includes(scene)){u.forEach((a,j)=>{if((scene==='volts1'&&j===1)||(scene==='volts3'&&j===0))return;o+=vec(X,Y,r,a,sky,t,j*.35,5)+text(...polar(X,Y,r+33,a),'U'+(j?3:1)+'g',sky,25);});o+=text(534,50,'36 kV',sky,24);}
 if(['currents','current1','current3','sum-pair','sum','k','all'].includes(scene)){i.forEach((a,j)=>{if((scene==='current1'&&j===1)||(scene==='current3'&&j===0))return;o+=vec(X,Y,105,a,mint,t,.6+j*.35,5)+text(...polar(X,Y,137,a),'Ic'+(j?3:1),mint,24)});}
 if(['sum','k','all'].includes(scene)){
  const p=polar(X,Y,105,120),q=polar(X,Y,105,180),s=[p[0]+q[0]-X,p[1]+q[1]-Y];o+=line(...p,...s,dim,3,'stroke-dasharray="5 6"')+line(...q,...s,dim,3,'stroke-dasharray="5 6"')+arrow(X,Y,...s,gold,t,1)+text(s[0]-14,s[1]-24,'Σ · 150°',gold,25);
  if(scene!=='sum')o+=vec(X,Y,105*Math.sqrt(3),-30,pink,t,1.4)+text(565,335,'IK · −30°',pink,27);
 }
 return o+text(356,411,'U₂g = 0   ·   Ic₂ = 0',pale,27);
}
function caps(scene,t){let o=line(75,107,645,107,sky,5)+line(75,317,645,317,dim,4);for(let j=0;j<3;j++){const x=170+190*j;o+=line(x,107,x,202,sky,4)+line(x-34,202,x+34,202,mint,6)+line(x-34,218,x+34,218,mint,6)+line(x,218,x,317,sky,4)+text(x,173,'3.2 µF',pale,26);}return o+ground(360,317)+text(360,58,'3 × 20 km',sky,32)+text(360,398,scene==='cap'?'C = 9.6 µF':scene==='xc-formula'?'Xc = 1 / (ωC)':scene==='xc'?'Xc = 331.57 Ω':'ω = 314.16 rad/s',mint,33);}
function compensation(scene,t){let o=line(60,215,660,215,dim,3)+dot(360,215,pale,6)+text(590,55,'קיבולי',mint,29)+text(134,55,'השראי',gold,29)+arrow(360,170,590,170,mint,t)+text(480,138,'188.05 A',mint,31);const k=scene==='residual'||scene==='inductance'?198.05:188.05;o+=arrow(360,260,360-k/188.05*230,260,gold,t,.7)+text(225,306,k.toFixed(2)+' A',gold,31);o+=text(360,390,scene==='residual'||scene==='inductance'?'10 A · שיורי השראי':'0 A · קיזוז מלא (אידאלי)',pink,31);return o;}
export function drawCoil(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(['healthy','fault','coil'].includes(scene))return circuit(scene,t);
 if(['cap','omega','xc-formula','xc'].includes(scene))return caps(scene,t);
 if(['conversion','ampere','lead','sum-pair','axes','healthy-vector','shift','volts','volts1','volts3','currents','current1','current3','sum','k','all'].includes(scene))return phasors(scene,t);
 if(['comp','residual','inductance'].includes(scene))return compensation(scene,t);
 return text(360,56,'רשת עם סליל כיבוי',mint,35)+text(360,146,'IK = 188.05∠−30° A',gold,36)+text(360,242,'U₁g = 36∠30° kV',sky,32)+text(360,303,'U₃g = 36∠90° kV',sky,32)+text(360,391,'L = 0.334 H',mint,38);
}
