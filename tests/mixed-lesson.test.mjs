import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {discharge,diagram,crops} from '../assets/mixed-visuals.mjs';
import {chapters,exercises,lessonRows,checks,sectionData} from '../assets/mixed-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=ring3';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [,,,,,,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-8';
const route='#/exams/2026/summer-b/8';
import {readParts} from '../assets/neutral-chapters.mjs';

// Give the production parser the same heading, equation and table data as
// the exam card. In particular, do not pre-key the parts by their numbers.
const cards=question.solution.split('class="worked-part">').slice(1).map(part=>{
  const summary=part.match(/<summary>([^<]+)/)[1];
  const refs=[...part.matchAll(/<p class="worked-ref">(.*?)<\/p>/g)].map(m=>({textContent:m[1]}));
  const equations=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>({
    closest:()=>null,querySelector:()=>null,textContent:m[1]}));
  const rows=[...part.matchAll(/<tr><td>(.*?)<\/td><\/tr>/g)].map(m=>({
    cells:m[1].split('</td><td>').map(v=>({textContent:v.replace(/<[^>]+>/g,'')}))}));
  return {
    querySelectorAll:q=>({'.tex-block':equations,'.worked-ref':refs}[q]||[]),
    querySelector:q=>({summary:{textContent:summary},'.worked-ref':refs[0],'table tbody':{rows}}[q])
  };
});
const parts=readParts({querySelectorAll:()=>cards});
const rows=chapter=>lessonRows(chapter,parts).rows;
const scenes={
  '8.1':{
    curve:'scanTime bank00 bank02 bank03 bank01',
    area:'scanMetal factor timeLimit root isolate minimum',
    size:'minimum thin bank04 trySize shared1 scanSize'
  },
  '8.2':{
    garage:'scanGarage bank10 scanDistance',
    bond:'bank11 bank12 tryBond scanBond'
  },
  '8.3':{
    peak:'scanCap capStar wave bank20 scanCapValue',
    resistor:'target scanFormula log target resLimit',
    decay:'scanR shared0 shared1 bank21',
    margin:'scanUnits loss bank22 tryR scanRChoice'
  },
  '8.4':{
    pumps:'scanPumps scanC20 scanBranch bank30',
    overload:'bank31 tryPump bank32',
    rules:'scanC20 exceptions scanOther scanRule'
  },
  '8.5':{
    plate:'scanPlate scanDelta scanStar scanSupply',
    coil:'bank40 bank41 shared1 shared0',
    links:'scanEnds bank42 tryLinks scanAnswer'
  }
};

test('Summer B Q8 links to the written solution and recorded player',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.equal(question.topic,'protection');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for(const q of ['תרגיל 8 קייץ מועד ב 2026','שאלה 8 קיץ 2026 ב','נגד פריקה','הגנת המשאבות','חניון משותף']){
    assert.ok([route,route+'?lesson=1'].includes(find(q)[0]),q);
  }
  assert.equal(find('שיעור פרטי 8')[0],'#/power-systems/8/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 8').includes(route));
  assert.ok(read('exams/2026/summer-b/8/index.html').includes(route+'"'));
  for(const n of [1,2,3,4,5,6,7])assert.ok(!read('exams/2026/summer-b/'+n+'/index.html').includes(route));
});

test('numbered worked parts retain separate anchors and citations across all three scans',()=>{
  assert.deepEqual(Object.keys(parts),Object.keys(scenes));
  assert.deepEqual(question.original.map(p=>p.page),[9,10,11]);
  for(const [i,key] of Object.keys(scenes).entries()){
    assert.equal(parts[key].node,cards[i]);
    assert.ok(parts[key].ref.includes(['375','137','193','192','3 ו־5'][i]));
    const group=chapters.filter(ch=>ch.letter===key);
    assert.deepEqual(group.map(c=>c.key),Object.keys(scenes[key]));
    assert.ok(group.every(c=>c.pageIndex===[0,0,1,1,2][i]));
    assert.equal(group.filter(c=>!rows(c).at(-1).result).length,1);
    assert.ok(!rows(group.at(-1)).at(-1).result);
  }
  const letter=readParts({querySelectorAll:()=>[{...cards[0],querySelector:q=>q==='summary'?{textContent:'ג · חישוב'}:null}]});
  assert.deepEqual(Object.keys(letter),['ג']);
});

test('all chapters have manual checks, bank illustrations, readable equations and in-bounds scan marks',()=>{
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.ok([0,1].includes(checks[ch.key][3])&&checks[ch.key][4]);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    for(const {view} of items)if(crops[view]){
      const [[x,y,w,h],...marks]=crops[view],p=question.original[ch.pageIndex];
      assert.ok(x>=0&&y>=0&&x+w<=p.width*.72&&y+h<=p.height*.72,view);
      for(const [a,b,c,d] of marks)assert.ok(a>=x&&b>=y&&a+c<=x+w&&b+d<=y+h,view);
    }
    return items;
  });
  assert.equal(steps.length,66);
  for(const {label,note,math,source,view,data} of steps){
    assert.ok(label && note && source && view);
    assert.doesNotMatch(note,/NaN|undefined/);
    for(const s of math){
      assert.doesNotMatch(s,/undefined|NaN|textcolor/);
      katex.renderToString(s,{throwOnError:true,displayMode:true});
    }
    if(!crops[view]&&!/^(bank|try|shared)/.test(view)){
      const art=diagram(view,label,data);
      assert.match(art,/role="img"/);
      assert.doesNotMatch(art,/undefined|NaN|Infinity/);
    }
  }
  summerB26.get(id).forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  const equations=steps.flatMap(row=>row.math);
  for(const p of Object.values(parts))for(const line of p.lines){
    if(line.includes('\\Rightarrow'))assert.ok(equations.includes(line.split('\\Rightarrow').at(-1)));
    else assert.ok(equations.includes(line),line);
  }
});

test('the hot conductor limit uses amperes and retains the standard size across the reading range',()=>{
  const d=sectionData('8.1',parts['8.1']);
  assert.deepEqual([d.amps,d.seconds,d.k,...d.sizes],[7800,.5,94,50,70]);
  assert.equal(d.minimum.toFixed(2),'58.67');
  for(const current of [7000,d.amps,8000]){
    assert.ok((d.k*50/current)**2<.5);
    assert.ok((d.k*70/current)**2>.5);
  }
  assert.equal(sectionData('8.1',{lines:parts['8.1'].lines.map(l=>l.replaceAll('7800','7700'))}).amps,7700);
});

test('discharge keeps full precision on both sides of the 50 volt boundary',()=>{
  const d=sectionData('8.3',parts['8.3']);
  assert.deepEqual([d.rms,d.target,d.micro,d.C,d.resistor,d.seconds],[230,50,800,.0008,40000,60]);
  assert.match(d.ref,/עמ׳ 16/);
  for(const [rms,max,end] of [[230,'40.05','49.88'],[400/Math.sqrt(3),'39.96','50.09']]){
    const result=discharge(d,rms);
    assert.equal((result.max/1000).toFixed(2),max);
    assert.equal(result.end.toFixed(2),end);
    assert.ok(Math.abs(discharge({...d,resistor:result.max},rms).end-50)<1e-10);
  }
  assert.equal(discharge({...d,resistor:50000},230).end.toFixed(2),'72.58');
  assert.equal((d.rms**2/d.resistor).toFixed(2),'1.32');
});

test('motor requirements come from the shared table, and the coil voltages refer to the same network',()=>{
  const {requirements}=sectionData('8.4',parts['8.4']);
  assert.equal(requirements.length,3);
  const notes=chapters.filter(c=>c.letter==='8.4').flatMap(rows).map(r=>r.note);
  for(const s of requirements)assert.ok(notes.some(n=>n.includes(s)));
  const {star,delta}=sectionData('8.5',parts['8.5']);
  assert.ok(star.includes((400/Math.sqrt(3)).toFixed(2)));
  assert.ok(delta.includes('=400'));
});
