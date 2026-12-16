import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guideFor} from '../assets/number-sources.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';
import {regular} from '../assets/concepts-spring-a-2025.mjs';
import {concepts as reform} from '../assets/concepts-reform-2025.mjs';
import {springB} from '../assets/concepts-spring-b-2025.mjs';
import {springBReform} from '../assets/concepts-spring-b-reform-2025.mjs';
import {summerA} from '../assets/concepts-summer-a-2025.mjs';
import {summerB} from '../assets/concepts-summer-b-2025.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const papers={'spring-a':regular,'spring-a-reform':reform,'spring-b':springB,
  'spring-b-reform':springBReform,'summer-a':summerA,'summer-b':summerB};
const questions=name=>JSON.parse(read('content/exams/2025/'+name+'.json'));
const last=(name,n)=>papers[name].get('2025-'+name+'-'+n).at(-1);

test('every 2025 explanation opens at one anchor in the correct paper and is available in the reading page',()=>{
  let count=0,lessons=0,steps=0;
  for(const [name,map] of Object.entries(papers)){
    const bank=questions(name);
    assert.equal(map.size,bank.length);
    for(const q of bank){
      const id='2025-'+name+'-'+q.number,items=map.get(id);
      const interactive=withConcepts(q.solution,id);
      const reading=read('exams/2025/'+name+'/'+q.number+'/index.html');
      count++;
      assert.equal(interactive.split('class="concept-slot"').length-1,items.length,id);
      for(const item of items){
        lessons++;
        steps+=item.states.length;
        for(const html of [interactive,reading]){
          assert.equal(html.split('<summary>'+item.title+'</summary>').length,2,id+' '+item.title);
          if(item.check)assert.ok(html.includes(item.check.answer),id);
        }
        const shapes=item.states.map(s=>s.art.replace(/<text\b[\s\S]*?<\/text>|aria-label="[^"]*"|#[\da-f]{6}/gi,''));
        assert.equal(new Set(shapes).size,shapes.length,id+' '+item.title);
      }
    }
  }
  assert.equal(count,52);
  assert.ok(lessons>=138 && steps>=315);
});

test('spring versions preserve the plan shape and size the reactor at maximum voltage',()=>{
  for(const [name,shape] of [['spring-a','רדיוס'],['spring-a-reform','חצי אלכסון']]){
    assert.ok(last(name,8).states[0].note.includes(shape));
    const v=1.1*400;
    const added=Math.sqrt((v/(Math.sqrt(3)*15))**2-0.30041**2)-5.99145;
    assert.ok(last(name,2).states[1].art.includes(added.toFixed(2)));
    const fault=2*23.5117*Math.cos(Math.PI/6);
    const states=last(name,7).states;
    assert.ok(states[1].art.includes(fault.toFixed(2)));
    assert.match(states[2].art,/CTΣ ≈ 0 A/);
  }
});

test('spring 2025 uses the course voltage factor once, including peak, reactor and ring calculations',()=>{
  const v=1.1*400, phase=v/Math.sqrt(3);
  const xg=0.11*6.9**2/(3/0.8)/2;
  const ia=1.1*6.9/(Math.sqrt(3)*xg);
  const rt=23*400**2/3500**2;
  const xt=Math.sqrt((.08*400**2/3500)**2-rt**2);
  const xb=xt+xg*(400/6900)**2*1000;
  const ib=phase/Math.hypot(rt,xb);
  const targetX=Math.sqrt((phase/15)**2-rt**2);
  const tau=(targetX/(2*Math.PI*50*rt))*1000;
  const x1=xt+targetX-xb, x2=xt, shared=xb-xt;
  // Both branch currents have the denominator Z1 Z2 + j Xg (Z1 + Z2).
  const denominator=Math.hypot(rt**2-x1*x2-shared*(x1+x2),rt*(x1+x2+2*shared));
  for(const edition of ['', '-reform']){
    const name='spring-a'+edition, b='spring-b'+edition;
    const {solution}=questions(name)[1], answer=solution.split('<h3>דרך הפתרון')[0];
    const guide=guideFor('2025-'+name+'-2');
    for(const [value,source] of [[ia.toFixed(5),'ia'],[(ia*Math.SQRT2*2).toFixed(2),'peak'],
      [ib.toFixed(2),'ib'],[(targetX-xb).toFixed(5),'coil440'],
      [(phase*Math.hypot(rt,x1)/denominator).toFixed(2),'split'],
      [(phase*Math.hypot(rt,x2)/denominator).toFixed(2),'split']]){
      assert.ok(solution.includes(value),name+' '+value);
      assert.equal(guide.resolve(value,1),source);
    }
    assert.ok(answer.includes(ib.toFixed(2)));
    assert.ok(answer.includes((ia*Math.SQRT2*2).toFixed(2)));
    if(edition){
      assert.ok(answer.includes(tau.toFixed(1)));
      assert.ok(solution.includes(Math.round(100*Math.exp(-100/tau))+'%</text>'));
      assert.ok(solution.includes('L140 '+(155-120*Math.exp(-100/tau)).toFixed(2)));
    }
    const [,ring,transformer]=questions(b);
    const zRing=(edition?56:15*645/660)*Math.hypot(1000/58/(edition?50:70),0.1);
    const za=edition?Math.hypot(2.652,Math.sqrt(12**2-2.352**2)+160/350+1.2):Math.hypot(3.81572,11.00420);
    for(const [q,z] of [[ring,zRing],[transformer,za]]){
      const result=(phase/z).toFixed(2);
      assert.ok(q.solution.split('<h3>דרך הפתרון')[0].includes(result),b+' '+result);
      assert.equal(guideFor('2025-'+b+'-'+q.number).resolve(result,1),'ik');
    }
  }
});

test('summer examples retain precision through current sharing and complex subtraction',()=>{
  const z=Math.hypot(2.048/2,1.28+Math.sqrt(8.96**2-2.048**2)/2);
  const amps=440000/(Math.sqrt(3)*z);
  const solution=questions('summer-a').find(q=>q.number===4).solution;
  for(const [i,paths] of [6,1].entries()){
    const area=(amps*Math.sqrt(0.5)/(115*paths)).toFixed(2);
    assert.ok(solution.includes(area));
    assert.ok(last('summer-a',4).states[i].art.includes(area));
  }
  const voltage=Math.hypot(13.977-6.315,17.821-11.317);
  assert.ok(last('summer-b',6).states[1].art.includes(voltage.toFixed(2)));
});

test('the corrected cable area still opens both the calculation and the number explanation',()=>{
  const id='2025-summer-a-4',guide=guideFor(id);
  const solution=questions('summer-a').find(q=>q.number===4).solution;
  const tex=[...solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)]
    .find(([,s])=>s.includes('45.40'))[1];
  assert.match(formulaHelp(tex,id),/375–376/);
  const key=guide.resolve('45.40',3);
  assert.equal(key,'split');
  assert.ok(guide.cards[key].lines.some(line=>line.includes('45.40')));
  assert.match(guide.cards.k.source,/376/);
});
