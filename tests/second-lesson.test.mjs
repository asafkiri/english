import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {secondLesson} from '../assets/apartment-sim/second-lesson.mjs';
import {shape} from '../assets/apartment-sim/geometry.mjs';

const html=readFileSync(new URL('../content/technical-drawing/lesson-02.html',import.meta.url),'utf8');
const sizes={'p9-circles':28,'p9-frame':35,'door-1':11,'door-2':11,'door-3':11,'door-4':11,
  fans:6,head:5,'p11-row':25,'p11-loops':36,pluses:48,'i-shapes':96,'two-u':19,armchair:13,'sofa-2':14,'sofa-3':15,cushions:8};
const get=id=>secondLesson(id);
const goal=id=>get(id).info.goal;
const arcs=id=>goal(id).flatMap(g=>g.parts||[g]).filter(g=>g.type==='arc');
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' ≠ '+b);
const links=[...html.matchAll(/\?exercise=([\w-]+)(?:#(s\d+))?"/g)];
test('Every published entry point opens its own lesson 2 drawing and a real chapter',()=>{
  assert.equal(get('unknown'),null);
  assert.equal(links.length,86);
  assert.equal(new Set(links.map(l=>l[0])).size,86);
  for(const [,id,chapter] of links)assert.ok(get(id)?.chapters.some(c=>c.id===(chapter||'start')),id+' '+chapter);
  const quiz=JSON.parse(html.split('id="quiz-data">')[1].split('</script>')[0]);
  for(const q of quiz)assert.ok(html.includes('id="'+q.ref+'"'),q.ref);
});
for(const [id,size] of Object.entries(sizes))test('Lesson 2 steps and geometry · '+id,()=>{
  const {frames,chapters,info}=get(id);
  assert.ok(html.split('<section id="'+info.lesson+'"')[1].split('</section>')[0].includes('?exercise='+id+'"'));
  assert.equal(info.number,2);assert.equal(frames[0].scene.length,0);
  assert.equal(info.goal.length,size);assert.deepEqual(info.goal,frames.at(-1).scene);
  for(const [i,c] of chapters.entries()){
    if(i)assert.ok(c.at>chapters[i-1].at);
    if(/^s[0-9]/.test(c.id)&&id!=='sofa-2'&&id!=='sofa-3'&&!/^door-[234]$/.test(id))
      assert.ok(html.includes('?exercise='+id+'#'+c.id+'"'));
  }
  for(const [i,f] of frames.entries()){
    assert.ok(f.title&&f.detail);assert.ok(f.camera.every(Number.isFinite));
    if(f.typed){assert.equal(frames[i+1].keys,'Enter');assert.deepEqual(f.scene,frames[i-1].scene);}
    if(f.option)assert.ok(f.prompt.includes(f.option),f.prompt+' / '+f.option);
    if(f.panel)assert.ok(f.panel.rows[f.panel.active]);
    if(f.point){
      const [x,y,w,h]=f.camera;
      assert.ok(Math.abs(f.point[0]-x)<=w/2&&Math.abs(f.point[1]-y)<=h/2,id+' '+i+' '+f.title);
    }
    for(const key of [...(f.selected||[]),...(f.recent||[])])assert.ok(f.scene.some(g=>g.id===key));
  }
  for(const g of info.goal)assert.doesNotMatch(shape(g,'black'),/NaN|undefined|Infinity/);
  for(const g of arcs(id))near(distance(g.c,g.a),distance(g.c,g.b));
});
test('The four hinges are clear and the initial tangent agrees with the typed angle',()=>{
  for(const [i,n] of [70,60,80,90].entries()){
    const id='door-'+(i+1),[g]=arcs(id);
    near(distance(g.a,g.c),n);near(distance(g.a,g.b),n*Math.SQRT2);
    near((Math.atan2(g.a[0],-g.a[1])*180/Math.PI+360)%360,+get(id).frames.filter(f=>f.typed).at(-1).typed);
    assert.ok(!goal(id).some(l=>l.type==='line'&&l.a[1]===0&&l.b[1]===0&&distance(l.a,l.b)===n));
  }
});
test('R10 follows the dimension, and tracking acquires two points without a click',()=>{
  assert.deepEqual(goal('p9-frame').filter(g=>g.type==='circle').map(g=>g.r),[15,15,15,60,10]);
  const frames=get('head').frames,center=frames.findIndex(f=>f.title==='לוחצים רק במפגש');
  assert.ok(frames.slice(center-3,center).every(f=>!f.mouse));
  assert.deepEqual(frames[center].point,[20,40]);
  assert.deepEqual(goal('head').at(-1).c,[20,40]);
  assert.equal(goal('head').at(-1).r,15);
});
test('Array spacing, rotation and Fit preserve exact positions',()=>{
  assert.deepEqual(goal('p11-row').filter(g=>g.type==='circle').map(g=>g.c[0]),[100,320,540,760,980]);
  assert.deepEqual(arcs('p11-loops').filter(g=>distance(g.a,g.c)===200).map(g=>g.c.map(v=>v||0)),[[0,200],[-200,0],[0,-200],[200,0]]);
  const bars=goal('i-shapes').filter(g=>g.a[1]===0&&g.b[1]===0);
  bars.forEach((g,i)=>near(g.a[0],130*i/7));near(bars.at(-1).b[0],140);
  assert.equal(goal('two-u').filter(g=>g.type==='line'&&g.a[0]===50&&g.b[0]===50).length,1);
});
test('Furniture preserves seat gaps, mixed radii and armrest offsets',()=>{
  for(const [i,id] of ['armchair','sofa-2','sofa-3'].entries()){
    const seats=goal(id).filter(g=>g.type==='rect');assert.equal(seats.length,i+1);
    seats.forEach((g,j)=>{assert.deepEqual(g.a,[19+66*j,3]);assert.deepEqual(g.b,[82+66*j,50]);});
    assert.deepEqual(arcs(id).map(g=>distance(g.a,g.c)),[19,19,3,3,8,8]);
  }
  const parts=goal('cushions');assert.deepEqual(parts.map(g=>g.a[0]),[0,1.5,1.5,-13,63,64.5,64.5,126]);
  assert.deepEqual(arcs('cushions').slice(0,4).map(g=>distance(g.a,g.c)),[4,4,6,6]);
});
