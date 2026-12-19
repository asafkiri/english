import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {workedStep, workedStart} from '../assets/podcast/worked-step.mjs';
import {bookletKeys, bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {rows} from '../assets/podcast/s26/short.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

test('seeking to a result includes its calculation without adjacent questions or future values',()=>{
  const lines=['P=1','Y=2x','=2\\cdot12','\\quad+4','\\approx28','Z=3'];
  assert.equal(workedStart(lines,4),1);
  assert.equal(workedStep(lines,4),'\\begin{gathered}'+lines.slice(1,5).join('\\\\')+'\\end{gathered}');
  assert.ok(!workedStep(lines,3).includes('28'));
  assert.equal(workedStep(lines,5),'Z=3');
});

test('the printed equations have a page, an explanation and valid display math',()=>{
  const keys=[...bookletKeys()];
  assert.ok(keys.length>=140);
  for(const key of keys){
    const {page,tex,detail}=bookletStep(...key.split('/'));
    assert.ok(page>=3 && page<=24 && detail.trim() && tex.trim(),key);
    katex.renderToString(tex,{throwOnError:true,strict:'ignore',displayMode:true});
  }
});

test('distinguish energy and squared loss hours, retain percentages and the logarithm sign',()=>{
  const equation=phase=>bookletStep('2026-spring-a-7',phase).tex;
  assert.ok(equation('tv').includes('T_V=\\frac{W_{ya}}{P_{\\max}}'));
  assert.ok(equation('equivalent').includes('S_i^2'));
  assert.match(equation('kelvin-calc'),/100.*K\\%/);
  assert.match(bookletStep('2026-spring-a-2','log').tex,/R=-.*\\ln.*U_C.*U_0/);
});

test('spring B Q5 shows the booklet form before abbreviating either current component',()=>{
  const question=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)))[4];
  const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
  const show=t=>{
    const [a,b=a]=rows.findLast(r=>r[0]<=t)[4].split(':').map(Number);
    return workedStep(lines,a,b);
  };
  assert.ok(show(862).includes('\\tan^{-1}(X/R)'));
  assert.ok(show(862).includes((Math.atan(9.473/2.286)*180/Math.PI).toFixed(2)));
  assert.match(show(876),/\\omega=2\\pi f.*360.*126/);
  assert.match(show(888),/\\omega t\\frac\{360\}\{2\\pi\}\+\\alpha-\\varphi_K.*\\theta-\\varphi.*26\.0695/);
  assert.ok(!show(888).includes('28.063'));
  assert.match(show(897),/28\.063/);
  assert.match(show(970),/i_a=-I_K.*\\alpha-\\varphi_K.*e\^\{-t\/\\tau\}.*21\.081/);
  assert.match(show(989),/49\.14/);
  assert.ok(formulaHelp(lines[41],'2026-spring-b-5').includes('עמ׳ 11'));
});
