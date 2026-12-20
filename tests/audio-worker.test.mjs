import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../tools/audio/worker.mjs';
const url = 'https://media.example/audio/exams/q.'+'a'.repeat(64)+'.m4a';
const env = {AUDIO:{
  head:async()=>({size:10,httpEtag:'"etag"'}),
  get:async(k,{range})=>({body:range ? '0123456789'.slice(range.offset,range.offset+range.length) : '0123456789'})
}};
const load = (range,method='GET',path=url)=>worker.fetch(new Request(path,{method,headers:range?{Range:range}:{}}),env);
test('read-only audio origin supports iOS probes, seeks and metadata',async()=>{
  for(const [range,expected,content] of [['bytes=0-1','01','0-1'],['bytes=6-','6789','6-9'],['bytes=-2','89','8-9'],['bytes=8-100','89','8-9']]){
    const res=await load(range);
    assert.equal(res.status,206);
    assert.equal(res.headers.get('content-range'),'bytes '+content+'/10');
    assert.equal(res.headers.get('content-type'),'audio/mp4');
    assert.equal(await res.text(),expected);
  }
  assert.equal((await load('bytes=10-')).status,416);
  assert.equal((await load(null,'HEAD')).headers.get('content-length'),'10');
  assert.equal(await (await load()).text(),'0123456789');
  assert.equal((await load(null,'PUT')).status,405);
  assert.equal((await load(null,'GET',url+'/x')).status,404);
});
