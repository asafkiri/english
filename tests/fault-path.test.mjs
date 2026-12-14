import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {labTask, playLab} from '../assets/fault-lab.mjs';
import {workedValues, independentCurrent, independentSteps} from '../assets/fault-work.mjs';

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

function checkPlayback(html) {
  const story = html.match(/data-story="([^"]+)"/)[1];
  const captions = [...html.matchAll(/data-frame hidden><span>([^<]+)<\/span>/g)].map(m => m[1]);
  assert.deepEqual(captions,story.split('|').slice(0,-1));
  const frames = captions.map(() => ({
    hidden:true,
    setAttribute(key,value) { this[key] = value; },
    removeAttribute(key) { delete this[key]; }
  }));
  const result = {hidden:true};
  const panel = {
    dataset:{story}, closest:() => null,
    querySelectorAll:s => s === '[data-frame]' ? frames : [],
    querySelector:s => s === '[data-final]' ? result : null
  };
  playLab(panel, (_,duration,draw) => {
    // Include replay, skip to end and starting directly at the completed solution.
    for (const phase of [frames.length,...frames.keys(),frames.length,0,frames.length]) {
      draw(duration*phase/frames.length,() => {});
      assert.deepEqual(frames.map(f => !f.hidden),frames.map((_,i) => i <= phase));
      assert.deepEqual(frames.map(f => f['aria-current'] === 'step'),frames.map((_,i) => i === phase));
      assert.equal(result.hidden,phase < frames.length);
    }
  });
}

test('the six films use the original figures and worked answers from summer 2023 part A', () => {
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
    assert.ok(Math.abs(value-v[name])<.00051,name);
    const frames = [...task.body.matchAll(/data-frame /g)];
    assert.ok(frames.length >= 3,name);
    assert.equal(task.body.match(/data-story="([^"]+)"/)[1].split('|').length, frames.length+1);
    assert.match(task.body,/data-skip/);
    checkPlayback(task.body);
    const outcome = text(task.body.split('data-final')[1]);
    assert.ok(outcome.includes(v[name]+(name==='ik'?' kA':' mΩ')),name);
    assert.match(task.guideHtml,name==='ik'?/#page=11/:/#page=12/);
    assert.doesNotMatch(task.body,/undefined|NaN|99999999/);
  }
  for (const [name,symbol] of [['xs','X_s'],['zt','Z_{TR}'],['rt','R_{TR}']]) {
    const frames = render(name).body.split('<ol class="fi-frames"')[1];
    const equations = [...frames.matchAll(/<annotation encoding="application\/x-tex">([^<]+)</g)].map(m=>m[1]);
    const ohms = Number(v[name])/1000;
    const inOhms = equations.indexOf(String.raw`${symbol}=${ohms}\ \Omega`);
    const conversion = equations.indexOf(String.raw`${symbol}=${ohms}\cdot1000`);
    assert.ok(inOhms >= 0 && conversion === inOhms+1,name);
    assert.ok(frames.split('data-final')[1].includes(`${v[name]} mΩ`),name);
  }
  assert.match(render('zk').body,/9\.2092 mΩ = 0\.0092092 Ω/);
  const z = render('zk');
  assert.equal(v.zkAngle,(Math.atan2(xt+xs,rt)*180/Math.PI).toFixed(2));
  assert.doesNotMatch(z.body+z.guideHtml,/פיתגורס|\\sqrt|איך מקלידים|data-calc/);
  const [input,output] = z.body.split('SHIFT → 2 → 3 → =');
  assert.ok(input.includes(`Z_k\\approx ${v.rt}+j${v.xt}+j${v.xs}`));
  assert.ok(output.includes(`${v.zk}\\angle ${v.zkAngle}^\\circ`));
  assert.match(render('xt').body,/X_\{TR\}=\\sqrt/);
  assert.match(render('ik').body,/0\.0092092 Ω/);
  assert.equal(render('model').options[render('model').correct],'בטור');
  assert.equal(render('path').options[render('path').correct],'הרשת והשנאי');
});

test('there is no keyboard or submission gate in the short-circuit walkthrough', () => {
  const dialog = readFileSync(new URL('../assets/fault-intro.mjs',import.meta.url),'utf8');
  for (const html of [dialog,...['path','model','xs','zt','rt','xt','zk','ik'].map(k => render(k).body)]) {
    assert.doesNotMatch(html,/<(?:input|textarea|form)\b|contenteditable|inputmode|checkNumber|fi-entry|data-calc|calc-press/);
  }
  assert.match(dialog,/data-skip/);
  assert.match(dialog,/data-watch/);
});

test('the optional 2018 film follows the shared solution and the hints do not spoil it', () => {
  const solo = independentCurrent(result(2018));
  const source = [...partA(2018).matchAll(/class="tex-block">([^<]+)</g)].map(m => text(m[1]));
  const steps = independentSteps(source);
  assert.equal(steps.length,10);
  assert.ok(steps[1].includes(String.raw`\frac{10\cdot16^2}{100\cdot25}`));
  assert.ok(steps[5].includes(String.raw`\frac{8\cdot161^2}{100\cdot10}`));
  assert.doesNotMatch(steps.join(' '),/0\.08/);
  assert.deepEqual(independentSteps(source.toReversed()),steps);
  assert.deepEqual(independentSteps([]),[]);
  const task = render('solo',{solo,steps});
  assert.match(task.body,/2018/);
  assert.equal(task.hints.length,4);
  assert.ok(![task.body,...task.hints].join('').includes(solo));
  assert.equal(task.solution.match(/data-frame /g).length,steps.length);
  checkPlayback(task.solution);
  assert.match(task.solution,/data-at-k/);
  assert.ok(task.solution.includes(solo+' A'));
  assert.doesNotMatch(task.body+task.solution,/<(?:input|textarea|form)\b|undefined/);
  const impedance = (.1/25+.08/10)*161**2;
  assert.equal((1.1*161000/Math.sqrt(3)/impedance).toFixed(2),solo);
});
