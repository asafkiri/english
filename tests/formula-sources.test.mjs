import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {formulaHelp, readingFormulas} from '../assets/formula-sources.mjs';

const raw=String.raw;
const paper=id=>JSON.parse(readFileSync(new URL('../content/exams/2025/'+id+'.json',import.meta.url)))[3];
test('the two hospital papers derive the voltage drop from the same table with separate substitutions',()=>{
  for (const reform of [false,true]) {
    const name='spring-b'+(reform?'-reform':'');
    const qid='2025-'+name+'-4';
    const solution=paper(name).solution;
    const output=readingFormulas(solution,qid);
    const steps=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>formulaHelp(m[1],qid)).filter(Boolean);
    assert.ok(steps.length>=13);
    const drop=steps.filter(s=>s.includes('formula-more'));
    assert.equal(drop.length,1);
    const html=drop[0];
    for (const phrase of ['עמ׳ 7','הספקי קטעים','\\sum_i','\\underbrace','\\boxed','\\sqrt3','2\\rho','\\Delta U_r']) assert.ok(html.includes(phrase),phrase);
    assert.match(html,reform?/276600/:/276200/);
    assert.doesNotMatch(html,reform?/276200/:/276600/);
    const [p,q,l,n]=reform?[276600,125645,60,3]:[276200,126371,80,4];
    const dropV=(p*.022*l/(95*n)+q*.08*l/(1000*n))/400;
    assert.ok(html.includes(dropV.toFixed(4)));
    assert.ok(output.includes('<details class="formula-help"><summary><span class="tex-block">'));
    assert.ok(!output.includes('<details class="formula-help" open'));
    assert.ok(steps.some(s=>s.includes('תקנה 6(א)')));
    assert.ok(steps.some(s=>s.includes('למה דווקא טנגנס')));
    assert.equal(steps.filter(s=>s.includes('מוליכים במקביל בתקנה')).length,2);
    assert.equal(steps.filter(s=>s.includes('אחרי הזרם כשהזנה')).length,1);
  }
});
test('only reviewed formulas get help and shared equations do not inherit a different exam’s numbers',()=>{
  const other='2026-spring-a-2';
  const shared=formulaHelp(raw`\Delta U\approx\frac{PR+QX}{U}`,other);
  assert.match(shared,/מפל מתח בוולטים/);
  assert.doesNotMatch(shared,/276200|276600|3\.7036|3\.7053/);
  for (const tex of [raw`\Delta U=\frac{PR-QX}{U}`,raw`I_B=\frac{S^*}{\sqrt3U}`,raw`\Delta U\approx3.704`]) {
    assert.equal(formulaHelp(tex,other),'');
  }
  const untouched='<div class="tex-block">x=y</div><p>test</p>';
  assert.equal(readingFormulas(untouched,other),untouched);
});
