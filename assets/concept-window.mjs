// Native disclosures keep both diagrams readable on static pages without JS.
function interactive(body){
  const panels=[...body.querySelectorAll('.concept-panel')];
  if (panels.length<2) return;
  const controls=document.createElement('div');
  controls.className='concept-switch';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','בחירת מצב בשרטוט');
  panels[0].before(controls);
  const result=document.createElement('div');
  result.setAttribute('aria-live','polite');
  result.setAttribute('aria-atomic','true');
  panels[0].before(result);
  const buttons=panels.map((panel,i)=>{
    const button=document.createElement('button');
    button.type='button';
    const label=panel.querySelector('strong');
    const number=document.createElement('span');
    number.className='concept-number';
    number.setAttribute('aria-hidden','true');
    number.textContent=i+1;
    button.append(number,document.createTextNode(label.textContent));
    button.setAttribute('aria-label','שלב '+(i+1)+' מתוך '+panels.length+', '+label.textContent);
    label.hidden=true;
    controls.append(button);
    result.append(panel);
    button.onclick=()=>select(i);
    return button;
  });
  function select(active){
    panels.forEach((panel,i)=>{
      panel.hidden=i!==active;
      buttons[i].setAttribute('aria-pressed',String(active===i));
      panel.querySelector('.moving-arrow')?.remove();
      const line=panel.querySelector('.concept-flow');
      if(i===active && line && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        // Follow the very same path as the highlighted conductor. Static
        // arrows remain visible when animation is disabled or has ended.
        const ns='http://www.w3.org/2000/svg';
        const arrow=document.createElementNS(ns,'path');
        arrow.setAttribute('class','moving-arrow');
        arrow.setAttribute('d','M-9 -8L9 0L-9 8Z');
        arrow.setAttribute('fill','#982412');
        arrow.setAttribute('stroke','white');
        const motion=document.createElementNS(ns,'animateMotion');
        motion.setAttribute('path',line.getAttribute('d'));
        motion.setAttribute('rotate','auto');
        motion.setAttribute('dur','4.3s');
        motion.setAttribute('begin','indefinite');
        arrow.append(motion);
        line.ownerSVGElement.append(arrow);
        motion.addEventListener('endEvent',()=>arrow.remove(),{once:true});
        motion.beginElement();
      }
    });
  }
  select(0);
}
export function enableConceptWindows(host){
  if (!globalThis.HTMLDialogElement?.prototype.showModal) return;
  const helps=host.querySelectorAll('.bank-answer .concept-help:not([hidden])');
  if (!helps.length) return;
  const dialog=document.createElement('dialog');
  dialog.className='formula-window concept-window';
  dialog.dir='rtl';
  dialog.innerHTML='<div class="formula-bar"><strong></strong><button type="button" autofocus aria-label="סגירת ההסבר">×</button></div><div class="formula-scroll" tabindex="0"></div>';
  const scroll=dialog.querySelector('.formula-scroll');
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };
  host.append(dialog);
  for(const help of helps){
    const slot=help.previousElementSibling?.querySelector('.concept-slot');
    if(!slot)continue;
    const title=help.querySelector('summary').textContent;
    const button=document.createElement('button');
    button.type='button';
    button.className='concept-open';
    button.title=title;
    button.setAttribute('aria-label',title);
    button.setAttribute('aria-haspopup','dialog');
    button.innerHTML='<b aria-hidden="true">?</b>';
    slot.replaceWith(button);
    help.hidden=true;
    // Both entry points open the same explanation and restore their own position.
    const open=event=>{
      const trigger=event.currentTarget;
      const top=trigger.getBoundingClientRect().top;
      const body=help.querySelector('.concept-body').cloneNode(true);
      interactive(body);
      dialog.setAttribute('aria-label',title);
      dialog.querySelector('strong').textContent=title;
      scroll.replaceChildren(body);
      dialog.addEventListener('close',()=>{
        scroll.replaceChildren();
        if(!trigger.isConnected)return;
        trigger.focus({preventScroll:true});
        window.scrollBy({top:trigger.getBoundingClientRect().top-top,behavior:'instant'});
      },{once:true});
      dialog.showModal();
      scroll.scrollTop=0;
    };
    button.onclick=open;
    const term=help.querySelector('.concept-body').dataset.answerTerm;
    if(!term)continue;
    const matches=[...help.closest('.bank-answer').querySelectorAll('.worked-final bdi')]
      .filter(el=>el.textContent.trim()===term);
    if(matches.length===1){
      const shortcut=button.cloneNode(true);
      shortcut.onclick=open;
      matches[0].after(shortcut);
    }
  }
}
if(typeof document!=='undefined' && document.body?.classList.contains('seo-page')){
  enableConceptWindows(document.querySelector('main'));
}
