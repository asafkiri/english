// 97162, Spring A 2025, Q4. Only the current cue may reveal a new result.
// Durations affect geometry, never the set of numbers on the paused board.
import {arrow,box,dim,dot,flow,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

const sub=s=>'<tspan baseline-shift="-22%" font-size="74%">'+s+'</tspan>';
const IbLabel='I'+sub('b'),QcLabel='Q'+sub('c');
const panel='#19374f',ink='#0e2235',dash='stroke-dasharray="9 9"';
const head=(s,c=pale)=>text(360,39,s,c,31);
const foot=(s,c=pale)=>box(9,366,702,58,panel)+text(360,406,s,c,31);
const ring=(x,y,r,c)=>dot(x,y,c,r)+dot(x,y,ink,r-5);
const bar=(x,y,w,c,k)=>k>0&&w?box(x,y,w*k,25,c,'none',5):'';
const groups=['מנועים','תאורה','ציוד נוסף'];
const active=[4*100*.75,30,30*.75],pf=[.8,1,.87];
const reactive=active.map((p,i)=>p*Math.tan(Math.acos(pf[i])));
const sum=a=>a.reduce((x,y)=>x+y,0);
const P=sum(active),Q=sum(reactive),S=Math.hypot(P,Q),Ib=S/(.4*Math.sqrt(3));
const target=P*Math.tan(Math.acos(.93)),Qc=Q-target,rounded=Math.ceil(Qc*100)/100;
const degrees=r=>(r*180/Math.PI).toFixed(2)+'°';

function motor(x,y,c,t,r=49){
 return ring(x,y,r,c)+text(x,y+12,'M',c,36)
  +dot(x+(r-12)*Math.sin(t),y-(r-12)*Math.cos(t),c,5);
}
function supply(t){
 const s=head('רשת תלת־מופעית · מתח בין מופעים')
  +ring(60,103,36,sky)+path('M37 103q11 -26 23 0t23 0',sky,5)
  +flow('M96 103H604',t,sky)+text(91,198,'400 V',sky,31);
 return s+groups.map((name,i)=>{
  const x=186+209*i,c=[mint,gold,sky][i];
  const symbol=i===0?motor(x,233,c,t*3):i===1?ring(x,233,49,c)
   +line(x-32,201,x+32,265,c)+line(x+32,201,x-32,265,c)
   :box(x-54,184,108,98,panel,c)+path('M575 262l17 -58 20 58 18 -58',c,5);
  return dot(x,103,c,8)+flow('M'+x+' 103V184',t,c)+symbol+text(x,338,name,c,31);
 }).join('');
}

// Three equivalent full loads describe the demand, not the identity of
// the motors actually running at some particular instant.
function demand(t,id){
 const show=id==='equiv',share=show?lerp(t):0;
 let s=head('ארבעה מנועים מותקנים');
 for(let i=0;i<4;i++){
  const x=102+i*172;
  s+=motor(x,123,sky,t*2+i)+text(x,214,'100 kW',sky,30)
   +box(x-73,279,146,34,panel)+bar(x-70,283,140,mint,show?(.75+share*(i===3?-.75:.25)):.75*lerp(t));
 }
 return s+text(360,263,'k = 0.75',gold,33)
  +foot(show?'הביקוש שקול לשלושה מנועים בעומס מלא':'איזה חלק מהעומס נדרש בו־זמנית?',show?mint:pale);
}

const pSteps=['pm','lightP','pe','pt'],qSteps=['motorQ','lightQ','qe','qt'];
function totals(t,id){
 const isQ=qSteps.includes(id),n=(isQ?qSteps:pSteps).indexOf(id);
 const values=isQ?reactive:active,total=isQ?Q:P,unit=isQ?'kvar':'kW',color=isQ?gold:sky;
 let s=head(isQ?'הספק היגבי לפי קבוצה':'הספק פעיל לפי קבוצה');
 for(const [i,name] of groups.entries()){
  const y=91+102*i,show=i<=n,c=i===n?mint:show?color:dim;
  const value=show?(isQ&&i===2?values[i].toFixed(4):+values[i].toFixed(2))+' '+unit:'?';
  s+=text(681,y,name,c,30,'start')+text(37,y,value,show?pale:dim,32,'start')
   +box(37,y+15,647,25,panel);
  if(show)s+=values[i]?bar(37,y+15,647*values[i]/values[0],c,i===n?lerp(t):1)
    :dot(37,y+27,c,8);
 }
 return s+foot((isQ&&n===3?'Q ≈ ':isQ?'Q = ':'P = ')+(n===3?(isQ?total.toFixed(4):total):'?')+' '+unit,n===3?mint:color);
}

// The initial triangle is built tip to tail. For compensation its active
// base stays put and only the amount of Q supplied by the grid changes.
const triSteps=['pf','vector','law','derive','s','apparent','angle'];
const capSteps=['qc','target','sub','bank','round','example','reverse'];
function triangle(t,id){
 const n=triSteps.indexOf(id),j=capSteps.indexOf(id),cap=j>=0;
 const x=40,y=300,X=414,dx=X-x;
 const original=n<2&&!cap ? .75 : Q/P;
 const k=cap?(j===6?1-lerp(t,0,2.25):j===0?lerp(t,0,2.25):1):0;
 const q=cap?Q-k*(j===5?100:j===4?rounded:Qc):P*original;
 const Y=y-dx*q/P,top=y-dx*original;
 const phi=Math.atan(q/P),r=93;
 const Pvalue=n>=2||cap?'P = '+P+' kW':'P  ·  פעיל';
 const Svalue=n>=5?'S ≈ '+S.toFixed(4)+' kVA':n===4?'S = ?':'S · הספק מדומה';
 let s=cap?'':text(213,54,Svalue,mint,30);
 if(cap){
  s+=line(x,y,X,top,dim,4,dash)+line(X,top,X,y,dim,3,dash)
   +text(180,48,'לפני הקיזוז',pale,30)+line(163,63,280,top+(X-280)*original-12,dim,3,dash)
   +text(573,50,'Q₁ ≈ '+Q.toFixed(2)+' kvar',pale,28);
  if(k>0)s+=arrow(X,top,X,Y,pink)+text(565,111,QcLabel+' '+(j===3?'≈ ':'= ')+(j>=3&&j<=5?
    [Qc.toFixed(4),rounded.toFixed(2),'100'][j-3]+' kvar':'?'),pink,31);
 }
 s+=arrow(x,y,X,y,sky,n===2||n===1?t:60,n===2?1.1:0)
  +arrow(X,y,X,Y,gold,n>=1&&n<=3?t:60,n===2?1.1:.7)
  +arrow(x,y,X,Y,mint,cap||n===3?60:t,id==='vector'?1.5:0)
  +path('M'+(X-19)+' '+y+'v-19h19',pale,3)
  +path('M'+(x+r)+' '+y+'A'+r+' '+r+' 0 0 0 '+(x+r*Math.cos(phi))+' '+(y-r*Math.sin(phi)),pale,4)
  +text(x+133,y-14,cap&&j!==6?'φ₂':cap||n===6?'φ₁':'φ',pale,29)
  +text((x+X)/2,346,Pvalue,sky,32);
 if(n===2){
  const f=lerp(t,0,1.15),u=x+dx*f,v=y-(y-Y)*f;
  s+=line(u,v,u,y,pale,3,dash)+line(u,v,X,v,pale,3,dash)+dot(u,v,mint);
 }
 if(n===3)s+=dot(x+dx*lerp(t),y,sky,9)+dot(X,y+(Y-y)*lerp(t,1.25),gold,9);
 if(cap){
  s+=text(571,226,'מהרשת',gold,29)
    +text(571,273,j===6?'Q₁':j>=2?q.toFixed(3)+' kvar':'Q₂',gold,32);
  return s+foot(j===6?'ללא הסוללה כל ההספק ההיגבי מגיע מהרשת':
    j===5?'cos φ ≈ '+(P/Math.hypot(P,Q-100)).toFixed(4):
    j===0?'הבסיס נשמר · ההספק ההיגבי קטן':'φ₂ ≈ '+degrees(phi),mint);
 }
 return s+text(571,164,'הספק היגבי',gold,30)
   +text(571,215,n>=4?Q.toFixed(4)+' kvar':'Q',gold,31)
   +foot(['cos φ = 0.8','שני הרכיבים ניצבים זה לזה','היטל אופקי והיטל אנכי של אותו וקטור',
    'מול הזווית נמצא ההספק ההיגבי','מחפשים את אורך היתר','היתר מייצג את ההספק המדומה',
    'φ₁ ≈ '+degrees(phi)][n],n===6?mint:pale);
}

// Power flow, not a wiring diagram: the two Q contributions meet at the load.
function injection(t,id){
 const connected=id==='connect',k=connected?lerp(t,0,1.9):0;
 let g=head('מי מספק את ההספק ההיגבי?')
  +box(22,88,152,154,panel,sky)+text(98,175,'הרשת',sky,34)
  +box(522,88,174,154,panel,gold)+text(609,175,'המפעל',gold,34)
  +flow('M174 126H522',t,sky)+arrow(461,126,517,126,sky)
  +text(348,108,'P',sky,32)
  +flow('M174 207H426',t,gold)+flow('M426 207H522',t,gold)
  +arrow(461,207,517,207,gold)+text(305,188,'Q',gold,32);
 if(connected){
  g+=dot(426,207,mint,8)+flow('M426 284V207',t,mint)+arrow(426,283,426,219,mint,t)
   +path('M389 287h74m-74 17h74',mint,7)+text(490,267,QcLabel,mint,32)
   +text(425,351,'קבלים',mint,30);
 }
 return g+box(25,266,251,27,panel)+bar(25,266,251,gold,1-k*Qc/Q)
  +text(150,340,'חלק הרשת',gold,30)
  +foot(connected?'הקבלים מספקים חלק מהדרישה במפעל':'לפני החיבור כל הדרישה מגיעה מהרשת');
}

function current(t,id){
 const choose=id==='choose',show=id!=='current';
 if(id==='law6'||choose){
  const x=i=>50+i/700*620;
  let s=head('זרם העבודה ודירוג המפסק')
   +text(360,105,IbLabel+' ≤ Iₙ ≤ I′'+sub('z'),pale,35)
   +line(x(0),226,x(700),226,dim,7)
   +bar(x(0),214,x(Ib)-x(0),sky,lerp(t))
   +line(x(Ib),174,x(Ib),249,pale,4)
   +text(x(Ib)-10,162,Ib.toFixed(2)+' A',sky,32,'end');
  if(choose){
   for(const [v,c,offset] of [[500,pink,-9],[630,mint,18]]){
    s+=line(x(v),202,x(v),275,c,5)+text(x(v)+offset,316,v+' A',c,31);
   }
  }
  return s+foot(choose?'500 A  &lt;  613.70 A  ≤  630 A':'Iₙ = ?',choose?mint:pale);
 }
 let s=head('זרם בכל מוליך מופע')+box(538,83,166,234,panel,mint)
  +text(621,186,'המפעל',pale,32)+text(621,237,'3~',mint,39);
 for(let i=0;i<3;i++){
  const y=98+101*i;
  s+=text(48,y+12,'L'+(i+1),sky,33)+flow('M86 '+y+'H538',t,sky)+arrow(457,y,529,y,sky,t);
 }
 return s+arrow(190,151,190,107,gold,60,0,4)+arrow(190,151,190,190,gold,60,0,4)
  +text(271,160,'400 V',gold,30)+text(349,265,S.toFixed(4)+' kVA',pale,32)
  +foot(IbLabel+(show?' ≈ '+Ib.toFixed(2):' = ?')+' A',show?mint:sky);
}

const startSteps=['d','first','second','worst','kw','extra','addMotors'];
function sequence(t,id){
 const n=startSteps.indexOf(id),starting=Math.min(n,3),other=n>=5;
 let s=other?text(460,39,'תאורה וציוד',pale,31)+text(260,39,'52.5 kW',sky,31):
  head(n===0?'גיבוי לשלושה מנועים, לתאורה ולציוד':'התנעה מדורגת · מנוע אחד בכל פעם');
 s+=ring(55,109,36,sky)+text(55,122,'G',sky,35)+line(91,109,582,109,sky,6);
 if(starting)s+=flow('M91 109H'+(142+220*(starting-1)),t,sky);
 for(let i=1;i<=3;i++){
  const x=142+220*(i-1),running=i<starting,start=i===starting;
  const c=start?gold:running?mint:dim;
  const label=start?'מתניע':running?'פועל':'ממתין';
  s+=dot(x,109,c,8)+(i<=starting?flow('M'+x+' 109V168',t,c):
    path('M'+x+' 109v15l-17 25M'+x+' 149v19',dim,5))
   +motor(x,217,c,running?3*t:start?t:0)+text(x,309,label,c,31)
   +text(x,349,running?'100 kW':start?n>=4?'300 kW':'?':'',c,30);
 }
 return s+foot(n===0?'תחילה המנועים במנוחה':n<3?'ממתינים לסיום ההתנעה לפני החיבור הבא':
  n===3?'שני מנועים כבר פועלים בעומס מלא':n===4?'הספק פעיל בהנחת מקדם הספק 0.8':
  n===5?'מוסיפים את הביקוש של שאר הצרכנים':'100 + 100 + 300 + 52.5 = ? kW',mint);
}

const nominal=100/(Math.sqrt(3)*.4*.8);
function inrush(t,id){
 const n=['times','rated','inrush'].indexOf(id);
 let s=head('מנוע אחד · עבודה לעומת התנעה');
 for(let i=0;i<2;i++){
  const c=i?gold:sky,y=109+147*i;
  s+=text(674,y,i?'זרם התנעה':'זרם נקוב',c,30,'start')
   +text(45,y,n>i?((i?3:1)*nominal).toFixed(2)+' A':i?'3 × Iₙ':'Iₙ',c,33,'start');
  for(let j=0;j<(i?3:1);j++){
   const x=46+211*j;
   s+=box(x,y+25,202,33,panel)+bar(x+4,y+29,194,c,lerp(t,i*.3+j*.42,.76));
  }
 }
 return s+foot('כל מקטע מייצג זרם נקוב של מנוע אחד');
}
function assumption(t,id){
 const assume=id==='assume';
 return head('המנוע המתניע · מהו ההספק הפעיל?')
  +box(24,77,259,107,panel,sky)+text(154,118,'הספק מדומה',pale,30)+text(154,163,'375 kVA',sky,34)
  +box(437,77,259,107,panel,gold)+text(566,118,assume?'הנחת חישוב':'מקדם בהתנעה',pale,30)
  +text(566,163,assume?'cos φ = 0.8':'cos φ = ?',gold,33)
  +arrow(154,190,290,253,sky,t)+arrow(566,190,430,253,gold,t,.4)
  +box(215,264,290,75,panel,mint)+text(360,314,'P = ? kW',mint,36)
  +foot(assume?'מניחים שהמקדם נשמר בזמן ההתנעה':'מקדם ההספק בהתנעה חסר בשאלה');
}

function peak(t,id){
 const full=id==='full',extra=full?60:52.5;
 let s=head(full?'ציוד בביקוש מלא · הספק בכל התנעה':'הספק פעיל בכל רגע התנעה');
 for(let i=0;i<3;i++){
  const y=97+102*i,v=extra+100*i+300,k=lerp(t,.36*i,1.08);
  s+=text(673,y,'התנעה '+(i+1),i===2?gold:pale,31,'start')
   +text(41,y,v+' kW',i===2?gold:pale,32,'start');
  let x=41;
  for(const [w,c] of [[extra,sky],[i*100,mint],[300,gold]]){
   s+=bar(x,y+15,w*1.13,c,k);x+=w*1.13*k;
  }
 }
 return s+[ [116,sky,'תאורה וציוד'],[358,mint,'עבודה'],[600,gold,'התנעה'] ].map(([x,c,caption])=>
   box(x-104,363,208,60,panel,c)+text(x,404,caption,c,30)).join('');
}

export function plantPower(t,id){
 if(id==='loads')return supply(t);
 if(id==='demand'||id==='equiv')return demand(t,id);
 if(pSteps.includes(id)||qSteps.includes(id))return totals(t,id);
 if(triSteps.includes(id)||capSteps.includes(id))return triangle(t,id);
 if(id==='c'||id==='connect')return injection(t,id);
 if(['current','ib','law6','choose'].includes(id))return current(t,id);
 if(startSteps.includes(id))return sequence(t,id);
 if(['times','rated','inrush'].includes(id))return inrush(t,id);
 if(id==='va'||id==='assume')return assumption(t,id);
 if(id==='peak'||id==='full')return peak(t,id);
 throw new Error('Unknown 97162 Q4 power stage '+id);
}
