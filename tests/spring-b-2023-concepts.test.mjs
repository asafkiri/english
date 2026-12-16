import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springB23} from '../assets/concepts-spring-b-2023.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2023/spring-b.json'));
const items=n=>springB23.get('2023-spring-b-'+n);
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

test('spring 2023 B concepts attach exactly once in both reading modes',()=>{
  assert.equal(springB23.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2023-spring-b-'+n);
    const page=read('exams/2023/spring-b/'+n+'/index.html');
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

const fixed=(v,d=2)=>v.toFixed(d);
test('parallel cable limits, two meanings of line reactance and unchanged breaker',()=>{
  const limit=i=>2*i*.91*.75,r=50/(57*480);
  const drop=x=>root3*400*(r*.85+x*Math.sqrt(1-.85**2));
  const improved=400*.85/.92;
  assert.ok(improved<limit(283) && limit(283)<400 && 400<limit(326) && limit(326)<500);
  contains(1,fixed(limit(326)),fixed(limit(283),3),fixed(improved),fixed(.4*root3*limit(326)),fixed(.4*root3*400),
    ...[.005,.0025].flatMap(x=>[fixed(drop(x)),fixed(drop(x)/4,3)]));
});
test('busbar continuous, thermal and mechanical criteria remain separate from daily compensation',()=>{
  const loads=[[13*10.5*.85,.88,18],[8*8*.85,.86,12],[30,.85,24]];
  const total=energy=>sum(loads.map(([p,f,h])=>scale([p,p*tanPhi(f)],energy?h:1)));
  const bank=([p,q])=>q-p*tanPhi(.94);
  const i=mag(total(false))/(.4*root3),fault=1.1*400/(root3*Math.hypot(.056,.012));
  const area=f=>f*root3/176;
  const peak=2*fault*Math.SQRT2/1000;
  const span=Math.sqrt(12*(4*.5**2/6)*5*100/(1.76*peak**2));
  assert.ok(i<383 && 383<400 && 400<482);
  contains(2,fixed(i),fixed(area(fault)),fixed(area(2*fault)),fixed(span),fixed(50*span,0),
    fixed(bank(total(false))),fixed(bank(total(true))),fixed(bank(total(true))/24));
});
test('the last aluminium segment contributes only to B and the tap ratio reduces the LV voltage',()=>{
  const mv=scale([100*1000/(34*185),100*.095],(400/22000)**2);
  const tr=scale([.015,.06],400**2/1250);
  const a=sum([mv,tr,scale([1000/(57*300),.08],20/4)]);
  const b=add(a,scale([1000/(34*150),.08],57));
  const i=z=>1.1*400/root3/mag(z),k=1.06-(b[0]/b[1]-1)*.02/.2;
  const peak=Math.SQRT2*k*i(b);
  contains(3,fixed(i(a)),fixed(i(b)),fixed(k,5),fixed(peak),fixed(150/.95),fixed(400*1.023*22/22.55));
  const html=solution(3);
  for(const value of [i(a),i(b),peak]) assert.ok(html.includes(fixed(value)+' kA'));
  assert.equal(html.split(String.raw`=\frac{1.1\cdot\textcolor{#1d4e89}{400}}`).length-1,2);
  assert.ok(html.includes('√2 × '+fixed(i(b),4)+' × '+fixed(k,5)));
  assert.doesNotMatch(html,/1\.1 × √2|27\.55|12\.538|12\.54 kA/);
  const [A,B]=items(3)[2].states;
  assert.ok(A.art.includes('cx="225" cy="89" r="4" fill="#aa3320"'));
  assert.ok(B.art.includes('cx="329" cy="89" r="4" fill="#aa3320"'));
});
test('delta line current uses two phasors and only the selected conductor opens',()=>{
  const u=[0,-120,120].map(a=>polar(400/root3,a)),z=[[2.8,1.2],[2.6,.7],[5.4,-1.3]];
  const i=u.map((v,k)=>div(v,z[k])),s=sum(u.map((v,k)=>mul(v,conj(i[k])))),a=22000/(400/root3);
  contains(4,'TN-C-S',fixed(s[0]/mag(s),3),fixed(a,3),fixed(mag(sub(i[0],i[1]))/a,3));
  const [common,split]=items(4)[0].states;
  assert.ok(!common.art.includes('>PE<') && split.art.includes('>PE<'));
  const A=items(4).at(-2).states[1].art,B=items(4).at(-1).states[1].art;
  for(const [art,phase,pen] of [[A,false,true],[B,true,false]]){
    assert.equal(art.includes('M259 35H285'),phase);
    assert.equal(art.includes('M111 166H137'),pen);
    assert.ok(art.includes('>PE<') && art.includes('>מעטפת<'));
  }
});
test('ring component directions, voltage at all nodes, minimum cross section and AB loss',()=>{
  const lengths=[85,355,60,45,200],loads=[[566,.5],[395,.78],[465,-.8],[1100,.6]].map(([p,f])=>[p,p*Math.sign(f)*tanPhi(Math.abs(f))]);
  const first=sum(loads.map((s,k)=>scale(s,lengths.slice(k+1).reduce((a,b)=>a+b)/745)));
  const flows=[first];
  for(const s of loads)flows.push(sub(flows.at(-1),s));
  assert.deepEqual(flows.map(([p,q])=>[Math.sign(p),Math.sign(q)]),[[1,1],[1,1],[1,-1],[-1,1],[-1,-1]]);
  const [p,q]=sum(flows.slice(0,3).map((s,k)=>scale(s,lengths[k])));
  const area=p/(58*(198*6.6-.00012*q));
  const v=[6600];
  flows.forEach(([p,q],k)=>v.push(v.at(-1)-lengths[k]*(p/(58*4)+.00012*q)/6.6));
  close(v.at(-1),6600);close(Math.min(...v),v[3]);
  const loss=3*(mag(flows[1])/(root3*6.6))**2*355/(58*4)/1000;
  contains(5,fixed(area,4),fixed(v[3]),fixed(loss),...v.slice(1,5).map(u=>fixed(6600-u)));
});
test('neutral branch determines the summation CT reading under either grounding choice',()=>{
  const u=24000/root3,r=u/35,l=u/(omega*.4),c=3*omega*u*(20*7.5e-9+55*.18e-6);
  const ratings=[16,25,63].map(s=>s*1000/(24*root3));
  assert.ok(ratings[0]<r && ratings[1]>Math.hypot(r,c));
  contains(6,...[r,l,c,Math.hypot(r,c),c-l].map(x=>fixed(x)),...ratings.map(x=>fixed(x,1)));
  const resistor=items(6)[0].states[1].art,coil=items(6).find(x=>x.title.includes('מה הסליל מקזז')).states[0].art;
  for(const [art,a,b] of [[resistor,17,0],[coil,0,17]]){
    assert.ok(art.includes('M62 191l'+a+' -29') && art.includes('M148 191l'+b+' -29'));
    assert.ok(art.includes('M289 112V213') && art.includes('CTΣ'));
  }
});
test('metal board fault and overlapping operating times are evaluated at the same current',()=>{
  const z=Math.hypot(.544,.203),i=400/root3/z;
  contains(7,fixed(z,5),fixed(i,0),fixed(.9*i,0),'0.13','0.27','1,000','אין סדר מובטח');
  assert.ok(.005<.13 && .27<2);
});
test('light at the centre, two pairs at B and the required power per lamp',()=>{
  const flux=150*163/1000,h=Math.sqrt(275*flux/112),r=[Math.hypot(17.5,7.5),7.5,Math.hypot(35,7.5)];
  const [a,b,c]=r.map((d,k)=>[4,2,2][k]*[270,300,100][k]*flux*h/(d*d+h*h)**1.5);
  contains(8,fixed(h,4),fixed(a),fixed(b),fixed(c),fixed(b+c),fixed(150*50/a),...r.map(d=>fixed(Math.atan(d/h)/rad(1))+'°'));
});
test('graph overlays use the same original pages and resolve in nested reading pages',()=>{
  for(const [n,file] of [[7,'q7-p8.webp'],[8,'q8-p10.webp']]){
    const src='content/exams/2023/originals/spring-b/'+file;
    assert.ok(solution(n).includes(src));
    const page=read('exams/2023/spring-b/'+n+'/index.html');
    const views=items(n).flatMap(i=>i.states).filter(s=>s.art.includes('<image '));
    assert.ok(views.length>=4);
    for(const {art} of views){
      assert.ok(art.includes('href="'+src+'"'));
      assert.ok(page.includes(art.replace('href="'+src,'href="../../../../'+src)));
    }
  }
});
