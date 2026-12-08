import {board} from './board-art.mjs';
const ink='#17283b',blue='#1464ac',green='#5df6ae',dark='#202f40',white='#fff';
const box=(x,y,w,h,f='none',s='#9eacba',a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" ${a}/>`;
const t=(x,y,v,c=ink,z=16)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" direction="${/[א-ת]/.test(v)?'rtl':'ltr'}">${v}</text>`;
const line=(d,c=white,w=2,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const dot=(x,y,r,c=white,f='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="2"/>`;
const btn=(x,y,w,name,on=false)=>box(x,y,w,30,on?'#ceeaff':'#fbfcff',on?blue:'#8a99a8')+t(x+8,y+21,name,ink,15);
const check=(x,y,name,on)=>box(x,y,16,16,white,ink)+(on?line(`M${x+2} ${y+7}l5 6 8 -11`,blue,2.6):'')+t(x+23,y+14,name,ink,15);
const pin=(x,y)=>dot(x,y,14,'#ffae24')+dot(x,y,16,'#844200')+`<circle data-sim-click="" cx="${x}" cy="${y}" r="1.2" fill="#ffab30"/>`;
const panel=name=>box(0,0,760,420,'#f2f3f5')+box(0,0,760,36,white)+t(14,24,name)+t(729,24,'×');
const sheet=(kind='class',stage=6,x=141,y=7,w=478,h=406)=>board(kind,stage).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
const printIcon=(x,y)=>`<g transform="translate(${x} ${y})">${box(3,0,16,22,white,ink)+box(0,6,22,11,'#bcd6e8',ink)+box(4,12,14,11,white,ink)}</g>`;
const ribbon=(group,items)=>box(0,0,760,90,'#36475a')+t(15,21,'Home      Insert      Annotate      Parametric      View      Manage      Output',white)+t(17,78,group,'#bbd4e3',13)+items;
function plot(i){
  if(i===0)return box(0,0,760,420,dark)+t(15,31,'A', '#ff6868',25)+t(46,31,'▤    ▱    ▣    ⤺',white,21)+printIcon(181,10)+t(218,31,'Plot',white)+t(16,67,'Home      Insert      Annotate      Parametric      View      Manage      Output',white)+sheet('class',6,144,86,465,318);
  if(i===6||i===7)return box(0,0,760,420,dark)+box(105,18,550,380,'none','#64f5ec')+sheet('class',6,172,25,410,365)+(i===7?box(100,13,560,390,'#45ca8b24',green,'stroke-dasharray="5 4"'):'');
  if(i===13)return box(0,0,760,420,'#88929f')+box(100,12,560,396,white)+box(110,20,540,380,'none',ink)+sheet('class',6,146,23,468,373)+t(12,26,'Preview',white);
  const ready=i>=3;
  let s=panel('Plot – Model')+t(18,62,'Page setup     <None>')+t(18,99,'Printer/plotter')+t(21,133,'Name')+btn(82,111,300,ready?'DWG To PDF.pc3                         ▾':'None                                              ▾',i===1)+btn(390,111,95,'Properties')+
  t(18,188,'Paper size')+btn(18,198,360,i>=4?'ISO full bleed A4 (297.00 x 210.00 MM)  ▾':'ISO A4 (210.00 x 297.00 MM)                  ▾',i===3)+
  t(18,259,'What to plot')+btn(18,270,127,i>=6?'Window       ▾':'Display        ▾',i===5)+btn(154,270,90,'Window <')+
  t(18,335,'Plot offset')+check(112,321,'Center the plot',i>=8)+t(278,259,'Plot scale')+check(278,282,'Fit to paper',i>=9)+
  t(503,61,'Plot style table')+btn(503,73,240,i>=11?'monochrome.ctb                ▾':'⚠ 01-2021.ctb (missing)    ▾',i===10)+
  t(503,154,'Plot options')+check(503,170,'Plot object lineweights',true)+check(503,202,'Plot transparency',false)+check(503,234,'Plot with plot styles',true)+t(503,288,'Drawing orientation')+t(503,313,i>=4?'○ Portrait':'◉ Portrait')+t(503,338,i>=4?'◉ Landscape':'○ Landscape')+
  btn(18,375,99,'Preview…',i===12)+btn(323,375,139,'Apply to Layout')+btn(474,375,75,'OK',i===14)+btn(559,375,80,'Cancel')+btn(650,375,60,'Help')+t(726,397,'❮');
  if(i===2)s+=btn(82,141,339,'AutoCAD PDF (High Quality Print).pc3')+btn(82,171,339,'DWG To PDF.pc3',true);
  if(i===3)s+=btn(18,228,360,'ISO A4 (297.00 x 210.00 MM)')+btn(18,258,360,'ISO full bleed A4 (297.00 x 210.00 MM)',true);
  if(i===5)['Display','Extents','Limits','Window'].forEach((v,j)=>s+=btn(18,295+30*j,127,v,j===3));
  if(i===10)['acad.ctb','Grayscale.ctb','monochrome.ctb'].forEach((v,j)=>s+=btn(503,103+30*j,240,v,j===2));
  if(i===11)s+=box(127,111,491,149,white,blue)+t(144,142,'Question')+t(155,182,'Assign this plot style table to all layouts?')+btn(377,213,84,'Yes')+btn(473,213,84,'No',true);
  return s;
}
function files(i,save){
  if(save&&i===0)return plot(14);
  if(save&&i===6)return panel('Board-01.pdf     |     Microsoft Edge')+t(29,62,'−      +        1 / 1')+printIcon(681,40)+sheet('class',6,115,75,530,334);
  if(save&&i===7)return panel('Print')+t(25,90,'Printer')+btn(25,102,240,'Classroom printer     ▾')+t(25,192,'Paper size     A4')+btn(25,340,131,'Print',true)+sheet('class',6,292,68,440,310);
  if(!save&&i===4)return ribbon('Model',t(20,49,'Drawing.dwg    –    Read Only',white))+sheet('class',6,105,100,550,310);
  const k=save?i-1:i;
  const crumb=['Desktop','This PC',save?'Privte (Y:)':'Shared (Z:)','תיקיית הקורס'][Math.min(k,save?2:3)];
  let s=panel(save?'Browse for Plot File':'File Explorer')+t(20,66,save?'Save in':'Folder')+box(102,43,580,33,white)+t(/[א-ת]/.test(crumb)?310:114,66,crumb)+t(650,66,'▾')+
  box(15,91,729,220,white)+t(37,131,'Desktop')+t(37,167,'Documents')+t(37,203,'This PC')+t(204,116,'Name')+t(578,116,'Type');
  const rows=[['This PC'],['Local Disk (C:)','Privte (Y:)','Shared (Z:)'],save?[]:['תיקיית הקורס'],['BLOCKS','Fonts','טמפלט חשמל','טמפלט חשמל.bak','מקרא חשמל','קובץ דוגמאות לבלוקים חשמל']][k]||[];
  rows.forEach((v,j)=>{const y=145+28*j;s+=box(198,y-13,17,14,k===3&&j>=2?'#6daeda':'#ffcf5f')+t(/[א-ת]/.test(v)?495:225,y,v)+t(578,y,k===3&&j>=2?(j===3?'BAK File':'DWG File'):k===1?'Drive':'Folder',ink,14)});
  return s+(save?t(115,348,'File name')+btn(214,326,376,i>=4?'Board-01.pdf':'Drawing-Model.pdf',i===3)+t(115,389,'Files of type')+btn(214,367,376,'PDF (*.pdf)')+btn(604,326,118,'Save',i===5)+btn(604,367,118,'Cancel'):'');
}
const hatchIcon=line('M0 0H24V24H0ZM0 9L9 0M0 18L18 0M3 24L24 3M12 24L24 12',ink);
const polyIcon=line('M12 0L24 9L19 23H5L0 9Z',ink);
const folderIcon=line('M1 6H10L14 10H27V25H1Z',ink,1.7,'#ffd675');
const glyphs={bridge:line('M0 15H6A7 7 0 0 1 20 15H27M13 0V26',ink),polygon:polyIcon,hatch:hatchIcon,spacing:hatchIcon,objects:hatchIcon,shared:folderIcon,pdf:printIcon(0,0),plot:printIcon(0,0),grip:line('M0 20L22 4',ink)+box(18,0,8,8,blue),edit:t(0,23,'A✎',ink,18),block:box(1,1,17,17,'#addaf1',ink)+line('M8 24L24 8L19 3L4 19Z',ink,2,'#ffcb65'),exercise:line('M1 3H25M5 3V19M21 3V19',ink)+dot(5,21,3,ink)+dot(21,21,3,ink)};
export const workshopIcons=Object.entries(glyphs).map(([k,v])=>'<symbol id="ws-'+k+'" viewBox="-3 -3 34 34"><rect x="-3" y="-3" width="34" height="34" rx="4" fill="#e5eef8"/>'+v+'</symbol>').join('');
const tool=(x,y,key,name,w)=>btn(x,y,w,'')+'<g transform="translate('+(x+5)+' '+(y+3)+')">'+glyphs[key]+'</g>'+t(x+39,y+21,name);
const reg=(n,r)=>Array.from({length:n},(_,j)=>[380+r*Math.cos(j*2*Math.PI/n-Math.PI/2),257+r*Math.sin(j*2*Math.PI/n-Math.PI/2)].join(',')).join('L');
function polygon(i){
  let s=ribbon('Draw',tool(16,32,'polygon',i===0?'Rectangle  ▾':'Polygon',165));
  if(i===0)s=s.replace(polyIcon,box(1,4,22,15,'none',ink));
  if(i===1)s+=tool(16,63,'polygon','Polygon',165);
  if(i===2)s+=btn(305,202,215,'Number of sides     3',true);
  if(i>=3)s+=line('M362 257h36M380 239v36','#ffcc64',1.4);
  if(i===4)s+=btn(393,260,230,'Inscribed in circle',true)+btn(393,291,230,'Circumscribed about circle');
  if(i>=5)s+=dot(380,257,131,'#829bac')+line('M380 257V126','#ffc657')+line('M'+reg(i===7?6:3,131)+'Z',green,3);
  return s;
}
function hatch(i,mode){
  const edit=mode==='spacing',obj=mode==='objects',active=edit?i>0:i>0&&i<5;
  let s=active?ribbon(edit?'Hatch Editor':'Hatch Creation',btn(10,32,111,'Pick Points')+btn(126,32,137,'Select Objects')+btn(269,32,118,edit?'User Defined':'ANSI31   ▾')+btn(394,32,164,edit?(i>=4?'Spacing    1000':'Spacing    1'):'Angle  0   Scale  1')+btn(566,32,186,edit?'Close Hatch Editor':'Close Hatch Creation')):ribbon('Draw',tool(20,32,'hatch','Hatch',139));
  let fill=edit||i>=3,inner=!obj;
  if(fill){
    const dense=edit&&i<4;
    s+='<defs><pattern id="stripes" width="22" height="22" patternUnits="userSpaceOnUse">'+line('M0 22L22 0M-2 2L2 -2M20 24L24 20',edit?'#ff7373':green,2.3)+'</pattern></defs>'+box(152,128,456,247,dense?'#f34353':'url(#stripes)',white);
  }
  s+=box(152,128,456,247,'none',obj&&i===3?green:white,'stroke-width="3"')+(inner?dot(380,250,61,white,dark):'');
  if(edit&&i===2)s+=btn(394,66,164,'Spacing    1',true);
  if(edit&&i===3)s+=btn(394,66,164,'Spacing    1000',true);
  if(!edit&&i===1)s+=btn(269,65,118,'SOLID')+btn(269,96,118,'ANSI31',true)+btn(269,127,118,'GRASS');
  return s;
}
function modify(id,i){
  if(id==='grip-stretch'){
    const end=i>=3?573:433;
    return ribbon('Model',t(15,50,'Grip     /     Stretch',white))+line('M143 247H'+end,i>=3?green:white,3)+(i>0&&i<4?[143,(143+end)/2,end].map(x=>box(x-6,241,12,12,x===433&&i===2?'#ff5757':blue,white)).join(''):'')+(i>=2?line('M433 217V275','#ffcd67',1.2):'');
  }
  if(id==='edit-text')return ribbon('Annotation',tool(14,32,'edit','Text',120))+dot(370,258,79,white)+t(342,275,i>=2?'21':'20',i>=2?green:white,48)+(i===1||i===2?box(335,224,70,64,'none','#84cfff'):'')+t(335,382,i>=4?'':'Multiple',white);
  const inside=i>=2&&i<5;
  const symbol=(x,changed)=>box(x-74,151,148,175,'none',white)+dot(x,201,27)+(changed?dot(x,272,27,green):'');
  let s=inside?ribbon('Block Editor',btn(15,32,140,'Copy')+btn(500,32,236,'Close Block Editor')):ribbon('Model',t(16,47,'Home      Block',white));
  s+=inside?symbol(380,i>=3):symbol(205,i>=5)+symbol(555,i>=5);
  if(i===1)s+=box(225,118,310,171,white)+t(243,149,'Edit Block Definition')+btn(243,166,273,'Symbol A',true)+btn(430,242,83,'OK');
  if(i===4)s+=box(190,147,380,133,white)+t(205,176,'Block Editor')+btn(205,185,344,'Save the changes to Symbol A',true)+btn(205,222,344,'Discard the changes');
  return s;
}
function bridge(i){
  const a=ribbon('Draw',btn(16,32,118,'')+line('M25 54Q37 26 52 52',blue,2)+t(69,53,'Arc  ▾'));
  return a+line('M380 114V388M92 270H320M440 270H668',white,3)
    +(i===1?btn(16,65,184,'3-Point',true):'')
    +(i>=2?box(315,265,10,10,'none',green):'')
    +(i>=3?dot(380,210,5,green):'')
    +(i>=4?line('M320 270A60 60 0 0 1 440 270',green,3)+box(435,265,10,10,'none',green):'');
}
export function art(id,i,point){
  const drawing=id==='arc-bridge'?bridge(i):id==='plot-model'?plot(i):id==='plot-save'?files(i,true):id==='shared-drive'?files(i,false):id==='polygon'?polygon(i):id.startsWith('hatch')?hatch(i,id.split('-')[1]):modify(id,i);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="100%" height="100%" direction="ltr" style="font-family:Arial,sans-serif;display:block">'+box(0,0,760,420,dark)+drawing+(point?pin(...point):'')+'</svg>';
}
