import test from 'node:test';
import assert from 'node:assert/strict';
import {frames,chapters,openings,doorNames,windowNames} from '../assets/apartment-sim/timeline.mjs';

test('typed coordinates remain previews until Enter, and all earlier snapshots remain retrievable',()=>{
  const typed=frames.findIndex(f=>f.typed==='@700,600');
  assert.ok(typed>0);
  assert.equal(frames[typed].scene.length,0);
  assert.equal(frames[typed+1].keys,'Enter');
  assert.deepEqual(frames[typed+1].scene[0].b,[700,600]);
  assert.equal(frames[0].scene.length,0);
  assert.deepEqual(chapters.map(c=>frames[c.at].section),chapters.map(c=>c.name));
  const at=new Set(chapters.map(c=>c.at));
  for(let i=1;i<frames.length;i++)if(frames[i].section!==frames[i-1].section)assert.ok(at.has(i));
  for(const frame of frames){
    assert.ok(frame.title&&frame.detail);
    const ids=new Set(frame.scene.map(s=>s.id));
    for(const id of [...frame.recent||[],...frame.selected||[]])assert.ok(ids.has(id),id);
  }
});

test('the final apartment has the seven window spans and five correctly handed and sized doors of page 19',()=>{
  const {scene}=frames.at(-1);
  const windows=scene.filter(s=>s.color==='window');
  assert.equal(windows.length,56);
  for(const [,side,start,end] of openings.slice(1)){
    const horizontal=side==='top';
    const rails=windows.filter(s=>horizontal?s.a[1]===s.b[1]&&s.a[0]===start&&s.b[0]===end:
      s.a[0]===s.b[0]&&(side==='left'?s.a[0]<=20:s.a[0]>=680)&&s.a[1]===start&&s.b[1]===end);
    assert.equal(rails.length,4);
  }
  const actual=scene.filter(s=>s.type==='arc').map(s=>[s.c,s.a,s.b,s.cw]);
  assert.deepEqual(actual,[
    [[265,20],[345,20],[265,100],false],
    [[190,35],[190,105],[120,35],false],
    [[190,265],[190,195],[120,265],true],
    [[410,195],[410,265],[480,195],true],
    [[410,155],[410,85],[480,155],false]
  ]);
  assert.equal(scene.filter(s=>s.color==='door').length,20);
  assert.ok(scene.every(s=>s.a[0]<=750&&s.b[0]<=750),'temporary door prototypes were removed');
  for(const [at,total] of [[650,700],[-50,700],[750,600]]){
    const isRight=at===750;
    const dims=scene.filter(s=>s.type==='dim'&&s.at===at&&s.orientation===(isRight?'v':'h'));
    const axis=isRight?1:0;
    assert.equal(dims.reduce((sum,s)=>sum+Math.abs(s.b[axis]-s.a[axis]),0),total);
  }
});

test('ready block tiles attach at real opening endpoints, then rotate and commit on Enter',()=>{
  const picks=frames.filter(f=>f.mouse && [...doorNames,...windowNames].includes(f.choice));
  assert.deepEqual(picks.filter(f=>doorNames.includes(f.choice)).map(f=>f.choice),
    ['door 80 l','door 70 l','door 70 r','door 70 r','door 70 l']);
  assert.deepEqual(picks.filter(f=>windowNames.includes(f.choice)).map(f=>f.choice),
    ['win 100','win 100','win 150','win 100','win 50','win 150','win 100']);
  for(const picked of picks){
    const i=frames.indexOf(picked),attach=frames[i+1];
    const turn=frames.findIndex((frame,index)=>index>i && frame.title==='מקלידים את זווית ההצבה');
    const angle=frames[turn],placed=frames[turn+1];
    assert.equal(attach.snap,true);
    assert.ok(attach.scene.some(s=>[s.a,s.b].some(p=>p.every((v,n)=>v===attach.point[n]))));
    assert.equal(attach.scene.length,picked.scene.length);
    assert.ok(attach.preview.length);
    assert.ok(['-90','0','90'].includes(angle.typed));
    assert.equal(placed.keys,'Enter');
    assert.equal(placed.scene.length-picked.scene.length,attach.preview.length);
  }
  assert.equal(frames.filter(f=>!f.windowExercise && f.crossing).length,1);
  const x=frames.findIndex(f=>f.typed==='1.2' && f.prompt==='Specify X scale factor');
  assert.ok(x>0);
  assert.deepEqual(frames.slice(x,x+4).map(f=>f.keys),['1.2','Enter','1','Enter']);
  const width=f=>Math.abs(f.preview[0].b[0]-f.preview[0].a[0]);
  assert.equal(width(frames[x]),100);
  assert.equal(width(frames[x+1]),120);
  assert.equal(Math.abs(frames[x+1].preview[3].a[1]-frames[x+1].preview[0].a[1]),20);
  assert.ok(frames.filter(f=>!f.windowExercise).every(f=>f.tool!=='Create'));
});

test('every cut leaves a clear opening between the two finished wall faces',()=>{
  const walls=frames.at(-1).scene.filter(s=>s.color==='wall');
  for(const [,side,start,end] of openings){
    const horizontal=['top','bottom'].includes(side);
    const axis=horizontal?0:1;
    const faces=side==='top'?[580,600]:side==='right'?[680,700]:[0,20];
    for(const f of faces)assert.ok(!walls.some(s=>s.a[1-axis]===f && s.b[1-axis]===f &&
      Math.min(s.a[axis],s.b[axis])<end && Math.max(s.a[axis],s.b[axis])>start));
  }
  for(const [x,lo,hi] of [[190,30,110],[190,190,270],[400,80,160],[400,190,270]]){
    for(const face of [x,x+10])assert.ok(!walls.some(s=>s.a[0]===face && s.b[0]===face &&
      Math.min(s.a[1],s.b[1])<hi && Math.max(s.a[1],s.b[1])>lo));
  }
});

test('walls are copied from the source drawing and appear in the template only after placement',()=>{
  const transfer=frames.filter(f=>f.section==='העברת הקירות לטמפלט חשמל');
  const copy=transfer.find(f=>f.keys==='Ctrl+C');
  const pasteIndex=transfer.findIndex(f=>f.keys==='Ctrl+V');
  const paste=transfer[pasteIndex], placed=transfer[pasteIndex+1];
  assert.ok(transfer.indexOf(copy)<pasteIndex && transfer.indexOf(copy)>=0);
  assert.equal(copy.documentName,'01.12');
  assert.deepEqual(copy.selected,copy.scene.map(s=>s.id));
  assert.ok(copy.selected.length>0);
  assert.equal(paste.documentName,'טמפלט חשמל');
  assert.deepEqual(paste.scene,[]);
  assert.deepEqual(paste.preview,copy.scene);
  assert.deepEqual(placed.scene,copy.scene);
  assert.ok(placed.templateOpen && placed.mouse==='left');
  assert.ok(transfer.slice(0,pasteIndex).filter(f=>f.documentName===paste.documentName).every(f=>!f.scene.length));
  assert.ok(frames.filter(f=>[...windowNames,...doorNames].includes(f.choice)).every(f=>f.documentName===paste.documentName));
});

test('course fonts move from Shared Y to the installation folder through the Windows desktop',()=>{
  const steps=frames.filter(f=>f.desktop);
  assert.deepEqual(steps.map(f=>f.desktop),['desktop','drives','shared','course','source','source',
    'desktop','shortcut','install','destination','paste','copying','replace','permission','continue']);
  assert.deepEqual(steps.filter(f=>f.keys).map(f=>f.keys),['Ctrl+A','Ctrl+C']);
  assert.ok(steps.every(f=>!f.mouse||f.choice));
  assert.equal(steps.at(-1).choice,'Continue');
  assert.ok(frames.filter(f=>f.choice?.includes('Shared')).every(f=>f.choice==='Shared (Y:)'));
});

test('partition placement offsets the existing face before offsetting its thickness',()=>{
  const start=chapters.find(c=>c.id==='partitions').at;
  const steps=frames.slice(start,frames.findIndex((f,i)=>i>start && f.section!==frames[start].section));
  assert.ok(steps.every(f=>f.tool!=='Line'));
  const sourceAndOffset=distance=>{
    const index=steps.findIndex(f=>f.typed===distance);
    const pick=steps[index+2],placed=steps[index+3];
    const source=pick.scene.find(s=>s.id===pick.selected[0]);
    const offset=placed.scene.find(s=>s.id===placed.recent[0]);
    assert.equal(pick.mouse,'left');
    assert.equal(placed.mouse,'left');
    assert.ok(placed.point[0]<pick.point[0]);
    return [source,offset];
  };
  const [wall,first]=sourceAndOffset('270'),[chosen,second]=sourceAndOffset('10');
  assert.deepEqual([wall.a,wall.b],[[680,20],[680,580]]);
  assert.equal(first.id,chosen.id);
  assert.deepEqual([first.a,first.b],[[410,20],[410,580]]);
  assert.deepEqual([second.a,second.b],[[400,20],[400,580]]);
});

test('partition trim targets the unwanted side near the selected boundary in the full apartment view',()=>{
  const same=(p,q)=>p[0]===q[0]&&p[1]===q[1];
  const cuts=frames.filter(f=>f.section==='מחיצות הפנים' && f.cut && f.recent);
  assert.equal(cuts.length,8);
  for(const f of cuts){
    const end=f.cut.b,tail=f.cut.a,axis=tail[0]===end[0]?1:0;
    const kept=f.scene.find(s=>s.id===f.recent[0]);
    const pickDistance=f.point[axis]-end[axis];
    assert.ok(same(kept.a,end)||same(kept.b,end));
    assert.equal(f.point[1-axis],end[1-axis]);
    assert.equal(Math.sign(pickDistance),Math.sign(tail[axis]-end[axis]));
    assert.ok(Math.abs(pickDistance)>10 && Math.abs(pickDistance)<50);
    const [x,y,w,h]=f.camera;
    assert.ok(x-w/2<=0 && x+w/2>=700 && y-h/2<=0 && y+h/2>=600);
  }
  const i=frames.findIndex(f=>f.bookmark==='lower-partition-trim');
  const [bottom,top]=frames.slice(i,i+2);
  assert.deepEqual([bottom.cut.b,top.cut.b],[[190,120],[190,130]]);
  assert.deepEqual([bottom.point,top.point],[[222,120],[222,130]]);
  assert.deepEqual(frames[i-1].selected,frames[i-2].selected);
  assert.equal(frames[i-2].point[0],190);
});

test('the spare window shortens on the right and becomes one block at the lower left base point',()=>{
  const steps=frames.filter(f=>f.windowExercise);
  const initial=steps[0].scene[0];
  assert.equal(initial.type,'block');
  assert.deepEqual(initial.b,[120,20]);
  const index=steps.findIndex(f=>f.typed==='40');
  const before=steps[index],after=steps[index+1];
  const span=f=>f.scene.slice(0,4).map(line=>[line.a[0],line.b[0]]);
  assert.ok(before.ortho);
  assert.equal(steps.find(f=>f.crossing).selected.length,6);
  assert.deepEqual(span(before),Array(4).fill([0,120]));
  assert.deepEqual(span(after),Array(4).fill([0,80]));
  assert.equal(steps.find(f=>f.choice==='OK').objectCount,8);
  const result=steps.at(-1).scene[0];
  assert.equal(result.name,'win-80');
  assert.equal(result.type,'block');
  assert.deepEqual(result.parts.map(s=>[s.a,s.b]),after.scene.map(s=>[s.a,s.b]));
  assert.deepEqual(steps.find(f=>f.gripPoints).gripPoints,[[0,0]]);
  assert.equal(steps.at(-1).choice,'win-80');
  assert.ok(!frames.at(-1).scene.some(s=>s.id===result.id));
});

test('an existing dimension continues from its line-end grip to the next opening endpoint',()=>{
  const index=frames.findIndex(f=>f.target==='gripContinue');
  const [selected,hover,choose,next]=frames.slice(index-2,index+2);
  assert.equal(selected.mouse,'left');
  assert.equal(hover.mouse,'move');
  assert.ok(hover.gripMenu && choose.gripMenu);
  assert.deepEqual(hover.point,[100,650]);
  assert.ok(hover.gripPoints.some(p=>p[0]===100 && p[1]===650));
  assert.equal(choose.scene.length,selected.scene.length);
  assert.equal(next.mouse,'left');
  assert.ok(next.snap);
  const added=next.scene.find(s=>s.id===next.recent[0]);
  assert.deepEqual([added.a,added.b,added.at],[[100,600],[220,600],650]);
});
