import {readFileSync} from 'node:fs';

export const read=name=>readFileSync(new URL('../../'+name,import.meta.url),'utf8');
export const id='2026-summer-a-2';
export const route='#/exams/2026/summer-a/2?lesson=1';
export const question=JSON.parse(read('content/exams/2026/summer-a.json')).find(q=>q.number===2);

// Same worked expressions and text cells exposed by readParts in the browser.
export const parts=Object.fromEntries(question.solution.split('class="worked-part">').slice(1).map(part=>{
  const letter=part.match(/<summary>(.)/)[1];
  const lines=[...part.matchAll(/<div class="tex-block">([^<]+)<\/div>/g)].map(m=>
    m[1].replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1').replaceAll('&lt;','<'));
  const tables=[...part.matchAll(/<tbody>(.*?)<\/tbody>/g)].map(m=>({
    rows:[...m[1].matchAll(/<tr>(.*?)<\/tr>/g)].map(tr=>({
      cells:[...tr[1].matchAll(/<td>(.*?)<\/td>/g)].map(td=>({textContent:td[1].replace(/<[^>]*>/g,'')}))
    }))
  }));
  const node={querySelectorAll:s=>s==='table tbody'?tables:[]};
  return [letter,{lines,node}];
}));
