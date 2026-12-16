import {readFileSync} from 'node:fs';

export const read=name=>readFileSync(new URL('../../'+name,import.meta.url),'utf8');
export const id='2026-summer-a-3';
export const route='#/exams/2026/summer-a/3?lesson=1';
export const question=JSON.parse(read('content/exams/2026/summer-a.json')).find(q=>q.number===3);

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
  const calc=[...part.matchAll(/class="calc-conversion".*?<bdi>(.*?)<\/bdi>.*?<bdi>(.*?)<\/bdi>/g)]
    .map(m=>m.slice(1).map(s=>s.replace(/<[^>]*>/g,'')));
  const node={querySelectorAll:s=>s==='table tbody'?tables:[],
    querySelector:s=>s==='summary'?{textContent:part.match(/<summary>(.*?)<\/summary>/)[1]}:null};
  return [letter,{lines,node,calc}];
}));
