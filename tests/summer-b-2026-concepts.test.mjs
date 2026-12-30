import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2026/summer-b.json'));
const items=n=>summerB26.get('2026-summer-b-'+n);
const art=(n,i,j)=>items(n)[i].states[j].art;

test('each illustrated step has a unique anchor and the same practice in both reading modes',()=>{
  assert.equal(summerB26.size,8);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2026-summer-b-'+n);
    const page=read('exams/2026/summer-b/'+n+'/index.html');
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

test('the π line splits only the capacitance and adds each shunt current at its own end',()=>{
  const pi=art(1,0,1);
  assert.equal(pi.split('>0.3 µF<').length-1,2);
  assert.match(pi,/17.55 \+ j30 Ω/);
  assert.match(art(1,1,0),/Iℓ = IR \+ j8.434/);
  assert.match(art(1,1,2),/IS = Iℓ \+ ICS/);
  assert.match(art(1,3,0),/96.05%/);
  assert.match(art(1,3,1),/94.94%/);
});

test('the hall has 50 general fixtures, then two extras, and the unlabelled curve admits two interpretations',()=>{
  assert.equal((art(2,1,1).match(/<circle /g)||[]).length,50);
  assert.match(art(2,4,1),/52 × 200 = 10,400/);
  const h=7-1.5,d=7/2,g=Math.atan(d/h);
  assert.ok(art(2,2,2).includes((180*g/Math.PI).toFixed(2)+'°'));
  const e=2*315*Math.cos(g)**3/h**2;
  assert.ok(art(2,3,0).includes((25*e).toFixed(2)+' lx'));
  assert.ok(art(2,3,1).includes(e.toFixed(2)+' lx'));
  assert.match(items(2)[3].intro,/יחידת הסולם חסרה/);
});

test('ring diagrams keep the opposite lengths, full segment drops and four unrounded losses',()=>{
  const groups=items(3);
  assert.deepEqual(groups.map(g=>g.states.length),[3,3,3,3]);
  assert.match(groups[0].book,/עמ׳ 20.*עמ׳ 8/);
  assert.match(groups[1].book,/עמ׳ 6 סעיף 2\.1.*13.*עמ׳ 9 סעיף 2\.2/);
  assert.doesNotMatch(JSON.stringify(groups),/g_(?:\{)?(?:F|35|50)|מקדם מפל/);
  assert.match(art(3,0,2),/50 \+ 35 \+ 85 = 170 m/);
  const pf=.85,b=40000/(Math.sqrt(3)*400*pf),c=100,d=30000/(Math.sqrt(3)*400);
  const ab=(b*170+c*120+d*85)/255,bc=ab-b,dc=c-bc,ad=d+dc;
  const segments=[[ab,85],[bc,50],[ad,85],[dc,35]];
  const drop=(i,l)=>Math.sqrt(3)*i*(l/(58*35)*pf+.3*l/1000*Math.sqrt(1-pf**2));
  for(const j of [0,1]){
    const path=art(3,1,j);
    assert.match(path,/ΔU = √3 · I · \(Rʟ · cosφ \+ Xʟ · sinφ\)/);
    const volts=segments.slice(j*2,j*2+2).map(([i,l])=>drop(i,l));
    for(const v of volts)assert.ok(path.includes(v.toFixed(2)+' V'));
    assert.ok(path.includes((volts[0]+volts[1]).toFixed(2)));
  }
  const losses=segments.map(([i,l])=>3*i*i*l/(58*35));
  const watts=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' W';
  for(const p of [...losses,losses.reduce((a,b)=>a+b)])assert.ok(art(3,1,2).includes(watts(p)));
  assert.match(art(3,1,2),/3\.108 kW/);

  // Equate the drops at the two ends of AC, keeping BC signed.
  const constant=(85*ab+50*bc).toFixed(6);
  for(const j of [0,1])assert.ok(art(3,3,j).includes(constant));
  const viaB=x=>drop(ab-120*x/255,85)+drop(bc-120*x/255,50);
  const x=viaB(0)/(drop(1,65)+viaB(0)-viaB(1));
  assert.ok(Math.abs(drop(x,65)-viaB(x))<1e-10);
  assert.ok(art(3,3,1).includes(x.toFixed(3)+' A'));
  const abNew=ab-120*x/255,bcNew=abNew-b,adNew=d+c-x-bcNew;
  assert.ok(bcNew<0 && art(3,3,2).includes((-bcNew).toFixed(3)+' A'));
  for(const i of [abNew,x,-bcNew,adNew,adNew-d])assert.ok(art(3,2,1).includes(i.toFixed(2)));
  const drops=[drop(abNew,85),drop(x,65),drop(adNew,85)];
  assert.equal(Math.max(...drops),drops[0]);
  for(const v of drops)assert.ok(art(3,2,2).includes(v.toFixed(2)));
  assert.match(art(3,2,0),/translate\(119 146\) rotate\(33\)/);
  assert.match(art(3,2,1),/translate\(119 146\) rotate\(213\)/);
  assert.match(art(3,2,1),/M180 28V186/);
});

test('opening SW isolates G2 but leaves both paths from A to C',()=>{
  const detour=art(4,0,1);
  assert.match(detour,/M57 68H235L161 163/);
  assert.match(detour,/M252 68L277 46/);
  assert.doesNotMatch(detour,/M252 68H285/);
  assert.match(art(4,3,0),/M252 68H285/);
  assert.match(art(4,3,0),/>0 A</);
  assert.match(art(4,2,0),/D · K2/);
  assert.doesNotMatch(art(4,2,0),/>K1</);
});

test('equivalent times weight the same durations by current and squared current',()=>{
  for(const [j,p] of [[0,1],[1,2]]){
    const hours=[2000,1000,2500,3260].reduce((s,h,i)=>s+h*([1,.85,.70,.50][i]**p),0);
    assert.ok(art(5,1,j).includes(hours.toLocaleString('en-US')+' h'));
  }
  assert.match(art(5,1,2),/בהנחת מתח/);
  assert.match(art(5,3,1),/0.936/);
  assert.match(art(5,3,2),/0.911/);
});

test('grouping is counted by cable, and the capacitor feeder distinguishes two installation assumptions',()=>{
  assert.equal(art(6,1,0).split('<circle ').length-1,3);
  assert.equal(art(6,1,1).split('<circle ').length-1,4);
  assert.match(art(6,1,1),/267 × 0.75 = 200.25/);
  assert.match(art(6,2,1),/475\.46 A/);
  assert.match(art(6,2,1),/R₁ \/ 2.*X₁ \/ 2/);
  assert.doesNotMatch(art(6,2,1),/237\.73 A/);
  assert.match(items(6)[2].book,/עמ׳ 6 סעיף 2\.1/);
  assert.match(art(6,3,2),/63 A/);
  assert.match(art(6,4,1),/68 × 0.73 = 49.64/);
});

test('identify the common conductor before faults, then test an independent TT layout without giving away its name',()=>{
  const id=items(7)[0];
  assert.equal(id.answerTerm,'TN-C-S');
  assert.match(paper[6].solution.split('דרך הפתרון')[0],/<bdi dir="ltr">TN-C-S<\/bdi>/);
  assert.doesNotMatch(art(7,0,0),/גוף מתכתי/);
  assert.match(art(7,0,2),/PEN/);
  assert.match(id.check.art,/M67 152V177/);
  assert.doesNotMatch(id.check.art,/TT|TN-C-S/);
  assert.match(id.check.answer,/הארקת הגנה TT/);
});

test('A opens below N, preserving the neutral take-off, the 5–6 bond and the local electrode',()=>{
  assert.match(art(7,1,0),/M161 108V210/);
  for(const j of [1,2]){
    const s=art(7,1,j);
    assert.match(s,/M60 74H161V108H245/);
    assert.match(s,/M161 210V242M161 210H209V160H245/);
    assert.match(s,/M161 108V147M161 177V210/);
    assert.doesNotMatch(s,/M161 108V210/);
  }
  assert.doesNotMatch(art(7,3,0),/M301 56V93/);
  assert.match(art(7,3,1),/M301 56V93/);
  assert.match(art(7,3,2),/115.5 V/);
  assert.match(items(7)[2].check.answer,/במודל הקרקע בלבד/);
});

test('all five short questions use their own printed pages and retain the discharge rounding caveat',()=>{
  assert.deepEqual(paper[7].original.map(p=>p.page),[9,10,11]);
  assert.deepEqual(items(8).map(x=>Number(x.book.match(/עמ׳ (\d+) בשאלון/)[1])),[9,9,10,10,11]);
  const s=art(8,2,2);
  for(const v of [230,400/Math.sqrt(3)]){
    assert.ok(s.includes((Math.SQRT2*v*Math.exp(-60/(40000*.0008))).toFixed(2)+' V'));
  }
  assert.match(items(8)[3].check.answer,/להמחשה/);
  assert.match(art(8,4,2),/M76 158H284/);
  assert.match(art(8,4,2),/>W2<.*>U2<.*>V2</);
});

test('the simplified overview places 9 before the split and A only on the bond',()=>{
  const s=paper[6].prompt;
  assert.match(s,/M42 35V86H122V109H161V86H351/);
  assert.match(s,/cx="122" cy="109"/);
  assert.match(s,/x1="122.0" y1="109.0" x2="122.0" y2="173.0"/);
  assert.match(s,/y="104.0"[^>]*>9 · PEN</);
  assert.match(s,/y="137.0"[^>]*>A</);
  assert.equal((s.match(/width="33" height="9"/g)||[]).length,3);
});
