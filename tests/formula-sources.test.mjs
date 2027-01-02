import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {formulaHelp, readingFormulas} from '../assets/formula-sources.mjs';

const raw=String.raw;
const paper=id=>JSON.parse(readFileSync(new URL('../content/exams/2025/'+id+'.json',import.meta.url)))[3];
test('the regular 80 m hospital feeder uses the page 20 line current and full page 6 Knapp in both cases',()=>{
  const id='2025-spring-b-4', solution=paper('spring-b').solution;
  const html=readingFormulas(solution,id);
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const knapp=raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  const peak=raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
  assert.equal(lines.length,82);
  assert.ok(html.includes('<details class="formula-help"><summary><span class="tex-block">'));
  assert.ok(!html.includes('<details class="formula-help" open'));
  assert.match(html,/תקנה 6\(א\)/);
  assert.match(html,/למה דווקא טנגנס/);
  assert.match(html,/עוקבים אחרי הזרם כשהזנה/);
  assert.equal(lines.filter(tex=>tex===knapp).length,3);
  assert.ok(lines.includes(peak));
  assert.match(formulaHelp(peak,id),/עמ׳ 20.*438\.40663/);
  assert.match(formulaHelp(knapp,id),/עמ׳ 6 · סעיף 2\.1.*קנאפ.*438\.40663/);
  assert.equal(formulaHelp(raw`\Delta U\simeq\frac{PR+QX}{U}`,id),'');
  assert.doesNotMatch(html,/276600|125645|438\.49698|3\.03808|הספקי קטעים|4U-QX|PR\+QX/);
  for (const tex of lines) if(!/^(?:=|\\approx)/.test(tex)) assert.ok(formulaHelp(tex,id),tex);
  const loads=[[12,.95],[50,.95],[5,1],[80,.87],[66,.9],[27.2,.85],[36,.95]];
  const P=loads.reduce((n,[p])=>n+p,0), Q=loads.reduce((n,[p,pf])=>n+p*Math.tan(Math.acos(pf)),0);
  const S=Math.hypot(P,Q), I=S*1000/(Math.sqrt(3)*400);
  for (const [section,count,places] of [[95,4,6],[120,3,5]]) {
    const R=.022*80/(count*section), X=.08*.08/count;
    const dU=Math.sqrt(3)*I*(R*P/S+X*Q/S);
    const substitution=lines.find(tex=>tex.includes('438.40663')&&tex.includes(R.toFixed(8)));
    const proof=formulaHelp(substitution,id);
    assert.ok(proof.includes(knapp));
    assert.equal(dU<4,count===4);
    assert.ok(proof.includes(X.toFixed(count===4?4:8)));
    assert.ok(proof.includes(dU.toFixed(6)));
    assert.ok(html.includes((dU/4).toFixed(places)));
  }
  const X=.08*.08/4, Rlim=(4/(Math.sqrt(3)*I)-X*Q/S)/(P/S);
  const threshold=formulaHelp(lines.find(t=>t.startsWith('A&gt;')),id);
  assert.ok(threshold.includes(knapp));
  assert.ok(threshold.includes((.022*80/(4*Rlim)).toFixed(3)));
});

test('the 60 m reform hospital feeder uses the page 20 line current and full page 6 Knapp in both cases',()=>{
  const id='2025-spring-b-reform-4', solution=paper('spring-b-reform').solution;
  const html=readingFormulas(solution,id);
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const knapp=raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  const peak=raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
  assert.equal(lines.filter(tex=>tex===knapp).length,3);
  assert.ok(lines.includes(peak));
  assert.match(formulaHelp(peak,id),/עמ׳ 20.*438\.49698/);
  assert.match(formulaHelp(knapp,id),/עמ׳ 6 · סעיף 2\.1.*קנאפ.*438\.49698/);
  assert.equal(formulaHelp(raw`\Delta U\simeq\frac{PR+QX}{U}`,id),'');
  assert.doesNotMatch(html,/276200|126371|הספקי קטעים|4U-QX|PR\+QX/);
  for (const tex of lines) if(!/^(?:=|\\approx)/.test(tex)) assert.ok(formulaHelp(tex,id),tex);
  const loads=[[12,.95],[50,.95],[7,1],[75,.87],[66,.9],[30.6,.85],[36,.95]];
  const P=loads.reduce((n,[p])=>n+p,0), Q=loads.reduce((n,[p,pf])=>n+p*Math.tan(Math.acos(pf)),0);
  const S=Math.hypot(P,Q), I=S*1000/(Math.sqrt(3)*400), X=.08*.06/3;
  for (const [section,places] of [[95,7],[120,5]]) {
    const R=.022*60/(3*section);
    const dU=Math.sqrt(3)*I*(R*P/S+X*Q/S);
    const substitution=lines.find(tex=>tex.includes('438.49698')&&tex.includes(R.toFixed(8)));
    const proof=formulaHelp(substitution,id);
    assert.ok(proof.includes(knapp));
    assert.ok(proof.includes(dU.toFixed(places)));
    assert.ok(html.includes((dU/4).toFixed(2)));
  }
  const Rlim=(4/(Math.sqrt(3)*I)-X*Q/S)/(P/S);
  const threshold=formulaHelp(lines.find(t=>t.startsWith('A&gt;')),id);
  assert.ok(threshold.includes(knapp));
  assert.ok(threshold.includes((.022*60/(3*Rlim)).toFixed(3)));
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
  [2022,'spring-a',[39,27,32,58,19,17,49,17],
    ['מחלק מתח','מקדם הקיבוץ','ריבוע','במרחק הנגדי','ניסוי קצר','חוצה הזווית','שיקוף עכבה','הייצור המקומי']],
  [2022,'spring-b',[31,37,29,36,27,46,24,54],
    ['לולאת התקלה','מקדם הקיבוץ','שיקוף עכבה','תהודה טורית','צמוד הזרם','המרחק הנגדי','היפוך נקודות הייחוס','החזקה השלישית']],
  [2022,'summer-a',[12,19,55,0,20,89,31,6],
    ['החזקה השלישית','במרחק הנגדי','שיקוף עכבה',null,'חוצה הזווית','נגד הפריקה','מקדם הקיבוץ','מחלק מתח']],
  [2022,'summer-b',[44,35,65,70,27,46,28,7],
    ['מחצית','היפוך כיוון','חוק אוהם','המרחק הנגדי','אינטרפולציה','היגב שקול','מקדם הקיבוץ','זרם הגוף']],
  [2023,'spring-a',[51,30,65,38,37,19,9,16],
    ['הבסיס המשותף','טבלה 70.4','שיקוף עכבה','משפט מילמן','במרחק הנגדי','חוצה הזווית','הולם החום','החזקה השלישית']],
  [2023,'spring-b',[25,29,32,36,20,27,7,19],
    ['טבלה 90.6','מאמץ כפיפה','עכבת השנאי','צמוד הזרם','במרחק הנגדי','הזרם הקיבולי','גבול החימום','החזקה השלישית']],
  [2023,'summer-a',[30,22,56,33,36,99,67,36],
    ['ניסוי קצר','רוחב המשולש','צפיפות זרם אחידה','משפט מילמן','חוצה הזווית','טבלה 90.4','שיקוף עכבה','שורש שלישי']],
  [2023,'summer-b',[45,46,38,22,18,28,45,23],
    ['זרם נקוב','שעות הטעינה','המרחק הנגדי','צמוד הזרם','שיקוף','טבלה 5','חצי מחזור','הקוסינוס הרביעי']],
  [2024,'spring-a',[27,20,64,55,42,45,84,42,21],
    ['זרם נקוב','יחס ליפופים','הכפלת מתח','צפיפות זרם','משוואת הצומת','סליל הכיבוי','טבלה 90.6','שיקוף עכבה','הזווית נמדדת']],
  [2024,'spring-b',[23,20,18,27,18,19,22,39,21],
    ['מרכז עומסים','זמן החזר','זרם השוואה','מינימום חומר','הסטת נקודת הכוכב','מתח המופע','בדיקת תהודה','שיקוף עכבה','משושה משוכלל']],
  [2024,'summer-a',[97,19,18,26,34,36,25,17,26],
    ['גנרטור','רשת ההארקה','הספק הממיר','החזר השקעה','הפסדי הנחושת','מינימום חומר','מתח תבנין','סליל הכיבוי','הזווית ביחס לאנך']],
  [2024,'summer-a-reform',[21,20,15,36,13,33,35,23,21],
    ['מתח שלוב','תקנה 8','זרם הצרכן','משולש ההספקים','סכום ההספקים','מינימום חומר','קבוע הזמן','סליל פטרסן','החזקה השלישית']],
  [2024,'summer-b',[29,24,11,34,26,54,60,19,20],
    ['האלקטרודה','תקנה 8(א)','צמוד הזרם','המקשר','זמן ניצול השיא','השורש השלילי','מתח תבנין','חוצה הזווית','החזקה השלישית']],
  [2024,'summer-b-reform',[11,17,16,37,15,19,21,13,10],
    ['האפס','שנאי','הגדלים','תנאי ההתחלה','אנרגיה תגובתית','שנאי','מרחק','קיבולי','סולל']],
  [2025,'spring-a-reform',[27,63,33,45,30,57,40,56,50],
    ['אופיין C','קבוע הזמן','מפל מתח','מקדם ההספק בזמן ההתנעה','מתח נקודת הכוכב','ריבוע הזרם','גבול המדידה','אלכסון','06:00']],
  [2025,'spring-a',[12,49,33,35,30,45,40,56,54],
    ['אופיין C','המקור המשותף','מפל מתח','תקנה 8(א)','צמוד הזרם','12.6','גבול המדידה','גובה','סוללה קבועה']],
  [2026,'summer-b',[75,54,143,118,91,82,11,14],
    ['צמוד','ניצולת','טבעת','תנאי ההתחלה','6230','תקנה 46(ב)','115.5','לוגריתם']],
  [2026,'summer-a',[114,181,104,89,28,106,65,9],
    ['מתח נקודת הכוכב','צפיפות','מודול החתך','מודל T','תקנה 8(א)','90.6','החתך','4–6']],
  [2026,'spring-b',[131,86,96,35,126,71,74,6],
    ['המרחק הנגדי','פיצוי יתר','דרגה','תקנה 10(א)','מיליאוהם','מקדם האולם','ההשקעה','תקנה 44']],
  [2026,'spring-a',[68,87,118,81,58,106,50,9],
    ['העקום הפולארי','הלוגריתם','המרחק הנגדי','נקודת הייחוס','הליפופים','מקדם ההלם','זמן ניצול השיא','תקנה 40(א)']],
  [2025,'summer-b',[58,46,97,76,96,96,111,27],
    ['טבלה 90.6','האלכסון','המרחק הנגדי במונה','ההתנעה','חוק אוהם','חצי מחזור','פיצוי חסר','שורש שלישי']],
  [2025,'summer-a',[56,45,19,76,82,119,101,58],
    ['קבוע הזמן','משוואת הצומת','אופיין','עמידות תרמית','המרחק הימני','מאמץ הכפיפה','מסלול הנגד','החזקה השלישית']],
  [2025,'spring-b',[16,65,27,71,19,13,9,18,20],
    ['תקנה 25(ד)','645 מטר','שיקוף עכבות','חלופת שלושה כבלים','הפרש פוטנציאלים',
    'החלוקה בשלוש','יחס שנאי הזרם','החזקה השלישית','נקודת המעבר']],
  [2025,'spring-b-reform',[16,31,34,71,31,45,18,19,35],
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
      if (counts[number-1] === 0) {
        assert.equal(lines.length,0,id);
        assert.doesNotMatch(reading,/<details class="formula-help">/);
        continue;
      }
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

test('spring B 2025 reform Q5 derives the line current and uses conjugate branch powers for each frequency',()=>{
  const id='2025-spring-b-reform-5';
  const q=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b-reform.json',import.meta.url)))[4];
  const lines=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(q.number,5);
  assert.equal(lines.length,49);
  for(const line of lines)if(!/^(?:=|\\approx|\\quad)/.test(line))assert.ok(formulaHelp(line,id),line);
  assert.ok(lines[1].includes(raw`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`));
  assert.ok(lines[9].includes(raw`I_A=I_{AB}\angle\varphi_{AB}-I_{CA}\angle\varphi_{CA}`));
  assert.ok(lines[28].includes(raw`\Delta P=3\cdot I^2\cdot R=3\cdot I^2\cdot\frac{\rho\cdot l}{A}`));
  assert.match(formulaHelp(lines[28],id),/עמ׳ 5, 20 ו־9/);
  for(const pair of ['AB','BC','CA'])assert.ok(lines[29].includes('I_{'+pair+'}^*'));
  assert.ok(lines[29].includes(raw`S=U\cdot I^*`));
  assert.ok(lines[44].includes(raw`C=\frac{Q_C}{3\cdot2\pi\cdot f\cdot U_{ph}^2}`));
  assert.ok(lines[24].includes((400/(2*Math.sqrt(3))).toFixed(2)));
  for(const [f,iLine,pLine,qLine,cue] of [[50,10,30,33,34],[60,28,39,41,42]]){
    const x=2*Math.PI*f*.033, z=Math.hypot(5,x), branch=400/z;
    const p=3*branch**2*5,q=3*branch**2*x,qc=q-p*Math.tan(Math.acos(.95));
    assert.ok(lines[iLine].includes((Math.sqrt(3)*branch).toFixed(2)));
    assert.ok(lines[pLine].includes((p/1000).toFixed(3)));
    assert.ok(lines[qLine].includes((q/1000).toFixed(3)));
    assert.ok(lines[cue].includes(raw`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`));
    assert.ok(lines[f===50?37:43].includes((qc/1000).toFixed(2)));
    assert.ok(lines[f===50?46:48].includes((1e6*qc/(3*2*Math.PI*f*400**2)).toFixed(2)));
  }
});

test('spring B 2025 reform Q7 keeps the CT limit separate from the example with a rounded resistor',()=>{
  const id='2025-spring-b-reform-7';
  const q=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b-reform.json',import.meta.url)))[6];
  const lines=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(q.number,7);
  assert.equal(lines.length,22);
  for(const line of lines)if(!/^(?:=|\\approx)/.test(line))assert.ok(formulaHelp(line,id),line);
  assert.ok(lines[0].includes(raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`));
  assert.ok(lines[7].includes(raw`U_{line}=\sqrt3\cdot U_{ph}`));
  assert.ok(lines[10].includes(raw`X_s=\frac{U_n^2}{S_k}`));
  assert.ok(lines[10].includes(raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`));
  for(const i of [8,15,18])assert.ok(lines[i].includes(raw`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`));
  assert.ok(q.solution.includes('https://www.se.com/us/en/faqs/FA125574/'));
  const phase=7200/Math.sqrt(3),x=.1*7200**2/1e7,r=Math.sqrt((phase/400)**2-x**2);
  const current=phase/Math.hypot(10.4,x);
  for(const [i,u] of [[1,22],[2,7.2]])assert.ok(lines[i].includes((10000/(Math.sqrt(3)*u)).toFixed(2)));
  assert.ok(lines[11].includes(x.toFixed(4)));
  assert.ok(lines[17].includes(r.toFixed(5)));
  assert.ok(lines[19].includes(current.toFixed(2)));
  for(const primary of [400,current])assert.ok(q.solution.includes((primary*5/500).toFixed(2)+' A'));
});

test('spring B 2025 Q1 separates the charger, diversified demand, full charging and the graphical limit',async()=>{
  const id='2025-spring-b-1';
  const [q]=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b.json',import.meta.url)));
  const lines=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(q.number,1);
  assert.equal(lines.length,16);
  for(const line of lines)assert.ok(formulaHelp(line,id),line);
  const balanced=raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`;
  for(const i of [0,10,13])assert.ok(lines[i].includes(balanced));
  const amps=kw=>1000*kw/(Math.sqrt(3)*400*.95);
  const base=3+3+2+5+15*2.5*.1+10*.2, demand=base+22*.2, full=base+22;
  assert.ok(amps(22)>32 && amps(22)<40 && 43*.91<40 && 40<57*.91);
  for(const [i,value] of [[1,amps(22)],[3,40/.91],[5,57*.91],[7,1.45*57*.91],
      [11,amps(demand)],[12,full],[13,amps(full)],[15,230/200]])assert.ok(lines[i].includes(value.toFixed(2)),lines[i]);
  assert.ok(amps(demand)<40 && amps(full)>40);
  assert.ok(lines[14].includes(raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`));
  assert.match(q.solution,/העכבה גדולה מכ־1\.15 אוהם/);
  assert.match(q.solution,/איור 1 בעמ׳ 151 לאיור 2 בעמ׳ 152/);
  const {guideFor}=await import('../assets/number-sources.mjs');
  const {cards,resolve}=guideFor(id);
  assert.equal(resolve('40',0,{text:'40°C'}),'soil');
  assert.equal(resolve('40',0),'trip');
  assert.equal(resolve('40',2),'main');
  assert.equal(resolve(amps(demand).toFixed(2),2),'house');
  assert.equal(resolve(amps(full).toFixed(2),2),'full');
  assert.match(cards.full.source,/עמ׳ 20/);
  assert.match(cards.limit.source,/עמ׳ 11/);
  assert.ok(cards.phase.crop);
});

test('spring B 2025 Q2 checks each node and retains the line voltage in the area calculation',async()=>{
  const id='2025-spring-b-2';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b.json',import.meta.url)))[1];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(lines.length,65);
  assert.ok(lines[14].includes(raw`\overline I_{U1}`) && lines[14].includes(raw`\pm I_0`));
  assert.ok(lines[28].includes(raw`\frac{X_0}{1000\cdot U_n}`));
  assert.ok(lines[33].includes(raw`\frac{\rho}{A\cdot U_n}`));
  assert.ok(lines[34].includes(raw`{58\cdot400\cdot15.9432}`));
  assert.ok(formulaHelp(lines[34],id).includes(raw`\frac{100\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}`));
  assert.ok(lines[63].includes(raw`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_k}`));
  assert.ok(lines[63].includes(raw`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`));

  const loads=[[46,46*Math.tan(Math.acos(.95))],[77*.85,-77*Math.sqrt(1-.85**2)],
    [96*.4*Math.sqrt(3)*.85,96*.4*Math.sqrt(3)*Math.sqrt(1-.85**2)],[56,56*Math.tan(Math.acos(.7))]];
  const first=k=>loads.reduce((sum,pair,i)=>sum+pair[k]*[645,345,315,15][i]/660,0);
  let p=first(0),q=first(1),pl=0,ql=0;
  const nodes=[15,300,30,300].map((length,i)=>{
    pl+=1000*p*length;
    ql+=1000*q*length;
    p-=loads[i][0];
    q-=loads[i][1];
    const reactive=.1*ql/(1000*400), area=pl/(58*400*(16-reactive));
    const voltage=400-(pl/(58*70*400)+reactive);
    assert.ok(solution.includes(area.toFixed(2)));
    assert.ok(solution.includes(reactive.toFixed(4).replace('-','−')));
    return {area,voltage,reactive};
  });
  const c=nodes[2];
  assert.equal(c.area,Math.max(...nodes.map(n=>n.area)));
  assert.ok(50<c.area && c.area<70);
  assert.equal(c.voltage,Math.min(...nodes.map(n=>n.voltage)));
  assert.ok(lines[32].includes((16-c.reactive).toFixed(4)));
  assert.ok(lines[35].includes(c.area.toFixed(2)));
  assert.ok(lines[54].includes(c.voltage.toFixed(2)));
  assert.ok(lines[55].includes(((400-c.voltage)/400*100).toFixed(2)));
  const z=length=>Math.hypot(1000/(58*70),.1)*length*(660-length)/660;
  const current=length=>1.1*400/(Math.sqrt(3)*z(length));
  assert.ok(current(15)>current(315));
  assert.ok(lines[64].includes(current(15).toFixed(2)));
  assert.ok(solution.includes(current(315).toFixed(2)));
  const {guideFor}=await import('../assets/number-sources.mjs');
  const {cards,resolve}=guideFor(id);
  assert.equal(resolve(c.area.toFixed(2),1),'area');
  assert.ok(cards.area.lines.includes('÷ (58 × 400 × 15.9432)'));
  assert.equal(resolve(current(315).toFixed(2),3),'far');
});

test('spring B 2025 reform Q9 keeps both grid references, one bank feeder and the total switching load distinct',async()=>{
  const id='2025-spring-b-reform-9';
  const q=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-b-reform.json',import.meta.url)))[8];
  const lines=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(q.number,9);
  assert.equal(lines.length,55);
  for(const line of lines)if(!/^(?:=|\\approx)/.test(line))assert.ok(formulaHelp(line,id),line);
  for(const [i,formula] of [
    [4,raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`],
    [6,raw`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`],
    [10,raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`],
    [18,raw`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`],
    [32,raw`Q_C=P\cdot(\tan\varphi_1-\tan\varphi_2)`],
    [39,raw`I_C=\frac{Q}{\sqrt3\cdot U}`],
    [46,raw`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`],
    [53,raw`\beta=\sqrt{\frac{N\cdot(N+1)\cdot\Delta P_{fe}}{\Delta P_{cun}}}`]
  ])assert.ok(lines[i].includes(formula),lines[i]);
  const z=.06*400**2/1600,r=14*400**2/1600**2,x=Math.sqrt(z*z-r*r);
  for(const [factor,impedance,current] of [[(400/22000)**2,17,19],[1,23,24]]){
    const total=Math.hypot(r+.05*factor,x+.6*factor);
    assert.ok(lines[impedance].includes(total.toFixed(5)));
    assert.ok(lines[current].includes((1.1*400/(Math.sqrt(3)*total)).toFixed(2)));
  }
  const loads=[[360,.85],[220,.9],[120,.83],[400,.8]];
  const P=loads.reduce((s,[kva,pf])=>s+kva*pf,0),Q=loads.reduce((s,[kva,pf])=>s+kva*Math.sqrt(1-pf**2),0);
  const needed=Q-P*Math.tan(Math.acos(.92)),n=Math.ceil(needed/40),after=Math.hypot(P,Q-n*40);
  const amps=40000/(Math.sqrt(3)*400),beta=Math.sqrt(1*2*.8/7);
  assert.equal(n,5);
  for(const [i,v,d] of [[36,needed,2],[37,needed/40,5],[40,amps,2],[43,after,2],
      [44,100*after/1600,2],[45,P/after,5],[52,800*beta,2],[54,beta,8]])assert.ok(lines[i].includes(v.toFixed(d)),lines[i]);
  const {guideFor}=await import('../assets/number-sources.mjs');
  const {cards,resolve}=guideFor(id);
  assert.equal(resolve('6',0,{math:true,text:lines[4]}),'tr');
  assert.equal(resolve('6',0,{math:true,text:lines[5]}),'zt');
  assert.equal(resolve('6',2),'wire');
  assert.equal(resolve('40',0),'breaker');
  assert.equal(resolve('40',1),'goal');
  assert.equal(resolve((amps*1.43).toFixed(2),2),'protection');
  assert.match(cards.breaker.source,/תקנה 9\(ב\), עמ׳ 375/);
  assert.match(cards.wire.why,/46\(ב\)/);
  assert.equal(resolve((400*beta).toFixed(2),4),'switch');
});

test('summer 2024 B reform keeps the loop tester magnitude reading distinct from a phasor subtraction',()=>{
  const questions=JSON.parse(readFileSync(new URL('../content/exams/2024/summer-b-reform.json',import.meta.url)));
  const q=questions[2], id='2024-summer-b-reform-3';
  const formula=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
    .find(([,tex])=>tex.startsWith(raw`Z_{LT}=\frac{\textcolor`))[1];
  const explanation=formulaHelp(formula,id);
  assert.match(explanation,/גדלים/);
  const v1=240-(.4*(30000/720)-.2*(-15000/720));
  const i2=v1/Math.hypot(13.8,7.4);
  const v2=i2*Math.hypot(13,7);
  const indicated=(v1-v2)/i2;
  const phasorLoop=Math.hypot(.8,.4);
  assert.equal(v1.toFixed(5),'219.16667');
  assert.equal(v2.toFixed(5),'206.65338');
  assert.equal(indicated.toFixed(8),'0.89404024');
  assert.equal(phasorLoop.toFixed(8),'0.89442719');
  assert.ok(indicated<phasorLoop);
});

test('summer 2024 B reform uses maximum RMS once for both shock peak and instantaneous current',()=>{
  const questions=JSON.parse(readFileSync(new URL('../content/exams/2024/summer-b-reform.json',import.meta.url)));
  const q=questions[3], id='2024-summer-b-reform-4';
  const formula=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
    .find(([,tex])=>tex.startsWith('i(t)='))[1];
  const explanation=formulaHelp(formula,id);
  assert.ok(explanation.includes(raw`C=-\sqrt2 I_k\sin\delta`));
  assert.match(explanation,/תנאי ההתחלה/);
  const w=2*Math.PI*50;
  const rhv=22**2/45*.015+6*.18;
  const xhv=22**2/350+22**2/45*.12+6*w*.0013;
  const reflect=1000*(.4/22)**2;
  const r=rhv*reflect+.5632+.07*230;
  const x=xhv*reflect+Math.sqrt(4.48**2-.5632**2)+w*.33*.23;
  const ik=1.1*400/(Math.sqrt(3)*Math.hypot(r,x)),tau=x/(w*r);
  const delta=35*Math.PI/180-Math.atan2(x,r);
  const periodic=t=>Math.SQRT2*ik*Math.sin(w*t+delta);
  const decaying=t=>-Math.SQRT2*ik*Math.sin(delta)*Math.exp(-t/tau);
  assert.equal(ik.toFixed(8),'7.36257225');
  assert.equal((Math.SQRT2*1.2*ik).toFixed(8),'12.49469944');
  assert.ok(Math.abs(periodic(0)+decaying(0))<1e-12);
  assert.equal((periodic(.01)+decaying(.01)).toFixed(8),'5.20133725');
  assert.ok(explanation.includes((periodic(.01)+decaying(.01)).toFixed(9)));
  const peak=formulaHelp(raw`i_{\rm peak}=\sqrt2\cdot K_{sh}\cdot\lvert I_{k,B}\rvert`,id);
  assert.ok(peak.includes((Math.SQRT2*1.2*ik).toFixed(9)));
  assert.match(peak,/תרומת המנוע/);
  assert.equal(formulaHelp(formula,'2024-summer-b-4'),'');
});

test('spring A 2025 Q5 uses the same complete star equations on both page-six diagrams',()=>{
  const solutions=['spring-a','spring-a-reform'].map(paper=>{
    const [,,,,q]=JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)));
    const rows=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
    const proofs=rows.map(tex=>formulaHelp(tex,'2025-'+paper+'-5'));
    return {rows,proofs};
  });
  const [{rows,proofs},other]=solutions;
  assert.deepEqual(other.rows,rows);
  assert.deepEqual(other.proofs,proofs);
  assert.match(proofs[0],/תקנה 49.*141.*תקנה 42/);
  assert.match(rows[2],/U_\{line\}=\\sqrt3\\cdot U_\{ph\}/);
  assert.match(rows[3],/I_\{phA\}.*I_\{phB\}.*I_\{phC\}/);
  assert.match(rows[7],/I_N.*I_\{phA\}.*I_\{phB\}.*I_\{phC\}/);
  assert.match(rows[10],/I_\{phA\}\^\*.*I_\{phB\}\^\*.*I_\{phC\}\^\*.*S=U\\cdot I\^\*/);
  assert.match(rows[16],/\\frac\{P\}\{\\cos\\varphi\}.*\\frac\{Q\}\{\\sin\\varphi\}/);
  assert.match(rows[19],/I'_1.*I'_2.*I'_3.*I'_N/);
  assert.match(proofs[19],/116.*עמ׳ 4/);
  assert.match(rows[20],/U_\{phA\}.*U_\{phB\}.*U_\{phC\}.*Z_A.*Z_B.*Z_C/);
});

test('spring 2025 A reform keeps generator starting power conditional and does not reuse the regular starting scenario',()=>{
  const id='2025-spring-a-reform-4';
  const start=formulaHelp(raw`P_{start}=S_{start}\cos\varphi_{start}`,id);
  assert.match(start,/לא נמסר/);
  assert.match(start,/תשובה מותנית/);
  const generator=formulaHelp(raw`P_G=2P_n+P_{start}+P_{other}`,id);
  assert.ok(generator.includes(raw`252.5+375PF_{\mathrm{start}}`));
  assert.match(generator,/552\.5/);
  assert.match(generator,/560/);
  const motorCurrent=100000/(Math.sqrt(3)*400*.8);
  const startingKva=Math.sqrt(3)*400*(3*motorCurrent)/1000;
  assert.ok(Math.abs(startingKva-375)<1e-10);
  assert.equal(2*100+startingKva*.8+30+22.5,552.5);
  assert.equal((2*100+startingKva*.6+30+22.5).toFixed(1),'477.5');
  assert.equal(formulaHelp(raw`P_G=2P_n+P_{start}+P_{other}`,'2025-spring-a-4'),'');
});

test('spring 2025 A reform derives transformer load losses with beta squared and keeps compensation models consistent',()=>{
  const id='2025-spring-a-reform-6';
  const solution=paper=>JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)))[5].solution;
  const getRows=html=>[...html.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&amp;','&'));
  const reform=solution('spring-a-reform'),rows=getRows(reform);
  assert.deepEqual(rows.slice(0,45),getRows(solution('spring-a')));
  const help=i=>formulaHelp(rows[i],id);
  assert.match(help(0),/97162/);
  assert.match(formulaHelp(rows[0],'2025-spring-a-6'),/90624/);
  for (const row of rows) assert.doesNotMatch(formulaHelp(row,id),/90624/);
  assert.match(help(35),/עמ׳ 24/);
  assert.match(help(49),/ריבוע הזרם/);
  assert.ok(help(49).includes('3(\\beta I_n)^2'));
  assert.equal(formulaHelp(rows[49],'2025-spring-a-6'),'');
  for(const [index,cu,sn,uk] of [[50,15.4,1600,5.4],[52,10.2,800,7.4]]){
    const ua=100*cu/sn,ur=Math.sqrt(uk**2-ua**2),q=ur*sn/100;
    assert.ok(rows[index].includes(String(ua)));
    assert.ok(rows[index].includes(ur.toFixed(6)));
    assert.ok(rows[index+1].includes(q.toFixed(5)));
    assert.equal(q.toFixed(6),Math.sqrt((uk*sn/100)**2-cu**2).toFixed(6));
  }
  let p1=0,q1=0;
  for(const [i,pf] of [[350,.75],[330,.79],[450,.93]]) {
    const s=Math.sqrt(3)*.4*i;
    p1+=s*pf; q1+=s*Math.sqrt(1-pf**2);
  }
  const b1=Math.hypot(p1,q1)/1600;
  const pl=p1+480*.9,ql=q1+480*Math.sqrt(1-.9**2);
  const p=pl+b1**2*15.4+.6**2*10.2;
  const q=ql+b1**2*Math.sqrt((.054*1600)**2-15.4**2)+.6**2*Math.sqrt((.074*800)**2-10.2**2);
  const target=Math.sqrt(1-.94**2)/.94;
  assert.equal(p.toFixed(6),'1091.698365');
  assert.equal(q.toFixed(6),'665.239338');
  assert.equal((Math.hypot(p,q)/(Math.sqrt(3)*12.6)).toFixed(6),'58.578897');
  assert.equal((q-p*target).toFixed(2),'269.01');
  assert.equal((ql-pl*target).toFixed(2),'230.79');
  const triangle=reform.match(/<figure[^>]+data-study-view="existing".*?<\/figure>/s)[0];
  assert.ok(triangle.includes(q.toFixed(2)));
  assert.ok(triangle.includes((q-p*target).toFixed(2)));
  assert.ok(triangle.includes((p*target).toFixed(2)));
  assert.ok(rows[44].includes((q-p*target).toFixed(6)));
  assert.ok(rows[29].includes((ql-pl*target).toFixed(6)));
  assert.match(help(26),/12\.6/);
  assert.match(help(43),/חישוב חוזר/);
  assert.match(help(24),/להדגמת יחידות בלבד/);
  assert.match(help(25),/אינו חתך שאושר להתקנה/);
  assert.match(help(18),/אומדן מפורש בלבד/);
});

test('spring 2025 A uses full precision before cable selection and rounds a maximum starting time downward',()=>{
  const id='2025-spring-a-4';
  const grouped=formulaHelp(raw`I'_{z,4}=624.624\ \mathrm A<630\ \mathrm A`,id);
  assert.match(grouped,/תקנה 8\(א\)/);
  assert.match(grouped,/אינה|אין זו הוכחה/);
  assert.ok(4*286*.91*.60<630);
  assert.ok(5*219*.91*.55<630);
  assert.ok(5*253*.91*.55>=630);
  const start=7.2*100000/(Math.sqrt(3)*400*.8);
  const time=44e6/start**2;
  assert.equal(time.toFixed(6),'26.074074');
  assert.ok(start**2*26<=44e6);
  assert.ok(start**2*27>44e6);
  const thermal=formulaHelp(raw`I_{start}^2\cdot t\le (I^2t)_{max}`,id);
  assert.match(thermal,/זרם התנעה קבוע/);
  assert.ok(thermal.includes(raw`43.875\cdot10^6`));
  assert.ok(thermal.includes(raw`45.5625\cdot10^6`));
  assert.equal(formulaHelp(raw`I_{start}^2\cdot t\le (I^2t)_{max}`,'2025-spring-a-reform-4'),'');
});

test('90624 spring A Q6 starts from the full February lines in both transformer models',()=>{
  const id='2025-spring-a-6';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)))[5];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const current=raw`I_{max}=\frac{P_{max}}{\sqrt{3}\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt{3}\cdot U_n}`;
  const power=raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`;
  const cap=raw`Q_c=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`;
  const uses=line=>lines.flatMap((text,i)=>text.includes(line)?[i]:[]);
  assert.deepEqual(uses(current),[0,14,16,37,41]);
  assert.deepEqual(uses(power),[2,11,42]);
  assert.deepEqual(uses(cap),[26,43]);
  assert.ok(lines[35].includes(raw`\Delta P_T=\Delta P_{fe}+\beta^2\Delta P_{CU}`));
  assert.ok(lines[38].includes(raw`\Delta Q_L=3\times I^2\times x_0\times L`));
  assert.ok(formulaHelp(lines[18],id).includes(raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`));
  assert.ok(!solution.includes(raw`Q_c=Q-P`));
  let p=0,q=0;
  for(const [i,pf] of [[350,.75],[330,.79],[450,.93]]) {
    const s=Math.sqrt(3)*.4*i;
    p+=s*pf; q+=s*Math.sqrt(1-pf**2);
  }
  const s1=Math.hypot(p,q);
  const i1=s1/(Math.sqrt(3)*.4), i2=480/(Math.sqrt(3)*6.9);
  assert.ok(lines[17].includes(i1.toFixed(2)));
  assert.ok(lines[37].includes(i2.toFixed(4)));
  p+=480*.9; q+=480*Math.sqrt(1-.9**2);
  const currentHV=()=>Math.hypot(p,q)/(Math.sqrt(3)*12.6);
  const correction=()=>p*(Math.tan(Math.acos(p/Math.hypot(p,q)))-Math.tan(Math.acos(.94)));
  assert.ok(lines[15].includes(currentHV().toFixed(2)));
  assert.ok(lines[29].includes(correction().toFixed(6)));
  const x=(v,s,cu,uk)=>Math.sqrt((uk*v**2/(100*s))**2-(cu*v**2/s**2)**2);
  const x1=x(400,1600000,15400,5.4), x2=x(6900,800000,10200,7.4);
  assert.ok(lines[33].includes(x1.toFixed(9)) && lines[33].includes(x2.toFixed(7)));
  p+=(s1/1600)**2*15.4+.6**2*10.2;
  q+=3*(i1**2*x1+i2**2*x2)/1000;
  assert.ok(lines[41].includes(currentHV().toFixed(2)));
  assert.ok(lines[44].includes(correction().toFixed(6)));
});

test('spring 2025 A distinguishes three-phase fault current from an assumed earth fault and keeps the LV material example conditional',()=>{
  const id='2025-spring-a-6';
  const network=formulaHelp(raw`S_K=\sqrt3\cdot U_K\cdot I_K`,id);
  assert.match(network,/הנתונים אינם מוכיחים/);
  assert.match(network,/אומדן מפורש בלבד/);
  const example=formulaHelp(raw`\begin{gathered}A=\sqrt{\frac{I_K^2\cdot t}{k^2}}\\A_{\min}=\frac{I_E\sqrt t}{k}\end{gathered}`,id);
  assert.match(example,/להדגמת יחידות בלבד/);
  assert.match(example,/אינו חתך שאושר להתקנה/);
  const ik=200e6/(Math.sqrt(3)*12600);
  assert.equal((ik*Math.sqrt(.5)/1000).toFixed(6),'6.480132');
  assert.equal((ik**2*.5/1e6).toFixed(6),'41.992105');
  assert.equal((ik*Math.sqrt(.5)/143).toFixed(6),'45.315606');
});

test('summer 2026 B preserves the fault initial condition and distinguishes network switching from halving the old impedance',()=>{
  const id='2026-summer-b-4';
  const transient=formulaHelp(raw`i_k(0.015)=i_p(0.015)+i_a(0.015)`,id);
  assert.ok(transient.includes(raw`\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`));
  assert.match(transient,/זרם זניח לפני הקצר/);
  const r=2.1,x=.3456*(13.2/6)**2+3.4848+3.15;
  const ik=1.1*13200/(Math.sqrt(3)*Math.hypot(r,x));
  const open=formulaHelp(raw`I_{k,C}\approx\frac{1.1\cdot13200}{\sqrt3\cdot8.568817}`,id);
  assert.ok(open.includes(ik.toFixed(6)));
  const delta=Math.PI/4-Math.atan2(x,r),tau=x/(2*Math.PI*50*r);
  const periodic=t=>Math.SQRT2*ik*Math.sin(2*Math.PI*50*t+delta);
  const decaying=t=>-Math.SQRT2*ik*Math.sin(delta)*Math.exp(-t/tau);
  assert.ok(Math.abs(periodic(0)+decaying(0))<1e-12);
  assert.equal(periodic(.015).toFixed(1),'-1188.3');
  assert.equal((periodic(.015)+decaying(.015)).toFixed(1),'-972.9');
  assert.ok(transient.includes((periodic(.015)+decaying(.015)).toFixed(6)));
  const closed=formulaHelp(raw`Z_{eq}=\frac{Z_{path}}{2}=\frac{3+j9.657504}{2}`,id);
  assert.match(closed,/אין לחלק את עכבת המצב הקודם בשתיים/);
  const ic=1.1*13200/(Math.sqrt(3)*Math.hypot(1.5,(x-3.15+4.5)/2));
  assert.equal(ic.toFixed(2),'1657.93');
  assert.ok(open.includes(ic.toFixed(2)));
  assert.ok(ic>ik && ic<2*ik);
  assert.equal(formulaHelp(raw`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`,'2026-summer-a-4'),'');
});

test('summer 2026 B changes all cable grouping factors and preserves the capacitor conductor exception',()=>{
  const id='2026-summer-b-6';
  const grouping=formulaHelp(raw`I_{z,300}^{\prime}=553\cdot1\cdot0.79=436.87\ \mathrm A`,id);
  assert.match(grouping,/גם עבור A ו־B/);
  assert.ok(553*.79<500);
  assert.ok(267*.75>=200 && 220*.75<200);
  assert.ok(2*356*.75>=500 && 2*309*.75<500);
  const parallel=formulaHelp(raw`I_b\le I_n\le n\,cI_z`,id);
  assert.match(parallel,/העומד בטמפרטורה הנמוכה ביותר/);
  const capacitor=formulaHelp(raw`1.43I_{cap}=1.43\cdot43.30=61.92\ \mathrm A`,id);
  assert.match(capacitor,/תקנה 46\(ב\)/);
  assert.match(capacitor,/61\.920816/);
  const current=30000/(Math.sqrt(3)*400);
  assert.equal((1.43*current).toFixed(2),'61.92');
  assert.ok(current>38 && current<=50);
  assert.ok(current>50*.73 && current<=68*.73);
  assert.ok(1.43*current<63);
  const compensation=formulaHelp(raw`Q_{cap}=342.82-202.75=140.07\ \mathrm{kvar}`,id);
  assert.match(compensation,/זרמי ההזנות.*נשארים כפי שחושבו/);
  const totalQ=105*Math.tan(Math.acos(.82))+96+280*Math.tan(Math.acos(.85));
  assert.equal((totalQ-513*Math.tan(Math.acos(.93))).toFixed(2),'140.07');
  assert.ok(513/Math.hypot(513,totalQ-120)<.93);
  assert.ok(513/Math.hypot(513,totalQ-150)>.93);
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
  const coil='I_{L,+}\\approx66.4395+5=71.4395\\,\\mathrm A';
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

test('spring 2026 A uses the total line current in the page 6 equation for both cable choices',()=>{
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url))).find(q=>q.number===2);
  const eq=raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  const proof=formulaHelp(eq,'2026-spring-a-2');
  assert.ok(proof.includes(eq));
  assert.match(proof,/עמ׳ 6 · סעיף 2\.1/);
  assert.doesNotMatch(solution+proof,/PR\+QX|276200|276600/);
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const p=250500,q=115500*Math.tan(Math.acos(.85))+90000*Math.tan(Math.acos(.82))+33750;
  const phi=Math.atan2(q,p),i=Math.hypot(p,q)/(Math.sqrt(3)*400);
  assert.ok(lines.includes(raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`));
  assert.ok(lines.includes(raw`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`));
  assert.ok(lines.includes(raw`R_L=\frac{R_1}{4}=\frac{115}{34\cdot4\cdot185}`));
  assert.ok(lines.includes(raw`X_L=\frac{X_1}{4}=\frac{0.1\cdot0.115}{4}`));
  const substitutions=lines.filter(line=>line.startsWith(raw`\begin{aligned}\Delta U`));
  assert.equal(substitutions.length,2);
  for(const [j,n,area,places] of [[0,4,185,4],[1,3,300,3]]){
    const r=115/(34*n*area),x=.1*.115/n;
    const drop=Math.sqrt(3)*i*(r*Math.cos(phi)+x*Math.sin(phi));
    const line=substitutions[j];
    assert.equal(lines[lines.indexOf(line)-1],eq);
    for(const value of [i.toFixed(4),r.toFixed(8),String(+x.toFixed(8)),(phi*180/Math.PI).toFixed(5)])
      assert.ok(line.includes(value),value);
    assert.ok(lines.includes(raw`\approx${drop.toFixed(places)}\,V`));
    assert.ok(solution.includes(raw`\approx${(drop/4).toFixed(2)}\%&lt;3\%`));
  }
});

test('spring 2026 A ties the discharge limit and tap setting to the correct question',()=>{
  const eq=raw`R=-\frac{t}{C\cdot\ln\!\left(\frac{U_C}{U_0}\right)}`;
  const discharge=formulaHelp(eq,'2026-spring-a-2');
  assert.match(discharge,/תקנה 47/);
  assert.ok(discharge.includes(eq));
  assert.ok(discharge.includes(raw`\ln\left(\frac{U_C}{U_0}\right)=-\frac{t}{RC}`));
  assert.equal(formulaHelp(eq,'2026-spring-a-3'),'');
  assert.equal(formulaHelp(eq,'2025-spring-a-2'),'');
  const c=20000/(3*2*Math.PI*50*400**2);
  const peak=Math.SQRT2*400;
  assert.equal((60/(c*Math.log(peak/50))/1000).toFixed(2),'186.47');
  assert.ok(peak*Math.exp(-60/(180000*c))<50);
  const taps=formulaHelp(raw`\frac{161}{22}(1-0.025n)\le K_{x,\max}`,'2026-spring-a-5');
  assert.match(taps,/3\.095/);
  const atLoad=n=>161.37*22/161/(1-.025*n)-1.900;
  assert.ok(atLoad(3)<22 && atLoad(4)>=22);
});

test('spring 2026 A Q4 follows the printed voltage, fault and Petersen coil rows and explains the inductive residual',()=>{
  const id='2026-spring-a-4';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url)))[3];
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
  const proofs=lines.map(tex=>formulaHelp(tex,id));
  assert.equal(lines.length,81);
  assert.equal(new Set(lines).size,76);
  assert.equal(readingFormulas(solution,id).match(/class="formula-help"/g)?.length,lines.length);
  for(const [i,proof] of proofs.entries())assert.ok(proof,lines[i]);
  const coil=raw`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`;
  for(const [page,formula,sub] of [
    [22,raw`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`,raw`B=2\pi\cdot50\cdot0.16\cdot10^{-6}\cdot60`],
    [3,raw`U_{line}=\sqrt3\cdot U_{ph}`,raw`U_{ph}=\frac{36000}{\sqrt3}`],
    [3,raw`U_{AB}=U_A-U_B\qquad(\angle30^\circ)`,raw`U_{1g}=E_1-E_2`],
    [3,raw`U_{BC}=U_B-U_C\qquad(\angle{-90^\circ})`,raw`U_{3g}=E_3-E_2=-U_{BC}`],
    [22,raw`I_C=\frac{U_{ph}}{X_C}`,raw`I_C\approx\frac{20784.609691}{331.572798}`],
    [22,raw`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,raw`I_{Ck,\text{תקינות}}\approx\sqrt3\cdot62.684906`],
    [22,raw`I_{CK}=3\cdot I_C`,raw`I_{CK}\approx3\cdot62.684906`],
    [22,raw`I_L=I_{CK}`,raw`I_L=I_{CK}+10\,\mathrm A`],
    [22,coil,raw`L_P\approx\frac{36000/\sqrt3}{2\pi\cdot50\cdot198.054718}`],
    [22,coil,raw`I_L=\frac{U_{ph}}{2\pi\cdot f\cdot L_P}`]
  ]){
    const index=lines.findIndex(tex=>tex.startsWith(sub));
    assert.ok(index>0&&lines.slice(0,index).includes(formula),sub);
    const proof=proofs[index];
    assert.ok(proof.includes('פברואר 2026, עמ׳ '+page+' ·'),sub);
    assert.ok(proof.includes(formula)&&proof.indexOf(sub)>proof.indexOf(formula),sub);
  }
  const omega=formulaHelp(raw`\omega=2\pi\cdot f`,id);
  assert.ok(omega.includes(raw`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`));
  assert.match(formulaHelp(raw`I_L=I_{CK}+10\,\mathrm A`,id),/קיזוז מלא.*זרם שיורי השראי/);
  const U=36000/Math.sqrt(3),w=2*Math.PI*50,X=1/(w*.16e-6*60);
  const healthy=36000/X,re=1.5*healthy,im=-Math.sqrt(3)*healthy/2;
  const fault=Math.hypot(re,im),inductance=U/(w*(fault+10));
  assert.equal(Math.round(Math.atan2(im,re)*180/Math.PI),-30);
  for(const value of [X.toFixed(6),healthy.toFixed(6),fault.toFixed(6),(fault+10).toFixed(6),inductance.toFixed(9)]){
    assert.ok(lines.some(tex=>tex.includes(value))&&proofs.some(proof=>proof.includes(value)),value);
  }
  assert.doesNotMatch(proofs.join(''),/104\.95|3\\omega C E_f/);
});

test('spring 2026 A Q5 separates page 6 line current from the two page 21 transformer expressions',()=>{
  const id='2026-spring-a-5';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url))).find(q=>q.number===5);
  const [,line,transformers,taps]=solution.split('<details class="worked-part">');
  const eq=raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`;
  const proof=formulaHelp(eq,id);
  assert.ok(line.includes(eq)&&proof.includes(eq));
  assert.match(proof,/עמ׳ 6 · סעיף 2\.1/);
  assert.doesNotMatch(line+proof,/PR\+QX|עמ׳ 7|435\.47/);
  const phi=Math.atan2(3,10), i=Math.hypot(10,3)*1e6/(Math.sqrt(3)*22000);
  const drop=Math.sqrt(3)*i*(2.3*Math.cos(phi)+3.5*Math.sin(phi));
  for(const value of [i.toFixed(3),drop.toFixed(3),(drop/1000).toFixed(3)]){
    assert.ok(line.includes(value)&&proof.includes(value),value);
  }
  assert.ok(transformers.includes(raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`));
  assert.ok(transformers.includes(raw`\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}`));
  assert.ok(transformers.includes(raw`\sqrt3\cdot I\cdot(R_{TR}\cdot\cos\varphi`));
  const x=.1*22000**2/35e6, dt=6e6*x/22000;
  assert.ok(transformers.includes(x.toFixed(6))&&transformers.includes(dt.toFixed(3)));
  const u=22+(drop+dt)/1000, k=161.37/u;
  assert.ok(taps.includes(u.toFixed(6))&&taps.includes(k.toFixed(5)));
  assert.ok(taps.includes(((1-k*22/161)/.025).toFixed(4)));
  for(const n of [3,4]){
    const atD=161.37*22/(161*(1-.025*n))-(drop+dt)/1000;
    assert.ok(taps.includes(atD.toFixed(2)));
    assert.equal(atD>=22,n===4);
  }
});

test('spring 2026 A Q6 shows the full original formula before each direct substitution in both views',()=>{
  const id='2026-spring-a-6';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url)))[5];
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1].replaceAll('&amp;','&'));
  assert.equal(lines.length,106);
  for(const tex of lines)assert.ok(formulaHelp(tex,id),tex);
  assert.equal(readingFormulas(solution,id).match(/class="formula-help"/g)?.length,lines.length);
  const supply=raw`X_s=\frac{U_n^2}{S_k}`,maximum=raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
  assert.equal(lines.filter(tex=>tex===supply).length,2);
  assert.equal(lines.filter(tex=>tex===maximum).length,3);
  for(const [page,formula,sub] of [
    [20,raw`I_{max}=\frac{P_{max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{max}}{\sqrt3\cdot U_n}`,raw`I_{max}=\frac{960}{\sqrt3\cdot0.4}`],
    [12,raw`S_K=\sqrt3\cdot U_K\cdot I_K`,raw`I_{K,A}=\frac{400}{\sqrt3\cdot22}`],
    [12,supply,raw`X_{s,A}=\frac{22000^2}{400\cdot10^6}`],
    [11,maximum,raw`I_{kmax,A}=\frac{1.1\cdot22000}{\sqrt3\cdot1.21}`],
    [12,supply,raw`X_{s,B}=\frac{400^2}{400\cdot10^6}`],
    [12,raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,raw`Z_{TR}=\frac{6\cdot400^2}{100\cdot1600\cdot10^3}`],
    [12,raw`R_{TR}=\frac{\Delta P_{cu}\cdot U_n^2}{S_n^2}`,raw`R_{TR}=\frac{15000\cdot400^2}{(1600\cdot10^3)^2}`],
    [12,raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,raw`X_{TR}=\sqrt{6^2-0.9375^2}`],
    [11,maximum,raw`I_{kmax,B}\approx\frac{1.1\cdot400}{\sqrt3\cdot6.395392}`],
    [8,raw`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`,raw`R_l=\frac{1/57}{150}\cdot85`],
    [13,raw`X_l=x_0\cdot l`,raw`X_l=0.077\cdot0.085`],
    [11,maximum,raw`I_{kmax,C}\approx\frac{1.1\cdot400}{\sqrt3\cdot7.857796}`],
    [13,raw`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,raw`I_{shok}\approx\sqrt2\cdot32.328927\cdot1.350212807`],
    [14,raw`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,raw`F_{3ph}\approx\frac{1.76\cdot61.731739^2\cdot100}{15\cdot100}`]
  ]){
    const j=lines.findIndex(tex=>tex.startsWith(sub));
    assert.ok(j>=0&&lines.slice(Math.max(0,j-3),j).includes(formula),sub);
    const proof=formulaHelp(lines[j],id);
    assert.ok(proof.includes('פברואר 2026, עמ׳ '+page+' '),sub);
    assert.ok(proof.includes(formula)&&proof.indexOf(sub)>proof.indexOf(formula),sub);
  }
  assert.doesNotMatch(lines.join('\n'),/2309\.4|3I_n\^2|0\.06\\cdot400/);
});

test('spring 2026 A distinguishes equivalent loss hours from energy consumption hours',()=>{
  const id='2026-spring-a-7';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-a.json',import.meta.url))).find(q=>q.number===7);
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
  const eq=raw`T_{\max}=\frac{\sum I_i^2\cdot t_i}{I_{\max}^2}=\frac{\sum S_i^2\cdot t_i}{S_{\max}^2}`;
  assert.ok(lines.includes(eq));
  const proof=formulaHelp(eq,id);
  assert.match(proof,/עמ׳ 20\b/);
  for(const line of lines)assert.ok(formulaHelp(line,id),line);
  const reading=readingFormulas(solution,id);
  assert.equal((reading.match(/class="formula-help"/g)||[]).length,lines.length);
  assert.doesNotMatch(reading.replace(/<[^>]+>/g,''),/\b0\.13\b|T_\{\\max\}=\\sum_i\\left/);
  const area=lines.find(line=>line.includes('240.56^2'));
  assert.match(area,/100.*3042\.78.*0\.64.*\{13\\cdot1050\}/);
  const weights=[[3,1872],[10,2808],[1.5,2808],[.5,1248]];
  for(const exponent of [1,2]){
    const hours=weights.reduce((sum,[load,time])=>sum+load**exponent*time,0)/10**exponent;
    const value=String(+hours.toFixed(2));
    assert.ok(proof.includes(value),value);
    assert.ok(lines.some(line=>line.includes(value)),value);
  }
});

test('spring 2026 B Q2 uses the printed cable current, coil inductance and healthy phase rows',()=>{
  const id='2026-spring-b-2';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)))[1];
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1]);
  const proofs=lines.map(tex=>formulaHelp(tex,id));
  assert.equal(lines.length,86);
  assert.equal(new Set(lines).size,81);
  assert.equal(readingFormulas(solution,id).match(/class="formula-help"/g)?.length,lines.length);
  for(const [i,proof] of proofs.entries()){
    assert.ok(proof.replaceAll(raw`\!`,'').includes(lines[i]),lines[i]);
  }
  const cable=raw`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`;
  const coil=raw`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`;
  for(const [page,formula,sub] of [
    [23,raw`\Delta Q_C=\sqrt3\times I_c\times U`,raw`I_c=\frac{750000}{\sqrt3\times24000}`],
    [3,raw`U_{line}=\sqrt3\cdot U_{ph}`,raw`U_{ph}=\frac{24000}{\sqrt3}`],
    [23,cable,raw`L_{AB}\approx\frac{18.042196}{(24000/\sqrt3)\times0.2\times2\pi\times50\times10^{-6}}`],
    [22,raw`I_{CK}=3\cdot I_C`,raw`I_{CK}\approx3\cdot18.042196`],
    [22,raw`I_L=I_{CK}`,raw`I_L\approx1.10\cdot54.126588`],
    [22,coil,raw`L_P\approx\frac{13856.406}{2\pi\cdot50\cdot59.539247}`],
    [3,raw`U_{CA}=U_C-U_A\qquad(\angle150^\circ)`,raw`U_{RE}=U_{RN}-U_{TN}=-U_{CA}`],
    [3,raw`U_{BC}=U_B-U_C\qquad(\angle{-90^\circ})`,raw`U_{SE}=U_{SN}-U_{TN}=U_{BC}`],
    [22,raw`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`,raw`I_{Ck,\text{תקינות}}\approx\sqrt3\cdot18.042196`]
  ]){
    const i=lines.findIndex(tex=>tex.startsWith(sub));
    assert.ok(i>0&&lines.slice(0,i).includes(formula),sub);
    const proof=proofs[i].replaceAll(raw`\!`,'');
    assert.ok(proof.includes('פברואר 2026, עמ׳ '+page+' ·'),sub);
    assert.ok(proof.includes(formula)&&proof.indexOf(sub)>proof.indexOf(formula),sub);
  }
  assert.match(formulaHelp(coil,id),/קיזוז יתר/);
  assert.doesNotMatch(formulaHelp(coil,id),/232\.73|198\.05|0\.334/);
  const u=24000/Math.sqrt(3), w=2*Math.PI*50, i=750000/(Math.sqrt(3)*24000);
  const km=i/(u*w*.2e-6), cap=km*.2, fault=3*i, coilCurrent=1.1*fault;
  const L=u/(w*coilCurrent), residual=coilCurrent-fault, healthy=24000*w*cap*1e-6;
  for(const result of [km.toFixed(6),cap.toFixed(5),i.toFixed(6),fault.toFixed(4),coilCurrent.toFixed(4),
                      L.toFixed(6),residual.toFixed(4),healthy.toFixed(2)]){
    assert.ok(lines.some(tex=>tex.includes(result)),result);
  }
  const arrow=formulaHelp(raw`\underline I_T=-(\underline I_{CK}+\underline I_L)`,id);
  assert.match(arrow,/חוק הזרמים/);
  assert.ok(arrow.includes(raw`\underline I_T\approx5.41\angle120^\circ\,\mathrm A`));
});


test('spring 2026 B uses the printed supply and transformer equations before each direct substitution',()=>{
  const id='2026-spring-b-5';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)))[4];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&amp;','&'));
  assert.equal(lines.length,126);
  for(const tex of lines)assert.ok(formulaHelp(tex,id),tex);
  assert.equal(readingFormulas(solution,id).match(/class="formula-help"/g)?.length,126);
  for(const [formula,sub] of [
    [raw`X_s=\frac{U_n^2}{S_k}`,raw`X_s=\frac{400^2}{400\cdot10^6}`],
    [raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`,raw`Z_{TR}=\frac{6\cdot400^2}{100\cdot1250\cdot10^3}`],
    [raw`R_{TR}=\frac{U_{a\%}\cdot U_n^2}{100\cdot S_n}`,raw`R_{TR}=\frac{1\cdot400^2}{100\cdot1250\cdot10^3}`],
    [raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`,raw`X_{TR}=\sqrt{7.680^2-1.280^2}`]
  ]){
    const i=lines.indexOf(formula), j=lines.findIndex(tex=>tex.startsWith(sub));
    assert.ok(i>=0 && j>i,formula);
    const proof=formulaHelp(lines[j],id);
    assert.match(proof,/עמ׳ 12/);
    assert.ok(proof.includes(formula)&&proof.indexOf(formula)<proof.indexOf(sub));
    assert.doesNotMatch(proof,/1804\.22|U_\{a,f\}|I_\{k,Q\}/);
  }
  const interp=formulaHelp(lines.find(tex=>tex.includes('1.458684')),id);
  assert.match(interp,/עמ׳ 13.*אינטרפולציה.*0\.20.*0\.30.*1\.50.*1\.40/);
  const rating=formulaHelp(lines.find(tex=>tex.startsWith('I_{break,A}')),id);
  assert.match(rating,/תקנה 9\(ב\).*375.*גדול מהזרם.*לדוגמה/);
  assert.ok(rating.includes(raw`16\,\mathrm{kA}\gt13.035`));
  assert.ok(rating.includes(raw`36\,\mathrm{kA}\gt26.07`));
});

test('spring 2026 B keeps the prospective current, peak and instantaneous components separate in both switch states',()=>{
  const id='2026-spring-b-5';
  const transient=raw`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`;
  const proof=formulaHelp(transient,id);
  assert.ok(proof.includes(raw`\sin(-\varphi_K)=-\sin\varphi_K`));
  assert.equal(formulaHelp(transient,'2026-spring-b-4'),'');
  const xt=Math.sqrt(7.68**2-1.28**2);
  const r=1.28+(.3*(.4+xt+3)-1.28)/2;
  const x=.4+xt+1.5;
  const ik=1.1*400/(Math.sqrt(3)*Math.hypot(r,x));
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)))[4];
  const currents=[...solution.matchAll(/<div class="tex-block">(I_(?:K|\{K,o\})\\approx\\frac[^<]+)<\/div>/g)];
  assert.equal(currents.length,2);
  for(const [,tex] of currents) {
    assert.ok(tex.includes(raw`\frac{1.1\cdot400}`));
    assert.ok(formulaHelp(tex,id).includes(raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`));
  }
  assert.ok(solution.includes(ik.toFixed(6)));
  assert.ok(solution.includes((ik/2).toFixed(3)));
  const open=1.1*400/(Math.sqrt(3)*Math.hypot(.3,1)*(.4+xt+3));
  assert.ok(solution.includes(open.toFixed(6)));
  const phiOpen=Math.atan2(1,.3), tauOpen=1/(2*Math.PI*50*.3);
  const pOpen=Math.SQRT2*open*Math.sin(2*Math.PI*50*.007-phiOpen);
  const aOpen=Math.SQRT2*open*Math.sin(phiOpen)*Math.exp(-.007/tauOpen);
  assert.ok(solution.includes((pOpen+aOpen).toFixed(2)));
  for(const value of [pOpen,aOpen])assert.ok(solution.includes(value.toFixed(6)));
  const phi=Math.atan2(x,r), tau=x/(2*Math.PI*50*r);
  const periodic=t=>Math.SQRT2*ik*Math.sin(2*Math.PI*50*t-phi);
  const decaying=t=>Math.SQRT2*ik*Math.sin(phi)*Math.exp(-t/tau);
  assert.ok(Math.abs(periodic(0)+decaying(0))<1e-12);
  const total=t=>periodic(t)+decaying(t);
  for(const fn of [periodic,decaying,total]){
    const y=(129-2*fn(.007)).toFixed(2);
    assert.ok(solution.includes('L112.0 '+y+'L'));
    assert.ok(solution.includes('cx="112" cy="'+y+'"'));
  }
  assert.equal(total(.007).toFixed(2),'49.14');
  for(const fn of [periodic,decaying])assert.ok(solution.includes(fn(.007).toFixed(6)));
  const k=1.5+(r/x-.2)/(.3-.2)*(1.4-1.5);
  const peak=Math.SQRT2*k*ik;
  assert.equal(peak.toFixed(2),'53.78');
  const answers=solution.split('<h3>דרך הפתרון')[0];
  for(const value of [total(.007),peak])assert.ok(answers.includes(value.toFixed(2)));
});

test('spring 2026 B explains the limiting thermal time and the first transformer tap that meets the terminal voltage',()=>{
  const thermal=formulaHelp(raw`t_{th}=\left(\frac{kS}{I_{k,\min}}\right)^2`,'2026-spring-b-4');
  assert.match(thermal,/תקנה 10\(א\)/);
  assert.ok(thermal.includes(raw`\min(t_{th},5)=5`));
  assert.equal(Math.min((143*95/2000)**2,5),5);
  const fast=formulaHelp(raw`\int i^2dt<k^2S^2`,'2026-spring-b-4');
  assert.match(fast,/תקנה 10\(ב\)/);
  assert.match(fast,/0\.1/);
  const ratio=raw`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`;
  const tap=formulaHelp(ratio,'2026-spring-b-3');
  assert.match(tap,/עמ׳ 21/);
  assert.match(tap,/422\.144/);
  assert.equal(formulaHelp(ratio,'2026-spring-b-5'),'');
  const sin=Math.sqrt(1-.82**2);
  const rn=200/(34*4*240),xn=.2*.08/4;
  const inRated=1e6/(Math.sqrt(3)*400);
  const zt=(.06*400/Math.sqrt(3))/inRated;
  const rt=10700/(3*inRated**2),xt=Math.sqrt(zt**2-rt**2);
  const drop=Math.sqrt(3)*(900*(rn*.82+xn*sin)+1000*(rt*.82+xt*sin));
  const end=n=>400*22.32/(22*(1+.025*n))-drop;
  assert.equal(end(-1).toFixed(2),'393.03');
  assert.equal(end(-2).toFixed(2),'403.98');
  assert.ok(end(-1)<400 && end(-2)>=400);
});

test('summer 2026 A Q3 pairs the original equations with substitutions and source pages in both views',()=>{
  const id='2026-summer-a-3';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2026/summer-a.json',import.meta.url)))[2];
  const lines=Array.from(solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>m[1].replaceAll('&amp;','&'));
  assert.equal(lines.length,104);
  for (const line of lines) assert.ok(formulaHelp(line,id).includes(line),line);
  assert.equal(readingFormulas(solution,id).match(/class="formula-help"/g)?.length,lines.length);
  const resistance=raw`R_{\Sigma}=\frac{\rho}{A}\cdot\sum l_i`, maximum=raw`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`;
  assert.equal(lines.filter(line=>line===resistance).length,2);
  assert.equal(lines.filter(line=>line===maximum).length,3);
  for(const [page,original,substitution] of [
    [11,raw`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,raw`Z_A=\frac{400\angle 0^\circ}{\sqrt3\cdot(27.3\angle(-85^\circ))}`],
    [8,resistance,raw`R_1=\frac{1/58}{120}\cdot70`],
    [13,raw`X_l=x_0\cdot l`,raw`X_1=0.08\cdot0.070=0.0056\,\Omega`],
    [13,raw`Z_l=R_l+jX_l`,raw`Z_1=Z_2\approx(10.057471+j5.600)\,\mathrm{m}\Omega`],
    [8,raw`Z_{\Sigma}=R_{\Sigma}+jX_{\Sigma}`,raw`Z_B=Z_A+Z_{AB}`],
    [8,resistance,raw`R_{BC}=\frac{1/58}{50}\cdot30`],
    [13,raw`X_l=x_0\cdot l`,raw`X_{BC}=0.08\cdot0.030=0.0024\,\Omega`],
    [13,raw`Z_l=R_l+jX_l`,raw`Z_{BC}\approx(10.344828+j2.400)\,\mathrm{m}\Omega`],
    [8,raw`Z_{\Sigma}=R_{\Sigma}+jX_{\Sigma}`,raw`Z_C=Z_B+Z_{BC}`],
    [11,raw`I_{K3ph}=\frac{U_n}{\sqrt3\cdot Z_K}`,raw`|I_{K3ph,C}|\approx\frac{400}{\sqrt3\cdot21.101152}`],
    [11,maximum,raw`I_{kmax,C}\approx\frac{1.1\cdot400}{\sqrt3\cdot(16.110844+j13.627154)}`],
    [11,maximum,raw`|I_{kmax,A}|\approx\frac{1.1\cdot400}{\sqrt3\cdot8.459345}`],
    [11,maximum,raw`|I_{kmax,B}|\approx\frac{1.1\cdot400}{\sqrt3\cdot12.621249}`],
    [13,raw`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`,raw`I_{shok}\approx\sqrt2\cdot12.038874\cdot1.05`],
    [14,raw`F_{3ph}=\frac{1.76\cdot I_{sh}^2\cdot l}{d\cdot100}`,raw`F_{3ph}\approx\frac{1.76\cdot17.876816^2\cdot50}{10\cdot100}`],
    [14,raw`W=\frac{b^2\cdot h}{6}`,raw`W=\frac{1^2\cdot6}{6}`],
    [14,raw`\sigma=\frac{F\cdot l}{12\cdot W}`,raw`\sigma\approx\frac{28.123090\cdot50}{12\cdot1}`]
  ]){
    const i=lines.indexOf(substitution);
    assert.ok(i>0&&lines.slice(Math.max(i-4,0),i).includes(original),substitution);
    const help=formulaHelp(substitution,id);
    assert.ok(help.includes('פברואר 2026, עמ׳ '+page+' '),substitution);
    assert.ok(help.includes(original)&&help.indexOf(substitution)>help.indexOf(original),substitution);
  }
  const copper=formulaHelp(resistance,id);
  assert.ok(copper.includes('1/58')&&copper.includes('1/57'));
  const ratio=16.110843680468/13.627154243349;
  const k=1.06+((ratio-1)/(1.2-1))*(1.04-1.06);
  const interpolation=formulaHelp(raw`K_{shok,\mathrm{design}}=1.05`,id);
  assert.ok(interpolation.includes(k.toFixed(9)));
  assert.equal(Math.ceil(k*100)/100,1.05);
  assert.match(interpolation,/כלפי מעלה/);
});

test('summer 2026 A separates fault RMS current from the squared mechanical peak effect',()=>{
  const id='2026-summer-a-3';
  const equation=raw`|I_{kmax,A}|\approx\frac{1.1\cdot400}{\sqrt3\cdot8.459345}`;
  const breaking=formulaHelp(equation,id);
  assert.match(breaking,/תקנה 9\(ב\)/);
  assert.match(breaking,/ערך יעיל/);
  const eqC=raw`I_{kmax,C}\approx\frac{1.1\cdot400}{\sqrt3\cdot(16.110844+j13.627154)}`;
  const currents=formulaHelp(eqC,id);
  assert.equal(formulaHelp(eqC,'2026-summer-b-3'),'');
  const mechanical=formulaHelp(raw`\sigma\approx\frac{28.123090\cdot50}{12\cdot1}`,id);
  assert.match(mechanical,/תנאי תמיכה אחרים/);
  const uf=400/Math.sqrt(3),za=uf/27300;
  const r=za*Math.cos(85*Math.PI/180)+70/(58*2*120)+30/(58*50);
  const x=za*Math.sin(85*Math.PI/180)+.08*.07/2+.08*.03;
  const ik=1.1*uf/Math.hypot(r,x)/1000;
  const peak=Math.sqrt(2)*1.05*ik;
  const stress=current=>1.76*current**2*50/(100*10)*50/12;
  assert.ok(currents.includes(ik.toFixed(6)));
  assert.ok(currents.includes((ik/2).toFixed(6)));
  assert.equal(ik.toFixed(4),'12.0389');
  assert.ok(mechanical.includes(stress(peak).toFixed(6)));
  assert.equal(stress(peak).toFixed(2),'117.18');
  assert.ok(Math.abs(stress(peak)/stress(peak/1.1)-1.21)<1e-12);
});

test('summer 2026 A sizes parallel cables for the chosen transformer and flags the conflicting loop measurement',()=>{
  const id='2026-summer-a-5';
  const capacity=formulaHelp(raw`I'_{z,\Sigma}=\textcolor{#1d4e89}{n} I_z k_T \textcolor{#087066}{k_g}`,id);
  for(const value of ['90.8','490','0.91','0.88','0.82','תקנה 8(א)']) assert.ok(capacity.includes(value),value);
  const rated=630000/(Math.sqrt(3)*400);
  assert.ok(2*490*.91*.88<rated);
  assert.ok(3*490*.91*.82>rated);
  assert.ok(2*384<rated);
  const reserve=formulaHelp(raw`S_{req}=1.10\cdot526.69=579.36\,kVA`,id);
  const rows=[[270,.84],[120,.82],[43.2,.8],[5,.95]];
  const p=rows.reduce((sum,[active])=>sum+active,0);
  const q=rows.reduce((sum,[active,pf])=>sum+active*Math.tan(Math.acos(pf)),0);
  assert.equal((Math.hypot(p,q)*1.1).toFixed(2),'579.36');
  assert.match(reserve,/579\.360716/);
  const loop=formulaHelp(raw`400/0.060=6.67\,kA`,id);
  assert.ok(loop.includes('229.8'));
  assert.ok(loop.includes('אינם עקביים'));
  assert.equal(formulaHelp(raw`400/0.060=6.67\,kA`,'2026-spring-b-5'),'');
});

test('90624 keeps the two transformer compensation periods and the capacitor nameplate voltage distinct',()=>{
  const proof=formulaHelp('Q_C=Q-X','2024-summer-b-6');
  const t=Math.tan(Math.acos(.89));
  const K=(Math.sqrt((.054*3500)**2-15.4**2)-15.4*t)/3500**2;
  const needed=(P,Q)=>{
    const D=t*(P+3.1)-K*P**2;
    const X=2*D/(1+Math.sqrt(1+4*K*D));
    return Q-X;
  };
  const now=needed(1198.7870049345713,835.2821475236917);
  const later=needed(1309.3282904302548,932.770397866015);
  for (const q of [now,later]) assert.ok(proof.includes(q.toFixed(5)));
  const rating=formulaHelp(raw`Q_{n,\rm add}=\Delta Q_{400}\left(\frac{U_n}{U}\right)^2`,'2024-summer-b-6');
  assert.ok(rating.includes(((later-now)*(440/400)**2).toFixed(5)));
  assert.match(rating,/55.52/);
});

test('90624 separates the text and diagram voltages and derives horizontal illuminance from the slant distance',()=>{
  const q=JSON.parse(readFileSync(new URL('../content/exams/2024/summer-b.json',import.meta.url)));
  const lines=n=>[...q[n-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const coil=U=>(U/Math.sqrt(3))/(2*Math.PI*50*1.15*Math.sqrt(3)*5e6/U);
  for (const [i,U,other] of [[14,33000,22000],[18,22000,33000]]) {
    const proof=formulaHelp(lines(8)[i],'2024-summer-b-8');
    assert.ok(proof.includes(coil(U).toFixed(5)));
    assert.ok(!proof.includes(coil(other).toFixed(5)));
  }
  const horizontal=lines(9).find(t=>t.startsWith('E_A='));
  const proof=formulaHelp(horizontal,'2024-summer-b-9');
  const lux=[2.5,7.5].reduce((sum,d)=>sum+2*450*2.5/Math.hypot(d,2.5)**3,0);
  assert.ok(proof.includes(lux.toFixed(2)));
  assert.ok(proof.includes(raw`s=h/\cos\alpha`));
  assert.equal(formulaHelp(horizontal,'2024-summer-b-reform-9'),'');
});

const summer24B = JSON.parse(readFileSync(new URL('../content/exams/2024/summer-b.json', import.meta.url)));
function regular24Help(number, prefix) {
  const lines = summer24B[number-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g);
  const tex = [...lines].find(([,line]) => line.startsWith(prefix))?.[1];
  assert.ok(tex, prefix);
  return formulaHelp(tex, '2024-summer-b-' + number);
}

test('90624 uses its own loop readings and distinguishes the magnitude difference from complex subtraction', () => {
  const help = regular24Help(3, 'Z_{LT}=');
  const magnitudeDiff = (236.178608 - 235.046374) / 15.919349;
  assert.ok(help.includes(magnitudeDiff.toFixed(6)));
  assert.ok(help.includes((2*Math.hypot(.035,.01)).toFixed(6)));
  assert.doesNotMatch(help, /97162/);
});

test('90624 computes loss hours with squares and keeps full precision in the annual cost', () => {
  const loads = [[550,6],[2200,10],[1460,2],[1020,6]];
  const hours = power => 365*loads.reduce((sum,[p,h])=>sum+h*(p/2200)**power,0);
  const time = regular24Help(5, 'T_');
  assert.ok(time.includes(hours(1).toFixed(2)));
  assert.ok(time.includes(hours(2).toFixed(3)));
  const amps = 2200/(Math.sqrt(3)*7.2*.94);
  const loss = 3*amps**2*hours(2)*.6/37;
  const cost = regular24Help(5,'C(A)');
  assert.ok(cost.includes(loss.toFixed(0)));
  assert.ok(regular24Help(5,'A=').includes(Math.sqrt(loss/150).toFixed(2)));
  assert.ok(150*240+loss/240 < 150*185+loss/185);
});

test('90624 shows the two symmetric light pairs beside the angle calculation', () => {
  const angles=regular24Help(9,'\\alpha_1=');
  assert.match(angles,/<svg role="img" aria-label=/);
  assert.match(angles,/7\.5 m/);
  assert.doesNotMatch(regular24Help(9,'P_1='),/מבט מהצד/);
});

test('97162 Summer A keeps the motor contribution when halving the fault current',()=>{
  const E=1.1*3.6/Math.sqrt(3), R=.10276, X=.358069;
  const J=5.5*.8/(Math.sqrt(3)*3.6*.9*.75);
  const total=x=>Math.hypot(E*R/(R*R+x*x),E*x/(R*R+x*x)+J);
  const questions=JSON.parse(readFileSync(new URL('../content/exams/2024/summer-a-reform.json',import.meta.url)));
  const formulas=[...questions[6].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  const proof=formulaHelp(formulas.at(-1)[1],'2024-summer-a-reform-7');
  const added=Number(proof.match(/=(0\.\d+)\\,\\Omega/)[1]);
  assert.ok(Math.abs(total(X+added)-total(X)/2)<0.00001);
  assert.ok(proof.includes((1000*added/(2*Math.PI*50)).toFixed(3)));
});

const regularA24 = JSON.parse(readFileSync(new URL('../content/exams/2024/summer-a.json', import.meta.url)));
function regularA24Help(number, index) {
  const rows = [...regularA24[number-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  return formulaHelp(rows[index][1].replaceAll('&amp;', '&'), '2024-summer-a-'+number);
}

test('Summer A 90624 uses charging energy alone for revenue in the formula, calculator and explanation', () => {
  const hours = [6,4,4.5,1.5,2,6];
  const energy = percentages => 286.72 * hours.reduce((sum,t,i)=>sum+t*percentages[i],0)/100;
  const total = energy([15,130,100,40,140,20]);
  const ev = energy([5,120,85,25,125,10]);
  const section = regularA24[3].solution.split('לרווח סופרים')[1];
  assert.ok(regularA24Help(4,8).includes(total.toFixed(3)));
  assert.ok(regularA24Help(4,23).includes(ev.toFixed(3)));
  assert.match(section,/W_\{EV\}=/);
  assert.ok(section.includes(ev.toLocaleString('en-US')+' kWh'));
  assert.ok(!section.includes(total.toLocaleString('en-US')+' kWh'));
  assert.ok(section.includes(Math.round(ev*.5*.03*365*5).toLocaleString('en-US')));
});

test('Summer A 90624 explains the extra grid voltage and measures the lighting angle from vertical', () => {
  assert.ok(regularA24Help(7,9).includes('Z_p(1/Z_G+1/Z_M)=1'));
  assert.ok(regularA24Help(7,10).includes('7.2/0.4'));
  const angle = regularA24Help(9,6);
  assert.match(angle,/<svg role="img" aria-label=/);
  assert.ok(angle.includes((Math.atan(Math.hypot(3.5,2.5)/3.8)*180/Math.PI).toFixed(2)));
});

const spring24B = JSON.parse(readFileSync(new URL('../content/exams/2024/spring-b.json', import.meta.url)));
function spring24BHelp(number, index) {
  const rows = [...spring24B[number-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  return formulaHelp(rows[index][1].replaceAll('&amp;', '&'), '2024-spring-b-'+number);
}

test('Spring B 90624 starts with the measured impedances and keeps the conjugate shortcut optional', () => {
  const s=spring24B[4].solution;
  const first=s.indexOf('מוצאים כל עכבה לפי חוק אוהם');
  const shortcut=s.indexOf('<summary>דרך נוספת בעזרת ההספק הצמוד');
  assert.ok(first>=0 && shortcut>first);
  const y=[[.92376,18.195],[.56327,32.860],[1.35847,41.410]];
  const component=f=>y.reduce((sum,[z,angle])=>sum+f(angle*Math.PI/180)/z,0);
  const re=component(Math.cos), im=-component(Math.sin);
  assert.ok(s.slice(first,shortcut).includes(re.toFixed(5)+' − '+(-im).toFixed(5)+'i'));
  assert.equal((135.9311/Math.hypot(re,im)).toFixed(2),'38.24');
  assert.match(spring24BHelp(5,8),/חוק אוהם/);
  assert.match(spring24BHelp(5,12),/הספק/);
});

test('Spring B 90624 distinguishes the pole and cabinet limits and shows the inscribed triangle', () => {
  const triangle=spring24BHelp(9,3);
  assert.match(triangle,/<svg role="img" aria-label=/);
  assert.ok(triangle.includes(Math.sqrt(100**2-50**2).toFixed(2)));
  const pole=spring24BHelp(9,17), cabinet=spring24BHelp(9,19);
  assert.match(pole,/תקנה 49/);
  assert.match(cabinet,/תקנה 39\(ג\)/);
  assert.equal(pole,spring24BHelp(9,18));
  assert.equal(cabinet,spring24BHelp(9,20));
});

test('Spring B 90624 explains opposite-end distances and both possible phase references', () => {
  const split=spring24BHelp(3,8);
  assert.ok(split.includes('210I_B+155I_{CF}+80I_D'));
  const current=spring24BHelp(8,38);
  for (const shift of [-120,0]) {
    const beta=(15+shift-61.0744)*Math.PI/180;
    const amps=Math.SQRT2*6.27285*(Math.sin(216*Math.PI/180+beta)-Math.sin(beta)*Math.exp(-12/5.76009));
    assert.ok(current.includes(amps.toFixed(2)));
  }
});

const spring24A = JSON.parse(readFileSync(new URL('../content/exams/2024/spring-a.json', import.meta.url)));
function spring24AHelp(number,index) {
  const rows=[...spring24A[number-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  return formulaHelp(rows[index][1].replaceAll('&amp;', '&'), '2024-spring-a-'+number);
}

test('Spring A 90624 uses the pre-break current and phase angles before taking the reciprocal',()=>{
  const s=spring24A[4].solution;
  const v=400/Math.sqrt(3), i=8300/(v*.89), angle=Math.acos(.89);
  const z=v/i, y=1/z;
  for (const value of [i.toFixed(5),z.toFixed(5),(angle*180/Math.PI).toFixed(5),
    (y*Math.cos(angle)).toFixed(6),(-y*Math.sin(angle)).toFixed(8)]) assert.ok(s.includes(value),value);
  assert.ok(s.includes(String.raw`\frac{\underline V_3}{\underline I_3}`));
  assert.match(spring24AHelp(5,23),/צמוד מרוכב/);
  assert.match(spring24AHelp(5,26),/Y_3\+2Y_C/);
  assert.notEqual(spring24AHelp(5,36),spring24AHelp(5,39));
});

test('Spring A 90624 keeps the station branch and the total earth fault current distinct',()=>{
  const v=33000/Math.sqrt(3),limit=45e6/(2*3*v);
  const x=.12*33**2/45,ic=3*2*Math.PI*50*14.58e-6*v;
  assert.ok(spring24AHelp(6,33).includes(Math.sqrt((v/limit)**2-x*x).toFixed(3)));
  assert.ok(spring24AHelp(6,42).includes((v/Math.sqrt(limit**2-ic**2)).toFixed(2)));
  assert.match(spring24AHelp(7,46),/טבלאות 2–4/);
  assert.notEqual(spring24AHelp(7,67),spring24AHelp(7,69));
});

test('Spring A 90624 derives horizontal illuminance and keeps unknown return impedances',()=>{
  const near=7500*15/(15**2+17.5**2)**1.5;
  const far=7500*15/(15**2+17.5**2+40**2)**1.5;
  assert.match(spring24AHelp(9,1),/<svg [^>]*role="img" aria-label=/);
  assert.ok(spring24AHelp(9,5).includes((2*near+4*far).toFixed(2)));
  assert.match(spring24AHelp(9,17),/R_B\+Z_s/);
  assert.match(spring24AHelp(9,20),/חלופה/);
});

const summer23B = JSON.parse(readFileSync(new URL('../content/exams/2023/summer-b.json',import.meta.url)));
function summer23BHelp(number,index) {
  const rows=[...summer23B[number-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  return formulaHelp(rows[index][1].replaceAll('&amp;', '&'), '2023-summer-b-'+number);
}

test('Summer B 2023 derives the conjugate shortcut from the phase reference and Ohm’s law',()=>{
  const s=summer23B[3].solution;
  const u=400/Math.sqrt(3), i=u/Math.hypot(2,2), p=u*i*Math.cos(Math.PI/4)/1000;
  const start=s.indexOf(i.toFixed(5)), product=s.indexOf(String.raw`\underline U_1\underline I_1^*`,start);
  assert.ok(start>0 && product>start && s.indexOf('מאיפה מגיע המתח בריבוע',product)>product);
  assert.ok(s.slice(product).includes(p.toFixed(5)+'+'+p.toFixed(5)+'i'));
  assert.match(summer23BHelp(4,7),/חוק אוהם/);
  assert.match(summer23BHelp(4,12),/2.4\+16i/);
  const left=Math.hypot(.085197+.488998,2.129925-3.259984);
  assert.ok(summer23BHelp(4,20).includes(((.085197+.488998)/left).toFixed(3)));
});

test('Summer B 2023 explains opposite ring distances, the two source models and both sides of the resistor',()=>{
  const fromA=([325,560,280,854].reduce((s,p,k)=>s+p*[4.35,1.85,1.05,.20][k],0))/4.90;
  assert.ok(summer23BHelp(3,6).includes(fromA.toFixed(4)));
  assert.match(summer23BHelp(3,2),/<svg [^>]*role="img"/);
  assert.match(summer23BHelp(1,34),/מקור משותף/);
  assert.match(summer23BHelp(1,38),/עצמאיים/);
  assert.equal(summer23BHelp(5,1),summer23BHelp(5,6));
  const i=.5*20e6/(Math.sqrt(3)*15000);
  const r=15000/(Math.sqrt(3)*100**2*i);
  assert.ok(summer23BHelp(5,14).includes(r.toFixed(5)));
  assert.ok(summer23BHelp(5,17).includes((r*100**2).toFixed(1)));
});

test('Summer B 2023 separates fuse and breaker cases and checks the half-cycle current and lighting geometry',()=>{
  for(const [row,k] of [[15,.5],[17,.6],[27,.7]])
    assert.ok(summer23BHelp(6,row).includes((6*253*.91*k).toFixed(row===17?3:2)));
  assert.match(summer23BHelp(6,23),/לדוגמה בלבד/);
  const delta=(90-89.535529)*Math.PI/180;
  const current=-Math.SQRT2*59.74553*Math.sin(delta)*(1+Math.exp(-.01/.392649));
  assert.ok(summer23BHelp(7,44).includes(current.toFixed(5)));
  const L=20.19501975, E=d=>900000/(100+d*d)**2;
  assert.ok(Math.abs(2*E(L/2)+E(1.5*L)-45)<1e-6);
  assert.ok(summer23BHelp(8,17).includes((E(7.5)+2*E(Math.hypot(7.5,L))).toFixed(2)));
  assert.match(summer23BHelp(8,12),/<svg [^>]*role="img"/);
});

const summer23A = JSON.parse(readFileSync(new URL('../content/exams/2023/summer-a.json',import.meta.url)));
function summer23AHelp(number,index) {
  const rows=[...summer23A[number-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  return formulaHelp(rows[index][1].replaceAll('&amp;', '&'), '2023-summer-a-'+number);
}

test('Summer A 2023 averages the train loss over the section before reporting energy',()=>{
  const length=30/4, hours=2*30/30, current=4*200/5;
  const area=current**2*.02*length**2/2;
  const kWh=2*area/length*hours/1000;
  assert.equal(kWh,7.68);
  assert.ok(summer23AHelp(2,16).includes((64*kWh).toFixed(2)));
  assert.ok(!summer23A[1].solution.includes('45.61'));
  assert.match(summer23AHelp(2,9),/A\/L/);
  assert.match(summer23AHelp(2,9),/<svg [^>]*role="img"/);
  assert.ok(summer23AHelp(2,8).includes(String(kWh)));
  assert.ok(summer23A[1].solution.includes(kWh+' kWh</bdi>'));
  assert.ok(!summer23A[1].solution.includes('57.6 kWh</bdi>'));
  assert.ok(summer23AHelp(2,17).includes(((41920+64*kWh)/1000).toFixed(2)));
});

test('Summer A 2023 derives neutral displacement and checks compensation and grouping assumptions',()=>{
  assert.match(summer23AHelp(4,12),/I_1\+I_2\+I_3=0/);
  assert.match(summer23AHelp(4,24),/צמוד/);
  const c=(40*.008+65*.2)*1e-6, leq=1/(3*(100*Math.PI)**2*c);
  assert.ok(summer23AHelp(5,25).includes((1/(1/leq-1/.5)).toFixed(5)));
  // The two layouts belong to separate named blocks. Keep testing the
  // derivations even if the preceding load table gets more teaching steps.
  const row=(group,offset=0)=>{
    const answer=summer23A[5].solution;
    const pos=answer.indexOf('data-demand-eq="'+group+'"');
    assert.ok(pos>=0);
    return summer23AHelp(6,(answer.slice(0,pos).match(/<div class="tex-block">/g)||[]).length+offset);
  };
  assert.equal(row('closedMin'),row('minBase'));
  for(const [group,k] of [['closedMin',.70],['min',.79]])
    assert.ok(row(group,1).includes((500/(3*.95*k)).toFixed(2)));
});

test('Summer A 2023 distinguishes pole voltage from line magnitude difference and checks street geometry',()=>{
  const html=summer23A[6].solution.split('data-transformer-drops>')[1];
  const [main]=html.split('<details class="worked-check">');
  const eqs=[...main.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.match(eqs[0],/P\\cdot R_\{TR\}\+Q\\cdot X_\{TR\}/);
  assert.match(eqs[0],/\\sqrt3\\cdot I/);
  assert.doesNotMatch(main,/7\.8-6\.8|u_\{k1|1\.39\\ /);
  const sn=2500e3, u=400, s=.6*sn, p=s*.93, q=s*Math.sin(Math.acos(.93));
  const reactance=[7.8,6.8].map(uk=>uk*u**2/(100*sn));
  const drops=reactance.map(x=>(p*0+q*x)/u);
  const normalize=t=>t.replaceAll('\\,','').replace(/\\textcolor\{#\w+\}/g,'').replace(/[{} ]/g,'');
  const lines=eqs.map(normalize);
  for(const [i,x] of reactance.entries()){
    const index=lines.findIndex(t=>t.includes(p+'\\cdot0')&&t.includes(q.toFixed(2)+'\\cdot'+x.toFixed(6)));
    assert.ok(index>0 && lines[index].endsWith('400'));
    assert.ok(lines[index-1].includes('P\\cdotR')&&lines[index-1].includes('Q\\cdotX'));
    assert.ok(lines[index+1].includes(drops[i].toFixed(6)));
  }
  const proofFor=needle=>{
    const row=[...summer23A[6].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].findIndex(m=>m[1].includes(needle));
    assert.ok(row>=0);
    return summer23AHelp(7,row);
  };
  assert.ok(proofFor('6.88-6.00').includes((drops[0]-drops[1]).toFixed(2)));
  assert.ok(proofFor('U_{\\rm pole}').includes((s/(Math.sqrt(3)*u)*(reactance[0]-reactance[1])).toFixed(2)));
  const h=8, half=Math.sqrt((2*5500*h/25)**(2/3)-h*h);
  const help=summer23AHelp(8,7);
  assert.match(help,/<svg [^>]*role="img"/);
  assert.ok(help.includes((2*half).toFixed(2)));
  assert.ok(summer23AHelp(8,10).includes(Math.hypot(half,4).toFixed(4)));
});

test('Summer A 2023 links every displayed row and keeps the derivations specific to this sitting',()=>{
  const explanations=new Set();
  for(const {number,solution} of summer23A) {
    const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
    for(const [,tex] of rows) {
      const help=formulaHelp(tex.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'),'2023-summer-a-'+number);
      assert.ok(help,'Missing explanation in question '+number+' for '+tex);
      explanations.add(help);
    }
  }
  assert.equal(explanations.size,151);
});

test('Summer A 2023 checks transformer fault current, capacitor rating and feeder losses before rounding',()=>{
  const rt=8600*400**2/1250000**2;
  const z=Math.hypot(rt,400**2/125e6+Math.sqrt((.062*400**2/1250000)**2-rt**2));
  const ik=1.1*400/(Math.sqrt(3)*z*1000);
  assert.ok(summer23A[0].solution.includes(ik.toFixed(3)+' kA'));
  const qc=[[250,.85],[160,.9],[120,.83],[135,.8]].reduce((q,[s,pf])=>
    q+s*(Math.sqrt(1-pf**2)-pf*Math.tan(Math.acos(.94))),0)*(480/400)**2;
  assert.ok(summer23A[0].solution.includes(qc.toFixed(2)+' kvar'));
  let re=0,im=0,loss=0;
  for(const [length,area,current,pf,sign] of [
    [10,10,3300/(230*.9),.9,-1],[35,16,25,.65,1],[25,35,9200/230,1,0],[15,50,36,.82,-1]
  ]) {
    re+=current*pf;
    im+=sign*current*Math.sqrt(1-pf**2);
    loss+=2*length/(58*area)*(re**2+im**2);
  }
  assert.ok(summer23A[2].solution.includes(loss.toFixed(2)));
});

const spring23B = JSON.parse(readFileSync(new URL('../content/exams/2023/spring-b.json',import.meta.url)));
function spring23Rows(n) {
  return [...spring23B[n-1].solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
    .map(([,tex])=>tex.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'));
}
test('Spring B 2023 links every line to the correct context, including both zero CT readings',()=>{
  const unique=new Set();
  for (const {number} of spring23B) {
    for (const line of spring23Rows(number)) {
      const help=formulaHelp(line,'2023-spring-b-'+number);
      assert.ok(help,line);
      unique.add(help);
      for (const svg of help.match(/<svg [^>]*>/g) || []) assert.match(svg,/role="img" aria-label="[^"]+"/);
    }
  }
  assert.equal(unique.size,91);
  assert.match(formulaHelp(raw`I_\Sigma=I_R=0\ \mathrm A`,'2023-spring-b-6'),/מצב תקין עם נגד/);
  assert.match(formulaHelp(raw`I_\Sigma=I_L=0\ \mathrm A`,'2023-spring-b-6'),/מצב תקין עם סליל/);
  assert.equal(formulaHelp(raw`I_\Sigma=I_L=0\ \mathrm A`,'2023-spring-a-6'),'');
  const rows=spring23Rows(4);
  assert.match(formulaHelp(rows.find(t=>t.startsWith('Q\\approx')),'2023-spring-b-4'),/הענף השלישי/);
  assert.match(formulaHelp(rows.find(t=>t.includes('45.619')),'2023-spring-b-4'),/בפיתגורס/);
  assert.match(formulaHelp(rows.find(t=>t.includes('I_1-I_2')),'2023-spring-b-4'),/צומת המשולש/);
  assert.ok(rows.findIndex(t=>t.startsWith('I_k='))<rows.findIndex(t=>t.includes('Z_1^*')));
});

test('Spring B 2023 derives transformer impedance and unbalanced delta line current from phase currents',()=>{
  const E=400/Math.sqrt(3), In=1250000/(Math.sqrt(3)*400), base=1000*E/In;
  assert.equal(base.toFixed(3),'128.000');
  assert.ok(spring23B[2].solution.includes(In.toFixed(2)));
  let P=0,Q=0;
  const I=[[2.8,1.2,0],[2.6,.7,-120],[5.4,-1.3,120]].map(([r,x,deg])=>{
    const a=deg*Math.PI/180, u=E*Math.cos(a), v=E*Math.sin(a), z2=r*r+x*x;
    const re=(u*r+v*x)/z2, im=(v*r-u*x)/z2;
    P+=(u*re+v*im)/1000;
    Q+=(v*re-u*im)/1000;
    assert.ok(spring23B[3].solution.includes(Math.hypot(re,im).toFixed(3)));
    return [re,im];
  });
  const line=Math.hypot(I[0][0]-I[1][0],I[0][1]-I[1][1])/(22000/E);
  for (const value of [P,Q,P/Math.hypot(P,Q),line]) assert.ok(spring23B[3].solution.includes(value.toFixed(3)));
  assert.equal(line.toFixed(3),'1.406');
});

test('Spring B 2023 checks cable limits, thermal area, ring, neutral current, loop and point lighting',()=>{
  const has=(n,v,d)=>assert.ok(spring23B[n-1].solution.includes(v.toFixed(d)),n+' missing '+v.toFixed(d));
  has(1,1.45*2*326*.91*.75,2);
  has(1,1.3*400,0);
  const fault=1.1*400/Math.sqrt(3)/Math.hypot(.028,.006);
  has(2,fault*Math.sqrt(3)/176,2);
  const loads=[[566,.5],[395,.78],[465,-.8],[1100,.6]].map(([p,pf])=>[p,Math.sign(pf)*p*Math.tan(Math.acos(Math.abs(pf)))]);
  const moment=[0,1].map(k=>{
    const oa=loads.reduce((sum,s,i)=>sum+s[k]*[660,305,245,200][i]/745,0);
    const od=loads.reduce((sum,s)=>sum+s[k],0)-oa;
    return 200*od+45*(od-loads[3][k]);
  });
  has(5,moment[0]/(58*(6.6*198-.00012*moment[1])),4);
  has(5,(moment[0]/232+.00012*moment[1])/6.6,2);
  const u=24000/Math.sqrt(3), omega=100*Math.PI, ic=3*omega*10.05e-6*u;
  has(6,Math.hypot(u/35,ic),2);
  has(6,ic-u/(omega*.4),2);
  has(7,400/Math.sqrt(3)/Math.hypot(.544,.203),2);
  const flux=163*150/1000, h=Math.sqrt(275*flux/112);
  const lux=(x,i)=>i*flux*Math.cos(Math.atan(Math.hypot(x,7.5)/h))**3/h**2;
  has(8,4*lux(17.5,270),5);
  has(8,2*(lux(0,300)+lux(35,100)),2);
  has(8,150*50/(4*lux(17.5,270)),2);
});

const spring23A=JSON.parse(readFileSync(new URL('../content/exams/2023/spring-a.json',import.meta.url)));
test('each 2023 equation has a derivation in its own question, including repeated substitutions',()=>{
  for (const [name,total,distinct] of [['summer-b',265,115],['summer-a',379,151],['spring-b',195,91],['spring-a',265,108]]) {
    const questions=JSON.parse(readFileSync(new URL('../content/exams/2023/'+name+'.json',import.meta.url)));
    const proofs=new Set();
    let count=0;
    for (const {number,solution} of questions) {
      const id='2023-'+name+'-'+number;
      for (const [,line] of solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)) {
        const tex=line.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
        const proof=formulaHelp(tex,id);
        assert.ok(proof,id+' '+tex);
        proofs.add(proof);
        count++;
      }
    }
    assert.equal(count,total,name);
    assert.equal(proofs.size,distinct,name);
    for (const proof of proofs) {
      for (const svg of proof.match(/<svg [^>]*>/g) || []) assert.match(svg,/role="img" aria-label="[^"]+"/);
    }
  }
});

test('2023 substitutes percentages over 100 and uses the printed sharing formula',()=>{
  const spring=spring23A[2].solution;
  const summer=JSON.parse(readFileSync(new URL('../content/exams/2023/summer-a.json',import.meta.url)))[0].solution;
  for (const [solution,id] of [[spring,'2023-spring-a-3'],[summer,'2023-summer-a-1']]) {
    for (const [,line] of solution.matchAll(/class="tex-block">([^<]+)</g)) {
      assert.doesNotMatch(line+formulaHelp(line,id),/\b0\.0(?:8|85|62)(?!\d)/,line);
    }
  }
  assert.ok(spring.includes(String.raw`S_1=\frac{S_T}{\dfrac{160}{8}+\dfrac{160}{8.5}}\cdot\frac{160}{8}`));
  assert.ok(summer.includes('0.007936') && summer.includes('7.936'));
});

test('Spring A 2023 distinguishes both transformer sides and preserves the phase-current derivation',()=>{
  const id='2023-spring-a-3';
  const a='X_{G}=0.18\\ \\Omega', b='X_{G,B}=128\\ \\Omega';
  assert.match(formulaHelp(a,id),/0\.18/);
  assert.match(formulaHelp(b,id),/128/);
  assert.equal(formulaHelp(b,'2023-spring-b-3'),'');
  const s=spring23A[2].solution;
  assert.ok(s.indexOf('I_n=\\frac')>=0 && s.indexOf('I_n=\\frac')<s.indexOf(a));
  const phase=15/Math.sqrt(3), x=(pct,mva)=>pct*phase/(mva/(Math.sqrt(3)*15));
  const g=x(.08,100), t1=x(.08,160), t2=x(.085,160);
  const ia=phase*(1/g+1/(g+t1+t2));
  const ib=phase*(15/400)*(1/(g+t1)+1/(g+t2));
  for (const v of [(1.1*ia).toFixed(5),(1.1*ib).toFixed(6),(1.1*2*Math.SQRT2*ia).toFixed(3)]) assert.ok(s.includes(v),v);
  for (const v of [ia.toFixed(5),ib.toFixed(6)]) assert.ok(!s.includes(v),v);
});

test('Spring A 2023 Q3 applies the voltage factor in each path, including substitutions and help',()=>{
  const solution=spring23A[2].solution;
  const id='2023-spring-a-3';
  const [final,a,b,peak]=solution.split('class="worked-part"');
  assert.match(final,/76\.04\s*kA.*2\.414\s*kA.*215\.1\s*kA/);
  for(const [part,volts,ohms] of [[a,15,[.18,.41203125]],[b,400,[208,213]]]){
    const lines=[...part.matchAll(/class="tex-block">([^<]+)/g)].map(m=>m[1].replaceAll('&amp;','&'));
    const branches=lines.filter(line=>/^I_\{[12][AB]\}=/.test(line));
    assert.equal(branches.length,2);
    for(const [i,line] of branches.entries()){
      assert.ok(line.includes(String.raw`\frac{1.1\cdot`+volts+'}'),line);
      assert.ok(formulaHelp(line,id).includes('1.1'),line);
      assert.ok(part.includes((1.1*volts/Math.sqrt(3)/ohms[i]).toFixed(6)));
    }
    const combined=lines.filter(line=>line.startsWith(String.raw`\begin{aligned}I_`));
    assert.equal(combined.length,2);
    for(const line of combined)assert.equal(line.split('1.1').length-1,2,line);
    assert.equal(part.split('1.1 × '+volts+' ÷').length-1,volts===15?2:4);
  }
  assert.doesNotMatch(peak,/1\.1\s*(?:×|\\cdot)/);
  assert.match(peak,/76\.04406.*215\.085/);
});

test('Spring A 2023 separates the requested pre-break approximation from recalculated star displacement',()=>{
  const s=spring23A[3].solution, e=400/Math.sqrt(3);
  let a=0,b=0,g=1/3,h=0,p=0,q=0;
  for (const [r,x,angle] of [[8,5,0],[15,10,-120],[14,-3,120]]) {
    const d=r*r+x*x, u=e*Math.cos(angle*Math.PI/180), v=e*Math.sin(angle*Math.PI/180);
    const real=(u*r+v*x)/d, imag=(v*r-u*x)/d;
    a+=real; b+=imag; g+=r/d; h-=x/d;
    p+=(u*real+v*imag)/1000; q+=(v*real-u*imag)/1000;
  }
  const voltage=(re,im)=>Math.hypot(-e/2-re,200-im);
  const approx=voltage(3*a,3*b), exact=voltage((a*g+b*h)/(g*g+h*h),(b*g-a*h)/(g*g+h*h));
  for (const v of [p,q,approx,exact]) assert.ok(s.includes(v.toFixed(5)),String(v));
  assert.ok(s.includes(approx.toFixed(1)+' V'));
});

test('Spring A 2023 checks power, ring drop, resonance, time units and lighting before rounding',()=>{
  const has=(n,v,d)=>assert.ok(spring23A[n-1].solution.includes(v.toFixed(d)),n+' missing '+v.toFixed(d));
  const tan=pf=>Math.tan(Math.acos(pf));
  const p=106/tan(.92);
  has(1,Math.hypot(p,181),2);
  has(1,Math.hypot(p,106)/(.4*Math.sqrt(3)),2);
  has(2,Math.hypot(134.52,104.52*tan(.90)+30*tan(.85))/(.4*Math.sqrt(3)),2);
  has(2,194*.84,2);
  const loads=[[77,77*tan(.5)],[15/tan(.936),15],[50,-50*tan(.89)],[47,47*tan(.85)]];
  const [mp,mq]=[0,1].map(k=>{
    const ga=loads.reduce((sum,s,i)=>sum+s[k]*[314,182,112,60][i]/344,0);
    return 30*ga+132*(ga-loads[0][k]);
  });
  const drop=area=>(1000*mp/(58*area)+.12*mq)/690;
  assert.ok(drop(16)>13.8 && drop(25)<13.8);
  has(5,drop(25),4);
  const omega=100*Math.PI, c=8.28e-6;
  has(6,1/(3*omega**2*c),6);
  has(6,Math.sqrt(3)*omega*c*24000,2);
  has(7,(115*1.5/1000)**2,3);
  assert.ok(spring23A[6].solution.includes('\\lt\\ k^2S^2'));
  assert.match(spring23A[6].solution,/30 ms.*30 s/s);
  const h=Math.sqrt(275*18.9/108);
  const lux=(x,y,i)=>18.9*i*Math.cos(Math.atan(Math.hypot(x,y)/h))**3/h**2;
  has(8,4*lux(10,5,260),1);
  has(8,2*(lux(10,0,270)+lux(10,10,260)),1);
});

const summer22B=JSON.parse(readFileSync(new URL('../content/exams/2022/summer-b.json',import.meta.url)));
const has22=(n,value,digits)=>{
  const s=summer22B[n-1].solution.replace(/<svg.*?<\/svg>/gs,'').replaceAll('\\,','');
  assert.ok(s.includes(value.toFixed(digits)),'Q'+n+' missing '+value.toFixed(digits));
};

test('Summer B 2022 links every line, including the two half-line drops, in its own context',()=>{
  const distinct=new Set();
  for (const {number,solution} of summer22B) {
    const id='2022-summer-b-'+number;
    for (const [,line] of solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)) {
      const tex=line.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
      const help=formulaHelp(tex,id);
      assert.ok(help,id+' '+tex);
      for (const svg of help.match(/<svg [^>]*>/g)||[]) assert.match(svg,/role="img" aria-label="[^"]+"/);
      distinct.add(help);
    }
  }
  assert.equal(distinct.size,137);
  const id='2022-summer-b-1';
  assert.match(formulaHelp('V_M=V_A-I_AZ_h',id),/מחצית הראשונה/);
  assert.match(formulaHelp('\\Delta V_2=I_B Z_h',id),/מחצית השנייה/);
  assert.equal(formulaHelp('\\Delta V_2=I_B Z_h','2023-summer-b-1'),'');
  const s=summer22B[2].solution;
  const order=['I_{k,g}=','U_{ph,g}=','X_g\\approx','X_g=\\frac{U_g^2}'].map(x=>s.indexOf(x));
  assert.ok(order[0]>=0 && order.slice(1).every((v,i)=>v>order[i]));
});

test('Summer B 2022 checks charging length, both loaded T drops and the receiving-end phase angle',()=>{
  const u=400000,w=100*Math.PI,c=8e-9, len=40e6/(w*c*u*u);
  const r=.12*len/2,x=.42*len/2,b=w*c*len;
  const ia=270,ja=-300*Math.sqrt(1-.9**2);
  const vm=u/Math.sqrt(3)-r*ia+x*ja,wm=-x*ia-r*ja;
  const ib=ia+b*wm,jb=ja-b*vm;
  const vb=vm-r*ib+x*jb,wb=wm-x*ib-r*jb;
  has22(1,len,5);
  has22(1,Math.hypot(ib,jb),2);
  has22(1,Math.sqrt(3)*Math.hypot(vb,wb)/1000,2);
  has22(1,Math.cos(Math.atan2(wb,vb)-Math.atan2(jb,ib)),4);
});

test('Summer B 2022 adds branch phasors and distinguishes transformer line and delta winding currents',()=>{
  const v=400/Math.sqrt(3);
  const sum=terms=>Math.hypot(...[Math.cos,Math.sin].map(f=>terms.reduce((a,[m,d])=>a+m*f(d*Math.PI/180),0)));
  has22(2,sum([[50,5],[50,-55],[v/12,-50]]),2);
  has22(2,sum([[50,125],[v/12,70]]),2);
  has22(2,sum([[50,-175],[v/12,-170],[v/4,-130]]),2);
  const ig=800/(Math.sqrt(3)*160),xg=(160/Math.sqrt(3))/ig*(400/160000)**2;
  has22(3,ig,5);
  const xt=.06*400**2/2.5e6, rp=2.4/90**2,xp=8/90**2+.11*400**2/55e6;
  const io=1.1*v/Math.hypot(rp,xg+xp+xt);
  has22(3,io/90,1);
  has22(3,io/(90*Math.sqrt(3)),1);
  const im=150*736/(Math.sqrt(3)*400*.93*.88);
  const current=(r,x)=>[v*r/(r*r+x*x),-v*x/(r*r+x*x)];
  const [a,b]=current(rp/2,xg+xp/2+xt),[d,e]=current(80/(57*70),v/(6.5*im));
  has22(3,Math.hypot(1.1*a+d,1.1*b+e)/1000,5);
  assert.ok(im>.65*250);
});

test('Summer B 2022 finds the worst ring node with signed reactive currents and includes losses once',()=>{
  const k=.4*Math.sqrt(3),tan=pf=>Math.tan(Math.acos(pf));
  const loads=[[32/k,-24/k],[50/k,-50*tan(.9)/k],[70*.707,70*Math.sqrt(1-.707**2)],[38/k,-38*tan(.83)/k]];
  const [r,j]=[0,1].map(d=>loads.reduce((a,z,i)=>a+z[d]*[245,185,130,50][i]/285,0));
  let a=r,b=j,drop=0,m=0;
  const drops=[40,60,55,80,50].map((l,i)=>{
    m+=l*(a*a+b*b);
    drop+=Math.sqrt(3)*l*(a/(57*25)-.0001*b);
    if (loads[i]) { a-=loads[i][0]; b-=loads[i][1]; }
    return drop;
  });
  assert.ok(Math.abs(drop)<1e-9);
  assert.equal(drops.indexOf(Math.max(...drops)),1);
  has22(4,drops[1],2);
  has22(4,3*m/(57*25*1000),3);
  has22(4,k*(50+r-a)+3*m/(57*25*1000),4);
  has22(4,-k*(j-b)+3*.0001*m/1000,4);
});

test('Summer B 2022 checks lighting interpolation, tap margin, series compensation and protection examples',()=>{
  const index=(2*25+40)/(6*(7-.2-.8)),eff=(60+(index-2)*6)/100;
  const flux=600*25*40/(45*.8*eff);
  has22(5,flux/106,2);
  has22(5,11250/(Math.sqrt(3)*400*.92),2);
  const sin=Math.sqrt(1-.85**2),In=630000/(400*Math.sqrt(3)),r=5460/(3*In**2);
  const x=Math.sqrt((16/Math.sqrt(3)/In)**2-r**2);
  const dt=500000/400*(r*.85+x*sin),dl=Math.sqrt(3)*100*(3.51*.85+4.5*sin);
  const secondary=t=>400*(24000-dl)/(22000*(1+t))-dt;
  has22(6,secondary(.05),2);
  has22(6,secondary(.025),2);
  assert.ok(secondary(.05)<400 && secondary(.025)>400);
  has22(6,dl/(2*Math.sqrt(3)*100*sin),4);
  has22(7,.75*(4*.85*30000/.88+20000)/(Math.sqrt(3)*400*.85),2);
  has22(7,96*.95*.77,3);
  has22(7,236*.95*.75,2);
  has22(7,286*.95*.75,3);
  has22(8,230/900,4);
  has22(8,(230/900)/.03,1);
  assert.match(formulaHelp('I_\\Delta=\\lvert I_L-I_N\\rvert','2022-summer-b-8'),/זרם הגוף/);
  assert.match(formulaHelp('I_\\Delta=\\lvert I_L-I_N\\rvert=\\lvert I_f-I_f\\rvert=0','2022-summer-b-8'),/קצר טהור/);
});

const summer22A=JSON.parse(readFileSync(new URL('../content/exams/2022/summer-a.json',import.meta.url)));
function has22A(n,value,digits) {
  const expected=value.toFixed(digits);
  assert.ok(summer22A[n-1].solution.includes(expected),'Q'+n+' missing '+expected);
}

test('Summer A 2022 covers raw comparisons, keeps the theory answer plain and isolates each stage',()=>{
  const distinct=new Set();
  let total=0;
  for (const {number,solution} of summer22A) {
    const id='2022-summer-a-'+number;
    for (const [,line] of solution.matchAll(/<div class="tex-block">([\s\S]*?)<\/div>/g)) {
      assert.doesNotMatch(line,/</);
      const tex=line.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
      const proof=formulaHelp(tex,id);
      assert.ok(proof,id+' '+tex);
      for (const svg of proof.match(/<svg [^>]*>/g)||[]) assert.match(svg,/role="img" aria-label="[^"]+"/);
      distinct.add(proof);
      total++;
    }
  }
  assert.equal(total,232);
  assert.equal(distinct.size,130);
  const theory=summer22A[3].solution;
  assert.equal(readingFormulas(theory,'2022-summer-a-4'),theory);
  const line='4\\times20=80<81.74\\ \\mathrm{kvar}';
  assert.match(formulaHelp(line,'2022-summer-a-6'),/לפחות חמש/);
  assert.equal(formulaHelp(line,'2022-summer-b-6'),'');
  for (const [stage,resistance] of [[20,180],[15,240]]) {
    const help=formulaHelp('t_{50,'+stage+'}\\approx57.92\\ \\mathrm s','2022-summer-a-6');
    assert.ok(help.includes(resistance+'\\cdot'),stage);
  }
});

test('Summer A 2022 checks the three light contributions and the two-feed phasor at C',()=>{
  const h=Math.sqrt(250*21/94),lux=(i,d)=>21*i*(h/Math.hypot(h,d))**3/h**2;
  has22A(1,h,5);
  has22A(1,2*lux(550,Math.hypot(15,6))+lux(310,6),1);
  const root=Math.sqrt(3),r=1/(34*50),x=.3/1000;
  const loads=[65,60000/(root*400*.85),50000/(root*400),80];
  const pf=[.707,.85,.65,.9],dist=[280,200,140,90];
  const real=loads.map((i,n)=>i*pf[n]);
  const imag=loads.map((i,n)=>(n===2?1:-1)*i*Math.sin(Math.acos(pf[n])));
  const share=v=>v.reduce((sum,i,n)=>sum+i*dist[n]/350,0);
  const k=4/(root*350*(r*r+x*x));
  const re=share(real)-k*r,im=share(imag)+k*x;
  const a=150*re-80*real[0],b=150*im-80*imag[0];
  has22A(2,Math.hypot(400-root*(r*a-x*b),root*(r*b+x*a)),2);
});

test('2022 transformer solutions start from the February booklet, page 12',()=>{
  const z=raw`Z_{TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`;
  const x=raw`X_{TR}=\sqrt{Z_{TR}^2-R_{TR}^2}`;
  for(const [paper,n,uk,u,sn] of [
    ['spring-a',5,8.8,6900,6000000],['spring-b',7,8.8,3600,6000000],
    ['summer-a',3,4.4,400,400],['summer-a',7,6,400,800000],
    ['summer-b',3,11,36000,55000000],['summer-b',6,4,400,630000]
  ]){
    const id='2022-'+paper+'-'+n;
    const source=JSON.parse(readFileSync(new URL('../content/exams/2022/'+paper+'.json',import.meta.url)))[n-1].solution;
    const index=source.indexOf(z);
    assert.ok(index>=0 && source.indexOf(x)>index,id);
    const sub=source.slice(index,source.indexOf(x)).replaceAll('\\,','').replaceAll('6\\cdot10^6','6000000').replaceAll('55\\cdot10^6','55000000');
    assert.ok(sub.includes('{'+uk+'\\cdot'+u+'^2}{100\\cdot'+sn+'}'),id);
    const proof=formulaHelp(z,id);
    assert.match(proof,/פברואר 2026, עמ׳ 12/);
    assert.ok(proof.includes(z),id);
  }
});

test('Summer A 2022 maps the paper’s active component before combining the two impedances',()=>{
  const s=summer22A[2].solution;
  for (const sequence of [['X_s=\\frac','I_{kA}=','U_{A,\\phi}=','X_s\\simeq'],
    ['Z_{TR}=\\frac','4.4\\cdot400^2','R_{TR}=\\frac','1.2\\cdot400^2','X_{TR}=\\sqrt','Z_{TR}=R_{TR}+jX_{TR}','4.8+j16.93281']]) {
    const positions=sequence.map(t=>s.indexOf(t));
    assert.ok(positions.every((p,i)=>p>=0 && (!i || p>positions[i-1])),sequence);
  }
  assert.doesNotMatch(s,/הנוסחה המרוכזת של הנוסחאון/);
  const u=400/Math.sqrt(3),i=400000/(Math.sqrt(3)*400);
  const z=1000*.044*u/i,rt=1000*.012*u/i;
  const xs=(24/Math.sqrt(3))/(400/(Math.sqrt(3)*24));
  const ratio=1000*(.4/22)**2;
  const r=1.6*ratio+rt/2+25000/(57*150),x=(xs+2.4)*ratio+Math.sqrt(z*z-rt*rt)/2+2.5;
  const peak=Math.SQRT2*1.1*u/Math.hypot(r,x),theta=Math.PI/2-Math.atan2(x,r);
  const tau=x/(100*Math.PI*r),shock=peak*(1.7-r/x);
  has22A(3,r,5);
  has22A(3,Math.abs(peak*Math.sin(1.5*Math.PI+theta)),2);
  has22A(3,peak*Math.sin(theta)*Math.exp(-.015/tau),2);
  has22A(3,Math.sqrt(12*1300*(8/6)*15*100/(1.76*shock**2)),2);
});

test('Summer A 2022 checks coil compensation, all discharge times, protection and TT voltage',()=>{
  const w=100*Math.PI,u=24000/Math.sqrt(3),ic=3*w*.21e-6*60*u;
  has22A(5,ic,2);
  has22A(5,u/(w*(ic+10)),3);
  const tan=pf=>Math.tan(Math.acos(pf));
  const q=.8*(150*tan(.82)+100*tan(.75)+75*tan(.8));
  has22A(6,q-276*tan(.92),2);
  has22A(6,276/Math.hypot(276,q-82.5),4);
  for (const [varTotal,r] of [[20000,180000],[15000,240000],[12500,270000]]) {
    const c=varTotal/(3*w*400**2),log=Math.log(400*Math.SQRT2/50);
    has22A(6,c*1e6,2);
    has22A(6,60/(c*log)/1000,2);
    has22A(6,r*c*log,2);
    assert.ok(r*c*log<60);
  }
  const limit=1.45*5*383*.95*.75,rc=(1/57)*40*1000/(5*150);
  has22A(7,limit,2);
  assert.ok(1.3*1250<limit && limit<1.6*1250);
  has22A(7,2*rc,3);
  const min=.9*400/Math.sqrt(3)/Math.hypot(2*rc,12+2*.96);
  has22A(7,(143*150/(min*1000/5))**2,1);
  has22A(8,50*5/(400/Math.sqrt(3)-50),3);
});

const spring22B=JSON.parse(readFileSync(new URL('../content/exams/2022/spring-b.json',import.meta.url)));
function inSpring22B(number,value,places) {
  const expected=value.toFixed(places);
  assert.ok(spring22B[number-1].solution.replaceAll('−','-').includes(expected),'Q'+number+' missing '+expected);
}

test('Spring B 2022 links every displayed line in its own question, including continuation lines',()=>{
  const cards=new Set();
  let total=0;
  for (const {number,solution} of spring22B) {
    const id='2022-spring-b-'+number;
    for (const [,line] of solution.matchAll(/<div class="tex-block">([\s\S]*?)<\/div>/g)) {
      const tex=line.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
      const help=formulaHelp(tex,id);
      assert.ok(help,id+' '+tex);
      assert.doesNotMatch(help,/#(?:imp|branches|lc|conj|ring|sign|neutral|poles|light|pow)\b/);
      for (const svg of help.match(/<svg [^>]*>/g)||[]) assert.match(svg,/role="img" aria-label="[^"]+"/);
      cards.add(help);
      total++;
    }
  }
  assert.equal(total,284);
  assert.equal(cards.size,155);
  const line='\\sum (U_m-V)Y_m=0';
  assert.match(formulaHelp(line,'2022-spring-b-5'),/אחרי ניתוק האפס/);
  assert.equal(formulaHelp(line,'2022-spring-a-5'),'');
  assert.match(formulaHelp('=31.04\\,A','2022-spring-b-4'),/מחסרים היגבים/);
});

test('Spring B 2022 distinguishes fault loops, nominal load, fuse limits and cable grouping',()=>{
  const phi=Math.acos(.3/.53),tau=Math.tan(phi)/(100*Math.PI);
  const wave=Math.SQRT2*430*Math.sin(Math.PI-phi);
  const decay=Math.SQRT2*430*Math.sin(phi)*Math.exp(-.01/tau);
  inSpring22B(1,6.98*2/Math.sqrt(3),2);
  inSpring22B(1,1.1*400/(Math.sqrt(3)*28.5),2);
  inSpring22B(1,tau*1000,3);
  inSpring22B(1,wave+decay,1);
  const apt=.51*(28*8+28*9+4*10),p=apt+110;
  const q=apt*Math.tan(Math.acos(.95))+110*Math.tan(Math.acos(.9));
  const s=Math.hypot(p,q);
  inSpring22B(2,1000*s/(400*Math.sqrt(3)),2);
  inSpring22B(2,p*1.44/.925,2);
  inSpring22B(2,s*1.44,2);
  const load=630000/(400*Math.sqrt(3)),need=1600/1.45,one=426*.91;
  inSpring22B(2,load,2);
  inSpring22B(2,need,2);
  assert.ok(load<3*one*.82 && 3*one*.82<need);
  assert.ok(4*one*.77>need && 2*one<need && 3*one>need);
  for (const allowed of [3*one*.82,4*one*.77,3*one]) inSpring22B(2,allowed,2);
});

test('Spring B 2022 reflects each source to the faulted bus and tunes at 189 Hz but operates at 50 Hz',()=>{
  const root=Math.sqrt(3);
  const reactance=(u,s,uk)=>(u/root)*uk/(s/(root*u));
  const g=reactance(11500,92e6,.14);
  const fault=(u,s,uk)=>u/root/(g*(u/11500)**2+reactance(u,s,uk));
  const b=fault(720,5e6,.11);
  inSpring22B(3,1.1*fault(161000,92e6,.20),2);
  inSpring22B(3,1.1*b/1000,3);
  inSpring22B(3,b*root/155,2);
  inSpring22B(3,1.1*b*root/155,2);
  const diff=Math.tan(Math.acos(.68))-Math.tan(Math.acos(.92));
  const w=100*Math.PI,c=20000/(w*400**2),l=1/((2*Math.PI*189)**2*c);
  const xc=1/(w*c),xl=w*l,uc=400/root*xc/(xc-xl);
  inSpring22B(4,60/diff,3);
  inSpring22B(4,c*1e6,2);
  inSpring22B(4,l*1000,4);
  inSpring22B(4,uc,2);
  inSpring22B(4,100*(uc*root/400-1),2);
  inSpring22B(4,60/(1-xl/xc)/diff,2);
});

test('Spring B 2022 builds complex power from the conjugate current, then solves the floating star',()=>{
  const s=spring22B[4].solution;
  assert.ok(s.indexOf('I_1^*')>=0 && s.indexOf('I_1^*')<s.indexOf('U(U/Z)^*'));
  const u=400/Math.sqrt(3);
  let a=0,b=0,g=0,h=0,p=0,q=0;
  for (const [r,x,angle] of [[5,8,0],[10,5,-120],[20,-2,120]]) {
    const v=u*Math.cos(angle*Math.PI/180),w=u*Math.sin(angle*Math.PI/180);
    const d=r*r+x*x,re=(v*r+w*x)/d,im=(w*r-v*x)/d;
    a+=re; b+=im; g+=r/d; h-=x/d;
    p+=v*re+w*im; q+=w*re-v*im;
  }
  inSpring22B(5,Math.hypot(a,b),2);
  inSpring22B(5,p/Math.hypot(p,q),4);
  const re=(a*g+b*h)/(g*g+h*h),im=(b*g-a*h)/(g*g+h*h);
  inSpring22B(5,Math.hypot(re,im),2);
  inSpring22B(5,Math.abs(Math.atan2(im,re)*180/Math.PI),2);
});

test('Spring B 2022 checks all ring nodes and retains the sign of the capacitive load',()=>{
  const loads=[[56,.5],[25,.78],[53,-.8],[36,.6]].map(([p,pf])=>[p,p*Math.tan(Math.acos(Math.abs(pf)))*Math.sign(pf)]);
  const lengths=[42,33,40,45,20],weights=[138,105,65,20];
  const share=k=>loads.reduce((sum,z,i)=>sum+z[k]*weights[i]/180,0);
  let p=share(0),q=share(1),mp=0,mq=0;
  const drops=[],areas=[];
  lengths.forEach((l,i)=>{
    mp+=1000*p*l; mq+=1000*q*l;
    drops.push((mp/(58*25)+.0001*mq)/400);
    areas.push(mp/(58*(400*8-.0001*mq)));
    if (loads[i]) {p-=loads[i][0]; q-=loads[i][1];}
  });
  assert.ok(Math.abs(drops[4])<1e-9);
  assert.equal(areas.indexOf(Math.max(...areas)),1);
  assert.equal(drops.indexOf(Math.max(...drops)),1);
  inSpring22B(6,areas[1],4);
  inSpring22B(6,400-drops[1],4);
});

test('Spring B 2022 reverses the neutral voltage, adds road lighting and accounts for the return conductor',()=>{
  const e=3600/Math.sqrt(3),i=6e6/(Math.sqrt(3)*3600),z=e/i,x=.088*z;
  const r=Math.sqrt(z*z-x*x);
  const re=-e*r*r/(z*z)-e/2,im=e*r*x/(z*z)-1800;
  inSpring22B(7,r,7);
  inSpring22B(7,Math.hypot(re,im),1);
  inSpring22B(7,Math.atan2(im,re)*180/Math.PI,2);
  assert.doesNotMatch(spring22B[6].solution,/3,<span class="phasor">498/);
  const lux=(cd,d)=>18*cd*7/(49+d*d)**1.5;
  inSpring22B(8,2*lux(220,Math.hypot(10,4)),2);
  inSpring22B(8,lux(205,8)+2*lux(130,Math.hypot(20,8)),2);
  const distances=[0,0,0];
  for (let n=0;n<21;n++) distances[n%3]+=20*n;
  assert.deepEqual(distances,[1260,1400,1540]);
  const end=area=>{
    let v=230,w=0;
    distances.forEach((l,m)=>{
      const theta=[-120,120,0][m]*Math.PI/180-Math.acos(.92);
      // All three contribute to the neutral drop. The last phase also feeds the lamp.
      const d=(m===2?2:1)*l*150/(230*.92*34*area);
      v-=d*Math.cos(theta); w-=d*Math.sin(theta);
    });
    return Math.hypot(v,w);
  };
  inSpring22B(8,end(4),2);
  inSpring22B(8,end(6),2);
  assert.ok(end(4)<.97*230 && end(6)>.97*230);
});

const spring22A=JSON.parse(readFileSync(new URL('../content/exams/2022/spring-a.json',import.meta.url)));
function inSpring22A(number,value,places) {
  const expected=value.toFixed(places);
  assert.ok(spring22A[number-1].solution.replaceAll('−','-').includes(expected),'Q'+number+' missing '+expected);
}

test('Spring A 2022 links every displayed line in its own question, including continuation lines',()=>{
  const cards=new Set();
  let total=0;
  for (const {number,solution} of spring22A) {
    const id='2022-spring-a-'+number;
    for (const [,line] of solution.matchAll(/<div class="tex-block">([\s\S]*?)<\/div>/g)) {
      const tex=line.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
      const help=formulaHelp(tex,id);
      assert.ok(help,id+' '+tex);
      assert.doesNotMatch(help,/#(?:series|ring|earth|sum|tie|pow)\b/);
      for (const svg of help.match(/<svg [^>]*>/g)||[]) assert.match(svg,/role="img" aria-label="[^"]+"/);
      cards.add(help);
      total++;
    }
  }
  assert.equal(total,258);
  assert.equal(cards.size,136);
  const line='V_{2}=V_1-U_{12}^{new}';
  assert.match(formulaHelp(line,'2022-spring-a-1'),/נקודה הצפה/);
  assert.equal(formulaHelp(line,'2022-spring-b-1'),'');
});

test('Spring A 2022 uses earth as the voltage reference and checks the pump cable after grouping',()=>{
  const u=400/Math.sqrt(3),a=400**2/2000,b=400**2/1200;
  const k=a/(a+b);
  const v=Math.hypot(u-k*1.5*u,k*200);
  inSpring22A(1,400*k,0);
  inSpring22A(1,v,2);
  const i=18000/.85/(Math.sqrt(3)*400*.83);
  const drop=Math.sqrt(3)*i*(50/(57*16)*.83+.005*Math.sqrt(1-.83**2));
  inSpring22A(2,i,2);
  inSpring22A(2,drop,2);
  assert.ok(i<57*.65 && 57*.65<40 && 40<73*.65 && drop<8);
  assert.match(spring22A[1].solution,/תשפ״ה/);
});

test('Spring A 2022 scales capacitor nameplate power and distinguishes optimal loading from actual loading',()=>{
  const loads=[[70,.85],[50,.9],[25,.83],[70,.8]];
  const p=loads.reduce((sum,[s,pf])=>sum+s*pf,0);
  const q=loads.reduce((sum,[s,pf])=>sum+s*Math.sqrt(1-pf**2),0);
  inSpring22A(3,(q-p*Math.tan(Math.acos(.93)))*(440/400)**2,5);
  inSpring22A(3,100*p/.93/800,2);
  inSpring22A(3,800*Math.sqrt(1200/8600),2);
  inSpring22A(3,400/Math.sqrt(3)/340,3);
});

test('Spring A 2022 ring agrees from both directions including the reactive flow from G to D',()=>{
  const lengths=[36,60,40,35,40];
  const loads=[[22,88/3],[30,0],[35,-26.25],[36,48]];
  const sum=arr=>arr.reduce((a,b)=>a+b,0);
  const left=k=>sum(loads.map((z,i)=>z[k]*sum(lengths.slice(i+1))))/sum(lengths);
  let p=left(0),q=left(1),mp=0,mq=0;
  const drops=[],areas=[];
  lengths.forEach((l,i)=>{
    if(i===4) {
      inSpring22A(4,-q,5);
      inSpring22A(4,-1000*q,2);
      assert.doesNotMatch(spring22A[3].solution,/26\.98622|26986\.22/);
    }
    mp+=1000*p*l; mq+=1000*q*l;
    drops.push((mp/(58*16)+.0001*mq)/400);
    areas.push(mp/(58*(400*12-.0001*mq)));
    if(loads[i]) {p-=loads[i][0];q-=loads[i][1];}
  });
  assert.ok(Math.abs(mp)<1e-7 && Math.abs(mq)<1e-7);
  assert.equal(areas.indexOf(Math.max(...areas)),2);
  assert.equal(drops.indexOf(Math.max(...drops)),2);
  inSpring22A(4,areas[2],4);
  inSpring22A(4,400-drops[2],2);
});

test('Spring A 2022 distinguishes limiting and rounded resistances and the two capacitive projections',()=>{
  const u=6900/Math.sqrt(3),i=6e6/(Math.sqrt(3)*6900),x=.088*u/i;
  const r=Math.sqrt((u/15)**2-x*x);
  inSpring22A(5,r,4);
  inSpring22A(5,u/Math.hypot(Math.ceil(r),x),4);
  inSpring22A(5,225*r/1000,2);
  const ic=33000/Math.sqrt(3)*100*Math.PI*(45*8e-9+30*.17e-6);
  const projection=Math.sqrt(3)*ic*Math.cos(Math.PI/6);
  inSpring22A(6,ic,2);
  inSpring22A(6,projection,2);
  inSpring22A(6,2*projection,2);
});

test('Spring A 2022 keeps the common transformer in series and checks the solar compensation increment',()=>{
  const u=400/Math.sqrt(3);
  for (const paths of [1,2]) {
    const z=(a,b,l)=>160*a/30+(160*b/.63+1000*l*(.4/22)**2)/paths;
    const r=z(.02,.015,4),x=z(.14,.04,8);
    const i=u/Math.hypot(r,x),k=1.4-(r/x-.3);
    inSpring22A(7,1.1*i,3);
    inSpring22A(7,1.1*Math.SQRT2*k*i,2);
  }
  const p=870000/8760,q=550000/8760,k=Math.tan(Math.acos(.92));
  const bank=pv=>q-(p-pv)*k;
  inSpring22A(8,p/Math.hypot(p,q),4);
  inSpring22A(8,bank(0),3);
  inSpring22A(8,bank(25)-bank(0),2);
});

for (const reform of [false,true]) test((reform?'97162':'90624')+' spring A Q7 distinguishes healthy-phase, fault and residual currents and uses both VT terminals',()=>{
  const paper=reform?'spring-a-reform':'spring-a';
  const id='2025-'+paper+'-7';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)))[6];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(lines.length,40);
  const help=i=>formulaHelp(lines[i],id);
  const pages=[
    [0,22,raw`B=\frac{1}{X_C}=\omega\cdot C_0\cdot l`],
    [4,3,raw`U_{line}=\sqrt3\cdot U_{ph}`],
    [6,22,raw`I_C=\frac{U_{ph}}{X_C}`],
    [14,23,raw`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`],
    [17,22,raw`I_{Ck,\text{תקינות}}=\sqrt3\cdot I_C`],
    [21,22,raw`I_{CK}=3\cdot I_C`],
    [28,3,raw`U_{BC}=U_B-U_C\quad(\angle-90^\circ)`],
    [32,21,raw`K=\frac{U_1}{U_2}`]
  ];
  for(const [i,page,line] of pages) {
    assert.ok(lines[i].includes(line));
    assert.ok(help(i).includes('פברואר 2026, עמ׳ '+page+','));
    assert.ok(help(i).includes(line));
  }
  const air=reform?13+13+12:3+23+12, cable=reform?10+5+5:12+4+4;
  const c=(.009*air+.170*cable)*1e-6;
  assert.ok(help(0).includes(reform?'13+13+12':'3+23+12'));
  assert.ok(help(0).includes(reform?'10+5+5':'12+4+4'));
  assert.ok(help(25).includes(reform?'97162':'90624'));
  assert.ok(!help(25).includes(reform?'90624':'97162'));
  const b=2*Math.PI*50*c, iC=20000*b/Math.sqrt(3);
  assert.ok(lines[9].includes(b.toFixed(9)));
  assert.ok(lines[11].includes((1/b).toFixed(3)));
  for(const [row,value] of [[13,iC],[19,20000*b],[23,3*iC]]) {
    assert.ok(lines[row].includes(value.toFixed(8)));
    assert.ok(lines[row].includes(value.toFixed(2)));
  }
  assert.match(help(25),/איור 7 · חוק הזרמים של קירכהוף/);
  assert.ok(lines[25].includes(raw`=0\ \mathrm A`));
  if (reform) {
    assert.ok(lines[16].includes(raw`U_{CA}=U_C-U_A\quad(\angle150^\circ)`));
    assert.ok(lines[19].includes('I_{C1,f}'));
    assert.ok(lines[26].includes(lines[17]) && lines[26].includes(lines[21]));
    assert.equal((2*20000*b*Math.cos(Math.PI/6)).toFixed(2),(3*iC).toFixed(2));
    assert.ok(lines[27].includes(raw`\cos30^\circ`));
    for(const view of ['v0','v1']){
      assert.ok(solution.includes('data-view="'+view+'"'));
      assert.ok(solution.includes('data-layer="'+view+'"'));
    }
    assert.ok(lines[31].includes('U_{AN}=|U_{BC}|'));
    assert.match(help(31),/ראשוני האמצעי/);
    assert.match(help(38),/הימני מותקן המד V1/);
    assert.doesNotMatch(solution,/90624|V_A=V_\{L3\}/);
  } else {
    assert.ok(lines[26].includes('V_A=V_{L3}=V_E=V_N'));
    assert.ok(lines[27].includes(raw`=0\ \mathrm V`));
  }
  assert.ok(lines[30].includes('0-j20000'));
  assert.ok(lines[31].includes(raw`=20000\ \mathrm V`));
  assert.ok(lines[33].includes(raw`\frac{20/\sqrt3}{0.11/\sqrt3}`));
  assert.ok(lines[35].includes((20/.11).toFixed(3)));
  assert.ok(lines[38].includes((reform?'V_1':'V_2')+raw`=U_2=110\ \mathrm V`));
  assert.ok(lines[39].includes((110/Math.sqrt(3)).toFixed(2)));
  for (const view of ['normal','fault','path','sum',reform?'right':'left','middle']) {
    assert.ok(solution.includes('data-view="'+view+'"'));
    assert.ok(solution.includes('data-layer="'+view+'"'));
  }
});

for (const reform of [false,true]) test((reform?'97162':'90624')+' Spring A Q8 starts each calculation with its booklet row and checks both overload limits',()=>{
  const paper=reform?'spring-a-reform':'spring-a';
  const id='2025-'+paper+'-8';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)))[7];
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1].replaceAll('&lt;','<'));
  assert.equal(rows.length,56);
  for(const [i,page,line] of [
    [0,19,raw`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`],
    [5,19,raw`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`],
    [21,19,raw`\eta_E=\frac{\phi}{P}`],
    [26,6,raw`\Delta U_\%=\frac{\Delta U}{U}\cdot100`],
    [28,7,raw`\Delta U_\%=\Delta U_{a\%}+\Delta U_{r\%}`],
    [29,7,raw`\Delta U_{r\%}=\frac{2\cdot X_0}{10\cdot U_n^2}\sum_{1}^{n}Q_i\cdot l_i`],
    [32,7,raw`A=\frac{200\cdot\rho}{\Delta U_{a\%}\cdot U_n^2}\cdot\sum_{1}^{n}P_i\cdot l_i`],
    [43,3,raw`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`],
    [50,7,raw`\Delta U_{a\%}=\frac{200\cdot\rho}{A\cdot U_n^2}\sum_{1}^{n}P_i\cdot l_i`]
  ]){
    assert.equal(rows[i],line);
    assert.ok(formulaHelp(line,id).includes('פברואר 2026, עמ׳ '+page));
  }
  assert.equal(rows[16],rows[5]);
  assert.equal(rows[49],rows[28]);
  assert.ok(rows[31].includes(raw`\Delta U_{a\%}=\Delta U_\%-\Delta U_{r\%}`));
  assert.match(formulaHelp(rows[37],id),/9\(א\).*180/);
  assert.match(formulaHelp(rows[40],id),/70\.6.*387/);
  assert.match(formulaHelp(rows[45],id),/6\(ו\).*374/);
  assert.match(formulaHelp(rows[55],id),/34\(א\)\(1\)\(א\).*230.*231/);
  assert.equal(rows[45],raw`I_n\le10\ \mathrm A`);
  assert.ok(rows[47].includes(raw`0.87\le6\le17.4`));
  assert.ok(rows[48].includes(raw`8.70\le25.23`));
  for (const i of [12,25,37]) {
    const proof=formulaHelp(rows[i],id);
    assert.match(proof,reform?/97162/:/90624/);
    assert.doesNotMatch(proof,reform?/90624|רדיוס/:/97162|אלכסון/);
  }
  assert.match(formulaHelp(rows[25],id),reform?/חצי אלכסון/:/רדיוס/);
  if(reform){
    const storedHeight=Math.sqrt(4*5000/(2*Math.PI*80));
    const angle=Math.atan(10/storedHeight)*180/Math.PI;
    assert.ok(rows[18].includes(angle.toFixed(6)));
    assert.ok(rows[19].includes((80*Math.cos(angle*Math.PI/180)**3).toFixed(5)));
    assert.doesNotMatch(solution,/90624|רדיוס/);
  }
  const plan=solution.split('data-study-view="feed"')[1].split('</figure>')[0];
  assert.match(plan,reform?/M229 52L340 163L229 274L118 163Z/:/r="111"/);
  assert.match(plan,reform?/האלכסונים שווים/:/רדיוס/);
  assert.equal((solution.match(/data-court8/g)||[]).length,6);
  assert.equal((solution.match(/class="worked-part"/g)||[]).length,5);
});

test('90624 Spring A Q9 uses the complete polar, average and compensation formulas in order',()=>{
  const id='2025-spring-a-9';
  const {solution,original}=JSON.parse(readFileSync(new URL('../content/exams/2025/spring-a.json',import.meta.url)))[8];
  assert.deepEqual(original,[{page:10,width:1583,height:2233}]);
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(rows.length,54);
  for(const [i,page,line] of [
    [0,6,raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`],
    [9,20,raw`W_{ya}=\sum P_i\cdot t_i`],
    [13,20,raw`\tan\varphi_{AV}=\frac{W_{yr}}{W_{ya}}`],
    [22,20,raw`W_{yr}=\sum Q_i\cdot t_i`],
    [30,20,raw`P_{AV}=\frac{W_{ya}}{t}`],
    [32,16,raw`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`]
  ]){
    assert.equal(rows[i],line);
    assert.ok(formulaHelp(line,id).includes('פברואר 2026, עמ׳ '+page));
  }
  for (const [i,k] of [[14,0],[26,13],[45,9],[50,13]]) assert.equal(rows[i],rows[k]);
  assert.ok(rows[40].includes(rows[32]));
  assert.ok(rows[48].includes(rows[9]));
  assert.ok(rows[49].includes(rows[22]));
  const P=[135,230,230,135], PF=[.82,.92,.84,.86], time=[6,10,2,6];
  const Q=P.map((p,i)=>p*Math.tan(Math.acos(PF[i])));
  const daily=v=>v.reduce((s,x,i)=>s+x*time[i],0);
  const active=daily(P), reactive=daily(Q), avg=active/24, target=Math.tan(Math.acos(.92));
  const bank=avg*(reactive/active-target);
  const kWh=active-110*(16-6);
  const check=(i,x,n)=>assert.ok(rows[i].includes(x.toFixed(n)),i+' / '+x.toFixed(n));
  for(let i=0;i<4;i++){
    check(2+i,P[i]/PF[i],i===1?0:2);
    check(18+i,Q[i],6);
    check(24,Q[i]*time[i],6);
  }
  check(12,active,0);
  check(25,reactive,6);
  check(29,Math.cos(Math.atan(reactive/active)),4);
  check(31,avg,1);
  check(36,bank,6);
  check(37,active*target,6);
  check(38,reactive-active*target,6);
  check(39,bank,6);
  assert.ok(Q[1]>bank);
  check(41,Q[1]-bank,6);
  check(42,Math.cos(Math.atan((Q[1]-bank)/P[1])),4);
  check(43,230-110,0);
  check(46,110*10,0);
  check(47,kWh,0);
  check(49,reactive,6);
  check(53,Math.cos(Math.atan(reactive/kWh)),4);
  assert.equal((solution.match(/data-solar9/g)||[]).length,5);
  assert.equal((solution.match(/class="worked-part"/g)||[]).length,5);
  assert.equal((solution.match(/data-layer=/g)||[]).length,17);
  assert.match(solution,/משך החיבור אינו נתון/);
  assert.match(solution,/בסעיף ה׳ הקבלים מנותקים/);
  assert.doesNotMatch(solution,/0\.7746|19\.0445|457\.07/);
});

test('97162 Spring A Q9 uses the shared load data but only the production interval for the grid factor',()=>{
  const id='2025-spring-a-reform-9';
  const ninth=paper=>JSON.parse(readFileSync(new URL('../content/exams/2025/'+paper+'.json',import.meta.url)))[8];
  const {solution,original}=ninth('spring-a-reform');
  assert.deepEqual(original,[{page:10,width:1706,height:2223}]);
  const formulas=html=>[...html.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const rows=formulas(solution), regular=formulas(ninth('spring-a').solution);
  assert.equal(rows.length,50);
  assert.deepEqual(rows.slice(0,40),regular.slice(0,40));
  assert.deepEqual(rows.slice(40,42),regular.slice(43,45));
  for (const [i,page] of [[0,6],[9,20],[13,20],[22,20],[30,20],[32,16],[42,6],[47,6],[48,6]]) {
    assert.ok(formulaHelp(rows[i],id).includes('פברואר 2026, עמ׳ '+page));
  }
  assert.match(formulaHelp(rows[40],id),/שאלון 97162/);
  assert.match(formulaHelp(rows[42],id),/06:00–16:00/);
  assert.equal(rows[43],rows[0]);
  assert.ok(rows[44].includes(raw`|S|\cdot\cos\varphi=P`));
  assert.ok(rows[45].includes(raw`|S|=\sqrt{P^2+Q^2}`));
  const P=230-110, Q=230*Math.tan(Math.acos(.92)), S=Math.hypot(P,Q);
  const check=(i,x,n)=>assert.ok(rows[i].includes(x.toFixed(n)),i+' / '+x.toFixed(n));
  check(40,P,0);
  check(42,Q,6);
  check(46,S,6);
  check(47,P/S,4);
  check(48,Math.atan2(Q,P)*180/Math.PI,4);
  check(49,Math.cos(Math.atan2(Q,P)),4);
  assert.match(solution,/בסעיף ה׳ הקבלים מנותקים/);
  assert.match(solution,/משך החיבור אינו נתון/);
  assert.match(solution,/data-study-view="pv1"/);
  assert.match(solution,/data-study-view="grid1"/);
  assert.doesNotMatch(solution,/90624|0\.8161|3280|19\.0445|457\.07/);
  for(const row of rows) assert.doesNotMatch(formulaHelp(row,id),/90624|0\.8161|3280/);
});

test('Summer A 2025 Q1 starts with the full booklet rows and separates L–earth from L–N and three phases',()=>{
  const id='2025-summer-a-1';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[0];
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,v])=>
    v.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  assert.equal(rows.length,56);
  assert.equal(solution.match(/class="worked-part"/g).length,5);
  assert.ok(rows.every(t=>formulaHelp(t,id)));
  for (const [i,page,formula] of [
    [0,20,raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [11,11,raw`\begin{aligned}i_k&=i_p+i_a\\&=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)\\&\quad-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}\end{aligned}`],
    [12,11,raw`i_p=I_K\cdot\sqrt2\cdot\sin\!\left(\omega t\cdot\frac{360}{2\pi}+\alpha-\varphi_K\right)`],
    [13,11,raw`i_a=-\sqrt2\cdot I_K\cdot\sin(\alpha-\varphi_K)\cdot e^{-\frac{t}{\tau}}`],
    [22,3,raw`U_{line}=\sqrt3\cdot U_{ph}`],
    [24,11,raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`],
    [25,11,raw`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`],
    [27,11,raw`\tau=\frac{L}{R}=\frac{X_K}{\omega R_K}`],
    [48,11,raw`I_{k\min}=\frac{0.9\cdot U_{ph}}{Z_L+Z_N}`],
  ]) {
    assert.equal(rows[i],formula);
    assert.ok(formulaHelp(formula,id).includes('פברואר 2026, עמ׳ '+page));
  }
  for(const i of [38,45])assert.equal(rows[i],rows[24]);
  assert.ok(formulaHelp(rows[3],id).includes('תקנה 6(א)'));
  assert.ok(formulaHelp(rows[50],id).includes('42(א)(1)'));
  assert.match(solution,/ללא אופיין לא הוכח ניתוק בתוך 5 שניות/);
  assert.doesNotMatch(solution,/2806\.36|0\.013788/);
});

test('Summer A 2025 Q2 links full current, conjugate power and floating star formulas to the February booklet',()=>{
  const id='2025-summer-a-2';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[1];
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,v])=>v.replaceAll('&amp;','&'));
  for(const [i,page,original] of [
    [0,3,raw`U_{line}=\sqrt3\cdot U_{ph}`],
    [3,3,raw`\overline I_{l1}=\overline I_{phA}=\frac{U_{phA}\angle 0^\circ}{Z_A\angle\varphi_A^\circ}`],
    [6,3,raw`\overline I_{l2}=\overline I_{phB}=\frac{U_{phB}\angle -120^\circ}{Z_B\angle\varphi_B^\circ}`],
    [9,3,raw`\overline I_{l3}=\overline I_{phC}=\frac{U_{phC}\angle 120^\circ}{Z_C\angle\varphi_C^\circ}`],
    [12,3,raw`\overline I_N=\overline I_{phA}+\overline I_{phB}+\overline I_{phC}`],
    [16,4,raw`S=U_{phA}\cdot I_{phA}^{*}+U_{phB}\cdot I_{phB}^{*}+U_{phC}\cdot I_{phC}^{*}`],
    [17,6,raw`S=U\cdot I^*`],
    [32,6,raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`],
    [34,4,raw`\overline U_N=\frac{\dfrac{U_{phA}}{Z_A}+\dfrac{U_{phB}}{Z_B}+\dfrac{U_{phC}}{Z_C}}{\dfrac1{\overline Z_A}+\dfrac1{\overline Z_B}+\dfrac1{\overline Z_C}}`],
    [40,4,raw`\overline I_{l1}=\overline I_{phA}=\frac{\overline U_{phA}-\overline U_N}{Z_A}`],
  ]) {
    assert.equal(rows[i].replaceAll(raw`\!`,''),original);
    assert.match(formulaHelp(rows[i],id),new RegExp('פברואר 2026, עמ׳ (?:4 ו־)?'+page));
  }
  assert.match(rows[19],/22\.53074\+j28\.16343/);
  assert.match(rows[22],/-27\.32051\+j24\.22650/);
  assert.match(rows[25],/-45\.85641-j5\.52479/);
  assert.match(solution,/תקנה 6\(1\)–\(3\), עמ׳ 120/);
  assert.match(solution,/תקנה 40\(א\)–\(ג\), עמ׳ 136–137/);
  assert.match(solution,/אין ודאות לניתוק מיידי/);
  assert.match(solution,/עלול לפגוע/);
});

test('Summer A 2025 Q3 verifies both overload conditions and keeps the PE drop separate from the fault current',()=>{
  const id='2025-summer-a-3';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[2];
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,v])=>
    v.replaceAll('&lt;','<').replaceAll('&gt;','>'));
  assert.equal(rows.length,19);
  assert.ok(rows.every(t=>formulaHelp(t,id)));
  assert.equal(rows[0],raw`\begin{gathered}I_b\le I_n\le I'_z\\I_2\le1.45\cdot I'_z\\I'_z=I_z\cdot c\end{gathered}`);
  assert.match(formulaHelp(rows[0],id),/תקנה 6\(א\).*372–373.*373–374.*טבלה 7.*383.*90\.6.*394/);
  const c=.91*.85;
  for (const [i,value,places] of [[2,c,4],[4,63/c,2],[5,73*c,4],[6,87*c,4],
    [8,1.45*63,2],[9,1.45*87*c,2],[12,10*25,0],[16,50/(10*25),2],[18,10*25*.34,0]]) {
    assert.ok(rows[i].includes(value.toFixed(places)),rows[i]);
  }
  assert.equal(rows[10],raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`);
  assert.match(formulaHelp(rows[10],id),/פברואר 2026, עמ׳ 11.*תקנה 42\(א\)\(2\)/);
  assert.equal(rows[13],raw`U=I\cdot R`);
  assert.match(formulaHelp(rows[16],id),/חוק אוהם.*הנחות התרגיל.*582/);
  assert.match(solution,/תקנה 25\(ד\), עמ׳ 130/);
  assert.match(solution,/גבול שנניח לתרגיל/);
  assert.match(solution,/האופיין המתאים ועכבת הלולאה חסרים/);
  assert.match(solution,/תקנה 40\(א\)–\(ג\), עמ׳ 136–137/);
  assert.match(solution,/תקנות 34–35, עמ׳ 133–135/);
  assert.doesNotMatch(solution,/6\.6|0\.303|230\s*וולט/);
});

test('Summer A 2025 Q4 uses the printed formulas, full precision and one common grid reactance',()=>{
  const id='2025-summer-a-4', {solution}=paper('summer-a');
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,v])=>
    v.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  assert.equal(rows.length,76);
  for (const t of rows) assert.ok(formulaHelp(t,id),t);
  for (const [i,page] of [[0,6],[10,16],[16,16],[23,16],[33,12],[35,20],[37,12],[39,12],[41,12],
    [43,12],[48,11],[54,11],[56,14],[65,24]]) {
    assert.ok(formulaHelp(rows[i],id).includes('פברואר 2026, עמ׳ '+page),rows[i]);
  }
  assert.equal(rows[0],raw`S=\frac{P}{\cos\varphi}\angle\varphi^{\circ}=\frac{Q}{\sin\varphi}\angle\varphi^{\circ}`);
  assert.equal(rows[10],raw`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`);
  assert.equal(rows[16],raw`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`);
  assert.equal(rows[35],raw`I_{\max}=\frac{P_{\max}}{\sqrt3\,U_n\cos\varphi}=\frac{S_{\max}}{\sqrt3\,U_n}`);
  assert.equal(rows[37],raw`Z_{TR}=\frac{U_{k\%}\,U_n^2}{100\,S_n}`);
  assert.equal(rows[39],raw`R_{TR}=\frac{\Delta P_{\rm Cu}\,U_n^2}{S_n^2}`);
  assert.equal(rows[50],raw`\underline Z_{k,2}=jX_s+\frac{\underline Z_{TR}}{2}`);
  assert.equal(rows[54],raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`);
  assert.equal(rows[56],raw`A=\sqrt{\frac{I_K^2\cdot t}{k^2}}`);
  assert.equal(rows[65],raw`\Delta P_T=\Delta P_{Fe}+\beta^2\Delta P_{CU}`);
  const loads=[[250,.85],[160,.9],[120,.83],[135,.8]];
  const p=loads.reduce((v,[s,pf])=>v+s*pf,0);
  const q=loads.reduce((v,[s,pf])=>v+s*Math.sin(Math.acos(pf)),0);
  const newQ=p*Math.tan(Math.acos(.94)),cap=q-newQ,rated=cap*(480/400)**2;
  const workingI=cap/(Math.sqrt(3)*.4),ratedI=rated/(Math.sqrt(3)*.48);
  const grid=400**2/125e6,z=.07*400**2/1250e3,r=20000*400**2/1250e3**2,x=Math.sqrt(z*z-r*r);
  const fault=n=>1.1*400/(Math.sqrt(3)*Math.hypot(r/n,grid+x/n));
  const area=i=>Math.sqrt(i**2*.5/115**2);
  const loss=n=>n*(5.88+20*(2*p/.94/n/1250)**2);
  for(const [i,value,places=2] of [[8,p,1],[9,q],[13,newQ,3],[15,cap,3],[20,rated],[21,p/.94,3],
    [24,workingI],[25,ratedI],[26,1.43*workingI],[29,1.43*ratedI],[34,grid*1000],[38,z*1000],
    [40,r*1000,3],[42,x*1000,4],[49,fault(1)/1000],[53,fault(2)/1000],[55,fault(1)/6],
    [57,area(fault(1)/6)],[59,fault(2)/6],[60,area(fault(2)/6)],[61,area(fault(1))],[62,area(fault(2))],
    [68,loss(2)],[71,loss(3)],[72,loss(3)-loss(2)],[74,loss(2)+5.88],[75,loss(2)+5.88-loss(3)]]) {
    assert.ok(rows[i].includes(value.toFixed(places)),rows[i]);
  }
});

test('Summer A 2025 Q5 preserves both forms of the current and each term of the closed ring',()=>{
  const id='2025-summer-a-5';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[4];
  const rows=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,v])=>
    v.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
  assert.equal(rows.length,82);
  for(const [index,page] of [[0,6],[1,6],[4,20],[12,6],[14,8],[19,9],[21,20],[24,6],[27,9],
     [35,8],[39,8],[43,6],[62,9],[72,8],[76,10]]) {
    const proof=formulaHelp(rows[index],id);
    assert.ok(proof.includes('פברואר 2026, עמ׳ '+page),rows[index]);
  }
  assert.equal(rows[4],raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`);
  assert.equal(rows[21],rows[4]);
  assert.equal(rows[12],raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`);
  assert.equal(rows[43],rows[12]);
  assert.equal(rows[27],raw`\Delta P=\frac{3\cdot\rho}{A}\cdot\sum_{1}^{n} I_i^2\cdot l_i`);
  assert.equal(rows[62],rows[27]);
  for (const term of ['I_A','I_B','I_C','l_{U1A}+l_{AB}+l_{BC}+l_{CU2}',raw`\pm I_0`])
    assert.ok(rows[35].includes(term),term);
  assert.match(rows[39],/U_1=U_2.*I_0=0/);
  assert.equal(rows[76],raw`A_i=\frac{I_i}{j}`);
  assert.doesNotMatch(solution,/169\.923|129 אמפר|146\.75/);
});

test('summer A 2025 Q6 applies the sheet directly and keeps the section current distinct from the fault current',()=>{
  const id='2025-summer-a-6';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[5];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(lines.length,119);
  for (const [page,tex] of [
    [6,raw`\Delta U=\sqrt3\cdot I\cdot(R_L\cdot\cos\varphi+X_L\cdot\sin\varphi)`],
    ['6, 8',raw`R_\Sigma=\frac{\rho}{A}\cdot\sum l_i`],
    ['6, 8',raw`X_\Sigma=X_0\cdot\sum l_i`],
    [12,raw`Z_{\rm TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`],
    [13,raw`Z'_k=Z_k\cdot\left(\frac{U_k}{U'}\right)^2`],
    [11,raw`I_{k\max}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`],
    [20,raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [13,raw`I_{k\Sigma}=I_k+I_{st}`],
    [13,raw`I_{shok}=\sqrt2\cdot I_{K\Sigma}\cdot K_{shok}`],
    [14,raw`l_{\max}=\sqrt{\frac{\sigma_{\max}\cdot12\cdot W\cdot d\cdot100}{1.76\cdot I_{sh}^2}}`],
    [15,raw`f_0=\frac{112}{l^2}\cdot\sqrt{\frac{E\cdot J}{G}}`],
    [16,raw`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`]
  ]) {
    assert.ok(lines.includes(tex),tex);
    assert.ok(formulaHelp(tex,id).includes('עמ׳ '+page+' ·'),tex);
  }
  assert.doesNotMatch(solution,/0\.0285|0\.018\b|36\.12\b|i_\{\\rm limit\}/);
  assert.match(solution,/YNd11.*Dyn11/);
  const ratio=(0.4/33)**2;
  const R=1e3*(100*ratio/(34*185)+50/(57*300*7)+40/(57*150));
  const X=400**2/500000+7*400**2/(100*1600)+0.095*100*ratio+0.08*(50/7+40);
  const K=1.3+(R/X-0.4)/(0.5-0.4)*(1.2-1.3);
  const grid=1.1*400/(Math.sqrt(3)*Math.hypot(R,X));
  const motors=[[45,.87,.83,.75],[34,.81,.78,1]];
  const add=motors.reduce((a,[P,eta,pf])=>a+8*(P/eta)/(Math.sqrt(3)*400*pf),0);
  const gridPeak=Math.SQRT2*grid*K, peak=Math.SQRT2*(grid+add)*K, W=.5**2*4/6;
  const stress=i=>1.76*i**2*33/(5*100)*33/(12*W);
  const spacing=Math.sqrt(2500*12*W*5*100/(1.76*gridPeak**2));
  const f=112/(33**2)*Math.sqrt(1.1e6*(.5**3*4/12)/(.0089*4*.5));
  const Q=motors.map(([P,eta,pf,beta])=>P*beta/eta*(Math.tan(Math.acos(pf))-Math.tan(Math.acos(.93))));
  for (const [i,value,digits] of [[42,Math.hypot(R,X),5],[52,gridPeak,3],[69,grid+add,5],[72,peak,5],
    [80,stress(gridPeak),0],[82,stress(peak),0],[85,spacing,2],[92,f,2],[113,Q[0],5],[115,Q[1],5],
    [118,Q[0]+Q[1],5]])assert.ok(lines[i].includes(value.toFixed(digits)),lines[i]);
  assert.ok(stress(gridPeak)>2500 && peak>gridPeak && spacing<33 && f>110);
});

test('summer A 2025 Q7 takes line data directly from page 23 and separates the two meanings of 150 A',()=>{
  const id='2025-summer-a-7';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[6];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  for (const [page,tex] of [
    [6,raw`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`],
    [20,raw`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`],
    [23,raw`\Delta P_L=3\times I^2\times R_0\times L`],
    [23,raw`\Delta Q_L=3\times I^2\times x_0\times L`],
    [23,raw`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`],
    [23,raw`\Delta Q_C=\sqrt3\times I_c\times U`],
    [3,raw`U_{line}=\sqrt3\cdot U_{ph}`],
    [12,raw`Z_{\rm TR}=\frac{U_{k\%}\cdot U_n^2}{100\cdot S_n}`],
    [22,raw`R=\sqrt{\left(\frac{U_{ph}}{I_k}\right)^2-X^2}`],
    [13,raw`R_l=r_0\cdot l`],
    [11,raw`I_{K1ph(L-GND)}=\frac{U_{ph}}{Z_L+Z_E}`],
    [22,raw`I_{CK}=3\cdot I_C`],
    [3,raw`\overline{I_N}=\overline{I_{phA}}+\overline{I_{phB}}+\overline{I_{phC}}`]
  ]) {
    assert.ok(lines.includes(tex),tex);
    assert.ok(formulaHelp(tex,id).includes('עמ׳ '+page+' ·'),tex);
  }
  const air=3+0+12,cable=12+14+4,phase=20000/Math.sqrt(3),load=1e7/(Math.sqrt(3)*20000);
  const charge=phase*2*Math.PI*50*(.01*air+.2*cable)*1e-6,capacitive=3*charge;
  const heat=3*load**2*.15*(air+cable)/1e6,inductive=3*load**2*.4*air/1e6,qc=Math.sqrt(3)*20000*charge/1e6;
  const x=.15*22**2/45,near=Math.sqrt(150**2-capacitive**2);
  const resistor=i=>Math.sqrt((phase/i)**2-x**2);
  const far=i=>phase/Math.hypot(resistor(i)+.15*14,x);
  for(const [i,value,places] of [[16,load,6],[19,heat,4],[22,inductive,1],[31,charge,6],[34,qc,6],
    [44,Math.hypot(24+heat,18+inductive-qc),2],[52,x,6],[57,resistor(150),6],[68,far(150),6],
    [72,capacitive,6],[76,Math.hypot(far(150),capacitive),2],[80,near,6],[83,resistor(near),6],
    [86,far(near),6],[89,Math.hypot(far(near),capacitive),2],[98,far(150)/(200/5),2]])
    assert.ok(lines[i].includes(value.toFixed(places)),lines[i]);
  assert.match(formulaHelp(lines[92],id),/החזרה דרך הנגד נמצאת מחוץ לטבעת/);
  assert.match(formulaHelp(lines[100],id),/חוסר האיזון/);
  assert.doesNotMatch(solution,/177\.04|174\.01|0\.262432|31\.30/);
});

test('Summer A 2025 Q8 uses the page 19 equations before substitution and stores full precision for each ray',()=>{
  const id='2025-summer-a-8';
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-a.json',import.meta.url)))[7];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  assert.equal(lines.length,58);
  assert.ok(lines.every(tex=>formulaHelp(tex,id)));
  for(const [first,after,eq] of [
    [0,3,raw`\eta_E=\frac{\phi}{P}`],
    [4,8,raw`I_{\alpha\mathrm{o}}=\frac{\phi}{\omega}`],
    [12,22,raw`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`],
    [35,46,raw`E_P=\frac{I_\alpha\cdot(\cos\alpha)^3}{h^2}`]
  ]) {
    assert.equal(lines[first],eq);
    const proof=formulaHelp(lines[after],id);
    assert.match(proof,/פברואר 2026, עמ׳ 19/);
    assert.ok(proof.includes(eq) && proof.indexOf(eq)<proof.indexOf(lines[after]));
  }
  const lamp=150*400/(2*Math.PI),pole=4*lamp;
  assert.ok(lines[8].includes(lamp.toFixed(2)) && lines[11].includes(pole.toFixed(2)));
  for(const [i,r] of [[19,22.5],[24,7.5],[37,15],[43,Math.hypot(15,15)],[49,Math.hypot(15,30)]]){
    const angle=Math.atan(r/8),E=pole*Math.cos(angle)**3/8**2;
    assert.ok(lines[i+1].includes((angle*180/Math.PI).toFixed(3)),lines[i+1]);
    assert.ok(lines[i+3].includes(E.toFixed(3)),lines[i+3]);
    assert.ok(lines[i+2].includes(raw`4\cdot\frac{60000}{2\pi}`));
    assert.doesNotMatch(lines[i+2],/38197\.19|9549\.30|circ/);
    assert.ok(formulaHelp(lines[i+3],id).includes(lines[i+2]));
  }
  assert.ok(lines[43].includes(raw`\sqrt{15^2+15^2}`));
  assert.ok(lines[49].includes(raw`\sqrt{15^2+30^2}`));
  assert.match(formulaHelp(lines[30],id),/עמודים 2 ו־3 קרובים באותה מידה/);
  assert.match(formulaHelp(lines[55],id),/עמוד 1 תורם הכי הרבה/);
});

test('summer B 2025 Q1 proof cards start from the correct source for each circuit',()=>{
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[0];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const proof=i=>formulaHelp(lines[i].replaceAll('&amp;','&').replaceAll('&lt;','<'),'2025-summer-b-1');
  assert.equal(lines.length,58);
  assert.equal(lines[0],lines[25]);
  for(const [i,source,page] of [[3,0,20],[28,25,20],[32,30,8],[34,33,6],[39,37,6],
    [43,41,3],[45,44,13],[49,40,11],[51,40,11],[57,52,11]]){
    const html=proof(i);
    assert.match(html,/נוסחאון מה״ט, פברואר 2026/);
    assert.ok(html.includes('עמ׳ '+page) || html.includes('ו־'+page));
    assert.ok(html.includes(lines[source]),lines[source]);
  }
  assert.match(proof(16),/הערה \(4\) בעמ׳ 400.*טבלה 90\.6.*93\.80&lt;93\.8194/);
  assert.doesNotMatch(proof(16),/0\.77|103\.18/);
  assert.match(proof(24),/130.*168\.49/);
  assert.doesNotMatch(proof(51),/119\.64/);
  assert.match(proof(57),/להמחשה בלבד.*119\.64/);
});

test('Summer B 2025 Q4 keeps the original power and maximum current equations in both motor interpretations',()=>{
  const {solution}=paper('summer-b');
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const proof=i=>formulaHelp(lines[i],'2025-summer-b-4');
  const power='S=\\frac{P}{\\cos\\varphi}\\angle\\varphi^\\circ=\\frac{Q}{\\sin\\varphi}\\angle\\varphi^\\circ';
  const amps='I_{\\max}=\\frac{P_{\\max}}{\\sqrt3\\cdot U_n\\cdot\\cos\\varphi}=\\frac{S_{\\max}}{\\sqrt3\\cdot U_n}';
  for (const i of [6,41,58,69]) assert.equal(lines[i],power);
  for (const i of [21,26,62]) assert.equal(lines[i],amps);
  for (const i of [10,12,15,42,45,48,49,51,60,70,72]) {
    assert.match(proof(i),/פברואר 2026, עמ׳ 6/);
    assert.ok(proof(i).includes(power));
  }
  for (const i of [23,27,29,32,34,39,63,64,65,68]) {
    assert.match(proof(i),/פברואר 2026, עמ׳ 20/);
    assert.ok(proof(i).includes(amps));
  }
  assert.match(proof(34),/מקדם ההספק בהתנעה אינו נתון/);
  assert.ok(solution.indexOf('287.5')<solution.indexOf('314.58'));
  assert.match(solution,/תקנה 6\(3\) בעמ׳ 491 ותקנה 9\(ב\) בעמ׳ 493/);
  assert.match(solution,/תקנה 13\(ה\).*13\(א\)\(2\).*495/);
});

test('summer B 2025 Q5 retains complete source equations, tap selection and the switched neutral',()=>{
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[4];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const proof=i=>formulaHelp(lines[i],'2025-summer-b-5');
  const r=String.raw;
  assert.equal(lines.length,96);
  assert.equal(lines[0],r`S=\frac{P}{\cos\varphi}\angle\varphi^\circ=\frac{Q}{\sin\varphi}\angle\varphi^\circ`);
  assert.equal(lines[68],lines[0]);
  assert.equal(lines[26],lines[83]);
  assert.equal(lines[36],r`\begin{gathered}\Delta U_{TR}=\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}\\=\sqrt3\cdot I\cdot(R_{TR}\cdot\cos(\varphi)+X_{TR}\cdot\sin(\varphi))\end{gathered}`);
  assert.equal(lines[43],r`K_x=\frac{U_1\cdot(1\pm\frac{n\cdot a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`);
  assert.equal(lines[55],r`Q_C=P\cdot(\tan\varphi_{\text{קיים}}-\tan\varphi_{\text{רצוי}})`);
  assert.equal(lines[62],r`Q'_C=Q_C\cdot\left(\frac{U'}{U_n}\right)^2`);
  assert.equal(lines[91],r`I_{kmax}=\frac{1.1\cdot U_n}{\sqrt3\cdot Z_k}`);
  for(const [row,original,page] of [
    [7,0,6],[10,0,6],[13,0,6],[24,0,6],[28,27,12],[30,29,12],[33,31,12],
    [38,36,21],[40,39,3],[42,41,21],[46,43,21],[48,43,21],[52,43,21],[54,43,21],
    [61,55,16],[66,62,16],[67,62,16],[69,0,6],[72,0,6],[75,62,16],[79,0,6],
    [82,81,12],[87,26,12],[89,81,12],[93,91,11],[95,91,11]
  ]){
    assert.ok(proof(row).includes('נוסחאון מה״ט, פברואר 2026, עמ׳ '+page+' ·'),'page '+page+' / '+row);
    assert.ok(proof(row).includes(lines[original]),'formula '+original+' / '+row);
  }
  assert.match(proof(48),/שני צעדים/);
  assert.match(proof(67),/דירוג לדוגמה/);
  assert.match(proof(72),/הגדרת העמסה/);
  assert.match(proof(95),/זרם אפקטיבי צפוי/);
  const [,a,b,c,d,e]=solution.split('<details class="worked-part">');
  assert.match(a,/בוחרים את השורה הקרובה.*data-study-view="tap5".*data-view="tap1"/s);
  assert.match(b,/אין רשימת גדלים מסחריים/);
  assert.match(c,/כושר הניתוק הנקוב/);
  assert.match(d,/תקנה 1.*עמ׳ 301/);
  assert.match(e,/במחלף ארבעה קטבים.*תקנה 11\(א\).*306.*11\(ו\)\(1\).*307.*איור 1.*317/s);
  assert.match(e,/data-study-view="grid".*data-view="gen".*5\(א\).*119.*9\(2\)\(א\).*121/s);
  assert.match(e,/מוליך ההגנה PE נשאר רציף.*אינם מחייבים אלקטרודות נפרדות/);
  assert.doesNotMatch(e,/data-study-view="tap5"/);
});

test('summer B 2025 Q7 keeps the source equations, both coil settings and the insulation units',()=>{
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[6];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const proof=i=>formulaHelp(lines[i],'2025-summer-b-7');
  const r=String.raw;
  assert.equal(lines.length,111);
  assert.equal(lines[12],r`I_{\max}=\frac{P_{\max}}{\sqrt3\cdot U_n\cdot\cos\varphi}=\frac{S_{\max}}{\sqrt3\cdot U_n}`);
  assert.equal(lines[17],r`\Delta P_L=3\times I^2\times R_0\times L`);
  assert.equal(lines[27],r`\Delta Q_L=3\times I^2\times x_0\times L`);
  assert.equal(lines[40],r`Q_C=3\cdot U_{ph}^2\cdot\omega\cdot C`);
  assert.equal(lines[77],r`X_L=\frac{U_{ph}}{I_L}=\omega\cdot L_P=2\pi\cdot f\cdot L_P`);
  assert.equal(lines[83],r`I_c=\frac{U}{\sqrt3}\times C_0\times\omega\times10^{-6}\times L`);
  assert.equal(lines[104],r`I_{ph}=\frac{P_{ph}}{U\cdot\cos\varphi}=\frac{S_{ph}}{U_{ph}}=\frac{U_{ph}}{Z_{ph}}`);
  for(const [row,original,page] of [
    [14,12,20],[15,12,20],[16,12,20],[26,17,23],[32,27,23],[39,33,22],[46,40,16],
    [56,3,6],[60,59,3],[65,61,22],[68,66,23],[70,69,22],[74,69,22],[76,69,22],
    [80,78,22],[82,78,22],[86,83,23],[88,87,22],[92,87,22],[93,87,22],
    [101,94,6],[103,95,6],[108,104,3],[110,104,3]
  ]){
    assert.ok(proof(row).includes('נוסחאון מה״ט, פברואר 2026, עמ׳ '+page+' ·'),'page '+page+' / '+row);
    assert.ok(proof(row).includes(lines[original]),'formula '+original+' / '+row);
  }
  const [,,b,c,d,e]=solution.split('<details class="worked-part">');
  assert.match(b,/ההיגב הטורי של הכבלים זניח.*פתרון אורט/s);
  assert.match(c,/כגודל הזרם השיורי בנקודת התקלה.*פיצוי יתר.*פיצוי חסר/s);
  assert.match(d,/CT2Σ.*הסכום הווקטורי.*לצד הראשוני/s);
  assert.match(e,/במקביל.*MΩ\/km.*MΩ·km/s);
});

test('summer B 2025 Q7 recomputes line losses and residual currents before rounding',()=>{
  const {solution}=JSON.parse(readFileSync(new URL('../content/exams/2025/summer-b.json',import.meta.url)))[6];
  const lines=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>m[1]);
  const volts=22000, phase=volts/Math.sqrt(3), omega=2*Math.PI*50;
  const amps=[9,7,10].map(mva=>mva*1e6/(Math.sqrt(3)*volts));
  const losses=(perKm,lengths)=>3*perKm*amps.reduce((sum,i,n)=>sum+i*i*lengths[n],0)/1e6;
  const p=losses(.15,[15,14,16]), x=losses(.4,[3,0,12]);
  const cap=(30*.18+15*.01)*1e-6, qc=volts**2*omega*cap/1e6;
  const s=Math.hypot(20.8+p,15.6+x-qc);
  const ic=omega*phase*cap, own=omega*phase*14*.18e-6, healthy=3*(ic-own);
  const over=3*ic+5, under=3*ic-5, leakage=own/Math.tan(Math.acos(.02));
  for(const [row,value,digits] of [
    [14,amps[0],5],[15,amps[1],5],[16,amps[2],5],[26,p,5],[32,x,5],[46,qc,5],[56,s,2],
    [65,ic,4],[70,3*ic,4],[74,over,4],[76,under,4],[80,phase/omega/over,3],[82,phase/omega/under,3],
    [86,own,4],[88,3*own,4],[90,healthy,4],[92,over-healthy,2],[93,under-healthy,2],
    [101,leakage,7],[103,leakage/14,8],[108,14*phase/leakage/1e6,3]
  ]) assert.ok(lines[row].includes(value.toFixed(digits)),lines[row]);
});
