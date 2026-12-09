import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {firstLesson} from '../assets/apartment-sim/first-lesson.mjs';
import {sketch} from '../assets/apartment-sim/first-constructions.mjs';
import {ribbonPicture} from '../assets/apartment-sim/ribbon.mjs';

const html=readFileSync(new URL('../content/technical-drawing/lesson-01.html',import.meta.url),'utf8');
const counts={seven:8,diamond:7,move:3,copy:4,grid:6,'snap-a':39,'snap-b':36,corners:6,vertices:6,quarters:4,tri80:6,circum:4,sides:6,pendant:10,flower:9};
const goal=id=>firstLesson(id).info.goal;
const circles=id=>goal(id).filter(g=>g.type==='circle');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);

test('All exercise links resolve to a drawing and the requested chapter',()=>{
  for(const [,id,chapter] of html.matchAll(/\?exercise=([\w-]+)(?:#([\w-]+))?"/g)){
    const rec=firstLesson(id);assert.ok(rec,id);
    if(chapter)assert.ok(rec.chapters.some(c=>c.id===chapter),id+'#'+chapter);
  }
  assert.equal(html.match(/class="hint hw-solution"/g).length,5);
});
for(const [id,n] of Object.entries(counts))test(id+' · each input, confirmation, click and drawing stays in sequence',()=>{
  const {frames,chapters,info}=firstLesson(id);
  assert.ok(html.includes('?exercise='+id+'"'));
  assert.ok(html.includes('<section id="'+info.lesson+'"'));
  assert.equal(info.goal.length,n);
  assert.equal(frames.at(-1).prompt,'Command:');
  assert.ok(chapters.every((c,i)=>frames[c.at]&&(!i||c.at>chapters[i-1].at)));
  frames.forEach((f,i)=>{
    const prev=frames[i-1];
    if(f.typed){
      assert.deepEqual(f.scene,prev.scene);
      assert.equal(frames[i+1].keys,'Enter');
    }
    if(f.point){
      const [x,y,w,h]=f.camera;
      assert.ok(Math.abs(f.point[0]-x)<=w/2&&Math.abs(f.point[1]-y)<=h/2,id+' '+i+' off screen');
    }
    if(f.mouse==='left'&&f.target==='tool')assert.match(ribbonPicture(f),/data-aim="tool"/);
    if(f.recent)assert.ok(f.recent.every(k=>f.scene.some(g=>g.id===k)));
    if(!prev||f.arrayFields)return;
    const added=f.scene.filter(g=>!prev.scene.some(h=>h.id===g.id));
    assert.ok(added.length<=1);
    if(added.length)assert.ok(f.mouse==='left'||f.keys==='Enter');
  });
});
test('Seven circles · diameters, internal contacts and both three-tangent corners',()=>{
  const [big,low,top,br,bl,...upper]=circles('seven');
  assert.deepEqual([big.r,low.r,top.r,br.r,bl.r],[35,25,10,5,5]);
  near(dist(low.c,top.c),35);near(dist(big.c,top.c),25);
  for(const g of upper){
    near(Math.min(g.c[0],70-g.c[0]),g.r);near(70-g.c[1],g.r);
    near(dist(big.c,g.c),35+g.r);
  }
  assert.equal(firstLesson('seven').frames.filter(f=>f.keys==='Delete').length,1);
});
test('Board diagrams match the actual final scenes and each jump focuses the right square',()=>{
  for(const id of ['snap-a','snap-b']){
    const {chapters,frames,info}=firstLesson(id);
    assert.ok(html.includes(sketch(info.goal).body));
    assert.deepEqual(info.goal.filter(g=>g.type==='rect'),goal('grid'));
    for(let i=0;i<6;i++){
      const c=chapters.find(c=>c.id==='box-'+(i+1));
      assert.deepEqual(frames[c.at].camera.slice(0,2),[30+90*(i%3),i<3?120:30]);
      assert.ok(html.includes('?exercise='+id+'#'+c.id+'"'));
    }
  }
  assert.deepEqual(circles('snap-b').map(g=>g.r),[27,15,15,15,6,6,6,6,18,6,6,6,6]);
  assert.deepEqual(circles('diamond')[0].c,[30,30]);
  const grid=firstLesson('grid').frames;
  assert.ok(grid.some(f=>f.scene.length===12));
  assert.deepEqual(grid.at(-2).arrayFields,[3,90,2,90,1]);
});
test('Move and Copy use the same external base point and preserve both frames',()=>{
  assert.deepEqual(goal('move').slice(0,2),goal('copy').slice(0,2));
  assert.deepEqual(circles('copy').map(g=>g.c),[[52,98],[222,98]]);
  assert.deepEqual(circles('move').map(g=>g.c),[[222,98]]);
  assert.deepEqual(firstLesson('move').frames.find(f=>f.motion).motion,{type:'move',from:[0,0],to:[170,0]});
});
test('Homework · exact triangle contacts, diameters, vertical offset and petal centres',()=>{
  const [circ]=circles('circum');
  for(const edge of goal('circum').slice(0,3))near(dist(circ.c,edge.a),circ.r);
  for(const [i,g] of circles('sides').entries()){
    const edge=goal('sides')[i];near(dist(g.c,edge.a),30);near(dist(g.c,edge.b),30);near(g.r,30);
  }
  for(const g of circles('tri80')){
    const distances=goal('tri80').slice(0,3).map(({a:[x,y],b:[u,v]})=>Math.abs((u-x)*(g.c[1]-y)-(v-y)*(g.c[0]-x))/80).sort((a,b)=>a-b);
    near(distances[0],10);near(distances[1],10);near(g.r,10);
  }
  const [a,b,...small]=circles('pendant');near(dist(a.c,b.c),75);
  for(const g of small){near(g.c[1],-10);near(dist(b.c,g.c),35);}
  for(const g of circles('flower'))near(dist([40,40],g.c),g.r===40?40:40*Math.SQRT2);
});
