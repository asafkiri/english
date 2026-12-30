import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springB26} from '../assets/concepts-spring-b-2026.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2026/spring-b.json'));
const items=n=>springB26.get('2026-spring-b-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('each illustrated step has a unique anchor and the same practice in both reading modes',()=>{
  assert.equal(springB26.size,8);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2026-spring-b-'+n);
    const page=read('exams/2026/spring-b/'+n+'/index.html');
    assert.ok(items(n).length>=2);
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length);
    for(const item of items(n)){
      assert.ok(item.book.includes('עמ׳ 4–5 בשאלון') ? n===4 : original.some(p=>item.book.includes('עמ׳ '+p.page+' בשאלון')));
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
test('the branch remains in the voltage comparison after reduction for current sharing',()=>{
  assert.match(art(1,0,0),/M180 52V164/);
  assert.doesNotMatch(art(1,0,1),/M180 52V164/);
  assert.match(art(1,1,0),/395.25 V.*391.31 V/);
});
test('the fault shifts the reference to T and compensation exceeds the capacitive current',()=>{
  assert.match(art(2,0,1),/M88 183L180 25/);
  assert.match(art(2,0,1),/M88 183L272 183/);
  assert.match(art(2,1,1),/59.54 − 54.13 = 5.41/);
});
test('the tap comparison is at D and the breaker uses two different references',()=>{
  assert.equal(items(3).length,3);
  assert.match(art(3,0,1),/402\.75 V.*410\.35 V/);
  assert.match(art(3,1,0),/394\.08 V/);
  assert.match(art(3,1,1),/405\.03 V/);
  assert.match(art(3,2,1),/410\.35–411\.40/);
  assert.match(items(3)[2].check.answer,/405\.03.*403\.98/);
  assert.match(art(4,1,0),/I \/ Ir = 10/);
  assert.match(art(4,1,1),/10 In = 2,500/);
  assert.match(items(4)[1].book,/4–5/);
});
test('the tie closes only in the second state and only line impedance is halved',()=>{
  assert.doesNotMatch(art(5,0,0),/M259 118V76/);
  assert.match(art(5,0,1),/M259 118V76/);
  assert.match(art(5,0,1),/Zs \+ ZL \/ 2/);
});
test('all 45 luminaire centres have half a pitch at each wall',()=>{
  const points=[...art(6,0,1).matchAll(/<circle cx="(\d+)" cy="(\d+)"/g)].map(m=>m.slice(1).join(','));
  assert.equal(points.length,45);
  for(let x=60;x<=300;x+=30)for(let y=49;y<=169;y+=30)assert.ok(points.includes(x+','+y));
  assert.match(art(6,1,1),/62.937%/);
});
test('the second transformer doubles fixed losses while halving total copper loss',()=>{
  assert.match(art(7,2,0),/2 \+ 14 = 16/);
  assert.match(art(7,2,1),/4 \+ 2 × 3.5 = 11/);
});
test('the final three parts use the continuation scan and the new circuit limit',()=>{
  for(const item of items(8).slice(2))assert.match(item.book,/עמ׳ 9 בשאלון/);
  assert.match(art(8,2,1),/0.90 &lt; 1.50|0.90 < 1.50/);
  assert.match(items(8)[1].book,/מעגלים סופיים.*193/);
});
