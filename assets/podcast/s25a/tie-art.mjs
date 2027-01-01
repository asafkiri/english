// Summer A 2025, question 5. Each scene is a pure function of its own
// clock so a seek never carries highlights or answers over from a later step.
import {sky,mint,gold,pink,pale,dim,text,box,dot,path,line,arrow,flow,lerp} from '../s26/board.mjs';

const tile='#173750',ink='#0e2235',violet='#cdb7ff',dotted='stroke-dasharray="8 9"';
const head=title=>text(360,37,title,pale,33);
const foot=(note,c=pale)=>box(6,371,708,54,tile)+text(360,408,note,c,30);
const circle=(x,y,r,stroke,fill='none',w=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+w+'"/>';
const curve=(d,c,t,delay=0,span=.9,w=5)=>path(d,c,w,'pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="'+(1-lerp(t,delay,span))+'"');
const bar=(x,y,w,h,c,t,delay=0)=>box(x,y,w,h,tile,'none',7)+box(x,y,w*lerp(t,delay,1),h,c,'none',7);
const switchLeg=(x,name,c,open=false)=>dot(x,100,c,7)+dot(x,150,c,7)+line(x,100,x+(open?35:0),150,c,6)
 +text(x+(x<360?-64:78),135,name,c,27);

// One-line schematic. Pulses denote the feed path, not instantaneous
// polarities. A closed ring has no direction marked through SW3 until
// the real component of the tie current has been calculated.
function network(t,id){
 const one=['single','singleB','singleC','full','answerE'].includes(id);
 const loop=['closed','ring','leftClosed','power','closedHeat'].includes(id);
 const onlyL=['left','left55','pathB','leftClosed'].includes(id),onlyR=['right','right60','pathC'].includes(id);
 const L=onlyR?dim:id==='answerE'?pink:sky,R=one||onlyL?dim:gold,T=one||loop?mint:dim;
 const loadB=onlyR||id==='singleC'?dim:sky,loadC=onlyL?dim:one?mint:gold;
 const wire=(d,c)=>c===dim?path(d,c,5):flow(d,t,c);
 const notes={
  open:'מקשר פתוח · כל צד מזין את עומסיו',closed:'מקשר סגור · שני נתיבי הזנה',
  left:'מהשנאי אל B דרך A',right:'מהשנאי אל C דרך D',
  left55:'30 + 25 = 55 m',right60:'45 + 15 = 60 m',tie:'המקשר · קטע נפרד בין B ל־C',
  pathB:'שני צרכנים בנקודה B',pathC:'צרכן אחד בנקודה C',
  ring:'השנאי הוא נקודת ההתחלה והסיום',leftClosed:'אותו מסלול עד B · הזרם השתנה',
  power:'ההספק הפעיל במקשר עובר מ־C ל־B',
  openHeat:'שני קווים מתחממים',closedHeat:'שלושה קטעים מתחממים',
  single:'הזנה משמאל בלבד',singleB:'הקטע השמאלי נושא את כל הזרם',
  singleC:'הזרם לצרכן ב־C עובר גם במקשר',full:'הזרם הכולל עובר רק משמאל',
  answerE:'החריגה בקטע השמאלי פוסלת את ההזנה'
 };
 let s=circle(360,22,18,pale)+circle(360,47,18,pale)+line(360,65,360,77,pale,5)+line(314,77,406,77,pale,7)
  +text(449,44,'400 V',pale,31)
  +wire('M333 77H128V100',L)+switchLeg(128,'SW1',L)+wire('M128 150V287',L)
  +wire('M387 77H592V100',R)+switchLeg(592,'SW2',one?pink:R,one)+wire('M592 150V287',R)
  +line(98,166,158,166,L,7)+line(562,166,622,166,R,7)
  +text(80,180,'A',pale,29)+text(641,180,'D',pale,29);
 const sum=id==='ring'||id==='leftClosed'||one&&id!=='single'||id==='power';
 if(sum){
  s+=text(64,229,'55 m',L,29)+text(658,229,'60 m',R,29);
 }else{
  s+=text(212,60,'30 m',L,29)+text(569,60,'45 m',R,29)
    +text(64,229,'25 m',L,29)+text(658,229,'15 m',R,29);
 }
 s+=line(42,287,271,287,loadB,7)+line(482,287,657,287,loadC,7)
  +text(91,274,'B',pale,31)+text(628,274,'C',pale,31)
  +dot(128,287,L,7)+dot(592,287,one?mint:R,7);
 if(one||id==='power'){
  s+=flow(one?'M128 287H262V207H502V287H592':'M592 287H502V207H262V287H128',t,mint)
   +arrow(one?338:469,207,one?469:338,207,pale,t,0,4);
 }else if(loop){
  s+=path('M262 287V207H502V287',T,7);
  if(id==='ring')s+=curve('M333 77H128V287H262V207H502V287H592V77H387',pale,t,0,2,4);
 }else s+=path('M262 287V266M262 224V207M502 207V287',id==='tie'?pale:T,5)+line(262,207,502,207,id==='tie'?pale:T,5,dotted)
    +line(262,266,293,224,pink,6);
 const sw=one||loop?mint:pink;
 s+=dot(262,266,sw,7)+dot(262,224,sw,7)+text(199,255,'SW3',sw,27)
   +text(393,250,'67 m',one||loop?mint:pale,29);
 const info={
  open:'SW3 פתוח',closed:'SW3 סגור',tie:'SW3 פתוח',left:'Iʟ',left55:'Iʟ',right:'Iʀ',right60:'Iʀ',
  pathB:'Iʟ = Iʙ',pathC:'Iʀ = Iᴄ',single:'SW2 פתוח',singleB:'Iʟ = ?',singleC:'Iʙᴄ = Iᴄ',
  ring:'55 m  +  67 m  +  60 m',leftClosed:'Uʙ = ?',power:'P  ·  C → B',full:'404.87 A',answerE:'404.87 A > 264 A'
 };
 if(info[id])s+=text(360,149,info[id],id==='answerE'?pink:pale,31);
 for(const [x,c,v] of [[54,loadB,'100 A'],[205,loadB,'77 kW'],[592,loadC,'120 kVA']]){
  s+=arrow(x,287,x,325,c,t,0,6)+text(x,357,v,c,28);
 }
 if(id.endsWith('Heat')){
  for(const x of [179,541,...(loop?[367]:[])]){
   for(let i=-1;i<=1;i++){
    const y=(x===367?191:151)+5*Math.cos(t*4+i);
    s+=curve('M'+(x+i*18)+' '+y+'q10-11 0-22t0-22',pink,t,.1*(i+1),.7);
   }
  }
 }
 return s+foot(notes[id],id==='answerE'?pink:id==='left55'?sky:id==='right60'?gold:pale);
}

// Fixed axes: inductive currents are drawn below the horizontal voltage.
// The angle arc and two component marks always share the vector's endpoint.
function symbol(t){
 return head('הציר המדומה במחשבון ובחשמל')
  +line(69,199,655,199,dim,4)+line(355,64,355,344,dim,4)
  +arrow(355,199,355,68,mint,t,0,6)+arrow(355,199,355,340,pink,t,.3,6)
  +text(480,94,'+i = +j',mint,31)+text(480,341,'−i = −j',pink,31)
  +text(620,180,'Re',pale,30)+text(300,89,'Im',pale,31)+foot('i² = j² = −1');
}

function active(t){
 const x=56,u=x+90*3,v=u+111.13993*3;
 return head('מחברים את הרכיבים הפעילים')
  +arrow(x,143,u,143,sky,t,0,7)+arrow(u,143,v,143,gold,t,.34,7)
  +text((x+u)/2,113,'90 A',sky,31)+text((u+v)/2,113,'111.140 A',gold,31)
  +line(x,154,x,263,dim,3,dotted)+line(v,154,v,263,dim,3,dotted)
  +arrow(x,266,v,266,mint,t,.75,7)+text(360,325,'201.140 A',mint,33)
  +foot('שני הרכיבים פונים ימינה');
}

function polar(t,id){
 t*=1.96;
 const i=['ph1','angle1','first','parts'].includes(id)?0:['ph2','angle2','second'].includes(id)?1:2;
 const reveal=['first','second','vectorC'].includes(id),degree=id.startsWith('angle')||reveal;
 const [label,a,deg,re,im]=[
  ['צרכן א׳',.9,'−25.842°','90','43.589'],
  ['צרכן ב׳',.83,'−33.901°','111.140','74.686'],
  ['צרכן ג׳',.94,'−19.948°','162.813','59.093']
 ][i];
 const x=71,y=103,r=440,X=x+r*a,Y=y+r*Math.sqrt(1-a*a),c=i===2?gold:sky;
 const k=Math.acos(a)*lerp(t,0,.85);
 let s=head(label+' · זרם מפגר')+line(21,y,678,y,dim,4)+line(x,66,x,330,dim,4)
  +text(667,80,'U',pale,29)+text(36,346,'−j',pale,28)
  +curve('M165 '+y+'A94 94 0 0 1 '+(x+94*Math.cos(k))+' '+(y+94*Math.sin(k)),pink,t,0,.35)
  +arrow(x,y,X,Y,c,t)+text(174,250,degree?deg:'−φ',pink,28);
 if(reveal||id==='parts'){
  s+=arrow(x,y,X,y,mint,t,.4,5)+arrow(X,y,X,Y,violet,t,.8,5)
   +text((x+X)/2,81,reveal?re+' A':'פעיל',mint,28)+text((X+720)/2,159,reveal?'−j'+im:'תגובתי',violet,28);
 }else{
  s+=text(563,301,i===0?'100 A':i===1?'I₂':'Iᴄ',c,32)+text(547,156,'cos φ = '+a,pale,30);
 }
 return s+foot(reveal?re+' − j'+im+' A':id==='parts'?'הרכיב התגובתי פונה מטה':'מודדים מהמתח בכיוון השעון',reveal?c:pale);
}

function powerInput(t,id){
 t*=1.7;
 const apparent=id==='iC';
 const x=66,y=307,w=337,h=w*Math.tan(Math.acos(apparent ? .94 : .83));
 const hyp=apparent?gold:sky;
 return head(apparent?'הספק מדומה · צרכן ג׳':'הספק פעיל · צרכן ב׳')
  +line(x,y,x+w,y,dim,4)+line(x+w,y,x+w,y-h,violet,4)
  +arrow(x,y,x+w,y,apparent?dim:mint,t)+arrow(x,y,x+w,y-h,hyp,t,.5)
  +text(285,346,apparent?'P':'77 kW',apparent?pale:mint,30)
  +text(202,apparent?167:118,apparent?'120 kVA':'S',hyp,31)
  +text(459,273,'Q',violet,31)
  +foot(apparent?'120,000 VA  →  173.205 A':'77,000 W  →  133.904 A',mint);
}

// The vectors in each sum use exactly one scale. Draw the second from the
// tip of the first and trace the resultant directly from the origin.
function addition(t,id){
 t*=1.5;
 const C=id==='addC',all=id==='combine'||id==='combined';
 const [u,v,p,q,z]=C?[169.92228,-75.35448,-7.10950,16.26133,3.06]:
  all?[201.13993,-118.27547,162.81278,-59.09315,1.47]:[90,-43.58899,111.13993,-74.68648,2.22];
 const x=87,y=78,X=x+u*z,Y=y-v*z,F=X+p*z,G=Y-q*z;
 const [a,b,d]=C?['Iʀ','Iʙᴄ','Iᴄ']:all?['Iʙ','Iᴄ','Iʟ']:['I₁','I₂','Iʙ'];
 const s=head(C?'בדיקת הזרמים בצומת C':all?'זרם שני העומסים יחד':'שני זרמי הצרכנים ב־B')
   +line(33,y,676,y,dim,4)+line(x,56,x,353,dim,4)
   +text(669,120,'Re',pale,28)+text(46,342,'−j',pale,28)
   +arrow(x,y,X,Y,sky,t,0,6)+arrow(X,Y,F,G,gold,t,.62,6)+arrow(x,y,F,G,mint,t,1.18,6)
   +text(C?387:all?250:194,C?267:all?230:184,a,sky,31)
   +text(C?651:all?559:490,C?290:all?256:235,b,gold,31)
   +text(C?385:all?334:280,C?159:all?145:137,d,mint,31);
 const result=id==='sum'?'201.140 − j118.275 A':id==='combined'?'363.953 − j177.369 A':d+' = '+a+' + '+b;
 return s+foot(result,mint);
}
function triangle(t,id){
 const row={
  components:['שני רכיבים לזרם אחד','201.140','118.275','Iʙ','רכיב פעיל ורכיב תגובתי'],
  drop:['היגב הקו זניח','201.140','118.275','Iʙ','למפל המתח נותר הרכיב הפעיל'],
  heat:['הזרם המחמם את הכבל','201.140','118.275','|Iʙ|','משתמשים באורך החץ כולו'],
  magnitude:['גודל הזרם השמאלי','201.140','118.275','|Iʙ|','233.337 A'],
  newL:['שמאל · מקשר סגור','194.030','102.014','Iʟ','194.030 − j102.014 A'],
  newDrop:['המפל עד B · מקשר סגור','194.030','102.014','Iʟ','הרכיב הפעיל השתנה'],
  bridge:['זרם המקשר לפי כיוון הייחוס','−7.110','16.261','Iʙᴄ','−7.110 + j16.261 A'],
  rightI:['ימין · מקשר סגור','169.922','75.354','Iʀ','169.922 − j75.354 A'],
  ampL:['שמאל · מקשר סגור','194.030','102.014','|Iʟ|','219.214 A'],
  ampBC:['המקשר · רבע שני','−7.110','16.261','|Iʙᴄ|','17.748 A'],
  ampR:['ימין · מקשר סגור','169.922','75.354','|Iʀ|','185.881 A']
 }[id];
 const [title,a,b,s,note]=row,neg=a.startsWith('−'),focus=id==='drop'||id==='newDrop';
 const x=neg?414:73,y=neg?304:102,X=neg?316:496,Y=neg?80:y+423*Number(b)/Number(a);
 return head(title)+line(42,y,670,y,dim,4)+line(x,60,x,351,dim,4)
  +text(654,neg?345:85,'Re',pale,27)+text(neg?457:36,neg?92:338,neg?'+j':'−j',pale,27)
  +arrow(x,y,X,y,sky,t,0,6)+arrow(X,y,X,Y,focus?dim:violet,t,.3,6)
  +arrow(x,y,X,Y,focus?dim:mint,t,.65,7)
  +text(neg?333:285,neg?346:86,a+' A',sky,29)
  +text(neg?174:608,neg?176:182,(neg?'+j':'−j')+b,focus?dim:violet,28)
  +text(neg?499:241,neg?192:262,s,focus?dim:mint,31)
  +foot(note,focus?sky:mint);
}

function resistance(t,id){
 return head('המוליך השמאלי · נחושת')
  +path('M105 141H567V261H105A60 60 0 0 1 105 141Z','#a3603d',4,'style="fill:#824124"')
  +circle(567,201,60,'#ffcea2','#df9463',4)
  +arrow(293,96,46,96,sky,t,0,4)+arrow(293,96,568,96,sky,t,0,4)
  +text(291,83,'55 m',sky,30)
  +flow('M48 201H504',t,gold)+line(567,201,567,316,pale,3)
  +text(578,348,'120 mm²',pale,31)
  +text(246,334,'ρ = 1 / 58',gold,32)
  +foot(id==='resistance'?'Rʟ ≈ 0.0079023 Ω':'אותו חתך לאורך שני הקטעים',id==='wire'?pale:mint);
}

function voltage(t,id){
 const close=id==='dropC'||id==='answerC',result=id.startsWith('answer');
 return head(close?'מקשר סגור · המפל עד B':'מקשר פתוח · המפל עד B')
  +box(27,105,199,214,tile)+box(478,105,218,214,tile)
  +text(128,166,'שנאי',pale,32)+text(587,166,'B',pale,32)
  +text(128,260,'400 V',sky,35)+text(587,260,result?(close?'397.34 V':'397.25 V'):'?',mint,34)
  +arrow(227,214,473,214,gold,t)+text(350,172,'55 m',pale,28)
  +text(351,280,id==='sub'?'ΔU = ?':close?'2.656 V':'2.753 V',gold,31)
  +foot('מתח המקור פחות מפל המתח');
}

// Flatten the ring by moving its two coincident source endpoints apart.
// All length ticks on the straight line share one physical scale.
function span(t,id){
 const unfold=id==='unroll',k=unfold?lerp(t,0,2):1,split=id==='atA';
 const h=id==='weightB'||id==='fromB',j=id==='fromC',both=id==='weights'||id==='calcL',eq=id==='equal';
 const x=[48,48+624*55/182,48+624*122/182,672],p=[x[1]+(x[0]-x[1])*k,x[1],x[2],x[2]+(x[3]-x[2])*k];
 const Y=103+55*k,V=232-74*k;
 let s=head(split?'אורכי הקטעים במטרים':eq?'שני קצוות באותו מתח':'אותו שנאי בשני הקצוות');
 if(unfold&&k<1){
  s+=text(360,79,'400 V',pale,29)+path('M'+p[0]+' '+Y+'V98H'+p[3]+'V'+Y,pale,4,dotted);
 }else{
  s+=text(65,108,'400 V',pale,29)+text(655,108,'400 V',pale,29);
 }
 for(const [i,label] of ['55 m','67 m','60 m'].entries()){
  const c=i===0&&(both||h||j)||i===1&&j?dim:[sky,mint,gold][i];
  const a=p[i],b=p[i+1],y1=i?V:Y,y2=i===2?Y:V;
  s+=line(a,y1,b,y2,c,7)+dot(a,y1,c,7);
  if(!split&&(!unfold||k===1))s+=text((a+b)/2,205,label,c,30);
 }
 s+=dot(p[3],Y,gold,7)+text(x[1]+(unfold?31*(1-k):0),V-19,'B',sky,32)+text(x[2]-(unfold?31*(1-k):0),V-19,'C',gold,32);
 if(split||id==='calcL'){
  const A=x[0]+624*30/182,D=x[2]+624*15/182;
  s+=dot(A,Y,sky,7)+text(A,Y-19,'A',pale,29);
  if(split){
   s+=dot(D,Y,gold,7)+text(D,Y-19,'D',pale,29);
   const ends=[x[0],A,x[1],x[2],D,x[3]];
   for(const [i,n] of [30,25,67,15,45].entries()){
    s+=text((ends[i]+ends[i+1])/2,205,String(n),i<2?sky:i===2?mint:gold,30);
   }
  }
 }
 if(h||both){
  s+=arrow(x[1],251,x[3],251,sky,t,0,5)
    +text(122,260,'B',sky,31)+text(458,289,id==='weightB'?'67 + 60':'127 m',sky,29);
 }
 if(j||both)s+=arrow(x[2],311,x[3],311,gold,t,.3,5)+text(342,321,'C',gold,31)+text(578,350,'60 m',gold,29);
 if(id==='length')s+=arrow(x[0],275,x[3],275,pale,t,0,5)+text(360,332,'55 + 67 + 60',pale,30);
 if(eq){
  const level=353-105*lerp(t,0,1);
  s+=box(31,level,34,353-level,sky,'none',4)+box(655,level,34,353-level,sky,'none',4)
    +line(48,248,672,248,dim,4,dotted)+text(360,323,'400 − 400 = 0 V',mint,35);
 }
 if(id==='straight'||unfold||split){
  for(const i of [1,2]){
   const c=i===1?sky:gold;
   s+=line(x[i],V,x[i],V+65,c,5)+arrow(x[i],V+65,x[i],323,c,t,0,5)+text(x[i],355,i===1?'Iʙ':'Iᴄ',c,30);
  }
 }
 const note={
  atA:'אין עומס בנקודות A ו־D',unroll:'פורסים את הטבעת בלי לשנות חיבורים',straight:'מודדים מהצרכן אל הקצה הנגדי',length:'אורך הטבעת · 182 מטר',
  weightB:'מ־B אל הקצה הימני',fromB:'67 + 60 = 127 m',fromC:'מ־C אל הקצה הימני',
  weights:'לכל זרם אורך משלו',calcL:'Iᴀ = 0 A      ·      I₀ = 0 A',equal:'זרם ההשוואה שווה לאפס'
 };
 return s+foot(note[id],h?sky:j?gold:pale);
}

function junction(t,id){
 const a=id==='nodeB',b=id==='nodeC';
 let s=head('מגדירים כיוון ייחוס למקשר')
  +arrow(22,176,155,176,b?dim:sky,t)+arrow(698,176,565,176,a?dim:gold,t)
  +arrow(172,176,549,176,mint,t,.1)+text(360,139,'Iʙᴄ',mint,34)
  +text(72,144,'Iʟ',b?dim:sky,32)+text(651,144,'Iʀ',a?dim:gold,32);
 for(const [i,x] of [164,556].entries()){
  const c=i?a?dim:gold:b?dim:sky;
  if((!i&&a)||(i&&b))s+=circle(x,176,42+3*Math.sin(3*t),c,'none',3);
  s+=dot(x,176,pale)+text(x,111,i?'C':'B',pale,32)
   +arrow(x,181,x,285,c,t,.3)+text(x,336,i?'Iᴄ':'Iʙ',c,32);
 }
 return s+foot(a?'Iʟ = Iʙ + Iʙᴄ':b?'Iʀ + Iʙᴄ = Iᴄ':'החץ מ־B אל C מגדיר סימן חיובי',a?sky:b?gold:mint);
}
function check(t){
 let s=head('בדיקה בצומת C · אמפר')+text(214,97,'Re',sky,31)+text(517,97,'Im',violet,31);
 for(const [i,row] of [['Iʀ','169.92228','−75.35448'],['Iʙᴄ','−7.10950','+16.26133'],['Iᴄ','162.81278','−59.09315']].entries()){
  const y=160+85*i;
  s+=text(53,y,row[0],i===2?mint:pale,29);
  for(const j of [1,2])s+=text(j===1?214:517,y,row[j],i===2?mint:j===1?sky:violet,31);
 }
 return s+curve('M45 276H677',mint,t,0,.85,5)+foot('Iʀ + Iʙᴄ = Iᴄ',mint);
}

// Dissipation is positive on every current-carrying segment, even when
// its active current is negative relative to the chosen reference arrow.
function segments(t,id){
 const open=['openR','lossL','openLoss','totalOpen','answerB'].includes(id),current=id==='openR'||id==='amps';
 const rows=open?[['שמאל','55 m','233.337','1290.754',sky],['ימין','60 m','173.205','775.862',gold]]:
  [['שמאל','55 m','219.214','1139.228',sky],['מקשר','67 m','17.748','9.096',mint],['ימין','60 m','185.881','893.583',gold]];
 let s=head(open?'מקשר פתוח · שני קטעים':'מקשר סגור · שלושה קטעים');
 for(const [i,[label,len,amps,watts,c]] of rows.entries()){
  const y=open?119+i*139:98+i*101;
  const amount=current?amps:watts,reveal=!((id==='lossL'||id==='closedL')&&i>0||id==='closedBC'&&i>1);
  const unit=current?' A':' W',k=Number(amount)/(current?240:1350);
  s+=text(603,y,label,c,30)+text(389,y,len,pale,30)+text(156,y,reveal?amount+unit:'?',c,30)
   +box(33,y+16,654,24,tile);
  if(reveal)s+=box(33,y+16,654*k*lerp(t,i*.25,1.1),24,c,'none',4);
 }
 const note={
  openR:'במקשר הפתוח הזרם אפס',amps:'כל זרם מוכפל בעצמו ובאורך הקטע',
  lossL:'תחילה מחשבים את ההפסד משמאל',openLoss:'מחברים את הפסדי שני הקטעים',
  totalOpen:'2,066.616 W',answerB:'2,066.616 W  ≈  2.067 kW',
  closedL:'מחשבים את ההפסד משמאל',closedBC:'גם זרם קטן גורם לחימום',
  closedLoss:'מחברים את הפסדי כל הקטעים',lossTotal:'2,041.907 W  ≈  2.042 kW'
 };
 return s+foot(note[id],id==='answerB'||id==='lossTotal'||id==='totalOpen'?mint:pale);
}
function compare(t,id){
 const watts=id==='compareW'||id==='answerD';
 let s=head(watts?'הפסדי ההספק ברשת':'מתח בנקודה B');
 // The magnified voltage scale is labeled explicitly and has a common
 // origin. Power comparison uses the entire range starting at zero.
 const values=watts?[2066.616,2041.907]:[397.24696,397.34427];
 const start=watts?0:397.2,end=watts?2100:397.4;
 for(const [i,v] of values.entries()){
  const y=102+i*124,c=i?mint:sky,width=619*(v-start)/(end-start);
  s+=text(576,y,i?'סגור':'פתוח',c,31)+text(209,y,v+(watts?' W':' V'),pale,32)
   +box(51,y+23,619,29,tile)+box(51,y+23,width*lerp(t,i*.27,1.2),29,c)
   +line(51,y+13,51,y+63,pale,3);
 }
 s+=text(83,337,start+(watts?' W':' V'),pale,27)+text(631,337,end+(watts?' W':' V'),pale,27);
 return s+foot(watts?id==='answerD'?'חיסכון של כ־24.71 ואט':'מחסרים את ההפסד החדש מהישן':'עלייה של כ־0.097 וולט',id==='compareW'?pale:mint);
}

function gauge(t,id){
 const area=id==='area',limit=id==='limit',required=id==='requiredArea';
 if(area||limit){
  let s=head(area?'איזה זרם עובר בכל ממ״ר?':'עד כמה אפשר להעמיס את הגיד?')
    +circle(510,198,111,'#ffd3aa','#9a542d',5)
    +circle(510,198,102,'#ffa85e','#8e431d',2);
  // A magnified unit element of the conductor cross-section.
  s+=box(501,189,18,18,gold,pale,1)+line(501,189,274,118,gold,3,dotted)+line(501,207,274,290,gold,3,dotted)
   +box(102,118,172,172,tile,gold,3)+text(188,162,'1 mm²',pale,31)
   +text(188,276,limit?'2.2 A':'?',gold,33)+text(513,350,'120 mm²',pale,29);
  for(const x of [141,187,233])s+=circle(x,204,14,gold,gold,3)+circle(x,204,4+2*Math.sin(5*t),ink,ink,2);
  return s+foot(limit?'2.2 A/mm² × 120 mm²':'404.87 A  /  120 mm²');
 }
 const density=id==='density',unit=required?' mm²':density?' A/mm²':' A';
 const [allowed,load]=required?[120,184.03]:density?[2.2,3.37]:[264,404.87];
 const X=44+610*allowed/load;
 let s=head(required?'חתך דרוש מול חתך נתון':density?'צפיפות זרם בקטע השמאלי':'זרם בקטע השמאלי')
  +text(565,109,required?'חתך נתון':'מותר',mint,31)+text(187,109,allowed+unit,mint,32)
  +bar(44,136,X-44,36,mint,t)
  +text(565,257,required?'חתך דרוש':density?'בפועל':'נדרש',pink,31)+text(187,257,load+unit,pink,32)
  +bar(44,284,610,36,pink,t,.3)
  +line(X,117,X,348,pale,4,dotted);
 s+=curve('M'+X+' 347H654',pink,t,1,.5,4);
 return s+foot(required?'החתך הנתון קטן מהדרוש':'העמסה מעבר לגבול שניתן בשאלה',pink);
}

// Waterfall with a common scale. Each bar starts exactly where the
// previous one ended so the residual gain is visible without rounding.
function balance(t,id){
 const n={gain:1,costR:2,cost:3,balance:4}[id];
 const positions=[0,151.53,33.81,24.71,0],labels=['נחסך משמאל','נוסף מימין','נוסף במקשר','חיסכון נטו'];
 const values=['151.53 W','117.72 W','9.10 W','24.71 W'],scale=2.02;
 let s=head('מה השתנה אחרי הסגירה?');
 for(let i=0;i<n;i++){
  const y=100+i*75,x=183+scale*positions[i],to=183+scale*positions[i+1];
  const c=i===3||!i?mint:pink,k=lerp(t,.2*i,.85);
  s+=text(598,y,labels[i],pale,28)+text(90,y,values[i],c,28)
   +box(Math.min(x,x+(to-x)*k),y-25,Math.abs(to-x)*k,30,c,'none',5);
  if(i<n-1)s+=line(to,y+6,to,y+49,dim,3,dotted);
 }
 const note={gain:'פחות זרם משמאל · פחות חום',costR:'העלייה מימין מקזזת חלק מהחיסכון',cost:'גם הפסד המקשר יורד מהחיסכון',balance:'151.53 − 117.72 − 9.10 = 24.71 W'};
 return s+foot(note[id],id==='balance'?mint:pale);
}
function finish(t){
 let s=head('שלושה מצבי הזנה');
 for(const [i,x] of [124,360,596].entries()){
  const left=x-76,right=x+76,c=i===2?pink:i?mint:sky;
  s+=text(x,99,['פתוח','סגור','רק משמאל'][i],c,29)
    +flow('M'+x+' 159H'+left+'V246',t,c)+dot(x,159,pale,10);
  if(i===2)s+=path('M'+x+' 159H'+right+'V180l29 23M'+right+' 217V246',dim,5);
  else s+=flow('M'+x+' 159H'+right+'V246',t,gold);
  if(i===0)s+=path('M'+left+' 246h50l44-24M'+right+' 246h-50',dim,5);
  else if(i===2)s+=flow('M'+left+' 246H'+right,t,mint);
  else s+=flow('M'+right+' 246H'+left,t,mint);
  s+=arrow(left,246,left,287,c,t)+arrow(right,246,right,287,i===2?mint:gold,t)
   +text(x,343,['2.067 kW','2.042 kW','404.87 A'][i],c,31);
 }
 return s+foot('משווים הפסדים ובודקים גם העמסה');
}

const scenes=(draw,names)=>Object.fromEntries(names.split(' ').map(name=>[name,t=>draw(t,name)]));
export const art={
 ...scenes(network,'open closed single left right left55 right60 tie pathB pathC leftClosed openHeat closedHeat ring power singleC singleB full answerE'),
 symbol,active,...scenes(polar,'ph1 ph2 phC parts angle1 angle2 angleC first second vectorC'),
 ...scenes(powerInput,'i2 iC'),
 ...scenes(addition,'add sum combine combined addC'),
 ...scenes(triangle,'components drop heat magnitude newL newDrop bridge rightI ampL ampBC ampR'),
 ...scenes(resistance,'wire resistance'),
 ...scenes(voltage,'sub dropA answerA dropC answerC'),
 ...scenes(span,'unroll straight atA length weightB fromB fromC weights equal calcL'),
 ...scenes(junction,'junction nodeB nodeC'),check,
 ...scenes(segments,'openR lossL openLoss totalOpen answerB amps closedL closedBC closedLoss lossTotal'),
 ...scenes(compare,'compareV compareW answerD'),
 ...scenes(gauge,'area requiredArea density limit capacity'),
 ...scenes(balance,'gain costR cost balance'),finish
};
