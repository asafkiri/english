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

test('spring B Q5 keeps each printed current equation with its substitution after a seek',()=>{
  const id='2026-spring-b-5';
  const question=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)))[4];
  const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1].replaceAll('&amp;','&'));
  const phases=new Map(rows.map(row=>[row[1],row]));
  assert.equal(phases.size,rows.length);
  assert.ok(!phases.has(995));
  const pages=new Map([[0,12],[4,12],[8,12],[11,12],[14,12],[16,13],[47,11],[56,13],[72,11],[79,11],[84,11],[91,11]]);
  const seen=new Set();
  for(const [,phase,,,,page] of rows){
    const printed=bookletStep(id,phase);
    if(!printed)continue;
    const index=lines.indexOf(printed.tex);
    assert.equal(printed.page,pages.get(index),phase);
    assert.equal(Number(page),printed.page,phase);
    seen.add(index);
  }
  assert.deepEqual(seen,new Set(pages.keys()));
  const show=(phase,source)=>{
    const [time]=phases.get(phase);
    const [,key,,,range,page]=rows.findLast(r=>r[0]<=time+.01);
    assert.equal(key,phase);
    if(source!==undefined){
      const printed=bookletStep(id,key);
      assert.equal(printed?.page,11,phase);
      assert.equal(Number(page),printed.page);
      assert.equal(printed.tex,lines[source]);
      assert.ok(formulaHelp(printed.tex,id).includes('עמ׳ 11'));
    }
    assert.match(range,/^\d+(:\d+)?$/);
    const [a,b=a]=range.split(':').map(Number);
    return workedStep(lines,a,b);
  };
  const sourceAndTransformer=.4+Math.sqrt(7.68**2-1.28**2);
  const x=sourceAndTransformer+3/2;
  const r=1.28+(.3*(sourceAndTransformer+3)-1.28)/2;
  assert.match(show(862),/\\tan\^\{-1\}.*9\.472582.*2\.285887/);
  assert.ok(show(862).includes((Math.atan2(x,r)*180/Math.PI).toFixed(6)));
  assert.match(show(869,79),/\\omega=2\\pi f.*100\\pi.*\\tau.*9\.472582.*2\.285887/);
  assert.match(show(876,84),/\\omega t.*360.*2\\pi ft.*360.*0\.007.*126/);
  assert.equal(show(888,84),workedStep(lines,87,89));
  assert.match(show(888),/26\.069513.*126.*76\.432984.*49\.567016/);
  assert.doesNotMatch(show(888),/28\.062527/);
  assert.match(show(897,84),/26\.069513.*49\.567016.*28\.062527/);
  assert.match(lines[91],/i_a=-\\sqrt2.*\\alpha-\\varphi_K.*e\^\{-\\frac\{t\}\{\\tau\}\}/);
  assert.doesNotMatch(show(960),/21\.080694/);
  assert.match(show(969,91),/36\.867859.*76\.432984.*0\.588204.*21\.080694/);
  assert.doesNotMatch(show(969),/49\.14/);
  assert.match(show(989,72),/i_R.*28\.062527.*21\.080694.*49\.14/);
});
