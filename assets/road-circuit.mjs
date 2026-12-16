// Summer A 2026, Q7(c). The original route selectors and the weights
// diagrams live in the shared solution. These views connect them step by step.
import {svg,t,wire,box,dot,arrow,blue,green,red,muted,ink,pale,mint,dash} from './concepts-summer-2026.mjs';

const bronze='#955112',sand='#fff0cb',track='#dae3eb';
const colors=[blue,bronze,green];
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const trace=(path,color,w=4,ms=0)=>wire(path,color,w,
  `class="en-line" pathLength="1" style="animation-duration:1s;animation-delay:${ms}ms"`);
const circle=(x,y,r,fill,stroke='none')=>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const pill=(x,y,w,text,color=green,bg=mint)=>box(x-w/2,y-16,w,32,bg,'none',7)+t(x,y+6,text,color);
const lamp=(x,y,r,on=true)=>circle(x,y,r,on?sand:'white',on?bronze:muted)+
  wire(`M${x-r*.68} ${y-r*.68}l${r*1.36} ${r*1.36}m0 ${r*-1.36}l${r*-1.36} ${r*1.36}`,on?bronze:muted,2);

function cycle(d){
  const dx=316/d.poles,x=i=>24+i*dx;
  return t(180,24,'מספר העמוד לאורך הכביש')+
    wire(`M24 74H${x(d.poles)}`,track,3)+box(7,59,24,31,pale,ink,3)+
    wire('M13 69H25M13 76H25',ink,2)+t(19,114,'לוח')+
    repeat(d.poles,i=>{
      const cx=x(i+1),n=i%d.circuits;
      return t(cx,49,i+1,i%2?muted:ink)+circle(cx,74,9.25,colors[n])+t(cx,80,n+1,'white')+
        (n===0?wire(`M${cx-7} 90v6h${dx*(d.circuits-1)+14}v-6`,muted,1.6):'');
    })+
    t(193,119,'בתוך העיגול מופיע מספר המעגל')+
    wire(`M24 134v12m0 -6h${dx}m0 -6v12`,blue,2)+
    t(140,146,'מהלוח לעמוד 1')+t(238,146,d.spacing+' m',blue)+
    t(116,177,`${d.poles} ÷ ${d.circuits} = ${d.loads}`,green)+t(242,177,'פנסים במעגל',green);
}

function longest(d){
  const dx=265/d.poles;
  return t(31,23,'מעגל')+t(205,23,'הקטע הראשון מהמרכזייה')+
    repeat(d.circuits,i=>{
      const y=65+52*i,x=72+(i+1)*dx,c=colors[i];
      return circle(31,y,15,c)+t(31,y+6,i+1,'white')+
        wire(`M72 ${y}H${x+(d.loads-1)*d.circuits*dx}`,track,4)+
        trace(`M72 ${y}H${x}`,c,6,i*130)+wire(`M72 ${y-8}v16`,ink,2)+
        t(72+(i+1)*dx/2,y-14,(i+1)*d.spacing+' m',c)+
        repeat(d.loads,j=>dot(x+d.circuits*dx*j,y,j===0?c:muted));
    })+t(180,207,`כל קטע נוסף באותו מעגל הוא ${d.step} מטר`);
}

function single(view,d){
  const loop=view==='returnPath',flow=view==='lampCurrent';
  const top=bronze;
  return t(180,22,loop?'שני מוליכים באותו קטע':'גוף תאורה אחד במעגל חד־מופעי')+
    wire('M54 61H301V87M301 131V157H54',track,4)+
    trace('M54 61H301V87',top)+trace('M301 131V157H54',blue,4,550)+
    dot(54,61)+dot(54,157)+t(32,67,'L')+t(32,163,'N')+
    lamp(301,109,22)+
    (loop?
      arrow(247,61,0,top)+arrow(106,157,180,blue)+
      t(168,51,'מופע',top)+t(168,81,d.step+' m',top)+
      t(168,147,d.step+' m',blue)+t(168,179,'אפס',blue)+
      pill(168,110,182,`2 × ${d.step} m`)+t(180,208,'חיבור אורכי המופע והאפס'):
      wire('M54 73V96M54 122V145',muted,1.5,dash)+t(54,115,d.volts+' V')+
      pill(186,94,132,d.watts+' W',bronze,sand)+t(186,137,'cos φ = '+d.pf)+
      (flow?arrow(223,61,0,top)+arrow(107,157,180,blue)+
        pill(180,191,205,'I = '+d.current.toFixed(5)+' A',blue,pale):
        t(180,191,'מתח בין מופע לאפס',muted)));
}

// A feeder section only supplies the lights downstream of its starting point.
// Keep all columns stationary while revealing the table one column at a time.
function path(d,index){
  const dx=282/d.loads,at=i=>48+(i+1)*dx;
  const {pole,n}=d.segments[index];
  const start=index===0?'מהלוח':'מעמוד '+d.segments[index-1].pole;
  return t(180,24,'הקטע '+start+' עד עמוד '+pole,green)+
    box(6,51,42,34,pale,blue,4)+t(27,74,'לוח')+
    wire('M48 68H330',track,4)+
    trace(`M${at(index)-dx} 68h${dx}`,green,7)+arrow(at(index)-dx/2,68,0,green)+
    t(at(index)-dx/2,54,n+'I',green)+
    (index<d.loads-1?wire(`M${at(index)} 68H330`,bronze,2.5):'')+
    d.segments.map((s,i)=>{
      const x=at(i),on=i>=index,c=on?bronze:muted;
      return wire(`M${x} 68v21`,c,2)+dot(x,68,c)+lamp(x,101,12,on)+t(x,134,s.pole,c);
    }).join('')+
    t(35,134,'עמוד')+wire('M12 145H348',track,1.5)+t(35,171,'זרם',blue)+t(35,201,'ריבוע',green)+
    d.segments.slice(0,index+1).map((s,i)=>{
      const x=at(i);
      return (i===index?box(x-25,150,50,61,mint):'')+
        t(x,171,s.n+'I',blue)+t(x,201,s.square+'I²',green);
    }).join('')+t(180,236,'בצהוב מסומנים הפנסים שהקטע מזין',bronze);
}

function limit(loss,d){
  const pct=loss?d.pctP:d.pctU,unit=loss?' W':' V';
  const max=loss?d.watts*d.loads:d.volts,value=loss?d.limitP:d.limitU;
  const end=22+316*pct/100,c=loss?bronze:blue;
  return t(180,24,loss?'ההספק הפעיל של חמשת הפנסים':'מתח ההזנה למעגל')+
    t(180,51,max+unit)+box(22,66,316,19,track,'none',1)+box(22,66,end-22,19,c,'none',1)+
    wire(`M22 92v7H${end}v-7`,c,2)+trace(`M${(22+end)/2} 99v32H88`,c,2)+
    t(296,111,'100%',muted)+pill(185,131,192,pct+'% = '+value.toFixed(loss?0:2)+unit,c,loss?sand:pale)+
    t(180,174,loss?'הפסד הספק מותר במעגל':'מפל מתח מותר במעגל');
}

function moment(loss,d){
  const total=loss?d.sumP:d.sumU,values=d.segments.map(s=>loss?s.square:s.n);
  const c=loss?green:blue,bg=loss?mint:pale;
  const unit=loss?'I²':'I',factor=loss?'':' × cos φ';
  return t(180,24,loss?'ריבוע הזרם בכל קטע':'הזרם בכל קטע')+
    values.map((v,i)=>{
      const x=38+71*i;
      return pill(x,54,57,v+unit,c,bg)+t(x,92,d.step+' m')+
        trace(`M${x} 102v10H180v18`,c,2,i*95);
    }).join('')+arrow(180,130,90,c)+
    t(180,159,values.join(' + ')+' = '+total,c)+
    pill(180,189,285,`${d.step} × ${unit}${factor} × ${total}`,c,bg);
}

function minimum(loss,d){
  // Both constraints vary as 1/F. The crossing defines the minimum area.
  const area=loss?d.areaP:d.areaU,limit=loss?d.limitP:d.limitU;
  const unit=loss?' W':' V',c=loss?green:blue;
  const x=f=>70+25*f,y=f=>168-63*area/f;
  const curve=repeat(81,i=>{
    const f=area*.55+(11-area*.55)*i/80;
    return (i?'L':'M')+x(f).toFixed(2)+' '+y(f).toFixed(2);
  });
  return t(180,23,loss?'הפסד ההספק קטן כשהחתך גדל':'מפל המתח קטן כשהחתך גדל')+
    wire('M70 40V168H344',muted,2)+arrow(70,40,-90,muted)+arrow(344,168,0,muted)+
    t(36,50,loss?'ΔP':'ΔU',c)+t(34,111,limit.toFixed(loss?0:2)+unit,red)+
    wire('M70 105H344',red,2,dash)+trace(curve,c,3.5)+
    wire(`M${x(area)} 105V168`,c,2,dash)+dot(x(area),105,c)+
    t(114,194,'F (mm²)')+pill(x(area),192,93,area.toFixed(2),c,loss?mint:pale);
}

function areas(d,choose){
  if(!choose){
    const bar=(label,v,y,c)=>t(63,y+6,label)+
      box(118,y-9,143*v/Math.max(d.areaU,d.areaP),18,c,'none',2)+t(304,y+6,v.toFixed(2),c);
    return t(180,24,'חתך מזערי בממ״ר לפי כל תנאי')+
      bar('מפל מתח',d.areaU,61,blue)+bar('הפסד הספק',d.areaP,102,green)+
      wire('M261 39V126',green,1.4,dash)+
      pill(180,157,235,'F ≥ '+Math.max(d.areaU,d.areaP).toFixed(2)+' mm²');
  }
  const min=Math.max(d.areaU,d.areaP),x=v=>52+256*(v-d.trial)/(d.area-d.trial);
  return t(180,24,'בוחרים חתך תקני מעל הסף')+
    [d.trial,d.area].map((v,i)=>{
      const r=30*Math.sqrt(v/d.area),c=i?green:red;
      return circle(x(v),75,r+5,track,c)+circle(x(v),75,r,'#d98d4f',bronze)+
        t(x(v),144,v+' mm²',c);
    }).join('')+
    trace('M52 164H308',ink,2)+wire('M52 157v14M308 157v14',ink,2)+
    wire(`M${x(min)} 92v82`,muted,2,dash)+t(x(min),79,min.toFixed(2)+' mm²')+
    trace(`M${x(min)} 181H298`,green,4,450)+arrow(300,181,0,green);
}

function check(loss,d){
  const amount=loss?d.loss:d.drop,limit=loss?d.limitP:d.limitU;
  const unit=loss?' W':' V',pct=loss?d.lossPct:d.dropPct,max=loss?d.pctP:d.pctU;
  return t(180,23,loss?'הפסדי הספק בחתך שנבחר':'מפל המתח בחתך שנבחר')+
    t(180,51,'F = '+d.area+' mm²')+
    box(20,73,320,20,track,'none',2)+box(20,73,320*amount/limit,20,green,'none',2)+
    wire('M340 62v40',red,3)+t(25,120,'0')+t(298,120,limit.toFixed(loss?0:2)+unit,red)+
    trace(`M${20+320*amount/limit} 97v27H165v14`,green,2)+
    pill(180,155,276,`${amount.toFixed(2)}${unit}    ·    ${pct.toFixed(2)}% < ${max}%`);
}

function both(trial,d){
  // The two gauges share one percentage scale. Each has its own limit.
  const area=trial?d.trial:d.area;
  const metric=(name,value,limit,y)=>{
    const c=value<=limit?green:red,x=19+80*limit;
    return t(77,y,name)+t(266,y,`${value.toFixed(2)}% ${value>limit?'&gt;':'&lt;'} ${limit}%`,c)+
      box(19,y+13,320,16,track,'none',1)+box(19,y+13,80*value,16,c,'none',1)+
      wire(`M${x} ${y+6}v30`,ink,3);
  };
  return pill(180,25,168,'F = '+area+' mm²',trial?red:green,trial?'#ffebe4':mint)+
    metric('מפל מתח',trial?d.trialU:d.dropPct,d.pctU,73)+
    metric('הפסד הספק',trial?d.trialP:d.lossPct,d.pctP,137)+
    t(180,201,'הקו הכהה מסמן את הגבול המותר',muted);
}

export function circuitMarkup({view,label,data:d}){
  const title=label.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  const frame=(height,drawing)=>svg(height,title,drawing);
  if(/^path[1-5]$/.test(view))return frame(251,path(d,Number(view.at(-1))-1));
  switch(view){
    case 'cycle':return frame(192,cycle(d));
    case 'longest':return frame(223,longest(d));
    case 'lampPower':case 'lampCurrent':case 'returnPath':return frame(224,single(view,d));
    case 'limitU':case 'limitP':return frame(192,limit(view==='limitP',d));
    case 'momentU':case 'momentP':return frame(215,moment(view==='momentP',d));
    case 'sectionU':case 'sectionP':return frame(217,minimum(view==='sectionP',d));
    case 'compare':case 'choose10':return frame(196,areas(d,view==='choose10'));
    case 'trial6':case 'summary':return frame(219,both(view==='trial6',d));
    case 'checkU':case 'checkP':return frame(183,check(view==='checkP',d));
    default:throw Error('Unknown lighting circuit step '+view);
  }
}
