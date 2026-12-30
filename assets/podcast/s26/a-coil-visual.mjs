import {mint,sky,gold,pink,pale,dim,lerp,text,dot,path,line,box,arrow,ground,lens,highlight,vec,polar} from './board.mjs';
export const sizes=[[700,2275*700/1725]];
const ranges={intro:[4,8,689,184],data:[3,36,693,165],angles:[217,214,240,105],a:[3,358,689,31],b:[3,389,689,26],c:[3,424,689,70],circuit:[105,520,480,361],switch:[110,563,149,163],fault:[222,691,110,163]};
export const marksFor=id=>[[0,highlight(ranges[id]||ranges.circuit)]];
function paper(id,images){const [x,y,w,h]=ranges[id]||ranges.circuit;return lens(images[0],...sizes[0],[Math.max(0,x-4),Math.max(0,y-8),Math.min(700-x+4,w+8),Math.min(sizes[0][1]-y+8,h+16)],highlight([x,y,w,h]));}
function circuit(scene,t){
 const coil=scene==='coil',fault=scene!=='healthy';
 // The star point joins the three windings. A bridge crosses another phase
 // without a connection, while a filled dot always indicates a connection.
 let o=text(112,34,'121/36 kV',sky,28)+line(62,75,62,202,pale,4)+text(29,134,'N',pale,28);
 for(let i=0;i<3;i++){
  const y=75+i*49,c=fault&&i===1?pink:sky;
  o+=dot(62,y,pale,5)+path('M62 '+y+'h22'+ 'q8 -22 16 0'.repeat(4)+'H654',c,4)+text(683,y+8,'L'+(i+1),c,27);
 }
 o+=line(62,202,coil?62:87,coil?238:230,coil?mint:pink,5)+dot(87,230,coil?dim:pale,5)
   +dot(62,202,pale,5)+dot(62,238,pale,5)
   +path('M62 238v10'+'q-23 8 0 16'.repeat(4)+'V323',coil?gold:dim,4)
   +text(95,294,coil?'IL':'L',coil?gold:dim,26)+ground(62,323)
   +text(63,386,coil?'SW 2':'SW 1',coil?mint:gold,27);
 if(coil)o+=arrow(24,252,24,310,gold,t,.2,4);
 for(let j=0;j<3;j++){
  const mid=268+j*162;
  o+=line(mid-44,323,mid+44,323,sky,4)+ground(mid,323)+text(mid,386,'20 km',pale,27);
  for(let i=0;i<3;i++){
   const x=mid+(i-1)*44,y=75+i*49,c=fault&&i===1?pink:sky;
   let lead='M'+x+' '+y;
   for(let k=i+1;k<3;k++)lead+='V'+(75+k*49-8)+'a8 8 0 0 1 0 16';
   o+=dot(x,y,c,6)+path(lead+'V250',c,3)
     +line(x-14,250,x+14,250,c,4)+line(x-14,262,x+14,262,c,4)+line(x,262,x,323,dim,3);
   if(fault&&i===1)continue;
   o+=arrow(x,269,x,316,mint,t,.15*j+.09*i,4);
  }
 }
 if(fault){
  // Branch from the L2 conductor of the first feeder, above its capacitor.
  o+=dot(268,210,pink,6)+path('M268 210H232a8 8 0 0 0 -16 0H166L140 253L163 248L145 279V323',pink,4)
    +ground(145,323)+arrow(145,272,145,316,pink,t,.6,4)+text(129,207,'IK',pink,26)+text(145,386,'K',pink,28);
 }
 return o;
}
function axes(){return line(58,218,668,218,dim,3)+line(348,28,348,380,dim,3)+text(664,199,'0°',sky,23)+text(421,40,'90°',sky,23)+text(62,199,'180°',sky,23);}
function phasors(scene,t){
 let o=axes(),X=348,Y=218,r=146;
 const V=[0,-120,120];
 if(scene==='axes')return o+text(179,357,'מתח בקילו־וולט',sky,27)+text(510,357,'זרם באמפר',mint,27);
 if(scene==='healthy-vector'){V.forEach((a,i)=>{o+=vec(X,Y,r,a,sky,t,i*.3)+text(...polar(X,Y,r+28,a),'E'+(i+1),sky,26)});return o+text(555,376,'20.785 kV',mint,27);}
 if(scene==='lead'){
  const start=30, end=start+90*lerp(t,.5,2.2);
  const [x,y]=polar(X,Y,85,start),[u,v]=polar(X,Y,85,end);
  return o+vec(X,Y,r,start,sky,60)+text(526,143,'U₁g',sky,26)+path(`M${x} ${y}A85 85 0 0 0 ${u} ${v}`,gold,4)+vec(X,Y,106,end,mint,60)+text(466,380,'+90°',gold,34)+text(220,112,'IC₁',mint,28);
 }
 if(scene==='shift'){
  const [x,y]=polar(X,Y,91,-120);
  V.forEach((a,i)=>{const [u,v]=polar(X,Y,91,a);o+=line(X,Y,u,v,dim,3,'stroke-dasharray="8 7"');if(i!==1)o+=arrow(x,y,u,v,sky,t,i*.35,5);});return o+dot(x,y,pink,8)+text(248,337,'L2 = g',pink,23)+text(535,346,'U₁g = E₁ − E₂',gold,26)+text(535,389,'U₃g = E₃ − E₂',gold,26);
 }
 const u=[30,90],i=[120,180];
 if(scene==='conversion'||scene==='ampere'){
  return text(360,46,'מתח כל מופע בריא ביחס לאדמה',sky,31)+box(20,91,230,103,'#173448',sky)+text(135,155,'36 kV',sky,38)+arrow(255,143,412,143,gold,t)+text(334,120,'× 1,000',gold,25)+box(421,91,276,103,'#173448',mint)+text(559,155,'36,000 V',mint,37)+text(360,275,'Xc = 331.57 Ω',pale,34)+text(360,366,scene==='conversion'?'|IC₁| = |IC₃| = ?':'|IC₁| = |IC₃| = 108.57 A',mint,37);
 }
 if(['volts','volts1','volts3','currents','current1','current3','all'].includes(scene)){u.forEach((a,j)=>{if((scene==='volts1'&&j===1)||(scene==='volts3'&&j===0))return;o+=vec(X,Y,r,a,sky,t,j*.35,5)+(j?text(283,58,'U₃g',sky,26):text(503,130,'U₁g',sky,26));});o+=text(534,50,'36 kV',sky,24);}
 if(['currents','current1','current3','sum-pair','sum','k','all'].includes(scene)){i.forEach((a,j)=>{if((scene==='current1'&&j===1)||(scene==='current3'&&j===0))return;o+=vec(X,Y,105,a,mint,t,.6+j*.35,5)+(j?text(187,204,'IC₃',mint,25):text(278,96,'IC₁',mint,25))});}
 if(['sum','k','all'].includes(scene)){
  const p=polar(X,Y,105,120),q=polar(X,Y,105,180),s=[p[0]+q[0]-X,p[1]+q[1]-Y];o+=line(...p,...s,dim,3,'stroke-dasharray="5 6"')+line(...q,...s,dim,3,'stroke-dasharray="5 6"')+arrow(X,Y,...s,gold,t,1)+text(s[0]-14,s[1]-24,'Σ · 150°',gold,25);
  if(scene!=='sum')o+=vec(X,Y,105*Math.sqrt(3),-30,pink,t,1.4)+text(565,335,'IK · −30°',pink,27);
 }
 return o+text(356,417,'U₂g = 0   ·   IC₂ = 0',pale,27);
}
function caps(scene,t){
 const branches=scene==='branches';
 const total=!branches?3:Math.min(3,1+Math.floor(t/1.4));
 let o=text(360,38,'הקיבולים של מופע אחד במקביל',sky,31)
   +line(84,98,636,98,sky,5)+line(84,285,636,285,dim,4)+ground(360,285);
 for(let j=0;j<3;j++){
  const x=160+200*j,active=j<total,c=active?mint:dim;
  const k=lerp(t,branches?1.4*j:0,.85);
  o+=text(x,81,'20 km',active?pale:dim,26)
    +line(x,98,x,162,active?sky:dim,4)+line(x,178,x,285,dim,4)
    +line(x-32,162,x+32,162,c,6)+line(x-32,178,x+32,178,c,6)
    +dot(x,98,active?sky:dim,6)+dot(x,285,dim,6)
    +box(x-86,205,172,54,'#152f46',c)
    +text(x,241,active?'3.2 µF':'',c,29);
  if(active&&k>0)o+=box(x-28,166,56*k,8,'#28766f','none',2);
 }
 const label=branches?'C = ?':scene==='cap'?'C = 9.6 µF':
   scene==='xc-formula'?'B = 1 / Xc = ω · C₀ · l':
   scene==='xc'?'Xc ≈ 331.57 Ω':'ω ≈ 314.16 rad/s';
 return o+text(360,350,total+' × 20 km',sky,29)+text(360,403,label,mint,36);
}
function compensation(scene,t){
 const full=scene==='comp',unknown=scene==='excess';
 const start=160,end=560,remaining=full?0:(end-start)*10/188.05;
 const coilEnd=start-remaining;
 // An axis rotated to the capacitive contribution at K. Display the arrows
 // head-to-tail on separate rows so the small excess is visible.
 let o=text(360,42,'תרומות לזרם התקלה בנקודה K',pale,31)
   +text(360,98,'זרם קיבולי  ·  \u200E188.05 A',mint,31)
   +arrow(start,126,end,126,mint,t)
   +line(start,116,start,331,dim,2,'stroke-dasharray="6 6"')
   +line(end,116,end,212,dim,2,'stroke-dasharray="6 6"')
   +arrow(end,202,coilEnd,202,gold,t,.7)
   +text(360,254,'תרומת הסליל  ·  \u200E'+(unknown?'?':full?'188.05 A':'198.05 A'),gold,31);
 if(!full)o+=line(coilEnd,212,coilEnd,331,dim,2,'stroke-dasharray="6 6"')
    +arrow(start,307,coilEnd,307,pink,t,1.4,5)+text(375,316,'זרם שיורי השראי  ·  \u200E10 A',pink,30);
 else o+=dot(start,307,mint,8)+text(360,316,'קיזוז מלא  ·  \u200E0 A',mint,31);
 return o+text(360,399,full?'החצים שווים והפוכים':'בנקודה K תרומת הסליל הפוכה לזרם בענף שלו',pale,26);
}
function inductance(t){
 let o='';
 for(const [index,label] of ['20,784.61 V','50 Hz','198.05 A'].entries()){
  const y=78+index*136,c=[sky,mint,gold][index];
  o+=box(17,y-43,253,86,'#152f46',c)+text(143,y+12,label,c,35)
     +arrow(279,y,419,212+(index-1)*82,c,t,index*.36,5);
 }
 return o+box(433,80,258,264,'#152f46',pale)
    +path('M467 164h16'+'q16 -56 32 0'.repeat(5)+'h16',gold,5)
    +text(562,239,'Lₚ = ?',pale,42)
    +text(562,302,'H',mint,36);
}
function residualVector(t){
 // A common scale for the opposing contributions. The narrow final arrow
 // lies at the origin, so its inset uses an explicit magnification.
 const X=360,Y=210,span=215;
 let o=line(37,Y,684,Y,dim,2)+line(X,50,X,371,dim,2)
   +text(671,192,'0°',dim,24)
   +text(537,43,'תרומות בנקודה K',pale,30)
   +vec(X,Y,span*188.05/198.05,-30,mint,t)
   +vec(X,Y,span,150,gold,t,.5)
   +text(196,79,'198.05 A ∠150°',gold,30)
   +text(530,357,'188.05 A ∠−30°',mint,30)
   +text(561,399,'תרומה קיבולית',mint,26)
   +text(167,30,'תרומת הסליל',gold,26);
 const r=span*10/198.05;
 const [u,v]=polar(X,Y,r,150);
 o+=dot(X,Y,pale,5)+line(X,Y,u,v,pink,4)+dot(u,v,pink,4)
    +'<circle cx="360" cy="210" r="24" stroke="'+pink+'" stroke-width="2" fill="none"/>'
    +line(343,227,278,266,pink,2,'stroke-dasharray="5 6"')
    +box(26,252,272,156,'#152f46',pink)
    +text(167,283,'שיורי, הגדלה פי 10',pale,24)
    +vec(195,348,r*10,150,pink,t,1.1)
    +text(162,390,'10 A ∠150°',pink,30);
 return o;
}
export function drawCoil(scene,t,images){
 if(scene.startsWith('paper:'))return paper(scene.slice(6),images);
 if(['healthy','fault','coil'].includes(scene))return circuit(scene,t);
 if(['branches','cap','omega','xc-formula','xc'].includes(scene))return caps(scene,t);
 if(['conversion','ampere','lead','sum-pair','axes','healthy-vector','shift','volts','volts1','volts3','currents','current1','current3','sum','k','all'].includes(scene))return phasors(scene,t);
 if(['comp','excess','residual'].includes(scene))return compensation(scene,t);
 if(scene==='inductance')return inductance(t);
 if(scene==='residual-vector')return residualVector(t);
 return text(360,56,'רשת עם סליל כיבוי',mint,35)+text(360,146,'IK = 188.05∠−30° A',gold,36)+text(360,242,'U₁g = 36∠30° kV',sky,32)+text(360,303,'U₃g = 36∠90° kV',sky,32)+text(360,391,'Lₚ ≈ 0.334 H',mint,38);
}
