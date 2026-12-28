import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {exercises,chapters,lessonRows,checks} from '../assets/energy-chapters.mjs';
import {scan,renderVisual} from '../assets/energy-visuals.mjs';
import '../assets/search.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const lesson=read('content/power-systems/lesson-06.html');
const reading=read('power-systems/6/index.html');
const ids=['2026-spring-a-2','2026-summer-b-7'];
// Each entry maps one guided chapter to the sequence of visual states needed
// for its concept, including non-numeric identification and drawing steps.
const states={
  '1a':'heading shaft pq group0 group1 group2 sum phasor current breaker',
  '1b':'soil factors split table verify',
  '1v':'limit resistance length reactance knappR knappX drop compare',
  '1c':'before goal three four after bankSteps',
  '1f':'oneFeed oneCurrent oneTrip allFeed smallCable largeCable',
  '1r':'delta single micro peak decay example',
  '1d':'board meter order on detail',
  loop:'normal tt shock tn-s combined penSize limits',
  bond:'foundation bolts it isolated equal leak double',
  '2a':'full star backpath splitN',
  '2b':'devices meter2 loads bars electrodes pen',
  '2c':'readC intact openLoop divider bound threshold try',
  '2d':'cut both equalDrop restore alternative rcd'
};

test('lesson 6 and its reading page share two bank originals, navigation and search',()=>{
  assert.deepEqual(exercises.map(e=>e.id),ids);
  for(const page of [lesson,reading])assert.deepEqual([...page.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  assert.doesNotMatch(lesson,/worked-part|\/originals\/|class="bank-reading"/);
  assert.match(lesson,/data-energy-intro/);
  assert.match(reading,/id="first-steps" href="\.\.\/\.\.\/#\/power-systems\/6\/first-steps"/);
  assert.equal(reading.match(/<summary>הצג פתרון<\/summary>/g).length,2);
  assert.deepEqual(chapters.map(c=>c.key),Object.keys(states));
  for (const [,key] of lesson.matchAll(/data-fault-step="([^"]+)"/g)) assert.ok(states[key]);
  const topics=JSON.parse(read('content/catalog.json')).topics,bank=JSON.parse(read('content/exams/catalog.json'));
  assert.equal(globalThis.studySearch.destinations('שיעור פרטי 6',topics,bank)[0].href,'#/power-systems/6/first-steps');
});

const clean=s=>s.replace(/<[^>]*>/g,'').replaceAll('&lt;','<').replaceAll('&amp;','&');
function table(html){
  const body=html.match(/<tbody>(.*?)<\/tbody>/s)?.[1]||'';
  return {querySelectorAll:()=>[...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(m=>({
    cells:[...m[1].matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map(m=>({textContent:clean(m[1])}))
  }))};
}
for(const id of ids){
  const [,year,paper,n]=id.match(/^(\d+)-(.+)-(\d+)$/);
  const q=JSON.parse(read('content/exams/'+year+'/'+paper+'.json')).find(q=>q.number===Number(n));
  const parts={};
  for(const piece of q.solution.split('<details class="worked-part">').slice(1)){
    const letter=piece.match(/<summary>(.)׳/)[1];
    const lines=[...piece.matchAll(/<div class="tex-block">(.+?)<\/div>/gs)].map(m=>
      clean(m[1]).replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
    parts[letter]={node:table(piece),lines,ref:piece.match(/<p class="worked-ref">(.+?)<\/p>/s)?.[1]};
  }
  test(id+' covers all sections using actual shared data and readable math',()=>{
    const list=chapters.filter(c=>c.id===id);
    assert.deepEqual([...new Set(list.filter(c=>!c.theory).map(c=>c.letter))],Object.keys(parts));
    for(const chapter of list){
      const {key}=chapter;
      const {rows,reference}=lessonRows(chapter,parts,table(q.prompt));
      assert.match(reference,/עמ[׳ו]/);
      assert.ok(checks[key][4]);
      assert.deepEqual(rows.map(r=>r.view),states[key].split(' '));
      for(const row of rows){
        assert.ok(row.label&&row.note);
        for(const f of row.math){
          assert.ok(f);
          assert.doesNotMatch(f,/undefined|NaN|Infinity/);
          katex.renderToString(f,{displayMode:true,throwOnError:true});
        }
        if(!chapter.theory){
          const view=scan({src:'card.webp',getAttribute:a=>q.original[0][a]},key,row.view);
          assert.match(view,/<image href="card.webp"/);
          assert.doesNotMatch(view,/undefined|NaN/);
        }
      }
      if(key==='1a'){
        const {Ib,printed,In,n,K,Iz,A,drop,count,required,C}=rows[0].data;
        assert.deepEqual([Ib,printed,In,n,Iz,A],[481.17,435.47,500,4,219,185]);
        assert.equal((In/n/K).toFixed(2),'218.04');
        assert.equal((n*Iz*K).toFixed(2),'502.21');
        assert.equal(drop.toFixed(2),'4.50');
        assert.ok(required>60&&required<80&&count===4);
        assert.equal((C*1e6).toFixed(2),'132.63');
      }
      if(key==='1v'){
        const eq=rows.find(r=>r.view==='knappR').math[0];
        assert.equal(eq,String.raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`);
        assert.ok(parts['ב'].lines.includes(eq));
        assert.match(rows.find(r=>r.view==='drop').math[0],/481\.17/);
        assert.match(rows.at(-1).math[0],/\\cdot100/);
      }
      if(key==='1f'){
        assert.match(rows.find(r=>r.view==='oneTrip').math[0],/41\.28.*50/);
        assert.match(rows.find(r=>r.view==='allFeed').math.at(-1),/165\.12.*200/);
      }
      if(key==='1r'){
        assert.match(rows.find(r=>r.view==='decay').math.join(' '),/R=-\\frac.*186\.47/);
        assert.match(rows.find(r=>r.view==='example').math.join(' '),/45\.82.*50.*0\.89/);
      }
      if(key==='2b')assert.equal((rows.map(r=>r.more).join('').match(/<li>/g)||[]).length,9);
      if(key==='2c'){
        const chart={},buttons=[0,1].map(()=>({click(){this.onclick()},setAttribute(){}}));
        const panel={dataset:{},classList:{toggle(){}},children:[{},chart],
          querySelector:()=>chart,querySelectorAll:()=>buttons,
          insertAdjacentHTML(where,html){this.lastElementChild={innerHTML:html}}};
        renderVisual(panel,{view:'try'},{chapter,parts,image:{src:'card.webp',getAttribute:a=>q.original[0][a]}});
        assert.match(chart.innerHTML,/38\.50 V/);
        buttons[1].click();
        assert.match(chart.innerHTML,/66\.00 V/);
        buttons[0].click();
        assert.match(chart.innerHTML,/38\.50 V/);
        assert.match(panel.lastElementChild.innerHTML,/card\.webp/);
      }
      if(key==='2d')assert.match(rows[2].math.join(' '),/115\.5/);
    }
  });
}
