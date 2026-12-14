import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {labTask} from '../assets/fault-lab.mjs';
import {workedValues, independentCurrent, checkNumber} from '../assets/fault-work.mjs';

function partA(year) {
  const exam = JSON.parse(readFileSync(new URL('../content/exams/'+year+'/summer-a.json',import.meta.url)));
  return exam.find(q => q.number === 1).solution.split('class="worked-part"')[1];
}
const text = html => html.replace(/<[^>]*>/g,'').replaceAll('&amp;','&');
const body = partA(2023);
const lines = [...body.matchAll(/class="tex-block">([^<]+)</g)].map(m => text(m[1]));
const polar = text(body.split('class="phasor">')[1]);
const result = year => text(partA(year).split('class="worked-result">')[1]);
const v = workedValues(lines, polar, result(2023));
const render = (name, values=v) => labTask(name,values,
  (src,displayMode) => katex.renderToString(src,{displayMode,throwOnError:true}),page=>'#page='+page);

test('all six entries use the actual worked values of 2023 part A, regardless of row order', () => {
  assert.ok(v);
  assert.deepEqual(workedValues(lines.toReversed(),polar,result(2023)),v);
  assert.equal(workedValues([],polar,result(2023)),null);
  const xs = v.u**2/(v.sk*1e6)*1000;
  const zt = v.uk/100*v.u**2/v.sn*1000;
  const rt = v.p*v.u**2/v.sn**2*1000;
  const xt = Math.sqrt(zt**2-rt**2);
  const zk = Math.hypot(rt,xt+xs);
  const ik = 1.1*v.u/(Math.sqrt(3)*zk);
  for (const [name,value] of Object.entries({xs,zt,rt,xt,zk,ik})) {
    const task = render(name);
    assert.ok(Math.abs(value-task.value)<.00051,name);
    assert.equal(checkNumber(String(value),task.value,task.tolerance),'ok');
    assert.match(task.body,/data-story/);
    assert.match(task.guideHtml,name==='ik'?/#page=11/:/#page=12/);
    assert.doesNotMatch(task.body,/undefined|NaN|99999999/);
  }
  assert.match(render('ik').body,/0\.0092092 Ω/);
  assert.equal(checkNumber(String(zt+xs),v.zk,render('zk').tolerance),'retry');
  assert.equal(render('model').options[render('model').correct],'בטור');
  assert.equal(render('path').options[render('path').correct],'הרשת והשנאי');
});

test('rounding, comma keyboards and an answer in a different unit give distinct feedback', () => {
  for (const a of ['9,21','9.209','9.2092']) assert.equal(checkNumber(a,v.zk,.00051),'ok');
  assert.equal(checkNumber('0.0092092',v.zk,.00051),'small');
  assert.equal(checkNumber('27585',v.ik,.01),'large');
  assert.equal(checkNumber('.881',v.rt,.00051),'ok');
  for (const a of ['9 21','', 'NaN','1.2.3','-2','1e2']) assert.equal(checkNumber(a,v.zk,.00051),'invalid');
});

test('the independent exercise uses the other original, at K, without displaying its answer up front', () => {
  const solo = independentCurrent(result(2018));
  const task = render('solo',{solo});
  assert.match(task.body,/2018/);
  assert.equal(task.unit,'A');
  assert.equal(task.hints.length,4);
  assert.ok(!task.body.includes(solo));
  const impedance = (.1/25+.08/10)*161**2;
  assert.equal(checkNumber(String(1.1*161000/Math.sqrt(3)/impedance),solo,task.tolerance),'ok');
  assert.equal(checkNumber(String(161000/Math.sqrt(3)/impedance),solo,task.tolerance),'retry');
});
