import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chapters,exercises,makeRows,checks} from '../assets/power-factor-intro.mjs';
import {drawing,scan} from '../assets/power-factor-visuals.mjs';

const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const lesson=read('content/power-systems/lesson-05.html');
const questions=exercises.map(({id})=>{
  const [year,season,date,number]=id.split('-');
  return JSON.parse(read(`content/exams/${year}/${season}-${date}.json`)).find(q=>q.number===+number);
});
function groups(html){
  const pairs=[...html.matchAll(/<div(?: class="result")? data-pf-eq="([^"]+)">((?:\s*<div class="tex-block">[^<]+<\/div>)+)\s*<\/div>/g)];
  const map=Object.fromEntries(pairs.map(([,key,content])=>[key,
    [...content.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&lt;','<'))]));
  assert.equal(Object.keys(map).length,html.split('data-pf-eq=').length-1);
  return map;
}
const eq=questions.map(q=>groups(q.solution));
const rows=c=>makeRows(c,c.key==='2f'?groups(lesson):eq[c.number-1]).rows;
const data=key=>rows(chapters.find(c=>c.key===key))[0].data;

// Class order, including the controller, the second half of 1b and the
// separate classroom extension on capacitor feeder protection.
const coverage={
  '1a':'mainScan before after each group central',
  '1ctrl':'meter connect release other',
  '1b':'endScan rc time ohm log isolate cap micro rule',
  '1q':'deltaScan star delta three frequency sum units',
  '1c':'pfScan difference solveP initial target power',
  '1d':'excess motor field sat',
  '2a':'netScan angle sine',
  '2b':'net restore active complex oldAngle oldPF',
  '2c':'polar oldS compare',
  '2d':'nameScan rated actual nameplate verify',
  '2e':'feeder va1 amps1 choice1 va2 amps2 choice2',
  '2f':'branch branchI switch fuse cable'
};

test('lesson 5 uses each bank question once, in classroom order, with all nine parts',()=>{
  const ids=['2019-summer-a-6','2023-spring-a-1'];
  assert.deepEqual(exercises.map(e=>e.id),ids);
  assert.deepEqual([...lesson.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.deepEqual(chapters.map(c=>c.key),Object.keys(coverage));
  assert.deepEqual(ids.map(id=>[...new Set(chapters.filter(c=>c.id===id).map(c=>c.letter))].join('')),['אבגד','אבגדה']);
  assert.match(lesson,/id="first-steps" data-power-factor-intro/);
  for(const c of chapters){
    assert.equal(rows(c).map(r=>r.view).join(' '),coverage[c.key]);
    const [prompt,a,b,correct,feedback]=checks[c.key];
    assert.ok(prompt && a && b && a!==b && [0,1].includes(correct) && feedback);
  }
});

test('all power factor steps have a marked original, a diagram or a shared worked illustration',()=>{
  for(const c of chapters){
    const image={src:c.id,getAttribute:k=>questions[c.number-1].original[0][k]};
    for(const r of rows(c)){
      const crop=scan(image,c,r.view);
      assert.ok(crop.includes(c.id) && crop.includes('<rect') && !/NaN|undefined/.test(crop));
      assert.ok(r.label && r.note && r.math.every(s=>typeof s==='string' && s.length));
      if(r.view.endsWith('Scan')||['before','after','compare','polar'].includes(r.view))continue;
      const svg=drawing(r.view,r.data);
      assert.match(svg,/<svg .*aria-label=/,r.view);
      assert.doesNotMatch(svg,/NaN|undefined|Infinity/,r.view);
    }
  }
  // The highlighted choice in the second scan must be 160 A, beside 125 A.
  const mark=scan({src:'exam',getAttribute:k=>questions[1].original[0][k]},chapters.at(-1),'fuse');
  const [,x,w]=mark.match(/<rect x="(\d+)" y="\d+" width="(\d+)"/);
  assert.ok(+x>747 && +x<780 && +x + +w>=802);
});

test('the 2019 answer uses the given 300 s, separating the one-minute check and rounding only at the end',()=>{
  const {U,C,R,start,end,seconds,pf1,pf2}=data('1b');
  assert.deepEqual([U,R,start,end,seconds,pf1,pf2],[400,62500,566,50,300,.78,.92]);
  const exact=-seconds/(R*Math.log(end/start));
  assert.ok(Math.abs(exact-C)<1e-10);
  assert.ok(start*Math.exp(-60/(R*C))>end);
  const qc=3*U**2*2*Math.PI*50*exact/1000;
  const p=qc/(Math.tan(Math.acos(pf1))-Math.tan(Math.acos(pf2)));
  assert.ok(eq[0].power.join('').includes(qc.toFixed(7)));
  assert.ok(eq[0].power.join('').includes(p.toFixed(5)));
  assert.equal(p.toFixed(2),'792.73');
});
test('the 2023 bank restores Q, keeps P, checks voltage rating and separates the two feeders',()=>{
  const d=data('2a'),branch=data('2f');
  const s=d.Q/Math.sin(Math.acos(.92)),p=s*.92,s1=Math.hypot(p,d.Q+d.qc);
  assert.deepEqual([d.Q,d.qc,d.U,d.Un],[106,75,400,480]);
  assert.ok(Math.abs(d.P-p)<1e-6 && Math.abs(d.s1-s1)<1e-6 && Math.abs(d.s2-s)<1e-6);
  assert.ok(eq[1].oldPF.join('').includes((p/s1).toFixed(9)));
  assert.equal(d.rated,d.qc*(d.Un/d.U)**2);
  const amps=k=>k*1000/(Math.sqrt(3)*d.U);
  assert.deepEqual([d.i1,d.i2,branch.branch,branch.min],[s1,s,d.qc,d.qc*1.43].map(k=>+amps(k).toFixed(2)));
  assert.deepEqual([d.trip1,d.trip2,branch.rating],[500,400,160]);
});
