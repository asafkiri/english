import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA22} from '../assets/concepts-summer-a-2022.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2022/summer-a.json'));
const items=n=>summerA22.get('2022-summer-a-'+n);
const teaching=n=>JSON.stringify(items(n));
const tanPhi=pf=>Math.tan(Math.acos(pf));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const scale=(a,k)=>a.map(x=>x*k);
const mag=a=>Math.hypot(...a);
const sum=xs=>xs.reduce(add,[0,0]);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);

test('summer 2022 A concepts attach exactly once in both reading modes',()=>{
  assert.equal(summerA22.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2022-summer-a-'+n);
    const page=read('exams/2022/summer-a/'+n+'/index.html');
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
const root3=Math.sqrt(3),omega=2*Math.PI*50;
const contains=(n,...values)=>values.forEach(v=>assert.ok(teaching(n).includes(v),n+' missing '+v));

test('each question has a monochrome exercise and the two reading modes share the same data',()=>{
  for(const {number:n} of paper){
    const drawings=items(n).filter(i=>i.check.art);
    assert.ok(drawings.length);
    for(const {check} of drawings)assert.deepEqual([...new Set(check.art.match(/#[a-f0-9]{6}/gi))],['#161616']);
  }
});

test('summer A 2022 totals and original scan overlays in both modes',()=>{
  const all=[...summerA22.values()].flat();
  assert.equal(all.length,58);
  assert.equal(all.flatMap(i=>i.states).length,130);
  assert.equal(all.filter(i=>i.check.art).length,8);
  for(const [n,file,count] of [[1,'q1-p2',3],[7,'q7-p8',4],[8,'q8-p10',2]]){
    const path='content/exams/2022/originals/summer-a/'+file+'.webp';
    assert.equal(teaching(n).split(path).length-1,count);
    const page=read('exams/2022/summer-a/'+n+'/index.html');
    // Count only images inside the new concept panels. Q1 already has a graph outside them.
    const panels=[...page.matchAll(/<div class="concept-panel">([\s\S]*?)<\/div>/g)].map(m=>m[1]).join('');
    assert.equal(panels.split('image href="../../../../'+path+'"').length-1,count);
  }
});

test('road lighting uses the three selected approximate readings and unrounded height',()=>{
  const flux=150*140/1000,h=Math.sqrt(250*flux/94);
  const lx=(d,i)=>i*flux*h/Math.hypot(h,d)**3;
  close(h,7.47,.005);
  close(2*lx(Math.hypot(15,6),550)+lx(6,310),85.9,.05);
  close(250*flux/(h/2)**2,376);
  contains(1,'550','310','85.9','376');
});

const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const inv=([a,b])=>scale([a,-b],1/(a*a+b*b));
test('two-ended line balances both sources and reaches its minimum at C',()=>{
  const lengths=[70,80,60,50,90],z=[1/(34*50),.0003];
  const load=[65,60000/(400*root3*.85),50000/(400*root3),80].map((a,i)=>
    polar(a,(i===2?1:-1)*Math.acos([.707,.85,.65,.9][i])*180/Math.PI));
  const i0=scale(inv(scale(z,350)),4/root3);
  close(i0[0],8.90,.005);close(i0[1],-4.54,.005);
  let i=sub(sum(load.map((a,k)=>scale(a,[280,200,140,90][k]/350))),i0);
  close(i[0],114.63,.005);close(i[1],-49.93,.005);
  let u=[400,0];
  const volts=lengths.map((len,k)=>{
    u=sub(u,scale(mul(z,i),root3*len));
    if(k<4)i=sub(i,load[k]);
    return mag(u);
  });
  volts.forEach((v,i)=>close(v,[390.01,384.26,386.93,390.08,404][i],.005));
  assert.equal(volts.indexOf(Math.min(...volts)),1);
  contains(2,'384.26','114.63','8.90');
});

test('short circuit at B and D, transient cancellation, support spacing and resonance',()=>{
  const b=[8*.2,24**2/400+8*.3];
  close(1.1*24/root3/mag(b),3.664,.0005);
  const [r,x]=sum([scale(b,1000*(.4/22)**2),[2.4,Math.sqrt(17.6**2-4.8**2)/2],[500*50/(57*150),2.5]]);
  const ik=1.1*400/root3/Math.hypot(r,x),phi=Math.atan2(x,r),peak=Math.SQRT2*ik;
  const ac=t=>peak*Math.cos(omega*t-phi),dc=t=>-ac(0)*Math.exp(-omega*r*t/x);
  close(ac(0)+dc(0),0);close(ac(.015),-23.89,.005);close(dc(.015),-1.20,.005);
  const graph=paper[2].solution;
  const layers=[...graph.matchAll(/<g data-layer="ms(\d+)"[^>]*>(.*?)<\/g>/g)];
  assert.deepEqual(layers.map(m=>+m[1]),[0,5,10,15,20]);
  for(const [,ms,layer] of layers){
    const values=[ac(ms/1000),dc(ms/1000)];
    const markers=[...layer.matchAll(/cy="([\d.]+)"/g)];
    assert.equal(markers.length,2);
    for (const [index,value] of values.entries()){
      assert.ok(layer.includes((value<0?'−':'+')+Math.abs(value).toFixed(2)+' kA'));
      close(+markers[index][1],142-100*value/30,.005);
    }
  }
  const shock=peak*(1.3-(r/x-.4)),span=Math.sqrt(1300*12*(8/6)*15*100/(1.76*shock**2));
  close(shock,32.358,.001);close(span,130.1,.05);close(span*1.1*22/24,131.2,.05);
  const hz=l=>112/l**2*Math.sqrt(1.15e6*(8/12)/(.0089*8));
  close(hz(130),21.75,.05);close(hz(86),49.7,.05);
  contains(3,'130.1','131.2','49.7','32.358','436.36');
});

test('bus selection preserves the insulated crossing and opens the opposite branch',()=>{
  const [upper,lower]=items(4)[0].states.map(s=>s.art);
  for(const art of [upper,lower]){
    assert.ok(art.includes('V54C130 54 130 70 115 70'));
    assert.ok(!art.includes('cx="115" cy="62"'));
  }
  assert.match(upper,/M245 124L269 92/);assert.match(lower,/M115 124L139 92/);
  contains(4,'אין מגע','השערה','מנתק הקו');
});

test('healthy phase currents add as vectors, with one inductive margin for all feeders',()=>{
  const a=omega*.21e-6*12*24000;
  close(a/root3,10.97,.005);
  const net=sum([polar(5*a,0),polar(5*a,60)]);
  close(mag(net),164.55,.01);
  const coil=mag(net)+10;
  close(24000/root3/coil/omega,.253,.0005);
  close(mag(sum([net,polar(coil,-150),polar(10,30)])),0);
  contains(5,'164.55','174.55','0.253','−150°');
});

test('same proportional peak, five stages, delta discharge and star capacitance',()=>{
  const p=.8*345,q=.8*(150*tanPhi(.82)+100*tanPhi(.75)+75*tanPhi(.8));
  const target=q-p*tanPhi(.92);
  close(target,81.74,.005);assert.ok(80<target && target<82.5);
  close(p/Math.hypot(p,q-82.5),.9209,.00005);
  const c=20000/(3*omega*400**2);
  close(c*3e6,397.89,.005);close(c*180e3*Math.log(Math.SQRT2*400/50),57.92,.005);
  contains(6,'81.74','0.9209','397.89','57.92');
});

test('corrected transformer, grouped cables, separate interruption and overload checks',()=>{
  const ib=800000/(root3*400),cap=(n,k)=>n*383*.95*k;
  assert.ok(cap(4,.77)<ib && ib<1250 && 1250<cap(5,.75));
  const limit=1.45*cap(5,.75);
  assert.ok(1.3*1250<limit && 1.6*1250>limit);
  const xt=.06*400**2/800,rc=(1000/57)*40/(5*150),xc=.12*40/5;
  close(1.1*400/root3/Math.hypot(rc,xt+xc),19.55,.005);
  close(.9*400/root3/Math.hypot(2*rc,xt+2*xc),14.8,.05);
  contains(7,'uk = 6%','0.77','0.75','14.8','0.3 s','1978.43','עמ׳ 12');
});

test('TT is identified before fault. Only the split has a metallic return to the case',()=>{
  const tt=items(8).find(i=>i.answerTerm==='TT');
  const [body,source,split]=tt.states.map(s=>s.art);
  const [fault,soil]=items(8)[1].states.map(s=>s.art);
  const metal=items(8).find(i=>i.states.length===5).states.at(-1).art;
  for(const s of [body,source,split,fault,soil,metal]){
    assert.ok(s.includes('M280 172V198H170V227'));
    assert.ok(s.includes('M41 98V227'));
  }
  for(const s of [body,source,fault,soil]){
    assert.ok(s.includes('M41 112H224'));
    assert.doesNotMatch(s,/M41 112H170V198|>PEN</);
  }
  for(const s of [split,metal]){
    assert.ok(s.includes('M41 112H170V198') && s.includes('M192 198V112H224'));
    assert.doesNotMatch(s,/M41 112H224|M170 286V311/);
  }
  for(const s of [body,source,split])assert.doesNotMatch(s,/M314 94V172/);
  for(const s of [fault,soil,metal])assert.match(s,/M314 94V172/);
  assert.match(soil,/M170 286V311H41V286/);
  const v=400/root3,rg=5*50/(v-50);
  close(rg,1.382,.0005);close(v*1.38/6.38,49.95,.005);
  contains(8,'1.382','49.95','M676 215V310H648V520','M698 520V359H766');
});
