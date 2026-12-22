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
    [1,['title']],[69,['neutral']],[90,['volts']],[93,['power']],[95,['frequency']],
    [101,['resistance']],[105,['reactance']],[108,['capacitance']],
    [161,['R']],[163,['S']],[165,['T']],
    [186,['length']],[198,['meter','var']],[204,['open']],[212,['meter','var']],
    [392,['fault']],[396,['current']],[400,['coil']],[402,['percent']],
    [666,['vectors','quantities']],[669,['condition']],[897,['pros','cons']],[900,['earthing']]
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
    [248,288.42,/18\.04/],[297,362.74,/20\.72/],[362.74,375.06,/4\.144/],
    [460.2,472.48,/18\.0422/],[456,478.78,/54\.1[23]/],[486.14,490.60,/110%/],
    [487,499.28,/59\.5[34]/],[507,550.12,/0\.74/],
    [560.24,622.93,/5\.41/],[681,746.82,/\b24\b/],[758,766.60,/31\.25/]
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
  assert.equal(at(1028.02)[1],1021);
  const step=at(1028.03);
  assert.equal(step[0],1028.03);
  assert.match(art(step[1]),/יתרונות וחסרונות/);
  assert.match(art(step[1]),/כיבוי קשת/);
  assert.match(art(step[1]),/איתור/);
});
