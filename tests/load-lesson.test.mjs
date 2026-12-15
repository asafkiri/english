import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {chapters,exercises,makeRows,checks} from '../assets/load-intro.mjs';
import {art,scan} from '../assets/load-visuals.mjs';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const lesson=read('content/power-systems/lesson-04.html');
const questions=exercises.map(({id})=>{
  const [year,season,date,number]=id.split('-');
  return JSON.parse(read(`content/exams/${year}/${season}-${date}.json`)).find(q=>q.number===+number);
});
const equations=questions.map(({solution})=>{
  const pairs=[...solution.matchAll(/<div data-load-eq="(\w+)">((?:<div class="tex-block">[^<]+<\/div>)+)<\/div>/g)];
  const map=Object.fromEntries(pairs.map(([,key,html])=>[key,
    [...html.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&lt;','<'))]));
  assert.equal(Object.keys(map).length,solution.split('data-load-eq=').length-1);
  return map;
});
const coverage={
  '1start':'chain limit test warm magnet thermalSet magnetSet',
  '1select':'series pickup delay near above arc isolate signal clear',
  '1a':'loads compressors angle reactive pump fan light sumP sumQ vector grow choose',
  '1b':'rating va transformer tray base temp pair two trio three split',
  '1c':'proposal pvcBase pvcTemp pvc',
  '1d':'measure units neutral earth ratio lineUnits lineFault',
  '2a':'room area cell spacing layout wall plan',
  '2b':'heightScan meters height rk ceiling walls eta',
  '2flux':'lux flux one solid intensity',
  '2c':'efficacy lamp watts kw count',
  '2branch':'single branchP branchI branchTable branchCheck branchTest',
  '2main':'all main compare mainTable mainCheck mainTest',
  '2board':'boardTop boardOne boardAll'
};

test('lesson 4 links to both complete bank questions in order and has seven distinct parts',()=>{
  const ids=['2026-summer-a-5','2026-spring-b-6'];
  assert.deepEqual(exercises.map(e=>e.id),ids);
  assert.deepEqual([...lesson.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.deepEqual(chapters.map(c=>c.key),Object.keys(coverage));
  assert.deepEqual(ids.map(id=>[...new Set(chapters.filter(c=>!c.theory&&c.id===id).map(c=>c.letter))].join('')),['אבגד','אבג']);
  assert.match(lesson,/id="first-steps" data-load-intro/);
  assert.equal(globalThis.studySearch.destinations('שיעור פרטי 4',JSON.parse(read('content/catalog.json')).topics,
    JSON.parse(read('content/exams/catalog.json')))[0].href,'#/power-systems/4/first-steps');
});

test('each step uses an original, shared figure or drawing, with valid math and a check per chapter',()=>{
  const shared='near above two three wall plan boardTop boardOne boardAll'.split(' ');
  const originals='loads rating proposal measure lineUnits room heightScan ceiling walls eta lux efficacy'.split(' ');
  for(const c of chapters){
    const [prompt,a,b,correct,feedback]=checks[c.key];
    assert.ok(prompt && a && b && a!==b && [0,1].includes(correct) && feedback);
    const question=questions[c.number-1];
    const {rows}=makeRows(c,equations[c.number-1],'result');
    assert.equal(rows.map(r=>r.view).join(' '),coverage[c.key]);
    if(c.method) assert.ok(question.solution.includes('data-class-work="'+c.method+'"'));
    for(const row of rows){
      assert.ok(row.label && row.note);
      for(const line of row.math) katex.renderToString(line,{throwOnError:true,strict:'ignore'});
      if(!c.theory){
        const crop=scan({src:c.id,getAttribute:k=>question.original[0][k]},c,row.view);
        assert.ok(crop.includes(c.id)&&crop.includes('<rect')&&!/undefined|NaN/.test(crop));
      }
      if(shared.includes(row.view)||originals.includes(row.view))continue;
      const drawing=art(row,c);
      assert.match(drawing,/<svg .*aria-label=|<table /,row.view);
      assert.doesNotMatch(drawing,/NaN|undefined|Infinity/,row.view);
    }
  }
});

function verify(q,key,n,digits=2){
  const answer=equations[q][key].join('').replaceAll('{,}','');
  assert.ok(answer.includes(n.toFixed(digits)),key+' '+answer);
}
test('cold store sums complex loads, reserves once, regroups cables and flags the line voltage mismatch',()=>{
  const P=[8*45*.75,15*10*.8,36*2*.6,10*.5],pf=[.84,.82,.80,.95];
  const Q=P.reduce((sum,p,i)=>sum+p*Math.tan(Math.acos(pf[i])),0);
  const S=Math.hypot(P.reduce((a,b)=>a+b),Q);
  verify(0,'qSum',Q,3);
  verify(0,'vector',S);
  verify(0,'growth',S*1.1);
  assert.ok(S*1.1>500&&S*1.1<630);
  const current=630000/(Math.sqrt(3)*400);
  verify(0,'transformer',current);
  verify(0,'two',2*490*.91*.88);
  verify(0,'three',3*490*.91*.82);
  verify(0,'pvc',2*384*.84*.88);
  assert.ok(2*490*.91*.88<current&&3*490*.91*.82>current);
  verify(0,'lineFault',3830*.060,1);
  verify(0,'lineFault',400/.060/1000);
});

test('the classroom lighting method retains the percent, hemisphere, and three balanced circuits',()=>{
  const flux=500*25*45*100/(.65*63);
  verify(1,'flux',flux);
  verify(1,'one',flux/45);
  assert.ok(equations[1].solid[0].includes('\\frac{4\\pi}{2}'));
  verify(1,'intensity',flux/45/(2*Math.PI));
  verify(1,'lamp',flux/45/122,3);
  assert.ok(equations[1].count[0].includes('\\frac{45}{3}=15'));
  verify(1,'branchI',15*250/(230*.96));
  verify(1,'main',45*250/(Math.sqrt(3)*400*.96));
});
