// Use the artwork's 680-unit coordinate system. All phases come from media time,
// so a paused frame can be reproduced exactly, including after a backward seek.
const frames = new WeakMap()
const blue = '#116ec7', green = '#00836f', red = '#d24c1b', purple = '#7852af'
const ramp = t => Math.min(1, Math.max(0, t))
const set = (el, name, value) => el.setAttribute(name, String(value))

function build(page, { p, t: start, y, h }) {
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
  if (p === 2 && visible(228)) {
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
    vector(94, 360, 260, 360, blue, 3.4)
    vector(260, 360, 260, 233, red, 6.1)
    vector(94, 360, 260, 233, green, 8)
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
    halo(234, 266)
    halo(434, 266)
    flow('M610 270H487V354H460M406 354H379V270', green, 2)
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
