import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import katex from '../assets/katex/katex.min.js';
import '../assets/search.js';
import {chapters,exercises,checks,lessonRows,visualMarkup,figures} from '../assets/road-light-intro.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const id='2026-summer-a-7',route='#/exams/2026/summer-a/7';
const q=JSON.parse(read('content/exams/2026/summer-a.json')).find(q=>q.number===7);
const images=q.original.map(({page})=>({getAttribute:()=> 'content/exams/2026/originals/summer-a/q7-p'+page+'.webp'}));

// Adapt the published solution to the parts read by the existing guided player.
const parts=Object.fromEntries(q.solution.split('<details class="worked-part">').slice(1).map(section=>{
  const lines=[...section.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(([,eq])=>
    eq.replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1').replaceAll('&lt;','<'));
  const tables=[...section.matchAll(/<tbody>(.*?)<\/tbody>/gs)].map(([,body])=>({
    closest:()=>null,querySelectorAll:()=>[...body.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([,tr])=>({
      cells:[...tr.matchAll(/<td>(.*?)<\/td>/gs)].map(([,td])=>({textContent:td.replace(/<[^>]*>/g,'')}))
    }))
  }));
  return [section.match(/<summary>(.)/)[1],{lines,node:{querySelectorAll:s=>s==='table'?tables:[]}}];
}));
const groups=chapters.map(ch=>lessonRows(ch,parts).rows);
const rows=groups.flat(),byView=Object.fromEntries(rows.map(step=>[step.view,step]));
const art=view=>visualMarkup(byView[view],images,chapters[groups.findIndex(g=>g.includes(byView[view]))]);

test('Summer A Q7 links to the written solution and the narrated player',()=>{
  const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
  assert.deepEqual(exercises.map(x=>x.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.ok(globalThis.studySearch.destinations('קריינות קיץ 2026 מועד א שאלה '+id.split('-').at(-1),topics,null,examLessons,examResources).some(x=>x.href===route+'?lesson=1'));
  assert.ok(read('exams/2026/summer-a/7/index.html').includes(route+'"'));
  const find=s=>globalThis.studySearch.destinations(s,topics,null,examLessons,examResources)[0]?.href;
  for(const term of ['קייץ מועד א 2026 שאלה 7','שאלה 7 קיץ 2026 א','תאורת כביש','עקום פוטומטרי','מרכזיית תאורה'])
    assert.equal(find(term),route,term);
  assert.equal(find('קיץ 2026 מועד ב שאלה 7'),'#/exams/2026/summer-b/7');
  assert.equal(find('שיעור פרטי 7'),'#/power-systems/7/first-steps');
});

test('Q7 builds all three parts with 13 checks, shared answers at part boundaries and valid math',()=>{
  assert.equal(rows.length,66);
  assert.equal(Object.keys(byView).length,rows.length);
  assert.deepEqual(groups.map(g=>g.length),[5,6,3,6,4,4,5,6,5,6,5,5,6]);
  for(const [letter,ids] of Object.entries({א:'start read height',ב:'ground angles near far',ג:'circuits current segments voltage losses choose'})){
    const part=chapters.filter(c=>c.letter===letter);
    assert.equal(part.map(c=>c.key).join(' '),ids);
    assert.deepEqual(part.filter(c=>!groups[chapters.indexOf(c)].at(-1).result),[part.at(-1)]);
  }
  for(const {key} of chapters){
    const [ask,a,b,answer,why]=checks[key];
    assert.ok(ask&&a&&b&&a!==b&&[0,1].includes(answer)&&why,key);
  }
  const render=eq=>katex.renderToString(eq,{throwOnError:true,strict:'ignore'});
  for(const r of rows){
    assert.ok(r.label&&r.note&&r.source,r.view);
    for(const eq of r.math)render(eq);
  }
  assert.match(lessonRows(chapters.at(-1),parts,render).rows.at(-1).more,/class="katex"/);
});

test('Q7 points at both exam scans and uses the bank’s figure layers and concept views',()=>{
  const sections=q.solution.split('<details class="worked-part">').slice(1);
  const gallery=sections.flatMap((section,i)=>[...section.matchAll(/<figure [^>]*data-study-view[^>]*>(.*?)<\/figure>/gs)]
    .flatMap(([,fig],j)=>[...fig.matchAll(/data-view="v(\d+)"/g)].map(([,v])=>['אבג'[i],j,+v])));
  assert.equal(gallery.length,10);
  assert.deepEqual(Object.values(figures),gallery);
  for(const view of Object.keys(figures))assert.ok(byView[view],view);
  const concepts=summerA26.get(id);
  for(const {view} of rows){
    if(figures[view])continue;
    const html=art(view);
    assert.match(html,/<svg|<img/,view);
    assert.doesNotMatch(html,/undefined|NaN|Infinity/,view);
    if(/^scan|^plan$|^lengths$/.test(view))assert.match(html,/q7-p7\.webp/,view);
    if(view.startsWith('polar'))assert.match(html,/q7-p8\.webp/,view);
    const bank=/^bank(\d)(\d)$/.exec(view);
    if(bank)assert.equal(html,concepts[bank[1]].states[bank[2]].art);
  }
  for(const n of [0,1])assert.equal(art('polar'+n),concepts[3].states[n].art);
  assert.match(art('polar2'),/375 cd\/klm/);
  assert.ok(byView.bank13.more.includes(concepts[3].states[2].art));
  assert.match(byView.bank13.more,/385.*375/s);
  assert.match(byView.bank13.more,/7\.78.*40\.96/s);
});

test('Q7 reads graph values from the worked solution and keeps the five branch currents distinct',()=>{
  const d=byView.summary.data;
  assert.deepEqual([d.j0,d.j1,d.j2,d.klm,d.h,d.EA],[275,525,375,27.1,9.968,40.76]);
  const changed={...parts,ב:{...parts.ב,lines:parts.ב.lines.map(eq=>eq.replace('525','526'))}};
  const light=lessonRows(chapters.find(ch=>ch.key==='near'),changed).rows.find(r=>r.view==='light1');
  assert.equal(light.data.j1,526);
  assert.match(light.math.join(' '),/526/);
  assert.deepEqual(d.segments.map(({pole,n,square})=>[pole,n,square]),[[3,5,25],[6,4,16],[9,3,9],[12,2,4],[15,1,1]]);
  assert.deepEqual([d.step,d.sumU,d.sumP,d.areaU,d.areaP,d.trial,d.area],[90,15,55,6.16,7.35,6,10]);
  assert.ok(d.trialU>d.pctU&&d.trialP>d.pctP&&d.dropPct<d.pctU&&d.lossPct<d.pctP);
  for(const v of ['checkU','checkP'])assert.match(byView[v].math.join(' '),/100/);
  assert.deepEqual([...byView.summary.more.matchAll(/class="en-hit">(\d+)</g)].map(m=>Number(m[1])),[6,10,10]);
});
