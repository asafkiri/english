import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../assets/neutral-intro.mjs',import.meta.url),'utf8');
async function settled(){for(let i=0;i<8;i++)await Promise.resolve();}
const dataName=name=>name.slice(5).replace(/-([a-z])/g,(_,letter)=>letter.toUpperCase());

// A small DOM adapter for the real player's event handlers. Electrical content
// and SVG rendering have their own tests; here the clock and learner actions
// are controlled so waiting never requires a wall-clock delay or a browser.
class Element {
  constructor(tag='div'){
    this.tagName=tag;this.style={};this.children=[];this.parentNode=null;this.attributes={};
    this.dataset={};this.listeners=new Map();this.disabled=false;this.open=false;
    this.hidden=false;this.scrollTop=0;this.offsetHeight=30;this._text='';
    this.classList={
      contains:name=>this.className.split(/\s+/).includes(name),
      toggle:(name,force)=>{
        const names=new Set(this.className.split(/\s+/).filter(Boolean));
        const add=force??!names.has(name);add?names.add(name):names.delete(name);
        this.className=[...names].join(' ');return add;
      },
      add:(...names)=>names.forEach(name=>this.classList.toggle(name,true)),
      remove:(...names)=>names.forEach(name=>this.classList.toggle(name,false))
    };
  }
  get className(){return this.attributes.class||'';}
  set className(value){this.attributes.class=value;}
  setAttribute(name,value){this.attributes[name]=String(value);if(name.startsWith('data-'))this.dataset[dataName(name)]=String(value);}
  getAttribute(name){return name.startsWith('data-')?this.dataset[dataName(name)]??null:this.attributes[name]??null;}
  removeAttribute(name){delete this.attributes[name];}
  get isConnected(){return !!this.parentNode;}
  get textContent(){return this._text+this.children.map(child=>child.textContent).join('');}
  set textContent(value){this.replaceChildren();this._text=String(value);}
  set innerHTML(html){
    this.replaceChildren();const stack=[this];
    for(const token of html.match(/<!--[\s\S]*?-->|<[^>]+>|[^<]+/g)||[]){
      if(token.startsWith('<!--'))continue;
      if(token.startsWith('</')){stack.pop();continue;}
      if(token.startsWith('<')){
        const [,tag,attrs]=token.match(/^<([\w-]+)([\s\S]*?)\/?\s*>$/);
        const child=new Element(tag);
        for(const [,name,double,single,bare] of attrs.matchAll(/([\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))child.setAttribute(name,double??single??bare??'');
        stack.at(-1).append(child);
        if(!['img','input','br','hr'].includes(tag)&&!token.endsWith('/>'))stack.push(child);
      }else stack.at(-1)._text+=token;
    }
  }
  append(...nodes){for(const node of nodes){node.remove();node.parentNode=this;this.children.push(node);}}
  prepend(node){node.remove();node.parentNode=this;this.children.unshift(node);}
  before(node){const parent=this.parentNode;node.remove();node.parentNode=parent;parent.children.splice(parent.children.indexOf(this),0,node);}
  remove(){if(this.parentNode){const siblings=this.parentNode.children;siblings.splice(siblings.indexOf(this),1);this.parentNode=null;}}
  replaceChildren(...nodes){for(const child of this.children)child.parentNode=null;this.children=[];this._text='';this.append(...nodes);}
  get lastElementChild(){return this.children.at(-1)||null;}
  matches(selector){
    const tag=selector.match(/^[\w-]+/)?.[0];if(tag&&tag!==this.tagName)return false;
    const id=selector.match(/#([\w-]+)/)?.[1];if(id&&this.getAttribute('id')!==id)return false;
    if([...selector.matchAll(/\.([\w-]+)/g)].some(([,name])=>!this.classList.contains(name)))return false;
    return [...selector.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)].every(([,name,value])=>value===undefined?this.getAttribute(name)!==null:this.getAttribute(name)===value);
  }
  querySelectorAll(selector){
    const selectors=selector.split(',').map(s=>s.trim().split(/\s+/));
    const nodes=this.children.flatMap(child=>[child,...child.querySelectorAll('*')]);
    return nodes.filter(node=>selectors.some(parts=>{
      if(parts.at(-1)!=='*'&&!node.matches(parts.at(-1)))return false;
      let ancestor=node.parentNode;
      for(let i=parts.length-2;i>=0;i--){while(ancestor&&!ancestor.matches(parts[i]))ancestor=ancestor.parentNode;if(!ancestor)return false;ancestor=ancestor.parentNode;}
      return true;
    }));
  }
  querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
  addEventListener(type,fn){if(!this.listeners.has(type))this.listeners.set(type,new Set());this.listeners.get(type).add(fn);}
  removeEventListener(type,fn){this.listeners.get(type)?.delete(fn);}
  dispatchEvent(event){for(const fn of this.listeners.get(event.type)||[])fn(event);}
  async click(){if(this.disabled)return;this.onclick?.({type:'click'});this.dispatchEvent({type:'click'});await settled();}
  async change(value){this.value=value;this.onchange?.({type:'change'});await settled();}
  showModal(){this.open=true;}
  close(){this.open=false;this.dispatchEvent({type:'close'});}
  cloneNode(deep){const copy=new Element(this.tagName);for(const [k,v] of Object.entries(this.attributes))copy.setAttribute(k,v);copy._text=this._text;if(deep)copy.append(...this.children.map(child=>child.cloneNode(true)));return copy;}
  getBoundingClientRect(){return {top:100,bottom:150};}
  getAnimations(){return [];}
  focus(){}
  scrollIntoView(){}
}

async function player(exam=false){
  const document=new Element(),window=new Element(),root=new Element();
  document.createElement=tag=>new Element(tag);document.hidden=false;
  document.head=new Element('head');
  const chapters=[
    {key:'1a',id:'question-1',letter:'א',number:1,title:'First part'},
    {key:'1b',id:'question-1',letter:'ב',number:1,title:'Second part'},
    {key:'2a',id:'question-2',letter:'א',number:2,title:'Next exercise'}
  ].map(chapter=>({...chapter,name:'Source question',goal:'Understand the circuit'}));
  const exercises=[{id:'question-1',name:'First exercise'},{id:'question-2',name:'Second exercise'}];
  const loads=new Map(),parts=new Map();
  for(const {id} of exercises){
    const host=new Element();host.setAttribute('data-exam-question',id);
    host.innerHTML='<section class="bank-original"><div class="bank-page"><img src="'+id+'.svg"></div>'+
      (id==='question-1'?'<div class="bank-page"><img src="continued.svg"></div>':'')+
      '</section><details class="bank-answer"><img src="answer.svg"></details>';
    const answer=host.querySelector('.bank-answer'),record={};
    for(const chapter of chapters.filter(c=>c.id===id)){
      const node=new Element('details'),value=new Element();value.textContent='The shared answer';answer.append(node);
      record[chapter.letter]={node,answer:value};
    }
    parts.set(host,record);root.append(host);loads.set(host,Promise.resolve());
  }
  const article=exam?root.querySelector('[data-exam-question="question-1"]'):root;
  const launch=new Element('button');launch.className='fault-launch';article.append(launch);
  let now=0,nextTimer=0;const timers=new Map();
  const context=vm.createContext({document,window,console,chapters,exercises,
    readParts:host=>parts.get(host),
    lessonRows:()=>({reference:'Source formula',rows:[1,2,3].map(n=>({label:'Step '+n,note:'Read at your own pace.',math:[]}))}),
    scanView:()=>'<svg></svg>',phasorView:()=>new Element('figure'),
    createNeutralScene:()=>new Element('figure'),updateNeutralScene(){},finishNeutralScene(){},
    matchMedia:()=>({matches:false}),
    setTimeout:(callback,delay=0)=>{const id=++nextTimer;timers.set(id,{callback,at:now+delay});return id;},
    clearTimeout:id=>timers.delete(id)
  });
  const questionSource=readFileSync(new URL('../assets/private-question.mjs',import.meta.url),'utf8');
  vm.runInContext(questionSource.replace(/^export /gm,''),context,{filename:'private-question.mjs'});
  vm.runInContext(source.replace(/^import .*;\n/gm,'').replace(/^export /gm,''),context,{filename:'neutral-intro.mjs'});
  launch.onclick=()=>exam?context.openNeutralQuestion(article,launch,formula=>formula):
    context.openNeutralIntro(root,launch,formula=>formula,loads);
  const get=selector=>root.querySelector('.nt-player')?.querySelector(selector);
  const state=()=>({part:get('select').value,step:get('progress').value,rows:get('.nt-rows').children.length});
  await launch.click();
  return {root,get,state,launch,head:document.head,
    async wait(ms=60*60*1000){
      const until=now+ms;
      for(let n=0;n<100;n++){
        const due=[...timers].filter(([,timer])=>timer.at<=until).sort((a,b)=>a[1].at-b[1].at)[0];
        if(!due){now=until;await settled();return;}
        const [id,timer]=due;now=timer.at;timers.delete(id);timer.callback();await settled();
      }
      assert.fail('The player continuously schedules work while the learner waits');
    }
  };
}

test('exam entry keeps the shared controls and finishes without continuing to another class exercise',async()=>{
  const h=await player(true);
  assert.equal(h.get('.fi-count').textContent,'שאלה 1 · סעיף א׳');
  assert.deepEqual(h.get('select').querySelectorAll('option').map(o=>o.getAttribute('value')),['1a','1b']);
  await h.wait();
  await h.get('.nt-check button').click();
  await h.wait();
  assert.deepEqual(h.state(),{part:'1a',step:1,rows:1});
  await h.get('[data-motion]').click();
  assert.equal(h.get('[data-motion]').getAttribute('aria-pressed'),'true');
  await h.get('select').change('1b');
  await h.get('.fi-next').click();
  await h.get('[data-answer]').click();
  await h.root.querySelector('[data-neutral-return]').click();
  await h.wait();
  assert.deepEqual(h.state(),{part:'1b',step:2,rows:2});
  await h.get('.fi-next').click();
  await h.wait();
  assert.equal(h.get('.fi-next').textContent,'לסיום השיעור');
  await h.get('.fi-next').click();
  assert.equal(h.root.querySelector('.nt-player'),null);
  await h.launch.click();
  assert.deepEqual(h.state(),{part:'1a',step:1,rows:1});
});

test('the private lesson waits indefinitely for Next, including an unanswered question',async()=>{
  const h=await player(),start=h.state();
  assert.deepEqual(start,{part:'1a',step:1,rows:1});
  await h.wait();assert.deepEqual(h.state(),start);
  assert.equal(h.get('[data-play]'),null,'no control can start automatic step progression');
  await h.get('.fi-next').click();
  assert.deepEqual(h.state(),{part:'1a',step:2,rows:2},'Next works without answering and advances exactly once');
  await h.wait();assert.deepEqual(h.state(),{part:'1a',step:2,rows:2});
});

for(const choice of [0,1])test('answer feedback stays visible without advancing: choice '+choice,async()=>{
  const h=await player();
  await h.get('.nt-check').querySelectorAll('button')[choice].click();
  assert.ok(h.get('.fi-note').textContent.length>0);
  await h.wait();assert.deepEqual(h.state(),{part:'1a',step:1,rows:1});
  await h.get('.fi-next').click();
  assert.deepEqual(h.state(),{part:'1a',step:2,rows:2});
  await h.get('[data-back]').click();await h.wait();
  assert.deepEqual(h.state(),{part:'1a',step:1,rows:1});
});

test('replay, chapter selection and entry into the next exercise never start a timer',async()=>{
  const h=await player();
  await h.get('.fi-next').click();await h.get('[data-replay]').click();await h.wait();
  assert.deepEqual(h.state(),{part:'1a',step:1,rows:1});
  await h.get('select').change('1b');await h.wait();
  assert.deepEqual(h.state(),{part:'1b',step:1,rows:1});
  await h.get('.fi-next').click();await h.get('.fi-next').click();await h.wait();
  assert.deepEqual(h.state(),{part:'1b',step:3,rows:3},'the last step waits for an explicit chapter change');
  await h.get('.fi-next').click();await h.wait();
  assert.deepEqual(h.state(),{part:'2a',step:1,rows:1});
});

test('returning from the shared answer or reopening preserves the step and waits',async()=>{
  const h=await player();await h.get('.fi-next').click();const before=h.state();
  await h.get('[data-answer]').click();
  assert.equal(h.root.querySelector('.nt-player'),null);
  assert.equal(h.root.querySelector('.bank-answer').open,true);
  await h.root.querySelector('[data-neutral-return]').click();await h.wait();
  assert.deepEqual(h.state(),before);
  await h.get('[data-close]').click();await h.launch.click();await h.wait();
  assert.deepEqual(h.state(),before);
});

test('the private question shows only original scans in order and leaves scroll, feedback and navigation intact', async()=>{
  const h=await player();
  const playerElement=h.root.querySelector('.nt-player');
  const popup=()=>h.root.querySelector('.fi-paper');
  const scans=()=>popup().querySelectorAll('img').map(img=>img.getAttribute('src'));
  await h.get('.nt-check button').click();
  await h.get('.fi-next').click();
  const before=h.state(), note=h.get('.fi-note').textContent;
  playerElement.scrollTop=330;
  await h.get('[data-page]').click();
  assert.equal(popup().open,true);
  assert.deepEqual(scans(),['question-1.svg','continued.svg']);
  assert.equal(popup().querySelector('details,.fi-note,.worked-part,a'),null);
  playerElement.scrollTop=0;
  await h.wait();
  await popup().querySelector('[data-close]').click();
  assert.equal(popup(),null);
  assert.equal(playerElement.open,true);
  assert.equal(playerElement.scrollTop,330);
  assert.deepEqual(h.state(),before);
  assert.equal(h.get('.fi-note').textContent,note);
  assert.equal(h.root.querySelector('.bank-answer').open,false);
  await h.get('select').change('2a');
  await h.get('[data-page]').click();
  assert.deepEqual(scans(),['question-2.svg']);
  await h.get('[data-close]').click();
  assert.equal(popup(),null);
});

test('Back and Next share the bottom row and move one step across section boundaries',async()=>{
  const h=await player(), nav=h.get('.nt-dock .fi-step-nav');
  const back=h.get('[data-back]'), next=h.get('.fi-next');
  assert.equal(nav.children.length,2);
  assert.equal(nav.children[0],back);
  assert.equal(nav.children[1],next);
  assert.equal(back.disabled,true);
  await next.click();
  assert.equal(back.disabled,false);
  await back.click();
  assert.equal(back.disabled,true);
  await h.get('select').change('1b');
  await back.click();
  assert.deepEqual(h.state(),{part:'1a',step:3,rows:3});
  await next.click();
  assert.deepEqual(h.state(),{part:'1b',step:1,rows:1});
});

test('the question button supplies its single-row layout even in a tab with the older three-column stylesheet',async()=>{
  const h=await player();
  assert.equal(h.get('.fi-top').children.length,3);
  assert.equal(h.get('.fi-top [data-back]'),null);
  const css=h.head.querySelector('style').textContent;
  assert.match(css,/\.fault-intro \.fi-top\s*\{[^}]*display:\s*flex;[^}]*flex-wrap:\s*nowrap/);
  assert.match(css,/\.fi-top \.fi-count\s*\{[^}]*white-space:\s*nowrap/);
  await h.get('[data-close]').click();
  await h.launch.click();
  assert.equal(h.head.querySelectorAll('style').length,1);
});
