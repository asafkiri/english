import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {timeline, frame, locate} from '../assets/podcast/player.mjs'
import {floatingSheet} from '../assets/podcast/floating07.mjs'
import {comparison} from '../tools/lesson7-it.mjs'

const track = await timeline('theory07')
const at = t => track.cues[locate(track.cues,t)]
const picture = t => frame(track, ...at(t).slice(1,3), 0)

test('IT keeps both devices above the supply and circuit throughout the explanation',()=>{
  for (const [t] of track.cues.filter(([t])=>t>=333 && t<429)) {
    const labels = picture(t).matchAll(/<text x="[^"]+" y="([\d.]+)"[^>]*>([^<]+)<\/text>/g)
    const y = Object.fromEntries(Array.from(labels,([,pos,name])=>[name,Number(pos)]))
    const devices = Math.max(y['מכשיר א׳'],y['מכשיר ב׳'],y['מעטפת א׳'],y['מעטפת ב׳'],y['משגוח בידוד'])
    assert.ok(devices < Math.min(y['מקור צף'],y.L1,y.L2), 'Equipment above supply at '+t)
    assert.ok(Math.max(y.L1,y.L2) < y.PE, 'PE below the supply at '+t)
  }
})

test('IT shows the source and bonded cases before the first fault, including on reverse seeks',()=>{
  for (const t of [333,345,355,363,375,377.99]) {
    assert.doesNotMatch(picture(t),/data-fault=|התרעה|data-return=/)
    assert.match(picture(t),/מוליך הגנה משותף/)
  }
  assert.match(picture(378),/data-fault="1"/)
  for (const t of [382,391,399,405,413,415.49]) {
    const svg = picture(t)
    assert.match(svg,/data-return="capacitance"/)
    assert.match(svg,/התרעה/)
    assert.doesNotMatch(svg,/data-fault="2"|data-return="metal"/)
  }
  assert.match(at(391)[4],/מתח המגע/)
  assert.match(at(391)[6].detail,/50\(ב\).*141/)
  assert.match(at(405)[6].detail,/15\(4\).*423/)
  assert.match(picture(405),/50 kΩ/)
  for (const t of [415.5,422]) {
    assert.match(picture(t),/data-return="metal"/)
    assert.match(picture(t),/data-fault="1".*data-fault="2"/)
    assert.doesNotMatch(picture(t),/data-return="capacitance"/)
  }
  assert.match(picture(426),/זינה נותקה/)
  assert.doesNotMatch(picture(426),/data-return=/)
  assert.doesNotMatch(picture(391),/data-fault="2"/)
  assert.doesNotMatch(picture(365),/data-fault=/)
  assert.doesNotMatch(picture(430),/data-it-step/)
})

test('the full sheet and manual diagram use the player artwork',()=>{
  for (const t of [334,345,355,363,378,382,391,396,401,405,413,417,422,427]) {
    const drawing = picture(t).slice('<g class="class-page">'.length,-4)
    const step = drawing.match(/data-it-step="(\w+)"/)[1]
    assert.ok(floatingSheet(step).includes(drawing))
  }
  const lesson = readFileSync(new URL('../content/power-systems/lesson-07.html',import.meta.url),'utf8')
  assert.ok(lesson.includes(comparison()),'Refresh the diagram with node tools/lesson7-it.mjs')
  assert.equal((comparison().match(/data-layer=/g)||[]).length,4)
})
