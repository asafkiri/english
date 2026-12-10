import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA23} from '../assets/concepts-summer-a-2023.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2023/summer-a.json'));
const items=n=>summerA23.get('2023-summer-a-'+n);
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

test('summer 2023 A concepts attach exactly once in both reading modes',()=>{
  assert.equal(summerA23.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2023-summer-a-'+n);
    const page=read('exams/2023/summer-a/'+n+'/index.html');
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
test('one transformer for fault duty and correction, two for sharing',()=>{
  const z=.062*400**2/1250000,r=8600*(400/1250000)**2;
  const ik=.44/(root3*Math.hypot(r,Math.sqrt(z*z-r*r)+400**2/125e6));
  const [p,q]=sum([[250,.85],[160,.9],[120,.83],[135,.8]].map(([s,pf])=>polar(s,Math.acos(pf)*180/Math.PI)));
  const bank=q-p*tanPhi(.94),load=p/.94;
  close(ik,27.585,.0005);
  close(bank,144.6287,.00005);
  close(bank*(480/400)**2,208.27,.005);
  close(load/1250,.4801,.00005);
  contains(1,fixed(ik,3),fixed(bank),fixed(load*4.7/9.7),fixed(load*5/9.7),'95.25%');
  assert.match(solution(1),/208\.27/);
});
test('train loop counts both conductors and normalizes the triangular loss by length',()=>{
  const length=30/4,ratio=200/5;
  assert.equal(1500-4.5*ratio*2*.02*length,1446);
  const area=(4*ratio)**2*.02*length**2/2;
  close(2*area/length*60/30/1000,7.68);
  const stations=20*35*16,energy=stations+64*2*240;
  close(energy/1e3,41.92);
  close(energy/Math.hypot(energy,stations*tanPhi(.82)),.983,.0005);
  contains(2,'1,446','7.68','41.92','0.983','1,920');
});
test('capacitive tap, uniform density, segment drops, losses and L–N fault stop at the right nodes',()=>{
  const load=(i,pf,lead=-1)=>[i*pf,lead*i*Math.sqrt(1-pf**2)];
  const taps=[load(36,.82),[40,0],load(25,.65,1),load(3300/(230*.9),.9)];
  const currents=taps.map((_,i)=>sum(taps.slice(i))),length=[15,25,35,10];
  const dx=currents.reduce((s,v,i)=>s-2*.00012*v[1]*length[i],0);
  const density=(230*.03-dx)*58/(2*currents.reduce((s,v,i)=>s+v[0]/mag(v)*length[i],0));
  close(density,2.51069,.00001);
  const sizes=currents.map(v=>[6,10,16,25,35,50].find(a=>a>=mag(v)/density));
  assert.deepEqual(sizes,[50,35,16,10]);
  const z=length.map((l,i)=>[2*l/(58*sizes[i]),2*l*.00012]);
  const drops=currents.map((v,i)=>mul(v,z[i]));
  close(230-sum(drops.slice(0,2))[0],227.27,.005);
  close(100*sum(drops)[0]/230,2.37,.005);
  close(currents.reduce((p,v,i)=>p+mag(v)**2*z[i][0],0),321.12,.005);
  const ik=.23/mag(sum(z.slice(0,3)));
  close(ik,2.056,.0005);
  contains(3,'321','227.27',fixed(ik,3),fixed(ik*Math.SQRT2),'0.126');
});
test('floating neutral obeys KCL, reverse voltage and opening L3',()=>{
  const u=400/root3,emf=[0,-120,120].map(a=>polar(u,a));
  const y=[[2000,1],[1200,1],[1600,.89]].map(([p,pf])=>[p/u**2,-p*tanPhi(pf)/u**2]);
  const offset=ys=>div(sum(ys.map((v,i)=>mul(v,emf[i]))),sum(ys));
  const n=offset(y),currents=y.map((v,i)=>mul(v,sub(emf[i],n)));
  close(mag(sum(currents)),0);
  const [p,q]=sum(currents.map((v,i)=>mul(sub(emf[i],n),conj(v))));
  close(p,4839,.5);close(q,813,.5);
  const open=offset(y.slice(0,2)),angle=v=>Math.atan2(v[1],v[0])*180/Math.PI;
  close(mag(sub(emf[0],open)),150);
  contains(4,...currents.map(v=>fixed(mag(v))),fixed(mag(n)),fixed(angle(scale(n,-1))),fixed(mag(open)),fixed(angle(open)),'4.839');
  const views=items(4).find(x=>x.title.includes('איזה מעגל נשאר')).states;
  assert.ok(views[0].art.includes('M146 161l27 -19M187 161H317'));
  assert.ok(!views[0].art.includes('M146 161H317'));
});
test('one CT versus fault current, parallel tuning after extending only the cable',()=>{
  const u=33000/root3,c=40*8e-9+35*.2e-6,ic=u*omega*c,il=u/(omega*.5);
  const total=1/(3*omega**2*(c+30*.2e-6)),extra=1/(1/total-1/.5);
  close(3*ic-il,10.15,.005);
  close(extra,.5144,.00005);
  close(il+u/(omega*extra),3*u*omega*(c+30*.2e-6));
  contains(5,fixed(ic),fixed(3*ic),fixed(il),fixed(extra,4),'13.32','33 קילו־וולט');
});
test('medical wing demand, closed grouping versus alternate row, separate PE',()=>{
  const [p,q]=sum([[8,3,.5,.95],[10,5,1,.95],[1,5,1,1],[1,80,1,.87],[2,33,1,.9],[4,8,.85,.85],[100,3.6,.1,.95]].map(([n,w,k,pf])=>scale([1,tanPhi(pf)],n*w*k)));
  const s=Math.hypot(p,q);
  close(s*1000/(root3*400),438.41,.005);
  assert.ok(2*257*.95<500 && 3*224*.95*.7<500 && 3*257*.95*.7>500);
  assert.ok(1.3*500<=1.45*3*257*.95*.7);
  contains(6,fixed(s),'250.63','512.72',fixed(3*224*.95*.79),'תקנה 19','50 קילו');
  const [missing,connected]=items(6).at(-1).states;
  assert.ok(!missing.art.includes('M274 157H154V195'));
  assert.ok(connected.art.includes('M274 157H154V195'));
});
test('open tie, different transformer impedances and both possible instantaneous fault locations',()=>{
  const a=[.02,.4+.14*22**2/30],b=add(scale(a,(.4/22)**2),[0,.068*.4**2/2.5]);
  const rms=(u,z)=>1.1*u/(root3*mag(z));
  const instant=(u,z,t)=>{
    const theta=Math.atan2(z[1],z[0]),tau=z[1]/(omega*z[0]);
    return Math.SQRT2*rms(u,z)*(Math.sin(omega*t-theta)+Math.sin(theta)*Math.exp(-t/tau));
  };
  close(instant(.4,b,0),0);
  close(instant(.4,b,.015),68.19,.005);
  close(instant(22,a,.015),7.12,.005);
  const drop=400*.6*(.078-.068);
  contains(7,fixed(rms(22,a)),fixed(rms(.4,b)),fixed(instant(22,a,.01)),fixed(instant(.4,b,.015)),fixed(instant(22,a,.015)),fixed(drop/root3),fixed(drop*Math.sqrt(1-.93**2)));
  for(const frame of items(7)[0].states)assert.ok(frame.art.includes('M309 119L289 86'));
});
test('street lighting separates half pitch, offset, three-pole redesign and hemisphere',()=>{
  const h=8,I=5500,d=h*Math.tan(Math.acos(Math.cbrt(12.5*h*h/I)));
  const lux=(x,y)=>I*h/(h*h+x*x+y*y)**1.5;
  const near=(x,y)=>2*lux(x,y),three=(x,y)=>near(x,y)+lux(3*x,y);
  close(near(d,0),25);
  let lo=d,hi=2*d;
  for(let i=0;i<50;i++){const mid=(lo+hi)/2;if(three(mid,0)>25)lo=mid;else hi=mid;}
  close(three(lo,0),25);
  contains(8,fixed(2*d),fixed(near(d,4)),fixed(three(d,4)),fixed(2*lo),fixed(three(lo,4)),fixed(I*2*Math.PI/150,1));
});

test('first insulation fault touches the case only at the fault, and PE stays separate',()=>{
  const fault=items(6).flatMap(x=>x.states).find(x=>x.label==='תקלה ראשונה במעטפת').art;
  // Case wall at x=214 has gaps around both working conductors (y=60,130).
  assert.match(fault,/M214 50V16H340V159H214V141M214 118V72/);
  assert.match(fault,/M93 60H271V130H93/);
  assert.match(fault,/M241 60l-17 18h6l-16 16/);
  assert.match(fault,/M274 159V190/);
});
