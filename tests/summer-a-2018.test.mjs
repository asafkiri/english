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
  for(const n of [1,2]){
    const q=paper.find(q=>q.number===n), rendered=withConcepts(q.solution,id(n));
    const page=read('exams/2018/summer-a/'+n+'/index.html');
    assert.equal(q.page,n+1);
    assert.equal(q.original[0].page,q.page);
    assert.ok(page.includes('90624312018') && page.includes('q'+n+'-p'+q.page+'.webp'));
    assert.equal(occurrences(rendered,'class="worked-part"'),4);
    assert.equal(occurrences(rendered,'class="worked-result"'),4);
    assert.equal(occurrences(rendered,'data-view='),4);
    const items=summerA18.get(id(n));
    assert.equal(items.length,n===1?8:6);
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
    assert.equal(expressions.length,n===1?36:35);
    for(const [,tex] of expressions) assert.match(formulaHelp(tex,id(n)),/פברואר 2026/,tex);
    assert.equal(occurrences(page,'class="formula-help"'),expressions.length);
  }
});

test('number explanations keep units, repeated values, and original crops distinct',()=>{
  for(const n of [1,2]){
    const {cards}=guideFor(id(n));
    const {width,height}=paper.find(q=>q.number===n).original[0];
    for(const card of Object.values(cards)){
      assert.ok(card.label && card.why && card.source);
      for(const target of card.links)assert.ok(cards[target],target);
      if(!card.crop)continue;
      const [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*height/width,card.label);
    }
  }
  const q1=guideFor(id(1)),q2=guideFor(id(2));
  assert.equal(q1.resolve('10',0,{math:true,text:'X_G'}),'generator');
  assert.equal(q1.resolve('10',0,{math:true,text:'161^2/10'}),'one');
  assert.equal(q1.resolve('10',1),'lines');
  assert.equal(q1.resolve('6',2,{math:true,text:'X_{45}'}),'twins');
  assert.equal(q1.resolve('6',2,{after:' מגה־וולט־אמפר'}),'twins');
  assert.equal(q1.resolve('6',2,{after:' ק״מ'}),'last');
  assert.equal(q2.resolve('3',1,{root:true}),'root');
  assert.equal(q2.resolve('3',1,{math:true}),'x');
  assert.equal(q2.resolve('10',0,{math:true,text:'10^3'}),null);
});

test('fault levels from short-circuit powers, parallel lines, and a separate peak factor',()=>{
  const amps=(kv,z)=>1000*kv/(Math.sqrt(3)*z);
  const shortPower=1/(.10/25+.08/10);
  const k=161**2/shortPower, r=10*.70/2, x=k+10*.35/2;
  const rm=r*(22/161)**2+6*.70;
  const xm=x*(22/161)**2+22**2*.07/12+6*.35;
  const rms=amps(22,Math.hypot(rm,xm));
  answer(1,'Iₖ(K) ≈ '+amps(161,k).toFixed(2)+' A');
  answer(1,'Iₖ(L) ≈ '+amps(161,Math.hypot(r,x)).toFixed(2)+' A');
  assert.equal((rm/xm).toFixed(4),'0.3963');
  assert.equal(rms.toFixed(2),'1097.03');
  for(const factor of [1.30,1.41-(rm/xm-.3)*1.1])
    answer(1,'iₚ ≈ '+(rms*Math.SQRT2*factor/1000).toFixed(2)+' kA');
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
