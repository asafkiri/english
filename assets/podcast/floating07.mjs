// The same two loads and protective conductor stay in place through every cue.
// The capacitor represents distributed coupling to earth, not a fitted part.
const ink = '#142f49', line = '#164f9b', other = '#6852a5', earth = '#00705f'
const amber = '#a84707', danger = '#b9252b', faint = '#dae5ed', white = '#fff'
const wire = (d,c,w=5,more='') => `<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`
const rect = (x,y,w,h,c,r=10,s='none',sw=2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const text = (x,y,t,c=ink,z=24) => `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(t)?'rtl':'ltr'}" font-family="Arial,sans-serif" font-size="${z}" font-weight="700" fill="${c}">${t}</text>`
const arrow = (x,y,deg,c) => `<path transform="translate(${x} ${y}) rotate(${deg})" d="M-9 -9L6 0L-9 9Z" fill="${c}"/>`
// Supply rails run below the equipment. A white-backed hop means a
// crossing, while a solid dot marks an electrical connection.
const over = (x,dir) => 'H'+(x-dir*11)+'a11 11 0 0 '+(dir>0?1:0)+' '+(dir*22)+' 0'
const out = 'M89 205V198'+over(155,1)+over(242,1)+'H309'
const back = over(242,-1)+'H89V259'
const tracks = {
  work: out+'V115H381V266'+back,
  contact: out+'V167L272 146V79H242V316',
  // End the two segments at opposite plates. No particle crosses the dielectric.
  toPlate: 'M242 316H335V298',
  fromPlate: 'M335 284V266'+back,
  bridge: 'M242 316H640V79H607V146L570 167V266'+back
}
const labels = {
  supply: 'שני מכשירים מקבלים מתח מאותו מקור',
  work: 'זרם העבודה חוזר בהדק השני של המקור',
  source: 'אין חיבור ישיר מהדקי המקור לאדמה',
  pe: 'שתי המעטפות מחוברות להארקה',
  first: 'הבידוד נפגע במכשיר א׳',
  return: 'דרך הקיבול יכול לזרום זרם קטן',
  touch: 'המכשיר פועל למרות הפגיעה בבידוד',
  alarm: 'המשגוח מתריע על פגיעה בבידוד',
  monitor: 'הקו המקווקו האפור מסמן חיבור למדידה',
  medical: 'סף ההתרעה המזערי באתר רפואי',
  ignored: 'התקלה במכשיר א׳ עדיין קיימת',
  second: 'מוליך אחר נוגע במעטפת ב׳',
  loop: 'מוליך ההגנה מחבר בין שתי התקלות',
  trip: 'המבטח נפתח ומפסיק את זרם התקלה'
}

function appliance(x, name, live, fault, color) {
  const edge = fault ? color : '#667f96'
  let art = text(x,31,'מכשיר '+name, fault ? color : ink)
  // The load is above the supply. Insulated leads enter from below.
  art += rect(x-73,43,146,103,'#eef4f9',6,edge,6)
  for (const offset of [-36,36]) art += rect(x+offset-9,137,18,16,white,1)
  art += wire('M'+(x-36)+' 198V115',line)+wire('M'+(x+36)+' 266V115',other)
       + rect(x-52,86,104,39,ink,6)
  if (live) {
    art += wire(`M${x-41} 106h21l8 -11 10 22 9 -17 7 6h26`,'#75f8d2',4)
  } else {
    art += wire(`M${x-38} 106h76`,'#95acbe',3)
  }
  return art + text(x,74,'מעטפת '+name,fault?edge:ink,22)
}

function meter(alarm,off,focus) {
  const color = off ? ink : alarm ? amber : earth
  const bg = off ? '#edf1f4' : alarm ? '#fff0d7' : '#e6f7f1'
  let art = wire('M155 266V146M57 146V156H37V316','#627991',3,'stroke-dasharray="5 7"')
  art += text(124,31,'משגוח בידוד',ink,24)+rect(42,43,164,103,bg,13,color,focus?5:2)
  if (off) return art+text(124,104,'זינה נותקה',ink,23)
  art += wire('M73 86H175','#8ccbb6',12)+wire('M73 86H111','#e89356',12)
       + wire('M113 75V97',ink,3) + arrow(alarm?88:154,69,90,ink)
       + text(124,129,alarm?'התרעה':'תקין',color,25)
  return art
}

function faultPoint(x,y,n,c) {
  return `<g data-fault="${n}">`+dot(x,y,20,white)+dot(x,y,17,c)+text(x,y+8,n,white,23)+'</g>'
}

// Static arrows remain legible in a paused frame, print, and reduced motion.
export function floatingDiagram(step) {
  const open = step==='trip'
  const two = open || step==='second' || step==='loop'
  const fault = !['supply','work','source','pe'].includes(step)
  const color = two ? danger : amber
  const focus = ['monitor','alarm','medical','ignored'].includes(step)
  const weak = fault && !two && step!=='first'
  const high = two && !open
  let art = `<g data-it-step="${step}">`+rect(22,0,636,414,white)
  if (step==='source') art += rect(46,159,104,125,'#e6f0ff',13,line,3)
  if (step==='pe') art += rect(251,35,377,120,'#e1f6ef',13,earth,2)
  art += appliance(345,'א׳',!open,fault,color)+appliance(534,'ב׳',!open,two,color)
       + meter(fault,open,focus)
  const bond = 'M272 79H242V316H640V79H607M37 316H242'
  art += wire(bond,earth,9)+wire(bond,'#f7db52',3,'stroke-dasharray="12 10"')
       + wire('M242 316V332M221 332H263M227 340H257M234 348H250',earth,4)
       + text(322,347,'PE',earth,25)+text(492,347,'מוליך הגנה משותף',earth,23)
  for (const [x,y] of [[37,316],[242,316],[272,79],[607,79]]) art += dot(x,y,6,earth)
  art += text(94,182,'מקור צף',line,22)+text(192,182,open?'נותק':'מבטח',open?danger:ink,22)
       + dot(89,232,27,ink)+dot(89,232,22,white)+wire('M73 232q8 -21 16 0t16 0',line,4)
       + text(131,225,'L1',line,22)+text(131,254,'L2',other,22)
  // The supply arches across the measuring lead, PE and the other phase.
  const l1 = 'M89 205V198'+over(155,1)+'H172M212 198'+over(242,1)+over(381,1)+'H498'
  const l2 = 'M570 266'+over(242,-1)+'H212M172 266H89V259'
  art += wire(l1,white,14)+wire(l1,line)+wire(l2,white,14)+wire(l2,other)
  for (const [y,c] of [[198,line],[266,other]]) {
    art += wire(`M172 ${y}l40 ${open?25:0}`,open?danger:c)
         + dot(172,y,6,c)+dot(212,y,6,c)
  }
  art += wire(open?'M192 211V279':'M192 198V266','#859bb0',2,'stroke-dasharray="2 6"')
  for (const x of [309,498]) art += dot(x,198,6,line)
  for (const x of [155,381,570]) art += dot(x,266,6,other)
  if (step==='work' || step==='supply') {
    art += arrow(277,198,0,line)+arrow(302,266,180,other)
  }
  if (fault) art += wire('M309 167L272 146',color,6)
  if (two) art += wire('M570 167L607 146',color,6)
  if (weak) {
    // One equivalent capacitive return. The dashed IMD leads are sensing leads only.
    art += `<g data-return="capacitance">`+dot(335,266,6,other)+dot(335,316,6,earth)
         + wire('M335 266V284M335 298V316',other,4,'stroke-dasharray="6 5"')
         + wire('M315 284H355M315 298H355',other,5)
         + rect(367,275,80,32,'#f0eafa',8)+text(407,298,'קיבול',other,22)
         + arrow(287,316,0,other)+arrow(287,266,180,other)+'</g>'
  }
  if (high) {
    art += `<g data-return="metal">`+wire(tracks.contact,danger,6)+wire(tracks.bridge,danger,6)
         + arrow(445,316,0,danger)+arrow(640,231,-90,danger)+arrow(453,266,180,danger)+'</g>'
  }
  // Keep both crossings electrically separate even under the highlighted loop.
  for (const [y,c] of [[198,line],[266,other]]) {
    const hop = 'M253 '+y+'a11 11 0 0 0 -22 0'
    art += wire(hop,white,14)+wire('M262 '+y+'h-9a11 11 0 0 0 -22 0h-9',high?danger:c,high?6:5)
  }
  if (weak || high) art += arrow(277,198,0,color)+arrow(242,227,90,color)
  if (fault) art += faultPoint(272,146,1,color)
  if (two) art += faultPoint(607,146,2,color)
  if (step==='medical') {
    art += rect(36,358,608,49,'#fff0d7') + text(130,392,'50 kΩ',amber,31) + text(416,390,labels[step],ink,23)
  } else {
    art += rect(36,358,608,49,two?'#ffe8e4':fault?'#fff1da':'#e6f3f6')
         + text(340,390,labels[step],fault?color:ink,25)
  }
  return art+'</g>'
}

// One moving marker with a short tail. Its position is a pure function of
// audio time. Distinct subpaths allow a jump between the capacitor plates.
export function floatingMotion(step,layer,draw,halo) {
  if (step==='trip') return halo(192,211,danger,22)
  if (step==='source') return halo(89,232,line,30)
  if (step==='pe') {
    halo(272,79,earth,16)
    halo(607,79,earth,16,.65)
    return halo(242,335,earth,20,1.3)
  }
  if (step==='first') return halo(272,146,amber,24)
  const work = step==='supply' || step==='work'
  const two = step==='second' || step==='loop'
  if (two) {
    halo(607,146,danger,24)
    if (step==='loop') halo(450,316,danger,22,.65)
  } else if (!work) {
    if (step==='touch') halo(272,146,amber,24)
    else if (step==='return') halo(335,291,other,21,.6)
    else halo(88,86,amber,17)
  }
  const path = layer.ownerDocument.createElementNS(layer.namespaceURI,'path')
  path.setAttribute('d',work ? tracks.work : tracks.contact+(two ? tracks.bridge : tracks.toPlate+tracks.fromPlate))
  const length = path.getTotalLength()
  const duration = work ? 4 : two ? 3.4 : 4.6
  const markers = [4,6,9].map(r=>{
    const el = layer.ownerDocument.createElementNS(layer.namespaceURI,'circle')
    el.setAttribute('r',r)
    el.setAttribute('stroke',white)
    el.setAttribute('stroke-width',2)
    el.setAttribute('fill',work ? earth : two ? danger : amber)
    layer.append(el)
    return el
  })
  draw.push(seconds=>{
    const distance = (seconds%duration)/duration*length
    markers.forEach((el,i)=>{
      const d = distance-(2-i)*15
      const pt = path.getPointAtLength(Math.max(0,d))
      el.setAttribute('opacity',d<0 ? 0 : 1)
      el.setAttribute('cx',pt.x)
      el.setAttribute('cy',pt.y)
    })
  })
  // Keep the fault numbers readable while the marker passes.
  for (const label of layer.parentNode.querySelectorAll('[data-fault]')) layer.parentNode.append(label)
}

// Page 4 keeps the active state above the comparison, including on a backward seek.
export function floatingSheet(step) {
  let art = rect(0,0,680,962,white,0)+rect(0,0,680,9,earth,0)
  art += text(103,46,'04 / 24',earth,22)+text(458,46,'מערכות הספק ומתקני חשמל · שיעור 7',earth,19)
       + text(340,91,'זינה צפה ומשגוח בידוד',ink,33)
       + text(340,125,'המקור מבודד מהאדמה. מעטפות המתכת מגושרות ומוארקות.',ink,21)
       + '<g transform="translate(0 137)">'+floatingDiagram(step)+'</g>'
       + text(340,581,'תקלה ראשונה • הזרם מוגבל בדרך כלל על ידי הקיבול והבידוד.',amber,21)
       + text(340,610,'המשגוח מתריע ויש לתקן את הליקוי בהקדם.',ink,21)
       + text(340,645,'תקלה נוספת במופע אחר • לולאה דרך המעטפות מחייבת ניתוק.',danger,21)
  const table = [
    ['תנאי','סף ההתרעה'],
    ['הארקה מתחת ל־5 אוהם','סף כלשהו. עדיין נדרש משגוח.'],
    ['מעל 5 אוהם או ללא מדידה','(100 ± 15) Ω/V'],
    ['אתר רפואי לפי תקנה ייעודית','≥ 50 kΩ']
  ]
  table.forEach(([condition,limit],i)=>{
    const y=666+i*36
    art += rect(38,y,604,36,i===0?ink:i%2?'#eef4f9':'#fafcfd',0)
         + text(493,y+25,condition,i?ink:white,19)+text(191,y+25,limit,i?ink:white,19)
  })
  return art+text(340,838,'הסף באוהם לוולט מתייחס למתח מופע לאפס במתקן תלת־מופעי.',ink,18)
    + text(340,865,'בודקים את המשגוח בפרקי זמן סבירים ומתעדים את התוצאות.',ink,18)
    + wire('M38 884H642',faint,2)
    + text(340,910,'תקנות ההארקות · תקנה 6 בעמ׳ 120 · תקנות 50–52 בעמ׳ 141–142',earth,17)
    + text(340,938,'סף כללי לפי תקנה 51(ב) · אתרים רפואיים לפי תקנה 15(4) בעמ׳ 423',earth,17)
}
