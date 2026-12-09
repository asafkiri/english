import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springB24} from '../assets/concepts-spring-b-2024.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2024/spring-b.json'));
const items=n=>springB24.get('2024-spring-b-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('each illustrated step has a unique anchor and the same practice in both reading modes',()=>{
  assert.equal(springB24.size,9);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2024-spring-b-'+n);
    const page=read('exams/2024/spring-b/'+n+'/index.html');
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

test('the lighting cabinet bond changes without tying the pole body to neutral',()=>{
  const s=paper[8].solution;
  const diagram=s.slice(s.lastIndexOf('<svg class="dia"'),s.lastIndexOf('</svg>'));
  assert.match(diagram,/M35 55H284V72M35 122H284V104/);
  assert.match(diagram,/M239 151H331M284 151V208/);
  assert.doesNotMatch(diagram.split('data-layer="after"')[0],/M111 122V165/);
  assert.match(diagram.split('data-layer="after"')[1],/M111 122V165/);
  // Static reading and print do not run the app's layer initializer.
  for (const html of [s, read('exams/2024/spring-b/9/index.html')]) {
    assert.match(html, /data-study-view="after"/);
    assert.match(html, /<g data-layer="before" hidden>/);
    assert.match(html, /<g data-layer="after">/);
  }
  assert.deepEqual(items(9).map(x=>x.answerTerm).filter(Boolean),['TT','TN-C-S','נשאר בהארקת הגנה TT']);
});

test('identify protection from the drawing before following a fault, with separate monochrome quizzes',()=>{
  assert.doesNotMatch(art(1,0,0),/>PE</);
  assert.match(art(1,0,1),/>PE</);
  assert.match(art(1,0,2),/>תקלה</);
  assert.match(items(7)[3].states[2].note,/כדי לזהות בוודאות/);
  for(const n of [1,5,7,9])for(const item of items(n).filter(x=>x.answerTerm||x.check.art)){
    assert.match(item.check.art,/#161616/);
    assert.doesNotMatch(item.check.art,/#205ca3|#00735d|#aa3320/);
  }
});

test('the neutral opens only between the stars and its source earth stays visible',()=>{
  assert.match(art(5,1,0),/M55 141H303/);
  assert.match(art(5,1,1),/M55 141H157M201 141H303/);
  for(const s of items(5)[1].states.slice(0,2)){
    assert.match(s.art,/M55 50V172/);
    assert.match(s.art,/>B</);
  }
  assert.match(art(5,3,1),/194.60/);
});

test('the limiting values in the exercises follow the exam inputs',()=>{
  assert.ok(items(1)[2].states[1].note.includes((27.5158*Math.sqrt(.5/2)).toFixed(2)));
  assert.ok(items(2)[1].states[2].note.includes((630/(3*.86*1.05*.70)).toFixed(2)));
  assert.ok(items(3)[0].states[1].note.includes('השוואה'));
  assert.ok(art(7,2,1).includes(Math.sqrt(12*2500*(5/6)*6*100/(1.76*25.2686**2)).toFixed(2)));
  assert.ok(art(8,2,1).includes(360*50*.012+'°'));
  const E=d=>7500*18/Math.hypot(18,d)**3;
  assert.ok(items(9)[0].states[1].note.includes((6*E(50)).toFixed(2)));
  assert.ok(items(9)[1].states[3].note.includes((E(0)+2*E(50)+2*E(50*Math.sqrt(3))+E(100)).toFixed(2)));
});
