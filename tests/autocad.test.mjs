import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { commands, groups } from '../assets/autocad.mjs';
import { commandIds, recording } from '../assets/apartment-sim/commands.mjs';

import { stepLength } from '../assets/apartment-sim/motion.mjs';
import { shape } from '../assets/apartment-sim/geometry.mjs';
import { keySequence } from '../assets/apartment-sim/hardware.js';
import { newDrawingDiagram, saveDrawingDiagram } from '../assets/apartment-sim/new-drawing.mjs';

const lessonIds = n => new Set([...readFileSync(`content/technical-drawing/lesson-0${n}.html`, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));

test('commands folder: every command is complete, grouped and has its own recording', () => {
  const ids = commands.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate command id');
  assert.deepEqual([...ids].sort(), [...commandIds].sort(), 'each page has a recording and each recording a page');
  for (const c of commands) {
    assert.ok(groups.some(g => g.id === c.group), `${c.id}: unknown group`);
    for (const key of ['name', 'he', 'icon', 'keys', 'path', 'does', 'practice']) assert.ok(c[key], `${c.id}: missing ${key}`);
    assert.ok(c.steps.length && c.steps.every(([, answer]) => answer), `${c.id}: steps`);
    assert.ok(c.tips.length && c.trouble.length && c.lessons.length, `${c.id}: tips, problems and lessons`);
  }
});

test('commands folder: links to lessons land on a real place', () => {
  const places = {1: lessonIds(1), 2: lessonIds(2), 3: lessonIds(3), 4: lessonIds(4)};
  for (const c of commands) {
    for (const [href] of c.lessons) {
      const [topic, n, id] = href.split('/');
      assert.equal(topic, 'technical-drawing', href);
      assert.ok(places[n]?.has(id), `${c.id}: no place ${href}`);
    }
  }
});

test('command recordings show the chosen control or shortcut, then finish at an idle command line', () => {
  for (const id of commandIds) {
    const {frames, chapters, info} = recording(id);
    const page = commands.find(c => c.id === id);
    const board=['board-home','board-class'].includes(id);
    if(board)assert.ok(chapters.length>10);
    else{
      assert.equal(chapters.length, 1);
      assert.ok(frames.length >= 5 && frames.length <= ({array:19,polygon:20,'block-editor':19,'plot-model':18}[id]??16), `${id}: ${frames.length} steps`);
    }
    assert.ok(frames.every(f => f.title && f.detail && Array.isArray(f.scene) && f.camera.length === 4), `${id}: incomplete step`);
    assert.ok(frames.some(f => f.keys || f.mouse), id + ': missing input');
    // Drawing tools have a ribbon button. Snaps, keyboard shortcuts and grips can start in the drawing.
    if ((['draw','modify'].includes(page.group) && id !== 'array-grips') || id === 'line') {
      const name = page.name.split(' · ')[0];
      assert.ok(frames.some(f => f.target === 'tool' && f.tool === name), id + ': missing ribbon button');
    }
    if(!board)assert.ok(frames.reduce((t,f) => t + stepLength(f),0) < 120000, id + ': split this long recording');
    for (const f of frames) {
      assert.ok(f.camera.every(Number.isFinite) && f.camera[2]>0 && f.camera[3]>0, id);
      if (f.option) assert.ok(f.prompt.toLowerCase().includes(f.option.toLowerCase()), id + ': ' + f.option);
      if (f.target === 'panel') assert.ok(f.panel?.rows[f.panel.active], id + ': no target in menu');
      if (f.target === 'tool') assert.ok(f.tool, id + ': no control');
      for (const item of [...(f.selected || []), ...(f.recent || [])]) {
        assert.ok(f.scene.some(s => s.id === item), id + ': absent item ' + item);
      }
      for (const s of [...f.scene, ...(f.preview || []), f.guide, f.cut].filter(Boolean)) {
        assert.doesNotMatch(shape(s, '#123'), /NaN|undefined|Infinity/, id + ': ' + f.title);
      }
    }
    assert.equal(frames.at(-1).prompt, 'Command:', `${id}: the command ends`);
    assert.ok(info.name.startsWith(page.name));
  }
  assert.equal(recording('nothing'), null);
});

test('Dynamic Input compares absolute and relative endpoints after the same starting point', () => {
  const {frames} = recording('dynamic-input');
  const typed = frames.flatMap((frame, index) => frame.typed === '50,20' ? [{frame, index}] : []);
  assert.deepEqual(typed.map(({frame}) => [frame.inputComparison, frame.dynamic, frame.inputFocus, frame.target]), [
    ['off', false, 'command', 'prompt'],
    ['on', true, 'dynamic', 'dynamicInput']
  ]);
  assert.ok(typed.every(({frame}) => frame.prompt.startsWith('Specify next point')),
    'the same pair is compared at the next-point prompt, never at the first point');
  assert.ok(typed.every(({frame}) => frame.point[0] === 100 && frame.point[1] === 100),
    'the cursor stays at the shared starting point during typing');
  assert.ok(!typed[0].frame.dynamicText, 'the disabled mode has no field beside the cursor');
  assert.equal(typed[1].frame.dynamicText, '50,20');
  assert.equal(typed[1].frame.dynamicCoordinates, true);

  assert.equal(frames.length,7);
  assert.equal(frames[0].mouse,'left','show the mouse click at the common start');
  assert.ok(frames.every(f => ['Line','Draw'].includes(f.tool)), 'keep the Draw ribbon close-up populated');
  assert.deepEqual(frames[0].point,[100,100]);
  assert.equal(frames[0].scene.length,0);
  const toggle = frames.findIndex(frame => frame.keys === 'F12');
  assert.ok(toggle > typed[0].index && toggle < typed[1].index);
  assert.ok(!frames[toggle].typed && !frames[toggle].dynamicText, 'F12 enables input without entering a point');
  assert.ok(frames.slice(0, toggle).every(frame => frame.dynamic === false));
  assert.ok(frames.slice(toggle).every(frame => frame.dynamic === true), 'the enabled state persists while drawing');
  assert.equal(typed[1].frame.scene.length,0,'each trial shows only its own line');
  const committed = typed.map(({frame, index}) => {
    const next = frames[index + 1];
    assert.equal(next.keys, 'Enter');
    assert.equal(next.comparisonResult, frame.inputComparison, 'comparison buttons land on the committed result');
    const added = next.scene.filter(item => !frame.scene.some(previous => previous.id === item.id));
    assert.equal(added.length, 1, 'Enter commits one new line');
    const line = added[0];
    assert.ok(frames.slice(0, index + 1).every(previous => !previous.scene.some(item => item.id === line.id)),
      'typing alone does not commit the line');
    assert.equal(line.type, 'line');
    assert.deepEqual(line.a, [100, 100]);
    assert.ok(!next.inputFocus && !next.dynamicText && !next.dynamicCoordinates,
      'Enter ends the highlighted coordinate input');
    return line;
  });
  assert.deepEqual(committed[0].b, [50, 20], 'absolute input gives the requested destination from the origin');
  assert.deepEqual(committed[1].b, [150, 120], 'relative input adds the requested displacement to the last point');
  assert.deepEqual(committed[1].b.map((value, axis) => value - committed[1].a[axis]), [50, 20]);
  assert.deepEqual(committed.map(line => line.color), ['window', 'door']);
  assert.deepEqual(frames.at(-1).scene, committed);
  assert.equal(frames.at(-1).inputComparison, 'summary');
  assert.equal(frames.at(-1).comparisonResult, 'summary');
  assert.equal(frames.at(-1).coordinateGuide, 'summary');
  assert.deepEqual(frames.filter(frame => frame.comparisonResult).map(frame => frame.comparisonResult), ['off', 'on', 'summary']);
  assert.ok(frames.every(frame => frame.camera === frames[0].camera), 'the coordinate comparison keeps a fixed view');
});

test('commands folder: no invisible direction marks', () => {
  const dir = 'assets/apartment-sim/';
  const guides = readdirSync(dir).filter(name => name.endsWith('-guides.mjs')).map(name => dir + name);
  for (const file of ['assets/autocad.mjs', dir + 'commands.mjs', dir + 'recording.mjs', ...guides]) {
    assert.ok(!/[‎‏‪-‮⁦-⁩]/.test(readFileSync(file, 'utf8')), file);
  }
});

test('TRIM selects the two limits before the cut, and Quick gives the same opening', () => {
  const manual = recording('trim').frames, quick = recording('trim-quick').frames;
  const cut = manual.findIndex(f => f.cut);
  assert.ok(manual.some(f => f.typed === 'T'));
  assert.deepEqual(manual[cut-3].selected,['left']);
  assert.deepEqual(manual[cut-2].selected,['left','right']);
  assert.equal(manual[cut-1].keys,'Enter');
  assert.deepEqual(manual[cut].point,[350,300]);
  assert.deepEqual(quick[0].scene,manual[0].scene);
  assert.deepEqual(quick.at(-1).scene,manual.at(-1).scene);
  for (const frames of [manual,quick]) {
    assert.equal(frames.filter(f=>f.cut).length,1);
    const final=Object.fromEntries(frames.at(-1).scene.map(s=>[s.id,s]));
    assert.deepEqual(final.west.b,[250,300]);
    assert.deepEqual(final.east.a,[450,300]);
    for (const side of ['left','right']) assert.deepEqual(final[side],frames[0].scene.find(s=>s.id===side));
  }
  const single=recording('trim-one').frames;
  assert.ok(single.some(f=>f.keys==='Enter' && f.selected?.join()==='left'));
  assert.equal(single.filter(f=>f.cut).length,2);
  assert.ok(single.at(-1).scene.filter(s=>s.id.startsWith('face')).every(s=>s.b[0]===160));
});

test('short exercises cover the three lessons including tools without a ribbon button', () => {
  for (const id of ['new','line','line-relative','line-polar','rectangle','circle','circle-ttr','circle-ttt',
    'arc','arc-direction','arc-continue','selection','zoom-pan','ortho','grid-snap','dynamic-input','osnap',
    'midpoint','intersection','mid-between','from','move','move-snap','copy','copy-fit','array','array-polar',
    'offset','trim','break','fillet','mirror','rotate','stretch','scale','explode','layers','insert','libraries',
    'create','units','distance','linear','continue','text','properties','fonts']) assert.ok(recording(id),id);
  assert.equal(recording('constructor'),null);
  assert.deepEqual(keySequence('אור'),[['t'],['u'],['r']]);
});

test('Save updates the same drawing and Save As keeps the original beside the new drawing', async () => {
  const {savedFiles} = await import('../assets/apartment-sim/save-example.mjs');
  const {frames:regular} = recording('save');
  const {frames} = recording('save-as');
  assert.deepEqual(regular.slice(0,2).map(f=>f.scene),frames.slice(0,2).map(f=>f.scene));
  assert.equal(regular.find(f=>f.mouse).tool,'Save');
  assert.ok(regular.every(f=>!f.saveDialog && f.documentName==='Plan'));
  for(const run of [regular,frames]){
    assert.equal(run[1].modified,true);
    assert.equal(run.at(-1).modified,false);
    assert.ok(run.slice(0,-2).every(f=>f.savedState==='before'));
  }
  assert.deepEqual(savedFiles[regular.at(-1).savedState],[['Plan',true]]);
  assert.deepEqual(savedFiles[frames.at(-1).savedState],[['Plan',false],['Plan2',true]]);
  const click = frames.find(f => f.mouse);
  assert.deepEqual([click.target, click.tool, click.mouse], ['tool', 'Save As', 'left']);
  assert.ok(frames.every(f => !/ctrl\+s/i.test([f.title, f.detail, f.keys].join(' '))));
  const dialog = frames.filter(f => f.saveDialog);
  assert.deepEqual(dialog.map(f => f.saveDialog), ['desktop', 'name', 'select', 'type', 'confirm']);
  for (const f of dialog) {
    const svg = saveDrawingDiagram(f.saveDialog, f.filename);
    assert.match(svg, /Save Drawing As/);
    assert.ok(svg.includes(f.filename));
    assert.equal(svg.match(/class="chosen"/g)?.length, 1);
    assert.doesNotMatch(svg, /<image\b|undefined|NaN/);
  }
  assert.equal(frames.at(-1).documentName, dialog.at(-1).filename);
});

test('New keeps the template picker visible when the Open menu expands', () => {
  for (const stage of ['arrow', 'metric']) {
    const svg = newDrawingDiagram(stage);
    assert.match(svg, /Select template/);
    assert.match(svg, /acadiso/);
    assert.equal(svg.includes('Open with no Template - Metric'), stage === 'metric');
    assert.equal(svg.match(/class="chosen"/g)?.length, 1);
    assert.doesNotMatch(svg, /<image\b|undefined|NaN/);
  }
});

import {workshopPicture} from '../assets/apartment-sim/workshop-art.mjs';
test('lesson 4 uses the shared AutoCAD ribbon, model space and real click targets', () => {
  const html=readFileSync('content/technical-drawing/lesson-04.html','utf8');
  for(const page of commands.filter(c=>c.group==='workshop')){
    assert.ok(html.includes('?command='+page.id+'&amp;'),page.id);
    assert.ok(html.includes('href="#/autocad/'+page.id+'"'),page.id);
    for(const frame of recording(page.id).frames){
      assert.ok(!frame.practice);
      const svg=workshopPicture(frame);
      if(frame.workshop.overlay?.kind!=='full'){
        assert.match(svg,/Autodesk AutoCAD 2021/);
        assert.match(svg,/Layout1/);
        assert.match(svg,/2D Wireframe/);
      }
      assert.match(svg,/^<svg /);
      assert.doesNotMatch(svg,/undefined|NaN|<image\b|<script\b/);
      if(frame.mouse){
        const target=frame.target==='tool'?/data-aim="tool"/g:/data-ws-target=/g;
        assert.equal((svg.match(target)||[]).length,1,page.id+' '+frame.title);
      }
    }
  }
  assert.ok(html.indexOf('id="in-class"')<html.indexOf('id="homework"'));
  assert.match(html,/id="homework"[\s\S]*?<details[\s\S]*?command=board-home/);
});
test('Model plot, private PDF destination and paper printing stay separate and in order',()=>{
  const plot=recording('plot-model').frames, save=recording('plot-save').frames;
  assert.match(plot[2].workshop.overlay.body,/High Quality Print[\s\S]*DWG To PDF/);
  assert.match(plot[4].workshop.overlay.body,/ISO full bleed A4/);
  assert.match(plot[10].detail,/Center the plot/);
  assert.match(plot[11].detail,/Fit to paper/);
  assert.match(plot[13].detail,/monochrome.ctb/);
  assert.equal(plot[16].keys,'Esc');
  assert.match(save[5].workshop.overlay.body,/Privte \(Z:\)[\s\S]*Board-01/);
  assert.match(save[6].workshop.overlay.body,/Microsoft Edge/);
  assert.match(save.at(-1).workshop.overlay.body,/HP LaserJet/);
});
test('the two board exercises keep their own geometry and numbering',async()=>{
  const {board,numbers}=await import('../assets/apartment-sim/board-art.mjs');
  assert.deepEqual(numbers,[9,10,21,22,23,24,25,26,27,30,31,32,33,36,37,40,41,42]);
  const home=board('home'), classroom=board('class');
  assert.equal((home.match(/<circle [^>]*fill="currentColor"/g)||[]).length,6+7+6);
  assert.equal((home.match(/M-4 68H4L0 83Z/g)||[]).length,5);
  assert.match(home,/C380 441 364 441 364 452/);
  assert.equal((classroom.match(/>10A</g)||[]).length,9);
  assert.equal((classroom.match(/>16A</g)||[]).length,9);
  for(const kind of ['home','class'])for(let i=0;i<6;i++)
    assert.equal((board(kind,i).match(/#008853/g)||[]).length,1);
});

test('workshop follows context tabs, mouse actions, keys and Windows transitions',()=>{
  const steps=id=>recording(id).frames;
  assert.equal(commands.filter(c=>c.group==='workshop').length,17);
  assert.deepEqual(steps('polygon').slice(2,4).map(f=>f.keys),['3','Enter']);
  assert.equal(steps('edit-text')[0].mouse,'double-left');
  assert.match(steps('edit-text')[2].workshop.body,/data-ws-type="">21/);
  assert.equal(steps('hatch')[1].tab,'Hatch Creation');
  assert.equal(steps('hatch-objects')[2].tool,'Select Objects');
  assert.equal(steps('hatch-spacing')[3].tab,'Hatch Editor');
  assert.equal(steps('hatch-spacing')[3].spacing,'1000');
  assert.equal(steps('block-editor')[8].tool,'Close Block Editor');
  assert.deepEqual(steps('shared-drive').map(f=>f.workshop.overlay?.kind),['full','full','full','full',undefined]);
  assert.ok(steps('board-home').some(f=>f.typed==='5'&&f.prompt.includes('items')));
  assert.ok(steps('board-class').some(f=>f.typed==='18'&&f.prompt.includes('items')));
  assert.equal(steps('plot-model')[0].tool,'Print');
  assert.equal(steps('plot-model')[8].workshop.overlay,null);
  for(const page of commands.filter(c=>c.group==='workshop')){
    for(const f of steps(page.id)){
      const dialog=f.workshop.overlay;
      if(!dialog||!f.mouse)continue;
      const pin=dialog.body.match(/data-ws-target="" cx="([\d.]+)" cy="([\d.]+)"/);
      assert.ok(pin,page.id);
      const [x,y,w,h]=dialog.close;
      assert.ok(+pin[1]>=x&&+pin[1]<=x+w&&+pin[2]>=y&&+pin[2]<=y+h,page.id+' phone detail');
    }
  }
});

test('board exercises require each drawing input before committing geometry',()=>{
  for(const id of ['board-class','board-home']){
    const {frames,chapters}=recording(id);
    assert.ok(chapters.every((ch,i)=>ch.at>(chapters[i-1]?.at??-1)&&frames[ch.at].section===ch.name));
    let count=0,copies=0;
    for(const [i,f] of frames.entries()){
      const w=f.workshop,prev=frames[i-1];
      if(f.tool||!w.op)assert.equal(w.added.length,0,id+' '+i+' premature drawing');
      if(w.op==='circle'){
        assert.equal(frames[i-2].tool,'Circle');
        assert.match(prev.prompt,/center point/);
        assert.match(f.prompt,/radius/);
        assert.match(w.body,/data-rubber/);
        assert.equal(w.added.length,1);
      }
      if(w.op==='line'){
        assert.match(f.prompt,/next point/);
        assert.equal(w.added.length,1);
        assert.ok(w.origin.every(Number.isFinite));
      }
      if(w.op==='fill')assert.equal(prev.tool,'Pick Points');
      if(w.op==='copy'){
        copies++;
        assert.equal(prev.typed,'F');
        assert.match(f.prompt,/second point for array/);
        assert.ok(w.added.length>1);
        assert.equal(w.added.length%(Number(frames[i-2].typed)-1),0);
      }else assert.ok(w.added.length<=1,id+' '+i+' built multiple parts');
      if(w.op==='edit')assert.equal(w.count,count);
      else assert.equal(w.count,count+w.added.length);
      count=w.count;
      if(f.mouse&&f.target!=='tool'){
        const [,px,py]=w.body.match(/data-ws-target="" cx="([^"]+)" cy="([^"]+)"/);
        const [x,y,width,height]=w.view;
        assert.ok(+px>=x&&+px<=x+width&&+py>=y&&+py<=y+height,id+' offscreen click '+i);
      }
    }
    assert.equal(copies,id==='board-class'?1:4);
    const first=frames.findIndex(f=>f.tool==='Circle');
    assert.doesNotMatch(frames[first].workshop.body,/data-board-new/);
    assert.equal(frames[first+1].workshop.count,frames[first].workshop.count);
    assert.equal(frames[first+2].workshop.count,frames[first].workshop.count+1);
    const last=frames.at(-1).workshop.body;
    assert.doesNotMatch(last,/data-ws-target|data-ws-old|data-rubber/);
    for(const label of id==='board-class'?['401','42','מזגן מיני מרכזי']:['לוח הדירה','פס האפס','הארקת יסוד'])
      assert.ok(last.includes('>'+label+'</text>'),label);
  }
});

test('classroom files and examples retain the destinations and values visible in lesson four',()=>{
  const steps=id=>recording(id).frames;
  const template=steps('class-template');
  assert.match(template[1].workshop.overlay.body,/Network locations \(2\)[\s\S]*Shared \(Y:\)[\s\S]*Privte \(Z:\)/);
  assert.match(template[3].workshop.overlay.body,/טמפלט חשמל[\s\S]*DWG File/);
  assert.match(template[5].workshop.overlay.body,/Save Drawing As[\s\S]*Privte \(Z:\)[\s\S]*AutoCAD 2018 Drawing/);
  assert.match(steps('class-library')[3].workshop.overlay.body,/Cars[\s\S]*car003s/);
  assert.match(steps('class-library')[5].prompt,/insertion point/);
  assert.match(steps('class-label')[3].workshop.overlay.body,/Ck2[\s\S]*Height[\s\S]*13\.5/);
  const hatch=steps('class-hatch');
  assert.match(hatch[2].workshop.body,/mask="url\(#class-rect-cut\)"/);
  assert.match(hatch[4].workshop.body,/clip-path="url\(#class-hex\)"/);
});
