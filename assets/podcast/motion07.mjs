// Use the artwork's 680-unit coordinate system. All phases come from media time,
// so a paused frame can be reproduced exactly, including after a backward seek.
const frames = new WeakMap()
const blue = '#116ec7', green = '#00836f', red = '#d24c1b', purple = '#7852af'
const ramp = t => Math.min(1, Math.max(0, t))
const set = (el, name, value) => el.setAttribute(name, String(value))

function build(page, row) {
  const {p,t:start,y,h,mode,step} = row
  if (mode) page.innerHTML = detail(row)
  const layer = page.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'g')
  set(layer, 'pointer-events', 'none')
  set(layer, 'aria-hidden', 'true')
  page.append(layer)
  const draw = [], rest = []
  const visible = ordinate => y < ordinate && ordinate < y + h
  function element(tag, attrs) {
    const el = layer.ownerDocument.createElementNS(layer.namespaceURI, tag)
    for (const [key, val] of Object.entries(attrs)) set(el, key, val)
    layer.append(el)
    return el
  }
  function halo(cx, cy, color = red, r = 12, delay = 0) {
    const ring = element('circle', { cx, cy, fill: 'none', stroke: color, 'stroke-width': 3 })
    draw.push(s => {
      const phase = (s - delay) / 2.4 % 1
      set(ring, 'r', r * (.65 + .75 * phase))
      set(ring, 'opacity', s < delay ? 0 : .88 * (1 - phase))
    })
  }
  // Dots trace the indicated reference direction along a conductor, never across an open contact.
  function flow(d, color, delay = 0, gap = 83, stop = Infinity) {
    const line = element('path', { d, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': '1 ' + (gap - 1) })
    const back = line.cloneNode()
    layer.insertBefore(back, line)
    set(back, 'stroke', 'white')
    set(back, 'stroke-width', 11)
    set(line, 'stroke', color)
    set(line, 'stroke-width', 7.5)
    draw.push(s => {
      for (const node of [back, line]) {
        set(node, 'opacity', ramp((s - delay) * 3) * ramp((stop - s) * 3))
        set(node, 'stroke-dashoffset', -(s - delay) * 77 % gap)
      }
    })
  }
  // Build vectors in order over the original thin arrows. Leave the resulting triangle visible.
  function vector(x, y, u, v, stroke, delay = 0, duration = 1.2) {
    const segment = element('line', { x1: x, y1: y, stroke, 'stroke-linecap': 'round', 'stroke-width': 5 })
    const tip = element('circle', { r: 6, fill: stroke, stroke: 'white', 'stroke-width': 2 })
    draw.push(s => {
      const k = ramp((s - delay) / duration)
      const a = x + (u - x) * k, b = y + (v - y) * k
      set(segment, 'x2', a)
      set(segment, 'y2', b)
      set(segment, 'opacity', k ? .8 : 0)
      set(tip, 'cx', a)
      set(tip, 'cy', b)
      set(tip, 'opacity', k > 0 && k < 1 ? 1 : 0)
    })
  }
  function sum(points, delay = 0) {
    for (let i = 0; i < 3; i++) vector(...points[i], ...points[i + 1], [blue, green, purple][i], delay + 1.15 * i, 1.1)
    const [x, y] = points[0], [u, v] = points[3]
    if (x === u && y === v) halo(x, y, green, 12, delay + 3.3)
    else vector(x, y, u, v, red, delay + 3.4)
  }
  if(mode==='geometry'){
    if(step===0)halo(198,191,blue)
    if(step>=1 && step<=3)vector(198,191,...[[198,51,blue],[77,261,green],[319,261,purple]][step-1])
    if(step===4)halo(198,191,purple,44)
    if(step===5 || step===6)vector(77,261,198,51,red)
    if(step===7)vector(125,69,555,69,red)
    if(step===8)vector(340,193,340,69,ink)
    if(step===9)halo(340,193,purple,64)
    if(step>=10){vector(340,193,555,69,blue);vector(340,69,555,69,red,1.2)}
  } else if(mode){
    const work=mode==='normal'||step==='bridge'||mode==='rcd'
    if(step==='neutral'){
      halo(181,222,red,22)
      halo(546,134,red,15,1.5)
    }else if(step==='open'){
      halo(190,222,red,25)
      halo(546,253,red,22,1.4)
    }else{
      flow(work?'M103 140V108H546V134':'M103 140V108H511V80H487V253H546',red)
      if(work)flow('M546 200V222H103V192',blue,.35)
      if(mode==='tt')flow('M546 253V347H103V222',green,.55)
      if(mode==='pen')flow(step==='bridge'?'M413 222V289H294V222H103':'M546 253V289H294V222H103',green,.55)
      if(mode==='tns'||step==='leak')flow('M546 253V289H103V222',green,.55)
      if(step==='leak')flow('M511 108V80H487V253H546',red,0,120)
      const location=({L:[199,108,red],N:[373,222,blue],PE:[546,253,green],contact:[511,80,red],local:[546,347,green],return:[103,347,green],pen:[189,222,green],split:[294,222,green],bridge:[413,256,red],ring:[264,165,blue,53],leak:[264,165,red,53]})[step]
      if(location)halo(...location)
    }
  } else if (p === 2 && visible(228)) {
    flow('M102 228H527V205H597Q605 205 605 213V307Q605 315 597 315H552', red)
    flow('M552 315V412H102V292', green, .65)
    halo(527, 210)
  } else if (p === 3 && visible(439)) {
    flow('M88 439H561V451', red)
    flow('M561 491V503H88', blue)
    if (start === 89.9) halo(145, 503, blue, 12, 9.9)
    if (start > 100) halo(561, 526, green)
  } else if (p === 3 && visible(226)) {
    halo(266, 290, blue)
    halo(266, 347, green, 12, .6)
    flow('M561 278V290H88', blue)
    flow('M88 226H561V238', red)
  } else if (p === 4 && visible(228)) {
    if (start < 277) {
      // Restore the second fault only in the cue about the two-fault path.
      const part = [...page.children]
      const a = part.findIndex(e => e.textContent === 'תקלה נוספת')
      if (a > 0) rest.push(...part.slice(a, a + 8))
      if (start > 250) halo(343, 300)
      halo(176, 339, red, 30, .6)
    } else {
      flow('M90 228H343V306H295V364H343V391H536V364H584V306H536V271H90', red, .6)
      halo(536, 300)
    }
  } else if (p === 5 && visible(232)) {
    // The transformer transfers energy by magnetic coupling, with isolated windings.
    flow('M93 232H193M193 296H93', blue)
    flow('M231 232H546V243M546 285V296H500V270H318V296H231', green, .5)
    halo(212, 264, purple, 26)
  } else if (p === 5 && visible(443)) {
    flow('M231 443H361V512L404 520L455 481H373M349 481H318V507H231', red)
    halo(361, 443)
    halo(455, 481, red, 12, .5)
  } else if (p === 6 && visible(276)) {
    flow('M130 212H559V246L585 268V295L571 323V337H176', red)
    flow('M455 276H130', purple, .9)
    for (let i = 0; i < 4; i++) halo(455 - i * 93, 306, purple, 16, .5 + .4 * i)
  } else if (p === 7 && visible(234)) {
    flow('M142 234H309M309 298H142', blue)
    flow('M347 234H534V245M534 287V298H347', green, .3)
  } else if (p === 7 && visible(536)) {
    for (const [x, w, color, delay] of [[86, 60, blue, 0], [62, 108, green, 1.4]]) {
      const edge = element('rect', { x, y: 536 - w / 2, width: w, height: w, stroke: color, fill: 'none', 'stroke-width': 6 })
      draw.push(s => set(edge, 'stroke-dasharray', (4 * w * ramp((s - delay) / 1.3)) + ' 500'))
    }
  } else if (p === 8 && visible(268)) {
    const leak = start < 300 || start >= 382
    flow('M100 268H551V282', red)
    flow('M551 328V342H100', blue, 0, leak ? 105 : 83)
    if (leak) {
      flow('M551 268H592V437H100V342', green, .35, 165)
      halo(373, 304, red, 22, .7)
    } else {
      const route = page.querySelector('path[d^="M511 88H552"]')
      if (route) rest.push(...[...route.parentNode.children].slice([...route.parentNode.children].indexOf(route)))
    }
  } else if (p === 9 && visible(549)) {
    const waves = [...page.querySelectorAll('path')].filter(e => e.getAttribute('d')?.startsWith('M61 ') && e.getAttribute('d').length > 100)
    waves.forEach((wave, i) => {
      const dot = element('circle', { r: 6, stroke: 'white', 'stroke-width': 2, fill: wave.getAttribute('stroke') })
      const points = [...wave.getAttribute('d').matchAll(/[ML]([\d.]+) ([\d.]+)/g)]
      draw.push(s => {
        const [, x, y] = points[Math.floor((s / 2.4 % 1) * points.length)]
        set(dot, 'cx', x)
        set(dot, 'cy', y)
        set(dot, 'opacity', (i < 2) === (start < 415) ? 1 : .25)
      })
    })
  } else if (p === 10 && visible(325)) {
    const cut = start > 425 ? 3.8 : Infinity
    flow('M340 295V325H179V359M179 412V437', green)
    flow('M340 295V325H504V359M504 412V437', red, 0, 83, cut)
    flow('M546 446H628V311H465V220H374', red, .35, 80, cut)
    if (cut < Infinity) {
      const gap = element('path', { d: 'M504 415V432', stroke: '#f1f6fa', 'stroke-width': 10 })
      draw.push(s => set(gap, 'opacity', s >= cut ? 1 : 0))
      halo(179, 437, green, 12, cut)
    }
  } else if (p === 11 && visible(409)) {
    for (const [i, width] of [318, 159, 42.4].entries()) {
      const bar = element('rect', { x: 70, y: 399 + i * 43, height: 20, fill: '#fff', opacity: .81 })
      draw.push(s => {
        const left = width * (1 - ramp(s / 2.5))
        set(bar, 'x', 70 + width - left)
        set(bar, 'width', left)
      })
    }
  } else if (p === 13 && visible(329)) {
    for (const [i, point] of [[315, 329], [129, 436.39], [129, 221.61]].entries())
      vector(191, 329, ...point, [blue, green, purple][i], start > 500 ? [4.3, 6.5, 8.6][i] : 1.6 * i)
  } else if (p === 14 && visible(360)) {
    if (step==='R') halo(185,360,blue,18)
    if (step==='X') halo(260,310,red,18)
    if (step==='Z') halo(177,297,green,18)
    vector(94, 360, 260, 360, blue, 0)
    vector(260, 360, 260, 233, red, 1.1)
    vector(94, 360, 260, 233, green, 2.2)
  } else if (p === 15) {
    if (start > 75) sum([[94, 282], [277, 282], [185.5, 440.48], [94, 282]])
    if (start < 564) sum([[401, 282], [584, 282], [511, 408.44], [471.5, 340.02]])
  } else if (p === 16 && visible(308)) {
    vector(115, 308, 277, 396, blue)
    vector(277, 396, 277, 220, purple, 5.5, 2)
    vector(115, 308, 277, 220, green, 7.5)
  } else if (p === 17) {
    sum([[73, 357], [204.2, 332.4], [258.32, 307.8], [298.5, 357]])
    sum([[390, 281], [550, 311], [491, 353.16], [414.56, 340.72]], start < 600 ? 3 : 0)
  } else if (p === 18) {
    if (visible(289)) {
      halo(264, 284)
      flow('M108 245H394M463 245H546V379H108', blue)
      flow('M108 333H394M463 333H546', purple)
    }
    if (visible(671)) {
      halo(264, 666)
      flow('M108 537H394M463 537H546V625', blue)
      flow('M546 581H463M394 581H108', green)
      flow('M546 625H463M394 625H108', purple)
    }
  } else if (p === 19 && visible(551)) {
    vector(113, 551, 266, 469, red)
    vector(266, 469, 540, 551, green, 1.2)
    vector(113, 551, 540, 551, blue, 2.4)
  } else if (p === 21 && visible(354)) {
    for (const [i, point] of [[493, 239], [426, 354], [560, 354]].entries()) {
      halo(...point, green, 12, .25 * i)
      halo(...[[187, 239], [120, 354], [254, 354]][i], blue, 12, 2.1 + .25 * i)
    }
    halo(187, 316, blue, 10, 2.1)
  } else if (p === 22 && visible(320)) {
    const delay = start === 770.6 ? 5.7 : 0
    flow('M86 259H446M536 259H596V381', blue, 0, 63)
    flow('M596 320H536M446 320H86', green, delay, 126)
    flow('M596 381H536M446 381H86', purple, delay, 126)
    if (start < 21 || start === 763.2) halo(154, 442)
  } else if (p === 23) {
    // Shift the common origin. Source tips remain fixed while each branch voltage changes.
    const arrows = [...page.querySelectorAll('path')].filter(a => a.getAttribute('d').startsWith('M531 353 '))
    const base = element('circle', { fill: red, r: 6, stroke: 'white', 'stroke-width': 2 })
    const branches = [[588, 359], [421.5, 455.13], [421.5, 262.87]].map(([x2, y2], i) =>
      element('line', { x2, y2, stroke: [blue, green, purple][i], 'stroke-width': 3.5, 'stroke-linecap': 'round' }))
    draw.push(s => {
      const q = .5 - .5 * Math.cos(Math.PI * ramp((s - .2) / 3))
      const x = 477 + 54 * q, y = 359 - 6 * q
      for (const arrow of arrows) set(arrow, 'opacity', .14 + .86 * q)
      set(base, 'cx', x)
      set(base, 'cy', y)
      for (const line of branches) {
        set(line, 'x1', x)
        set(line, 'y1', y)
      }
    })
  } else if (p === 24 && visible(270)) {
    if(step!=='closed')halo(541,266)
    if(step!=='open'){
      halo(127,266)
      flow('M303 270H180V354H153M99 354H72V270',green,.55)
    }
  }
  return { layer, draw, rest }
}

export function motion(svg, page, row, seconds, first, reduced) {
  let frame = frames.get(page)
  if (!frame || first) {
    frame?.layer.remove()
    frame = build(page, row)
    frames.set(page, frame)
  }
  const { layer, draw, rest } = frame
  set(layer, 'visibility', reduced ? 'hidden' : 'visible')
  for (const part of rest) set(part, 'opacity', 0)
  for (const paint of draw) paint(reduced ? 30 : Math.max(0, seconds))
}

// Use one motor, source and enclosure throughout the comparison.  Only the
// return path changes.  Arrowheads mark a reference instant of an AC cycle.
const ink='#163653', pale='#f0f5fa'
const wire=(d,c=ink,w=4,extra='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>'
const box=(x,y,w,h,c=pale,r=12,s='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="2"/>'
const dot=(x,y,r=5,c=ink,s='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="3"/>'
const label=(x,y,t,c=ink,z=23)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="middle" font-weight="700" font-family="Arial,sans-serif" direction="'+(/[א-ת]/.test(t)?'rtl':'ltr')+'">'+t+'</text>'
const head=(x,y,c,angle=0)=>'<path fill="'+c+'" transform="translate('+x+' '+y+') rotate('+angle+')" d="M-10 -7L7 0L-10 7Z"/>'

function fridge(mode, step) {
  const normal=mode==='normal', tt=mode==='tt', split=mode==='pen', cut=step==='open', bridge=step==='bridge'
  const rcd=mode==='rcd', leak=rcd && step==='leak'
  const fault=tt || mode==='tns' || mode==='fault' || (split && !cut && !bridge) || leak
  const showPE=!normal || !['start','L','N'].includes(step)
  let a=box(26,3,628,383,'#f0f5f9',18)
  a+=label(102,44,'שנאי')+label(553,44,'מקרר')
  a+=box(187,13,278,45,ink,22)+label(326,44,({normal:'מעגל העבודה',fault:'פגיעה בבידוד',tt:'TT',tns:'TN-S',pen:'TN-C-S',rcd:'מפסק מגן'})[mode],'white',25)
  a+=box(487,80,140,173,fault?'#ffd0bd':'#c1d6e5',16,ink)+box(498,91,115,149,'white')
  for(const x of [591,599,607])a+=wire('M'+x+' 111v96','#c1d6e5',3)
  a+=wire('M103 140V108H546V134',red,5)+label(152,96,'L',red,24)+(step==='neutral'?'':head(209,108,red))
  a+=wire('M546 200V222H103V192',blue,5)+label(446,209,'N',blue,24)
  a+=dot(103,166,26,'white',ink)+wire('M86 166q8 -24 17 0t17 0',ink,3)+dot(546,167,33,'white',ink)+label(546,176,'M',ink,27)
  if (fault) {
    a+=wire('M511 108V80H487V253H546',red,5)+dot(511,80,7,red)+wire('M477 222H497','#fff',10)+wire('M477 222H497',blue,5)
    if(!rcd)a+=label(359,154,'מגע במעטפת',red,21)+wire('M427 142L475 90',red,2)
  } else {
    if(step!=='neutral')a+=head(394,222,blue,180)
    if(normal)a+=label(303,175,'זרם עבודה',blue)
  }
  if (showPE) {
    a+=dot(546,253,6,green)
    if(tt){
      a+=box(42,319,596,53,'#efdcbc',8)+wire('M103 222V323M546 253V323',green,5)
      for (const x of [103,546])a+=box(x-5,312,10,50,'#995c26',2)
      a+=wire('M546 347H103',green,4,'stroke-dasharray="12 9"')+head(314,347,green,180)+head(546,292,green,90)+head(103,274,green,-90)
      a+=label(314,305,'הקרקע בין האלקטרודות',green,21)+label(147,339,'Rᵦ',ink,20)+label(499,339,'Rₐ',ink,20)+label(584,296,'PE',green)
    } else if(mode==='fault'){
      a+=wire('M546 253V288H395',green,5)+label(462,281,'PE',green)+label(300,296,'לאן מכאן?',green)
      a+=label(343,354,'מסלול החזרה תלוי בשיטת ההגנה',ink,21)
    } else {
      const x=split?294:103
      a+=wire('M546 253V289H'+x+'V222',green,5)+dot(x,222,6)+label(463,280,'PE',green,22)
      if(fault || bridge)a+=head(372,289,green,180)
      a+=wire('M103 222V307m-19 0h38m-31 7h24m-17 7h10',green,3)
      if(split){
        a+=wire('M103 222H294',green,7)+wire('M103 222H294',blue,4,'stroke-dasharray="10 10"')+dot(294,222,7)
        a+=wire('M294 289V307m-19 0h38m-31 7h24m-17 7h10',green,3)
        a+=label(198,208,'PEN',green)+label(306,194,'פיצול',ink,20)+wire('M300 199L295 212',ink,2)
        if(cut)a+=box(174,215,49,16,'#f0f5f9',0)+wire('M178 211l23 23m0 -23l-23 23',red,5)
        else a+=head(166,222,green,180)
        if(bridge)a+=wire('M413 222V289',red,5,'stroke-dasharray="6 6"')+label(376,262,'אסור',red,19)
      }
      if(!rcd)a+=label(340,363,cut?'נתק לפני הפיצול • מתח מסוכן על המעטפת':bridge?'גישור אסור • חלק מזרם העבודה עובר בהגנה':split?'מוליך משותף עד הפיצול • אחריו שני מוליכים':normal?'מוליך ההגנה מגיע למעטפת':'מוליך ההגנה נפרד מהאפס לכל האורך',cut||bridge?red:green,21)
    }
  } else a+=label(340,349,'הזרם דרך המנוע חוזר לשנאי',ink)
  if(rcd){
    a+='<ellipse cx="264" cy="165" rx="44" ry="88" fill="none" stroke="'+ink+'" stroke-width="13"/>'
    a+=wire('M217 108h15M217 222h15','#f0f5f9',10)+wire('M217 108h15',red,5)+wire('M217 222h15',blue,5)
    if(step==='neutral'){
      a+=box(158,212,46,19,'#f0f5f9',0)+wire('M172 212l19 19m0 -19l-19 19',red,4)
      a+=label(177,198,'נתק',red,19)+label(383,99,'0 A',red)+label(372,211,'0 A',blue)
      return a+box(126,316,432,52,'#ffe5d5')+label(342,350,'זרם אפס • המופע עדיין מחובר',red,23)
    }
    if(step!=='ring')a+=label(383,99,'5 A',red)+label(372,211,leak?'4.97 A':'5 A',blue)
    a+=box(151,316,402,52,leak?'#ffe5d5':'#d9f0e9')+label(352,350,step==='ring'?'שני מוליכים עוברים בטבעת':leak?'5 − 4.97 = 0.03 A = 30 mA':'5 − 5 = 0 A',leak?red:green,25)
  }
  return a
}

// The reference direction is upward in 13A. Rotate both arrows by the
// same amount in 13B so AB is horizontal and D is its midpoint.
function geometry(step) {
  let a=box(26,3,628,376)
  if(step<7){
    const pts=[[198,51,193,33,'A',blue],[77,261,59,286,'B',green],[319,261,337,286,'C',purple]]
    if(step>4)a+=wire('M198 51L77 261H319Z','#bed1e1',3,'stroke-dasharray="6 7"')
    for(const [i,[x,y,tx,ty,n,c]] of pts.entries()){
      if(step<i+1)continue
      a+=wire('M198 191L'+x+' '+y,c,5)+head(x,y,c,[-90,150,30][i])+label(tx,ty,n,c,22)
      a+=label(493,107+i*56,['UₚₕA    ∠ 0°','UₚₕB    ∠ −120°','UₚₕC    ∠ +120°'][i],c,26)
    }
    a+=dot(198,191,6)+label(198,222,'N')
    if(step>4)a+=wire('M77 261L198 51',red,5)+head(198,51,red,-60)
    a+=label(493,50,'מתחי מופע',ink,22)+label(340,344,step>4?'U̅AB = U̅A − U̅B':step===0?'מרכז הכוכב הוא נקודת האפס':step<3?'המופע הראשון הוא הייחוס':'שלושה חצים בהפרשים של 120°',step>4?red:ink,24)
  } else {
    if(step>=9)a+='<path d="M340 69H555L340 193Z" fill="#d9eaf9"/>'
    a+=wire('M340 193L125 69',green)+wire('M340 193L555 69',blue)+wire('M125 69H555',red,5)+head(555,69,red)
    a+=label(99,76,'B',green)+label(583,76,'A',blue)+dot(340,193)+label(340,223,'N')+label(493,159,'Uₚₕ',blue,24)
    if(step>=8)a+=wire('M340 69V193',ink,3,'stroke-dasharray="6 7"')+wire('M340 89h20V69',ink,2)+label(340,47,'D')
    if(step>=9)a+=wire('M278 157A72 72 0 0 1 402 157',purple,2)+label(293,111,'60°',purple,20)+label(387,111,'60°',purple,20)
    if(step>=10)a+=label(450,48,'Uₗᵢₙₑ / 2',red,22)
    a+=label(340,278,step<10?'Uₗᵢₙₑ = |U̅A − U̅B|':step===10?'sin 60° = (Uₗᵢₙₑ / 2) / Uₚₕ':'Uₗᵢₙₑ / 2 = Uₚₕ · sin 60° = Uₚₕ · √3 / 2',ink,25)
    a+=label(340,343,step>=12?'Uₗᵢₙₑ = √3 · Uₚₕ':step>=10?'הניצב שמול הזווית הוא חצי מתח הקו':step>=8?'חוצים את הזווית ואת הצלע':'אותם שני חצים לאחר סיבוב משותף',green,step>=12?29:23)
  }
  return a
}

export function detail({mode,step}) {
  return mode==='geometry'? geometry(step):fridge(mode,step)
}
