import {C,S,B,G,O,V,A,P,PB,PG,PO,W,box,line,path,dot,arrow,label,dim,bar,support,flow,ramp,wave} from './ink.mjs'

const rnd = x => Math.round(x * 10) / 10
const sum = (values, fn) => values.map(fn).join('')
const fade = (k, art) => k <= 0 ? '' : k >= 1 ? art : '<g opacity="'+rnd(k)+'">'+art+'</g>'
const tag = (x,y,w,str,c=B,bg=PB,z=25) => box(x-w/2,y-32,w,46,bg,9)+label(x,y,str,z,c)
const ribbon = (str,c=G,bg=PG) => tag(360,371,650,str,c,bg,27)
const bolt = (x,y,r=1) => '<g transform="translate('+x+' '+y+') scale('+r+')">'+path('M12 -36L-25 6H-4L-12 35L26 -11H6Z',O,2,'#f29539')+'</g>'

function opening(s,t) {
  if (s==='intro'||s==='solid') {
    const solid=s==='solid', reveal=ramp(t,solid?0:2,3.5)
    const left=78, end=482, h=66, y=176
    let g=box(25,52,670,261,P,15)
    const points=[142,423]
    g+=sum(points,x=>support(x,y+h,1.04))
    g+=path('M78 176L157 112H561L482 176Z','#924425',2,'#f4b677')
    g+=bar(left,y,end-left,h)
    g+=path('M482 176L561 112V178L482 242Z','#8a411f',2,'#b95e2f')
    g+=sum(points,x=>dot(x+37,145,10,'#efe7d7',S,3)+line(x+31,147,x+43,143,S,2.8))
    g+=label(360,40,solid?'מבט על שטח החתך':'מוליך נחושת בלוח חשמל',29,C)
    if (solid) {
      const dx=rnd(62*reveal)
      g+=path('M482 176L561 112V178L482 242Z',B,3,PB)
      g+=line(561,112,561+dx,112,B,2,'5 5')+line(482,242,482+dx,242,B,2,'5 5')
      g+=path('M'+(482+dx)+' 176l79 -64v66l-79 64Z',G,3,PG)
      g+=label(522+dx,188,'A',28,G)
      g+=fade(ramp(t,5.3,1),flow('M93 208H460',t,B,8))
    } else {
      g+=fade(reveal,arrow(105,209,105+355*reveal,209,C,4,15))
      g+=fade(reveal,flow('M108 209H447',t,PB,5))
    }
    return g+ribbon(solid?'החתך הוא השטח הניצב לכיוון הזרם':'הפס נשען על מבודדים ומחלק זרם ליציאות')
  }
  const gap=s==='gap', loaded=s==='beam'||s==='bend'||s==='coupled'
  const p=ramp(t,gap?1.5:0,3.5)
  const xl=gap?rnd(118+96*p):104, xr=gap?rnd(602-96*p):616
  const tilt=loaded?rnd((s==='beam'?37:53)*ramp(t,s==='beam'?4.8:.85,1.75)*(t===60?1:.67+.33*wave(t,2.65))):0
  let g=label(360,46,gap?'הזזת התומכים משנה את המפתח':s==='beam'?'אותו פס כקורה גמישה':loaded?'כוח על הקטע שבין התמיכות':'זרם לאורך הפס, תמיכות מתחתיו',28,C)
  if(gap||!loaded) g+=dim(xl,xr,129,'המפתח',G)
  if(loaded){
    const amps=ramp(t,0,2.6)
    for(const x of [183,271,360,449,537]){
      const ext=4*(x-xl)*(xr-x)/(xr-xl)**2
      g+=arrow(x,80,x,rnd(80+(64+tilt*ext)*(.45+.55*amps)),O,4,14)
    }
    g+=line(xl,172,xr,172,S,2,'7 7')
  }
  const d='M63 172H'+xl+'Q360 '+(172+tilt*2)+' '+xr+' 172H657'
  g+=sum([xl,xr],x=>support(x,187,1.3))
  g+=path(d,'#984421',32)+path(d,'#da844b',28)
  if(!loaded||s==='coupled')g+=flow(d,t,B,7)
  if(gap)g+=arrow(106,299,xl+15,299,G,3)+arrow(614,299,xr-15,299,G,3)
  else if(loaded)g+=label(360,290,'כפיפה מוגדלת להמחשה',23,S)
  else g+=label(360,278,'מבודדים תומכים',25,G)
  return g+ribbon(gap?'אותה כמות נחושת, מרווח שונה':loaded?'הכוח עלול לכופף את הקטע החופשי':'הולכת זרם ועמידות מכנית',loaded?O:G,loaded?PO:PG)
}

const combTitles={
  conductor:'זרם מההזנה אל היציאות',comb:'מסרק הזנה משותף',row:'שלושה מפסקים אוטומטיים זעירים',
  teeth:'שן נחושת מחברת כל כניסה',parallel:'שלושה ענפים במקביל',thinner:'הזרם מתפצל בכל הסתעפות פעילה',
  follow:'מסמנים כל שן בנפרד',open:'פתיחת המפסק האמצעי',bypass:'הדרך לענף הבא עדיין שלמה',
  warm:'הקטע שמזין את כל הענפים הפעילים'
}
function comb(s,t) {
  const open=s==='open'||s==='bypass'||s==='warm'
  const opened=open?(s==='open'?ramp(t,1.3,1):1):0, off=opened>.04
  const split=s==='thinner'||s==='follow'||open
  const points=[179,368,557],step=s==='teeth'?2.4:s==='follow'?2.8:1.7
  const focus=Math.min(2,Math.floor(t/step))
  let g=label(360,48,combTitles[s],28,C)+bar(94,86,548,26)
  g+=arrow(26,99,94,99,B,5)+label(59,78,'הזנה',22,B)
  g+=sum(points,(x,i)=>{
    const end=i===0?98:points[i-1], final=i===2, middle=i===1
    const hot=s==='warm'&&i===0, width=split?(i===0?(off?8:11):(i===1&&!off?8:5)):5
    let v=''
    if(hot)v+=box(96,76,83,45,'none',7,O,4)
    v+=flow('M'+end+' 99H'+x,t,hot?O:B,width)
    const lit=(['row','teeth','follow','comb'].includes(s)&&i===focus)
      ||(s==='open'&&middle)||(s==='bypass'&&final)
    if(lit)v+=box(x-70,s==='row'?155:118,140,s==='row'?117:166,off&&middle?PO:PG,10)
    const down=!(off&&middle), wire=down?G:S
    v+=bar(x-9,110,18,57)+dot(x,99,6,B)
    v+=box(x-50,163,100,98,W,9,lit?G:S,lit?4:2)
    v+=line(x,167,x,184,C)+line(x,238,x,299,wire)
    v+=line(x,235,x-(middle?opened*30:0),185+(middle?opened*8:0),down?G:O,5)
    v+=dot(x,184,6,W,C)+dot(x,237,6,W,C)
    if(down){
      v+=flow('M'+x+' 112V175M'+x+' 248V298',t,G,5)
      v+=arrow(x,278,x,305,G,4,12)
    }else{
      v+=dot(x,183,4,O)
      v+=line(x-14,290,x+14,290,O,3)
    }
    return v+label(x,329,down?'יציאה מוזנת':'ענף מנותק',23,down?G:O)
  })
  if(s==='bypass')g+=arrow(329,67,448,67,G,4,13)
  const caption=off?'הענף האמצעי פתוח. הפס מעליו רציף.':split?'עובי הקו הכחול ממחיש את חלוקת הזרם':'מוצג צד ההזנה בלבד'
  return g+label(360,380,caption,24,S)
}

function phasors(t) {
  const r=ramp(t,1,4), ox=116,oy=274,dx=240,mag=191
  const ex=rnd(dx+ox+mag*Math.cos(1.06*r)),ey=rnd(oy-mag*Math.sin(1.06*r))
  return label(360,49,'הזווית בין הזרמים משפיעה על הסכום',28,C)
    +line(ox,oy,ox+dx+mag,oy,S,2,'5 5')
    +arrow(ox,oy,ox+dx,oy,B,5)+arrow(ox+dx,oy,ex,ey,V,5)
    +fade(ramp(t,1.5,2.5),arrow(ox,oy,ex,ey,G,5))
    +dot(ox,oy,6,C)+label(230,310,'זרם ראשון',24,B)
    +label(570,181,'זרם שני',24,V)+label(242,120,'סכום וקטורי',25,G)
    +ribbon('בחיבור גדלים בלבד מאבדים את זווית המופע')
}

function load(s,t) {
  if(s==='coincide'){
    let g=label(360,51,'בוחנים את זמני החפיפה',30,C)
    const l=140+487*ramp(t,.3,5.5)
    const rows=[[155,405,'מנוע',B],[280,583,'מיזוג',G],[325,520,'תאורה',V]]
    g+=box(325,85,80,218,PO,1)
    g+=sum(rows,([a,b,name,c],i)=>{
      const y=102+i*72
      return label(81,y+28,name,25,c)+box(140,y,516,37,P,7)+box(a,y,b-a,37,c,7)
        +dot(l,y+18,9,(l>=a&&l<=b)?W:S,c,2)
    })
    g+=line(325,78,325,298,O,3,'5 5')+line(405,78,405,298,O,3,'5 5')
    g+=arrow(140,305,656,305,C,2.5,10)+label(658,336,'זמן',23,S)
    return g+label(365,371,'בחלק מהזמן שלושתם פועלים יחד',25,O)
  }
  if(s==='rating'){
    let g=label(360,48,'מתאימים את הקריאה לתנאי הטבלה',27,C)
    g+=bar(67,106,138,122)+label(136,177,'A',37,C)
    g+=sum([0,1,2],i=>{const y=123+i*41,d='M222 '+y+'q29 -25 61 0t59 0';return path(d,PB,8)+flow(d,t,B,5)})
    g+=label(136,270,'שטח חתך',23,C)+label(283,270,'קירור',23,B)
    const k=t<4.8?0:t<6.7?1:2
    g+=sum(['חומר הפס','מידות החתך','תנאי הסביבה'],(v,i)=>box(388,89+72*i,290,63,i===k?PG:P,7,i===k?G:'none')+label(532,130+72*i,v,26,i===k?G:S))
    return g+ribbon('מוודאים שהזרם המותר מספיק לזרם התכנון')
  }
  const pts=[[96,281],[200,229],[290,126],[473,211],[562,272],[640,272]]
  const mean=pts.slice(0,-1).reduce((a,[x,y],i)=>a+(pts[i+1][0]-x)*y,0)/544
  const m=rnd(mean), q=ramp(t,.2,3.1), pos=rnd(96+544*q)
  const d=pts.slice(1).reduce((p,[x,y])=>p+'H'+x+'V'+y,'M96 281')
  const average=s!=='daily', hi=['morning','peak'].includes(s)
  const caption=hi?'הזרם בזמן עבודה מלאה גבוה מהממוצע':average?'הקו הכתום מציג ממוצע לאורך היממה':'הדרישה לזרם משתנה במהלך היום'
  let g=label(360,45,hi?'שעות העומס הגבוה':'עקומת עומס עקרונית',29,C)
  g+=path(d+'V310H96Z',PB,1,PB)+arrow(96,310,661,310,C,2.5)+arrow(96,310,96,88,C,2.5)
  g+=label(58,104,'זרם',24,C)+label(643,337,'זמן',22,S)
  if(hi)g+=box(290,126,183,s==='morning'?184*q:m-126,PO,0)
  g+=path(d,B,4)
  if(average)g+=line(97,m,s==='average'?pos:640,m,O,3.5,'9 5')
  if(hi){
    g+=label(382,107,'עומס ממושך',24,B)
    if(s==='peak')g+=arrow(385,129,385,129+q*(m-132),O,3,12,true)
  }else if(s==='daily'){
    const pt=pts.filter(([x,y])=>x<=pos).at(-1)
    g+=line(pos,pt[1],pos,310,B,2,'5 5')+dot(pos,pt[1],8,B)
  }
  return g+label(360,382,caption,26,hi?B:O)
}

// A single-line diagram. Both parallel feeders always end on the same two nodes.
function supply(s,t) {
  const dual=s==='endpoints'||s==='half'
  const q=ramp(t,.2,2.6), collapsing=s==='half'?ramp(t,.3,2):0
  const y=187, h=rnd(61*(1-collapsing)), a=217,b=513
  let g=label(100,58,'שנאי',27,C)+label(594,58,'לוח מרוחק',27,C)
  g+=dot(83,y,34,W,C,3)+dot(121,y,34,'none',C,3)
  g+=bar(563,102,22,170)
  if(s==='surge')g+=fade(q,dot(650,y,44,PO))
  const pre=s==='transition'&&t<3
  const main='M155 187H217M513 187H'+(pre?565:648)
  g+=path(main,C,4)
  const pipes=[-1,1].map(step=>'M217 187V'+(y+step*h)+'H513V187')
  const widths=s==='surge'?rnd(4+q*5):7
  const pipeColor=dual?G:C
  for(const d of pipes)g+=path(d,pipeColor,4)+flow(d,t,dual?V:B,widths-2)
  if(s==='transition'){
    g+=flow('M155 187H217M513 187H562',t,B,4)+fade(ramp(t,3,1),flow('M586 187H636',t,O,5))
    g+=fade(ramp(t,3,1),bolt(652,y))
  } else {
    g+=flow(main,t,s==='surge'?O:B,widths)+bolt(652,y)
  }
  if(dual){
    g+=label(365,95,collapsing===1?'עכבה שקולה':'שני כבלים זהים',26,G)
    if(collapsing===0)g+=label(365,158,'Z',24,S)+label(365,237,'Z',24,S)
    else if(collapsing===1)g+=tag(365,151,135,'Z / 2',G,PG,27)
    for(const x of [a,b])g+=dot(x,y,14+4*wave(t,3),W,G,3)+dot(x,y,7,G)
    g+=dim(a,b,304,'הקטע המקבילי',G)
  }else{
    g+=dot(a,y,6,C)+dot(b,y,6,C)
    if(s==='impedance')g+=tag(363,197,191,'Zₖ   [Ω]',V,PB,29)
    else if(s==='surge')g+=arrow(a+20,y,b-255+195*q,y,O,5)
    else g+=label(365,197,'שני נתיבים',26,B)
    if(s==='route'||s==='impedance'){
      const k=s==='route'?ramp(t,.5,4.7):1
      g+=arrow(75,306,115+537*k,306,V,4)
    }
    if(!pre)g+=label(650,255,'קצר',23,O)
  }
  const message={
    transition:t<3?'בשגרה הלוח מזין את הצרכנים':'בזמן קצר הזרם מזנק',
    fault:'מתחילים בנקודה שבה מתרחשת התקלה',
    surge:'עכבת מסלול הקצר מגבילה את הזרם',
    route:'מסמנים את כל הדרך עד לנקודת התקלה',
    impedance:'העכבה כוללת התנגדות והיגב',
    endpoints:'הכבלים מחוברים בין אותם שני צמתים',
    half:'רק עכבת שני הכבלים מוחלפת בעכבה שקולה'
  }
  return g+ribbon(message[s])
}

function current(s,t) {
  const q=ramp(t,.3,3.4), max=s==='maximum'||s==='once', inverse=s==='inverse'
  const phase=s==='voltage', increases=s==='maximum'?ramp(t,6.9,1.6):s==='once'?1:0
  if (phase) {
    let g=label(360,47,'מודדים מתח שלוב בין שני מופעים',28,C)
    const k=ramp(t,2.8,2.9)
    for(let i=0;i<3;i++){
      const y=100+i*97
      g+=label(75,y+10,'L'+(i+1),28,i===2?S:B)+bar(117,y-8,525,16)
    }
    g+=fade(k,arrow(398,105,398,192,B,4,14,true)+tag(510,159,153,'Uₙ   [V]',B,PB,29))
    g+=dot(398,100,7,B)+dot(398,197,7,B)
    return g+ribbon('המתח השלוב הנקוב מופיע במונה')
  }
  let g=label(360,49,max?'אותה עכבה, שני חישובי זרם':'עכבת המסלול וגודל זרם הקצר',27,C)
  if(max){
    g+=label(180,109,'מתח נקוב',25,B)+label(528,109,'חישוב מרבי',25,O)
    for(let i=0;i<2;i++){
      const x=180+348*i,y=286-(i===1?138.6:126)
      g+=box(x-89,y,178,286-y,i?PO:PB,7)
      g+=line(x-89,y,x+89,y,i?O:B,4)
      if(i&&s==='once')g+=fade(ramp(t,.2,1.1),line(x-58,240,x-13,240,O,4))
      g+=label(x,228,i?(increases>.5?'1.1 × Uₙ':'?'):'Uₙ',28,i?O:B)
      g+=label(x,321,i?'Iₖₘₐₓ':'Iₖ₃ₚₕ',27,C)
    }
    g+=line(50,286,668,286,S,2)
    if(increases>0)g+=fade(increases,line(274,160,441,160,B,1.8,'5 5')+arrow(368,152,427,152,O,3,10))
    return g+ribbon(increases===1?'מקדם המתח מוכפל פעם אחת בלבד':'מבחינים בין הערך הנקוב לחישוב המרבי')
  }
  const z=inverse?1+q:1
  g+=label(614,120,'עכבה',26,V)+label(614,228,'זרם',26,B)
  g+=box(94,86,425,45,P,6)+box(94,86,210*z,45,V,6)
  g+=box(94,194,425,45,P,6)+box(94,194,420/z,45,B,6)
  g+=label(192,118,'Zₖ   [Ω]',25,W)+label(192,226,'Iₖ   [A]',25,W)
  g+=fade(inverse?1:ramp(t,1.2,2),tag(360,300,370,'המתח נשאר קבוע',C,P,25))
  return g+ribbon(inverse?'עכבה גדולה יותר, זרם צפוי קטן יותר':'גודל העכבה באוהם מופיע במכנה')
}

function heated(s,t) {
  const q=ramp(t,.3,3.1)
  if(['height','width','area','numerator'].includes(s)){
    const up=s==='height'?ramp(t,1,4):1
    const wide=s==='width'?ramp(t,.2,2.7):1
    const shade=s==='area'?ramp(t,.05,3.6):s==='numerator'?1:.07
    const top=rnd(276-176*up)
    let g=label(360,43,'ריבוע הזרם לאורך זמן התקלה',28,C)
    g+=arrow(111,276,675,276,C,2.5)+arrow(111,276,111,66,C,2.5)
    g+=box(114,top,403*shade,276-top,PO,0)
    g+=line(112,top,517,top,O,4)+line(517,top,517,276,O,4)
    g+=line(517,277,517,306,O,2,'4 5')+label(517,83,'ניתוק',24,O)
    g+=arrow(81,276,81,top,O,3,11,true)+label(44,195,'Iₖ²',24,O)
    g+=dim(112,112+405*wide,311,'t',B)+label(642,306,'זמן',23,C)
    if(s==='area'||s==='numerator'){
      g+=fade(ramp(t,.7,1.4),label(314,198,'Iₖ² · t',35,O))
      if(s==='numerator')g+=arrow(314,222,314,229+q*35,O,3,11)
    }
    return g+ribbon(s==='height'?'גובה המלבן מייצג את ריבוע הזרם היעיל':s==='width'?'הרוחב נמדד בשניות':s==='area'?'השטח מייצג את הולם החום':'מכפלת הגובה והזמן נכנסת למונה',O,PO)
  }
  if(s==='hotbar'||s==='square'||s==='soften'){
    const intensity=s==='square'?q:s==='hotbar'?ramp(t,3,5):1
    let g=label(360,47,'מעבר זרם גדול דרך הפס',29,C)
    g+=bar(75,196,571,45)+fade(intensity*.75,box(76,198,569,41,'#e96730',3))
    g+=support(120,241)+support(603,241)
    g+=flow('M78 218H636',t,B,5+5*intensity,70)
    for(let i=0;i<7;i++){
      const x=168+i*65, shift=rnd(3+9*(t===60?.5:wave(t+i*.44,2.8)))
      const z=.55+.45*intensity
      g+=fade(z,path('M'+x+' 173q-'+shift+' -17 0 -32t0 -32',O,2+3*intensity))
    }
    return g+ribbon(s==='soften'?'חימום יתר עלול לפגוע בחוזק המכני':s==='square'?'קצב יצירת החום גדל עם ריבוע הזרם':'החום מצטבר עד לניתוק',O,PO)
  }
  let g=''
  if(s==='amperes'){
    g+=label(360,56,'ממירים את הזרם לפני ההעלאה בריבוע',28,C)
    g+=tag(141,172,199,'kA',V,PB,29)+tag(580,172,196,'A',G,PG,29)
    g+=label(360,131,'× 1000',26,B)+arrow(251,162,275+194*q,162,B,4,13)
    g+=fade(ramp(t,1.8,2.5),bar(85,265,550,24)+flow('M90 277H630',t,B,5))
    return g+ribbon('אותו זרם פיזיקלי, יחידת מידה שונה')
  }
  if(['material','conditions','copper'].includes(s)){
    g+=label(360,47,'בחירת המקדם התרמי',27,C)
    g+=bar(54,118,200,92)+label(154,171,'נחושת',26,C)
    g+=label(154,270,'חומר הפס',24,S)
    g+=arrow(279,164,314+73*q,164,V,4,12)
    g+=box(410,91,260,155,s==='copper'?PO:PG,12)
    g+=label(540,139,s==='copper'?'דגש הכיתה':'מקדם תרמי',25,S)
    g+=label(540,206,s==='copper'?'k = 155':'k',34,s==='copper'?O:G)
    g+=label(540,289,'תנאי הטמפרטורה',23,V)
    g+=fade(ramp(t,.3,2.1),arrow(450,256,450,219,V,3,10)+arrow(632,256,632,219,V,3,10))
    return g+ribbon(s==='material'?'במכנה מופיע ריבוע המקדם':'משתמשים בנתון המתאים לחומר ולתנאים')
  }
  const a=rnd(74*q)
  g+=label(360,48,'שטח חתך הפס',29,C)
  g+=path('M102 159H378L471 101H195Z','#8c442a',2,'#f4b878')+bar(102,159,276,103)
  g+=path('M378 159L471 101V204L378 262Z',A,2,'#a75534')
  g+=line(378,159,378+a,159,G,2,'4 4')+line(471,101,471+a,101,G,2,'4 4')
  g+=path('M'+(378+a)+' 159l93 -58v103l-93 58Z',G,3,PG)
  g+=label(424+a,191,'A',30,G)
  g+=label(472,313,'A   [mm²]',27,G)
  return g+ribbon(s==='units'?'זמן בשניות, שטח במילימטרים רבועים':'שטח החתך הוא השטח הניצב לכיוון הזרם')
}

function views(s,t) {
  const q=ramp(t,.2,3.4)
  if(s==='mechanics'){
    let g=label(360,47,'מבדיקת החום לבדיקת הכוח',29,C)
    for(let i=0;i<2;i++){
      const y=i?269:110
      g+=bar(91,y,539,25)+flow('M96 '+(i?281:123)+'H625',t,B,6)+arrow(132,y+12,192,y+12,C,3,13)
      g+=fade(ramp(t,1,4),sum([155,290,425,560],x=>arrow(x,i?265:142,x,i?255-42*q:152+42*q,O,4,13)))
    }
    return g+ribbon('בין פסים נושאי זרם פועל כוח מגנטי')
  }
  const both=s==='compare'||s==='views', side=s==='side'||s==='span'
  let g=''
  if(!side){
    const y=both?136:207
    g+=label(360,46,'מבט על הקצוות של שלושה פסים',28,C)
    for(const [i,x] of [160,360,560].entries()){
      g+=bar(x-15,y-(both?36:61),30,both?72:122)
      g+=fade(ramp(t,i*.55,1.3),line(x,y-(both?48:96),x,y+(both?49:77),C,2,'5 4')+dot(x,y,5,C))
      if(!both)g+=label(x,320,'L'+(i+1),26,C)
    }
    if(s==='centres'||both){
      for(const x of [160,360])g+=fade(ramp(t,x===160?1:2.3,1),dim(x,x+200,both?96:111,'d',B))
    }
    if(!both)g+=ribbon(s==='centres'?'המרחק נמדד בין קווי המרכז של הפסים':'מזהים את המרכז של כל חתך',B,PB)
  }
  if(side||both){
    const y=both?237:186
    if(!both)g+=label(360,48,'מבט מהצד לאורך פס אחד',28,C)
    g+=bar(79,y,562,24)
    for(const [i,x] of [130,360,590].entries()){
      g+=fade(both||s==='span'?1:ramp(t,.45+i*.65,1.35),support(x,y+24)+dot(x,y+12,5,C))
      if(i<2&&(s==='span'||both)){
        g+=fade(ramp(t,(both?2.1:.5)+i*1.3,1),dim(x,x+230,y-15,'ℓ',G))
      }
    }
    if(!both)g+=label(360,322,'מבודדים תומכים',25,S)
    g+=ribbon(both?'לרוחב בין הפסים ולאורך בין התומכים':'מודדים בין שתי תמיכות סמוכות')
  }
  return g
}

export function render(row,t) {
  const s=row.scene
  if(s==='phasors')return phasors(t)
  if(s in combTitles)return comb(s,t)
  if(['intro','solid','bend','gap','both','beam','coupled','pair'].includes(s))return opening(s,t)
  if(['daily','average','morning','peak','coincide','rating'].includes(s))return load(s,t)
  if(['transition','fault','surge','route','impedance','endpoints','half'].includes(s))return supply(s,t)
  if(['voltage','denominator','inverse','maximum','once'].includes(s))return current(s,t)
  if(row.page===4)return heated(s,t)
  return views(s,t)
}
