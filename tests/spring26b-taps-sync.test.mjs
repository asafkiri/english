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
    [212,205,411,145],[220,218,109,107],[443.69,441,385,748]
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
    [307.83,313.27,/6\.127 mΩ|0\.006127/],[307.83,322.25,/3\.655 mΩ|0\.00365497/],
    [326.87,337.37,/4 mΩ|0\.004/],[375.47,378.41,/2\.747/],[375.47,386.19,/7\.601/],
    [388.95,399.79,/402\.7/],[388.95,407.25,/410\.3/],[492.71,501.73,/9\.6 mΩ|0\.0096/],
    [492.71,508.91,/9\.446 mΩ|0\.009446/],[513.03,525.997,/11\.796/],
    [532.117,537.777,/422\.14/],[579.842,591.942,/394\.08/],[579.842,605.502,/405\.03/],
    [612.562,623.122,/3\.800/],[612.562,626.442,/411\.40/],[612.562,633.782,/403\.98/],
    [699.822,711.682,/97\.56%/],[699.822,722.522,/95\.18%/],[699.822,727.562,/4\.82/],
    [740.262,745.422,/105\.06%/]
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

test('Spring B Q3 · the corrected audio uses the full calculator value and the printed equations',()=>{
  assert.equal(at(197)[5],'6');
  assert.equal(at(212)[5],'6');
  assert.equal(at(255)[1],255);
  assert.doesNotMatch(frame(at(255)),/קריינות|התחלפו|0\.57236532/);
  assert.ok(frame(at(255)).includes(Math.sqrt(1-.82**2).toFixed(8)));
  assert.equal(at(270.69)[5],'8');
  assert.equal(at(274.69)[5],'13');
  const ref=id=>bookletStep('2026-spring-b-3',id);
  const seen=new Set();
  for (const [,id,,,,page] of rows){
    const original=ref(id);
    if(!original)continue;
    assert.equal(Number(page),original.page,id);
    assert.ok(lines.includes(original.tex),'missing source equation at '+id);
    seen.add(original.page);
  }
  for(const page of [6,9,12,21]) assert.ok(seen.has(page),'missing booklet page '+page);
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
  assert.equal(at(784.562)[1],790);
  assert.equal(at(784.572)[1],798);
  assert.doesNotMatch(svg(798),/405\.03|4\.82|ללא שינוי/);
  assert.match(svg(at(789.632)[1]),/4\.82%/);
  assert.doesNotMatch(svg(at(792.622)[1]),/ללא שינוי/);
  assert.match(svg(at(792.632)[1]),/4\.82%.*ללא שינוי/);
  assert.match(svg(at(804.012)[1]),/Cu.*Al/);
  assert.match(svg(at(805.918)[1]),/זרם קבוע/);
});

test('Spring B Q3 · tap checks keep the printed copper section separate from the all-aluminium case',()=>{
  const cos=.82, sin=Math.sqrt(1-cos**2);
  const drop=(amps,r,x)=>Math.sqrt(3)*amps*(r*cos+x*sin);
  const bc=drop(600,200/(34*4*240),.08*.2/4);
  const r=10700*400**2/1e12, z=6*400**2/(100*1e6);
  const transformer=drop(1000,r,Math.sqrt(z**2-r**2));
  const byTap=n=>22320*400/(22000*(1+n*2.5/100));
  for(const [conductivity,atB,atD] of [[57,408,613],[34,635,640]]){
    const cd=drop(300,100/(conductivity*2*240),.08*.1/2);
    const min=400+bc+cd;
    const end=n=>byTap(n)-transformer-bc-cd;
    assert.ok(end(-1)<400&&end(-2)>400);
    for (const [phase,v] of [[atB,min],[atD,end(-2)]]){
      const expected=v.toFixed(2);
      assert.ok(lines.some(tex=>tex.includes(expected)),expected);
      assert.ok(frame(rows.find(row=>row[1]===phase)).includes(expected),phase);
    }
  }
});
