import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springA26} from '../assets/concepts-spring-a-2026.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2026/spring-a.json'));
const items=n=>springA26.get('2026-spring-a-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('each illustrated step has a unique anchor and the same practice in both reading modes',()=>{
  assert.equal(springA26.size,8);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2026-spring-a-'+n);
    const page=read('exams/2026/spring-a/'+n+'/index.html');
    assert.ok(items(n).length>=2);
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length);
    for(const item of items(n)){
      assert.ok(original.some(p=>item.book.includes('עמ׳ '+p.page+' בשאלון')));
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
test('the road plan distance becomes the base of the side view, with angles from vertical',()=>{
  for(const [j,d] of [[1,5],[2,Math.hypot(15,5)]]){
    assert.ok(art(1,0,j).includes((Math.atan(d/6)*180/Math.PI).toFixed(2)+'°'));
  }
  assert.ok(art(2,3,1).includes((20000/(3*2*Math.PI*50*400**2)*1e6).toFixed(2)+' µF'));
});
test('minimum voltage and fault angle follow the stated references',()=>{
  assert.match(art(3,2,0),/BC\s+\+1.69 A\s+CD\s+−77.69 A/);
  assert.match(art(3,2,1),/398.118.*398.087.*399.031/);
  assert.match(art(4,1,1),/U₂g = 0/);
  assert.match(art(4,2,1),/150° − 180° = −30°/);
  assert.match(art(4,3,1),/198.05 − 188.05 = 10 A/);
});
test('the path from B to C passes through a transformer in both views',()=>{
  for(const {art:s} of items(5)[0].states){
    assert.match(s,/M20 114H46M201 114H328/);
    assert.doesNotMatch(s,/M20 114H328|M46 114H201/);
    assert.match(s,/M46 114V48H78M150 48H201V180H150M46 114V180H78/);
  }
  for(const n of [3,4])assert.ok(art(5,1,n-3).includes((22.051/(1-.025*n)-1.9).toFixed(2)));
});
test('six equal conductors share the current, only their impedance is divided by six',()=>{
  assert.equal(art(6,0,0).split('>230.94 A<').length-1,6);
  assert.match(art(6,0,1),/Z \/ 6/);
  for(const [j,r] of [332,383].entries())assert.ok(art(6,1,j).includes((r*.85*.73).toFixed(2)+' A'));
});
test('the two equivalent annual durations use different powers of the load fraction',()=>{
  for(const k of [1,2]){
    const hours=52*(6*(6*.3**k+9+9*.15**k)+24*.05**k);
    assert.ok(art(7,1,k-1).includes(hours.toLocaleString('en-US')));
  }
});
test('local electrode, separate return and shared section can be identified without colour',()=>{
  const tt=art(1,3,0),tns=art(8,3,2),split=art(8,3,3);
  assert.match(tt,/M297 160V177/);
  assert.doesNotMatch(tt,/M62 143H243/);
  assert.match(tns,/M62 143H243/);
  assert.doesNotMatch(tns,/PEN/);
  assert.match(split,/PEN/);
  assert.match(split,/M173 83V143H243/);
  assert.doesNotMatch(items(8)[3].check.art,/TN-C-S|PEN/);
  assert.match(paper[7].prompt,/M58 145V221M58 194H271/);
});
test('the last two parts point to the correct scans and distinguish trip time from cable withstand',()=>{
  assert.deepEqual(paper[7].original.map(p=>p.page),[9,10,11]);
  for(const i of [4,5])assert.match(items(8)[i].book,/עמ׳ 10 בשאלון/);
  assert.match(items(8)[6].book,/עמ׳ 11 בשאלון/);
  assert.match(paper[7].prompt,/M198 83V147/);
  for(const [j,s] of [95,120].entries())assert.ok(art(8,5,j).includes(((76*s/5000)**2).toFixed(2)+' s'));
});
