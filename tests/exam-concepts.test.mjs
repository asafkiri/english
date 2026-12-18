import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {concepts} from '../assets/concepts-reform-2025.mjs';
import {regular} from '../assets/concepts-spring-a-2025.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

import {springB} from '../assets/concepts-spring-b-2025.mjs';
import {springBReform} from '../assets/concepts-spring-b-reform-2025.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2025/spring-a-reform.json'));
test('each concept has a unique anchor, a diagram, a source and a readable static alternative',()=>{
  assert.equal(concepts.size,9);
  for(const q of paper){
    const id='2025-spring-a-reform-'+q.number;
    const items=concepts.get(id);
    const html=withConcepts(q.solution,id);
    const page=read('exams/2025/spring-a-reform/'+q.number+'/index.html');
    assert.equal(items.length,[1,2,2,2,3,1,2,2,2][q.number-1]);
    assert.equal(html.split('class="concept-slot"').length-1,items.length,id);
    assert.ok(page.includes('assets/concept-window.mjs'));
    for(const item of items){
      assert.ok(item.book.includes('עמ׳'));
      for(const state of item.states){
        assert.match(state.art,/<svg [^>]+role="img" aria-label="[^"]+"/);
        assert.ok(state.note.length>10);
        assert.ok(page.includes(state.note));
      }
      assert.ok(html.includes('<summary>'+item.title+'</summary>'));
      assert.ok(page.includes('<summary>'+item.title+'</summary>'));
    }
    assert.equal(withConcepts(q.solution,'2025-spring-b-'+q.number),q.solution);
    assert.equal(withConcepts(q.solution+q.solution,id),q.solution+q.solution);
  }
});
test('TT distinguishes the electrode limit from the fault loop and the neutral break',()=>{
  const [tt,rcd]=concepts.get('2025-spring-a-reform-5');
  assert.match(tt.book,/141.*49.*137–138/);
  assert.equal(tt.states[0].art.match(/0.5 Ω/g).length,2);
  assert.doesNotMatch(tt.states[0].art,/concept-flow/);
  assert.deepEqual(tt.states.map(s=>s.label),['זיהוי TT','השוואה לאיפוס','הפעל תקלה']);
  assert.match(tt.states[0].note,/נקודה <bdi>B/);
  assert.doesNotMatch(tt.states[1].art,/concept-flow/);
  assert.match(tt.states[1].art,/PEN/);
  assert.match(tt.states[2].art,/concept-flow/);
  assert.match(tt.book,/152, איור 2.*151 באיור 1/);
  assert.match(tt.book,/112.*113/);
  assert.match(rcd.states[0].note,/בהיעדר זליגה/);
  assert.match(rcd.states[1].note,/מחוץ לטבעת/);
});

test('the answer shortcut identifies exactly one matching term in this paper',()=>{
  for(const [number,term] of [[1,'TN-C-S'],[5,'TT']]){
    const id='2025-spring-a-reform-'+number;
    const html=withConcepts(paper[number-1].solution,id);
    assert.ok(html.includes('data-answer-term="'+term+'"'));
    const answers=html.split('<h3>דרך הפתרון</h3>')[0];
    assert.equal(answers.split('>'+term+'</bdi>').length,2);
    assert.ok(read('exams/2025/spring-a-reform/'+number+'/index.html').includes('data-answer-term="'+term+'"'));
  }
});

test('figure 5 has only two vertical earth leads in TT, including during a fault',()=>{
  const [tt]=concepts.get('2025-spring-a-reform-5');
  const [normal,comparison,fault]=tt.states.map(s=>s.art);
  // Check all solid green paths, including unlabelled ones. This also catches
  // a stray segment added to the same path as one of the earth leads.
  const paths=art=>[...art.matchAll(/<path d="([^"]+)" fill="none" stroke="#00735d"[^>]*>/g)]
    .map(m=>m[1]).filter(d=>!d.includes('h30m-25 5h20m-15 5h10'));
  for(const art of [normal,fault]){
    assert.deepEqual(paths(art),['M35 140V218','M335 168V218']);
    assert.doesNotMatch(art,/pen-bond|>PEN</);
    assert.match(art,/M35 140H302"/); // neutral ends at Z1, short of the body
    assert.match(art,/M335 83V168"/); // body touches the local PE
  }
  assert.deepEqual(paths(comparison),['M35 140V218','M335 168V218','M155 140V180H335']);
  assert.match(comparison,/data-conductor="pen-bond"/);
  assert.match(fault,/L335 96V251H35V140[^>]*class="concept-flow"/);
});

test('the neutral break at B is visible only in the broken-neutral example',()=>{
  const [,rcd]=concepts.get('2025-spring-a-reform-5');
  assert.match(rcd.states[0].art,/M46 134H83M101 134H264/);
  assert.match(rcd.states[1].art,/M46 134H264/);
});

test('90624 has a unique anchor, source and static fallback for each explanation',()=>{
  const questions=JSON.parse(read('content/exams/2025/spring-a.json'));
  assert.equal(regular.size,9);
  for(const q of questions){
    const id='2025-spring-a-'+q.number;
    const items=regular.get(id);
    const html=withConcepts(q.solution,id);
    const page=read('exams/2025/spring-a/'+q.number+'/index.html');
    assert.equal(items.length,[2,2,2,2,3,1,2,3,2][q.number-1]);
    assert.equal(html.split('class="concept-slot"').length-1,items.length,id);
    assert.equal(withConcepts(q.solution+q.solution,id),q.solution+q.solution);
    assert.equal(withConcepts(q.solution,'2025-spring-b-'+q.number),q.solution);
    assert.ok(page.includes('assets/concept-window.mjs'));
    for(const item of items){
      assert.match(item.book,/עמ׳/);
      assert.doesNotMatch(item.book,/97162/);
      assert.ok(page.includes('<summary>'+item.title+'</summary>'));
      if(item.answerTerm){
        const answers=html.split('<h3>דרך הפתרון</h3>')[0];
        assert.equal(answers.split('>'+item.answerTerm+'</bdi>').length,2);
      }
      for(const state of item.states){
        assert.match(state.art,/<svg [^>]+role="img" aria-label="[^"]+"/);
        assert.ok(page.includes(state.note));
      }
    }
  }
});

test('shared protection diagrams keep the verified connections in both papers',()=>{
  const [tt,rcd]=regular.get('2025-spring-a-5');
  const [otherTT,otherRCD]=concepts.get('2025-spring-a-reform-5');
  assert.deepEqual(tt.states,otherTT.states);
  assert.deepEqual(rcd.states.slice(1),otherRCD.states);
  assert.match(rcd.states[0].art,/M46 134H264/);
  assert.doesNotMatch(rcd.states[0].art,/concept-flow/);
  assert.deepEqual(regular.get('2025-spring-a-1')[1].states,concepts.get('2025-spring-a-reform-1')[0].states);
  assert.match(regular.get('2025-spring-a-1')[0].book,/231.*35/);
  assert.match(regular.get('2025-spring-a-8')[1].book,/34.*230/);
});

test('90624 uses its own voltage assumption, motor factor, phase, route and daily energy',()=>{
  const states=n=>regular.get('2025-spring-a-'+n)[0].states;
  assert.match(states(2)[0].art,/42.35 kA/);
  assert.match(states(2)[1].note,/10.9415/);
  assert.match(states(4)[1].art,/280 kW/);
  assert.match(states(7)[0].art,/נקודת הכוכב מבודדת/);
  assert.match(states(7)[1].art,/M180 52L110 92/);
  assert.match(states(7)[2].art,/M180 52L110 173/);
  assert.match(states(8)[1].art,/90 \+ 10 = 100 m/);
  assert.match(states(9)[1].art,/3280 kWh.*0.8161/);
  assert.match(concepts.get('2025-spring-a-reform-4')[0].states[1].art,/300 kW/);
  assert.match(concepts.get('2025-spring-a-reform-7')[0].states[2].art,/M40 52L110 173/);
});

test('each spring diagram has a distinct reading step and a revealable question in both editions',()=>{
  for(const [id,items] of [...concepts,...regular,...springB,...springBReform]){
    const [,paperName,n]=id.match(/^2025-(.+)-(\d+)$/);
    const q=JSON.parse(read('content/exams/2025/'+paperName+'.json'))[Number(n)-1];
    const html=withConcepts(q.solution,id);
    const page=read('exams/2025/'+paperName+'/'+n+'/index.html');
    for(const {title,states,check} of items){
      assert.ok(check.question.endsWith('?') && check.answer.length>20,title);
      for(const content of [html,page]){
        assert.ok(content.includes('<p>'+check.question+'</p><details class="concept-check"><summary>הצג תשובה והסבר</summary><p>'+check.answer+'</p>'),title);
        if(check.art)assert.ok(content.includes(check.art),title);
      }
      // Ignore colour, emphasis and the accessible description. A change
      // should still be visible in the geometry, values or on-diagram labels.
      const views=states.map(({art})=>art.replace(/ (?:aria-label|fill|stroke|stroke-width)="[^"]*"/g,''));
      assert.equal(new Set(views).size,views.length,title);
    }
  }
});

test('medical IT separates the secondary, the case terminal and the combined view in both papers',()=>{
  for(const [bank,key] of [[springB,'spring-b'],[springBReform,'spring-b-reform']]){
    const id='2025-'+key+'-4';
    const it=bank.get(id).find(item=>item.answerTerm==='IT');
    const q=JSON.parse(read('content/exams/2025/'+key+'.json'))[3];
    assert.equal(withConcepts(q.solution,id).split('<h3>דרך הפתרון')[0].split('>IT</bdi>').length,2);
    const [live,body,both]=it.states.map(s=>s.art);
    assert.match(live,/data-it="secondary"/);
    assert.doesNotMatch(live,/data-it="protective"|>PE</);
    assert.doesNotMatch(body,/data-it="secondary"/);
    for(const [art,bottom,lead] of [[body,139,'M225 139v42'],[both,174,'M268 174v42']]){
      const [,y,height]=art.match(/data-it="case"><rect x="\d+" y="(\d+)" width="\d+" height="(\d+)"/);
      assert.equal(+y + +height,bottom);
      assert.ok(art.includes('data-it="protective"><path d="'+lead+'"'));
    }
    assert.ok(both.includes(live.match(/<g data-it="secondary">.*?<\/g>/)[0]));
    for(const y of [55,137])assert.ok(both.includes('x="187" y="'+y+'" width="22" height="22"'));
    assert.match(both,/>I<.*>T</);
  }
});

test('fault paths, switching and motor leads retain the electrical distinctions',()=>{
  const tn=concepts.get('2025-spring-a-reform-1')[0];
  for(const s of tn.states)assert.match(s.art,/M163 132V197M163 180H281V160/);
  assert.match(tn.states[1].art,/V160H281V180H163V132H52/);
  const tt=concepts.get('2025-spring-a-reform-5')[0];
  assert.match(tt.states[2].art,/V251H35V140"[^>]+class="concept-flow" stroke-dasharray="9 6"/);
  const change=springBReform.get('2025-spring-b-reform-3')[4];
  for(const [i,s] of change.states.entries()){
    for(const y of [58,119,180])assert.ok(s.art.includes('M156 '+(y+(i?14:-14))+'L206 '+y+'H269'));
  }
  const motor=springB.get('2025-spring-b-6')[0];
  assert.equal(motor.states[0].art.match(/90\.26 A/g).length,3);
  assert.equal(motor.states[1].art.match(/H258c18.*?H87/g).length,3);
});

test('trace the actual circuit before changing to a voltage diagram',()=>{
  const regularSteps=springB.get('2025-spring-b-5')[0].states;
  const reformSteps=springBReform.get('2025-spring-b-reform-5')[1].states;
  for(const i of [0,1])assert.equal(regularSteps[i].art,reformSteps[i].art);
  assert.match(regularSteps[2].art,/UOB = −230.94 V/);
  assert.match(regularSteps[3].art,/UOB = 115.47 V/);
  assert.match(reformSteps[2].art,/UEB ≈ 115.47/);
  assert.equal(regular.get('2025-spring-a-7')[0].states[0].art,
    concepts.get('2025-spring-a-reform-7')[0].states[0].art);
});

test('unlabelled practice diagrams change the decisive connection in both versions',()=>{
  for(const [bank,key] of [[regular,'spring-a'],[concepts,'spring-a-reform']]){
    const {art,answer}=bank.get('2025-'+key+'-5')[0].check;
    assert.match(art,/M47 60V170M47 142H291M291 108V170/);
    assert.doesNotMatch(art,/TN-S|>TT</);
    assert.match(answer,/TN-S/);
  }
  for(const [bank,key] of [[springB,'spring-b'],[springBReform,'spring-b-reform']]){
    const {art,answer}=bank.get('2025-'+key+'-4').find(i=>i.answerTerm==='IT').check;
    assert.match(art,/M65 95H34V174M275 152V174/);
    assert.match(art,/cx="65" cy="95"/);
    assert.match(answer,/מאמצע הליפוף/);
  }
});
