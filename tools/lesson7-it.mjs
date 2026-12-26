// Keep the no-JS reading page and the four manual states aligned with the player.
// Run before tools/seo/build.mjs whenever the floating-supply drawing changes.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {floatingDiagram} from '../assets/podcast/floating07.mjs'

export function comparison() {
  const states = {normal:'work',first:'return',second:'loop',trip:'trip'}
  const layers = Object.entries(states).map(([view,step]) =>
    `      <g data-layer="${view}"${view==='normal'?'':' hidden'}>${floatingDiagram(step)}</g>`)
  return `<svg viewBox="22 0 636 414" role="img" direction="ltr" style="display:block;width:100%;max-width:610px;margin:auto" aria-label="זינה צפה. שני המכשירים למעלה ומקור הזינה משמאל למטה. בחרו מצב כדי להשוות בין זרם העבודה, חזרה קיבולית בתקלה ראשונה, לולאה מתכתית בתקלה שנייה וניתוק המבטח.">
${layers.join('\n')}
    </svg>`
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const path = new URL('../content/power-systems/lesson-07.html', import.meta.url)
  const html = readFileSync(path,'utf8')
  const target = /(<figure id="it-demo"[^>]*>\s*)<svg\b[\s\S]*?<\/svg>/
  if (!target.test(html)) throw new Error('Missing lesson 7 comparison')
  writeFileSync(path,html.replace(target,(_,head)=>head+comparison()))
}
