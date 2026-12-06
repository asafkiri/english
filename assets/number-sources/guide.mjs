export const sheet = p => 'נוסחאון מה״ט, פברואר 2026, עמ׳ '+p;
export const load = 'תקנות העמסה והגנה על מוליכים וכבלים';
const words = s => s.split(' ').filter(Boolean);
export const key = n => n.includes('.') ? n.replace(/0+$/,'').replace(/\.$/,'') : n;
// Sources point to the printed scan at width 480. Both papers start Q1 on page 2.
// The question resolver can override aliases by part and context, or return null to skip.
export function buildGuide(number, describe, {r=false, threePhase=true}={}) {
  const cards = {}, aliases = new Map();
  function a(id,nums,label,source,why,lines='',links='',crop) {
    cards[id] = {label,source:source.length===1?'סעיף '+source+'׳':source,why,
      lines:lines?lines.split('|'):[],links:words(links),crop};
    for (const n of words(nums)) {
      if (aliases.has(key(n)) && aliases.get(key(n))!==id) throw Error('Ambiguous value '+n+' in Q'+number);
      aliases.set(key(n),id);
    }
  }
  const g = (id,nums,label,why,box,lines='') =>
    a(id,nums,label,'השאלה המקורית · עמ׳ '+(number+1),why,lines,'',box);
  if(threePhase) a('root','','√3',sheet(3),'במערכת מאוזנת שני מתחי מופע שווים בגודלם והזווית ביניהם היא 120 מעלות. גודל ההפרש ביניהם הוא שורש שלוש כפול מתח המופע. מכאן מגיע גם הגורם בנוסחת ההספק הכולל.','U = √3 × Uₚₕ|S = 3 × Uₚₕ × I = √3 × U × I');
  const special = describe({a,g,r});
  function resolve(n,p,{root=false,math=false,text='',before='',after='',cell=''}={}) {
    if(n==='3' && root && cards.root) return 'root';
    if(!math && (/(?:עמ׳|עמוד|טבלה|תקנה|סעיף|איור|שאלון)\s*$/.test(before) ||
      /[A-Za-z]$/.test(before) && !/[jC]$/.test(before) || /^:/.test(after) || /:$/.test(before))) return;
    const selected = special?.(n,p,text,before,after,math,cell);
    return selected===undefined ? aliases.get(key(n)) : selected;
  }
  return {cards,resolve};
}
