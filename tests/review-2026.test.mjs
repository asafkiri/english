import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springA26} from '../assets/concepts-spring-a-2026.mjs';
import {springB26} from '../assets/concepts-spring-b-2026.mjs';
import {summerA26} from '../assets/concepts-summer-a-2026.mjs';
import {summerB26} from '../assets/concepts-summer-b-2026.mjs';

const read=(path,encoding)=>readFileSync(new URL('../'+path,import.meta.url),encoding);
const papers={'spring-a':springA26,'spring-b':springB26,'summer-a':summerA26,'summer-b':summerB26};
const items=(session,n)=>papers[session].get('2026-'+session+'-'+n);
const content=(s,n)=>items(s,n).flatMap(i=>i.states.map(v=>v.art+v.note)).join(' ');

test('2026 steps remain distinguishable without captions and colour',()=>{
  for(const map of Object.values(papers)) for(const group of map.values()) for(const item of group){
    const shapes=item.states.map(({art})=>art.replace(/<text\b.*?<\/text>|aria-label="[^"]*"|#[a-f0-9]{6}/gi,''));
    assert.equal(new Set(shapes).size,shapes.length,item.title);
  }
});

test('each overlay uses the matching question scan, native pixel scale and reading-page link',()=>{
  const seen=new Set();
  for(const [session,map] of Object.entries(papers)) {
    const paper=JSON.parse(read('content/exams/2026/'+session+'.json','utf8'));
    assert.equal(map.size,paper.length);
    for(const {number:n,original} of paper){
      const html=read('exams/2026/'+session+'/'+n+'/index.html','utf8');
      for(const m of content(session,n).matchAll(/viewBox="([\d ]+)" overflow="hidden"><image href="([^"]+)" width="(\d+)" height="(\d+)"/g)){
        const [,rect,path,W,H]=m;
        assert.ok(original.some(p=>path==='content/exams/2026/originals/'+session+'/q'+n+'-p'+p.page+'.webp'));
        assert.ok(html.includes('href="../../../../'+path+'"'));
        const file=read(path);
        assert.equal(file.toString('ascii',12,16),'VP8L');
        const bits=file.readUInt32LE(21);
        assert.deepEqual([+W,+H],[(bits&16383)+1,((bits>>>14)&16383)+1]);
        const [x,y,w,h]=rect.split(' ').map(Number);
        assert.ok(w>0 && h>0 && x+w<=W && y+h<=H);
        seen.add(session+n);
      }
    }
  }
  assert.deepEqual([...seen].sort(),['spring-a1','spring-a8','spring-b4','spring-b6','summer-a7','summer-b2','summer-b8']);
});

test('equivalent hours use the same durations with different weights',()=>{
  const totals=[1,2].map(p=>[.3,1,.15,.05].reduce((s,r,i)=>s+r**p*[1872,2808,2808,1248][i],0));
  for(const h of totals)assert.ok(content('spring-a',7).includes(h.toLocaleString('en-US',{minimumFractionDigits:2})));
  const [first,last]=items('summer-b',5)[0].states;
  assert.match(first.art,/>1000 h</);
  assert.match(last.art,/>3260 h</);
});

test('both readings of the far lamp propagate through the same illuminance calculation',()=>{
  const answer=JSON.parse(read('content/exams/2026/summer-a.json','utf8'))[6].solution;
  const h=Math.sqrt(275*27.1/75);
  const luxAt=(reading,x)=>reading*27.1*h/Math.hypot(h,x,8)**3;
  for(const reading of [375,385]){
    const lux=luxAt(reading,20);
    assert.ok(answer.includes(lux.toFixed(2)));
    assert.ok(answer.includes((luxAt(525,10)+lux).toFixed(2)));
  }
  assert.match(content('summer-b',2),/312\.65 lx[\s\S]*12\.51 lx/);
});

test('the decaying component initially cancels the sinusoid and retains its sign at 15 ms',()=>{
  const R=2.1,X=8.307504,w=100*Math.PI,delta=Math.PI/4-Math.atan2(X,R);
  const peak=Math.SQRT2*1.1*13200/Math.sqrt(3)/Math.hypot(R,X);
  const i=t=>peak*(Math.sin(w*t+delta)-Math.sin(delta)*Math.exp(-t*w*R/X));
  assert.equal(i(0),0);
  assert.ok(content('summer-b',4).includes(i(.015).toFixed(1).replace('-','−')+' A'));
});
