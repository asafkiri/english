// Continuations in the bank belong to the last complete expression.
// Never include a later result, even when playback starts with a seek.
export function workedStart(lines,index){
 const continuation=/^\s*(?:[=+]|\\(?:approx|simeq|cdot|q?quad|Rightarrow)(?![A-Za-z]))/;
 while(index>0&&continuation.test(lines[index]))index--;
 return index;
}

export function workedStep(lines,index,end=index,layout){
 const start=workedStart(lines,index);
 const selected=lines.slice(start,end+1).map((line,i)=>layout?.(line,start+i)??line);
 if(!selected.length)return '';
 if(selected.length===1&&!selected[0].includes('\\\\'))return selected[0];
 return '\\begin{gathered}'+selected.join('\\\\')+'\\end{gathered}';
}

// Reuse only derivations attached to these exact lines in the shared solution.
export function workedHelp(card,lines,lookup){
 const blocks=[...card.querySelectorAll('.worked-example .tex-block')]
  .filter(el=>!el.closest('.formula-proof,.concept-card,.formula-source,.number-source'));
 return source=>{
  if(!source)return;
  const indices=lookup? [lookup(source)] : /^\d+(:\d+)?$/.test(source)?source.split(':').map(Number):[lines.indexOf(source)];
  const [index,end=index]=indices;
  if(index<0||end>=blocks.length)return;
  for(let i=workedStart(lines,index);i<=end;i++){
   const line=blocks[i],proof=line.closest('.formula-row')?.querySelector('.formula-proof');
   if(proof)return {line,proof};
  }
 };
}
