import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {locate} from '../assets/podcast/player.mjs';
import {workedStep} from '../assets/podcast/worked-step.mjs';
import {bookletStep} from '../assets/podcast/booklet-steps.mjs';
import {rows,draw,marks} from '../assets/podcast/s26/taps.mjs';

const question=JSON.parse(readFileSync(new URL('../content/exams/2026/spring-b.json',import.meta.url)))[2];
const lines=[...question.solution.matchAll(/<div class="tex-block"[^>]*>(.*?)<\/div>/gs)].map(m=>m[1]);
const at=seconds=>rows[locate(rows,seconds)];
const svg=(id,t=60)=>draw(id,t,['q3-p3.webp']);
function frame([,id,title,caption,f=''],elapsed){
  const [a,b=a]=f.split(':').map(Number);
  const formula=/^\d+(:\d+)?$/.test(f)?workedStep(lines,a,b):f;
  return [title,caption,formula,svg(id,elapsed).replace(/<[^>]+>/g,' ')].join(' ');
}

test('Spring B Q3 · each spoken material and the supply voltage point to their own printed line',()=>{
  // Anchor points in the original 670 × 813 source coordinates, independent of zoom.
  for(const [time,id,px,py] of [
    [44,43,602,437],[194,192,530,107],[197,196,530,107],[201,199,156,78],
    [212,205,411,145],[220,218,109,107],[445,441,385,748]
  ]){
    assert.equal(at(time)[1],id);
    const [[page,mark]]=marks(id);
    const art=svg(id);
    assert.equal(page,0);
    assert.ok(art.includes(mark),'different source and zoom highlights at '+time);
    const [x,y,w,h]=art.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    assert.ok(px>=x&&px<=x+w&&py>=y&&py<=y+h,'target outside zoom at '+time);
    const rects=[...mark.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)]
      .map(m=>m.slice(1).map(Number));
    assert.ok(rects.some(([l,t,a,b])=>px>=l&&px<=l+a&&py>=t&&py<=t+b),'wrong highlight at '+time);
    if(id>=192&&id<=218) assert.ok(rects.every(r=>r[3]<30),'highlight spans unrelated rows');
  }
  assert.doesNotMatch(svg(192),/1\/57/);
  assert.match(svg(196),/Cu.*1\/57/);
  assert.doesNotMatch(svg(199),/1\/34/);
  assert.match(svg(205),/Al.*1\/34/);
  assert.match(svg(218),/90°C/);
  assert.match(svg(441),/22\.32 kV/);
  assert.doesNotMatch(marks(310)[0][1],/y="192"/);
  assert.match(marks(329)[0][1],/y="192"/);
});

test('Spring B Q3 · no diagram labels overlap the scanned question',()=>{
  for(const [,id] of rows){
    const art=svg(id);
    if(!art.includes('<image')) continue;
    const [,top,height]=art.match(/<svg [^>]*y="([\d.]+)"[^>]*height="([\d.]+)"/);
    const bottom=Number(top)+Number(height);
    for(const [,y,size] of art.matchAll(/<text [^>]*y="([\d.]+)"[^>]*font-size="([\d.]+)"/g)){
      assert.ok(y-size>bottom,'text overlays the scan at scene '+id);
    }
  }
});

test('Spring B Q3 · substitutions precede results even on backwards seeks and paused frames',()=>{
  // Use real media seconds. Check every intervening cue including shared solution lines.
  for(const [start,reveal,value] of [
    [309.14,314.58,/6\.127 mΩ|0\.006127/],[309.14,323.56,/3\.655 mΩ|0\.003655/],
    [328.18,338.68,/4 mΩ|0\.004/],[376.78,379.72,/2\.747/],[376.78,387.50,/7\.601/],
    [390.26,401.10,/402\.7/],[390.26,408.56,/410\.3/],[494.02,503.04,/9\.6 mΩ|0\.0096/],
    [494.02,510.22,/9\.446 mΩ|0\.009446/],[514.34,529.04,/11\.796/],
    [535.16,540.82,/422\.14/],[588.06,600.16,/394\.08/],[588.06,613.72,/405\.03/],
    [620.78,631.34,/3\.800/],[620.78,634.66,/411\.40/],[620.78,642,/403\.98/],
    [708.04,719.90,/97\.56%/],[708.04,730.74,/95\.18%/],[708.04,735.78,/4\.82/],
    [748.48,753.64,/105\.06%/]
  ]){
    const result=at(reveal);
    for(const elapsed of [0,0.6,60]){
      assert.match(frame(result,elapsed),value,'missing result at '+reveal);
      for(const row of rows.slice(locate(rows,start),locate(rows,reveal))){
        assert.doesNotMatch(frame(row,elapsed),value,'premature result at '+row[0]);
      }
      assert.doesNotMatch(frame(at(reveal-.001),elapsed),value);
    }
  }
});

test('Spring B Q3 · original equations and the spoken sine correction remain available',()=>{
  assert.equal(at(197)[5],'6');
  assert.equal(at(212)[5],'6');
  assert.match(at(255)[3],/קריינות/);
  assert.ok(at(255)[3].includes(Math.sqrt(1-.82**2).toFixed(8)));
  assert.equal(at(272)[5],'8');
  assert.equal(at(276)[5],'13');
  const ref=id=>bookletStep('2026-spring-b-3',id);
  assert.equal(ref(503).page,12);
  assert.match(ref(503).tex,/100/);
  for(const id of [515,530]){
    assert.equal(ref(id).page,21);
    assert.match(ref(id).tex,/P.*R_.*Q.*X_.*U_B.*sqrt3.*cos.*sin/);
  }
});

test('Spring B Q3 · section C switches with the narration and compares both loss assumptions',()=>{
  const chart=svg(744);
  const baseline=value=>Number([...chart.matchAll(/<text [^>]*y="([\d.]+)"[^>]*>([^<]+)<\/text>/g)]
    .find(m=>m[2]===value)[1]);
  assert.ok(Math.abs(baseline('100%')-baseline('102.50%'))>=32);
  assert.equal(at(794.55)[1],790);
  assert.equal(at(794.56)[1],798);
  assert.doesNotMatch(svg(798),/405\.03|4\.82|ללא שינוי/);
  assert.match(svg(at(799.62)[1]),/4\.82%/);
  assert.doesNotMatch(svg(at(802.61)[1]),/ללא שינוי/);
  assert.match(svg(at(802.62)[1]),/4\.82%.*ללא שינוי/);
  assert.match(svg(at(814)[1]),/Cu.*Al/);
  assert.match(svg(at(819)[1]),/זרם קבוע/);
});
