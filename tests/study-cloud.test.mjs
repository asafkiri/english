import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {accountView} from '../assets/study-cloud.mjs';
import {examPage,questionId} from '../assets/exams.mjs';
const source=readFileSync(new URL('../assets/study-state.js',import.meta.url),'utf8');
function setup(){
  const storage=new Map();
  const context=vm.createContext({localStorage:{
    get length(){return storage.size;},key(i){return [...storage.keys()][i];},
    getItem(k){return storage.get(k)??null;},setItem(k,v){storage.set(k,v);}
  }});
  vm.runInContext(source,context);
  return context.studyState;
}
const clone=v=>JSON.parse(JSON.stringify(v));
test('guest and two accounts stay separate, with explicit import only',()=>{
  const s=setup(),k='studySite.v1.exam.2026-spring-a-1';
  s.set(k,{saved:true,solved:false});
  s.activate('one');assert.equal(s.get(k),null);
  assert.equal(s.importGuest(),1);assert.equal(s.get(k).saved,true);
  s.activate('two');assert.equal(s.get(k),null);
  s.set(k,{saved:false,solved:true});
  s.activate(null);assert.deepEqual(clone(s.get(k)),{saved:true,solved:false});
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

test('no redundant import prompt for blank marks or progress that was already saved',()=>{
  const s=setup(),q='studySite.v1.exam.2026-spring-a-1',r='studySite.v1.read.power-systems/1';
  s.set(q,{saved:false,solved:false});
  s.set('autocad-learned',[]);
  assert.equal(s.priorProgress().length,0);
  s.set(r,{max:2,total:6});
  assert.equal(s.priorProgress().length,1);
  s.activate('one');
  assert.equal(s.guestChanges().length,1);
  assert.equal(s.importGuest(),1);
  assert.equal(s.guestChanges().length,0);
  assert.equal(s.importGuest(),0);
});
test('account view finishes sign-in when there is nothing to save, otherwise asks once',()=>{
  const defaults={registered:true,step:'signed-in',ready:true,hasPrior:false,hasChanges:false,open:true};
  assert.equal(accountView(defaults),'finish');
  assert.equal(accountView({...defaults,hasPrior:true,hasChanges:true}),'keep');
  assert.equal(accountView({...defaults,hasPrior:true,ready:false}),'keep');
  assert.equal(accountView({...defaults,hasPrior:true,hasChanges:false,step:'keep'}),'finish');
  assert.equal(accountView({...defaults,hasPrior:true,hasChanges:true,step:'account'}),'connected');
  assert.equal(accountView({...defaults,step:'keep',open:false}),'connected');
  assert.equal(accountView({...defaults,registered:false}),'intro');
});
test('account markup uses clear actions, keeps disconnect separate and matches the cloud module version',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const exams=readFileSync(new URL('../assets/exams.mjs',import.meta.url),'utf8');
  const dialog=html.split('<dialog class="cloud-dialog"')[1].split('</dialog>')[0];
  assert.doesNotMatch(dialog,/אורח|ייבוא/);
  assert.match(dialog,/data-cloud-save[^>]*>כן, לשמור ולהמשיך ללימודים/);
  assert.match(dialog,/data-cloud-return[^>]*>חזרה ללימודים/);
  assert.match(dialog,/class="cloud-account-bottom"><button[^>]*data-cloud-logout/);
  assert.ok(html.includes('study-cloud.mjs?v=cloud2')&&exams.includes('study-cloud.mjs?v=cloud2'));
});
