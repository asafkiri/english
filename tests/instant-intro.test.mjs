import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {chapters,exercises,checks,lessonRows,illustration} from '../assets/instant-intro.mjs';
const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const cards=exercises.map(({id})=>{
  const [year,term,round,num]=id.split('-');
  const q=JSON.parse(read('content/exams/'+year+'/'+term+'-'+round+'.json')).find(q=>q.number===Number(num));
  return Object.fromEntries(q.solution.split('class="worked-part"').slice(1).map(s=>{
    const letter=s.match(/<summary>(.)/)[1];
    const lines=Array.from(s.matchAll(/<div class="tex-block">([^<]+)<\/div>/g),m=>
      m[1].replaceAll('&lt;','<').replaceAll('&amp;','&'));
    return [letter,{lines}];
  }));
});
test('the separate guide uses every section of the two shared papers in class order',()=>{
  const html=read('content/power-systems/lesson-10.html');
  assert.match(html,/data-instant-intro/);
  assert.match(read('assets/app.js'),/openInstantIntro/);
  assert.deepEqual([...html.matchAll(/data-exam-question="([^"]+)"/g)].map(m=>m[1]),exercises.map(e=>e.id));
  assert.deepEqual([...html.matchAll(/data-fault-step="([^"]+)"/g)].map(m=>m[1]),['1d','2d']);
  for(const {id,number} of exercises){
    assert.deepEqual(chapters.filter(c=>c.id===id&&!c.theory).map(c=>c.letter),Object.keys(cards[number-1]));
  }
});
for(const chapter of chapters)test('instantaneous current · '+chapter.key+' · equations, illustrations and feedback',()=>{
  const {rows}=lessonRows(chapter,cards[chapter.number-1]);
  assert.ok(rows.length>=4);
  assert.equal(checks[chapter.key].length,5);
  let moves=false;
  for(const row of rows){
    assert.ok(row.note&&row.source&&row.label);
    assert.doesNotMatch(row.label+row.note,/לשמע|בשמע|בהקלטה|undefined/);
    for(const f of row.math)katex.renderToString(f,{throwOnError:true,strict:'ignore'});
    const still=illustration(chapter,row,1,chapter.id);
    assert.match(still,/<(?:path|rect|circle|image)/);
    assert.doesNotMatch(still,/NaN|undefined|Infinity/);
    if(still!==illustration(chapter,row,0,chapter.id))moves=true;
  }
  assert.ok(moves);
  const equations=rows.flatMap(row=>row.math).join(' ');
  if(chapter.key==='1d'){
    assert.match(equations,/-105/);
    assert.match(equations,/7\.054/);
    assert.match(equations,/2\.3474/);
  }
  if(chapter.key==='2a')assert.match(equations,/Z_A.*2\.42i/);
  if(chapter.key==='2d')assert.match(equations,/-8\.14876/);
});
