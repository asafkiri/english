import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerBReform24} from '../assets/concepts-summer-b-reform-2024.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2024/summer-b-reform.json'));
const items=n=>summerBReform24.get('2024-summer-b-reform-'+n);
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

test('summer 2024 B reform concepts attach exactly once in both reading modes',()=>{
  assert.equal(summerBReform24.size,9);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2024-summer-b-reform-'+n);
    const page=read('exams/2024/summer-b-reform/'+n+'/index.html');
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length,'question '+n);
    assert.doesNotMatch(teaching(n),/\p{Cf}/u);
    for(const item of items(n)){
      const anchors=[...source.matchAll(/<(p|h4)>([\s\S]*?)<\/\1>/g)].filter(m=>m[2].includes(item.at));
      assert.equal(anchors.length,1,item.title);
      assert.match(item.book,/97162/);
      assert.doesNotMatch(item.book,/90624/);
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
test('each question includes a monochrome drawing exercise, and the regular paper is separate',()=>{
  for(const {number:n} of paper){
    assert.ok(items(n).length>=5);
    const exercises=items(n).filter(i=>i.check.art);
    assert.ok(exercises.length);
    for(const {check} of exercises)assert.deepEqual([...new Set(check.art.match(/#[a-f0-9]{6}/gi))],['#161616']);
    const regular=withConcepts(solution(n),'2024-summer-b-'+n);
    for(const {title} of items(n))assert.ok(!regular.includes('<summary>'+title+'</summary>'));
  }
});
test('TT is identified before a fault. Opening L1 leaves L3 referenced to N',()=>{
  const [source,local,fault]=items(1)[0].states;
  assert.doesNotMatch(source.art,/>PE</);
  assert.match(local.art,/>PE</);
  assert.match(fault.art,/דרך הקרקע/);
  const u=[0,-120,120].map(a=>polar(400/root3,a)),z=[[3.5,5],[.8,5],[7,-10]];
  const i=u.map((v,k)=>div(v,z[k])),neutral=sum(i),s=sum(u.map((v,k)=>mul(v,conj(i[k]))));
  close(mag(neutral),41.8479,.0001);
  close(Math.atan2(neutral[1],neutral[0])/rad(1),-161.7935,.0001);
  close(s[0]/mag(s),.54893,.00001);
  contains(1,'41.85','0.549',mag(u[2]).toFixed(2),'תקנה 49');
});
test('one charging board versus the transformer, including grouping and voltage drop',()=>{
  const homes=60*4*.4+60*5*.4+12*6*.6,board=20*11*.2;
  const total=mag([homes+240+3*board,homes*tanPhi(.95)+240*tanPhi(.93)]);
  close(total/.6,1093.962,.001);
  const ib=board/(.4*root3),drop=a=>board*1000*70/(400*57*2*a);
  assert.ok(63<ib && ib<80 && drop(16)>4 && drop(25)<4);
  assert.ok(2*101*.91*.45>80 && 2*101*.91*.41<80);
  contains(2,'1,093.96',ib.toFixed(4),drop(25).toFixed(2),'TN-S','0.41');
});
test('meter subtracts magnitudes and its shunt remains connected in both states',()=>{
  const z=[.4,.2],m=[13,7],v=sub([240,0],mul(z,scale([10000,-5000],1/240)));
  const i=div(v,add(m,scale(z,2))),v2=mul(i,m);
  close((mag(v)-mag(v2))/mag(i),.89404,.00001);
  close(mag(sub(v,v2))/mag(i),2*mag(z));
  for(const j of [0,1])assert.match(items(3)[j].states[0].art,/M284 43V191/);
  contains(3,mag(v).toFixed(2),mag(i).toFixed(5),mag(v2).toFixed(2),'0.89404','0.949');
});
test('grid fault paths stop at A, CB2 and B respectively. Peak and sample differ',()=>{
  const a=sum([[0,484/350],scale([.015,.12],484/45),scale([.18,omega*.0013],6)]);
  const cb=add(scale(a,1000/55**2),[.5632,Math.sqrt(4.48**2-.5632**2)]);
  const b=add(cb,[230*.07,omega*.33*.23]),i=1.1*400/root3/mag(b);
  const delta=rad(35)-Math.atan2(b[1],b[0]),tau=b[1]/(omega*b[0]);
  const instantaneous=Math.SQRT2*i*(Math.sin(Math.PI+delta)-Math.sin(delta)*Math.exp(-.01/tau));
  contains(4,(1.1*22/root3/mag(a)).toFixed(2),(1.1*400/root3/mag(cb)).toFixed(2),
    (Math.SQRT2*1.2*i).toFixed(2),instantaneous.toFixed(2),'אין די נתוני מנוע','עכבת הקו דומיננטית');
  assert.equal(solution(4).split('1.1 × 400 ÷ (√3').length-1,2);
  assert.equal(solution(4).split('1.1 × 22 ÷ (√3').length-1,1);
  const periodic=Math.SQRT2*i*Math.sin(Math.PI+delta);
  for(const [layer,value] of [['total',instantaneous],['ac',periodic],['dc',instantaneous-periodic]]){
    const graph=solution(4).split('data-layer="'+layer+'"')[1].split('</g>')[0];
    const y=(146-9.4*value).toFixed(2);
    assert.ok(graph.includes('L189.00 '+y));
    assert.ok(graph.includes('cy="'+y+'"'));
    assert.ok(graph.includes('+'+value.toFixed(2)+' kA'));
  }
});
test('daily energy weighting and constant compensation move the peak to the morning',()=>{
  const p=[400,1560,1200,560],pf=[.75,.93,.7,.8],h=[6,8,4,6];
  const q=p.map((v,i)=>v*tanPhi(pf[i])),energy=a=>a.reduce((s,v,i)=>s+v*h[i],0);
  const cap=(energy(q)-energy(p)*tanPhi(.92))/24;
  const demand=c=>p.map((v,i)=>Math.hypot(v,q[i]-c));
  const peak=a=>a.indexOf(Math.max(...a));
  assert.equal(peak(demand(0)),2);assert.equal(peak(demand(cap)),1);
  assert.equal(energy(p),23040);
  contains(5,cap.toFixed(2),demand(0)[2].toFixed(2),demand(cap)[1].toFixed(2),'0.847');
});
test('rounded bank crosses cable limit. Life cost uses actual loading, not optimal loading',()=>{
  const [p,q]=sum([[670,.85],[230,.90],[560,.75]].map(([i,pf])=>polar(root3*.4*i,Math.acos(pf)/rad(1))));
  const cap=q-p*tanPhi(.93),current=c=>c/(root3*.4);
  assert.ok(current(cap)<356 && current(250)>356 && current(250)<407);
  assert.ok(current(cap)*1.43>500 && current(250)*1.43<630);
  const beta=p/(.93*1250),cost=(buy,fe,cu)=>buy+175200*.55*(fe+beta**2*cu);
  close(cost(56000,2.94,13.4)-cost(67000,1.5,11),245353,.5);
  contains(6,Math.sqrt(1.5/11).toFixed(4),cap.toFixed(3),beta.toFixed(5),'185 ממ״ר','245,353');
});
test('ring voltage drop agrees along both paths and every line dissipates heat',()=>{
  const lengths=[66,55,47,45,10],loads=[[106,106*tanPhi(.7)],scale([1,tanPhi(.82)],root3*.4*77.5*.82),
    scale([1,-tanPhi(.9)],25.55*.9),[16/tanPhi(.8),16]];
  const oa=sum(loads.map((v,i)=>scale(v,lengths.slice(i+1).reduce((a,b)=>a+b)/223)));
  const flows=loads.reduce((xs,v)=>[...xs,sub(xs.at(-1),v)],[oa]);
  assert.ok(flows.slice(1).every(([p,q])=>p<0&&q<0));
  const drops=flows.map(([p,q],i)=>lengths[i]*(p/2900+.0001*q)/.4);
  close(drops.reduce((x,y)=>x+y),0);
  const watts=flows.reduce((s,v,i)=>s+3*(mag(v)/(.4*root3))**2*lengths[i]/2900,0);
  close(watts,4020.15,.01);
  contains(7,drops[0].toFixed(3),'4,020.15','44.0698');
});
test('delta has no neutral. Coil cancels the capacitive component and reverses the remainder',()=>{
  const c=3e6/(omega*22000**2),ic=3*omega*c*22000/root3,il=1.1*ic;
  contains(8,'Yd1','שנאי הארקה',(c/1e-7).toFixed(2),ic.toFixed(2),il.toFixed(2),
    (il-ic).toFixed(2),(22000/(root3*omega*il)).toFixed(5),'−90°','לזרם אפס אין זווית');
  assert.doesNotMatch(items(8)[0].states[0].art,/>N</);
});
test('four distinct floor projections use both horizontal offsets and height',()=>{
  const e=[2.5,7.5,12.5,17.5].reduce((s,x)=>s+400*3.5/Math.hypot(x-10,2.5,3.5)**3,0);
  contains(9,e.toFixed(2),(50*100/(4*.5*75)).toFixed(2),(25*2/12).toFixed(2),(100*2/12).toFixed(2));
  const [near,far]=items(9)[1].states;
  assert.match(near.art,/M140 87L180 127/);
  assert.match(far.art,/M60 87L180 127/);
  assert.doesNotMatch(far.art,/M140 87L180 127/);
});

test('nested explanations stay out of print, and the lighting section uses r for the direct ray',()=>{
  assert.match(read('assets/seo.css'),/details > :not\(summary\):not\(\.concept-help\)/);
  assert.match(read('assets/concepts.css'),/@media print [^}]*\.concept-help[^}]*display:none/);
  contains(9,'r ≈ 4.97 m','d ≈ 3.54 m','Ih / r³');
});
