// Rows legible in the electrical template. Also used for the ribbon's layer swatch.
export const templateLayers = {
  '0': ['white', '#ffffff'],
  blue: ['170', '#002bff'],
  brown: ['33', '#a56629'],
  Defpoints: ['white', '#ffffff'],
  deshed: ['red', '#ff3030'],
  dim: ['magenta', '#ff00ff'],
  EL: ['10', '#ff3030'],
  gray: ['252', '#848484'],
  green: ['84', '#289900'],
  hatch: ['blue', '#1940ff'],
  PLAN: ['253', '#adadad'],
  text: ['9', '#c0c0c0'],
  yelloe: ['yellow', '#ffff00'],
  'חשמל': ['','#be395e']
};

const light = '<path fill="#ffeeb0" d="M8 1a4.7 4.7 0 0 0-3.3 8l1.2 1.7h4.2L11.3 9A4.7 4.7 0 0 0 8 1z"/><path d="M6 12h4m-3 2h2"/>';
const sun = '<circle cx="8" cy="8" r="3" fill="#ffde81"/><path stroke="#ffde81" d="M8 0v3m0 10v3M0 8h3m10 0h3M2 2l2 2m8 8 2 2M2 14l2-2m8-8 2-2"/>';
const unlocked = '<path d="M7 7V5a3 3 0 0 1 6 0"/><rect x="2" y="7" width="8" height="7" rx="1" fill="#ffe7a4"/>';
const printer = '<path d="M4 6V2h8v4M4 11H2V6h12v5h-2m-8-2h8v5H4z"/>';
const stack = '<path fill="#b2e3f5" d="m1 6 7-4 7 4-7 4z"/><path d="m2 9 6 3 6-3"/>';
const icon = art => '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3">'+art+'</svg>';
const states = [light,sun,unlocked,printer].map(icon);
const frozen = icon('<path d="M8 0v16M1 4l14 8M1 12l14-8M5 2l3 2 3-2M5 14l3-2 3 2" stroke="#a9dfff"/>');
const locked = icon('<path d="M5 8V5a3 3 0 0 1 6 0v3"/><rect x="3" y="7" width="10" height="7" fill="#ffe7a4"/>');
const swatch = color => '<i class="layer-swatch" style="background:'+color+'"></i>';

export function layerManager(frame) {
  const rows=Object.entries(templateLayers).map(([name,[colorName,color]])=>{
    const current=name===frame.layer;
    const plan=name==='PLAN' && frame.focusPlan;
    const cells=plan?[states[0],frame.planFrozen?frozen:states[1],frame.planLocked?locked:states[2],states[3]]:states;
    return '<tr class="'+(current?'current-layer':'')+'"><td>'+(current?'✓':icon(stack))+'</td><th scope="row">'+name+'</th>'+
      cells.map((symbol,i)=>'<td'+(plan && frame.choice===['On','Freeze','Lock','Plot'][i]?' class="chosen"':'')+'>'+(name==='Defpoints' && i===3?'—':symbol)+'</td>').join('')+'<td>'+swatch(color)+colorName+'</td><td>'+(name==='deshed'?'HIDDEN':'Continuous')+'</td><td>Default</td><td>0</td></tr>';
  }).join('');
  return '<div class="layer-rail"><b class="'+(frame.choice==='×'?'chosen':'')+'">×</b><small>Layer Properties Manager</small></div>'+
    '<div class="layer-body"><header>Current layer: '+frame.layer+'<i>Search for layer　⌕</i></header>'+
    '<div class="layer-work"><aside>Filters<div>▾　All</div><small>　All Used Layers</small></aside>'+
    '<div class="layer-grid" tabindex="0" aria-label="טבלת השכבות"><table><thead><tr>'+
    ['Status','Name','On','Freeze','Lock','Plot','Color','Linetype','Lineweight','Transparency'].map(label=>'<th>'+label+'</th>').join('')+
    '</tr></thead><tbody>'+rows+'</tbody></table></div></div></div>';
}

export function layerMenu(frame) {
  return Object.entries(templateLayers).map(([name,[,color]])=>
    '<div class="layer-option '+(frame.choice===name?'chosen':'')+'">'+states.slice(0,3).join('')+swatch(color)+name+'</div>'
  ).join('');
}
