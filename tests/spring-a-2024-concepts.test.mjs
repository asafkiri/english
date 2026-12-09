import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springA24} from '../assets/concepts-spring-a-2024.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2024/spring-a.json'));
const items=n=>springA24.get('2024-spring-a-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('each illustrated step has a unique anchor and the same practice in both reading modes',()=>{
  assert.equal(springA24.size,9);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2024-spring-a-'+n);
    const page=read('exams/2024/spring-a/'+n+'/index.html');
    assert.ok(items(n).length>=2);
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length);
    for(const item of items(n)){
      assert.ok(original.some(p=>item.book.match(/עמ׳ (\d+)(?:–(\d+))? בשאלון/)?.slice(1).includes(String(p.page))));
      assert.ok(item.check.question && item.check.answer && item.states.length>=2);
      const drawings=item.states.map(s=>s.art.replace(/<text .*?<\/text>|aria-label="[^"]*"/g,''));
      assert.equal(new Set(drawings).size,item.states.length,item.title);
      for(const html of [rendered,page]){
        assert.equal(html.split('<summary>'+item.title+'</summary>').length,2,item.title);
        assert.ok(html.includes(item.check.question) && html.includes(item.check.answer));
        for(const s of item.states){
          assert.match(s.art,/<svg [^>]*role="img" aria-label="[^"]+"/);
          assert.ok(html.includes(s.note));
        }
      }
    }
  }
});

test('protection identification precedes the fault and has an independent monochrome exercise',()=>{
  for(const [n,term] of [[1,'TN-S'],[2,'TN-C-S'],[9,'TT']]){
    const item=items(n).find(x=>x.answerTerm===term);
    const [start,wiring,fault]=item.states;
    assert.doesNotMatch(start.art,/>PE</);
    assert.match(wiring.art,/>PE</);
    assert.equal(wiring.art.includes('>PEN<'),n===2);
    assert.doesNotMatch(wiring.art,/>תקלה</);
    assert.match(fault.art,/>תקלה</);
    assert.match(item.check.art,/#161616/);
    assert.doesNotMatch(item.check.art,/#205ca3|#00735d|#aa3320/);
    assert.equal(item.check.answer.includes(term),false);
  }
  assert.match(items(2)[0].states[1].note,/אי אפשר להוכיח/);
  assert.match(items(9)[2].states[2].note,/בקרקע/);
});

test('opening A keeps the delta and third load connected on the load side',()=>{
  for(const s of items(5)[2].states){
    assert.match(s.art,/>Z₃</);
    assert.match(s.art,/>N</);
    assert.equal(s.art.split('rotate(').length-1,3);
  }
  assert.match(art(5,2,1),/M46 153H65M97 153H147/);
  assert.match(art(5,2,2),/18.77 V/);
  assert.match(items(5)[3].states[1].note,/שקול למשולש/);
});

test('numerical checks for the parallel feeders, the frequency and both distances to the field centre',()=>{
  const capacity=7*286*0.54;
  assert.ok(7*253*0.54<1000 && capacity>=1000);
  assert.ok(items(7)[1].check.answer.includes(capacity.toFixed(2)));
  assert.ok(art(8,2,2).includes(360*60*0.015+'°'));
  const lux=x=>7500*15/Math.hypot(15,17.5,x)**3;
  assert.ok(items(9)[0].states[2].note.includes((2*lux(0)+4*lux(40)).toFixed(2)));
  assert.ok(art(9,4,2).includes((235/(57*16)+1.5/6).toFixed(3)));
});

test('the shared diagrams keep neutral distinct from earth and the phase route separate from bonding',()=>{
  const delta=paper[4].solution;
  assert.ok(delta.includes('מוליך האפס שמקשר'));
  assert.ok(!delta.includes('M180 276v10m-13'));
  const poles=paper[8].solution.split('aria-label="למעלה רואים')[1].split('</svg>')[0];
  assert.match(poles,/M86 60H296V142H116/);
  assert.doesNotMatch(poles.split('data-layer="six"')[0],/M40 254H320/);
  assert.match(poles.split('data-layer="six"')[1],/M40 254H320/);
  assert.ok(poles.includes('אלקטרודת המרכזייה נשארת נפרדת'));
});
