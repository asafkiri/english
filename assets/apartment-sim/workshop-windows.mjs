// The Windows dialogs use fixed design coordinates. The phone detail is a
// second view of the same controls, including the highlighted row.
import {board} from './board-art.mjs';
import {ink,blue,white,box,t,line,dot,printIcon,at,inside,windowArt,focus} from './workshop-svg.mjs';
const gray='#f1f1f1', edge='#a9adb2', muted='#858b93', active='#0078d7';
const text=(x,y,s,c=ink,z=13)=>t(x,y,s,c,z);
const center=(x,y,s,c=ink,z=13)=>text(x,y,s,c,z).replace('<text ','<text text-anchor="middle" ');
const btn=(x,y,w,s,on=false,disabled=false)=>box(x,y,w,25,on?'#def0ff':'#e6e6e6',on?active:edge)+center(x+w/2,y+17,s,disabled?muted:ink)+(on?focus(x,y,w,25):'');
const input=(x,y,w,s,down=false,on=false,off=false)=>box(x,y,w,23,off?'#e5e5e5':white,on?active:edge)+text(x+6,y+16,s,off?muted:ink)+(down?line(`M${x+w-16} ${y+9}l5 5 5 -5`,off?muted:ink,1.3):'')+(on?focus(x,y,w,23):'');
const check=(x,y,s,on,hot=false,off=false)=>box(x,y,13,13,off?'#eee':white,off?edge:'#62676b')+(on?line(`M${x+2} ${y+6}l3 4 7 -9`,off?edge:'#171717',1.8):'')+text(x+19,y+11,s,off?muted:ink)+(hot?focus(x,y,134,15):'');
const radio=(x,y,s,on)=>dot(x,y,6,'#666',white)+(on?dot(x,y,2.7,ink,ink):'')+text(x+13,y+5,s);
const title=(w,h,s)=>box(0,0,w,h,gray,'#555')+box(1,1,w-2,32,white,'none')+text(11,23,'A','#bb2038',20)+text(34,22,s,ink,14)+text(w-27,22,'×',ink,18);
const group=(x,y,w,h,s)=>box(x,y,w,h,'none','#c4c6c9')+box(x+7,y-9,s.length*6.5+14,18,gray,'none')+text(x+12,y+4,s);
function menu(x,y,w,rows,sel,printers=false){
  let s=box(x,y,w,rows.length*20+2,white,'#646c74');
  rows.forEach((v,j)=>{const yy=y+1+j*20;
    s+=(j===sel?box(x+1,yy,w-2,20,active,'none')+focus(x+1,yy,w-2,20):'')+
      (printers?at(x+4,yy+2,printIcon(0,0),.66):'')+text(x+(printers?24:6),yy+15,v,j===sel?white:ink);
  });return s;
}
const printers=['None','Send To OneNote 2016','OneNote for Windows 10','HP LaserJet Pro M501dn','HP LaserJet P2055dn','Microsoft XPS Document Writer','Microsoft Print to PDF','Fax','Brother HL-L5100DN series Printer','AutoCAD PDF (General Documentation).pc3','AutoCAD PDF (High Quality Print).pc3','AutoCAD PDF (Smallest File).pc3','AutoCAD PDF (Web and Mobile).pc3','DWF6 ePlot.pc3','DWG To PDF.pc3','PublishToWeb JPG.pc3'];
const paper='ISO full bleed A4 (297.00 x 210.00 MM)';
function plotBody(stage){
  const i=({paper:3,area:5,style:10,ready:13})[stage]??stage;
  const pdf=i>=3,wide=i>=4,window=i>=8,fit=i>=9,style=i>=11;
  let s=title(850,596,'Plot – Model')+
  group(12,53,552,54,'Page setup')+text(24,87,'Name:')+input(80,70,371,'&lt;None&gt;',true)+btn(464,69,86,'Add…')+
  group(12,127,552,161,'Printer/plotter')+text(24,162,'Name:')+input(80,146,286,'',true,i===1)+text(107,162,pdf?'DWG To PDF.pc3':'None')+at(84,149,printIcon(0,0),.7)+btn(377,146,80,'Properties…',false,!pdf)+
  text(24,192,'Plotter:')+text(87,192,pdf?'DWG To PDF – PDF ePlot – by Autodesk':'None')+text(24,216,'Where:')+text(87,216,pdf?'File':'Not applicable')+text(24,240,'Description:')+check(24,262,'Plot to file',pdf,false,true)+(pdf?btn(324,253,124,'PDF Options…'):'')+
  box(460,184,91,78,'#15191e','none')+box(475,207,64,45,'none',white)+box(479,211,56,37,'none',white)+center(504,199,'297 MM',white,10)+text(541,224,'↕',white)+
  group(12,309,388,58,'Paper size')+input(24,327,361,wide?paper:'ISO A4 (210.00 x 297.00 MM)',true,i===3)+group(413,309,151,58,'Number of copies')+input(432,327,87,'1',true,false,true)+
  group(12,388,262,80,'Plot area')+text(24,412,'What to plot:')+input(24,421,133,window?'Window':'Display',true,i===5)+(window?btn(171,421,85,'Window &lt;'):'')+
  group(12,485,262,62,'Plot offset (origin set to printable area)')+
  text(25,513,'X:')+input(44,495,67,'0.00',false,false,i>=8)+text(116,512,'mm')+text(25,539,'Y:')+input(44,521,67,fit?'1.07':'0.00',false,false,i>=8)+text(116,538,'mm')+check(145,501,'Center the plot',i>=8,i===8)+
  group(289,388,275,159,'Plot scale')+check(303,404,'Fit to paper',fit,i===9)+text(305,450,'Scale:')+input(355,434,191,'Custom',true,false,fit)+input(355,464,75,'1',false,false,fit)+input(437,464,76,'mm',true,false,fit)+text(525,480,'=')+input(355,493,75,fit?'6.307':'1',false,false,fit)+text(438,509,'units',muted)+check(355,523,'Scale lineweights',false,false,true)+
  group(578,53,257,64,'Plot style table (pen assignments)')+input(591,75,198,style?'monochrome.ctb':'⚠ 01-2021.ctb (missing)',true,i===10)+btn(795,74,25,'✎')+
  group(578,137,257,110,'Shaded viewport options')+text(592,169,'Shade plot')+input(681,153,140,'As displayed',true)+text(592,200,'Quality',muted)+input(681,184,140,'Normal',true,false,true)+text(592,229,'DPI',muted)+input(681,213,140,'100',false,false,true)+
  group(578,267,257,193,'Plot options')+
  ['Plot in background','Plot object lineweights','Plot transparency','Plot with plot styles','Plot paperspace last','Hide paperspace objects','Plot stamp on','Save changes to layout'].map((v,j)=>check(592,281+21*j,v,[1,3,4].includes(j),false,j===4||j===5)).join('')+
  group(578,479,257,68,'Drawing orientation')+radio(599,494,'Portrait',!wide)+radio(599,514,'Landscape',wide)+(i===4?focus(590,503,103,19):'')+check(592,528,'Plot upside-down',false)+box(775,490,wide?39:29,wide?29:40,white)+center(790,512,'A',blue,19)+
  btn(13,559,106,'Preview…',i===12,!pdf)+btn(373,559,133,'Apply to Layout')+btn(513,559,90,'OK',i===14)+btn(611,559,90,'Cancel')+btn(709,559,90,'Help')+dot(819,572,10,edge)+center(819,577,'❮');
  if(i===2)s+=menu(80,170,329,printers,14,true);
  if(stage===3)s+=menu(24,350,361,['ISO A4 (297.00 x 210.00 MM)','ISO full bleed A3 (420.00 x 297.00 MM)',paper,'ISO full bleed A4 (210.00 x 297.00 MM)','ISO full bleed A5 (210.00 x 148.00 MM)'],2);
  if(stage===5)s+=menu(24,445,133,['Display','Extents','Limits','Window'],3);
  if(stage===10)s+=menu(591,98,198,['⚠ 01-2021.ctb (missing)','acad.ctb','DWF Virtual Pens.ctb','EL.ctb','Fill Patterns.ctb','Grayscale.ctb','monochrome.ctb','Screening 100%.ctb','Screening 25%.ctb','New…'],6);
  if(i===11)s+=at(198,194,title(445,158,'Question')+dot(39,76,18,blue,blue)+center(39,84,'?',white,22)+text(70,82,'Assign this plot style table to all layouts?',ink,15)+btn(234,114,91,'Yes')+btn(333,114,91,'No',true));
  return s;
}
const plotPoints={paper:[373,338],area:[145,432],style:[777,86],1:[353,157],2:[204,461],3:[214,401],4:[599,514],5:[68,516],8:[151,508],9:[309,411],10:[668,229],11:[574,322],12:[54,571],14:[553,572]};
export function plotWindow(i){
  return windowArt(850,596,plotBody(i),plotPoints[i],'plot',({paper:[12,305,389,69],area:[12,385,269,85],style:[580,49,249,78],2:[75,366,342,123],3:[20,320,375,110],5:[15,414,288,116],10:[581,151,254,107]})[i]);
}

const folder=(x,y)=>at(x,y,box(0,0,13,7,'#efab35','none')+box(0,4,30,18,'#ffdb73','#e6ab37')+box(2,7,26,3,'#fff3ce','none'));
const pc=(x,y)=>at(x,y,box(2,0,28,19,'#4fc3ff','#cde3ff')+box(4,2,24,15,'#1678c4','none')+line('M16 19V24M7 24H25','#98b0c6',3));
const drive=(x,y)=>at(x,y,line('M1 15L6 1H25L31 15V21H1Z','#708394',1,'#c4d2dc')+box(2,15,28,5,'#546572','none')+dot(7,17,1,'#66f376'));
const win=(x,y)=>at(x,y,line('M0 1H9V10H0ZM11 1H21V10H11ZM0 12H9V21H0ZM11 12H21V21H11Z',white,0,white));
export function taskbar(){
 return box(0,0,1365,36,'#1e2430','none')+at(14,9,win(0,0),.8)+box(48,0,210,36,'#eee','none')+text(61,23,'⌕     Type here to search')+
 line('M281 11h14v14h-14zM299 11v14',white,1)+dot(335,18,10,'#44cbd6','#1166bc')+center(335,24,'e',white,18)+at(367,9,folder(0,0),.8)+box(418,10,22,17,blue,'#89d4ff')+line('M419 11l10 8 10 -8',white,1)+dot(471,18,10,'#f4c337','#169854')+dot(471,18,5,white,blue)+box(502,6,24,24,white,'none')+text(507,25,'A','#b41832',20)+line('M494 34H534','#59b8f5',2)+text(1196,22,'⌃     ◇     ◉     ENG       19:10     ▢',white);
}
function desk(){
 let s='<defs><linearGradient id="wall"><stop stop-color="#0479c5"/><stop offset=".6" stop-color="#00a1ea"/><stop offset="1" stop-color="#004dc3"/></linearGradient></defs>'+box(0,0,1100,660,'url(#wall)','none')+line('M688 232L917 196V441L688 406Z','#5fdcff',2,'#0379de')+line('M788 217V423M688 316H917','#00c9ff',5);
 for(const [j,v] of ['Recycle Bin','Microsoft Edge','Control Panel','This PC','Downloads','AutoCAD 2021','Documents'].entries()){
  const x=42+92*Math.floor(j/5),y=18+85*(j%5);
  s+=j===5?box(x-16,y,32,33,white)+text(x-11,y+26,'A','#bd1538',30):j===7?drive(x-15,y):[4,6,9].includes(j)?folder(x-15,y):j===1?dot(x,y+14,15,'#29dad3','#16469b')+center(x,y+23,'e',white,27):j===0?box(x-12,y,24,30,'#deebff')+center(x,y+21,'♲',blue,19):pc(x-15,y);
  s+=center(x,y+49,v,white,12);
 }
 return s+box(0,619,1100,41,'#192638','none')+win(14,629)+box(46,620,236,39,gray,'none')+text(63,645,'⚲    Type here to search')+folder(333,629)+dot(398,638,11,'#52bf90','#1b83d7')+box(442,626,27,26,white)+text(447,646,'A','#be1532',22)+text(948,644,'⌃    ◉    ENG     19:10',white);
}
const drives=(x,y)=>drive(x,y)+text(x+38,y+14,'Shared (Y:)')+drive(x+212,y)+text(x+250,y+14,'Privte (Z:)')+[x+38,x+250].map(a=>box(a,y+20,146,11,gray)+box(a,y+20,17,11,active,'none')).join('');
const folders=(x,y)=>['3D Objects','Desktop','Documents','Downloads','Music','Pictures','Videos'].map((s,j)=>at(x+j%3*156,y+Math.floor(j/3)*29,folder(0,0)+text(39,15,s))).join('');
const localDisks=(x,y)=>['Local Disk (C:)','USB Drive (D:)','USB Drive (E:)'].map((label,i)=>at(x+i*155,y,drive(0,0)+text(35,15,label))).join('');
const nav=(x,y)=>['Quick access','Desktop','Downloads','Documents','Pictures','OneDrive','This PC','Local Disk (C:)','Shared (Y:)','Privte (Z:)'].map((v,j)=>at(x,j*28+y,(j>=7?at(0,1,drive(0,0),.54):j===6?at(0,1,pc(0,0),.54):at(0,1,folder(0,0),.54))+text(23,13,v))).join('');
export function explorer(i,selected=5){
 let s=desk(),point=[44,286];
 if(!i)return windowArt(1100,660,s+focus(8,262,69,72),point,'full',[0,247,225,94]);
 const path=['','This PC','This PC    ›    Shared (Y:)','This PC    ›    Shared (Y:)    ›'][i];
 let b=box(0,0,820,487,white,edge)+text(20,20,['','This PC','Shared (Y:)','Folder'][i])+text(727,20,'—      □      ×')+box(0,30,55,25,blue,'none')+text(15,47,'File',white)+text(70,47,'Home          Share          View')+box(0,55,820,74,'#f6f7f9',edge);
 ['Pin to Quick access','Copy','Paste','Cut','Move to','Copy to','Delete','Rename','New folder','Properties','Open','Select all'].forEach((v,j)=>{
   const x=j===0?62:100+j*59;
   b+=j===6?line('M'+(x-9)+' 67l18 19m0 -19l-18 19','#b1504c',4):[4,5,8].includes(j)?folder(x-14,66):box(x-9,64,19,25,white,'#5c849a')+at(x-5,70,line('M0 1H10M0 6H10M0 11H10',blue,1));
   b+=center(x,106,v,ink,11);
 });
 b+=text(12,153,'←    →     ↑')+input(85,135,526,path,true)+(i===3?text(435,152,'תיקיית הקורס'):'')+input(622,135,185,'Search')+nav(15,178)+line('M159 168V460',edge,1);
 if(i===1){
  b+=text(175,186,'⌄  Folders (7)',blue,16)+folders(195,208)+text(175,307,'⌄  Devices and drives (3)',blue,16)+localDisks(195,326)+text(175,386,'⌄  Network locations (2)',blue,16)+drives(195,401)+focus(191,397,198,43);
  point=[432,463];
 }else{
  b+=text(183,184,'Name')+text(470,184,'Date modified')+text(629,184,'Type')+text(755,184,'Size');
  (i===2?['תיקיית הקורס']:['BLOCKS','Fonts','EL','טמפלט חשמל','מקרא חשמל','קובץ דוגמאות לבלוקים חשמל']).forEach((v,j)=>{
   const y=202+j*29,hot=i===2||j===selected,dir=i===2||j<2;
   b+=(hot?box(176,y-4,618,26,'#cfe9fc','none')+focus(177,y-4,273,26):'')+(dir?at(186,y,folder(0,0),.68):box(188,y,15,18,blue)+text(191,y+13,'D',white,10))+text(/[א-ת]/.test(v)?438:213,y+14,v)+text(629,y+14,dir?'File folder':j===2?'CTB File':'DWG File');
  });
  point=[523,i===2?260:260+selected*29];
 }
 return windowArt(1100,660,s+at(146,48,b),point,'full',i===1?[324,428,424,83]:[315,point[1]-49,305,90]);
}
export function browse(i){
 const loc=i===1?'Desktop':i===2?'This PC':'Privte (Z:)';
 let b=title(640,455,'Browse for Plot File')+text(100,57,'Save in:')+input(163,41,280,loc,true)+text(459,57,'←    ↑     ◇      Views ▾   Tools ▾')+box(102,75,522,290,white);
 ['History','Documents','Desktop','Places'].forEach((v,j)=>{b+=(j===2?pc:folder)(34,92+67*j)+center(48,130+67*j,v)});
 if(i===1)b+=nav(122,80)+focus(118,246,139,22);
 else if(i===2)b+=text(117,94,'Folders (7)',blue)+folders(131,112)+text(117,209,'Devices and drives (3)',blue)+localDisks(131,222)+text(117,278,'Network locations (2)',blue)+drives(131,294)+focus(338,288,191,51);
 else b+=text(120,96,'Name')+text(338,96,'Date modified')+text(490,96,'Type')+line('M103 108H624',edge,1)+text(124,132,'PDF', '#b0272d',11)+text(159,132,'Example.pdf')+text(338,132,'08/12/26   19:48')+text(490,132,'PDF Document');
 b+=text(104,391,'File name:')+input(192,374,319,i<3?'Drawing-Model.pdf':'',true,i===3||i===4)+(i===3?box(196,376,135,19,active,'none')+text(199,391,'Drawing-Model.pdf',white):i>=4?text(199,391,i===4?'<tspan data-ws-type="">Board-01</tspan>':'Board-01'):'')+text(104,426,'Files of type:')+input(192,409,319,'PDF (*.pdf)',true)+btn(526,373,95,'Save',i===5)+btn(526,408,95,'Cancel');
 return windowArt(850,596,plotBody(13)+at(105,69,b),[null,[272,326],[534,378],[370,455],[370,455],[672,455]][i],'plot',i===4?[284,431,342,80]:null);
}
const sheet=()=>box(0,0,735,520,white,'#888')+box(24,22,687,476,'none',ink)+inside(board('class').replace('class="ws-art"','').replaceAll('#132334','#111'),108,30,519,427)+line('M24 457H711M24 479H711M190 457V498M520 457V498',ink,1)+text(697,474,'סכמה ללוח חשמל דירתי')+text(695,493,'קומת קרקע')+text(37,473,'Drawing    01')+text(37,493,'A4      /      Model');
export function preview(mode){
 const print=mode==='print',edgeView=mode==='pdf'||mode==='review';
 let s=box(0,0,1100,660,'#a8adb5','none')+at(print?409:183,109,sheet(),print?.86:1);
 if(edgeView)s+=box(0,0,1100,90,white)+box(0,0,1100,26,'#e4e8ed')+text(19,18,'Board-01.pdf   –   Microsoft Edge        ×      +')+text(17,47,'←    ↻       File     Z:/Board-01.pdf')+text(21,78,'☰      Draw     ▾           Add text')+text(475,78,'−     +       1    of    1      ↻')+printIcon(974,60)+focus(969,57,32,28)+text(1020,78,'□     ⋯');
 else if(print)s+=box(0,0,345,660,white)+text(24,49,'Print',ink,27)+text(24,87,'Printer')+input(24,98,285,'HP LaserJet Pro M501dn',true)+text(24,155,'Copies')+input(24,167,102,'1')+text(24,228,'Layout')+input(24,240,285,'Landscape',true)+text(24,300,'Pages')+radio(33,326,'All',true)+text(24,374,'Paper size')+input(24,386,285,'A4',true)+text(24,449,'More settings    ▾')+btn(24,597,140,'Print',true)+btn(180,597,138,'Cancel');
 else s+=box(0,0,1100,40,'#394659','none')+printIcon(22,8)+text(60,25,'Plot Preview       |       Zoom       Pan       Close Preview',white)+box(0,632,1100,28,ink,'none')+text(25,651,'Press ESC or ENTER to exit, or right-click to display shortcut menu.',white);
 return windowArt(1100,660,s,print?[91,609]:mode==='pdf'?[986,72]:null,'full',!print&&!edgeView?[204,558,698,74]:null);
}
export function blockWindow(save,second=false){
 if(save)return windowArt(484,211,title(484,211,'Block Editor – Changes Not Saved')+text(24,66,'Save changes to SOCKET?',blue,18)+box(24,85,429,38,white)+text(37,109,'→   Save the changes to SOCKET',blue,16)+focus(24,85,429,38)+text(37,153,'→   Discard the changes and close Block Editor',blue,16)+btn(374,174,79,'Cancel'),[131,104]);
 return windowArt(555,374,title(555,374,'Edit Block Definition')+text(18,57,'Block to create or edit:')+input(18,67,272,'SOCKET')+box(18,98,272,218,white)+menu(19,99,270,['&lt;Current Drawing&gt;','SOCKET'],1)+text(316,57,'Preview')+box(314,67,219,204,'#213040')+box(393,101,60,135,'none',white)+dot(423,141,12)+(second?dot(423,196,12):'')+btn(280,334,78,'OK',true)+btn(367,334,78,'Cancel')+btn(454,334,78,'Help'),[314,346]);
}

// The file type and destination stay visible when the active field changes.
export function drawingSave(i){
 const entry='תרגיל-04';
 let body=title(704,435,'Save Drawing As')+text(96,56,'Save in:')+input(155,39,366,'Privte (Z:)',true)+text(542,55,'←     ↑     ▦    Tools ▾')+box(100,75,583,256,white)+text(118,97,'Name')+text(448,97,'Date modified')+text(601,97,'Type')+line('M101 106H682',edge,1);
 ['History','Documents','Desktop','Places'].forEach((v,j)=>{body+=(j===2?pc:folder)(30,91+57*j)+center(44,123+57*j,v)});
 body+=text(99,365,'File name:')+input(177,347,373,'',true)+text(477,364,i===5?'טמפלט חשמל':entry)+text(99,403,'Files of type:')+input(177,384,373,'AutoCAD 2018 Drawing (*.dwg)',true)+btn(576,346,102,'Save',i===7)+btn(576,383,102,'Cancel');
 if(i<7)body+=focus(177,347,373,23);
 return windowArt(704,435,body,i===7?[627,358]:[426,358],'dialog',i===7?[529,328,168,75]:[164,332,394,82]);
}
export function libraryPicker(stage){
 const inCourse=stage===1, pickingFile=stage===3;
 const path=inCourse?'Shared (Y:)':pickingFile?'Cars':'BLOCKS';
 const names=inCourse?['BLOCKS','Fonts','EL','טמפלט חשמל','מקרא חשמל','קובץ דוגמאות לבלוקים חשמל']:pickingFile?['car003s.dwg']:['Cars'];
 let body=title(698,418,'Select a folder or file for Block Library')+text(94,56,'Look in:')+input(154,39,348,path,true)+box(100,74,579,239,white)+text(118,95,'Name')+text(502,95,'Type');
 ['History','Documents','Desktop'].forEach((v,j)=>{body+=(j===2?pc:folder)(27,90+64*j)+center(43,122+64*j,v)});
 names.forEach((v,j)=>{
  const y=109+30*j,dir=inCourse?j<2:!pickingFile;
  if(j===0)body+=box(105,y-3,563,25,'#d1eafa','none');
  body+=(dir?at(115,y,folder(0,0),.69):box(115,y,17,18,blue)+text(119,y+14,'D',white,11))+text(/[א-ת]/.test(v)?402:143,y+15,v)+text(502,y+15,dir?'File folder':inCourse&&j===2?'Plot Style Table':'DWG File');
 });
 body+=text(93,347,'File name:')+input(162,330,382,pickingFile?'car003s.dwg':'',true)+text(93,383,'Files of type:')+input(162,367,382,'Drawing (*.dwg)',true)+btn(565,329,107,'Open',pickingFile)+btn(565,366,107,'Cancel');
 if(pickingFile){
  body+=box(100,74,579,239,white)+text(116,94,'Name')+text(432,94,'Preview')+line('M408 76V312',edge,1);
  const side=line('M1 18L4 12L13 11L22 5H40L52 11L61 12L65 18H57M45 18H18M7 18H1',ink,1.6)+dot(12,18,4,ink)+dot(51,18,4,ink);
  const top=box(7,5,51,17,white,ink,'rx="7"')+box(21,6,23,15,white,ink,'rx="3"');
  ['car002s','car003','car003b','car003f','car003s'].forEach((v,j)=>{
   const x=125+(j%2)*109,y=106+Math.floor(j/2)*63;
   if(j===4)body+=box(x-7,y-4,87,57,'#d5eafb','none');
   body+=at(x,y,j%2?top:side)+text(x+3,y+46,v);
  });
 }
 if(!pickingFile)body+=focus(109,106,311,25);
 return windowArt(698,418,body,pickingFile?[617,342]:[203,119]);
}
