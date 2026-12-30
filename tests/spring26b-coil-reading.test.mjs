import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {locate} from '../assets/podcast/player.mjs';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {rows,sizes,marks,draw} from '../assets/podcast/s26/coil.mjs';

const bank=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)));
const question=bank.find(q=>q.number===2);
const scan=question.original[0];
const file='content/exams/2026/originals/spring-b/q2-p'+scan.page+'.webp';
const at=t=>rows[locate(rows,t)];
const art=(id,elapsed=60)=>draw(id,elapsed,[file]);
const inside=([x,y,w,h],[u,v,a=0,b=0])=>u>=x&&v>=y&&u+a<=x+w&&v+b<=y+h;
const rectangles=markup=>[...markup.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
  .map(m=>m.slice(1).map(Number));

test('Spring B Q2 · the reading board and full question use the same page and highlights',()=>{
  assert.equal(scan.page,2);
  assert.deepEqual(sizes,[[scan.width,scan.height]]);
  assert.deepEqual(sizes,[[1689,1246]]);
  assert.ok(existsSync(new URL('../'+file,import.meta.url)));
  // Coordinates sampled on the original exam, independent of the displayed zoom.
  const points={
    title:[1590,50],neutral:[1201,206],R:[695,284],S:[1114,284],T:[1525,284],
    volts:[518,136],power:[292,136],frequency:[108,136],
    resistance:[517,380],reactance:[756,380],capacitance:[1040,380],
    length:[1034,516],meter:[837,453],var:[339,453],open:[1294,453],
    fault:[1030,576],current:[628,576],coil:[1168,639],percent:[676,639],
    vectors:[1053,701],quantities:[820,701],condition:[175,701],pros:[1210,765],cons:[1053,765],earthing:[231,765]
  };
  for(const [time,expected] of [
    [1,['title']],[66.57,['neutral']],[82.92,['volts']],[85.92,['power']],[87.92,['frequency']],
    [93.92,['resistance']],[97.92,['reactance']],[100.92,['capacitance']],
    [153.92,['R']],[155.92,['S']],[157.92,['T']],
    [178.92,['length']],[190.92,['meter','var']],[196.92,['open']],[204.92,['meter','var']],
    [384.92,['fault']],[388.92,['current']],[392.92,['coil']],[394.92,['percent']],
    [657.13,['vectors','quantities']],[660.13,['condition']],[860.883,['pros','cons']],[863.883,['earthing']]
  ]){
    const [,id]=at(time),[[page,mark]]=marks(id);
    assert.equal(page,0);
    const full=rectangles(mark);
    const highlighted=Object.keys(points).filter(key=>full.some(r=>inside(r,points[key])));
    assert.deepEqual(highlighted.sort(),expected.sort(),'wrong printed words at '+time);
    for(const elapsed of [0,60]){
      const svg=art(id,elapsed),seen=[];
      for(const [,bounds,body] of svg.matchAll(/<svg [^>]*viewBox="([^"]+)"[^>]*>(.*?)<\/svg>/gs)){
        const region=bounds.split(' ').map(Number);
        assert.ok(inside([0,0,scan.width,scan.height],region));
        assert.ok(body.includes('width="'+scan.width+'" height="'+scan.height+'"'),'wrong scan scale at '+time);
        assert.ok(body.includes('href="'+file+'"'),'missing original scan at '+time);
        for(const r of rectangles(body)){
          assert.ok(inside(region,r),'cropped highlight at '+time);
          seen.push(r);
        }
      }
      assert.deepEqual(seen.sort(),full.slice().sort(),'reading and enlarged scan disagree at '+time);
    }
  }
});

test('Spring B Q2 · diagrams and captions stay clear of every strip of the printed question',()=>{
  for(const [,id] of rows){
    const svg=art(id);
    let edge=0;
    for(const [,top,height] of svg.matchAll(/<svg [^>]*y="([\d.]+)"[^>]*height="([\d.]+)"/g)){
      assert.ok(Number(top)>=edge,'overlapping strips in '+id);
      edge=Number(top)+Number(height);
      assert.ok(edge<=430,'scan extends off the board in '+id);
    }
    if(!edge)continue;
    for(const [,y,size] of svg.matchAll(/<text [^>]*y="([\d.]+)"[^>]*font-size="([\d.]+)"/g)){
      assert.ok(y-size>=edge,'text on top of the scan in '+id);
    }
  }
});

const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
function visible([,id,title,caption,f=''],elapsed){
  const [start,end=start]=f.split(':').map(Number);
  const math=/^\d+(:\d+)?$/.test(f)?workedStep(lines,start,end):f;
  return [title,caption,math,art(id,elapsed).replace(/<[^>]+>/g,' ')].join(' ');
}
test('Spring B Q2 · seeking to the calculation does not skip to the answer',()=>{
  for(const [from,reveal,value] of [
    [240.92,281.34,/18\.04/],[289.92,355.66,/20\.72/],[355.66,367.98,/4\.144/],
    [453.12,465.4,/18\.0422/],[448.92,471.7,/54\.1[23]/],[479.06,483.52,/110%/],
    [479.92,492.2,/59\.5[34]/],[499.92,541.25,/0\.74/],
    [551.37,614.06,/5\.41/],[672.13,734.45,/\b24\b/],[745.63,754.23,/31\.25/]
  ]){
    const result=at(reveal);
    assert.equal(result[0],reveal);
    for(const elapsed of [0,.6,60]){
      assert.match(visible(result,elapsed),value,'missing result at '+reveal);
      for(const row of rows.slice(locate(rows,from),locate(rows,reveal))){
        assert.doesNotMatch(visible(row,elapsed),value,'premature result at '+row[0]);
      }
    }
  }
});

test('Spring B Q2 · the summary moves from vectors to pros and cons when narrated',()=>{
  assert.equal(at(969.062)[1],1021);
  const step=at(969.063);
  assert.equal(step[0],969.063);
  assert.match(art(step[1]),/יתרונות וחסרונות/);
  assert.match(art(step[1]),/כיבוי קשת/);
  assert.match(art(step[1]),/איתור/);
});

test('Spring B Q2 · use the full February equations before the workings for all 4 parts',async()=>{
  const {bookletStep}=await import('../assets/podcast/booklet-steps.mjs');
  const {originalLines}=await import('../assets/podcast/s26/coil.mjs');
  const pages={0:23,7:23,8:3,15:23,25:3,30:22,34:22,39:22,60:3,67:3,73:22};
  const covered=new Set();
  assert.equal(lines.length,86);
  assert.equal(rows.length,128);
  assert.deepEqual([...originalLines],Object.keys(pages).map(Number));
  for(const [,id,,,range,page] of rows){
    const ref=bookletStep('2026-spring-b-2',id);
    if(ref){
      assert.equal(ref.page,+page,id);
      assert.equal(pages[lines.indexOf(ref.tex)],ref.page,id);
    }
    if(!range)continue;
    assert.match(range,/^\d+(:\d+)?$/,String(id));
    const [first,last=first]=range.split(':').map(Number);
    if(originalLines.has(first))assert.equal(lines[first],ref?.tex,id);
    assert.ok(first<=last&&last<lines.length);
    for(let i=first;i<=last;i++)covered.add(i);
  }
  assert.deepEqual([...covered].sort((a,b)=>a-b),lines.map((_,i)=>i));
  for(const id of [507,521,531,535,540,550,641,1014])
    assert.equal(bookletStep('2026-spring-b-2',id).tex,String.raw`L_P=\frac{U_{ph}}{2\pi\cdot f\cdot I_L}`);
});

test('Spring B Q2 · solve the printed line formula and close the current polygon at earth',()=>{
  const U=24000,w=2*Math.PI*50,I=750000/(Math.sqrt(3)*U);
  const length=I/((U/Math.sqrt(3))*.2*w*1e-6);
  const healthy=Math.sqrt(3)*I,coil=1.1*3*I;
  assert.equal(length.toFixed(6),'20.723300');
  assert.equal((length*.2).toFixed(5),'4.14466');
  assert.equal((U/Math.sqrt(3)/(w*coil)).toFixed(6),'0.740794');
  assert.equal(healthy.toFixed(2),'31.25');
  const rad=x=>Math.PI*x/180;
  const component=fn=>-(healthy*(fn(rad(150))+fn(rad(90)))+coil*fn(rad(-60)));
  const x=component(Math.cos),y=component(Math.sin);
  assert.equal(Math.hypot(x,y).toFixed(6),'5.412659');
  assert.equal(Math.round(Math.atan2(y,x)*180/Math.PI),120);
});
