/* Browser-local guest progress; authenticated learners get a separate, UID-scoped cache.
   Only the explicit study keys are synced. No tokens, emails, or unrelated storage. */
(function (g) {
  'use strict';
  const STUDY = 'studySite.v1.';
  const CACHE = 'studySite.cloud.v1.';
  const INITIALIZED = 'studySite.cloud.initialized.v1.';
  const memory = new Map();
  let uid = null;
  let sequence = 0;
  const supported = k => k === 'autocad-learned' || k === STUDY + 'last'
    || /^studySite\.v1\.(read|quiz)\.[a-z][a-z0-9-]*\/[1-9]\d*$/.test(k)
    || /^studySite\.v1\.exam\.20\d{2}-(spring|summer)-(a|b)(-reform)?-[1-9]\d?$/.test(k);
  const accountKey = (id, key) => CACHE + id + '.' + encodeURIComponent(key);
  function raw(key) {
    if (memory.has(key)) return memory.get(key);
    try { return g.localStorage.getItem(key); } catch (_) { return null; }
  }
  function write(key, value) {
    try { g.localStorage.setItem(key, value); memory.delete(key); }
    catch (_) { memory.set(key, value); }
  }
  function remove(key) {
    try { g.localStorage.removeItem(key); memory.delete(key); }
    catch (_) { memory.set(key, null); }
  }
  function parse(value) { try { return JSON.parse(value); } catch (_) { return null; } }
  function emit(type, detail) {
    if (typeof g.dispatchEvent === 'function' && typeof g.CustomEvent === 'function') {
      g.dispatchEvent(new g.CustomEvent(type, {detail}));
    }
  }
  function keys() {
    const all = new Set(memory.keys());
    try {
      for (let i=0; i<g.localStorage.length; i++) all.add(g.localStorage.key(i));
    } catch (_) {}
    return [...all].filter(k => typeof k === 'string');
  }
  function record(id, key) {
    const r = parse(raw(accountKey(id,key)));
    return r && Object.hasOwn(r,'value') ? r : null;
  }
  function acceptable(value) {
    if (value === null || typeof value !== 'object') return false;
    try { return JSON.stringify(value).length <= 64000; } catch (_) { return false; }
  }
  function get(key) {
    return uid && supported(key) ? record(uid,key)?.value ?? null : parse(raw(key));
  }
  function set(key, value) {
    if (!supported(key) || !acceptable(value)) return false;
    if (JSON.stringify(get(key)) === JSON.stringify(value)) return true;
    if (uid) {
      const rev = Date.now().toString(36) + '-' + (++sequence).toString(36) + '-' + Math.random().toString(36).slice(2);
      write(accountKey(uid,key), JSON.stringify({value, rev, dirty:true}));
      emit('study-state-write', {uid,key});
    } else write(key, JSON.stringify(value));
    emit('study-state-change', {key});
    return true;
  }
  function activate(id) {
    const next = typeof id === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(id) ? id : null;
    const changed = next !== uid;
    uid = next;
    return changed;
  }
  function pending(id) {
    const prefix = CACHE + id + '.';
    return keys().filter(k => k.startsWith(prefix)).flatMap(k => {
      try {
        const key = decodeURIComponent(k.slice(prefix.length)), r = record(id,key);
        return supported(key) && r?.dirty ? [{key,...r}] : [];
      } catch (_) { return []; }
    });
  }
  function putRemote(id,key,value) {
    if (!supported(key) || !acceptable(value) || record(id,key)?.dirty) return false;
    const old = record(id,key)?.value;
    if (JSON.stringify(old) === JSON.stringify(value)) return false;
    write(accountKey(id,key), JSON.stringify({value,dirty:false}));
    if (uid === id) emit('study-state-change', {key,remote:true});
    return true;
  }
  function ack(id,key,rev,value) {
    if (record(id,key)?.rev !== rev) return;
    write(accountKey(id,key),JSON.stringify({value,dirty:false}));
    if (uid === id) emit('study-state-change',{key,remote:true});
  }
  function guestEntries() {
    return keys().filter(supported).flatMap(key => {
      const value = parse(raw(key)); return acceptable(value) ? [{key,value}] : [];
    });
  }
  function merge(key, guest, remote) {
    if (!remote) return guest;
    if (key === 'autocad-learned') {
      return [...new Set([...(Array.isArray(remote)?remote:[]),...(Array.isArray(guest)?guest:[])])];
    }
    if (key.startsWith(STUDY+'read.')) {
      return Number(guest.max) > Number(remote.max) ? guest : remote;
    }
    if (key.startsWith(STUDY+'quiz.')) {
      return String(guest.date||'') > String(remote.date||'') ? guest : remote;
    }
    if (key.startsWith(STUDY+'exam.')) {
      return {saved:remote.saved===true || guest.saved===true,solved:remote.solved===true || guest.solved===true};
    }
    return remote; // An existing account's last reading location takes precedence.
  }
  // Empty or cleared marks are not earlier learning progress.
  function priorProgress() {
    return guestEntries().filter(({key,value}) => {
      if (key === 'autocad-learned') return Array.isArray(value) && value.length>0;
      if (key.startsWith(STUDY+'exam.')) return value.saved===true || value.solved===true;
      if (key.startsWith(STUDY+'read.')) return Number(value.max)>0;
      if (key.startsWith(STUDY+'quiz.')) return Number(value.total)>0;
      return key===STUDY+'last' && typeof value.key==='string';
    });
  }
  // Called only when Google creates a permanent account, never on an existing sign-in.
  // Queue its starting progress in the UID cache before returning to the lesson.
  function initializeAccount() {
    if (!uid || raw(INITIALIZED+uid)) return 0;
    const id=uid, earlier=priorProgress();
    let count=0;
    for (const {key,value} of earlier) {
      const current=get(key), merged=merge(key,value,current);
      if (JSON.stringify(merged)!==JSON.stringify(current)) { set(key,merged); count++; }
    }
    write(INITIALIZED+id,'1');
    for (const {key,value} of earlier) {
      // Retire the device copy only after its account copy is durable locally.
      // Leave the source intact if browser storage is full or unavailable.
      if (!memory.has(accountKey(id,key)) && JSON.stringify(parse(raw(key)))===JSON.stringify(value)) remove(key);
    }
    return count;
  }
  g.studyState = {supports:supported,get,set,activate,active:()=>uid,pending,record,putRemote,ack,guestEntries,priorProgress,initializeAccount,merge};
})(globalThis);
