import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import '../assets/search.js';
import {diagram,scans} from '../assets/ring-visuals.mjs';
import {chapters,exercises,lessonRows,checks} from '../assets/ring-intro.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs?v=ring26';

const katex=createRequire(import.meta.url)('../assets/katex/katex.min.js');
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const {topics,examLessons,examResources}=JSON.parse(read('content/catalog.json'));
const [,,question]=JSON.parse(read('content/exams/2026/summer-b.json'));
const id='2026-summer-b-3';
const route='#/exams/2026/summer-b/3';
// Match the input of the player after the shared parser has read each worked part.
const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replaceAll('&amp;','&').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
  return [letter,{lines}];
}));
const rows=chapter=>lessonRows(chapter,parts).rows;
const scenes={
  א:{
    loads:'scanRing scanSource scanB powerB scanC scanD phasors',open:'scanLoop bank00 bank01 ends',
    opposite:'twoWays bank02 oppC oppD',feed:'weights weighted stack',nodes:'nodeB nodeC nodeD bank20',
    cable:'scanCable resistance reactance impedance sine',drop:'scanRoute dropAB dropBC bank10 dropAD dropDC bank11 percent'
  },
  ב:{heat:'scanHeat three heatAB heatBC',total:'heatAD heatDC bank12 watts'},
  ג:{
    thicker:'scanOptions copper wideAB wideBC viaB50 wideAD wideDC viaD50 wideResult',link:'scanLink residual substitute split bcPrime',
    equal:'direct detour same lineData cancel expand',solve:'numbers unknowns bank30 bank31 remaining',
    reverse:'newAB newBC bank32 newDC bank21 toggle',compare:'toB toC toD bank22 choice'
  }
};

test('Summer B Q3 links to the written solution and recorded private player',()=>{
  assert.deepEqual(exercises.map(e=>e.id),[id]);
  assert.equal(examLessons.filter(x=>x.id===id).length,1);
  assert.deepEqual(question.original,[{page:4,width:1039,height:1227}]);
  assert.equal(question.topic,'networks');
  const find=q=>globalThis.studySearch.destinations(q,topics,null,examLessons,examResources).map(r=>r.href);
  for(const q of ['רשת טבעתית','אורך נגדי','תרגיל 3 קייץ מועד ב 2026','שאלה 3 קיץ 2026 ב']){
    assert.equal(find(q)[0],route);
  }
  assert.equal(find('שיעור פרטי 3')[0],'#/power-systems/3/first-steps');
  assert.ok(!find('קיץ 2026 מועד א שאלה 3').includes(route));
  assert.ok(read('exams/2026/summer-b/3/index.html').includes(route+'"'));
  for(const other of [1,2,4])assert.ok(!read('exams/2026/summer-b/'+other+'/index.html').includes(route));
});

test('all ring chapters use the shared answer, all concept states and the original toggle',()=>{
  assert.deepEqual(chapters.map(c=>c.key),Object.values(scenes).flatMap(Object.keys));
  const figures=summerB26.get(id);
  const steps=chapters.flatMap(ch=>{
    const items=rows(ch);
    assert.ok([0,1].includes(checks[ch.key][3])&&checks[ch.key][4]);
    assert.equal(items.map(s=>s.view).join(' '),scenes[ch.letter][ch.key]);
    assert.equal(!items.at(-1).result,ch.key===Object.keys(scenes[ch.letter]).at(-1));
    for(const {view,label,note,math,source} of items){
      assert.ok(label && note && source && view);
      if(scans[view]){
        for(const [crop,...marks] of scans[view]){
          const [x,y,w,h]=crop;
          assert.ok(x>=0 && y>=0 && x+w<=question.original[0].width && y+h<=question.original[0].height,view);
          for(const [a,b,c,d] of marks)assert.ok(a>=x && b>=y && a+c<=x+w && b+d<=y+h,view);
        }
      }else if(!/^(bank|toggle|newBC)/.test(view)){
        const art=diagram(view,label);
        assert.match(art,/role="img"/);
        assert.doesNotMatch(art,/undefined|NaN|Infinity/);
      }
      for(const expression of math){
        assert.doesNotMatch(expression,/undefined|NaN|textcolor/);
        katex.renderToString(expression,{throwOnError:true,displayMode:true});
      }
    }
    return items;
  });
  assert.equal(steps.length,79);
  figures.forEach((g,i)=>g.states.forEach((s,j)=>{
    assert.ok(s.art.includes('<svg'));
    assert.ok(steps.some(row=>row.view==='bank'+i+j));
  }));
  assert.match(question.solution,/data-study-view="v0"/);
  assert.match(question.solution,/data-view="v1"/);
  assert.doesNotMatch(figures[3].intro,/הזרם הפעיל/);
  const updated=structuredClone(parts);
  updated.ג.lines=updated.ג.lines.map(line=>line.replace('5.640959','5.670959'));
  assert.ok(lessonRows(chapters.at(-1),updated).rows.at(-1).math[0].includes('5.67'));
});

test('opposite lengths, two equal drops and four separate losses use unrounded currents',()=>{
  const root=Math.sqrt(3),pf=.85,b=40000/(root*400*pf),c=100,d=30000/(root*400);
  const ab=(170*b+120*c+85*d)/255,bc=ab-b,dc=c-bc,ad=d+dc;
  const moment=ab*85+bc*50;
  assert.ok(Math.abs(moment-(ad*85+dc*35))<1e-10);
  assert.ok(Math.abs(ab+ad-b-c-d)<1e-12);
  const knapp=(i,l,area=35)=>{
    const resistance=l/(58*area),reactance=.3*l/1000;
    return root*i*(resistance*pf+reactance*Math.sqrt(1-pf**2));
  };
  const segments=[[ab,85],[bc,50],[ad,85],[dc,35]];
  const loss=segments.map(([i,l])=>3*i*i*l/(58*35));
  const total=loss.reduce((a,b)=>a+b);
  assert.deepEqual(loss.map(Math.round),[1432,112,1370,193]);
  const steps=chapters.flatMap(rows),math=steps.flatMap(s=>s.math).join(' ');
  const row=id=>steps.find(s=>s.view===id);
  const written=id=>row(id).math.join(' ');
  assert.doesNotMatch(math,/g_(F|\{(?:35|50)\})|0\.00099897|0\.00078139/);
  const full=row('scanRoute').math[0];
  assert.match(full,/\\Delta U=.*?\\sqrt.*?I.*?R_L.*?\\cos.*?X_L.*?\\sin/);
  for(const [index,name] of ['AB','BC','AD','DC'].entries()){
    const [i,l]=segments[index];
    assert.ok(written('heat'+name).includes(loss[index].toFixed(2)),name);
    for(const [series,area] of [['drop',35],['wide',50]]){
      const item=row(series+name);
      assert.equal(item.math[0],full);
      assert.match(item.source,/עמ׳ 6 · סעיף 2\.1/);
      assert.ok(item.math.join(' ').includes(i.toFixed(6)),name);
      assert.ok(item.math.join(' ').includes(knapp(i,l,area).toFixed(6)),name);
    }
  }
  const drop=knapp(ab,85)+knapp(bc,50),wide=knapp(ab,85,50)+knapp(bc,50,50);
  assert.ok(Math.abs(drop-knapp(ad,85)-knapp(dc,35))<1e-12);
  assert.ok(Math.abs(wide-knapp(ad,85,50)-knapp(dc,35,50))<1e-12);
  for(const [v,n] of [[b,6],[d,6],[ab,6],[bc,6],[dc,6],[ad,6],[moment,6],[drop,2],
    [100*drop/400,2],[total,2],[total/1000,3],[wide,2]]){
    assert.ok(math.includes(v.toFixed(n)),String(v));
  }
  assert.ok(math.includes(String.raw`\frac{\Delta U}{U}\cdot100`));
  assert.match(row('powerB').source,/עמ׳ 20/);
  assert.match(written('powerB'),/I_.*max.*P_.*max.*S_.*max/);
  assert.match(written('weights'),/U1.*AB.*BC.*CU2.*I_0/);

  const x=moment/(65+135*120/255);
  const newAB=ab-120*x/255,newBC=newAB-b,newDC=c-x-newBC,newAD=d+newDC;
  const drops=[knapp(newAB,85),knapp(x,65),knapp(newAD,85)];
  assert.ok(Math.abs(drops[0]+knapp(newBC,50)-drops[1])<1e-12);
  assert.ok(Math.abs(drops[2]+knapp(newDC,35)-drops[1])<1e-12);
  assert.ok(Math.abs(newAB+newAD+x-b-c-d)<1e-12);
  assert.ok(newBC<0 && drops[0]===Math.max(...drops) && drops[0]<wide);
  const comparison=row('newBC').comparison;
  assert.deepEqual(comparison,{before:bc.toFixed(3),zero:(bc*255/120).toFixed(2),x:x.toFixed(3),after:newBC.toFixed(3)});
  for(const i of [x,newAB,newBC,newDC,newAD])assert.ok(math.includes(i.toFixed(6)));
  for(const [j,key] of ['toB','toC','toD'].entries()){
    assert.equal(row(key).math[0],full);
    assert.ok(written(key).includes(drops[j].toFixed(6)),key);
  }
  assert.ok(summerB26.get(id)[2].states[1].art.includes(newAD.toFixed(2)));
});
