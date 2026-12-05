import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const stateSource=readFileSync(new URL('../assets/study-state.js',import.meta.url),'utf8');
const cloudSource=readFileSync(new URL('../assets/study-cloud.mjs',import.meta.url),'utf8');
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const question='studySite.v1.exam.2026-spring-a-1';
const marked={saved:true,solved:true};
const clone=value=>JSON.parse(JSON.stringify(value));
async function settled(){for(let i=0;i<12;i++)await Promise.resolve();}

class Element {
  constructor(){this.listeners=new Map();this.hidden=false;this.disabled=false;this.open=false;this.textContent='';this.classList={toggle(){}};}
  addEventListener(type,callback){if(!this.listeners.has(type))this.listeners.set(type,[]);this.listeners.get(type).push(callback);}
  dispatchEvent(event){for(const callback of this.listeners.get(event.type)||[])callback(event);return true;}
  async click(){if(this.disabled)return;for(const callback of this.listeners.get('click')||[])await callback({type:'click'});await settled();}
  showModal(){this.open=true;}
  close(){this.open=false;this.dispatchEvent({type:'close'});}
}

// Execute the production modules with controlled SDK responses and an in-memory DOM.
// No network request, Google account or Firestore database is used by these tests.
async function browser({initialUser=null,isNewUser=false,linkCollision=false,storage=new Map(),uid='learner'}={}){
  const dialog=new Element(),button=new Element(),notice=new Element();
  notice.hidden=true;
  const controls=new Map([...html.matchAll(/data-cloud-[a-z-]+/g)].map(([name])=>['['+name+']',new Element()]));
  controls.set('#study-account-title',new Element());
  dialog.querySelector=selector=>controls.get(selector)||null;
  const window=new Element(),document=new Element();
  document.visibilityState='visible';
  document.getElementById=id=>({'study-account-dialog':dialog,'study-account-btn':button,'study-cloud-notice':notice}[id]||null);
  const timers=new Map(),authListeners=[],snapshots=[],writes=[];
  let nextTimer=0,initializations=0;
  const auth={currentUser:initialUser,authStateReady:async()=>{}};
  function authenticate(user){auth.currentUser=user;for(const callback of authListeners)callback(user);return user;}
  const sdk={
    app:{initializeApp:()=>({})},
    auth:{
      getAuth:()=>auth,
      onAuthStateChanged:(_,callback)=>{authListeners.push(callback);},
      GoogleAuthProvider:class {static credentialFromError(){return {providerId:'google.com'};}},
      getAdditionalUserInfo:result=>result.info,
      signInWithPopup:async()=>({user:authenticate({uid,isAnonymous:false,displayName:'Learner'}),info:{isNewUser}}),
      linkWithPopup:async user=>{
        if(linkCollision)throw {code:'auth/credential-already-in-use'};
        // The SDK may mutate the existing anonymous User before resolving the link.
        user.isAnonymous=false;user.displayName='Learner';
        return {user:authenticate(user),info:{isNewUser:false}};
      },
      signInWithCredential:async()=>({user:authenticate({uid,isAnonymous:false,displayName:'Learner'}),info:{isNewUser:false}}),
      signOut:async()=>{authenticate(null);}
    },
    firestore:{
      getFirestore:()=>({}),
      collection:(_, ...parts)=>({path:parts.join('/')}),
      doc:(_, ...parts)=>({path:parts.join('/')}),
      onSnapshot:(ref,options,next,error)=>{
        const listener={ref,next,error,stopped:false};snapshots.push(listener);
        return ()=>{listener.stopped=true;};
      },
      serverTimestamp:()=>({serverTimestamp:true}),
      setDoc:async(ref,payload)=>{writes.push({ref,payload});},
      runTransaction:async(_,callback)=>callback({
        get:async()=>({exists:()=>false,data:()=>undefined}),
        set:(ref,payload)=>{writes.push({ref,payload});}
      })
    }
  };
  class Event {constructor(type,options={}){this.type=type;this.detail=options.detail;}}
  const context=vm.createContext({window,document,Event,CustomEvent:Event,confirm:()=>true,
    dispatchEvent:event=>window.dispatchEvent(event),
    localStorage:{
      get length(){return storage.size;},key:i=>[...storage.keys()][i],
      getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)
    },
    setTimeout:(callback,delay)=>{const id=++nextTimer;timers.set(id,{callback,delay});return id;},
    clearTimeout:id=>timers.delete(id),__sdk:sdk
  });
  vm.runInContext(stateSource,context,{filename:'study-state.js'});
  const state=context.studyState,initialize=state.initializeAccount;
  state.initializeAccount=(...args)=>{initializations++;return initialize(...args);};
  const script=cloudSource.replace(/^export /gm,'').replace(/import\(sdkBase\+'firebase-(app|auth|firestore)\.js'\)/g,(_,name)=>'Promise.resolve(__sdk.'+name+')');
  vm.runInContext(script,context,{filename:'study-cloud.mjs'});
  await settled();
  function activeSnapshot(){return snapshots.findLast(listener=>!listener.stopped);}
  return {state,dialog,notice,controls,writes,storage,auth,
    initializations:()=>initializations,
    openAccount:()=>button.click(),
    async login(){await button.click();await controls.get('[data-cloud-google]').click();},
    async logout(){await button.click();await controls.get('[data-cloud-logout]').click();},
    retry:()=>window.dispatchEvent({type:'online'}),
    failSnapshot(){activeSnapshot().error({code:'unavailable'});},
    snapshot(entries=[]){activeSnapshot().next({metadata:{fromCache:false},docChanges:()=>entries.map(([key,value])=>({
      type:'added',doc:{id:encodeURIComponent(key),metadata:{hasPendingWrites:false},data:()=>({value:{data:value}})}
    }))});},
    async sync(){
      for(const [id,timer] of [...timers])if(timer.delay===550){timers.delete(id);timer.callback();}
      await settled();
    }
  };
}

test('new account moves progress and closes immediately while the first cloud response is delayed',async()=>{
  const h=await browser({isNewUser:true});h.state.set(question,marked);
  await h.login();
  assert.equal(h.dialog.open,false);
  assert.equal(h.state.active(),'learner');
  assert.equal(h.initializations(),1);
  assert.deepEqual(clone(h.state.get(question)),marked);
  assert.equal(h.state.pending('learner').length,1);
  assert.equal(h.storage.has(question),false);
  assert.equal(h.writes.length,0,'closing does not wait for a cloud write');
  assert.doesNotMatch(h.notice.textContent,/נשמרה בחשבון/,'pending progress is not announced as acknowledged');
  h.snapshot();await h.sync();
  assert.equal(h.writes.length,1);
  assert.equal(h.state.pending('learner').length,0);
  assert.equal(h.dialog.open,false);
  await h.openAccount();
  assert.equal(h.controls.get('[data-cloud-connected]').hidden,false);
  assert.equal(h.initializations(),1,'opening the account is not a transfer trigger');
});

test('existing account loads its own remote progress and never absorbs device progress',async()=>{
  const h=await browser();h.state.set(question,marked);
  await h.login();
  assert.equal(h.dialog.open,false);
  assert.equal(h.initializations(),0);
  assert.equal(h.state.get(question),null);
  h.snapshot([[question,{saved:false,solved:false}]]);await h.sync();
  assert.deepEqual(clone(h.state.get(question)),{saved:false,solved:false});
  assert.equal(h.state.pending('learner').length,0);
  assert.equal(h.writes.length,0,'an existing account is not overwritten by local guest flags');
});

test('anonymous account conversion initializes once even when the User object mutates during linking',async()=>{
  const anonymous={uid:'anonymous-voter',isAnonymous:true};
  const h=await browser({initialUser:anonymous});h.state.set(question,marked);
  await h.login();
  assert.equal(anonymous.isAnonymous,false);
  assert.equal(h.state.active(),'anonymous-voter');
  assert.equal(h.initializations(),1);
  assert.deepEqual(clone(h.state.get(question)),marked);
  assert.equal(h.dialog.open,false);
});

test('anonymous link collision signs into the existing account without adding guest progress',async()=>{
  const h=await browser({initialUser:{uid:'anonymous-voter',isAnonymous:true},linkCollision:true});
  h.state.set(question,marked);await h.login();
  assert.equal(h.state.active(),'learner');
  assert.equal(h.initializations(),0);
  assert.equal(h.state.get(question),null);
  assert.equal(h.dialog.open,false);
});

test('failed first cloud connection keeps account-owned progress for reload and retry without reinitializing',async()=>{
  const h=await browser({isNewUser:true});h.state.set(question,marked);await h.login();
  h.failSnapshot();h.retry();
  assert.equal(h.dialog.open,false);
  assert.equal(h.initializations(),1);
  const restored=await browser({initialUser:{uid:'learner',isAnonymous:false},storage:h.storage});
  assert.equal(restored.dialog.open,false);
  assert.equal(restored.initializations(),0);
  assert.deepEqual(clone(restored.state.get(question)),marked);
  restored.retry();restored.snapshot();await restored.sync();
  assert.equal(restored.initializations(),0);
  assert.equal(restored.writes.length,1);
  assert.equal(restored.state.pending('learner').length,0);
});

test('returning to an existing account after logout does not resurrect cleared flags',async()=>{
  const h=await browser({isNewUser:true});h.state.set(question,marked);await h.login();
  h.state.set(question,{saved:false,solved:false});
  h.snapshot();await h.sync();await h.logout();
  h.state.set(question,marked);
  const returning=await browser({storage:h.storage});await returning.login();
  assert.equal(returning.initializations(),0);
  assert.deepEqual(clone(returning.state.get(question)),{saved:false,solved:false});
  assert.equal(returning.dialog.open,false);
});

test('a new account without previous progress still closes immediately',async()=>{
  const h=await browser({isNewUser:true});await h.login();
  assert.equal(h.dialog.open,false);
  assert.equal(h.initializations(),1);
  assert.equal(h.state.pending('learner').length,0);
  assert.equal(h.writes.length,0);
});
