import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {chapters,exercises,lessonRows} from '../assets/short-circuit-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=ring3';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons}=JSON.parse(read('content/catalog.json'));
const [,,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-4';
const route='#/exams/2026/summer-b/4?lesson=1';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
const scenes={
  א:{
    switch:'scanOpen scanK1 toggle0 scanBase',generator:'scanG power units generatorX',
    refer:'ratioG reflect scanT1 firstX series',paths:'scanPaths bank00 bank01 scanLine bank02',
    rms:'lineZ totalZ polar current',shock:'table locate fraction interpolate bank10'
  },
  ב:{
    angle:'scanB phase time bank11 rotation',decay:'wave0 periodic bank40 tau transient wave1',
    instant:'bank41 readP readA cursor bank42 bank12 wave2'
  },
  ג:{third:'scanD bank20 scanT3 thirdX addThird',ratio:'high ratioD low',rating:'maximum bank21 rating'},
  ד:{symmetry:'scanClosed toggle1 bank30 twins',parallel:'single product half both bank31'}
};

test('question 4 uses the correct paper and search distinguishes the corresponding class',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:5,width:1021,height:1366}]);
  assert.equal(question.topic,'fault');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons).map(r=>r.href);
  for(const q of ['זרם הלם','רכיב דועך','תרגיל 4 קייץ מועד ב 2026','שיעור פרטי שאלה 4 קיץ 2026 ב']){
    assert.equal(find(q)[0],route);
  }
  assert.equal(find('שיעור פרטי 4')[0],'#/power-systems/4/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 4').includes(route));
  assert.ok(read('exams/2026/summer-b/4/index.html').includes(route));
  for(const other of [1,2,3,5])assert.ok(!read('exams/2026/summer-b/'+other+'/index.html').includes(route));
});

test('four worked parts, original switch and waveform, every concept drawing and equation',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const figures=summerB26.get(id);
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!items.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    for(const {view,label,note,math,source} of items){
      assert.ok(label && note && source && view);
      for(const expression of math){
        assert.doesNotMatch(expression,/undefined|NaN|textcolor|\\sqrt\{[\d.]+\^2\+/);
        katex.renderToString(expression,{throwOnError:true,displayMode:true});
      }
    }
    return items;
  });
  assert.equal(steps.length,65);
  figures.forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  assert.equal((question.solution.match(/data-study-view="v0"/g)||[]).length,2);
  assert.match(question.solution,/data-view="v2"/);
  const updated=structuredClone(parts);
  updated.ב.lines=updated.ב.lines.map(line=>line.replace('708.731','708.7311'));
  assert.ok(lessonRows(chapters.find(ch=>ch.key==='decay'),updated).rows.at(-1).math[1].includes('708.7311'));
});

test('fault paths, peak interpolation, time response, reflection and symmetrical branches before rounding',()=>{
  const root=Math.sqrt(3),u=13200;
  const g=.12*6000**2/(10e6/.8),xg=g*(u/6000)**2,xt=.1*u**2/5e6,xs=xg+xt;
  const km=1/(1/15+1/(20+15)),r=.2*km,x=xs+.3*km;
  const ik=1.1*u/(root*Math.hypot(r,x)),k=1.5+(r/x-.2)/(.3-.2)*(1.4-1.5);
  const peak=Math.SQRT2*k*ik;
  const phi=Math.atan2(x,r),delta=Math.PI/4-phi,tau=x/(100*Math.PI*r);
  const p=t=>Math.SQRT2*ik*Math.sin(100*Math.PI*t+delta);
  const a=t=>-p(0)*Math.exp(-t/tau);
  assert.equal(p(0)+a(0),0);
  assert.ok(p(.015)<0 && a(.015)>0);
  const instant=p(.015)+a(.015);
  const x3=.08*u**2/2.5e6,zd=Math.hypot(r,x+x3),hv=1.1*u/(root*zd),lv=hv*u/400;
  const branch=Math.hypot(.2*15,xs+.3*15),total=1.1*u/(root*(branch/2));
  const all=chapters.flatMap(rows);
  const math=all.flatMap(s=>s.math).join(' ');
  const lessonStep=view=>all.find(s=>s.view===view).math.join(' ');
  for(const view of ['current','high','both']){
    assert.match(lessonStep(view),/\\frac\{1\.1\\cdot13200\}/);
  }
  for(const view of ['bank10','bank12','low','maximum','bank31']){
    assert.doesNotMatch(lessonStep(view),/1\.1\\cdot/);
  }
  assert.equal(question.solution.split(String.raw`\frac{1.1\cdot13200}`).length-1,3);
  assert.ok(question.solution.includes('i ≈ '+(p(.005)+a(.005)).toFixed(1)+' A'));
  assert.ok(question.solution.includes('i ≈ '+instant.toFixed(1)+' A'));
  for(const [v,n] of [[g,4],[xg,4],[xt,4],[xs,4],[km,1],[x,4],[ik,2],[r/x,4],[k,4],[peak,0],
    [phi*180/Math.PI,2],[tau,6],[p(.015),4],[a(.015),4],[instant,1],[x3,5],[zd,4],[hv,2],[lv,0],
    [lv/1000,2],[branch/2,5],[total,2],[total/2,1]]){
    assert.ok(math.includes(v.toFixed(n)),String(v));
  }
  assert.ok(math.includes(String.raw`\frac{12\cdot6000^2}{100\cdot12.5\cdot10^6}`));
  assert.ok(math.includes(String.raw`\omega t\cdot\frac{360}{2\pi}`));
  assert.ok(math.includes(String.raw`\frac{Z_{path}^2}{2\cdot Z_{path}}`));
  assert.ok(math.includes(String.raw`\frac{1.1\cdot U_n}`));
  assert.ok(all.find(s=>s.view==='rating').source.includes('9(ב) · עמ׳ 375'));
  for(const [v,n] of [[ik,2],[peak/1000,3],[instant,1],[total/1000,3]]){
    assert.ok(math.includes(v.toFixed(n)));
  }
});
