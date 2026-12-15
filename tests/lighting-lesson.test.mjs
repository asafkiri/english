import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,exercises,checks,makeRows} from '../assets/lighting-intro.mjs';
import {art} from '../assets/lighting-visuals.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const raw=read('content/power-systems/lesson-02.html');
const printed=read('power-systems/2/index.html');
const ids=['2026-spring-b-6','2022-summer-b-5','2024-summer-a-9'];
const bank=ids.map(id=>{
  const [year,season,sitting,number]=id.split('-');
  const question=JSON.parse(read('content/exams/'+year+'/'+season+'-'+sitting+'.json')).find(q=>q.number===Number(number));
  const {solution}=question;
  const eq={},values={};
  for(const [,key,body] of solution.matchAll(/<div data-(?:light|load)-eq="(\w+)">((?:<div class="tex-block">[^<]+<\/div>)+)<\/div>/g)){
    (eq[key]??=[]).push(...Array.from(body.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]));
  }
  for(const [,key,val] of solution.matchAll(/data-light-value="(\w+)">([\d.]+)/g))values[key]=val;
  return {eq,values,question};
});
const rows=c=>makeRows(c,bank[c.number-1].eq,bank[c.number-1].values,'class result').rows;
const coverage={
  '1intro':'input emit aim receive',
  '1height':'direct effective directIndex indirect',
  '1ratio':'bounds ratio isolate quarter',
  '1a':'room proportion area cell spacing layout length wall plan',
  '1b':'heightScan meters height rk ceiling walls eta',
  '1flux':'lux unknown flux one solid intensity',
  '1c':'efficacy lamp watts kw count',
  '1branch':'single branchP branchI branchTable branchCheck branchTest',
  '1main':'all main compare mainTable mainCheck mainTest',
  '1board':'boardTop boardOne boardAll',
  '2a':'hall convert clearance index column cross',
  '2eta':'low high mid mercury dust',
  '2power':'surface fixtureCount fixtureFlux efficiency nominal',
  '2b':'directions globe candela',
  '2c':'supply totalW toKW line',
  '2d':'divide parallel firstThree allNine',
  '2table':'install temp bundle singleCu threeCu',
  '2check':'outletSafe mainSafe testOut testIn',
  '3a':'fixed across down plan',
  '3sum':'fixedHeight side oneRay fourRays precision',
  '3b':'half photons identical singleW fourW',
  '3c':'target missing mobileHeight cube root arc',
  '3wall':'near center wall verify',
  '3d':'direction patch move'
};
test('lighting uses three unmodified exam scans and all eleven parts in class order',()=>{
  assert.deepEqual(exercises.map(e=>e.id),ids);
  for(const html of [raw,printed])assert.deepEqual([...html.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.doesNotMatch(raw,/worked-example|bank-answer|\/originals\//);
  assert.deepEqual(bank.map(b=>b.question.page),[6,7,10]);
  assert.equal((printed.match(/<summary>הצג פתרון<\/summary>/g)||[]).length,3);
  assert.deepEqual(ids.map(id=>[...new Set(chapters.filter(c=>!c.theory&&c.id===id).map(c=>c.letter))].join('')),['אבג','אבגד','אבגד']);
  assert.deepEqual([...new Set(chapters.filter(c=>c.supplement).map(c=>c.number+c.letter))],['1ג','2ג','2ד']);
  assert.equal(globalThis.studySearch.destinations('שיעור פרטי 2',JSON.parse(read('content/catalog.json')).topics,
    JSON.parse(read('content/exams/catalog.json')))[0].href,'#/power-systems/2/first-steps');
  for(const [,key] of raw.matchAll(/data-fault-step="(.*?)"/g))assert.ok(coverage[key]);
  assert.match(raw,/id="first-steps" data-lighting-intro/);
});
test('each process has explicit visual steps, a prediction, and renderable math',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.keys(coverage));
  const borrowed=new Set('hall column cross low high mid mercury dust directions firstThree allNine fixed across down plan side identical mobileHeight center wall'.split(' '));
  for(const c of chapters){
    const [question,a,b,correct,why]=checks[c.key];
    assert.ok(question&&a&&b&&a!==b&&[0,1].includes(correct)&&why);
    const steps=rows(c);
    assert.equal(steps.map(r=>r.view).join(' '),coverage[c.key]);
    if(c.method)assert.ok(bank[c.number-1].question.solution.includes('data-class-work="'+c.method+'"'));
    for(const row of steps){
      assert.ok(row.label&&row.note&&row.view);
      for(const line of row.math){
        assert.doesNotMatch(line,/undefined|NaN|Infinity|\\mathrm A\\,\\mathrm A/);
        katex.renderToString(line,{throwOnError:true,strict:'ignore'});
      }
      if(!c.shared&&!borrowed.has(row.view)){
        const drawing=art(row);
        assert.match(drawing,/<svg .*aria-label=|<table /,row.view);
        assert.doesNotMatch(drawing,/undefined|NaN|Infinity/);
      }
    }
  }
  for(const path of ['assets/lighting-intro.mjs','assets/lighting-visuals.mjs'])assert.doesNotMatch(read(path),/setTimeout|setInterval|requestAnimationFrame/);
});
test('lighting keeps percentages, one lamp versus the installation, and circuit grouping separate',()=>{
  const [workshop,hall]=bank.map(b=>b.eq);
  const first=500*25*45*100/(.65*63*45);
  assert.ok(workshop.intensity.join('').includes((first/(2*Math.PI)).toFixed(2)));
  assert.ok(workshop.lamp.join('').includes((first/122).toFixed(3)));
  assert.ok(workshop.count.join('').includes('=15'));
  const index=(2*25+40)/(6*(7-.2-.8)),eta=60+(index-2)/(3-2)*(66-60);
  assert.equal(index,2.5);
  assert.equal(eta,63);
  const flux=600*25*40*100/(45*eta*.8);
  assert.ok(hall.percent.every(line=>line.includes('100')));
  assert.ok(hall.one.join('').replaceAll('\\,','').includes(flux.toFixed(2)));
  assert.ok(hall.power.join('').includes((flux/106).toFixed(2)));
  assert.ok(hall.full[0].includes((flux/(4*Math.PI)).toFixed(0)));
  assert.ok(hall.line.join('').includes((45*250/(Math.sqrt(3)*400*.92)).toFixed(2)));
  assert.ok(hall.branch[0].includes((5*250/(230*.92)).toFixed(2)));
  assert.ok(hall.outlet[0].includes((23*.7).toFixed(1)));
  assert.ok(hall.trip[0].includes((1.45*23*.7+1e-10).toFixed(2)));
});
test('the studio uses the full angle in degrees, only the missing illuminance and the left wall',()=>{
  const {eq,values:v}=bank[2];
  const h=4.8-1,d=Math.hypot(7/2,(15-5-5)/2),a=Math.atan(d/h);
  const one=4500*Math.cos(a)**3/h**2;
  const angle=Math.acos(Math.cbrt(4*one*2.5**2/4500));
  const gap=2.5*Math.tan(angle);
  assert.equal(v.angle,(180*a/Math.PI).toFixed(2));
  assert.equal(v.single,one.toFixed(2));
  assert.equal(v.sum,(4*one).toFixed(2));
  assert.equal(v.lamp,(4500*2*Math.PI/175).toFixed(5));
  assert.ok(eq.all[0].includes((4*4500*2*Math.PI/175).toFixed(2)));
  assert.ok(Math.abs(Number(v.mobile)-angle*180/Math.PI)<.0001);
  assert.equal(v.gap,gap.toFixed(2));
  assert.equal(v.wall,(21/2-gap).toFixed(4));
  assert.ok(eq.double[0].includes((8*one).toFixed(1)));
  assert.match(rows(chapters.find(c=>c.key==='3sum'))[2].math[1],/^E_1=\\frac/);
});
