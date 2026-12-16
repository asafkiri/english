import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerB22} from '../assets/concepts-summer-b-2022.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2022/summer-b.json'));
const items=n=>summerB22.get('2022-summer-b-'+n);
const teaching=n=>JSON.stringify(items(n));
const tanPhi=pf=>Math.tan(Math.acos(pf));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const scale=(a,k)=>a.map(x=>x*k);
const mag=a=>Math.hypot(...a);
const sum=xs=>xs.reduce(add,[0,0]);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);

test('summer 2022 B concepts attach exactly once in both reading modes',()=>{
  assert.equal(summerB22.size,8);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2022-summer-b-'+n);
    const page=read('exams/2022/summer-b/'+n+'/index.html');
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

const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const inv=([a,b])=>scale([a,-b],1/(a*a+b*b));
const arg=([a,b])=>Math.atan2(b,a)*180/Math.PI;
const phase=400/root3;

test('62 explanations, 141 views, eight sketches and working scan references',()=>{
  const all=[...summerB22.values()].flat();
  assert.equal(all.length,62);
  assert.equal(all.filter(i=>i.check.art).length,8);
  assert.equal(all.flatMap(i=>i.states).length,141);
  for(const {number:n,original} of paper){
    const html=read('exams/2022/summer-b/'+n+'/index.html');
    for(const {art} of items(n).flatMap(i=>i.states)){
      for(const [,path,w,h] of art.matchAll(/<image href="([^"]+)" width="(\d+)" height="(\d+)"/g)){
        const p=original.find(x=>path.endsWith('/q'+n+'-p'+x.page+'.webp'));
        assert.deepEqual([+w,+h],[p.width,p.height]);
        assert.ok(read(path).startsWith('RIFF'));
        assert.ok(html.includes('../../../../'+path));
      }
    }
  }
});

test('open end charging and loaded nominal T use different currents on either side',()=>{
  const L=40e6/(omega*8e-9*400000**2);
  close(L,99.47,.005);
  const z=scale([.12,.42],L/2),ia=polar(300,-Math.acos(.9)*180/Math.PI);
  const vm=sub([phase*1000,0],mul(z,ia));
  const ib=sub(ia,mul([0,omega*8e-9*L],vm)),vb=sub(vm,mul(z,ib));
  close(mag(ib),327.67,.01);
  close(mag(vb)*root3/1000,383.26,.005);
  close(Math.cos(rad(arg(vb)-arg(ib))),.844,.0005);
  contains(1,'99.47','383.26','0.844');
});

test('opening only the 3–2 branch leaves L1 unchanged and the four signed currents sum to zero',()=>{
  const v=[0,-120,120].map(a=>polar(phase,a));
  const y=v.map(x=>mul(x,polar(1/12,-50)));
  const branch=(i,j)=>mul(sub(v[i],v[j]),polar(1/8,-25));
  const aux=mul(v[1],polar(.25,-10)),neutral=scale(aux,-1);
  const i1=sum([branch(0,1),branch(0,2),y[0]]);
  const i2=sum([branch(1,0),aux,y[1]]),i3=add(branch(2,0),y[2]);
  close(mag(sum([i1,i2,i3,neutral])),0);
  for(const [v,r,a] of [[i1,104.36,-29.47],[i2,117.92,-153.87],[i3,63.04,110.52],[neutral,57.74,50]]){
    close(mag(v),r,.006);close(arg(v),a,.006);
  }
  contains(2,'104.36','117.92','63.04','57.74');
});

test('only the upstream paths parallel, motor bypasses T4 and the pickup exceeds starting current',()=>{
  const common=[0,400**2/800e6+.06*400**2/2.5e6];
  const path=add([0,.11*400**2/55e6],scale([2.4,8],1/90**2));
  const grid=scale(inv(add(common,scale(path,.5))),1.1*phase);
  const run=150*746/(root3*400*.93*.88),start=6.5*run;
  const motor=scale(inv([80/(57*70),phase/start]),phase);
  close(mag(grid)/1000,54.09,.01);
  close(mag(add(grid,motor))/1000,55.36,.01);
  close(1.1*phase/mag(add(common,path))/90/root3,304.3,.05);
  assert.ok(.65*250<run && start<10*.65*250);
  contains(3,'54.09','55.36','304.3','162.5','1,283');
});

test('the ring closes, C governs the section, and both ends contribute to losses',()=>{
  const lengths=[40,60,55,80,50];
  const loads=[[40000/(root3*400),.8],[50000/(root3*400*.9),.9],[70,-.707],[38000/(root3*400*.83),.83]]
    .map(([i,p])=>scale([Math.abs(p),-Math.sign(p)*Math.sqrt(1-p*p)],i));
  const currents=[scale(sum(loads.map((v,i)=>scale(v,[245,185,130,50][i]))),1/285)];
  for(const v of loads)currents.push(sub(currents.at(-1),v));
  const drops=area=>{
    let d=0;
    return currents.map(([a,b],i)=>d+=root3*lengths[i]*(a/(57*area)-b*.0001));
  };
  close(drops(25).at(-1),0);
  assert.equal(drops(25).indexOf(Math.max(...drops(25))),1);
  assert.ok(drops(16)[1]>16);
  close(drops(25)[1],11.335,.001);
  close(currents.reduce((p,i,k)=>p+3*mag(i)**2*lengths[k]/(57*25),0),3724.7,.1);
  close(Math.cos(rad(arg(add([50,0],sum(loads))))),.979,.0005);
  contains(4,'17.59','11.33','3.725','0.979');
});

test('fixture output uses both factors and spherical intensity uses flux before rounding watts',()=>{
  const rk=(2*25+40)/(6*(7-.2-.8)),u=(60+(rk-2)*(66-60))/100;
  const flux=600*40*25/(45*u*.8);
  close(flux/106,249.58,.005);close(flux/(4*Math.PI),2105,.5);
  close(45*250/(root3*400*.92),17.65,.005);
  close(5*250/(230*.92),5.91,.005);
  contains(5,'0.63','249.58','2,105','17.65');
});

test('independent tap choices straddle the lower limit at B and series compensation halves the drop',()=>{
  const pf=.85,sin=pf*tanPhi(pf),i=630000/(root3*400);
  const r=5460/(3*i*i),x=Math.sqrt((.04*400**2/630000)**2-r*r);
  const drop=500000/400*(r*pf+x*sin),line=root3*100*15*(.234*pf+.30*sin);
  const out=(u,d)=>400*u/(22000*(1+d))-drop;
  close(out(24000,.05),406.7,.05);
  close(out(24000-line,.05),390.66,.01);
  close(out(24000-line,.025),400.4,.01);
  const xc=line/(2*root3*100*sin);
  close(100*xc,508.18,.005);close(30*xc,152.45,.005);
  close(root3*100*(3.51*pf+(4.5-xc)*sin),line/2);
  contains(6,'406.7','390.66','400.4','508.18','152.45');
});

test('fan loading, coincidence and grouping apply at different points',()=>{
  const fan=30000/(.88*root3*400*.85),aux=20000/(root3*400*.85);
  close(fan,57.89,.005);close(.75*(4*.85*fan+aux),173.09,.005);
  assert.ok(72*.95*.77<63 && 96*.95*.75>63);
  assert.ok(184*.95<200 && 236*.95>200);
  assert.ok(236*.95*.75<200 && 286*.95*.75>200);
  close(3500**2*.003,36750);
  contains(7,'173.09','203.78','36,750','3,500 A');
});

test('the bridge opens independently of N and the fault paths differ at the RCD',()=>{
  assert.equal(items(8)[0].answerTerm,'TN-C-S');
  const bridge=items(8).find(i=>i.title.includes('נקרע')).states;
  for(const s of bridge)assert.match(s.art,/M18 48H334/);
  assert.match(bridge[0].art,/M176 74V106/);
  assert.doesNotMatch(bridge[1].art,/M176 74V106/);
  assert.match(bridge[1].art,/M176 106l-24 -24/);
  close(230/900*1000,256,.5);
  contains(8,'דרך האדמה','I − I = 0','256 mA','C16');
});
