import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {trayExample,diagram,crops} from '../assets/board-feeders-visuals.mjs';
import {chapters,exercises,lessonRows,checks,feederData} from '../assets/board-feeders-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=knapp6';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [,,,,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-6';
const route='#/exams/2026/summer-b/6';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replaceAll('&amp;','&').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
for(const [i,tbody] of [...question.solution.matchAll(/<tbody>(.*?)<\/tbody>/g)].entries()){
  const data=[...tbody[1].matchAll(/<tr><td>(.*?)<\/td><\/tr>/g)].map(m=>m[1].split('</td><td>').map(v=>v.replace(/<[^>]+>/g,'')));
  parts['בגד'[i]].node={querySelector:()=>({rows:data.map(row=>({cells:row.map(textContent=>({textContent}))}))})};
}

const scenes={
  א:{
    supply:'scanSupply feeders scanUnits path',
    active:'scanA demandA bank02 flowA scanC flowC',
    apparent:'scanB bank00 flowB bank01',
    ratings:'scanRating rateA rateB rateC'
  },
  ב:{
    lookup:'scanCable method temp group3',
    tray:'tray0 limit bank10 tray1 bank11',
    area:'group4 required sizeA sizeB perCable sizeC',
    overload:'margin tryTray bank12 trip'
  },
  ג:{
    drop:'scanDrop scanRX impedance kapp',
    lineA:'routeA rxA angleA sumA endA',
    lineB:'routeB rxB angleB sumB bank20',
    lineC:'routeC split rxC angleC sumC bank21',
    lowest:'compare bank22'
  },
  ד:{
    total:'central watts triangleA triangleB triangleC vars',
    target:'scanTarget before after bank50',
    steps:'scanSteps bank51 scanChoices bank30 bank31',
    controller:'stage0 stage4 stage5 transformer',
    branch:'scanBranch branchPower branchCurrent short scan63 bank32',
    cable:'wireCurrent bank40 group5 bank41 final'
  }
};
test('Summer B Q6 links to the written solution and recorded private player',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:7,width:1088,height:1562}]);
  assert.equal(question.topic,'cables');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for(const q of ['תרגיל 6 קייץ מועד ב 2026','שאלה 6 קיץ 2026 ב','הזנת לוחות משנה וקיזוז מרכזי','מקדם קיבוץ']){
    assert.equal(find(q)[0],route,q);
  }
  assert.equal(find('שיעור פרטי 6')[0],'#/power-systems/6/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 6').includes(route));
  assert.ok(read('exams/2026/summer-b/6/index.html').includes(route+'"'));
  for(const n of [1,2,3,4,5,7])assert.ok(!read('exams/2026/summer-b/'+n+'/index.html').includes(route));
});

test('each section has its manual check, visual sequence, original answer and typeset steps',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.ok([0,1].includes(checks[ch.key][3])&&checks[ch.key][4]);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!items.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    return items;
  });
  assert.equal(steps.length,89);
  for(const {label,note,math,source,view,data} of steps){
    assert.ok(label && note && source && view);
    for(const s of math){
      assert.doesNotMatch(s,/undefined|NaN|textcolor/);
      katex.renderToString(s,{throwOnError:true,displayMode:true});
    }
    if(crops[view]){
      for(const [crop,...marks] of crops[view]){
        const [x,y,w,h]=crop;
        assert.ok(x>=0 && y>=0 && x+w<=1088 && y+h<=1562);
        for(const [a,b,c,d] of marks)assert.ok(a>=x&&b>=y&&a+c<=x+w&&b+d<=y+h,view);
      }
    }else if(!/^(bank|tray|stage|tryTray)/.test(view)){
      const art=diagram(view,label,data);
      assert.match(art,/role="img"/);
      assert.doesNotMatch(art,/undefined|NaN|Infinity/);
    }
  }
  summerB26.get(id).forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  assert.equal(question.solution.match(/data-study-view="v0"/g).length,2);
  assert.ok(question.solution.includes('data-view="v5"'));
});

test('demand, load current, common protection, parallel conductors and both components of the voltage drop agree',()=>{
  const data=feederData(parts);
  const {boards}=data;
  assert.deepEqual(boards.map(z=>z.kw),['105','128','280']);
  assert.deepEqual(boards.map(z=>z.length),[40,60,30]);
  assert.deepEqual(boards.map(z=>z.rating),[200,250,500]);
  assert.deepEqual(boards.map(z=>[z.count,z.selected[0]]),[[1,'95'],[1,'150'],[2,'150']]);
  assert.deepEqual(trayExample(data).map(v=>[v.capacity,v.enough]),[['210.93',true],['200.25',true],['194.91',false]]);
  const s=[150*.7/.82,200*.8,350*.8/.85];
  const end=boards.map((b,i)=>{
    const current=s[i]/(Math.sqrt(3)*.4);
    assert.equal(b.ib,current.toFixed(2));
    assert.equal(b.kva,s[i].toFixed(2).replace(/\.00$/,''));
    const [f,z,corrected]=b.selected.map(Number);
    assert.equal(z*.75,corrected);
    assert.ok(current<=b.rating && b.rating<=b.count*corrected);
    assert.ok(1.3*b.rating<=1.45*b.count*corrected);
    const drop=Math.sqrt(3)*current/b.count*b.length*(b.pf/(57*f)+.08/1000*Math.sin(Math.acos(b.pf)));
    assert.ok(Math.abs(b.da+b.dr-drop)<1e-9);
    assert.equal(b.drop,drop.toFixed(2));
    assert.equal(b.u,(400-drop).toFixed(2));
    return 400-drop;
  });
  assert.equal(Math.min(...end),end[1]);
  assert.equal(end[1].toFixed(2),'396.60');
});

test('each board uses the shared Knapp substitution, with the full current and equivalent impedance in C',()=>{
  const steps=chapters.flatMap(rows);
  const step=view=>steps.find(row=>row.view===view);
  const {boards}=feederData(parts);
  const formula=step('kapp').math[0];
  assert.match(step('kapp').source,/עמ׳ 6 · סעיף 2\.1/);
  assert.equal(formula,parts.ג.lines[0]);
  assert.match(formula,/R_L.*cos.*X_L.*sin/);
  for(const b of boards){
    const {math}=step('sum'+b.name);
    assert.equal(math[0],formula);
    assert.ok(parts.ג.lines.includes(math[1]));
    const current=b.kw*1000/(Math.sqrt(3)*400*b.pf);
    assert.ok(math[1].includes(current.toFixed(6)));
    assert.ok(math[1].includes(b.r.toFixed(9)));
    assert.ok(math[1].includes(String(b.x)));
    assert.ok(math[2].includes((b.da+b.dr).toFixed(5)));
  }
  const split=step('split');
  assert.ok(split.math.some(row=>row.includes(String.raw`\frac{R_1}{2}+j\frac{X_1}{2}`)));
  assert.doesNotMatch(split.math.join(' '),/237\.73/);
  const rx=diagram('rxC',step('rxC').label,split.data);
  assert.match(rx,/475\.46 A/);
  assert.match(rx,/1\.754 mΩ/);
  assert.match(rx,/1\.20 mΩ/);
});

test('the reactive sum feeds the target, controller and single capacitor circuit',()=>{
  const data=feederData(parts);
  const p=105+128+280;
  const q=data.boards.reduce((s,b)=>s+b.kw*Math.tan(Math.acos(b.pf)),0);
  const goal=p*Math.tan(Math.acos(.93));
  const qc=q-goal;
  const pf=m=>p/Math.hypot(p,q-30*m);
  assert.ok(5*25<qc && 5*30>qc && pf(4)<.93 && pf(5)>.93);
  const steps=chapters.flatMap(rows);
  const math=view=>steps.find(s=>s.view===view).math.join(' ');
  assert.match(math('vars'),/73\.29\+96\+173\.53=342\.82/);
  const i=30000/(Math.sqrt(3)*400);
  for(const [view,n,digits] of [['before',q,2],['after',goal,2],['bank50',qc,2],['bank51',qc/5,3],['stage4',pf(4),4],['stage5',pf(5),4],['branchCurrent',i,2],['short',1.43*i,2]]){
    assert.ok(math(view).includes(n.toFixed(digits)),view);
  }
  assert.ok(i*1.43>40 && i*1.43<63);
  for(const [,z,reduced] of data.branches)assert.equal((z*.73).toFixed(2),reduced);
  assert.equal(data.branches.find(row=>row[1]>=i)[0],'6');
  assert.equal(data.branches.find(row=>row[2]>=i)[0],'10');
  const changed={...parts,ד:{...parts.ד,lines:parts.ד.lines.map(l=>l.replace('0.9361','0.93609'))}};
  const controller=lessonRows(chapters.find(c=>c.key==='controller'),changed).rows;
  assert.ok(controller.find(s=>s.view==='stage5').math.join(' ').includes('0.93609'));
});
