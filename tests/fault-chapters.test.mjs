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
      '.angle-step':html.match(/class="angle-step"[^>]*>(.*?)<\/div>/s)?.[1]
    };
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
  film('row',summer,boards[0].q,6);
  film('sum',summer,q,6);
  film('compensate',summer,qc.toFixed(2),16);
  film('rating',summer,(qc*(480/400)**2).toFixed(2),16);
  film('loading',summer,(100*load/1250).toFixed(2),6);
  const fault = readChapter('paths',summer).result.match(/([\d.]+)\s*kA/)[1];
  assert.ok(film('thermal',summer,fault,14).includes(String(Math.round(fault**2))));
  assert.ok(film('backup',summer,'הפסדי ריקם',21).includes((100*load/630).toFixed(2)));
  film('weights',summer,'w_2',21);
  const first = load*(630/5)/(630/5+630/4.7);
  assert.ok(film('share',summer,first.toFixed(2),21).includes((load-first).toFixed(2)));
  assert.equal(readChapter('sum',null),null);
  assert.equal(labTask('thermal',{chapter:true,lines:[],result:''},tex,String),null);
});

test('2018 follows the parallel lines through M and spring 2023 uses the two paths to BB2',()=>{
  const base = 1.1/Math.sqrt(3);
  const l = 0.1*161**2/25+0.08*161**2/10+1.75;
  const ratio = (22/161)**2;
  const x = l*ratio+0.07*22**2/12+2.1;
  const r = 3.5*ratio+4.2;
  const m = base*22000/Math.hypot(x,r);
  film('lines',network,(base*161000/Math.hypot(l,3.5)).toFixed(2),11);
  film('reflect',network,'Z_M',13);
  film('atM',network,m.toFixed(2),11);
  assert.equal((r/x).toFixed(1),'0.4');
  film('shock',network,(Math.SQRT2*1.3*m/1000).toFixed(2),13);
  const a = base*15*(1/.18+1/(.18+.1125+.11953125));
  film('paths',spring,a.toFixed(2),11);
  film('dynamic',spring,(Math.SQRT2*2*a).toFixed(1),14);
});

test('the lesson is found through both parts of the exam without duplicate links',()=>{
  for (const term of ['פסי צבירה','קבלים','שנאים']) {
    const found = globalThis.studySearch.destinations(term,read('catalog').topics,read('exams/catalog'));
    assert.equal(found.filter(x=>x.href==='#/power-systems/8').length,1,term);
  }
});
