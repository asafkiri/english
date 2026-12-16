import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {labTask} from '../assets/fault-lab.mjs';
import {readChapter} from '../assets/fault-chapters.mjs';
import '../assets/search.js';

const read = path => JSON.parse(readFileSync(new URL('../content/'+path+'.json',import.meta.url)));
const text = s => s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&');
const cells = (html,tag) => [...html.matchAll(new RegExp('<'+tag+'[^>]*>(.*?)</'+tag+'>','gs'))]
  .map(m => ({textContent:text(m[1])}));

// Only expose the exam nodes used by the reader, directly from the bank.
function card(id,number) {
  const q = read('exams/'+id).find(q => q.number===number);
  const parts = q.solution.split('class="worked-part"').slice(1).map(html => {
    const body = html.match(/<tbody>(.*?)<\/tbody>/s)?.[1];
    const footer = html.match(/<tfoot>(.*?)<\/tfoot>/s)?.[1];
    const result = html.split('class="worked-result">')[1] || '';
    const table = body && {
      querySelectorAll: s => s==='tbody tr' ?
        [...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(m => ({cells:cells(m[1],'td')})) :
        cells(footer,'th')
    };
    const pieces = {
      summary:html.match(/<summary>(.*?)<\/summary>/s)?.[1],
      '.worked-result':result,
      '.worked-result .worked-answer-text':result.match(/class="worked-answer-text">(.*?)<\/span>/s)?.[1],
      '.worked-result bdi':result.match(/<bdi[^>]*>(.*?)<\/bdi>/s)?.[1],
      '.angle-step':html.match(/class="angle-step"[^>]*>(.*?)<\/div>/s)?.[1]
    };
    for (const [,name,paragraph] of html.matchAll(/<p data-fault-comparison="([^"]+)">(.*?)<\/p>/gs)) {
      pieces[`[data-fault-comparison="${name}"]`] = paragraph;
    }
    return {
      querySelector:s => s==='table.data'?table:pieces[s] && {textContent:text(pieces[s])},
      querySelectorAll:() => [...html.matchAll(/class="tex-block">([^<]+)</g)].map(m =>
        ({closest:()=>null,querySelector:()=>null,textContent:text(m[1])})).reverse()
    };
  });
  return {querySelectorAll:() => parts.reverse()};
}

const summer = card('2023/summer-a',1);
const network = card('2018/summer-a',1);
const spring = card('2023/spring-a',3);
const tex = (src,displayMode) => katex.renderToString(src,{displayMode,throwOnError:true});
function film(key,host,expected,page) {
  const values = readChapter(key,host);
  const task = labTask(key,values,tex,n=>'#page='+n);
  assert.ok(task,key);
  const {body,guideHtml} = task;
  const steps = [...body.matchAll(/data-frame hidden><span>([^<]+)<\/span>/g)];
  assert.ok(steps.length>=2,key);
  assert.deepEqual(body.match(/data-story="([^"]+)"/)[1].split('|').slice(0,-1),steps.map(m=>m[1]));
  assert.match(body,/data-skip/);
  assert.doesNotMatch(body+guideHtml,/undefined|NaN|<input|<textarea|katex-error/);
  assert.ok(guideHtml.includes('#page='+page),key);
  assert.ok(text(body.split('data-final')[1]).includes(expected),key+' '+expected);
  return body;
}

test('summer 2023 B–F follow the bank table, the compensated load and the original fault current',()=>{
  const {boards,p,q} = readChapter('row',summer);
  const sum = fn => boards.reduce((acc,b)=>acc+fn(b),0);
  const active = sum(b=>b.s*b.pf);
  const reactive = sum(b=>b.s*Math.sqrt(1-b.pf**2));
  assert.equal(active.toFixed(2),p);
  assert.equal(reactive.toFixed(2),q);
  const load = active/0.94;
  const qc = reactive-active*Math.tan(Math.acos(0.94));
  const angle = (Math.acos(boards[0].pf)*180/Math.PI).toFixed(5);
  const firstBoard = film('row',summer,angle,6);
  const total = film('sum',summer,q,6);
  assert.doesNotMatch(firstBoard+total,/P_\{\d|Q_\{\d|לחוד|SHIFT → cos|איך מקלידים/);
  const terms = total.split('SHIFT → 2 → 4 → =');
  assert.equal(terms.length,2);
  for (const {s,pf} of boards) assert.ok(terms[0].includes(String.raw`${s}\angle\cos^{-1}(${pf})`));
  assert.equal(terms[0].split('{}+').length,4);
  assert.ok(terms[1].includes(p+'+j'+q));
  assert.ok(terms[1].includes(p+' kW') && terms[1].includes(q+' kvar'));
  film('compensate',summer,qc.toFixed(2),16);
  film('rating',summer,(qc*(480/400)**2).toFixed(2),16);
  film('loading',summer,(100*load/1250).toFixed(2),6);
  const fault = readChapter('paths',summer).result.match(/([\d.]+)\s*kA/)[1];
  film('thermal',summer,fault,14);
  assert.ok(film('backup',summer,'הפסדי ריקם',21).includes((100*load/630).toFixed(2)));
  film('weights',summer,'S_2&gt;S_1',21);
  const first = load*(630/5)/(630/5+630/4.7);
  assert.ok(film('share',summer,first.toFixed(2),21).includes((load-first).toFixed(2)));
  assert.equal(readChapter('sum',null),null);
  assert.equal(labTask('thermal',{chapter:true,lines:[],result:''},tex,String),null);
});

test('both transformer screens use the printed page 21 order, including the repeated first fraction',()=>{
  const rule = String.raw`S_1=\frac{S_T}{\dfrac{S_{1n}}{U_{K1\%}}+\dfrac{S_{2n}}{U_{K2\%}}}\cdot\frac{S_{1n}}{U_{K1\%}}`;
  const applied = String.raw`S_1=\frac{600.106}{\dfrac{630}{5}+\dfrac{630}{4.7}}\cdot\frac{630}{5}`;
  for (const key of ['weights','share']) {
    const data = readChapter(key,summer);
    const {body,guideHtml} = labTask(key,data,tex,n=>'#page='+n);
    assert.ok(data.lines.includes(rule) && data.lines.includes(applied));
    assert.ok(body.includes(rule) && guideHtml.includes(rule));
    assert.match(guideHtml,/#page=21/);
    assert.doesNotMatch(body+guideHtml+data.lines.join(' '),/w_[{12i]|w[₁₂]|משקל|134\.043/);
    if (key==='share') {
      assert.ok(body.indexOf(applied)>body.indexOf(rule));
      assert.ok(body.indexOf('S_2=S_T-S_1')>body.indexOf(applied));
    }
    assert.equal(labTask(key,{...data,lines:data.lines.filter(l=>l!==rule)},tex,String),null);
  }
});

test('part D separates the given time from the class assumption and cancels only equal times',()=>{
  const data = readChapter('thermal',summer);
  const {body,guideHtml,more} = labTask('thermal',data,tex,n=>'#page='+n);
  const current = readChapter('paths',summer).result.match(/([\d.]+)\s*kA/)[1];
  const heat = Math.round(Number(current)**2);
  const raw = String.raw;
  const [steps,answer] = body.split('data-final');
  assert.doesNotMatch(body,/761|Icw|mathrm\{cw\}|קילו ולא מגה|760\.93|NaN/);
  const order = ['I_{th}=?','בסוגריים בסעיף ד׳','t_{cut}=1','לפי הנחיית הכיתה','t_{ref}=1',
    raw`I_{th}^2\cdot t_{ref}\ge I_k^2\cdot t_{cut}`,
    raw`I_{th}^2\cdot1\ge${current}^2\cdot1`,
    raw`I_{th}^2\ge ${current}^2`];
  let prev = -1;
  for (const line of order) {
    const pos = steps.indexOf(line,prev+1);
    assert.ok(pos>prev,line);
    prev=pos;
  }
  assert.ok(answer.includes(raw`I_{th}\ge ${current}`) && answer.includes('kA') && answer.includes('לשנייה אחת'));
  assert.ok(guideHtml.includes(raw`A=\sqrt{\frac{\boxed{I_K^2\cdot t}}{k^2}}`));
  assert.match(guideHtml,/עמידות בהלם טרמי/);
  assert.match(guideHtml,/#page=14/);
  assert.match(more,/נתון רק משך הקצר/);
  assert.doesNotMatch(more,/<details[^>]* open|undefined|NaN|katex-error|<input/);
  const extra = more.split('class="fi-units">')[1];
  assert.ok(extra.includes(raw`${heat}\,(\mathrm{kA})^2\!\cdot\!\mathrm{s}=${heat}\cdot10^6`));
  assert.ok(extra.includes(raw`\sqrt{\frac{${(Number(current)**2).toFixed(6)}}{1}}`));
  assert.match(extra,/למה קילו ולא מגה/);
  assert.ok(extra.replaceAll(raw`\,`,"").includes(String(Math.round((Number(current)*1000)**2))));
  for (const seconds of ['2','1.5']) {
    const changed = data.lines.map(s=>s.replace('cdot1','cdot'+seconds));
    assert.equal(labTask('thermal',{...data,lines:changed},tex,String),null);
  }
});

test('the alternative I²t note shows the printed source before the calculation and distinguishes the classroom rule',()=>{
  const {more} = labTask('thermal',readChapter('thermal',summer),tex,n=>'#page='+n);
  const note = more.split('class="fi-units">')[1].split('</details>')[0];
  const current = readChapter('paths',summer).result.match(/([\d.]+)\s*kA/)[1];
  const raw = String.raw;
  let pos = -1;
  for (const step of ['פברואר 2026', '#page=14', 'פסי צבירה', 'עמידות בהלם טרמי',
    raw`A=\sqrt{\frac{\boxed{I_K^2\cdot t}}{k^2}}`,
    raw`I_k^2\cdot t_{cut}=${current}^2\cdot1`, (Number(current)**2).toFixed(6),
    'בכיתה', raw`I_{th}^2\cdot t_{ref}\ge I_k^2\cdot t_{cut}`,
    raw`I_{th}\ge\sqrt{\frac{I_k^2\cdot t_{cut}}{t_{ref}}}`,
    raw`I_{th}\ge ${current}\,\mathrm{kA}`]) {
    pos = note.indexOf(step,pos+1);
    assert.notEqual(pos,-1,step);
  }
});

test('the optional half-second film changes only fault duration, keeping the one-second reference',()=>{
  const current = readChapter('paths',summer).result.match(/([\d.]+)\s*kA/)[1];
  const {more} = labTask('thermal',readChapter('thermal',summer),tex,String);
  const example = more.split('class="fi-different">')[1].split('</details>')[0];
  assert.match(example,/מה קורה אם הזמנים שונים/);
  assert.match(example,/דוגמה בלבד/);
  assert.match(example,/data-skip/);
  assert.ok(example.includes(String.raw`I_{th}^2\cdot1\ge ${current}^2\cdot0.5`));
  assert.ok(example.split('data-final')[1].includes((Number(current)/Math.sqrt(2)).toFixed(2)));
  assert.ok(example.includes('M55 18H128') && example.includes('M55 51H201'));
});

test('summer 2018 shows the handbook rule and one transformer before combining T4 and T5',()=>{
  const values = readChapter('reflect',network);
  const {body,guideHtml} = labTask('reflect',values,tex,n=>'#page='+n);
  const rule = String.raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`;
  const frames = [...body.matchAll(/<annotation encoding="application\/x-tex">([^<]+)</g)].map(m=>m[1]);
  assert.deepEqual(frames.slice(2,8),[
    rule, String.raw`X_{T4}=\frac{7\cdot22^2}{100\cdot6}`,
    String.raw`X_{T4}=X_{T5}=5.64666\ldots\,\Omega`,
    String.raw`X_{45}=\frac{X_{T4}}{2}`,
    String.raw`X_{45}=\frac{5.64666\ldots}{2}`,
    String.raw`X_{45}\approx2.82333\,\Omega`
  ]);
  assert.ok(guideHtml.includes(rule) && guideHtml.includes('#page=12'));
  assert.doesNotMatch(frames.join(' '),/0\.07|2\\cdot6/);
  assert.equal(labTask('reflect',{...values,lines:values.lines.filter(l=>l!==rule)},tex,String),null);
});

test('Spring 2023 shows the generator, each transformer and both currents before adding them',()=>{
  const g=film('generators',spring,'0.18',12);
  const tr=film('transformers',spring,'0.11953125',12);
  const currents=film('paths',spring,'76.04',11);
  assert.ok(g.includes(String.raw`\frac{8\cdot15^2}{100\cdot100}`));
  for (const pct of ['8','8.5']) assert.ok(tr.includes(String.raw`\frac{${pct}\cdot15^2}{100\cdot160}`));
  const frames = [...currents.matchAll(/<annotation encoding="application\/x-tex">([^<]+)</g)].map(m=>m[1]);
  assert.equal(frames[0],String.raw`I_{2A}=\frac{1.1\cdot15}{\sqrt3\cdot0.18}`);
  assert.ok(frames.includes(String.raw`I_{1A}=\frac{1.1\cdot15}{\sqrt3\cdot0.41203125}`));
  assert.equal(frames.filter(line=>line.includes('1.1')).length,2);
  const voltage=1.1*15/Math.sqrt(3), direct=voltage/.18, lower=voltage/(.18+.1125+.11953125);
  const addition=direct.toFixed(6)+'+'+lower.toFixed(6);
  assert.match(frames.join(' ').replaceAll(String.raw`\,{+}\,`,'+'),/52\.923775.*0\.18\+0\.1125\+0\.11953125.*23\.120284/);
  assert.ok(frames.at(-2).includes(addition));
  assert.ok(frames.at(-1).includes((direct+lower).toFixed(5)));
  assert.ok(labTask('paths',readChapter('paths',spring),tex,String).guideHtml.includes(String.raw`\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`));
  assert.equal(labTask('generators',{...readChapter('generators',spring),lines:[]},tex,String),null);
});

test('2018 follows the parallel lines through M and spring 2023 uses the two paths to BB2',()=>{
  const base = 1.1/Math.sqrt(3);
  const l = 0.1*161**2/25+0.08*161**2/10+1.75;
  const ratio = (22/161)**2;
  const x = l*ratio+0.07*22**2/12+2.1;
  const r = 3.5*ratio+4.2;
  const m = base*22000/Math.hypot(x,r);
  const atL = film('lines',network,(base*161000/Math.hypot(l,3.5)).toFixed(2),11);
  film('reflect',network,'Z_M',13);
  const atM = film('atM',network,m.toFixed(2),11);
  for (const [body,real,imag,places] of [[atL,3.5,l,5],[atM,r,x,4]]) {
    assert.doesNotMatch(body,/פיתגורס|\\sqrt\{|מחברים את ההתנגדויות|מחברים את ההיגבים/);
    const [input,output] = body.split('SHIFT → 2 → 3 → =');
    assert.ok(input.includes(+real.toFixed(5)+'+j'+(+imag.toFixed(5))));
    const angle = (Math.atan2(imag,real)*180/Math.PI).toFixed(2);
    assert.ok(output.includes(Math.hypot(real,imag).toFixed(places)+String.raw`\angle ${angle}^\circ`));
  }
  assert.ok(atL.includes('j311.052+(3.5+j1.75)'));
  assert.ok(atM.includes('(0.06535+j5.84068)') && atM.includes('+j2.82333') && atM.includes('+(4.2+j2.1)'));
  assert.equal((r/x).toFixed(1),'0.4');
  film('shock',network,(Math.SQRT2*1.3*m/1000).toFixed(2),13);
  const a = base*15*(1/.18+1/(.18+.1125+.11953125));
  film('paths',spring,a.toFixed(2),11);
  film('dynamic',spring,(Math.SQRT2*2*a).toFixed(1),14);
});

test('spring 2023 chooses the fault side before adding impedances and converts A to B exactly once',()=>{
  const task = key => labTask(key,readChapter(key,spring),tex,n=>'#page='+n);
  for (const [key,answer] of [['sideA','15 kV'],['checkA','לא'],['sideB','(400/15)²'],['convertB','לא']]) {
    const item = task(key);
    assert.equal(item.options[item.correct],answer,key);
    assert.equal(item.responses.length,item.options.length);
    assert.match(item.guideHtml,/#page=13/);
    assert.ok(item.guideHtml.replaceAll('&#x27;',"'").includes(String.raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`));
    assert.doesNotMatch(item.body+item.guideHtml+item.responses.join(''),/undefined|NaN|katex-error|<input/);
  }
  const atA = task('checkA').body;
  assert.match(atA,/data-station-side="A"/);
  assert.match(task('sideB').body,/data-station-side="B"/);
  const scaled = task('convertB');
  const ratio = (400/15)**2;
  const [g,t1,t2] = [.18,.1125,.11953125].map(x => {
    assert.ok(atA.includes(x+String.raw`\ \Omega`));
    const value = Math.round(x*ratio);
    assert.ok(scaled.body.includes(x+String.raw`\left(\frac{400}{15}\right)^2=`+value+String.raw`\,\Omega`));
    return value;
  });
  for (const note of scaled.responses) {
    assert.ok(note.includes(String.raw`X_{T1,B}=\frac{8\cdot400^2}{100\cdot160}`));
    assert.ok(note.includes('X_{T1,B}='+t1+String.raw`\ \Omega`));
  }
  const b = task('pathsB');
  assert.match(b.guideHtml,/#page=11/);
  for (const x of [t1,t2]) assert.ok(b.body.includes(String.raw`\frac{1.1\cdot400}{\sqrt3(`+g+'+'+x+')}'));
  const total = 1.1*400/Math.sqrt(3)*(1/(g+t1)+1/(g+t2));
  assert.ok(b.body.includes(total.toFixed(3)+String.raw`\,\mathrm{kA}`));
  assert.equal(labTask('pathsB',{...readChapter('pathsB',spring),maxRule:null},tex,String),null);
});

test('2018 part D reuses the shared qualitative comparison without calculating fault currents',()=>{
  const values = readChapter('compareNK',network);
  assert.ok(values);
  assert.equal(values.answerValue,'Iₖ(N) > Iₖ(K)');
  assert.equal(values.lines.length,0);
  assert.match(values.comparison.k,/T1.*10/);
  assert.match(values.comparison.n,/T2.*T3.*במקביל.*6/);
  assert.match(values.comparison.reactance,/8%.*16 ק״ו.*היגב.*המחולל נשאר משותף/);
  assert.match(values.comparison.voltage,/115.*161.*עבור אותו הספק קצר/);
  const task = labTask('compareNK',values,tex,n=>'#page='+n);
  assert.ok(task);
  const frames = task.body.split('<ol class="fi-frames"')[1];
  assert.equal((frames.match(/class="fi-explanation"/g) || []).length,4);
  assert.doesNotMatch(frames,/class="fi-equation"|katex|517\.|328\.|1\.575|<kbd/);
  assert.match(frames,/Iₖ\(N\) &gt; Iₖ\(K\)/);
  assert.match(task.body,/שני מקרי קצר נפרדים/);
  assert.match(task.guideHtml,/#page=12/);
  assert.match(task.more,/סעיף ד׳ המקורי.*ללא חישוב/);
  const changed = {...values,comparison:{...values.comparison,k:'הסבר מעודכן < מהמקור'}};
  const updated = labTask('compareNK',changed,tex,String).body;
  assert.match(updated,/הסבר מעודכן &lt; מהמקור/);
  assert.ok(!updated.includes(values.comparison.k));
  assert.equal(labTask('compareNK',{...values,comparison:{...values.comparison,n:''}},tex,String),null);
});

test('the lesson is found through both parts of the exam without duplicate links',()=>{
  for (const term of ['פסי צבירה','קבלים','שנאים','חיבור וקטורי','שיקוף עכבות']) {
    const found = globalThis.studySearch.destinations(term,read('catalog').topics,read('exams/catalog'));
    assert.equal(found.filter(x=>x.href==='#/power-systems/8').length,1,term);
  }
});
