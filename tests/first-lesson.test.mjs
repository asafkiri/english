import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {firstLesson} from '../assets/apartment-sim/first-lesson.mjs';
const html=readFileSync(new URL('../content/technical-drawing/lesson-01.html',import.meta.url),'utf8');

for(const [id,count] of Object.entries({plus:12,zigzag:12,notch:12,polar:4})){
  test('Lesson 1 · '+id+' follows the printed route, committing exactly one edge per confirmation',()=>{
    const {frames,chapters,info}=firstLesson(id);
    const section=html.split('<section id="'+info.lesson+'"')[1].split('</section>')[0];
    const points=info.points;
    const edges=chapters.filter(c=>c.id.startsWith('edge-'));
    assert.equal(points.length,count+1);
    assert.deepEqual(points[0],points.at(-1));
    assert.equal(frames.filter(f=>f.mouse==='left').length,2);
    assert.equal(frames.find(f=>f.target==='tool').tool,'Line');
    assert.equal(frames.filter(f=>f.typed).length,count);
    const rows=section.match(/<tr>.*?<\/tr>/g).filter(row=>row.includes('?exercise='+id+'#edge-'));
    assert.equal(rows.length,count);
    for(let i=0;i<count;i++){
      const chapter=edges[i],end=chapters[chapters.indexOf(chapter)+1].at;
      const type=frames[end-2],confirm=frames[end-1];
      assert.equal(chapter.id,'edge-'+(i+1));
      assert.ok(rows[i].includes('?exercise='+id+'#'+chapter.id+'"'));
      assert.ok(rows[i].includes('>'+type.typed.replace('<','&lt;')+'</code>'));
      assert.equal(type.scene.length,i);
      assert.equal(type.dynamicText,type.typed);
      assert.deepEqual(type.guide.a,points[i]);
      assert.deepEqual(type.guide.b,points[i+1]);
      assert.equal(confirm.keys,'Enter');
      assert.equal(confirm.scene.length,i+1);
      assert.deepEqual(confirm.scene.slice(0,-1),type.scene);
      const edge=confirm.scene.at(-1);
      assert.deepEqual(confirm.recent,[edge.id]);
      assert.deepEqual([edge.a,edge.b],[points[i],points[i+1]]);
      const dx=edge.b[0]-edge.a[0],dy=edge.b[1]-edge.a[1];
      if(id==='plus')assert.equal(Math.abs(dx)+Math.abs(dy),20);
      else if(id==='polar')assert.ok(Math.abs(Math.hypot(dx,dy)-40)<1e-9);
      else assert.equal(type.typed,'@'+dx+','+dy);
    }
    assert.equal(frames.at(-1).prompt,'Command:');
    assert.equal(frames.at(-1).scene.length,count);
    // Compare all vertices against the dimensioned SVG, including Y inversion.
    const printed=[...section.matchAll(/<(?:polygon|polyline) class="cad(?:-2)?"[^>]* points="([^"]+)"/g)]
      .flatMap(m=>m[1].split(' ').map(p=>p.split(',').map(Number)));
    if(id==='notch')printed.splice(7,1); // The two paths share G.
    const scale=Math.hypot(printed[1][0]-printed[0][0],printed[1][1]-printed[0][1])/Math.hypot(...points[1]);
    points.slice(0,-1).forEach(([x,y],i)=>{
      assert.ok(Math.abs(printed[i][0]-printed[0][0]-scale*x)<.15);
      assert.ok(Math.abs(printed[i][1]-printed[0][1]+scale*y)<.15);
    });
  });
}
test('The recorded checkpoint ends at G. The second half is labelled as practice',()=>{
  const {frames,chapters,info}=firstLesson('notch');
  assert.deepEqual(info.points.slice(0,7),[[0,0],[60,0],[60,15],[80,35],[80,50],[60,50],[40,30]]);
  assert.deepEqual(frames.filter(f=>f.typed).slice(0,6).map(f=>f.typed),['@60,0','@0,15','@20,20','@0,15','@-20,0','@-20,-20']);
  assert.ok(frames.filter(f=>f.typed).every(f=>f.ortho));
  const pause=frames[chapters.find(c=>c.id==='pause-at-g').at];
  assert.equal(pause.scene.length,6);
  assert.deepEqual(pause.guide.a,info.points[6]);
  assert.ok(pause.guide.b[1]<pause.guide.a[1]);
  assert.ok(chapters.slice(8,-1).every(c=>c.name.includes('השלמה')));
  assert.equal(firstLesson('constructor'),null);
  assert.doesNotMatch(html,/yedionashdod|Video_739058|\.mp4/i);
});
