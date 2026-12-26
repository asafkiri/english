import {sceneFor} from './short-circuit-views.mjs?v=voice2'
// Coordinates are those of the lesson 8 drawings. All progress comes from the audio clock.
const states = new WeakMap()
const blue = '#166bc2', green = '#00826f', orange = '#cc521a', purple = '#7549af'
const clamp = x => Math.max(0, Math.min(1, x))
const progress = (t, start, duration) => clamp((t - start) / duration)
const sweep = (t, duration) => clamp((t % (duration + 1)) / duration)

function build(page, row) {
  const jobs = []
  const layer = page.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'g')
  layer.setAttribute('pointer-events', 'none')
  layer.setAttribute('aria-hidden', 'true')
  page.append(layer)
  const {p, y, h, t: cue} = row
  const shows = at => at > y && at < y + h
  function add(tag, props) {
    const node = page.ownerDocument.createElementNS(layer.namespaceURI, tag)
    for (const [key, value] of Object.entries(props)) node.setAttribute(key, value)
    layer.append(node)
    return node
  }
  // The dotted traces follow the reference arrows, stopping at an open switch.
  function flow(d, color, speed = 76) {
    const line = add('path', {d, stroke: color, fill: 'none', 'stroke-width': 6,
      'stroke-dasharray': '3 35', 'stroke-linecap': 'round'})
    jobs.push(t => line.setAttribute('stroke-dashoffset', -(speed * t % 38)))
  }
  function cursor(color, xy, radius = 6) {
    const mark = add('circle', {fill: color, r: radius, stroke: 'white', 'stroke-width': 2})
    jobs.push(t => mark.setAttribute('transform', 'translate(' + xy(t).join(' ') + ')'))
  }
  function trace(x, y, x2, y2, color, start, duration) {
    const line = add('line', {x1: x, y1: y, stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round'})
    const head = add('circle', {r: 5, fill: color, stroke: 'white', 'stroke-width': 1.5})
    jobs.push(t => {
      const q = progress(t, start, duration)
      const a = x + (x2 - x) * q, b = y + (y2 - y) * q
      line.setAttribute('x2', a)
      line.setAttribute('y2', b)
      head.setAttribute('visibility', q > 0 && q < 1 ? 'visible' : 'hidden')
      head.setAttribute('cx', a)
      head.setAttribute('cy', b)
    })
  }
  function meter(x, y, width, height, color, duration) {
    const bar = add('rect', {x, y, height, fill: color, opacity: .23})
    jobs.push(t => bar.setAttribute('width', width * progress(t, 0, duration)))
  }

  if (p === 1) {
    for (const [mid, end] of [[251,261],[410,528]]) {
      if (!shows(mid)) continue
      flow('M82 ' + (mid-28) + 'H160 M208 ' + (mid-28) + 'H' + end, orange)
      flow('M' + end + ' ' + (mid+28) + 'H82', blue)
    }
  } else if (p === 2) {
    if (shows(271)) {
      if (cue < 150) {
        trace(538,238,538,302,orange,0,1.5)
        for (const yy of [238,270,302]) {
          const ring = add('circle',{cx:538,cy:yy,fill:'none',stroke:orange,'stroke-width':2})
          jobs.push(t => ring.setAttribute('r',10 + 2*Math.sin(t*3)))
        }
      }
      if (cue < 141 || cue > 150) flow('M96 238H228V270H96', orange)
    }
    if (shows(475)) {
      flow('M406 472H538V504H584', orange)
      if (cue < 141) flow('M96 504H228V536H96', blue)
    }
  } else if (p === 3 && shows(278)) {
    // Symmetric fault: mark the impedances and common point, without implying DC phase directions.
    for (const cy of [215,278,341]) {
      if (cue < 192 || cy === 278) trace(377, cy, 528, cy, blue, .15, 1.6)
    }
    trace(528,215,528,341,orange,1.75,.85)
  } else if (p === 4 && shows(300)) {
    for (const x of [40,350]) {
      if ((cue === 313.2 && x === 40) || (cue === 317.3 && x === 350)) continue
      flow('M' + (x+39) + ' 263h78m56 0h78v74', orange)
      flow('M' + (x+251) + ' 337h-78m-56 0h-78', x === 40 ? green : blue)
    }
  } else if (p === 5 && shows(602)) {
    trace(180,711,180,602,orange,.15,1.65)
    trace(180,602,100,602,orange,1.8,1.25)
  } else if (p === 6 && shows(406)) {
    // Integrate the same damped, squared waveform that appears on the printed graph.
    const curve = q => 406 - 141 * Math.exp(-.91*q) * Math.sin(3*Math.PI*q)**2
    const points = Array.from({length: 181}, (_, i) => 'L' + (104+399*i/180) + ' ' + curve(i/180))
    const area = add('path', {fill: green, opacity: .37})
    jobs.push(t => {
      const i = Math.round(180 * progress(t,0,4.4))
      area.setAttribute('d', 'M104 406' + points.slice(0,i+1).join('') + 'V406Z')
    })
    cursor(green, t => {
      const q = progress(t,0,4.4)
      return [104+399*q,curve(q)]
    })
  } else if (p === 7 || p === 21) {
    // Fixed-angle RL model used by the source graph. The components cancel at t = 0.
    const a = 80*Math.PI/180
    const ac = q => Math.sin(2*Math.PI*3.65*q-a)
    const dc = q => Math.sin(a)*Math.exp(-2*Math.PI*3.65*q/Math.tan(a))
    const sum = q => ac(q)+dc(q)
    function plot(x, y, width, scale, f, color, q) {
      cursor(color, t => [x+width*q(t), y-scale*f(q(t))])
    }
    if (p === 21) {
      if (shows(233)) {
        trace(69,236,213,236,green,0,1.8)
        trace(69,258,167,258,orange,0,1.22)
      }
      if (shows(404)) {
        trace(110,439,110,403,orange,0,.9)
        trace(110,403,75,403,orange,.9,.9)
      }
      if (shows(546)) meter(76,517,112,67,purple,3)
      if (shows(718)) plot(68,718,142,37,q => sum(.56*q),orange,t => sweep(t,4))
    } else if (shows(702)) {
      const q = t => sweep(t,6.5)
      const guide = add('line', {y1:608, y2:760, stroke:'#52677a', 'stroke-width':1.6, 'stroke-dasharray':'4 5'})
      jobs.push(t => {
        const x = 90+492*q(t)
        guide.setAttribute('x1',x)
        guide.setAttribute('x2',x)
      })
      plot(90,702,492,59,ac,blue,q)
      plot(90,702,492,59,dc,purple,q)
      plot(90,702,492,59,sum,green,q)
    } else {
      const q = t => sweep(t,5)
      plot(90,281,318,44,ac,blue,q)
      plot(90,452,318,44,dc,purple,q)
    }
  } else if (p === 8 && shows(313)) {
    for (const [rate,c] of [[6,blue],[2.15,purple]]) {
      cursor(c,t => {
        const q = sweep(t,4)
        return [85+321*q,313-98*Math.exp(-rate*q)]
      })
    }
  } else if (p === 9 && shows(408)) {
    const x = 91+245*.28, v = 477-160*Math.exp(-4.2*.28)
    trace(x,480,x,v,orange,.25,1.4)
    trace(x,v,91,v,orange,1.65,1)
  } else if (p === 10) {
    if (shows(300)) {
      flow('M127 300H213 M301 300H548', green)
      if (cue > 704) {
        // Trace the disconnected branch back from the bus only to the open terminal.
        trace(365,300,365,400,orange,0,1)
        trace(365,400,285,400,orange,1,1)
      }
    } else flow('M114 598H157 M241 598H293 M377 598H427 M511 598H565',green)
  } else if (p === 11) {
    if (shows(313)) {
      if (cue < 724) {
        flow('M371 320H399V289H461 M525 289H587V320H615',blue)
        flow('M399 320V351H461 M525 351H587V320',purple)
      }
      if (cue < 717 || cue > 724) flow('M63 313H90 M156 313H215 M281 313H311',green)
    } else {
      trace(89,671,203,646,blue,.15,1.25)
      trace(203,646,281,525,purple,1.4,1.4)
      trace(89,671,281,525,green,2.8,1.65)
    }
  } else if (p === 12 && shows(279)) {
    const x = cue < 770 ? 40 : 346
    flow('M' + (x+72) + ' 279h43m96 0h51', x === 40 ? blue : green)
  } else if (p === 13 && shows(211)) {
    trace(150,211,297,211,blue,0,1.5)
    trace(351,211,497,211,blue,1.5,1.5)
  } else if ((p === 14 && shows(348)) || (p === 15 && shows(576))) {
    const [x,b,u,v] = p === 14 ? [92,348,286,219] : [78,576,249,455]
    trace(x,b,u,b,blue,0,1.35)
    trace(u,b,u,v,orange,p === 14 ? 1.35 : 2.8,1.45)
    trace(x,b,u,v,green,p === 14 ? 2.8 : 1.35,1.45)
  } else if (p === 16 && shows(375)) {
    cursor(green,t => [218+254*sweep(t,3.2),375])
  } else if (p === 17 && shows(393)) {
    flow('M181 254V268 M181 315V331 M181 367V393H339',blue)
    flow('M497 254V268 M497 315V331 M497 367V393H339',purple)
    flow('M339 393V419 M339 455V477',green)
  } else if (p === 18 && shows(356)) {
    flow('M178 212V237 M178 319V356H340',blue)
    flow('M502 212V237 M502 319V356H340',purple)
    flow('M340 356V395',green)
  } else if (p === 19 && shows(378)) {
    if (cue < 1009 || cue > 1015) meter(106,296,192,82,green,4)
    if (cue < 1015 || cue > 1033) meter(413,251,109,127,orange,2.27)
  } else if (p === 20 && shows(405)) {
    // Draw the two physical dimensions on the axonometric view.
    trace(68,262,371,190,green,cue > 1075 ? 5 : .3,2.6)
    trace(61,358,122,410,green,cue > 1075 ? 9 : 3.3,1.4)
    for (let i=0; i<3; i++) {
      cursor('#e38a38',t => {
        const q = sweep(t,3.8)
        return [182-61*i+414*q,421-52*i-98*q]
      },5)
    }
  }
  return {layer,jobs}
}

export function motion(svg, page, row, seconds, first, reduced) {
  const closeup = sceneFor(row,reduced?60:Math.max(0,seconds))
  if (closeup) {
    if(first){
      svg.setAttribute('viewBox','0 0 720 410')
      svg.style.aspectRatio='720 / 410'
    }
    svg.innerHTML='<g class="class-page">'+closeup+'</g>'
    return
  }
  let state = states.get(page)
  if (first || !state) {
    if (state) state.layer.remove()
    state = build(page, row)
    states.set(page,state)
  }
  state.layer.setAttribute('visibility', reduced ? 'hidden' : 'visible')
  if (!reduced) for (const update of state.jobs) update(Math.max(0,seconds))
}
