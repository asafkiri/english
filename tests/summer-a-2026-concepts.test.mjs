import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2026/summer-a.json'));
const items=n=>summerA26.get('2026-summer-a-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('each illustrated step has a unique anchor and the same practice in both reading modes',()=>{
  assert.equal(summerA26.size,8);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2026-summer-a-'+n);
    const page=read('exams/2026/summer-a/'+n+'/index.html');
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

test('opening A breaks only the neutral return, while the three loads stay connected',()=>{
  const [closed,open]=[0,1].map(j=>art(1,0,j));
  for(const s of [closed,open]){
    for(const z of ['Z1','Z2','Z3','N1','N2'])assert.ok(s.includes('>'+z+'<'));
    assert.match(s,/M40 38V196H150M320 38V196H210/);
  }
  assert.match(closed,/M150 196H210/);
  assert.doesNotMatch(open,/M150 196H210/);
  assert.match(open,/M150 196L193 172/);
  assert.match(art(1,0,2),/282.3/);
});

test('the feeder contact closes, parallel impedances combine only on AB and the T model retains one shunt',()=>{
  assert.match(art(2,0,0),/M274 73L301 47/);
  assert.match(art(2,2,1),/M274 73H309/);
  assert.equal(art(3,0,0).split('>Z₁<').length-1,2);
  assert.match(art(3,0,1),/>Z₁ \/ 2</);
  assert.match(art(3,0,1),/Z\(C\) = Z\(B\) \+ Zbc/);
  const model=art(4,0,1);
  assert.equal(model.split('>Z / 2<').length-1,2);
  assert.match(model,/3.75 µF/);
  assert.match(art(4,1,1),/Is = Ir \+ Ic/);
});

test('TT identification precedes fault flow and the colourless quiz has a metallic return',()=>{
  const x=items(5)[2];
  assert.equal(x.answerTerm,'TT');
  assert.ok(paper[4].solution.split('דרך הפתרון')[0].includes('<bdi dir="ltr">TT</bdi>'));
  assert.match(art(5,2,0),/M297 154V179/);
  assert.doesNotMatch(art(5,2,0),/M63 137H244/);
  assert.match(art(5,2,1),/M63 137H244/);
  assert.match(x.states[2].note,/השערה/);
  assert.match(x.check.art,/M297 60H117M182 60V131H117/);
  assert.doesNotMatch(x.check.art,/TN-C-S/);
  assert.match(x.check.answer,/TN-C-S/);
  assert.match(art(5,3,1),/229.8 V/);
});

test('count only one L1 per group or multicore cable and update the grouping factor',()=>{
  for(const [n,i,j,count] of [[5,1,0,2],[5,1,1,3],[6,0,0,3],[6,0,1,4]]){
    assert.equal(art(n,i,j).split('>L1<').length-1,count);
  }
  assert.ok(art(6,0,2).includes((4*368*.96*.60).toFixed(2)));
  assert.ok(art(6,0,0).includes((3*368*.96*.65).toFixed(3)));
});

test('Q6 pairs 800 A with both equivalent components in Knapp, and buys four whole cables',()=>{
  const [paths,equivalent,knapp,limit]=items(6)[1].states.map(s=>s.art.replace(/<[^>]+>/g,''));
  assert.equal(art(6,1,0).match(/>200 A</g).length,4);
  assert.match(paths,/4 × 200 A = 800 A/);
  for(const term of ['800 A','R₁ / 4','X₁ / 4','57⁻¹'])assert.ok(equivalent.includes(term));
  const r=150/(57*300*4),x=.08*.15/4;
  const drop=Math.sqrt(3)*800*(r*1.2751*.92+x*Math.sqrt(1-.92**2));
  assert.ok(knapp.includes('ΔU = √3 · I · (RL · cosφ + XL · sinφ)'));
  for(const term of ['√3 · 800',drop.toFixed(6)+' V',(100*drop/400).toFixed(2)+'%'])assert.ok(knapp.includes(term));
  assert.match(limit,/20 V/);
  assert.match(art(6,2,0),/200² × \[\(1\/57\) × 150 \/ 300\]/);
  assert.match(art(6,2,1),/800² × \[\(1\/57\) × 150 \/ 1,200\]/);
  assert.match(art(6,2,2),/4 × 150 = 600 m/);
});

test('the polar reading is approximate and both angles are taken from the vertical',()=>{
  const h=Math.sqrt(275*27.1/75);
  assert.match(art(7,0,1),/300 − 25 ≈ 275/);
  assert.match(art(7,0,2),/7,452.5 cd/);
  for(const [j,x] of [[1,10],[2,20]]){
    const d=Math.hypot(x,8),a=Math.atan(d/h)*180/Math.PI;
    assert.ok(art(7,1,j).includes(d.toFixed(2)+' m'));
    assert.ok(art(7,1,j).includes(a.toFixed(1)+'°'));
  }
  assert.match(art(7,2,1),/= 15</);
  assert.match(art(7,2,2),/= 55</);
});

test('a PEN break preserves local bonding and neither RCD example breaks PE',()=>{
  const broken=art(8,0,2);
  assert.match(broken,/M63 76H105M143 76H182/);
  assert.doesNotMatch(broken,/M63 76H182/);
  for(const s of [art(8,0,1),broken]){
    assert.match(s,/M182 76V137/);
    assert.match(s,/M182 137H244M182 137V179/);
    assert.match(s,/M182 174H235/);
  }
  for(const j of [0,1])assert.match(art(8,1,j),/M52 176H310/);
  assert.match(art(8,1,0),/M145 123l54 -24/);
  assert.match(art(8,1,1),/M52 123H310/);
});
