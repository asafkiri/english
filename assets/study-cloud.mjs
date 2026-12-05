/* Firebase is optional: a blocked SDK or network never blocks the study material. */
const sdkBase = 'https://www.gstatic.com/firebasejs/13.4.0/';
const config = {
  apiKey: "AIzaSyDXQ7wc5Rn9iIoacVCg9tJmJNqwlzDFZs8",
  authDomain: "limudim-3dd56.firebaseapp.com",
  projectId: "limudim-3dd56",
  storageBucket: "limudim-3dd56.firebasestorage.app",
  messagingSenderId: "888525708726",
  appId: "1:888525708726:web:5f9c34cf1e55d4bd2cf517"
};
let api, boot, user=null, stopSync, syncReady=false, syncFailed=false;
let authBusy=false, guestSignIn, voteCleanup;
let syncTimer;
const writing=new Set();
const state=()=>globalThis.studyState;
const notify=type=>window.dispatchEvent(new Event(type));
function start() {
  if (!boot) boot=Promise.all([
    import(sdkBase+'firebase-app.js'), import(sdkBase+'firebase-auth.js'), import(sdkBase+'firebase-firestore.js')
  ]).then(async ([appSdk,authSdk,dbSdk])=>{
    const app=appSdk.initializeApp(config,'study-site');
    const auth=authSdk.getAuth(app), db=dbSdk.getFirestore(app);
    api={...authSdk,...dbSdk,auth,db};
    await auth.authStateReady();
    authSdk.onAuthStateChanged(auth,applyAuth);
    applyAuth(auth.currentUser);
    return api;
  }).catch(error=>{boot=null;throw error;});
  return boot;
}
function applyAuth(next) {
  const old=user;
  user=next;
  const id=next&&!next.isAnonymous?next.uid:null;
  const changed=state().activate(id);
  if (changed) {
    stopSync?.(); stopSync=null; syncReady=false; syncFailed=false;
    if (id) watchState(id);
    notify('study-account-change');
  }
  if (old?.uid!==next?.uid || old?.isAnonymous!==next?.isAnonymous) notify('study-auth-change');
  renderAccount();
}
function watchState(id) {
  const a=api;
  stopSync=a.onSnapshot(a.collection(a.db,'users',id,'state'),{includeMetadataChanges:true},snap=>{
    if(state().active()!==id)return;
    for(const change of snap.docChanges()){
      if(change.type==='removed'||change.doc.metadata.hasPendingWrites)continue;
      try{
        const key=decodeURIComponent(change.doc.id);
        state().putRemote(id,key,change.doc.data().value?.data);
      }catch(_){}
    }
    if(!snap.metadata.fromCache){
      const first=!syncReady;
      syncReady=true; syncFailed=false; scheduleSync();
      if(first)notify('study-account-change');
    }
    renderAccount();
  },()=>{
    if(state().active()===id){syncFailed=true;syncReady=false;renderAccount();}
  });
}
function scheduleSync(){
  clearTimeout(syncTimer);
  syncTimer=setTimeout(flush,550);
}
function flush(){
  const id=state()?.active();
  if(!id||!api||!syncReady||api.auth.currentUser?.uid!==id)return;
  for(const item of state().pending(id)){
    const token=id+'|'+item.key;
    if(writing.has(token))continue;
    writing.add(token);
    const a=api;
    const ref=a.doc(a.db,'users',id,'state',encodeURIComponent(item.key));
    const payload=value=>({value:{data:value},updatedAt:a.serverTimestamp()});
    // Reading progress is monotone: a slower device may not lower the furthest chapter.
    const operation=item.key.startsWith('studySite.v1.read.')
      ? a.runTransaction(a.db,async tx=>{
        const existing=await tx.get(ref);
        const remote=existing.data()?.value?.data;
        const value=state().merge(item.key,item.value,remote);
        tx.set(ref,payload(value));return value;
      })
      : a.setDoc(ref,payload(item.value)).then(()=>item.value);
    operation.then(value=>{
      state().ack(id,item.key,item.rev,value);
      if(state().active()===id)syncFailed=false;
    }).catch(()=>{
      if(state().active()===id)syncFailed=true;
    }).finally(()=>{
      writing.delete(token);
      if(state().active()===id){
        renderAccount();
        if(!syncFailed && state().record(id,item.key)?.dirty)scheduleSync();
      }
    });
  }
  renderAccount();
}
function retrySync(){
  const id=state().active();
  if(!id)return;
  if(!syncReady){stopSync?.();watchState(id);}
  else{syncFailed=false;flush();}
}
let dialog, accountButton, accountStep='account', loginExtra='', noticeTimer, transferNoticeUid=null;
// Keep this decision independent from rendering, so login/transfer/skip can be tested without Firebase.
export function accountView({registered, step, ready, hasPrior, hasChanges, open}){
  if(!registered)return 'intro';
  if(step==='keep'&&open){
    if(ready&&!hasChanges)return 'finish';
    return 'keep';
  }
  if(step==='signed-in'&&open){
    return (ready?hasChanges:hasPrior)?'keep':'finish';
  }
  return 'connected';
}
function setAccountMessage(message){
  if(dialog)dialog.querySelector('[data-cloud-message]').textContent=message;
}
function showAccountNotice(message){
  const el=document.getElementById('study-cloud-notice');
  if(!el)return;
  clearTimeout(noticeTimer);el.textContent=message;el.hidden=false;
  noticeTimer=setTimeout(()=>{el.hidden=true;},6500);
}
function finishAccount(message=''){
  const extra=loginExtra;
  loginExtra='';accountStep='account';
  if(dialog?.open)dialog.close();
  if(message||extra)showAccountNotice([message,extra].filter(Boolean).join(' '));
}
function updateTransferNotice(){
  if(!transferNoticeUid)return;
  const id=transferNoticeUid;
  if(state().active()!==id){transferNoticeUid=null;return;}
  if(syncFailed){
    transferNoticeUid=null;
    showAccountNotice('ההתקדמות נשמרה במכשיר. השמירה בחשבון טרם הושלמה.');
  }else if(!state().pending(id).length){
    transferNoticeUid=null;
    showAccountNotice('ההתקדמות נשמרה בחשבון שלך.');
  }
}
function renderAccount(){
  if(!dialog||!accountButton)return;
  const registered=!!user&&!user.isAnonymous;
  accountButton.classList.toggle('cloud-connected',registered);
  accountButton.title=registered?'החשבון האישי שלי':'אזור אישי — התחברות לבחירה';
  const id=state()?.active();
  const pending=id?state().pending(id).length:0;
  updateTransferNotice();
  if(!dialog.open)return;
  const hasPrior=!!state()?.priorProgress().length;
  const hasChanges=!!id&&syncReady&&state().guestChanges().length>0;
  const view=accountView({registered,step:accountStep,ready:syncReady,hasPrior,hasChanges,open:dialog.open});
  if(view==='finish'){
    finishAccount('התחברת בהצלחה. אפשר להמשיך ללמוד.');
    return;
  }
  if(view==='keep')accountStep='keep';
  dialog.querySelector('[data-cloud-intro]').hidden=view!=='intro';
  dialog.querySelector('[data-cloud-connected]').hidden=view!=='connected';
  dialog.querySelector('[data-cloud-keep]').hidden=view!=='keep';
  dialog.querySelector('#study-account-title').textContent=view==='keep'?'התחברת בהצלחה':'האזור האישי שלי';
  const google=dialog.querySelector('[data-cloud-google]');
  google.disabled=!api||authBusy;
  google.textContent=authBusy?'מתחבר…':'התחברות עם Google';
  dialog.querySelector('[data-cloud-logout]').disabled=authBusy;
  const transfer=dialog.querySelector('[data-cloud-transfer]');
  transfer.hidden=!(syncReady?hasChanges:hasPrior);transfer.disabled=authBusy;
  const retry=dialog.querySelector('[data-cloud-retry]');
  retry.hidden=!registered||!syncFailed;retry.disabled=authBusy;
  dialog.querySelector('[data-cloud-save]').disabled=authBusy||!syncReady;
  dialog.querySelector('[data-cloud-user]').textContent=registered?(user.displayName||'חשבון Google'):'';
  dialog.querySelector('[data-cloud-status]').textContent=syncFailed?'השמירה בחשבון טרם הושלמה. אפשר לנסות שוב.'
    : !syncReady?'טוען את ההתקדמות מהחשבון…'
    : pending?'שומר את ההתקדמות בחשבון…':'ההתקדמות נשמרת בחשבון שלך.';
  dialog.querySelector('[data-cloud-keep-status]').textContent=syncReady?''
    : syncFailed?'לא ניתן לשמור כרגע. אפשר לחזור ללימודים ולשמור מאוחר יותר מהאזור האישי.'
    :'בודק את ההתקדמות שכבר שמורה בחשבון…';
}
function setupAccount(){
  accountButton=document.getElementById('study-account-btn');
  dialog=document.getElementById('study-account-dialog');
  if(!accountButton||!dialog)return;
  accountButton.addEventListener('click',()=>{
    setAccountMessage('');accountStep='account';loginExtra='';
    if(!dialog.open)dialog.showModal();renderAccount();
    start().then(renderAccount).catch(()=>setAccountMessage('לא ניתן להתחבר כרגע. אפשר להמשיך ללמוד בלי חשבון.'));
  });
  const close=()=>finishAccount();
  for(const selector of ['[data-cloud-close]','[data-cloud-continue]','[data-cloud-return]','[data-cloud-personal-link]']){
    dialog.querySelector(selector).addEventListener('click',close);
  }
  dialog.addEventListener('close',()=>{if(!dialog.open){accountStep='account';loginExtra='';}});
  dialog.querySelector('[data-cloud-google]').addEventListener('click',async()=>{
    if(!api||authBusy)return;
    authBusy=true;renderAccount();setAccountMessage('');
    const a=api, provider=new a.GoogleAuthProvider();
    const old=a.auth.currentUser;
    try{
      let result;
      if(old?.isAnonymous){
        try{result=await a.linkWithPopup(old,provider);}
        catch(error){
          const credential=a.GoogleAuthProvider.credentialFromError(error);
          if(error.code!=='auth/credential-already-in-use'||!credential)throw error;
          result=await a.signInWithCredential(a.auth,credential);
          loginExtra='המלצות שניתנו לפני ההתחברות נשארות נפרדות.';
        }
      }else result=await a.signInWithPopup(a.auth,provider);
      applyAuth(result.user);
      if(dialog.open){accountStep='signed-in';}
      else finishAccount('התחברת בהצלחה.');
    }catch(error){
      setAccountMessage(error.code==='auth/popup-blocked'
        ? 'הדפדפן חסם את חלון ההתחברות. אפשר לפתוח את האתר ב-Safari או Chrome ולנסות שוב.'
        : error.code==='auth/popup-closed-by-user'?'חלון ההתחברות נסגר. אפשר לנסות שוב.'
        :'ההתחברות לא הושלמה. אפשר להמשיך ללמוד ללא חשבון ולנסות שוב.');
    }finally{authBusy=false;renderAccount();}
  });
  dialog.querySelector('[data-cloud-logout]').addEventListener('click',async()=>{
    if(authBusy||!api||!state().active())return;
    const pending=state().pending(state().active()).length;
    if(!confirm(pending?'יש שינויים שטרם נשמרו בחשבון. הם יישארו במכשיר ויישלחו בפעם הבאה שתתחבר לאותו חשבון. להתנתק?':'להתנתק מהחשבון? ההתקדמות שכבר נשמרה תישאר בחשבון שלך.'))return;
    authBusy=true;renderAccount();
    try{await api.signOut(api.auth);applyAuth(null);finishAccount('התנתקת מהחשבון. אפשר להמשיך ללמוד.');}
    catch(_){setAccountMessage('לא הצלחנו להתנתק. נסו שוב.');}
    finally{authBusy=false;renderAccount();}
  });
  dialog.querySelector('[data-cloud-transfer]').addEventListener('click',()=>{
    if(!state().active()||authBusy)return;
    setAccountMessage('');accountStep='keep';renderAccount();
    if(!syncReady)retrySync();
  });
  dialog.querySelector('[data-cloud-save]').addEventListener('click',()=>{
    if(!state().active()||!syncReady||authBusy||accountStep!=='keep')return;
    accountStep='account'; // local write events must not restart or close the keep step mid-import
    const count=state().importGuest();
    transferNoticeUid=count?state().active():null;
    finishAccount(count?'ההתקדמות נוספה. שומר אותה בחשבון…':'ההתקדמות כבר שמורה בחשבון שלך.');
    if(count){notify('study-account-change');scheduleSync();}
  });
  dialog.querySelector('[data-cloud-skip]').addEventListener('click',()=>finishAccount('החשבון מחובר. אפשר להמשיך ללמוד.'));
  dialog.querySelector('[data-cloud-retry]').addEventListener('click',retrySync);
  renderAccount();
  // Restore an existing session asynchronously; never open a modal automatically on reload.
  start().then(renderAccount).catch(()=>{});
  window.addEventListener('study-state-write',()=>{scheduleSync();renderAccount();});
  window.addEventListener('online',retrySync);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
}
async function ensureVoter(){
  const a=await start();
  if(a.auth.currentUser)return a.auth.currentUser;
  if(!guestSignIn)guestSignIn=a.signInAnonymously(a.auth).then(r=>r.user).finally(()=>{guestSignIn=null;});
  return guestSignIn;
}
export function mountVote(panel){
  voteCleanup?.();
  let closed=false,stopCount,pressed=false,busy=false,ready=false,count=null,epoch=0;
  const qid=panel.dataset.studyVote;
  const button=panel.querySelector('[data-vote-button]');
  const amount=panel.querySelector('[data-vote-count]');
  const status=panel.querySelector('[data-vote-status]');
  const render=()=>{
    if(closed||!panel.isConnected)return;
    button.disabled=!ready||busy;
    button.setAttribute('aria-pressed',String(pressed));
    button.textContent=busy?'שומר המלצה…':pressed?'המלצתי — ביטול':'ממליץ על התרגיל';
    amount.textContent=count===null?'מספר ההמלצות אינו זמין':count===1?'תלמיד אחד ממליץ על התרגיל':count+' תלמידים ממליצים על התרגיל';
  };
  async function ownVote(){
    const stamp=++epoch;
    ready=false;pressed=false;render();
    try{
      const a=await start();
      const id=a.auth.currentUser?.uid;
      const found=id?await a.getDoc(a.doc(a.db,'recommendations',qid,'votes',id)):null;
      if(closed||stamp!==epoch)return;
      pressed=!!found?.exists();ready=true;status.textContent='';
    }catch(_){if(!closed&&stamp===epoch)status.textContent='לא ניתן לבדוק את ההמלצה כרגע. נסו לרענן.';}
    render();
  }
  function cleanup(){
    if(closed)return;
    closed=true;stopCount?.();
    window.removeEventListener('hashchange',cleanup);
    window.removeEventListener('study-auth-change',ownVote);
    observer.disconnect();
  }
  const observer=new MutationObserver(()=>{if(!panel.isConnected)cleanup();});
  observer.observe(document.getElementById('app'),{childList:true});
  voteCleanup=cleanup;
  window.addEventListener('hashchange',cleanup);
  window.addEventListener('study-auth-change',ownVote);
  button.addEventListener('click',async()=>{
    if(busy||!ready)return;
    const desired=!pressed;
    busy=true;status.textContent='';render();
    try{
      const voter=await ensureVoter(),a=api;
      const ref=a.doc(a.db,'recommendations',qid),vote=a.doc(ref,'votes',voter.uid);
      const result=await a.runTransaction(a.db,async tx=>{
        const [total,mine]=await Promise.all([tx.get(ref),tx.get(vote)]);
        const n=total.exists()?total.data().count:0;
        if(!Number.isInteger(n)||n<0)throw Error('Invalid counter');
        if(mine.exists()===desired)return {count:n,pressed:desired};
        const next=n+(desired?1:-1);
        if(next<0)throw Error('Invalid vote');
        tx.set(ref,{count:next});
        if(desired)tx.set(vote,{createdAt:a.serverTimestamp()});
        else tx.delete(vote);
        return {count:next,pressed:desired};
      });
      if(!closed && a.auth.currentUser?.uid===voter.uid){
        epoch++;pressed=result.pressed;count=result.count;ready=true;
        status.textContent=pressed?'ההמלצה נשמרה. תודה!':'ההמלצה בוטלה.';
      }
    }catch(_){if(!closed)status.textContent='השמירה נכשלה. נסו שוב כשיש חיבור לאינטרנט.';}
    finally{busy=false;render();}
  });
  start().then(a=>{
    if(closed)return;
    stopCount=a.onSnapshot(a.doc(a.db,'recommendations',qid),snap=>{
      if(!closed){const n=snap.exists()?snap.data().count:(snap.metadata.fromCache?null:0);count=Number.isInteger(n)&&n>=0?n:null;render();}
    },()=>{count=null;render();});
    return ownVote();
  }).catch(()=>{if(!closed){status.textContent='מערכת ההמלצות אינה זמינה כרגע.';render();}});
  render();
}
export async function mountRecommendations(section){
  const list=section.querySelector('ol'),status=section.querySelector('[data-recommend-status]');
  if(!list)return;
  try{
    const a=await start();
    const q=a.query(a.collection(a.db,'recommendations'),a.where('count','>',0),a.orderBy('count','desc'),a.limit(100));
    const snapshot=await a.getDocs(q);
    if(!section.isConnected)return;
    const rows=new Map([...list.children].map(row=>[row.dataset.bankQid,row]));
    const sorted=snapshot.docs.flatMap(d=>{
      const row=rows.get(d.id),n=d.data().count;
      return row&&Number.isInteger(n)&&n>0?[{row,n}]:[];
    });
    for(const row of rows.values())row.hidden=true;
    for(const {row,n} of sorted){
      row.hidden=false;
      const label=row.querySelector('[data-bank-count]');
      label.hidden=false;label.textContent=n===1?'המלצה אחת':n+' המלצות';
      list.append(row);
    }
    list.hidden=sorted.length===0;
    status.textContent=sorted.length?'השאלות מסודרות לפי מספר ההמלצות של הלומדים.':'עדיין אין המלצות על שאלות במאגר.';
  }catch(_){if(section.isConnected){list.hidden=true;status.textContent='לא ניתן לטעון המלצות כרגע. אפשר לנסות שוב ברענון הדף.';}}
}
if(typeof document!=='undefined')setupAccount();
