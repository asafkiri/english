import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springBReform} from '../assets/concepts-spring-b-reform-2025.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const questions=JSON.parse(read('content/exams/2025/spring-b-reform.json'));
const key=n=>'2025-spring-b-reform-'+n;
const items=n=>springBReform.get(key(n));
const art=(n,i,j)=>items(n)[i].states[j].art;

test('97162 attaches every explanation once in the solution and the reading page',()=>{
  assert.equal(springBReform.size,9);
  let states=0;
  for(const {number:n,solution,page} of questions){
    const html=withConcepts(solution,key(n));
    const published=read('exams/2025/spring-b-reform/'+n+'/index.html');
    const anchors=[...solution.matchAll(/<(p|h4)>([\s\S]*?)<\/\1>/g)];
    assert.equal(items(n).length,[3,2,5,3,2,4,2,3,2][n-1]);
    assert.equal(html.split('class="concept-slot"').length-1,items(n).length);
    assert.equal(withConcepts(solution+solution,key(n)),solution+solution);
    const shortcut={3:'TN-C-S',4:'IT',5:'EB'}[n];
    if(shortcut){
      assert.equal(items(n).filter(i=>i.answerTerm===shortcut).length,1);
      assert.equal(html.split('<h3>דרך הפתרון')[0].split('>'+shortcut+'</bdi>').length,2);
    }
    for(const item of items(n)){
      assert.equal(anchors.filter(m=>m[2].includes(item.at)).length,1,item.at);
      assert.ok(item.book.includes('97162') && item.book.includes('עמ׳ '+page+' בשאלון'));
      assert.ok(published.includes(item.book));
      states+=item.states.length;
      for(const content of [html,published]){
        assert.equal(content.split('<summary>'+item.title+'</summary>').length,2,item.title);
        for(const state of item.states){
          assert.match(state.art,/<svg [^>]+role="img" aria-label="[^"]+"/);
          assert.ok(content.includes(state.note));
        }
      }
    }
  }
  assert.equal(states,62);
});

test('the assumed PEN and the single bond stay connected in both supply views',()=>{
  const tn=items(3)[3];
  assert.match(tn.states[1].note,/בהנחת הפתרון.*PEN/);
  for(const s of tn.states.slice(1)){
    for(const [role,d] of Object.entries({
      pen:'M93 58H180',neutral:'M93 138H180V58H270',pe:'M93 193H270',bond:'M180 138V193'
    })){
      assert.equal(s.art.split('data-role="'+role+'"').length,2);
      assert.match(s.art,new RegExp('d="'+d+'"[^>]*data-role="'+role+'"'));
    }
  }
  for(const text of [tn.book,questions.find(q=>q.number===3).solution]){
    assert.match(text,/פרק ז׳ סימן א׳, תקנה 36.*135/);
  }
});

test('use reform feeder data and distinguish the open conductor from the requested EB voltage',()=>{
  for(const {art:a} of items(4)[0].states){
    assert.match(a,/438.50 A/);
    assert.doesNotMatch(a,/438.41 A/);
    assert.equal(a.split('>סגור<').length,2);
    assert.equal(a.split('>פתוח<').length,2);
  }
  assert.match(art(4,1,1),/446.88 A/);
  assert.match(art(5,1,0),/M94 48H132/);
  assert.match(art(5,1,1),/M94 48L127 24/);
  assert.doesNotMatch(art(5,1,1),/M94 48H132/);
  assert.match(art(5,1,2),/E = O.*UEB ≈ 115.47∠0° V/);
});

test('walk upstream, use the neutral CT ratio, and measure the angles to the vertical',()=>{
  assert.deepEqual(items(6)[0].states.map(s=>s.label),['DE','CD','BC','AB']);
  for(const [j,current] of ['21.65','44.27','67.66','91.41'].entries()){
    assert.ok(art(6,0,j).includes(current+' A'));
  }
  assert.match(art(7,1,1),/400 × 5 \/ 500 = 4 A/);
  assert.match(art(8,1,0),/M35 52L95 37L155 52/);
  for(const [i,d,j] of [[0,Math.hypot(6,7),2],[1,Math.hypot(6,1.5),1]]){
    assert.ok(art(8,i,j).includes((Math.atan(d/6)*180/Math.PI).toFixed(2)+'°'));
    assert.ok(art(8,i,j).includes(d.toFixed(2)+' m'));
  }
  assert.match(art(9,0,1),/200 kvar.*0.92035/);
  assert.equal(items(9)[1].states[1].label,(800*Math.sqrt(2*0.8/7)).toFixed(2)+' kVA');
});
