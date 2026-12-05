// One entered pair, measured either from the UCS origin or from the previous point.
// These are teaching coordinates, in drawing units. SVG uses the opposite Y direction.
const point = values => Object.freeze(values);
export const dynamicInputExample = Object.freeze({
  start: point([100, 100]),
  entered: point([50, 20]),
  absolute: point([50, 20]),
  relative: point([150, 120]),
  camera: point([80, 65, 260, 180])
});

const ink = {off: '#ffcf76', on: '#7fceff', start: '#edf5fc', axis: '#7793a8'};
const text = (x, y, value, color, rtl = false, size = 10.5) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" direction="${rtl ? 'rtl' : 'ltr'}" unicode-bidi="isolate" paint-order="stroke" stroke="#162735" stroke-width="2.5" stroke-linejoin="round">${value}</text>`;
const dot = (p, color) =>
  `<circle cx="${p[0]}" cy="${-p[1]}" r="2.1" fill="${color}" stroke="#162735" stroke-width="1"/>`;
const leader = (d, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;

function endpoint(mode) {
  const off = mode === 'off', p = off ? dynamicInputExample.absolute : dynamicInputExample.relative;
  const color = ink[mode], x = off ? 100 : 174, y = off ? -32 : -141;
  return dot(p, color)
    + leader(off ? 'M55 -20H75' : 'M154 -123L160 -128', color)
    + text(x, y, off ? 'כבוי' : 'פעיל', color, true)
    + text(x, y + 11, p.join(','), color, false, 11);
}

function components(mode) {
  const [x, y] = mode === 'off' ? [0, 0] : dynamicInputExample.start;
  const [dx, dy] = dynamicInputExample.entered, color = ink[mode];
  const ex = x + dx, ey = y + dy;
  return `<g data-coordinate-components="${mode}" fill="none" stroke="${color}" stroke-width="1.4" vector-effect="non-scaling-stroke">`
    + `<path d="M${x} ${-y}H${ex}V${-ey}" stroke-dasharray="3 2" vector-effect="non-scaling-stroke"/>`
    + `<path d="M${ex - 2} ${-ey + 4}L${ex} ${-ey}L${ex + 2} ${-ey + 4}" vector-effect="non-scaling-stroke"/>`
    + '</g>'
    + text(x + dx / 2, -y + (mode === 'off' ? -5 : 10), String(dx), color, false, 11)
    + text(ex + 10, -y - dy / 2 + 3, String(dy), color, false, 11);
}

// Supplemental measurement guides only: the recording owns and animates the actual lines.
export function coordinateGuideMarkup(stage) {
  if (!['start', 'off', 'on', 'summary'].includes(stage)) return '';
  const absolute = stage === 'off' || stage === 'summary';
  const relative = stage === 'on' || stage === 'summary';
  return `<g data-coordinate-guide="${stage}" font-family="Arial,sans-serif" aria-label="קווי עזר להסבר הקואורדינטות">`
    + `<path d="M0 -145V0H184M-2 -141L0 -145L2 -141M180 -2L184 0L180 2" fill="none" stroke="${ink.axis}" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".7"/>`
    + text(192, 3, 'X', ink.axis)
    + text(-8, -141, 'Y', ink.axis)
    + dot([0, 0], ink.axis)
    + text(17, 11, 'ראשית', ink.axis, true)
    + text(17, 21, '0,0', ink.axis)
    + (stage === 'off' ? components('off') : '')
    + (stage === 'on' ? components('on') : '')
    + dot(dynamicInputExample.start, ink.start)
    + leader('M77 -107L96 -101', ink.start)
    + text(65, -122, 'התחלה', ink.start, true)
    + text(65, -111, dynamicInputExample.start.join(','), ink.start, false, 11)
    + (absolute ? endpoint('off') : '')
    + (relative ? endpoint('on') : '')
    + '</g>';
}
