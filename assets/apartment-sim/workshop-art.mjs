const hatchIcon=line('M0 0H24V24H0ZM0 9L9 0M0 18L18 0M3 24L24 3M12 24L24 12',ink);
const polyIcon=line('M12 0L24 9L19 23H5L0 9Z',ink);
const folderIcon=line('M1 6H10L14 10H27V25H1Z',ink,1.7,'#ffd675');
const glyphs={bridge:line('M0 15H6A7 7 0 0 1 20 15H27M13 0V26',ink),polygon:polyIcon,hatch:hatchIcon,spacing:hatchIcon,objects:hatchIcon,shared:folderIcon,pdf:printIcon(0,0),plot:printIcon(0,0),grip:line('M0 20L22 4',ink)+box(18,0,8,8,blue),edit:t(0,23,'A✎',ink,18),block:box(1,1,17,17,'#addaf1',ink)+line('M8 24L24 8L19 3L4 19Z',ink,2,'#ffcb65'),exercise:line('M1 3H25M5 3V19M21 3V19',ink)+dot(5,21,3,ink)+dot(21,21,3,ink)};
export const workshopIcons=Object.entries(glyphs).map(([k,v])=>'<symbol id="ws-'+k+'" viewBox="-3 -3 34 34"><rect x="-3" y="-3" width="34" height="34" rx="4" fill="#e5eef8"/>'+v+'</symbol>').join('');

import {ink,blue,green,dark,white,box,t,line,dot,printIcon,at,aim,focus,svg,inside} from './workshop-svg.mjs';
import {taskbar,plotWindow,browse,preview,explorer,blockWindow} from './workshop-windows.mjs?v=class4';
import {classroomFrame} from './class-four.mjs';
import {board} from './board-art.mjs';
import {ribbonPicture} from './ribbon.mjs?v=build5';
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
 if(mode==='spacing'){
  // Same triangle and same colour before and after Enter. The dense strokes merge at this zoom.
  const triangle='M380 63L600 327H160Z';
  let strokes='';
  for(let y=95;y<327;y+=38){
   const dx=(y-63)*220/264;
   strokes+=line('M'+(380-dx)+' '+y+'H'+(380+dx),red,2);
  }
  return line(triangle,white,2,i<4?red:'none')+(i===4?'<g data-ws-until-action=>'+line(triangle,white,2,red)+'</g>'+added(strokes):i>4?strokes:'')+(i>0&&i<6?grip(380,227):'');
 }
 const objects=mode==='objects',commit=objects?5:3,show=i>=commit;
 let strokes='';
 for(let k=-210;k<440;k+=19){
  const a=Math.max(0,k),b=Math.min(440,k+210);
  strokes+=line('M'+a+' '+(210-a+k)+'L'+b+' '+(210-b+k),i===commit?cyan:green,2);
 }
 const selected=objects&&(i===3||i===4);
 return (show?(i===commit?added:s=>s)(at(160,98,strokes)):'')+
 box(160,98,440,210,'none',selected?sel:white,'stroke-width="2"')+
 dot(380,203,67,selected&&i===4?sel:white,bg);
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
 const editing=(i>=2&&i<=9)||(i>=13&&i<=17);
 const more=i>=6&&i<15;
 const symbol=()=>box(-52,-95,104,190,'none',cyan,'stroke-width="2"')+dot(0,-42,22,white)+(more?(i===6?added:s=>s)(dot(0,42,22,i===14?sel:green)):'');
 if(!editing)return at(250,196,symbol())+at(510,196,symbol());
 return at(372,190,symbol(),1.45)+(i>=3&&i<=6?dot(372,129,32,sel)+grip(372,129):'')+(i===5?snap(372,129,true):'')+(i===6?line('M372 129V251','#acbbc9',1):'');
}
function polygon(i,f){
 const j=Math.min(2,Math.max(0,Math.floor((i-1)/6))),phase=i-6*j,x=146+234*j,y=194,r=93,n=j===1?6:3;
 let body='',point=null;
 for(let k=0;k<3;k++){
  if(i<6+k*6)continue;
  const sides=k===1?6:3;
  const pts=Array.from({length:sides},(_,v)=>{
   const a=2*Math.PI*v/sides+(k===2?Math.PI/2:0);
   return [146+234*k+r*Math.sin(a),y-r*Math.cos(a)];
  });
  const fresh=i===6+k*6;
  if(fresh){
   point=pts[0];f.workshop.after='Command:';f.prompt='POLYGON Specify radius of circle:';
   body+='<g stroke-dasharray="6 6">'+dot(x,y,r,'#aab7c5')+line('M'+x+' '+y+'L'+point,'#aab7c5')+'</g>';
  }
  const shape=line('M'+pts.join('L')+'Z',fresh?green:cyan,3);
  body+=fresh?added(shape):shape;
 }
 if(i===1){body+=at(55,35,menu(['Rectangle','Polygon'],1,polyIcon.replaceAll(ink,white))+box(7,7,23,23,'#323f50','none')+box(10,11,18,13,'none',white));point=[137,89]}
 if(phase===2||phase===3){
  f.prompt='POLYGON Enter number of sides:';
  body+=at(Math.min(x,485),262,box(0,0,206,28,'#e1e9f0')+t(8,19,'Enter number of sides:')+box(206,0,34,28,blue)+t(215,19,phase===2?typing(n):n,white));
  if(phase===3)f.workshop.after='POLYGON Specify center of polygon or [Edge]:';
 }
 if(phase===1&&i>1)f.workshop.after='POLYGON Enter number of sides:';
 if(phase===4){point=[x,y];f.prompt='POLYGON Specify center of polygon or [Edge]:'}
 if(phase===5){
  const left=Math.min(x+12,509);
  body+=cross(x,y)+at(left,211,menu(['Inscribed in circle','Circumscribed about circle'],0));
  point=[left+85,230];f.workshop.after='POLYGON Specify radius of circle:';f.prompt='Enter an option [Inscribed in circle/Circumscribed about circle]:';
 }
 return {body,point};
}
function edit(i){
 let s=line('M200 35V141M380 35V141M560 35V141',cyan);
 for(const [j,num] of [10,20,22].entries()){
  let x=200+j*180;
  s+=dot(x,202,61,cyan)+(j===1&&i===1?box(350,171,60,62,blue):'')+t(x-28,220,j===1&&i>=2?(i===2?typing(21):21):num,j===1&&i>=3?green:white,49);
 }
 return s+(i===1||i===2?box(348,168,65,66,'none','#91bddd')+line('M411 171V231',white,1):'')+t(185,100,'תריס חשמלי',gold,15)+t(365,100,'מאור ומכשירים',gold,15)+t(545,100,'מאור ומכשירים',gold,15);
}
export function studioFrame(id,i,keys,mouse){
 const w={id,index:i,view:[0,0,760,390],body:'',overlay:null};
 const f={workshop:w,grid:false,documentName:'Electrical',keys:keys?.includes(' ')?keys.split(' '):keys||'',prompt:'Command:',target:'workshop',tool:'',tab:'Home'};
 let p=null,button=false;
 const pick=name=>{f.tool=name||'';button=!!name};
 const prompt=(...list)=>{f.prompt=list[i]||'Command:'};
 if(id.startsWith('class-')){
  p=classroomFrame(id,i,f);button=f.target==='tool';
 }else if(id==='grip-stretch'){
  const end=i>=3?573:433;
  w.body=line('M118 194H433',i===0||i===4?white:sel,3)+(i>=2?(i===3?draw:s=>s)(line('M433 194H573',i===2?gold:green,3)):'')+
   (i>0&&i<4?[118,(118+end)/2,end].map(x=>grip(x,194,i===2&&x===433?red:undefined)).join(''):'')+(i===2?cross(573,194):'');
  p=[[257,194],[433,194],null,[573,194]][i];f.ortho=i>=2;
  prompt('Command:','Command:','** STRETCH ** Specify stretch point or [Base point/Copy/Undo/eXit]:','** STRETCH ** Specify stretch point:');
 }else if(id==='block-editor'){
  w.body=block(i);f.editingBlock=(i>=2&&i<=9)||(i>=13&&i<=17);f.documentName=f.editingBlock?'SOCKET':'Electrical';
  if([1,9,12,17].includes(i))w.overlay=blockWindow(i===9||i===17,i===12);
  if(i===8||i===16)f.tab='Block Editor';
  if([2,8,13,16].includes(i))pick(({2:'Copy',13:'Erase'})[i]||'Close Block Editor');
  p=({0:[272,154],3:[404,129],5:[372,129],6:[372,251],11:[302,196],14:[404,251]})[i];
  f.prompt=({2:'COPY Select objects:',3:'COPY Select objects: 1 found',4:'COPY Specify base point:',5:'COPY Specify base point:',6:'COPY Specify second point:',7:'COPY Specify second point or [Exit/Undo]:',13:'ERASE Select objects:',14:'ERASE Select objects: 1 found',15:'ERASE Select objects:'})[i]||'Command:';
  if(i===15){
   w.body+='<g data-ws-until-action="">'+dot(372,251,32,sel)+'</g>';
   w.after='Command:';
  }
 }else if(id==='polygon'){
  const poly=polygon(i,f);w.body=poly.body;p=poly.point;
  if(i===0){pick('Rectangle');f.dropdown=true}
 }else if(id.startsWith('hatch')){
  const edit=id==='hatch-spacing',objects=id==='hatch-objects';
  w.body=hatch(i,edit?'spacing':objects?'objects':'points');
  if(edit){
   if(i>0&&i<6)f.tab='Hatch Editor';
   f.spacing=i>=3?'1000':'1';
   if(i===0)p=[330,202];
   if([1,2,5].includes(i))pick(({1:'Pattern Type',2:'Spacing',5:'Close Hatch Editor'})[i]);
   if(i===3||i===4)f.tool='Spacing';
   f.typingSpacing=i===3;
  }else{
   const close=objects?6:4;
   if(i>0&&i<=close)f.tab='Hatch Creation';
   pick(i===close?'Close Hatch Creation':['Hatch','ANSI31',objects?'Select Objects':'Pick Points'][i]);
   if(i===3)p=objects?[160,202]:[236,202];
   if(objects&&i===4)p=[447,203];
   if(i>=1&&i<close)f.prompt=objects&&i>=2?'HATCH Select objects:':'HATCH Pick internal point or [Select objects/Settings]:';
   if(objects&&i===5)w.after='HATCH Pick internal point or [Select objects/Settings]:';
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
 }else{
  w.body=sheet()+at(-546,0,adjacent())+at(546,0,adjacent());f.documentName='דוגמאות לבלוקים חשמל';f.readOnly=true;
  if(id==='shared-drive'){if(i<4)w.overlay=explorer(i)}
  else if(id==='plot-save')w.overlay=i===0?plotWindow(14):i>=6?preview(i===8?'print':i===6?'review':'pdf'):browse(i);
  else if(i===0)pick('Print');
  else if(i===8||i===9){
   p=i===8?[126,8]:[634,375];f.prompt='Specify '+(i===8?'first':'opposite')+' corner:';
   if(i===9)w.body+=box(126,8,508,367,'#5aaaff22',sel);
  }else{
   // Opening a dropdown and choosing a row are separate clicks.
   const stage=[0,1,2,'paper',3,4,'area',5,6,7,8,9,'style',10,11,12,'preview','ready'][i];
   w.overlay=stage==='preview'?preview('preview'):plotWindow(stage);
  }
 }
 if(p){
  const drawing=!(['polygon','arc-bridge'].includes(id)&&i===1||id==='polygon'&&[5,11,17].includes(i)||id==='edit-text');
  w.body+=(drawing?cross(...p):'')+aim(...p);
 }
 if(button)f.target='tool';
 f.mouse=(button||p||(w.overlay?.body.includes('data-ws-target')&&!keys))?mouse||'left':'';
 return f;
}


// Static previews and the zoom viewer reuse the exact artwork and target coordinates.
export function workshopPicture(f){
 const {overlay:o,view}=f.workshop;
 const body=f.workshop.body.replaceAll('<g data-ws-until-action="">','<g display="none">');
 if(o?.kind==='full')return svg(o.view,o.body,'role="img" aria-label="'+f.title+'"');
 const ribbon=ribbonPicture(f),W=Number(ribbon.match(/viewBox="0 0 (\d+)/)[1]),H=850;
 const w=o?.kind==='properties'?285:o?.kind==='dialog'?Math.min(720,o.view[2]*1.25):920;
 const h=o?w*o.view[3]/o.view[2]:0;
 const bar=box(0,145,W,29,'#293746','none')+box(86,146,259,28,'#425268','none')+t(17,165,'Start',white)+t((f.readOnly||/[א-ת]/.test(f.documentName))?329:96,165,f.documentName+'.dwg',white,14)+t(358,165,'+',white)+t(12,199,'[Top] [2D Wireframe]',white,13);
 const foot=box(0,H-40,W,40,'#2b3846','none')+box(10,H-36,80,30,'#50647a','none')+t(22,H-15,'Model       Layout1       Layout2       +',white,15)+t(W-400,H-15,'MODEL       ⊞      ∟      ◯      ◇      □      1:1      ⚙      ☰',white)+box(230,H-76,W-460,32,'#e9ebef')+t(244,H-54,'›_    '+(f.workshop.after??f.prompt),ink,15);
 return svg([0,0,W,H+36],at(0,H,taskbar(),W/1365)+box(0,0,W,H,bg,'none')+inside(ribbon,0,0,W,145)+bar+inside(svg(view,body),30,185,W-60,H-273)+foot+(o?inside(svg(o.view,o.body),o.kind==='properties'?W*.58:(W-w)/2,o.kind==='properties'?H*.30:(H-h)/2+26,w,h):''),'role="img" aria-label="'+f.title+'"');
}
export function commandPicture(frames){
 const index=({'class-library':4,'class-template':3,'class-label':3,'class-hatch':5,'plot-model':15,'plot-save':5,'shared-drive':3,'block-editor':8,'edit-text':1,'hatch-spacing':4,hatch:4,'hatch-objects':6})[frames[0].workshop.id];
 return workshopPicture(frames[index??frames.length-1]);
}
