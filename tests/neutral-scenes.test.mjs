import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chapters, exercises, lessonRows } from '../assets/neutral-chapters.mjs';
import { sceneModel, sceneMarkup } from '../assets/neutral-scenes.mjs';
import { scanView } from '../assets/neutral-scans.mjs';

const clean = s => s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<');
const plain = s => clean(s).replaceAll('−','-').replace(/\s/g,'');
const polar = (r,a) => ({x:r*Math.cos(a*Math.PI/180),y:r*Math.sin(a*Math.PI/180)});
const add = (a,b) => ({x:a.x+b.x,y:a.y+b.y});
const subtract = (a,b) => ({x:a.x-b.x,y:a.y-b.y});
const divide = (a,b) => {
  const d=b.x*b.x+b.y*b.y;
  return {x:(a.x*b.x+a.y*b.y)/d,y:(a.y*b.x-a.x*b.y)/d};
};
const total = values => values.reduce(add,{x:0,y:0});
const magnitude = ({x,y}) => Math.hypot(x,y);
const near = (actual,expected,tolerance,message) =>
  assert.ok(Math.abs(actual-expected)<=tolerance,
    `${message}: expected ${expected}, received ${actual} (±${tolerance})`);
const pointNear = (actual,expected,tolerance,message) => {
  near(actual.x,expected.x,tolerance,message+' (real)');
  near(actual.y,expected.y,tolerance,message+' (imaginary)');
};

// Read the shared bank at test time: no copied answers or second exercise data set.
const originals = new Map();
const bank = new Map(exercises.map(({id})=>{
  const [,year,paper,number]=id.match(/^(\d+)-(.+)-(\d+)$/);
  const records=JSON.parse(readFileSync(new URL(`../content/exams/${year}/${paper}.json`,import.meta.url),'utf8'));
  const question=records.find(q=>q.number===Number(number));
  originals.set(id,question.original[0]);
  const parts={};
  for(const block of question.solution.split('<details class="worked-part">').slice(1)) {
    const letter=block.match(/<summary>(.)׳/)[1];
    const lines=[...block.matchAll(/<div class="tex-block">(.+?)<\/div>/gs)]
      .map(m=>clean(m[1]).replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1'));
    const calc=block.split('<span class="calc-conversion"').slice(1).map(piece=>
      [...piece.split('</div>')[0].matchAll(/<bdi>(.*?)<\/bdi>/gs)].map(m=>clean(m[1])).slice(0,2));
    parts[letter]={lines,calc};
  }
  return [id,parts];
}));

function rowsFor(key) {
  const chapter=chapters.find(c=>c.key===key);
  return lessonRows(chapter,bank.get(chapter.id)).rows;
}
const scenesFor = key => rowsFor(key).flatMap(row=>row.scene?[row.scene]:[]);
const findScene = (key,type,stage) => {
  const result=scenesFor(key).find(scene=>scene.type===type && scene.stage===stage);
  assert.ok(result,`${key} needs an active ${type}/${stage} scene`);
  return result;
};

// Independently solve from the bank's given impedances or apparent powers.
// This does not use the walkthrough's polar conversions or rounded sum.
function electricalInputs(key) {
  const chapter=chapters.find(c=>c.key===key);
  const parts=bank.get(chapter.id);
  const power=chapter.number===2;
  const part=parts[chapter.number===1?'ב':'א'];
  const voltage=part.lines.find(line=>/^(?:\\begin\{gathered\})?U_/.test(line)&&/(\d+)(?=\/\\sqrt3|\}\{\\sqrt3)/.test(line));
  const lineVoltage=Number(voltage.match(/(\d+)(?=\/\\sqrt3|\}\{\\sqrt3)/)[1]);
  const phaseVoltage=lineVoltage/Math.sqrt(3);
  const loads=part.calc.slice(0,3).map(([entry],i)=>{
    if(power) {
      const branch=part.lines.find(line=>line.startsWith('S_'+(i+1)+'='));
      const s=Number(branch.match(/=(\d+)\\,\\mathrm\{VA\}/)[1]);
      const pfLine=part.lines.find(line=>line.startsWith('\\varphi_'+(i+1)+'='));
      const pf=Number(pfLine.match(/\\cos\^\{-1\}\(([\d.]+)\)/)[1]);
      const a=[0,-120,120][i];
      const phase=polar(phaseVoltage,a);
      const z=polar(phaseVoltage*phaseVoltage/s,Math.acos(pf)*180/Math.PI);
      return {phase,z,s,pf};
    }
    const input=plain(entry);
    const a=Number(input.match(/∠(-?[\d.]+)°/)?.[1]||0);
    const [,r,sign,x]=input.match(/÷\((-?[\d.]+)([-+])([\d.]+)i\)/);
    return {phase:polar(phaseVoltage,a),z:{x:Number(r),y:Number(sign+x)}};
  });
  return {parts,lineVoltage,loads,currents:loads.map(({phase,z})=>divide(phase,z))};
}

for(const key of ['1b','2a','3a']) {
  test(`${key}: branch vectors form the real complex sum and grow in class order`,()=>{
    const expected=electricalInputs(key);
    for(let count=1;count<=3;count++) {
      const model=sceneModel(findScene(key,'currents',`sum${count}`));
      assert.equal(model.visibleCount,count);
      assert.equal(model.vectors.length,3);
      let endpoint={x:0,y:0};
      model.vectors.forEach((vector,i)=>{
        pointNear(vector.from,endpoint,1e-9,'next arrow starts at the preceding arrow tip');
        const displacement=subtract(vector.to,vector.from);
        pointNear(displacement,expected.currents[i],0.04,'branch current from the original question');
        endpoint=vector.to;
      });
      pointNear(model.sum,endpoint,1e-9,'sum terminates at the final arrow tip');
      pointNear(model.sum,total(expected.currents),0.08,'head-to-tail sum agrees with electrical calculation');
    }
    const result=sceneModel(findScene(key,'currents','result'));
    const reverse=sceneModel(findScene(key,'currents','reverse'));
    assert.equal(result.reverse,false);
    assert.equal(reverse.reverse,true);
    pointNear(result.total,total(expected.currents),0.04,'displayed neutral current from the shared answer');
    near(reverse.total.r,result.total.r,1e-9,'reversing the reference preserves current magnitude');
  });
}

for(const [currentKey,neutralKey] of [['2a','2b'],['3a','3e']]) {
  test(`${neutralKey}: a broken neutral floats by Millman and load voltage is a difference`,()=>{
    const {loads,currents}=electricalInputs(currentKey);
    const expectedNeutral=divide(total(currents),total(loads.map(({z})=>divide({x:1,y:0},z))));
    const connected=sceneModel(findScene(currentKey,'neutral','connected'));
    const floating=sceneModel(findScene(neutralKey,'neutral','floating'));
    assert.equal(connected.joined,true);
    pointNear(connected.displayNeutral,{x:0,y:0},0,'connected neutral is fixed to source neutral');
    if(neutralKey==='2b') {
      const cut=sceneModel(findScene(neutralKey,'neutral','cut'));
      assert.equal(cut.joined,false);
      assert.equal(cut.known,false);
      assert.equal(cut.displayNeutral,null,'the calculation must precede disclosure of the floating point');
    }
    assert.equal(floating.known,true);
    pointNear(floating.displayNeutral,expectedNeutral,0.02,'floating potential from source impedances');
    floating.phases.forEach((phase,i)=>pointNear(phase,loads[i].phase,1e-9,'source phase stays unchanged'));

    const newCurrents=loads.map(({phase,z})=>divide(subtract(phase,floating.neutral),z));
    near(magnitude(total(newCurrents)),0,0.04,'with no return conductor the three new currents balance');
    assert.ok(loads.some(({phase})=>Math.abs(magnitude(subtract(phase,floating.neutral))-magnitude(phase))>1),
      'opening neutral must visibly alter a load voltage');

    if(neutralKey==='3e') {
      const loadScenes=scenesFor(neutralKey).filter(scene=>scene.type==='neutral' && scene.stage==='load');
      const explanation=sceneModel(loadScenes[0]);
      assert.equal(explanation.load.voltage,null,'identify the required voltage before revealing the numerical answer');
      const load=sceneModel(loadScenes.at(-1)).load;
      pointNear(load.from,floating.neutral,1e-9,'load arrow starts at the floating star point');
      pointNear(load.to,loads[load.index].phase,1e-9,'load arrow ends at its phase potential');
      pointNear(load.vector,subtract(load.to,load.from),1e-9,'load voltage is E minus UN');
      pointNear(load.vector,subtract(loads[0].phase,expectedNeutral),0.02,'load vector matches the independently solved voltage');
      near(load.voltage.r,magnitude(load.vector),0.02,'shared polar answer and drawn vector have the same magnitude');
      near(load.voltage.a,Math.atan2(load.vector.y,load.vector.x)*180/Math.PI,0.02,'shared polar answer and vector have the same angle');
    }
  });
}

test('3e starts with the original circuit so the break remains visibly after the TN-C-S bond',()=>{
  assert.equal(rowsFor('3e')[0].scene,undefined,'a generic circuit must not replace the first topology step');
  const source=originals.get('2025-summer-a-2');
  const scan=scanView({src:'shared-original.webp',getAttribute:name=>source[name]},'3e',0);
  assert.match(scan,/<image href="shared-original\.webp"/,'show the shared question scan');
  assert.match(scan,/aria-label="[^"]*ב־B[^\"]*אל A[^\"]*הגשר בצד המקור/,
    'the source view identifies the break and the source-side bond');
  assert.match(scan,/stroke-dasharray="10 8"/,'keep the bond overlay visible');
  assert.match(scan,/stroke="#c22b29"/,'keep the break overlay visible');
});

test('the same three capacitors see phase voltage in star and line voltage in delta',()=>{
  const {parts,loads,lineVoltage}=electricalInputs('2a');
  const p=loads.reduce((sum,l)=>sum+l.s*l.pf/1000,0);
  const q=loads.reduce((sum,l)=>sum+l.s*Math.sin(Math.acos(l.pf))/1000,0);
  const target=Number(parts.ג.lines.find(line=>line.startsWith('\\varphi_{\\text{רצוי}}=')).match(/\\cos\^\{-1\}\(([\d.]+)\)/)[1]);
  const qTarget=p*Math.tan(Math.acos(target));
  const before=sceneModel(findScene('2c','capacitors','before'));
  const star=sceneModel(findScene('2c','capacitors','star'));
  const voltageScene=findScene('2d','capacitors','voltage');
  const voltage=sceneModel(voltageScene);
  const deltaScene=findScene('2d','capacitors','delta');
  const delta=sceneModel(deltaScene);
  const over=sceneModel(findScene('2e','capacitors','over'));
  for(const model of [before,star,delta,over]) {
    assert.equal(model.count,3,'changing the connection does not add a capacitor bank');
    near(model.p,p,1e-9,'active load power remains fixed');
    near(model.qLoad,q,0.001,'reactive load power comes from the class exercise');
    near(model.qNet,model.qLoad-model.qCap,1e-9,'grid supplies load Q minus the one capacitor bank');
  }
  assert.equal(before.qCap,0);
  assert.equal(before.connected,false,'no capacitor bank is connected in the initial state');
  assert.equal(star.connection,'Y');
  assert.equal(delta.connection,'delta');
  assert.equal(voltage.qCapKnown,false,'voltage comparison precedes the capacitor-Q calculation');
  assert.equal(voltage.qNetKnown,false);
  assert.equal(delta.qCapKnown,true,'the delta calculation first finds the capacitor bank Q');
  assert.equal(delta.qNetKnown,false,'the delta calculation must not reveal the following net-Q result');
  assert.equal(over.qNetKnown,true,'the signed net Q is introduced after capacitor Q is known');
  near(star.capacitorVoltage,lineVoltage/Math.sqrt(3),1e-9,'star capacitor voltage');
  near(voltage.capacitorVoltage,lineVoltage,1e-9,'show the changed capacitor voltage before calculating Q');
  near(delta.capacitorVoltage,lineVoltage,1e-9,'delta capacitor voltage');
  assert.doesNotMatch(sceneMarkup(voltageScene),/class="ns-q-axis"/,'the voltage step must not reveal the later Q answer');
  assert.doesNotMatch(sceneMarkup(deltaScene),/ns-q-net|ns-leading/,'net Q stays hidden until its own step');
  near(star.qCap,q-qTarget,1e-6,'star bank reaches the requested power factor');
  near(delta.qCap/star.qCap,(delta.capacitorVoltage/star.capacitorVoltage)**2,0.00002,
    'with unchanged capacitance, bank Q grows as capacitor voltage squared');
  near(delta.qCap,3*(q-qTarget),1e-6,'delta uses the same capacitors');
  assert.ok(star.qNet>0 && over.qNet<0,'overcompensation crosses zero Q into a leading power factor');
  near(over.qCap,delta.qCap,1e-9,'the final calculation uses the delta bank only');

  const capacitanceLine=parts.ג.lines.find(line=>line.startsWith('C\\approx\\frac'));
  const frequency=Number(capacitanceLine.match(/\\pi\\cdot([\d.]+)/)[1]);
  const statedCapacitance=Number(parts.ג.lines.find(line=>/^C\\approx[\d.]+\\,\\mathrm F$/.test(line)).match(/\\approx([\d.]+)/)[1]);
  const starCapacitance=star.qCap*1000/(star.count*2*Math.PI*frequency*star.capacitorVoltage**2);
  const deltaCapacitance=delta.qCap*1000/(delta.count*2*Math.PI*frequency*delta.capacitorVoltage**2);
  near(starCapacitance,statedCapacitance,1e-10,'per-capacitor value agrees with the rounded bank answer');
  near(deltaCapacitance,starCapacitance,0.00000001,'both connections retain exactly the same physical capacitance');
});

test('each new visual process is reachable from its actual lesson steps and renders finite geometry',()=>{
  const expected={
    '1b':['sum1','sum2','sum3','result','reverse'],
    '2a':['sum1','sum2','sum3','result','reverse'],
    '3a':['sum1','sum2','sum3','result','reverse'],
    '2b':['cut','floating'], '3e':['floating','load'],
    '2c':['before','star'], '2d':['star','voltage','delta','over'], '2e':['over']
  };
  for(const [key,stages] of Object.entries(expected)) {
    const scenes=scenesFor(key);
    const actualStages=[...new Set(scenes.map(scene=>scene.stage))];
    assert.deepEqual(actualStages.filter(stage=>stages.includes(stage)),stages,
      `${key}: teach the distinct visual states in the same order as the calculation`);
    for(const scene of scenes) {
      const markup=sceneMarkup(scene);
      assert.match(markup,/<svg[\s>]/);
      assert.doesNotMatch(markup,/NaN|Infinity|undefined/);
      for(const [,coordinate] of markup.matchAll(/\b(?:x|y|cx|cy|r|width|height)="([^"]*)"/g)) {
        assert.ok(Number.isFinite(Number(coordinate)),`SVG coordinate must be numeric, received ${coordinate}`);
      }
    }
  }
});
