import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {concepts} from '../assets/concepts-reform-2025.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2025/spring-a-reform.json'));
test('each concept has a unique anchor, a diagram, a source and a readable static alternative',()=>{
  assert.equal(concepts.size,9);
  for(const q of paper){
    const id='2025-spring-a-reform-'+q.number;
    const items=concepts.get(id);
    const html=withConcepts(q.solution,id);
    const page=read('exams/2025/spring-a-reform/'+q.number+'/index.html');
    assert.equal(items.length,q.number===5?2:1);
    assert.equal(html.split('class="concept-slot"').length-1,items.length,id);
    assert.ok(page.includes('assets/concept-window.mjs'));
    for(const item of items){
      assert.ok(item.book.includes('עמ׳'));
      for(const state of item.states){
        assert.match(state.art,/<svg [^>]+role="img" aria-label="[^"]+"/);
        assert.ok(state.note.length>10);
        assert.ok(page.includes(state.note));
      }
      assert.ok(html.includes('<summary>'+item.title+'</summary>'));
      assert.ok(page.includes('<summary>'+item.title+'</summary>'));
    }
    assert.equal(withConcepts(q.solution,'2025-spring-a-'+q.number),q.solution);
    assert.equal(withConcepts(q.solution+q.solution,id),q.solution+q.solution);
  }
});
test('TT distinguishes the electrode limit from the fault loop and the neutral break',()=>{
  const [tt,rcd]=concepts.get('2025-spring-a-reform-5');
  assert.match(tt.book,/141.*49.*137–138/);
  assert.equal(tt.states[0].art.match(/0.5 Ω/g).length,2);
  assert.doesNotMatch(tt.states[0].art,/concept-flow/);
  assert.deepEqual(tt.states.map(s=>s.label),['זיהוי TT','השוואה לאיפוס','הפעל תקלה']);
  assert.match(tt.states[0].note,/נקודה <bdi>B/);
  assert.doesNotMatch(tt.states[1].art,/concept-flow/);
  assert.match(tt.states[1].art,/PEN/);
  assert.match(tt.states[2].art,/concept-flow/);
  assert.match(tt.book,/152, איור 2.*151 באיור 1/);
  assert.match(tt.book,/112.*113/);
  assert.match(rcd.states[0].note,/בהיעדר זליגה/);
  assert.match(rcd.states[1].note,/מחוץ לטבעת/);
});

test('the answer shortcut identifies exactly one matching term in this paper',()=>{
  for(const [number,term] of [[1,'TN-C-S'],[5,'TT']]){
    const id='2025-spring-a-reform-'+number;
    const html=withConcepts(paper[number-1].solution,id);
    assert.ok(html.includes('data-answer-term="'+term+'"'));
    const answers=html.split('<h3>דרך הפתרון</h3>')[0];
    assert.equal(answers.split('>'+term+'</bdi>').length,2);
    assert.ok(read('exams/2025/spring-a-reform/'+number+'/index.html').includes('data-answer-term="'+term+'"'));
  }
});
