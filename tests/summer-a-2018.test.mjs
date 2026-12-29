import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA18} from '../assets/concepts-summer-a-2018.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';
import {guideFor} from '../assets/number-sources.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2018/summer-a.json'));
const entries=JSON.parse(read('content/exams/question-index.json'))['2018/summer-a'];
const id=n=>'2018-summer-a-'+n;
const solution=n=>paper.find(q=>q.number===n).solution;
const occurrences=(s,needle)=>s.split(needle).length-1;
const answer=(n,s)=>assert.equal(occurrences(solution(n),s),2,s+' in summary and part');

test('90624 summer 2018 A uses the official pages in both reading modes',()=>{
  assert.deepEqual(entries.map(q=>q.number),paper.map(q=>q.number));
  for(const n of [1,2,5,6,7,8]){
    const q=paper.find(q=>q.number===n), rendered=withConcepts(q.solution,id(n));
    const page=read('exams/2018/summer-a/'+n+'/index.html');
    assert.equal(q.page,n+(n<3?1:2));
    assert.equal(q.original[0].page,q.page);
    assert.ok(page.includes('90624312018') && page.includes('q'+n+'-p'+q.page+'.webp'));
    assert.equal(occurrences(rendered,'class="worked-part"'),4);
    assert.equal(occurrences(rendered,'class="worked-result"'),4);
    assert.equal(occurrences(rendered,'data-view='),4);
    const items=summerA18.get(id(n));
    assert.equal(items.length,({1:9,2:6,5:8,6:9,7:9,8:8})[n]);
    assert.equal(occurrences(rendered,'class="concept-slot"'),items.length);
    assert.ok(items.some(item=>item.check.art));
    for(const {title,states,book,check} of items){
      assert.ok(book.includes('90624') && book.includes('עמ׳ '+q.page+' בשאלון'));
      assert.ok(states.length>=2 && check.question && check.answer);
      assert.equal(new Set(states.map(s=>s.art.replace(/<text\b[\s\S]*?<\/text>|aria-label="[^"]*"/g,'').replace(/#[\da-f]{6}/gi,'color'))).size,states.length);
      for(const html of [rendered,page]){
        assert.equal(occurrences(html,'<summary>'+title+'</summary>'),1,title);
        assert.ok(html.includes(check.answer) && states.every(s=>html.includes(s.note)));
      }
    }
    const expressions=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
    assert.equal(expressions.length,({1:45,2:39,5:43,6:46,7:37,8:8})[n]);
    for(const [i,[,tex]] of expressions.entries()){
      const source=n===6 && i<5?/הגדרת נצילות והספקי הצרכנים/:
        n===8 && i>=4?/עמ׳ 10, סעיף ב׳ · בדיקת יחסי המדידה/:/פברואר 2026/;
      assert.match(formulaHelp(tex,id(n)),source,tex);
    }
    assert.equal(occurrences(page,'class="formula-help"'),expressions.length);
  }
});

test('number explanations keep units, repeated values, and original crops distinct',()=>{
  for(const n of [1,2,5,6,7,8]){
    const {cards}=guideFor(id(n));
    const {width,height}=paper.find(q=>q.number===n).original[0];
    for(const card of Object.values(cards)){
      assert.ok(card.label && card.why && card.source);
      for(const target of card.links)assert.ok(cards[target],target);
      if(!card.crop)continue;
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+paper.find(q=>q.number===n).page);
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*height/width,card.label);
    }
  }
  const q1=guideFor(id(1)),q2=guideFor(id(2));
  assert.equal(q1.resolve('10',0,{math:true,text:'X_G'}),'generator');
  assert.equal(q1.resolve('10',0,{math:true,text:'161^2/10'}),'one');
  assert.equal(q1.resolve('10',1),'lines');
  assert.equal(q1.resolve('6',2,{math:true,text:'X_{T4}'}),'twins');
  assert.equal(q1.resolve('6',2,{math:true,text:'Z_{L4}'}),'last');
  assert.equal(q1.resolve('8',0,{math:true,text:'X_{T1}'}),'one');
  assert.equal(q1.resolve('100',2,{math:true,text:'X_{T4}'}),'percent');
  assert.equal(q1.resolve('2',2,{math:true,text:'X_{T4}=22^2'}),undefined);
  assert.equal(q1.resolve('2',2,{math:true,text:'X_{45}='}),'parallel');
  assert.equal(q1.resolve('5.64666',2,{math:true}),'single');
  assert.equal(q1.resolve('2.82333',2,{math:true}),'x45');
  assert.equal(q1.resolve('6',2,{after:' מגה־וולט־אמפר'}),'twins');
  assert.equal(q1.resolve('6',2,{text:'שנאים T4 ו־T5 וקו באורך 6 ק״מ',after:' ק״מ'}),'last');
  assert.equal(q2.resolve('3',1,{root:true}),'root');
  assert.equal(q2.resolve('3',1,{math:true}),'x');
  assert.equal(q2.resolve('10',0,{math:true,text:'10^3'}),null);
});

test('fault levels from short-circuit powers, parallel lines, and a separate peak factor',()=>{
  const amps=(kv,z)=>1.1*1000*kv/(Math.sqrt(3)*z);
  const shortPower=1/(.10/25+.08/10);
  const k=161**2/shortPower, r=10*.70/2, x=k+10*.35/2;
  const rm=r*(22/161)**2+6*.70;
  const xm=x*(22/161)**2+22**2*.07/12+6*.35;
  const rms=amps(22,Math.hypot(rm,xm));
  answer(1,'Iₖ(K) ≈ '+amps(161,k).toFixed(2)+' A');
  answer(1,'Iₖ(L) ≈ '+amps(161,Math.hypot(r,x)).toFixed(2)+' A');
  assert.equal((rm/xm).toFixed(4),'0.3963');
  assert.equal(rms.toFixed(2),'1206.73');
  const guide=guideFor(id(1));
  assert.equal(guide.resolve('1.1',0,{math:true}),'voltageFactor');
  assert.equal(guide.resolve('298.84',0),'nominal');
  for(const key of ['ik','il','im'])assert.ok(guide.cards[key].links.includes('voltageFactor'));
  assert.ok(solution(1).includes('2.23') || formulaHelp(String.raw`R_M/X_M\approx0.3963`,id(1)).includes('2.23'));
  answer(1,'iₚ ≈ '+(rms*Math.SQRT2*1.30/1000).toFixed(2)+' kA');
  const interpolated=1.41-(rm/xm-.3)*1.1;
  assert.equal((rms*Math.SQRT2*interpolated/1000).toFixed(2),'2.23');
  assert.ok(1/(.10/25+.08/12)/115>shortPower/161);
  answer(1,'Iₖ(N) > Iₖ(K)');
  assert.ok(!solution(1).split('class="worked-part"').at(-1).includes('tex-block'));
});

test('two inductive loads, one series capacitor, transformer reference and sending bus',()=>{
  const reactive=(p,c)=>p*Math.sqrt(1-c*c)/c;
  const p=16000,q=reactive(6000,.72)+reactive(10000,.88),u=22;
  const r=.2*20,x=.4*20-5,xt=.07*24**2/25;
  const longitudinal=(p*r+q*x)/u, transverse=(p*x-q*r)/u, transformer=q*xt/u;
  answer(2,'Iₐ ≈ '+(p/Math.sqrt(3)/u).toFixed(2)+' A');
  answer(2,'Iᵣ ≈ '+(q/Math.sqrt(3)/u).toFixed(2)+' A');
  answer(2,'ΔU ≈ '+(longitudinal/1000).toFixed(3)+' kV ≈ '+(longitudinal/220).toFixed(2)+'%');
  answer(2,'ΔUₜ ≈ '+transformer.toFixed(2)+' V ≈ '+(transformer/240).toFixed(2)+'%');
  assert.ok(solution(2).includes((transformer/220).toFixed(2)+'%'));
  const part=solution(2).split('<summary>ג׳ · מפל המתח בשנאי</summary>')[1].split('class="worked-result"')[0];
  const original=part.indexOf(String.raw`\frac{P\cdot R_{TR}+Q\cdot X_{TR}}{U_B}`);
  assert.ok(original>0 && original<part.indexOf(String.raw`I_r=I\cdot\sin\varphi`));
  assert.ok(part.includes(String.raw`0\cdot419.891`) && part.includes(String.raw`1.6128\cdot293.413`));
  const bus=22000+longitudinal;
  assert.ok(Math.hypot(bus,transverse)-bus<1);
  assert.ok(165*24/161<bus/1000);
  answer(2,'U(B) ≈ '+(bus/1000).toFixed(3)+' kV');
});

test('summer 2018 A road illumination uses the specified lamps and readings per kilolumen',()=>{
  const height=12,klm=200*150/1000;
  // Inverse square using slant distance, independent of the cos³ calculation.
  const lux=(reading,d)=>reading*klm*height/Math.hypot(height,d)**3;
  const diagonal=Math.hypot(12,12);
  const angle=d=>Math.atan2(d,height)*180/Math.PI;
  assert.equal(angle(24).toFixed(3),'63.435');
  assert.equal(angle(diagonal).toFixed(3),'54.736');
  const totals=[lux(45,0)+2*lux(151,24),2*lux(192,12),2*lux(174,diagonal)];
  totals.forEach((v,i)=>answer(3,'E('+'ABC'[i]+') ≈ '+v.toFixed(1)+' lx'));
  const {cards,resolve}=guideFor(id(3));
  assert.equal(resolve('45',0),'direct');
  assert.equal(resolve('45',1),'bAngle');
  for(const name of ['direct','side','b','c'])assert.equal(cards[name].scanIndex,1);
  assert.ok(!cards.lamp.scanIndex);
  const formulas=[...solution(3).matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
  assert.equal(formulas.length,16);
  for(const [,tex] of formulas)assert.match(formulaHelp(tex,id(3)),/פברואר 2026, עמ׳ 19/);
});

test('summer 2018 A W relay and the four interruption media have distinct explanations',()=>{
  const {cards,resolve}=guideFor(id(4));
  for(const [i,label] of ['סליל פטרסון','מפסק זרם','ממסר ואטמטרי','משנה זרם'].entries())
    assert.equal(cards[resolve(String(i+1),0)].label,label);
  for(const term of ['הספק הפעיל השיורי','הנגד R','אוויר דחוס','במימן','אדי מתכת','אלקטרונים חופשיים'])
    assert.ok(solution(4).includes(term),term);
});

test('summer 2018 A pages 4–6 and their teaching panels are available in both modes',()=>{
  for(const [n,pages,parts] of [[3,[4,5],2],[4,[6],3]]){
    const q=paper.find(item=>item.number===n);
    assert.deepEqual(q.original.map(o=>o.page),pages);
    const page=read('exams/2018/summer-a/'+n+'/index.html');
    const rendered=withConcepts(q.solution,id(n));
    assert.equal(occurrences(rendered,'class="worked-result"'),parts);
    assert.equal(occurrences(rendered,'data-view='),4);
    for(const pg of pages)assert.ok(page.includes('q'+n+'-p'+pg+'.webp'));
    const items=summerA18.get(id(n));
    assert.equal(items.length,n===3?4:5);
    assert.equal(occurrences(rendered,'class="concept-slot"'),items.length);
    for(const {title,states,book,check} of items){
      assert.ok(pages.some(pg=>book.includes('עמ׳ '+pg+' בשאלון')));
      assert.ok(states.length>=2 && check.question && check.answer);
      for(const html of [rendered,page]){
        assert.equal(occurrences(html,'<summary>'+title+'</summary>'),1);
        assert.ok(html.includes(check.answer) && states.every(s=>html.includes(s.note)));
      }
    }
    for(const {crop,links,scanIndex=0} of Object.values(guideFor(id(n)).cards)){
      for(const key of links)assert.ok(guideFor(id(n)).cards[key]);
      if(!crop)continue;
      const [x,y,w,h]=crop,scan=q.original[scanIndex];
      assert.ok(x>=0 && y>=0 && x+w<=480 && y+h<=scan.height*480/scan.width);
    }
  }
});

test('summer 2018 A checks signed line currents and voltage minimum with actual section resistances',()=>{
  const nodes='ACDEB', R=[60/50,50/25,20/25,50/50].map(x=>x/57);
  const sum=a=>a.reduce((s,x)=>s+x,0);
  const loads=[[30,40],[80,-60],[70*.707,-70*Math.sqrt(1-.707**2)]];
  // For each component, KCL fixes the change from one segment to the next.
  // KVL sets the unknown current at the left terminal.
  const segments=(k,delta)=>{
    const used=R.map((_,i)=>sum(loads.slice(0,i).map(load=>load[k])));
    const start=(delta/Math.sqrt(3)+sum(used.map((x,i)=>x*R[i])))/sum(R);
    return used.map(x=>start-x);
  };
  answer(5,'I₀ ≈ '+(6/Math.sqrt(3)/sum(R)).toFixed(3)+' A');
  for(const left of [400,394]){
    const re=segments(0,left-400),im=segments(1,0),volts=[left];
    for(const [i,r] of R.entries()){
      const dir=Math.sign(re[i]),j=im[i]*dir;
      const arrow=dir>0?nodes[i]+' → '+nodes[i+1]:nodes[i+1]+' → '+nodes[i];
      answer(5,arrow+' · '+Math.abs(re[i]).toFixed(3)+(j<0?' − j':' + j')+Math.abs(j).toFixed(3));
      assert.ok(solution(5).includes(Math.hypot(re[i],im[i]).toFixed(2)));
      volts.push(volts.at(-1)-Math.sqrt(3)*r*re[i]);
    }
    assert.ok(Math.abs(volts.at(-1)-400)<1e-9);
    const min=Math.min(...volts);
    assert.equal(nodes[volts.indexOf(min)],left===400?'D':'C');
    if(left===394){
      const other=400+Math.sqrt(3)*sum(R.map((r,i)=>r*re[i]).slice(1));
      assert.ok(Math.abs(min-other)<1e-9);
      answer(5,'Uₘᵢₙ ≈ '+min.toFixed(2)+' V');
    }
  }
  const {resolve}=guideFor(id(5));
  assert.equal(resolve('100',0,{math:true,text:'I_D'}),'D');
  assert.equal(resolve('100',0,{math:true,text:'60+100+40+50'}),'cdLength');
  assert.equal(resolve('41.101',2,{math:true,text:'I_{DC}'}),'realDC');
});

test('summer 2018 A checks the two compensation alternatives, delta capacitance and discharge',()=>{
  const u=400, target=.92, peak=u*Math.SQRT2;
  const q=(p,c)=>Math.sqrt((p/c)**2-p**2);
  const hp=.736;
  const p=[20*15/.82,15*16*hp/.88,10*12.5],pf=[.8,.82,1];
  const amps=p.map((x,i)=>1000*x/(pf[i]*Math.sqrt(3)*u));
  const local=p.map((x,i)=>Math.max(0,q(x,pf[i])-q(x,target)));
  const total=p.reduce((s,x)=>s+x),before=p.reduce((s,x,i)=>s+q(x,pf[i]),0);
  const central=before-q(total,target);
  assert.ok(Math.abs(total/Math.hypot(total,before-central)-target)<1e-10);
  assert.ok(Math.abs(local[0]+local[1]-central-q(p[2],target))<1e-10);
  const cap=central*1000/(3*u*u*2*Math.PI*50);
  const limit=60/(cap*Math.log(peak/(.06*u)));
  const residual=peak*Math.exp(-60/(22000*cap));
  assert.ok(residual<.06*u);
  for(const [i,sub] of ['₁','₂','₃'].entries()){
    answer(6,'I'+sub+' ≈ '+amps[i].toFixed(2)+' A');
    answer(6,'Qc'+sub+(i===2?' = 0':' ≈ '+local[i].toFixed(2))+' kvar');
  }
  answer(6,'<bdi dir="ltr">Qc ≈ '+central.toFixed(2)+' kvar</bdi>');
  answer(6,'Rₘₐₓ ≈ '+(limit/1000).toFixed(3)+' kΩ');
  answer(6,'U(60 s) ≈ '+residual.toFixed(2)+' V');
  assert.ok(solution(6).includes((cap*1e6).toFixed(2)));
  const {resolve}=guideFor(id(6));
  assert.equal(resolve('0.82',0,{math:true,text:'P_1='}),'m1');
  assert.equal(resolve('0.82',0,{math:true,text:'I_2'}),'m2');
  assert.equal(resolve('15',0,{math:true,text:'15 × 16 × 0.736'}),'m2');
});

test('summer 2018 A has the full original sequence including the continuation of Q3',()=>{
  assert.deepEqual(paper.map(q=>q.number),[1,2,3,4,5,6,7,8]);
  assert.deepEqual(paper.flatMap(q=>q.original.map(o=>o.page)),[2,3,4,5,6,7,8,9,10]);
  const sitting=JSON.parse(read('content/exams/catalog.json')).papers.find(q=>q.id==='summer-a' && q.year===2018);
  assert.deepEqual(sitting.codes,[90624]);
  assert.ok(sitting.source.includes('90624312018'));
  assert.equal(sitting.instructions,'4 שעות · בוחרים 5 מתוך 8 שאלות · 20 נקודות לשאלה');
});

test('summer 2018 A sizes the conductor by ampacity and computes losses with load current, using a per-phase T',()=>{
  const U=36000,I=33e6/.88/U/Math.sqrt(3);
  const table=[[120,411,12],[150,477,15.8],[185,544,17.5],[240,641,20.3],[300,747,22.5]];
  const [area,rating,d]=table.find(([,rating])=>rating>=I);
  assert.equal(rating,641);
  answer(7,'I ≈ '+I.toFixed(2)+' A');
  answer(7,'A = '+area+' mm²');
  answer(7,'<bdi dir="ltr">d = '+d+' mm</bdi>');
  // Use mm throughout the geometry, and derive the per-phase losses from both arms.
  const g=Math.log(3000/(d/2))/Math.LN10;
  const halfR=6000/(57*area),halfX=6*(.144*g+.016),C=12*.0242/g;
  answer(7,'Z/2 ≈ '+halfR.toFixed(5)+' + j'+halfX.toFixed(5)+' Ω');
  answer(7,'C ≈ '+C.toFixed(5)+' μF');
  const qL=6*halfX*I**2/1000,qC=U**2*2*Math.PI*50*C*1e-9;
  answer(7,'ΔP ≈ '+(6*halfR*I**2/1000).toFixed(2)+' kW');
  answer(7,'ΔQ<sub>L</sub> ≈ '+qL.toFixed(2)+' kvar');
  answer(7,'ΔQ<sub>C</sub> ≈ '+qC.toFixed(2)+' kvar');
  assert.ok(solution(7).includes((2*Math.PI*50*C).toFixed(2)+' μS'));
  assert.ok(solution(7).includes((qL-qC).toFixed(2)+' kvar'));
  const {resolve}=guideFor(id(7));
  assert.equal(resolve('300',0),'larger');
  assert.equal(resolve('300',1),'spacing');
  assert.equal(resolve('3',1,{root:true}),'root');
  assert.equal(resolve('3',2,{math:true,text:'Delta P'}),'phases');
  assert.equal(resolve('20.3',0),'column');
});

test('summer 2018 A matches transformer CTs by apparent power and explains the residual',()=>{
  const S=Math.sqrt(3)*170e3*50,ideal=S/(Math.sqrt(3)*22e3);
  const options=[50,100,200,300,400,500,800,1200,1500];
  const chosen=options.reduce((a,b)=>Math.abs(a-ideal)<Math.abs(b-ideal)?a:b);
  answer(8,'A2 = '+chosen+'/1 A');
  const {resolve}=guideFor(id(8));
  assert.equal(resolve(ideal.toFixed(2),1),'ideal');
  assert.equal(resolve(String(chosen),1),'choice');
  assert.equal(resolve('50',1),'ct1');
  for(const v of [ideal.toFixed(2),(ideal/chosen).toFixed(5),(1-ideal/chosen).toFixed(5)])
    assert.ok(solution(8).includes(v),v);
  for(const term of ['87T','הסטת המופע','קצר מחוץ לתחום','מרווח בידוד','ממסר סף','עליית לחץ פתאומית'])
    assert.ok(solution(8).includes(term),term);
});
