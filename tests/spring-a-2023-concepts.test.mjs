import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springA23} from '../assets/concepts-spring-a-2023.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2023/spring-a.json'));
const items=n=>springA23.get('2023-spring-a-'+n);
const teaching=n=>JSON.stringify(items(n));
const solution=n=>paper.find(q=>q.number===n).solution;
const tanPhi=pf=>Math.tan(Math.acos(pf));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const scale=(a,k)=>a.map(x=>x*k);
const div=(a,b)=>[(a[0]*b[0]+a[1]*b[1])/(b[0]**2+b[1]**2),(a[1]*b[0]-a[0]*b[1])/(b[0]**2+b[1]**2)];
const mag=a=>Math.hypot(...a);
const sum=xs=>xs.reduce(add,[0,0]);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);

test('spring 2023 A concepts attach exactly once in both reading modes',()=>{
  assert.equal(springA23.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2023-spring-a-'+n);
    const page=read('exams/2023/spring-a/'+n+'/index.html');
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length,'question '+n);
    assert.doesNotMatch(teaching(n),/\p{Cf}/u);
    for(const item of items(n)){
      const anchors=[...source.matchAll(/<(p|h4)>([\s\S]*?)<\/\1>/g)].filter(m=>m[2].includes(item.at));
      assert.equal(anchors.length,1,item.title);
      assert.match(item.book,/90624/);
      assert.doesNotMatch(item.book,/97162/);
      assert.ok(original.some(p=>item.book.includes('עמ׳ '+p.page+' בשאלון')));
      assert.ok(item.check.question && item.check.answer && item.states.length>=2);
      const drawings=item.states.map(s=>s.art.replace(/<text\b[\s\S]*?<\/text>|aria-label="[^"]*"/g,'').replace(/#[\da-f]{3,8}\b/gi,'color'));
      assert.equal(new Set(drawings).size,item.states.length,item.title+' needs a geometric change');
      for(const html of [rendered,page]){
        assert.equal(html.split('<summary>'+item.title+'</summary>').length,2,item.title);
        assert.ok(html.includes(item.check.question) && html.includes(item.check.answer));
        for(const state of item.states){
          assert.match(state.art,/<svg [^>]*role="img" aria-label="[^"]+"/);
          assert.doesNotMatch(state.note,/<\/?[a-z]/i);
          assert.ok(html.includes(state.note));
        }
      }
    }
  }
});

const rad=deg=>deg*Math.PI/180;
const polar=(r,deg)=>[r*Math.cos(rad(deg)),r*Math.sin(rad(deg))];
const conj=([x,y])=>[x,-y];
const root3=Math.sqrt(3),omega=2*Math.PI*50;
const contains=(n,...values)=>values.forEach(v=>assert.ok(teaching(n).includes(v),n+' missing '+v));

test('each question has a monochrome exercise and the two reading modes share the same data',()=>{
  for(const {number:n} of paper){
    const drawings=items(n).filter(i=>i.check.art);
    assert.ok(drawings.length);
    for(const {check} of drawings)assert.deepEqual([...new Set(check.art.match(/#[a-f0-9]{6}/gi))],['#161616']);
  }
});

test('reconstruct reactive power before compensation and scale capacitor rating with voltage squared',()=>{
  const p=106/tanPhi(.92),s1=Math.hypot(p,106+75),s2=Math.hypot(p,106);
  close(75*(480/400)**2,108);
  contains(1,p.toFixed(2),s1.toFixed(2),s2.toFixed(2),...[s1,s2].map(s=>(s/(.4*root3)).toFixed(2)),'108');
});
test('office feeder, daily energy balance and derated EV cable use different inputs',()=>{
  const p=(10*8+6*9)*.78,q=p*tanPhi(.9),publicQ=30*tanPhi(.85);
  const i=Math.hypot(p+30,q+publicQ)/(.4*root3);
  const wh=p*15+30*24+4*22*7,varh=q*15+publicQ*24;
  const bank=(varh-wh*tanPhi(.94))/24;
  assert.ok(168*.84<160 && 194*.84>=160);
  contains(2,...[p,q,i,varh,bank,88/(.4*root3),168*.84,194*.84].map(x=>x.toFixed(2)),'120');
});
test('CB1 stays open for faults and closes for parallel load sharing',()=>{
  const open=items(3)[0].states[0].art;
  assert.ok(open.includes('M115 133L97 107') && !open.includes('M115 101V133'));
  const a=15/root3*(1/.18+1/(.18+.1125+.11953125)),b=400/root3*(1/208+1/213);
  contains(3,'M115 101V133',(1.1*a).toFixed(2),(2*Math.SQRT2*1.1*a).toFixed(2),(1.1*b).toFixed(3),(850/16.5).toFixed(2));
  for(const x of [.18,.18+.1125+.11953125])contains(3,(1.1*15/root3/x).toFixed(2));
  for(const x of [208,213])contains(3,(1.1*400/root3/x).toFixed(4));
  for(const value of [a.toFixed(2),b.toFixed(3)])assert.ok(!teaching(3).includes(value));
});
test('PEN opens upstream of the local bond. Both neutral displacement models are distinct',()=>{
  const [intact,cut]=items(4).find(x=>x.title.includes('מפסק המגן עלול')).states;
  assert.ok(intact.art.includes('M24 153H55V218'));
  assert.ok(!cut.art.includes('M24 153H55V218') && cut.art.includes('M55 153V218'));
  const u=[0,-120,120].map(a=>polar(400/root3,a)),z=[[8,5],[15,10],[14,-3]];
  const currents=u.map((v,k)=>div(v,z[k])),i=sum(currents);
  const s=sum(u.map((v,k)=>mul(v,conj(currents[k]))));
  const displaced=div(i,sum([[1/3,0],...z.map(v=>div([1,0],v))]));
  contains(4,'TN-C-S',(s[0]/mag(s)).toFixed(3),mag(sub(u[2],scale(i,3))).toFixed(1),mag(sub(u[2],displaced)).toFixed(2));
});
test('signed ring flows close around the loop and both paths give the same minimum voltage',()=>{
  const lengths=[30,132,70,52,60],total=lengths.reduce((a,b)=>a+b);
  const loads=[[77,77*tanPhi(.5)],[15/tanPhi(.936),15],[50,-50*tanPhi(.89)],[47,47*tanPhi(.85)]];
  const first=sum(loads.map((s,k)=>scale(s,lengths.slice(k+1).reduce((a,b)=>a+b)/total)));
  const flows=[first];
  for(const s of loads)flows.push(sub(flows.at(-1),s));
  assert.deepEqual(flows.map(([p,q])=>[Math.sign(p),Math.sign(q)]),[[1,1],[1,-1],[-1,-1],[-1,1],[-1,-1]]);
  for(const area of [16,25]){
    const v=[690];
    flows.forEach(([p,q],j)=>v.push(v.at(-1)-lengths[j]*(1000*p/(58*area)+.12*q)/690));
    close(v.at(-1),690);
    close(Math.min(...v),v[2]);
    contains(5,(690-v[2]).toFixed(area===16?2:3));
    if(area===25)contains(5,v[2].toFixed(2));
  }
});
test('phase CT current survives ideal cancellation of the earth current',()=>{
  const c=50*7.2e-9+36*.22e-6,i=omega*c*24000/root3;
  const branch=root3*i,fault=mag(add(polar(branch,30),polar(branch,-30)));
  close(fault,3*i);
  contains(6,...[i,branch,fault,24000/root3/fault].map(x=>x.toFixed(2)),(1/(3*omega**2*c)).toFixed(3));
  const last=items(6).flatMap(i=>i.states).find(s=>s.art.includes('CT1 ≈'));
  assert.ok(last.art.includes('מגע של המופע השני באדמה'));
});
test('graph enlargements retain the solution curves, including the right magnetic boundary',()=>{
  const source=read('assets/concepts-spring-a-2023.mjs');
  for(const [name,n] of [['thermal',7],['tripBand',7],['lobe',8]]){
    const trace=source.match(new RegExp("const "+name+"='([^']+)'"))[1];
    assert.ok(solution(n).includes(trace) && teaching(n).includes(trace),name);
  }
  const threshold=10**(1+(208.93-64)/89);
  assert.ok(threshold>420 && threshold<430);
  close(30*1e6/1000**2,30);
  contains(7,(1000*(115*1.5/1000)**2).toFixed(2),'420','430');
});
test('lighting angles start at the vertical and each pair contributes its own illuminance',()=>{
  const h=Math.sqrt(275*18.9/108),e=(r,k)=>k*18.9*h/(h*h+r*r)**1.5;
  const a=4*e(Math.sqrt(125),260),near=2*e(10,270),far=2*e(Math.sqrt(200),260);
  contains(8,h.toFixed(2),a.toFixed(1),near.toFixed(2),far.toFixed(2),(near+far).toFixed(1),
    ...[10,Math.sqrt(125),Math.sqrt(200)].map(r=>(Math.atan(r/h)/rad(1)).toFixed(2)+'°'));
});
