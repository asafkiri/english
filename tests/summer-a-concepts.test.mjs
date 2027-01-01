import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA} from '../assets/concepts-summer-a-2025.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2025/summer-a.json'));
const items=n=>summerA.get('2025-summer-a-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('both summer A codes use the same eight questions and every hint opens at a unique step',()=>{
  assert.equal(summerA.size,8);
  for(const {number:n,page,solution} of paper){
    const rendered=withConcepts(solution,'2025-summer-a-'+n);
    const staticPage=read('exams/2025/summer-a/'+n+'/index.html');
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
test('the comparison removes the neutral bond in TT and the practice hides the name',()=>{
  assert.match(art(1,0,1),/M178 77V142H273/);
  assert.doesNotMatch(art(1,0,2),/PEN|M178 77V142H273/);
  assert.match(art(1,0,2),/M264 135H224V162/);
  assert.doesNotMatch(items(1)[0].check.art,/PEN|איפוס/);
  assert.match(art(1,1,2),/227.30/);
});
test('opening B preserves the shared load node, and its negative imaginary voltage plots below the origin',()=>{
  for(const i of [0,1]){
    assert.match(art(2,1,i),/M155 162H328/);
    assert.equal(art(2,1,i).match(/>Z[123]</g).length,3);
  }
  assert.match(art(2,1,0),/M120 162H155/);
  assert.doesNotMatch(art(2,1,1),/M120 162H155/);
  assert.match(art(2,1,2),/M142 75L49 167/);
  assert.match(art(2,1,2),/rotate\(-19.89\)/);
  assert.match(paper[1].solution,/M62 206V265H291/);
  assert.match(paper[1].solution,/cx="291" cy="265"/);
});
test('only the two identical transformer branches divide, and the seven cable runs are parallel',()=>{
  assert.doesNotMatch(art(4,1,0),/>ZT2</);
  assert.match(art(4,1,1),/Zg \+ ZT \/ 2/);
  assert.equal(art(6,0,0).match(/M50 \d+H310/g).length,7);
  assert.doesNotMatch(paper[5].solution,/7 × 50 m/);
  assert.match(art(6,1,1),/rotate\(180\)/);
});
test('L2 stops short of the L1–L3 fault in both measurement views',()=>{
  for(const i of [0,1]){
    const s=art(7,1,i);
    assert.match(s,/M288 57V161/);
    assert.match(s,/M46 109H255/);
    assert.doesNotMatch(s,/M46 109H288/);
    assert.match(s,/translate\(208 57\) rotate\(180\)/);
  }
  assert.match(paper[6].solution,/−Iₖ \+ 0 \+ Iₖ = 0/);
});
test('the field diagonal becomes the horizontal leg in the side view',()=>{
  assert.match(art(8,1,0),/M165 117L260 22/);
  assert.match(art(8,1,1),/r ≈ 21\.213 m/);
  assert.ok(art(8,1,1).includes((Math.atan(Math.hypot(15,15)/8)*180/Math.PI).toFixed(3)+'°'));
});
test('Summer A Q3 separates the measured PE segment from the whole fault loop and the forbidden second bond',()=>{
  const [bond,segment]=items(3);
  assert.match(bond.book,/תקנה 40\(א\)–\(ג\)/);
  assert.match(segment.book,/תקנה 42\(א\)\(2\).*פברואר 2026, עמ׳ 11.*582/);
  assert.match(art(3,1,0),/0\.34 Ω/);
  assert.match(segment.states[1].note,/מניחים גבול של 50 וולט למפל/);
  assert.match(segment.states[2].note,/עכבת הלולאה המלאה ואופיין זמן–זרם/);
  assert.match(paper[2].solution,/data-view="pe".*data-view="loop".*data-view="ok".*data-view="bad"/);
  assert.doesNotMatch(JSON.stringify(segment),/6\.6|0\.303|230 וולט/);
});
test('Summer A Q4 distinguishes the two return paths and the three operating states of the spare transformer',()=>{
  const [cap,branch,loss,impedance,thermal]=items(4);
  assert.match(cap.book,/פברואר 2026, עמ׳ 16/);
  assert.match(branch.book,/עמ׳ 11–12/);
  assert.match(impedance.book,/עמ׳ 12/);
  assert.match(art(4,3,1),/ΔPcu × Un² \/ Sn².*2\.048 mΩ/);
  assert.match(thermal.book,/עמ׳ 14/);
  assert.match(art(4,4,0),/√\(Iₖ² × t \/ k²\).*7,384\.39 A.*45\.40 mm²/);
  assert.match(art(4,4,1),/44,306\.338 A.*272\.43 mm²/);
  assert.match(loss.book,/עמ׳ 24/);
  assert.match(art(4,2,0),/מנותק.*20\.98 kW/);
  assert.match(art(4,2,1),/בריקם.*26\.86 kW/);
  assert.match(art(4,2,2),/32%.*23\.79 kW/);
});
test('Summer A Q5 compares signed components at C and the loss difference in watts',()=>{
  const [ring,density,sign,loss]=items(5);
  assert.match(ring.book,/עמ׳ 8/);
  assert.match(density.book,/עמ׳ 10/);
  assert.match(sign.states[0].art,/Iᵣ \+ Iʙᴄ = Iᴄ/);
  assert.match(sign.states[1].art,/169\.92228 − 7\.10950.*−75\.35448 \+ 16\.26133/);
  assert.match(loss.states[1].art,/151\.53 − 117\.72 − 9\.10 = 24\.71 W/);
  assert.match(paper[4].solution,/data-layer="loop".*M124 178l10 -5v10Z.*data-layer="single".*M236 178l-10 -5v10Z/);
});

test('Q6 locates fault A below the feeder and varies the parallel capacitor branches',()=>{
  const normal=art(6,1,0),fault=art(6,1,1);
  for (const draw of [normal,fault]){
    assert.match(draw,/M89 76H207/);
    assert.match(draw,/cx="207" cy="115"/);
    assert.match(draw,/M207 76V115/);
  }
  assert.match(fault,/M271 41H207V76/);
  assert.match(fault,/M271 169H207V115/);
  assert.match(normal,/M207 115V169H271/);
  assert.equal(art(6,2,0).match(/>מחוברת</g).length,2);
  assert.equal(art(6,2,1).match(/>מחוברת</g).length,1);
  assert.match(items(6)[2].intro,/להמחשה בלבד/);
});

test('Q7 separates downstream capacitive paths from the loop returning outside the summing CT',()=>{
  const [base,pair,earth,loss]=items(7);
  assert.match(base.book,/עמ׳ 3.*עמ׳ 12/);
  assert.match(base.states[1].art,/15 × 22².*100 × 45/);
  assert.match(pair.states[1].note,/אינם מאוזנים/);
  assert.match(earth.states[0].art,/translate\(175 44\) rotate\(0\).*translate\(175 138\) rotate\(180\)/);
  assert.match(earth.states[1].art,/translate\(175 138\) rotate\(0\).*translate\(175 216\) rotate\(180\)/);
  assert.match(earth.states[1].note,/מחוץ לטבעת.*146\.02/);
  assert.match(earth.check.answer,/3\.65/);
  assert.match(loss.book,/עמ׳ 20, 23/);
  assert.match(loss.states[1].art,/3 × I² × R₀ × L.*45 km.*1\.6875 MW/);
});

test('Summer A Q8 separates residual protection, local disconnection and three coordinated power contacts',()=>{
  const [light,corner,rcd,local,branches]=items(8);
  for(const item of [light,corner]) assert.match(item.book,/פברואר 2026, עמ׳ 19/);
  assert.match(rcd.book,/תקנה 68\(4\).*146.*תקנה 49.*141/);
  assert.match(rcd.check.answer,/עד חמישה אוהם כולל.*לולאת התקלה/);
  assert.match(rcd.states[0].art,/IΔ = 0/);
  assert.match(rcd.states[1].art,/M210 201V216H42V201/);
  assert.match(local.book,/תקנות 30–31 בעמ׳ 189.*08-100/);
  for(const panel of local.states) assert.match(panel.art,/M38 175H264/);
  assert.match(local.states[1].art,/M181 60l48 -22.*M181 117l48 -22/);
  for(const panel of branches.states){
    assert.equal(panel.art.match(/>K\.[123]</g).length,3);
    assert.equal(panel.art.match(/>QF</g).length,3);
  }
  assert.match(branches.states[1].art,/M153 124l37 -18/);
});
