import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {examPage,questionId} from '../assets/exams.mjs';
const source=readFileSync(new URL('../assets/study-state.js',import.meta.url),'utf8');
function setup(storage=new Map()){
  const context=vm.createContext({localStorage:{
    get length(){return storage.size;},key(i){return [...storage.keys()][i];},
    getItem(k){return storage.get(k)??null;},setItem(k,v){storage.set(k,v);},removeItem(k){storage.delete(k);}
  }});
  vm.runInContext(source,context);
  return context.studyState;
}
const clone=v=>JSON.parse(JSON.stringify(v));
test('initial account takes pre-login progress once, then guest and other accounts stay separate',()=>{
  const s=setup(),k='studySite.v1.exam.2026-spring-a-1';
  s.set(k,{saved:true,solved:false});
  s.activate('one');assert.equal(s.get(k),null);
  assert.equal(s.initializeAccount(),1);assert.equal(s.get(k).saved,true);
  assert.equal(s.pending('one').length,1);
  s.activate('two');assert.equal(s.get(k),null);
  assert.equal(s.initializeAccount(),0,'the consumed pre-login history cannot enter a second account');
  s.set(k,{saved:false,solved:true});
  s.activate(null);assert.equal(s.get(k),null);
  s.activate('one');assert.deepEqual(clone(s.get(k)),{saved:true,solved:false});
  s.activate('two');assert.deepEqual(clone(s.get(k)),{saved:false,solved:true});
});
test('state whitelist and pending writes protect newer local edits',()=>{
  const s=setup(),k='studySite.v1.read.power-systems/1';
  s.activate('one');assert.equal(s.set('password',{value:'not allowed'}),false);
  s.set(k,{max:1,total:6});
  const first=s.pending('one')[0];
  s.set(k,{max:2,total:6});
  assert.equal(s.putRemote('one',k,{max:0,total:6}),false);
  s.ack('one',k,first.rev,first.value);
  assert.equal(s.get(k).max,2);
  const latest=s.pending('one')[0];s.ack('one',k,latest.rev,latest.value);
  assert.equal(s.pending('one').length,0);
  assert.equal(s.putRemote('one',k,{max:4,total:6}),true);
  assert.equal(s.get(k).max,4);
  assert.equal(s.merge(k,{max:2},{max:5}).max,5);
});
test('question IDs are stable and reform papers are distinct',()=>{
  assert.equal(questionId({year:2025,id:'spring-b-reform'},{number:9}),'2025-spring-b-reform-9');
  assert.notEqual(questionId({year:2025,id:'spring-b-reform'},{number:9}),questionId({year:2025,id:'spring-b'},{number:9}));
});
test('community and personal routes preserve the existing question links',async()=>{
  const q={number:1,title:'Test',topic:'fault',also:[],page:2,prompt:'question',solution:'solution'};
  const catalog={topics:{fault:'fault'},papers:[{year:2026,id:'spring-a',name:'spring',source:'https://example.org/?examName=1'}]};
  globalThis.fetch=async path=>({ok:true,json:async()=>path.endsWith('catalog.json')?catalog:[q]});
  globalThis.studyState=setup();
  try{
    const page=await examPage(['2026','spring-a','1']);
    assert.match(page.html,/data-study-vote="2026-spring-a-1"/);
    assert.match(page.html,/data-study-flags="2026-spring-a-1"/);
    assert.match((await examPage(['recommended'])).html,/data-bank-qid="2026-spring-a-1"/);
    assert.doesNotMatch((await examPage(['personal'])).html,/data-bank-qid=/);
    studyState.set('studySite.v1.exam.2026-spring-a-1',{saved:true,solved:true});
    assert.match((await examPage(['personal'])).html,/href="#\/exams\/2026\/spring-a\/1"/);
    assert.doesNotMatch((await examPage(['personal','unsolved'])).html,/data-bank-qid=/);
  }finally{delete globalThis.studyState;}
});

test('only meaningful progress initializes the account, including its empty first session',()=>{
  const s=setup(),q='studySite.v1.exam.2026-spring-a-1',r='studySite.v1.read.power-systems/1';
  s.set(q,{saved:false,solved:false});
  s.set('autocad-learned',[]);
  s.activate('one');
  assert.equal(s.initializeAccount(),0);
  assert.equal(s.pending('one').length,0);
  s.activate(null);s.set(r,{max:2,total:6});
  s.activate('one');
  assert.equal(s.initializeAccount(),0,'an empty first session is still a completed initialization');
  assert.equal(s.get(r),null);
});
test('later guest progress cannot resurrect cleared account marks after logout or reload',()=>{
  const storage=new Map(),k='studySite.v1.exam.2026-spring-a-1';
  let s=setup(storage);
  s.set(k,{saved:true,solved:true});
  s.activate('one');s.initializeAccount();
  s.set(k,{saved:false,solved:false});
  s.activate(null);s.set(k,{saved:true,solved:true});
  s=setup(storage);s.activate('one');
  assert.equal(s.initializeAccount(),0);
  assert.deepEqual(clone(s.get(k)),{saved:false,solved:false});
  assert.equal(s.pending('one').length,1,'the account-owned write remains available for retry');
  s.activate(null);
  assert.deepEqual(clone(s.get(k)),{saved:true,solved:true},'later guest activity remains separate');
});
test('all supported initial progress survives in the account cache across a reload before sync',()=>{
  const storage=new Map();let s=setup(storage);
  const entries=[
    ['studySite.v1.read.power-systems/1',{max:3,total:6}],
    ['studySite.v1.quiz.power-systems/1',{correct:2,total:3,date:'2026-12-05'}],
    ['autocad-learned',['line','offset']],
    ['studySite.v1.last',{key:'power-systems/1',place:'lesson-top'}]
  ];
  for(const [key,value] of entries)s.set(key,value);
  s.activate('one');assert.equal(s.initializeAccount(),entries.length);
  s=setup(storage);s.activate('one');
  assert.equal(s.initializeAccount(),0);
  assert.equal(s.pending('one').length,entries.length);
  for(const [key,value] of entries)assert.deepEqual(clone(s.get(key)),value);
  s.activate(null);
  for(const [key] of entries)assert.equal(s.get(key),null);
});
test('account markup has no save, skip or import step and matches the loaded module versions',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const exams=readFileSync(new URL('../assets/exams.mjs',import.meta.url),'utf8');
  const dialog=html.split('<dialog class="cloud-dialog"')[1].split('</dialog>')[0];
  assert.doesNotMatch(dialog,/אורח|ייבוא|יבוא|data-cloud-(save|skip|transfer|keep)/);
  assert.match(dialog,/data-cloud-return[^>]*>חזרה ללימודים/);
  assert.match(dialog,/class="cloud-account-bottom"><button[^>]*data-cloud-logout/);
  assert.ok(html.includes('study-cloud.mjs?v=cloud3')&&exams.includes('study-cloud.mjs?v=cloud3'));
  assert.ok(html.includes('study-state.js?v=3'));
});
