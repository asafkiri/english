// Follow one phase of an AC circuit at one instant. The winding, the casing
// and the fault stay in place while the return path changes under them.
import {B,C,G,O,P,PG,PO,S,V,W,arrow,box,dot,flow,label,line,path,ramp,wave} from './busbars/ink.mjs';

const alert='#bb321e', tan='#efe3cb';
const lead=(d,c,t,moving=true,w=8)=>path(d,c,w)+(moving?flow(d,t,W,3.5,64):'');
const ring=(x,y,t,r=20,c=V)=>dot(x,y,r+6*wave(t,2),'none',c,4);
const plate=(s,bg=PG,c=G)=>box(16,377,688,49,bg,10)+label(360,410,s,28,c);
const spark=(x,y,t)=>ring(x,y,t,17,alert)+
  path('M'+(x+2)+' '+(y-20)+'l-15 22h12l-3 16 18-24h-13Z',alert,2,'#ffda4d');
const word=(s,k)=>s.split('').map((c,i)=>{
  const x=360+(i-(s.length-1)/2)*34,active=k.includes(i);
  return (active?box(x-17,5,34,41,G,7):'')+label(x,38,c,34,active?W:C);
}).join('');
function generator(){
  return line(78,93,78,218,C,8)+dot(78,155,39,W,C,5)+
    path('M52 155Q65 116 78 155T104 155',V,4)+label(78,66,'מקור',25,C);
}
function ground(x,t,focus=false) {
  return line(x-29,314,x+29,314,'#927950',3)+line(x,314,x,357,'#854621',12)+
   line(x-2,314,x-2,353,'#ffb370',4)+(focus?ring(x,339,t,28,V):'');
}
function machine(t,motor,fault,broken=false){
  // The neutral lead enters the winding. The protective lead terminates
  // at the metal foot, outside the insulating sleeve around the coil.
  return motor(549,156,.83,t)+
    path('M426 93H449V130H476',O,7)+path('M476 182H449V218H426',B,7)+
    dot(476,130,6,'#faa452',W)+dot(476,182,6,'#faa452',W)+
    dot(555,220,8,G,W,3)+(fault?spark(487,97,t)+line(449,106,468,106,alert,6):
      broken?ring(478,112,t):'');
}
function system(row,sec,motor){
  const s=row.scene,t=row.start+sec;
  const tt=s.startsWith('tt'),tn=s.startsWith('tn')||s==='small',pen=row.p===13&&!tn;
  const broken=s.startsWith('open'),splitFault=s==='split-fault';
  const fault=tt||tn||s==='fault'||splitFault;
  const trip=s==='tn-trip',off=trip&&sec>1.9;
  const normal=!fault&&!broken,shown=!broken||s!=='open';
  const powered=normal&&s!=='protect',title=tt?'TT':tn?'TN-S':pen?'TN-C-S':'';
  const chars={'tt-source':[0],'tt-site':[1],'tn-back':[1],'tn-separate':[3],
    combined:[3],separate:[5],split:[3,5]};
  let art=word(title,chars[s]||[])+machine(off||broken?0:t,motor,fault&&!off,s==='break')+generator();
  const phase=shown&&!off&&(fault||powered&&s!=='neutral'||broken);
  const closed=!off,pathStart='M78 93H200',pathEnd='M264 93H426';
  art+=lead(pathStart,O,t,phase)+lead(pathEnd,O,t,phase)+
    box(185,64,94,58,W,9,C,3)+line(200,93,264,closed?93:70,closed?C:alert,5)+
    dot(200,93,6,C)+dot(264,93,6,C)+label(218,52,'מבטח',23,S)+
    label(367,81,'L',27,O)+label(401,205,'N',26,B)+
    lead('M426 218H'+(pen?330:78),B,t,shown&&(powered&&s!=='live'||broken))+
    dot(78,218,7,C,W,2);
  if(s==='live') art+=ring(312,93,t,18,O);
  if(s==='neutral') art+=ring(354,218,t,18,B);
  if(fault&&!off) art+=arrow(302,93,331,93,O,7,17);
  const site=tt?555:330;
  art+=box(24,315,670,50,tan,9)+line(78,218,78,314,G,7)+ground(78,t,s==='tt-source'||s==='tt-up');
  const pe='M555 221V277';
  const whole=tt&&['tt-up','tt-loop'].includes(s);
  if(tt){
    art+=line(site,277,site,314,G,8)+ground(site,t,s==='tt-site')+
      label(188,301,'הארקת שיטה',23,G)+label(439,301,'אלקטרודה מקומית',23,G)+
      label(320,337,'קרקע',22,'#745022');
    const down=whole||s==='tt-down'||s==='tt-soil';
    art+=lead(pe+'V343',G,t,down);
    if(whole||s==='tt-soil'){
      const x=whole?78:555-477*ramp(sec,0,2.4);
      art+=lead('M555 351H'+x,'#855125',t,true,7)+arrow(x+21,351,x,351,'#855125',4,14);
    }
    if(whole)art+=lead('M78 351V218',G,t)+arrow(78,277,78,249,G,4,16);
    art+=label(592,269,'PE',26,G);
  }else if(pen){
    const shared=broken?'M330 218H238L218 232M181 205L161 218H78':'M330 218H78';
    art+=path(shared,G,11)+path(shared,B,6,'none','16 13')+
      (broken?'':flow(shared,t,W,3,64))+
      label(192,177,'PEN',27,broken?alert:G)+label(438,265,'PE',25,G)+
      lead(pe+'H330V218',G,t,splitFault)+line(330,277,330,315,G,7)+
      ground(330,t,s==='bond')+dot(330,218,8,B,W,2)+dot(330,277,8,G,W,2)+
      label(268,283,'פה״פ',22,G)+label(185,338,'מקור',22,S)+label(465,351,'הארקה מקומית',22,S);
    if(['bond','split','split-fault'].includes(s)) art+=ring(330,247,t,42);
    if(['combined','excavate'].includes(s))art+=ring(194,218,t,31);
    if(s==='separate')art+=ring(499,218,t,14,B)+ring(499,277,t,14,G);
    if(broken)art+=ring(200,219,t,27,alert)+label(194,147,'נתק',27,alert);
    if(s==='open-risk')art+=path('M330 218V277H555V220',alert,4,'none','8 7')+ring(555,220,t,26,alert);
    if(s==='open-load'||s==='open-risk')art+=lead('M330 218V351H78V218','#865229',t,true,5);
  }else if(tn){
    art+=lead(pe+'H78V218',G,t,!off)+label(457,265,'PE',26,G)+
      label(361,350,off?'הזרם פסק עם הניתוק':'חזרה במוליך מתכתי',26,G);
    if(!off)art+=arrow(230,277,199,277,G,7,18);
    if(s==='tn-separate')art+=ring(352,218,t,17,B)+ring(352,277,t,17,G);
    if(s==='tn-back')art+=ring(78,218,t);
  }else{
    art+=lead(pe+'H305',G,t,false)+label(467,264,'PE',26,G)+
      label(205,285,'מוליך ההגנה',25,G)+label(360,349,'לאן המסלול ממשיך?',26,C);
    if(s==='protect')art+=ring(555,220,t,20,G);
  }
  const captions={
    motor:'המתכת שבחוץ נשארת במקומה',shaft:'הציר מסתובב עם הרוטור',winding:'הליפוף מבודד מהמעטפת',
    break:'פגיעה בבידוד ליד הליפוף',fault:'מתח על המעטפת גם כשהחדר ריק',work:'ברגע המתואר הזרם חוזר באפס',
    live:'המופע מגיע לליפוף',neutral:'האפס חוזר למקור',protect:'מוליך ההגנה מגיע למעטפת',
    tt:'שתי אלקטרודות נפרדות','tt-source':'הארקת המקור משמאל','tt-site':'הארקת המעטפת מימין',
    'tt-down':'מהמעטפת לאלקטרודה המקומית','tt-soil':'בקרקע, לכיוון השנאי','tt-up':'עולים לנקודה המוארקת במקור',
    'tt-loop':'הקרקע משלימה את הלולאה',tn:'אותה פגיעה בבידוד, דרך חזרה אחרת',
    'tn-separate':'אפס והגנה נפרדים עד המקור','tn-back':'מוליך מתכתי עד נקודת המקור',
    'tn-loop':'הזרם חוזר דרך מוליך ההגנה','tn-trip':off?'המבטח פתח את המעגל':'אם מגיעים לסף הניתוק המהיר',
    small:'30 A ÷ 20 A = 1.5',split:'בכניסה למבנה התפקידים נפרדים',combined:'משמאל מוליך משולב אחד',
    separate:'מימין שני מוליכים נפרדים','split-fault':'מוליך הגנה ואחריו מוליך משולב',
    bond:'גשר האיפוס בנקודת ההפרדה',excavate:'מה יקרה אם המוליך המשותף ייקרע?',
    open:'הנתק פוגע בשני התפקידים','open-load':'מסלול אפשרי דרך הקרקע','open-risk':'גם מתח המעטפת עלול לעלות'
  };
  if(s==='shaft')art+=ring(687,156,t,22,G);
  if(s==='winding')art+=ring(473,131,t,24,O);
  const danger=broken||s==='fault'||s==='break';
  return art+plate(captions[s],danger?PO:PG,danger?alert:G);
}

function person(x,y){
  return '<g transform="translate('+x+' '+y+')">'+
    dot(0,-70,32,'#f6d1ad',C,3)+path('M-32 -73Q-31 -113 0 -104Q36 -103 32 -67L9 -87Q-13 -68 -32 -73Z',C,2,C)+
    box(-11,-41,22,21,'#f6d1ad',6,C,2)+
    path('M-26 61L-39 169M26 61L39 169',C,39)+path('M-26 61L-39 169M26 61L39 169','#476887',33)+
    path('M-82 191Q-78 173 -53 164L-23 164V191ZM82 191Q78 173 53 164L23 164V191Z',C,3,S)+
    path('M-114 0L-71 9L-41 -11M114 0L71 9L41 -11',C,33)+
    path('M-114 0L-71 9L-41 -11M114 0L71 9L41 -11','#e9aa7d',28)+
    path('M-15 -29L-48 -22L-73 -5L-54 23L-40 15V76H40V15L54 23L73 -5L48 -22L15 -29Q0 -7 -15 -29Z',C,3,'#9bd2db')+
    dot(-119,0,15,'#f7c28f',C,2)+dot(119,0,15,'#f7c28f',C,2)+'</g>';
}
function contact(row,sec,motor){
  const s=row.scene,t=row.start+sec;
  const rcd=s==='shock',hands=rcd||s==='touch'||s==='hands';
  let art=person(rcd?467:364,159);
  if(rcd){
    art+=box(76,41,99,212,P,20,C,4)+label(126,161,'מקור',23,C)+
      path('M129 44H327Q348 44 348 65V159',O,9)+
      path('M586 159H626V363H277L252 311H129V253',B,9)+
      box(191,12,50,327,'none',20,V,8)+label(129,357,'טבעת',26,V)+
      arrow(169,342,195,330,V,3)+label(316,31,'L',25,O)+label(319,345,'N',25,B)+
      flow('M129 44H327Q348 44 348 65V159',t,W,4)+
      flow('M586 159H626V363H277L252 311H129V253',t,W,4)+
      arrow(255,44,283,44,O,5,13)+arrow(337,363,307,363,B,5,13)+
      label(296,104,'זרם יוצא',22,O)+label(296,264,'זרם חוזר',22,B)+
      label(624,82,'IΔ = 0',28,V);
  }else{
    art+='<g transform="translate(337 0) scale(-1 1)">'+motor(181,159,.75,0)+'</g>'+spark(165,108,t)+
      box(495,77,49,270,'url(#motor06-can)',8,S,3)+
      [88,289].map(y=>box(489,y,61,20,'url(#motor06-iron)',3,S,3)).join('')+
      label(137,269,'מעטפת',25,C)+label(597,280,'צינור',25,C)+
      line(33,353,685,353,S,3)+label(135,73,'מנוע',26,C)+dot(245,159,14,'#f7c28f',C,2);
    if(s==='pipe')art+=ring(508,159,t,26);
    if(s==='ohm'||s==='voltage'||s==='pipe')art+=arrow(245,41,483,41,V,3,14,true)+
      label(362,29,'מתח מגע',26,V)+line(245,50,245,135,V,2,'5 7')+line(483,50,483,135,V,2,'5 7');
    if(s==='shoes')art+=box(270,321,189,39,'none',9,V,4);
  }
  if(hands)art+='<g transform="translate('+(rcd?103:0)+' 0)">'+lead('M245 159L294 168L335 156L378 173L417 156L435 168L483 159',alert,t,true,8)+
    ring(364,171,t,22,alert)+'</g>';
  const captions={hands:'דרך אפשרית לזרם בין הידיים',shoes:'הנעליים אינן קוטעות את הדרך בין הידיים',pipe:'שתי מתכות, שני פוטנציאלים',voltage:'הפרש מתח בין שתי נקודות המגע',touch:'הזרם עלול לעבור דרך גוף האדם',ohm:'I [A] = U [V] / R [Ω]',shock:'אין הפרש בטבעת למרות הסכנה'};
  return art+plate(captions[s],PO,alert);
}
function equation(s,t){
  const original=s==='equation',p=original?0:ramp(t,.1,3);
  const idx=(x,y,s,sub)=>label(x,y,s,42,C)+label(x+27,y+8,sub,22,C);
  return label(360,38,original?'קצר חד־מופעי לאדמה':'עכבת הלולאה כולה',30,C)+
    (original?
      label(126,134,'I',46,B)+label(223,143,'K1ph(L−GND)',25,B)+label(338,134,'=',42,C)+
      idx(466,92,'U','ph')+line(388,112,576,112,C,3)+idx(409,157,'Z','L')+
      label(478,158,'+',40,C)+idx(530,157,'Z','E')+
      label(360,222,'במונה מתח המופע בוולט',26,B)+
      label(360,267,'במכנה מחברים את עכבות המופע והשנאי',26,C)+
      label(360,305,'עם עכבת האדמה, באוהם',26,C):
      label(240,133,'I',43,B)+label(257,144,'f',24,B)+label(315,133,'≈',43,C)+
      idx(413,92,'U','0')+line(379,110,478,110,C,3)+idx(413,153,'Z','s')+
      label(574,232,'עכבה באוהם',27,G)+box(67,209,364-204*p,32,G,5)+
      label(574,307,'זרם באמפר',27,B)+box(67,284,364*160/(364-204*p),32,B,5))+
    plate(original?'נוסחאון מה״ט · פברואר 2026 · עמ׳ 11':'במתח קבוע, ככל שהעכבה קטנה הזרם גדל');
}

export function protection(row,t,motor){
  const s=row.scene;
  if(['hands','shoes','pipe','voltage','touch','ohm','shock'].includes(s))return contact(row,t,motor);
  if(s==='ratio'||s==='equation')return equation(s,t);
  return system(row,t,motor);
}
