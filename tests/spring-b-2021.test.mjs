import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {withConcepts} from '../assets/exam-concepts.mjs';
import {springB21} from '../assets/concepts-spring-b-2021.mjs';
import {guideFor} from '../assets/number-sources.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2021/spring-b.json'));
const count=(html,needle)=>html.split(needle).length-1;
const answer=(n,expected)=>assert.ok(paper[n-1].solution.includes(expected),'Q'+n+' missing '+expected);

test('90624 spring 2021 B keeps each original page, every rubric part and the same explanations in both views',()=>{
  assert.deepEqual(paper.map(q=>q.number),[1,2,3,4,5,6,7,8]);
  assert.deepEqual(paper.map(q=>q.page),[2,3,3,4,4,5,5,6]);
  for(const q of paper){
    const n=q.number, id='2021-spring-b-'+n;
    const reading=read('exams/2021/spring-b/'+n+'/index.html');
    const marked=withConcepts(q.solution,id);
    const parts=[4,4,3,3,2,3,2,2][n-1];
    const expressions=[...q.solution.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)];
    assert.ok(reading.includes('90624912021') && reading.includes('q'+n+'-p'+q.page+'.webp'));
    for(const html of [reading,marked]){
      assert.equal(count(html,'class="worked-part"'),parts);
      assert.equal(count(html,'class="worked-result"'),parts);
      for(const item of springB21.get(id)) {
        assert.equal(count(html,'<summary>'+item.title+'</summary>'),1);
        assert.ok(html.includes(item.check.answer));
      }
    }
    assert.ok(expressions.length);
    assert.equal(count(reading,'class="formula-help"'),expressions.length);
    for (const [,tex] of expressions) assert.match(formulaHelp(tex,id),/class="formula-ref"/,tex);
    const {cards}=guideFor(id);
    for(const card of Object.values(cards)) {
      for(const key of card.links) assert.ok(cards[key],id+' '+key);
      if (!card.crop) continue;
      const {height,width}=q.original[0], [x,y,w,h]=card.crop;
      assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=480 && y+h<=480*height/width,card.label);
      assert.equal(card.source,'השאלה המקורית · עמ׳ '+q.page);
    }
  }
});

test('fault in E uses two phase impedances and a separate maximum for the breaker',()=>{
  const r=0.15*0.4+15*0.3*(400/22000)**2;
  const x=4*0.035+15*0.6*(400/22000)**2+400**2*(0.1/2500000+0.06/1000000);
  const z=Math.hypot(r,x), i=400/(2*z);
  for(const val of [i,440/(Math.sqrt(3)*z),Math.SQRT2*1.31*i/1000]) answer(4,val.toFixed(2));
  for(const k of [1,2]) answer(4,(k*i*400/(3*161000)).toFixed(3));
  assert.equal(guideFor('2021-spring-b-4').resolve('400',0,{math:true,text:'X_{L2}=0.035 · 400/100'}),'line2');
});

test('spring B numerics distinguish active motors, commercial sizes and conditional limits',()=>{
  const tan=c=>Math.tan(Math.acos(c)), line=Math.sqrt(3)*0.4;
  answer(1,(6*2500/(120*230*0.95)).toFixed(3));
  const p=25*0.736/0.87;
  answer(2,(Math.hypot(9*p,7*p*tan(0.87)-30)/line).toFixed(2));
  const b=25*tan(0.9)-12.5,c=10.5*tan(0.7);
  const terms=[[15,10,16],[Math.hypot(35.5,b+c),100,35],[Math.hypot(25,b),110,25],[15,80,16]];
  answer(3,terms.reduce((sum,[s,l,a])=>sum+3*(s/line)**2*l/(57*a),0).toFixed(2));
  assert.ok(3*253*0.91*0.85<630 && 4*253*0.91*0.8>630);
  answer(5,(3*(400/line)**2*100/(34*4*240)).toFixed(2));
  answer(6,(3*736/(230*.87)).toFixed(2));
  answer(6,(230/72).toFixed(2));
  answer(6,'תקנה 68(2)');
  const qt=1850*tan(0.88)+1500*tan(0.9);
  const drop=(qt*0.00384+(3350*200+1500*300)/(57*2400)+qt*0.007+1500*tan(0.9)*0.0105)/0.4;
  for(const n of [0,14,15]) answer(7,(400*21/(22*(1-0.015*n))-drop).toFixed(2));
  const u=20*0.736/0.9, total=5*u+100;
  answer(8,(Math.hypot(total,5*u*tan(0.88)+100*tan(0.87))/line).toFixed(2));
  answer(8,((90*u+32.5*50)/total).toFixed(2));
  answer(8,((70*u+14*50)/total).toFixed(2));
});

test('Q4 separates starting current, two-phase motor contribution, bus limit and breaker duty', async ()=>{
  const rated=100*736/(Math.sqrt(3)*400*0.88*0.87);
  const start=6*rated, motor=400/(2*(400/Math.sqrt(3)/start));
  const network=400/(2*Math.hypot(0.06+4.5/55**2,0.14+9/55**2+0.016));
  for(const val of [rated,start,motor,network+motor,1.1*start,Math.SQRT2*motor]) answer(4,val.toFixed(2));
  const sum=network+start, peak=Math.SQRT2*1.31*sum;
  const [,partA,,partC]=paper[3].solution.split('class="worked-part"');
  const combined=network+motor, estimate=Math.SQRT2*1.31*combined;
  for(const v of ['קירכהוף','נוסחה 98',combined.toFixed(2),sum.toFixed(2)]) assert.ok(partA.includes(v),v);
  for(const v of [combined.toFixed(4),estimate.toFixed(0),(estimate/1000).toFixed(2)]) assert.ok(partC.includes(v),v);
  assert.ok(!partC.includes('1173.35+832.54'));
  for(const value of [sum.toFixed(2),peak.toFixed(0),(peak/1000).toFixed(2)]) answer(4,value);
  answer(4,String.raw`I_{K\Sigma}=I_K+I_{st}`);
  answer(4,'השורה שמתחת לטבלת מקדם ההלם');
  answer(4,'הגבול העליון');
  answer(4,'הנחת חישוב');
  assert.ok(!/מרצה|מתרגל|שיטת הקורס|בכיתה/.test(paper[3].solution));
  const id='2021-spring-b-4', {resolve}=guideFor(id);
  assert.equal(resolve('6',0,{math:true,text:'I_{st}=6'}),'factor');
  assert.equal(resolve('6',0,{math:true,text:'X_2=6'}),'second');
  assert.equal(resolve('6',0,{after:' kA'}),'rating');
  assert.equal(resolve('721.00',0,{math:true}),'motor2');
  assert.equal(resolve(sum.toFixed(4),2,{math:true}),'sumStart');
  assert.equal(resolve((peak/1000).toFixed(2),2,{math:true}),'peakApprox');
  const flow=springB21.get(id).find(item=>item.at.startsWith('איזה זרם')).states;
  assert.deepEqual(flow.map(s=>s.label),['לפני הקצר','קצר בפסי E לפני הניתוק','לאחר פתיחת SW1']);
  assert.match(flow[0].art,/M279 149L279 180/);
  assert.match(flow[1].art,/M279 174L279 149/);
  assert.match(flow[2].art,/אין זרם/);
  assert.doesNotMatch(flow[2].art,/M279 (149L279 180|174L279 149)/);
  const path=springB21.get(id).find(item=>item.at.startsWith('בודקים את כושר'));
  assert.deepEqual(path.states.map(s=>s.label),['מפסק פתוח','מנוע פועל','קצר אחרי המפסק']);
  for(const [i,flow] of ['אין זרם','תרומת המנוע','תרומת הרשת'].entries()) assert.ok(path.states[i].art.includes(flow));
  await import('../assets/search.js');
  const m=JSON.parse(read('content/catalog.json')), catalog=JSON.parse(read('content/exams/catalog.json'));
  for(const q of ['תרומת המנוע','זרם חוזר מהמנוע']) {
    assert.equal(globalThis.studySearch.destinations(q,m.topics,catalog,m.examLessons,m.examResources)[0]?.href,'#/exams/2021/spring-b/4');
  }
});
