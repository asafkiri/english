import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerB} from '../assets/concepts-summer-b-2025.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2025/summer-b.json'));
const items=n=>summerB.get('2025-summer-b-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('both summer B codes use the same eight questions and every hint opens at a unique step',()=>{
  assert.equal(summerB.size,8);
  for(const {number:n,page,solution} of paper){
    const rendered=withConcepts(solution,'2025-summer-b-'+n);
    const staticPage=read('exams/2025/summer-b/'+n+'/index.html');
    assert.ok(items(n).length>=2);
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length);
    for(const item of items(n)){
      assert.ok(item.book.includes('90624 / 97162') && item.book.includes('עמ׳ '+page+' בשאלון'));
      assert.ok(item.check.question && item.check.answer);
      assert.ok(item.states.length>=2);
      const drawings=new Set(item.states.map(s=>s.art.replace(/<text .*?<\/text>|aria-label="[^"]*"/g,'')));
      assert.ok(drawings.size===item.states.length,item.title);
      for(const html of [rendered,staticPage]){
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
test('the return conductor belongs to the loop model only, and the neutral depends on phase assignment',()=>{
  const layers=paper[0].solution.match(/<g data-layer="(loop|phase)"[^>]*>.*?<\/g>/g);
  assert.match(layers[0],/>PE</);
  assert.doesNotMatch(layers[1],/>PE</);
  assert.match(layers[1],/>L3</);
  assert.match(art(2,0,1),/>120°</);
  assert.match(art(2,0,2),/>60°</);
  assert.match(art(2,0,2),/40.73 A/);
  assert.match(art(2,0,3),/81.46 A/);
});
test('the shared conductor ends at the split only in the alternative supply',()=>{
  assert.match(art(4,1,0),/M94 139H318/);
  assert.doesNotMatch(art(4,1,0),/PEN/);
  assert.match(art(4,1,1),/PEN/);
  assert.match(art(4,1,1),/M180 73V139H318/);
  assert.doesNotMatch(items(4)[1].check.art,/PEN|TN-C-S/);
});
test('the common impedance stays in series when the two branches are reduced',()=>{
  const q=paper[5].solution;
  assert.match(q,/Zs \+ \(Z₁ ∥ Z₂\)/);
  assert.match(q,/1.23543 \+ j9.91321/);
  assert.match(q,/1.23543 \+ j10.37035/);
});
test('the two coil settings give different feeder readings for the same fault magnitude',()=>{
  const q=paper[6].solution;
  for(const i of [71.44,61.44]){
    assert.equal(Math.abs(i-66.44),5);
    assert.ok(q.includes(i+' − 36.27 ≈ '+(i-36.27).toFixed(2)+' A'));
  }
});
test('identify the pole protection before a fault appears, even with both electrodes drawn',()=>{
  const concept=items(8).find(item=>item.answerTerm==="TT");
  const [marks,tt,tn,fault]=concept.states.map(s=>s.art);
  assert.match(marks,/3L \+ N/);
  assert.match(marks,/>PE</);
  for(const drawing of [tt,tn]){
    assert.match(drawing,/M101 122H143V175M235 60V175/);
    assert.doesNotMatch(drawing,/מעבר דרך האדמה/);
  }
  assert.doesNotMatch(tt,/M143 122H235/);
  assert.match(tn,/M143 122H235/);
  assert.match(concept.check.art,/M147 151H300/);
  assert.doesNotMatch(concept.check.art,/איפוס|>TT</);
  assert.match(fault,/מעבר דרך האדמה/);
  assert.match(paper[7].solution,/זו הנחת הפתרון/);
});

test('the busbar dimension runs between centres in the solution and in the transverse view',()=>{
  const q=paper[5].solution;
  assert.match(q,/M100 154H180/);
  for(const x of [100,180,260])assert.ok(q.includes('x="'+(x-8)+'" y="166" width="16" height="96"'));
  const section=art(6,2,1);
  assert.match(section,/M76 44H176/);
  assert.match(section,/d = 5 cm/);
  assert.match(art(6,2,0),/45 cm/);
});
test('the light model halves the solid angle and limits the directions to the lower hemisphere',()=>{
  const [full,half]=items(8).find(i=>i.at.includes('שטף האור')).states;
  for(const [s,n] of [[full,12],[half,6]]){
    const angles=Array.from(s.art.matchAll(/rotate\(([-.0-9]+)\)/g),m=>Number(m[1]));
    assert.equal(angles.length,n);
    assert.equal(angles.filter(a=>a>0).length,6);
  }
  assert.match(half.art,/2π sr/);
});
test('the independent exercises trace different layouts and keep the answer hidden',()=>{
  const a=items(4)[1], b=items(8).find(i=>i.answerTerm==='TT');
  for(const exercise of [a,b]){
    assert.ok(exercise.states.every(s=>s.art!==exercise.check.art));
    assert.doesNotMatch(exercise.check.art,/TN-S|TN-C-S|>TT</);
  }
  assert.match(a.check.art,/M175 69V134H93/);
  assert.match(b.check.art,/M147 151H300/);
});

test('the farm feeder, outlet limits and barn fault use separate diagrams',()=>{
  const [power,capacity,rcd,conductors]=items(1);
  assert.match(power.book,/פברואר 2026, עמ׳ 20/);
  assert.match(capacity.intro,/הערה \(4\) בעמ׳ 400/);
  assert.match(capacity.states[1].art,/134 × 0\.70 = 93\.80 A/);
  assert.match(capacity.states[2].art,/166 × 0\.70 = 116\.20 A/);
  assert.match(rcd.states[0].art,/לוח רפת.*300 mA/);
  assert.match(rcd.states[1].art,/בית תקע.*≤ 32 A.*> 32 A.*30 mA.*100 mA/);
  assert.doesNotMatch(conductors.states[0].art,/>PE</);
  assert.match(conductors.states[1].art,/>PE<.*150 m \+ 150 m/);
  assert.match(conductors.states[2].art,/2\.50291 \+ j0\.49703 Ω/);
});
