import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summerA24} from '../assets/concepts-summer-a-2024.mjs';
import {withConcepts} from '../assets/exam-concepts.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const paper=JSON.parse(read('content/exams/2024/summer-a.json'));
const items=n=>summerA24.get('2024-summer-a-'+n);
const teaching=n=>JSON.stringify(items(n));
const tanPhi=pf=>Math.tan(Math.acos(pf));

test('Summer A 2024 has uniquely attached diagrams and self-checks in both reading modes',()=>{
  assert.equal(summerA24.size,9);
  for(const {number:n,solution,original} of paper){
    const rendered=withConcepts(solution,'2024-summer-a-'+n);
    const page=read('exams/2024/summer-a/'+n+'/index.html');
    assert.ok(items(n).length>=4);
    assert.equal(rendered.split('class="concept-slot"').length-1,items(n).length);
    assert.doesNotMatch(teaching(n),/\p{Cf}/u);
    for(const item of items(n)){
      assert.ok(original.some(p=>item.book.match(/עמ׳ (\d+)(?:–(\d+))? בשאלון/)?.slice(1).includes(String(p.page))));
      assert.ok(item.check.question && item.check.answer && item.states.length>=2);
      const drawings=item.states.map(s=>s.art.replace(/<text .*?<\/text>|aria-label="[^"]*"/g,''));
      assert.equal(new Set(drawings).size,item.states.length,item.title);
      for(const html of [rendered,page]){
        assert.equal(html.split('<summary>'+item.title+'</summary>').length,2,item.title);
        assert.ok(html.includes(item.check.question) && html.includes(item.check.answer));
        for(const s of item.states){
          assert.match(s.art,/<svg [^>]*role="img" aria-label="[^"]+"/);
          assert.ok(html.includes(s.note));
        }
      }
    }
  }
});

test('the original diagrams expose exactly their initial layers in static reading and print',()=>{
  for(const {number:n,solution} of paper){
    for(const html of [solution,read('exams/2024/summer-a/'+n+'/index.html')]){
      for(const [,view,figure] of html.matchAll(/<figure[^>]*data-study-view="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)){
        for(const [tag,layers] of figure.matchAll(/<g\b[^>]*data-layer="([^"]+)"[^>]*>/g)){
          assert.equal(!/\shidden(?:[\s>]|=)/.test(tag),layers.split(' ').includes(view),`${n}: ${layers}`);
        }
      }
    }
  }
});

test('the floating source has no direct hull bond and power arrows preserve transformer separation',()=>{
  const ship=items(1).find(c=>c.title.includes('מה צף'));
  assert.doesNotMatch(ship.states[0].art,/M38 127V200/);
  assert.match(ship.states[1].art,/M283 139V200/);
  assert.match(ship.states[2].art,/M38 127H85M150 127H183V200/);
  for(const concept of items(3))for(const state of concept.states){
    assert.doesNotMatch(state.art,/M335 69L187 69/);
  }
  for(const n of [1,2])for(const c of items(n).filter(c=>c.check.art)){
    assert.match(c.check.art,/#161616/);
    assert.doesNotMatch(c.check.art,/#205ca3|#00735d|#aa3320/);
  }
});

test('the storage explanation checks the repeated daily energy balance as well as peak output',()=>{
  const p0=16*.525*.8+22+2*192*.5+6*22*.5;
  const q0=16*.525*.8*tanPhi(.84)+22*tanPhi(.94);
  const grid=Math.sqrt(3)*.4*250*p0/Math.hypot(p0,q0);
  const hours=[6,4,4.5,1.5,2,6], fractions=[.15,1.3,1,.4,1.4,.2];
  const energy=hours.reduce((w,h,i)=>w+h*p0*fractions[i],0);
  const discharge=hours.reduce((w,h,i)=>w+h*Math.max(0,p0*fractions[i]-grid),0);
  const recharge=6*(grid-.2*p0)+6*(grid-.15*p0);
  for(const v of [discharge,recharge,discharge-recharge,energy,24*Math.sqrt(3)*.4*250]){
    assert.ok(teaching(4).includes(v.toFixed(2)),String(v));
  }
  assert.ok(energy>24*Math.sqrt(3)*.4*250);
  assert.ok(discharge>recharge);
  assert.match(teaching(4),/הגדלת הקיבולת רק דוחה את ההתרוקנות/);
});

test('parallel conductor selection checks the chosen breaker setting, not only the load current',()=>{
  const loads=[[350,.75],[120,.79],[150,.93],[220,.68]];
  const ia=loads.reduce((s,[i,pf])=>s+i*pf,0);
  const ir=loads.reduce((s,[i,pf])=>s+i*Math.sqrt(1-pf*pf),0);
  const load=Math.hypot(ia,ir), capacity50=6*199*.91*.79,capacity70=6*257*.91*.79;
  assert.ok(load<capacity50 && capacity50<900 && 900<capacity70);
  for(const v of [load,capacity50,capacity70])assert.ok(teaching(5).includes(v.toFixed(2)),String(v));
  assert.match(teaching(5),/המסגרת לא נתונה בשאלה/);
  assert.match(paper[1].solution,/התקנה צמודה במישור אחד/);
});

test('each capacitor discharges through its resistor and a larger capacitor is checked again',()=>{
  const concept=items(6).find(c=>c.title.includes('נגד הפריקה'));
  const circuit=concept.states[0].art;
  assert.match(circuit,/M88 69V31H270V69M270 100V167H88V100/);
  assert.doesNotMatch(circuit,/M88 69V100|M88 31H270V69M270 100V167H88V31/);
  const q=50000*(tanPhi(.89)-tanPhi(.95));
  const voltage=(kvar,r)=>400*Math.SQRT2*Math.exp(-60/(r*kvar/(3*2*Math.PI*50*400**2)));
  const values=[voltage(q,390000),voltage(10000,390000),voltage(10000,360000)];
  assert.ok(values[0]<50 && values[1]>50 && values[2]<50);
  for(const v of values)assert.ok(teaching(6).includes(v.toFixed(2)),String(v));
  assert.match(teaching(6),/המפסק SW1 פתוח/);
});

test('phase and residual CT readings use the correct portion of the cable network',()=>{
  const c=(26*6.9+19.5*178)*1e-9,c1=(5*6.9+11*178)*1e-9;
  const phase=33000/Math.sqrt(3)*2*Math.PI*50*c;
  const residual=3*33000/Math.sqrt(3)*2*Math.PI*50*c1;
  for(const v of [phase,3*phase,residual])assert.ok(teaching(8).includes(v.toFixed(2)),String(v));
  const inductance=1/(3*(2*Math.PI*50)**2*c);
  assert.ok(teaching(8).includes(inductance.toFixed(3)));
  assert.notEqual(residual,3*phase);
});

test('the motor contribution changes the phasor sum but is omitted from the requested DC component',()=>{
  const r=7.2**2/(100*3.5)+.66*.3;
  const x=7.2**2/250+7.2**2*8/(100*3.5)+.66*.1;
  const v=1.1*7.2/Math.sqrt(3),den=r*r+x*x;
  const re=v*r/den,im=-v*x/den;
  const motor=5.5*540/(Math.sqrt(3)*7.2*.9*.8)/1000;
  const total=Math.hypot(re,im-motor),angle=Math.atan2(im-motor,re)*180/Math.PI;
  const tau=x/(2*Math.PI*50*r);
  const dc=-Math.SQRT2*Math.hypot(re,im)*Math.sin(15*Math.PI/180-Math.atan2(x,r))*Math.exp(-.01/tau);
  for(const value of [total.toFixed(3),Math.abs(angle).toFixed(2),dc.toFixed(3)]){
    assert.ok(teaching(7).includes(value),value);
  }
  assert.match(paper[6].solution,/זווית ההתנעה המדויקת אינה נתונה/);
});

test('point illuminance adds four equal contributions and the movable distance is measured from the wall',()=>{
  const h=4.8-1,d=Math.hypot(3.5,2.5),e=4*4500*h/(h*h+d*d)**1.5;
  const hm=3.5-1,dm=Math.sqrt((4500*hm/e)**(2/3)-hm*hm),wall=21/2-dm;
  const watts=4500*2*Math.PI/175;
  assert.ok(teaching(9).includes(e.toFixed(2)) || teaching(9).includes(e.toFixed(1)));
  assert.ok(teaching(9).includes(wall.toFixed(2)));
  assert.ok(teaching(9).includes(watts.toFixed(2)));
  assert.ok(Math.abs(4500*hm/(hm*hm+dm*dm)**1.5-e)<1e-9);
});
