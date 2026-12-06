import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {formulaHelp, readingFormulas} from '../assets/formula-sources.mjs';

const raw=String.raw;
const paper=id=>JSON.parse(readFileSync(new URL('../content/exams/2025/'+id+'.json',import.meta.url)))[3];
test('the two hospital papers derive the voltage drop from the same table with separate substitutions',()=>{
  for (const reform of [false,true]) {
    const name='spring-b'+(reform?'-reform':'');
    const qid='2025-'+name+'-4';
    const solution=paper(name).solution;
    const output=readingFormulas(solution,qid);
    const steps=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>formulaHelp(m[1],qid)).filter(Boolean);
    assert.ok(steps.length>=13);
    const drop=steps.filter(s=>s.includes('formula-more'));
    assert.equal(drop.length,1);
    const html=drop[0];
    for (const phrase of ['עמ׳ 7','הספקי קטעים','\\sum_i','\\underbrace','\\boxed','\\sqrt3','2\\rho','\\Delta U_r']) assert.ok(html.includes(phrase),phrase);
    assert.match(html,reform?/276600/:/276200/);
    assert.doesNotMatch(html,reform?/276200/:/276600/);
    const [p,q,l,n]=reform?[276600,125645,60,3]:[276200,126371,80,4];
    const dropV=(p*.022*l/(95*n)+q*.08*l/(1000*n))/400;
    assert.ok(html.includes(dropV.toFixed(4)));
    assert.ok(output.includes('<details class="formula-help"><summary><span class="tex-block">'));
    assert.ok(!output.includes('<details class="formula-help" open'));
    assert.ok(steps.some(s=>s.includes('תקנה 6(א)')));
    assert.ok(steps.some(s=>s.includes('למה דווקא טנגנס')));
    assert.equal(steps.filter(s=>s.includes('מוליכים במקביל בתקנה')).length,2);
    assert.equal(steps.filter(s=>s.includes('אחרי הזרם כשהזנה')).length,1);
  }
});
test('only reviewed formulas get help and shared equations do not inherit a different exam’s numbers',()=>{
  const other='2026-spring-a-2';
  const shared=formulaHelp(raw`\Delta U\approx\frac{PR+QX}{U}`,other);
  assert.match(shared,/מפל מתח בוולטים/);
  assert.doesNotMatch(shared,/276200|276600|3\.7036|3\.7053/);
  for (const tex of [raw`\Delta U=\frac{PR-QX}{U}`,raw`I_B=\frac{S^*}{\sqrt3U}`,raw`\Delta U\approx3.704`]) {
    assert.equal(formulaHelp(tex,other),'');
  }
  const untouched='<div class="tex-block">x=y</div><p>test</p>';
  assert.equal(readingFormulas(untouched,other),untouched);
});

for (const [year, paperName, counts, examples] of [
  [2026,'spring-b',[32,22,34,23,29,19,32,6],
    ['לקצה הנגדי','שלוש הזזות','חלופת הנחושת','דירוג המסגרת','הרכיב הדועך','מקדם האולם','נקודת המעבר','תקנה 44']],
  [2026,'spring-a',[31,46,28,28,19,27,13,6],
    ['העקום הפולארי','הלוגריתם','המרחק הנגדי','נקודת הייחוס','הליפופים','מקדם ההלם','זמן ניצול השיא','תקנה 40(א)']],
  [2025,'summer-b',[16,16,27,22,25,41,36,27],
    ['טבלה 90.6','האלכסון','המרחק הנגדי במונה','ההתנעה','חוק אוהם','חצי מחזור','פיצוי חסר','שורש שלישי']],
  [2025,'summer-a',[26,20,10,40,25,35,37,26],
    ['קבוע הזמן','משוואת הצומת','אופיין','עמידות תרמית','המרחק הימני','מאמץ הכפיפה','מסלול הנגד','עוד שניים']],
  [2025,'spring-b',[7,36,27,18,19,13,9,18,20],
    ['תקנה 25(ד)','645 מטר','שיקוף עכבות','חלופת שלושה כבלים','הפרש פוטנציאלים',
    'החלוקה בשלוש','יחס שנאי הזרם','החזקה השלישית','נקודת המעבר']],
  [2025,'spring-b-reform',[16,31,34,24,27,45,12,19,35],
    ['תקנה 25(ד)','ארבע חלקי חמש','מקדם ההלם','חלופת 500','שתי עכבות שוות',
     'צפיפות זרם אחידה','אמפר־כריכות','החזקה השלישית','נקודת השוויון']]
]) test(year+' '+paperName+' exposes reviewed derivations for every question in both views',()=>{
  const questions=JSON.parse(readFileSync(new URL('../content/exams/'+year+'/'+paperName+'.json',import.meta.url)));
  assert.equal(questions.length,counts.length);
  const katexPath=new URL('../assets/katex/katex.min.js',import.meta.url);
  return import(katexPath).then(({default:katex})=>{
    for (const {number,solution} of questions) {
      const id=year+'-'+paperName+'-'+number;
      const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
      const decode=t=>t.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
      const proofs=lines.map(([,tex])=>formulaHelp(decode(tex),id)).filter(Boolean);
      const reading=readingFormulas(solution,id);
      assert.equal(proofs.length,counts[number-1],id);
      assert.equal(reading.match(/<details class="formula-help">/g)?.length,proofs.length,id);
      assert.ok(proofs.some(p=>p.includes(examples[number-1])),id);
      for (const proof of new Set(proofs)) {
        assert.match(proof,/class="formula-ref">[^<]+/);
        assert.ok(proof.match(/<li>/g).length>=2);
        assert.ok(reading.includes(proof.slice(proof.indexOf('<div class="formula-proof">'))));
        for (const [,tex] of proof.matchAll(/<div class="tex-block">([^<]+)<\/div>/g))
          katex.renderToString(decode(tex),{displayMode:true,throwOnError:true});
      }
    }
  });
});

test('regular spring B examples stay tied to their exact question and equation',()=>{
  const equation='X_L=2\\pi fL';
  assert.match(formulaHelp(equation,'2025-spring-b-5'),/מיליהנרי/);
  assert.match(formulaHelp(equation,'2025-spring-b-reform-5'),/0\.033/);
  assert.doesNotMatch(formulaHelp(equation,'2025-spring-b-5'),/0\.033/);
  for (const id of ['2025-spring-b-6','2025-spring-a-5','2026-spring-b-5'])
    assert.equal(formulaHelp(equation,id),'');
  assert.equal(formulaHelp('X_L=2\\pi fC','2025-spring-b-5'),'');
  const transfer='\\beta=\\sqrt{\\frac{N(N+1)\\cdot\\Delta P_{Fe}}{\\Delta P_{Cu,n}}}';
  const proof=formulaHelp(transfer,'2025-spring-b-9');
  assert.match(proof,/382\.47/);
  const load=Math.sqrt(2*0.8/7)*800;
  assert.equal(load.toFixed(2),'382.47');
  assert.ok(Math.abs((0.8+7*(load/800)**2)-2*(0.8+7*(load/1600)**2))<1e-12);
});

test('summer B distinguishes both coil settings and reverses the cube before the cosine',()=>{
  const coil='I_{L,+}=66.4395+5=71.4395\\,\\mathrm A';
  const proof=formulaHelp(coil,'2025-summer-b-7');
  assert.match(proof,/61\.44/);
  assert.match(proof,/71\.44/);
  assert.equal(formulaHelp(coil,'2025-summer-a-7'),'');
  const angle=formulaHelp('\\cos^3\\alpha=\\frac{E_{\\rm side}\\,h^2}{I_\\alpha}','2025-summer-b-8');
  assert.match(angle,/\\sqrt\[3\].*\\arccos/s);
  const side=(33-3000*Math.SQRT1_2**3/36)/2;
  const radians=Math.acos(Math.cbrt(side*36/3000));
  assert.equal(Math.sqrt((6*Math.tan(radians))**2-36).toFixed(2),'19.94');
});

test('spring 2026 A ties the discharge limit and tap setting to the correct question',()=>{
  const eq='R_{max}=\\frac{t}{C\\ln(U_0/50)}';
  const discharge=formulaHelp(eq,'2026-spring-a-2');
  assert.match(discharge,/תקנה 47/);
  assert.ok(discharge.includes('\\ln(U_c/U_0)'));
  assert.ok(discharge.includes('\\ln(U_0/U_c)'));
  assert.equal(formulaHelp(eq,'2026-spring-a-3'),'');
  assert.equal(formulaHelp(eq,'2025-spring-a-2'),'');
  const c=20000/(3*2*Math.PI*50*400**2);
  const peak=Math.SQRT2*400;
  assert.equal((60/(c*Math.log(peak/50))/1000).toFixed(2),'186.47');
  assert.ok(peak*Math.exp(-60/(180000*c))<50);
  const taps=formulaHelp('U_0(n)=\\frac{22.051}{1-0.025n}\\ge23.900','2026-spring-a-5');
  assert.match(taps,/3\.095/);
  const atLoad=n=>161.37*22/161/(1-.025*n)-1.900;
  assert.ok(atLoad(3)<22 && atLoad(4)>=22);
});

test('spring 2026 A distinguishes equivalent loss hours from energy consumption hours',()=>{
  const eq='T_{\\max}=\\sum_i\\left(\\frac{S_i}{S_{\\max}}\\right)^2t_i';
  const proof=formulaHelp(eq,'2026-spring-a-7');
  const weights=[[3,1872],[10,2808],[1.5,2808],[.5,1248]];
  for(const exponent of [1,2]){
    const hours=weights.reduce((sum,[load,time])=>sum+(load/10)**exponent*time,0);
    assert.ok(proof.includes(String(+hours.toFixed(2))));
  }
});

test('spring 2026 B keeps tap, breaker and coil explanations tied to their own data',()=>{
  const get=(n,tex)=>formulaHelp(tex,'2026-spring-b-'+n);
  const tap=get(3,'U_{1,tap}=22(1+0.025n)\\,\\mathrm{kV}');
  assert.match(tap,/21\.45/);
  assert.match(tap,/20\.90/);
  assert.match(tap,/<svg role="img" aria-label=/);
  const trip=get(4,'I_k/I_r=2000/200=10');
  assert.match(trip,/2500/);
  assert.match(trip,/נתוני היצרן/);
  const coil='X_L=2\\pi fL';
  assert.match(get(2,coil),/0\.741/);
  assert.equal(get(5,coil),'');
  assert.equal(get(2,'X_L=2\\pi fC'),'');
});
