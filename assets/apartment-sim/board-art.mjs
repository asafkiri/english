// Traced as geometry from the two independent course sheets. Each group is also a construction step.
const path=(d,w=2,attrs='')=>`<path d="${d}" stroke-width="${w}" ${attrs}/>`;
const circ=(x,y,r,fill='white')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const rect=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const label=(x,y,t,size=17,rot=0)=>`<text transform="translate(${x} ${y}) rotate(${rot})" text-anchor="middle" direction="${/[א-ת]/.test(t)?'rtl':'ltr'}" font-size="${size}" fill="currentColor" stroke="none">${t}</text>`;
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const shift=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
export const numbers=[9,10,21,22,23,24,25,26,27,30,31,32,33,36,37,40,41,42];
export const names=['גלאי עצמאי','תריס חשמלי',...Array(7).fill('מאור ומכשירים'),...Array(4).fill('ח״ק מטבח'),'ח״ק דוד מים חמים','ח״ק מכונת כביסה','מזגן מיני מרכזי','ח״ק חימום אמבטיה','ח״ק חימום אמבטיה'];
function breaker(n=1,trip=false){
  return path('M0 36L-9 3M-3 5l-25 7',1.6)+
    (trip?path('M-26 5l4 14',1.6):path('M-33 14l10 -5 1 4Z',1,'fill="currentColor"'))+
    times(n,i=>path('M-10 '+(12+i*4)+'l9 -2',1.35))+circ(0,0,3.6)+circ(0,36,3.6);
}
function classroom(step){
  const branch=i=>shift(76+i*36,418,path('M0 -26V-4M0 40V180',1.45)+breaker(i===16?3:1)+circ(0,194,14));
  return [
    path('M15 235H725V645H15Z',1.25,'stroke-dasharray="17 7 1 7"')+path('M76 392H697',4.3),
    branch(0),times(17,i=>branch(i+1)),
    numbers.map((n,i)=>shift(76+i*36,418,label(0,198,n,13)+label(13,54,i<9?'10A':'16A',12)+label(-4,116,names[i],13,-90)+(n===40?label(9,116,'3x16A',11,-90):''))).join(''),
    path('M390 148V249M390 293V319M390 363V392')+shift(390,253,breaker(3))+shift(390,323,breaker(4,true))+
    label(423,291,'3x25A',14)+label(417,351,'דגם A',12)+label(423,365,'4x40A',13)+label(423,379,'0.03A',13)+
    path('M390 212H463',1)+`<ellipse cx="390" cy="212" rx="5" ry="2.7"/>`+circ(477,212,13)+label(477,216,'401',12)+label(427,208,'5x10–40 Ø',12),
    path('M315 8H468V158H315Z',1.35,'stroke-dasharray="9 3 1 3"')+rect(366,18,48,44)+circ(390,40,20)+rect(380,92,20,56)+path('M390 62V104M390 138V148')+circ(390,104,3.6)+circ(390,138,3.6)+label(435,117,'קופסת',13)+label(435,132,'מהדקים',13)+label(591,263,'סכמה ללוח חשמל דירתי',19)+label(591,286,'קומת קרקע',19)
  ][step];
}
function strip(x,y,n){return shift(x,y,rect(-16,-15,(n-1)*23+32,30)+times(n,i=>circ(i*23,0,6,'currentColor')))}
const arrow=d=>path(d,1.6,'fill="currentColor"');
const sw=()=>path('M0 0L-20 36M-9 17L-21 10L-19 5L-24 2L-27 7L-38 1M-13 24L-38 10',3)+arrow('M-45 6L-30 10L-34 16Z')+circ(0,0,6)+circ(0,38,6);
const outlet=()=>path('M0 -37V-6M0 44V75',3)+sw()+arrow('M-4 68H4L0 83Z');
function home(step){
  return [
    rect(24,170,742,468)+label(609,293,'לוח הדירה',26)+path('M248 489H544',3),
    shift(248,526,outlet()),times(4,i=>shift(322+i*74,526,outlet()))+label(396,629,'מעגלי הבית',19),
    strip(48,550,6)+label(108,525,'פס האפס')+strip(592,550,7)+label(664,525,'פס הארקה')+strip(409,104,6)+label(518,142,'פס השוואת')+label(518,161,'פוטנציאלים'),
    rect(365,191,14,46)+rect(353,256,74,43)+label(390,285,'Kwh',21)+shift(372,323,sw())+rect(353,383,74,44)+label(390,401,'מפסק',15)+label(390,418,'מגן',15)+label(304,219,'נתיך חח״י')+label(297,330,'מא״ז')+label(297,352,'ראשי')+
    path('M372 52V256M372 299V317M372 367V383M409 110V256M409 299V383M372 427V489M432 52V98',2.7)+circ(372,52,5)+circ(432,52,5)+label(372,37,'~',22)+label(432,37,'N',21)+label(267,40,'הספקה')+label(267,63,'מחברת החשמל'),
    path('M409 427V452H380C380 441 364 441 364 452H163V544M455 110V452H592V544M478 98V58H567V89M553 89H581M558 94H576M562 99H572',2.8)+label(665,95,'הארקת יסוד',19)
  ][step];
}
export function board(kind,stage=6){
  const homeSheet=kind==='home', title=homeSheet?'שיעורי בית · לוח הדירה':'תרגיל כיתה · לוח דירתי בקומת הקרקע';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ws-art" role="img" aria-label="${title}" viewBox="0 0 ${homeSheet?790:740} 660" style="background:white;font-family:Arial,sans-serif" stroke-width="${homeSheet?2.6:1.5}" stroke="currentColor" fill="none">${times(Math.min(stage+1,6),i=>'<g color="'+(i===stage?'#008853':'#132334')+'">'+(homeSheet?home:classroom)(i)+'</g>')}</svg>`;
}
