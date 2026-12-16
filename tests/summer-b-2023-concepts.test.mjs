import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerB23} from '../assets/concepts-summer-b-2023.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2023/summer-b.json'));
const items=n=>summerB23.get('2023-summer-b-'+n);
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

test('summer 2023 B concepts attach exactly once in both reading modes',()=>{
  assert.equal(summerB23.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2023-summer-b-'+n);
    const page=read('exams/2023/summer-b/'+n+'/index.html');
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

const fixed=(v,d=2)=>v.toFixed(d).replace('-', '−');
const power=(p,pf,sign=1)=>[p,sign*p*tanPhi(pf)];
const parallel=(a,b)=>div(mul(a,b),add(a,b));

test('server farm: redundancy, common versus separate sources and capacitor rating',()=>{
  const loads=sum([[250,.85],[560,.95],[220,.83],[940,.8],[220,.95]].map(([s,f])=>power(s*f,f)));
  const beta=mag(loads)/2500,r=8.6/1250,x=Math.sqrt(.062**2-r*r);
  const input=add(loads,[2*(1.2+8.6*beta**2),2500*x*beta**2]);
  const z=scale([r,x],400**2/1250),grid=[0,400**2/250000];
  const fault=z=>440/(root3*mag(z));
  const q=940*.8*(tanPhi(.8)-tanPhi(.94));
  const values=[mag(loads)/(22*root3),mag(input)/(22*root3),fault(add(grid,parallel(z,z))),fault(scale(add(grid,z),.5)),q,q*1.1**2];
  assert.deepEqual(values.map(v=>+fixed(v)),[56.85,58.74,55.17,59.27,291.06,352.18]);
  contains(1,...values.map(v=>fixed(v)));
});

test('charging: simultaneous demand, growth only on charging, sales in kVAh and both return paths',()=>{
  const base=add(power(40*.55*.8,.84),power(22,.94));
  const s=10*192*.3+7*22*.4,ev=power(.95*s,.95),all=add(base,ev);
  const six=mag(add(base,scale(ev,1.08**6)));
  const cost=10*10000+7*5000+6000,annual=h=>s*h*365*.4*.05-cost*.1;
  const months=[24,12,8].map(h=>fixed(12*cost/annual(h),1));
  assert.deepEqual(months,['17.3','40.5','73.1']);
  assert.ok(annual(3)<0 && annual(3.04)>0);
  close(all[0]*24,15487.68);
  contains(2,fixed(mag(all)),fixed(six),fixed(six/(root3*.4)),...months,fixed(230/40),fixed(230/530),'השערה');
});

test('ring power balances, matching drops from both sides, five losses and open switch',()=>{
  const loads=[power(325,.89),power(560,.65),power(280,.78,-1),power(854,.6)];
  const oa=scale(sum(loads.map((s,i)=>scale(s,[4.35,1.85,1.05,.2][i]))),1/4.9);
  const ab=sub(oa,loads[0]),od=sub(sum(loads),oa),dc=sub(od,loads[3]),cb=sub(dc,loads[2]);
  close(mag(sub(add(ab,cb),loads[1])),0);
  const left=add(scale(oa,.55),scale(ab,2.5));
  const right=(a,b,c)=>sum([scale(a,.2),scale(b,.85),scale(c,.8)]);
  close(mag(sub(left,right(od,dc,cb))),0);
  const drop=([p,q],f)=>(1000*p/(58*f)+.12*q)/3.3;
  assert.ok(drop(left,70)>99 && drop(left,95)<99);
  const losses=[oa,ab,od,dc,cb].map((s,i)=>3*(mag(s)/(3.3*root3))**2*[.55,2.5,.2,.85,.8][i]/(58*95));
  const open=right(sum(loads.slice(1)),sum(loads.slice(1,3)),loads[1]);
  contains(3,fixed(drop(left,70)),fixed(drop(left,95)),...losses.map(v=>fixed(v)),fixed(losses.reduce((a,b)=>a+b)),fixed(3300-drop(open,95)));
});

test('TT identification precedes the fault path, and the neutral survives the phase break',()=>{
  const first=items(4)[0];
  assert.equal(first.answerTerm,'TT');
  assert.match(first.states[0].art,/q4-p5.webp/);
  assert.match(first.states[1].art,/מקומית/);
  assert.match(first.states[2].art,/דרך האדמה/);
  const u=[0,-120,120].map(d=>polar(400/root3,d));
  const currents=[[2,2],[1,25],[2.4,-16]].map((z,i)=>div(u[i],z));
  const s=currents.map((v,i)=>mul(u[i],conj(v)));
  const pf=v=>v[0]/mag(v);
  const cuts=s.map(v=>pf(sub(sum(s),v)));
  assert.equal(cuts.indexOf(Math.max(...cuts)),1);
  contains(4,fixed(mag(sum(currents))),fixed(mag(u[1])),fixed(pf(sum(s)),3),...cuts.map(x=>fixed(x,3)),'RA ≤ 5 Ω');
});

test('grounding transformer keeps the generator current distinct from resistor current',()=>{
  const u=15000/root3,n=100,i=20e6/(root3*15000)/2;
  const r=(u/n)/(i*n);
  close(r*n*n,u/i);
  close(mag(sub(polar(u,120),[u,0])),15000);
  contains(5,fixed(u/n),fixed(u/n/20),fixed(r*1000),fixed(i),fixed(i*n,0),'15 kV');
  assert.ok(solution(5).indexOf(items(5).at(-1).at)>solution(5).indexOf('ה׳ · מה מרוויחים'));
});

test('factory: approximate log graph edge and distinct breaker and fuse overload checks',()=>{
  const s=sum([power(100+92+48+36,.95),power(180,.87),power(27.2,.85),[5,0]]);
  const amp=mag(s)/(.4*root3),c=k=>6*253*.91*k;
  assert.ok(c(.5)<amp && amp<800 && c(.6)>800);
  assert.ok(1.3*800<=1.45*c(.6) && 1.6*800>1.45*c(.6) && 1.6*800<=1.45*c(.7));
  close(10**((222-81)/(305-81)),4.3,.06);
  contains(6,'q6-p7.webp',fixed(mag(s)),fixed(amp),fixed(230/4300,4),...[.5,.6,.7].map(k=>fixed(c(k))),fixed(1280/1.45));
});

test('corrected point A, open coupler comparison and instantaneous current at B',()=>{
  const a=parallel([.2*1.5,.4*1.5+.14*33**2/45],[0,.14*33**2/5]);
  const b=add(scale(a,(.4/33)**2),parallel([0,.008],[0,.007]));
  const rms=(v,z)=>1.1*v/(root3*mag(z));
  const half=(v,z,phase)=>{
    const delta=rad(phase)-Math.atan2(z[1],z[0]),tau=z[1]/(omega*z[0]);
    return Math.SQRT2*rms(v,z)*(Math.sin(Math.PI+delta)-Math.sin(delta)*Math.exp(-.01/tau));
  };
  const spread=.74*1.6e6/(400*root3)*.001;
  const peak=half(33,a,0);
  const ac=Math.SQRT2*rms(33,a)*a[1]/mag(a);
  assert.ok(spread<10 && half(.4,b,90)<0);
  contains(7,'עמ׳ 10',fixed(rms(33,a),3),fixed(ac),fixed(peak-ac),fixed(peak),fixed(spread),fixed(rms(.4,b)),fixed(half(.4,b,90)),fixed(2.368*8/15,3));
  const html=solution(7);
  assert.ok(html.includes('1.1 × 33 ÷ '));
  assert.ok(html.includes(fixed(rms(33,a),6)+' kA'));
  assert.ok(html.includes(fixed(peak,4)+' kA ≈ '+fixed(peak)+' kA'));
  assert.doesNotMatch(html,/5\.387|13\.77|13\.8 kA/);
  const modes=items(7)[0].states.map(s=>[s.art.includes('M125 195H160'),s.art.includes('M307 130V96')]);
  assert.deepEqual(modes,[[false,true],[false,false],[true,true]]);
});

test('road illumination: three actual sources and two different ground geometries',()=>{
  const intensity=300*200*150/1000;
  const lux=d=>intensity*100/(100+d*d)**2;
  const a=l=>2*lux(l/2)+lux(1.5*l);
  let lo=0,hi=80;
  for(let k=0;k<60;k++){const mid=(lo+hi)/2;if(a(mid)>45)lo=mid;else hi=mid;}
  const b=lux(7.5)+2*lux(Math.hypot(lo,7.5));
  close(a(lo),45);
  close(a(20),45.9);
  contains(8,intensity,fixed(lo,8),fixed(lux(lo/2),4),fixed(lux(1.5*lo),4),fixed(b));
});

test('all original inset images resolve from interactive and reading pages',()=>{
  for(const [n,file] of [[4,'q4-p5.webp'],[6,'q6-p7.webp']]){
    const path='content/exams/2023/originals/summer-b/'+file;
    assert.ok(readFileSync(new URL('../'+path,import.meta.url)).length);
    contains(n,path);
    assert.ok(read('exams/2023/summer-b/'+n+'/index.html').includes('href="../../../../'+path+'"'));
  }
});
