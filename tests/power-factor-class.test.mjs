import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {timeline,locate,frame} from '../assets/podcast/player.mjs';
import {pages} from '../assets/podcast/pf05/atlas.mjs';
import {rows} from '../assets/podcast/pf05/cues.mjs';
import {terms} from '../assets/podcast/pf05/formulas.mjs';
import {equation} from '../assets/podcast/solutions.mjs';

const read = file => JSON.parse(readFileSync(new URL('../'+file,import.meta.url),'utf8'));
const {solution} = read('content/exams/2019/summer-a.json').find(q=>q.number===6);
const lesson = read('content/catalog.json').topics.find(t=>t.id==='power-systems').lessons.find(l=>l.n===5);
const id = '2019-summer-a-6';
const classes = [['theory05',773.611],['capacitors05',474.76]];

test('power factor course uses the original two bank cards and exactly one theory recording',()=>{
  assert.deepEqual(lesson.audio.map(p=>p.question),[undefined,id,'2023-spring-a-1']);
  assert.equal(lesson.audio[2].file,'audio/exams/2023-spring-a-1.m4a');
  assert.equal(lesson.audio[0].file,'audio/power-systems/lesson-05-theory.m4a');
  assert.equal(lesson.audio[1].file,'audio/power-systems/lesson-05-capacitors.m4a');
  assert.deepEqual(lesson.illustrations,['theory05','capacitors05','s26/lesson']);
});

for (const [name,duration] of classes) test(name+' seeks and replays every SVG from media time',async()=>{
  const track=await timeline(name);
  const {cues,chapters}=track;
  assert.equal(cues[0][0],0);
  assert.deepEqual(chapters,cues.map(([start,,,title])=>[start,title]));
  for(const [i,[start,kind,phase,title,note]] of cues.entries()) {
    const end = cues[i+1]?.[0] ?? duration;
    assert.ok(title && note && start < end && end-start < 16, 'check hold at '+start);
    assert.equal(locate(cues,start),i);
    if (i) assert.equal(locate(cues,start-.001),i-1);
    const render = t=>frame(track,kind,phase,t);
    const first=render(0);
    for (const svg of [first,render((end-start)/2),render(60)]) {
      assert.match(svg,/<(?:path|rect|circle)\b/);
      assert.doesNotMatch(svg,/NaN|undefined|Infinity|<script|foreignObject|<animate/i);
      const scans = [...svg.matchAll(/<image\b[^>]*>/gi)];
      if (scans.length) {
        assert.equal(name,'capacitors05');
        assert.equal(scans.length,1);
        assert.match(scans[0][0],/^<image href="content\/exams\/2019\/originals\/summer-a\/q6-original\.webp" /);
      }
    }
    assert.equal(first,render(0));
  }
});

test('the 19 full sheets, printed references and complete formulas follow the theory',async()=>{
  const {cues}=await timeline('theory05');
  assert.equal(pages.length,19);
  assert.deepEqual([...new Set(rows.map(r=>r.page))].sort((a,b)=>a-b),pages.map((_,i)=>i+1));
  assert.equal(rows.length,cues.length);
  for(const page of pages) {
    assert.ok(page.title && page.source);
    assert.match(page.art,/viewBox="0 0 /);
    assert.doesNotMatch(page.art,/<image|<script|foreignObject|NaN|undefined/);
  }
  for (const [i,row] of rows.entries()) {
    const [, , ,title,note,tex,ref]=cues[i];
    assert.doesNotMatch(title+note,/שאלה 6|מועד א׳|סעיף [א-ד]׳/);
    if(row.formula) assert.ok(tex && tex===terms[row.formula]);
    if(row.law) assert.equal(row.printed,row.law==='47(ד)'?194:193);
    if(row.source) assert.equal(row.source,ref.page);
  }
  assert.match(terms.complex,/I\^\{\*\}/);
  assert.ok(terms.angle.includes(String.raw`|\varphi_i|`));
  assert.ok(terms.root.includes(terms.polar));
  assert.ok(terms.net.includes(terms.compensation));
  assert.ok(terms.branch.includes(String.raw`\frac{Q}{\sqrt{3}\cdot U}`));
});

test('the four sections of question 6 use the worked data from the question card',async()=>{
  const track=await timeline('capacitors05');
  assert.deepEqual(track.sections.map(s=>s[1]),['נתונים','א׳','ב׳','ג׳','ד׳']);
  const groups = new Map([...solution.matchAll(/data-pf-eq="([^"]+)">((?:\s*<div class="tex-block">[^<]+<\/div>)+)/g)]
    .map(([,key,block])=>[key,[...block.matchAll(/class="tex-block">([^<]+)</g)].map(m=>m[1])]));
  const bank = key=>equation(key,(exam,name)=>{assert.equal(exam,id);return groups.get(name)});
  for(const [t,,,title,,src,ref] of track.cues) {
    if(ref.paper) assert.equal(ref.paper.id,id);
    if(!src)continue;
    const lines=Array.isArray(src)?src.map(key=>bank('bank:2019:'+key)):[bank(src)];
    assert.ok(lines.every(Boolean),title+' at '+t);
  }
  const line = t=>track.cues[locate(track.cues,t)];
  assert.match(bank('bank:2019:cap:0'),/50\/566/);
  assert.ok(line(154)[5].includes('cap:0'));
  assert.equal(track.bookletStep(line(154)[2]).tex,terms.resistor);
  assert.equal(track.bookletStep(line(279)[2]).tex,terms.bank);
  assert.equal(track.bookletStep(line(350)[2]).tex,terms.compensation);
  const c = -300/(62500*Math.log(50/566));
  const q = 3*400**2*2*Math.PI*50*c/1000;
  const active = q/(Math.tan(Math.acos(.78))-Math.tan(Math.acos(.92)));
  for (const [key,result] of [['micro',c*1e6],['kvar',q],['power',active]]) {
    assert.equal(Number(bank('bank:2019:'+key).match(/\d+\.\d+/)[0]).toFixed(2),result.toFixed(2));
  }
});
