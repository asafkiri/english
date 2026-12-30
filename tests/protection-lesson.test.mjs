import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import {chapters,exercises,checks,lessonRows,plateValues} from '../assets/protection-intro.mjs';
import {visualMarkup,figures} from '../assets/protection-visuals.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';
import {formulaHelp} from '../assets/formula-sources.mjs';
import '../assets/search.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const id='2026-summer-a-8',route='#/exams/2026/summer-a/8';
const q=JSON.parse(read('content/exams/2026/summer-a.json')).find(q=>q.number===8);
const images=q.original.map(({page})=>({getAttribute:()=> 'content/exams/2026/originals/summer-a/q8-p'+page+'.webp'}));
const node=html=>({textContent:html.replace(/<[^>]*>/g,'').trim()});
const elements=(html,tag)=>[...html.matchAll(new RegExp('<'+tag+'(?: [^>]*)?>(.*?)</'+tag+'>','gs'))].map(m=>m[1]);
const lists=elements(q.prompt,'ol').map(html=>({children:elements(html,'li').map(node)}));
const table=elements(elements(q.prompt,'tbody')[0],'tr').map(html=>({cells:elements(html,'td').map(node)}));
const host={querySelectorAll:s=>s==='.bank-reading > ol'?lists:s==='.bank-reading table tbody tr'?table:[]};
const parts=Object.fromEntries(q.solution.split('<details class="worked-part">').slice(1).map(section=>{
  const lines=[...section.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,eq])=>
    eq.replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  const refs=[...section.matchAll(/<p class="worked-ref">(.*?)<\/p>/gs)].map(m=>node(m[1]));
  const answer=node(section.match(/class="worked-answer-text">(.*?)<\/span>/s)[1]);
  const link={closest:()=>refs[1],getAttribute:()=>section.match(/<a href="([^"]+)"/)[1]};
  return [section.match(/<summary>(.)/)[1],{lines,ref:refs[0].textContent,answer,section,node:{querySelector:()=>link}}];
}));
const groups=chapters.map(ch=>lessonRows(ch,parts,host).rows);
const rows=groups.flat(),byView=Object.fromEntries(rows.map(r=>[r.view,r]));
const art=view=>visualMarkup(byView[view],images);

test('Summer A Q8 links to the written solution and the narrated player',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  assert.deepEqual(exercises.map(x=>x.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.ok(globalThis.studySearch.destinations('קריינות קיץ 2026 מועד א שאלה '+id.split('-').at(-1),topics,null,examLessons,examResources).some(x=>x.href===route+'?lesson=1'));
  assert.ok(read('exams/2026/summer-a/8/index.html').includes(route+'"'));
  const find=s=>globalThis.studySearch.destinations(s,topics,null,examLessons,examResources).map(x=>x.href);
  for(const term of ['קייץ מועד א 2026 שאלה 8','קיץ 2026 א תרגיל 8','קיץ מועד א 2026 שאלה מספר 8'])
    assert.equal(find(term)[0],route,term);
  for(const term of ['סליל פטרסן','דרגת שנאי','נתק PEN','התקנה ללא מובל','תקנה 71'])assert.equal(find(term)[0],route,term);
  assert.equal(find('קיץ 2026 מועד ב שאלה 8')[0],'#/exams/2026/summer-b/8');
  assert.equal(find('שיעור פרטי 8')[0],'#/power-systems/8/first-steps');
  assert.equal(find('טבלה 90.8')[0],'#/exams/2026/summer-a/5');
});

test('Every part has an original stem, a four-choice prompt with tailored feedback and the shared result',()=>{
  assert.equal(rows.length,48);
  assert.equal(Object.keys(byView).length,rows.length);
  assert.equal(Object.keys(checks).length,7);
  const order={א:'systems bond',ב:'switching',ג:'conduit',ד:'star coil',ה:'motor sleeves',ו:'plate direction tap test'};
  for(const [i,letter] of Object.keys(order).entries()){
    const chaptersHere=chapters.filter(c=>c.letter===letter);
    const partsHere=chaptersHere.map(c=>groups[chapters.indexOf(c)]);
    assert.equal(chaptersHere.map(c=>c.key).join(' '),order[letter]);
    assert.ok(chaptersHere.every((c,n)=>checks[c.key]||partsHere[n][0].check));
    assert.deepEqual(partsHere.map(p=>!!p.at(-1).result),partsHere.map((_,n)=>n<partsHere.length-1));
    const section=partsHere.flat();
    assert.equal(section[0].view,'scan'+'ABCDEF'[i]);
    assert.equal(section.at(-1).view,'pick'+'ABCDEF'[i]);
    const prompts=section.filter(r=>r.check);
    assert.equal(prompts.length,1);
    const {options,correct,feedback}=prompts[0].check;
    assert.equal(new Set(options).size,4);
    assert.equal(correct+1,[3,1,2,4,1,2][i]);
    assert.match(art(section.at(-1).view),new RegExp('אפשרות '+(correct+1)));
    assert.equal(new Set(feedback).size,4);
    assert.ok(feedback.every(s=>s.length>25));
  }
  const amended={...parts,א:{...parts.א,answer:node('אפשרות 1')}};
  assert.equal(lessonRows(chapters[0],amended,host).rows[0].check.correct,0);
});

test('Q8 uses both original pages, all shared concept steps, the two interactive figures and valid equations',()=>{
  const original=summerA26.get(id);
  assert.deepEqual(groups.map(g=>g.length),[3,4,5,5,5,5,3,3,4,4,4,3]);
  for(const r of rows){
    assert.ok(r.note&&r.label&&r.source,r.view);
    for(const eq of r.math)katex.renderToString(eq,{throwOnError:true,strict:'ignore'});
    if(figures[r.view]){
      const [letter,index]=figures[r.view];
      assert.ok(parts[letter].section.includes('data-view="v'+index+'"'));
    }else{
      const html=art(r.view);
      assert.match(html,/<svg/,r.view);
      assert.doesNotMatch(html,/NaN|Infinity|undefined/,r.view);
      if(/^(scan|pick)[A-D]$/.test(r.view))assert.match(html,/q8-p9\.webp/);
      if(/^(scan|pick)[EF]$|^bridge$|^row(Old|New)$/.test(r.view))assert.match(html,/q8-p10\.webp/);
    }
  }
  original.forEach((concept,n)=>concept.states.forEach((s,i)=>assert.equal(art('bank'+n+i),s.art)));
  assert.deepEqual(Object.keys(figures).sort(),['newBridge','oldBridge','partial','tuned']);
  assert.match(byView.bank02.source,/39.*136.*49.*141/);
  assert.match(byView.bank11.source,/71.*147/);
  assert.match(byView.bank21.source,/12.*249/);
  assert.match(byView.bank41.source,/06-1-01.*2003/);
  assert.match(byView.bank41.more,/docs.iec-hamaagal.co.il/);
  assert.match(byView.pickE.source,/277–278.*249/);
});

test('Q8 distinguishes healthy phase charging current, capacitive fault current, and compensation',()=>{
  const [residual]=parts.ד.lines;
  assert.match(byView.cancel.source,/פברואר 2026.*22/);
  assert.deepEqual(byView.cancel.math,[String.raw`I_{CK}=3\cdot I_C`,'I_L=I_{CK}']);
  assert.deepEqual(byView.partial.math,[residual]);
  assert.match(residual,/I_\{CK\}-I_L/);
  const proof=formulaHelp(residual,id);
  assert.match(proof,/I_\{CK\}=3\\cdot I_C/);
  assert.doesNotMatch(proof,/I_C-I_L/);
  const examples=[...parts.ד.section.matchAll(/(\d+) − (\d+) = (\d+) A/g)];
  assert.equal(examples.length,2);
  for(const [,c,l,result] of examples)assert.equal(Math.abs(Number(c)-Number(l)),Number(result));
  assert.match(parts.ד.section,/CK<\/tspan>/);
  assert.match(art('cancel'),/CK<\/tspan>/);
});

test('Q8 checks every possible bridge at constant supply against the nameplate, independently of answer order',()=>{
  const d=plateValues(parts.ו,host);
  assert.match(byView.change.source,/פברואר 2026.*21/);
  assert.equal(d.measured,410);
  assert.equal(d.desired,400);
  assert.equal(d.oldLink,'4–7');
  assert.equal(d.old,22000);
  assert.equal(d.next,22550);
  assert.equal(d.factor,d.measured/d.desired);
  assert.equal(d.step,550);
  assert.equal(d.pct,2.5);
  assert.equal(d.next*100,d.old*(100+d.pct));
  assert.equal(d.verified,d.measured*d.old/d.next);
  const predictions=table.map(({cells})=>[cells[0].textContent,410*22e3/parseInt(cells[1].textContent.replace(',',''))]);
  assert.deepEqual(predictions.filter(([,v])=>Math.abs(v-400)<.01),[['4–6',400]]);
  assert.equal(d.nextLink,byView.rowNew.check.options[byView.rowNew.check.correct]);
  assert.equal((410*22e3/d.lower).toFixed(2),'420.51');
  assert.equal(byView.change.math[0],String.raw`K_x=\frac{U_1(1\pm\frac{n\,a\%}{100})}{U_2}=\frac{U_A}{U_B+\Delta U_{TR}}`);
  assert.equal(byView.turns.math[0],byView.change.math[0]);
  assert.deepEqual(byView.bank50.math,parts.ו.lines.slice(1,3));
  assert.deepEqual(byView.ratio.math,parts.ו.lines.slice(3,5));
  assert.ok(parts.ו.lines.every(eq=>rows.some(r=>r.math.includes(eq))));
});
