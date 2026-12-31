import {arrow,box,dim,dot,gold,lerp,line,mint,pale,path,pink,sky,text} from './board.mjs';

// 90624, regular spring A 2025, page 10. Both drawings use an actual
// 24-hour axis (the printed time marks are schematic). Each cue is
// stateless so a paused seek cannot borrow the following cue's result.
const hours=[0,6,16,18,24],P=[135,230,230,135],factor=[.82,.92,.84,.86],pv=110;
const duration=i=>hours[i+1]-hours[i];
const time=h=>String(h).padStart(2,'0');
const period=i=>time(hours[i])+'–'+time(hours[i+1]);
const daily=values=>values.reduce((w,v,i)=>w+v*duration(i),0);
const demand=daily(P),local=pv*duration(1),purchased=demand-local;
const tan=pf=>Math.tan(Math.acos(pf));
const Q=P.map((p,i)=>p*tan(factor[i])),reactive=daily(Q);
const required=Q.map((q,i)=>q-P[i]*tan(.92)),bank=daily(required)/24;
const selected={night:0,day:1,rush:2,evening:3,top:1,bottom:2,lower:2,
 w1:0,w2:1,w3:2,w4:3,net1:0,net2:1,net3:2,net4:3};
const ink='#0e2235',panel='#18364d',fill='#215785',warm='#614622',green='#155a52';
const has=(id,list)=>list.split(' ').includes(id);
const dash='stroke-dasharray="10 9"';
const rect=(x,y,w,h,c)=>box(x,y,w,h,c,'none',0);
const head=label=>text(360,39,label,pale,31);
const foot=(label,c=pale)=>box(8,368,704,55,panel)+text(360,406,label,c,30);
const faded=(s,a)=>'<g opacity="'+a+'">'+s+'</g>';
const sub=label=>'<tspan baseline-shift="sub" font-size="70%">'+label+'</tspan>';

// The equal areas either side of 182.5 kW are 6 h × 47.5 kW each.
// Move the two middle pieces to the early and late gaps, leaving the
// original contour visible for comparison.
const X=h=>76+h*25.5,Y=p=>315-p*.96;
function flatten(t,id){
 const p=demand/24,mid=Y(p),top=Y(230),w=X(6)-X(0);
 const show=has(id,'mean dailyGoal last');
 let s='';
 if(show){
  const k=lerp(t,.45,2.2);
  s+=rect(X(6),top,2*w,mid-top,ink);
  for(const dir of [-1,1]){
   const x=X(12)+(dir<0?-w:0)+dir*w*k;
   s+=rect(x,top+(mid-top)*k,w,mid-top,green);
  }
  for(const x of [X(0),X(18)])s+=path('M'+x+' '+Y(135)+'V'+mid+'h'+w+'V'+Y(135),mint,3,dash);
 }
 return s+line(X(0),mid,X(24*lerp(t,0,1.2)),mid,gold,5,dash)
  +text(X(11),mid+39,p+' kW',gold,31);
}

export function chart(t,id){
 const grid=has(id,'net gridLaw net1 net2 net3 net4 netAdd');
 const solar=has(id,'strip sun hoursSun');
 const avg=has(id,'mean summary dailyGoal peak why last');
 const area=has(id,'area height width energy sum readSum w1 w2 w3 w4 timeCheck hoursCheck add total weight threeRows average avgLaw');
 const pair=has(id,'same trap peak'),vertical=has(id,'vertical height'),horizontal=has(id,'horizontal width');
 const row=selected[id],points=row!=null||pair||vertical||horizontal;
 const title=grid?'הספק פעיל מהרשת':solar?'גרף ב׳ · ייצור בתוך המפעל':avg?'ממוצע ושיא לאורך היממה':
  area?'אנרגיה לפי שטח המלבנים':'גרף א׳ · הספק פעיל במפעל';
 let s=head(title),outline='',labels='';
 const scale=[135,230];
 for(const p of scale){
  s+=line(X(0),Y(p),X(24),Y(p),dim,2,dash)+text(38,Y(p)+10,p,pale,29);
 }
 for(let i=0;i<4;i++){
  const l=X(hours[i]),w=X(duration(i))-X(0),mid=l+w/2;
  const p=grid&&i===1?P[i]-pv:P[i],h=Y(0)-Y(p);
  const active=i===row||pair&&(i===1||i===2)||(horizontal||vertical)&&i===1;
  const color=active?gold:sky,k=lerp(t,points?0:i*.18,points?1.25:1.7);
  s+=rect(l,Y(p),w,h,panel);
  if(active||!points)s+=rect(l,Y(p),w*k,h,active?warm:fill);
  outline+=line(l,Y(p),l+w,Y(p),color,active?8:5)
   +line(l,Y(p),l,Y(0),dim,2)+line(l+w,Y(p),l+w,Y(0),dim,2);
  if(active)outline+=dot(l+w*k,Y(p),gold,8);
  if(solar&&i===1){
   const y=Y(pv);
   s+=rect(l,y,w*k,Y(0)-y,green);
   // Diagonals stay inside the production interval as its area is swept.
   for(let u=20;u<w*k;u+=20){
    const r=Math.min(u,Y(0)-y);
    s+=line(l+u-r,Y(0),l+u,Y(0)-r,mint,1.5);
   }
   s+=line(l,y,l+w,y,mint,5);
   labels+=text(mid,Y(230)+57,'230 kW',sky,30)
    +box(mid-83,y+23,166,57,green)+text(mid,y+63,'110 kW',mint,33);
  }else if(grid||area){
   if(grid&&i===1){
    s+=faded(rect(l,Y(230),w,Y(p)-Y(230),green),.6)
     +line(l,Y(230),l+w,Y(230),mint,4,dash);
    labels+=text(mid,Y(230)+43,'−110 kW',mint,28);
   }
   if(!((vertical||horizontal)&&i===1)){
    labels+=text(mid,Y(p)+42,p,color,i===2?25:30)
     +text(mid,Y(0)-28,duration(i)+' h',pale,i===2?24:29);
   }
  }else if(!avg&&!(i===1&&(horizontal||vertical))){
   // The short 16–18 plateau gets a callout rather than cramped digits.
   if(i===2)labels+=line(mid,Y(p)-10,mid,Y(p)+13,color,3)+text(mid,Y(p)-16,factor[i],color,28);
   else labels+=text(mid,258,factor[i],active?gold:pale,32);
  }
 }
 if(avg)s+=flatten(t,id);
 s+=outline+labels+line(X(0),Y(0),701,Y(0),pale,4)+line(X(0),Y(0),X(0),55,pale,4)
  +text(38,52,'kW',sky,25);
 for(const h of hours)s+=line(X(h),Y(0),X(h),Y(0)+7,pale,3)+text(X(h),352,time(h),pale,28);
 if(vertical)s+=arrow(X(8),310,X(8),Y(230)+9,gold,t)+text(X(12.5),218,'230 kW',gold,30);
 if(horizontal)s+=arrow(X(6)+4,259,X(16)-4,259,gold,t)+text(X(11),214,'10 h',gold,32);
 if(has(id,'axes periods timeCheck hoursCheck')){
  const h=24*lerp(t,0,id==='axes'?6:2.2),x=X(h);
  s+=line(x,66,x,313,gold,4,dash)+dot(x,Y(P[h<6?0:h<16?1:h<18?2:3]),gold,8);
 }
 if(row!=null){
  const p=grid&&row===1?P[1]-pv:P[row];
  const suffix=grid||area?duration(row)+' h':'cos φ = '+factor[row];
  return s+foot(period(row)+'   ·   '+p+' kW   ·   '+suffix,gold);
 }
 const labelsByCue={
  vertical:'גובה המדרגה בקילוואט',horizontal:'זמן על הציר האופקי',axes:'שעות היממה משמאל לימין',
  same:'אותו הספק פעיל בשני המקטעים',trap:'שני מקדמי הספק שונים',
  height:'גובה המלבן בקילוואט',width:'רוחב המלבן בשעות',total:demand+' kWh',
  weight:'שטח גדול יותר תורם יותר אנרגיה',average:'איזה גובה קבוע ייתן אותו שטח?',
  avgLaw:'אנרגיה פעילה חלקי משך היממה',mean:'אותה אנרגיה ביממה',peak:'שיא ההספק הפעיל',
  hoursSun:local+' kWh',hoursCheck:'6 + 10 + 2 + 6 = 24 h',gridLaw:'מחברים את שטחי המלבנים הכחולים'
 };
 return s+foot(labelsByCue[id]||(solar?'המלבן הירוק הוא הייצור המקומי':grid?'בכחול · צריכה מהרשת':
  avg?'הקו המקווקו מסמן את הממוצע':area?'הגובה בקילוואט והרוחב בשעות':'בתוך המדרגות · מקדם ההספק'),solar?mint:gold);
}

// Arrows indicate supply of active or reactive power at the meter, not
// current in a wiring diagram. The branch below is replaced, never added
// to the other branch. Section E explicitly excludes the capacitor bank.
function transfer(d,t,c,w=8){
 return path(d,c,w)+path(d,pale,3,'stroke-dasharray="6 41" stroke-dashoffset="'+(-t*66%47)+'"');
}
function utility(){
 return box(12,63,152,188,panel,sky)+path('M42 190L88 86L134 190M48 119H128M34 148H142M62 147L126 188M113 147L49 188',sky,5)
  +path('M49 119v10M127 119v10M35 148v10M141 148v10',pale,4)+text(88,231,'רשת',sky,30);
}
function factory(detail){
 let s=box(515,63,192,188,panel,pale)
  +path('M539 175V115L580 133V115L620 133V89H657V175ZM621 103H657',pale,5);
 for(const x of [549,577,605,633])s+=box(x,148,14,14,gold,'none',1);
 return s+text(611,220,detail?'230 kW':'מפעל',pale,30);
}
function solarPanel(t){
 let s=dot(55,327,gold,18);
 for(let j=0;j<8;j++){
  const a=Math.PI*j/4+.16*t;
  s+=line(55+29*Math.cos(a),327+29*Math.sin(a),55+41*Math.cos(a),327+41*Math.sin(a),gold,5);
 }
 return s+path('M105 349L128 282H245L222 349ZM116 316H233M167 282L144 349M206 282L183 349',mint,4)
  +path('M165 349V361H137M165 361H192',pale,4);
}
function bankSwitch(t,off){
 return box(32,274,166,84,panel,off?dim:mint)+path('M55 316H103M103 290V342M125 290V342M125 316H178',off?dim:mint,7)
  +line(198,316,253,316,mint,6)+dot(253,316,mint,9)
  +line(253,316,353,off?270:316,mint,7)+dot(353,316,off?dim:mint,9)
  +(off?path('M353 316H610V252',dim,5,dash):
    transfer('M353 316H610V252',t,mint)+arrow(610,288,610,253,mint))
  +text(455,289,off?'מנותק':'Q'+sub('C'),off?pale:mint,29);
}
export function route(t,id){
 const off=has(id,'noCap reset'),cap=has(id,'introCap fixed');
 const preview=has(id,'green story introSolar'),solar=!(off||cap||id==='intro');
 const gridKnown=has(id,'netP stillQ qUnchanged gridQ closing');
 const withQ=has(id,'stillQ qUnchanged gridQ closing'),active=has(id,'less minus')||gridKnown;
 const qZero=has(id,'supplyPV less minus')||gridKnown;
 const title=off?'סעיף ה׳ · ללא סוללת קבלים':cap?'סוללה במפעל':id==='intro'?'שני רכיבי ההספק מהרשת':
  preview?'ייצור מקומי לצד הרשת':'מאזן ההספק בשעות הייצור';
 const portion=gridKnown||preview?(P[1]-pv)/P[1]:1;
 const pLabel=gridKnown?'P = '+(P[1]-pv)+' kW':active?'P = ? kW':'הספק פעיל';
 const qLabel=withQ?'Q ≈ '+Q[1].toFixed(2)+' kvar':'הספק תגובתי';
 let s=head(title)+utility()+factory(active)
  +transfer('M164 130H505',t,sky,13*portion)+arrow(457,130,511,130,sky)
  +text(340,105,pLabel,sky,31)
  +transfer('M164 219H505',t,pink,cap?7:9)+arrow(457,219,511,219,pink)
  +text(340,194,qLabel,pink,30);
 if(off||cap){
  return s+bankSwitch(t,off)+foot(off?'הקבלים מחוץ לחישוב':id==='fixed'?'הנחה · חיבור קבוע כל היממה':'הקבלים מספקים הספק תגובתי',mint);
 }
 if(!solar)return s+foot('מה ישתנה בחיבור המערכת הסולארית?');
 s+=solarPanel(t)+transfer('M245 316H610V251',t,mint,8)+arrow(610,291,610,254,mint)
  +text(420,299,preview?'ייצור מקומי':pv+' kW',mint,29);
 const footer={
  zero:'φ = 0°',unityQ:'tan 0° = 0',guess:'מה ישתנה בקריאה של הרשת?',
  less:'שני מקורות מספקים את העומס',minus:'230 kW − 110 kW = ?',
  netP:'120 kW + 110 kW = 230 kW',closing:'250 kVA  →  154.92 kVA'
 };
 return s+foot(footer[id]||(qZero?'Q'+sub('PV')+' = 0 kvar':'ייצור סולארי במפעל'),mint);
}

// Consumption is constant. The same length of the second bar is supplied
// from two sources. Widths are computed from the unrounded energy totals.
export function energy(t,id){
 const w=616,left=52,right=left+w,split=left+w*purchased/demand;
 const k=lerp(t,.32,1.6);
 return head(id==='saved'?'הצריכה במפעל נשארת קבועה':'מאזן האנרגיה הפעילה ביממה')
  +text(360,94,'לפני הייצור',pale,29)
  +box(left,110,w,63,fill,sky)+text(360,153,demand+' kWh',pale,34)
  +text(360,226,'עם ייצור מקומי',pale,29)
  +box(left,242,w,63,fill,sky)
  +box(right-(right-split)*k,242,(right-split)*k,63,green,mint)
  +line(split,242,split,305,mint,4)
  +text((left+split)/2,284,purchased+' kWh',pale,32)
  +text((split+right)/2,284,local+' kWh',mint,26)
  +text((left+split)/2,346,'מהרשת',sky,30)+text((split+right)/2,346,'מהשמש',mint,29)
  +foot('אותו מפעל · אותה אנרגיה · שני מקורות');
}

export function compare(t,id){
 const before=demand/Math.hypot(demand,reactive),after=purchased/Math.hypot(purchased,reactive);
 let s=head('מקדם ההספק היומי מהרשת');
 for(let i=0;i<2;i++){
  const y=86+i*139,ratio=i?after:before,c=i?mint:sky;
  s+=text(177,y+6,i?'עם ייצור מקומי':'לפני הייצור',pale,31)
   +text(514,y+6,ratio.toFixed(4),c,36)
   +box(47,y+28,626,39,panel)+box(47,y+28,626*ratio*lerp(t,.12*i),39,c);
 }
 s+=line(47+626*before,103,47+626*before,322,sky,3,dash)
  +arrow(47+626*before,321,47+626*after,321,gold,t,1.43,5);
 return s+foot(id==='goodbye'?'קונים פחות אנרגיה פעילה מהרשת':'אותה אנרגיה תגובתית מהרשת',pink);
}

// The second interval already meets the 0.92 target, so its additional
// compensation is surplus relative to the goal. Its Q remains positive.
function aboveGoal(t){
 const q=Q[1],after=q-bank,pf=P[1]/Math.hypot(P[1],after),length=600;
 const width=length*bank/q,split=60+length-width;
 const k=lerp(t,.22,1.72);
 return text(425,39,'מעבר ליעד במקטע',pale,31)+text(236,39,period(1),pale,31)
  +text(360,94,'לפני חיבור הקבלים',pale,30)
  +box(60,112,length,56,'#65394a',pink)+text(360,151,q.toFixed(2)+' kvar',pale,33)
  +text(244,218,'אחרי החיבור',pale,30)+text(551,218,bank.toFixed(2)+' kvar',mint,29)
  +box(60,240,length,56,'#65394a',pink)+box(660-width*k,240,width*k,56,green,mint)
  +text((60+split)/2,279,after.toFixed(2)+' kvar',pale,33)+arrow(658,269,split+6,269,mint,t,.22)
  +text(360,345,'cos φ ≈ '+pf.toFixed(4)+' > 0.92',gold,32)
  +foot('ההספק התגובתי עדיין חיובי',pink);
}

function offset(t){
 const gaps=required.map((v,i)=>(v-bank)*duration(i)),over=-gaps[1];
 let s=head('מאזן האנרגיה התגובתית ביממה')
  +text(425,93,'מעל הנדרש ליעד',mint,30)+text(242,93,period(1),mint,30)
  +box(44,109,632,58,green,mint)+text(360,149,over.toFixed(2)+' kvarh',pale,32)
  +text(360,218,'חסר בשלושת המקטעים האחרים',pink,30);
 let x=44;
 for(const i of [0,2,3]){
  const w=632*gaps[i]/over,mid=x+w/2;
  s+=rect(x,237,w,57,panel)+rect(x,237,w*lerp(t,.16*i,1.25),57,'#65394a')
   +line(x,237,x,294,pink,3)+text(mid,275,gaps[i].toFixed(2),pale,i===3?23:30)
   +text(mid,334,period(i),pink,i===3?22:27);
  x+=w;
 }
 return s+line(676,237,676,294,pink,3)+foot('הפערים בקילו־ואר־שעה מתאזנים');
}

export function needs(t,id){
 if(id==='balance')return aboveGoal(t);
 if(id==='offset')return offset(t);
 const intro=id==='perPeriod',peak=id==='atPeak';
 const x=135,scale=8.2,fixed=x+scale*bank;
 let s=head('פיצוי נדרש ליעד של 0.92')
  +text(360,86,'סוללה קבועה · '+bank.toFixed(2)+' קילו־ואר',gold,29);
 for(let i=0;i<4;i++){
  const y=119+i*62,day=i===1||i===2,show=!intro&&(!peak||day),q=required[i];
  const c=!show?dim:q<bank?mint:pink;
  s+=text(69,y+25,period(i),show?pale:dim,30)+box(x,y,419,31,panel)
   +text(636,y+26,show?q.toFixed(2):'?',c,32);
  if(show){
   const end=x+q*scale*lerp(t,.08*i,.92);
   s+=box(x,y,end-x,31,c)+dot(end,y+15,c,6);
   if(i===1)s+=arrow(fixed-3,y+15,x+6,y+15,mint,t,.2,5);
  }
 }
 return s+line(fixed,102,fixed,intro?102+250*lerp(t):352,gold,5,dash)
  +foot(intro?'הקו הזהוב מסמן את הסוללה בקילו־ואר':peak?'אותם קילוואטים · דרישות פיצוי שונות':'בשני מקטעי הלילה חסר פיצוי',peak?pale:gold);
}
