import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,exercises,checks,makeRows,readData} from '../assets/outdoor-intro.mjs';
import {art} from '../assets/outdoor-visuals.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const raw=read('content/power-systems/lesson-01.html');
const printed=read('power-systems/1/index.html');
const ids=['2023-spring-a-8','2023-summer-a-8','2023-spring-b-8'];
const bank=ids.map(id=>{
  const [year,season,sitting,number]=id.split('-');
  const question=JSON.parse(read('content/exams/'+year+'/'+season+'-'+sitting+'.json')).find(q=>q.number===Number(number));
  const {solution}=question;
  const eq={},values={};
  for(const [,key,body] of solution.matchAll(/data-outdoor-eq="(\w+)">((?:<div class="tex-block">[^<]+<\/div>)+)/g)){
    (eq[key]??=[]).push(...Array.from(body.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]));
  }
  for(const [,key,val] of solution.matchAll(/data-outdoor-value="(\w+)">([^<]+)/g))values[key]=val;
  return {eq,values,question};
});
const data=bank.map(({eq,values},i)=>readData(i+1,eq,values));
const rows=c=>makeRows(c,data[c.number-1]).rows;
const coverage={
  '1start':'power emit aim receive',
  '1triangle':'top space side tangent',
  '1a':'watts lumens scale down zero vertical',
  '1height':'perpendicular square height',
  '1b':'center halfX halfY diagonal tilt',
  '1four':'rayA readA oneA four',
  '1c':'nearMap nearPlan nearTilt nearRead nearOne nearPair',
  '1far':'farMap farPlan farTilt farRead farOne farPair both compare',
  '2a':'roadInput roadA oneStreet twoStreet cube root inverse',
  '2length':'leg halfLength whole',
  '2b':'across roadPlan roadSide roadSingle roadDouble',
  '2far':'long longPlan longSide small streetSum',
  '2c':'sphere hemi roadFlux roadW',
  '2d':'saving life dimming',
  '2body':'warm dust water impact',
  '2motion':'spin still driver',
  '3a':'watts lumens scale down zero vertical square height',
  '3b':'center halves diagonal tilt rayA readA oneA four',
  '3c':'nearMap nearPlan nearTilt nearRead nearOne nearPair',
  '3far':'farMap farPlan farTilt farRead farOne farPair both',
  '3d':'goal scaleUp ratio newPower'
};
test('outdoor lighting uses three unmodified exam scans and all eleven parts in class order',()=>{
  assert.deepEqual(exercises.map(e=>e.id),ids);
  for(const html of [raw,printed])assert.deepEqual([...html.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.doesNotMatch(raw,/worked-example|bank-answer|\/originals\//);
  assert.deepEqual(bank.map(b=>b.question.page),[9,9,10]);
  assert.equal((printed.match(/<summary>הצג פתרון<\/summary>/g)||[]).length,3);
  assert.deepEqual(ids.map(id=>[...new Set(chapters.filter(c=>!c.theory&&c.id===id).map(c=>c.letter))].join('')),['אבג','אבגד','אבגד']);
  assert.deepEqual([...new Set(chapters.filter(c=>c.supplement).map(c=>c.number+c.letter))],['3ב','3ג','3ד']);
  assert.equal(globalThis.studySearch.destinations('שיעור פרטי 1',JSON.parse(read('content/catalog.json')).topics,
    JSON.parse(read('content/exams/catalog.json')))[0].href,'#/power-systems/1/first-steps');
  for(const [,key] of raw.matchAll(/data-fault-step="(.*?)"/g))assert.ok(coverage[key]);
  assert.match(raw,/id="first-steps" data-lighting-intro="outdoor"/);
});
test('each process has explicit visual steps, a prediction, and renderable math',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.keys(coverage));
  const borrowed=new Set('zero rayA nearRead farRead four nearPlan farPlan nearPair farPair oneStreet twoStreet roadPlan roadSide'.split(' '));
  const source=new Set('watts roadInput roadA across long center halfX halfY halves diagonal nearMap farMap'.split(' '));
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
      if(!source.has(row.view)&&!borrowed.has(row.view)){
        const drawing=art(row);
        assert.match(drawing,/<svg .*aria-label=|<table /,row.view);
        assert.doesNotMatch(drawing,/undefined|NaN|Infinity/);
      }
    }
  }
  for(const path of ['assets/outdoor-intro.mjs','assets/outdoor-visuals.mjs'])assert.doesNotMatch(read(path),/setTimeout|setInterval|requestAnimationFrame/);
});
const close=(got,expected,error=.005)=>assert.ok(Math.abs(got-expected)<error,got+' vs '+expected);
const lux=(I,h,x)=>I*Math.cos(Math.atan(x/h))**3/h**2;
test('both fields keep the two distances, pole numbers and graph readings separate',()=>{
  for(const [index,P,eff,E,x,y,i,N,F] of [[0,135,140,108,10,5,260,260,260],[2,150,163,112,17.5,7.5,270,300,100]]){
    const d=data[index],klm=P*eff/1000,h=Math.sqrt(275*klm/E);
    const center=4*lux(i*klm,h,Math.hypot(x,y));
    const near=index?y:x,far=index?Math.hypot(x*2,y):Math.hypot(x,y*2);
    const pair1=2*lux(N*klm,h,near),pair2=2*lux(F*klm,h,far);
    assert.deepEqual([d.P,d.eff,d.E0,d.x,d.y,d.i,d.nearRead,d.farRead],[P,eff,E,x,y,i,N,F]);
    close(d.h,h,.00005);
    close(d.sum,center);
    close(d.closePair,pair1);
    close(d.distantPair,pair2);
    close(d.classB,pair1+pair2);
    if(index){
      close(d.closeOne,pair1/2,.00001);
      close(d.distantOne,pair2/2,.00001);
      close(d.watts,P*50/center);
    }else close(d.bankB,2*lux(270*klm,h,near)+pair2,.05);
    for(const [key,poles] of [['c',index?[2,3]:[1,2]],['far',index?[1,4]:[3,4]]]){
      const steps=rows(chapters.find(c=>c.key===String(index+1)+key));
      assert.ok(steps[4].math[1].startsWith('E_{'+poles[0]+'}'));
      assert.ok(steps[5].math[0].includes('E_{'+poles[0]+'}+E_{'+poles[1]+'}'));
    }
  }
});
test('the street separates the two-pole spacing from the third contribution at B',()=>{
  const d=data[1],h=8,I=5500,angle=Math.acos(Math.cbrt(25*h*h/(2*I)));
  const L=2*h*Math.tan(angle),near=Math.hypot(L/2,4),far=Math.hypot(L+L/2,4);
  assert.deepEqual([d.target,d.I,d.h,d.width,d.eff],[25,I,h,8,150]);
  close(d.a,angle*180/Math.PI,.00001);
  close(d.L,L,.000001);
  close(d.allA,25+lux(I,h,1.5*L));
  close(d.closePair,2*lux(I,h,near),.0001);
  close(d.farLux,lux(I,h,far),.0001);
  close(d.classB,2*lux(I,h,near)+lux(I,h,far));
  close(d.lm,2*Math.PI*I);
  close(d.watts,2*Math.PI*I/150);
});
