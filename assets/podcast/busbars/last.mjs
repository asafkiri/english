// Mechanics, resonance and recap. All motion is sampled from the recording.
import {C,S,B,G,O,V,A,P,PB,PG,PO,W,box,line,path,dot,arrow,label,dim,bar,support,flow,ramp,wave} from './ink.mjs'

const r=x=>Math.round(x*10)/10
const both=fn=>fn(0)+fn(1)
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const resting=t=>t>=60
const osc=(t,d=2.4)=>resting(t)?.75:Math.sin(2*Math.PI*t/d)
const banner=(msg,c=G)=>box(24,333,672,58,c===O?PO:c===B?PB:PG,10)+label(360,371,msg,27,c)
const beam=(x,y,w,bend,ink=A)=>{
  // The end points are stationary on the insulators.
  const d='M'+x+' '+y+'Q'+r(x+w/2)+' '+r(y+2*bend)+' '+(x+w)+' '+y
  return path(d,ink,21)+path(d,'#eba167',10)
}
function onSupports(s,t){
 const staticForce=['limit','load','stress'].includes(s)
 const free=['free','natural'].includes(s)
 const amplify=['resonance','growing','shake','vibration'].includes(s)
 const move=['shorter','limit','result'].includes(s)
 const inside=s==='inside'
 const shift=move?100*ramp(t,.35,4):0
 const u=r(84+shift),w=r(720-2*u)
 const phase=resting(t)?1:Math.sin(2*Math.PI*t/2.65*(1+shift/270))
 const amp=amplify?10+50*ramp(t,0,6):free?60*Math.exp(-.155*t):22
 const deflect=staticForce?((s==='limit'?32*(w/552)**2:47)*ramp(t,.12,2.5)):free&&resting(t)?-36:phase*amp
 let tag=s==='load'?'מאמץ כפיפה מול המאמץ המותר':s==='limit'?'גבול כיתה נוסף':'מפתח בין תמיכות'
 const top=s==='limit'?'ℓ ≤ 70 cm':'ℓ'
 if(s==='stress')tag='כוח על המפתח בין שני מבודדים'
 if(free)tag='תנודה חופשית אחרי שחרור'
 if(amplify)tag=s==='shake'?'כוח חוזר על הקטע':'עירור בקרבת התדר העצמי'
 if(inside)tag='קשיחות הכפיפה'
 if(s==='dimension'||s==='outside') tag='המרווח שנבחר בפועל'
 if(s==='result')tag='השפעת קיצור המפתח'
 let out=label(360,47,tag,29,C)+line(40,300,680,300,L,4)+line(60,217,660,217,S,2,'8 8')
 if(move)out+=line(84,104,84,294,S,2,'6 8')+line(636,104,636,294,S,2,'6 8')
 out+=support(u,228)+support(720-u,228)+dim(u,720-u,107,top,B)
 if(!staticForce){
  out+=path('M'+u+' 217Q360 102 '+(720-u)+' 217',L,2,'none','8 7')+
   path('M'+u+' 217Q360 332 '+(720-u)+' 217',L,2,'none','8 7')
 }
 out+=beam(u,217,w,deflect)
 if(staticForce)out+=repeat(5,i=>arrow(u+w*(i+1)/6,129,u+w*(i+1)/6,188+deflect*.4,O,4))
 if(amplify)out+=arrow(360,217,360,217+(deflect>=0?1:-1)*(18+Math.abs(deflect)),O,4)
 if(inside)out+=label(360,155,'E · J',29,B)+label(360,300,'G',31,V)
 const captions={load:'המאמץ המחושב עומד בגבול הנתון',limit:'בודקים גם את הגבול המחושב לכפיפה',shake:'מנגנון נוסף עלול להגביר את הרטט',stress:'הכוח על הפס גורם לכפיפה',growing:'תנועה מוגדלת של אמצע המפתח',resonance:'דחיפות בתזמון מתאים מגבירות את התנודה',free:'קצב התנודה הטבעי של הפס',natural:'הקצב נקבע לפי הקשיחות והמסה',equation:'המרחק בין שתי התמיכות נמדד בס״מ',outside:'ריבוע המפתח נמצא מחוץ לשורש',inside:'משקל ליחידת אורך במכנה',dimension:'את המפתח מעלים בריבוע',shorter:'מפתח קצר יותר • תדר גבוה יותר',result:'המאמץ יורד והתדר העצמי עולה',vibration:'בודקים את שני תחומי התהודה'}
 return out+banner(captions[s],amplify?O:G)
}
const L='#bfd1dd'
function swing(s,t){
 const begin=s==='swing'?0:6
 const sec=t+begin
 const angle=.15+.56*ramp(sec,0,12)
 const a=angle*osc(sec,2.8)
 const x=r(360+207*Math.sin(a)), y=r(83+207*Math.cos(a))
 const delta=r(Math.sin(angle)*207), yy=r(83+207*Math.cos(angle))
 let out=label(360,45,'תזמון הדחיפה',29)+line(243,74,477,74,C,10)+line(360,84,360,315,L,2,'7 7')+
 path('M'+(360-delta)+' '+yy+' A207 207 0 0 0 '+(360+delta)+' '+yy,L,3,'none','9 7')+
 line(360,83,x,y,S,5)+dot(360,83,9,C)+dot(x,y,20,B)+dot(360-delta,yy,5,G)+dot(360+delta,yy,5,G)
 const push=Math.sin(sec*2*Math.PI/2.8)<-.76 && Math.cos(sec*2*Math.PI/2.8)>0
 if(push)out+=arrow(x-110,y,x-30,y,O,6)
 return out+banner(begin?'המרחק מנקודת המנוחה גדל':'דחיפה קטנה בכיוון התנועה')
}
const tau=2*Math.PI
function curve(fn,y,amp,cyc,c,end=1,x=111,w=550){
 const steps=Math.max(1,Math.ceil(cyc*end*48))
 return path(repeat(steps+1,i=>{
  const q=end*i/steps
  return (i?'L':'M')+r(x+w*q)+' '+r(y-amp*fn(q*cyc*tau))
 }),c,5)
}
function graph(y,txt,col,fn,amp,cyc=1,p=1){
 return label(63,y+8,txt,28,col)+arrow(107,y,684,y,S,2,11)+
  line(111,y-68,111,y+64,L,2)+curve(fn,y,amp,cyc,col,p)
}
function waves(s,t){
 const sin=x=>Math.sin(x), sq=x=>sin(x)**2
 const frac=resting(t)?1:t%4/4
 const initial=['fifty','period','sine'].includes(s)
 if(initial){
  const p=s==='sine'?ramp(t,.1,5.15):s==='period'?ramp(t,0,3.5):frac
  const y=205,sy=x=>r(y-96*sin(x*tau))
  return label(360,44,'מחזור אחד של זרם חילופין',29,B)+
   box(104,88,282,117,PB,4)+box(386,205,282,117,PO,4)+
   arrow(78,y,685,y,S,2)+line(104,76,104,310,S,2)+
   curve(sin,y,96,1,L,1,104,564)+curve(sin,y,96,1,B,p,104,564)+
   line(r(104+564*p),y,r(104+564*p),sy(p),O,3,'6 6')+
   box(201,134,88,33,PB,3)+box(483,246,88,33,PO,3)+
   dot(r(104+564*p),sy(p),9,B,W)+label(245,159,'חיובי',26,B)+label(527,271,'שלילי',26,O)+
   label(61,102,'i',27)+label(616,191,'זמן',22,S)+banner('תדר הרשת • חמישים הרץ',B)
 }
 const q=s==='square'?ramp(t,3.8,3.6):s==='peaks'?ramp(t,0,4):frac
 const pulse=y=>dot(r(111+550*q),r(y),9,s==='square'?O:V,W)
 const bothWaves=label(360,46,'אותו פרק זמן בשני הגרפים',28)+
  graph(130,'i',B,sin,57)+
  graph(295,'i²',O,sq,69,1,s==='square'?q:1)+
  both(i=>line(248.5+i*275,69,248.5+i*275,298,V,2.3,'4 6')+dot(248.5+i*275,130+(i?57:-57),7,B,W)+
   (s==='square'&&q<.25+i*.5?'':dot(248.5+i*275,226,7,O,W)))+
  pulse(130-57*sin(q*tau))+pulse(295-69*sq(q*tau))+
  label(628,323,'זמן',22,S)
 return bothWaves+banner(({twice:'מניין מגיע השיא הנוסף?',square:'גם ריבוע של זרם שלילי הוא חיובי',peaks:'שני שיאים בריבוע הזרם',double:'מחזור זרם אחד • שני מחזורי כוח',product:'רכיב בתדר כפול ממכפלת הזרמים'})[s],O)
}
function parallel(t){
 const neg=t>=4.15
 const current=(resting(t)?1:Math.sin(Math.PI*Math.min(t,8.2)/4.15))**2
 let out=label(360,45,'זוג מוליכים עם זרמים זהים',29)
 for(const side of [-1,1]){
  const x=360+side*162
  out+=bar(x-26,84,52,216)+arrow(x,neg?116:268,x,neg?268:116,B,7,19)
  out+=label(x+side*74,204,neg?'−i':'+i',30,B)
  if(current>.05)out+=arrow(x-side*33,196,x-side*(33+106*current),196,O,6,17)
 }
 return out+label(360,155,'משיכה',27,O)+banner(neg?'שני הזרמים התהפכו • המשיכה נשמרת':'שני הזרמים כלפי מעלה')
}
function components(s,t){
 const decay=x=>Math.exp(-.113*x)
 const mix=x=>Math.sin(x)*decay(x)
 const pair=s==='both', product=pair||s==='mixed'
 const y=pair?148:113
 const f=pair?x=>Math.sin(x)**2:Math.sin
 const g=product?mix:decay
 const u=resting(t)?1:Math.min(1,t/(s==='other'?8:5))
 let out=label(360,43,pair?'רכיב מחזורי בתדר כפול':'זרם מחזורי בתדר הרשת',27,B)
 out+=graph(y,pair?'100':'iₚ',B,f,51,pair?2:3)+label(360,213,product?'רכיב כוח דועך בתדר הרשת':'רכיב זמני בזרם הקצר',26,O)
 const b=product?275:303
 out+=arrow(108,b,681,b,S,2,11)+label(64,b+9,pair?'50':product?'F':'iₐ',27,O)
 if(product)out+=curve(decay,b,50,pair?2:3,L)+curve(x=>-decay(x),b,50,pair?2:3,L)
 out+=curve(g,b,product?50:70,pair?2:3,O,u)+dot(r(111+550*u),r(b-(product?50:70)*g(u*tau*(pair?2:3))),8,O,W)
 return out+banner(pair?'התדרים בהרץ • בודקים את שניהם':product?'הקצב נשמר והמשרעת דועכת':'הרכיב הזמני מתקרב בהדרגה לאפס')
}
function shape(s,t){
 const spin=s==='rotate'
 const cubic=s==='cube', attr=s==='area'
 const right=spin?90*ramp(t,.5,3.5):90
 const titles={section:'כיוון הכוח קובע איזה חתך בודקים',cube:'המידה שבכיוון הכוח עולה בשלישית',area:'שטח רחוק יותר מציר הכפיפה',rotate:'אותו חתך אחרי רבע סיבוב',compare:'כוח אופקי על פסים מקבילים'}
 return label(360,42,titles[s],28)+both(i=>{
  const x=i?190:530,turn=i?right:0
  const extent=23*Math.cos(turn*Math.PI/180)+81*Math.sin(turn*Math.PI/180)
  const gap=attr?ramp(t,.26,2.75):1
  let out=box(x-160,61,320,251,P)+label(x,95,i?(spin?'סיבוב הפס':'מאוזן'):'מאונך',25,B)
  out+='<g transform="translate('+x+' 197) rotate('+r(turn)+')">'+bar(-23,-81,46,162)+'</g>'
  out+=line(x,106,x,284,V,2,'7 6')
  out+=arrow(x-142,198,x-extent-8,198,B,4+2*wave(t,3))+label(x-121,176,'F',24,B)
  if(attr){
   out+=arrow(x,197,x+Math.max(1,extent*gap),197,O,4,10)+dot(x+extent*gap,197,6,O)
  }else if(!spin||i===0||turn>89){
   out+=line(x-extent,197,x+extent,197,O,5)
   out+=label(x+extent+30,183,i?(cubic?'h³':'h'):(cubic?'b³':'b'),27,O)
  }
  if(!spin&&!attr)out+=label(x,302,i?'המידה הארוכה':'העובי',23,G)
  return out
 })+banner(({cube:'במומנט האינרציה היחידה היא ס״מ בחזקת ארבע',area:'הקו המקווקו מסמן את ציר הכפיפה',rotate:'המשקל ליחידת אורך נשמר',section:'מאמץ כפיפה ותדר עצמי • גדלים שונים',compare:'בכוח מהצד החתך המאוזן מתכופף פחות'})[s])
}
function material(s,t){
 const spring=['elastic','copper'].includes(s)
 if(spring){
  const bend=52*wave(t,3.5)
  return label(360,47,'מודול האלסטיות של החומר',29)+
    dim(121,599,115,'ℓ',B)+support(121,222)+support(599,222)+
    line(98,211,622,211,S,2,'6 5')+beam(121,211,478,bend)+
    arrow(360,135,360,181+bend,O,6)+label(400,156,'F',27,O)+
    label(360,309,'עיוות בתחום האלסטי',25,G)+banner(s==='copper'?'ערך החומר לנחושת לפי הנוסחאון':'לאחר הסרת הכוח הפס חוזר למקומו')
 }
 const number=6,x0=95,w=88,j=Math.floor(Math.min(number-1,t/1.1))
 return label(360,47,'קטעים שווי אורך באותו פס נחושת',28)+
  repeat(number,i=>{
   const x=x0+i*w
   return bar(x,156,w-2,54)+(i===j?box(x-3,151,w+3,64,'none',7,G,5)+dim(x,x+w-2,120,'1 cm',G):'')+
    arrow(x+w/2,222,x+w/2,280,i===j?O:L,4)
  })+label(360,312,'אותו משקל לכל סנטימטר',24,C)+banner(s==='density'?'נתון החומר כפול שטח החתך':'הסימון גִ׳י מתייחס ליחידת אורך')
}
const fx=f=>r(63+(f-23)*5.34)
function bands(s,t){
 const moving=['moving','cross','inband'].includes(s)
 const p=s==='points'?0:s==='ranges'?ramp(t,1,3.1):1
 let out=label(360,42,'תחומי התהודה לפי הנוסחאון',28)
 for(const [i,f] of [50,100].entries()){
  const x=fx(f),lo=fx(f*.9),hi=fx(f*1.1)
  const hot=s==='bounds'||s==='edges'&&(t<3?!i:i)
  if(p>0)out+=box(x-(hi-lo)*p/2,100,(hi-lo)*p,85,hot?'#fecdb1':'#fee4cf',1,O,2)
  out+=line(x,100,x,190,O,3,'6 4')+label(x,85,s==='points'?f+' Hz':f+' Hz ± 10%',25,O)
  if(p>.95)out+=both(j=>{
   const xpos=j?hi:lo
   return dot(xpos,184,hot?7+wave(t,1.8)*3:5,O)+label(xpos+(j?11:-11),219,String(Math.round(f*(j?1.1:.9))),23,O)
  })
 }
 out+=arrow(44,184,675,184,C,2,10)+label(647,217,'Hz',23,S)
 if(!moving){
   out+=s==='points'?label(360,278,'שתי נקודות או שני תחומים?',29,B):
      label(207,277,'45–55 Hz',27,O)+label(474,277,'90–110 Hz',27,O)
   return out+banner(s==='points'?'מרכזי התחומים • חמישים ומאה הרץ':s==='bounds'?'נקודות הקצה עצמן כלולות בתחום':'מחשבים עשרה אחוזים מכל תדר בנפרד',O)
 }
 // A common ratio keeps f0 proportional to the inverse square of the span.
 const f=s==='inband'?48:s==='moving'?48+23*ramp(t,.7,5):71+29*ramp(t,1,4.9)
 const d=205*Math.sqrt(48/f)
 const col=(f<=55||f>=90)?O:G
 const x=fx(f)
 out+=dot(x,139,14,B,W,3)+arrow(x,153,x,182,B,4,10)+
    support(360-d,273,.66)+support(360+d,273,.66)+bar(330-d,254,60+2*d,19)+dim(360-d,360+d,243,'ℓ',B)
 return out+banner(s==='inband'?'התדר העצמי נמצא ברצועה הראשונה':col===O?(f>90?'התדר הגיע לרצועה השנייה':'בתוך התחום הראשון'):'התדר העצמי בין שתי הרצועות',col)
}
function neighbors(s,t){
 const centered=s==='pair'||s==='same', stationary=['opposite','recheck'].includes(s)
 const q=centered?0:stationary?1:ramp(t,.45,3.8)
 const middle=r(360-100*q),left=r((80+middle)/2),right=r((640+middle)/2)
 const recap=s==='same'
 const cap=recap?'אורך הפס הכולל קבוע':s==='recheck'?'בודקים כל מפתח בפני עצמו':'שני מפתחים סמוכים'
 let out=label(360,47,cap,30)+support(80,207)+support(middle,207)+support(640,207)+
  bar(42,181,636,26)+dim(80,middle,132,'ℓ₁',G)+dim(middle,640,132,'ℓ₂',B)+
  line(40,275,680,275,S,3)
 if(!centered)out+=line(360,147,360,272,S,2,'7 5')+arrow(360,159,259,159,O,4)
 if(centered||recap)out+=box(middle-39,173,78,110,'none',10,G,4)+arrow(360,314,360,284,G,5)
 if(q>.6)out+=label(left,311,'תדר עולה',25,G)+label(right,311,'תדר יורד',25,B)
 if(stationary)out+=both(i=>{
  const x=i?right:left, period=i?2.8:1.3
  const d=72, y=83
  return path('M'+(x-d)+' '+y+'Q'+x+' '+r(y+37*osc(t,period))+' '+(x+d)+' '+y,i?B:G,5)
 })
 return out+banner(recap?'לא נוספה נחושת לחתך':centered?'התמיכה האמצעית משותפת לשני הקטעים':s==='recheck'?'חוזרים לכפיפה ולשני תחומי התהודה':'השמאלי מתקצר • הימני מתארך')
}
function four(t){
 const n=Math.min(3,Math.floor(t/2.2))
 return repeat(4,i=>{
  const x=i%2?185:535, y=i<2?23:214,col=[B,O,V,G][i]
  let out=box(x-165,y,330,175,n===i?PB:P,10,n===i?col:'none',3)
  out+=label(x,y+38,['העמסה ממושכת','חימום בקצר','כפיפה','תהודה'][i],27,col)
  const left=x-109
  if(i===0)out+=bar(left,y+80,218,29)+flow('M'+left+' '+(y+94)+'h208',t,B,6)+arrow(x+78,y+94,x+106,y+94,B,5)
  if(i===1)out+=bar(left,y+126,218,22)+repeat(4,j=>{
   const a=r(y+110-20*wave(t+j*.3,2))
   return path('M'+(x-65+j*45)+' '+a+'q-8 -9 0 -17t0 -17',O,4)
  })
  if(i>1)out+=support(left,y+113,.6)+support(x+109,y+113,.6)+
   beam(left,y+104,218,i===2?18:19*osc(t,1.9),col)+(i===2?arrow(x,y+56,x,y+99,O,4):'')
  return out
 })
}
function heat(t){
 const p=ramp(t,.1,3.5)
 return label(360,44,'הצטברות החום עד לניתוק',29,O)+
  box(110,105,439*p,149,'#ffe1c6',0)+arrow(110,254,654,254,C,3)+arrow(110,254,110,66,C,3)+
  path('M110 105H549V254H640',O,4)+line(549,78,549,269,S,2,'6 5')+
  label(69,96,'Iₖ²',27,O)+label(549,71,'ניתוק',23,O)+label(610,287,'זמן',23,S)+
  dim(110,549,302,'t',B)+banner('זרם יעיל באמפר • משך קצר בשניות')
}
function cubicle(s,t){
 const pulse=s==='anchors'||s==='safety'
 const isForce=s==='forces'
 const scale=.64
 let out=box(32,23,656,299,P,15,S,3)
 for(let j=0;j<3;j++){
  const y=65+j*93
  out+=label(76,y+9,'L'+(j+1),26,C)
  for(let x of [158,392,626])out+=support(x,y+12,scale)
  out+=bar(118,y-11,550,22)
  if(isForce){
    const q=10+13*wave(t,2.3)
    for(let x of [272,512])out+=j===0?arrow(x,y+20,x,y+20+q,O,4,10):j===1?arrow(x,y-20,x,y-20-q,O,4,10):''
  }else if(pulse)out+=box(371,y+10,42,47,'none',6,G,3+2*wave(t-j*.35))
  else out+=flow('M125 '+y+'H652',t,B,5)
 }
 if(s==='cabinet'){
  const x=611*(1-ramp(t,0,3.6))
  if(x>3)out+=box(52,36,x,272,'#ccd9e3',4,S,3)+(x>68?box(19+x,140,12,65,S,5):'')
 }
 return out+banner(pulse?'תמיכות מבודדות וקיבועים':isForce?'כיוון הכוח ברגע מסוים בין שני פסים':'שלושה פסי מופע בלוח')
}
function circuit(s,t){
 const moving=s==='normal'
 const x=s==='return'?r(360-88*wave(t,6)):360
 return label(360,52,moving?'חלוקת הזרם בשגרה':'פס מוליך הנתמך במבודדים',29)+
  (moving?'':support(107,173)+support(x,173)+support(613,173))+
  bar(83,148,561,25)+
  flow('M85 160H638',t,B,5)+arrow(121,160,169,160,B,5)+
  (moving?repeat(3,i=>{
   const v=207+188*i
   return line(v,173,v,278,C,4)+flow('M'+v+' 174V270',t,G,5)+arrow(v,250,v,278,G,5)+box(v-33,276,66,37,PB,5,B,2)+dot(v,161,5,C)
  }):dim(107,x,116,'ℓ',G)+dim(x,613,116,'ℓ',B)+line(55,241,665,241,S,4))+
  banner(moving?'זרם התכנון מול ההעמסה המותרת':'היכן קובעים את התמיכות?')
}
function ruler(s,t){
 const rotate=s==='turn',q=rotate?ramp(t,0,2):0
 return '<image href="content/power-systems/img/lesson-09/ruler.webp" x="25" y="19" width="370" height="370"/>'+
  box(31,rotate?207:29,356,174,'none',10,G,4)+
  label(556,66,'מבט על הקצה',27,C)+
  arrow(556,86,556,162,O,5,16)+
  '<g transform="translate(556 234) rotate('+r(q*90)+')">'+box(-63,-13,126,26,G,4)+'</g>'+
  label(556,348,rotate?'פחות כפיפה':'יותר כפיפה',28,G)
}
export function render(row,t){
 const s=row.scene
 if(['swing','pushing'].includes(s))return swing(s,t)
 if(['fifty','twice','period','sine','square','peaks','double','product'].includes(s))return waves(s,t)
 if(s==='parallel')return parallel(t)
 if(['other','decay','mixed','both'].includes(s))return components(s,t)
 if(['section','cube','area','rotate','compare'].includes(s))return shape(s,t)
 if(['weight','density','copper','elastic'].includes(s))return material(s,t)
 if(['points','ranges','edges','bounds','inband','moving','cross'].includes(s))return bands(s,t)
 if(['pair','shift','opposite','recheck','same'].includes(s))return neighbors(s,t)
 if(s==='checks')return four(t)
 if(s==='heat')return heat(t)
 if(['cabinet','anchors','safety','forces'].includes(s))return cubicle(s,t)
 if(s==='ruler'||s==='turn')return ruler(s,t)
 if(s==='return'||s==='normal')return circuit(s,t)
 return onSupports(s,t)
}
