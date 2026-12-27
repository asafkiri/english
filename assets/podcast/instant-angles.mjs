// The phase dial uses electrical angles, positive counterclockwise. All
// geometry is a function of the media position, including the arc heads.
const paper = '#0a1c2c', white = '#f3f8ff', blue = '#72c2ff', green = '#5ee4be', gold = '#ffb567';
const soft = '#b8cede', grid = '#345066', ink = '#102b40';
const cx = 202, cy = 215, card = 566;
const clamp = v => Math.min(1, Math.max(0, v));
const ease = v => clamp(v) ** 2 * (3 - 2 * clamp(v));
const f = v => +v.toFixed(2);
const degrees = v => (v < 0 ? '−' : '') + f(Math.abs(v)) + '°';
function at(deg, radius, x = cx, y = cy) {
  const a = deg * Math.PI / 180;
  return [f(x + radius * Math.cos(a)), f(y - radius * Math.sin(a))];
}
function line(a,b,color,width = 2,dash = '') {
  return '<path d="M'+a+'L'+b+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-dasharray="'+(dash || 'none')+'"/>';
}
function tip(point,angle,color,length) {
  return '<polygon points="'+point+' '+at(angle+155,length,...point)+' '+at(angle-155,length,...point)+'" fill="'+color+'"/>';
}
function arrow(deg, color, length = 145, width = 7) {
  return line([cx,cy],at(deg,length-14),color,width)+tip(at(deg,length),deg,color,22);
}
function word(x,y,s,color = white,size = 30,weight = 600) {
  const dir = /[א-ת]/.test(s) ? 'rtl' : 'ltr';
  return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="middle" direction="'+dir+'" unicode-bidi="isolate" fill="'+color+'">'+s+'</text>';
}
const desc = (y,s,color,size) => word(card,y,s,color,size);
const onDial = (a,s,color,r = 178) => {
  const [x,y] = at(a,r);
  return word(x,y+10,s,color,30,700);
};
function panel(y,h,color) {
  return '<rect x="424" y="'+y+'" width="284" height="'+h+'" rx="18" fill="'+ink+'" stroke="'+color+'" stroke-width="2"/>';
}
function arc(start,delta,r,color,head=true) {
  if (Math.abs(delta) < .01) return '';
  const end = start+delta, B = at(end,r);
  const path = 'M'+at(start,r)+' A'+r+' '+r+' 0 0 '+(delta < 0 ? 1 : 0)+' '+B;
  return '<path d="M'+cx+','+cy+' L'+path.slice(1)+'Z" fill="'+color+'" opacity=".12"/>'+
    '<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="5"/>'+
    (head && Math.abs(delta)>14 ? tip(B,end+Math.sign(delta)*94,color,19) : '');
}
function dot(pos,color,r) {
  return '<circle cx="'+pos[0]+'" cy="'+pos[1]+'" r="'+r+'" fill="'+color+'"/>';
}
const dial = '<rect width="720" height="430" fill="'+paper+'"/>'+
  '<circle cx="202" cy="215" r="149" fill="#0e2436" stroke="'+grid+'" stroke-width="2"/>'+
  '<circle cx="202" cy="215" r="75" fill="none" stroke="'+grid+'" stroke-dasharray="3 6"/>'+
  Array.from({length:24},(_,i)=>line(at(i*15,149),at(i*15,i%2 ? 143 : 137),grid,i%2 ? 2 : 3)).join('')+
  line(at(90,156),at(270,156),grid,2,'5 8')+line(at(180,156),at(0,156),'#6d8ca1',2,'6 7');
const origin = dot([cx,cy],paper,10)+dot([cx,cy],white,6);
const phases = [['L1',0,gold],['L2',-120,blue],['L3',120,green]];
function three(id,p) {
  const intro = id === 'phases', a = intro ? 0 : 15*ease(p/.74);
  let s = intro ? arc(0,-120*ease(p/.52),85,blue)+arc(0,120*ease((p-.3)/.52),85,green)
                : arc(0,a,107,gold,false);
  s += desc(53,intro ? 'סדר מופעים חיובי' : 'דוגמה · רגע הקצר',white,29);
  for (const [i,[name,offset,color]] of phases.entries()) {
    const angle = a + offset, y = 82 + i*86;
    s += arrow(angle,color)+onDial(angle,name,color);
    s += panel(y,68,!intro && i ? grid : color)+desc(y+45,name+'   '+(angle>100 ? '+' : '')+degrees(angle),color,33);
  }
  return s + desc(385,intro ? 'הפרש של 120°' : 'α₁ = '+degrees(a),intro ? soft : gold,31);
}
function direct(p) {
  const a = 15;
  let s = arc(0,a,108,blue,false)+arrow(a,blue)+onDial(a,'L2',blue);
  s += word(202,61,'דוגמה · הזווית נתונה',white,28)+word(202,316,'α₂ = 15°',blue,35);
  for (const [i,label,color] of [[0,'iₚ',blue],[1,'iₐ',gold]]) {
    const y = 116+i*196;
    const points = [at(a,114),[392,215],[451,y],[482,y]];
    s += points.slice(1).map((v,j)=>line(points[j],v,soft,3)).join('')+tip(points[3],0,soft,15);
    const v = 3*ease((p-i*.14)/.74), j = Math.min(2,Math.floor(v));
    if (v < 3) s += dot(points[j].map((n,k)=>n+(points[j+1][k]-n)*(v-j)),blue,7);
    s += '<rect x="487" y="'+(y-57)+'" width="216" height="114" rx="18" fill="'+ink+'" stroke="'+color+'" stroke-width="3"/>';
    s += desc(y-9,label,color,35)+desc(y+34,'α₂ = 15°',white,32);
  }
  return s + desc(224,'אותה זווית',soft,28);
}
function change(id,p) {
  const ask = id === 'askL2', to3 = id === 'toL3';
  const delta = to3 ? 120 : -120, color = to3 ? green : blue;
  const name = to3 ? 'L3' : 'L2';
  const q = ask ? 0 : ease(p/.74), a = 15+q*delta;
  const target = 15+delta;
  let s = line([cx,cy],at(target,145),color,3,'5 8')+
      arc(15,q*delta,98,color)+arrow(15,gold)+onDial(15,'L1',gold)+onDial(target,name,color);
  if (q > .001) s += arrow(a,color)+dot(at(a,98),white,4);
  s += desc(52,'דוגמה · נתון המתח',soft,28)+desc(113,'α₁ = 15°',gold,37);
  s += panel(148,126,color)+desc(193,ask ? 'מהי הזווית?' : to3 ? 'נגד כיוון השעון' : 'עם כיוון השעון',white,29);
  s += desc(251,ask ? 'α₂ = ?' : to3 ? '+120°' : '−120°',color,42);
  if (!ask) s += desc(346,(to3 ? 'α₃' : 'α₂')+' = '+(q < 1 ? '?' : degrees(target)),color,37);
  return s;
}
function lag(id,p) {
  const shift = id === 'difference', ph = 61.07;
  const a = 15*(1-(shift ? ease((p-.1)/.65) : 0)), b = a - ph;
  const d = shift ? ph : ph*ease(p/.66);
  let s = arc(a,-d,82,green)+arc(0,a,126,gold,false);
  if (shift) s += line([cx,cy],at(15,145),soft,2,'4 7')+line([cx,cy],at(15-ph,145),soft,2,'4 7');
  s += arrow(a,gold)+onDial(a,'U',gold)+arrow(b,blue)+onDial(b,'I',blue);
  s += word(202,40,'דוגמה · אותה פאזה',white,29)+word(116,301,'φₖ',green,40);
  s += line([142,284],at(a-ph/2,65),green,2,'4 7');
  s += desc(54,'זווית המתח',gold,28)+desc(103,(shift ? '∠U' : 'α')+' = '+degrees(a),gold,35);
  s += desc(166,'זווית הזרם המחזורי',blue,27)+desc(216,'∠I = '+degrees(b),blue,35);
  s += panel(266,130,green)+desc(311,shift ? 'ההפרש נשמר' : 'זווית העכבה',white,28);
  return s+desc(368,'φₖ = 61.07°',green,38);
}
export function angleScene(id,progress) {
  const p = clamp(progress);
  const draw = id === 'phases' || id === 'alpha' ? three(id,p)
    : id === 'given' ? direct(p)
    : id === 'phi' || id === 'difference' ? lag(id,p)
    : change(id,p);
  return dial + (id === 'given' ? '' : line([405,21],[405,409],grid)) + draw + origin;
}
