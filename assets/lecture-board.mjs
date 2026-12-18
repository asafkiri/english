// Pure SVG frames. No timers, CSS animation clocks or retained drawing state.
const B='#1466b9',O='#c5520b',G='#087553',R='#c5303a',V='#743bb2',N='#163853',D='#839bae',W='#fff';
const clamp=u=>Math.min(1,Math.max(0,u));
const ramp=(a,b,t)=>clamp((t-a)/(b-a));
const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h,c='#edf4fa',rx=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
const dot=(x,y,r,c=N,fill=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="1.7"/>`;
const path=(d,c=N,w=2,more='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const line=(x,y,X,Y,c,w)=>path(`M${x} ${y}L${X} ${Y}`,c,w);
const txt=(x,y,str,c=N,size=12)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-weight="700" fill="${c}" direction="${/[א-ת]/.test(str)?'rtl':'ltr'}">${str}</text>`;
const earth=(x,y)=>path(`M${x} ${y}v6m-9 0h18m-15 4h12m-9 4h6`,G,1.7);
const tr=(x,y,c)=>dot(x-6,y,11,c,W)+dot(x+6,y,11,c,W);
const arrow=(x,y,X,Y,c,u=1)=>{
 const a=Math.atan2(Y-y,X-x),p=x+(X-x)*u,q=y+(Y-y)*u;
 return line(x,y,p,q,c,2.4)+path(`M${p-6*Math.cos(a-.52)} ${q-6*Math.sin(a-.52)}L${p} ${q}L${p-6*Math.cos(a+.52)} ${q-6*Math.sin(a+.52)}`,c,2.5);
};
const flow=(d,t,c=B)=>path(d,c,2.6,`stroke-dasharray="7 9" stroke-dashoffset="${-t*25}"`);
const fault=(x,y)=>path(`M${x+4} ${y-12}l-10 13h11l-9 13`,R,3.2);
function vec(x,y,len,deg,c,u=1){
 const a=deg*Math.PI/180;
 return arrow(x,y,x+len*Math.cos(a),y-len*Math.sin(a),c,u);
}
const chart=(title,sub,art)=>box(4,98,352,81,'#f0f5fb',9)+art+txt(268,124,title,N,13)+txt(268,148,sub,V,13);
function bars(title,pairs,u,max,limit=0){
 return box(4,98,352,81,'#eff5fa',10)+txt(180,115,title)+pairs.map(([name,v,c],k)=>{
 const y=121+25*k;
 return txt(45,y+12,name,N,11)+box(83,y,198,14,'#dbe6ef')+box(83,y,198*Math.min(1,v/max)*u,14,c)+txt(316,y+12,v===null?'?':Math.round(v*u*100)/100,c,12);
 }).join('')+(limit?path(`M${83+198*limit/max} 119v48`,V,1.7,'stroke-dasharray="3 3"'):'');
}
function table(title,heads,values,idx,u){
 const w=330/heads.length;
 return box(4,98,352,81,'#eff5fa',10)+txt(180,114,title)+heads.map((h,i)=>{
 const x=15+i*w;
 return box(x,119,w-3,22,i===idx?'#ffdfbf':'#dce9f7')+txt(x+w/2,134,h,i===idx?O:N)+box(x,143,w-3,29,i===idx?'#d4f3e5':W)+txt(x+w/2,162,i===idx&&u<.45?'?':values[i],i===idx?G:N,14);
 }).join('');
}
function ground(mode,u,t){
 const isolated=mode==='IT',tt=mode==='TT',rcd=mode==='RCD'||isolated;
 const hit=u>.32,open=u>.78&&!isolated;
 return path('M26 120H85M109 120H172V137M172 147V154H26V120',D,1.6)+
 dot(26,137,9,B,W)+txt(26,141,'∿',B,14)+box(150,132,45,23,'#d7e3ec')+txt(172,146,'M')+
 (isolated?path('M49 155v5m-7 0h14m-14 4h14m-7 0v6',B,1.3):line(26,154,26,163))+earth(isolated?49:26,isolated?164:163)+
 (tt||isolated||mode==='RCD'?earth(193,155):path('M193 154v11H26V154',G))+
 (rcd?`<ellipse cx="126" cy="137" rx="10" ry="25" stroke="${V}" stroke-width="2" fill="none"/>`:'')+
 line(85,120,109,open?107:120,open?R:G,2.8)+
 (!open?flow('M26 120H172V132',t)+(!hit?flow('M150 154H26',t):flow('M172 132L193 154'+(isolated||tt||mode==='RCD'?'v7':'V165H26V154'),t,isolated?O:R)):'')+
 (hit?fault(192,137):'')+txt(35,115,'L',B)+txt(59,151,'N',N)+txt(271,123,mode,V,15)+txt(271,147,open?'המפסק נפתח':hit?isolated?'זרם דרך קיבול':'תקלה לגוף':'עבודה רגילה',hit?R:B)+
 txt(272,166,isolated?'משגוח בידוד':tt?'חזרה באדמה':mode==='RCD'?'בדיקת הפרש':'חזרה במוליך הגנה',G,11);
}
function road({i,j,u,progress:p,result},t){
 const l=i<6;
 let s=box(10,14,340,64,'#e0e9ed')+box(10,9,340,9,'#c3e7ce')+box(10,76,340,9,'#c3e7ce')+path('M12 47H348',W,2,'stroke-dasharray="9 5"');
 if(l){
  [[54,17],[306,17],[180,76]].forEach(([x,y],k)=>{
   const current=i===0||((k===2)===(i===1?j<2:i===2?j<2:i===3?j<2:i<5));
   const c=current?O:i===5||k===2?G:D;
   s+=line(x,y,180,47,c,1.5)+dot(x,y,5,c,W)+txt(x+(k===2?18:0),y+(k===2?7:18),k+1,c);
   if(current)s+=dot(x+(180-x)*(t%1),y+(47-y)*(t%1),2.5,O);
  });
  s+=txt(111,13,'15 m')+txt(247,13,'15 m')+txt(330,51,'10 m')+txt(155,41,'M',V,14)+dot(180,47,4,V)+txt(28,93,'H = 6 m',B,10);
 }else{
  s+=list(20,k=>{
   const x=18+k*17,y=k%2?76:18;
   return line(x,47,x,y,D,1)+dot(x,y,4,k<20*(i===6?p:1)?[B,O,V][k%3]:D,W);
  })+flow('M11 47H340',t)+txt(46,39,'15 m',B)+txt(307,65,'300 m',B)+txt(178,91,'L1   •   L2   •   L3',N,11);
 }
 if(i===3){
  const near=j<2,a=near?40:69,d=near?100:135;
  return s+`<svg x="3" y="98" width="174" height="82" viewBox="110 609 357 184"><image href="${scan(1,2)}" width="589" height="880"/>${vec(290,626,d,near?-90-a:a-90,O,clamp(u*3))}</svg>`+txt(263,123,near?'רוחבי · שמאל':'אורכי · ימין')+txt(263,150,near?'40°':'69°',O,16)+txt(263,170,'cd / klm',B);
 }
 if(i===0)return s+chart('שטף אור','lm / W',dot(90,124,8,O,'#ffecae')+list(9,k=>vec(90,124,32,-20-k*17,O,.6+.38*(t%1))));
 if(i===1)return s+chart('מבט על','15 m × 5 m',path('M24 115H151V160H24Z',D)+line(24,115,151,160,O,2.6)+txt(89,111,'15 m',B,11)+txt(166,144,'5 m',B,11)+dot(151,160,4,V));
 if(i<4){
  const d=i===1?115:((i===2&&j===2)?132:46);
  return s+chart(i===0?'שטף לכל פנס':i===1?'מבט על':'מבט צד',i===1?'15 m × 5 m':'H = 6 m',
   path(`M24 109V164H${24+d}`,B)+line(24,109,24+d,164,O,2.5)+dot(24+d,164,4,V)+txt(28+d,155,'M',V)+path(`M24 132A23 23 0 0 0 ${24+23*Math.sin(Math.atan(d/55))} ${109+23*Math.cos(Math.atan(d/55))}`,O)+dot(24+d*(t%1),109+55*(t%1),3,O));
 }
 if(i<6)return bars('תרומה לנקודה · לוקס',[['3',48.36,G],['1 + 2',i===5?12.66:0,O]],clamp(p*1.4),55);
 if(i<11)return bars('מפל באחוזים · הגבול בסגול',[['ΔU',i===8&&result?1.36:i===10&&result?1.70:null,B],['limit',2,V]],clamp(p*1.5),2.25,2);
 if(i===11)return s+table('נחושת · תלת־מופעי · זרם מותר',['mm²','Iz','× 0.91','Ib'],['2.5','27 A','24.57 A','3.03 A'],2,p);
 return s+ground(['TT','TN-S','RCD'][i-12],p,t);
 function bars(...args){return s+meters(...args)}
}
const meters=bars;
function factory({i,j,u,progress:p,result},t){
 let s=path('M18 30H338M136 13V51',N,2.4)+txt(41,20,'400 V',B)+txt(94,50,'115 m',B)+flow('M18 30H136',t);
 for(const [k,x] of [178,247,317].entries())s+=path(`M${x} 30v28`,N)+dot(x,58,12,i===2||k===0&&i<2?O:N,W)+txt(x,62,'M')+txt(x,87,['3×55','6×20','10×5'][k]+' kW',B,11);
 if(i>=9)s+=path('M136 30V61H56M56 56v10m-5-10v10',G)+txt(87,82,'Qc',G)+dot(121,30,6,V,'none');
 else s+=txt(73,75,'cos φ',V)+txt(176,16,'0.85')+txt(247,16,'0.82')+txt(317,16,'0.80');
 if(i<4||i===9||i===10){
  const h=i===0?0:64*(i===9?1-.366*p:i===10?1-.476*p:i<3?p:1);
  return s+chart(i>=9?'פיצוי בקבלים':'משולש הספקים',i>=9?'P = 250.5 kW':'S = P + jQ',path('M28 169h111',B,3)+line(139,169,139,169-h,O,3)+arrow(28,169,139,169-h,V)+txt(73,164,'P',B)+txt(152,161-h*.5,'Q',O)+txt(69,151-h*.42,'S',V)+(i>=9?arrow(164,105,164,169-h,G):''));
 }
 if(i===4||i===5)return s+table('מקדמי תיקון · שורת החישוב',['40°C','2 K·m/W','4 × Al'],['0.91','1.05','0.60'],j===0?0:2,p);
 if(i===6)return s+bars('בדיקת העמסה · אמפר',[['150 mm²',447.174,R],['185 mm²',502.21,G]],clamp(p*2),550,500);
 if(i===7||i===8)return s+chart('ארבעה במקביל','115 m',path('M28 110V167M165 110V167')+list(4,k=>flow(`M28 ${111+18*k}H165`,t,k===j?O:B)));
 if(i===12||i===13){
  const y=x=>164-57*Math.exp(-x/60);
  return s+chart('פריקת הקבל','t = 60 s',path('M15 105v59H183',D)+path('M15 159H183',R,1.5,'stroke-dasharray="3 3"')+path('M15 107'+list(160,k=>`L${16+k} ${y(k+1)}`),B)+dot(15+150*p,y(150*p),4,O)+txt(159,147,'50 V',R,11));
 }
 if(i===14||i===15)return s+table(i===14?'מבטחי קצר':'דוגמה · מגש מחורר',['יציאה','דרגה','לוח'],i===14?['In','50 A','200 A']:['Cu','6 mm²','70 mm²'],j?2:1,p);
 return s+box(5,99,350,79)+path('M15 109H187M22 109V123',B)+box(9,123,37,27,'#dacefd')+txt(28,141,'בקר',V)+list(4,k=>{
  const x=68+k*38;
  return path(`M${x} 109v19m0 11v14m-8 0h16m-16 5h16`,N)+line(x,139,x+(p*5>k?0:8),128,G,2)+dot(x,117,3,B)+path(`M46 136H${x-5}`,V,1,'stroke-dasharray="2 3"');
 })+path('M28 123V97H121V36',V,1.3,'stroke-dasharray="4 4"')+path('M277 106L229 167H325Z',G,2)+txt(276,143,'Δ',G,17)+txt(275,157,'C ∥ R',N,11)+txt(100,173,'KM  ×  4',V);
}

function dual({i,j,u,progress:p,result},t){
 const isolated=i===5||i===6,actual=i>=7;
 let s=path('M16 34H344',N,3)+txt(27,62,'400 V',B)+txt(330,62,i<5?'400 V':'405 V',B);
 const nodes=[16,96,178,258,344];
 nodes.forEach((x,k)=>{
  const y=nodes[k+1];
  if(y){
   const rev=isolated||k>=2;
   if(isolated||actual||k===0||k===3){
    const dir=rev?-1:1,l=rev?y-6:x+6,r=rev?x+6:y-6;
    s+=flow(`M${l} 34H${r}`,t,B)+arrow((x+y)/2-dir*7,34,(x+y)/2+dir*7,34,B);
   }
   s+=txt((x+y)/2,24,[65,30,20,75][k]+' m',D,11);
  }
  s+=dot(x,34,4,k===2&&i===11?G:N,W)+txt(x,13,'ABCDE'[k],k===2&&i===11?G:N);
  if(k>0&&k<4){
   s+=isolated?path(`M${x} 38v6l-6 9m6 3v4`,D):arrow(x,40,x,59,k===1&&i===0?O:B);
   s+=txt(x,74,['','65 A','55 kW','45 kVA'][k],isolated?D:B)+txt(x,88,['','.707 L','.84 L','.82 L'][k],D,11);
  }
 });
 if(i===2||i===3)return s+chart('מרחק לקצה הנגדי',['B → E','C → E','D → E'][Math.min(j,2)],list(3,k=>line(20+k*32,115+k*22,(20+k*32)+(142-k*32)*clamp(3*p-k),115+k*22,k===j?O:B,5)));
 if(isolated)return s+chart('זרם איזון','405 V → 400 V',txt(31,128,'A')+txt(161,128,'E')+arrow(161,143,31,143,B,clamp(2*p))+txt(93,166,'ΔU = −5 V',O));
 if(i===10||i===11){
  const points=[[16,139],[83,161],[145,162],[210,145],[325,106]];
  return s+path('M16 104V176H340',D,1)+path('M16 139L83 161L145 162L210 145L325 106',B,2.5,`pathLength="1" stroke-dasharray="${p} 1"`)+points.map(([x,y],k)=>txt(x+5,y-7,'ABCDE'[k],k===2?G:N)+dot(x,y,3,k===2?O:B)).join('')+txt(236,174,'פרופיל מתח · סכמטי',D,11);
 }
 if(i>=12)return s+box(4,98,352,81)+[495.96,19.18,142.07,1675.85].map((v,k)=>{
  const h=52*v/1676*clamp(p*2);
  return box(26+83*k,161-h,54,h,k===3?O:B)+txt(53+83*k,175,['AB','BC','CD','DE'][k])+txt(53+83*k,155-h,Math.round(v)+' W',N,11);
 }).join('');
 const pts=[[65,-45],[94.507,-32.86],[64.95,-34.92],[90.95,-70.56],[87.65,-63.87],[0,0],[0,0],[47.65,-70.56],[1.69,-24.59],j<2?[-77.69,26.69]:[-130.95,63.87]];
 let [x,y]=pts[i];if(i<3){const alpha=y*Math.PI/180;y=x*Math.sin(alpha);x=x*Math.cos(alpha)}
 return s+chart('מישור הזרם','Re + j Im',path('M14 135H193M102 105V173',D,1)+arrow(102,135,102+x*.52,135-y*.49,O,clamp(p*2))+txt(182,126,'Re',D,11)+txt(82,114,'Im',D,11));
}
function earthFault({i,j,progress:p,result},t){
 let s=txt(116,12,'121 / 36 kV',N,11)+tr(98,29,O)+path('M81 29H46V46M46 51v14',D)+txt(23,46,'SW',V)+earth(46,73)+path('M46 65q-9 2 0 4q-9 2 0 4',N);
 if(i>=9)s+=flow('M81 29H46V65',t,G);else s+=line(46,46,37,52,N);
 s+=list(3,k=>{
  const x=111+8*k,y=44+9*k;
  return path(`M${x} 39V${y}H333`,k===1?R:N,1.5)+txt(347,y+3,'L'+(k+1),N,10)+list(3,m=>{
   const X=163+m*67+12*k;
   return line(X,y,X,89,D,1.5)+dot(X,y,2.1,N)+(i>=5&&k!==1?flow(`M${X} ${y}V88`,t,B):'');
  });
 });
 s+=txt(253,26,'3 × 20 km',B)+flow('M119 53H175V72',t,R)+fault(175,76)+txt(147,85,'K',R)+earth(175,83);
 if(i<2)return s+chart('קיבולים במקביל','C₀ · 3ℓ',path('M35 115H159M35 160H159',N)+list(3,k=>path(`M${40+57*k} 115v19m-10 0h20m-20 6h20m-10 0v20`,p>(k/3)?O:D))+earth(97,160));
 if(i>=9)return s+chart('זרמים מנוגדים','IL − IC',arrow(31,129,165,129,B)+arrow(165,152,24,152,G,clamp(2*p))+txt(96,121,'IC',B)+txt(96,167,'IL',G));
 let z=path('M17 139H189M99 103V174',D,1);
 if(i<=3){
  const f=i===3?clamp(p*1.4):0;
  z+=list(3,k=>vec(99+15*f,139-26*f,30,[0,-120,120][k],k===1?R:B,clamp(p*3)));
  return s+chart('מתחי המקור',i===3?'L2 = 0':'0°   ±120°',z);
 }
 const c=i>=5&&(i!==7||j===1);
 z+=vec(99,139,32,30,B)+vec(99,139,32,90,B);
 if(c){
  const turn=i===5||i===7?clamp((p-.36)*2):1;
  z+=vec(99,139,31,30+90*turn,O)+vec(99,139,31,90+90*turn,O);
 }
 if(i===6||i===8){
  z+=vec(99-15.5*clamp(2*p),139-26.85*clamp(2*p),31,180,O)+vec(99,139,53.69,150,V,clamp(p*2));
  if(j>=1)z+=vec(99,139,53.69,-30,G,clamp((p-.35)*3));
 }
 return s+chart(c?'מתח בכחול · זרם בכתום':'מתחים לאדמה',i===6||i===8?'ΣI ↔ IK':c?'I leads U +90°':'30°   /   90°',z);
}
function taps({i,j,progress:p,result},t){
 let s=path('M15 46H103V23H193V70H103V46M193 46H339V75M224 46V75')+dot(15,46,4,B)+dot(103,46,4,N)+dot(193,46,4,N)+dot(339,46,4,N);
 s+=txt(15,33,'A')+txt(91,33,'B')+txt(207,34,'C')+txt(339,32,'D')+txt(49,67,'163 kV')+txt(52,38,'−1%',B)+txt(273,38,'10 km',B);
 s+=flow('M193 46H339V75',t,i<=2?O:B)+txt(321,89,'10+j3',B)+txt(223,89,'30+j9',i<3?D:B);
 s+=list(2,k=>tr(147,23+47*k,i<3?D:O)+txt(147,50+42*k,'T'+(k+1),N,11));
 if(i>=3)s+=flow('M15 46H103V23H130M103 46V70H130M164 23H193V46H224V75M164 70H193V46',t);
 if(i===3)return s+bars('חלוקה שווה · מגה ואט',[['T1',20,G],['T2',20,G]],clamp(p*2),40);
 if(i===4||i===5)return s+chart('הצד המשני','ΔU ≈ QX / U',tr(91,132,O)+txt(46,164,'161 kV')+txt(146,164,'22 kV')+flow('M24 132H74M108 132H163',t));
 if(i>=8){
  const k=i===8?Math.min(3,Math.floor(p*4)):j===0?3:4;
  return s+chart('צעדים בראשוני',k+' × −2.5%',list(5,m=>box(25+m*32,157-10*m,23,10*m+5,k===m?O:D)+txt(36+m*32,175,m,N,10))+line(14,128,185,128,V,1));
 }
 return s+chart('מפל לאורך ההזנה','C → D',path('M17 114H68L148 161H175',D)+dot(68+p*80,114+p*47,4,O)+txt(47,131,'C')+txt(161,151,'D'));
}

function faultStudy({i,j,u,progress:p,result},t){
 const a=i>=4&&i<6,b=i>=6&&i<11,c=i>=11,loc=a?41:b?135:288;
 const open=i===5&&p>.61||(i===10||i===13)&&p>.86;
 let s=txt(33,16,'22 kV',B)+txt(137,15,'400 V',B)+txt(214,19,'6 × 85 m',N)+txt(291,13,'C',N)+txt(41,78,'A')+txt(135,89,'B')+txt(86,89,'TR',N,11);
 s+=path('M8 47H28M41 47H69M103 47H112M127 47H135M135 21V74M288 19V76M135 36H197V64H135M197 49H256M270 49H288',D,2.2);
 s+=line(112,47,127,b&&open?36:47,N)+line(28,47,41,a&&open?34:47,N)+line(256,49,270,c&&open?36:49,N);
 s+=list(4,k=>path(`M288 ${24+15*k}h52`,D)+txt(346,28+15*k,'L'+(k+1),N,10));
 if(!open){
  s+=flow('M8 47H'+(a?'41':'69'),t);
  if(!a)s+=flow('M103 47H135',t);
  if(!a&&!b)s+=flow('M135 36H197V49H288M135 64H197V49',t)+(!c?list(4,k=>flow(`M288 ${24+k*15}H333`,t)):'');
 }
 s+=tr(86,47,b?O:i>10?G:N);
 if(i>=4)s+=fault(loc,a||b?46:49)+txt(loc+12,33,'K',R)+txt(220,91,open?'לאחר ניתוק':i>=14?'רגע השיא':'קצר תלת־מופעי',R,11);
 if(i<2)return s+chart('שישה במקביל','I / 6',path('M30 108V168M157 108V168')+list(6,k=>flow(`M30 ${108+12*k}H157`,t,k===Math.floor(p*6)?O:B)));
 if(i===2)return s+table('מקדמי תיקון לזרם המותר',['50°C','6 × Cu','Iz′ / Iz'],['0.85','0.73','0.6205'],j,p);
 if(i===3)return s+bars('תיקון הזרם · סף באמפר',[['120 mm²',206.01,R],['150 mm²',237.65,G]],clamp(p*1.5),255,230.94);
 if(i===4||i===5||i===10||i===13){
  const pair=a?[11.55,12.5]:b?[39.72,50]:[32.33,36];
  return s+bars('זרם צפוי מול דירוג לדוגמה · קילו אמפר',[['IK',i===5||result||i!==4&&j>0&&u>.44||j>1?pair[0]:null,B],['דירוג',i===4||!result?null:pair[1],G]],1,pair[1]);
 }
 if(i<14){
  const show=i>=8, cable=i>=11, k=show?1:0;
  return s+chart('עכבה · מילי אוהם','R + j X',path('M34 104V169H169',D)+txt(159,162,'R')+txt(19,116,'jX')+arrow(34,169,34,166,B)+
  (show?arrow(34,166,50,122,G,i===8?p:1):'')+
  (cable?arrow(50,122,82,113,O,i===11?p:1):'')+
  (i===9||i===12?arrow(34,169,cable?82:50,cable?113:122,V,clamp(p*2)):'')+
  txt(121,136,k?'TR':'Xs',O));
 }
 if(i===14)return s+table('יחס התנגדות להיגב · קירוב ליניארי',['0.30','0.35','0.40'],['1.40','1.35','1.30'],1,p);
 if(i===15){
  const y=x=>143+22*Math.cos(x*.082)-15*Math.exp(-x/55);
  return s+chart('שיא לעומת יעיל','Ish  /  IK',path('M14 142H182M14 105V174',D)+path('M14 127H182',B,1.4,'stroke-dasharray="4 3"')+path('M14 150'+list(163,k=>`L${15+k} ${y(k+1)}`),R)+dot(14+161*p,y(161*p),4,O));
 }
 const k=2+7*Math.sin(5*p)**2;
 return s+chart('כוח בין פסים','F ∝ I² / d',path(`M17 124Q86 ${124-k} 170 124M17 151Q86 ${151+k} 170 151`,O,6)+arrow(90,120,90,103,R)+arrow(90,155,90,174,R)+txt(100,142,'15 cm'));
}
function kelvin({i,j,progress:p,result},t){
 const loss=i===3||i===4;
 let s=path('M30 11V76H340',N,1.4)+txt(21,10,'MVA',B,10)+txt(341,90,'h',N,10);
 [[0,6,3],[6,9,10],[15,9,1.5]].forEach(([x,w,h],k)=>{
  const top=76-5.7*h,y=loss?76-5.7*h*(1-p+p*h/10):top;
  s+=box(30+12.5*x,y,12.5*w,76-y,k===Math.floor(p*3)?'#fed5aa':'#b8dcf8',0)+path(`M${30+12.5*x} 76V${top}h${w*12.5}V76`,B,1.7)+txt(30+12.5*(x+w/2),top-4,h,B)+txt(30+x*12.5,90,x);
 });
 s+=txt(326,90,24)+line(30+p*300,16,30+p*300,76,O,2.2);
 if(i<2||i===7||i===8)return s+table(i===7?'אנרגיה ביום עבודה · מגה ואט שעה':'מספר שעות בשנה',['0–6','6–15','15–24','מנוחה'],i===7?['18','90','13.5','—']:['1,872','2,808','2,808','1,248'],Math.min(3,Math.floor(4*p)),p);
 if(loss||i===9)return s+bars('עומס חלקי · אחוז מהשיא',[['P',30,B],['I²R',9,O]],clamp(p*2),36);
 if(i===2)return s+chart('זרם תלת־מופעי','24 kV',list(3,k=>flow(`M20 ${119+20*k}H168`,t+k*.2,B)));
 const X=33+116*p;
 const curve=fn=>path('M26 '+fn(26)+list(138,k=>'L'+(k+27)+' '+fn(k+27)),fn.color);
 const make=(fn,color)=>curve(Object.assign(fn,{color}));
 return s+chart('הקמה מול הפסדים','A  [mm²]',path('M20 107V168H179',D)+make(x=>170-.27*x,O)+make(x=>170-1360/x,B)+make(x=>170-.27*x-1360/x,G)+line(X,107,X,169,V,1.3)+txt(49,175,'A',V,9));
}
const scan=(n,p)=>`content/exams/2026/originals/spring-a/q${n}-p${p}.webp`;
function quiz({i,j,progress:p,u,result},t){
 const img=(pg,view,h)=>`<svg x="4" y="2" width="352" height="${h}" viewBox="${view}"><image href="${scan(8,pg)}" width="690" height="${pg===9?844:pg===10?592:612}"/></svg>`;
 if(i<2)return txt(180,18,'איזו קביעה שגויה?',V,14)+list(4,k=>{
  const c=k===1?(i===1&&result?R:V):p>k*.18||i?G:D;
  return box(12,26+k*35,336,31,'#eff5fa')+dot(321,41+k*35,11,c)+txt(321,45+k*35,k+1,W)+txt(177,46+35*k,['הפרד מגן','צנרת מים בזרם ישר','ייצוב מתח לאדמה','חדירת מתח חיצוני'][k],N,13)+txt(34,46+35*k,c===G?'✓':c===R?'×':'?',c,17);
 });
 if(i<4)return box(7,4,346,86)+txt(184,20,'טבעת המדידה · זרמים בכיוונים מנוגדים')+flow('M50 41H303M303 69H50',t)+arrow(157,41,188,41,B)+arrow(188,69,157,69,B)+txt(75,36,'2 A')+txt(75,83,'2 A')+`<ellipse cx="241" cy="54" rx="14" ry="32" fill="none" stroke="${V}" stroke-width="3"/>`+ground('IT',i===2?.1:p,t);
 if(i<6)return img(9,'35 476 580 224',92)+ground('TN-S',p,t);
 if(i===6){
  const x=160+199*clamp((p-.2)*2.5),y=281+102*clamp((p-.65)*3);
  return `<svg x="6" y="2" width="348" height="178" viewBox="119 131 447 273"><image href="${scan(8,10)}" width="690" height="592"/>${line(159,281,x,281,B,3)}${line(x,281,x,y,O,3)}${dot(x,y,5,V)}${txt(188,268,'3 s',B,19)}${result?txt(476,374,'≈ 5 kA',O,17):''}</svg>`;
 }
 if(i<10)return img(10,'117 126 457 278',92)+(i===7?table('מקדם תרמי · אלומיניום',['בידוד','70°C','90°C'],['Al','76','94'],1,p):bars('זמן עמידה מול סף שלוש שניות',[['95 mm²',2.09,R],['120 mm²',3.33,G]],clamp(p*1.6),3.6,3));
 return img(11,'5 90 639 320',98)+table('מוליכי אפס ביציאות · ממ״ר',['1','2','3','4'],[25,70,35,25],result&&i===11?1:Math.min(3,Math.floor(p*4)),p);
}
export function diagram(n,z,t){
 let art=[null,road,factory,dual,earthFault,taps,faultStudy,kelvin,quiz][n](z,t);
 // The map retains the last confirmed result at its physical location.
 const {i,result}=z;
 const tag=(x,y,label)=>box(x-label.length*3-2,y-10,label.length*6+4,14,'#e0f6eb',4)+txt(x,y,label,G,10);
 if(n===1&&i<6){
  if(i>4||i===4&&result)art+=tag(119,78,'48.36 lx');
  if(i===5&&result)art+=tag(43,64,'6.33 lx')+tag(308,68,'6.33 lx');
 }
 if(n===2&&i>3)art+=tag(101,17,'500 A');
 if(n===3&&i>=10){
  if(i>10||result)art+=tag(96,25,'398.12 V');
  if(i>11||i===11&&result)art+=tag(178,25,'398.09 V');
 }
 if(n===5&&i>2)art+=tag(269,60,'1.523 kV');
 if(n===6){
  if(i>3||i===3&&result)art+=tag(230,70,'150 mm²');
  if(i>10||i===10&&result)art+=tag(95,69,'39.72 kA');
  if(i>13||i===13&&result)art+=tag(307,91,'32.33 kA');
 }
 return `<svg viewBox="0 0 360 182" xmlns="http://www.w3.org/2000/svg" direction="ltr" role="img" aria-label="המחשה לשאלה ${n}, שלב ${z.i+1}" font-family="Arial,sans-serif">${art}</svg>`;
}
export function original(n,i){
 const page=n===8?i<6?9:i<10?10:11:n+1;
 const y=[0,i<6?i===3?67:6:i<12?25:94,i<4?20:i<9?62:i<16?71:90,i<5?64:i<7?69:i<10?78:88,i<7?6:i<9?41:46,i<3?59:i<6?64:71,i<4?66:i<11?72:i<14?78:83,i<7?20:i<10?77:90,i<2?8:i<4?26:i<6?57:i<10?22:15][n];
 return `<div class="lc-paper"><img alt="השאלה המקורית עמוד ${page}" src="${scan(n,page)}"><i style="top:${y}%;height:${Math.min(100-y,n===8?42:i===3&&n===1?26:13)}%"></i></div>`;
}
