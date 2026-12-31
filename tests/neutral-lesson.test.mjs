import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chapters, exercises, lessonRows } from '../assets/neutral-chapters.mjs';
import { scanView } from '../assets/neutral-scans.mjs';
import '../assets/search.js';

const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const lesson = read('content/power-systems/lesson-07.html');
const reading = read('power-systems/7/index.html');
const ids = ['2025-spring-a-5','2026-summer-a-1','2025-summer-a-2'];
const clean = s => s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<');

test('lesson 7 uses the original three shared questions, in class order, on both pages',()=>{
  assert.deepEqual(exercises.map(q=>q.id),ids);
  for(const page of [lesson,reading]) {
    assert.deepEqual([...page.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),ids);
  }
  assert.doesNotMatch(lesson,/worked-example|\/originals\/|<div class="exam"/);
  assert.equal(reading.match(/<summary>הצג פתרון<\/summary>/g).length,3);
  assert.match(reading,/id="first-steps" href="\.\.\/\.\.\/#\/power-systems\/7\/first-steps"/);
  for (const [,key] of lesson.matchAll(/data-fault-step="([^"]+)"/g)) {
    assert.ok(chapters.some(c=>c.key===key));
  }
  const topics=JSON.parse(read('content/catalog.json')).topics;
  const bank=JSON.parse(read('content/exams/catalog.json'));
  const find=s=>globalThis.studySearch.destinations(s,topics,bank).map(d=>d.href);
  for(const n of [7,8]) assert.equal(find('שיעור פרטי '+n)[0],'#/power-systems/'+n+'/first-steps');
  assert.equal(find('פודקאסט 7')[0],'#/power-systems/7/podcast');
});

test('Summer A Q1 keeps the written solution and adds the recording',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  const route='#/exams/2026/summer-a/1';
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources)[0]?.href;
  assert.equal(examLessons.filter(x=>x.id===ids[1]).length,1);
  for(const q of ['קייץ מועד א 2026 שאלה 1','קיץ 2026 מועד א שאלה 1','כוכב צף','מילמן','צמוד מרוכב','פיצוי יתר'])
    assert.equal(find(q),route,q);
  assert.equal(find('שיעור פרטי קיץ 2026 מועד א שאלה 1'),route+'?lesson=1');
  assert.equal(find('שיעור פרטי 1'),'#/power-systems/1/first-steps');
  assert.equal(find('קיץ מועד ב 2026 שאלה 1'),'#/exams/2026/summer-b/1');
  assert.ok(read('exams/2026/summer-a/1/index.html').includes(route+'"'));
});

// Read the real bank records, including the calculator's conversions.
// Changes to a worked expression or the scanned image must be reviewed.
const sizes = [[1679,1658],[1734,2368],[1607,1672]];
for (const [i,id] of ids.entries()) {
  const [,year,paper,n]=id.match(/^(\d+)-(.+)-(\d+)$/);
  const q=JSON.parse(read('content/exams/'+year+'/'+paper+'.json')).find(q=>q.number===Number(n));
  const parts={};
  for(const piece of q.solution.split('<details class="worked-part">').slice(1)) {
    const letter=piece.match(/<summary>(.)׳/)[1];
    const lines=[...piece.matchAll(/<div class="tex-block">(.+?)<\/div>/gs)]
      .map(m=>clean(m[1]).replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
    const calc=piece.split('<span class="calc-conversion"').slice(1).map(block=>
      [...block.split('</div>')[0].matchAll(/<bdi>(.*?)<\/bdi>/gs)].map(m=>clean(m[1])).slice(0,2));
    const ref=piece.match(/<p class="worked-ref">(.+?)<\/p>/s)?.[1];
    parts[letter]={calc,lines,ref};
  }
  test(id+' has an active, sourced walkthrough for every printed part',()=>{
    const list=chapters.filter(c=>c.id===id);
    assert.deepEqual(list.map(c=>c.letter),Object.keys(parts));
    assert.equal(list.length,5);
    assert.deepEqual(q.original.map(p=>[p.width,p.height]),[sizes[i]]);
    for(const chapter of list) {
      const {rows,reference}=lessonRows(chapter,parts);
      assert.match(reference,/עמ׳/);
      assert.ok(rows.length>=3);
      rows.forEach(({label,note,math},j)=>{
        assert.ok(label && note);
        for(const formula of math) {
          assert.doesNotMatch(formula,/undefined|NaN|Infinity/);
          katex.renderToString(formula,{displayMode:true,throwOnError:true});
        }
        const scan=scanView({src:'card.webp',getAttribute:attr=>q.original[0][attr]},chapter.key,j,rows[j].focus);
        assert.match(scan,/<image href="card.webp"/);
        assert.doesNotMatch(scan,/undefined|NaN/);
        if(id===ids[1]){
          assert.match(rows[j].source,/עמ׳/);
          if(rows[j].focus==='return') assert.match(scan,/מ־N₂ מימין אל N₁/);
          if(rows[j].focus==='cut') assert.match(scan,/נתק באפס ב־A/);
          if(rows[j].focus==='target') assert.match(scan,/הדרישה לחיבור כוכב/);
        }
      });
      const formulas=rows.flatMap(r=>r.math).join(' ');
      if(chapter.key==='2a'){
        assert.deepEqual(rows.filter(r=>r.focus).map(r=>r.focus),['return','line','branch1','branch2','branch3']);
        assert.ok(rows.some(r=>r.vector?.conjugate));
        assert.ok(rows.some(r=>r.check));
      }
      if(chapter.key==='2b'){
        assert.deepEqual(rows.filter(r=>r.focus?.startsWith('impedance')).map(r=>r.focus),['impedance1','impedance2','impedance3']);
        assert.ok(rows.some(r=>r.check));
      }
      if(chapter.key==='2c'){
        assert.match(rows[0].note,/מניחים/);
        assert.deepEqual(rows.slice(1,4).map(r=>r.focus),['branch1','branch2','branch3']);
        assert.ok(formulas.includes('Q_{C,1}'));
      }
      if (chapter.key==='1b') {
        const {phases} = rows[0].scene.data;
        for(const i of [0,1,5]) assert.ok(formulas.includes(parts['ב'].lines[i]));
        assert.deepEqual(phases.map(d=>d.a),[0,-120,120]);
        phases.forEach(d=>assert.equal(d.r,400/Math.sqrt(3)));
      }
      if (chapter.key==='1c') {
        assert.match(reference,/עמ׳ 3, 6/);
        assert.equal(rows[0].math[0],parts['ג'].lines[0]);
        assert.equal(rows.at(-1).math[0],parts['ג'].lines.at(-1));
      }
      if (chapter.key==='1e') {
        assert.deepEqual(rows.flatMap(r=>r.math),parts['ה'].lines.slice(0,2));
        assert.ok(formulas.includes('I_\\Delta'));
      }
      if (['1b','2a','3a'].includes(chapter.key)) {
        const {type,stage,data:{total:{r,a}}}=rows.at(-1).scene;
        assert.equal(type,'currents');
        assert.equal(stage,'reverse');
        assert.ok(Number(r)>0 && Number(a)<0);
        assert.ok(formulas.includes((Number(a)+180).toFixed(2)));
      }
      if (['1c','3b'].includes(chapter.key)) {
        assert.equal(rows[0].vector.conjugate,true);
        assert.match(formulas,/I_\{phA\}\^\*/);
      }
      if (chapter.number===2) {
        // The optional voltage sanity check in 2b lives in the full solution.
        const shared=parts[chapter.letter].lines;
        const required=chapter.key==='2b' ? shared.slice(0,shared.findIndex(eq=>eq.includes('I_{l2}'))) : shared;
        const rendered=rows.flatMap(r=>r.math);
        let pos=0;
        for (const eq of required) {
          const at=rendered.indexOf(eq,pos);
          assert.ok(at>=pos,chapter.key+' missing bank line '+eq);
          pos=at+1;
        }
      }
      if(chapter.key==='2c') assert.match(formulas,/3\\cdot2\\pi\\cdot50\\cdot\(400\/\\sqrt3\)\^2/);
      if(chapter.key==='2b') assert.doesNotMatch(formulas,/U_\{Z_1\}/);
      if(chapter.key==='3e') assert.match(formulas,/U_\{Z_1\}=U_1-U_N/);
    }
  });
}
