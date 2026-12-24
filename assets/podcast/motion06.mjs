// Page coordinates match the drawings, even when only one region is visible.
// Leave the common framing, focus ring and audio clock to the player.
const frames = new WeakMap();
const blue = '#1766b3', green = '#00816c', hot = '#c44a1e', purple = '#7955b2';
const clamp = x => Math.max(0, Math.min(1, x));

function scene(page, {p, t, y, h}, reduced) {
  const updates = [];
  const has = level => y <= level && level < y + h;
  function add(name, attrs) {
    const el = page.ownerDocument.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    page.append(el);
    return el;
  }
  function line(d, stroke, width = 4) {
    return add('path', {d, stroke, fill:'none', 'stroke-width':width,
      'stroke-linecap':'round', 'stroke-linejoin':'round'});
  }
  function dot(cx, cy, fill, r = 6) {
    return add('circle', {cx, cy, fill, r, stroke:'white', 'stroke-width':1.6});
  }
  // Moving dots follow the reference arrows on the schematic.
  function flow(d, color, spacing = 67, speed = 72) {
    if (reduced) return;
    const wire = line(d, color, 8);
    wire.setAttribute('stroke-dasharray', '.1 ' + spacing);
    updates.push(s => wire.setAttribute('stroke-dashoffset', -s * speed));
  }
  function trace(d, color, delay = 0, span = 1.6) {
    const wire = line(d, color, 5);
    wire.setAttribute('pathLength', 1);
    wire.setAttribute('stroke-dasharray', '1 1');
    updates.push(s => wire.setAttribute('stroke-dashoffset', 1 - clamp((s-delay)/span)));
  }
  function halo(cx, cy, r, color, delay = 0) {
    const ring = add('circle', {cx, cy, r, stroke:color, 'stroke-width':3, fill:'none'});
    updates.push(s => {
      const u = reduced ? 0 : ((s-delay) % 2.4)/2.4;
      ring.setAttribute('r', r+13*u);
      ring.setAttribute('opacity', s < delay ? 0 : .85*(1-u));
    });
  }

  if (p === 1) {
    flow('M120 272H246', blue, 47);
    flow('M478 272H597', green, 51);
    // A stripe on the shaft moves across the visible face as it turns.
    const shaft = line('M412 272h40', '#ddf4ff', 3);
    const heat = page.querySelectorAll('path[d$="t0 17"]');
    updates.push(s => {
      shaft.setAttribute('transform', 'translate(0 ' + (8*Math.sin(5*s)) + ')');
      heat.forEach((el,i) => el.setAttribute('opacity', .67+.32*Math.cos(3*s-i)));
    });
  } else if (p === 2 && has(352)) {
    // P, Q and S form a right triangle. Highlight one side at a time.
    const sides = ['M100 352H382','M382 352V194','M100 352L382 194'];
    if (t >= 250 && t < 263) {
      trace('M168 352A68 68 0 0 0 159.3 318.8', green);
    } else if (t >= 170 && t < 197) {
      const i = t < 182 ? 0 : t < 189 ? 1 : 2;
      trace(sides[i], [blue,hot,green][i]);
    } else {
      sides.forEach((edge,i) => trace(edge, [blue,hot,green][i], 1.1*i, 1));
    }
  } else if (p === 2 && t >= 276 && t < 302) {
    // Keep the original sum above. Under it, reflect I in the real axis.
    add('rect', {x:34,y:678,width:612,height:193,fill:'white'});
    line('M57 774H346M132 692V854', '#8da7b5', 2);
    line('M282 714V834', '#94afc4', 2).setAttribute('stroke-dasharray','5 6');
    line('M132 774L282 834', blue);
    dot(282,834,blue);
    const ray = line('M132 774L282 834', green);
    const end = dot(282,834,green);
    const angle = Math.atan2(60,150)*180/Math.PI;
    updates.push(s => {
      const rotation = -2*angle*clamp(s/2.7);
      for (const n of [ray,end]) n.setAttribute('transform','rotate('+rotation+' 132 774)');
    });
    for (const [cy,fill,text] of [[721,green,'I* = |I| ∠(−θ)'],[842,blue,'I = |I| ∠θ']]) {
      add('text', {x:355,y:cy,fill,'font-size':24,'font-weight':700,direction:'ltr',
        'text-anchor':'start'}).textContent = text;
    }
  } else if (p === 3 && has(279)) {
    for (const x of [165,340,515]) {
      const ring = add('ellipse',{cx:x,cy:279,fill:'none',stroke:hot,'stroke-width':3});
      updates.push(s => {
        const u = (s%2.8)/2.8;
        ring.setAttribute('rx',42+44*u);
        ring.setAttribute('ry',41+23*u);
        ring.setAttribute('opacity',.65*(1-u));
      });
    }
  } else if (p === 4) {
    for (const start of ['M123 267H','M353 267a']) {
      const edge = page.querySelector('path[d^="'+start+'"]');
      if (edge) flow(edge.getAttribute('d'), start.includes('123') ? hot : purple, 52);
    }
  } else if (p === 5 && has(211)) {
    trace('M81 211L316 353','#183349');
    trace('M81 211H316',blue,1);
    trace('M316 211V353',hot,2);
  } else if (p === 6) {
    if (has(252)) {
      flow('M125 252H314', green, 82);
      flow('M326 252H545', blue, 49);
      const exchange = dot(320,272,hot,5);
      updates.push(s => exchange.setAttribute('cy', 270+13*Math.sin(s*3)));
    }
    if (has(511)) {
      // Fixed active power. The tip of S descends by precisely Qc.
      const ray = line('M107 591L394 401', green);
      const end = dot(394,401,green);
      updates.push(s => {
        const tip = 401+110*clamp(s/3);
        ray.setAttribute('d','M107 591L394 '+tip);
        end.setAttribute('cy',tip);
      });
    }
  } else if (p === 7) {
    for (const x of [152,340,528]) trace('M340 209V252H'+x+'V276',green,0,1.7);
  } else if (p === 8 && has(340)) {
    // Mark both terminals, without drawing a conductive path across the capacitor.
    const pair = t >= 539 ? [[188,253],[263.4,383]] : [[492,253],[492,340]];
    for (const [x,cy] of pair) halo(x,cy,9,green);
  } else if (p === 9 && has(244)) {
    const marker = dot(397,244,green);
    const discharge = line('M202 296V239H289V277M289 333V366H202V309',green,5);
    updates.push(s => {
      const x = 195*clamp(s/5);
      marker.setAttribute('cx',397+x);
      marker.setAttribute('cy',365-121*Math.exp(-x/71));
      discharge.setAttribute('opacity',Math.exp(-x/71));
    });
  } else if (p === 10) {
    flow('M288 240H422',purple,46);
    flow('M276 216V304H527V342',hot,85);
    if (t >= 656) {
      flow('M594 290V379H213V448',purple,47,113);
      halo(213,459,14,purple);
      flow('M276 349V363H141V397M141 428V487',green,46);
    }
  } else if (p === 11 && has(225)) {
    if (t < 670 || t > 940) {
      flow('M94 225H488',hot);
      flow('M488 281H94',blue);
    } else {
      flow('M94 393H434V367H577Q587 367 587 377V463Q587 473 577 473H393', hot);
      flow('M393 473V490H94',green);
    }
  } else if (p === 12) {
    const tn = t >= 726;
    const shift = tn ? 210 : 0;
    const route = tn ? 'M552 305V325H113V280' : 'M552 305V364H113V280';
    const layer = page.children.length;
    flow('M113 224H506V196H606Q618 196 618 208V293Q618 305 606 305H552',hot);
    flow(route,green);
    if (shift) for (const wire of [...page.children].slice(layer)) wire.setAttribute('transform','translate(0 210)');
  } else if (p === 13) {
    if (t >= 769 && t < 789) {
      // Break the shared conductor before the split, keeping both earths intact.
      add('rect',{x:159,y:278,width:37,height:14,fill:'white'});
      line('M154 285l15 9M184 277l17 8', hot);
      halo(177,285,20,hot);
      if (t >= 777) trace('M305 333H552V310H608Q618 310 618 300V210',hot);
    } else {
      trace('M552 285H113',blue);
      trace('M304 285V333H552V310',green,1.2);
    }
  } else if (p === 15) {
    for (let i=0; i<5; i++) halo(100+65*i,286,20,green,.37*i);
  } else if (p === 16 && has(358)) {
    if (t < 872) {
      flow('M387 248H580',hot);
      flow('M580 312H387',blue);
    } else {
      halo(431,359,28,hot);
    }
  } else if (p === 17 && has(308)) {
    if (t < 921) {
      // The printed drawing contains the fault path. The first scene is healthy.
      let el = page.querySelector('path[d^="M511 88H552"]');
      while (el) {
        const next = el.nextElementSibling;
        el.setAttribute('visibility','hidden');
        if (el.localName === 'text') break;
        el = next;
      }
    } else {
      flow('M551 270H592V439H100V344',green,89);
      halo(315,307,57,hot);
    }
    flow('M100 270H551',hot,46);
    flow('M551 344H100',blue,t < 921 ? 46 : 51);
  } else if (p === 18 && has(250)) {
    trace('M76 216H183V323H76Z',green,0,1.5);
    trace('M100 240H159V299H100Z',blue,1.5,1.2);
  }
  return updates;
}

export function motion(svg, page, row, seconds, first, reduced) {
  if (first || !frames.has(page)) frames.set(page, scene(page,row,reduced));
  for (const paint of frames.get(page)) paint(reduced ? 6 : Math.max(0,seconds));
}
