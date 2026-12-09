import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerAReform24} from '../assets/concepts-summer-a-reform-2024.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2024/summer-a-reform.json'));
const items=n=>summerAReform24.get('2024-summer-a-reform-'+n);
const teaching=n=>JSON.stringify(items(n));
const tanPhi=pf=>Math.tan(Math.acos(pf));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const mul=(a,k)=>a.map(x=>x*k);
const div=(a,b)=>[(a[0]*b[0]+a[1]*b[1])/(b[0]**2+b[1]**2),(a[1]*b[0]-a[0]*b[1])/(b[0]**2+b[1]**2)];
const sum=xs=>xs.reduce(add,[0,0]);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,`${actual} != ${expected}`);

test('reform 97162 concepts attach once to their own question in both reading modes',()=>{
  assert.equal(summerAReform24.size,9);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2024-summer-a-reform-'+n);
    const page=read('exams/2024/summer-a-reform/'+n+'/index.html');
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length);
    assert.doesNotMatch(teaching(n),/\p{Cf}/u);
    for(const item of items(n)){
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
          assert.ok(html.includes(state.note));
        }
      }
    }
  }
});

test('reform original solution figures retain their selected layers in static reading and print',()=>{
  for(const {number:n,solution} of paper){
    for(const html of [solution,read('exams/2024/summer-a-reform/'+n+'/index.html')]){
      for(const [,view,figure] of html.matchAll(/<figure[^>]*data-study-view="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)){
        for(const [tag,layers] of figure.matchAll(/<g\b[^>]*data-layer="([^"]+)"[^>]*>/g)){
          assert.equal(!/\shidden(?:[\s>]|=)/.test(tag),layers.split(' ').includes(view),`${n}: ${layers}`);
        }
      }
    }
  }
});

test('PEN break keeps the two earth-return limits distinct and sums complex powers first',()=>{
  const E=400/Math.sqrt(3),z=[[11,5],[4.5,7],[8,-2.5]];
  const voltages=[0,-120,120].map(d=>[E*Math.cos(d*Math.PI/180),E*Math.sin(d*Math.PI/180)]);
  const current=sum(z.map((v,i)=>div(voltages[i],v)));
  const y=sum(z.map(v=>div([1,0],v)));
  const neutral=div(current,y),floating=sub(voltages[2],neutral);
  const power=sum(z.map(([r,x])=>div([E*E/1000,0],[r,-x])));
  close(power[0]/Math.hypot(...power),.9309049687059555);
  close(Math.hypot(...floating),208.7605373375697);
  assert.ok(teaching(1).includes(E.toFixed(2)) && teaching(1).includes(Math.hypot(...floating).toFixed(2)));
  assert.match(paper[0].solution,/חסרה עכבת מסלול האדמה/);
  assert.match(teaching(1),/PEN/);
});

test('parallel cable capacity and magnetic setting use different limiting inequalities',()=>{
  const capacity=2*252*.86*.75,ik=400/Math.sqrt(3)/.33;
  close(capacity,325.08);assert.ok(250<capacity && capacity<400);
  assert.ok(2.5*250<ik && ik<3*250);
  assert.ok(teaching(2).includes(capacity.toFixed(2)) && teaching(2).includes(ik.toFixed(2)));
  assert.match(paper[1].solution,/עכבת הלולאה המרבית/);
  assert.ok(1.3*250<1.45*capacity);
});

test('ring power balance, equal path drops and losses retain the explicit resistivity datum',()=>{
  const b=[1.85/tanPhi(.78),1.85];
  const sc=Math.sqrt(3)*13.2*.25,c=[sc*.7,sc*Math.sqrt(1-.7**2)];
  const d=[2.6*Math.sqrt(1-.625**2),2.6*.625];
  const ab=mul(sum([mul(b,1.86),mul(c,1.30),mul(d,.55)]),1/2.61);
  const bc=sub(ab,b),dc=sub(c,bc),ad=add(dc,d),moment=add(mul(ab,.75),mul(bc,.56));
  for(let i=0;i<2;i++)close(add(ab,ad)[i],sum([b,c,d])[i]);
  const dx=.12*1e6*moment[1]/13200;
  const f=1e9*moment[0]/(34*13200*(132-dx));
  assert.ok(f>70 && f<95);
  const sections=[[ab,.75],[bc,.56],[ad,.55],[dc,.75]],r=1000/(34*95);
  const drops=sections.map(([s,l])=>l*(r*s[0]+.12*s[1])*1e6/13200);
  close(drops[0]+drops[1],drops[2]+drops[3]);
  const loss=sections.reduce((v,[s,l])=>v+3*(1000*Math.hypot(...s)/(Math.sqrt(3)*13.2))**2*r*l/1000,0);
  close(loss,92.45424451974615);
  assert.match(paper[3].solution,/בשאלון כתוב נחושת/);
  assert.doesNotMatch(read('assets/formula-summer-a-reform-2024.mjs'),/נתון האלומיניום מהשאלה/);
  assert.ok(teaching(4).replace(/,/g,'').includes((13200-drops[0]-drops[1]).toFixed(2)));
});

test('PV reactive direction and current conjugation are separate from active export',()=>{
  const pvQ=300*Math.sqrt(1-.93**2),exportS=[300*.93-150*.8,pvQ-150*.6];
  const current=[exportS[0]/(Math.sqrt(3)*.4),-exportS[1]/(Math.sqrt(3)*.4)];
  close(Math.hypot(...current),231.35374238090358);
  const high=[22*(1-.06*exportS[1]/630),-22*.06*exportS[0]/630];
  close(Math.hypot(...high),21.960061116830897);
  assert.ok(exportS[1]>0 && -pvQ-90<0 && exportS[0]===159);
  assert.match(paper[2].solution,/כיוון ההספק העיוור לא צוין/);
  assert.ok(teaching(3).includes('21.960') || teaching(3).includes('21.96'));
});

test('transformer optimum is a loading factor and capacitor protection uses the selected bank',()=>{
  const s=mul(sum([[240,.75],[68,.79],[235,.93]].map(([i,pf])=>[i*pf,i*Math.sqrt(1-pf*pf)])),Math.sqrt(3)*.4);
  const beta=Math.hypot(...s)/800,opt=Math.sqrt(1.3/8),qc=s[1]-s[0]*tanPhi(.94);
  assert.ok(beta>opt && 8*beta**2>1.3);
  close(qc,84.98185386186152);
  const required=1.43*85/(Math.sqrt(3)*.4);
  assert.ok(160<required && required<200);
  assert.ok(teaching(5).includes(required.toFixed(2)));
});

test('commercial cable minimization respects the capacitive load and voltage-only assumption',()=>{
  const fromCurrent=(i,pf)=>mul([i*pf,i*Math.sqrt(1-pf*pf)],Math.sqrt(3)*.4);
  const loads=[fromCurrent(34,.9),[27.45,-27.45*tanPhi(.88)],fromCurrent(100,.85),fromCurrent(81,.89)];
  const sections=loads.map((_,i)=>sum(loads.slice(i))),lengths=[65,55,35,60];
  assert.ok(sections[1][1]<sections[2][1]);
  const drop=(fs)=>sections.reduce((v,s,i)=>v+lengths[i]*(1000*s[0]/(58*fs[i])+.12*s[1])/400,0);
  const loss=(fs)=>sections.reduce((v,s,i)=>v+lengths[i]/(58*fs[i])*1e6*(s[0]**2+s[1]**2)/400**2,0);
  const material=fs=>fs.reduce((v,f,i)=>v+f*lengths[i],0);
  const rounded=[150,150,120,95],commercial=[150,120,120,70];
  close(drop(rounded),10.837755268095451);close(drop(commercial),11.86183666766619);
  assert.ok(material(commercial)<material(rounded) && loss(commercial)>loss(rounded));
  const sizes=[16,25,35,50,70,95,120,150,185,240,300,400,500,630];
  let best=Infinity;
  for(const a of sizes)for(const b of sizes)for(const c of sizes)for(const d of sizes){
    const f=[a,b,c,d],m=material(f);if(m<best && drop(f)<=12)best=m;
  }
  close(best,24750);assert.match(teaching(6),/מגבלות|העמסה|תרמית/);
  const qc=loads[3][1]-loads[3][0]*tanPhi(.93),cap=qc*1000/(3*2*Math.PI*50*400**2);
  const residual=400*Math.SQRT2*Math.exp(-60/(620000*cap));
  close(residual,46.6496113611222);
  assert.ok(teaching(6).includes(residual.toFixed(2)));
});

test('the phase CT includes the whole network while residual CT2 uses only feeder 2',()=>{
  const c=(26*8+21*150)*1e-9,c2=(4*8+3*150)*1e-9,omega=2*Math.PI*50,u=33000/Math.sqrt(3);
  const normal=u*omega*c,capFault=3*normal,residual=3*u*omega*c2,L=1/(3*omega**2*c);
  for(const v of [normal,capFault,residual])assert.ok(teaching(8).includes(v.toFixed(2)),String(v));
  assert.ok(teaching(8).includes(L.toFixed(3)));
  assert.ok(residual<capFault);
  assert.match(paper[7].solution,/בסעיף ב׳ מבקשים רק את התרומה הקיבולית/);
});

test('short-circuit reactor changes only the network branch and preserves both phase-reference interpretations',()=>{
  const v=1.1*3.6/Math.sqrt(3),r=.015*3.6**2/2.5+.25*.1;
  const x=3.6**2/350+.06*3.6**2/2.5+.1*.1;
  const motor=5.5*800/(Math.sqrt(3)*3.6*.9*.75)/1000;
  const grid=div([v,0],[r,x]),total=Math.hypot(grid[0],grid[1]-motor),target=total/2;
  close(total,7.148039207664824);
  const tau=x/(2*Math.PI*50*r),phi=Math.atan2(x,r);
  const dc=alpha=>-Math.SQRT2*Math.hypot(...grid)*Math.sin(alpha*Math.PI/180-phi)*Math.exp(-.01/tau);
  close(dc(135),-3.0818783115767534);close(dc(15),3.0196120649339755);
  const a=target**2-motor**2;
  const requiredX=(v*motor+Math.sqrt(v*v*motor*motor-a*(a*r*r-v*v)))/a;
  const modified=div([v,0],[r,requiredX]);
  close(Math.hypot(modified[0],modified[1]-motor),target);
  close((requiredX-x)/(2*Math.PI*50)*1000,1.7141551008344714);
  assert.ok(teaching(7).includes(total.toFixed(3)));
  assert.match(paper[6].solution,/אינו מזהה את מופע הייחוס/);
});

test('lighting uses unequal lamp distances and the movable lamp adds twice the original illuminance',()=>{
  const point=(d,h)=>5500*h/(h*h+d*d)**1.5;
  const original=2*point(Math.hypot(3.5,2.5),5)+2*point(Math.hypot(3.5,7.5),5);
  const extra=2*original,hm=3.5-1,d=Math.sqrt((5500*hm/extra)**(2/3)-hm*hm),wall=15-2.5-d;
  close(point(d,hm)+original,3*original);
  close(wall,10.826783054868367);
  const watts=5500*2*Math.PI/175;
  // Teaching notes retain six decimals for subsequent calculations; the
  // question's final answer rounds the same independently computed values to two.
  for(const v of [original,wall,watts]){
    assert.ok(teaching(9).includes(v.toFixed(6)),String(v));
    assert.ok(paper[8].solution.includes(v.toFixed(2)),String(v));
  }
  assert.notEqual(d,wall);
});
