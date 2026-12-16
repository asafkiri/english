import test from 'node:test';
import assert from 'node:assert/strict';
import {parts,question} from './fixtures/dual-feed.mjs';
import {readNetwork} from '../assets/dual-feed-intro.mjs';

const bank=readNetwork(parts);
const answers=[...question.solution.matchAll(/<div class="worked-result">(.*?)<\/div>/gs)]
  .map(m=>m[1].replace(/<[^>]*>|\s/g,''));
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const scale=([a,b],k)=>[a*k,b*k];
const add=xs=>xs.reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]);
const magnitude=([a,b])=>Math.hypot(a,b);
const angle=([a,b])=>Math.atan2(b,a)*180/Math.PI;
const rect=([a,b],n)=>a.toFixed(n)+(b<0?'-j':'+j')+Math.abs(b).toFixed(n);

// Figure 2, page 3. Recompute from the givens, never from rounded table cells.
const U=400,root=Math.sqrt(3),lengths=[60,25,35,45],rho=1/58,x0=.1;
const pf=[.8,.6,.707,.85],sign=[-1,1,1,-1];
const amps=[50,7500/(root*U*pf[1]),10500/(root*U*pf[2]),41500/(root*U)];
const loads=amps.map((i,k)=>scale([pf[k],sign[k]*Math.sqrt(1-pf[k]**2)],i));
const open=loads.map((_,k)=>add(loads.slice(k)));
const moment=sum(open.map(([,b],k)=>-b*lengths[k]));
const reactive=root*x0/1000*moment,limit=3*U/100;
const weightedLength=sum(open.map((i,k)=>lengths[k]*i[0]/magnitude(i)));
const density=(limit-reactive)/(root*rho*weightedLength);
const areas=open.map(i=>magnitude(i)/density);
const standard=areas.map(a=>[16,25,35,50,70].find(size=>size>=a));
const R=standard.map((size,k)=>rho*lengths[k]/size);
const RI=open.map((i,k)=>scale(i,R[k]));
const active=root*add(RI)[0];

test('open CB1: signed load phasors and downstream sums give the section currents',()=>{
  assert.deepEqual(bank.loads.map(l=>l.name),['B','C','D','E']);
  assert.deepEqual(bank.loads.map(l=>+l.pf),pf);
  assert.deepEqual(bank.loads.map(l=>+l.value),[50,7500,10500,41500]);
  assert.deepEqual(bank.wires.map(w=>w.name),['AB','BC','CD','DE']);
  loads.forEach((i,k)=>{
    assert.equal(bank.loads[k].theta,angle(i).toFixed(2));
    assert.equal(bank.loads[k].rect,rect(i,k===0?0:3));
    assert.equal(bank.wires[k].old,rect(open[k],2));
    assert.equal(bank.wires[k].amps,magnitude(open[k]).toFixed(2));
  });
});

test('the reactive drop is deducted once before sizing at uniform current density',()=>{
  assert.deepEqual([+bank.u,bank.x0,+bank.conductivity,bank.pct,+bank.limit],[U,x0,58,3,limit]);
  assert.deepEqual(bank.wires.map(w=>+w.l),lengths);
  assert.equal(bank.moment,moment.toFixed(0));
  assert.equal(bank.x,reactive.toFixed(3));
  assert.equal(bank.active,(limit-reactive).toFixed(3));
  assert.equal(bank.dc,(100*reactive/U).toFixed(4));
  assert.equal(bank.da,(100*(limit-reactive)/U).toFixed(4));
  assert.equal(bank.weightedLength,weightedLength.toFixed(2));
  assert.equal(bank.j,density.toFixed(3));
  const sizes=areas.map(a=>a.toFixed(2));
  assert.deepEqual(bank.wires.map(w=>w.area),sizes);
  assert.ok(answers[0].includes(sizes.join(',')));
});

test('standard sizes satisfy the full drop limit but only AB and BC count towards AC losses',()=>{
  assert.deepEqual(bank.wires.map(w=>+w.standard),standard);
  assert.deepEqual(bank.wires.map(w=>w.R),R.map(r=>r.toFixed(6)));
  assert.equal(bank.ua,active.toFixed(2));
  assert.equal(bank.ur,reactive.toFixed(3));
  assert.equal(bank.actual,(active+reactive).toFixed(2));
  assert.equal(bank.percent,(100*(active+reactive)/U).toFixed(2));
  assert.ok(active+reactive<limit);
  const losses=open.slice(0,2).map((i,k)=>3*magnitude(i)**2*R[k]);
  for(const watts of [...losses,sum(losses)]){
    assert.ok(parts.ב.lines.some(line=>line.endsWith(watts.toFixed(2)+'\\,W')));
  }
  assert.ok(answers[1].includes(standard.join(',')));
  assert.ok(answers[1].includes((sum(losses)/1000).toFixed(2)+'kW'));
});

// Independent of the lesson's H method: each load draws from A in proportion
// to the resistance on its opposite side. The load at E draws zero from A.
const left=add(loads.map((i,k)=>scale(i,sum(R.slice(k+1))/sum(R))));
const right=add([open[0],scale(left,-1)]);
const closed=loads.map((_,k)=>add([left,scale(add(loads.slice(0,k)),-1)]));

test('closed CB1: opposite resistances give the same signed phasors as the right feed correction',()=>{
  assert.deepEqual(bank.wires.map(w=>w.ri),RI.map(v=>rect(v,3)));
  assert.equal(bank.sumRI,rect(add(RI),4));
  assert.equal(bank.sumR,sum(R).toFixed(7));
  assert.equal(bank.h,rect(right,2));
  assert.ok(magnitude(add([right,closed[3],scale(loads[3],-1)]))<1e-10);
  assert.ok(magnitude(add(closed.map((i,k)=>scale(i,R[k]))))<1e-10);
  closed.forEach((i,k)=>{
    assert.equal(bank.wires[k].rect,rect(i,2));
    assert.equal(bank.wires[k].mag,magnitude(i).toFixed(2));
    assert.equal(bank.wires[k].deg,angle(i).toFixed(1));
  });
  assert.ok(answers[2].includes(closed.map(i=>magnitude(i).toFixed(2)).join(',')));
});

test('with X neglected in both cases the maximum shifts from E to C and the drop returns to zero',()=>{
  const steps=closed.map(([a],k)=>root*R[k]*a);
  const totals=steps.map((_,k)=>sum(steps.slice(0,k+1)));
  assert.deepEqual(bank.wires.map(w=>w.step),steps.map(x=>x.toFixed(3)));
  assert.deepEqual(bank.values,[0,...totals.map(x=>Math.abs(x)<1e-10?0:+x.toFixed(3))]);
  assert.deepEqual(steps.map(Math.sign),[1,1,-1,-1]);
  const peak=Math.max(...totals);
  assert.ok(RI.every(([a])=>a>0) && peak<active);
  assert.ok(answers[3].includes(peak.toFixed(2)+'V'));
  assert.ok(answers[3].endsWith('C'));
  assert.ok(parts.ד.lines.some(line=>line.includes((U-peak).toFixed(2))));
});
