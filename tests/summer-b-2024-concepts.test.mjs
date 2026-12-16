import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerB24} from '../assets/concepts-summer-b-2024.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2024/summer-b.json'));
const items=n=>summerB24.get('2024-summer-b-'+n);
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
const parallel=xs=>div([1,0],sum(xs.map(x=>div([1,0],x))));
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,actual+' != '+expected);
const hasFinal=(n,value,digits=2)=>assert.ok(solution(n).replace(/,/g,'').includes(value.toFixed(digits)),n+': '+value);

test('summer 2024 B regular concepts attach exactly once in both reading modes',()=>{
  assert.equal(summerB24.size,9);
  for(const {number:n,solution:source,original} of paper){
    const rendered=withConcepts(source,'2024-summer-b-'+n);
    const page=read('exams/2024/summer-b/'+n+'/index.html');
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

test('summer B source figures retain their initial layers in static reading and print',()=>{
  for(const {number:n,solution:source} of paper){
    for(const html of [source,read('exams/2024/summer-b/'+n+'/index.html')]){
      for(const [,view,figure] of html.matchAll(/<figure[^>]*data-study-view="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)){
        for(const [tag,layers] of figure.matchAll(/<g\b[^>]*data-layer="([^"]+)"[^>]*>/g)){
          assert.equal(!/\shidden(?:[\s>]|=)/.test(tag),layers.split(' ').includes(view),n+': '+layers);
        }
      }
    }
  }
});

test('crane startup determines the final section before selecting the accompanying PE',()=>{
  const ib=90000/(Math.sqrt(3)*400*.86),start=7.2*ib;
  const rho=(1+.0039*(65-20))/57;
  const amin=Math.sqrt(3)*start*rho*130*.86/60;
  const drop=area=>Math.sqrt(3)*start*rho*130*.86/area;
  close(amin,72.38605263157896);
  assert.ok(148*.91<160 && 160<186*.91);
  assert.ok(drop(70)>60 && drop(95)<60);
  hasFinal(1,drop(95));
  assert.ok(.5<24/35 && 35*.5<24);
  assert.match(teaching(1),/50/);
  assert.match(teaching(1),/25/);
  assert.match(solution(1),/מקדם הספק 0.86 גם בהתנעה/);
  assert.match(solution(1),/החתך תלוי בהתקנה/);
});

test('EV transformer totals, grouped cables and payback use their own demand factors',()=>{
  const pFlat=60*8*.51+20*10*.58,pPublic=2*50,pEV=2*40*11*.2;
  const demand=mag([pFlat+pPublic+pEV,pFlat*tanPhi(.95)+pPublic*tanPhi(.93)]);
  const minimum=demand/.7,ib=88000/(Math.sqrt(3)*400);
  close(minimum,937.3361808171777);
  hasFinal(2,minimum);
  assert.ok(125<ib && ib<160);
  assert.ok(2*119*.95*.60<160 && 2*150*.95*.60>160);
  assert.ok(2*150*.95*.54<160);
  const day=80*.9*50*.15*.8,energy=day*365*8,price=.6+160000/energy;
  close(day,432);hasFinal(2,price,5);
  assert.ok((.72-.6)*energy<160000 && (.73-.6)*energy>=160000);
  assert.match(teaching(2),/חמישה|5/);
  assert.match(solution(2),/בלי ריבית/);
});

test('loop tester subtracts voltage readings rather than the two voltage phasors',()=>{
  const z=[.035,.01],load=[60000/(3*240),-66000/(3*240)];
  const v1=sub([240,0],mul(z,load));
  const current=div(v1,add([13,7],scale(z,2)));
  const v2=sub(v1,mul(scale(z,2),current));
  const meter=(mag(v1)-mag(v2))/mag(current);
  close(mag(v1),236.17860840779895);
  close(mag(current),15.919349196591245);
  close(meter,.07112315158605366);
  const phasorResult=mag(sub(v1,v2))/mag(current);
  close(phasorResult,mag(scale(z,2)));
  assert.ok(Math.abs(phasorResult-meter)>.001);
  hasFinal(3,meter,5);
  assert.match(teaching(3),/מסגרת|מעטפת/);
  assert.match(teaching(3),/מחובר/);
});

test('short-circuit coupler carries the sum of remote branches with one shared source impedance',()=>{
  const za=[22**2/34*.02,22**2/500+22**2/34*.15];
  const k=1000*(.4/22)**2,z0=scale(za,k),line=scale([.6,.2],k);
  const branches=[[2,6.2],[2,5.2],[1.6,6.6]].map(([sn,ux])=>add(line,scale([1,ux],1000*.4**2/sn/100)));
  const fault=zs=>div([1.1*400/Math.sqrt(3),0],add(z0,parallel(zs)));
  const one=fault([branches[0]]),two=fault(branches.slice(0,2)),all=fault(branches);
  const zp=parallel(branches),coupler=div(mul(all,zp),parallel(branches.slice(1)));
  const atA=1.1*22/Math.sqrt(3)/mag(za);
  close(atA,4.483444151273174);
  close(mag(one),41.30763871383299);
  close(mag(two),75.2559391825992);
  close(mag(all),91.6640358015164);
  close(mag(coupler),60.444379460575085);
  assert.ok(mag(coupler)<mag(all) && mag(coupler)>25*Math.sqrt(3/1.5));
  hasFinal(4,atA,3);
  for(const v of [mag(one),mag(two),mag(all),mag(coupler)]){
    hasFinal(4,v);
    assert.ok(teaching(4).includes(v.toFixed(4)));
  }
  assert.ok(teaching(4).includes((mag(coupler)**2*1.5).toFixed(2)));
  assert.ok(teaching(4).includes(mag(sub(all,coupler)).toFixed(4)));
  assert.equal(solution(4).split('1.1 × 400 ÷ (√3').length-1,3);
  assert.equal(solution(4).split('1.1 × 22 ÷ (√3').length-1,1);
  assert.match(teaching(4),/Q12/);
  assert.match(teaching(4),/Q23/);
  assert.match(solution(4),/Q1 נשאר סגור/);
});

test('fixed daily compensation differs from the uniform hourly PF in Kelvin sizing',()=>{
  const p=[550,2200,1460,1020],h=[6,10,2,6],pf=[.78,.88,.94,.86];
  const q=p.map((v,i)=>v*tanPhi(pf[i]));
  const wp=p.reduce((v,x,i)=>v+x*h[i],0),wq=q.reduce((v,x,i)=>v+x*h[i],0);
  const qc=(wq-wp*tanPhi(.94))/24;
  const apparent=p.map((v,i)=>Math.hypot(v,q[i]-qc));
  close(wp,34340);close(qc,281.22201414609555);
  close(wp/Math.hypot(wp,wq-24*qc),.94);
  assert.ok(Math.abs(p[1]/apparent[1]-.94)>.01);
  hasFinal(5,qc);hasFinal(5,Math.max(...apparent));
  const imax=2200/(Math.sqrt(3)*7.2*.94);
  const tLoss=365*p.reduce((v,x,i)=>v+x*x*h[i],0)/2200**2;
  const tEnergy=365*wp/2200;
  const b=3*imax**2/37*tLoss*.6,area=Math.sqrt(b/(.1*1500));
  close(area,228.70899367128325);
  assert.ok(tLoss<tEnergy && .1*1500*240+b/240<.1*1500*185+b/185);
  hasFinal(5,area);
  assert.match(solution(5),/כאן השאלה משנה את ההנחה/);
  assert.match(teaching(5),/T|max|ריבוע/);
});

test('capacitor target is checked on the primary side and the extra bank is rated at 440 V',()=>{
  const loads=[[770,.75],[800,.79],[560,.93]].map(([i,pf])=>scale([pf,Math.sqrt(1-pf*pf)],Math.sqrt(3)*.4*i));
  const sn=3500,cu=15.4,fe=3.1,qx=Math.sqrt((sn*.054)**2-cu**2),target=tanPhi(.89);
  const calculate=g=>{
    const [p,q]=sum(loads.map((v,i)=>scale(v,i===0?g:1)));
    const a=(qx-target*cu)/sn**2,d=(p+fe)*target-a*p*p;
    const residual=2*d/(1+Math.sqrt(1+4*a*d));
    const beta2=(p*p+residual*residual)/sn**2;
    const ph=p+fe+cu*beta2,qh=residual+qx*beta2;
    close(ph/Math.hypot(ph,qh),.89);
    assert.ok(p/Math.hypot(p,residual)>.89);
    return q-residual;
  };
  const today=calculate(1),future=calculate(1.05**5),extra=future-today,rated=extra*(440/400)**2;
  close(Math.sqrt(fe/cu),.44866323818505716);
  close(today,245.8292573069201);close(extra,45.87674784948695);
  close(rated,55.510864897879216);
  hasFinal(6,today);hasFinal(6,extra);hasFinal(6,rated);
  assert.match(solution(6),/זרם הריקם|זרם ריקם/);
  assert.match(teaching(6),/440/);
});

test('generator ratings add line heat and remain conditional on the source phase assumption',()=>{
  const ua=115*.96,r=1000/(37*500),g=r+.1*tanPhi(.88);
  const lengths=[26,20,15],volts=[115.3,116.3,116];
  const received=volts.map((u,i)=>(u-ua)*ua/(lengths[i]*g));
  const loss=received.map((p,i)=>3*(p/(Math.sqrt(3)*ua*.88))**2*r*lengths[i]);
  const rated=received.map((p,i)=>(p+loss[i])/.7);
  close(received[0]+received[1],494.0754962087861);
  close(received.reduce((v,p)=>v+p,0),875.6050228489308);
  hasFinal(7,received[0]+received[1]);hasFinal(7,rated[0]);hasFinal(7,rated[1]);
  hasFinal(7,received[2]);hasFinal(7,received.reduce((v,p)=>v+p,0));
  const le=26*20/46,ut=(115.3/26+116.3/20)/(1/26+1/20);
  const coefficient=scale(mul([le*r,le*.1],[1,-tanPhi(.88)]),1/ua);
  const a=mag(coefficient)**2,b=2*ua*coefficient[0],c=ua**2-ut**2;
  const exact=(-b+Math.sqrt(b*b-4*a*c))/(2*a);
  close(exact,489.16486148000274);
  hasFinal(7,exact);
  assert.match(solution(7),/הנחה נוספת שאינה נתונה/);
  assert.match(teaching(7),/זווית|זוויות/);
});

test('healthy-phase charging current and overcompensating coil retain both source conflicts',()=>{
  const omega=2*Math.PI*50,voltage=33000,q=5e6,c=q/(omega*voltage**2);
  const length=c/(.06e-6),healthy=omega*c*voltage;
  const fault=3*omega*c*voltage/Math.sqrt(3),inductance=1/(1.15*3*omega**2*c);
  close(length,243.57964966620042);close(healthy,151.51515151515153);
  close(inductance,.2009504151038539);
  close(fault,healthy*Math.sqrt(3));
  close(voltage/Math.sqrt(3)/(omega*inductance),1.15*fault);
  assert.ok(inductance<1/(3*omega**2*c));
  hasFinal(8,length);hasFinal(8,healthy);hasFinal(8,inductance,3);
  for(const text of [solution(8),teaching(8)]){
    assert.match(text,/33/);assert.match(text,/22/);assert.match(text,/Yd1/);
  }
});

test('corridor average, point illuminance and emergency battery use distinct data',()=>{
  const flux=80*20*3/(.53*4),power=flux/70,h=3.5-1;
  const point=d=>450*h/(h*h+d*d)**1.5;
  const e=2*point(2.5)+2*point(7.5);
  close(power,32.34501347708895);close(e,55.46536807607389);
  close(4*power*70*.53/(20*3),80);
  hasFinal(9,power);hasFinal(9,e);
  const emergency=1*20*3/2,capacity=emergency*3/12;
  close(emergency,30);close(capacity,7.5);
  close(2*12*capacity,60*3);
  assert.match(solution(9),/אין להכפיל שוב/);
  assert.match(teaching(9),/אידאלי|אידיאלי|הפסדים/);
});

test('the body and source have separate electrodes before the fault path is introduced',()=>{
  const {states:[earth,normal,fault]}=items(1).find(x=>x.title.includes('מה מפסק המגן רואה'));
  assert.match(earth.art,/אלקטרודה מקומית/);
  assert.match(earth.art,/הארקת המקור/);
  assert.doesNotMatch(earth.art,/ΣI/);
  for(const state of [normal,fault]){
    assert.match(state.art,/M245 208V267/); // PE stays on the metal housing.
    assert.match(state.art,/M25 48V267/);
    assert.match(state.art,/H250/);
  }
  assert.doesNotMatch(normal.art,/M245 281V291H25V281/);
  assert.match(fault.art,/M239 48l-4 -6l8 -5l-4 -7/); // L1 to housing, before the winding.
  assert.match(fault.art,/M245 281V291H25V281[^>]*stroke-dasharray/);
});

test('the four light rays meet at A with the same vertical scale as the horizontal offsets',()=>{
  const art=items(9).find(x=>x.title.includes('הגוף הרחוק')).states.at(-1).art;
  const rays=[...art.matchAll(/<path d="M(\d+) (\d+)L180 121"[^>]*>/g)];
  assert.equal(rays.length,4);
  assert.deepEqual(rays.map(([,x,y])=>(x-180)/(121-y)),[-3,-1,1,3]);
  for(const [tag,x] of rays)assert.equal(tag.includes('stroke-dasharray'),Math.abs(x-180)>45);
});
