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
test('Q5 · one worked example per part and the same tap and capacitor data in the diagrams',()=>{
  const sections=withConcepts(paper[4].solution,'2025-summer-b-5').split('<details class="worked-part">').slice(1);
  assert.equal(sections.length,5);
  const [taps,bank,fault,supply,neutral]=sections.map((section,i)=>{
    const entries=items(5).filter(item=>section.includes('<summary>'+item.title+'</summary>'));
    assert.equal(entries.length,1,'part '+i);
    return entries[0];
  });
  assert.match(sections[0],/data-study-view="tap5"/);
  assert.doesNotMatch(sections[4],/data-study-view="tap5"/);
  assert.match(sections[4],/data-study-view="grid"/);
  const drop=Number(sections[0].match(/\\Delta U_\{TR\}\\approx([\d.]+)/)[1]);
  for(const [i,kv] of [22,21.45,20.90].entries()){
    const expected=(Math.sqrt(3)*12.38*400/kv-drop).toFixed(2);
    assert.ok(taps.states[i].art.includes(kv.toFixed(2)+' kV'));
    assert.ok(taps.states[i].art.includes(expected+' V'));
  }
  assert.match(bank.states[0].art,/440 V.*250 kvar/);
  assert.ok(bank.states[1].art.includes((250*(400/440)**2).toFixed(2)+' kvar'));
  assert.match(fault.states[0].art,/\|Z\| = 7\.8/);
  assert.match(fault.states[1].art,/0\.64.*8\.43703/);
  assert.equal(supply.states[0].art.match(/>מוזן</g).length,3);
  assert.equal(supply.states[1].art.match(/>מוזן</g).length,2);
  assert.match(supply.book,/תקנה 1.*301/);
  const [poles,grid,open,gen]=neutral.states;
  assert.match(poles.art,/>L1<.*>L2<.*>L3<.*>N<.*>PE</);
  assert.match(grid.art,/M180 62L133 119/);
  assert.match(open.art,/M180 62V136/);
  assert.match(gen.art,/M180 62L227 119/);
  for(const state of [grid,open,gen])assert.match(state.art,/M25 190H335.*פה״פ ראשי.*פה״פ בחדר/);
  assert.match(neutral.book,/306.*307.*317.*119.*121/);
});
test('the common impedance stays in series when the two branches are reduced',()=>{
  const q=paper[5].solution;
  assert.match(q,/Zs \+ \(Z₁ ∥ Z₂\)/);
  assert.match(q,/1.23543 \+ j9.91321/);
  assert.match(q,/1.23543 \+ j10.37035/);
});
test('Q7 · one concept per part, with distinct coil, CT and no-load leakage currents',()=>{
  const q=paper[6].solution;
  const parts=withConcepts(q,'2025-summer-b-7').split('<details class="worked-part">').slice(1);
  assert.equal(parts.length,5);
  const [arc,triangle,balance,ct,leakage]=parts.map((part,i)=>{
    const cards=items(7).filter(item=>part.includes('<summary>'+item.title+'</summary>'));
    assert.equal(cards.length,1,'part '+i);
    return cards[0];
  });
  assert.match(arc.states[0].art,/סליל פטרסן.*≈ 0 A/);
  assert.match(arc.states[1].art,/תרומה קיבולית.*תרומת הסליל/);
  assert.match(triangle.states[0].art,/26 MVA.*20.8 MW.*15.6 Mvar/);
  assert.match(triangle.states[1].art,/27.08 MVA.*21.885 MW.*15.949 Mvar/);
  assert.match(balance.states[0].art,/71.44 − 66.44 = 5/);
  assert.match(balance.states[1].art,/66.44 − 61.44 = 5/);
  assert.match(ct.states[0].art,/CT₂Σ.*5 A/);
  assert.match(ct.states[1].art,/L1.*L2.*L3.*CT₂Σ.*סכום אפס.*concept-flow/);
  assert.match(ct.states[2].art,/CT₂Σ.*35.17 A/);
  assert.match(ct.check.answer,/25.17/);
  assert.equal(leakage.states[0].art.match(/<rect /g).length,14);
  assert.equal(leakage.states[1].art.match(/<rect /g).length,1);
  assert.match(leakage.states[0].art,/0.2011543 A.*0.06314 MΩ/);
  assert.match(leakage.states[1].art,/0.01436816 A.*0.884 MΩ/);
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
