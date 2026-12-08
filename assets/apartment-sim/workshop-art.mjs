const hatchIcon=line('M0 0H24V24H0ZM0 9L9 0M0 18L18 0M3 24L24 3M12 24L24 12',ink);
const polyIcon=line('M12 0L24 9L19 23H5L0 9Z',ink);
const folderIcon=line('M1 6H10L14 10H27V25H1Z',ink,1.7,'#ffd675');
const glyphs={bridge:line('M0 15H6A7 7 0 0 1 20 15H27M13 0V26',ink),polygon:polyIcon,hatch:hatchIcon,spacing:hatchIcon,objects:hatchIcon,shared:folderIcon,pdf:printIcon(0,0),plot:printIcon(0,0),grip:line('M0 20L22 4',ink)+box(18,0,8,8,blue),edit:t(0,23,'A✎',ink,18),block:box(1,1,17,17,'#addaf1',ink)+line('M8 24L24 8L19 3L4 19Z',ink,2,'#ffcb65'),exercise:line('M1 3H25M5 3V19M21 3V19',ink)+dot(5,21,3,ink)+dot(21,21,3,ink)};
export const workshopIcons=Object.entries(glyphs).map(([k,v])=>'<symbol id="ws-'+k+'" viewBox="-3 -3 34 34"><rect x="-3" y="-3" width="34" height="34" rx="4" fill="#e5eef8"/>'+v+'</symbol>').join('');

import {ink,blue,green,dark,white,box,t,line,dot,printIcon,at,aim,focus,svg,inside} from './workshop-svg.mjs';
import {taskbar,plotWindow,browse,preview,explorer,blockWindow} from './workshop-windows.mjs';
import {board} from './board-art.mjs';
import {ribbonPicture} from './ribbon.mjs?v=desk4';
const cyan='#53ecff',gold='#ffe18a',bg='#152331',red='#ff5260',sel='#55acff';
const added=s=>'<g data-ws-add="">'+s+'</g>';
const draw=s=>s.replace('<path ','<path data-ws-grow="" ');
const typing=s=>'<tspan data-ws-type="">'+s+'</tspan>';
const snap=(x,y,round=false)=>(round?dot(x,y,8,green):box(x-7,y-7,14,14,'none',green,'stroke-width="2.5"'))+box(x+17,y+14,83,24,'#fbf7df',ink)+t(x+21,y+31,round?'Center':'Endpoint',ink,14);
const cross=(x,y)=>at(x,y,line('M-31 0H-4M4 0H31M0 -31V-4M0 4V31','#d0e1ec',1)+box(-4,-4,8,8,'none',white));
const grip=(x,y,c='#2676ef')=>box(x-5,y-5,10,10,c,sel);
function menu(rows,j,icon=''){
 return box(0,0,226,rows.length*34+6,'#323f50','#75899f')+rows.map((v,k)=>at(3,3+k*34,(j===k?box(0,0,220,33,'#486282','#ffc358'):'')+(icon?at(6,5,icon.replaceAll(ink,white),.85):'')+t(icon?37:12,22,v,white,16))).join('');
}
function hatch(i,mode){
 const edit=mode==='spacing',hole=mode!=='objects',dense=edit&&i<4,show=edit||i>=3;
 const color=edit?red:i>=4?green:cyan;
 let strokes='';
 for(let k=-210;k<440;k+=edit?38:19){
  const a=Math.max(0,k),b=Math.min(440,k+210);
  strokes+=edit? (k>=0&&k<210?line('M0 '+k+'H440',red,2):''):line('M'+a+' '+(210-a+k)+'L'+b+' '+(210-b+k),color,2);
 }
 return (show?(i===3&&!edit||i===4&&edit?added:s=>s)(at(160,98,dense?box(0,0,440,210,red,'none'):strokes)):'')+
 box(160,98,440,210,'none',mode==='objects'&&i===3?sel:white,'stroke-width="2"')+(hole?dot(380,203,67,white,bg):'')+
 (edit&&i>0&&i<6?grip(305,203):'')+(mode==='objects'&&i===3?grip(160,98)+grip(600,98)+grip(160,308)+grip(600,308):'');
}
function cadBoard(kind,stage=6){
 return board(kind,stage).replace('class="ws-art"','').replace('background:white;','').replaceAll('#132334',cyan).replaceAll('fill="white"','fill="'+bg+'"').replace('color="#008853"','data-ws-add="" color="'+green+'"').replaceAll('fill="currentColor" stroke="none"','fill="'+gold+'" stroke="none"');
}
// Only the edges of adjacent sheets are visible in Model. Keep them outside
// the two corners used by Window so that the preview contains one sheet.
function adjacent(){
 return box(133,14,494,355,'none',cyan)+line('M133 322H627M133 345H627M265 322V369M486 322V369',cyan,1)+t(144,340,'Drawing',gold,12)+t(613,340,'לוח חשמל',gold,12);
}
function sheet(){
 return box(133,14,494,355,'none',cyan)+inside(cadBoard('class'),227,21,307,295)+line('M133 322H627M133 345H627M265 322V369M486 322V369',cyan,1)+t(613,340,'סכמה ללוח חשמל דירתי',gold,12)+t(613,361,'קומת קרקע',red,12)+t(144,340,'Drawing   01',gold,12)+t(144,361,'A4     /     Model',gold,12);
}
function block(i){
 const editing=i>=2&&i<=9;
 const symbol=(more)=>box(-52,-95,104,190,'none',cyan,'stroke-width="2"')+dot(0,-42,22,white)+(more?dot(0,42,22,green):'');
 if(!editing)return at(250,196,symbol(i===10))+at(510,196,symbol(i===10));
 return at(372,190,symbol(i>=6),1.45)+(i>=3&&i<=6?dot(372,129,32,sel)+grip(372,129):'')+(i===5?snap(372,129,true):'')+(i===6?line('M372 129V251','#acbbc9',1):'');
}
function polygon(i){
 const n=i===7?6:3,pts=Array.from({length:n},(_,j)=>[380+121*Math.sin(2*Math.PI*j/n),199-121*Math.cos(2*Math.PI*j/n)]);
 return (i===1?at(55,35,menu(['Rectangle','Polygon'],1,polyIcon.replaceAll(ink,white))+box(7,7,23,23,'#323f50','none')+box(10,11,18,13,'none',white)):'')+
 (i===2?box(385,214,212,28,'#e1e9f0')+t(392,233,'Enter number of sides:')+box(599,214,34,28,blue)+t(607,233,typing(3),white):'')+
 (i>=3?cross(380,199):'')+(i===4?at(395,201,menu(['Inscribed in circle','Circumscribed about circle'],0)):'')+
 (i>=5?'<g stroke-dasharray="6 6">'+dot(380,199,121,'#718da6')+line('M380 199V78','#8eafca',1)+'</g>'+(i===6?s=>s:draw)(line('M'+pts.join('L')+'Z',green,3)):'');
}
function edit(i){
 let s=line('M200 35V141M380 35V141M560 35V141',cyan);
 for(const [j,num] of [10,20,22].entries()){
  let x=200+j*180;
  s+=dot(x,202,61,cyan)+(j===1&&i===1?box(350,171,60,62,blue):'')+t(x-28,220,j===1&&i>=2?(i===2?typing(21):21):num,j===1&&i>=3?green:white,49);
 }
 return s+(i===1||i===2?box(348,168,65,66,'none','#91bddd')+line('M411 171V231',white,1):'')+t(185,100,'תריס חשמלי',gold,15)+t(365,100,'מאור ומכשירים',gold,15)+t(545,100,'מאור ומכשירים',gold,15);
}
function exercise(kind,i,w){
 const home=kind==='home',x=home?248:76,y=home?489:392,x2=home?544:688;
 const frame=home?[24,170,766,638]:[15,235,725,645];
 w.view=i>=13?[0,0,home?790:740,665]:home?[0,120,800,550]:[-20,193,790,499];
 const stage=[-1,-1,-1,-1,0,1,1,1,1,1,1,1,2,3,4,5][i];
 let s=stage<0?'':inside(cadBoard(kind,stage),0,0,home?790:740,660);
 if(i===2||i===3)s+=box(frame[0],frame[1],frame[2]-frame[0],frame[3]-frame[1],'none',green,'stroke-width="2"');
 if(i>=7&&i<=11)s+=box(x-(home?49:35),y+1,home?65:51,home?125:236,'#167fff25',sel,'stroke-dasharray="5 3"')+grip(x,y);
 if(i===9)s+=snap(x,y);
 if(i===10)s+=at(x+30,y-62,menu(['Array','Exit','Undo'],0));
 if(i===11)s+=box(x+30,y-45,248,30,'#e5eef7')+t(x+36,y-24,'Number of items in array:')+t(x+238,y-24,typing(home?5:18),blue);
 if(i===12&&home)s+=snap(x2,y);
 w.body=s;
 return {tool:['Rectangle','','','Line','','Circle','Copy','','','','','','','Text','Line',home?'Arc':'Rectangle'][i],point:[null,frame.slice(0,2),frame.slice(2),null,[x,y],null,null,[x,y+18],null,[x,y],[x+77,y-42],null,[x2,y]][i],
 prompt:['RECTANG Specify first corner point:','RECTANG Specify first corner point:','RECTANG Specify other corner point:','LINE Specify first point:','LINE Specify first point:','CIRCLE Specify center point:','COPY Select objects:','COPY Select objects:', 'COPY Specify base point:', 'COPY Specify base point:', 'COPY Specify second point or [Array]:','COPY Enter number of items in array:', 'COPY Specify location of final item:', 'TEXT Specify start point:', 'LINE Specify first point:', 'Command:'][i]};
}
export function studioFrame(id,i,keys,mouse){
 const w={id,index:i,view:[0,0,760,390],body:'',overlay:null};
 const f={workshop:w,grid:false,documentName:'Electrical',keys:keys?.includes(' ')?keys.split(' '):keys||'',prompt:'Command:',target:'workshop',tool:'',tab:'Home'};
 let p=null,button=false;
 const pick=name=>{f.tool=name||'';button=!!name};
 const prompt=(...list)=>{f.prompt=list[i]||'Command:'};
 if(id==='grip-stretch'){
  const end=i>=3?573:433;
  w.body=line('M118 194H433',i===0||i===4?white:sel,3)+(i>=2?(i===3?draw:s=>s)(line('M433 194H573',i===2?gold:green,3)):'')+
   (i>0&&i<4?[118,(118+end)/2,end].map(x=>grip(x,194,i===2&&x===433?red:undefined)).join(''):'')+(i===2?cross(573,194):'');
  p=[[257,194],[433,194],null,[573,194]][i];f.ortho=i>=2;
  prompt('Command:','Command:','** STRETCH ** Specify stretch point or [Base point/Copy/Undo/eXit]:','** STRETCH ** Specify stretch point:');
 }else if(id==='block-editor'){
  w.body=block(i);f.editingBlock=i>=2&&i<=9;f.documentName=f.editingBlock?'SOCKET':'Electrical';
  if(i===1||i===9)w.overlay=blockWindow(i===9);
  if(i===8)f.tab='Block Editor';
  if(i===2||i===8)pick(i===2?'Copy':'Close Block Editor');
  p=({0:[272,154],3:[404,129],5:[372,129],6:[372,251]})[i];
  f.prompt=({2:'COPY Select objects:',3:'COPY Select objects: 1 found',4:'COPY Specify base point:',5:'COPY Specify base point:',6:'COPY Specify second point:',7:'COPY Specify second point or [Exit/Undo]:'})[i]||'Command:';
 }else if(id==='polygon'){
  w.body=polygon(i);if(i===0){pick('Rectangle');f.dropdown=true}
  p=({1:[137,89],3:[380,199],4:[473,220],5:[380,78]})[i];
  prompt('Command:','Command:','POLYGON Enter number of sides:','POLYGON Specify center of polygon or [Edge]:','Enter an option [Inscribed in circle/Circumscribed about circle]:','Specify radius of circle:');
 }else if(id.startsWith('hatch')){
  const edit=id==='hatch-spacing',objects=id==='hatch-objects';
  w.body=hatch(i,edit?'spacing':objects?'objects':'points');
  if(edit){
   if(i>0&&i<6)f.tab='Hatch Editor';
   f.spacing=i>=3?'1000':'1';
   if(i===0)p=[245,202];
   if([1,2,5].includes(i))pick(({1:'Pattern Type',2:'Spacing',5:'Close Hatch Editor'})[i]);
   if(i===3||i===4)f.tool='Spacing';
   f.typingSpacing=i===3;
  }else{
   if(i>0&&i<5)f.tab='Hatch Creation';
   pick(['Hatch','ANSI31',objects?'Select Objects':'Pick Points','',objects?'':'Close Hatch Creation'][i]);
   if(i===3)p=objects?[160,202]:[236,202];
   if(i>=1&&i<=4)f.prompt=objects&&i>=2?'HATCH Select objects:':'HATCH Pick internal point or [Select objects/Settings]:';
  }
 }else if(id==='edit-text'){
  w.body=edit(i);p=({0:[378,199],1:[380,199],3:[491,308]})[i];
  if(i>0&&i<4)f.prompt='TEXTEDIT Select an annotation object or [Undo/Mode]:';
 }else if(id==='arc-bridge'){
  w.body=line('M143 226H320M440 226H617M380 65V343',cyan,3);
  if(!i){pick('Arc');f.dropdown=true}
  if(i===1)w.body+=at(40,35,menu(['3-Point','Start, Center, End','Start, Center, Angle','Start, Center, Length','Start, End, Angle','Start, End, Direction','Start, End, Radius','Center, Start, End','Continue'],0,line('M1 22Q11 -8 23 9',cyan)));
  if(i===2||i===4)w.body+=snap(i===2?320:440,226);
  if(i===3)w.body+=line('M320 226L380 166','#8cb0cb',1);
  if(i>=4)w.body+=(i===4?draw:s=>s)(line('M320 226A60 60 0 0 1 440 226',green,3));
  p=({1:[110,55],2:[320,226],3:[380,166],4:[440,226]})[i];
  prompt('Command:','Command:','ARC Specify start point of arc:','ARC Specify second point of arc:','ARC Specify end point of arc:');
 }else if(id.startsWith('board-')){
  f.ortho=i===3||i===4;const a=exercise(id.slice(6),i,w);f.tool=a.tool;f.prompt=a.prompt;p=a.point;button=[0,3,5,6].includes(i);
 }else{
  w.body=sheet()+at(-546,0,adjacent())+at(546,0,adjacent());f.documentName='דוגמאות לבלוקים חשמל';f.readOnly=true;
  if(id==='shared-drive'){if(i<4)w.overlay=explorer(i)}
  else if(id==='plot-save')w.overlay=i===0?plotWindow(14):i>=6?preview(i===6?'pdf':'print'):browse(i);
  else if(i===0)pick('Print');
  else if(i===6||i===7){
   p=i===6?[126,8]:[634,375];f.prompt='Specify '+(i===6?'first':'opposite')+' corner:';
   if(i===7)w.body+=box(126,8,508,367,'#5aaaff22',sel);
  }else w.overlay=i===13?preview('preview'):plotWindow(i);
 }
 if(p){
  const drawing=!(['polygon','arc-bridge'].includes(id)&&i===1||id==='polygon'&&i===4||id==='edit-text'||id.startsWith('board-')&&i===10);
  w.body+=(drawing?cross(...p):'')+aim(...p);
 }
 if(button)f.target='tool';
 f.mouse=(button||p||(w.overlay?.body.includes('data-ws-target')&&!keys))?mouse||'left':'';
 return f;
}


// Static previews and the zoom viewer reuse the exact artwork and target coordinates.
export function workshopPicture(f){
 const {overlay:o,body,view}=f.workshop;
 if(o?.kind==='full')return svg(o.view,o.body,'role="img" aria-label="'+f.title+'"');
 const ribbon=ribbonPicture(f),W=Number(ribbon.match(/viewBox="0 0 (\d+)/)[1]),H=850;
 const w=o?.kind==='dialog'?Math.min(720,o.view[2]*1.25):920;
 const h=o?w*o.view[3]/o.view[2]:0;
 const bar=box(0,145,W,29,'#293746','none')+box(86,146,259,28,'#425268','none')+t(17,165,'Start',white)+t(f.readOnly?329:96,165,f.documentName+'.dwg',white,14)+t(358,165,'+',white)+t(12,199,'[Top] [2D Wireframe]',white,13);
 const foot=box(0,H-40,W,40,'#2b3846','none')+box(10,H-36,80,30,'#50647a','none')+t(22,H-15,'Model       Layout1       Layout2       +',white,15)+t(W-400,H-15,'MODEL       ⊞      ∟      ◯      ◇      □      1:1      ⚙      ☰',white)+box(230,H-76,W-460,32,'#e9ebef')+t(244,H-54,'›_    '+f.prompt,ink,15);
 return svg([0,0,W,H+36],at(0,H,taskbar(),W/1365)+box(0,0,W,H,bg,'none')+inside(ribbon,0,0,W,145)+bar+inside(svg(view,body),30,185,W-60,H-273)+foot+(o?inside(svg(o.view,o.body),(W-w)/2,(H-h)/2+26,w,h):''),'role="img" aria-label="'+f.title+'"');
}
export function commandPicture(frames){
 const index=({'plot-model':12,'plot-save':5,'shared-drive':3,'block-editor':8,'edit-text':1,'hatch-spacing':4,hatch:4,'hatch-objects':4})[frames[0].workshop.id];
 return workshopPicture(frames[index??frames.length-1]);
}
