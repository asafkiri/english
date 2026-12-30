import {borrow} from './energy-visuals.mjs?v=pf5';

const ink='var(--text)',grey='var(--muted)',blue='var(--blue)',green='var(--teal)',red='var(--bad)',gold='var(--amber)',violet='var(--purple)';
const phases=[blue,green,violet];
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(h,alt,body)=>`<svg class="en-drawing" viewBox="0 0 330 ${h}" role="img" aria-label="${alt}">${body}</svg>`;
const t=(x,y,s,c=ink,n=16)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="${/[א-ת]/.test(s)?'rtl':'ltr'}" style="fill:${c};font-size:${n}px">${s}</text>`;
const p=(d,c=grey,w=2,mode='')=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="none" ${mode==='dash'?'stroke-dasharray="5 5"':mode==='draw'?'class="en-line" pathLength="1"':''}/>`;
const l=(d,c=green,w=4)=>p(d,c,w,'draw');
const dot=(x,y,c=green,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect=(x,y,w,h,c,a=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" opacity="${a}"/>`;
const tag=(x,y,w,s,c=blue)=>rect(x,y,w,30,c,.12)+t(x+w/2,y+21,s,c);
const meter=(x,y,w,ratio,c)=>rect(x,y,w,11,grey,.14)+rect(x,y,w*ratio,11,c);
const table=(head,rows,i,j)=>'<table class="en-grid"><thead><tr>'+head.map((v,k)=>'<th class="'+(k===j?'en-hit':'')+'">'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map((row,a)=>'<tr>'+row.map((v,b)=>'<td class="'+(a===i&&(b===0||j===b)?'en-hit':'')+'">'+(a===i&&b===j?'<strong><u>'+v+'</u></strong>':v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';

// Q5 uses the original 1773 × 1929 pixel grid. Crop at word boundaries and
// keep the relevant column headers with the data even on a small screen.
const loadRows={loads:0,compressors:0,angle:0,reactive:0,pump:1,fan:2,light:3};
const measurements={measure:[704,1066],units:[704,1066],ratio:[704,1066],
  neutral:[1066],earth:[704],lineUnits:[340],lineFault:[340]};
const voltage=[670,106,478,56,[674,111,88,44]];
const temperature=[188,1064,588,51];
const degree=[1405,1125,106,50,[1416,1129,88,41]];
const section=[642,1184,586,57,[653,1190,138,43],[1025,1190,120,43]];
const proposal=[[768,1310,405,55,[769,1314,101,43]],[1261,1371,248,53,[1270,1377,234,41]]];
const phase=[[106,1183,534,56,[109,1189,191,44]],[1417,1251,100,50,[1420,1255,92,40]]];
const excerpts={
  grow:[[26,815,506,57],[1374,875,139,54,[1377,880,73,42]]],
  choose:[[167,875,474,59,[486,882,145,40]],[1170,937,345,55]],
  rating:[[344,1000,456,57,[357,1008,381,39]]],
  va:[voltage],transformer:[voltage],
  tray:[[1023,1062,484,55,[1026,1068,353,41]],[777,1062,246,55,[792,1068,229,41]],degree],
  base:[section],temp:[temperature,degree],pair:phase,two:phase,trio:phase,three:phase,split:phase,
  proposal,pvcBase:[proposal[0],section],pvcTemp:[proposal[0],temperature,degree],pvc:proposal
};
function coldStoreScan(img,chapter,view){
  const source=`<image href="${img.src}" width="${img.getAttribute('width')}" height="${img.getAttribute('height')}"/>`;
  // Each nested viewport clips a piece of the same scan. Its size stays in
  // image units when the outer SVG is enlarged by the player's zoom control.
  const tile=(left,top,[x,y,w,h,...marks],scale=1)=>
    `<svg x="${left}" y="${top}" width="${w*scale}" height="${h*scale}" viewBox="${x} ${y} ${w} ${h}" overflow="hidden">${source}`+
    marks.map(a=>rect(...a,'#ffcc00',.4)).join('')+'</svg>';
  const frame=(w,h,body)=>`<div class="nt-scan" style="max-width:350px;margin-inline:auto"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="סימון בשאלה · ${chapter.title}">${body}</svg></div>`;
  const index=loadRows[view];
  if(index!==undefined){
    const rules=[392,475,556,637,720],y=rules[index],bottom=rules[index+1];
    const focus=view==='angle'||view==='reactive';
    const factors=focus?[230,y+2,258,45]:[index?230:493,y+2,index?509:246,45];
    // Drop the blank space under the numbers but retain the original rule.
    const pair=(x,w,top,mark)=>tile((550-w)/2,top,[x,302,w,91])+
      tile((550-w)/2,top+89,[x,y-1,w,50,mark])+
      tile((550-w)/2,top+139,[x,bottom-1,w,3]);
    // Row name, quantity and power, then simultaneous-use and power factors.
    const nameWidth=[137,145,129,235][index];
    return frame(550,focus?200:348,
      tile(275-nameWidth*.6,1,[1534-nameWidth,y+5,nameWidth,42],1.2)+
      (focus?'':pair(741,539,52,[744,y+2,529,45]))+
      pair(226,517,focus?52:200,factors));
  }
  const centers=measurements[view];
  if(centers){
    // Omit the wide blank margins around each reading, retaining both units
    // from the original right-hand column next to the selected measurement.
    const span=centers.length*133;
    return frame(span+380,318,centers.map((x,i)=>
      tile(7+133*i,6,[x-66,1551,133,306,[x-62,1555,124,297]])).join('')+
      tile(7+span,6,[1247,1551,366,306]));
  }
  if(['sumP','sumQ','vector'].includes(view)){
    return frame(1336,444,tile(9,12,[225,302,1317,421,[228,394,1047,324]]));
  }
  const lines=excerpts[view];
  const w=Math.max(...lines.map(a=>a[2]))+8;
  let top=4;
  const body=lines.map(a=>{
    const piece=tile(w-4-a[2],top,a);
    top+=a[3];
    return piece;
  }).join('');
  return frame(w,top+4,body);
}

// The lighting exercise uses a 900 px reference width.
// The zoomable full-question dialog always receives the unmarked bank card.
const zones={
  room:[295,53,431,47,[[493,58,114,30],[390,63,32,31]]],
  heightScan:[263,135,469,48,[[382,141,64,28],[652,141,74,29]]],
  ceiling:[12,690,713,74,[[115,699,144,31]]],
  walls:[12,689,424,81,[[115,699,145,29],[165,728,46,24]]],
  eta:[12,691,711,210,[[164,730,47,163],[19,854,698,22],[164,854,47,22]]],
  lux:[142,101,422,39,[[167,107,66,28]]],
  loss:[316,177,413,39,[[335,183,45,25]]],
  solid:[264,330,389,34,[[362,333,111,28]]],
  efficacy:[522,94,369,43,[[543,98,102,29]]],
  lamp:[17,487,417,39,[[94,493,62,27]]],
  single:[351,458,432,37,[[405,460,308,26]]],
  branchI:[341,426,410,35,[[362,429,44,26]]],
  branchTable:[37,459,381,35,[[53,462,42,23],[255,462,57,24]]],
  all:[31,425,330,36,[[48,429,135,26]]],
  boardTop:[254,362,427,60,[[283,365,199,26],[602,394,68,25]]]
};
const fallback={'2a':'room','2b':'heightScan','2flux':'lux','2c':'efficacy','2branch':'single','2main':'all','2board':'boardTop'};
export function scan(img,chapter,view){
  if(chapter.id==='2026-summer-a-5'||chapter.number===1)return coldStoreScan(img,chapter,view);
  const [x,y,w,h,marks]=zones[view]||zones[fallback[chapter.key]];
  const height=900*img.getAttribute('height')/img.getAttribute('width');
  return `<div class="nt-scan"><svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="סימון בשאלה · ${chapter.title}"><image href="${img.src}" width="900" height="${height}"/>${marks.map(a=>rect(...a,'#ffcc00',.45)).join('')}</svg></div>`;
}

// Use the magnitude printed in the shared substitution for scales and labels.
function value(eq,key){
  const text=eq[key].join('').replace(/\\textcolor\{#\w+\}\{([^{}]*)\}/g,'$1').replaceAll('{,}','');
  const matches=[...text.matchAll(/(?:=|\\approx)\s*([\d.]+)(?=\\,|\\angle|\^|$)/g)];
  if(!matches.length)throw Error('Missing quantity '+key);
  return Number(matches.at(-1)[1]);
}
function protection(view){
  if(view==='chain')return svg(100,'מסלול מהמקור דרך המבטח והכבל לעומס',
    l('M22 52H308',blue)+tag(4,5,90,'מקור')+tag(116,5,90,'מבטח',gold)+tag(233,5,90,'עומס',green)
    +dot(25,52,blue,10)+dot(305,52,green,11)+rect(136,43,50,18,gold)+t(244,82,'כבל',blue));
  if(view==='limit'||view==='test'){
    const test=view==='test';
    return svg(114,'סדר הזרמים בבדיקת העמסת יתר, איור להמחשה בלבד',
      p('M18 60H312M305 53L312 60L305 67')+l(test?'M86 60H250':'M59 60H260')
      +(test?[[86,'I₂','בדיקה'],[250,'1.45 × I′z','גבול']]:[[59,'Ib','דרישה'],[160,'In','מבטח'],[260,'I′z','כבל']]).map(([x,v,n])=>dot(x,60,blue,7)+t(x,36,v,blue,20)+t(x,94,n)).join(''));
  }
  if(view==='warm'||view==='magnet'){
    const k=view==='warm'?1.75:8, x=41+13*k;
    return svg(173,'תחומי פעולה מגנטית ביחידות של הזרם הנקוב',
      [[3,5],[5,10],[10,20]].map(([a,b],i)=>t(17,54+i*35,'BCD'[i])+rect(41+a*13,39+i*35,(b-a)*13,17,phases[i],i===2?1:.72)
        +t(41+13*(b<=10?b+1.5:a+5),53+i*35,a+'–'+b,i===2?'var(--surface)':phases[i],14)).join('')
        +p('M41 139H310')+[0,5,10,15,20].map(i=>t(41+13*i,160,i,grey,13)).join('')
        +l('M'+x+' 29V141',gold,3)+t(x,20,'× '+k,gold));
  }
  if(view.endsWith('Set'))return svg(116,'שני כוונונים באותו מפסק',
    ['IR','Im'].map((s,i)=>t(28,35+i*51,s,ink,18)+meter(54,23+i*51,192,i?1:.1,i?blue:green)+t(290,35+i*51,i?'800 A':'80 A',i?blue:green)).slice(0,view==='thermalSet'?1:2).join(''));
  if(view==='series'||view==='pickup'||view==='delay'){
    const delay=view==='delay';
    const labels=delay?['3 × 250 A','3 × 250 A']:['3 × 630 A','3 × 200 A','3 × 160 A','3 × 16 A'];
    return svg(delay?120:175,'דירוגים מהמקור לעומס',p('M174 2V'+(delay?112:169),grey,3)+labels.map((s,i)=>rect(116,8+i*42,116,30,'var(--surface)')+tag(116,8+i*42,116,s,i===labels.length-1?green:blue)+t(55,29+42*i,(delay?['במעלה הקו','קרוב לעומס']:['ראשי','מזין','משנה','עומס'])[i],grey,14)).join('')+(delay?tag(238,8,90,'20 ms',gold):view==='pickup'?l('M258 101V16M250 24L258 16L266 24',green):''));
  }
  const clear=['isolate','clear'].includes(view),signal=['signal','clear'].includes(view);
  const contact=(x,y,open)=>dot(x,y,ink,3)+dot(x,y+24,ink,3)+p('M'+x+' '+(y+24)+'l'+(open?-17:0)+' -24',open?red:ink,3);
  return svg(187,'שני ענפים והבחנה בין זרם תקלה לאות תיאום',
    p('M163 3V16M163 40V65H62V90M163 65H258V90M62 114V150M258 114V150')
    +contact(163,16,false)+contact(62,90,false)+contact(258,90,clear)
    +l('M163 3V65H62V148',green,3)+l(clear?'M163 65H258V88':'M163 3V65H258V148',clear?green:red,3)
    +t(116,35,'ראשי')+t(62,176,'תקין',green)+t(258,176,clear?'מנותק':'תקלה',red)
    +dot(62,150,green,6)+dot(258,150,clear?grey:red,6)
    +(signal?p('M247 102H199V29H171',violet,3,'dash')+t(238,21,'מידע',violet):view==='arc'?t(265,34,'קשת',gold)+p('M181 16l-6 10h10l-6 12M276 90l-6 10h10l-6 12',gold,3):''));
}

function power(v,eq){
  const val=k=>value(eq,k);
  if(v==='compressors')return svg(98,'הספק שקול לשישה מדחסים מתוך שמונה',
    seq(8,i=>rect(11+i*39,12,34,39,i<6?green:grey,i<6?.2:.08)+t(28+i*39,38,i+1,i<6?green:grey))+l('M12 59H238')+t(126,86,'75% → '+val(v)+' kW',green));
  if(v==='angle'||v==='reactive'){
    return svg(168,'משולש המדחסים מההספק הפעיל לזווית ולרכיב ההיגבי',
      p('M45 141H245V12Z',grey,2)+l('M45 141H245',blue)+t(146,161,'P = '+val('compressors')+' kW',blue)
      +p('M93 141A48 48 0 0 0 85 115',gold,3)+t(120,119,val('degrees')+'°',gold,14)+t(117,72,'S')
      +(v==='reactive'?l('M245 141V12')+t(286,66,'Q',green)+t(286,87,val('reactive'),green,15):''));
  }
  if(['pump','fan','light','sumP','sumQ','vector'].includes(v)){
    const P=['compressors','pPump','pFan','pLight'].map(val),Q=['reactive','qPump','qFan','qLight'].map(val);
    if(v==='sumP'||v==='sumQ'||v==='vector'){
      const x=39,y=162,k=.46;
      const add=(a,axis)=>a.map((z,i)=>{
        const start=a.slice(0,i).reduce((x,y)=>x+y,0)*k;
        return l(axis?'M'+(x+val('activeSum')*k)+' '+(y-start)+'v'+(-z*k):'M'+(x+start)+' '+y+'h'+z*k,[blue,green,violet,gold][i],6);
      }).join('');
      const endX=x+val('activeSum')*k,endY=y-val('qSum')*k;
      return svg(200,'סכום רכיבי ההספק ומשמעות גודל הווקטור',
        p('M39 10V162H304')+add(P,false)+t(149,188,val('activeSum')+' kW',blue)
        +(v==='sumP'?'':add(Q,true)+t(282,85,val('qSum'),green,15)+t(282,106,'kvar',green,14))
        +(v==='vector'?l('M39 162L'+endX+' '+endY,violet)+t(99,51,val('vector')+' kVA',violet):''));
    }
    const last={pump:1,fan:2,light:3}[v];
    return table(['קבוצה','P [kW]','Q [kvar]'],['מדחסים','משאבות','מפוחים','תאורה'].slice(0,last+1).map((n,i)=>[n,P[i],Q[i]]),last,2);
  }
  if(v==='grow'||v==='choose'){
    const S=val('vector'),total=val('growth'),rated=val('va')/1000;
    return svg(121,'השוואת דירוגים לדרישה הכוללת עתודה',
      t(83,20,'עומס קיים',blue)+t(233,20,'עם עתודה',gold)+rect(8,36,S*.45,18,blue)+rect(8+S*.45,36,(total-S)*.45,18,gold)
      +p('M'+(8+total*.45)+' 25v55',gold,2,'dash')+t(225,76,total+' kVA',gold)
      +(v==='choose'?[400,500,rated].map(n=>dot(8+n*.45,92,n===rated?green:grey)+t(8+n*.45,113,n,n===rated?green:grey,15)).join('')+p('M12 92H310',grey,1):''));
  }
  if(v==='va'||v==='transformer')return svg(104,'שנאי עם שלוש יציאות מופע',
    dot(39,51,blue,27)+dot(72,51,green,27)+t(39,55,'Sn','var(--surface)')+seq(3,i=>l('M100 '+(26+i*25)+'H230',phases[i],3)+t(251,31+i*25,'L'+(i+1),phases[i]))+t(163,15,v==='va'?val('va')+' VA':val('transformer')+' A'));
  if(v==='pair'||v==='trio'||v==='split'||v==='tray'){
    const n={pair:2,trio:3,split:3,tray:1}[v];
    return svg(116,'כבל אחד מכל מופע בכל קבוצה על מגש מחורר',
      seq(n,i=>{
        const x=165+(i-(n-1)/2)*101;
        return t(x,21,'קבוצה '+(i+1),ink,14)+seq(3,j=>dot(x+(j-1)*32,49,phases[j],15)+t(x+(j-1)*32,54,'L'+(j+1),'var(--surface)',14))
          +l('M'+(x-44)+' 69h24',blue,3)+(v==='split'?t(x,106,eq.split[0].match(/approx([\d.]+)/)[1]+' A',blue,14):'');
      })+p('M9 60V78H321V60',grey,3)+seq(16,i=>rect(13+i*19,76,8,4,'var(--surface)')));
  }
  if(['base','pvcBase','temp','pvcTemp'].includes(v)){
    const hot=v==='temp'||v==='pvcTemp';
    const pvc=v.startsWith('pvc');
    const a=eq.temp[0].match(/=(\d+)\\cdot([\d.]+)/),b=eq.pvcOne[0].match(/=(\d+)\\cdot([\d.]+)/);
    return hot?table(['אוויר','בידוד 70°','בידוד 90°'],[['35°C',1,1],['45°C',b[2],a[2]]],1,pvc?1:2):
      table(['טבלה','חתך בממ״ר','נחושת · תלת'],[['90.8',185,a[1]+' A'],['70.8',185,b[1]+' A']],pvc?1:0,2);
  }
  if(v==='pvc'){
    const a=val('transformer'),b=Number(eq.pvc[1].match(/=([\d.]+)/)[1]);
    return svg(122,'שני כבלי NYY מול דרישת המופע',t(164,22,'NYY × 2   ·   '+b+' A',red)+meter(16,34,298,b/a,red)+t(164,82,'הדרישה למופע',green)+meter(16,93,298,1,green)+p('M314 28V109',ink,2,'dash'));
  }
  if(v==='units'||v==='ratio')return svg(115,'השוואת עכבות באותו מתח',
    [45,650].map((z,i)=>t(57,29+54*i,['L1–N','L1–PE'][i],phases[i])+meter(110,17+54*i,202,z/650,phases[i])+t(211,45+54*i,(v==='units'?z+' mΩ':z/1000+' Ω'),phases[i])).join(''));
  if(v==='neutral'||v==='earth'){
    const tt=v==='earth';
    const path=tt?'M52 36H266V100H285V153H52V100':'M52 36H266V100H52';
    return svg(tt?194:128,'חזרה דרך '+(tt?'אלקטרודה מקומית והקרקע':'אפס מתכתי'),
      p(tt?'M52 36V100H196M52 100V153M285 100V153':'M52 36V100H266',grey)+(tt?p('M23 153H309',gold,2,'dash')+t(159,175,'קרקע',gold):'')+
      dot(52,68,'var(--surface)',17)+p('M35 68a17 17 0 1 0 34 0a17 17 0 1 0 -34 0')+t(52,73,'~',ink,23)+
      l(path,tt?green:blue,4)+dot(52,100,blue)+t(59,21,'L1')+t(161,90,'N',blue)
      +(tt?rect(238,40,55,44,grey,.25)+t(251,67,'גוף',ink,13)+t(304,113,'PE',green)+dot(285,153,gold)+dot(52,153,gold):rect(258,50,16,36,'var(--surface)')+p('M258 50H274V86H258Z',blue,2.5)+t(290,73,'Z',blue))
      +p(tt?'M168 146l-9 7l9 7':'M168 93l-9 7l9 7',ink,2));
  }
  if(v==='lineFault')return svg(118,'מתח שלוב לעומת המתח המשתמע מהמדידה',
    t(166,22,'L1–L2   ·   400 V',blue)+meter(16,33,298,1,blue)+t(165,78,'I × Z   ·   '+val(v)+' V',red)+meter(16,90,298,val(v)/400,red));
  return '';
}

function lighting(v,eq){
  const val=k=>value(eq,k);
  if(['area','cell','spacing','layout','count','single','watts'].includes(v)){
    const total=val('area'),distance=val('spacing'),cells=total/val('cell'),nx=Number(eq.layout[0].match(/=(\d+),/)[1]),ny=cells/nx;
    const circuits=['count','single'].includes(v),first=v==='single';
    const n=v==='area'?0:v==='spacing'?2:v==='cell'?1:cells;
    return svg(207,'חלוקה לתאים והארה במבט על',
      rect(30,28,270,150,blue,.06)+p('M30 28H300V178H30Z',blue,2)+t(165,19,nx*distance+' m',blue)+'<g transform="translate(21 103) rotate(-90)">'+t(0,0,ny*distance+' m',blue)+'</g>'
      +seq(n,i=>{
        const col=i%nx,row=Math.floor(i/nx);
        const x=30+col*30,y=28+row*30,phase=(col+row)%3;
        const c=circuits?first&&phase!==0?grey:phases[phase]:green;
        return p('M'+x+' '+y+'h30v30h-30Z',grey,.6)
          +(v==='cell'?rect(x,y,30,30,green,.35):circuits?dot(x+15,y+15,c,11)+t(x+15,y+20,phase+1,'var(--surface)',14):dot(x+15,y+15,c,5));
      })
      +(v==='area'?t(164,108,total+' m²',blue,24):v==='cell'?t(166,108,val('cell')+' m²',green,21):v==='spacing'?l('M45 43H75')+t(63,79,distance+' m',green):''));
  }
  if(v==='meters'||v==='height'){
    return svg(202,'גובה התלייה וגובה המשטח בחתך צד',
      p('M20 13H304M20 187H304M100 13V24M57 164H144M68 164V187M134 164V187',ink)
      +p('M80 24H120',gold,6)+p('M44 13V84M44 111V187M39 13H49M39 187H49',blue)+t(44,103,'6.5 m',blue)
      +p('M145 24H190V13M145 164H190V187',violet)+t(248,26,'0.35 m',violet)+t(248,180,'0.85 m',violet)
      +(v==='height'?l('M100 31V160M93 38L100 31L107 38M93 153L100 160L107 153')+t(188,104,'h′ = '+val('height')+' m',green,20):''));
  }
  if(v==='rk')return svg(114,'מיקום מקדם האולם בין שתי השורות',
    l('M41 58H286',blue)+[2,3].map((z,i)=>dot(41+i*245,58,blue,6)+t(41+i*245,83,z)+t(41+i*245,105,[58,63][i]+'%',blue)).join('')
    +p('M'+(41+245*(val('rk')-2))+' 29v36',gold,4)+t(232,20,'Rₖ = '+val('rk'),gold));
  if(v==='flux'||v==='one'){
    const one=v==='one';
    return svg(141,'מהשטף הכולל לגוף אחד מעל מישור העבודה',
      seq(9,i=>rect(13+34*i,14,23,9,!one||i===4?gold:grey)
        +(!one||i===4?p('M'+(24+34*i)+' 26l-19 57h38Z',gold,1.6):''))
      +l('M5 90H325',blue)+t(165,121,(one?'Φ₀':'ΦT')+' ≈ '+val(v).toLocaleString('en-US')+' lm',green,19));
  }
  if(v==='solid'||v==='intensity'){
    const full=v==='solid';
    return svg(168,'חצי מרחב ועוצמה אחידה לכל כיוון',
      p('M95 81A70 70 0 0 1 235 81',grey,1.6,'dash')+p('M95 81H235',grey)+l('M95 81A70 70 0 0 0 235 81')
      +`<ellipse cx="165" cy="81" rx="70" ry="13" fill="none" stroke="${grey}"/>`
      +t(165,57,full?'4π / 2':'I = Φ₀ / ω',grey)+dot(165,81,gold,6)
      +(full?t(165,128,'2π sr',green,21):seq(9,i=>l('M165 81l'+Math.cos((i+1)*Math.PI/10)*65+' '+Math.sin((i+1)*Math.PI/10)*65,gold,2.5))));
  }
  if(v==='lamp'){
    const calculated=Number(eq.lamp[1].match(/approx([\d.]+)/)[1]),selected=val('lamp');
    const x=w=>165+2.35*(w-250);
    return svg(109,'השוואת ההספק המחושב לדירוגים ברשימה',
      p('M27 61H303')+[200,250,300].map(w=>dot(x(w),61,w===selected?green:grey,6)+t(x(w),91,w+' W',w===selected?green:grey)).join('')
      +l('M'+x(calculated)+' 33V56',gold,3)+t(x(calculated),22,calculated+' W',gold));
  }
  if(v==='kw')return svg(74,'המרה מוואט לקילוואט',tag(8,29,115,'11250 W')+t(165,22,'÷ 1000')+l('M133 44H197M189 37L197 44L189 51')+tag(209,29,115,val('kw')+' kW',green));
  if(['branchP','branchI','all','main','compare'].includes(v)){
    const single=v.startsWith('branch'),amps=v!=='branchP'&&v!=='all';
    const branchI=val('branchI'),main=val('main'),per=val('count');
    return svg(170,'מופע אחד לכל מעגל ומספר הגופים בכל מופע',
      seq(single?1:3,i=>{
        const y=27+i*47;
        return t(19,y+5,'L'+(i+1),phases[i])+l('M39 '+y+(single?'H321':'H303'),phases[i],3)
          +rect(56,y-15,87,30,'var(--surface)')+t(100,y+5,amps?(single?branchI:main)+' A':val('branchP')+' W',phases[i],15)
          +rect(single?152:174,y-16,117,32,'var(--surface)')+t(single?210:232,y+5,v==='compare'?branchI+' A':per+' גופים',phases[i],15);
      })
      +(single?p('M321 132H39',grey,2)+t(18,137,'N')+t(165,88,'230 V',green,21)
        +seq(3,i=>p('M'+(277+i*20)+' 27V132',grey,1.8)+dot(277+i*20,87,gold,8)+p('M'+(273+i*20)+' 83l8 8m0 -8l-8 8','var(--surface)',1.8))
        +t(165,160,'חלק מהגופים במקביל',grey,14):t(165,159,v==='compare'?'זרם קו מול זרם המעגל':'שלושה מעגלים מאוזנים',ink,15)));
  }
  if(v.endsWith('Table')){
    const z=k=>eq[k+'Check'][1].match(/le(\d+)\\quad/)[1];
    return table(['ממ״ר','חד־מופעי','תלת־מופעי'],[['1.5','22 A','19 A'],['2.5',z('branch')+' A',z('main')+' A']],1,v==='branchTable'?1:2);
  }
  if(/(Test|Check)$/.test(v)){
    const test=v.endsWith('Test');
    const values=eq[v].at(-1).split('\\quad')[0].split('\\le').map(Number);
    return svg(45*values.length+8,'בדיקת זרמים באמפר',values.map((z,i)=>
      t(37,29+45*i,(test?['I₂','1.45 I′z']:['Ib','In','I′z'])[i],ink,15)
      +meter(79,18+45*i,166,z/values.at(-1),phases[i])+t(288,30+45*i,z+' A',phases[i],15)).join(''));
  }
  return '';
}

const shared={
  near:['#selectivity-time figure','near'],above:['#selectivity-time figure','up'],
  two:['ב','v0'],three:['ב','v1'],wall:['#q6-grid'],plan:['א','v0'],
  boardTop:['#q6-sld'],boardOne:['#q6-sld'],boardAll:['#q6-sld']
};
const sourceOnly=new Set(['loads','rating','proposal','measure','lineUnits','room','heightScan','ceiling','walls','eta','lux','efficacy']);
export function art(row,chapter){
  if(chapter.theory)return protection(row.view);
  return chapter.number===1?power(row.view,row.eq):lighting(row.view,row.eq);
}

export function renderVisual(el,row,{chapter,root,image,parts,setupDiagramViews,animate}){
  const v=row.view;
  el.dataset.view=v;
  el.classList.toggle('en-run',animate);
  if(shared[v]){
    const [selector,state]=shared[v];
    const original=selector.startsWith('#')?root.querySelector(selector):parts[selector].node.querySelector('figure[data-study-view]');
    const fig=borrow(el,original,state,state?setupDiagramViews:null,animate);
    // Build up the actual classroom single-line drawing, retaining the labels.
    if(v==='boardTop'||v==='boardOne'){
      const diagram=fig.querySelector('svg');
      const bar=diagram.querySelector('.bar');
      let below=false;
      for(const child of [...diagram.children]){
        if(child===bar)below=true;
        if(!below)continue;
        if(v==='boardTop'||child!==bar&&child.getBBox().x<233)child.remove();
      }
      if(v==='boardTop')diagram.setAttribute('viewBox','0 0 380 206');
      diagram.setAttribute('aria-label',v==='boardTop'?'המזין והמבטח הראשי':'המזין, הפס ויציאת מעגל 1');
    }
  }else if(sourceOnly.has(v)){
    el.innerHTML=scan(image,chapter,v)+(v==='lux'?scan(image,chapter,'loss'):'');
  }else{
    el.innerHTML=art(row,chapter);
    if(!chapter.theory){
      if(['lamp','branchI','single','tray','base','va','pump','fan','light','angle','choose','grow'].includes(v))
        el.insertAdjacentHTML('afterbegin',scan(image,chapter,v));
      else el.insertAdjacentHTML('beforeend','<details class="nt-source"><summary>הנתון בשאלה</summary>'+scan(image,chapter,v)+'</details>');
    }
  }
}

// Shared drawing primitives for the two lessons on loads and protection.
export {ink,grey,blue,green,red,gold,violet,seq,svg,t,p,l,dot,rect,tag,meter,table};
