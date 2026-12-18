import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springB} from '../assets/concepts-spring-b-2025.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const questions=JSON.parse(read('content/exams/2025/spring-b.json'));
const items=n=>springB.get('2025-spring-b-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('spring B 90624 attaches every explanation once to the original step and the reading page',()=>{
  assert.equal(springB.size,9);
  for(const {number:n,solution,page} of questions){
    const id='2025-spring-b-'+n;
    const html=withConcepts(solution,id);
    const published=read('exams/2025/spring-b/'+n+'/index.html');
    const anchors=[...solution.matchAll(/<(p|h4)>([\s\S]*?)<\/\1>/g)];
    assert.equal(items(n).length,[3,3,2,3,2,2,2,3,3][n-1]);
    assert.equal(html.split('class="concept-slot"').length-1,items(n).length);
    assert.equal(withConcepts(solution+solution,id),solution+solution);
    for(const item of items(n)){
      assert.equal(anchors.filter(m=>m[2].includes(item.at)).length,1,item.at);
      assert.ok(item.book.includes('90624') && item.book.includes('עמ׳ '+page+' בשאלון'));
      for(const content of [html,published]){
        assert.equal(content.split('<summary>'+item.title+'</summary>').length,2,item.title);
        for(const state of item.states){
          assert.match(state.art,/<svg [^>]+role="img" aria-label="[^"]+"/);
          assert.ok(content.includes(state.note));
        }
      }
    }
  }
});

test('four incoming wires leave the protection method open. Only TN-C-S has a bond',()=>{
  const [,identify,fault]=items(1);
  assert.equal(identify.answerTerm,'TN-C-S');
  assert.equal(identify.states.length,3);
  assert.match(identify.states[0].art,/>\?<\/text>/);
  for(const s of identify.states)assert.doesNotMatch(s.art,/concept-flow/);
  for(const tn of [identify.states[1],fault.states[0]]){
    assert.match(tn.art,/M161 130V180H311[^>]*data-conductor="pen-bond"/);
    assert.match(tn.art,/>PEN</);
  }
  for(const tt of [identify.states[2],fault.states[1]]){
    assert.doesNotMatch(tt.art,/pen-bond|>PEN</);
    assert.match(tt.art,/M286 110V130H46/);
    const bodyAndLeads=[...tt.art.matchAll(/<path d="([^"]+)" fill="none" stroke="#00735d"/g)]
      .map(m=>m[1]).filter(d=>!d.includes('h30m-25 5'));
    assert.match(tt.art,/<rect x="244" y="36" width="89" height="125"[^>]*stroke="#00735d"/);
    assert.deepEqual(bodyAndLeads,['M46 130V199M311 161V199']);
  }
  assert.match(fault.states[0].art,/V180H161V130H46V112.*class="concept-flow"/);
  assert.match(fault.states[1].art,/V236H46V130V112[^>]*class="concept-flow" stroke-dasharray/);
});

test('the phase counts do not assign an unmarked neutral to the extra conductor',()=>{
  for(const j of [0,1]){
    const a=art(3,1,j);
    assert.equal(a.split('fill="#865727"').length-1,j?3:18);
    assert.doesNotMatch(a,/>N<|>PE</);
  }
  assert.match(art(3,1,0),/4×\(6×1×240\) \+ 4×1×240/);
  assert.match(art(3,1,1),/1×\(4×185\) \+ 1×95/);
});
test('only one feeder at a time. Both cable choices pass current, only one passes voltage drop',()=>{
  for(const s of items(4)[0].states){
    assert.equal(s.art.split('>סגור<').length,2);
    assert.equal(s.art.split('>פתוח<').length,2);
    assert.match(s.art,/438.41 A/);
  }
  assert.match(art(4,1,0),/512.72 A > 500 A.*4.05 V > 4 V/);
  assert.match(art(4,1,1),/553.28 A > 500 A.*3.704 V < 4 V/);

});
test('examples retain the requested voltage order, winding current, CT ratio and light geometry',()=>{
  assert.match(art(2,0,1),/645 m/);
  assert.match(art(5,0,3),/UOB = 115.47 V/);
  assert.match(art(6,0,1),/52\.11 A/);
  assert.match(art(7,1,1),/100 A.*3.33 A/);
  for(const [i,d,j] of [[0,Math.hypot(6,7),2],[1,Math.hypot(6,1.5),1]]){
    assert.ok(art(8,i,j).includes((Math.atan(d/6)*180/Math.PI).toFixed(2)+'°'));
    assert.ok(art(8,i,j).includes(d.toFixed(2)+' m'));
  }
  assert.match(art(9,0,1),/200 kvar.*0.92035/);
  assert.equal(items(9)[1].states[1].label,(800*Math.sqrt(2*0.8/7)).toFixed(2)+' kVA');
});
