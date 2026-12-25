// First section of indoor lighting. Every coordinate is derived from the media clock.
import {art as artwork} from './art.mjs';
const art=Object.fromEntries([1,2,3,4,5,6,7].map(i=>[i,artwork[i]
  .replace('x="829" y="250"','x="826" y="250"')
  .replace('x="847" y="257"','x="851" y="259"')
  .replace(/font-size="(1[7-9]|2[0-3])"/g,'font-size="24"')]));
const ink='#132f48',teal='#007e78',blue='#2362be',gold='#ffca47',amber='#a54c0e',violet='#744bb7',paper='#f5f9fb',white='#fff',slate='#50677b';
const items=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const mix=(a,b,k)=>a+(b-a)*k;
const smooth=x=>{let y=Math.max(0,Math.min(1,x));return y*y*(3-2*y)};
const beat=t=>0.5-0.5*Math.cos(2.4*t);
const part=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${c}</g>`;
const path=(d,c=ink,w=3,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line=(x,y,z,v,c=ink,w=3)=>path(`M${x} ${y} L${z} ${v}`,c,w);
const rect=(x,y,w,h,c=white,r=9,b='none',s=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}" stroke-width="${s}"/>`;
const dot=(x,y,r,c=ink,b='none',s=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${s}"/>`;
const txt=(x,y,s,f=25,c=ink)=>`<text x="${x}" y="${y}" font-weight="700" font-family="Arial, sans-serif" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" text-anchor="middle" font-size="${f}" fill="${c}">${s}</text>`;
const band=(s,c=ink)=>rect(14,368,692,53,'#ebf3f7')+txt(360,403,s,26,c);
const fade=(opacity,s)=>`<g opacity="${opacity}">${s}</g>`;
function photon(x,y,z,v,t,c=gold){
  const p=t%1;
  return dot(mix(x,z,p),mix(y,v,p),6,c,ink,1.4);
}
function ray(x,y,z,v,t,c=amber){
  return line(x,y,z,v,c,2)+photon(x,y,z,v,t*.48);
}
const beam=(x,y,u,v,w,alpha=.4)=>fade(alpha,path(`M${x-23} ${y}H${x+23}L${u+w} ${v}H${u-w}Z`,'none',0,gold));
const lamp=(x,y)=>part(x,y,path('M-45 0 Q-35 -30 -13 -30 H13 Q35 -30 45 0Z',ink,3,slate)+rect(-45,-4,90,9,ink,4)+rect(-36,-2,72,7,'#ffeab5',3));
function aperture(x,y,w,h,t,c=teal){
  return rect(x,y,w,h,'none',9,c,3)+dot(x+(w-16)*(t*.34%1)+8,y,5,c);
}
function frame(i,more,s,c){
  return part(0,14,art[i]+more,.8)+band(s,c);
}
const studio=art[1].split('<g opacity=".59">')[0];
function ruler(shadow=0){
  const c=shadow?'#4e6072':amber;
  return rect(-77,226,154,22,shadow?'#82939e':'#fff5cc',3,c)+items(25,i=>line(-72+i*6,227,-72+i*6,i%4?234:241,c,1.5));
}
function workshop(s,t,u){
  const move=s==='move',motion=move?smooth((u-.15)/.81):+!['desk','bright','goal'].includes(s),x=mix(450,743,motion);
  let layer=studio;
  for(const lx of [336,557])layer+=items(3,j=>photon(lx+(j-1)*24,108,lx+(j-1)*107,238,t*.37+j*.26));
  if(['path','ray','station','geometry','zero'].includes(s)){
    let indirect=s==='station',angle=s==='geometry';
    layer+=indirect?ray(557,110,845,177,t)+ray(845,177,743,225,t+.25):ray(557,110,743,225,t);
    if(angle)layer+=line(557,108,557,221,teal)+line(557,221,743,221,blue)+txt(532,178,'h',32,teal)+txt(650,205,'ℓ',32,blue);
  }
  layer+=part(x,0,ruler(motion>.73));
  if(s==='point'||s==='local'||s==='edge'||s==='gap'||s==='path'||s==='ray'||s==='zero')layer+=line(743,180,743,222,violet,3)+dot(743,163,24+beat(t)*3,violet)+txt(743,173,'P',30,white);
  if(move||s==='desk'||s==='goal')layer+=txt(460,180,'מרכז השולחן',29)+txt(764,180,'קצה',29,teal);
  if(['bright','dark','compare'].includes(s)){
    let side=(x,label,on,shadow)=>part(x,0,rect(-197,298,394,164,shadow?'#ecf0f4':'#fff7df',12,on?teal:'#c8d5db',on?4:2)+txt(0,336,label,28,shadow?slate:ink)+part(0,-84,part(0,0,ruler(shadow),2))+items(5,i=>txt((i-2)*48,438,i+1,24,shadow?'#657688':ink)));
    let close=side(235,'במרכז',s!=='dark',false)+side(665,'בקצה',s!=='bright',true);
    const lens=mix(83,386,(t*.24)%1);
    close+=line(lens+(s==='dark'?430:0),355,lens+(s==='dark'?430:0),414,teal,3);
    return part(0,1,layer+close,.8)+txt(360,405,'אותו סרגל בשני מקומות',26);
  }
  let note={desk:'שולחן אחד ושני גופי תאורה',move:'מן המרכז אל הקצה',edge:'הסרגל מחוץ למרכז האלומה',goal:'מה קורה במשטח כולו?',gap:'מה קורה דווקא בקצה?',point:'P   •   Point',local:'נבדוק מקום אחד על המשטח',path:'מהמקור אל הנקודה',ray:'הקרן מגיעה אל קצה הסרגל',station:'גם קרניים מוחזרות מגיעות למשטח',geometry:'גובה ומרחק אופקי',zero:'מתחילים במקור האנרגיה'}[s];
  return part(0,32,layer,.8)+band(note);
}
function map(s,t,u){
  const x=s==='mean'?360:90+540*(s==='scan'?smooth(u):(.5-.5*Math.cos(.85*t)));
  let g=rect(22,58,676,183,ink,14)+items(19,i=>rect(35+i*34.2,71,32,157,['#3f5f7a','#62818f','#899c9a','#a1b097','#d4c995','#f6da93','#ffce6a','#ffc245','#ffb52c','#ffb52c'][Math.min(i,18-i)],2));
  if(s==='mean')g+=rect(30,66,660,167,'none',7,white,3)+line(mix(36,679,u),69,mix(36,679,u),229,ink,5);
  else g+=dot(x,147,15,white,violet,6)+line(x,165,x,267,violet)+txt(x,297,'P',29,violet);
  const bars=s==='mean'?items(19,i=>rect(37+i*34,349-mix(20+Math.min(i,18-i)*5,41,smooth(u*1.4)),31,mix(20+Math.min(i,18-i)*5,41,smooth(u*1.4)),teal,2)):rect(132,312,456,28,'#d4e2ea')+rect(132,312,456-1.15*Math.abs(x-360),28,teal);
  return g+bars+txt(360,37,'מפת הארה במבט על',28)+band(s==='mean'?'ממוצע לכל השטח':'ההארה במיקום הסמן');
}
function route(s,t,u){
  let step={socket:0,order:Math.min(3,Math.floor(u*4)),watts:0,current:0,conversion:1,flux:1,inout:Math.floor(t*.72)%2,alpha:2,candela:2,arrival:3,lux:3}[s],x=780-step*220;
  let h=dot(x,144,88+beat(t)*5,'none',[blue,amber,violet,teal][step],5);
  if(step===0)h+=items(3,i=>photon(767+i*13,145,767+i*13,108,t*.65+i*.26,blue));
  if(step===1)h+=items(9,i=>{let a=(i+5)*Math.PI/6;return photon(560+40*Math.cos(a),135+40*Math.sin(a),560+74*Math.cos(a),135+74*Math.sin(a),t*.56+i*.3)});
  if(step===2)h+=photon(340,109,282,180,t*.48);
  if(step===3)h+=items(3,i=>photon(91+29*i,103,91+29*i,170,t*.47+.32*i));
  const notes=['P   •   W','φ   •   lm','Iα   •   cd','E   •   lx'];
  return frame(2,h,s==='current'?'1 W = 1 J/s':s==='order'?'מהשקע עד משטח העבודה':notes[step],[blue,amber,violet,teal][step]);
}
function reflector(s,t,u){
  let w=mix(240,81,s==='mirror'?u:s==='focus'?smooth(u):.96),x=s==='axial'?360+96*Math.sin(t*.75):360;
  const g=rect(8,5,704,349,paper,15)+beam(360,108,x,307,w)+items(9,i=>ray(360+(i-4)*7,109,x+(i-4)*w/4,305,t+i*.14,amber))+lamp(360,107)+line(360,25,360,76)+rect(45,306,630,17,ink,5)+rect(x-w,302,2*w,8,gold,3);
  return g+txt(160,70,'מחזיר אור',26,slate)+line(239,68,318,89,slate,2)+band(s==='axial'?'עוצמה בכיוון נתון':'אותו שטף באלומה צרה יותר');
}
function water(s,t,u){
  let narrow=['jet','wet'].includes(s)?(s==='jet'?smooth(u*1.5):1):0, spread=mix(185,65,narrow);
  let g=rect(8,5,704,352,paper)+path('M100 220V95Q100 57 140 57H321Q360 57 360 93V108',ink,38)+path('M100 220V95Q100 57 140 57H321Q360 57 360 93V108',teal,29);
  g+=items(10,i=>photon(146,57,318,57,(t*.49+i/10)%1,'#9be5e3'))+rect(318,95,84,26,slate)+rect(314,112,92,14,ink);
  g+=rect(117,314,486,28,ink,5)+rect(360-spread-14,305,spread*2+28,16,mix(0,1,narrow)>.5?blue:'#8cc6da');
  for(let i=0;i<11;i++)g+=items(4,j=>{let p=(t*.66+i*.13+j*.25)%1;return dot(360+((i-5)/5)*mix(32-21*narrow,spread,p),131+p*p*176,4,blue)});
  g+=txt(104,267,'כניסה',25)+txt(528,118,'פייה',24)+line(425,111,491,111,ink,2);
  return g+band({hose:'המחשה בעזרת צינור מים',flow:'ספיקה יוצאת',jet:'ריכוז הזרם בתחום צר',wet:'כמות לשטח בכל שנייה'}[s],blue);
}
function efficacy(s,t,u){
  let pair=['twice','quality'].includes(s),g='';
  if(pair){
    for(let i=0;i<2;i++){
      const x=i?538:182,n=i?12:6;
      let b=rect(x-169,14,338,338,paper,16)+line(x,28,x,83)+lamp(x,114)+beam(x,120,x,286,129,i?.48:.22);
      b+=items(n,j=>photon(x+(j-(n-1)/2)*54/n,117,x+(j-(n-1)/2)*255/n,285,t*.52+j*.21));
      g+=b+rect(x-131,283,262,11,ink,4)+txt(x,332,i?'יותר לומן':'פחות לומן',26,i?teal:slate);
    }
    return g+band('אותו הספק חשמלי בשני הגופים');
  }
  let l=rect(412,28,244,308,paper,15)+lamp(534,153)+line(534,52,534,121)+beam(534,158,534,295,83);
  l+=items(8,i=>photon(509+i*7,158,461+i*21,290,t*.41+i*.11));
  l+=rect(53,29,296,121,'#fff5d8')+txt(201,76,'שטף נפלט',27)+txt(201,120,'φ  [lm]',31,amber)+line(46,179,356,179)+rect(53,207,296,121,'#e6eef9')+txt(201,251,'הספק חשמלי',27)+txt(201,296,'P  [W]',31,blue);
  l+=s==='fraction'&&u>.54?aperture(53,207,296,121,t,blue):aperture(53,29,296,121,t,amber);
  return l+band(s==='lmW'?'lm / W':'נצילות אורית של המקור');
}
function incident(s,t,u){
  let g=rect(20,10,680,346,paper,16)+rect(69,42,22,259,'#9bb3c3',3)+rect(629,42,22,259,'#9bb3c3',3)+line(67,42,652,42)+line(360,42,360,76)+lamp(360,105);
  const wall=s==='reflection'||s==='other'||s==='emitted'||s==='release'||s==='reaches';
  g+=beam(360,110,360,273,129)+rect(197,275,326,14,ink,5)+rect(215,288,13,51,slate)+rect(492,288,13,51,slate);
  g+=items(5,i=>ray(338+11*i,111,240+i*60,270,t+i*.17));
  if(wall){
    for(let j of [-1,1]){
      g+=ray(360+j*32,108,360+j*268,173,t)+dot(360+j*268,173,7,amber);
      g+=fade(.34+.28*beat(t),ray(360+j*268,173,360+j*144,270,t+.75,teal));
    }
  }
  if(s==='emitted'||s==='release')g+=aperture(285,52,150,77,t,amber);
  else if(s==='reaches'||s==='surface')g+=aperture(181,253,358,52,t,teal);
  const note={release:'מה נפלט מהגוף?',emitted:'שטף נפלט בכל הכיוונים יחד',reaches:'שטף הפוגע בשטח שבחרנו',other:'הקירות מחזירים רק חלק מהאור',reflection:'אל השולחן מגיע גם אור מוחזר',surface:'נמדוד את האור שמגיע לשולחן'}[s];
  return g+band(note);
}
function area(s,t,u){
  let more='';
  for(let i of [0,1]){
    const x=i?675:225;
    for(let j=0;j<6;j++)more+=photon(x+(j-2.5)*8.67,93,x+(j-2.5)*(i?27:54),208,t*.53+j*.15);
  }
  return frame(3,more,s==='phi'?'φ   [lm]':s==='divide'?'A   [m²]':'1 lx = 1 lm/m²',teal);
}
function methods(s,t,u){
  let direct=['down','directHeight','prime'].includes(s),both=s==='alternatives';
  let more='';
  if(direct||both)more+=items(3,i=>photon(636+(i-1)*23,150,636+(i-1)*82,265,t*.58+.21*i));
  if(!direct||both){
    for(let j of [-1,1]){
      const phase=(t*.34+(j+1)*.24)%1;
      more+=phase<.33?photon(186+j*23,145,186+j*83,72,phase/.33):photon(186+j*83,74,186+j*88,267,(phase-.33)/.67);
    }
  }
  if(!both){
    more+=fade(.53,rect(direct?0:450,0,450,380,white));
    if(['directHeight','prime','indirectHeight','ceiling'].includes(s)){
      const x=direct?802:352,y=direct?147:68;
      more+=line(x,y,x,mix(y,272,smooth(u)),direct?teal:violet,7)+dot(x,mix(y,272,smooth(u)),7,gold,ink);
    }
  }
  return frame(4,more,both?'הגובה משתנה לפי שיטת התאורה':direct?'מהגוף למשטח':'מהתקרה למשטח',direct?teal:violet);
}
function heights(s,t,u){
  const [x,y,z,c,note]={full:[76,37,351,ink,'מהתקרה לרצפה'],deskLevel:[777,351,272,blue,'מהרצפה למשטח העבודה'],drop:[777,37,124,amber,'ההנמכה מסתיימת בגוף התאורה'],noDrop:[144,37,272,violet,'עד השולחן במאונך לתקרה']}[s];
  const pos=mix(y,z,smooth(u*1.8));
  let overlay=line(x,y,x,pos,c,6)+dot(x,pos,8,gold,ink,2);
  if(s==='drop')overlay+=line(777,124,777,272,teal,5)+photon(777,124,777,272,t*.45);
  overlay+=items(3,i=>photon(446+(i-1)*30,128,446+(i-1)*108,223,t*.41+i*.27));
  return frame(5,overlay,note,c);
}
function rooms(s,t,u){
  let pair=['narrow','walls','ratio'].includes(s),wall=s==='wallColor',g='';
  for(let i of [0,1]){
    const x=i?540:180,y=wall?81:i?78:164,w=wall?137:i?84:159,h=wall?114:i?111:193;
    const wallFill=wall&&!i?'#526175':'#cdd7df';
    g+=rect(x-173,17,346,337,paper,12)+rect(x-w,y,2*w,298-y,wallFill,1,ink,2)+rect(x-w+12,y+9,2*w-24,284-y,white,0);
    g+=line(x,y,x,h)+lamp(x,h+31)+rect(x-w+19,271,2*w-38,12,ink,3);
    g+=items(3,j=>ray(x+(j-1)*15,h+34,x+(j-1)*52,267,t+.19*j));
    for(let d of [-1,1]){
      const end=x+d*(w-13),yy=h+31+(w-25)*.65;
      if(yy<267){
        g+=ray(x+d*26,h+33,end,yy,t);
        g+=fade(wall&&!i?.18:.79,ray(end,yy,x+d*51,264,t+.3,teal));
      } else g+=ray(x+d*26,h+33,x+d*91,269,t);
    }
    g+=txt(x,334,wall?(i?'קיר בהיר':'קיר כהה'):(i?'צר וגבוה':'רחב ונמוך'),24);
  }
  return g+band(pair?'אותו אורך, רוחב וגובה שונים':'החזר האור תלוי גם בגוון הקירות');
}
function roomIndex(s,t,u){
  const top=['dimensions','combine','topDirect','topIndirect','metres','index'].includes(s);
  const low=['bottomDirect','bottomIndirect','otherFormula'].includes(s);
  const direct=s==='bottomDirect',indirect=s==='bottomIndirect'||s==='otherFormula';
  let more='',note='מידות במטרים';
  if(top||s==='cancel'){
    more+=line(105,344,348,344,blue,5)+line(396,344,639,344,blue,5)+photon(105,344,348,344,t*.42)+photon(396,344,639,344,t*.42+.2);
    more+=line(677,321,727,299,teal,5)+line(776,277,827,255,teal,5)+photon(677,321,727,299,t*.41);
    if(s==='topDirect'||s==='topIndirect')note='2 · a + b';
    if(s==='index')note='Rₖ';
  }
  if(low||s==='dimensions'||s==='cancel'||s==='combine'){
    if(!indirect)more+=line(601,119,601,150,teal,5)+line(601,196,601,228,teal,5)+photon(601,195,601,229,t*.55);
    if(!direct)more+=line(230,66,230,124,blue,5)+line(230,177,230,228,blue,5)+photon(230,67,230,125,t*.45);
    if(direct)note='6 · h′';
    if(indirect)note='4 · h';
    if(s==='cancel')note='יחס בין שתי מידות אורך';
  }
  if(s==='metres')note='m + m + m';
  if(s==='proportions')note='לכל שיטת תאורה גובה מתאים';
  more+=items(3,i=>photon(448+(i-1)*37,127,448+(i-1)*124,224,t*.38+i*.24));
  return frame(6,more,note);
}
function readTable(s,t,u){
  const lower=s==='lower',title=s==='absent'?'אין שורה מתאימה':s==='between'?'נדרשות שתי שורות':'המקדם הנמוך מבין השניים';
  if(['absent','between','lower'].includes(s)){
    let a=txt(360,43,'שורות סמוכות באותה עמודה')+rect(97,74,526,264,white,14,'#b0c5d8');
    a+=rect(98,75,524,61,ink,12)+txt(489,112,'Rₖ',28,white)+txt(230,112,'נצילות באחוזים',23,white)+line(360,137,360,336,'#d6e3ed',2);
    a+=txt(489,180,'1.0',30,blue)+txt(230,180,'η⁻',30,blue)+txt(489,312,'1.5',30,blue)+txt(230,312,'η⁺',30,blue);
    a+=line(128,237,592,237,teal,2)+rect(422,213,134,48,'#d8f5e6')+txt(489,246,'1.25',28,teal)+rect(190,213,80,48,'#d8f5e6')+txt(230,246,'?',26,teal);
    a+=aperture(117,lower?142:210,482,lower?55:54,t,lower?blue:teal);
    return a+band(title);
  }
  let more='',note='עמודת מקדם האולם';
  if(s==='select'){
    const y=u<.5?48:83;
    more+=aperture(24,y,851,35,t,teal);
    note=u<.5?'החזר מהתקרה':'החזר מהקירות';
  } else if(s==='eta'){
    more+=aperture(24,119,656,244,t,blue);note='אחוזי הנצילות בגוף הטבלה';
  } else {
    more+=aperture(680,119,103,244,t,teal)+dot(768,132+211*smooth(u),7,blue);
  }
  return frame(7,more,note);
}
function useful(s,t,u){
  let g=rect(17,12,686,346,paper,13)+line(360,30,360,58)+lamp(360,89)+rect(244,276,232,13,ink,5);
  g+=line(63,74,63,306,slate,8)+line(657,74,657,306,slate,8);
  for(let i=-4;i<=4;i++){
    const side=Math.abs(i)>2;
    g+=ray(360+8*i,96,side?360+Math.sign(i)*290:360+i*43,side?322-40*Math.abs(i):273,t+(i+4)*.18,side?slate:amber);
  }
  if(s==='distinction')g+=aperture(291,25,138,85,t,blue)+txt(208,78,'lm/W',30,blue);
  g+=aperture(227,258,266,45,t,teal)+txt(360,337,'η  [%]',29,teal);
  return g+band(s==='distinction'?'יעילות המקור וניצול האור בחדר':'חלק מהשטף מגיע למישור העבודה');
}
export function render(s,t,row,duration){
  const u=Math.max(0,Math.min(1,t/(duration||5)));
  if(['scan','mean','map'].includes(s))return map(s,t,u);
  if(row.page===1)return workshop(s,t,u);
  if(['mirror','focus','axial'].includes(s))return reflector(s,t,u);
  if(['hose','flow','jet','wet'].includes(s))return water(s,t,u);
  if(['efficiency','relation','fraction','lmW','twice','quality'].includes(s))return efficacy(s,t,u);
  if(['release','surface','emitted','reaches','other','reflection'].includes(s))return incident(s,t,u);
  if(row.page===2)return route(s,t,u);
  if(row.page===3)return area(s,t,u);
  if(row.page===4||s==='alternatives')return methods(s,t,u);
  if(row.page===5)return s==='roof'?methods(s,t,u):heights(s,t,u);
  if(['narrow','walls','ratio','wallColor'].includes(s))return rooms(s,t,u);
  if(row.page===6)return roomIndex(s,t,u);
  if(['distinction','useful'].includes(s))return useful(s,t,u);
  return readTable(s,t,u);
}
