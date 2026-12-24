import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {frame,locate,timeline} from '../assets/podcast/player.mjs';
import {rows} from '../assets/podcast/busbars/cues.mjs';
import {pages} from '../assets/podcast/busbars/atlas.mjs';
import '../assets/search.js';

const read = name => readFileSync(new URL('../'+name,import.meta.url));
const katex = createRequire(import.meta.url)('../assets/katex/katex.min.js');
const {topics} = JSON.parse(read('content/catalog.json'));
const lesson = topics.find(t=>t.id==='power-systems').lessons.find(l=>l.n===9);
const html = read(lesson.file).toString();
const track = await timeline(lesson.illustrations[0]);

test('lesson 9 separates theory from both existing classroom recordings and shares the original questions',async()=>{
  assert.deepEqual(lesson.illustrations,['theory09','office09','panels09']);
  assert.deepEqual(lesson.audio.map(a=>a.file),['theory','2','3'].map(id=>'audio/power-systems/lesson-09-'+id+'.m4a'));
  assert.equal(lesson.audio[0].question,undefined);
  assert.equal(globalThis.studySearch.destinations('המחשות שיעור 9',topics)[0].href,'#/power-systems/9/illustrations');
  for (const [part,id] of [[1,'2023-spring-b-2'],[2,'2026-summer-a-3']]){
    assert.equal(lesson.audio[part].question,id);
    assert.equal(html.split('data-exam-question="'+id+'"').length,2);
    const [year,term,date,num]=id.split('-');
    const paper=JSON.parse(read('content/exams/'+year+'/'+term+'-'+date+'.json'));
    const q=paper.find(q=>Number(q.number)===Number(num));
    assert.ok(q.original && q.solution);
    const guide=await timeline(lesson.illustrations[part]);
    for(const cue of guide.cues)assert.equal(cue[6].paper.id,id);
  }
  const page=read('power-systems/9/index.html').toString();
  for(const i of [1,2,3])assert.ok(page.includes('#/power-systems/9/podcast-'+i));
});

test('lesson 9 restores the drawing at every seek, including the closing comparison and reduced motion',()=>{
  const data=read(lesson.audio[0].file), p=data.indexOf('mvhd');
  assert.ok(p>0 && p<data.indexOf('mdat'));
  const duration=data.readUInt32BE(p+20)/data.readUInt32BE(p+16);
  assert.ok(Math.abs(duration-1543.299)<.02);
  assert.equal(track.cues.length,183);
  assert.equal(track.cues[0][0],0);
  assert.equal(track.cues.length,track.chapters.length);
  let animated=0;
  for (const [i,[start,kind,phase,title,note]] of track.cues.entries()){
    const end=track.cues[i+1]?.[0]??duration;
    assert.ok(end-start>2 && end-start<15);
    assert.ok(title && note);
    assert.deepEqual(track.chapters[i],[start,title]);
    assert.equal(locate(track.cues,start),i);
    assert.equal(locate(track.cues,end-.001),i);
    const render=s=>frame(track,kind,phase,s);
    const still=render(0);
    if(still!==render(1.7))animated++;
    for(const art of [still,render((end-start)/2),render(60)]){
      assert.ok(/<(path|rect|circle|image)\b/.test(art),title);
      assert.ok(!/NaN|undefined|Infinity|<script|foreignObject|<animate/i.test(art),title);
      const ids=[...art.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
      assert.equal(new Set(ids).size,ids.length);
      for(const [,id] of art.matchAll(/(?:url\(#|href="#)([\w-]+)/g)) assert.ok(ids.includes(id),id);
    }
    assert.ok(still===render(0),title);
  }
  assert.ok(animated>=160);
});

test('lesson 9 links the original ruler, all 17 sheets and the February booklet at the right phases',()=>{
  assert.equal(pages.length,17);
  assert.equal(new Set(rows.map(r=>r.page)).size,17);
  const second=Number(html.match(/power-systems\/9\/podcast-1-(\d+)/)[1]);
  const i=locate(track.cues,second);
  assert.equal(rows[i].page,6);
  assert.ok(frame(track,track.cues[i][1],i,second-rows[i].start).includes('lesson-09/ruler.webp'));
  for(const page of pages){
    assert.ok(page.title && page.art && page.source);
    assert.ok(!/<script|foreignObject|<animate|NaN/.test(page.art),page.title);
  }
  const cited=new Set();
  for(const [index,row] of rows.entries()){
    assert.ok(pages[row.page-1]);
    const [, , , , ,tex,source]=track.cues[index];
    assert.ok(!source?.paper);
    if(!row.formula)continue;
    assert.ok(tex,row.formula);
    assert.equal(source.page,row.source);
    cited.add(source.page);
    katex.renderToString(tex,{displayMode:true,throwOnError:true});
  }
  assert.deepEqual([...cited].sort(),[11,13,14,15]);
  const formula=key=>track.cues[rows.findIndex(r=>r.formula===key)][5];
  assert.equal(formula('thermal'),'A=\\sqrt{\\frac{I_K^2\\cdot t}{k^2}}');
  assert.equal(formula('frequency'),'f_0=\\frac{112}{\\ell^2}\\cdot\\sqrt{\\frac{E\\cdot J}{G}}');
  assert.ok(formula('force').includes('d\\cdot100'));
  assert.ok(formula('span').includes('1.76\\cdot I_{sh}^{2}'));
});
