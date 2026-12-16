import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springB22} from '../assets/concepts-spring-b-2022.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2022/spring-b.json'));
const items=n=>springB22.get('2022-spring-b-'+n);
const teaching=n=>JSON.stringify(items(n));
const tanPhi=pf=>Math.tan(Math.acos(pf));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const scale=(a,k)=>a.map(x=>x*k);
const mag=a=>Math.hypot(...a);
const sum=xs=>xs.reduce(add,[0,0]);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);

test('spring 2022 B concepts attach exactly once in both reading modes',()=>{
  assert.equal(springB22.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2022-spring-b-'+n);
    const page=read('exams/2022/spring-b/'+n+'/index.html');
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

test('fault loop, inception angles and half cycle sample',()=>{
  const x=Math.sqrt(.53**2-.3**2),phi=Math.atan2(x,.3),tau=x/(omega*.3);
  close(2*6.98/root3,8.06,.005);
  close(1.1*400/root3/(57/2),8.91,.005);
  close(phi*180/Math.PI-90,-34.47,.005);
  const i=t=>Math.SQRT2*430*(Math.sin(omega*t-phi)+Math.sin(phi)*Math.exp(-t/tau));
  close(i(0),0);close(i(.01),559.3,.1);
  contains(1,'8.91','8.06','−34.47','145.53','559.3');
});
test('diversity applies to flats only and cable grouping changes the count',()=>{
  const p=.51*(28*8+28*9+4*10),s=Math.hypot(p+110,p*tanPhi(.95)+110*tanPhi(.9));
  close(s/.4/root3,575.15,.005);close((p+110)*1.44/.925,580.92,.005);
  const limit=1600/1.45,capacity=(n,k)=>n*426*.91*k;
  assert.ok(capacity(3,.82)<limit && capacity(4,.77)>limit && capacity(3,1)>limit && capacity(2,1)<limit);
  contains(2,'575.15','580.92','0.82','0.77','1163');
});
test('refer the generator separately to each bus before adding the local transformer',()=>{
  const fault=(v,s,x)=>1.1*v/root3/(v*v*(.14/92+x/s));
  close(fault(161,92,.2)*1000,1067.37,.01);
  const b=fault(.72,5,.11)*1000;
  close(b,37499.90,.02);close(b*root3/155,419.04,.01);
  assert.ok(3590<5000/.72/root3 && 5000/.72/root3<4310);
  contains(3,'1067.37','37500','419.04','4310');
});
test('star bank at rated frequency and series resonance at 189 Hz',()=>{
  const p=60/(tanPhi(.68)-tanPhi(.92)),c=20000/(omega*400**2),l=1/((2*Math.PI*189)**2*c);
  const ratio=1/(1-omega**2*l*c);
  close(p,91.99,.005);close(l*1000,1.7822,.00005);
  close(400/root3*ratio,248.32,.005);close(p*ratio,98.91,.005);
  contains(4,'1.7822','248.32','91.99','98.91');
});
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const inv=([a,b])=>scale([a,-b],1/(a*a+b*b));
test('floating star potential satisfies KCL and shifts all three branch voltages',()=>{
  const u=[0,-120,120].map(d=>polar(400/root3,d)),y=[[5,8],[10,5],[20,-2]].map(inv);
  const current=v=>sum(u.map((e,i)=>mul(sub(e,v),y[i])));
  const old=current([0,0]),v=mul(old,inv(sum(y)));
  close(mag(old),25.31,.005);close(mag(v),113.10,.005);close(mag(current(v)),0);
  u.forEach((e,i)=>close(mag(sub(e,v)),[242.13,158.44,338.59][i],.005));
  contains(5,'25.31','113.10','158.44','338.59');
});
test('ring flow signs and minimum voltage follow from the four individual loads',()=>{
  const loads=[56,25,53,36].map((p,i)=>[p,p*tanPhi([.5,.78,.8,.6][i])*(i===2?-1:1)]);
  const d=[42,33,40,45,20],total=d.reduce((a,b)=>a+b);
  let flow=scale(sum(loads.map((s,i)=>scale(s,d.slice(i+1).reduce((a,b)=>a+b)))),1/total);
  let moment=[0,0];const signs=[],drop=[],area=[];
  d.forEach((len,i)=>{
    signs.push(flow.map(Math.sign));moment=add(moment,scale(flow,len));
    const [p,q]=scale(moment,1000/400);
    drop.push(p/(58*25)+q*.0001);area.push(p/(58*(8-q*.0001)));
    if(i<4)flow=sub(flow,loads[i]);
  });
  assert.deepEqual(signs,[[1,1],[1,-1],[-1,-1],[-1,-1],[-1,-1]]);
  close(drop[4],0);assert.equal(drop.indexOf(Math.max(...drop)),1);
  close(400-drop[1],392.11,.005);close(Math.max(...area),24.62,.005);
  contains(6,'24.62','392.11','1.97');
});
test('neutral reversal precedes the healthy phase sum',()=>{
  const z=3600**2/6e6,x=.088*z,r=Math.sqrt(z*z-x*x),e=3600/root3;
  const ne=scale(inv([r,x]),-e*r);
  close(Math.ceil(r*1000)/1000,2.152);close(mag(ne),2070.4,.05);
  const v=add(ne,polar(e,-120));close(mag(v),3498.2,.05);
  close(Math.atan2(v[1],v[0])*180/Math.PI,-152.45,.005);
  contains(7,'2.152','174.95','3498.2');
});
test('road lighting uses the selected approximate readings, horizontal distances and both endpoints',()=>{
  const lux=(d,i)=>18*i*(7/Math.hypot(d,7))**3/49;
  close(2*lux(Math.hypot(10,4),220),26.16,.01);
  close(lux(8,205)+2*lux(Math.hypot(20,8),130),24.3,.05);
  const distances=Array.from({length:21},(_,i)=>20*i);
  close(150*distances.reduce((a,b)=>a+b)/(34*400*12),3.86,.005);
  const drops=distances.map((d,i)=>polar(d*150/(230*.92*34*4),[-120,120,0][i%3]-Math.acos(.92)*180/Math.PI));
  const loss=add(sum(drops),sum(drops.filter((_,i)=>i%3===2)));
  for(const [a,pct] of [[4,3.75],[6,2.50]])close(100*(1-mag(sub([230,0],scale(loss,4/a)))/230),pct,.01);
  contains(8,'26.16','24.3','3.86','3.75','q8-p8.webp');
});

test('all steps, TN-S shortcut and original polar plot survive the reading page build',()=>{
  const all=[...springB22.values()].flat();
  assert.equal(all.length,55);
  assert.equal(all.flatMap(i=>i.states).length,125);
  assert.equal(all.filter(i=>i.check.art).length,8);
  assert.equal(items(2).filter(i=>i.answerTerm==='TN-S').length,1);
  assert.ok(read('exams/2022/spring-b/2/index.html').includes('data-answer-term="TN-S"'));
  const path='../../../../content/exams/2022/originals/spring-b/q8-p8.webp';
  assert.equal(read('exams/2022/spring-b/8/index.html').split('href="'+path+'" width="1685" height="2192"').length-1,3);
});
