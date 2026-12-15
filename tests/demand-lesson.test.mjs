import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {chapters,exercises,makeRows,checks} from '../assets/demand-intro.mjs';
import {art,scan,shared} from '../assets/demand-visuals.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const lesson=read('content/power-systems/lesson-03.html');
const bank=exercises.map(({id})=>{
  const [year,season,date,no]=id.split('-');
  const {solution}=JSON.parse(read(`content/exams/${year}/${season}-${date}.json`)).find(q=>q.number===+no);
  const eq={},names=[];
  for(const [,k,name,content] of solution.matchAll(/<div data-demand-eq="(\w+)"(?: data-load-name="([^"]+)")?>((?:<div class="worked-pair">)?(?:<div class="tex-block">[^<]+<\/div>)+(?:<\/div><div class="tex-block">[^<]+<\/div>)?)<\/div>/g)){
    assert.ok(!eq[k]);
    if(name)names.push(name);
    eq[k]=[...content.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&lt;','<').replaceAll('&amp;','&'));
  }
  assert.equal(Object.keys(eq).length,solution.split('data-demand-eq=').length-1);
  return {eq,names,solution};
});
const coverage={
  '1trip':'normal overload short curve50 curve80 loop',
  '1power':'efficiency hours single three',
  '1a':'headers installed active angle phasor',
  '1sum':'chain chain chain chain chain chain chain sum total',
  '1b':'equal split va three line rating',
  '1c':'nameplate two percent one',
  '1d':'ok fault second',
  '1e':'factor phase alarm kilo',
  '2a':'headers chain chain chain chain chain chain chain sum total',
  '2b':'supply va line rating',
  '2cable':'cores materials colors factors',
  '2c':'duct method air layout layer ct',
  '2size':'rules trial min pick capacity each',
  '2compare':'pair twoCables closed bundle closedMin closedMax',
  '2test':'types i2 limit closedTest',
  '2d':'rooms normalIT faultIT',
  '2e':'green yellow ack',
  '2f':'claim pe bond'
};
test('lesson 3 opens the original ship and hospital questions, in order, with 11 distinct exam parts',()=>{
  const ids=['2024-summer-a-1','2023-summer-a-6'];
  assert.deepEqual(exercises.map(e=>e.id),ids);
  assert.deepEqual([...lesson.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.deepEqual(chapters.map(c=>c.key),Object.keys(coverage));
  assert.deepEqual(ids.map(id=>[...new Set(chapters.filter(c=>!c.theory&&c.id===id).map(c=>c.letter))].join('')),['אבגדה','אבגדהו']);
  assert.match(lesson,/id="first-steps" data-demand-intro/);
  assert.equal(globalThis.studySearch.destinations('שיעור פרטי 3',JSON.parse(read('content/catalog.json')).topics,
    JSON.parse(read('content/exams/catalog.json')))[0].href,'#/power-systems/3/first-steps');
  for(const [,k] of lesson.matchAll(/data-fault-step="([^"]+)"/g))assert.ok(coverage[k]);
});
test('all 90 steps have a visual, the right classroom status and valid math from the bank',()=>{
  let count=0;
  for(const c of chapters){
    const {eq,names,solution}=bank[c.number-1];
    assert.equal(names.length,7);
    assert.equal(checks[c.key].length,5);
    if(c.method)assert.ok(solution.includes('data-class-work="'+c.method+'"'));
    if('דהו'.includes(c.letter)||c.key==='2test')assert.match(c.caption,/השלמה/);
    const {rows}=makeRows(c,eq,names);
    assert.equal(rows.map(r=>r.view).join(' '),coverage[c.key]);
    for(const row of rows){
      count++;
      for(const line of row.math){
        katex.renderToString(line,{throwOnError:true,displayMode:true});
        if(!c.theory)assert.ok(formulaHelp(line,c.id),line);
      }
      const src=shared[row.view];
      if(src){
        if(src[0].startsWith('#'))assert.ok(lesson.includes('id="'+src[0].slice(1).split(' ')[0]+'"'));
        else assert.ok(solution.includes('data-view="'+src[1]+'"'));
      }else{
        const visual=scan({src:'page.webp',getAttribute:k=>k==='width'?910:990},c,row)+art(row,c);
        assert.match(visual,/<svg|<table/);
        assert.doesNotMatch(visual,/NaN|undefined|Infinity/);
        if(row.view==='rating')assert.ok(visual.includes(c.number===1?'200.947 A':'438.407 A'));
        if(row.view==='closedTest')assert.ok(visual.includes('743.44 A'));
        if(row.view==='closedMax')assert.ok(visual.includes('512.72 A'));
        if(row.view==='chain')assert.match(visual,/<image .*page.webp/);
      }
    }
  }
  assert.equal(count,90);
});
test('the unrounded polar sum, balanced current, generator utilization and alarm agree with the shared lines',()=>{
  const data=[
    [[6,3,.7,.95],[10,5,1,.95],[1,5,1,1],[1,80,1,.87],[2,33,1,.9],[3,8,.85,.85],[100,3.6,.2,.95]],
    [[8,3,.5,.95],[10,5,1,.95],[1,5,1,1],[1,80,1,.87],[2,33,1,.9],[4,8,.85,.85],[100,3.6,.1,.95]]
  ];
  for(const [i,{eq}] of bank.entries()){
    let p=0,q=0;
    data[i].forEach(([n,w,k,pf],j)=>{
      const x=n*w*k;
      p+=x;q+=x*Math.tan(Math.acos(pf));
      assert.ok(eq['v'+(j+1)][1].includes((x/pf).toFixed(2)));
      assert.ok(eq['v'+(j+1)][1].includes((Math.acos(pf)*180/Math.PI).toFixed(2)));
    });
    const s=Math.hypot(p,q), each=s/(i?1:2), amps=1000*each/(Math.sqrt(3)*(i?400:480));
    assert.ok(eq.total[0].includes(s.toFixed(5)));
    assert.ok(eq.total[0].includes((Math.atan2(q,p)*180/Math.PI).toFixed(2)));
    assert.ok(eq.current.at(-1).includes(amps.toFixed(3)));
    assert.ok(eq.rating.at(-1).includes(i?'500':'250'));
    if(!i){
      assert.ok(eq.percent.at(-1).includes((each/250*100).toFixed(2)));
      assert.ok(eq.kilo.at(-1).includes((480/Math.sqrt(3)*300/1000).toFixed(2)));
    }
  }
});
test('hospital grouping, parallel loads and both test currents stay consistent without rounding CT',()=>{
  // Integer factors keep 512.715 exactly on the intended decimal rounding boundary.
  const {eq}=bank[1],capacity=3*95*79*224/10000, bundle=3*95*70*257/10000;
  for(const [key,value,places] of [['min',500/(3*.95*.79),2],['trial',3*.95*.79*257,4],['two',2*.95*.85*257,3],
    ['capacity',capacity,3],['each',capacity/3,3],['limit',1.45*capacity,4],['bundle',3*.95*.7*224,2],
    ['closedMin',500/(3*.95*.7),2],['closedMax',bundle,2],['closedTest',1.45*bundle,2]]){
    assert.ok(eq[key].join('').includes(value.toFixed(places)),key);
  }
  assert.ok(3*.95*.79*186<500 && capacity>500 && 3*.95*.7*224<500 && bundle>500);
});
