// The same two loads and protective conductor stay in place through every cue.
// The capacitor represents distributed coupling to earth, not a fitted part.
const ink = '#142f49', line = '#164f9b', other = '#6852a5', earth = '#00705f'
const amber = '#a84707', danger = '#b9252b', faint = '#dae5ed', white = '#fff'
const wire = (d,c,w=5,more='') => `<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`
const rect = (x,y,w,h,c,r=10,s='none',sw=2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const text = (x,y,t,c=ink,z=24) => `<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(t)?'rtl':'ltr'}" font-family="Arial,sans-serif" font-size="${z}" font-weight="700" fill="${c}">${t}</text>`
const arrow = (x,y,deg,c) => `<path transform="translate(${x} ${y}) rotate(${deg})" d="M-9 -9L6 0L-9 9Z" fill="${c}"/>`
// Hops keep L2 continuous at crossings with L1. Every return uses the
// same geometry, so the animated line cannot create a false junction.
const crossA = 'H331a12 12 0 0 0 -24 0'
const crossB = 'H528a12 12 0 0 0 -24 0'
const tracks = {
  work: 'M76 76V62H319V215H391V141'+crossA+'H76V127',
  contact: 'M76 76V62H319V162L282 185V288H355V316',
  // End the two segments at opposite plates. No particle crosses the dielectric.
  toPlate: 'M355 316H220V246',
  fromPlate: 'M220 230V141H76V127',
  bridge: 'M355 316H552V288H625V185L588 162V141'+crossB+crossA+'H76V127'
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
  let art = text(x,33,'מכשיר '+name, fault ? color : ink)
  // The outline is the metal enclosure. White sleeves isolate its two inlet wires.
  art += rect(x-73,185,146,103,'#eef4f9',6,edge,6)
  for (const offset of [-36,36]) art += rect(x+offset-9,179,18,15,white,1)
  const left = x-36, right = x+36
  art += wire('M'+left+' 62V215',line)
       + wire('M'+right+' 141V215',other)+dot(left,62,6,line)+dot(right,141,6,other)
  art += rect(x-52,206,104,39,ink,6)
  if (live) {
    art += wire(`M${x-41} 226h21l8 -11 10 22 9 -17 7 6h26`,'#75f8d2',4)
  } else {
    art += wire(`M${x-38} 226h76`,'#95acbe',3)
  }
  return art + text(x,274,'מעטפת '+name,fault?edge:ink,22)
}

function meter(alarm,off,focus) {
  const color = off ? ink : alarm ? amber : earth
  const bg = off ? '#edf1f4' : alarm ? '#fff0d7' : '#e6f7f1'
  let art = wire('M115 141V185M115 288V316','#627991',3,'stroke-dasharray="5 7"')+dot(115,141,5,other)
  art += rect(39,185,152,103,bg,13,color,focus?5:2)
  art += text(115,214,'משגוח',ink,24)
  if (off) return art+text(115,264,'זינה נותקה',ink,21)
  art += wire('M76 241H154','#8ccbb6',10)+wire('M76 241H105','#e89356',10)
       + wire('M107 232V250',ink,3) + arrow(alarm?87:141,228,90,ink)
       + text(115,277,alarm?'התרעה':'תקין',color,23)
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
  if (step==='source') art += rect(32,7,116,157,'#e6f0ff',17,line,3)
  if (step==='pe') art += rect(257,172,383,154,'#e1f6ef',13,earth,2)
  art += text(89,33,'מקור צף',line,23)+text(197,33,open?'נותק':'מבטח',open?danger:ink,22)
  art += wire('M76 76V62H174M220 62H516',line)+wire('M76 127V141H174M588 141'+crossB+crossA+'H220',other)
  art += dot(76,101.5,27,ink)+dot(76,101.5,22,white)+wire('M60 102q8 -21 16 0t16 0',line,4)
       + text(129,93,'L1',line,24)+text(129,128,'L2',other,24)
  for (const [y,c] of [[62,line],[141,other]]) {
    art += wire(`M174 ${y}l46 ${open?29:0}`,open?danger:c)
         + dot(174,y,6,c)+dot(220,y,6,c)
  }
  art += wire(open?'M197 77V155':'M197 62V141','#859bb0',2,'stroke-dasharray="2 6"')
  art += appliance(355,'א׳',!open,fault,color)+appliance(552,'ב׳',!open,two,color)
  // Redraw the overpasses above the vertical leads and below all flow markers.
  for (const x of [319,516]) {
    const hop = 'M'+(x+12)+' 141a12 12 0 0 0 -24 0'
    art += wire(hop,white,14) + wire('M'+(x+21)+' 141h-9a12 12 0 0 0 -24 0h-9',other)
  }
  const bond = 'M115 316H552V288M355 288V316'
  art += wire(bond,earth,9)+wire(bond,'#f7db52',3,'stroke-dasharray="12 10"')
       + wire('M155 316V333M134 333H176M140 341H170M147 349H163',earth,4)
       + text(292,348,'PE',earth,25)+text(463,348,'מוליך הגנה משותף',earth,23)
  for (const x of [115,155,355,552]) art += dot(x,316,6,earth)
  art += meter(fault,open,focus)
  if (step==='work' || step==='supply') {
    art += arrow(269,62,0,line)+arrow(261,141,180,other)
  }
  if (fault) art += wire('M319 162L282 185',color,6)
  if (two) art += wire('M588 162L625 185',color,6)
  if (weak) {
    // One equivalent capacitive return. The dashed IMD leads are sensing leads only.
    art += `<g data-return="capacitance">` + dot(220,141,6,other)
         + wire('M220 141V230M220 246V316',other,4,'stroke-dasharray="7 7"')
         + wire('M199 230H241M199 246H241',other,5)
         + '<g data-cap-label="">'+rect(194,259,72,32,'#f0eafa',8)+text(230,282,'קיבול',other,21)+'</g>'
         + arrow(220,202,-90,other)+arrow(153,141,180,other)+arrow(264,316,180,other)+'</g>'
  }
  if (high) {
    art += `<g data-return="metal">`+wire(tracks.contact,danger,6)
         + wire('M331 141a12 12 0 0 0 -24 0',white,15)+wire(tracks.bridge,danger,6)
         + arrow(445,316,0,danger)+arrow(625,241,-90,danger)+arrow(454,141,180,danger)+'</g>'
  }
  if (weak || high) art += arrow(264,62,0,color)+arrow(282,245,90,color)
  if (fault) art += faultPoint(282,185,1,color)
  if (two) art += faultPoint(625,185,2,color)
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
  if (step==='trip') return halo(197,77,danger,22)
  if (step==='source') return halo(76,102,line,30)
  if (step==='pe') {
    halo(355,288,earth,16)
    halo(552,288,earth,16,.65)
    return halo(155,335,earth,20,1.3)
  }
  if (step==='first') return halo(282,185,amber,24)
  const work = step==='supply' || step==='work'
  const two = step==='second' || step==='loop'
  if (two) {
    halo(625,185,danger,24)
    if (step==='loop') halo(450,316,danger,22,.65)
  } else if (!work) {
    if (step==='touch') halo(282,185,amber,24)
    else if (step==='return') halo(220,238,other,21,.6)
    else halo(87,241,amber,17)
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
  // Keep the fault numbers and caption readable while the marker passes.
  for (const label of layer.parentNode.querySelectorAll('[data-fault],[data-cap-label]')) layer.parentNode.append(label)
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
