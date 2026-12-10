import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {springA22} from '../assets/concepts-spring-a-2022.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2022/spring-a.json'));
const items=n=>springA22.get('2022-spring-a-'+n);
const teaching=n=>JSON.stringify(items(n));
const tanPhi=pf=>Math.tan(Math.acos(pf));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const scale=(a,k)=>a.map(x=>x*k);
const mag=a=>Math.hypot(...a);
const sum=xs=>xs.reduce(add,[0,0]);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);

test('spring 2022 A concepts attach exactly once in both reading modes',()=>{
  assert.equal(springA22.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2022-spring-a-'+n);
    const page=read('exams/2022/spring-a/'+n+'/index.html');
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

const fixed=(v,d=2)=>v.toFixed(d).replace('-', '−');

test('delta line currents cancel and the isolated terminal is a complex divider',()=>{
  const i=[polar(5,0),polar(3,-120),polar(4/.89,120-Math.acos(.89)*180/Math.PI)];
  const lines=i.map((v,k)=>sub(v,i[(k+2)%3]));
  close(mag(sum(lines)),0);
  assert.deepEqual(lines.map(v=>fixed(mag(v))),['6.89','7.00','7.20']);
  const a=polar(400/root3,0),b=polar(400/root3,120);
  const drop=scale(sub(a,b),80/(80+400**2/1200));
  contains(1,fixed(mag(lines[0])),fixed(mag(sub(a,drop))),fixed(1.6*tanPhi(.89),3));
  close(mag(drop),150);
});
test('pump sizing and historical TT alternatives are distinct',()=>{
  const i=18000/(.85*.83*400*root3);
  const du=root3*i*(.83*50/(57*16)+.005*Math.sqrt(1-.83**2));
  assert.ok(i<57*.65 && 57*.65<40 && 40<73*.65 && du<8);
  contains(2,fixed(i),fixed(du),fixed(57*.65),fixed(73*.65),24/.5+' Ω','חמישה אוהם');
  assert.equal(items(2).find(v=>v.answerTerm==='TT').states.length,3);
});
test('capacitor nameplate, transformer loading and scan reading',()=>{
  const s=sum([[70,.85],[50,.9],[25,.83],[70,.8]].map(([v,p])=>[v*p,v*Math.sqrt(1-p*p)]));
  close(s[0],181.25);
  const q=s[1]-s[0]*tanPhi(.93);
  contains(3,fixed(q),fixed(q*1.21,4),fixed(mag(s)/8),fixed(s[0]/.93/8),fixed(100*Math.sqrt(1200/8600)),fixed(400/root3/340,3));
  close(100*10**((209-100)/205),340,3);
  assert.ok(read('exams/2022/spring-a/3/index.html').includes('../../../../content/exams/2022/originals/spring-a/q3-p4.webp'));
});
test('ring: both routes agree even though reactive and active flows differ',()=>{
  const loads=[[22,22*tanPhi(.6)],[30,0],[35,-35*tanPhi(.8)],[36,36*tanPhi(.6)]];
  let flow=scale(sum(loads.map((v,i)=>scale(v,[175,115,75,40][i]))),1/211);
  let m=[0,0];const required=[],drops=[];
  for(const [i,l] of [36,60,40,35,40].entries()){
    m=add(m,scale(flow,l));
    if(i===4)break;
    required.push(1000*m[0]/(58*(400*12-.1*m[1])));
    drops.push((1000*m[0]/(58*16)+.1*m[1])/400);
    flow=sub(flow,loads[i]);
    if(i===1)assert.ok(flow[0]>0 && flow[1]<0);
  }
  close(mag(m),0);
  assert.equal(required.indexOf(Math.max(...required)),2);
  contains(4,fixed(required[2],4),fixed(400-drops[2]),fixed(drops[2]/4));
});
test('neutral resistor and heat at limiting current',()=>{
  const u=6900/root3,x=.088*6.9**2/6,r=Math.sqrt((u/15)**2-x*x);
  assert.ok(u/Math.hypot(265,x)>15 && u/Math.hypot(266,x)<15);
  contains(5,fixed(r,4),fixed(225*r/1000),fixed(266*u*u/(266**2+x*x)/1000));
});
test('two healthy capacitive currents are sixty degrees apart',()=>{
  const c=45*8e-9+30*.17e-6,i=omega*c*33000/root3;
  const fault=mag(add(polar(root3*i,30),polar(root3*i,-30)));
  close(fault,3*i);
  contains(6,fixed(i),fixed(root3*i),fixed(fault),fixed(c*1e6));
});
test('only the two feeder branches are halved by the coupler',()=>{
  const common=scale([.02,.14],400**2/30000);
  const branch=add(scale([4,8],1000*(.4/22)**2),scale([.015,.04],400**2/630));
  const z=add(common,branch),open=400/root3/mag(z),closed=400/root3/mag(add(common,scale(branch,.5)));
  const peak=Math.SQRT2*(1.7-z[0]/z[1])*open;
  contains(7,...[open,1.1*open,closed,1.1*closed,peak,1.1*peak,(closed/open)**2].map(v=>fixed(v)));
});
test('solar reduces grid import but raises average correction for unity inverter PF',()=>{
  const p=870000/8760,q=550000/8760,k=tanPhi(.92);
  contains(8,fixed(p),fixed(q),fixed(p/Math.hypot(p,q),3),fixed(q-p*k),fixed(q-(p-25)*k));
});
