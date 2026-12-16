import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const paper=new URL('../content/exams/2026/summer-a.json',import.meta.url);
const q=JSON.parse(readFileSync(paper,'utf8')).find(item=>item.number===5);
const plain=html=>html.replace(/<[^>]*>|\s/g,'').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1')
  .replace(/\\mathrm\{([^{}]+)\}/g,'$1').replace(/\\mathrm|\\,/g,'');
const equations=Object.fromEntries([...q.solution.matchAll(/<div data-load-eq="(\w+)">((?:<div class="tex-block">[^<]+<\/div>)+)<\/div>/g)]
  .map(([,key,html])=>[key,plain(html)]));
const check=(key,part)=>assert.ok(equations[key]?.includes(part),key+' is missing '+part);
const tables=[...q.prompt.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([,body])=>
  [...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([,row])=>[...row.matchAll(/<td>(.*?)<\/td>/gs)].map(([,cell])=>plain(cell))));

// Summer A, p. 6. The last row is a group total, with no unit count.
const loads=[[8,45,.75,.84],[15,10,.8,.82],[36,2,.6,.8],[null,10,.5,.95]];
const volts=400;
const sum=values=>values.reduce((s,v)=>s+v,0);
const active=loads.map(([count,kw,k])=>(count??1)*kw*k);
// Independently recover the positive reactive component from each apparent power.
const reactive=loads.map(([,,,pf],i)=>active[i]/pf*Math.sqrt((1-pf)*(1+pf)));
const P=sum(active),Q=sum(reactive);
const phaseV=volts/Math.sqrt(3),amps=630e3/(3*phaseV);

// load-lesson.test.mjs checks the final totals. Verify the intermediate steps students see.
test('Q5 matches each active and reactive component to the original row, including group lighting',()=>{
  assert.equal(q.page,6);
  assert.deepEqual(q.original.map(o=>o.page),[6]);
  assert.deepEqual(tables[0].map(row=>row.slice(1).map(cell=>cell==='קבוצה'?null:parseFloat(cell))),loads);
  const keys=[['compressors','reactive'],['pPump','qPump'],['pFan','qFan'],['pLight','qLight']];
  keys.forEach(([p,q],i)=>{
    check(p,'='+(+active[i].toFixed(1))+'kW');
    check(q,'='+reactive[i].toFixed(i===0?2:3)+'kvar');
  });
  check('degrees',(Math.acos(loads[0][3])*180/Math.PI).toFixed(2)+'^\\circ');
  check('activeSum',active.map(v=>+v.toFixed(1)).join('+')+'='+P.toFixed(1)+'kW');
  check('qSum',reactive.map(v=>v.toFixed(3)).join('+'));
  check('vector','\\angle'+(Math.atan2(Q,P)*180/Math.PI).toFixed(2)+'^\\circ');
});

// Tables 90.8 and 70.8, copper, three-phase, 185 mm². Table 1 at 45 °C.
// Table 4, row 4: count adjacent three-phase groups in one layer on a perforated tray.
test('Q5 distinguishes current carried per conductor from allowable current per conductor',()=>{
  const hot=490*.91,allowable=hot*.82;
  check('va','630000VA');
  check('temp',hot.toFixed(2)+'A');
  check('split',(amps/3).toFixed(2)+'A');
  check('split',allowable.toFixed(2)+'A');
  assert.ok(amps/3<allowable);
  assert.ok(amps/2>hot); // Even omitting grouping cannot make two cables sufficient.
});

test('Q5 changes both insulation-dependent values and keeps the two-group factor for NYY',()=>{
  check('pvcOne','384\\cdot0.84\\cdot0.88='+(384*.84*.88).toFixed(4)+'A');
  assert.ok(amps/2>384);
});

test('Q5 compares the two phase-voltage loops and preserves the anomalous line-to-line reading',()=>{
  const loops=[['L1–N',45,5.1],['L1–PE',650,.35],['L1–L2',60,3.83]];
  assert.deepEqual(tables[1].map(([path,z,i])=>[path,+z,+i]),loops);
  check('phase',phaseV.toFixed(2)+'V');
  for(const [index,[,mohm]] of loops.entries()){
    const ohms=mohm/1000,current=(index===2?volts:phaseV)/ohms;
    const key=['neutral','earth','lineFault'][index];
    check(index===2?'lineUnits':'units',ohms.toFixed(3)+'\\Omega');
    check(key,current.toFixed(0)+'A');
    if(index<2)check(key,(current/1000).toFixed(index===1?3:2)+'kA');
  }
  check('ratio',(loops[1][1]/loops[0][1]).toFixed(2));
  check('lineUnits',loops[2][2]*1000+'A');
});
